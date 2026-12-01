# Roadmap: Central Droid Tycoon

Versão atual: **v0.5 Beta**, com dados da ilha v1.41.0.

## v0.5 Beta: concluída em 01/12/2026

### Navegação
- [x] Barra com **Início**, **Droidex**, **Renascimentos**, **Controle Flagelo** e um botão **⋯ Mais**.
  - Em **⋯ Mais**: **Inventário**, **Fusões**, **Impecáveis**, **Almanaque** (com o selo "Em breve"), **Calculadora da base** (com o selo "Em breve") e as abas futuras.
- [x] Vale para os dois modos: no Site, a barra fica no topo; no App, fixa no rodapé.
- [x] A aba escolhida fica no endereço da página (por exemplo, `#impecaveis`), para dar para mandar o link direto.

### Início
- [x] A página sempre abre no Início. A aba usada por último ganha uma pequena marca na barra.
- [x] Um card por área, cada um mostrando o próximo passo e levando para a aba certa.

### Impecáveis
- [x] Aba própria com os 101 droids que não são icônicos (inclui protocolos e fusões): nome, raridade, função e a estrela de impecável, que se marca com um toque.
- [x] Mesma marcação do Droidex: o impecável é do droid, não da variante.
- [x] Contador "x de 101" e "Bônus de renda: x0,50" (cerca de 0,01x por droid).
- [x] Filtros: Faltam / Feitos, raridade, função e Fusão.

### Inventário de volta
- [x] Aba própria (com atalho no Droidex). Um inventário só, com droid, variante e local (Setor Operário, Setor Batalha, Setor Astromecânico, Projeto, Fusões, Saguão).
- [x] Controle por vaga, com siglas (OP01, BT01, AS01, SG01, TQ, OPbf, OPpc…). Vender tira só o droid daquela vaga.
- [x] Tanque de fusão com 6 vagas (3 de resultado, 3 de ingrediente). Aviso de que 2 tanques dependem da Nova Shop.
- [x] Etiquetas curtas em cada droid (R23, SDEX, FUZ).
- [x] Conversa com Renascimentos nos dois sentidos e preenche o Droidex.
- [x] Botão **Limpar inventário**, com confirmação.

### Renascimentos
- [x] "Você tem" lido do inventário e plano de chips que desconta os droids já concluídos.

### Controle Flagelo
- [x] Receitas, "Entra em: …" nos ingredientes, cópias Flagelo por droid (com quantas usar como Kyber), botões Falta · Tenho · Entregue, plano dentro do cartão, filtros novos, agrupamento por página, botão Entregar e aviso de livro completo.

### Fontes
- [x] Conferir em outras fontes da comunidade (ou no jogo) todos os números usados pela página e atualizar as citações.

## v0.6 Beta: próxima versão

### Super Renascimento
- [ ] Botão **Fazer Super Renascimento** na aba Renascimentos, que aparece a partir do nível 12 e com pelo menos um droid Lendário na variante Arco-íris.
  - Pede confirmação, fecha o caminho atual e abre o próximo (do 6 volta para o 1).
  - Mostra a lista de projetos para o amigo antes de confirmar.
  - Pergunta se o inventário deve ser limpo e o zera junto.
- [ ] Botão para informar o nível atual. Depois, a página soma 1 a cada Super Renascimento feito pelo botão, sem concluir nem desmarcar renascimentos.

### Sexta do Scourge
- [ ] Contagem regressiva até a próxima sexta, que muda para "Acontecendo agora" durante a sexta.
  - Aparece no Controle Flagelo e no Início.
  - Confirmar o horário em que a sexta começa e termina no jogo, e conferir de novo a cada versão da Central.

### Tutorial
- [ ] Três passos na primeira visita: escolha o caminho, marque o que tem, veja o que vender. Dá para pular e rever depois.

### Busca única
- [ ] Um campo que procura droids e fusões em todas as abas e mostra onde cada um aparece: renascimentos do caminho, receitas, Scourgedex, Impecáveis, inventário.

### "Onde está" com botões
- [ ] Trocar a lista de opções por dois botões: **Montado** (abre o mapa) e **Projeto**.

## Mais tarde

### Nova Shop
- [ ] Aba para marcar as melhorias compradas na Nova Shop.
- [ ] As melhorias liberam as vagas que dependem delas no inventário (por exemplo, os 2 tanques de fusão extras). Até lá, todas as vagas aparecem disponíveis, com um aviso.

### Almanaque (conteúdo)
- [ ] Aba de referência com:
  - custo e renda por droid e raridade;
  - custo de troca de droids;
  - buffs e características;
  - chance de impecável;
  - escala de renda do Flagelo;
  - custo dos chips e produção da estação;
  - Cristais Nova por nível;
  - upgrades da picareta.
- [ ] Os dados ficam num bloco separado no código, para servir de base para a calculadora.
- [ ] Antes de usar, conferir cada número em mais de uma fonte da comunidade ou no jogo, e citar as fontes usadas.

### Calculadora da base
- [ ] Mapa da base desenhado do zero em SVG, sem usar imagens do jogo, com as áreas Astromech, Battle, Worker, Saguão (21 vagas), bancadas e tanque de fusão.
- [ ] Clicar numa vaga para colocar um droid, com a renda por segundo de cada área e o total.
- [ ] Reaproveitar o mesmo mapa no "Onde está": tocar em "Montado" abre o mapa e marca a vaga do droid.
- [ ] Vagas por área (informadas em 30/11/2026, confirmar no jogo):
  - Operário: 11, mais 1 estação de chips e 2 de protocolo.
  - Astromecânico: 9, mais 2 de protocolo.
  - Batalha: 5 no térreo, mais 2 de protocolo, e 6 no 2º andar.
  - Saguão: 21, em 3 seções (5, 11 e 5).
- [ ] Faltam: as vagas da fusão e das bancadas, a imagem de cada área (prompt em `prompt-mapa-base.md`) e a tabela de renda.
