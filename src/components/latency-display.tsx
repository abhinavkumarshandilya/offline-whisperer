"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type LatencyDisplayProps = {
  latencies: {
    stt: number;
    api: number;
    tts: number;
    total: number;
  } | null;
};

export function LatencyDisplay({ latencies }: LatencyDisplayProps) {
  if (!latencies) {
    return null;
  }

  const formatMs = (ms: number) => `${ms.toFixed(0)}ms`;

  return (
    <div className="mt-6">
       <h3 className="text-sm font-medium text-muted-foreground mb-2 text-center">Performance</h3>
      <div className="font-code text-sm grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="p-3 bg-secondary/50 rounded-md">
          <p className="text-muted-foreground text-xs">STT</p>
          <p className="font-semibold text-lg text-foreground">{formatMs(latencies.stt)}</p>
        </div>
        <div className="p-3 bg-secondary/50 rounded-md">
          <p className="text-muted-foreground text-xs">LLM API</p>
          <p className="font-semibold text-lg text-foreground">{formatMs(latencies.api)}</p>
        </div>
        <div className="p-3 bg-secondary/50 rounded-md">
          <p className="text-muted-foreground text-xs">TTS</p>
          <p className="font-semibold text-lg text-foreground">{formatMs(latencies.tts)}</p>
        </div>
        <div className="p-3 bg-primary/20 rounded-md col-span-2 md:col-span-1">
          <p className="text-primary-foreground/80 text-xs">Total</p>
          <p className="font-bold text-lg text-primary-foreground">{formatMs(latencies.total)}</p>
        </div>
      </div>
    </div>
  );
}
