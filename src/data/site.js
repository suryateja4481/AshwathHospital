/* ==========================================================================
   Ashwath Hospital - single source of truth for editable content.

   TWO RULES THIS FILE FOLLOWS, PLEASE KEEP THEM:

   1. NO PRICES. Nothing anywhere on this site quotes a fee. Enquiries go to
      reception. Do not add a price field back in.
   2. NOTHING INVENTED. Every claim here is verifiable from the hospital's
      own signage, equipment or the consultants' credentials. Items marked
      // TODO are real values we simply do not have yet.
   ========================================================================== */

export const SITE = {
  name: "Ashwath Hospital",
  tagline: "MULTI SPECIALITY HOSPITAL",
  promise: "Healthier Tomorrow, Together",

  // The one canonical address of the site (https, no www, no trailing slash).
  // Structured data always uses this, whichever host the visitor arrived on.
  url: "https://ashwathhospital.com",

  // -- Contact -------------------------------------------------------------
  phone: "+91 77738 88365",
  phoneHref: "tel:+917773888365",
  emergencyPhone: "+91 77738 88365",
  emergencyHref: "tel:+917773888365",
  // WhatsApp number for appointment and contact requests: country code + number,
  // digits only (the format wa.me links need). Confirmed on WhatsApp by the hospital.
  whatsapp: "917773888365",
  email: "info@ashwathhospital.com", // TODO: real email
  hours: "Mon - Sun : 24 Hours",

  // -- Address -------------------------------------------------------------
  // Door no 46-13-14/1, opposite the west gate of Gandhi Park, Danavaipeta,
  // Rajahmundry. This is display text only - the maps use MAPS_PIN below.
  addressShort: "Danavaipeta, Rajahmundry",
  addressLines: [
    "Ashwath Hospital",
    "Door No. 46-13-14/1, Opposite West Gate of Gandhi Park",
    "Danavaipeta, Rajahmundry, Andhra Pradesh - 533103",
  ],
  postalCode: "533103",
  // The city's official name since 2015; "Rajahmundry" stays the everyday and
  // postal name. Both go into the structured data so either search matches.
  cityOfficialName: "Rajamahendravaram",

  social: {
    facebook: "#", // TODO
    instagram: "https://www.instagram.com/ashwath__hospital/",
    youtube: "#", // TODO
  },
};

// -- Map location ------------------------------------------------------------
// The FRONT ENTRANCE of the hospital, on the road facing Gandhi Park:
// 17°00'27.0"N 81°46'55.6"E. Every map on the site (the embedded map, "Open
// in Maps", "View on Google Maps", directions and the structured data Google
// reads) uses this one value.
//
// Keep it on the front road, not on the building: Google routes to the road
// nearest the pin, and the building centre (17°00'26.6"N 81°46'54.8"E) sent
// visitors round to the back lane on the west side. Keep the Google Business
// Profile pin at this same point so the website and Google always match.
//
// Do NOT go back to searching by the address text: Google cannot match
// "Door No 46-13-14/1 ..." and drops the pin on a guessed location.
export const MAPS_PIN = { lat: 17.0075, lng: 81.782111 };

const MAPS_QUERY = `${MAPS_PIN.lat},${MAPS_PIN.lng}`;

