import React, { useState, useCallback } from 'react';
import { generateImage } from '../services/geminiService';
import { EXAMPLE_PROMPTS } from '../constants';
import PromptInput from './PromptInput';
import ExamplePrompts from './ExamplePrompts';
import ImageDisplay from './ImageDisplay';

const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateImage = useCallback(async () => {
    if (!prompt || isLoading) return;

    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl(null);

    try {
      const fullPrompt = `${prompt}, chủ đề Tết Trung Thu, phong cách nghệ thuật kỹ thuật số, tươi sáng, rực rỡ, phù hợp cho trẻ em.`;
      const imageUrl = await generateImage(fullPrompt);
      setGeneratedImageUrl(imageUrl);
    } catch (err) {
      console.error(err);
      setError('Rất tiếc, đã có lỗi xảy ra trong quá trình tạo ảnh. Vui lòng thử lại.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, isLoading]);

  const selectExamplePrompt = (example: string) => {
    setPrompt(example);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      <div className="flex flex-col space-y-6">
        <PromptInput
          prompt={prompt}
          setPrompt={setPrompt}
          onSubmit={handleGenerateImage}
          isLoading={isLoading}
        />
        <ExamplePrompts
          prompts={EXAMPLE_PROMPTS}
          onSelect={selectExamplePrompt}
          isLoading={isLoading}
        />
      </div>
      <div className="min-h-[300px] lg:min-h-[450px]">
        <ImageDisplay
          imageUrl={generatedImageUrl}
          isLoading={isLoading}
          error={error}
        />
      </div>
    </div>
  );
};

export default ImageGenerator;
