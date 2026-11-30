export type IconName =
  | "chat"
  | "doc"
  | "pen"
  | "hand"
  | "court"
  | "gavel"
  | "shield"
  | "eye"
  | "lock"
  | "star"
  | "ph"
  | "wa"
  | "mail";

export interface ServiceItem {
  slug: string;
  icon: IconName;
  title: string;
  description: string;
  linkLabel: string;
  packageName: string;
}

export interface PackageItem {
  name: string;
  icon: IconName;
  description: string;
  items: string[];
  subItems: string[] | null;
}

export interface ValueItem {
  icon: IconName;
  title: string;
  description: string;
}

export interface StepItem {
  title: string;
  description: string;
}

export const NAV_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/services", label: "الخدمات القانونية" },
  { href: "/legal-packages", label: "الباقات القانونية" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "تواصل معنا" },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: "legal-consultations",
    icon: "chat",
    title: "الاستشارات القانونية",
    description: "دراسة الطلب وتقييم المركز القانوني وتقديم الرأي النظامي المناسب.",
    linkLabel: "باقة الرأي ←",
    packageName: "باقة الرأي",
  },
  {
    slug: "lawsuits-and-memos",
    icon: "doc",
    title: "الدعاوى والمذكرات",
    description: "دراسة الوقائع وإعداد صحيفة الدعوى والمذكرات القانونية.",
    linkLabel: "باقة البيان ←",
    packageName: "باقة البيان",
  },
  {
    slug: "contracts-and-claims",
    icon: "pen",
    title: "العقود والمطالبات",
    description: "صياغة الإخطارات والمطالبات ومراجعة العقود وإبداء الملاحظات.",
    linkLabel: "باقة الإجراء ←",
    packageName: "باقة الإجراء",
  },
  {
    slug: "legal-negotiation",
    icon: "hand",
    title: "التفاوض والتواصل القانوني",
    description: "التواصل مع الأطراف ذات العلاقة وفق الإجراء المتفق عليه.",
    linkLabel: "باقة الإجراء ←",
    packageName: "باقة الإجراء",
  },
  {
    slug: "litigation-and-representation",
    icon: "court",
    title: "الترافع والتمثيل",
    description: "تمثيل العميل في الجلسات القضائية ومتابعة القضية.",
    linkLabel: "باقة التمثيل ←",
    packageName: "باقة التمثيل",
  },
  {
    slug: "execution-requests",
    icon: "gavel",
    title: "طلبات التنفيذ",
    description: "تقديم طلبات التنفيذ ومتابعة الإجراءات المرتبطة بالقضية.",
    linkLabel: "باقة التمثيل ←",
    packageName: "باقة التمثيل",
  },
];

export const PACKAGES: PackageItem[] = [
  {
    name: "باقة الرأي",
    icon: "chat",
    description: "للحصول على رأي قانوني واضح قبل اتخاذ أي خطوة.",
    items: [
      "تقديم الاستشارة القانونية.",
      "إجراء دراسة قانونية مختصرة.",
      "تقييم المركز وإبداء الرأي القانوني.",
      "توجيه العميل إلى الإجراء النظامي المناسب.",
    ],
    subItems: null,
  },
  {
    name: "باقة البيان",
    icon: "doc",
    description: "دراسة الملف وتحليل المركز القانوني مع خدمة إجرائية.",
    items: [
      "دراسة مستندات ووقائع القضية.",
      "تحليل مركز العميل القانوني.",
      "تحديد نقاط القوة والضعف.",
      "تقديم توصية بالإجراء النظامي المناسب.",
    ],
    subItems: [
      "إقامة دعوى عبر منصة ناجز.",
      "إعداد وتحرير صحيفة الدعوى.",
      "إعداد مذكرة قانونية.",
    ],
  },
  {
    name: "باقة الإجراء",
    icon: "pen",
    description: "تنفيذ إجراء قانوني محدد بصياغة ومراجعة وتفاوض.",
    items: [
      "صياغة خطاب أو إخطار أو مطالبة قانونية.",
      "إعداد مذكرة قانونية.",
      "مراجعة عقد وتقديم الملاحظات القانونية عليه.",
      "التفاوض أو التواصل القانوني مع الأطراف ذات العلاقة.",
      "أي إجراء قانوني آخر يتم الاتفاق عليه مع العميل.",
    ],
    subItems: null,
  },
  {
    name: "باقة التمثيل",
    icon: "court",
    description: "تمثيل كامل للعميل ومتابعة القضية حتى نهاية الإجراءات.",
    items: [
      "استلام ودراسة ملف القضية ومراجعة مستنداتها.",
      "إعداد الاستراتيجية القانونية المناسبة.",
      "إعداد وصياغة اللوائح والمذكرات القانونية.",
      "الترافع وتمثيل العميل في الجلسات القضائية.",
      "تقديم طلبات التنفيذ ومتابعتها.",
      "تقديم الاستشارات القانونية المرتبطة بالقضية طوال فترة مباشرتها.",
      "إجراء المراجعات الميدانية المرتبطة بالقضية عند الحاجة.",
      "متابعة الإجراءات والطلبات المرتبطة بالقضية.",
      "مباشرة الإجراءات القانونية المتفق عليها ضمن نطاق العقد.",
    ],
    subItems: null,
  },
];

