// Internationalization - English + Bengali translations
export type Locale = "en" | "bn";

export const translations = {
  en: {
    // Brand
    brandName: "Study Next Malaysia",
    tagline: "Your Gateway to Malaysian Higher Education",

    // Navigation
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      universities: "Universities",
      process: "Process",
      blog: "Blog",
      contact: "Contact",
      login: "Login",
      register: "Get Started",
      dashboard: "Dashboard",
      logout: "Logout",
    },

    // Hero
    hero: {
      badge: "Bangladesh's Premium Education Consultancy",
      title: "Your Gateway to",
      titleHighlight: "Malaysian Higher Education",
      subtitle:
        "Personalized mentorship and end-to-end support — from application to arrival. No templates. No shortcuts. Just results.",
      ctaPrimary: "Book Free Consultation",
      ctaSecondary: "Explore Universities",
      stats: {
        students: "Students Placed",
        rating: "Average Rating",
        universities: "Partner Universities",
        visaSuccess: "Visa Success Rate",
      },
    },

    // About
    about: {
      badge: "About Us",
      title: "Built by Scholars,",
      titleHighlight: "Made for Students",
      description:
        "Study Next Malaysia is a premium education consultancy founded by internationally-experienced academics who have walked the same path as the students they guide. Unlike large agencies, we provide dedicated one-on-one mentorship — every student receives direct, personalized attention from their assigned counselor.",
      mission: "Our Mission",
      missionText:
        "To empower every Bangladeshi student with the knowledge, strategy, and documentation needed to compete for admissions at Malaysia's finest universities — regardless of financial background.",
      vision: "Our Vision",
      visionText:
        "To become Bangladesh's most trusted Malaysian education consultancy — known not just for admissions, but for building entire academic careers through long-term mentorship.",
      features: {
        mentorship: "One-on-one personalized mentorship",
        transparent: "Transparent process and honest guidance",
        scholarship: "Scholarship-first approach",
        support: "End-to-end support",
      },
    },

    // Services
    services: {
      badge: "Our Services",
      title: "End-to-End Academic Support",
      subtitle:
        "From your first inquiry to the moment you land at your Malaysian university — and beyond — we provide comprehensive support at every stage.",
      items: {
        undergraduate: {
          title: "Undergraduate Admissions",
          desc: "Comprehensive assistance for students aiming to pursue bachelor's degrees in Malaysia.",
        },
        masters: {
          title: "Master's Programs",
          desc: "Strategic guidance for graduate admissions across Malaysian public and private universities.",
        },
        phd: {
          title: "PhD Programs",
          desc: "End-to-end doctoral program support with research proposal guidance and supervisor matching.",
        },
        visa: {
          title: "Visa Assistance",
          desc: "Complete Malaysian student visa application support with 96% approval rate.",
        },
        documents: {
          title: "Document Preparation",
          desc: "Professional SOP, CV, and document preparation that meets Malaysian university standards.",
        },
        scholarship: {
          title: "Scholarship Guidance",
          desc: "Identify and apply for Malaysian government and university-specific scholarships.",
        },
      },
      learnMore: "Learn More",
    },

    // Universities
    universities: {
      badge: "Universities",
      title: "Premier Malaysian Universities",
      subtitle:
        "We partner with top-ranked Malaysian universities across Kuala Lumpur, Penang, Johor, and Selangor — each with dedicated focus on Bangladeshi applicants' eligibility.",
      apply: "Apply Now",
      viewDetails: "View Details",
      tuitionFrom: "Tuition from",
      perYear: "/year",
      popular: "Popular",
      featured: "Featured",
      ranking: "Ranking",
      students: "Students",
      viewAll: "View All Universities",
    },

    // Process
    process: {
      badge: "How It Works",
      title: "Your 6-Step Path to Malaysia",
      subtitle:
        "A proven, structured process designed to take you from initial inquiry to confirmed admission and visa approval — with clarity and confidence at every step.",
      steps: [
        {
          title: "Free Consultation",
          desc: "Meet your counselor. Share your academic background, goals, and budget for a personalized action plan — no obligations.",
        },
        {
          title: "Profile Assessment",
          desc: "We evaluate your GPA, IELTS score, and career goals to gauge your competitiveness and identify opportunities.",
        },
        {
          title: "University Shortlist",
          desc: "Receive a curated list of target, match, and safety Malaysian universities tailored to your profile.",
        },
        {
          title: "Document Preparation",
          desc: "SOP, CV, reference letters, and all application materials are crafted, reviewed, and finalized.",
        },
        {
          title: "Application Filing",
          desc: "We submit applications on your behalf, track their status, and communicate with universities.",
        },
        {
          title: "Visa & Pre-Departure",
          desc: "Full visa filing support, mock interviews, and a comprehensive pre-departure orientation.",
        },
      ],
    },

    // Testimonials
    testimonials: {
      badge: "Success Stories",
      title: "From Bangladesh to Malaysia",
      subtitle: "Join thousands of students who turned their study abroad dreams into reality.",
    },

    // Contact
    contact: {
      badge: "Get in Touch",
      title: "Start Your Journey Today",
      subtitle:
        "We offer a free initial consultation session — no obligations, no pressure. Our team will respond within 24 hours.",
      name: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      message: "Your Message",
      send: "Send Message",
      callUs: "Call Us",
      emailUs: "Email Us",
      visitUs: "Visit Us",
      hours: "Working Hours",
    },

    // Auth
    auth: {
      loginTitle: "Welcome Back",
      loginSubtitle: "Sign in to your Study Next Malaysia account",
      registerTitle: "Create Your Account",
      registerSubtitle: "Start your journey to studying in Malaysia",
      email: "Email Address",
      password: "Password",
      confirmPassword: "Confirm Password",
      fullName: "Full Name",
      phone: "Phone Number",
      forgotPassword: "Forgot password?",
      noAccount: "Don't have an account?",
      haveAccount: "Already have an account?",
      signIn: "Sign In",
      signUp: "Create Account",
      orContinue: "or continue with",
      agreeToTerms: "I agree to the Terms of Service and Privacy Policy",
    },

    // Footer
    footer: {
      description:
        "Your Dream. Our Mission. Empowering Bangladeshi students to achieve their dreams of studying at Malaysia's finest universities with personalized, expert guidance.",
      quickLinks: "Quick Links",
      services: "Services",
      contact: "Contact Info",
      rights: "All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
    },
  },

  bn: {
    brandName: "স্টাডি নেক্সট মালয়েশিয়া",
    tagline: "মালয়েশিয়ার উচ্চ শিক্ষার পথে আপনার পথপ্রদর্শক",

    nav: {
      home: "হোম",
      about: "আমাদের সম্পর্কে",
      services: "সেবাসমূহ",
      universities: "বিশ্ববিদ্যালয়",
      process: "প্রক্রিয়া",
      blog: "ব্লগ",
      contact: "যোগাযোগ",
      login: "লগইন",
      register: "শুরু করুন",
      dashboard: "ড্যাশবোর্ড",
      logout: "লগআউট",
    },

    hero: {
      badge: "বাংলাদেশের প্রিমিয়াম এডুকেশন কনসালটেন্সি",
      title: "মালয়েশিয়ার উচ্চ শিক্ষার",
      titleHighlight: "পথে আপনার গেটওয়ে",
      subtitle:
        "ব্যক্তিগত মেন্টরশিপ এবং সম্পূর্ণ সাপোর্ট — আবেদন থেকে মালয়েশিয়ায় পৌঁছানো পর্যন্ত। কোনো টেমপ্লেট নয়, কোনো শর্টকাট নয়। শুধু ফলাফল।",
      ctaPrimary: "ফ্রি কনসালটেশন বুক করুন",
      ctaSecondary: "বিশ্ববিদ্যালয় দেখুন",
      stats: {
        students: "শিক্ষার্থী প্রেরিত",
        rating: "গড় রেটিং",
        universities: "পার্টনার বিশ্ববিদ্যালয়",
        visaSuccess: "ভিসা সফলতার হার",
      },
    },

    about: {
      badge: "আমাদের সম্পর্কে",
      title: "পণ্ডিতদের দ্বারা নির্মিত,",
      titleHighlight: "শিক্ষার্থীদের জন্য তৈরি",
      description:
        "স্টাডি নেক্সট মালয়েশিয়া একটি প্রিমিয়াম এডুকেশন কনসালটেন্সি যা আন্তর্জাতিক অভিজ্ঞতাসম্পন্ন শিক্ষাবিদদের দ্বারা প্রতিষ্ঠিত। বড় এজেন্সিগুলোর মতো নয়, আমরা প্রতিটি শিক্ষার্থীকে এক-অন-ওয়ান মেন্টরশিপ প্রদান করি।",
      mission: "আমাদের মিশন",
      missionText:
        "প্রতিটি বাংলাদেশি শিক্ষার্থীকে মালয়েশিয়ার সেরা বিশ্ববিদ্যালয়গুলোতে ভর্তির জন্য প্রয়োজনীয় জ্ঞান, কৌশল এবং ডকুমেন্টেশন দিয়ে ক্ষমতায়ন করা।",
      vision: "আমাদের ভিশন",
      visionText:
        "বাংলাদেশের সবচেয়ে বিশ্বস্ত মালয়েশিয়ান এডুকেশন কনসালটেন্সি হওয়া — শুধু ভর্তি নয়, দীর্ঘমেয়াদী মেন্টরশিপের মাধ্যমে সম্পূর্ণ একাডেমিক ক্যারিয়ার গড়ে তোলার জন্য পরিচিত হওয়া।",
      features: {
        mentorship: "এক-অন-ওয়ান ব্যক্তিগত মেন্টরশিপ",
        transparent: "স্বচ্ছ প্রক্রিয়া ও সৎ পরামর্শ",
        scholarship: "স্কলারশিপ-ফার্স্ট অ্যাপ্রোচ",
        support: "সম্পূর্ণ সাপোর্ট",
      },
    },

    services: {
      badge: "আমাদের সেবাসমূহ",
      title: "সম্পূর্ণ একাডেমিক সাপোর্ট",
      subtitle:
        "আপনার প্রথম ইনকয়ারি থেকে মালয়েশিয়ার বিশ্ববিদ্যালয়ে পৌঁছানো পর্যন্ত — প্রতিটি ধাপে আমরা সহায়তা প্রদান করি।",
      items: {
        undergraduate: {
          title: "আন্ডারগ্র্যাজুয়েট ভর্তি",
          desc: "মালয়েশিয়ায় ব্যাচেলর ডিগ্রির জন্য শিক্ষার্থীদের সম্পূর্ণ সহায়তা।",
        },
        masters: {
          title: "মাস্টার্স প্রোগ্রাম",
          desc: "মালয়েশিয়ার সরকারি ও বেসরকারি বিশ্ববিদ্যালয়ে গ্র্যাজুয়েট ভর্তির কৌশলগত পরামর্শ।",
        },
        phd: {
          title: "পিএইচডি প্রোগ্রাম",
          desc: "রিসার্চ প্রপোজাল এবং সুপারভাইজার ম্যাচিং সহ সম্পূর্ণ ডক্টরাল সাপোর্ট।",
        },
        visa: {
          title: "ভিসা সহায়তা",
          desc: "৯৬% অনুমোদন হার সহ সম্পূর্ণ মালয়েশিয়ান স্টুডেন্ট ভিসা সাপোর্ট।",
        },
        documents: {
          title: "ডকুমেন্ট প্রস্তুতি",
          desc: "মালয়েশিয়ান বিশ্ববিদ্যালয়ের মান অনুযায়ী প্রফেশনাল SOP এবং CV প্রস্তুত।",
        },
        scholarship: {
          title: "স্কলারশিপ গাইডেন্স",
          desc: "মালয়েশিয়ান সরকারি ও বিশ্ববিদ্যালয়-নির্দিষ্ট স্কলারশিপের জন্য আবেদন।",
        },
      },
      learnMore: "বিস্তারিত জানুন",
    },

    universities: {
      badge: "বিশ্ববিদ্যালয়",
      title: "প্রিমিয়াম মালয়েশিয়ান বিশ্ববিদ্যালয়",
      subtitle:
        "কুয়ালালামপুর, পেনাং, জোহর এবং সেলাঙ্গরে অবস্থিত শীর্ষস্থানীয় মালয়েশিয়ান বিশ্ববিদ্যালয়ের সাথে আমরা পার্টনার।",
      apply: "এখনই আবেদন করুন",
      viewDetails: "বিস্তারিত দেখুন",
      tuitionFrom: "টিউশন শুরু",
      perYear: "/বছর",
      popular: "জনপ্রিয়",
      featured: "ফিচার্ড",
      ranking: "র‍্যাংকিং",
      students: "শিক্ষার্থী",
      viewAll: "সব বিশ্ববিদ্যালয় দেখুন",
    },

    process: {
      badge: "যেভাবে কাজ করে",
      title: "মালয়েশিয়ায় যাওয়ার ৬-ধাপের পথ",
      subtitle:
        "একটি প্রমাণিত, স্ট্রাকচার্ড প্রক্রিয়া যা আপনাকে প্রাথমিক ইনকয়ারি থেকে ভর্তি ও ভিসা অনুমোদন পর্যন্ত নিয়ে যায়।",
      steps: [
        {
          title: "ফ্রি কনসালটেশন",
          desc: "আপনার কাউন্সেলরের সাথে দেখা করুন। ব্যক্তিগত অ্যাকশন প্ল্যানের জন্য একাডেমিক ব্যাকগ্রাউন্ড শেয়ার করুন।",
        },
        {
          title: "প্রোফাইল মূল্যায়ন",
          desc: "আমরা আপনার GPA, IELTS স্কোর এবং ক্যারিয়ার লক্ষ্য মূল্যায়ন করি আপনার প্রতিযোগিতার সম্ভাবনা বোঝার জন্য।",
        },
        {
          title: "বিশ্ববিদ্যালয় শর্টলিস্ট",
          desc: "আপনার প্রোফাইল অনুযায়ী টার্গেট, ম্যাচ এবং সেফটি মালয়েশিয়ান বিশ্ববিদ্যালয়ের তালিকা পান।",
        },
        {
          title: "ডকুমেন্ট প্রস্তুতি",
          desc: "SOP, CV, রেফারেন্স লেটার এবং সমস্ত আবেদন সামগ্রী প্রস্তুত, পর্যালোচনা ও চূড়ান্ত করা হয়।",
        },
        {
          title: "আবেদন দাখিল",
          desc: "আমরা আপনার হয়ে আবেদন জমা দিই, স্ট্যাটাস ট্র্যাক করি এবং বিশ্ববিদ্যালয়ের সাথে যোগাযোগ করি।",
        },
        {
          title: "ভিসা ও প্রি-ডিপার্চার",
          desc: "সম্পূর্ণ ভিসা সাপোর্ট, মক ইন্টারভিউ এবং প্রি-ডিপার্চার অরিয়েন্টেশন।",
        },
      ],
    },

    testimonials: {
      badge: "সাফল্যের গল্প",
      title: "বাংলাদেশ থেকে মালয়েশিয়া",
      subtitle: "হাজার হাজার শিক্ষার্থী যারা তাদের স্টাডি অ্যাব্রোড স্বপ্ন বাস্তবে পরিণত করেছে তাদের সাথে যুক্ত হন।",
    },

    contact: {
      badge: "যোগাযোগ করুন",
      title: "আজই আপনার যাত্রা শুরু করুন",
      subtitle:
        "আমরা একটি ফ্রি প্রাথমিক কনসালটেশন সেশন অফার করি — কোনো বাধ্যবাধকতা নেই। আমাদের টিম ২৪ ঘন্টার মধ্যে সাড়া দেবে।",
      name: "পূর্ণ নাম",
      email: "ইমেইল ঠিকানা",
      phone: "ফোন নম্বর",
      message: "আপনার বার্তা",
      send: "বার্তা পাঠান",
      callUs: "কল করুন",
      emailUs: "ইমেইল করুন",
      visitUs: "আমাদের সাথে দেখা করুন",
      hours: "কাজের সময়",
    },

    auth: {
      loginTitle: "স্বাগতম",
      loginSubtitle: "আপনার স্টাডি নেক্সট মালয়েশিয়া অ্যাকাউন্টে সাইন ইন করুন",
      registerTitle: "অ্যাকাউন্ট তৈরি করুন",
      registerSubtitle: "মালয়েশিয়ায় পড়ার যাত্রা শুরু করুন",
      email: "ইমেইল ঠিকানা",
      password: "পাসওয়ার্ড",
      confirmPassword: "পাসওয়ার্ড নিশ্চিত করুন",
      fullName: "পূর্ণ নাম",
      phone: "ফোন নম্বর",
      forgotPassword: "পাসওয়ার্ড ভুলে গেছেন?",
      noAccount: "অ্যাকাউন্ট নেই?",
      haveAccount: "ইতিমধ্যে অ্যাকাউন্ট আছে?",
      signIn: "সাইন ইন",
      signUp: "অ্যাকাউন্ট তৈরি করুন",
      orContinue: "অথবা চালিয়ে যান",
      agreeToTerms: "আমি সেবার শর্তাবলী এবং গোপনীয়তা নীতিতে সম্মত",
    },

    footer: {
      description:
        "আপনার স্বপ্ন। আমাদের মিশন। বাংলাদেশি শিক্ষার্থীদের মালয়েশিয়ার সেরা বিশ্ববিদ্যালয়ে পড়ার স্বপ্ন পূরণে ব্যক্তিগত, বিশেষজ্ঞ গাইডেন্স।",
      quickLinks: "দ্রুত লিংক",
      services: "সেবাসমূহ",
      contact: "যোগাযোগের তথ্য",
      rights: "সর্বস্বত্ব সংরক্ষিত।",
      privacy: "গোপনীয়তা নীতি",
      terms: "সেবার শর্তাবলী",
    },
  },
} as const;

export type TranslationKey = typeof translations.en;
