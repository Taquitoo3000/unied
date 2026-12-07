function loadHeader() {
    const headerHTML = `
        <header>
            <button class="menu-toggle" id="menu-toggle">☰</button>
            <nav class="menu" id="menu">
                <a href="index.html" class="boton_menu">Inicio</a>
                <div class="submenu-container" id="estadisticasContainer">
                    <a href="#" class="boton_menu has-submenu" id="estadisticasBtn">Estadísticas</a>
                    <div class="submenu" id="estadisticasSubmenu">
                        <a href="predicciones.html">Predicciones</a>
                        <a href="subs.html">Subprocuradurías</a>
                        <a href="desglose.html">Desglose</a>
                    </div>
                </div>
                <a href="proyectos.html" class="boton_menu">Proyectos</a>
                <a href="http://172.17.2.54:8501" class="boton_menu">SUNIED</a>
                <a href="acerca_de.html" class="boton_menu">Acerca de</a>
            </nav>
        </header>
    `;
    
    document.getElementById('header-container').innerHTML = headerHTML;
    initMenuFunctionality();
    highlightCurrentPage();
}

// Ejecutar cuando cargue el DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadHeader);
} else {
    loadHeader();
}