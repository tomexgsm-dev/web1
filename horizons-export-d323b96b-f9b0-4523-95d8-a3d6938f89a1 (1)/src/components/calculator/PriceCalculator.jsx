import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Step1ProjectType from './Step1ProjectType';
import Step2PageCount from './Step2PageCount';
import Step3Features from './Step3Features';
import Step4Design from './Step4Design';
import Step5Timeline from './Step5Timeline';
import ResultsScreen from './ResultsScreen';
import LeadForm from './LeadForm';

const PriceCalculator = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [projectType, setProjectType] = useState(null);
  const [pageCount, setPageCount] = useState(null);
  const [features, setFeatures] = useState([]);
  const [design, setDesign] = useState(null);
  const [timeline, setTimeline] = useState(null);

  const totalSteps = 5;

  // Calculate progress percentage
  const progress = ((currentStep - 1) / totalSteps) * 100;

  // Calculate current price
  const calculatePrice = () => {
    let price = 0;
    
    if (projectType) price += projectType.basePrice;
    if (pageCount) price += pageCount.price;
    if (features.length > 0) {
      price += features.reduce((sum, f) => sum + f.price, 0);
    }
    if (design) price += design.price;
    
    // Apply timeline multiplier if selected
    if (timeline) {
      price = price * timeline.multiplier;
    }
    
    return price;
  };

  const currentPrice = calculatePrice();

  // Validation for each step
  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return projectType !== null;
      case 2:
        return pageCount !== null;
      case 3:
        return true; // Features are optional
      case 4:
        return design !== null;
      case 5:
        return timeline !== null;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (canProceed() && currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFeatureToggle = (feature) => {
    setFeatures(prev => {
      const exists = prev.find(f => f.id === feature.id);
      if (exists) {
        return prev.filter(f => f.id !== feature.id);
      } else {
        return [...prev, feature];
      }
    });
  };

  const handleModify = () => {
    setCurrentStep(1);
  };

  const projectDetails = {
    projectType,
    pageCount,
    features,
    design,
    timeline,
    finalPrice: currentPrice
  };

  return (
    <div className="w-full">
      {/* Top Back Button */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-start mb-8"
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center justify-center text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none bg-primary text-primary-foreground hover:bg-primary/90 h-11 rounded-md px-8 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-5 h-5 mr-2" />
          Wróć
        </button>
      </motion.div>

      {/* Progress Bar */}
      {currentStep <= totalSteps && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              Krok {currentStep} z {totalSteps}
            </span>
            <span className="text-sm font-medium text-purple-600">
              {Math.round(progress)}% ukończone
            </span>
          </div>
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-600 to-blue-600"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </motion.div>
      )}

      {/* Steps Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          {currentStep === 1 && (
            <Step1ProjectType
              selectedType={projectType}
              onSelect={setProjectType}
            />
          )}
          {currentStep === 2 && (
            <Step2PageCount
              selectedTier={pageCount}
              onSelect={setPageCount}
            />
          )}
          {currentStep === 3 && (
            <Step3Features
              selectedFeatures={features}
              onToggle={handleFeatureToggle}
            />
          )}
          {currentStep === 4 && (
            <Step4Design
              selectedDesign={design}
              onSelect={setDesign}
            />
          )}
          {currentStep === 5 && (
            <Step5Timeline
              selectedTimeline={timeline}
              onSelect={setTimeline}
              currentPrice={currentPrice}
            />
          )}
          {currentStep === 6 && (
            <ResultsScreen
              projectType={projectType}
              pageCount={pageCount}
              features={features}
              design={design}
              timeline={timeline}
              finalPrice={currentPrice}
              onModify={handleModify}
            />
          )}
          {currentStep === 7 && (
            <LeadForm projectDetails={projectDetails} />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      {currentStep <= totalSteps && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between gap-4"
        >
          <Button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            variant="outline"
            size="lg"
            className="border-2 border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            Wstecz
          </Button>

          <div className="flex-1 text-center">
            {currentPrice > 0 && currentStep > 1 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-block px-6 py-2 bg-purple-100 rounded-full"
              >
                <span className="text-sm text-gray-600 mr-2">Bieżąca cena:</span>
                <span className="text-xl font-bold text-purple-600">
                  {currentPrice.toLocaleString('pl-PL')} PLN
                </span>
              </motion.div>
            )}
          </div>

          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentStep === totalSteps ? 'Zobacz wyniki' : 'Dalej'}
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      )}

      {/* Results Screen Navigation */}
      {currentStep === 6 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center mt-8"
        >
          <Button
            onClick={() => setCurrentStep(7)}
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-lg px-8 py-6"
          >
            Przejdź do formularza kontaktowego
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      )}
    </div>
  );
};

export default PriceCalculator;