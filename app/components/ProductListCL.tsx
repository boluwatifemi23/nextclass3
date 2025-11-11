"use client"

import useSWR from "swr";
import { Product } from "@/utils/type";

// ?. Null safe Operator
const fetcher = (url: string) => fetch(url).then(res => res.json());
const ProductListCL = () => {
    const { data, error, isLoading } = useSWR<Product[]>("https://fakestoreapi.com/products", fetcher)
    
    if(isLoading) {return "Loading..."}
    if(error) {return "Error loading products"}


    return (<div>
        {data && data.map((each) => 
            <div key={each.id}></div>
        )}
    </div>
    )
}

export default ProductListCL;