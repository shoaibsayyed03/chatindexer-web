export function HowItWorksSection() {
  const steps = [
    {
      number: "1",
      title: "Install Extension",
      description: "Add ChatIndexer from the Chrome Web Store in one click.",
    },
    {
      number: "2",
      title: "Open AI Chat",
      description: "Go to ChatGPT or Claude and start a conversation as usual.",
    },
    {
      number: "3",
      title: "Open Side Panel",
      description: "Click the ChatIndexer icon to open the search panel.",
    },
    {
      number: "4",
      title: "Search & Navigate",
      description:
        "Search for messages and jump directly to them with one click.",
    },
  ];

  return (
    <section className="py-20 sm:py-28 border-y border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-foreground">
            How it works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get started in under a minute. ChatIndexer works instantly with your
            favorite AI platforms.
          </p>
        </div>

        {/* Desktop steps */}
        <div className="hidden sm:grid grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Step card */}
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {step.description}
                </p>
              </div>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="absolute top-8 left-[calc(100%+1rem)] w-8 h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>

        {/* Mobile steps */}
        <div className="sm:hidden space-y-8">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-6">
              <div className="shrink-0">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                  {step.number}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
