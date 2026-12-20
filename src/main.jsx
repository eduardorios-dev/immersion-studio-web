import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, BriefcaseBusiness, Building2, CalendarDays, Camera, Check, ClipboardList, CloudUpload, Globe2, Handshake, Hotel, House, ImageIcon, Layers3, LayoutTemplate, MapPin, MapPinned, Menu, MonitorSmartphone, Puzzle, ScanLine, SlidersHorizontal, Sparkles, Star, TabletSmartphone, Users, X } from 'lucide-react';
import './styles.css';

const plans = [
  {name:'Essential', tag:'Espacios pequeños y medianos', intro:'Una experiencia directa, clara y fácil de compartir.', items:['Hasta 30 fotografías panorámicas 360°','Recorrido virtual directo','Hotspots informativos','Visualización web y móvil']},
  {name:'Business', tag:'Hoteles, venues y propiedades', intro:'Una plataforma completa para organizar múltiples espacios.', featured:true, items:['Hasta 60 fotografías panorámicas 360°','Plataforma interactiva personalizada','Menú de áreas','Fotografía, video, hotspots y enlaces','Web, móvil y tablet']},
  {name:'Enterprise', tag:'Proyectos de gran escala', intro:'Una solución flexible para experiencias más complejas.', items:['Hasta 100 fotografías panorámicas 360°','Múltiples áreas o edificios','Integración avanzada de contenido','Mayor personalización visual y funcional']}
];

const sectors = [
  ['Hoteles y resorts','Habitaciones, amenidades, restaurantes y experiencias.',Hotel],
  ['Venues y eventos','Salones, jardines, terrazas y espacios complementarios.',CalendarDays],
  ['Haciendas y quintas','Propiedades amplias con múltiples áreas por descubrir.',House],
  ['Desarrollos inmobiliarios','Modelos, departamentos muestra, amenidades y entorno.',Building2],
  ['Espacios turísticos','Destinos, cabañas y propiedades vacacionales.',MapPinned],
  ['Proyectos corporativos','Campus, clubes, hospitales y espacios de gran escala.',BriefcaseBusiness]
];

