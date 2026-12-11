import type { Guide } from "./types";

export const ownAreaCode: Guide = {
  slug: "calls-from-your-own-area-code",
  published: "2026-12-11",
  updated: "2026-12-11",
  readMins: 8,
  keywords: [
    "calls from my own area code",
    "neighbor spoofing",
    "spam calls same area code and prefix",
    "how to stop spoofed calls",
    "caller id spoofing",
  ],
  relatedCodes: ["212", "646", "310", "713", "305"],
  relatedGuides: [
    "how-to-report-spam-texts",
    "how-to-identify-a-caller-by-area-code",
    "area-codes-to-avoid",
  ],
  sources: [
    { name: "FCC: Caller ID spoofing", url: "https://www.fcc.gov/spoofing" },
    { name: "FCC: Combating spoofed robocalls with caller ID authentication", url: "https://www.fcc.gov/call-authentication" },
    { name: "FTC: How to block unwanted calls", url: "https://consumer.ftc.gov/articles/how-block-unwanted-calls" },
    { name: "FTC: That's not your neighbor calling", url: "https://consumer.ftc.gov/consumer-alerts/2018/01/thats-not-your-neighbor-calling" },
    { name: "FTC: National Do Not Call Registry FAQs", url: "https://consumer.ftc.gov/articles/national-do-not-call-registry-faqs" },
    {
      name: "Federal Register: Call Authentication Trust Anchor (FCC order, April 2020)",
      url: "https://www.govinfo.gov/content/pkg/FR-2020-04-21/html/2020-07585.htm",
    },
  ],
  en: {
    title: "Why You Get Calls From Your Own Area Code (and How to Stop Them)",
    description:
      "Calls that match your area code and prefix are usually \"neighbor spoofing\". How it works, what STIR/SHAKEN does, and the FCC and FTC steps that actually reduce them.",
    summary:
      "If unknown calls keep showing your own area code, often with the same next three digits as your number, you are probably seeing \"neighbor spoofing\": robocallers fake a local-looking caller ID so you are more likely to answer. The number shown is usually not the real caller. Don't answer unknown numbers, use your carrier's blocking tools, and report the calls.",
    takeaways: [
      "Neighbor spoofing copies your area code and often your first six digits so a call looks local.",
      "The number on your screen may belong to an innocent person who has no idea it is being used.",
      "US carriers have been required to sign and verify caller ID on their IP networks (STIR/SHAKEN), but it can't catch everything.",
      "The Do Not Call Registry stops legitimate telemarketers, not scammers, but it makes scam calls easier to spot.",
      "Report spoofed calls to the FTC and FCC; the reports feed enforcement and blocking.",
    ],
    sections: [
      {
        id: "what-is-neighbor-spoofing",
        heading: "What \"neighbor spoofing\" is",
        blocks: [
          {
            p: "Spoofing, as the FCC defines it, is when a caller deliberately falsifies the information sent to your caller ID to disguise their identity. Neighbor spoofing is a particular pattern of it: the robocaller displays a number that resembles yours, typically the same area code and often the same three-digit prefix. The FTC describes it as using your area code and first six digits.",
          },
          {
            p: "The logic is simple. People are more likely to pick up a number that looks like it could be a neighbor, their child's school or a local doctor. A call that shows a [212](/212) number to someone in Manhattan, or a [713](/713) number to someone in Houston, gets answered more often than one from an unfamiliar state.",
          },
          {
            note: "Spoofing is not always illegal. FCC rules prohibit falsifying caller ID with the intent to defraud, cause harm or wrongly obtain anything of value. A doctor calling from a personal phone but showing the office number is a legal example.",
          },
        ],
      },
      {
        id: "is-it-really-my-neighbor",
        heading: "Is the number on my screen the real caller?",
        blocks: [
          {
            p: "Usually not. Spoofers pick numbers that may belong to real people or businesses, or to no one at all. That has two practical consequences:",
          },
          {
            ul: [
              "**Calling the number back rarely reaches the scammer.** You may reach a confused stranger whose number was borrowed.",
              "**Blocking that one number does little.** The next call will show a different, equally local-looking number.",
            ],
          },
          {
            p: "If people start calling you to ask why you called them, your own number may be the one being spoofed. The FCC suggests telling them you didn't make the calls and considering a voicemail greeting that says so. It also recommends setting a voicemail password, because some systems let anyone calling from your own number into your mailbox.",
          },
        ],
      },
      {
        id: "stir-shaken",
        heading: "What carriers are doing: STIR/SHAKEN",
        blocks: [
          {
            p: "STIR/SHAKEN is a set of industry standards for caller ID authentication. The phone company that originates a call digitally signs the caller ID as legitimate, and the companies that carry it check that signature before the call reaches you. In an order published in April 2020, the FCC required voice providers to implement it in the IP (internet-protocol) parts of their networks by June 30, 2021, as directed by the TRACED Act.",
          },
          {
            p: "It helps, but it is not a complete fix. It works on IP networks, not on older parts of the phone system; calls that start overseas are harder to verify; and a signed call can still be an unwanted sales call. That is why the FCC also allows phone companies to block likely robocalls by default based on reasonable analytics, and why some calls arrive labeled \"Spam Likely\" or \"Scam Likely\" rather than being blocked outright.",
          },
        ],
      },
      {
        id: "what-to-do",
        heading: "What to do when a spoofed call comes in",
        blocks: [
          {
            p: "The FCC and FTC give consistent advice:",
          },
          {
            ol: [
              "**Don't answer calls from unknown numbers.** If you do answer one by accident, hang up immediately.",
              "**Don't press any buttons,** even if a recording says pressing a key will remove you from a list. The FTC warns that this can lead to more calls.",
              "**Don't answer questions,** especially ones that can be answered with \"yes\".",
              "**Never share account numbers, Social Security numbers, passwords or one-time codes** with an unexpected caller.",
              "**If the caller claims to be a company or government agency, hang up** and call the number on your statement or the official website.",
            ],
          },
        ],
      },
      {
        id: "reduce-them",
        heading: "How to reduce these calls",
        blocks: [
          {
            ol: [
              "**Turn on your carrier's free tools.** The FTC suggests checking your provider's website for call-blocking and call-labeling services; many are free.",
              "**Use your phone's built-in settings.** Both major smartphone platforms let you block specific numbers, silence or screen unknown callers, and use Do Not Disturb to send calls to voicemail during set hours.",
              "**Consider a call-blocking app,** but read its privacy policy first. The FTC notes that some apps access your contacts.",
              "**For home phones,** VoIP lines can often use the provider's blocking service, and traditional landlines can use a call-blocking device.",
              "**Register at [DoNotCall.gov](https://www.donotcall.gov).** The FTC is clear that the registry stops sales calls from legitimate companies, not scammers. It still helps: once honest telemarketers stop calling, what's left is easier to recognize as a scam.",
            ],
          },
        ],
      },
      {
        id: "report",
        heading: "Report the calls",
        blocks: [
          {
            p: "Report unwanted calls at [DoNotCall.gov](https://www.donotcall.gov), or at [ReportFraud.ftc.gov](https://reportfraud.ftc.gov) if you lost money or have information about the caller. The FTC asks for the number that received the call, the caller ID shown (even if it may be fake), any call-back number you were given, and the date and time. You can also file a complaint with the FCC at [consumercomplaints.fcc.gov](https://consumercomplaints.fcc.gov). The FCC says illegal spoofing can bring penalties of up to $10,000 for each violation.",
          },
          {
            p: "Curious which local codes share your region? Every area code page on this site lists its overlays. For example, Manhattan's [212](/212) shares its territory with [646](/646), [917](/917) and [332](/332).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Why am I getting calls from numbers that look like mine?",
        a: "This is called neighbor spoofing. Robocallers fake a caller ID that matches your area code and often your prefix, because people are more likely to answer a number that looks local. The number shown is usually not the real caller.",
      },
      {
        q: "Should I call the number back to complain?",
        a: "No. The number is probably spoofed and may belong to an innocent person. Calling back also confirms your number is active. Report the call to the FTC or FCC instead.",
      },
      {
        q: "Is caller ID spoofing illegal?",
        a: "It is illegal when done to defraud, cause harm or wrongly obtain something of value, under FCC rules based on the Truth in Caller ID Act. Some spoofing is legal, such as a business showing its main number on outgoing calls.",
      },
      {
        q: "Does the Do Not Call Registry stop spoofed calls?",
        a: "No. The FTC says the registry stops sales calls from legitimate companies that follow the law; scammers ignore it. Registering still reduces legitimate sales calls, which makes scam calls easier to spot.",
      },
      {
        q: "Someone is spoofing my number. What can I do?",
        a: "The FCC suggests telling people who call you that you didn't make the calls, adding a voicemail greeting that explains it, and setting a voicemail password. Spoofers usually rotate to new numbers quickly.",
      },
    ],
  },
  ar: {
    title: "لماذا تصلك مكالمات من مفتاح منطقتك نفسه (وكيف توقفها)",
    description:
      "المكالمات التي تطابق مفتاح منطقتك وبادئة رقمك غالباً «تزييف الجار». كيف يعمل، وما دور STIR/SHAKEN، وخطوات FCC وFTC التي تقلّلها فعلاً.",
    summary:
      "إذا ظلت المكالمات المجهولة تظهر بمفتاح منطقتك نفسه، وغالباً بالخانات الثلاث التالية نفسها في رقمك، فأنت على الأرجح أمام «تزييف الجار»: يزيّف المتصلون الآليون معرّف المتصل ليبدو محلياً فتزيد احتمالية الرد. الرقم الظاهر في الغالب ليس المتصل الحقيقي. لا ترد على الأرقام المجهولة، واستخدم أدوات الحظر لدى شركتك، وأبلغ عن المكالمات.",
    takeaways: [
      "تزييف الجار ينسخ مفتاح منطقتك وغالباً أول ست خانات من رقمك لتبدو المكالمة محلية.",
      "الرقم الظاهر على شاشتك قد يخص شخصاً بريئاً لا يعلم أن رقمه يُستخدم.",
      "أُلزمت الشركات الأمريكية بتوقيع معرّف المتصل والتحقق منه في شبكاتها العاملة بالإنترنت (STIR/SHAKEN)، لكنه لا يلتقط كل شيء.",
      "سجل «عدم الاتصال» يوقف المسوّقين الشرعيين لا المحتالين، لكنه يجعل مكالمات الاحتيال أسهل في التمييز.",
      "أبلغ عن المكالمات المزيفة إلى FTC وFCC، فالبلاغات تغذي جهود الملاحقة والحظر.",
    ],
    sections: [
      {
        id: "what-is-neighbor-spoofing",
        heading: "ما هو «تزييف الجار»",
        blocks: [
          {
            p: "التزييف بحسب تعريف FCC هو أن يزوّر المتصل عمداً المعلومات المرسلة إلى معرّف المتصل لإخفاء هويته. وتزييف الجار نمط محدد منه: يُظهر المتصل الآلي رقماً يشبه رقمك، عادةً بمفتاح المنطقة نفسه وغالباً بالبادئة الثلاثية نفسها. وتصفه FTC بأنه استخدام مفتاح منطقتك وأول ست خانات من رقمك.",
          },
          {
            p: "المنطق بسيط: الناس أميل للرد على رقم قد يكون لجار أو مدرسة الأبناء أو طبيب محلي. مكالمة تُظهر رقماً بمفتاح [212](/212) لشخص في مانهاتن، أو [713](/713) لشخص في هيوستن، يُرد عليها أكثر من مكالمة من ولاية غريبة.",
          },
          {
            note: "التزييف ليس غير قانوني دائماً. تحظر قواعد FCC تزوير معرّف المتصل بقصد الاحتيال أو الإضرار أو الحصول على شيء ذي قيمة دون وجه حق. ومن الأمثلة القانونية طبيب يتصل من هاتفه الشخصي فيظهر رقم العيادة.",
          },
        ],
      },
      {
        id: "is-it-really-my-neighbor",
        heading: "هل الرقم الظاهر هو المتصل الحقيقي؟",
        blocks: [
          { p: "في الغالب لا. يختار المزيّفون أرقاماً قد تخص أشخاصاً أو شركات حقيقية أو لا تخص أحداً، ولهذا نتيجتان عمليتان:" },
          {
            ul: [
              "**معاودة الاتصال نادراً ما تصل إلى المحتال.** قد تصل إلى شخص غريب مرتبك استُعير رقمه.",
              "**حظر ذلك الرقم وحده لا يفيد كثيراً.** المكالمة التالية ستظهر برقم آخر يبدو محلياً بالقدر نفسه.",
            ],
          },
          {
            p: "إذا بدأ الناس يتصلون بك ليسألوا لماذا اتصلت بهم، فقد يكون رقمك أنت هو المزيَّف. تقترح FCC إخبارهم بأنك لم تتصل، والتفكير في رسالة بريد صوتي توضح ذلك، كما توصي بوضع كلمة مرور للبريد الصوتي لأن بعض الأنظمة تسمح لأي متصل من رقمك نفسه بالدخول إلى صندوقك.",
          },
        ],
      },
      {
        id: "stir-shaken",
        heading: "ما تفعله الشركات: STIR/SHAKEN",
        blocks: [
          {
            p: "STIR/SHAKEN مجموعة معايير صناعية للتحقق من معرّف المتصل: الشركة التي تبدأ منها المكالمة توقّع رقمياً على معرّف المتصل بأنه شرعي، والشركات التي تنقلها تتحقق من التوقيع قبل وصول المكالمة إليك. وفي أمر نُشر في أبريل 2020 ألزمت FCC مزودي الخدمة الصوتية بتطبيقه في الأجزاء العاملة ببروتوكول الإنترنت (IP) من شبكاتهم بحلول 30 يونيو 2021، تنفيذاً لقانون TRACED.",
          },
          {
            p: "يساعد لكنه ليس حلاً كاملاً؛ فهو يعمل على شبكات IP لا على الأجزاء الأقدم من نظام الهاتف، والمكالمات القادمة من الخارج أصعب في التحقق، والمكالمة الموقّعة قد تظل مكالمة بيع غير مرغوبة. لذلك تسمح FCC أيضاً للشركات بحظر المكالمات الآلية المحتملة افتراضياً بناءً على تحليلات معقولة، ولهذا تصل بعض المكالمات بتصنيف «Spam Likely» أو «Scam Likely» بدلاً من حظرها كلياً.",
          },
        ],
      },
      {
        id: "what-to-do",
        heading: "ماذا تفعل عند وصول مكالمة مزيفة",
        blocks: [
          { p: "نصائح FCC وFTC متسقة:" },
          {
            ol: [
              "**لا ترد على الأرقام المجهولة.** وإذا رددت خطأً فأغلق الخط فوراً.",
              "**لا تضغط أي أزرار** حتى لو قال التسجيل إن الضغط سيحذفك من القائمة؛ تحذّر FTC من أن ذلك قد يجلب مزيداً من المكالمات.",
              "**لا تجب عن الأسئلة،** خصوصاً التي يمكن الإجابة عنها بـ«نعم».",
              "**لا تشارك أبداً أرقام الحسابات أو الضمان الاجتماعي أو كلمات المرور أو رموز التحقق** مع متصل غير متوقع.",
              "**إذا ادعى المتصل أنه شركة أو جهة حكومية فأغلق الخط** واتصل بالرقم الموجود في كشف حسابك أو الموقع الرسمي.",
            ],
          },
        ],
      },
      {
        id: "reduce-them",
        heading: "كيف تقلّل هذه المكالمات",
        blocks: [
          {
            ol: [
              "**فعّل الأدوات المجانية لدى شركتك.** تقترح FTC مراجعة موقع مزوّد الخدمة لخدمات حظر المكالمات وتصنيفها، وكثير منها مجاني.",
              "**استخدم إعدادات هاتفك المدمجة.** يتيح نظاما الهواتف الذكية الرئيسيان حظر أرقام محددة، وكتم المتصلين المجهولين أو فرزهم، واستخدام وضع «عدم الإزعاج» لتحويل المكالمات إلى البريد الصوتي في ساعات محددة.",
              "**فكّر في تطبيق لحظر المكالمات** لكن اقرأ سياسة الخصوصية أولاً؛ تنبّه FTC إلى أن بعض التطبيقات تصل إلى جهات اتصالك.",
              "**للهواتف المنزلية،** يمكن لخطوط VoIP غالباً استخدام خدمة الحظر لدى المزود، ويمكن للخطوط الأرضية التقليدية استخدام جهاز لحظر المكالمات.",
              "**سجّل في [DoNotCall.gov](https://www.donotcall.gov).** توضح FTC أن السجل يوقف مكالمات البيع من الشركات الشرعية لا المحتالين، لكنه يفيد: حين يتوقف المسوّقون الملتزمون يصبح ما تبقى أسهل في التعرف عليه كاحتيال.",
            ],
          },
        ],
      },
      {
        id: "report",
        heading: "أبلغ عن المكالمات",
        blocks: [
          {
            p: "أبلغ عن المكالمات غير المرغوبة عبر [DoNotCall.gov](https://www.donotcall.gov)، أو عبر [ReportFraud.ftc.gov](https://reportfraud.ftc.gov) إذا خسرت مالاً أو لديك معلومات عن المتصل. تطلب FTC الرقم الذي تلقى المكالمة، ومعرّف المتصل الظاهر (حتى لو كان مزيفاً)، وأي رقم طُلب منك معاودة الاتصال به، والتاريخ والوقت. ويمكنك أيضاً تقديم شكوى لدى FCC عبر [consumercomplaints.fcc.gov](https://consumercomplaints.fcc.gov). وتقول FCC إن التزييف غير القانوني قد يعرّض صاحبه لغرامات تصل إلى 10,000 دولار عن كل مخالفة.",
          },
          {
            p: "هل تريد معرفة المفاتيح المحلية التي تشارك منطقتك؟ كل صفحة مفتاح في هذا الموقع تسرد المفاتيح المتداخلة معه؛ فمثلاً يشارك مفتاح مانهاتن [212](/212) نطاقه مع [646](/646) و[917](/917) و[332](/332).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "لماذا تصلني مكالمات من أرقام تشبه رقمي؟",
        a: "هذا ما يُسمى تزييف الجار. يزيّف المتصلون الآليون معرّف متصل يطابق مفتاح منطقتك وغالباً بادئة رقمك، لأن الناس أميل للرد على رقم يبدو محلياً. والرقم الظاهر في الغالب ليس المتصل الحقيقي.",
      },
      {
        q: "هل أعاود الاتصال بالرقم لأشتكي؟",
        a: "لا. الرقم على الأرجح مزيف وقد يخص شخصاً بريئاً، ومعاودة الاتصال تؤكد أن رقمك نشط. أبلغ FTC أو FCC بدلاً من ذلك.",
      },
      {
        q: "هل تزييف معرّف المتصل غير قانوني؟",
        a: "يكون غير قانوني إذا كان بقصد الاحتيال أو الإضرار أو الحصول على شيء ذي قيمة دون وجه حق، وفق قواعد FCC المستندة إلى قانون Truth in Caller ID. وبعض التزييف قانوني، مثل شركة تُظهر رقمها الرئيسي في مكالماتها الصادرة.",
      },
      {
        q: "هل يوقف سجل عدم الاتصال المكالمات المزيفة؟",
        a: "لا. تقول FTC إن السجل يوقف مكالمات البيع من الشركات الشرعية الملتزمة بالقانون، والمحتالون يتجاهلونه. لكن التسجيل يقلل مكالمات البيع الشرعية، فتصبح مكالمات الاحتيال أسهل في التمييز.",
      },
      {
        q: "شخص ما يزيّف رقمي، ماذا أفعل؟",
        a: "تقترح FCC إخبار من يتصلون بك أنك لم تتصل بهم، وإضافة رسالة بريد صوتي توضح ذلك، ووضع كلمة مرور للبريد الصوتي. وعادةً ما ينتقل المزيّفون إلى أرقام جديدة بسرعة.",
      },
    ],
  },
};
