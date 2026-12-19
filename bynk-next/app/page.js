import Link from 'next/link'
import BackgroundVideo from '@/components/BackgroundVideo'
import Logo from '@/components/Logo'
import styles from './page.module.css'

const PLAYBACK_ID = 'QLhNqmLXGh4rA6YS64Ewrogdi24IRlSYItICM4irBWg'
const MOBILE_PLAYBACK_ID = '96VxBvcMlLnfWe6tIWRgxbZT7kyaI34eQ8TztElqJ3Q'
const TAGLINE = 'Building the Next Generation of Brands.'
// TODO: replace with the real contact details
const EMAIL = 'info@bynkmedia.com'
const INSTAGRAM = 'bynkmedia'

export default function Home() {
  return (
    <main className={styles.hero}>
      <BackgroundVideo
        className={styles.video}
        playbackId={PLAYBACK_ID}
        mobilePlaybackId={MOBILE_PLAYBACK_ID}
      />

      <p className={`${styles.tagline} h5`}>{TAGLINE}</p>

      <header>
        <h1 className={styles.logo}>
          <Link href='/'>
            <Logo />
          </Link>
        </h1>

        <ul className={`${styles.contact} list-unstyled`}>
          <li>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </li>
          <li>
            <a
              href={`https://www.instagram.com/${INSTAGRAM}/`}
              target='_blank'
              rel='noopener noreferrer'
            >
              @{INSTAGRAM}
            </a>
          </li>
        </ul>
      </header>
    </main>
  )
}
