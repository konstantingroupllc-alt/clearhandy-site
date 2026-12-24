"use client"

import Reviews from "./Reviews"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  Wrench, Package, Tv, Lightbulb, Droplets, Blinds, Paintbrush, Home,
  Phone, Mail, MapPin, Menu,
} from "lucide-react"

function Brand() {
  return (
    <a href="#" aria-label="ClearHandy home" className="inline-flex shrink-0 items-center gap-2">
      <img src="/clearhandy-mark.svg" width="42" height="42" alt="" className="size-9 lg:size-[42px]" />
      <span className="hidden min-[375px]:inline text-[18px] lg:text-[25px] font-extrabold tracking-[-0.055em] text-[#071f44]">ClearHandy</span>
    </a>
  )
}

const services = [
  { icon: Wrench, title: "General Repairs & Maintenance", description: "Keeping your home in top shape with reliable, professional repairs.", image: "/service-repairs.png" },
  { icon: Package, title: "Furniture & Equipment Assembly", description: "Quick and accurate assembly of any furniture or equipment.", image: "/service-assembly.png" },
  { icon: Tv, title: "TV & Media Mounting", description: "Secure mounting of TVs, soundbars, and wire concealment.", image: "/service-tv.png" },
  { icon: Lightbulb, title: "Lighting & Electrical Fixtures", description: "Installation of ceiling fans, chandeliers, and light fixtures.", image: "/service-lighting.png" },
  { icon: Droplets, title: "Plumbing Fixtures & Kitchen", description: "Faucet, sink, toilet, and garbage disposal installation.", image: "/service-plumbing.png" },
  { icon: Blinds, title: "Window Treatments & Blinds", description: "Curtain rods, blinds, and window treatment installation.", image: "/service-blinds.png" },
  { icon: Paintbrush, title: "Painting & Drywall", description: "Interior painting and drywall repair.", image: "/service-painting.png" },
  { icon: Home, title: "Home Improvement & Installations", description: "Mailbox, washer/dryer, and general home installations.", image: "/service-home.png" },
]

