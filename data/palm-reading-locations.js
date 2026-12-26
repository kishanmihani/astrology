import { cityToSlug } from "./astrology-locations";

const defaultVideoUrl = "https://www.youtube.com/embed/Zvt97BtYXgM?si=ONCThYD2XPyPjd8m";

export const PALM_READING_SERVICES_LIST = [
  { icon: "hand", label: "Personality\nReading", topic: "Personality Reading" },
  { icon: "briefcase", label: "Career\nGuidance", topic: "Career Guidance" },
  { icon: "heart", label: "Marriage\nCompatibility", topic: "Marriage Compatibility" },
  { icon: "health", label: "Health\nInsights", topic: "Health Insights" },
  { icon: "coins", label: "Finance\nForecast", topic: "Finance Forecast" },
  { icon: "sparkles", label: "Future\nPredictions", topic: "Future Predictions" },
];

export const PALM_READING_PROCESS_STEPS = [
  {
    number: "01",
    icon: "calendar",
    title: "Book an Appointment",
    description: "Choose your preferred date and time.",
  },
  {
    number: "02",
    icon: "message",
    title: "Discuss Your Concerns",
    description: "Share your questions with Pandit Ji.",
  },
  {
    number: "03",
    icon: "star",
    title: "Get Personalised Guidance",
    description: "Receive accurate insights and remedies.",
  },
];

export function getPalmReadingLocationHref(city = "") {
  return `/palm-reading/${cityToSlug(city)}`;
}

function buildPalmReadingLocation({
  slug,
  name,
  state,
  aboutDescription,
  cityImage,
  cityImageAlt,
  testimonials,
}) {
  return {
    slug,
    name,
    state,
    metaTitle: `Palm Reading Expert in ${name} | Pandit Krishna Sharma`,
    metaDescription: `Consult Pandit Krishna Sharma, expert palm reader in ${name}, ${state}. Get accurate hand analysis for personality, career, marriage, health, finances and future—available online and offline.`,
    hero: {
      eyebrow: `Palm Reading in ${name}`,
      title: "PALM READING",
      subtitle: `Discover the Secrets\nof Your Hand in ${name}`,
      description: `Get deep insights into your personality, career, relationships and future with expert palm reading by Pandit Krishna Sharma in ${name}.`,
      primaryAction: "Book Consultation",
      secondaryAction: "Chat on WhatsApp",
      quote: "Know Your\nFuture in Your\nOwn Hand.",
      quoteAuthor: "— Pandit Krishna Sharma",
      image: "/services/palm-hero-bg.jpg",
      imageAlt: `Pandit Krishna Sharma, palm reading expert in ${name}, with a glowing golden palm inside a zodiac mandala`,
      cityBackdrop: cityImage,
    },
    servicesTitle: `Our Palm Reading Services in ${name}`,
    whyChoose: {
      title: "Why Choose Pandit Krishna Sharma?",
      image: "/services/palm-why-art.jpg",
      imageAlt: "Glowing golden hand displaying palm lines inside a cosmic mandala",
      points: [
        "15+ Years of Experience in Palm Reading",
        "Accurate & Detailed Predictions",
        `Trusted by Thousands in ${name}`,
        "Simple & Practical Remedies",
        "Online & Offline Consultation",
      ],
    },
    aboutSection: {
      title: `About Palm Reading in ${name}`,
      description: aboutDescription,
      points: [
        "Personalized Guidance",
        "Remedies for Life Challenges",
        "A Better & Happier Life",
      ],
      image: "/services/palm-why-art.jpg",
      imageAlt: `Traditional palm reading chart and hand lines for ${name}`,
    },
    testimonials,
    faq: {
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What is Palm Reading and how does it help?",
          answer:
            "Palm Reading (Samudrik Shastra) studies the major lines, mounts, and shape of your hands to reveal personality traits, strengths, career direction, relationship patterns, and upcoming life phases.",
        },
        {
          question: "Can Palm Reading predict my future accurately?",
          answer:
            "When combined with traditional Samudrik Shastra knowledge and 15+ years of experience, palm reading provides remarkably accurate insights into tendencies, timing, and practical choices ahead.",
        },
        {
          question: `Is online Palm Reading effective from ${name}?`,
          answer: `Yes. Clients in ${name} simply share clear, well-lit photographs of both palms on WhatsApp to receive the same thorough analysis via phone or video call.`,
        },
        {
          question: "Do you provide remedies for negative periods?",
          answer:
            "Yes. Alongside detailed readings, Pandit Krishna Sharma shares simple, practical, and affordable remedies to ease challenging phases and strengthen positive outcomes.",
        },
        {
          question: `How to book an appointment in ${name}?`,
          answer: `Click any "Book Consultation" button on this page, share your name, phone number, and query, and you will be connected directly on WhatsApp to confirm your ${name} online or offline slot.`,
        },
      ],
    },
    closing: {
      title: `Book Your Palm Reading Consultation in ${name} Today`,
      subtitle: "Unlock the hidden messages in your palm and plan a better future.",
      buttonLabel: "Book Consultation Now",
    },
  };
}

