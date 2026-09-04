Yes. The clean way to do this is to maintain a **Skill Evidence Matrix**: each skill gets tied to broad project buckets, dates, role context, and concrete proof points. Then for each job application, you pull only the most relevant rows.

One important note: your local Git histories look like many repos were imported or squashed, so they mostly show **snapshot dates in 2025-2026**, not necessarily the true dates you first learned the skills. I’d treat repo dates as “portfolio/project evidence dates,” and use your Capital One timeline for “professional experience dates.”

**Suggested Timeline Buckets**

| Period | Role / Context | Broad Project Buckets | Skill Themes |
|---|---|---|---|
| Feb 2018 - Jan 2020 | Capital One, Associate SWE | Enterprise engineering, internal tools, production systems | Core SWE, backend/frontend, APIs, Git, testing, Agile, cloud fundamentals |
| Feb 2020 - Jan 2022 | Capital One, Senior Associate SWE | Larger feature ownership, service integration, reliability work | System design, production support, CI/CD, data flows, mentoring, cross-team delivery |
| Feb 2022 - Apr 2024 | Capital One, Principal Associate SWE | Senior execution, architecture, delivery leadership | Technical leadership, scalable systems, stakeholder communication, cloud architecture |
| Nov 2025 - Feb 2026 | Early Sway mobile prototypes | `sway-player-ios-v1`, `sway-quiz`, Android player/trimmer prototypes | SwiftUI, Kotlin, native video, mobile UX, app architecture |
| Mar 2026 - May 2026 | SwayQuest product buildout | `sway-f4`, iOS player evolution | Next.js, React, AWS, auth, media upload, AI feedback, subscriptions, gamification |
| Jun 2026 | Web/product expansion | `sway-ui`, `sway-drive`, `sway-sched`, `sway-slides`, blogs/client sites | Full-stack apps, admin tools, scheduling, content systems, SEO, file/media UX |
| Jul 2026 | Backend/platform/media systems | `sway-sls`, `sway-pocket`, `dtp-videodl`, Android/iOS current apps | Serverless Python, FastAPI, yt-dlp, FFmpeg, S3 multipart uploads, cross-platform parity |

**Broad Project Buckets To Use On A Resume**

| Project Bucket | Repos / Evidence | Skills Demonstrated |
|---|---|---|
| SwayQuest Web Platform | `sway/sway-f4`, `sway/sway-ui` | Next.js, React, AWS SDK, DynamoDB, S3, Logto, Supabase, Stripe, OpenAI, Google GenAI, Jest, Tailwind/CSS Modules |
| Sway Pocket Practice App | `sway/sway-pocket`, `sway-ios/player` | Product architecture, practice queues, recall logic, user progress, subscriptions, media upload, web/iOS parity |
| Native iOS Video Player | `sway-ios/player`, `sway-ios/sway-player-ios-v1` | Swift, SwiftUI, AVFoundation, local media storage, video export, onboarding, StoreKit |
| Native Android Video Player | `sway-android/sway-player-android`, `sway-android/SwayTrimmer` | Kotlin, Jetpack Compose, Android Media3/ExoPlayer, CameraX, Room, DataStore, Google Play Billing |
| Serverless Video Backend | `sway/sway-sls` | Python, Serverless Framework, AWS Lambda, HTTP APIs, S3, DynamoDB, async jobs, FFmpeg, yt-dlp |
| Video Download / Media Tools | `dtp/dtp-videodl`, `dtp/dtp-yui` | FastAPI, Docker Compose, Next.js, Playwright, media metadata, CLI/tool automation |
| Scheduling / Admin Tools | `sway/sway-sched` | Next.js dashboards, scheduling workflows, auth, API integrations, Telegram alerts, CRUD UX |
| File / Cloud Storage UX | `sway/sway-drive`, `sway-ios/drive` | File explorer UX, MinIO/S3-compatible storage, preview modals, native/web parity |
| Content / Marketing Sites | `atos/osco-dot-blog-v2`, `atos/clients-wendy-c`, `atos/waifuDOTbond` | Next.js, SEO, content pipelines, Markdown, responsive design, client delivery |
| Creative / Game Prototypes | `chn-max/glyphwalker-web`, `chn-max/balatro-one-shot` | TypeScript, React, game logic, Zustand, rapid prototyping |

