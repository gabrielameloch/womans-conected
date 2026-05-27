import { ShieldCheck, Sparkles, Target } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const purposes = [
  {
    Icon: Target,
    title: "Inclusão digital",
    text: "Aproximar as participantes das ferramentas digitais fundamentais.",
  },
  {
    Icon: Sparkles,
    title: "Autonomia tecnológica",
    text: "Desenvolver confiança para aprender, criar e solucionar tarefas.",
  },
  {
    Icon: ShieldCheck,
    title: "Segurança online",
    text: "Ensinar hábitos de privacidade e prevenção a golpes virtuais.",
  },
];

export function ObjectiveSection() {
  return (
    <section id="objetivo" className="section-space">
      <Container>
        <Reveal>
          <SectionHeading
            centered
            eyebrow="Nosso objetivo"
            title="Tecnologia como caminho para autonomia"
            description="Promover inclusão digital feminina por meio de uma formação introdutória, prática e acolhedora, fortalecendo o uso seguro e consciente da internet."
          />
        </Reveal>
        <div className="mt-11 grid gap-5 md:grid-cols-3">
          {purposes.map(({ Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <article className="soft-card h-full p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-900/8">
                <span className="mb-6 flex size-13 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-pink-50 text-primary">
                  <Icon className="size-6" />
                </span>
                <h3 className="text-lg font-bold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
