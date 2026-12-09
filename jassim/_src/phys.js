const VPH={
vadd:`<svg viewBox="0 0 360 170" class="svgd"><defs><marker id="pa" viewBox="0 0 8 8" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#a855f7"/></marker><marker id="pb" viewBox="0 0 8 8" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#ef4444"/></marker><marker id="pc" viewBox="0 0 8 8" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#3b82f6"/></marker></defs>
<line x1="40" y1="140" x2="200" y2="140" stroke="#3b82f6" stroke-width="4" marker-end="url(#pc)"/><text x="120" y="160" text-anchor="middle" fill="#3b82f6" font-weight="800">A</text>
<line x1="40" y1="140" x2="110" y2="50" stroke="#ef4444" stroke-width="4" marker-end="url(#pb)"/><text x="62" y="90" fill="#ef4444" font-weight="800">B</text>
<g stroke="currentColor" stroke-dasharray="5 4" opacity=".5"><line x1="200" y1="140" x2="270" y2="50"/><line x1="110" y1="50" x2="270" y2="50"/></g>
<line x1="40" y1="140" x2="40" y2="140" stroke="#a855f7" stroke-width="5" marker-end="url(#pa)"><animate attributeName="x2" values="40;270;270" dur="3s" repeatCount="indefinite"/><animate attributeName="y2" values="140;50;50" dur="3s" repeatCount="indefinite"/></line>
<text x="180" y="82" fill="#a855f7" font-weight="900">R</text><path d="M75 140 A35 35 0 0 0 62 112" fill="none" stroke="currentColor"/><text x="82" y="128" font-size="12" fill="currentColor">θ</text>
<text x="300" y="100" font-size="12" fill="currentColor" text-anchor="middle">R = المحصلة</text><text x="300" y="118" font-size="11" fill="currentColor" text-anchor="middle">قطر متوازي الأضلاع</text></svg>`,
vcases:`<svg viewBox="0 0 360 170" class="svgd"><g font-size="12" fill="currentColor" font-weight="800">
<text x="10" y="20">θ = 0° ← R = A + B (أكبر قيمة)</text><line x1="20" y1="35" x2="120" y2="35" stroke="#3b82f6" stroke-width="5"/><line x1="120" y1="35" x2="180" y2="35" stroke="#ef4444" stroke-width="5"><animate attributeName="opacity" values="1;.3;1" dur="2s" repeatCount="indefinite"/></line>
<text x="10" y="70">θ = 180° ← R = A − B (أقل قيمة)</text><line x1="20" y1="85" x2="140" y2="85" stroke="#3b82f6" stroke-width="5"/><line x1="140" y1="91" x2="80" y2="91" stroke="#ef4444" stroke-width="5"><animate attributeName="opacity" values="1;.3;1" dur="2s" repeatCount="indefinite"/></line>
<text x="10" y="120">θ = 90° ← R = √(A² + B²)</text><line x1="40" y1="160" x2="130" y2="160" stroke="#3b82f6" stroke-width="5"/><line x1="40" y1="160" x2="40" y2="130" stroke="#ef4444" stroke-width="5"/><line x1="40" y1="160" x2="130" y2="130" stroke="#a855f7" stroke-width="4" stroke-dasharray="200" stroke-dashoffset="200"><animate attributeName="stroke-dashoffset" values="200;0;0" dur="2.5s" repeatCount="indefinite"/></line>
<text x="200" y="140">A = B و θ = 120°</text><text x="200" y="158">← R = A و α = 60°</text></g></svg>`,
prod:`<svg viewBox="0 0 360 160" class="svgd"><g font-size="12" fill="currentColor" font-weight="800" text-anchor="middle">
<text x="90" y="18">الضرب العددي A·B</text><text x="270" y="18">الضرب الاتجاهي A×B</text>
<text x="90" y="40" font-size="11">الناتج: عدد فقط</text><text x="270" y="40" font-size="11">الناتج: متجه ⊥ المستوى</text></g>
<line x1="30" y1="130" x2="150" y2="130" stroke="#3b82f6" stroke-width="4"/><line x1="30" y1="130" x2="100" y2="70" stroke="#ef4444" stroke-width="4"><animateTransform attributeName="transform" type="rotate" values="0 30 130;40 30 130;0 30 130" dur="4s" repeatCount="indefinite"/></line>
<text x="90" y="152" font-size="11" fill="currentColor" text-anchor="middle">أكبر قيمة عند 0° · صفر عند 90°</text>
<line x1="210" y1="130" x2="330" y2="130" stroke="#3b82f6" stroke-width="4"/><line x1="210" y1="130" x2="250" y2="75" stroke="#ef4444" stroke-width="4"/>
<circle cx="300" cy="85" r="14" fill="none" stroke="#a855f7" stroke-width="3"/><circle cx="300" cy="85" r="4" fill="#a855f7"><animate attributeName="r" values="3;7;3" dur="1.5s" repeatCount="indefinite"/></circle>
<text x="270" y="152" font-size="11" fill="currentColor" text-anchor="middle">أكبر قيمة عند 90° · صفر عند 0°</text></svg>`,
comp:`<svg viewBox="0 0 360 170" class="svgd"><g stroke="currentColor" opacity=".35"><line x1="40" y1="140" x2="330" y2="140"/><line x1="60" y1="160" x2="60" y2="15"/></g>
<line x1="60" y1="140" x2="230" y2="40" stroke="#a855f7" stroke-width="5"/><text x="150" y="80" fill="#a855f7" font-weight="900">A</text>
<line x1="60" y1="140" x2="60" y2="140" stroke="#3b82f6" stroke-width="5"><animate attributeName="x2" values="60;230;230" dur="3s" repeatCount="indefinite"/></line>
<line x1="230" y1="140" x2="230" y2="140" stroke="#ef4444" stroke-width="5"><animate attributeName="y2" values="140;140;40" keyTimes="0;.5;1" dur="3s" repeatCount="indefinite"/></line>
<g font-size="12" fill="currentColor" font-weight="800"><text x="140" y="158" text-anchor="middle" fill="#3b82f6">Ax = A cosθ</text><text x="240" y="95" fill="#ef4444">Ay = A sinθ</text><text x="100" y="134">θ</text></g>
<text x="300" y="30" font-size="11" fill="currentColor" text-anchor="middle">الربع الأول (+ , +)</text></svg>`,
incl:`<svg viewBox="0 0 360 180" class="svgd"><polygon points="30,160 330,160 330,50" fill="color-mix(in srgb,currentColor 10%,transparent)" stroke="currentColor"/>
<g transform="rotate(-20.1 200 113)"><rect x="175" y="88" width="50" height="30" rx="5" fill="#f59e0b"><animate attributeName="x" values="175;150;175" dur="3s" repeatCount="indefinite"/></rect></g>
<line x1="198" y1="100" x2="198" y2="165" stroke="#ef4444" stroke-width="4"/><text x="204" y="176" fill="#ef4444" font-weight="800" font-size="12">w = mg</text>
<line x1="198" y1="100" x2="146" y2="119" stroke="#3b82f6" stroke-width="4"/><text x="80" y="112" fill="#3b82f6" font-weight="800" font-size="12">w sinθ</text>
<line x1="198" y1="100" x2="218" y2="155" stroke="#10b981" stroke-width="4"/><text x="226" y="148" fill="#10b981" font-weight="800" font-size="12">w cosθ</text>
<text x="60" y="154" font-size="12" fill="currentColor">θ</text></svg>`,
proj:`<svg viewBox="0 0 360 180" class="svgd"><line x1="20" y1="160" x2="345" y2="160" stroke="currentColor" opacity=".4"/>
<path id="pp" d="M30 160 Q180 -20 330 160" fill="none" stroke="currentColor" stroke-dasharray="5 5" opacity=".6"/>
<circle r="9" fill="#f97316"><animateMotion dur="3.5s" repeatCount="indefinite"><mpath href="#pp"/></animateMotion></circle>
<g font-size="11" fill="currentColor" font-weight="800" text-anchor="middle"><text x="180" y="62">أقصى ارتفاع: vy = 0</text><text x="180" y="176">المدى R</text><text x="50" y="135">v₀</text></g>
<g stroke-width="3"><line x1="100" y1="95" x2="135" y2="95" stroke="#3b82f6"/><line x1="180" y1="70" x2="215" y2="70" stroke="#3b82f6"/><line x1="260" y1="95" x2="295" y2="95" stroke="#3b82f6"/><line x1="100" y1="95" x2="100" y2="70" stroke="#ef4444"/><line x1="260" y1="95" x2="260" y2="120" stroke="#ef4444"/></g>
<text x="300" y="30" font-size="11" fill="#3b82f6" text-anchor="middle">vx ثابتة دائمًا</text><text x="300" y="46" font-size="11" fill="#ef4444" text-anchor="middle">vy تتغير</text></svg>`,
horiz:`<svg viewBox="0 0 360 180" class="svgd"><rect x="10" y="40" width="60" height="130" fill="color-mix(in srgb,currentColor 15%,transparent)"/><line x1="10" y1="170" x2="350" y2="170" stroke="currentColor" opacity=".5"/>
<path id="ph" d="M70 40 Q150 40 260 170" fill="none" stroke="currentColor" stroke-dasharray="5 5" opacity=".6"/><circle r="8" fill="#f97316"><animateMotion dur="2.5s" repeatCount="indefinite"><mpath href="#ph"/></animateMotion></circle>
<g font-size="12" fill="currentColor" font-weight="800"><text x="20" y="110">y</text><text x="160" y="160" text-anchor="middle">x (الإزاحة الأفقية)</text><text x="90" y="30">vx = v₀ · vy₀ = 0</text></g>
<text x="280" y="70" font-size="11" fill="currentColor" text-anchor="middle">y = ½ g t²</text><text x="280" y="88" font-size="11" fill="currentColor" text-anchor="middle">vx = x ÷ t</text></svg>`,
angles:`<svg viewBox="0 0 360 180" class="svgd"><line x1="20" y1="160" x2="345" y2="160" stroke="currentColor" opacity=".4"/>
<path d="M30 160 Q110 120 190 160" fill="none" stroke="#3b82f6" stroke-width="3" stroke-dasharray="400" stroke-dashoffset="400"><animate attributeName="stroke-dashoffset" values="400;0;0" dur="3s" repeatCount="indefinite"/></path>
<path d="M30 160 Q180 0 330 160" fill="none" stroke="#10b981" stroke-width="3" stroke-dasharray="600" stroke-dashoffset="600"><animate attributeName="stroke-dashoffset" values="600;0;0" dur="3s" repeatCount="indefinite"/></path>
<path d="M30 160 Q110 -110 190 160" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="700" stroke-dashoffset="700"><animate attributeName="stroke-dashoffset" values="700;0;0" dur="3s" repeatCount="indefinite"/></path>
<g font-size="12" font-weight="800"><text x="120" y="150" fill="#3b82f6">15°</text><text x="250" y="70" fill="#10b981">45° أكبر مدى</text><text x="70" y="40" fill="#ef4444">75°</text></g>
<text x="190" y="176" font-size="11" fill="currentColor" text-anchor="middle">15° و 75° (مجموعهما 90°) ← نفس المدى</text></svg>`,
circ:`<svg viewBox="0 0 360 180" class="svgd"><circle cx="130" cy="90" r="70" fill="none" stroke="currentColor" stroke-dasharray="4 4" opacity=".5"/><circle cx="130" cy="90" r="4" fill="currentColor"/>
<g><animateTransform attributeName="transform" type="rotate" from="0 130 90" to="-360 130 90" dur="5s" repeatCount="indefinite"/>
<line x1="130" y1="90" x2="200" y2="90" stroke="currentColor" opacity=".4"/><circle cx="200" cy="90" r="10" fill="#8b5cf6"/>
<line x1="200" y1="90" x2="200" y2="35" stroke="#3b82f6" stroke-width="4"/><line x1="200" y1="90" x2="158" y2="90" stroke="#ef4444" stroke-width="4"/></g>
<g font-size="12" font-weight="800"><text x="250" y="60" fill="#3b82f6">v مماسية</text><text x="250" y="80" fill="#3b82f6">(اتجاهها يتغير)</text><text x="250" y="110" fill="#ef4444">ac نحو المركز</text><text x="250" y="140" fill="currentColor">r ثابت</text></g></svg>`,
road:`<svg viewBox="0 0 360 180" class="svgd"><path d="M30 170 A150 150 0 0 1 330 170" fill="none" stroke="currentColor" stroke-width="26" opacity=".18"/><circle cx="180" cy="170" r="4" fill="currentColor"/>
<g><animateTransform attributeName="transform" type="rotate" values="-60 180 170;60 180 170" dur="4s" repeatCount="indefinite"/><text x="180" y="30" font-size="24" text-anchor="middle">🚗</text><line x1="180" y1="35" x2="180" y2="80" stroke="#ef4444" stroke-width="4"/></g>
<g font-size="12" font-weight="800" text-anchor="middle"><text x="180" y="120" fill="#ef4444">fs = μ m g نحو المركز</text><text x="180" y="140" fill="currentColor">fs ≥ Fc ← تلتف بأمان</text><text x="180" y="158" fill="currentColor">fs &lt; Fc ← تنزلق</text></g></svg>`,
cg:`<svg viewBox="0 0 360 170" class="svgd"><polygon points="70,20 20,150 120,150" fill="color-mix(in srgb,#10b981 25%,transparent)" stroke="currentColor"/><line x1="70" y1="20" x2="70" y2="150" stroke="currentColor" stroke-dasharray="4 3"/>
<circle cx="70" cy="107" r="6" fill="#ef4444"><animate attributeName="r" values="5;9;5" dur="1.6s" repeatCount="indefinite"/></circle><text x="70" y="166" font-size="11" text-anchor="middle" fill="currentColor">على ⅓ الارتفاع من القاعدة</text>
<polygon points="200,20 160,150 240,150" fill="color-mix(in srgb,#3b82f6 25%,transparent)" stroke="currentColor"/><ellipse cx="200" cy="150" rx="40" ry="8" fill="none" stroke="currentColor"/><circle cx="200" cy="118" r="6" fill="#ef4444"><animate attributeName="r" values="5;9;5" dur="1.6s" repeatCount="indefinite"/></circle><text x="200" y="166" font-size="11" text-anchor="middle" fill="currentColor">المخروط: ¼ الارتفاع</text>
<g><animateTransform attributeName="transform" type="rotate" values="-12 300 100;12 300 100;-12 300 100" dur="3s" repeatCount="indefinite"/><rect x="295" y="40" width="10" height="100" rx="3" fill="#a16207"/><rect x="275" y="28" width="50" height="22" rx="4" fill="#64748b"/><circle cx="300" cy="62" r="6" fill="#ef4444"/></g><text x="300" y="166" font-size="11" text-anchor="middle" fill="currentColor">المطرقة: عند الطرف الأثقل</text></svg>`,
cm:`<svg viewBox="0 0 360 150" class="svgd"><line x1="40" y1="80" x2="320" y2="80" stroke="currentColor" stroke-width="4"/>
<circle cx="40" cy="80" r="14" fill="#3b82f6"/><circle cx="320" cy="80" r="26" fill="#ef4444"/><text x="40" y="84" font-size="11" text-anchor="middle" fill="#fff" font-weight="800">2kg</text><text x="320" y="84" font-size="12" text-anchor="middle" fill="#fff" font-weight="800">8kg</text>
<polygon points="264,84 254,104 274,104" fill="#10b981"><animate attributeName="opacity" values="1;.4;1" dur="1.5s" repeatCount="indefinite"/></polygon>
<g font-size="12" fill="currentColor" font-weight="800" text-anchor="middle"><text x="40" y="120">x = 0</text><text x="320" y="125">x = 6 cm</text><text x="264" y="125" fill="#10b981">4.8 cm</text><text x="180" y="30">مركز الكتلة يقترب من الكتلة الأكبر</text></g></svg>`,
wob:`<svg viewBox="0 0 360 160" class="svgd"><circle cx="180" cy="80" r="3" fill="currentColor"/>
<g><animateTransform attributeName="transform" type="rotate" from="0 180 80" to="360 180 80" dur="6s" repeatCount="indefinite"/><circle cx="192" cy="80" r="30" fill="#fbbf24"/><circle cx="320" cy="80" r="9" fill="#3b82f6"/></g>
<text x="180" y="150" font-size="12" text-anchor="middle" fill="currentColor" font-weight="800">الشمس تدور حول مركز كتلة المجموعة ← تبدو متأرجحة</text></svg>`
};
const LP=[
/* ===== المتجهات ===== */
{c:'#3B82F6',t:'الكميات المتجهة وجمع المتجهات',s:'حركة المقذوفات · الدرس الأول',slides:[
{t:'كمية عددية أم متجهة؟',an:'📏⏱️🧭|pop',x:'بعض الكميات يكفي لوصفها <b>عدد ووحدة</b> فقط، مثل: «كتلتي 60 kg». هذه <b>كميات عددية (قياسية)</b>. وبعضها لا يكتمل معناه إلا إذا ذكرت <b>الاتجاه</b> أيضًا، مثل: «تحركت 5 m شرقًا». هذه <b>كميات متجهة</b>.',
 b:'الكميات القياسية: يكفي لتحديدها عدد يحدد مقدارها ووحدة قياس. الكميات المتجهة: تحتاج إلى الاتجاه بالإضافة إلى المقدار ووحدة القياس.',
 k:['عددية: الطول، المسافة، الكتلة، الزمن، درجة الحرارة، السرعة العددية','متجهة: الإزاحة، القوة، السرعة المتجهة، العجلة','يمثل المتجه بسهم له رأس وذيل','التعبير الرياضي: <span class="eq" dir="ltr">A = (5 cm , 30°)</span> والزاوية تبدأ من محور الإسناد الموجب'],
 hq:{q:'صنّف: الإزاحة، الزمن، القوة، درجة الحرارة.',s:['اسأل نفسك عن كل كمية: هل يتغير معناها إذا غيّرت الاتجاه؟','الإزاحة: 5 m شرقًا تختلف عن 5 m غربًا ← متجهة','الزمن ودرجة الحرارة: لا اتجاه لهما ← عددية','القوة: دفع لليمين يختلف عن دفع لليسار ← متجهة'],a:'متجهة: الإزاحة والقوة · عددية: الزمن ودرجة الحرارة'},
 pr:{q:'أيّ الكميات الآتية متجهة؟',o:['الكتلة','السرعة العددية','العجلة','المسافة'],a:2,m:['الكتلة لا اتجاه لها: 60 kg هي 60 kg في أي اتجاه.','السرعة <b>العددية</b> مقدار فقط. أما السرعة <b>المتجهة</b> فهي المتجهة.','','المسافة عددية، أما <b>الإزاحة</b> (أقصر مسافة بين البداية والنهاية) فهي المتجهة.'],h:'ابحث عن الكمية التي تحتاج كلمة «باتجاه...».'}},
{t:'خصائص المتجهات: التساوي والنقل',an:'↔️🔒🪢|swing',x:'يتساوى متجهان إذا كان لهما <b>المقدار نفسه والاتجاه نفسه</b>. أما النقل فنوعان: <b>متجه حر</b> يمكن نقله من مكان لآخر مع الحفاظ على مقداره واتجاهه (السرعة، الإزاحة، العجلة)، و<b>متجه مقيد بنقطة التأثير</b> لا يمكن نقله (القوة).',
 k:['المتجه الحر: السرعة، الإزاحة، العجلة','المتجه المقيد: القوة','الطائرة تتحرك بمحصلة سرعتها وسرعة الرياح','السبّاح يتحرك بمحصلة سرعته وسرعة التيار'],
 hq:{q:'علل: يمكن نقل متجه الإزاحة ولا يمكن نقل متجه القوة.',s:['حدّد نوع كل متجه من حيث النقل','الإزاحة متجه حر','القوة تؤثر في نقطة محددة من الجسم، فهي مقيدة بنقطة التأثير'],a:'لأن الإزاحة متجه حر، بينما القوة متجه مقيد بنقطة التأثير.'},
 pr:{q:'علل: تتغير سرعة الطائرة في الجو رغم ثبات السرعة التي يكسبها لها المحرك.',o:['لأن كتلة الطائرة تتغير','بسبب وجود رياح متغيرة السرعة مقدارًا واتجاهًا فتتحرك بمحصلة السرعتين','لأن الجاذبية تنعدم في الجو','لأن المحرك يتوقف أحيانًا'],a:1,m:['الكتلة لا علاقة لها هنا، والسؤال عن <b>جمع المتجهات</b>.','','الجاذبية لا تنعدم، والفكرة هي جمع سرعة الطائرة مع سرعة الرياح.','المحرك ثابت كما في السؤال، فالتغير من مصدر خارجي.'],h:'سرعة الطائرة + سرعة ... = المحصلة'}},
{t:'جمع متجهين بالطريقة الحسابية',v:'vadd',x:'جمع المتجهات (تركيبها) يعني أن نستبدل بعدة متجهات <b>متجهًا واحدًا</b> هو <b>المحصلة R</b>. مقدارها:<br><span class="eq" dir="ltr">R = √(A² + B² + 2AB cosθ)</span><br>واتجاهها (الزاوية α بين R وA):<br><span class="eq" dir="ltr">α = sin⁻¹(B sinθ ÷ R)</span>',
 b:'جمع المتجهات: عملية يتم فيها الاستعاضة عن عدة متجهات بمتجه مفرد يسمى المحصلة.',
 k:['يتوقف مقدار المحصلة على: مقدار المتجهين، والزاوية بينهما','أكبر محصلة = مجموعهما (θ = 0°)','أقل محصلة = الفرق بينهما (θ = 180°)'],
 hq:{q:'قوتان <span class="eq" dir="ltr">F₁ = 15 N</span> و<span class="eq" dir="ltr">F₂ = 10 N</span> بينهما زاوية 60°. احسب المحصلة مقدارًا واتجاهًا.',s:['نعوّض في القانون: <span class="eq" dir="ltr">R = √(15² + 10² + 2×15×10×cos60)</span>','<span class="eq" dir="ltr">= √(225 + 100 + 150) = √475</span>','<span class="eq" dir="ltr">R = 21.79 N</span>','الاتجاه: <span class="eq" dir="ltr">α = sin⁻¹(10 × sin60 ÷ 21.79) = sin⁻¹(0.397)</span>'],a:'<span class="eq" dir="ltr">R = 21.79 N</span> باتجاه <span class="eq" dir="ltr">α = 23.41°</span> مع F₁'},
 calc:{t:'جرّب: غيّر الزاوية وشاهد المحصلة',in:[['A','A','N',15,1,30,1],['B','B','N',10,1,30,1],['t','الزاوية θ','°',60,0,180,5]],f:'Math.sqrt(A*A+B*B+2*A*B*Math.cos(t*Math.PI/180))',o:'R',u:'N',sh:'R = √(A² + B² + 2AB cosθ)',x:'Math.asin(Math.min(1,B*Math.sin(t*Math.PI/180)/Math.max(1e-9,Math.sqrt(A*A+B*B+2*A*B*Math.cos(t*Math.PI/180)))))*180/Math.PI',xl:'اتجاه المحصلة α (بالدرجات)'},
 pr:{q:'متجهان <span class="eq" dir="ltr">A = 6</span> و<span class="eq" dir="ltr">B = 8</span> متعامدان. مقدار المحصلة:',o:['14','2','10','48'],a:2,m:['14 هي المحصلة إذا كانا في <b>الاتجاه نفسه</b> (θ = 0°) فقط.','2 هي المحصلة إذا كانا <b>متعاكسين</b> (θ = 180°).','','48 هو حاصل ضربهما، لا محصلتهما.'],h:'متعامدان ← cos90 = 0 ← <span class="eq" dir="ltr">R = √(36 + 64)</span>'}},
{t:'حالات خاصة في جمع المتجهات',v:'vcases',x:'بدل حفظ القانون الطويل كل مرة، تذكّر أربع حالات سريعة:<br>① <b>θ = 0°</b> (نفس الاتجاه): <span class="eq" dir="ltr">R = A + B</span><br>② <b>θ = 180°</b> (متعاكسان): <span class="eq" dir="ltr">R = A − B</span> باتجاه الأكبر<br>③ <b>θ = 90°</b> (متعامدان): <span class="eq" dir="ltr">R = √(A² + B²)</span><br>④ <b>A = B و θ = 120°</b>: <span class="eq" dir="ltr">R = A = B</span> و<span class="eq" dir="ltr">α = 60°</span>',
 k:['المحصلة دائمًا بين (A − B) و(A + B)','كلما زادت الزاوية بين المتجهين قلّت المحصلة'],tip:'أي قيمة خارج المدى [A − B , A + B] مستحيلة أن تكون محصلة.',
 hq:{q:'متجهان <span class="eq" dir="ltr">A = 3</span> و<span class="eq" dir="ltr">B = 10</span>. أيّ القيم الآتية لا يمكن أن تكون محصلتهما: 13 ، 7 ، 15 ، 10 ؟',s:['أكبر محصلة: <span class="eq" dir="ltr">10 + 3 = 13</span>','أقل محصلة: <span class="eq" dir="ltr">10 − 3 = 7</span>','إذن المحصلة الممكنة بين 7 و13','15 أكبر من 13 ← مستحيلة'],a:'15'},
 pr:{q:'قوتان متساويتان كل منهما 15 N بينهما زاوية 120°. المحصلة:',o:['30 N','0 N','15 N','21.2 N'],a:2,m:['30 N تكون عند θ = 0° فقط.','الصفر يكون عند θ = 180° للمتجهين المتساويين.','','21.2 N هي محصلتهما لو كانا متعامدين (θ = 90°).'],h:'حالة خاصة ④: متساويان و120°.'}}],
quiz:[
{k:'mc',q:'من الكميات المتجهة:',o:['الزمن','درجة الحرارة','الإزاحة','الكتلة'],a:2},
{k:'tf',q:'القوة متجه حر يمكن نقله من مكان لآخر.',a:false,w:'القوة متجه مقيد بنقطة التأثير.'},
{k:'tf',q:'أكبر مقدار لمحصلة متجهين يساوي مجموعهما.',a:true},
{k:'mc',q:'محصلة متجهين متعاكسين <span class="eq" dir="ltr">15 N</span> و<span class="eq" dir="ltr">10 N</span>:',o:['25 N','5 N باتجاه الأكبر','18 N','5 N باتجاه الأصغر'],a:1},
{k:'mc',q:'أي قيمة لا يمكن أن تكون محصلة لمتجهين <span class="eq" dir="ltr">5</span> و<span class="eq" dir="ltr">12</span>:',o:['7','13','17','18'],a:3},
{k:'why',q:'اذكر العوامل التي يتوقف عليها مقدار محصلة متجهين.',a:'مقدار المتجهين، والزاوية المحصورة بينهما.'},
{k:'why',q:'علل: لا يستطيع سبّاح أن يعبر من النقطة a إلى النقطة b المقابلة مباشرة.',a:'بسبب وجود تيارات مائية تؤثر في سرعته مقدارًا واتجاهًا، فيتحرك بمحصلة سرعته وسرعة التيار.'},
{k:'why',q:'قوتان <span class="eq" dir="ltr">F₁ = 15 N</span> و<span class="eq" dir="ltr">F₂ = 10 N</span> متعامدتان. احسب المحصلة واتجاهها.',a:'<span class="eq" dir="ltr">R = √(225 + 100) = 18.03 N</span> ، <span class="eq" dir="ltr">α = sin⁻¹(10 ÷ 18.03) = 33.7°</span>'}]},

{c:'#6366F1',t:'ضرب المتجهات',s:'حركة المقذوفات · الدرس الثاني',slides:[
{t:'الضرب العددي (النقطي)',v:'prod',x:'<span class="eq" dir="ltr">A · B = A B cosθ</span><br>الناتج <b>كمية عددية</b> وليس متجهًا. لذلك <b>الشغل كمية عددية</b>، لأنه ناتج ضرب عددي لكميتين متجهتين (القوة والإزاحة).',
 k:['أكبر قيمة عندما θ = 0° أو 360° (cosθ = 1)','ينعدم عندما يكون المتجهان متعامدين θ = 90° أو 270°','الضرب العددي عملية إبدالية: <span class="eq" dir="ltr">A·B = B·A</span>','يتوقف على: مقدار المتجهين، والزاوية بينهما'],
 hq:{q:'<span class="eq" dir="ltr">A = 5 unit</span> و<span class="eq" dir="ltr">B = 4 unit</span> بينهما 120°. احسب <span class="eq" dir="ltr">A · B</span>.',s:['القانون: <span class="eq" dir="ltr">A · B = A B cosθ</span>','نعوض: <span class="eq" dir="ltr">5 × 4 × cos120</span>','<span class="eq" dir="ltr">cos120 = −0.5</span>','<span class="eq" dir="ltr">20 × (−0.5) = −10</span>'],a:'<span class="eq" dir="ltr">A · B = −10 unit</span> (كمية عددية سالبة لأن الزاوية منفرجة)'},
 pr:{q:'<span class="eq" dir="ltr">A = 4</span> و<span class="eq" dir="ltr">B = 3</span> بينهما 60°. <span class="eq" dir="ltr">A · B</span> =',o:['12','6','10.39','0'],a:1,m:['12 تكون فقط إذا كانت الزاوية صفرًا. نسيت أن تضرب في cos60.','','10.39 هي نتيجة الضرب <b>الاتجاهي</b> (استخدمت sin بدل cos).','الصفر يكون عند 90° فقط.'],h:'<span class="eq" dir="ltr">cos60 = 0.5</span>'}},
{t:'الضرب الاتجاهي (التقاطعي)',an:'✋🔄⬆️|spin',x:'<span class="eq" dir="ltr">A × B = A B sinθ</span><br>الناتج <b>كمية متجهة</b> عمودية على مستوى المتجهين (داخل الورقة أو خارجها)، ويحدَّد اتجاهها بـ<b>قاعدة اليد اليمنى</b>.',
 k:['ليس إبداليًا: <span class="eq" dir="ltr">A × B = −B × A</span>','أكبر قيمة عند θ = 90° أو 270° (sinθ = 1)','ينعدم عند θ = 0° أو 360°','يتساوى الضرب العددي والاتجاهي عند θ = 45°'],tip:'الضرب العددي يحب الزاوية 0°، والاتجاهي يحب 90°.',
 hq:{q:'<span class="eq" dir="ltr">A = 5</span> و<span class="eq" dir="ltr">B = 4</span> بينهما 120°. احسب <span class="eq" dir="ltr">A × B</span>.',s:['<span class="eq" dir="ltr">A × B = A B sinθ</span>','<span class="eq" dir="ltr">= 5 × 4 × sin120</span>','<span class="eq" dir="ltr">sin120 = 0.866</span>','<span class="eq" dir="ltr">= 17.32 unit</span>'],a:'<span class="eq" dir="ltr">17.32 unit</span> واتجاهه عمودي خارج من الورقة (لأعلى)'},
 pr:{q:'متى يكون مقدار الضرب الاتجاهي لمتجهين أكبر ما يمكن؟',o:['θ = 0°','θ = 45°','θ = 90°','θ = 180°'],a:2,m:['عند 0° تكون sin0 = 0، فينعدم الضرب الاتجاهي.','عند 45° يتساوى الضربان فقط، وليست هذه أكبر قيمة.','','sin180 = 0، فينعدم.'],h:'متى تكون sinθ = 1؟'}},
{t:'ضرب المتجه في عدد',an:'✖️➡️⬅️|pulse',x:'إذا ضربت متجهًا في <b>عدد موجب</b> يتغير <b>مقداره فقط</b> ويبقى اتجاهه. وإذا ضربته في <b>عدد سالب</b> يتغير مقداره و<b>ينعكس اتجاهه</b>.',
 k:['عدد موجب: يغيّر المقدار فقط','عدد سالب: يغيّر المقدار ويعكس الاتجاه'],
 hq:{q:'<span class="eq" dir="ltr">A = 6</span> و<span class="eq" dir="ltr">B = 10</span> بينهما 60°. احسب: <span class="eq" dir="ltr">A + B</span> و<span class="eq" dir="ltr">A · B</span> و<span class="eq" dir="ltr">A × B</span>.',s:['المحصلة: <span class="eq" dir="ltr">√(36 + 100 + 2×6×10×0.5) = √196 = 14</span>','العددي: <span class="eq" dir="ltr">6 × 10 × cos60 = 30</span>','الاتجاهي: <span class="eq" dir="ltr">6 × 10 × sin60 = 51.96</span>'],a:'<span class="eq" dir="ltr">R = 14</span> ، <span class="eq" dir="ltr">A·B = 30</span> ، <span class="eq" dir="ltr">A×B = 51.96</span> عمودي للخارج'},
 pr:{q:'ضرب متجه في العدد (−2):',o:['يضاعف مقداره فقط','يضاعف مقداره ويعكس اتجاهه','يعكس اتجاهه فقط','لا يغيّر شيئًا'],a:1,m:['نسيت الإشارة السالبة: السالب يعكس الاتجاه.','','الرقم 2 يضاعف المقدار أيضًا.','الضرب في أي عدد غير 1 يغيّر المقدار.'],h:'الإشارة ← الاتجاه، والرقم ← المقدار.'}}],
quiz:[
{k:'tf',q:'حاصل الضرب العددي لمتجهين كمية متجهة.',a:false,w:'ينتج عنه كمية عددية.'},
{k:'tf',q:'الضرب الاتجاهي عملية ليست إبدالية.',a:true},
{k:'mc',q:'ينعدم الضرب العددي لمتجهين عندما تكون الزاوية بينهما:',o:['0°','45°','90°','360°'],a:2},
{k:'mc',q:'يتساوى مقدار الضرب العددي مع الضرب الاتجاهي عند:',o:['0°','30°','45°','90°'],a:2},
{k:'why',q:'علل: الشغل كمية عددية.',a:'لأنه ناتج عن حاصل الضرب العددي لكميتين متجهتين.'},
{k:'why',q:'اذكر العوامل التي يتوقف عليها حاصل الضرب الاتجاهي لمتجهين.',a:'مقدار المتجهين، والزاوية بينهما.'},
{k:'why',q:'<span class="eq" dir="ltr">A = 5</span> و<span class="eq" dir="ltr">B = 4</span> بينهما 120°. احسب الضربين.',a:'<span class="eq" dir="ltr">A·B = 5×4×cos120 = −10</span> ، <span class="eq" dir="ltr">A×B = 5×4×sin120 = 17.32</span>'}]},

{c:'#0EA5E9',t:'تحليل المتجهات',s:'حركة المقذوفات · الدرس الثالث',slides:[
{t:'تحليل المتجه إلى مركبتين',v:'comp',x:'التحليل هو <b>عكس الجمع</b>: نستبدل بمتجه واحد <b>متجهين متعامدين</b> يسميان مركبتيه:<br><span class="eq" dir="ltr">Ax = A cosθ</span> (الأفقية)<br><span class="eq" dir="ltr">Ay = A sinθ</span> (الرأسية)',
 b:'تحليل المتجهات: استبدال متجه ما بمتجهين متعامدين يسميان مركبتي المتجه.',
 k:['إشارات المركبات حسب الربع: الأول (+,+) الثاني (−,+) الثالث (−,−) الرابع (+,−)','مقدار كل مركبة أقل من مقدار المتجه نفسه','عند 45°: المركبتان متساويتان (cos45 = sin45 = 0.707)'],
 hq:{q:'متجه سرعة <span class="eq" dir="ltr">v = 120 km/h</span> يصنع 35° مع المحور الأفقي الموجب (الربع الأول). احسب مركبتيه.',s:['<span class="eq" dir="ltr">vx = 120 × cos35</span>','<span class="eq" dir="ltr">= 98.29 km/h</span>','<span class="eq" dir="ltr">vy = 120 × sin35</span>','<span class="eq" dir="ltr">= 68.83 km/h</span>'],a:'<span class="eq" dir="ltr">vx = 98.29 km/h</span> ، <span class="eq" dir="ltr">vy = 68.83 km/h</span> (والإشارتان موجبتان لأنه في الربع الأول)'},
 calc:{t:'جرّب: حلّل المتجه',in:[['A','مقدار المتجه A','',10,1,50,1],['t','الزاوية θ','°',30,0,90,5]],f:'A*Math.cos(t*Math.PI/180)',o:'Ax',u:'',sh:'Ax = A cosθ ، Ay = A sinθ',x:'A*Math.sin(t*Math.PI/180)',xl:'Ay'},
 pr:{q:'المتجه نفسه (120 km/h بزاوية 35°) لكنه في الربع الثاني. المركبتان:',o:['(+98.29 , +68.83)','(−98.29 , +68.83)','(−98.29 , −68.83)','(+98.29 , −68.83)'],a:1,m:['هذا الربع الأول. في الربع الثاني يكون المتجه لليسار.','','هذا الربع الثالث (لليسار ولأسفل).','هذا الربع الرابع (لليمين ولأسفل).'],h:'الربع الثاني: يسار وأعلى.'}},
{t:'العملية العكسية: من المركبتين إلى المتجه',an:'🧩➡️🎯|pop',x:'إذا عرفت المركبتين تستطيع إيجاد المتجه:<br><span class="eq" dir="ltr">A = √(Ax² + Ay²)</span><br><span class="eq" dir="ltr">θ = tan⁻¹(Ay ÷ Ax)</span>',
 k:['العملية المعاكسة لتحليل المتجهات هي جمع المتجهات (وليس الطرح)','مجموع Ax وAy يساوي المتجه الأصلي'],
 hq:{q:'مركبتا العجلة <span class="eq" dir="ltr">ax = 3 m/s²</span> و<span class="eq" dir="ltr">ay = 4 m/s²</span>. احسب العجلة واتجاهها.',s:['<span class="eq" dir="ltr">a = √(3² + 4²) = √25</span>','<span class="eq" dir="ltr">a = 5 m/s²</span>','<span class="eq" dir="ltr">θ = tan⁻¹(4 ÷ 3)</span>','<span class="eq" dir="ltr">θ = 53.13°</span>'],a:'<span class="eq" dir="ltr">a = 5 m/s²</span> بزاوية <span class="eq" dir="ltr">53.13°</span>'},
 pr:{q:'<span class="eq" dir="ltr">Fx = 6 N</span> و<span class="eq" dir="ltr">Fy = 8 N</span>. مقدار القوة:',o:['14 N','10 N','2 N','48 N'],a:1,m:['لا نجمع المركبتين جمعًا عاديًا لأنهما متعامدتان.','','هذا الفرق بينهما، والمركبتان لا تُطرحان.','هذا حاصل الضرب.'],h:'<span class="eq" dir="ltr">√(36 + 64)</span>'}},
{t:'جسم على سطح مائل',v:'incl',x:'على سطح مائل بزاوية θ، نحلّل الوزن <span class="eq" dir="ltr">w = mg</span> إلى مركبتين:<br><span class="eq" dir="ltr">wx = w sinθ</span> (موازية للسطح، تسحب الجسم للأسفل)<br><span class="eq" dir="ltr">wy = w cosθ</span> (عمودية على السطح)',
 k:['<span class="eq" dir="ltr">w = m g</span> و<span class="eq" dir="ltr">g = 10 m/s²</span>','المركبة الموازية للسطح تستخدم sin','المركبة العمودية على السطح تستخدم cos'],
 hq:{q:'جسم كتلته 50 kg على سطح مائل بزاوية 30°. احسب مركبتي الوزن.',s:['<span class="eq" dir="ltr">w = 50 × 10 = 500 N</span>','<span class="eq" dir="ltr">wx = 500 × sin30 = 250 N</span>','<span class="eq" dir="ltr">wy = 500 × cos30 = 433 N</span>'],a:'<span class="eq" dir="ltr">wx = 250 N</span> ، <span class="eq" dir="ltr">wy = 433 N</span>'},
 pr:{q:'جسم وزنه 200 N على سطح مائل بزاوية 30°. المركبة الموازية للسطح:',o:['173.2 N','100 N','200 N','400 N'],a:1,m:['هذه المركبة العمودية <span class="eq" dir="ltr">w cosθ</span>، والمطلوب الموازية.','','هذا الوزن كله، والمركبة دائمًا أصغر منه.','المركبة لا يمكن أن تكون أكبر من الوزن.'],h:'<span class="eq" dir="ltr">w sin30 = 200 × 0.5</span>'}},
{t:'المحصلة بطريقة التحليل',an:'➕🧮📐|float',x:'لجمع عدة قوى:<br>① حلّل كل قوة إلى <span class="eq" dir="ltr">Fx</span> و<span class="eq" dir="ltr">Fy</span><br>② اجمع: <span class="eq" dir="ltr">Rx = ΣFx</span> و<span class="eq" dir="ltr">Ry = ΣFy</span> (انتبه للإشارات)<br>③ <span class="eq" dir="ltr">R = √(Rx² + Ry²)</span> و<span class="eq" dir="ltr">θ = tan⁻¹(Ry ÷ Rx)</span>',
 k:['اكتب جدولًا: القوة · Fx · Fy','القوة على المحور x فقط: Fy = 0','القوة على المحور y فقط: Fx = 0'],
 hq:{q:'قوتان: <span class="eq" dir="ltr">F₁ = 20 N</span> على المحور الأفقي الموجب، و<span class="eq" dir="ltr">F₂ = 20 N</span> بزاوية 60°. احسب المحصلة بالتحليل.',s:['F₁: <span class="eq" dir="ltr">Fx = 20 ، Fy = 0</span>','F₂: <span class="eq" dir="ltr">Fx = 20 cos60 = 10 ، Fy = 20 sin60 = 17.32</span>','<span class="eq" dir="ltr">Rx = 30 ، Ry = 17.32</span>','<span class="eq" dir="ltr">R = √(900 + 300) = 34.64 N</span> ، <span class="eq" dir="ltr">θ = tan⁻¹(17.32 ÷ 30) = 30°</span>'],a:'<span class="eq" dir="ltr">R = 34.64 N</span> بزاوية 30°'},
 pr:{q:'<span class="eq" dir="ltr">Rx = −202.51 N</span> و<span class="eq" dir="ltr">Ry = 692.08 N</span>. مقدار المحصلة تقريبًا:',o:['489.6 N','721.1 N','894.6 N','692 N'],a:1,m:['طرحت المركبتين، والصحيح الجذر التربيعي لمجموع المربعين.','','جمعت القيمتين المطلقتين جمعًا عاديًا.','هذه Ry فقط، ونسيت Rx.'],h:'المربع يلغي الإشارة السالبة: <span class="eq" dir="ltr">√(202.51² + 692.08²)</span>'}}],
quiz:[
{k:'tf',q:'العملية المعاكسة لتحليل المتجهات هي طرح المتجهات.',a:false,w:'العملية المعاكسة هي جمع المتجهات.'},
{k:'mc',q:'متجه في الربع الثالث تكون مركبتاه:',o:['(+ , +)','(− , +)','(− , −)','(+ , −)'],a:2},
{k:'mc',q:'تتساوى المركبة الأفقية والرأسية لمتجه عندما تكون زاويته:',o:['30°','45°','60°','90°'],a:1},
{k:'mc',q:'جسم كتلته 50 kg على سطح مائل 30°. مركبة الوزن العمودية على السطح:',o:['250 N','433 N','500 N','50 N'],a:1},
{k:'why',q:'علل: مقدار المركبة الأفقية أو الرأسية أقل من مقدار المتجه نفسه.',a:'لأن sinθ وcosθ أقل من الواحد الصحيح دائمًا، فتكون المركبة أقل من مقدار المتجه.'},
{k:'why',q:'عرّف تحليل المتجهات.',a:'عملية يتم فيها الاستعاضة عن متجه مفرد بمتجهين متعامدين يسميان مركبتي المتجه.'},
{k:'why',q:'<span class="eq" dir="ltr">ax = −3</span> و<span class="eq" dir="ltr">ay = 4 m/s²</span>. احسب مقدار العجلة.',a:'<span class="eq" dir="ltr">a = √(9 + 16) = 5 m/s²</span>'}]},

/* ===== المقذوفات ===== */
{c:'#F97316',t:'حركة المقذوف بزاوية',s:'حركة المقذوفات · الدرس الرابع',slides:[
{t:'ما المقذوف؟',v:'proj',x:'المقذوفات أجسام تُقذف في الهواء وتتعرض لجاذبية الأرض، مثل قذيفة مدفع أو حجر. تتبع مسارًا منحنيًا (<b>قطع مكافئ</b>) لأن حركتها <b>مركبة من حركتين مستقلتين</b>:<br>• <b>أفقية</b> بسرعة منتظمة (لا قوة أفقية ← لا عجلة أفقية)<br>• <b>رأسية</b> بعجلة منتظمة (الجاذبية g)',
 b:'حركة القذيفة: حركة مركبة من حركتين إحداهما منتظمة السرعة على المحور الأفقي والأخرى منتظمة العجلة على المحور الرأسي.',
 k:['<span class="eq" dir="ltr">vx = v₀ cosθ</span> ثابتة في كل نقاط المسار','<span class="eq" dir="ltr">vy₀ = v₀ sinθ</span> تتناقص حتى تصبح صفرًا عند أقصى ارتفاع ثم تزداد أثناء الهبوط','الحركتان الأفقية والرأسية غير مترابطتين'],
 hq:{q:'علل: عدم وجود عجلة أفقية للجسم المقذوف بزاوية.',s:['العجلة تنتج عن قوة','ما القوة الأفقية المؤثرة على القذيفة (بإهمال الهواء)؟ لا توجد','إذن العجلة الأفقية صفر والسرعة الأفقية ثابتة'],a:'بسبب غياب القوة الأفقية المؤثرة على الجسم، فيتحرك أفقيًا بسرعة منتظمة وعجلة صفرية.'},
 pr:{q:'عند أقصى ارتفاع للقذيفة تكون:',o:['vx = 0 و vy = 0','vx ثابتة و vy = 0','vx = 0 و vy أكبر ما يمكن','السرعة الكلية صفرًا'],a:1,m:['vx لا تصبح صفرًا أبدًا، فهي ثابتة طوال الرحلة.','','العكس: vx ثابتة وvy هي التي تنعدم.','السرعة الكلية عند القمة = vx، وليست صفرًا.'],h:'أيّ المركبتين ثابتة؟'}},
{t:'قوانين المقذوف بزاوية',an:'🎯📐⏱️|pop',x:'<span class="eq" dir="ltr">t = v₀ sinθ ÷ g</span> زمن الوصول لأقصى ارتفاع<br><span class="eq" dir="ltr">T = 2t</span> زمن الوصول للهدف<br><span class="eq" dir="ltr">hmax = v₀² sin²θ ÷ 2g</span> أقصى ارتفاع<br><span class="eq" dir="ltr">R = v₀² sin2θ ÷ g</span> المدى الأفقي',
 b:'المدى: المسافة الأفقية التي تقطعها القذيفة من نقطة القذف حتى الهدف.',
 k:['زمن الوصول للهدف = ضعف زمن الوصول لأقصى ارتفاع','تتوقف هذه الكميات على: زاوية الإطلاق، والسرعة الابتدائية، وعجلة الجاذبية'],
 hq:{q:'مدفع يطلق قذيفة بسرعة 20 m/s بزاوية 60°. احسب: t ، T ، hmax ، R.',s:['<span class="eq" dir="ltr">t = 20 × sin60 ÷ 10 = 1.73 s</span>','<span class="eq" dir="ltr">T = 2 × 1.73 = 3.46 s</span>','<span class="eq" dir="ltr">hmax = 400 × (0.866)² ÷ 20 = 15 m</span>','<span class="eq" dir="ltr">R = 400 × sin120 ÷ 10 = 34.64 m</span>'],a:'<span class="eq" dir="ltr">1.73 s</span> ، <span class="eq" dir="ltr">3.46 s</span> ، <span class="eq" dir="ltr">15 m</span> ، <span class="eq" dir="ltr">34.64 m</span>'},
 calc:{t:'جرّب: أطلق القذيفة',in:[['v','السرعة الابتدائية v₀','m/s',20,5,60,1],['t','زاوية الإطلاق θ','°',60,5,85,5]],f:'v*v*Math.sin(2*t*Math.PI/180)/10',o:'R',u:'m',sh:'R = v₀² sin2θ ÷ g',x:'v*v*Math.pow(Math.sin(t*Math.PI/180),2)/20',xl:'أقصى ارتفاع hmax (m)'},
 pr:{q:'قذيفة بسرعة 30 m/s بزاوية 30°. زمن الوصول لأقصى ارتفاع:',o:['3 s','1.5 s','2.6 s','0.75 s'],a:1,m:['3 s هو زمن الوصول <b>للهدف</b> (ضعف زمن القمة).','','استخدمت cos30 بدل sin30.','قسمت على 2g، وزمن القمة يُقسم على g فقط.'],h:'<span class="eq" dir="ltr">30 × 0.5 ÷ 10</span>'}},
{t:'معادلة المسار',an:'〰️📈✏️|swing',x:'هي علاقة بين الإزاحة الأفقية x والرأسية y <b>خالية من الزمن</b>:<br><span class="eq" dir="ltr">y = tanθ · x − g x² ÷ (2 v₀² cos²θ)</span>',
 k:['معادلة المسار تتوقف على: زاوية الإطلاق، والسرعة الابتدائية، وعجلة الجاذبية'],
 hq:{q:'قذيفة بسرعة 400 m/s بزاوية 30°. اكتب معادلة مسارها.',s:['<span class="eq" dir="ltr">tan30 = 0.577</span>','المقام: <span class="eq" dir="ltr">2 × 400² × cos²30 = 2 × 160000 × 0.75 = 240000</span>','<span class="eq" dir="ltr">g ÷ 240000 = 10 ÷ 240000 = 4.17 × 10⁻⁵</span>'],a:'<span class="eq" dir="ltr">y = 0.577 x − 4.17 × 10⁻⁵ x²</span>'},
 pr:{q:'معادلة المسار تربط بين:',o:['السرعة والزمن','x و y دون الزمن','الارتفاع والزمن','المدى والكتلة'],a:1,m:['هذه معادلة السرعة، لا المسار.','','هذه معادلة الحركة الرأسية، وفيها الزمن.','الكتلة لا تظهر في قوانين المقذوفات أصلًا.'],h:'«خالية من متغير الزمن».'}}],
quiz:[
{k:'tf',q:'المركبة الأفقية لسرعة القذيفة ثابتة عند جميع نقاط المسار.',a:true},
{k:'tf',q:'زمن الوصول للهدف يساوي نصف زمن الوصول لأقصى ارتفاع.',a:false,w:'يساوي ضعفه.'},
{k:'mc',q:'مسار المقذوف بزاوية θ (بإهمال الهواء):',o:['خط مستقيم','دائرة','قطع مكافئ','نصف دائرة'],a:2},
{k:'mc',q:'قذيفة 20 m/s بزاوية 60°. أقصى ارتفاع:',o:['34.64 m','15 m','20 m','1.73 m'],a:1},
{k:'why',q:'علل: تتبع المقذوفات مسارًا منحنيًا بعد انطلاقها.',a:'لأن الحركة الأفقية والرأسية للقذيفة غير مترابطتين: أفقية منتظمة السرعة ورأسية منتظمة العجلة.'},
{k:'why',q:'اذكر العوامل التي يتوقف عليها المدى الأفقي.',a:'زاوية الإطلاق، والسرعة الابتدائية، وعجلة الجاذبية الأرضية.'},
{k:'why',q:'قذيفة بسرعة 30 m/s بزاوية 30°. احسب المدى.',a:'<span class="eq" dir="ltr">R = 900 × sin60 ÷ 10 = 77.94 m</span>'}]},

{c:'#EA580C',t:'المقذوف الأفقي وزاوية الإطلاق',s:'حركة المقذوفات · الدرس الخامس',slides:[
{t:'القذف من مكان مرتفع بزاوية صفر',v:'horiz',x:'إذا قُذف جسم <b>أفقيًا</b> من ارتفاع، تكون <span class="eq" dir="ltr">vy₀ = 0</span>، فيسقط رأسيًا كأنه سقط سقوطًا حرًا، ويتحرك أفقيًا بسرعة ثابتة:<br><span class="eq" dir="ltr">y = ½ g t²</span> ← نوجد الزمن<br><span class="eq" dir="ltr">vx = x ÷ t</span> ← نوجد السرعة الأفقية',
 k:['المسار: نصف قطع مكافئ','السرعة الابتدائية هي نفسها vx (عند أعلى نقطة)'],
 hq:{q:'رُمي جسم أفقيًا من ارتفاع 20 m، فكانت إزاحته الأفقية 25 m. احسب الزمن والسرعة الابتدائية.',s:['<span class="eq" dir="ltr">20 = ½ × 10 × t²</span>','<span class="eq" dir="ltr">t² = 4 ← t = 2 s</span>','<span class="eq" dir="ltr">vx = 25 ÷ 2 = 12.5 m/s</span>','<span class="eq" dir="ltr">vy₀ = 0</span>'],a:'<span class="eq" dir="ltr">t = 2 s</span> ، <span class="eq" dir="ltr">v₀ = vx = 12.5 m/s</span>'},
 calc:{t:'جرّب: من أي ارتفاع؟',in:[['h','الارتفاع y','m',20,5,125,5],['x','الإزاحة الأفقية x','m',25,5,150,5]],f:'Math.sqrt(2*h/10)',o:'t',u:'s',sh:'t = √(2y ÷ g) ، vx = x ÷ t',x:'x/Math.sqrt(2*h/10)',xl:'السرعة الأفقية vx (m/s)'},
 pr:{q:'رُمي حجر أفقيًا من ارتفاع 45 m فسقط على بعد 60 m. سرعته الأفقية:',o:['3 m/s','20 m/s','1.33 m/s','30 m/s'],a:1,m:['هذا الزمن، لا السرعة. أكمل: <span class="eq" dir="ltr">60 ÷ 3</span>.','','قسمت 60 على 45 مباشرة، والارتفاع ليس زمنًا.','نسيت الجذر: <span class="eq" dir="ltr">t² = 9 ← t = 3</span>.'],h:'<span class="eq" dir="ltr">45 = 5t² ← t = 3 s</span>'}},
{t:'زاوية الإطلاق والمدى والارتفاع',v:'angles',x:'• بزيادة الزاوية من 0° إلى 90° <b>يزداد أقصى ارتفاع</b> (لأن المركبة الرأسية تزداد).<br>• المدى <b>يزداد حتى 45°</b> ثم يقل. <b>أكبر مدى عند 45°</b>.<br>• أي <b>زاويتين مجموعهما 90°</b> لهما <b>المدى نفسه</b>: (15°،75°) (30°،60°) (20°،70°) (10°،80°).',
 k:['زاوية 0°: نصف قطع مكافئ','زاوية θ: قطع مكافئ','زاوية 90°: خط رأسي','بوجود الهواء: قطع مكافئ غير حقيقي ويقل المدى','قذيفتان مختلفتا الكتلة بنفس v₀ وθ ← نفس المدى والارتفاع (بإهمال الهواء)'],
 hq:{q:'علل: القذيفة المطلقة بزاوية 75° مداها يساوي مدى القذيفة المطلقة بزاوية 15° (بنفس السرعة).',s:['اجمع الزاويتين: <span class="eq" dir="ltr">75 + 15 = 90°</span>','<span class="eq" dir="ltr">sin150 = sin30 = 0.5</span> فيتساوى المدى'],a:'لأن مجموع الزاويتين 90°، وأي زاويتين مجموعهما 90° يكون لهما المدى نفسه.'},
 pr:{q:'قذيفة بزاوية 20° لها المدى نفسه لقذيفة بزاوية:',o:['40°','70°','160°','45°'],a:1,m:['الضعف ليس القاعدة؛ القاعدة أن المجموع 90°.','','هذا مجموع 180°، والقاعدة 90°.','45° تعطي أكبر مدى فقط.'],h:'<span class="eq" dir="ltr">90 − 20</span>'}},
{t:'السرعة في الصعود والهبوط',an:'⬆️⬇️⚖️|float',x:'السرعة التي تفقدها القذيفة أثناء الصعود هي نفسها التي تكتسبها أثناء الهبوط، لأن <b>عجلة التباطؤ صعودًا = عجلة التسارع هبوطًا = g</b>.',
 k:['زمن الصعود = زمن الهبوط (إذا عادت لنفس المستوى)','الكتلة لا تؤثر في حركة المقذوف (بإهمال الهواء)'],
 hq:{q:'أُطلقت قذيفتان بالسرعة نفسها، الأولى بزاوية 30° والثانية بزاوية 60°. أيهما أعلى ارتفاعًا؟ ولماذا؟',s:['أقصى ارتفاع يعتمد على <span class="eq" dir="ltr">sin²θ</span>','<span class="eq" dir="ltr">sin60 > sin30</span>','المركبة الرأسية للثانية أكبر'],a:'الثانية (60°)، لأن مركبة سرعتها الرأسية أكبر فيزداد أقصى ارتفاع.'},
 pr:{q:'أُطلقت كرتان: كتلة الأولى 1 kg والثانية 5 kg بنفس السرعة والزاوية (بإهمال الهواء):',o:['الثقيلة تصل أبعد','الخفيفة تصل أبعد','لهما المدى والارتفاع نفسهما','الثقيلة أعلى ارتفاعًا'],a:2,m:['الكتلة لا تظهر في قانون المدى <span class="eq" dir="ltr">R = v₀² sin2θ ÷ g</span>.','الكتلة لا تظهر في القانون، فلا أثر لها.','','الكتلة لا تظهر في قانون أقصى ارتفاع أيضًا.'],h:'ابحث عن m في القوانين.'}}],
quiz:[
{k:'tf',q:'أكبر مدى للقذيفة يكون عند زاوية 45°.',a:true},
{k:'tf',q:'بوجود مقاومة الهواء يزداد مدى القذيفة.',a:false,w:'يقل المدى ويصبح المسار قطعًا مكافئًا غير حقيقي.'},
{k:'mc',q:'عند إطلاق قذيفة بزاوية 90° يكون مسارها:',o:['قطع مكافئ','نصف قطع مكافئ','خط رأسي','دائرة'],a:2},
{k:'mc',q:'زاويتان لهما المدى نفسه:',o:['30° و 45°','25° و 65°','40° و 60°','10° و 70°'],a:1},
{k:'mc',q:'جسم رُمي أفقيًا من ارتفاع 20 m. زمن وصوله للأرض:',o:['4 s','2 s','1 s','20 s'],a:1},
{k:'why',q:'علل: السرعة التي تفقدها القذيفة أثناء صعودها هي نفسها التي تكتسبها أثناء الهبوط.',a:'لأن عجلة التسارع أثناء الهبوط تساوي عجلة التباطؤ أثناء الصعود، وهي عجلة الجاذبية g.'},
{k:'why',q:'علل: قذيفة بزاوية أكبر (بنفس السرعة) يكون ارتفاعها أكبر.',a:'بسبب زيادة مقدار المركبة الرأسية للسرعة فيزداد أقصى ارتفاع.'}]},

/* ===== الحركة الدائرية ===== */
{c:'#8B5CF6',t:'وصف الحركة الدائرية',s:'الحركة الدائرية · الدرس السادس',slides:[
{t:'ما الحركة الدائرية؟',an:'🎡🌍⚛️|spin',x:'هي حركة جسم على مسار دائري مع المحافظة على <b>مسافة ثابتة من مركز الدوران</b>. نوعان:<br>① <b>دوران محوري (مغزلي)</b>: حول محور يمر بالجسم نفسه، مثل دوران الأرض حول نفسها والساقية الدوارة.<br>② <b>دوران مداري</b>: حول محور خارج الجسم، مثل دوران الأرض حول الشمس والإلكترونات حول النواة.',
 b:'الحركة الدائرية المنتظمة: حركة الجسم عندما يقطع أقواسًا متساوية في أزمنة متساوية.',
 k:['محور الدوران: الخط المستقيم الذي تحدث حوله الحركة الدورانية'],
 hq:{q:'صنّف: دوران الأرض حول الشمس، ودوران الأرض حول نفسها.',s:['هل المحور يمر داخل الأرض؟','حول نفسها: المحور داخلها ← محوري','حول الشمس: المحور خارجها ← مداري'],a:'حول الشمس: مداري · حول نفسها: محوري (مغزلي)'},
 pr:{q:'دوران الإلكترونات حول النواة دوران:',o:['محوري','مداري','مغزلي','خطي'],a:1,m:['المحور هنا لا يمر بالإلكترون نفسه.','','المغزلي هو نفسه المحوري.','الحركة دائرية لا خطية.'],h:'المحور خارج الإلكترون.'}},
{t:'الزمن الدوري والتردد',v:'circ',x:'<span class="eq" dir="ltr">T = t ÷ n</span> زمن دورة واحدة (s)<br><span class="eq" dir="ltr">f = n ÷ t</span> عدد الدورات في الثانية (Hz)<br><span class="eq" dir="ltr">f = 1 ÷ T</span> التردد مقلوب الزمن الدوري',
 b:'الزمن الدوري: الزمن اللازم لعمل دورة كاملة. التردد: عدد الدورات في الثانية الواحدة.',
 k:['n = عدد الدورات، t = الزمن الكلي'],
 hq:{q:'جسم يعمل 10 دورات في 20 s. احسب T و f.',s:['<span class="eq" dir="ltr">T = 20 ÷ 10 = 2 s</span>','<span class="eq" dir="ltr">f = 10 ÷ 20 = 0.5 Hz</span>','للتأكد: <span class="eq" dir="ltr">1 ÷ 2 = 0.5</span> ✔'],a:'<span class="eq" dir="ltr">T = 2 s</span> ، <span class="eq" dir="ltr">f = 0.5 Hz</span>'},
 pr:{q:'جسم تردده 10 Hz. زمنه الدوري:',o:['10 s','0.1 s','1 s','100 s'],a:1,m:['التردد والزمن الدوري مقلوبان، لا متساويان.','','<span class="eq" dir="ltr">1 ÷ 10</span> ليست 1.','ضربت بدل القسمة.'],h:'<span class="eq" dir="ltr">T = 1 ÷ f</span>'}},
{t:'الإزاحة الزاوية والراديان',an:'📐🔄🏃|spin',x:'الإزاحة الزاوية θ هي الزاوية التي يمسحها الجسم. وطول القوس: <span class="eq" dir="ltr">S = r θ</span> (θ بالراديان).<br><span class="eq" dir="ltr">360° = 2π rad</span> ، <span class="eq" dir="ltr">1 rad = 57.3°</span><br>دورة كاملة: <span class="eq" dir="ltr">S = 2πr</span> ، و N دورة: <span class="eq" dir="ltr">S = N × 2πr</span>',
 k:['90° = π/2 ، 180° = π ، 60° = π/3 ، 45° = π/4 ، 30° = π/6'],
 hq:{q:'لاعب يركض على مسار دائري نصف قطره 200 m من الشرق إلى الشمال. احسب المسافة. ثم مسافة دورتين.',s:['من الشرق للشمال = ربع دورة = <span class="eq" dir="ltr">π/2 rad</span>','<span class="eq" dir="ltr">S = 200 × π/2 = 100π = 314 m</span>','دورتان: <span class="eq" dir="ltr">S = 2 × 2π × 200 = 800π</span>','<span class="eq" dir="ltr">= 2512 m</span>'],a:'<span class="eq" dir="ltr">314 m</span> ، ودورتان <span class="eq" dir="ltr">2512 m</span>'},
 pr:{q:'180° بالراديان تساوي:',o:['2π','π','π/2','π/3'],a:1,m:['2π تساوي 360°.','','π/2 تساوي 90°.','π/3 تساوي 60°.'],h:'نصف دورة.'}},
{t:'السرعة الخطية والسرعة الزاوية',calc:{t:'جرّب: السرعة الخطية',in:[['r','نصف القطر r','m',2,0.5,20,0.5],['T','الزمن الدوري T','s',30,1,60,1]],f:'2*3.1416*r/T',o:'v',u:'m/s',sh:'v = 2πr ÷ T',x:'2*3.1416/T',xl:'السرعة الزاوية ω (rad/s)'},x:'<b>السرعة الخطية (المماسية)</b>: طول القوس في وحدة الزمن، واتجاهها المماس:<br><span class="eq" dir="ltr">v = 2πr ÷ T = 2πrf</span><br><b>السرعة الزاوية ω</b>: الزاوية التي يمسحها نصف القطر في وحدة الزمن:<br><span class="eq" dir="ltr">ω = 2π ÷ T = 2πf</span><br>والعلاقة بينهما: <span class="eq" dir="ltr">v = r ω</span>',
 k:['كل أجزاء الجسم الدوار لها السرعة الزاوية نفسها','السرعة الخطية تزداد بالابتعاد عن المركز','عند المركز: سرعة زاوية ولا توجد سرعة خطية','v تتوقف على: نصف القطر والزمن الدوري (أو التردد)'],
 hq:{q:'جسم على دائرة قطرها 400 cm يعمل دورة كل 20 s. احسب ω و v.',s:['انتبه: القطر 400 cm ← <span class="eq" dir="ltr">r = 200 cm = 2 m</span>','<span class="eq" dir="ltr">ω = 2π ÷ 20 = 0.314 rad/s</span>','<span class="eq" dir="ltr">v = r ω = 2 × 0.314 = 0.628 m/s</span>'],a:'<span class="eq" dir="ltr">ω = 0.314 rad/s</span> ، <span class="eq" dir="ltr">v = 0.628 m/s</span>'},
 pr:{q:'علل: تسمى سرعة الجسم على مسار دائري بالسرعة المماسية.',o:['لأن مقدارها ثابت','لأن اتجاهها عند أي نقطة هو المماس','لأنها نحو المركز','لأنها تساوي السرعة الزاوية'],a:1,m:['ثبات المقدار ليس سبب التسمية.','','الذي نحو المركز هو العجلة المركزية.','هما مختلفتان: <span class="eq" dir="ltr">v = rω</span>.'],h:'الاسم من الاتجاه.'}}],
quiz:[
{k:'tf',q:'التردد هو مقلوب الزمن الدوري.',a:true},
{k:'tf',q:'جميع أجزاء القرص الدوار لها السرعة الخطية نفسها.',a:false,w:'لها السرعة الزاوية نفسها، أما الخطية فتزداد بزيادة نصف القطر.'},
{k:'mc',q:'دوران الأرض حول نفسها دوران:',o:['مداري','محوري','خطي','متذبذب'],a:1},
{k:'mc',q:'جسم يعمل 10 دورات في 20 s. تردده:',o:['2 Hz','0.5 Hz','200 Hz','10 Hz'],a:1},
{k:'mc',q:'<span class="eq" dir="ltr">1 rad</span> يساوي تقريبًا:',o:['90°','57.3°','180°','3.14°'],a:1},
{k:'why',q:'علل: في الحركة الدائرية لجميع الأجزاء السرعة الزاوية نفسها بالرغم من اختلاف السرعة الخطية.',a:'لأن السرعة الخطية تتغير باختلاف بعد الجزء عن محور الدوران (v = rω)، أما السرعة الزاوية فتعتمد على الزمن الدوري فقط وهو واحد لكل الأجزاء.'},
{k:'why',q:'جسم على دائرة نصف قطرها 2 m يعمل دورتين في 60 s. احسب v.',a:'<span class="eq" dir="ltr">T = 30 s</span> ، <span class="eq" dir="ltr">v = 2π × 2 ÷ 30 = 0.418 m/s</span>'}]},

{c:'#7C3AED',t:'العجلة في الحركة الدائرية',s:'الحركة الدائرية · الدرس السابع',slides:[
{t:'سرعة ثابتة ومع ذلك يتسارع!',v:'circ',x:'في الحركة الدائرية المنتظمة <b>مقدار</b> السرعة ثابت، لكن <b>اتجاهها</b> يتغير كل لحظة. وتغيُّر الاتجاه يعني وجود <b>عجلة</b>. فالجسم متسارع رغم ثبات مقدار سرعته.',
 k:['العجلة المماسية <span class="eq" dir="ltr">at = 0</span> في الحركة المنتظمة (المقدار ثابت)','العجلة المركزية <span class="eq" dir="ltr">ac</span> اتجاهها نحو المركز'],
 hq:{q:'علل: رغم أن سرعة الجسم ثابتة في الحركة الدائرية المنتظمة إلا أنه يتحرك بعجلة.',s:['العجلة = تغير السرعة','السرعة متجه: مقدار + اتجاه','المقدار ثابت لكن الاتجاه يتغير'],a:'لأن العجلة تنشأ من اختلاف اتجاه السرعة الخطية وليس من اختلاف مقدارها.'},
 pr:{q:'العجلة المماسية لجسم في حركة دائرية منتظمة:',o:['أكبر ما يمكن','تساوي صفرًا','نحو المركز','تساوي ac'],a:1,m:['المماسية تغيّر المقدار، والمقدار هنا ثابت.','','الذي نحو المركز هو العجلة المركزية.','هما مختلفتان؛ المماسية صفر في هذه الحالة.'],h:'هل يتغير مقدار السرعة؟'}},
{t:'العجلة المركزية',calc:{t:'جرّب: العجلة المركزية',in:[['v','السرعة الخطية v','m/s',5,1,40,1],['r','نصف القطر r','m',50,0.5,100,0.5]],f:'v*v/r',o:'ac',u:'m/s²',sh:'ac = v² ÷ r'},x:'<span class="eq" dir="ltr">ac = v² ÷ r = ω² r</span><br>تتوقف على: <b>السرعة الخطية</b> و<b>نصف القطر</b>.',
 k:['مضاعفة السرعة تضاعف ac أربع مرات','زيادة نصف القطر (بنفس v) تقلل ac'],
 hq:{q:'جسم يدور على مسار نصف قطره 50 cm بتردد 4 Hz. احسب T و v و ω و ac.',s:['<span class="eq" dir="ltr">T = 1 ÷ 4 = 0.25 s</span> و<span class="eq" dir="ltr">r = 0.5 m</span>','<span class="eq" dir="ltr">v = 2π × 0.5 × 4 = 12.57 m/s</span>','<span class="eq" dir="ltr">ω = 2π × 4 = 25.13 rad/s</span>','<span class="eq" dir="ltr">ac = ω² r = 25.13² × 0.5 ≈ 315.8 m/s²</span>'],a:'<span class="eq" dir="ltr">T = 0.25 s</span> ، <span class="eq" dir="ltr">v = 12.57 m/s</span> ، <span class="eq" dir="ltr">ω = 25.13 rad/s</span> ، <span class="eq" dir="ltr">ac ≈ 315.8 m/s²</span>'},
 pr:{q:'سيارة سرعتها 5 m/s على مسار نصف قطره 50 m. عجلتها المركزية:',o:['0.1 m/s²','0.5 m/s²','10 m/s²','250 m/s²'],a:1,m:['قسمت 5 على 50 دون تربيع السرعة.','','قسمت 50 على 5 (عكست القانون).','نسيت القسمة على r.'],h:'<span class="eq" dir="ltr">25 ÷ 50</span>'}},
{t:'العجلة الزاوية',an:'🌀📉0️⃣|pulse',x:'العجلة الزاوية مقدار التغير في السرعة الزاوية خلال وحدة الزمن:<br><span class="eq" dir="ltr">α = Δω ÷ Δt</span><br>في الحركة الدائرية <b>المنتظمة</b> تكون السرعة الزاوية ثابتة، فـ<span class="eq" dir="ltr">Δω = 0</span> ← <b>العجلة الزاوية صفر</b>.',
 k:['العجلة الزاوية تتوقف على: التغير في السرعة الزاوية، والزمن'],
 hq:{q:'علل: العجلة الزاوية في الحركة الدائرية المنتظمة تساوي صفرًا.',s:['في الحركة المنتظمة: أقواس متساوية في أزمنة متساوية','إذن ω ثابتة','<span class="eq" dir="ltr">Δω = 0 ← α = 0</span>'],a:'لأن السرعة الزاوية للجسم ثابتة، وبالتالي <span class="eq" dir="ltr">Δω = 0</span>.'},
 pr:{q:'في الحركة الدائرية المنتظمة، أيّ العجلات الآتية لا تساوي صفرًا؟',o:['المماسية','الزاوية','المركزية','كلها صفر'],a:2,m:['المماسية صفر لأن مقدار v ثابت.','الزاوية صفر لأن ω ثابتة.','','المركزية موجودة دائمًا لأن الاتجاه يتغير.'],h:'أيها مسؤولة عن تغير الاتجاه؟'}}],
quiz:[
{k:'tf',q:'الجسم في الحركة الدائرية المنتظمة يتحرك بعجلة.',a:true},
{k:'tf',q:'العجلة الزاوية في الحركة الدائرية المنتظمة لا تساوي صفرًا.',a:false,w:'تساوي صفرًا لأن ω ثابتة.'},
{k:'mc',q:'اتجاه العجلة المركزية:',o:['المماس','خارج الدائرة','نحو المركز','عمودي على المستوى'],a:2},
{k:'mc',q:'إذا تضاعفت السرعة الخطية (بنفس r) فإن العجلة المركزية:',o:['تتضاعف','تزداد 4 مرات','تقل للنصف','لا تتغير'],a:1},
{k:'why',q:'اذكر العوامل التي تتوقف عليها العجلة المركزية.',a:'السرعة الخطية، ونصف القطر.'},
{k:'why',q:'علل: العجلة المماسية لجسم يتحرك حركة دائرية منتظمة تساوي صفرًا.',a:'لأن السرعة الخطية ثابتة المقدار، فلا يوجد تغير في مقدارها.'}]},

{c:'#9333EA',t:'القوة الجاذبة المركزية',s:'الحركة الدائرية · الدرس الثامن',slides:[
{t:'القوة التي تمسك الجسم في الدائرة',v:'circ',x:'القوة الجاذبة المركزية هي القوة التي تسبب الحركة الدائرية، واتجاهها <b>دائمًا نحو المركز</b>:<br><span class="eq" dir="ltr">Fc = m ac = m v² ÷ r = m ω² r</span>',
 b:'القوة الجاذبة المركزية: القوة التي تسبب الحركة الدائرية للكتلة ويكون اتجاهها دائمًا نحو مركز الدائرة.',
 k:['تتوقف على: الكتلة، والسرعة (خطية أو زاوية)، ونصف القطر','إذا انقطع الخيط: يتحرك الجسم في خط مستقيم مماسي (القانون الأول لنيوتن - القصور الذاتي)','في الغسالة: تخرج المياه من الفتحات بالقصور الذاتي، وتبقى الملابس'],
 hq:{q:'سيارة كتلتها 1500 kg على طريق دائري نصف قطره 50 m، تعمل 5 دورات في 314 s. احسب T و ω و v و ac و Fc.',s:['<span class="eq" dir="ltr">T = 314 ÷ 5 = 62.8 s</span>','<span class="eq" dir="ltr">ω = 2π ÷ 62.8 = 0.1 rad/s</span> ، <span class="eq" dir="ltr">v = 50 × 0.1 = 5 m/s</span>','<span class="eq" dir="ltr">ac = 25 ÷ 50 = 0.5 m/s²</span>','<span class="eq" dir="ltr">Fc = 1500 × 0.5 = 750 N</span>'],a:'<span class="eq" dir="ltr">T = 62.8 s</span> ، <span class="eq" dir="ltr">ω = 0.1 rad/s</span> ، <span class="eq" dir="ltr">v = 5 m/s</span> ، <span class="eq" dir="ltr">ac = 0.5 m/s²</span> ، <span class="eq" dir="ltr">Fc = 750 N</span>'},
 pr:{q:'ماذا يحدث لجسم يدور مربوطًا بخيط إذا انقطع الخيط؟',o:['يستمر في الدوران','يتحرك نحو المركز','يتحرك في خط مستقيم في اتجاه المماس','يتوقف فورًا'],a:2,m:['بزوال القوة المركزية لا شيء يجبره على الدوران.','لم تعد هناك قوة تسحبه للمركز.','','القصور الذاتي يبقيه متحركًا بسرعته.'],h:'القانون الأول لنيوتن.'}},
{t:'السيارة على منعطف أفقي',v:'road',x:'على الطريق الأفقي يتوازن الوزن W ورد الفعل N، فتكون <b>قوة الاحتكاك</b> هي القوة المركزية الوحيدة:<br><span class="eq" dir="ltr">fs = μ m g</span><br>• <span class="eq" dir="ltr">fs ≥ Fc</span> ← تلتف بأمان<br>• <span class="eq" dir="ltr">fs < Fc</span> ← تنزلق، ويجب تقليل السرعة',
 b:'معامل الاحتكاك μ: النسبة بين قوة الاحتكاك وقوة رد الفعل.',
 k:['السرعة الآمنة: <span class="eq" dir="ltr">v = √(μ g r)</span>','في المطر يقل μ فتنزلق السيارات بسهولة'],
 hq:{q:'سيارة 1000 kg على منعطف قطره 100 m، القوة المركزية اللازمة <span class="eq" dir="ltr">Fc = 3920 N</span> (سرعتها 14 m/s). هل تنزلق إذا كان الطريق جافًا <span class="eq" dir="ltr">μ = 0.6</span>؟ وإذا كان مبللًا <span class="eq" dir="ltr">μ = 0.25</span>؟',s:['جاف: <span class="eq" dir="ltr">fs = 0.6 × 1000 × 10 = 6000 N</span>','<span class="eq" dir="ltr">6000 > 3920</span> ← لا تنزلق','مبلل: <span class="eq" dir="ltr">fs = 0.25 × 1000 × 10 = 2500 N</span>','<span class="eq" dir="ltr">2500 < 3920</span> ← تنزلق'],a:'جاف: لا تنزلق · مبلل: تنزلق'},
 calc:{t:'جرّب: السرعة الآمنة',in:[['mu','معامل الاحتكاك μ','',0.8,0.1,1,0.05],['r','نصف قطر المنعطف r','m',70,10,200,5]],f:'Math.sqrt(mu*10*r)',o:'v',u:'m/s',sh:'v = √(μ g r)',x:'Math.sqrt(mu*10*r)*3.6',xl:'بالكيلومتر في الساعة km/h'},
 pr:{q:'السرعة القصوى الآمنة على منعطف نصف قطره 70 m و<span class="eq" dir="ltr">μ = 0.8</span>:',o:['56 m/s','23.7 m/s','7 m/s','560 m/s'],a:1,m:['ضربت 0.8 × 70 فقط ونسيت g والجذر.','','نسيت ضرب g = 10.','نسيت الجذر التربيعي.'],h:'<span class="eq" dir="ltr">√(0.8 × 10 × 70) = √560</span>'}}],
quiz:[
{k:'tf',q:'اتجاه القوة الجاذبة المركزية دائمًا نحو مركز الدائرة.',a:true},
{k:'tf',q:'على الطريق الأفقي الدائري تكون القوة المركزية هي قوة رد الفعل.',a:false,w:'قوة الاحتكاك هي القوة المركزية، لأن الوزن ورد الفعل متوازنان.'},
{k:'mc',q:'تنزلق السيارة على المنعطف إذا كانت:',o:['fs = Fc','fs > Fc','fs < Fc','fs = 0 دائمًا'],a:2},
{k:'mc',q:'جسم 1500 kg وعجلته المركزية 0.5 m/s². القوة المركزية:',o:['3000 N','750 N','1500 N','75 N'],a:1},
{k:'why',q:'علل: تنزلق السيارات على المسارات الدائرية في الأيام الممطرة.',a:'لأن معامل الاحتكاك بين الإطارات والطريق يقل، فتقل قوة الاحتكاك عن القوة المركزية اللازمة.'},
{k:'why',q:'علل: في الحوض المغزلي للغسالة تؤثر القوة المركزية على الملابس فقط.',a:'لأن المياه تخرج من الفتحات بفعل القصور الذاتي فلا تتأثر بالقوة المركزية.'},
{k:'why',q:'اذكر العوامل التي تتوقف عليها القوة المركزية.',a:'كتلة الجسم، وسرعته (الخطية أو الزاوية)، ونصف قطر المسار.'}]},

/* ===== مركز الثقل والكتلة ===== */
{c:'#10B981',t:'مركز الثقل',s:'مركز الثقل والكتلة · الدرس التاسع',slides:[
{t:'أين يتركز وزن الجسم؟',v:'cg',x:'الوزن هو مقدار جذب الأرض للأجسام، وهو قوة لها مقدار واتجاه ونقطة تأثير. <b>مركز الثقل</b> هو نقطة تأثير وزن الجسم.<br>• جسم <b>منتظم الشكل ومتجانس</b> (كرة، حلقة، مكعب، مسطرة): عند <b>المركز الهندسي</b>.<br>• جسم <b>غير منتظم</b> (مضرب، مطرقة، مفتاح إنجليزي): عند <b>الطرف الأثقل</b>.',
 b:'مركز الثقل: نقطة تأثير ثقل الجسم، وهو النقطة التي تقع عند الموضع المتوسط لثقل الجسم.',
 k:['المثلث: على ⅓ الارتفاع من القاعدة','المخروط: على ¼ الارتفاع من القاعدة','جسم منتظم الشكل لكن غير متجانس (كرة مجوفة نصفها رصاص): مركز الثقل نحو الطرف الأثقل'],
 hq:{q:'مثلث ارتفاعه 30 cm، ومخروط ارتفاعه 40 cm. أين يقع مركز ثقل كل منهما؟',s:['المثلث: <span class="eq" dir="ltr">30 ÷ 3 = 10 cm</span> من القاعدة','المخروط: <span class="eq" dir="ltr">40 ÷ 4 = 10 cm</span> من القاعدة'],a:'كلاهما على بعد <span class="eq" dir="ltr">10 cm</span> من القاعدة'},
 pr:{q:'مخروط ارتفاعه 20 cm. مركز ثقله على بعد ... من قاعدته:',o:['10 cm','6.67 cm','5 cm','15 cm'],a:2,m:['هذا منتصف الارتفاع، والمخروط ليس متماثلًا من الأعلى والأسفل.','هذه قاعدة المثلث (⅓)، والمخروط ¼.','','هذا من الرأس، لا من القاعدة.'],h:'المخروط: ¼ من القاعدة.'}},
{t:'مركز الثقل نقطة توازن',an:'⚖️🤸🎯|swing',x:'إذا أثّرت في الجسم عند مركز ثقله بقوة <b>تساوي وزنه</b> ولأعلى، يتزن، لأن محصلة القوى عليه صفر. ولهذا يُعدّ مركز الثقل <b>نقطة توازن</b> الجسم.',
 k:['مسطرة منتظمة: مركز ثقلها في المنتصف تمامًا','القرص: ينطبق مركز ثقله على مركزه الهندسي','مضرب البيسبول: مركز ثقله ليس في المنتصف بل نحو الطرف الأثقل','توضع قطع رصاص في إطار السيارة ليبقى مركز الثقل في المنتصف ويمنع الاهتزاز'],
 hq:{q:'علل: لا يقع مركز ثقل مضرب البيسبول عند منتصفه.',s:['هل المضرب منتظم الشكل؟ لا، أحد طرفيه أثقل','في الأجسام غير المنتظمة يقترب مركز الثقل من الطرف الأثقل'],a:'لأنه جسم غير منتظم الشكل الهندسي، فيكون مركز الثقل عند الطرف الأثقل.'},
 pr:{q:'علل: توضع قطع من الرصاص في الجزء المعدني من إطارات السيارات.',o:['لزيادة وزن السيارة','ليبقى مركز الثقل في المنتصف تمامًا ويمنع اهتزاز الإطار','لتقليل الاحتكاك','لزيادة سرعة الإطار'],a:1,m:['الكمية صغيرة جدًا والهدف ليس زيادة الوزن.','','لا علاقة لها بالاحتكاك.','لا علاقة لها بالسرعة.'],h:'فكّر في التوازن.'}},
{t:'حركة الأجسام ومركز ثقلها',an:'🏏🎆🛝|float',x:'على سطح أفقي أملس أو في الهواء:<br>• <b>جسم منتظم</b>: يتحرك كله في خط مستقيم (على السطح) أو قطع مكافئ (في الهواء).<br>• <b>جسم غير منتظم</b>: <b>مركز ثقله</b> وحده يتحرك في خط مستقيم أو قطع مكافئ، و<b>باقي الأجزاء تدور حوله</b>.',
 k:['الألعاب النارية: الانفجار لا يغيّر موضع مركز الثقل، فيكمل مساره على القطع المكافئ والشظايا تتباعد'],
 hq:{q:'قُذف مفتاح إنجليزي في الهواء وهو يدور. صف حركة مركز ثقله وباقي أجزائه.',s:['المفتاح جسم غير منتظم','مركز الثقل يتبع مسار المقذوف: قطع مكافئ','باقي الأجزاء تدور حول مركز الثقل'],a:'مركز الثقل يرسم قطعًا مكافئًا، وباقي الأجزاء تدور حوله.'},
 pr:{q:'ألعاب نارية انفجرت في الهواء. مركز ثقلها بعد الانفجار:',o:['يسقط رأسيًا','يتوقف في مكانه','يكمل مساره على القطع المكافئ نفسه','يتحرك في دائرة'],a:2,m:['الانفجار قوى داخلية لا تغيّر حركة مركز الثقل.','لا يتوقف، فالقوى الداخلية لا تغيّر حركته.','','الشظايا هي التي تتباعد، أما مركز الثقل فيكمل.'],h:'الانفجار لا يغيّر موضع مركز الثقل.'}}],
quiz:[
{k:'tf',q:'يقع مركز ثقل الجسم منتظم الشكل المتجانس عند مركزه الهندسي.',a:true},
{k:'tf',q:'ينطبق مركز الثقل على المركز الهندسي للجسم دائمًا.',a:false,w:'في الأجسام غير المنتظمة أو غير المتجانسة يكون نحو الطرف الأثقل.'},
{k:'mc',q:'مثلث ارتفاعه 30 cm. مركز ثقله على بعد ... من القاعدة:',o:['15 cm','10 cm','7.5 cm','20 cm'],a:1},
{k:'mc',q:'جسم غير منتظم يتحرك على سطح أفقي أملس. باقي أجزائه:',o:['تتحرك في خط مستقيم','تدور حول مركز الثقل','تتوقف','تتحرك في قطع مكافئ'],a:1},
{k:'why',q:'علل: يعتبر مركز ثقل الجسم نقطة توازن له.',a:'لأن محصلة القوى المؤثرة عليه تساوي صفرًا عند التأثير فيه بقوة تساوي وزنه عند مركز ثقله.'},
{k:'why',q:'علل: يقع مركز ثقل المسطرة المنتظمة في منتصفها تمامًا.',a:'لأنها جسم منتظم الشكل الهندسي ومتجانس.'}]},

{c:'#059669',t:'مركز الكتلة',s:'مركز الثقل والكتلة · الدرس العاشر',slides:[
{t:'مركز الكتلة ومركز الثقل',an:'🏢🌍⚖️|pop',x:'<b>مركز الكتلة (مركز العطالة)</b> هو الموضع المتوسط لكتل جميع الجزيئات المكونة للجسم، وهو ثابت لا يتغير.<br>• للأجسام <b>الصغيرة</b>: مركز الكتلة = مركز الثقل، لأن الجاذبية متساوية على كل الأجزاء.<br>• للأجسام <b>الشاهقة</b>: يختلفان، لأن الجاذبية تختلف بين أجزائها، ويقع مركز الثقل <b>أسفل</b> مركز الكتلة.',
 b:'مركز الكتلة: الموضع المتوسط لكتل جميع الجزيئات التي يتكون منها الجسم.',
 k:['مثال: مركز ثقل مبنى مركز التجارة العالمي الجديد يقع أسفل مركز كتلته','قد يقع مركز الكتلة في نقطة مادية (قرص) أو غير مادية خارج الجسم (حلقة، موزة، فنجان، كرسي)','تحديد مركز الكتلة لا يعتمد على اختيار المحاور'],
 hq:{q:'علل: يختلف مركز الثقل عن مركز الكتلة للأجسام ذات الارتفاعات الشاهقة.',s:['قوة الجاذبية تقل بالارتفاع','الأجزاء السفلية تنجذب أكثر من العلوية','فيقترب مركز الثقل من الأسفل'],a:'نتيجة لاختلاف قوة الجاذبية الأرضية عند أجزاء الجسم المختلفة.'},
 pr:{q:'مركز كتلة حلقة معدنية يقع:',o:['على الحلقة نفسها','في مركزها حيث لا توجد مادة','عند أثقل نقطة','خارج الحلقة بعيدًا'],a:1,m:['الحلقة متماثلة، فلا تُفضَّل نقطة عليها.','','الحلقة متجانسة فلا يوجد طرف أثقل.','بل في مركزها تمامًا.'],h:'نقطة غير مادية.'}},
{t:'حساب مركز كتلة جسمين',v:'cm',x:'<span class="eq" dir="ltr">xcm = (m₁x₁ + m₂x₂) ÷ (m₁ + m₂)</span><br><span class="eq" dir="ltr">ycm = (m₁y₁ + m₂y₂) ÷ (m₁ + m₂)</span><br>ويقترب مركز الكتلة دائمًا من <b>الكتلة الأكبر</b>.',
 k:['ضع الكتلة الأولى عند الصفر لتسهيل الحساب','الناتج يُكتب <span class="eq" dir="ltr">CG = (x , y)</span>'],
 hq:{q:'<span class="eq" dir="ltr">m₁ = 2 kg</span> و<span class="eq" dir="ltr">m₂ = 8 kg</span> على محور السينات، المسافة بينهما 6 cm. أين مركز الكتلة؟',s:['ضع m₁ عند <span class="eq" dir="ltr">x₁ = 0</span> و m₂ عند <span class="eq" dir="ltr">x₂ = 6</span>','<span class="eq" dir="ltr">xcm = (2×0 + 8×6) ÷ (2 + 8)</span>','<span class="eq" dir="ltr">= 48 ÷ 10 = 4.8 cm</span>'],a:'<span class="eq" dir="ltr">CG = (4.8 , 0)</span>، أقرب إلى الكتلة 8 kg'},
 calc:{t:'جرّب: حرّك الكتل',in:[['a','m₁','kg',2,1,10,1],['p','x₁','cm',0,0,20,1],['b','m₂','kg',8,1,10,1],['q','x₂','cm',6,0,20,1]],f:'(a*p+b*q)/(a+b)',o:'xcm',u:'cm',sh:'xcm = (m₁x₁ + m₂x₂) ÷ (m₁ + m₂)'},
 pr:{q:'<span class="eq" dir="ltr">m₁ = 3 kg</span> عند <span class="eq" dir="ltr">x = 0</span> و<span class="eq" dir="ltr">m₂ = 1 kg</span> عند <span class="eq" dir="ltr">x = 8 cm</span>. مركز الكتلة:',o:['4 cm','2 cm','6 cm','8 cm'],a:1,m:['هذا المنتصف، ويصح فقط إذا تساوت الكتلتان.','','هذا أقرب للكتلة الأصغر، والعكس هو الصحيح.','هذا موضع الكتلة الثانية نفسها.'],h:'<span class="eq" dir="ltr">(3×0 + 1×8) ÷ 4</span>'}},
{t:'مركز كتلة عدة كتل',an:'🟦🟥🟩🟨|pop',x:'نفس القانون مع جمع كل الكتل:<br><span class="eq" dir="ltr">xcm = Σ(m x) ÷ Σm</span> و<span class="eq" dir="ltr">ycm = Σ(m y) ÷ Σm</span>',
 k:['اكتب جدولًا: m · x · y لكل كتلة'],
 hq:{q:'أربع كتل على رؤوس مربع ضلعه 20 cm (مهمل الكتلة): <span class="eq" dir="ltr">1 kg (0,0)</span> ، <span class="eq" dir="ltr">2 kg (20,0)</span> ، <span class="eq" dir="ltr">3 kg (20,20)</span> ، <span class="eq" dir="ltr">4 kg (0,20)</span>. أوجد مركز الكتلة.',s:['<span class="eq" dir="ltr">Σm = 10 kg</span>','<span class="eq" dir="ltr">xcm = (0 + 40 + 60 + 0) ÷ 10 = 10 cm</span>','<span class="eq" dir="ltr">ycm = (0 + 0 + 60 + 80) ÷ 10 = 14 cm</span>'],a:'<span class="eq" dir="ltr">CG = (10 , 14)</span>'},
 pr:{q:'ثلاث كتل: <span class="eq" dir="ltr">1 kg (0,0)</span> ، <span class="eq" dir="ltr">2 kg (6,0)</span> ، <span class="eq" dir="ltr">3 kg (0,8)</span>. مركز الكتلة:',o:['(2 , 4)','(3 , 4)','(2 , 2.67)','(6 , 8)'],a:0,m:['','قسمت على عدد الكتل (3) بدل مجموعها؟ راجع: <span class="eq" dir="ltr">xcm = 12 ÷ 6</span>.','ycm خطأ: <span class="eq" dir="ltr">3 × 8 = 24</span> ثم <span class="eq" dir="ltr">24 ÷ 6 = 4</span>.','هذه إحداثيات النقاط، لا مركز الكتلة.'],h:'<span class="eq" dir="ltr">Σm = 6</span> ، <span class="eq" dir="ltr">Σmx = 12</span> ، <span class="eq" dir="ltr">Σmy = 24</span>'}},
{t:'تأرجح الشمس',v:'wob',x:'تدور الشمس والكواكب حول <b>مركز كتلة المجموعة الشمسية</b>. وجود الكواكب مبعثرة يجعل هذا المركز يتغير، ويقع داخل الشمس أو قريبًا منها، فتدور الشمس حوله وتبدو للمراقب البعيد <b>متأرجحة</b>.',
 k:['إذا اصطفت الكواكب على خط مستقيم يقع مركز الكتلة خارج الشمس (نحو 800 ألف كم من سطحها)'],
 hq:{q:'علل: تبدو حركة الشمس للمراقب البعيد على شكل تأرجح بسيط.',s:['الشمس ليست ثابتة تمامًا','هي والكواكب تدور حول مركز كتلة مشترك','هذا المركز يقع داخلها (قريبًا من سطحها)'],a:'لأن الشمس تدور حول مركز كتلة المجموعة الشمسية الذي يقع في داخلها.'},
 pr:{q:'مركز كتلة المجموعة الشمسية:',o:['ثابت دائمًا في مركز الشمس','يتغير موضعه بتغير مواقع الكواكب','يقع في الأرض','لا وجود له'],a:1,m:['لو كان ثابتًا في مركزها لما تأرجحت الشمس.','','الأرض كتلتها صغيرة جدًا مقارنة بالشمس.','كل نظام له مركز كتلة.'],h:'الكواكب تتحرك...'}}],
quiz:[
{k:'tf',q:'يتطابق مركز الكتلة ومركز الثقل للأجسام الصغيرة.',a:true},
{k:'tf',q:'مركز ثقل المبنى الشاهق يقع أعلى مركز كتلته.',a:false,w:'يقع أسفله لأن الجاذبية أكبر على الأجزاء السفلية.'},
{k:'mc',q:'مركز كتلة الموزة يقع:',o:['داخلها في المنتصف','خارجها','عند طرفها','على قشرتها'],a:1},
{k:'mc',q:'<span class="eq" dir="ltr">2 kg</span> عند 0 و<span class="eq" dir="ltr">8 kg</span> عند 6 cm. مركز الكتلة:',o:['3 cm','4.8 cm','1.2 cm','5 cm'],a:1},
{k:'why',q:'علل: مركز كتلة المطرقة الحديدية أقرب إلى الرأس الحديدي.',a:'لأنها جسم غير منتظم الشكل الهندسي، فيكون مركز الكتلة عند الطرف الأثقل.'},
{k:'why',q:'علل: يتطابق مركز الكتلة ومركز الثقل للأجسام الصغيرة.',a:'لأن قوة الجاذبية الأرضية تكون متساوية عند جميع أجزاء الجسم.'},
{k:'why',q:'عرّف مركز الكتلة.',a:'الموضع المتوسط لكتل جميع الجزيئات التي يتكون منها الجسم.'}]}
];
