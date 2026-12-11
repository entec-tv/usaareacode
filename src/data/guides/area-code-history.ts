import type { Guide } from "./types";

/**
 * Counts below are computed from NANPA's NPA database export
 * (data-sources/nanpa/npa_report.csv, file date 2026-12-10): in-service
 * geographic codes (USE = G). Codes that were retired are not counted.
 */
export const areaCodeHistory: Guide = {
  slug: "history-of-us-area-codes",
  published: "2026-12-11",
  updated: "2026-12-11",
  readMins: 7,
  keywords: [
    "when were area codes created",
    "history of area codes",
    "original area codes 1947",
    "oldest area codes",
    "first area code overlay",
    "states with one area code",
  ],
  relatedCodes: ["212", "213", "312", "201", "917", "334", "360", "907", "808"],
  relatedGuides: [
    "how-to-identify-a-caller-by-area-code",
    "how-to-call-the-usa-from-abroad",
    "toll-free-area-codes",
  ],
  sources: [
    { name: "NANPA: NPA database (area code reports)", url: "https://www.nanpa.com" },
    { name: "NANPA: Abbreviated dialing (N11) codes", url: "https://nanpa.com/numbering/abbreviated-codes" },
    { name: "This site's methodology and NANPA file date", url: "https://usaareacodea.com/methodology" },
  ],
  en: {
    title: "History of US Area Codes: From 86 Codes in 1947 to Today",
    description:
      "When area codes were created, the 86 original 1947 codes, the first overlay, the 1995 change that unlocked new codes, and which states still have just one, from NANPA data.",
    summary:
      "The North American Numbering Plan started with 86 area codes in 1947, 77 of them in the United States. For almost 50 years every area code had a 0 or 1 as its middle digit; that rule ended in January 1995, and since then about twice as many US codes have opened as in the previous five decades combined.",
    takeaways: [
      "NANPA records 86 area codes going into service in 1947; all of them are still in use.",
      "Until 1995 every area code had 0 or 1 as the middle digit. 334 (Alabama) and 360 (Washington) broke that pattern on January 15, 1995.",
      "917 in New York City, in service since 1992, is the oldest code in NANPA's data that was added as an overlay on top of existing codes.",
      "Of the 378 geographic codes in service in the US and its territories, 252 opened in 1995 or later.",
      "Eleven states still have a single area code, including Alaska (907), Hawaii (808) and Vermont (802).",
    ],
    sections: [
      {
        id: "1947",
        heading: "1947: the original 86 area codes",
        blocks: [
          {
            p: "Area codes arrived with the North American Numbering Plan (NANP), which divided the US and Canada into numbering plan areas, each identified by a three-digit code. NANPA, the plan's administrator today, records **86 codes** with a 1947 in-service date: **77 in the United States** and **9 in Canada**. Every one of them is still in service.",
          },
          {
            p: "Many of the most recognizable codes come from that first set, including [212](/212) (Manhattan), [213](/213) (Los Angeles), [312](/312) (Chicago), [202](/202) (Washington, DC), [305](/305) (Miami), [415](/415) (San Francisco) and [713](/713) (Houston). Large states were split from the start: New York had five original codes (212, 315, 518, 716, 914), and Ohio, Pennsylvania, Illinois and Michigan had several each.",
          },
          {
            note: "Each area code page on this site shows the date NANPA lists for that code, so you can check whether a code is one of the 1947 originals.",
          },
        ],
      },
      {
        id: "middle-digit",
        heading: "The middle-digit rule and why 1995 mattered",
        blocks: [
          {
            p: "If you look at the codes that existed before the mid-1990s, a pattern stands out: the middle digit is always 0 or 1 (2**1**2, 3**1**2, 4**1**5, 9**1**6). In NANPA's records, the last codes of that shape to open were in 1993 and early 1994, such as [610](/610) in Pennsylvania (January 1994).",
          },
          {
            p: "That pattern ran out of room. The first codes with any other middle digit, **[334](/334)** in Alabama and **[360](/360)** in Washington, both went into service on **January 15, 1995**, followed later that year by codes such as [520](/520), [970](/970) and [770](/770). Opening the other middle digits multiplied the supply of possible codes, and it arrived just as demand for new numbers was surging.",
          },
        ],
      },
      {
        id: "growth",
        heading: "How fast new area codes have been added",
        blocks: [
          {
            p: "Counting the geographic codes in service today in the US and its territories, by the decade NANPA lists them as entering service:",
          },
          {
            table: {
              head: ["Decade", "Codes still in service that opened then"],
              rows: [
                ["1940s", "78"],
                ["1950s", "25"],
                ["1960s", "2"],
                ["1970s", "1"],
                ["1980s", "8"],
                ["1990s", "112"],
                ["2000s", "63"],
                ["2010s", "39"],
                ["2020s (so far)", "50"],
              ],
            },
          },
          {
            p: "In total, NANPA lists **378** geographic area codes in service for the US and its territories, and **252** of them opened in 1995 or later. The pace hasn't slowed: the 2020s have already produced more new US codes than the whole of the 2010s. See the latest additions on the [new area codes](/new-area-codes) page.",
          },
          {
            note: "These counts include only codes that are in service now, so a code that was opened and later retired isn't counted in its decade.",
          },
        ],
      },
      {
        id: "splits-overlays",
        heading: "Splits, then overlays",
        blocks: [
          {
            p: "For decades, the standard way to add a code was a **split**: a region was divided, and part of it moved to a new code, which meant many people had to change their number. [718](/718) was carved out of 212 in 1984, and [310](/310) out of 213 in 1991.",
          },
          {
            p: "The alternative is an **overlay**: the new code covers the same territory as the old one, existing numbers stay the same, and new numbers may come from either code. In NANPA's data, the oldest in-service code added as an overlay is **[917](/917)**, in service since 1992 across New York City. Today NANPA lists **264** US geographic codes as part of an overlay, and some regions have four or five codes stacked in one place, such as Dallas ([214](/214), [469](/469), [972](/972), [945](/945)) and Houston ([713](/713), [281](/281), [832](/832), [346](/346), 621).",
          },
          {
            p: "Overlays are the reason 10-digit dialing is now normal in so many places: when two codes share the same streets, a 7-digit number alone is ambiguous. Our guide to [calling the USA](/guides/how-to-call-the-usa-from-abroad) explains the dialing format.",
          },
        ],
      },
      {
        id: "most-and-fewest",
        heading: "Which states have the most and the fewest area codes",
        blocks: [
          {
            p: "By NANPA's count of in-service geographic codes, **California** has the most (41), followed by **Texas** (29), **New York** and **Florida** (23 each), **Illinois** (17) and **Pennsylvania** (15). The [states directory](/state) lists every code by state.",
          },
          {
            p: "At the other end, **eleven states still have a single area code**: Alaska ([907](/907)), Delaware ([302](/302)), Hawaii ([808](/808)), Maine ([207](/207)), Montana ([406](/406)), New Hampshire ([603](/603)), North Dakota ([701](/701)), Rhode Island ([401](/401)), South Dakota ([605](/605)), Vermont ([802](/802)) and Wyoming ([307](/307)). Nine of those eleven codes date from 1947; Hawaii's 808 and Alaska's 907 came later.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "When were area codes created in the US?",
        a: "Area codes were introduced with the North American Numbering Plan. NANPA records 86 codes, 77 of them in the US, with a 1947 in-service date.",
      },
      {
        q: "What were the original area codes?",
        a: "The 1947 set includes codes such as 201 (New Jersey), 202 (DC), 212 (Manhattan), 213 (Los Angeles), 312 (Chicago), 415 (San Francisco), 617 (Boston) and 713 (Houston). Every original code has 0 or 1 as its middle digit.",
      },
      {
        q: "What was the first area code overlay?",
        a: "In NANPA's data, the oldest in-service code added as an overlay is 917, in service since 1992 across New York City.",
      },
      {
        q: "Why did area codes used to have 0 or 1 in the middle?",
        a: "That was the format of every code from 1947 until the mid-1990s. The first codes with another middle digit, 334 (Alabama) and 360 (Washington), went into service on January 15, 1995, which greatly increased the number of possible codes.",
      },
      {
        q: "Which states have only one area code?",
        a: "Alaska (907), Delaware (302), Hawaii (808), Maine (207), Montana (406), New Hampshire (603), North Dakota (701), Rhode Island (401), South Dakota (605), Vermont (802) and Wyoming (307).",
      },
    ],
  },
  ar: {
    title: "تاريخ مفاتيح المناطق الأمريكية: من 86 مفتاحاً عام 1947 حتى اليوم",
    description:
      "متى أُنشئت مفاتيح المناطق، والمفاتيح الـ 86 الأصلية لعام 1947، وأول مفتاح متداخل، وتغيير 1995، والولايات التي لا تزال بمفتاح واحد، من بيانات NANPA.",
    summary:
      "بدأت خطة ترقيم أمريكا الشمالية بـ 86 مفتاح منطقة عام 1947، منها 77 في الولايات المتحدة. ولما يقارب 50 عاماً كان الرقم الأوسط في كل مفتاح 0 أو 1؛ وانتهت هذه القاعدة في يناير 1995، ومنذ ذلك الحين افتُتح من المفاتيح الأمريكية نحو ضعف ما افتُتح في العقود الخمسة السابقة مجتمعة.",
    takeaways: [
      "تسجل NANPA دخول 86 مفتاحاً الخدمة عام 1947، وكلها لا تزال مستخدمة.",
      "حتى 1995 كان الرقم الأوسط في كل مفتاح 0 أو 1، وكسر 334 (ألاباما) و360 (واشنطن) هذا النمط في 15 يناير 1995.",
      "917 في مدينة نيويورك، العامل منذ 1992، هو أقدم مفتاح في بيانات NANPA أُضيف بالتداخل فوق مفاتيح قائمة.",
      "من أصل 378 مفتاحاً جغرافياً عاملاً في أمريكا وأقاليمها، افتُتح 252 منها عام 1995 أو بعده.",
      "لا تزال إحدى عشرة ولاية بمفتاح واحد فقط، منها ألاسكا (907) وهاواي (808) وفيرمونت (802).",
    ],
    sections: [
      {
        id: "1947",
        heading: "1947: مفاتيح المناطق الـ 86 الأصلية",
        blocks: [
          {
            p: "ظهرت مفاتيح المناطق مع خطة ترقيم أمريكا الشمالية (NANP) التي قسّمت الولايات المتحدة وكندا إلى مناطق ترقيم يُعرّف كل منها بمفتاح من ثلاث خانات. وتسجل NANPA، الجهة المديرة للخطة اليوم، **86 مفتاحاً** بتاريخ تشغيل 1947: **77 في الولايات المتحدة** و**9 في كندا**، وكلها لا تزال في الخدمة.",
          },
          {
            p: "كثير من أشهر المفاتيح يعود إلى تلك المجموعة الأولى، مثل [212](/212) (مانهاتن) و[213](/213) (لوس أنجلوس) و[312](/312) (شيكاغو) و[202](/202) (واشنطن العاصمة) و[305](/305) (ميامي) و[415](/415) (سان فرانسيسكو) و[713](/713) (هيوستن). وقُسّمت الولايات الكبيرة منذ البداية؛ فكان لنيويورك خمسة مفاتيح أصلية (212 و315 و518 و716 و914)، ولأوهايو وبنسلفانيا وإلينوي وميشيغان عدة مفاتيح لكل منها.",
          },
          {
            note: "تعرض كل صفحة مفتاح في هذا الموقع التاريخ الذي تسجله NANPA له، لتعرف إن كان من مفاتيح 1947 الأصلية.",
          },
        ],
      },
      {
        id: "middle-digit",
        heading: "قاعدة الرقم الأوسط ولماذا كان عام 1995 مهماً",
        blocks: [
          {
            p: "إذا نظرت إلى المفاتيح التي وُجدت قبل منتصف التسعينيات ستلاحظ نمطاً واضحاً: الرقم الأوسط دائماً 0 أو 1 (2**1**2، 3**1**2، 4**1**5، 9**1**6). وفي سجلات NANPA كانت آخر المفاتيح بهذا الشكل في 1993 وأوائل 1994، مثل [610](/610) في بنسلفانيا (يناير 1994).",
          },
          {
            p: "نفدت المساحة في هذا النمط. وأول مفتاحين برقم أوسط مختلف هما **[334](/334)** في ألاباما و**[360](/360)** في واشنطن، ودخلا الخدمة معاً في **15 يناير 1995**، تلتهما في العام نفسه مفاتيح مثل [520](/520) و[970](/970) و[770](/770). وقد ضاعف فتح الأرقام الوسطى الأخرى عدد المفاتيح الممكنة، وجاء ذلك تماماً مع تصاعد الطلب على الأرقام الجديدة.",
          },
        ],
      },
      {
        id: "growth",
        heading: "ما سرعة إضافة مفاتيح جديدة",
        blocks: [
          { p: "بعدّ المفاتيح الجغرافية العاملة اليوم في أمريكا وأقاليمها، حسب العقد الذي تسجل NANPA دخولها الخدمة فيه:" },
          {
            table: {
              head: ["العقد", "المفاتيح العاملة حالياً التي افتُتحت فيه"],
              rows: [
                ["الأربعينيات", "78"],
                ["الخمسينيات", "25"],
                ["الستينيات", "2"],
                ["السبعينيات", "1"],
                ["الثمانينيات", "8"],
                ["التسعينيات", "112"],
                ["الألفينيات", "63"],
                ["العقد الثاني من الألفية", "39"],
                ["العشرينيات (حتى الآن)", "50"],
              ],
            },
          },
          {
            p: "إجمالاً تسجل NANPA **378** مفتاحاً جغرافياً عاملاً لأمريكا وأقاليمها، افتُتح **252** منها عام 1995 أو بعده. ولم تتباطأ الوتيرة؛ فقد أنتجت العشرينيات بالفعل مفاتيح أمريكية جديدة أكثر من العقد السابق كله. شاهد أحدث الإضافات في صفحة [المفاتيح الجديدة](/new-area-codes).",
          },
          { note: "تشمل هذه الأعداد المفاتيح العاملة حالياً فقط، فالمفتاح الذي افتُتح ثم أُلغي لا يُحسب في عقده." },
        ],
      },
      {
        id: "splits-overlays",
        heading: "التقسيم ثم التداخل",
        blocks: [
          {
            p: "لعقود كانت الطريقة المعتادة لإضافة مفتاح هي **التقسيم**: تُقسَّم المنطقة وينتقل جزء منها إلى مفتاح جديد، ما يعني أن كثيرين اضطروا لتغيير أرقامهم. فقد اقتُطع [718](/718) من 212 عام 1984، و[310](/310) من 213 عام 1991.",
          },
          {
            p: "البديل هو **التداخل**: يغطي المفتاح الجديد النطاق نفسه للمفتاح القديم، وتبقى الأرقام القائمة كما هي، وقد تأتي الأرقام الجديدة من أي من المفتاحين. وفي بيانات NANPA أقدم مفتاح عامل أُضيف بالتداخل هو **[917](/917)** العامل منذ 1992 في مدينة نيويورك. واليوم تسجل NANPA **264** مفتاحاً جغرافياً أمريكياً ضمن مجموعات تداخل، وبعض المناطق تتراكم فيها أربعة أو خمسة مفاتيح في مكان واحد، مثل دالاس ([214](/214) و[469](/469) و[972](/972) و[945](/945)) وهيوستن ([713](/713) و[281](/281) و[832](/832) و[346](/346) و621).",
          },
          {
            p: "التداخل هو سبب انتشار الطلب بعشر خانات في أماكن كثيرة؛ فحين يتشارك مفتاحان الشوارع نفسها يصبح الرقم ذو الخانات السبع وحده غامضاً. ويشرح دليلنا عن [الاتصال بأمريكا](/guides/how-to-call-the-usa-from-abroad) صيغة الطلب.",
          },
        ],
      },
      {
        id: "most-and-fewest",
        heading: "الولايات صاحبة أكثر وأقل عدد من المفاتيح",
        blocks: [
          {
            p: "بحسب عدد NANPA للمفاتيح الجغرافية العاملة، تتصدر **كاليفورنيا** (41)، تليها **تكساس** (29)، ثم **نيويورك** و**فلوريدا** (23 لكل منهما)، و**إلينوي** (17)، و**بنسلفانيا** (15). ويسرد [دليل الولايات](/state) كل المفاتيح حسب الولاية.",
          },
          {
            p: "وعلى الطرف الآخر، **لا تزال إحدى عشرة ولاية بمفتاح واحد**: ألاسكا ([907](/907))، وديلاوير ([302](/302))، وهاواي ([808](/808))، وماين ([207](/207))، ومونتانا ([406](/406))، ونيوهامبشير ([603](/603))، وداكوتا الشمالية ([701](/701))، ورود آيلاند ([401](/401))، وداكوتا الجنوبية ([605](/605))، وفيرمونت ([802](/802))، ووايومنغ ([307](/307)). وتسعة من هذه المفاتيح الإحدى عشر تعود إلى 1947، أما 808 لهاواي و907 لألاسكا فجاءا لاحقاً.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "متى أُنشئت مفاتيح المناطق في أمريكا؟",
        a: "ظهرت مفاتيح المناطق مع خطة ترقيم أمريكا الشمالية، وتسجل NANPA 86 مفتاحاً، منها 77 في الولايات المتحدة، بتاريخ تشغيل 1947.",
      },
      {
        q: "ما هي مفاتيح المناطق الأصلية؟",
        a: "تشمل مجموعة 1947 مفاتيح مثل 201 (نيوجيرسي) و202 (العاصمة) و212 (مانهاتن) و213 (لوس أنجلوس) و312 (شيكاغو) و415 (سان فرانسيسكو) و617 (بوسطن) و713 (هيوستن). وكل مفتاح أصلي رقمه الأوسط 0 أو 1.",
      },
      {
        q: "ما أول مفتاح منطقة متداخل؟",
        a: "في بيانات NANPA أقدم مفتاح عامل أُضيف بالتداخل هو 917، العامل منذ 1992 في مدينة نيويورك.",
      },
      {
        q: "لماذا كان الرقم الأوسط في المفاتيح 0 أو 1؟",
        a: "كان هذا شكل كل المفاتيح من 1947 حتى منتصف التسعينيات. وأول مفتاحين برقم أوسط آخر هما 334 (ألاباما) و360 (واشنطن)، ودخلا الخدمة في 15 يناير 1995، ما زاد عدد المفاتيح الممكنة كثيراً.",
      },
      {
        q: "ما الولايات التي لديها مفتاح منطقة واحد فقط؟",
        a: "ألاسكا (907)، وديلاوير (302)، وهاواي (808)، وماين (207)، ومونتانا (406)، ونيوهامبشير (603)، وداكوتا الشمالية (701)، ورود آيلاند (401)، وداكوتا الجنوبية (605)، وفيرمونت (802)، ووايومنغ (307).",
      },
    ],
  },
};
