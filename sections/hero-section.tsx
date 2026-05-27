import { CalendarDays, Clock3, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";

const highlights = [
  { Icon: Clock3, text: "24h de formação" },
  { Icon: CalendarDays, text: "Março a Junho de 2026" },
  { Icon: ShieldCheck, text: "Tecnologia com segurança" },
];

export function HeroSection() {
  return (
    <section id="inicio" className="relative overflow-hidden pb-14 pt-30 sm:pb-20 sm:pt-34 lg:pb-24">
      <div className="pointer-events-none absolute -left-28 top-32 size-80 rounded-full bg-pink-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 top-14 size-96 rounded-full bg-purple-200/45 blur-3xl" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[0.91fr_1.09fr] lg:gap-8">
        <Reveal>
          <p className="mb-6 inline-flex rounded-full border border-purple-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary shadow-sm">
            Inclusão digital feminina
          </p>
          <h1 className="font-display text-5xl font-semibold leading-[1.12] text-ink sm:text-6xl lg:text-7xl">
            Mulheres <span className="gradient-text">Conectadas</span>
          </h1>
          <p className="mt-5 text-xl font-semibold leading-relaxed text-primary-dark">
            Introdução à Tecnologia, Pacote Office e Navegação Segura na Internet
          </p>
          <p className="mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg">
            Um projeto de inclusão digital voltado para mulheres que desejam dar os
            primeiros passos no uso da tecnologia, aprender ferramentas do Pacote Office
            e navegar com mais segurança na internet.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#objetivo">Conhecer o projeto</ButtonLink>
            <ButtonLink href="#oficinas" variant="secondary">
              Ver oficinas
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal className="relative" delay={0.12}>
          <div className="overflow-hidden rounded-[2rem] border border-purple-100/90 bg-white p-2 shadow-[0_28px_80px_-34px_rgba(91,33,182,0.3)] sm:p-3">
            <Image
              src="/assets/hero-mulheres-conectadas.png"
              alt="Três mulheres aprendendo tecnologia juntas em um computador"
              width={1792}
              height={1024}
              sizes="(min-width: 1024px) 53vw, 100vw"
              priority
              className="h-auto w-full rounded-[1.45rem]"
            />
          </div>
        </Reveal>
      </Container>
      <Container className="relative mt-12 sm:mt-16">
        <Reveal>
          <div className="soft-card grid gap-1 p-3 sm:grid-cols-3">
            {highlights.map(({ Icon, text }) => (
              <div
                key={text}
                className="flex items-center justify-center gap-3 rounded-2xl px-4 py-5 text-sm font-semibold text-ink"
              >
                <Icon className="size-5 text-safe" aria-hidden="true" />
                {text}
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