**Skill Evidence Format**

Use this structure in a spreadsheet, Notion table, or plain Markdown:

| Skill | Where Used | Timeline | Evidence / Resume Language |
|---|---|---|---|
| Next.js / React | SwayQuest, Sway Pocket, Sway Scheduler, client sites | 2026 portfolio; likely earlier professionally if applicable | Built production-style full-stack apps with API routes, responsive UI, auth flows, admin dashboards, and media workflows. |
| AWS DynamoDB | SwayQuest, Sway Pocket, Sway Serverless | 2026 portfolio; Capital One if applicable | Modeled user, job, stats, subscription, and media metadata using DynamoDB query/update patterns. |
| AWS S3 | SwayQuest, Sway Pocket, Sway Serverless | 2026 | Implemented media storage, presigned uploads, multipart uploads, thumbnails, and generated download assets. |
| Serverless Python | Sway Serverless | Jul 2026 | Built Lambda-backed video download and AI feedback APIs with async job tracking and scheduled cleanup. |
| Swift / SwiftUI | Sway iOS Player, Sway Drive iOS | Nov 2025 - Jul 2026 | Built native iOS media workflows with SwiftUI, AVFoundation, local persistence, onboarding, and StoreKit configuration. |
| Kotlin / Android | Sway Android Player, SwayTrimmer | Jan 2026 - Jul 2026 | Built native Android video apps using Kotlin, Jetpack Compose, Media3/ExoPlayer, CameraX, Room, DataStore, and Billing. |
| Video Processing | Sway apps, VideoDL | 2025-2026 | Developed upload, playback, trimming, extraction, FFmpeg, yt-dlp, metadata, and export workflows across web and mobile. |
| AI Integration | SwayQuest, Sway Pocket, Sway UI | 2026 | Integrated OpenAI/Google GenAI into feedback and content generation systems with async processing patterns. |
| Payments / Subscriptions | SwayQuest, Sway Pocket, iOS/Android apps | 2026 | Implemented subscription gating using Stripe, Apple App Store Server Library, StoreKit, and Google Play Billing concepts. |
| Docker | VideoDL, blog/client deployments, infra configs | 2026 | Containerized frontend/backend services and local development stacks with Docker Compose. |
| Testing | SwayQuest, Sway Pocket | 2026 | Wrote Jest, React Testing Library, Node test runner, and mobile test-ready architecture around service logic and UI components. |
| Product Engineering | Sway ecosystem | 2025-2026 | Designed and built end-to-end product features spanning onboarding, dashboards, media libraries, practice sessions, and analytics-like progress tracking. |

**How To Use This Per Application**

For a frontend role, lead with:
`React, Next.js, TypeScript, responsive UI, design systems, dashboards, auth flows, media-heavy UX, testing.`

For backend/full-stack:
`Next.js APIs, FastAPI, Python, AWS Lambda, DynamoDB, S3, async jobs, Docker, auth, payments.`

For mobile:
`SwiftUI, AVFoundation, Kotlin, Jetpack Compose, Media3/ExoPlayer, CameraX, StoreKit, Google Play Billing.`

For AI/product roles:
`OpenAI, Google GenAI, prompt-driven systems, AI feedback workflows, async job tracking, user-facing AI product design.`

For cloud/platform:
`AWS Lambda, Serverless Framework, DynamoDB, S3, IAM, Docker, CI/deployment configs, production support.`

This gives you a flexible source of truth: one broad skill inventory, one project evidence map, and one timeline you can trim depending on the job.