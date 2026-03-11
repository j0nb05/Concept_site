"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  Maximize2,
  Minimize2,
  Monitor,
  Tablet,
  Smartphone,
  MessageCircle,
  X,
  MapPin,
} from "lucide-react";
import { FeedbackPanel } from "@/components/feedback/FeedbackPanel";
import type { FeedbackEntry } from "@/lib/feedback";

const DEVICE_PRESETS = [
  { label: "Desktop", icon: Monitor, width: "100%" },
  { label: "Tablet", icon: Tablet, width: "768px" },
  { label: "Mobile", icon: Smartphone, width: "375px" },
] as const;

interface MockupViewerProps {
  mockupUrl: string;
  projectSlug: string;
  mockupSlug: string;
}

export function MockupViewer({
  mockupUrl,
  projectSlug,
  mockupSlug,
}: MockupViewerProps) {
  const [deviceWidth, setDeviceWidth] = useState<string>("100%");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFeedback, setShowFeedback] = useState(true);
  const [annotationMode, setAnnotationMode] = useState(false);
  const [pendingPin, setPendingPin] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [feedback, setFeedback] = useState<FeedbackEntry[]>([]);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const fetchFeedback = useCallback(async () => {
    try {
      const res = await fetch(
        `/api/feedback/${projectSlug}/${mockupSlug}`
      );
      if (res.ok) {
        const data = await res.json();
        setFeedback(data);
      }
    } catch {
      // silently fail
    }
  }, [projectSlug, mockupSlug]);

  useEffect(() => {
    fetchFeedback();
  }, [fetchFeedback]);

  function toggleFullscreen() {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }

  function handleOverlayClick(e: React.MouseEvent<HTMLDivElement>) {
    if (!annotationMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPendingPin({ x, y });
  }

  function handlePinSubmit(message: string, author: string) {
    if (!pendingPin) return;
    submitFeedback(message, author, pendingPin.x, pendingPin.y);
    setPendingPin(null);
    setAnnotationMode(false);
  }

  async function submitFeedback(
    message: string,
    author: string,
    x?: number,
    y?: number
  ) {
    try {
      const res = await fetch(
        `/api/feedback/${projectSlug}/${mockupSlug}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message, author, x, y }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        setFeedback(data);
      }
    } catch {
      // silently fail
    }
  }

  const annotations = feedback.filter(
    (f) => f.x !== undefined && f.y !== undefined
  );

  return (
    <div
      ref={containerRef}
      className="flex flex-1 gap-0 min-h-0 bg-background"
    >
      {/* Main viewer area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Toolbar */}
        <div className="flex items-center justify-between border-b px-3 py-2 bg-card">
          <div className="flex items-center gap-1">
            {DEVICE_PRESETS.map((preset) => (
              <button
                key={preset.label}
                onClick={() => setDeviceWidth(preset.width)}
                className={`p-1.5 rounded-md text-xs transition-colors ${
                  deviceWidth === preset.width
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                title={preset.label}
              >
                <preset.icon className="w-4 h-4" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                setAnnotationMode(!annotationMode);
                setPendingPin(null);
              }}
              className={`p-1.5 rounded-md text-xs transition-colors ${
                annotationMode
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              title={annotationMode ? "Cancel annotation" : "Add annotation pin"}
            >
              <MapPin className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowFeedback(!showFeedback)}
              className={`p-1.5 rounded-md text-xs transition-colors ${
                showFeedback
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              title="Toggle feedback panel"
            >
              <MessageCircle className="w-4 h-4" />
            </button>
            <button
              onClick={toggleFullscreen}
              className="p-1.5 rounded-md text-muted-foreground hover:text-foreground transition-colors"
              title="Toggle fullscreen"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Iframe container */}
        <div className="flex-1 overflow-auto bg-muted/30 flex justify-center p-4">
          <div
            className="relative bg-white rounded-lg shadow-sm border overflow-hidden h-full"
            style={{
              width: deviceWidth,
              maxWidth: "100%",
              transition: "width 0.3s ease",
            }}
          >
            <iframe
              src={mockupUrl}
              className="w-full h-full border-0"
              sandbox="allow-scripts allow-same-origin"
              title="Mockup preview"
            />

            {/* Annotation overlay */}
            {annotationMode && (
              <div
                className="absolute inset-0 cursor-crosshair bg-primary/5 z-10"
                onClick={handleOverlayClick}
              >
                <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full">
                  Click anywhere to place a pin
                </div>
              </div>
            )}

            {/* Existing annotation pins */}
            {annotations.map((annotation, i) => (
              <button
                key={annotation.id}
                className={`absolute z-20 w-6 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full text-[10px] font-bold flex items-center justify-center shadow-md transition-transform hover:scale-110 ${
                  highlightedId === annotation.id
                    ? "bg-primary text-primary-foreground ring-2 ring-primary/30 scale-125"
                    : "bg-primary/90 text-primary-foreground"
                }`}
                style={{
                  left: `${annotation.x}%`,
                  top: `${annotation.y}%`,
                }}
                onClick={() => setHighlightedId(annotation.id)}
                title={annotation.message}
              >
                {i + 1}
              </button>
            ))}

            {/* Pending pin */}
            {pendingPin && (
              <div
                className="absolute z-30"
                style={{
                  left: `${pendingPin.x}%`,
                  top: `${pendingPin.y}%`,
                }}
              >
                <div className="w-6 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-destructive text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                  ?
                </div>
                <PinCommentForm
                  onSubmit={handlePinSubmit}
                  onCancel={() => setPendingPin(null)}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Feedback panel */}
      {showFeedback && (
        <FeedbackPanel
          feedback={feedback}
          highlightedId={highlightedId}
          onHighlight={setHighlightedId}
          onSubmit={(message, author) => submitFeedback(message, author)}
          onClose={() => setShowFeedback(false)}
        />
      )}
    </div>
  );
}

function PinCommentForm({
  onSubmit,
  onCancel,
}: {
  onSubmit: (message: string, author: string) => void;
  onCancel: () => void;
}) {
  const [message, setMessage] = useState("");
  const [author, setAuthor] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("concept_review_author") || "";
    }
    return "";
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    if (author.trim()) {
      localStorage.setItem("concept_review_author", author.trim());
    }
    onSubmit(message.trim(), author.trim() || "Anonymous");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="absolute left-4 top-0 w-64 bg-card border rounded-lg shadow-lg p-3 space-y-2 z-40"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium">Add comment</span>
        <button
          type="button"
          onClick={onCancel}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
      {!localStorage.getItem("concept_review_author") && (
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Your name"
          className="w-full px-2 py-1 text-xs rounded border bg-background focus:outline-none focus:ring-1 focus:ring-primary/30"
        />
      )}
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Leave a comment..."
        autoFocus
        rows={2}
        className="w-full px-2 py-1 text-xs rounded border bg-background resize-none focus:outline-none focus:ring-1 focus:ring-primary/30"
      />
      <button
        type="submit"
        disabled={!message.trim()}
        className="w-full py-1 px-2 text-xs rounded bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors"
      >
        Post
      </button>
    </form>
  );
}
