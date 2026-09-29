import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-4 text-center">
      <p className="font-display text-7xl font-bold text-primary">404</p>
      <p className="max-w-md text-muted-foreground">
        The page you are looking for does not exist. · الصفحة غير موجودة.
      </p>
      <Link
        href="/"
        className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
      >
        Back to home · العودة للرئيسية
      </Link>
    </div>
  );
}
