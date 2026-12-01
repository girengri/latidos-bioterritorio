import { useState } from 'react';
import { User, ArrowRight, Compass, Glasses } from 'lucide-react';

export default function Auth({ onLogin }) {
  const [nombre, setNombre] = useState('');
  const [tipoJugador, setTipoJugador] = useState('viajero');

 const handleSubmit = (e) => {
    e.preventDefault();
    if (nombre.trim()) {
      localStorage.setItem('bioterritorio_user', nombre);
      onLogin(nombre, tipoJugador); // Le pasamos también el tipo de jugador
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-[#F1FAEE]">
      <div className="bg-white p-10 rounded-3xl shadow-2xl max-w-md w-full border-t-8 border-[#2D6A4F]">
        <User className="w-16 h-16 text-[#2D6A4F] mx-auto mb-6" />
        <h2 className="text-3xl font-bold text-center text-[#1B4332] mb-2">Únete a la Misión</h2>
        <p className="text-center text-gray-500 mb-8">Registra tu nombre de guardián del Bioterritorio para guardar tu progreso.</p>
        
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Tu nombre o apodo"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-[#2D6A4F] text-lg"
            required
          />

                    <div className="mb-6">
            <label className="block text-sm font-bold text-gray-700 mb-3 text-center">
              Elige tu nivel de aventura:
            </label>
            <div className="grid grid-cols-2 gap-3">
              {/* Botón Viajero */}
              <button
                type="button"
                onClick={() => setTipoJugador('viajero')}
                className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all cursor-pointer ${
                  tipoJugador === 'viajero' 
                    ? 'border-[#2D6A4F] bg-[#F1FAEE] shadow-md scale-105' 
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <Compass className={`w-8 h-8 mb-2 ${tipoJugador === 'viajero' ? 'text-[#2D6A4F]' : 'text-gray-400'}`} />
                <span className={`font-bold ${tipoJugador === 'viajero' ? 'text-[#1B4332]' : 'text-gray-600'}`}>Viajero</span>
                <span className="text-xs text-gray-500 mt-1">12 - 17 años</span>
              </button>

              {/* Botón Cronista */}
              <button
                type="button"
                onClick={() => setTipoJugador('cronista')}
                className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all cursor-pointer ${
                  tipoJugador === 'cronista' 
                    ? 'border-[#E9C46A] bg-[#FFFBEB] shadow-md scale-105' 
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <Glasses className={`w-8 h-8 mb-2 ${tipoJugador === 'cronista' ? 'text-[#E9C46A]' : 'text-gray-400'}`} />
                <span className={`font-bold ${tipoJugador === 'cronista' ? 'text-[#1B4332]' : 'text-gray-600'}`}>Cronista</span>
                <span className="text-xs text-gray-500 mt-1">18+ años</span>
              </button>
            </div>
          </div>
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-[#2D6A4F] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#1B4332] transition-colors cursor-pointer"
          >
            Comenzar Exploración <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}