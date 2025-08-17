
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
import type { Call, Equipment, Location, User } from '@/lib/types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Badge } from '../ui/badge';
import Image from 'next/image';

type CallDetailsDialogProps = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  call: Call | null;
  equipment?: Equipment;
  location?: Location;
  user?: User;
};

const priorityVariant: Record<Call['priority'], 'destructive' | 'secondary' | 'default' | 'outline'> = {
    'Urgente': 'destructive',
    'Alta': 'secondary',
    'Média': 'default',
    'Baixa': 'outline'
}

const statusVariant: Record<Call['status'], 'destructive' | 'secondary' | 'default' | 'outline'> = {
    'Aberto': 'destructive',
    'Em Andamento': 'default',
    'Pendente': 'secondary',
    'Resolvido': 'outline',
    'Fechado': 'outline'
}

export function CallDetailsDialog({ isOpen, setIsOpen, call, equipment, location, user }: CallDetailsDialogProps) {
  if (!call) return null;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Detalhes do Chamado #{call.id.slice(-6)}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-6 py-4">
            {call.mediaUrls && call.mediaUrls[0] && (
                <div>
                    <h3 className="font-semibold text-muted-foreground mb-2">Imagem do Problema</h3>
                    <Image 
                        src={call.mediaUrls[0]}
                        alt="Imagem do problema"
                        width={800}
                        height={450}
                        className="object-cover rounded-md aspect-video w-full"
                    />
                </div>
            )}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <h3 className="font-semibold text-muted-foreground">Equipamento</h3>
                    <p>{equipment?.name ?? 'N/A'}</p>
                </div>
                 <div>
                    <h3 className="font-semibold text-muted-foreground">Local</h3>
                    <p>{location?.name ?? 'N/A'}</p>
                </div>
            </div>
             <div className="grid grid-cols-2 gap-4">
                <div>
                    <h3 className="font-semibold text-muted-foreground">Status</h3>
                    <p><Badge variant={statusVariant[call.status]}>{call.status}</Badge></p>
                </div>
                 <div>
                    <h3 className="font-semibold text-muted-foreground">Prioridade</h3>
                    <p><Badge variant={priorityVariant[call.priority]}>{call.priority}</Badge></p>
                </div>
            </div>
             <div>
                <h3 className="font-semibold text-muted-foreground">Descrição do Problema</h3>
                <p className="mt-1 text-sm">{call.problemDescription}</p>
            </div>
             <div className="grid grid-cols-2 gap-4">
                <div>
                    <h3 className="font-semibold text-muted-foreground">Responsável</h3>
                    <p>{user?.name ?? 'Não atribuído'}</p>
                </div>
                 <div>
                    <h3 className="font-semibold text-muted-foreground">Data de Abertura</h3>
                    <p>{format(new Date(call.createdAt), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}</p>
                </div>
            </div>
            
        </div>
        <DialogFooter>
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
