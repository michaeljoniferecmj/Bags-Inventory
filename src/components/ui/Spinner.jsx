export default function Spinner() {
  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-t-bluePrimary rounded-full animate-spin"></div>
    </div>
  );
}
