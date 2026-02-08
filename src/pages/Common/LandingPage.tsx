import {
   ArrowRight,
   Briefcase,
   Clock3,
   Shield,
   Sparkles,
   Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const metrics = [
   { label: "Việc làm đang mở", value: "12.4K" },
   { label: "Ứng viên hoạt động", value: "85K" },
   { label: "Nhà tuyển dụng uy tín", value: "3.1K" },
];

const features = [
   {
      icon: <Briefcase className="size-5 text-primary" />,
      title: "Đăng tuyển trong 2 phút",
      desc: "Tạo tin tuyển dụng nhanh, gắn tiêu chí lọc tự động và nhận hồ sơ ngay.",
   },
   {
      icon: <Users className="size-5 text-primary" />,
      title: "Tìm ứng viên chủ động",
      desc: "Bộ lọc thông minh giúp bạn tiếp cận đúng người phù hợp văn hóa và kỹ năng.",
   },
   {
      icon: <Clock3 className="size-5 text-primary" />,
      title: "Quy trình phỏng vấn gọn",
      desc: "Hẹn lịch, gửi bài test, phỏng vấn online ngay trong một dashboard duy nhất.",
   },
   {
      icon: <Shield className="size-5 text-primary" />,
      title: "Bảo mật & tuân thủ",
      desc: "Hồ sơ ứng viên được mã hóa, tuân thủ GDPR và các tiêu chuẩn bảo mật mới nhất.",
   },
];

const testimonials = [
   {
      name: "Lan Anh - Talent Lead",
      quote: "Chúng tôi giảm 45% thời gian tuyển dụng cho các vị trí tech nhờ bộ lọc và lịch phỏng vấn tự động.",
      company: "FintechX",
   },
   {
      name: "Minh Quân - HRBP",
      quote: "Pipeline ứng viên rõ ràng, team hiring manager theo dõi được tiến độ theo thời gian thực.",
      company: "GigaRetail",
   },
];

const LandingPage = () => {
   return (
      <div className=" from-background via-background to-background/60">
         <main className="mx-auto flex max-w-6xl flex-col gap-20 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <section className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
               <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                     <Sparkles className="size-4" />
                     Nền tảng tuyển dụng nhanh cho doanh nghiệp tăng trưởng
                  </div>
                  <div className="space-y-4">
                     <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
                        Thu hút nhân tài, tự động hóa quy trình, ra quyết định
                        nhanh hơn
                     </h1>
                     <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
                        UCTalent giúp bạn đăng tuyển, sàng lọc, hẹn phỏng vấn và
                        đánh giá ứng viên chỉ trong một công cụ thống nhất.
                     </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                     <Button size="lg" className="px-6" asChild>
                        <a href="#cta">Đăng tuyển miễn phí</a>
                     </Button>
                     <Button
                        size="lg"
                        variant="outline"
                        className="px-6"
                        asChild
                     >
                        <a
                           href="#jobs"
                           className="inline-flex items-center gap-2"
                        >
                           Tìm việc ngay
                           <ArrowRight className="size-4" />
                        </a>
                     </Button>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                     {metrics.map((item) => (
                        <div
                           key={item.label}
                           className="rounded-2xl border bg-card/80 p-4 shadow-sm"
                        >
                           <div className="text-2xl font-semibold text-foreground">
                              {item.value}
                           </div>
                           <div className="text-sm text-muted-foreground">
                              {item.label}
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               <div className="relative">
                  <div
                     className="absolute -inset-4 rounded-[28px] from-primary/15 via-primary/5 to-primary/0 blur-2xl"
                     aria-hidden
                  />
                  <div className="relative rounded-[24px] border bg-card/80 p-6 shadow-xl">
                     <div className="flex items-center justify-between">
                        <div className="text-sm font-medium text-muted-foreground">
                           Tổng quan hiring
                        </div>
                        <div className="text-xs text-primary">
                           Cập nhật 5 phút trước
                        </div>
                     </div>
                     <div className="mt-6 space-y-4">
                        <div className="rounded-2xl bg-accent/60 p-4">
                           <div className="text-xs font-semibold text-primary">
                              Pipeline
                           </div>
                           <div className="mt-2 grid grid-cols-3 gap-3 text-sm">
                              <div>
                                 <div className="text-2xl font-semibold text-foreground">
                                    158
                                 </div>
                                 <div className="text-muted-foreground">
                                    Ứng viên mới
                                 </div>
                              </div>
                              <div>
                                 <div className="text-2xl font-semibold text-foreground">
                                    62
                                 </div>
                                 <div className="text-muted-foreground">
                                    Đang phỏng vấn
                                 </div>
                              </div>
                              <div>
                                 <div className="text-2xl font-semibold text-foreground">
                                    14
                                 </div>
                                 <div className="text-muted-foreground">
                                    Offer gửi
                                 </div>
                              </div>
                           </div>
                        </div>

                        <div className="rounded-2xl border p-4">
                           <div className="flex items-center gap-3">
                              <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
                                 <Users className="size-5 text-primary" />
                              </div>
                              <div>
                                 <div className="text-sm font-semibold text-foreground">
                                    Đội ngũ đang tuyển
                                 </div>
                                 <div className="text-xs text-muted-foreground">
                                    Product, Engineering, Growth
                                 </div>
                              </div>
                           </div>
                           <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-muted-foreground">
                              <div className="rounded-lg bg-muted/60 px-3 py-2">
                                 Senior Product Manager
                              </div>
                              <div className="rounded-lg bg-muted/60 px-3 py-2">
                                 Frontend Engineer
                              </div>
                              <div className="rounded-lg bg-muted/60 px-3 py-2">
                                 Data Analyst
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </section>

            <section id="jobs" className="space-y-6">
               <div className="flex flex-col gap-2">
                  <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
                     Lợi ích cho nhà tuyển dụng
                  </h2>
                  <p className="max-w-3xl text-muted-foreground">
                     Từ đăng tin, sàng lọc đến phỏng vấn – tất cả hợp nhất trong
                     một nền tảng để bạn tuyển nhanh và chính xác.
                  </p>
               </div>
               <div className="grid gap-4 sm:grid-cols-2">
                  {features.map((item) => (
                     <div
                        key={item.title}
                        className="group flex h-full flex-col gap-3 rounded-2xl border bg-card/80 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                     >
                        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                           {item.icon}
                        </div>
                        <div className="space-y-2">
                           <h3 className="text-lg font-semibold text-foreground">
                              {item.title}
                           </h3>
                           <p className="text-sm text-muted-foreground">
                              {item.desc}
                           </p>
                        </div>
                     </div>
                  ))}
               </div>
            </section>

            <section className="space-y-8">
               <div className="flex flex-col gap-2">
                  <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
                     Doanh nghiệp tin dùng
                  </h2>
                  <p className="max-w-2xl text-muted-foreground">
                     Lắng nghe những đội ngũ đã tăng tốc tuyển dụng cùng
                     UCTalent.
                  </p>
               </div>
               <div className="grid gap-4 sm:grid-cols-2">
                  {testimonials.map((item) => (
                     <div
                        key={item.name}
                        className="h-full rounded-2xl border bg-card/80 p-6 shadow-sm"
                     >
                        <p className="text-sm text-muted-foreground">
                           “{item.quote}”
                        </p>
                        <div className="mt-4 text-sm font-semibold text-foreground">
                           {item.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                           {item.company}
                        </div>
                     </div>
                  ))}
               </div>
            </section>
         </main>
      </div>
   );
};

export default LandingPage;
