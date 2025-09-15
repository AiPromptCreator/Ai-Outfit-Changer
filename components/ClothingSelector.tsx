import React, { useState, useRef, useMemo } from 'react';
import type { ClothingCategory, ClothingItem, ClothingType } from '../types';
import { UploadIcon } from './icons/UploadIcon';
import { TrashIcon } from './icons/TrashIcon';
import { DragHandleIcon } from './icons/DragHandleIcon';
import { CheckIcon } from './icons/CheckIcon';
import { ExternalLinkIcon } from './icons/ExternalLinkIcon';
import { ShopeeIcon } from './icons/ShopeeIcon';
import { TokopediaIcon } from './icons/TokopediaIcon';
import { TikTokShopIcon } from './icons/TikTokShopIcon';

interface ClothingSelectorProps {
  items: ClothingCategory[];
  onSelect: (item: ClothingItem) => void;
  onUpload: (file: File, type: ClothingType, categoryIdentifier: string, isNew: boolean) => void;
  onDelete: (itemId: number, categoryId: number) => void;
  onCategoryReorder: (sourceIndex: number, destinationIndex: number) => void;
  onItemReorder: (source: { catId: number; itemIndex: number }, destination: { catId: number; itemIndex: number }) => void;
  isLoading: boolean;
  selectedClothingId: number | null;
}

type FilterType = 'all' | ClothingType;

const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Tops', value: 'top' },
    { label: 'Outerwear', value: 'outerwear' },
    { label: 'Bottoms', value: 'bottom' },
    { label: 'Dresses', value: 'dress' },
    { label: 'Shoes', value: 'shoes' },
    { label: 'Accessories', value: 'accessories' },
];

const CREATE_NEW_CATEGORY_VALUE = '__CREATE_NEW__';

const SourceIcon: React.FC<{ source: string }> = ({ source }) => {
    switch (source.toLowerCase()) {
        case 'shopee': return <ShopeeIcon className="w-4 h-4" />;
        case 'tokopedia': return <TokopediaIcon className="w-4 h-4" />;
        case 'tiktok shop': return <TikTokShopIcon className="w-4 h-4" />;
        default: return null;
    }
};

