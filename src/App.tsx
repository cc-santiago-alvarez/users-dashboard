import React from 'react';
import { DataProvider } from '@/contexts/DataContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { KPICards } from '@/components/dashboard/KPICards';
import { DemographicCharts } from '@/components/dashboard/DemographicCharts';
import { OrganizationalCharts } from '@/components/dashboard/OrganizationalCharts';
import { ChatWidget } from '@/components/chat/ChatWidget';

function App() {
  return (
    <ThemeProvider>
      <DataProvider>
        <div className="min-h-screen bg-background">
          <Header />
          <div className="flex">
            <Sidebar />
            <main className="flex-1 p-6">
              <div className="space-y-8">
                {/* Overview Section */}
                <section>
                  <h1 className="text-3xl font-bold mb-6">Resumen General</h1>
                  <KPICards />
                </section>

                {/* Demographic Analysis */}
                <section>
                  <DemographicCharts />
                </section>

                {/* Organizational Structure */}
                <section>
                  <OrganizationalCharts />
                </section>
              </div>
            </main>
          </div>
          
          {/* Chat Widget */}
          <ChatWidget />
        </div>
      </DataProvider>
    </ThemeProvider>
  );
}

export default App;
