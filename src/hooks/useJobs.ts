import { useQuery } from "@tanstack/react-query";
import { fetchJobs } from "@/api";
import type { Job } from "@/@types/index.type";

type JobsResponse = { jobs?: Job[] };

export const useJobs = () => {
   return useQuery({
      queryKey: ["jobs"],
      queryFn: async () => {
         const res = await fetchJobs();
         const data = res.data as JobsResponse;
         return data.jobs ?? [];
      },
      staleTime: 5 * 60 * 1000,
   });
};