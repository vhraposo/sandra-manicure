import Header from './components/Header'
import Hero from './components/Hero'
import Strip from './components/Strip'
import Sobre from './components/Sobre'
import Servicos from './components/Servicos'
import Diferenciais from './components/Diferenciais'
import Depoimento from './components/Depoimento'
import CtaWhatsApp from './components/CtaWhatsApp'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="font-lato bg-rose-50 text-[#3a2030] overflow-x-hidden">
      <Header />
      <Hero />
      <Strip />
      <Sobre />
      <Servicos />
      <Diferenciais />
      <Depoimento />
      <CtaWhatsApp />
      <Footer />
    </div>
  )
}
