import Link from 'next/link';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getAnimalsByOwner } from '@/features/animals/services/animal.service';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { speciesLabels, genderLabels } from '@/schemas/animal.schema';
import { calculateAge } from '@/lib/utils';

export default async function AnimalsPage() {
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

  const animals = await getAnimalsByOwner(session.user.id);

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mis Animales</h1>
          <p className="mt-2 text-gray-600">
            Gestiona la información de tus animales
          </p>
        </div>
        <Link href="/dashboard/animals/new">
          <Button size="lg">+ Agregar Animal</Button>
        </Link>
      </div>

      {animals.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="mb-4 text-lg text-gray-600">
              Aún no has registrado ningún animal
            </p>
            <Link href="/dashboard/animals/new">
              <Button>Registrar mi primer animal</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {animals.map((animal) => (
            <Card key={animal.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{animal.name}</CardTitle>
                    <CardDescription>
                      {speciesLabels[animal.species]}
                    </CardDescription>
                  </div>
                  <Badge variant="info">
                    {animal.gender ? genderLabels[animal.gender] : 'N/A'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  {animal.breed && (
                    <p className="text-gray-600">
                      <span className="font-medium">Raza:</span> {animal.breed}
                    </p>
                  )}
                  {animal.birthDate && (
                    <p className="text-gray-600">
                      <span className="font-medium">Edad:</span>{' '}
                      {calculateAge(animal.birthDate)}
                    </p>
                  )}
                  {animal.weight && (
                    <p className="text-gray-600">
                      <span className="font-medium">Peso:</span> {animal.weight} kg
                    </p>
                  )}
                </div>
                <div className="mt-4 flex gap-2">
                  <Link href={`/dashboard/animals/${animal.id}`} className="flex-1">
                    <Button variant="outline" className="w-full">
                      Ver Detalles
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
