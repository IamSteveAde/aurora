import {
  Smartphone,
  UserCheck,
  Layers,
  TrendingUp,
} from "lucide-react";

export default function HowAuroraWorks() {
  return (
    <section className="relative bg-white text-[#1A1A1A]">
      <div className="max-w-6xl mx-auto px-6 py-32">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#0B1F3A]">
            How AURORA OS Works
          </h2>
          <p className="mt-6 text-lg text-slate-600">
            AURORA OS enables access through a progressive, trust-led flow —
            designed to be compliant, scalable, and inclusive by default.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-24">
          {/* Central spine */}
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-slate-200" />

          <div className="space-y-24">
            {[
              {
                step: "01",
                icon: Smartphone,
                title: "Device Activation",
                description:
                  "AURORA OS is preloaded on partner-manufactured devices, ensuring secure and standardized deployment from day one.",
              },
              {
                step: "02",
                icon: UserCheck,
                title: "Identity Creation",
                description:
                  "Users onboard through licensed partners, establishing verified identity with explicit consent and local compliance.",
              },
              {
                step: "03",
                icon: Layers,
                title: "Service Access",
                description:
                  "Financial, health, and commerce services are unlocked progressively as trust and usage grow.",
              },
              {
                step: "04",
                icon: TrendingUp,
                title: "Trust & Growth",
                description:
                  "Users build digital reputation, access better services, and participate fully in the digital economy.",
              },
            ].map(({ step, icon: Icon, title, description }, index) => (
              <div
                key={step}
                className={`relative grid grid-cols-1 md:grid-cols-12 gap-10 items-start`}
              >
                {/* Left side */}
                <div
                  className={`md:col-span-5 ${
                    index % 2 === 0
                      ? "md:col-start-1 md:text-right"
                      : "md:col-start-8 md:text-left"
                  }`}
                >
                  <div className="inline-flex items-center gap-4 mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1BB6A7]/15 text-[#1BB6A7]">
                      <Icon size={22} />
                    </div>
                    <span className="text-sm tracking-widest text-[#1BB6A7] font-medium">
                      STEP {step}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold text-[#0B1F3A]">
                    {title}
                  </h3>
                  <p className="mt-4 text-slate-600 leading-relaxed">
                    {description}
                  </p>
                </div>

                {/* Timeline node */}
                <div className="hidden md:flex md:col-span-2 justify-center">
                  <div className="relative flex items-center justify-center">
                    <div className="h-4 w-4 rounded-full bg-[#1BB6A7]" />
                    <div className="absolute h-10 w-10 rounded-full border border-[#1BB6A7]/30" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
