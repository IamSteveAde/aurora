import {
  ShieldCheck,
  Wallet,
  Landmark,
  HeartPulse,
  Briefcase,
  Building2,
} from "lucide-react";

export default function WhatIsAuroraOS() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#08172B] to-[#0E2F2A] text-white" id="what-is-aurora-os">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle_at_20%_20%,white_1px,transparent_1px)] bg-[length:24px_24px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-28">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#1BB6A7]">
            What Is AURORA OS?
          </h2>

          <p className="mt-6 text-lg text-slate-300">
            AURORA OS is not a consumer gadget OS. It is{" "}
            <span className="text-white font-medium">
              digital public infrastructure
            </span>
            , delivered through smartphones and connected devices.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: ShieldCheck,
              title: "Secure Digital Identity",
            },
            {
              icon: Wallet,
              title: "Wallets & Payments",
            },
            {
              icon: Landmark,
              title: "Financial Access",
            },
            {
              icon: HeartPulse,
              title: "Telemedicine & Insurance",
            },
            {
              icon: Briefcase,
              title: "Agentic Commerce & Work",
            },
            {
              icon: Building2,
              title: "Government & Public Services",
            },
          ].map(({ icon: Icon, title }) => (
            <div
              key={title}
              className="group relative rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 transition hover:bg-white/10"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1BB6A7]/15 text-[#1BB6A7]">
                  <Icon size={22} />
                </div>
                <p className="font-medium text-white">{title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Architecture Statement */}
        <div className="mt-24 max-w-4xl mx-auto text-center">
          <p className="text-lg text-slate-300 leading-relaxed">
            AURORA OS sits{" "}
            <span className="text-white font-medium">
              between users and service providers
            </span>
            , orchestrating trust, identity, payments, and access — without
            owning balance sheets or taking regulated risk.
          </p>
        </div>
      </div>
    </section>
  );
}
