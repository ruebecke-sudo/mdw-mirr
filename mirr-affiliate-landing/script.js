document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Dynamic Affiliate Link Handler ---
  // Default affiliate link or fallback
  let affiliateId = 'mdw-ger'; // Default placeholder
  let affiliateBaseUrl = 'https://mirra.my';

  // Check URL params for tracking (e.g., ?ref=myid or ?atp=myid)
  const urlParams = new URLSearchParams(window.location.search);
  const ref = urlParams.get('ref') || urlParams.get('atp') || urlParams.get('via') || urlParams.get('aff');

  if (ref) {
    affiliateId = ref;
    localStorage.setItem('mirr_aff_id', ref);
  } else {
    // Check local storage
    const savedRef = localStorage.getItem('mirr_aff_id');
    if (savedRef) {
      affiliateId = savedRef;
    }
  }

  // Update all affiliate CTA links
  const updateCtaLinks = () => {
    const ctas = document.querySelectorAll('.aff-cta');
    const finalUrl = `${affiliateBaseUrl}?atp=${encodeURIComponent(affiliateId)}`;
    ctas.forEach(cta => {
      cta.setAttribute('href', finalUrl);
    });
  };

  updateCtaLinks();

  // --- 2. Features Tab Switcher ---
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all buttons and contents
      tabButtons.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      // Add active to clicked button and target content
      btn.classList.add('active');
      const targetId = btn.getAttribute('data-tab');
      document.getElementById(targetId).classList.add('active');
    });
  });

  // --- 3. Interactive ROI / Time Savings Calculator ---
  const postSlider = document.getElementById('posts-count');
  const videoSlider = document.getElementById('videos-count');
  
  const postVal = document.getElementById('posts-val');
  const videoVal = document.getElementById('videos-val');
  
  const hoursSavedDisplay = document.getElementById('hours-saved');

  const calculateSavings = () => {
    const posts = parseInt(postSlider.value, 10);
    const videos = parseInt(videoSlider.value, 10);

    // Estimations:
    // Writing/Design per text post/carousel: ~2 hours manually
    // Producing one short video/reel (script, edit, audio): ~3.5 hours manually
    // Mirr does it 90% faster.
    const manualHours = (posts * 2) + (videos * 3.5);
    const mirrHours = manualHours * 0.1; 
    const savings = Math.max(0, Math.round(manualHours - mirrHours));

    hoursSavedDisplay.textContent = savings;
  };

  if (postSlider && videoSlider) {
    postSlider.addEventListener('input', (e) => {
      postVal.textContent = e.target.value;
      calculateSavings();
    });

    videoSlider.addEventListener('input', (e) => {
      videoVal.textContent = e.target.value;
      calculateSavings();
    });

    // Run once initially
    calculateSavings();
  }

  // --- 4. FAQ Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other items
      faqItems.forEach(i => i.classList.remove('active'));
      
      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // --- 5. Hover Spotlight Effect on Cards ---
  const cards = document.querySelectorAll('.card, .pricing-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
    });
  });
});
