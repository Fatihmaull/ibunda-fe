import { BriefcaseIcon, ThumbsUpIcon, UsersIcon } from "~/components/ui/icons";
import { cn } from "~/lib/utils";

interface RatingDisplayProps {
  sessions: number;
  helpedPercent: number;
  reviewsCount: number;
  experience: string;
  className?: string;
}

export function RatingDisplay({
  sessions,
  helpedPercent,
  reviewsCount,
  experience,
  className,
}: RatingDisplayProps) {
  return (
    <dl
      className={cn(
        "flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground",
        className,
      )}
    >
      <div className="inline-flex items-center gap-1.5">
        <UsersIcon className="h-4 w-4 text-primary" />
        <dt className="sr-only">Jumlah sesi</dt>
        <dd>
          {sessions.toLocaleString("id-ID")}+ <span>Sesi</span>
        </dd>
      </div>
      <div className="inline-flex items-center gap-1.5">
        <ThumbsUpIcon className="h-4 w-4 text-primary" />
        <dt className="sr-only">Tingkat terbantu</dt>
        <dd>
          <span className="font-semibold text-primary">{helpedPercent}%</span>{" "}
          Terbantu ({reviewsCount} Ulasan)
        </dd>
      </div>
      <div className="inline-flex items-center gap-1.5">
        <BriefcaseIcon className="h-4 w-4 text-primary" />
        <dt className="sr-only">Pengalaman</dt>
        <dd>{experience}</dd>
      </div>
    </dl>
  );
}
