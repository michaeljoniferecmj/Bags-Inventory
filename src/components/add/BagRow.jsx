export default function BagRow({ bag, onDelete }) {
  const fmt = (n) => `PHP ${Number(n).toFixed(2)}`;

  return (
    <div className="grid grid-cols-8 gap-4 items-center text-xs text-center border border-borderLight rounded-2xl p-3 bg-white shadow-sm">
      <div>{bag.date}</div>
      <div className="font-semibold text-bluePrimary">{bag.brand}</div>
      <div>{bag.color}</div>
      <div>{fmt(bag.capital)}</div>
      <div>{fmt(bag.sPrice)}</div>
      <div>{fmt(bag.after20)}</div>
      <div>{fmt(bag.profit)}</div>

      {/* ACTIONS COLUMN */}
      <div className="flex justify-center gap-2">
        <button className="text-blueAccent font-semibold">Edit</button>
        <button
          onClick={() => onDelete(bag.id)}
          className="text-red-500 font-semibold"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
