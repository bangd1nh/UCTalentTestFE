import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import type { Job } from "@/@types/index.type";

const levelLabel = (exp?: number) => {
   if (exp === undefined || exp === null) return "Khác";
   if (exp <= 0) return "Intern / Fresher";
   if (exp === 1) return "Junior";
   if (exp === 2) return "Mid-level";
   if (exp === 3) return "Senior";
   return `Level ${exp}`;
};

type Props = {
   job: Job;
};

export const JobCard = ({ job }: Props) => {
   const applied = job.appliedNum ?? job.jobApplies?.length ?? 0;

   return (
      <div className="flex h-full flex-col gap-4 rounded-2xl border bg-card/80 p-5 shadow-sm">
         <div className="flex items-start gap-4">
            {job.organization?.logoUrl && (
               <img
                  src={job.organization.logoUrl}
                  alt={job.organization.name ?? "Logo"}
                  className="h-12 w-12 rounded-lg border bg-white object-contain p-1"
               />
            )}
            <div className="flex-1 space-y-1">
               <Link to={`/jobs/${job.id ?? ""}`} className="text-lg font-semibold text-foreground hover:text-primary">
                  {job.title ?? "Chưa có tiêu đề"}
               </Link>
               <p className="text-sm text-muted-foreground">{job.organization?.name ?? "Ẩn danh"}</p>
               <p className="text-xs text-muted-foreground">
                  {job.location ?? "Không rõ địa điểm"} • {job.locationType ?? "N/A"} • {job.jobType ?? "N/A"}
               </p>
            </div>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
               {levelLabel(job.experienceLevel)}
            </span>
         </div>

         <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
            {job.salary && <span className="rounded-full bg-muted/60 px-3 py-1">Lương: {job.salary}</span>}
            <span className="rounded-full bg-muted/60 px-3 py-1">Ứng tuyển: {applied}</span>
            {job.viewedNum !== undefined && (
               <span className="rounded-full bg-muted/60 px-3 py-1">Lượt xem: {job.viewedNum}</span>
            )}
            {job.hiredNum !== undefined && (
               <span className="rounded-full bg-muted/60 px-3 py-1">Đã tuyển: {job.hiredNum}</span>
            )}
         </div>

         {job.about && (
            <div
               className="prose prose-sm max-w-none text-muted-foreground line-clamp-3 [&>ul]:list-disc [&>ul]:pl-4"
               dangerouslySetInnerHTML={{ __html: job.about }}
            />
         )}

         <div className="mt-auto flex items-center justify-between pt-2">
            <div className="text-xs text-muted-foreground">
               {job.status ?? "PUBLISHED"} • Cập nhật: {job.updatedAt ? new Date(job.updatedAt).toLocaleDateString() : "N/A"}
            </div>
            <Button size="sm" asChild>
               <Link to={`/jobs/${job.id ?? ""}`}>Xem chi tiết</Link>
            </Button>
         </div>
      </div>
   );
};