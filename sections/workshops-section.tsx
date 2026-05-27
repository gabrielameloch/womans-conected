import { FileSpreadsheet, Monitor, ShieldCheck } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const workshops = [
  {
    Icon: Monitor,
    title: "Introdução à Tecnologia",
    items: ["Computador", "Teclado", "Mouse", "Sistema operacional"],
  },
  {
    Icon: FileSpreadsheet,
    title: "Pacote Office Básico",
    items: ["Word", "Excel", "PowerPoint"],
  },
  {
    Icon: ShieldCheck,
    title: "Internet e Segurança Digital",
    items: ["E-mail", "Redes sociais", "Golpes virtuais", "Privacidade", "Navegação segura"],
  },
];

export function WorkshopsSection() {
  return (
    <section id="oficinas" className="section-space">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Oficinas"
            title="Uma jornada construída em três etapas"
            description="O conteúdo progride dos fundamentos do computador ao uso responsável da internet, sempre por meio da prática."
          />
        </Reveal>
        <div className="relative mt-12 grid gap-6 lg:grid-cols-3">
          <div className="absolute left-[16.66%] right-[16.66%] top-10 hidden h-px bg-purple-200 lg:block" />
          {workshops.map(({ Icon, title, items }, index) => (
            <Reveal key={title} delay={index * 0.1}>
              <article className="soft-card relative h-full p-7">
                <div className="mb-7 flex items-center justify-between">
                  <span className="relative z-10 flex size-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-purple-500/20">
                    <Icon className="size-7" />
                  </span>
                  <span className="rounded-full bg-purple-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary">
                    Etapa {index + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-ink">{title}</h3>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Conteúdos de ${title}`}>
                  {items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-purple-100 bg-background px-3 py-2 text-xs font-medium text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
