"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/container";

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Problema", href: "#problema" },
  { label: "Objetivo", href: "#objetivo" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Oficinas", href: "#oficinas" },
  { label: "Benefícios", href: "#beneficios" },
  { label: "Contato", href: "#contato" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-purple-100/70 bg-background/90 backdrop-blur-xl">
      <Container className="flex h-18 items-center justify-between">
        <Link href="#inicio" className="flex items-center gap-3" aria-label="Mulheres Conectadas - início">
          <span className="flex size-10 items-center justify-center rounded-2xl bg-primary text-lg font-bold text-white shadow-md shadow-purple-400/25">
            M
          </span>
          <span className="hidden text-base font-bold text-ink sm:block">
            Mulheres <span className="text-primary">Conectadas</span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-muted transition hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="#contato"
          className="hidden rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark lg:inline-flex"
        >
          Participar
        </Link>

        <button
          type="button"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
          className="rounded-xl border border-purple-100 bg-white p-2.5 text-primary lg:hidden"
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            aria-label="Navegação móvel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden border-t border-purple-100 bg-white lg:hidden"
          >
            <Container>
              <ul className="flex flex-col gap-1 py-4">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block rounded-xl px-4 py-3 text-sm font-medium text-ink hover:bg-purple-50 hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
