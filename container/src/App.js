// container/src/App.js
import React, { lazy, Suspense } from "react";

// Dynamically import the Header component from the 'header' micro frontend
const RemoteHeader = lazy(() => import("header/Header"));

function App() {
  return (
    <div className="App">
      {/* Suspense is needed to show a fallback while the remote component is loading */}
      <Suspense fallback={<div>Loading Header...</div>}>
        <RemoteHeader />
      </Suspense>
      <main>
        <h1>Welcome to the Container App</h1>
        <p>This is the main content area of the shell application.</p>
        <p>The header above is being loaded live from a separate React app!</p>
      </main>
    </div>
  );
}

export default App;
