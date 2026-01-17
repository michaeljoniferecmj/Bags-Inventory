import PaymentRow from "./PaymentRow";

export default function PaymentTable({
  payments = [],
  setPayments,
  onEdit,
  onDelete,
}) {
  return (
    <div className="bg-cardBg border border-borderLight rounded-2xl shadow-lg p-6 flex flex-col h-full">
      <div className="grid grid-cols-[60px_140px_1fr_140px_140px] gap-6 items-center text-sm text-center border border-borderLight rounded-xl px-3 py-3 bg-white shadow-sm font-bold text-blueDark">
        <div>#</div>
        <div>Date</div>
        <div>Amount</div>
        <div>Attachment</div>
        <div>Actions</div>
      </div>

      <div className="mt-3 max-h-[450px] overflow-y-auto  flex-1">
        <div className="space-y-3">
          {payments.map((p, i) => (
            <PaymentRow
              key={p.id || i}
              payment={p}
              index={i}
              setPayments={setPayments}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
