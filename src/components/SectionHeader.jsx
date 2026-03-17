export default function SectionHeader({ eyebrow, title }) {
  return (
    <div className="text-center mb-12">
      <p className="text-[11px] tracking-[4px] uppercase text-rose-500 mb-2">{eyebrow}</p>
      <h2 className="font-playfair font-bold text-[#5c1035] text-4xl">{title}</h2>
      <div className="w-14 h-0.5 bg-gradient-to-r from-rose-500 to-rose-200 rounded-full mx-auto mt-4" />
    </div>
  )
}
