// The dialog lives in its own shadow tree. Units here are independent of the site's root font.
const nhacHocCSS = `
:host {
  all: initial !important;
  display: block !important;
  position: fixed !important;
  inset: 0 !important;
  z-index: 2147483647 !important;
  color-scheme: light !important;
}
* { box-sizing: border-box; }
dialog {
  --ink: #122639;
  --gold: #ffdf71;
  all: initial;
  display: block;
  direction: ltr;
  position: fixed;
  inset: 0;
  margin: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  background: #20538a;
  color: white;
  overflow: hidden;
  text-align: center;
  font: 600 16px/1.3 system-ui, sans-serif;
  isolation: isolate;
  overscroll-behavior: none;
  touch-action: pinch-zoom;
  user-select: none;
}
dialog::backdrop { background: #20538a; }
.stage, .photo, .scrim, .second, .wide {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.photo, .wide { object-fit: cover; object-position: 50% 71.7%; }
.wide { display: none; }
@media (min-aspect-ratio: 19/10) {
  .wide { display: block; filter: blur(16px); transform: scale(1.07); }
  .photo { width: 190vh; margin: auto; mask-image: linear-gradient(90deg, transparent,black 7%,black 93%,transparent); }
}
.scrim {
  background: linear-gradient(to bottom, #06254c45, #0b407521 38%, transparent 57%, transparent 80%, #071d255e);
}
header {
  position: absolute;
  top: clamp(14px, 4vh, 44px);
  left: 3.5vw;
  right: 3.5vw;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: clamp(15px, 2.2vh, 21px);
  text-shadow: 0 1px 6px #10366155;
}
.site, .progress { display: flex; gap: .58em; align-items: center; }
.site svg { width: 1.46em; height: 1.46em; fill: currentColor; }
.progress { font-size: .84em; font-weight: 700; letter-spacing: .07em; }
.progress::before {
  content: ''; width: 4.5em; height: 5px; margin-right: .3em;
  background: linear-gradient(90deg, var(--gold) 47%,transparent 47% 53%,#ffffff63 53%);
  border-radius: 99px;
}
h1,h2 {
  margin: 0;
  font: 400 min(12.6vh, 10.1vw)/1.08 NhacHocPatrick, 'Arial Narrow', sans-serif;
  letter-spacing: .018em;
  -webkit-text-stroke: .018em;
  white-space: nowrap;
}
h1 {
  position: absolute;
  width: max-content;
  max-width: 100%;
  left: 50%;
  top: 29%;
  transform: translate(-50%, -50%) rotate(-2deg);
  text-shadow: 0 .035em .02em #12386685, 0 .055em .22em #12396677;
}
h1 span,h2 span { display: block; }
.spacing { font-style: normal; margin-left: .065em; }
h1 span:last-of-type { color: var(--gold); font-size: 1.2em; }
.underline {
  width: 65%;
  height: .21em;
  position: absolute;
  left: 17%;
  bottom: -.19em;
  fill: var(--gold);
  filter: drop-shadow(0 2px 3px #13395950);
}
button {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 1.1em;
  padding: 0 1.85em;
  height: clamp(44px, 7.6vh, 70px);
  border: 2px solid var(--ink);
  border-radius: 99px;
  box-shadow: 0 4px 0 var(--ink), 0 6px 18px #06172630;
  background: var(--gold);
  color: var(--ink);
  font: 750 clamp(16px, 2.32vh, 22px)/1 system-ui, sans-serif;
  cursor: pointer;
  touch-action: manipulation;
  transition: translate .14s, box-shadow .14s, background .14s;
}
button svg { width: 1.24em; height: 1.24em; }
button:hover { background: #ffeb9b; translate: 0 -2px; box-shadow: 0 6px 0 var(--ink), 0 6px 19px #06172635; }
button:active { translate: 0 3px; box-shadow: 0 1px 0 var(--ink); }
button:focus-visible { outline: 3px solid white; outline-offset: 6px; }
.first { position: absolute; left: 50%; top: 91.2%; transform: translate(-50%, -50%); }
.second {
  display: grid;
  place-items: center;
  background: #061b37a8;
  backdrop-filter: blur(11px);
  padding: 14px;
  overflow-y: auto;
  touch-action: pan-y pinch-zoom;
}
[hidden] { display: none !important; }
.card {
  --size: min(92vw, 142vh, 820px);
  width: var(--size);
  padding: calc(var(--size) * .025);
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--ink);
  background: #fffaf0;
  border: 2px solid var(--ink);
  border-radius: calc(var(--size) * .042);
  box-shadow: 0 7px 0 var(--ink), 0 25px 70px #00102466;
}
.original { width: 26%; height: auto; border-radius: calc(var(--size) * .025); }
.message { width: 74%; }
.label { color: #265a8e; font-weight: 800; font-size: clamp(11px, calc(var(--size) * .018), 16px); letter-spacing: .13em; text-transform: uppercase; }
h2 { font-size: calc(var(--size) * .068); margin: .48em auto .55em; transform: rotate(-1.5deg); }
h2 span:last-child { font-size: 1.18em; margin: .06em auto 0; width: max-content; background: linear-gradient(transparent 56%, #ffe58a 56% 94%,transparent 94%); }
p { margin: 0 0 1.35em; font-weight: 500; font-size: clamp(14px, calc(var(--size) * .022), 19px); }
.message button:focus-visible { outline-color: #275c94; }
@media (max-aspect-ratio: 4/5), (max-width: 590px) and (min-height: 435px) {
  header { left: 6vw; right: 6vw; }
  h1 { font-size: 10.4vw; }
  .card { width: min(92vw, 460px); flex-direction: column; padding: 22px 10px 28px; border-radius: 25px; }
  .original { height: min(25vh, 210px); width: min(43vw, 185px); object-position: 50% 72%; object-fit: cover; border-radius: 16px; margin-bottom: 18px; }
  .message { width: 100%; }
  h2 { font-size: min(9.3vw, 45px); }
  .label { font-size: 12px; }
}
@media (max-height: 460px) {
  header { top: 10px; font-size: 13px; }
  button { height: 37px; font-size: 14px; }
  .first { top: 90.5%; }
  h2 { margin: .23em auto .3em; }
  p { margin-bottom: .7em; }
  .card { min-width: min(90vw, 364px); padding: 9px; }
  h1 { top: 31%; font-size: min(11vh,10vw); }
  .original { max-height: 56vh; object-fit: cover; }
}
@media (max-height: 265px) {
  header { display: none; }
  .first { top: 81%; }
  .card { padding: 6px 6px 11px; }
  h2 { font-size: min(9vw, 21px); }
  .original { display:none; }
  .message { width:100%; }
}
@media (prefers-reduced-motion: no-preference) {
  .card { animation: appear .2s ease-out; }
  @keyframes appear { from { opacity: 0; transform: translateY(8px) scale(.98); } }
}
`;
