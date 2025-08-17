'use client';
import { getEquipment, getLocations } from '@/lib/db';
import { EquipmentList } from '@/components/equipment/equipment-list';

export default function EquipamentosPage() {
  const allEquipment = getEquipment();
  const allLocations = getLocations();

  return <EquipmentList initialEquipment={allEquipment} locations={allLocations} />;
}
