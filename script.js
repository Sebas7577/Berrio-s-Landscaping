const menuButton = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

function closeMenu() {
    if (!menuButton || !navLinks) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menú');
    navLinks.classList.remove('is-open');
}

if (menuButton && navLinks) {
    menuButton.addEventListener('click', () => {
        const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
        menuButton.setAttribute('aria-expanded', String(!isOpen));
        menuButton.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
        navLinks.classList.toggle('is-open', !isOpen);
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (event) => {
        if (!menuButton.contains(event.target) && !navLinks.contains(event.target)) {
            closeMenu();
        }
    });
}

document.querySelectorAll('[data-current-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
});

const galleryImages = document.querySelectorAll('.gallery img');

if (galleryImages.length > 0 && typeof HTMLDialogElement !== 'undefined') {
    const lightbox = document.createElement('dialog');
    lightbox.className = 'lightbox';

    const closeButton = document.createElement('button');
    closeButton.className = 'lightbox-close';
    closeButton.type = 'button';
    closeButton.setAttribute('aria-label', 'Cerrar imagen');
    closeButton.textContent = '×';

    const image = document.createElement('img');
    const caption = document.createElement('figcaption');
    const figure = document.createElement('figure');
    figure.append(image, caption);
    lightbox.append(closeButton, figure);
    document.body.append(lightbox);

    const closeLightbox = () => lightbox.close();
    closeButton.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) closeLightbox();
    });

    galleryImages.forEach((thumbnail) => {
        thumbnail.tabIndex = 0;
        thumbnail.setAttribute('role', 'button');
        thumbnail.setAttribute('aria-label', `Ampliar imagen: ${thumbnail.alt}`);

        const openLightbox = () => {
            image.src = thumbnail.currentSrc || thumbnail.src;
            image.alt = thumbnail.alt;
            caption.textContent = thumbnail.alt;
            lightbox.showModal();
        };

        thumbnail.addEventListener('click', openLightbox);
        thumbnail.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openLightbox();
            }
        });
    });
}

const quoteForm = document.querySelector('#quote-form');

if (quoteForm instanceof HTMLFormElement) {
    const serviceSelect = quoteForm.querySelector('#service-select');
    const result = quoteForm.querySelector('#form-result');
    const preparedMessage = quoteForm.querySelector('#prepared-message');
    const shareButton = quoteForm.querySelector('#share-message');
    const status = quoteForm.querySelector('#form-status');
    const searchParams = new URLSearchParams(window.location.search);
    const requestedService = searchParams.get('servicio');

    if (serviceSelect instanceof HTMLSelectElement && requestedService) {
        const matchingOption = Array.from(serviceSelect.options).find(
            (option) => option.value === requestedService || option.textContent === requestedService
        );
        if (matchingOption) serviceSelect.value = matchingOption.value;
    }

    quoteForm.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!quoteForm.reportValidity()) return;

        const formData = new FormData(quoteForm);
        const message = [
            "Hola, quisiera solicitar una cotización a Berrio's Outdoor Services.",
            '',
            `Nombre: ${formData.get('name')}`,
            `Teléfono o correo: ${formData.get('contact')}`,
            `Servicio: ${formData.get('service')}`,
            `Detalles: ${formData.get('details')}`
        ].join('\n');

        if (preparedMessage instanceof HTMLTextAreaElement) {
            preparedMessage.value = message;
        }
        if (result instanceof HTMLElement) result.hidden = false;
        if (status instanceof HTMLElement) {
            status.textContent = 'El mensaje está listo. Puedes compartirlo o copiar el texto.';
        }
    });

    if (shareButton instanceof HTMLButtonElement) {
        shareButton.addEventListener('click', async () => {
            if (!(preparedMessage instanceof HTMLTextAreaElement)) return;

            if (typeof navigator.share === 'function') {
                try {
                    await navigator.share({
                        title: "Solicitud para Berrio's Outdoor Services",
                        text: preparedMessage.value
                    });
                    if (status instanceof HTMLElement) status.textContent = 'Solicitud compartida.';
                } catch (error) {
                    if (error instanceof DOMException && error.name === 'AbortError') return;
                    if (status instanceof HTMLElement) {
                        status.textContent = 'No se pudo abrir la opción para compartir. Selecciona y copia el texto.';
                    }
                    preparedMessage.focus();
                    preparedMessage.select();
                }
                return;
            }

            preparedMessage.focus();
            preparedMessage.select();
            if (status instanceof HTMLElement) {
                status.textContent = 'Texto seleccionado. Cópialo y compártelo por WhatsApp, correo u otra aplicación.';
            }
        });
    }
}
