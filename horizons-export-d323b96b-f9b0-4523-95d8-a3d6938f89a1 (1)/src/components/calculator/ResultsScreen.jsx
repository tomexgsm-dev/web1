import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Edit, FileText, Palette, Zap, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ResultsScreen = ({ 
  projectType, 
  pageCount, 
  features, 
  design, 
  timeline, 
  finalPrice,
  onModify 
}) => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-4xl font-bold text-gray-900 mb-3">
          Wycena gotowa!
        </h2>
        <p className="text-gray-600">
          Sprawdź szczegóły swojego projektu i poznaj szacunkową cenę
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl p-8 mb-8 text-white"
      >
        <div className="text-center">
          <div className="text-lg font-medium mb-2 opacity-90">
            Szacunkowa cena netto
          </div>
          <div className="text-6xl font-bold mb-2">
            {finalPrice.toLocaleString('pl-PL')} PLN
          </div>
          <div className="text-sm opacity-75">
            + VAT 23%
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-white rounded-2xl border-2 border-gray-200 p-6 mb-8"
      >
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
          <FileText className="w-6 h-6 mr-2 text-purple-600" />
          Zakres prac
        </h3>

        <div className="space-y-4">
          <div className="flex items-start">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
              <Zap className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <div className="font-semibold text-gray-900">Typ projektu</div>
              <div className="text-gray-600">{projectType.name}</div>
              <div className="text-sm text-gray-500">{projectType.basePrice.toLocaleString('pl-PL')} PLN</div>
            </div>
          </div>

          <div className="flex items-start">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="font-semibold text-gray-900">Liczba podstron</div>
              <div className="text-gray-600">{pageCount.name}</div>
              <div className="text-sm text-gray-500">
                {pageCount.price > 0 ? `+${pageCount.price.toLocaleString('pl-PL')} PLN` : 'W cenie'}
              </div>
            </div>
          </div>

          {features.length > 0 && (
            <div className="flex items-start">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <Zap className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-gray-900">Dodatkowe funkcje ({features.length})</div>
                <div className="text-gray-600">
                  {features.map(f => f.name).join(', ')}
                </div>
                <div className="text-sm text-gray-500">
                  +{features.reduce((sum, f) => sum + f.price, 0).toLocaleString('pl-PL')} PLN
                </div>
              </div>
            </div>
          )}

          <div className="flex items-start">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
              <Palette className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <div className="font-semibold text-gray-900">Design</div>
              <div className="text-gray-600">{design.name}</div>
              <div className="text-sm text-gray-500">
                {design.price > 0 ? `+${design.price.toLocaleString('pl-PL')} PLN` : 'W cenie'}
              </div>
            </div>
          </div>

          <div className="flex items-start">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
              <Clock className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex-1">
              <div className="font-semibold text-gray-900">Czas realizacji</div>
              <div className="text-gray-600">{timeline.name} ({timeline.estimatedTime})</div>
              <div className="text-sm text-gray-500">
                {timeline.multiplier > 1 ? `+${((timeline.multiplier - 1) * 100)}%` : 'Standardowa cena'}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-amber-50 border-2 border-amber-200 rounded-xl p-6 mb-6"
      >
        <p className="text-amber-900 text-sm leading-relaxed">
          <strong className="font-semibold">Ważne:</strong> To orientacyjna wycena — finalną ofertę otrzymasz po konsultacji. 
          Cena może się różnić w zależności od szczegółowych wymagań i zakresu projektu.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="flex justify-center"
      >
        <Button
          onClick={onModify}
          variant="outline"
          size="lg"
          className="border-2 border-gray-300 hover:border-purple-600 hover:bg-purple-50"
        >
          <Edit className="w-5 h-5 mr-2" />
          Modyfikuj wybór
        </Button>
      </motion.div>
    </div>
  );
};

export default ResultsScreen;