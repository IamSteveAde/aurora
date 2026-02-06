import {
  Factory,
  Landmark,
  Radio,
  Building2,
  Globe,
  ShieldCheck,
  Users,
  Code,
} from "lucide-react";

export default function EcosystemAndScale() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#08172B] to-[#0E2F2A] text-white">
      {/* Subtle background grid */}
      <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 space-y-32" id="partners">
        {/* ================= PARTNER ECOSYSTEM ================= */}
        <div>
          <div className="max-w-3xl mb-16" >
            <h2 className="text-3xl md:text-4xl font-semibold text-white">
              Partner Ecosystem
            </h2>
            <p className="mt-6 text-lg text-slate-300">
              AURORA OS is built to work with institutions — not replace them.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Factory,
                title: "Device Manufacturers",
                items: [
                  "Volume-driven distribution",
                  "OS differentiation",
                  "Lifecycle revenue",
                ],
              },
              {
                icon: Landmark,
                title: "Banks & Financial Institutions",
                items: [
                  "Zero-CAC customer acquisition",
                  "Data-driven inclusion",
                  "Regulatory compliance preserved",
                ],
              },
              {
                icon: Radio,
                title: "Telecom & Connectivity Partners",
                items: [
                  "Wholesale data models",
                  "Rural and underserved reach",
                ],
              },
              {
                icon: Building2,
                title: "Governments & Public Agencies",
                items: [
                  "Digital inclusion without fiscal burden",
                  "Welfare, ID, and service delivery",
                ],
              },
            ].map(({ icon: Icon, title, items }) => (
              <div
                key={title}
                className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-6"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1BB6A7]/20 text-[#1BB6A7]">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-semibold">{title}</h3>
                </div>

                <ul className="space-y-3 text-slate-300 text-sm">
                  {items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ================= DESIGNED FOR SCALE ================= */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold mb-12">
            Designed for Scale
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-slate-300">
            {[
              "Millions of devices",
              "Multiple countries",
              "Local regulations",
              "Global settlement rails",
            ].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-white/10 bg-white/5 py-8"
              >
                {item}
              </div>
            ))}
          </div>

          <p className="mt-10 text-slate-400">
            AURORA OS is infrastructure-grade, not app-scale.
          </p>
        </div>

        {/* ================= GOVERNANCE ================= */}
        <div className="max-w-4xl mx-auto text-center" id="governance">
          <div className="flex justify-center mb-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1BB6A7]/20 text-[#1BB6A7]">
              <ShieldCheck size={26} />
            </div>
          </div>

          <h3 className="text-2xl font-semibold">Governance & Compliance</h3>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 text-slate-300">
            {[
              "Clear separation of roles",
              "Licensed partners for regulated activities",
              "Continuous regulatory engagement",
              "Independent oversight",
            ].map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>

          <p className="mt-10 text-slate-400">
            Designed to endure — across governments, cycles, and technologies.
          </p>
        </div>

        {/* ================= WHO IT’S FOR + BUILD ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start" id="build-on-aurora">
          {/* Who it’s for */}
          <div>
            <h3 className="text-2xl font-semibold mb-8">
              Who AURORA OS Is For
            </h3>

            <ul className="space-y-4 text-slate-300">
              {[
                "Governments seeking inclusive digital infrastructure",
                "Banks expanding responsibly into new populations",
                "Device manufacturers looking for differentiation",
                "Service providers reaching millions of new users",
                "Developers building impact-driven services",
              ].map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          {/* Build CTA */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8">
            <h3 className="text-2xl font-semibold">
              Build on AURORA OS
            </h3>

            <ul className="mt-6 space-y-3 text-slate-300">
              {[
                "Secure APIs",
                "Identity and wallet integration",
                "Compliance-aware service rails",
                "Distribution at population scale",
              ].map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>

            <p className="mt-8 text-slate-400">
              Build once. Reach millions.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="px-6 py-3 bg-[#1BB6A7] text-[#0B1F3A] font-medium rounded-md hover:bg-[#149A8C] transition">
                Build on AURORA OS
              </button>
              <button className="px-6 py-3 border border-white/30 rounded-md hover:bg-white hover:text-[#0B1F3A] transition">
                Partner With Us
              </button>
            </div>
          </div>
        </div>

        {/* ================= VISION ================= */}
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-semibold">
            The Vision
          </h3>
          <p className="mt-6 text-lg text-slate-300 leading-relaxed">
            AURORA OS exists to ensure that access to finance, healthcare, and
            opportunity is not determined by geography or income.
          </p>
          <p className="mt-6 text-slate-400">
            This is not just an operating system. <br />
            It is the foundation for inclusive digital economies.
          </p>
        </div>
      </div>
    </section>
  );
}
