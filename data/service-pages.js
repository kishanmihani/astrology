export const SERVICE_ROUTES = {
  vastu: "/vastu",
  astrology: "/astrology",
  "palm-reading": "/palm-reading",
};

export function getServiceHref(title = "") {
  const normalized = title.toLowerCase();
  if (normalized.includes("vastu")) return SERVICE_ROUTES.vastu;
  if (normalized.includes("palm")) return SERVICE_ROUTES["palm-reading"];
  if (normalized.includes("astrology") || normalized.includes("jyotish")) {
    return SERVICE_ROUTES.astrology;
  }
  return "#contact";
}

export const serviceDropdownItems = [
  { label: "Astrology", href: "/astrology", description: "Birth chart, career & life predictions" },
  { label: "Vastu Consultation", href: "/vastu", description: "Home, flat, office & energy harmony" },
  { label: "Palm Reading", href: "/palm-reading", description: "Detailed hand analysis & guidance" },
];

const sharedCities = [
  "Noida",
  "Ghaziabad",
  "Delhi",
  "Gurugram",
  "Indirapuram",
  "Bangalore",
  "Faridabad",
  "Dehradun",
  "Mumbai",
  "Pune",
  "Indore",
];

const defaultVideoUrl = "https://www.youtube.com/embed/Zvt97BtYXgM?si=ONCThYD2XPyPjd8m";

