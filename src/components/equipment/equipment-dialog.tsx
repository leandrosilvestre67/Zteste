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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Equipment, Location } from '@/lib/types';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect } from 'react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';

const equipmentSchema = z.object({
  name: z.string().min(3, { message: 'O nome do equipamento deve ter pelo menos 3 caracteres.' }),
  locationId: z.string({ required_error: 'Selecione um local.' }),
});

type EquipmentFormData = z.infer<typeof equipmentSchema>;

type EquipmentDialogProps = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  equipment: Equipment | null;
  onSave: (equipmentData: Equipment) => void;
  locations: Location[];
};

export function EquipmentDialog({ isOpen, setIsOpen, equipment, onSave, locations }: EquipmentDialogProps) {
    const form = useForm<EquipmentFormData>({
        resolver: zodResolver(equipmentSchema),
        defaultValues: {
            name: '',
            locationId: undefined,
        },
      });

  useEffect(() => {
    if (equipment) {
      form.reset(equipment);
    } else {
        form.reset({ name: '', locationId: undefined });
    }
  }, [equipment, form, isOpen]);

  const onSubmit: SubmitHandler<EquipmentFormData> = (data) => {
    onSave({
      id: equipment?.id ?? '', // ID is handled by parent
      ...data,
    });
    setIsOpen(false);
  };
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{equipment ? 'Editar Equipamento' : 'Novo Equipamento'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Nome do Equipamento</FormLabel>
                    <FormControl>
                        <Input placeholder="Ex: Esteira R1" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="locationId"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Local</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione um local" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            {locations.map((loc) => (
                                <SelectItem key={loc.id} value={loc.id}>
                                {loc.name}
                                </SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <DialogFooter>
                <DialogClose asChild>
                    <Button type="button" variant="outline">Cancelar</Button>
                </DialogClose>
                <Button type="submit">Salvar</Button>
            </DialogFooter>
            </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
