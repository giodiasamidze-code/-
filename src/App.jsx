import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { SectionGeography } from './components/SectionGeography'
import { SectionAgriculture } from './components/SectionAgriculture'
import { SectionCulture } from './components/SectionCulture'
import { SectionHistory } from './components/SectionHistory'
import { SectionCuisine } from './components/SectionCuisine'
import { Footer } from './components/Footer'
import { LiveWallpaper } from './components/LiveWallpaper'

export default function App() {
  return (
    <div className="relative min-h-svh text-guria-cream antialiased">
      <LiveWallpaper />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <SectionGeography />
          <SectionAgriculture />
          <SectionCulture />
          <SectionHistory />
          <SectionCuisine />
        </main>
        <Footer />
      </div>
    </div>
  )
}
