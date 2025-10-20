import { Level, LessonType } from '../types';
import { BeginnerIcon, IntermediateIcon, AdvancedIcon } from '../components/icons/LevelIcons';

export const courseData: Level[] = [
  {
    id: 1,
    title: "مستوى المبتدئين: أساسيات Excel",
    description: "ابدأ رحلتك مع Excel. تعلم واجهة البرنامج، إدخال البيانات، والصيغ البسيطة التي تحتاجها يوميًا.",
    icon: BeginnerIcon,
    lessons: [
      { id: 101, title: "مقدمة إلى واجهة Excel", type: LessonType.VIDEO, duration: "10 دقائق", isFree: true, content: "https://www.youtube.com/embed/3nIg1AOCtXM" },
      { id: 102, title: "إدخال وتنسيق البيانات", type: LessonType.TEXT, duration: "15 دقيقة", isFree: true, content: "## إتقان إدخال وتنسيق البيانات\n\nيعد إدخال البيانات وتنسيقها حجر الأساس في Excel. إليك دليل تفصيلي:\n\n1.  **تحديد الخلية:** انقر فوق أي خلية لتنشيطها. سترى حدودًا خضراء حولها.\n2.  **إدخال البيانات:** ابدأ بالكتابة مباشرة. يمكنك إدخال نصوص، أرقام، تواريخ، أو صيغ.\n    *   اضغط `Enter` للانتقال إلى الخلية السفلية.\n    *   اضغط `Tab` للانتقال إلى الخلية اليسرى.\n    *   استخدم مفاتيح الأسهم للتنقل بحرية.\n3.  **تنسيق الأرقام:** حدد الخلايا التي تريد تنسيقها. من علامة التبويب **'الشريط الرئيسي'**، مجموعة **'رقم'**، يمكنك اختيار:\n    *   **عام:** التنسيق الافتراضي.\n    *   **رقم:** لعرض الأرقام مع منازل عشرية.\n    *   **عملة:** لإضافة رمز العملة (مثل $ أو ريال).\n    *   **تاريخ مختصر/طويل:** لعرض التواريخ بأشكال مختلفة.\n4.  **تنسيق المظهر:**\n    *   **الخط:** غيّر نوع الخط، حجمه، ولونه. استخدم **غامق (Bold)**، *مائل (Italic)*, أو <u>تسطير (Underline)</u>.\n    *   **المحاذاة:** اضبط محاذاة النص أفقيًا (يمين، وسط، يسار) وعموديًا (أعلى، وسط، أسفل).\n    *   **الحدود والتظليل:** أضف حدودًا لتمييز الخلايا أو استخدم 'لون التعبئة' لتظليلها بألوان مختلفة." },
      { 
        id: 103, 
        title: "الصيغ الحسابية الأساسية", 
        type: LessonType.EXERCISE, 
        duration: "20 دقيقة", 
        isFree: true, 
        content: "### تمرين عملي: الصيغ الأساسية\n\n**الهدف:** حساب مجموع ومعدل وفحص فهمك للصيغ الأساسية.",
        interactive: {
          type: 'formula-check',
          prompt: "تخيل أن لديك البيانات التالية:\n- الخلية `A1`: 10\n- الخلية `A2`: 25\n- الخلية `A3`: 15\n\nاكتب الصيغة الصحيحة في كل حقل:",
          tasks: [
            {
              id: 'sum_formula',
              label: 'صيغة حساب المجموع (في الخلية A4)',
              expected: '=SUM(A1:A3)'
            },
            {
              id: 'avg_formula',
              label: 'صيغة حساب المتوسط (في الخلية A5)',
              expected: '=AVERAGE(A1:A3)'
            }
          ]
        }
      },
      {
        id: 104,
        title: "فهم مراجع الخلايا (المطلقة والنسبية)",
        type: LessonType.EXERCISE,
        duration: "10 دقائق",
        isFree: true,
        content: "### تمرين: مراجع الخلايا\n\nتعتبر مراجع الخلايا أساسية لنسخ الصيغ بشكل صحيح. المرجع النسبي (مثل A1) يتغير عند نسخه، بينما المرجع المطلق (مثل $A$1) يبقى ثابتًا.",
        interactive: {
          type: 'fill-in-the-blanks',
          prompt: "لتثبيت مرجع خلية (مثل A1) بشكل كامل عند نسخ الصيغة، نستخدم رمز ___ قبل حرف العمود ورقم الصف.",
          placeholder: "أدخل الرمز هنا",
          expected: ["$", "علامة الدولار", "dollar sign"]
        }
      },
      { id: 105, title: "مقدمة في الجداول (Tables)", type: LessonType.VIDEO, duration: "12 دقيقة", isFree: true, content: "https://www.youtube.com/embed/r_I4d9oY9qI" },
      { 
        id: 106, 
        title: "اختبار أساسيات Excel", 
        type: LessonType.QUIZ, 
        duration: "15 دقيقة", 
        isFree: true, 
        content: "اختبر معلوماتك في المفاهيم الأساسية التي تعلمتها.",
        interactive: {
          type: 'multiple-choice',
          prompt: "أي من التالي هو الرمز الذي تبدأ به جميع الصيغ في Excel؟",
          options: [
            { id: 'q1opt1', text: "علامة التعجب (!)" },
            { id: 'q1opt2', text: "علامة الجمع (+)" },
            { id: 'q1opt3', text: "علامة يساوي (=)" },
            { id: 'q1opt4', text: "علامة النجمة (*)" },
          ],
          correctOptionId: 'q1opt3',
        }
      },
    ]
  },
  {
    id: 2,
    title: "المستوى المتوسط: إطلاق قدراتك",
    description: "تعمق أكثر في عالم الدوال، تعلم كيفية إنشاء رسوم بيانية احترافية، واستخدم التنسيق الشرطي بفعالية.",
    icon: IntermediateIcon,
    lessons: [
      { id: 201, title: "الدوال الشرطية والبحث (IF, VLOOKUP)", type: LessonType.VIDEO, duration: "25 دقيقة", isFree: true, content: "https://www.youtube.com/embed/F4_0pg_2e8A" },
      {
        id: 202,
        title: "تمرين على دالة VLOOKUP",
        type: LessonType.EXERCISE,
        duration: "15 دقائق",
        isFree: true,
        content: "اختر الإجابة الصحيحة لفهم وظيفة دالة VLOOKUP.",
        interactive: {
          type: 'multiple-choice',
          prompt: "ما هي الوظيفة الأساسية لدالة `VLOOKUP` في Excel؟",
          options: [
            { id: 'opt1', text: "جمع الأرقام في عمود معين." },
            { id: 'opt2', text: "البحث عن قيمة في العمود الأول من جدول وإرجاع قيمة في نفس الصف من عمود آخر." },
            { id: 'opt3', text: "حساب المتوسط الحسابي لنطاق من الخلايا." },
            { id: 'opt4', text: "فرز البيانات أبجديًا." },
          ],
          correctOptionId: 'opt2',
        }
      },
      { id: 203, title: "إنشاء الجداول المحورية (Pivot Tables)", type: LessonType.VIDEO, duration: "30 دقيقة", isFree: true, content: "https://www.youtube.com/embed/j_nI9iGtj2w" },
      { id: 204, title: "التنسيق الشرطي لتحليل البيانات", type: LessonType.TEXT, duration: "20 دقيقة", isFree: true, content: "## استخدام التنسيق الشرطي بفعالية\n\nالتنسيق الشرطي يغير مظهر الخلايا بناءً على قواعد محددة، مما يسهل رؤية الأنماط والبيانات الهامة.\n\n**كيفية التطبيق:**\n1.  حدد الخلايا التي تريد تطبيق التنسيق عليها.\n2.  من علامة التبويب **'الشريط الرئيسي'**، انقر فوق **'تنسيق شرطي'**.\n\n**أمثلة شائعة:**\n*   **تمييز الخلايا:**\n    *   `أكبر من...`: تلوين كل الخلايا التي قيمتها أعلى من 1000.\n    *   `النص الذي يحتوي على...`: تمييز الخلايا التي تحتوي على كلمة 'مكتمل'.\n*   **أشرطة البيانات (Data Bars):** إضافة أشرطة ملونة داخل الخلايا لتمثيل القيمة بشكل مرئي.\n*   **مقاييس الألوان (Color Scales):** تلوين الخلايا بتدرج لوني، مثل الأخضر للقيم العليا والأحمر للقيم الدنيا.\n*   **مجموعات الأيقونات (Icon Sets):** إضافة أيقونات (مثل أسهم أو إشارات) للإشارة إلى أداء القيمة.\n\n**مثال عملي:** في قائمة مبيعات، يمكنك استخدام التنسيق الشرطي لتلوين جميع المبيعات التي تزيد عن 5000 ريال باللون الأخضر تلقائيًا." },
      { id: 205, title: "التحقق من صحة البيانات (Data Validation)", type: LessonType.VIDEO, duration: "15 دقيقة", isFree: true, content: "https://www.youtube.com/embed/I_LcnpTYW08" },
      { 
        id: 206, 
        title: "اختبار المستوى المتوسط", 
        type: LessonType.QUIZ, 
        duration: "20 دقيقة", 
        isFree: true, 
        content: "اختبر فهمك للدوال المتقدمة والجداول المحورية.",
        interactive: {
          type: 'multiple-choice',
          prompt: "لإنشاء قائمة منسدلة في خلية لمنع إدخال بيانات خاطئة، أي ميزة تستخدم؟",
          options: [
            { id: 'q2opt1', text: "التنسيق الشرطي" },
            { id: 'q2opt2', text: "الجداول المحورية" },
            { id: 'q2opt3', text: "التحقق من صحة البيانات" },
            { id: 'q2opt4', text: "دالة IF" },
          ],
          correctOptionId: 'q2opt3',
        }
      },
    ]
  },
  {
    id: 3,
    title: "المستوى المتقدم: نحو الاحتراف",
    description: "أتقن أدوات التحليل المتقدمة، تعلم أتمتة المهام باستخدام الماكرو و VBA، وقم ببناء نماذج احترافية.",
    icon: AdvancedIcon,
    lessons: [
      { id: 301, title: "مقدمة إلى الماكرو و VBA", type: LessonType.VIDEO, duration: "40 دقيقة", isFree: true, content: "https://www.youtube.com/embed/y8g_jAE5zrk" },
      { id: 302, title: "تحليل ماذا-لو (What-If Analysis)", type: LessonType.VIDEO, duration: "35 دقيقة", isFree: true, content: "https://www.youtube.com/embed/OwgKz6qOCvU" },
      { id: 303, title: "مقدمة إلى Power Query", type: LessonType.TEXT, duration: "45 دقيقة", isFree: true, content: "## قوة Power Query: تنظيف وتحويل البيانات\n\nPower Query هي أداة ETL (استخراج، تحويل، تحميل) مدمجة في Excel تتيح لك استيراد البيانات من مصادر متنوعة وتنظيفها وتشكيلها قبل تحميلها إلى ورقة العمل أو نموذج البيانات.\n\n**لماذا Power Query؟**\n- **الأتمتة:** بمجرد إعداد استعلام، يمكنك تحديث بياناتك بنقرة واحدة.\n- **لا للصيغ المعقدة:** بدلاً من كتابة صيغ متداخلة لتنظيف البيانات، يمكنك استخدام واجهة رسومية سهلة.\n- **مصادر متعددة:** استورد البيانات من ملفات (Excel, CSV, PDF)، قواعد بيانات (SQL)، وصفحات ويب، والمزيد.\n\n**خطوات أساسية في Power Query:**\n1.  **الاتصال بالبيانات:** من علامة التبويب **'بيانات' (Data)** -> **'الحصول على بيانات' (Get Data)**.\n2.  **التحويل:** في محرر Power Query، يمكنك:\n    *   `إزالة الأعمدة/الصفوف` غير المرغوب فيها.\n    *   `تقسيم الأعمدة` (مثل فصل الاسم الأول عن الأخير).\n    *   `تغيير أنواع البيانات` (من نص إلى رقم أو تاريخ).\n    *   `دمج الاستعلامات` (مثل VLOOKUP ولكن بقوة أكبر).\n    *   `إضافة أعمدة مخصصة` باستخدام صيغ بسيطة.\n3.  **التحميل:** حمّل البيانات النظيفة إلى جدول في Excel أو أضفها إلى نموذج بيانات Power Pivot." },
      { id: 304, title: "بناء لوحات معلومات تفاعلية (Dashboards)", type: LessonType.VIDEO, duration: "60 دقيقة", isFree: true, content: "https://www.youtube.com/embed/yUVvcfJkM-w" },
      { id: 305, title: "مشروع تخرج: تحليل بيانات متكامل", type: LessonType.EXERCISE, duration: "90 دقيقة", isFree: false, content: "### مشروع التخرج الشامل\n\n**الهدف:** تطبيق جميع المهارات التي تعلمتها لبناء لوحة معلومات (Dashboard) متكاملة من البداية إلى النهاية.\n\n**السيناريو:** لديك مجموعة من بيانات المبيعات الأولية (ملف CSV سيتم توفيره) تحتوي على معلومات عن المنتجات، المناطق، التواريخ، والمبيعات.\n\n**المتطلبات:**\n1.  استخدم **Power Query** لاستيراد وتنظيف البيانات.\n2.  قم بإنشاء **جداول محورية (Pivot Tables)** متعددة لتحليل المبيعات حسب المنطقة، المنتج، والشهر.\n3.  أنشئ **رسومًا بيانية** متنوعة (عمودي، دائري، خطي) لعرض الاتجاهات والنتائج الرئيسية.\n4.  أضف **مقسمات طرق العرض (Slicers)** لجعل لوحة المعلومات تفاعلية.\n5.  صمم لوحة معلومات جذابة ومنظمة تجمع كل هذه العناصر في ورقة عمل واحدة." },
      { 
        id: 306, 
        title: "الاختبار النهائي للاحتراف", 
        type: LessonType.QUIZ, 
        duration: "30 دقيقة", 
        isFree: false, 
        content: "اختبار نهائي يغطي جميع جوانب الدورة، من الأساسيات إلى الميزات المتقدمة.",
        interactive: {
          type: 'multiple-choice',
          prompt: "ما هي الأداة الأفضل في Excel لأتمتة المهام المتكررة دون الحاجة لكتابة كود برمجي من البداية؟",
          options: [
            { id: 'q3opt1', text: "التنسيق الشرطي" },
            { id: 'q3opt2', text: "مسجل الماكرو (Macro Recorder)" },
            { id: 'q3opt3', text: "دالة VLOOKUP" },
            { id: 'q3opt4', text: "الجداول المحورية" },
          ],
          correctOptionId: 'q3opt2',
        }
      },
    ]
  }
];
