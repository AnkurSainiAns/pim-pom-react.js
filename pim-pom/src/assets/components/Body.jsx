import { useState } from "react";
import Dies from "./Dies"
export default function Body(){
const [dice, setDice] = useState(rollDice())
 function rollDice(){
    return new Array (10).fill(0).map(() => Math.floor(Math.random() * 6) + 1)  


}
const diceElements = dice.map((num, index) => (
    <Dies 
    key={index}
    value={num}
    />
))

    return(
    <main>
        <div className="container">
            {diceElements}
        </div>
        <div className="container">
            <button className="roll-dice" onClick={() => setDice(rollDice())}>Roll</button>


        </div>
        

    </main>    
    )

 }