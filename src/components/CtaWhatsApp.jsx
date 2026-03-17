function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 flex-shrink-0">
      <path
        d="M16 3C8.82 3 3 8.82 3 16c0 2.29.6 4.44 1.65 6.31L3 29l6.86-1.62A13 13 0 1016 3z"
        fill="white"
        opacity=".9"
      />
      <path
        d="M12.1 9.5c-.38-.88-.78-.9-1.14-.9-.3 0-.64-.01-.98-.01-.34 0-.9.13-1.37.63s-1.8 1.76-1.8 4.3 1.84 4.98 2.1 5.32c.26.34 3.57 5.65 8.77 7.7 1.22.47 2.18.75 2.92.96 1.23.3 2.35.26 3.24.16.99-.12 3.04-1.24 3.47-2.44.43-1.2.43-2.23.3-2.44-.13-.22-.47-.34-1-.6-.52-.26-3.04-1.5-3.51-1.67-.47-.17-.81-.26-1.15.26-.34.52-1.3 1.67-1.6 2-.3.34-.6.38-1.12.13-.52-.26-2.2-.8-4.2-2.58-1.55-1.38-2.6-3.08-2.9-3.6-.3-.52-.03-.8.22-1.06.23-.23.52-.6.78-.9.26-.3.34-.52.52-.86.17-.34.09-.64-.04-.9C13.74 13.56 12.5 10.42 12.1 9.5z"
        fill="#25D366"
      />
    </svg>
  )
}

const WA_LINK =
  'https://wa.me/5543968377874?text=Ol%C3%A1%20Sandra!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20de%20manicure%20e%20pedicure!'

export default function CtaWhatsApp() {
  return (
    <section className="bg-gradient-to-br from-[#3a1020] via-[#8b2252] to-rose-500 py-24 px-6 text-center">
      <p className="text-[11px] tracking-[4px] uppercase text-rose-200 mb-4">
        ✦ Pronta para se cuidar? ✦
      </p>

      <h2 className="font-playfair font-bold text-white text-4xl md:text-5xl leading-tight mb-4">
        Agende agora com
        <br />
        <em className="text-rose-200 italic">Sandra Vicentini</em>
      </h2>

      <p className="text-rose-200 font-light text-base max-w-md mx-auto mb-10 leading-relaxed">
        Entre em contato pelo WhatsApp e garanta seu horário.
        Rápido, fácil e sem complicação.
      </p>

      <a
        href={WA_LINK}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#1db954] text-white font-bold text-base px-12 py-5 rounded-full shadow-[0_8px_36px_rgba(0,0,0,0.3)] hover:-translate-y-1 hover:shadow-[0_14px_48px_rgba(0,0,0,0.4)] transition-all duration-200"
      >
        <WhatsAppIcon />
        Falar no WhatsApp
      </a>

      <p className="mt-5 text-rose-300/70 text-sm">
        📞 +55 (43) 9683-7874 · Resposta rápida · Agendamento fácil
      </p>
    </section>
  )
}
