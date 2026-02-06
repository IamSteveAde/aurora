"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative bg-[#0B1F3A] py-24 md:py-32 overflow-hidden">
      {/* Top Divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[1px] w-[70%] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* Subtle Background Atmosphere */}
      <div className="absolute -bottom-48 -right-48 h-[620px] w-[620px] rounded-full bg-[#1BB6A7]/10 blur-3xl" />

      <div className="relative z-10 mx-auto px-6 lg:max-w-screen-xl">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* ================= BRAND ================= */}
          <div className="lg:col-span-4 space-y-6">
            <Image
              src="/images/logo/aurora.svg"
              alt="AURORA OS"
              width={160}
              height={36}
              className="object-contain"
            />

            <p className="text-white/70 text-sm leading-relaxed max-w-sm">
              AURORA OS is a secure, purpose-built operating system for inclusive
              digital infrastructure — enabling access to finance, healthcare,
              commerce, and public services through trusted devices and
              compliant partnerships.
            </p>
          </div>

          {/* ================= PLATFORM ================= */}
          <div className="lg:col-span-4 space-y-6">
            <span className="block text-[11px] tracking-[0.32em] uppercase text-white/40">
              Platform
            </span>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/#what-is-aurora-os"
                  className="text-white/70 hover:text-white transition"
                >
                  What Is AURORA OS
                </Link>
              </li>
              <li>
                <Link
                  href="/#capabilities"
                  className="text-white/70 hover:text-white transition"
                >
                  Core Capabilities
                </Link>
              </li>
              <li>
                <Link
                  href="/#partners"
                  className="text-white/70 hover:text-white transition"
                >
                  Partner Ecosystem
                </Link>
              </li>
              <li>
                <Link
                  href="/#governance"
                  className="text-white/70 hover:text-white transition"
                >
                  Governance & Compliance
                </Link>
              </li>
              <li>
                <Link
                  href="/#build-on-aurora"
                  className="text-white/70 hover:text-white transition"
                >
                  Build on AURORA
                </Link>
              </li>
            </ul>
          </div>

          {/* ================= GOVERNANCE & CONTACT ================= */}
          <div className="lg:col-span-4 space-y-6">
            <span className="block text-[11px] tracking-[0.32em] uppercase text-white/40">
              Governance & Contact
            </span>

            <p className="text-white/70 text-sm leading-relaxed max-w-sm">
              AURORA OS operates with clear separation of roles, independent
              oversight, and continuous regulatory engagement — designed to
              endure across governments, cycles, and technologies.
            </p>

            <div className="space-y-3 text-sm">
              <Link
                href="/#contact"
                className="block text-white/70 hover:text-white transition"
              >
                Contact Us
              </Link>

              <Link
                href="/#governance"
                className="block text-white/70 hover:text-white transition"
              >
                Governance Framework
              </Link>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM ================= */}
        <div className="mt-20 text-center text-white/40 text-xs tracking-wide">
          © {new Date().getFullYear()} AURORA OS. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
