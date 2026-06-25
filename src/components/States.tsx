import { MapPinOff, RefreshCcw } from 'lucide-react';

export function EmptyState({ message = "No trips found matching your criteria." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="bg-muted w-20 h-20 rounded-full flex items-center justify-center mb-6">
        <MapPinOff className="w-10 h-10 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-bold mb-2">No Results Found</h3>
      <p className="text-muted-foreground max-w-md mx-auto">
        {message}
      </p>
    </div>
  );
}

export function ErrorState({ error, onRetry }: { error: Error; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="bg-destructive/10 w-20 h-20 rounded-full flex items-center justify-center mb-6">
        <MapPinOff className="w-10 h-10 text-destructive" />
      </div>
      <h3 className="text-xl font-bold mb-2">Something went wrong</h3>
      <p className="text-muted-foreground max-w-md mx-auto mb-6">
        {error.message || "Failed to load data. Please try again later."}
      </p>
      <button
        onClick={onRetry}
        className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg shadow-sm"
      >
        <RefreshCcw className="w-4 h-4 mr-2" />
        Try Again
      </button>
    </div>
  );
}
