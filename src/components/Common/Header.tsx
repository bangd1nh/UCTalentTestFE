import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useUserStore } from "@/store/authStore";

const navItems = [
   { label: "Danh sách việc làm", to: "/jobs" },
   { label: "Danh sách ứng viên", to: "/candidates" },
];

const Header = () => {
   const user = useUserStore((s) => s.user);
   const logout = useUserStore((s) => s.logout);

   return (
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur ">
         <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
            <div className="flex items-center gap-8">
               <Link to="/" className="text-lg font-semibold tracking-tight">
                  UCTalent
               </Link>

               <nav className="hidden items-center gap-4 sm:flex">
                  {navItems.map((item) => (
                     <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                           cn(
                              "text-sm font-medium transition-colors",
                              isActive ? "text-primary" : "text-muted-foreground hover:text-primary",
                           )
                        }
                     >
                        {item.label}
                     </NavLink>
                  ))}
               </nav>
            </div>

            <div className="flex items-center gap-2">
               {user && (
                  <Badge variant="secondary" className="hidden sm:inline-flex">
                     {user.email} • {user.role}
                  </Badge>
               )}
               {!user && (
                  <Badge variant="outline" className="hidden sm:inline-flex">
                     Khách
                  </Badge>
               )}
               {!user && (
                  <Button asChild size="sm">
                     <Link to="/login">Đăng nhập</Link>
                  </Button>
               )}
               {user && (
                  <Button size="sm" variant="outline" onClick={logout}>
                     Đăng xuất
                  </Button>
               )}
            </div>
         </div>
      </header>
   );
};

export default Header;
