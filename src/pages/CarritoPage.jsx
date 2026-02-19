import { useContext } from "react"
import { CarritoContext } from "../context/CarritoContext"
export const CarritoPage = () => {
    const { listaCompras, aumentarCantidad, disminuirCantidad, eliminarCompra } = useContext(CarritoContext)

    const handleImpresion = () => {

        print()
    }

    const calcularTotal = () => {
        return listaCompras.reduce((total, item) => total + item.price * item.cantidad, 0).toFixed(2)
    }
    return (
        <>
            <table className="table">
                <thead>
                    <tr>
                        <th scope="col">nombre</th>
                        <th scope="col">precio</th>
                        <th scope="col">cantidad</th>
                        <th scope="col">eliminar</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        listaCompras.map(item => (
                            <tr key={item.id}>
                                <th>{item.title}</th>
                                <td>{item.price}</td>
                                <td>
                                    <button className="btn btn-ouline-primary" onClick={() => disminuirCantidad(item.id)}>-</button>
                                    <button className="btn btn-primary">{item.cantidad}</button>
                                    <button className="btn btn-ouline-primary" onClick={() => aumentarCantidad(item.id)}>+</button>
                                </td>
                                <td>
                                    <button
                                        type="button"
                                        className="btn btn-danger"
                                        onClick={() => eliminarCompra(item.id)}
                                    >
                                        eliminar
                                    </button>
                                </td>
                            </tr>
                        ))
                    }
                    <tr>
                        <th><b>TOTAL:  </b></th>
                        <td></td>
                        <td></td>
                        <td>${calcularTotal()}</td>
                    </tr>

                </tbody>
            </table >

            <div className="d-grid gap-2">
                <button className="btn btn-primary" onClick={handleImpresion} disabled={listaCompras<1}>comprar</button>
            </div>
        </>
    )
}
