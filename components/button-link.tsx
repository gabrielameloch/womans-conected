import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/components/utils";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex h-13 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold transition duration-300 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        variant === "primary" &&
          "bg-primary text-white shadow-lg shadow-purple-500/20 hover:-translate-y-0.5 hover:bg-primary-dark",
        variant === "secondary" &&
          "border border-purple-200 bg-white text-primary hover:-translate-y-0.5 hover:border-primary hover:bg-purple-50",
      )}
    >
      {children}
      <ArrowRight
        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  );
}
