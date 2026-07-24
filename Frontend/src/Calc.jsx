import React from 'react'
import { useState } from 'react';
import './Calc.css'

const calc = () => {
    const[num1,setNum1]=useState();
    const[num2,setNum2]=useState();
    const[oper,setfunc]=useState();
    const[result,setResult]=useState();
    var ans=()=>{
        if(oper=="+"){
            setResult(num1+num2);
        }
        else if(oper=="-"){
            setResult(num1-num2);
        }
        else if(oper=="*"){
            setResult(num1*num2);
        }
        else if(oper=="/"){
            setResult(num1/num2);
        }
        else{
            alert("operator is not valid");
        }
    }
    return (
        <>
        <h1><center>CALCULATOR</center></h1><div className="container">
            <div>
                <label className="name">Number1</label>
                <input type="number" placeholder='enter the number1' value={num1} onChange={(e)=>setNum1(Number(e.target.value))}></input>
            <label className='name'>Number2</label>
                <input type="number" placeholder='enter number2' value={num2} onChange={(e)=>setNum2(Number(e.target.value))}></input></div>
            <div><label className='name'>Operation</label>
                <input type="text" placeholder='enter the operator' value={oper} onChange={(e)=>setfunc(e.target.value)}></input>
            </div>
            <div><label className="name">Result</label><input type="number" value={result}></input></div>
            <div><button onClick={ans}>Submit</button></div></div>
        </>
    )
}

export default calc