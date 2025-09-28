// App.jsx
import React from 'react';
import Card from './Component/Card';

function App() {
 let data = [
  { title: "Apple MacBook Air M1", description: "Powerful yet efficient laptop with M1 chip.", price: "$1200" },
  { title: "Apple MacBook Pro M2", description: "Latest Pro laptop with M2 chip and retina display.", price: "$2000" },
  { title: "Dell XPS 13", description: "Premium ultrabook with sleek design and long battery.", price: "$1500" },
  { title: "HP Spectre x360", description: "Convertible 2-in-1 laptop with touchscreen.", price: "$1400" },
  { title: "Lenovo ThinkPad X1", description: "Business laptop with durability and performance.", price: "$1600" },
  { title: "Asus ROG Zephyrus", description: "Gaming beast with high refresh rate display.", price: "$1800" },
  { title: "MSI Stealth 15", description: "Slim gaming laptop with powerful graphics.", price: "$1750" },
  { title: "Acer Swift 3", description: "Lightweight laptop, budget-friendly and fast.", price: "$900" },
  { title: "Microsoft Surface Laptop 5", description: "Elegant design with touchscreen support.", price: "$1700" },
  { title: "Samsung Galaxy Book 3", description: "Premium laptop with AMOLED display.", price: "$1300" },
  { title: "Razer Blade 15", description: "High-end gaming laptop with RGB keyboard.", price: "$2100" },
  { title: "LG Gram 17", description: "Ultra-lightweight 17-inch laptop.", price: "$1500" },
  { title: "Alienware x15", description: "Extreme gaming laptop with futuristic design.", price: "$2200" },
  { title: "Apple iPad Pro 12.9", description: "Tablet powerful enough to replace a laptop.", price: "$1100" },
  { title: "Google Pixelbook Go", description: "Chromebook with smooth performance.", price: "$800" },
  { title: "Asus VivoBook 15", description: "Affordable laptop for everyday use.", price: "$700" },
  { title: "HP Omen 16", description: "Performance gaming laptop with strong cooling.", price: "$1600" },
  { title: "Lenovo Yoga 7i", description: "Flexible 2-in-1 laptop with stylus support.", price: "$1200" },
  { title: "Acer Predator Helios 300", description: "Popular gaming laptop with strong GPU.", price: "$1400" },
  { title: "Framework Laptop", description: "Customizable and repairable modular laptop.", price: "$1300" }
];

 


  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
       {data.map((item,index)=>(
        <Card key={index} title={item.title} description={item.description}   price={item.price} />
       ))} 
      </div>
    </div>
  );
}

export default App;
