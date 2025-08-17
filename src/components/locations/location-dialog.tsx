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
import type { Location } from '@/lib/types';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect, useState } from 'react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';
import Image from 'next/image';

const locationSchema = z.object({
  name: z.string().min(3, { message: 'O nome do local deve ter pelo menos 3 caracteres.' }),
  // a imagem é opcional na edição
  image: z.any().optional(),
});

type LocationFormData = z.infer<typeof locationSchema>;

type LocationDialogProps = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  location: Location | null;
  onSave: (locationData: Omit<Location, 'id'>) => void;
};

export function LocationDialog({ isOpen, setIsOpen, location, onSave }: LocationDialogProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const form = useForm<LocationFormData>({
    resolver: zodResolver(locationSchema),
  });
  
  useEffect(() => {
    if (isOpen) {
        if (location) {
        form.reset({
            name: location.name,
        });
        setPreview(location.imageUrl);
        } else {
        form.reset({
            name: '',
            image: undefined,
        });
        setPreview(null);
        }
    }
  }, [location, form, isOpen]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(location?.imageUrl ?? null);
    }
  };
  
  const onSubmit: SubmitHandler<LocationFormData> = (data) => {
    // Se não há preview (seja de uma imagem nova ou antiga), não podemos salvar.
    // Isso só deve acontecer na criação de um novo local sem imagem.
    if (!preview) {
        form.setError('image', { type: 'manual', message: 'Por favor, envie uma imagem.' });
        return;
    }

    // Se a imagem não foi alterada, usamos a URL antiga.
    // Se foi alterada, `preview` conterá a nova data URL.
    const imageUrl = preview;
    
    onSave({ name: data.name, imageUrl: imageUrl });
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
                    name="image"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Imagem</FormLabel>
                        {preview && (
                             <Image
                                src={preview}
                                alt="Pré-visualização da imagem"
                                width={400}
                                height={200}
                                className="object-cover rounded-md aspect-[2/1] w-full"
                              />
                        )}
                        <FormControl>
                            <Input 
                                type="file" 
                                accept="image/*"
                                onChange={(e) => {
                                    field.onChange(e.target.files?.[0]);
                                    handleImageChange(e);
                                }}
                            />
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