const portfolioProjects = [
  {name:'Santa Theresa Residencial', client:'Desarrollo residencial', location:'Santiago, Nuevo León', type:'Plataforma interactiva', kind:'platform', image:'/projects/santa-theresa-residencial.png', url:'https://santa-theresa-tour.netlify.app/'},
  {name:'Adoro Hotel Boutique', client:'Hotel boutique', location:'Mérida, Yucatán', type:'Plataforma interactiva', kind:'platform', image:'/projects/adoro-plataforma.png', url:'https://adoro-hotel-360.netlify.app/'},
  {name:'Casa Loreto 1893', client:'Hotel boutique', location:'Mérida, Yucatán', type:'Plataforma interactiva', kind:'platform', image:'/projects/casa-loreto.jpg', url:'https://casaloreto1893.netlify.app/'},
  {name:'Quinta Montes Molina', client:'Venue histórico', location:'Mérida, Yucatán', type:'Plataforma interactiva', kind:'platform', image:'/projects/quinta-montes-molina-plataforma.png', url:'https://quintamontesmolina.netlify.app/'},
  {name:'Bosques de Monterreal', client:'Mountain resort', location:'Arteaga, Coahuila', type:'Plataforma interactiva', kind:'platform', image:'/projects/bosques-monterreal.jpg', url:'https://monterreal.netlify.app/'},
  {name:'Las Nubes Eventos', client:'Salones y jardines', location:'Santiago, Nuevo León', type:'Plataforma interactiva', kind:'platform', image:'/projects/las-nubes.jpg', url:'https://nubeseventos.netlify.app/'},
  {name:'Adoro de noche', client:'Adoro Hotel Boutique', location:'Mérida, Yucatán', type:'Recorrido 360°', kind:'tour', image:'/projects/adoro-noche-360.png', url:'https://kuula.co/share/collection/7TQrc?logo=1&info=0&fs=1&vr=1&gyro=0&thumbs=3'},
  {name:'Angel Foto Residencial', client:'Estudio fotográfico', location:'Monterrey, Nuevo León', type:'Recorrido 360°', kind:'tour', image:'/projects/angel-foto-residencial.png', url:'https://kuula.co/share/collection/7M8B3?logo=1&card=1&info=0&fs=1&vr=1&gyro=0&thumbs=3'},
  {name:'Quinta Villa de Cristo', client:'Quinta para eventos', location:'Santiago, Nuevo León', type:'Recorrido 360°', kind:'tour', image:'/projects/villa-de-cristo.jpg', url:'https://kuula.co/share/collection/7Mm9d?logo=0&info=0&fs=1&vr=1&sd=1&initload=0&thumbs=1'},
  {name:'Quinta Campestre Osmar', client:'Quinta para eventos', location:'Cadereyta, Nuevo León', type:'Recorrido 360°', kind:'tour', image:'/projects/quinta-osmar.jpg', url:'https://kuula.co/share/collection/7MZqW?logo=0&info=0&fs=1&vr=1&sd=1&initload=0&thumbs=1'},
  {name:'Salón Jardín', client:'Las Nubes Eventos', location:'Santiago, Nuevo León', type:'Recorrido 360°', kind:'tour', image:'/projects/salon-jardin.jpg', url:'https://kuula.co/share/collection/7DQrP?logo=1&info=0&fs=1&vr=1&sd=1&initload=0&thumbs=1'},
  {name:'Salón Nubes', client:'Las Nubes Eventos', location:'Santiago, Nuevo León', type:'Recorrido 360°', kind:'tour', image:'/projects/salon-nubes.jpg', url:'https://kuula.co/share/collection/7DrL4?logo=1&info=0&fs=1&vr=1&sd=1&initload=0&thumbs=1'},
  {name:'Terraza', client:'Las Nubes Eventos', location:'Santiago, Nuevo León', type:'Recorrido 360°', kind:'tour', image:'/projects/terraza-las-nubes.png', url:'https://kuula.co/share/collection/7MfHP?logo=1&card=1&info=0&fs=1&vr=1&gyro=0&thumbs=3'},
  {name:'Cabaña Yellowstone', client:'Bosques de Monterreal', location:'Arteaga, Coahuila', type:'Recorrido 360°', kind:'tour', image:'/projects/cabana-yellowstone.jpg', url:'https://kuula.co/share/collection/7T0bn?logo=1&info=0&fs=1&vr=1&sd=1&initload=0&thumbs=1'},
  {name:'Spa', client:'Bosques de Monterreal', location:'Arteaga, Coahuila', type:'Recorrido 360°', kind:'tour', image:'/projects/spa-monterreal.jpg', url:'https://kuula.co/share/collection/7T0Hs?logo=1&info=0&fs=1&vr=1&sd=1&initload=0&thumbs=1'},
  {name:'Habitación Master', client:'Casa Loreto 1893', location:'Mérida, Yucatán', type:'Recorrido 360°', kind:'tour', image:'/projects/habitacion-master.jpg', url:'https://kuula.co/share/collection/7TpqS?logo=1&info=0&fs=1&vr=1&sd=1&initload=0&thumbs=1'},
  {name:'Oficinas', client:'Las Nubes Eventos', location:'Santiago, Nuevo León', type:'Recorrido 360°', kind:'tour', image:'/projects/oficinas-las-nubes.jpg', url:'https://kuula.co/share/collection/7TXlk?logo=1&info=0&fs=1&vr=1&sd=1&initload=0&thumbs=1'},
  {name:'Capilla Santo Niño de Praga', client:'Espacio religioso', location:'Santiago, Nuevo León', type:'Recorrido 360°', kind:'tour', image:'/projects/capilla-santo-nino-de-praga.png', url:'https://kuula.co/share/collection/7D6jZ?logo=1&card=1&info=0&fs=1&vr=1&gyro=0&thumbs=3'}
];

function Portfolio(){
  const [filter,setFilter]=React.useState('all');
  const visible=filter==='all'?portfolioProjects:portfolioProjects.filter(project=>project.kind===filter);
  return <><header className="nav portfolio-nav"><a className="brand" href="/" aria-label="Volver a Immersion Studio"><img src="/logo-immersion.png" alt="Immersion Studio"/></a><nav><a href="/">Inicio</a><a className="nav-cta" href="/360#contacto">Solicitar demo</a></nav></header><main className="portfolio-page"><section className="portfolio-hero dark"><p className="eyebrow">PROYECTOS IMMERSION</p><h1>Conoce algunos de nuestros proyectos.</h1><p>Una selección de experiencias virtuales, plataformas interactivas y recorridos 360° creados para distintos tipos de espacios.</p></section><section className="portfolio-content"><div className="portfolio-filters" aria-label="Filtrar proyectos"><button className={filter==='all'?'active':''} onClick={()=>setFilter('all')}>Todos</button><button className={filter==='platform'?'active':''} onClick={()=>setFilter('platform')}>Plataformas interactivas</button><button className={filter==='tour'?'active':''} onClick={()=>setFilter('tour')}>Recorridos 360°</button></div><div className="portfolio-grid">{visible.map(project=><a className="portfolio-card" href={project.url} target="_blank" rel="noreferrer" key={`${project.client}-${project.name}`}><div className="portfolio-image"><img src={project.image} alt={`${project.name}, ${project.client}`}/><span>{project.type}</span></div><div className="portfolio-meta"><small>{project.client} · {project.location}</small><h2>{project.name}</h2>{project.description&&<p className="portfolio-description">{project.description}</p>}<span>Explorar proyecto <ArrowRight/></span></div></a>)}</div></section><section className="cta"><div><p className="eyebrow">EMPECEMOS UN PROYECTO</p><h2>¿Quieres presentar tus espacios de esta manera?</h2></div><a className="button light" href="mailto:hola@immersion.mx">Solicitar una demo <ArrowRight/></a></section></main></>
}

