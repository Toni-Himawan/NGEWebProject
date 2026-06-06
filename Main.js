/* ============================================
   MASTER JAVASCRIPT - NUSANTARA GAS ENERGY
   ============================================ */

// ===========================
// NAV TOGGLE (mobile)
// ===========================
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');
  
  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    
    // Close on link click
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

  // Mark active nav link based on current page
  var current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === current) {
      a.classList.add('active');
    }
  });
});

// ===========================
// SMOOTH SCROLL for anchor links
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    var target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===========================
// WHATSAPP HELPER
// ===========================
function openWhatsApp(phone, msg) {
  var url = 'https://wa.me/' + phone + (msg ? '?text=' + encodeURIComponent(msg) : '');
  window.open(url, '_blank');
}

// Shortcut function for WA inquiry
function sendPrompt(message) {
  var phone = '6281298765432'; // Rudi - BD Manager
  var url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
  window.open(url, '_blank');
}

// Open external link safely
function openLink(url) {
  window.open(url, '_blank');
}

// ===========================
// FILTER HELPER (Generic)
// ===========================
function initFilter(tagClass, cardClass, dataAttr) {
  var btns = document.querySelectorAll('.' + tagClass);
  var cards = document.querySelectorAll('.' + cardClass);
  
  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      btns.forEach(function (b) { b.classList.remove('on'); });
      this.classList.add('on');
      var val = this.dataset.filter;
      cards.forEach(function (c) {
        c.style.display = (val === 'all' || c.dataset[dataAttr] === val) ? '' : 'none';
      });
    });
  });
}

// ===========================
// FORM VALIDATION HELPERS
// ===========================
function validateEmail(email) {
  var re = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
  return re.test(email);
}

function validatePhone(phone) {
  var re = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
  return re.test(phone);
}