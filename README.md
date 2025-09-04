# 🎬 GifFinder

Uma aplicação React moderna e intuitiva para pesquisar e descobrir GIFs animados usando a API do Tenor.

![GifFinder](https://img.shields.io/badge/React-18.0+-blue.svg)
![Status](https://img.shields.io/badge/Status-Concluído-brightgreen.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## 🚀 Funcionalidades

- **🔍 Pesquisa Inteligente**: Busca GIFs usando a API do Tenor com resultados em tempo real
- **🎲 Resultados Aleatórios**: Sistema inteligente que evita GIFs repetidos nas pesquisas
- **📱 Design Responsivo**: Interface moderna que se adapta a qualquer dispositivo
- **🎨 Layout Uniforme**: Todos os GIFs são exibidos com tamanhos consistentes
- **⚡ Performance Otimizada**: Carregamento rápido e experiência fluida
- **🔗 Links Funcionais**: Acesso direto ao portfolio e contacto do desenvolvedor

## 🛠️ Tecnologias Utilizadas

- **React** - Biblioteca JavaScript para interfaces de utilizador
- **CSS3** - Estilização moderna com gradientes e animações
- **Tenor API** - Serviço de GIFs da Google
- **JavaScript ES6+** - Funcionalidades modernas do JavaScript

## 📋 Pré-requisitos

Antes de começar, certifica-te que tens instalado:

- [Node.js](https://nodejs.org/) (versão 14 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- Uma chave API do [Tenor](https://developers.google.com/tenor/guides/quickstart)

## ⚙️ Instalação

1. **Clone o repositório**
   ```bash
   git clone https://github.com/DanieLfotSoares/giffinder.git
   cd giffinder
   ```

2. **Instala as dependências**
   ```bash
   npm install
   ```

3. **Configura a API Key**
   
   Cria um ficheiro `.env` na raiz do projeto:
   ```env
   REACT_APP_GIF_API_KEY=your_tenor_api_key_here
   ```

4. **Inicia a aplicação**
   ```bash
   npm start
   ```

5. **Abre no browser**
   
   A aplicação estará disponível em `http://localhost:3000`

## 🎯 Como Usar

1. **Pesquisar GIFs**: Digite um termo no campo de pesquisa (ex: "feliz", "rir", "dança")
2. **Ver Resultados**: Os GIFs aparecerão numa grelha organizada
3. **Pesquisar Novamente**: Para o mesmo termo, receberás GIFs diferentes a cada pesquisa
4. **Navegar**: Usa os links no cabeçalho para visitar o portfolio ou contacto

## 🏗️ Estrutura do Projeto

```
giffinder/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── App.js          # Componente principal
│   ├── App.css         # Estilos da aplicação
│   ├── index.js        # Ponto de entrada
│   └── ...
├── .env                # Variáveis de ambiente (criar)
├── package.json        # Dependências e scripts
└── README.md          # Este ficheiro
```

## 🎨 Funcionalidades Técnicas

### Sistema Anti-Repetição
- Memória de GIFs já mostrados por termo de pesquisa
- Reset automático ao mudar o termo
- Múltiplas tentativas para encontrar conteúdo único

### Aleatorização Inteligente
- Variações automáticas do termo de pesquisa
- Posições aleatórias na API do Tenor
- Mistura final dos resultados

### Design Responsivo
- Grid adaptativo para diferentes tamanhos de ecrã
- Efeitos hover e animações suaves
- Layout moderno com gradientes

## 🚀 Scripts Disponíveis

- `npm start` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a versão de produção
- `npm test` - Executa os testes
- `npm run eject` - Remove as dependências do Create React App

## 🌐 Deploy

Para fazer deploy da aplicação:

### Netlify
1. Faz build: `npm run build`
2. Faz upload da pasta `build` para o Netlify
3. Configura a variável de ambiente `REACT_APP_GIF_API_KEY`

### Vercel
1. Conecta o repositório ao Vercel
2. Configura a variável de ambiente
3. Deploy automático a cada commit

## 🤝 Contribuições

Contribuições são bem-vindas! Para contribuir:

1. Faz fork do projeto
2. Cria uma branch para a tua funcionalidade (`git checkout -b feature/nova-funcionalidade`)
3. Commit das tuas alterações (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abre um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Vê o ficheiro [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Daniel Soares**
- Portfolio: [danielfotsoares.github.io/Portfolio](https://danielfotsoares.github.io/Portfolio/)
- LinkedIn: [Daniel Soares](https://www.linkedin.com/in/daniel-soares-192b02338/)
- GitHub: [@DanieLfotSoares](https://github.com/DanieLfotSoares)

## 🙏 Agradecimentos

- [Tenor API](https://developers.google.com/tenor) pela API de GIFs
- [React](https://reactjs.org/) pela excelente biblioteca
- Comunidade open source pelo suporte e inspiração

---

⭐ Se gostaste deste projeto, dá uma estrela no GitHub!
