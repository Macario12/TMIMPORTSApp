import { ConnectorConfig, DataConnect, QueryRef, QueryPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AllCarListingsData {
  carListings: ({
    id: UUIDString;
    make: string;
    model: string;
    year: number;
    price: number;
    mileage: number;
    condition: string;
    location: string;
    createdAt: TimestampString;
    description?: string | null;
    engineType?: string | null;
    transmission?: string | null;
    color?: string | null;
    seller?: {
      id: UUIDString;
      displayName: string;
      email: string;
    } & User_Key;
  } & CarListing_Key)[];
}

export interface CarImage_Key {
  id: UUIDString;
  __typename?: 'CarImage_Key';
}

export interface CarListing_Key {
  id: UUIDString;
  __typename?: 'CarListing_Key';
}

export interface FavoriteListing_Key {
  userId: UUIDString;
  carListingId: UUIDString;
  __typename?: 'FavoriteListing_Key';
}

export interface Message_Key {
  id: UUIDString;
  __typename?: 'Message_Key';
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface AllCarListingsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<AllCarListingsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<AllCarListingsData, undefined>;
  operationName: string;
}
export const allCarListingsRef: AllCarListingsRef;

export function allCarListings(): QueryPromise<AllCarListingsData, undefined>;
export function allCarListings(dc: DataConnect): QueryPromise<AllCarListingsData, undefined>;

