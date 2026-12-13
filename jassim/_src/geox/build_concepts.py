# Builds items_map.json and concepts.json from out_*.json (manual concept clustering).
import json, glob, re, os
from collections import OrderedDict, defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
ORDER = ['2016-2017', '2017-2018', '2018-2019', '2019-2020', 'T2-old', 'farwaniya-quiz',
         '2021-2022', '2022-2023', '2023-2024', '2025-2026']
QUIZ = {'farwaniya-quiz'}

# id | lesson | concept (Arabic) | course source: b=bold definition, k=key point/علّل, x=slide text, q=slide/lesson quiz, -=not in current course
CONCEPTS_TXT = """
L0.star_mass_fate|0|مصير النجم ومدة حياته تتحدد بكتلته|-
L0.supernova|0|المستعر الأعظم (السوبرنوفا): انفجار النجم الكثيف ذي الكتلة الكبيرة|-
L0.historical_geo|0|تعريف الجيولوجيا التاريخية|b
L0.geology_meaning|0|معنى كلمة جيولوجيا: علم الأرض|k
L0.density_center|0|كثافة مواد الأرض تزداد كلما اتجهنا نحو المركز|k
L0.hubble_types|0|أنواع المجرات حسب تصنيف هابل (حلزونية، إهليلجية...)|-
L0.nebula_types|0|نوعا السدم: قديمة (هيدروجين وهيليوم) وحديثة من انفجار النجوم (عناصر ثقيلة)|-
L0.nebula_def|0|تعريف السدم|-
L0.nebula_shapes|0|أشكال السدم (رأس الحصان، السرطان، الجبار)|-
L0.sciences_map|0|علاقة الجيولوجيا بالعلوم الأخرى (الخريطة الذهنية/المخطط السهمي)|x
L0.atm_origin|0|سبب تكون الغلاف الغازي الأولي: غازات من البراكين وتصدعات القشرة|x
L0.atm_components|0|مكونات الغلاف الغازي الأولي (بخار ماء، CO2، ميثان) والأكسجين ليس منها|k
L0.sun_lifecycle|0|دورة حياة نجم متوسط الحجم (الشمس)|-
L0.galaxy_def|0|تعريف المجرة|-
L0.uniformitarianism|0|مبدأ الوتيرة الواحدة: الحاضر مفتاح الماضي|b
L0.heating_causes|0|أسباب ارتفاع حرارة الأرض بعد أن كانت باردة صلبة|k
L0.cosmic_egg|0|البيضة الكونية: كتلة غازية عظيمة الكثافة نشأ منها الكون|-
L0.hubble_receding|0|تباعد المجرات وتراجعها (هابل)|-
L0.radiometric_age|0|تحديد عمر الأرض لأول مرة بالطريقة الإشعاعية|k
L0.earth_layers|0|القطاع الداخلي للأرض (القشرة على الرسم)|x
L0.black_holes|0|الثقوب السوداء: جاذبية هائلة تجذب الضوء وكل ما يقترب منها|-
L0.star_def|0|تعريف النجم|-
L0.tamayuz|0|تعريف التمايز|b
L0.star_death_paths|0|مراحل موت النجوم: عملاق أحمر←نوفا، عملاق أحمر ضخم←سوبرنوفا|-
L0.white_dwarf|0|القزم الأبيض: ما يتبقى من النجم المتوسط بعد موته|-
L0.star_from_nebula|0|تكون النجم من السديم|-
L0.cloud_eddies|0|علّل: تكون دوامات صغيرة داخل سحابة الغبار|k
L0.stars_building_blocks|0|النجوم اللبنات الأساسية لبناء الكون|-
L0.orion_arm|0|موقع المجموعة الشمسية: ذراع الجبار في درب التبانة|-
L0.nearest_galaxies|0|أقرب المجرات: المرأة المسلسلة وسحابتا ماجلان|-
L0.two_branches|0|مجالا الجيولوجيا: الفيزيائية والتاريخية|x
L0.physical_geo|0|تعريف الجيولوجيا الفيزيائية|b
L0.physical_first|0|تُدرس الجيولوجيا الفيزيائية قبل تاريخ الأرض|k
L0.yellow_star|0|مرحلة النضج في حياة النجم: النجم الأصفر|-
L0.dust_cloud_theory|0|نظرية سحابة الغبار (الكواكب الأولية) لنشأة المجموعة الشمسية|b
L0.red_giant|0|شيخوخة النجم: العملاق الأحمر|-
L1.transparency_pure|1|الشفافية تظهر واضحة في المعادن النقية|-
L1.mineral_or_not|1|تطبيق شروط المعدن: الثلج معدن؛ البرد والسكر والألماس الصناعي ليست معادن|k
L1.unit_cell|1|الوحدة البنائية: أصغر جزء في البلورة له صفاتها الكاملة|k
L1.amber_organic|1|الكهرمان حجر كريم عضوي (إفرازات صمغية للأشجار)|k
L1.gems|1|الأحجار الكريمة الثمينة وشبه الثمينة (الياقوت ثمين، المالاكيت شبه ثمين)|-
L1.sulfur_resinous|1|الكبريت: بريق صمغي ولون أصفر|x
L1.willemite_green|1|التضوء: الويليميت يتضوء بالأخضر الساطع|x
L1.calcite_red|1|التضوء: الكالسيت يتضوء بالأحمر|x
L1.quartz_purple|1|الكوارتز البنفسجي (الأميثيست) من شوائب أكاسيد المنجنيز|x
L1.luster_types|1|أنواع البريق مع مثال لكل نوع|x
L1.color_impurities|1|اللون غير كافٍ لتمييز المعدن بسبب الشوائب|q
L1.gold|1|الذهب معدن نفيس وليس حجراً كريماً|-
L1.luster_def|1|تعريف البريق|b
L1.fluor_phosph|1|التفلر والتفسفر: وجه الشبه والاختلاف|x
L1.mineraloids_def|1|تعريف أشباه المعادن|b
L1.opal|1|الأوبال شبه معدن (غير متبلور)|x
L1.galena_metallic|1|الجالينا بريقها فلزي (التلك والألماس والكبريت لافلزي)|x
L1.streak_def|1|تعريف المخدش: لون مسحوق المعدن|b
L1.talc_pearly|1|التلك بريقه لؤلؤي|x
L1.transparency_def|1|تعريف الشفافية|b
L1.luminescence_def|1|التضوء: لون الضوء الناتج يختلف عن لون المعدن الأصلي|b
L1.hematite_submetallic|1|الهيماتيت بريقه شبه فلزي|x
L2.tourmaline|2|التورمالين: تتولد عليه شحنات كهربائية بالحرارة (قياس الحرارة العالية)|k
L2.nonsilicate_classes|2|الأكاسيد والهاليدات معادن لاسيليكاتية|x
L2.tenacity_def|2|تعريف المتانة|b
L2.interfacial_angle|2|الزاوية بين الوجهية: تعريفها وتحديدها على الرسم|x
L2.crystal_external|2|الخواص الخارجية للبلورة: الأوجه والحواف والزوايا (تعداد/رسم)|x
L2.hardness_factors|2|عوامل صلادة المعدن: نوع الرابطة ووجود الهيدروكسيل أو الماء|k
L2.quartz_property|2|صفة مميزة للكوارتز (شفاف، مكسر محاري، كهرباء ضغطية)|x
L2.crystalline_amorphous|2|المادة المتبلرة وغير المتبلرة (ترتيب الذرات، الوحدة البنائية، الانفصام)|b
L2.synthetic_lines|2|خطوط النمو الداخلية المستقيمة تدل على معدن مصنع|-
L2.specific_gravity|2|تعريف الوزن النوعي|b
L2.quartz_no_cleavage|2|الكوارتز بلا انفصام لقوة تماسك جزيئاته|k
L2.angle_constant|2|الزاوية بين الوجهية ثابتة للمعدن مهما تغير حجم البلورة|x
L2.fracture_def|2|تعريف المكسر|b
L2.crystal_edge|2|الحافة البلورية: خط تلاقي وجهين متجاورين|x
L2.solid_angle|2|الزاوية المجسمة: تلاقي أكثر من وجهين|x
L2.tenacity_vs_hardness|2|الفرق بين المتانة والصلادة|b
L2.silicate_tetrahedron|2|التركيب البنائي للسيليكات: رباعي أوجه السيليكا|-
L2.pyrite_smell|2|البيريت تنتج منه رائحة الكبريت عند حكه|x
L2.arsenopyrite_garlic|2|الأرسينوبيريت رائحته تشبه الثوم عند حكه|x
L2.mica_elastic|2|الميكا مرنة: تنثني وتعود لشكلها|x
L2.halite_brittle|2|الهاليت هش لروابطه الأيونية (والنحاس لين لروابطه الفلزية)|x
L2.fracture_types|2|أنواع المكسر: الكوارتز محاري والأسبستوس ليفي|x
L2.goniometer|2|جونيومتر التماس لقياس الزاوية بين الوجهية|x
L2.cleavage_def|2|الانفصام: انفصال المعدن على مستويات محددة منتظمة|b
L2.cleavage_inverse|2|الانفصام يتناسب عكسياً مع قوة الرابطة|k
L2.halite_salty|2|الهاليت يُميَّز بطعمه المالح|x
L2.internal_structure|2|عوامل البناء الداخلي للبلورة: الترتيب الفراغي وطبيعة الروابط|k
L2.calcite_double|2|الكالسيت: انكسار مزدوج للضوء|x
L2.talc_soapy|2|التلك ملمسه صابوني|x
L2s.rotation_axes|2s|محاور التماثل الدورانية: ثنائي 180°، ثلاثي 120°، رباعي 90°، سداسي 60°|x
L2s.center|2s|تعريف مركز التماثل|x
L2s.symmetry_def|2s|تعريف التماثل البلوري|x
L2s.crystal_size|2s|اختلاف أحجام البلورات باختلاف ظروف التبلور|k
L2s.halite_9|2s|الهاليت له 9 مستويات تماثل|k
L2s.albite_no_plane|2s|الألبيت (والأوكسينيت) بلا مستوى تماثل|k
L2s.crystal_axes|2s|المحاور البلورية لتصنيف المعادن إلى فصائل بلورية|-
L3.texture_examples|3|أمثلة الأنسجة: الجرانيت خشن، الأوبسيديان زجاجي|x
L3.form_dike|3|أشكال الصخور النارية على الرسم: السد|x
L3.form_lopolith|3|أشكال الصخور النارية على الرسم: اللوبوليث|x
L3.form_laccolith|3|أشكال الصخور النارية على الرسم: اللاكوليث|x
L3.form_batholith|3|أشكال الصخور النارية على الرسم: الباثوليث|x
L3.form_sill|3|أشكال الصخور النارية على الرسم: القاطع|x
L3.felsic_mafic|3|لون الصخور النارية ووزنها النوعي: الفلسية فاتحة خفيفة والمافية داكنة ثقيلة|x
L3.glassy_origin|3|النسيج الزجاجي: تبريد سريع جداً للحمم (صخور بركانية)|x
L3.bowen_naming|3|تسمية السلسلة غير المتواصلة (معادن مختلفة) والمتواصلة (متشابهة)|k
L3.bowen_750|3|صخر يتكون عند أقل حرارة في سلسلة باون (~750°م): الجرانيت/الريوليت|-
L3.dark_silicates|3|السيليكات الداكنة (مجموعة الأوجيت...): غنية بالحديد والمغنيسيوم قليلة السيليكا فهي داكنة وثقيلة|x
L3.olivine_quartz|3|لا يجتمع الأوليفين والكوارتز في صخر ناري واحد|-
L3.peridotite_minerals|3|البريدوتيت: أوليفين وبيروكسين|-
L3.bowen_last_quartz|3|آخر معدن يتبلور في سلسلة باون: الكوارتز|q
L3.pegmatite_size|3|العامل الأكثر تأثيراً على حجم بلورات البجماتيت|-
L3.texture_def|3|تعريف النسيج: حجم وشكل وترتيب البلورات|b
L3.slow_cooling|3|التبريد البطيء للصهارة: بلورات كبيرة قليلة (الصخور الجوفية)|x
L3.bowen_first_olivine|3|أول معدن يتبلور في السلسلة غير المتواصلة: الأوليفين|q
L3.texture_factors|3|عوامل تكون أنسجة الصخور النارية: معدل التبريد، السيليكا، الغازات|k
L3.magma_def|3|الصهارة: المادة الأم للصخور النارية|x
L3.bowen_continuous|3|السلسلة المتواصلة: بلاجيوكليز غني بالكالسيوم أولاً ثم غني بالصوديوم آخراً|x
L3.pumice|3|البيومس: نسيج إسفنجي من فقاعات الغاز|x
L3.bowen_members|3|معادن السلسلتين: الألبيت من المتواصلة والأوليفين والبيروكسين والأمفيبول من غير المتواصلة|x
L3.volcanic_intrusive|3|تكون الصخور النارية البركانية (سطحية) والجوفية (متداخلة)|x
L3.peles_hair|3|شعر بيلي: جدائل زجاج بركاني|k
L3.peridotite_mantle|3|البريدوتيت المكون الأساسي للوشاح العلوي|x
L3.magmatic_diff|3|يمكن الحصول على صخور فلسية ومافية من ماجما واحدة|x
L3.obsidian_arrows|3|الأوبسيديان لرؤوس الأسهم: مكسر محاري حاد|k
L4.chemical_rocks|4|تمييز الصخور الرسوبية الكيميائية (الجيري، الدولوميت، الترافرتين) عن الفتاتية والعضوية|x
L4.env_coral|4|الرواسب المرجانية: بيئة دافئة (بحر ضحل دافئ)|x
L4.flint|4|الصوان (الفلنت/الشيرت): صخر رسوبي سليسي من سيليكا دقيقة التبلور|x
L4.travertine|4|الترافرتين: حجر جيري حول الفوارات والينابيع الحارة|x
L4.bed_def|4|تعريف الطبقة الصخرية|-
L4.ripple|4|علامات النيم: التيارية غير متماثلة وتحدد اتجاه التيار، والتذبذبية متماثلة من الأمواج|x
L4.uses|4|استخدامات الصخور الرسوبية (الكلسية، الطينية، الملحية)|k
L4.regression|4|الانحسار (التراجع) والطغيان البحري: الحركة المسببة ونوع الرواسب|x
L4.grain_size|4|حجم الحبيبات هو المعيار الأولي لتمييز الصخور الفتاتية|q
L4.guano|4|الجوانو: صخر فوسفاتي من روث الطيور البحرية|x
L4.clastic_components|4|المعادن الطينية والكوارتز أهم مكونات الفتاتية (الكوارتز مقاوم للتجوية)|k
L4.coal|4|الفحم الحجري: من بقايا نباتات المستنقعات|x
L4.dolomite|4|الدولوميت أثقل وأقسى من الحجر الجيري|x
L4.env_evaporites|4|بيئة المتبخرات (جبس، أنهيدريت، ملح): بحار مغلقة حارة أو صحراء|x
L4.oolitic|4|الحجر الجيري البطروخي (الأوليتي): كريات ملتحمة|x
L4.graded|4|التطبق المتدرج: الخشن أسفل والناعم أعلى|x
L4.formation|4|نشأة الصخور الرسوبية: تجوية ونقل وترسيب وتماسك|x
L4.geode|4|تعريف الجيود|k
L4.primary_structures|4|أهمية التراكيب الأولية: تفسير تاريخ الأرض|k
L4.coral_limestone|4|الحجر الجيري المرجاني من هياكل المرجان|x
L4.stalactites|4|علّل: تكون الصواعد والهوابط في الكهوف|x
L4.evaporites_list|4|المتبخرات: الجبس والأنهيدريت والملح الصخري|x
L4.coquina|4|الكوكينا: كسر الأصداف الملتحمة|x
L4.mud_cracks|4|التشققات الطينية وبيئتها (بحيرات ضحلة)|x
L4.env_carbonate|4|الرواسب الكربوناتية: بيئة بحرية عميقة|x
L4.env_sand_gravel|4|رواسب الحصى والرمل: بيئة شاطئية|x
L5.aureole_mass|5|حجم هالة التحول يزداد بزيادة كتلة الجسم الناري|x
L5.slate_cleavage|5|الانشقاق الصخري واضح في الإردواز|q
L5.regional_perp|5|التحول الإقليمي: ترتيب المعادن رقائق متعامدة على اتجاه الضغط|x
L5.foliated_vs_non|5|الأنسجة المتورقة وغير المتورقة: عامل التحول والأمثلة|x
L5.pressure_effects|5|الضغط المحيط (يقلص الحجم) مقابل الإجهاد التفاضلي (طي وتصدع وتفلطح)|x
L5.garnet_chlorite|5|هالة التحول: الجارنت قرب الجسم الناري والكلورايت بعيداً|x
L5.foliation_def|5|تعريف التورق|-
L5.burial_draw|5|رسم التحول بالدفن واتجاه الضغط|x
L5.heat|5|الحرارة أهم عوامل التحول (مصدر الطاقة للتفاعلات)|k
L5.nonfoliated_examples|5|الرخام والكوارتزيت غير متورقة (نسيج حبيبي)|x
L5.gneissic|5|النسيج النيسوزي: انفصال المعادن الداكنة عن الفاتحة (النيس)|x
L5.hydrothermal|5|التحول بالمحاليل الحارة يتزامن مع التلامسي|x
L5.agents|5|عوامل التحول: الحرارة والضغط والمحاليل النشطة|x
L5.differential_def|5|تعريف الإجهاد التفاضلي (قوى غير متساوية)|x
L5.schistose|5|النسيج الشيستوزي: الصخر يبدو متطبقاً|k
L5.hornfels|5|الهورنفلس صخر متحول من الطفل|-
L5.metamorphism_def|5|تعريف التحول|b
L5.burial_helps|5|علّل: يساعد الدفن على التحول|k
L5.quartzite|5|الحجر الرملي + حرارة ← الكوارتزيت|x
L5.contact_def|5|التحول الحراري (التلامسي)|x
L6.flow_def|6|الانسياب: تحرك الكتل كسائل كثيف|x
L6.debris_flow|6|الانسياب الركامي (من الشكل)|x
L6.vegetation|6|إزالة النباتات (والحرائق) تزيد التحرك الكتلي|x
L6.triggers|6|محفزات التحرك الكتلي: الماء، الانحدار الحاد، إزالة النبات، الزلازل|x
L6.valleys|6|الوديان أوسع من عمقها بسبب التحرك الكتلي|k
L6.repose_angle|6|زاوية الاستقرار|-
L6.moist_sand|6|الرمال الرطبة قليلاً أكثر تماسكاً|-
L6.young_mountains|6|التحركات الكتلية السريعة في الجبال حديثة التكوين وتقل مع عمر المنطقة|-
L6.fall|6|التساقط: سقوط حر لقطع إفرادية في المنحدرات الشديدة|x
L6.liquefaction|6|التسييل|x
L6.creep_evidence|6|أدلة الزحف: التواء الأسوار وميلان الأعمدة|x
L6.translational|6|الانزلاق الانتقالي: على سطح مستوٍ دون دوران|x
L6.mm_def|6|تعريف التحرك الكتلي (الجاذبية القوة المتحكمة)|b
L6.movement_types|6|أنواع التحرك الكتلي حسب الحركة: تساقط، انزلاق، انسياب|x
L6.slide_def|6|تعريف الانزلاق|x
L6.creep_slow|6|علّل: يصعب ملاحظة الزحف|q
L6.flow_types|6|أنواع الانسياب: الركامي والأرضي|x
U.L0.galaxy_fig|0|شكل غير مقروء: المجرة القضيبية في مخطط المجرات|-
U.L1.quartz_talc|1|شكل غير مقروء: مقارنة الكوارتز والتلك (أوجه المقارنة غير مقروءة)|-
U.L2.angle_value|2|شكل غير مقروء: قيمة الزاوية بين الوجهية في الرسم|-
U.L3.crystal_graph|3|شكل غير مقروء: تحديد الصخر الناري من رسم حجم البلورات|-
U.L3.bowen_fig|3|شكل غير مقروء: سؤال على رسم سلسلة باون|-
U.L3.textures_fig|3|شكل غير مقروء: أنسجة الصخور النارية على الرسم|-
U.L3.forms_fig|3|شكل غير مقروء: تسمية أشكال الصخور النارية|-
U.L4.evap_seq_fig|4|شكل غير مقروء: تتابع المتبخرات على الرسم|-
U.L4.structure_fig|4|شكل غير مقروء: تركيب رسوبي وبيئته|-
U.L5.pt_fig|5|شكل غير مقروء: الصخر المتحول من مخطط الحرارة والضغط|-
U.L6.rate_graph|6|شكل غير مقروء: الرسم البياني لأعلى معدل تحرك كتلي|-
U.L6.photo|6|شكل غير مقروء: رقم عملية التحرك الكتلي في الصورة|-
B.L1.mineral_def|1|المعدن: مادة صلبة متجانسة طبيعية غير عضوية لها تركيب كيميائي محدد ونظام بلوري|bank
B.L0.dust_motion|0|ضغط أشعة النجوم يحرك سحابة الغبار ببطء في اتجاه واحد|bank
B.L0.ocean_salinity|0|زيادة ملوحة المحيطات بعد أن كانت عذبة|bank
B.L2.cohesive_properties|2|الخواص التماسكية للمعادن (المتانة، الصلادة، الانفصام، المكسر)|bank
B.L6.rockslide_vs_creep|6|مقارنة الانهيارات الصخرية والزحف: المعدل والعوامل|bank
B.L0.cyano_oxygen|0|البكتيريا الخضراء المزرقة زودت الأرض بالأكسجين (البناء الضوئي)|bank
B.L3.intrusive_forms|3|أشكال الصخور النارية الجوفية: سد، قاطع، باثوليث، لاكوليث، لوبوليث (وليست سطحية)|bank
"""

