import styles from '../Navbar.module.css'
import Link from 'next/link'

function Navbaar() {
  return (
    <div >
      <nav className={styles.nav}>
        <ul className={styles.links}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/blogs">Blogs</Link></li>
            <li><Link href="/contact">Contact us</Link></li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbaar
