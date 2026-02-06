import {
  Factory,
  Landmark,
  Radio,
  Building2,

  Globe,
  Code,
  Layers,
  
  Smartphone,
  Map,
  Scale,
  ShieldCheck,
  Briefcase,
  FileCheck,
  Eye,
} from "lucide-react";

/* ======================================================
   PARTNER ECOSYSTEM
====================================================== */
function PartnerEcosystem() {
  return (
    <section
      className="relative bg-gradient-to-br from-[#0B1F3A] via-[#08172B] to-[#0E2F2A] text-white"
      id="partners"
    >
      <div className="max-w-7xl mx-auto px-6 py-15">
        <div className="max-w-3xl mb-20">
          <h2 className="text-3xl md:text-4xl font-semibold text-white">
            Partner Ecosystem
          </h2>
          <p className="mt-6 text-lg text-slate-300">
            AURORA OS integrates with institutions — extending their reach
            without displacing their role.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            {
              icon: Factory,
              title: "Device Manufacturers",
              gradient:
                "from-[#1E3A8A]/40 to-[#1E40AF]/10", // Blue
              items: [
                "Volume-driven distribution",
                "OS-level differentiation",
                "Lifecycle revenue models",
              ],
            },
            {
              icon: Landmark,
              title: "Banks & Financial Institutions",
              gradient:
                "from-[#064E3B]/40 to-[#022C22]/10", // Green
              items: [
                "Zero-CAC acquisition",
                "Data-driven inclusion",
                "Regulatory alignment preserved",
              ],
            },
            {
              icon: Radio,
              title: "Telecom & Connectivity Partners",
              gradient:
                "from-[#0F766E]/40 to-[#042F2E]/10", // Teal
              items: [
                "Wholesale data models",
                "Rural and underserved access",
              ],
            },
            {
              icon: Building2,
              title: "Governments & Public Agencies",
              gradient:
                "from-[#312E81]/40 to-[#1E1B4B]/10", // Indigo
              items: [
                "Digital inclusion at scale",
                "Welfare, ID, and service delivery",
              ],
            },
          ].map(({ icon: Icon, title, items, gradient }) => (
            <div
              key={title}
              className={`
                relative rounded-2xl p-8
                bg-gradient-to-br ${gradient}
                backdrop-blur-xl
                border border-white/10
              `}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-white/10 text-white">
                  <Icon size={22} />
                </div>
                <h3 className="font-semibold">{title}</h3>
              </div>

              <ul className="space-y-3 text-slate-200 text-sm">
                {items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ======================================================
   SCALE & GOVERNANCE
====================================================== */
function ScaleAndGovernance() {
  return (
    <section className="relative bg-white text-[#1A1A1A]" id="governance">
      <div className="max-w-6xl mx-auto px-6 py-32 space-y-32">
        {/* ================= SCALE ================= */}
        <div className="text-center max-w-4xl mx-auto">
          {/* Section Icon */}
          <div className="flex justify-center mb-6">
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#0EA5E9]/30 to-[#0284C7]/10 flex items-center justify-center">
              <Globe className="text-[#0284C7]" size={26} />
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-semibold text-[#0B1F3A]">
            Designed for Scale
          </h2>

          {/* Scale Cards */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                icon: Smartphone,
                label: "Millions of devices",
              },
              {
                icon: Map,
                label: "Multiple countries",
              },
              {
                icon: Scale,
                label: "Local regulations",
              },
              {
                icon: Globe,
                label: "Global settlement rails",
              },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="
                  rounded-2xl
                  bg-gradient-to-br from-[#1BB6A7]/15 to-transparent
                  border border-slate-200
                  p-8
                  flex flex-col items-center text-center
                "
              >
                <div className="mb-4 h-12 w-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                  <Icon className="text-[#1BB6A7]" size={22} />
                </div>

                <p className="text-slate-700 font-medium">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-slate-500">
            AURORA OS is infrastructure-grade, not app-scale.
          </p>
        </div>

        {/* ================= GOVERNANCE ================= */}
        <div className="max-w-4xl mx-auto text-center">
          {/* Section Icon */}
          <div className="flex justify-center mb-8">
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#22C55E]/30 to-[#15803D]/10 flex items-center justify-center">
              <ShieldCheck className="text-[#15803D]" size={26} />
            </div>
          </div>

          <h3 className="text-2xl font-semibold text-[#0B1F3A]">
            Governance & Compliance
          </h3>

          {/* Governance Cards */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                icon: Briefcase,
                label: "Clear separation of roles",
              },
              {
                icon: FileCheck,
                label: "Licensed partners for regulated activities",
              },
              {
                icon: Scale,
                label: "Continuous regulatory engagement",
              },
              {
                icon: Eye,
                label: "Independent oversight",
              },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="
                  rounded-2xl
                  bg-gradient-to-br from-[#22C55E]/10 to-transparent
                  border border-slate-200
                  p-6
                  flex items-start gap-4
                "
              >
                <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center shadow-sm shrink-0">
                  <Icon className="text-[#15803D]" size={20} />
                </div>

                <p className="text-slate-600 text-left">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-slate-500">
            Designed to endure — across governments, cycles, and technologies.
          </p>
        </div>
      </div>
    </section>
  );
}
/* ======================================================
   BUILD ON AURORA OS
====================================================== */
function BuildOnAurora() {
  return (
    <section
      className="relative bg-[#0B1F3A] text-white"
      id="build-on-aurora"
    >
      <div className="max-w-6xl mx-auto px-6 py-15">
        <div className="max-w-3xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#6366F1]/40 to-[#312E81]/10 flex items-center justify-center">
              <Code size={22} />
            </div>
            <span className="text-sm tracking-[0.32em] uppercase text-[#A5B4FC]">
              Developers & Partners
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-semibold text-white">
            Build on AURORA OS
          </h2>

          <p className="mt-6 text-lg text-slate-300">
            Infrastructure primitives for building compliant, population-scale
            services.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4 text-slate-300">
            {[
              "Secure APIs",
              "Identity and wallet integration",
              "Compliance-aware service rails",
              "Distribution at population scale",
            ].map((item) => (
              <div
                key={item}
                className="
                  rounded-xl
                  bg-gradient-to-br from-[#6366F1]/15 to-transparent
                  border border-white/10
                  p-4
                "
              >
                {item}
              </div>
            ))}
          </div>

          <div className="rounded-2xl p-10 bg-gradient-to-br from-[#6366F1]/25 to-transparent border border-white/10">
            <p className="text-lg text-slate-200">
              Build once. Reach millions.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="px-6 py-3 bg-[#1BB6A7] text-[#0B1F3A] font-medium rounded-md hover:bg-[#149A8C] transition">
                Build on AURORA OS
              </button>
              <button className="px-6 py-3 border border-white/30 rounded-md hover:bg-white hover:text-[#0B1F3A] transition">
                Request Partnership Brief
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ======================================================
   EXPORT STACK
====================================================== */
export default function EcosystemStack() {
  return (
    <>
      <PartnerEcosystem />
      <ScaleAndGovernance />
      <BuildOnAurora />
    </>
  );
}
