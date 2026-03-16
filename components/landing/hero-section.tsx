import { CTAButton } from "@/components/ui/cta-button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-32">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary mb-8 border border-border">
            <span className="text-sm font-medium text-foreground">
              ⚡ Fastest way to search AI chats
            </span>
          </div>

          {/* Main headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance mb-6 text-foreground">
            Instantly Navigate Your AI Conversations
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-muted-foreground text-balance max-w-2xl mx-auto mb-10">
            Search and jump to any message in ChatGPT and Claude conversations.
            No more endless scrolling.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <CTAButton className="px-12 py-6 shadow-lg hover:shadow-2xl text-lg">
              Add to Browser
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}
