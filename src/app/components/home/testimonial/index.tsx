import {
  Smartphone,
  UserCheck,
  Layers,
  TrendingUp,
} from "lucide-react";

export default function HowAuroraWorks() {
  return (
    <section className="relative bg-white text-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 py-36">
        {/* ================= HEADER ================= */}
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#0B1F3A]">
            How AURORA OS Works
          </h2>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            AURORA OS enables access through a progressive, trust-led system
            lifecycle — designed to be compliant, scalable, and inclusive by
            default.
          </p>
        </div>

        {/* ================= SYSTEM FLOW ================= */}
        <div className="mt-24 relative">
          {/* Vertical system spine */}
          <div className="absolute left-6 top-0 h-full w-px bg-slate-200" />

          <div className="space-y-20">
            {[
              {
                step: "01",
                icon: Smartphone,
                title: "Device Activation",
                description:
                  "AURORA OS is preloaded on partner-manufactured devices, creating a standardized, secure foundation at the point of distribution.",
              },
              {
                step: "02",
                icon: UserCheck,
                title: "Identity Creation",
                description:
                  "Users onboard through licensed local partners, establishing verified identity with explicit consent and regulatory alignment.",
              },
              {
                step: "03",
                icon: Layers,
                title: "Progressive Service Access",
                description:
                  "Financial, health, and commerce services are unlocked incrementally as trust, usage, and reputation develop.",
              },
              {
                step: "04",
                icon: TrendingUp,
                title: "Trust Accumulation & Growth",
                description:
                  "Users build digital reputation, qualify for enhanced services, and participate fully in the formal digital economy.",
              },
            ].map(({ step, icon: Icon, title, description }) => (
              <div key={step} className="relative pl-20">
                {/* Node */}
                <div className="absolute left-[22px] top-2 h-3 w-3 rounded-full bg-[#1BB6A7]" />

                {/* Content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Step marker */}
                  <div className="lg:col-span-2">
                    <span className="text-sm tracking-[0.3em] text-[#1BB6A7] font-medium">
                      STEP {step}
                    </span>
                  </div>

                  {/* Main content */}
                  <div className="lg:col-span-10">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1BB6A7]/15 text-[#1BB6A7]">
                        <Icon size={22} />
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold text-[#0B1F3A]">
                          {title}
                        </h3>
                        <p className="mt-3 text-slate-600 leading-relaxed max-w-2xl">
                          {description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= CLOSING STATEMENT ================= */}
        <div className="mt-28 max-w-3xl">
          <p className="text-lg text-slate-600 leading-relaxed">
            This lifecycle ensures access is earned, trusted, and expanded —
            protecting users, partners, and regulators while enabling scale.
          </p>
        </div>
      </div>
    </section>
  );
}
