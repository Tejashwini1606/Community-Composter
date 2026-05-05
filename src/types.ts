/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Role = 'generator' | 'composter' | null;

export type WasteType = 'Organic Waste' | 'Plastic Waste' | 'E-waste' | 'Hazardous Waste';

export interface UserData {
  name: string;
  email: string;
  phone: string;
  role: Role;
  points: number;
}

export interface PickupOrder {
  id: string;
  item: WasteType;
  category: string;
  weight: number;
  generatorName: string;
  phone: string;
  address: string;
  gps?: { lat: number; lng: number } | null;
  image?: string;
  status: 'Available' | 'Accepted' | 'Completed';
  createdAt: string;
  time: string;
  acceptedAt?: string;
}

export const CATEGORY_MAP: Record<WasteType, string> = {
  "Organic Waste": "Wet Waste",
  "Plastic Waste": "Recyclable",
  "E-waste": "Dry Waste",
  "Hazardous Waste": "Medical Waste"
};
