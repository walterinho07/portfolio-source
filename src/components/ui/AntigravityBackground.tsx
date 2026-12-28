import React from "react";

export function AntigravityBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#0a0a0c]"
    >
      {/* Lightweight CSS Volumetric Light Pools (zero WebGL overhead) */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(600px circle at 22% 8%, rgba(148, 163, 184, 0.08), transparent 70%), radial-gradient(650px circle at 88% 42%, rgba(56, 189, 248, 0.07), transparent 70%), radial-gradient(550px circle at 14% 78%, rgba(129, 140, 248, 0.06), transparent 70%)",
        }}
      />
    </div>
  );
}
