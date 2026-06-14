// assets/js/main.js
document.addEventListener('DOMContentLoaded', () => {
    // === Mobile Menu Toggle ===
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // === FAQ Accordion (versi robust) ===
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const answer = btn.nextElementSibling;
            const icon = btn.querySelector('i');
            answer.classList.toggle('hidden');
            if (icon) {
                icon.classList.toggle('fa-chevron-down');
                icon.classList.toggle('fa-chevron-up');
            }
        });
    });

    // === Form Handler di custom-order.html ===
    const orderForm = document.getElementById('orderForm');
    if(orderForm) {
        orderForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            // Simulasi simpan data
            const formData = new FormData(orderForm);
            const data = Object.fromEntries(formData);
            localStorage.setItem('pendingOrder', JSON.stringify(data));
            window.location.href = '/konfirmasi.html';
        });
    }
});