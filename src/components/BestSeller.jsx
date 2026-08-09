import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import axios from 'axios';

const BestSeller = () => {
  const [bestSellers, setBestSellers] = useState([]);

  const API = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchBestSellers = async () => {
      try {
        const res = await axios.get(
          `${API}/api/products/best-sellers`
        );
        setBestSellers(res.data);
      } catch (err) {
        console.error("Failed to load best sellers", err);
      }
    };

    fetchBestSellers();
  }, []);

  return (
    <div className='mt-16'>
      <p className='text-2xl md:text-3xl font-medium'>Best Sellers</p>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-5 mt-6'>
        {bestSellers.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default BestSeller;
