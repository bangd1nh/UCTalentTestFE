import { Button } from "@/components/ui/button";

type Props = {
   open: boolean;
   onClose: () => void;
   onConfirm: () => void;
   currentStatus?: string;
   nextStatus?: string;
   candidateName?: string;
   jobTitle?: string;
};

export const ConfirmStatusModal = ({ open, onClose, onConfirm, currentStatus, nextStatus, candidateName, jobTitle }: Props) => {
   if (!open) return null;

   return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
         <div className="w-full max-w-md rounded-2xl border bg-card p-6 shadow-xl space-y-4">
            <div className="space-y-1">
               <h2 className="text-lg font-semibold text-foreground">Xác nhận cập nhật trạng thái</h2>
               <p className="text-sm text-muted-foreground">
                  Ứng viên: {candidateName ?? "Ẩn danh"}<br />
                  Job: {jobTitle ?? "Chưa có tiêu đề"}
               </p>
            </div>
            <div className="text-sm text-muted-foreground">
               Trạng thái sẽ chuyển từ <strong>{currentStatus ?? "N/A"}</strong> sang <strong>{nextStatus ?? "N/A"}</strong>.
            </div>
            <div className="flex items-center justify-end gap-2">
               <Button variant="outline" onClick={onClose}>Hủy</Button>
               <Button onClick={onConfirm}>Xác nhận</Button>
            </div>
         </div>
      </div>
   );
};