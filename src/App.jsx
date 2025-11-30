import React from 'react';
import HandTracker from './components/HandTracker';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <HandTracker />
    </ErrorBoundary>
  );
}

export default App;
