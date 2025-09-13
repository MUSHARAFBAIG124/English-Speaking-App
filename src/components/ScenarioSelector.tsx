import React from 'react';
import type { Scenario } from '../types';

interface ScenarioSelectorProps {
  scenarios: Scenario[];
  currentScenario: Scenario;
  onScenarioChange: (scenario: Scenario) => void;
}

const ScenarioSelector: React.FC<ScenarioSelectorProps> = ({ scenarios, currentScenario, onScenarioChange }) => {
  return (
    <div className="px-2 py-2 bg-gray-50 border-b border-gray-200 shrink-0 overflow-x-auto">
      <div className="flex space-x-2">
        {scenarios.map((scenario) => (
          <button
            key={scenario.key}
            onClick={() => onScenarioChange(scenario)}
            className={`flex items-center gap-2 px-3 py-1.5 text-sm font-semibold rounded-full whitespace-nowrap transition-all duration-300 ${
              currentScenario.key === scenario.key
                ? 'bg-purple-500 text-white shadow'
                : 'text-gray-600 bg-gray-200 hover:bg-gray-300'
            }`}
          >
            <span>{scenario.emoji}</span>
            <span>{scenario.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ScenarioSelector;
