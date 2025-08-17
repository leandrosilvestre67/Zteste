'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/page-header';
import type { Location } from '@/lib/types';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { LocationDialog } from './location-dialog';
import { deleteLocation, saveLocation } from '@/lib/db';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';

export function LocationsView({ initialLocations }: { initialLocations: Location[] }) {
  const [locations, setLocations] = useState<Location[]>(initialLocations);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

  const handleNewLocation = () => {
    setSelectedLocation(null);
    setIsDialogOpen(true);
  };

  const handleEditLocation = (location: Location) => {
    setSelectedLocation(location);
    setIsDialogOpen(true);
  };

  const handleDeleteRequest = (location: Location) => {
    setSelectedLocation(location);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedLocation) {
        deleteLocation(selectedLocation.id);
        setLocations(locations.filter(l => l.id !== selectedLocation.id));
    }
    setIsDeleteDialogOpen(false);
    setSelectedLocation(null);
  };
  
  const handleSave = (locationData: Omit<Location, 'id'>) => {
     const savedLocation = saveLocation(locationData, selectedLocation?.id);
     if(selectedLocation) {
        setLocations(locations.map(l => l.id === selectedLocation.id ? savedLocation : l));
     } else {
        setLocations([...locations, savedLocation]);
     }
  };

  return (
    <>
      <PageHeader title="Locais">
        <Button onClick={handleNewLocation}>
          <PlusCircle />
          Novo Local
        </Button>
      </PageHeader>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {locations.map((location) => (
          <Card key={location.id} className="flex flex-col">
            <CardHeader className="p-0">
               <Image
                  src={location.imageUrl}
                  alt={location.name}
                  width={600}
                  height={400}
                  className="object-cover rounded-t-lg aspect-[3/2]"
                  data-ai-hint="gym interior"
                />
            </CardHeader>
            <CardContent className="p-4 flex-grow">
              <CardTitle className="text-lg">{location.name}</CardTitle>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex justify-end">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-5 w-5" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditLocation(location)}>Editar</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteRequest(location)}>Excluir</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardFooter>
          </Card>
        ))}
      </div>
      <LocationDialog 
        isOpen={isDialogOpen} 
        setIsOpen={setIsDialogOpen}
        location={selectedLocation}
        onSave={handleSave}
       />
       <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                <AlertDialogDescription>
                    Essa ação não pode ser desfeita. Isso excluirá permanentemente o local e todos os equipamentos associados a ele.
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setSelectedLocation(null)}>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={handleDeleteConfirm}>Excluir</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
