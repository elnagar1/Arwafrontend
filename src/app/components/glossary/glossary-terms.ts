export interface LocalizedText {
  ar: string;
  en: string;
}

export interface GlossaryTerm {
  /** Key into GLOSSARY_LESSONS. */
  lesson: string;
  term: LocalizedText;
  definition: LocalizedText;
}

export const GLOSSARY_LESSONS: Record<string, LocalizedText> = {
  '1-1': { ar: '1-1 تكنولوجيا المعلومات والمجتمع', en: '1-1 Information Technology and Society' },
  '1-2': { ar: '1-2 كيف يعمل الذكاء الاصطناعي', en: '1-2 How AI Works' },
  '1-4': { ar: '1-4 القضايا الأخلاقية', en: '1-4 Ethical Issues' },
  '2-1': { ar: '2-1 تقنيات التشفير والمصادقة', en: '2-1 Encryption and Authentication Technologies' },
  '2-2': { ar: '2-2 تصميم أمن الشبكات', en: '2-2 Network Security Design' },
  '2-3': { ar: '2-3 الاستجابة للحوادث', en: '2-3 Incident Response' },
  '3-1': { ar: '3-1 البنية العامة لتطبيقات الويب', en: '3-1 General Architecture of Web Applications' },
  '3-2': { ar: '3-2 طرق اتصال تطبيقات الويب', en: '3-2 How Web Applications Communicate' },
  '3-3': { ar: '3-3 تقنية الواجهة الأمامية', en: '3-3 Frontend Technology' },
  '4-1': { ar: '4-1 أنواع الوسائط', en: '4-1 Types of Media' },
  '4-2': { ar: '4-2 تصميم المعلومات', en: '4-2 Information Design' },
  '4-3': { ar: '4-3 طرق التقييم', en: '4-3 Evaluation Methods' },
  '4-4': { ar: '4-4 عملية التحسين التكراري', en: '4-4 The Iterative Improvement Process' }
};

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    lesson: '1-1',
    term: { ar: 'قانون مور (Moore\'s Law)', en: 'Moore\'s Law' },
    definition: {
      ar: 'الملاحظة القائلة إن عدد الترانزستورات في الشريحة يتضاعف تقريباً كل عامين، مما يزيد سرعة الحوسبة ويقلل حجم الأجهزة.',
      en: 'The observation that the number of transistors on a chip doubles roughly every two years, making computing faster and devices smaller.'
    }
  },
  {
    lesson: '1-1',
    term: { ar: 'الحوسبة الطرفية (Edge Computing)', en: 'Edge Computing' },
    definition: {
      ar: 'معالجة البيانات على الجهاز نفسه أو بالقرب منه فوراً بدلاً من إرسالها إلى السحابة، مفيدة للقيادة الذاتية لتقليل زمن الاستجابة.',
      en: 'Processing data immediately on or near the device itself instead of sending it to the cloud. Useful in self-driving cars to cut response time.'
    }
  },
  {
    lesson: '1-2',
    term: { ar: 'الذكاء الاصطناعي (AI)', en: 'Artificial Intelligence (AI)' },
    definition: {
      ar: 'مجال واسع يضم أنظمة حاسوبية تستطيع تنفيذ مهام تحاكي القدرات البشرية مثل التعلم والتنبؤ والتعرف.',
      en: 'A broad field of computer systems that can carry out tasks resembling human abilities, such as learning, prediction and recognition.'
    }
  },
  {
    lesson: '1-2',
    term: { ar: 'التعلم الآلي (Machine Learning)', en: 'Machine Learning' },
    definition: {
      ar: 'فرع من الذكاء الاصطناعي تتعلم فيه النماذج أنماطاً من البيانات لإجراء تنبؤات دون برمجة قواعد صريحة.',
      en: 'A branch of AI in which models learn patterns from data to make predictions, without explicitly programmed rules.'
    }
  },
  {
    lesson: '1-2',
    term: { ar: 'التعلم العميق (Deep Learning)', en: 'Deep Learning' },
    definition: {
      ar: 'أسلوب من أساليب التعلم الآلي يعتمد على شبكات عصبية متعددة الطبقات للتعلم من بيانات ضخمة معقدة كالصور والصوت.',
      en: 'A machine learning approach that uses multi-layered neural networks to learn from large, complex data such as images and audio.'
    }
  },
  {
    lesson: '1-2',
    term: { ar: 'الشبكة العصبية (Neural Network)', en: 'Neural Network' },
    definition: {
      ar: 'نموذج حاسوبي مستوحى بصورة مبسطة من فكرة ترابط العصبونات في الدماغ البشري.',
      en: 'A computing model loosely inspired by the way neurons connect in the human brain.'
    }
  },
  {
    lesson: '1-2',
    term: { ar: 'الذكاء الاصطناعي التوليدي (GenAI)', en: 'Generative AI (GenAI)' },
    definition: {
      ar: 'ذكاء اصطناعي يستخدم التعلم العميق لتوليد بيانات جديدة تماماً مثل النصوص (ChatGPT) والصور.',
      en: 'AI that uses deep learning to generate entirely new data, such as text (ChatGPT) and images.'
    }
  },
  {
    lesson: '1-2',
    term: { ar: 'الهلوسة (Hallucination)', en: 'Hallucination' },
    definition: {
      ar: 'إنتاج الذكاء الاصطناعي التوليدي لمعلومات تبدو مقنعة ومعقولة لكنها غير صحيحة أو غير مبنية على حقائق.',
      en: 'When generative AI produces information that sounds convincing and plausible but is incorrect or not based on facts.'
    }
  },
  {
    lesson: '1-4',
    term: { ar: 'التحيز الخوارزمي (Algorithmic Bias)', en: 'Algorithmic Bias' },
    definition: {
      ar: 'نمط في مخرجات الذكاء الاصطناعي يؤدي إلى نتائج غير عادلة أو تمييزية، ينشأ غالباً بسبب بيانات تدريب متحيزة.',
      en: 'A pattern in AI output that leads to unfair or discriminatory results, often caused by biased training data.'
    }
  },
  {
    lesson: '1-4',
    term: { ar: 'الشفافية (Transparency)', en: 'Transparency' },
    definition: {
      ar: 'إظهار عملية اتخاذ القرار في الذكاء الاصطناعي بوضوح، ويتعلق بالذكاء الاصطناعي القابل للتفسير (XAI).',
      en: 'Making an AI system\'s decision process clearly visible. Related to explainable AI (XAI).'
    }
  },
  {
    lesson: '1-4',
    term: { ar: 'المساءلة (Accountability)', en: 'Accountability' },
    definition: {
      ar: 'تحديد الجهات المسؤولة عن النظام وقراراته وآثاره وإمكان محاسبتها.',
      en: 'Identifying who is responsible for a system, its decisions and its effects, and being able to hold them to account.'
    }
  },
  {
    lesson: '2-1',
    term: { ar: 'HTTPS', en: 'HTTPS' },
    definition: {
      ar: 'نظام وبروتوكول لإجراء اتصالات الويب بأمان باستخدام التشفير واكتشاف التلاعب والشهادات الرقمية.',
      en: 'A protocol for communicating securely on the web using encryption, tamper detection and digital certificates.'
    }
  },
  {
    lesson: '2-1',
    term: { ar: 'التشفير المتماثل (Symmetric Encryption)', en: 'Symmetric Encryption' },
    definition: {
      ar: 'استخدام مفتاح واحد لتبادل البيانات بسرعة وفعالية بعد إنشاء الاتصال الآمن.',
      en: 'Using a single key to exchange data quickly and efficiently once a secure connection has been set up.'
    }
  },
  {
    lesson: '2-1',
    term: { ar: 'المصادقة الثنائية (2FA)', en: 'Two-Factor Authentication (2FA)' },
    definition: {
      ar: 'استخدام عاملين مستقلين من فئتين مختلفتين (مثل كلمة المرور وهاتف محمول) لإثبات هوية المستخدم.',
      en: 'Using two independent factors from different categories (such as a password and a mobile phone) to prove a user\'s identity.'
    }
  },
  {
    lesson: '2-2',
    term: { ar: 'جدار الحماية (Firewall)', en: 'Firewall' },
    definition: {
      ar: 'نظام يراقب حركة مرور الشبكة ويسمح أو يمنع الاتصال عند نقطة الدخول بناءً على قواعد محددة مسبقاً.',
      en: 'A system that monitors network traffic and allows or blocks connections at the entry point based on predefined rules.'
    }
  },
  {
    lesson: '2-2',
    term: { ar: 'المنطقة المعزولة (DMZ)', en: 'Demilitarized Zone (DMZ)' },
    definition: {
      ar: 'منطقة توضع فيها الخوادم المواجهة للجمهور مفصولة جزئياً عن الشبكة الداخلية الحساسة لحمايتها.',
      en: 'An area for public-facing servers, partly separated from the sensitive internal network in order to protect it.'
    }
  },
  {
    lesson: '2-2',
    term: { ar: 'الدفاع في العمق (Defense in Depth)', en: 'Defense in Depth' },
    definition: {
      ar: 'تكديس الإجراءات الأمنية في طبقات متعددة بحيث إذا فشلت طبقة تصدت الأخرى للهجوم.',
      en: 'Stacking security measures in several layers, so that if one layer fails another stops the attack.'
    }
  },
  {
    lesson: '2-2',
    term: { ar: 'نهج انعدام الثقة (Zero Trust)', en: 'Zero Trust' },
    definition: {
      ar: 'نهج أمني لا يمنح الثقة تلقائياً لأي مستخدم أو جهاز بمجرد دخوله الشبكة، بل يتحقق من كل عملية وصول.',
      en: 'A security approach that never trusts a user or device automatically just because it is inside the network, and verifies every access.'
    }
  },
  {
    lesson: '2-3',
    term: { ar: 'الحادث الأمني (Security Incident)', en: 'Security Incident' },
    definition: {
      ar: 'حدث يؤثر في سرية المعلومات أو سلامتها أو توافرها كالاختراقات وتسرب البيانات.',
      en: 'An event that affects the confidentiality, integrity or availability of information, such as breaches and data leaks.'
    }
  },
  {
    lesson: '3-1',
    term: { ar: 'تطبيق الويب (Web App)', en: 'Web App' },
    definition: {
      ar: 'تطبيق يُستخدم عادة عبر متصفح الويب (مثل متجر إلكتروني أو بريد) ويعتمد على واجهة أمامية وخلفية وقاعدة بيانات.',
      en: 'An application normally used through a web browser (such as an online store or email), built on a frontend, a backend and a database.'
    }
  },
  {
    lesson: '3-1',
    term: { ar: 'الواجهة الأمامية (Frontend)', en: 'Frontend' },
    definition: {
      ar: 'الشاشة التي يراها المستخدمون ويتفاعلون معها، وتُبنى بواسطة HTML و CSS و JavaScript.',
      en: 'The screens users see and interact with, built with HTML, CSS and JavaScript.'
    }
  },
  {
    lesson: '3-1',
    term: { ar: 'الواجهة الخلفية (Backend)', en: 'Backend' },
    definition: {
      ar: 'الجزء الذي يعمل على الخادم ويقوم بالمعالجة الخفية للطلبات وتطبيق قواعد العمل.',
      en: 'The part that runs on the server, processing requests behind the scenes and applying the business rules.'
    }
  },
  {
    lesson: '3-2',
    term: { ar: 'API (واجهة برمجة التطبيقات)', en: 'API (Application Programming Interface)' },
    definition: {
      ar: 'مجموعة قواعد تتيح لبرمجيات مختلفة تبادل البيانات والاتصال ببعضها البعض.',
      en: 'A set of rules that lets different software exchange data and communicate with each other.'
    }
  },
  {
    lesson: '3-2',
    term: { ar: 'JSON', en: 'JSON' },
    definition: {
      ar: 'صيغة بيانات نصية بسيطة قابلة للقراءة تُستخدم لتبادل البيانات بين الخادم والعميل.',
      en: 'A simple, readable text format used to exchange data between server and client.'
    }
  },
  {
    lesson: '3-3',
    term: { ar: 'التصميم المتجاوب (Responsive Design)', en: 'Responsive Design' },
    definition: {
      ar: 'أسلوب تصميم يُضبط فيه التخطيط تلقائياً ليتكيف مع حجم شاشة المستخدم (كمبيوتر أو هاتف).',
      en: 'A design approach in which the layout adjusts automatically to the user\'s screen size (computer or phone).'
    }
  },
  {
    lesson: '4-1',
    term: { ar: 'اتجاه واحد / اتجاهين', en: 'One-Way / Two-Way' },
    definition: {
      ar: 'الاتجاه الواحد هو نقل المعلومة من المرسل للمتلقي فقط (كالتلفزيون). والاتجاهين يسمح بتفاعل المستخدمين ومشاركتهم.',
      en: 'One-way media only carry information from sender to receiver (like television). Two-way media let users interact and take part.'
    }
  },
  {
    lesson: '4-2',
    term: { ar: 'شخصية المستخدم (Persona)', en: 'Persona' },
    definition: {
      ar: 'تمثيل لنمط من المستخدمين يستند إلى أهدافهم واحتياجاتهم لمساعدة فريق التصميم في التركيز على المستخدم.',
      en: 'A representation of a type of user, based on their goals and needs, that helps the design team stay focused on the user.'
    }
  },
  {
    lesson: '4-2',
    term: { ar: 'المخطط الهيكلي (Wireframe)', en: 'Wireframe' },
    definition: {
      ar: 'مخطط أولي لتوزيع أماكن المعلومات والعناصر في صفحة الويب قبل إضافة أي ألوان أو تصميم بصري.',
      en: 'An early sketch of where information and elements go on a web page, before any colors or visual design are added.'
    }
  },
  {
    lesson: '4-2',
    term: { ar: 'مبادئ CRAP', en: 'CRAP Principles' },
    definition: {
      ar: 'أربعة مبادئ بصرية لتنظيم التصميم: التباين (Contrast)، التكرار (Repetition)، المحاذاة (Alignment)، التقارب (Proximity).',
      en: 'Four visual principles for organizing a design: Contrast, Repetition, Alignment and Proximity.'
    }
  },
  {
    lesson: '4-4',
    term: { ar: 'دورة PDCA', en: 'PDCA Cycle' },
    definition: {
      ar: 'دورة للتحسين المستمر تتكون من: خطّط (Plan)، نفّذ (Do)، تحقّق (Check)، تصرّف (Act).',
      en: 'A cycle for continuous improvement made up of Plan, Do, Check and Act.'
    }
  },
  {
    lesson: '4-3',
    term: { ar: 'التقييم النوعي', en: 'Qualitative Evaluation' },
    definition: {
      ar: 'يستخدم الملاحظة والمقابلات لفهم "لماذا" تحدث مشكلات تجربة المستخدم.',
      en: 'Uses observation and interviews to understand "why" user experience problems happen.'
    }
  },
  {
    lesson: '4-3',
    term: { ar: 'التقييم الكمي', en: 'Quantitative Evaluation' },
    definition: {
      ar: 'يستخدم الأرقام والبيانات العددية (مثل PV ومعدل الارتداد) لقياس "كم" التفاعل والنتائج.',
      en: 'Uses numbers and numerical data (such as page views and bounce rate) to measure "how much" interaction and results.'
    }
  }
];
