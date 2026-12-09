import { Aquarium } from './components/ui/Aquarium';
import { LoadedImage } from './components/ui/LoadedImage';
import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Award, Cpu, Database, Monitor, Server, Smartphone } from 'lucide-react';
import { ThemeToggle } from './components/ui/DarkModeToggle';

const parts = [
  { icon: <Smartphone />, name: 'Nodo sensor móvil', stack: 'Expo · React Native · AES-256-GCM', text: 'El celular mide con sensores reales: el acelerómetro detecta la vibración del compresor del A/C, el magnetómetro la puerta del sanitario y el sensor de luz la iluminación interior. Cada muestra se cifra en el teléfono y solo el backend puede descifrarla. Incluye un modo conductor con el estado de mantenimiento en lenguaje llano.' },
  { icon: <Cpu />, name: 'Bus CAN y gateway', stack: 'Python · SAE J1939 · DBC · SecOC', text: 'Nodos de carrocería (clima, iluminación y sanitario) sobre un bus CAN J1939 a 250 kbit/s, descritos en un DBC como fuente única de mensajes. El gateway solo escucha el bus, valida las tramas, detecta anomalías y publica por MQTT con TLS. Un simulador con panel web reproduce el bus, inyecta fallas y ataques y levanta una flota de 50 autobuses.' },
  { icon: <Server />, name: 'Backend', stack: 'Java 21 · Spring Boot · arquitectura hexagonal', text: 'Ingesta por MQTT con mTLS, descifrado y verificación, anti-repetición, clasificación y almacenamiento en series de tiempo. API con Argon2id, MFA TOTP, JWT, bloqueo por intentos, roles, aislamiento por flota y bitácora de auditoría con hash encadenado. ArchUnit hace cumplir las reglas de arquitectura en cada build.' },
  { icon: <Monitor />, name: 'Tablero web', stack: 'React 19 · TypeScript · TanStack Query · Three.js', text: 'Flota con modelos 3D del autocar 9800 y del biarticulado 7800 Electric, detalle por unidad con gemelo digital, tendencias, centro de seguridad y auditoría. Cada rol ve solo lo suyo y cada señal indica si es REAL o SIMULADA. El token vive solo en memoria y nginx aplica una CSP estricta.' },
  { icon: <Database />, name: 'Infraestructura', stack: 'Docker Compose · Mosquitto · TimescaleDB · PKI', text: 'Un solo comando levanta el sistema completo: autoridad certificadora propia, broker con TLS 1.3, certificado de cliente obligatorio y ACL por identidad, base de datos sin exposición al exterior y 89 pruebas de seguridad y de punta a punta.' },
];

const views = [
  { src: '/volvo-vakt/flota.webp', title: 'Flota', detail: 'Tarjetas por unidad con el modelo 3D renderizado de cada autobús, estado tipo semáforo y última comunicación.' },
  { src: '/volvo-vakt/unidad-9800.webp', title: 'Unidad · Volvo 9800', detail: 'Gemelo 3D interactivo del autocar con el estado de cada sistema de carrocería.' },
  { src: '/volvo-vakt/unidad-9800-rayosx.webp', title: 'Rayos X de la unidad', detail: 'Vista translúcida que deja ver el interior y la ubicación de los sistemas.' },
  { src: '/volvo-vakt/unidad-7800.webp', title: 'Unidad · Volvo 7800 Electric', detail: 'Biarticulado eléctrico con los motivos de atención explicados en lenguaje llano.' },
  { src: '/volvo-vakt/unidad-tendencias.webp', title: 'Indicadores y tendencias', detail: 'Batería del nodo, vibración del A/C, puerta del sanitario y series de cabina por periodo.' },
  { src: '/volvo-vakt/login.webp', title: 'Acceso con MFA', detail: 'Inicio de sesión en dos pasos: contraseña y código TOTP de 6 dígitos.' },
];

const twin = [
  { src: '/volvo-vakt/gemelo.webp', title: 'Gemelo digital', detail: 'Autocar 9800 en 3D conectado al bus CAN virtual; los controles de la derecha mueven los sensores.' },
  { src: '/volvo-vakt/gemelo-red-interna.webp', title: 'Red interna y mapa de red', detail: 'Mensajes J1939 decodificados en vivo y el recorrido del dato hasta el tablero.' },
  { src: '/volvo-vakt/gemelo-rayosx.webp', title: 'Rayos X', detail: 'Sensores, gateway, envío cifrado, servidor y base de datos sobre el modelo del autobús.' },
  { src: '/volvo-vakt/simulador-panel.webp', title: 'Panel técnico del simulador', detail: 'Nodos virtuales, monitor del bus, carga de la red y laboratorio de ataques.' },
];

