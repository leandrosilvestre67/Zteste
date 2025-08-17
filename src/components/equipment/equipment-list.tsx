'use client';

import { useState, useMemo } from 'react';
import type { Equipment, Location, Call, User } from '@/lib/types';
import { PageHeader } from '../page-header';
import { Button } from '../ui/button';
import { PlusCircle, MoreHorizontal } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from '@/components/ui/dropdown-menu';
import { Card, CardContent } from '../ui/card';
import { EquipmentDialog } from './equipment-dialog';
import { deleteEquipment, saveEquipment } from '@/lib/db';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { CallHistoryDialog } from '../calls/call-history-dialog';

type EquipmentListProps = {
  initialEquipment: Equipment[];
  locations: Location[];
  calls: Call[];
  users: User[];
};

export function EquipmentList({ initialEquipment, locations, calls, users }: EquipmentListProps) {
  const [equipment, setEquipment] = useState(initialEquipment);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isHistoryDialogOpen, setIsHistoryDialogOpen] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);

  const getLocationName = (locationId: string) => {
    return locations.find((l) => l.id === locationId)?.name ?? 'N/A';
  };

  const handleNew = () => {
    setSelectedEquipment(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (item: Equipment) => {
    setSelectedEquipment(item);
    setIsDialogOpen(true);
  };

  const handleDeleteRequest = (item: Equipment) => {
    setSelectedEquipment(item);
    setIsDeleteDialogOpen(true);
  }

  const handleDeleteConfirm = () => {
    if (selectedEquipment) {
        deleteEquipment(selectedEquipment.id);
        setEquipment(equipment.filter(e => e.id !== selectedEquipment.id));
    }
    setIsDeleteDialogOpen(false);
    setSelectedEquipment(null);
  };
  
  const handleSave = (itemData: Omit<Equipment, 'id'>) => {
    const savedEquipment = saveEquipment(itemData, selectedEquipment?.id);
    if (selectedEquipment) {
        setEquipment(equipment.map(e => e.id === selectedEquipment.id ? savedEquipment : e));
    } else {
        setEquipment([...equipment, savedEquipment]);
    }
  };

  const handleViewHistory = (item: Equipment) => {
    setSelectedEquipment(item);
    setIsHistoryDialogOpen(true);
  }

  const equipmentCallHistory = useMemo(() => {
    if (!selectedEquipment) return [];
    return calls.filter(c => c.equipmentId === selectedEquipment.id).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [calls, selectedEquipment]);

  return (
    <>
      <PageHeader title="Equipamentos">
        <Button onClick={handleNew}>
          <PlusCircle />
          Novo Equipamento
        </Button>
      </PageHeader>
      <Card>
        <CardContent className='p-0'>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Nome do Equipamento</TableHead>
                <TableHead>Local</TableHead>
                <TableHead className="w-[50px]"></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {equipment.map((item) => (
                <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{getLocationName(item.locationId)}</TableCell>
                    <TableCell>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-5 w-5" />
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleEdit(item)}>Editar</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleViewHistory(item)}>Ver Histórico</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteRequest(item)}>Excluir</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </CardContent>
      </Card>
      <EquipmentDialog
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        equipment={selectedEquipment}
        onSave={handleSave}
        locations={locations}
      />
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                <AlertDialogDescription>
                    Essa ação não pode ser desfeita. Isso excluirá permanentemente o equipamento.
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setSelectedEquipment(null)}>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={handleDeleteConfirm}>Excluir</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <CallHistoryDialog
        isOpen={isHistoryDialogOpen}
        setIsOpen={setIsHistoryDialogOpen}
        equipment={selectedEquipment}
        calls={equipmentCallHistory}
        users={users}
       />
    </>
  );
}
