document.addEventListener('DOMContentLoaded', function() {
  // 1. NAVIGACIJA
  document.querySelectorAll('[data-page]').forEach(gumb => {
    gumb.addEventListener('click', function() {
      document.getElementById('stranica1').classList.add('hidden');
      document.querySelectorAll('.stranica').forEach(s => s.classList.remove('active'));
      const pageId = this.getAttribute('data-page');
      document.getElementById(pageId).classList.add('active');
    });
  });

  // Nazad gumbi
  document.querySelectorAll('[data-back="true"]').forEach(gumb => {
    gumb.addEventListener('click', function() {
      document.querySelectorAll('.stranica').forEach(s => s.classList.remove('active'));
      document.getElementById('stranica1').classList.remove('hidden');
    });
  });

  // 2. CHECKBOX - KLIK NA SLIKU/LABEL/CIJELI RED
  document.querySelectorAll('.checkbox-item').forEach(item => {
    const checkbox = item.querySelector('input[type="checkbox"]');
    const img = item.querySelector('.checkbox-img');
    
    // KLIK NA SLIKU
    img.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      checkbox.checked = !checkbox.checked;
      toggleCheckbox(img, checkbox.checked);
    });
    
    // KLIK NA CEIJELI RED ili SPAN
    item.addEventListener('click', function(e) {
      if (e.target !== img) {
        checkbox.checked = !checkbox.checked;
        toggleCheckbox(img, checkbox.checked);
      }
    });
  });

  // 3. CHANGE EVENT za sigurnost
  document.querySelectorAll('.checkbox-item input[type="checkbox"]').forEach(checkbox => {
    checkbox.addEventListener('change', function() {
      const img = this.parentElement.querySelector('.checkbox-img');
      toggleCheckbox(img, this.checked);
    });
  });

  function toggleCheckbox(img, checked) {
    if (checked) {
      img.src = 'kvacica.png';
      img.setAttribute('data-checked', 'true');
    } else {
      img.src = 'prazna.png';
      img.setAttribute('data-checked', 'false');
    }
  }

  // 4. INPUT za firmu - ostaje napisan
  const firmaInput = document.getElementById('firma-input');
  firmaInput.addEventListener('input', function() {
    localStorage.setItem('firma-prijava', this.value);
  });
  // Učitaj ako postoji
  firmaInput.value = localStorage.getItem('firma-prijava') || '';
});
