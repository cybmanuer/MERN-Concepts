// The updater function concept in React refers to a special way of updating state using the setter function from useState (such as setCount or setColor). 
// Instead of providing a new value directly, 
// We can pass a function to the setter—a function that receives the previous state value and returns the next one. 
// This is known as the "functional update" or "updater function" pattern


// we are goint to pass function(arrow function) as an argument to the function 


// Basic State UpdateIncrement directly

// ---> const [count, setCount] = useState(0);
// ---> setCount(count + 1);


// Updater Function Syntax
// ---> setCount(prevCount => prevCount + 1);

// Why to use:
// Because react batches state updates, the state value might not be the most recent one when the update function is called.
// Using the updater function ensures that you are always working with the most up-to-date state value.
// This is particularly important when the new state depends on the previous state.
// 1. Ensures that you are working with the most recent state value.
// 2. Useful when the new state depends on the previous state.
// 3. Prevents issues that can arise from stale state values.

// example example:

// import React, { useState } from 'react';

// function Counter() {
//   const [count, setCount] = useState(0);

//   const increment = () => {
//     setCount(prevCount => prevCount + 1);
//   };

//   return (
//     <div>
//       <p>Count: {count}</p>
//       <button onClick={increment}>Increment</button>
//     </div>
//   );
// }



import React,{useState} from 'react'
import Button from './button.jsx'

function UpdaterFunction(){
    const [data, setData] = useState( {Name : "",age : 0,Conatct_Number : 0})

    const[frnds, setFrnds] = useState([])

    function setName(event){
        setData( d=> ({...data , Name:event.target.value}))  // d=> ( ) this is the arrow function 
    }
    function setAge(event){
        setData(d=> ({...data , age:event.target.value}))
    }
    function setNumber(event){
        setData(d=> ({...data , Conatct_Number:event.target.value}))
    }

//the method to add friends in the list , we are using the spread operator to copy the array and then add the new element to the array
    function addFrnds(){
        const name = document.getElementById("inp").value;
        document.getElementById("inp").value = "";
        setFrnds(f => [...f, name]) // ...f is the spread operator which is used to copy the array
    }
    

    //the method to remove friends from the list , we are using the filter function to remove the element from the array
    function  removeFrnds(index){
        setFrnds(frnds.filter( (_,i) => i!==index )) //// filter function is used to remove the element from the array
    }



    


    return(
        <>
        <div style={Divstyle}>
            <h2>React Updater Function </h2>
            <p >An updater function is a special form of state update in React where you pass a function to setState or setCount, instead of a new value directly.</p>
            <p>We can pass a function to the setter—a function that receives the previous state value and returns the next one. 
            <br/>we are goint to pass function(arrow function) as an argument to the function </p>

            <div style={Divstyle}>
            const [count, setCount] = useState(0);
            setCount(count + 1);

            <hr/>
            Updater Function Syntax<br/>
            setCount(prevCount = prevCount + 1);
            </div>
            <p style={{textAlign : "left"}}>
            Why to use:
            Because react batches state updates, the state value might not be the most recent one when the update function is called.
            Using the updater function ensures that you are always working with the most up-to-date state value.
            This is particularly important when the new state depends on the previous state.</p>
            <hr></hr>

            <p>Your Are <b>{data.Name}</b> of <b>{data.age}</b> year Old with Contact Number <b>{data.Conatct_Number} </b></p>
            <input type='text' placeholder='Enter your Name ' onChange={setName} style={inpstyle}/><br/>
            <input type='number' placeholder='Enter your Age ' onChange={setAge} style={inpstyle}/><br/>
            <input type='number' placeholder='Enter your Contact NUmber ' onChange={setNumber} style={inpstyle}/>


            <hr/>
            <h3>Updating the state of an array</h3>
            <input id="inp" type='text' placeholder='Enter Your Firends Names' style={inpstyle} required/>
            <Button name="Add Friend" onClick={addFrnds}></Button>
            <div style={lstStyle}>
                <p style={ {textAlign:"center"}}>Click on Element to Remove</p>
            <ul>
                {frnds.map((frnd,i) => 
                                        <li key={i} onClick={() => removeFrnds(i)}>
                                            {frnd}
                                        </li>
                )}
            </ul>
            </div>
        

        </div>
        </>
    )
}

export const inpstyle ={ padding: '10px', 
    fontSize: '16px', 
    border: '2px solid #333', 
    borderRadius: '5px', 
    outline: 'none', 
    width: '250px', 
    color: '#333', 
    backgroundColor: '#f5f5f5',
    margin : "2px" 
}

const Divstyle={border:"2px solid black",padding:"10px", margin:"50px",color:"black"}

const lstStyle ={
    textAlign : "left",
    width:"25%",
    marginLeft : "35%",
    backgroundColor:"skyblue",
    padding:"10px",
    borderRadius : "10px"
}
export default UpdaterFunction