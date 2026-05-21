"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

const modes = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const index = Math.max(
    0,
    modes.findIndex((mode) => mode.value === (theme ?? "dark")),
  );
  const active = modes[index];
  const Icon = active.icon;

  return (
    <Button
      type="button"
      variant="quiet"
      size="icon"
      title={`Theme: ${active.label}`}
      aria-label={`Theme: ${active.label}`}
      onClick={() => setTheme(modes[(index + 1) % modes.length].value)}
      className="h-9 w-9"
    >
      <Icon className="h-4 w-4" aria-hidden />
    </Button>
  );
}
