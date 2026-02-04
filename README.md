# VetCerca - Plataforma de Atención Veterinaria

VetCerca es una plataforma web que conecta a dueños de animales (mascotas y animales de producción) con veterinarios, priorizando la simplicidad, la claridad y el acceso inmediato.

## Stack Tecnológico

- **Framework**: Next.js 15 (App Router)
- **Lenguaje**: TypeScript (strict mode)
- **Base de Datos**: PostgreSQL con Prisma ORM
- **Autenticación**: Better Auth
- **Estilos**: Tailwind CSS v4
- **Validación**: Zod
- **Formularios**: React Hook Form

## Prerequisitos

- Node.js 22+ 
- PostgreSQL database
- npm

## Instalación

1. Clonar el repositorio:
```bash
git clone <repository-url>
cd vetcerca
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
```bash
cp .env.example .env.local
```

Edita `.env.local` y configura:
- `DATABASE_URL`: URL de conexión a PostgreSQL
- `BETTER_AUTH_SECRET`: Genera con `openssl rand -base64 32`
- `BETTER_AUTH_URL`: URL de la aplicación (http://localhost:3000 en desarrollo)

4. Generar el cliente de Prisma y crear la base de datos:
```bash
npm run db:generate
npm run db:push
```

5. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Equipo

Desarrollado con ❤️ para conectar veterinarios con dueños de animales en zonas urbanas y rurales.
