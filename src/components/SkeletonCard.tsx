export default function SkeletonCard() {
  return (
    <div className="flex flex-col bg-card rounded-2xl overflow-hidden shadow-sm border border-border animate-pulse">
      <div className="aspect-[4/3] bg-muted w-full" />
      <div className="p-5 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div className="space-y-2 w-2/3">
            <div className="h-5 bg-muted rounded-md w-full" />
            <div className="h-4 bg-muted rounded-md w-1/2" />
          </div>
          <div className="h-6 w-12 bg-muted rounded-md" />
        </div>
        <div className="space-y-2 mb-6 flex-grow">
          <div className="h-4 bg-muted rounded-md w-full" />
          <div className="h-4 bg-muted rounded-md w-5/6" />
        </div>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
          <div className="space-y-1">
            <div className="h-3 bg-muted rounded-md w-10" />
            <div className="h-5 bg-muted rounded-md w-16" />
          </div>
          <div className="h-9 w-24 bg-muted rounded-lg" />
        </div>
      </div>
    </div>
  );
}
