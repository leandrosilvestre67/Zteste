import { equipment, locations } from '@/lib/data';
import { EquipmentList } from '@/components/equipment/equipment-list';

export default function EquipamentosPage() {
  // In a real app, you'd fetch this from a database
  const allEquipment = equipment;
  const allLocations = locations;

  return <EquipmentList initialEquipment={allEquipment} locations={allLocations} />;
}
