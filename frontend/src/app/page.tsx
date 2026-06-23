"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Activity, AlertTriangle, Crosshair, ShieldAlert } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden relative selection:bg-primary/30">
      {/* Background Particles / Effects */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[20%] left-[50%] w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute top-[50%] left-[80%] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[100px] -translate-y-1/2"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 w-full px-8 py-6 flex justify-between items-center border-b border-white/5 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-white tracking-tighter">
            HS
          </div>
          <span className="font-bold text-xl tracking-widest text-foreground">HELIOS SENTINEL</span>
        </div>
        <div className="flex gap-6 items-center">
          <Link href="/research" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">RESEARCH</Link>
          <Link href="/digital-twin" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">DIGITAL TWIN</Link>
          <Button asChild variant="default" className="bg-primary text-primary-foreground shadow-[0_0_15px_rgba(59,130,246,0.5)]">
            <Link href="/mission-control">MISSION CONTROL</Link>
          </Button>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-8 pt-32 pb-24">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium w-fit">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Live Aditya-L1 Telemetry
            </div>
            <h1 className="text-6xl md:text-7xl font-black tracking-tight leading-[1.1]">
              Predict Solar Storms Before They Impact Earth
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Transforming Aditya-L1 Soft and Hard X-Ray observations into explainable space weather intelligence using dual-temporal deep learning.
            </p>
            
            <div className="flex items-center gap-4 pt-4">
              <Button asChild size="lg" className="h-14 px-8 text-base bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]">
                <Link href="/mission-control">Launch Mission Control</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 px-8 text-base border-white/10 hover:bg-white/5">
                <Link href="/research">View Research</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[500px] flex items-center justify-center"
          >
            {/* Animated Sun Representation */}
            <div className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-[#FF4500] via-[#FFA500] to-[#FFD700] blur-md animate-[spin_60s_linear_infinite] shadow-[0_0_100px_rgba(255,165,0,0.4)]"></div>
            <div className="absolute w-[390px] h-[390px] rounded-full bg-[#FF8C00] animate-[pulse_4s_ease-in-out_infinite]"></div>
            
            {/* Solar Flares / Coronal Mass Ejections (Simulated CSS) */}
            <svg className="absolute w-[600px] h-[600px]" viewBox="0 0 100 100">
              <motion.circle 
                cx="50" cy="50" r="30" 
                fill="none" stroke="rgba(255,165,0,0.3)" strokeWidth="1"
                initial={{ scale: 1, opacity: 0.8 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.circle 
                cx="50" cy="50" r="30" 
                fill="none" stroke="rgba(255,69,0,0.2)" strokeWidth="2"
                initial={{ scale: 1, opacity: 0.8 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeOut", delay: 1 }}
              />
            </svg>
            
            {/* Overlay UI elements around sun */}
            <div className="absolute top-10 right-10 backdrop-blur-md bg-black/40 border border-white/10 p-3 rounded-lg text-xs font-mono text-white/80">
              AR-3590 <span className="text-accent ml-2">ACTIVE</span>
            </div>
            <div className="absolute bottom-10 left-10 backdrop-blur-md bg-black/40 border border-white/10 p-3 rounded-lg text-xs font-mono text-white/80 flex items-center gap-2">
              <Activity className="w-3 h-3 text-primary" /> X-RAY FLUX: 1.2e-4
            </div>
          </motion.div>
        </div>

        {/* Live Statistics */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-32 grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          <StatsCard 
            title="Active Regions" 
            value="4" 
            trend="+1 from yesterday" 
            icon={<Crosshair className="w-5 h-5 text-primary" />}
          />
          <StatsCard 
            title="M-Class Probability" 
            value="78%" 
            trend="High Risk Window" 
            icon={<AlertTriangle className="w-5 h-5 text-accent" />}
            highlight
          />
          <StatsCard 
            title="Current SARI Index" 
            value="64" 
            trend="Orange Level" 
            icon={<ShieldAlert className="w-5 h-5 text-accent" />}
          />
          <StatsCard 
            title="Model Accuracy" 
            value="94.2%" 
            trend="Over last 30 days" 
            icon={<Activity className="w-5 h-5 text-success" />}
          />
        </motion.div>
      </main>
    </div>
  );
}

function StatsCard({ title, value, trend, icon, highlight = false }: { title: string, value: string, trend: string, icon: React.ReactNode, highlight?: boolean }) {
  return (
    <Card className={`bg-card/50 backdrop-blur-xl border-white/5 p-6 flex flex-col gap-4 ${highlight ? 'ring-1 ring-accent/30 bg-accent/5' : ''}`}>
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-md bg-white/5 border border-white/5">
          {icon}
        </div>
        <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{title}</span>
      </div>
      <div>
        <div className={`text-4xl font-black ${highlight ? 'text-accent' : 'text-foreground'}`}>{value}</div>
        <div className="text-sm text-muted-foreground mt-1">{trend}</div>
      </div>
    </Card>
  );
}
