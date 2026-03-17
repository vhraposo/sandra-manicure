const WA_LINK =
  'https://wa.me/5543968377874?text=Ol%C3%A1%20Sandra!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio.'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-rose-50/95 backdrop-blur-md border-b border-rose-200 px-6 md:px-10 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-rose-400 to-rose-700 flex items-center justify-center text-xl flex-shrink-0 shadow-sm">
          💅
        </div>
        <div>
          <p className="font-playfair font-bold text-[#5c1035] text-lg leading-tight">
            Sandra Vicentini
          </p>
          <p className="text-[10px] tracking-[2.5px] uppercase text-rose-500 font-light">
            Manicure &amp; Pedicure
          </p>
        </div>
      </div>

      <a
        href={WA_LINK}
        target="_blank"
        rel="noreferrer"
        className="bg-rose-600 hover:bg-rose-700 active:scale-95 text-white text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded-full transition-all duration-200 shadow-sm"
      >
        Agendar
      </a>
    </header>
  )
}
