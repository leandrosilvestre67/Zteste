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
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { Equipment, Location, User, Call } from '@/lib/types';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect, useState } from 'react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';

const callSchema = z.object({
  locationId: z.string({ required_error: 'Por favor, selecione um local.' }),
  equipmentId: z.string({ required_error: 'Por favor, selecione um equipamento.' }),
  problemDescription: z.string().min(10, { message: 'A descrição deve ter pelo menos 10 caracteres.' }),
  priority: z.enum(['Baixa', 'Média', 'Alta', 'Urgente'], { required_error: 'Selecione a prioridade.' }),
  responsibleId: z.string().optional(),
});

type CallFormData = z.infer<typeof callSchema>;

type NewCallDialogProps = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onSave: (callData: Omit<Call, 'id' | 'status' | 'mediaUrls' | 'createdAt' | 'updatedAt'> & { locationId: string }) => void;
  locations: Location[];
  equipment: Equipment[];
  users: User[];
};

export function NewCallDialog({ isOpen, setIsOpen, onSave, locations, equipment, users }: NewCallDialogProps) {
  const [availableEquipment, setAvailableEquipment] = useState<Equipment[]>([]);
  const form = useForm<CallFormData>({
    resolver: zodResolver(callSchema),
  });
  
  const watchedLocationId = form.watch('locationId');

  useEffect(() => {
    if (watchedLocationId) {
      setAvailableEquipment(equipment.filter((e) => e.locationId === watchedLocationId));
      form.setValue('equipmentId', ''); // Reset equipment selection
    } else {
      setAvailableEquipment([]);
    }
  }, [watchedLocationId, equipment, form]);
  
  useEffect(() => {
    if(!isOpen) form.reset();
  }, [isOpen, form])

  const onSubmit: SubmitHandler<CallFormData> = (data) => {
    onSave({
      ...data,
      status: 'Aberto',
      mediaUrls: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    setIsOpen(false);
  };
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Novo Chamado</DialogTitle>
        </DialogHeader>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="locationId"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Local</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Selecione um local" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        {locations.map((loc) => (<SelectItem key={loc.id} value={loc.id}>{loc.name}</SelectItem>))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="equipmentId"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Equipamento</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value} disabled={!watchedLocationId}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Selecione um equipamento" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        {availableEquipment.map((eq) => (<SelectItem key={eq.id} value={eq.id}>{eq.name}</SelectItem>))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <FormField
                    control={form.control}
                    name="problemDescription"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Descrição do Problema</FormLabel>
                            <FormControl><Textarea placeholder="Descreva o problema em detalhes..." {...field} rows={5} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="priority"
                    render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>Prioridade</FormLabel>
                            <FormControl>
                                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex space-x-4">
                                    <FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Baixa" /></FormControl><FormLabel className="font-normal">Baixa</FormLabel></FormItem>
                                    <FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Média" /></FormControl><FormLabel className="font-normal">Média</FormLabel></FormItem>
                                    <FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Alta" /></FormControl><FormLabel className="font-normal">Alta</FormLabel></FormItem>
                                    <FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Urgente" /></FormControl><FormLabel className="font-normal">Urgente</FormLabel></FormItem>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="responsibleId"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Responsável (Opcional)</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue placeholder="Atribuir a um técnico" /></SelectTrigger></FormControl>
                                <SelectContent>
                                    {users.map((user) => (<SelectItem key={user.id} value={user.id}>{user.name}</SelectItem>))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormItem>
                    <FormLabel>Fotos/Vídeos</FormLabel>
                    <FormControl><Input type="file" multiple /></FormControl>
                 </FormItem>

                <DialogFooter>
                    <DialogClose asChild><Button type="button" variant="outline">Cancelar</Button></DialogClose>
                    <Button type="submit">Abrir Chamado</Button>
                </DialogFooter>
            </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
