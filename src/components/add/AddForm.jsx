import { useState, useRef } from "react";

export default function AddForm({ onAdd }) {
  const [brand, setBrand] = useState("");
  const [color, setColor] = useState("");
  const [capital, setCapital] = useState("");
  const [sPrice, setSPrice] = useState("");

  const brandRef = useRef(null);

  function submitBag() {
    if (!brand || !color || !capital || !sPrice) return;
    onAdd({ brand, color, capital, sPrice });
    setBrand("");
    setColor("");
    setCapital("");
    setSPrice("");
    brandRef.current?.focus();
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      submitBag();
    }
  }

  function blockInvalidNumberInput(e) {
    // Blocks letters and unwanted symbols in number fields
    const invalidKeys = ["e", "E", "-", "+", "."];
    if (invalidKeys.includes(e.key)) {
      e.preventDefault();
    }
  }

  return (
    <div className="w-full" onKeyDown={handleKeyDown}>
      <div className="grid grid-cols-4 gap-6 text-center text-blueDark font-semibold mb-4">
        <span>Brand</span>
        <span>Color</span>
        <span>Capital</span>
        <span>Selling Price</span>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <input
          placeholder="Brand"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="border border-borderLight rounded-xl p-3 bg-white text-sm text-center"
          onKeyDown={handleKeyDown}
          ref={brandRef}
        />
        <input
          placeholder="Color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="border border-borderLight rounded-xl p-3 bg-white text-sm text-center"
          onKeyDown={handleKeyDown}
        />
        <input
          placeholder="Capital"
          value={capital}
          onChange={(e) => setCapital(e.target.value)}
          type="number"
          className="border border-borderLight rounded-xl p-3 bg-white text-sm text-center"
          onKeyDown={blockInvalidNumberInput}
          inputMode="decimal"
        />
        <input
          placeholder="Selling Price"
          value={sPrice}
          onChange={(e) => setSPrice(e.target.value)}
          type="number"
          className="border border-borderLight rounded-xl p-3 bg-white text-sm text-center"
          onKeyDown={blockInvalidNumberInput}
          inputMode="decimal"
        />
      </div>

      <div className="flex justify-center mt-6">
        <button
          onClick={submitBag}
          className="px-14 py-3 rounded-2xl bg-bluePrimary text-white font-bold shadow-sm hover:shadow-md transition-all text-sm"
        >
          Add Item
        </button>
      </div>
    </div>
  );
}
