import { X, MapPin } from 'lucide-react';

interface Partido {
  id: number;
  categoria: string;
  rival: string;
  fecha: string;
  hora?: string;
  ubicacion?: string;
  linkUbicacion?: string;
}

interface PartidoDetalleProps {
  partido: Partido;
  onClose: () => void;
}

const getCategoriaColor = (categoria: string) => {
  switch (categoria.toLowerCase()) {
    case 'infantil':
      return 'bg-blue-900/40 text-blue-300';
    case 'cadete':
      return 'bg-red-900/40 text-red-300';
    case 'juvenil':
      return 'bg-yellow-900/40 text-yellow-300';
    default:
      return 'bg-blue-900/40 text-blue-300';
  }
};

export function PartidoDetalle({ partido, onClose }: PartidoDetalleProps) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gray-900 border border-slate-700 rounded-2xl p-6 md:p-8 max-w-lg w-full shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 md:top-4 md:right-4 p-2 hover:bg-gray-800 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>

        <div className="mb-6">
          <span className={`px-3 py-1 rounded-full text-sm ${getCategoriaColor(partido.categoria)}`}>
            {partido.categoria}
          </span>
        </div>

        <h2 className="text-2xl md:text-3xl text-white mb-6">
          vs {partido.rival}
        </h2>

        <div className="space-y-4 mb-8">
          <div className="flex items-start gap-3">
            <span className="text-slate-400 text-xl">📅</span>
            <div>
              <p className="text-gray-400 text-sm">Fecha y Hora</p>
              <p className="text-white text-sm md:text-base">{partido.fecha}</p>
              <p className="text-blue-300 text-sm md:text-base">{partido.hora}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-slate-400 mt-1 flex-shrink-0" />
            <div>
              <p className="text-gray-400 text-sm">Ubicación</p>
              <p className="text-white text-sm md:text-base">{partido.ubicacion}</p>
            </div>
          </div>
        </div>

        <a
          href={partido.linkUbicacion}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center px-6 py-3 bg-blue-800 hover:bg-blue-700 rounded-lg transition-all text-sm md:text-base"
        >
          Ver Ubicación en Mapa
        </a>
      </div>
    </div>
  );
}