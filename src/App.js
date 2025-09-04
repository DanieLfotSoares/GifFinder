import './App.css';
import {useState} from 'react';
function App() {

  const API_KEY = process.env.REACT_APP_GIF_API_KEY;

  const [gifName, setGifName] = useState('');
  const [gifs,setGifs] = useState([]);
  const [gifsJaMostrados, setGifsJaMostrados] = useState(new Set()); // Guarda IDs dos GIFs já mostrados
  const [ultimaPesquisa, setUltimaPesquisa] = useState(''); // Guarda o último termo pesquisado

  const searchGifs = async() =>{
    // Se mudou o termo de pesquisa, limpa a lista de GIFs já mostrados
    if (ultimaPesquisa !== gifName) {
      setGifsJaMostrados(new Set());
      setUltimaPesquisa(gifName);
    }

    // Adiciona algumas variações ao termo de pesquisa para maior diversidade
    const variacoes = [
      gifName,
      `${gifName} funny`,
      `${gifName} reaction`,
      `${gifName} meme`,
      `${gifName} animation`,
      gifName.split(' ').reverse().join(' ') // inverte palavras se houver
    ];
    
    let todosOsGifs = [];
    let tentativas = 0;
    const maxTentativas = 5;

    // Faz várias tentativas para conseguir GIFs únicos
    while (todosOsGifs.length < 20 && tentativas < maxTentativas) {
      // Escolhe uma variação aleatória
      const termoAleatorio = variacoes[Math.floor(Math.random() * variacoes.length)];
      
      // Gera uma posição aleatória para começar a pesquisa (aumenta com as tentativas)
      const randomPos = Math.floor(Math.random() * (300 + tentativas * 100));
      
      try {
        // Busca GIFs da API
        const resposta = await fetch(`https://tenor.googleapis.com/v2/search?q=${termoAleatorio}&key=${API_KEY}&limit=50&pos=${randomPos}`);
        const dados = await resposta.json();
        
        if (dados.results && dados.results.length > 0) {
          // Filtra GIFs que ainda não foram mostrados
          const gifsNovos = dados.results.filter(gif => !gifsJaMostrados.has(gif.id));
          
          // Adiciona os GIFs novos à lista
          todosOsGifs = [...todosOsGifs, ...gifsNovos];
          
          console.log(`Tentativa ${tentativas + 1}: Pesquisando "${termoAleatorio}" - Encontrados ${gifsNovos.length} GIFs novos`);
        }
      } catch (error) {
        console.error('Erro na pesquisa:', error);
      }
      
      tentativas++;
    }

    // Remove duplicatas e seleciona 20 GIFs aleatórios
    const gifsUnicos = todosOsGifs.filter((gif, index, self) => 
      index === self.findIndex(g => g.id === gif.id)
    );
    
    const gifsFinais = gifsUnicos
      .sort(() => Math.random() - 0.5)  // Mistura
      .slice(0, 20);  // Pega apenas 20

    // Adiciona os IDs dos GIFs mostrados à lista de "já mostrados"
    const novosIds = new Set([...gifsJaMostrados, ...gifsFinais.map(gif => gif.id)]);
    setGifsJaMostrados(novosIds);
    
    setGifs(gifsFinais);
    console.log(`✅ Mostrando ${gifsFinais.length} GIFs únicos. Total já mostrados: ${novosIds.size}`);
  }

  

  return (
    <div className="App">
      <nav className='navbar'>
        <div className='nav-esquerda'>
          <h2 style={{margin: 0, fontSize: '1.5em', fontWeight: '600'}}>GifFinder</h2>
        </div>
        <div className='nav-meio'>
          
        </div>
        <div className='nav-direita'>
          <a className='nav-btn' href="https://danielfotsoares.github.io/Portfolio/" target="_blank" rel="noopener noreferrer">Portfolio</a>
          <a className='nav-btn nav-btn-primary' href="https://www.linkedin.com/in/daniel-soares-192b02338/" target="_blank" rel="noopener noreferrer">Contact</a>
        </div>
      </nav>

      <div className='conteudo'>
        <div className='search-container'>
          <input type='text' placeholder='Pesquisar GIFs...' className='search-input' value={gifName} onChange={(e)=>{setGifName(e.target.value)}}/>
          <button className='search-btn' aria-label='Pesquisar' onClick={searchGifs}>
            <svg className='search-icon' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>
        </div>

        <div className='gifs-container'>
          {/* Aqui os GIFs vão aparecer */}
          {gifs.map((gif) =>(
            <img
              key={gif.id}
              src={gif.media_formats.gif.url}
              alt={gif.content_description}
              className='gif-item'
            />
          ))}
        </div>

      </div>

      <div className='footer'>
        <div className='footer-content'>
          <div className='footer-left'>
            <span className='footer-brand'>GifFinder</span>
            <span className='footer-year'>© 2025</span>
          </div>
          <div className='footer-center'>
            <span className='footer-tech'>Built with React & Modern CSS</span>
          </div>
          <div className='footer-right'>
            <a href='https://github.com/DanieLfotSoares' target='_blank' rel='noopener noreferrer' className='footer-link'>GitHub</a>
            <a href='https://www.linkedin.com/in/daniel-soares-192b02338/' target='_blank' rel='noopener noreferrer' className='footer-link'>LinkedIn</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
