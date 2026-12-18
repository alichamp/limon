import destinations from '../data/destinations.js'
import DestinationCard from './DestinationCard.jsx'
import styles from './DestinationsSection.module.css'
function DestinationsSection() {
  return <section className={styles.section} id="routes" aria-labelledby="routes-title"><div className={styles.heading}><h2 id="routes-title">Выбирай поездку</h2><p>Шесть мест, куда хочется вернуться.</p></div><div className={styles.grid}>{destinations.map((destination) => <DestinationCard destination={destination} key={destination.id} />)}</div></section>
}
export default DestinationsSection
