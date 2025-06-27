// NextJS Imports
import Head from 'next/head';
import Link from 'next/link';

// Component Imports
import Date from '../../components/date';
import Layout from '../../components/layout';

// Lib Imports
import { EMBEDS } from '@/lib/embeds';
import { getAllPostIds, getPostData, getAdjacentPosts } from '../../lib/posts';

// Styling Imports
import utilStyles from '../../styles/utils.module.css';

export async function getStaticPaths() {
  const paths = getAllPostIds();
  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const postData = await getPostData(params.id);
  const { prevPost, nextPost } = getAdjacentPosts(params.id);

  return {
    props: {
      postData,
      prevPost,
      nextPost,
    },
  };
}

export default function Post({ postData, prevPost, nextPost }) {
  return (
    <Layout>
      {/* Page Head */}
      <Head>
        <title>{postData.title}</title>
      </Head>
      {/* Page Content */}
      <article>
        <h1 className={utilStyles.headingXl}>{postData.title}</h1>
        <div className={utilStyles.lightText}>
          <Date dateString={postData.date} />
        </div>
        <br/>
        {EMBEDS[postData.id] && (
          <div className={utilStyles.videoWrapper}>
            <iframe 
              src={EMBEDS[postData.id]} 
              title="YouTube video player" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen
            ></iframe>
          </div>
        )}
        <div dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
      </article>

      {/* Navigation */}
      <nav style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginTop: '2rem', 
        padding: '1rem 0',
        borderTop: '1px solid #eaeaea'
      }}>
        {prevPost ? (
          <Link href={`/posts/${prevPost.id}`}>← prev post</Link>
        ) : (
          <span style={{ visibility: 'hidden' }}>← prev post</span>
        )}
        <Link href="/">return home</Link>
        {nextPost ? (
          <Link href={`/posts/${nextPost.id}`}>next post →</Link>
        ) : (
          <span style={{ visibility: 'hidden' }}>next post →</span>
        )}
      </nav>
    </Layout>
  );
}

