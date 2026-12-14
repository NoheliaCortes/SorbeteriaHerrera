/* Navegación compartida por las cuatro páginas del sitio. */
(() => {
    const host = document.querySelector('[data-site-navbar]');
    if (!host) return;

    const page = host.dataset.page;
    const links = [
        { id: 'inicio', label: 'Inicio', href: 'index.html' },
        { id: 'catalogo', label: 'Catálogo', href: 'catalogo.html' },
        { id: 'historia', label: 'Historia', href: 'historia.html' },
        { id: 'ubicaciones', label: 'Ubicaciones', href: 'ubicaciones.html' }
    ];

    const navLinks = links.map(({ id, label, href }) =>
        `<a class="enlace-nav${page === id ? ' activo' : ''}" href="${href}"${page === id ? ' aria-current="page"' : ''}>${label}</a>`
    ).join('');

    host.innerHTML = `
        <header class="encabezado" id="encabezado-sitio">
            <div class="contenedor encabezado-contenido">
                <a href="index.html" class="logo-marca" aria-label="Sorbetería Herrera, inicio">
                    Sorbetería <span>Herrera</span>
                </a>
                <button class="menu-movil-toggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav-menu">
                    <span aria-hidden="true">☰</span>
                </button>
                <nav class="navegacion-menu" id="nav-menu" aria-label="Navegación principal">
                    ${navLinks}
                </nav>
            </div>
        </header>`;

    const header = host.querySelector('.encabezado');
    const menu = host.querySelector('.navegacion-menu');
    const toggle = host.querySelector('.menu-movil-toggle');

    const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 50);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    const closeMenu = () => {
        menu.classList.remove('activo');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menú');
    };

    toggle.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('activo');
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });
    menu.addEventListener('click', event => {
        if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeMenu();
    });
})();
