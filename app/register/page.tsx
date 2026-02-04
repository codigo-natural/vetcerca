'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError('');

    const formData = new FormData(event.currentTarget);
    const email = formData.get('email') as string;
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;
    const password = formData.get('password') as string;
    const role = formData.get('role') as string;

    try {
      const response = await fetch('/api/auth/sign-up/email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          name,
          phone,
          password,
          role,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Error al crear la cuenta');
      }

      router.push('/dashboard/animals');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al registrarse');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Crear Cuenta</CardTitle>
        <CardDescription>Completa tus datos para comenzar</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {error && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}
          <Input
            label="Nombre Completo"
            name="name"
            type="text"
            placeholder="Juan Pérez"
            required
            autoComplete="name"
          />
          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="ejemplo@correo.com"
            autoComplete="email"
          />
          <Input
            label="Teléfono"
            name="phone"
            type="tel"
            placeholder="+573001234567"
            required
            autoComplete="tel"
            helperText="Incluye el código de país (ej: +57)"
          />
          <Input
            label="Contraseña"
            name="password"
            type="password"
            placeholder="••••••••"
            required
            autoComplete="new-password"
            helperText="Mínimo 8 caracteres"
          />
          <Select
            label="Tipo de Usuario"
            name="role"
            required
            options={[
              { value: 'USER', label: 'Dueño de Animal' },
              { value: 'VET', label: 'Veterinario' },
            ]}
          />
        </CardContent>
        <CardFooter className="flex-col space-y-4">
          <Button type="submit" className="w-full" isLoading={isLoading}>
            Crear Cuenta
          </Button>
          <p className="text-center text-sm text-gray-600">
            ¿Ya tienes cuenta?{' '}
            <Link href="/login" className="font-medium text-green-600 hover:underline">
              Inicia sesión aquí
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}
