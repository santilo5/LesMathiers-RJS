

## ---

**🛒 Implementación de la Lógica del Carrito**

Para la funcionalidad de **agregar al carrito** y la gestión global, utilizaremos el **Context de React**. Esto permite que cualquier componente (como un botón de compra en \<ItemDetailContainer\> o el ícono del carrito en \<Navbar\>) acceda al estado del carrito sin pasar *props* manualmente.

### **1\. El Context (src/context/CartContext.jsx)**

Este archivo define el estado del carrito (cart) y las funciones para manipularlo (addItem, removeItem, etc.).

JavaScript

\#\# 📝 src/context/CartContext.jsx

import { createContext, useState, useContext } from 'react';

// 1\. Crear el Contexto  
export const CartContext \= createContext();

// 2\. Crear el Provider (el componente que provee el estado)  
export const CartProvider \= ({ children }) \=\> {  
    // Estado donde se almacenarán los productos del carrito  
    const \[cart, setCart\] \= useState(\[\]);

    // \--- Funciones del Carrito \---

    // A Chequea si el producto ya está en el carrito  
    const isInCart \= (id) \=\> {  
        return cart.some(item \=\> item.id \=== id);  
    };

    // B Agrega un producto al carrito  
    const addItem \= (product, quantity) \=\> {  
        const newProduct \= { ...product, quantity };

        if (isInCart(newProduct.id)) {  
            // Si el producto ya existe, actualiza solo la cantidad  
            setCart(  
                cart.map(item \=\>  
                    item.id \=== newProduct.id  
                        ? { ...item, quantity: item.quantity \+ quantity }  
                        : item  
                )  
            );  
        } else {  
            // Si es un producto nuevo, lo agrega al array  
            setCart(\[...cart, newProduct\]);  
        }  
    };

    // C Elimina un producto por su ID  
    const removeItem \= (id) \=\> {  
        setCart(cart.filter(item \=\> item.id \!== id));  
    };

    // D Limpia el carrito  
    const clearCart \= () \=\> {  
        setCart(\[\]);  
    };

    // E Calcula el total de ítems en el carrito (para el CartWidget)  
    const getTotalItems \= () \=\> {  
        return cart.reduce((acc, item) \=\> acc \+ item.quantity, 0);  
    };

    // F Calcula el precio total del carrito  
    const getTotalPrice \= () \=\> {  
        return cart.reduce((acc, item) \=\> acc \+ (item.price \* item.quantity), 0);  
    };

    // 3\. Retornar el Provider con el valor (estado y funciones)  
    return (  
        \<CartContext.Provider  
            value\={{  
                cart,  
                addItem,  
                removeItem,  
                clearCart,  
                getTotalItems,  
                getTotalPrice,  
                isInCart,  
            }}  
        \>  
            {children}  
        \</CartContext.Provider\>  
    );  
};

// 4\. Custom Hook para usar el carrito fácilmente  
export const useCart \= () \=\> {  
    return useContext(CartContext);  
};

### ---

**2\. Uso del Provider (src/App.jsx)**

En tu archivo principal (App.jsx), asegúrate de que **todos** los componentes que necesiten acceder al carrito estén envueltos por el \<CartProvider\>. (Esto ya lo tienes hecho según tu imagen).

JavaScript

// ... Tus imports

import { CartProvider } from './context/CartContext'; // Importar el Provider

// ...

export default function App() {  
  return (  
    \<BrowserRouter\>  
        {/\* ENVOLVER TODA LA APLICACIÓN CON EL CARTPROVIDER \*/}  
        \<CartProvider\>  
            \<Navbar /\>  
            \<Routes\>  
                \<Route path\='/' element\={\<ItemListContainer greeting\="Bienvenidos a Los Mathiers" /\>} /\>  
                \<Route path\='/category/:categoryId' element\={\<ItemListContainer greeting\="Categoría" /\>} /\>  
                \<Route path\='/item/:itemId' element\={\<ItemDetailContainer /\>} /\>  
                \<Route path\='/checkout' element\={\<Checkout /\>} /\>  
            \</Routes\>  
            \<ToastContainer  
                // ... Tus props de ToastContainer  
            /\>  
        \</CartProvider\>  
    \</BrowserRouter\>  
  );  
}

### ---

**3\. Uso en un Componente (ItemDetailContainer / Botón de Compra)**

En el componente que maneja la vista de detalle, puedes usar el *custom hook* useCart para obtener la función addItem.

JavaScript

\#\# 📝 src/components/ItemDetail/ItemDetail.jsx (Ejemplo de uso)

import React, { useState } from 'react';  
import { useCart } from '../../context/CartContext'; // Importar el hook  
import { toast } from 'react-toastify'; // Para mostrar la notificación

const ItemDetail \= ({ product }) \=\> {  
    // Obtener la función addItem del contexto  
    const { addItem } \= useCart();  
    const \[quantity, setQuantity\] \= useState(1); // Contador de cantidad

    const handleAddToCart \= () \=\> {  
        // Ejecutar la función para agregar el producto  
        addItem(product, quantity);

        // Notificar al usuario (usando react-toastify)  
        toast.success(\`${product.name} agregado al carrito\!\`, {  
            position: "top-center",  
            autoClose: 3000,  
        });  
    };

    return (  
        \<div\>  
            \<h2\>{product.name}\</h2\>  
            \<p\>Precio: ${product.price}\</p\>  
            {/\* Control de Cantidad \*/}  
            \<input  
                type\="number"  
                min\="1"  
                value\={quantity}  
                onChange\={(e) \=\> setQuantity(Number(e.target.value))}  
            /\>  
            {/\* Botón de Agregar \*/}  
            \<button onClick\={handleAddToCart}\>  
                Agregar {quantity} al carrito  
            \</button\>  
        \</div\>  
    );  
};

export default ItemDetail;

### ---

**4\. Uso en el Navbar (CartWidget)**

El CartWidget puede usar useCart para mostrar la cantidad total de productos, actualizándose automáticamente cuando se agrega o quita un ítem.

JavaScript

\#\# 📝 src/components/Navbar/CartWidget.jsx (Ejemplo de uso)

import React from 'react';  
import { useCart } from '../../context/CartContext';  
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'; // Ícono de MUI

const CartWidget \= () \=\> {  
    // Obtener la cantidad total de ítems del contexto  
    const { getTotalItems } \= useCart();  
    const totalItems \= getTotalItems();

    return (  
        \<div style\={{ display: 'flex', alignItems: 'center' }}\>  
            \<ShoppingCartIcon /\>  
            {/\* Mostrar la cantidad solo si es mayor a 0 \*/}  
            {totalItems \> 0 && \<span style\={{ marginLeft: '5px' }}\>{totalItems}\</span\>}  
        \</div\>  
    );  
};

export default CartWidget;  
