import type { Guide } from "./types";

export const callUsaFromAbroad: Guide = {
  slug: "how-to-call-the-usa-from-abroad",
  published: "2026-12-11",
  updated: "2026-12-11",
  readMins: 7,
  keywords: [
    "how to call the usa from abroad",
    "usa country code",
    "usa area code",
    "+1 country code",
    "how to dial a us number",
    "us phone number format",
  ],
  relatedCodes: ["212", "213", "305", "312", "713", "202"],
  relatedGuides: [
    "how-to-identify-a-caller-by-area-code",
    "toll-free-area-codes",
    "area-codes-to-avoid",
  ],
  sources: [
    { name: "ITU-T Recommendation E.164: The international public telecommunication numbering plan", url: "https://www.itu.int/rec/T-REC-E.164" },
    { name: "NANPA: North American Numbering Plan Administrator", url: "https://www.nanpa.com" },
    { name: "FCC: Toll-free numbers", url: "https://www.fcc.gov/general/toll-free-numbers" },
  ],
  en: {
    title: "How to Call the USA From Another Country: +1 and Area Codes",
    description:
      "The USA country code is +1. How to dial a US number from abroad, the exit code to use from your country, worked examples, and mistakes that make calls fail.",
    summary:
      "To call the United States from another country, dial your country's exit code (or + on a mobile phone), then 1, then the 3-digit area code and the 7-digit number. From most countries that looks like 00 1 212 555 0100, or simply +1 212 555 0100 from a mobile.",
    takeaways: [
      "The USA's country code is 1, shared with Canada and several Caribbean countries.",
      "A complete US number is always 10 digits after the 1: area code (3) + number (7).",
      "On a mobile phone, start with + and you don't need to know your exit code.",
      "Don't add a 0 before the area code; US numbers never use a trunk 0.",
      "US toll-free numbers (800, 888 and others) often don't work from abroad.",
    ],
    sections: [
      {
        id: "format",
        heading: "The format of a US phone number",
        blocks: [
          {
            p: "The United States uses the North American Numbering Plan (NANP), administered by NANPA. Every US number has ten digits: a three-digit **area code**, a three-digit **exchange** and a four-digit **line number**, usually written (212) 555-0100 or 212-555-0100. Internationally it is written **+1 212 555 0100**, where +1 is the country code.",
          },
          {
            p: "The +1 country code is not unique to the US. Canada and a number of Caribbean countries share it, so the area code is what tells you where the number is. Looking it up takes a second on the [area code lookup](/).",
          },
        ],
      },
      {
        id: "steps",
        heading: "How to dial a US number from abroad, step by step",
        blocks: [
          {
            ol: [
              "**Dial your country's exit code** (international access code). From most countries this is 00. On a mobile phone you can press and hold 0 to get **+** instead, which works from anywhere.",
              "**Dial 1,** the country code for the United States.",
              "**Dial the 3-digit area code,** for example 212 for Manhattan or 213 for downtown Los Angeles.",
              "**Dial the 7-digit local number.**",
            ],
          },
          {
            p: "So a New York number written (212) 555-0100 becomes **00 1 212 555 0100** from a landline in most countries, or **+1 212 555 0100** from a mobile.",
          },
        ],
      },
      {
        id: "exit-codes",
        heading: "Exit codes for common countries",
        blocks: [
          {
            p: "The ITU's international numbering standard (E.164) recommends 00 as the international prefix, and most countries use it, but not all do. If you're unsure, use + on a mobile phone.",
          },
          {
            table: {
              head: ["Calling from", "Exit code", "Example: (212) 555-0100"],
              rows: [
                ["United Kingdom, Ireland, most of Europe", "00", "00 1 212 555 0100"],
                ["Egypt, Saudi Arabia, UAE, Jordan, Morocco", "00", "00 1 212 555 0100"],
                ["India, Pakistan", "00", "00 1 212 555 0100"],
                ["Mexico", "00", "00 1 212 555 0100"],
                ["Australia", "0011", "0011 1 212 555 0100"],
                ["Japan", "010", "010 1 212 555 0100"],
                ["Canada and other +1 countries", "none (dial 1)", "1 212 555 0100"],
                ["Any mobile phone", "+", "+1 212 555 0100"],
              ],
            },
          },
          {
            note: "Some countries also have carrier-specific prefixes for cheaper international routes. Your phone company or calling app can tell you if one applies.",
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Common mistakes that make the call fail",
        blocks: [
          {
            ul: [
              "**Adding a 0 before the area code.** Many countries write domestic numbers with a leading 0, but US numbers never have one. +1 0212... will not connect.",
              "**Dialing 011 from outside North America.** 011 is the exit code used *from* the US and Canada. From Europe, the Middle East or Africa it does nothing.",
              "**Leaving out the 1.** 00 212 ... dials country code 212 (Morocco), not New York.",
              "**Using only seven digits.** Many US areas have overlay codes and require all ten digits even for local calls, so always include the area code.",
              "**Saving contacts without +1.** Messaging apps such as WhatsApp need the full international format, +1 followed by the 10-digit number.",
            ],
          },
        ],
      },
      {
        id: "time-zones",
        heading: "Check the time before you call",
        blocks: [
          {
            p: "The United States spans several time zones: Eastern, Central, Mountain, Pacific, Alaska and Hawaii-Aleutian, plus the territories. Most of the country moves its clocks for daylight saving time, but most of Arizona and Hawaii do not. The area code tells you which zone to use: [212](/212) New York is Eastern, [312](/312) Chicago is Central, [213](/213) Los Angeles is Pacific. The [time converter](/converter) shows the current time in any US zone next to yours.",
          },
        ],
      },
      {
        id: "toll-free",
        heading: "Calling US toll-free numbers from abroad",
        blocks: [
          {
            p: "Numbers starting with 800, 888, 877, 866, 855, 844 or 833 are toll-free inside the US, but the business that owns the number pays for those calls and decides where they can come from. Many can't be reached from outside North America at all, and when they can, you may be charged as for an international call. Look for a separate local or \"international callers\" number on the company's website. Read more in the [toll-free area codes guide](/guides/toll-free-area-codes).",
          },
        ],
      },
      {
        id: "calling-from-us",
        heading: "Calling within the US",
        blocks: [
          {
            p: "Inside the United States, dial 1 + area code + number for long-distance calls. Within your own area, many regions now require all ten digits because overlay codes share the same territory; for example, Houston's [713](/713) shares its area with 281, 832 and 346. Each area code page on this site shows its overlays and whether 10-digit dialing applies.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "What is the country code for the USA?",
        a: "The country code for the United States is 1, written +1. Canada and several Caribbean countries share it, so the 3-digit area code after the 1 identifies where the number is.",
      },
      {
        q: "How do I call a US number from the UK?",
        a: "Dial 00, then 1, then the 10-digit US number. For example: 00 1 212 555 0100. From a mobile you can dial +1 212 555 0100 instead.",
      },
      {
        q: "How do I call the USA from Egypt or Saudi Arabia?",
        a: "Dial 00 1 followed by the area code and number, for example 00 1 305 555 0100. From a mobile, +1 305 555 0100 also works.",
      },
      {
        q: "Do I need to dial 0 before a US area code?",
        a: "No. US numbers never use a leading 0. Dialing a 0 after the country code will make the call fail.",
      },
      {
        q: "Is a US area code the same as a country code?",
        a: "No. The country code is 1 for the whole United States. The area code is the next three digits and identifies a region, such as 212 for Manhattan or 713 for Houston.",
      },
    ],
  },
  ar: {
    title: "كيف تتصل بأمريكا من دولة أخرى: رمز +1 ومفاتيح المناطق",
    description:
      "رمز أمريكا الدولي هو +1. كيف تطلب رقماً أمريكياً من الخارج، ورمز الخروج الدولي من دولتك، وأمثلة عملية، والأخطاء التي تُفشل المكالمة.",
    summary:
      "للاتصال بالولايات المتحدة من دولة أخرى اطلب رمز الخروج الدولي لدولتك (أو + من الجوال)، ثم 1، ثم مفتاح المنطقة المكوّن من 3 خانات، ثم الرقم المكوّن من 7 خانات. من معظم الدول يكون الشكل 00 1 212 555 0100، أو ببساطة +1 212 555 0100 من الجوال.",
    takeaways: [
      "رمز الولايات المتحدة الدولي هو 1، وتشاركها فيه كندا وعدة دول في الكاريبي.",
      "الرقم الأمريكي الكامل دائماً 10 خانات بعد الـ 1: مفتاح المنطقة (3) + الرقم (7).",
      "من الجوال ابدأ بـ + ولن تحتاج إلى معرفة رمز الخروج.",
      "لا تضف 0 قبل مفتاح المنطقة؛ الأرقام الأمريكية لا تستخدم الصفر أبداً.",
      "الأرقام الأمريكية المجانية (800 و888 وغيرها) كثيراً لا تعمل من الخارج.",
    ],
    sections: [
      {
        id: "format",
        heading: "صيغة رقم الهاتف الأمريكي",
        blocks: [
          {
            p: "تستخدم الولايات المتحدة خطة ترقيم أمريكا الشمالية (NANP) التي تديرها NANPA. كل رقم أمريكي من عشر خانات: **مفتاح المنطقة** من ثلاث خانات، و**المقسم** من ثلاث، و**رقم الخط** من أربع، ويُكتب عادةً (212) 555-0100 أو 212-555-0100. ودولياً يُكتب **+1 212 555 0100** حيث +1 رمز الدولة.",
          },
          {
            p: "رمز +1 ليس حكراً على أمريكا؛ تشاركها فيه كندا وعدد من دول الكاريبي، لذا فمفتاح المنطقة هو ما يحدد مكان الرقم. والتحقق منه يستغرق ثانية عبر [أداة البحث عن مفاتيح المناطق](/).",
          },
        ],
      },
      {
        id: "steps",
        heading: "كيف تطلب رقماً أمريكياً من الخارج خطوة بخطوة",
        blocks: [
          {
            ol: [
              "**اطلب رمز الخروج الدولي لدولتك.** في معظم الدول هو 00، ومن الجوال يمكنك الضغط مطولاً على 0 لتحصل على **+** التي تعمل من أي مكان.",
              "**اطلب 1،** رمز الولايات المتحدة.",
              "**اطلب مفتاح المنطقة المكوّن من 3 خانات،** مثل 212 لمانهاتن أو 213 لوسط لوس أنجلوس.",
              "**اطلب الرقم المحلي المكوّن من 7 خانات.**",
            ],
          },
          {
            p: "فرقم نيويورك المكتوب (212) 555-0100 يصبح **00 1 212 555 0100** من الهاتف الأرضي في معظم الدول، أو **+1 212 555 0100** من الجوال.",
          },
        ],
      },
      {
        id: "exit-codes",
        heading: "رموز الخروج الدولي لدول شائعة",
        blocks: [
          {
            p: "يوصي معيار الترقيم الدولي التابع للاتحاد الدولي للاتصالات (E.164) باستخدام 00 بادئةً دولية، وتستخدمها معظم الدول لكن ليس كلها. إذا لم تكن متأكداً فاستخدم + من الجوال.",
          },
          {
            table: {
              head: ["الاتصال من", "رمز الخروج", "مثال: (212) 555-0100"],
              rows: [
                ["مصر، السعودية، الإمارات، الأردن، المغرب", "00", "00 1 212 555 0100"],
                ["المملكة المتحدة وأيرلندا ومعظم أوروبا", "00", "00 1 212 555 0100"],
                ["الهند، باكستان", "00", "00 1 212 555 0100"],
                ["المكسيك", "00", "00 1 212 555 0100"],
                ["أستراليا", "0011", "0011 1 212 555 0100"],
                ["اليابان", "010", "010 1 212 555 0100"],
                ["كندا ودول +1 الأخرى", "لا يوجد (اطلب 1)", "1 212 555 0100"],
                ["أي هاتف جوال", "+", "+1 212 555 0100"],
              ],
            },
          },
          {
            note: "لدى بعض الدول بادئات خاصة بشركات معينة لمسارات دولية أرخص، ويمكن لشركة الاتصالات أو تطبيق الاتصال إخبارك إن كان ذلك ينطبق عليك.",
          },
        ],
      },
      {
        id: "mistakes",
        heading: "أخطاء شائعة تُفشل المكالمة",
        blocks: [
          {
            ul: [
              "**إضافة 0 قبل مفتاح المنطقة.** كثير من الدول تكتب أرقامها المحلية بصفر في البداية، لكن الأرقام الأمريكية لا تحتوي عليه أبداً؛ +1 0212... لن تتصل.",
              "**طلب 011 من خارج أمريكا الشمالية.** 011 هو رمز الخروج المستخدم *من* أمريكا وكندا، ومن أوروبا أو الشرق الأوسط أو أفريقيا لا يعمل.",
              "**حذف الـ 1.** طلب 00 212 ... يتصل برمز الدولة 212 (المغرب) لا بنيويورك.",
              "**الاكتفاء بسبع خانات.** كثير من المناطق الأمريكية فيها مفاتيح متداخلة وتشترط الخانات العشر حتى للمكالمات المحلية، فاكتب مفتاح المنطقة دائماً.",
              "**حفظ جهات الاتصال دون +1.** تطبيقات المراسلة مثل واتساب تحتاج الصيغة الدولية الكاملة: +1 ثم الرقم المكوّن من 10 خانات.",
            ],
          },
        ],
      },
      {
        id: "time-zones",
        heading: "تحقق من الوقت قبل الاتصال",
        blocks: [
          {
            p: "تمتد الولايات المتحدة على عدة مناطق زمنية: الشرقي والوسط والجبلي والمحيط الهادئ وألاسكا وهاواي-ألوشيان، إضافة إلى الأقاليم. معظم البلاد تغيّر ساعاتها للتوقيت الصيفي، لكن معظم أريزونا وهاواي لا تفعل. ومفتاح المنطقة يخبرك بالمنطقة الزمنية: [212](/212) نيويورك بالتوقيت الشرقي، و[312](/312) شيكاغو بالوسط، و[213](/213) لوس أنجلوس بتوقيت المحيط الهادئ. ويعرض [محول التوقيت](/converter) الوقت الحالي في أي منطقة أمريكية بجانب توقيتك.",
          },
        ],
      },
      {
        id: "toll-free",
        heading: "الاتصال بالأرقام الأمريكية المجانية من الخارج",
        blocks: [
          {
            p: "الأرقام التي تبدأ بـ 800 و888 و877 و866 و855 و844 و833 مجانية داخل أمريكا، لكن الشركة صاحبة الرقم هي التي تدفع تكلفة المكالمات وتحدد من أين يمكن أن تأتي. كثير منها لا يمكن الوصول إليه من خارج أمريكا الشمالية إطلاقاً، وإن أمكن فقد تُحاسب كمكالمة دولية. ابحث في موقع الشركة عن رقم محلي منفصل أو رقم «للمتصلين من الخارج». اقرأ المزيد في [دليل الأرقام المجانية](/guides/toll-free-area-codes).",
          },
        ],
      },
      {
        id: "calling-from-us",
        heading: "الاتصال داخل الولايات المتحدة",
        blocks: [
          {
            p: "داخل الولايات المتحدة اطلب 1 + مفتاح المنطقة + الرقم للمكالمات بعيدة المدى. وداخل منطقتك تشترط مناطق كثيرة الآن الخانات العشر كاملة لأن المفاتيح المتداخلة تشترك في النطاق نفسه؛ فمثلاً يشارك مفتاح هيوستن [713](/713) منطقته مع 281 و832 و346. وكل صفحة مفتاح في هذا الموقع تعرض المفاتيح المتداخلة وهل يلزم الطلب بعشر خانات.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "ما هو رمز الاتصال الدولي لأمريكا؟",
        a: "رمز الولايات المتحدة الدولي هو 1 ويُكتب +1. وتشاركها فيه كندا وعدة دول في الكاريبي، لذا فمفتاح المنطقة المكوّن من 3 خانات بعد الـ 1 هو ما يحدد مكان الرقم.",
      },
      {
        q: "كيف أتصل برقم أمريكي من مصر أو السعودية؟",
        a: "اطلب 00 1 ثم مفتاح المنطقة والرقم، مثل 00 1 305 555 0100. ومن الجوال يعمل أيضاً +1 305 555 0100.",
      },
      {
        q: "كيف أتصل برقم أمريكي من بريطانيا؟",
        a: "اطلب 00 ثم 1 ثم الرقم الأمريكي المكوّن من 10 خانات، مثل 00 1 212 555 0100، أو من الجوال +1 212 555 0100.",
      },
      {
        q: "هل أحتاج إلى طلب 0 قبل مفتاح المنطقة الأمريكي؟",
        a: "لا. الأرقام الأمريكية لا تبدأ بصفر أبداً، وإضافة 0 بعد رمز الدولة تُفشل المكالمة.",
      },
      {
        q: "هل مفتاح المنطقة الأمريكي هو نفسه رمز الدولة؟",
        a: "لا. رمز الدولة هو 1 لكل الولايات المتحدة، أما مفتاح المنطقة فهو الخانات الثلاث التالية ويحدد منطقة بعينها مثل 212 لمانهاتن أو 713 لهيوستن.",
      },
    ],
  },
};
