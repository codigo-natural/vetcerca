import Link from 'next/link';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/dashboard/animals">
            <h1 className="text-2xl font-bold text-green-600">VetCerca</h1>
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="/dashboard/animals"
              className="text-gray-700 hover:text-green-600"
            >
              Mis Animales
            </Link>
            <Link
              href="/dashboard/consultations"
              className="text-gray-700 hover:text-green-600"
            >
              Consultas
            </Link>
            <Link
              href="/dashboard/map"
              className="text-gray-700 hover:text-green-600"
            >
              Mapa
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">{session.user.name}</span>
              <form action="/api/auth/sign-out" method="POST">
                <button
                  type="submit"
                  className="text-sm text-gray-600 hover:text-red-600"
                >
                  Salir
                </button>
              </form>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-gray-50">
        <div className="container mx-auto px-4 py-8">{children}</div>
      </main>
    </div>
  );
}
