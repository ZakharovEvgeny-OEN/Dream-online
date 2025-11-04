import React from "react";
import type { Product } from "../types/Product";
import "./../styles/cart.css";

type CartModalProps = {
  items: Product[];
  onClose: () => void;
  onRemove: (id: string) => void;
};

export const CartModal: React.FC<CartModalProps> = ({ items, onClose, onRemove }) => {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-overlay">
      <div className="cart-modal">
        <h2>Корзина</h2>
        {items.length === 0 ? (
          <p>Ваша корзина пуста.</p>
        ) : (
          <ul className="cart-list">
            {items.map(item => (
              <li key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} className="cart-img" />
                <div className="cart-info">
                  <h4>{item.title}</h4>
                  <p>{item.price} ₽</p>
                  <button onClick={() => onRemove(item.id)}>Удалить</button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="cart-summary">
          <h3>Итого: {total} ₽</h3>
          <button className="order-btn">Заказать</button>
        </div>

        <button className="close-btn" onClick={onClose}>×</button>
      </div>
    </div>
  );
};
