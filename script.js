function loadSection(file, selector, targetId) {
  fetch(file)
    .then(res => res.text())
    .then(html => {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const section = doc.querySelector(selector);

      if (section) {
        document.getElementById(targetId).innerHTML = section.outerHTML;
      } else {
        console.error(`Tidak ditemukan: ${selector}`);
      }
    });
}

// load component
loadSection('esai-pilihan.html', '.hero', 'artikel-baru');
loadSection('lainnya.html', '.posts-grid', 'artikel-lain');