import { Battery, Signal, Wifi } from "lucide-react";

export default function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 py-2 bg-[var(--cream)] sticky top-0 z-50">
      <span className="text-[11px] font-semibold text-[var(--slate)] tracking-tight">
        9:41
      </span>
      <div className="flex items-center gap-1.5">
        <Signal size={12} strokeWidth={2} className="text-[var(--slate)]" />
        <Wifi size={12} strokeWidth={2} className="text-[var(--slate)]" />
        <Battery size={14} strokeWidth={2} className="text-[var(--slate)]" />
      </div>
    </div>
  );
}
