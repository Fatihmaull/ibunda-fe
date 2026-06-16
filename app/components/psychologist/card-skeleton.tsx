import { Card } from "~/components/ui/card";
import { Skeleton } from "~/components/ui/skeleton";

export function PsychologistCardSkeleton() {
  return (
    <Card className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start">
      <Skeleton className="h-20 w-20 shrink-0 rounded-2xl" />
      <div className="flex flex-1 flex-col gap-3">
        <Skeleton className="h-5 w-32 rounded-full" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
      <Skeleton className="h-9 w-28 rounded-full" />
    </Card>
  );
}