function App(){
  const [open,setOpen]=React.useState(false);
  const close=()=>setOpen(false);
  return <>
    <header className="nav"><a className="brand" href="/" aria-label="Volver al inicio de Immersion Studio"><img src="/logo-immersion.png" alt="Immersion Studio"/></a><button className="menu" onClick={()=>setOpen(!open)} aria-label="Abrir menú">{open?<X/>:<Menu/>}</button><nav className={open?'open':''}><a href="/">Inicio</a><a onClick={close} href="#soluciones">Soluciones</a><a onClick={close} href="#aplicaciones">Aplicaciones</a><a onClick={close} href="#proyectos">Proyectos</a><a onClick={close} href="#planes">Planes</a><a onClick={close} className="nav-cta" href="#contacto">Solicitar demo</a></nav></header>

    <main id="top">
      <section className="hero hero-editorial dark">
        <span className="immersive-mark hero-immersive-mark" aria-hidden="true">360°</span>
        <div className="hero-copy"><p className="eyebrow">RECORRIDOS 360° · PLATAFORMAS INTERACTIVAS</p><h1>Convierte tus espacios en una <em>experiencia interactiva.</em></h1><p className="lead">Creamos recorridos virtuales 360° y plataformas interactivas para presentar propiedades, hoteles, venues y desarrollos de forma inmersiva y fácil de explorar.</p><div className="actions"><a className="button primary" href="#proyectos">Ver proyectos <ArrowRight/></a><a className="button ghost" href="#contacto">Solicitar una demo</a></div></div>
        <a className="scroll" href="#soluciones"><ArrowDown/> Descubre Immersion</a>
      </section>

      <section className="intro section" id="soluciones"><div className="section-label">01 / QUÉ HACEMOS</div><div className="intro-layout"><h2>Experiencias virtuales que transforman la forma de presentar tus espacios.</h2><div className="intro-content"><div className="intro-notes"><p>Integramos navegación, fotografía, video, información y contenido multimedia en una sola experiencia digital.</p><p>Cada proyecto se diseña para comunicar mejor el valor de una propiedad y hacer que explorarla sea claro, visual y memorable.</p></div><figure className="intro-photo"><img src="/intro-recorrido-clean.jpg" alt="Habitación Master de Casa Loreto 1893"/><span className="immersive-mark" aria-hidden="true">360°</span></figure></div></div><div className="service-grid"><article><span>01</span><h3>Recorridos 360°</h3><p>Tours inmersivos que permiten explorar cada rincón con libertad y realismo.</p></article><article><span>02</span><h3>Plataformas interactivas</h3><p>Entornos digitales intuitivos que centralizan contenidos y facilitan la toma de decisiones.</p></article><article><span>03</span><h3>Experiencias personalizadas</h3><p>Soluciones a la medida de cada proyecto, diseñadas para conectar y dejar huella.</p></article></div></section>

      <section className="steps dark section"><div className="section-label">02 / CÓMO FUNCIONA</div><div className="steps-title"><p>Tus futuros clientes:</p><h2>Exploran.<br/>Conocen.<br/><em>Deciden.</em></h2></div><div className="step-list"><article><b>01</b><div><h3>Exploran</h3><p>Recorren los espacios libremente desde cualquier dispositivo.</p></div></article><article><b>02</b><div><h3>Conocen</h3><p>Descubren áreas, servicios, amenidades y puntos relevantes dentro de una misma experiencia.</p></div></article><article><b>03</b><div><h3>Deciden</h3><p>Acceden a mayor contexto antes de reservar, visitar o continuar un proceso comercial.</p></div></article></div></section>

        <section className="platform section"><div className="section-label">03 / LA PLATAFORMA</div><div className="platform-grid"><div><h2>Todo el contenido en una sola experiencia.</h2><p className="big-copy">Un entorno intuitivo que conecta recorridos 360°, fotografías, video, información y navegación entre diferentes áreas.</p><ul className="check-list"><li><Check/> Experiencia adaptada a tu identidad</li><li><Check/> Contenido organizado y fácil de actualizar</li><li><Check/> Acceso directo o integración en tu sitio</li></ul></div><figure className="catalog-device-composition"><img src="/plataforma-dispositivos-aprobada.png" alt="Plataforma de Bosques de Monterreal adaptada a laptop, tablet y celular"/></figure></div></section>

      <section className="device-band"><div><Globe2/><h3>Web</h3><p>Enlace directo o integrado en tu sitio.</p></div><div><TabletSmartphone/><h3>Móvil y tablet</h3><p>Una experiencia adaptada a cada pantalla.</p></div><div><MonitorSmartphone/><h3>Realidad virtual</h3><p>Presentaciones, exposiciones y usos inmersivos.</p></div></section>

        <section className="applications section" id="aplicaciones"><div className="section-label">04 / APLICACIONES</div><div className="split-head"><h2>Una experiencia para cada tipo de espacio.</h2><p className="bullet-copy">Soluciones flexibles para hospitality, eventos, real estate y proyectos de mayor escala.</p></div><div className="sector-grid">{sectors.map((s,i)=>{const Icon=s[2];return <article key={s[0]}><span>{String(i+1).padStart(2,'0')}</span><Icon/><h3>{s[0]}</h3><p>{s[1]}</p></article>})}</div></section>

        <section className="projects dark section" id="proyectos"><div className="section-label">05 / PROYECTOS</div><div className="split-head projects-head"><h2>Proyecto destacado.</h2><a className="button ghost" href="/proyectos">Ver proyectos <ArrowRight/></a></div><div className="project-card"><div className="project-art"><img src="/casa-loreto.jpg" alt="Plataforma interactiva de Casa Loreto 1893"/></div><div className="project-info"><small>HOTEL BOUTIQUE · MÉRIDA, YUCATÁN</small><h3>Casa Loreto 1893</h3><span>PLATAFORMA INTERACTIVA</span><p>Experiencia virtual para presentar habitaciones, espacios comunes y la identidad de la propiedad.</p><a className="text-link" href="https://casaloreto1893.netlify.app/" target="_blank" rel="noreferrer">Ver experiencia 360° <ArrowRight/></a></div></div></section>

      <section className="pricing section" id="planes"><div className="section-label">06 / PLANES</div><div className="split-head"><h2>Una solución para cada proyecto.</h2><p className="bullet-copy">Elige un punto de partida. Cada experiencia puede adaptarse a tus espacios, contenidos y objetivos.</p></div><div className="plans">{plans.map(p=><article className={p.featured?'featured':''} key={p.name}><small>{p.tag}</small><h3>{p.name}</h3><p>{p.intro}</p><ul>{p.items.map(x=><li key={x}><Check/>{x}</li>)}</ul><a href="#contacto">Solicitar cotización <ArrowRight/></a></article>)}</div><p className="custom">¿Necesitas algo diferente? <b>Desarrollamos soluciones personalizadas según el proyecto.</b></p></section>

      <section className="commercial commercial-catalog dark section"><div className="commercial-overlay"/><div className="commercial-content"><div className="section-label">07 / USOS COMERCIALES & VR</div><h2>Lleva tu propiedad a exposiciones, reuniones y presentaciones.</h2><p>Permite que clientes, compradores e inversionistas recorran el espacio mediante realidad virtual, incluso cuando la propiedad está lejos o no puede visitarse en ese momento.</p><div className="benefit-list"><div><MapPin/><span>Presenta propiedades ubicadas en otra ciudad.</span></div><div><Users/><span>Atrae más atención en exposiciones y stands.</span></div><div><Handshake/><span>Facilita demostraciones para compradores e inversionistas.</span></div><div><LayoutTemplate/><span>Explica espacios amplios de una forma visual.</span></div><div><Star/><span>Crea una experiencia más memorable.</span></div></div><strong>Tu propiedad puede estar presente, aunque se encuentre a kilómetros de distancia.</strong></div></section>

      <section className="process section"><div className="section-label">08 / PROCESO</div><div className="process-head"><h2>Nos encargamos de todo el proceso.</h2><p className="bullet-copy">Desde la planeación hasta la publicación, coordinamos cada etapa para entregar una experiencia lista para compartir.</p></div><div className="process-line">{[
        ['Planeación','Definimos alcance, espacios y objetivos.',ClipboardList],
        ['Captura 360°','Registramos cada área con equipo especializado.',ScanLine],
        ['Postproducción','Editamos imagen, color y navegación.',SlidersHorizontal],
        ['Diseño de experiencia','Organizamos contenido y recorrido visual.',LayoutTemplate],
        ['Integración','Conectamos fotografía, video e información.',Puzzle],
        ['Publicación y entrega','Publicamos, revisamos y entregamos el proyecto.',CloudUpload]
      ].map(([title,description,Icon],i)=><div key={title}><span>{String(i+1).padStart(2,'0')}</span><Icon/><h3>{title}</h3><p>{description}</p></div>)}</div><p className="process-close bullet-copy">Un proceso coordinado. Una experiencia lista para presentar.</p></section>

      <section className="cta" id="contacto"><div><p className="eyebrow">EMPECEMOS UN PROYECTO</p><h2>Convierte tus espacios en una experiencia interactiva.</h2></div><a className="button light" href="mailto:hola@immersion.mx">Solicitar una demo <ArrowRight/></a></section>
    </main>
    <footer><a className="brand footer-brand" href="/" aria-label="Volver al inicio de Immersion Studio"><img src="/logo-immersion.png" alt="Immersion Studio"/></a><div><a href="mailto:hola@immersion.mx">hola@immersion.mx</a><p>Monterrey, México</p></div><p>© {new Date().getFullYear()} Immersion Studio</p></footer>
  </>
}


