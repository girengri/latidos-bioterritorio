import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, Map, TreePine, Shield, Droplets, X, ArrowRight, HelpCircle, Trophy, Heart, Clock, Lightbulb, QrCode, AlertTriangle, Compass, Glasses } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import confetti from 'canvas-confetti'; 
import MapaCaldas from './MapaCaldas';
import { areas } from '../data/areas';

export default function Dashboard({ usuario, tipoJugador, areasCompletadas, onSelectArea, onReset }) {
  const [categoriaAbierta, setCategoriaAbierta] = useState(null);
  const [mostrarInstrucciones, setMostrarInstrucciones] = useState(false);
  const [mostrarQR, setMostrarQR] = useState(false);
  const [mostrarReset, setMostrarReset] = useState(false); 
  const [mostrarVictoria, setMostrarVictoria] = useState(false); 
  const [yaSeMostroVictoria, setYaSeMostroVictoria] = useState(false); 

  const categorias = [
    { id: 'pnn', nombre: 'Parques Nacionales', icono: TreePine, color: 'bg-[#1B4332]', areaIds: ['los-nevados', 'selva-florencia'] },
    { id: 'rfp', nombre: 'Reservas Forestales', icono: Droplets, color: 'bg-[#2D6A4F]', areaIds: ['rio-blanco', 'el-popal', 'la-linda', 'bosques-chec', 'el-diamante', 'tarcara', 'plan-alto', 'torre-4', 'la-marina', 'sabinas'] },
    { id: 'dmi', nombre: 'Distritos de Manejo Integrado', icono: Map, color: 'bg-[#D4A373]', areaIds: ['guarinocito', 'laguna-san-diego', 'cuchilla-bellavista', 'cerro-guadalupe', 'estrella-hidrica'] },
    { id: 'dcs', nombre: 'Conservación de Suelos', icono: Shield, color: 'bg-[#E9C46A]', areaIds: ['guacas', 'el-gigante'] },
  ];

  const areasDeCategoria = categoriaAbierta ? areas.filter(a => categoriaAbierta.areaIds.includes(a.id)) : [];

  useEffect(() => {
    if (areasCompletadas.length === 19 && !yaSeMostroVictoria) {
      setMostrarVictoria(true);
      setYaSeMostroVictoria(true);

      const duration = 4000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };
      const randomInRange = (min, max) => Math.random() * (max - min) + min;

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);
    }
  }, [areasCompletadas, yaSeMostroVictoria]);

  useEffect(() => {
    const hasSeenInstructions = localStorage.getItem('bioterritorio_instrucciones_vistas');
    
    if (!hasSeenInstructions) {
      // Usamos un temporizador de 800ms (0.8 segundos)
      const timer = setTimeout(() => {
        setMostrarInstrucciones(true);
        localStorage.setItem('bioterritorio_instrucciones_vistas', 'true');
      }, 700);

      // Limpiamos el temporizador si el componente se desmonta antes
      return () => clearTimeout(timer);
    }
  }, []);

  const confirmarReset = () => {
    setMostrarReset(false);
    setYaSeMostroVictoria(false);
    onReset();
  };

  return (
    <div className="min-h-screen bg-[#F1FAEE] flex flex-col relative">
      
      {/* HEADER TIPO ÁLBUM CON INSIGNIAS */}
      <div className="bg-[#1B4332] text-white pt-10 pb-8 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#2D6A4F] rounded-full blur-3xl opacity-50 -mr-20 -mt-20"></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Flex-col en móvil, flex-row en PC */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 mb-1">
                <h1 className="text-2xl sm:text-3xl font-bold">Hola, {usuario} 👋</h1>
                <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm border ${tipoJugador == 'cronista' ? 'bg-[#E9C46A]/20 text-[#E9C46A] border-[#E9C46A]/50' : 'bg-[#2D6A4F]/40 text-green-200 border-[#2D6A4F]'}`}>
                  {tipoJugador == 'cronista' ? <Glasses className="w-3.5 h-3.5" /> : <Compass className="w-3.5 h-3.5" />}
                  {tipoJugador == 'cronista' ? 'Cronista' : 'Viajero'}
                </span>
              </div>
              <p className="text-[#E9C46A] text-sm sm:text-base">Gestor del Bioterritorio - Progreso: {areasCompletadas.length} de 19 áreas</p>
            </div>
            <div className="flex items-center justify-between w-full sm:w-auto gap-4">
              {/* Botón de reiniciar visible en móvil */}
              <button 
                onClick={() => setMostrarReset(true)} 
                className="text-xs bg-white/10 hover:bg-red-500/80 px-3 py-1.5 rounded-full transition-colors cursor-pointer border border-white/20 flex items-center gap-1"
              >
                <AlertTriangle className="w-3 h-3" /> Reiniciar
              </button>
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#E9C46A] rounded-full flex items-center justify-center text-[#1B4332] font-bold text-xl sm:text-2xl shadow-lg border-4 border-white">
                {usuario.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>

          {/* Fila de Insignias */}
          <div className="bg-black/20 p-4 rounded-2xl backdrop-blur-sm border border-white/10">
            <p className="text-sm text-gray-300 mb-3 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[#E9C46A]" /> Colección de Insignias
            </p>
            <div className="flex flex-wrap gap-2">
              {areas.map((area) => {
                const isCompleted = areasCompletadas.includes(area.id);
                return (
                  <div 
                    key={area.id}
                    title={area.nombre}
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border-2 transition-all duration-500
                      ${isCompleted ? 'border-white shadow-[0_0_10px_rgba(255,255,255,0.5)] scale-110' : 'border-white/20 grayscale opacity-30'}`}
                    style={{ backgroundColor: isCompleted ? area.color : '#4B5563' }}
                  >
                    <Trophy className={`w-3 h-3 sm:w-4 sm:h-4 ${isCompleted ? 'text-white' : 'text-gray-400'}`} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8 flex-grow w-full">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1B4332]">Mapa de Áreas Protegidas</h2>
          <MapaCaldas onSelectArea={onSelectArea} />
        </div>

        <div className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1B4332]">Categorías de Gestión</h2>
          <div className="grid grid-cols-1 gap-4">
            {categorias.map((cat) => {
              const completadasCat = cat.areaIds.filter(id => areasCompletadas.includes(id)).length;
              const totalCat = cat.areaIds.length;
              return (
                <motion.div
                  key={cat.id}
                  onClick={() => setCategoriaAbierta(cat)}
                  whileHover={{ scale: 1.02 }}
                  className={`${cat.color} p-4 sm:p-5 rounded-2xl shadow-md text-white flex items-center justify-between cursor-pointer relative overflow-hidden group`}
                >
                  <div className="flex items-center gap-4">
                    <cat.icono className="w-6 h-6 sm:w-8 sm:h-8 opacity-80" />
                    <div>
                      <h3 className="font-bold text-sm sm:text-base">{cat.nombre}</h3>
                      <p className="text-xs sm:text-sm opacity-80">{completadasCat} de {totalCat} completadas</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1 hidden sm:block" />
                </motion.div>
              );
            })}
          </div>
          
          <div className="grid grid-cols-2 gap-3 mt-4">
            <button onClick={() => setMostrarInstrucciones(true)} className="w-full bg-white border-2 border-[#E9C46A] text-[#1B4332] p-3 sm:p-4 rounded-2xl font-bold text-sm sm:text-base shadow-lg hover:bg-[#F1FAEE] transition-colors flex flex-col items-center justify-center gap-2 cursor-pointer">
              <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#E9C46A]" /> ¿Cómo jugar?
            </button>
            <button onClick={() => setMostrarQR(true)} className="w-full bg-white border-2 border-[#2D6A4F] text-[#1B4332] p-3 sm:p-4 rounded-2xl font-bold text-sm sm:text-base shadow-lg hover:bg-[#F1FAEE] transition-colors flex flex-col items-center justify-center gap-2 cursor-pointer">
              <QrCode className="w-5 h-5 sm:w-6 sm:h-6 text-[#2D6A4F]" /> Escanear QR
            </button>
          </div>
        </div>
      </div>

      {/* FOOTER DE CRÉDITOS */}
      <footer className="mt-16 bg-[#1B4332] text-white py-8 px-6 border-t border-[#2D6A4F]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-300">
          <div className="text-center md:text-left">
            <p className="font-bold text-[#E9C46A] mb-1">Latidos del Bioterritorio</p>
            <p>Prototipo demostrativo para la apropiación del SIDAP Caldas.</p>
            <p className="text-xs mt-1">Este es un demo académico y no representa la versión oficial de Corpocaldas.</p>
          </div>
          <div className="text-center md:text-right">
            <p className="mb-1">Imágenes de fauna y flora: <strong>Wikimedia Commons</strong>.</p>
            <p className="mb-1">Información técnica y mapas: <strong>Corpocaldas</strong> y <strong>Parques Nacionales Naturales</strong>.</p>
            <p className="text-xs">Iconos: Lucide. Desarrollado con React.</p>
          </div>
        </div>
      </footer>

      {/* MODAL DE CATEGORÍA */}
      <AnimatePresence>
        {categoriaAbierta && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCategoriaAbierta(null)} className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"></motion.div>
            
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="bg-white rounded-3xl shadow-2xl w-full max-w-lg relative z-10 overflow-hidden flex flex-col max-h-[90vh]">
              <div className={`${categoriaAbierta.color} p-4 sm:p-6 text-white flex justify-between items-center shrink-0`}>
                <div className="flex items-center gap-3">
                  <categoriaAbierta.icono className="w-6 h-6 sm:w-8 sm:h-8" />
                  <h3 className="text-lg sm:text-xl font-bold">{categoriaAbierta.nombre}</h3>
                </div>
                <button onClick={() => setCategoriaAbierta(null)} className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors cursor-pointer"><X className="w-5 h-5" /></button>
              </div>
              
              <div className="p-4 sm:p-6 overflow-y-auto">
                <p className="text-gray-500 text-sm mb-4">Selecciona un área para explorar su biodiversidad y normatividad:</p>
                <div className="space-y-3">
                  {areasDeCategoria.map(area => {
                    const isCompleted = areasCompletadas.includes(area.id);
                    return (
                      <button key={area.id} onClick={() => { onSelectArea(area); setCategoriaAbierta(null); }} className="w-full text-left p-3 sm:p-4 rounded-xl border border-gray-200 hover:border-[#2D6A4F] hover:bg-gray-50 transition-all flex justify-between items-center cursor-pointer group">
                        <div>
                          <p className="font-bold text-sm sm:text-base text-[#1B4332]">{area.nombre}</p>
                          <p className="text-xs text-gray-500">{area.ecosistema}</p>
                        </div>
                        {isCompleted ? <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 shrink-0" /> : <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300 group-hover:text-[#2D6A4F] transition-colors shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL DE INSTRUCCIONES */}
      <AnimatePresence>
        {mostrarInstrucciones && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* 1. Fondo oscuro con transición suave */}
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              transition={{ duration: 0.3 }}
              onClick={() => setMostrarInstrucciones(false)} 
              className="absolute inset-0 bg-black/70 backdrop-blur-md cursor-pointer"
            ></motion.div>
            
            {/* 2. Contenedor del Modal con caída desde arriba (y: -150) y efecto rebote */}
            <motion.div 
              initial={{ opacity: 0, y: -150, scale: 0.9 }} 
              animate={{ opacity: 1, y: 0, scale: 1 }} 
              exit={{ opacity: 0, y: -150, scale: 0.9 }} 
              transition={{ type: "tween", duration: 1.5, ease: "easeOut" }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="bg-[#1B4332] p-4 sm:p-6 text-white flex justify-between items-center shrink-0">
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-6 h-6 sm:w-8 sm:h-8 text-[#E9C46A]" />
                  <h3 className="text-lg sm:text-2xl font-bold">Instrucciones</h3>
                </div>
                <button onClick={() => setMostrarInstrucciones(false)} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"><X className="w-5 h-5" /></button>
              </div>
              
              {/* overflow-y-auto para hacer scroll interno si el texto es muy largo */}
              <div className="p-5 sm:p-8 space-y-4 sm:space-y-6 overflow-y-auto">
                <div className="flex gap-4">
                  <div className="bg-[#F1FAEE] p-2 sm:p-3 rounded-full h-fit shrink-0"><Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-[#1B4332]" /></div>
                  <div>
                    <h4 className="font-bold text-base sm:text-lg text-[#1B4332]">El Objetivo</h4>
                    <p className="text-gray-600 text-xs sm:text-sm">Explora las 19 áreas del SIDAP Caldas, completa el desafío de cada una y colecciona todas las insignias en el mapa para convertirte en el Administrador del Bioterritorio.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-red-50 p-2 sm:p-3 rounded-full h-fit shrink-0"><Heart className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" /></div>
                  <div>
                    <h4 className="font-bold text-base sm:text-lg text-[#1B4332]">Vidas y Preguntas</h4>
                    <p className="text-gray-600 text-xs sm:text-sm">Cada desafío tiene <strong>5 preguntas</strong> con 4 opciones de respuesta. Cuentas con <strong>2 vidas</strong>, lo que significa que solo puedes fallar 1 vez. Si fallas dos, pierdes. Necesitas acertar al menos 4 de 5 para ganar la insignia.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-blue-50 p-2 sm:p-3 rounded-full h-fit shrink-0"><Clock className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" /></div>
                  <div>
                    <h4 className="font-bold text-base sm:text-lg text-[#1B4332]">Tiempo</h4>
                    <p className="text-gray-600 text-xs sm:text-sm">Tienes <strong>60 segundos</strong> para responder cada pregunta. ¡Piensa rápido pero con cuidado!</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-yellow-50 p-2 sm:p-3 rounded-full h-fit shrink-0"><Lightbulb className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" /></div>
                  <div>
                    <h4 className="font-bold text-base sm:text-lg text-[#1B4332]">Comodines</h4>
                    <p className="text-gray-600 text-xs sm:text-sm">Cuentas con dos ayudas por desafío: el <strong>50/50</strong> (elimina dos respuestas incorrectas) y la <strong>Pista</strong> (te da una ayuda sobre la respuesta correcta). Úsalos sabiamente.</p>
                  </div>
                </div>

                <button onClick={() => setMostrarInstrucciones(false)} className="w-full py-3 sm:py-4 rounded-xl font-bold text-white text-base sm:text-lg bg-[#2D6A4F] hover:bg-[#1B4332] transition-colors shadow-lg mt-4 cursor-pointer">
                  ¡Entendido, a jugar!
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      {/* MODAL DE CÓDIGO QR */}
      <AnimatePresence>
        {mostrarQR && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMostrarQR(false)} className="absolute inset-0 bg-black/70 backdrop-blur-md cursor-pointer"></motion.div>
            
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="bg-white rounded-3xl shadow-2xl w-full max-w-md relative z-10 overflow-hidden text-center flex flex-col max-h-[90vh]">
              <div className="bg-[#2D6A4F] p-4 sm:p-6 text-white flex justify-between items-center shrink-0">
                <div className="flex items-center gap-3">
                  <QrCode className="w-6 h-6 sm:w-8 sm:h-8" />
                  <h3 className="text-lg sm:text-xl font-bold">Escanea y explora</h3>
                </div>
                <button onClick={() => setMostrarQR(false)} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"><X className="w-5 h-5" /></button>
              </div>
              
              <div className="p-6 sm:p-8 flex flex-col items-center overflow-y-auto">
                <p className="text-gray-600 text-xs sm:text-sm mb-6">
                  Escanea este código con la cámara de tu celular para acceder al <strong>Sistema Departamental de Áreas Protegidas (SIDAP)</strong> y consultar la información oficial de las 19 áreas de Caldas.
                </p>
                <div className="bg-white p-3 sm:p-4 rounded-2xl shadow-lg border-2 border-gray-100 mb-6">
                  <QRCodeSVG value="https://sidapcaldas.corpocaldas.gov.co/" size={160} fgColor="#1B4332" level="H" />
                </div>
                <p className="text-xs text-gray-400">
                  Conecta la experiencia física de la maleta con el mundo digital.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL DE CONFIRMACIÓN DE REINICIO */}
      <AnimatePresence>
        {mostrarReset && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMostrarReset(false)} className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"></motion.div>
            
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-white rounded-3xl shadow-2xl w-full max-w-sm relative z-10 p-6 text-center max-h-[90vh] overflow-y-auto">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-[#1B4332] mb-2">¿Reiniciar Progreso?</h3>
              <p className="text-gray-600 text-sm mb-6">Estás a punto de borrar todas tus insignias y volver a empezar. Esta acción no se puede deshacer.</p>
              
              <div className="flex gap-3">
                <button onClick={() => setMostrarReset(false)} className="flex-1 py-3 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer">
                  Cancelar
                </button>
                <button onClick={confirmarReset} className="flex-1 py-3 rounded-xl font-bold text-white bg-red-600 hover:bg-red-700 transition-colors shadow-lg cursor-pointer">
                  Sí, borrar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL DE VICTORIA (19/19) */}
      <AnimatePresence>
        {mostrarVictoria && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/80 backdrop-blur-md"></motion.div>
            
            <motion.div initial={{ opacity: 0, scale: 0.8, y: 50 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8, y: 50 }} className="bg-gradient-to-br from-[#E9C46A] to-[#F4A261] rounded-3xl shadow-[0_0_50px_rgba(233,196,106,0.6)] w-full max-w-lg relative z-10 p-6 sm:p-10 text-center border-4 border-white max-h-[90vh] overflow-y-auto">
              <Trophy className="w-16 h-16 sm:w-24 sm:h-24 text-white mx-auto mb-4 sm:mb-6 drop-shadow-lg animate-bounce" />
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1B4332] mb-2 sm:mb-4">¡Felicidades, {usuario}!</h2>
              <p className="text-[#1B4332] font-medium text-sm sm:text-lg mb-6 sm:mb-8">
                Has completado las 19 áreas del SIDAP Caldas y te has convertido oficialmente en el <strong>Administrador del Bioterritorio</strong>. ¡Gracias por proteger la vida en Caldas!
              </p>
              <button onClick={() => setMostrarVictoria(false)} className="bg-[#1B4332] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-[#2D6A4F] transition-all shadow-xl cursor-pointer">
                Seguir Explorando
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}