
function Header(){

const styles = {
    header: {
        backgroundColor: '#282c34',
        padding: '20px',
        color: 'white',
        textAlign: 'center',
    },
    nav: {
        display: 'flex',
        justifyContent: 'space-around',
        margin : '20px'
    }}
        return (
            <header>
                <h1>Welcome to My Website</h1>
                <nav>
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#contact">Contact</a>
                </nav>
            </header>
        )
    }
    export default Header
            
  