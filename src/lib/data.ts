import type { Location, User, Equipment, Call } from './types';

export const locations: Location[] = [
  { id: 'loc-1', name: 'Unidade Centro', imageUrl: 'https://placehold.co/600x400.png' },
  { id: 'loc-2', name: 'Unidade Zona Sul', imageUrl: 'https://placehold.co/600x400.png' },
  { id: 'loc-3', name: 'Unidade Leste', imageUrl: 'https://placehold.co/600x400.png' },
];

export const users: User[] = [
  { id: 'user-1', name: 'Ana Silva', avatarUrl: 'https://placehold.co/100x100.png' },
  { id: 'user-2', name: 'Bruno Costa', avatarUrl: 'https://placehold.co/100x100.png' },
  { id: 'user-3', name: 'Carla Dias', avatarUrl: 'https://placehold.co/100x100.png' },
];

export const equipment: Equipment[] = [
  { id: 'eq-1', name: 'Esteira R1', locationId: 'loc-1' },
  { id: 'eq-2', name: 'Bicicleta Ergométrica B2', locationId: 'loc-1' },
  { id: 'eq-3', name: 'Leg Press LP-500', locationId: 'loc-1' },
  { id: 'eq-4', name: 'Esteira R2', locationId: 'loc-2' },
  { id: 'eq-5', name: 'Crossover CS-10', locationId: 'loc-2' },
  { id: 'eq-6', name: 'Supino Inclinado SI-30', locationId: 'loc-3' },
];

export const calls: Call[] = [
  {
    id: 'call-1',
    equipmentId: 'eq-1',
    problemDescription: 'Painel não liga e esteira faz barulho estranho ao ser iniciada.',
    mediaUrls: [],
    priority: 'Urgente',
    status: 'Aberto',
    responsibleId: 'user-1',
    createdAt: new Date(new Date().setDate(new Date().getDate() - 1)),
    updatedAt: new Date(new Date().setDate(new Date().getDate() - 1)),
  },
  {
    id: 'call-2',
    equipmentId: 'eq-5',
    problemDescription: 'Cabo de aço desfiando no lado esquerdo.',
    mediaUrls: [],
    priority: 'Alta',
    status: 'Em Andamento',
    responsibleId: 'user-2',
    createdAt: new Date(new Date().setDate(new Date().getDate() - 3)),
    updatedAt: new Date(new Date().setDate(new Date().getDate() - 2)),
  },
  {
    id: 'call-3',
    equipmentId: 'eq-2',
    problemDescription: 'Pedal está solto, fazendo barulho e com risco de soltar.',
    mediaUrls: [],
    priority: 'Média',
    status: 'Aberto',
    createdAt: new Date(new Date().setDate(new Date().getDate() - 5)),
    updatedAt: new Date(new Date().setDate(new Date().getDate() - 5)),
  },
  {
    id: 'call-4',
    equipmentId: 'eq-6',
    problemDescription: 'Estofado do banco rasgado.',
    mediaUrls: [],
    priority: 'Baixa',
    status: 'Pendente',
    createdAt: new Date(new Date().setDate(new Date().getDate() - 10)),
    updatedAt: new Date(new Date().setDate(new Date().getDate() - 4)),
  },
];
