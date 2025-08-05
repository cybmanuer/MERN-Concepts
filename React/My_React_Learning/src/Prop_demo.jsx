//  What are Props in React?
// Props = Properties
// They are like arguments passed to a function, but for React components.

// They allow a parent component to send data to a child component.


//  Props Can Be:
    // Strings: <Title text="Hello" />
    // Numbers: <Count value={5} />
    // Booleans: <Toggle active={true} />
    // Functions: <Button onClick={handleClick} />
    // Arrays / Objects: <List items={[1,2,3]} />

function Prop_demo(props){
    return(
        <div style={style.body}>
        <p>Props in React  used to share data from one component to another,<br/> specifically from a parent component to its child components. </p>
        <h3>Hello {props.name}</h3>
        <h3>You are {props.age} years old</h3>
        </div>
    )
}

const style = {
    body :{
        color:"black",
        backgroundColor:"white",
        fontFamily:"Arial, sans-serif",
        textAlign:"center",
        // padding:"50px",
        border:"2px solid black",
        width:"100%"
    
    }
}

export default Prop_demo;