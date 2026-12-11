import type { Guide } from "./types";

export const tollFree: Guide = {
  slug: "toll-free-area-codes",
  published: "2026-12-11",
  updated: "2026-12-11",
  readMins: 7,
  keywords: [
    "toll free area codes",
    "is 833 a toll free number",
    "800 888 877 866 855 844 833",
    "what is a toll free number",
    "844 area code",
    "855 area code",
  ],
  relatedCodes: ["800", "888", "877", "866", "855", "844", "833"],
  relatedGuides: [
    "how-to-identify-a-caller-by-area-code",
    "three-digit-phone-numbers-911-311-988",
    "how-to-call-the-usa-from-abroad",
  ],
  sources: [
    { name: "FCC: Toll-free numbers", url: "https://www.fcc.gov/general/toll-free-numbers" },
    {
      name: "Somos: A history of toll-free numbers",
      url: "https://support.somos.com/hc/en-us/articles/6876889063956-TFNRegistry-A-History-of-Toll-Free-Numbers",
    },
    { name: "FCC: Caller ID spoofing", url: "https://www.fcc.gov/spoofing" },
    { name: "FTC: How to block unwanted calls", url: "https://consumer.ftc.gov/articles/how-block-unwanted-calls" },
  ],
  en: {
    title: "Toll-Free Area Codes: 800, 888, 877, 866, 855, 844 and 833 Explained",
    description:
      "The seven US toll-free codes, when each opened, who pays for the call, why they aren't tied to any state, and how to tell a real toll-free caller from a spoofed one.",
    summary:
      "The US and Canada have seven toll-free codes in use: 800, 888, 877, 866, 855, 844 and 833. They work the same way and none of them is tied to a location: the business that owns the number pays for incoming calls. A call from one is not proof of who is calling, because toll-free numbers can be spoofed like any other.",
    takeaways: [
      "All seven codes are toll-free, but they are not interchangeable: 1-800-555-0100 and 1-888-555-0100 are different numbers.",
      "Calls are free for landline callers; mobile callers may use plan minutes, according to the FCC.",
      "800 dates from 1967; the newest code, 833, opened in June 2017.",
      "Toll-free codes don't reveal a city, state or time zone.",
      "Scammers can spoof toll-free numbers, so verify any caller claiming to be your bank or a government agency.",
    ],
    sections: [
      {
        id: "list",
        heading: "The seven toll-free codes and when they opened",
        blocks: [
          {
            p: "Toll-free numbers use the same 10-digit format as any NANP number, but the \"area code\" position holds one of the special 8XX codes below. As demand grew, a new code was opened each time the previous ones were close to full. Dates are from Somos, the administrator of the toll-free number database.",
          },
          {
            table: {
              head: ["Code", "Opened", "Notes"],
              rows: [
                ["[800](/800)", "1967", "Introduced by AT&T; the original toll-free code"],
                ["[888](/888)", "March 1, 1996", "First additional toll-free code"],
                ["[877](/877)", "April 5, 1998", ""],
                ["[866](/866)", "July 29, 2000", ""],
                ["[855](/855)", "2010", ""],
                ["[844](/844)", "December 7, 2013", ""],
                ["[833](/833)", "June 3, 2017", "Some 833 numbers were assigned by FCC auction"],
              ],
            },
          },
          {
            p: "Other 8XX codes, including 822, have been reserved by the industry for future toll-free use but are not in service yet. When one opens, we'll add it here and to the [new area codes](/new-area-codes) page.",
          },
        ],
      },
      {
        id: "how-they-work",
        heading: "How toll-free numbers work",
        blocks: [
          {
            p: "The FCC explains that each toll-free call is routed to a particular local telephone number. The business or person who subscribes to the number pays for the incoming calls, so the caller doesn't have to. A few practical consequences:",
          },
          {
            ul: [
              "**Landline calls are free to the caller.** The FCC notes that mobile callers may be charged for the airtime minutes used unless they have unlimited calling.",
              "**Toll-free numbers can receive texts** if the owner has enabled texting.",
              "**The same digits under different codes are different numbers.** The FCC stresses that the codes are not interchangeable, so 1-800-FLOWERS and 1-888-FLOWERS could belong to different companies.",
              "**Numbers move with the subscriber.** FCC rules make toll-free numbers portable between the companies (called Responsible Organizations, or RespOrgs) that manage them.",
            ],
          },
        ],
      },
      {
        id: "no-location",
        heading: "Why a toll-free number tells you nothing about location",
        blocks: [
          {
            p: "A geographic area code like [212](/212) or [310](/310) points to the region where a number was assigned. Toll-free codes don't. A 1-800 number may ring at a call center in any state, in Canada, or forwarded to a mobile phone anywhere. That's why the lookup pages for [800](/800) or [833](/833) show \"US & Canada nationwide\" rather than a city, and why there's no meaningful local time for a toll-free caller.",
          },
          {
            p: "If you need to know who owns a toll-free number, the FCC says it does not assign numbers or have access to the toll-free database. A web search of the full number is usually the quickest way to find the business behind it.",
          },
        ],
      },
      {
        id: "vanity",
        heading: "Vanity numbers and the rules against hoarding",
        blocks: [
          {
            p: "A vanity number spells a word or name on the keypad, like the FCC's own example, 1-800-FLOWERS. Most toll-free numbers are assigned on a first-come, first-served basis. FCC rules prohibit RespOrgs from reserving numbers without an actual subscriber (\"warehousing\") and prohibit subscribers from acquiring more numbers than they intend to use (\"hoarding\"), which includes selling or brokering numbers. The exception is numbers assigned through competitive bidding, such as the FCC's 833 auction.",
          },
        ],
      },
      {
        id: "scams",
        heading: "Can a toll-free call be a scam?",
        blocks: [
          {
            p: "Yes. A toll-free code makes a call look like it comes from a large company, and caller ID can be spoofed to show any number, including the real customer-service line of your bank. The FCC warns that scammers often impersonate companies and government agencies you already trust.",
          },
          {
            ul: [
              "**Don't trust caller ID alone.** If a call claims to be from your bank, card issuer or a government agency, hang up and call the number printed on your card, statement or the official website.",
              "**Don't press buttons** to \"speak to an agent\" or \"be removed from the list\" on unexpected robocalls.",
              "**Report unwanted calls** at [DoNotCall.gov](https://www.donotcall.gov) or [ReportFraud.ftc.gov](https://reportfraud.ftc.gov).",
            ],
          },
          {
            p: "One more distinction: numbers beginning with **900** are not toll-free. They are pay-per-call numbers, and the caller pays.",
          },
        ],
      },
      {
        id: "abroad",
        heading: "Calling a toll-free number from outside the US",
        blocks: [
          {
            p: "Because the number's owner pays for the calls, they also decide where calls can come from. Many US toll-free numbers can be reached from Canada but not from other countries, and those that can may be billed to you as international calls. If you're abroad, look for a regular local number on the company's website. For dialing formats, see [how to call the USA from abroad](/guides/how-to-call-the-usa-from-abroad).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is 833 a toll-free number?",
        a: "Yes. 833 is the newest of the seven toll-free codes in the US and Canada; it opened on June 3, 2017. Calls to it work exactly like calls to 800 numbers.",
      },
      {
        q: "Are 844 and 855 numbers toll-free?",
        a: "Yes. 855 opened in 2010 and 844 on December 7, 2013. Both are toll-free and not tied to any state.",
      },
      {
        q: "Is 1-800 the same as 1-888 with the same digits?",
        a: "No. The FCC says the toll-free codes are not interchangeable. 1-800-555-0100 and 1-888-555-0100 are separate numbers that can belong to different businesses.",
      },
      {
        q: "Do I pay to call a toll-free number from my cell phone?",
        a: "The call itself is free, but the FCC notes that wireless callers may be charged for the airtime minutes used unless their plan includes unlimited calling.",
      },
      {
        q: "What state is an 800 number from?",
        a: "None. Toll-free numbers are not tied to a location; they can be answered anywhere in the US or Canada, or forwarded elsewhere.",
      },
    ],
  },
  ar: {
    title: "مفاتيح الأرقام المجانية: شرح 800 و888 و877 و866 و855 و844 و833",
    description:
      "المفاتيح السبعة للأرقام المجانية في أمريكا، ومتى افتُتح كل منها، ومن يدفع تكلفة المكالمة، ولماذا لا ترتبط بولاية، وكيف تميّز المتصل الحقيقي من المزيف.",
    summary:
      "لدى الولايات المتحدة وكندا سبعة مفاتيح مجانية مستخدمة: 800 و888 و877 و866 و855 و844 و833. تعمل كلها بالطريقة نفسها ولا يرتبط أي منها بمكان؛ الشركة صاحبة الرقم هي التي تدفع تكلفة المكالمات الواردة. والمكالمة من أحدها ليست دليلاً على هوية المتصل لأن الأرقام المجانية يمكن تزييفها كغيرها.",
    takeaways: [
      "المفاتيح السبعة كلها مجانية لكنها غير قابلة للتبادل: 1-800-555-0100 و1-888-555-0100 رقمان مختلفان.",
      "المكالمات مجانية لمستخدمي الهاتف الأرضي، وقد تُحتسب من دقائق باقة الجوال بحسب FCC.",
      "يعود 800 إلى عام 1967، وأحدث المفاتيح 833 افتُتح في يونيو 2017.",
      "المفاتيح المجانية لا تكشف مدينة أو ولاية أو منطقة زمنية.",
      "يستطيع المحتالون تزييف الأرقام المجانية، فتحقق من أي متصل يدّعي أنه بنكك أو جهة حكومية.",
    ],
    sections: [
      {
        id: "list",
        heading: "المفاتيح المجانية السبعة وتواريخ افتتاحها",
        blocks: [
          {
            p: "تستخدم الأرقام المجانية الصيغة نفسها المكوّنة من 10 خانات لأي رقم في خطة أمريكا الشمالية، لكن موضع «مفتاح المنطقة» يحمل أحد مفاتيح 8XX الخاصة أدناه. ومع ازدياد الطلب كان يُفتتح مفتاح جديد كلما اقتربت المفاتيح السابقة من الامتلاء. التواريخ من Somos، الجهة المديرة لقاعدة بيانات الأرقام المجانية.",
          },
          {
            table: {
              head: ["المفتاح", "تاريخ الافتتاح", "ملاحظات"],
              rows: [
                ["[800](/800)", "1967", "أطلقته AT&T، وهو المفتاح المجاني الأصلي"],
                ["[888](/888)", "1 مارس 1996", "أول مفتاح مجاني إضافي"],
                ["[877](/877)", "5 أبريل 1998", ""],
                ["[866](/866)", "29 يوليو 2000", ""],
                ["[855](/855)", "2010", ""],
                ["[844](/844)", "7 ديسمبر 2013", ""],
                ["[833](/833)", "3 يونيو 2017", "خُصص بعض أرقام 833 عبر مزاد أجرته FCC"],
              ],
            },
          },
          {
            p: "حُجزت مفاتيح 8XX أخرى، منها 822، للاستخدام المجاني مستقبلاً لكنها ليست في الخدمة بعد. وعند افتتاح أي منها سنضيفه هنا وفي صفحة [المفاتيح الجديدة](/new-area-codes).",
          },
        ],
      },
      {
        id: "how-they-work",
        heading: "كيف تعمل الأرقام المجانية",
        blocks: [
          {
            p: "توضح FCC أن كل مكالمة مجانية تُوجَّه إلى رقم هاتف محلي محدد، والشركة أو الشخص المشترك في الرقم هو من يدفع تكلفة المكالمات الواردة بدلاً من المتصل. ومن النتائج العملية لذلك:",
          },
          {
            ul: [
              "**مكالمات الهاتف الأرضي مجانية للمتصل.** وتشير FCC إلى أن مستخدمي الجوال قد يُحاسبون على دقائق البث ما لم تكن باقتهم غير محدودة.",
              "**يمكن للأرقام المجانية استقبال الرسائل النصية** إذا فعّل صاحبها هذه الخاصية.",
              "**الخانات نفسها تحت مفاتيح مختلفة أرقام مختلفة.** تؤكد FCC أن المفاتيح غير قابلة للتبادل، فقد يكون 1-800-FLOWERS و1-888-FLOWERS لشركتين مختلفتين.",
              "**الأرقام تنتقل مع المشترك.** تجعل قواعد FCC الأرقام المجانية قابلة للنقل بين الشركات التي تديرها (وتُسمى المنظمات المسؤولة أو RespOrgs).",
            ],
          },
        ],
      },
      {
        id: "no-location",
        heading: "لماذا لا يخبرك الرقم المجاني بشيء عن الموقع",
        blocks: [
          {
            p: "المفتاح الجغرافي مثل [212](/212) أو [310](/310) يشير إلى المنطقة التي صدر فيها الرقم، أما المفاتيح المجانية فلا. قد يرن رقم 1-800 في مركز اتصال بأي ولاية أو في كندا، أو يُحوَّل إلى جوال في أي مكان. ولهذا تعرض صفحتا [800](/800) و[833](/833) عبارة «أمريكا وكندا على مستوى البلاد» بدلاً من مدينة، ولا يوجد توقيت محلي ذو معنى للمتصل من رقم مجاني.",
          },
          {
            p: "وإذا أردت معرفة صاحب رقم مجاني، فإن FCC تقول إنها لا تخصص الأرقام ولا تصل إلى قاعدة بياناتها. والبحث عن الرقم كاملاً في محرك بحث هو غالباً أسرع طريقة لمعرفة الشركة وراءه.",
          },
        ],
      },
      {
        id: "vanity",
        heading: "الأرقام المميزة وقواعد منع الاحتكار",
        blocks: [
          {
            p: "الرقم المميز (Vanity) يكتب كلمة أو اسماً على لوحة المفاتيح، مثل مثال FCC نفسه 1-800-FLOWERS. وتُخصص معظم الأرقام المجانية بمبدأ «الأسبقية لمن يطلب أولاً». وتحظر قواعد FCC على المنظمات المسؤولة حجز أرقام دون مشترك فعلي («التخزين»)، وتحظر على المشتركين الحصول على أرقام أكثر مما ينوون استخدامه («الاحتكار») ويشمل ذلك بيع الأرقام أو السمسرة فيها، باستثناء الأرقام المخصصة عبر المزايدة مثل مزاد 833 الذي أجرته FCC.",
          },
        ],
      },
      {
        id: "scams",
        heading: "هل يمكن أن تكون المكالمة من رقم مجاني احتيالاً؟",
        blocks: [
          {
            p: "نعم. المفتاح المجاني يجعل المكالمة تبدو صادرة من شركة كبيرة، ويمكن تزييف معرّف المتصل ليُظهر أي رقم، حتى رقم خدمة العملاء الحقيقي لبنكك. وتحذّر FCC من أن المحتالين كثيراً ما ينتحلون صفة شركات وجهات حكومية تثق بها.",
          },
          {
            ul: [
              "**لا تثق بمعرّف المتصل وحده.** إذا ادعت مكالمة أنها من بنكك أو جهة إصدار بطاقتك أو جهة حكومية، فأغلق الخط واتصل بالرقم المطبوع على البطاقة أو الكشف أو الموقع الرسمي.",
              "**لا تضغط أزراراً** «للتحدث إلى موظف» أو «للحذف من القائمة» في المكالمات الآلية غير المتوقعة.",
              "**أبلغ عن المكالمات غير المرغوبة** عبر [DoNotCall.gov](https://www.donotcall.gov) أو [ReportFraud.ftc.gov](https://reportfraud.ftc.gov).",
            ],
          },
          { p: "وتمييز أخير: الأرقام التي تبدأ بـ **900** ليست مجانية، بل أرقام مدفوعة يتحمل المتصل تكلفتها." },
        ],
      },
      {
        id: "abroad",
        heading: "الاتصال برقم مجاني من خارج أمريكا",
        blocks: [
          {
            p: "لأن صاحب الرقم هو من يدفع تكلفة المكالمات، فهو أيضاً من يحدد من أين يمكن أن تأتي. كثير من الأرقام الأمريكية المجانية يمكن الوصول إليها من كندا لا من دول أخرى، وما يمكن الوصول إليه قد يُحتسب عليك كمكالمة دولية. إذا كنت في الخارج فابحث عن رقم محلي عادي في موقع الشركة. ولصيغ الطلب راجع [كيف تتصل بأمريكا من الخارج](/guides/how-to-call-the-usa-from-abroad).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "هل 833 رقم مجاني؟",
        a: "نعم. 833 أحدث المفاتيح المجانية السبعة في أمريكا وكندا، وافتُتح في 3 يونيو 2017، ومكالماته تعمل تماماً مثل أرقام 800.",
      },
      {
        q: "هل أرقام 844 و855 مجانية؟",
        a: "نعم. افتُتح 855 عام 2010 و844 في 7 ديسمبر 2013، وكلاهما مجاني وغير مرتبط بولاية.",
      },
      {
        q: "هل 1-800 هو نفسه 1-888 بالخانات نفسها؟",
        a: "لا. تقول FCC إن المفاتيح المجانية غير قابلة للتبادل، فـ 1-800-555-0100 و1-888-555-0100 رقمان منفصلان قد يتبعان شركتين مختلفتين.",
      },
      {
        q: "هل أدفع للاتصال برقم مجاني من الجوال؟",
        a: "المكالمة نفسها مجانية، لكن FCC تشير إلى أن مستخدمي الجوال قد يُحاسبون على دقائق البث ما لم تتضمن باقتهم مكالمات غير محدودة.",
      },
      {
        q: "من أي ولاية رقم 800؟",
        a: "من لا ولاية. الأرقام المجانية غير مرتبطة بمكان، ويمكن الرد عليها من أي مكان في أمريكا أو كندا أو تحويلها إلى مكان آخر.",
      },
    ],
  },
};
