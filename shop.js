'use strict';

const phone = '2349134685940';
const handle = 'bakerschoiceessential';
const networks = [
  ['whatsapp', 'WhatsApp', 'https://wa.me/' + phone],
  ['instagram', 'Instagram', 'https://ig.me/m/' + handle],
  ['telegram', 'Telegram', 'https://t.me/' + handle],
  ['tiktok', 'TikTok', 'https://www.tiktok.com/@' + handle]
];

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const icons = {
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="M5 5l14 14M19 5 5 19"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  arrow: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
  diagonal: '<path d="M5 19 19 5M6 5h13v13"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.6"/><path d="m16 16 5.8 5.8"/>',
  bag: '<path d="M4.5 7h15l1 13a1.7 1.7 0 0 1-1.7 1.7H5.2A1.7 1.7 0 0 1 3.5 20zM8.5 9.5V5.8a3.5 3.5 0 0 1 7 0v3.7"/>',
  chat: '<path d="M5.4 18.3a9 9 0 1 1 3.5 2.1l-5.7 1.3z"/><path d="M8 12h.1m3.8 0h.1m3.8 0h.1" stroke-width="2.4"/>',
  whisk: '<g stroke-width="1.4"><path d="M8 14c0-4 3-11 8-12 4-1 7 3 6 6-1 5-8 8-12 8zM9 15C24 6 22-1 16 5c-3 3-5 6-7 10Z"/><path d="m8 14-6 6a1.45 1.45 0 0 0 2 2l6-6"/></g>',
  whatsapp: '<path stroke-width="1.8" d="M4 17.1a9.35 9.35 0 1 1 3.3 3.2l-5.1 1.4z"/><path fill="currentColor" stroke="none" d="M8 6.7c-.5.2-1.6 1.5-1.4 3.1.3 2.2 2.9 5.9 6.9 7.3 1.8.6 3.9-.1 4.2-1.9.1-.7.1-.8-.3-1l-2.5-1.3c-.4-.1-.6-.1-.8.2l-1 1.2c-.3.3-.6.2-.9.1-1.3-.7-2.4-1.7-3-2.9-.3-.4-.1-.6.1-.8l.7-.9c.2-.3.1-.5 0-.8L9 6.9c-.2-.5-.6-.4-1-.2Z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5" stroke-width="2"/><circle cx="12" cy="12" r="4.3" stroke-width="2"/><circle cx="17.6" cy="6.6" r="1.2" fill="currentColor" stroke="none"/>',
  telegram: '<path fill="currentColor" stroke="none" d="M2 10.7 20.3 3c1.5-.6 2.2.1 1.9 1.8l-3 14.8c-.2 1.1-.9 1.6-2 1L10 15.4c-.8-.6-.6-1 .1-1.6L18 6.5c.3-.3 0-.6-.4-.3l-10 6.4c-.6.4-1.2.4-2 .2L2 11.7c-.6-.2-.6-.7 0-1Z"/>',
  tiktok: '<path fill="currentColor" stroke="none" d="M13 2h3.4c.2 3.2 2 5 5 5.3v3.5a9.8 9.8 0 0 1-5.1-1.6V16A6.8 6.8 0 1 1 9 9.1l1.5.1v3.6A3.3 3.3 0 1 0 13 16z"/>'
};
function icon(key) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + icons[key] + '</svg>';
}
$$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
const greeting = 'Hello Baker’s Choice Essential! I’d like to make an enquiry.';
const socialLink = (url, message) => url + '?text=' + encodeURIComponent(message);
$('#whatsapp').href = socialLink(networks[0][2], greeting);

const cakes = [
  ['birthday', 'Birthday', 'Pink Cherry', 'Pink piped buttercream, cherries and striped candles.'],
  ['wedding', 'Wedding', 'Rose Cascade', 'Three ivory tiers finished with a cascade of peach and cream roses.'],
  ['anniversary', 'Anniversary', 'Velvet Heart', 'A heart-shaped cake with deep red piping and delicate pearls.'],
  ['baby', 'Baby Shower', 'Teddy & Balloons', 'A little bear, pastel balloons and powder blue bows.'],
  ['chocolate', 'Celebration', 'Chocolate Berry', 'Chocolate drip, berries and dark chocolate shards.'],
  ['butterfly', 'Kids’', 'Butterfly Garden', 'Lilac buttercream flowers and pastel butterfly decorations.'],
  ['cherry', 'Custom', 'Your own design', 'Start with our signature cherry cake or describe a completely new theme.']
].map(([id, occasion, design, description]) => ({id, occasion, name: occasion + ' Cakes', design, description, group: 'Cakes'}));

