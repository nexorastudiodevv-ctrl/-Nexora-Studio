// معالجة شاشة التحميل (Preloader)
const preloader = document.getElementById('preloader');
let preloaderHidden = false;

function hidePreloader() {
    if (!preloaderHidden && preloader) {
        preloader.classList.add('fade-out');
        document.body.classList.remove('loading');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500); 
        preloaderHidden = true;
        console.log("تم إخفاء شاشة التحميل بنجاح.");
    }
}

// تنفيذ الإخفاء عند اكتمال التحميل أو بعد 3 ثوانٍ كحد أقصى لضمان عدم تعليق الموقع
if (document.readyState === 'complete') {
    hidePreloader();
} else {
    window.addEventListener('load', hidePreloader);
    setTimeout(hidePreloader, 3000); 
}

// تأثير التمرير السلس للروابط
document.querySelectorAll('header nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// تغيير شكل الهيدر عند التمرير
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// معالجة نموذج التواصل (Contact Form)
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    const formMessages = document.getElementById('form-messages');
    const countryCodeSelect = document.getElementById('country-code-select');
    const phoneInput = document.getElementById('phone-input');

    if (contactForm) {
        const submitButton = contactForm.querySelector('.btn');
        
        if (countryCodeSelect && phoneInput) {
            phoneInput.value = countryCodeSelect.value;
        }

        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = 'جاري الإرسال...';
            }

            const formData = new FormData(contactForm);
            const phone = phoneInput ? phoneInput.value.trim() : '';

            // التحقق من صحة رقم الهاتف
            const phoneRegex = /^(\+|00)[1-9][0-9]{7,14}$/;
            if (!phoneRegex.test(phone)) {
                displayMessage('الرجاء إدخال رقم هاتف صحيح بالصيغة الدولية.', 'error');
                resetButton(submitButton);
                return;
            }

            try {
                const response = await fetch('https://formspree.io/f/mrervrng', {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    displayMessage('تم إرسال رسالتك بنجاح!', 'success');
                    contactForm.reset();
                } else {
                    displayMessage('حدث خطأ أثناء الإرسال. حاول مرة أخرى.', 'error');
                }
            } catch (error) {
                displayMessage('تعذر الإرسال، تحقق من اتصالك بالإنترنت.', 'error');
            } finally {
                resetButton(submitButton);
            }
        });
    }

    function resetButton(btn) {
        if (btn) {
            btn.disabled = false;
            btn.textContent = 'إرسال الرسالة';
        }
    }

    function displayMessage(msg, type) {
        if (formMessages) {
            formMessages.textContent = msg;
            formMessages.className = 'form-messages ' + type;
            formMessages.style.display = 'block';
            setTimeout(() => { formMessages.style.display = 'none'; }, 5000);
        }
    }
});

// منطق الأكورديون (FAQ)
document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        const body = item.querySelector('.accordion-body');
        
        document.querySelectorAll('.accordion-item').forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
                otherItem.querySelector('.accordion-body').style.maxHeight = null;
            }
        });

        item.classList.toggle('active');
        body.style.maxHeight = item.classList.contains('active') ? body.scrollHeight + "px" : null;
    });
});

// تحميل الخريطة بشكل كسول لتحسين الأداء
document.addEventListener('DOMContentLoaded', function() {
    const mapContainer = document.querySelector('.map-container');
    const mapIframe = document.getElementById('map-iframe');

    if (mapContainer && mapIframe) {
        const mapObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const dataSrc = mapIframe.getAttribute('data-src');
                    if (dataSrc) {
                        mapIframe.src = dataSrc;
                        mapIframe.removeAttribute('data-src');
                    }
                    observer.disconnect();
                }
            });
        }, { rootMargin: '0px 0px 300px 0px' });

        mapObserver.observe(mapContainer);
    }
});

// زر العودة للأعلى (Back to Top)
const backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) backToTopBtn.classList.add('show');
    else backToTopBtn.classList.remove('show');
});
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// عداد الأرقام المتحرك
const animateCounters = () => {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = target / 50; 
            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 40);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

// مراقب التمرير للظهور التدريجي (Scroll Reveal)
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            if (entry.target.id === 'about') animateCounters();
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));