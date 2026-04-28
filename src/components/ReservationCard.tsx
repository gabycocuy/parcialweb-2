import type {Reservation} from "../types/resevation";
import { useReservation } from "../context/AppContext";

export default function ReservationCard({ reservation }: { reservation: Reservation }) {
 const { changeStatus } = useReservation();

 return (
   <div>
     <h3>{reservation.name}</h3>

     <p><b>ID:</b> {reservation.id}</p>
     

     <button onClick={() => changeStatus(reservation.id, "reserved")}>
       En proceso
     </button>

     <button onClick={() => changeStatus(reservation.id, "unreserved")}>
       Resuelto
     </button>

   </div>
 );
}