MAP_TXT = {
'2025-2026': """
1-أ-1 L2.mica_elastic
1-أ-2 L1.opal
1-أ-3 L3.bowen_first_olivine
1-أ-4 L4.clastic_components
1-ب-1 L2.angle_constant
1-ب-2 L3.magmatic_diff
1-ب-3 L4.geode
2-أ-1 B.L1.mineral_def
2-أ-2 L5.metamorphism_def
2-أ-3 L6.slide_def
2-ب-1 L0.two_branches
2-ب-2 L5.gneissic
2-ب-3 L4.coal
2-ب-4 L6.debris_flow
3-أ-1 B.L0.dust_motion
3-أ-2 B.L0.ocean_salinity
3-أ-3 L3.pumice
3-ب-1 L5.foliated_vs_non
3-ب-2 B.L2.cohesive_properties
4-أ-1 L4.regression
4-أ-2 B.L6.rockslide_vs_creep
4-ب-1 L3.glassy_origin
4-ب-2 B.L0.cyano_oxygen
4-ب-3 L4.coquina
4-ب-4 L6.valleys
5-أ-1 L0.heating_causes
5-أ-2 L2.hardness_factors
5-ب-1 L4.ripple
5-ب-2 L5.pressure_effects
6-أ-1 L2.nonsilicate_classes
6-أ-2 L3.texture_factors
6-ب-1 L2.crystal_external
6-ب-2 B.L3.intrusive_forms
""",
'2016-2017': """
1-1 L0.star_mass_fate
1-2 L2.tourmaline
1-3 L2s.rotation_axes
1-4 L3.texture_examples
1-5 U.L3.crystal_graph
1-6 L4.chemical_rocks
1-7 L4.env_coral
1-8 L5.aureole_mass
1-9 L6.flow_def
1-10 L6.debris_flow
2-أ-1 L1.transparency_pure
2-أ-2 L2.nonsilicate_classes
2-أ-3 L4.flint
2-أ-4 L5.slate_cleavage
2-أ-5 L6.vegetation
2-ب-1 L0.historical_geo
2-ب-2 L0.supernova
2-ب-3 L2.tenacity_def
2-ب-4 L2.interfacial_angle
2-ب-5 L4.travertine
3-أ-1 L0.geology_meaning
3-أ-2 L0.density_center
3-أ-3 L1.mineral_or_not
3-أ-4 L5.regional_perp
3-أ-5 L6.triggers
3-ب-1-أ L0.hubble_types
3-ب-1-ب L0.hubble_types
3-ب-2 L1.unit_cell
3-ب-3-أ L3.form_dike
3-ب-3-ب L3.form_lopolith
4-أ-1 L0.nebula_types
4-أ-2 L1.amber_organic
4-أ-3 L3.felsic_mafic
4-أ-4 L6.valleys
4-ب-3 L3.glassy_origin
4-ب-4 L4.bed_def
5-أ-1 L1.gems
5-أ-2 L5.foliated_vs_non
5-ب-1 L2.crystal_external
5-ب-2 L4.ripple
6-أ-1 L0.sciences_map
6-أ-2-أ L0.atm_origin
6-أ-2-ب L0.atm_components
6-أ-3 L2.hardness_factors
6-أ-4 L4.uses
6-ب-1 L0.white_dwarf
6-ب-2 L6.repose_angle
7-أ-1-أ U.L3.bowen_fig
7-أ-1-ب L3.bowen_naming
7-أ-1-ج L3.bowen_750
7-أ-2-أ L4.regression
7-أ-2-ب L4.regression
7-أ-3 L5.pressure_effects
7-ب-1 L0.nebula_shapes
7-ب-2-أ L2.quartz_property
7-ب-2-ب L1.sulfur_resinous
""",
'2017-2018': """
1-1 L0.cosmic_egg
1-2 U.L0.galaxy_fig
1-3 L1.willemite_green
1-4 L2s.rotation_axes
1-5 L3.glassy_origin
1-6 U.L4.evap_seq_fig
1-7 U.L4.structure_fig
1-8 L5.garnet_chlorite
1-9 U.L6.rate_graph
1-10 L6.moist_sand
2-أ-1 L0.physical_first
2-أ-2 L1.quartz_purple
2-أ-3 L3.dark_silicates
2-أ-4 L4.grain_size
2-أ-5 L6.young_mountains
2-ب-1 L0.galaxy_def
2-ب-2 L2s.center
2-ب-3 L4.guano
2-ب-4 L5.foliation_def
2-ب-5 L6.fall
3-أ-1 L0.uniformitarianism
3-أ-2 L0.heating_causes
3-أ-3 L2.crystalline_amorphous
3-أ-4 L2.synthetic_lines
3-أ-5 L5.pressure_effects
3-ب-1-أ L2.interfacial_angle
3-ب-1-ب U.L2.angle_value
3-ب-2-أ U.L3.textures_fig
3-ب-2-ب U.L3.textures_fig
3-ب-3 L5.burial_draw
4-أ-1 L2.tourmaline
4-أ-2 L3.olivine_quartz
4-أ-3 L4.clastic_components
4-أ-4 L5.heat
4-ب-2 L2.specific_gravity
4-ب-3 L6.repose_angle
4-ب-4 L6.liquefaction
5-أ-1 L0.nebula_types
5-أ-2 L1.gems
5-ب-1 L0.sun_lifecycle
5-ب-2 L4.ripple
6-أ-1 L0.star_mass_fate
6-أ-2 L1.luster_types
6-أ-3 L3.texture_factors
6-أ-4 L6.valleys
6-ب-1 L5.nonfoliated_examples
6-ب-2 L6.creep_evidence
7-أ-1 L0.sciences_map
7-أ-2 L3.peridotite_minerals
7-أ-3-أ L4.travertine
7-أ-3-ب L4.coal
7-ب-1 L1.opal
7-ب-2 L5.foliated_vs_non
""",
'2018-2019': """
1-1 L0.nebula_types
1-2 L1.color_impurities
1-3 L2s.crystal_size
1-4 L3.bowen_last_quartz
1-5 L3.pegmatite_size
1-6 L4.dolomite
1-7 L4.ripple
1-8 L5.gneissic
1-9 U.L5.pt_fig
1-10 L6.translational
2-أ-1 L0.radiometric_age
2-أ-2 L2.quartz_no_cleavage
2-أ-3 L2.angle_constant
2-أ-4 L3.dark_silicates
2-أ-5 L5.pressure_effects
2-ب-1 L0.cosmic_egg
2-ب-2 L2.fracture_def
2-ب-3 L4.guano
2-ب-4 L5.foliation_def
2-ب-5 L6.liquefaction
3-أ-1 L0.two_branches
3-أ-2 L2.tourmaline
3-أ-3 L3.texture_def
3-أ-4 L4.uses
3-أ-5 L6.mm_def
3-ب-1 L0.earth_layers
3-ب-2 L2.crystal_edge
3-ب-3 L2.solid_angle
3-ب-4 U.L3.forms_fig
4-أ-1 L0.black_holes
4-أ-2 L1.gold
4-أ-3 L3.obsidian_arrows
4-أ-4 L5.hydrothermal
4-ب-1 L0.star_def
4-ب-2 L0.tamayuz
4-ب-3 L1.luster_def
4-ب-4 L2s.symmetry_def
5-أ-1 L2.tenacity_vs_hardness
5-أ-2 L4.regression
5-ب-1 L0.sciences_map
5-ب-2 L2.silicate_tetrahedron
6-أ-1 L0.hubble_types
6-أ-2 L1.fluor_phosph
6-أ-3 L5.aureole_mass
6-أ-4 L6.creep_evidence
6-ب-1 L2.pyrite_smell
6-ب-2 L6.valleys
7-أ-1 L0.star_death_paths
7-أ-2 L4.env_evaporites
7-أ-3 L5.agents
7-ب-1 L3.felsic_mafic
7-ب-2 L6.repose_angle
""",
'2019-2020': """
1-أ-3 L0.hubble_receding
1-أ-4 L1.mineral_or_not
1-أ-5 L1.calcite_red
1-أ-6 L3.peridotite_minerals
1-أ-7 U.L3.crystal_graph
1-أ-8 L4.flint
1-أ-9 U.L3.bowen_fig
1-أ-10 U.L6.photo
2-1 L0.star_from_nebula
2-2 L2.talc_soapy
2-3 L5.gneissic
2-4 L6.translational
2-5 L3.texture_def
2-6 L5.differential_def
4-أ-1 L2.mica_elastic
4-أ-3 L4.oolitic
4-أ-4 L3.dark_silicates
4-ب-1 L0.nebula_def
4-ب-2 L0.black_holes
5-1 L2.solid_angle
5-2 U.L1.quartz_talc
5-3 L4.graded
6-1 L0.sciences_map
6-2 L0.white_dwarf
6-4 L3.slow_cooling
7-أ-1 L0.hubble_types
7-أ-2 L6.movement_types
7-ب-1 L0.heating_causes
7-ب-2 L6.triggers
""",
'2021-2022': """
1-أ-1 L1.willemite_green
1-أ-2 L2.mica_elastic
1-أ-3 L3.dark_silicates
1-أ-4 L4.formation
1-أ-5 L5.schistose
1-ب-1 L2.arsenopyrite_garlic
1-ب-2 L4.clastic_components
1-ب-3 L5.aureole_mass
1-ب-4 L5.hornfels
2-أ-1 L1.mineraloids_def
2-أ-2 L2s.center
2-أ-3 L3.bowen_first_olivine
2-أ-4 L4.geode
2-أ-5 L5.metamorphism_def
2-ب-1 L2.interfacial_angle
2-ب-2 L2.goniometer
2-ب-3 L3.form_laccolith
2-ب-4 L3.form_sill
3-أ-1 L1.color_impurities
3-أ-2 L3.bowen_naming
3-أ-3 L5.burial_helps
3-ب-1 L3.texture_factors
3-ب-2 L1.galena_metallic
4-أ-1 L2.fracture_types
4-أ-2 L3.texture_examples
4-أ-3 L5.gneissic
4-ب-1-أ L4.primary_structures
4-ب-1-ب L5.heat
4-ب-2-أ L3.slow_cooling
4-ب-2-ب L4.coal
5-أ-1 L1.streak_def
5-أ-2 L3.magma_def
5-أ-3 L5.differential_def
5-ب-1-أ L2.cleavage_def
5-ب-1-ب L2.crystal_external
5-ب-2-أ L4.uses
5-ب-2-ب L4.uses
""",
'2022-2023': """
1-أ-1 L1.talc_pearly
1-أ-2 L2.cleavage_inverse
1-أ-3 L3.bowen_continuous
1-أ-4 L4.coral_limestone
1-أ-5 L5.slate_cleavage
1-ب-1 L2.halite_salty
1-ب-2 L5.pressure_effects
1-ب-3 L6.vegetation
2-أ-1 L0.tamayuz
2-أ-2 L1.transparency_def
2-أ-3 L4.travertine
2-أ-4 L6.slide_def
2-ب-1 L2.goniometer
2-ب-2-أ L3.form_laccolith
2-ب-2-ب L3.form_lopolith
2-ب-2-ج L3.form_dike
2-ب-2-د L3.form_sill
2-ب-3 L4.graded
3-أ-1 L0.cloud_eddies
3-أ-2 L3.pumice
3-أ-3 L4.stalactites
3-أ-4 L6.young_mountains
3-ب-1 L0.heating_causes
3-ب-2 L2.internal_structure
3-ب-3 L4.uses
3-ب-4 L6.triggers
4-أ-1 L3.dark_silicates
4-أ-2 L3.dark_silicates
4-أ-3 L5.foliated_vs_non
4-أ-4 L5.foliated_vs_non
4-ب-1 L2s.rotation_axes
4-ب-2-أ L3.bowen_members
4-ب-2-ب L4.flint
5-أ-1 L3.volcanic_intrusive
5-أ-2 L4.regression
5-ب-1-1 L1.unit_cell
5-ب-1-2 L2.halite_brittle
5-ب-1-3 L2.halite_salty
5-ب-1-4 L2s.halite_9
5-ب-2 L4.formation
""",
'2023-2024': """
1-أ-1 L1.willemite_green
1-أ-2 L3.bowen_continuous
1-أ-3 L4.evaporites_list
1-أ-4 L5.aureole_mass
1-ب-1 L0.physical_first
1-ب-2 L3.peles_hair
1-ب-3 L6.vegetation
2-أ-1 L0.tamayuz
2-أ-2 L1.unit_cell
2-أ-3 L3.peridotite_mantle
2-ب-1 L2.calcite_double
2-ب-2 L4.grain_size
2-ب-3 L5.heat
2-ب-4 L6.triggers
3-أ-1 L3.bowen_naming
3-أ-2 L5.burial_helps
3-أ-3 L6.creep_slow
3-ب-1 L0.atm_components
3-ب-2 L4.chemical_rocks
4-أ-1 L2.fracture_types
4-أ-2 L3.pumice
4-ب-1 L1.quartz_purple
4-ب-2 L3.slow_cooling
4-ب-3 L4.travertine
4-ب-4 L5.quartzite
5-أ-1 L2.crystal_external
5-أ-2 L6.flow_types
5-ب-1 L4.ripple
5-ب-2 L5.burial_draw
6-أ-1 L2.mica_elastic
6-أ-2 L4.coal
6-ب-1 L0.sciences_map
6-ب-2 L3.volcanic_intrusive
""",
'T2-old': """
1-أ-1 L0.physical_geo
1-أ-2 L0.stars_building_blocks
1-أ-3 L1.mineral_or_not
1-أ-4 L2s.rotation_axes
1-أ-5 L2.mica_elastic
1-أ-6 L3.slow_cooling
1-أ-7 L4.chemical_rocks
1-أ-8 L4.coquina
1-أ-9 L5.pressure_effects
1-أ-10 L5.nonfoliated_examples
1-أ-11 L6.triggers
1-أ-12 L6.creep_evidence
1-ب-1 L0.orion_arm
1-ب-2 L1.opal
1-ب-3 L2s.halite_9
1-ب-4 L1.luminescence_def
1-ب-5 L3.magmatic_diff
1-ب-6 L6.fall
2-أ-1 L2.fracture_def
2-أ-2 L2.talc_soapy
2-أ-3 L2s.symmetry_def
2-أ-4 L3.texture_examples
2-أ-5 L5.contact_def
2-أ-6 L6.mm_def
2-ب-1 L0.nearest_galaxies
2-ب-2 L1.sulfur_resinous
2-ب-3 L1.gems
2-ب-4 L5.gneissic
2-ج-1-أ L3.form_laccolith
2-ج-1-ب L3.form_batholith
2-ج-2-أ L4.mud_cracks
2-ج-2-ب L4.mud_cracks
3-أ-1 L0.black_holes
3-أ-2 L1.color_impurities
3-أ-3 L3.bowen_naming
3-أ-4 L5.heat
3-ب-1 L0.uniformitarianism
3-ب-2 L0.hubble_types
3-ب-3 L2.hardness_factors
3-ب-4 L4.uses
4-أ-1 L4.ripple
4-أ-2 L2.crystalline_amorphous
4-ب-1 L0.heating_causes
4-ب-2-أ L4.env_carbonate
4-ب-2-ب L4.env_sand_gravel
5-أ-1 L2s.albite_no_plane
5-أ-2 L6.valleys
5-ب-1 L2.crystal_external
5-ب-2 L4.graded
6-أ-1 L1.streak_def
6-أ-2 L3.dark_silicates
6-أ-3 L3.texture_def
6-أ-4 L5.metamorphism_def
6-ب-1 L3.felsic_mafic
6-ب-2 L5.hydrothermal
""",
'farwaniya-quiz': """
1-أ-1 L0.two_branches
1-أ-2 L0.hubble_receding
1-أ-3 L1.hematite_submetallic
1-أ-4 L2s.albite_no_plane
2-1 L0.yellow_star
2-2 L0.dust_cloud_theory
2-3 L2.solid_angle
2-4 L1.streak_def
3-أ-1 L0.nebula_types
3-أ-2 L0.cosmic_egg
3-أ-3 L2.nonsilicate_classes
3-أ-4 L2.cleavage_inverse
3-ب-1 L1.opal
3-ب-2 L2.tourmaline
3-ب-3 L2.crystal_edge
3-ب-4 L2s.crystal_axes
علل-1 L0.star_mass_fate
علل-2 L2.halite_brittle
علل-3 L2s.rotation_axes
ج-1 L0.physical_geo
5-أ-1 L0.heating_causes
5-ب-1 L0.red_giant
5-ب-2 L2.crystalline_amorphous
5-ب-3 L2s.center
""",
}


