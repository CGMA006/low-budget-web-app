import { useState } from 'react';
import ImagePicker from './components/ImagePicker';
import NutritionGrid from './components/NutritionGrid';

export default function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const analyze = () => {
    setLoading(true);

    setTimeout(() => {
      setResult({ item: "Avocado Toast", calories: 245, protein: 6, carbs: 22, fats: 15 });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="app-container">
      <header className="hero">
        <h1 className="title">Smart<span className="text-gradient">Plate</span></h1>
        <p className="subtitle">Advanced Neural Vision for Nutrition Tracking</p>
      </header>

      <div className="glass-card">
        <ImagePicker onImageSelect={setFile} />
        
        <div className="action-area">
          {file && !result && (
            <button className="btn-primary" onClick={analyze} disabled={loading}>
              {loading ? "Neural Scanning..." : "Begin Analysis"}
            </button>
          )}
        </div>

        {result && <NutritionGrid data={result} />}
      </div>
    </div>
  );
}