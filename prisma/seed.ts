import { PrismaClient } from '@prisma/client';
import type {
  Role,
  Species,
  Gender,
  Priority,
  ConsultationStatus,
  LocationPrecision,
  ZoneType,
} from '@prisma/client';

const prisma = new PrismaClient();

// Coordenadas de diferentes regiones de Colombia
const COLOMBIA_LOCATIONS = [
  // Bogotá y alrededores
  { lat: 4.710989, lng: -74.072092, name: 'Bogotá - Usaquén', zone: 'URBANA' as ZoneType },
  { lat: 4.624335, lng: -74.063644, name: 'Bogotá - Chapinero', zone: 'URBANA' as ZoneType },
  { lat: 4.598056, lng: -74.075833, name: 'Bogotá - Centro', zone: 'URBANA' as ZoneType },
  { lat: 4.689722, lng: -74.055556, name: 'Chía', zone: 'PUEBLO' as ZoneType },
  { lat: 4.815556, lng: -74.036111, name: 'Zipaquirá', zone: 'PUEBLO' as ZoneType },
  
  // Medellín y alrededores
  { lat: 6.244203, lng: -75.581212, name: 'Medellín - El Poblado', zone: 'URBANA' as ZoneType },
  { lat: 6.230833, lng: -75.590553, name: 'Medellín - Laureles', zone: 'URBANA' as ZoneType },
  { lat: 6.169278, lng: -75.597583, name: 'Envigado', zone: 'URBANA' as ZoneType },
  { lat: 6.152222, lng: -75.613889, name: 'Sabaneta', zone: 'PUEBLO' as ZoneType },
  { lat: 6.291389, lng: -75.562222, name: 'Bello', zone: 'URBANA' as ZoneType },
  
  // Cali y alrededores
  { lat: 3.451647, lng: -76.531985, name: 'Cali - Granada', zone: 'URBANA' as ZoneType },
  { lat: 3.420556, lng: -76.522222, name: 'Cali - Sur', zone: 'URBANA' as ZoneType },
  { lat: 3.373333, lng: -76.533333, name: 'Jamundí', zone: 'PUEBLO' as ZoneType },
  
  // Zonas rurales
  { lat: 4.523889, lng: -73.358056, name: 'Villavicencio - Rural', zone: 'RURAL' as ZoneType },
  { lat: 5.535278, lng: -73.367778, name: 'Tunja - Rural', zone: 'RURAL' as ZoneType },
  { lat: 7.893889, lng: -72.507778, name: 'Cúcuta - Rural', zone: 'RURAL' as ZoneType },
  { lat: 10.391111, lng: -75.479444, name: 'Cartagena - Rural', zone: 'RURAL' as ZoneType },
  { lat: 1.214722, lng: -77.278056, name: 'Pasto - Rural', zone: 'REMOTA' as ZoneType },
  { lat: 5.069722, lng: -75.517222, name: 'Manizales - Rural', zone: 'RURAL' as ZoneType },
  { lat: 4.142222, lng: -73.626667, name: 'Acacías - Finca', zone: 'REMOTA' as ZoneType },
];

// Nombres de animales comunes
const ANIMAL_NAMES = {
  BOVINO: ['Manchita', 'Lucero', 'Estrella', 'Canela', 'Negrito', 'Palomo', 'Reina', 'Sultán'],
  PORCINO: ['Rosita', 'Gordo', 'Chanchito', 'Peppa', 'Porky', 'Bacon', 'Jamón'],
  CAPRINO: ['Blanquita', 'Cornudo', 'Saltarín', 'Cabrita', 'Billy', 'Nanny'],
  OVINO: ['Lanita', 'Copito', 'Ovejita', 'Dolly', 'Shaun', 'Pelusa'],
  EQUINO: ['Relámpago', 'Trueno', 'Centella', 'Palomino', 'Tornado', 'Spirit'],
  CANINO: ['Max', 'Luna', 'Rocky', 'Bella', 'Toby', 'Lola', 'Bruno', 'Coco'],
  FELINO: ['Michi', 'Garfield', 'Pelusa', 'Tom', 'Félix', 'Silvestre', 'Nala'],
  OTRO: ['Polly', 'Piolín', 'Bugs', 'Tambor', 'Thumper'],
};

