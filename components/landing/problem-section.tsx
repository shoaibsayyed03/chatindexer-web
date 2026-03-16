export function ProblemSection() {
  return (
    <section className="py-20 sm:py-28 bg-secondary/30 border-y border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-foreground">
            Long AI conversations hide important information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Problem 1 */}
            <div className="text-left">
              <div className="text-4xl mb-4">📜</div>
              <h3 className="text-lg font-semibold mb-3 text-foreground">
                Endless Scrolling
              </h3>
              <p className="text-muted-foreground">
                ChatGPT and Claude conversations can grow to hundreds of
                messages. Finding a specific message means scrolling through
                everything.
              </p>
            </div>

            {/* Problem 2 */}
            <div className="text-left">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-lg font-semibold mb-3 text-foreground">
                Lost Context
              </h3>
              <p className="text-muted-foreground">
                You remember a conversation but can't find it. Whether it's
                code, ideas, or analysis, important information disappears.
              </p>
            </div>

            {/* Problem 3 */}
            <div className="text-left">
              <div className="text-4xl mb-4">⏰</div>
              <h3 className="text-lg font-semibold mb-3 text-foreground">
                Wasted Time
              </h3>
              <p className="text-muted-foreground">
                Minutes spent searching through conversations that should take
                seconds. Every search wastes your productive time.
              </p>
            </div>

            {/* Problem 4 */}
            <div className="text-left">
              <div className="text-4xl mb-4">🗂️</div>
              <h3 className="text-lg font-semibold mb-3 text-foreground">
                Poor Organization
              </h3>
              <p className="text-muted-foreground">
                Without built-in search within conversations, there's no way to
                quickly reference past discussions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
