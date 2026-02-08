import Header from "@/components/Common/Header";
import { Outlet } from "react-router-dom";

const GuestLayout = () => {
   return (
      <div className="min-h-screen flex flex-col bg-background">
         <Header />
         <main className="flex-1">
            <Outlet />
         </main>
         {/* <Footer /> */}
      </div>
   );
};

export default GuestLayout;
