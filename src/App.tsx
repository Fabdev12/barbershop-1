import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './sections/Hero/Hero'
import { Intro } from './sections/Intro/Intro'
import { Services } from './sections/Services/Services'
import { Features } from './sections/Features/Features'
import { About } from './sections/About/About'
import { Gallery } from './sections/Gallery/Gallery'
import { Location } from './sections/Location/Location'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Intro />
        <Services />
        <Features />
        <About />
        <Gallery />
        <Location />
      </main>
      <Footer />
    </>
  )
}