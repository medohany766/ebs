import Navbar from "@/components/navbar"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

export default function PrivacyPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Everest School of Business & Economics (ESBE) – Website Privacy Policy</h1>
          <p className="text-xl text-white/80 max-w-3xl">
            This Privacy Policy explains how Everest School of Business & Economics (ESBE) collects, uses, discloses and stores your personal data when you interact with our website and our services.
          </p>
          <p className="text-lg text-white/70 max-w-3xl mt-4">
            By using our website https://esbe-edu.uk (the "Website") or by providing your personal data to us through our online forms or other channels, you acknowledge that you have read and understood this Privacy Policy.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8 md:p-12 bg-white shadow-lg">
            <div className="prose prose-lg max-w-none">
              <p className="text-sm text-muted-foreground mb-8">
                <strong>Last updated:</strong> [18/11/2025]
              </p>

              {/* Section 1: Who we are */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">1. Who we are</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Everest School of Business & Economics (ESBE) is a professional business school and executive education provider, operated by Everest Business Consulting Ltd. in the United Kingdom, serving learners and partners in the MENA region and beyond.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  For the purposes of applicable data protection laws (including the UK GDPR), Everest Business Consulting Ltd. is the Data Controller of the personal data processed through this Website.
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li><strong>Registered office:</strong> Everest Business Consulting, 7 Bell Yard, London, United Kingdom</li>
                  <li><strong>Website:</strong> https://esbe-edu.uk</li>
                  <li><strong>General enquiries:</strong> info@esbe-edu.uk</li>
                  <li><strong>Data protection / privacy enquiries:</strong> dpo@esbe-edu.uk</li>
                  <li><strong>Phone:</strong> (+44) 7822027279</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  If you have any questions about this Privacy Policy or how we handle your personal data, please contact us using the details above.
                </p>
              </section>

              {/* Section 2: Scope of this Privacy Policy */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">2. Scope of this Privacy Policy</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  This Privacy Policy applies to personal data we collect when you:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Visit and browse the Website at esbe-edu.uk</li>
                  <li>Submit any online form on the Website (e.g. "Contact us", programme enquiry, application, partnership request, download request)</li>
                  <li>Communicate with us by email, phone, messaging apps, or post</li>
                  <li>Interact with our official content on social media or other third-party platforms</li>
                  <li>Meet us at events, conferences or meetings and share your details with us.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We do not currently offer user accounts or a login system on this Website. Your interaction with ESBE online is primarily through forms and email communication.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our Website may contain links to third-party websites, platforms, or services. These have their own privacy and cookie policies and we are not responsible for their practices. You are encouraged to review those policies before providing any personal data to them.
                </p>
              </section>

              {/* Section 3: What personal data we collect */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">3. What personal data we collect</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The type of personal data we collect depends on how you interact with ESBE. Typically, this will include:
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">3.1 Information you provide via forms and direct contact</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  When you complete a form on our Website, email us, call us, or contact us in another way, we may collect:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li><strong>Identity details</strong> – Name, title, nationality, country of residence</li>
                  <li><strong>Contact details</strong> – Email address, phone number, postal address</li>
                  <li><strong>Professional information</strong> – Job title, organisation, sector/industry, level of seniority, years of professional experience</li>
                  <li><strong>Educational background</strong> – Previous qualifications, institutions attended, fields of study, year(s) of graduation</li>
                  <li><strong>Programme or course interests</strong> – The programme(s) you are interested in, your learning goals, and other details submitted through enquiry or application forms</li>
                  <li><strong>Application information</strong> – CV, LinkedIn profile, personal statements, reference details, or other information you choose to provide as part of an application</li>
                  <li><strong>Event-related information</strong> – Registrations for webinars, events or information sessions, including any access or dietary requirements (including allergies) you choose to share</li>
                  <li><strong>Marketing and communication preferences</strong> – Your preferences regarding how and what you wish to hear from us</li>
                  <li><strong>Feedback</strong> – Responses to surveys, testimonials, or feedback forms.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  You may choose not to provide certain information; however, this may limit our ability to respond fully to your enquiry or process your application.
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">3.2 Special category data</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  In some cases, and only where strictly necessary, we may collect special category personal data, such as:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Health or disability information (for example, to arrange reasonable adjustments, accessibility, or to manage dietary requirements for ESBE events).</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  Where we collect such data, we will usually rely on your explicit consent or another legal basis recognised under data protection laws, and we will explain why the information is needed and how it will be used.
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">3.3 Information collected automatically</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  When you visit the Website, we may automatically collect:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>IP address and approximate geographic location</li>
                  <li>Device and browser details (type, version, operating system)</li>
                  <li>Date, time and duration of your visit</li>
                  <li>Pages viewed and navigation patterns</li>
                  <li>Referring website or link (where you came from).</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  This information is typically collected through cookies and similar technologies. For more information, see Section 10 – Cookies and similar technologies.
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">3.4 Information from third parties</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may receive personal data about you from:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Employers, partners, sponsors or referrers who nominate you for ESBE programmes or events</li>
                  <li>Marketing partners or event co-organisers who share your details with us when you have consented to this</li>
                  <li>Publicly available sources such as LinkedIn or professional directories, where relevant to our business development or alumni relationship activity.</li>
                </ul>
              </section>

              {/* Section 4: How we use your personal data */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">4. How we use your personal data</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may use your personal data for the following purposes:
                </p>
                <ol className="list-decimal pl-6 text-muted-foreground mb-4 space-y-3">
                  <li><strong>To respond to your enquiries</strong> – Answering questions about ESBE, our programmes, executive education offerings, partnerships and other services.</li>
                  <li><strong>To manage applications and registration</strong> – Processing your programme enquiries or applications, assessing eligibility for courses, scholarships or funding, communicating with you about the status of your enquiry or application.</li>
                  <li><strong>To deliver our programmes, events and services</strong> – Organising teaching, workshops, live sessions and events, sending joining instructions, schedules and relevant learning materials, managing attendance and participation.</li>
                  <li><strong>To send thought leadership and marketing communications</strong> – Sharing ESBE insights, research, case studies and news, informing you about upcoming programmes, events and opportunities that may be relevant to your interests or professional profile. You can opt out of marketing communications at any time (see Section 7).</li>
                  <li><strong>To manage relationships with partners and clients</strong> – Coordinating with universities, financial institutions, companies and other organisations where they sponsor or send participants to ESBE programmes.</li>
                  <li><strong>To improve our Website and services</strong> – Understanding how visitors use the Website, enhancing the user experience and tailoring content, maintaining the security and performance of our systems.</li>
                  <li><strong>To comply with legal and regulatory obligations</strong> – Meeting requirements under UK legislation and regulations, responding to lawful requests from public authorities, regulators or law enforcement.</li>
                  <li><strong>To protect our rights and manage disputes</strong> – Enforcing our terms and conditions, handling complaints, claims or legal disputes.</li>
                </ol>
                <p className="text-muted-foreground leading-relaxed">
                  We will only use your personal data for the purposes for which it was collected, unless we reasonably consider that we need to use it for another compatible purpose and we notify you where appropriate.
                </p>
              </section>

              {/* Section 5: How long we keep your personal data */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">5. How long we keep your personal data</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We retain personal data only for as long as reasonably necessary for the purposes described in this Privacy Policy, including to satisfy legal, accounting or reporting obligations.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  As a general guide:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li><strong>Enquiries and marketing contacts</strong> – Where you have shown an interest in ESBE programmes or services (for example, by submitting a form on the Website), we may keep your details for up to two years from your last meaningful interaction with us, unless you ask us to delete them sooner.</li>
                  <li><strong>Applicants and participants</strong> – If you apply for or attend a programme, your records may be kept for a longer period in line with academic, regulatory and accreditation requirements.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  We may retain a minimal core record (such as name, email address and basic interaction history) to ensure we respect your preferences, for example, your request not to receive marketing communications.
                </p>
              </section>

              {/* Section 6: Legal basis for processing */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Legal basis for processing your personal data</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Under the UK GDPR and other applicable laws, we must have a lawful basis for processing your personal data. Depending on the specific context, we may rely on:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li><strong>Consent</strong> – For example, when you agree to receive marketing emails, or when we collect special category data (e.g. health information) for event or accessibility purposes.</li>
                  <li><strong>Performance of a contract</strong> – When processing is necessary to take steps at your request before entering into a contract (e.g. assessing an application) or to perform a contract with you (e.g. delivering a programme you have enrolled in).</li>
                  <li><strong>Legitimate interests</strong> – When processing is necessary for our legitimate business interests (or those of a third party), and your interests and fundamental rights do not override those interests (for example, improving programmes, managing relationships, understanding Website usage).</li>
                  <li><strong>Legal obligation</strong> – When we must process personal data to comply with a legal or regulatory requirement.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  If we rely on consent, you may withdraw that consent at any time. If we rely on legitimate interests, we will balance our interests with your rights and expectations.
                </p>
              </section>

              {/* Section 7: Marketing communications */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">7. Marketing communications</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may use your contact details to send you information about:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>ESBE programmes and executive education offers</li>
                  <li>Research, insights and thought leadership content</li>
                  <li>Events, webinars, and initiatives that may interest you</li>
                  <li>Opportunities to collaborate with ESBE as a participant, partner or sponsor.</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">7.1 How to opt out or update your preferences</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You can stop receiving marketing communications from ESBE at any time by:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Clicking the unsubscribe or manage preferences link in any marketing email you receive; or</li>
                  <li>Contacting us at info@esbe-edu.uk or dpo@esbe-edu.uk and stating your request.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We will process such requests as soon as reasonably possible.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  If you believe you have received a marketing email from ESBE in error or without your consent, please forward the email to dpo@esbe-edu.uk so that we can investigate.
                </p>
              </section>

              {/* Section 8: When we share your personal data */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">8. When we share your personal data</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We do not sell your personal data to third parties.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may share your personal data with:
                </p>
                <ol className="list-decimal pl-6 text-muted-foreground mb-4 space-y-3">
                  <li><strong>Service providers (processors)</strong> – Trusted third parties who provide operational services on our behalf, such as: website hosting and maintenance, email and marketing systems, event or webinar platforms, data storage, CRM and analytics tools. These service providers are only allowed to use your personal data in accordance with our instructions and must apply appropriate security measures.</li>
                  <li><strong>Educational, corporate and strategic partners</strong> – Where ESBE collaborates with other organisations (for example, banks, universities or training partners) to deliver joint programmes or events, we may share relevant personal data with those partners, but only as necessary for the agreed purpose and, where appropriate, with your knowledge.</li>
                  <li><strong>Professional advisers and authorities</strong> – Legal advisers, auditors, insurers, regulators and law enforcement agencies, when required: to comply with legal obligations, to protect our rights or property, to prevent or investigate fraud or other unlawful activity.</li>
                  <li><strong>International transfers</strong> – While we aim to store and process personal data within the UK/EEA where possible, some service providers or partners may be located outside these regions. Where personal data is transferred outside the UK/EEA, we will ensure an appropriate level of protection, for example through standard contractual clauses or other safeguards recognised under data protection law.</li>
                </ol>
              </section>

              {/* Section 9: Your data protection rights */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">9. Your data protection rights</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Depending on your location and the applicable law, you may have the following rights in relation to your personal data:
                </p>
                <ol className="list-decimal pl-6 text-muted-foreground mb-4 space-y-2">
                  <li><strong>Right of access</strong> – To request confirmation that we process your personal data and to receive a copy of that data, together with information about how it is used.</li>
                  <li><strong>Right to rectification</strong> – To request correction of any inaccurate or incomplete personal data we hold about you.</li>
                  <li><strong>Right to erasure ("right to be forgotten")</strong> – To request that we delete your personal data in certain circumstances, for example where it is no longer necessary for the purposes for which it was collected, or you withdraw consent and there is no other legal basis for processing.</li>
                  <li><strong>Right to restrict processing</strong> – To request that we limit or "block" the processing of your personal data in certain situations (for example while we verify its accuracy or consider an objection).</li>
                  <li><strong>Right to data portability</strong> – To receive personal data you have provided to us in a structured, commonly used, machine-readable format and/or to request that we transmit that data to another controller, where technically feasible and where the law allows.</li>
                  <li><strong>Right to object</strong> – To object at any time to the processing of your personal data based on our legitimate interests, including profiling related to such interests, and to object to direct marketing (including any profiling for marketing purposes).</li>
                  <li><strong>Rights relating to automated decision-making</strong> – ESBE does not currently use automated decision-making that has legal or similarly significant effects on you. If this changes, we will update this Privacy Policy.</li>
                </ol>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">9.1 How to exercise your rights</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To exercise any of these rights, please contact us at:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li><strong>Email:</strong> dpo@esbe-edu.uk</li>
                  <li><strong>Postal:</strong> Data Protection Officer, Everest School of Business & Economics (ESBE), 7 Bell Yard, London, United Kingdom</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may need to verify your identity before responding to your request. We will respond within the time limits required by law.
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">9.2 Right to complain to a supervisory authority</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If you are unhappy with how we handle your personal data, you have the right to lodge a complaint with the Information Commissioner's Office (ICO) in the UK:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li><strong>Web:</strong> ico.org.uk</li>
                  <li><strong>Tel:</strong> +44 (0)303 123 1113</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  We would appreciate the opportunity to address your concerns first, so please consider contacting us before contacting the ICO.
                </p>
              </section>

              {/* Section 10: Cookies and similar technologies */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">10. Cookies and similar technologies</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Our Website uses cookies and similar technologies to help it function effectively, improve performance and provide a better user experience.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  A cookie is a small text file placed on your device when you visit a website. Cookies may be:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li><strong>Session cookies</strong> – deleted when you close your browser</li>
                  <li><strong>Persistent cookies</strong> – stored for a defined period or until you delete them.</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">10.1 Why we use cookies</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may use cookies to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Enable basic Website functionality and security</li>
                  <li>Remember your preferences (e.g. language)</li>
                  <li>Understand how visitors use the Website, so we can improve it</li>
                  <li>Support analytics and, where applicable, marketing activities.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may also use third-party tools (such as analytics providers) which set their own cookies in accordance with their own privacy and cookie policies.
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">10.2 Managing cookies</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  When you first visit our Website, you may see a cookie banner or notice explaining how we use cookies and providing options to accept, reject or manage non-essential cookies.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You can also adjust your browser settings to block or delete cookies. However, if you disable certain cookies, some parts of the Website may not function correctly.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  If you have questions about how we use cookies, please contact dpo@esbe-edu.uk.
                </p>
              </section>

              {/* Section 11: Apps and future digital services */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">11. Apps and future digital services</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  ESBE does not currently offer a mobile app or login-based digital platform. If, in future, ESBE launches such services:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>We may collect additional device and usage information to operate those services securely and effectively.</li>
                  <li>We will update this Privacy Policy and/or issue a separate notice explaining how your data will be processed in those contexts.</li>
                </ul>
              </section>

              {/* Section 12: Offensive or inappropriate content */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">12. Offensive or inappropriate content</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If you send, upload or share content with ESBE (for example, through forms, emails or social media) that is unlawful, offensive, inappropriate or otherwise breaches applicable laws or our policies, we may:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Remove or report such content where appropriate</li>
                  <li>Restrict or terminate relevant interactions and communication</li>
                  <li>Disclose necessary information to relevant authorities, regulators or service providers, where permitted or required by law.</li>
                </ul>
              </section>

              {/* Section 13: Changes to this Privacy Policy */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">13. Changes to this Privacy Policy</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may update this Privacy Policy from time to time to reflect:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Changes in our services or activities</li>
                  <li>Developments in applicable laws and regulations</li>
                  <li>Technological changes or best practice.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  When we make changes, we will update the "Last updated" date at the top of this page, and where appropriate we may provide a more prominent notice (for example, on the Website home page or by email).
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We encourage you to review this Privacy Policy periodically. If you do not agree with any changes, you should stop using the Website and, where relevant, notify us to stop processing your personal data for certain purposes.
                </p>
              </section>

              {/* Section 14: Contact us */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">14. Contact us</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If you have any questions, concerns or requests relating to this Privacy Policy or how we handle your personal data, please contact:
                </p>
                <div className="bg-muted p-4 rounded-lg mb-4">
                  <p className="text-foreground mb-2"><strong>Everest School of Business & Economics (ESBE)</strong></p>
                  <p className="text-muted-foreground mb-1"><strong>Email (privacy/data protection):</strong> dpo@esbe-edu.uk</p>
                  <p className="text-muted-foreground mb-1"><strong>General enquiries:</strong> info@esbe-edu.uk</p>
                  <p className="text-muted-foreground mb-1"><strong>Postal:</strong> Everest School of Business & Economics (ESBE), 7 Bell Yard, London, United Kingdom</p>
                  <p className="text-muted-foreground"><strong>Phone:</strong> (+44) 7822027279</p>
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