export default function VolvoVakt() {
  useEffect(() => { document.title = 'Volvo Vakt | Alejandro Villegas'; window.scrollTo(0, 0); }, []);
  return <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-main)]">
    <ThemeToggle />
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-8">
      <a href="/" className="inline-flex items-center gap-2 font-tech text-sm text-[var(--text-muted)] hover:text-[var(--accent-primary)]"><ArrowLeft size={16}/> VOLVER AL PORTAFOLIO</a>
      <header className="project-header py-20 md:py-28 border-b border-[var(--border-color)]"><Aquarium />
        <p className="font-tech text-xs tracking-[.25em] text-[var(--accent-primary)] mb-6">PROYECTO / TELEMETRÍA DE CARROCERÍA</p>
        <div className="award-badge inline-flex items-center gap-3 mb-8"><Award size={22} aria-hidden="true"/><span><strong className="block">2.º lugar nacional</strong><span className="text-sm">InnovaTec 2026 · Reto Volvo Buses</span></span></div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10"><LoadedImage src="/volvo-vakt/vakt-logo.svg" alt="Logo de Vakt" className="w-24 h-24 md:w-32 md:h-32 object-contain logo-white-in-dark" /><h1 className="text-6xl md:text-8xl font-black tracking-tighter">Volvo Vakt<span className="text-[var(--accent-secondary)]">.</span></h1></div>
        <p className="mt-8 max-w-3xl text-xl md:text-2xl leading-relaxed text-[var(--text-muted)]">Sistema de telemetría y ciberseguridad para la carrocería de autobuses: clima, iluminación y sanitarios medidos en el vehículo, enviados cifrados y visibles en un tablero con gemelo digital 3D. <em>Vakt</em> significa «guardia» en sueco.</p>
        <div className="mt-10 flex flex-wrap gap-3 font-tech text-xs uppercase tracking-wider">{['Proyecto en equipo', '5 repositorios', 'CAN J1939', 'Cifrado extremo a extremo', 'Gemelo digital 3D'].map(x => <span key={x} className="border border-[var(--border-color)] px-3 py-2">{x}</span>)}</div>
      </header>

      <section className="py-20 border-b border-[var(--border-color)]">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12"><div><p className="font-tech text-sm text-[var(--accent-secondary)]">01 / CONTEXTO</p><h2 className="text-4xl font-bold mt-4">Del sensor al tablero, sin confiar en el camino</h2></div>
        <div className="text-[var(--text-muted)] text-lg leading-relaxed space-y-5"><p>El reto de Volvo Buses pedía vigilar los sistemas de carrocería que hoy no se monitorean: aire acondicionado, iluminación interior y sanitario. Vakt los conecta a un bus CAN propio, aislado del vehículo, y lleva sus datos a un tablero donde ingeniería y clientes ven el estado de cada unidad.</p><p>La seguridad es parte del diseño: el celular cifra cada muestra antes de enviarla, el puente que la transporta no puede leerla ni alterarla, el broker exige certificado de cliente y el backend verifica, descarta repeticiones y registra cada rechazo como evento de seguridad.</p><p>Con este proyecto obtuvimos el <strong className="text-[var(--text-main)]">segundo lugar a nivel nacional en InnovaTec 2026</strong>.</p></div></div>
        <div className="mt-12 grid md:grid-cols-5 gap-2 font-tech text-xs text-center">{['SENSORES Y NODOS CAN', 'GATEWAY · SOLO ESCUCHA', 'MQTT · mTLS', 'BACKEND · VERIFICA', 'TABLERO · GEMELO 3D'].map((x, i) => <div key={x} className="p-4 border border-[var(--border-color)] bg-[var(--bg-surface)]">{String(i + 1).padStart(2, '0')} / {x}</div>)}</div>
      </section>

      <section className="py-20 border-b border-[var(--border-color)]">
        <p className="font-tech text-sm text-[var(--accent-secondary)]">02 / DEMOSTRACIÓN</p><h2 className="text-4xl font-bold mt-4 mb-4">El sistema en ejecución</h2>
        <p className="text-[var(--text-muted)] mb-10 max-w-3xl">Recorrido grabado en local: acceso con MFA, flota con los modelos 3D, detalle de un autocar 9800 y de un 7800 Electric, y el gemelo digital conectado al bus CAN simulado. En el tablero, las unidades y lecturas son datos ficticios de demostración; el gemelo digital muestra el simulador en vivo.</p>
        <figure className="border border-[var(--border-color)] bg-[var(--bg-surface)] overflow-hidden">
          <video className="w-full h-auto block bg-black" controls muted playsInline preload="none" poster="/volvo-vakt/demo-poster.webp" aria-label="Video de demostración de Volvo Vakt">
            <source src="/volvo-vakt/demo.mp4" type="video/mp4" />
          </video>
          <figcaption className="p-5 text-sm text-[var(--text-muted)]">Video sin audio · 1 min 10 s</figcaption>
        </figure>
      </section>

      <section className="py-20 border-b border-[var(--border-color)]"><p className="font-tech text-sm text-[var(--accent-secondary)]">03 / COMPONENTES</p><h2 className="text-4xl font-bold mt-4 mb-10">El sistema completo</h2><div className="grid md:grid-cols-2 gap-4">{parts.map((p, i) => <article key={p.name} className="p-7 border border-[var(--border-color)] bg-[var(--bg-surface)]"><div className="flex justify-between text-[var(--accent-primary)]"><span>{p.icon}</span><span className="font-tech text-xs">0{i + 1}</span></div><h3 className="text-2xl font-bold mt-6">{p.name}</h3><p className="font-tech text-xs text-[var(--accent-secondary)] mt-2">{p.stack}</p><p className="text-[var(--text-muted)] leading-relaxed mt-5">{p.text}</p></article>)}</div></section>

      <section className="py-20 border-b border-[var(--border-color)]"><p className="font-tech text-sm text-[var(--accent-secondary)]">04 / TABLERO</p><h2 className="text-4xl font-bold mt-4 mb-4">Flota y unidades</h2><p className="text-[var(--text-muted)] mb-10 max-w-2xl">Capturas del tablero con datos de demostración. Puedes abrir cada una para verla completa.</p>
        <div className="grid lg:grid-cols-2 gap-8">{views.map(s => <figure key={s.src} className="border border-[var(--border-color)] bg-[var(--bg-surface)] overflow-hidden"><a href={s.src} target="_blank" rel="noreferrer" aria-label={`Abrir captura: ${s.title}`} className="block"><LoadedImage src={s.src} alt={`Volvo Vakt: ${s.title}`} loading="lazy" className="w-full aspect-[16/10] object-cover object-top"/></a><figcaption className="p-5"><strong className="block">{s.title}</strong><span className="text-sm text-[var(--text-muted)]">{s.detail}</span></figcaption></figure>)}</div>
      </section>

      <section className="py-20 border-b border-[var(--border-color)]"><p className="font-tech text-sm text-[var(--accent-secondary)]">05 / GEMELO DIGITAL</p><h2 className="text-4xl font-bold mt-4 mb-4">El autobús y su red, en 3D</h2><p className="text-[var(--text-muted)] mb-10 max-w-2xl">El simulador reproduce el bus CAN J1939 del autobús. Desde el gemelo se encienden luces, se cambia la temperatura o se provoca un ataque, y se observa cómo el gateway lo detecta.</p>
        <div className="grid lg:grid-cols-2 gap-8">{twin.map(s => <figure key={s.src} className="border border-[var(--border-color)] bg-[var(--bg-surface)] overflow-hidden"><a href={s.src} target="_blank" rel="noreferrer" aria-label={`Abrir captura: ${s.title}`} className="block"><LoadedImage src={s.src} alt={`Volvo Vakt: ${s.title}`} loading="lazy" className="w-full aspect-[16/10] object-cover object-top"/></a><figcaption className="p-5"><strong className="block">{s.title}</strong><span className="text-sm text-[var(--text-muted)]">{s.detail}</span></figcaption></figure>)}</div>
      </section>

      <section className="py-20"><p className="font-tech text-sm text-[var(--accent-secondary)]">06 / INGENIERÍA</p><h2 className="text-4xl font-bold mt-4 mb-8">Decisiones técnicas</h2><div className="grid md:grid-cols-3 gap-8 text-[var(--text-muted)] leading-relaxed"><p><strong className="block text-[var(--text-main)] mb-3">Confianza cero en el transporte</strong>Cifrado AES-256-GCM con datos asociados ligados al dispositivo y al autobús, contador anti-repetición atómico en SQL y relevo que nunca ve la clave.</p><p><strong className="block text-[var(--text-main)] mb-3">Catálogo como datos</strong>Los sistemas y señales de cada modelo de autobús viven en la base de datos: agregar un modelo nuevo no requiere cambiar código ni reiniciar.</p><p><strong className="block text-[var(--text-main)] mb-3">Real frente a simulado</strong>Cada señal lleva su origen visible. El celular y el simulador conviven sin mezclarse sin etiqueta, y lo que mide el teléfono puede alimentar los nodos virtuales.</p></div><a href="/" className="mt-16 inline-flex items-center gap-2 font-tech text-sm text-[var(--accent-primary)] hover:text-[var(--accent-secondary)]">VOLVER AL PORTAFOLIO <ArrowUpRight size={16}/></a></section>
    </div>
  </main>;
}
