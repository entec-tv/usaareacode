import type { Guide } from "./types";

export const areaCodesToAvoid: Guide = {
  slug: "area-codes-to-avoid",
  published: "2026-12-11",
  updated: "2026-12-11",
  readMins: 9,
  keywords: [
    "area codes to avoid",
    "scam area codes",
    "area codes not to answer",
    "one ring scam area codes",
    "809 area code scam",
    "876 area code scam",
  ],
  relatedCodes: ["809", "829", "849", "876", "658", "473", "284", "268", "649", "664", "767", "242", "246"],
  relatedStates: ["jamaica", "dominican-republic", "grenada", "british-virgin-islands"],
  relatedGuides: [
    "how-to-identify-a-caller-by-area-code",
    "calls-from-your-own-area-code",
    "how-to-call-the-usa-from-abroad",
  ],
  sources: [
    {
      name: "FTC: One-ring cell phone scam can ding your wallet",
      url: "https://consumer.ftc.gov/consumer-alerts/2014/02/one-ring-cell-phone-scam-can-ding-your-wallet",
    },
    { name: "FTC: Get a one-ring call? Don't call back", url: "https://consumer.ftc.gov/consumer-alerts/2019/05/get-one-ring-call-dont-call-back" },
    { name: "FCC: One Ring phone scam", url: "https://www.fcc.gov/consumers/guides/one-ring-phone-scam" },
    { name: "FCC: Caller ID spoofing", url: "https://www.fcc.gov/spoofing" },
    { name: "NANPA: North American Numbering Plan Administrator", url: "https://www.nanpa.com" },
  ],
  en: {
    title: "Area Codes to Avoid: The +1 Codes That Are Really International",
    description:
      "Which area codes scammers use in one-ring and callback scams, the full list of +1 codes outside the US and Canada, and why no US area code is a scam on its own.",
    summary:
      "The area codes worth being careful with are the +1 codes that belong to Caribbean and Atlantic countries, such as 809, 876, 473 and 284. They look domestic, but calling them back is an international call. Beyond that, no area code is safe or unsafe on its own, because scammers can spoof any number.",
    takeaways: [
      "The FTC has named 268, 284, 473, 664, 649, 767, 809, 829, 849 and 876 as codes used in one-ring scams.",
      "All of them share the +1 country code with the US, so they look like ordinary US numbers.",
      "Calling one back is billed as an international call and can carry extra per-minute charges.",
      "\"Never answer these 20 area codes\" lists that include US codes are misleading: scammers spoof local and US numbers too.",
      "The safe habit is simple: don't call back numbers you don't recognize, whatever the area code.",
    ],
    sections: [
      {
        id: "why-these-codes",
        heading: "Why some +1 area codes are risky",
        blocks: [
          {
            p: "The United States shares its +1 country code with Canada and more than a dozen Caribbean and Atlantic countries and territories. Together they make up the North American Numbering Plan (NANP), and every number in it has the same 10-digit shape. A number from Kingston, Jamaica (876) looks exactly like one from Kansas City (816).",
          },
          {
            p: "Scammers exploit that resemblance. In the \"one ring\" or \"wangiri\" scam, an auto-dialer calls huge numbers of phones and hangs up after a single ring. People who call back, thinking a real call was cut off, are connected to an international line, and the FTC says they may be charged a per-minute fee on top of international rates. The FCC adds that charges can show up on bills as premium, international or toll calls.",
          },
        ],
      },
      {
        id: "ftc-named-codes",
        heading: "Area codes named in FTC and FCC warnings",
        blocks: [
          {
            p: "These are the codes federal regulators have specifically cited in their one-ring scam alerts. All of them are outside the United States.",
          },
          {
            table: {
              head: ["Area code", "Country or territory", "Cited by"],
              rows: [
                ["[268](/268)", "Antigua and Barbuda", "FTC"],
                ["[284](/284)", "British Virgin Islands", "FTC"],
                ["[473](/473)", "Grenada", "FTC"],
                ["[649](/649)", "Turks and Caicos Islands", "FTC"],
                ["[664](/664)", "Montserrat", "FTC"],
                ["[767](/767)", "Dominica", "FTC"],
                ["[809](/809)", "Dominican Republic", "FTC, FCC"],
                ["[829](/829)", "Dominican Republic", "FTC"],
                ["[849](/849)", "Dominican Republic", "FTC"],
                ["[876](/876)", "Jamaica", "FTC"],
                ["232", "Sierra Leone (country code, not a +1 area code)", "FCC"],
              ],
            },
          },
          {
            note: "232 is listed because the FCC uses it as an example: a number beginning +232 is Sierra Leone's country code, which can look like an area code at a glance.",
          },
        ],
      },
      {
        id: "full-list",
        heading: "Every +1 area code outside the US and Canada",
        blocks: [
          {
            p: "The regulators' lists are examples, not a complete set. Any of the codes below is an international call from the United States, even though you dial it like a domestic one. This list comes from the NANP assignments used throughout this site.",
          },
          {
            table: {
              head: ["Area code", "Country or territory"],
              rows: [
                ["[242](/242)", "Bahamas"],
                ["[246](/246)", "Barbados"],
                ["[264](/264)", "Anguilla"],
                ["[268](/268)", "Antigua and Barbuda"],
                ["[284](/284)", "British Virgin Islands"],
                ["[345](/345)", "Cayman Islands"],
                ["[441](/441)", "Bermuda"],
                ["[473](/473)", "Grenada"],
                ["[649](/649)", "Turks and Caicos Islands"],
                ["[658](/658), [876](/876)", "Jamaica"],
                ["[664](/664)", "Montserrat"],
                ["[721](/721)", "Sint Maarten"],
                ["[758](/758)", "Saint Lucia"],
                ["[767](/767)", "Dominica"],
                ["[784](/784)", "Saint Vincent and the Grenadines"],
                ["[809](/809), [829](/829), [849](/849)", "Dominican Republic"],
                ["[868](/868)", "Trinidad and Tobago"],
                ["[869](/869)", "Saint Kitts and Nevis"],
              ],
            },
          },
          {
            p: "By contrast, these Caribbean and Pacific codes are **US territories** and are generally billed like domestic calls on US plans: [787](/787) and [939](/939) (Puerto Rico), [340](/340) (US Virgin Islands), [671](/671) (Guam), [670](/670) (Northern Mariana Islands) and [684](/684) (American Samoa). Check your own carrier's plan to be sure.",
          },
        ],
      },
      {
        id: "myth",
        heading: "The myth of \"area codes you should never answer\"",
        blocks: [
          {
            p: "News stories and blog posts regularly circulate lists of area codes \"never to answer\", and some of them mix in ordinary US codes. That framing is misleading for two reasons:",
          },
          {
            ol: [
              "**Any number can be spoofed.** The FCC explains that scammers deliberately falsify caller ID, often using \"neighbor spoofing\" so the number looks local. A scam call can display your own area code, and a call from a code on a \"bad\" list can be your dentist.",
              "**Every US area code serves millions of honest people.** Blocking a whole domestic code would block hospitals, schools and businesses in that region, while scammers simply move to another number.",
            ],
          },
          {
            p: "What does hold up is narrower: an unexpected call from one of the international +1 codes above, especially a single ring with no voicemail, is a reason not to call back.",
          },
        ],
      },
      {
        id: "protect-yourself",
        heading: "How to protect yourself",
        blocks: [
          {
            ol: [
              "**Don't call back numbers you don't recognize.** The FTC notes the call itself isn't dangerous; the risk is calling back.",
              "**Look up unfamiliar codes before returning a call.** The FCC suggests checking whether an area code is international first. Every code on this site has its own page, such as [/876](/876).",
              "**Block outgoing international calls if you never make them.** The FCC recommends asking your phone company to do this.",
              "**Turn on your carrier's spam labeling or blocking,** and consider your phone's built-in option to silence unknown callers.",
              "**Read your phone bill line by line.** The FTC advises contacting your carrier about any charge you don't recognize.",
            ],
          },
        ],
      },
      {
        id: "if-charged",
        heading: "If you already called back",
        blocks: [
          {
            p: "Hang up as soon as you realize what happened, then check your bill. The FCC says to try to resolve unexpected charges with your phone company first; if that doesn't work, you can file a free complaint at [consumercomplaints.fcc.gov](https://consumercomplaints.fcc.gov). The FTC takes reports at [ReportFraud.ftc.gov](https://reportfraud.ftc.gov). For background on how the revenue-sharing behind these calls works, see our article on [one-ring Caribbean scams](/blog/wangiri-one-ring-fraud).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "What area codes should I not answer?",
        a: "Be most careful with unexpected calls from +1 area codes outside the US and Canada, such as 809, 829, 849 (Dominican Republic), 876 (Jamaica), 473 (Grenada), 284 (British Virgin Islands), 268, 649, 664 and 767. Those are the codes the FTC has cited in one-ring scam warnings. But because caller ID can be spoofed, the better rule is not to call back any number you don't recognize.",
      },
      {
        q: "Is the 809 area code a scam?",
        a: "No. 809 is the original area code of the Dominican Republic and is used by millions of legitimate people and businesses. It shows up in scam warnings because a missed call from 809 looks domestic, but calling it back is an international call.",
      },
      {
        q: "Is 876 a US area code?",
        a: "No. 876 is Jamaica. It uses the +1 country code like the United States, so it looks domestic, but calls to it are international.",
      },
      {
        q: "Will I be charged just for answering a call from one of these codes?",
        a: "According to the FTC, the call itself isn't the danger; the charges come from calling the number back. If you answer and something seems wrong, hang up and don't press any keys.",
      },
      {
        q: "Are Puerto Rico and the US Virgin Islands international?",
        a: "No. Puerto Rico (787, 939) and the US Virgin Islands (340) are US territories in the same numbering plan. Most US phone plans treat them as domestic, but check your own plan.",
      },
    ],
  },
  ar: {
    title: "مفاتيح المناطق التي يجب الحذر منها: مفاتيح +1 الدولية فعلياً",
    description:
      "المفاتيح التي يستخدمها المحتالون في مكالمات الرنة الواحدة، والقائمة الكاملة لمفاتيح +1 خارج أمريكا وكندا، ولماذا لا يوجد مفتاح أمريكي احتيالي بذاته.",
    summary:
      "المفاتيح التي تستحق الحذر هي مفاتيح +1 التابعة لدول الكاريبي والأطلسي مثل 809 و876 و473 و284؛ تبدو محلية لكن معاودة الاتصال بها مكالمة دولية. وفيما عدا ذلك لا يوجد مفتاح آمن أو خطير بذاته، لأن المحتالين يستطيعون تزييف أي رقم.",
    takeaways: [
      "ذكرت FTC المفاتيح 268 و284 و473 و664 و649 و767 و809 و829 و849 و876 كمفاتيح مستخدمة في احتيال الرنة الواحدة.",
      "جميعها تشترك مع الولايات المتحدة في رمز الدولة +1، فتبدو كأرقام أمريكية عادية.",
      "معاودة الاتصال بأحدها تُحتسب مكالمة دولية وقد تحمل رسوماً إضافية بالدقيقة.",
      "قوائم «لا ترد على هذه المفاتيح العشرين» التي تضم مفاتيح أمريكية مضللة، فالمحتالون يزيّفون الأرقام المحلية والأمريكية أيضاً.",
      "العادة الآمنة بسيطة: لا تعاود الاتصال برقم لا تعرفه، أياً كان مفتاحه.",
    ],
    sections: [
      {
        id: "why-these-codes",
        heading: "لماذا تكون بعض مفاتيح +1 خطرة",
        blocks: [
          {
            p: "تشترك الولايات المتحدة في رمز الدولة +1 مع كندا وأكثر من عشر دول وأقاليم في الكاريبي والأطلسي، وتشكل معاً خطة ترقيم أمريكا الشمالية (NANP)، وكل أرقامها بالشكل نفسه المكوّن من 10 خانات. رقم من كينغستون في جامايكا (876) يبدو تماماً مثل رقم من كانساس سيتي (816).",
          },
          {
            p: "يستغل المحتالون هذا التشابه. في احتيال «الرنة الواحدة» أو «وانجيري» يتصل نظام آلي بأعداد ضخمة من الهواتف ويقطع بعد رنة واحدة، ومن يعاود الاتصال ظناً أن المكالمة انقطعت يُوصَل بخط دولي، وتقول FTC إنه قد يُحاسب برسوم بالدقيقة فوق التعرفة الدولية. وتضيف FCC أن الرسوم قد تظهر في الفاتورة كمكالمات مميزة أو دولية أو مدفوعة.",
          },
        ],
      },
      {
        id: "ftc-named-codes",
        heading: "المفاتيح المذكورة في تحذيرات FTC وFCC",
        blocks: [
          { p: "هذه المفاتيح التي ذكرتها الجهات التنظيمية الفيدرالية صراحة في تحذيراتها، وكلها خارج الولايات المتحدة." },
          {
            table: {
              head: ["المفتاح", "الدولة أو الإقليم", "الجهة المحذِّرة"],
              rows: [
                ["[268](/268)", "أنتيغوا وباربودا", "FTC"],
                ["[284](/284)", "جزر العذراء البريطانية", "FTC"],
                ["[473](/473)", "غرينادا", "FTC"],
                ["[649](/649)", "جزر توركس وكايكوس", "FTC"],
                ["[664](/664)", "مونتسيرات", "FTC"],
                ["[767](/767)", "دومينيكا", "FTC"],
                ["[809](/809)", "جمهورية الدومينيكان", "FTC وFCC"],
                ["[829](/829)", "جمهورية الدومينيكان", "FTC"],
                ["[849](/849)", "جمهورية الدومينيكان", "FTC"],
                ["[876](/876)", "جامايكا", "FTC"],
                ["232", "سيراليون (رمز دولة وليس مفتاح +1)", "FCC"],
              ],
            },
          },
          {
            note: "ذكرنا 232 لأن FCC تستخدمه مثالاً: الرقم الذي يبدأ بـ +232 هو رمز دولة سيراليون، وقد يبدو للوهلة الأولى كمفتاح منطقة.",
          },
        ],
      },
      {
        id: "full-list",
        heading: "كل مفاتيح +1 خارج الولايات المتحدة وكندا",
        blocks: [
          {
            p: "قوائم الجهات التنظيمية أمثلة وليست كاملة. أي مفتاح أدناه يُعد مكالمة دولية من الولايات المتحدة رغم أنك تطلبه كرقم محلي. القائمة مأخوذة من تخصيصات خطة الترقيم المستخدمة في هذا الموقع.",
          },
          {
            table: {
              head: ["المفتاح", "الدولة أو الإقليم"],
              rows: [
                ["[242](/242)", "جزر الباهاما"],
                ["[246](/246)", "باربادوس"],
                ["[264](/264)", "أنغويلا"],
                ["[268](/268)", "أنتيغوا وباربودا"],
                ["[284](/284)", "جزر العذراء البريطانية"],
                ["[345](/345)", "جزر كايمان"],
                ["[441](/441)", "برمودا"],
                ["[473](/473)", "غرينادا"],
                ["[649](/649)", "جزر توركس وكايكوس"],
                ["[658](/658)، [876](/876)", "جامايكا"],
                ["[664](/664)", "مونتسيرات"],
                ["[721](/721)", "سينت مارتن"],
                ["[758](/758)", "سانت لوسيا"],
                ["[767](/767)", "دومينيكا"],
                ["[784](/784)", "سانت فنسنت وجزر غرينادين"],
                ["[809](/809)، [829](/829)، [849](/849)", "جمهورية الدومينيكان"],
                ["[868](/868)", "ترينيداد وتوباغو"],
                ["[869](/869)", "سانت كيتس ونيفيس"],
              ],
            },
          },
          {
            p: "في المقابل، هذه المفاتيح في الكاريبي والمحيط الهادئ **أقاليم أمريكية** وتُحتسب عادةً كمكالمات محلية في الباقات الأمريكية: [787](/787) و[939](/939) (بورتوريكو)، و[340](/340) (جزر العذراء الأمريكية)، و[671](/671) (غوام)، و[670](/670) (جزر ماريانا الشمالية)، و[684](/684) (ساموا الأمريكية). تحقق من باقة شركتك للتأكد.",
          },
        ],
      },
      {
        id: "myth",
        heading: "خرافة «مفاتيح لا يجب أن ترد عليها أبداً»",
        blocks: [
          {
            p: "تتداول الأخبار والمدونات باستمرار قوائم بمفاتيح «لا ترد عليها أبداً»، وبعضها يخلط مفاتيح أمريكية عادية. هذا الطرح مضلل لسببين:",
          },
          {
            ol: [
              "**أي رقم يمكن تزييفه.** توضح FCC أن المحتالين يزوّرون معرّف المتصل عمداً، وكثيراً ما يستخدمون «تزييف الجار» ليبدو الرقم محلياً. قد تظهر مكالمة احتيالية بمفتاح منطقتك نفسه، وقد تكون مكالمة من مفتاح في قائمة «سيئة» من طبيب أسنانك.",
              "**كل مفتاح أمريكي يخدم ملايين الناس الصادقين.** حظر مفتاح محلي كامل يعني حظر مستشفيات ومدارس وشركات في تلك المنطقة، بينما ينتقل المحتالون ببساطة إلى رقم آخر.",
            ],
          },
          {
            p: "ما يصمد فعلاً أضيق من ذلك: مكالمة غير متوقعة من أحد مفاتيح +1 الدولية أعلاه، خصوصاً رنة واحدة دون بريد صوتي، سبب كافٍ لعدم معاودة الاتصال.",
          },
        ],
      },
      {
        id: "protect-yourself",
        heading: "كيف تحمي نفسك",
        blocks: [
          {
            ol: [
              "**لا تعاود الاتصال بأرقام لا تعرفها.** تشير FTC إلى أن المكالمة نفسها ليست خطرة، وإنما الخطر في معاودة الاتصال.",
              "**ابحث عن المفاتيح الغريبة قبل الرد على مكالمة فائتة.** تنصح FCC بالتحقق أولاً من كون المفتاح دولياً. لكل مفتاح في هذا الموقع صفحة خاصة مثل [/876](/876).",
              "**احظر المكالمات الدولية الصادرة إن كنت لا تجريها.** توصي FCC بطلب ذلك من شركة الهاتف.",
              "**فعّل تصنيف أو حظر المكالمات المزعجة لدى شركتك،** وفكّر في خيار هاتفك المدمج لكتم المتصلين المجهولين.",
              "**راجع فاتورتك بنداً بنداً.** تنصح FTC بالتواصل مع شركتك بشأن أي رسوم لا تعرفها.",
            ],
          },
        ],
      },
      {
        id: "if-charged",
        heading: "إذا كنت قد عاودت الاتصال بالفعل",
        blocks: [
          {
            p: "أغلق الخط فور إدراكك لما حدث ثم راجع فاتورتك. تقول FCC إن عليك محاولة حل الرسوم غير المتوقعة مع شركة الهاتف أولاً، فإن لم ينجح ذلك يمكنك تقديم شكوى مجانية عبر [consumercomplaints.fcc.gov](https://consumercomplaints.fcc.gov)، وتستقبل FTC البلاغات عبر [ReportFraud.ftc.gov](https://reportfraud.ftc.gov). ولخلفية عن آلية تقاسم العائدات وراء هذه المكالمات راجع مقالنا عن [احتيال الرنة الواحدة الكاريبي](/blog/wangiri-one-ring-fraud).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "ما مفاتيح المناطق التي لا يجب أن أرد عليها؟",
        a: "كن أكثر حذراً من المكالمات غير المتوقعة من مفاتيح +1 خارج أمريكا وكندا مثل 809 و829 و849 (الدومينيكان) و876 (جامايكا) و473 (غرينادا) و284 (جزر العذراء البريطانية) و268 و649 و664 و767، وهي المفاتيح التي ذكرتها FTC في تحذيراتها. لكن لأن معرّف المتصل يمكن تزييفه، فالقاعدة الأفضل ألا تعاود الاتصال بأي رقم لا تعرفه.",
      },
      {
        q: "هل مفتاح 809 احتيال؟",
        a: "لا. 809 هو المفتاح الأصلي لجمهورية الدومينيكان ويستخدمه ملايين الأشخاص والشركات الشرعية. يظهر في التحذيرات لأن المكالمة الفائتة منه تبدو محلية بينما معاودة الاتصال به مكالمة دولية.",
      },
      {
        q: "هل 876 مفتاح أمريكي؟",
        a: "لا. 876 هو جامايكا. يستخدم رمز الدولة +1 مثل الولايات المتحدة فيبدو محلياً، لكن المكالمات إليه دولية.",
      },
      {
        q: "هل سأُحاسب لمجرد الرد على مكالمة من أحد هذه المفاتيح؟",
        a: "بحسب FTC فإن المكالمة نفسها ليست مصدر الخطر، والرسوم تأتي من معاودة الاتصال بالرقم. إذا رددت وشعرت أن هناك خطأ فأغلق الخط ولا تضغط أي أزرار.",
      },
      {
        q: "هل بورتوريكو وجزر العذراء الأمريكية دولية؟",
        a: "لا. بورتوريكو (787 و939) وجزر العذراء الأمريكية (340) أقاليم أمريكية ضمن خطة الترقيم نفسها، ومعظم الباقات الأمريكية تعاملها كمحلية، لكن تحقق من باقتك.",
      },
    ],
  },
};
