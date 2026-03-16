import { Footer } from "@/components/landing/footer";
import { siteConfig } from "@/lib/config";
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy - ChatIndexer",
  description: "ChatIndexer privacy policy - how we protect your data",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6"
          >
            ← Back to home
          </Link>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-2">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground">Last Updated: March 16, 2026</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
          <div className="prose prose-sm max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Thank you for using <strong>ChatIndexer</strong> ("we", "our", or
              "the extension"). This Privacy Policy explains how ChatIndexer
              handles information when you use the browser extension and related
              website.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-12">
              ChatIndexer is designed with{" "}
              <strong>privacy-first principles</strong>. The extension works
              locally in your browser and does{" "}
              <strong>not collect or store personal data</strong>.
            </p>

            {/* Section 1 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                1. Information We Collect
              </h2>

              <div className="mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  1.1 Personal Data
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  ChatIndexer <strong>does not collect personal data</strong>.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The extension does not collect or store:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                  <li>Names</li>
                  <li>Email addresses</li>
                  <li>Account information</li>
                  <li>Payment information</li>
                  <li>Chat conversations</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  1.2 Chat Data
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  ChatIndexer reads <strong>visible chat messages</strong> on
                  supported AI chat websites such as <strong>ChatGPT</strong>{" "}
                  and <strong>Claude</strong> in order to provide its
                  functionality.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  This data is:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>
                    Processed <strong>locally within your browser</strong>
                  </li>
                  <li>
                    Used only to{" "}
                    <strong>index messages for navigation and search</strong>
                  </li>
                  <li>
                    <strong>Never transmitted to external servers</strong>
                  </li>
                  <li>
                    <strong>Never stored outside your device</strong>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                2. Purpose of Data Processing
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                ChatIndexer processes chat messages locally for the following
                purposes:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                <li>Indexing messages in AI conversations</li>
                <li>Enabling quick navigation to specific messages</li>
                <li>Providing search functionality within conversations</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                All processing happens{" "}
                <strong>entirely on the user's device</strong>.
              </p>
            </div>

            {/* Section 3 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                3. Data Sharing
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                ChatIndexer{" "}
                <strong>
                  does not sell, share, transfer, or disclose user data
                </strong>{" "}
                to third parties. Since the extension does not collect or store
                personal or chat data externally,{" "}
                <strong>no user data is shared with external services</strong>.
              </p>
            </div>

            {/* Section 4 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                4. Data Storage
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                ChatIndexer does{" "}
                <strong>not store chat content on remote servers</strong>. All
                indexing and processing happens{" "}
                <strong>locally within your browser session</strong>.
              </p>
            </div>

            {/* Section 5 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                5. Third-Party Services
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                ChatIndexer runs on websites operated by third parties such as:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                <li>ChatGPT</li>
                <li>Claude</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                These platforms have their own privacy policies. ChatIndexer is{" "}
                <strong>not responsible for the privacy practices</strong> of
                those services.
              </p>
            </div>

            {/* Section 6 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                6. Children's Privacy
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                ChatIndexer is not intended for children under the age of 13.
                The extension does not knowingly collect personal information
                from children.
              </p>
            </div>

            {/* Section 7 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                7. Updates to This Privacy Policy
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update this Privacy Policy from time to time to reflect
                changes in the extension or legal requirements. Any updates will
                be posted on this page with a revised{" "}
                <strong>Last Updated</strong> date.
              </p>
            </div>

            {/* Section 8 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                8. Contact
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have questions or concerns about this Privacy Policy,
                please contact:
              </p>
              <div className="space-y-2 text-muted-foreground">
                <p>
                  <strong>Email:</strong>{" "}
                  <a
                    href={`mailto:${siteConfig.supportEmail}`}
                    className="text-primary hover:text-primary/80"
                  >
                    {siteConfig.supportEmail}
                  </a>
                </p>
                <p>
                  <strong>Website:</strong>{" "}
                  <a
                    href={siteConfig.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80"
                  >
                    {siteConfig.websiteUrl}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
