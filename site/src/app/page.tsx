"use client";

import React, { useState, useMemo } from "react";

// Service type definition
interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  deliverables: string[];
}

const services: Service[] = [
  {
    id: "web",
    icon: "🌐",
    title: "Web Platforms & High-Conversion Portals",
    description:
      "Modern, lightning-fast web applications built with Next.js, React, and TypeScript. Optimized for sub-second load times, SEO dominance, and high conversion rates.",
    deliverables: ["Custom UI/UX Architecture", "Server-Side Rendering & Edge Caching", "Responsive Across All Screen Sizes", "Automated Analytics & Event Tracking"],
  },
  {
    id: "apps",
    icon: "📱",
    title: "Native & Cross-Platform Mobile Apps",
    description:
      "Polished iOS and Android mobile experiences. Whether starting with a lean MVP or scaling to hundreds of thousands of active users, we deliver fluid 60fps applications.",
    deliverables: ["iOS & Android Store Deployment", "Offline-First Data Synchronization", "Biometric Authentication & Push Notifications", "Native Hardware Integrations"],
  },
  {
    id: "systems",
    icon: "⚙️",
    title: "Custom Enterprise Systems & ERP / CRM",
    description:
      "Bespoke internal tools, inventory management, point-of-sale, and multi-branch operations software that eliminate manual spreadsheets and automate key workflows.",
    deliverables: ["Role-Based Access Control (RBAC)", "Real-Time Inventory & Accounting Sync", "Audit Logging & Enterprise Security", "Custom Reporting & PDF Generators"],
  },
  {
    id: "ai",
    icon: "🤖",
    title: "Applied AI & Workflow Automation",
    description:
      "Integrate state-of-the-art LLMs, automated document intelligence, and AI customer assistants directly into your operational systems to save hours every day.",
    deliverables: ["Custom Domain Chatbots & Copilots", "Automated Document Processing (OCR/NLP)", "Smart Vector Search & Embeddings", "Deterministic Fallback Pipelines"],
  },
  {
    id: "cloud",
    icon: "☁️",
    title: "Cloud Infrastructure, DevOps & Security",
    description:
      "Resilient, zero-downtime cloud hosting across AWS, Supabase, Cloudflare, and Docker. Managed backups, automated SSL, DDoS mitigation, and continuous delivery.",
    deliverables: ["99.99% Uptime Guarantee", "Automated CI/CD Deployment Pipelines", "Disaster Recovery & Encrypted Backups", "Infrastructure as Code"],
  },
  {
    id: "payments",
    icon: "💳",
    title: "API Integrations & Local Payment Gateways",
    description:
      "Connect your business to local mobile money (EVC Plus, Zaad, Sahal, eDahab) and international payment gateways (Stripe, PayPal) with secure webhook architecture.",
    deliverables: ["Mobile Money Integration", "Instant Webhook Reconciliation", "PCI-DSS Compliant Workflows", "Automated Invoice Billing"],
  },
];

interface Project {
  id: string;
  category: "systems" | "web" | "mobile";
  categoryLabel: string;
  name: string;
  client: string;
  description: string;
  metric: string;
  metricLabel: string;
  tags: string[];
}

