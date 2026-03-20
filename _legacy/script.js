document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    const simulateBtn = document.getElementById('simulate-btn');
    const alertsBox = document.getElementById('alerts-box');
    const dashClaims = document.getElementById('dash-claims');
    const recMsg = document.getElementById('rec-msg');
    const zoneCurrent = document.getElementById('zone-current');
    const zoneSuggested = document.getElementById('zone-suggested');

    let isDisruptionActive = false;

    if (simulateBtn) {
        simulateBtn.addEventListener('click', () => {
            if (isDisruptionActive) {
                resetSimulation();
            } else {
                startSimulation();
            }
            isDisruptionActive = !isDisruptionActive;
        });
    }

    function startSimulation() {
        simulateBtn.textContent = 'Reset Simulation';
        simulateBtn.classList.add('btn-danger');

        // Update alerts
        alertsBox.innerHTML = `
            <div class="alert-msg danger reveal">
                <i data-lucide="cloud-rain" size="16"></i>
                <span>Heavy rain detected! Payout triggered.</span>
            </div>
            <div class="alert-msg warning reveal" style="animation-delay: 0.2s;">
                <i data-lucide="map-pin" size="16"></i>
                <span>Suggested safer zone: Guindy</span>
            </div>
        `;
        if (typeof lucide !== 'undefined') lucide.createIcons();

        // Update claims
        dashClaims.textContent = '₹1600';
        dashClaims.classList.add('highlight-glow');

        // Update recommendations
        zoneCurrent.classList.add('pulse-danger');
        zoneSuggested.classList.add('pulse-success');
        recMsg.innerHTML = '<p class="text-warning">👉 "Recommended based on your delivery history and current conditions — Stay safe!"</p>';

        showNotification("Payout of ₹800 processed instantly.");
    }

    function resetSimulation() {
        simulateBtn.textContent = 'Simulate Rain Disruption';
        simulateBtn.classList.remove('btn-danger');

        alertsBox.innerHTML = `
            <div class="alert-msg info">
                <i data-lucide="bell" size="16"></i>
                <span>No active disruptions.</span>
            </div>
        `;
        if (typeof lucide !== 'undefined') lucide.createIcons();

        dashClaims.textContent = '₹800';
        dashClaims.classList.remove('highlight-glow');

        zoneCurrent.classList.remove('pulse-danger');
        zoneSuggested.classList.remove('pulse-success');
        recMsg.innerHTML = '<p>👉 Standard policy monitoring active.</p>';
    }

    function showNotification(msg) {
        const toast = document.createElement('div');
        toast.className = 'toast reveal';
        toast.textContent = msg;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }

    // Intersection Observer for scroll reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
