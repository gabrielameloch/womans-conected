import {
  BriefcaseBusiness,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Wifi,
} from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const benefits = [
  { Icon: Wifi, title: "Autonomia digital", text: "Realizar tarefas online com independência." },
  { Icon: ShieldCheck, title: "Mais segurança online", text: "Reconhecer riscos e proteger dados." },
  { Icon: Sparkles, title: "Mais confiança", text: "Utilizar tecnologia sem receio." },
  { Icon: BriefcaseBusiness, title: "Preparação profissional", text: "Dominar ferramentas úteis no trabalho." },
  { Icon: HeartHandshake, title: "Inclusão social", text: "Acessar serviços e novas oportunidades." },
  { Icon: UsersRound, title: "Comunidade fortalecida", text: "Compartilhar saberes e incentivar mulheres." },
];

export function BenefitsSection() {
  return (
    <section id="beneficios" className="section-space bg-white">
      <Container>
        <Reveal>
          <SectionHeading
            centered
            eyebrow="Benefícios"
            title="Impacto que segue além da sala de aula"
          />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ Icon, title, text }, index) => (
            <Reveal key={title} delay={(index % 3) * 0.06}>
              <article className="flex h-full gap-4 rounded-2xl border border-purple-50 p-5 transition duration-300 hover:border-purple-200 hover:bg-background">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-primary">
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
