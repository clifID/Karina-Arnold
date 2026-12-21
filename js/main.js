const introPage = document.getElementById('introPage');
const partAPage = document.getElementById('partAPage');
const partBPage = document.getElementById('partBPage');
const partCPage = document.getElementById('partCPage');
const partDPage = document.getElementById('partDPage');
const pages = [introPage, partAPage, partBPage, partCPage, partDPage];

function replayPageAnimations(page) {
  page.classList.remove('entered');
  void page.offsetWidth;
  page.classList.add('entered');
}

function showPage(page) {
  pages.forEach(section => { section.hidden = section !== page; });
  window.scrollTo({ top: 0, behavior: 'auto' });
  replayPageAnimations(page);
  if (page === partCPage) updateCountdown();
}


document.getElementById('openInvitation').addEventListener('click', () => {
    const backgroundMusic = document.getElementById('backgroundMusic');

    backgroundMusic.volume = 0.35;

    backgroundMusic.play().catch(error => {
        console.log('No se pudo iniciar la música:', error);
    });

    showPage(partAPage);
});

document.getElementById('previousPage').addEventListener('click', () => showPage(introPage));
document.getElementById('nextPage').addEventListener('click', () => showPage(partBPage));
document.getElementById('previousFromB').addEventListener('click', () => showPage(partAPage));
document.getElementById('nextFromB').addEventListener('click', () => showPage(partCPage));
document.getElementById('previousFromC').addEventListener('click', () => showPage(partBPage));
document.getElementById('nextFromC').addEventListener('click', () => showPage(introPage));
    // document.getElementById('previousFromD').addEventListener('click', () => showPage(partCPage));
    // document.getElementById('nextFromD').addEventListener('click', () => showPage(introPage));

// Formulario RSVP: el endpoint se completa después de desplegar Apps Script.
// No mostrar confirmación de envío si todavía no se configuró.
const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbymy26_KBpCMgk9-zbCklB4-7lW6lAcHJJc-zTWL0H0Zhv7DYRT5HpdkgqcF5KGnJJPXg/exec';
const rsvpForm = document.getElementById('rsvpForm');
const guestCountInput = document.getElementById('guestCount');
const guestCountDisplay = document.getElementById('guestCountDisplay');
const formNote = document.getElementById('formNote');
const sendRsvp = document.getElementById('sendRsvp');
const rsvpModal = document.getElementById('rsvpModal');

function changeGuestCount(delta) {
  const next = Math.max(0, Math.min(10, Number(guestCountInput.value || 0) + delta));
  guestCountInput.value = String(next);
  guestCountDisplay.textContent = String(next);
}
document.getElementById('guestMinus').addEventListener('click', () => changeGuestCount(-1));
document.getElementById('guestPlus').addEventListener('click', () => changeGuestCount(1));

let rsvpModalTimer = null;

function closeRsvpModal() {
  rsvpModal.hidden = true;
  if (rsvpModalTimer !== null) {
    window.clearTimeout(rsvpModalTimer);
    rsvpModalTimer = null;
  }
}
document.getElementById('closeRsvpModal').addEventListener('click', closeRsvpModal);
rsvpModal.addEventListener('click', event => {
  if (event.target === rsvpModal) closeRsvpModal();
});

rsvpForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (!rsvpForm.reportValidity()) return;

  if (!GOOGLE_APPS_SCRIPT_URL) {
    formNote.textContent = 'El formulario está diseñado. Falta configurar la URL web de Google Apps Script para recibir respuestas.';
    formNote.style.color = '#9a4b16';
    return;
  }

  const data = new URLSearchParams();
  data.set('nombre', rsvpForm.elements.nombre.value.trim());
  data.set('asistencia', rsvpForm.elements.asistencia.value);
  data.set('prediccion', rsvpForm.elements.prediccion.value);
  data.set('acompanantes', guestCountInput.value);
  data.set('fecha_envio', new Date().toISOString());

  sendRsvp.disabled = true;
  sendRsvp.textContent = 'ENVIANDO…';
  formNote.textContent = 'Enviando tu respuesta…';
  try {
    // Apps Script recibe una petición simple URL-encoded; no requiere preflight CORS.
    await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: data
    });
    rsvpForm.reset();
    guestCountInput.value = '1';
    guestCountDisplay.textContent = '1';
    formNote.textContent = '';
    rsvpModal.hidden = false;
    if (rsvpModalTimer !== null) window.clearTimeout(rsvpModalTimer);
    rsvpModalTimer = window.setTimeout(closeRsvpModal, 4000);
  } catch (error) {
    formNote.textContent = 'No se pudo enviar. Revisa tu conexión e inténtalo nuevamente.';
    formNote.style.color = '#9a2f20';
  } finally {
    sendRsvp.disabled = false;
    sendRsvp.textContent = 'ENVIAR';
  }
});

// Evento: domingo 27 de diciembre de 2026, 2:00 p. m. (hora de Lima, UTC-5).
const eventDate = new Date('2026-12-26T13:00:00-06:00').getTime();
const countdownParts = {
  days: document.getElementById('countDays'),
  hours: document.getElementById('countHours'),
  minutes: document.getElementById('countMinutes'),
  seconds: document.getElementById('countSeconds')
};

function updateCountdown() {
  const remaining = eventDate - Date.now();
  if (remaining <= 0) {
    document.getElementById('countdown').innerHTML =
      '<div class="countdown-arrived">¡Llegó el gran día!</div>';
    return;
  }
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  countdownParts.days.textContent = String(days).padStart(2, '0');
  countdownParts.hours.textContent = String(hours).padStart(2, '0');
  countdownParts.minutes.textContent = String(minutes).padStart(2, '0');
  countdownParts.seconds.textContent = String(seconds).padStart(2, '0');
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

replayPageAnimations(introPage);
