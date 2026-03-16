import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/config";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="flex items-center justify-between flex-col  sm:flex-row gap-4 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image src="/logo.svg" alt="ChatIndexer" width={24} height={24} />
              <span className="font-semibold text-foreground">ChatIndexer</span>
            </div>
          </div>

          {/* Links */}
          <ul className="space-y-2 flex gap-4">
            <li>
              <Link
                href="/privacy"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} ChatIndexer. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Made with care for AI enthusiasts
          </p>
        </div>
      </div>
    </footer>
  );
}
