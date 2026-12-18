import styles from './Hero.module.css'
function Hero() {
  return <section className={styles.hero} aria-labelledby="hero-title"><div className={styles.copy}><h1 id="hero-title">Путешествуй налегке.</h1><p className={styles.description}>Красивые места, хорошие маршруты и немного времени для себя.</p><a className={styles.exploreLink} href="#routes">Смотреть маршруты</a></div><img className={styles.photo} src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85" alt="Тихое горное озеро среди леса" /></section>
}
export default Hero
