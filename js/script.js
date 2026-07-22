// ============================================
// GOTAP — product page interactions
// ============================================

const WHATSAPP_NUMBER = '21620851237';
const PRICE_LABELS = { '1': '79 DT', '2': '140 DT', '3': '180 DT' };

/* Thumbnail gallery */
const mainImg = document.querySelector('.gallery-main img');
document.querySelectorAll('.thumb').forEach(thumb => {
  thumb.addEventListener('click', () => {
    document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
    mainImg.src = thumb.src;
  });
});

/* Dynamic total price in the order button */
const qtySelect = document.getElementById('ordQty');
const totalPriceEl = document.getElementById('totalPrice');
function updateTotal(){ totalPriceEl.textContent = PRICE_LABELS[qtySelect.value]; }
qtySelect.addEventListener('change', updateTotal);
updateTotal();

/* Order form -> WhatsApp */
document.getElementById('orderForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('ordName').value.trim();
  const phone = document.getElementById('ordPhone').value.trim();
  const address = document.getElementById('ordAddress').value.trim();
  const qty = qtySelect.value;
  const total = PRICE_LABELS[qty];

  let msg = `Bonjour GoTap, je souhaite commander :\n`;
  msg += `Nom: ${name}\n`;
  msg += `Téléphone: ${phone}\n`;
  msg += `Adresse: ${address}\n`;
  msg += `Quantité: ${qty} plaque(s)\n`;
  msg += `Total: ${total} (livraison gratuite, paiement à la livraison)`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
});

/* Hero demo: tap -> ripple -> loading -> stars fill -> published */
const tapBtn = document.getElementById('tapBtn');
const ripple = document.getElementById('plaqueRipple');
const phoneStates = document.querySelectorAll('.phone-state');
const stars = document.querySelectorAll('#phoneStars span');
const reviewDone = document.querySelector('.review-done');

function setPhoneState(name){
  phoneStates.forEach(el => el.classList.toggle('active', el.dataset.state === name));
}

function playDemo(){
  ripple.classList.remove('animate');
  void ripple.offsetWidth;
  ripple.classList.add('animate');

  setPhoneState('loading');
  reviewDone.classList.remove('show');
  stars.forEach(s => s.classList.remove('lit'));

  setTimeout(() => {
    setPhoneState('review');
    stars.forEach((s, i) => setTimeout(() => s.classList.add('lit'), i * 140));
    setTimeout(() => reviewDone.classList.add('show'), stars.length * 140 + 200);
  }, 900);

  setTimeout(() => setPhoneState('idle'), 5200);
}

tapBtn.addEventListener('click', playDemo);
setTimeout(playDemo, 900);

/* Sticky header shadow */
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 20 ? '0 2px 20px rgba(26,22,37,.08)' : 'none';
}, { passive:true });
