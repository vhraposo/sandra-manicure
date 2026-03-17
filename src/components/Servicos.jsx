import SectionHeader from './SectionHeader'

const services = [
  {
    icon: '💅',
    title: 'Manicure',
    desc: 'Limpeza das cutículas, lixamento, modelagem e esmaltação com acabamento profissional. Resultado duradouro e bonito.',
    tag: 'Simples ou em gel',
  },
  {
    icon: '🦶',
    title: 'Pedicure',
    desc: 'Corte e limpeza das unhas dos pés, remoção de calos, hidratação e esmaltação. Seus pés no conforto que merecem.',
    tag: 'Simples ou em gel',
  },
  {
    icon: '✨',
    title: 'Esmaltação em Gel',
    desc: 'Durabilidade de até 3 semanas com brilho intenso e cor viva. Ideal para quem quer praticidade sem abrir mão da beleza.',
    tag: 'Mãos ou pés',
  },
  {
    icon: '🌸',
    title: 'Mãos + Pés',
    desc: 'O combo completo: manicure e pedicure juntos no mesmo atendimento. Cuide de tudo de uma vez com todo o capricho.',
    tag: 'Pacote especial',
  },
]

function ServiceCard({ icon, title, desc, tag }) {
  return (
    <div className="bg-white border border-rose-100 rounded-2xl p-8 text-center hover:-translate-y-1.5 hover:shadow-[0_14px_44px_rgba(139,34,82,0.1)] transition-all duration-200">
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-100 to-rose-200 mx-auto mb-5 flex items-center justify-center text-3xl">
        {icon}
      </div>
      <h3 className="font-playfair text-xl text-[#5c1035] mb-2.5">{title}</h3>
      <p className="text-[#9a6070] text-sm font-light leading-relaxed mb-5">{desc}</p>
      <div className="pt-4 border-t border-rose-100">
        <span className="text-xs text-rose-500 tracking-widest uppercase font-bold">{tag}</span>
      </div>
    </div>
  )
}

export default function Servicos() {
  return (
    <section className="bg-rose-50 py-20 px-6 md:px-10">
      <div className="max-w-5xl mx-auto">
        <SectionHeader eyebrow="O que fazemos" title="Nossos Serviços" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  )
}
