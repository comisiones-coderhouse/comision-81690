import Hijo from "./Hijo"

const Padre = () => {

    const email = "test@test.com"

    const handleUplifting = (password) => {
        console.log("Soy la handle uplifting", password)
    }

    return (
        <div>
            <h2>Componente Padre</h2>
            <Hijo
                email={email}
                onUplifting={handleUplifting}
            />
        </div>
    )
}

export default Padre