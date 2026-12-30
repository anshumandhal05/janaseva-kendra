import type { Service, SiteSettings } from "@/types/database";

export type SupportedLocale = "en" | "or" | "hi";

export const SUPPORTED_LOCALES: Array<{
  code: SupportedLocale;
  label: string;
  nativeLabel: string;
}> = [
  { code: "en", label: "EN", nativeLabel: "English" },
  { code: "or", label: "ଓଡ଼ିଆ", nativeLabel: "ଓଡ଼ିଆ" },
  { code: "hi", label: "हिन्दी", nativeLabel: "हिन्दी" },
];

export const UI_COPY = {
  en: {
    brandSubtitle: "Janaseva Kendra",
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
      popularServices: "Popular Services",
      viewServices: "Explore Services",
      enquireNow: "Quick Enquiry",
      todaysTiming: "Today's Timing",
      viewFullWeek: "View Full Week Timings",
      getDirections: "Get Directions",
      visitPrompt: "Check service charges, estimated processing times, and required documents before visiting our centre in",
      disclaimer:
        "Independent digital & documentation assistance centre. Not an official government portal.",
    },
    status: {
      openNow: "Open Now",
      onBreak: "On Break",
      closed: "Closed",
      reopens: "Reopens",
      closes: "Closes",
      opens: "Opens",
      today: "today",
      tomorrow: "tomorrow",
      weeklyHoliday: "Weekly Holiday",
      scheduleUnavailable: "Schedule unavailable",
      timingsNotConfigured: "Timings not configured",
      forceOpenHint: "Open now — visit or enquire on WhatsApp.",
      openUntil: "Open until",
      closedUntil: "Closed until",
      currentOverride: "Current Override:",
      nextWorkingDay: "next working day",
      weekdays: {
        Sunday: "Sunday",
        Monday: "Monday",
        Tuesday: "Tuesday",
        Wednesday: "Wednesday",
        Thursday: "Thursday",
        Friday: "Friday",
        Saturday: "Saturday",
      } as Record<string, string>,
    },
    services: {
      title: "Available Services",
      subtitle:
        "Transparent service charges, estimated processing times, and complete document checklists before you visit.",
      searchPlaceholder: "Search services (e.g. PAN, Income, Ration, Print)...",
      allCategories: "All Services",
      viewDocuments: "View documents",
      enquire: "Enquire",
      popular: "Popular",
      processingTime: "Processing Time",
      estimatedProcessingTime: "Estimated Processing Time",
      serviceCharge: "Service Charge",
      requiredDocuments: "Required Documents",
      requiredDocumentsChecklist: "Required Documents Checklist",
      importantNotes: "Important Notes",
      enquireService: "Enquire for this service",
      enquireWhatsapp: "Enquire on WhatsApp",
      openFullPage: "Open full service page",
      backToServices: "Back to all services",
      callLabel: "Call",
      emptyTitle: "No matching services found",
      emptyDescription: "Try clearing your search or selecting a different category.",
      resetFilters: "Reset filters",
    },
    howItWorks: {
      title: "How It Works",
      subtitle: "Simple 4-step process for hassle-free documentation.",
      stepLabel: "Step",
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
          title: "Collect / Check Status",
          description: "Take your acknowledgement slip. To know the status or collect your document, please contact the kendra or visit us.",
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
          title: "Easy Follow-up",
          description: "Keep your acknowledgement safe and contact us on call or WhatsApp, or visit the kendra, to check your application status.",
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
      badge: "Quick WhatsApp Enquiry",
      title: "Send an Enquiry",
      subtitle:
        "Have a question about documents or fees? Submit below to open WhatsApp with your pre-filled message.",
      nameLabel: "Your Name",
      namePlaceholder: "Enter your full name",
      phoneLabel: "Phone / WhatsApp Number",
      phonePlaceholder: "e.g. 9876543210",
      serviceLabel: "Select Service",
      generalOption: "General Enquiry / Other",
      messageLabel: "Message (Optional)",
      messagePlaceholder: "Ask about required documents, timing, or status...",
      submitBtn: "Send via WhatsApp",
      submittingBtn: "Preparing WhatsApp...",
      savedNote: "Your enquiry is also logged for our kendra team to follow up.",
      toastSaved: "Enquiry saved and WhatsApp opened!",
      toastOpened: "Opening WhatsApp with your enquiry details.",
      toastError: "Something went wrong. Please try again.",
      validationName: "Please enter your name (at least 2 characters).",
      validationPhone: "Please enter a valid phone / WhatsApp number.",
      validationService: "Please select a service.",
      whatsappPrefix: "Hello",
      whatsappName: "Name",
      whatsappPhone: "Phone",
      whatsappService: "Service",
      whatsappMessage: "Message",
    },
    contact: {
      title: "Visit or Contact Us",
      subtitle: "Reach out by phone, WhatsApp, email, or visit us directly.",
      address: "Address",
      phone: "Phone",
      phoneHint: "Tap to call directly during working hours.",
      whatsapp: "WhatsApp",
      whatsappAction: "Chat on WhatsApp",
      whatsappHint: "Send document queries or check availability.",
      email: "Email",
      emailHint: "For document scans & general support.",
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
          a: "Yes! The Open Now / On Break / Closed badge at the top of the page updates automatically in real time using IST (Asia/Kolkata) hours and any holiday or break notice.",
        },
      ],
    },
    footer: {
      disclaimer:
        "Disclaimer: This is an independent Janaseva Kendra citizen assistance centre and not an official government website. Official fees and processing timelines depend on respective government portals.",
      adminLink: "Admin Login",
    },
  },
  or: {
    brandSubtitle: "ଜନସେବା କେନ୍ଦ୍ର",
    nav: {
      services: "ସେବାସମୂହ",
      howItWorks: "କିପରି କାମ କରେ",
      timings: "ସମୟ ସାରଣୀ",
      faq: "ସାଧାରଣ ପ୍ରଶ୍ନ",
      contact: "ଯୋଗାଯୋଗ",
      callNow: "କଲ୍ କରନ୍ତୁ",
      whatsapp: "WhatsApp",
    },
    hero: {
      badgePrefix: "ନାଗରିକ ସେବା ଓ ଡିଜିଟାଲ୍ ସହାୟତା କେନ୍ଦ୍ର",
      popularServices: "ଲୋକପ୍ରିୟ ସେବାସମୂହ",
      viewServices: "ସେବା ଦେଖନ୍ତୁ",
      enquireNow: "ଶୀଘ୍ର ପଚାରନ୍ତୁ",
      todaysTiming: "ଆଜିର ସମୟ",
      viewFullWeek: "ସମ୍ପୂର୍ଣ୍ଣ ସପ୍ତାହ ସମୟ ଦେଖନ୍ତୁ",
      getDirections: "ରାସ୍ତା ଦେଖନ୍ତୁ",
      visitPrompt: "ଆମ କେନ୍ଦ୍ରକୁ ଆସିବା ପୂର୍ବରୁ ସେବା ଶୁଳ୍କ, ଆନୁମାନିକ ସମୟ ଏବଂ ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଯାଞ୍ଚ କରନ୍ତୁ —",
      disclaimer:
        "ସ୍ୱାଧୀନ ଡିଜିଟାଲ୍ ଏବଂ ଡକ୍ୟୁମେଣ୍ଟେସନ୍ ସହାୟତା କେନ୍ଦ୍ର। ଏହା କୌଣସି ସରକାରୀ ପୋର୍ଟାଲ୍ ନୁହେଁ।",
    },
    status: {
      openNow: "ଏବେ ଖୋଲା ଅଛି",
      onBreak: "ବିରତି ସମୟ",
      closed: "ବନ୍ଦ ଅଛି",
      reopens: "ପୁଣି ଖୋଲିବ",
      closes: "ବନ୍ଦ ହେବ",
      opens: "ଖୋଲିବ",
      today: "ଆଜି",
      tomorrow: "ଆସନ୍ତାକାଲି",
      weeklyHoliday: "ସାପ୍ତାହିକ ଛୁଟି",
      scheduleUnavailable: "ସମୟ ଉପଲବ୍ଧ ନାହିଁ",
      timingsNotConfigured: "ସମୟ ସେଟ୍ ହୋଇନାହିଁ",
      forceOpenHint: "ଏବେ ଖୋଲା ଅଛି — କେନ୍ଦ୍ରକୁ ଆସନ୍ତୁ କିମ୍ବା WhatsApp ରେ ପଚାରନ୍ତୁ।",
      openUntil: "ଖୋଲା ରହିବ",
      closedUntil: "ବନ୍ଦ ରହିବ",
      currentOverride: "ବର୍ତ୍ତମାନର ସ୍ଥିତି:",
      nextWorkingDay: "ପରବର୍ତ୍ତୀ କାର୍ଯ୍ୟ ଦିବସ",
      weekdays: {
        Sunday: "ରବିବାର",
        Monday: "ସୋମବାର",
        Tuesday: "ମଙ୍ଗଳବାର",
        Wednesday: "ବୁଧବାର",
        Thursday: "ଗୁରୁବାର",
        Friday: "ଶୁକ୍ରବାର",
        Saturday: "ଶନିବାର",
      } as Record<string, string>,
    },
    services: {
      title: "ଉପଲବ୍ଧ ସେବାସମୂହ",
      subtitle:
        "ଆସିବା ପୂର୍ବରୁ ସ୍ପଷ୍ଟ ସେବା ଶୁଳ୍କ, ଆନୁମାନିକ ସମୟ ଏବଂ ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ତାଲିକା ଦେଖନ୍ତୁ।",
      searchPlaceholder: "ସେବା ଖୋଜନ୍ତୁ (ଯଥା: PAN, Income, Ration, Print)...",
      allCategories: "ସବୁ ସେବା",
      viewDocuments: "କାଗଜପତ୍ର ଦେଖନ୍ତୁ",
      enquire: "ପଚାରନ୍ତୁ",
      popular: "ଲୋକପ୍ରିୟ",
      processingTime: "ପ୍ରକ୍ରିୟା ସମୟ",
      estimatedProcessingTime: "ଆନୁମାନିକ ପ୍ରକ୍ରିୟା ସମୟ",
      serviceCharge: "ସେବା ଶୁଳ୍କ",
      requiredDocuments: "ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର",
      requiredDocumentsChecklist: "ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ତାଲିକା",
      importantNotes: "ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ସୂଚନା",
      enquireService: "ଏହି ସେବା ପାଇଁ ପଚାରନ୍ତୁ",
      enquireWhatsapp: "WhatsApp ରେ ପଚାରନ୍ତୁ",
      openFullPage: "ସମ୍ପୂର୍ଣ୍ଣ ସେବା ପୃଷ୍ଠା ଖୋଲନ୍ତୁ",
      backToServices: "ସବୁ ସେବାକୁ ଫେରନ୍ତୁ",
      callLabel: "କଲ୍",
      emptyTitle: "କୌଣସି ସେବା ମିଳିଲା ନାହିଁ",
      emptyDescription: "ଦୟାକରି ସର୍ଚ୍ଚ ପରିବର୍ତ୍ତନ କରନ୍ତୁ କିମ୍ବା ଅନ୍ୟ ବର୍ଗ ବାଛନ୍ତୁ।",
      resetFilters: "ଫିଲ୍ଟର୍ ରିସେଟ୍ କରନ୍ତୁ",
    },
    howItWorks: {
      title: "କିପରି କାମ କରେ",
      subtitle: "ସହଜ ୪ଟି ପଦକ୍ଷେପରେ ଆପଣଙ୍କ କାଗଜପତ୍ର କାମ।",
      stepLabel: "ପଦକ୍ଷେପ",
      steps: [
        {
          title: "ସେବା ବାଛନ୍ତୁ",
          description: "ଅନଲାଇନ୍‌ରେ ସେବା ଦେଖନ୍ତୁ ଏବଂ ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଯାଞ୍ଚ କରନ୍ତୁ।",
        },
        {
          title: "କାଗଜପତ୍ର ଆଣନ୍ତୁ",
          description: "ମୂଳ କାଗଜପତ୍ର ଏବଂ ଫଟୋକପି ସହିତ କେନ୍ଦ୍ରକୁ ଆସନ୍ତୁ।",
        },
        {
          title: "କେନ୍ଦ୍ରରେ ଦାଖଲ କରନ୍ତୁ",
          description: "ଆମ ଅପରେଟର୍ ସବୁ ତଥ୍ୟ ଯାଞ୍ଚ କରି ସଠିକ୍ ଭାବରେ ଆବେଦନ ଦାଖଲ କରନ୍ତି।",
        },
        {
          title: "ସଂଗ୍ରହ / ସ୍ଥିତି ଯାଞ୍ଚ କରନ୍ତୁ",
          description: "ଆପଣଙ୍କ ରସିଦ ନିଅନ୍ତୁ। ଆବେଦନର ସ୍ଥିତି ଜାଣିବା କିମ୍ବା କାଗଜପତ୍ର ନେବା ପାଇଁ ଦୟାକରି କେନ୍ଦ୍ର ସହିତ ଯୋଗାଯୋଗ କରନ୍ତୁ କିମ୍ବା କେନ୍ଦ୍ରକୁ ଆସନ୍ତୁ।",
        },
      ],
    },
    whyChooseUs: {
      title: "ଆମକୁ କାହିଁକି ବାଛିବେ",
      subtitle: "ଆପଣଙ୍କ ସମୟ ବଞ୍ଚାଇବା ଏବଂ ତ୍ରୁଟି ଏଡ଼ାଇବା ପାଇଁ ବିଶ୍ୱସ୍ତ ସ୍ଥାନୀୟ ସହାୟତା।",
      reasons: [
        {
          title: "ସ୍ପଷ୍ଟ କାଗଜପତ୍ର ତାଲିକା",
          description: "ଘରୁ ବାହାରିବା ପୂର୍ବରୁ କ’ଣ କ’ଣ କାଗଜପତ୍ର ଦରକାର ତାହା ଜାଣିପାରିବେ।",
        },
        {
          title: "ସ୍ୱଚ୍ଛ ମୂଲ୍ୟ",
          description: "କେନ୍ଦ୍ର ସେବା ଶୁଳ୍କ ଏବଂ ସରକାରୀ ପୋର୍ଟାଲ୍ ଫି ସ୍ପଷ୍ଟ ଭାବରେ ଅଲଗା ରଖାଯାଏ।",
        },
        {
          title: "ସତର୍କ ଯାଞ୍ଚ",
          description: "ଦାଖଲ ପୂର୍ବରୁ ନାମ, ଜନ୍ମ ତାରିଖ ଏବଂ ସ୍କାନ୍ ଦୁଇଥର ଯାଞ୍ଚ କରାଯାଏ।",
        },
        {
          title: "ସହଜ ଫଲୋ-ଅପ୍",
          description: "ଆପଣଙ୍କ ରସିଦ ସୁରକ୍ଷିତ ରଖନ୍ତୁ ଏବଂ ଆବେଦନର ସ୍ଥିତି ଜାଣିବା ପାଇଁ କଲ୍ ବା WhatsApp ରେ ଯୋଗାଯୋଗ କରନ୍ତୁ କିମ୍ବା କେନ୍ଦ୍ରକୁ ଆସନ୍ତୁ।",
        },
      ],
    },
    hours: {
      title: "ସାପ୍ତାହିକ ଖୋଲା ସମୟ",
      subtitle: "ସମସ୍ତ ସମୟ ଭାରତୀୟ ମାନକ ସମୟ (IST / Asia/Kolkata) ଅନୁସାରେ।",
      holiday: "ସାପ୍ତାହିକ ଛୁଟି",
      todayBadge: "ଆଜି",
    },
    enquiry: {
      badge: "ଶୀଘ୍ର WhatsApp ପଚରାଉଚରା",
      title: "ଅନୁସନ୍ଧାନ ପଠାନ୍ତୁ",
      subtitle:
        "କାଗଜପତ୍ର କିମ୍ବା ଫି ବିଷୟରେ ପ୍ରଶ୍ନ ଅଛି କି? ତଳେ ଦାଖଲ କଲେ WhatsApp ଖୋଲିବ।",
      nameLabel: "ଆପଣଙ୍କ ନାମ",
      namePlaceholder: "ଆପଣଙ୍କ ସମ୍ପୂର୍ଣ୍ଣ ନାମ ଲେଖନ୍ତୁ",
      phoneLabel: "ଫୋନ୍ / WhatsApp ନମ୍ବର",
      phonePlaceholder: "ଯଥା: 9876543210",
      serviceLabel: "ସେବା ବାଛନ୍ତୁ",
      generalOption: "ସାଧାରଣ ପଚରାଉଚରା / ଅନ୍ୟାନ୍ୟ",
      messageLabel: "ବାର୍ତ୍ତା (ଇଚ୍ଛାଧୀନ)",
      messagePlaceholder: "ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର, ସମୟ କିମ୍ବା ସ୍ଥିତି ବିଷୟରେ ପଚାରନ୍ତୁ...",
      submitBtn: "WhatsApp ରେ ପଠାନ୍ତୁ",
      submittingBtn: "WhatsApp ପ୍ରସ୍ତୁତ ହେଉଛି...",
      savedNote: "ଆମ କେନ୍ଦ୍ର ଟିମ୍ ଫଲୋ-ଅପ୍ ପାଇଁ ଆପଣଙ୍କ ଅନୁରୋଧ ସୁରକ୍ଷିତ ରଖେ।",
      toastSaved: "ଅନୁରୋଧ ସେଭ୍ ହେଲା ଏବଂ WhatsApp ଖୋଲିଲା!",
      toastOpened: "ଆପଣଙ୍କ ତଥ୍ୟ ସହିତ WhatsApp ଖୋଲୁଛି।",
      toastError: "କିଛି ତ୍ରୁଟି ହେଲା। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
      validationName: "ଦୟାକରି ଆପଣଙ୍କ ନାମ ଲେଖନ୍ତୁ।",
      validationPhone: "ଦୟାକରି ଏକ ସଠିକ୍ ଫୋନ୍ / WhatsApp ନମ୍ବର ଦିଅନ୍ତୁ।",
      validationService: "ଦୟାକରି ଏକ ସେବା ବାଛନ୍ତୁ।",
      whatsappPrefix: "ନମସ୍କାର",
      whatsappName: "ନାମ",
      whatsappPhone: "ଫୋନ୍",
      whatsappService: "ସେବା",
      whatsappMessage: "ବାର୍ତ୍ତା",
    },
    contact: {
      title: "ଯୋଗାଯୋଗ କିମ୍ବା ଭେଟନ୍ତୁ",
      subtitle: "ଫୋନ୍, WhatsApp, ଇମେଲ୍ କିମ୍ବା ସିଧାସଳଖ କେନ୍ଦ୍ରକୁ ଆସନ୍ତୁ।",
      address: "ଠିକଣା",
      phone: "ଫୋନ୍",
      phoneHint: "କାର୍ଯ୍ୟ ସମୟରେ ସିଧାସଳଖ କଲ୍ କରନ୍ତୁ।",
      whatsapp: "WhatsApp",
      whatsappAction: "WhatsApp ରେ ଚାଟ୍ କରନ୍ତୁ",
      whatsappHint: "କାଗଜପତ୍ର ବିଷୟରେ ପଚାରନ୍ତୁ।",
      email: "ଇମେଲ୍",
      emailHint: "ଡକ୍ୟୁମେଣ୍ଟ୍ ସ୍କାନ୍ ଏବଂ ସାଧାରଣ ସହାୟତା ପାଇଁ।",
      openMaps: "Google Maps ରେ ଖୋଲନ୍ତୁ",
    },
    faq: {
      title: "ସାଧାରଣତଃ ପଚରାଯାଉଥିବା ପ୍ରଶ୍ନ",
      items: [
        {
          q: "ଏହା କି ଏକ ସରକାରୀ କାର୍ଯ୍ୟାଳୟ?",
          a: "ନା। ଆମେ ଏକ ସ୍ୱାଧୀନ ଜନସେବା କେନ୍ଦ୍ର, ଯିଏ ଡିଜିଟାଲ୍ ସହାୟତା, ଅନଲାଇନ୍ ଫର୍ମ ପୂରଣ, ପ୍ରିଣ୍ଟିଂ ଏବଂ କାଗଜପତ୍ର ପ୍ରସ୍ତୁତି ସେବା ଯୋଗାଏ। ସରକାରୀ ପ୍ରମାଣପତ୍ର କେବଳ ସମ୍ପୃକ୍ତ ସରକାରୀ କର୍ତ୍ତୃପକ୍ଷଙ୍କ ଦ୍ୱାରା ଜାରି କରାଯାଏ।",
        },
        {
          q: "ସେବା ମୂଲ୍ୟରେ ସରକାରୀ ଫି ଅନ୍ତର୍ଭୁକ୍ତ କି?",
          a: "ଦେଖାଯାଇଥିବା ମୂଲ୍ୟ ଆମ କେନ୍ଦ୍ରର ସେବା ଶୁଳ୍କ ଅଟେ। ଯେଉଁଠାରେ ସରକାରୀ ବା ପରୀକ୍ଷା ଫି ଥାଏ, ତାହା ସରକାରୀ ରସିଦ ଅନୁସାରେ ଅଲଗା ଦେବାକୁ ପଡ଼େ।",
        },
        {
          q: "ମୂଳ କାଗଜପତ୍ର ଆଣିବାକୁ ପଡ଼ିବ କି?",
          a: "ହଁ, ସ୍ପଷ୍ଟ ସ୍କାନ୍ ଏବଂ ଯାଞ୍ଚ ପାଇଁ ଦୟାକରି ମୂଳ କାଗଜପତ୍ର ଏବଂ ଏକ ଫଟୋକପି ସେଟ୍ ଆଣନ୍ତୁ।",
        },
        {
          q: "ଆସିବା ପୂର୍ବରୁ କେନ୍ଦ୍ର ଖୋଲା ଅଛି କି ନାହିଁ ଜାଣିପାରିବି କି?",
          a: "ହଁ! ପୃଷ୍ଠାର ଉପରେ ଥିବା Open Now / On Break / Closed ବ୍ୟାଜ୍ IST ସମୟ ଏବଂ ଛୁଟି/ବିରତି ସୂଚନା ଅନୁସାରେ ଅପଡେଟ୍ ହୁଏ।",
        },
      ],
    },
    footer: {
      disclaimer:
        "ସୂଚନା: ଏହା ଏକ ସ୍ୱାଧୀନ ଜନସେବା କେନ୍ଦ୍ର ନାଗରିକ ସହାୟତା କେନ୍ଦ୍ର ଏବଂ କୌଣସି ସରକାରୀ ୱେବସାଇଟ୍ ନୁହେଁ। ସରକାରୀ ଫି ଏବଂ ସମୟ ସମ୍ପୃକ୍ତ ସରକାରୀ ପୋର୍ଟାଲ୍ ଉପରେ ନିର୍ଭର କରେ।",
      adminLink: "ଆଡମିନ୍ ଲଗଇନ୍",
    },
  },
  hi: {
    brandSubtitle: "जनसेवा केंद्र",
    nav: {
      services: "सेवाएँ",
      howItWorks: "कैसे काम करता है",
      timings: "समय सारणी",
      faq: "सामान्य प्रश्न",
      contact: "संपर्क",
      callNow: "कॉल करें",
      whatsapp: "WhatsApp",
    },
    hero: {
      badgePrefix: "नागरिक सेवा एवं डिजिटल सहायता केंद्र",
      popularServices: "प्रमुख सेवाएँ",
      viewServices: "सेवाएँ देखें",
      enquireNow: "त्वरित पूछताछ",
      todaysTiming: "आज का समय",
      viewFullWeek: "पूरे सप्ताह का समय देखें",
      getDirections: "रास्ता देखें",
      visitPrompt: "केंद्र आने से पहले सेवा शुल्क, अनुमानित समय और आवश्यक दस्तावेज़ों की जानकारी देखें —",
      disclaimer:
        "स्वतंत्र डिजिटल एवं दस्तावेज़ सहायता केंद्र। यह कोई आधिकारिक सरकारी पोर्टल नहीं है।",
    },
    status: {
      openNow: "अभी खुला है",
      onBreak: "ब्रेक का समय",
      closed: "बंद है",
      reopens: "फिर खुलेगा",
      closes: "बंद होगा",
      opens: "खुलेगा",
      today: "आज",
      tomorrow: "कल",
      weeklyHoliday: "साप्ताहिक अवकाश",
      scheduleUnavailable: "समय उपलब्ध नहीं",
      timingsNotConfigured: "समय सेट नहीं है",
      forceOpenHint: "अभी खुला है — केंद्र पर आएँ या WhatsApp पर पूछें।",
      openUntil: "खुला रहेगा",
      closedUntil: "बंद रहेगा",
      currentOverride: "वर्तमान स्थिति:",
      nextWorkingDay: "अगला कार्य दिवस",
      weekdays: {
        Sunday: "रविवार",
        Monday: "सोमवार",
        Tuesday: "मंगलवार",
        Wednesday: "बुधवार",
        Thursday: "गुरुवार",
        Friday: "शुक्रवार",
        Saturday: "शनिवार",
      } as Record<string, string>,
    },
    services: {
      title: "उपलब्ध सेवाएँ",
      subtitle:
        "केंद्र आने से पहले पारदर्शी सेवा शुल्क, अनुमानित समय और दस्तावेज़ों की पूरी सूची देखें।",
      searchPlaceholder: "सेवा खोजें (जैसे PAN, Income, Ration, Print)...",
      allCategories: "सभी सेवाएँ",
      viewDocuments: "दस्तावेज़ देखें",
      enquire: "पूछताछ करें",
      popular: "लोकप्रिय",
      processingTime: "प्रक्रिया समय",
      estimatedProcessingTime: "अनुमानित प्रक्रिया समय",
      serviceCharge: "सेवा शुल्क",
      requiredDocuments: "आवश्यक दस्तावेज़",
      requiredDocumentsChecklist: "आवश्यक दस्तावेज़ सूची",
      importantNotes: "महत्वपूर्ण निर्देश",
      enquireService: "इस सेवा के लिए पूछताछ करें",
      enquireWhatsapp: "WhatsApp पर पूछताछ करें",
      openFullPage: "पूरा सेवा पेज खोलें",
      backToServices: "सभी सेवाओं पर वापस जाएँ",
      callLabel: "कॉल",
      emptyTitle: "कोई मिलती-जुलती सेवा नहीं मिली",
      emptyDescription: "कृपया खोज शब्द बदलें या दूसरी श्रेणी चुनें।",
      resetFilters: "फ़िल्टर रीसेट करें",
    },
    howItWorks: {
      title: "कैसे काम करता है",
      subtitle: "बिना परेशानी दस्तावेज़ कार्य के 4 आसान चरण।",
      stepLabel: "चरण",
      steps: [
        {
          title: "सेवा चुनें",
          description: "ऑनलाइन सेवा देखें और आवश्यक दस्तावेज़ों की जांच करें।",
        },
        {
          title: "दस्तावेज़ लाएँ",
          description: "मूल दस्तावेज़ और फोटोकॉपी लेकर केंद्र पर आएँ।",
        },
        {
          title: "केंद्र में जमा करें",
          description: "हमारे ऑपरेटर विवरण जाँचकर सही तरीके से आवेदन जमा करते हैं।",
        },
        {
          title: "प्राप्त करें / स्थिति जाँचें",
          description: "अपनी रसीद संभाल कर लें। आवेदन की स्थिति जानने या दस्तावेज़ प्राप्त करने के लिए कृपया केंद्र से संपर्क करें या केंद्र आएँ।",
        },
      ],
    },
    whyChooseUs: {
      title: "हमें क्यों चुनें",
      subtitle: "आपका समय बचाने और आवेदन अस्वीकृति से बचने के लिए विश्वसनीय स्थानीय सहायता।",
      reasons: [
        {
          title: "स्पष्ट दस्तावेज़ सूची",
          description: "घर से निकलने से पहले ही जान लें कि कौन-कौन से दस्तावेज़ जरूरी हैं।",
        },
        {
          title: "पारदर्शी शुल्क",
          description: "केंद्र का सेवा शुल्क किसी भी सरकारी पोर्टल शुल्क से स्पष्ट रूप से अलग है।",
        },
        {
          title: "सावधानीपूर्वक जाँच",
          description: "जमा करने से पहले नाम, जन्म तिथि और स्कैन की दोहरी जाँच की जाती है।",
        },
        {
          title: "आसान फॉलो-अप",
          description: "अपनी रसीद सुरक्षित रखें और आवेदन की स्थिति जानने के लिए कॉल या WhatsApp पर संपर्क करें या केंद्र आएँ।",
        },
      ],
    },
    hours: {
      title: "साप्ताहिक खुलने का समय",
      subtitle: "सभी समय भारतीय मानक समय (IST / Asia/Kolkata) के अनुसार हैं।",
      holiday: "साप्ताहिक अवकाश",
      todayBadge: "आज",
    },
    enquiry: {
      badge: "त्वरित WhatsApp पूछताछ",
      title: "पूछताछ भेजें",
      subtitle:
        "दस्तावेज़ या शुल्क के बारे में कोई सवाल है? नीचे सबमिट करें और पहले से भरे संदेश के साथ WhatsApp खोलें।",
      nameLabel: "आपका नाम",
      namePlaceholder: "अपना पूरा नाम लिखें",
      phoneLabel: "फ़ोन / WhatsApp नंबर",
      phonePlaceholder: "जैसे 9876543210",
      serviceLabel: "सेवा चुनें",
      generalOption: "सामान्य पूछताछ / अन्य",
      messageLabel: "संदेश (वैकल्पिक)",
      messagePlaceholder: "आवश्यक दस्तावेज़, समय या स्थिति के बारे में पूछें...",
      submitBtn: "WhatsApp से भेजें",
      submittingBtn: "WhatsApp तैयार हो रहा है...",
      savedNote: "हमारी टीम के फॉलो-अप के लिए आपकी पूछताछ सुरक्षित भी की जाती है।",
      toastSaved: "पूछताछ सेव हो गई और WhatsApp खुल गया!",
      toastOpened: "आपकी जानकारी के साथ WhatsApp खुल रहा है।",
      toastError: "कुछ गड़बड़ हुई। कृपया पुनः प्रयास करें।",
      validationName: "कृपया अपना नाम दर्ज करें।",
      validationPhone: "कृपया मान्य फ़ोन / WhatsApp नंबर दर्ज करें।",
      validationService: "कृपया एक सेवा चुनें।",
      whatsappPrefix: "नमस्ते",
      whatsappName: "नाम",
      whatsappPhone: "फ़ोन",
      whatsappService: "सेवा",
      whatsappMessage: "संदेश",
    },
    contact: {
      title: "संपर्क करें या केंद्र आएँ",
      subtitle: "फ़ोन, WhatsApp, ईमेल के माध्यम से जुड़ें या सीधे केंद्र पधारें।",
      address: "पता",
      phone: "फ़ोन",
      phoneHint: "कार्य समय के दौरान सीधे कॉल करें।",
      whatsapp: "WhatsApp",
      whatsappAction: "WhatsApp पर चैट करें",
      whatsappHint: "दस्तावेज़ से जुड़े प्रश्न पूछें।",
      email: "ईमेल",
      emailHint: "दस्तावेज़ स्कैन और सामान्य सहायता के लिए।",
      openMaps: "Google Maps में खोलें",
    },
    faq: {
      title: "अक्सर पूछे जाने वाले प्रश्न",
      items: [
        {
          q: "क्या यह एक आधिकारिक सरकारी कार्यालय है?",
          a: "नहीं। हम एक स्वतंत्र जनसेवा केंद्र हैं जो डिजिटल सहायता, ऑनलाइन फॉर्म भरने, प्रिंटिंग और दस्तावेज़ तैयारी सेवाएँ प्रदान करते हैं। आधिकारिक प्रमाणपत्र केवल संबंधित सरकारी विभागों द्वारा जारी किए जाते हैं।",
        },
        {
          q: "क्या सेवा मूल्य में सरकारी शुल्क शामिल है?",
          a: "दिखाया गया मूल्य हमारे केंद्र का सेवा शुल्क है। जहाँ सरकारी या परीक्षा शुल्क लागू होता है, वह आधिकारिक रसीद के अनुसार अलग से देय होता है।",
        },
        {
          q: "क्या मूल दस्तावेज़ लाना आवश्यक है?",
          a: "हाँ, स्पष्ट स्कैनिंग और सत्यापन के लिए कृपया मूल दस्तावेज़ और एक फोटोकॉपी सेट साथ लाएँ।",
        },
        {
          q: "क्या केंद्र आने से पहले पता चल सकता है कि केंद्र खुला है या बंद?",
          a: "हाँ! पेज के ऊपर दिया गया Open Now / On Break / Closed बैज IST समय और अवकाश/ब्रेक के अनुसार अपने आप अपडेट होता है।",
        },
      ],
    },
    footer: {
      disclaimer:
        "अस्वीकरण: यह एक स्वतंत्र जनसेवा केंद्र नागरिक सहायता केंद्र है, न कि कोई आधिकारिक सरकारी वेबसाइट। सरकारी शुल्क और समय संबंधित सरकारी पोर्टल पर निर्भर करते हैं।",
      adminLink: "एडमिन लॉगिन",
    },
  },
} as const;

