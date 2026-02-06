export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-white text-[#1A1A1A]" id="contact">
      {/* Subtle background connections */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMid slice"
        >
          <g
            stroke="#1BB6A7"
            strokeOpacity="0.08"
            strokeWidth="1"
            fill="none"
          >
            <path d="M120 120 L420 160 L780 140 L1100 180" />
            <path d="M200 320 L520 300 L820 340 L1160 320" />
            <path d="M300 500 L600 460 L900 520 L1200 500" />
          </g>

          <g fill="#1BB6A7" fillOpacity="0.12">
            {[
              [120, 120],
              [420, 160],
              [780, 140],
              [1100, 180],
              [200, 320],
              [520, 300],
              [820, 340],
              [1160, 320],
              [300, 500],
              [600, 460],
              [900, 520],
              [1200, 500],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="3" />
            ))}
          </g>
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-32 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-[#0B1F3A]">
          Partner with AURORA OS
        </h2>

        <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
          Build, deploy, and scale services on Africa’s digital infrastructure
          layer.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
          <button className="px-8 py-3 bg-[#1BB6A7] text-white font-medium rounded-md hover:bg-[#149A8C] transition">
            Contact Us
          </button>

          <button className="px-8 py-3 border border-[#0B1F3A] text-[#0B1F3A] rounded-md hover:bg-[#0B1F3A] hover:text-white transition">
            Request a Partnership Brief
          </button>
        </div>
      </div>
    </section>
  );
}
