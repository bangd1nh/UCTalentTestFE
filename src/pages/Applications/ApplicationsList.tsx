import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useJobs } from "@/hooks/useJobs";
import type { Job, JobApply } from "@/@types/index.type";
import { Pagination } from "../Common/Pagination";
import { useQueryClient } from "@tanstack/react-query";
import { useUserStore } from "@/store/authStore";
import { useToastStore } from "@/store/useToastStore";
import { ConfirmStatusModal } from "@/components/Applications/ConfirmStatusModal";

type ApplicationItem = JobApply & {
   jobTitle?: string;
   jobId?: string | number;
   location?: string;
};

const getStatusClasses = (status?: string) => {
   switch (status) {
      case "UNDER_REVIEW":
         return "bg-amber-100 text-amber-800 border border-amber-200";
      case "INTERVIEWING":
         return "bg-blue-100 text-blue-800 border border-blue-200";
      case "OFFERING":
         return "bg-emerald-100 text-emerald-800 border border-emerald-200";
      case "EMAIL_SENT":
         return "bg-violet-100 text-violet-800 border border-violet-200";
      case "REJECTED":
         return "bg-rose-100 text-rose-800 border border-rose-200";
      default:
         return "bg-slate-100 text-slate-800 border border-slate-200";
   }
};

