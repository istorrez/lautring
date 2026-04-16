document.addEventListener('DOMContentLoaded', () => {
    // Scroll suave para todos los enlaces que inician con #
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Efecto sutil en la barra de navegación al hacer scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) {
            header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
            header.style.borderBottom = '1px solid rgba(246, 0, 0, 0.2)';
            header.style.background = 'rgba(7, 7, 9, 0.95)';
        } else {
            header.style.boxShadow = 'none';
            header.style.borderBottom = '1px solid rgba(255, 255, 255, 0.08)';
            header.style.background = 'rgba(7, 7, 9, 0.8)';
        }
    });

    // Menú Hamburguesa Móvil
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Ocultar al hacer clic en un enlace (para móviles)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // --- Lógica del Modal de Agradecimiento ---
    
    // Inyectar HTML del modal si no existe
    if (!document.querySelector('.modal-overlay')) {
        const modalHTML = `
            <div class="modal-overlay">
                <div class="thanks-modal">
                    <span class="thanks-icon">
                        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M5.8 11.3 2 22l10.7-3.79"/>
                            <path d="M4 3h.01"/>
                            <path d="M22 8h.01"/>
                            <path d="M15 2h.01"/>
                            <path d="M22 20h.01"/>
                            <path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12v0c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/>
                            <path d="m22 13-.82-.33c-.86-.39-1.96 0-2.35.86l-.46 1c-.39.86-.01 1.96.85 2.35l.82.33"/>
                            <path d="m11 2-.33.82c-.39.86 0 1.96.86 2.35l1 .46c.86.39 1.96-.01 2.35-.86l.33-.82"/>
                        </svg>
                    </span>
                    <h3>¡Gracias por contactarnos!</h3>
                    <p>Hemos recibido tu mensaje correctamente. Nuestro equipo se pondrá en contacto contigo muy pronto.</p>
                    <button class="btn-close-modal">Entendido</button>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    const modalOverlay = document.querySelector('.modal-overlay');
    const closeModalBtn = document.querySelector('.btn-close-modal');

    const showThanksModal = () => {
        modalOverlay.classList.add('active');
        // Cerrar al hacer clic en el botón
        closeModalBtn.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
        }, { once: true });
        // Cerrar al hacer clic fuera del modal
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
            }
        }, { once: true });
    };

    // Manejar todos los formularios del sitio
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', async (e) => {
            // Solo interceptar si el action es de FormSubmit
            if (form.action.includes('formsubmit.co')) {
                e.preventDefault();
                
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.textContent;
                
                // Estado de carga
                submitBtn.disabled = true;
                submitBtn.textContent = 'Enviando...';

                try {
                    const formData = new FormData(form);
                    const response = await fetch(form.action, {
                        method: 'POST',
                        body: formData,
                        headers: {
                            'Accept': 'application/json'
                        }
                    });

                    if (response.ok) {
                        showThanksModal();
                        form.reset();
                    } else {
                        alert('Hubo un problema al enviar el mensaje. Por favor, inténtalo de nuevo.');
                    }
                } catch (error) {
                    console.error('Error al enviar el formulario:', error);
                    alert('Error de conexión. Por favor, verifica tu internet.');
                } finally {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                }
            }
        });
    });
});
