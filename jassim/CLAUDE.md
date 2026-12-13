# موقع جاسم للمذاكرة («عالم جاسم») — دليل لأي جلسة Claude جديدة

اقرأ هذا الملف أول شي. هو يربط الجلسات ببعض: كل اللي صار في المحادثات السابقة ملخص هنا.

## صاحب الموقع
- جاسم، صف ١١ علمي (١١ع/٢)، مدرسة YBE، الكويت.
- رد عليه **بلهجة كويتية وباختصار**.
- لا تخترع محتوى دراسي. أي اقتراح من عندك اكتب جنبه «مقترح».
- لا تسوي Pull Request. ادفع (push) بس على الفرع `claude/same-presentation-yye3w4`.
- **مفتاح Gemini API حق جاسم ما ينحفظ في الريبو أبداً.** يبقى بس في localStorage بمتصفحه. الموقع يقراه بـ `AIK()`.

## وين الموقع
- النسخة المنشورة: `jassim/index.html` في هالريبو.
- الرابط: `https://raw.githack.com/jasskwty/QD/<commit-sha>/jassim/index.html`. استخدم الـ sha حق آخر commit، وعطه لجاسم بعد كل push.
- الصفحات الثانية: `writing.html` (تعبير وترجمة إنجليزي)، `tools.html` (أدوات المذاكرة)، `quran.html`، `friend.html` (نسخة لأصدقائه بدون اسمه)، `helm.html` (نسخة عامة بهوية «حلم الغد» بدون أي أثر لجاسم).
- مجلدات الصور والملفات: `a/`, `g/`, `n/`, `qr/`, `me/`, `pod/`, `gpod/`.

## كود المصدر: `jassim/_src/`
الموقع يُبنى من ملفات في `/home/user/jassim`. نسخة منها محفوظة في `jassim/_src/`، ما عدا مجلدات الصور الكبيرة (`lm/`, `gp/`, `out/`, `txt/`).

**قبل أي تعديل:** انسخ المصدر لمكانه:
```bash
mkdir -p /home/user/jassim && cp -r /home/user/QD/jassim/_src/. /home/user/jassim/
for d in a g n qr me pod gpod; do cp -r /home/user/QD/jassim/$d /home/user/jassim/ 2>/dev/null; done
```

### أهم الملفات
| الملف | شنو فيه |
|---|---|
| `index.html` | المصدر الرئيسي (كل الموقع في ملف واحد، ~1.3MB). **عدّل هنا**. |
| `writing.html` | تعبير وترجمة إنجليزي: مصفوفة `TOPICS` فيها ٦ مواضيع، لكل واحد i/b1/b2/c وعناوين p1/p2. |
| `tools.html` | أدوات المذاكرة |
| `mkgh.py` | يبني `gh.html`: يضيف `<head>` و manifest ويغير رابط ART |
| `mkfriend.py` + `friend_ob.js` | يبني `friend.html`: يشيل اسم جاسم ويضيف أسئلة تعريف |
| `mkhelm.py` | يبني `helm.html`: نسخة عامة «للناس» بهوية وتصميم **حلم الغد** وبدون أي أثر لجاسم (اسم، صوت، حقوق). يعتمد على `friend_ob.js` للأونبوردنق |
| `bk/inject_qpg.py` | يحقن `writing.html` و `tools.html` داخل `index.html` (`QPAGES`) |
| `bk/*.py`, `bk/*.json` | سكربتات بنك الأسئلة والكتب (عربي، إسلامية، كيمياء، فيزياء) |
| `*_src.js`, `chem.js`, `phys.js`, `math.js`, `en.js`, `isl.js`, `bank.js` | محتوى المواد |
| `px_q.js` | أسئلة الامتحانات السابقة |
| `study.js`, `smart.js`, `motiv.js`, `personal.js/.css` | نظام المذاكرة والتحفيز |

### خطوات البناء والنشر (بالترتيب)
```bash
cd /home/user/jassim
python3 bk/inject_qpg.py
python3 mkgh.py
python3 mkfriend.py
python3 mkhelm.py   # نسخة حلم الغد العامة (helm.html)
cp gh.html /home/user/QD/jassim/index.html
cp writing.html /home/user/QD/jassim/
# حدّث نسخة المصدر بعد أي تعديل:
cp index.html writing.html tools.html mkgh.py mkfriend.py mkhelm.py /home/user/QD/jassim/_src/
cd /home/user/QD && git add -A jassim && git commit -m "..." && git push -u origin claude/same-presentation-yye3w4
```
بعد الـ push، عط جاسم الرابط مع الـ sha الجديد.

## شنو في الموقع
- **المواد** (`SUBN`): الجيولوجيا، الأحياء، الرياضيات، الإسلامية، الكيمياء، العربي، الفيزياء، الإنجليزي.
- **المسارات** (hash routes في `route()`):

| المسار | الصفحة |
|---|---|
| `#l1` | درس |
| `#q1` | اختبار |
| `#g1` | مراجعة |
| `#all` | اختبار شامل |
| `#t-<subj>` | صفحة مهام المادة |
| `#r-<subj>-<book>-<page>` | قارئ الكتاب |
| `#px`, `#px-<subj>`, `#pr-…`, `#pq-…` | الامتحانات السابقة |
| `#lab-…` | مختبرات |
| `#pod-u1`, `#pod-u2` | بودكاست |
| `#writing`, `#tools` | صفحات مضمّنة |
| `#cards`, `#tutor`, `#map`, `#match`, `#exam`, `#mis`, `#plan`, `#subs`, `#vocab` | باقي الأقسام |

