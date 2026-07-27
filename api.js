import React, { useState } from 'react';
import Home from './components/Home.jsx';
import Editor from './components/Editor.jsx';

export default function App() {
  const [openBookId, setOpenBookId] = useState(null);

  if (openBookId) {
    return <Editor bookId={openBookId} onBack={() => setOpenBookId(null)} />;
  }
  return <Home onOpen={setOpenBookId} />;
}
