"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Activity, ShieldAlert, Sun, AlertTriangle } from "lucide-react";

export default function MissionControl() {
  // Mock data for the UI
  const sariIndex = 72; // Orange level
  const forecastProbs = {
    B: 98,
    C: 85,
    M: 45,
    X: 12
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="px-6 py-4 border-b border-border/50 bg-card/30 backdrop-blur-md flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-md bg-primary/20 border border-primary flex items-center justify-center">
            <Activity className="w-5 h-5 text-primary animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-mono tracking-wider">MISSION CONTROL</h1>
            <div className="text-xs text-muted-foreground flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
              SYSTEM ONLINE • SECURE LINK
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="text-right">
            <div className="text-xs text-muted-foreground">MISSION CLOCK</div>
            <div className="font-mono text-sm">T+ 14:22:05</div>
          </div>
        </div>
      </header>

      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Live Solar Activity */}
        <div className="col-span-1 lg:col-span-8 flex flex-col gap-6">
          <Card className="flex-1 bg-card/50 backdrop-blur-sm border-white/5 overflow-hidden flex flex-col relative min-h-[400px]">
            <div className="p-4 border-b border-white/5 flex justify-between items-center bg-black/20">
              <h2 className="text-sm font-medium tracking-widest text-muted-foreground flex items-center gap-2">
                <Sun className="w-4 h-4" /> LIVE SOLAR ACTIVITY
              </h2>
              <Badge variant="outline" className="border-accent/30 text-accent bg-accent/10">17.1 nm AIA</Badge>
            </div>
            <div className="flex-1 bg-black relative flex items-center justify-center p-8">
              {/* Simulated Solar Image with Heatmap */}
              <div className="relative w-full max-w-[400px] aspect-square rounded-full bg-gradient-to-tr from-[#3f0000] via-[#ff4500] to-[#ffdb58] blur-[2px] shadow-[0_0_100px_rgba(255,69,0,0.5)]">
                {/* Active Regions */}
                <div className="absolute top-[30%] left-[60%] w-8 h-8 rounded-full bg-white/40 blur-[4px]"></div>
                <div className="absolute top-[40%] left-[20%] w-12 h-12 rounded-full bg-white/30 blur-[6px]"></div>
                
                {/* Annotations */}
                <div className="absolute top-[30%] left-[65%] w-16 h-16 border border-accent/50 rounded-full animate-ping"></div>
                <div className="absolute top-[28%] left-[70%] font-mono text-xs text-accent bg-black/50 px-1 border border-accent/20">AR-3590</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: SARI & Forecasts */}
        <div className="col-span-1 lg:col-span-4 flex flex-col gap-6">
          
          {/* SARI Widget */}
          <Card className="bg-card/50 border-white/5 p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <h2 className="text-sm font-medium tracking-widest text-muted-foreground mb-6 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" /> SOLAR ACTIVITY RISK INDEX
            </h2>
            
            <div className="flex items-end gap-4 mb-4">
              <div className="text-6xl font-black text-accent">{sariIndex}</div>
              <div className="text-sm text-accent/80 mb-2 font-mono uppercase tracking-widest">Orange Level</div>
            </div>
            
            <Progress value={sariIndex} className="h-2 bg-white/5 mb-2" />
            <div className="flex justify-between text-xs font-mono text-muted-foreground">
              <span>0</span>
              <span>30</span>
              <span>60</span>
              <span className="text-accent">80</span>
              <span>100</span>
            </div>
          </Card>

          {/* Forecast Center */}
          <Card className="bg-card/50 border-white/5 p-6 flex-1">
            <h2 className="text-sm font-medium tracking-widest text-muted-foreground mb-6 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> FLARE FORECAST CENTER
            </h2>
            
            <div className="space-y-6">
              <div className="flex justify-between text-xs font-mono text-muted-foreground border-b border-white/5 pb-2">
                <span>CLASS</span>
                <span>24H PROBABILITY</span>
              </div>
              
              {Object.entries(forecastProbs).map(([cls, prob]) => (
                <div key={cls} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-sm flex items-center justify-center font-bold font-mono text-sm
                        ${cls === 'X' ? 'bg-danger/20 text-danger border border-danger/30' : 
                          cls === 'M' ? 'bg-accent/20 text-accent border border-accent/30' : 
                          'bg-primary/20 text-primary border border-primary/30'}
                      `}>
                        {cls}
                      </div>
                      <span className="text-sm text-muted-foreground">Class Flare</span>
                    </div>
                    <span className="font-mono text-lg">{prob}%</span>
                  </div>
                  <Progress value={prob} className="h-1 bg-white/5" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
