import { Mail, MapPin } from "lucide-react";

import { Card } from "@/components/ui/card";
import { ContactForm } from "@/features/contact/components/contact-form";
import { SectionHeading } from "@/features/portfolio/components/section-heading";
import type { ProfileView } from "@/features/portfolio/types";

export function ContactSection({ profile }: { profile: ProfileView }) {
  return (
    <section id="contact" className="section-shell py-24">
      <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s talk about the work you want to move forward."
            description="Send the context, expected outcome, and timeline. I’ll reply with a clear next step."
          />
          <div className="grid gap-3 text-sm text-muted-foreground">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 rounded-lg border border-border bg-card/72 p-4 transition-colors hover:border-primary/35 hover:text-primary"
            >
              <Mail className="h-4 w-4" aria-hidden />
              {profile.email}
            </a>
            <p className="flex items-center gap-3 rounded-lg border border-border bg-card/72 p-4">
              <MapPin className="h-4 w-4 text-primary" aria-hidden />
              {profile.location}
            </p>
          </div>
        </div>
        <Card className="bg-card/72 p-5">
          <ContactForm />
        </Card>
      </div>
    </section>
  );
}
