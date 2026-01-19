import React from 'react';
import '../App.css';

export function ShopItemFunc({ item }) {
  return (
    <div className="main-content">
      <h2>{item.brand}</h2>
      <h1>{item.title}</h1>
      <h3>{item.description}</h3>
      <div className="description">{item.descriptionFull}</div>
      <div className="divider"></div>
      <div className="purchase-info">
        <div className="price">
          {item.currency}{item.price.toFixed(2)}
        </div>
        <button>Добавить в корзину</button>
      </div>
    </div>
  );
}