function Gateway(){return <div className="gateway"><header className="gateway-header"><a href="/" aria-label="Immersion Studio inicio"><img src="/logo-immersion.png" alt="Immersion Studio"/></a><a href="https://wa.me/528114612268" target="_blank" rel="noreferrer">Escríbenos por WhatsApp <ArrowRight size={16}/></a></header><main className="gateway-grid"><section className="gateway-panel gateway-real"><img className="gateway-photo" src="/hero-recorrido-2026.jpg" alt="Espacio real fotografiado para un recorrido 360°"/><div className="gateway-shade"/><div className="gateway-content"><p className="gateway-label">ESPACIOS REALES · RECORRIDOS 360°</p><h1>Immersion <span>360</span></h1><p className="gateway-promise">Muestra tu espacio como si estuvieran ahí.</p><a className="gateway-button" href="/360">Explorar Immersion 360 <ArrowRight/></a></div><span className="gateway-index" aria-hidden="true">01 / ESPACIOS EXISTENTES</span></section><section className="gateway-panel gateway-virtual"><img className="gateway-photo" src="/virtual-desarrollo-hq.png" alt="Visualización 3D de un desarrollo residencial"/><div className="gateway-shade"/><div className="gateway-content"><p className="gateway-label">PROYECTOS EN DESARROLLO · VISUALIZACIÓN 3D</p><h2>Immersion <span>Virtual</span></h2><p className="gateway-promise">Presenta y vende antes de construir.</p><a className="gateway-button" href="/virtual">Explorar Immersion Virtual <ArrowRight/></a></div><span className="gateway-index" aria-hidden="true">02 / PROYECTOS POR CONSTRUIR</span></section></main><div className="gateway-footer"><span>DOS FORMAS DE EXPLORAR. UNA MISMA VISIÓN.</span><a href="mailto:hola@immersion.mx">hola@immersion.mx</a></div></div>}

