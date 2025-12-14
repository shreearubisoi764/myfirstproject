'use client';

import React, { useState } from 'react';
import { WeatherForecast } from '@/components/dashboard/weather-forecast';
import { CropHealthTracker } from '@/components/dashboard/crop-health-tracker';
import { SoilHealthData } from '@/components/dashboard/soil-health-data';

export default function DashboardPage() {
  const [location, setLocation] = useState('Pune, India');

  return (
    <div className="grid auto-rows-max gap-6">
      <WeatherForecast location={location} onLocationChange={setLocation} />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CropHealthTracker location={location} />
        </div>
        <div>
          <SoilHealthData location={location} />
        </div>
      </div>
    </div>
  );
}
