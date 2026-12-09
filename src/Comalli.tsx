import { Aquarium } from './components/ui/Aquarium';
import { LoadedImage } from './components/ui/LoadedImage';
import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { ThemeToggle } from './components/ui/DarkModeToggle';

const roles = [
  {name:'Usuarios y personal',src:'/comalli/usuarios.webp',text:'Cuentas de demostración organizadas por rol y sucursal.'},
  {name:'Estructura del menú',src:'/comalli/categorias.webp',text:'Categorías y agrupación de los productos del restaurante.'},
  {name:'Administrador',src:'/comalli/admin.webp',text:'Supervisión de franquicias, suscripciones, sucursales, personal y resultados. Los datos de demostración incluyen franquicias, menú y transacciones.'},
  {name:'Administración de franquicia',src:'/comalli/franquicia.webp',text:'Catálogo global, sucursales, usuarios, recetas e insumos con precios y disponibilidad por ubicación.'},
  {name:'Catálogo maestro',src:'/comalli/productos.webp',text:'Productos, categorías, precios y disponibilidad compartidos por las sucursales de la franquicia.'},
  {name:'Mesero / punto de venta',src:'/comalli/mesero.webp',text:'Mesas, captura de pedidos, modificadores, cuenta y pagos dentro de la sucursal asignada.'},
  {name:'Pedido en mesa',src:'/comalli/pedido.webp',text:'Pantalla de toma de pedidos con el menú y los pedidos activos de una mesa.'},
  {name:'Cocina',src:'/comalli/cocina.webp',text:'Cola visual de pedidos: pendientes, en preparación y listos, con notas y detalles para el equipo de cocina.'},
  {name:'Inventario y métricas',src:'/comalli/metricas.webp',text:'Indicadores de venta y operación alimentados con pedidos, pagos e inventario de prueba.'},
  {name:'Inventario de sucursal',src:'/comalli/inventario.webp',text:'Control de insumos, existencias y alertas de stock por sucursal.'},
];

export default function Comalli(){
  useEffect(()=>{document.title='Comalli | Alejandro Villegas';window.scrollTo(0,0)},[]);
  return <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-main)]"><ThemeToggle/><div className="max-w-7xl mx-auto px-6 md:px-12 py-8">
    <a href="/" className="inline-flex items-center gap-2 font-tech text-sm text-[var(--text-muted)] hover:text-[var(--accent-primary)]"><ArrowLeft size={16}/> VOLVER AL PORTAFOLIO</a>
    <header className="project-header py-16 md:py-24 border-b border-[var(--border-color)]"><Aquarium /><p className="font-tech text-xs tracking-widest text-[var(--accent-primary)]">PROYECTO / RESTAURANTES</p><LoadedImage src="/comalli/logo.webp" alt="Logo de Comalli" className="w-64 md:w-96 h-auto mt-5 object-contain"/><h1 className="sr-only">Comalli</h1><p className="mt-5 max-w-3xl text-xl text-[var(--text-muted)] leading-relaxed">Plataforma SaaS para coordinar franquicias y sucursales desde la administración hasta el pedido del cliente.</p><div className="flex flex-wrap gap-2 mt-8 font-tech text-xs">{['Laravel 12','Vue 3','Inertia 2','SQLite / PostgreSQL','Roles y sucursales'].map(t=><span key={t} className="border border-[var(--border-color)] px-3 py-2">{t}</span>)}</div></header>
    <section className="py-16 border-b border-[var(--border-color)] grid md:grid-cols-2 gap-8"><div><p className="font-tech text-sm text-[var(--accent-secondary)]">01 / SISTEMA</p><h2 className="text-4xl font-bold mt-4">Una operación conectada</h2></div><div className="space-y-5 text-[var(--text-muted)] leading-relaxed"><p>Comalli separa los datos por franquicia y sucursal. Los administradores organizan el menú, personal, inventario y resultados; meseros y cajeros gestionan mesas y cobros; cocina atiende pedidos; el cliente consulta el menú de su mesa mediante QR.</p><p>Los productos pueden tener variantes y recetas vinculadas a insumos. El flujo de pedidos alimenta las vistas de operación y los reportes.</p></div></section>
    <section className="py-16"><p className="font-tech text-sm text-[var(--accent-secondary)]">02 / VISTAS POR ROL</p><h2 className="text-4xl font-bold mt-4 mb-3">El producto en ejecución</h2><p className="text-[var(--text-muted)] mb-9 max-w-3xl">Capturas locales tomadas con las cuentas de demostración incluidas en el repositorio. Las franquicias, productos, mesas y transacciones provienen de los seeders del proyecto.</p><div className="grid md:grid-cols-2 gap-7">{roles.map(r=><figure key={r.name} className="border border-[var(--border-color)] bg-[var(--bg-surface)] overflow-hidden"><a href={r.src} target="_blank" rel="noreferrer" aria-label={`Abrir vista de ${r.name}`}><LoadedImage src={r.src} alt={`Comalli: ${r.name}`} loading="lazy" className="w-full h-72 object-cover object-top bg-[var(--bg-panel)]"/></a><figcaption className="p-5"><strong className="block text-lg">{r.name}</strong><span className="text-sm text-[var(--text-muted)]">{r.text}</span></figcaption></figure>)}</div>
      <div className="border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 md:p-8 mt-7"><h3 className="text-2xl font-bold mb-2">Cliente · menú de la mesa</h3><p className="text-[var(--text-muted)] mb-6">Desde el QR, el cliente explora productos, arma su pedido y puede enviarlo a cocina. Estas capturas muestran el catálogo y la selección de un producto.</p><div className="grid grid-cols-2 gap-3 md:gap-8 max-w-3xl mx-auto">{[{src:'/comalli/cliente.webp',title:'Explorar el menú'},{src:'/comalli/cliente-pedido.webp',title:'Preparar el pedido'}].map(v=><figure key={v.src} className="min-w-0"><a href={v.src} target="_blank" rel="noreferrer" aria-label={`Abrir ${v.title}`}><LoadedImage src={v.src} alt={`Comalli: ${v.title}`} loading="lazy" className="w-full h-auto border border-[var(--border-color)]"/></a><figcaption className="mt-3 text-sm md:text-lg font-semibold">{v.title}</figcaption></figure>)}</div></div>
    </section>
  </div></main>;
}
