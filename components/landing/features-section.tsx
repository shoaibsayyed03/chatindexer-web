import { Card } from "@/components/ui/card";

const features = [
  {
    icon: "⚡",
    title: "Instant Message Indexing",
    description:
      "Automatically indexes all messages in your conversations as you chat.",
  },
  {
    icon: "🔗",
    title: "Jump to Any Message",
    description:
      "Click search results to instantly jump to the exact message in your conversation.",
  },
  {
    icon: "🔍",
    title: "Built-in Search",
    description:
      "Search by keywords, topics, or phrases across your entire chat history.",
  },
  {
    icon: "🎨",
    title: "Clean Side Panel",
    description:
      "Minimal, distraction-free interface that works seamlessly with ChatGPT and Claude.",
  },
  {
    icon: "🚀",
    title: "ChatGPT & Claude",
    description:
      "Works perfectly with both ChatGPT and Claude. Support for more platforms coming soon.",
  },
  {
    icon: "⚙️",
    title: "Lightweight & Fast",
    description:
      "Tiny extension that runs efficiently without slowing down your browser or chats.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-foreground">
            Everything you need to navigate AI chats
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            ChatIndexer is packed with features designed to make your AI chat
            experience more productive.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
