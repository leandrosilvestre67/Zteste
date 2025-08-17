'use client';
import { useState, useMemo } from 'react';
import type { Call, Equipment, Location, User, CallStatus, CallPriority } from '@/lib/types';
import { PageHeader } from '../page-header';
import { Button } from '../ui/button';
import { PlusCircle, MoreHorizontal } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { format, formatDistanceToNowStrict } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { NewCallDialog } from './new-call-dialog';
import { saveCall } from '@/lib/db';

type CallsViewProps = {
  initialCalls: Call[];
  equipment: Equipment[];
  locations: Location[];
  users: User[];
};

const priorityVariant: Record<CallPriority, 'destructive' | 'secondary' | 'default' | 'outline'> = {
    'Urgente': 'destructive',
    'Alta': 'secondary',
    'Média': 'default',
    'Baixa': 'outline'
}

const statusVariant: Record<CallStatus, 'destructive' | 'secondary' | 'default' | 'outline'> = {
    'Aberto': 'destructive',
    'Em Andamento': 'default',
    'Pendente': 'secondary',
    'Resolvido': 'outline',
    'Fechado': 'outline'
}

export function CallsView({ initialCalls, equipment, locations, users }: CallsViewProps) {
  const [calls, setCalls] = useState(initialCalls);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [filters, setFilters] = useState<{ status?: CallStatus, priority?: CallPriority }>({});
  const [sort, setSort] = useState<'date' | 'priority'>('date');

  const getEquipmentInfo = (equipmentId: string) => {
    return equipment.find((e) => e.id === equipmentId);
  };
  
  const filteredAndSortedCalls = useMemo(() => {
    let filtered = calls;
    if (filters.status) {
        filtered = filtered.filter(call => call.status === filters.status);
    }
    if (filters.priority) {
        filtered = filtered.filter(call => call.priority === filters.priority);
    }

    const priorityOrder: Record<CallPriority, number> = { 'Urgente': 4, 'Alta': 3, 'Média': 2, 'Baixa': 1 };
    
    return filtered.sort((a, b) => {
        if (sort === 'priority') {
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        }
        // default sort by date
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [calls, filters, sort]);

  const handleSave = (callData: Omit<Call, 'id' | 'status' | 'mediaUrls' | 'createdAt' | 'updatedAt'> & { locationId: string }) => {
    const newCall = saveCall(callData);
    setCalls(prev => [newCall, ...prev]);
  };

  return (
    <>
      <PageHeader title="Chamados">
        <Button onClick={() => setIsDialogOpen(true)}>
          <PlusCircle />
          Novo Chamado
        </Button>
      </PageHeader>
      <Card className='mb-6'>
        <CardContent className="p-4 flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
                <Select onValueChange={(value) => setFilters(f => ({...f, status: value as CallStatus}))}>
                    <SelectTrigger>
                        <SelectValue placeholder="Filtrar por status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Aberto">Aberto</SelectItem>
                        <SelectItem value="Em Andamento">Em Andamento</SelectItem>
                        <SelectItem value="Pendente">Pendente</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="flex-1">
                <Select onValueChange={(value) => setFilters(f => ({...f, priority: value as CallPriority}))}>
                    <SelectTrigger>
                        <SelectValue placeholder="Filtrar por prioridade" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Urgente">Urgente</SelectItem>
                        <SelectItem value="Alta">Alta</SelectItem>
                        <SelectItem value="Média">Média</SelectItem>
                        <SelectItem value="Baixa">Baixa</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="flex-1">
                <Select onValueChange={(value) => setSort(value as 'date' | 'priority')} defaultValue="date">
                    <SelectTrigger>
                        <SelectValue placeholder="Ordenar por" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="date">Mais recentes</SelectItem>
                        <SelectItem value="priority">Prioridade</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Equipamento</TableHead>
                  <TableHead>Prioridade</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Data de Abertura</TableHead>
                  <TableHead>Tempo Aberto</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAndSortedCalls.map((call) => (
                  <TableRow key={call.id}>
                    <TableCell className="font-medium">{getEquipmentInfo(call.equipmentId)?.name}</TableCell>
                    <TableCell><Badge variant={priorityVariant[call.priority]}>{call.priority}</Badge></TableCell>
                    <TableCell><Badge variant={statusVariant[call.status]}>{call.status}</Badge></TableCell>
                    <TableCell>{format(new Date(call.createdAt), 'dd/MM/yyyy')}</TableCell>
                    <TableCell>{formatDistanceToNowStrict(new Date(call.createdAt), { locale: ptBR, addSuffix: false })}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon"><MoreHorizontal className="h-5 w-5" /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Ver Detalhes</DropdownMenuItem>
                          <DropdownMenuItem>Editar</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
      <NewCallDialog 
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        locations={locations}
        equipment={equipment}
        users={users}
        onSave={handleSave}
      />
    </>
  );
}
