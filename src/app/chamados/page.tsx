import { calls, equipment, locations, users } from '@/lib/data';
import { CallsView } from '@/components/calls/calls-view';

export default function ChamadosPage() {
  // In a real application, these would be separate, optimized queries
  const allCalls = calls;
  const allEquipment = equipment;
  const allLocations = locations;
  const allUsers = users;

  return (
    <CallsView
      initialCalls={allCalls}
      equipment={allEquipment}
      locations={allLocations}
      users={allUsers}
    />
  );
}