const mobileTrustItems = [
  {
    title: "8 years of construction experience",
    desc: "Skilled in a wide range of repairs and installations.",
    icon: <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>,
  },
  {
    title: "Clean work, respect for your home",
    desc: "We keep the workspace clean and treat your home like our own.",
    icon: <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>,
  },
  {
    title: "All steps agreed on paper before we start",
    desc: "Clear scope. No changes, no surprises.",
    icon: <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" /></svg>,
  },
  {
    title: "Transparent pricing — no surprises",
    desc: "Fair, upfront pricing. What we agree on is what you pay.",
    icon: <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  },
]

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "limited" | "activation">("idle")

  const [reference, setReference] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === "sending" || status === "sent") return
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const phone = form.elements.namedItem("phone") as HTMLInputElement
    const project = form.elements.namedItem("projectDescription") as HTMLTextAreaElement
    phone.setCustomValidity(/^1?\d{10}$/.test(phone.value.replace(/\D/g, "")) && /^[+()0-9 .-]+$/.test(phone.value.trim()) ? "" : "Enter a 10-digit US phone number.")
    project.setCustomValidity(project.value.trim() ? "" : "Please describe your project.")
    if (!form.reportValidity()) return
    setReference("")
    setStatus("sending")
    try {
      const res = await fetch("/api/estimate", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
        signal: AbortSignal.timeout(20000),
      })
      if (res.status === 429) return setStatus("limited")
      const result = await res.json().catch(() => ({ ok: false, reason: "HTTP " + res.status }))
      if (result.reason === "activation") return setStatus("activation")
      if (!res.ok || result.ok !== true) {
        setReference(result.reason || String(res.status))
        return setStatus("error")
      }
      form.reset()
      setStatus("sent")
    } catch (error) {
      setReference(error instanceof Error && error.name === "TimeoutError" ? "timeout" : "network")
      setStatus("error")
    }
  }

  return (
    <div className="min-h-screen">

      {/* == DESKTOP HEADER == */}
      <header className="hidden lg:block sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border">
        <div className="max-w-[1400px] mx-auto px-[60px]">
          <div className="flex items-center justify-between h-[58px]">
            <Brand />
            <nav className="flex items-center gap-7">
              <a href="#services" className="text-[13px] text-muted-foreground hover:text-foreground transition-colors">Services</a>
              <a href="#about" className="text-[13px] text-muted-foreground hover:text-foreground transition-colors">About</a>
              <a href="#reviews" className="text-[13px] text-muted-foreground hover:text-foreground transition-colors">Reviews</a>
              <a href="#contact" className="text-[13px] text-muted-foreground hover:text-foreground transition-colors">Contact</a>
              <a href="tel:+17272223122" className="flex items-center gap-2 text-[13px] text-foreground font-semibold hover:text-primary transition-colors">
                <Phone className="h-3.5 w-3.5" /> (727) 222-3122
              </a>
              <Button asChild size="sm"><a href="#contact">Get a Free Estimate</a></Button>
            </nav>
          </div>
        </div>
      </header>

      {/* == MOBILE HEADER == */}
      <header className="lg:hidden sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border">
        <div className="px-4">
          <div className="flex items-center justify-between h-16">
            <Brand />
            <div className="flex items-center gap-2">
              <a href="#contact" className="bg-primary text-white text-sm font-semibold px-4 py-2 rounded-lg">Get a Free Estimate</a>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-gray-700" aria-label="Menu">
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="bg-white border-t border-border px-4 py-3 flex flex-col gap-3">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 font-medium py-1">Services</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 font-medium py-1">About</a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 font-medium py-1">Reviews</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 font-medium py-1">Contact</a>
            <a href="tel:+17272223122" className="text-gray-700 font-medium py-1">(727) 222-3122</a>
          </div>
        )}
      </header>

      {/* == DESKTOP HERO + CARDS == */}
      <div className="hidden lg:block">
        <div className="relative overflow-visible h-[calc(100vh-58px)]">

          <div className="absolute inset-0 w-full h-full z-0">
            <img src="/hero-bg.png" alt="" className="w-full h-full object-cover object-[center_55%]" />
          </div>
          <div className="absolute inset-0 w-full h-full z-[1] pointer-events-none" style={{
            background: `linear-gradient(to right,
              rgba(244,242,239,0.98) 0%,
              rgba(244,242,239,0.94) 40%,
              rgba(244,242,239,0.75) 60%,
              rgba(244,242,239,0.35) 75%,
              rgba(244,242,239,0.0) 90%)`,
          }} />

          {/* Hero text */}
          <section className="relative z-[20]">
            <div className="max-w-[1400px] mx-auto px-[60px]">
              <div className="flex flex-row h-[calc(100vh-58px)] min-h-[380px] max-h-[700px] items-stretch -translate-y-[20px]">

                <div className="w-[52%] flex items-center">
                  <div className="-mt-[50px]">
                    <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-[1.15]">
                      YOUR TRUSTED<br />HANDYMAN SERVICES
                    </h1>
                    <p className="mt-2 text-xl font-semibold text-gray-700">Competent. Reliable. Fair.</p>

                    <div className="mt-3 flex flex-col gap-1.5">
                      {["8 years of construction experience","Clean work, respect for your home","All steps agreed on paper before we start","Transparent pricing — no surprises"].map((item) => (
                        <div key={item} className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-sm text-gray-700 font-medium">{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 mb-3 inline-block bg-white/80 backdrop-blur-sm rounded-xl px-4 py-3 shadow-sm border border-gray-200">
  
  <div>
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((star) => (
      <svg
        key={star}
        width="18"
        height="18"
        viewBox="0 0 20 20"
        fill="#FFC107"
        style={{
          filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.25))",
        }}
        aria-hidden="true"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81H7.03a1 1 0 00.95-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>

  <div className="mt-1 text-lg font-bold text-gray-900">
    5.0 rating from local clients
  </div>
</div>

  <p className="text-sm text-gray-600">
    Trusted by homeowners in Tampa Bay
  </p>

</div>

                    <div className="mt-3 flex flex-row gap-3">
                      <Button size="default" asChild className="text-sm"><a href="#contact">Get a Free Estimate</a></Button>
                      <a href="tel:+17272223122" className="flex items-center justify-center gap-2 px-5 py-2 border-2 border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:border-primary hover:text-primary transition-colors">
                        <Phone className="h-4 w-4" /> (727) 222-3122
                      </a>
                    </div>
                    
                  </div>
                </div>

                {/* Photo */}
<div className="w-[48%] relative">
  {/* Satisfaction badge */}
  <div
  className="absolute z-[10] pointer-events-none"
  style={{
    left: "-110px",
    top: "56%",
    transform: "translateY(-50%)",
  }}
>
    <div className="w-[230px] rounded-2xl bg-white/50 backdrop-blur-xl shadow-[0_18px_40px_rgba(0,0,0,0.10)] border border-white/70 p-3">
      <div className="flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
          <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
          </svg>
        </div>

        <div>
          <p className="text-[18px] font-bold">100%</p>
          <p className="text-[13px] font-semibold text-[#0B1F3A] leading-tight">Satisfaction</p>
          <p className="text-[13px] font-semibold text-[#0B1F3A] leading-tight">Guarantee</p>
        </div>
      </div>

      <div className="my-2 h-px bg-gray-300/50" />

      <p className="text-[11px] text-gray-600 leading-snug">
        We stand behind our work.<br />
        Your satisfaction is our priority.
      </p>
    </div>
  </div>

  <img
    src="/konstantin-clearhandy.webp"
    alt="Professional handyman"
    className="absolute bottom-0 right-0 z-[20] w-auto h-[calc(100vh-58px)] object-contain object-bottom translate-y-[20px]"
  />
</div>

              </div>
            </div>
          </section>

          {/* Feature cards */}
          <section id="about" className="relative z-20 -mt-[120px]">
            <div className="max-w-[1100px] mx-auto px-[60px] pb-6">
              <div className="grid grid-cols-4 gap-4">
                {[
                  { title: "Fully Insured", desc: "Your property is protected with full insurance coverage.", icon: <svg className="w-6 h-6 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" /></svg> },
                  { title: "Clean & Respectful", desc: "We keep the workspace clean and treat your home like our own.", icon: <svg className="w-6 h-6 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12 12 3l9.75 9M4.5 10.5V21h5.25v-5.25h4.5V21h5.25V10.5" /></svg> },
                  { title: "Clear & Agreed", desc: "All steps and scope are agreed on paper before we start.", icon: <svg className="w-6 h-6 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5.25h6M9 12h6m-6 3.75h4.5M7.5 3.75h9A2.25 2.25 0 0 1 18.75 6v12A2.25 2.25 0 0 1 16.5 20.25h-9A2.25 2.25 0 0 1 5.25 18V6A2.25 2.25 0 0 1 7.5 3.75Z" /></svg> },
                  { title: "Transparent Pricing", desc: "Fair, upfront pricing with no hidden fees or surprises.", icon: <svg className="w-6 h-6 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m3-8.25c0-1.24-1.343-2.25-3-2.25s-3 1.01-3 2.25S10.343 12 12 12s3 1.01 3 2.25-1.343 2.25-3 2.25-3-1.01-3-2.25M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg> },
                ].map((card) => (
                  <div key={card.title} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 transition hover:-translate-y-1 hover:shadow-md">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-green-100">{card.icon}</div>
                      <h3 className="font-semibold text-[#0B1F3A] text-sm">{card.title}</h3>
                    </div>
                    <p className="text-xs text-gray-600">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </div>
      </div>

      {/* == MOBILE == */}
      <div className="lg:hidden pb-20">
        <div className="relative overflow-hidden bg-[#f0ebe3]">
          <div className="absolute inset-0 w-full h-full">
            <img src="/hero-bg.png" alt="" className="w-full h-full object-cover object-[100%_center] opacity-40" />
          </div>
          <div className="relative z-10 flex items-end h-[380px]">
            <div className="relative z-10 w-[70%] px-5 pt-7 pb-6 flex flex-col h-full">

  {/* ТЕКСТ */}
  <div>
    <h1 className="mt-[-8px] text-3xl font-bold text-gray-900 leading-tight">
      YOUR TRUSTED<br />HANDYMAN SERVICES
    </h1>

    <p className="mt-1 text-[16px] min-[390px]:text-lg font-semibold text-gray-800 leading-tight">
      Competent. Reliable. Fair.
    </p>

    <p className="mt-2.5 text-xs text-gray-500 flex flex-col gap-1">
  <span>Fully insured</span>
  <span>Quality-focused work</span>
  <span>Fair pricing</span>
</p>
  </div>

  {/* КНОПКИ ВНИЗ */}
 <div className="absolute left-[18px] top-[82%] z-[5]">
  <div className="inline-block bg-white/65 backdrop-blur-sm rounded-lg px-2 py-1 shadow-sm">
    
    <div className="flex items-center gap-0.5">
  {[1, 2, 3, 4, 5].map((star) => (
    <svg
      key={star}
      className="w-4 h-4 text-[#FFC107] drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81H7.03a1 1 0 00.95-.69l1.07-3.292z" />
    </svg>
  ))}
</div>

    <p className="text-[12px] font-semibold text-gray-900 leading-tight">
      5.0 rating from local clients
    </p>

    <p className="text-[10px] text-gray-700">
      Trusted in Tampa Bay
    </p>

  </div>
</div>

{/* Guarantee badge */}
<div className="absolute left-[18px] top-[70%] -translate-y-1/2 z-[5]">
  <div className="flex items-center gap-2 bg-white/85 backdrop-blur-md border border-gray-200 rounded-xl px-3 py-2 shadow-md">
    
    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100">
      <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    </div>

    <div className="leading-tight">
      <p className="text-[13px] font-semibold text-gray-900">
        100% 
      </p>
      <p className="text-[13px] font-semibold text-gray-900">
        Satisfaction
      </p>
      <p className="text-[13px] font-semibold text-gray-900">
        Guarantee
      </p>
    </div>

  </div>
</div>

</div>
            <div className="absolute right-[-35px] bottom-0 w-[65%] flex items-end justify-end">
  <img
    src="/konstantin-clearhandy.webp"
    alt="Professional handyman"
    className="w-[80vw] max-w-[360px] object-contain object-bottom translate-y-[8px]" />
            </div>
          </div>
        </div>

        <div className="bg-[#f7f4f0] px-5 py-4">
          {mobileTrustItems.map((item, i) => (
            <div key={item.title}>
              <div className="flex gap-4 items-start py-4">
                <div className="text-primary flex-shrink-0 mt-0.5">{item.icon}</div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{item.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                </div>
              </div>
              {i < mobileTrustItems.length - 1 && <div className="border-t border-gray-200" />}
            </div>
          ))}
        </div>
    
      </div>

      {/* Mobile sticky bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden flex gap-2 p-3 bg-white border-t border-gray-200 shadow-lg">
        <a href="tel:+17272223122" className="flex-1 flex items-center justify-center gap-2 bg-primary text-white font-bold py-3 rounded-xl text-sm">
          <Phone className="h-4 w-4" /> Call (727) 222-3122
        </a>
        <a href="sms:+17272223122" className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-800 font-bold py-3 rounded-xl text-sm">
          💬 Text Us
        </a>
      </div>

      {/* == SERVICES == */}
      <section id="services" className="py-8 md:py-12">
        <div className="max-w-[1400px] mx-auto px-[60px]">
          <div className="text-center mb-2">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Our Services</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto text-sm">
              From small repairs to complete home improvements, we handle it all with expertise and care.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service) => (
              <Card key={service.title} className="overflow-hidden group hover:shadow-lg transition-shadow">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img src={service.image} alt={service.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" />
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <service.icon className="h-4 w-4 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground text-sm">{service.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-xs leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Reviews />

      {/* == CONTACT == */}
      <section id="contact" className="py-10 md:py-10 bg-card">
        <div className="max-w-[1400px] mx-auto px-[60px]">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Contact Us</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto text-sm">Ready to start your project? Get in touch for a free estimate.</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-primary/10"><Phone className="h-4 w-4 text-primary" /></div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">Phone</h3>
                    <a href="tel:+17272223122" className="text-muted-foreground hover:text-primary transition-colors text-sm">(727) 222-3122</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-primary/10"><Mail className="h-4 w-4 text-primary" /></div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">Email</h3>
                    <a href="mailto:info@clearhandy.com" className="text-muted-foreground hover:text-primary transition-colors text-sm">info@clearhandy.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-primary/10"><MapPin className="h-4 w-4 text-primary" /></div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">Location</h3>
                    <a href="https://www.google.com/maps/search/?api=1&query=1464+Pinebrook+Dr,+Clearwater,+FL+33755" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors text-sm block">1464 Pinebrook Dr, Clearwater, FL 33755</a>
                    <p className="text-muted-foreground text-sm">Serving the entire Tampa Bay Area</p>
                  </div>
                </div>
              </div>
              <div className="rounded-lg overflow-hidden border border-border h-[260px]">
                <iframe
                  src="https://maps.google.com/maps?q=1464%20Pinebrook%20Dr%2C%20Clearwater%2C%20FL%2033755&z=13&output=embed"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade" title="ClearHandy location: 1464 Pinebrook Dr, Clearwater, FL 33755"
                />
              </div>
            </div>
            <Card className="p-5 md:p-6">
              <h3 className="text-lg font-semibold text-foreground mb-5">Get a Free Estimate</h3>
              {status === "sent" ? (
                <p role="status" className="rounded-lg bg-primary/10 p-4 font-medium">Thank you! Your request was submitted. We’ll contact you about your project.</p>
              ) : (
                <form method="post" onSubmit={handleSubmit} aria-busy={status === "sending"}>
                  <fieldset disabled={status === "sending"} className="min-w-0 space-y-4">
                    <Field>
                      <FieldLabel htmlFor="phone">Phone number</FieldLabel>
                      <Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={35} placeholder="(727) 555-0123" required onInput={e => e.currentTarget.setCustomValidity("")} />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="projectDescription">What do you need help with?</FieldLabel>
                      <Textarea id="projectDescription" name="projectDescription" maxLength={1500} rows={4} placeholder="Describe your project and include your city or ZIP code." required onInput={e => e.currentTarget.setCustomValidity("")} />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="name">Name (optional)</FieldLabel>
                      <Input id="name" name="name" autoComplete="name" maxLength={80} />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="email">Email (optional)</FieldLabel>
                      <Input id="email" name="email" type="email" autoComplete="email" maxLength={150} />
                    </Field>
                    <input name="website" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
                    <Button type="submit" className="w-full">{status === "sending" ? "Sending…" : "Send"}</Button>
                  </fieldset>
                  {(status === "error" || status === "limited" || status === "activation") && (
                    <p role="alert" className="mt-3 text-sm">
                      {status === "activation" ? "Email activation is pending. Please call or text us for an estimate." : status === "limited" ? "Too many attempts. Please wait 10 minutes." : "We couldn’t confirm your request. Please try again."}
                      {status === "error" && reference && <small> (Ref. {reference})</small>}
                      {" "}<a className="underline" href="tel:+17272223122">Call (727) 222-3122</a> or <a className="underline" href="sms:+17272223122">text us</a>.
                    </p>
                  )}
                </form>
              )}
            </Card>
          </div>
        </div>
      </section>

      {/* == FOOTER == */}
      <footer className="py-10 bg-foreground text-primary-foreground">
        <div className="max-w-[1400px] mx-auto px-[60px]">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-3">Konstantin Group LLC</h3>
              <p className="text-primary-foreground/80 text-sm leading-relaxed">Professional handyman services for all your home repair and improvement needs.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Contact Info</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li className="flex items-center gap-2"><Phone className="h-4 w-4" /><a href="tel:+17272223122" className="hover:text-primary-foreground">(727) 222-3122</a></li>
                <li className="flex items-center gap-2"><Mail className="h-4 w-4" /><a href="mailto:info@clearhandy.com" className="hover:text-primary-foreground">info@clearhandy.com</a></li>
                <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /><span>1464 Pinebrook Dr, Clearwater, FL 33755</span></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Service Area</h4>
              <p className="text-sm text-primary-foreground/80">Serving Clearwater, St. Petersburg, Tampa and surrounding areas.</p>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-primary-foreground/20 text-center text-xs text-primary-foreground/60">
            <p>© 2026 Konstantin Group LLC. All rights reserved. ClearHandy is a trade name of Konstantin Group LLC.</p>
            <p className="mt-2">
              <a href="/privacy" className="hover:text-primary-foreground">Privacy Policy</a>
              <span className="mx-3">|</span>
              <a href="/terms" className="hover:text-primary-foreground">Terms of Service</a>
            </p>
          </div>
        </div>
      </footer>

    </div>
  )
}
