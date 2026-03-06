import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingBag } from 'lucide-react';

const ProShop = () => {
  const products = [
    { name: 'Titleist Pro V1', price: '£45', image: '🏌️' },
    { name: 'Callaway Driver', price: '£299', image: '🏌️' },
    { name: 'FootJoy Gloves', price: '£22', image: '🧤' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Pro Shop</h2>
          <p className="text-xl text-gray-600">Latest gear and equipment in stock</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <Card key={i} className="text-center hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gray-100 flex items-center justify-center text-6xl">
                {product.image}
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                <p className="text-2xl text-green-600 font-bold mb-4">{product.price}</p>
                <Button className="w-full">Add to Cart</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProShop;
