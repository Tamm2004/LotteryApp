import { useState } from "react";
export default function Lottery(){
    let [newnum, setnewnum] = useState({number:"", sum:0});


    let generate = ()=>{
        setnewnum(()=>{
            let one = Math.floor(Math.random()*10);
            let two = Math.floor(Math.random()*10);
            let three = Math.floor(Math.random()*10);
            let sum = one+two+three;
            let number = String(one)+String(two)+String(three);
            console.log(number);
            console.log(sum);
            return {number, sum};
        });
    }

    const winstyle = {
        color : 'green',
    };
    const losestyle = {
        color : 'red',
    };
    return(
        <>
        <h1>Try your Luck!</h1>
        {newnum.number==""? null: <h3>Your lottery ticket number is : {newnum.number}</h3>}
        {newnum.number !== "" && (
        newnum.sum === 15 ? (
          <p style={winstyle}>You Won!</p>
        ) : (
          <p style={losestyle}>You Lose! Try Again.</p>
        )
      )}
        <button onClick={generate}>Generate</button>
        </>
    );
}