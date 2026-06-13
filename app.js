document.addEventListener('DOMContentLoaded', () => {
  // --- MOBILE NAVIGATION MENU ---
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });

  // --- LPR SIMULATOR LOGIC ---
  const carBtns = document.querySelectorAll('.car-btn');
  const simPlate = document.getElementById('simPlate');
  const simCarName = document.getElementById('simCarName');
  const simPayment = document.getElementById('simPayment');
  const simScore = document.getElementById('simScore');
  const simDoohAd = document.getElementById('simDoohAd');
  const cameraFrame = document.querySelector('.camera-frame');

  // Simulator database
  const carData = {
    premium: {
      plate: 'KZ 555 LUX 02',
      name: 'Porsche Cayenne',
      payment: 'Halyk Pay (Автоплатёж)',
      score: '96 / 100 (Премиум)',
      scoreClass: 'text-green',
      adTitle: 'Esentai Boutique Premium',
      adBody: 'Эксклюзивная закрытая презентация новой коллекции. Покажите этот экран на ресепшене для входа.'
    },
    electric: {
      plate: 'KZ 888 EVR 02',
      name: 'Zeekr 001 (Электромобиль)',
      payment: 'Kaspi Pay (Автосписание)',
      score: '91 / 100 (Премиум Скоринг)',
      scoreClass: 'text-green',
      adTitle: 'Быстрая зарядка на паркинге',
      adBody: 'Зарядите ваш Zeekr на месте B-4! Нажмите здесь, чтобы активировать скидку 15% на сессию заряда.'
    },
    budget: {
      plate: 'KZ 123 REG 02',
      name: 'Lada Granta',
      payment: 'Оплата по QR при выезде',
      score: '54 / 100 (Средний скоринг)',
      scoreClass: '',
      adTitle: 'Kaspi Red: Рассрочка 0-0-12',
      adBody: 'Покупайте всё необходимое в ТРЦ в рассрочку без переплат. Активируйте карту за 1 минуту в приложении Kaspi.'
    }
  };

  carBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button
      carBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const carType = btn.dataset.car;
      const data = carData[carType];

      // Add a scan flash effect to the frame
      cameraFrame.style.borderColor = 'var(--primary)';
      setTimeout(() => {
        cameraFrame.style.borderColor = 'rgba(255, 255, 255, 0.05)';
      }, 500);

      // Update simulation data
      simPlate.textContent = data.plate;
      simCarName.textContent = data.name;
      simPayment.textContent = data.payment;
      
      // Update scoring score and class
      simScore.textContent = data.score;
      simScore.className = 'sim-val ' + data.scoreClass;

      // Update DOOH ad
      simDoohAd.innerHTML = `
        <h4>${data.adTitle}</h4>
        <p>${data.adBody}</p>
      `;
    });
  });

  // --- PARTNER ROI CALCULATOR ---
  const calcPartnerParkings = document.getElementById('calcPartnerParkings');
  const calcPartnerTraffic = document.getElementById('calcPartnerTraffic');
  const calcPartnerCpm = document.getElementById('calcPartnerCpm');
  const calcPartnerScoring = document.getElementById('calcPartnerScoring');

  // Sliders value placeholders
  const valPartnerParkings = document.getElementById('valPartnerParkings');
  const valPartnerTraffic = document.getElementById('valPartnerTraffic');
  const valPartnerCpm = document.getElementById('valPartnerCpm');
  const valPartnerScoring = document.getElementById('valPartnerScoring');

  // Results outputs
  const valPartnerDooh = document.getElementById('valPartnerDooh');
  const valPartnerScoreRev = document.getElementById('valPartnerScoreRev');
  const valPartnerEvRev = document.getElementById('valPartnerEvRev');
  const valPartnerTotal = document.getElementById('valPartnerTotal');

  function formatKZT(num) {
    return new Intl.NumberFormat('ru-RU').format(Math.round(num)) + ' KZT';
  }

  function calculateROI() {
    const parkings = parseFloat(calcPartnerParkings.value);
    const traffic = parseFloat(calcPartnerTraffic.value);
    const cpm = parseFloat(calcPartnerCpm.value);
    const scoringVolume = parseFloat(calcPartnerScoring.value);

    // Update range labels
    valPartnerParkings.textContent = parkings;
    valPartnerTraffic.textContent = traffic;
    valPartnerCpm.textContent = formatKZT(cpm).replace(' KZT', '');
    valPartnerScoring.textContent = new Intl.NumberFormat('ru-RU').format(scoringVolume);

    // 1. DOOH RevShare (exits per month * CPM * 40% share)
    const monthlyExits = parkings * traffic * 30;
    const monthlyDoohRevenue = (monthlyExits / 1000) * cpm * 0.40;

    // 2. B2B Scoring API (queries per month * 220 KZT)
    const monthlyScoringRevenue = scoringVolume * 220;

    // 3. EV charging commission
    // Daily traffic = parkings * traffic
    // Assume 2.5% are EV, 20% of them charge
    // Commission is 12% of total markups (30 kWh session * 25 KZT markup)
    const dailyEvs = (parkings * traffic) * 0.025;
    const dailyChargingSessions = dailyEvs * 0.20;
    const monthlySessions = dailyChargingSessions * 30;
    const markupPerSession = 30 * 25; // 30 kWh * 25 KZT
    const monthlyEvRevenue = monthlySessions * markupPerSession * 0.12;

    // Update outputs
    valPartnerDooh.textContent = formatKZT(monthlyDoohRevenue);
    valPartnerScoreRev.textContent = formatKZT(monthlyScoringRevenue);
    valPartnerEvRev.textContent = formatKZT(monthlyEvRevenue);

    // Total annual incremental revenue
    const totalMonthly = monthlyDoohRevenue + monthlyScoringRevenue + monthlyEvRevenue;
    const totalAnnual = totalMonthly * 12;
    valPartnerTotal.textContent = formatKZT(totalAnnual);
  }

  // Bind input listeners
  const sliders = [calcPartnerParkings, calcPartnerTraffic, calcPartnerCpm, calcPartnerScoring];
  sliders.forEach(slider => {
    slider.addEventListener('input', calculateROI);
  });

  // Run initial calculation
  calculateROI();
});
