'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

interface LegendItem {
  color: string;
  label: string;
}

const PRIORITY_LEGEND: LegendItem[] = [
  { color: '#ef4444', label: 'Emergencia' },
  { color: '#f97316', label: 'Alta' },
  { color: '#eab308', label: 'Media' },
  { color: '#22c55e', label: 'Baja' },
];

export function MapLegend() {
  return (
    <Card className="absolute bottom-4 left-4 z-[1000] shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm">Prioridad</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {PRIORITY_LEGEND.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div
              className="h-4 w-4 rounded-full border-2 border-white shadow-sm"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-gray-700">{item.label}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
