export function TypingIndicator() {
  return (
    <div className="flex items-center gap-3 animate-fade-in">
      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm">
        🧘
      </div>
      <div className="bg-card rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm border">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-primary/60 rounded-full animate-typing-dot" style={{ animationDelay: "0ms" }} />
          <span className="w-2 h-2 bg-primary/60 rounded-full animate-typing-dot" style={{ animationDelay: "200ms" }} />
          <span className="w-2 h-2 bg-primary/60 rounded-full animate-typing-dot" style={{ animationDelay: "400ms" }} />
        </div>
      </div>
    </div>
  );
}
