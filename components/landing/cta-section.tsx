import { CTAButton } from "@/components/ui/cta-button";

export function CTASection() {
  return (
    <section className="py-20 sm:py-28 bg-primary/5 border-y border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-foreground">
          Stop scrolling through long AI conversations
        </h2>
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
          Join developers and AI users who use ChatIndexer to instantly find
          information in their chats.
        </p>
        <CTAButton className="px-12 py-6 shadow-lg hover:shadow-2xl text-lg">
          Install ChatIndexer Now
        </CTAButton>
      </div>
    </section>
  );
}
