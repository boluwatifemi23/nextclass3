import { addProduct } from "@/utils/action";



const Page = () => {
   
    

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <form  className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md border border-gray-200"action={addProduct}>
                <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                    New Product Page
                </h3>

                <div className="space-y-4">
                    <input
                        type="text"
                        name="title"
                        placeholder="Product Title"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    <input
                        type="text"
                        name="description"
                        placeholder="Product Description"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    <input
                        type="number"
                        name="price"
                        placeholder="Product Price"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    <input
                        type="text"
                        name="image"
                        placeholder="Product Image URL"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>

                <button
                    type="submit"
                    className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                    Submit
                </button>
            </form>
        </div>
    );
};

export default Page;