export function getCopy(locale: SupportedLocale = "en") {
  return UI_COPY[locale] ?? UI_COPY.en;
}

export function getLocalizedService(
  service: Service,
  locale: SupportedLocale
): Service {
  if (locale === "en") return service;
  const tr = service.translations?.[locale];
  if (!tr) return service;

  return {
    ...service,
    name: tr.name || service.name,
    category: tr.category || service.category,
    short_description: tr.short_description || service.short_description,
    full_description: tr.full_description || service.full_description,
    price_note: tr.price_note || service.price_note,
    processing_time: tr.processing_time || service.processing_time,
    required_documents:
      tr.required_documents && tr.required_documents.length > 0
        ? tr.required_documents
        : service.required_documents,
    important_notes: tr.important_notes || service.important_notes,
    image_alt: tr.image_alt || service.image_alt,
  };
}

export function getLocalizedSettings(
  settings: SiteSettings,
  locale: SupportedLocale
): SiteSettings {
  if (locale === "en") return settings;
  const tr = settings.translations?.[locale];
  if (!tr) return settings;

  return {
    ...settings,
    tagline: tr.tagline || settings.tagline,
    place: tr.place || settings.place,
    address: tr.address || settings.address,
    notice_text: tr.notice_text || settings.notice_text,
    closed_reason: tr.closed_reason || settings.closed_reason,
  };
}
