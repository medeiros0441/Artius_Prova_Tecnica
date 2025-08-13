// components/Layout.jsx
import React from "react";

export default function Layout({ children, footer }) {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1">{children}</div> {/* content cresce e ocupa espaço */}
      {footer && <div>{footer}</div>} {/* footer sempre no fim */}
    </div>
  );
}
