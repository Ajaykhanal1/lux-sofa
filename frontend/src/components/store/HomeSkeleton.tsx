import { Skeleton } from "@/components/ui/skeleton";

const container = "mx-auto max-w-[1280px] px-4 lg:px-6";

function SectionHeading() {
  return (
    <div className="mb-5 space-y-2">
      <Skeleton className="h-3 w-28" />
      <Skeleton className="h-7 w-44" />
      <Skeleton className="h-3 w-64 max-w-full" />
    </div>
  );
}

export function BannerSkeleton() {
  return (
    <section className={`${container} py-2`} aria-hidden="true">
      <div className="no-scrollbar flex gap-2 overflow-hidden">
        {[0, 1].map((item) => (
          <Skeleton key={item} className="aspect-[16/5] min-w-64 flex-1 rounded-md" />
        ))}
      </div>
    </section>
  );
}

export function CategorySkeleton() {
  return (
    <section className={`${container} relative py-3`} aria-hidden="true">
      <div className="no-scrollbar flex snap-x gap-2 overflow-hidden xl:grid xl:grid-cols-12">
        {Array.from({ length: 8 }, (_, index) => (
          <div
            key={index}
            className="w-24 shrink-0 snap-start rounded-md border border-border bg-background p-2 sm:w-28 xl:w-auto"
          >
            <Skeleton className="aspect-square rounded-sm" />
            <Skeleton className="mx-auto mt-2 h-3 w-3/4" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function HeroSkeleton() {
  return (
    <section className={`${container} py-3`} aria-hidden="true">
      <div className="grid gap-2 md:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr] lg:grid-rows-2">
        <Skeleton className="aspect-[4/3] rounded-md md:col-span-3 md:aspect-[16/9] lg:col-span-1 lg:row-span-2 lg:aspect-auto lg:min-h-[400px]" />
        <Skeleton className="h-56 rounded-md lg:h-auto" />
        <Skeleton className="h-72 rounded-md lg:row-span-2 lg:h-auto" />
        <Skeleton className="h-56 rounded-md lg:h-auto" />
      </div>
    </section>
  );
}

export function ProductCardSkeleton() {
  return (
    <div aria-hidden="true">
      <Skeleton className="aspect-square rounded-md" />
      <Skeleton className="mt-3 h-3 w-16" />
      <Skeleton className="mt-2 h-8 w-full" />
      <Skeleton className="mt-2 h-4 w-24" />
      <Skeleton className="mt-2 h-3 w-20" />
      <div className="mt-3 flex gap-1.5">
        <Skeleton className="h-8 flex-1 rounded-sm" />
        <Skeleton className="size-8 rounded-sm" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {Array.from({ length: count }, (_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function SectionSkeleton({ count = 6 }: { count?: number }) {
  return (
    <section className={`${container} py-8`} aria-hidden="true">
      <SectionHeading />
      <ProductGridSkeleton count={count} />
    </section>
  );
}

export function HotDealsSkeleton() {
  return <SectionSkeleton count={6} />;
}

export function TestimonialSkeleton() {
  return (
    <section className={`${container} py-8`} aria-hidden="true">
      <SectionHeading />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="rounded-md border border-border p-4">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="mt-3 h-16 w-full" />
            <Skeleton className="mt-3 h-3 w-28" />
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesSkeleton() {
  return (
    <section className={`${container} py-3`} aria-hidden="true">
      <div className="no-scrollbar flex gap-2 overflow-hidden lg:grid lg:grid-cols-5">
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="h-14 min-w-56 rounded-md lg:min-w-0" />
        ))}
      </div>
    </section>
  );
}

function PromotionsSkeleton() {
  return (
    <section className={`${container} pb-10`} aria-hidden="true">
      <SectionHeading />
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-5">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton
            key={index}
            className={`h-52 rounded-md ${index === 1 ? "md:col-span-2" : "md:col-span-1"}`}
          />
        ))}
      </div>
    </section>
  );
}

export function HomeSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading homepage">
      <BannerSkeleton />
      <section className={`${container} py-2`} aria-hidden="true">
        <Skeleton className="h-10 rounded-md" />
      </section>
      <main>
        <CategorySkeleton />
        <HeroSkeleton />
        <ServicesSkeleton />
        <HotDealsSkeleton />
        <SectionSkeleton count={12} />
        <SectionSkeleton count={8} />
        <SectionSkeleton count={12} />
        <PromotionsSkeleton />
        <TestimonialSkeleton />
      </main>
      <footer
        className={`${container} grid gap-8 border-t border-border py-10 sm:grid-cols-2 lg:grid-cols-4`}
        aria-hidden="true"
      >
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="space-y-3">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-4/5" />
          </div>
        ))}
      </footer>
      <span className="sr-only" role="status">
        Loading homepage content
      </span>
    </div>
  );
}
