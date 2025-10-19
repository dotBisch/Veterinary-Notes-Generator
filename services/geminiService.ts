
import { GoogleGenAI } from "@google/genai";
import type { DiseaseProfile } from '../types';

const buildPrompt = (diseaseProfile: DiseaseProfile, count: number): string => {
  const { label, distribution } = diseaseProfile;

  return `
    Generate ${count} structured veterinary or telemedicine-style clinical notes for ${label}, written in a mix of English, Tagalog, and Taglish (≈70% English, 20% Tagalog, 10% Taglish).
    Each entry should describe symptoms only — do not mention the disease name in the 'text' column.
    Notes should sound natural, professional, and distinct from one another.

    **Output Format**

    Output as a valid CSV string with the following headers, and no other text or explanation before or after the CSV data:
    text,label,body_part,name,breed,age,gender,conditions,diet,medications

    **Column Details**

    - text: 2–4 sentences written as a concise clinical note (no owner report). Mention clinical details such as pruritus, erythema, scaling, alopecia, odor, excoriation, dryness, etc. Ensure sentence structures are varied.
    - label: Use exactly "${label}" for all entries.
    - body_part: Exactly one affected body part per record, chosen with the following biased distribution:
      - High frequency (~50%) -> ${distribution.high.join(', ')}
      - Medium frequency (~30%) -> ${distribution.medium.join(', ')}
      - Low frequency (~20%) -> ${distribution.low.join(', ')}
    - name: A random, common dog name (e.g., Luna, Max, Coco, Buddy, Nala, Bruno, Tobi, etc.).
    - breed: Short-coated breeds only (e.g., Pug, Beagle, Bulldog, Dalmatian, Jack Russell, Labrador, etc.).
    - age: Realistic age string (e.g., "2 years", "8 months", "5 years").
    - gender: "Male" or "Female".
    - conditions: "N/A" or a mild secondary issue (e.g., "seasonal sensitivity", "mild obesity").
    - diet: A common dog diet (e.g., "Prescription allergy diet", "Grain-free kibble", "Chicken-based diet", "Raw mix diet").
    - medications: A relevant medication or treatment (e.g., "Antihistamines", "Topical cream", "Medicated shampoo", "Corticosteroid spray", "None").

    **Language Style Rules**

    - English (70%): Formal and clinical, resembling professional veterinary documentation.
    - Tagalog (20%): Natural Filipino clinical tone (e.g., "May pamumula sa tiyan at bahagyang pagkakamot, walang nakitang pulgas").
    - Taglish (10%): Conversational but still clinical shorthand (e.g., "may redness sa belly area, nangangati lalo pag mainit").

    Ensure every note sounds like a genuine clinical entry. Fields containing commas must be enclosed in double quotes.
    Start the output directly with the header row.
  `;
};

export const generateClinicalNotes = async (diseaseProfile: DiseaseProfile, count: number): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = buildPrompt(diseaseProfile, count);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    // Clean up the response to ensure it's just the CSV data
    const csvData = response.text.trim().replace(/^```csv\n/, '').replace(/```$/, '');
    return csvData;
  } catch (error) {
    console.error("Error generating clinical notes:", error);
    throw new Error("Failed to generate notes from Gemini API.");
  }
};
