import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-2xl font-bold text-green-600">VetCerca</h1>
          <div className="flex gap-4">
            <Link href="/login">
              <Button variant="ghost">Iniciar Sesión</Button>
            </Link>
            <Link href="/register">
              <Button>Registrarse</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="container mx-auto px-4 py-20 text-center">
          <h2 className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl">
            Atención Veterinaria Cercana y Confiable
          </h2>
          <p className="mb-8 text-xl text-gray-600 md:text-2xl">
            Conectamos dueños de animales con veterinarios profesionales de forma simple y rápida
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/register">
              <Button size="lg">Comenzar Ahora</Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">
                Ya tengo cuenta
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-gray-50 py-20">
          <div className="container mx-auto px-4">
            <h3 className="mb-12 text-center text-3xl font-bold text-gray-900">
              ¿Por qué VetCerca?
            </h3>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-xl bg-white p-6 shadow-sm">
                <div className="mb-4 text-4xl">🐄</div>
                <h4 className="mb-2 text-xl font-semibold">Para Todo Tipo de Animales</h4>
                <p className="text-gray-600">
                  Desde mascotas hasta animales de producción. Atención especializada para cada necesidad.
                </p>
              </div>
              <div className="rounded-xl bg-white p-6 shadow-sm">
                <div className="mb-4 text-4xl">📍</div>
                <h4 className="mb-2 text-xl font-semibold">Ubicación Flexible</h4>
                <p className="text-gray-600">
                  Funciona en zonas urbanas y rurales. Comparte tu ubicación fácilmente, incluso sin dirección exacta.
                </p>
              </div>
              <div className="mb-4 rounded-xl bg-white p-6 shadow-sm">
                <div className="mb-4 text-4xl">⚡</div>
                <h4 className="mb-2 text-xl font-semibold">Rápido y Simple</h4>
                <p className="text-gray-600">
                  Crea una consulta en minutos. Recibe atención profesional cuando más lo necesitas.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>&copy; 2026 VetCerca. Atención veterinaria cercana, simple y humana.</p>
        </div>
      </footer>
    </div>
  );
}
