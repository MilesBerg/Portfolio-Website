// Seizmo, the mascot. The drawing and its motion are the "Seizmo, full body"
// board of the Seizmo mascot design (SeizmoSleek), in the app's colours (his
// darks are its warm graphite, his speech bubbles its cream). This file is
// made from the design by packaging/make_mascot.py: change the design and
// remake it, rather than editing the drawing code here.
//
//   const s = new Seizmo(element, { mood, trigger, hype, messages, words, still });
//   s.set({ hype: 80, trigger: 'emotes' });
//
// mood: asleep, calm, tremor, hyped, alarm or clipped. hype (0 to 100) wins
// over the mood's own level, except for clipped. trigger: what set him off,
// chat, emotes, loud or voice (trigger words: messages are the chats that pop
// up, words the parts of them shown in red). still: no motion. bubbleScale
// and spread (1 as designed) shrink the chat bubbles and pull them in.
(() => {
const TEMPLATE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -34 400 500" aria-hidden="true" focusable="false" style="display: block; width: 100%; height: auto; overflow: visible" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs>
<linearGradient data-b-id="{{uid}}h" x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0" data-b-stop-color="{{hi}}"></stop><stop offset="0.45" data-b-stop-color="{{body}}"></stop><stop offset="1" data-b-stop-color="{{lo}}"></stop></linearGradient>
<linearGradient data-b-id="{{uid}}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" data-b-stop-color="{{deep}}"></stop><stop offset="0.4" data-b-stop-color="{{body}}"></stop><stop offset="1" data-b-stop-color="{{lo}}"></stop></linearGradient>
<linearGradient data-b-id="{{uid}}l" gradientUnits="userSpaceOnUse" x1="0" y1="380" x2="0" y2="440"><stop offset="0" data-b-stop-color="{{deep}}"></stop><stop offset="1" data-b-stop-color="{{body}}"></stop></linearGradient>
<linearGradient data-b-id="{{uid}}k" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#3A342D"></stop><stop offset="0.5" stop-color="#1E1B18"></stop><stop offset="1" stop-color="#0D0C0B"></stop></linearGradient>
<radialGradient data-b-id="{{uid}}w"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.55"></stop><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"></stop></radialGradient>
<radialGradient data-b-id="{{uid}}s"><stop offset="0" stop-color="#0D0C0B" stop-opacity="0.34"></stop><stop offset="1" stop-color="#0D0C0B" stop-opacity="0"></stop></radialGradient>
<radialGradient data-b-id="{{uid}}g"><stop offset="0" data-b-stop-color="{{aura}}" stop-opacity="0.5"></stop><stop offset="1" data-b-stop-color="{{aura}}" stop-opacity="0"></stop></radialGradient>
<clipPath data-b-id="{{uid}}x"><path d="M200 40 C230 40 249 60 266 88 L342 214 C366 256 344 292 298 292 H102 C56 292 34 256 58 214 L134 88 C151 60 170 40 200 40Z"></path></clipPath><clipPath data-b-id="{{uid}}v"><path d="M154 132 H246 C260 132 269 139 276 151 L307 204 C319 226 308 243 286 243 H114 C92 243 81 226 93 204 L124 151 C131 139 140 132 154 132Z"></path></clipPath><clipPath data-b-id="{{uid}}d"><rect x="156" y="318" width="88" height="44" rx="15"></rect></clipPath>
</defs>
<ellipse cx="200" cy="454" data-b-rx="{{shadow}}" ry="13" data-b-fill="url(#{{uid}}s)"></ellipse>
<path data-b-d="{{waves}}" data-b-stroke="{{body}}" stroke-width="7" data-b-opacity="{{ring}}"></path>
<g data-b-transform="{{q0}}"><g data-b-opacity="{{em0}}"><path d="M0 20 C-36 -4 -20 -28 0 -12 C20 -28 36 -4 0 20Z" fill="#FF7EB6"></path></g><g data-b-opacity="{{ch0}}"><path d="M-24 -18 H24 Q32 -18 32 -10 V8 Q32 16 24 16 H-6 L-18 27 V16 H-24 Q-32 16 -32 8 V-10 Q-32 -18 -24 -18Z" fill="#F4EEE6"></path><path d="M-17 -5 H17 M-17 6 H4" stroke="#918879" stroke-width="4.5"></path></g></g>
<g data-b-transform="{{q1}}"><g data-b-opacity="{{em1}}"><circle cx="0" cy="0" r="21" fill="#FFD84D"></circle><path d="M-12 -4 L-7 -9 L-2 -4 M2 -4 L7 -9 L12 -4" stroke="#1E1B18" stroke-width="4"></path><path d="M-10 4 H10 Q8 14 0 14 Q-8 14 -10 4Z" fill="#1E1B18"></path></g><g data-b-opacity="{{ch1}}"><path d="M-24 -18 H24 Q32 -18 32 -10 V8 Q32 16 24 16 H-6 L-18 27 V16 H-24 Q-32 16 -32 8 V-10 Q-32 -18 -24 -18Z" fill="#F4EEE6"></path><path d="M-16 -1 h0.1 M0 -1 h0.1 M16 -1 h0.1" stroke="#918879" stroke-width="4.5"></path></g></g>
<g data-b-transform="{{q2}}"><g data-b-opacity="{{em2}}"><path d="M0 -23 L7 -8 L23 -6 L11 5 L14 21 L0 13 L-14 21 L-11 5 L-23 -6 L-7 -8Z" fill="#7CF5D2"></path></g><g data-b-opacity="{{ch2}}"><path d="M-24 -18 H24 Q32 -18 32 -10 V8 Q32 16 24 16 H-6 L-18 27 V16 H-24 Q-32 16 -32 8 V-10 Q-32 -18 -24 -18Z" fill="#F4EEE6"></path><path d="M-17 -5 H8 M-17 6 H17" stroke="#918879" stroke-width="4.5"></path></g></g>
<g data-b-transform="{{q3}}"><g data-b-opacity="{{em3}}"><circle cx="0" cy="0" r="21" fill="#FFD84D"></circle><path d="M-9 -4 h0.1 M9 -4 h0.1" stroke="#1E1B18" stroke-width="7"></path><circle cx="0" cy="8" r="5" fill="#1E1B18"></circle></g><g data-b-opacity="{{ch3}}"><path d="M-24 -18 H24 Q32 -18 32 -10 V8 Q32 16 24 16 H-6 L-18 27 V16 H-24 Q-32 16 -32 8 V-10 Q-32 -18 -24 -18Z" fill="#F4EEE6"></path><path d="M-17 -5 H17 M-17 6 H10" stroke="#918879" stroke-width="4.5"></path></g></g>
<g data-b-transform="{{q4}}"><g data-b-opacity="{{em4}}"><path d="M0 20 C-36 -4 -20 -28 0 -12 C20 -28 36 -4 0 20Z" fill="#FF7EB6"></path></g><g data-b-opacity="{{ch4}}"><path d="M-24 -18 H24 Q32 -18 32 -10 V8 Q32 16 24 16 H-6 L-18 27 V16 H-24 Q-32 16 -32 8 V-10 Q-32 -18 -24 -18Z" fill="#F4EEE6"></path><path d="M0 -10 V2 M0 9 h0.1" stroke="#918879" stroke-width="4.5"></path></g></g>
<g data-b-transform="{{q5}}"><g data-b-opacity="{{em5}}"><path d="M0 -23 L7 -8 L23 -6 L11 5 L14 21 L0 13 L-14 21 L-11 5 L-23 -6 L-7 -8Z" fill="#FFD84D"></path></g><g data-b-opacity="{{ch5}}"><path d="M-24 -18 H24 Q32 -18 32 -10 V8 Q32 16 24 16 H-6 L-18 27 V16 H-24 Q-32 16 -32 8 V-10 Q-32 -18 -24 -18Z" fill="#F4EEE6"></path><path d="M-17 -5 H2 M-17 6 H17" stroke="#918879" stroke-width="4.5"></path></g></g>
<path data-b-d="{{blast}}" stroke="#E8590C" stroke-width="9" data-b-opacity="{{blastOn}}"></path>
<g data-b-transform="{{b0t}}" data-b-opacity="{{b0o}}"><path data-b-d="{{b0d}}" fill="#1E1B18" opacity="0.1" transform="translate(0 6)"></path><path data-b-d="{{b0d}}" fill="#F4EEE6"></path><text x="18" y="27" fill="#5B3FD6" style="font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800" font-size="15.5">{{b0n}}</text><text x="18" data-b-y="{{b0y0}}" fill="#1E1B18" style="font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800; white-space: pre" data-b-font-size="{{b0s}}"><tspan>{{b0p0}}</tspan><tspan fill="#D32F1B">{{b0m0}}</tspan><tspan>{{b0e0}}</tspan></text><text x="18" data-b-y="{{b0y1}}" fill="#1E1B18" style="font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800; white-space: pre" data-b-font-size="{{b0s}}"><tspan>{{b0p1}}</tspan><tspan fill="#D32F1B">{{b0m1}}</tspan><tspan>{{b0e1}}</tspan></text><text x="18" data-b-y="{{b0y2}}" fill="#1E1B18" style="font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800; white-space: pre" data-b-font-size="{{b0s}}"><tspan>{{b0p2}}</tspan><tspan fill="#D32F1B">{{b0m2}}</tspan><tspan>{{b0e2}}</tspan></text></g>
<g data-b-transform="{{b1t}}" data-b-opacity="{{b1o}}"><path data-b-d="{{b1d}}" fill="#1E1B18" opacity="0.1" transform="translate(0 6)"></path><path data-b-d="{{b1d}}" fill="#F4EEE6"></path><text x="18" y="27" fill="#0B7A5E" style="font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800" font-size="15.5">{{b1n}}</text><text x="18" data-b-y="{{b1y0}}" fill="#1E1B18" style="font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800; white-space: pre" data-b-font-size="{{b1s}}"><tspan>{{b1p0}}</tspan><tspan fill="#D32F1B">{{b1m0}}</tspan><tspan>{{b1e0}}</tspan></text><text x="18" data-b-y="{{b1y1}}" fill="#1E1B18" style="font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800; white-space: pre" data-b-font-size="{{b1s}}"><tspan>{{b1p1}}</tspan><tspan fill="#D32F1B">{{b1m1}}</tspan><tspan>{{b1e1}}</tspan></text><text x="18" data-b-y="{{b1y2}}" fill="#1E1B18" style="font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800; white-space: pre" data-b-font-size="{{b1s}}"><tspan>{{b1p2}}</tspan><tspan fill="#D32F1B">{{b1m2}}</tspan><tspan>{{b1e2}}</tspan></text></g>
<g data-b-transform="{{b2t}}" data-b-opacity="{{b2o}}"><path data-b-d="{{b2d}}" fill="#1E1B18" opacity="0.1" transform="translate(0 6)"></path><path data-b-d="{{b2d}}" fill="#F4EEE6"></path><text x="18" y="27" fill="#B0246B" style="font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800" font-size="15.5">{{b2n}}</text><text x="18" data-b-y="{{b2y0}}" fill="#1E1B18" style="font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800; white-space: pre" data-b-font-size="{{b2s}}"><tspan>{{b2p0}}</tspan><tspan fill="#D32F1B">{{b2m0}}</tspan><tspan>{{b2e0}}</tspan></text><text x="18" data-b-y="{{b2y1}}" fill="#1E1B18" style="font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800; white-space: pre" data-b-font-size="{{b2s}}"><tspan>{{b2p1}}</tspan><tspan fill="#D32F1B">{{b2m1}}</tspan><tspan>{{b2e1}}</tspan></text><text x="18" data-b-y="{{b2y2}}" fill="#1E1B18" style="font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800; white-space: pre" data-b-font-size="{{b2s}}"><tspan>{{b2p2}}</tspan><tspan fill="#D32F1B">{{b2m2}}</tspan><tspan>{{b2e2}}</tspan></text></g>
<g data-b-transform="{{b3t}}" data-b-opacity="{{b3o}}"><path data-b-d="{{b3d}}" fill="#1E1B18" opacity="0.1" transform="translate(0 6)"></path><path data-b-d="{{b3d}}" fill="#F4EEE6"></path><text x="18" y="27" fill="#1F5FBF" style="font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800" font-size="15.5">{{b3n}}</text><text x="18" data-b-y="{{b3y0}}" fill="#1E1B18" style="font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800; white-space: pre" data-b-font-size="{{b3s}}"><tspan>{{b3p0}}</tspan><tspan fill="#D32F1B">{{b3m0}}</tspan><tspan>{{b3e0}}</tspan></text><text x="18" data-b-y="{{b3y1}}" fill="#1E1B18" style="font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800; white-space: pre" data-b-font-size="{{b3s}}"><tspan>{{b3p1}}</tspan><tspan fill="#D32F1B">{{b3m1}}</tspan><tspan>{{b3e1}}</tspan></text><text x="18" data-b-y="{{b3y2}}" fill="#1E1B18" style="font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800; white-space: pre" data-b-font-size="{{b3s}}"><tspan>{{b3p2}}</tspan><tspan fill="#D32F1B">{{b3m2}}</tspan><tspan>{{b3e2}}</tspan></text></g>
<path data-b-d="{{zzz}}" stroke="#918879" stroke-width="6" data-b-opacity="{{sleep}}"></path>
<path data-b-d="{{legs}}" data-b-stroke="url(#{{uid}}l)" stroke-width="19"></path>
<g data-b-transform="{{fL}}"><path d="M-22 16 C-26 -2 -12 -12 6 -12 C28 -12 41 0 41 10 C41 15 37 18 32 18 H-18 C-20 18 -22 18 -22 16Z" data-b-fill="url(#{{uid}}h)"></path></g>
<g data-b-transform="{{fR}}"><path d="M-22 16 C-26 -2 -12 -12 6 -12 C28 -12 41 0 41 10 C41 15 37 18 32 18 H-18 C-20 18 -22 18 -22 16Z" data-b-fill="url(#{{uid}}h)"></path></g>
<path data-b-d="{{coil}}" stroke="#ADA397" stroke-width="6.5"></path>
<path data-b-d="{{shine}}" stroke="#F4EEE6" stroke-width="3"></path>
<g data-b-transform="{{tummy}}">
<path d="M150 300 H250 C264 300 270 310 268 328 C264 368 246 394 200 394 C154 394 136 368 132 328 C130 310 136 300 150 300Z" data-b-fill="url(#{{uid}}b)"></path>
<rect x="156" y="318" width="88" height="44" rx="15" data-b-fill="url(#{{uid}}k)"></rect>
<g data-b-clip-path="url(#{{uid}}d)"><g transform="translate(0 3)">
<path data-b-d="{{dial}}" data-b-stroke="{{dialInk}}" stroke-width="11" opacity="0.22"></path>
<path data-b-d="{{dial}}" data-b-stroke="{{dialInk}}" stroke-width="4.5"></path>
<path data-b-d="{{heart}}" fill="#FF8FC0"></path>
<g data-b-opacity="{{recOn}}"><circle cx="175" cy="337" r="6.5" fill="#FF5A6B"></circle><text x="188" y="344.5" fill="#FFFFFF" style="font: 800 21px Bricolage Grotesque, system-ui, sans-serif">REC</text></g>
<text x="200" y="347" text-anchor="middle" fill="#7CF5D2" data-b-opacity="{{plusOn}}" style="font: 800 29px Bricolage Grotesque, system-ui, sans-serif">+1</text>
</g></g>
</g>
<g data-b-transform="{{pose}}">
<path data-b-d="{{stems}}" data-b-stroke="{{lo}}" stroke-width="8"></path>
<circle data-b-cx="{{tipLx}}" data-b-cy="{{tipLy}}" data-b-r="{{tipR}}" data-b-fill="{{tipL}}"></circle><circle data-b-cx="{{shLx}}" data-b-cy="{{shLy}}" r="4" fill="#FFFFFF" opacity="0.6"></circle>
<circle data-b-cx="{{tipRx}}" data-b-cy="{{tipRy}}" data-b-r="{{tipR}}" data-b-fill="{{tipRc}}"></circle><circle data-b-cx="{{shRx}}" data-b-cy="{{shRy}}" r="4" fill="#FFFFFF" opacity="0.6"></circle>
<path d="M200 40 C230 40 249 60 266 88 L342 214 C366 256 344 292 298 292 H102 C56 292 34 256 58 214 L134 88 C151 60 170 40 200 40Z" data-b-fill="url(#{{uid}}h)"></path>
<g data-b-clip-path="url(#{{uid}}x)"><ellipse cx="118" cy="130" rx="92" ry="26" data-b-fill="url(#{{uid}}w)" transform="rotate(-60 118 130)"></ellipse></g>
<path d="M154 132 H246 C260 132 269 139 276 151 L307 204 C319 226 308 243 286 243 H114 C92 243 81 226 93 204 L124 151 C131 139 140 132 154 132Z" data-b-fill="url(#{{uid}}k)"></path>
<g data-b-clip-path="url(#{{uid}}v)"><path d="M120 120 H196 L132 250 H60Z" fill="#FFFFFF" opacity="0.07"></path>
<g transform="translate(200 189) scale(1.22) translate(-200 -162)">
<ellipse cx="164" cy="162" rx="34" ry="34" data-b-fill="url(#{{uid}}g)"></ellipse><ellipse cx="236" cy="162" rx="34" ry="34" data-b-fill="url(#{{uid}}g)"></ellipse>
<rect data-b-x="{{pLx}}" data-b-y="{{pY}}" data-b-width="{{pW}}" data-b-height="{{pH}}" data-b-rx="{{pR}}" data-b-fill="{{glow}}" data-b-opacity="{{pillOn}}"></rect>
<rect data-b-x="{{pRx}}" data-b-y="{{pY}}" data-b-width="{{pW}}" data-b-height="{{pH}}" data-b-rx="{{pR}}" data-b-fill="{{glow}}" data-b-opacity="{{pillOn}}"></rect>
<path d="M164 179 h0.1 M236 179 h0.1" data-b-stroke="{{glow}}" stroke-width="12" data-b-opacity="{{bang}}"></path>
<path data-b-d="{{gFill}}" data-b-fill="{{gInk}}" data-b-opacity="{{gOn}}"></path>
<path data-b-d="{{gLine}}" data-b-stroke="{{gInk}}" stroke-width="8.5" data-b-opacity="{{gOn}}"></path>
<path d="M150 170 L164 153 L178 170 M222 170 L236 153 L250 170" data-b-stroke="{{glow}}" stroke-width="9" data-b-opacity="{{eyesShut}}"></path>
</g></g>
</g>
<g data-b-transform="{{prize}}" data-b-opacity="{{eyesShut}}"><rect x="-29" y="-74" width="58" height="88" rx="13" fill="#1E1B18" opacity="0.14"></rect><rect x="-29" y="-80" width="58" height="88" rx="13" fill="#F4EEE6"></rect><path d="M-8 -50 L13 -37 L-8 -24Z" data-b-fill="{{body}}" data-b-stroke="{{body}}" stroke-width="7"></path></g>
<g data-b-transform="{{hL}}"><g data-b-transform="{{gLa}}"><path d="M3.2 -2.4 A17 17 0 0 1 34.4 -9" data-b-stroke="{{tip}}" stroke-width="12"></path><path d="M8 -11.5 A17 17 0 0 1 24 -16.4" stroke="#FFFFFF" stroke-width="3" opacity="0.5"></path></g><g data-b-transform="{{gLb}}"><path d="M3.2 -2.4 A17 17 0 0 1 34.4 -9" data-b-stroke="{{tip}}" stroke-width="12"></path><path d="M8 -11.5 A17 17 0 0 1 24 -16.4" stroke="#FFFFFF" stroke-width="3" opacity="0.5"></path></g><circle cx="1" cy="0" r="7.5" fill="#E9A413"></circle></g>
<g data-b-transform="{{hR}}"><g data-b-transform="{{gRa}}"><path d="M3.2 -2.4 A17 17 0 0 1 34.4 -9" data-b-stroke="{{tip}}" stroke-width="12"></path><path d="M8 -11.5 A17 17 0 0 1 24 -16.4" stroke="#FFFFFF" stroke-width="3" opacity="0.5"></path></g><g data-b-transform="{{gRb}}"><path d="M3.2 -2.4 A17 17 0 0 1 34.4 -9" data-b-stroke="{{tip}}" stroke-width="12"></path><path d="M8 -11.5 A17 17 0 0 1 24 -16.4" stroke="#FFFFFF" stroke-width="3" opacity="0.5"></path></g><circle cx="1" cy="0" r="7.5" fill="#E9A413"></circle></g>
</svg>`;

class Seizmo {
  constructor(host, props = {}) {
    this.host = host;
    this.props = { ...props };
    const doc = new DOMParser().parseFromString(TEMPLATE, 'image/svg+xml');
    this.svg = document.importNode(doc.documentElement, true);
    this.binds = [];
    const parts = text => text.split(/\{\{\s*(\w+)\s*\}\}/);
    for (const node of [this.svg, ...this.svg.querySelectorAll('*')]) {
      for (const a of [...node.attributes]) {
        if (!a.name.startsWith('data-b-')) continue;
        node.removeAttribute(a.name);
        this.binds.push({ node, attr: a.name.slice(7).replace('__', ':'), parts: parts(a.value), last: null });
      }
      for (const t of node.childNodes) {
        if (t.nodeType === 3 && t.nodeValue.includes('{{')) this.binds.push({ node: t, attr: null, parts: parts(t.nodeValue), last: null });
      }
    }
    this.svg.classList.add('seizmo-svg');
    host.append(this.svg);
    this.shown = true;
    if (window.IntersectionObserver) {
      this.seen = new IntersectionObserver(e => {
        this.shown = e[e.length - 1].isIntersecting;
        if (this.shown) this.forceUpdate();
      });
      this.seen.observe(host);
    }
    this.forceUpdate();
    this.componentDidMount();
  }

  // Changes what he's doing; the rest stays as it was.
  set(props) {
    Object.assign(this.props, props);
    if (this.calmMotion) this.forceUpdate();
  }

  destroy() {
    this.componentWillUnmount();
    if (this.seen) this.seen.disconnect();
    this.svg.remove();
  }

  forceUpdate() {
    if (!this.shown && this.painted) return;
    this.painted = true;
    const v = this.renderVals();
    for (const b of this.binds) {
      let s = b.parts[0];
      for (let i = 1; i < b.parts.length; i += 2) s += (v[b.parts[i]] ?? '') + b.parts[i + 1];
      if (s === b.last) continue;
      b.last = s;
      if (b.attr) b.node.setAttribute(b.attr, s); else b.node.nodeValue = s;
    }
  }

  // ---- From the design --------------------------------------------------
  t = 0;
  componentDidMount() {
  this.calmMotion = !!this.props.still || !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (this.calmMotion) return;
  let last = 0;
  const tick = (now) => {
  this.raf = requestAnimationFrame(tick);
  if (now - last < 15) return;
  const dt = Math.min(0.05, (now - (last || now)) / 1000);
  last = now;
  this.t += dt; this.dt = (this.dt || 0) + dt;
  this.hp += ((this.props.mood === 'clipped' ? 1 : 0) - this.hp) * (1 - Math.exp(-dt * 8));
  const e = 1 - Math.exp(-dt * 5), now2 = this.props.trigger ?? 'chat';
  this.h += (this.target() - this.h) * e;
  for (const k in this.w) this.w[k] += ((k === now2 ? 1 : 0) - this.w[k]) * e;
  this.forceUpdate();
  };
  this.raf = requestAnimationFrame(tick);
  }
  componentWillUnmount() { cancelAnimationFrame(this.raf); }
  target() {
  const L = { asleep: 0, calm: 0.25, tremor: 0.5, hyped: 0.75, alarm: 1, spike: 1, clipped: 0.25 };
  const n = this.props.hype;
  if (this.props.mood === 'clipped') return 0.25;
  return typeof n === 'number' ? Math.max(0, Math.min(1, n / 100)) : (L[this.props.mood] ?? 0.25);
  }
  renderVals() {
  if (this.h === undefined || this.calmMotion) this.h = this.target();
  if (this.hp === undefined || this.calmMotion) this.hp = this.props.mood === 'clipped' ? 1 : 0;
  const ss = (v) => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
  const hp = this.hp;
  const trig = this.props.trigger ?? 'chat';
  if (!this.w || this.calmMotion) { this.w = { chat: 0, emotes: 0, loud: 0, voice: 0 }; this.w[trig] = 1; }
  const h = this.h, t = this.t, happy = this.props.mood === 'clipped';
  if (happy && !this.wasHappy) this.since = t;
  this.wasHappy = happy;
  const K = [
  { c: [112, 84, 72, 84, 60, 128], knee: [98, 358], foot: [140, 400], dy: 18, eye: [21, 24], lid: 0.64, pup: [0, 8, 11], smile: 0.2, amp: 0, mw: 40, breathe: 4, sway: 0, hop: 0, buzz: 0, aL: [92, 376, 104, 424, 96, 8], aR: [92, 378, 108, 428, 92, 8], led: [28, 7, 0, 6], tr: 15, sh: 104 },
  { c: [118, 92, 100, 74, 74, 64], knee: [112, 350], foot: [140, 400], dy: 0, eye: [21, 24], lid: 0, pup: [5, 3, 11], smile: 1, amp: 0, mw: 66, breathe: 3, sway: 0, hop: 0, buzz: 0, aL: [112, 340, 116, 378, 98, 12], aR: [120, 336, 132, 372, 78, 12], led: [18, 35, 3, 0], tr: 15, sh: 100 },
  { c: [114, 88, 92, 56, 62, 34], knee: [100, 352], foot: [138, 400], dy: 8, eye: [23, 27], lid: 0, pup: [0, -8, 11], smile: 0, amp: 14, mw: 88, breathe: 0, sway: 0, hop: 0, buzz: 0.22, aL: [128, 360, 74, 314, 250, 10], aR: [128, 360, 70, 318, 250, 10], led: [18, 29, 0, -8], tr: 15, sh: 106 },
  { c: [112, 88, 84, 50, 52, 22], knee: [104, 346], foot: [128, 400], dy: -8, eye: [25, 29], lid: 0, pup: [0, -2, 15], smile: 1.6, amp: 9, mw: 80, breathe: 0, sway: 1, hop: 1, buzz: 0, aL: [128, 340, 150, 290, 288, 18], aR: [128, 340, 150, 290, 288, 18], led: [29, 34, 0, 0], tr: 17, sh: 96 },
  { c: [108, 92, 78, 54, 40, 24], knee: [116, 328], foot: [114, 386], dy: -24, eye: [28, 31], lid: 0, pup: [0, 0, 6], smile: 0, amp: 36, mw: 96, breathe: 0, sway: 0, hop: 0, buzz: 1, aL: [146, 336, 172, 254, 284, 30], aR: [146, 336, 172, 254, 284, 30], led: [13, 25, 0, -9], tr: 22, sh: 76 }
  ];
  const extra = { lean: 0, wind: 0, whirl: 0, pulse: 0, jaw: 0, oh: 0, chat: 0, emote: 0, blast: 0, voice: 0 };
  K.forEach((row, i) => { K[i] = { ...extra, ...row, chat: [0, 0, 0.5, 0.9, 1][i] }; });
  const T = {
  chat: [{}, {}, {}],
  emotes: [
  { dy: 0, smile: 1.3, amp: 0, mw: 68, buzz: 0, sway: 0.5, hop: 0.5, jaw: 0.35, aL: [126, 346, 118, 296, 270, 16], aR: [126, 346, 118, 296, 270, 16], whirl: 5, emote: 0.6 },
  { smile: 1.3, amp: 0, sway: 1.1, hop: 1.3, jaw: 0.8, aL: [132, 336, 156, 280, 288, 22], aR: [132, 336, 156, 280, 288, 22], whirl: 12, emote: 1 },
  { dy: -10, smile: 1.3, amp: 0, buzz: 0, sway: 1.5, hop: 2.4, jaw: 1, aL: [134, 330, 172, 256, 290, 26], aR: [134, 330, 172, 256, 290, 26], whirl: 15, emote: 1, foot: [124, 400], tr: 18, sh: 90 }],
  loud: [
  { dy: 4, amp: 4, mw: 50, buzz: 0.06, lean: 6, wind: 16, pulse: 0.012, oh: 0.5, aL: [122, 336, 130, 290, 266, 12], aR: [124, 336, 142, 350, 40, 12], blast: 0.6 },
  { dy: 2, smile: 0, amp: 6, mw: 50, sway: 0, hop: 0, lean: 12, wind: 34, pulse: 0.03, oh: 0.8, aL: [128, 328, 146, 270, 262, 14], aR: [128, 324, 170, 320, 10, 18], blast: 0.9 },
  { dy: 0, amp: 8, mw: 50, buzz: 0.3, lean: 20, aL: [130, 324, 154, 252, 262, 14], aR: [136, 312, 204, 304, 352, 24], wind: 50, pulse: 0.05, oh: 1, blast: 1, foot: [124, 400], tr: 16, sh: 104 }],
  voice: [
  { dy: -2, smile: 0.5, amp: 0, mw: 50, buzz: 0, lean: -7, voice: 0.5, aL: [112, 342, 118, 382, 94, 10], aR: [126, 338, 134, 302, 272, 12], c: [120, 90, 110, 56, 100, 26] },
  { dy: -10, smile: 0.6, amp: 0, mw: 54, sway: 0, hop: 0, lean: -5, voice: 0.9, aL: [112, 342, 116, 384, 92, 8], aR: [130, 332, 154, 276, 276, 14], c: [121, 88, 114, 46, 108, 6], eye: [25, 28] },
  { aL: [112, 342, 114, 388, 90, 6], aR: [134, 332, 162, 270, 276, 16], dy: -20, smile: 0.9, amp: 0, mw: 60, buzz: 0, lean: 0, voice: 1, c: [122, 88, 118, 40, 115, -10], eye: [27, 30], foot: [146, 400], knee: [136, 340], tr: 17, sh: 88 }]
  };
  const s = Math.min(3, Math.floor(h * 4)), f = h * 4 - s;
  const mix = (a, b) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * f) : a + (b - a) * f;
  const m = {};
  const row = (g, i, k) => i > 1 && T[g][i - 2][k] !== undefined ? T[g][i - 2][k] : (k === 'chat' && g !== 'chat') ? 0 : K[i][k];
  for (const k in K[0]) {
  for (const g in this.w) {
  const v = mix(row(g, s, k), row(g, s + 1, k)), q = this.w[g];
  m[k] = Array.isArray(v) ? v.map((z, i) => (m[k] ? m[k][i] : 0) + z * q) : (m[k] || 0) + v * q;
  }
  }
  if (hp > 0.001) { const J = { aL: [132, 330, 168, 264, 292, 24], aR: [132, 324, 150, 236, 272, 3], c: [104, 96, 82, 66, 84, 30] }; for (const k in J) m[k] = m[k].map((v, i) => v + (J[k][i] - v) * hp); m.lid *= 1 - hp; }
  const alarm = Math.max(0, Math.min(1, (h - 0.8) / 0.18)) * this.w.chat;
  const beat = Math.sin(t * 13 + 1.2);
  const bp = t % 1.4, burst = 1 - alarm * 0.8 * ss((bp - 0.98) / 0.12) * (1 - ss((bp - 1.26) / 0.12));
  const buzz = Math.sin(t * 46 + 1.2) * m.buzz * burst;
  const sway = Math.sin(t * 9 + 0.9) * m.sway;
  const cheer = happy && this.since !== undefined && t - this.since < 1.4 ? ss(Math.abs(Math.sin((t - this.since) * Math.PI / 0.7))) * 34 : 0;
  const r = buzz * 8 + sway * 5 + m.lean + beat * m.lean * 0.12;
  const x = buzz * 5 + sway * 12 + m.lean * 0.7 * (m.blast > 0.05 ? 1 : 0) * Math.min(1, m.blast);
  const y = m.dy + Math.sin(t * 2) * m.breathe - ss(Math.abs(Math.sin(t * 9 + 0.9))) * 16 * m.hop - cheer;
  const n = (v) => Math.round(v * 10) / 10;
  const xs = x - buzz * 5, rs = r - buzz * 8;
  if (!this.sp || this.calmMotion) this.sp = { x: xs, y, r: rs, vx: 0, vy: 0, vr: 0 };
  else if (this.dt) { const S = this.sp, d0 = this.dt, steps = Math.ceil(d0 / 0.008), q = d0 / steps; for (let i = 0; i < steps; i++) { S.vx += ((xs - S.x) * 260 - S.vx * 19) * q; S.vy += ((y - S.y) * 260 - S.vy * 19) * q; S.vr += ((rs - S.r) * 220 - S.vr * 17) * q; S.x += S.vx * q; S.y += S.vy * q; S.r += S.vr * q; } }
  this.dt = 0;
  const cl = (v, L) => Math.max(-L, Math.min(L, v)), dragX = cl(this.sp.x - xs, 26), dragY = cl(this.sp.y - y, 26), dragR = cl(this.sp.r - rs, 14);
  const a = r * Math.PI / 180;
  const at = (px, py) => [200 + (px - 200) * Math.cos(a) - (py - 300) * Math.sin(a) + x, 300 + (px - 200) * Math.sin(a) + (py - 300) * Math.cos(a) + y];
  const by = y < 0 ? y * 0.82 : 0, bx = x * 0.6, br = r * 0.35 * Math.PI / 180;
  const jelly = Math.sin(t * 9 - 0.6) * 0.035 * m.sway + Math.sin(t * 46 - 0.8) * 0.02 * m.buzz * burst + Math.sin(t * 2 - 0.5) * 0.004 * m.breathe;
  const sy = (y > 0 ? 1 - y * 0.005 : 1) + jelly, sx = (y > 0 ? 1 + y * 0.004 : 1) - jelly;
  const bt = (px, py) => { const u = (px - 200) * sx, v = (py - 406) * sy; return [200 + bx + u * Math.cos(br) - v * Math.sin(br), 406 + by + u * Math.sin(br) + v * Math.cos(br)]; };
  const limb = { coil: '', shine: '', legs: '' };
  for (const d of [-1, 1]) {
  const A = d < 0 ? m.aL : m.aR, raised = Math.max(0, Math.min(1, (340 - A[3]) / 60)), k = d < 0 ? 'L' : 'R';
  const idle = Math.sin(t * 2 + d) * m.breathe;
  const wag = raised * (sway * d * 18 + buzz * 12) + idle + (cheer ? Math.sin(t * 22 + d) * 8 : 0);
  const S = bt(200 + d * 66, 324), E = bt(200 + d * (A[0] + wag * 0.3), A[1] - wag * 0.3), H = bt(200 + d * (A[2] + wag * 0.5), A[3] - wag);
  H[0] += (x - bx) * raised + dragX * 0.7; H[1] += (y - by) * raised * 0.6 + dragY * 0.7;
  E[0] += dragX * 0.3; E[1] += dragY * 0.3;
  const C = [2 * E[0] - (S[0] + H[0]) / 2, 2 * E[1] - (S[1] + H[1]) / 2];
  const boing = Math.sin(t * 26 + d) * (m.buzz * 9 + m.sway * 4 + m.blast * 5);
  C[0] = C[0] * 0.55 + E[0] * 0.45; C[1] = C[1] * 0.55 + E[1] * 0.45;
  const spot = (u) => { const v = 1 - u; return [v * v * S[0] + 2 * u * v * C[0] + u * u * H[0], v * v * S[1] + 2 * u * v * C[1] + u * u * H[1]]; };
  const run = [0]; let prev = spot(0);
  for (let i = 1; i <= 24; i++) { const q = spot(i / 24); run.push(run[i - 1] + Math.hypot(q[0] - prev[0], q[1] - prev[1])); prev = q; }
  const count = Math.max(6, Math.min(12, Math.round(run[24] / 10.5)));
  for (let i = 0; i < count; i++) {
  const want = run[24] * (i + 0.5) / count; let k2 = 1; while (run[k2] < want) k2++;
  const u = (k2 - 1 + (want - run[k2 - 1]) / (run[k2] - run[k2 - 1])) / 24, v = 1 - u, wd = 10.5 - 2.5 * u;
  const gx = v * (C[0] - S[0]) + u * (H[0] - C[0]), gy = v * (C[1] - S[1]) + u * (H[1] - C[1]), g = Math.hypot(gx, gy) || 1;
  const o = Math.sin(u * Math.PI) * boing, nx = -gy / g, ny = gx / g, q = spot(u), cx = q[0] + nx * o, cy = q[1] + ny * o;
  limb.coil += 'M' + n(cx - nx * wd) + ' ' + n(cy - ny * wd) + ' L' + n(cx + nx * wd) + ' ' + n(cy + ny * wd) + ' ';
  const up = ny < 0 ? 1 : -1;
  limb.shine += 'M' + n(cx + nx * wd * up * 0.9) + ' ' + n(cy + ny * wd * up * 0.9) + ' L' + n(cx + nx * wd * up * 0.1) + ' ' + n(cy + ny * wd * up * 0.1) + ' ';
  }
  const th = A[4] + wag * 0.6, snap = Math.max(0, Math.sin(t * 11 + d * 1.4)) * (m.sway * 16 + m.buzz * 18), open = (A[5] + snap) * 0.75;
  limb['h' + k] = 'translate(' + n(H[0]) + ' ' + n(H[1]) + ') scale(' + d + ' 1) rotate(' + n(th) + ') scale(1)';
  limb['g' + k + 'a'] = 'rotate(' + n(-open) + ')'; limb['g' + k + 'b'] = 'scale(1 -1) rotate(' + n(-open) + ')';
  if (d > 0) { const q = th * Math.PI / 180; limb.prize = 'translate(' + n(H[0] + Math.cos(q) * 34) + ' ' + n(H[1] + Math.sin(q) * 34) + ') rotate(' + n(th - 266) + ')'; }
  const tap = Math.max(0, d * sway) * 20 + buzz * d * 6, air = Math.max(0, -by);
  const hip = bt(200 + d * 26, 384), an = [200 + d * (46 + m.blast * 12 * (d > 0 ? 1 : 0.3)) + x * 0.15, 426 - tap - air * 0.62];
  limb.legs += 'M' + n(hip[0]) + ' ' + n(hip[1]) + ' Q' + n((hip[0] + an[0]) / 2 + d * 24) + ' ' + n((hip[1] + an[1]) / 2 + 2) + ' ' + n(an[0]) + ' ' + n(an[1]) + ' ';
  limb['f' + k] = 'translate(' + n(an[0]) + ' ' + n(an[1] + 8) + ') scale(' + d + ' 1) rotate(' + n(Math.min(26, air * 0.7) - tap * 0.9 - (d > 0 ? m.blast * 12 : 0)) + ')';
  }
  const lag = Math.sin(t * 46 - 0.4) * m.buzz * burst * 9 + Math.sin(t * 9 - 0.1) * m.sway * -9;
  const whip = (d) => [Math.cos(t * 12 + 0.6) * m.whirl * d + m.wind + Math.sin(t * 38 + d) * m.wind * 0.1, Math.sin(t * 12 + 0.6) * m.whirl + (d > 0 ? m.wind * 0.35 : m.wind * 0.05)];
  const wl0 = whip(-1), wr0 = whip(1), tipDrag = (d) => [dragX * 0.8 - dragR * 1.5 * d, dragY * 0.8 + dragR * 0.8 * d];
  const wl = [wl0[0] + tipDrag(-1)[0], wl0[1] + tipDrag(-1)[1]], wr = [wr0[0] + tipDrag(1)[0], wr0[1] + tipDrag(1)[1]];
  const stem = (d) => 'M' + (200 + d * 73) + ' 122 C' + n(200 + d * (200 - m.c[0])) + ' ' + n(m.c[1]) + ' ' + n(200 + d * (200 - m.c[2]) + lag * 0.4 + (d < 0 ? wl : wr)[0] * 0.5) + ' ' + n(m.c[3] + (d < 0 ? wl : wr)[1] * 0.4) + ' ' + n(200 + d * (200 - m.c[4]) + lag + (d < 0 ? wl : wr)[0]) + ' ' + n(m.c[5] + (d < 0 ? wl : wr)[1]);
  const rnd = (k) => { const v = Math.sin(k * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  const glide = (k, tt) => { const i = Math.floor(tt), f = ss(tt - i); return rnd(k + i * 7) * (1 - f) + rnd(k + (i + 1) * 7) * f; };
  const blink = h > 0.12 && h < 0.8 ? Math.sin(ss(((t % 3.7) - 3.5) / 0.2) * Math.PI) : 0;
  const blend = (p, q, w) => { const c = (z, i) => parseInt(z.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(c(p, i) + (c(q, i) - c(p, i)) * w).toString(16).padStart(2, '0')).join(''); };
  const base = this.props.body ?? '#FF6B57', tip = this.props.tip ?? '#FFC83A';
  const pw = m.led[0], ph = m.led[1] + (5 - m.led[1]) * Math.max(0, blink), px = m.led[2], py = 162 + m.led[3];
  const side = Math.sin(t * 9 + 0.9) > 0;
  const w = 4 * Math.sin(t * 9);
  const wave = (d) => { const X = (v) => n(200 + d * v); return 'M' + X(214 + w) + ' -14 Q' + X(236 + w) + ' 18 ' + X(218 + w) + ' 52 M' + X(240 + w) + ' -28 Q' + X(270 + w) + ' 18 ' + X(246 + w) + ' 66 M' + X(192) + ' 166 Q' + X(208) + ' 188 ' + X(202) + ' 214'; };
  const z = (zx, zy, k) => 'M' + n(zx) + ' ' + n(zy) + ' h' + k + ' l' + -k + ' ' + k + ' h' + k;
  const fl = Math.sin(t * 1.6) * 5;
  const on = !happy && h > 0.38;
  const face = !on || trig === 'chat' ? '' : trig === 'voice' ? 'rec' : trig === 'loud' ? (h > 0.86 ? 'squint' : 'bars') : ['heart', 'star', 'squint'][this.calmMotion ? Math.min(2, Math.max(0, Math.round(h * 4) - 2)) : Math.floor(t / 0.9) % 3];
  const both = (fn) => fn(164, 1) + ' ' + fn(236, -1);
  const starAt = (cx) => { let d = ''; for (let i = 0; i < 10; i++) { const q = (i % 2 ? 8 : 18), o = i * Math.PI / 5 - Math.PI / 2; d += (i ? ' L' : 'M') + n(cx + Math.cos(o) * q) + ' ' + n(163 + Math.sin(o) * q); } return d + 'Z'; };
  const dot = 8 + m.voice * 5 + Math.sin(t * 5) * 1.5;
  const gFill = face === 'heart' ? both((c) => 'M' + c + ' 179 C' + (c - 29) + ' 160 ' + (c - 17) + ' 139 ' + c + ' 152 C' + (c + 17) + ' 139 ' + (c + 29) + ' 160 ' + c + ' 179Z') : face === 'star' ? both(starAt) : face === 'rec' ? both((c) => 'M' + n(c - dot) + ' 162 a' + n(dot) + ' ' + n(dot) + ' 0 1 0 ' + n(dot * 2) + ' 0 a' + n(dot) + ' ' + n(dot) + ' 0 1 0 ' + n(-dot * 2) + ' 0Z') : 'M0 0';
  const bar = (c) => [-13, 0, 13].map((o, i) => { const v = 4 + 13 * glide(i + c, t * 8) * Math.min(1, h * 1.3); return 'M' + (c + o) + ' ' + n(162 - v) + ' V' + n(162 + v); }).join(' ');
  const gLine = face === 'bars' ? both(bar) : face === 'squint' ? both((c, d) => 'M' + (c - 9 * d) + ' 150 L' + (c + 10 * d) + ' 162 L' + (c - 9 * d) + ' 174') : 'M0 0';
  const gInk = { heart: '#FF8FC0', star: '#FFD84D', rec: '#FF5A6B', bars: '#7CF5D2', squint: trig === 'loud' ? '#FFF27A' : '#7CF5D2' }[face] || '#7CF5D2';
  const jaw = m.jaw * (0.85 + 0.15 * Math.sin(t * 17 + 1)), lw = 28 + 18 * m.jaw, ld = 70 * jaw;
  const fly = {};
  for (let i = 0; i < 6; i++) {
  const u = (t * (0.45 + 0.07 * (i % 3)) + [0.2, 0.55, 0.85, 0.35, 0.7, 0.05][i]) % 1, d = i % 2 ? 1 : -1;
  const fx = 200 + d * (184 + 14 * (i % 3) + Math.sin(u * 7 + i) * 10), fy = 330 - u * 330, sc = Math.min(1, u * 5) * 0.95;
  const fade = Math.min(1, u * 6) * Math.min(1, (1 - u) * 4) * (happy ? 0 : 1), few = i < 2 ? 1 : (i < 4 ? 0.75 : 0.4);
  fly['q' + i] = 'translate(' + n(fx) + ' ' + n(fy) + ') scale(' + sc.toFixed(2) + ') rotate(' + n(d * 12 * Math.sin(u * 9)) + ')';
  const show = (v) => n(fade * Math.max(0, Math.min(1, (v - 1 + few) * 3 + 0.2)) * (v > 0.02 ? 1 : 0));
  fly['em' + i] = show(m.emote); fly['ch' + i] = show(m.chat);
  }
  const says = {}, msgs = (this.props.messages && this.props.messages.length) ? this.props.messages : [{ name: 'sam_plays', text: 'clip that!' }, { name: 'novaa', text: 'CLIP IT' }, { name: 'jojo', text: 'omg clip' }, { name: 'kitkat', text: 'clip clip' }];
  const words = this.props.words ?? ['clip that', 'clip it', 'clip'];
  if (this.lastMsgs !== this.props.messages || (trig === 'voice') !== this.wasVoice) { this.lastMsgs = this.props.messages; this.wasVoice = trig === 'voice'; this.msgT = t; }
  const count = Math.max(1, Math.min(4, Math.round(1 + (h - 0.5) * 6)));
  const age = t - this.msgT, beatLen = 0.9, born = Math.floor(age / beatLen);
  const wide = (z, fs) => [...z].reduce((q, c) => q + (/[A-Z@#%&WM]/.test(c) ? 0.7 : /[ilj.,'!|:;]/.test(c) ? 0.3 : c === ' ' ? 0.26 : c.codePointAt(0) > 255 ? 1.1 : 0.58), 0) * fs;
  for (let k = 0; k < 4; k++) {
  let idx = k, life = 9, left = 9;
  if (!this.calmMotion) {
  idx = born - ((born - k) % count + count) % count;
  life = age - idx * beatLen;
  left = count * beatLen - life;
  }
  const msg = k < count && idx >= 0 ? msgs[idx % msgs.length] : null;
  const maxW = k === 0 || k === 3 ? 240 : 196, text = msg ? String(msg.text) : '';
  let fs = 25;
  for (const word of text.split(/\s+/)) fs = Math.min(fs, 25 * (maxW - 36) / Math.max(1, wide(word, 25)));
  const rows = [];
  for (const word of text.split(/\s+/)) {
  const last = rows.length - 1;
  if (last >= 0 && wide(rows[last] + ' ' + word, fs) <= maxW - 36) rows[last] += ' ' + word; else rows.push(word);
  }
  if (rows.length > 3) { rows.length = 3; rows[2] += '…'; }
  const W = Math.max(74, wide(msg ? msg.name || '' : '', 16) + 36, ...rows.map((q) => wide(q, fs) * 1.04 + 40)), H = 44 + Math.max(1, rows.length) * (fs + 4);
  const onRight = k === 0 || k === 2, X0 = [316, 24, 368, 82][k], Y0 = [-22, 138, 128, -14][k];
  const pop = this.calmMotion ? 1 : life < 0.16 ? life / 0.16 * 1.12 : life < 0.26 ? 1.12 - (life - 0.16) * 1.2 : 1;
  says['b' + k + 't'] = 'translate(' + n(200 + (X0 - 200) * (this.props.spread ?? 1)) + ' ' + n(Y0) + ') scale(' + Math.max(0.01, pop * (this.props.bubbleScale ?? 1)).toFixed(2) + ') translate(' + (onRight ? 0 : n(-W)) + ' 0)';
  says['b' + k + 'o'] = msg && !happy ? n(Math.min(1, m.voice * 4) * Math.max(0, Math.min(1, left * 5))) : 0;
  const tx = onRight ? W - 30 : 30;
  says['b' + k + 'd'] = 'M14 0 H' + n(W - 14) + ' Q' + n(W) + ' 0 ' + n(W) + ' 14 V' + n(H - 14) + ' Q' + n(W) + ' ' + n(H) + ' ' + n(W - 14) + ' ' + n(H) + (onRight ? ' H' + n(tx + 4) + ' L' + n(tx + 14) + ' ' + n(H + 18) + ' L' + n(tx - 22) + ' ' + n(H) : ' H52 L16 ' + n(H + 18) + ' L26 ' + n(H)) + ' H14 Q0 ' + n(H) + ' 0 ' + n(H - 14) + ' V14 Q0 0 14 0Z';
  says['b' + k + 's'] = n(fs); says['b' + k + 'n'] = msg ? msg.name || '' : '';
  for (let l = 0; l < 3; l++) {
  const row2 = rows[l] || '', low = row2.toLowerCase();
  const hit = words.map((q) => [low.indexOf(q.toLowerCase()), q.length]).find((q) => q[0] >= 0) || [row2.length, 0];
  says['b' + k + 'y' + l] = n(30 + (l + 1) * (fs + 4) - 4);
  says['b' + k + 'p' + l] = row2.slice(0, hit[0]); says['b' + k + 'm' + l] = row2.slice(hit[0], hit[0] + hit[1]); says['b' + k + 'e' + l] = row2.slice(hit[0] + hit[1]);
  }
  }
  let blast = '';
  for (let i = 0; i < 3; i++) { const q = 46 + ((t * 1.7 + i / 3) % 1) * 105, o = 0.6; blast += 'M' + n(-92 + q * Math.cos(o)) + ' ' + n(176 - q * Math.sin(o)) + ' A' + n(q) + ' ' + n(q) + ' 0 0 1 ' + n(-92 + q * Math.cos(o)) + ' ' + n(176 + q * Math.sin(o)) + ' '; }
  const showing = happy ? 'plus' : h > 0.38 && trig === 'voice' ? 'rec' : h > 0.38 && trig === 'emotes' ? 'heart' : h > 0.38 && trig === 'loud' ? 'bars' : 'line';
  let dial = 'M0 0';
  if (showing === 'line') { dial = ''; for (let i = 0; i <= 10; i++) dial += (i ? ' L' : 'M') + (152 + i * 9.6).toFixed(1) + ' ' + n(337 + (i % 2 ? 1 : -1) * glide(i + 0.3, t * 9) * Math.max(0.5, h - 0.1) * Math.max(0, h - 0.08) * 30); }
  if (showing === 'bars') { dial = ''; for (let i = 0; i < 7; i++) { const v = 3 + glide(i * 3 + 0.6, t * 9) * 17 * h; dial += 'M' + (167 + i * 11) + ' ' + n(337 - v) + ' V' + n(337 + v) + ' '; } }
  const hs = 1 + Math.sin(t * 9) * 0.12, HX = (v) => n(200 + v * hs), HY = (v) => n(337 + v * hs);
  const heart = showing === 'heart' ? 'M' + HX(0) + ' ' + HY(18) + ' C' + HX(-31) + ' ' + HY(-2) + ' ' + HX(-18) + ' ' + HY(-25) + ' ' + HX(0) + ' ' + HY(-10) + ' C' + HX(18) + ' ' + HY(-25) + ' ' + HX(31) + ' ' + HY(-2) + ' ' + HX(0) + ' ' + HY(18) + 'Z' : 'M0 0';
  const skin = blend(base, '#FF2F25', alarm * 0.75);
  this.uid = this.uid || 'sz' + Math.random().toString(36).slice(2, 9);
  const glow = blend('#7CF5D2', '#FFF27A', alarm);
  const tl = [m.c[4] + lag + wl[0], m.c[5] + wl[1]], tr = [400 - m.c[4] + lag + wr[0], m.c[5] + wr[1]];
  return {
  ...fly, ...says, ...limb, uid: this.uid, blast, tip, dial, heart, gFill, gLine, gInk, glow,
  body: skin, hi: blend(skin, '#FFE3A8', 0.36), lo: blend(skin, '#A0140C', 0.36), deep: blend(skin, '#8C0F0A', 0.5),
  aura: face ? gInk : glow, dialInk: glow, recOn: showing === 'rec' ? 1 : 0, plusOn: n(hp),
  blastOn: n((1 - hp) * m.blast * 0.8), gOn: face ? 1 : 0, pillOn: face ? 0 : n(1 - hp), eyesShut: n(hp), bang: happy ? 0 : n(alarm),
  pLx: n(164 + px - pw / 2), pRx: n(236 + px - pw / 2), pY: n(py - ph / 2), pW: n(pw), pH: n(ph), pR: n(Math.min(pw, ph) / 2),
  tipL: blend(tip, '#FFFFFF', alarm * (side ? 0.9 : 0)), tipRc: blend(tip, '#FFFFFF', alarm * (side ? 0 : 0.9)), tipR: n(m.tr * 0.95),
  tipLx: n(tl[0]), tipLy: n(tl[1]), tipRx: n(tr[0]), tipRy: n(tr[1]), shLx: n(tl[0] - 4), shLy: n(tl[1] - 5), shRx: n(tr[0] - 4), shRy: n(tr[1] - 5),
  stems: stem(-1) + ' ' + stem(1), shadow: n((m.sh - cheer) * 1.15),
  pose: 'translate(' + n(x) + ' ' + n(y) + ') rotate(' + n(r) + ' 200 300) translate(200 300) scale(' + (1 + beat * m.pulse).toFixed(3) + ' ' + (1 - beat * m.pulse).toFixed(3) + ') translate(-200 -300)',
  tummy: 'translate(' + n(200 + bx) + ' ' + n(406 + by) + ') rotate(' + n(r * 0.35) + ') scale(' + sx.toFixed(3) + ' ' + sy.toFixed(3) + ') translate(-200 -406)',
  waves: wave(-1) + ' ' + wave(1), ring: n((1 - hp) * alarm * (0.2 + 0.8 * burst)),
  zzz: z(292, 22 + fl, 20) + ' ' + z(330, -20 - fl, 28), sleep: happy ? 0 : n(Math.max(0, 1 - h / 0.12))
  };
  }
}

window.Seizmo = Seizmo;
})();
