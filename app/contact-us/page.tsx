import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/header'
import React from 'react'

const Index = () => {
  return (
    <div >
      <Header />
      <div className="min-h-screen py-24 px-2 md:px-4">
        <Contact />
      </div>
      <Footer />
    </div>
  )
}

export default Index