// Razas comunes por especie
const BREEDS = {
  BOVINO: ['Holstein', 'Brahman', 'Normando', 'Cebú', 'Angus', 'Simmental'],
  PORCINO: ['Landrace', 'Yorkshire', 'Duroc', 'Hampshire', 'Pietrain'],
  CAPRINO: ['Saanen', 'Alpina', 'Boer', 'Criolla'],
  OVINO: ['Romney Marsh', 'Corriedale', 'Hampshire Down', 'Criolla'],
  EQUINO: ['Criollo', 'Paso Fino', 'Cuarto de Milla', 'Árabe', 'Pura Sangre'],
  CANINO: ['Labrador', 'Golden Retriever', 'Pastor Alemán', 'Bulldog', 'Beagle', 'Criollo'],
  FELINO: ['Siamés', 'Persa', 'Angora', 'Criollo', 'Maine Coon'],
  OTRO: ['Común'],
};

// Descripciones de consultas realistas
const CONSULTATION_DESCRIPTIONS = [
  'Animal presenta cojera en pata delantera derecha desde hace 3 días',
  'Vaca con mastitis, necesita revisión urgente',
  'Caballo con cólico, no ha comido en 24 horas',
  'Perro con vómito y diarrea, posible intoxicación',
  'Gato con herida en la pata, necesita curación',
  'Ternero recién nacido, necesita vacunación',
  'Cerdo con fiebre alta y pérdida de apetito',
  'Oveja preñada, próxima a parir, necesita revisión',
  'Cabra con problemas respiratorios',
  'Yegua preñada, control prenatal',
  'Perro atropellado, fractura posible',
  'Gato con infección en el ojo',
  'Vaca con retención de placenta post-parto',
  'Ternero con diarrea severa',
  'Caballo con herida profunda en el lomo',
  'Cerda con problemas en el parto',
  'Perro con sarna, necesita tratamiento',
  'Gato desnutrido, encontrado en la calle',
  'Toro agresivo, necesita castración',
  'Vaca con problemas de fertilidad',
];

// Descripciones de ubicaciones rurales
const RURAL_DESCRIPTIONS = [
  'Finca La Esperanza, después del puente de madera, portón azul',
  'Vereda El Carmelo, casa blanca con techo rojo al lado de la escuela',
  'Finca Los Naranjos, 2km después de la bomba de gasolina',
  'Hacienda San José, entrada por el camino de tierra junto al río',
  'Finca El Paraíso, última casa de la vereda, portón verde',
  'Vereda La Palma, casa amarilla frente a la cancha de fútbol',
  'Finca Villa María, después de la curva pronunciada, cerca del eucalipto grande',
  'Hacienda Santa Rosa, entrada por el camino empedrado',
  'Finca El Roble, casa de dos pisos con antena parabólica',
  'Vereda El Cedro, primera casa después del puente colgante',
];

