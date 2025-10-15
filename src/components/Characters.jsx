// src/components/Characters.jsx

import React from 'react';

// Este es el componente de paginación simple (Anterior/Siguiente)
const Pagination = ({ info, onNext, onPrevious }) => (
    <nav className="pagination-nav">
        <ul className="pagination">
            <li className="page-item">
                <button className="page-link" onClick={onPrevious} disabled={!info?.prev}>
                    Anterior
                </button>
            </li>
            <li className="page-item">
                <button className="page-link" onClick={onNext} disabled={!info?.next}>
                    Siguiente
                </button>
            </li>
        </ul>
    </nav>
);

// ✅ NUEVO: Componente para la paginación con números
const NumberedPagination = ({ info, onPageChange }) => {
    if (!info?.pages || info.pages <= 1) return null; // No mostrar si no hay o solo hay 1 página

    // Lógica para saber cuál es la página actual
    let currentPage = 1;
    if (info.prev) {
        const urlParams = new URLSearchParams(info.prev.split('?')[1]);
        currentPage = Number(urlParams.get('page')) + 1;
    } else if (info.next) {
        const urlParams = new URLSearchParams(info.next.split('?')[1]);
        currentPage = Number(urlParams.get('page')) - 1;
    }

    const pageNumbers = Array.from({ length: info.pages }, (_, i) => i + 1);

    return (
        <nav className="pagination-nav numbered">
            <ul className="pagination">
                {pageNumbers.map(number => (
                    <li key={number} className={`page-item-number ${number === currentPage ? 'active' : ''}`}>
                        <button onClick={() => onPageChange(number)}>
                            {number}
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
};


// ✅ MODIFICADO: Recibimos la nueva prop 'onPageChange'
const Characters = ({
    characters, setCharacters, setInfo, info, onNext, onPrevious,
    search, handleInputChange, handleSearch, onPageChange
}) => {

    const resetCharacters = () => {
        setCharacters(null);
        setInfo(null);
    };

    return (
        <div className='characters'>
            <h1>Personajes</h1>
            <span className='back-home' onClick={resetCharacters}>Volver al inicio</span>

            <div className="controls-container">
                {/* La paginación de arriba se queda como estaba */}
                <Pagination info={info} onNext={onNext} onPrevious={onPrevious} />
                <div className="search-bar">
                    <input type="text" placeholder="Nombre..." className="search-input" value={search} onChange={handleInputChange} />
                    <button className="search-button" onClick={handleSearch}>Buscar</button>
                </div>
            </div>

            <div className='container-characters'>
                {characters.map((character) => (
                    <div className='character-container' key={character.id}>
                        {/* ...código de la tarjeta del personaje... */}
                        <div><img src={character.image} alt={character.name} /></div>
                        <div>
                            <h3>{character.name}</h3>
                            <h6>
                                {character.status === 'Alive' ? <span className='alive'></span> : <span className='dead'></span>}
                                {character.status} - {character.species}
                            </h6>
                            <p><span className='text-grey'>Episodios: </span><span>{character.episode.length}</span></p>
                            <p><span className='text-grey'>Ubicación: </span><span>{character.location.name}</span></p>
                        </div>
                    </div>
                ))}
            </div>

            {/* ✅ MODIFICADO: La paginación de abajo ahora usa los números */}
            <NumberedPagination info={info} onPageChange={onPageChange} />
            <span className='back-home' onClick={resetCharacters}>Volver al inicio</span>
        </div>
    );
};

export default Characters;