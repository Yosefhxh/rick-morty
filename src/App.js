import React, { useEffect, useState } from 'react';

function App() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
      .then(response => response.json())
      .then(data => setCharacters(data.results.slice(0, 5)));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Rick and Morty Characters</h1>
      <ul>
        {characters.map(char => (
          <li key={char.id}>{char.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;