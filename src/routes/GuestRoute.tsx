import GuestLayout from "@/layouts/GuestLayout";
import LandingPage from "@/pages/Common/LandingPage";
import LoginPage from "@/pages/Auth/LoginPage";
import JobPage from "@/pages/Jobs/JobPage";
import JobDetailPage from "@/pages/Jobs/JobDetailPage";

export const guestRoutes = {
   path: "/",
   element: <GuestLayout />,
   children: [
      { index: true, element: <LandingPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "jobs", element: <JobPage /> },
      { path: "jobs/:id", element: <JobDetailPage /> },
      // add more guest child routes here
   ],
};
