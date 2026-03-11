"use client";

import { useState, useRef, useEffect } from "react";
import { X, MapPin, Send } from "lucide-react";
import type { FeedbackEntry } from "@/lib/feedback";

interface FeedbackPanelProps {
  feedback: FeedbackEntry[];
  highlightedId: string | null;
  onHighlight: (id: string | null) => void;
  onSubmit: (message: string, author: string) => void;
  onClose: () => void;
}

export function FeedbackPanel({
  feedback,
  highlightedId,
  onHighlight,
  onSubmit,
  onClose,
}: FeedbackPanelProps) {
  const [message, setMessage] = useState("");
  const [author, setAuthor] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("concept_review_author") || "";
    }
    return "";
  });
  const [showNameInput, setShowNameInput] = useState(false);
  const highlightedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (highlightedId && highlightedRef.current) {
      highlightedRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [highlightedId]);

  useEffect(() => {
    const stored = localStorage.getItem("concept_review_author");
    if (!stored) setShowNameInput(true);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    const authorName = author.trim() || "Anonymous";
    if (author.trim()) {
      localStorage.setItem("concept_review_author", author.trim());
      setShowNameInput(false);
    }
    onSubmit(message.trim(), authorName);
    setMessage("");
  }

  const annotations = feedback.filter(
    (f) => f.x !== undefined && f.y !== undefined
  );
  const annotationIndex = new Map(
    annotations.map((a, i) => [a.id, i + 1])
  );

  return (
    <div className="w-80 border-l bg-card flex flex-col min-h-0">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b">
        <h3 className="text-sm font-medium">
          Feedback{" "}
          <span className="text-muted-foreground font-normal">
            ({feedback.length})
          </span>
        </h3>
        <button
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Comments list */}
      <div className="flex-1 overflow-y-auto">
        {feedback.length === 0 ? (
          <div className="p-4 text-center text-xs text-muted-foreground">
            <p>No feedback yet.</p>
            <p className="mt-1">
              Use the pin tool to annotate specific areas, or leave a general
              comment below.
            </p>
          </div>
        ) : (
          <div className="divide-y">
            {feedback.map((entry) => {
              const pinNumber = annotationIndex.get(entry.id);
              return (
                <div
                  key={entry.id}
                  ref={highlightedId === entry.id ? highlightedRef : undefined}
                  className={`px-4 py-3 transition-colors cursor-pointer hover:bg-muted/50 ${
                    highlightedId === entry.id ? "bg-primary/5" : ""
                  }`}
                  onClick={() =>
                    onHighlight(
                      highlightedId === entry.id ? null : entry.id
                    )
                  }
                >
                  <div className="flex items-center gap-2 mb-1">
                    {pinNumber && (
                      <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                        {pinNumber}
                      </span>
                    )}
                    <span className="text-xs font-medium">{entry.author}</span>
                    <span className="text-[10px] text-muted-foreground ml-auto">
                      {formatTime(entry.createdAt)}
                    </span>
                  </div>
                  <p className="text-xs text-foreground/80 leading-relaxed">
                    {entry.message}
                  </p>
                  {pinNumber && (
                    <div className="flex items-center gap-1 mt-1 text-[10px] text-muted-foreground">
                      <MapPin className="w-2.5 h-2.5" />
                      Pinned annotation
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* General comment form */}
      <form onSubmit={handleSubmit} className="border-t p-3 space-y-2">
        {showNameInput && (
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Your name"
            className="w-full px-3 py-1.5 text-xs rounded-md border bg-background focus:outline-none focus:ring-1 focus:ring-primary/30"
          />
        )}
        <div className="flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Leave a comment..."
            className="flex-1 px-3 py-1.5 text-xs rounded-md border bg-background focus:outline-none focus:ring-1 focus:ring-primary/30"
          />
          <button
            type="submit"
            disabled={!message.trim()}
            className="p-1.5 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
}

function formatTime(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffMin < 1) return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay < 7) return `${diffDay}d ago`;
  return date.toLocaleDateString();
}
