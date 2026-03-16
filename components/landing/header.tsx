import Link from "next/link";
import Image from "next/image";
import { CTAButton } from "@/components/ui/cta-button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <Image src="/logo.svg" alt="ChatIndexer" width={24} height={24} />
          <span className="font-semibold text-foreground hidden sm:inline">
            ChatIndexer
          </span>
        </Link>

        {/* CTA */}
        <CTAButton className="px-6 shadow-md hover:shadow-lg">
          Add to Browser
        </CTAButton>
      </div>
    </header>
  );
}
