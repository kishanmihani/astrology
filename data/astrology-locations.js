const defaultVideoUrl = "https://www.youtube.com/embed/Zvt97BtYXgM?si=ONCThYD2XPyPjd8m";

export const ASTROLOGY_SERVICES_LIST = [
  { icon: "chart", label: "Birth Chart\nAnalysis", topic: "Birth Chart Analysis" },
  { icon: "briefcase", label: "Career & Job\nGuidance", topic: "Career & Job Guidance" },
  { icon: "heart", label: "Marriage\nCompatibility", topic: "Marriage Compatibility" },
  { icon: "hearts", label: "Love &\nRelationships", topic: "Love & Relationships" },
  { icon: "lotus", label: "Health &\nWellness", topic: "Health & Wellness" },
  { icon: "coins", label: "Financial\nGrowth", topic: "Financial Growth" },
  { icon: "graduation", label: "Education\nGuidance", topic: "Education Guidance" },
];

export const CONSULTATION_PROCESS_STEPS = [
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

export function cityToSlug(city = "") {
  return city
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getAstrologyLocationHref(city = "") {
  return `/astrology/${cityToSlug(city)}`;
}

function buildLocation({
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
    metaTitle: `Astrologer in ${name} | Pandit Krishna Sharma`,
    metaDescription: `Consult Pandit Krishna Sharma, renowned Vedic astrologer in ${name}, ${state}. Get accurate birth chart analysis, marriage compatibility, career guidance, and practical remedies online or onsite.`,
    hero: {
      eyebrow: "Astrologer in",
      title: name,
      subtitle: `Get Expert Astrology Guidance in ${name}`,
      description: `Discover solutions for your life with Pandit Krishna Sharma, renowned astrologer in ${name}.`,
      primaryAction: "Book Consultation",
      secondaryAction: "Chat on WhatsApp",
      quote: "Your Life\nOur Guidance",
      quoteAuthor: "— Pandit Krishna Sharma",
      image: "/services/astrology-hero-bg.jpg",
      imageAlt: `Pandit Krishna Sharma, Vedic astrologer in ${name}, with a glowing zodiac wheel`,
      cityBackdrop: cityImage,
    },
    servicesTitle: `Our Astrology Services in ${name}`,
    whyChoose: {
      title: "Why Choose Pandit Krishna Sharma?",
      image: "/services/astrology-why-art.jpg",
      imageAlt: "Glowing cosmic zodiac mandala floating above a hand",
      points: [
        "15+ Years of Experience in Astrology",
        "Personalized & Accurate Predictions",
        `Trusted by Thousands in ${name}`,
        "Simple & Practical Remedies",
        "Online & Onsite Consultation",
      ],
    },
    aboutCity: {
      title: `About ${name}`,
      description: aboutDescription,
      points: [
        "Local Consultation Available",
        `Convenient Location in ${name}`,
        "Online Consultation Also",
      ],
      image: cityImage,
      imageAlt: cityImageAlt,
    },
    testimonials,
    faq: {
      title: "Frequently Asked Questions",
      items: [
        {
          question: `What makes Pandit Krishna Sharma the best astrologer in ${name}?`,
          answer: `With 15+ years of Vedic astrology experience, Pandit Krishna Sharma delivers accurate Kundli readings, honest guidance, and simple, practical remedies trusted by thousands of families across ${name} and India.`,
        },
        {
          question: `Can I get astrology consultation online from ${name}?`,
          answer: `Yes. Clients in ${name} can easily book online consultations over phone call, video call, or WhatsApp—receiving the same detailed birth chart analysis and personalized remedies from home.`,
        },
        {
          question: "Which problems can be solved through astrology?",
          answer:
            "Vedic astrology helps bring clarity on career transitions, business decisions, marriage timing and compatibility, relationships, health cycles, financial stability, and education choices.",
        },
        {
          question: "Do you provide Vastu along with astrology?",
          answer:
            "Yes. Combined astrology and Vastu Shastra consultations are available so you can align both personal planetary cycles and your home or office energy for lasting balance.",
        },
        {
          question: `How to book an appointment in ${name}?`,
          answer: `Click any "Book Consultation" button on this page, share your name, phone number, and query, and you will be connected directly on WhatsApp to confirm your preferred ${name} onsite or online slot.`,
        },
      ],
    },
    closing: {
      title: `Book Your Astrology Consultation in ${name} Today`,
      subtitle: "Take the first step towards a better, brighter future.",
      buttonLabel: "Book Consultation Now",
    },
  };
}

export const astrologyLocations = [
  buildLocation({
    slug: "noida",
    name: "Noida",
    state: "Uttar Pradesh",
    aboutDescription:
      "Noida is a growing hub of opportunities and modern lifestyle. Our astrologer in Noida helps you bring positivity, success and harmony in your life with Vedic astrology solutions.",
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
          "His birth chart reading gave me exact timing for my job change in Sector 62. Simple remedies, genuine care.",
        author: "Rohit Verma, Noida",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Our family consulted him for marriage matching in Noida. His calm insights gave us complete peace of mind.",
        author: "Priya Mehta, Noida",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildLocation({
    slug: "ghaziabad",
    name: "Ghaziabad",
    state: "Uttar Pradesh",
    aboutDescription:
      "Ghaziabad blends strong family values with fast-growing business and residential communities. Our astrologer in Ghaziabad guides you with authentic Vedic insights for peace, progress and stability.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Modern skyline and metro line representing Ghaziabad",
    testimonials: [
      {
        quote:
          "Pandit Ji’s predictions about my business expansion in Ghaziabad were remarkably accurate and reassuring.",
        author: "Sandeep Tyagi, Ghaziabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Simple, practical remedies without any fear or heavy expenses. My family feels so much lighter and hopeful.",
        author: "Meenakshi Garg, Ghaziabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "We consulted him for Kundli matching and auspicious wedding dates. Truly a trusted guide in Ghaziabad.",
        author: "Ankur Chauhan, Ghaziabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildLocation({
    slug: "delhi",
    name: "Delhi",
    state: "Delhi NCR",
    aboutDescription:
      "Delhi is a vibrant capital rich in heritage, ambition and fast-paced life. Our astrologer in Delhi brings timeless Vedic wisdom to help you navigate career, relationships and prosperity with clarity.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Vibrant capital skyline representing Delhi",
    testimonials: [
      {
        quote:
          "I was going through a very tough phase in Delhi, and Pandit Ji’s suggestions opened new doors for me.",
        author: "Priya Sharma, Delhi",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Deep knowledge of Vedic astrology paired with a warm, modern approach. Highly recommended across South Delhi.",
        author: "Vivek Malhotra, Delhi",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "His remedies restored harmony at home and gave me clear direction for my career decision.",
        author: "Anjali Kapoor, Delhi",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildLocation({
    slug: "gurugram",
    name: "Gurugram",
    state: "Haryana",
    aboutDescription:
      "Gurugram is a dynamic corporate and startup hub full of ambitious professionals and families. Our astrologer in Gurugram offers clear Vedic guidance for career growth, balance and lasting success.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Corporate glass towers and metro representing Gurugram",
    testimonials: [
      {
        quote:
          "Between corporate stress and family decisions, Pandit Ji’s chart reading brought immediate clarity.",
        author: "Rajesh Kapoor, Gurugram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Booked an online astrology consultation from Cyber City—punctual, confidential, and remarkably accurate.",
        author: "Nidhi Bansal, Gurugram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "His career and financial remedies helped me choose the right timing to launch my venture.",
        author: "Karan Arora, Gurugram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildLocation({
    slug: "indirapuram",
    name: "Indirapuram",
    state: "Uttar Pradesh",
    aboutDescription:
      "Indirapuram is a thriving residential neighborhood known for modern families and active community life. Our astrologer in Indirapuram helps you find harmony, confidence and positivity through Vedic astrology.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Modern residential towers and metro representing Indirapuram",
    testimonials: [
      {
        quote:
          "Living in Indirapuram, it was so convenient to connect with Pandit Ji. His advice truly transformed our home peace.",
        author: "Shweta Joshi, Indirapuram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Every detail about my son’s education path was accurate and gave us confidence during board exams.",
        author: "Deepak Saxena, Indirapuram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Honest, patient, and genuinely helpful—best Vedic astrology consultation I have experienced in NCR.",
        author: "Ritu Agarwal, Indirapuram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildLocation({
    slug: "bangalore",
    name: "Bangalore",
    state: "Karnataka",
    aboutDescription:
      "Bangalore is India’s leading technology and innovation hub with fast-moving careers and global lifestyles. Our astrologer in Bangalore provides authentic Vedic guidance tailored for modern life and clarity.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Modern tech skyline and metro line representing Bangalore",
    testimonials: [
      {
        quote:
          "Calm, honest, and deeply knowledgeable. Our family’s marriage matching consultation was wonderful.",
        author: "Kavita Nair, Bangalore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Very accurate predictions and simple remedies that fit easily into my busy IT schedule in Bangalore.",
        author: "Amit Verma, Bangalore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Consulted Pandit Ji online before moving roles. His planetary timing advice was spot-on!",
        author: "Siddharth Rao, Bangalore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildLocation({
    slug: "faridabad",
    name: "Faridabad",
    state: "Haryana",
    aboutDescription:
      "Faridabad is a prominent industrial and residential city with strong community roots. Our astrologer in Faridabad delivers practical Vedic remedies to support business progress, family harmony and peace.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Modern NCR skyline representing Faridabad",
    testimonials: [
      {
        quote:
          "Pandit Ji guided our family through a difficult business transition in Faridabad with complete honesty.",
        author: "Harish Bhatia, Faridabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "His marriage compatibility session answered every doubt we had. Grateful for his calm wisdom.",
        author: "Sonal Khatri, Faridabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Simple, effective Vedic remedies that brought real positivity and stability to our household.",
        author: "Manoj Thakur, Faridabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildLocation({
    slug: "dehradun",
    name: "Dehradun",
    state: "Uttarakhand",
    aboutDescription:
      "Dehradun is a serene valley city known for spirituality, education and peaceful living. Our astrologer in Dehradun combines authentic Jyotish wisdom with practical guidance for growth and inner balance.",
    cityImage: "/services/city-hill-skyline.jpg",
    cityImageAlt: "Serene Himalayan foothill city skyline representing Dehradun",
    testimonials: [
      {
        quote:
          "Pandit Krishna Sharma ji’s guidance felt deeply spiritual yet completely practical for everyday life.",
        author: "Alka Rawat, Dehradun",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Consulted him regarding my daughter’s higher studies abroad. His insights gave us clarity and peace.",
        author: "Prashant Bisht, Dehradun",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Trusted by our entire family in Dehradun for auspicious timings and yearly Kundli reviews.",
        author: "Vandana Nautiyal, Dehradun",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildLocation({
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    aboutDescription:
      "Mumbai is India’s city of dreams, driven by resilience, ambition and relentless energy. Our astrologer in Mumbai helps you align timing, career moves and personal peace with Vedic astrology solutions.",
    cityImage: "/services/city-coastal-skyline.jpg",
    cityImageAlt: "Metropolitan coastal skyline representing Mumbai",
    testimonials: [
      {
        quote:
          "His birth chart reading pinpointed the right time for my business launch. Grateful for his remedies.",
        author: "Arjun Singh, Mumbai",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Pandit Ji’s guidance changed my life. His astrology and Vastu remedies are truly effective and practical.",
        author: "Rahul Mehta, Mumbai",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Connected online from Bandra—detailed analysis, zero superstition, and deeply reassuring advice.",
        author: "Tanvi Deshmukh, Mumbai",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildLocation({
    slug: "pune",
    name: "Pune",
    state: "Maharashtra",
    aboutDescription:
      "Pune unites rich cultural heritage with thriving education, IT and business opportunities. Our astrologer in Pune offers personalized Vedic astrology readings to bring clarity, stability and growth.",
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
          "His career reading gave me confidence to transition into leadership in Pune. Truly grateful!",
        author: "Nikhil Kulkarni, Pune",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Clear communication and authentic Vedic calculations. Highly trusted for marriage consultations.",
        author: "Snehal Patil, Pune",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildLocation({
    slug: "indore",
    name: "Indore",
    state: "Madhya Pradesh",
    aboutDescription:
      "Indore is a vibrant commercial and cultural center known for tradition and progress. Our astrologer in Indore helps families and entrepreneurs unlock positivity, prosperity and harmony through Jyotish.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Warm sunlit Indian cityscape and metro representing Indore",
    testimonials: [
      {
        quote:
          "Consulted Pandit Ji before opening our new showroom in Indore. His guidance brought tremendous confidence.",
        author: "Gaurav Jain, Indore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Warm, respectful, and very insightful. His remedies are simple enough for anyone to follow daily.",
        author: "Rachna Tiwari, Indore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Our whole family relies on Pandit Ji’s annual astrology predictions for major life decisions.",
        author: "Abhishek Dubey, Indore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
];

export const astrologyLocationsBySlug = Object.fromEntries(
  astrologyLocations.map((loc) => [loc.slug, loc]),
);

export function getAstrologyLocationBySlug(slug = "") {
  return astrologyLocationsBySlug[cityToSlug(slug)] || null;
}
