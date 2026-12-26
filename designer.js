'use strict';

// Icing outlines in the square catalogue image coordinates.
// The centre point marks the position of the optional inscription plaque.
const layouts = {
  birthday: ['M88 199 Q77 139 157 152 L184 159 227 145 272 151 363 153 Q451 151 427 226 L428 307 Q467 355 409 371 Q258 411 92 369 Q45 358 85 310 Z', 254,296],
  wedding: ['M191 55 Q211 47 317 76 L320 144 353 167 353 250 392 271 391 378 Q260 425 118 382 L119 268 154 252 155 165 191 150Z',254,330],
  anniversary: ['M35 246 Q10 83 132 48 Q185 32 236 69 Q344 -35 432 36 Q500 79 476 223 Q460 349 249 466 Q53 404 35 246Z',254,205],
  baby: ['M81 230 Q101 189 157 189 L197 210 274 209 312 184 Q412 185 428 235 L424 389 Q414 453 237 443 Q68 446 79 389Z',252,347],
  chocolate: ['M71 212 Q112 135 174 169 L236 229 305 181 384 168 435 225 433 398 Q256 489 73 408Z',252,334],
  butterfly: ['M75 176 Q84 117 189 111 L302 121 Q403 97 430 175 L416 385 Q241 458 93 391Z',254,278],
  cherry: ['M37 159 Q71 99 170 94 L225 99 290 107 428 110 473 162 472 327 Q442 396 249 393 Q30 387 30 317Z',253,264]
};
const colours = {
  Original: '', Ivory:'#fff2cb', Blush:'#ff95ae', Lilac:'#c6a0f7', Blue:'#89cbfa', Mint:'#89d9b4', Berry:'#c53056'
};
const motifs = {
  'Gold stars': '<path fill="#e0a733" stroke="#fff1b0" stroke-width="1.5" d="M0-20 6-6 21-5 10 5 13 20 0 12-13 20-10 5-21-5-6-6Z"/>',
  'Pink hearts': '<path fill="#d9426b" stroke="#ffb3bb" stroke-width="1.5" d="M0 17C-39-9-11-25 0-11 11-25 39-9 0 17Z"/>',
  'Daisies': Array.from({length:7},(_,i) => '<ellipse rx="6" ry="12" cy="-10" fill="#fff9ee" stroke="#f6e3ce" transform="rotate(' + i*360/7 + ')"/>').join('') + '<circle r="7" fill="#ebb648"/>'
};

function designerView(p) {
  const [shape, x, y] = layouts[p.id];
  return `<div class="studio">
    <div class="mockup" style="--x:${x/5.08}%;--y:${y/5.08}%">
      <img src="assets/${p.id}.jpg" class="img-${p.id}" alt="${p.description}">
      <svg class="icing" viewBox="0 0 508 508" aria-hidden="true"><path d="${shape}"/></svg>
      <svg class="tint" viewBox="0 0 508 508" aria-hidden="true"><path d="${shape}"/></svg>
      <svg class="extras" viewBox="0 0 508 508" aria-hidden="true"></svg>
      <div class="plaque"></div>
    </div>
    <div class="studio-title"><strong>${p.design}</strong><button type="button" class="reset">Reset preview</button></div>
    <fieldset><legend>Icing colour · <span class="colour-name" aria-live="polite"></span></legend>
      <div class="palette">${Object.entries(colours).map(([name,hex]) => `<input type="radio" title="${name}" aria-label="${name}" name="Icing colour" value="${hex ? name : ''}" style="--swatch:${hex || 'transparent'}" ${hex ? '' : 'checked'}>`).join('')}</div>
    </fieldset>
    <label>Extra decoration<select name="Decoration"><option value="">Keep as shown</option>${Object.keys(motifs).map(k => '<option>' + k + '</option>').join('')}</select></label>
    <label>Message on cake<input name="Cake message" maxlength="54" placeholder="Your words, if you’d like"></label>
    <p class="note">This preview is a guide. We’ll confirm colours, character requests and other changes with you in chat.</p>
  </div>`;
}

function setupDesigner(form) {
  const colour = form.elements.namedItem('Icing colour');
  const decor = form.elements.namedItem('Decoration');
  const inscription = form.elements.namedItem('Cake message');
  const plaque = form.querySelector('.plaque');
  const picture = form.querySelector('.mockup');
  const refresh = () => {
    form.querySelector('.colour-name').textContent = colour.value || 'Original';
    picture.style.setProperty('--tone', colours[colour.value] || 'transparent');
    const text = inscription.value.trim();
    plaque.textContent = text;
    plaque.style.fontSize = (text.length > 26 ? 4 : text.length > 14 ? 4.8 : 6) + 'cqw';
    const positions = [[113,296,.84,-22],[142,335,.58,15],[396,273,.74,18],[368,322,.62,-8],[385,370,.8,12],[126,247,.54,10]];
    form.querySelector('.extras').innerHTML = !decor.value ? '' : positions.map(([x,y,s,a]) =>
      `<g transform="translate(${x} ${y}) scale(${s}) rotate(${a})">${motifs[decor.value]}</g>`).join('');
  };
  form.querySelector('.reset').onclick = () => {
    colour[0].checked = true;
    decor.value = '';
    inscription.value = '';
    refresh();
  };
  form.querySelector('.studio').oninput = refresh;
  refresh();
}
