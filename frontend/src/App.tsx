import { useState } from 'react';
import { MapPin, ChevronRight } from 'lucide-react';
import { PartidoDetalle } from './components/PartidoDetalle';

interface Partido {
  id: number;
  categoria: string;
  rival: string;
  fecha: string;
  hora?: string;
  ubicacion?: string;
  linkUbicacion?: string;
  marcador?: {
    local: number;
    visitante: number;
  };
}

function App() {
  const [partidoSeleccionado, setPartidoSeleccionado] = useState<Partido | null>(null);
  const [tabActiva, setTabActiva] = useState<'proximos' | 'pasados'>('proximos');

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

  // Partidos del fin de semana actual
  const partidosEsteFinde: Partido[] = [
    {
      id: 1,
      categoria: 'Infantil',
      rival: 'CV Sporting',
      fecha: 'Sábado 14 Diciembre',
      hora: '10:00',
      ubicacion: 'Polideportivo Municipal San José',
      linkUbicacion: 'https://maps.google.com'
    },
    {
      id: 2,
      categoria: 'Cadete',
      rival: 'AD Voleibol Centro',
      fecha: 'Sábado 14 Diciembre',
      hora: '12:30',
      ubicacion: 'Polideportivo Municipal San José',
      linkUbicacion: 'https://maps.google.com'
    },
    {
      id: 3,
      categoria: 'Juvenil',
      rival: 'Club Voleibol Atlético',
      fecha: 'Domingo 15 Diciembre',
      hora: '17:00',
      ubicacion: 'Pabellón Deportivo Ciudad',
      linkUbicacion: 'https://maps.google.com'
    }
  ];

  // Próximos partidos
  const proximosPartidos: Partido[] = [
    {
      id: 4,
      categoria: 'Infantil',
      rival: 'CV Las Torres',
      fecha: 'Sábado 21 Diciembre',
      hora: '11:00',
      ubicacion: 'Polideportivo Las Torres',
      linkUbicacion: 'https://maps.google.com'
    },
    {
      id: 5,
      categoria: 'Cadete',
      rival: 'Voleibol San Miguel',
      fecha: 'Sábado 21 Diciembre',
      hora: '10:30',
      ubicacion: 'Pabellón San Miguel',
      linkUbicacion: 'https://maps.google.com'
    },
    {
      id: 6,
      categoria: 'Juvenil',
      rival: 'AD Playa Voleibol',
      fecha: 'Sábado 21 Diciembre',
      hora: '16:00',
      ubicacion: 'Complejo Deportivo Playa',
      linkUbicacion: 'https://maps.google.com'
    },
    {
      id: 7,
      categoria: 'Infantil',
      rival: 'CV Estudiantes',
      fecha: 'Sábado 28 Diciembre',
      hora: '09:30',
      ubicacion: 'Polideportivo Estudiantes',
      linkUbicacion: 'https://maps.google.com'
    },
    {
      id: 8,
      categoria: 'Cadete',
      rival: 'Club Voleibol Norte',
      fecha: 'Sábado 28 Diciembre',
      hora: '11:00',
      ubicacion: 'Pabellón Norte',
      linkUbicacion: 'https://maps.google.com'
    },
    {
      id: 15,
      categoria: 'Juvenil',
      rival: 'CV Titanes',
      fecha: 'Sábado 28 Diciembre',
      hora: '17:30',
      ubicacion: 'Polideportivo Central',
      linkUbicacion: 'https://maps.google.com'
    }
  ];

  // Agrupar próximos partidos por fecha
  const proximosPartidosAgrupados = proximosPartidos.reduce((acc, partido) => {
    const fecha = partido.fecha;
    if (!acc[fecha]) {
      acc[fecha] = [];
    }
    acc[fecha].push(partido);
    return acc;
  }, {} as Record<string, Partido[]>);

  // Ordenar partidos dentro de cada grupo por categoría (Infantil, Cadete, Juvenil)
  const ordenCategorias = { 'Infantil': 0, 'Cadete': 1, 'Juvenil': 2 };
  Object.keys(proximosPartidosAgrupados).forEach(fecha => {
    proximosPartidosAgrupados[fecha].sort((a, b) => {
      return ordenCategorias[a.categoria as keyof typeof ordenCategorias] - ordenCategorias[b.categoria as keyof typeof ordenCategorias];
    });
  });

  // Partidos pasados
  const partidosPasados: Partido[] = [
    {
      id: 9,
      categoria: 'Infantil',
      rival: 'CV Águilas',
      fecha: 'Sábado 7 Diciembre',
      marcador: { local: 3, visitante: 1 }
    },
    {
      id: 10,
      categoria: 'Cadete',
      rival: 'Voleibol Central',
      fecha: 'Sábado 7 Diciembre',
      marcador: { local: 2, visitante: 3 }
    },
    {
      id: 11,
      categoria: 'Juvenil',
      rival: 'AD Deportivo',
      fecha: 'Sábado 7 Diciembre',
      marcador: { local: 3, visitante: 0 }
    },
    {
      id: 12,
      categoria: 'Infantil',
      rival: 'CV Victoria',
      fecha: 'Sábado 30 Noviembre',
      marcador: { local: 1, visitante: 3 }
    },
    {
      id: 13,
      categoria: 'Cadete',
      rival: 'Club Voleibol Sur',
      fecha: 'Sábado 30 Noviembre',
      marcador: { local: 3, visitante: 2 }
    },
    {
      id: 14,
      categoria: 'Juvenil',
      rival: 'CV Campeones',
      fecha: 'Sábado 30 Noviembre',
      marcador: { local: 0, visitante: 3 }
    }
  ];

  // Agrupar partidos pasados por fecha
  const partidosPasadosAgrupados = partidosPasados.reduce((acc, partido) => {
    const fecha = partido.fecha;
    if (!acc[fecha]) {
      acc[fecha] = [];
    }
    acc[fecha].push(partido);
    return acc;
  }, {} as Record<string, Partido[]>);

  // Ordenar partidos pasados dentro de cada grupo por categoría
  Object.keys(partidosPasadosAgrupados).forEach(fecha => {
    partidosPasadosAgrupados[fecha].sort((a, b) => {
      return ordenCategorias[a.categoria as keyof typeof ordenCategorias] - ordenCategorias[b.categoria as keyof typeof ordenCategorias];
    });
  });

  return (
    <div className="min-h-screen bg-gray-950 py-4 md:py-8 px-3 md:px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl mb-2 text-slate-200">
            Clara Campoamor
          </h1>
          <p className="text-sm md:text-base text-gray-400">Calendario</p>
        </div>

        {/* Pestañas */}
        <div className="flex gap-2 mb-6 md:mb-8 justify-center">
          <button
            onClick={() => setTabActiva('proximos')}
            className={`px-4 md:px-6 py-2 md:py-3 rounded-lg transition-all text-sm md:text-base ${
              tabActiva === 'proximos'
                ? 'bg-blue-800 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            Próximos Partidos
          </button>
          <button
            onClick={() => setTabActiva('pasados')}
            className={`px-4 md:px-6 py-2 md:py-3 rounded-lg transition-all text-sm md:text-base ${
              tabActiva === 'pasados'
                ? 'bg-blue-800 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            Partidos Pasados
          </button>
        </div>

        {/* Contenido según la pestaña activa */}
        {tabActiva === 'proximos' ? (
          <>
            {/* Partidos de Este Fin de Semana - Grande */}
            <div className="mb-12 md:mb-16">
              <h2 className="text-xl md:text-2xl mb-4 md:mb-6 text-slate-300">
                Este Fin de Semana
              </h2>
              <div className="bg-gray-900 border border-slate-700 rounded-2xl p-4 md:p-8 shadow-lg">
                {partidosEsteFinde.map((partido, index) => (
                  <div key={partido.id}>
                    <div className="py-4 md:py-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-6">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-3">
                            <span className={`px-3 py-1 ${getCategoriaColor(partido.categoria)} rounded-full text-xs md:text-sm`}>
                              {partido.categoria}
                            </span>
                            <span className="text-lg md:text-2xl text-white">
                              vs {partido.rival}
                            </span>
                          </div>
                          
                          <div className="flex flex-col gap-2 text-sm md:text-base text-gray-300 ml-1">
                            <div className="flex items-center gap-2">
                              <span className="text-slate-400">📅</span>
                              <span>{partido.fecha} · {partido.hora}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                              <span>{partido.ubicacion}</span>
                            </div>
                          </div>
                        </div>

                        <a
                          href={partido.linkUbicacion}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 md:px-6 py-2 md:py-3 bg-blue-800 hover:bg-blue-700 rounded-lg transition-all text-sm md:text-base text-center"
                        >
                          Ver Ubicación
                        </a>
                      </div>
                    </div>
                    
                    {index < partidosEsteFinde.length - 1 && (
                      <div className="border-t border-gray-800"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Próximos Partidos - Más Pequeños */}
            <div>
              <h2 className="text-lg md:text-xl mb-4 md:mb-6 text-slate-300">
                Próximos Partidos
              </h2>
              <div className="space-y-6 md:space-y-8">
                {Object.entries(proximosPartidosAgrupados).map(([fecha, partidos]) => (
                  <div key={fecha}>
                    <h3 className="text-xs md:text-sm text-gray-400 mb-3">{fecha}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                      {partidos.map((partido) => (
                        <div
                          key={partido.id}
                          className="bg-gray-900/50 border border-slate-700 rounded-xl p-4 md:p-5 hover:border-slate-600 transition-all cursor-pointer group"
                        >
                          <div className="mb-3">
                            <span className={`px-2 py-1 rounded text-xs ${getCategoriaColor(partido.categoria)}`}>
                              {partido.categoria}
                            </span>
                          </div>
                          
                          <div className="mb-3">
                            <p className="text-sm md:text-base text-white mb-1">vs {partido.rival}</p>
                            <p className="text-xs md:text-sm text-gray-400">{partido.hora}</p>
                          </div>

                          <button
                            onClick={() => setPartidoSeleccionado(partido)}
                            className="w-full flex items-center justify-between px-3 md:px-4 py-2 bg-gray-800/50 hover:bg-slate-700 border border-slate-700 rounded-lg transition-all text-xs md:text-sm"
                          >
                            <span className="text-slate-300">Ver más datos</span>
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* Vista de Partidos Pasados */
          <div>
            <h2 className="text-xl md:text-2xl mb-4 md:mb-6 text-slate-300">
              Resultados Anteriores
            </h2>
            <div className="space-y-6 md:space-y-8">
              {Object.entries(partidosPasadosAgrupados).map(([fecha, partidos]) => (
                <div key={fecha}>
                  <h3 className="text-xs md:text-sm text-gray-400 mb-3">{fecha}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                    {partidos.map((partido) => (
                      <div
                        key={partido.id}
                        className="bg-gray-900/50 border border-slate-700 rounded-xl p-4 md:p-5 hover:border-slate-600 transition-all"
                      >
                        <div className="mb-4">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`px-2 py-1 rounded text-xs ${getCategoriaColor(partido.categoria)}`}>
                              {partido.categoria}
                            </span>
                            <p className="text-sm md:text-base text-white">vs {partido.rival}</p>
                          </div>
                        </div>

                        {partido.marcador && (
                          <div className="flex items-center justify-center gap-4 p-3 bg-gray-800/50 rounded-lg">
                            <div className="text-center w-full">
                              <p className={`text-xs md:text-sm mb-2 ${partido.marcador.local > partido.marcador.visitante ? 'text-green-400' : 'text-red-400'}`}>
                                {partido.marcador.local > partido.marcador.visitante ? 'Ganado' : 'Perdido'}
                              </p>
                              <div className="flex items-center justify-center gap-4">
                                <p className={`text-xl md:text-2xl ${partido.marcador.local > partido.marcador.visitante ? 'text-green-400' : 'text-white'}`}>
                                  {partido.marcador.local}
                                </p>
                                <span className="text-gray-600">-</span>
                                <p className={`text-xl md:text-2xl ${partido.marcador.visitante > partido.marcador.local ? 'text-red-400' : 'text-white'}`}>
                                  {partido.marcador.visitante}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal de Detalles */}
      {partidoSeleccionado && (
        <PartidoDetalle
          partido={partidoSeleccionado}
          onClose={() => setPartidoSeleccionado(null)}
        />
      )}
    </div>
  );
}

export default App;