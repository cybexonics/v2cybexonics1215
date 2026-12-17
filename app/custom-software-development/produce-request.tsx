import { ArrowDown, Sprout, Store, ClipboardList } from "lucide-react"

export default function ProduceRequest() {
  return (
    <figure className="mx-auto w-full max-w-xl text-slate-950">
      <div className="rounded-[2rem] bg-[#eff4ef] bg-[radial-gradient(#c9d7d0_1px,transparent_1px)] bg-[size:18px_18px] p-4 sm:p-8">
        <div className="rounded-2xl border border-black/5 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
            <Store aria-hidden size={18} /> Buyer request <span className="ml-auto font-mono">#042</span>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold tracking-tight sm:text-4xl">500 kg</p>
              <p className="mt-1 font-medium text-slate-600">Apples · Grade A</p>
            </div>
            <svg viewBox="0 0 110 78" className="w-24" aria-hidden="true">
              <path d="M49 43Q45 21 65 7" stroke="#714526" strokeWidth="4" fill="none" />
              <path d="M50 26Q29 28 23 6Q48 3 50 26" fill="#397351" />
              <path d="M57 17Q71 -2 91 8Q80 28 57 17" fill="#194839" />
              <path d="M51 28C19 11 10 48 33 70Q40 77 51 72Q64 77 71 68C94 39 79 12 51 28" fill="#dc2626" />
              <path d="M36 34Q29 37 30 45" fill="none" stroke="#ffc0aa" strokeWidth="5" strokeLinecap="round" />
              <path d="M82 43Q78 32 87 25" fill="none" stroke="#714526" strokeWidth="3" />
              <path d="M81 41C61 30 53 52 68 70Q73 76 81 72Q91 76 96 69C109 48 101 30 81 41" fill="#ef6241" />
            </svg>
          </div>
        </div>
        <ArrowDown aria-hidden className="mx-auto my-2 text-emerald-900" size={20} />
        <div className="rounded-2xl bg-[#123b33] p-4 text-white shadow-lg sm:p-6">
          <p className="flex items-center gap-2 text-sm font-semibold text-emerald-100">
            <ClipboardList aria-hidden size={18} /> Exporter review · #042
          </p>
          <p className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl">500 of 500 kg offered</p>
          <div className="my-3 flex h-3 gap-1 overflow-hidden rounded-full" aria-hidden="true">
            <span className="basis-3/5 bg-[#98e4bc]" />
            <span className="basis-2/5 bg-[#ffcf80]" />
          </div>
          <p className="text-sm text-emerald-50">2 offers to review · 0 kg unfilled</p>
        </div>
        <div className="mx-auto h-5 w-1/2 border-x-2 border-emerald-900/40" aria-hidden="true" />
        <div className="grid grid-cols-2 gap-3">
          {["300 kg", "200 kg"].map((offer, i) => (
            <div className="rounded-2xl border border-black/5 bg-white p-3 shadow-sm sm:p-5" key={offer}>
              <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-600">
                <Sprout size={18} aria-hidden className={i ? "text-amber-700" : "text-emerald-700"} /> Grower {i + 1}
              </p>
              <p className="mt-2 text-lg font-bold sm:text-2xl">{offer}</p>
              <p className="text-sm text-slate-600">Offered</p>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-center text-sm text-gray-600 dark:text-gray-300">Illustrative concept · Sample data</figcaption>
    </figure>
  )
}
