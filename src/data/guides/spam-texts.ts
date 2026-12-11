import type { Guide } from "./types";

export const spamTexts: Guide = {
  slug: "how-to-report-spam-texts",
  published: "2026-12-11",
  updated: "2026-12-11",
  readMins: 6,
  keywords: [
    "how to report spam texts",
    "forward spam text to 7726",
    "scam text messages",
    "text from unknown number area code",
    "how to stop spam texts",
  ],
  relatedCodes: ["876", "809", "800"],
  relatedGuides: [
    "calls-from-your-own-area-code",
    "area-codes-to-avoid",
    "how-to-identify-a-caller-by-area-code",
  ],
  sources: [
    {
      name: "FTC: How to recognize and report spam text messages",
      url: "https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages",
    },
    { name: "FTC: How to block unwanted calls", url: "https://consumer.ftc.gov/articles/how-block-unwanted-calls" },
    { name: "FCC: Caller ID spoofing", url: "https://www.fcc.gov/spoofing" },
  ],
  en: {
    title: "How to Report Spam Texts (and Spot a Scam Text From Any Area Code)",
    description:
      "Forward spam texts to 7726, report them in your messaging app and to the FTC. How to recognize scam texts, why the sender's area code isn't proof, and how to filter them.",
    summary:
      "Copy the spam text and forward it to 7726 (it spells SPAM), use the \"Report junk\" option in your messaging app, and report scams to the FTC at ReportFraud.ftc.gov. Don't click links or reply. The sender's area code tells you little, because scam texts can come from spoofed or newly issued numbers anywhere.",
    takeaways: [
      "Forwarding to 7726 helps your wireless provider spot and block similar messages, according to the FTC.",
      "Legitimate companies won't ask for your account details by text.",
      "Never click links in unexpected texts; some lead to fake sites built to steal passwords.",
      "Don't reply, even with STOP, to a text you think is a scam; it can confirm your number is active.",
      "A local or familiar area code is not a sign a text is safe.",
    ],
    sections: [
      {
        id: "report",
        heading: "How to report a spam text, step by step",
        blocks: [
          {
            p: "The FTC lists three ways to report, and you can do all of them:",
          },
          {
            ol: [
              "**Forward it to 7726 (SPAM).** Copy the message and forward it to 7726. The FTC says this helps your wireless provider spot and block similar messages in the future. Your carrier may reply asking for the number the text came from.",
              "**Report it in your messaging app.** Both iPhone and Android messaging apps have an option to report junk or spam, usually shown under the message from an unknown sender.",
              "**Report it to the FTC** at [ReportFraud.ftc.gov](https://reportfraud.ftc.gov), especially if you lost money or shared personal information.",
            ],
          },
          {
            p: "After reporting, delete the message. If you clicked a link or entered information, change the password for that account right away and contact the real company using a number or website you know is genuine.",
          },
        ],
      },
      {
        id: "recognize",
        heading: "How to recognize a scam text",
        blocks: [
          {
            p: "The FTC describes scam texts as fake messages meant to trick you into giving up personal information. Common versions:",
          },
          {
            ul: [
              "**A prize, gift card or coupon** you never entered to win.",
              "**A problem with an account:** suspicious activity, a payment that failed, or a purchase you didn't make.",
              "**A package delivery** that needs you to \"confirm\" details or pay a small fee.",
              "**Offers of help** with debt, student loans or low-interest credit cards.",
              "**A request for information** such as your bank or card number, income or Social Security number.",
            ],
          },
          {
            p: "The FTC's rule of thumb is simple: legitimate companies won't ask for information about your account by text. If you think a message might be real, contact the company using a phone number or website you already know, not the one in the text.",
          },
        ],
      },
      {
        id: "area-code",
        heading: "Does the area code tell you anything?",
        blocks: [
          {
            p: "Not much. A text can come from a number with your own area code, from an unfamiliar state, from a toll-free number, from an email address, or from a 5- or 6-digit short code. Scammers can spoof sender information the same way they spoof caller ID, and they can also use real numbers they've obtained online. The FCC's warning about caller ID applies here too: a familiar-looking number is not proof of who sent the message.",
          },
          {
            p: "One exception is worth knowing: if a text asks you to call back a number with a Caribbean area code such as [876](/876) or [809](/809), remember that those are international calls even though they look domestic. See [area codes to avoid](/guides/area-codes-to-avoid). You can look up any code on the [area code lookup](/).",
          },
        ],
      },
      {
        id: "dont",
        heading: "What not to do",
        blocks: [
          {
            ul: [
              "**Don't click links.** The FTC warns that some links lead to spoofed websites that look real, and some try to install malware on your phone.",
              "**Don't reply,** not even with STOP, to a text you believe is a scam. Replying shows the number belongs to a real person. (For texts from a business you actually signed up with, replying STOP is the normal way to opt out.)",
              "**Don't call a number given in the text.** Use the number on your card, bill or the company's official site.",
              "**Don't share one-time codes.** A code texted to you is meant only for you; anyone asking you to read it back is likely trying to get into your account.",
            ],
          },
        ],
      },
      {
        id: "filter",
        heading: "How to get fewer spam texts",
        blocks: [
          {
            ol: [
              "**Turn on your phone's filter.** The FTC notes that your phone may have an option to filter and block messages from unknown senders. On most phones it's in the Messages settings.",
              "**Check your wireless provider's tools.** Many carriers offer free tools that block or label spam calls and texts.",
              "**Consider a blocking app** that also filters texts, and check its reviews and privacy policy before installing.",
              "**Be careful where you post your number.** Contests, online forms and public profiles are common ways numbers end up on spam lists.",
            ],
          },
          {
            p: "Getting spam calls too? Read [why you get calls from your own area code](/guides/calls-from-your-own-area-code) for the FCC and FTC steps that reduce robocalls.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "What number do I forward spam texts to?",
        a: "Forward spam texts to 7726, which spells SPAM on the keypad. The FTC says this helps your wireless provider spot and block similar messages.",
      },
      {
        q: "Should I reply STOP to a spam text?",
        a: "Not if you think it's a scam; replying can confirm your number is active. Report it and delete it instead. Replying STOP is fine for texts from a real business you signed up with.",
      },
      {
        q: "How do I report a scam text to the government?",
        a: "Report it to the FTC at ReportFraud.ftc.gov. You can also forward it to 7726 so your carrier can block similar messages.",
      },
      {
        q: "Why do I get spam texts from numbers with my area code?",
        a: "Scammers can spoof sender numbers or use numbers from anywhere, and they often choose local-looking ones because people are more likely to trust them. The area code doesn't prove where the text came from.",
      },
      {
        q: "What should I do if I clicked a link in a scam text?",
        a: "Don't enter any more information. If you entered a password, change it right away, and contact your bank or the real company using a number you trust. Report the text at ReportFraud.ftc.gov.",
      },
    ],
  },
  ar: {
    title: "كيف تبلّغ عن الرسائل النصية المزعجة (وتكشف رسالة الاحتيال من أي مفتاح منطقة)",
    description:
      "أعد توجيه الرسائل المزعجة إلى 7726 وأبلغ عنها في تطبيق الرسائل وإلى FTC. كيف تعرف رسالة الاحتيال، ولماذا لا يثبت مفتاح منطقة المرسل شيئاً، وكيف تفلترها.",
    summary:
      "انسخ الرسالة المزعجة وأعد توجيهها إلى 7726 (تكتب SPAM على لوحة المفاتيح)، واستخدم خيار «الإبلاغ عن رسالة غير مرغوبة» في تطبيق الرسائل، وأبلغ عن الاحتيال لدى FTC عبر ReportFraud.ftc.gov. لا تضغط الروابط ولا ترد. ومفتاح منطقة المرسل لا يخبرك بالكثير، لأن رسائل الاحتيال قد تأتي من أرقام مزيفة أو أرقام جديدة من أي مكان.",
    takeaways: [
      "إعادة التوجيه إلى 7726 تساعد شركة الجوال على رصد الرسائل المشابهة وحظرها، بحسب FTC.",
      "الشركات الشرعية لا تطلب تفاصيل حسابك عبر رسالة نصية.",
      "لا تضغط أبداً روابط الرسائل غير المتوقعة؛ فبعضها يقود إلى مواقع مزيفة لسرقة كلمات المرور.",
      "لا ترد، ولو بكلمة STOP، على رسالة تظنها احتيالاً؛ فقد يؤكد ذلك أن رقمك نشط.",
      "مفتاح المنطقة المحلي أو المألوف ليس علامة على أن الرسالة آمنة.",
    ],
    sections: [
      {
        id: "report",
        heading: "كيف تبلّغ عن رسالة مزعجة خطوة بخطوة",
        blocks: [
          { p: "تذكر FTC ثلاث طرق للإبلاغ، ويمكنك استخدامها كلها:" },
          {
            ol: [
              "**أعد توجيهها إلى 7726 (SPAM).** انسخ الرسالة وأعد توجيهها إلى 7726. تقول FTC إن ذلك يساعد شركة الجوال على رصد الرسائل المشابهة وحظرها مستقبلاً، وقد ترد شركتك بطلب الرقم الذي جاءت منه الرسالة.",
              "**أبلغ عنها في تطبيق الرسائل.** في تطبيقات الرسائل على آيفون وأندرويد خيار للإبلاغ عن الرسائل غير المرغوبة، يظهر عادةً أسفل رسالة المرسل المجهول.",
              "**أبلغ عنها لدى FTC** عبر [ReportFraud.ftc.gov](https://reportfraud.ftc.gov)، خصوصاً إذا خسرت مالاً أو شاركت معلومات شخصية.",
            ],
          },
          {
            p: "بعد الإبلاغ احذف الرسالة. وإذا ضغطت رابطاً أو أدخلت معلومات، فغيّر كلمة مرور ذلك الحساب فوراً وتواصل مع الشركة الحقيقية عبر رقم أو موقع تعرف أنه أصلي.",
          },
        ],
      },
      {
        id: "recognize",
        heading: "كيف تتعرف على رسالة الاحتيال",
        blocks: [
          { p: "تصف FTC رسائل الاحتيال بأنها رسائل مزيفة تهدف لخداعك كي تكشف معلوماتك الشخصية. ومن صورها الشائعة:" },
          {
            ul: [
              "**جائزة أو بطاقة هدايا أو قسيمة** في مسابقة لم تشارك فيها.",
              "**مشكلة في حساب:** نشاط مشبوه، أو دفعة فشلت، أو عملية شراء لم تقم بها.",
              "**شحنة** تتطلب منك «تأكيد» بيانات أو دفع رسوم صغيرة.",
              "**عروض مساعدة** في الديون أو القروض الدراسية أو بطاقات ائتمان بفائدة منخفضة.",
              "**طلب معلومات** مثل رقم الحساب البنكي أو البطاقة أو الدخل أو رقم الضمان الاجتماعي.",
            ],
          },
          {
            p: "قاعدة FTC بسيطة: الشركات الشرعية لا تطلب معلومات عن حسابك عبر الرسائل النصية. وإذا ظننت أن الرسالة قد تكون حقيقية فتواصل مع الشركة عبر رقم أو موقع تعرفه مسبقاً، لا الموجود في الرسالة.",
          },
        ],
      },
      {
        id: "area-code",
        heading: "هل يخبرك مفتاح المنطقة بشيء؟",
        blocks: [
          {
            p: "ليس كثيراً. قد تأتي الرسالة من رقم بمفتاح منطقتك نفسه، أو من ولاية غريبة، أو من رقم مجاني، أو من بريد إلكتروني، أو من رقم قصير من 5 أو 6 خانات. ويستطيع المحتالون تزييف بيانات المرسل كما يزيّفون معرّف المتصل، ويمكنهم أيضاً استخدام أرقام حقيقية حصلوا عليها عبر الإنترنت. وتحذير FCC بشأن معرّف المتصل ينطبق هنا: الرقم المألوف ليس دليلاً على هوية المرسل.",
          },
          {
            p: "استثناء يستحق المعرفة: إذا طلبت منك رسالة الاتصال برقم بمفتاح كاريبي مثل [876](/876) أو [809](/809)، فتذكّر أنها مكالمات دولية رغم أنها تبدو محلية. راجع [المفاتيح التي يجب الحذر منها](/guides/area-codes-to-avoid)، ويمكنك البحث عن أي مفتاح عبر [أداة البحث](/).",
          },
        ],
      },
      {
        id: "dont",
        heading: "ما الذي يجب ألا تفعله",
        blocks: [
          {
            ul: [
              "**لا تضغط الروابط.** تحذّر FTC من أن بعض الروابط تقود إلى مواقع مزيفة تبدو حقيقية، وبعضها يحاول تثبيت برمجيات خبيثة على هاتفك.",
              "**لا ترد،** ولا حتى بـ STOP، على رسالة تظنها احتيالاً؛ فالرد يُظهر أن الرقم لشخص حقيقي. (أما الرسائل من شركة اشتركت فيها فعلاً فالرد بـ STOP هو الطريقة المعتادة لإلغاء الاشتراك.)",
              "**لا تتصل برقم مذكور في الرسالة.** استخدم الرقم الموجود على بطاقتك أو فاتورتك أو الموقع الرسمي للشركة.",
              "**لا تشارك رموز التحقق.** الرمز المرسل إليك مخصص لك وحدك، ومن يطلب منك قراءته غالباً يحاول الدخول إلى حسابك.",
            ],
          },
        ],
      },
      {
        id: "filter",
        heading: "كيف تقلّل الرسائل المزعجة",
        blocks: [
          {
            ol: [
              "**فعّل فلتر هاتفك.** تشير FTC إلى أن هاتفك قد يحتوي على خيار لفلترة وحظر رسائل المرسلين المجهولين، ويكون غالباً في إعدادات الرسائل.",
              "**راجع أدوات شركة الجوال.** كثير من الشركات تقدم أدوات مجانية لحظر المكالمات والرسائل المزعجة أو تصنيفها.",
              "**فكّر في تطبيق حظر** يفلتر الرسائل أيضاً، وراجع تقييماته وسياسة خصوصيته قبل تثبيته.",
              "**احذر أين تنشر رقمك.** المسابقات والنماذج الإلكترونية والملفات العامة من الطرق الشائعة لوصول الأرقام إلى قوائم الرسائل المزعجة.",
            ],
          },
          {
            p: "هل تصلك مكالمات مزعجة أيضاً؟ اقرأ [لماذا تصلك مكالمات من مفتاح منطقتك نفسه](/guides/calls-from-your-own-area-code) لخطوات FCC وFTC التي تقلل المكالمات الآلية.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "إلى أي رقم أعيد توجيه الرسائل المزعجة؟",
        a: "أعد توجيهها إلى 7726، وهي تكتب SPAM على لوحة المفاتيح. تقول FTC إن ذلك يساعد شركة الجوال على رصد الرسائل المشابهة وحظرها.",
      },
      {
        q: "هل أرد بكلمة STOP على رسالة مزعجة؟",
        a: "لا إن كنت تظنها احتيالاً، فالرد قد يؤكد أن رقمك نشط؛ أبلغ عنها واحذفها. أما الرد بـ STOP على رسائل شركة حقيقية اشتركت فيها فلا بأس به.",
      },
      {
        q: "كيف أبلّغ الحكومة عن رسالة احتيال؟",
        a: "أبلغ FTC عبر ReportFraud.ftc.gov، ويمكنك أيضاً إعادة توجيهها إلى 7726 لتحظر شركتك الرسائل المشابهة.",
      },
      {
        q: "لماذا تصلني رسائل مزعجة من أرقام بمفتاح منطقتي؟",
        a: "يستطيع المحتالون تزييف أرقام المرسل أو استخدام أرقام من أي مكان، وكثيراً ما يختارون أرقاماً تبدو محلية لأن الناس يثقون بها أكثر. ومفتاح المنطقة لا يثبت مصدر الرسالة.",
      },
      {
        q: "ماذا أفعل إذا ضغطت رابطاً في رسالة احتيال؟",
        a: "لا تُدخل أي معلومات أخرى. وإن أدخلت كلمة مرور فغيّرها فوراً، وتواصل مع بنكك أو الشركة الحقيقية عبر رقم تثق به، وأبلغ عن الرسالة عبر ReportFraud.ftc.gov.",
      },
    ],
  },
};