export const VALUES: ValueItem[] = [
  {
    icon: "star",
    title: "الاحترافية",
    description: "عمل منظم ودراسة دقيقة لكل طلب.",
  },
  {
    icon: "lock",
    title: "السرية",
    description: "التعامل مع معلومات العميل بعناية وخصوصية.",
  },
  {
    icon: "eye",
    title: "الوضوح",
    description: "نطاق خدمة محدد وإجراءات مفهومة منذ البداية.",
  },
  {
    icon: "shield",
    title: "الالتزام",
    description: "تنفيذ ما اتُّفق عليه ضمن نطاق الخدمة.",
  },
];

export const STEPS: StepItem[] = [
  {
    title: "تواصل معنا",
    description: "أرسل طلبك عبر النموذج أو واتساب.",
  },
  {
    title: "دراسة الطلب",
    description: "نراجع طلبك ونفهم احتياجك.",
  },
  {
    title: "تحديد الخدمة والإجراء المناسب",
    description: "نقترح الباقة أو الإجراء الأنسب.",
  },
  {
    title: "بدء تنفيذ الخدمة وفق الاتفاق",
    description: "نبدأ العمل ضمن النطاق المتفق عليه.",
  },
];

export const SERVICE_OPTIONS = [
  "استشارة قانونية",
  "باقة الرأي",
  "باقة البيان",
  "باقة الإجراء",
  "باقة التمثيل",
  "لست متأكداً",
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS_PACKAGES: FaqItem[] = [
  {
    question: "ما هي الباقات القانونية المتوفرة لدى مكتب مشاري الثبيتي؟",
    answer:
      "تتوفر أربع باقات مرتبة بحسب مرحلة احتياجك: باقة الرأي، باقة البيان، باقة الإجراء، وباقة التمثيل، لتغطية الاحتياج من الرأي القانوني حتى التمثيل الكامل.",
  },
  {
    question: "كيف يتم تحديد تفاصيل الباقة والتكلفة؟",
    answer:
      "تُحدد التفاصيل والتكلفة بالاتفاق مع المكتب بعد استلام الطلب ودراسته وتحديد الباقة أو الإجراء الأنسب.",
  },
  {
    question: "ما الفرق بين باقة الرأي وباقة البيان؟",
    answer:
      "تُعنى باقة الرأي بتقديم الاستشارة القانونية وإجراء دراسة قانونية مختصرة وتقييم المركز القانوني، بينما تشمل باقة البيان دراسة مستندات ووقائع القضية وتحليل المركز القانوني وتحديد نقاط القوة والضعف مع اختيار خدمة إجرائية مثل إقامة دعوى عبر منصة ناجز أو إعداد صحيفة الدعوى أو إعداد مذكرة قانونية.",
  },
  {
    question: "ما الذي تشمله باقة التمثيل الكامل؟",
    answer:
      "تشمل باقة التمثيل استلام ودراسة ملف القضية، إعداد الاستراتيجية القانونية، صياغة اللوائح والمذكرات، الترافع وتمثيل العميل في الجلسات القضائية، تقديم طلبات التنفيذ ومتابعتها، وتقديم الاستشارات والمراجعات الميدانية المرتبطة بالقضية وفق نطاق العقد.",
  },
];

export const FAQS_CONTACT: FaqItem[] = [
  {
    question: "كيف يمكنني طلب استشارة قانونية؟",
    answer:
      "يمكنك إرسال طلبك عبر نموذج طلب الاستشارة القانونية في الموقع، أو التواصل عبر الاتصال على الرقم +966 56 722 7622، أو عبر واتساب على +966 56 722 7221، أو البريد الإلكتروني msh-lawfirm.org@msh-lawfirm.org.",
  },
  {
    question: "هل يجب إرسال مستندات أو تفاصيل سرية في نموذج التواصل؟",
    answer:
      "لا ترسل مستندات أو تفاصيل سرية عبر النموذج. يكفي كتابة وصف مختصر للطلب، وسيتواصل المكتب معك لاحقاً بطريقة مناسبة، وتُستخدم بياناتك للرد على طلبك فقط.",
  },
  {
    question: "ما هي خطوات العمل بعد إرسال الطلب؟",
    answer:
      "بعد تواصلك معنا، نقوم بدراسة الطلب ومراجعته لفهم احتياجك، ثم تحديد الخدمة أو الباقة المناسبة واقتراح الإجراء الأنسب، ثم بدء تنفيذ الخدمة ضمن النطاق المتفق عليه.",
  },
  {
    question: "أين يقدم المكتب خدماته القانونية؟",
    answer:
      "يقدم مكتب مشاري الثبيتي خدمات المحاماة والاستشارات القانونية وفق الأنظمة المعمول بها في المملكة العربية السعودية (جدة - الرياض).",
  },
];

export const CONTACT_INFO = {
  phoneDisplay: "+966 56 722 7622",
  phoneHref: "tel:+966567227622",
  whatsappNumber: "966567227221",
  whatsappDisplay: "+966 56 722 7221",
  whatsappHref: "https://wa.me/966567227221",
  email: "msh-lawfirm.org@msh-lawfirm.org",
  emailHref: "mailto:msh-lawfirm.org@msh-lawfirm.org",
  jeddahMapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3709.4458535962076!2d39.1211869!3d21.607543399999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c3db1a8f2cfe69%3A0xc096089bce65e91e!2z2YXYtNin2LHZiiDYp9mE2KvYqNmK2KrZiiDZhNmE2YXYrdin2YXYp9ipINmIINin2YTYp9iz2KrYtNin2LHYp9iqINin2YTZgtin2YbZiNmG2YrYqQ!5e0!3m2!1sen!2seg!4v1796036660464!5m2!1sen!2seg",
  jeddahMapLink: "https://maps.app.goo.gl/UYHGdFTf9JXug2Q47",
} as const;