const projects: Project[] = [
  {
    id: "1",
    category: "systems",
    categoryLabel: "Enterprise ERP",
    name: "Al-Noor Centralized Inventory & POS",
    client: "Al-Noor Trading Group",
    description:
      "A distributed retail management system interconnecting 7 physical warehouses with real-time stock sync, offline POS capability, and supplier invoice reconciliation.",
    metric: "3.4x",
    metricLabel: "Faster Stock Audits",
    tags: ["Custom System", "PostgreSQL", "Offline-Sync", "Barcodes"],
  },
  {
    id: "2",
    category: "mobile",
    categoryLabel: "Healthcare",
    name: "HealthTrack Clinical Patient Portal",
    client: "HealthTrack Specialist Hospital",
    description:
      "End-to-end patient onboarding, doctor tele-consultations, prescription records, and digital booking system handling over 1,200 appointments weekly.",
    metric: "99.9%",
    metricLabel: "Appointment Adherence",
    tags: ["iOS & Android", "HIPAA Ready", "Real-Time Chat", "E-Prescriptions"],
  },
  {
    id: "3",
    category: "systems",
    categoryLabel: "Logistics",
    name: "FleetOps Regional Dispatch & Telemetry",
    client: "Horn Express Logistics",
    description:
      "Real-time GPS delivery fleet tracking with automated route optimization, driver companion app, and automated customer SMS ETA updates.",
    metric: "-28%",
    metricLabel: "Fuel & Route Waste",
    tags: ["Live WebSockets", "Maps Engine", "Driver App", "Telemetry"],
  },
  {
    id: "4",
    category: "web",
    categoryLabel: "EdTech",
    name: "SchoolBridge Multi-Campus LMS",
    client: "Alif Academy Network",
    description:
      "Scalable video-first learning management system serving 14,000+ enrolled students with automated grading, live Zoom lecture integration, and student portals.",
    metric: "14k+",
    metricLabel: "Active Students",
    tags: ["Next.js", "Video Streaming", "Quizzes", "Payment Gateways"],
  },
];

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMockupTab, setActiveMockupTab] = useState<"erp" | "mobile" | "ai">("erp");
  const [activeProjectFilter, setActiveProjectFilter] = useState<"all" | "systems" | "web" | "mobile">("all");

  // Interactive Project Cost Estimator state
  const [estType, setEstType] = useState<"website" | "mobile" | "system" | "ai">("system");
  const [estFeatures, setEstFeatures] = useState<string[]>([
    "auth",
    "payments",
    "analytics",
  ]);
  const [estTimeline, setEstTimeline] = useState<"urgent" | "standard">("standard");

  // Form State
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Custom Enterprise System",
    budget: "$1,500 - $3,000",
    message: "",
  });

  const toggleFeature = (feature: string) => {
    setEstFeatures((prev) =>
      prev.includes(feature)
        ? prev.filter((f) => f !== feature)
        : [...prev, feature]
    );
  };

  // Calculate estimated investment
  const estimateResult = useMemo(() => {
    let base = 500;
    if (estType === "website") base = 600;
    if (estType === "mobile") base = 1400;
    if (estType === "system") base = 1600;
    if (estType === "ai") base = 1900;

    const featureCost = estFeatures.length * 250;
    const speedMultiplier = estTimeline === "urgent" ? 1.3 : 1.0;

    const minTotal = Math.round((base + featureCost) * speedMultiplier);
    const maxTotal = Math.round(minTotal * 1.35);

    let weeks = "2 - 4 Weeks";
    if (estType === "website") weeks = "1 - 2 Weeks";
    if (estType === "system" || estType === "ai") weeks = "3 - 5 Weeks";
    if (estTimeline === "urgent") weeks = "Fast-track 7 - 14 Days";

    return { minTotal, maxTotal, weeks };
  }, [estType, estFeatures, estTimeline]);

  const filteredProjects = useMemo(() => {
    if (activeProjectFilter === "all") return projects;
    return projects.filter((p) => p.category === activeProjectFilter);
  }, [activeProjectFilter]);

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setFormSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* ── TOP NAV BAR (Institutional 64px Coinbase specification) ────────────────────────── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#eef0f3] h-16 transition-all">
        <div className="max-w-[1200px] mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <a href="#top" className="flex items-center gap-2.5 text-[#0a0b0d] group">
            <span className="w-8 h-8 rounded-lg bg-[#0052ff] flex items-center justify-center text-white font-bold text-base transition-transform group-hover:scale-105">
              H
            </span>
            <span className="font-bold text-[17px] tracking-tight text-[#0a0b0d]">
              Hiigsi ICT
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5b616e]">
            <a href="#services" className="hover:text-[#0a0b0d] transition-colors">
              Services
            </a>
            <a href="#solutions" className="hover:text-[#0a0b0d] transition-colors">
              Solutions
            </a>
            <a href="#work" className="hover:text-[#0a0b0d] transition-colors">
              Work
            </a>
            <a href="#estimator" className="hover:text-[#0a0b0d] transition-colors">
              Calculator
            </a>
            <a href="#pricing" className="hover:text-[#0a0b0d] transition-colors">
              Pricing
            </a>
            <a href="#contact" className="hover:text-[#0a0b0d] transition-colors">
              Contact
            </a>
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0052ff] text-white text-sm font-semibold hover:bg-[#003ecc] active:scale-95 transition-all"
            >
              Get a Proposal <span className="text-xs">→</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#0a0b0d] focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#dee1e6] px-6 py-5 flex flex-col gap-4 animate-fade-in shadow-xl">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#0a0b0d] font-medium py-1 border-b border-[#f7f7f7]"
            >
              Services
            </a>
            <a
              href="#solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#0a0b0d] font-medium py-1 border-b border-[#f7f7f7]"
            >
              Solutions
            </a>
            <a
              href="#work"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#0a0b0d] font-medium py-1 border-b border-[#f7f7f7]"
            >
              Work & Case Studies
            </a>
            <a
              href="#estimator"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#0a0b0d] font-medium py-1 border-b border-[#f7f7f7]"
            >
              Cost Estimator
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#0a0b0d] font-medium py-1 border-b border-[#f7f7f7]"
            >
              Pricing
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 w-full text-center py-3 rounded-full bg-[#0052ff] text-white font-semibold text-sm"
            >
              Start a Project →
            </a>
          </div>
        )}
      </header>

      {/* ── HERO BAND (Dark editorial canvas #0a0b0d per Coinbase spec) ──────────────────── */}
      <section className="bg-[#0a0b0d] text-white pt-20 pb-24 md:py-28 relative overflow-hidden">
        {/* Subtle background grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start">
              {/* Founder Avatar & Status Badge */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-white/[0.08] border border-white/10 backdrop-blur-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/profile.png"
                    alt="Zaki Abdullahi"
                    className="w-7 h-7 rounded-full object-cover border border-[#0052ff]"
                  />
                  <span className="text-xs font-semibold text-white">
                    Zaki Abdullahi
                  </span>
                  <span className="text-[11px] text-[#a8acb3]">
                    • Founder
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/10 text-xs font-semibold text-[#a8acb3] uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#05b169] animate-pulse" />
                  <span>Taking New Q4 Enterprise Clients</span>
                </div>
              </div>

              {/* Display Headline - Coinbase Display style (weight 400, tight line height, -2px tracking) */}
              <h1 className="text-4xl sm:text-5xl lg:text-[68px] font-normal leading-[1.04] tracking-[-0.035em] text-white mb-6">
                We engineer systems. <br />
                <span className="text-[#0052ff]">You scale your business.</span>
              </h1>

              {/* Lead Paragraph */}
              <p className="text-lg md:text-xl text-[#a8acb3] font-normal leading-relaxed max-w-[560px] mb-8">
                Hiigsi ICT builds institutional-grade websites, custom enterprise
                management software, mobile applications, and AI integrations
                designed to operate flawlessly.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
                <a
                  href="#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#0052ff] text-white font-semibold text-base hover:bg-[#003ecc] active:scale-95 transition-all shadow-sm"
                >
                  Start a Project <span>→</span>
                </a>
                <a
                  href="#estimator"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-white/20 text-white font-semibold text-base hover:bg-white/5 active:scale-95 transition-all"
                >
                  Calculate Cost ⚡
                </a>
              </div>

              {/* Quick trust checkmarks */}
              <div className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-white/10 text-xs text-[#7c828a] font-medium">
                <span className="flex items-center gap-2 text-[#a8acb3]">
                  <svg className="w-4 h-4 text-[#05b169]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Fixed-Scope Guarantees
                </span>
                <span className="flex items-center gap-2 text-[#a8acb3]">
                  <svg className="w-4 h-4 text-[#05b169]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Clean Source Code Handover
                </span>
                <span className="flex items-center gap-2 text-[#a8acb3]">
                  <svg className="w-4 h-4 text-[#05b169]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Dedicated SLA & Maintenance
                </span>
              </div>
            </div>

            {/* Right Product-UI Mockup Card (Coinbase signature layered card pattern) */}
            <div className="lg:col-span-5 relative">
              <div className="bg-[#16181c] border border-white/10 rounded-[24px] p-6 text-white shadow-2xl relative z-10 transition-all">
                {/* Mockup Tabs */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveMockupTab("erp")}
                      className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
                        activeMockupTab === "erp"
                          ? "bg-[#0052ff] text-white"
                          : "text-[#7c828a] hover:text-white"
                      }`}
                    >
                      Cloud ERP
                    </button>
                    <button
                      onClick={() => setActiveMockupTab("mobile")}
                      className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
                        activeMockupTab === "mobile"
                          ? "bg-[#0052ff] text-white"
                          : "text-[#7c828a] hover:text-white"
                      }`}
                    >
                      Mobile App
                    </button>
                    <button
                      onClick={() => setActiveMockupTab("ai")}
                      className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
                        activeMockupTab === "ai"
                          ? "bg-[#0052ff] text-white"
                          : "text-[#7c828a] hover:text-white"
                      }`}
                    >
                      AI Engine
                    </button>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#05b169]" />
                </div>

                {/* Tab 1: Cloud ERP View */}
                {activeMockupTab === "erp" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-[#7c828a] font-semibold">
                          Weekly Transaction Volume
                        </span>
                        <div className="text-3xl font-medium font-mono text-white mt-0.5">
                          $184,920.40
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#05b169]/15 text-[#05b169] text-xs font-semibold">
                        +24.8% vs last month
                      </span>
                    </div>

                    <div className="bg-[#0a0b0d] rounded-xl p-3.5 border border-white/5 space-y-2.5">
                      <div className="flex justify-between text-xs text-[#a8acb3]">
                        <span>Multi-Branch POS Sync</span>
                        <span className="text-[#05b169] font-mono">100% Online</span>
                      </div>
                      <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#0052ff] h-full w-[94%]" />
                      </div>

                      <div className="flex justify-between text-xs text-[#a8acb3] pt-1">
                        <span>Database Query Latency</span>
                        <span className="font-mono text-white">12ms avg</span>
                      </div>
                      <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#05b169] h-full w-[22%]" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                        <div className="text-[11px] text-[#7c828a]">Active Warehouses</div>
                        <div className="text-lg font-semibold font-mono text-white mt-1">
                          7 Locations
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                        <div className="text-[11px] text-[#7c828a]">Daily Invoices</div>
                        <div className="text-lg font-semibold font-mono text-white mt-1">
                          1,840 Orders
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 2: Mobile App View */}
                {activeMockupTab === "mobile" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-[#7c828a] font-semibold">
                          Active Mobile Sessions
                        </span>
                        <div className="text-3xl font-medium font-mono text-white mt-0.5">
                          12,850 users
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#0052ff]/20 text-[#818cf8] text-xs font-semibold">
                        iOS & Android
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="p-3 rounded-xl bg-[#0a0b0d] border border-white/5 flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[#05b169]" />
                          Push Notification Gateway
                        </span>
                        <span className="font-mono text-white">99.8% delivered</span>
                      </div>
                      <div className="p-3 rounded-xl bg-[#0a0b0d] border border-white/5 flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[#05b169]" />
                          Local Payment Webhooks
                        </span>
                        <span className="font-mono text-[#05b169]">EVC / Zaad OK</span>
                      </div>
                      <div className="p-3 rounded-xl bg-[#0a0b0d] border border-white/5 flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[#0052ff]" />
                          Crash-Free Sessions
                        </span>
                        <span className="font-mono text-white">99.96%</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 3: AI Engine View */}
                {activeMockupTab === "ai" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-[#7c828a] font-semibold">
                          AI Query Throughput
                        </span>
                        <div className="text-3xl font-medium font-mono text-white mt-0.5">
                          94,200 tokens/m
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#f4b000]/15 text-[#f4b000] text-xs font-semibold">
                        LLM Pipeline Active
                      </span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#0a0b0d] border border-white/5 space-y-2 text-xs">
                      <div className="flex justify-between text-[#a8acb3]">
                        <span>Customer Inquiries Handled Autonomously</span>
                        <span className="font-mono text-[#05b169]">84%</span>
                      </div>
                      <div className="flex justify-between text-[#a8acb3]">
                        <span>Average Human Escalation Time</span>
                        <span className="font-mono text-white">45 seconds</span>
                      </div>
                      <div className="flex justify-between text-[#a8acb3]">
                        <span>Invoice PDF Extraction Accuracy</span>
                        <span className="font-mono text-white">99.4%</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#7c828a]">
                  <span>Hiigsi Core Framework v4.2</span>
                  <span className="text-[#0052ff] font-medium">Enterprise SLA Tier</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR (Coinbase Blue full-bleed institutional band) ────────────────────────── */}
      <section className="bg-[#0052ff] text-white py-12 relative z-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
            <div className="pt-4 md:pt-0">
              <div className="text-4xl lg:text-5xl font-mono font-medium tracking-tight">
                40+
              </div>
              <div className="text-sm font-medium text-white/80 mt-1">
                Custom Systems Deployed
              </div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-4xl lg:text-5xl font-mono font-medium tracking-tight">
                30+
              </div>
              <div className="text-sm font-medium text-white/80 mt-1">
                Retained Enterprise Clients
              </div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-4xl lg:text-5xl font-mono font-medium tracking-tight">
                99.98%
              </div>
              <div className="text-sm font-medium text-white/80 mt-1">
                Uptime SLA Performance
              </div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-4xl lg:text-5xl font-mono font-medium tracking-tight">
                14 Days
              </div>
              <div className="text-sm font-medium text-white/80 mt-1">
                Average MVP Sprint Velocity
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES SECTION (Clean white canvas #ffffff, 3-up card grid) ─────────────────── */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          {/* Eyebrow & Title */}
          <div className="max-w-2xl mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef0f3] text-xs font-semibold text-[#0a0b0d] uppercase tracking-wider mb-3">
              Capabilities
            </div>
            <h2 className="text-3xl md:text-5xl font-normal tracking-[-0.03em] text-[#0a0b0d] leading-tight mb-4">
              Everything required to operate, scale, and dominate online.
            </h2>
            <p className="text-[#5b616e] text-lg leading-relaxed">
              We replace fragmented freelancers and bloated traditional agencies
              with dedicated, senior full-stack execution.
            </p>
          </div>

          {/* 3-Up Feature Cards (Coinbase feature-card spec: 24px radius, hairline border, no shadows) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.id}
                className="bg-white border border-[#dee1e6] rounded-[24px] p-8 flex flex-col justify-between hover:border-[#0052ff] transition-all group"
              >
                <div>
                  <div className="w-13 h-13 rounded-2xl bg-[#f7f7f7] border border-[#eef0f3] flex items-center justify-center text-2xl mb-6 group-hover:scale-105 transition-transform">
                    {s.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-[#0a0b0d] tracking-tight mb-3">
                    {s.title}
                  </h3>
                  <p className="text-[#5b616e] text-sm leading-relaxed mb-6">
                    {s.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#f7f7f7] space-y-2">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#7c828a]">
                    Key Deliverables:
                  </span>
                  <ul className="space-y-1.5">
                    {s.deliverables.map((d, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-[#0a0b0d] font-medium flex items-center gap-2"
                      >
                        <span className="text-[#05b169]">✓</span> {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTERACTIVE PROJECT ESTIMATOR & TIMELINE CALCULATOR ──────────────────────────── */}
      <section id="estimator" className="py-24 bg-[#f7f7f7] border-y border-[#dee1e6]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0052ff]/10 text-xs font-semibold text-[#0052ff] uppercase tracking-wider mb-3">
              Interactive Estimator
            </span>
            <h2 className="text-3xl md:text-4xl font-normal tracking-[-0.03em] text-[#0a0b0d]">
              Calculate Project Scope & Budget
            </h2>
            <p className="text-[#5b616e] text-sm md:text-base mt-2">
              Select your specifications below for an immediate, transparent
              estimate based on our fixed-price framework.
            </p>
          </div>

          <div className="bg-white border border-[#dee1e6] rounded-[24px] p-8 md:p-10 shadow-sm max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Controls */}
              <div className="lg:col-span-7 space-y-6">
                {/* 1. Project Type */}
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#7c828a] mb-3">
                    1. What are you building?
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { id: "website", label: "Web / Landing", icon: "🌐" },
                      { id: "mobile", label: "Mobile App", icon: "📱" },
                      { id: "system", label: "Custom ERP/System", icon: "⚙️" },
                      { id: "ai", label: "AI Integration", icon: "🤖" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setEstType(item.id as any)}
                        className={`p-3.5 rounded-xl border text-left flex items-center gap-2.5 text-sm font-semibold transition-all ${
                          estType === item.id
                            ? "border-[#0052ff] bg-[#0052ff]/5 text-[#0052ff]"
                            : "border-[#dee1e6] bg-white text-[#0a0b0d] hover:border-[#7c828a]"
                        }`}
                      >
                        <span className="text-lg">{item.icon}</span>
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Feature Add-ons */}
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#7c828a] mb-3">
                    2. Select Required Capabilities
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: "auth", label: "Secure Auth & RBAC" },
                      { id: "payments", label: "Local Payment Gateways" },
                      { id: "analytics", label: "Analytics & Reports" },
                      { id: "realtime", label: "Real-Time Sync / Sockets" },
                      { id: "offline", label: "Offline Mode / POS" },
                      { id: "notifications", label: "SMS & Push Notifications" },
                    ].map((feat) => {
                      const selected = estFeatures.includes(feat.id);
                      return (
                        <button
                          key={feat.id}
                          type="button"
                          onClick={() => toggleFeature(feat.id)}
                          className={`p-2.5 rounded-lg border text-xs font-medium text-left flex items-center justify-between transition-all ${
                            selected
                              ? "border-[#0052ff] bg-[#0052ff]/5 text-[#0052ff]"
                              : "border-[#eef0f3] text-[#5b616e] hover:border-[#dee1e6]"
                          }`}
                        >
                          <span>{feat.label}</span>
                          <span className="font-bold">{selected ? "✓" : "+"}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Delivery Speed */}
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#7c828a] mb-2">
                    3. Timeline Preference
                  </label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setEstTimeline("standard")}
                      className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold border transition-all ${
                        estTimeline === "standard"
                          ? "border-[#0052ff] bg-[#0052ff]/5 text-[#0052ff]"
                          : "border-[#dee1e6] text-[#5b616e]"
                      }`}
                    >
                      Standard Sprint
                    </button>
                    <button
                      type="button"
                      onClick={() => setEstTimeline("urgent")}
                      className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold border transition-all ${
                        estTimeline === "urgent"
                          ? "border-[#0052ff] bg-[#0052ff]/5 text-[#0052ff]"
                          : "border-[#dee1e6] text-[#5b616e]"
                      }`}
                    >
                      Urgent Fast-Track ⚡
                    </button>
                  </div>
                </div>
              </div>

              {/* Estimate Summary Box */}
              <div className="lg:col-span-5 bg-[#0a0b0d] text-white rounded-[20px] p-6 lg:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#a8acb3] pb-3 border-b border-white/10 mb-4">
                    <span>Summary Overview</span>
                    <span className="text-[#05b169] font-mono">Live Estimate</span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="text-xs text-[#7c828a] uppercase tracking-wider font-semibold">
                        Estimated Budget Range
                      </div>
                      <div className="text-3xl font-mono font-medium text-white mt-1">
                        ${estimateResult.minTotal.toLocaleString()} – $
                        {estimateResult.maxTotal.toLocaleString()}
                      </div>
                    </div>

                    <div className="pt-2">
                      <div className="text-xs text-[#7c828a] uppercase tracking-wider font-semibold">
                        Estimated Turnaround
                      </div>
                      <div className="text-lg font-mono font-medium text-[#818cf8] mt-1">
                        {estimateResult.weeks}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/10 text-xs text-[#a8acb3] space-y-1.5">
                      <div className="flex justify-between">
                        <span>Includes Architecture Plan</span>
                        <span className="text-[#05b169]">Yes</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Clean Source Code Handover</span>
                        <span className="text-[#05b169]">Yes</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Post-Launch Free Support</span>
                        <span>30 Days</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="#contact"
                    onClick={() => {
                      setFormData((prev) => ({
                        ...prev,
                        service: `Estimated ${estType.toUpperCase()} Project ($${estimateResult.minTotal} - $${estimateResult.maxTotal})`,
                      }));
                    }}
                    className="w-full py-3.5 px-5 rounded-full bg-[#0052ff] hover:bg-[#003ecc] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all active:scale-95"
                  >
                    Lock in This Estimate <span>→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── METHODOLOGY & HOW IT WORKS (Coinbase section-dark #0a0b0d) ───────────────────── */}
      <section id="solutions" className="py-24 bg-[#0a0b0d] text-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-xl mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-[#a8acb3] uppercase tracking-wider mb-3">
              Process
            </span>
            <h2 className="text-3xl md:text-5xl font-normal tracking-[-0.03em] text-white">
              Institutional rigor. Zero guesswork.
            </h2>
            <p className="text-[#a8acb3] text-lg mt-3">
              We operate in transparent 2-week agile sprints with daily
              deliverables and direct engineering access.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: "01",
                title: "Discovery & System Specs",
                desc: "We analyze your operations, database requirements, and integration targets to craft a concrete architectural blueprint.",
              },
              {
                num: "02",
                title: "Fixed Scope & Milestone Agreement",
                desc: "You receive a transparent pricing breakdown with guaranteed milestones and clear timeline deliverables. No hidden hourly billing.",
              },
              {
                num: "03",
                title: "Sprint Development & Demo Previews",
                desc: "We ship interactive test builds every week. You test the real system on staging environments before production cutover.",
              },
              {
                num: "04",
                title: "Production Cutover & Dedicated SLA",
                desc: "We manage DNS migration, automated cloud backups, staff training, and remain on retainer for continuous enhancements.",
              },
            ].map((step, idx) => (
              <div
                key={idx}
                className="bg-[#16181c] border border-white/10 rounded-[24px] p-7 flex flex-col justify-between hover:border-[#0052ff] transition-all"
              >
                <div>
                  <span className="text-sm font-mono font-bold text-[#0052ff] bg-[#0052ff]/15 px-3 py-1 rounded-full inline-block mb-5">
                    {step.num}
                  </span>
                  <h3 className="text-lg font-semibold text-white tracking-tight mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#a8acb3] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CASE STUDIES & WORK ────────────────────────────────────────────────────────── */}
      <section id="work" className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef0f3] text-xs font-semibold text-[#0a0b0d] uppercase tracking-wider mb-3">
                Selected Work
              </span>
              <h2 className="text-3xl md:text-5xl font-normal tracking-[-0.03em] text-[#0a0b0d]">
                Engineered for tangible results.
              </h2>
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-2 bg-[#f7f7f7] p-1.5 rounded-full border border-[#dee1e6]">
              {(["all", "systems", "web", "mobile"] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveProjectFilter(filter)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all capitalize ${
                    activeProjectFilter === filter
                      ? "bg-[#0052ff] text-white shadow-sm"
                      : "text-[#5b616e] hover:text-[#0a0b0d]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((p) => (
              <div
                key={p.id}
                className="border border-[#dee1e6] rounded-[24px] overflow-hidden bg-white hover:border-[#0052ff] transition-all flex flex-col justify-between"
              >
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0052ff] bg-[#0052ff]/10 px-3 py-1 rounded-full">
                      {p.categoryLabel}
                    </span>
                    <span className="text-xs text-[#7c828a] font-medium">
                      Client: {p.client}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold text-[#0a0b0d] tracking-tight mb-3">
                    {p.name}
                  </h3>
                  <p className="text-[#5b616e] text-sm leading-relaxed mb-6">
                    {p.description}
                  </p>

                  <div className="bg-[#f7f7f7] rounded-2xl p-4 flex items-center justify-between border border-[#eef0f3] mb-6">
                    <span className="text-xs font-medium text-[#5b616e]">
                      Key Performance Metric:
                    </span>
                    <div className="text-right">
                      <span className="text-2xl font-mono font-semibold text-[#0052ff]">
                        {p.metric}
                      </span>
                      <span className="block text-[11px] text-[#7c828a]">
                        {p.metricLabel}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-xs font-medium bg-[#eef0f3] text-[#5b616e] px-2.5 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING SECTION (Coinbase pricing tier spec: featured in inverted dark) ──────── */}
      <section id="pricing" className="py-24 bg-[#f7f7f7] border-y border-[#dee1e6]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0052ff]/10 text-xs font-semibold text-[#0052ff] uppercase tracking-wider mb-3">
              Investment Tiers
            </span>
            <h2 className="text-3xl md:text-5xl font-normal tracking-[-0.03em] text-[#0a0b0d]">
              Predictable, milestone pricing.
            </h2>
            <p className="text-[#5b616e] text-lg mt-3">
              No runaway consulting bills. You know the exact deliverables and
              cost upfront.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            {/* Starter Tier */}
            <div className="bg-white border border-[#dee1e6] rounded-[24px] p-8 flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#7c828a]">
                  Starter Launch
                </span>
                <div className="mt-4 mb-2">
                  <span className="text-4xl font-mono font-medium text-[#0a0b0d]">
                    $499
                  </span>
                  <span className="text-sm text-[#7c828a] ml-1.5">one-time</span>
                </div>
                <p className="text-sm text-[#5b616e] mb-6">
                  Ideal for businesses needing a high-speed, modern website or MVP
                  landing platform to validate traction.
                </p>

                <ul className="space-y-3 text-sm text-[#0a0b0d] border-t border-[#f7f7f7] pt-6 mb-8">
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#05b169]">✓</span> Up to 5 Custom
                    Next.js Pages
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#05b169]">✓</span> Sub-Second Edge
                    Performance
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#05b169]">✓</span> Mobile Responsive &
                    SEO Structured
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#05b169]">✓</span> Automated Contact
                    Lead Funnels
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#05b169]">✓</span> 7 Days Turnaround
                  </li>
                </ul>
              </div>

              <a
                href="#contact"
                className="w-full py-3.5 rounded-full border border-[#dee1e6] text-center text-sm font-semibold text-[#0a0b0d] hover:bg-[#f7f7f7] transition-all"
              >
                Choose Starter
              </a>
            </div>

            {/* Featured Business Tier (Inverted dark polarity per DESIGN.md) */}
            <div className="bg-[#0a0b0d] text-white border-2 border-[#0052ff] rounded-[24px] p-8 flex flex-col justify-between relative shadow-2xl">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#0052ff] text-white text-[11px] font-bold uppercase tracking-wider px-4 py-1 rounded-full">
                Most Popular Choice
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#a8acb3]">
                  Business Engine
                </span>
                <div className="mt-4 mb-2">
                  <span className="text-4xl font-mono font-medium text-white">
                    $1,499
                  </span>
                  <span className="text-sm text-[#a8acb3] ml-1.5">one-time</span>
                </div>
                <p className="text-sm text-[#a8acb3] mb-6">
                  Complete custom web app or operational management system built
                  to digitize and automate your operations.
                </p>

                <ul className="space-y-3 text-sm text-white border-t border-white/10 pt-6 mb-8">
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#05b169]">✓</span> Full Custom System
                    Architecture
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#05b169]">✓</span> Role-Based User
                    Authentication (RBAC)
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#05b169]">✓</span> Database Design &
                    Automated Backups
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#05b169]">✓</span> Local Payment
                    Gateway Integration
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#05b169]">✓</span> 60 Days Dedicated
                    Maintenance
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#05b169]">✓</span> 14 – 21 Days Sprint
                  </li>
                </ul>
              </div>

              <a
                href="#contact"
                className="w-full py-3.5 rounded-full bg-[#0052ff] hover:bg-[#003ecc] text-center text-sm font-semibold text-white transition-all shadow-md"
              >
                Start Business Project →
              </a>
            </div>

            {/* Enterprise Tier */}
            <div className="bg-white border border-[#dee1e6] rounded-[24px] p-8 flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#7c828a]">
                  Enterprise & Retainer
                </span>
                <div className="mt-4 mb-2">
                  <span className="text-4xl font-mono font-medium text-[#0a0b0d]">
                    Custom
                  </span>
                  <span className="text-sm text-[#7c828a] ml-1.5">milestone</span>
                </div>
                <p className="text-sm text-[#5b616e] mb-6">
                  For complex multi-platform initiatives, native mobile
                  ecosystems, or ongoing dedicated engineering teams.
                </p>

                <ul className="space-y-3 text-sm text-[#0a0b0d] border-t border-[#f7f7f7] pt-6 mb-8">
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#05b169]">✓</span> Native iOS &
                    Android Applications
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#05b169]">✓</span> Large-Scale ERP &
                    Microservices
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#05b169]">✓</span> Custom LLM & AI
                    Automation
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#05b169]">✓</span> 99.99% Cloud Uptime
                    SLA
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-[#05b169]">✓</span> Dedicated
                    Engineering Team
                  </li>
                </ul>
              </div>

              <a
                href="#contact"
                className="w-full py-3.5 rounded-full border border-[#dee1e6] text-center text-sm font-semibold text-[#0a0b0d] hover:bg-[#f7f7f7] transition-all"
              >
                Inquire Enterprise
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS (Dark Band #0a0b0d) ────────────────────────────────────────────── */}
      <section className="py-24 bg-[#0a0b0d] text-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-[#a8acb3] uppercase tracking-wider mb-3">
              Trust & Credibility
            </span>
            <h2 className="text-3xl md:text-5xl font-normal tracking-[-0.03em] text-white">
              What founders say.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                stars: "★★★★★",
                quote:
                  "Hiigsi ICT engineered our entire 7-branch retail inventory and POS architecture. They delivered two days ahead of schedule, and the system has not experienced a single minute of downtime in six months.",
                author: "Ahmed Hassan",
                role: "Managing Director, Al-Noor Trading Group",
              },
              {
                stars: "★★★★★",
                quote:
                  "Our hospital's patient booking latency dropped dramatically. The mobile patient records system designed by Hiigsi is intuitive for both our physicians and patients. Exceptional technical execution.",
                author: "Dr. Fatuma Omar",
                role: "Director of Operations, HealthTrack Hospital",
              },
              {
                stars: "★★★★★",
                quote:
                  "Finding reliable software developers who understand modern Next.js and secure payments was hard until we hired Hiigsi ICT. They operate like an elite Silicon Valley agency right here.",
                author: "Mohamed Abdi",
                role: "Founder & CEO, Horn Express Logistics",
              },
            ].map((t, idx) => (
              <div
                key={idx}
                className="bg-[#16181c] border border-white/10 rounded-[24px] p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="text-[#f4b000] text-sm tracking-wider mb-4">
                    {t.stars}
                  </div>
                  <p className="text-sm md:text-base text-[#a8acb3] leading-relaxed italic mb-8">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-10 h-10 rounded-full bg-[#0052ff] flex items-center justify-center font-bold text-white text-sm">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {t.author}
                    </div>
                    <div className="text-xs text-[#7c828a]">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOUNDER SPOTLIGHT (Center of the site) ───────────────────────────────────────── */}
      <section className="py-24 bg-[#0d0e12] text-white border-y border-white/10 relative overflow-hidden">
        {/* Subtle decorative radial glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-3xl pointer-events-none opacity-20"
          style={{
            background: "radial-gradient(circle, #0052ff 0%, transparent 70%)",
          }}
        />

        <div className="max-w-[760px] mx-auto px-6 text-center relative z-10">
          <div className="inline-block relative mb-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/profile.png"
              alt="Zaki Abdullahi"
              className="w-32 h-32 md:w-36 md:h-36 rounded-full object-cover mx-auto border-4 border-[#16181c] shadow-2xl ring-2 ring-[#0052ff]/60 transition-transform hover:scale-105 duration-300"
            />
            <span
              className="absolute bottom-2 right-2 w-5 h-5 rounded-full bg-[#05b169] border-2 border-[#0d0e12] shadow-sm animate-pulse"
              title="Available for projects & advisory"
            />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/10 text-xs font-semibold text-[#a8acb3] uppercase tracking-wider mb-4">
            <span>Systems Architect &amp; Founder</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-normal tracking-[-0.03em] text-white mb-4">
            Zaki Abdullahi
          </h2>

          <p className="text-base md:text-lg text-[#a8acb3] leading-relaxed max-w-xl mx-auto mb-8">
            I engineer mission-critical cloud platforms, ERP systems, and custom AI applications. Have a project specification or looking for senior technical architecture? Reach out directly.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:zakaabdulaahi@gmail.com"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#0052ff] text-white font-semibold text-base hover:bg-[#003ecc] active:scale-95 transition-all shadow-lg shadow-[#0052ff]/20"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <span>zakaabdulaahi@gmail.com</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/20 text-white font-semibold text-base hover:bg-white/5 active:scale-95 transition-all"
            >
              Request Consultation →
            </a>
          </div>
        </div>
      </section>

      {/* ── CONTACT & CONSULTATION FORM ─────────────────────────────────────────────────── */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef0f3] text-xs font-semibold text-[#0a0b0d] uppercase tracking-wider">
                Direct Inquiry
              </span>
              <h2 className="text-3xl md:text-5xl font-normal tracking-[-0.03em] text-[#0a0b0d] leading-tight">
                Let&apos;s build your next competitive advantage.
              </h2>
              <p className="text-[#5b616e] text-base leading-relaxed">
                Send us your specifications or describe your workflow challenges.
                A senior software architect will respond within 24 hours with a
                free architectural consultation.
              </p>

              <div className="space-y-4 pt-4 border-t border-[#f7f7f7]">
                <div className="flex items-center gap-3 text-sm text-[#0a0b0d]">
                  <span className="w-9 h-9 rounded-xl bg-[#f7f7f7] border border-[#eef0f3] flex items-center justify-center text-base">
                    ✉️
                  </span>
                  <div>
                    <div className="text-xs text-[#7c828a]">Business Email</div>
                    <a
                      href="mailto:zakaabdulaahi@gmail.com"
                      className="font-semibold text-[#0052ff] hover:underline"
                    >
                      zakaabdulaahi@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm text-[#0a0b0d]">
                  <span className="w-9 h-9 rounded-xl bg-[#f7f7f7] border border-[#eef0f3] flex items-center justify-center text-base">
                    📞
                  </span>
                  <div>
                    <div className="text-xs text-[#7c828a]">Direct Line / WhatsApp</div>
                    <span className="font-semibold">+252 61 000 0000</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm text-[#0a0b0d]">
                  <span className="w-9 h-9 rounded-xl bg-[#f7f7f7] border border-[#eef0f3] flex items-center justify-center text-base">
                    📍
                  </span>
                  <div>
                    <div className="text-xs text-[#7c828a]">Office Headquarters</div>
                    <span className="font-semibold">Mogadishu, Somalia</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7 bg-white border border-[#dee1e6] rounded-[24px] p-8 md:p-10 shadow-sm">
              {formSubmitted ? (
                <div className="text-center py-12 space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-[#05b169]/15 text-[#05b169] text-3xl flex items-center justify-center mx-auto">
                    ✓
                  </div>
                  <h3 className="text-2xl font-semibold text-[#0a0b0d]">
                    Inquiry Received
                  </h3>
                  <p className="text-[#5b616e] text-sm max-w-sm mx-auto">
                    Thank you, {formData.name}. Our lead architect has received
                    your project details and will be in touch within 24 hours.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#0052ff] text-white text-xs font-semibold hover:bg-[#003ecc]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitContact} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#7c828a] mb-2">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Ahmed Ali"
                        className="w-full px-4 py-3 rounded-xl border border-[#dee1e6] text-sm text-[#0a0b0d] placeholder:text-[#a8acb3] focus:outline-none focus:border-[#0052ff] focus:ring-1 focus:ring-[#0052ff]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#7c828a] mb-2">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="ahmed@company.com"
                        className="w-full px-4 py-3 rounded-xl border border-[#dee1e6] text-sm text-[#0a0b0d] placeholder:text-[#a8acb3] focus:outline-none focus:border-[#0052ff] focus:ring-1 focus:ring-[#0052ff]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#7c828a] mb-2">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="text"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+252 61..."
                        className="w-full px-4 py-3 rounded-xl border border-[#dee1e6] text-sm text-[#0a0b0d] placeholder:text-[#a8acb3] focus:outline-none focus:border-[#0052ff] focus:ring-1 focus:ring-[#0052ff]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#7c828a] mb-2">
                        Primary Service
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) =>
                          setFormData({ ...formData, service: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-[#dee1e6] text-sm text-[#0a0b0d] bg-white focus:outline-none focus:border-[#0052ff] focus:ring-1 focus:ring-[#0052ff]"
                      >
                        <option>Custom Enterprise System / ERP</option>
                        <option>High-Performance Website</option>
                        <option>iOS & Android Mobile App</option>
                        <option>Applied AI Integration</option>
                        <option>Retainer & Cloud Infrastructure</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#7c828a] mb-2">
                      Estimated Budget Tier
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) =>
                        setFormData({ ...formData, budget: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-[#dee1e6] text-sm text-[#0a0b0d] bg-white focus:outline-none focus:border-[#0052ff] focus:ring-1 focus:ring-[#0052ff]"
                    >
                      <option>$500 - $1,500 (Starter MVP)</option>
                      <option>$1,500 - $3,000 (Complete Business App)</option>
                      <option>$3,000 - $8,000 (Multi-Platform / Mobile)</option>
                      <option>$8,000+ (Enterprise Multi-Branch Infrastructure)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#7c828a] mb-2">
                      Project Goals & Requirements
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Describe what you want to achieve, existing software you want to replace, or your timeline..."
                      className="w-full px-4 py-3 rounded-xl border border-[#dee1e6] text-sm text-[#0a0b0d] placeholder:text-[#a8acb3] focus:outline-none focus:border-[#0052ff] focus:ring-1 focus:ring-[#0052ff]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-[#0052ff] text-white text-base font-semibold hover:bg-[#003ecc] active:scale-98 transition-all flex items-center justify-center gap-2 shadow-sm"
                  >
                    Submit Project Specifications <span>→</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA BAND (Coinbase signature cta-band-dark #0a0b0d) ─────────────────── */}
      <section className="bg-[#0a0b0d] text-white py-24 text-center border-t border-white/10">
        <div className="max-w-[800px] mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-normal tracking-[-0.035em] mb-4">
            Take command of your digital infrastructure.
          </h2>
          <p className="text-[#a8acb3] text-lg mb-8 max-w-lg mx-auto">
            Stop losing customers to outdated technology. Partner with Hiigsi ICT
            to build systems that scale with your ambition.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="px-8 py-4 rounded-full bg-[#0052ff] text-white text-base font-semibold hover:bg-[#003ecc] active:scale-95 transition-all"
            >
              Start Your Project Today →
            </a>
            <a
              href="mailto:zakaabdulaahi@gmail.com"
              className="px-8 py-4 rounded-full border border-white/20 text-white text-base font-semibold hover:bg-white/5 active:scale-95 transition-all"
            >
              Email Executive Office
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER (Coinbase 4-column footer-light specification) ─────────────────────────── */}
      <footer className="bg-white border-t border-[#dee1e6] py-16 text-sm">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            {/* Brand column */}
            <div className="col-span-2">
              <a href="#top" className="flex items-center gap-2.5 text-[#0a0b0d] mb-4">
                <span className="w-7 h-7 rounded-lg bg-[#0052ff] flex items-center justify-center text-white font-bold text-sm">
                  H
                </span>
                <span className="font-bold text-base tracking-tight text-[#0a0b0d]">
                  Hiigsi ICT
                </span>
              </a>
              <p className="text-xs text-[#5b616e] leading-relaxed max-w-sm mb-4">
                Hiigsi ICT is an institutional software engineering company. We
                design, construct, and support high-availability web applications,
                cross-platform mobile apps, enterprise cloud systems, and applied
                AI pipelines.
              </p>
              <div className="text-xs font-mono text-[#7c828a]">
                Status: Systems 100% Operational 🟢
              </div>
            </div>

            {/* Column 1 */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0a0b0d] mb-3">
                Capabilities
              </div>
              <ul className="space-y-2 text-xs text-[#5b616e]">
                <li>
                  <a href="#services" className="hover:text-[#0a0b0d]">
                    Web Platforms
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#0a0b0d]">
                    Mobile Applications
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#0a0b0d]">
                    Custom Enterprise ERP
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#0a0b0d]">
                    Applied AI Pipelines
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#0a0b0d]">
                    Payment Gateway APIs
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0a0b0d] mb-3">
                Solutions
              </div>
              <ul className="space-y-2 text-xs text-[#5b616e]">
                <li>
                  <a href="#work" className="hover:text-[#0a0b0d]">
                    Retail & POS Systems
                  </a>
                </li>
                <li>
                  <a href="#work" className="hover:text-[#0a0b0d]">
                    Clinical & Health Portals
                  </a>
                </li>
                <li>
                  <a href="#work" className="hover:text-[#0a0b0d]">
                    Fleet Logistics Dispatch
                  </a>
                </li>
                <li>
                  <a href="#work" className="hover:text-[#0a0b0d]">
                    Multi-Campus LMS
                  </a>
                </li>
                <li>
                  <a href="#estimator" className="hover:text-[#0a0b0d]">
                    Project Cost Estimator
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0a0b0d] mb-3">
                Company
              </div>
              <ul className="space-y-2 text-xs text-[#5b616e]">
                <li>
                  <a href="#solutions" className="hover:text-[#0a0b0d]">
                    Our Methodology
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-[#0a0b0d]">
                    Milestone Pricing
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#0a0b0d]">
                    Direct Consultation
                  </a>
                </li>
                <li>
                  <a href="mailto:zakaabdulaahi@gmail.com" className="hover:text-[#0a0b0d]">
                    zakaabdulaahi@gmail.com
                  </a>
                </li>
                <li>
                  <span className="text-[#a8acb3]">Mogadishu, Somalia</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[#dee1e6] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7c828a]">
            <div>
              © 2026 Hiigsi ICT. Built to institutional engineering standards.
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#0a0b0d]">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-[#0a0b0d]">
                Terms of Engagement
              </a>
              <a href="#" className="hover:text-[#0a0b0d]">
                Security Overview
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
