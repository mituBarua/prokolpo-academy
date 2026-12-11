export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://academy.prokolpo-designs.com").replace(/\/$/, "");

export const PHONE_DISPLAY = "01741876037";
export const PHONE_INTL = "8801741876037";
export const EMAIL = "prokolpo.designs@gmail.com";
export const ADDRESS = "Azad Bhaban, 9th floor, 79/A Jamal Khan Road, Chattogram 4000";
export const MAP_URL = "https://www.bing.com/maps/default.aspx?v=2&where1=22.34457843244%2C%2091.833967924085";
export const FACEBOOK_URL = "https://facebook.com/Prokolpo.Designs";

export const COURSE_FEE = "৳30,000";

export function waLink(text: string) {
  return `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(text)}`;
}

export const WA_HELLO = waLink("Hello Prokolpo Academy! I want to know about the Interior Design & Business Course.");
export const WA_APPOINTMENT = waLink(
  "Hello Prokolpo Academy! I would like to book an appointment to visit and learn about the Interior Design & Business Course."
);

export const FAQS: { q: string; a: string }[] = [
  {
    q: "Where is Prokolpo Academy located?",
    a: "Azad Bhaban, 9th floor, 79/A Jamal Khan Road, Chattogram 4000, Bangladesh. Message or call 01741876037 on WhatsApp to book an appointment before you visit.",
  },
  {
    q: "Is the course online or offline?",
    a: "Classes are currently offline at our Jamal Khan Road campus in Chattogram. An online batch is coming soon — send us a WhatsApp message and we will notify you when admission opens.",
  },
  {
    q: "When does the next batch start, and when are classes?",
    a: "The next batch starts in December 2026. Classes run every Friday and Saturday, 2 hours per class, for 6 months.",
  },
  { q: "How much is the course fee?", a: "The full 6-month Interior Design & Business Course costs ৳30,000." },
  {
    q: "Which software will I learn?",
    a: "AutoCAD for 2D plans and drawings, SketchUp for 3D modelling, and V-Ray for photo-realistic rendering — the same workflow professional interior designers use.",
  },
  {
    q: "Will I work on real projects?",
    a: "Yes. The course includes visits to real Prokolpo job sites, and students get the chance to work on live client projects with the Prokolpo Interior Design team.",
  },
  {
    q: "How do I enroll?",
    a: "Fill in the form on this page or message 01741876037 on WhatsApp. We will share the admission steps and help you reserve your seat.",
  },
];