def load_concepts():
    out = OrderedDict()
    for line in CONCEPTS_TXT.strip().splitlines():
        cid, lesson, name, src = [p.strip() for p in line.split('|')]
        assert cid not in out, cid
        out[cid] = dict(id=cid, lesson=lesson, concept=name, course_src=src,
                        unreadable=cid.startswith('U.'))
    return out


def load_items():
    items = {}
    for f in sorted(glob.glob(os.path.join(HERE, 'out_*.json'))):
        d = json.load(open(f, encoding='utf-8'))
        seen = defaultdict(int)
        for it in d['items']:
            seen[it['q_no']] += 1
            q = it['q_no'] if seen[it['q_no']] == 1 else f"{it['q_no']}#{seen[it['q_no']]}"
            items[f"{d['exam']}|{q}"] = dict(it, exam=d['exam'], key_q=q)
    return items


def load_map():
    m = OrderedDict()
    for ex, txt in MAP_TXT.items():
        for line in txt.strip().splitlines():
            q, cid = line.split()
            k = f'{ex}|{q}'
            assert k not in m, k
            m[k] = cid
    return m


if __name__ == '__main__':
    C = load_concepts()
    I = load_items()
    M = load_map()
    missing = [k for k in I if k not in M]
    extra = [k for k in M if k not in I]
    badc = sorted({c for c in M.values() if c not in C})
    unused = [c for c in C if c not in set(M.values())]
    print('items', len(I), 'mapped', len(M), 'missing', missing, 'extra', extra)
    print('bad concept ids', badc, 'unused', unused)
    json.dump(M, open(os.path.join(HERE, 'items_map.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, indent=1)


def build_concepts_json():
    from best_data import B
    C = load_concepts(); I = load_items(); M = load_map()
    best = {}
    for cid, frm, typ, q, opts, ans, src, note in B:
        assert cid in C, cid
        assert frm in M and M[frm] == cid, (cid, frm)
        assert cid not in best, cid
        b = OrderedDict(type=typ, question=q)
        if typ == 'mc':
            assert opts and ans in opts, (cid, ans, opts)
            b['options'] = opts
        b['answer'] = ans
        b['answer_source'] = src
        b['from'] = frm
        if note:
            b['note'] = note
        best[cid] = b
    missing = [c for c in C if not C[c]['unreadable'] and c not in best]
    assert not missing, missing
    members = defaultdict(list)
    for k, c in M.items():
        members[c].append(k)
    out = []
    for cid, c in C.items():
        ks = members[cid]
        exams = sorted({k.split('|')[0] for k in ks}, key=ORDER.index)
        types = sorted({I[k]['type'] for k in ks})
        out.append(OrderedDict(
            id=cid, lesson=c['lesson'], concept=c['concept'],
            freq=len(exams), freq_finals=len([e for e in exams if e not in QUIZ]),
            exams=exams, types=types, items=ks,
            in_course=c['course_src'] != '-', course_src=c['course_src'],
            unreadable=c['unreadable'], best=best.get(cid)))
    lesson_order = ['0', '1', '2', '2s', '3', '4', '5', '6']
    out.sort(key=lambda x: (x['unreadable'], lesson_order.index(x['lesson']), -x['freq'], x['id']))
    json.dump(out, open(os.path.join(HERE, 'concepts.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, indent=1)
    return out


if __name__ == '__main__':
  try:  # needs the analysis agent's best_data.py; the loaders above work without it
    cs = build_concepts_json()
    print('concepts', len(cs), 'readable', sum(not c['unreadable'] for c in cs))
  except ImportError as e:
    print("skip concepts.json:", e)
