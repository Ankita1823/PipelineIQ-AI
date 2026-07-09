"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Zap, Brain, TrendingUp, Users, Target, Shield, BarChart3, CheckCircle2, Star, ChevronDown } from "lucide-react";
import { useState } from "react";

const features = [
  { icon: Brain, title: "AI Lead Scoring", desc: "Score and prioritize leads with AI trained on millions of deals.", gradient: "from-primary/20 to-primary/5", iconColor: "text-primary" },
  { icon: TrendingUp, title: "Revenue Forecasting", desc: "Predict quarterly revenue with 90%+ accuracy using ML pipeline analysis.", gradient: "from-secondary/20 to-secondary/5", iconColor: "text-secondary-400" },
  { icon: BarChart3, title: "Sales Analytics", desc: "Deep insights into every stage of your funnel. Know exactly where deals win or lose.", gradient: "from-accent/20 to-accent/5", iconColor: "text-accent" },
  { icon: Users, title: "Team Performance", desc: "Track rep performance, set targets, and identify coaching opportunities.", gradient: "from-success/20 to-success/5", iconColor: "text-success" },
  { icon: Target, title: "Deal Pipeline", desc: "Visual Kanban pipeline with drag-and-drop deals and stage automation.", gradient: "from-warning/20 to-warning/5", iconColor: "text-warning" },
  { icon: Shield, title: "Enterprise Security", desc: "SOC 2 Type II certified. GDPR compliant. SSO, 2FA, and role-based access.", gradient: "from-danger/20 to-danger/5", iconColor: "text-danger" },
];

const testimonials = [
  { name: "Sarah Chen", role: "VP of Sales, InfinityScale", quote: "PipelineIQ transformed our process. We went from 45% to 72% win rate in 3 months.", avatar: "SC" },
  { name: "Marcus Rivera", role: "CRO, DataFlow Corp", quote: "The revenue forecasting is scary accurate. We now commit confidently to board targets.", avatar: "MR" },
  { name: "Emma Watson", role: "CEO, GrowthLab", quote: "Finally a CRM my team actually wants to use. AI follow-ups cut response time by 60%.", avatar: "EW" },
];

const pricingPlans = [
  { name: "Starter", price: 29, yearlyPrice: 23, desc: "For small teams getting started", features: ["Up to 3 seats", "500 leads", "Basic pipeline", "Email support"], popular: false },
  { name: "Pro", price: 79, yearlyPrice: 63, desc: "For growing teams that need AI", features: ["Up to 10 seats", "Unlimited leads", "AI lead scoring", "Advanced analytics", "Kanban pipeline", "Meeting scheduler"], popular: true },
  { name: "Enterprise", price: 199, yearlyPrice: 159, desc: "For large teams with complex needs", features: ["Unlimited seats", "Custom AI models", "Dedicated CSM", "Custom integrations", "SLA guarantee", "SSO & SAML"], popular: false },
];

const faqs = [
  { q: "How does AI lead scoring work?", a: "Our AI analyzes 200+ signals including engagement, company size, industry and behavioral patterns to assign each lead a score from 0-100." },
  { q: "Can I import my existing CRM data?", a: "Yes. We support CSV imports and direct integrations with HubSpot, Salesforce, and Pipedrive. Migration takes as little as 24 hours." },
  { q: "Is my data secure?", a: "Absolutely. SOC 2 Type II certified, GDPR compliant, data encrypted at rest and in transit. We never share or sell your data." },
  { q: "Do you offer a free trial?", a: "Yes! All plans include a 14-day free trial, no credit card required. Full feature access during the trial." },
];

const companies = ["Vercel", "Linear", "Notion", "Stripe", "Framer", "Prismatic", "CloudPeak", "DataFlow"];

