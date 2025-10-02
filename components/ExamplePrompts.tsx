
import React from 'react';

interface ExamplePromptsProps {
  prompts: string[];
  onSelect: (prompt: string) => void;
  isLoading: boolean;
}

const ExamplePrompts: React.FC<ExamplePromptsProps> = ({ prompts, onSelect, isLoading }) => {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-slate-200">Hoặc thử một vài ý tưởng:</h3>
      <div className="flex flex-wrap gap-2">
        {prompts.map((prompt, index) => (
          <button
            key={index}
            onClick={() => onSelect(prompt)}
            disabled={isLoading}
            className="px-3 py-1.5 bg-slate-700 text-sm text-slate-300 rounded-full hover:bg-slate-600 hover:text-yellow-300 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExamplePrompts;
