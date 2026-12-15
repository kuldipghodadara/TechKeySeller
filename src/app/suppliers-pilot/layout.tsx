import SubNav from "./SubNav";

export default function SuppliersPilotLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-6xl mx-auto">
      <SubNav />
      {children}
    </div>
  );
}
