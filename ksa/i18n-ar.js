/* Lazy-loaded Arabic translation pack for inner pages.
   Loaded ONLY when the user selects العربية (zero bytes on English initial load). */
(function () {
  "use strict";

  const TITLES = {
    "About Us | Khubra Al Hawa Company": "من نحن | شركة خبراء الهواء",
    "Why Choose Us | Khubra Al Hawa Company": "لماذا نحن | شركة خبراء الهواء",
    "Our Services | Khubra Al Hawa Company": "خدماتنا الهندسية | شركة خبراء الهواء",
    "Projects & Experience | Khubra Al Hawa Company": "المشاريع والخبرات | شركة خبراء الهواء",
    "National Coverage | Khubra Al Hawa Company — Saudi Arabia": "التغطية الوطنية | شركة خبراء الهواء — المملكة العربية السعودية",
    "Industries We Serve | Khubra Al Hawa Company": "القطاعات التي نخدمها | شركة خبراء الهواء",
    "Contact Us | Khubra Al Hawa Company": "اتصل بنا | شركة خبراء الهواء",
    "Privacy Policy | Khubra Al Hawa Company": "سياسة الخصوصية | شركة خبراء الهواء"
  };

  const EXACT = {
    // Shared navigation, buttons, footer, breadcrumbs
    "Home": "الرئيسية",
    "About Us": "من نحن",
    "Why Us": "لماذا نحن",
    "Our Services": "خدماتنا",
    "Projects & Experience": "المشاريع والخبرات",
    "Industries We Serve": "القطاعات التي نخدمها",
    "National Coverage": "التغطية الوطنية",
    "Contact Us": "اتصل بنا",
    "Privacy Policy": "سياسة الخصوصية",
    "Testing & Commissioning": "الاختبار والتشغيل",
    "Riyadh, Saudi Arabia": "الرياض، المملكة العربية السعودية",
    "Riyadh, Kingdom of Saudi Arabia": "الرياض، المملكة العربية السعودية",
    "WhatsApp": "واتساب",
    "Call Now": "اتصل الآن",
    "Copy": "نسخ",
    "Copy CR": "نسخ السجل",
    "Contact Our Team": "تواصل مع فريقنا",
    "Contact Our Team →": "تواصل مع فريقنا ←",
    "Download Company Profile": "تحميل الملف التعريفي للشركة",
    "Download Profile (PDF)": "تحميل الملف التعريفي (PDF)",
    "PDF · 7.5 MB": "PDF · 7.5 MB",
    "Request a Site Survey": "اطلب معاينة موقع",
    "Request a Survey": "اطلب معاينة",
    "Request a Survey →": "اطلب معاينة ←",
    "Request a Quote": "اطلب عرض سعر",
    "View Projects": "عرض المشاريع",
    "View Projects & Experience": "عرض المشاريع والخبرات",
    "View Coverage": "عرض التغطية",
    "Integrated HVAC/R, electrical, MEP and refrigeration maintenance solutions across Saudi Arabia.": "حلول متكاملة لصيانة أنظمة التكييف والتبريد والكهرباء والأنظمة الكهروميكانيكية (MEP) في المملكة العربية السعودية.",

    // ABOUT US
    "Built for Reliability": "بُنيت للموثوقية",
    "Formerly known as Air Masters Establishment, Khubra Al Hawa Company delivers commercial HVAC/R, refrigeration, electrical, and MEP maintenance for operating facilities across Saudi Arabia.": "تُقدّم شركة خبراء الهواء (المعروفة سابقاً بمؤسسة خبراء الهواء) خدمات صيانة أنظمة التكييف والتبريد (HVAC/R) والتبريد التجاري والكهرباء والأنظمة الكهروميكانيكية (MEP) للمنشآت التشغيلية في المملكة العربية السعودية.",
    "Explore Capabilities": "استكشف قدراتنا",
    "Explore Capabilities →": "استكشف قدراتنا ←",
    "Client Locations Served": "موقع عميل تم خدمته",
    "Technical & Support Workforce": "طاقة الكوادر الفنية والمساندة",
    "Regions of Saudi Arabia": "مناطق المملكة العربية السعودية",
    "Established · Active CR": "تأسست · سجل تجاري نشط",
    "About Us · Our Story": "من نحن · مسيرتنا",
    "Engineering clarity before execution": "وضوح هندسي قبل التنفيذ",
    "Our technical and support teams maintain HVAC/R (heating, ventilation, air conditioning, and refrigeration), commercial refrigeration, electrical distribution, and MEP systems—combining planned preventive maintenance with methodical fault diagnosis and clear handover reporting.": "تتولى فرقنا الفنية والمساندة صيانة أنظمة التكييف والتبريد (HVAC/R) والتبريد التجاري والتوزيع الكهربائي والأنظمة الكهروميكانيكية (MEP)، عبر الجمع بين الصيانة الوقائية المجدولة والتشخيص المنهجي للأعطال وتقارير التسليم الواضحة.",
    "Multi-branch maintenance coordination across Central, Western, Eastern, Southern, and North / North-Western regions": "تنسيق صيانة متعدد الفروع في المناطق الوسطى والغربية والشرقية والجنوبية والشمالية والشمالية الغربية",
    "Transparent scope boundaries—existing ductwork is inspected, while duct fabrication and installation are excluded": "حدود نطاق واضحة — يتم فحص مجاري الهواء القائمة، بينما لا يشمل النطاق تصنيع أو تركيب مجاري الهواء",
    "Documented testing, commissioning, condition assessments, and technical reporting at handover": "اختبارات وتشغيل وتقييمات حالة وتقارير فنية موثقة عند التسليم",
    "View Documented Projects →": "عرض المشاريع الموثقة ←",
    "Interactive Profile": "الملف التفاعلي",
    "Registration": "السجل الرسمي",
    "Approach": "منهجية العمل",
    "Coverage": "التغطية",
    "Commercial Registration (Active)": "السجل التجاري (نشط)",
    "Unified National Number": "الرقم الوطني الموحد",
    "Established Date": "تاريخ التأسيس",
    "Headquarters & Entity (LLC)": "المقر والكيان (ذات مسؤولية محدودة)",
    "Scheduled preventive upkeep": "صيانة وقائية مجدولة",
    "Corrective": "تصحيحية",
    "Fault diagnosis & repair": "تشخيص الأعطال والإصلاح",
    "Testing": "الاختبار",
    "Commissioning verification": "التحقق والتشغيل التجريبي",
    "Reporting": "التقارير",
    "Condition & handover records": "سجلات الحالة والتسليم",
    "Client locations served": "موقع عميل تم خدمته",
    "Workforce capacity": "طاقة الكوادر الفنية",
    "5 Regions": "5 مناطق",
    "Central, West, East, South, North": "الوسطى، الغربية، الشرقية، الجنوبية، الشمالية",
    "8 Sectors": "8 قطاعات",
    "Retail, dining, airports & more": "التجزئة، المطاعم، المطارات والمزيد",
    "Company Foundation": "أساس الشركة",
    "Built for multi-site operations": "مهيأة للعمليات متعددة المواقع",
    "Saudi-Registered LLC": "شركة ذات مسؤولية محدودة مسجلة سعودياً",
    "Established 27 September 2020 · CR 1010656386 · UNN 7006766229 (active).": "تأسست في 27 سبتمبر 2020 · سجل تجاري 1010656386 · الرقم الموحد 7006766229 (نشط).",
    "Kingdom-Wide Footprint": "انتشار على مستوى المملكة",
    "Central, Western, Eastern, Southern and Northern / North-Western coverage.": "تغطية المناطق الوسطى والغربية والشرقية والجنوبية والشمالية والشمالية الغربية.",
    "Locations Served": "مواقع تم خدمتها",
    "Multi-branch retail, dining, airport, campus and commercial operating sites.": "مواقع تجزئة ومطاعم ومطارات وحرم جامعي ومنشآت تجارية متعددة الفروع.",
    "Corporate Profile": "الملف المؤسسي",
    "How we support operating facilities": "كيف ندعم المنشآت التشغيلية",
    "From single commercial sites to national multi-branch portfolios, our work is built around structured inspections, controlled site execution, and clear technical records.": "من الموقع التجاري الواحد إلى المحافظ الوطنية متعددة الفروع، يقوم عملنا على الفحص المنظم والتنفيذ الميداني المنضبط والسجلات الفنية الواضحة.",
    "Who We Are": "من نحن",
    "Company Overview": "نظرة عامة على الشركة",
    "Formerly known as Air Masters Establishment, Khubra Al Hawa Company is a Riyadh-headquartered Limited Liability Company (CR 1010656386; Unified National No. 7006766229). We support commercial and institutional facilities across Saudi Arabia with dependable field engineering.": "شركة خبراء الهواء (المعروفة سابقاً بمؤسسة خبراء الهواء) شركة ذات مسؤولية محدودة مقرها الرياض (سجل تجاري 1010656386؛ الرقم الموحد 7006766229). ندعم المنشآت التجارية والمؤسسية في المملكة بخدمات هندسية ميدانية موثوقة.",
    "What We Do": "ما نقدمه",
    "Technical Capabilities": "القدرات الفنية",
    "Preventive maintenance (PPM), corrective repairs, equipment replacement support, diagnostics, testing, commissioning, inspection, and reporting across HVAC/R, refrigeration, electrical, and MEP systems. Duct fabrication and installation are not offered.": "الصيانة الوقائية (PPM)، والإصلاحات التصحيحية، ودعم استبدال المعدات، والتشخيص، والاختبار، والتشغيل، والفحص، والتقارير لأنظمة التكييف والتبريد والكهرباء والأنظمة الكهروميكانيكية (MEP). تصنيع وتركيب مجاري الهواء غير مشمول.",
    "Operational Discipline": "الانضباط التشغيلي",
    "Every assignment starts with site assessment and accurate fault diagnosis, followed by permit-aligned access, documented field execution, operational verification, and practical recommendations for reliable handover.": "تبدأ كل مهمة بتقييم الموقع وتشخيص العطل بدقة، يتبعها دخول متوافق مع التصاريح، وتنفيذ ميداني موثق، وتحقق تشغيلي، وتوصيات عملية لتسليم موثوق.",
    "Experience": "الخبرة",
    "Multi-Site Readiness": "جاهزية المواقع المتعددة",
    "With 587+ client locations served to date and experience across controlled-access environments—including airports, university campuses, malls, and commercial developments—our teams coordinate smoothly at branch and portfolio scale.": "مع خدمة أكثر من 587 موقع عميل وخبرة في البيئات مقيدة الدخول — كالمطارات والجامعات والمجمعات التجارية — تنسق فرقنا بسلاسة على مستوى الفروع والمحافظ.",
    "Existing ductwork can be inspected for moisture, leakage, and airflow performance. Duct fabrication and duct installation are not offered.": "يمكن فحص مجاري الهواء القائمة للتحقق من الرطوبة والتسرب وأداء تدفق الهواء. لا يشمل النطاق تصنيع أو تركيب مجاري الهواء.",
    "Verified Credentials": "بيانات التسجيل المعتمدة",
    "Saudi-registered corporate standing": "وضع قانوني مسجل في المملكة",
    "Active legal registration details available for procurement review, vendor prequalification, and due diligence.": "بيانات التسجيل النظامي النشطة متاحة لمراجعة المشتريات وتأهيل الموردين.",
    "Legal Name": "الاسم النظامي",
    "Commercial Registration": "السجل التجاري",
    "Unified National No.": "الرقم الوطني الموحد",
    "Entity Type & HQ": "نوع الكيان والمقر",
    "Limited Liability Company": "شركة ذات مسؤولية محدودة",
    "Registered 27 September 2020 · Active status": "تأسست في 27 سبتمبر 2020 · حالة نشطة",
    "Saudi Business Center corporate record": "سجل المركز السعودي للأعمال",
    "Headquartered in Riyadh, Kingdom of Saudi Arabia": "المقر الرئيسي في الرياض، المملكة العربية السعودية",
    "Operational Capacity": "الطاقة التشغيلية",
    "Field teams, fleet, and spares readiness": "جاهزية الفرق الميدانية والأسطول وقطع الغيار",
    "Our service history combines mobile technical teams, stocked replacement parts, and coordinated execution across demanding operating sites.": "يجمع سجل خدماتنا بين الفرق الفنية المتنقلة وتوفر قطع الغيار والتنفيذ المنسق في المواقع التشغيلية عالية المتطلبات.",
    "Dedicated Field Fleet": "أسطول ميداني مخصص",
    "Service vehicles & mobile equipment": "مركبات الخدمة والمعدات المتنقلة",
    "Equipped maintenance vans, transport vehicles, and field-service technicians supporting branch-level visits and multi-city assignments across the Kingdom.": "مركبات صيانة مجهزة وسيارات نقل وفنيون ميدانيون لدعم زيارات الفروع والمهام متعددة المدن في أنحاء المملكة.",
    "Spares & Parts Stock": "مخزون القطع والمستلزمات",
    "Compressor & component inventory": "مخزون الضواغط والمكونات",
    "Stocked compressor spare-parts inventory and maintenance consumables to help streamline corrective repairs and approved replacement scopes.": "مخزون ضواغط بديلة ومستلزمات صيانة لدعم تسريع الإصلاحات التصحيحية ونطاقات الاستبدال المعتمدة.",
    "Multi-City Activity": "نشاط متعدد المدن",
    "Riyadh, Dammam & Jeddah reach": "انتشار في الرياض والدمام وجدة",
    "Active inspection, maintenance, and proposal coordination supporting nationwide multi-branch food-service, retail, and commercial portfolios.": "تنسيق نشط للفحص والصيانة والعروض الفنية لدعم شبكات المطاعم والتجزئة والمحافظ التجارية على مستوى المملكة.",
    "Service Availability": "إتاحة الخدمة",
    "Scope-aligned resource planning": "تخطيط موارد متوافق مع النطاق",
    "Resource allocation and service coverage are coordinated clearly around agreed technical scope, location, and each site’s access procedures.": "يُنسَّق تخصيص الموارد وتغطية الخدمة بوضوح وفق النطاق الفني المتفق عليه والموقع وإجراءات الدخول لكل منشأة.",
    "Field Archive": "الأرشيف الميداني",
    "Equipment, teams & site activity": "المعدات والفرق والعمل الميداني",
    "Selected photographs from our company field archive. Select any photo to enlarge.": "صور مختارة من الأرشيف الميداني للشركة. اضغط على أي صورة للتكبير.",
    "Field-service team": "فريق الخدمة الميدانية",
    "Technicians & site mobilization": "الفنيون والجاهزية الميدانية",
    "Maintenance vehicle & gear": "مركبة الصيانة والمعدات",
    "Mobile field support fleet": "أسطول الدعم الميداني المتنقل",
    "Compressor spare-parts stock": "مخزون قطع غيار الضواغط",
    "Corrective replacement inventory": "مخزون الاستبدال والإصلاح",
    "Industrial water-chiller service": "صيانة مبردات المياه الصناعية",
    "Central plant inspection & upkeep": "فحص وصيانة المحطات المركزية",
    "LV distribution & switchgear": "لوحات التوزيع والمفاتيح (LV)",
    "Electrical cabinet inspection": "فحص اللوحات الكهربائية",
    "MCCB & load measurement": "فحص MCCB وقياس الأحمال",
    "Breaker & phase diagnostics": "تشخيص القواطع والأطوار",
    "Landmark & Institutional Environments": "بيئات معالم ومؤسسات بارزة",
    "Selected operating environments represented in our project and service history:": "أبرز البيئات التشغيلية الموثقة ضمن سجل مشاريعنا وخدماتنا:",
    "Sectors Served": "القطاعات التي نخدمها",
    "Environments we maintain across the Kingdom": "البيئات التي نخدمها في أنحاء المملكة",
    "Our maintenance workflows adapt to high-footfall retail, cold-chain food service, controlled-access institutions, and active commercial properties.": "تتكيف إجراءات الصيانة لدينا مع متاجر التجزئة كثيفة الحركة وسلاسل الغذاء المبردة والمنشآت مقيدة الدخول والعقارات التجارية النشطة.",
    "Restaurants & Food Service": "المطاعم والخدمات الغذائية",
    "Retail & Fashion Branches": "فروع التجزئة والأزياء",
    "Malls & Lifestyle Destinations": "المجمعات التجارية والوجهات الحيوية",
    "Airports & Controlled-Access Sites": "المطارات والمواقع مقيدة الدخول",
    "Universities & Campuses": "الجامعات والحرم الجامعي",
    "Commercial Offices & Towers": "المكاتب والأبراج التجارية",
    "Hospitality & Residential Compounds": "الضيافة والمجمعات السكنية",
    "Giga-Projects & Developments": "المشاريع الكبرى والتطويرات",
    "Explore All Sectors →": "استكشف جميع القطاعات ←",
    "Explore our documented site experience": "استكشف خبرتنا الميدانية الموثقة",
    "Browse our multi-region maintenance portfolio or reach our Riyadh engineering desk directly.": "تصفّح محفظة الصيانة متعددة المناطق أو تواصل مباشرة مع مكتبنا الهندسي في الرياض.",

    // WHY US
    "Built Around Your Operations": "مصمَّمون حول عملياتكم",
    "Khubra Al Hawa Company delivers structured HVAC/R, refrigeration, electrical, and MEP maintenance—built for multi-site reliability and clear technical documentation across Saudi Arabia.": "تقدم شركة خبراء الهواء صيانة منظمة لأنظمة التكييف والتبريد والكهرباء والأنظمة الكهروميكانيكية (MEP) — بموثوقية للمواقع المتعددة وتوثيق فني واضح في المملكة.",
    "About Khubra Al Hawa": "عن شركة خبراء الهواء",
    "Connected Disciplines": "تخصصات فنية مترابطة",
    "A capable maintenance partner for complex facilities": "شريك صيانة كفء للمنشآت المعقدة",
    "01 · National Reach": "01 · انتشار وطني",
    "Five-region coverage across KSA": "تغطية خمس مناطق في المملكة",
    "Experience coordinating field service across Central, Western, Eastern, Southern, and North / North-Western regions—supporting both flagship sites and distributed branch networks.": "خبرة في تنسيق الخدمة الميدانية عبر المناطق الوسطى والغربية والشرقية والجنوبية والشمالية والشمالية الغربية للمواقع الرئيسية وشبكات الفروع.",
    "02 · Integrated Scope": "02 · نطاق متكامل",
    "Four connected technical disciplines": "أربعة تخصصات فنية مترابطة",
    "One maintenance partner covering HVAC/R (heating, ventilation, air conditioning, and refrigeration), commercial refrigeration and cold rooms, electrical distribution and controls, and MEP support.": "شريك صيانة واحد يغطي أنظمة التكييف والتبريد (HVAC/R) والتبريد التجاري وغرف التبريد والتوزيع الكهربائي والتحكم ودعم MEP.",
    "03 · Lifecycle Care": "03 · رعاية شاملة للأصول",
    "Planned and corrective maintenance": "صيانة وقائية وتصحيحية",
    "Scheduled preventive maintenance (PPM), breakdown troubleshooting, equipment replacement and rectification, diagnostics, testing, commissioning, and condition reporting under one coordinated workflow.": "صيانة وقائية مجدولة (PPM) وتشخيص أعطال واستبدال وإصلاح واختبار وتشغيل وتقارير حالة ضمن مسار عمل واحد منسق.",
    "04 · Site Discipline": "04 · انضباط ميداني",
    "Documented execution and handover": "تنفيذ وتسليم موثق",
    "Permit-aligned site access, clear root-cause diagnosis, operational verification after work is completed, and concise technical recommendations you can track across your portfolio.": "دخول متوافق مع التصاريح وتشخيص جذري واضح وتحقق تشغيلي بعد العمل وتوصيات فنية موجزة قابلة للمتابعة.",
    "How We Work": "منهجية العمل",
    "A disciplined five-step maintenance workflow": "مسار صيانة منضبط من خمس خطوات",
    "Clear technical checkpoints from initial site survey to final handover record.": "نقاط تحقق فنية واضحة من المعاينة الأولية حتى سجل التسليم النهائي.",
    "Survey": "المعاينة",
    "Inspect site access, equipment layout, operating environment, and asset condition.": "فحص دخول الموقع وتوزيع المعدات وبيئة التشغيل وحالة الأصول.",
    "Diagnose": "التشخيص",
    "Identify root-cause faults, airflow or electrical issues, and practical repair options.": "تحديد الأسباب الجذرية للأعطال ومشكلات تدفق الهواء أو الكهرباء وخيارات الإصلاح العملية.",
    "Execute": "التنفيذ",
    "Carry out planned servicing, corrective repair, or replacement work safely on site.": "تنفيذ الصيانة المجدولة أو الإصلاح التصحيحي أو الاستبدال بأمان داخل الموقع.",
    "Test": "الاختبار",
    "Verify operating temperatures, pressures, electrical balance, and system stability.": "التحقق من درجات الحرارة والضغوط والتوازن الكهربائي واستقرار النظام.",
    "Report": "التقرير",
    "Deliver documented findings, completed actions, and clear recommendations at handover.": "تسليم النتائج الموثقة والأعمال المنفذة والتوصيات الواضحة عند التسليم.",
    "Procurement & FM Fit": "ملاءمة المشتريات وإدارة المرافق",
    "Practical advantages for operating teams": "مزايا عملية لفرق التشغيل",
    "Clear boundaries, realistic commitments, and direct engineering communication from our Riyadh headquarters.": "حدود نطاق واضحة والتزامات واقعية وتواصل هندسي مباشر من مقرنا في الرياض.",
    "Scope Clarity": "وضوح النطاق",
    "Honest boundaries upfront": "حدود عمل صريحة منذ البداية",
    "We inspect existing ductwork for moisture, leakage, and airflow performance, and clearly state that duct fabrication and installation are not offered—eliminating scope surprises during tendering.": "نفحص مجاري الهواء القائمة للرطوبة والتسرب وتدفق الهواء، ونوضح صراحةً عدم تقديم تصنيع أو تركيب المجاري لتفادي أي مفاجآت في المناقصات.",
    "Controlled Access": "الدخول المقيد",
    "Experience in demanding sites": "خبرة في المواقع عالية المتطلبات",
    "Our documented portfolio spans airports, university campuses, major shopping malls, residential compounds, and commercial developments requiring structured passes, scheduling, and coordination.": "تمتد خبرتنا الموثقة إلى المطارات والجامعات والمجمعات التجارية والسكنية والتطويرات التي تتطلب تصاريح وجدولة وتنسيقاً دقيقاً.",
    "Direct Desk": "مكتب مباشر",
    "Single point of coordination": "نقطة تنسيق واحدة",
    "Work directly with our Riyadh team for multi-branch surveys, quotations, and vendor registration—backed by active registration (CR 1010656386; UNN 7006766229).": "تواصل مباشرة مع فريقنا في الرياض لمعاينة الفروع والعروض وتسجيل الموردين — بدعم سجل نشط (1010656386؛ الرقم الموحد 7006766229).",
    "Procurement Readiness": "جاهزية المشتريات والتأهيل",
    "Backed by verifiable field & corporate records": "مدعوم بسجلات ميدانية ومؤسسية قابلة للتحقق",
    "Available records can be shared for vendor registration, tender submissions, prequalification reviews, and ongoing branch oversight.": "تتوفر السجلات للمشاركة عند تسجيل الموردين والمناقصات والتأهيل المسبق ومتابعة الفروع.",
    "01 · PPM Tracking": "01 · متابعة PPM",
    "PPM reports & branch schedules": "تقارير وجداول الصيانة الوقائية",
    "Branch-level preventive maintenance checklists, completed-work notes, defect observations, and traceable service history.": "قوائم فحص الصيانة الوقائية على مستوى الفرع وملاحظات الأعمال المنفذة والعيوب وسجل خدمة قابل للتتبع.",
    "02 · Site Access": "02 · تصاريح الدخول",
    "Work permits & airport passes": "تصاريح العمل وبطاقات المطارات",
    "Experience coordinating permit-to-work procedures, mall access approvals, Royal Commission permits, and airport passes.": "خبرة في تنسيق تصاريح العمل وموافقات المجمعات وتصاريح الهيئة الملكية وبطاقات المطارات.",
    "03 · Risk & Safety": "03 · المخاطر والسلامة",
    "RAMS & risk-assessment records": "سجلات RAMS وتقييم المخاطر",
    "Method statements and risk-assessment documentation supporting controlled execution in project and institutional environments.": "بيانات طرق العمل وتقييمات المخاطر لدعم التنفيذ المنضبط في المشاريع والبيئات المؤسسية.",
    "04 · Evidence Trail": "04 · سجل الإثباتات",
    "Service tickets & completion proof": "تذاكر الخدمة وإثباتات الإنجاز",
    "Helpdesk service tickets, geotagged site photos where required, and before-and-after completion evidence for every assignment.": "تذاكر الخدمة والصور الميدانية الموثقة جغرافياً عند الطلب وإثباتات قبل وبعد لكل مهمة.",
    "05 · Technical Clarity": "05 · وضوح فني",
    "Inspection & condition reports": "تقارير الفحص والحالة الفنية",
    "Detailed findings covering cooling, electrical balance, existing-duct moisture and leakage, plus prioritized rectification scopes.": "نتائج مفصلة تشمل التبريد والتوازن الكهربائي ورطوبة وتسرب المجاري القائمة ونطاقات الإصلاح حسب الأولوية.",
    "06 · Corporate Standing": "06 · الوضع القانوني",
    "Official registration documents": "وثائق التسجيل الرسمية",
    "Active CR (1010656386), Unified National No. (7006766229), VAT, and National Address records available on request.": "السجل التجاري النشط (1010656386) والرقم الموحد (7006766229) وضريبة القيمة المضافة والعنوان الوطني متاحة عند الطلب.",
    "Clear Deliverables": "مخرجات واضحة",
    "What facility teams receive from every service visit": "ما تستلمه فرق المرافق بعد كل زيارة خدمة",
    "Before & During Work": "قبل العمل وأثناءه",
    "Structured site entry": "دخول موقع منظم",
    "Access & permit-to-work coordination": "تنسيق الدخول وتصاريح العمل",
    "Visual equipment inspection & fault isolation": "فحص بصري للمعدات وعزل الأعطال",
    "Baseline operating readings & abnormal checks": "قراءات تشغيل مرجعية ورصد الحالات غير الطبيعية",
    "Post-Work Verification": "التحقق بعد العمل",
    "Operational testing": "الاختبار التشغيلي",
    "Temperature, pressure & airflow verification": "التحقق من الحرارة والضغط وتدفق الهواء",
    "Control sequence, relay & safety checks": "فحص تسلسل التحكم والمرحلات ووسائل الحماية",
    "Electrical load & current measurements": "قياسات الأحمال والتيار الكهربائي",
    "Handover Record": "سجل التسليم",
    "Actionable documentation": "توثيق عملي قابل للتنفيذ",
    "Completed-work notes & defect observations": "ملاحظات الأعمال المنفذة ورصد الملاحظات",
    "Before-and-after site evidence where required": "إثباتات مصورة قبل وبعد عند الحاجة",
    "Priority recommendations & branch history": "توصيات ذات أولوية وسجل تاريخي للفرع",
    "Discuss your maintenance requirements": "ناقش متطلبات الصيانة الخاصة بمنشأتك",
    "Speak with Khubra Al Hawa Company about your facilities, service scope, and regional locations.": "تحدث مع شركة خبراء الهواء حول منشآتكم ونطاق الخدمة ومواقعكم الإقليمية.",

    // SERVICES
    "Engineering Services": "الخدمات الهندسية",
    "Structured HVAC/R, refrigeration, electrical and MEP maintenance scopes supported by Khubra Al Hawa Company across Saudi Arabia.": "نطاقات صيانة منظمة لأنظمة التكييف والتبريد والكهرباء وMEP تقدمها شركة خبراء الهواء في المملكة العربية السعودية.",
    "Explore Disciplines": "استكشف التخصصات",
    "Interactive Explorer": "المستكشف التفاعلي",
    "Select a technical discipline": "اختر تخصصاً فنياً",
    "Commercial Air Conditioning & Chillers": "التكييف التجاري ومبردات المياه",
    "Refrigeration & Cold Rooms": "التبريد وغرف التبريد",
    "Electrical Distribution & Controls": "التوزيع الكهربائي والتحكم",
    "Testing, Commissioning & Reporting": "الاختبار والتشغيل والتقارير",
    "Need a site survey or quotation?": "هل تحتاج إلى معاينة موقع أو عرض سعر؟",
    "Share your equipment list, branch count and city for a structured technical response.": "شاركنا قائمة المعدات وعدد الفروع والمدينة للحصول على استجابة فنية منظمة.",
    "HVAC/R & Air Conditioning Maintenance": "صيانة التكييف والتبريد HVAC/R",
    "Chiller Maintenance": "صيانة مبردات المياه (Chillers)",
    "VRF & VRV Systems": "أنظمة VRF وVRV",
    "Commercial Refrigeration": "التبريد التجاري",
    "Cold Rooms & Freezers": "غرف التبريد والتجميد",
    "Electrical Systems & Controls": "الأنظمة الكهربائية والتحكم",
    "MEP & Engineering Support": "دعم الأنظمة الكهروميكانيكية MEP",
    "Planned Preventive Maintenance (PPM)": "الصيانة الوقائية المجدولة (PPM)",
    "Corrective Maintenance": "الصيانة التصحيحية",
    "Technical Diagnostics": "التشخيص الفني",
    "Equipment Inspection & Reporting": "فحص المعدات والتقارير",

    // PROJECTS
    "Documented Experience": "خبرات موثقة",
    "Structured maintenance records across major retail, airport, university, commercial and compound environments in Saudi Arabia.": "سجلات صيانة منظمة عبر أبرز مواقع التجزئة والمطارات والجامعات والمجمعات التجارية والسكنية في المملكة.",
    "Explore All 16 Sites": "استكشف المواقع الـ 16",
    "Explore All 16 Sites →": "استكشف المواقع الـ 16 ←",
    "Documented Environments": "بيئات موثقة",
    "Core Technical Scopes": "نطاقات فنية أساسية",
    "Permits & Service Tickets": "تصاريح وتذاكر خدمة",
    "Selected Environments": "بيئات مختارة",
    "Demanding sites across the Kingdom": "مواقع عالية المتطلبات في أنحاء المملكة",
    "Click any highlighted region card below to explore the interactive 16-site archive.": "اختر أي بطاقة منطقة لاستعراض الأرشيف التفاعلي للمواقع الـ 16.",
    "Full Archive": "الأرشيف الكامل",
    "Filter all 16 documented environments": "تصفية المواقع الـ 16 الموثقة",
    "Browse by technical discipline or Saudi region in card grid or compact list view.": "تصفّح حسب التخصص الفني أو المنطقة في عرض شبكي أو قائمة مدمجة.",
    "All Services": "جميع الخدمات",
    "HVAC/R": "التكييف والتبريد",
    "Refrigeration / Cold Rooms": "التبريد / غرف التبريد",
    "Inspection / Ventilation": "الفحص / التهوية",
    "All Regions": "جميع المناطق",
    "Central": "الوسطى",
    "Western": "الغربية",
    "Eastern": "الشرقية",
    "Southern": "الجنوبية",
    "North / NW": "الشمال / شمال غرب",
    "Clear filters": "مسح التصفية",
    "Grid": "شبكة",
    "List": "قائمة",
    "Planning Maintenance Across Multiple Sites?": "هل تخطط للصيانة عبر عدة مواقع؟",
    "Speak with our Riyadh engineering team regarding preventive schedules, site inspections or corrective scopes across Saudi Arabia.": "تحدث مع فريقنا الهندسي في الرياض حول الجداول الوقائية والمعاينات الميدانية والنطاقات التصحيحية.",
    "Discuss a Project": "ناقش مشروعك",

    // COVERAGE
    "Nationwide Coverage": "تغطية وطنية شاملة",
    "Documented projects, service tickets and multi-branch networks across five regions of Saudi Arabia. Specific scope and resource availability vary by location.": "مشاريع موثقة وتذاكر خدمة وشبكات فروع متعددة عبر خمس مناطق في المملكة. يختلف النطاق وتوفر الموارد حسب الموقع.",
    "Explore Interactive Map": "استكشف الخريطة التفاعلية",
    "Explore Interactive Map →": "استكشف الخريطة التفاعلية ←",
    "Reset View": "إعادة الضبط",
    "↺ Reset View": "↺ إعادة الضبط",
    "Riyadh HQ": "المقر الرئيسي · الرياض",
    "Regional Hub": "مركز إقليمي",
    "Click any city or region tab": "اختر أي مدينة أو منطقة",
    "Central Region": "المنطقة الوسطى",
    "Riyadh & Regional Networks": "الرياض والشبكات الإقليمية",
    "Western Region": "المنطقة الغربية",
    "Jeddah, Makkah, Madinah & Coast": "جدة ومكة والمدينة والساحل",
    "Eastern Region": "المنطقة الشرقية",
    "Dammam, Dhahran & Industrial Cities": "الدمام والظهران والمدن الصناعية",
    "Southern & Northern": "الجنوب والشمال",
    "Southern, Northern & North-Western": "المناطق الجنوبية والشمالية والشمالية الغربية",

    // INDUSTRIES
    "Operational maintenance tailored to high-footfall retail, cold-chain food service, controlled-access institutions and industrial facilities across Saudi Arabia.": "صيانة تشغيلية مصممة لمتاجر التجزئة والخدمات الغذائية المبردة والمنشآت مقيدة الدخول والمرافق الصناعية في المملكة.",
    "Explore 8 Sectors": "استكشف القطاعات الثمانية",
    "Explore 8 Sectors →": "استكشف القطاعات الثمانية ←",
    "Discuss Your Sector": "ناقش قطاعك",
    "Sector Experience": "خبرة القطاعات",
    "Eight operating environments across Saudi Arabia": "ثماني بيئات تشغيلية في المملكة",
    "Hover, focus or select any sector to inspect the maintenance scope we deliver.": "مرّر المؤشر أو اختر أي قطاع لاستعراض نطاق الصيانة الذي نقدمه.",
    "Restaurants & food service": "المطاعم والخدمات الغذائية",
    "Retail & fashion": "التجزئة والأزياء",
    "Airports & catering": "المطارات والتموين الجوي",
    "Universities & campuses": "الجامعات والحرم الجامعي",
    "Healthcare": "الرعاية الصحية",
    "Industrial facilities": "المنشآت الصناعية",
    "Commercial compounds": "المجمعات التجارية والسكنية",
    "Malls & lifestyle destinations": "المجمعات والوجهات الحيوية",
    "Explore Related Service →": "استكشف الخدمة المرتبطة ←",

    // CONTACT
    "Direct Engineering Desk · Riyadh": "المكتب الهندسي المباشر · الرياض",
    "Connect With Us": "تواصل معنا",
    "Discuss preventive maintenance, corrective repairs, inspections, quotations or vendor registration directly with our engineering team in Riyadh.": "ناقش الصيانة الوقائية والإصلاحات التصحيحية والفحوصات والعروض أو تسجيل الموردين مباشرة مع فريقنا الهندسي في الرياض.",
    "Start an Enquiry": "ابدأ استفسارك",
    "Direct Email": "البريد المباشر",
    "Phone / WhatsApp": "الهاتف / واتساب",
    "Headquarters": "المقر الرئيسي",
    "Company Contact": "بيانات التواصل",
    "Khubra Al Hawa Company · Equipment Maintenance": "شركة خبراء الهواء · لصيانة المعدات",
    "Email": "البريد الإلكتروني",
    "Before You Send": "قبل الإرسال",
    "Helpful details for scoping": "تفاصيل تساعد في تسعير النطاق",
    "Site city, facility type and single or multi-branch count.": "مدينة الموقع ونوع المنشأة وعدد الفروع.",
    "Equipment category (HVAC/R, cold rooms, electrical or MEP).": "فئة المعدات (HVAC/R أو غرف التبريد أو الكهرباء أو MEP).",
    "Whether you need PPM, repair, inspection or vendor registration.": "هل المطلوب صيانة وقائية أم إصلاح أم فحص أم تسجيل مورد.",
    "National Footprint": "الانتشار الوطني",
    "5 Regions · 587+ Locations": "5 مناطق · +587 موقعاً",
    "Central, Western, Eastern, Southern & North / NW coverage across Saudi Arabia.": "تغطية الوسطى والغربية والشرقية والجنوبية والشمال والشمال الغربي.",
    "Quotation & Survey Request": "طلب عرض سعر ومعاينة",
    "Send Your Project Requirements": "أرسل متطلبات مشروعك",
    "Pick a quick topic or fill in your site details, city and service scope below.": "اختر موضوعاً سريعاً أو أدخل تفاصيل موقعك والمدينة ونطاق الخدمة أدناه.",
    "PPM Schedule": "جدول PPM",
    "HVAC/R Maintenance": "صيانة HVAC/R",
    "Cold Rooms / Freezers": "غرف التبريد / التجميد",
    "Electrical & Controls": "الكهرباء والتحكم",
    "Inspection": "فحص فني",
    "Full name *": "الاسم الكامل *",
    "Company name *": "اسم الشركة *",
    "Business email *": "البريد الإلكتروني للعمل *",
    "Contact number": "رقم التواصل",
    "City *": "المدينة *",
    "Service category": "فئة الخدمة",
    "Project description *": "وصف المشروع *",
    "Send Message": "إرسال الرسالة",
    "We’ll review your request and follow up with you.": "سنراجع طلبك ونتواصل معك.",
    "After You Reach Out": "بعد تواصلك معنا",
    "A clear, documented follow-up": "متابعة واضحة وموثقة",
    "Scope Review": "مراجعة النطاق",
    "Our engineering team checks your city, facility environment and requested technical discipline against our maintenance capabilities.": "يراجع فريقنا الهندسي مدينتك وبيئة المنشأة والتخصص المطلوب وفق قدرات الصيانة لدينا.",
    "Technical Coordination": "التنسيق الفني",
    "Where needed, we align on site inspection requirements, equipment checklists and access permit coordination before quoting.": "عند الحاجة ننسق متطلبات معاينة الموقع وقوائم المعدات وتصاريح الدخول قبل تقديم العرض.",
    "Proposal & Next Steps": "العرض والخطوات التالية",
    "You receive a clear quotation or vendor registration follow-up with clearly defined service boundaries and scope.": "تستلم عرض سعر واضحاً أو متابعة لتسجيل المورد بحدود خدمة ونطاق محددين بوضوح.",

    // PRIVACY
    "How Khubra Al Hawa Company handles website enquiry details and local preferences.": "كيف تتعامل شركة خبراء الهواء مع بيانات استفسارات الموقع والتفضيلات المحلية.",
    "01 · Enquiries": "01 · الاستفسارات",
    "Information you share with us": "المعلومات التي تشاركها معنا",
    "When you submit an enquiry through our contact page, we collect the details you provide—such as your name, company, email, phone number, city, service category and message—to review and respond to your request.": "عند إرسال استفسار عبر صفحة التواصل، نجمع البيانات التي تدخلها — مثل الاسم والشركة والبريد والهاتف والمدينة وفئة الخدمة والرسالة — لمراجعة طلبك والرد عليه.",
    "02 · Record Storage": "02 · حفظ السجلات",
    "Private engineering review": "مراجعة هندسية خاصة",
    "Depending on how the website is hosted, enquiries are stored in the company’s own enquiry system or processed through Netlify Forms. Our hosting and form providers process submissions for us so the company can review and respond. We do not sell enquiry data to advertisers.": "بحسب استضافة الموقع، تُحفظ الاستفسارات في نظام الشركة أو عبر Netlify Forms لمراجعتها والرد عليها. نحن لا نبيع بيانات الاستفسارات للمعلنين.",
    "03 · Preferences": "03 · التفضيلات",
    "Display preferences": "تفضيلات العرض",
    "This website sets no third-party advertising cookies. Your English or Arabic language selection is saved locally in your browser so pages retain your chosen layout direction.": "لا يستخدم هذا الموقع ملفات تعريف ارتباط إعلانية من أطراف ثالثة. يُحفظ اختيار اللغة محلياً في متصفحك فقط للحفاظ على اتجاه العرض المفضل.",
    "04 · Contact": "04 · التواصل",
    "Access or removal requests": "طلبات الوصول أو الحذف",
    "our contact page": "صفحة اتصل بنا"
  };

  const PLACEHOLDERS = {
    "Riyadh, Jeddah, Dammam": "الرياض، جدة، الدمام",
    "Describe site type, equipment, city/branch count and required scope.": "اذكر نوع المنشأة والمعدات والمدينة أو عدد الفروع والنطاق المطلوب.",
    "Jump to page, service, CR, phone or action…": "انتقل إلى صفحة أو خدمة أو سجل أو إجراء…"
  };

  const origText = new WeakMap();
  const origHtml = new WeakMap();
  const origPlaceholder = new WeakMap();
  const origTitle = document.title;

  function norm(s) {
    return (s || "").replace(/\s+/g, " ").trim();
  }

  function apply(isAr) {
    if (isAr) {
      if (TITLES[origTitle]) document.title = TITLES[origTitle];
    } else {
      document.title = origTitle;
    }

    // Handle split-letter hero titles cleanly so Arabic shapes properly
    document.querySelectorAll(".js-paths-title, #contactPathsTitle").forEach((el) => {
      if (!origHtml.has(el)) {
        origHtml.set(el, el.innerHTML);
      }
      const rawKey = norm(el.dataset.rawTitle || el.getAttribute("aria-label") || el.textContent);
      if (isAr && EXACT[rawKey]) {
        el.textContent = EXACT[rawKey];
        el.setAttribute("aria-label", EXACT[rawKey]);
      } else if (!isAr) {
        el.innerHTML = origHtml.get(el);
        if (rawKey) el.setAttribute("aria-label", rawKey);
      }
    });

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "CODE" || tag === "SVG" || parent.closest("svg")) {
          return NodeFilter.FILTER_REJECT;
        }
        if (parent.closest("[data-i18n]") || parent.closest(".js-paths-title, #contactPathsTitle") || parent.classList.contains("brand-sub")) {
          return NodeFilter.FILTER_REJECT;
        }
        const t = norm(node.nodeValue);
        if (!t || t.length < 2) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    let node;
    while ((node = walker.nextNode())) {
      if (!origText.has(node)) {
        origText.set(node, node.nodeValue);
      }
      const rawOrig = origText.get(node);
      const key = norm(rawOrig);
      if (isAr && EXACT[key]) {
        const lead = rawOrig.match(/^\s*/)[0];
        const trail = rawOrig.match(/\s*$/)[0];
        node.nodeValue = lead + EXACT[key] + trail;
      } else if (!isAr) {
        node.nodeValue = rawOrig;
      }
    }

    document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((el) => {
      if (!origPlaceholder.has(el)) {
        origPlaceholder.set(el, el.getAttribute("placeholder") || "");
      }
      const op = origPlaceholder.get(el);
      if (isAr && PLACEHOLDERS[op]) el.setAttribute("placeholder", PLACEHOLDERS[op]);
      else if (!isAr) el.setAttribute("placeholder", op);
    });
  }

  window.KAH_I18N_AR_PACK = { apply, exact: EXACT };
})();
