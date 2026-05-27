import { BriefcaseBusiness, GraduationCap, LaptopMinimal } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const impacts = [
  {
    Icon: GraduationCap,
    title: "Estudos",
    text: "Dificulta pesquisas, atividades online e acesso a oportunidades de formação.",
  },
  {
    Icon: BriefcaseBusiness,
    title: "Trabalho",
    text: "Limita candidaturas, produtividade e desenvolvimento de competências digitais.",
  },
  {
    Icon: LaptopMinimal,
    title: "Autonomia",
    text: "Aumenta a dependência para acessar serviços e se proteger em ambientes digitais.",
  },
];

export function ProblemSection() {
  return (
    <section id="problema" className="section-space bg-white">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <SectionHeading
            eyebrow="O problema"
            title="A exclusão digital ainda afasta mulheres de oportunidades"
            description="A tecnologia já faz parte do estudo, do trabalho e dos serviços essenciais. Quando falta acesso, orientação ou confiança, mulheres ficam mais vulneráveis e com menos possibilidades de crescimento."
          />
          <p className="mt-7 rounded-2xl border-l-4 border-secondary bg-pink-50/70 p-5 text-sm leading-7 text-ink">
            Incluir digitalmente é oferecer ferramentas para decidir, aprender,
            comunicar e participar com independência.
          </p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {impacts.map(({ Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <article className="soft-card flex h-full gap-4 p-5 sm:flex-col lg:flex-row lg:items-start">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-purple-50 text-primary">
                  <Icon className="size-6" />
                </span>
                <div>
                  <h3 className="font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
