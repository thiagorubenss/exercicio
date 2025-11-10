import CardProduto from "./components/CardProduto";

function App() {
  return (
    <div className="App">
            <div class="logo">Loja virtual</div>

      <div className="produtos">
        <CardProduto
          imagem="https://tvlar.vtexassets.com/arquivos/ids/19918492-1200-auto?v=638805217677930000&width=1200&height=auto&aspect=true"
          descricao="Máquina de Lavar Consul 13kg Branca com Modo Eco"
          preco="R$ 1.799,00"
          avista="A vista"
        />
        <CardProduto
          imagem="https://tvlar.vtexassets.com/arquivos/ids/19923751-1200-auto?v=638942580693630000&width=1200&height=auto&aspect=true"
          descricao="Forno Elétrico de Embutir Fischer Fit Line Inox 48 Litros 127V"
          preco="R$ 999,00"
          avista="A vista"
        />
        <CardProduto
          imagem="https://d3bkgvrq5dqryp.cloudfront.net/Custom/Content/Products/33/06/33060_forno-00085259_z1_638950011199872596.webp"
          descricao="Forno a Gas de Embutir Fischer Infinity 50 Litros com Grill Preto 220 volts"
          preco="R$ 1.998,57"
          avista="A vista"
        />
        <CardProduto
          imagem="https://tvlar.vtexassets.com/arquivos/ids/19910376-1200-auto?v=638368661196270000&width=1200&height=auto&aspect=true"
          descricao="Sanduicheira Grill Mystic MYSW1001 Preto 110V"
          preco="R$ 79,00"
          avista="A vista"
        />
        <CardProduto
          imagem="https://m.media-amazon.com/images/I/61Fc-rfJvjL._AC_SY300_SX300_QL70_ML2_.jpg"
          descricao="Midea Air Fryer Fritadeira 6L, 9 Menus Predefinidos, Tela de Toque LED, Desligamento Automático, Função IOT, 90% Menos Gordura, cesta Antiaderente e Prato Mais Crocante 220V/60Hz"
          preco="R$389,72"
          avista="A vista"
        />
        <CardProduto
          imagem="https://m.media-amazon.com/images/I/71KFAoTV+hL._AC_SY879_.jpg"
          descricao="Liquidificador Mondial, Turbo Power 550W, 110V, Preto, 1,6L - L-99 FB"
          preco="R$389,72"
          avista="A vista"
        />

        <CardProduto
        imagem="https://tvlar.vtexassets.com/arquivos/ids/19924635-1200-auto?v=638951029961370000&width=1200&height=auto&aspect=true"
          descricao="Freezer Horizontal Esmaltec ECH250 1 Porta 230L 127V Branco"
          preco="R$ 2.499,00"
          avista="A vista"
        />
      </div>
    </div>
  );
}

export default App;