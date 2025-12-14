import { WeatherForecast } from '@/components/dashboard/weather-forecast';
import { CropHealthTracker } from '@/components/dashboard/crop-health-tracker';
import { SoilHealthData } from '@/components/dashboard/soil-health-data';

export default function DashboardPage() {
  return (
    <div className="grid auto-rows-max gap-6">
      <WeatherForecast />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CropHealthTracker />
        </div>
        <div>
          <SoilHealthData />
        </div>
      </div>
    </div>
  );
}
