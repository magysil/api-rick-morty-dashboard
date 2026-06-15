# Portal del Multiverso - Rick & Morty Scanner

Este es un buscador interdimensional avanzado de personajes de Rick & Morty, diseñado con una estética de ciencia ficción y terminal futurista inspirada en la Ciudadela de los Ricks. Permite buscar especímenes por nombre, filtrar por estado vital (vivo, muerto, desconocido) en tiempo real, filtrar por especie o género y realizar viajes aleatorios en todo el multiverso.

## Características Principales

*   **Portal del Multiverso Animado**: Cabecera con un portal animado en CSS que rota de manera fluida y emite pulsaciones de energía.
*   **Estética de Ciencia Ficción**: Interfaz en modo oscuro profundo (`#080b0e`) con detalles verdes y azules neón, tarjetas translúcidas de tipo glassmorphism y efectos interactivos responsivos.
*   **Filtros Avanzados Interconectados**:
    *   Buscador dinámico de texto con *debouncing* (espera a que el usuario termine de escribir para no saturar la API).
    *   Botones de estado vital tipo badge interactivos (Vivo, Muerto, Desconocido).
    *   Filtros selectores de Especie y Género.
*   **Escáner de Especies (Modal)**: Ventana de detalles científicos con un reporte completo del personaje (ADN ID, especie, género, sub-tipo, origen, última ubicación detectada y contador de apariciones).
*   **Viaje Interdimensional (Aleatorio)**: Botón de teletransporte que realiza un destello de brillo (*flash-effect*) en toda la pantalla y abre instantáneamente la ficha detallada de un personaje aleatorio (entre los 826 de la base de datos).
*   **Carga Paginada Dinámica**: Botón "Cargar más especímenes" que añade personajes de manera incremental al cuadrante de resultados.

## Tecnologías Utilizadas

*   **Estructura**: HTML5 Semántico.
*   **Estilos**: CSS3 personalizado (variables, animaciones de rotación, resplandores neón y diseño responsive) e iconografía de FontAwesome 6.4.0.
*   **Maquetación**: Bootstrap 5.3.3 (CDN) con formularios y grillas adaptadas a la paleta de colores del multiverso.
*   **Lógica**: JavaScript ES6+ asíncrono con Fetch API, manejo de eventos DOM, debouncing y llamadas dinámicas parametrizadas.
*   **Servicio de Datos**: Rick and Morty API (https://rickandmortyapi.com/).

## Instrucciones de Instalación y Uso

1.  Descarga o clona la carpeta `api-rick-morty`.
2.  Para asegurar que las peticiones Fetch y las imágenes se carguen sin restricciones de CORS, se recomienda levantar un servidor local en el directorio del proyecto:
    *   **VS Code**: Haz clic derecho en `index.html` y selecciona **Open with Live Server**.
    *   **Python**: Ejecuta `python -m http.server 8000` en tu terminal dentro de la carpeta y abre `http://localhost:8000` en tu navegador.
    *   **Node.js**: Instala y ejecuta `npx http-server .` en el directorio.
3.  Utiliza la interfaz para interactuar con los filtros y presionar sobre cualquier tarjeta para escanear sus datos.