export const ClothingSelector: React.FC<ClothingSelectorProps> = ({ 
  items, 
  onSelect, 
  onUpload, 
  onDelete, 
  onCategoryReorder,
  onItemReorder,
  isLoading,
  selectedClothingId
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [uploadType, setUploadType] = useState<ClothingType>('top');
  const [selectedCategory, setSelectedCategory] = useState<string>(CREATE_NEW_CATEGORY_VALUE);
  const [newCategoryName, setNewCategoryName] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const draggedItemInfo = useRef<{ type: 'item' | 'category', sourceIndex: number, catId?: number, itemId?: number } | null>(null);
  const [dragOver, setDragOver] = useState<{ type: 'item' | 'category', id: number } | null>(null);


  const userCategories = useMemo(() => items.filter(c => c.isUserDefined), [items]);

  const handleUploadClick = () => {
    if (selectedCategory === CREATE_NEW_CATEGORY_VALUE && !newCategoryName.trim()) {
      alert('Please enter a name for the new category.');
      return;
    }
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const isNew = selectedCategory === CREATE_NEW_CATEGORY_VALUE;
      const categoryIdentifier = isNew ? newCategoryName.trim() : selectedCategory;
      onUpload(file, uploadType, categoryIdentifier, isNew);
      event.target.value = ''; // Allow re-uploading the same file
      setNewCategoryName('');
    }
  };
  
  const onDragStart = (e: React.DragEvent, type: 'category' | 'item', index: number, catId?: number, itemId?: number) => {
    draggedItemInfo.current = { type, sourceIndex: index, catId, itemId };
    e.dataTransfer.effectAllowed = 'move';
    setTimeout(() => {
        if(draggedItemInfo.current?.itemId) setDragOver({ type: 'item', id: draggedItemInfo.current.itemId});
        else if(draggedItemInfo.current) setDragOver({ type: 'category', id: catId!});
    }, 0);
  };
    
  const onDragOver = (e: React.DragEvent, type: 'category' | 'item', id: number) => {
      e.preventDefault();
      if (dragOver?.id !== id) {
          setDragOver({ type, id });
      }
  };

  const onDrop = (e: React.DragEvent, type: 'category' | 'item', destIndex: number, destCatId: number, destItemId?: number) => {
    e.preventDefault();
    if (!draggedItemInfo.current) return;
    
    const { type: sourceType, sourceIndex, catId: sourceCatId } = draggedItemInfo.current;
    
    if (sourceType === 'category' && type === 'category') {
        onCategoryReorder(sourceIndex, destIndex);
    } else if (sourceType === 'item' && type === 'item' && sourceCatId === destCatId) {
        onItemReorder(
            { catId: sourceCatId, itemIndex: sourceIndex },
            { catId: destCatId, itemIndex: destIndex }
        );
    }

    onDragEnd();
  };

  const onDragEnd = () => {
    draggedItemInfo.current = null;
    setDragOver(null);
  };

  const filteredCategories = items.map(category => {
      if (activeFilter === 'all') return category;
      const filteredItems = category.items.filter(item => item.type === activeFilter);
      return { ...category, items: filteredItems };
  }).filter(category => category.items.length > 0);

  return (
    <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200 h-full flex flex-col">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Select Clothing</h2>
      
      <div className="mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-2">
            <div>
              <label htmlFor="clothing-type-select" className="text-sm font-medium text-gray-600 block mb-1">Clothing Type</label>
              <select id="clothing-type-select" value={uploadType} onChange={e => setUploadType(e.target.value as ClothingType)} className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500" disabled={isLoading}>
                  <option value="top">Top</option><option value="bottom">Bottom</option><option value="outerwear">Outerwear</option><option value="dress">Dress</option><option value="shoes">Shoes</option><option value="accessories">Accessory</option>
              </select>
            </div>
             <div>
              <label htmlFor="category-select" className="text-sm font-medium text-gray-600 block mb-1">Category</label>
              <select id="category-select" value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)} className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500" disabled={isLoading}>
                  <option value={CREATE_NEW_CATEGORY_VALUE}>Create New Category...</option>
                  {userCategories.length > 0 && <option disabled>──────────</option>}
                  {userCategories.map(cat => <option key={cat.id} value={cat.title}>{cat.title}</option>)}
              </select>
            </div>
          </div>
          {selectedCategory === CREATE_NEW_CATEGORY_VALUE && (
            <div className="mb-2">
              <label htmlFor="new-category-name" className="text-sm font-medium text-gray-600 block mb-1">New Category Name</label>
              <input type="text" id="new-category-name" value={newCategoryName} onChange={e => setNewCategoryName(e.target.value)} className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500" placeholder="e.g., Summer Outfits" disabled={isLoading} />
            </div>
          )}
          <button onClick={handleUploadClick} disabled={isLoading} className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              <UploadIcon className="w-4 h-4 mr-2" /> Upload Item
          </button>
          <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/png, image/jpeg, image/webp" />
      </div>

      <div className="mb-4">
        <div className="flex space-x-2 border-b border-gray-200 pb-2 overflow-x-auto">
          {filters.map(filter => (
            <button key={filter.value} onClick={() => setActiveFilter(filter.value)} disabled={isLoading} className={`flex-shrink-0 px-3 py-1.5 text-sm font-medium rounded-md transition-colors disabled:opacity-50 ${ activeFilter === filter.value ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6 overflow-y-auto flex-grow pr-1 -mr-3">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category, catIndex) => (
            <div 
              key={category.id} 
              className={`transition-shadow duration-300 ${dragOver?.type === 'category' && dragOver?.id === category.id && 'bg-indigo-50'}`}
              onDragOver={(e) => onDragOver(e, 'category', category.id)}
              onDrop={(e) => onDrop(e, 'category', catIndex, category.id)}
            >
              <div className="flex items-center mb-3">
                <div 
                    draggable 
                    onDragStart={(e) => onDragStart(e, 'category', catIndex, category.id)} 
                    onDragEnd={onDragEnd}
                    className="cursor-move text-gray-400 hover:text-gray-600" 
                    title="Drag to reorder category"
                >
                    <DragHandleIcon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-medium text-gray-600 ml-2">{category.title}</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                {category.items.map((item, itemIndex) => {
                  const isSelected = item.id === selectedClothingId;
                  return (
                    <div key={item.id} 
                      className={`relative group transition-opacity ${dragOver?.type === 'item' && dragOver?.id === item.id && 'opacity-30'}`}
                      draggable={category.isUserDefined}
                      onDragStart={(e) => category.isUserDefined && onDragStart(e, 'item', itemIndex, category.id, item.id)}
                      onDragOver={(e) => category.isUserDefined && onDragOver(e, 'item', item.id)}
                      onDrop={(e) => category.isUserDefined && onDrop(e, 'item', itemIndex, category.id, item.id)}
                      onDragEnd={onDragEnd}
                    >
                      <div className="relative aspect-w-1 aspect-h-1">
                        <button onClick={() => onSelect(item)} disabled={isLoading} className={`w-full h-full bg-gray-100 rounded-lg overflow-hidden border-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none ${category.isUserDefined ? 'cursor-grab' : 'cursor-pointer'} ${isSelected ? 'border-indigo-600' : 'border-transparent hover:border-indigo-500'}`} aria-label={`Try on ${item.name}`} title={`${item.name} - ${item.type.charAt(0).toUpperCase() + item.type.slice(1)}`}>
                          <img src={item.src} alt={item.name} className="w-full h-full object-contain p-2 group-hover:scale-105 transform transition-transform" />
                        </button>
                        {isSelected && (
                          <div className="absolute top-2 right-2 z-10 p-1 bg-indigo-600 text-white rounded-full shadow-md pointer-events-none">
                              <CheckIcon className="w-3 h-3" />
                          </div>
                        )}
                         {item.productUrl && (
                            <a href={item.productUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="absolute top-2 left-2 z-10 p-1.5 bg-white text-gray-600 rounded-full shadow-md hover:bg-gray-100 hover:text-indigo-600 transition-colors" title={`View on ${item.source || 'store'}`}>
                                <ExternalLinkIcon className="w-4 h-4" />
                            </a>
                        )}
                        {category.isUserDefined && !isSelected && (
                          <button onClick={(e) => { e.stopPropagation(); onDelete(item.id, category.id); }} disabled={isLoading} className="absolute top-2 right-2 z-10 p-1.5 bg-red-600 text-white rounded-full shadow-md hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-red-500 disabled:opacity-50" aria-label={`Delete ${item.name}`} title={`Delete ${item.name}`}>
                            <TrashIcon className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <div className="mt-2 text-sm text-gray-600 flex items-center justify-between">
                        <span className="font-medium truncate pr-2" title={item.name}>{item.name}</span>
                        {item.source && (
                            <div className="flex-shrink-0" title={`Source: ${item.source}`}>
                                <SourceIcon source={item.source} />
                            </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-500 pt-8">
            <p>No items found for this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};
