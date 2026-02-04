import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getConsultationsForMap } from '@/features/consultations/services/map.service';
import { MapContainer } from '@/features/map';
import { MapLegend } from '@/features/map/components/MapLegend';

export const metadata = {
  title: 'Mapa de Consultas | VetCerca',
  description: 'Vista de mapa con todas las consultas veterinarias',
};

export default async function MapPage() {
  let session;
  
  try {
    session = await auth.api.getSession({
      headers: await headers(),
    });
  } catch (error) {
    console.error('Failed to get session:', error);
    redirect('/login');
  }

  if (!session) {
    redirect('/login');
  }

  // Get all consultations with GPS coordinates
  // TODO: Filter by vet role when Better Auth role field is configured
  const consultations = await getConsultationsForMap();

  return (
    <div className="flex h-full flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Mapa de Consultas</h1>
        <p className="mt-2 text-gray-600">
          Visualiza todas las consultas con ubicación GPS
        </p>
      </div>

      {consultations.length === 0 ? (
        <div className="flex h-[600px] items-center justify-center rounded-lg border border-gray-200 bg-white shadow-sm">
          <div className="text-center">
            <p className="text-lg font-medium text-gray-900">
              No hay consultas con ubicación
            </p>
            <p className="mt-2 text-sm text-gray-600">
              Las consultas con coordenadas GPS aparecerán aquí
            </p>
          </div>
        </div>
      ) : (
        <div className="relative h-[600px] rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden">
          <MapContainer consultations={consultations} />
          <MapLegend />
        </div>
      )}

      <div className="mt-4 rounded-lg bg-blue-50 p-4">
        <h3 className="font-medium text-blue-900">💡 Tip</h3>
        <p className="mt-1 text-sm text-blue-800">
          Haz clic en los marcadores para ver los detalles de cada consulta. Los
          colores indican la prioridad: rojo para emergencias, naranja para alta,
          amarillo para media y verde para baja.
        </p>
      </div>
    </div>
  );
}
