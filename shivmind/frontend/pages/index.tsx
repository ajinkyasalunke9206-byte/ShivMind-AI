// pages/index.tsx
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Navbar from '../components/landing/Navbar';
import {
  Brain,
  Zap,
  Shield,
  BarChart3,
  ArrowRight,
  Star,
  CheckCircle,
  MessageSquare,
  Globe,
  Cpu,
  Activity,
  ChevronRight,
} from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Intelligence',
    description: 'Advanced machine learning models that adapt to your business patterns and deliver actionable insights in real-time.',
    color: 'indigo',
  },
  {
    icon: Zap,
    title: 'Lightning Fast Processing',
    description: 'Process millions of data points in milliseconds. Our distributed infrastructure ensures zero downtime.',
    color: 'amber',
  },
  {
    icon: Shield,
    title: 'Enterprise-Grade Security',
    description: 'SOC 2 Type II compliant with end-to-end encryption, role-based access control, and full audit trails.',
    color: 'emerald',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    description: 'Interactive dashboards with live data streaming. Make decisions backed by data, not intuition.',
    color: 'purple',
  },
  {
    icon: Globe,
    title: 'Global Scale',
    description: 'Deploy across 25+ regions worldwide. Automatic scaling that grows with your business needs seamlessly.',
    color: 'teal',
  },
  {
    icon: Cpu,
    title: 'API-First Architecture',
    description: 'RESTful APIs with comprehensive SDKs. Integrate ShivMind into any stack in under 30 minutes.',
    color: 'rose',
  },
];

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO, Nexus Labs',
    content: 'ShivMind transformed our data pipeline. What took days now takes minutes. The ROI was visible within the first week.',
    rating: 5,
  },
  {
    name: 'Marcus Rodriguez',
    role: 'VP Engineering, DataFlow',
    content: 'The best AI platform we\'ve used. Clean API, incredible support, and the analytics dashboard is just gorgeous.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Founder, Innovate AI',
    content: 'We went from prototype to production in record time. ShivMind\'s infrastructure handled our 10x scale without a hiccup.',
    rating: 5,
  },
];

