
// React Hooks are functions that let you "hook into" React state and lifecycle features from function components. 
// Before Hooks, you could only use state and lifecycle methods in class components, but Hooks enable you to manage all these within function components, making code easier to read, reuse, and test.

// 1. useState
// Purpose: Lets you add and manage state in function components.

// Most common use: Track values like input fields, counters, toggles, etc.

// 2. useEffect
// Purpose: Enables side effects in components, such as data fetching, event listeners, or updating the DOM.

// Most common use: Fetch data, set up timers, handle subscriptions, and clean up before unmounting.

// 3. useContext
// Purpose: Access values from React’s Context API without prop drilling.

// Most common use: Access global data (user, theme, language) deep in a component tree.

// 4. useRef
// Purpose: Access or store a mutable value that does not cause a re-render when changed. Also used to reference DOM elements.

// Most common use: Reference input fields, store interval IDs, or keep previous values.

// 5. useMemo
// Purpose: Memoize expensive computations, so they only recalculate if their dependencies change.

// Most common use: Avoid unnecessary recalculations in rendering.

// 6. useCallback
// Purpose: Memoize functions so they’re only re-created if dependencies change.

// Most common use: Stabilize function identity, especially useful when passing callbacks to child components.


import React , {useState, useEffect, use} from 'react'
import Button  from './button';



function UseStateHooks(){
    const [count , setCount ] = useState(0);  // Managing Counter State
     
    const [text , setText ] = useState("");  // Managing Form Input

    const [isOn, setIsOn] = useState(false); // Managing Toggle Button State

    const [color, setColor] = useState('#ffffffff'); // Managing Color Picker State

      useEffect(() => {
                document.title = `You Typed -> : ${text}`;
            }, [text]);
    return (
            <>  
            <div style={{border:"2px solid black",padding:"10px", margin:"50px",color:"black"}}>
                <h3>React Hooks</h3>

                {/* Counter logic */}
                <h1>{count}</h1>
                <Button name="Decriment" onClick={() => setCount(count - 1 )}></Button>
                <Button  name="Incriment" onClick={() => setCount(count + 1 )}></Button>

                <hr></hr>

                {/* Input form Handling logic */}
                <h2> YOU ARE TYPING : {text}</h2>
                <input value={text} onChange={e => setText(e.target.value)} placeholder="Type here" style={{ padding: '10px', fontSize: '16px', border: '2px solid #333', borderRadius: '5px', outline: 'none', width: '250px', color: '#333', backgroundColor: '#f5f5f5' }} />
            
                {/* Togle handling */}
                <Button  name={isOn ? "ON" : "OFF"} onClick={() => setIsOn(!isOn)}></Button>
                <br/><hr/>

                <h2>Color Picker </h2>
                <p style={{backgroundColor :color, padding:"20px", width:"25%", textAlign : "center" ,marginLeft : "35%" , borderRadius :"10px"}}>You Chosed The Color <b> {color} </b> </p>
                <input type='color' value={color}  onChange={e => setColor(e.target.value)} style={{padding:"20px", color:"Black", border :"2px solid black" , borderRadius:"10px"}}/>
            </div>
            </>
    )
}


export default UseStateHooks

