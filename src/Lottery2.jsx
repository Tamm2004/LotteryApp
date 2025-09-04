import { useState } from "react";
import Ticket from "./Ticket";
import {genTicket, sum} from "./helper";
export default function Lottery2({n = 3, winningsum = 15}){
    let [ticket , setTicket] = useState(genTicket(n));
    let iswinning = sum(ticket)===winningsum;
    let buyTicket=()=>{
        setTicket(genTicket(n));
    };

    return(
        <div>
            <h1>Lottery Game!</h1>
            <Ticket ticket={ticket}/>
            <button onClick={buyTicket}>Buy New Ticket</button>
            <h3>{iswinning && "You Won!"}</h3>
        </div>
    );
}