const pricingPlans = [
  {
    name: 'Free',
    price: 0,
    period: 'forever',
    description: 'Perfect for exploring and prototyping',
    features: ['1,000 API calls/month', 'Basic analytics', '1 team member', 'Community support'],
    cta: 'Get Started Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: 49,
    period: 'month',
    description: 'For growing teams and businesses',
    features: ['100,000 API calls/month', 'Advanced analytics', '10 team members', 'Priority support', 'Custom integrations', 'Export data'],
    cta: 'Start Pro Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 199,
    period: 'month',
    description: 'For large-scale organizations',
    features: ['Unlimited API calls', 'Full analytics suite', 'Unlimited members', '24/7 dedicated support', 'Custom models', 'SLA guarantee', 'On-premise option'],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

const colorMap: Record<string, string> = {
  indigo: 'bg-indigo-50 text-indigo-600',
  amber: 'bg-amber-50 text-amber-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  purple: 'bg-purple-50 text-purple-600',
  teal: 'bg-teal-50 text-teal-600',
  rose: 'bg-rose-50 text-rose-600',
};

export default function LandingPage() {
  return (
    <>
      <Head>
        <title>ShivMind AI — The Intelligence Platform</title>
      </Head>

      <div className="min-h-screen bg-white overflow-x-hidden">
        <Navbar />

        {/* ── Hero ────────────────────────────────────── */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50" />
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow" />
            <div className="absolute top-40 right-10 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }} />
            <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '4s' }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-medium px-4 py-2 rounded-full mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              Trusted by 10,000+ businesses globally
              <ChevronRight className="w-4 h-4" />
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-slate-900 leading-tight mb-6"
            >
              Build smarter with
              <br />
              <span className="gradient-text italic">artificial intelligence</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              ShivMind AI empowers teams to automate workflows, unlock insights,
              and build intelligent applications — without the complexity.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/auth/signup"
                className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold px-8 py-4 rounded-2xl text-base hover:shadow-xl hover:shadow-indigo-200 hover:-translate-y-0.5 transition-all duration-200"
              >
                Start for Free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/auth/login"
                className="flex items-center gap-2 bg-white text-slate-700 font-semibold px-8 py-4 rounded-2xl text-base border border-slate-200 hover:border-indigo-200 hover:text-indigo-700 hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
              >
                Sign In
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-14 flex flex-col items-center gap-4"
            >
              <div className="flex -space-x-2">
                {['A', 'B', 'C', 'D', 'E'].map((letter, i) => (
                  <div
                    key={letter}
                    className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                    style={{
                      background: `hsl(${230 + i * 30}, 70%, 60%)`,
                    }}
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500">
                <span className="font-semibold text-slate-700">4.9/5</span> from 2,000+ reviews
              </p>
            </motion.div>

            {/* Dashboard mockup */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-16 relative"
            >
              <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden max-w-4xl mx-auto">
                {/* Browser chrome */}
                <div className="bg-slate-50 px-4 py-3 flex items-center gap-2 border-b border-slate-100">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex-1 bg-white rounded-lg px-4 py-1.5 text-xs text-slate-400 mx-4 text-center">
                    app.shivmind.ai/dashboard
                  </div>
                </div>
                {/* Dashboard preview */}
                <div className="p-6 bg-slate-50">
                  <div className="grid grid-cols-4 gap-4 mb-6">
                    {[
                      { label: 'Total Requests', value: '2.4M', color: 'indigo' },
                      { label: 'Active Users', value: '18,429', color: 'teal' },
                      { label: 'Tokens Used', value: '94.2B', color: 'purple' },
                      { label: 'Revenue', value: '$48.2K', color: 'emerald' },
                    ].map((card) => (
                      <div key={card.label} className="bg-white rounded-xl p-4 border border-slate-100">
                        <p className="text-xs text-slate-400 mb-1">{card.label}</p>
                        <p className="text-lg font-bold text-slate-800">{card.value}</p>
                        <div className="mt-2 h-1 bg-slate-100 rounded-full">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-purple-400"
                            style={{ width: '68%' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Fake chart */}
                  <div className="bg-white rounded-xl p-4 border border-slate-100">
                    <p className="text-sm font-semibold text-slate-700 mb-4">API Performance — Last 7 Days</p>
                    <div className="flex items-end gap-2 h-24">
                      {[40, 65, 50, 80, 70, 90, 85].map((height, i) => (
                        <div key={i} className="flex-1 rounded-t-lg" style={{
                          height: `${height}%`,
                          background: `linear-gradient(180deg, ${i === 6 ? '#6366f1' : '#a5b4fc'}, ${i === 6 ? '#8b5cf6' : '#c7d2fe'})`,
                        }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Features ────────────────────────────────── */}
        <section id="features" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-indigo-600 font-semibold text-sm uppercase tracking-widest mb-3"
              >
                Everything you need
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl sm:text-5xl font-display font-bold text-slate-900 mb-4"
              >
                Built for the modern
                <br />
                <span className="gradient-text">AI-first team</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-slate-500 text-lg max-w-xl mx-auto"
              >
                Every feature crafted to help you move faster and build smarter.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-6 rounded-2xl border border-slate-100 hover:border-indigo-100 hover:shadow-card transition-all duration-300 group"
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${colorMap[feature.color]}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display font-semibold text-slate-800 text-lg mb-2">{feature.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── About ───────────────────────────────────── */}
        <section id="about" className="py-24 bg-gradient-to-br from-indigo-50 to-purple-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-indigo-600 font-semibold text-sm uppercase tracking-widest mb-3">Our Mission</p>
                <h2 className="text-4xl font-display font-bold text-slate-900 mb-6 leading-tight">
                  Making AI accessible to <span className="gradient-text italic">every business</span>
                </h2>
                <p className="text-slate-500 text-lg leading-relaxed mb-6">
                  ShivMind was born from a simple belief: powerful AI shouldn't require a team of PhDs to deploy.
                  We've built the platform we always wished existed — one that's powerful enough for engineers, yet approachable enough for founders.
                </p>
                <p className="text-slate-500 leading-relaxed mb-8">
                  Today, we power workflows for thousands of businesses from seed-stage startups to Fortune 500 enterprises, processing billions of tokens every month.
                </p>
                <div className="grid grid-cols-3 gap-6">
                  {[
                    { value: '10K+', label: 'Businesses' },
                    { value: '99.99%', label: 'Uptime' },
                    { value: '2.4B+', label: 'Tokens/month' },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <p className="text-3xl font-display font-bold gradient-text">{stat.value}</p>
                      <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-indigo-100">
                  <div className="space-y-4">
                    {[
                      'No PhD required — deploy AI in minutes',
                      'SOC 2 Type II certified security',
                      'Scales from 0 to billions seamlessly',
                      'Dedicated onboarding & support',
                      'Open API for any tech stack',
                      'Transparent usage-based pricing',
                    ].map((point, i) => (
                      <motion.div
                        key={point}
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                        <span className="text-slate-700 text-sm">{point}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Testimonials ─────────────────────────────── */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">
                Loved by builders <span className="gradient-text">worldwide</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-gradient-to-br from-slate-50 to-indigo-50 rounded-2xl p-6 border border-indigo-100"
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-700 leading-relaxed mb-4 text-sm">{t.content}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{t.name}</p>
                      <p className="text-xs text-slate-400">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Pricing ─────────────────────────────────── */}
        <section id="pricing" className="py-24 bg-gradient-to-br from-indigo-50 to-purple-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">Simple, transparent pricing</h2>
              <p className="text-slate-500 text-lg">No hidden fees. Cancel anytime.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              {pricingPlans.map((plan, i) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`rounded-2xl p-8 border ${
                    plan.highlighted
                      ? 'bg-gradient-to-br from-indigo-600 to-purple-700 border-indigo-500 shadow-2xl shadow-indigo-200 scale-105'
                      : 'bg-white border-slate-100'
                  }`}
                >
                  <p className={`text-sm font-semibold mb-2 ${plan.highlighted ? 'text-indigo-200' : 'text-indigo-600'}`}>
                    {plan.name}
                  </p>
                  <div className="flex items-end gap-1 mb-2">
                    <span className={`text-4xl font-display font-bold ${plan.highlighted ? 'text-white' : 'text-slate-900'}`}>
                      ${plan.price}
                    </span>
                    <span className={`text-sm mb-1 ${plan.highlighted ? 'text-indigo-200' : 'text-slate-400'}`}>/{plan.period}</span>
                  </div>
                  <p className={`text-sm mb-6 ${plan.highlighted ? 'text-indigo-200' : 'text-slate-400'}`}>{plan.description}</p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <CheckCircle className={`w-4 h-4 flex-shrink-0 ${plan.highlighted ? 'text-teal-300' : 'text-indigo-500'}`} />
                        <span className={`text-sm ${plan.highlighted ? 'text-indigo-100' : 'text-slate-600'}`}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/auth/signup"
                    className={`block text-center text-sm font-semibold py-3 rounded-xl transition-all ${
                      plan.highlighted
                        ? 'bg-white text-indigo-700 hover:bg-indigo-50'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contact ─────────────────────────────────── */}
        <section id="contact" className="py-24 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <MessageSquare className="w-12 h-12 text-indigo-500 mx-auto mb-6" />
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">
                Ready to get started?
              </h2>
              <p className="text-slate-500 text-lg mb-8">
                Join thousands of teams already using ShivMind AI to build faster, smarter products.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/auth/signup"
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold px-8 py-4 rounded-2xl hover:shadow-xl hover:shadow-indigo-200 hover:-translate-y-0.5 transition-all"
                >
                  Start Building Free
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="mailto:hello@shivmind.ai"
                  className="flex items-center justify-center gap-2 bg-white text-slate-700 font-semibold px-8 py-4 rounded-2xl border border-slate-200 hover:border-indigo-200 hover:text-indigo-700 transition-all"
                >
                  Contact Sales
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Footer ──────────────────────────────────── */}
        <footer className="bg-slate-900 text-slate-400 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                    <Brain className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="font-display font-semibold text-white">ShivMind AI</span>
                </div>
                <p className="text-sm leading-relaxed">The intelligent platform that transforms how your business operates.</p>
              </div>
              {[
                { title: 'Product', links: ['Features', 'Pricing', 'API Docs', 'Changelog'] },
                { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
                { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'Cookies'] },
              ].map((col) => (
                <div key={col.title}>
                  <h4 className="text-white font-semibold text-sm mb-4">{col.title}</h4>
                  <ul className="space-y-2">
                    {col.links.map((link) => (
                      <li key={link}>
                        <a href="#" className="text-sm hover:text-white transition-colors">{link}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-sm">© 2025 ShivMind AI. All rights reserved.</p>
              <div className="flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-xs text-emerald-400">All systems operational</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
