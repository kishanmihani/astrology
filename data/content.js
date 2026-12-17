const referenceImage = "/astrology-reference.png";
const heroImage = "/astrology-reference.png";

export const siteContent = {
  theme: {
    background: "#fff8f0",
    surface: "#fffdf9",
    surfaceWarm: "#fbf0e2",
    ink: "#32140f",
    muted: "#765950",
    brand: "#4a1a14",
    brandDark: "#350b0d",
    brandLight: "#541817",
    accent: "#f2ad30",
    accentSoft: "#d6a253",
    accentText: "#a44f20",
    border: "#ecd7c2",
    textOnDark: "#fff8ec",
    textOnDarkMuted: "#dec9b8",
  },
  images: {
    hero: {
      src: "/Home.png",
      alt: "Astrologer in a golden zodiac temple",
    },
    about: {
      src: "/about-pandit-krishna.jpg",
      alt: "Pandit Krishna Sharma offering a traditional greeting",
    },
    media: [
      {
        src: referenceImage,
        alt: "Astrology interview thumbnail",
        position: "14% 80%",
      },
      {
        src: referenceImage,
        alt: "Vastu consultation media thumbnail",
        position: "59% 80%",
      },
      {
        src: referenceImage,
        alt: "Client testimonial thumbnail",
        position: "77% 80%",
      },
      {
        src: referenceImage,
        alt: "Client interview thumbnail",
        position: "67% 80%",
      },
    ],
  },
  ui: {
    tagline: "Guidance | Remedies | Life solutions through Astrology, Vastu & Palmistry",
    closeNavigation: "Close navigation",
    openNavigation: "Open navigation",
    homeLinkLabel: "Home",
    scrollToServices: "Scroll to services",
    serviceCategory: "GUIDANCE",
    previousVideos: "Show previous videos",
    nextVideos: "Show next videos",
    closeVideo: "Close preview",
    videoPreview: "Video preview",
    videoSet: "Video set",
    videoLinksNote: "Add a video URL for this appearance in data/content.js.",
    askAboutSession: "Ask about a session",
    previousTestimonials: "Show previous testimonials",
    nextTestimonials: "Show next testimonials",
    reviewLabel: "Review",
    starRating: "out of 5 stars",
    whatsappOpened: "WhatsApp opened — send your message",
    backToTop: "Back to top",
    contentLoadError: "We couldn’t load the latest site content. Please refresh the page.",
    yearAward: "2025",
    awardMark: "✦",
  },
  brand: {
    name: "Pandit Krishna Sharma",
    role: "Indian Astrologer | Vastu Consultant | Palm Reading Expert",
    mark: "ॐ",
  },
  contact: {
    phoneDisplay: "+91 98765 43210",
    phoneLink: "+919876543210",
    whatsappLink: "https://wa.me/919876543210",
    email: "hello@krishnasharma.example",
    location: "Available across India & worldwide",
  },
  topBar: {
    whatsappAction: "Chat on WhatsApp",
    bookingAction: "Book Consultation",
  },
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "#services" },
    { label: "Media", href: "#media" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact Us", href: "#contact" },
    { label: "Admin Login", href: "/admin" },
  ],
  hero: {
    eyebrowOne: "Find clarity",
   eyebrowTwo:"Remove obstacles",
   eyebrowThree:"Attract prosperity",
    title: "Guidance for a\nBalanced & Prosperous Life",
    description:
      "With the wisdom of Astrology, the science of Vastu and the insights of Palm Reading, get practical solutions for your life, career, health, relationships and more.",
    primaryAction: "Book a Consultation",
    secondaryAction: "Talk on WhatsApp",
    stats: [
      { icon: "users", value: "15+", label: "Years of Experience" },
      { icon: "user", value: "10,000+", label: "Happy Clients" },
      { icon: "star", value: "Trusted", label: "& Confidential" },
      { icon: "sparkles", value: "Practical", label: "Remedies" },
    ],
  },
  services: {
    eyebrow: "Our Services",
    title: "How We Can Help You",
    description: "Time-tested knowledge with practical solutions for modern life",
    items: [
      {
        icon: "compass",
        image: "/vastuconsulaton.png",
        title: "Vastu Consultation",
        description:
          "Bring harmony, health and prosperity in your home, office and business with Vastu Shastra.",
        linkLabel: "Know More",
      },
      {
        icon: "orbit",
        image: "/Astrology.png",
        title: "Astrology",
        description:
          "Get accurate predictions and effective remedies for career, marriage, finance, health and more.",
        linkLabel: "Know More",
      },
      {
        icon: "hand",
        image: "/plamReading.png",
        title: "Palm Reading",
        description:
          "Understand your strengths, challenges and future opportunities through detailed palm analysis.",
        linkLabel: "Know More",
      },
    ],
  },
  about: {
    eyebrow: "About Us",
    title: "Meet Pandit Krishna Sharma",
    role: "Indian Astrologer | Vastu Consultant | Palm Reading Expert",
    description:
      "With over 15 years of deep study and experience in Vedic Astrology, Vastu Shastra and Palmistry, Pandit Krishna Sharma has guided thousands of individuals and families towards a more positive, balanced and successful life.",
    highlights: [
      "Authentic Vedic Knowledge",
      "Personalized & Practical Remedies",
      "Trusted by Clients Across India & Abroad",
    ],
    quote:
      "My aim is to bring clarity, balance and happiness in your life through the timeless wisdom of our Vedic sciences.",
    action: "Get to know us",
  },
  achievements: {
    description: "Recognition for dedicated service in the field of Astrology, Vastu & Palmistry",
    title: "Certificates & Achievements",
    items: [
      "Certificate of Excellence in Vedic Astrology",
      "Certified Vastu Consultant",
      "Jyotish Achievement Award",
      "Certificate in Palmistry & Predictive Arts",
      "Astrology Service Excellence Award",
    ],
  },
  press: {
    title: "As Seen In / Featured On",
    outlets: ["आज तक", "ZEE NEWS", "INDIA TV", "NDTV", "ABP न्यूज़", "TIMES NOW"],
  },
  media: {
    description: "Watch Pandit Krishna Sharma in media, live sessions and client testimonials",
    title: "Videos & Media Appearances",
    items: [
      {
        title: "Astrology Tips for Career Growth",
        type: "TV Interview",
        videoUrl: "https://www.youtube.com/embed/Zvt97BtYXgM?si=ONCThYD2XPyPjd8m",
      },
      {
        title: "Vastu Remedies for Home Prosperity",
        type: "Media Talk",
        videoUrl: "https://www.youtube.com/embed/Zvt97BtYXgM?si=ONCThYD2XPyPjd8m",
      },
      {
        title: "Client Testimonial",
        type: "Life Transformation",
        videoUrl: "https://www.youtube.com/embed/Zvt97BtYXgM?si=ONCThYD2XPyPjd8m",
      },
      {
        title: "Client Testimonial",
        type: "Career & Financial Growth",
        videoUrl: "https://www.youtube.com/embed/Zvt97BtYXgM?si=ONCThYD2XPyPjd8m",
      },
    ],
  },
  testimonials: {
    title: "What Our Clients Say",
    description: "Real experiences, real results",
    items: [
      {
        name: "Rahul Mehta",
        city: "Mumbai",
        initials: "RM",
        image: "/rahul_Mehta.jpg",
        rating: 5,
        quote:
          "Pandit Ji’s guidance changed my life. His astrology and Vastu remedies are truly effective and practical.",
      },
      {
        name: "Priya Sharma",
        city: "Delhi",
        initials: "PS",
        image: "/priya_sharma.jpg",
        rating: 5,
        quote:
          "I was going through a very tough phase, but with Pandit Ji’s suggestions, I found clarity and new opportunities.",
      },
      {
        name: "Amit Verma",
        city: "Bangalore",
        initials: "AV",
        image: "/Amit_Verma.jpg",
        rating: 5,
        quote:
          "Very accurate predictions and simple remedies. Truly a trusted astrologer and a great human being.",
      },
    ],
  },
  closing: {
    eyebrow: "Get personalized guidance and effective remedies for your life, home and future.",
    title: "Take the First Step Towards a Better Tomorrow",
    action: "Book Your Consultation Now",
  },
  contactSection: {
    eyebrow: "We’re here to help",
    title: "Let’s Talk About Your Next Step",
    description:
      "Tell us a little about what you need guidance with. We’ll open WhatsApp with your message ready to send.",
    nameLabel: "Your name",
    namePlaceholder: "Enter your name",
    topicLabel: "What would you like guidance on?",
    topicPlaceholder: "Choose a topic",
    topics: ["Astrology", "Vastu consultation", "Palm reading", "Something else"],
    messageLabel: "Your message",
    messagePlaceholder: "Share a little about how we can help",
    submitLabel: "Continue on WhatsApp",
    responseNote: "Your message will be sent directly to our WhatsApp.",
    phonePrompt: "Call or WhatsApp",
    whatsappMessage: "Hello, my name is {name}. I would like guidance on {topic}.\n\n{message}",
    footerNote: "Guidance rooted in tradition. Shared with care.",
    copyright: "© 2025 Pandit Krishna Sharma. All rights reserved.",
  },
};

