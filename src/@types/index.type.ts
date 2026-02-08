export type JobApply = {
   id: string;
   status: string;
   createdAt?: string;
   candidateTimestamp?: string | null;
   candidateWalletAddress?: { address: string };
   jobReferral?: unknown;
   recruiterData?: {
      id?: string;
      fitAssessment?: boolean;
      matchScore?: number;
      summary?: string;
   };
   talent?: {
      id?: string;
      status?: string;
      user?: { id?: string; name?: string; email?: string; avatar?: string | null };
   };
};

export type JobOrganization = {
   id?: string;
   name?: string;
   logoUrl?: string;
   website?: string;
   contactEmail?: string;
};

export type Job = {
   id?: string | number;
   title?: string;
   salary?: string;
   location?: string;
   locationType?: string;
   locationValue?: string;
   jobType?: string;
   managementLevel?: number;
   experienceLevel?: number;
   status?: string;
   about?: string;
   benefits?: string;
   responsibilities?: string;
   minimumQualifications?: string;
   preferredRequirement?: string;
   organization?: JobOrganization;
   jobApplies?: JobApply[];
   appliedNum?: number;
   droppedNum?: number;
   hiredNum?: number;
   viewedNum?: number;
   createdAt?: string;
   updatedAt?: string;
   [key: string]: unknown;
};