async function main() {
  console.log('🌱 Starting seed...');

  // Limpiar datos existentes
  console.log('🗑️  Cleaning existing data...');
  await prisma.locationMedia.deleteMany();
  await prisma.location.deleteMany();
  await prisma.healthEvent.deleteMany();
  await prisma.consultation.deleteMany();
  await prisma.animal.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  // Crear usuarios
  console.log('👥 Creating users...');
  
  // Dueños
  const owners = await Promise.all([
    prisma.user.create({
      data: {
        email: 'juan.perez@example.com',
        name: 'Juan Pérez',
        phone: '+573001234567',
        role: 'USER' as Role,
        emailVerified: true,
      },
    }),
    prisma.user.create({
      data: {
        email: 'maria.garcia@example.com',
        name: 'María García',
        phone: '+573009876543',
        role: 'USER' as Role,
        emailVerified: true,
      },
    }),
    prisma.user.create({
      data: {
        email: 'carlos.rodriguez@example.com',
        name: 'Carlos Rodríguez',
        phone: '+573005551234',
        role: 'USER' as Role,
        emailVerified: true,
      },
    }),
    prisma.user.create({
      data: {
        email: 'ana.martinez@example.com',
        name: 'Ana Martínez',
        phone: '+573007778888',
        role: 'USER' as Role,
        emailVerified: true,
      },
    }),
  ]);

  // Veterinarios
  const vets = await Promise.all([
    prisma.user.create({
      data: {
        email: 'dr.lopez@vetcerca.com',
        name: 'Dr. Luis López',
        phone: '+573101112222',
        role: 'VET' as Role,
        emailVerified: true,
      },
    }),
    prisma.user.create({
      data: {
        email: 'dra.sanchez@vetcerca.com',
        name: 'Dra. Patricia Sánchez',
        phone: '+573103334444',
        role: 'VET' as Role,
        emailVerified: true,
      },
    }),
  ]);

  console.log(`✅ Created ${owners.length} owners and ${vets.length} vets`);

  // Crear animales
  console.log('🐄 Creating animals...');
  const animals: any[] = [];
  const species: Species[] = ['BOVINO', 'PORCINO', 'CAPRINO', 'OVINO', 'EQUINO', 'CANINO', 'FELINO'];
  const genders: Gender[] = ['MACHO', 'HEMBRA'];

  for (const owner of owners) {
    // Cada dueño tiene entre 3 y 6 animales
    const animalCount = Math.floor(Math.random() * 4) + 3;
    
    for (let i = 0; i < animalCount; i++) {
      const speciesType = species[Math.floor(Math.random() * species.length)];
      const names = ANIMAL_NAMES[speciesType];
      const breeds = BREEDS[speciesType];
      
      const animal = await prisma.animal.create({
        data: {
          name: names[Math.floor(Math.random() * names.length)],
          species: speciesType,
          breed: breeds[Math.floor(Math.random() * breeds.length)],
          gender: genders[Math.floor(Math.random() * genders.length)],
          birthDate: new Date(Date.now() - Math.random() * 5 * 365 * 24 * 60 * 60 * 1000), // 0-5 años
          weight: Math.random() * 500 + 50, // 50-550 kg
          ownerId: owner.id,
        },
      });
      
      animals.push(animal);
    }
  }

  console.log(`✅ Created ${animals.length} animals`);

  // Crear consultas con ubicaciones
  console.log('📍 Creating consultations with locations...');
  const priorities: Priority[] = ['BAJA', 'MEDIA', 'ALTA', 'EMERGENCIA'];
  const statuses: ConsultationStatus[] = ['PENDIENTE', 'ASIGNADA', 'EN_PROCESO', 'RESUELTA'];
  const precisions: LocationPrecision[] = ['GPS_EXACTO', 'APROXIMADO', 'MANUAL', 'REFERENCIA'];

  let consultationCount = 0;

  for (const animal of animals) {
    // 60% de probabilidad de que el animal tenga una consulta
    if (Math.random() < 0.6) {
      const location = COLOMBIA_LOCATIONS[Math.floor(Math.random() * COLOMBIA_LOCATIONS.length)];
      const priority = priorities[Math.floor(Math.random() * priorities.length)];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const precision = precisions[Math.floor(Math.random() * precisions.length)];
      
      // Agregar variación aleatoria a las coordenadas (±0.01 grados)
      const latVariation = (Math.random() - 0.5) * 0.02;
      const lngVariation = (Math.random() - 0.5) * 0.02;
      
      const consultation = await prisma.consultation.create({
        data: {
          description: CONSULTATION_DESCRIPTIONS[Math.floor(Math.random() * CONSULTATION_DESCRIPTIONS.length)],
          status,
          priority,
          animalId: animal.id,
          ownerId: animal.ownerId,
          // Asignar veterinario si el estado no es PENDIENTE
          ...(status !== 'PENDIENTE' && {
            vetId: vets[Math.floor(Math.random() * vets.length)].id,
          }),
          createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Últimos 30 días
        },
      });

      // Crear ubicación
      await prisma.location.create({
        data: {
          label: location.name,
          precision,
          zone: location.zone,
          latitude: location.lat + latVariation,
          longitude: location.lng + lngVariation,
          radiusMeters: location.zone === 'RURAL' || location.zone === 'REMOTA' ? Math.floor(Math.random() * 500) + 100 : null,
          description: location.zone === 'RURAL' || location.zone === 'REMOTA' 
            ? RURAL_DESCRIPTIONS[Math.floor(Math.random() * RURAL_DESCRIPTIONS.length)]
            : null,
          locality: location.name.split(' - ')[0],
          consultationId: consultation.id,
        },
      });

      consultationCount++;
    }
  }

  console.log(`✅ Created ${consultationCount} consultations with locations`);

  // Resumen
  console.log('\n📊 Seed Summary:');
  console.log(`   👥 Users: ${owners.length + vets.length} (${owners.length} owners, ${vets.length} vets)`);
  console.log(`   🐄 Animals: ${animals.length}`);
  console.log(`   📍 Consultations: ${consultationCount}`);
  console.log(`   🗺️  Locations: ${consultationCount}`);
  console.log('\n✨ Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
