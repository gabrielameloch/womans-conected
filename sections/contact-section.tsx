import { BookOpen, CalendarDays, Clock3, MapPin, UsersRound } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const projectDetails = [
  { Icon: MapPin, label: "Instituição", value: "UNINASSAU Boa Viagem" },
  { Icon: BookOpen, label: "Curso", value: "ADS" },
  { Icon: CalendarDays, label: "Período", value: "Março a Junho de 2026" },
  { Icon: Clock3, label: "Carga horária", value: "24h" },
  {
    Icon: UsersRound,
    label: "Público-alvo",
    value: "Mulheres da comunidade acadêmica e externa",
  },
];

const inputStyles =
  "mt-2 w-full rounded-xl border border-purple-100 bg-background px-4 py-3.5 text-sm text-ink placeholder:text-gray-400 transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-purple-100";

export function ContactSection() {
  return (
    <section id="contato" className="section-space">
      <Container className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
        <Reveal>
          <SectionHeading
            eyebrow="Contato"
            title="Participe do Mulheres Conectadas"
            description="Conheça os detalhes do projeto e demonstre seu interesse em aprender ou apoiar essa iniciativa."
          />
          <dl className="mt-9 space-y-4">
            {projectDetails.map(({ Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4">
                <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-safe">
                  <Icon className="size-5" />
                </span>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-muted">{label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          <form className="soft-card p-6 sm:p-8" aria-label="Formulário de contato">
            <h3 className="text-xl font-bold text-ink">Envie uma mensagem</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Preencha os campos para registrar seu interesse.
            </p>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-semibold text-ink">
                Nome
                <input
                  className={inputStyles}
                  type="text"
                  name="nome"
                  placeholder="Seu nome"
                />
              </label>
              <label className="text-sm font-semibold text-ink">
                E-mail
                <input
                  className={inputStyles}
                  type="email"
                  name="email"
                  placeholder="voce@email.com"
                />
              </label>
              <label className="text-sm font-semibold text-ink sm:col-span-2">
                Mensagem
                <textarea
                  className={`${inputStyles} min-h-32 resize-none`}
                  name="mensagem"
                  placeholder="Conte-nos como podemos ajudar."
                />
              </label>
            </div>
            <button
              className="mt-6 w-full rounded-full bg-primary px-7 py-4 text-sm font-bold text-white transition duration-300 hover:bg-primary-dark focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-auto"
              type="button"
            >
              Enviar mensagem
            </button>
            <p className="mt-4 text-xs text-muted">Formulário demonstrativo, sem envio de dados.</p>
          </form>
        </Reveal>
      </Container>
    </section>
  );
}
