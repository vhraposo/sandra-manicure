const items = ['Manicure', 'Pedicure', 'Esmaltação simples', 'Esmaltação em gel', 'Cutículas']

export default function Strip() {
  return (
    <div className="bg-[#8b2252] px-6 py-4 flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
      {items.map((item, i) => (
        <span key={item} className="flex items-center gap-7">
          <span className="text-rose-100 text-[11px] tracking-[2.5px] uppercase font-light">
            {item}
          </span>
          {i < items.length - 1 && (
            <span className="text-rose-400 text-base">✦</span>
          )}
        </span>
      ))}
    </div>
  )
}
