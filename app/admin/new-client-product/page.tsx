"use client";

import { addProduct } from "@/utils/action";
import { useRef, useTransition } from "react";



const Page = () => {
    const titleRef = useRef<HTMLInputElement>(null);
    const descriptionRef = useRef<HTMLInputElement>(null);
    const priceRef = useRef<HTMLInputElement>(null);
    const imageRef = useRef<HTMLInputElement>(null);
    
    // const [state, action, pending] = useActionState(addProduct, false);
    const [isPending, startTransition] = useTransition();
    const uploadProduct = async () => {
        const title = titleRef.current?.value
        const description = descriptionRef.current?.value
        const price = priceRef.current?.value
        const image = imageRef.current?.value

        if (title && description && price && image) {
            // await addProduct({
            //     title,
            //     description,
            //     price,
            //     image

            startTransition(async() => {
                await addProduct({title, description, price, image});
            }) 
    }
}
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <form  className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md border border-gray-200">
                <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                    New Product Page
                </h3>

                <div className="space-y-4">
                    <input
                        type="text"
                        name="title"
                        ref={titleRef}
                        placeholder="Product Title"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    <input
                        type="text"
                        name="description"
                        ref={descriptionRef}
                        placeholder="Product Description"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    <input
                        type="number"
                        name="price"
                        ref={priceRef}
                        placeholder="Product Price"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    <input
                        type="text"
                        name="image"
                        ref={imageRef}
                        placeholder="Product Image URL"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>

                <button
                    onClick={uploadProduct}
                >
                    {isPending ? "Submitting..." : "Submit"}
                </button>
            </form>
        </div>
    );
};

export default Page;

