import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { useJobs } from "@/hooks/useJobs";
import type { Job } from "@/@types/index.type";
import { JobCard } from "@/components/Jobs/JobCard";
import { Pagination } from "@/pages/Common/Pagination";

const JobPage = () => {
   const { data: jobs = [], isLoading, isError, refetch } = useJobs();

   const [keyword, setKeyword] = useState("");
   const [locationFilter, setLocationFilter] = useState("ALL");
   const [typeFilter, setTypeFilter] = useState("ALL");
   const [expFilter, setExpFilter] = useState("ALL");
   const [page, setPage] = useState(1);
   const pageSize = 6;

   const locations = useMemo(() => {
      const set = new Set<string>();
      jobs.forEach((j) => j.location && set.add(j.location));
      return ["ALL", ...Array.from(set)];
   }, [jobs]);

   const jobTypes = useMemo(() => {
      const set = new Set<string>();
      jobs.forEach((j) => j.jobType && set.add(j.jobType));
      return ["ALL", ...Array.from(set)];
   }, [jobs]);


   const filtered = useMemo(() => {
      const kw = keyword.trim().toLowerCase();
      return jobs.filter((j) => {
         const matchKw =
            !kw ||
            [j.title, j.organization?.name, j.location, j.about]
               .filter(Boolean)
               .some((v) => String(v).toLowerCase().includes(kw));

         const matchLoc =
            locationFilter === "ALL" || j.location === locationFilter;
         const matchType = typeFilter === "ALL" || j.jobType === typeFilter;
         const matchExp =
            expFilter === "ALL" ||
            String(j.experienceLevel ?? "") === expFilter ||
            (expFilter === "3" && (j.experienceLevel ?? 0) > 3);

         return matchKw && matchLoc && matchType && matchExp;
      });
   }, [jobs, keyword, locationFilter, typeFilter, expFilter]);

   const paged = useMemo(() => {
      const start = (page - 1) * pageSize;
      return filtered.slice(start, start + pageSize);
   }, [filtered, page]);

   if (isLoading) {
      return (
         <div className="flex justify-center py-16 text-muted-foreground">
            Đang tải danh sách việc làm...
         </div>
      );
   }

   if (isError) {
      return (
         <div className="flex flex-col items-center gap-3 py-16">
            <p className="text-destructive">
               Không tải được danh sách việc làm.
            </p>
            <Button variant="outline" onClick={() => refetch()}>
               Thử lại
            </Button>
         </div>
      );
   }

   return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
         <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
               <h1 className="text-2xl font-semibold text-foreground">
                  Danh sách việc làm
               </h1>
               <p className="text-sm text-muted-foreground">
                  Các vị trí đang mở
               </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
               <input
                  value={keyword}
                  onChange={(e) => {
                     setKeyword(e.target.value);
                     setPage(1);
                  }}
                  placeholder="Tìm theo tiêu đề, công ty, địa điểm..."
                  className="h-9 w-64 rounded-lg border bg-background px-3 text-sm"
               />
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
               <select
                  value={typeFilter}
                  onChange={(e) => {
                     setTypeFilter(e.target.value);
                     setPage(1);
                  }}
                  className="h-9 rounded-lg border bg-background px-3 text-sm"
               >
                  {jobTypes.map((t) => (
                     <option key={t} value={t}>
                        {t === "ALL" ? "Tất cả loại hình" : t}
                     </option>
                  ))}
               </select>
               <select
                  value={expFilter}
                  onChange={(e) => {
                     setExpFilter(e.target.value);
                     setPage(1);
                  }}
                  className="h-9 rounded-lg border bg-background px-3 text-sm"
               >
                  <option value="ALL">Tất cả cấp độ</option>
                  <option value="0">Intern / Fresher</option>
                  <option value="1">Junior</option>
                  <option value="2">Mid-level</option>
                  <option value="3">Senior+</option>
               </select>
               <Button variant="outline" size="sm" onClick={() => refetch()}>
                  Refresh
               </Button>
            </div>
         </div>

         {filtered.length === 0 ? (
            <div className="rounded-xl border bg-card/70 p-6 text-center text-muted-foreground">
               Không có việc làm phù hợp bộ lọc.
            </div>
         ) : (
            <>
               <div className="grid gap-5 lg:grid-cols-2">
                  {paged.map((job: Job, idx) => (
                     <JobCard key={job.id ?? idx} job={job} />
                  ))}
               </div>
               <Pagination
                  page={page}
                  pageSize={pageSize}
                  total={filtered.length}
                  onChange={(p) => setPage(p)}
               />
            </>
         )}
      </div>
   );
};

export default JobPage;
