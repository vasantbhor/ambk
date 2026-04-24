let slideIndex = 0;
let slides;
let totalSlides;
let autoPlayActive = true;
let progressTimeout;
const slideDuration = 7000;

document.addEventListener('DOMContentLoaded', () => {
    slides = document.querySelectorAll('.bank-slide');
    totalSlides = slides.length;

    // --- Intersection Observer ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.05 });

    slides.forEach((slide, index) => {
        if (index === 0) slide.classList.add('visible');
        observer.observe(slide);
    });

    // --- Populate Table ---
    populateTable();

    // --- Auto-Play Controls ---
    const btn = document.getElementById('play-pause-btn');
    if (btn) btn.addEventListener('click', toggleAutoPlay);

    // --- Start Initial Slide ---
    runSlideshow();

    // --- Auto-Play Music ---
    const music = document.getElementById('bg-music');
    if (music) {
        const playMusic = () => {
            music.play().catch(() => {});
            document.removeEventListener('click', playMusic);
            document.removeEventListener('touchstart', playMusic);
        };
        document.addEventListener('click', playMusic);
        document.addEventListener('touchstart', playMusic);
        // Also try immediately
        music.play().catch(() => {});
    }

    // --- Shrinking Header ---
    const header = document.querySelector('.fin-dash-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 80) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
});

function runSlideshow() {
    if (!autoPlayActive) return;

    const progressBar = document.getElementById('slide-progress');
    if (progressBar) {
        progressBar.style.transition = 'none';
        progressBar.style.width = '0%';
        void progressBar.offsetWidth;
        progressBar.style.transition = `width ${slideDuration}ms linear`;
        progressBar.style.width = '100%';
    }

    progressTimeout = setTimeout(() => {
        if (!autoPlayActive) return;
        
        slideIndex++;
        if (slideIndex >= totalSlides) {
            slideIndex = 0;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const nextSlide = slides[slideIndex];
            if (nextSlide) {
                nextSlide.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
        runSlideshow();
    }, slideDuration);
}

function toggleAutoPlay() {
    autoPlayActive = !autoPlayActive;
    const btn = document.getElementById('play-pause-btn');
    const progressBar = document.getElementById('slide-progress');
    const music = document.getElementById('bg-music');

    if (autoPlayActive) {
        if (btn) btn.innerText = '⏸ PAUSE SLIDESHOW';
        if (music) music.play().catch(() => {});
        runSlideshow();
    } else {
        if (btn) btn.innerText = '▶ RESUME SLIDESHOW';
        if (music) music.pause();
        clearTimeout(progressTimeout);
        if (progressBar) {
            progressBar.style.transition = 'none';
            progressBar.style.width = '0%';
        }
    }
}

function populateTable() {
    const tbody = document.getElementById('table-body');
    if (!tbody) return;

    const tableData = [
        { name: 'सभासद संख्या (Members)', v24: '15,808', v25: '17,275', growth: '9.28%', trend: 'up' },
        { name: 'वसूल भागभांडवल (Share Capital)', v24: '1,014.73', v25: '1,272.24', growth: '25.38%', trend: 'up' },
        { name: 'एकूण ठेवी (Total Deposits)', v24: '19,078.02', v25: '22,459.40', growth: '17.72%', trend: 'up' },
        { name: 'एकूण कर्जे (Total Loans)', v24: '14,173.94', v25: '16,795.96', growth: '18.50%', trend: 'up' },
        { name: 'खेळते भांडवल (Working Capital)', v24: '22,913.17', v25: '26,013.60', growth: '13.53%', trend: 'up' },
        { name: 'एकूण गुंतवणूक (Investment)', v24: '6,648.74', v25: '7,495.66', growth: '12.73%', trend: 'up' },
        { name: 'राखीव व इतर निधी (Reserves)', v24: '1,313.37', v25: '1,607.72', growth: '22.41%', trend: 'up' },
        { name: 'निव्वळ नफा (Net Profit)', v24: '235.11', v25: '293.58', growth: '24.87%', trend: 'up' },
        { name: 'ढोबळ NPA (%)', v24: '7.55%', v25: '6.21%', growth: 'Improved', trend: 'up' },
        { name: 'निव्वळ NPA (%)', v24: '4.15%', v25: '4.27%', growth: 'Increased', trend: 'down' },
        { name: 'Audit Class', v24: 'A', v25: 'A', growth: 'Maintain', trend: 'up' }
    ];

    tbody.innerHTML = tableData.map(row => `
        <tr>
            <td style="color: #3d2b1f; font-weight: 700;">${row.name}</td>
            <td style="color: #64748b;">${row.v24}</td>
            <td class="v25-col">${row.v25}</td>
            <td><span class="fin-kpi-trend trend-${row.trend}">${row.growth}</span></td>
        </tr>
    `).join('');
}
