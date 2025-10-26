
import './App.css'
import HeroCarousel from './components/sections/hero/HeroCarousel'
import Products from './components/sections/products/Products'
import Navbar from './components/layout/Navbar'

function App() {

  return (
    <>
      <Navbar />
      <main>
        <HeroCarousel />
        <Products />
      </main>

    </>
  )
}

export default App
