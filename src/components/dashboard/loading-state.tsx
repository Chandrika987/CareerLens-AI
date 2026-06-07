export function LoadingState({ message = "Analyzing career data..." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 rounded-full border-2 border-border" />
        <div className="absolute inset-0 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
      <p className="text-sm text-muted">{message}</p>
      <p className="text-xs text-muted-dark">Azure OpenAI is processing your data...</p>
    </div>
  );
}
