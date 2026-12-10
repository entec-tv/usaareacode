export interface Post {
  slug: string;
  title: string;
  titleAr?: string;
  category: string;
  excerpt: string;
  excerptAr?: string;
  date: string;
  readMins: number;
  author: string;
  tags: string[];
  relatedCodes: string[];
  relatedStates?: string[];
  body: string[];
  bodyAr?: string[];
}

export const CATEGORIES = ["Compliance", "Fraud", "Numbering", "Operations", "Data"];

export const POSTS: Post[] = [
  {
    slug: "florida-miami-tcpa-curfew-guide",
    title: "Florida Area Codes (305, 786, 407) & The Strict 8 PM Calling Curfew",
    titleAr: "مفاتيح فلوريدا وميامي (305، 786، 407) وقيد الاتصال المسائي 8 مساءً",
    category: "Compliance",
    excerpt:
      "Florida Telephone Solicitation Act (FTSA) cuts off outbound telemarketing at 8:00 PM local time — one hour earlier than Federal TCPA — and splits across Eastern and Central time.",
    excerptAr:
      "يفرض قانون فلوريدا (FTSA) حظر الاتصال التسويقي في 8:00 مساءً محلياً — قبل الحد الفيدرالي بساعة — مع انقسام الولاية بين التوقيت الشرقي والوسط.",
    date: "2026-11-22",
    readMins: 6,
    author: "ENTEC Research Team",
    tags: ["Compliance", "Florida", "TCPA"],
    relatedCodes: ["305", "786", "407", "813", "954", "904", "850"],
    relatedStates: ["florida"],
    body: [
      "Florida is one of the highest-volume outbound telecom states in the United States, anchored by Miami-Dade (305, 786, 645), Orlando (407, 689, 321), Tampa Bay (813, 656), Broward/Fort Lauderdale (954, 754), and Jacksonville (904, 324).",
      "Unlike the Federal TCPA baseline of 8:00 AM to 9:00 PM recipient local time, Florida's Telephone Solicitation Act (FTSA, Fla. Stat. § 501.059) imposes a stricter 8:00 AM to 8:00 PM local cutoff. Dialers calibrated only for federal 9:00 PM limits violate state rules for an entire hour every evening.",
      "Florida also spans two distinct timezones. Most of the peninsula runs on Eastern Time (ET), but Pensacola and the western Panhandle inside area code 850 (overlaid with 448) operate on Central Time (CT), placing callers one hour behind Miami.",
      "Outbound operations reaching Florida leads should bind CRM routing directly to both NPA-level curfew overrides (stopping at 8:00 PM local) and timezone checks across Eastern vs. Central rate centers.",
    ],
    bodyAr: [
      "تُعد فلوريدا من أكثر الولايات نشاطاً في الاتصالات التجارية بالولايات المتحدة، بدءاً من ميامي (305، 786، 645) وأورلاندو (407، 689، 321) وتامبا (813، 656) وجاكسونفيل (904، 324).",
      "على عكس الحد الفيدرالي العام TCPA الممتد حتى 9:00 مساءً، يفرض قانون فلوريدا للاتصالات التسويقية (FTSA) التوقف عند الساعة 8:00 مساءً بالتوقيت المحلي للمتلقي — أي أبكر بساعة كاملة.",
      "إضافة إلى ذلك، تمتد فلوريدا على منطقتين زمنيتين: يعمل معظم شبه الجزيرة بالتوقيت الشرقي (ET)، بينما يعمل غرب بنساكولا ضمن المفتاح 850 (المتداخل مع 448) بالتوقيت الوسطي (CT) بفارق ساعة كاملة.",
      "لضمان الامتثال، يجب ربط حملات الاتصال بفلوريدا بفحص مزدوج يشمل قيد الولاية (8 ص – 8 م) وتوقيت مركز التوجيه الفعلي بدلاً من الاكتفاء بقاعدة الساعة 9 مساءً العامة.",
    ],
  },
  {
    slug: "texas-area-codes-directory-guide",
    title: "Texas Area Codes Explained: Dallas, Houston, Austin & El Paso's Time Split",
    titleAr: "دليل مفاتيح ولاية تكساس: دالاس وهيوستن وأوستن وانقسام توقيت إل باسو",
    category: "Numbering",
    excerpt:
      "Texas holds nearly 30 active area codes across Dallas-Fort Worth, Houston, Austin, and San Antonio — plus El Paso (915) running on Mountain Time rather than Central Time.",
    excerptAr:
      "تضم تكساس قرابة 30 مفتاح منطقة نشطاً بين دالاس وهيوستن وأوستن، بينما يعمل مفتاح إل باسو (915) بالتوقيت الجبلي بدلاً من الوسطي.",
    date: "2026-11-08",
    readMins: 7,
    author: "ENTEC Research Team",
    tags: ["Numbering", "Texas", "Overlays"],
    relatedCodes: ["214", "469", "972", "713", "281", "832", "512", "210", "915"],
    relatedStates: ["texas"],
    body: [
      "Rapid business and population expansion across Texas has turned every major metropolitan corridor into a multi-code overlay complex. Dallas uses 214, 469, 972, and 945, while Fort Worth relies on 817 and 682.",
      "Greater Houston spans four overlaid area codes — 713, 281, 832, and 346 — sharing overlapping rate centers across Harris and neighboring counties, making 10-digit dialing mandatory.",
      "Meanwhile, Austin (512, 737) and San Antonio (210, 726) anchor Central Texas growth corridors with mandatory overlay dialing rules.",
      "A common scheduling trap in Texas is assuming the entire state uses Central Time (CT). Far-west El Paso and Hudspeth counties under area code 915 observe Mountain Time (MT), placing them one hour behind Houston and Dallas.",
    ],
    bodyAr: [
      "أدى النمو السكاني والتجاري المتسارع في تكساس إلى اعتماد شبكات تداخل متعددة الأكواد في كل مدينة رئيسية؛ إذ تستخدم دالاس الأكواد 214 و469 و972 و945، بينما تعتمد فورت وورث على 817 و682.",
      "أما منطقة هيوستن الكبرى فتغطيها 4 مفاتيح متداخلة (713، 281، 832، 346) ضمن النطاق الجغرافي نفسه مع إلزام الاتصال بـ 10 أرقام، بينما تخدم أكواد 512 و737 مدينة أوستن، و210 و726 مدينة سان أنطونيو.",
      "من أبرز أخطاء الجدولة افتراض خضوع كل تكساس للتوقيت الوسطي (CT)؛ إذ يلتزم غرب الولاية في إل باسو (الكود 915) بالتوقيت الجبلي (MT) متأخراً بساعة كاملة عن هيوستن ودالاس.",
    ],
  },
  {
    slug: "california-los-angeles-area-codes",
    title: "California Area Codes Guide: Los Angeles (310/213) to San Francisco (415)",
    titleAr: "دليل مفاتيح كاليفورنيا: من لوس أنجلوس (310/213) إلى سان فرانسيسكو (415)",
    category: "Numbering",
    excerpt:
      "California leads North America in active NPAs. Here is how Los Angeles overlays, Silicon Valley relief codes, and Pacific Time scheduling impact outbound callers.",
    excerptAr:
      "تتصدر كاليفورنيا أمريكا الشمالية في عدد الأكواد النشطة؛ تعرف على تداخلات لوس أنجلوس ووادي السيليكون وجدولة التوقيت الهادئ.",
    date: "2026-10-28",
    readMins: 7,
    author: "ENTEC Research Team",
    tags: ["Numbering", "California", "Pacific Time"],
    relatedCodes: ["310", "424", "213", "323", "415", "628", "650", "619", "949"],
    relatedStates: ["california"],
    body: [
      "California operates over 35 active area codes on Pacific Time (America/Los_Angeles), with dense relief overlays clustered around Southern California and the San Francisco Bay Area.",
      "In Los Angeles, original 1947 code 213 and neighbor 323 cover downtown and central neighborhoods as an overlay pair, while West LA, Santa Monica, and Beverly Hills share the coastal 310 and 424 overlay.",
      "Further north, San Francisco combines legacy code 415 with overlay 628, flanked by Silicon Valley codes 650 (San Mateo/Palo Alto) and 408/669 (San Jose). San Diego is covered primarily by 619 and 858.",
      "Because Pacific Time lags Eastern Time by three full hours, East Coast outreach teams cannot legally contact California recipients under Federal TCPA rules until 11:00 AM Eastern (8:00 AM Pacific).",
    ],
    bodyAr: [
      "تضم كاليفورنيا أكثر من 35 كود منطقة نشطاً ضمن توقيت المحيط الهادئ (PT)، مع تركز عالٍ للتداخلات في جنوب كاليفورنيا ومنطقة خليج سان فرانسيسكو.",
      "في لوس أنجلوس يغطي الكودان المتداخلان 213 و323 وسط المدينة، بينما يخدم 310 و424 الساحل الغربي وسانتا مونيكا وبيفرلي هيلز. وفي الشمال يتشارك 415 و628 مدينة سان فرانسيسكو إلى جانب أكواد وادي السيليكون 650 و408 و669.",
      "ونظراً لتأخر التوقيت الهادئ عن التوقيت الشرقي بثلاث ساعات، لا يُسمح لفرق الاتصال في شرق أمريكا بالاتصال بعملاء كاليفورنيا قانونياً قبل الساعة 11:00 صباحاً بتوقيت نيويورك (8:00 صباحاً محلياً).",
    ],
  },
  {
    slug: "new-york-area-codes-guide",
    title: "New York Area Codes Breakdown: 212 vs 646, 917, 332 & Outer Boroughs",
    titleAr: "دليل مفاتيح نيويورك: الفرق بين 212 و 646 و 917 و 332 والأحياء الأخرى",
    category: "Numbering",
    excerpt:
      "Manhattan shares four overlaid codes (212, 646, 332, 917) while Brooklyn and Queens rely on 718, 347, and 929. Learn how NYC numbering scarcity shaped modern overlays.",
    excerptAr:
      "تشترك مانهاتن في أربعة أكواد (212، 646، 332، 917) بينما تخدم 718 و347 و929 بروكلين وكوينز؛ تعرّف على بنية الترقيم في نيويورك.",
    date: "2026-10-12",
    readMins: 6,
    author: "ENTEC Research Team",
    tags: ["Numbering", "New York", "212"],
    relatedCodes: ["212", "646", "917", "332", "718", "347", "929", "516", "914"],
    relatedStates: ["new-york"],
    body: [
      "Created in October 1947 with the lowest possible 5-pull rotary dial click count, Area Code 212 originally served all five boroughs of New York City and remains the most recognizable business prefix in Manhattan.",
      "Geographic splits removed Brooklyn, Queens, the Bronx, and Staten Island into 718 (later overlaid by 347 and 929), while Manhattan absorbed subsequent overlays: 917 (initially cellular/pagers, now citywide), 646, and 332.",
      "Outside the five boroughs, Long Island is split across Nassau County (516, overlaid by 363) and Suffolk County (631, overlaid by 934), with Westchester and Hudson Valley running on 914 and 845.",
      "All New York City callers must dial all 10 digits for local calls, and outbound campaigns enjoy standard Eastern Time alignment across every county in the state.",
    ],
    bodyAr: [
      "أُنشئ مفتاح 212 في خطة بيل الأصلية عام 1947 بأقل عدد نقرات ممكن على القرص الدوّار (5 نقرات) لخدمة نيويورك، وظل رمزاً تجارياً رئيسياً لحي مانهاتن.",
      "مع تضاعف الخطوط فُصلت بروكلين وكوينز وبرونكس وستاتن آيلاند إلى 718 (مع تداخل 347 و929)، وأُضيفت لمانهاتن أكواد 917 و646 و332. أما لونغ آيلاند فتنقسم إلى 516/363 في ناسو و631/934 في سوفولك.",
      "تخضع جميع المكالمات في مدينة نيويورك للاتصال بـ 10 أرقام، وتلتزم كامل ولاية نيويورك بالتوقيت الشرقي (ET) مع نافذة الاتصال القانونية من 8 صباحاً حتى 9 مساءً.",
    ],
  },
  {
    slug: "area-code-overlays-explained",
    title: "Area Code Overlays Explained: Why 10-Digit Dialing Took Over",
    titleAr: "شرح تداخل أكواد المناطق (Overlays): لماذا أصبح الاتصال بـ 10 أرقام إلزامياً",
    category: "Numbering",
    excerpt:
      "Overlay relief keeps existing numbers intact but forces mandatory 10-digit dialing. Here is how NANPA decides between a split and an overlay.",
    excerptAr:
      "يحافظ التداخل (Overlay) على الأرقام الحالية دون تغيير لكنه يفرض الاتصال بـ 10 أرقام؛ تعرف على آلية قرار NANPA.",
    date: "2026-08-18",
    readMins: 7,
    author: "ENTEC Research Team",
    tags: ["Numbering", "Overlays", "NANPA"],
    relatedCodes: ["212", "646", "917", "310", "424", "305", "786"],
    relatedStates: ["new-york", "california", "florida"],
    body: [
      "When an area code approaches exhaust, the North American Numbering Plan Administrator (NANPA) files a relief plan with the state regulator. There are two classic remedies: a geographic split, which carves the region in half and reassigns half the subscribers to a new NPA, and an overlay, which layers a second NPA on top of the same geography.",
      "Splits were dominant through the 1990s because they preserved 7-digit dialing. They also forced hundreds of thousands of businesses to reprint stationery, rebrand vehicles and update directory listings. Regulators increasingly judged that cost unacceptable.",
      "Overlays trade that pain for mandatory 10-digit dialing. Because two different subscribers in the same neighborhood can hold the same 7-digit line number under different NPAs, the switch can no longer resolve a 7-digit dial string unambiguously.",
      "Consider major metropolitan cores like Manhattan (212, 646, 917, 332), West Los Angeles (310, 424), and Miami-Dade (305, 786, 645). Each new overlay adds millions of routable numbers without forcing existing businesses or residents to change established contact numbers.",
      "The 2021 nationwide 988 Suicide & Crisis Lifeline transition accelerated this: every NPA that used 988 as a valid central office code had to move to mandatory 10-digit dialing regardless of overlay status.",
      "Operationally, overlays matter for dialer configuration and CRM hygiene. If your CRM stores 7-digit legacy numbers for an overlay region, those records are undialable and should be normalized to E.164 (+1NPAXXXXXXX) before your next outbound campaign.",
    ],
    bodyAr: [
      "عند اقتراب نفاد الأرقام داخل كود منطقة، تعتمد إدارة NANPA إحدى طريقتين: التقسيم الجغرافي (Split) بإجبار نصف السكان على تغيير الكود، أو التداخل (Overlay) بإضافة كود جديد فوق نفس النطاق الجغرافي.",
      "فضّلت الهيئات التنظيمية أسلوب التداخل لتفادي تكاليف إعادة طباعة المطبوعات وتغيير أرقام الشركات، مقابل فرض الاتصال الإلزامي بـ 10 أرقام (كود المنطقة + 7 أرقام) لمنع تضارب الأرقام المتشابهة في الحي نفسه.",
      "تبرز هذه التداخلات بقوة في مانهاتن (212، 646، 917، 332)، ولوس أنجلوس (310، 424)، وميامي (305، 786، 645)، كما ساهم إطلاق خط الطوارئ 988 في تعميم الاتصال بـ 10 أرقام عبر عشرات المناطق.",
      "تشغيلياً، يجب تحويل كافة الأرقام المخزنة بصيغة 7 أرقام في أنظمة الـ CRM إلى صيغة 10 أرقام أو E.164 قبل بدء أي حملات اتصال.",
    ],
  },
  {
    slug: "wangiri-one-ring-fraud",
    title: "Wangiri: How One-Ring Caribbean Scams Bill You Hundreds",
    titleAr: "احتيال الرنة الواحدة (Wangiri): كيف تستنزف أكواد الكاريبي +1 رصيدك",
    category: "Fraud",
    excerpt:
      "473, 876, 284 and neighboring +1 Caribbean codes look domestic but sit outside US rate plans. Understanding premium revenue sharing is the only durable defense.",
    excerptAr:
      "أكواد الكاريبي مثل 876 و473 و284 تشترك في الرمز +1 وتبدو كأرقام أمريكية محلية لكنها تُحتسب بتعرفة دولية مرتفعة؛ اعرف كيف تحمي نفسك وشركتك.",
    date: "2026-07-30",
    readMins: 6,
    author: "ENTEC Research Team",
    tags: ["Fraud", "Wangiri", "Security"],
    relatedCodes: ["876", "473", "284", "809", "242", "246"],
    relatedStates: ["jamaica", "grenada", "british-virgin-islands", "dominican-republic"],
    body: [
      "Wangiri — Japanese for 'one ring and cut' — relies on a structural quirk of the North American Numbering Plan: several Caribbean and Atlantic island nations share the +1 country code while charging international premium rates.",
      "A caller sees a missed call from 473 (Grenada), 876 (Jamaica), or 284 (British Virgin Islands) and assumes it is a domestic number. Returning the call routes internationally, and the fraudster's terminating carrier shares premium revenue with them for every minute you stay on hold.",
      "Because all +1 numbers share the exact same 10-digit format (NPA-NXX-XXXX) as New York or Los Angeles, standard regex validation cannot distinguish a domestic US call from an offshore Caribbean toll trap. Only an active NPA jurisdiction check flags the tariff boundary.",
      "The FTC and FCC have issued repeated consumer alerts on this pattern. The defense is procedural, not purely technical: never return a missed call from an unfamiliar +1 Caribbean NPA, and ask your carrier to block international dialing on lines that never need it.",
      "For contact centers and outbound sales teams, the risk is inverted: dialing these NPAs by accident from an unverified lead list produces expensive per-minute carrier charges and wasted agent time. ENTEC's bulk extractor flags Caribbean NPAs automatically so they can be quarantined before campaign upload.",
    ],
    bodyAr: [
      "يعتمد احتيال وانجيري (Wangiri — أي الرنة الواحدة ثم الفصل) على ثغرة هيكلية في خطة ترقيم أمريكا الشمالية: تشترك عدة دول وجزر في الكاريبي بالرمز الدولي +1، ما يجعل أرقامها تبدو كأرقام محلية أمريكية.",
      "عند معاودة الاتصال بمكالمة فائتة من 876 (جامايكا) أو 473 (غرينادا) أو 284 (الجزر العذراء البريطانية)، يُحوّل الاتصال دولياً خارج سقف التسعير الأمريكي مع رسوم قد تصل لعشرات الدولارات في الدقيقة.",
      "نظراً لتطابق التنسيق المكون من 10 أرقام مع الولايات المتحدة، تعجز فحوصات الأرقام التقليدية عن كشفها دون مطابقة كود المنطقة مع سجل الصلاحية الجغرافية.",
      "يُنصح بعدم معاودة الاتصال بأي رقم كاريبي مجهول، وتصفية قوائم العملاء قبل التحميل عبر أداة الاستخراج في ENTEC لعزل الأكواد عالية الخطورة تلقائياً.",
    ],
  },
  {
    slug: "tcpa-calling-hours",
    title: "TCPA Calling Hours: The 8AM–9PM Rule Nobody Reads Carefully",
    titleAr: "ساعات الاتصال القانونية TCPA: تفاصيل قاعدة 8 صباحاً – 9 مساءً وتغييرات التوقيت",
    category: "Compliance",
    excerpt:
      "The legal calling window is measured at the called party's local time — not yours, and not the area code's billing address. Here is how to model it.",
    excerptAr:
      "يُقاس وقت الاتصال المسموح حسب التوقيت المحلي للمتلقي وليس توقيت المتصل، مع استثناءات أريزونا وهاواي وألاسكا للتوقيت الصيفي.",
    date: "2026-07-12",
    readMins: 8,
    author: "ENTEC Research Team",
    tags: ["Compliance", "TCPA", "Timezones"],
    relatedCodes: ["212", "312", "303", "310", "602", "808", "907"],
    relatedStates: ["arizona", "hawaii", "alaska", "florida"],
    body: [
      "The Telephone Consumer Protection Act (47 U.S.C. § 227) and FCC regulations (47 CFR § 64.1200) restrict telemarketing calls to between 8:00 AM and 9:00 PM at the called party's local time. Several states enforce stricter curfews, and some restrict Sunday or holiday outreach entirely.",
      "Determining 'the called party's location' with a mobile number is genuinely hard. Wireless number portability means an NPA-NXX assignment reflects the subscriber's original rate center rather than their current physical residence.",
      "Prudent operations teams treat the NPA-derived timezone as a mandatory first-pass filter and layer consent-time billing or shipping ZIP codes on top. When the billing address and NPA timezone conflict, compliant dialers enforce the intersection of both safe windows.",
      "ENTEC's Smart Calling Window indicator implements a conservative 9:00 AM – 8:00 PM courtesy band inside the 8:00 AM – 9:00 PM statutory boundary, giving outbound teams a built-in safety buffer against edge-of-hour dialing violations.",
      "Daylight saving transitions cause the highest rate of accidental violations. Arizona (602, 480, 520, 623, 928 — excluding the Navajo Nation) and Saskatchewan (306, 639) do not observe DST, so a dialer that hardcodes a static UTC offset drifts by an hour for half the year.",
      "Hawaii (808) and Alaska (907) add further scheduling traps for East Coast call centers: 9:00 AM in New York (212) is only 3:00 AM in Honolulu during daylight saving time, meaning morning dialer runs must hold Pacific and Island leads until afternoon ET.",
    ],
    bodyAr: [
      "يقصر قانون حماية مستهلك الهاتف الأمريكي (TCPA 47 U.S.C. § 227) وقواعد FCC الاتصالات التسويقية على الفترة من 8:00 صباحاً حتى 9:00 مساءً بالتوقيت المحلي للمتلقي، مع قيود أشد في بعض الولايات.",
      "لتحقيق أمان إضافي ضد أخطاء انتقال المشتركين، تعتمد مؤشرات ENTEC نافذة احترازية مريحة (9 صباحاً – 8 مساءً) مع تنبيه في الساعات الحدية.",
      "تحدث معظم المخالفات غير المقصودة عند الانتقال للتوقيت الصيفي (DST)؛ فولاية أريزونا (602، 480) ومقاطعة ساسكاتشوان الكندية (306) لا تطبقان التوقيت الصيفي، كما تتأخر هاواي (808) وألاسكا (907) بفارق يصل إلى 6 ساعات عن نيويورك.",
    ],
  },
  {
    slug: "npa-nxx-central-office",
    title: "NPA-NXX: Reading a Phone Number Like a Switch Does",
    titleAr: "تشريح رقم الهاتف الأمريكي (NPA-NXX): كيف تقرأ الشبكات كود المنطقة والمقسم",
    category: "Numbering",
    excerpt:
      "The first six digits carry the routing intelligence. Central office code blocks are what make city-level attribution and carrier routing possible.",
    excerptAr:
      "تحمل الأرقام الستة الأولى من الرقم الأمريكي كامل بيانات التوجيه الجغرافي والمشغل الأصلي للخط.",
    date: "2026-06-24",
    readMins: 9,
    author: "ENTEC Research Team",
    tags: ["Numbering", "NPA-NXX", "LERG"],
    relatedCodes: ["212", "415", "617", "202", "404", "713"],
    relatedStates: ["new-york", "california", "massachusetts", "district-of-columbia"],
    body: [
      "A 10-digit NANP number decomposes into NPA (3-digit Numbering Plan Area), NXX (3-digit Central Office code), and the 4-digit station line number. Routing decisions historically happened at the NPA-NXX level, which is why public datasets attribute numbers to rate centers rather than street addresses.",
      "Rate centers are geographic billing polygons, not municipal borders. A single rate center may cover several adjoining towns or neighborhoods, which is why ENTEC's city listings highlight representative localities served by each NPA.",
      "Thousands-block pooling, introduced to slow NPA exhaustion, subdivides an NXX into ten 1,000-number blocks assignable to different wireless, wireline, and VoIP carriers. Combined with Local Number Portability (LNP), a number originally issued by a legacy landline carrier may now terminate on a mobile or SIP network.",
      "Because of LNP and block pooling, NPA-level carrier attribution identifies the historically dominant or regional infrastructure provider rather than guaranteeing the current billing carrier for an individual ported mobile line.",
      "For timezone compliance, fraud screening, and CRM enrichment, NPA-level intelligence is instantaneous and zero-cost. Reserve paid real-time LRN (Location Routing Number) dips for the exact millisecond before high-volume automated dialing.",
    ],
    bodyAr: [
      "ينقسم الرقم القياسي في أمريكا الشمالية (10 أرقام) إلى كود المنطقة (NPA من 3 خانات)، ورمز المكتب المركزي أو المقسم (NXX من 3 خانات)، ورقم المشترك (4 خانات).",
      "تُربط الأكواد بمراكز التسعير (Rate Centers) بدلاً من حدود المدن الإدارية بدقة الشارع، كما أتاح نظام نقل الأرقام (LNP) وتجزئة الكتل نقل الرقم بين المشغلين دون تغيير كود المنطقة.",
      "يوفر التحقق على مستوى الـ NPA معرفة فورية بالولاية والتوقيت والمشغل السائد دون تكلفة استعلامات الشبكة الحية.",
    ],
  },
  {
    slug: "cleaning-crm-phone-data",
    title: "Cleaning CRM Phone Data: A Repeatable Five-Pass Pipeline",
    titleAr: "تنظيف وتوحيد قوائم الأرقام في أنظمة CRM من 5 مراحل عملية",
    category: "Data",
    excerpt:
      "Extraction, normalization, validation, deduplication, enrichment. Skip any pass and your connect rate and TCPA compliance quietly degrade.",
    excerptAr:
      "الاستخراج، التوحيد إلى E.164، التحقق من قواعد NANPA، إزالة التكرار، ثم إضافة التوقيت ومؤشر الاحتيال في 5 خطوات دقيقة.",
    date: "2026-06-02",
    readMins: 10,
    author: "ENTEC Research Team",
    tags: ["Data", "CRM", "Bulk Extractor"],
    relatedCodes: ["800", "888", "212", "310", "416"],
    relatedStates: ["toll-free", "new-york", "california", "ontario"],
    body: [
      "Messy CRM phone fields silently destroy outbound campaign ROI. Pass one is extraction: pull candidate digit runs out of unstructured text with a permissive parser, because real CRM exports hide numbers inside notes, email signatures, and mixed international formatting.",
      "Pass two is normalization to E.164. Strip punctuation and extensions, normalize leading 1 country prefixes on 10-digit strings, and convert Eastern Arabic numerals (٠–٩) when ingesting multilingual lead sheets.",
      "Pass three is structural validation against NANPA rules. Both the NPA and NXX must begin with digits 2–9 (never 0 or 1), N11 service codes (like 911 or 411) must be rejected, and an NPA must exist in NANPA's active assignment registry. Numbers whose NXX is 555-01XX are reserved fictional placeholders.",
      "Pass four is deduplication on the normalized E.164 key, retaining the record with the richest adjacent metadata rather than blindly keeping the first row.",
      "Pass five is enrichment and risk tagging: attach state/province, IANA timezone, live TCPA calling window status, toll-free indicators (800, 888, 877, 866, 855, 844, 833), and Caribbean toll-fraud flags before exporting clean CSV or Excel sheets back into your dialer.",
    ],
    bodyAr: [
      "تؤثر البيانات غير المنسقة على نجاح حملات الاتصال وسلامتها القانونية. تبدأ المعالجة الاحترافية باستخراج الأرقام من النصوص المختلطة وملفات Excel/Word، ثم توحيدها إلى تنسيق E.164 مع تحويل الأرقام العربية الشرقية (٠–٩) تلقائياً.",
      "في الخطوة الثالثة يتم تطبيق قواعد التحقق من NANPA: أن يبدأ كود المنطقة والمقسم برقم من 2 إلى 9، واستبعاد رموز الخدمة N11 والأرقام الوهمية (555-01XX)، ثم إزالة التكرار وربط كل رقم بحالة TCPA وتنبيهات الكاريبي عبر أداة Bulk Extractor.",
    ],
  },
  {
    slug: "canada-numbering-differences",
    title: "Canada in the NANP: Same Country Code, Different Rulebook",
    titleAr: "كندا ضمن خطة الترقيم +1: اختلاف اللوائح بين CRTC وأمريكا",
    category: "Operations",
    excerpt:
      "The CRTC, not the FCC, governs Canadian numbering. CASL consent rules and provincial timezone edge cases also differ sharply from US TCPA practice.",
    excerptAr:
      "رغم اشتراك كندا في الرمز +1، تخضع لقوانين هيئة CRTC وتشريعات CASL، مع فروق زمنية فريدة في نيوفاوندلاند وساسكاتشوان.",
    date: "2026-05-19",
    readMins: 6,
    author: "ENTEC Research Team",
    tags: ["Operations", "Canada", "CRTC"],
    relatedCodes: ["416", "647", "437", "514", "604", "306", "709"],
    relatedStates: ["ontario", "quebec", "british-columbia", "saskatchewan", "newfoundland-and-labrador"],
    body: [
      "Canada shares the +1 country code with the United States inside the North American Numbering Plan, but numbering policy is governed by the Canadian Radio-television and Telecommunications Commission (CRTC), with the Canadian Numbering Administrator (CNA) managing NPA relief.",
      "Major Canadian metropolitan centers rely heavily on multi-code overlays. The Greater Toronto Area spans 416, 647, 437, 905, 289, and 365, while Montreal (514, 438, 263) and Vancouver (604, 778, 236, 672) follow the same mandatory 10-digit overlay pattern.",
      "Regulatory compliance also diverges across the border: Canada's Anti-Spam Legislation (CASL) and CRTC Unsolicited Telecommunications Rules enforce strict express or implied consent provenance and National DNCL registration requirements, with administrative penalties scaling significantly at the organizational level.",
      "Timezone engineering in Canada includes two famous edge cases: Saskatchewan (306, 639, 474) remains on Central Standard Time year-round without Daylight Saving Time, and Newfoundland (709, 879) runs a half-hour UTC offset (UTC-3:30 standard / UTC-2:30 daylight) that breaks naive integer-hour scheduling code.",
    ],
    bodyAr: [
      "تشترك كندا مع الولايات المتحدة في الرمز +1، إلا أن إدارة الترقيم واللوائح تتبع هيئة الاتصالات الكندية CRTC وإدارة CNA، كما تعتمد المدن الكبرى مثل تورونتو (416، 647، 437) ومونتريال (514، 438) وفانكوفر (604، 778) على تداخلات إجبارية من 10 أرقام.",
      "من أبرز الفروق الزمنية في كندا أن ساسكاتشوان (306، 639) لا تعتمد التوقيت الصيفي، بينما تعمل نيوفاوندلاند (709، 879) بفارق نصف ساعة (UTC-3:30 / UTC-2:30)، ما يتطلب دقة في أنظمة الجدولة.",
    ],
  },
];

export const getPost = (slug: string): Post | undefined => POSTS.find((p) => p.slug === slug);

export const getRelatedPostsForCode = (code: string, limit = 2): Post[] =>
  POSTS.filter((p) => p.relatedCodes.includes(code)).slice(0, limit);

export const getRelatedPostsForState = (stateSlug: string, limit = 2): Post[] =>
  POSTS.filter((p) => p.relatedStates?.includes(stateSlug)).slice(0, limit);
