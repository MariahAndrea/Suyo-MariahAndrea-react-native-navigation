import React, { useState, useEffect } from 'react';
import { Product } from '../context/CartContext';

export const useFetchProducts = () => {
  const [ products, setProducts ] = useState<Product[]>([]);
  const [ loading, setLoading ] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then(json => {
      setProducts(json);
      setLoading(false);
    })
    .catch(() => setLoading(false));
  }, []); 
  return { products, loading };
};