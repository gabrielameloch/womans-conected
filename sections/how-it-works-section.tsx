import { Award, HandHeart, Laptop, UsersRound } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const methods = [
  {
    Icon: UsersRound,
    title: "Aulas presenciais",
    text: "Encontros com acompanhamento próximo na UNINASSAU Boa Viagem.",
  },
  {
    Icon: Laptop,
    title: "Aprendizado prático",
    text: "Exercícios reais no computador para transformar teoria em habilidade.",
  },
  {
    Icon: HandHeart,
    title: "Ambiente acolhedor",
    text: "Espaço respeitoso para perguntar, praticar e aprender sem pressa.",
  },
  {
    Icon: Award,
    title: "Certificação",
    text: "Reconhecimento de participação após completar a carga horária.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="section-space bg-white">
      <Container>
        <Reveal>
          <SectionHeading
            centered
            eyebrow="Como funciona"
            title="Aprendizado acessível, do primeiro clique à confiança"
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {methods.map(({ Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.07}>
              <article className="group h-full rounded-3xl border border-purple-100 bg-background p-6 transition duration-300 hover:border-purple-200 hover:bg-white hover:shadow-lg hover:shadow-purple-900/5">
                <Icon className="mb-6 size-8 text-primary transition group-hover:text-secondary" />
                <h3 className="font-bold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
