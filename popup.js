// Popup funkcie pre informovaný súhlas - upravené pre index.html
// Pop-up sa zobrazuje LEN po kliknutí na tlačidlá, NIE automaticky pri načítaní

document.addEventListener('DOMContentLoaded', function() {
  // Aktivácia tlačidla po zaškrtnutí checkboxu
  const consentCheckbox = document.getElementById('consentCheckbox');
  const acceptBtn = document.getElementById('acceptBtn');
  
  if (consentCheckbox && acceptBtn) {
      consentCheckbox.addEventListener('change', function() {
          acceptBtn.disabled = !this.checked;
      });
  }
  
  // Zabránenie zatvoreniu popup-u klikom mimo neho
  const overlay = document.getElementById('consentOverlay');
  if (overlay) {
      overlay.addEventListener('click', function(e) {
          if (e.target === this) {
              alert('Pre pokračovanie musíte súhlasiť s podmienkami.');
          }
      });
  }
  
  // DÔLEŽITÉ: Pop-up je štandardne skrytý
  // Zobrazuje sa len cez showBookingPopup() funkciu
});

// Funkcia na zobrazenie pop-up (volá sa z index.html)
function showBookingPopup(event) {
  event.preventDefault();
  const overlay = document.getElementById('consentOverlay');
  if (overlay) {
      overlay.style.display = 'flex';
      // Zakázanie scrollovania pozadia LEN keď sa popup zobrazí
      document.body.style.overflow = 'hidden';
  }
}

// Funkcia pre súhlas - presmeruje na Bookio
function acceptConsent() {
  const checkbox = document.getElementById('consentCheckbox');
  if (checkbox.checked) {
      // Skrytie popup-u
      const overlay = document.getElementById('consentOverlay');
      overlay.style.display = 'none';
      
      // Povolenie scrollovania
      document.body.style.overflow = 'auto';
      
      // Otvorenie Bookio v novom okne
      window.open('https://services.bookio.com/psych-harmony/widget?lang=sk', '_blank');
  }
}

// Funkcia pre nesúhlas
function declineConsent() {
  const overlay = document.getElementById('consentOverlay');
  overlay.style.display = 'none';
  
  // Povolenie scrollovania
  document.body.style.overflow = 'auto';
}