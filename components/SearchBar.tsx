interface SearchBarProps {
value: string;
onChange: (value: string) => void;
}


export default function SearchBar({ value, onChange }: SearchBarProps) {
return (
<input
type="text"
value={value}
onChange={(e) => onChange(e.target.value)}
placeholder="Search products by title..."
className="w-full p-2 border rounded mb-4 bg-gray-400"
/>
);
}