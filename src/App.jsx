import TopBar from './components/TopBar.jsx'
import Hero from './components/Hero.jsx'
import Capture from './components/Capture.jsx'
import Odds from './components/Odds.jsx'
import Work from './components/Work.jsx'
import Profile from './components/Profile.jsx'
import Contact from './components/Contact.jsx'
import { FreeLine } from './components/OffGrid.jsx'

export default function App() {
  return (
    <>
      <Capture />
      <FreeLine />
      <TopBar />
      <Hero />
      <Odds />
      <main>
        <Work />
        <Profile />
      </main>
      <Contact />
    </>
  )
}
