export interface Project {
  id: number;
  cat: "shopify" | "react";
  emoji: string;
  name: { es: string; en: string };
  ind: { es: string; en: string };
  sub: { es: string; en: string };
  desc: { es: string; en: string };
  challenge: { es: string; en: string };
  solution: { es: string; en: string };
  tags: string[];
  metrics: Array<{ num: string; label: { es: string; en: string } }>;
  quote: { es: string; en: string };
  client: { es: string; en: string };
}

export const projects: Project[] = [
  {
    id: 1,
    cat: "shopify",
    emoji: "🛍️",
    name: { es: "Tienda de Moda", en: "Fashion Store" },
    ind: { es: "Fashion & Lifestyle", en: "Fashion & Lifestyle" },
    sub: { es: "Rediseño + CRO", en: "Redesign + CRO" },
    desc: {
      es: "Rediseño completo con tema custom, checkout optimizado y +35% en conversión.",
      en: "Full redesign with custom theme, optimized checkout and +35% conversion rate.",
    },
    challenge: {
      es: "La tienda tenía una tasa de abandono de carrito del 78% y un diseño desactualizado que no reflejaba la identidad de la marca ni generaba confianza.",
      en: "The store had a 78% cart abandonment rate and an outdated design that did not reflect the brand identity or build trust.",
    },
    solution: {
      es: "Rediseñamos el tema desde cero con Liquid, optimizamos el checkout en 2 pasos, implementamos upsells y mejoramos la velocidad de carga a 2.1s.",
      en: "We redesigned the theme from scratch with Liquid, optimized to a 2-step checkout, implemented upsells and improved load time to 2.1s.",
    },
    tags: ["Shopify", "Liquid", "Custom Theme", "PageSpeed", "CRO", "Upsells"],
    metrics: [
      { num: "+35%", label: { es: "Tasa de conversión", en: "Conversion rate" } },
      { num: "2.1s", label: { es: "Tiempo de carga", en: "Page load time" } },
      { num: "-42%", label: { es: "Abandono de carrito", en: "Cart abandonment" } },
    ],
    quote: {
      es: "Triplicamos nuestras ventas en el primer mes. El equipo entendió perfectamente lo que necesitábamos.",
      en: "We tripled our sales in the first month. The team perfectly understood what we needed.",
    },
    client: { es: "María González — Fundadora", en: "Maria Gonzalez — Founder" },
  },
  {
    id: 2,
    cat: "shopify",
    emoji: "🧴",
    name: { es: "Marca de Skincare", en: "Skincare Brand" },
    ind: { es: "Beauty & Wellness", en: "Beauty & Wellness" },
    sub: {
      es: "Storefront custom + Subscripciones",
      en: "Custom storefront + Subscriptions",
    },
    desc: {
      es: "Storefront custom con subscripciones, bundles y experiencia de marca premium.",
      en: "Custom storefront with subscriptions, bundles and a premium brand experience.",
    },
    challenge: {
      es: "La marca necesitaba ofrecer subscripciones mensuales de productos y bundles personalizados, sin sacrificar la experiencia visual premium que define su identidad.",
      en: "The brand needed to offer monthly product subscriptions and custom bundles, without sacrificing the premium visual experience that defines their identity.",
    },
    solution: {
      es: "Integramos Recharge para subscripciones, desarrollamos un bundle builder custom y construimos un storefront con tipografía, color y fotografía de lujo.",
      en: "We integrated Recharge for subscriptions, developed a custom bundle builder and built a storefront with luxury typography, color and photography.",
    },
    tags: ["Shopify Plus", "Recharge", "Bundle Builder", "Klaviyo", "Custom Liquid"],
    metrics: [
      { num: "+90%", label: { es: "Clientes recurrentes", en: "Recurring customers" } },
      { num: "4.8★", label: { es: "Valoración media", en: "Average rating" } },
      { num: "+55%", label: { es: "AOV (Ticket medio)", en: "Average order value" } },
    ],
    quote: {
      es: "Llevamos 2 años trabajando con Cr4ftcode. Son parte de nuestro equipo. Cada mejora ha sido rápida y efectiva.",
      en: "We have been working with Cr4ftcode for 2 years. They are part of our team. Every improvement has been fast and effective.",
    },
    client: { es: "Ana López — Directora", en: "Ana Lopez — Director" },
  },
  {
    id: 3,
    cat: "react",
    emoji: "⚛️",
    name: { es: "Dashboard SaaS", en: "SaaS Dashboard" },
    ind: { es: "Software / SaaS", en: "Software / SaaS" },
    sub: { es: "Panel de administración React", en: "React admin panel" },
    desc: {
      es: "Panel de administración con gráficas en tiempo real, autenticación y roles de usuario.",
      en: "Admin panel with real-time charts, authentication and user role management.",
    },
    challenge: {
      es: "El cliente necesitaba reemplazar un panel legacy lleno de deuda técnica por una solución moderna que escalara con el crecimiento de su base de usuarios.",
      en: "The client needed to replace a legacy panel full of technical debt with a modern solution that would scale with their growing user base.",
    },
    solution: {
      es: "Construimos un dashboard en React + TypeScript con Chart.js para métricas en tiempo real, sistema de roles con JWT, y componentes reutilizables bien documentados.",
      en: "We built a dashboard in React + TypeScript with Chart.js for real-time metrics, JWT-based role system, and well-documented reusable components.",
    },
    tags: ["React", "TypeScript", "Chart.js", "Node.js", "JWT Auth", "PostgreSQL"],
    metrics: [
      { num: "98", label: { es: "Lighthouse score", en: "Lighthouse score" } },
      { num: "<200ms", label: { es: "Latencia de API", en: "API latency" } },
      { num: "-70%", label: { es: "Deuda técnica", en: "Technical debt" } },
    ],
    quote: {
      es: "El nuevo panel cambió completamente cómo nuestro equipo trabaja. Mucho más rápido y fácil de usar.",
      en: "The new panel completely changed how our team works. Much faster and easier to use.",
    },
    client: { es: "Roberto Sanz — CTO", en: "Roberto Sanz — CTO" },
  },
  {
    id: 4,
    cat: "shopify",
    emoji: "🏠",
    name: { es: "Home & Deco Store", en: "Home & Deco Store" },
    ind: { es: "Home & Decor", en: "Home & Decor" },
    sub: {
      es: "Catálogo masivo + Filtros avanzados",
      en: "Large catalog + Advanced filters",
    },
    desc: {
      es: "Catálogo de 500+ productos con filtros avanzados y experiencia visual inmersiva.",
      en: "500+ product catalog with advanced filters and an immersive visual experience.",
    },
    challenge: {
      es: "Con más de 500 SKUs y múltiples categorías, la tienda original era lenta y difícil de navegar, lo que generaba altas tasas de rebote.",
      en: "With over 500 SKUs and multiple categories, the original store was slow and hard to navigate, generating high bounce rates.",
    },
    solution: {
      es: "Implementamos metafields para filtrado avanzado, optimizamos imágenes con CDN, creamos una navegación por colecciones y mejoramos la velocidad de carga en un 60%.",
      en: "We implemented metafields for advanced filtering, optimized images with CDN, created collection navigation and improved load speed by 60%.",
    },
    tags: ["Shopify", "Metafields", "Predictive Search", "CDN", "Custom Filters"],
    metrics: [
      { num: "500+", label: { es: "Productos activos", en: "Active products" } },
      { num: "-60%", label: { es: "Tiempo de carga", en: "Load time reduction" } },
      { num: "+28%", label: { es: "Rebote reducido", en: "Bounce rate drop" } },
    ],
    quote: {
      es: "Nuestros clientes ahora encuentran lo que buscan en segundos. Las ventas han subido notablemente.",
      en: "Our customers now find what they are looking for in seconds. Sales have increased noticeably.",
    },
    client: { es: "Laura Méndez — Gerente", en: "Laura Mendez — Manager" },
  },
  {
    id: 5,
    cat: "shopify",
    emoji: "🍕",
    name: { es: "Food & Gourmet Shop", en: "Food & Gourmet Shop" },
    ind: { es: "Food & Beverage", en: "Food & Beverage" },
    sub: { es: "Ecommerce local + Fidelización", en: "Local ecommerce + Loyalty" },
    desc: {
      es: "Ecommerce de alimentos con gestión de inventario, envíos locales y sistema de fidelidad.",
      en: "Food ecommerce with inventory management, local shipping and a loyalty system.",
    },
    challenge: {
      es: "Una tienda gourmet local quería expandirse al online con un sistema que manejara inventario variable, zonas de envío propias y un programa de puntos para clientes frecuentes.",
      en: "A local gourmet shop wanted to expand online with a system to handle variable inventory, custom shipping zones, and a points program for frequent customers.",
    },
    solution: {
      es: "Configuramos Shopify con apps de inventario avanzado, creamos zonas de envío personalizadas y desarrollamos una integración con Smile.io para el programa de fidelidad.",
      en: "We configured Shopify with advanced inventory apps, created custom shipping zones, and built a Smile.io integration for the loyalty program.",
    },
    tags: ["Shopify", "Smile.io", "Local Delivery", "Inventory", "Klaviyo"],
    metrics: [
      { num: "40%", label: { es: "Clientes fidelizados", en: "Loyal customers" } },
      { num: "+3x", label: { es: "Alcance geográfico", en: "Geographic reach" } },
      { num: "+22%", label: { es: "Pedidos repetidos", en: "Repeat orders" } },
    ],
    quote: {
      es: "Profesionalismo total. Desde la primera llamada hasta el lanzamiento, todo fue claro y en tiempo.",
      en: "Total professionalism. From the first call to launch, everything was clear and on time.",
    },
    client: { es: "Carlos Ramírez — CEO", en: "Carlos Ramirez — CEO" },
  },
  {
    id: 6,
    cat: "react",
    emoji: "🌐",
    name: { es: "Landing Corporativa", en: "Corporate Landing" },
    ind: { es: "Servicios B2B", en: "B2B Services" },
    sub: { es: "Next.js + CMS headless", en: "Next.js + Headless CMS" },
    desc: {
      es: "Sitio de presentación con animaciones, CMS headless y score de performance 98/100.",
      en: "Presentation website with animations, headless CMS and a 98/100 performance score.",
    },
    challenge: {
      es: "Una empresa B2B necesitaba un sitio que generara confianza, fuera fácil de actualizar por el equipo de marketing sin conocimientos técnicos y cargara extremadamente rápido.",
      en: "A B2B company needed a site that would inspire trust, be easy for the marketing team to update without technical knowledge, and load extremely fast.",
    },
    solution: {
      es: "Construimos el sitio con Next.js App Router, integrando Contentful como CMS headless. Animaciones con Framer Motion y deploy en Vercel para latencia global mínima.",
      en: "We built the site with Next.js App Router, integrating Contentful as a headless CMS. Animations with Framer Motion and deploy on Vercel for minimal global latency.",
    },
    tags: ["Next.js", "Contentful", "Framer Motion", "Vercel", "TypeScript", "Tailwind"],
    metrics: [
      { num: "98", label: { es: "Performance score", en: "Performance score" } },
      { num: "1.2s", label: { es: "First Contentful Paint", en: "First Contentful Paint" } },
      { num: "100", label: { es: "SEO score", en: "SEO score" } },
    ],
    quote: {
      es: "Lo que más me gustó fue que propusieron mejoras de UX que no habíamos considerado y marcaron la diferencia.",
      en: "What I liked most was that they proposed UX improvements we had not considered that made a real difference.",
    },
    client: { es: "Javier Peña — COO", en: "Javier Pena — COO" },
  },
];