const supplies = [
  ['callets', 'Dark Chocolate Callets', 'Chocolate drops for ganache, melting and baking.'],
  ['sprinkles', 'Pearl Sprinkle Mix', 'Pink, ivory and gold sprinkles for cakes and cupcakes.'],
  ['vanilla', 'Vanilla Extract', 'A fragrant addition to sponges, biscuits and buttercream.'],
  ['mixer', 'Stand Mixer', 'A countertop mixer with a stainless steel bowl for doughs, batters and frosting.'],
  ['tins', 'Round Cake Tins', 'Round tins for single layers and tiered cakes.'],
  ['piping', 'Piping Bag & Nozzles', 'A decorating bag and assorted piping tips for borders and flowers.']
].map(([id, name, description], i) => ({id, name, description, group: i < 3 ? 'Ingredients' : 'Equipment'}));

const products = [...cakes, ...supplies];
const product = id => products.find(p => p.id === id);
const photo = p => '<img class="img-' + p.id + '" src="assets/' + p.id + '.jpg" loading="lazy" alt="">';
function card(p) {
  return `<button class="card" data-product="${p.id}">
    <span class="picture">${photo(p)}</span>
    <span class="caption">${p.name} ${icon('diagonal')}</span>
  </button>`;
}
function showCakes(all) {
  $('#cake-list').innerHTML = cakes.slice(0, all ? cakes.length : 4).map(card).join('');
  $('.more').setAttribute('aria-expanded', String(all));
  $('.more').innerHTML = (all ? 'Show fewer' : 'View all cakes') + icon(all ? 'down' : 'arrow');
}
function filter(group) {
  $$('[data-filter]').forEach(btn => btn.setAttribute('aria-pressed', String(group === btn.dataset.filter)));
  $('.supply-list').innerHTML = supplies.filter(p => group === 'All' || p.group === group).map(card).join('');
}
showCakes(false);
filter('All');

