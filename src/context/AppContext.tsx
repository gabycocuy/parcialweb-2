/* eslint-disable react-refresh/only-export-components */

import {createContext,useState,type PropsWithChildren,useContext} from 'react';
import type {ReactNode} from "react";
import type { Reservation } from '../types/resevation';
import {initialReservations} from "../data/data";

interface Filters {
	type: string;
	available: boolean;
}
interface ContextType {
	reservations: Reservation[];
	filters: Filters;
	setFilters: (f:Filters) => void;
	changeavailable : (id: number,available : Reservation["available"]) => void;
}

const ReservationContext = createContext< ContextType | undefined>(undefined);

export const ReservationProvider =({children}: {children: ReactNode})=> {
	const [reservations,setReservations] = useState <Reservation[]>(initialReservations);
	const [filters,setFilters] = useState <Filters>({
		type: "",
		available:"",

	});
     
	const changeavailable =( id: number, newStatus: Reservation["status"]) => {
		setReservations(prev => 
			prev.map (id.id === id ? {...i,status : newStatus }:i));
	};

};
	
	
	export type AppContextValue = {
	message: string;
	setMessage: (value: string) => void;
	resetMessage: () => void;
};

export const AppContext = createContext<AppContextValue | undefined>(undefined);



const defaultMessage = 'Context API ready';

export function AppContextProvider({ children }: PropsWithChildren) {
	const [message, setMessage] = useState(defaultMessage);

	const value = {
		message,
		setMessage,
		resetMessage: () => setMessage(defaultMessage),
	};

	return <AppContext.Provider value={{Reservations,filters,setFilters,changeStatus}}>{children}</AppContext.Provider>;
}
