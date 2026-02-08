import { Navigate, useLocation } from "react-router-dom";
import { useUserStore } from "@/store/authStore";
import type { ReactNode } from "react";

type Props = {
   children: ReactNode;
   allowedRoles?: Array<"candidate" | "recruiter">;
};

const ProtectedRoute = ({ children, allowedRoles }: Props) => {
   const user = useUserStore((s) => s.user);
   const location = useLocation();

   if (!user) {
      return <Navigate to="/login" state={{ from: location }} replace />;
   }

   if (allowedRoles?.length && !allowedRoles.includes(user.role)) {
      return <Navigate to="/unauthorized" replace />;
   }

   return <>{children}</>;
};

export default ProtectedRoute;
