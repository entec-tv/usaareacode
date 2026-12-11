import type { Guide } from "./types";

export const identifyCaller: Guide = {
  slug: "how-to-identify-a-caller-by-area-code",
  published: "2026-12-11",
  updated: "2026-12-11",
  readMins: 8,
  keywords: [
    "who called me from this area code",
    "what area code is this",
    "find where a phone number is from",
    "area code lookup",
    "unknown caller area code",
  ],
  relatedCodes: ["212", "310", "305", "876", "809", "800"],
  relatedGuides: [
    "area-codes-to-avoid",
    "calls-from-your-own-area-code",
    "toll-free-area-codes",
  ],
  sources: [
    {
      name: "FCC: Porting: Keeping your phone number when you change providers",
      url: "https://www.fcc.gov/consumers/guides/porting-keeping-your-phone-number-when-you-change-providers",
    },
    { name: "FCC: Caller ID spoofing", url: "https://www.fcc.gov/spoofing" },
    { name: "FCC: One Ring phone scam", url: "https://www.fcc.gov/consumers/guides/one-ring-phone-scam" },
    { name: "FTC: How to block unwanted calls", url: "https://consumer.ftc.gov/articles/how-block-unwanted-calls" },
    { name: "NANPA: North American Numbering Plan Administrator", url: "https://www.nanpa.com" },
  ],
  en: {
    title: "How to Find Out Who Called You From an Area Code",
    description:
      "What an area code can and can't tell you about an unknown caller, how to check it safely, and the warning signs of spoofed and international numbers.",
    summary:
      "An area code tells you where a number was originally assigned, not where the caller is right now. Look the code up to see the state, city and time zone, check whether it is a US number at all, and never call back an unfamiliar number just to find out who it was.",
    takeaways: [
      "The first three digits of a 10-digit number are the area code. They point to the region where the number was first issued.",
      "People keep their numbers when they move or switch carriers, so the area code is a hint about origin, not a location.",
      "Caller ID can be faked (\"spoofed\"), so even a familiar-looking area code proves nothing on its own.",
      "Some +1 area codes belong to Caribbean countries, not the US. Calling them back is an international call.",
      "If you don't recognize a number, let it go to voicemail. A real caller will usually leave a message.",
    ],
    sections: [
      {
        id: "read-the-number",
        heading: "Step 1: Read the number correctly",
        blocks: [
          {
            p: "Every phone number in the United States, Canada and much of the Caribbean follows the same North American Numbering Plan (NANP) format: **+1 (NPA) NXX-XXXX**. The +1 is the shared country code, the three-digit NPA is the area code, the next three digits (NXX) are the exchange or prefix, and the last four are the line number.",
          },
          {
            p: "So for a missed call from +1 305-555-0142, the area code is **305**. If your phone shows only ten digits, the first three are the area code. If it shows eleven digits starting with 1, skip the 1.",
          },
          {
            note: "If the number does not start with +1 (for example +44 or +234), it is an international number from outside the NANP, and the digits after the country code follow that country's own rules.",
          },
        ],
      },
      {
        id: "look-it-up",
        heading: "Step 2: Look up the area code",
        blocks: [
          {
            p: "Type the three digits into the [area code lookup](/) or open the code's page directly, for example [/305](/305) or [/212](/212). Each page shows the state or country, the main cities, the time zone, any overlay codes that share the same region, and when NANPA put the code into service.",
          },
          {
            p: "That one check answers the most useful questions quickly:",
          },
          {
            ul: [
              "**Is it a US number at all?** Codes such as [876](/876) (Jamaica) and [809](/809) (Dominican Republic) use +1 but are international.",
              "**Is it toll-free?** 800, 888, 877, 866, 855, 844 and 833 are not tied to any place. See the [toll-free codes guide](/guides/toll-free-area-codes).",
              "**What time is it there?** A call at 7 AM your time may be 4 AM for the caller, which is a hint that it was automated. The [time converter](/converter) shows the difference.",
              "**Is it a new code?** Recently opened overlay codes can look unfamiliar even when they are local. The [new area codes list](/new-area-codes) shows what opened in the last decade.",
            ],
          },
        ],
      },
      {
        id: "what-it-cant-tell-you",
        heading: "What an area code can't tell you",
        blocks: [
          {
            p: "An area code is a starting point, not an answer. There are three big reasons it can mislead you:",
          },
          {
            ol: [
              "**Number portability.** FCC rules let customers keep their phone number when they change carriers within the same area, and mobile numbers in particular travel with their owners. Someone with a [212](/212) number may have lived in Texas for years.",
              "**Internet calling (VoIP).** Many online calling services let users pick a number from almost any area code, regardless of where they actually are.",
              "**Spoofing.** The FCC defines spoofing as deliberately falsifying the information sent to your caller ID to disguise who is calling. Scammers often choose a number that looks local or official so you are more likely to answer.",
            ],
          },
          {
            p: "That is also why no free tool can honestly give you a caller's live location from an area code. Pages that promise to \"track\" a number by area code are showing the region where the number was assigned, at best.",
          },
        ],
      },
      {
        id: "find-the-person",
        heading: "Step 3: Find out who it actually was",
        blocks: [
          {
            p: "Once you know where the number is from, these steps, roughly in this order, are the safest ways to learn who called:",
          },
          {
            ol: [
              "**Check voicemail and texts first.** Legitimate callers (doctors, delivery drivers, schools, employers) usually leave a message.",
              "**Search the full number in a web search engine,** in quotes. Businesses publish their numbers, and other people often report numbers that call repeatedly.",
              "**Look at your phone's caller ID label.** Many carriers and phones label likely spam calls automatically. The FTC suggests checking your carrier's website for free call-labeling and blocking tools.",
              "**If it claims to be a company or agency, call the official number,** taken from your bill, card or the organization's website. Never use a number the caller gave you.",
              "**Be careful with paid \"reverse phone lookup\" sites.** Their results are compiled from public and commercial records and can be out of date, and some advertise far more than they deliver.",
            ],
          },
        ],
      },
      {
        id: "dont-call-back",
        heading: "Why you shouldn't just call back",
        blocks: [
          {
            p: "The FCC warns about \"one ring\" calls: the phone rings once and stops, and the goal is to get you to call back. The number may look like a US area code but actually be international, so calling back can bring connection fees and high per-minute charges. The FCC's own examples include 232 (Sierra Leone) and [809](/809) (Dominican Republic).",
          },
          {
            p: "The FTC's advice for any unrecognized number is the same: don't answer, don't call back, and don't press any button a recording asks you to press, because that can lead to more calls. Our guide to [area codes to avoid](/guides/area-codes-to-avoid) lists every +1 code that is actually international.",
          },
        ],
      },
      {
        id: "warning-signs",
        heading: "Warning signs the call wasn't what it seemed",
        blocks: [
          {
            ul: [
              "The number shares your area code and first three digits of your own number (\"neighbor spoofing\"). See [why you get calls from your own area code](/guides/calls-from-your-own-area-code).",
              "A single ring, then nothing, especially late at night.",
              "A voicemail that urges you to call an unfamiliar number about a delivery, a prize, a sick relative or a legal problem.",
              "The caller asks for a one-time code, a password, a Social Security number or payment by gift card or wire transfer.",
              "The area code belongs to a place you have no connection to and the caller won't say who they are.",
            ],
          },
        ],
      },
      {
        id: "report",
        heading: "What to do if the call was a scam",
        blocks: [
          {
            p: "If you didn't lose money, the FTC asks you to report unwanted calls at [DoNotCall.gov](https://www.donotcall.gov). If you lost money or have details about the caller, report it at [ReportFraud.ftc.gov](https://reportfraud.ftc.gov). Include the number that called, the date and time, and any number you were told to call back. You can also file a complaint with the FCC at [consumercomplaints.fcc.gov](https://consumercomplaints.fcc.gov).",
          },
          {
            p: "If a call-back added charges to your bill, the FCC recommends contacting your phone company first. If that doesn't resolve it, you can file a free complaint with the FCC.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Can I find someone's exact location from their area code?",
        a: "No. An area code only shows the region where the number was originally assigned. People keep their numbers when they move or change carriers, and internet calling services can issue numbers from almost any area code.",
      },
      {
        q: "How do I know if an area code is in the United States?",
        a: "Look it up. US and Canadian codes show a state or province. Codes for countries such as Jamaica (876), the Dominican Republic (809, 829, 849) or the Bahamas (242) use +1 but are international, and calling them is billed as an international call.",
      },
      {
        q: "Is it safe to call back a missed call from an unknown area code?",
        a: "The FCC and FTC both advise against it. If the call was important, the caller will usually leave a voicemail. Calling back can confirm your number is active, and some international +1 codes carry high per-minute charges.",
      },
      {
        q: "Why does a call show a local area code when it's a telemarketer?",
        a: "Caller ID can be spoofed. Scammers often show a number with your own area code so the call looks local. A familiar area code is not proof of who is calling.",
      },
      {
        q: "Are free reverse phone lookup sites accurate?",
        a: "Results vary. They compile public and commercial records that can be outdated, and they cannot see through spoofed numbers. A web search of the full number and your carrier's caller ID labels are often just as useful.",
      },
    ],
  },
  ar: {
    title: "كيف تعرف مَن اتصل بك من خلال مفتاح المنطقة (Area Code)",
    description:
      "ما الذي يكشفه مفتاح المنطقة عن المتصل المجهول وما لا يكشفه، وكيف تتحقق منه بأمان، وعلامات الأرقام المزيفة والدولية.",
    summary:
      "مفتاح المنطقة يخبرك بالمكان الذي صدر فيه الرقم أصلاً، لا بمكان المتصل الآن. ابحث عن المفتاح لتعرف الولاية والمدينة والتوقيت، وتأكد هل هو رقم أمريكي أصلاً، ولا تعاود الاتصال برقم مجهول لمجرد أن تعرف صاحبه.",
    takeaways: [
      "أول ثلاثة أرقام في الرقم المكوّن من 10 خانات هي مفتاح المنطقة، وتدل على المنطقة التي صدر فيها الرقم أول مرة.",
      "يحتفظ الناس بأرقامهم عند الانتقال أو تغيير شركة الاتصالات، لذا فالمفتاح مؤشر على الأصل لا على الموقع.",
      "يمكن تزييف معرّف المتصل (Spoofing)، فحتى المفتاح المألوف لا يثبت شيئاً وحده.",
      "بعض مفاتيح +1 تتبع دولاً في الكاريبي لا الولايات المتحدة، ومعاودة الاتصال بها مكالمة دولية.",
      "إذا لم تعرف الرقم فاتركه يذهب إلى البريد الصوتي؛ المتصل الحقيقي يترك رسالة عادةً.",
    ],
    sections: [
      {
        id: "read-the-number",
        heading: "الخطوة 1: اقرأ الرقم بشكل صحيح",
        blocks: [
          {
            p: "تتبع كل أرقام الهاتف في الولايات المتحدة وكندا وجزء كبير من الكاريبي الصيغة نفسها في خطة ترقيم أمريكا الشمالية (NANP): **+1 (NPA) NXX-XXXX**. الرمز +1 هو رمز الدولة المشترك، والخانات الثلاث NPA هي مفتاح المنطقة، والثلاث التالية (NXX) هي البادئة أو المقسم، والأربع الأخيرة رقم الخط.",
          },
          {
            p: "فإذا وصلتك مكالمة فائتة من +1 305-555-0142 فمفتاح المنطقة هو **305**. وإذا ظهر الرقم بعشر خانات فأول ثلاث هي المفتاح، وإذا ظهر بإحدى عشرة خانة تبدأ بـ 1 فتجاهل الـ 1.",
          },
          {
            note: "إذا لم يبدأ الرقم بـ +1 (مثل +44 أو +234) فهو رقم دولي من خارج خطة أمريكا الشمالية، وتتبع خاناته بعد رمز الدولة قواعد تلك الدولة.",
          },
        ],
      },
      {
        id: "look-it-up",
        heading: "الخطوة 2: ابحث عن مفتاح المنطقة",
        blocks: [
          {
            p: "اكتب الخانات الثلاث في [أداة البحث عن مفاتيح المناطق](/) أو افتح صفحة المفتاح مباشرة مثل [/305](/305) أو [/212](/212). تعرض كل صفحة الولاية أو الدولة، والمدن الرئيسية، والمنطقة الزمنية، والمفاتيح المتداخلة في المنطقة نفسها، وتاريخ تشغيل NANPA للمفتاح.",
          },
          { p: "هذا الفحص الواحد يجيب بسرعة عن أهم الأسئلة:" },
          {
            ul: [
              "**هل هو رقم أمريكي أصلاً؟** مفاتيح مثل [876](/876) (جامايكا) و[809](/809) (جمهورية الدومينيكان) تستخدم +1 لكنها دولية.",
              "**هل هو رقم مجاني؟** المفاتيح 800 و888 و877 و866 و855 و844 و833 غير مرتبطة بمكان. راجع [دليل الأرقام المجانية](/guides/toll-free-area-codes).",
              "**كم الساعة هناك؟** مكالمة في السابعة صباحاً بتوقيتك قد تكون الرابعة فجراً عند المتصل، وهذا مؤشر على أنها آلية. يعرض [محول التوقيت](/converter) الفرق.",
              "**هل هو مفتاح جديد؟** مفاتيح التداخل الحديثة قد تبدو غريبة رغم أنها محلية. تعرض [قائمة المفاتيح الجديدة](/new-area-codes) ما افتُتح في العقد الأخير.",
            ],
          },
        ],
      },
      {
        id: "what-it-cant-tell-you",
        heading: "ما الذي لا يستطيع مفتاح المنطقة إخبارك به",
        blocks: [
          { p: "مفتاح المنطقة نقطة بداية لا إجابة نهائية، وهناك ثلاثة أسباب رئيسية قد تجعله مضللاً:" },
          {
            ol: [
              "**نقل الأرقام (Number Portability).** تسمح قواعد لجنة الاتصالات الفيدرالية FCC للعملاء بالاحتفاظ بأرقامهم عند تغيير الشركة داخل المنطقة نفسها، وأرقام الجوال خصوصاً تنتقل مع أصحابها. قد يكون صاحب رقم [212](/212) مقيماً في تكساس منذ سنوات.",
              "**الاتصال عبر الإنترنت (VoIP).** كثير من خدمات الاتصال عبر الإنترنت تتيح للمستخدم اختيار رقم من أي مفتاح تقريباً بغض النظر عن مكانه الفعلي.",
              "**التزييف (Spoofing).** تعرّف FCC التزييف بأنه تزوير متعمد للمعلومات المرسلة إلى معرّف المتصل لإخفاء هوية المتصل، وكثيراً ما يختار المحتالون رقماً يبدو محلياً أو رسمياً لتزيد احتمالية الرد.",
            ],
          },
          {
            p: "ولهذا لا توجد أداة مجانية صادقة تعطيك موقع المتصل الحي من مفتاح المنطقة. الصفحات التي تَعِد بـ«تتبع» رقم من مفتاحه تعرض في أحسن الأحوال المنطقة التي صدر فيها الرقم.",
          },
        ],
      },
      {
        id: "find-the-person",
        heading: "الخطوة 3: اعرف مَن اتصل فعلاً",
        blocks: [
          { p: "بعد أن تعرف مصدر الرقم، هذه أكثر الطرق أماناً لمعرفة المتصل، بهذا الترتيب تقريباً:" },
          {
            ol: [
              "**راجع البريد الصوتي والرسائل أولاً.** المتصلون الحقيقيون (الأطباء، شركات التوصيل، المدارس، جهات العمل) يتركون رسالة عادةً.",
              "**ابحث عن الرقم كاملاً في محرك بحث** بين علامتي تنصيص؛ الشركات تنشر أرقامها، والناس كثيراً ما يبلّغون عن الأرقام المزعجة المتكررة.",
              "**انظر إلى تصنيف معرّف المتصل في هاتفك.** كثير من الشركات والهواتف تصنّف المكالمات المزعجة تلقائياً، وتنصح لجنة التجارة الفيدرالية FTC بمراجعة موقع شركتك لأدوات الحظر والتصنيف المجانية.",
              "**إذا ادعى المتصل أنه شركة أو جهة حكومية فاتصل بالرقم الرسمي** من فاتورتك أو بطاقتك أو موقع الجهة، ولا تستخدم رقماً أعطاك إياه المتصل.",
              "**احذر مواقع «البحث العكسي» المدفوعة.** نتائجها مجمّعة من سجلات عامة وتجارية قد تكون قديمة، وبعضها يَعِد بأكثر مما يقدّم.",
            ],
          },
        ],
      },
      {
        id: "dont-call-back",
        heading: "لماذا لا يجب أن تعاود الاتصال مباشرة",
        blocks: [
          {
            p: "تحذّر FCC من مكالمات «الرنة الواحدة»: يرن الهاتف مرة ثم يتوقف، والهدف أن تعاود الاتصال. قد يبدو الرقم بمفتاح أمريكي لكنه دولي فعلياً، فتتحمل رسوم اتصال وتعرفة دقيقة مرتفعة. ومن أمثلة FCC نفسها المفتاحان 232 (سيراليون) و[809](/809) (جمهورية الدومينيكان).",
          },
          {
            p: "ونصيحة FTC لأي رقم مجهول واحدة: لا ترد، ولا تعاود الاتصال، ولا تضغط أي زر يطلبه التسجيل الآلي لأن ذلك قد يجلب مزيداً من المكالمات. يسرد دليلنا عن [مفاتيح المناطق التي يجب الحذر منها](/guides/area-codes-to-avoid) كل مفاتيح +1 الدولية فعلياً.",
          },
        ],
      },
      {
        id: "warning-signs",
        heading: "علامات تدل على أن المكالمة ليست كما تبدو",
        blocks: [
          {
            ul: [
              "الرقم يشارك مفتاح منطقتك وأول ثلاث خانات من رقمك («تزييف الجار»). راجع [لماذا تصلك مكالمات من مفتاح منطقتك نفسه](/guides/calls-from-your-own-area-code).",
              "رنة واحدة ثم لا شيء، خصوصاً في وقت متأخر من الليل.",
              "بريد صوتي يحثّك على الاتصال برقم غريب بشأن شحنة أو جائزة أو قريب مريض أو مشكلة قانونية.",
              "المتصل يطلب رمز تحقق لمرة واحدة أو كلمة مرور أو رقم الضمان الاجتماعي أو الدفع ببطاقات هدايا أو حوالة.",
              "المفتاح يتبع مكاناً لا صلة لك به والمتصل يرفض أن يعرّف بنفسه.",
            ],
          },
        ],
      },
      {
        id: "report",
        heading: "ماذا تفعل إذا كانت المكالمة احتيالاً",
        blocks: [
          {
            p: "إذا لم تخسر مالاً فإن FTC تطلب الإبلاغ عن المكالمات غير المرغوبة عبر [DoNotCall.gov](https://www.donotcall.gov)، وإذا خسرت مالاً أو لديك معلومات عن المتصل فأبلغ عبر [ReportFraud.ftc.gov](https://reportfraud.ftc.gov). اذكر الرقم المتصل والتاريخ والوقت وأي رقم طُلب منك الاتصال به. ويمكنك أيضاً تقديم شكوى لدى FCC عبر [consumercomplaints.fcc.gov](https://consumercomplaints.fcc.gov).",
          },
          {
            p: "إذا أضافت معاودة الاتصال رسوماً إلى فاتورتك، توصي FCC بالتواصل مع شركة الهاتف أولاً، فإن لم تُحل المشكلة يمكنك تقديم شكوى مجانية إلى FCC.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "هل يمكنني معرفة الموقع الدقيق لشخص من مفتاح منطقته؟",
        a: "لا. مفتاح المنطقة يوضح فقط المنطقة التي صدر فيها الرقم أصلاً. يحتفظ الناس بأرقامهم عند الانتقال أو تغيير الشركة، وخدمات الاتصال عبر الإنترنت تمنح أرقاماً من أي مفتاح تقريباً.",
      },
      {
        q: "كيف أعرف أن مفتاح المنطقة داخل الولايات المتحدة؟",
        a: "ابحث عنه. المفاتيح الأمريكية والكندية تظهر بولاية أو مقاطعة، أما مفاتيح دول مثل جامايكا (876) والدومينيكان (809 و829 و849) والباهاما (242) فتستخدم +1 لكنها دولية وتُحتسب مكالماتها دولياً.",
      },
      {
        q: "هل من الآمن معاودة الاتصال بمكالمة فائتة من مفتاح مجهول؟",
        a: "تنصح FCC وFTC بعدم ذلك. إذا كانت المكالمة مهمة فسيترك المتصل بريداً صوتياً عادةً. معاودة الاتصال قد تؤكد أن رقمك نشط، وبعض مفاتيح +1 الدولية تُحتسب بتعرفة دقيقة مرتفعة.",
      },
      {
        q: "لماذا تظهر مكالمة تسويقية بمفتاح منطقة محلي؟",
        a: "لأن معرّف المتصل يمكن تزييفه. كثيراً ما يُظهر المحتالون رقماً بمفتاح منطقتك لتبدو المكالمة محلية، والمفتاح المألوف ليس دليلاً على هوية المتصل.",
      },
      {
        q: "هل مواقع البحث العكسي المجانية دقيقة؟",
        a: "تتفاوت. فهي تجمع سجلات عامة وتجارية قد تكون قديمة، ولا تستطيع كشف الأرقام المزيفة. البحث عن الرقم كاملاً في محرك بحث وتصنيفات معرّف المتصل لدى شركتك مفيدة بالقدر نفسه غالباً.",
      },
    ],
  },
};
