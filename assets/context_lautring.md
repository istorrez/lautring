# Resumen Integral y Contexto del Proyecto: Lautring Agencia Digital

> **Propósito de este archivo:** Este documento funciona como el "Cerebro" de diseño y arquitectura de la página web. Si en el futuro inicias un nuevo chat de Inteligencia Artificial para actualizar la web, simplemente dile: *"Lee el archivo assets/context_lautring.md y luego ayúdame a modificar el portafolio"*, y la IA entenderá todo tu proyecto al instante.

---

## 1. Identidad de Marca y Visión
- **Nombre de la Marca:** Lautring (Agencia Digital)
- **Propietario / Fundador:** Sergio Torrez (Diseñador Web y Programador Front-End con más de 7 años de experiencia verificable en plataformas como Freelancer.com).
- **Ubicación Física:** Puerto Ordaz, Estado Bolívar (Venezuela).
- **Enfoque de Negocio:** Desarrollo de Landing Pages estratégicas para PYMES, y venta de **Invitaciones Digitales Interactivas (Premium)** para bodas y eventos.

## 2. Línea Gráfica y Sistema de Estilos
El sitio está diseñado bajo un concepto **Premium, Dark-Mode (Oscuro), Moderno y Cinematográfico**, enfocado en inspirar confianza, lujo y tecnología de punta.

- **Fondo de la web (`--color-bg`):** Negro abisal / Gris muy oscuro (`#070709`), con sombras radiales absolutas que flotan fijo al hacer scroll.
- **Color Primario (Acento):** Rojo Brillante / Vibrante (`#F60000`), usado en botones, textos de impacto e iconos SVG.
- **Tipografías:**
  - Títulos principales (Heading): **Outfit** (Grotesca y geométrica para dar aspecto de alta tecnología y peso visual).
  - Cuerpo de texto (Body): **Inter** (Limpia y altamente legible).
- **Estética de Interfaz:** *Glassmorphism* ligero (fondos oscuros semitransparentes), iconos vectoriales minimalistas en lugar de emojis, y botones con aspecto líquido/hover.

## 3. Arquitectura del Código y Archivos
El proyecto fue construido 100% manual con Vanilla HTML5, CSS3 Nativo y JavaScript, prescindiendo de frameworks pesados para garantizar la mayor velocidad de carga posible y un SEO técnico impecable (etiquetas meta y accesibilidad incluidas).

### Mapa del Sitio Principal:
1. **`index.html`**: Landing principal con un *Hero Section* imponente, resumen de los servicios, presentación de la metodología dinámica de la agencia, y un Footer súper completo con enlaces estratégicos (Instagram, Mail, WhatsApp).
2. **`servicios.html`**: Presentación detallada en cuadrículas de los servicios corporativos de la agencia (Identidad, Web, ADS, Impresos) con enlaces directos para cotizar por WhatsApp cada uno.
3. **`invitaciones.html`**: Embudo de ventas privado (Landing Page interna especializada) para vender Inivitaciones Digitales de $75+. Contiene un *Mockup Animado*, detalles técnicos y un **Formulario de Briefing** súper avanzado que capta correos vía Formsubmit.
4. **`portafolio.html`**: (En desarrollo / ajustada) Reservada para demostrar galería de trabajos de Sergio Torrez.
5. **`legal-privacidad.html` y `legal-terminos.html`**: Documentos requeridos para dar soporte comercial y legal bajo el estándar de comercio en Venezuela y normas internacionales.
6. **`styles.css`**: Todo el núcleo del diseño, incluyendo medias queries para responsividad desde teléfonos (`768px`) hasta escritorios, y configuraciones universales para cajas de texto y menús desplegables (`<select>`).
7. **`script.js`**: Funcionalidades de interacción para los menús móviles o el *scroll* suave.

## 4. Notas Técnicas Importantes (Para futuras IAs)
- **Nunca usar Emojis primitivos** para elementos UI de contacto o servicios; en su lugar, se utilizan SVG con `stroke="var(--color-primary)"`.
- Todos los títulos principales (Hero, Secciones) llevan `text-transform: uppercase` y un interlineado corto (`line-height`) para darles una apariencia de bloque corporativo europeo.
- Los elementos de fondo no deben agrandar el tamaño del documento; por ello, las clases `.bg-shape` utilizan `position: fixed`.
- Para compilar el Formulario ("Briefing") se usaron atributos `name` estrictos y se apuntó por método POST a formsubmit. Toda la base de datos se enruta hacia el correo Lautring@gmail.com de forma silenciosa.
