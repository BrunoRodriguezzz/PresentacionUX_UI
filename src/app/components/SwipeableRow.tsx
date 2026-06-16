import { useRef, useState } from "react";
import { Trash2, ArrowLeftRight } from "lucide-react";

interface SwipeableRowProps {
  children: React.ReactNode;
  onDelete?: () => void;
  onSwipeLeft?: () => void;
  leftAction?: boolean;
}

const DELETE_SNAP = 80;
const DELETE_COMMIT = 220;
const REPLACE_THRESHOLD = -88;

export function SwipeableRow({ children, onDelete, onSwipeLeft, leftAction = false }: SwipeableRowProps) {
  const [displayOffset, setDisplayOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const offsetRef = useRef(0);
  const startXRef = useRef(0);
  const startOffsetRef = useRef(0);

  const updateOffset = (val: number) => {
    offsetRef.current = val;
    setDisplayOffset(val);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    startXRef.current = e.clientX;
    startOffsetRef.current = offsetRef.current;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const delta = e.clientX - startXRef.current;
    const raw = startOffsetRef.current + delta;
    const min = leftAction ? REPLACE_THRESHOLD * 1.2 : 0;
    updateOffset(Math.max(min, Math.min(DELETE_COMMIT, raw)));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    const cur = offsetRef.current;

    if (cur > DELETE_COMMIT - 30) {
      // Full swipe right → delete
      updateOffset(500);
      setTimeout(() => onDelete?.(), 250);
      return;
    }
    if (cur > DELETE_SNAP / 2) {
      // Snap to reveal delete button
      updateOffset(DELETE_SNAP);
      return;
    }
    if (leftAction && cur < REPLACE_THRESHOLD) {
      // Left swipe → replace
      updateOffset(0);
      onSwipeLeft?.();
      return;
    }
    // Reset
    updateOffset(0);
  };

  const handleDeleteTap = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateOffset(500);
    setTimeout(() => onDelete?.(), 250);
  };

  const deleteWidth = Math.max(0, displayOffset);
  const replaceWidth = Math.max(0, -displayOffset);

  return (
    <div className="relative rounded-[8px] overflow-hidden border border-[#E0E0E0]">
      {/* Delete background — left side, revealed on right swipe */}
      <div
        className="absolute left-0 top-0 bottom-0 bg-[#212121] flex items-center justify-center z-0"
        style={{ width: deleteWidth }}
      >
        {deleteWidth >= DELETE_SNAP / 2 && (
          <button
            onClick={handleDeleteTap}
            className="w-[44px] h-[44px] flex items-center justify-center"
          >
            <Trash2 className="w-[24px] h-[24px] text-white" />
          </button>
        )}
      </div>

      {/* Replace background — right side, revealed on left swipe */}
      {leftAction && (
        <div
          className="absolute right-0 top-0 bottom-0 bg-[#616161] flex items-center justify-center z-0"
          style={{ width: replaceWidth }}
        >
          {replaceWidth >= 48 && (
            <ArrowLeftRight className="w-[24px] h-[24px] text-white" />
          )}
        </div>
      )}

      {/* Content — slides on top */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          transform: `translateX(${displayOffset}px)`,
          transition: isDragging ? "none" : "transform 0.2s ease-out",
          touchAction: "pan-y",
          userSelect: "none",
        }}
        className="relative z-10 bg-white cursor-grab active:cursor-grabbing"
      >
        {children}
      </div>
    </div>
  );
}
