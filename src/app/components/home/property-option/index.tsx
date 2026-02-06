"use client";

export default function WhyAuroraExists() {
  return (
    <section className="relative overflow-hidden bg-[#F4F6F8] text-[#1A1A1A]">
      {/* Subtle infrastructure lines */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.07]"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#1BB6A7" strokeWidth="1" fill="none">
            <path d="M120 200 L420 260 L760 220 L1100 280" />
            <path d="M200 520 L520 500 L820 560 L1140 540" />
            <path d="M300 760 L600 720 L900 780 L1200 760" />
            <path d="M720 100 L720 420 L720 740" />
          </g>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          {/* ================= PROBLEM ================= */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl md:text-4xl font-semibold text-[#0B1F3A]">
              Why AURORA OS Exists
            </h2>

            <p className="mt-8 text-xl text-slate-700 max-w-2xl leading-relaxed">
              Over{" "}
              <span className="font-medium text-[#0B1F3A]">
                500 million people
              </span>{" "}
              remain excluded from the digital economy — not by choice, but by
              structural design failures.
            </p>

            {/* Problem Stack */}
            <div className="mt-16 space-y-10 max-w-xl">
              {[
                {
                  title: "High Device Costs",
                  description:
                    "Access begins with hardware — and for hundreds of millions, the cost of entry is prohibitive.",
                },
                {
                  title: "Fragmented Services",
                  description:
                    "Identity, payments, health, and work exist in silos that do not interoperate.",
                },
                {
                  title: "Lack of Trust Infrastructure",
                  description:
                    "Without verifiable identity and reputation, participation is limited or impossible.",
                },
                {
                  title: "Regulatory & Infrastructure Gaps",
                  description:
                    "Local compliance and national frameworks are rarely embedded at the platform level.",
                },
              ].map((item) => (
                <div key={item.title} className="relative pl-6">
                  <span className="absolute left-0 top-2 h-2 w-2 rounded-full bg-[#1BB6A7]" />
                  <h3 className="text-lg font-medium text-[#0B1F3A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ================= RESOLUTION ================= */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-10 shadow-sm">
              <p className="text-sm tracking-[0.32em] uppercase text-[#1BB6A7]">
                The Resolution
              </p>

              <p className="mt-6 text-lg text-slate-700 leading-relaxed">
                AURORA OS addresses these failures by bundling{" "}
                <span className="font-medium text-[#0B1F3A]">
                  access, identity, and services
                </span>{" "}
                into a single, secure operating system.
              </p>

              <div className="mt-8 space-y-4 text-slate-600">
                <p>• Delivered with zero upfront device cost</p>
                <p>• Embedded compliance through licensed local partners</p>
                <p>• Progressive access based on trust and usage</p>
                <p>• Infrastructure-grade by design</p>
              </div>

              <p className="mt-8 text-slate-500 text-sm">
                This is not a workaround. It is a foundational redesign.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
