


// frontend/src/app/(dashboard)/dashboard/loading.tsx

export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-[#22c55e] border-t-transparent rounded-full animate-spin" />
        <p className="text-[#666] text-sm">Loading...</p>
      </div>
    </div>
  );
}

