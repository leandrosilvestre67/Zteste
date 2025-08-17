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
import { Label } from '@/components/ui/label';
import type { Location } from '@/lib/types';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect } from 'react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';

const locationSchema = z.object({
  name: z.string().min(3, { message: 'O nome do local deve ter pelo menos 3 caracteres.' }),
  imageUrl: z.string().url({ message: 'Por favor, insira uma URL de imagem válida.' }),
});

type LocationFormData = z.infer<typeof locationSchema>;

type LocationDialogProps = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  location: Location | null;
  onSave: (locationData: Omit<Location, 'id'>) => void;
};

export function LocationDialog({ isOpen, setIsOpen, location, onSave }: LocationDialogProps) {
  const form = useForm<LocationFormData>({
    resolver: zodResolver(locationSchema),
    defaultValues: {
      name: '',
      imageUrl: '',
    },
  });
  
  useEffect(() => {
    if (location) {
      form.reset({
        name: location.name,
        imageUrl: location.imageUrl,
      });
    } else {
      form.reset({
        name: '',
        imageUrl: 'https://placehold.co/600x400.png',
      });
    }
  }, [location, form, isOpen]);

  const onSubmit: SubmitHandler<LocationFormData> = (data) => {
    onSave(data);
    setIsOpen(false);
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{location ? 'Editar Local' : 'Novo Local'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                 <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Nome do Local</FormLabel>
                        <FormControl>
                            <Input placeholder="Ex: Unidade Centro" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                <FormField
                    control={form.control}
                    name="imageUrl"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>URL da Imagem</FormLabel>
                        <FormControl>
                            <Input placeholder="https://..." {...field} />
                        </FormControl>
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
