"use client";
import Image from "next/image";

export default function WhyAuroraExists() {
  return (
    <section className="relative overflow-hidden bg-[#F4F6F8] text-[#1A1A1A]">
      {/* Animated connection background */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute inset-0 w-full h-full animate-slow-drift"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <g
            stroke="#1BB6A7"
            strokeOpacity="0.08"
            strokeWidth="1"
            fill="none"
          >
            <path d="M120 180 L420 240 L760 160 L1100 260" />
            <path d="M200 520 L520 480 L820 600 L1140 520" />
            <path d="M300 760 L600 700 L900 820 L1200 740" />
            <path d="M360 120 L380 420 L340 720" />
            <path d="M760 100 L780 420 L740 740" />
          </g>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image / Visual */}
          

<div className="relative">
  <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm">
    <Image
      src="/images/hero/auro.png"
      alt="Inclusive digital infrastructure connecting rural and urban communities"
      fill
      className="object-cover"
      priority={false}
    />
  </div>
</div>


          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#0B1F3A]">
              Why AURORA OS Exists
            </h2>

            <p className="mt-6 text-lg text-slate-600 max-w-xl">
              Over{" "}
              <span className="font-medium text-[#0B1F3A]">
                500 million people
              </span>{" "}
              remain excluded from the digital economy — not by choice, but by
              structural barriers.
            </p>

            <ul className="mt-10 space-y-4 text-slate-700">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#1BB6A7]" />
                High device costs
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#1BB6A7]" />
                Fragmented and incompatible services
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#1BB6A7]" />
                Lack of identity and trust infrastructure
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#1BB6A7]" />
                Regulatory and infrastructure gaps
              </li>
            </ul>

            <p className="mt-12 text-lg text-slate-600 max-w-xl leading-relaxed">
              AURORA OS addresses this by bundling{" "}
              <span className="font-medium text-[#0B1F3A]">
                access, identity, and services
              </span>{" "}
              into a single secure platform — delivered with zero upfront device
              cost and enabled through compliant local partnerships.
            </p>
          </div>
        </div>
      </div>

      {/* Animation styles */}
      <style jsx>{`
        .animate-slow-drift {
          animation: drift 60s linear infinite;
        }

        @keyframes drift {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-120px);
          }
        }
      `}</style>
    </section>
  );
}
