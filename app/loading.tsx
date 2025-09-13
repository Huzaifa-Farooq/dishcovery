"use client";

import { Progress } from "@heroui/progress";

export default function Loading() {
  return (
    <div className="flex justify-center items-center h-screen">
      <Progress
        isIndeterminate
        aria-label="Loading..."
        className="max-w-md"
        size="sm"
      />
    </div>
  );
}