export default function LandingPage() {
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen aurora-bg overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 glass-strong border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow-sm">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white">PipelineIQ<span className="text-primary"> AI</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted">
            {["Features", "Pricing", "FAQ"].map(l => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-white transition-colors">{l}</a>)}
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-muted hover:text-white transition-colors">Sign in</Link>
            <Link href="/dashboard">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors shadow-glow-sm">
                Get Started
              </motion.button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 text-center relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(91,95,255,0.15)_0%,transparent_70%)]" />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-sm text-muted mb-8">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            Trusted by <strong className="text-white mx-1">500+</strong> sales teams worldwide
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            The CRM that <span className="gradient-text">thinks like your</span> best sales rep
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            PipelineIQ AI combines enterprise CRM with AI-powered insights to help your team close more deals, faster.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard">
              <motion.button whileHover={{ scale: 1.03, boxShadow: "0 0 40px rgba(91,95,255,0.5)" }} whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-white text-base font-semibold hover:bg-primary/90 transition-all shadow-glow">
                Start Free Trial <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
            <Link href="/dashboard">
              <motion.button whileHover={{ scale: 1.02 }} className="flex items-center gap-2 px-8 py-4 rounded-2xl glass border border-white/10 text-white text-base font-medium hover:border-white/20 transition-all">
                View Live Demo
              </motion.button>
            </Link>
          </div>
          <p className="text-sm text-muted mt-4">No credit card · 14-day free trial · Cancel anytime</p>
        </motion.div>

        {/* Dashboard Preview Card */}
        <motion.div initial={{ opacity: 0, y: 60, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.4, duration: 0.8 }}
          className="relative max-w-5xl mx-auto mt-16">
          <div className="glass rounded-3xl border border-white/10 overflow-hidden shadow-2xl p-3">
            <div className="bg-[#111827] rounded-2xl p-4 h-64 flex gap-3">
              <div className="w-40 bg-[#0D1625] rounded-xl p-3 space-y-2 border border-white/5">
                <div className="flex items-center gap-1.5 mb-3"><div className="w-5 h-5 rounded bg-primary/20" /><div className="h-2 bg-white/10 rounded w-16" /></div>
                {["Overview", "Leads", "Pipeline", "Analytics"].map((item, i) => (
                  <div key={item} className={`flex items-center gap-2 px-2 py-1.5 rounded-lg ${i === 0 ? "bg-primary/15" : ""}`}>
                    <div className={`w-3 h-3 rounded ${i === 0 ? "bg-primary/40" : "bg-white/10"}`} />
                    <div className={`h-1.5 rounded w-12 ${i === 0 ? "bg-primary/40" : "bg-white/10"}`} />
                  </div>
                ))}
              </div>
              <div className="flex-1 space-y-3">
                <div className="grid grid-cols-4 gap-2">
                  {[["$2.7M", "text-primary"], ["48", "text-secondary-400"], ["68%", "text-success"], ["24", "text-accent"]].map(([v, c], i) => (
                    <div key={i} className="bg-[#182235] rounded-xl p-3 border border-white/5">
                      <div className="h-1.5 bg-white/10 rounded w-12 mb-2" /><div className={`text-sm font-bold ${c}`}>{v}</div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-[#182235] rounded-xl p-3 border border-white/5 h-28 flex items-end gap-1">
                    {[40, 65, 55, 80, 70, 90, 85].map((h, i) => (
                      <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: `linear-gradient(to top, #5B5FFF, #8B5CF6)` }} />
                    ))}
                  </div>
                  <div className="bg-[#182235] rounded-xl p-3 border border-white/5 h-28 space-y-2 overflow-hidden">
                    {["Jennifer W. · 87", "Robert K. · 92", "Emma T. · 74", "David P. · 68"].map(text => (
                      <div key={text} className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-gradient-to-br from-primary to-secondary flex-shrink-0" />
                        <div className="h-1.5 bg-white/10 rounded flex-1" />
                        <span className="text-[10px] text-primary font-mono">{text.split("·")[1]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Trusted By */}
      <section className="py-12 px-6 border-y border-white/5 overflow-hidden">
        <p className="text-center text-muted text-xs uppercase tracking-widest mb-6">Trusted by industry leaders</p>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#0B1020] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#0B1020] to-transparent z-10" />
          <div className="flex gap-12 animate-marquee whitespace-nowrap">
            {[...companies, ...companies].map((c, i) => (
              <span key={i} className="text-muted/60 font-semibold text-sm hover:text-white transition-colors cursor-default flex-shrink-0">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Everything your sales team needs</h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">From lead capture to close, PipelineIQ AI gives your team an unfair advantage.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc, gradient, iconColor }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-card rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all group">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-6 h-6 ${iconColor}`} />
                </div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-muted text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6 glass border-y border-white/5">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[["500+", "Sales Teams"], ["$2.8B+", "Revenue Tracked"], ["94%", "Retention Rate"], ["3.2x", "Avg Growth"]].map(([v, l]) => (
            <motion.div key={l as string} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">{v}</p>
              <p className="text-muted text-sm">{l}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl font-bold text-white text-center mb-12">
            Loved by sales leaders
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all">
                <div className="flex gap-1 mb-4">{Array(5).fill(0).map((_, i) => <Star key={i} className="w-4 h-4 text-warning fill-warning" />)}</div>
                <p className="text-muted text-sm leading-relaxed mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm font-bold text-white">{t.avatar}</div>
                  <div><p className="text-sm font-semibold text-white">{t.name}</p><p className="text-xs text-muted">{t.role}</p></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Simple, transparent pricing</h2>
            <div className="inline-flex items-center gap-3 glass rounded-xl p-1 border border-white/10 mt-6">
              <button onClick={() => setAnnual(false)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${!annual ? "bg-primary text-white" : "text-muted"}`}>Monthly</button>
              <button onClick={() => setAnnual(true)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${annual ? "bg-primary text-white" : "text-muted"}`}>
                Annual <span className="text-xs text-success ml-1">-20%</span>
              </button>
            </div>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingPlans.map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className={`glass-card rounded-2xl p-6 border relative ${plan.popular ? "border-primary/40 shadow-glow-sm" : "border-white/5"}`}>
                {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2"><span className="px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full">Most Popular</span></div>}
                <h3 className="font-bold text-white text-lg mb-1">{plan.name}</h3>
                <p className="text-muted text-xs mb-4">{plan.desc}</p>
                <div className="mb-6"><span className="text-4xl font-bold text-white">${annual ? plan.yearlyPrice : plan.price}</span><span className="text-muted text-sm">/mo</span></div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map(f => <li key={f} className="flex items-center gap-2 text-sm text-muted"><CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />{f}</li>)}
                </ul>
                <Link href="/dashboard">
                  <button className={`w-full py-3 rounded-xl text-sm font-semibold transition-colors ${plan.popular ? "bg-primary text-white hover:bg-primary/90" : "border border-white/10 text-white hover:bg-white/5"}`}>
                    Start Free Trial
                  </button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-bold text-white text-center mb-12">FAQ</motion.h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="glass-card rounded-2xl border border-white/5 overflow-hidden">
                <button className="w-full flex items-center justify-between px-6 py-4 text-left" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span className="font-medium text-white text-sm">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-muted flex-shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && <div className="px-6 pb-4"><p className="text-muted text-sm leading-relaxed">{faq.a}</p></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 border border-primary/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
            <div className="relative">
              <h2 className="text-4xl font-bold text-white mb-4">Ready to close more deals?</h2>
              <p className="text-muted text-lg mb-8">Join 500+ sales teams already using PipelineIQ AI.</p>
              <Link href="/dashboard">
                <motion.button whileHover={{ scale: 1.03 }} className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-white font-semibold hover:bg-primary/90 transition-all shadow-glow">
                  Get Started Free <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center"><Zap className="w-4 h-4 text-white" /></div>
            <span className="font-bold text-white">PipelineIQ<span className="text-primary"> AI</span></span>
          </div>
          <div className="flex gap-6 text-sm text-muted">
            {["Privacy", "Terms", "Security", "Contact"].map(l => <a key={l} href="#" className="hover:text-white transition-colors">{l}</a>)}
          </div>
          <p className="text-muted text-sm">© 2024 PipelineIQ AI</p>
        </div>
      </footer>
    </div>
  );
}
