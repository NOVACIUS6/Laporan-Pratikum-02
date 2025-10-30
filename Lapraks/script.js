// script.js - interaktivitas
document.addEventListener('DOMContentLoaded', function () {
  // 1) Klik pada setiap h3 untuk confirm hide/show
  const questions = document.querySelectorAll('.section h3.q');
  questions.forEach(h3 => {
    // initial ARIA and cursor
    h3.setAttribute('role', 'button');
    h3.tabIndex = 0;

    // handle click
    h3.addEventListener('click', () => toggleAnswer(h3));
    // handle keyboard (Enter / Space)
    h3.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleAnswer(h3);
      }
    });
  });

  function toggleAnswer(h3) {
    const answer = h3.nextElementSibling;
    if (!answer) return;
    const isVisible = !answer.classList.contains('hidden');
    // show confirm dialog per spesifikasi
    const message = isVisible ? 'Apakah Anda ingin menyembunyikan konten?' : 'Apakah Anda ingin menampilkan konten?';
    if (confirm(message)) {
      // toggle
      if (isVisible) {
        answer.classList.add('hidden');
        answer.classList.remove('visible');
        h3.setAttribute('aria-expanded', 'false');
      } else {
        answer.classList.remove('hidden');
        answer.classList.add('visible');
        h3.setAttribute('aria-expanded', 'true');
      }
    } else {
      // do nothing (keputusan "Tidak")
    }
  }

  // 2) Mode Rapi / Berantakan (switch + button label)
  const modeToggle = document.getElementById('modeToggle');
  const modeLabel = document.getElementById('modeLabel');

  function setMode(isBerantakan) {
    document.body.classList.toggle('berantakan', isBerantakan);
    // update label + aria-pressed
    if (isBerantakan) {
      modeLabel.textContent = 'Mode Berantakan';
      modeLabel.setAttribute('aria-pressed', 'true');
    } else {
      modeLabel.textContent = 'Mode Rapi';
      modeLabel.setAttribute('aria-pressed', 'false');
    }
  }

  // start in Rapi mode
  setMode(false);

  // sync toggle checkbox and button
  modeToggle.addEventListener('change', (e) => setMode(e.target.checked));
  modeLabel.addEventListener('click', () => {
    const newState = !modeToggle.checked;
    modeToggle.checked = newState;
    setMode(newState);
  });

  // Optional: close/hide answers on load (kept visible by default)
  // If you want to start with answers hidden, uncomment below:
  // document.querySelectorAll('.answer').forEach(a => a.classList.add('hidden'));

});
