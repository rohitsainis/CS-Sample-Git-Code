import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { PersonalizedHeroBanner } from 'cs-hero-banner-component';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <PersonalizedHeroBanner
        contentTypeUid={import.meta.env.VITE_CS_HERO_CONTENT_TYPE_UID}
        entryUid={import.meta.env.VITE_CS_HERO_ENTRY_UID}
      />
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
