export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center">
      {children}
    </div>
  );
}
