(function () {
  'use strict';

  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const bookingModal = document.getElementById('bookingModal');
  const modalBackdrop = bookingModal?.querySelector('.modal-backdrop');
  const modalClose = bookingModal?.querySelector('.modal-close');
  const bookingForm = document.getElementById('bookingForm');
  const bookingItemName = document.getElementById('bookingItemName');
  const bookingItemPrice = document.getElementById('bookingItemPrice');
  const bookingType = document.getElementById('bookingType');
  const itemNameInput = document.getElementById('itemName');
  const itemPriceInput = document.getElementById('itemPrice');
  const bookingToast = document.getElementById('bookingToast');
  const contactForm = document.getElementById('contactForm');
  const heroSection = document.getElementById('home');
  const heroVideo = document.getElementById('heroVideo');

  // Video plays only when home (hero) section is in view
  if (heroSection && heroVideo) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            heroVideo.play().catch(function () {});
          } else {
            heroVideo.pause();
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px' }
    );
    observer.observe(heroSection);
    if (heroSection.getBoundingClientRect().top < window.innerHeight) {
      heroVideo.play().catch(function () {});
    }
  }

  // Mobile nav
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

  // Open booking modal
  document.querySelectorAll('.book-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const type = this.getAttribute('data-type');
      const card = this.closest('.tour-card, .room-card, .adventure-card, .trek-card');
      let name = '';
      let price = '';

      if (card) {
        if (type === 'tour') {
          name = card.getAttribute('data-name') || card.querySelector('h3')?.textContent || 'Tour';
          price = card.querySelector('.tour-price')?.textContent?.trim() || '';
        } else if (type === 'room') {
          name = card.getAttribute('data-name') || card.querySelector('h3')?.textContent || 'Room';
          price = card.querySelector('.room-price')?.textContent?.trim() || '';
        } else if (type === 'adventure') {
          name = this.getAttribute('data-name') || card.querySelector('h3')?.textContent || 'Adventure';
          price = card.querySelector('.adventure-price, p')?.textContent?.trim() || (this.getAttribute('data-price') ? '₹' + this.getAttribute('data-price') : '');
        } else if (type === 'trekking') {
          name = card.getAttribute('data-name') || card.querySelector('h3')?.textContent || 'Trek';
          price = card.querySelector('.trek-price')?.textContent?.trim() || '';
        }
      }

      if (bookingModal && bookingItemName && bookingItemPrice && bookingType && itemNameInput && itemPriceInput) {
        bookingType.value = type;
        itemNameInput.value = name;
        itemPriceInput.value = price;
        bookingItemName.textContent = name;
        bookingItemPrice.textContent = price;
        bookingModal.classList.add('open');
        bookingModal.setAttribute('aria-hidden', 'false');
      }
    });
  });

  // Close modal
  function closeModal() {
    if (bookingModal) {
      bookingModal.classList.remove('open');
      bookingModal.setAttribute('aria-hidden', 'true');
    }
  }

  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  if (modalClose) modalClose.addEventListener('click', closeModal);

  const BOOKINGS_STORAGE_KEY = 'travelAgencyBookings';
  const CONTACTS_STORAGE_KEY = 'travelAgencyContacts';

  function saveBooking(data) {
    var list = [];
    try {
      var stored = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (stored) list = JSON.parse(stored);
    } catch (e) {}
    data.submittedAt = new Date().toISOString();
    list.unshift(data);
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(list));
  }

  // Booking form submit
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const formData = new FormData(this);
      const data = {
        type: formData.get('bookingType'),
        itemName: formData.get('itemName'),
        itemPrice: formData.get('itemPrice'),
        customerName: formData.get('customerName'),
        customerEmail: formData.get('customerEmail'),
        customerPhone: formData.get('customerPhone'),
        checkIn: formData.get('checkIn'),
        checkOut: formData.get('checkOut'),
        guests: formData.get('guests'),
        notes: formData.get('notes') || ''
      };
      saveBooking(data);
      closeModal();
      bookingForm.reset();
      showToast();
    });
  }

  function showToast() {
    if (!bookingToast) return;
    bookingToast.classList.add('show');
    bookingToast.setAttribute('aria-hidden', 'false');
    setTimeout(function () {
      bookingToast.classList.remove('show');
      bookingToast.setAttribute('aria-hidden', 'true');
    }, 4000);
  }

  function saveContact(data) {
    var list = [];
    try {
      var stored = localStorage.getItem(CONTACTS_STORAGE_KEY);
      if (stored) list = JSON.parse(stored);
    } catch (e) {}
    data.submittedAt = new Date().toISOString();
    list.unshift(data);
    localStorage.setItem(CONTACTS_STORAGE_KEY, JSON.stringify(list));
  }

  // Contact form
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const formData = new FormData(this);
      const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        message: formData.get('message')
      };
      saveContact(data);
      contactForm.reset();
      showToast();
    });
  }
})();
