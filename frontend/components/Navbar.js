import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  const router = useRouter();

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <Link href="/">
          BalanceMind
        </Link>
      </div>
      
      <div className={styles.links}>
        <Link href="/dashboard" className={router.pathname === '/dashboard' ? styles.active : ''}>
          Dashboard
        </Link>
        <Link href="/mood-tracker" className={router.pathname === '/mood-tracker' ? styles.active : ''}>
          Mood Tracker
        </Link>
        <Link href="/journal" className={router.pathname === '/journal' ? styles.active : ''}>
          Journal
        </Link>
        <Link href="/exercises" className={router.pathname === '/exercises' ? styles.active : ''}>
          Exercises
        </Link>
        <Link href="/self-care" className={router.pathname === '/self-care' ? styles.active : ''}>
          Self-Care
        </Link>
        <Link href="/affirmations" className={router.pathname === '/affirmations' ? styles.active : ''}>
          Affirmations
        </Link>
        <Link href="/chatbot" className={router.pathname === '/chatbot' ? styles.active : ''}>
          AI Support
        </Link>
      </div>
    </nav>
  );
}