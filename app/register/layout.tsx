export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-green-600">VetCerca</h1>
          <p className="mt-2 text-gray-600">Atención veterinaria cercana</p>
        </div>
        {children}
      </div>
    </div>
  );
}
