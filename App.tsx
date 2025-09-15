
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ModelView } from './components/ModelView';
import { ClothingSelector } from './components/ClothingSelector';
import { BackgroundSelector } from './components/BackgroundSelector';
import { StylingAssistant } from './components/StylingAssistant';
import { ModelSelectorModal } from './components/ModelSelectorModal';
import { ImageEditorModal } from './components/ImageEditorModal';
import { InfoModal } from './components/InfoModal';

import { DEFAULT_MODEL, CLOTHING_ITEMS } from './constants';
import { imageToB64 } from './utils/imageUtils';
import { getStylingTips, generateVariation, changeOutfit } from './services/geminiService';

import type { Model, ClothingItem, ClothingCategory, SelectedBackground, ClothingType } from './types';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Model state
  const [currentModel, setCurrentModel] = useState<Model>(DEFAULT_MODEL);
  const [userModels, setUserModels] = useState<Model[]>([]);
  const [isModelSelectorOpen, setIsModelSelectorOpen] = useState(false);
  const [imageToEdit, setImageToEdit] = useState<string | null>(null);

  // Clothing state
  const [clothingCategories, setClothingCategories] = useState<ClothingCategory[]>(CLOTHING_ITEMS);
  const [selectedClothing, setSelectedClothing] = useState<ClothingItem | null>(null);

  // Background state
  const [selectedBackground, setSelectedBackground] = useState<SelectedBackground>({ type: 'original', value: 'original' });

  // Generation state
  const [isOutfitGenerated, setIsOutfitGenerated] = useState(false);
  const [lastGeneratedOutfit, setLastGeneratedOutfit] = useState<string | null>(null);
  
  // Styling assistant state
  const [stylingTips, setStylingTips] = useState<string | null>(null);
  const [isAssistantLoading, setIsAssistantLoading] = useState(false);

  // Info modal state
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  
  const handleReset = () => {
    setCurrentModel(DEFAULT_MODEL);
    setSelectedClothing(null);
    setSelectedBackground({ type: 'original', value: 'original' });
    setIsOutfitGenerated(false);
    setStylingTips(null);
    setError(null);
    setLastGeneratedOutfit(null);
  };

  const handleModelSelect = (model: Model) => {
    if (model.id !== currentModel.id) {
        handleReset();
        setCurrentModel(model);
    }
    setIsModelSelectorOpen(false);
  };
  
  const handleModelUpload = (file: File) => {
     const reader = new FileReader();
      reader.onload = (e) => {
          const src = e.target?.result as string;
          if (src) {
              setImageToEdit(src); // Open editor
          }
      };
      reader.readAsDataURL(file);
      setIsModelSelectorOpen(false);
  };

  const handleEditedModelConfirm = (editedSrc: string) => {
    const newUserModel: Model = {
      id: `user-${Date.now()}`,
      name: 'User Model',
      src: editedSrc,
    };
    setUserModels(prev => [newUserModel, ...prev]);
    handleReset();
    setCurrentModel(newUserModel);
    setImageToEdit(null);
  };
  
  const handleModelDelete = (modelId: string | number) => {
     setUserModels(prev => prev.filter(m => m.id !== modelId));
  };
  
  const handleClothingSelect = async (item: ClothingItem) => {
    if (isLoading || item.id === selectedClothing?.id) return;
    
    setIsLoading(true);
    setError(null);
    setSelectedClothing(item);
    setStylingTips(null);

    try {
        const modelImageB64 = await imageToB64(currentModel.src);
        const clothingImageB64 = await imageToB64(item.src);
        
        let backgroundImageB64: { data: string; mimeType: string; } | undefined = undefined;
        if(selectedBackground.type === 'image' || selectedBackground.type === 'upload') {
            backgroundImageB64 = await imageToB64(selectedBackground.value);
        }

        let prompt = `Put this ${item.type} on the model.`;
        if (selectedBackground.type === 'color') {
            prompt += ` The background should be a solid color: ${selectedBackground.value}.`;
        } else if (backgroundImageB64) {
            prompt += ` Use the provided background image.`;
        } else { // original
            prompt += ` Keep the original background.`;
        }
        
        // Fix: Use the text part of the response for more specific error messages.
        const { imageB64, text } = await changeOutfit(modelImageB64, clothingImageB64, prompt, backgroundImageB64);
        
        if (imageB64) {
            const newSrc = `data:image/png;base64,${imageB64}`;
            setCurrentModel(prev => ({ ...prev, src: newSrc }));
            setLastGeneratedOutfit(newSrc);
            setIsOutfitGenerated(true);
        } else {
            setError(text || "Failed to generate the outfit. The model may have refused the request. Please try a different item or model.");
            setSelectedClothing(null); // Deselect on failure
        }

    } catch (e: any) {
        setError(e.message || 'An unexpected error occurred.');
        setSelectedClothing(null); // Deselect on failure
    } finally {
        setIsLoading(false);
    }
  };
  
  const handleGenerateVariation = async () => {
    if (isLoading || !lastGeneratedOutfit) return;

    setIsLoading(true);
    setError(null);
    setStylingTips(null);

    try {
        const modelImageB64 = await imageToB64(lastGeneratedOutfit);
        const prompt = "Generate a creative variation of this outfit. Change the style, color, or add accessories. Be imaginative.";

        // Fix: Use the text part of the response for more specific error messages.
        const { imageB64, text } = await generateVariation(modelImageB64, prompt);

        if (imageB64) {
            const newSrc = `data:image/png;base64,${imageB64}`;
            setCurrentModel(prev => ({ ...prev, src: newSrc }));
            setLastGeneratedOutfit(newSrc);
        } else {
            setError(text || "Failed to generate a variation. Please try again.");
        }
    } catch (e: any) {
        setError(e.message || 'An unexpected error occurred during variation generation.');
    } finally {
        setIsLoading(false);
    }
  };
  
  const handleGetStylingTips = async () => {
     if (isAssistantLoading || !selectedClothing) return;

    setIsAssistantLoading(true);
    setError(null);

    try {
      const prompt = `Provide 3-4 short, actionable styling tips for an outfit featuring a ${selectedClothing.name}. The tips should be concise, like bullet points. Start each tip with an asterisk (*).`;
      const tips = await getStylingTips(prompt);
      setStylingTips(tips);
    } catch (e: any) {
      setError(e.message || 'Failed to get styling tips.');
    } finally {
      setIsAssistantLoading(false);
    }
  };

  const handleBackgroundUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (dataUrl) {
        setSelectedBackground({ type: 'upload', value: dataUrl });
      }
    };
    reader.readAsDataURL(file);
  };
  
  const handleClothingUpload = (file: File, type: ClothingType, categoryIdentifier: string, isNew: boolean) => {
     const reader = new FileReader();
      reader.onload = (e) => {
        const src = e.target?.result as string;
        if (src) {
            const newItem: ClothingItem = {
                id: Date.now(),
                name: file.name.replace(/\.[^/.]+$/, ""),
                src,
                type,
            };

            setClothingCategories(prev => {
                const newCategories = [...prev];
                if (isNew) {
                    const newCategory: ClothingCategory = {
                        id: Date.now(),
                        title: categoryIdentifier,
                        type,
                        items: [newItem],
                        isUserDefined: true,
                    };
                    return [...newCategories, newCategory];
                } else {
                    const categoryIndex = newCategories.findIndex(c => c.title === categoryIdentifier);
                    if (categoryIndex !== -1) {
                        newCategories[categoryIndex].items.push(newItem);
                    }
                    return newCategories;
                }
            });
        }
      };
      reader.readAsDataURL(file);
  };
  
  const handleClothingDelete = (itemId: number, categoryId: number) => {
      setClothingCategories(prev => {
          return prev.map(cat => {
              if (cat.id === categoryId) {
                  return {
                      ...cat,
                      items: cat.items.filter(item => item.id !== itemId)
                  };
              }
              return cat;
          }).filter(cat => !(cat.isUserDefined && cat.items.length === 0)); // Remove empty user categories
      });
  };

  const handleCategoryReorder = useCallback((sourceIndex: number, destinationIndex: number) => {
     setClothingCategories(prev => {
        const result = Array.from(prev);
        const [removed] = result.splice(sourceIndex, 1);
        result.splice(destinationIndex, 0, removed);
        return result;
     });
  }, []);

  const handleItemReorder = useCallback((source: { catId: number; itemIndex: number }, destination: { catId: number; itemIndex: number }) => {
    if (source.catId !== destination.catId) return; // For now, only support reordering within the same category
    
    setClothingCategories(prev => {
        const newCategories = [...prev];
        const categoryIndex = newCategories.findIndex(c => c.id === source.catId);
        if (categoryIndex === -1) return prev;

        const category = { ...newCategories[categoryIndex] };
        const newItems = Array.from(category.items);
        const [removed] = newItems.splice(source.itemIndex, 1);
        newItems.splice(destination.itemIndex, 0, removed);
        
        category.items = newItems;
        newCategories[categoryIndex] = category;
        return newCategories;
    });
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <Header onInfoClick={() => setIsInfoModalOpen(true)} />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <ModelView
              model={currentModel}
              isLoading={isLoading}
              error={error}
              onOpenModelSelector={() => setIsModelSelectorOpen(true)}
              onReset={handleReset}
              isOutfitGenerated={isOutfitGenerated}
              onGenerateVariation={handleGenerateVariation}
            />
          </div>
          <div className="lg:col-span-4">
            <div className="space-y-8">
              <ClothingSelector
                items={clothingCategories}
                onSelect={handleClothingSelect}
                isLoading={isLoading}
                selectedClothingId={selectedClothing?.id ?? null}
                onUpload={handleClothingUpload}
                onDelete={handleClothingDelete}
                onCategoryReorder={handleCategoryReorder}
                onItemReorder={handleItemReorder}
              />
              <BackgroundSelector
                  selectedBackground={selectedBackground}
                  onBackgroundChange={setSelectedBackground}
                  onBackgroundUpload={handleBackgroundUpload}
                  isLoading={isLoading}
                />
              <StylingAssistant
                tips={stylingTips}
                onGetTips={handleGetStylingTips}
                onClearTips={() => setStylingTips(null)}
                isLoading={isAssistantLoading}
                isActionable={isOutfitGenerated}
              />
            </div>
          </div>
        </div>
      </main>

      <InfoModal isOpen={isInfoModalOpen} onClose={() => setIsInfoModalOpen(false)} />
      <ModelSelectorModal
        isOpen={isModelSelectorOpen}
        onClose={() => setIsModelSelectorOpen(false)}
        onSelectModel={handleModelSelect}
        onModelUpload={handleModelUpload}
        onModelDelete={handleModelDelete}
        currentModel={currentModel}
        userModels={userModels}
      />
      {imageToEdit && (
        <ImageEditorModal
          isOpen={!!imageToEdit}
          imageSrc={imageToEdit}
          onClose={() => setImageToEdit(null)}
          onConfirm={handleEditedModelConfirm}
        />
      )}
    </div>
  );
}

export default App;
