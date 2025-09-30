import React, { useEffect, useState } from 'react'
import Layout from '../../component/Layout'
import { Star, ShoppingCart } from "lucide-react";
import { products } from '../../Utils/Items';

const Product = () => {
    const [data,setData] = useState([]);

     useEffect(() => {
    setData(products);
  }, []);

  return (
    <div>
        <Layout>
           <div className="bg-white shadow-md rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-300">
             {/* Product Image */}
       {data.map((item, index) => (
          <React.Fragment key={index}>
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-52 object-cover"
            />

            {/* Content */}
            <div className="p-4 space-y-2">
              <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
              <p className="text-sm text-gray-500 line-clamp-2">{item.description}</p>

              {/* Price & Rating */}
              <div className="flex items-center justify-between mt-2">
                <span className="text-xl font-bold text-green-600">
                  ${item.price}
                </span>
                <div className="flex items-center gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < item.rating ? "currentColor" : "none"}
                    />
                  ))}
                </div>
              </div>

              {/* Add to Cart Button */}
              <button className="w-full mt-3 bg-blue-600 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition">
                <ShoppingCart size={18} /> Add to Cart
              </button>
            </div>
          </React.Fragment>
       ))}
    </div>
    
 </Layout>
</div>
  )
}

export default Product