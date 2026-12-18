import styles from './Header.module.css'
function Header() {
  return <header className={styles.header}><a className={styles.brand} href="#" aria-label="Limon — на главную"><span className={styles.brandMark} aria-hidden="true">l</span><span>limon</span></a><nav className={styles.navigation} aria-label="Основная навигация"><a href="#routes">Маршруты</a><a href="#about">О нас</a></nav><a className={styles.contactLink} href="mailto:hello@limon.travel">Связаться <span aria-hidden="true">↗</span></a></header>
}
export default Header
