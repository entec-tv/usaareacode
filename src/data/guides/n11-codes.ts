import type { Guide } from "./types";

export const n11Codes: Guide = {
  slug: "three-digit-phone-numbers-911-311-988",
  published: "2026-12-11",
  updated: "2026-12-11",
  readMins: 6,
  keywords: [
    "what is 311",
    "what is 211",
    "what is 988",
    "n11 codes",
    "three digit phone numbers",
    "711 relay service",
    "811 call before you dig",
  ],
  relatedCodes: ["212", "202", "312"],
  relatedGuides: [
    "how-to-identify-a-caller-by-area-code",
    "toll-free-area-codes",
    "history-of-us-area-codes",
  ],
  sources: [
    { name: "NANPA: Abbreviated dialing (N11) codes", url: "https://nanpa.com/numbering/abbreviated-codes" },
    { name: "FCC: 988 Suicide & Crisis Lifeline", url: "https://www.fcc.gov/988-suicide-and-crisis-lifeline" },
    { name: "SAMHSA: 988 Lifeline timeline", url: "https://www.samhsa.gov/mental-health/988/lifeline-timeline" },
    { name: "FCC: What you need to know about text-to-911", url: "https://www.fcc.gov/what-you-need-know-about-text-911" },
  ],
  en: {
    title: "Three-Digit Phone Numbers: What 211, 311, 511, 711, 811, 911 and 988 Do",
    description:
      "A plain guide to the US three-digit numbers: 911 for emergencies, 988 for crisis support, and what 211, 311, 511, 711 and 811 connect you to, based on NANPA and FCC.",
    summary:
      "In the US, 911 is for emergencies and 988 reaches the Suicide & Crisis Lifeline by call or text. The other national three-digit codes are 211 (community and social services), 311 (non-emergency city services), 511 (traffic and travel information), 711 (relay service for people who are deaf, hard of hearing or speech-disabled) and 811 (call before you dig). Not every code works in every area.",
    takeaways: [
      "911 is the only number for emergencies. If you can call, call; text-to-911 is not available everywhere.",
      "988 connects to the 988 Suicide & Crisis Lifeline by call or text. Veterans can press 1.",
      "311, 211 and 511 depend on local programs, so they may not work in every city or state.",
      "811 connects you to your state's one-call center before digging, to avoid hitting buried utility lines.",
      "411 and 611 are commonly used by phone companies for directory assistance and repair, but they aren't national assignments.",
    ],
    sections: [
      {
        id: "what-are-n11",
        heading: "What N11 codes are",
        blocks: [
          {
            p: "Three-digit numbers ending in 11 are called **N11 codes** (N stands for any digit from 2 to 9). They are \"abbreviated dialing\" codes: short numbers that phone networks route to a particular service instead of a regular 10-digit number. NANPA, which administers the North American Numbering Plan, lists the assigned uses below. Because these codes look like the first three digits of a phone number, no area code can start with 211, 311 and so on.",
          },
          {
            table: {
              head: ["Code", "Assigned use (per NANPA)", "Assigned nationally by the FCC?"],
              rows: [
                ["211", "Community information and referral services", "Yes"],
                ["311", "Non-emergency police and other government services", "Yes"],
                ["411", "Local directory assistance", "No"],
                ["511", "Traffic and transportation information", "Yes"],
                ["611", "Repair service", "No"],
                ["711", "Telecommunications Relay Service (TRS)", "Yes"],
                ["811", "One-call services to protect pipelines and utilities from excavation damage", "Yes"],
                ["911", "Emergency", "Yes"],
              ],
            },
          },
          {
            note: "NANPA notes that in some states, N11 codes that aren't assigned nationally may be assigned locally.",
          },
        ],
      },
      {
        id: "911",
        heading: "911: emergencies",
        blocks: [
          {
            p: "Dial 911 for police, fire or medical emergencies anywhere in the United States, from any phone. The FCC's advice is to make a voice call (or a relay or TTY call) to 911 whenever you can. Text-to-911 is available in some areas but not all; where it isn't, you may get an automatic reply telling you to contact 911 another way.",
          },
        ],
      },
      {
        id: "988",
        heading: "988: the Suicide & Crisis Lifeline",
        blocks: [
          {
            p: "988 is the national three-digit number for the **988 Suicide & Crisis Lifeline**. The FCC designated it in July 2020, and phone and text providers had to route 988 calls and texts to the Lifeline by **July 16, 2022**. You can call or text 988, or chat online, to reach trained crisis counselors, for yourself or for someone you're worried about. According to the FCC, veterans can press 1 after dialing 988 to reach the Veterans Crisis Line.",
          },
          {
            p: "988 is not technically an N11 code, but it works the same way: dial three digits from any phone. The FCC notes that 988 calls are currently routed by the caller's area code rather than by precise location, unlike 911.",
          },
        ],
      },
      {
        id: "311-211-511",
        heading: "311, 211 and 511: local services",
        blocks: [
          {
            ul: [
              "**311** connects you to non-emergency city or county services in places that offer it: reporting a pothole, a noise complaint, a missed trash pickup or a non-urgent police matter. If there's no immediate danger, 311 (where available) is the right number instead of 911.",
              "**211** connects you to community information and referral services, such as help finding food, housing, utility assistance or social services.",
              "**511** gives traffic and transportation information, such as road conditions and closures, in states and regions that run a 511 service.",
            ],
          },
          {
            p: "All three depend on a local program being set up, so if a call to 311 or 511 doesn't connect, your area may not offer it. Your city or state government website will list its non-emergency number.",
          },
        ],
      },
      {
        id: "711",
        heading: "711: Telecommunications Relay Service",
        blocks: [
          {
            p: "711 connects to the Telecommunications Relay Service (TRS), which lets people who are deaf, hard of hearing, deaf-blind or speech-disabled make phone calls through a communications assistant. Anyone can dial 711 to reach the relay service, including hearing callers who want to call someone who uses it.",
          },
        ],
      },
      {
        id: "811",
        heading: "811: call before you dig",
        blocks: [
          {
            p: "In the US, 811 reaches the one-call center that coordinates marking underground gas, power, water and communications lines before excavation. If you're planting a tree, putting in a fence post or doing any digging, calling 811 first helps you avoid damaging buried lines. (In Canada, 811 is used for non-urgent health advice instead.)",
          },
        ],
      },
      {
        id: "411-611",
        heading: "411 and 611: phone company services",
        blocks: [
          {
            p: "411 (directory assistance) and 611 (repair service) are long-standing uses, but NANPA lists them as not assigned nationally by the FCC. Whether they work, and whether there's a charge for 411, depends on your phone company. Mobile carriers often use 611 for customer service.",
          },
          {
            p: "Wondering about a full phone number rather than a three-digit code? Look up any area code on the [home page](/), or read [how to find out who called you](/guides/how-to-identify-a-caller-by-area-code).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "What is 311 used for?",
        a: "311 is for non-emergency city and government services, such as reporting potholes, noise or other non-urgent problems, in places that offer it. For emergencies, always use 911.",
      },
      {
        q: "What is 211?",
        a: "211 connects you to community information and referral services, such as help finding food, housing, utility assistance and other social services, where a 211 program is available.",
      },
      {
        q: "What is 988?",
        a: "988 is the three-digit number for the 988 Suicide & Crisis Lifeline. Phone and text providers had to route 988 to the Lifeline by July 16, 2022. You can call or text 988; veterans can press 1 for the Veterans Crisis Line.",
      },
      {
        q: "Can I text 911?",
        a: "In some areas, yes, but not everywhere. The FCC advises making a voice, relay or TTY call to 911 whenever possible. If texting isn't supported where you are, you may receive an automatic reply telling you to contact 911 another way.",
      },
      {
        q: "Why is there no 911 or 411 area code?",
        a: "Codes ending in 11 are reserved for abbreviated dialing services, so they are never assigned as area codes. That avoids confusion between a three-digit service number and the start of a 10-digit phone number.",
      },
    ],
  },
  ar: {
    title: "الأرقام الثلاثية في أمريكا: وظيفة 211 و311 و511 و711 و811 و911 و988",
    description:
      "دليل مبسط للأرقام الأمريكية المكوّنة من ثلاث خانات: 911 للطوارئ، و988 للدعم في الأزمات، وما توصلك إليه أرقام 211 و311 و511 و711 و811، بحسب NANPA وFCC.",
    summary:
      "في الولايات المتحدة، 911 للطوارئ و988 يوصلك بخط الأزمات والانتحار (988 Suicide & Crisis Lifeline) بالاتصال أو الرسائل. أما الأرقام الثلاثية الوطنية الأخرى فهي 211 (الخدمات المجتمعية والاجتماعية)، و311 (خدمات المدينة غير الطارئة)، و511 (معلومات المرور والسفر)، و711 (خدمة الترحيل للصم وضعاف السمع وذوي إعاقات النطق)، و811 (اتصل قبل الحفر). وليست كل هذه الأرقام متاحة في كل منطقة.",
    takeaways: [
      "911 هو الرقم الوحيد للطوارئ. إن استطعت الاتصال فاتصل؛ فإرسال رسالة نصية إلى 911 غير متاح في كل مكان.",
      "988 يوصلك بخط الأزمات والانتحار بالاتصال أو الرسائل، ويمكن للمحاربين القدامى الضغط على 1.",
      "تعتمد أرقام 311 و211 و511 على برامج محلية، فقد لا تعمل في كل مدينة أو ولاية.",
      "811 يوصلك بمركز الإبلاغ في ولايتك قبل الحفر لتجنّب إتلاف خطوط المرافق المدفونة.",
      "411 و611 تستخدمهما شركات الهاتف عادةً للاستعلامات والإصلاح، لكنهما ليسا تخصيصاً وطنياً.",
    ],
    sections: [
      {
        id: "what-are-n11",
        heading: "ما هي أكواد N11",
        blocks: [
          {
            p: "الأرقام الثلاثية التي تنتهي بـ 11 تُسمى **أكواد N11** (حيث N أي رقم من 2 إلى 9)، وهي أكواد «طلب مختصر»: أرقام قصيرة توجّهها الشبكات إلى خدمة محددة بدلاً من رقم عادي من 10 خانات. وتسرد NANPA، الجهة المديرة لخطة ترقيم أمريكا الشمالية، الاستخدامات المخصصة أدناه. ولأن هذه الأكواد تشبه أول ثلاث خانات من رقم الهاتف، لا يمكن أن يبدأ أي مفتاح منطقة بـ 211 أو 311 وما شابه.",
          },
          {
            table: {
              head: ["الكود", "الاستخدام المخصص (بحسب NANPA)", "مخصص وطنياً من FCC؟"],
              rows: [
                ["211", "خدمات المعلومات والإحالة المجتمعية", "نعم"],
                ["311", "الشرطة في الحالات غير الطارئة والخدمات الحكومية الأخرى", "نعم"],
                ["411", "الاستعلامات المحلية عن الأرقام", "لا"],
                ["511", "معلومات المرور والنقل", "نعم"],
                ["611", "خدمة الإصلاح", "لا"],
                ["711", "خدمة ترحيل الاتصالات (TRS)", "نعم"],
                ["811", "خدمات الإبلاغ الموحد لحماية خطوط الأنابيب والمرافق من أضرار الحفر", "نعم"],
                ["911", "الطوارئ", "نعم"],
              ],
            },
          },
          { note: "تشير NANPA إلى أن أكواد N11 غير المخصصة وطنياً قد تُخصص محلياً في بعض الولايات." },
        ],
      },
      {
        id: "911",
        heading: "911: الطوارئ",
        blocks: [
          {
            p: "اتصل بـ 911 للشرطة أو الإطفاء أو الطوارئ الطبية في أي مكان بالولايات المتحدة ومن أي هاتف. ونصيحة FCC هي إجراء مكالمة صوتية (أو مكالمة ترحيل أو TTY) إلى 911 كلما أمكن. وإرسال الرسائل النصية إلى 911 متاح في بعض المناطق لا كلها؛ وحيث لا يتوفر قد تصلك رسالة تلقائية تطلب منك التواصل مع 911 بطريقة أخرى.",
          },
        ],
      },
      {
        id: "988",
        heading: "988: خط الأزمات والانتحار",
        blocks: [
          {
            p: "988 هو الرقم الوطني الثلاثي لـ **خط 988 للأزمات والانتحار**. خصصته FCC في يوليو 2020، وأُلزمت شركات الاتصالات والرسائل بتوجيه مكالمات ورسائل 988 إلى الخط بحلول **16 يوليو 2022**. يمكنك الاتصال أو إرسال رسالة إلى 988 أو المحادثة عبر الإنترنت للوصول إلى مستشارين مدرّبين، لنفسك أو لشخص تقلق عليه. وبحسب FCC يمكن للمحاربين القدامى الضغط على 1 بعد طلب 988 للوصول إلى خط أزمات المحاربين القدامى.",
          },
          {
            p: "988 ليس من أكواد N11 تقنياً لكنه يعمل بالطريقة نفسها: ثلاث خانات من أي هاتف. وتشير FCC إلى أن مكالمات 988 توجَّه حالياً حسب مفتاح منطقة المتصل لا حسب موقعه الدقيق، على عكس 911.",
          },
        ],
      },
      {
        id: "311-211-511",
        heading: "311 و211 و511: خدمات محلية",
        blocks: [
          {
            ul: [
              "**311** يوصلك بخدمات المدينة أو المقاطعة غير الطارئة حيث تتوفر: الإبلاغ عن حفرة في الطريق، أو شكوى ضوضاء، أو تأخر جمع القمامة، أو مسألة شرطية غير عاجلة. إن لم يكن هناك خطر فوري فإن 311 (حيث يتوفر) هو الرقم الصحيح بدلاً من 911.",
              "**211** يوصلك بخدمات المعلومات والإحالة المجتمعية، مثل المساعدة في إيجاد الطعام أو السكن أو دعم فواتير المرافق أو الخدمات الاجتماعية.",
              "**511** يقدم معلومات المرور والنقل، مثل حالة الطرق وإغلاقها، في الولايات والمناطق التي تشغّل خدمة 511.",
            ],
          },
          {
            p: "تعتمد الثلاثة على وجود برنامج محلي، فإذا لم يتصل 311 أو 511 فقد لا تقدمه منطقتك. ويسرد موقع حكومة مدينتك أو ولايتك رقم الخدمات غير الطارئة.",
          },
        ],
      },
      {
        id: "711",
        heading: "711: خدمة ترحيل الاتصالات",
        blocks: [
          {
            p: "يوصل 711 بخدمة ترحيل الاتصالات (TRS) التي تتيح للصم وضعاف السمع والصم المكفوفين وذوي إعاقات النطق إجراء المكالمات عبر مساعد اتصالات. ويمكن لأي شخص طلب 711 للوصول إلى الخدمة، بما في ذلك من يسمع ويريد الاتصال بشخص يستخدمها.",
          },
        ],
      },
      {
        id: "811",
        heading: "811: اتصل قبل أن تحفر",
        blocks: [
          {
            p: "في الولايات المتحدة يوصل 811 بمركز الإبلاغ الموحد الذي ينسّق تحديد خطوط الغاز والكهرباء والمياه والاتصالات المدفونة قبل الحفر. إذا كنت ستزرع شجرة أو تثبّت عمود سياج أو تحفر لأي سبب، فالاتصال بـ 811 أولاً يساعدك على تجنّب إتلاف الخطوط المدفونة. (في كندا يُستخدم 811 للاستشارات الصحية غير العاجلة.)",
          },
        ],
      },
      {
        id: "411-611",
        heading: "411 و611: خدمات شركات الهاتف",
        blocks: [
          {
            p: "411 (الاستعلامات) و611 (الإصلاح) استخدامان قديمان، لكن NANPA تسردهما على أنهما غير مخصصين وطنياً من FCC. وعمل كل منهما، ووجود رسوم على 411، يعتمد على شركة هاتفك، وكثيراً ما تستخدم شركات الجوال 611 لخدمة العملاء.",
          },
          {
            p: "هل تسأل عن رقم هاتف كامل لا عن كود ثلاثي؟ ابحث عن أي مفتاح منطقة في [الصفحة الرئيسية](/)، أو اقرأ [كيف تعرف مَن اتصل بك](/guides/how-to-identify-a-caller-by-area-code).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "ما استخدام رقم 311؟",
        a: "311 لخدمات المدينة والحكومة غير الطارئة، مثل الإبلاغ عن الحفر أو الضوضاء أو المشكلات غير العاجلة، في الأماكن التي تقدمه. وللطوارئ استخدم 911 دائماً.",
      },
      {
        q: "ما هو 211؟",
        a: "211 يوصلك بخدمات المعلومات والإحالة المجتمعية، مثل المساعدة في إيجاد الطعام والسكن ودعم فواتير المرافق والخدمات الاجتماعية الأخرى، حيث يتوفر برنامج 211.",
      },
      {
        q: "ما هو 988؟",
        a: "988 هو الرقم الثلاثي لخط 988 للأزمات والانتحار، وأُلزمت شركات الاتصالات بتوجيهه إلى الخط بحلول 16 يوليو 2022. يمكنك الاتصال أو إرسال رسالة إلى 988، ويمكن للمحاربين القدامى الضغط على 1.",
      },
      {
        q: "هل يمكنني إرسال رسالة نصية إلى 911؟",
        a: "في بعض المناطق نعم لكن ليس في كل مكان. تنصح FCC بإجراء مكالمة صوتية أو مكالمة ترحيل أو TTY إلى 911 كلما أمكن، وإن لم تكن الرسائل مدعومة حيث أنت فقد تصلك رسالة تلقائية تطلب منك التواصل بطريقة أخرى.",
      },
      {
        q: "لماذا لا يوجد مفتاح منطقة 911 أو 411؟",
        a: "الأكواد المنتهية بـ 11 محجوزة لخدمات الطلب المختصر، فلا تُخصص أبداً كمفاتيح مناطق، وذلك لتجنب الخلط بين رقم خدمة ثلاثي وبداية رقم هاتف من 10 خانات.",
      },
    ],
  },
};
