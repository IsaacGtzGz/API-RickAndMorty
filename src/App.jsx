// src/App.jsx

import React, { useState } from 'react';
import imagenRickMorty from "./img/rick-morty.png";
import './App.css';
import Characters from './components/Characters';

const App = () => {
  const [characters, setCharacters] = useState(null);
  const [info, setInfo] = useState(null);
  const [search, setSearch] = useState("");

  const initialUrl = 'https://rickandmortyapi.com/api/character';

  const reqAPI = async (url) => {
    try {
      const api = await fetch(url);
      if (!api.ok) throw new Error('Personaje no encontrado');
      const data = await api.json();
      setCharacters(data.results);
      setInfo(data.info);
    } catch (error) {
      console.error("Error en la petición: ", error.message);
      setCharacters(null);
      setInfo(null);
      alert(error.message);
    }
  };

  const onNext = () => {
    if (info?.next) reqAPI(info.next);
  };

  const onPrevious = () => {
    if (info?.prev) reqAPI(info.prev);
  };

  const handleInputChange = (e) => {
    setSearch(e.target.value);
  };

  const handleSearch = () => {
    // Cuando buscas, te lleva a la primera página de resultados de esa búsqueda
    const searchUrl = `https://rickandmortyapi.com/api/character/?name=${search}`;
    reqAPI(searchUrl);
  };

  // ✅ NUEVO: Función para cambiar a una página específica por número
  const onPageChange = (pageNumber) => {
    // Mantiene la búsqueda actual si la hay, si no, busca en todos los personajes
    const pageUrl = `https://rickandmortyapi.com/api/character/?page=${pageNumber}&name=${search}`;
    reqAPI(pageUrl);
  }

  return (
    <div className="App">
      <header>
        <h1 className="title">Rick and Morty</h1>

        {characters ? (
          <Characters
            characters={characters}
            setCharacters={setCharacters}
            setInfo={setInfo}
            info={info}
            onNext={onNext}
            onPrevious={onPrevious}
            search={search}
            handleInputChange={handleInputChange}
            handleSearch={handleSearch}
            // ✅ Pasamos la nueva función como prop
            onPageChange={onPageChange}
          />
        ) : (
          <>
            <img src={imagenRickMorty} alt="Rick & Morty" className="img-home" />
            <br />
            <button onClick={() => reqAPI(initialUrl)} className="btn-search">
              Buscar Personajes
            </button>
          </>
        )}
      </header>
    </div>
  );
};

export default App;