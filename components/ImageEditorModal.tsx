import React, { useState, useRef, useEffect } from 'react';
import ReactCrop, { type Crop, centerCrop, makeAspectCrop } from 'react-image-crop';
import { RotateCcwIcon } from './icons/RotateCcwIcon';
import { RotateCwIcon } from './icons/RotateCwIcon';

interface ImageEditorModalProps {
  isOpen: boolean;
  imageSrc: string;
  onClose: () => void;
  onConfirm: (editedSrc: string) => void;
}

const ASPECT_RATIO = 3 / 4;
const MIN_DIMENSION = 150;

async function getEditedCanvas(
  image: HTMLImageElement,
  crop: Crop,
  rotation: number
): Promise<HTMLCanvasElement | null> {
    if (!crop.width || !crop.height) {
        return null;
    }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return null;
  }

  const scaleX = image.naturalWidth / image.width;
  const scaleY = image.naturalHeight / image.height;
  
  const rotated = rotation % 180 !== 0;
  const originalWidth = image.naturalWidth;
  const originalHeight = image.naturalHeight;

  canvas.width = rotated ? originalHeight : originalWidth;
  canvas.height = rotated ? originalWidth : originalHeight;
  
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate((rotation * Math.PI) / 180);
  ctx.drawImage(
    image,
    -originalWidth / 2,
    -originalHeight / 2
  );
  
  const cropCanvas = document.createElement('canvas');
  const cropCtx = cropCanvas.getContext('2d');
  if (!cropCtx) return null;

  const cropX = crop.x * scaleX;
  const cropY = crop.y * scaleY;
  const cropWidth = crop.width * scaleX;
  const cropHeight = crop.height * scaleY;

  cropCanvas.width = cropWidth;
  cropCanvas.height = cropHeight;

  cropCtx.drawImage(
    canvas,
    cropX,
    cropY,
    cropWidth,
    cropHeight,
    0,
    0,
    cropWidth,
    cropHeight
  );

  return cropCanvas;
}

export const ImageEditorModal: React.FC<ImageEditorModalProps> = ({ isOpen, imageSrc, onClose, onConfirm }) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [crop, setCrop] = useState<Crop>();
  const [rotation, setRotation] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShow(true);
    } else {
      setShow(false);
    }
  }, [isOpen]);

  if (!isOpen && !show) return null;

  const onImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { width, height } = e.currentTarget;
    const crop = centerCrop(
      makeAspectCrop(
        {
          unit: '%',
          width: 90,
        },
        ASPECT_RATIO,
        width,
        height
      ),
      width,
      height
    );
    setCrop(crop);
  };

  const handleConfirm = async () => {
    if (imgRef.current && crop) {
      const editedCanvas = await getEditedCanvas(imgRef.current, crop, rotation);
      if (editedCanvas) {
        const dataUrl = editedCanvas.toDataURL('image/png');
        onConfirm(dataUrl);
      }
    }
  };

  const rotate = (degrees: number) => {
    setRotation(prev => (prev + degrees + 360) % 360);
  }

  return (
    <div 
      className={`fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 transition-opacity duration-300 backdrop-blur-sm ${show ? 'opacity-100' : 'opacity-0'}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-modal-title"
    >
      <div 
        className={`bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 relative flex flex-col transition-all duration-300 ${show ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
      >
        <h2 id="editor-modal-title" className="text-xl font-bold text-gray-800 mb-4">Edit Image</h2>
        
        <div className="flex justify-center items-center bg-gray-100 rounded-md p-4 mb-4">
             <ReactCrop
                crop={crop}
                onChange={(_, percentCrop) => setCrop(percentCrop)}
                aspect={ASPECT_RATIO}
                minWidth={MIN_DIMENSION}
              >
                <img
                  ref={imgRef}
                  src={imageSrc}
                  onLoad={onImageLoad}
                  alt="Image to edit"
                  className="max-h-[50vh] object-contain"
                  style={{ transform: `rotate(${rotation}deg)` }}
                />
            </ReactCrop>
        </div>
        
        <div className="flex items-center justify-center space-x-4 mb-6">
            <span className="text-sm font-medium text-gray-600">Rotate:</span>
            <button 
                onClick={() => rotate(-90)} 
                className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                title="Rotate counter-clockwise"
            >
                <RotateCcwIcon className="w-5 h-5 text-gray-700"/>
            </button>
            <button 
                onClick={() => rotate(90)} 
                className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                title="Rotate clockwise"
            >
                <RotateCwIcon className="w-5 h-5 text-gray-700"/>
            </button>
        </div>

        <div className="flex justify-end space-x-3">
          <button 
            onClick={onClose} 
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleConfirm}
            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors"
          >
            Apply Changes
          </button>
        </div>
      </div>
    </div>
  );
};