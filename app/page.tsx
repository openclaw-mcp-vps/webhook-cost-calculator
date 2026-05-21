"use client"
import { useState } from "react"

function calc(vol: number, fail: number, retries: number, payloadKb: number) {
  const attempts = vol * (1 + (fail / 100) * retries)
  const gbOut = (attempts * payloadKb) / (1024 * 1024)
  const compute = attempts * 0.000002
  const bandwidth = gbOut * 0.09
  const queue = attempts * 0.0000004
  return { attempts: Math.round(attempts), gbOut: gbOut.toFixed(3), compute: compute.toFixed(2), bandwidth: bandwidth.toFixed(2), queue: queue.toFixed(2), total: (compute + bandwidth + queue).toFixed(2) }
}

export default function Page() {
  const [vol, setVol] = useState(100000)
  const [fail, setFail] = useState(5)
  const [retries, setRetries] = useState(3)
  const [payload, setPayload] = useState(2)
  const r = calc(vol, fail, retries, payload)

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-mono">
      <section className="max-w-3xl mx-auto px-4 py-20 text-center">
        <span className="text-xs uppercase tracking-widest text-[#58a6ff] border border-[#58a6ff33] px-3 py-1 rounded-full">Webhook Infrastructure</span>
        <h1 className="mt-6 text-4xl font-bold text-white leading-tight">Calculate Webhook Costs<br /><span className="text-[#58a6ff]">Before You Build</span></h1>
        <p className="mt-4 text-[#8b949e] max-w-xl mx-auto">Estimate monthly delivery, retry, and bandwidth expenses across cloud providers based on your expected volume and failure rates.</p>
      </section>

      <section className="max-w-3xl mx-auto px-4 pb-16">
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 grid gap-5">
          <h2 className="text-lg font-semibold text-white">Configure Your Webhook Setup</h2>
          {[{label:"Monthly Webhook Volume",val:vol,set:setVol,min:1000,max:10000000,step:1000,fmt:(v:number)=>v.toLocaleString()},{label:"Failure Rate (%)",val:fail,set:setFail,min:0,max:50,step:1,fmt:(v:number)=>v+"%"},{label:"Retries per Failure",val:retries,set:setRetries,min:0,max:10,step:1,fmt:(v:number)=>v+"x"},{label:"Avg Payload Size (KB)",val:payload,set:setPayload,min:1,max:512,step:1,fmt:(v:number)=>v+" KB"}].map(({label,val,set,min,max,step,fmt})=>(
            <div key={label}>
              <div className="flex justify-between text-sm mb-1"><span className="text-[#8b949e]">{label}</span><span className="text-[#58a6ff] font-semibold">{fmt(val)}</span></div>
              <input type="range" min={min} max={max} step={step} value={val} onChange={e=>set(Number(e.target.value))} className="w-full accent-[#58a6ff] bg-[#0d1117] h-1 rounded" />
            </div>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[{label:"Total Attempts",val:r.attempts.toLocaleString()},{label:"Bandwidth Out",val:r.gbOut+" GB"},{label:"Compute Cost",val:"$"+r.compute},{label:"Queue Cost",val:"$"+r.queue}].map(({label,val})=>(
              <div key={label} className="bg-[#0d1117] border border-[#30363d] rounded-lg p-3 text-center">
                <div className="text-xs text-[#8b949e] mb-1">{label}</div>
                <div className="text-[#58a6ff] font-bold text-lg">{val}</div>
              </div>
            ))}
          </div>
          <div className="bg-[#58a6ff11] border border-[#58a6ff33] rounded-lg p-4 flex justify-between items-center">
            <span className="text-white font-semibold">Estimated Monthly Total</span>
            <span className="text-3xl font-bold text-[#58a6ff]">${r.total}</span>
          </div>
          <p className="text-xs text-[#8b949e]">Based on AWS Lambda + SQS + data transfer pricing. Actual costs vary by provider and region.</p>
        </div>
      </section>

      <section className="max-w-sm mx-auto px-4 pb-20 text-center">
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8">
          <div className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$9<span className="text-xl text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Full calculator with multi-provider comparison, CSV export, and saved scenarios.</p>
          <ul className="text-left text-sm space-y-2 mb-8">
            {["AWS, GCP & Azure pricing","Retry cost breakdown","Save & share scenarios","CSV cost export","Priority support"].map(f=>(
              <li key={f} className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span>{f}</li>
            ))}
          </ul>
          <a href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"} className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors">Get Pro Access</a>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-4 pb-20">
        <h2 className="text-xl font-bold text-white mb-6 text-center">FAQ</h2>
        <div className="space-y-4">
          {[{q:"How accurate are these estimates?",a:"The calculator uses current AWS Lambda, SQS, and data transfer list prices. Costs vary by region, reserved capacity, and negotiated rates — treat these as planning baselines."},{q:"What counts as a webhook attempt?",a:"Each initial delivery plus every retry counts as one attempt. A 5% failure rate with 3 retries means up to 1.15 attempts per webhook on average."},{q:"Can I compare other cloud providers?",a:"The Pro plan includes side-by-side AWS, GCP, and Azure breakdowns so you can choose the most cost-effective infrastructure for your volume."}].map(({q,a})=>(
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Webhook Cost Calculator · <a href="#" className="hover:text-[#58a6ff]">Privacy</a>
      </footer>
    </main>
  )
}
