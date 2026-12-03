/* ===========================================================================
   All the words on the site live here. Edit text, links and contacts in one place.
   ar = default (RTL) · en = English version (toggle in the header)
   Logos: put an SVG at assets/logos/<logo>.svg — missing ones show a text badge.
   =========================================================================== */
window.SITE = {
  contact: {
    email: "iam.yousefsalamehws@gmail.com",
    whatsapp: "963995420315",          // international format, digits only — leave "" to hide
    whatsappLabel: "+963 995 420 315",
    instagram: "yousefsalamehai",      // handle without @ — leave "" to hide
    linkedin: ""                       // full URL — leave "" to hide
  },

  tools: [
    // group: auto (automation & data) · ai · design (design & video) · platforms
    { name: "Make", logo: "make", group: "auto" },
    { name: "Google Sheets", logo: "googlesheets", group: "auto" },
    { name: "Apps Script", logo: "googleappsscript", group: "auto" },
    { name: "Google Forms", logo: "googleforms", group: "auto" },
    { name: "Google Drive", logo: "googledrive", group: "auto" },
    { name: "Gmail", logo: "gmail", group: "auto" },
    { name: "Apify", logo: "apify", group: "auto" },
    { name: "ManyChat", logo: "manychat", group: "auto" },
    { name: "Chaticmedia", logo: "chaticmedia", group: "auto" },
    { name: "Claude", logo: "claude", group: "ai" },
    { name: "ChatGPT", logo: "openai", group: "ai" },
    { name: "Gemini", logo: "googlegemini", group: "ai" },
    { name: "ElevenLabs", logo: "elevenlabs", group: "ai" },
    { name: "Kling", logo: "kling", group: "ai" },
    { name: "Veo", logo: "veo", group: "ai" },
    { name: "Photoshop", logo: "adobephotoshop", group: "design" },
    { name: "Illustrator", logo: "adobeillustrator", group: "design" },
    { name: "Canva", logo: "canva", group: "design" },
    { name: "CapCut", logo: "capcut", group: "design" },
    { name: "FFmpeg", logo: "ffmpeg", group: "design" },
    { name: "Python", logo: "python", group: "design" },
    { name: "YouTube", logo: "youtube", group: "platforms" },
    { name: "Instagram", logo: "instagram", group: "platforms" },
    { name: "Facebook", logo: "facebook", group: "platforms" },
    { name: "TikTok", logo: "tiktok", group: "platforms" },
    { name: "X", logo: "x", group: "platforms" },
    { name: "LinkedIn", logo: "linkedin", group: "platforms" },
    { name: "Telegram", logo: "telegram", group: "platforms" },
    { name: "WhatsApp", logo: "whatsapp", group: "platforms" }
  ],

  /* ------------------------------------------------------------------ AR */
  ar: {
    meta: {
      title: "يوسف سلامة — أنظمة أتمتة للمحتوى والمنصات",
      description: "أبني أنظمة أتمتة بالذكاء الاصطناعي تجعل المحتوى يُنتج ويُنشر ويُقاس من مكان واحد."
    },
    nav: { system: "المنظومة", demo: "جرّب", video: "الفيديو", tools: "الأدوات", contact: "تواصل", lang: "EN", langLabel: "Switch to English" },
    hero: {
      role: "إدارة منصات التواصل وأتمتة بالذكاء الاصطناعي",
      line: "أبني أنظمة تجعل المحتوى يُكتب ويُنشر ويُقاس من مكان واحد، وتعيد وقت الفريق إلى الفكرة.",
      scroll: "انزل لترى كيف أعمل"
    },
    manifesto: "وقت مدير المنصات أثمن من أن يُهدر في النشر اليدوي المتكرر. لذلك أحوّل المهام الروتينية إلى أنظمة تعمل بمفردها، وأترك للإنسان ما يحتاج ذوقاً وفكرة وقراراً.",
    principles: {
      title: "كيف أعمل",
      items: [
        { name: "أبدأ من المشكلة", text: "أحدد أين يضيع الوقت قبل أن أختار الأداة. الأداة تأتي أخيراً، بعد أن يتضح ما يتكرر وما يتعطل." },
        { name: "أؤتمت ما يتكرر", text: "كل خطوة تتكرر بنفس الشكل تصبح سيناريو يعمل وحده. الذوق والفكرة والقرار تبقى بيد الإنسان." },
        { name: "أقيس ما أنشره", text: "تقارير واضحة لكل المحتوى، حتى يكون القرار التالي مبنياً على بيانات لا على انطباع." }
      ]
    },
    system: {
      title: "منظومة تشغيل واحدة، تُدار من مركز تحكم واحد",
      intro: "خمسة أنظمة تعمل كحلقة متصلة: ما يكشفه تقرير الأداء يوجّه خطة المحتوى التالية. مرّر أو اختر مرحلة لترى كيف تعمل.",
      center: "مركز التحكم",
      centerSub: "Google Sheets",
      labels: { challenge: "المشكلة", solution: "الحل", flow: "كيف يعمل", tools: "الأدوات", manual: "يدوياً", auto: "بالأتمتة" },
      stages: [
        { name: "رصد المحتوى الرائج", en: "Research", challenge: "فهم سبب انتشار منشورات المنافسين يحتاج متابعة دائمة بالعين، وتبقى العيّنة ناقصة وغير منتظمة.",
          solution: "كل أسبوع يقرأ النظام حسابات مختارة، يستخرج الأعلى أداءً، يفكّك هيكله، ويكتب محتوى بنفس عوامل النجاح وبصوت العلامة.",
          flow: ["كل أسبوع", "الرصد", "الاختيار", "التفكيك", "المحاكاة"], tools: ["make", "apify", "claude", "googlegemini"],
          manual: "ساعات من المتابعة والقراءة كل أسبوع", auto: "مسودات جاهزة للمراجعة تصل وحدها", effort: 0.18 },
        { name: "إنتاج المحتوى", en: "Create", challenge: "تحويل كل فكرة في الخطة إلى منشور وسكربت وفيديو يمرّ بخطوات متتالية تتكرر لكل قطعة.",
          solution: "النظام يقرأ الخطة من الجدول وينتج النصوص وسكربتات الريلز والفيديوهات القصيرة بنبرة العلامة، جاهزة للمسة الأخيرة.",
          flow: ["الخطة", "الكتابة", "الصوت والمرئيات", "التجميع"], tools: ["make", "claude", "googlesheets", "elevenlabs"],
          manual: "يوم عمل كامل للفيديو الواحد غالباً", auto: "من الفكرة إلى مادة للمراجعة بوقت قصير", effort: 0.16 },
        { name: "الجدولة والنشر", en: "Publish", challenge: "الجدولة على كل منصة وحدها تستهلك جزءاً كبيراً من اليوم وتفتح باب الأخطاء والتكرار.",
          solution: "لوحة تحكم في الشيت: يُضاف المحتوى برابطه، تُحدَّد المنصات والموعد، ويتولى النظام النشر على كل منصة في وقتها.",
          flow: ["الإدخال", "الاختيار", "الترتيب", "النشر"], tools: ["googlesheets", "googleappsscript", "googledrive", "make"],
          manual: "فتح كل منصة وإعادة الرفع كل يوم", auto: "إدخال واحد، والنشر على كل المنصات", effort: 0.12 },
        { name: "تجميع البيانات", en: "Collect", challenge: "بيانات العملاء المحتملين مبعثرة بين المحادثات والنماذج والأدوات، وتجميعها يدوياً يضيّع سجلات.",
          solution: "النظام يسحب البيانات من كل المصادر ويجمعها في جدول واحد مرتّب وقابل للفلترة، فيتابع الفريق كل عميل من مكان واحد.",
          flow: ["المصادر", "السحب", "التجميع", "الفلترة"], tools: ["make", "googleforms", "googlesheets", "manychat"],
          manual: "تصدير ونسخ ودمج كل أسبوع", auto: "جدول واحد يتحدّث وحده", effort: 0.14 },
        { name: "التقرير الأسبوعي", en: "Measure", challenge: "سحب أرقام المنصات يدوياً يغطي جزءاً من المحتوى فقط، فيأتي التحليل ناقصاً ومتأخراً.",
          solution: "النظام يسحب قراءات المنصات دورياً، ويحلّلها، ويحوّلها إلى تقرير بالأرقام والرسوم يغطي كل المحتوى.",
          flow: ["السحب", "التجميع", "التحليل", "التقرير"], tools: ["make", "googlesheets", "claude", "gmail"],
          manual: "ساعات متفرقة لتسجيل الأرقام وبناء الرسوم", auto: "تقرير شامل يصل كل أسبوع", effort: 0.12 }
      ]
    },
    demo: {
      title: "شغّل سيناريو بنفسك",
      intro: "اختر نظاماً واضغط تشغيل، وتابع البيانات وهي تنتقل من أداة إلى أخرى.",
      run: "شغّل السيناريو", running: "يعمل الآن", replay: "شغّله مرة أخرى",
      done: "اكتمل", ops: "عملية", log: "سجل التشغيل", idle: "بانتظار التشغيل",
      scenarios: [
        { id: "publish", name: "نشر على كل المنصات",
          logs: ["قراءة صف جديد من الشيت: «فيديو الإطلاق»", "جلب الفيديو من Drive", "توزيع على المنصات المختارة", "نُشر على يوتيوب", "نُشر على إنستغرام", "نُشر على تيك توك", "نُشر على تيليجرام", "تحديث الحالة في الشيت: تم النشر"] },
        { id: "leads", name: "تجميع العملاء المحتملين",
          logs: ["رسالة جديدة من محادثة إنستغرام", "نموذج جديد من Google Forms", "توحيد الحقول: الاسم، القناة، الاهتمام", "فحص التكرار", "إضافة صفّين إلى جدول العملاء", "تنبيه الفريق بعميل جديد"] },
        { id: "research", name: "رصد المحتوى الرائج",
          logs: ["بداية التشغيل الأسبوعي", "قراءة حسابات المنافسين المختارة", "ترتيب المنشورات حسب التفاعل", "تفكيك الهوك والهيكل والأسلوب", "كتابة ثلاث مسودات بصوت العلامة", "حفظ المسودات في الشيت للمراجعة"] },
        { id: "report", name: "التقرير الأسبوعي",
          logs: ["سحب أرقام يوتيوب للأسبوع", "سحب أرقام إنستغرام", "سحب أرقام تيك توك", "تجميع القراءات في الشيت", "تحليل أفضل وأضعف المحتوى", "إرسال التقرير بالبريد"] }
      ]
    },
    video: {
      title: "من لقطة خام إلى ريل جاهز",
      intro: "خط إنتاج بنيته لمونتاج الفيديوهات القصيرة بالعربية: يفهم الكلام، يقطع ويرتّب، ويحرّك الكاميرا، ويرسم الأنيميشن، ويكتب الكابشن، ويضبط الصوت. مرّر لترى كل مرحلة على الشاشة.",
      steps: [
        { name: "يفهم الكلام", tag: "Whisper", text: "تفريغ الصوت كلمة بكلمة بتوقيت دقيق، مع تصحيح اللهجة والمصطلحات." },
        { name: "يقطع ويرتّب", tag: "Story cut", text: "حذف السكتات والجمل المكررة والأخطاء، وترتيب اللقطات حسب سياق القصة." },
        { name: "يتابع الوجه", tag: "Face tracking", text: "رصد الوجه في كل إطار، وزوم ناعم يتبع المتحدث بدون قصّ للرأس." },
        { name: "يرسم الأنيميشن", tag: "HTML → video", text: "مشاهد شرح مفصّلة تُرسم إطاراً إطاراً بهوية العلامة، والشاشة تنقسم عند الشرح." },
        { name: "يكتب الكابشن", tag: "Arabic captions", text: "كابشن عربي كلمة بكلمة، والكلمات المهمة مميّزة بلون العلامة." },
        { name: "يضبط الصوت", tag: "SFX + loudness", text: "مؤثر صوتي على كل حركة، وصوت موحّد بمعايير المنصات." },
        { name: "يسلّم الريل", tag: "1080 × 1920", text: "ملف نهائي جاهز للنشر، مع ملف يوثّق كل قصّة وكل مؤثر." }
      ],
      phone: { caption: ["الأتمتة", "بتوفّر", "وقتك"], panel: "سير العمل", done: "جاهز للنشر" }
    },
    caps: {
      title: "ما الذي يمكنني أتمتته",
      intro: "مجالات أبني فيها أنظمة، باختصار.",
      filters: { all: "الكل", content: "المحتوى", publish: "النشر", data: "البيانات", comms: "التواصل", video: "الفيديو", team: "الفريق" },
      items: [
        { cat: "content", name: "إنتاج المحتوى من الخطة", text: "نصوص وسكربتات ريلز تخرج من جدول الأفكار مباشرة." },
        { cat: "content", name: "رصد المحتوى الرائج", text: "متابعة المنافسين أسبوعياً، وكتابة محتوى بنفس عوامل النجاح." },
        { cat: "content", name: "تصاميم بقوالب ثابتة", text: "منشورات وصور بهوية العلامة تُملأ تلقائياً." },
        { cat: "publish", name: "النشر المركزي", text: "إدخال واحد ونشر على كل المنصات في موعده." },
        { cat: "publish", name: "تقويم المحتوى", text: "خطة أسبوعية تربط الأفكار بالمواعيد والمنصات." },
        { cat: "data", name: "تجميع العملاء المحتملين", text: "من النماذج والمحادثات إلى جدول واحد مفلتر." },
        { cat: "data", name: "التقارير الدورية", text: "أرقام ورسوم وتحليل لأداء كل المحتوى." },
        { cat: "data", name: "جمع البيانات من الويب", text: "سحب منظم من المواقع والحسابات العامة." },
        { cat: "data", name: "ربط الأدوات ببعضها", text: "الشيت والدرايف والبريد والمنصات في سير عمل واحد." },
        { cat: "comms", name: "بوتات تيليجرام", text: "قوائم وأزرار تعرض الخدمات وتجيب على الفور." },
        { cat: "comms", name: "الردود الآلية", text: "محادثات إنستغرام وواتساب تُفرز وتُجاب تلقائياً." },
        { cat: "comms", name: "البريد الآلي", text: "تصنيف الرسائل وصياغة الردود وتنبيه الفريق." },
        { cat: "video", name: "المونتاج الآلي", text: "قص وزوم وكابشن عربي ومؤثرات بخط إنتاج واحد." },
        { cat: "video", name: "التعليق الصوتي", text: "أصوات طبيعية بالعربية والإنجليزية." },
        { cat: "video", name: "توليد اللقطات", text: "مشاهد وصور قصيرة بأدوات التوليد بالذكاء الاصطناعي." },
        { cat: "team", name: "توزيع المهام ومتابعتها", text: "كل مهمة تصل لصاحبها بموعدها، وحالتها تتحدّث في لوحة واحدة." },
        { cat: "team", name: "الرواتب والاشتراكات", text: "حساب الرواتب وتجميع مصاريف الاشتراكات الشهرية في تقرير واضح." },
        { cat: "team", name: "التذكيرات المؤتمتة", text: "تنبيه قبل موعد الرواتب وتجديد الاشتراكات والمواعيد المهمة." }
      ]
    },
    tools: {
      title: "الأدوات التي أبني بها",
      intro: "اختر مجموعة لترى أين تقع على المدار.",
      groups: { all: "الكل", auto: "الأتمتة والبيانات", ai: "الذكاء الاصطناعي", design: "التصميم والفيديو", platforms: "المنصات" }
    },
    contact: {
      title: "لنبنِ نظاماً يوفّر وقت فريقكم.",
      text: "أتولى إدارة المنصات بعقلية الأنظمة: تخطيط واضح، تنفيذ منتظم، وأتمتة تعيد الوقت إلى الإبداع.",
      email: "البريد", whatsapp: "واتساب", instagram: "إنستغرام", linkedin: "لينكدإن",
      copy: "انسخ البريد", copied: "تم النسخ",
      foot: "صُمّم وبُني بأنظمة مؤتمتة."
    }
  },

  /* ------------------------------------------------------------------ EN */
  en: {
    meta: {
      title: "Yousef Salameh — Automation systems for content and social",
      description: "I build AI automation systems that make content get written, published and measured from one place."
    },
    nav: { system: "System", demo: "Try it", video: "Video", tools: "Tools", contact: "Contact", lang: "ع", langLabel: "التبديل إلى العربية" },
    hero: {
      role: "Social media operations and AI automation",
      line: "I build systems that write, publish and measure content from one place, and give a team's time back to ideas.",
      scroll: "Scroll to see how I work"
    },
    manifesto: "A social media manager's time is too valuable to spend on repetitive manual posting. So I turn routine tasks into systems that run on their own, and leave people what needs taste, ideas and judgement.",
    principles: {
      title: "How I work",
      items: [
        { name: "Start from the problem", text: "Find where the time goes before choosing a tool. The tool comes last, once it is clear what repeats and what breaks." },
        { name: "Automate what repeats", text: "Every step that repeats the same way becomes a scenario that runs by itself. Taste, ideas and decisions stay human." },
        { name: "Measure what I publish", text: "Clear reports on every piece of content, so the next decision rests on data, not on impressions." }
      ]
    },
    system: {
      title: "One operating system, run from one control center",
      intro: "Five systems working as a loop: what the performance report reveals shapes the next content plan. Scroll, or pick a stage to see how it works.",
      center: "Control center",
      centerSub: "Google Sheets",
      labels: { challenge: "Problem", solution: "Solution", flow: "How it runs", tools: "Tools", manual: "By hand", auto: "Automated" },
      stages: [
        { name: "Trend research", en: "Research", challenge: "Understanding why competitors' posts spread takes constant watching, and the sample stays thin and irregular.",
          solution: "Every week the system reads chosen accounts, pulls the best performers, breaks down their structure and writes new posts with the same success factors in the brand's voice.",
          flow: ["Weekly", "Monitor", "Select", "Break down", "Rewrite"], tools: ["make", "apify", "claude", "googlegemini"],
          manual: "Hours of watching and reading every week", auto: "Drafts ready for review arrive on their own", effort: 0.18 },
        { name: "Content production", en: "Create", challenge: "Turning each idea in the plan into a post, a script and a video means the same chain of steps for every piece.",
          solution: "The system reads the plan from the sheet and produces copy, reel scripts and short videos in the brand's tone, ready for a final human touch.",
          flow: ["Plan", "Write", "Voice & visuals", "Assemble"], tools: ["make", "claude", "googlesheets", "elevenlabs"],
          manual: "Often a full working day per video", auto: "From idea to reviewable draft, fast", effort: 0.16 },
        { name: "Scheduling & publishing", en: "Publish", challenge: "Scheduling on every platform separately eats much of the day and invites mistakes and duplicates.",
          solution: "A control panel in the sheet: add the content and its link, pick platforms and time, and the system publishes everywhere on schedule.",
          flow: ["Input", "Choose", "Queue", "Publish"], tools: ["googlesheets", "googleappsscript", "googledrive", "make"],
          manual: "Opening every platform and re-uploading daily", auto: "One entry, published everywhere", effort: 0.12 },
        { name: "Lead data hub", en: "Collect", challenge: "Lead data is scattered across chats, forms and tools, and gathering it by hand loses records.",
          solution: "The system pulls data from every source into one tidy, filterable sheet, so the team follows every lead from one place.",
          flow: ["Sources", "Pull", "Merge", "Filter"], tools: ["make", "googleforms", "googlesheets", "manychat"],
          manual: "Exporting, copying and merging every week", auto: "One sheet that updates itself", effort: 0.14 },
        { name: "Weekly report", en: "Measure", challenge: "Pulling platform numbers by hand covers only part of the content, so analysis arrives late and incomplete.",
          solution: "The system pulls platform metrics on a schedule, analyses them, and turns them into a report with numbers and charts covering all content.",
          flow: ["Pull", "Collect", "Analyse", "Report"], tools: ["make", "googlesheets", "claude", "gmail"],
          manual: "Scattered hours logging numbers and charts", auto: "A complete report every week", effort: 0.12 }
      ]
    },
    demo: {
      title: "Run a scenario yourself",
      intro: "Pick a system, press run, and watch data move from one tool to the next.",
      run: "Run scenario", running: "Running", replay: "Run it again",
      done: "Done", ops: "operations", log: "Run log", idle: "Waiting to run",
      scenarios: [
        { id: "publish", name: "Publish everywhere",
          logs: ["New row in the sheet: “Launch video”", "Fetch the video from Drive", "Route to the chosen platforms", "Published to YouTube", "Published to Instagram", "Published to TikTok", "Published to Telegram", "Status updated in the sheet: published"] },
        { id: "leads", name: "Collect leads",
          logs: ["New Instagram conversation", "New Google Forms response", "Normalise fields: name, channel, interest", "Check for duplicates", "Add two rows to the leads sheet", "Notify the team about a new lead"] },
        { id: "research", name: "Trend research",
          logs: ["Weekly run starts", "Read the chosen competitor accounts", "Rank posts by engagement", "Break down hook, structure and style", "Write three drafts in the brand voice", "Save drafts to the sheet for review"] },
        { id: "report", name: "Weekly report",
          logs: ["Pull YouTube numbers for the week", "Pull Instagram numbers", "Pull TikTok numbers", "Collect readings in the sheet", "Analyse best and weakest content", "Email the report"] }
      ]
    },
    video: {
      title: "From raw footage to a finished reel",
      intro: "A production line I built for editing short Arabic videos: it understands the speech, cuts and orders, moves the camera, draws the animation, writes captions and balances sound. Scroll to watch each stage on the screen.",
      steps: [
        { name: "Understands the speech", tag: "Whisper", text: "Word-by-word transcription with precise timing, corrected for dialect and terms." },
        { name: "Cuts and orders", tag: "Story cut", text: "Removes silences, repeated lines and mistakes, and orders takes by the story." },
        { name: "Tracks the face", tag: "Face tracking", text: "Finds the face in every frame; smooth zooms follow the speaker without cropping the head." },
        { name: "Draws the animation", tag: "HTML → video", text: "Detailed explainer scenes rendered frame by frame in the brand style; the screen splits to explain." },
        { name: "Writes captions", tag: "Arabic captions", text: "Word-by-word Arabic captions, with key words in the brand colour." },
        { name: "Balances the sound", tag: "SFX + loudness", text: "A sound effect on every move, and loudness set to platform standards." },
        { name: "Delivers the reel", tag: "1080 × 1920", text: "A final file ready to post, plus a log of every cut and effect." }
      ],
      phone: { caption: ["Automation", "saves", "time"], panel: "Workflow", done: "Ready to post" }
    },
    caps: {
      title: "What I can automate",
      intro: "Areas where I build systems, in short.",
      filters: { all: "All", content: "Content", publish: "Publishing", data: "Data", comms: "Messaging", video: "Video", team: "Team" },
      items: [
        { cat: "content", name: "Content from the plan", text: "Copy and reel scripts produced straight from the ideas sheet." },
        { cat: "content", name: "Trend research", text: "Weekly competitor monitoring, rewritten with the same success factors." },
        { cat: "content", name: "Template-based design", text: "On-brand posts and images filled in automatically." },
        { cat: "publish", name: "Central publishing", text: "One entry, published to every platform on time." },
        { cat: "publish", name: "Content calendar", text: "A weekly plan linking ideas to dates and platforms." },
        { cat: "data", name: "Lead collection", text: "From forms and chats into one filtered sheet." },
        { cat: "data", name: "Recurring reports", text: "Numbers, charts and analysis for all content." },
        { cat: "data", name: "Web data collection", text: "Structured pulls from public sites and accounts." },
        { cat: "data", name: "Connecting tools", text: "Sheets, Drive, email and platforms in one workflow." },
        { cat: "comms", name: "Telegram bots", text: "Menus and buttons that show services and answer instantly." },
        { cat: "comms", name: "Auto replies", text: "Instagram and WhatsApp chats sorted and answered." },
        { cat: "comms", name: "Email automation", text: "Sorting messages, drafting replies, alerting the team." },
        { cat: "video", name: "Automated editing", text: "Cuts, zooms, Arabic captions and SFX in one pipeline." },
        { cat: "video", name: "Voice-over", text: "Natural voices in Arabic and English." },
        { cat: "video", name: "Generated footage", text: "Short scenes and images with AI generation tools." },
        { cat: "team", name: "Task assignment", text: "Every task reaches its owner on time, with its status updated on one board." },
        { cat: "team", name: "Payroll & subscriptions", text: "Salaries calculated and monthly subscription spend gathered into one clear report." },
        { cat: "team", name: "Automated reminders", text: "Alerts before payday, subscription renewals and key deadlines." }
      ]
    },
    tools: {
      title: "The tools I build with",
      intro: "Pick a group to see where it sits on the orbit.",
      groups: { all: "All", auto: "Automation & data", ai: "AI", design: "Design & video", platforms: "Platforms" }
    },
    contact: {
      title: "Let’s build a system that saves your team time.",
      text: "I run social media with a systems mindset: clear planning, steady execution, and automation that gives time back to creative work.",
      email: "Email", whatsapp: "WhatsApp", instagram: "Instagram", linkedin: "LinkedIn",
      copy: "Copy email", copied: "Copied",
      foot: "Designed and built with automated systems."
    }
  }
};
