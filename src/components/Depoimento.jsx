import SectionHeader from './SectionHeader'

export default function Depoimento() {
  return (
    <section className="bg-rose-50 py-20 px-6 md:px-10">
      <div className="max-w-4xl mx-auto">
        <SectionHeader eyebrow="O que dizem as clientes" title="Quem já veio, voltou" />
        <div className="max-w-2xl mx-auto text-center">
          <span className="font-serif text-7xl text-rose-300 leading-none block mb-4">"</span>
          <p className="font-playfair italic text-[#5c1035] text-2xl leading-relaxed mb-6">
            A Sandra é incrível! Caprichosa, pontual e super higiênica. Minhas unhas nunca
            ficaram tão bem cuidadas. É o tipo de profissional que você não larga mais!
          </p>
          <span className="text-xs text-rose-500 tracking-[3px] uppercase font-bold">
            — Ana Paula M., cliente há 3 anos
          </span>
        </div>
      </div>
    </section>
  )
}
