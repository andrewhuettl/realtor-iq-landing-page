import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { api } from "~/utils/api";

const FEATURES = [
  {
    title: "Lead Follow-Up on Autopilot",
    description:
      "New lead comes in? Your AI drafts a personalized response in your voice, sets up the follow-up schedule, and reminds you when things are due. No more leads falling through the cracks.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
      />
    ),
  },
  {
    title: "Listing Marketing in 60 Seconds",
    description:
      "Say 'run the full marketing package' and get your MLS description, Instagram reel script, Facebook post, and email blast — all in your voice, not generic AI slop.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
      />
    ),
  },
  {
    title: "Daily Briefings & Social Content",
    description:
      "Every morning you get a briefing: every lead, every deadline, every follow-up — all in one place. Plus a full week of video-first social content generated automatically.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
      />
    ),
  },
];

const PRICING_TIERS = [
  {
    name: "Setup + Launch",
    price: "$2,500",
    period: "one-time",
    description: "Everything you need to go live",
    features: [
      "45-min onboarding call",
      "Full voice analysis & template customization",
      "Follow-up sequences, marketing engine, social strategy",
      "Lead & transaction trackers set up",
      "CMA adjustment values for your market",
      "30-min hands-on walkthrough",
      "First week of support",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Monthly Support",
    price: "$300",
    period: "/month",
    description: "Ongoing refinement and support",
    features: [
      "Monthly 15-min check-in call",
      "Template updates as the system improves",
      "Workflow adjustments from your feedback",
      "Priority text/email support",
      "Up to 2 new template requests/month",
      "Seasonal strategy updates",
    ],
    cta: "Add Monthly Support",
    highlighted: true,
  },
  {
    name: "Premium Support",
    price: "$500",
    period: "/month",
    description: "Hands-on help for top producers",
    features: [
      "Everything in Monthly Support",
      "Weekly check-in (15 min)",
      "Unlimited template requests",
      "CMA review and feedback",
      "Social content review before posting",
      "Same-day priority response",
    ],
    cta: "Go Premium",
    highlighted: false,
  },
];

const COMPARISONS = [
  { name: "Ylopo", cost: "$300-$1,000+/mo", limitation: "Lead gen platform only" },
  { name: "kvCORE", cost: "$499+/mo", limitation: "CRM with basic AI" },
  { name: "Structurely", cost: "$179+/mo", limitation: "AI follow-up only" },
  { name: "AI consulting firm", cost: "$10K-$25K setup", limitation: "Not real estate specific" },
];

export default function Home() {
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactBrokerage, setContactBrokerage] = useState("");
  const [contactMarket, setContactMarket] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const createBusinessLead = api.businessLead.create.useMutation({
    onSuccess: () => setContactSubmitted(true),
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createBusinessLead.mutate({
      name: contactName,
      email: contactEmail,
      phone: contactPhone,
      brokerage: contactBrokerage || undefined,
      marketArea: contactMarket || undefined,
      message: contactMessage || undefined,
    });
  };

  return (
    <>
      <Head>
        <title>RealEstate-HQ — Your AI Real Estate Assistant</title>
        <meta
          name="description"
          content="A fully customized AI assistant that handles lead follow-up, marketing, social media, and daily briefings — built by a realtor, for realtors."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Nav */}
      <nav className="fixed top-0 z-50 w-full border-b border-[#AA979C]/30 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="font-[family-name:var(--font-marcellus)] text-xl text-[#670038]">
            RealEstate-HQ
          </span>
          <div className="flex items-center gap-6">
            <a href="#features" className="hidden text-sm text-[#72595E] hover:text-[#670038] sm:block">
              Features
            </a>
            <a href="#pricing" className="hidden text-sm text-[#72595E] hover:text-[#670038] sm:block">
              Pricing
            </a>
            <a
              href="#book"
              className="rounded-lg bg-[#670038] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4a0028]"
            >
              Book a Call
            </a>
          </div>
        </div>
      </nav>

      <main className="bg-[#F5F1F2]">
        {/* Hero */}
        <section className="px-6 pt-32 pb-20">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="font-[family-name:var(--font-marcellus)] text-4xl leading-tight text-[#2A2223] sm:text-5xl lg:text-6xl">
              Your AI Real Estate Assistant —{" "}
              <span className="text-[#670038]">Built By a Realtor, For Realtors</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-[#72595E] sm:text-xl">
              A fully customized AI assistant that handles your lead follow-ups, listing
              marketing, social media content, and daily briefings. It sounds like you, works
              how you work, and runs in the background.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="#book"
                className="w-full rounded-lg bg-[#670038] px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-[#4a0028] sm:w-auto"
              >
                Book a Free Demo Call
              </a>
              <a
                href="#demo"
                className="w-full rounded-lg border-2 border-[#670038] px-8 py-4 text-lg font-semibold text-[#670038] transition-colors hover:bg-[#670038]/5 sm:w-auto"
              >
                Watch the Demo
              </a>
            </div>
            <p className="mt-6 text-sm text-[#AA979C]">
              15-minute call. No pressure. See if it&apos;s a fit.
            </p>
          </div>
        </section>

        {/* Social proof bar */}
        <section className="border-y border-[#AA979C]/30 bg-white/50 py-8">
          <div className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-6 px-6 sm:flex-row sm:gap-12">
            <div className="text-center">
              <p className="font-[family-name:var(--font-marcellus)] text-2xl text-[#670038]">10+</p>
              <p className="text-sm text-[#72595E]">Hours saved per week</p>
            </div>
            <div className="hidden h-8 w-px bg-[#AA979C]/40 sm:block" />
            <div className="text-center">
              <p className="font-[family-name:var(--font-marcellus)] text-2xl text-[#670038]">60 sec</p>
              <p className="text-sm text-[#72595E]">Full listing marketing</p>
            </div>
            <div className="hidden h-8 w-px bg-[#AA979C]/40 sm:block" />
            <div className="text-center">
              <p className="font-[family-name:var(--font-marcellus)] text-2xl text-[#670038]">25-35</p>
              <p className="text-sm text-[#72595E]">Social posts per week</p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-20 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-16 text-center">
              <h2 className="font-[family-name:var(--font-marcellus)] text-3xl text-[#2A2223] sm:text-4xl">
                Everything You&apos;d Hire an Assistant For —<br className="hidden sm:block" /> Without the Salary
              </h2>
              <p className="mt-4 text-lg text-[#72595E]">
                Not a generic chatbot. Not a SaaS tool you have to learn. A system built around how you actually work.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#670038]/10">
                    <svg
                      className="h-6 w-6 text-[#670038]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      {feature.icon}
                    </svg>
                  </div>
                  <h3 className="mb-2 font-[family-name:var(--font-marcellus)] text-xl text-[#2A2223]">
                    {feature.title}
                  </h3>
                  <p className="text-[#72595E]">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Demo Video */}
        <section id="demo" className="scroll-mt-20 px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 text-center">
              <h2 className="font-[family-name:var(--font-marcellus)] text-3xl text-[#2A2223] sm:text-4xl">
                See It in Action
              </h2>
              <p className="mt-4 text-lg text-[#72595E]">
                2 minutes. Watch what a typical day looks like with RealEstate-HQ.
              </p>
            </div>
            <div className="flex aspect-video items-center justify-center rounded-2xl bg-[#2A2223] shadow-lg">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
                  <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <p className="text-sm text-white/60">Demo video coming soon</p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <div className="mb-16 text-center">
              <h2 className="font-[family-name:var(--font-marcellus)] text-3xl text-[#2A2223] sm:text-4xl">
                How It Works
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-3">
              {[
                {
                  step: "1",
                  title: "Onboarding Call",
                  desc: "45 minutes. I learn your voice, your workflow, your market. I read your emails, texts, and listings so the AI sounds exactly like you.",
                },
                {
                  step: "2",
                  title: "Custom Build",
                  desc: "I build your full system in a few days — templates, follow-up sequences, marketing engine, trackers, daily briefings. All customized.",
                },
                {
                  step: "3",
                  title: "You're Live",
                  desc: "30-minute walkthrough, you import your data, and you're running. Just talk to it: 'Draft a follow-up for Jessica' — and it does it.",
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#670038] font-[family-name:var(--font-marcellus)] text-lg text-white">
                    {item.step}
                  </div>
                  <h3 className="mb-2 font-[family-name:var(--font-marcellus)] text-xl text-[#2A2223]">
                    {item.title}
                  </h3>
                  <p className="text-[#72595E]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-2xl bg-white p-8 text-center shadow-sm sm:p-12">
              <svg className="mx-auto mb-6 h-10 w-10 text-[#670038]/20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
              </svg>
              <blockquote className="font-[family-name:var(--font-marcellus)] text-xl text-[#2A2223] sm:text-2xl">
                &ldquo;I used to spend 2 hours on listing marketing. Now I say &lsquo;run the full marketing
                package&rsquo; and get everything in under a minute. It sounds exactly like me.&rdquo;
              </blockquote>
              <p className="mt-6 text-sm text-[#AA979C]">
                — Beta client testimonial coming soon
              </p>
            </div>
          </div>
        </section>

        {/* Comparison */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 text-center">
              <h2 className="font-[family-name:var(--font-marcellus)] text-3xl text-[#2A2223] sm:text-4xl">
                Other Tools Give You One Piece.<br />
                This Is the Whole Thing.
              </h2>
            </div>
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="grid grid-cols-3 gap-px border-b border-[#AA979C]/20 bg-[#670038] px-6 py-3 text-sm font-semibold text-white">
                <span>Tool</span>
                <span>Cost</span>
                <span>What You Get</span>
              </div>
              {COMPARISONS.map((comp) => (
                <div
                  key={comp.name}
                  className="grid grid-cols-3 border-b border-[#AA979C]/10 px-6 py-4 text-sm text-[#72595E]"
                >
                  <span className="font-medium text-[#2A2223]">{comp.name}</span>
                  <span>{comp.cost}</span>
                  <span>{comp.limitation}</span>
                </div>
              ))}
              <div className="grid grid-cols-3 bg-[#670038]/5 px-6 py-4 text-sm">
                <span className="font-semibold text-[#670038]">RealEstate-HQ</span>
                <span className="font-medium text-[#2A2223]">$2,500 + $300/mo</span>
                <span className="font-medium text-[#2A2223]">
                  Full AI assistant — your voice, your workflow
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-20 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-16 text-center">
              <h2 className="font-[family-name:var(--font-marcellus)] text-3xl text-[#2A2223] sm:text-4xl">
                Simple, Transparent Pricing
              </h2>
              <p className="mt-4 text-lg text-[#72595E]">
                One setup fee. Optional monthly support. No hidden costs.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {PRICING_TIERS.map((tier) => (
                <div
                  key={tier.name}
                  className={`flex flex-col rounded-2xl p-8 shadow-sm ${
                    tier.highlighted
                      ? "border-2 border-[#670038] bg-white ring-1 ring-[#670038]/10"
                      : "bg-white"
                  }`}
                >
                  {tier.highlighted && (
                    <span className="mb-4 w-fit rounded-full bg-[#670038] px-3 py-1 text-xs font-semibold text-white">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-[family-name:var(--font-marcellus)] text-xl text-[#2A2223]">
                    {tier.name}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="font-[family-name:var(--font-marcellus)] text-4xl text-[#670038]">
                      {tier.price}
                    </span>
                    <span className="text-sm text-[#AA979C]">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-sm text-[#72595E]">{tier.description}</p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex gap-2 text-sm text-[#72595E]">
                        <svg
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#670038]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#book"
                    className={`mt-8 block rounded-lg px-6 py-3 text-center font-semibold transition-colors ${
                      tier.highlighted
                        ? "bg-[#670038] text-white hover:bg-[#4a0028]"
                        : "border-2 border-[#670038] text-[#670038] hover:bg-[#670038]/5"
                    }`}
                  >
                    {tier.cta}
                  </a>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-[#AA979C]">
              You&apos;ll also need a Claude subscription ($20-$200/month, paid directly to Anthropic).
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-12 text-center font-[family-name:var(--font-marcellus)] text-3xl text-[#2A2223] sm:text-4xl">
              Common Questions
            </h2>
            <div className="space-y-6">
              {[
                {
                  q: "I'm not tech-savvy. Can I still use this?",
                  a: "That's the whole point. You don't need to know anything about AI. You just talk to it — 'draft a follow-up for Jessica' — and it does it. I handle all the setup.",
                },
                {
                  q: "Is this going to replace me?",
                  a: "No — it replaces the admin work. The calls, the showings, the negotiations, the relationships — that's still you. This handles the stuff you'd hire an assistant for.",
                },
                {
                  q: "What about my data and privacy?",
                  a: "Your data stays on your account. I never see your client list, your deals, or your emails. I set up the system, you import your own data, and it runs on your own Claude account.",
                },
                {
                  q: "Can't I just use ChatGPT?",
                  a: "You could — but you'd spend weeks building what I set up in 2 days. And it wouldn't know your market, your clients, your voice, or your follow-up schedule. This isn't a chatbot with a prompt. It's a full operating system built around how you work.",
                },
                {
                  q: "What if I don't like it?",
                  a: "If I can't get the setup right — if it doesn't sound like you or doesn't work the way you need — I'll refund the full setup fee. But that hasn't happened yet.",
                },
              ].map((item) => (
                <div key={item.q} className="rounded-2xl bg-white p-6 shadow-sm">
                  <h3 className="font-[family-name:var(--font-marcellus)] text-lg text-[#2A2223]">
                    {item.q}
                  </h3>
                  <p className="mt-2 text-[#72595E]">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA / Contact Form */}
        <section id="book" className="scroll-mt-20 px-6 py-20">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-2xl bg-[#670038] p-8 shadow-lg sm:p-12">
              <div className="mb-8 text-center">
                <h2 className="font-[family-name:var(--font-marcellus)] text-3xl text-white sm:text-4xl">
                  Ready to Get Your Time Back?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
                  Drop your info below and I&apos;ll reach out to set up a 15-minute demo. No pressure.
                </p>
              </div>

              {contactSubmitted ? (
                <div className="rounded-xl bg-white/10 p-8 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/20">
                    <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-[family-name:var(--font-marcellus)] text-2xl text-white">
                    Got it, {contactName.split(" ")[0]}!
                  </h3>
                  <p className="mt-2 text-white/80">
                    I&apos;ll be in touch within 24 hours to set up your demo.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-white/70">Name *</label>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Jane Smith"
                        className="rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-white placeholder-white/40 focus:border-white/50 focus:ring-2 focus:ring-white/20 focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-white/70">Phone *</label>
                      <input
                        type="tel"
                        required
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="(555) 123-4567"
                        className="rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-white placeholder-white/40 focus:border-white/50 focus:ring-2 focus:ring-white/20 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-white/70">Email *</label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="jane@example.com"
                      className="rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-white placeholder-white/40 focus:border-white/50 focus:ring-2 focus:ring-white/20 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-white/70">Brokerage</label>
                      <input
                        type="text"
                        value={contactBrokerage}
                        onChange={(e) => setContactBrokerage(e.target.value)}
                        placeholder="e.g. Keller Williams"
                        className="rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-white placeholder-white/40 focus:border-white/50 focus:ring-2 focus:ring-white/20 focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-white/70">Market Area</label>
                      <input
                        type="text"
                        value={contactMarket}
                        onChange={(e) => setContactMarket(e.target.value)}
                        placeholder="e.g. Grand Forks, ND"
                        className="rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-white placeholder-white/40 focus:border-white/50 focus:ring-2 focus:ring-white/20 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-white/70">Anything else?</label>
                    <textarea
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Questions, what you're most interested in, etc."
                      rows={3}
                      className="rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-white placeholder-white/40 focus:border-white/50 focus:ring-2 focus:ring-white/20 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={createBusinessLead.isPending}
                    className="w-full rounded-lg bg-white px-6 py-3 text-lg font-semibold text-[#670038] transition-colors hover:bg-white/90 focus:ring-4 focus:ring-white/30 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {createBusinessLead.isPending ? "Sending..." : "Get My Free Demo"}
                  </button>
                  {createBusinessLead.isError && (
                    <p className="text-center text-sm text-red-300">
                      Something went wrong. Please try again.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[#AA979C]/30 bg-white/50 px-6 py-10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
            <span className="font-[family-name:var(--font-marcellus)] text-lg text-[#670038]">
              RealEstate-HQ
            </span>
            <p className="text-sm text-[#AA979C]">
              Built by Andrew Huettl — REALTOR, Berkshire Hathaway Family Realty
            </p>
            <div className="flex gap-6 text-sm text-[#72595E]">
              <Link href="/intake" className="hover:text-[#670038]">
                Client Intake
              </Link>
              <a href="#features" className="hover:text-[#670038]">
                Features
              </a>
              <a href="#pricing" className="hover:text-[#670038]">
                Pricing
              </a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
