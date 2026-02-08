import ForbiddenPage from "@/pages/Common/ForbiddenPage";
import NotFoundPage from "@/pages/Common/NotFoundPage";

export const fallbackRoutes = [
   {
      path: "/unauthorized",
      element: <ForbiddenPage />,
   },
   {
      path: "*",
      element: <NotFoundPage />,
   },
];
