import { useState } from 'react'
import viteLogo from '/vite.svg'
import eye from './assets/eye.png'
import './App.css'
import Header  from './Hearder.jsx'
import Navbar from './Navbar.jsx'
import Footer from './footer.jsx'
import Button from './button.jsx'
import ArrayItemsa from './ArraysLists.jsx'

import ListOfObjects from './ArraysLists.jsx'
import UseStateHooks from './Hooks.jsx'
import UpdaterFunction from './FunctionUpadate.jsx'

import Todolist from './ToDoList.jsx'





import Prop_demo from './Prop_demo.jsx'  // for sharing Proprites between components (parent and child) files can share the data




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar></Navbar>  

      <div>
        <a href="https://react.dev" target="_blank">
          <img src={eye} className="logo react" alt="React logo" />
        </a>
      </div>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}  
        </button>
      </div>
      
      <div style={{border:"2px solid white",padding:"10px", margin:"50px"}}>
              <Prop_demo name="MAnu" age={30} ></Prop_demo>
      </div>

      <Button name="Click me"></Button>
       <a href='#' ><Button name="Click me 2"></Button></a>
      <Button name="Click me 3"></Button>

      <div style={{border:"2px solid black",padding:"10px", margin:"50px",color:"black",textAlign:'left'}}>
        {/* <ArrayItemsa></ArrayItemsa> */}
        <ListOfObjects />
      </div>

      <UseStateHooks> </UseStateHooks>
      <UpdaterFunction></UpdaterFunction>
      <Todolist></Todolist>
      
      <Footer></Footer>

    </>
  )
}

export default App
