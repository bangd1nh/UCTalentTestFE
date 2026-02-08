import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";

type Props = {
   open: boolean;
   onClose: () => void;
   onSubmit: (payload: { mode: "existing" | "upload"; cvName?: string; file?: File | null; coverLetter?: string }) => void;
   jobTitle?: string;
};

const mockExistingCVs = ["CV_Frontend.pdf", "CV_Fullstack.pdf", "CV_Intern.pdf"];

export const ApplyJobModal = ({ open, onClose, onSubmit, jobTitle }: Props) => {
   const [mode, setMode] = useState<"existing" | "upload">("existing");
   const [selectedCV, setSelectedCV] = useState<string | null>(mockExistingCVs[0] ?? null);
   const [file, setFile] = useState<File | null>(null);
   const [coverLetter, setCoverLetter] = useState("");

   const disabled = useMemo(() => {
      if (mode === "existing") return !selectedCV;
      return !file;
   }, [mode, selectedCV, file]);

   if (!open) return null;

   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0] ?? null;
      setFile(f);
   };

   const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (disabled) return;
      onSubmit({ mode, cvName: selectedCV ?? undefined, file, coverLetter: coverLetter.trim() || undefined });
   };

   return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
         <div className="w-full max-w-lg rounded-2xl border bg-card p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
               <div>
                  <h2 className="text-xl font-semibold text-foreground">Ứng tuyển</h2>
                  <p className="text-sm text-muted-foreground">Vị trí: {jobTitle ?? "Job"}</p>
               </div>
               <button className="text-lg text-muted-foreground hover:text-foreground" onClick={onClose}>
                  ×
               </button>
            </div>

            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
               <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Chọn cách gửi CV</label>
                  <div className="grid gap-2 sm:grid-cols-2">
                     <button
                        type="button"
                        onClick={() => setMode("existing")}
                        className={`rounded-xl border p-3 text-left text-sm ${
                           mode === "existing"
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-muted text-foreground hover:border-primary/50"
                        }`}
                     >
                        Dùng CV đã lưu
                     </button>
                     <button
                        type="button"
                        onClick={() => setMode("upload")}
                        className={`rounded-xl border p-3 text-left text-sm ${
                           mode === "upload"
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-muted text-foreground hover:border-primary/50"
                        }`}
                     >
                        Tải CV mới
                     </button>
                  </div>
               </div>

               {mode === "existing" && (
                  <div className="space-y-2">
                     <label className="text-sm font-medium text-foreground">CV đã lưu</label>
                     <div className="grid gap-2">
                        {mockExistingCVs.map((cv) => (
                           <label
                              key={cv}
                              className={`flex cursor-pointer items-center justify-between rounded-lg border p-3 text-sm ${
                                 selectedCV === cv ? "border-primary bg-primary/10 text-primary" : "border-muted"
                              }`}
                           >
                              <span>{cv}</span>
                              <input
                                 type="radio"
                                 name="existing-cv"
                                 value={cv}
                                 checked={selectedCV === cv}
                                 onChange={() => setSelectedCV(cv)}
                              />
                           </label>
                        ))}
                        {mockExistingCVs.length === 0 && (
                           <p className="text-sm text-muted-foreground">Chưa có CV nào, hãy tải lên.</p>
                        )}
                     </div>
                  </div>
               )}

               {mode === "upload" && (
                  <div className="space-y-2">
                     <label className="text-sm font-medium text-foreground">Tải CV (PDF/DOC)</label>
                     <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="w-full rounded-lg border px-3 py-2 text-sm"
                     />
                     {file && <p className="text-xs text-muted-foreground">Đã chọn: {file.name}</p>}
                  </div>
               )}

               <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Cover Letter</label>
                  <textarea
                     value={coverLetter}
                     onChange={(e) => setCoverLetter(e.target.value)}
                     rows={5}
                     placeholder="Giới thiệu ngắn về bạn và lý do phù hợp với vị trí..."
                     className="w-full resize-none rounded-lg border bg-background px-3 py-2 text-sm"
                  />
               </div>

               <div className="flex items-center justify-end gap-2">
                  <Button type="button" variant="outline" onClick={onClose}>
                     Hủy
                  </Button>
                  <Button type="submit" disabled={disabled}>
                     Gửi ứng tuyển
                  </Button>
               </div>
            </form>
         </div>
      </div>
   );
};