export const servicePages = {
  vastu: {
    slug: "vastu",
    topicName: "Vastu Consultation",
    metaTitle: "Vastu Consultation | Pandit Krishna Sharma",
    metaDescription:
      "Get expert Vastu solutions for your home, office and business with Pandit Krishna Sharma. Practical remedies for positive energy, balance and prosperity.",
    hero: {
      eyebrow: "Vastu Consultation",
      title: "VASTU",
      subtitle: "Create Positive Energy,\nBring Prosperity",
      description:
        "Get expert Vastu solutions for your home, office and business, and invite happiness, success and good health into your life.",
      primaryAction: "Book Your Consultation",
      secondaryAction: "Chat on WhatsApp",
      quote: "Good Vastu\nBrings Peace\nand Prosperity.",
      quoteAuthor: "— Pandit Krishna Sharma",
      image: "/services/vastu-hero-bg.jpg",
      imageAlt: "Pandit Krishna Sharma with a glowing golden house and Vastu compass",
    },
    servicesSection: {
      title: "Our Vastu Services",
      items: [
        { icon: "home", label: "Home\nVastu" },
        { icon: "building", label: "Flat\nVastu" },
        { icon: "utensils", label: "Kitchen\nVastu" },
        { icon: "door", label: "Main Door\nVastu" },
        { icon: "bed", label: "Sleeping Direction\nVastu" },
        { icon: "lotus", label: "Remedies &\nSolutions" },
      ],
    },
    whyChoose: {
      title: "Why Choose Our Vastu Services?",
      image: "/services/vastu-why-art.jpg",
      imageAlt: "Illuminated traditional home inside a golden Vastu mandala",
      points: [
        "Expert Guidance from Experienced Vastu Consultant",
        "Personalised Remedies for Positive Energy",
        "Balanced Living & Better Life",
        "Trusted by Thousands of Clients",
        "Online & Offline Consultation",
      ],
    },
    citiesSection: {
      title: "Vastu Consultant Across India",
      cities: sharedCities,
      buttonLabel: "Book Consultation in Your City",
    },
    process: {
      title: "Our Consultation Process",
      steps: [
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
          description: "Share your space and requirements.",
        },
        {
          number: "03",
          icon: "star",
          title: "Get Personalised Solution",
          description: "Receive expert Vastu remedies.",
        },
      ],
    },
    testimonials: {
      title: "Video & Text Testimonials",
      items: [
        {
          quote: "Pandit Krishna Sharma ji’s Vastu advice brought positive changes in my home.",
          author: "Priya Mehta, Noida",
          rating: 5,
          image: "/services/testimonial-thumb.jpg",
          videoUrl: defaultVideoUrl,
        },
        {
          quote: "After following his simple office Vastu corrections, our team energy and sales improved noticeably.",
          author: "Rajesh Kapoor, Gurugram",
          rating: 5,
          image: "/services/testimonial-thumb.jpg",
          videoUrl: defaultVideoUrl,
        },
        {
          quote: "No demolition needed at all—practical remedies that brought real peace to our new flat.",
          author: "Anjali Verma, Delhi",
          rating: 5,
          image: "/services/testimonial-thumb.jpg",
          videoUrl: defaultVideoUrl,
        },
      ],
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What is Vastu and why is it important?",
          answer:
            "Vastu Shastra is the ancient Indian science of architecture and directional harmony that aligns living and working spaces with natural energies for peace, health, and prosperity.",
        },
        {
          question: "Can Vastu bring prosperity?",
          answer:
            "Yes. Aligning key zones such as the main entrance, kitchen, workspaces, and sleeping areas helps remove energy blockages and supports growth, harmony, and financial stability.",
        },
        {
          question: "Which direction is best for bedroom?",
          answer:
            "The southwest direction is generally considered ideal for the master bedroom, with the head facing south or east during sleep for restful energy and stability.",
        },
        {
          question: "How to correct Vastu defects?",
          answer:
            "Most Vastu imbalances can be addressed without structural changes using simple directional adjustments, lighting, colors, element balancing, and traditional remedies.",
        },
        {
          question: "Do you provide online consultation?",
          answer:
            "Yes. You can share your floor plan, compass directions, and photos online via WhatsApp or video call for a detailed Vastu analysis from anywhere in India or abroad.",
        },
      ],
    },
    closing: {
      title: "Bring Balance, Happiness and Prosperity with Vastu",
      subtitle: "Consult Pandit Krishna Sharma for expert Vastu guidance.",
      buttonLabel: "Book Consultation",
    },
  },

  "palm-reading": {
    slug: "palm-reading",
    topicName: "Palm Reading",
    metaTitle: "Palm Reading Expert | Pandit Krishna Sharma",
    metaDescription:
      "Discover the secrets of your hand with expert palm reading by Pandit Krishna Sharma. Deep insights into personality, career, relationships and future.",
    hero: {
      eyebrow: "Palm Reading Expert",
      title: "Palm Reading",
      subtitle: "Discover the Secrets\nof Your Hand",
      description:
        "Get deep insights into your personality, career, relationships and future with expert palm reading by Pandit Krishna Sharma.",
      primaryAction: "Book Your Consultation",
      secondaryAction: "Chat on WhatsApp",
      quote: "Your Palm\nholds the key\nto your Future.",
      quoteAuthor: "— Pandit Krishna Sharma",
      image: "/services/palm-hero-bg.jpg",
      imageAlt: "Pandit Krishna Sharma with a glowing golden palm inside a zodiac mandala",
    },
    servicesSection: {
      title: "Our Palm Reading Services",
      items: [
        { icon: "brain", label: "Personality\nAnalysis" },
        { icon: "briefcase", label: "Career & Life\nPath" },
        { icon: "hearts", label: "Marriage &\nRelationships" },
        { icon: "lotus", label: "Health &\nWellness" },
        { icon: "coins", label: "Financial\nGrowth" },
        { icon: "sun", label: "Future\nPredictions" },
      ],
    },
    whyChoose: {
      title: "Why Choose Our Palm Reading Services?",
      image: "/services/palm-why-art.jpg",
      imageAlt: "Glowing golden hand displaying palm lines inside a cosmic mandala",
      points: [
        "Accurate & Detailed Palm Analysis",
        "Personalised Guidance",
        "Traditional & Scientific Approach",
        "Confidential & Professional Consultation",
        "Online & Offline Options",
      ],
    },
    citiesSection: {
      title: "Palm Reading Expert Across India",
      cities: sharedCities,
      buttonLabel: "Book Consultation in Your City",
    },
    process: {
      title: "Our Consultation Process",
      steps: [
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
      ],
    },
    testimonials: {
      title: "Video & Text Testimonials",
      items: [
        {
          quote: "Pandit Krishna Sharma ji’s palm reading was amazing. Very accurate and helpful!",
          author: "Sneha Gupta, Delhi",
          rating: 5,
          image: "/services/testimonial-thumb.jpg",
          videoUrl: defaultVideoUrl,
        },
        {
          quote: "His reading gave me clarity about my career switch and upcoming opportunities. Truly reassuring.",
          author: "Vikram Malhotra, Noida",
          rating: 5,
          image: "/services/testimonial-thumb.jpg",
          videoUrl: defaultVideoUrl,
        },
        {
          quote: "Every detail about my personality and family phase was spot-on, paired with simple remedies.",
          author: "Pooja Joshi, Pune",
          rating: 5,
          image: "/services/testimonial-thumb.jpg",
          videoUrl: defaultVideoUrl,
        },
      ],
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What does palm reading reveal?",
          answer:
            "Palm reading examines your major lines, mounts, and hand shape to reveal natural strengths, emotional patterns, career inclinations, relationship dynamics, and upcoming life phases.",
        },
        {
          question: "Can I book an online palm reading?",
          answer:
            "Yes. Simply share clear, well-lit photographs of both palms on WhatsApp and book your preferred call or video session slot.",
        },
        {
          question: "What details are required?",
          answer:
            "Clear photos of both your right and left palms along with your dominant hand and the specific questions you would like guidance on are all that is needed.",
        },
        {
          question: "Do you provide consultation in Noida?",
          answer:
            "Yes. In-person consultations are available in Noida as well as online consultations for clients across India and worldwide.",
        },
        {
          question: "How accurate is palm reading?",
          answer:
            "When performed with traditional Samudrik Shastra knowledge and years of experience, palm reading offers remarkably insightful guidance about tendencies, timing, and practical choices.",
        },
      ],
    },
    closing: {
      title: "Take the First Step Towards a Brighter Future",
      subtitle: "Get expert Palm Reading guidance from Pandit Krishna Sharma.",
      buttonLabel: "Book Consultation",
    },
  },

  astrology: {
    slug: "astrology",
    topicName: "Astrology Consultation",
    metaTitle: "Vedic Astrology Consultation | Pandit Krishna Sharma",
    metaDescription:
      "Get accurate Vedic astrology predictions, birth chart analysis and practical remedies for career, marriage, health and finance with Pandit Krishna Sharma.",
    hero: {
      eyebrow: "Ancient Wisdom. Modern Guidance.",
      title: "Astrology",
      subtitle: "Discover the Cosmic Guidance\nfor a Better Tomorrow",
      description:
        "Get accurate predictions, expert solutions and positive energy in your life with Pandit Krishna Sharma.",
      primaryAction: "Book Your Consultation",
      secondaryAction: "Chat on WhatsApp",
      quote: "Stars Guide...\nWe Help You\nGrow....",
      quoteAuthor: "— Pandit Krishna Sharma",
      image: "/services/astrology-hero-bg.jpg",
      imageAlt: "Pandit Krishna Sharma with a glowing golden Vedic zodiac wheel and planets",
    },
    servicesSection: {
      title: "Our Astrology Services",
      items: [
        { icon: "chart", label: "Birth Chart\nAnalysis" },
        { icon: "briefcase", label: "Career & Job\nGuidance" },
        { icon: "heart", label: "Marriage\nCompatibility" },
        { icon: "hearts", label: "Love &\nRelationships" },
        { icon: "lotus", label: "Health &\nWellness" },
        { icon: "coins", label: "Financial\nGrowth" },
        { icon: "graduation", label: "Education\nGuidance" },
      ],
    },
    whyChoose: {
      title: "Why Choose Our Astrology Services?",
      image: "/services/astrology-why-art.jpg",
      imageAlt: "Hand holding a luminous golden and violet cosmic zodiac mandala",
      points: [
        "Personalised & Accurate Predictions",
        "Traditional Vedic Astrology Wisdom",
        "Simple & Practical Guidance",
        "Confidential & Professional Consultation",
        "Online & Offline Options",
      ],
    },
    citiesSection: {
      title: "Astrology Consultant Across India",
      cities: sharedCities,
      buttonLabel: "Book Consultation in Your City",
    },
    process: {
      title: "Our Consultation Process",
      steps: [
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
      ],
    },
    testimonials: {
      title: "Video & Text Testimonials",
      items: [
        {
          quote: "Pandit Krishna Sharma ji’s guidance changed my life. Very accurate and supportive.",
          author: "Neha Sharma, Noida",
          rating: 5,
          image: "/services/testimonial-thumb.jpg",
          videoUrl: defaultVideoUrl,
        },
        {
          quote: "His birth chart reading pinpointed the right time for my business launch. Grateful for his remedies.",
          author: "Arjun Singh, Mumbai",
          rating: 5,
          image: "/services/testimonial-thumb.jpg",
          videoUrl: defaultVideoUrl,
        },
        {
          quote: "Calm, honest, and deeply knowledgeable. Our family’s marriage matching consultation was wonderful.",
          author: "Kavita Nair, Bangalore",
          rating: 5,
          image: "/services/testimonial-thumb.jpg",
          videoUrl: defaultVideoUrl,
        },
      ],
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What are the benefits of astrology consultation?",
          answer:
            "A Vedic astrology consultation offers clarity on life direction, favorable timing for major decisions, relationship harmony, career growth, and simple remedies to ease challenging periods.",
        },
        {
          question: "Can I book an online astrology consultation?",
          answer:
            "Yes. Online consultations are available via phone, video call, or WhatsApp for clients across India and worldwide.",
        },
        {
          question: "What details are required for consultation?",
          answer:
            "Please share your date of birth, exact time of birth, and place of birth along with the main questions you wish to discuss.",
        },
        {
          question: "Do you provide Vastu along with astrology?",
          answer:
            "Yes. Combined astrology and Vastu consultations are available for a holistic view of both personal planetary cycles and your home or workspace energy.",
        },
        {
          question: "How does astrology help in life?",
          answer:
            "Astrology acts as a compass—helping you understand strengths, prepare calmly for transitions, choose auspicious timings, and take practical, positive steps forward.",
        },
      ],
    },
    closing: {
      title: "Take the First Step Towards a Brighter Future",
      subtitle: "Consult Pandit Krishna Sharma for expert astrology guidance.",
      buttonLabel: "Book Consultation",
    },
  },
};
