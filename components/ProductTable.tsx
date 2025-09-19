interface Product {
id: number;
title: string;
price: number;
category: string;
}


interface ProductTableProps {
products: Product[];
}


export default function ProductTable({ products }: ProductTableProps) {
return (
<table className="min-w-full border bg-red-500 shadow-md rounded">
<thead>
<tr className="bg-red-700 font-bold text-2xl text-gray-900">
<th className="p-2 border border-gray-900 ">Title</th>
<th className="p-2 border border-gray-900">Price</th>
<th className="p-2 border border-gray-900">Category</th>
</tr>
</thead>
<tbody>
{products.map((p) => (
<tr key={p.id} className="hover:bg-gray-50">
<td className="p-2 border">{p.title}</td>
<td className="p-2 border">${p.price}</td>
<td className="p-2 border">{p.category}</td>
</tr>
))}
</tbody>
</table>
);
}