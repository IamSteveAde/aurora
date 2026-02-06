"use client";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white text-[#1A1A1A]">
      {/* Network background */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <g
            stroke="#1BB6A7"
            strokeOpacity="0.12"
            strokeWidth="1"
            fill="none"
          >
            {/* Lines */}
            <path d="M120 200 L420 120 L780 260 L1120 180" />
            <path d="M220 520 L480 420 L760 540 L1040 460" />
            <path d="M160 760 L460 660 L820 780 L1180 700" />
            <path d="M300 100 L360 380 L260 660" />
            <path d="M720 80 L740 360 L700 640" />
            <path d="M1080 140 L1040 420 L1100 720" />

            {/* Nodes */}
            {[
              [120, 200],
              [420, 120],
              [780, 260],
              [1120, 180],
              [220, 520],
              [480, 420],
              [760, 540],
              [1040, 460],
              [160, 760],
              [460, 660],
              [820, 780],
              [1180, 700],
            ].map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="4"
                fill="#1BB6A7"
                fillOpacity="0.18"
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-36 text-center">
        <p className="text-sm tracking-[0.3em] text-[#1BB6A7] font-medium">
          AURORA OS
        </p>

        <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-[#0B1F3A]">
          The Operating System for <br className="hidden sm:block" />
          Inclusive Digital Infrastructure
        </h1>

        <p className="mt-8 text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
          AURORA OS is a secure, purpose-built operating system designed to
          connect millions of people to banking, healthcare, commerce, and
          opportunity — all through a single, trusted device.
        </p>

        <p className="mt-6 text-base text-slate-500">
          Built for emerging markets. Designed for scale. Governed for trust.
        </p>

        {/* CTAs */}
        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
          <button className="px-8 py-3 bg-[#1BB6A7] text-white font-medium rounded-md hover:bg-[#149A8C] transition">
            Build on AURORA OS
          </button>
          <button className="px-8 py-3 border border-[#0B1F3A] text-[#0B1F3A] rounded-md hover:bg-[#0B1F3A] hover:text-white transition">
            Partner With Us
          </button>
        </div>
      </div>

      {/* Bottom fade for smooth transition */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F4F6F8] to-transparent" />
    </section>
  );
}
