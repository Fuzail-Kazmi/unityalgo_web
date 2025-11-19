import { Header } from '@/components/header'
import { Footer } from '@/components/Footer'
import PrivacyPolicyPage from './privacyPolicy';

const Index = () => {
  return (
    <div>
      <div className='min-h-screen'>
        <Header />
        <PrivacyPolicyPage />
      </div>
      <Footer />
    </div >
  )
}

export default Index;