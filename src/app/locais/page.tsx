'use client';
import { getLocations } from '@/lib/db';
import { LocationsView } from '@/components/locations/locations-view';

export default function LocaisPage() {
  const allLocations = getLocations();

  return <LocationsView initialLocations={allLocations} />;
}