const virtualSteps=[
{title:'Planos y referencias',icon:ClipboardList,text:'Recibimos planos 2D, renders, imágenes de referencia, acabados, mobiliario y cualquier información disponible del proyecto.'},
{title:'Modelado 3D',icon:Layers3,text:'Construimos la geometría principal del proyecto, incluyendo espacios, fachadas, amenidades y elementos relevantes para su presentación.'},
{title:'Materiales y ambientación',icon:SlidersHorizontal,text:'Aplicamos acabados, mobiliario, vegetación, iluminación y entorno para lograr una visualización creíble y coherente con la propuesta arquitectónica.'},
{title:'Recorrido virtual 360°',icon:Globe2,text:'Generamos los panoramas y puntos de navegación necesarios para crear una experiencia 360 lista para compartir con clientes, inversionistas y equipos comerciales.'}
];

const demoPois=[{id:'club',x:49,y:48,title:'Casa club',icon:Building2,text:'Un punto de encuentro para conocer las áreas comunes y los espacios de convivencia del desarrollo.'},{id:'pool',x:61,y:59,title:'Alberca y amenidades',icon:Sparkles,text:'Presenta las amenidades, su ambientación y la relación con los demás espacios del proyecto.'},{id:'home',x:19,y:55,title:'Viviendas',icon:House,text:'Explora la propuesta arquitectónica, los materiales y la integración de las viviendas con su entorno.'},{id:'access',x:82,y:67,title:'Accesos y vialidades',icon:MapPinned,text:'Ubica los accesos y descubre cómo se conectan las distintas áreas del conjunto.'}];
function VirtualDemo(){const [active,setActive]=React.useState(null);const selected=demoPois.find(p=>p.id===active);return <figure className="v-demo-figure"><div className="v-demo" role="group" aria-label="Ejemplo simulado de recorrido virtual con puntos de interés"><img className="v-demo-panorama" src="/virtual-panorama-demo.png" alt="Panorámica simulada de un desarrollo residencial con casa club, alberca y viviendas" loading="lazy"/><div className="v-demo-top"><span>IMMERSION VIRTUAL <small>DEMO CONCEPTUAL</small></span><span className="v-demo-360">360° <Globe2 size={22}/></span></div>{demoPois.map(p=>{const Icon=p.icon;return <button key={p.id} style={{left:p.x+'%',top:p.y+'%'}} className={'v-poi '+(active===p.id?'is-active':'')} onClick={()=>setActive(active===p.id?null:p.id)} aria-label={'Explorar '+p.title} aria-expanded={active===p.id}><span className="v-poi-dot"><Icon size={21} strokeWidth={1.7}/></span><span className="v-poi-label">{p.title}</span></button>})}<div className="v-demo-help"><span><MapPin size={15}/> Selecciona los puntos para explorar</span><span>Vista panorámica simulada</span></div></div>{selected&&<div className="v-poi-detail" role="status"><div><span>PUNTO DE INTERÉS</span><h3>{selected.title}</h3><p>{selected.text}</p></div><button aria-label="Cerrar información" onClick={()=>setActive(null)}><X size={22}/></button></div>}<figcaption>Ejemplo conceptual de recorrido virtual con puntos de interés interactivos.</figcaption></figure>}
const additionalVirtualProjects = [
  {
    id: 'constructora-nasab',
    name: 'Constructora NASAB',
    category: 'Desarrollo residencial',
    location: 'Puebla, México',
    description: 'Explora un desarrollo residencial antes de su construcción mediante una experiencia digital inmersiva. Un recorrido que permite visualizar la distribución del proyecto, sus espacios y su propuesta arquitectónica de manera realista.',
    image: '/projects/nasab-vista-aerea.png',
    alt: 'Vista aérea del desarrollo residencial NASAB, con su vialidad central, lotes y áreas comunes',
    url: 'https://nasab-residencial.netlify.app/',
  },
  {
    id: 'bosque-pena-alta',
    name: 'Bosque Peña Alta',
    category: 'Mapa interactivo 360° | Desarrollo inmobiliario',
    description: 'Descubre un desarrollo de cabañas rodeado de naturaleza en Tapalpa, Jalisco. Una experiencia interactiva que combina visualización arquitectónica, mapa de lotes y recorridos virtuales 360° para explorar el proyecto desde cualquier lugar.',
    image: '/projects/bosque-pena-alta-vista-aerea.png',
    alt: 'Vista aérea de las cabañas y caminos de Bosque Peña Alta, rodeados de bosque',
    url: 'https://bosquepenaalta.netlify.app/',
  },
];

