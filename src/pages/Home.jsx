import { useEffect, useState } from "react"; // ← ADD THIS
import Navbar from "../components/add/Navbar";
import MonthlySummary from "../components/home/MonthlySummary";
import YearlySummary from "../components/home/YearlySummary";
import MonthlyGraph from "../components/home/MonthlyGraph";
import YearlyGraph from "../components/home/YearlyGraph";
import dayjs from "dayjs";
import { useBags } from "../context/BagContext";
import Spinner from "../components/ui/Spinner";

export default function Home() {
  const { bags, fetchBags } = useBags(); // ← MODIFY THIS (include fetchBags)
  const [loading, setLoading] = useState(true); // ← ADD THIS

  useEffect(() => {
    async function init() {
      if (fetchBags) await fetchBags(); // call the fetch from Supabase
      setLoading(false); // stop loading after first fetch
    }
    init();
  }, []);

  if (loading) {
    return <Spinner />;
  }
  const totalCapital = bags.reduce((sum, b) => sum + Number(b.capital || 0), 0);
  const totalGross = bags.reduce((sum, b) => sum + Number(b.sPrice || 0), 0);
  const totalNet = totalGross * 0.8;
  const totalProfit = bags.reduce(
    (sum, b) => sum + (Number(b.sPrice || 0) * 0.8 - Number(b.capital || 0)),
    0
  );

  const currentMonth = dayjs().format("MMMM YYYY");
  const currentYear = dayjs().format("YYYY");

  return (
    <div className="min-h-screen bg-softBg flex flex-col">
      <Navbar />

      <div className="w-full max-w-[1700px] mx-auto px-8">
        <main className="grid grid-cols-1 gap-6 mt-4">
          {/* ROW 1 → MONTHLY SUMMARY + MONTHLY GRAPH */}
          <div className="grid grid-cols-[30%_70%] gap-6 w-full style={{ height: 300 }}">
            <MonthlySummary
              month={currentMonth}
              totalCapital={totalCapital}
              totalGross={totalGross}
              totalNet={totalNet}
              totalProfit={totalProfit}
            />
            <MonthlyGraph
              title={`Monthly Graph (${currentMonth})`}
              data={bags}
            />
          </div>

          {/* ROW 2 → YEARLY SUMMARY + YEARLY GRAPH */}
          <div className="grid grid-cols-[30%_70%] gap-6 w-full style={{ height: 300 }}">
            <YearlySummary
              year={currentYear}
              totalCapital={totalCapital}
              totalGross={totalGross}
              totalNet={totalNet}
              totalProfit={totalProfit}
            />
            <YearlyGraph title={`Yearly Graph (${currentYear})`} data={bags} />
          </div>
        </main>
      </div>

      <footer className="mt-auto text-center pb-5 text-xs text-textDark opacity-60">
        © 2026 Bags Emporium Inventory System
      </footer>
    </div>
  );
}
