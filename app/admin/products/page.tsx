"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '@/contexts/CartContext';
import CartIcon from '@/components/CartIcon';

interface Product {
    id: number;
    title: string;
    price: number;
    image: string;
}

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true); 
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProducts = async () => {
            const { data } = await axios.get<Product[]>('https://fakestoreapi.com/products');

            setTimeout(() => {
                setProducts(data);
                setLoading(false);
            }, 1200);
        };

        fetchProducts();
    }, []);

    return (
        <div>
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-wide text-amber-900">PRODUCTS</h1>
                <CartIcon />
            </div>

            <div className="p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {loading ? (
                    
                    [...Array(6)].map((_, i) => (
                        <div key={i} className="animate-pulse border p-4 rounded-lg shadow-sm bg-white">
                            <div className="bg-gray-300 w-full h-32 rounded-lg mb-3"></div>
                            <div className="bg-gray-300 h-4 w-3/4 rounded mb-2"></div>
                            <div className="bg-gray-300 h-4 w-1/2 rounded mb-4"></div>
                            <div className="bg-gray-300 h-8 w-full rounded"></div>
                        </div>
                    ))
                ) : (
                    
                    products.map((product) => (
                        <div key={product.id} className="border p-4 rounded-lg shadow-sm bg-white">
                            <img src={product.image} alt={product.title} className="w-32 h-32 mx-auto" />
                            <h2 className="font-semibold text-lg mt-2">{product.title}</h2>
                            <p className="text-black-600 font-bold">₦{product.price}</p>
                            <button
                                onClick={() => addToCart(product)}
                                className="mt-3 bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600">
                                Add to Cart
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
