import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/LoadingSkeleton";

export default function Loading() {
  return (
    <Container className="pt-32 pb-24 lg:pt-40" aria-busy="true">
      <Skeleton className="mb-10 h-10 w-36 rounded-full" />
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Skeleton className="aspect-square w-full rounded-3xl lg:col-span-6" />
        <div className="flex flex-col gap-6 lg:col-span-5 lg:col-start-8 lg:pt-6">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-14 w-4/5" />
          <Skeleton className="h-8 w-28" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-14 w-full rounded-full" />
        </div>
      </div>
    </Container>
  );
}
