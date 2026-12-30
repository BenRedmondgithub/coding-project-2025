import { useEffect, useState } from 'react'
import Hero from './Components/Hero'
import Navbar from './Components/Navbar'
import Heritage from './pages/Heritage'

const App = () => {
  const [isHeritage, setIsHeritage] = useState(
    () => window.location.hash === '#heritage',
  )

  useEffect(() => {
    const updatePage = () => setIsHeritage(window.location.hash === '#heritage')
    window.addEventListener('hashchange', updatePage)
    return () => window.removeEventListener('hashchange', updatePage)
  }, [])

  return (
    <>
      <Navbar isHeritage={isHeritage} />
      {isHeritage ? <Heritage /> : <Hero />}
    </>
  )
}

export default App