import { Check, CheckCheck, MapPin, Package, Truck, Wifi } from "lucide-react"

export default function DeliveryPreview() {
  return (
    <figure className="mx-auto w-full max-w-xl text-slate-900">
      <div className="relative isolate aspect-[1.1] rounded-[2rem] bg-[#f5f4f1] text-[clamp(10px,2.85vw,16px)] lg:text-[1.35vw] xl:text-base">
        <div className="absolute inset-0 rounded-[inherit] opacity-50 [background:radial-gradient(#b4b1ae_1px,transparent_1px)_0_0/16px_16px]" />
        <div className="absolute right-[5%] top-[9%] w-[83%] overflow-hidden rounded-[1em] border-[0.38em] border-[#21232b] bg-white shadow-xl">
          <div className="flex items-center gap-1 bg-[#21232b] px-[.75em] pb-[.45em] pt-[.2em] text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-red-400" /><span className="h-1.5 w-1.5 rounded-full bg-white/60" />
            <span className="ml-auto text-[.8em]">Operations / Dispatch</span>
          </div>
          <div className="ml-[34%] p-[1em]">
            <div className="flex items-center justify-between text-[.85em] font-medium">Today’s deliveries <Truck size="1.3em" /></div>
            <p className="mt-[.3em] text-[1.8em] font-bold leading-tight">18 <span className="text-[.5em] font-medium text-slate-600">of 24 complete</span></p>
            <div className="mb-[1em] mt-[.6em] h-[.45em] rounded-full bg-slate-100"><div className="h-full w-3/4 rounded-full bg-red-600" /></div>
            {["1048", "1049", "1050"].map((order, i) => (
              <div key={order} className="flex items-center justify-between border-t py-[.8em] text-[.82em]">
                <span>#{order}</span>
                <span className={i ? "text-slate-600" : "font-semibold text-emerald-800"}>{i ? "In transit" : "Delivered"}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-[7%] left-[5%] w-[37%] rounded-[2em] border-[.4em] border-[#161820] bg-white p-[.8em] shadow-2xl">
          <div className="mb-[.8em] flex items-center justify-between text-[.7em] font-semibold">10:24 <span className="h-[.72em] w-[4em] rounded-full bg-slate-900" /><Wifi size="1.2em" /></div>
          <p className="font-bold">Order #1048</p>
          <div className="relative my-[.8em] overflow-hidden rounded-[.8em] bg-[#f1f0eb]">
            <svg viewBox="0 0 160 116" className="w-full" aria-hidden="true">
              <path d="M-5 32L84 74L165 41M90 -5L41 125M125 -8L105 41L172 77M5 84L95 130M14 0L150 109" fill="none" stroke="white" strokeWidth="9"/>
              <path d="M26 89L48 55L84 74L131 48" stroke="#dc2626" strokeWidth="4" fill="none" strokeLinejoin="round" />
              <circle cx="26" cy="89" r="6" fill="#172232" stroke="white" strokeWidth="2"/>
            </svg>
            <MapPin className="absolute right-[9%] top-[13%] h-[30%] w-auto fill-red-600 text-white" aria-hidden />
          </div>
          <p className="flex items-center gap-1 text-[.83em] font-semibold text-emerald-800"><Check size="1.2em" /> Delivered</p>
          <p className="my-[.7em] flex items-center gap-1 text-[.8em]"><Package size="1.2em" /> 2 parcels</p>
          <div className="flex items-center gap-1 border-t pt-[.75em] text-[.75em] text-slate-600"><CheckCheck size="1.2em" /> Office updated</div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-sm text-gray-600 dark:text-gray-300">Illustrative workflow · A driver confirms delivery and the office sees the update.</figcaption>
    </figure>
  )
}
