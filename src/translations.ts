export interface TranslationSet {
  nav: {
    features: string;
    challenges: string;
    benefits: string;
    howItWorks: string;
    security: string;
    roadmap: string;
    launch: string;
    switchLang: string;
  };
  hero: {
    titlePart1: string;
    titlePart2: string;
    subtitle: string;
    ctaRequest: string;
    ctaDoctor: string;
    ctaLearnMore: string;
    trustBadge: string;
    activeDoctors: string;
    avgResponse: string;
  };
  challenges: {
    sectionTitle: string;
    sectionSubtitle: string;
    solvedTitle: string;
    ch1Title: string;
    ch1Desc: string;
    ch2Title: string;
    ch2Desc: string;
    ch3Title: string;
    ch3Desc: string;
    ch4Title: string;
    ch4Desc: string;
    ch5Title: string;
    ch5Desc: string;
  };
  benefits: {
    sectionTitle: string;
    sectionSubtitle: string;
    patients: {
      title: string;
      desc: string;
      bullets: string[];
    };
    doctors: {
      title: string;
      desc: string;
      bullets: string[];
    };
    hospitals: {
      title: string;
      desc: string;
      bullets: string[];
    };
    investors: {
      title: string;
      desc: string;
      bullets: string[];
    };
  };
  howItWorks: {
    sectionTitle: string;
    sectionSubtitle: string;
    steps: {
      title: string;
      desc: string;
    }[];
  };
  features: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: {
      title: string;
      desc: string;
      badge?: string;
    }[];
  };
  whyDifferent: {
    sectionTitle: string;
    sectionSubtitle: string;
    traditional: string;
    ourPlatform: string;
    aspects: {
      title: string;
      traditional: string;
      our: string;
    }[];
  };
  security: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: {
      title: string;
      desc: string;
    }[];
  };
  roadmap: {
    sectionTitle: string;
    sectionSubtitle: string;
    phases: {
      title: string;
      location: string;
      desc: string;
    }[];
  };
  whyChoose: {
    sectionTitle: string;
    traditionalTitle: string;
    traditionalSteps: string[];
    traditionalSummary: string;
    platformTitle: string;
    platformSteps: string[];
    platformSummary: string;
    calloutTitle: string;
    calloutDesc: string;
  };
  patientBenefits: {
    sectionTitle: string;
    cards: {
      title: string;
      desc: string;
    }[];
    quoteTitle: string;
    quoteDesc: string;
  };
  cta: {
    title: string;
    subtitle: string;
    button: string;
  };
  footer: {
    desc: string;
    columns: {
      title: string;
      links: { label: string; href: string }[];
    }[];
    rights: string;
  };
}