export const adminUi = {
  title: "Website Admin",
  subtitle: "Sign in to manage your website content.",
  usernameLabel: "Admin username",
  passwordLabel: "Admin password",
  loginAction: "Sign in",
  checking: "Checking admin session…",
  dashboardTitle: "Manage website content",
  dashboardDescription:
    "Choose a page section, edit its JSON, and save. Updates appear on the public site after it refreshes.",
  sectionLabel: "Page section",
  editorLabel: "Section content (JSON)",
  saveAction: "Save changes",
  savingAction: "Saving…",
  logoutAction: "Sign out",
  previewAction: "Preview website",
  savedMessage: "Changes saved. Refresh the public site to see them.",
  errors: {
    loginFailed: "Sign-in failed. Check your username and password.",
    sessionFailed: "Could not check the admin session. Please try again.",
    loadFailed: "Could not load saved site content.",
    saveFailed: "Could not save changes. Please try again.",
    invalidJson: "That section is not valid JSON.",
    configMissing:
      "Admin sign-in is not configured. Set ADMIN_USERNAME, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET in .env.local.",
  },
  sections: [
    { key: "theme", label: "Theme & colors" },
    { key: "images", label: "Images" },
    { key: "ui", label: "Shared labels" },
    { key: "brand", label: "Brand" },
    { key: "topBar", label: "Top bar" },
    { key: "navigation", label: "Navigation" },
    { key: "hero", label: "Home page" },
    { key: "services", label: "Services page" },
    { key: "about", label: "About page" },
    { key: "achievements", label: "Achievements page" },
    { key: "press", label: "Featured media" },
    { key: "media", label: "Videos & media" },
    { key: "testimonials", label: "Testimonials page" },
    { key: "closing", label: "Closing banner" },
    { key: "contact", label: "Contact details" },
    { key: "contactSection", label: "Contact page" },
  ],
};
