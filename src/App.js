import React, { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';

function App() {
  const [selectedMealId, setSelectedMealId] = useState(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#fff' }}>
      {selectedMealId ? (
        <DetailScreen
          mealId={selectedMealId}
          onBack={() => setSelectedMealId(null)}
        />
      ) : (
        <HomeScreen onSelectMeal={(id) => setSelectedMealId(id)} />
      )}
    </div>
  );
}

export default App;
