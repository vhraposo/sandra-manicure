import SectionHeader from './SectionHeader'

const stats = [
  { num: '10+', label: 'anos de experiência' },
  { num: '100%', label: 'material descartável' },
  { num: '★ 5', label: 'avaliação das clientes' },
  { num: '♡', label: 'atendimento com carinho' },
]

function StatCard({ num, label }) {
  return (
    <div className="text-center py-6">
      <div className="font-playfair font-bold text-rose-500 text-5xl leading-none mb-2">{num}</div>
      <div className="text-[#9a6070] text-sm font-light tracking-wide">{label}</div>
    </div>
  )
}

export default function Diferenciais() {
  return (
    <section className="bg-white py-20 px-6 md:px-10">
      <div className="max-w-4xl mx-auto">
        <SectionHeader eyebrow="Por que escolher a Sandra" title="Números que dizem muito" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-rose-100">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  )
}
