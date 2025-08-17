import { locations } from '@/lib/data';
import { LocationsView } from '@/components/locations/locations-view';

export default function LocaisPage() {
  // In a real app, you'd fetch this data from a database.
  const allLocations = locations;

  return <LocationsView initialLocations={allLocations} />;
}
