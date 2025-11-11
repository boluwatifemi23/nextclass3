import ProductListS from "@/components/ProductListS";
import { Suspense } from "react";

const Page = () => {
    return(
        <Suspense fallback={<div>Loading Products...</div>}>
        <ProductListS/>
        </Suspense>
    )
    }

    export default Page;