const dialog = $('dialog');
const panel = $('#panel');
function openPanel(title, content, style = '') {
  dialog.className = style;
  $('#panel-title').textContent = title;
  panel.innerHTML = content;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  (panel.querySelector('[type=search]') || $('[data-close]')).focus({preventScroll:true});
}
dialog.addEventListener('click', e => {
  if (e.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
});
function search() {
  openPanel('Find a design or supply', '<input type="search" placeholder="Search cakes, ingredients, equipment…" aria-label="Search"><div class="results" aria-live="polite"></div>');
  const field = panel.querySelector('input');
  const update = () => {
    const terms = field.value.toLowerCase().trim().split(/\s+/);
    const found = products.filter(p => {
      const words = Object.values(p).join(' ').toLowerCase() + (p.id === 'cherry' ? ' cartoon characters themed age gender' : '');
      return terms.every(term => words.includes(term));
    });
    $('.results').innerHTML = found.map(p => `<button data-product="${p.id}" class="result">${photo(p)}<span>${p.name}<small>${p.design || p.group}</small></span>${icon('arrow')}</button>`).join('') || '<p>No matches yet. Try “birthday” or “mixer”, or ask us about a special request.</p><button data-chat class="btn">Chat with us</button>';
  };
  field.oninput = update;
  update();
}

let bag = [];
let rememberBag = false;
const savedBagKey = 'bce-saved-bag';
try { rememberBag = localStorage.getItem(savedBagKey) !== null; } catch { /* Storage is optional. */ }
try {
  const saved = JSON.parse(rememberBag ? localStorage.getItem(savedBagKey) : sessionStorage.getItem('bce-bag'));
  if (Array.isArray(saved)) bag = saved.filter(item => item && product(item.id) && Number.isInteger(item.qty) && item.qty > 0 && item.qty <= 99 && item.details && typeof item.details === 'object');
} catch { /* Private browsing may disable storage. */ }
function updateBag() {
  $('#count').textContent = bag.reduce((sum, item) => sum + item.qty, 0);
  try { sessionStorage.setItem('bce-bag', JSON.stringify(bag)); } catch { /* Keep the bag available in memory. */ }
  if (rememberBag) {
    try {
      if (bag.length) localStorage.setItem(savedBagKey, JSON.stringify(bag));
      else { localStorage.removeItem(savedBagKey); rememberBag = false; }
    } catch { rememberBag = false; }
  }
}
updateBag();

function choose(name, options) {
  return `<label>${name}<select name="${name}"><option value="">No preference</option>${options.map(option => '<option>' + option + '</option>').join('')}</select></label>`;
}
function customise(p, index) {
  const existing = bag[index];
  const isCake = p.group === 'Cakes';
  const today = new Date();
  const date = new Date(today - today.getTimezoneOffset() * 60000).toISOString().slice(0,10);
  openPanel(isCake ? 'Customise your cake' : p.name, `
    <form class="detail">
      ${isCake ? designerView(p) : '<div class="preview">' + photo(p) + '<p>' + p.description + '</p></div>'}
      <div class="fields">
        <p class="note">${isCake ? 'Personal details are optional. Share only what you’d like us to use for the design.' : 'Tell us the size or pack you need. We’ll confirm the price in chat.'}</p>
        ${isCake ? `
          ${choose('Occasion', ['Birthday','Wedding','Anniversary','Baby Shower','Graduation','Remembrance','Other'])}
          ${choose('Flavour', ['Vanilla','Chocolate','Red velvet','Lemon','Mixed layers','Other'])}
          <label>Age<input name="Age" placeholder="e.g. 5 years" maxlength="22"></label>
          ${choose('Gender', ['Female','Male','Non-binary','Other'])}
          <label class="wide">Cartoon character(s)<input name="Cartoon characters" placeholder="Favourite characters or theme" maxlength="90"></label>
          <label>Date needed<input type="date" min="${date}" name="Date"></label>` : ''}
        <label>Quantity<input name="quantity" type="number" min="1" max="99" required value="1"></label>
        <label class="wide">${isCake ? 'What else would you like to change?' : 'Item details'}<textarea name="Notes" rows="3" maxlength="300" placeholder="${isCake ? 'Size, tiers, colours, decorations to add or leave out…' : 'Size, weight, capacity or other preferences'}"></textarea></label>
        <button class="btn wide">${icon('bag')}${existing ? 'Update bag' : 'Add to bag'}</button>
      </div>
    </form>`, isCake ? 'custom-form' : '');
  const form = panel.querySelector('form');
  if (isCake) form.elements.Occasion.value = ({birthday:'Birthday',wedding:'Wedding',anniversary:'Anniversary',baby:'Baby Shower',butterfly:'Birthday'})[p.id] || '';
  if (existing) {
    form.elements.quantity.value = existing.qty;
    for (const [key, value] of Object.entries(existing.details)) {
      const input = form.elements.namedItem(key);
      if (input) input.value = value;
    }
  }
  if (isCake) setupDesigner(form);
  form.onsubmit = e => {
    e.preventDefault();
    const data = new FormData(form);
    const qty = Number(data.get('quantity'));
    data.delete('quantity');
    const details = Object.fromEntries([...data].map(([k,v]) => [k, v.trim()]).filter(([,v]) => v));
    bag[existing ? index : bag.length] = {id:p.id, qty, details};
    updateBag();
    review();
  };
}
const escapeText = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const itemTitle = p => p.design ? p.occasion + ' Cake — ' + p.design : p.name;
const itemInfo = item => Object.entries(item.details).map(([k,v]) => k + ': ' + v).join('\n');
function review() {
  if (!bag.length) {
    openPanel('Your bag', '<p>Your bag is empty. Choose a cake or find supplies for your next bake.</p><button class="btn" data-search>Explore the catalogue</button>');
    return;
  }
  openPanel('Your bag', bag.map((item, i) => {
    const p = product(item.id);
    return `<div class="order">${photo(p)}<div><strong>${item.qty} × ${itemTitle(p)}</strong><p>${escapeText(itemInfo(item))}</p>
      <button data-edit="${i}">Edit</button><button data-remove="${i}">Remove</button></div></div>`;
  }).join('') + `
    <label class="remember"><input type="checkbox" id="remember" ${rememberBag ? 'checked' : ''}>Keep my bag on this device</label>
    <p class="storage-note" role="status">This includes any personal details you added. Leave it off on a shared device.</p>
    <p class="note">Ask us to confirm the price and availability. Your order is only final once we agree on the details in chat.</p>
    <button class="btn wide" data-quote>Request a quote ${icon('arrow')}</button>
    <button class="continue" data-close>Continue shopping</button>`);
  $('#remember').onchange = e => {
    const save = e.target.checked;
    try {
      if (save) localStorage.setItem(savedBagKey, JSON.stringify(bag));
      else localStorage.removeItem(savedBagKey);
      rememberBag = save;
      $('.storage-note').textContent = save ? 'Saved here, including any personal details. Uncheck to remove the saved copy.' : 'Your bag is now only available in this session.';
    } catch {
      e.target.checked = rememberBag;
      $('.storage-note').textContent = 'Your browser couldn’t change the saved bag. Check your storage settings.';
    }
  };
}
function contactLinks(message = '', compact = false) {
  return networks.filter(([key]) => !message || key !== 'tiktok').map(([key, label, url]) => {
    const link = key === 'instagram' && compact ? 'https://www.instagram.com/' + handle + '/' :
      (key === 'whatsapp' || key === 'telegram' ? socialLink(url, message || greeting) : url);
    return `<a href="${link}" class="social ${key}" aria-label="${label}" target="_blank" rel="noopener noreferrer">${icon(key)}${compact ? '' : label + (key === 'tiktok' ? ' profile' : '') + icon('diagonal')}</a>`;
  }).join('');
}
$('#networks').innerHTML = contactLinks('', true);
function chat(quote = false) {
  const message = quote ? 'Hello Baker’s Choice Essential! Please confirm price and availability for my order.\n\n' +
    bag.map(item => item.qty + ' × ' + itemTitle(product(item.id)) + '\n' + itemInfo(item)).join('\n\n') : '';
  openPanel(quote ? 'Request a quote' : 'Chat with us', quote ?
    `<p class="chat-online">Review your message, then open a chat and press send. For Instagram, copy the message and paste it into the chat.</p>
    <textarea class="message" aria-label="Quote request" rows="6" readonly></textarea>
    <button class="copy" data-copy>Copy message</button><button class="copy" data-bag>Review bag</button>` :
    '<p>Welcome to Baker’s Choice Essential! We’re glad you’re here. Take your time exploring, and let us know how we can help.</p>');
  panel.insertAdjacentHTML('beforeend', '<p class="chat-offline" role="status">You’re offline. Reconnect to open a chat or call <a href="tel:+2349134685940">+234 913 468 5940</a>.</p>' + contactLinks(message));
  if (quote) {
    $('.message').value = message;
    $('[data-copy]').onclick = async e => {
      const button = e.currentTarget;
      try {
        await navigator.clipboard.writeText(message);
        button.textContent = 'Copied!';
      } catch {
        $('.message').select();
        button.textContent = document.execCommand('copy') ? 'Copied!' : 'Select Copy on your device';
      }
    };
  }
}
function closeNav() {
  $$('nav [aria-expanded], .menu').forEach(el => el.setAttribute('aria-expanded','false'));
}
const sections = ['#home','#cakes','#supplies','#about'];
const sectionLinks = [$('#navigation>a'), ...$$('.navgroup>button'), $('nav>a[href="#about"]')];
function highlightSection() {
  const active = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2 ? 3 :
    sections.reduce((index, selector, i) => $(selector).getBoundingClientRect().top < 140 ? i : index, 0);
  sectionLinks.forEach((link, i) => link.classList.toggle('active', i === active));
}
window.addEventListener('scroll', highlightSection, {passive:true});
highlightSection();
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });
document.addEventListener('click', e => {
  const link = e.target.closest('button, a');
  if (!link) return closeNav();
  if (link.matches('.menu, .navgroup > button')) {
    const show = link.getAttribute('aria-expanded') === 'false';
    if (link.matches('.menu')) closeNav();
    else $$('nav [aria-expanded]').forEach(el => el.setAttribute('aria-expanded','false'));
    link.setAttribute('aria-expanded', String(show));
    return;
  }
  closeNav();
  const d = link.dataset;
  if ('chat' in d) chat();
  if ('quote' in d) chat(true);
  if ('search' in d) search();
  if ('bag' in d) review();
  if ('close' in d) dialog.close();
  if ('all' in d) {
    showCakes(link !== $('.more') || link.getAttribute('aria-expanded') !== 'true');
    if (link !== $('.more')) $('#cakes').scrollIntoView();
  }
  if (d.filter || d.show) filter(d.filter || d.show);
  if (d.product) customise(product(d.product));
  if ('edit' in d) customise(product(bag[d.edit].id), Number(d.edit));
  if ('remove' in d) {
    bag.splice(Number(d.remove), 1);
    updateBag();
    review();
  }
});
