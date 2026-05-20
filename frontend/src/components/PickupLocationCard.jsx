import React from 'react';
import { Card, CardContent } from './ui/card';
import { MapPin, Map } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PickupLocationCard({ location, t, isRTL, className = '' }) {
  if (!location) return null;

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
      <Card className={`border-0 shadow-lg bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 overflow-hidden ${className}`}>
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,#10b981,transparent)]"></div>
        <CardContent className="pt-8 pb-8 relative z-10">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-emerald-600 shadow-lg">
                <MapPin className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-baseline justify-between mb-3">
                <h3 className="text-lg font-bold text-emerald-900">{t('preparationLocation')}</h3>
                <span className="text-xs font-semibold text-emerald-600 bg-white px-3 py-1 rounded-full">✓ Ready</span>
              </div>
              <p className="text-base font-semibold text-emerald-800 mb-4 leading-relaxed">{location}</p>
              <div className="bg-white bg-opacity-60 rounded-lg p-3 mb-4">
                <p className="text-sm text-slate-700 font-medium">{t('collectionInstructions')}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition-all hover:shadow-md"
                >
                  <Map className="w-4 h-4" />
                  {t('viewOnMap') || 'View on Map'}
                </a>
                <a
                  href={`https://www.google.com/maps/search/${encodeURIComponent(location)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 text-emerald-700 text-sm font-semibold rounded-lg border border-emerald-200 transition-all"
                >
                  <MapPin className="w-4 h-4" />
                  {isRTL ? 'الاتجاهات' : 'Get Directions'}
                </a>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
