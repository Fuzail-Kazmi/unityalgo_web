import React from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/Footer'
import { AboutPgLandingSection } from './aboutHero'
import { WhoWeAre } from './whoWeAre'
import { OurStory } from './ourStory'
import { OurApproach } from './ourApproach'
import { WhyTrustUs } from './whyTrustUs'
import { VisionAndPromise } from './visionAndPromise'

const Index = () => {
  return (
    <div >
      <Header />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <AboutPgLandingSection />
        <WhoWeAre />
        <OurStory />
        <OurApproach />
        <WhyTrustUs />
        <VisionAndPromise />
      </div>
      <Footer />
    </div>
  )
}

export default Index