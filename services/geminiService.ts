import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function getStylingTips(prompt: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error('Error calling Gemini API for styling tips:', error);
    throw new Error('Failed to get styling tips. Please try again.');
  }
}

export async function generateVariation(
  modelImageB64: { data: string; mimeType: string },
  prompt: string
): Promise<{ imageB64: string | null; text: string | null }> {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: {
                parts: [
                    {
                        inlineData: {
                            data: modelImageB64.data,
                            mimeType: modelImageB64.mimeType,
                        },
                    },
                    { text: prompt },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });

        let imageB64: string | null = null;
        let text: string | null = null;

        if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    imageB64 = part.inlineData.data;
                } else if (part.text) {
                    text = part.text;
                }
            }
        }

        if (!imageB64) {
            console.warn("API response did not contain an image part for variation.");
            if (!text) text = "No variation was generated. The model might have refused the request.";
        }

        return { imageB64, text };
    } catch (error) {
        console.error('Error calling Gemini API for variation:', error);
        throw new Error('Failed to generate variation. Please check the console for details.');
    }
}

export async function changeOutfit(
  modelImageB64: { data: string; mimeType: string },
  clothingImageB64: { data: string; mimeType: string },
  prompt: string,
  backgroundImageB64?: { data: string; mimeType: string }
): Promise<{ imageB64: string | null; text: string | null }> {
  try {
    const parts: ({ inlineData: { data: string; mimeType: string; } } | { text: string })[] = [
      {
        inlineData: {
          data: modelImageB64.data,
          mimeType: modelImageB64.mimeType,
        },
      },
      {
        inlineData: {
          data: clothingImageB64.data,
          mimeType: clothingImageB64.mimeType,
        },
      },
    ];

    if (backgroundImageB64) {
      parts.push({
        inlineData: {
          data: backgroundImageB64.data,
          mimeType: backgroundImageB64.mimeType,
        },
      });
    }
    
    parts.push({ text: prompt });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: parts,
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    let imageB64: string | null = null;
    let text: string | null = null;
    
    if(response.candidates && response.candidates[0].content && response.candidates[0].content.parts){
       for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                imageB64 = part.inlineData.data;
            } else if (part.text) {
                text = part.text;
            }
        }
    }

    if (!imageB64) {
        console.warn("API response did not contain an image part.");
        if(!text) text = "No image was generated. The model might have refused the request.";
    }

    return { imageB64, text };
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error('Failed to generate new outfit. Please check the console for details.');
  }
}