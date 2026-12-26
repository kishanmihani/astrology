import { cityToSlug } from "./astrology-locations";

const defaultVideoUrl = "https://www.youtube.com/embed/Zvt97BtYXgM?si=ONCThYD2XPyPjd8m";

export const VASTU_SERVICES_LIST = [
  { icon: "home", label: "Home\nVastu", topic: "Home Vastu" },
  { icon: "building", label: "Flat\nVastu", topic: "Flat Vastu" },
  { icon: "utensils", label: "Kitchen\nVastu", topic: "Kitchen Vastu" },
  { icon: "door", label: "Main Door\nVastu", topic: "Main Door Vastu" },
  { icon: "bed", label: "Sleeping Direction\nVastu", topic: "Sleeping Direction Vastu" },
  { icon: "lotus", label: "Remedies &\nSolutions", topic: "Vastu Remedies & Solutions" },
];

export const VASTU_PROCESS_STEPS = [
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
];

export function getVastuLocationHref(city = "") {
  return `/vastu/${cityToSlug(city)}`;
}

function buildVastuLocation({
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
    metaTitle: `Vastu Consultant in ${name} | Pandit Krishna Sharma`,
    metaDescription: `Consult Pandit Krishna Sharma, expert Vastu consultant in ${name}, ${state}. Get practical Vastu solutions for homes, flats, offices and businesses without demolition—available online and onsite.`,
    hero: {
      eyebrow: "Vastu Consultant in",
      title: name,
      subtitle: `Get Expert Vastu Guidance in ${name}`,
      description: `Create positive energy, peace and prosperity in your home or office with Pandit Krishna Sharma, renowned Vastu consultant in ${name}.`,
      primaryAction: "Book Consultation",
      secondaryAction: "Chat on WhatsApp",
      quote: "Good Vastu\nBrings Peace\nand Prosperity.",
      quoteAuthor: "— Pandit Krishna Sharma",
      image: "/services/vastu-hero-bg.jpg",
      imageAlt: `Pandit Krishna Sharma, Vastu consultant in ${name}, with a glowing golden house and Vastu compass`,
      cityBackdrop: cityImage,
    },
    servicesTitle: `Our Vastu Services in ${name}`,
    whyChoose: {
      title: "Why Choose Our Vastu Services?",
      image: "/services/vastu-why-art.jpg",
      imageAlt: "Illuminated traditional home inside a golden Vastu mandala",
      points: [
        "15+ Years of Experience in Vastu Shastra",
        "Practical, Non-Demolition Remedies",
        `Trusted by Thousands of Families in ${name}`,
        "Balanced Living, Peace & Prosperity",
        "Online & Onsite Consultation",
      ],
    },
    aboutCity: {
      title: `About ${name}`,
      description: aboutDescription,
      points: [
        "Home, Flat & Office Visits",
        `Convenient Consultation in ${name}`,
        "Online Floor Plan Analysis Also",
      ],
      image: cityImage,
      imageAlt: cityImageAlt,
    },
    testimonials,
    faq: {
      title: "Frequently Asked Questions",
      items: [
        {
          question: `Who is the best Vastu consultant in ${name}?`,
          answer: `With 15+ years of traditional Vastu Shastra experience, Pandit Krishna Sharma provides accurate directional analysis and practical, non-demolition remedies trusted by thousands of homes and businesses in ${name}.`,
        },
        {
          question: `Can I get an online Vastu consultation from ${name}?`,
          answer: `Yes. Clients in ${name} can share their floor plan, compass directions, and photos over WhatsApp for a detailed online Vastu analysis via phone or video call.`,
        },
        {
          question: "Can Vastu defects be fixed without demolition?",
          answer:
            "In most homes, flats, and offices, Vastu imbalances can be corrected without structural changes using directional adjustments, lighting, colors, element balancing, and simple traditional remedies.",
        },
        {
          question: "Do you provide Vastu for both homes and offices?",
          answer:
            "Yes. We provide complete Vastu guidance for independent houses, apartments, flats, kitchens, main entrances, bedrooms, offices, shops, and commercial spaces.",
        },
        {
          question: `How do I book a Vastu consultation in ${name}?`,
          answer: `Click any "Book Consultation" button on this page, enter your name, phone number, and requirement, and you will be connected directly on WhatsApp to confirm your ${name} onsite or online slot.`,
        },
      ],
    },
    closing: {
      title: `Book Your Vastu Consultation in ${name} Today`,
      subtitle: "Bring balance, happiness and prosperity to your space.",
      buttonLabel: "Book Consultation Now",
    },
  };
}

