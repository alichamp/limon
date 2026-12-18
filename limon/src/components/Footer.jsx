import styles from './Footer.module.css'
function Footer() {
  return <footer className={styles.footer} id="about"><div className={styles.inner}><a className={styles.brand} href="#" aria-label="Limon — на главную"><span className={styles.brandMark} aria-hidden="true">l</span><span>limon</span></a><p>Поближе к природе. Поближе к себе.</p><span className={styles.copyright}>© 2026 Limon travel</span></div></footer>
}
export default Footer
