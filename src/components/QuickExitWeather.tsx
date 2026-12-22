import React from 'react';
import { Cloud, CloudSun, Droplets, Sun, Wind } from 'lucide-react';
import { Language } from '../types/app';

interface QuickExitWeatherProps {
  language: Language;
  onReturn: () => void;
}

export const QuickExitWeather: React.FC<QuickExitWeatherProps> = ({ language, onReturn }) => {
  const isSw = language === 'sw';

  const forecast = [
    { day: isSw ? 'Leo' : 'Today', high: '24°', low: '14°', cond: isSw ? 'Mawingu kiasi' : 'Partly cloudy', icon: CloudSun },
    { day: isSw ? 'Kesho' : 'Tomorrow', high: '25°', low: '13°', cond: isSw ? 'Jua na upepo' : 'Sunny & mild', icon: Sun },
    { day: isSw ? 'Jumanne' : 'Tue', high: '22°', low: '14°', cond: isSw ? 'Mvua nyepesi' : 'Light showers', icon: Droplets },
    { day: isSw ? 'Jumatano' : 'Wed', high: '23°', low: '13°', cond: isSw ? 'Mawingu' : 'Overcast', icon: Cloud },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7FA] text-slate-900">
      <header className="bg-white border-b border-slate-200 px-4 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-slate-900 font-sans">
              {isSw ? 'Hali ya Hewa — Kenya' : 'Kenya Weather Forecast'}
            </h1>
            <p className="text-xs text-slate-500">
              {isSw ? 'Nairobi · Kituo cha Dagoretti' : 'Nairobi · Dagoretti Station'}
            </p>
          </div>
          <button
            type="button"
            onClick={onReturn}
            className="text-xs text-slate-500 hover:text-slate-800 px-3 py-2 min-h-[44px] rounded-lg"
            title={isSw ? 'Rudi' : 'Return'}
          >
            {isSw ? 'Sasisha' : 'Refresh'}
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-5">
        <section className="bg-white rounded-2xl border border-slate-200 p-6 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-600 font-medium">Nairobi, Kenya</p>
            <p className="text-5xl font-bold text-slate-900 mt-1 tabular-nums">23°C</p>
            <p className="text-sm text-slate-600 mt-2">
              {isSw ? 'Mawingu kiasi · Unyevu 58%' : 'Partly cloudy · Humidity 58%'}
            </p>
          </div>
          <div className="text-sky-600">
            <CloudSun className="w-16 h-16" strokeWidth={1.5} />
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-800 mb-3 font-sans">
            {isSw ? 'Utabiri wa siku 4' : '4-day outlook'}
          </h2>
          <div className="divide-y divide-slate-100">
            {forecast.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.day} className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-sky-600" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">{item.day}</p>
                      <p className="text-xs text-slate-500">{item.cond}</p>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-slate-800 tabular-nums">
                    {item.high} / {item.low}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-3">
            <Wind className="w-5 h-5 text-slate-500" />
            <div>
              <p className="text-xs text-slate-500">{isSw ? 'Upepo' : 'Wind'}</p>
              <p className="font-medium text-slate-900 tabular-nums">14 km/h E</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Droplets className="w-5 h-5 text-slate-500" />
            <div>
              <p className="text-xs text-slate-500">{isSw ? 'Uwezekano wa mvua' : 'Rain chance'}</p>
              <p className="font-medium text-slate-900 tabular-nums">20%</p>
            </div>
          </div>
        </section>

        <footer className="pt-4 text-center">
          <button
            type="button"
            onClick={onReturn}
            className="text-xs text-slate-400 hover:text-slate-600 py-3 px-4 min-h-[44px]"
          >
            {isSw
              ? 'Imesasishwa leo · Bofya hapa kurudi kwenye programu'
              : 'Updated today · Tap here to return to app'}
          </button>
        </footer>
      </main>
    </div>
  );
};
