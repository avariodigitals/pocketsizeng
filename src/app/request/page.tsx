import RequestForm from "@/components/RequestForm";

export const metadata = {
  title: "Submit a Request — Pocket Size",
  description: "Tell us what you need and your budget. We will source, compare, negotiate, and deliver.",
};

export default function RequestPage() {
  return (
    <div className="relative min-h-screen gradient-hero">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-[#00B8A9] blur-[100px]" />
        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#00B8A9] blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#1E293B] blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <RequestForm />
      </div>
    </div>
  );
}
