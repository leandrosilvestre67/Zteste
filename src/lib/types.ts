export type Location = {
  id: string;
  name: string;
  imageUrl: string;
};

export type Equipment = {
  id:string;
  name: string;
  locationId: string;
};

export type User = {
  id: string;
  name: string;
  avatarUrl: string;
};

export type CallPriority = 'Baixa' | 'Média' | 'Alta' | 'Urgente';
export type CallStatus = 'Aberto' | 'Em Andamento' | 'Pendente' | 'Resolvido' | 'Fechado';

export type Call = {
  id: string;
  equipmentId: string;
  problemDescription: string;
  mediaUrls: string[];
  priority: CallPriority;
  status: CallStatus;
  responsibleId?: string;
  createdAt: Date;
  updatedAt: Date;
};
