"use client";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { DATA } from "@/data/me";
import Image from "next/image";

export default function HeroSection() {
  const { data, language } = useLanguage();
  const english = language === "en";

  return (
    <section id="hero" className="mx-auto flex w-full max-w-3xl flex-col items-start gap-6 sm:flex-row sm:justify-between">
      <div className="order-2 flex min-w-0 flex-col items-start gap-3 sm:order-1">
        <p className="text-sm font-medium text-muted-foreground">{data.location}</p>
        <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          {DATA.name}
        </h1>
        <p className="text-lg font-medium">
          {english ? "Full-Stack R&D Developer" : "Développeur Full Stack R&D"}
        </p>
        <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
          {data.description}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Button asChild size="lg">
            <a href="#projects">{english ? "View projects" : "Voir les projets"}</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#contact">{english ? "Get in touch" : "Me contacter"}</a>
          </Button>
        </div>
      </div>
      <Image
        src={DATA.avatarUrl}
        alt={DATA.name}
        width={128}
        height={128}
        sizes="(min-width: 640px) 128px, 96px"
        preload
        className="order-1 size-24 shrink-0 rounded-full border object-cover sm:order-2 sm:size-32"
      />
    </section>
  );
}
