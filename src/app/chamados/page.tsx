// This component is now client-side to use the db functions
'use client'; 
import { getCalls, getEquipment, getLocations, getUsers } from '@/lib/db';
import { CallsView } from '@/components/calls/calls-view';

export default function ChamadosPage() {
  // In a real application, these would be separate, optimized queries
  const allCalls = getCalls();
  const allEquipment = getEquipment();
  const allLocations = getLocations();
  const allUsers = getUsers();

  return (
    <CallsView
      initialCalls={allCalls}
      equipment={allEquipment}
      locations={allLocations}
      users={allUsers}
    />
  );
}
