import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import DestinationsSection from './components/DestinationsSection.jsx'
import Footer from './components/Footer.jsx'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.page}>
      <Header />
      <main>
        <Hero />
        <DestinationsSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
