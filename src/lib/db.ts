'use client';

import type { Location, Equipment, Call } from './types';
import { 
    locations as initialLocations,
    equipment as initialEquipment,
    calls as initialCalls,
    users,
} from './data';

const isBrowser = typeof window !== 'undefined';

function initializeData<T>(key: string, initialData: T[]): T[] {
    if (!isBrowser) return initialData;
    try {
        const storedData = localStorage.getItem(key);
        if (storedData) {
            // Dates are stored as strings, so we need to convert them back
            if (key === 'calls') {
                return JSON.parse(storedData).map((c: any) => ({
                    ...c,
                    createdAt: new Date(c.createdAt),
                    updatedAt: new Date(c.updatedAt),
                }));
            }
            return JSON.parse(storedData);
        }
        localStorage.setItem(key, JSON.stringify(initialData));
        return initialData;
    } catch (error) {
        console.error(`Error initializing data for ${key}:`, error);
        return initialData;
    }
}

function saveData<T>(key: string, data: T[]): void {
    if (!isBrowser) return;
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error(`Error saving data for ${key}:`, error);
    }
}


// Locations
export function getLocations(): Location[] {
    return initializeData<Location>('locations', initialLocations);
}

export function saveLocation(location: Omit<Location, 'id'>, id?: string): Location {
    const locations = getLocations();
    if (id) {
        const index = locations.findIndex(l => l.id === id);
        if (index > -1) {
            const updatedLocation = { ...locations[index], ...location };
            locations[index] = updatedLocation;
            saveData('locations', locations);
            return updatedLocation;
        }
    }
    const newLocation = { ...location, id: `loc-${Date.now()}` };
    const newLocations = [...locations, newLocation];
    saveData('locations', newLocations);
    return newLocation;
}

export function deleteLocation(id: string): void {
    const locations = getLocations();
    const newLocations = locations.filter(l => l.id !== id);
    saveData('locations', newLocations);
    
    // Also delete equipment associated with this location
    const equipment = getEquipment();
    const newEquipment = equipment.filter(e => e.locationId !== id);
    saveData('equipment', newEquipment);
}


// Equipment
export function getEquipment(): Equipment[] {
    return initializeData<Equipment>('equipment', initialEquipment);
}

export function saveEquipment(item: Omit<Equipment, 'id'>, id?: string): Equipment {
    const equipment = getEquipment();
     if (id) {
        const index = equipment.findIndex(e => e.id === id);
        if (index > -1) {
            const updatedEquipment = { ...equipment[index], ...item };
            equipment[index] = updatedEquipment;
            saveData('equipment', equipment);
            return updatedEquipment;
        }
    }
    const newEquipment = { ...item, id: `eq-${Date.now()}` };
    const newEquipments = [...equipment, newEquipment];
    saveData('equipment', newEquipments);
    return newEquipment;
}

export function deleteEquipment(id: string): void {
    const equipment = getEquipment();
    const newEquipment = equipment.filter(e => e.id !== id);
    saveData('equipment', newEquipment);
}


// Calls
export function getCalls(): Call[] {
    return initializeData<Call>('calls', initialCalls);
}

export function saveCall(callData: Omit<Call, 'id' | 'status' | 'mediaUrls' | 'createdAt' | 'updatedAt'> & { locationId: string }): Call {
    const calls = getCalls();
    const newCall: Call = {
        ...callData,
        id: `call-${Date.now()}`,
        status: 'Aberto',
        mediaUrls: [],
        createdAt: new Date(),
        updatedAt: new Date(),
    };
    const newCalls = [newCall, ...calls];
    saveData('calls', newCalls);
    return newCall;
}

// Users (read-only for now)
export function getUsers() {
    return users;
}
