import { useReducer } from "react"
import { CarritoContext } from "./CarritoContext"

const initialState = []

// 1. Definimos el reducer AFUERA del componente y con el nombre correcto (comprasReducer)
const comprasReducer = (state = initialState, action = {}) => {
    switch (action.type) {
        case '[CARRITO] Agregar compra':
            return [...state, action.payload]

        case '[CARRITO] Aumentar cantidad compra':
            return state.map(item => {
                const cant = item.cantidad + 1
                if (item.id === action.payload) return { ...item, cantidad: cant }
                return item
            })
        case '[CARRITO] Disminuir cantidad compra':
            return state.map(item => {
                const cant = item.cantidad - 1
                if (item.id === action.payload && item.cantidad > 1) return { ...item, cantidad: cant }
                return item
            })
        case '[CARRITO] Eliminar compra':
            return state.filter(compra => compra.id !== action.payload)

        default:
            return state;
    }
}

export const CarritoProvider = ({ children }) => {

    // 2. Ahora sí, 'comprasReducer' ya existe y podemos usarlo
    const [listaCompras, dispatch] = useReducer(comprasReducer, initialState)

    const agregarCompra = (compra) => {
        compra.cantidad = 1

        const action = {
            type: '[CARRITO] Agregar compra',
            payload: compra
        }
        dispatch(action)
    }

    const aumentarCantidad = (id) => {
        const action = {
            type: '[CARRITO] Aumentar cantidad compra', // Sin espacio al final
            payload: id
        }
        dispatch(action)
    }

    const disminuirCantidad = (id) => {
        const action = {
            type: '[CARRITO] Disminuir cantidad compra', // Sin espacio al final
            payload: id
        }
        dispatch(action)
    }

    const eliminarCompra = (id) => {
        const action = {
            type: '[CARRITO] Eliminar compra', // Sin espacio al final
            payload: id
        }
        dispatch(action)
    }

    return (
        <CarritoContext.Provider value={{ listaCompras, agregarCompra, aumentarCantidad, disminuirCantidad, eliminarCompra }}>
            {children}
        </CarritoContext.Provider>
    )

}