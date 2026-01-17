export default function AddSummary({
  totalCapital,
  totalGross,
  totalNet,
  totalProfit,
}) {
  const format = (n) => `₱ ${Number(n || 0).toFixed(2)}`;

  return (
    <div className="w-full h-full flex flex-col">
      <h2 className="text-xl font-bold text-blueDark mb-4">Summary</h2>
      <div className="h-full flex flex-col justify-between text-sm text-textDark">
        <div className="flex justify-between border-b border-borderLight pb-2">
          <span>Total Capital</span>
          <span className="font-semibold text-bluePrimary">
            {format(totalCapital)}
          </span>
        </div>

        <div className="flex justify-between border-b border-borderLight pb-2">
          <span>Total Expected Gross</span>
          <span className="font-semibold text-bluePrimary">
            {format(totalGross)}
          </span>
        </div>

        <div className="flex justify-between border-b border-borderLight pb-2">
          <span>Total Expected Net Income</span>
          <span className="font-semibold text-bluePrimary">
            {format(totalNet)}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Total Profit (after 20%)</span>
          <span className="font-semibold text-bluePrimary">
            {format(totalProfit)}
          </span>
        </div>
      </div>
    </div>
  );
}
