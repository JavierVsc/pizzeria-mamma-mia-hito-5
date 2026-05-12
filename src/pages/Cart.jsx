import { useState } from "react";
import { Button, Container } from "react-bootstrap";
import { pizzaCart } from "../pizzas";
import { formatPrice } from "../utils/formatPrice";

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);

  const aumentarCantidad = (id) => {
    const nuevoCarrito = cart.map((pizza) =>
      pizza.id === id
        ? { ...pizza, count: pizza.count + 1 }
        : pizza
    );

    setCart(nuevoCarrito);
  };

  const disminuirCantidad = (id) => {
    const nuevoCarrito = cart
      .map((pizza) =>
        pizza.id === id
          ? { ...pizza, count: pizza.count - 1 }
          : pizza
      )
      .filter((pizza) => pizza.count > 0);

    setCart(nuevoCarrito);
  };

  const total = cart.reduce(
    (acumulador, pizza) => acumulador + pizza.price * pizza.count,
    0
  );

  return (
    <Container className="py-5">
      <div className="cart-box shadow-sm">
        <h2 className="mb-4">Detalles del pedido:</h2>

        {cart.length === 0 ? (
          <p>Tu carrito está vacío.</p>
        ) : (
          cart.map((pizza) => (
            <div
              key={pizza.id}
              className="cart-item d-flex align-items-center justify-content-between border-bottom py-3"
            >
              <div className="d-flex align-items-center gap-3">
                <img
                  src={pizza.img}
                  alt={`Pizza ${pizza.name}`}
                  className="cart-img"
                />

                <span className="text-capitalize">{pizza.name}</span>
              </div>

              <div className="d-flex align-items-center gap-3">
                <strong>${formatPrice(pizza.price)}</strong>

                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => disminuirCantidad(pizza.id)}
                >
                  -
                </Button>

                <span>{pizza.count}</span>

                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => aumentarCantidad(pizza.id)}
                >
                  +
                </Button>
              </div>
            </div>
          ))
        )}

        <h2 className="mt-4">Total: ${formatPrice(total)}</h2>

        <Button variant="dark" className="mt-3">
          Pagar
        </Button>
      </div>
    </Container>
  );
};

export default Cart;