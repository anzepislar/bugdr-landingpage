"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/asset-path";
import { CtaButton } from "@/components/landing/cta-button";
import { APP_URL } from "@/lib/site";

// Sticky full-width top nav. "home": always transparent; section links hide
// on mobile. "legal": logo and
// a link back home (privacy / terms pages).

const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: assetPath("/b2b/"), label: "Companies" },
];

function Logo({ href }: { href: string }) {
  return (
    <Link href={href} aria-label="Bugdr home" className="flex items-center p-1 -ml-1">
      <Image
        src={assetPath("/logos/primary-lockup.png")}
        alt="Bugdr"
        width={108}
        height={28}
        className="h-7 w-auto"
        priority
      />
    </Link>
  );
}

export function Nav({ variant = "home" }: { variant?: "home" | "legal" }) {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    if (variant !== "home") return;
    // Hero is one viewport tall (100svh); past it minus the 64px bar = hero is gone.
    const update = () => setPastHero(window.scrollY > window.innerHeight - 64);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [variant]);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 overflow-x-clip",
        // Home stays transparent; legal pages keep the bar so text doesn't run under the logo.
        variant === "legal" && "border-b border-white/[0.07] bg-canvas/70 backdrop-blur-xl",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex h-16 items-center justify-between gap-4 px-5 md:px-8">
        {variant === "legal" ? (
          <>
            <Logo href="/" />
            <Link href="/" className="text-sm text-muted transition-colors hover:text-text">
              ← Home
            </Link>
          </>
        ) : (
          <>
            <Logo href="#top" />
            <nav aria-label="Primary" className="flex items-center gap-6">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="hidden text-sm text-muted transition-colors hover:text-text sm:inline"
                >
                  {l.label}
                </a>
              ))}
              {/* Column animates 0fr -> 1fr: the links slide left as the CTA comes in.
                  -ml-6/pl-6 cancel the nav gap while collapsed. */}
              <div
                className={[
                  "-ml-6 grid transition-[grid-template-columns] duration-500 ease-out",
                  pastHero ? "grid-cols-[1fr]" : "grid-cols-[0fr]",
                ].join(" ")}
              >
                <div className="min-w-0 pl-6">
                  <CtaButton hidden={!pastHero} label="Login" variant="b" small href={`${APP_URL}/login?ref=landing`} />
                </div>
              </div>
            </nav>
          </>
        )}
      </div>
    </header>
  );
}
