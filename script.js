// script.js
document.addEventListener('DOMContentLoaded', () => {
  // --- Placeholder: Download CV (file attribute) ---
  const downloadCvBtn = document.getElementById('downloadCv');
  
  // --- Download CV dengan pengecekan file tersedia ---
if (downloadCvBtn) {
  downloadCvBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    const pdfUrl = downloadCvBtn.getAttribute('data-file') || 'Syahreza-Dwi-M_CV.pdf';
    try {
      const response = await fetch(pdfUrl, { method: 'HEAD' });
      if (!response.ok) throw new Error('PDF Tidak Tersedia');

      // Jika file ada, lanjutkan unduhan
      const a = document.createElement('a');
      a.href = pdfUrl;
      a.download = pdfUrl.split('/').pop();
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (error) {
      alert('❌ Maaf: PDF Belum Tersedia');
    }
  });
}
// --- Project Download Buttons ---
document.querySelectorAll('[data-download]').forEach(btn => {
  btn.addEventListener('click', async (e) => {
    e.preventDefault();
    const pdfUrl = btn.getAttribute('data-download');
    if (!pdfUrl || pdfUrl === '#') {
      alert('❌ Maaf: PDF Belum Tersedia');
      return;
    }

    try {
      const response = await fetch(pdfUrl, { method: 'HEAD' });
      if (!response.ok) throw new Error('PDF Belum Tersedia');

      const a = document.createElement('a');
      a.href = pdfUrl;
      a.download = pdfUrl.split('/').pop();
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (error) {
      alert('❌ Error: PDF Tidak Tersedia');
    }
  });
});

  // Keep data-file empty; user can set href or data-file later.
  // If you want to set CV file via JS: downloadCvBtn.href = 'cv_syahreza.pdf';

  // --- Certificates download buttons ---
  document.querySelectorAll('[data-cert-file]').forEach(a => {
    a.addEventListener('click', (e) => {
      const file = a.getAttribute('data-cert-file');
      if (!file || file === '#') {
        // if not set, prevent default and show quick feedback
        e.preventDefault();
        alert('Ganti atribut data-cert-file dengan nama file sertifikat (misal: cert_junior_web_programmer.pdf)');
        return;
      }
      // If set, set real href to trigger download
      a.href = file;
      // allow browser to follow (download if server provides content-disposition)
    });
  });


  // Fungsi pembuat otomatis path folder
  function makeGallery(folder, files) {
    return files.map(f => `${folder}/${f}`);
  }

  // Galeri project (lebih ringkas)
  const galleries = {
    analyst1: makeGallery('VideoGames', ["dvg1.png","dvg2.png","dvg3.png","dvg4.png","dvg5.png","dvg6.png","dvg7.png","dvg8.png","dvg9.png","dvg10.png","dvg11.png","dvg12.png","dvg13.png","dvg14.png","dvg15.png","dvg16.png"]),
    developer1: makeGallery('Android', ["1.png","2.png","3.png","4.png","5.png","6.png","7.png","8.png","9.png","10.png","11.png","12.png"]),
    networking1: makeGallery('Mikrotik', ["ipm1.png","ipm2.png","ipclient.png","firewallnatm1.png","iproutem1.png","iproutem2.png","pingm1m2.png","pingm2m1.png","botfather.png","newbot.png","namabot.png","fotobot.png","host.png","up.png","down.png","ujicoba.png","notifikasi.png"])
  };


  const modal = document.getElementById('galleryModal');
  const modalImg = document.getElementById('modalImg');
  const caption = modal.querySelector('.modal-caption');
  const closeBtn = modal.querySelector('.modal-close');
  const prevBtn = modal.querySelector('.prev');
  const nextBtn = modal.querySelector('.next');

  let currentGallery = [];
  let currentIndex = 0;

  function openGallery(name){
    const arr = galleries[name] || [];
    if (arr.length === 0) {
      alert('Belum ada foto untuk galeri ini. Silakan tambahkan file gambar ke folder project.');
      return;
    }
    currentGallery = arr;
    currentIndex = 0;
    showImage();
    modal.setAttribute('aria-hidden','false');
  }

  function closeGallery(){
    modal.setAttribute('aria-hidden','true');
  }

  function showImage(){
    const src = currentGallery[currentIndex];
    modalImg.src = src;
    caption.textContent = `${currentIndex + 1} / ${currentGallery.length}`;
  }

  function prevImage(){
    if (!currentGallery.length) return;
    currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
    showImage();
  }
  function nextImage(){
    if (!currentGallery.length) return;
    currentIndex = (currentIndex + 1) % currentGallery.length;
    showImage();
  }

  // hook buttons
  document.querySelectorAll('.view-gallery').forEach(btn => {
    btn.addEventListener('click', () => {
      const g = btn.getAttribute('data-gallery');
      openGallery(g);
    });
  });

  closeBtn.addEventListener('click', closeGallery);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeGallery();
  });

  prevBtn.addEventListener('click', prevImage);
  nextBtn.addEventListener('click', nextImage);

  // keyboard support
  document.addEventListener('keydown', (e) => {
    if (modal.getAttribute('aria-hidden') === 'false') {
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'Escape') closeGallery();
    }
  });

  // Animate progress bars on view
  const bars = document.querySelectorAll('.bar > i');
  const obs = new IntersectionObserver((entries, o) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        bars.forEach(b => {
          const w = b.style.width || b.getAttribute('data-target') || '60%';
          // ensure width ends with %
          if (!w.toString().endsWith('%')) b.style.width = w + '%';
          else b.style.width = w;
        });
        o.disconnect();
      }
    });
  }, {threshold: 0.2});
  if (bars.length) obs.observe(bars[0]);

});

// --- Tabs Projects (Analyst / Developer / Jaringan) ---
const projectTabButtons = document.querySelectorAll('.projects .tab-btn');
const projectLists = document.querySelectorAll('.projects .project-list');

projectTabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Hapus class active dari semua tombol & konten project
    projectTabButtons.forEach(b => b.classList.remove('active'));
    projectLists.forEach(list => list.classList.remove('active'));

    // Aktifkan tab dan konten project yang dipilih
    btn.classList.add('active');
    const tabId = btn.getAttribute('data-tab');
    const targetList = document.getElementById(tabId);
    if (targetList) targetList.classList.add('active');
  });
});


  // --- Tabs Skills (Analyst / Developer / Networking) ---
document.querySelectorAll('.skills .tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    // Nonaktifkan semua tombol dan daftar skill
    btn.parentElement.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.skills .skill-list').forEach(s => s.classList.remove('active'));

    // Aktifkan tombol dan daftar yang dipilih
    btn.classList.add('active');
    document.getElementById(target).classList.add('active');
  });
});


