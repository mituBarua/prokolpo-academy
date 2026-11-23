import Image from "next/image";
import HeroStack from "@/components/HeroStack";
import Faq from "@/components/Faq";
import EnrollForm from "@/components/EnrollForm";
import { BagIcon, ChatIcon, CubeIcon, HouseIcon, MailIcon, PhoneIcon, PinIcon, PlanIcon, SunIcon } from "@/components/icons";
import {
  ADDRESS,
  COURSE_FEE,
  EMAIL,
  FACEBOOK_URL,
  FAQS,
  MAP_URL,
  PHONE_DISPLAY,
  SITE_URL,
  WA_APPOINTMENT,
  WA_HELLO,
} from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${SITE_URL}/#academy`,
      name: "Prokolpo Academy",
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo.png`,
      image: `${SITE_URL}/images/photo_living_render.jpg`,
      description: "Interior design training institute in Chattogram, Bangladesh, run by Prokolpo Interior Design.",
      telephone: "+8801741876037",
      email: EMAIL,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Azad Bhaban, 9th floor, 79/A Jamal Khan Road",
        addressLocality: "Chattogram",
        postalCode: "4000",
        addressCountry: "BD",
      },
      geo: { "@type": "GeoCoordinates", latitude: 22.34457843244, longitude: 91.833967924085 },
      sameAs: [FACEBOOK_URL],
    },
    {
      "@type": "Course",
      name: "Interior Design & Business Course",
      description:
        "6-month interior design course in Chattogram covering AutoCAD, SketchUp, V-Ray, site visits, live projects and interior design business skills.",
      provider: { "@id": `${SITE_URL}/#academy` },
      offers: { "@type": "Offer", price: "30000", priceCurrency: "BDT", category: "Paid" },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "Onsite",
        location: ADDRESS,
        startDate: "2026-12",
        courseSchedule: { "@type": "Schedule", repeatFrequency: "P1W", byDay: ["Friday", "Saturday"], duration: "PT2H" },
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="header">
        <nav className="container nav" aria-label="Main">
          <a href="#top" className="nav-logo" aria-label="Prokolpo Academy home">
            <Image src="/images/logo.png" alt="Prokolpo Academy" width={60} height={60} priority />
          </a>
          <div className="nav-links">
            <a href="#course">Course</a>
            <a href="#workflow">How You Learn</a>
            <a href="#curriculum">Curriculum</a>
            <a href="#projects">Our Work</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="btn btn-primary" href="#contact">
            Enroll Now
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section id="top" className="container hero">
          <div className="hero-copy">
            <p className="eyebrow">Interior Design &amp; Business Course · Chattogram</p>
            <h1>
              From sketch
              <br />
              to <span>real space.</span>
            </h1>
            <p className="hero-lead">
              Learn interior design from a working studio — AutoCAD, SketchUp and V-Ray, real site visits and live client projects.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href="#contact">
                Enroll now
              </a>
              <a className="btn btn-ghost" href={WA_APPOINTMENT} target="_blank" rel="noopener">
                Book an appointment
              </a>
            </div>
            <p className="hero-meta">Next batch December 2026 · 6 months · {COURSE_FEE}</p>
          </div>
          <HeroStack />
        </section>

        {/* FACTS */}
        <section className="container" style={{ paddingBottom: 80 }} aria-label="Course facts">
          <div className="facts">
            <div className="fact">
              <strong>6 months</strong>
              <span>complete program</span>
            </div>
            <div className="fact">
              <strong>Fri &amp; Sat</strong>
              <span>2-hour weekend classes</span>
            </div>
            <div className="fact">
              <strong>3 software</strong>
              <span>AutoCAD · SketchUp · V-Ray</span>
            </div>
            <div className="fact">
              <strong>Offline</strong>
              <span>in Chattogram · online soon</span>
            </div>
          </div>
        </section>

        {/* COURSE */}
        <section id="course" className="container" style={{ paddingBottom: 100, display: "flex", flexDirection: "column", gap: 36 }}>
          <div className="section-head">
            <p className="eyebrow">Our course</p>
            <h2 className="h2">One focused program. Design skills and business skills, together.</h2>
          </div>
          <article className="course-card lift">
            <div className="course-img">
              <Image src="/images/photo_living_render.jpg" alt="Living room designed by Prokolpo Interior Design" fill sizes="(max-width: 900px) 100vw, 620px" />
              <span className="badge-dark">Next batch: December 2026</span>
            </div>
            <div className="course-body">
              <h3>Interior Design &amp; Business Course</h3>
              <p>From your first floor plan to presenting a photo-real design to a client — and the business know-how to turn it into paid work.</p>
              <div className="kv">
                <div>
                  <span>Duration</span>
                  <b>6 months</b>
                </div>
                <div>
                  <span>Schedule</span>
                  <b>Friday &amp; Saturday, 2 hrs</b>
                </div>
                <div>
                  <span>Class mode</span>
                  <b>Offline · Online coming soon</b>
                </div>
                <div>
                  <span>Location</span>
                  <b>Jamal Khan, Chattogram</b>
                </div>
              </div>
              <div className="rule" />
              <div className="price-row">
                <div className="price">
                  <span>Course fee</span>
                  <strong>{COURSE_FEE}</strong>
                </div>
                <a className="btn btn-primary" href="#contact">
                  Enroll now
                </a>
              </div>
            </div>
          </article>
        </section>

        {/* WORKFLOW */}
        <section id="workflow" className="dark">
          <div className="container" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            <div className="section-head-row">
              <div className="section-head" style={{ maxWidth: 680 }}>
                <p className="eyebrow light">From drawing to reality</p>
                <h2 className="h2 light">One room, three stages — exactly what you&apos;ll learn to do.</h2>
              </div>
              <p className="lead">
                We recreated a Prokolpo living room as a class exercise: plan it in AutoCAD, model it in SketchUp, then render it in V-Ray.
              </p>
            </div>
            <div className="steps">
              <figure className="step lift">
                <Image src="/images/render_autocad.png" alt="AutoCAD floor plan with walls, sofa, TV unit and dimensions" width={1200} height={900} />
                <figcaption>
                  <span className="k">Step 01 · AutoCAD</span>
                  <span className="t">Measured floor plan</span>
                  <span className="d">Walls, openings, furniture layout and dimensions — the technical base of every project.</span>
                </figcaption>
              </figure>
              <figure className="step lift">
                <Image src="/images/render_sketchup.png" alt="SketchUp 3D model with slat wall, shelf, sofa and coffee table" width={1200} height={900} />
                <figcaption>
                  <span className="k">Step 02 · SketchUp</span>
                  <span className="t">3D model</span>
                  <span className="d">The plan becomes a 3D space — joinery, feature walls and furniture you can walk around.</span>
                </figcaption>
              </figure>
              <figure className="step lift">
                <Image src="/images/photo_living_render.jpg" alt="Photo-realistic V-Ray render of the finished living room" width={1600} height={680} />
                <figcaption>
                  <span className="k">Step 03 · V-Ray</span>
                  <span className="t">Photo-real render</span>
                  <span className="d">Materials, lighting and camera — the image that wins the client&apos;s approval.</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* CURRICULUM */}
        <section id="curriculum" className="container sec">
          <div className="section-head">
            <p className="eyebrow">Curriculum</p>
            <h2 className="h2">What the course covers</h2>
          </div>
          <div className="grid-cards">
            {[
              { icon: <PlanIcon />, t: "AutoCAD drafting", d: "Floor plans, elevations, furniture layouts and dimensioned drawings." },
              { icon: <CubeIcon />, t: "SketchUp 3D modelling", d: "Rooms, furniture, joinery and feature walls built in 3D." },
              { icon: <SunIcon />, t: "V-Ray rendering", d: "Materials, lighting and cameras for photo-realistic presentation images." },
              { icon: <PinIcon />, t: "Site visits", d: "See measuring, materials and installation on real Prokolpo job sites." },
              { icon: <HouseIcon />, t: "Live project work", d: "The chance to work on real client projects with the Prokolpo team." },
            ].map((m) => (
              <div key={m.t} className="mod lift">
                <div className="ic">{m.icon}</div>
                <div>
                  <h3>{m.t}</h3>
                  <p>{m.d}</p>
                </div>
              </div>
            ))}
            <div className="mod dark-card lift">
              <div className="ic">
                <BagIcon />
              </div>
              <div>
                <h3>Interior design business</h3>
                <p>How to win clients, present your designs and start your own interior design practice.</p>
              </div>
            </div>
          </div>
        </section>

        {/* JOURNEY */}
        <section className="blush" aria-labelledby="journey-h">
          <div className="container" style={{ display: "flex", flexDirection: "column", gap: 44 }}>
            <div className="section-head">
              <p className="eyebrow">Your journey</p>
              <h2 className="h2" id="journey-h">
                From first class to first client
              </h2>
            </div>
            <ol className="journey" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {[
                ["Book an appointment", "Visit us and see the course."],
                ["Admission", "Reserve your seat in the batch."],
                ["Software training", "AutoCAD, SketchUp, V-Ray."],
                ["Site visits", "Learn on real job sites."],
                ["Live projects", "Work on real client designs."],
              ].map(([t, d], i) => (
                <li key={t} className="jstep">
                  <span className="n">0{i + 1}</span>
                  <span className="t">{t}</span>
                  <span className="d">{d}</span>
                </li>
              ))}
              <li className="jstep dark-card">
                <span className="n">06</span>
                <span className="t">Portfolio &amp; career</span>
                <span className="d">Get hired or start your own practice.</span>
              </li>
            </ol>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="container sec">
          <div className="section-head-row">
            <div className="section-head" style={{ maxWidth: 680 }}>
              <p className="eyebrow">Learn from a working studio</p>
              <h2 className="h2">Real work by Prokolpo Interior Design</h2>
            </div>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener" style={{ fontWeight: 600, fontSize: 15 }}>
              See more on Facebook →
            </a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div className="gallery-lg">
              {[
                ["/images/site_tree_living.jpg", "Completed living room in Chattogram by Prokolpo with carved tree relief wall, L-shaped sofa and layered false ceiling", "Tree-relief living room"],
                ["/images/site_heritage_lounge.jpg", "Completed family lounge by Prokolpo with terracotta portrait mural, Bengali lettering TV wall and display cabinet", "Heritage art lounge"],
              ].map(([src, alt, name]) => (
                <figure key={src} className="shot lift">
                  <div className="img" style={{ aspectRatio: "3 / 2" }}>
                    <Image src={src} alt={alt} fill sizes="(max-width: 1100px) 100vw, 600px" />
                  </div>
                  <figcaption>
                    <b>{name}</b>
                    <span>Completed site</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="gallery-sm">
              {[
                ["/images/photo_living_render.jpg", "Living room with lit wood shelving and lotus relief wall", "Lotus living room", "3D render", "30% 50%"],
                ["/images/photo_mural_render.jpg", "Living room with backlit mountain mural and floating TV unit", "Mountain mural lounge", "3D render", "50% 50%"],
                ["/images/photo_site_room.jpg", "Completed room with plant display shelf and built-in seating", "Plant shelf family room", "Completed site", "50% 50%"],
              ].map(([src, alt, name, kind, pos]) => (
                <figure key={name} className="shot lift">
                  <div className="img" style={{ aspectRatio: "6 / 5" }}>
                    <Image src={src} alt={alt} fill sizes="(max-width: 1100px) 100vw, 400px" style={{ objectPosition: pos }} />
                  </div>
                  <figcaption>
                    <b>{name}</b>
                    <span>{kind}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="faq">
          <div className="faq-head">
            <p className="eyebrow">FAQ</p>
            <h2 className="h2">Common questions</h2>
          </div>
          <Faq />
        </section>

        {/* CONTACT */}
        <section id="contact" className="dark">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="eyebrow light">Enroll now</p>
              <h2 className="h2 light">Start your interior design career this December.</h2>
              <p>
                Leave your details and we&apos;ll call you with admission steps, or to book an appointment at our Jamal Khan office. Interested in the online
                batch? Tell us and we&apos;ll notify you first.
              </p>
              <address className="contact-list" style={{ fontStyle: "normal" }}>
                <div>
                  <PhoneIcon />
                  <a href={WA_HELLO} target="_blank" rel="noopener">
                    {PHONE_DISPLAY} (WhatsApp)
                  </a>
                </div>
                <div>
                  <MailIcon />
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </div>
                <div>
                  <PinIcon color="#F3B4D0" size={22} />
                  <a href={MAP_URL} target="_blank" rel="noopener">
                    {ADDRESS}
                  </a>
                </div>
              </address>
            </div>
            <EnrollForm />
          </div>
        </section>
      </main>

      <a className="fab" href={WA_HELLO} target="_blank" rel="noopener" aria-label="Chat with Prokolpo Academy on WhatsApp">
        <ChatIcon />
        WhatsApp us
      </a>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-col">
            <Image className="footer-logo" src="/images/logo.png" alt="Prokolpo Academy logo" width={72} height={72} />
            <p>
              Prokolpo Academy — interior design course in Chattogram by Prokolpo Interior Design. AutoCAD, SketchUp and V-Ray training with site visits
              and live projects.
            </p>
          </div>
          <div className="footer-col">
            <span className="h">Explore</span>
            <a href="#course">Course</a>
            <a href="#workflow">How you learn</a>
            <a href="#projects">Our work</a>
            <a href="#faq">FAQ</a>
          </div>
          <div className="footer-col">
            <span className="h">Contact</span>
            <a href={WA_HELLO} target="_blank" rel="noopener">
              {PHONE_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={MAP_URL} target="_blank" rel="noopener">
              {ADDRESS}
            </a>
          </div>
          <div className="footer-col">
            <span className="h">Follow</span>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener">
              Prokolpo on Facebook
            </a>
          </div>
        </div>
        <div className="container footer-bottom">© {new Date().getFullYear()} Prokolpo Academy. All rights reserved.</div>
      </footer>
    </>
  );
}
