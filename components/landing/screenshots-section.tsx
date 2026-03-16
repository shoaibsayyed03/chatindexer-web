import { Card } from "@/components/ui/card";
import Image from "next/image";

export function ScreenshotsSection() {
  return (
    <section className="py-20 sm:py-28 bg-secondary/20 border-y border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-foreground">
            Works with ChatGPT and Claude
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            ChatIndexer integrates seamlessly with your favorite AI chat
            platforms.
          </p>
        </div>

        {/* Screenshots Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ChatGPT Screenshot */}
          <Card className="border border-border p-0 rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/chat-indexer-01.jpg"
              alt="ChatIndexer with ChatGPT"
              width={600}
              height={400}
              className="w-full h-auto"
              priority
            />
          </Card>

          {/* Claude Screenshot */}
          <Card className="border border-border p-0 rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/chat-indexer-02.jpg"
              alt="ChatIndexer with Claude"
              width={600}
              height={400}
              className="w-full h-auto"
              priority
            />
          </Card>
        </div>
      </div>
    </section>
  );
}
