"use client";

import { ArrowLeft } from "lucide-react";

export default function BackButton() {
  return (
    <button
      type="button"
      onClick={() => window.history.back()}
      className="not-found-back"
    >
      <ArrowLeft size={18} />
      Go Back
    </button>
  );
}
