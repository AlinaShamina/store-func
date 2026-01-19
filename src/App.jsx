import React from 'react';
import './App.css';
import { ShopItemFunc } from './components/ShopItemFunc';
import itemImage from './img/item-blue.jpg';

function App() {
  const item = {
    brand: 'Tiger of Sweden',
    title: 'Leonard coat',
    description: 'Minimalistic coat in cotton-blend',
    descriptionFull:
      "Men's minimalistic overcoat in cotton-blend. Features a stand-up collar, concealed front closure and single back vent. Slim fit with clean, straight shape. Above-knee length.",
    price: 399,
    currency: '£'
  };

  return (
    <div className="container">
      <div className="background-element"></div>

      <div className="window">
        {/* левая часть — картинка */}
        <div
          className="highlight-window"
          style={{ backgroundImage: `url(${itemImage})` }}
        >
          <div className="highlight-overlay"></div>
        </div>

        {/* правая часть — текст */}
        <ShopItemFunc item={item} />
      </div>
    </div>
  );
}

export default App;
