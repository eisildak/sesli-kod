import React from 'react';
import Editor from './components/Editor';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Sesli Kod</h1>
        <p aria-live="polite">Görme engelliler için sesli kod editörü</p>
      </header>
      <main>
        <Editor />
      </main>
      <footer>
        <p>Komutlar: "Başla", "Durdur", "Kodu Oku", "Satırı Sil", "Hepsini Sil"</p>
      </footer>
    </div>
  );
}

export default App;
