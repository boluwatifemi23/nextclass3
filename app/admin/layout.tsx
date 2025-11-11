import Link from "next/link";
import CartIcon from "@/components/CartIcon";

export default function AdminLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <div className="flex h-screen bg-gray-50">
          
            <aside className="w-64 bg-blue-900 text-white h-full overflow-y-auto flex flex-col justify-between">
                <div className="p-6 flex flex-col gap-6">
                  
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-bold tracking-wide">Admin</h1>
                        <CartIcon /> 
                    </div>

              
                    <nav className="flex flex-col gap-3 text-sm font-medium">
                        <Link className="hover:text-gray-200 transition" href="/admin">
                            Home
                        </Link>
                        <Link className="hover:text-gray-200 transition" href="/admin/dashboard">
                            Dashboard
                        </Link>
                        <Link className="hover:text-gray-200 transition" href="/admin/products">
                            Products
                        </Link>
                        <Link className="hover:text-gray-200 transition" href="/admin/cart">
                            Carts
                        </Link>
                        <Link className="hover:text-gray-200 transition" href="/admin/newproduct">
                            New Products
                        </Link>
                        <Link className="hover:text-gray-200 transition" href="/admin/new-client-product">
                            New Client Product
                        </Link>
                        
                    </nav>
                </div>

                
                <div className="p-6 border-t border-blue-800 text-xs text-gray-300">
                    © {new Date().getFullYear()}
                </div>
            </aside>

            <main className="flex-1 overflow-y-auto p-8">{children}</main>
        </div>
    );
}
