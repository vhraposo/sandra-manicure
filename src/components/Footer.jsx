export default function Footer() {
  return (
    <footer className="bg-[#3a1020] py-9 px-6 text-center">
      <p className="font-playfair text-xl text-rose-200 mb-1">Sandra Vicentini</p>
      <p className="text-[10px] tracking-[3px] uppercase text-[#6a4050]">Manicure &amp; Pedicure</p>
      <div className="w-10 h-px bg-[#8b2252] mx-auto my-4" />
      <p className="text-xs text-[#5a3545]">
        © {new Date().getFullYear()} Sandra Vicentini · Todos os direitos reservados
      </p>
    </footer>
  )
}
