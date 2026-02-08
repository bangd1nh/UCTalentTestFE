import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUserStore } from "@/store/authStore";

const LoginPage = () => {
   const navigate = useNavigate();
   const login = useUserStore((s) => s.login);

   const defaultAccounts = useMemo(
      () => [
         {
            email: "candidates@gmail.com",
            password: "123456",
            role: "candidate" as const,
         },
         {
            email: "recruiter@gmail.com",
            password: "123456",
            role: "recruiter" as const,
         },
      ],
      [],
   );

   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const [error, setError] = useState<string | null>(null);

   const handleSubmit = (e: any) => {
      e.preventDefault();
      setError(null);

      if (!email.trim() || !password.trim()) {
         setError("Vui lòng nhập đầy đủ thông tin.");
         return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
         setError("Email không hợp lệ.");
         return;
      }

      const account = defaultAccounts.find(
         (acc) =>
            acc.email === email.trim().toLowerCase() &&
            acc.password === password,
      );

      if (!account) {
         setError(
            "Sai thông tin đăng nhập. Dùng email mặc định và mật khẩu 123456.",
         );
         return;
      }

      login({ email: account.email, role: account.role });
      navigate("/");
   };

   return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
         <div className="w-full max-w-md space-y-6 rounded-2xl border bg-card/80 p-6 shadow-sm">
            <div className="space-y-2 text-center">
               <h1 className="text-2xl font-semibold text-foreground">
                  Đăng nhập
               </h1>
               <p className="text-sm text-muted-foreground">
                  Truy cập dashboard tuyển dụng của bạn.
               </p>
            </div>
            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
               <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                     id="email"
                     name="email"
                     type="email"
                     placeholder="candidates@gmail.com hoặc recruiter@gmail.com"
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                     required
                  />
               </div>
               <div className="space-y-2">
                  <Label htmlFor="password">Mật khẩu</Label>
                  <Input
                     id="password"
                     name="password"
                     type="password"
                     placeholder="123456"
                     value={password}
                     onChange={(e) => setPassword(e.target.value)}
                     required
                  />
               </div>
               {error && <p className="text-sm text-destructive">{error}</p>}
               <Button type="submit" className="w-full">
                  Đăng nhập
               </Button>
            </form>
            <p className="text-center text-sm text-muted-foreground">
               Chưa có tài khoản?{" "}
               <Link
                  to="/register"
                  className="text-primary underline-offset-4 hover:underline"
               >
                  Đăng ký ngay
               </Link>
            </p>
         </div>
      </div>
   );
};

export default LoginPage;
