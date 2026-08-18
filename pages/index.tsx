import React, { useState } from 'react';
import Head from 'next/head';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { FraudSimulator } from '../components/FraudSimulator';
import { BenchmarkDashboard } from '../components/BenchmarkDashboard';
import { BatchInspector } from '../components/BatchInspector';
import { ArchitectureDocs } from '../components/ArchitectureDocs';
import { Footer } from '../components/Footer';

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>('simulator');

  return (
    <div className="min-h-screen bg-[#080C14] text-slate-100 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      <Head>
        <title>Credit Card Fraud Detection System | AI Risk Dashboard</title>
        <meta name="description" content="Production ML Credit Card Fraud Detection System deployed on Vercel with Next.js & FastAPI backend." />
      </Head>

      {/* Top Header Navbar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Top Hero Overview Banner */}
        <HeroSection
          onExploreSimulator={() => setActiveTab('simulator')}
          onExploreBenchmarks={() => setActiveTab('benchmarks')}
        />

        {/* Tab Views */}
        <div className="transition-all duration-300">
          {activeTab === 'simulator' && <FraudSimulator />}
          {activeTab === 'benchmarks' && <BenchmarkDashboard />}
          {activeTab === 'batch' && <BatchInspector />}
          {activeTab === 'architecture' && <ArchitectureDocs />}
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