export const palmReadingLocations = [
  buildPalmReadingLocation({
    slug: "noida",
    name: "Noida",
    state: "Uttar Pradesh",
    aboutDescription:
      "Palm Reading is an ancient science that helps you understand your life path, personality, and potential. In Noida, Pandit Krishna Sharma provides accurate and positive hand analysis to help you make better decisions in life.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Modern skyline and metro line representing Noida",
    testimonials: [
      {
        quote:
          "Pandit Krishna Sharma ji’s guidance changed my life. I feel more confident and positive now!",
        author: "Neha Sharma, Noida",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "His palm reading gave me clarity about my career switch and upcoming opportunities. Truly reassuring.",
        author: "Vikram Malhotra, Noida",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Very accurate reading of my fate and heart lines in Noida. Simple remedies that brought real peace.",
        author: "Priya Mehta, Noida",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildPalmReadingLocation({
    slug: "ghaziabad",
    name: "Ghaziabad",
    state: "Uttar Pradesh",
    aboutDescription:
      "Palm Reading reveals deep truths about your strengths, timing, and life journey. In Ghaziabad, Pandit Krishna Sharma offers clear, honest, and uplifting palm reading sessions for individuals and families.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Modern skyline and metro line representing Ghaziabad",
    testimonials: [
      {
        quote:
          "Pandit Ji’s palm reading insights about my business growth in Ghaziabad were remarkably accurate.",
        author: "Sandeep Tyagi, Ghaziabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Every question about marriage and family peace was answered warmly without any superstition.",
        author: "Meenakshi Garg, Ghaziabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Detailed analysis of both hands and very practical remedies. Trusted guide for our entire family.",
        author: "Ankur Chauhan, Ghaziabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildPalmReadingLocation({
    slug: "delhi",
    name: "Delhi",
    state: "Delhi NCR",
    aboutDescription:
      "Palm Reading blends timeless Samudrik Shastra wisdom with practical clarity for busy modern lives. In Delhi, Pandit Krishna Sharma helps you decode career shifts, relationships, and future milestones.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Vibrant capital skyline representing Delhi",
    testimonials: [
      {
        quote:
          "Pandit Krishna Sharma ji’s palm reading was amazing. Very accurate and helpful!",
        author: "Sneha Gupta, Delhi",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "I was confused about my next career move in Delhi—his hand analysis gave me immediate clarity.",
        author: "Vivek Malhotra, Delhi",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Calm, honest, and deeply knowledgeable. The best palm reading consultation I have had.",
        author: "Priya Sharma, Delhi",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildPalmReadingLocation({
    slug: "gurugram",
    name: "Gurugram",
    state: "Haryana",
    aboutDescription:
      "In fast-paced Gurugram, knowing your strengths and favorable timing helps you decide with confidence. Pandit Krishna Sharma offers detailed, confidential palm reading for professionals and families.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Corporate glass towers and metro representing Gurugram",
    testimonials: [
      {
        quote:
          "Sent palm photos from Gurugram and received an astonishingly accurate career and finance reading.",
        author: "Rajesh Kapoor, Gurugram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Confidential, punctual, and deeply insightful. His advice eased all my worries about the coming year.",
        author: "Nidhi Bansal, Gurugram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Practical remedies without any unnecessary rituals. Highly recommended across Gurugram.",
        author: "Karan Arora, Gurugram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildPalmReadingLocation({
    slug: "indirapuram",
    name: "Indirapuram",
    state: "Uttar Pradesh",
    aboutDescription:
      "Palm Reading offers a mirror to your potential, health tendencies, and relationships. In Indirapuram, Pandit Krishna Sharma provides warm, easy-to-follow guidance backed by decades of Vedic expertise.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Modern residential towers and metro representing Indirapuram",
    testimonials: [
      {
        quote:
          "Living in Indirapuram, booking a session with Pandit Ji was effortless and truly uplifting.",
        author: "Shweta Joshi, Indirapuram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "His insights about my son’s personality and academic strengths matched completely!",
        author: "Deepak Saxena, Indirapuram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Honest guidance, calm tone, and genuinely effective remedies for everyday harmony.",
        author: "Ritu Agarwal, Indirapuram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildPalmReadingLocation({
    slug: "bangalore",
    name: "Bangalore",
    state: "Karnataka",
    aboutDescription:
      "Palm Reading connects ancient intuition with modern clarity. For clients in Bangalore, Pandit Krishna Sharma delivers accurate online hand analysis covering career growth, marriage, and financial balance.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Modern tech skyline and metro line representing Bangalore",
    testimonials: [
      {
        quote:
          "Booked an online palm reading from Bangalore. Every detail about my career transitions was spot-on.",
        author: "Amit Verma, Bangalore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Very calm and balanced reading—no fear tactics, just clear insights and practical remedies.",
        author: "Kavita Nair, Bangalore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Shared photos of both hands on WhatsApp and got an incredibly thorough video consultation.",
        author: "Siddharth Rao, Bangalore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildPalmReadingLocation({
    slug: "faridabad",
    name: "Faridabad",
    state: "Haryana",
    aboutDescription:
      "Palm Reading uncovers the hidden patterns guiding your career, health, and family life. In Faridabad, Pandit Krishna Sharma provides authentic Samudrik Shastra insights with practical solutions.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Modern NCR skyline representing Faridabad",
    testimonials: [
      {
        quote:
          "Pandit Ji’s palm analysis helped me navigate a crucial business decision in Faridabad confidently.",
        author: "Harish Bhatia, Faridabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "His marriage line reading brought complete clarity and peace to our family.",
        author: "Sonal Khatri, Faridabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Simple, positive guidance with accurate timing predictions. Very grateful!",
        author: "Manoj Thakur, Faridabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildPalmReadingLocation({
    slug: "dehradun",
    name: "Dehradun",
    state: "Uttarakhand",
    aboutDescription:
      "Palm Reading is a sacred, reflective art that helps you walk your true path with serenity. In Dehradun, Pandit Krishna Sharma shares traditional hand-reading wisdom with warmth and clarity.",
    cityImage: "/services/city-hill-skyline.jpg",
    cityImageAlt: "Serene Himalayan foothill city skyline representing Dehradun",
    testimonials: [
      {
        quote:
          "Deeply spiritual yet completely practical palm reading. I felt heard and guided throughout.",
        author: "Alka Rawat, Dehradun",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Consulted him regarding my daughter’s career path. His insights were accurate and reassuring.",
        author: "Prashant Bisht, Dehradun",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Simple remedies and honest answers—our family in Dehradun trusts Pandit Ji wholeheartedly.",
        author: "Vandana Nautiyal, Dehradun",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildPalmReadingLocation({
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    aboutDescription:
      "In Mumbai, every decision counts toward big dreams and personal fulfillment. Pandit Krishna Sharma offers precise palm reading consultations to illuminate timing, opportunities, and inner strength.",
    cityImage: "/services/city-coastal-skyline.jpg",
    cityImageAlt: "Metropolitan coastal skyline representing Mumbai",
    testimonials: [
      {
        quote:
          "Incredible accuracy on my life and fate lines. Connected online from Mumbai and felt totally reassured.",
        author: "Tanvi Deshmukh, Mumbai",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "His palm reading timed my business breakthrough almost to the month. Truly remarkable!",
        author: "Arjun Singh, Mumbai",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Warm, confidential, and insightful guidance paired with very simple remedies.",
        author: "Rahul Mehta, Mumbai",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildPalmReadingLocation({
    slug: "pune",
    name: "Pune",
    state: "Maharashtra",
    aboutDescription:
      "Palm Reading offers thoughtful clarity for life’s important chapters. In Pune, Pandit Krishna Sharma helps students, professionals, and families discover their true potential through authentic hand analysis.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Modern Indian city skyline and metro representing Pune",
    testimonials: [
      {
        quote:
          "Every detail about my personality and family phase was spot-on, paired with simple remedies.",
        author: "Pooja Joshi, Pune",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "His palm reading helped me gain confidence before taking on a new leadership role in Pune.",
        author: "Nikhil Kulkarni, Pune",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Clear communication and deeply accurate readings—highly recommended for marriage and career clarity.",
        author: "Snehal Patil, Pune",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildPalmReadingLocation({
    slug: "indore",
    name: "Indore",
    state: "Madhya Pradesh",
    aboutDescription:
      "Palm Reading unites ancient Indian tradition with practical life direction. In Indore, Pandit Krishna Sharma guides individuals and families toward confidence, harmony, and future success.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Warm sunlit Indian cityscape and metro representing Indore",
    testimonials: [
      {
        quote:
          "Pandit Ji’s palm reading before our business expansion in Indore gave us immense clarity and faith.",
        author: "Gaurav Jain, Indore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Kind, patient, and very accurate. His remedies are simple and bring genuine positivity.",
        author: "Rachna Tiwari, Indore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Wonderful experience—every line and mount was explained clearly in easy language.",
        author: "Abhishek Dubey, Indore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
];

export const palmReadingLocationsBySlug = Object.fromEntries(
  palmReadingLocations.map((loc) => [loc.slug, loc]),
);

export function getPalmReadingLocationBySlug(slug = "") {
  return palmReadingLocationsBySlug[cityToSlug(slug)] || null;
}
