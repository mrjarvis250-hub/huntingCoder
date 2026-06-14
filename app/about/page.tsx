import Link from 'next/link';
import styles from '../about.module.css';

export default function About() {
  return (
    <div className={styles.container}>
      <div className={styles.contentWrapper}>
        
        {/* Header Section */}
        <header className={styles.header}>
          <h1 className={styles.title}>
            About <span className={styles.brandHighlight}>Hunting Coder</span>
          </h1>
          <p className={styles.subtitle}>
            A platform created for programmers, by a programmer. Hunting down bugs, sharing knowledge, and building a community.
          </p>
        </header>

        {/* Main Content Grid */}
        <div className={styles.grid}>
          
          {/* Our Story Card */}
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>🚀 The Mission</h2>
            <p className={styles.cardText}>
              Hunting Coder was born out of a passion for problem-solving. In the world of web development, we are constantly hunting for the right logic, the missing semicolon, or the perfect architecture.
            </p>
            <p className={styles.cardText}>
              This blog serves as a digital garden where I share tutorials, tips, and insights to help you become a better developer and tackle your coding challenges head-on.
            </p>
          </div>

          {/* Creator Profile Card */}
          <div className={`${styles.card} ${styles.creatorCard}`}>
            <h2 className={styles.cardTitle}>👋 Meet the Creator</h2>
            <p className={styles.cardText}>
              Hi, I am <span className={styles.creatorName}>Anshik Shukla</span>, the developer behind Hunting Coder. 
            </p>
            <p className={styles.cardText}>
              I built this platform using Next.js to combine my love for coding with my desire to help others learn. Whether you are just starting out or you are a seasoned pro, I hope you find value in the content here.
            </p>
            
            <Link href="/contact" className={styles.button}>
              Get in Touch with creator and also drop your message 😊
            </Link>
          </div>

        </div>

        {/* Footer/Navigation Link */}
        <div className={styles.footer}>
          <p className={styles.footerText}>Ready to start learning?</p>
          <Link href="/blogs" className={styles.footerLink}>
            Read the latest blogs &rarr;
          </Link>
        </div>

      </div>
    </div>
  );
}