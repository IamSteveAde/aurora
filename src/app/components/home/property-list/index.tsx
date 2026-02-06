import {
  Fingerprint,
  Wallet,
  Landmark,
  HeartPulse,
  Bot,
  ShieldCheck,
} from "lucide-react";

export default function CoreCapabilities() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#08172B] to-[#0E2F2A] text-white" id="capabilities">
      {/* Subtle grid texture */}
      <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-white">
            Core Capabilities
          </h2>
          <p className="mt-6 text-lg text-slate-300">
            AURORA OS provides the foundational layers required to participate
            fully in the digital economy — securely, progressively, and at
            population scale.
          </p>
        </div>

        {/* Capability Blocks */}
        <div className="mt-24 space-y-20">
          {[
            {
              icon: Fingerprint,
              title: "Secure Identity by Default",
              items: [
                "Built-in identity layer",
                "Partner-led KYC and verification",
                "User-owned credentials and consent",
                "Portable digital reputation",
              ],
            },
            {
              icon: Wallet,
              title: "Wallet-First Architecture",
              items: [
                "Local currency wallets",
                "Bank and mobile money integration",
                "Stablecoin settlement (invisible to users)",
                "Offline-first transactions",
              ],
            },
            {
              icon: Landmark,
              title: "Financial Access",
              items: [
                "Payments and savings",
                "Credit access via partner banks",
                "Remittances and FX routing",
                "Merchant and agent tools",
              ],
            },
            {
              icon: HeartPulse,
              title: "Health & Insurance Access",
              items: [
                "Telemedicine consultations",
                "Consent-based health records",
                "Micro-insurance enrollment",
                "Claims and payments in one place",
              ],
            },
            {
              icon: Bot,
              title: "Agentic Commerce",
              items: [
                "AI-powered buying and selling",
                "Job matching and task execution",
                "SME tools and digital storefronts",
                "Programmable payments",
              ],
            },
          ].map(({ icon: Icon, title, items }, index) => (
            <div
              key={title}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-start ${
                index % 2 === 1 ? "lg:text-right" : ""
              }`}
            >
              {/* Title */}
              <div className="lg:col-span-4 flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1BB6A7]/15 text-[#1BB6A7]">
                  <Icon size={22} />
                </div>
                <h3 className="text-2xl font-semibold">{title}</h3>
              </div>

              {/* Items */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {items.map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/5 p-4 text-slate-300"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Trust Foundation */}
        <div className="mt-32 max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1BB6A7]/20 text-[#1BB6A7]">
              <ShieldCheck size={26} />
            </div>
          </div>

          <h3 className="text-2xl font-semibold">Built for Trust</h3>

          <p className="mt-6 text-lg text-slate-300">
            Trust is the foundation of AURORA OS.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 text-slate-300">
            {[
              "No sale of personal data",
              "Explicit user consent",
              "Independent governance",
              "Country-level data sovereignty",
              "Transparent partner roles",
            ].map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>

          <p className="mt-10 text-slate-400">
            Politically neutral. Regulator-aligned by design.
          </p>
        </div>
      </div>
    </section>
  );
}
