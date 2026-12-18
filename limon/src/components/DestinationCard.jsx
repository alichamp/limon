import styles from './DestinationCard.module.css'
function DestinationCard({ destination }) {
  return <article className={styles.card}><img className={styles.photo} src={destination.image} alt={destination.imageAlt} loading="lazy" /><div className={styles.content}><p className={styles.place}>{destination.place} <span>·</span> {destination.category}</p><h3>{destination.title}</h3><div className={styles.cardFooter}><span className={styles.duration}>{destination.duration}</span><span className={styles.price}>{destination.price}</span><a className={styles.details} href={`mailto:hello@limon.travel?subject=${encodeURIComponent(`Маршрут: ${destination.place}`)}`} aria-label={`Узнать о маршруте: ${destination.place}`}>Выбрать <span aria-hidden="true">→</span></a></div></div></article>
}
export default DestinationCard
