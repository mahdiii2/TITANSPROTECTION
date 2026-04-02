export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];

export function normalizeLocale(value: string | undefined): Locale {
  return value === "en" ? "en" : "fr";
}

export function hrefWithLocale(locale: Locale, href: string) {
  if (href.startsWith("#")) return `/${locale}${href}`;
  if (href.startsWith("/")) return `/${locale}${href}`;
  return `/${locale}/${href}`;
}

export function getCopy(locale: Locale) {
  const isFR = locale === "fr";
  return {
    locale,
    ui: {
      brandTagline: isFR ? "Sécurité privée & gardiennage" : "Private security & guarding",
    },
    // Header/Footer navigation (focused set per brief)
    nav: [
      { href: "#who", label: isFR ? "À propos" : "About" },
      { href: "#why", label: isFR ? "Pourquoi Titans" : "Why Titans" },
      { href: "#industries", label: isFR ? "Secteurs" : "Industries" },
      { href: "#testimonials", label: isFR ? "Clients" : "Clients" },
      // Contact is accessible via the primary CTA and footer anchor
    ],
    cta: {
      primary: isFR ? "Contact" : "Contact",
    },
    footer: {
      linksTitle: isFR ? "Liens" : "Links",
      servicesTitle: isFR ? "Nos services" : "Services",
      contactTitle: isFR ? "Contact" : "Contact",
      aboutText: isFR
        ? "Entreprise congolaise spécialisée dans la sécurité privée et le gardiennage. Une approche professionnelle, disciplinée et structurée pour des clients institutionnels, entreprises et particuliers."
        : "A Congolese company specialised in private security and guarding. A professional, disciplined, and structured approach for institutions, companies, and private clients.",
      customerServiceLabel: isFR ? "service client" : "customer service",
      commercialServiceLabel: isFR ? "service commercial" : "commercial service",
      contactCardTitle: isFR ? "Contactez-nous" : "Contact us",
      contactCardText: isFR
        ? "Décrivez votre site, votre localisation et vos besoins.\nNous vous répondons rapidement avec une approche structurée."
        : "Describe your site, location, and needs. We respond quickly with a structured approach.",
      contactButton: isFR ? "Demander un devis" : "Request a quote",
      emailButton: isFR ? "Envoyer un email" : "Send email",
      emailSubject: isFR ? "Demande — TITANS PROTECTION" : "Enquiry — TITANS PROTECTION",
      rights: isFR ? "Tous droits réservés." : "All rights reserved.",
      motto: isFR ? "Discipline • Intégrité • Réactivité" : "Discipline • Integrity • Responsiveness",
      serviceCategories: ["Protection", "Gardiennage", "Télésurveillance", "Autres services"],
      quickLinks: [
        { href: "#who", label: isFR ? "À propos" : "About" },
        { href: "#why", label: isFR ? "Pourquoi Titans" : "Why Titans" },
        { href: "#industries", label: isFR ? "Secteurs" : "Industries" },
        { href: "#testimonials", label: isFR ? "Clients" : "Clients" },
        { href: "#contact", label: isFR ? "Contact" : "Contact" },
      ],
    },
    home: {
      hero: {
        eyebrow: "TITANS PROTECTION",
        headlineA: isFR
          ? "Protection, discipline et contrôle opérationnel"
          : "Protection, discipline, and operational control",
        headlineB: isFR ? "pour les environnements critiques." : "for critical environments.",
        body: isFR
          ? "Nous assurons la sécurité privée et le gardiennage en RDC avec des opérations terrain professionnelles, des procédures claires et un standard corporate."
          : "We deliver private security and guarding across the DRC with professional field operations, clear procedures, and a corporate standard.",
        primary: isFR ? "Voir les services" : "Explore Services",
        secondary: isFR ? "À propos" : "Who we are",
        trust: isFR
          ? "Ambassades • hôtels • banques • bureaux • compounds • entrepôts • institutions"
          : "Embassies • hotels • banks • offices • compounds • warehouses • institutions",
      },
      who: {
        kicker: isFR ? "À propos" : "Who we are",
        title: isFR
          ? "Une entreprise de sécurité privée disciplinée en RDC."
          : "A disciplined private security company in the DRC.",
        desc: isFR
          ? "TITANS PROTECTION S.A.R.L est une entreprise congolaise spécialisée dans la sécurité privée et le gardiennage."
          : "TITANS PROTECTION S.A.R.L is a Congolese company specialised in private security and guarding.",
        primary: isFR ? "Voir les services" : "Explore services",
        secondary: isFR ? "Pourquoi nous" : "Why choose us",
        missionK: isFR ? "Mission" : "Mission",
        valuesK: isFR ? "Valeurs" : "Values",
        discipline: isFR ? "Discipline" : "Discipline",
        integrity: isFR ? "Intégrité" : "Integrity",
        readiness: isFR ? "Réactivité" : "Readiness",
      },
      whoData: {
        mission: isFR
          ? "Puisque vous avez des besoins très différents en matière de sécurité et de sûreté, notre mission est de vous apporter des solutions intégrales adaptées à votre situation géographique, économique et sociale."
          : "Because security needs vary significantly, our mission is to deliver integrated solutions adapted to your geographical, economic, and social context.",
        values: isFR
          ? [
              "Culture d’organisation",
              "Responsabilité",
              "Discipline",
              "Intégrité",
              "Sécurité",
              "Excellence de service",
              "Confidentialité",
            ]
          : [
              "Culture of organization",
              "Responsibility",
              "Discipline",
              "Integrity",
              "Security",
              "Excellence in service",
              "Confidentiality",
            ],
      },
      services: {
        primary: isFR ? "Secteurs desservis" : "Industries served",
        kicker: isFR ? "Nos services" : "Our services",
        title: isFR
          ? "Des services de sécurité conçus pour des environnements sensibles."
          : "Security services designed for sensitive environments.",
        desc: isFR
          ? "TITANS PROTECTION propose une offre structurée autour de la protection, du gardiennage, de la télésurveillance et des interventions spécialisées pour entreprises, institutions, sites sensibles et particuliers."
          : "TITANS PROTECTION delivers a structured offer across protection, guarding, remote monitoring, and specialized interventions for companies, institutions, sensitive sites, and private clients—along with the installation of CCTV, alarm systems, and access control solutions.",
        bullets: isFR
          ? [
              "Protection des personnes, sites et convois",
              "Gardiennage et sécurité rapprochée",
              "Télésurveillance, alarmes et monitoring",
              "Intervention, escorte et consultance",
            ]
          : [
              "Protection for people, sites, and convoys",
              "Guarding and close protection",
              "CCTV & alarm installation and remote supervision",
              "Access control, intervention, escort, and security consulting",
            ],
        blocks: isFR
          ? [
              {
                title: "Protection",
                body:
                  "Protection des VIP, des sites commerciaux, miniers et industriels, des banques, des résidences, magasins, usines et entrepôts, ainsi que des convois commerciaux, transports de fonds, conférences, festivals, deuils, expositions, ambassades et sites diplomatiques.",
              },
              {
                title: "Gardiennage",
                body:
                  "Garde du corps, sécurité à l’accueil et à la réception, contrôle d’accès, dépistage et sécurité rapprochée pour les familles et les sites sensibles.",
              },
              {
                title: "Télésurveillance",
                body:
                  "Caméras de surveillance, systèmes d’alarme, alarmes intelligentes, monitoring, caméras équipées d’IA, détection intrusion et incendie.",
              },
              {
                title: "Autres services",
                body:
                  "Intervention après alarme, escorte, consultance en sécurité, détecteurs de métaux, et solutions d’intervention ou d’évacuation avec véhicule blindé.",
              },
            ]
          : [
              {
                title: "Protection",
                body:
                  "VIP protection; protection of commercial, mining, and industrial sites; banks; residences, shops, plants and warehouses; as well as commercial convoys, cash-in-transit support, conferences, festivals, exhibitions, embassies, and diplomatic sites.",
              },
              {
                title: "Guarding",
                body:
                  "Bodyguard services, front-desk security, access control (installation and operation), screening, and close protection for families and sensitive sites.",
              },
              {
                title: "Remote monitoring",
                body:
                  "CCTV and alarm system installation, smart alarms, monitoring, AI-enabled cameras, intrusion and fire detection for complete site supervision.",
              },
              {
                title: "Other services",
                body:
                  "Post-alarm intervention, escort, security consulting, industrial protection, metal detectors, and intervention/evacuation solutions including armored vehicle support.",
              },
            ],
      },
      servicesVisual: {
        alt: isFR
          ? "Visuel opérationnel — TITANS PROTECTION"
          : "Operational visual — TITANS PROTECTION",
      },
      imageBreaks: {
        a1: isFR ? "Visuel opérationnel — équipe TITANS" : "Operational visual — TITANS team",
        a2: isFR ? "Visuel opérationnel — formation et discipline" : "Operational visual — training and discipline",
        a3: isFR ? "Visuel opérationnel — équipe et véhicule" : "Operational visual — team and vehicle",
        a4: isFR ? "Visuel opérationnel — centre de supervision" : "Operational visual — monitoring center",
      },
      why: {
        kicker: isFR ? "Pourquoi TITANS" : "Why TITANS",
        title: isFR
          ? "L’autorité vient des procédures, de la supervision et de la responsabilité."
          : "Authority comes from procedure, supervision, and accountability.",
        desc: isFR
          ? "Personnel discipliné, post orders, reporting fiable, et escalade claire pour opérer avec confiance."
          : "Disciplined personnel, post orders, reliable reporting, and clear escalation to operate with confidence.",
        benefitsK: isFR ? "Avantages" : "Benefits",
      },
      industries: {
        kicker: isFR ? "Secteurs" : "Industries",
        title: isFR ? "Secteurs institutionnels couverts." : "Institutional sectors we support.",
        items: isFR
          ? [
              "Ambassades & sites diplomatiques",
              "Hôtels & hospitalité",
              "Banques & institutions financières",
              "Bureaux & sites corporate",
              "Compounds résidentiels",
              "Entrepôts & logistique",
              "Chantiers de construction",
              "ONGs & institutions",
            ]
          : [
              "Embassies & diplomatic sites",
              "Hotels & hospitality",
              "Banks & financial institutions",
              "Corporate offices",
              "Residential compounds",
              "Warehouses & logistics",
              "Construction sites",
              "NGOs & institutions",
            ],
      },
      projects: {
        title: isFR ? "Des missions présentées avec clarté." : "Security assignments presented with clarity.",
        desc: isFR
          ? "Format premium : défi, approche, résultat."
          : "A premium case-study format: challenge, approach, result.",
        challenge: isFR ? "Défi" : "Challenge",
        approach: isFR ? "Approche" : "Approach",
        result: isFR ? "Résultat" : "Result",
        items: isFR
          ? [
              {
                title: "Programme de protection de compound",
                sector: "Compound résidentiel",
                c: "Renforcer la discipline périmétrique et la couverture de nuit.",
                s: "Optimisation des postes, procédures d’accès et cadence de reporting.",
                r: "Responsabilité claire et posture de protection visible sur le site.",
              },
              {
                title: "Standardisation du contrôle d’accès",
                sector: "Bureaux",
                c: "Améliorer le flux visiteurs et le filtrage sans perturber l’activité.",
                s: "Protocoles d’enregistrement, matrice d’escalade et supervision terrain.",
                r: "Contrôles cohérents, professionnalisme renforcé, incidents mieux tracés.",
              },
            ]
          : [
              {
                title: "Compound protection program",
                sector: "Residential compound",
                c: "Increase perimeter discipline and strengthen night coverage.",
                s: "Post optimization, access control procedures, and reporting cadence.",
                r: "Clear accountability and visible protective posture across the site.",
              },
              {
                title: "Corporate access control standardization",
                sector: "Offices",
                c: "Improve visitor flow and gate screening without disrupting operations.",
                s: "Defined check-in protocols, escalation matrix, and supervisor oversight.",
                r: "Consistent checks, stronger professionalism, clearer incident reporting.",
              },
            ],
      },
      addedValue: {
        kicker: isFR ? "Valeur ajoutée" : "Added value",
        play: isFR ? "Play store" : "Play store",
        apple: isFR ? "Apple store" : "Apple store",
        title: isFR ? "NOTRE VALEUR AJOUTÉE (IPAD)" : "OUR ADDED VALUE (IPAD)",
        desc: isFR
          ? "Grâce à ce service en ligne, TITANS PROTECTION a créé une application connectée aux iPads des agents sur le terrain. Grâce à ce système, vous pouvez facilement :"
          : "TITANS PROTECTION built an online service connected to field agents’ iPads. With this system, you can easily:",
        bullets: isFR
          ? [
              "Offrir un chat avec les agents sur le terrain",
              "Gérer votre bouton d’alarme d’urgence",
              "Être alerté en cas d’urgence",
              "Gérer une base de données quotidienne des visiteurs et des activités importantes sur votre site",
              "Soumettre des plaintes et des demandes",
              "Recevoir une notification d’alarme pour s’assurer que le garde est alerte et réveillé",
            ]
          : [
              "Chat with field agents",
              "Manage your emergency alarm button",
              "Receive alerts in case of emergency",
              "Maintain a daily database of visitors and important site activities",
              "Submit complaints and requests",
              "Alarm notifications to ensure the guard is alert and awake",
            ],
      },
      testimonials: {
        kicker: isFR ? "Clients" : "Clients",
        title: isFR ? "Ils nous font confiance." : "Trusted by serious clients.",
      },
      presence: {
        kicker: isFR ? "Présence opérationnelle" : "Operational presence",
        title: isFR ? "Présents à travers la RDC" : "Present across the DRC",
        description: isFR
          ? "Une capacité de déploiement adaptée aux réalités terrain, avec une présence sur des zones clés et des missions structurées selon les exigences de chaque client."
          : "Deployment capability built for real field conditions, with presence across key areas and structured assignments aligned to each client’s requirements.",
        alt: isFR ? "Carte de présence en République Démocratique du Congo" : "DRC operational presence map",
      },
      recruitment: {
        kicker: isFR ? "Recrutement" : "Recruitment",
        title: isFR ? "Rejoignez une équipe disciplinée." : "Join a disciplined security team.",
        desc: isFR
          ? "Nous recrutons des agents, superviseurs et personnel opérationnel."
          : "We recruit guards, supervisors, and operational staff.",
        note: isFR
          ? "Les demandes de recrutement sont traitées via les contacts en pied de page."
          : "Recruitment enquiries are handled via the footer contact details.",
        roles: isFR
          ? [
              { t: "Agents", d: "Postes, contrôle d’accès et patrouilles." },
              { t: "VIP", d: "Protection rapprochée et coordination." },
              { t: "Superviseurs", d: "Discipline, reporting et supervision des shifts." },
            ]
          : [
              { t: "Guards", d: "Posts, access control, and patrol routines." },
              { t: "VIP teams", d: "Close protection and coordination." },
              { t: "Supervisors", d: "Discipline, reporting, and shift oversight." },
            ],
      },
      heroPanel: {
        kicker: isFR ? "Prêt opérationnel" : "Operational readiness",
        points: isFR
          ? [
              {
                title: "Personnel professionnel",
                desc: "Supervision, discipline et conduite adaptées aux environnements institutionnels.",
              },
              {
                title: "Procédures terrain",
                desc: "Post orders, contrôle d’accès, reporting incidents et escalade claire.",
              },
              {
                title: "Réactivité",
                desc: "Coordination opérationnelle pensée pour les situations réelles.",
              },
            ]
          : [
              {
                title: "Professional personnel",
                desc: "Supervision, discipline, and conduct aligned to institutional environments.",
              },
              {
                title: "Site-first procedures",
                desc: "Post orders, access control, incident reporting, and escalation paths.",
              },
              {
                title: "Fast response",
                desc: "Operational coordination designed for real-world situations.",
              },
            ],
      },
      whoPanel: {
        bullets: isFR
          ? [
              { k: "Discipline", v: "Procédures strictes et conduite professionnelle." },
              { k: "Intégrité", v: "Confidentialité et responsabilité sur chaque poste." },
              { k: "Réactivité", v: "Escalade claire et réponse rapide." },
            ]
          : [
              { k: "Discipline", v: "Strict procedures and professional conduct." },
              { k: "Integrity", v: "Confidentiality and responsibility on every post." },
              { k: "Readiness", v: "Clear escalation and fast operational response." },
            ],
      },
      whyPoints: isFR
        ? [
            { k: "Personnel discipliné", v: "Conduite professionnelle, culture de formation et règles strictes." },
            { k: "Supervision terrain", v: "Encadrement pour garantir la constance entre les shifts." },
            { k: "Reporting corporate", v: "Logs, incidents et escalade documentés avec clarté." },
            { k: "Réponse rapide", v: "Coordination opérationnelle pour des incidents réels." },
          ]
        : [
            { k: "Disciplined personnel", v: "Professional conduct, training culture, and strict site rules." },
            { k: "Operational supervision", v: "On-ground oversight to keep procedures consistent across shifts." },
            { k: "Corporate reporting", v: "Logs, incidents, and escalation captured with clarity." },
            { k: "Fast response", v: "Coordination designed for real operational incidents." },
          ],
    },
  };
}

