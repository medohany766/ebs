import Navbar from "@/components/navbar"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6"
          >
            <ArrowLeft size={20} style={{ color: GREEN_ACCENT }} />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Everest School of Business & Economics (ESBE) – Cookie Policy</h1>
          <p className="text-xl text-white/80 max-w-3xl">
            This Cookie Policy explains how Everest School of Business & Economics (ESBE) ("ESBE", "we", "us" or "our") uses cookies and similar technologies on our website https://esbe-edu.uk (the "Website").
          </p>
          <p className="text-lg text-white/70 max-w-3xl mt-4">
            It should be read together with our Website Privacy Policy, which explains how we collect, use and protect your personal data. By continuing to browse our Website, you agree that we may store and access cookies as described in this policy, unless you change your browser settings or your cookie preferences.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8 md:p-12 bg-white shadow-lg">
            <div className="prose prose-lg max-w-none">
              <p className="text-sm text-muted-foreground mb-8">
                <strong>Last updated:</strong> 18/11/2025
              </p>

              {/* Section 1: What are cookies? */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">1. What are cookies?</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Cookies are small text files that are placed on your computer, tablet, or mobile device when you visit a website. They are widely used to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Make websites work or work more efficiently</li>
                  <li>Remember your preferences and settings</li>
                  <li>Understand how visitors use the site</li>
                  <li>Provide content and advertising that is more relevant to your interests.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Cookies may be:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li><strong>First-party cookies</strong> – set by the website you are visiting (in this case, esbe-edu.uk).</li>
                  <li><strong>Third-party cookies</strong> – set by another domain, for example analytics or advertising providers whose services we use.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Cookies can also be:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li><strong>Session cookies</strong> – stored for the duration of your visit and deleted when you close your browser.</li>
                  <li><strong>Persistent cookies</strong> – remain on your device for a set period or until you delete them.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  You can find general information about cookies at:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>www.allaboutcookies.org</li>
                  <li>www.youronlinechoices.eu</li>
                </ul>
              </section>

              {/* Section 2: How does ESBE use cookies? */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">2. How does ESBE use cookies?</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We use cookies and similar technologies on our Website for several purposes, including to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Ensure the Website functions properly</li>
                  <li>Remember certain choices you make (for example, cookie consent preferences)</li>
                  <li>Help us understand how visitors use the Website so we can improve content and usability</li>
                  <li>Support our communications and, where applicable, marketing activities.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  We do not use cookies to store sensitive personal information such as your full payment details, and we currently do not offer any login or user account system on this Website.
                </p>
              </section>

              {/* Section 3: Types of cookies we use */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">3. Types of cookies we use</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We group the cookies we use into the following categories:
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">3.1 Strictly necessary cookies</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  These cookies are essential for the basic operation of the Website and cannot be switched off in our systems. They are usually only set in response to actions you take, such as:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Submitting a form (e.g. contact, enquiry, application)</li>
                  <li>Setting your cookie preferences</li>
                  <li>Moving between pages in a way that requires the site to remember certain technical information.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Without these cookies, some parts of the Website may not function correctly. These cookies do not store information that directly identifies you.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  You can set your browser to block or alert you about these cookies, but some features may then not work as intended.
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">3.2 Performance / analytics cookies</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  These cookies help us understand how visitors use our Website so we can measure and improve performance. For example, they may collect information about:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Which pages are visited most often</li>
                  <li>How visitors move around the Website</li>
                  <li>Whether users encounter errors or broken links.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  The information collected by performance cookies is aggregated and used in an anonymised way. If you disable these cookies, we may not be able to measure and improve the performance of our Website as effectively.
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">3.3 Functional cookies</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Functional cookies allow the Website to remember choices you make and provide enhanced features. For example, they may be used to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Remember your language or region (if we offer such options)</li>
                  <li>Remember that you have already seen or dismissed certain notices or pop-ups.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  These cookies may be set by ESBE or by third-party providers whose services we have added to our pages (for example, embedded video or webinar tools). If you do not allow these cookies, some features or preferences may not function properly.
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">3.4 Targeting / advertising cookies</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If we use online advertising or remarketing tools, targeting cookies may be used to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Build a profile of your interests based on how you browse our Website and other sites</li>
                  <li>Show you ESBE content or adverts that are more relevant to you</li>
                  <li>Limit how often you see a particular advert</li>
                  <li>Measure the effectiveness of our campaigns.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  These cookies are often set by third-party advertising networks. They do not usually store information that directly identifies you, but rely on unique identifiers for your browser or device.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  If you disable targeting cookies, you may still see advertising, but it is likely to be less tailored to your interests.
                </p>
              </section>

              {/* Section 4: Third-party cookies and embedded content */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">4. Third-party cookies and embedded content</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Some content on our Website may be provided by third parties. For example:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Embedded videos (e.g. from YouTube or Vimeo)</li>
                  <li>Social media buttons, feeds or sharing tools (e.g. LinkedIn, X/Twitter, Facebook)</li>
                  <li>Analytics or marketing tools provided by external services.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  These third parties may set their own cookies on your device and collect information about your online activities across different websites. ESBE does not control these cookies and is not responsible for how they are used.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  You should check the privacy and cookie policies of those third parties for more information about their use of cookies and how to manage them.
                </p>
              </section>

              {/* Section 5: Managing and disabling cookies */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">5. Managing and disabling cookies</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You have several options for controlling how cookies are used on your device.
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">5.1 Browser settings</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Most web browsers allow you to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>See which cookies are stored on your device</li>
                  <li>Delete cookies individually or all at once</li>
                  <li>Block cookies from specific sites</li>
                  <li>Block third-party cookies</li>
                  <li>Block all cookies, or be notified before a cookie is stored.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The method for doing this varies by browser. You can usually find instructions in your browser's "Help" section or on the browser provider's support pages.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Please be aware that if you block some or all cookies, parts of our Website may not function correctly or may not be available to you.
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">5.2 Online tools and advertising choices</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If we use advertising or remarketing services, you may be able to opt out of certain targeted advertising through:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>http://www.aboutads.info/choices</li>
                  <li>http://www.youronlinechoices.eu</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  Opting out does not mean you will no longer see any advertising; it means that the adverts you see may be less tailored to your interests.
                </p>
              </section>

              {/* Section 6: Cookie consent and preferences on esbe-edu.uk */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Cookie consent and preferences on esbe-edu.uk</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  When you first visit esbe-edu.uk, you may see a banner or pop-up which:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Explains that we use cookies</li>
                  <li>Provides a link to this Cookie Policy</li>
                  <li>May give you options to accept, reject or customise non-essential cookies.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You can change your cookie preferences at any time (where technically available) by using the "Cookie settings" or similar link in the Website footer, or by adjusting your browser settings as described above.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Strictly necessary cookies will be set regardless of your consent, as they are required for the Website to operate.
                </p>
              </section>

              {/* Section 7: Updates to this Cookie Policy */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">7. Updates to this Cookie Policy</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may update this Cookie Policy from time to time, for example if:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>We introduce new services or features on the Website</li>
                  <li>We change the cookies or technologies we use</li>
                  <li>Legal or regulatory requirements change.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  When we make changes, we will update the "Last updated" date at the top of this page. Where appropriate, we may also show a notice on the Website or ask you to review your cookie settings again.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We encourage you to review this Cookie Policy periodically to stay informed about how we use cookies and similar technologies.
                </p>
              </section>

              {/* Section 8: Contact us */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">8. Contact us</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If you have any questions or concerns about this Cookie Policy or our use of cookies, please contact:
                </p>
                <div className="bg-muted p-4 rounded-lg mb-4">
                  <p className="text-foreground mb-1"><strong>Email (privacy/data protection):</strong> dpo@esbe-edu.uk</p>
                  <p className="text-foreground mb-1"><strong>General enquiries:</strong> info@esbe-edu.uk</p>
                  <p className="text-foreground mb-2 mt-4"><strong>Postal address:</strong></p>
                  <p className="text-muted-foreground mb-1">Everest School of Business & Economics (ESBE)</p>
                  <p className="text-muted-foreground mb-1">7 Bell Yard</p>
                  <p className="text-muted-foreground mb-1">London</p>
                  <p className="text-muted-foreground mb-4">United Kingdom</p>
                  <p className="text-foreground"><strong>Phone:</strong> (+44) 7822027279</p>
                </div>
              </section>
            </div>
          </Card>
        </div>
      </section>

      {/* Back to Home Section */}
      <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link href="/">
            <Button size="lg" style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}

