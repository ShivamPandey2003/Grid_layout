export default function DateTabs({ dates, active, onChange }:{dates:any[], active:string, onChange:(key:string)=>void}) {
  return (
    <div className="flex gap-3 mb-4">
      {dates.map((d) => (
        <button
          key={d.key}
          onClick={() => onChange(d.key)}
          className={`px-4 py-2 rounded-lg text-sm ${
            active === d.key ? "bg-green-600 text-white" : "bg-gray-200"
          }`}
        >
          {d.label}
        </button>
      ))}
    </div>
  );
}
