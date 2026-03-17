const badges = [
  'Material esterilizado',
  'Atendimento personalizado',
  'Pontualidade',
  'Ambiente aconchegante',
]

export default function Sobre() {
  return (
    <section className="bg-white py-20 px-6 md:px-10">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Visual decorativo */}
        <div className="relative bg-gradient-to-br from-rose-100 to-rose-200 rounded-3xl min-h-[300px] flex items-center justify-center overflow-hidden">
          <div className="absolute top-[-40px] right-[-40px] w-48 h-48 rounded-full bg-rose-400/10" />
          <div className="relative z-10 text-center">
            <span className="text-8xl leading-none block mb-4">💅</span>
            <span className="text-[11px] tracking-[3px] uppercase text-[#8b2252] font-bold">
              Sandra Vicentini
            </span>
          </div>
        </div>

        {/* Texto */}
        <div>
          <h2 className="font-playfair font-bold text-[#5c1035] text-4xl leading-tight mb-5">
            Feito com capricho,{' '}
            <em className="text-rose-500">do jeito certo</em>
          </h2>
          <p className="text-[#9a6070] font-light text-base leading-relaxed mb-4">
            Sou a Sandra, manicure e pedicure com anos de experiência e um cuidado todo especial
            com cada cliente. Aqui você é tratada como merece: com atenção, tempo e carinho.
          </p>
          <p className="text-[#9a6070] font-light text-base leading-relaxed mb-7">
            Uso material descartável, esterilização adequada e produtos de qualidade.
            Porque beleza e saúde andam juntas.
          </p>

          <div className="flex flex-wrap gap-2.5">
            {badges.map((b) => (
              <span
                key={b}
                className="bg-rose-50 border border-rose-200 text-[#5c1035] rounded-full px-4 py-1.5 text-sm"
              >
                {b}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
