import { useState } from "react";

export default function AddTable({ bags = [], setBags, deleteBag }) {
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    brand: "",
    color: "",
    capital: "",
    sPrice: "",
  });

  const formatPeso = (n) =>
    `₱${Number(n || 0).toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  function startEdit(bag) {
    setEditId(bag.id);
    setEditData({
      brand: bag.brand,
      color: bag.color,
      capital: bag.capital,
      sPrice: bag.sPrice,
    });
  }

  function handleEditChange(e) {
    setEditData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function saveEdit(id) {
    setBags((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;

        const newSPrice = Number(editData.sPrice);
        const newCapital = Number(editData.capital);

        return {
          ...b,
          brand: editData.brand,
          color: editData.color,
          capital: newCapital,
          sPrice: newSPrice,
          after20: (newSPrice * 0.8).toFixed(2),
          profit: (newSPrice * 0.8 - newCapital).toFixed(2),
        };
      })
    );
    setEditId(null);
  }

  function cancelEdit() {
    setEditId(null);
  }

  const gridCols = "grid-cols-[60px_repeat(7,1fr)_150px]";

  return (
    <div className="w-full">
      {/* HEADER (capsule style like rows, FULL WIDTH) */}
      <div
        className={`w-full grid ${gridCols} gap-6 items-center text-base text-center border border-borderLight rounded-xl px-3 py-4 bg-white shadow-sm `}
      >
        <div className="font-bold text-bluePrimary">#</div>
        <div className="font-bold text-bluePrimary">Date</div>
        <div className="font-bold text-bluePrimary">Brand</div>
        <div className="font-bold text-bluePrimary">Color</div>
        <div className="font-bold text-bluePrimary">Capital</div>
        <div className="font-bold text-bluePrimary">S Price</div>
        <div className="font-bold text-bluePrimary">After 20%</div>
        <div className="font-bold text-bluePrimary">Profit</div>
        <div className="font-bold text-bluePrimary">Actions</div>
      </div>

      {/* ROWS */}
      <div className="mt-3 max-h-[420px] overflow-y-auto">
        <div className="space-y-3 mt-3">
          {bags.map((bag, index) => (
            <div
              key={bag.id}
              className={`w-full grid ${gridCols} gap-6 items-center text-base text-center border border-borderLight rounded-xl px-3 py-4 bg-white shadow-sm `}
            >
              {/* # */}
              <div className="font-bold">{index + 1}</div>

              {/* Date */}
              <div>{bag.date}</div>

              {/* Brand */}
              {editId === bag.id ? (
                <input
                  name="brand"
                  value={editData.brand}
                  onChange={handleEditChange}
                  className="border border-borderLight rounded-lg p-2 text-center text-sm w-full"
                />
              ) : (
                <div className="truncate">{bag.brand}</div>
              )}

              {/* Color */}
              {editId === bag.id ? (
                <input
                  name="color"
                  value={editData.color}
                  onChange={handleEditChange}
                  className="border border-borderLight rounded-lg p-2 text-center text-sm w-full"
                />
              ) : (
                <div className="truncate">{bag.color}</div>
              )}

              {/* Capital */}
              {editId === bag.id ? (
                <input
                  name="capital"
                  type="number"
                  value={editData.capital}
                  onChange={handleEditChange}
                  className="border border-borderLight rounded-lg p-2 text-center text-sm w-full"
                />
              ) : (
                <div>{formatPeso(bag.capital)}</div>
              )}

              {/* S Price */}
              {editId === bag.id ? (
                <input
                  name="sPrice"
                  type="number"
                  value={editData.sPrice}
                  onChange={handleEditChange}
                  className="border border-borderLight rounded-lg p-2 text-center text-sm w-full"
                />
              ) : (
                <div>{formatPeso(bag.sPrice)}</div>
              )}

              {/* After 20% */}
              <div>{formatPeso(bag.after20)}</div>

              {/* Profit */}
              <div>{formatPeso(bag.profit)}</div>

              {/* Actions */}
              <div className="flex justify-center gap-3">
                {editId === bag.id ? (
                  <>
                    <button
                      onClick={() => saveEdit(bag.id)}
                      className="text-green-700 border border-green-200 px-3 py-1 rounded-lg text-xs bg-white hover:bg-green-50"
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="text-gray-700 border border-gray-200 px-3 py-1 rounded-lg text-xs bg-white hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEdit(bag)}
                      className="text-blueAccent border border-blue-200 px-3 py-1 rounded-lg text-xs bg-white hover:bg-blue-50"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteBag(bag.id)}
                      className="text-red-600 border border-red-200 px-3 py-1 rounded-lg text-xs bg-white hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}

          {bags.length === 0 && (
            <p className="text-center text-base text-textDark opacity-60 py-6">
              No items added yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
