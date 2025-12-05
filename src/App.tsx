import React from 'react';
import AsociadosList from './components/AsociadosList';
import './App.css' 

function App() {
  return (
    <div className="App">
      <header>
        <h1>COAVANCOL</h1>
      </header>
      
      <main>
        <AsociadosList />
      </main>
    </div>
  );
}

export default App;