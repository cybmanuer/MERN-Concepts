
// the button name is dynamic and it is passed as a prop to the button component.
function Button(args){
    // return (
    //     <button style={style.button}> {args.name} </button>
    // );
    return (
        <button style={style.button} onClick={args.onClick}>
            {args.name}
        </button>
  );
}

const style={
    button : {
        backgroundColor: 'blue',
        color: 'white',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '16px',
        margin: '10px',
        transition: 'background-color 0.3s ease'
    }
}

export default Button;


