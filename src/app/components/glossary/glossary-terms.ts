export interface LocalizedText {
  ar: string;
  en: string;
}

export interface GlossaryTerm {
  /** Key into GLOSSARY_LESSONS; its first digit is the chapter. */
  lesson: string;
  /** Short unique code shown large on the term's tile. */
  symbol: string;
  term: LocalizedText;
  definition: LocalizedText;
}

/** Chapters 1 to 7 of the Ministry textbook, in order. */
export const GLOSSARY_CHAPTERS: LocalizedText[] = [
  { ar: 'تكنولوجيا المعلومات والمجتمع', en: 'Information Technology and Society' },
  { ar: 'الأمن السيبراني', en: 'Cybersecurity' },
  { ar: 'تطبيقات الويب', en: 'Web Applications' },
  { ar: 'تصميم الويب والوسائط', en: 'Web Design and Media' },
  { ar: 'جمع البيانات وتنقيتها', en: 'Collecting and Cleaning Data' },
  { ar: 'التحليل والتواصل', en: 'Analysis and Communication' },
  { ar: 'التعلم الآلي والذكاء الاصطناعي', en: 'Machine Learning and AI' }
];

/** Numbered like the lessons of the live courses, which the page links to. */
export const GLOSSARY_LESSONS: Record<string, LocalizedText> = {
  '1-1': { ar: 'تطور تكنولوجيا المعلومات والتحول الاجتماعي', en: 'The Evolution of IT and Social Change' },
  '1-2': { ar: 'كيف يعمل الذكاء الاصطناعي', en: 'How Artificial Intelligence Works' },
  '1-3': { ar: 'الذكاء الاصطناعي في الحياة اليومية والصناعة', en: 'AI in Daily Life and Industry' },
  '1-4': { ar: 'القضايا الأخلاقية للذكاء الاصطناعي', en: 'Ethical Issues in AI' },
  '2-1': { ar: 'تقنيات التشفير والمصادقة', en: 'Encryption and Authentication' },
  '2-2': { ar: 'تصميم أمن الشبكات', en: 'Network Security Design' },
  '2-3': { ar: 'الاستجابة للحوادث وإدارة المخاطر', en: 'Incident Response and Risk Management' },
  '3-1': { ar: 'البنية العامة لتطبيقات الويب', en: 'General Architecture of Web Applications' },
  '3-2': { ar: 'طرق الاتصال في تطبيقات الويب', en: 'How Web Applications Communicate' },
  '3-3': { ar: 'أساسيات تكنولوجيا الواجهة الأمامية', en: 'Frontend Technology Basics' },
  '4-1': { ar: 'أنواع الوسائط وخصائصها', en: 'Types of Media and Their Characteristics' },
  '4-2': { ar: 'تصميم المعلومات وتجربة المستخدم للمواقع', en: 'Information Design and User Experience' },
  '4-3': { ar: 'أساليب تقييم المواقع الإلكترونية', en: 'Website Evaluation Methods' },
  '4-4': { ar: 'عملية التحسين التكراري للمواقع', en: 'The Iterative Improvement Process' },
  '5-1': { ar: 'طرق جمع البيانات', en: 'Methods of Collecting Data' },
  '5-2': { ar: 'تنقية البيانات وتحويلها', en: 'Cleaning and Transforming Data' },
  '5-3': { ar: 'البيانات المفتوحة وواجهات برمجة التطبيقات', en: 'Open Data and APIs' },
  '6-1': { ar: 'الاستدلال الإحصائي', en: 'Statistical Inference' },
  '6-2': { ar: 'استخدام تحليل الانحدار وتقييمه', en: 'Using and Evaluating Regression Analysis' },
  '6-3': { ar: 'تمثيل البيانات المرئي والتواصل', en: 'Data Visualization and Communication' },
  '7-1': { ar: 'أساسيات التعلم الآلي', en: 'Machine Learning Basics' },
  '7-2': { ar: 'الشبكات العصبية والتعلم العميق', en: 'Neural Networks and Deep Learning' },
  '7-3': { ar: 'نماذج اللغة الكبيرة والذكاء الاصطناعي التوليدي', en: 'Large Language Models and Generative AI' }
};

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    lesson: '1-1', symbol: 'Mo',
    term: { ar: 'قانون مور', en: 'Moore\'s Law' },
    definition: {
      ar: 'ملاحظة تقول إن عدد الترانزستورات في الشريحة يتضاعف تقريباً كل عامين. هي وصف لاتجاه تاريخي وليست قانوناً فيزيائياً ثابتاً.',
      en: 'The observation that the number of transistors on a chip doubles about every two years. It describes a historical trend, not a fixed law of physics.'
    }
  },
  {
    lesson: '1-1', symbol: 'Tr',
    term: { ar: 'الترانزستور', en: 'Transistor' },
    definition: {
      ar: 'مفتاح إلكتروني دقيق جداً داخل الشريحة يمرر التيار أو يوقفه، ومن ملايين منه تُبنى المعالجات.',
      en: 'A tiny electronic switch on a chip that lets current through or stops it. Processors are built from huge numbers of them.'
    }
  },
  {
    lesson: '1-1', symbol: 'PC',
    term: { ar: 'الحاسب الشخصي', en: 'Personal Computer (PC)' },
    definition: {
      ar: 'حاسب صغير الحجم يستخدمه فرد واحد في البيت أو العمل، وانتشر بدءاً من السبعينيات والثمانينيات.',
      en: 'A small computer for one person to use at home or work, which spread from the 1970s and 1980s.'
    }
  },
  {
    lesson: '1-1', symbol: 'Cl',
    term: { ar: 'الحوسبة السحابية', en: 'Cloud Computing' },
    definition: {
      ar: 'استخدام التخزين والبرامج وقدرة الحوسبة كخدمة عبر الإنترنت، بينما الأجهزة نفسها في مراكز بيانات بعيدة.',
      en: 'Using storage, software and computing power as a service over the internet, while the machines sit in distant data centres.'
    }
  },
  {
    lesson: '1-1', symbol: 'BD',
    term: { ar: 'البيانات الضخمة', en: 'Big Data' },
    definition: {
      ar: 'بيانات كبيرة الحجم ومتنوعة وسريعة التدفق، لا تكفي الأدوات العادية لتخزينها وتحليلها.',
      en: 'Data so large, varied and fast-moving that ordinary tools cannot store and analyse it.'
    }
  },
  {
    lesson: '1-1', symbol: 'SNS',
    term: { ar: 'شبكات التواصل الاجتماعي', en: 'Social Networking Services (SNS)' },
    definition: {
      ar: 'منصات على الإنترنت ينشر عليها المستخدمون المحتوى ويتواصلون ويتشاركون بسرعة.',
      en: 'Online platforms where people post content, keep in touch and share quickly.'
    }
  },
  {
    lesson: '1-1', symbol: 'EC',
    term: { ar: 'التجارة الإلكترونية', en: 'E-commerce' },
    definition: {
      ar: 'بيع السلع والخدمات وشراؤها عبر الإنترنت.',
      en: 'Buying and selling goods and services over the internet.'
    }
  },
  {
    lesson: '1-1', symbol: 'RW',
    term: { ar: 'العمل عن بُعد', en: 'Remote Work' },
    definition: {
      ar: 'أداء الوظيفة من المنزل أو أي مكان خارج المكتب باستخدام الإنترنت.',
      en: 'Doing a job from home or anywhere outside the office, using the internet.'
    }
  },
  {
    lesson: '1-1', symbol: 'OL',
    term: { ar: 'التعلم عبر الإنترنت', en: 'Online Learning' },
    definition: {
      ar: 'تلقي الدروس والمواد التعليمية من خلال الإنترنت بدلاً من الفصل أو بجانبه.',
      en: 'Receiving lessons and study material through the internet, instead of or alongside the classroom.'
    }
  },
  {
    lesson: '1-1', symbol: 'CP',
    term: { ar: 'الدفع غير النقدي', en: 'Cashless Payment' },
    definition: {
      ar: 'الدفع بدون نقود ورقية، مثل البطاقة أو تطبيق الهاتف أو رمز QR.',
      en: 'Paying without cash, for example by card, phone app or QR code.'
    }
  },
  {
    lesson: '1-1', symbol: 'Eg',
    term: { ar: 'الحوسبة الطرفية', en: 'Edge Computing' },
    definition: {
      ar: 'معالجة البيانات على الجهاز نفسه أو بالقرب منه بدلاً من إرسالها إلى السحابة، فيقل زمن الاستجابة.',
      en: 'Processing data on or near the device instead of sending it to the cloud, which shortens response time.'
    }
  },
  {
    lesson: '1-1', symbol: 'AD',
    term: { ar: 'القيادة الذاتية', en: 'Autonomous Driving' },
    definition: {
      ar: 'سيارة تستشعر الطريق وتقرر وتتحرك بمساعدة الحاسوب، مع تدخل بشري قليل أو بدونه.',
      en: 'A car that senses the road, decides and moves by computer, with little or no human control.'
    }
  },
  {
    lesson: '1-1', symbol: 'AR',
    term: { ar: 'الواقع المعزز', en: 'Augmented Reality (AR)' },
    definition: {
      ar: 'إضافة عناصر رقمية فوق المشهد الحقيقي، مثل رؤية قطعة أثاث في غرفتك من خلال كاميرا الهاتف.',
      en: 'Digital items added on top of the real scene, such as seeing a piece of furniture in your room through a phone camera.'
    }
  },
  {
    lesson: '1-1', symbol: 'VR',
    term: { ar: 'الواقع الافتراضي', en: 'Virtual Reality (VR)' },
    definition: {
      ar: 'عالم رقمي كامل يحيط بالمستخدم ويحل محل ما يراه حوله، عادة من خلال نظارة خاصة.',
      en: 'A fully digital world that surrounds the user and replaces what they see, usually through a headset.'
    }
  },
  {
    lesson: '1-1', symbol: 'QC',
    term: { ar: 'الحوسبة الكمومية', en: 'Quantum Computing' },
    definition: {
      ar: 'حوسبة تعتمد على مبادئ فيزياء الكم، وقد تفيد في أنواع معينة من المسائل، لكنها ليست بديلاً لكل الحواسيب.',
      en: 'Computing based on quantum physics. It may help with certain kinds of problem, but does not replace every computer.'
    }
  },
  {
    lesson: '1-1', symbol: 'Qb',
    term: { ar: 'الكيوبت', en: 'Qubit' },
    definition: {
      ar: 'وحدة المعلومات في الحاسوب الكمومي. البت العادي 0 أو 1، أما الكيوبت فيمكن أن يكون في تراكب من الحالتين.',
      en: 'The unit of information in a quantum computer. An ordinary bit is 0 or 1, while a qubit can be in a superposition of both.'
    }
  },
  {
    lesson: '1-2', symbol: 'AI',
    term: { ar: 'الذكاء الاصطناعي', en: 'Artificial Intelligence (AI)' },
    definition: {
      ar: 'مجال واسع يهتم ببناء أنظمة حاسوبية تنفذ مهام تحاكي قدرات بشرية مثل التعلم والتعرف والتنبؤ.',
      en: 'The broad field of building computer systems that do tasks resembling human abilities, such as learning, recognising and predicting.'
    }
  },
  {
    lesson: '1-2', symbol: 'ML',
    term: { ar: 'التعلم الآلي', en: 'Machine Learning (ML)' },
    definition: {
      ar: 'فرع من الذكاء الاصطناعي يتعلم فيه النموذج الأنماط من البيانات بدلاً من أن يكتب المبرمج كل قاعدة.',
      en: 'A branch of AI in which a model learns patterns from data instead of a programmer writing every rule.'
    }
  },
  {
    lesson: '1-2', symbol: 'DL',
    term: { ar: 'التعلم العميق', en: 'Deep Learning (DL)' },
    definition: {
      ar: 'نوع من التعلم الآلي يستخدم شبكات عصبية بطبقات كثيرة ليتعلم من بيانات معقدة مثل الصور والصوت.',
      en: 'A kind of machine learning that uses neural networks with many layers to learn from complex data such as images and sound.'
    }
  },
  {
    lesson: '1-2', symbol: 'ANN',
    term: { ar: 'الشبكة العصبية', en: 'Artificial Neural Network (ANN)' },
    definition: {
      ar: 'نموذج حاسوبي من وحدات مترابطة، مستوحى بصورة مبسطة من ترابط الخلايا العصبية في الدماغ.',
      en: 'A computing model made of connected units, loosely inspired by how brain cells link together.'
    }
  },
  {
    lesson: '1-2', symbol: 'Gen',
    term: { ar: 'الذكاء الاصطناعي التوليدي', en: 'Generative AI (GenAI)' },
    definition: {
      ar: 'ذكاء اصطناعي ينشئ محتوى جديداً مثل النصوص والصور والصوت اعتماداً على ما تعلمه من البيانات.',
      en: 'AI that creates new content, such as text, images and sound, from what it learned in its data.'
    }
  },
  {
    lesson: '1-2', symbol: 'Ha',
    term: { ar: 'الهلوسة', en: 'Hallucination' },
    definition: {
      ar: 'معلومة خاطئة أو مختلقة يقدمها الذكاء الاصطناعي بأسلوب مقنع، لذلك يجب التحقق من إجاباته.',
      en: 'Wrong or made-up information that an AI presents convincingly, which is why its answers must be checked.'
    }
  },
  {
    lesson: '1-3', symbol: 'Rec',
    term: { ar: 'نظام التوصية', en: 'Recommendation System' },
    definition: {
      ar: 'نظام يقترح عليك محتوى أو منتجات تناسبك بناءً على سلوكك السابق.',
      en: 'A system that suggests content or products to suit you, based on your past behaviour.'
    }
  },
  {
    lesson: '1-3', symbol: 'VA',
    term: { ar: 'المساعد الصوتي', en: 'Voice Assistant' },
    definition: {
      ar: 'برنامج يستمع إلى الأمر المنطوق ويفهمه وينفذه، مثل سيري ومساعد جوجل.',
      en: 'A program that hears a spoken command, understands it and carries it out, such as Siri or Google Assistant.'
    }
  },
  {
    lesson: '1-3', symbol: 'SR',
    term: { ar: 'التعرف على الصوت', en: 'Speech Recognition' },
    definition: {
      ar: 'تحويل الكلام المنطوق إلى نص أو أوامر يفهمها الحاسوب.',
      en: 'Turning spoken words into text or commands a computer can use.'
    }
  },
  {
    lesson: '1-3', symbol: 'MT',
    term: { ar: 'الترجمة الآلية', en: 'Machine Translation' },
    definition: {
      ar: 'ترجمة النص من لغة إلى أخرى تلقائياً بواسطة الحاسوب.',
      en: 'Automatic translation of text from one language to another by computer.'
    }
  },
  {
    lesson: '1-3', symbol: 'FR',
    term: { ar: 'التعرف على الوجه', en: 'Facial Recognition' },
    definition: {
      ar: 'اكتشاف الوجوه في الصور وتحديد أصحابها، مثل فتح الهاتف بالوجه، وله أثر على الخصوصية.',
      en: 'Finding faces in images and identifying whose they are, as when a phone unlocks by face. It raises privacy questions.'
    }
  },
  {
    lesson: '1-3', symbol: 'DI',
    term: { ar: 'التشخيص بالصور بالذكاء الاصطناعي', en: 'AI Diagnostic Imaging' },
    definition: {
      ar: 'استخدام الذكاء الاصطناعي لاكتشاف علامات المرض في الأشعة، مع بقاء القرار النهائي للطبيب.',
      en: 'Using AI to spot signs of disease in medical scans, while the final decision stays with the doctor.'
    }
  },
  {
    lesson: '1-3', symbol: 'PM',
    term: { ar: 'الصيانة التنبؤية', en: 'Predictive Maintenance' },
    definition: {
      ar: 'تحليل بيانات الآلة لتوقع العطل وإصلاحها قبل أن تتوقف.',
      en: 'Analysing a machine\'s data to foresee a fault and repair it before it stops.'
    }
  },
  {
    lesson: '1-3', symbol: 'BB',
    term: { ar: 'مشكلة الصندوق الأسود', en: 'Black Box Problem' },
    definition: {
      ar: 'صعوبة معرفة كيف وصل نموذج الذكاء الاصطناعي إلى قراره، حتى لو كان القرار دقيقاً.',
      en: 'The difficulty of knowing how an AI model reached its decision, even when the decision is accurate.'
    }
  },
  {
    lesson: '1-3', symbol: 'HO',
    term: { ar: 'الإشراف البشري', en: 'Human Oversight' },
    definition: {
      ar: 'وجود إنسان يراجع قرارات النظام الذكي ويستطيع تصحيحها، خصوصاً عندما يكون أثر الخطأ كبيراً.',
      en: 'A person reviewing a smart system\'s decisions and able to correct them, above all when mistakes are serious.'
    }
  },
  {
    lesson: '1-3', symbol: '©',
    term: { ar: 'حقوق المؤلف', en: 'Copyright' },
    definition: {
      ar: 'حق صاحب العمل الأصلي في التحكم في استخدامه، وتثار قضاياه عند تدريب الذكاء الاصطناعي على أعمال محمية.',
      en: 'The right of a work\'s creator to control its use. It becomes an issue when AI is trained on protected works.'
    }
  },
  {
    lesson: '1-4', symbol: 'Bi',
    term: { ar: 'التحيز الخوارزمي', en: 'Algorithmic Bias' },
    definition: {
      ar: 'ميل في نتائج النظام يظلم أشخاصاً أو مجموعات، وينشأ من البيانات أو من تصميم النظام أو طريقة استخدامه.',
      en: 'A lean in a system\'s results that treats people or groups unfairly. It can come from the data, the design or the way the system is used.'
    }
  },
  {
    lesson: '1-4', symbol: 'Td',
    term: { ar: 'بيانات التدريب', en: 'Training Data' },
    definition: {
      ar: 'الأمثلة التي يتعلم منها النموذج قبل استخدامه. إذا كانت ناقصة أو متحيزة ظهر ذلك في نتائجه.',
      en: 'The examples a model learns from before it is used. If they are incomplete or biased, the results show it.'
    }
  },
  {
    lesson: '1-4', symbol: 'Pr',
    term: { ar: 'حماية الخصوصية', en: 'Privacy Protection' },
    definition: {
      ar: 'جمع البيانات الشخصية واستخدامها بعلم صاحبها وموافقته، وحفظها بأمان.',
      en: 'Collecting and using personal data with its owner\'s knowledge and consent, and keeping it safe.'
    }
  },
  {
    lesson: '1-4', symbol: 'XAI',
    term: { ar: 'الذكاء الاصطناعي القابل للتفسير', en: 'Explainable AI (XAI)' },
    definition: {
      ar: 'تقنيات تساعد البشر على فهم سبب اتخاذ الذكاء الاصطناعي قراراً معيناً.',
      en: 'Techniques that help people understand why an AI made a particular decision.'
    }
  },
  {
    lesson: '1-4', symbol: 'Fa',
    term: { ar: 'العدالة', en: 'Fairness' },
    definition: {
      ar: 'ألا يميز النظام ظلماً ضد أي شخص أو مجموعة.',
      en: 'A system does not discriminate unjustly against any person or group.'
    }
  },
  {
    lesson: '1-4', symbol: 'Tp',
    term: { ar: 'الشفافية', en: 'Transparency' },
    definition: {
      ar: 'أن يكون واضحاً كيف يعمل النظام وعلى أي أساس يتخذ قراراته.',
      en: 'Being clear about how a system works and on what basis it decides.'
    }
  },
  {
    lesson: '1-4', symbol: 'Ac',
    term: { ar: 'المساءلة', en: 'Accountability' },
    definition: {
      ar: 'تحديد من يتحمل مسؤولية النظام وقراراته وآثاره، وإمكان محاسبته.',
      en: 'Settling who answers for a system, its decisions and its effects, and being able to hold them to account.'
    }
  },
  {
    lesson: '1-4', symbol: 'Rs',
    term: { ar: 'المسؤولية', en: 'Responsibility' },
    definition: {
      ar: 'سؤال من يتحمل النتيجة عندما يخطئ الذكاء الاصطناعي: المطور أم الجهة المشغلة أم المستخدم.',
      en: 'The question of who answers for the outcome when AI is wrong: the developer, the operator or the user.'
    }
  },
  {
    lesson: '2-1', symbol: 'HTs',
    term: { ar: 'بروتوكول HTTPS', en: 'HTTPS' },
    definition: {
      ar: 'نسخة آمنة من HTTP تشفر الاتصال بالموقع وتكشف التلاعب وتتحقق من هوية الخادم.',
      en: 'The secure form of HTTP: it encrypts the connection, detects tampering and checks the server\'s identity.'
    }
  },
  {
    lesson: '2-1', symbol: 'TLS',
    term: { ar: 'أمان طبقة النقل', en: 'Transport Layer Security (TLS)' },
    definition: {
      ar: 'البروتوكول الذي يوفر الحماية داخل HTTPS أثناء انتقال البيانات بين المتصفح والخادم.',
      en: 'The protocol that provides the protection inside HTTPS as data moves between browser and server.'
    }
  },
  {
    lesson: '2-1', symbol: 'Hs',
    term: { ar: 'مصافحة TLS', en: 'TLS Handshake' },
    definition: {
      ar: 'خطوات بداية الاتصال الآمن: يرسل الخادم شهادته، ويتحقق منها المتصفح، ثم يتفقان على مفتاح الجلسة.',
      en: 'The opening steps of a secure connection: the server sends its certificate, the browser checks it, and they agree on a session key.'
    }
  },
  {
    lesson: '2-1', symbol: 'En',
    term: { ar: 'التشفير', en: 'Encryption' },
    definition: {
      ar: 'تحويل البيانات إلى صورة غير مفهومة لا يستطيع قراءتها إلا من يملك المفتاح المناسب.',
      en: 'Turning data into an unreadable form that only someone with the right key can read.'
    }
  },
  {
    lesson: '2-1', symbol: 'Se',
    term: { ar: 'التشفير المتماثل', en: 'Symmetric Encryption' },
    definition: {
      ar: 'تشفير يستخدم المفتاح نفسه للإغلاق والفتح. سريع، ولذلك يحمي بيانات الجلسة.',
      en: 'Encryption that locks and unlocks with the same key. It is fast, so it protects the session\'s data.'
    }
  },
  {
    lesson: '2-1', symbol: 'Pk',
    term: { ar: 'التشفير بالمفتاح العام', en: 'Public-Key Encryption' },
    definition: {
      ar: 'تشفير بمفتاحين: عام يعرفه الجميع، وخاص يحتفظ به صاحبه وحده. ما يُشفر بالعام لا يفتحه إلا الخاص.',
      en: 'Encryption with two keys: a public one everyone may know and a private one its owner keeps. What the public key locks, only the private key opens.'
    }
  },
  {
    lesson: '2-1', symbol: 'Sk',
    term: { ar: 'المفتاح الخاص', en: 'Private Key' },
    definition: {
      ar: 'المفتاح السري في التشفير بالمفتاح العام، ويُستخدم لفك التشفير وإنشاء التوقيع الرقمي.',
      en: 'The secret key in public-key encryption, used to decrypt and to create digital signatures.'
    }
  },
  {
    lesson: '2-1', symbol: 'Ks',
    term: { ar: 'مفتاح الجلسة', en: 'Session Key' },
    definition: {
      ar: 'مفتاح مؤقت يتفق عليه الطرفان لتشفير اتصال واحد، ثم ينتهي استخدامه.',
      en: 'A temporary key both sides agree on to encrypt one connection, after which it is discarded.'
    }
  },
  {
    lesson: '2-1', symbol: 'Dc',
    term: { ar: 'الشهادة الرقمية', en: 'Digital Certificate' },
    definition: {
      ar: 'وثيقة إلكترونية تساعد المتصفح على التحقق من أن الخادم يخص فعلاً اسم النطاق الذي تزوره.',
      en: 'An electronic document that helps the browser check that a server really belongs to the domain name you are visiting.'
    }
  },
  {
    lesson: '2-1', symbol: 'Ds',
    term: { ar: 'التوقيع الرقمي', en: 'Digital Signature' },
    definition: {
      ar: 'دليل إلكتروني يكشف تعديل الرسالة ويثبت من أرسلها.',
      en: 'Electronic proof that reveals whether a message was changed and shows who sent it.'
    }
  },
  {
    lesson: '2-1', symbol: 'Nr',
    term: { ar: 'عدم التنصل', en: 'Non-repudiation' },
    definition: {
      ar: 'ألا يستطيع المرسل إنكار رسالة أو عملية قام بها، لوجود دليل مثل التوقيع الرقمي.',
      en: 'A sender cannot deny a message or action, because there is proof such as a digital signature.'
    }
  },
  {
    lesson: '2-1', symbol: 'Au',
    term: { ar: 'المصادقة', en: 'Authentication' },
    definition: {
      ar: 'التحقق من أن المستخدم أو الخادم هو فعلاً من يدّعي أنه هو.',
      en: 'Checking that a user or server really is who it claims to be.'
    }
  },
  {
    lesson: '2-1', symbol: '2FA',
    term: { ar: 'المصادقة الثنائية', en: 'Two-Factor Authentication (2FA)' },
    definition: {
      ar: 'إثبات الهوية بعاملين من فئتين مختلفتين، مثل كلمة المرور مع رمز على الهاتف.',
      en: 'Proving identity with two factors of different kinds, such as a password plus a code on your phone.'
    }
  },
  {
    lesson: '2-1', symbol: 'MFA',
    term: { ar: 'المصادقة متعددة العوامل', en: 'Multi-Factor Authentication (MFA)' },
    definition: {
      ar: 'استخدام عاملين أو أكثر من فئات مختلفة: شيء تعرفه، وشيء تملكه، وشيء من سماتك.',
      en: 'Using two or more factors of different kinds: something you know, something you have and something you are.'
    }
  },
  {
    lesson: '2-1', symbol: 'Bio',
    term: { ar: 'السمات الحيوية', en: 'Biometrics' },
    definition: {
      ar: 'خصائص جسمية تثبت الهوية مثل بصمة الإصبع وملامح الوجه.',
      en: 'Physical traits that prove identity, such as a fingerprint or facial features.'
    }
  },
  {
    lesson: '2-1', symbol: 'Im',
    term: { ar: 'انتحال الشخصية', en: 'Impersonation' },
    definition: {
      ar: 'تظاهر المهاجم بأنه شخص أو موقع موثوق ليخدع الضحية.',
      en: 'An attacker pretending to be a trusted person or site in order to deceive.'
    }
  },
  {
    lesson: '2-2', symbol: 'FW',
    term: { ar: 'جدار الحماية', en: 'Firewall' },
    definition: {
      ar: 'حارس على مدخل الشبكة يسمح بمرور الاتصال أو يمنعه حسب قواعد محددة.',
      en: 'A guard at the network\'s entrance that allows or blocks connections according to set rules.'
    }
  },
  {
    lesson: '2-2', symbol: 'VPN',
    term: { ar: 'الشبكة الافتراضية الخاصة', en: 'Virtual Private Network (VPN)' },
    definition: {
      ar: 'اتصال مشفر يشبه نفقاً خاصاً عبر الإنترنت، يصل الموظف البعيد بشبكة المؤسسة.',
      en: 'An encrypted connection, like a private tunnel across the internet, linking a remote worker to the organisation\'s network.'
    }
  },
  {
    lesson: '2-2', symbol: 'DMZ',
    term: { ar: 'المنطقة المعزولة', en: 'Demilitarized Zone (DMZ)' },
    definition: {
      ar: 'منطقة منفصلة عن الشبكة الداخلية توضع فيها الخوادم المكشوفة للجمهور مثل خادم الويب والبريد.',
      en: 'An area separate from the internal network for servers the public can reach, such as web and mail servers.'
    }
  },
  {
    lesson: '2-2', symbol: 'DiD',
    term: { ar: 'الدفاع في العمق', en: 'Defense in Depth' },
    definition: {
      ar: 'وضع عدة طبقات من الحماية، فإذا فشلت واحدة تصدت الأخرى للهجوم.',
      en: 'Placing several layers of protection, so that if one fails another stops the attack.'
    }
  },
  {
    lesson: '2-2', symbol: 'ZT',
    term: { ar: 'نهج انعدام الثقة', en: 'Zero Trust' },
    definition: {
      ar: 'لا ثقة تلقائية لأي مستخدم أو جهاز حتى لو كان داخل الشبكة، ويُتحقق من كل عملية وصول.',
      en: 'No automatic trust for any user or device, even inside the network: every access is checked.'
    }
  },
  {
    lesson: '2-2', symbol: 'SP',
    term: { ar: 'المحيط الأمني', en: 'Security Perimeter' },
    definition: {
      ar: 'الحد التقليدي الذي يفترض أن داخل الشبكة آمن وخارجها خطر، وقد أضعفته السحابة والعمل عن بُعد.',
      en: 'The traditional boundary that assumes inside is safe and outside is dangerous. Cloud services and remote work have weakened it.'
    }
  },
  {
    lesson: '2-2', symbol: 'EP',
    term: { ar: 'حماية الأجهزة الطرفية', en: 'Endpoint Security' },
    definition: {
      ar: 'تأمين الأجهزة التي يستخدمها الناس مثل الحواسيب والهواتف بالتحديثات وبرامج الحماية.',
      en: 'Securing the devices people use, such as computers and phones, with updates and protection software.'
    }
  },
  {
    lesson: '2-2', symbol: 'In',
    term: { ar: 'الشبكة الداخلية', en: 'Internal Network' },
    definition: {
      ar: 'شبكة المؤسسة الخاصة التي تضم أجهزتها وبياناتها الحساسة.',
      en: 'An organisation\'s private network, holding its devices and sensitive data.'
    }
  },
  {
    lesson: '2-3', symbol: 'Si',
    term: { ar: 'الحادث الأمني', en: 'Security Incident' },
    definition: {
      ar: 'حدث يمس سرية المعلومات أو سلامتها أو توافرها، أو يهددها بجدية، أو يخالف سياسة أمنية.',
      en: 'An event that harms or seriously threatens the confidentiality, integrity or availability of information, or breaks a security policy.'
    }
  },
  {
    lesson: '2-3', symbol: 'Cf',
    term: { ar: 'السرية', en: 'Confidentiality' },
    definition: {
      ar: 'ألا يطلع على المعلومات إلا المصرح لهم.',
      en: 'Only authorised people can see the information.'
    }
  },
  {
    lesson: '2-3', symbol: 'Ig',
    term: { ar: 'السلامة', en: 'Integrity' },
    definition: {
      ar: 'أن تبقى المعلومات صحيحة وكاملة دون تعديل غير مصرح به.',
      en: 'Information stays correct and complete, with no unauthorised change.'
    }
  },
  {
    lesson: '2-3', symbol: 'Av',
    term: { ar: 'التوافر', en: 'Availability' },
    definition: {
      ar: 'أن تكون المعلومات والخدمات متاحة لمن يحتاجها وقت الحاجة.',
      en: 'Information and services are there for those who need them, when they need them.'
    }
  },
  {
    lesson: '2-3', symbol: 'IR',
    term: { ar: 'الاستجابة للحوادث', en: 'Incident Response' },
    definition: {
      ar: 'خطة منظمة من ست مراحل للتعامل مع الحادث الأمني وتقليل ضرره.',
      en: 'An organised plan of six phases for dealing with a security incident and limiting its harm.'
    }
  },
  {
    lesson: '2-3', symbol: 'Pp',
    term: { ar: 'التحضير', en: 'Preparation' },
    definition: {
      ar: 'المرحلة 1: تجهيز الخطة والأدوات والفريق قبل وقوع أي حادث.',
      en: 'Phase 1: getting the plan, tools and team ready before any incident.'
    }
  },
  {
    lesson: '2-3', symbol: 'Dt',
    term: { ar: 'الاكتشاف', en: 'Detection' },
    definition: {
      ar: 'المرحلة 2: ملاحظة الحادث وتحديد نوعه ومداه.',
      en: 'Phase 2: noticing the incident and working out its type and extent.'
    }
  },
  {
    lesson: '2-3', symbol: 'Ct',
    term: { ar: 'الاحتواء', en: 'Containment' },
    definition: {
      ar: 'المرحلة 3: منع انتشار الضرر، مثل فصل الجهاز المصاب عن الشبكة.',
      en: 'Phase 3: stopping the harm from spreading, for example by disconnecting the infected device.'
    }
  },
  {
    lesson: '2-3', symbol: 'Er',
    term: { ar: 'الاستئصال', en: 'Eradication' },
    definition: {
      ar: 'المرحلة 4: إزالة سبب الحادث، مثل حذف البرنامج الخبيث وسد الثغرة.',
      en: 'Phase 4: removing the cause, such as deleting the malware and closing the hole.'
    }
  },
  {
    lesson: '2-3', symbol: 'Rv',
    term: { ar: 'الاستعادة', en: 'Recovery' },
    definition: {
      ar: 'المرحلة 5: إعادة الأنظمة إلى العمل الطبيعي الآمن، وقد يكون ذلك من نسخة احتياطية.',
      en: 'Phase 5: bringing systems back to safe, normal operation, perhaps from a backup.'
    }
  },
  {
    lesson: '2-3', symbol: 'Ll',
    term: { ar: 'الدروس المستفادة', en: 'Lessons Learned' },
    definition: {
      ar: 'المرحلة 6: تحليل ما حدث وتوثيقه وتحسين الضوابط لتقليل احتمال التكرار.',
      en: 'Phase 6: analysing and recording what happened, then improving controls to make a repeat less likely.'
    }
  },
  {
    lesson: '2-3', symbol: 'Mw',
    term: { ar: 'البرمجيات الخبيثة', en: 'Malware' },
    definition: {
      ar: 'برامج صُممت للإضرار بالأجهزة أو سرقة البيانات.',
      en: 'Software designed to damage devices or steal data.'
    }
  },
  {
    lesson: '2-3', symbol: 'Bk',
    term: { ar: 'النسخة الاحتياطية', en: 'Backup' },
    definition: {
      ar: 'نسخة إضافية من البيانات تُحفظ في مكان آخر لاستعادتها عند الفقد أو التلف.',
      en: 'An extra copy of data kept elsewhere, to restore it after loss or damage.'
    }
  },
  {
    lesson: '2-3', symbol: 'Ra',
    term: { ar: 'تقييم المخاطر', en: 'Risk Assessment' },
    definition: {
      ar: 'تقدير كل خطر لترتيب الأولويات. في النموذج المبسط: درجة الخطر = التأثير × الاحتمالية.',
      en: 'Estimating each risk to set priorities. In the simplified model: risk score = impact × likelihood.'
    }
  },
  {
    lesson: '2-3', symbol: 'Ip',
    term: { ar: 'التأثير', en: 'Impact' },
    definition: {
      ar: 'مقدار الضرر إذا وقع الخطر.',
      en: 'How much harm is done if the risk happens.'
    }
  },
  {
    lesson: '2-3', symbol: 'Lk',
    term: { ar: 'الاحتمالية', en: 'Likelihood' },
    definition: {
      ar: 'مدى احتمال وقوع الخطر.',
      en: 'How likely the risk is to happen.'
    }
  },
  {
    lesson: '3-1', symbol: 'WA',
    term: { ar: 'تطبيق الويب', en: 'Web Application' },
    definition: {
      ar: 'تطبيق تستخدمه عادة من خلال المتصفح، مثل البريد الإلكتروني أو متجر على الإنترنت.',
      en: 'An application normally used through a browser, such as email or an online shop.'
    }
  },
  {
    lesson: '3-1', symbol: 'Fe',
    term: { ar: 'الواجهة الأمامية', en: 'Frontend' },
    definition: {
      ar: 'الجزء الذي يراه المستخدم ويتفاعل معه على الشاشة.',
      en: 'The part the user sees and interacts with on screen.'
    }
  },
  {
    lesson: '3-1', symbol: 'Be',
    term: { ar: 'الواجهة الخلفية', en: 'Backend' },
    definition: {
      ar: 'الجزء الذي يعمل على الخادم: يعالج الطلبات ويطبق القواعد دون أن يراه المستخدم.',
      en: 'The part that runs on the server: it processes requests and applies the rules, out of the user\'s sight.'
    }
  },
  {
    lesson: '3-1', symbol: 'DB',
    term: { ar: 'قاعدة البيانات', en: 'Database' },
    definition: {
      ar: 'مكان منظم لتخزين البيانات وإدارتها واسترجاعها.',
      en: 'An organised place to store, manage and retrieve data.'
    }
  },
  {
    lesson: '3-1', symbol: '3T',
    term: { ar: 'بنية الطبقات الثلاث', en: 'Three-Tier Architecture' },
    definition: {
      ar: 'تقسيم التطبيق إلى واجهة أمامية وواجهة خلفية وقاعدة بيانات، لكل منها مسؤولية واضحة.',
      en: 'Splitting an application into frontend, backend and database, each with a clear job.'
    }
  },
  {
    lesson: '3-1', symbol: 'Br',
    term: { ar: 'المتصفح', en: 'Web Browser' },
    definition: {
      ar: 'برنامج يطلب صفحات الويب من الخادم ويعرضها، مثل كروم وفايرفوكس.',
      en: 'A program that requests web pages from servers and displays them, such as Chrome or Firefox.'
    }
  },
  {
    lesson: '3-2', symbol: 'Cn',
    term: { ar: 'العميل', en: 'Client' },
    definition: {
      ar: 'الطرف الذي يطلب البيانات أو المعالجة، مثل المتصفح على جهازك.',
      en: 'The side that asks for data or processing, such as the browser on your device.'
    }
  },
  {
    lesson: '3-2', symbol: 'Sv',
    term: { ar: 'الخادم', en: 'Server' },
    definition: {
      ar: 'الطرف الذي يستقبل الطلبات ويعالجها ويعيد الاستجابات.',
      en: 'The side that receives requests, processes them and returns responses.'
    }
  },
  {
    lesson: '3-2', symbol: 'HT',
    term: { ar: 'بروتوكول HTTP', en: 'HTTP' },
    definition: {
      ar: 'القواعد التي يتبادل بها العميل والخادم الطلبات والاستجابات على الويب.',
      en: 'The rules by which client and server exchange requests and responses on the web.'
    }
  },
  {
    lesson: '3-2', symbol: 'Rq',
    term: { ar: 'الطلب', en: 'Request' },
    definition: {
      ar: 'رسالة يرسلها العميل إلى الخادم يوضح فيها ما يريده.',
      en: 'A message from client to server saying what it wants.'
    }
  },
  {
    lesson: '3-2', symbol: 'Rp',
    term: { ar: 'الاستجابة', en: 'Response' },
    definition: {
      ar: 'رد الخادم على الطلب، ويتضمن رمز الحالة والمحتوى المطلوب.',
      en: 'The server\'s reply to a request, with a status code and the content asked for.'
    }
  },
  {
    lesson: '3-2', symbol: 'Mt',
    term: { ar: 'طريقة طلب HTTP', en: 'HTTP Request Method' },
    definition: {
      ar: 'كلمة في الطلب توضح نوع العملية المطلوبة، وأشهرها GET وPOST.',
      en: 'A word in the request naming the kind of action wanted. GET and POST are the best known.'
    }
  },
  {
    lesson: '3-2', symbol: 'GET',
    term: { ar: 'طريقة GET', en: 'GET' },
    definition: {
      ar: 'طريقة تُستخدم عادة لطلب بيانات من الخادم، مثل فتح صفحة أو نتيجة بحث.',
      en: 'A method normally used to ask the server for data, such as opening a page or search results.'
    }
  },
  {
    lesson: '3-2', symbol: 'PST',
    term: { ar: 'طريقة POST', en: 'POST' },
    definition: {
      ar: 'طريقة تُستخدم عادة لإرسال بيانات إلى الخادم ليعالجها، مثل نموذج تسجيل الدخول.',
      en: 'A method normally used to send data for the server to process, such as a login form.'
    }
  },
  {
    lesson: '3-2', symbol: 'Sc',
    term: { ar: 'رمز حالة HTTP', en: 'HTTP Status Code' },
    definition: {
      ar: 'رقم يلخص نتيجة الطلب: 200 نجاح، و404 غير موجود، و500 خطأ في الخادم.',
      en: 'A number that sums up the result of a request: 200 success, 404 not found, 500 server error.'
    }
  },
  {
    lesson: '3-2', symbol: 'API',
    term: { ar: 'واجهة برمجة التطبيقات', en: 'Application Programming Interface (API)' },
    definition: {
      ar: 'قواعد محددة تسمح للبرامج المختلفة بأن تتواصل وتتبادل البيانات.',
      en: 'Defined rules that let different programs communicate and exchange data.'
    }
  },
  {
    lesson: '3-2', symbol: 'JS{}',
    term: { ar: 'صيغة JSON', en: 'JavaScript Object Notation (JSON)' },
    definition: {
      ar: 'صيغة نصية لكتابة البيانات على شكل اسم وقيمة، يسهل على الإنسان والبرنامج قراءتها.',
      en: 'A text format that writes data as names and values, easy for both people and programs to read.'
    }
  },
  {
    lesson: '3-3', symbol: '<>',
    term: { ar: 'لغة HTML', en: 'HTML' },
    definition: {
      ar: 'لغة تبني هيكل الصفحة: العناوين والفقرات والروابط والصور.',
      en: 'The language that builds a page\'s structure: headings, paragraphs, links and images.'
    }
  },
  {
    lesson: '3-3', symbol: 'CSS',
    term: { ar: 'لغة CSS', en: 'CSS' },
    definition: {
      ar: 'لغة تحدد مظهر الصفحة: الألوان والخطوط والمسافات والتخطيط.',
      en: 'The language that sets a page\'s appearance: colours, fonts, spacing and layout.'
    }
  },
  {
    lesson: '3-3', symbol: 'JS',
    term: { ar: 'لغة JavaScript', en: 'JavaScript' },
    definition: {
      ar: 'لغة برمجة تضيف السلوك والتفاعل إلى الصفحة، مثل الاستجابة عند الضغط على زر.',
      en: 'A programming language that adds behaviour and interaction, such as reacting when a button is pressed.'
    }
  },
  {
    lesson: '3-3', symbol: 'Sm',
    term: { ar: 'لغة HTML الدلالية', en: 'Semantic HTML' },
    definition: {
      ar: 'استخدام عناصر يوضح اسمها وظيفة الجزء، مثل header وnav وmain وfooter.',
      en: 'Using elements whose names say what each part is for, such as header, nav, main and footer.'
    }
  },
  {
    lesson: '3-3', symbol: 'A11',
    term: { ar: 'إمكانية الوصول', en: 'Accessibility' },
    definition: {
      ar: 'تصميم يستطيع الجميع استخدامه، ومنهم ذوو الإعاقة.',
      en: 'Design that everyone can use, including people with disabilities.'
    }
  },
  {
    lesson: '3-3', symbol: 'Rd',
    term: { ar: 'قارئ الشاشة', en: 'Screen Reader' },
    definition: {
      ar: 'برنامج يقرأ محتوى الشاشة بصوت مسموع لمن لا يستطيع رؤيتها.',
      en: 'Software that reads the screen aloud for people who cannot see it.'
    }
  },
  {
    lesson: '3-3', symbol: 'SEO',
    term: { ar: 'تحسين محركات البحث', en: 'Search Engine Optimization (SEO)' },
    definition: {
      ar: 'ممارسات تجعل الصفحة أسهل في الفهرسة والظهور في نتائج البحث.',
      en: 'Practices that make a page easier to index and to find in search results.'
    }
  },
  {
    lesson: '3-3', symbol: 'Rsp',
    term: { ar: 'التصميم المتجاوب', en: 'Responsive Design' },
    definition: {
      ar: 'تخطيط يعيد ترتيب نفسه ليناسب حجم الشاشة، من الهاتف إلى الحاسوب.',
      en: 'A layout that rearranges itself to fit the screen, from phone to computer.'
    }
  },
  {
    lesson: '3-3', symbol: 'Fr',
    term: { ar: 'إطار العمل', en: 'Framework' },
    definition: {
      ar: 'مجموعة جاهزة من الأدوات والمكونات تنظم بناء الموقع وتسرّعه، مثل React وVue.',
      en: 'A ready set of tools and components that organises and speeds up building a site, such as React or Vue.'
    }
  },
  {
    lesson: '3-3', symbol: 'Lb',
    term: { ar: 'المكتبة', en: 'Library' },
    definition: {
      ar: 'كود جاهز يستدعيه المبرمج لأداء مهمة معينة بدلاً من كتابته من البداية.',
      en: 'Ready-made code a programmer calls to do a particular task instead of writing it from scratch.'
    }
  },
  {
    lesson: '4-1', symbol: 'Md',
    term: { ar: 'الوسائط', en: 'Media' },
    definition: {
      ar: 'الوسائل التي تنقل المعلومات إلى الناس، مثل الصحيفة والتلفزيون والموقع.',
      en: 'The means that carry information to people, such as newspapers, television and websites.'
    }
  },
  {
    lesson: '4-1', symbol: '→',
    term: { ar: 'اتصال في اتجاه واحد', en: 'One-Way Communication' },
    definition: {
      ar: 'المعلومة تنتقل من المرسل إلى المتلقي فقط، مثل الراديو والتلفزيون.',
      en: 'Information goes only from sender to receiver, as with radio and television.'
    }
  },
  {
    lesson: '4-1', symbol: '⇄',
    term: { ar: 'اتصال في اتجاهين', en: 'Two-Way Communication' },
    definition: {
      ar: 'يستطيع المتلقي أن يرد ويشارك، مثل وسائل التواصل الاجتماعي.',
      en: 'The receiver can reply and take part, as on social media.'
    }
  },
  {
    lesson: '4-1', symbol: 'Cm',
    term: { ar: 'الجمع بين الوسائط', en: 'Combining Media' },
    definition: {
      ar: 'استخدام أكثر من وسيلة معاً لتعوض كل منها قيود الأخرى.',
      en: 'Using more than one medium together, so that each makes up for the others\' limits.'
    }
  },
  {
    lesson: '4-1', symbol: 'Ta',
    term: { ar: 'الجمهور المستهدف', en: 'Target Audience' },
    definition: {
      ar: 'الفئة التي صُممت الرسالة أو الموقع من أجلها.',
      en: 'The group a message or website is made for.'
    }
  },
  {
    lesson: '4-2', symbol: 'UX',
    term: { ar: 'تجربة المستخدم', en: 'User Experience (UX)' },
    definition: {
      ar: 'كل ما يشعر به المستخدم ويواجهه أثناء استخدام الموقع.',
      en: 'Everything a user feels and meets while using a site.'
    }
  },
  {
    lesson: '4-2', symbol: 'Ps',
    term: { ar: 'شخصية المستخدم', en: 'Persona' },
    definition: {
      ar: 'وصف لشخص يمثل فئة من المستخدمين: أهدافه واحتياجاته وسلوكه.',
      en: 'A profile of a person who stands for a type of user: their goals, needs and behaviour.'
    }
  },
  {
    lesson: '4-2', symbol: 'Wf',
    term: { ar: 'المخطط الهيكلي', en: 'Wireframe' },
    definition: {
      ar: 'رسم بسيط يحدد مكان كل عنصر في الصفحة قبل الألوان والزخرفة.',
      en: 'A simple drawing that fixes where everything goes on a page, before colour and decoration.'
    }
  },
  {
    lesson: '4-2', symbol: 'CRP',
    term: { ar: 'مبادئ CRAP', en: 'CRAP Principles' },
    definition: {
      ar: 'أربعة مبادئ لتنظيم التصميم: التباين والتكرار والمحاذاة والتقارب.',
      en: 'Four principles for organising a design: contrast, repetition, alignment and proximity.'
    }
  },
  {
    lesson: '4-2', symbol: 'Co',
    term: { ar: 'التباين', en: 'Contrast' },
    definition: {
      ar: 'جعل العنصر المهم مختلفاً بوضوح عما حوله ليلفت النظر.',
      en: 'Making the important element clearly different from its surroundings so it stands out.'
    }
  },
  {
    lesson: '4-2', symbol: 'Re',
    term: { ar: 'التكرار', en: 'Repetition' },
    definition: {
      ar: 'استخدام الألوان والخطوط والأشكال نفسها في الموقع كله ليبدو متناسقاً.',
      en: 'Using the same colours, fonts and shapes across the site so it feels consistent.'
    }
  },
  {
    lesson: '4-2', symbol: 'Al',
    term: { ar: 'المحاذاة', en: 'Alignment' },
    definition: {
      ar: 'ترتيب العناصر على خطوط مشتركة لتبدو الصفحة منظمة.',
      en: 'Lining elements up along shared lines so the page looks orderly.'
    }
  },
  {
    lesson: '4-2', symbol: 'Px',
    term: { ar: 'التقارب', en: 'Proximity' },
    definition: {
      ar: 'وضع العناصر المرتبطة قريبة من بعضها ليفهم القارئ أنها مجموعة.',
      en: 'Placing related items close together so the reader sees them as a group.'
    }
  },
  {
    lesson: '4-2', symbol: 'UCD',
    term: { ar: 'التصميم المتمحور حول المستخدم', en: 'User-Centered Design (UCD)' },
    definition: {
      ar: 'نهج يبدأ من فهم المستخدم الفعلي ويرجع إليه في كل قرار تصميمي.',
      en: 'An approach that starts from understanding the real user and returns to them for every design decision.'
    }
  },
  {
    lesson: '4-2', symbol: 'Us',
    term: { ar: 'قابلية الاستخدام', en: 'Usability' },
    definition: {
      ar: 'مدى سهولة أن ينجز المستخدم ما يريده على الموقع.',
      en: 'How easily a user can get done what they want on a site.'
    }
  },
  {
    lesson: '4-3', symbol: 'Ql',
    term: { ar: 'التقييم النوعي', en: 'Qualitative Evaluation' },
    definition: {
      ar: 'فهم لماذا يواجه المستخدم مشكلة، من خلال الملاحظة والمقابلات.',
      en: 'Understanding why users have a problem, through observation and interviews.'
    }
  },
  {
    lesson: '4-3', symbol: 'Qn',
    term: { ar: 'التقييم الكمي', en: 'Quantitative Evaluation' },
    definition: {
      ar: 'قياس السلوك والنتائج بالأرقام، مثل عدد المشاهدات ونسبة التحويل.',
      en: 'Measuring behaviour and results in numbers, such as views and conversion rate.'
    }
  },
  {
    lesson: '4-3', symbol: 'Ut',
    term: { ar: 'اختبار قابلية الاستخدام', en: 'Usability Testing' },
    definition: {
      ar: 'مراقبة مستخدمين حقيقيين وهم ينفذون مهمة على الموقع لاكتشاف الصعوبات.',
      en: 'Watching real users carry out a task on the site to find where they struggle.'
    }
  },
  {
    lesson: '4-3', symbol: 'Iv',
    term: { ar: 'المقابلات', en: 'Interviews' },
    definition: {
      ar: 'سؤال المستخدمين مباشرة عن تجربتهم وآرائهم وأسبابهم.',
      en: 'Asking users directly about their experience, opinions and reasons.'
    }
  },
  {
    lesson: '4-3', symbol: 'He',
    term: { ar: 'التقييم الإرشادي', en: 'Heuristic Evaluation' },
    definition: {
      ar: 'فحص خبير للواجهة وفق قائمة مبادئ معروفة لاكتشاف مشكلات الاستخدام.',
      en: 'An expert check of an interface against known principles to find usability problems.'
    }
  },
  {
    lesson: '4-3', symbol: 'Wa',
    term: { ar: 'تحليلات الويب', en: 'Web Analytics' },
    definition: {
      ar: 'جمع بيانات استخدام الموقع وقياسها وتحليلها لفهم سلوك الزوار.',
      en: 'Collecting, measuring and analysing a site\'s usage data to understand visitors.'
    }
  },
  {
    lesson: '4-3', symbol: 'PV',
    term: { ar: 'مشاهدات الصفحة', en: 'Page Views (PV)' },
    definition: {
      ar: 'إجمالي عدد مرات عرض الصفحة، وقد يشاهدها الشخص نفسه أكثر من مرة.',
      en: 'The total number of times a page was viewed. One person may count several times.'
    }
  },
  {
    lesson: '4-3', symbol: 'BR',
    term: { ar: 'معدل الارتداد', en: 'Bounce Rate' },
    definition: {
      ar: 'مؤشر على الزيارات التي تنتهي دون تفاعل يُذكر، ويختلف تعريفه حسب أداة التحليل.',
      en: 'A measure of visits that end without real interaction. Its exact definition depends on the analytics tool.'
    }
  },
  {
    lesson: '4-3', symbol: 'CVR',
    term: { ar: 'معدل التحويل', en: 'Conversion Rate (CVR)' },
    definition: {
      ar: 'نسبة الزوار الذين نفذوا الإجراء المطلوب. 10 مشترين من 200 زائر يعني 5%.',
      en: 'The share of visitors who did the desired action. 10 buyers out of 200 visitors is 5%.'
    }
  },
  {
    lesson: '4-4', symbol: 'PD',
    term: { ar: 'دورة PDCA', en: 'PDCA Cycle' },
    definition: {
      ar: 'دورة تحسين متكررة: خطّط، نفّذ، تحقّق، تصرّف.',
      en: 'A repeating improvement cycle: Plan, Do, Check, Act.'
    }
  },
  {
    lesson: '4-4', symbol: 'CI',
    term: { ar: 'التحسين المستمر', en: 'Continuous Improvement' },
    definition: {
      ar: 'التطوير على خطوات صغيرة متتالية بدلاً من انتظار نسخة مثالية.',
      en: 'Getting better in small, successive steps instead of waiting for a perfect version.'
    }
  },
  {
    lesson: '4-4', symbol: 'DT',
    term: { ar: 'التفكير التصميمي', en: 'Design Thinking' },
    definition: {
      ar: 'حل المشكلات من منظور المستخدم عبر خمس خطوات: التعاطف، والتعريف، والأفكار، والنموذج الأولي، والاختبار.',
      en: 'Solving problems from the user\'s side in five steps: empathise, define, ideate, prototype, test.'
    }
  },
  {
    lesson: '4-4', symbol: 'Em',
    term: { ar: 'التعاطف', en: 'Empathize' },
    definition: {
      ar: 'فهم تجربة المستخدم واحتياجاته بالملاحظة والأسئلة قبل اقتراح أي حل.',
      en: 'Understanding a user\'s experience and needs by watching and asking, before suggesting any solution.'
    }
  },
  {
    lesson: '4-4', symbol: 'Pt',
    term: { ar: 'النموذج الأولي', en: 'Prototype' },
    definition: {
      ar: 'نسخة أولى بسيطة من الفكرة تُستخدم للتجربة والاختبار.',
      en: 'A simple first version of an idea, made to be tried and tested.'
    }
  },
  {
    lesson: '4-4', symbol: 'A/B',
    term: { ar: 'اختبار A/B', en: 'A/B Testing' },
    definition: {
      ar: 'عرض نسختين على مجموعتين من المستخدمين ومقارنة نتائجهما ببيانات حقيقية.',
      en: 'Showing two versions to two groups of users and comparing the results with real data.'
    }
  },
  {
    lesson: '5-1', symbol: 'Dg',
    term: { ar: 'جمع البيانات', en: 'Data Collection' },
    definition: {
      ar: 'التخطيط لما ستقيسه وكيف ستجمعه، وهو الأساس الذي يعتمد عليه التحليل كله.',
      en: 'Planning what to measure and how to gather it: the base on which all analysis rests.'
    }
  },
  {
    lesson: '5-1', symbol: 'P1',
    term: { ar: 'البيانات الأولية', en: 'Primary Data' },
    definition: {
      ar: 'بيانات تجمعها بنفسك لغرض محدد، مثل استبيان لزملائك.',
      en: 'Data you collect yourself for a specific purpose, such as a survey of your classmates.'
    }
  },
  {
    lesson: '5-1', symbol: 'P2',
    term: { ar: 'البيانات الثانوية', en: 'Secondary Data' },
    definition: {
      ar: 'بيانات جمعها آخرون من قبل وتعيد استخدامها، مثل أرقام التعداد السكاني.',
      en: 'Data others already collected that you reuse, such as census figures.'
    }
  },
  {
    lesson: '5-1', symbol: 'Po',
    term: { ar: 'المجتمع الإحصائي', en: 'Population' },
    definition: {
      ar: 'المجموعة الكاملة التي تريد معرفة شيء عنها.',
      en: 'The whole group you want to learn about.'
    }
  },
  {
    lesson: '5-1', symbol: 'Sa',
    term: { ar: 'العينة', en: 'Sample' },
    definition: {
      ar: 'الجزء الذي تدرسه فعلاً من المجتمع الإحصائي.',
      en: 'The part of the population you actually study.'
    }
  },
  {
    lesson: '5-1', symbol: 'Sg',
    term: { ar: 'أخذ العينات', en: 'Sampling' },
    definition: {
      ar: 'اختيار جزء من المجتمع لدراسته بدلاً من دراسة الكل.',
      en: 'Choosing part of a population to study instead of all of it.'
    }
  },
  {
    lesson: '5-1', symbol: 'Sf',
    term: { ar: 'إطار المعاينة', en: 'Sampling Frame' },
    definition: {
      ar: 'القائمة التي تختار منها العينة. إذا كانت ناقصة غابت فئات عن الدراسة.',
      en: 'The list a sample is drawn from. If it is incomplete, some groups are left out.'
    }
  },
  {
    lesson: '5-1', symbol: 'Rn',
    term: { ar: 'المعاينة العشوائية البسيطة', en: 'Simple Random Sampling' },
    definition: {
      ar: 'اختيار بالصدفة يعطي كل فرد الفرصة نفسها.',
      en: 'Choosing by chance, so that everyone has the same opportunity.'
    }
  },
  {
    lesson: '5-1', symbol: 'St',
    term: { ar: 'المعاينة الطبقية', en: 'Stratified Sampling' },
    definition: {
      ar: 'تقسيم المجتمع إلى فئات ثم الاختيار من كل فئة، لضمان تمثيلها جميعاً.',
      en: 'Dividing the population into groups and choosing from each, so that all are represented.'
    }
  },
  {
    lesson: '5-1', symbol: 'Sb',
    term: { ar: 'تحيز أخذ العينات', en: 'Sampling Bias' },
    definition: {
      ar: 'عينة لا تمثل المجتمع تمثيلاً عادلاً، فتقود إلى استنتاج خاطئ حتى لو كانت كبيرة.',
      en: 'A sample that does not represent the population fairly, leading to wrong conclusions even if it is large.'
    }
  },
  {
    lesson: '5-1', symbol: 'Ss',
    term: { ar: 'تحيز الاختيار الذاتي', en: 'Self-Selection Bias' },
    definition: {
      ar: 'يشارك المهتمون بالموضوع فقط، كما في استطلاع مفتوح على الإنترنت.',
      en: 'Only those interested in the topic take part, as in an open online poll.'
    }
  },
  {
    lesson: '5-1', symbol: 'Rb',
    term: { ar: 'تحيز الاستجابة', en: 'Response Bias' },
    definition: {
      ar: 'يعطي المشاركون إجابات تبدو مرغوبة بدلاً من الإجابة الدقيقة.',
      en: 'People give answers that look good rather than accurate ones.'
    }
  },
  {
    lesson: '5-1', symbol: 'Tb',
    term: { ar: 'تحيز الوقت أو الموقع', en: 'Time or Location Bias' },
    definition: {
      ar: 'وقت الاستطلاع أو مكانه يستبعد بعض الفئات، مثل سؤال الناس ظهراً في محطة واحدة.',
      en: 'The time or place of a survey leaves some groups out, such as asking only at midday in one station.'
    }
  },
  {
    lesson: '5-2', symbol: 'Cg',
    term: { ar: 'تنقية البيانات', en: 'Data Cleaning' },
    definition: {
      ar: 'إصلاح مشكلات البيانات: القيم المفقودة والشاذة والمكررة.',
      en: 'Fixing problems in data: missing values, outliers and duplicates.'
    }
  },
  {
    lesson: '5-2', symbol: 'Tf',
    term: { ar: 'تحويل البيانات', en: 'Data Transformation' },
    definition: {
      ar: 'إعادة تشكيل البيانات أو تغيير مقياسها أو نوعها لتناسب التحليل.',
      en: 'Reshaping data, or changing its scale or type, to suit the analysis.'
    }
  },
  {
    lesson: '5-2', symbol: 'GI',
    term: { ar: 'مدخلات خاطئة، مخرجات خاطئة', en: 'Garbage In, Garbage Out' },
    definition: {
      ar: 'إذا كانت البيانات سيئة فلن تنقذها أفضل طريقة تحليل.',
      en: 'If the data is bad, even the best analysis cannot save it.'
    }
  },
  {
    lesson: '5-2', symbol: 'Ø',
    term: { ar: 'القيمة المفقودة', en: 'Missing Value' },
    definition: {
      ar: 'خانة بلا قيمة. قد تُحذف أو تُعوض أو تُترك بعلامة حسب سبب الفقد.',
      en: 'A cell with no value. It may be removed, filled in or flagged, depending on why it is missing.'
    }
  },
  {
    lesson: '5-2', symbol: 'Ot',
    term: { ar: 'القيمة الشاذة', en: 'Outlier' },
    definition: {
      ar: 'قيمة بعيدة جداً عن الباقي. قد تكون خطأ وقد تكون حقيقية نادرة، فتحقق قبل حذفها.',
      en: 'A value far from the rest. It may be a mistake or a rare truth, so check before removing it.'
    }
  },
  {
    lesson: '5-2', symbol: 'Ab',
    term: { ar: 'القيمة غير الطبيعية', en: 'Abnormal Value' },
    definition: {
      ar: 'قيمة شاذة سببها خطأ في الإدخال أو القياس، مثل عمر 160 سنة.',
      en: 'An outlier caused by an entry or measurement error, such as an age of 160.'
    }
  },
  {
    lesson: '5-2', symbol: 'Du',
    term: { ar: 'البيانات المكررة', en: 'Duplicate Data' },
    definition: {
      ar: 'السجل نفسه مسجل أكثر من مرة بدون قصد. يُحذف بعد التأكد أنه تكرار فعلي.',
      en: 'The same record entered more than once by accident. Remove it after confirming it is a true duplicate.'
    }
  },
  {
    lesson: '5-2', symbol: 'Ic',
    term: { ar: 'التعويض', en: 'Imputation' },
    definition: {
      ar: 'ملء القيمة المفقودة بقيمة تقديرية مثل المتوسط أو الوسيط.',
      en: 'Filling a missing value with an estimate such as the mean or median.'
    }
  },
  {
    lesson: '5-2', symbol: 'Ty',
    term: { ar: 'تحويل نوع البيانات', en: 'Data Type Conversion' },
    definition: {
      ar: 'تغيير النوع، مثل تحويل النص "123" إلى رقم يمكن حسابه.',
      en: 'Changing the type, such as turning the text "123" into a number you can calculate with.'
    }
  },
  {
    lesson: '5-2', symbol: 'N01',
    term: { ar: 'التحويل الكمي', en: 'Normalization (Min–Max)' },
    definition: {
      ar: 'ضغط القيم لتقع بين 0 و1 حتى يمكن مقارنة مقاييس مختلفة.',
      en: 'Squeezing values into the range 0 to 1 so that different scales can be compared.'
    }
  },
  {
    lesson: '5-2', symbol: 'Z',
    term: { ar: 'التوحيد القياسي', en: 'Standardization' },
    definition: {
      ar: 'تحويل القيم ليصبح متوسطها 0 وانحرافها المعياري 1.',
      en: 'Converting values so that their mean is 0 and standard deviation is 1.'
    }
  },
  {
    lesson: '5-2', symbol: 'Pv',
    term: { ar: 'المحور', en: 'Pivot' },
    definition: {
      ar: 'تحويل الصفوف الطويلة إلى جدول من صفوف وأعمدة.',
      en: 'Turning long rows into a table of rows and columns.'
    }
  },
  {
    lesson: '5-2', symbol: 'Jn',
    term: { ar: 'الربط', en: 'Join' },
    definition: {
      ar: 'دمج مجموعتي بيانات من خلال عنصر مشترك مثل رقم الطالب.',
      en: 'Merging two sets of data through a shared item such as a student number.'
    }
  },
  {
    lesson: '5-2', symbol: 'Ag',
    term: { ar: 'التجميع حسب المجموعة', en: 'Aggregation' },
    definition: {
      ar: 'تلخيص البيانات لكل مجموعة، مثل متوسط الدرجات لكل فصل.',
      en: 'Summarising data for each group, such as the average mark of each class.'
    }
  },
  {
    lesson: '5-3', symbol: 'OD',
    term: { ar: 'البيانات المفتوحة', en: 'Open Data' },
    definition: {
      ar: 'بيانات منشورة للجميع لإعادة استخدامها وفق شروط واضحة.',
      en: 'Data published for everyone to reuse under clear terms.'
    }
  },
  {
    lesson: '5-3', symbol: 'WB',
    term: { ar: 'البيانات المفتوحة للبنك الدولي', en: 'World Bank Open Data' },
    definition: {
      ar: 'موقع يقدم إحصاءات عن اقتصاد الدول وسكانها وغيرها.',
      en: 'A site offering statistics on countries\' economies, populations and more.'
    }
  },
  {
    lesson: '5-3', symbol: 'UN',
    term: { ar: 'بيانات الأمم المتحدة', en: 'UN Data' },
    definition: {
      ar: 'بوابة الأمم المتحدة للإحصاءات الدولية.',
      en: 'The United Nations\' gateway to international statistics.'
    }
  },
  {
    lesson: '5-3', symbol: 'Kg',
    term: { ar: 'منصة Kaggle', en: 'Kaggle' },
    definition: {
      ar: 'منصة لمشاركة مجموعات البيانات والتدرب على تحليلها.',
      en: 'A platform for sharing datasets and practising data analysis.'
    }
  },
  {
    lesson: '5-3', symbol: '/x',
    term: { ar: 'نقطة النهاية', en: 'Endpoint' },
    definition: {
      ar: 'العنوان المحدد داخل واجهة برمجة التطبيقات الذي ترسل إليه طلبك.',
      en: 'The specific address within an API that you send your request to.'
    }
  },
  {
    lesson: '5-3', symbol: 'Tu',
    term: { ar: 'شروط الاستخدام', en: 'Terms of Use' },
    definition: {
      ar: 'القواعد التي تحدد ما يُسمح به عند استخدام البيانات.',
      en: 'The rules that say what you may do with the data.'
    }
  },
  {
    lesson: '5-3', symbol: 'Ci',
    term: { ar: 'الإشارة إلى المصدر', en: 'Source Citation' },
    definition: {
      ar: 'كتابة من أين جاءت البيانات: المزود والاسم والتاريخ والرابط.',
      en: 'Writing where the data came from: provider, name, date and link.'
    }
  },
  {
    lesson: '6-1', symbol: 'Inf',
    term: { ar: 'الاستدلال الإحصائي', en: 'Statistical Inference' },
    definition: {
      ar: 'استنتاج خصائص المجتمع من عينة، مع قدر من عدم اليقين.',
      en: 'Concluding what a population is like from a sample, with some uncertainty.'
    }
  },
  {
    lesson: '6-1', symbol: 'Es',
    term: { ar: 'التقدير', en: 'Estimation' },
    definition: {
      ar: 'استنتاج قيمة عن المجتمع، مثل متوسطه، بالأرقام.',
      en: 'Working out a value about the population, such as its mean, in numbers.'
    }
  },
  {
    lesson: '6-1', symbol: '•',
    term: { ar: 'التقدير النقطي', en: 'Point Estimate' },
    definition: {
      ar: 'تقدير بقيمة واحدة: متوسط الطول 168 سم.',
      en: 'An estimate as a single value: the mean height is 168 cm.'
    }
  },
  {
    lesson: '6-1', symbol: '[ ]',
    term: { ar: 'التقدير بفترة', en: 'Interval Estimate' },
    definition: {
      ar: 'تقدير بمدى من القيم: متوسط الطول بين 165 و171 سم.',
      en: 'An estimate as a range: the mean height is between 165 and 171 cm.'
    }
  },
  {
    lesson: '6-1', symbol: '95',
    term: { ar: 'فترة الثقة ومستوى الثقة', en: 'Confidence Interval and Level' },
    definition: {
      ar: 'مدى محسوب من العينة. مستوى ثقة 95% يعني أن 95% من الفترات المحسوبة بهذه الطريقة ستحتوي القيمة الحقيقية.',
      en: 'A range computed from a sample. A 95% level means that 95% of intervals made this way would contain the true value.'
    }
  },
  {
    lesson: '6-1', symbol: 'Hp',
    term: { ar: 'اختبار الفرضيات', en: 'Hypothesis Testing' },
    definition: {
      ar: 'استخدام بيانات العينة للحكم على ادعاء بخصوص المجتمع.',
      en: 'Using sample data to judge a claim about a population.'
    }
  },
  {
    lesson: '6-1', symbol: 'H₀',
    term: { ar: 'فرضية العدم', en: 'Null Hypothesis (H₀)' },
    definition: {
      ar: 'نقطة البداية التي تقول "لا فرق" أو "لا علاقة".',
      en: 'The starting point, which says "no difference" or "no relationship".'
    }
  },
  {
    lesson: '6-1', symbol: 'H₁',
    term: { ar: 'الفرضية البديلة', en: 'Alternative Hypothesis (H₁)' },
    definition: {
      ar: 'ما نبحث عن دليل عليه: يوجد فرق أو علاقة.',
      en: 'What we look for evidence of: there is a difference or relationship.'
    }
  },
  {
    lesson: '6-1', symbol: 'p',
    term: { ar: 'القيمة الاحتمالية', en: 'p-value' },
    definition: {
      ar: 'احتمال الحصول على نتيجة بهذا التطرف أو أشد إذا كانت فرضية العدم صحيحة.',
      en: 'The probability of a result at least this extreme if the null hypothesis were true.'
    }
  },
  {
    lesson: '6-1', symbol: 'α',
    term: { ar: 'مستوى الدلالة', en: 'Significance Level (α)' },
    definition: {
      ar: 'حد يُختار قبل الاختبار، مثل 0.05. نرفض فرضية العدم إذا كانت p أصغر منه أو تساويه.',
      en: 'A threshold chosen before the test, such as 0.05. We reject the null hypothesis if p is at or below it.'
    }
  },
  {
    lesson: '6-1', symbol: 'Sig',
    term: { ar: 'الدلالة الإحصائية', en: 'Statistical Significance' },
    definition: {
      ar: 'نتيجة يصعب تفسيرها بالصدفة وحدها. لا تعني بالضرورة أن الفرق مهم عملياً.',
      en: 'A result hard to explain by chance alone. It does not necessarily mean the difference matters in practice.'
    }
  },
  {
    lesson: '6-1', symbol: 'T1',
    term: { ar: 'خطأ النوع الأول', en: 'Type I Error' },
    definition: {
      ar: 'رفض فرضية العدم وهي صحيحة: إنذار كاذب.',
      en: 'Rejecting the null hypothesis when it is true: a false alarm.'
    }
  },
  {
    lesson: '6-1', symbol: 'T2',
    term: { ar: 'خطأ النوع الثاني', en: 'Type II Error' },
    definition: {
      ar: 'عدم رفض فرضية العدم وهي خاطئة: فرق حقيقي لم نكتشفه.',
      en: 'Not rejecting the null hypothesis when it is false: a real difference missed.'
    }
  },
  {
    lesson: '6-1', symbol: 'Ps+',
    term: { ar: 'الأهمية العملية', en: 'Practical Significance' },
    definition: {
      ar: 'أن يكون الفرق كبيراً بما يكفي ليؤثر في الواقع، وليس فقط دالاً إحصائياً.',
      en: 'The difference is large enough to matter in real life, not just statistically significant.'
    }
  },
  {
    lesson: '6-2', symbol: 'Rg',
    term: { ar: 'تحليل الانحدار', en: 'Regression Analysis' },
    definition: {
      ar: 'التعبير عن العلاقة بين المتغيرات بمعادلة تساعد على التنبؤ.',
      en: 'Expressing the relationship between variables as an equation that helps prediction.'
    }
  },
  {
    lesson: '6-2', symbol: 'y',
    term: { ar: 'متغير الاستجابة', en: 'Response Variable' },
    definition: {
      ar: 'النتيجة التي نريد تفسيرها أو التنبؤ بها.',
      en: 'The outcome we want to explain or predict.'
    }
  },
  {
    lesson: '6-2', symbol: 'x',
    term: { ar: 'المتغير التفسيري', en: 'Explanatory Variable' },
    definition: {
      ar: 'المدخل الذي نستخدمه للتفسير أو التنبؤ، وليس سبباً بالضرورة.',
      en: 'The input used to explain or predict. It is not necessarily a cause.'
    }
  },
  {
    lesson: '6-2', symbol: '1x',
    term: { ar: 'الانحدار البسيط', en: 'Simple Regression' },
    definition: {
      ar: 'انحدار بمتغير تفسيري واحد: y = ax + b.',
      en: 'Regression with one explanatory variable: y = ax + b.'
    }
  },
  {
    lesson: '6-2', symbol: 'nx',
    term: { ar: 'الانحدار المتعدد', en: 'Multiple Regression' },
    definition: {
      ar: 'انحدار بمتغيرين تفسيريين أو أكثر، مثل سعر المنزل من مساحته وعمره.',
      en: 'Regression with two or more explanatory variables, such as a house\'s price from its size and age.'
    }
  },
  {
    lesson: '6-2', symbol: 'a',
    term: { ar: 'المعامل', en: 'Coefficient' },
    definition: {
      ar: 'الوزن المضروب في المتغير التفسيري: مقدار تغير y مع زيادة x بوحدة واحدة.',
      en: 'The weight multiplying an explanatory variable: how much y changes when x rises by one.'
    }
  },
  {
    lesson: '6-2', symbol: 'b',
    term: { ar: 'نقطة التقاطع', en: 'Intercept' },
    definition: {
      ar: 'الثابت في المعادلة: قيمة y عندما تكون x صفراً.',
      en: 'The constant in the equation: the value of y when x is zero.'
    }
  },
  {
    lesson: '6-2', symbol: 'LS',
    term: { ar: 'المربعات الصغرى', en: 'Least Squares' },
    definition: {
      ar: 'طريقة تختار الخط الذي يجعل مجموع مربعات الأخطاء أصغر ما يمكن.',
      en: 'A method that picks the line making the sum of squared errors as small as possible.'
    }
  },
  {
    lesson: '6-2', symbol: 'Rz',
    term: { ar: 'المتبقي', en: 'Residual' },
    definition: {
      ar: 'الفرق بين القيمة الفعلية والقيمة التي توقعها النموذج.',
      en: 'The gap between the actual value and the one the model predicted.'
    }
  },
  {
    lesson: '6-2', symbol: 'R²',
    term: { ar: 'معامل التحديد', en: 'Coefficient of Determination (R²)' },
    definition: {
      ar: 'نسبة التباين التي يفسرها النموذج، وكلما اقتربت من 1 كان التفسير أفضل.',
      en: 'The share of variation the model explains. The closer to 1, the better.'
    }
  },
  {
    lesson: '6-2', symbol: 'RM',
    term: { ar: 'الجذر التربيعي لمتوسط مربعات الخطأ', en: 'Root Mean Squared Error (RMSE)' },
    definition: {
      ar: 'مقياس لحجم خطأ التنبؤ يعطي وزناً أكبر للأخطاء الكبيرة.',
      en: 'A measure of prediction error that gives more weight to large errors.'
    }
  },
  {
    lesson: '6-2', symbol: 'MAE',
    term: { ar: 'متوسط الخطأ المطلق', en: 'Mean Absolute Error (MAE)' },
    definition: {
      ar: 'متوسط حجم الأخطاء بدون إشارة، وهو أقل تأثراً بالقيم المتطرفة.',
      en: 'The average size of the errors, ignoring sign. Extreme values affect it less.'
    }
  },
  {
    lesson: '6-2', symbol: 'Of',
    term: { ar: 'الملاءمة المفرطة', en: 'Overfitting' },
    definition: {
      ar: 'نموذج حفظ تفاصيل البيانات وتشويشها، فيفشل مع بيانات جديدة.',
      en: 'A model that memorised the details and noise of its data, so it fails on new data.'
    }
  },
  {
    lesson: '6-2', symbol: 'r',
    term: { ar: 'الارتباط', en: 'Correlation' },
    definition: {
      ar: 'تغير متغيرين معاً. لا يكفي لإثبات أن أحدهما يسبب الآخر.',
      en: 'Two variables changing together. It is not enough to prove that one causes the other.'
    }
  },
  {
    lesson: '6-2', symbol: 'Ca',
    term: { ar: 'السببية', en: 'Causation' },
    definition: {
      ar: 'أن يؤدي تغير شيء إلى تغير شيء آخر فعلاً.',
      en: 'A change in one thing really bringing about a change in another.'
    }
  },
  {
    lesson: '6-2', symbol: 'Cx',
    term: { ar: 'العامل المربك', en: 'Confounding Factor' },
    definition: {
      ar: 'سبب ثالث خفي وراء ارتباط شيئين، مثل الحر مع الآيس كريم وحوادث الغرق.',
      en: 'A hidden third cause behind a correlation, such as hot weather behind ice cream sales and drownings.'
    }
  },
  {
    lesson: '6-3', symbol: 'Vz',
    term: { ar: 'تصور البيانات', en: 'Data Visualization' },
    definition: {
      ar: 'عرض البيانات كرسوم حتى ترى العين أنماطها بسرعة.',
      en: 'Showing data as charts so the eye can quickly see its patterns.'
    }
  },
  {
    lesson: '6-3', symbol: 'Hm',
    term: { ar: 'الخريطة الحرارية', en: 'Heat Map' },
    definition: {
      ar: 'شبكة ملونة يدل لون كل خلية فيها على مقدار القيمة.',
      en: 'A coloured grid in which each cell\'s colour shows the size of its value.'
    }
  },
  {
    lesson: '6-3', symbol: 'Mk',
    term: { ar: 'مخطط المستطيلات (الفسيفساء)', en: 'Mosaic Plot' },
    definition: {
      ar: 'مستطيلات تدل مساحاتها على نسب فئات متغيرين معاً.',
      en: 'Rectangles whose areas show the proportions of two categorical variables together.'
    }
  },
  {
    lesson: '6-3', symbol: 'Xt',
    term: { ar: 'الجدولة المتقاطعة', en: 'Cross Tabulation' },
    definition: {
      ar: 'جدول يعد الحالات لكل تركيبة من فئات متغيرين.',
      en: 'A table counting the cases for each combination of two variables\' categories.'
    }
  },
  {
    lesson: '6-3', symbol: 'Op',
    term: { ar: 'التراكب الزائد للنقاط', en: 'Overplotting' },
    definition: {
      ar: 'نقاط كثيرة فوق بعضها تخفي الكثافة الحقيقية للبيانات.',
      en: 'So many points on top of each other that the real density is hidden.'
    }
  },
  {
    lesson: '6-3', symbol: 'Sy',
    term: { ar: 'سرد قصص البيانات', en: 'Data Storytelling' },
    definition: {
      ar: 'ترتيب الرسوم والكلام لتوصيل رسالة واحدة واضحة وصادقة.',
      en: 'Arranging charts and words to deliver one clear, honest message.'
    }
  },
  {
    lesson: '6-3', symbol: 'Mg',
    term: { ar: 'الرسم البياني المضلل', en: 'Misleading Graph' },
    definition: {
      ar: 'رسم يشوه تصميمه الحقيقة، مثل محور مقطوع يضخم فرقاً صغيراً.',
      en: 'A chart whose design distorts the truth, such as a cut axis that exaggerates a small difference.'
    }
  },
  {
    lesson: '7-1', symbol: 'Su',
    term: { ar: 'التعلم الخاضع للإشراف', en: 'Supervised Learning' },
    definition: {
      ar: 'التعلم من أمثلة مرفق بكل منها إجابتها الصحيحة.',
      en: 'Learning from examples that each come with the right answer.'
    }
  },
  {
    lesson: '7-1', symbol: 'Un',
    term: { ar: 'التعلم غير الخاضع للإشراف', en: 'Unsupervised Learning' },
    definition: {
      ar: 'اكتشاف مجموعات أو أنماط في بيانات بدون إجابات جاهزة.',
      en: 'Finding groups or patterns in data that has no ready answers.'
    }
  },
  {
    lesson: '7-1', symbol: 'RL',
    term: { ar: 'التعلم المعزز', en: 'Reinforcement Learning' },
    definition: {
      ar: 'تعلم الإجراءات بالتجربة اعتماداً على المكافآت والعقاب.',
      en: 'Learning which actions to take by trial, guided by rewards and penalties.'
    }
  },
  {
    lesson: '7-1', symbol: 'Lab',
    term: { ar: 'الوسم', en: 'Label' },
    definition: {
      ar: 'الإجابة الصحيحة المرفقة بالمثال في بيانات التدريب.',
      en: 'The right answer attached to an example in the training data.'
    }
  },
  {
    lesson: '7-1', symbol: 'Ft',
    term: { ar: 'السمة', en: 'Feature' },
    definition: {
      ar: 'خاصية في البيانات تساعد على التنبؤ، مثل الطول أو اللون.',
      en: 'A property in the data that helps prediction, such as height or colour.'
    }
  },
  {
    lesson: '7-1', symbol: 'Cs',
    term: { ar: 'التصنيف', en: 'Classification' },
    definition: {
      ar: 'تحديد الفئة المعروفة التي ينتمي إليها العنصر، مثل رسالة مزعجة أو عادية.',
      en: 'Deciding which known category an item belongs to, such as spam or normal mail.'
    }
  },
  {
    lesson: '7-1', symbol: 'Ku',
    term: { ar: 'التجميع', en: 'Clustering' },
    definition: {
      ar: 'وضع العناصر المتشابهة في مجموعات بدون وسوم مسبقة، ومن طرقه k-means.',
      en: 'Putting similar items into groups without labels. One method is k-means.'
    }
  },
  {
    lesson: '7-1', symbol: '+1',
    term: { ar: 'المكافأة', en: 'Reward' },
    definition: {
      ar: 'قيمة تخبر النموذج بمدى جودة الإجراء الذي اتخذه.',
      en: 'A value telling the model how good its action was.'
    }
  },
  {
    lesson: '7-1', symbol: 'Alg',
    term: { ar: 'الخوارزمية', en: 'Algorithm' },
    definition: {
      ar: 'خطوات محددة ومرتبة لحل مشكلة أو تنفيذ مهمة.',
      en: 'Clear, ordered steps for solving a problem or doing a task.'
    }
  },
  {
    lesson: '7-1', symbol: 'HL',
    term: { ar: 'الإنسان في الحلقة', en: 'Human in the Loop' },
    definition: {
      ar: 'شخص يراجع ناتج النموذج أو يوافق عليه قبل الاعتماد عليه.',
      en: 'A person who reviews or approves the model\'s output before it is relied on.'
    }
  },
  {
    lesson: '7-2', symbol: 'Nd',
    term: { ar: 'العقدة (الخلية العصبية)', en: 'Node (Neuron)' },
    definition: {
      ar: 'أصغر وحدة معالجة في الشبكة: تجمع المدخلات الموزونة وتخرج قيمة.',
      en: 'The network\'s smallest processing unit: it sums weighted inputs and outputs a value.'
    }
  },
  {
    lesson: '7-2', symbol: 'Ly',
    term: { ar: 'الطبقة', en: 'Layer' },
    definition: {
      ar: 'مجموعة من العقد تعمل معاً في مرحلة واحدة.',
      en: 'A group of nodes working together at one stage.'
    }
  },
  {
    lesson: '7-2', symbol: 'Li',
    term: { ar: 'طبقة الإدخال', en: 'Input Layer' },
    definition: {
      ar: 'الطبقة التي تستقبل البيانات، مثل نقاط الصورة.',
      en: 'The layer that receives the data, such as an image\'s pixels.'
    }
  },
  {
    lesson: '7-2', symbol: 'Lh',
    term: { ar: 'الطبقة المخفية', en: 'Hidden Layer' },
    definition: {
      ar: 'الطبقة التي تعالج البيانات وتستخرج السمات بين الإدخال والإخراج.',
      en: 'The layer that processes data and extracts features between input and output.'
    }
  },
  {
    lesson: '7-2', symbol: 'Lo',
    term: { ar: 'طبقة الإخراج', en: 'Output Layer' },
    definition: {
      ar: 'الطبقة التي تعطي النتيجة النهائية.',
      en: 'The layer that gives the final result.'
    }
  },
  {
    lesson: '7-2', symbol: 'W',
    term: { ar: 'الوزن', en: 'Weight' },
    definition: {
      ar: 'رقم يحدد مقدار تأثير كل مدخل في ناتج العقدة واتجاهه.',
      en: 'A number setting how much, and in which direction, each input affects a node\'s output.'
    }
  },
  {
    lesson: '7-2', symbol: 'Bs',
    term: { ar: 'حد الانحياز', en: 'Bias Term' },
    definition: {
      ar: 'رقم يضاف إلى مجموع المدخلات الموزونة. يختلف عن تحيز البيانات.',
      en: 'A number added to the weighted sum. It is different from bias in data.'
    }
  },
  {
    lesson: '7-2', symbol: 'ƒ',
    term: { ar: 'دالة التنشيط', en: 'Activation Function' },
    definition: {
      ar: 'دالة تحول المجموع الموزون إلى القيمة التي تنتقل إلى الطبقة التالية.',
      en: 'A function that turns the weighted sum into the value passed to the next layer.'
    }
  },
  {
    lesson: '7-2', symbol: 'Tg',
    term: { ar: 'التدريب', en: 'Training' },
    definition: {
      ar: 'ضبط الأوزان خطوة بخطوة اعتماداً على البيانات حتى يقل الخطأ.',
      en: 'Adjusting the weights step by step, using data, until the error shrinks.'
    }
  },
  {
    lesson: '7-2', symbol: 'Hf',
    term: { ar: 'السمات الهرمية', en: 'Hierarchical Features' },
    definition: {
      ar: 'سمات تُبنى من البسيط إلى المعقد: حواف، ثم أجزاء، ثم شكل كامل.',
      en: 'Features built from simple to complex: edges, then parts, then a whole shape.'
    }
  },
  {
    lesson: '7-2', symbol: 'Gz',
    term: { ar: 'التعميم', en: 'Generalization' },
    definition: {
      ar: 'قدرة النموذج على العمل بشكل صحيح مع بيانات لم يرها من قبل.',
      en: 'A model\'s ability to work correctly on data it has never seen.'
    }
  },
  {
    lesson: '7-2', symbol: 'GPU',
    term: { ar: 'وحدة معالجة الرسومات', en: 'Graphics Processing Unit (GPU)' },
    definition: {
      ar: 'معالج ينفذ عمليات كثيرة في الوقت نفسه، لذلك يسرّع تدريب الشبكات.',
      en: 'A processor that does many operations at once, which speeds up training networks.'
    }
  },
  {
    lesson: '7-3', symbol: 'LM',
    term: { ar: 'نموذج اللغة', en: 'Language Model' },
    definition: {
      ar: 'نموذج تعلم احتمالات تتابع الكلمات، فيستطيع توقع ما يأتي بعدها.',
      en: 'A model that has learned how likely words are to follow each other, so it can predict what comes next.'
    }
  },
  {
    lesson: '7-3', symbol: 'LLM',
    term: { ar: 'نموذج اللغة الكبير', en: 'Large Language Model (LLM)' },
    definition: {
      ar: 'نموذج لغة ضخم تدرب على كميات هائلة من النصوص ويؤدي مهام متعددة.',
      en: 'A very large language model, trained on vast amounts of text and able to do many tasks.'
    }
  },
  {
    lesson: '7-3', symbol: 'Tk',
    term: { ar: 'الرمز', en: 'Token' },
    definition: {
      ar: 'قطعة النص التي يتعامل معها النموذج: كلمة أو جزء من كلمة أو علامة ترقيم.',
      en: 'The piece of text a model handles: a word, part of a word or a punctuation mark.'
    }
  },
  {
    lesson: '7-3', symbol: 'Nx',
    term: { ar: 'التنبؤ بالرمز التالي', en: 'Next-Token Prediction' },
    definition: {
      ar: 'الطريقة التي يكتب بها النموذج: يختار رمزاً مناسباً للسياق ثم يكرر.',
      en: 'How a model writes: it picks a token that fits the context, then repeats.'
    }
  },
  {
    lesson: '7-3', symbol: 'Pm',
    term: { ar: 'معلمات النموذج', en: 'Parameters' },
    definition: {
      ar: 'القيم التي يضبطها التدريب داخل النموذج، وقد تصل إلى مليارات.',
      en: 'The values that training sets inside a model. There can be billions.'
    }
  },
  {
    lesson: '7-3', symbol: 'RH',
    term: { ar: 'التعلم المعزز من ملاحظات البشر', en: 'RLHF' },
    definition: {
      ar: 'ضبط إجابات النموذج اعتماداً على تقييم الناس لها. لا يضمن صحة كل إجابة.',
      en: 'Tuning a model\'s answers using people\'s ratings. It does not guarantee every answer is right.'
    }
  },
  {
    lesson: '7-3', symbol: 'Mm',
    term: { ar: 'تعدد الوسائط', en: 'Multimodal' },
    definition: {
      ar: 'نموذج واحد يتعامل مع أكثر من نوع من البيانات، مثل النص والصورة والصوت.',
      en: 'One model handling more than one kind of data, such as text, images and sound.'
    }
  },
  {
    lesson: '7-3', symbol: 'Tx',
    term: { ar: 'المحول', en: 'Transformer' },
    definition: {
      ar: 'بنية الشبكة العصبية التي تقوم عليها معظم نماذج اللغة الكبيرة الحديثة.',
      en: 'The neural network design behind most modern large language models.'
    }
  },
  {
    lesson: '7-3', symbol: 'Fc',
    term: { ar: 'التحقق من الحقائق', en: 'Fact-Checking' },
    definition: {
      ar: 'مقارنة ادعاء بمصدر موثوق قبل تصديقه أو نشره.',
      en: 'Comparing a claim with a reliable source before believing or sharing it.'
    }
  }
];
