import Navbar from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Leaf, ShieldCheck, Users, Lightbulb, Globe2, Award, UserCheck } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { fetchInstructors } from "@/lib/instructors"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

export default async function AboutPage() {
  let instructors: Awaited<ReturnType<typeof fetchInstructors>> = []
  try {
    instructors = await fetchInstructors()
  } catch (error) {
    console.error("Failed to load instructors for About page:", error)
  }

  const faculty = (instructors as Awaited<ReturnType<typeof fetchInstructors>>).slice(0, 8)

  const values = [
    {
      icon: Leaf,
      title: "Sustainability First",
      description: "Growth must uplift communities and ecosystems.",
    },
    {
      icon: ShieldCheck,
      title: "Integrity",
      description: "Ethical leadership is non-negotiable.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Stronger together, bridging sectors and borders.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Pioneering solutions for tomorrow’s economy.",
    },
    {
      icon: Globe2,
      title: "Relevance",
      description: "Every lesson is tied to MENA’s economic vision.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Quality is our norm.",
    },
    {
      icon: UserCheck,
      title: "People",
      description: "Human capital is the greatest catalyst for transformation.",
    },
  ]

  const founders = [
    {
      id: 1,
      name: "Dr. Sarah Mitchell",
      title: "Co-Founder & Chief Academic Officer",
      bio: "Former Dean of Harvard Business School with 25 years of experience in executive education. Pioneer in online business learning methodologies.",
      image: "SM",
    },
    {
      id: 2,
      name: "James Chen",
      title: "Co-Founder & CEO",
      bio: "Serial entrepreneur and venture capitalist. Built and sold three successful tech companies before founding Everest School of Business & Economics.",
      image: "JC",
    },
    {
      id: 3,
      name: "Dr. Amara Okafor",
      title: "Co-Founder & Chief Innovation Officer",
      bio: "Award-winning educator and technologist. Led digital transformation initiatives at Fortune 500 companies for over 15 years.",
      image: "AO",
    },
  ]

  const sdgCards = [
    {
      id: 3,
      title: "Good Health & Well-Being",
      description: "Programmes supporting resilient, equitable healthcare delivery.",
      image: "https://sdgs.un.org/sites/default/files/goals/E_SDG_Icons-03.jpg",
    },
    {
      id: 4,
      title: "Quality Education",
      description: "Democratising access to micro-credentials for SMEs.",
      image: "https://sdgs.un.org/sites/default/files/goals/E_SDG_Icons-04.jpg",
    },
    {
      id: 5,
      title: "Gender Equality",
      description: "Empowering women through inclusion-driven leadership and ESG-focused training opportunities.",
      image: "https://sdgs.un.org/sites/default/files/goals/E_SDG_Icons-05.jpg",
    },
    {
      id: 7,
      title: "Affordable & Clean Energy",
      description: "Training leaders in renewable energy transitions.",
      image: "https://sdgs.un.org/sites/default/files/goals/E_SDG_Icons-07.jpg",
    },
    {
      id: 8,
      title: "Decent Work & Economic Growth",
      description: "Leadership, and sector-specific programmes to fuel inclusive growth.",
      image: "https://sdgs.un.org/sites/default/files/goals/E_SDG_Icons-08.jpg",
    },
    {
      id: 9,
      title: "Industry, Innovation & Infrastructure",
      description: "Focus on green innovation and smart digital infrastructure.",
      image: "https://sdgs.un.org/sites/default/files/goals/E_SDG_Icons-09.jpg",
    },
    {
      id: 10,
      title: "Reduced Inequalities",
      description: "Outreach initiatives and inclusive education pathways.",
      image: "https://sdgs.un.org/sites/default/files/goals/E_SDG_Icons-10.jpg",
    },
    {
      id: 11,
      title: "Sustainable Cities & Communities",
      description: "Helping cities adopt circular, resilient, and people-centered development blueprints.",
      image: "https://sdgs.un.org/sites/default/files/goals/E_SDG_Icons-11.jpg",
    },
    {
      id: 12,
      title: "Responsible Consumption & Production",
      description: "Circular economy and sustainable supply chain programmes.",
      image: "https://sdgs.un.org/sites/default/files/goals/E_SDG_Icons-12.jpg",
    },
    {
      id: 13,
      title: "Climate Action",
      description: "Corporate programmes for carbon neutrality.",
      image: "https://sdgs.un.org/sites/default/files/goals/E_SDG_Icons-13.jpg",
    },
    {
      id: 16,
      title: "Peace, Justice and Strong Institutions",
      description: "Governance, anti-corruption, and ESG compliance frameworks.",
      image: "https://sdgs.un.org/sites/default/files/goals/E_SDG_Icons-16.jpg",
    },
    {
      id: 17,
      title: "Partnerships for the Goals",
      description: "Global and regional collaborations for scalable, cross-sectoral impact.",
      image: "https://sdgs.un.org/sites/default/files/goals/E_SDG_Icons-17.jpg",
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="grid md:grid-cols-2 gap-0 items-stretch min-h-[400px] md:min-h-[600px]">
          {/* Left Column - Text and Button */}
          <div className="order-1 flex flex-col justify-center text-center md:text-left text-white px-4 sm:px-6 lg:px-8 md:pl-12 lg:pl-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Re-engineering Growth for a Sustainable and Resilient Future
            </h1>

            <p className="text-lg md:text-xl mb-8 text-balance opacity-90">
            Where economic transformation meets leadership, innovation, and sustainability
            </p>


          </div>

          {/* Right Column - Image (50% width, full height, no right margin) */}
          <div className="order-2 h-full">
            <div className="relative w-full h-full min-h-[300px]">
              <Image
                src="/about-hero-section.jpg"
                alt="Business Leadership"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section className="py-20" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Turning Expertise into ROI.
            </h2>
          </div>
          <div className="space-y-8">
            {/* First Row - Mission and Vision Cards */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Mission Card */}
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-foreground mb-4">Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We empower leaders and institutions to turn knowledge into meaningful action, combining globally accredited learning, disciplined governance, and sustainable design to build economies that prosper responsibly and endure with purpose.
                </p>
              </Card>

              {/* Vision Card */}
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-foreground mb-4">Vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To create a future where economies thrive in harmony with people and planet, where knowledge guides progress, prosperity is shared, and growth strengthens the wellbeing of all.
                </p>
              </Card>
            </div>

            {/* Second Row - Philosophy Card */}
            <Card className="p-8">
              <div className="space-y-4 leading-relaxed text-center">
                <p className="text-lg md:text-xl text-foreground">
                  A British-accredited executive education institution specializing in sustainability, circular economy, and human capital transformation, tailored for MENA's financial, healthcare, energy, and SME sectors. It bridges policy and practice, turning national visions into measurable, investment-ready outcomes.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">The Story Behind</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4 text-white leading-relaxed">
              <p>
              Everest Consulting was founded by seasoned professionals with over 20 years of accumulated experience in business transformation, economic re-engineering, Islamic investment structuring, and architecting development. Our founders also possess exceptional experience in building and developing advanced educational systems that keep pace with all economic changes and transformations, placing people at the forefront of development and economic transformation, and leading societies towards economic prosperity. Their expertise was honed through close collaboration with governments, multilateral institutions, and private sector leaders to elevate financial inclusion and sustainable growth into national priorities - work that has directly contributed to measurable GDP growth in four countries. We've delivered impact through sector-specific economic strategies (agriculture, tourism, pharmaceuticals, and education) that boosted exports in the Euro-Med region, developed and monitored Country Assistance Platforms (CAP) to accelerate trade, and implemented poverty reduction programmes for marginalised communities. Our digital financial transformation advisory has supported fintech firms worth over $1 billion, creating scalable solutions that bridge critical policy gaps. From crafting FDI-attractive policies to aligning key sectors with SDGs, we transform economic vision into tangible results through a unique blend of technical expertise and on-the-ground implementation experience.
              </p>
            </div>
            <div className="space-y-4 text-white leading-relaxed">
              <p>
              The business background also encompasses expertise in co-structuring 18 Shari’a-compliant asset-backed international real estate Collective Investment Schemes and Foreign Investments in the form of close-ended mutual funds, SPCs, trusts, structural schemes, and administrative portfolios. These schemes have been capitalised with USD 1.5 billion through private placement and leveraged with 55% LTV (approximately USD 900 million). The legal structures of the Collective Investment Schemes are tax-efficient, close-ended, and based on a Joint-Venturing model. The leverage involved (i) senior loans from financial institutions and (ii) secondary financing amounting to approximately USD 900 million. Despite the conventional nature of the senior loan providers, all loans are structured using Islamic tools including, but not limited to, Master Ijara (lease-to-optional ownership), Property Commodity Murabaha, and Mudaraba. Furthermore, the secondary financing is raised on a mezzanine funding (debt) basis and includes priority funds (subordinate to the senior obligations).
The structuring themes are not only devised to acquire properties but also to finance the VAS (Value-Added Services) and development protocols attached to properties using Istisna’a and Wakala Investment against a boca vacantia ownership in the properties’ utilities. This expertise extends to devising legal structures for placing
Islamic banking products, international commodity syndications, and asset-backed financing products, including Corporate Ijara Sukuk and Tier 1 Capital Mudaraba Sukuk.
              </p>
            </div>
          </div>
          <div className="mt-12">
            <p className="text-white leading-relaxed text-center max-w-4xl mx-auto">
            Everest School of Business and Economics, Born from Consulting. Built for Change.
Everest School of Business and Economics (ESBE) was born from a powerful question:
What if we could take the impact of 10+ years of strategic consulting with governments, global corporations, and NGOs—and turn it into a full-fledged educational institution for MENA's future leaders?
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Core Values Card */}
            <Card className="p-8">
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-foreground mb-4">Our Core Values</h2>
                <p className="text-muted-foreground">
                  The principles that guide everything we do.
                </p>
              </div>
              <div className="space-y-12">
                {/* First Row - 4 Icons */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {values.slice(0, 4).map((value, idx) => {
                    const Icon = value.icon
                    return (
                      <div key={idx} className="flex flex-col items-center text-center">
                        <div className="inline-flex items-center justify-center w-12 h-12 mb-4">
                          <Icon className="w-12 h-12" style={{ color: GREEN_ACCENT }} />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                      </div>
                    )
                  })}
                </div>

                {/* Second Row - 3 Icons (Centered) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {values.slice(4, 7).map((value, idx) => {
                    const Icon = value.icon
                    return (
                      <div key={idx + 4} className="flex flex-col items-center text-center">
                        <div className="inline-flex items-center justify-center w-12 h-12 mb-4">
                          <Icon className="w-12 h-12" style={{ color: GREEN_ACCENT }} />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </Card>

            {/* Our Philosophy Card */}
            <Card className="p-8">
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-foreground mb-4">Our Philosophy</h2>
              </div>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p className="text-xl font-bold italic">
                  "Education is the cornerstone of sustainable development. We merge academic rigor with Everest Consulting's real-world insights to deliver programmes that don't just teach—they transform."
                </p>
                
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold text-foreground mb-2">Focus Areas:</p>
                    <p>ESG integration, AI-driven governance, circular economy models, and SDGs-aligned growth.</p>
                  </div>
                  
                  <div>
                    <p className="font-semibold text-foreground mb-2">Ethical Promise:</p>
                    <p className="italic">"We measure success by societal impact, not just profit."</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Our Founders Subsection */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Founders</h2>
              <p className="text-white/80 max-w-2xl mx-auto">
                Visionary leaders who combined their expertise to create a transformative educational experience.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {founders.map((founder) => (
                <Card key={founder.id} className="p-6 hover:shadow-lg transition-shadow bg-white/10 border-white/20">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-white/20 to-white/10 flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl font-bold text-white">{founder.image}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-1 text-center">{founder.name}</h3>
                  <p className="text-sm text-white/90 font-medium mb-3 text-center">{founder.title}</p>
                  <p className="text-sm text-white/80 leading-relaxed text-center">{founder.bio}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <Button
              asChild
              variant="outline"
              className="bg-white/10 text-white border-white/40 hover:bg-white/20"
            >
              <Link href="/leadership">Know us more</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Everest Section */}
      <section className="py-20" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Why Everest School of Business & Economics</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
              Born from Everest Consulting’s 10+ years of advising governments and Fortune 50 firms across MENA. Rooted in regional realities, from addressing resource scarcity to enabling green energy transitions.
We don’t believe in education for education’s sake. We believe in education as economic transformation.
              </p>
              <p>
              We don’t just design curricula, we engineer systemic change with global credibility and regional trust.
              </p>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p className="font-semibold text-foreground mb-2">
              Trusted, Verified, Globally Respected
              </p>
              <p>
              Academic integrity, credibility, and impact define the ESBE standard.
ESBE is subjected to rigorous quality assurance, built on internationally recognised frameworks, and backed by deep relevant to the MENA context.  
              </p>
            </div>
          </div>

          {/* Accreditation & Membership Subsection */}
          <div className="mt-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Accreditation & Membership</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
              {[
                {
                  id: 1,
                  image: "/AACSB-Logo.jpg",
                  description: "Everest is a member of the AACSB Business Education Alliance. Membership in AACSB, and participation in the Business Education Alliance, does not imply accreditation. AACSB International is a global association of leaders in education and business dedicated to supporting and advancing quality business education worldwide. Through membership, accreditation, research, thought leadership, professional development, and advocacy, AACSB partners with over 1,900 organisations, from more than 100 countries globally.",
                  link: "https://www.aacsb.edu/members?searchTerm=everest"
                },
                {
                  id: 2,
                  image: "/ACTD-1.png",
                  description: "Everest Business Consulting Ltd. is a proud member of the Association for Talent Development (ACTD), reflecting our commitment to excellence, innovation, and continuous improvement in professional learning and development worldwide.",
                  link: "https://www.actd.us/everestbusinessconsulting/"
                },
                {
                  id: 3,
                  image: "/Artboard-1.png",
                  description: "Everest Business Consulting Ltd. is registered with the Information Commissioner's Office (ICO), the UK's independent authority for data protection. This registration reflects our commitment to transparency, accountability, and full compliance with UK GDPR—ensuring personal data is managed responsibly and securely.",
                  link: "https://ico.org.uk/ESDWebPages/Entry/ZB652155"
                },
                {
                  id: 4,
                  image: "/CPD-Member-Logo-colored.jpg",
                  description: "Everest Business Consulting Ltd. is a proud CPD Member, recognised for its commitment to maintaining the highest standards in professional education and development. This accreditation reflects our dedication to continuous improvement and to delivering training programmes that meet international benchmarks of quality and excellence—earning the trust of our clients, partners, and global peers.",
                  link: "https://cpduk.co.uk/providers/everest-business-consulting"
                },
                {
                  id: 5,
                  image: "/UKRLP-Logo.jpg",
                  description: "Everest Business Consulting Ltd. is proudly registered with the UK Register of Learning Providers (UKRLP)—a mark of trust and quality in the education and training sector. This recognition reflects our ongoing commitment to excellence, international standards, and the delivery of high-quality learning and consulting services.",
                  link: "https://www.ukrlp.co.uk/ukrlp/ukrlp_provider.page_pls_provDetails?x=&pn_p_id=10089732&pv_status=VERIFIED&pv_vis_code=L"
                }
              ].map((item) => (
                <Link key={item.id} href={item.link} target="_blank" rel="noopener noreferrer" className="block">
                  <Card className="p-6 text-center hover:shadow-lg transition-shadow h-full" style={{ backgroundColor: "#ffffff", borderColor: "#ffffff" }}>
                    <div className="relative w-full h-32 mb-4 flex items-center justify-center">
                      <Image
                        src={item.image}
                        alt={item.description}
                        width={120}
                        height={80}
                        className="object-contain"
                      />
                    </div>
                    <p className="text-sm text-foreground">{item.description}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SDGs Alignment Section */}
      <section className="py-20" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Alignment with the SDGs</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
            Just as the United Nations champions a future where development doesn't burden generations to come, ESBE believes in empowering today's leaders to be the driving force behind protecting the economics of the region.
            </p>
            <h2 className="text-1xl font-bold text-foreground mb-4">
            At ESBE, impact isn’t an afterthought it’s our mission.
            </h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
            Our programmes are directly aligned with the United Nations Sustainable Development Goals (SDGs) and are designed to fuel inclusive, sustainable growth across the region.
            </p>
          </div>

          <div className="grid gap-1 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {sdgCards.map((item) => (
              <div key={item.id} className="group [perspective:1000px]">
                <div className="relative w-full aspect-square transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  {/* Front Face */}
                  <div className="absolute inset-0 overflow-hidden rounded-xl shadow-lg [backface-visibility:hidden]">
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                  </div>

                  {/* Back Face */}
                  <div className="absolute inset-0 rounded-xl bg-white p-6 text-center shadow-lg [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col justify-center">
                    <h3 className="text-lg font-semibold text-foreground mb-3">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">Corporate Social Responsibility (CSR)</h3>
              <p className="text-muted-foreground leading-relaxed text-center">
              Our commitment to building a sustainable future through education and community engagement.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto text-center">
              <Card className="p-6">
                <h3 className="text-xl font-bold text-foreground">Regional Partnerships</h3>
                <p className="text-muted-foreground leading-relaxed text-center">
                Building strategic collaborations across MENA to enhance sustainability awareness and drive meaningful environmental action.
                </p>
              </Card>
              <Card className="p-6">
                <h3 className="text-xl font-bold text-foreground">Free ESG webinars</h3>
                <p className="text-muted-foreground leading-relaxed text-center">
                Offering accessible ESG awareness webinars for startups and underserved communities to democratize sustainability education.
                </p>
              </Card>
              <Card className="p-6">
                <h3 className="text-xl font-bold text-foreground">Green Development Initiatives</h3>
                <p className="text-muted-foreground leading-relaxed text-center">
                Strategic capacity building programs designed to accelerate green development and sustainable growth across key sectors.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statement Section */}
      <section className="py-16" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-2xl md:text-3xl font-semibold text-white leading-relaxed">
            We measure success not just in certificates, but in carbon savings, career elevation, policy shifts, and corporate reinvention.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ color: "#000000" }}>Ready to Start Your Journey?</h2>
          <p className="text-lg mb-8" style={{ color: "#000000" }}>
            Join thousands of professionals who have transformed their careers with Everest School of Business &
            Economics.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary" 
              asChild
              style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}
              className="hover:opacity-90"
            >
              <Link href="/courses">Browse Courses</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND, borderColor: PRIMARY_DARK_BLUE }}
              className="hover:opacity-90"
              asChild
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
