import '@/styles/globals.css'
import { SITE_NAME, SITE_TITLE } from '@/lib/config'

export const metadata = {
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_TITLE,
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: SITE_TITLE,
    images: [
      `https://og-image.vercel.app/${encodeURI(
        SITE_TITLE,
      )}.png?theme=light&md=0&fontSize=75px&images=https%3A%2F%2Fassets.vercel.com%2Fimage%2Fupload%2Ffront%2Fassets%2Fdesign%2Fnextjs-black-logo.svg`,
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
