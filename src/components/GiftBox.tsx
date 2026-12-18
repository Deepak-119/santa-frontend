import type { CSSProperties } from "react";

export default function GiftBox({ size = 90 }: { size?: number }) {
  return (
    <div className="gb-wrap" style={{ "--s": `${size}px` } as CSSProperties}>
      <div className="gb">
        <div className="gb-face f1" />
        <div className="gb-face f2" />
        <div className="gb-face f3" />
        <div className="gb-face f4" />
        <div className="gb-face f5" />
        <div className="gb-face f6" />
        <div className="bow b1"><i /><i /></div>
        <div className="bow b2"><i /><i /></div>
      </div>
    </div>
  );
}