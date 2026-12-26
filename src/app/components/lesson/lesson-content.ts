export interface LessonText {
  title: string;
  content: string;
}

export const LESSONS: Record<'ar' | 'en', Record<string, LessonText>> = {
  en: {
    '1': {
      title: 'Lesson 1: Number Systems in Computers',
      content: `
        <h3>Introduction</h3>
        <p>Computers do not understand human languages or decimal numbers natively. At their core, processors are made of billions of transistors that can only be in one of two states: <strong>ON (1)</strong> or <strong>OFF (0)</strong>.</p>
        
        <h3>The Binary System (Base 2)</h3>
        <p>Because of this hardware limitation, computers use the Binary number system. Every piece of data—text, images, videos—is converted into a sequence of 1s and 0s.</p>
        <div class="code-block" style="background: #1e293b; color: #e2e8f0; padding: 15px; border-radius: 8px; font-family: monospace; margin: 15px 0;">
          Decimal '5' = Binary '101'<br>
          Decimal '10' = Binary '1010'
        </div>

        <h3>The Hexadecimal System (Base 16)</h3>
        <p>Reading long strings of binary numbers is difficult for humans. Therefore, computer scientists use the Hexadecimal system to compress binary data. Each hexadecimal digit represents exactly 4 binary bits (a nibble).</p>
      `
    },
    '2': {
      title: 'Lesson 1: Introduction to Logic Gates',
      content: `
        <h3>What is a Logic Gate?</h3>
        <p>A logic gate is a basic building block of a digital circuit. It takes one or more binary inputs and produces a single binary output based on a certain logical rule.</p>
        
        <h3>1. The AND Gate</h3>
        <p>The AND gate outputs 1 only if <strong>ALL</strong> its inputs are 1. If any input is 0, the output is 0. Think of it as a series circuit.</p>

        <h3>2. The OR Gate</h3>
        <p>The OR gate outputs 1 if <strong>AT LEAST ONE</strong> of its inputs is 1. It only outputs 0 if all inputs are 0. Think of it as a parallel circuit.</p>
        
        <h3>3. The NOT Gate (Inverter)</h3>
        <p>The NOT gate takes only one input. It simply flips the input: 0 becomes 1, and 1 becomes 0.</p>
      `
    },
    '3': {
      title: 'Lesson 1: Flowcharts and Pseudocode',
      content: `
        <h3>Why Algorithms?</h3>
        <p>Before writing code in Python or C++, a programmer must design the logic. An algorithm is a step-by-step procedure for solving a problem.</p>
        
        <h3>Pseudocode</h3>
        <p>Pseudocode is an informal high-level description of the operating principle of a computer program. It uses structural conventions of normal programming languages, but is intended for human reading rather than machine reading.</p>
        <div class="code-block" style="background: #1e293b; color: #e2e8f0; padding: 15px; border-radius: 8px; font-family: monospace; margin: 15px 0;">
          START<br>
          INPUT A, B<br>
          SUM = A + B<br>
          PRINT SUM<br>
          END
        </div>
      `
    }
  },

  ar: {
    '1': {
      title: 'الدرس الأول: الأنظمة العددية في الحاسب',
      content: `
        <h3>مقدمة</h3>
        <p>لا تفهم أجهزة الحاسب لغات البشر ولا الأعداد العشرية بشكل مباشر. تتكون المعالجات في جوهرها من مليارات الترانزستورات، ولكل منها حالتان فقط: <strong>تشغيل (1)</strong> أو <strong>إيقاف (0)</strong>.</p>

        <h3>النظام الثنائي (أساس 2)</h3>
        <p>بسبب هذا القيد في العتاد، تستخدم أجهزة الحاسب النظام العددي الثنائي. فكل البيانات، من نصوص وصور وفيديوهات، تتحول إلى سلسلة من 1 و0.</p>
        <div class="code-block" style="background: #1e293b; color: #e2e8f0; padding: 15px; border-radius: 8px; font-family: monospace; margin: 15px 0;">
          العشري 5 = الثنائي 101<br>
          العشري 10 = الثنائي 1010
        </div>

        <h3>النظام السداسي عشر (أساس 16)</h3>
        <p>قراءة السلاسل الثنائية الطويلة صعبة على البشر، لذلك يستخدم علماء الحاسب النظام السداسي عشر لاختصار البيانات الثنائية. يمثل كل رقم سداسي عشر 4 بتات ثنائية بالضبط (nibble).</p>
      `
    },
    '2': {
      title: 'الدرس الأول: مقدمة في البوابات المنطقية',
      content: `
        <h3>ما هي البوابة المنطقية؟</h3>
        <p>البوابة المنطقية هي وحدة البناء الأساسية في الدوائر الرقمية. تستقبل مدخلاً ثنائياً واحداً أو أكثر، وتعطي مخرجاً ثنائياً واحداً وفق قاعدة منطقية محددة.</p>

        <h3>1. بوابة AND</h3>
        <p>تعطي بوابة AND الناتج 1 فقط إذا كانت <strong>كل</strong> المدخلات 1. وإذا كان أي مدخل 0 يكون الناتج 0. تخيلها كدائرة توالٍ.</p>

        <h3>2. بوابة OR</h3>
        <p>تعطي بوابة OR الناتج 1 إذا كان <strong>مدخل واحد على الأقل</strong> 1، ولا تعطي 0 إلا إذا كانت كل المدخلات 0. تخيلها كدائرة توازٍ.</p>

        <h3>3. بوابة NOT (العاكس)</h3>
        <p>تستقبل بوابة NOT مدخلاً واحداً فقط وتعكسه: الـ 0 يصبح 1، والـ 1 يصبح 0.</p>
      `
    },
    '3': {
      title: 'الدرس الأول: مخططات التدفق والكود الوهمي',
      content: `
        <h3>لماذا الخوارزميات؟</h3>
        <p>قبل كتابة الكود بلغة Python أو C++&lrm;، يجب على المبرمج تصميم المنطق أولاً. الخوارزمية هي خطوات متسلسلة لحل مشكلة ما.</p>

        <h3>الكود الوهمي (Pseudocode)</h3>
        <p>الكود الوهمي هو وصف مبسط عالي المستوى لطريقة عمل برنامج الحاسب. يستخدم تراكيب لغات البرمجة المعتادة، لكنه مكتوب ليقرأه الإنسان وليس الآلة.</p>
        <div class="code-block" dir="ltr" style="background: #1e293b; color: #e2e8f0; padding: 15px; border-radius: 8px; font-family: monospace; margin: 15px 0;">
          START<br>
          INPUT A, B<br>
          SUM = A + B<br>
          PRINT SUM<br>
          END
        </div>
      `
    }
  }
};
