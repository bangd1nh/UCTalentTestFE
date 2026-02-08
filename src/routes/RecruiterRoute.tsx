import GuestLayout from "@/layouts/GuestLayout";
import ProtectedRoute from "./ProtectedRoute";
import ApplicationsList from "@/pages/Applications/ApplicationsList";

export const recruiterRoutes = {
   element: (
      <ProtectedRoute allowedRoles={["recruiter"]}>
         <GuestLayout />
      </ProtectedRoute>
   ),
   children: [{ path: "/candidates", element: <ApplicationsList /> }],
};