const ApplicationsList = () => {
   const { data: jobs = [], isLoading, isError, refetch } = useJobs();
   const [statusFilter, setStatusFilter] = useState<string>("ALL");
   const [locationFilter, setLocationFilter] = useState<string>("ALL");
   const [keyword, setKeyword] = useState<string>("");
   const [page, setPage] = useState(1);
   const pageSize = 6;

   const queryClient = useQueryClient();
   const user = useUserStore((s) => s.user);
   const addToast = useToastStore((s) => s.addToast);

   const applications: ApplicationItem[] = useMemo(
      () =>
         jobs.flatMap((job: Job) =>
            (job.jobApplies ?? []).map((app) => ({
               ...app,
               jobTitle: job.title,
               jobId: job.id,
               location: job.location,
            })),
         ),
      [jobs],
   );

   const statuses = useMemo(() => {
      const set = new Set<string>();
      applications.forEach((a) => a.status && set.add(a.status));
      return ["ALL", ...Array.from(set)];
   }, [applications]);

   const locations = useMemo(() => {
      const set = new Set<string>();
      applications.forEach((a) => a.location && set.add(a.location));
      return ["ALL", ...Array.from(set)];
   }, [applications]);

   const filtered = useMemo(() => {
      const kw = keyword.trim().toLowerCase();
      return applications.filter((a) => {
         const matchStatus =
            statusFilter === "ALL" || a.status === statusFilter;
         const matchLocation =
            locationFilter === "ALL" || a.location === locationFilter;
         const matchKeyword =
            !kw ||
            [
               a.talent?.user?.name,
               a.talent?.user?.email,
               a.jobTitle,
               a.location,
               a.candidateWalletAddress?.address,
            ]
               .filter(Boolean)
               .some((v) => String(v).toLowerCase().includes(kw));

         return matchStatus && matchLocation && matchKeyword;
      });
   }, [applications, statusFilter, locationFilter, keyword]);

   const paged = useMemo(() => {
      const start = (page - 1) * pageSize;
      return filtered.slice(start, start + pageSize);
   }, [filtered, page]);

   const [pendingChange, setPendingChange] = useState<{
      jobId?: Job["id"];
      appId?: string;
      newStatus?: string;
      currentStatus?: string;
      candidateName?: string;
      jobTitle?: string;
   } | null>(null);

   if (isLoading) {
      return (
         <div className="flex justify-center py-16 text-muted-foreground">
            Đang tải đơn ứng tuyển...
         </div>
      );
   }

   if (isError) {
      return (
         <div className="flex flex-col items-center gap-3 py-16">
            <p className="text-destructive">
               Không tải được danh sách đơn ứng tuyển.
            </p>
            <Button variant="outline" onClick={() => refetch()}>
               Thử lại
            </Button>
         </div>
      );
   }

   if (applications.length === 0) {
      return (
         <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="rounded-xl border bg-card/70 p-6 text-center text-muted-foreground">
               Chưa có đơn ứng tuyển nào.
            </div>
         </div>
      );
   }

   const requestUpdateStatus = (
      jobId: Job["id"],
      appId: string,
      newStatus: string,
      currentStatus?: string,
      candidateName?: string,
      jobTitle?: string,
   ) => {
      if (newStatus === currentStatus) return;
      setPendingChange({
         jobId,
         appId,
         newStatus,
         currentStatus,
         candidateName,
         jobTitle,
      });
   };

   const confirmUpdateStatus = () => {
      if (
         !pendingChange?.jobId ||
         !pendingChange.appId ||
         !pendingChange.newStatus
      ) {
         setPendingChange(null);
         return;
      }
      const { jobId, appId, newStatus } = pendingChange;
      if (!user || user.role !== "recruiter") {
         addToast(
            "warning",
            "Chỉ nhà tuyển dụng mới được cập nhật trạng thái.",
         );
         setPendingChange(null);
         return;
      }
      // TODO: gọi API cập nhật trạng thái ứng tuyển
      queryClient.setQueryData<Job[]>(["jobs"], (prev) => {
         if (!prev) return prev;
         return prev.map((job) =>
            String(job.id) !== String(jobId)
               ? job
               : {
                    ...job,
                    jobApplies: (job.jobApplies ?? []).map((app) =>
                       app.id === appId ? { ...app, status: newStatus } : app,
                    ),
                 },
         );
      });
      addToast("success", "Cập nhật trạng thái thành công.");
      setPendingChange(null);
   };

   return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
         <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
               <h1 className="text-2xl font-semibold text-foreground">
                  Đơn ứng tuyển
               </h1>
               <p className="text-sm text-muted-foreground">
                  Tổng cộng: {filtered.length}
               </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
               <input
                  value={keyword}
                  onChange={(e) => {
                     setKeyword(e.target.value);
                     setPage(1);
                  }}
                  placeholder="Tìm theo tên, email, job, địa điểm..."
                  className="h-9 w-64 rounded-lg border bg-background px-3 text-sm"
               />
               <select
                  value={statusFilter}
                  onChange={(e) => {
                     setStatusFilter(e.target.value);
                     setPage(1);
                  }}
                  className="h-9 rounded-lg border bg-background px-3 text-sm"
               >
                  {statuses.map((st) => (
                     <option key={st} value={st}>
                        {st === "ALL" ? "Tất cả trạng thái" : st}
                     </option>
                  ))}
               </select>
               <select
                  value={locationFilter}
                  onChange={(e) => {
                     setLocationFilter(e.target.value);
                     setPage(1);
                  }}
                  className="h-9 rounded-lg border bg-background px-3 text-sm"
               >
                  {locations.map((loc) => (
                     <option key={loc} value={loc}>
                        {loc === "ALL" ? "Tất cả địa điểm" : loc}
                     </option>
                  ))}
               </select>
               <Button variant="outline" size="sm" onClick={() => refetch()}>
                  Refresh
               </Button>
            </div>
         </div>

         <div className="grid gap-4 lg:grid-cols-2">
            {paged.map((app) => {
               const user = app.talent?.user;
               return (
                  <div
                     key={app.id}
                     className="flex h-full flex-col gap-3 rounded-2xl border bg-card/80 p-5 shadow-sm"
                  >
                     <div className="flex items-start justify-between gap-3">
                        <div>
                           <div className="text-sm font-semibold text-foreground">
                              {user?.name ?? "Ẩn danh"}
                           </div>
                           <div className="text-xs text-muted-foreground">
                              {user?.email ?? "Không có email"}
                           </div>
                        </div>
                        <span
                           className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(app.status)}`}
                        >
                           {app.status ?? "UNKNOWN"}
                        </span>
                     </div>

                     <div className="text-sm text-muted-foreground">
                        Ví: {app.candidateWalletAddress?.address ?? "N/A"}
                     </div>

                     <div className="rounded-xl border bg-background/60 p-3 text-sm">
                        <div className="font-semibold text-foreground">
                           {app.jobTitle ?? "Chưa có tiêu đề"}
                        </div>
                        <div className="text-xs text-muted-foreground">
                           {app.location ?? "Không rõ địa điểm"}
                        </div>
                        {app.recruiterData?.matchScore !== undefined && (
                           <div className="mt-1 text-xs text-muted-foreground">
                              Match score: {app.recruiterData.matchScore}%
                           </div>
                        )}
                        {app.recruiterData?.summary && (
                           <p className="mt-2 line-clamp-3 text-xs text-muted-foreground">
                              {app.recruiterData.summary}
                           </p>
                        )}
                        <div className="mt-3 flex items-center gap-2 text-xs">
                           <span className="text-muted-foreground">
                              Trạng thái:
                           </span>
                           <select
                              value={app.status}
                              onChange={(e) =>
                                 requestUpdateStatus(
                                    app.jobId,
                                    app.id,
                                    e.target.value,
                                    app.status,
                                    user?.name ?? undefined,
                                    app.jobTitle ?? undefined,
                                 )
                              }
                              className="h-8 rounded-lg border bg-background px-2 text-xs"
                           >
                              {statuses.map((st) => (
                                 <option
                                    key={st}
                                    value={st === "ALL" ? app.status : st}
                                 >
                                    {st === "ALL" ? "—" : st}
                                 </option>
                              ))}
                           </select>
                        </div>
                     </div>

                     <div className="mt-auto flex items-center justify-between text-xs text-muted-foreground">
                        <span>
                           Ngày tạo:{" "}
                           {app.createdAt
                              ? new Date(app.createdAt).toLocaleDateString()
                              : "N/A"}
                        </span>
                        <Button size="sm" variant="outline" asChild>
                           <Link to={`/jobs/${app.jobId ?? ""}`}>Xem job</Link>
                        </Button>
                     </div>
                  </div>
               );
            })}
         </div>

         <Pagination
            page={page}
            pageSize={pageSize}
            total={filtered.length}
            onChange={(p) => setPage(p)}
         />

         <ConfirmStatusModal
            open={!!pendingChange}
            onClose={() => setPendingChange(null)}
            onConfirm={confirmUpdateStatus}
            currentStatus={pendingChange?.currentStatus}
            nextStatus={pendingChange?.newStatus}
            candidateName={pendingChange?.candidateName}
            jobTitle={pendingChange?.jobTitle}
         />
      </div>
   );
};

export default ApplicationsList;
