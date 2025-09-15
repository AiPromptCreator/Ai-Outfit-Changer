import React, { useState, useEffect } from 'react';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

export const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShow(true);
    } else {
      setShow(false);
    }
  }, [isOpen]);

  if (!isOpen && !show) return null;

  return (
    <div 
      className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4 transition-opacity duration-300 backdrop-blur-sm ${show ? 'opacity-100' : 'opacity-0'}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
    >
      <div 
        className={`bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 relative flex flex-col transition-all duration-300 ${show ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
      >
        <div className="flex-shrink-0">
            <button 
              onClick={onClose} 
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close modal"
            >
              <XIcon />
            </button>
            <h2 id="info-modal-title" className="text-2xl font-bold text-gray-800 mb-4">About Virtual Try-On</h2>
        </div>
        
        <div className="space-y-4 text-gray-600 overflow-y-auto max-h-[70vh] pr-4 -mr-2">
            <h3 className="text-lg font-semibold text-gray-700">What is Virtual Try-On?</h3>
            <p>
                Virtual Try-On (VTO) is an image generation technology that allows users to "try on" specific clothing items virtually. Imagine shopping online from your home and coming across a stylish outfit—you don’t even need to get up from your sofa! By simply uploading a photo, Virtual Try-on enables you to see how the clothes would look on you, making online shopping enjoyable and convenient.
            </p>
            <p>
                This virtual try-on is powered by Gemini, integrating technologies that preserve clothing SKUs, adjust human poses, and restore backgrounds. It enables users to generate try-on effects for any clothing, body shape, and pose. Even with complex backgrounds, high-quality try-on results can be achieved.
            </p>

            <h3 className="text-lg font-semibold text-gray-700 pt-2">Additional Usage Tips</h3>
            <p>
                When using the Virtual Try-On, the quality of the clothing and model images significantly affects the final try-on result. Therefore, to ensure the best try-on effect, it’s essential to maintain high image quality (clarity and aesthetic appeal) and select appropriate model images based on the type of clothing being tried on.
            </p>
            <ul className="list-disc list-inside space-y-2 pl-2">
                <li>
                    <strong>Tops Try-on (Clarity):</strong> When uploading an image of a top, using a half-body photo can enhance the clarity of the try-on result and improve the retention of logo details.
                </li>
                 <li>
                    <strong>Tops Try-on (Matching Type):</strong> To ensure the best try-on effect, the type of clothing being tried on should closely match what the model is wearing. For example, if trying on a short-sleeve top, the model should also wear a short-sleeve item.
                </li>
                <li>
                    <strong>Tops Try-on (Matching Fit):</strong> The fit of the clothing being tried on should closely match the fit of what the model is originally wearing. For example, if trying on a fitted item like a tank top, the model should ideally not be wearing loose clothing.
                </li>
                <li>
                    <strong>Dresses:</strong> When trying on long clothing, it’s best to have the model maintain a standing posture to avoid poses that involve folding or overlapping of the body.
                </li>
                <li>
                    <strong>Bottoms Try-On:</strong> When trying on bottoms, opt for models displaying their full body or at least their lower half. Models should not wear long top garments, boots, or dresses, as these may prevent bottoms from being put on.
                </li>
            </ul>

            <h3 className="text-lg font-semibold text-gray-700 pt-2">A Note on Accuracy</h3>
            <p>
                Discrepancies may occur in the Try-on clothing details, especially when the clothing occupies a small portion of the image or contains fine text. This can result in inaccuracies with small text and logo details, a common challenge in virtual try-on technology. We will continue to optimize this aspect and welcome user feedback.
            </p>
            <p className="pt-2">
                That’s the end of this guide! We hope this helps support your creative projects!
            </p>
            <p>
                Additionally, this app is now fully open-source. Feel free to check it out on GitHub or Hugging Face, and join the conversation with us!
            </p>
        </div>
      </div>
    </div>
  );
};