import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import CoreHero from '@/components/ui/syntra-hero'
import { About, Contact, Footer, Method, Plans, Profile, Services, WhatsAppButton } from '@/components/sections/sections'

export default function App() {
  const [servicio, setServicio] = useState('INOS Diagnóstico')

  return (
    <MotionConfig reducedMotion='user'>
      <CoreHero>
        <Profile />
        <About />
        <Services />
        <Plans onSelect={setServicio} />
        <Method />
        <Contact servicio={servicio} setServicio={setServicio} />
      </CoreHero>
      <Footer />
      <WhatsAppButton />
    </MotionConfig>
  )
}
