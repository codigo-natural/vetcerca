# Database Seeding

Este directorio contiene el script de seed para poblar la base de datos con datos de prueba.

## Datos Generados

El script `seed.ts` crea:

### 👥 Usuarios (6 total)

**Dueños (4):**
- Juan Pérez (juan.perez@example.com)
- María García (maria.garcia@example.com)
- Carlos Rodríguez (carlos.rodriguez@example.com)
- Ana Martínez (ana.martinez@example.com)

**Veterinarios (2):**
- Dr. Luis López (dr.lopez@vetcerca.com)
- Dra. Patricia Sánchez (dra.sanchez@vetcerca.com)

### 🐄 Animales (~16)

Cada dueño tiene entre 3-6 animales de diferentes especies:
- Bovinos, Porcinos, Caprinos, Ovinos
- Equinos, Caninos, Felinos

Con datos realistas:
- Nombres comunes por especie
- Razas típicas de Colombia
- Edades entre 0-5 años
- Pesos variables según especie

### 📍 Consultas con Ubicaciones (~10)

60% de los animales tienen consultas con:

**Ubicaciones en Colombia:**
- Bogotá y alrededores (Usaquén, Chapinero, Chía, Zipaquirá)
- Medellín y alrededores (El Poblado, Envigado, Bello)
- Cali y alrededores (Granada, Jamundí)
- Zonas rurales (Villavicencio, Tunja, Cúcuta, Cartagena, Pasto, Manizales)

**Características:**
- Coordenadas GPS reales con variación aleatoria
- Prioridades: Baja, Media, Alta, Emergencia
- Estados: Pendiente, Asignada, En Proceso, Resuelta
- Descripciones realistas de problemas veterinarios
- Zonas: Urbana, Pueblo, Rural, Remota
- Descripciones de ubicación para zonas rurales

## Cómo Ejecutar

### Opción 1: Usando npm script
```bash
npm run db:seed
```

### Opción 2: Directamente con tsx
```bash
npx tsx prisma/seed.ts
```

### Opción 3: Con Prisma CLI
```bash
npx prisma db seed
```

## Notas Importantes

⚠️ **El seed limpia todos los datos existentes** antes de crear nuevos datos.

Los datos incluyen:
- ✅ Usuarios sin contraseñas (solo para visualización)
- ✅ Animales con datos realistas
- ✅ Consultas con ubicaciones GPS
- ✅ Variedad de prioridades y estados
- ✅ Distribución geográfica por Colombia

## Visualización en el Mapa

Después de ejecutar el seed:

1. Inicia el servidor: `npm run dev`
2. Navega a: `http://localhost:3000/dashboard/map`
3. Verás ~10 marcadores distribuidos por Colombia
4. Los colores indican la prioridad:
   - 🔴 Rojo: Emergencia
   - 🟠 Naranja: Alta
   - 🟡 Amarillo: Media
   - 🟢 Verde: Baja

## Personalización

Para modificar los datos generados, edita `seed.ts`:

- `COLOMBIA_LOCATIONS`: Agregar más ubicaciones
- `ANIMAL_NAMES`: Personalizar nombres de animales
- `BREEDS`: Agregar razas específicas
- `CONSULTATION_DESCRIPTIONS`: Nuevos casos veterinarios
- `RURAL_DESCRIPTIONS`: Descripciones de ubicaciones rurales

## Troubleshooting

Si el seed falla:

1. Verifica que la base de datos esté corriendo
2. Verifica que `DATABASE_URL` esté configurado en `.env.local`
3. Ejecuta `npx prisma generate` para regenerar el cliente
4. Ejecuta `npx prisma db push` para sincronizar el schema
