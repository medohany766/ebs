import Navbar from "@/components/navbar"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

export default function TermsPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Everest School of Business & Economics (ESBE) – Website Terms and Conditions</h1>
          <p className="text-xl text-white/80 max-w-3xl">
            These Website Terms and Conditions ("Terms") govern the use of the website https://esbe-edu.uk (the "Website"). By accessing or using the Website, visitors agree to be bound by these Terms. If there is any disagreement with these Terms, the Website should not be used.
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

              {/* Section 1: About ESBE */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">1. About ESBE</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The Website is operated by:
                </p>
                <div className="bg-muted p-4 rounded-lg mb-4">
                  <p className="text-foreground mb-1"><strong>Everest School of Business & Economics (ESBE)</strong></p>
                  <p className="text-muted-foreground mb-1">operated by Everest Business Consulting Ltd.</p>
                  <p className="text-muted-foreground mb-1">7 Bell Yard</p>
                  <p className="text-muted-foreground mb-1">WC2A 2JR</p>
                  <p className="text-muted-foreground mb-1">London</p>
                  <p className="text-muted-foreground mb-4">United Kingdom</p>
                  <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                    <li><strong>Website:</strong> https://esbe-edu.uk</li>
                    <li><strong>General enquiries:</strong> info@esbe-edu.uk</li>
                    <li><strong>Data protection / privacy enquiries:</strong> dpo@esbe-edu.uk</li>
                  </ul>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  References in these Terms to "ESBE", "we", "us", or "our" are to Everest School of Business & Economics and Everest Business Consulting Ltd. References to "user" or "users" mean any person accessing or using the Website.
                </p>
              </section>

              {/* Section 2: Acceptance of these Terms */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">2. Acceptance of these Terms</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  By accessing, browsing or using the Website in any way, users agree to be bound by these Terms and any additional terms and policies referred to in them, including:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>ESBE Website Privacy Policy</li>
                  <li>ESBE Cookie Policy</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If these Terms are not accepted, the Website should not be used.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  ESBE recommends that users print or download a copy of these Terms for future reference.
                </p>
              </section>

              {/* Section 3: Changes to these Terms and to the Website */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">3. Changes to these Terms and to the Website</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  ESBE may:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Update or amend these Terms from time to time; and/or</li>
                  <li>Modify, suspend or discontinue any part of the Website, including content or features.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Any changes to the Terms will take effect from the date they are posted on the Website. The "Last updated" date at the top of this page indicates when they were last revised.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Continued use of the Website after changes are posted will be treated as acceptance of the revised Terms.
                </p>
              </section>

              {/* Section 4: Use of the Website */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">4. Use of the Website</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The Website is provided for:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Information about ESBE and its programmes</li>
                  <li>Submitting enquiries, application forms or contact requests</li>
                  <li>Accessing news, insights and other educational or institutional content.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Users agree that:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>The Website will only be used for lawful purposes and in a lawful manner</li>
                  <li>The Website will not be used in a way that infringes the rights of others or restricts or inhibits anyone else's use and enjoyment of it</li>
                  <li>No attempt will be made to gain unauthorised access to any part of the Website, the server on which it is stored, or any server, computer or database connected to the Website.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  Users are responsible for ensuring that anyone who accesses the Website through their internet connection is aware of these Terms and complies with them.
                </p>
              </section>

              {/* Section 5: Programme information and enrolment */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">5. Programme information and enrolment</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Information about programmes, courses, schedules, fees and entry requirements on the Website is provided for general information purposes only. While ESBE aims to ensure that information is accurate and up to date, it:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>May change programme content, structure, fees, schedules or entry requirements at any time</li>
                  <li>May correct errors or omissions without prior notice.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Publication of programme details on the Website does not constitute a binding offer, contract or guarantee of admission. Any formal offer of a place on a programme will be governed by separate terms and conditions communicated at the time of admission or enrolment.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Users should contact ESBE directly (for example via admissions@esbe-edu.uk) to confirm the most current programme information before making any decisions based solely on Website content.
                </p>
              </section>

              {/* Section 6: No advice */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">6. No advice</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The content on the Website is for educational and general information purposes only. It does not constitute:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Legal advice</li>
                  <li>Financial, investment or tax advice</li>
                  <li>Professional advisory services of any kind.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  Users should not rely solely on information on the Website when making decisions that could have legal, financial or other professional consequences. Independent professional advice should be sought where appropriate.
                </p>
              </section>

              {/* Section 7: User submissions and accuracy of information */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">7. User submissions and accuracy of information</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  When submitting any form or providing information to ESBE via the Website (including contact forms, programme enquiries or applications), users confirm that:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>All information supplied is accurate, complete and up to date to the best of their knowledge</li>
                  <li>They have the right to provide any information or documents submitted</li>
                  <li>Information will not be false, misleading, defamatory, offensive, unlawful or otherwise inappropriate.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  ESBE reserves the right to reject, remove or decline to act on any submission that it reasonably considers to be inappropriate, inaccurate, misleading or in breach of these Terms or applicable law.
                </p>
              </section>

              {/* Section 8: Intellectual property rights */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">8. Intellectual property rights</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Unless otherwise stated, ESBE is the owner or licensee of all intellectual property rights in:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>The Website and its design</li>
                  <li>Text, graphics, images, logos, icons and other content</li>
                  <li>Programme titles, structures and descriptive content</li>
                  <li>Downloadable brochures and other documentation.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  These works are protected by copyright, trademark and other intellectual property laws and treaties worldwide. All rights are reserved.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Users may:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>View pages from the Website on a computer or mobile device</li>
                  <li>Print or download extracts of content for personal reference or internal business use only, provided that ESBE is acknowledged as the source and all proprietary notices are retained.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Users may not, without prior written permission from ESBE:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Copy, reproduce, modify, distribute, republish, display, post or transmit any part of the Website for commercial purposes</li>
                  <li>Use any ESBE logo, name or branding in a way that suggests any form of endorsement or association without prior written consent</li>
                  <li>Create derivative works based on educational content or programme designs for competing services.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  Requests for permission to use Website content should be sent to: info@esbe-edu.uk.
                </p>
              </section>

              {/* Section 9: Links to other websites */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">9. Links to other websites</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The Website may contain links to third-party websites or resources that are provided for convenience and information. ESBE:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Has no control over the content, policies or practices of third-party sites</li>
                  <li>Does not endorse or accept responsibility for them or for any loss or damage that may arise from their use.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  Users accessing any third-party websites via links on the ESBE Website do so entirely at their own risk and should review the terms and privacy policies of those sites.
                </p>
              </section>

              {/* Section 10: Linking to the ESBE Website */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">10. Linking to the ESBE Website</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Other websites may link to ESBE's Website, provided that:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>The link is fair and legal and does not damage ESBE's reputation or take advantage of it</li>
                  <li>The link does not suggest any form of association, approval or endorsement by ESBE where none exists</li>
                  <li>The Website is not framed on another site and links are only made to the home page or other approved pages.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  ESBE reserves the right to withdraw linking permission without notice.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Any request to create a deeper or more formal linking or partnership arrangement should be directed to: partnerships@esbe-edu.uk.
                </p>
              </section>

              {/* Section 11: Privacy and cookies */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">11. Privacy and cookies</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The use of personal data collected through the Website is governed by ESBE's:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Website Privacy Policy</li>
                  <li>Cookie Policy</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  These policies explain:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>What personal data is collected</li>
                  <li>How it is used, stored and protected</li>
                  <li>The use of cookies and similar technologies</li>
                  <li>User rights under applicable data protection laws.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  By using the Website, users acknowledge that they have read the Privacy Policy and Cookie Policy. For any questions about data protection, users may contact: dpo@esbe-edu.uk.
                </p>
              </section>

              {/* Section 12: Availability of the Website */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">12. Availability of the Website</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  ESBE aims to keep the Website available and functioning correctly but does not guarantee that:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>The Website, or any content on it, will always be available or uninterrupted</li>
                  <li>The Website will be free from errors, defects, or omissions.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  ESBE may suspend, withdraw, discontinue or change all or any part of the Website without notice, and will not be liable if, for any reason, the Website is unavailable at any time or for any period.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Users are responsible for:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Arranging their own access to the Website</li>
                  <li>Ensuring their devices and software are compatible with the Website.</li>
                </ul>
              </section>

              {/* Section 13: Viruses, security and misuse */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">13. Viruses, security and misuse</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  ESBE does not guarantee that the Website will be secure or free from bugs or viruses. Users are responsible for implementing their own virus protection and cybersecurity measures.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Users must not:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Misuse the Website by knowingly introducing viruses, trojans, worms, logic bombs or other malicious or harmful material</li>
                  <li>Attempt to gain unauthorised access to the Website, the server on which it is stored, or any server, computer or database connected to it</li>
                  <li>Attack the Website via a denial-of-service attack or a distributed denial-of-service attack.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  Any such misuse may constitute a criminal offence. ESBE may report suspected breaches to law enforcement authorities and cooperate by disclosing any relevant information to them.
                </p>
              </section>

              {/* Section 14: Liability */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">14. Liability</h2>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>The Website and its content are provided "as is" and "as available", without any warranties, representations or guarantees, whether express or implied</li>
                  <li>ESBE does not warrant that the information on the Website is complete, accurate, up to date or suitable for any particular purpose</li>
                  <li>To the fullest extent permitted by law, ESBE excludes all conditions, warranties and other terms which might otherwise be implied by statute, common law or equity.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  ESBE will not be liable for any:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Loss of profit, revenue, business, contracts or anticipated savings</li>
                  <li>Loss of data or loss of goodwill</li>
                  <li>Indirect or consequential loss or damage,</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  arising out of or in connection with:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                  <li>Use of, or inability to use, the Website; or</li>
                  <li>Use of or reliance on any content displayed on the Website.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  Users accessing the Website do so at their own risk.
                </p>
              </section>

              {/* Section 15: Contacting ESBE about these Terms */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">15. Contacting ESBE about these Terms</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  For any questions, comments or concerns about these Terms, the Website, or any other related matter, please contact:
                </p>
                <div className="bg-muted p-4 rounded-lg mb-4">
                  <p className="text-foreground mb-3"><strong>General enquiries</strong></p>
                  <p className="text-muted-foreground mb-4">info@esbe-edu.uk</p>
                  <p className="text-foreground mb-3"><strong>Data protection / privacy</strong></p>
                  <p className="text-muted-foreground mb-4">dpo@esbe-edu.uk</p>
                  <p className="text-foreground mb-2"><strong>Postal address</strong></p>
                  <p className="text-muted-foreground mb-1">Everest School of Business & Economics (ESBE)</p>
                  <p className="text-muted-foreground mb-1">7 Bell Yard</p>
                  <p className="text-muted-foreground mb-1">WC2A 2JR</p>
                  <p className="text-muted-foreground mb-1">London</p>
                  <p className="text-muted-foreground">United Kingdom</p>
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

