import { useState } from 'react'
import  Header from './components/Header.jsx'    
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Feature from './components/Feature.jsx'
import  Stats from './components/Stats.jsx'
import Products from './components/Products.jsx'
import Testimonials from './components/Testimonials.jsx'
import Newsletters from './components/Newsletters.jsx'
import Navigation from './components/Navigation.jsx'
import './App.css'
import FoodPromo from './components/FoodPromo.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header />
    <Stats  />
    
    <FoodPromo /> {/* This will render your function component */}
    
    <Feature  />
    <Hero />
    <Products />
    <Testimonials />
    <Newsletters  />
    <Footer />

    </>     
  )
}

export default App
