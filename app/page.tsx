import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, Recycle, Users, TrendingUp, Camera, MessageCircle, ArrowRight, Sparkles } from "lucide-react"

const features = [
  { icon: Camera, title: "AI Waste Classification", description: "Upload photos of waste items to receive AI-powered classification and disposal recommendations.", color: "text-emerald-600", bg: "bg-emerald-50" },
  { icon: MessageCircle, title: "EcoChat Assistant", description: "Get personalized environmental advice and answers to sustainability questions using our AI chatbot.", color: "text-green-700", bg: "bg-green-50" },
  { icon: TrendingUp, title: "Carbon Footprint Tracking", description: "Monitor your daily activities and understand your environmental impact through detailed analytics.", color: "text-lime-700", bg: "bg-lime-50" },
  { icon: Recycle, title: "Gamified Experience", description: "Earn eco-points, unlock achievements, and participate in sustainability challenges.", color: "text-teal-700", bg: "bg-teal-50" },
  { icon: Users, title: "Community Impact", description: "Connect with an eco-conscious community and discover collective environmental improvements.", color: "text-emerald-700", bg: "bg-emerald-50" },
  { icon: Leaf, title: "Personalized Sustainability Tips", description: "Receive AI-generated recommendations tailored to your lifestyle and environmental goals.", color: "text-green-700", bg: "bg-green-50" },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F0FDF4] text-[#0F172A]">
      <header className="border-b border-[#D1FAE5] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5" aria-label="GreenWise AI home">
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
              <Leaf className="size-5" aria-hidden="true" />
            </span>
            <div><span className="block text-lg font-bold tracking-tight text-[#166534]">GreenWise AI</span><span className="hidden text-[10px] font-medium text-[#64748B] sm:block">Smart environmental insights</span></div>
          </Link>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            <Link href="/features" className="text-sm font-medium text-[#64748B] transition-colors hover:text-[#166534]">Features</Link>
            <Link href="/about" className="text-sm font-medium text-[#64748B] transition-colors hover:text-[#166534]">About</Link>
            <Link href="/contact" className="text-sm font-medium text-[#64748B] transition-colors hover:text-[#166534]">Contact</Link>
            <Link href="/login"><Button variant="outline" size="sm" className="border-[#A7F3D0] text-[#166534] hover:bg-[#F0FDF4]">Login</Button></Link>
            <Link href="/register"><Button size="sm" className="bg-[#166534] text-white shadow-sm hover:bg-[#14532D]">Get Started</Button></Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden px-4 py-20 sm:py-28">
          <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[#A3E635]/20 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-white/70 px-4 py-2 text-sm font-medium text-[#059669]"><Sparkles className="size-4" aria-hidden="true" /> Intelligence for a healthier planet</div>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-[#0F172A] sm:text-6xl">Smart <span className="text-[#166534]">Environmental</span> Monitoring &amp; Insights</h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-[#64748B]">Make smarter environmental decisions with AI-powered waste classification, carbon footprint tracking, personalized sustainability recommendations, and community-driven impact.</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/register"><Button size="lg" className="bg-[#166534] px-7 text-white shadow-lg shadow-[#166534]/15 hover:bg-[#14532D]">Start Tracking Today <ArrowRight data-icon="inline-end" /></Button></Link>
              <Link href="/features"><Button size="lg" variant="outline" className="border-[#86EFAC] bg-white px-7 text-[#166534] hover:bg-[#DCFCE7]">Explore Features</Button></Link>
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-20 sm:py-24" id="features">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center"><p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#059669]">Built for better choices</p><h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Intelligent Tools for a Greener Future</h2><p className="mt-4 text-lg text-[#64748B]">Discover powerful AI-driven tools designed to help you understand, reduce, and improve your environmental impact.</p></div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{features.map(({ icon: Icon, title, description, color, bg }) => <Card key={title} className="border-[#D1FAE5] bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#86EFAC] hover:shadow-lg hover:shadow-[#166534]/5"><CardHeader className="gap-4"><div className={`flex size-12 items-center justify-center rounded-2xl ${bg}`}><Icon className={`size-6 ${color}`} aria-hidden="true" /></div><CardTitle className="text-lg text-[#0F172A]">{title}</CardTitle><CardDescription className="leading-6 text-[#64748B]">{description}</CardDescription></CardHeader></Card>))}</div>
          </div>
        </section>

        <section className="bg-[#166534] px-4 py-20 text-center text-white sm:py-24"><div className="mx-auto max-w-3xl"><h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to Make a Difference?</h2><p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#D1FAE5]">Start your sustainability journey with intelligent insights that turn everyday actions into meaningful environmental impact.</p><Link href="/register"><Button size="lg" className="mt-8 bg-[#10B981] px-8 text-white hover:bg-[#059669]">Get Started Free <ArrowRight data-icon="inline-end" /></Button></Link></div></section>
      </main>

      <footer className="bg-[#052E16] px-4 py-14 text-white"><div className="mx-auto max-w-7xl"><div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4"><div><div className="mb-4 flex items-center gap-2"><Leaf className="size-6 text-[#10B981]" aria-hidden="true" /><span className="text-xl font-bold">GreenWise AI</span></div><p className="max-w-xs text-sm leading-6 text-[#A7F3D0]">Smart Environmental Monitoring &amp; Insights. Making environmental intelligence accessible and actionable through AI-powered sustainability technology.</p></div><FooterColumn title="Features" links={[["Waste Classification", "/waste-classifier"], ["EcoChat Assistant", "/eco-chat"], ["Carbon Tracking", "/tracking"]]} /><FooterColumn title="Company" links={[["About", "/about"], ["Contact", "/contact"], ["Privacy", "/privacy"]]} /><FooterColumn title="Support" links={[["Help Center", "/help"], ["Documentation", "/docs"], ["Community", "/community"]]} /></div><div className="mt-12 border-t border-[#166534] pt-7 text-center text-sm text-[#86EFAC]"><p>&copy; 2026 GreenWise AI. All rights reserved.</p></div></div></footer>
    </div>
  )
}

function FooterColumn({ title, links }: { title: string; links: string[][] }) {
  return <div><h3 className="mb-4 font-semibold text-white">{title}</h3><ul className="flex flex-col gap-3 text-sm text-[#A7F3D0]">{links.map(([label, href]) => <li key={label}><Link href={href} className="transition-colors hover:text-white">{label}</Link></li>)}</ul></div>
}

export const dynamic = "force-static"