export const vastuLocations = [
  buildVastuLocation({
    slug: "noida",
    name: "Noida",
    state: "Uttar Pradesh",
    aboutDescription:
      "Noida is a fast-growing city of modern apartments, villas and commercial hubs. Our Vastu consultant in Noida helps align your home and workspace with positive energy for peace, health and prosperity.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Modern skyline and metro line representing Noida",
    testimonials: [
      {
        quote:
          "Pandit Krishna Sharma ji’s Vastu advice brought positive changes in my home in Noida.",
        author: "Priya Mehta, Noida",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "We consulted him before moving into our new Sector 137 flat. Zero demolition and wonderful energy throughout.",
        author: "Rohit Verma, Noida",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "After correcting our office seating and main entrance as per his advice, team harmony improved noticeably.",
        author: "Neha Sharma, Noida",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildVastuLocation({
    slug: "ghaziabad",
    name: "Ghaziabad",
    state: "Uttar Pradesh",
    aboutDescription:
      "Ghaziabad brings together established family homes, high-rise flats and thriving businesses. Our Vastu consultant in Ghaziabad delivers practical remedies to invite harmony, stability and growth.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Modern skyline and metro line representing Ghaziabad",
    testimonials: [
      {
        quote:
          "His simple kitchen and main-door Vastu corrections transformed the vibe of our Ghaziabad home.",
        author: "Meenakshi Garg, Ghaziabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Pandit Ji visited our factory and office in Ghaziabad. Very practical advice with no unnecessary expenses.",
        author: "Sandeep Tyagi, Ghaziabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Easy, clear floor-plan review that helped us finalize our new family residence with complete confidence.",
        author: "Ankur Chauhan, Ghaziabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildVastuLocation({
    slug: "delhi",
    name: "Delhi",
    state: "Delhi NCR",
    aboutDescription:
      "Delhi’s builder floors, bungalows and bustling commercial spaces each have unique energy needs. Our Vastu consultant in Delhi combines ancient Vastu Shastra with practical solutions for modern living.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Vibrant capital skyline representing Delhi",
    testimonials: [
      {
        quote:
          "No demolition needed at all—practical remedies that brought real peace to our new Delhi flat.",
        author: "Anjali Verma, Delhi",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Our South Delhi showroom saw a remarkable shift in positivity after following Pandit Ji’s entrance remedies.",
        author: "Vivek Malhotra, Delhi",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Thorough, calm, and honest guidance. He explained every direction logically for our family home.",
        author: "Priya Sharma, Delhi",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildVastuLocation({
    slug: "gurugram",
    name: "Gurugram",
    state: "Haryana",
    aboutDescription:
      "Gurugram is a premier corporate hub filled with luxury high-rises and ambitious offices. Our Vastu consultant in Gurugram helps create balanced workspaces and peaceful homes without breaking walls.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Corporate glass towers and metro representing Gurugram",
    testimonials: [
      {
        quote:
          "After following his simple office Vastu corrections, our team energy and sales improved noticeably.",
        author: "Rajesh Kapoor, Gurugram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Booked a flat Vastu check before signing our Gurugram apartment. Saved us so much confusion and stress.",
        author: "Nidhi Bansal, Gurugram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Modern, scientific explanation of directional energy with remedies that fit seamlessly into our interior design.",
        author: "Karan Arora, Gurugram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildVastuLocation({
    slug: "indirapuram",
    name: "Indirapuram",
    state: "Uttar Pradesh",
    aboutDescription:
      "Indirapuram is a lively residential hub known for high-rise societies and warm family communities. Our Vastu consultant in Indirapuram offers simple flat and home remedies for lasting harmony.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Modern residential towers and metro representing Indirapuram",
    testimonials: [
      {
        quote:
          "Pandit Ji checked our Indirapuram society flat and suggested easy placements that made the home feel brighter.",
        author: "Shweta Joshi, Indirapuram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "His sleeping-direction and study-table tips helped our kids focus better and sleep more peacefully.",
        author: "Deepak Saxena, Indirapuram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Genuine, affordable, and zero fear-based advice. Truly the best Vastu consultant in Indirapuram.",
        author: "Ritu Agarwal, Indirapuram",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildVastuLocation({
    slug: "bangalore",
    name: "Bangalore",
    state: "Karnataka",
    aboutDescription:
      "Bangalore blends modern tech workspaces, apartments and green residential neighborhoods. Our Vastu consultant in Bangalore provides logical, practical guidance for both homes and startups.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Modern tech skyline and metro line representing Bangalore",
    testimonials: [
      {
        quote:
          "Shared our apartment floor plan online from Whitefield—detailed analysis and very practical corrections.",
        author: "Amit Verma, Bangalore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Pandit Ji guided our home office setup with clear reasoning. Work feels much calmer and more productive.",
        author: "Kavita Nair, Bangalore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Simple remedies without disturbing our interiors. Our entire family in Bangalore is deeply grateful.",
        author: "Siddharth Rao, Bangalore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildVastuLocation({
    slug: "faridabad",
    name: "Faridabad",
    state: "Haryana",
    aboutDescription:
      "Faridabad combines strong industrial roots with expanding residential sectors. Our Vastu consultant in Faridabad helps homeowners and business owners restore balance, peace and financial flow.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Modern NCR skyline representing Faridabad",
    testimonials: [
      {
        quote:
          "His Vastu corrections for our industrial unit in Faridabad brought smoother operations and positive morale.",
        author: "Harish Bhatia, Faridabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "We remodeled our kitchen slightly based on his guidance and noticed a wonderful peace in the family.",
        author: "Sonal Khatri, Faridabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Clear, respectful, and effective Vastu advice without forcing costly structural changes.",
        author: "Manoj Thakur, Faridabad",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildVastuLocation({
    slug: "dehradun",
    name: "Dehradun",
    state: "Uttarakhand",
    aboutDescription:
      "Dehradun is a serene valley city ideal for peaceful family living, villas and retreats. Our Vastu consultant in Dehradun harmonizes your plot, house and natural surroundings for lasting well-being.",
    cityImage: "/services/city-hill-skyline.jpg",
    cityImageAlt: "Serene Himalayan foothill city skyline representing Dehradun",
    testimonials: [
      {
        quote:
          "Before starting house construction in Dehradun, Pandit Ji reviewed our plot and plan—best decision we made.",
        author: "Prashant Bisht, Dehradun",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Simple, natural remedies that matched the calm energy of our home in the hills.",
        author: "Alka Rawat, Dehradun",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Honest guidance on main entrance, water zones, and bedrooms. Trusted by our entire family in Dehradun.",
        author: "Vandana Nautiyal, Dehradun",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildVastuLocation({
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    aboutDescription:
      "Mumbai’s compact apartments and high-energy offices benefit greatly from smart directional alignment. Our Vastu consultant in Mumbai delivers practical, space-friendly remedies with zero demolition.",
    cityImage: "/services/city-coastal-skyline.jpg",
    cityImageAlt: "Metropolitan coastal skyline representing Mumbai",
    testimonials: [
      {
        quote:
          "In a compact Mumbai apartment, demolition isn’t possible. Pandit Ji’s easy remedies worked wonders!",
        author: "Tanvi Deshmukh, Mumbai",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Pandit Ji’s astrology and Vastu remedies are truly effective and practical for our business office.",
        author: "Rahul Mehta, Mumbai",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Very clear online floor-plan review with actionable tips we could apply immediately.",
        author: "Arjun Singh, Mumbai",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildVastuLocation({
    slug: "pune",
    name: "Pune",
    state: "Maharashtra",
    aboutDescription:
      "Pune blends cultural warmth with thriving residential townships and IT parks. Our Vastu consultant in Pune helps align homes, flats and offices to support health, growth and harmony.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Modern Indian city skyline and metro representing Pune",
    testimonials: [
      {
        quote:
          "We consulted Pandit Ji for our new row house in Pune. Every room feels balanced, bright, and welcoming.",
        author: "Nikhil Kulkarni, Pune",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Thoughtful, practical Vastu tips with zero superstition. Our family sleep and peace improved noticeably.",
        author: "Pooja Joshi, Pune",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Detailed video consultation for our flat layout—simple steps that made a big difference.",
        author: "Snehal Patil, Pune",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
  buildVastuLocation({
    slug: "indore",
    name: "Indore",
    state: "Madhya Pradesh",
    aboutDescription:
      "Indore is a growing hub of traditional homes, modern colonies and booming commerce. Our Vastu consultant in Indore offers clear Vastu Shastra guidance to bring prosperity and positive energy.",
    cityImage: "/services/city-metro-skyline.jpg",
    cityImageAlt: "Warm sunlit Indian cityscape and metro representing Indore",
    testimonials: [
      {
        quote:
          "Consulted Pandit Ji before launching our new showroom in Indore. The energy and footfall have been amazing.",
        author: "Gaurav Jain, Indore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Simple directional corrections for our kitchen and pooja room brought real harmony at home.",
        author: "Rachna Tiwari, Indore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
      {
        quote:
          "Warm, knowledgeable, and practical—our family trusts him for every home and business Vastu check.",
        author: "Abhishek Dubey, Indore",
        rating: 5,
        image: "/services/testimonial-thumb.jpg",
        videoUrl: defaultVideoUrl,
      },
    ],
  }),
];

export const vastuLocationsBySlug = Object.fromEntries(
  vastuLocations.map((loc) => [loc.slug, loc]),
);

export function getVastuLocationBySlug(slug = "") {
  return vastuLocationsBySlug[cityToSlug(slug)] || null;
}
