const WA_LINK =
  'https://wa.me/5543968377874?text=Ol%C3%A1%20Sandra!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio.'

function NailsIllustration() {
  return (
    <svg
      viewBox="0 0 500 500"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute right-0 bottom-0 h-full max-w-[50%] pointer-events-none opacity-20 select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ng1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ff8db8" />
          <stop offset="100%" stopColor="#c9537a" />
        </linearGradient>
        <linearGradient id="ng2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f5c0d5" />
          <stop offset="100%" stopColor="#e8a0c0" />
        </linearGradient>
        <linearGradient id="sg1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f8d8c8" />
          <stop offset="100%" stopColor="#eab898" />
        </linearGradient>
      </defs>
      <ellipse cx="260" cy="420" rx="100" ry="65" fill="url(#sg1)" />
      <rect x="205" y="420" width="110" height="80" rx="14" fill="url(#sg1)" />
      <rect x="130" y="270" width="32" height="170" rx="16" fill="url(#sg1)" />
      <rect x="128" y="222" width="36" height="62" rx="18" fill="url(#ng1)" />
      <rect x="168" y="242" width="36" height="196" rx="18" fill="url(#sg1)" />
      <rect x="166" y="190" width="40" height="68" rx="20" fill="url(#ng2)" />
      <rect x="210" y="225" width="40" height="212" rx="20" fill="url(#sg1)" />
      <rect x="208" y="168" width="44" height="74" rx="22" fill="url(#ng1)" />
      <rect x="256" y="242" width="38" height="196" rx="19" fill="url(#sg1)" />
      <rect x="254" y="190" width="42" height="68" rx="21" fill="url(#ng2)" />
      <rect
        x="305"
        y="320"
        width="34"
        height="120"
        rx="17"
        fill="url(#sg1)"
        transform="rotate(-15,322,380)"
      />
      <rect
        x="308"
        y="290"
        width="36"
        height="56"
        rx="18"
        fill="url(#ng1)"
        transform="rotate(-15,326,318)"
      />
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[500px] flex items-center justify-center px-6 md:px-16 py-20 bg-gradient-to-br from-[#3a1020] via-[#8b2252] to-rose-400">
      {/* Círculos decorativos */}
      <div className="absolute top-[-80px] right-[-60px] w-[420px] h-[420px] rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute bottom-[-60px] left-[5%] w-[260px] h-[260px] rounded-full bg-rose-400/10 pointer-events-none" />
      <div className="absolute top-10 right-[180px] w-40 h-40 rounded-full bg-rose-200/8 pointer-events-none" />

      <NailsIllustration />

      <div className="relative z-10 text-center max-w-2xl animate-fadeUp">
        <p className="text-[11px] tracking-[4px] uppercase text-rose-200 mb-4">
          ✦ Cuidado com carinho ✦
        </p>

        <h1 className="font-playfair font-bold text-white text-5xl md:text-6xl leading-[1.1] mb-5 drop-shadow-lg">
          Unhas impecáveis,{' '}
          <em className="text-rose-200 not-italic italic">você merece isso</em>
        </h1>

        <p className="text-rose-100 font-light text-lg leading-relaxed max-w-md mx-auto mb-8">
          Serviço de manicure e pedicure com atenção, higiene e muito capricho.
          Cada detalhe feito com amor para você se sentir bem.
        </p>

        <a
          href={WA_LINK}
          target="_blank"
          rel="noreferrer"
          className="inline-block bg-white text-[#5c1035] font-bold text-sm tracking-widest uppercase px-10 py-4 rounded-full shadow-[0_6px_30px_rgba(92,16,53,0.4)] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(92,16,53,0.5)] transition-all duration-200"
        >
          ✨ Agende pelo WhatsApp
        </a>
      </div>
    </section>
  )
}
