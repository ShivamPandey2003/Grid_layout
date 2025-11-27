export default function CategoryFilter({ selected, onChange }:{ selected:string|null, onChange:(category:string|null)=>void }) {
  const filters = ["Technical", "Activity", "Open", "Lunch"];

  return (
    <div className="flex gap-3 my-4">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => onChange(f === selected ? null : f)}
          className={`px-3 py-1 rounded-lg text-sm border 
            ${f === selected ? "bg-gray-900 text-white" : "bg-gray-100"}`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
