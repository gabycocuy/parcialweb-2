export interface Reservation{
    id: number;
    name: string;
    type: "meeting room" | "private  office" | "shared desk" | "creative room";
    capacity: number;
    location: string;
    pricePerHour: number;
    available: boolean;
    status: "recervation" | "unreserved"
}