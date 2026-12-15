#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

export AWS_REGION=${AWS_REGION:-us-east-2}

stack=${OSCO_BLOG_STACK:-osco-blog}
domains=${OSCO_BLOG_DOMAINS:-osco.blog,www.osco.blog}
certificate=${OSCO_BLOG_CERTIFICATE_ARN:-}
primary_domain=${domains%%,*}

if [[ -n "$certificate" ]] && [[ ! "$certificate" =~ ^arn:aws:acm:us-east-1:[0-9]{12}:certificate/[a-f0-9-]+$ ]]; then
  echo "OSCO_BLOG_CERTIFICATE_ARN must be a us-east-1 ACM certificate ARN." >&2
  exit 2
fi
if [[ -n "$domains" && -z "$certificate" ]]; then
  echo "Set OSCO_BLOG_CERTIFICATE_ARN (us-east-1 ACM) when using custom domains." >&2
  exit 2
fi

aws sts get-caller-identity --query Account --output text >/dev/null
echo "Deploying $stack (S3 + CloudFront) for: ${domains:-<default cloudfront.net domain>}."

npm run build

params=(--stack-name "$stack" --template-file infra/osco-blog.yml)
[[ -n "$domains" ]] && params+=(--parameter-overrides "SiteDomains=$domains" "SiteCertificateArn=$certificate")

aws cloudformation deploy "${params[@]}" --capabilities CAPABILITY_IAM

stack_output() {
  aws cloudformation describe-stacks --stack-name "$stack" \
    --query "Stacks[0].Outputs[?OutputKey=='$1'].OutputValue | [0]" --output text
}
bucket=$(stack_output SiteBucketName)
distribution=$(stack_output DistributionDomain)
site_url=$(stack_output SiteUrl)
for value in "$bucket" "$distribution" "$site_url"; do
  [[ -n "$value" && "$value" != None ]] || { echo "Stack $stack is missing outputs." >&2; exit 1; }
done

# Hashed build assets are immutable; HTML is checked on every load.
aws s3 sync out/_next/static "s3://$bucket/_next/static/" --cache-control 'public,max-age=31536000,immutable' --delete
aws s3 sync out "s3://$bucket/" --exclude '_next/static/*' --exclude '*.html' --exclude '.DS_Store' --exclude 'images/.DS_Store' --cache-control 'public,max-age=300'
aws s3 cp out "s3://$bucket/" --recursive --exclude '*' --include '*.html' --content-type 'text/html; charset=utf-8' --cache-control 'no-cache'

# Verify through the distribution even before the custom domain's DNS propagates.
curl_args=(--silent --show-error --max-time 20)
if [[ -n "$domains" ]]; then
  curl_args+=(--connect-to "${primary_domain}:443:$distribution:443")
fi
expect_status() {
  local expected=$1 label=$2
  shift 2
  local actual
  actual=$(curl "${curl_args[@]}" --output /dev/null --write-out '%{http_code}' "$@")
  [[ "$actual" == "$expected" ]] || { echo "Smoke check failed: $label returned HTTP $actual (expected $expected)" >&2; exit 1; }
}
expect_status 200 'home page' "https://$primary_domain/"
expect_status 200 'build assets' "https://$primary_domain$(grep -o '/_next/static/chunks/[^"]*\.js' out/index.html | head -1)"
latest_post=$(ls -1 out/posts | grep -E '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' | tail -1)
expect_status 200 'a blog post' "https://$primary_domain/posts/$latest_post/"
expect_status 200 'donate page' "https://$primary_domain/donate/"
expect_status 200 'projects page' "https://$primary_domain/projects/"
expect_status 404 'missing page' "https://$primary_domain/no-such-page/"
expect_status 404 'missing asset' "https://$primary_domain/no-such-asset.js"
echo "osco-blog live: https://$primary_domain (distribution: https://$distribution)"
