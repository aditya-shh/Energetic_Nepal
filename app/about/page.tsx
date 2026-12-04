import { CheckCircle, Target, Eye, Heart } from "lucide-react"
import AboutPhotoBox from "@/components/about-photo-box"

export default function About() {
  return (
    <div className="w-full">
      <section className="py-20 bg-gradient-to-br from-red-600/10 via-background to-blue-600/10 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2240%22 height=%2240%22 viewBox=%220 0 40 40%22%3E%3Cg stroke=%22%23dc2626%22 stroke-width=%221%22 opacity=%220.5%22%3E%3Cline x1=%220%22 y1=%2239%22 x2=%2239%22 y2=%220%22/%3E%3C/g%3E%3C/svg%3E')",
          }}
        ></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
                About Energetic Nepal
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
                Established in 2015, Energetic Nepal Pvt. Ltd. is an ISO 9001:2015 Certified Nepal-based engineering and
                contracting company specializing in electrical power infrastructure, with a strong focus on
                substations, transmission and distribution systems, and associated electrical works.
              </p>
            </div>
            <div>
              <AboutPhotoBox />
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
                Our Story
              </h2>
              <p className="text-lg text-muted-foreground mb-4 text-justify">
                With more than a decade of experience in Nepal&apos;s power sector, Energetic Nepal provides integrated
                solutions covering design, engineering, supply, installation, testing, commissioning, rehabilitation,
                and maintenance of electrical infrastructure.
              </p>
              <p className="text-lg text-muted-foreground mb-4 text-justify">
                The company has developed extensive capabilities in projects involving 33/11 kV substations,
                high-voltage equipment, protection and control systems, switchgear, transformers, transmission and
                distribution infrastructure, and associated civil and electromechanical works.
              </p>
              <p className="text-lg text-muted-foreground mb-6 text-justify">
                Energetic Nepal has significant experience working with Nepal Electricity Authority (NEA) and other
                public-sector organizations, executing projects in accordance with contractual requirements, applicable
                technical standards, and stringent quality and safety practices.
              </p>
              <div className="space-y-3">
                {[
                  "ISO 9001:2015 Certified",
                  "33/11 kV Substations & High-Voltage Systems",
                  "NEA & Public-Sector Project Experience",
                  "Quality, Safety & Reliability Focused",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-red-600/20 via-blue-600/20 to-amber-600/20 rounded-lg p-8 border-2 border-red-600/30">
              <div className="space-y-6">
                <div>
                  <div className="text-4xl font-bold text-red-600 mb-2">180+</div>
                  <p className="text-muted-foreground">Employees</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">15+</div>
                  <p className="text-muted-foreground">Years of Experience</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-amber-600 mb-2">100+</div>
                  <p className="text-muted-foreground">Completed Projects</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Commitment */}
      <section className="py-20 bg-gradient-to-br from-red-600/5 to-blue-600/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
            Our Foundation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-background p-8 rounded-lg border-2 border-red-600/30 hover:border-red-600 transition-colors">
              <Target className="w-12 h-12 text-red-600 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground text-justify">
                To deliver high-quality electrical infrastructure projects through engineering excellence, dependable
                execution, modern technology, and a continuous commitment to safety, quality, and customer satisfaction.
              </p>
            </div>
            <div className="bg-background p-8 rounded-lg border-2 border-blue-600/30 hover:border-blue-600 transition-colors">
              <Eye className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground text-justify">
                To be a trusted and leading engineering partner in Nepal&apos;s power infrastructure sector, contributing
                to the development of a reliable, efficient, and sustainable electricity network.
              </p>
            </div>
            <div className="bg-background p-8 rounded-lg border-2 border-amber-600/30 hover:border-amber-600 transition-colors">
              <Heart className="w-12 h-12 text-amber-600 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Our Commitment</h3>
              <p className="text-muted-foreground text-justify mb-3">
                As an ISO 9001:2015 Certified company, Energetic Nepal is committed to maintaining high standards of
                quality management, engineering excellence, safety, reliability, and customer satisfaction throughout
                every stage of project execution.
              </p>
              <p className="text-muted-foreground text-justify">
                We work closely with our clients, consultants, manufacturers, and technology partners to deliver projects
                from concept and engineering through procurement, construction, testing, and final commissioning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
            Our Expertise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              "Design, Supply, Installation, Testing & Commissioning of Substations",
              "Upgradation & Rehabilitation of Existing Substations",
              "Transmission & Distribution Infrastructure",
              "Power Transformers and Distribution Transformers",
              "High-Voltage & Medium-Voltage Switchgear Systems",
              "Control, Relay & Protection Systems",
              "Substation Automation and Associated Electrical Systems",
              "Supply and Installation of Electrical Equipment",
              "Testing, Commissioning & Maintenance Services",
              "Associated Civil & Electromechanical Works",
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-4 rounded-lg hover:bg-gradient-to-r hover:from-red-600/10 hover:to-blue-600/10 transition-colors"
              >
                <CheckCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <span className="text-lg">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Powering Infrastructure. Building the Future.
          </h2>
          <p className="text-lg opacity-95 leading-relaxed">
            Since 2015, Energetic Nepal Pvt. Ltd. has continued to strengthen its engineering capabilities, technical
            expertise, and project execution experience to support Nepal&apos;s expanding power system and contribute to
            the country&apos;s long-term energy infrastructure development.
          </p>
        </div>
      </section>
    </div>
  )
}
