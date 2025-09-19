'use client';
import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useProducts } from "../lib/queries";
import SkeletonLoader from "../components/SkeletonLoader";
import SearchBar from "../components/SearchBar";
import ProductTable from "../components/ProductTable";


const queryClient = new QueryClient();


export default function Page() {
return (
<QueryClientProvider client={queryClient}>
<ProductList />
</QueryClientProvider>
);
}


function ProductList() {
const { data, isLoading, isError } = useProducts();
const [search, setSearch] = useState("");


if (isLoading) return <SkeletonLoader />;
if (isError) return <p className="text-red-500">Failed to load products.</p>;


const filteredProducts = data.filter((p: any) =>
p.title.toLowerCase().includes(search.toLowerCase())
);


return (
<div className="p-4 max-w-3xl mx-auto my-10 bg-red-800">
<h1 className="text-2xl text-center text-white font-bold mb-4">PRODUCT LIST</h1>
<SearchBar value={search} onChange={setSearch} />
<ProductTable products={filteredProducts} />
</div>
);
}