export const translations: Record<"en" | "ar", TranslationSet> = {
  en: {
    nav: {
      features: "Features",
      challenges: "Challenges Solved",
      benefits: "Who Benefits",
      howItWorks: "How It Works",
      security: "Security",
      roadmap: "Roadmap",
      launch: "Launch App",
      switchLang: "العربية",
    },
    hero: {
      titlePart1: "Medical Expertise...",
      titlePart2: "Available Anytime.",
      subtitle: "2nd Opinion connects patients with qualified medical specialists to obtain trusted medical second opinions securely online. Empowering patients, supporting doctors, and strengthening healthcare.",
      ctaRequest: "Request a Second Opinion",
      ctaDoctor: "Join as a Doctor",
      ctaLearnMore: "Learn More",
      trustBadge: "Trusted by 10,000+ Patients Globally",
      activeDoctors: "500+ Verified Specialists",
      avgResponse: "24-48h Response Time",
    },
    challenges: {
      sectionTitle: "The Challenges We Are Solving",
      sectionSubtitle: "Bridging the gap between medical expertise and clinical need with elegant, professional technology solutions.",
      solvedTitle: "Our Practical Response",
      ch1Title: "Opportunity for New Doctors",
      ch1Desc: "Many newly graduated doctors experience difficulty finding opportunities to practice and gain experience. 2nd Opinion allows doctors to continue practicing professionally by reviewing real medical cases remotely.",
      ch2Title: "Reassurance & Certainty",
      ch2Desc: "Patients sometimes want reassurance before making important medical decisions. The platform gives patients access to additional specialist opinions regardless of location.",
      ch3Title: "Flexible Institutional Support",
      ch3Desc: "Healthcare organizations and investors often need flexible access to qualified specialists. 2nd Opinion creates a digital network of verified specialists that can complement traditional healthcare services.",
      ch4Title: "Continuous Clinical Practice",
      ch4Desc: "Continuous medical practice is important for maintaining professional knowledge. Reviewing medical cases helps doctors remain engaged with current clinical thinking and medical developments.",
      ch5Title: "Remote Patient Accessibility",
      ch5Desc: "Access to specialists can be difficult for patients living in remote areas. Our secure platform completely removes geographical barriers, bringing elite medical counsel directly to their screens.",
    },
    benefits: {
      sectionTitle: "Who Benefits from 2nd Opinion?",
      sectionSubtitle: "A cohesive healthcare ecosystem designed to add substantial value for every participant.",
      patients: {
        title: "Patients",
        desc: "Gain ultimate peace of mind and take control of your health journey with direct access to top tier clinicians.",
        bullets: [
          "Trusted second opinions from verified specialists",
          "Faster access without travel or waitlists",
          "Secure and private patient portal",
          "Easy upload of medical reports & lab results",
          "Support for DICOM medical imaging",
          "Direct follow-up questions with your physician",
        ],
      },
      doctors: {
        title: "Doctors",
        desc: "Maximize your clinical impact and unlock flexible, rewarding professional opportunities from anywhere.",
        bullets: [
          "Additional professional income via remote case reviews",
          "Flexible working hours that suit your schedule",
          "Build your global professional reputation",
          "Earn recognition, peer awards & ratings",
          "Secure blockchain-ready digital certificates",
          "Stay highly engaged with active clinical practice",
        ],
      },
      hospitals: {
        title: "Hospitals & Clinics",
        desc: "Expand your clinical capacity and complement existing services with a secure digital network.",
        bullets: [
          "Instant access to a flexible specialist network",
          "Digital cross-collaboration between medical teams",
          "Substantially higher patient satisfaction and trust",
        ],
      },
      investors: {
        title: "Healthcare Investors",
        desc: "Invest in high-yield, highly scalable modern digital healthcare infrastructure.",
        bullets: [
          "Scalable digital healthcare infrastructure with global reach",
          "Access to a vast network of medical specialists",
          "Advanced technology-enabled modern healthcare services",
        ],
      },
    },
    howItWorks: {
      sectionTitle: "How It Works",
      sectionSubtitle: "An elegant, seamless 6-step workflow designed for efficiency, clarity, and precision.",
      steps: [
        {
          title: "Upload Reports",
          desc: "Securely upload your medical files, lab tests, prescriptions, or imaging data to our encrypted portal.",
        },
        {
          title: "Select Specialty",
          desc: "Choose the relevant medical specialty or department that fits your specific condition or concerns.",
        },
        {
          title: "Match with Doctor",
          desc: "Select a specific verified specialist of your choice or allow our system to automatically pair you.",
        },
        {
          title: "Clinical Case Review",
          desc: "A highly qualified specialist thoroughly examines your medical records, reports, and clinical history.",
        },
        {
          title: "Receive Opinion",
          desc: "The specialist submits a comprehensive, easy-to-understand second opinion report straight to your account.",
        },
        {
          title: "Follow-Up & Rate",
          desc: "Ask clarification questions, access supplementary resources, and rate your specialist's experience.",
        },
      ],
    },
    features: {
      sectionTitle: "Platform Features",
      sectionSubtitle: "A comprehensive digital suite built to provide a world-class experience for patients and medical staff.",
      items: [
        {
          title: "Patient Portal",
          desc: "A clean dashboard for patients to manage cases, view past reports, and consult with specialists.",
          badge: "Patient-First",
        },
        {
          title: "Doctor Portal",
          desc: "Custom workstation for specialists to review clinical cases, write structured opinions, and track earnings.",
          badge: "Clinical Hub",
        },
        {
          title: "Admin Dashboard",
          desc: "A centralized control center for verifying medical licenses, managing case escalations, and auditing data.",
          badge: "Enterprise",
        },
        {
          title: "Medical File Upload",
          desc: "Highly optimized, secure document uploader supporting PDFs, JPEG, scans, and laboratory reports.",
        },
        {
          title: "Medical Imaging (DICOM)",
          desc: "Full browser-based viewer supporting high-resolution MRI, CT scans, and X-Ray visualization.",
          badge: "Advanced",
        },
        {
          title: "Secure Messaging",
          desc: "End-to-end encrypted messaging channels for secure clarify-and-answer interactions.",
        },
        {
          title: "Stripe Payments",
          desc: "Flawless, secure international payments, localized currency pricing, and invoice generation.",
        },
        {
          title: "Doctor Wallet",
          desc: "Automated payouts, billing dashboards, and transparent commission summaries for medical experts.",
        },
        {
          title: "Professional Ratings",
          desc: "Patient-driven, transparent rating system to build physician trust and credibility.",
        },
        {
          title: "Digital Certificates",
          desc: "Verifiable certificates of medical contribution issued to participating specialists.",
        },
        {
          title: "Leaderboards",
          desc: "Peer ranking systems based on turnaround speed, report depth, and patient satisfaction.",
        },
        {
          title: "Doctor of the Month",
          desc: "Spotlighting elite medical experts for outstanding contributions and flawless patient care.",
          badge: "Featured",
        },
        {
          title: "Smart Notifications",
          desc: "Instant SMS, email, and push notifications for urgent case updates and new reports.",
        },
        {
          title: "Advanced Analytics",
          desc: "Comprehensive dashboards tracking response times, case densities, and user satisfaction.",
        },
        {
          title: "AI-Ready Architecture",
          desc: "Advanced data pipelines structured for future AI medical summaries and preliminary case routing.",
          badge: "Next-Gen",
        },
        {
          title: "Cloud Infrastructure",
          desc: "Enterprise-grade, auto-scaling cloud setup designed to comply with HIPAA and global regulations.",
          badge: "Secure",
        },
      ],
    },
    whyDifferent: {
      sectionTitle: "Why 2nd Opinion is Different",
      sectionSubtitle: "Compare how our modern digital approach transforms traditional medical consultations.",
      traditional: "Traditional Consultation",
      ourPlatform: "2nd Opinion Platform",
      aspects: [
        {
          title: "Accessibility",
          traditional: "Limited to local geography & clinics",
          our: "Direct access to top global specialists",
        },
        {
          title: "Appointment Wait times",
          traditional: "Weeks or months of waiting",
          our: "Guaranteed review in 24 - 48 hours",
        },
        {
          title: "Digital Records",
          traditional: "Fragmented physical papers & CDs",
          our: "Unified, secure digital health vault",
        },
        {
          title: "Doctor Reputation",
          traditional: "Word of mouth or opaque reviews",
          our: "Verified licenses & transparent ratings",
        },
        {
          title: "Cost Transparency",
          traditional: "Hidden fees and complex insurance",
          our: "Clear flat pricing per case review",
        },
        {
          title: "Convenience",
          traditional: "Requires travel, time off work, & waiting rooms",
          our: "100% remote, secure digital platform",
        },
        {
          title: "Communication",
          traditional: "One-off visit, hard to ask follow-ups",
          our: "Dedicated follow-up messaging channel",
        },
      ],
    },
    security: {
      sectionTitle: "Uncompromising Medical Security",
      sectionSubtitle: "We treat medical privacy with the absolute highest level of technical discipline and regulatory rigor.",
      items: [
        {
          title: "Military-Grade Encryption",
          desc: "All health data is encrypted at rest using AES-256 and in transit using secure TLS 1.3 tunnels.",
        },
        {
          title: "HIPAA & GDPR Privacy",
          desc: "Fully aligned with strict international health privacy regulations and sovereign data compliance frameworks.",
        },
        {
          title: "Immutable Audit Logs",
          desc: "Every file upload, doctor review, and report access is immutably logged to ensure complete accountability.",
        },
        {
          title: "Role-Based Permissions",
          desc: "Strictly enforced security boundaries. Medical records are only accessible to the matching authorized doctor.",
        },
        {
          title: "Secure Isolated Storage",
          desc: "Diagnostic medical reports and sensitive medical imaging are stored in secure, isolated storage buckets.",
        },
        {
          title: "Rigorous Board Verification",
          desc: "Every physician must pass active state medical license verification and clinical background checks.",
        },
      ],
    },
    roadmap: {
      sectionTitle: "Future Roadmap",
      sectionSubtitle: "Our strategic journey towards globalizing trusted medical wisdom and enhancing accessibility.",
      phases: [
        {
          title: "Phase 1: Local Foundations",
          location: "Jordan",
          desc: "Establishing pilot programs, onboarding elite Jordanian specialists, and validating local healthcare systems.",
        },
        {
          title: "Phase 2: Regional Expansion",
          location: "Middle East",
          desc: "Scaling operations across the GCC and Levant region, integrating Arabic-first regional support & hospital partners.",
        },
        {
          title: "Phase 3: Global Reach",
          location: "Worldwide",
          desc: "Partnering with leading medical centers in the USA, Europe, and Asia to create a truly borderless specialist platform.",
        },
        {
          title: "Phase 4: Intelligent Augmentation",
          location: "AI-Assisted Healthcare",
          desc: "Deploying secure, state-of-the-art AI pre-routing and automated medical translation to streamline specialist workflows.",
        },
        {
          title: "Phase 5: Seamless Ecosystems",
          location: "Hospital Integrations",
          desc: "Direct integration with major Electronic Health Record (EHR) databases for instant clinical history fetching.",
        },
      ],
    },
    whyChoose: {
      sectionTitle: "Why Patients Choose 2nd Opinion",
      traditionalTitle: "Traditional Process",
      traditionalSteps: [
        "Search for a famous specialist",
        "Wait days or weeks for an appointment",
        "Travel to the clinic",
        "Pay consultation fees",
        "Perform additional laboratory tests or imaging",
        "Return to the clinic for another consultation"
      ],
      traditionalSummary: "More transportation... More waiting... More time away from work... More expenses...",
      platformTitle: "2nd Opinion Experience",
      platformSteps: [
        "Upload your medical reports securely",
        "Choose your preferred specialist or allow the platform to recommend one",
        "Receive expert medical review remotely",
        "Answer follow-up questions through the platform if needed",
        "Receive your written second opinion online"
      ],
      platformSummary: "Save time... Reduce travel... Access qualified specialists from anywhere... Stay informed before making important healthcare decisions...",
      calloutTitle: "Your treating physician remains an important part of your healthcare journey.",
      calloutDesc: "2nd Opinion is designed to provide an additional professional medical opinion that can help patients make informed decisions together with their healthcare providers."
    },
    patientBenefits: {
      sectionTitle: "Benefits for Patients",
      cards: [
        {
          title: "Expert Access",
          desc: "Access qualified specialists regardless of geographical location."
        },
        {
          title: "Save Time",
          desc: "Avoid unnecessary travel and reduce the number of clinic visits whenever a remote review is appropriate."
        },
        {
          title: "Reduce Expenses",
          desc: "Lower transportation and related costs compared with multiple clinic visits."
        },
        {
          title: "Convenience",
          desc: "Upload reports and communicate securely from your home."
        },
        {
          title: "More Confidence",
          desc: "Receive an additional specialist opinion before making important medical decisions."
        },
        {
          title: "Secure Medical Records",
          desc: "All reports remain encrypted and accessible through your secure patient portal."
        }
      ],
      quoteTitle: "Better access to medical expertise should not require multiple visits, unnecessary travel, or long waiting periods.",
      quoteDesc: "2nd Opinion brings trusted medical expertise closer to every patient."
    },
    cta: {
      title: "Ready to experience trusted medical expertise?",
      subtitle: "Join thousands of patients and elite doctors already shaping the future of digital healthcare.",
      button: "Launch 2nd Opinion",
    },
    footer: {
      desc: "An innovative digital ecosystem bridging clinical expertise and patients globally, ensuring trusted, fast, and secure second opinions.",
      columns: [
        {
          title: "Platform",
          links: [
            { label: "Features", href: "#features" },
            { label: "How It Works", href: "#how-it-works" },
            { label: "Security First", href: "#security" },
          ],
        },
        {
          title: "Company",
          links: [
            { label: "About Us", href: "#" },
            { label: "Roadmap", href: "#roadmap" },
            { label: "Join as Doctor", href: "#hero" },
          ],
        },
        {
          title: "Legal & Support",
          links: [
            { label: "Privacy Policy", href: "#" },
            { label: "Terms of Service", href: "#" },
            { label: "Contact Support", href: "#" },
          ],
        },
      ],
      rights: "© 2026 2nd Opinion. All Rights Reserved.",
    },
  },
  ar: {
    nav: {
      features: "المميزات",
      challenges: "التحديات التي نحلها",
      benefits: "من يستفيد",
      howItWorks: "كيف يعمل",
      security: "الأمان",
      roadmap: "خارطة الطريق",
      launch: "ابدأ الآن",
      switchLang: "English",
    },
    hero: {
      titlePart1: "الخبرة الطبية...",
      titlePart2: "بين يديك في أي وقت.",
      subtitle: "يربط 2nd Opinion المرضى بأطباء أخصائيين مؤهلين للحصول على آراء طبية ثانية موثوقة وآمنة عبر الإنترنت. لتمكين المرضى، ودعم الأطباء، وتعزيز كفاءة الرعاية الصحية.",
      ctaRequest: "اطلب رأياً طبياً ثانياً",
      ctaDoctor: "انضم كطبيب أخصائي",
      ctaLearnMore: "اكتشف المزيد",
      trustBadge: "موضع ثقة أكثر من 10,000 مريض عالمياً",
      activeDoctors: "+500 طبيب أخصائي معتمد",
      avgResponse: "24-48 ساعة وقت الاستجابة",
    },
    challenges: {
      sectionTitle: "التحديات التي نقوم بحلها",
      sectionSubtitle: "سد الفجوة بين الخبرة الطبية والاحتياجات السريرية باستخدام حلول تكنولوجية أنيقة واحترافية.",
      solvedTitle: "استجابتنا العملية",
      ch1Title: "فرص للأطباء الخريجين",
      ch1Desc: "يواجه العديد من الأطباء حديثي التخرج صعوبة في العثور على فرص لممارسة المهنة واكتساب الخبرة. تتيح منصة 2nd Opinion للأطباء الاستمرار في الممارسة المهنية من خلال مراجعة الحالات الطبية الحقيقية عن بُعد.",
      ch2Title: "الطمأنينة واليقين",
      ch2Desc: "يرغب المرضى أحياناً في الحصول على طمأنينة إضافية قبل اتخاذ قرارات طبية مصيرية. تمنح المنصة المرضى إمكانية الوصول إلى آراء أخصائيين إضافيين بغض النظر عن موقعهم الجغرافي.",
      ch3Title: "دعم مؤسسي مرن",
      ch3Desc: "غالباً ما تحتاج مؤسسات الرعاية الصحية والمستثمرون إلى وصول مرن إلى الأخصائيين المؤهلين. تبني منصة 2nd Opinion شبكة رقمية من الأخصائيين المعتمدين لتكملة الخدمات الطبية التقليدية.",
      ch4Title: "الممارسة الطبية المستمرة",
      ch4Desc: "تعد الممارسة الطبية المستمرة أمراً بالغ الأهمية للحفاظ على المعرفة المهنية. تساعد مراجعة الحالات الطبية الأطباء على البقاء على اتصال دائم بالفكر السريري الحديث والتطورات الطبية.",
      ch5Title: "الوصول للمرضى في المناطق النائية",
      ch5Desc: "قد يكون من الصعب على المرضى المقيمين في المناطق البعيدة الوصول إلى الأطباء الأخصائيين. تتغلب منصتنا الآمنة تماماً على الحواجز الجغرافية لتقديم الاستشارات النخبوية مباشرة إلى شاشاتهم.",
    },
    benefits: {
      sectionTitle: "من يستفيد من منصة 2nd Opinion؟",
      sectionSubtitle: "منظومة رعاية صحية متكاملة مصممة لتقديم قيمة جوهرية لكل مشارك.",
      patients: {
        title: "المرضى",
        desc: "احصل على الطمأنينة التامة وتحكّم برحلتك العلاجية مع إمكانية الوصول المباشر لنخبة من الأطباء الأخصائيين.",
        bullets: [
          "آراء طبية ثانية موثوقة من أطباء أخصائيين معتمدين",
          "وصول أسرع للاستشارة دون عناء السفر أو قوائم الانتظار Long waitlists",
          "بوابة مريض آمنة ومشفرة بالكامل للحفاظ على الخصوصية",
          "تحميل سهل للتقارير الطبية ونتائج الفحوصات المخبرية",
          "دعم كامل لصور الأشعة والملفات الطبية بصيغة DICOM",
          "إمكانية طرح أسئلة متابعة واستفسارات إضافية على طبيبك المعالج",
        ],
      },
      doctors: {
        title: "الأطباء",
        desc: "ضاعف من تأثيرك الطبي واستفد من فرص مهنية مرنة ومجزية من أي مكان في العالم.",
        bullets: [
          "دخل مهني إضافي من خلال مراجعة الحالات الطبية عن بُعد",
          "ساعات عمل مرنة بالكامل تناسب جدولك وأسلوب حياتك",
          "ابنِ سمعتك المهنية وعلامتك الشخصية على نطاق عالمي",
          "احصل على جوائز تقديرية وتقييمات ممتازة من الزملاء والمرضى",
          "شهادات رقمية موثقة وآمنة لدعم مسيرتك المهنية",
          "ابقَ على تواصل دائم وتفاعل نشط مع الممارسة الطبية السريرية",
        ],
      },
      hospitals: {
        title: "المستشفيات والعيادات",
        desc: "وسّع طاقتك الاستيعابية السريرية وعزز خدماتك الحالية من خلال شبكة رقمية آمنة وموثوقة.",
        bullets: [
          "وصول فوري لشبكة مرنة من الأطباء الأخصائيين عند الحاجة",
          "تعاون رقمي مشترك وسلس بين الفرق الطبية المختلفة",
          "تحقيق مستويات أعلى بكثير من رضا المرضى وثقتهم في خدماتكم",
        ],
      },
      investors: {
        title: "مستثمرو الرعاية الصحية",
        desc: "استثمر في بنية تحتية رقمية متطورة وعالية النمو والإنتاجية في مجال الرعاية الصحية الحديثة.",
        bullets: [
          "بنية تحتية طبية رقمية قابلة للتوسع والانتشار الجغرافي الواسع",
          "الوصول إلى شبكة هائلة من أفضل الأطباء والأخصائيين",
          "خدمات رعاية صحية ذكية ومبتكرة مدعومة بأحدث التقنيات",
        ],
      },
    },
    howItWorks: {
      sectionTitle: "كيف تعمل المنصة؟",
      sectionSubtitle: "سلسلة خطوات سهلة، متكاملة وأنيقة مصممة لضمان الفعالية والدقة والوضوح التام.",
      steps: [
        {
          title: "تحميل التقارير",
          desc: "قم برفع ملفاتك الطبية، نتائج تحاليلك، أو صور الأشعة بأمان تام عبر بوابتنا الرقمية المشفرة.",
        },
        {
          title: "تحديد التخصص",
          desc: "اختر التخصص الطبي المناسب لحالتك أو الأعراض التي تشكو منها من قائمة التخصصات الشاملة.",
        },
        {
          title: "مطابقة الطبيب",
          desc: "اختر طبيباً أخصائياً معيناً بنفسك، أو دع نظامنا الذكي يطابق حالتك تلقائياً مع الأنسب لها.",
        },
        {
          title: "دراسة ومراجعة الحالة",
          desc: "يقوم طبيب أخصائي معتمد وذو خبرة بدراسة ملفاتك الطبية وتاريخك المرضي بعناية فائقة.",
        },
        {
          title: "تلقي الرأي الثاني",
          desc: "يقدم الطبيب تقريراً مفصلاً، شاملاً، وسهل الفهم للرأي الطبي الثاني مباشرة عبر حسابك بالمنصة.",
        },
        {
          title: "المتابعة والتقييم",
          desc: "يمكنك طرح أي أسئلة توضيحية، الاستفادة من المراجع المقترحة، وتقييم تجربتك مع الطبيب.",
        },
      ],
    },
    features: {
      sectionTitle: "ميزات المنصة",
      sectionSubtitle: "باقة رقمية متكاملة ومصممة لتقديم تجربة رائدة للمرضى والكادر الطبي على حد سواء.",
      items: [
        {
          title: "بوابة المريض",
          desc: "لوحة تحكم ذكية وبسيطة تتيح للمرضى تتبع حالاتهم، استعراض تقاريرهم السابقة، والتواصل مع الأطباء.",
          badge: "أولوية المريض",
        },
        {
          title: "بوابة الطبيب",
          desc: "محطة عمل متكاملة تمكن الأخصائيين من مراجعة الحالات، كتابة التقارير، وتتبع الأرباح بسهولة.",
          badge: "محور العيادة",
        },
        {
          title: "لوحة التحكم للمسؤولين",
          desc: "مركز تحكم لإدارة تراخيص الأطباء، ومراجعة جودة التقارير، والتدقيق الأمني للمنظومة.",
          badge: "مستوى المؤسسات",
        },
        {
          title: "تحميل الملفات الطبية",
          desc: "أداة تحميل فائقة السرعة والأمان تدعم مختلف صيغ الملفات الطبية والتقارير المكتوبة والمسوح الضوئية.",
        },
        {
          title: "عارض صور الأشعة (DICOM)",
          desc: "مستعرض متطور مدمج بالمتصفح لدراسة صور الرنين المغناطيسي، الأشعة المقطعية والسينية بدقة مذهلة.",
          badge: "متقدم",
        },
        {
          title: "مراسلات آمنة ومباشرة",
          desc: "قنوات تواصل مشفرة بالكامل لتبادل الاستفسارات والردود بخصوص الحالة لضمان الدقة والسرية.",
        },
        {
          title: "مدفوعات Stripe آمنة",
          desc: "بوابة دفع عالمية تضمن سرية المعاملات وتدعم العملات المحلية وإصدار الفواتير التلقائية.",
        },
        {
          title: "محفظة الطبيب الإلكترونية",
          desc: "نظام مالي متكامل لتتبع الأتعاب، وإدارة التحويلات البنكية، واستعراض الإحصاءات والعمولات بوضوح.",
        },
        {
          title: "تقييمات مهنية موثقة",
          desc: "نظام تقييم شفاف ومبني على آراء حقيقية لتعزيز الثقة وبناء مصداقية الأطباء المتميزين بالمنصة.",
        },
        {
          title: "الشهادات الرقمية الموثقة",
          desc: "شهادات تقديرية مسجلة تمنح للأطباء المشاركين تقديراً لمساهماتهم الطبية السريرية معنا.",
        },
        {
          title: "لوحات الصدارة والتصنيف",
          desc: "أنظمة تصنيف وتحفيز للأطباء بناءً على سرعة الاستجابة، دقة التقارير، ومعدلات رضا المرضى.",
        },
        {
          title: "طبيب الشهر المتميز",
          desc: "تسليط الضوء شهرياً على نخبة من الأطباء تقديراً لأدائهم الاستثنائي ورعايتهم المخلصة للمرضى.",
          badge: "مميز",
        },
        {
          title: "إشعارات ذكية وفورية",
          desc: "تنبيهات فورية عبر الرسائل القصيرة، البريد الإلكتروني، وإشعارات الويب لتتبع الحالات وتحديثاتها.",
        },
        {
          title: "تحليلات متقدمة للأداء",
          desc: "لوحات بيانية مفصلة لقياس سرعة الاستجابة، وتوزيع التخصصات، ومستوى الرضا العام للمستخدمين.",
        },
        {
          title: "بنية جاهزة للذكاء الاصطناعي",
          desc: "مسارات بيانات مهيأة للملخصات الذكية وتوجيه الحالات الطبية آلياً في المستقبل القريب.",
          badge: "الجيل القادم",
        },
        {
          title: "البنية التحتية السحابية",
          desc: "استضافة متطورة وقابلة للتوسع التلقائي متوافقة مع معايير HIPAA وGDPR لحماية خصوصية البيانات الطبية.",
          badge: "آمن للغاية",
        },
      ],
    },
    whyDifferent: {
      sectionTitle: "ما الذي يميز منصة 2nd Opinion؟",
      sectionSubtitle: "قارن بين طريقة الاستشارة الطبية التقليدية والتحول الرقمي الحديث الذي تقدمه منصتنا.",
      traditional: "الاستشارة الطبية التقليدية",
      ourPlatform: "منصة 2nd Opinion الرقمية",
      aspects: [
        {
          title: "سهولة الوصول",
          traditional: "محدودة جغرافياً بالعيادات المحلية القريبة",
          our: "وصول مباشر لأفضل الأخصائيين العالميين",
        },
        {
          title: "فترات الانتظار",
          traditional: "تتطلب أسابيع أو أشهراً للحصول على موعد",
          our: "مراجعة مضمونة وشاملة في غضون 24-48 ساعة",
        },
        {
          title: "الملفات والسجلات",
          traditional: "أوراق فيزيائية مبعثرة وأقراص مدمجة CD عرضة للتلف",
          our: "خزنة صحية رقمية مشفرة وموحدة بالكامل",
        },
        {
          title: "سمعة الطبيب ومصداقيته",
          traditional: "تعتمد على السماع غير الموثق أو التوصيات العشوائية",
          our: "تراخيص مهنية معتمدة وتقييمات موثقة وشفافة",
        },
        {
          title: "شفافية الأسعار والتكلفة",
          traditional: "رسوم غير معلنة وإجراءات تأمين معقدة وغامضة",
          our: "أسعار ثابتة، معلنة، وواضحة تماماً لكل حالة طبية",
        },
        {
          title: "الراحة وتوفير الجهد",
          traditional: "تتطلب السفر، أخذ إجازة، والانتظار بالعيادات المزدحمة",
          our: "خدمة رقمية 100% وأنت في راحة منزلك بكل خصوصية",
        },
        {
          title: "التواصل والمتابعة",
          traditional: "زيارة واحدة سريعة، وصعوبة بالغة في طرح أسئلة إضافية",
          our: "قنوات محادثة مخصصة لمتابعة الاستفسارات بعد التقرير",
        },
      ],
    },
    security: {
      sectionTitle: "أمان طبي صارم وغير قابل للمساومة",
      sectionSubtitle: "نتعامل مع الخصوصية الطبية بأقصى درجات الانضباط التقني والمعايير التنظيمية العالمية.",
      items: [
        {
          title: "تشفير عسكري صارم",
          desc: "تشفير كافة البيانات الصحية المخزنة باستخدام خوارزميات AES-256، والبيانات المتنقلة عبر بروتوكولات TLS 1.3 الآمنة.",
        },
        {
          title: "الامتثال لمعايير HIPAA و GDPR",
          desc: "متوافقة تماماً مع القوانين الدولية الصارمة لحماية خصوصية المرضى وأمن المعلومات الصحية وسرية البيانات.",
        },
        {
          title: "سجلات تدقيق غير قابلة للتعديل",
          desc: "توثيق كل عملية رفع ملف، أو مراجعة طبيب، أو وصول للتقارير بسجلات آمنة تضمن الشفافية والمسؤولية الكاملة.",
        },
        {
          title: "صلاحيات دقيقة مبنية على الأدوار",
          desc: "حدود أمنية صارمة للغاية. لا يمكن لأحد استعراض السجلات الطبية سوى الطبيب الأخصائي المعتمد والمخول بمراجعة الحالة.",
        },
        {
          title: "مستودعات تخزين معزولة وآمنة",
          desc: "يتم تخزين التقارير الطبية التشخيصية وصور الأشعة الحساسة في وحدات تخزين سحابية معزولة ومشفرة بشكل مستقل.",
        },
        {
          title: "تحقق صارم من تراخيص الأطباء",
          desc: "يخضع كل طبيب بالمنصة لعملية تحقق مكثفة من تراخيص مزاولة المهنة النشطة وفحص دقيق لسجله الأكاديمي والمهني.",
        },
      ],
    },
    roadmap: {
      sectionTitle: "خارطة الطريق المستقبلية",
      sectionSubtitle: "رحلتنا الاستراتيجية نحو عولمة الحكمة الطبية وتيسير الوصول للخبرات العلاجية بأعلى جودة.",
      phases: [
        {
          title: "المرحلة الأولى: الأساسات المحلية",
          location: "الأردن",
          desc: "إطلاق البرامج التجريبية، ضم نخبة من كبار الأخصائيين الأردنيين، ومواءمة الأنظمة الطبية المحلية.",
        },
        {
          title: "المرحلة الثانية: التوسع الإقليمي",
          location: "الشرق الأوسط",
          desc: "التوسع في دول الخليج العربي وبلاد الشام، ودمج خدمات الدعم الإقليمية المخصصة باللغة العربية والشركاء الصحيين.",
        },
        {
          title: "المرحلة الثالثة: الانتشار العالمي",
          location: "حول العالم",
          desc: "بناء شراكات استراتيجية مع كبرى المراكز الطبية الرائدة في الولايات المتحدة، أوروبا، وآسيا لإنشاء منصة بلا حدود.",
        },
        {
          title: "المرحلة الرابعة: التعزيز الذكي للحالات",
          location: "الرعاية الصحية بالذكاء الاصطناعي",
          desc: "تطوير واستخدام نماذج ذكاء اصطناعي آمنة ومتقدمة لتلخيص الحالات وتوجيهها الأولي لتسريع عمل الطبيب الأخصائي.",
        },
        {
          title: "المرحلة الخامسة: الأنظمة المتكاملة",
          location: "الربط المباشر مع المستشفيات",
          desc: "الربط المباشر مع أنظمة السجلات الصحية الإلكترونية (EHR) الكبرى للمستشفيات لاستدعاء التاريخ المرضي فوراً وبأمان.",
        },
      ],
    },
    whyChoose: {
      sectionTitle: "لماذا يختار المرضى منصة الرأي الطبي الثاني؟",
      traditionalTitle: "المسار التقليدي",
      traditionalSteps: [
        "البحث عن طبيب أخصائي معروف",
        "انتظار أيام أو أسابيع للحصول على موعد",
        "السفر والتنقل للوصول إلى العيادة",
        "دفع رسوم الكشف الطبي المرتفعة",
        "إجراء فحوصات مخبرية أو صور أشعة إضافية",
        "العودة مجدداً إلى العيادة للاستشارة الثانية"
      ],
      traditionalSummary: "المزيد من التنقل والسفر... المزيد من الانتظار... المزيد من الغياب عن العمل... المزيد من التكاليف والمصاريف...",
      platformTitle: "تجربة الرأي الطبي الثاني",
      platformSteps: [
        "رفع تقاريرك الطبية الحالية بأمان تام",
        "اختيار طبيبك المفضل أو ترك المنصة لترشيح الأخصائي الأنسب",
        "الحصول على مراجعة طبية دقيقة وشاملة عن بُعد",
        "الإجابة على أي أسئلة توضيحية إضافية عبر المنصة إن لزم الأمر",
        "استلام رأيك الطبي الثاني مكتوباً ومفصلاً عبر الإنترنت"
      ],
      platformSummary: "توفير الوقت والجهد... تقليل الحاجة للسفر... الوصول لكبار الأخصائيين من أي مكان... اتخاذ قرارات صحية مدروسة وواثقة...",
      calloutTitle: "يبقى الطبيب المعالج جزءًا أساسيًا من رحلة العلاج.",
      calloutDesc: "تم تصميم منصة الرأي الطبي الثاني لتوفير رأي طبي إضافي من متخصصين مؤهلين يساعد المرضى على اتخاذ قرارات صحية أكثر اطلاعًا بالتعاون مع أطبائهم المعالجين."
    },
    patientBenefits: {
      sectionTitle: "مزايا المنصة للمرضى",
      cards: [
        {
          title: "الوصول إلى أطباء متخصصين",
          desc: "الوصول إلى أطباء متخصصين ومؤهلين من مختلف المناطق الجغرافية دون عناء السفر."
        },
        {
          title: "توفير الوقت والجهد",
          desc: "تجنب السفر غير الضروري وتقليل عدد زيارات العيادات في الحالات التي تناسبها المراجعة عن بُعد."
        },
        {
          title: "تقليل التكاليف والمصاريف",
          desc: "خفض تكاليف التنقل والمصاريف الأخرى المرتبطة بزيارات العيادات المتكررة والبعيدة."
        },
        {
          title: "أقصى درجات الراحة",
          desc: "إمكانية رفع التقارير الطبية والمستندات والتواصل بأمان وخصوصية تامة من منزلك."
        },
        {
          title: "مزيد من الاطمئنان والثقة",
          desc: "الحصول على رأي طبي إضافي من استشاريين متميزين قبل اتخاذ أي قرارات علاجية هامة."
        },
        {
          title: "سجلات طبية آمنة ومحمية",
          desc: "جميع تقاريرك وحالاتك محفوظة بشكل آمن ومشفّر، ومتاحة لك دائماً عبر بوابتك الخاصة المخصصة للمرضى."
        }
      ],
      quoteTitle: "الوصول إلى الخبرة الطبية يجب ألا يتطلب زيارات متعددة أو تنقلاً متكرراً أو فترات انتظار طويلة.",
      quoteDesc: "منصة الرأي الطبي الثاني تقرّب الخبرة الطبية الموثوقة من كل مريض."
    },
    cta: {
      title: "هل أنت مستعد لتجربة الخبرة الطبية الموثوقة؟",
      subtitle: "انضم إلى آلاف المرضى ونخبة الأطباء الذين يشكلون اليوم مستقبل الرعاية الصحية الرقمية.",
      button: "ابدأ استخدام 2nd Opinion",
    },
    footer: {
      desc: "منظومة رقمية مبتكرة تبني جسراً يربط الخبرات الطبية والسريرية بالمرضى في كل مكان، لتقديم آراء طبية ثانية موثوقة، سريعة، وآمنة للغاية.",
      columns: [
        {
          title: "المنصة",
          links: [
            { label: "المميزات", href: "#features" },
            { label: "كيف نعمل", href: "#how-it-works" },
            { label: "الأمان أولاً", href: "#security" },
          ],
        },
        {
          title: "الشركة",
          links: [
            { label: "من نحن", href: "#" },
            { label: "خارطة الطريق", href: "#roadmap" },
            { label: "انضم كطبيب", href: "#hero" },
          ],
        },
        {
          title: "القوانين والدعم",
          links: [
            { label: "سياسة الخصوصية", href: "#" },
            { label: "شروط الخدمة", href: "#" },
            { label: "الدعم الفني", href: "#" },
          ],
        },
      ],
      rights: "© 2026 2nd Opinion. جميع الحقوق محفوظة.",
    },
  },
};
