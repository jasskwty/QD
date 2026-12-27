/* نقطة البداية */
import { $, S, save, DATA, SUBS } from './core.js';
import { initFx } from './fx.js';
import { importMistakes } from './questions.js';
import { hub } from './hub.js';
import { runMode } from './runner.js';
import { bossFight, bombMode, courtMode, radioMode } from './modes.js';

initFx($('#fx')); importMistakes();
const app = $('#app'), m = /^#(\w+)(?:-(\d+|all)(?:-(run|boss|bomb|court|radio))?)?$/.exec(location.hash);
if (m && SUBS.includes(m[1])) { S.sub = m[1]; save(); }
if (location.hash) history.replaceState(null, '', location.pathname + location.search);
/* رابط مباشر من صفحة الدرس: arcade.html#geo-4-boss */
const li = m && m[2] ? (m[2] === 'all' ? -1 : m[2] - 1) : null, ok = m && SUBS.includes(m[1]) && li != null && (li < 0 || DATA[m[1]].L[li]);
if (ok && m[3]) ({ run: runMode, boss: bossFight, bomb: bombMode, court: courtMode, radio: radioMode })[li < 0 && m[3] !== 'run' ? 'boss' : m[3]](app, m[1], li, () => hub(app)); else { hub(app, true); if (ok && li >= 0) document.querySelector(`.node[data-i="${li}"]`)?.click(); }
addEventListener('pageshow', (e) => e.persisted && location.reload());
document.documentElement.classList.add('ready');
