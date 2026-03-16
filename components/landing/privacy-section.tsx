import { Card } from "@/components/ui/card";
import Link from "next/link";

export function PrivacySection() {
  return (
    <section className="py-20 sm:py-28 bg-secondary/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Card className="p-8 sm:p-12 border border-border bg-card">
          <div className="flex gap-4 mb-6">
            <div className="text-4xl shrink-0">🔒</div>
            <div className="flex-1">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-foreground">
                Your privacy is our priority
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                ChatIndexer processes all data locally on your device. We never
                collect, store, or transmit your chat data to external servers.
                Your conversations stay with you.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="text-primary shrink-0">✓</span>
                  <span>No data collection from your conversations</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary shrink-0">✓</span>
                  <span>All indexing happens locally in your browser</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary shrink-0">✓</span>
                  <span>Zero analytics or tracking on your chat content</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary shrink-0">✓</span>
                  <span>Open source - inspect the code yourself</span>
                </li>
              </ul>
              <div className="mt-6">
                <Link
                  href="/privacy"
                  className="inline-block text-primary hover:text-primary/80 font-medium transition-colors"
                >
                  Read our full privacy policy →
                </Link>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
