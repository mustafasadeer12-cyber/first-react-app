import './PokemonCards.css';

export default function PokemonCards() {
  const pokeNum = Math.floor(Math.random() * 151) + 1;
  const url = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokeNum}.png`;

  return (
    <div className="PokemonCards">
      <h1>Pokemon Card #{pokeNum}</h1>
      <img src={url} alt={`Pokemon ${pokeNum}`} />
    </div>
  );
}