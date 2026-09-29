"use client";

export function GradientDescentModel({ isRtl }: { isRtl: boolean }) {
  return (
    <div
      className={`relative h-[420px] w-[min(100%,560px)] overflow-visible sm:h-[560px] ${isRtl ? "lg:order-first" : ""}`}
      role="img"
      aria-label={isRtl ? "نموذج تفاعلي للانحدار المتدرج" : "Interactive gradient descent landscape"}
    >
      <iframe
        title={isRtl ? "نموذج الانحدار المتدرج التفاعلي" : "Interactive gradient descent landscape"}
        src="/hero-calculus-3d.html"
        className="h-full w-full border-0 bg-transparent"
        loading="eager"
      />
    </div>
  );
}
