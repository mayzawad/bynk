import Link from 'next/link'
import BackgroundVideo from '@/components/BackgroundVideo'
import Logo from '@/components/Logo'
import styles from './page.module.css'

const PLAYBACK_ID = 'piRg01hklp01iMhlXCVEUKVgjpvyuvDAN00hIGWA01p9gSo'
const TAGLINE = 'Building the Next Generation of Brands.'
// TODO: replace with the real contact details
const EMAIL = 'info@bynkmedia.com'
const INSTAGRAM = 'bynkmedia'

export default function Home() {
  return (
    <main className={styles.hero}>
      <BackgroundVideo className={styles.video} playbackId={PLAYBACK_ID} />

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
