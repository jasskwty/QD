/* العصابة: هدّار (المشجع)، ضبّوب (المحقق)، غراب البين (الخصم) — وجوههم وعيونهم وحلوقهم تتحرك مع الكلام */
import { el, $, pickNew, wait } from './core.js';
import { MASCOTS } from './art.js';
import { Spring } from './fx.js';
import { blip, sfx } from './audio.js';

export const LINES = {
  hello: { who: 'fan', m: 'cheer', t: ['هلا والله بالأسطورة! أي وحش نفطر عليه اليوم؟', 'وصل البطل! يا جماعة وسّعوا، وسّعوا!', 'أنا مسخّن صوتي من الصبح، يلا ابدأ!'] },
  ok: { who: 'fan', m: 'cheer', t: ['صح! شنو هالعقل؟ تأجّره بالساعة؟', 'قوووول! بالتسعين وبدون فار!', 'السؤال اعتذر لك وراح بيتهم!', 'حطّوا صورته على الدينار!', 'يا ويلي! جاوبتها وأنت تتثاوب!', 'دق الهرن! دق الهرن! صححح!', 'الوحش يسأل: هذا طالب ولا موسوعة؟', 'خلاص وقّعوا معاه عقد مدى الحياة!'] },
  combo: { who: 'fan', m: 'cheer', t: ['كومبو ×{n}! نادوا المطافي!', '×{n} ورا بعض! أنا راح صوتي!', '×{n}! هذا مو طالب، هذا إعصار!'] },
  sure: { who: 'det', m: 'squint', t: ['متأكد ولا هبدتها؟', 'همم... إيدك رجفت، شفتها.', 'هذا علم ولا حدس؟ اضغط مرة ثانية وثبّت.', 'عينك كانت على الثاني، لا تنكر.', 'آخر كلام؟ وقّع هني.', 'عندي شكوك... وعندي عدسة.', 'جاوبت بسرعة تخوّف. متأكد؟'] },
  no: { who: 'evil', m: 'laugh', t: ['هاهاها! حتى القلم استحى!', 'غلط! شكراً على الدرجة، بحطها بعشي.', 'سؤال سهل وطاح فيك! لحظة تاريخية!', 'كنت أدري! ريشي وقف من الفرحة!', 'هذا السؤال صار عدوك. وأنا عرّابه.', 'صراصير الليل تصفّق لك... بس هي.'] },
  crit: { who: 'fan', m: 'cheer', t: ['ضربة قاضية! الوحش شاف نجوم الظهر!', 'سرعة وصح! هذا غش... بس قانوني!'] },
  bossIn: { who: 'evil', m: 'laugh', t: ['جبت لك وحش على مقاسك. مقاس الصفر!', 'هذا الوحش ماكل ثلاث طلاب على الريوق.', 'استسلم، وبعطيك بريك خمس دقايق.'] },
  bombIn: { who: 'det', m: 'squint', t: ['قنبلة. أسلاك. وأنت. أنا بوقف بعيد.', 'اقرأ السلك زين. الورشة ما تقبل ترجيع.'] },
  defused: { who: 'fan', m: 'cheer', t: ['انفكّت! وأنا اللي كنت كاتب وصيتي!', 'يا سلام! أصابع جرّاح!'] },
  bang: { who: 'evil', m: 'laugh', t: ['بوووم! ريحة شوي، حلوة!', 'هذا مو سلك، هذا مستقبلك!'] },
  courtIn: { who: 'det', m: 'squint', t: ['أنا محاميك. واحد من أقواله كذبة، ريحتها واصلة.', 'ركّز. الغراب إذا كذب، عينه اليسار ترفّ.'] },
  objOk: { who: 'fan', m: 'cheer', t: ['صدته! شوف ريشه شلون قام يطيح!', 'القاعة ولعت! عطه الدليل بوجهه!'] },
  objNo: { who: 'det', m: 'squint', t: ['هذي المعلومة صح يا أستاذ. القاضي كتب ملاحظة.', 'اعترضت على الحقيقة؟ جريء.'] },
  freeze: { who: 'det', m: 'squint', t: ['الوقت وقف. حتى أنا بردت.'] }, half: { who: 'det', m: 'squint', t: ['شلت لك خيارين. هذا غش قانوني ومختوم.'] }, skip: { who: 'det', m: 'squint', t: ['تخطّيناه. ما شفنا شي، ما سمعنا شي.'] },
  broke: { who: 'evil', m: 'laugh', t: ['رصيدك ما يكفي! رح اشتغل... يعني جاوب.'] }, buy: { who: 'fan', m: 'cheer', t: ['مبروك! صفقة العمر!'] },
  ambush: { who: 'evil', m: 'laugh', t: ['كمين! تذكر هالسؤال؟ هو يذكرك!', 'رجع لك حبيب قلبك القديم!'] },
  nemHit: { who: 'fan', m: 'cheer', t: ['كسرت درعه! باقي له {n}!'] }, nemDead: { who: 'fan', m: 'cheer', t: ['العدو انتهى! انمسح من القائمة!'] },
  win: { who: 'fan', m: 'cheer', t: ['أسطووورة! صوّروا، صوّروا!', 'انتصار! اليوم عطلة رسمية بالديوانية!'] },
  lose: { who: 'evil', m: 'laugh', t: ['ارجع لي بعد الدرس. بكون هني... للأبد.', 'هاردلك! الوحش يقول شكراً على العشا.'] },
  runIn: { who: 'evil', m: 'laugh', t: ['اركض! الريوق اليوم طالب صف حادي عشر!', 'أنا وراك، وجناحي أطول من واجبك!', 'عندك ثلاث حارات وأنا عندي جوع واحد.'] },
  runNo: { who: 'evil', m: 'laugh', t: ['دخلت بالطوفة! حتى الطوفة تعورت!', 'هاهاها! البوابة مكتوب عليها غلط بس بالحبر السري!', 'هذي مو بوابة، هذي مصيدة وأنت الفار!', 'صوت الخبطة وصل لي الفروانية!', 'مشكور على الطاقة، بتعشى فيها.', 'ركضت بسرعة... للجواب الغلط.'] },
  runCrash: { who: 'evil', m: 'laugh', t: ['عيونك وين؟ بالواتساب؟', 'طاخ! الشارع يسلم عليك.', 'قربت منك... أشم ريحة خوف وعطر.', 'حتى القوطي يركض أحسن!', 'انتبه! أوه، متأخر شوي.'] },
  runBoost: { who: 'fan', m: 'cheer', t: ['صح! دوس دوس دوس!', 'بووووست! الرادار صورك!', 'طاير! خل الغراب ياكل غبارك!', 'صح عليك! حتى النخل قام يصفق!', 'هذا مو طالب، هذا قطار!'] },
  runMag: { who: 'fan', m: 'cheer', t: ['مغناطيس! الفلوس تلحقك بدال ما تلحقها!'] }, runJet: { who: 'fan', m: 'cheer', t: ['الجوتي النفاث! كابتن جاسم، برج المراقبة يحييك!', 'طرت! ربط الأحزمة لو سمحت!'] },
  runGate: { who: 'det', m: 'squint', t: ['بوابة جدام! اقرأ زين قبل لا تختار حارتك.', 'ثلاث حارات، وحدة بس صح. تحقيق سريع.', 'خذ وقتك... مو وايد.'] }, runLow: { who: 'det', m: 'squint', t: ['طاقتك بالأحمر، والغراب قاعد يفرش السفرة.'] },
  evRush: { who: 'fan', m: 'cheer', t: ['نيازك! السما قامت تطق! العملات دبل، دوس!', 'غروب وسرعة قصوى! امسك طاقيتك!'] }, evGold: { who: 'fan', m: 'cheer', t: ['بوابة ذهبية يايه! جاوبها وخذ درع كامل!', 'فرصة العمر! الذهب جدامك!'] }, evFog: { who: 'evil', m: 'laugh', t: ['عاصفة ضباب! أنا أشوف زين... وأنت؟', 'طوز الكويت وصل! تتبع النيون إذا قدرت!'] },
  runX2: { who: 'fan', m: 'cheer', t: ['النقاط دبل! الحاسبة تدوخ!'] }, shield: { who: 'det', m: 'squint', t: ['درع حماية. وقّعت عليه بنفسي.', 'محمي من ضربة وحدة. وحدة بس.'] }, blocked: { who: 'fan', m: 'cheer', t: ['الدرع صدها! ولا خدش!', 'طاخ على الدرع! الغراب تعوّر!'] },
  minesIn: { who: 'det', m: 'squint', t: ['الرقم يقول لك كم قنبلة يمّه. استخدم مخك.', 'كل ما طمعت، زاد الخطر. وأنا أكتب ملاحظات.'] }, minesUp: { who: 'evil', m: 'laugh', t: ['مربع زيادة بس... شنو بيصير يعني؟', 'لا توقف الحين! الطمع حلو!', 'رصيدك حلو. حرام يضيع... افتح!'] }, bank: { who: 'fan', m: 'cheer', t: ['حفظتها! هذا العقل التجاري!', 'خذ فلوسك واطلع! أسطورة!'] },
  snakeIn: { who: 'evil', m: 'laugh', t: ['أنا والثعابين ربع من زمان. ارمِ النرد!', 'اللي يوصل ٣٦ أول... أنا يعني.'] }, ladder: { who: 'fan', m: 'cheer', t: ['سلم! جاوب واصعد!', 'اطلع اطلع اطلع!'] }, snake: { who: 'evil', m: 'laugh', t: ['سسسس... الثعبان يسلم عليك!', 'نزول مجاني! إلا إذا جاوبت...'] }, crowUp: { who: 'evil', m: 'laugh', t: ['أنا عندي جناح وسلم! ظلم صح؟'] }, crowDown: { who: 'det', m: 'squint', t: ['الثعبان بلع الغراب. العدالة موجودة.'] },
  dailyIn: { who: 'det', m: 'squint', t: ['عشر أسئلة، ونفسها عند الكل. الساعة تمشي.', 'أول محاولة هي اللي تنحسب. بدون ضغط.'] },
  poke: { who: 'det', m: 'squint', t: ['لا تلمس الأدلة.', 'أراقبك. دايماً أراقبك.', 'أشوفك تلعب بدال ما تذاكر... آه لحظة، هذي مذاكرة.'] },
};