/** Opens the Maps app / site on the hospital's pin. */
SITE.mapsUrl = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;
/** Same pin, embedded in an <iframe>, zoomed to street level. */
SITE.mapsEmbedUrl = `https://www.google.com/maps?q=${MAPS_QUERY}&z=17&output=embed`;
/** Turn-by-turn directions from wherever the visitor is. */
SITE.directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`;

// -- Navigation ------------------------------------------------------------
// What appears in the header and the mobile drawer. Health Checks and the
// Patient Guide are deliberately not here - they stay reachable from the
// footer, which keeps the header short enough to read at a glance.
export const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Departments", to: "/departments" },
  { label: "Doctors", to: "/doctors" },
  { label: "Facilities", to: "/facilities" },
  { label: "Contact", to: "/contact" },
];

// Every route the app serves, including the ones not in the header. Used for
// page titles and to decide where the header may sit transparently, so it
// must list a page even when NAV does not.
//
// `title` and `description` are each page's search-result text (see seo.js).
// Keep every one unique, and only describe what the page actually shows.
// Descriptions are ~150-160 characters, titles under ~60. The home page's pair
// is also written into index.html, so change both together.
export const ROUTES = [
  {
    label: "Home",
    to: "/",
    title: "Ashwath Hospital | Multi Speciality Hospital in Rajahmundry",
    description:
      "Multi speciality hospital in Rajahmundry with 24-hour emergency care, laparoscopic surgery, paediatrics, NICU/PICU, obstetrics, gynaecology and orthopaedics.",
  },
  {
    label: "About",
    to: "/about",
    title: "About Ashwath Hospital | Rajamahendravaram (Rajahmundry)",
    description:
      "Ashwath Hospital, Danavaipeta, Rajamahendravaram: consultant-led care, laminar operation theatre, on-site diagnostics and treatment explained before you agree.",
  },
  {
    label: "Departments",
    to: "/departments",
    title: "Departments & Specialities | Ashwath Hospital, Rajahmundry",
    description:
      "General and laparoscopic surgery, paediatrics, paediatric surgery, obstetrics & gynaecology, orthopaedics and general medicine at Ashwath Hospital, Rajahmundry.",
  },
  {
    label: "Doctors",
    to: "/doctors",
    title: "Our Doctors | Ashwath Hospital, Rajahmundry",
    description:
      "Meet Dr. Vundavalli Sattibabu, general and laparoscopic surgeon, and Dr. Duggirala Madhavi, paediatrician and neonatologist, at Ashwath Hospital, Rajahmundry.",
  },
  {
    label: "Facilities",
    to: "/facilities",
    title: "Hospital Facilities | Ashwath Hospital, Rajahmundry",
    description:
      "Laminar operation theatre with post-op ICU, NICU and PICU, in-house laboratory, pharmacy, private rooms and general wards at Ashwath Hospital, Rajahmundry.",
  },
  {
    label: "Health Checks",
    to: "/health-packages",
    title: "Health Check-up Packages | Ashwath Hospital, Rajahmundry",
    description:
      "Health check-ups at Ashwath Hospital, Rajahmundry: full body, women's health, diabetes screen, child wellness and pre-surgical assessment. Call to book.",
  },
  {
    label: "Patient Guide",
    to: "/patient-guide",
    title: "Patient Guide: Visits & Admission | Ashwath Hospital",
    description:
      "Plan your visit to Ashwath Hospital, Rajahmundry: walk-in or booking, registration, lab reports, what to bring, admission, insurance and attendant FAQs.",
  },
  {
    label: "Contact",
    to: "/contact",
    title: "Contact & Directions | Ashwath Hospital, Rajahmundry",
    description:
      "Ashwath Hospital, opposite Gandhi Park west gate, Danavaipeta, Rajahmundry 533103. Call +91 77738 88365 for appointments, directions and 24-hour emergency care.",
  },
];

// -- Quick strip beneath the hero -----------------------------------------
export const QUICK_LINKS = [
  {
    icon: "siren",
    title: "Emergency",
    body: "Come straight to casualty",
    cta: "Call now",
    href: SITE.emergencyHref,
    alert: true,
  },
  {
    icon: "calendar",
    title: "Appointments",
    body: "Reception will call you back",
    cta: "Book a visit",
    action: "book",
  },
  {
    icon: "flask",
    title: "Laboratory",
    body: "Most reports the same day",
    cta: "Lab timings",
    to: "/patient-guide",
  },
  {
    icon: "pin",
    title: "Find us",
    body: "Directions and floor plan",
    cta: "Get directions",
    href: SITE.directionsUrl,
    external: true,
  },
];

// -- Departments -----------------------------------------------------------
// The six specialities the hospital runs. Names use the hospital's own
// spelling as it appears on their signage.
export const DEPARTMENTS = [
  {
    slug: "general-laproscopic-surgery",
    tint: "bg-sky-50 text-sky-600",
    wash: "from-sky-100",
    name: "General and Laproscopic Surgery",
    short: "General and Laproscopic Surgery",
    sub: "Key-hole and open surgery",
    icon: "surgery",
    blurb:
      "Advanced key-hole surgery carried out in the hospital's laminar-flow operation theatre, with a post-operative ICU on the same floor.",
    services: [
      "Laparoscopic gallbladder removal",
      "Hernia repair - open and laparoscopic",
      "Appendicectomy",
      "Piles, fissure and fistula procedures",
      "Thyroid and breast surgery",
      "Emergency and trauma surgery",
    ],
    image: "/img/OT_final-2.jpeg",
  },
  {
    slug: "paediatrics",
    tint: "bg-pink-50 text-pink-500",
    wash: "from-pink-100",
    name: "Paediatrics",
    short: "Paediatrics",
    sub: "Newborn and child care",
    icon: "child",
    blurb:
      "Complete newborn and child care backed by an in-house NICU and PICU, from the first minutes of life through the teenage years.",
    services: [
      "Newborn examination and care",
      "NICU for premature and sick newborns",
      "PICU for critically ill children",
      "Immunisation and growth monitoring",
      "Childhood infections and asthma care",
      "Nutrition and development guidance",
    ],
    image: "/img/nicu-wide.jpg",
  },
  {
    slug: "obstetrics-and-gynecology",
    tint: "bg-violet-50 text-violet-500",
    wash: "from-violet-100",
    name: "Obstetrics and Gynecology",
    short: "Obstetrics and Gynecology",
    sub: "Pregnancy and women's health",
    icon: "maternity",
    blurb:
      "Care through pregnancy, delivery and beyond - with the operation theatre and newborn team on standby around the clock.",
    services: [
      "Antenatal check-ups and scanning support",
      "Normal and caesarean delivery",
      "High-risk pregnancy management",
      "Gynaecological surgery",
      "Menstrual and menopausal care",
      "Family planning counselling",
    ],
    image: "/img/room-deluxe.jpg",
  },
  {
    slug: "orthopedics",
    tint: "bg-emerald-50 text-emerald-600",
    wash: "from-emerald-100",
    name: "Orthopedics",
    short: "Orthopedics",
    sub: "Bone, joint and trauma",
    icon: "bone",
    blurb:
      "Treatment for fractures, joint pain and sports injuries - from plaster and physiotherapy through to surgical fixation.",
    services: [
      "Fracture management and fixation",
      "Joint pain and arthritis treatment",
      "Sports and soft-tissue injuries",
      "Spine and back pain care",
      "Trauma and accident care",
      "Post-operative rehabilitation",
    ],
    image: "/img/ward-general.jpg",
  },
  {
    slug: "general-medicine",
    tint: "bg-blue-50 text-blue-600",
    wash: "from-blue-100",
    name: "General Medicine",
    short: "General Medicine",
    sub: "Everyday and long-term care",
    icon: "stethoscope",
    blurb:
      "The first stop for fever, infection and long-term conditions, supported by an in-house laboratory for same-day results.",
    services: [
      "Fever, infection and seasonal illness",
      "Diabetes and blood-pressure management",
      "Thyroid and lifestyle disorders",
      "Respiratory and gastric complaints",
      "Preventive health check-ups",
      "Follow-up and chronic care",
    ],
    image: "/img/lab-bench.jpg",
  },
  {
    slug: "paediatric-surgery",
    tint: "bg-orange-50 text-orange-500",
    wash: "from-orange-100",
    name: "Paediatric Surgery",
    short: "Paediatric Surgery",
    sub: "Surgery sized for children",
    icon: "baby",
    blurb:
      "Surgical care sized for children, with paediatric and anaesthesia teams working together before, during and after the procedure.",
    services: [
      "Hernia and hydrocele in children",
      "Undescended testis correction",
      "Circumcision and minor procedures",
      "Congenital condition correction",
      "Paediatric emergency surgery",
      "Post-operative paediatric care",
    ],
    image: "/img/nicu-warmer.jpg",
  },
];

// -- About -----------------------------------------------------------------
// The reference design showed "100+ Beds" and "50K+ Patients Treated". We do
// not have either figure, so slots two and three carry capabilities that are
// verifiable from the hospital's own signage and equipment. Send the real bed
// count and patients-treated number and they can be swapped straight in.
export const ABOUT_STATS = [
  {
    icon: "building",
    value: "4 Floors",
    label: "Integrated Care",
    tint: "bg-sky-50 text-sky-600",
  },
  {
    icon: "surgery",
    value: "Laminar OT",
    label: "Operation Theatre Complex",
    tint: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: "child",
    value: "NICU & PICU",
    label: "Newborn & Child Intensive Care",
    tint: "bg-violet-50 text-violet-500",
  },
  {
    icon: "clock",
    value: "24/7",
    label: "Emergency & Casualty",
    tint: "bg-orange-50 text-orange-500",
  },
];

export const ABOUT_FEATURES = [
  {
    icon: "doctors",
    title: "Consultant-led care",
    body: "Your treatment is planned and carried out by the specialist you meet, not handed on.",
  },
  {
    icon: "surgery",
    title: "Laminar operation theatre",
    body: "Filtered, directional airflow over the operating field to reduce the risk of infection.",
  },
  {
    icon: "flask",
    title: "Diagnostics on site",
    body: "Haematology, biochemistry and pathology in-house, so most reports come back the same day.",
  },
  {
    icon: "heart",
    title: "Explained before agreed",
    body: "What is wrong, what we propose and what it involves - discussed before anything begins.",
  },
];

// The "quick tour" pill on the About photograph. While `tourUrl` is null the
// pill links to the facilities gallery and shows a gallery icon instead of a
// play triangle - a play button that opens a page of photos would mislead.
export const TOUR = {
  tourUrl: null, // TODO: a real walkthrough video link enables the play button
  title: "See inside our hospital",
  sub: "Photographs from every floor",
};

// -- The laminar theatre, the hospital's headline capability ---------------
export const THEATRE = {
  title: "Advanced Laminar Operation Theatre",
  standfirst: "Higher safety. Better outcomes.",
  body: "Laminar air flow pushes a continuous, filtered curtain of air downward across the operating field, sweeping airborne particles away from the open site. Combined with strict infection-control routine and a post-operative ICU on the same floor, it is the single biggest contributor to a clean recovery after surgery.",
  points: [
    { title: "Laminar air flow", body: "Filtered, directional air over the operating field" },
    { title: "Strict infection control", body: "Scrub, sterilisation and single-use protocol" },
    { title: "Modern equipment", body: "Anaesthesia, monitoring and laparoscopic towers" },
    { title: "Post-operative ICU", body: "Recovery beds on the same floor as the theatre" },
  ],
  image: "/img/OT_final-1.jpeg",
  imageAlt: "The laminar-flow operation theatre at Ashwath Hospital",
};

// -- Doctors ---------------------------------------------------------------
// Credentials exactly as supplied by the hospital.
// `photo: null` renders a branded initials panel. Drop a portrait into
// public/img/ and set e.g. photo: "/img/dr-sattibabu.jpg" to swap it in.
export const DOCTORS = [
  {
    slug: "dr-vundavalli-sattibabu",
    name: "Dr. Vundavalli Sattibabu",
    initials: "VS",
    qualifications: "M.B.B.S, M.S (P.G.I.M.S ROHTAK)",
    speciality: "General and Advanced Laproscopic Surgeon",
    regNo: "115851",
    quote: "Committed to advanced surgical care with precision and compassion.",
    photo: "/img/dr-sattibabu.jpg",
    about:
      "Dr. Vundavalli Sattibabu leads general and laparoscopic surgery at Ashwath Hospital. Trained at P.G.I.M.S Rohtak, he favours key-hole surgery wherever it suits the patient - smaller incisions, less pain and a faster return home.",
    focus: [
      "Laparoscopic gallbladder, hernia and appendix surgery",
      "Gastrointestinal and abdominal surgery",
      "Piles, fissure, fistula and thyroid surgery",
      "Emergency and trauma surgical care",
    ],
    opd: "Monday - Saturday | Consultation by appointment",
    departments: ["general-laproscopic-surgery"],
  },
  {
    slug: "dr-duggirala-madhavi",
    name: "Dr. Duggirala Madhavi",
    initials: "DM",
    qualifications: "M.B.B.S, DNB PAEDIATRICS",
    speciality: "Paediatrician and Neonatologist",
    regNo: "115876",
    quote: "Dedicated to the health and bright future of every child.",
    photo: "/img/dr-madhavi.jpg",
    about:
      "Dr. Duggirala Madhavi heads paediatric and newborn services, including the hospital's NICU and PICU - from a newborn's first minutes through childhood illness, growth and immunisation, always with a clear explanation for parents.",
    focus: [
      "Newborn, premature and intensive care (NICU / PICU)",
      "Growth, development and nutrition monitoring",
      "Complete immunisation schedules",
      "Childhood infections, asthma and allergy care",
    ],
    opd: "Monday - Saturday | Consultation by appointment",
    departments: ["paediatrics"],
  },
];

// -- Health checks ---------------------------------------------------------
// DELIBERATELY NO PRICES. Enquiries go to reception.
export const HEALTH_CHECKS = [
  {
    name: "Full Body Health Check",
    blurb: "A broad screen of the things most worth catching early.",
    icon: "shieldClean",
    includes: [
      "Complete blood count",
      "Blood sugar and lipid profile",
      "Liver and kidney function",
      "Physician consultation and review",
    ],
  },
  {
    name: "Women's Health Check",
    blurb: "Screening built around the concerns women most often present with.",
    icon: "maternity",
    includes: [
      "Haemoglobin and thyroid profile",
      "Calcium and vitamin D",
      "Gynaecology consultation",
      "Health and lifestyle counselling",
    ],
  },
  {
    name: "Pre-Surgical Assessment",
    blurb: "The fitness checks required before an operation can be scheduled.",
    icon: "surgery",
    includes: [
      "Blood grouping and clotting profile",
      "ECG and chest evaluation",
      "Anaesthetic fitness review",
      "Consultation with your surgeon",
    ],
  },
  {
    name: "Diabetes Screen",
    blurb: "Early detection, and a clear plan if something needs managing.",
    icon: "heartPulse",
    includes: [
      "Fasting and post-meal blood sugar",
      "HbA1c",
      "Kidney function screen",
      "Diet and lifestyle guidance",
    ],
  },
  {
    name: "Child Wellness Check",
    blurb: "Growth, nutrition and immunisation reviewed together.",
    icon: "child",
    includes: [
      "Growth and development assessment",
      "Haemoglobin and deficiency screen",
      "Immunisation schedule review",
      "Paediatric consultation",
    ],
  },
];

// -- Facilities ------------------------------------------------------------
export const FACILITIES = [
  {
    title: "Laminar Operation Theatre",
    sub: "Filtered air flow, strict infection control",
    image: "/img/OT_final-2.jpeg",
    blurb:
      "A dedicated OT complex on the fourth floor with laminar air flow, strict infection-control protocol and a post-operative ICU alongside.",
    points: [
      "Laminar air flow technology",
      "Modern anaesthesia and monitoring",
      "Strict infection control",
      "Post-operative ICU on the same floor",
    ],
    feature: true,
  },
  {
    title: "NICU and PICU",
    sub: "Newborn and paediatric intensive care",
    image: "/img/nicu-wide.jpg",
    blurb:
      "Radiant warmers, phototherapy and monitored cots for premature and sick newborns, with a paediatric intensive care unit alongside.",
    points: [
      "Radiant warmers and monitored cots",
      "Phototherapy and oxygen support",
      "Round-the-clock nursing",
      "Paediatrician-led care",
    ],
    feature: true,
  },
  {
    title: "Diagnostic Laboratory",
    sub: "Haematology, biochemistry, pathology",
    image: "/img/lab-analyzer.jpg",
    blurb:
      "An in-house laboratory running haematology, biochemistry and routine pathology - most reports the same day.",
    points: [
      "Automated haematology analyser",
      "Biochemistry and pathology",
      "Same-day reporting",
      "Sample collection at the hospital",
    ],
  },
  {
    title: "Rooms and Wards",
    sub: "Private, special and general",
    image: "/img/room-private.jpg",
    blurb:
      "Private rooms, special rooms and a clean general ward - every bed with piped oxygen and a nurse call point.",
    points: [
      "Private and special rooms",
      "Air-conditioned inpatient rooms",
      "Piped oxygen at every bed",
      "Attendant seating and storage",
    ],
  },
  {
    title: "Pharmacy",
    sub: "In-house, ground floor",
    image: "/img/corridor.jpg", // TODO: photograph of the pharmacy
    blurb:
      "An in-house pharmacy on the ground floor, so prescriptions can be filled before you leave the building.",
    points: [
      "On site, ground floor",
      "Stocked for inpatient needs",
      "Surgical consumables",
      "Extended hours",
    ],
  },
  {
    title: "Emergency and Casualty",
    sub: "Staffed around the clock",
    image: "/img/waiting-area.jpg",
    blurb:
      "A casualty area staffed at all hours, with the operation theatre, laboratory and ICU ready to be mobilised at any time.",
    points: [
      "Doctor available around the clock",
      "Emergency surgical readiness",
      "On-call specialist support",
      "Immediate stabilisation",
    ],
  },
];

// -- Patient testimonials --------------------------------------------------
// The quote text below is still a placeholder - it reads as an empty slot on
// the page rather than as a review, which is deliberate. Please do not
// replace it with invented quotes: publishing fabricated patient
// testimonials misleads patients and breaches medical advertising norms.
// Swap in quotes you have written consent to publish, adjust `rating`, and
// set `name`, `role` and `initial` to match. Emptying the array removes the
// section from the page entirely.
export const TESTIMONIALS = [
  {
    quote: "Your patient's own words will appear here, published with their consent.",
    name: "Patient name",
    role: "Treatment received",
    initial: "A",
    rating: 5,
    placeholder: true,
  },
  {
    quote: "Your patient's own words will appear here, published with their consent.",
    name: "Patient name",
    role: "Treatment received",
    initial: "B",
    rating: 5,
    placeholder: true,
  },
  {
    quote: "Your patient's own words will appear here, published with their consent.",
    name: "Patient name",
    role: "Treatment received",
    initial: "C",
    rating: 5,
    placeholder: true,
  },
];

// -- Finding us ------------------------------------------------------------
export const LOCATION_FEATURES = [
  {
    icon: "pin",
    title: "Prime Location",
    body: "Well connected and easy to reach from all major areas.",
    tint: "bg-sky-50 text-sky-600",
  },
  {
    icon: "car",
    title: "Ample Parking",
    body: "Hassle-free parking for patients and visitors.",
    tint: "bg-emerald-50 text-emerald-500",
  },
  {
    icon: "wheelchair",
    title: "Accessible for All",
    body: "Wheelchair-friendly entry, lifts and clear signage.",
    tint: "bg-violet-50 text-violet-500",
  },
];

// Hours as they appeared in the approved design. PLEASE CONFIRM - patients
// turn up on the strength of these.
export const VISITING_HOURS = [
  {
    label: "OPD",
    lines: ["Mon - Sat : 9:00 AM - 8:00 PM", "Sunday : 9:00 AM - 1:00 PM"],
  },
  {
    label: "Emergency & Casualty",
    lines: ["24 x 7", "Always open for you."],
  },
];

// -- Infrastructure, floor by floor ---------------------------------------
// Floor numbers and contents are transcribed from the lift-lobby signage, so
// they match what a visitor actually reads in the building.
export const FLOOR_PLAN = [
  {
    id: "floor-1",
    label: "Floor 1",
    sub: "OPD, Reception, Lab, Pharmacy",
    heading: "OPD, Reception, Lab & Pharmacy",
    blurb:
      "Arranged for easy access and quick assistance, with registration, consulting rooms, the in-house laboratory and the pharmacy all in one place.",
    image: "/img/reception-wide.jpg",
    caption: "Reception & Waiting Area",
    features: [
      {
        icon: "team",
        tint: "bg-sky-50 text-sky-600",
        title: "Reception & Registration",
        sub: "Quick and easy check-in",
      },
      {
        icon: "stethoscope",
        tint: "bg-emerald-50 text-emerald-500",
        title: "Consulting Rooms",
        sub: "Comfortable and private cabins",
      },
      {
        icon: "flask",
        tint: "bg-violet-50 text-violet-500",
        title: "In-house Laboratory",
        sub: "Faster, same-day results",
      },
      {
        icon: "pill",
        tint: "bg-pink-50 text-pink-500",
        title: "Pharmacy",
        sub: "Essential medicines on site",
      },
    ],
  },
  {
    id: "floor-2",
    label: "Floor 2",
    sub: "NICU, PICU, Special Rooms",
    heading: "Neonatal & Paediatric Intensive Care",
    blurb:
      "Radiant warmers, phototherapy and monitored cots for premature and sick newborns, with paediatric intensive care and special rooms alongside.",
    image: "/img/nicu-wide.jpg",
    caption: "Neonatal Intensive Care",
    features: [
      {
        icon: "baby",
        tint: "bg-sky-50 text-sky-600",
        title: "Neonatal ICU",
        sub: "Radiant warmers and monitored cots",
      },
      {
        icon: "child",
        tint: "bg-emerald-50 text-emerald-500",
        title: "Paediatric ICU",
        sub: "For critically ill children",
      },
      {
        icon: "heartPulse",
        tint: "bg-violet-50 text-violet-500",
        title: "Continuous Monitoring",
        sub: "Oxygen and phototherapy support",
      },
      {
        icon: "bed",
        tint: "bg-pink-50 text-pink-500",
        title: "Special Rooms",
        sub: "Private and air-conditioned",
      },
    ],
  },
  {
    id: "floor-3",
    label: "Floor 3",
    sub: "General Ward, Special Rooms",
    heading: "General Ward & Special Rooms",
    blurb:
      "Clean, spacious inpatient bays and private rooms, each bed with piped oxygen and a nurse call point, and seating for an attendant.",
    image: "/img/ward-general.jpg",
    caption: "General Ward",
    features: [
      {
        icon: "bed",
        tint: "bg-sky-50 text-sky-600",
        title: "General Ward",
        sub: "Clean, spacious bays",
      },
      {
        icon: "building",
        tint: "bg-emerald-50 text-emerald-500",
        title: "Special Rooms",
        sub: "Private, with attendant seating",
      },
      {
        icon: "heartPulse",
        tint: "bg-violet-50 text-violet-500",
        title: "Piped Oxygen",
        sub: "At every bed",
      },
      {
        icon: "team",
        tint: "bg-pink-50 text-pink-500",
        title: "Nurse Call",
        sub: "Beside every bed",
      },
    ],
  },
  {
    id: "floor-4",
    label: "Floor 4",
    sub: "OT Complex, Post Op ICU",
    heading: "Operation Theatre Complex & Post-Op ICU",
    blurb:
      "A laminar-flow theatre with modern anaesthesia and monitoring, strict infection-control routine, and post-operative recovery beds on the same floor.",
    image: "/img/OT_final-1.jpeg",
    caption: "Operation Theatre",
    features: [
      {
        icon: "surgery",
        tint: "bg-sky-50 text-sky-600",
        title: "Laminar Air Flow",
        sub: "Filtered air over the field",
      },
      {
        icon: "tech",
        tint: "bg-emerald-50 text-emerald-500",
        title: "Modern Equipment",
        sub: "Anaesthesia and monitoring",
      },
      {
        icon: "shieldClean",
        tint: "bg-violet-50 text-violet-500",
        title: "Infection Control",
        sub: "Scrub and sterilisation protocol",
      },
      {
        icon: "heartPulse",
        tint: "bg-pink-50 text-pink-500",
        title: "Post-Operative ICU",
        sub: "Recovery on the same floor",
      },
    ],
  },
];

// The four highlight cards beneath the floor plan.
export const FACILITY_CARDS = [
  {
    icon: "stethoscope",
    title: "OPD & Consulting Rooms",
    sub: "Modern and comfortable spaces",
    image: "/img/consult-room.jpg",
  },
  {
    icon: "baby",
    title: "NICU & PICU",
    sub: "Advanced critical care facilities",
    image: "/img/nicu-2.jpg",
  },
  {
    icon: "bed",
    title: "General & Private Wards",
    sub: "Clean, spacious and comfortable",
    image: "/img/room-private.jpg",
  },
  {
    icon: "surgery",
    title: "Operation Theatre Complex",
    sub: "Laminar flow, fully equipped",
    image: "/img/OT_final-1.jpeg",
  },
];

// -- Floor directory (transcribed from the lift-lobby signage) -------------
export const FLOORS = [
  { no: 1, title: "OPD, Reception", sub: "Lab, Pharmacy" },
  { no: 2, title: "NICU, PICU", sub: "Special Rooms" },
  { no: 3, title: "General Ward", sub: "Special Rooms" },
  { no: 4, title: "OT Complex", sub: "Post Op ICU" },
];

// -- Footer link groups ----------------------------------------------------
export const FOOTER_LINKS = [
  {
    title: "Explore",
    links: [
      { label: "About", to: "/about" },
      { label: "Departments", to: "/departments" },
      { label: "Our Doctors", to: "/doctors" },
      { label: "Facilities", to: "/facilities" },
      { label: "Health Checks", to: "/health-packages" },
    ],
  },
  {
    title: "For Patients",
    links: [
      { label: "Book an appointment", action: "book" },
      { label: "Patient guide", to: "/patient-guide" },
      { label: "Laboratory reports", to: "/patient-guide" },
      { label: "Visiting hours", to: "/patient-guide" },
      { label: "Contact us", to: "/contact" },
    ],
  },
];
