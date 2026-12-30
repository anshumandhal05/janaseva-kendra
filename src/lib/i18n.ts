export type SupportedLocale = "en" | "or";

export const UI_COPY = {
  en: {
    nav: {
      services: "Services",
      howItWorks: "How It Works",
      timings: "Timings",
      faq: "FAQ",
      contact: "Contact",
      callNow: "Call Now",
      whatsapp: "WhatsApp",
    },
    hero: {
      badgePrefix: "Citizen Service & Digital Assistance Centre",
      viewServices: "Explore Services",
      enquireNow: "Quick Enquiry",
      todaysTiming: "Today's Timing",
      disclaimer:
        "Independent digital & documentation assistance centre. Not an official government portal.",
    },
    services: {
      title: "Available Services",
      subtitle:
        "Transparent service charges, estimated processing times, and complete document checklists before you visit.",
      searchPlaceholder: "Search services (e.g. PAN, Income, Ration, Print)...",
      allCategories: "All Services",
      viewDocuments: "View documents",
      processingTime: "Processing Time",
      serviceCharge: "Service Charge",
      requiredDocuments: "Required Documents",
      importantNotes: "Important Notes",
      enquireService: "Enquire for this service",
      emptyTitle: "No matching services found",
      emptyDescription: "Try clearing your search or selecting a different category.",
      resetFilters: "Reset filters",
    },
    howItWorks: {
      title: "How It Works",
      subtitle: "Simple 4-step process for hassle-free documentation.",
      steps: [
        {
          title: "Choose Service",
          description: "Browse services online and check the exact documents needed.",
        },
        {
          title: "Bring Documents",
          description: "Visit the kendra with your original documents and photocopies.",
        },
        {
          title: "Submit at Kendra",
          description: "Our operator verifies details and submits your application accurately.",
        },
        {
          title: "Collect / Get Update",
          description: "Receive your acknowledgement slip and WhatsApp/call updates when ready.",
        },
      ],
    },
    whyChooseUs: {
      title: "Why Choose Us",
      subtitle: "Reliable local assistance designed to save your time and avoid rejections.",
      reasons: [
        {
          title: "Clear Document Checklists",
          description: "Know every document required before leaving home so you never make wasted trips.",
        },
        {
          title: "Transparent Pricing",
          description: "Service charges are clearly separated from any official government portal fee.",
        },
        {
          title: "Careful Verification",
          description: "Every name, date of birth, and scan is double-checked before submission.",
        },
        {
          title: "Timely Updates",
          description: "Track your application acknowledgement and get prompt updates on WhatsApp or call.",
        },
      ],
    },
    hours: {
      title: "Weekly Opening Hours",
      subtitle: "All timings follow Indian Standard Time (IST / Asia/Kolkata).",
      holiday: "Weekly Holiday",
      todayBadge: "Today",
    },
    enquiry: {
      title: "Send an Enquiry",
      subtitle:
        "Have a question about documents or fees? Submit below to open WhatsApp with your pre-filled message.",
      nameLabel: "Your Name",
      phoneLabel: "Phone / WhatsApp Number",
      serviceLabel: "Select Service",
      messageLabel: "Message (Optional)",
      submitBtn: "Send via WhatsApp",
      submittingBtn: "Preparing WhatsApp...",
      savedNote: "Your enquiry is also logged for our kendra team to follow up.",
    },
    contact: {
      title: "Visit or Contact Us",
      subtitle: "Reach out by phone, WhatsApp, email, or visit us directly.",
      address: "Address",
      phone: "Phone",
      whatsapp: "WhatsApp",
      email: "Email",
      openMaps: "Open in Google Maps",
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        {
          q: "Is this an official government office?",
          a: "No. We are an independent Janaseva Kendra providing digital assistance, online form filling, printing, and document preparation services. Official approvals and statutory certificates are issued solely by the respective government authorities.",
        },
        {
          q: "Are government fees included in the listed service price?",
          a: "The prices shown are our kendra service charges. Where an official portal charges a government or exam fee, that fee is payable separately as per the official receipt.",
        },
        {
          q: "Do I need to bring original documents?",
          a: "Yes, please bring original documents for clear scanning and verification, along with one photocopy set if available.",
        },
        {
          q: "Can I check if the kendra is open before visiting?",
          a: "Yes! The Open Now / Closed badge at the top of the page updates automatically in real time using IST (Asia/Kolkata) hours and any manual holiday notice.",
        },
      ],
    },
    footer: {
      disclaimer:
        "Disclaimer: This is an independent Janaseva Kendra citizen assistance centre and not an official government website. Official fees and processing timelines depend on respective government portals.",
      adminLink: "Admin Login",
    },
  },
  // Odia (or) dictionary structure ready for future localization
  or: {},
} as const;

export function getCopy() {
  return UI_COPY.en;
}
