import { CheckCircle2, Smartphone, Monitor } from "lucide-react"

export function Screens() {
  return (
    <figure className="min-w-0">
      <div className="flex flex-col items-center justify-center gap-5 rounded-[2rem] bg-gradient-to-br from-[#102d29] to-[#205849] px-4 py-8 text-sm text-[#16372f] sm:flex-row sm:gap-3">
        <div className="w-full max-w-[238px] shrink-0 rounded-[2rem] border-[7px] border-[#141e21] bg-[#faf9f4] px-4 pb-6 pt-3 shadow-xl">
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[#141e21]" />
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider"><Smartphone size={15} aria-hidden /> Android</p>
          <p className="my-3 text-xl font-bold">Guest check-in</p>
          <p aria-label="Masked mobile number">••••• •••••</p>
          <p className="mt-4 font-semibold">Returning guest</p>
          <p className="mt-1">Last visit</p>
          <p>Massage · 60 min</p>
          <div className="mt-5 rounded-2xl bg-[#103d33] p-3 text-white">
            <p className="font-medium text-[#f6dba1]">Today’s visit</p>
            <p className="mt-2">Massage · 60 min</p>
            <p>₹2,000 · 10% off</p>
            <p className="mt-3 border-t border-white/30 pt-2 text-lg font-bold">₹1,800</p>
            <p>Online payment</p>
          </div>
        </div>
        <div className="w-full max-w-sm">
          <div className="overflow-hidden rounded-xl border-[7px] border-[#141e21] bg-white shadow-xl">
            <div className="flex items-center gap-2 bg-[#edf2ed] px-4 py-3 font-semibold">
              <Monitor size={16} aria-hidden /> Web dashboard
            </div>
            <div className="p-4">
              <p>Today’s revenue</p>
              <p className="mb-4 mt-1 text-3xl font-bold">₹1,800</p>
              <p className="flex items-center gap-2 font-semibold"><CheckCircle2 size={16} aria-hidden /> 1 recorded visit</p>
              <p className="my-2">Massage · 60 min</p>
              <dl className="space-y-2 border-t pt-3 tabular-nums">
                {[["Menu price", "₹2,000"], ["Discount (10%)", "−₹200"], ["Net · online", "₹1,800"]].map(([term, value]) => (
                  <div key={term} className="flex flex-wrap justify-between gap-1 last:font-bold">
                    <dt>{term}</dt><dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="mx-auto h-5 w-12 bg-[#141e21]" />
          <div className="mx-auto h-1.5 w-32 rounded-full bg-[#141e21]" />
        </div>
      </div>
      <figcaption className="mt-3 text-center text-sm text-gray-600">Illustrative screens · Sample data</figcaption>
    </figure>
  )
}

const steps = [
  ["Phone", "Once the guest decides to book, staff look up their mobile number.", "Mobile number", "••••• •••••", "One matching guest"],
  ["Guest", "For a first visit, reception adds a name. For a returning guest, staff can review previous treatments.", "Returning guest", "Previous visit", "Massage · 60 minutes"],
  ["Treatment", "Choose a service and a 60- or 90-minute session.", "Treatment", "Massage · 60 min", "Menu price ₹2,000"],
  ["Specialist", "Assign the team member providing the treatment.", "Assigned specialist", "Specialist A", "Massage · 60 minutes"],
  ["Room", "Select the room for the visit.", "Room assignment", "Room 2", "Specialist A · 60 minutes"],
  ["Review and payment", "Check the details, apply a flat or percentage discount if needed, record cash or online payment and save the visit.", "₹2,000 less 10%", "₹1,800 recorded", "Online · Room 2 · Specialist A"],
]

export function Walkthrough() {
  return (
    <div className="mt-8 divide-y divide-gray-200 rounded-3xl border border-gray-200 bg-white px-5 sm:px-8">
      {steps.map(([label, text, field, value, note], i) => (
        <details key={label} {...{ name: "booking" }} open={i === 0} className="group">
          <summary className="cursor-pointer py-5 font-semibold text-gray-900 marker:text-red-600 group-open:text-red-700">
            <span className="ml-2 mr-3 text-sm text-gray-500">0{i + 1}</span>{label}
          </summary>
          <div className="grid items-center gap-5 pb-6 md:grid-cols-2">
            <p className="leading-7 text-gray-700">{text}</p>
            <div className="rounded-2xl bg-[#103d33] p-6 text-white">
              <p className="text-sm text-[#f6dba1]">{field}</p>
              <p className="my-2 text-xl font-semibold">{value}</p>
              <p className="text-sm">{note}</p>
            </div>
          </div>
        </details>
      ))}
    </div>
  )
}
