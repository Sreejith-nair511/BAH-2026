"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Database, ArrowRight, Zap, Target } from "lucide-react";

export default function AIEngine() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="space-y-4">
          <Badge variant="outline" className="border-primary/30 text-primary">EXPLAINABLE AI CENTER</Badge>
          <h1 className="text-4xl font-black tracking-tight">Physics-Informed Forecasting Engine</h1>
          <p className="text-muted-foreground text-lg max-w-3xl">
            Our dual-stream architecture processes both Soft X-Ray (SoLEXS) and Hard X-Ray (HEL1OS) telemetry 
            using Temporal Fusion Transformers to predict solar storms with unprecedented accuracy.
          </p>
        </header>

        {/* Architecture Diagram (CSS Based) */}
        <Card className="p-8 bg-card/30 border-white/5 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Inputs */}
            <div className="space-y-4 w-full md:w-1/4">
              <div className="p-4 rounded-lg bg-black/40 border border-white/10 text-center space-y-2 relative group">
                <div className="absolute inset-0 bg-primary/10 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Database className="w-6 h-6 mx-auto text-primary" />
                <div className="font-mono text-sm">SoLEXS Data</div>
                <div className="text-xs text-muted-foreground">Soft X-Ray</div>
              </div>
              <div className="p-4 rounded-lg bg-black/40 border border-white/10 text-center space-y-2 relative group">
                <div className="absolute inset-0 bg-accent/10 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Database className="w-6 h-6 mx-auto text-accent" />
                <div className="font-mono text-sm">HEL1OS Data</div>
                <div className="text-xs text-muted-foreground">Hard X-Ray</div>
              </div>
            </div>

            <ArrowRight className="w-8 h-8 text-muted-foreground hidden md:block" />

            {/* AI Model */}
            <div className="p-6 rounded-xl bg-primary/5 border border-primary/20 flex-1 text-center space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <Brain className="w-12 h-12 mx-auto text-primary animate-pulse" />
              <div className="space-y-2">
                <h3 className="font-bold text-lg tracking-wider">DUAL TEMPORAL ENCODER</h3>
                <p className="text-sm text-muted-foreground">Cross-Attention Fusion + Informer</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-2 bg-black/30 rounded border border-white/5">Feature Extraction</div>
                <div className="p-2 bg-black/30 rounded border border-white/5">Attention Maps</div>
              </div>
            </div>

            <ArrowRight className="w-8 h-8 text-muted-foreground hidden md:block" />

            {/* Outputs */}
            <div className="space-y-4 w-full md:w-1/4">
              <div className="p-4 rounded-lg bg-success/10 border border-success/30 text-center space-y-2">
                <Target className="w-6 h-6 mx-auto text-success" />
                <div className="font-mono text-sm">Flare Forecast</div>
                <div className="text-xs text-success/80">15m - 24h Horizon</div>
              </div>
              <div className="p-4 rounded-lg bg-accent/10 border border-accent/30 text-center space-y-2">
                <Zap className="w-6 h-6 mx-auto text-accent" />
                <div className="font-mono text-sm">SARI Index</div>
                <div className="text-xs text-accent/80">Risk Assessment</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
