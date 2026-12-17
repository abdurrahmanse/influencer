import { Compass } from "lucide-react";

export default function Loading() {
  return (
    <div className="grid min-h-dvh place-items-center">
      <div className="flex flex-col items-center gap-4 text-muted-foreground">
        <Compass className="size-10 animate-spin-slow text-primary" />
        <p className="text-xs font-bold tracking-[0.3em] uppercase">Loading</p>
      </div>
    </div>
  );
}
