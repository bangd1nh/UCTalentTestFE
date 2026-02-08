import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useJobs } from "@/hooks/useJobs";
import type { Job } from "@/@types/index.type";
import { useUserStore } from "@/store/authStore";
import { useToastStore } from "@/store/useToastStore";
import { ApplyJobModal } from "@/components/Jobs/ApplyJobModal";

const JobDetailPage = () => {
   const navigate = useNavigate();
   const user = useUserStore((s) => s.user);
   const addToast = useToastStore((s) => s.addToast);
   const [openApply, setOpenApply] = useState(false);

   const { id } = useParams<{ id: string }>();
   const { data: jobs = [], isLoading, isError, refetch } = useJobs();

   const job = useMemo(
      () => jobs.find((j: Job) => String(j.id) === String(id)),
      [jobs, id],
   );

   const handleApplyClick = () => {
      if (!user || user.role !== "candidate") {
         addToast("warning", "Vui lòng đăng nhập với vai trò ứng viên để ứng tuyển.");
         navigate("/login", { replace: true });
         return;
      }
      setOpenApply(true);
   };

   const handleSubmitApply = () => {
      // TODO: call API apply job with payload (includes coverLetter)
      addToast("success", "Đã gửi ứng tuyển thành công.");
      setOpenApply(false);
   };

   if (isLoading) {
      return <div className="flex justify-center py-16 text-muted-foreground">Đang tải thông tin việc làm...</div>;
   }

   if (isError) {
      return (
         <div className="flex flex-col items-center gap-3 py-16">
            <p className="text-destructive">Không tải được thông tin việc làm.</p>
            <Button variant="outline" onClick={() => refetch()}>Thử lại</Button>
         </div>
      );
   }

   if (!job) {
      return (
         <div className="flex flex-col items-center gap-3 py-16">
            <p className="text-muted-foreground">Không tìm thấy việc làm.</p>
            <Button asChild>
               <Link to="/jobs">Quay lại danh sách</Link>
            </Button>
         </div>
      );
   }

   const applied = job.appliedNum ?? job.jobApplies?.length ?? 0;

   return (
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
         <div className="flex flex-wrap items-start gap-4 rounded-2xl border bg-card/80 p-6 shadow-sm">
            {job.organization?.logoUrl && (
               <img
                  src={job.organization.logoUrl}
                  alt={job.organization.name ?? "Logo"}
                  className="h-14 w-14 rounded-lg border bg-white object-contain p-2"
               />
            )}
            <div className="flex-1 space-y-1">
               <h1 className="text-2xl font-semibold text-foreground">{job.title}</h1>
               <p className="text-sm text-muted-foreground">{job.organization?.name ?? "Ẩn danh"}</p>
               <p className="text-xs text-muted-foreground">
                  {job.location ?? "Không rõ địa điểm"} • {job.locationType ?? "N/A"} • {job.jobType ?? "N/A"}
               </p>
               <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                  {job.salary && <span className="rounded-full bg-muted/60 px-3 py-1">Lương: {job.salary}</span>}
                  <span className="rounded-full bg-muted/60 px-3 py-1">Ứng tuyển: {applied}</span>
                  {job.viewedNum !== undefined && (
                     <span className="rounded-full bg-muted/60 px-3 py-1">Lượt xem: {job.viewedNum}</span>
                  )}
               </div>
            </div>
            <Button size="sm" onClick={handleApplyClick}>Ứng tuyển ngay</Button>
         </div>

         <div className="grid gap-6">
            {job.about && (
               <Section title="Giới thiệu">
                  <div dangerouslySetInnerHTML={{ __html: job.about }} />
               </Section>
            )}
            {job.responsibilities && (
               <Section title="Trách nhiệm chính">
                  <div dangerouslySetInnerHTML={{ __html: job.responsibilities }} />
               </Section>
            )}
            {job.benefits && (
               <Section title="Quyền lợi">
                  <div dangerouslySetInnerHTML={{ __html: job.benefits }} />
               </Section>
            )}
            {job.minimumQualifications && (
               <Section title="Yêu cầu tối thiểu">
                  <div dangerouslySetInnerHTML={{ __html: job.minimumQualifications }} />
               </Section>
            )}
            {job.preferredRequirement && (
               <Section title="Ưu tiên">
                  <div dangerouslySetInnerHTML={{ __html: job.preferredRequirement }} />
               </Section>
            )}
         </div>

         <ApplyJobModal
            open={openApply}
            onClose={() => setOpenApply(false)}
            onSubmit={handleSubmitApply}
            jobTitle={job.title}
         />
      </div>
   );
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
   <section className="rounded-2xl border bg-card/70 p-5 shadow-sm space-y-2">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      <div className="prose prose-sm max-w-none text-muted-foreground [&>ul]:list-disc [&>ul]:pl-5 [&>ol]:list-decimal [&>ol]:pl-5">
         {children}
      </div>
   </section>
);

export default JobDetailPage;