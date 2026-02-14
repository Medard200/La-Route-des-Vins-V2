
/**
 * Logique de l'application La Route des Vins
 */

// Données des vins
const wines = [
    {
      id: '1',
      name: 'Château Margaux',
      description: 'Premier Grand Cru Classé',
      type: 'Rouge',
      region: 'Bordeaux, France',
      year: 2015,
      price: 950,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1cJCjDURVW5R-Im3nnM7Jk3NkC9pIQZGpUZDKz_pG-r3BM-yJdUBeyGQrVluMgNlnualS1eKMD6SuNOWMZm0xQMOSnRqLGbRi6IYSyEBaNhiMEACL6AuEjmD1pE6_sluaOd4TjS9CogpRwdJIoogx9500Yf7ocU97vgPpDeiFRFsu4NZ06WBrraXThXKdrPdNigrdIjx7XclmtBvvTU7_wN1WrYHFMK2Czyvlsepay5Z1sw68b5gUcuE-ew1hjyppLyfz4gaS0w'
    },
    {
      id: '2',
      name: 'Puligny-Montrachet',
      description: 'Domaine Leflaive',
      type: 'Blanc',
      region: 'Bourgogne, France',
      year: 2018,
      price: 320,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAj16pARineTt9S_Ia-zdoVl99H1GQHoBzf5MfkemF6HwhpWtlxUGsQcswxbc-X5gufN4NmOentSl5p-6NTR3sJokZ5xcZQ_f9OoSJnvCnnQfBeIRZGIBpToGLxtHyTZHW5CJXq-HTgMvfgpemJ23w4sZHA3dYOtfPmXk6YhVi1F3CsgkajFGtFoDEqNEKplzjA9GrJm7pj5FDiQifzRfFmGj4atj-QnqlGqMoh3M8q3YNdvVeMSinqAGgEwydhpdvTEpWd3PjdRw'
    },
    {
      id: '3',
      name: 'Sassicaia Bolgheri',
      description: 'Tenuta San Guido',
      type: 'Rouge',
      region: 'Toscane, Italie',
      year: 2016,
      price: 480,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBv5wOz3uEZWeEKt3arHyWbvNLG2XNDEJD9lLVIko_WLy1OMtrAKkIOmECSaesWM8nPeFeaSbza4ve9_d-PebWjSL2uXGIA3W10Du13CeG598Nuv1b0AtvZCZwUXHQfZWUkAoM6S0Ed6zXXtv-wLms3gBwX1ZIp48vO5J-Oku37di43U6keEaiFZYGy73BtTWSyuyUelXjMA8mhBvXKAS7Gh1h4PaHCP8ii6wfk0O66b3697ALj1i33530CgGKNah0_EpDIepu8bg'
    }
  ];
  
  // Initialisation
  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMobileMenu();
    renderWines();
  });

  /**
   * Gère la navbar au scroll
   */
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    const updateNavbar = () => {
      if (window.scrollY > 50) {
        navbar.classList.add('bg-[#181113]/90', 'backdrop-blur-md', 'border-b', 'border-[#39282c]', 'h-16');
        navbar.classList.remove('bg-transparent', 'h-20');
      } else {
        navbar.classList.remove('bg-[#181113]/90', 'backdrop-blur-md', 'border-b', 'border-[#39282c]', 'h-16');
        navbar.classList.add('bg-transparent', 'h-20');
      }
    };
    window.addEventListener('scroll', updateNavbar);
    updateNavbar();
  }

  /**
   * Gère l'ouverture/fermeture du menu mobile
   */
  function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (!btn || !menu) return;
    const icon = btn.querySelector('.material-symbols-outlined');
    if (!icon) return;

    btn.addEventListener('click', () => {
      const isOpen = !menu.classList.contains('hidden');
      if (isOpen) {
        menu.classList.add('hidden');
        icon.textContent = 'menu';
      } else {
        menu.classList.remove('hidden');
        icon.textContent = 'close';
      }
    });

    // Fermer le menu au clic sur un lien
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.add('hidden');
        icon.textContent = 'menu';
      });
    });
  }
  
  /**
   * Génère les cartes de vins dynamiquement
   */
  function renderWines() {
    const grid = document.getElementById('wine-grid');
    if (!grid) return;
  
    grid.innerHTML = wines.map((wine, index) => `
      <div class="group relative bg-[#2a1e21] rounded-2xl overflow-hidden border border-[#39282c] hover:border-primary/50 transition-all duration-500 hover:shadow-2xl fade-in" style="animation-delay: ${index * 150}ms">
        <div class="h-72 overflow-hidden relative">
          <div class="absolute top-5 right-5 z-10 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg ${wine.type === 'Rouge' ? 'bg-primary/90' : 'bg-accent-gold/90 text-background-dark'}">
            ${wine.type}
          </div>
          <img alt="${wine.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" src="${wine.imageUrl}" />
          <div class="absolute inset-0 wine-card-overlay opacity-90"></div>
        </div>
        <div class="p-8 pt-0 relative -mt-16">
          <div class="bg-[#2a1e21] p-6 rounded-xl shadow-2xl border border-[#39282c] transform group-hover:-translate-y-2 transition-transform duration-500">
            <h3 class="text-2xl font-display font-bold text-white mb-1">${wine.name}</h3>
            <p class="text-accent-gold font-medium text-sm mb-5 italic">${wine.description} — ${wine.year}</p>
            <div class="flex items-center gap-2 text-text-light/50 text-sm mb-6">
              <span class="material-symbols-outlined text-base">location_on</span>
              <span>${wine.region}</span>
            </div>
            <div class="flex items-center justify-between mt-6 pt-6 border-t border-white/5">
              <span class="text-2xl font-bold text-white tracking-tight">${wine.price}€</span>
              <button class="text-primary hover:text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-colors">
                DÉCOUVRIR <span class="material-symbols-outlined text-base">arrow_right_alt</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }
  