const GEMINI_API_KEY = 'AIzaSyCR3zLTxjpI_zYVBoDDF-km2e54kQyLsco';

export const analyzeProjectPhoto = async (base64Image: string) => {
  const prompt = "Act as a general contractor. Analyze this photo. Return a JSON object with: 'projectType', 'measurements', 'condition', and an array of 'lineItems' (item, qty, cost).";

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [{ text: prompt }, { inline_data: { mime_type: "image/jpeg", data: base64Image } }]
      }]
    })
  });

  const data = await response.json();
  const text = data.candidates[0].content.parts[0].text;
  return JSON.parse(text.replace(/```json|```/g, ''));
};
