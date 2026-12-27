import Link from "next/link";
import {
  Cloud,
  BrainCircuit,
  ShieldCheck,
  Server,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Globe2,
  Cpu,
} from "lucide-react";

const pillars = [
  {
    icon: Cloud,
    tag: "CLOUD INFRASTRUCTURE",
    title: "Microsoft Azure Cloud",
    description:
      "Azure architecture, cloud migration, hybrid Azure Arc connectivity, virtual machines, and disaster recovery.",
    href: "/cloud-services",
  },
  {
    icon: ShieldCheck,
    tag: "ZERO-TRUST SECURITY",
    title: "Microsoft 365 & Security",
    description:
      "Microsoft 365 administration, Entra ID Conditional Access, Intune endpoint management, and IAM governance.",
    href: "/microsoft-365-security",
  },
  {
    icon: BrainCircuit,
    tag: "INTELLIGENT AUTOMATION",
    title: "Enterprise AI Solutions",
    description:
      "Autonomous AI agents, Azure AI Foundry, Microsoft Copilot Studio, and enterprise RAG knowledge systems.",
    href: "/ai-solutions",
  },
  {
    icon: Server,
    tag: "INFRASTRUCTURE",
    title: "IT Infrastructure",
    description:
      "Windows Server administration, Active Directory, Hyper-V virtualization, and enterprise network security.",
    href: "/it-infrastructure",
  },
];

const upcomingSolutions = [
  {
    title: "AI Office Automation",
    desc: "Autonomous document processing, ticket triage, and approval workflows.",
  },
  {
    title: "AI Smart Camera Solutions",
    desc: "Real-time edge computer vision for perimeter security and safety alerts.",
  },
  {
    title: "AI Agriculture Solutions",
    desc: "Crop health analytics, weather intelligence, and yield optimization.",
  },
  {
    title: "Industrial IoT Monitoring",
    desc: "Connected sensor telemetry with predictive anomaly alerts.",
  },
  {
    title: "AI HR & Billing Systems",
    desc: "Automated invoicing, payroll reconciliation, and employee self-service.",
  },
  {
    title: "Custom AI Applications",
    desc: "Tailored multi-agent systems built around your proprietary workflows.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#140d26] text-white selection:bg-[#f02dbb] selection:text-white">
      {/* Sticky Glass Navigation */}
      <header className="nav">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/images/yes-ai-cloud-logo.png"
            alt="YES AI Cloud Logo"
            className="brand-logo"
          />
        </Link>
        <nav>
          <Link href="/cloud-services" className="hidden md:inline">
            Cloud
          </Link>
          <Link href="/microsoft-365-security" className="hidden md:inline">
            Security
          </Link>
          <Link href="/ai-solutions" className="hidden md:inline">
            AI Agents
          </Link>
          <Link href="/it-infrastructure" className="hidden lg:inline">
            Infrastructure
          </Link>
          <Link href="/contact" className="nav-cta">
            Request a Consultation
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[480px] w-[820px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, #ff81cb 0%, #f02dbb 45%, #8129e8 100%)",
          }}
        />

        <div className="mx-auto max-w-[1160px] px-6 py-24 md:py-32">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#ff81cb]/30 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-widest text-[#ff81cb] uppercase">
            CLOUD • AI • INTELLIGENT AUTOMATION
          </div>

          <h1 className="mt-6 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl md:leading-[1.1]">
            Build what&apos;s next.{" "}
            <span className="text-brand-gradient">Intelligently.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#d8d0ea] sm:text-xl">
            Transform your business with secure cloud infrastructure,
            enterprise AI agents, and intelligent automation—architected by{" "}
            <strong className="text-white">YES Technologies</strong> for
            global organizations.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/solutions" className="nav-cta inline-flex items-center gap-2 px-7 py-3.5 text-base">
              Explore Our Services <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-white/20 bg-white/5 px-7 py-3.5 text-base font-semibold text-white transition hover:border-[#ff81cb] hover:bg-white/10"
            >
              Request a Consultation
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium text-[#d8d0ea]">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[#ff81cb]" /> Cloud-first thinking
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[#ff81cb]" /> Security-focused
            </span>
            <span className="flex items-center gap-2">
              <Globe2 size={16} className="text-[#ff81cb]" /> Global outlook (India • USA • UK • UAE • Europe)
            </span>
          </div>
        </div>
      </section>

      {/* 4 Core Service Pillars */}
      <section className="mx-auto max-w-[1160px] px-6 py-20 md:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wider text-[#ff81cb] uppercase">
            Core Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Four Pillars. One Connected Vision.
          </h2>
          <p className="mt-3 text-[#d8d0ea]">
            Cloud infrastructure, zero-trust security, and AI office solutions
            designed to work together.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link
                key={pillar.title}
                href={pillar.href}
                className="service-card group block"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-xl border border-[#ff81cb]/30 bg-white/5 p-3 text-[#ff81cb]">
                    <Icon size={26} />
                  </div>
                  <span className="text-xs font-semibold tracking-wider text-[#ff81cb] uppercase">
                    {pillar.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-white group-hover:text-[#ff81cb] transition">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#d8d0ea]">
                  {pillar.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#ff81cb]">
                  Explore capability <ArrowRight size={15} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Upcoming AI Solutions */}
      <section className="border-y border-white/10 bg-[#1d1436]/50">
        <div className="mx-auto max-w-[1160px] px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8129e8]/50 bg-[#8129e8]/20 px-3 py-1 text-xs font-semibold text-[#ff81cb] uppercase">
                <Sparkles size={13} /> Innovation Lab • Upcoming Solutions
              </span>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Next-Generation AI Products in Development
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#d8d0ea]">
              Roadmap concepts such as AI agriculture, smart cameras, and HR
              automation are marked as upcoming until ready for delivery.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingSolutions.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#140d26]/80 p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-white">{item.title}</h3>
                  <span className="shrink-0 rounded-full border border-[#ff81cb]/30 bg-[#ff81cb]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#ff81cb]">
                    Upcoming
                  </span>
                </div>
                <p className="mt-2.5 text-sm text-[#d8d0ea]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About YES Technologies */}
      <section className="mx-auto max-w-[1160px] px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold tracking-wider text-[#ff81cb] uppercase">
              About YES AI Cloud
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Backed by 15+ Years of Enterprise Infrastructure Expertise
            </h2>
            <p className="mt-4 leading-relaxed text-[#d8d0ea]">
              <strong className="text-white">YES AI Cloud</strong> is the
