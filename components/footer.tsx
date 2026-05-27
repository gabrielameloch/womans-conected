import { Instagram, Linkedin, Youtube } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/container";

const socials = [
  { name: "Instagram", href: "#", Icon: Instagram },
  { name: "LinkedIn", href: "#", Icon: Linkedin },
  { name: "YouTube", href: "#", Icon: Youtube },
];

export function Footer() {
  return (
    <footer className="border-t border-purple-100 bg-white py-9">
      <Container className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-display text-xl font-semibold text-ink">
            Mulheres <span className="text-primary">Conectadas</span>
          </p>
          <p className="mt-1 text-sm text-muted">Curso ADS • UNINASSAU Boa Viagem • 2026</p>
        </div>
        <div className="flex items-center gap-3">
          {socials.map(({ name, href, Icon }) => (
            <Link
              key={name}
              href={href}
              aria-label={name}
              className="flex size-11 items-center justify-center rounded-full bg-purple-50 text-primary transition hover:bg-primary hover:text-white"
            >
              <Icon className="size-5" />
            </Link>
          ))}
        </div>
      </Container>
    </footer>
  );
}