export class Gang {
  constructor(host) {
    this.root = el('<div class="gang"><div class="g-char" role="button" tabindex="0" aria-label="الشخصية"></div><div class="g-bubble" aria-live="polite" hidden><b></b><span></span></div></div>'); host.append(this.root);
    this.ch = $('.g-char', this.root); this.bub = $('.g-bubble', this.root); this.sp = new Spring(this.ch, 260, 14); this.job = 0; this.who = null;
    this.ch.onclick = () => { sfx.hmm(); this.say('poke'); }; this.look = (e) => this.eyes(e.clientX, e.clientY); addEventListener('pointermove', this.look, { passive: true }); addEventListener('pointerdown', this.look, { passive: true });
    this.blink = setInterval(() => { this.ch.classList.add('blink'); setTimeout(() => this.ch.classList.remove('blink'), 130); }, 3100);
  }
  eyes(x, y) { const r = this.ch.getBoundingClientRect(); if (!r.width) return; const dx = x - r.left - r.width / 2, dy = y - r.top - r.height / 3, l = Math.hypot(dx, dy) || 1, k = Math.min(6, l / 26); this.ch.querySelectorAll('.pup').forEach((p) => (p.style.transform = `translate(${(dx / l) * k}px,${(dy / l) * k}px)`)); }
  swap(who) { if (this.who === who) return; this.who = who; this.ch.innerHTML = MASCOTS[who].svg(); this.mouth(0); this.sp.jump({ y: 90, sx: 0.7, sy: 1.3 }).set({ y: 0, sx: 1, sy: 1 }); }
  mouth(v) { this.ch.querySelectorAll('[data-v]').forEach((g) => (+g.dataset.v === v ? g.removeAttribute('display') : g.setAttribute('display', 'none'))); }
  mood(m) { this.ch.classList.remove('cheer', 'squint', 'laugh', 'hurt'); if (m) this.ch.classList.add(m); }
  async say(key, vars = {}) {
    const L = LINES[key]; if (!L) return; const job = ++this.job; let t = pickNew(key, L.t); for (const k in vars) t = t.replace(`{${k}}`, vars[k]);
    this.swap(L.who); this.mood(L.m); this.sp.kick({ sy: 5, sx: -4, y: -240 });
    const m = MASCOTS[L.who]; this.bub.hidden = false; this.bub.style.setProperty('--c', m.c); $('b', this.bub).textContent = m.name; const s = $('span', this.bub); s.textContent = ''; this.bub.classList.remove('pop'); void this.bub.offsetWidth; this.bub.classList.add('pop');
    const parts = t.split(/(?<=\s)/); for (let i = 0; i < parts.length; i++) { if (job !== this.job || !this.root.isConnected) return; s.textContent += parts[i]; this.mouth(1 + (i % 2)); blip(L.who); await wait(62); if (job !== this.job) return; this.mouth(i % 3 === 2 ? 0 : 1); await wait(48); }
    this.mouth(L.m === 'squint' ? 0 : 2); await wait(L.m === 'squint' ? 0 : 420); if (job !== this.job) return; this.mouth(0); await wait(2600); if (job === this.job) { this.mood(''); this.bub.hidden = true; }
  }
  destroy() { this.job++; clearInterval(this.blink); removeEventListener('pointermove', this.look); removeEventListener('pointerdown', this.look); this.root.remove(); }
}
