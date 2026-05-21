import { Compass, Database, Layers3, PenTool, ShieldCheck } from "lucide-react";

import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/features/portfolio/components/section-heading";

const principles = [
  {
    title: "Product sense",
    description: "Membaca konteks bisnis sebelum memilih bentuk interface dan alur data.",
    icon: Database,
  },
  {
    title: "Interface craft",
    description: "Menyusun pengalaman yang tenang, jelas, dan enak dipakai berulang.",
    icon: Layers3,
  },
  {
    title: "Clear writing",
    description: "Mendokumentasikan keputusan teknis agar tim bisa bergerak lebih cepat.",
    icon: PenTool,
  },
  {
    title: "Reliable delivery",
    description: "Memilih pondasi yang stabil untuk rilis awal maupun iterasi berikutnya.",
    icon: ShieldCheck,
  },
];

export function AboutSection() {
  return (
    <section id="about" className="border-y border-border bg-card py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About"
          title="Saya suka produk yang terasa matang tanpa kehilangan kecepatan."
          description="Fokus saya ada di UI yang rapi, struktur data yang jelas, dan keputusan teknis yang tidak menyulitkan versi berikutnya."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {principles.map((item) => {
            const Icon = item.icon;

            return (
              <Card key={item.title} className="p-5">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="text-base font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
        <div className="mt-8 flex items-center gap-3 rounded-lg border border-border bg-background p-4 text-sm text-muted-foreground">
          <Compass className="h-5 w-5 shrink-0 text-primary" aria-hidden />
          <span>
            Saya paling nyaman bekerja di persimpangan frontend, backend, dan
            komunikasi produk.
          </span>
        </div>
      </div>
    </section>
  );
}
