'use client';
import { getEquipment, getLocations, getCalls, getUsers } from '@/lib/db';
import { EquipmentList } from '@/components/equipment/equipment-list';

export default function EquipamentosPage() {
  const allEquipment = getEquipment();
  const allLocations = getLocations();
  const allCalls = getCalls();
  const allUsers = getUsers();

  return <EquipmentList initialEquipment={allEquipment} locations={allLocations} calls={allCalls} users={allUsers} />;
}
