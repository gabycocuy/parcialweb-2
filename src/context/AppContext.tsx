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
	canceled: boolean[];
	togglecancel: (id : number) => void;
	changeSatus : (id: number,status : Reservation["status"]) => void;
}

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

	return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
