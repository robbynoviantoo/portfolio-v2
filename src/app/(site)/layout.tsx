import { FloatingNav } from "@/components/layout/floating-nav";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <FloatingNav />
      {children}
    </>
  );
}