function Virtual(){return <div className="virtual-page"><header className="gateway-header virtual-header"><a href="/" aria-label="Volver al inicio"><img src="/logo-immersion.png" alt="Immersion Studio"/></a><nav aria-label="Immersion Virtual"><a href="/">Inicio</a><a href="#v-proyecto">Proyectos</a><a href="#v-proceso">Proceso</a><a href="#v-entrega">Qué recibes</a><a href="#v-contacto" className="v-nav-contact">Hablemos <ArrowRight size={16}/></a></nav></header><main>
<section className="virtual-hero"><img src="/virtual-desarrollo-hq.png" alt="Visualización conceptual de un desarrollo residencial con viviendas y amenidades" fetchPriority="high"/><div><p className="eyebrow">IMMERSION VIRTUAL · VISUALIZACIÓN 3D</p><h1>Presenta y vende tu proyecto <em>antes de construirlo.</em></h1><p>Transformamos planos y conceptos arquitectónicos en una experiencia virtual lista para presentar y vender.</p><div className="v-actions"><a className="button primary" href="#v-contacto">Hablemos de tu proyecto <ArrowRight/></a><a className="button ghost" href="#v-servicio">Conoce el servicio <ArrowDown size={16}/></a></div></div><span className="v-concept">VISUALIZACIÓN CONCEPTUAL</span></section>
<section className="v-intro" id="v-servicio"><div><p className="eyebrow">01 / QUÉ HACEMOS</p><h2>Transformamos planos en <em>herramientas de venta.</em></h2></div><div className="v-intro-copy"><p>Creamos visualizaciones 3D y recorridos virtuales 360° a partir de planos 2D y conceptos arquitectónicos para ayudar a presentar, promocionar y comercializar proyectos antes de construirlos.</p><p>Partimos de la información disponible de cada proyecto para desarrollar una visualización 3D clara, atractiva y alineada con su propuesta arquitectónica.</p><span className="v-note">Para proyectos en desarrollo y preventa.</span></div></section>
<section className="v-process" id="v-proceso"><p className="eyebrow">02 / CÓMO LO HACEMOS</p><h2>De planos 2D a una <em>experiencia virtual.</em></h2><p className="v-section-lead">Lista para presentar a clientes e inversionistas.</p><div className="v-step-grid">{virtualSteps.map((step,i)=>{const Icon=step.icon;return <article key={step.title}><div className="v-step-top"><span>0{i+1}</span><Icon size={34} strokeWidth={1.2}/></div><h3>{step.title}</h3><p>{step.text}</p></article>})}</div><div className="v-process-close">Tú nos compartes la información del proyecto.<br/><strong>Nosotros la convertimos en una experiencia lista para presentar y vender.</strong></div></section>
<section className="v-delivery" id="v-entrega"><VirtualDemo/><div className="v-delivery-heading"><p className="eyebrow">03 / EL RESULTADO</p><h2>Un recorrido virtual <em>360° listo para mostrar y vender.</em></h2><p>Generamos panoramas inmersivos listos para integrar en un recorrido virtual, compartir por enlace o presentar en plataformas web. El resultado es una herramienta visual clara, atractiva y comercialmente efectiva para proyectos en preventa.</p></div><div className="v-benefits">{[{icon:MonitorSmartphone,title:'Visualización inmersiva',text:'Explora el proyecto como si estuvieras ahí, con vista 360° realista y envolvente.'},{icon:Globe2,title:'Listo para compartir',text:'Comparte fácilmente por enlace o intégralo en tu sitio web y redes sociales.'},{icon:Building2,title:'Ideal para preventa',text:'Ayuda a que tus clientes e inversionistas conozcan, se conecten y confíen en el proyecto.'}].map(b=>{const Icon=b.icon;return <article key={b.title}><Icon size={32} strokeWidth={1.3}/><h3>{b.title}</h3><p>{b.text}</p></article>})}</div><p className="v-delivery-close">Una mejor presentación <strong>ayuda a vender mejor tu proyecto.</strong></p></section>
<section className="v-recent" id="v-proyecto"><p className="eyebrow">04 / PROYECTOS EN ACCIÓN</p><div className="v-recent-grid" style={{marginBottom:'64px'}}><a className="v-recent-image" style={{aspectRatio:'16 / 9',background:'#eaf0e4'}} href="https://privada-santa-fe-immersion.netlify.app/" target="_blank" rel="noreferrer" aria-label="Explorar Privada Santa Fe: mapa interactivo con 8 vistas 360 grados"><img style={{height:'100%',objectFit:'cover',objectPosition:'center'}} src="/projects/santa-fe-portada-pois-v2.png" alt="Vista aérea de Privada Santa Fe en Guadalupe, Nuevo León, con viviendas, vialidad central y parque" loading="lazy"/></a><div className="v-recent-copy"><p className="v-recent-location">GUADALUPE · NUEVO LEÓN, MÉXICO</p><h2>Privada Santa Fe</h2><p>Una privada residencial presentada mediante modelado 3D, un mapa interactivo y 8 puntos de exploración 360°.</p><p>Recorre el acceso, las viviendas, el parque y la pérgola para descubrir la propuesta del desarrollo.</p><a className="button primary" href="https://privada-santa-fe-immersion.netlify.app/" target="_blank" rel="noreferrer">Explorar privada y vistas 360° <ArrowRight/></a></div></div><div className="v-recent-grid" style={{marginBottom:'64px'}}><a className="v-recent-image" style={{aspectRatio:'16 / 9',background:'#eaf0e4'}} href="https://eco-kalli-immersion.netlify.app/" target="_blank" rel="noreferrer" aria-label="Explorar Eco Kalli: mapa interactivo con 18 vistas 360 grados"><img style={{height:'100%',objectFit:'cover',objectPosition:'center 48%'}} src="/projects/eco-kalli-portada-mapa.png" alt="Vista aérea del desarrollo Eco Kalli frente al mar, con beach club, zonas residenciales, playa y selva" loading="lazy"/></a><div className="v-recent-copy"><p className="v-recent-location">COSTA AZUL · GUERRERO, MÉXICO</p><h2>Eco Kalli</h2><p>De planos y modelado 3D a un mapa interactivo con 18 puntos para explorar el desarrollo frente al mar.</p><p>Descubre el beach club, la alberca, las zonas residenciales y el entorno a través de sus vistas 360°.</p><p className="v-note">Visualización conceptual del Desarrollo Eco Turístico Eco Kalli.</p><a className="button primary" href="https://eco-kalli-immersion.netlify.app/" target="_blank" rel="noreferrer">Explorar mapa y vistas 360° <ArrowRight/></a></div></div><div className="v-recent-grid" style={{marginBottom:'64px'}}><a className="v-recent-image" style={{aspectRatio:'16 / 9',background:'#eaf0e4'}} href="https://hacienda-monte-ambar.netlify.app/" target="_blank" rel="noreferrer" aria-label="Explorar Hacienda Monte Ámbar: mapa interactivo con 10 puntos 360 grados"><img style={{height:'100%',objectFit:'cover',objectPosition:'center'}} src="/projects/hacienda-portada-virtual.png" alt="Vista aérea de Hacienda Monte Ámbar, con arquitectura rojiza, patios y jardines rodeados de bosque en Yucatán" loading="lazy"/></a><div className="v-recent-copy"><p className="v-recent-location">VALLADOLID · YUCATÁN, MÉXICO</p><h2>Hacienda Monte Ámbar</h2><p>Del modelado 3D a una experiencia interactiva para descubrir la arquitectura, los patios y los jardines de una hacienda.</p><p>Explora el mapa y sus 10 puntos de acceso a vistas 360°, desde el portón principal hasta los espacios del conjunto.</p><a className="button primary" href="https://hacienda-monte-ambar.netlify.app/" target="_blank" rel="noreferrer">Explorar hacienda y vistas 360° <ArrowRight/></a></div></div>
{additionalVirtualProjects.map((project, index) => (
  <div
    key={project.id}
    id={project.id}
    className="v-recent-grid"
    style={{marginBottom: index === additionalVirtualProjects.length - 1 ? 0 : '64px'}}
  >
    <a className="v-recent-image" style={{aspectRatio:'16 / 9',background:'#eaf0e4'}} href={project.url} target="_blank" rel="noreferrer" aria-label={`Explorar ${project.name}`}>
      <img style={{height:'100%',objectFit:'cover',objectPosition:'center'}} src={project.image} alt={project.alt} loading="lazy"/>
    </a>
    <div className="v-recent-copy">
      <p className="v-recent-location">
        {project.category}{project.location && <> · {project.location}</>}
      </p>
      <h2>{project.name}</h2>
      <p>{project.description}</p>
      <a className="button primary" href={project.url} target="_blank" rel="noreferrer" aria-label={`Explorar proyecto: ${project.name}`}>
        Explorar proyecto <ArrowRight aria-hidden="true"/>
      </a>
    </div>
  </div>
))}
</section><section className="v-contact" id="v-contacto"><p className="eyebrow">05 / HABLEMOS DE TU PROYECTO</p><h2>¿Tienes un proyecto en desarrollo?<br/><em>Hablemos.</em></h2><p>Podemos ayudarte a transformar planos, ideas y conceptos arquitectónicos en una experiencia virtual lista para presentar y vender.</p><div className="v-contact-links"><a href="mailto:hola@immersion.mx"><span>Correo</span>hola@immersion.mx <ArrowRight size={20}/></a><a href="https://wa.me/528114612268" target="_blank" rel="noreferrer"><span>WhatsApp</span>811 461 2268 <ArrowRight size={20}/></a><a href="/Portafolio-Immersion-Virtual.pdf" target="_blank" rel="noreferrer"><span>Portafolio PDF · 2.5 MB</span>Descargar presentación <ArrowDown size={20}/></a></div><p className="v-contact-close">Convierte tu proyecto en una experiencia que tus clientes puedan conocer antes de verlo construido.</p></section>
</main><footer className="v-footer"><a href="/">Immersion Studio</a><a href="/360">Explorar Immersion 360 <ArrowRight size={16}/></a><span>© {new Date().getFullYear()} Immersion Studio</span></footer></div>}
const route=window.location.pathname.replace(/\/$/,'')||'/';
document.title=route==='/virtual'?'Immersion Virtual — Presenta y vende antes de construir':route==='/360'?'Immersion 360 — Recorridos de espacios reales':'Immersion Studio — Immersion 360 e Immersion Virtual';
createRoot(document.getElementById('root')).render(route==='/proyectos'?<Portfolio/>:route==='/virtual'?<Virtual/>:route==='/360'?<App/>:<Gateway/>);









