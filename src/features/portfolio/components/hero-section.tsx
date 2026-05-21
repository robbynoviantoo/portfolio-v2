import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DimensionalHero } from "@/features/portfolio/components/dimensional-hero";
import { SocialIcons } from "@/features/portfolio/components/social-icons";
import type { ProfileView } from "@/features/portfolio/types";

export function HeroSection({ profile }: { profile: ProfileView }) {
  return (
    <section className="hero-surface relative min-h-[calc(100vh-18px)] overflow-hidden pt-24">
      <div className="section-shell grid min-h-[700px] items-center gap-12 py-14 lg:grid-cols-[0.88fr_1.12fr]">
        <div className="relative z-10 max-w-2xl">
          <Badge className="mb-9 gap-2 rounded-full border-primary/15 bg-primary/8 px-4 py-2 text-primary">
            <span className="h-2 w-2 rounded-full bg-success shadow-[0_0_18px_var(--success)]" />
            {profile.available
              ? "Open for selected remote work"
              : "Currently focused on active work"}
          </Badge>

          <h1 className="max-w-4xl text-[clamp(3.4rem,9vw,5.75rem)] font-semibold leading-[0.92] tracking-normal text-foreground">
            I&apos;m {profile.name}
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            {profile.headline} {profile.intro}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#blog"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "w-full border-foreground/12 bg-card/45 sm:w-auto",
              })}
            >
              Learn how
              <ArrowDown className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="#about"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "w-full border-foreground/12 bg-transparent sm:w-auto",
              })}
            >
              More about me
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-9">
            <SocialIcons links={profile.socialLinks} />
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <DimensionalHero />
        </div>
      </div>
    </section>
  );
}
