"use client";

import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import { useLanguage } from "@/context/language-context";
import { cn } from "@/lib/utils";

export function ModeToggle({ className, ...props }: ComponentProps<typeof Button>) {
  const { language } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      {...props}
      type="button"
      aria-label={language === "en" ? "Toggle theme" : "Changer de thème"}
      variant="link"
      size="icon"
      className={cn(className)}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <SunIcon className="size-5 dark:hidden" />
      <MoonIcon className="hidden size-5 dark:block" />
    </Button>
  );
}
