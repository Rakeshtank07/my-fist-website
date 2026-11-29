  // ====== PRIVACY SETTINGS ======
    const PASSWORD = '2062'; // <-- yahan apna password badlein

    // ====== PROFILE DETAILS (yahan apni details likhein) ======
    const PROFILE = {
      name: 'Viresh Rakeshbhai',
      father: 'Rakeshbhai',
      age: '18'
    };
    document.querySelectorAll('.p-name').forEach(el => el.textContent = PROFILE.name);
    document.querySelectorAll('.p-father').forEach(el => el.textContent = PROFILE.father);
    document.querySelectorAll('.p-age').forEach(el => el.textContent = PROFILE.age + ' saal');

    const lock = document.getElementById('lock');
    const lockForm = document.getElementById('lockForm');
    const passInput = document.getElementById('pass');
    const err = document.getElementById('err');

    lockForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (passInput.value === PASSWORD) {
        // password sahi hone par hi image load hoti hai
        document.querySelectorAll('img[data-src]').forEach(img => {
          img.src = img.dataset.src;
        });
        lock.classList.add('hide');
      } else {
        err.textContent = 'Galat password, dobara try karein';
        passInput.value = '';
      }
    });

    // Right-click, drag aur save shortcuts band
    document.addEventListener('contextmenu', e => e.preventDefault());
    document.addEventListener('dragstart', e => e.preventDefault());
    document.addEventListener('keydown', e => {
      const k = e.key.toLowerCase();
      if (e.ctrlKey && (k === 's' || k === 'u' || k === 'p')) e.preventDefault();
      if (e.key === 'F12') e.preventDefault();
    });
    // ==============================

    const thumb = document.getElementById('thumb');
    const preview = document.getElementById('preview');
    const closeBtn = document.getElementById('close');

    thumb.addEventListener('click', () => preview.classList.add('show'));
    closeBtn.addEventListener('click', () => preview.classList.remove('show'));
    preview.addEventListener('click', (e) => {
      if (e.target === preview) preview.classList.remove('show');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') preview.classList.remove('show');
    });