import Link from 'next/link';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getConsultationsByOwner } from '@/features/consultations/services/consultation.service';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { priorityLabels, priorityColors, statusLabels, statusColors } from '@/schemas/consultation.schema';
import { formatDateTime } from '@/lib/utils';

export default async function ConsultationsPage() {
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

  // Get consultations for the current user (owner view)
  // TODO: Add veterinarian view when Better Auth role field is properly configured
  const consultations = await getConsultationsByOwner(session.user.id);

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Consultas</h1>
          <p className="mt-2 text-gray-600">
            Tus solicitudes de atención veterinaria
          </p>
        </div>
        <Link href="/dashboard/consultations/new">
          <Button size="lg">+ Nueva Consulta</Button>
        </Link>
      </div>

      {consultations.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="mb-4 text-lg text-gray-600">
              Aún no has creado ninguna consulta
            </p>
            <Link href="/dashboard/consultations/new">
              <Button>Crear mi primera consulta</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {consultations.map((consultation) => (
            <Card key={consultation.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <CardTitle>
                        {consultation.animal.name}
                      </CardTitle>
                      <Badge className={priorityColors[consultation.priority]}>
                        {priorityLabels[consultation.priority]}
                      </Badge>
                      <Badge className={statusColors[consultation.status]}>
                        {statusLabels[consultation.status]}
                      </Badge>
                    </div>
                    <CardDescription className="mt-1">
                      {consultation.vet
                        ? `Veterinario: ${consultation.vet.name}`
                        : 'Sin veterinario asignado'}
                    </CardDescription>
                  </div>
                  <span className="text-sm text-gray-500">
                    {formatDateTime(consultation.createdAt)}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-gray-700 line-clamp-2">
                  {consultation.description}
                </p>
                {consultation.location && (
                  <div className="mb-4 rounded-lg bg-gray-50 p-3 text-sm">
                    <p className="font-medium text-gray-700">Ubicación:</p>
                    {consultation.location.description && (
                      <p className="text-gray-600">{consultation.location.description}</p>
                    )}
                    {consultation.location.latitude && consultation.location.longitude && (
                      <p className="text-gray-500 text-xs mt-1">
                        Coordenadas: {consultation.location.latitude.toFixed(6)}, {consultation.location.longitude.toFixed(6)}
                      </p>
                    )}
                  </div>
                )}
                <Link href={`/dashboard/consultations/${consultation.id}`}>
                  <Button variant="outline" className="w-full">
                    Ver Detalles
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
