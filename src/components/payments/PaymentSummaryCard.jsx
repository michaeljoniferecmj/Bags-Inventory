import dayjs from "dayjs";
import { useBags } from "../../context/BagContext";

export default function PaymentSummaryCard({ payments = [] }) {
  const { bags } = useBags();

  // Compute totals
  const totalPayments = payments.reduce(
    (sum, p) => sum + Number(p.amount || 0),
    0
  );
  const totalCapital = bags.reduce((sum, b) => sum + Number(b.capital || 0), 0);
  const remainingBalance = totalCapital - totalPayments;

  const formatPeso = (n) =>
    `₱${Number(n || 0).toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <div className="bg-cardBg border border-borderLight rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-blueDark mb-5 text-center">
        Payment Summary
      </h2>

      <div className="grid grid-cols-1 gap-4">
        {/* Total Payments */}
        <div className="bg-white border border-borderLight rounded-xl p-3 text-center shadow-sm">
          <p className="text-xs font-semibold text-blueDark">
            Total Payments Made
          </p>
          <p className="text-xl font-bold text-bluePrimary mt-1">
            {formatPeso(totalPayments)}
          </p>
        </div>

        {/* Remaining Balance */}
        <div className="bg-white border border-borderLight rounded-xl p-3 text-center shadow-sm">
          <p className="text-xs font-semibold text-blueDark">
            Remaining Balance
          </p>
          <p
            className={`text-xl font-bold mt-1 ${
              remainingBalance < 0
                ? "text-red-500"
                : remainingBalance <= 1
                ? "text-green-600"
                : "text-bluePrimary"
            }`}
          >
            {formatPeso(remainingBalance)}
          </p>
        </div>

        {/* Date awareness */}
        <div className="bg-white border border-borderLight rounded-xl p-2 text-center opacity-80 text-xs text-textDark">
          As of {dayjs().format("MMM D, YYYY")}
        </div>
      </div>
    </div>
  );
}
