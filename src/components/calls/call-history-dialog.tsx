
'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { Call, Equipment, User, CallPriority, CallStatus } from '@/lib/types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ScrollArea } from '../ui/scroll-area';

type CallHistoryDialogProps = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  equipment: Equipment | null;
  calls: Call[];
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

export function CallHistoryDialog({ isOpen, setIsOpen, equipment, calls, users }: CallHistoryDialogProps) {
  if (!equipment) return null;

  const getUserName = (userId?: string) => {
    if(!userId) return 'Não atribuído';
    return users.find(u => u.id === userId)?.name ?? 'Não atribuído';
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Histórico de Chamados: {equipment.name}</DialogTitle>
        </DialogHeader>
        <ScrollArea className="flex-1 -mx-6">
            <div className="px-6">
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Data</TableHead>
                        <TableHead>Problema</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Prioridade</TableHead>
                        <TableHead>Responsável</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {calls.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center h-24">Nenhum chamado encontrado para este equipamento.</TableCell>
                            </TableRow>
                        )}
                        {calls.map((call) => (
                        <TableRow key={call.id}>
                            <TableCell className="font-medium whitespace-nowrap">{format(new Date(call.createdAt), "dd/MM/yyyy")}</TableCell>
                            <TableCell className="max-w-xs truncate">{call.problemDescription}</TableCell>
                            <TableCell><Badge variant={statusVariant[call.status]}>{call.status}</Badge></TableCell>
                            <TableCell><Badge variant={priorityVariant[call.priority]}>{call.priority}</Badge></TableCell>
                            <TableCell>{getUserName(call.responsibleId)}</TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </ScrollArea>
        <DialogFooter className="pt-4">
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Fechar
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