- **مساعد AI:** Gemini عن طريق `generativelanguage.googleapis.com`، بمفتاح جاسم المحفوظ في المتصفح. إذا كان مشغول يعيد المحاولة وينتقل لـ flash-lite.
- **بومودورو / خطة المذاكرة:**
  - راحة إجبارية كل ثلث.
  - زر «⏭ تخطي الراحة» (`skipBreak`) يرجعه للمادة، بشرط يذاكر ١٥ دقيقة زيادة على الأقل.
- **التعبير الإنجليزي** (`writing.html`):
  - ٦ مواضيع المدرس مع نماذج.
  - وضع «أفكار فقط» مقيّم من ٢٠.

## آخر شي اشتغلنا عليه (ديسمبر ٢٠٢٦، فاينل الإنجليزي)
- **قوانين التعبير:** ١٤ جملة بالضبط. المقدمة ١–٢، الخاتمة ١–٢، وكل Body فيه ٥ أفكار على الأقل.
- **المواضيع الست وبوديزها:**

| # | الموضوع | Body 1 | Body 2 | الصعوبة |
|---|---|---|---|---|
| ١ | Festivals | Preparations | Activities & feelings | سهل |
| ٢ | Family Celebrations | Preparations | Activities & feelings | سهل |
| ٣ | Meeting Places (Diwaniya) | Features | Activities | سهل |
| ٤ | Good Communication Skills | Skills | Ensuring effective communication | صعب |
| ٥ | Learning a New Language | Difficulties | Benefits | صعب |
| ٦ | Mobile Phones | Features | Benefits & functions | صعب |

- **الترجمة:** ملف Mr. Mohamed Sayed (الوحدات ١–٦)، ٣١ جملة. المكرر في الامتحانات السابقة:
  - الديوانية (informal gathering, strengthens family ties)
  - الكتابة من ٥٠٠٠ سنة
  - القهوة العربية (cardamom, distinctive taste and fragrance)
  - هلا فبراير (launched in 1999, spring)

## مشاريع ثانية لجاسم (مو داخل هالريبو)
- **بورتفوليو Andover Town FC:** تصاميم وفيديوهات «concept» باسم جاسم عشان يتقدم محرر/مصمم. لا تنشرها باسم النادي.

## امتحان التوقع حق الجيولوجيا: `jassim/geo_exam.html`
- الرابط الثابت (آخر نسخة دايماً): `https://raw.githack.com/jasskwty/QD/claude/same-presentation-yye3w4/jassim/geo_exam.html`
- يختار جاسم الدروس، ونوع الورقة: «ورقة الـ٣٣» (نفس شكل فاينل ٢٠٢٦ بالضبط)، أو «الشاملة» (كل فكرة مرة وحدة)، أو «الأفكار الجديدة بس».
- ورقة الـ٣٣: ٦ أسئلة، ٣٣ بند = ٣٣ فكرة مختلفة، الدرجات ٧/٧/٨/٨/٨/٨، الأول والثاني إجباري وثلاثة من الثالث للسادس (من ٣٨)، الوقت ساعتان وربع.
  - التجربة الصادقة: توقع فاينل ٢٠٢٦ من اللي قبله بس (بدون البنك لأنه ناسخ أسئلة ٢٠٢٦) أصاب ١١ فكرة من ٣٣ بالضبط، و٢٦ من ٣٣ كانت أفكار قديمة. لا تقول له ٣٣ من ٣٣.
- مصدر الأسئلة:
  - ٩ امتحانات فاينل سابقة (آخرها ٢٠٢٥/٢٠٢٦ في `ex2526.py` و `out_2025-2026.json`) + كويز الفروانية (٤١٢ سؤال).
  - بنك الأسئلة الرسمي ٢٠٢٦/٢٠٢٧ (٤٧٠ سؤال).
  - كلها مجمعة في ٢٨٠ فكرة.
- الأرقام الحقيقية (الاختبار العكسي):
  - البنك يغطي ٨٨٪ من أسئلة الامتحانات السابقة.
  - البنك مع الامتحانات الثانية يغطي ٩٥٪.
  - لا تقول له ١٠٠٪.
- ⚖️ المحكمة: ٤ وكلاء (المدّعي، المشكك، المستكشف، واضع الامتحان) قرو المنهج والبنك والامتحانات، وتحاوروا جولتين.
  - ملفاتهم في `_src/geox/court/`. القاضي `judge.py` يجمع أحكامهم في `court/judge.json`.
  - انقبلت ٢٤ فكرة جديدة من المنهج بالتصويت.
  - الترتيب النهائي = نص من النموذج المتعلَّم ونص من المحكمة.
- 🔁 الاختبار العكسي ٦ جولات (`backtest9.py`، ٩ فاينلات، الهدف أهم ٣٣ فكرة): كل جولة تخبي ٤ امتحانات، وبعدها يتعلم الأوزان من الجولات اللي قبلها.
  - أهم ٣٣ فكرة تغطي حوالي ٣٤٪ من الامتحان، وأهم ١٠٠ تغطي ٦٢٪.
  - كل الأفكار تغطي ٩٦٪.
  - `fwd2526.py` = تجربة توقع ٢٠٢٦ من اللي قبله.
- تصحيح بالموقع: «أول غلاف تكوّن» صار **اليابس** حسب البنك الرسمي (كان مكتوب الغازي).
- البناء: المصدر في `jassim/_src/geox/`.
  - `build_concepts.py` فيه الأفكار وربط أسئلة الامتحانات.
  - `bank/bank_*.json` أسئلة البنك، و `bank/map_*.json` ربطها بالأفكار.
  - `exam_tpl.html` هو القالب.
  - الأمر: `python3 -I mk_exam.py /home/user/QD/jassim/geo_exam.html`
