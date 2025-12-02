const Hijo = ({ email, onUplifting }) => {

    const password = "123456"

    
    const handleClick = () => {
        onUplifting(password)
    }

    return (
        <div>
            <h2>Componente Hijo</h2>
            <p>Email: {email}</p>
            <button onClick={handleClick}>click me</button>
        </div>
    )
}
export default Hijo