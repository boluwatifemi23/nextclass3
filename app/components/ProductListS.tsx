"use server"

import ProductListCL from "./ProductListCL";
import { Product } from "@/app/utils/type";

//Asynchronous Functional Component
const ProductListS = async () => {
    const produ: Product[] = await fetch('https://fakestoreapi.com/products')
        .then(res => res.json());

    return (
        <div>
            Product Page
            {produ.map((each) => (
                <div key={each.id}>{each.title}</div>
            ))}
            <ProductListCL/>
        </div>
    );
};

export default ProductListS;
