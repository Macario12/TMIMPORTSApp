import { AllCarListingsData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useAllCarListings(options?: useDataConnectQueryOptions<AllCarListingsData>): UseDataConnectQueryResult<AllCarListingsData, undefined>;
export function useAllCarListings(dc: DataConnect, options?: useDataConnectQueryOptions<AllCarListingsData>): UseDataConnectQueryResult<AllCarListingsData, undefined>;
