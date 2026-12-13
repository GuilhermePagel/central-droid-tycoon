# Central Droid Tycoon

Ferramenta de fã para a ilha **Star Wars: Droid Tycoon** do Fortnite (código da ilha `7865-8305-9184`, criada por FOAD). Disponível em português (PT), inglês (EN) e espanhol (ES). Feita por Master Djinn.

- **Versão do site:** v0.9.2 Beta
- **Dados atualizados para a ilha:** v1.42.0, de 04/12/2026

Tudo roda numa página só, sem cadastro. A barra começa com **Início, Droidex, Renascimentos, Controle Flagelo** e **Mais**, e cada pessoa pode escolher as abas preferidas e a ordem delas (Início é sempre a primeira):

- **Início:** seu progresso no jogo (total de renascimentos e de Super Renascimentos), continuar de onde parou, próximo passo do caminho, Scourgedex da semana, evento de inverno, sexta do Scourge, impecáveis e inventário.
- **Busca única:** um campo no topo procura o droid em todas as abas e leva direto a ele.
- **Droidex:** marque as variantes que você já fez de cada um dos 112 droids, como no Droidex do jogo (Padrão a Estelar, as cinco cores de Kyber e Flagelo). A estrela ao lado do nome marca o droid como impecável. Também dá para ler prints do Droidex do jogo.
- **Renascimentos:** os 50 renascimentos de cada um dos 6 caminhos, com a variante pedida (inclusive a cor do Kyber), os Cristais Nova de cada nível, os chips que faltam, o plano de chips, o botão de Super Renascimento, onde o droid volta a ser pedido, as fusões que valem por ele e o que já pode ser vendido.
- **Controle Flagelo:** os 101 espaços do Scourgedex em 5 páginas: um toque marca o droid como entregue. A parte Fusões Flagelo organiza cada receita com caixas de Flagelo, Estelar e Kyber, a sugestão do plano mais barato e o aviso de pronta para fundir. Também tem os marcos, o contador de prestígios e a leitura de prints. Para quem prefere papel, a aba tem um botão para baixar a folha de entregas em PDF (5 páginas, 16 colunas, uma por prestígio).
- **Em Mais:**
  - **Inventário:** a base vaga por vaga (setores, saguão, fusões e projetos), com etiquetas curtas e venda por vaga.
  - **Fusões:** as 28 receitas, com ingredientes separados, fusões fabricadas e favoritas.
  - **Impecáveis:** os 101 droids e o bônus de renda.
  - **Eventos:** o evento de inverno, o Calendário do Advento e a sexta do Scourge.
  - **Nova Shop:** todas as melhorias da Loja de Nova, com o nível comprado, o custo de cada nível, metas e os impulsos. As compras liberam as vagas do Inventário.
  - **Almanaque:** um Guia para chegar mais rápido ao Super Renascimento, o custo e a renda de cada droid em todas as variantes, e as tabelas do jogo: variantes, chips por passo (com as fusões), Estação de Chips, Cristais Kyber, renascimentos 1 a 50, Super Renascimento, droides icônicos, Scourgedex e vagas da base.
  - **Minha Base** e **Calculadora da base:** em breve.

A aba aberta fica no endereço da página (por exemplo, `#impecaveis`), então dá para mandar o link direto.

Há dois modos de visualização, escolhidos no topo: **Site** e **App** (mais limpo, com as abas no rodapé, pensado para o celular). No celular, a página pode ser instalada pelo navegador ("Adicionar à tela inicial") e funciona sem internet depois da primeira visita.

## Como o progresso é salvo

O progresso fica no navegador de quem usa a página (`localStorage`). Nada vai para servidor nenhum.
Para levar o progresso para outro aparelho, use **Backup do progresso** no fim da página: copie o código ou baixe o arquivo e restaure no outro aparelho. A página lembra quando faz mais de 7 dias desde o último backup.

Limpar os dados do navegador apaga o progresso. Faça backup de vez em quando.

## Arquivos

- `index.html`: a página inteira.
- `scourgedex-entregas.pdf`: folha do Scourgedex para imprimir, baixada pelo botão do Controle Flagelo.
- `manifest.webmanifest`, `sw.js` e a pasta `icons/`: instalação como app e uso sem internet.

## Novidades

- **v0.9.2 Beta:**
  - **Renascimentos simplificado mais compacto:** no celular, cada droid ocupa uma linha só, e cada nível mostra ao lado dos créditos os droids prontos e os chips que faltam. No computador, o selo da variante máxima fica dentro do card.
  - **Adesivos que marcam:** toque no adesivo do próximo pedido ou no selo da variante máxima para marcar que já tem o droid naquele renascimento e nos pedidos do meio que essa variante cobre.
- **v0.9.1 Beta:**
  - **Renascimentos simplificado** (padrão; troque em "Simplificado / Completo" na barra de filtros): uma linha por nível com os créditos, a variante pedida e a raridade de cada droid, o adesivo "VND" ou o próximo nível em que ele volta e o selo da variante máxima. Toque no droid para marcar que tem e no ✓ para concluir o nível.
  - Em cada renascimento, a receita das fusões pedidas e as fusões que servem para os droids daquele nível.
  - **Meus droids neste caminho** com filtros por marco: Todos, 12 primeiros droids e até os renascimentos 12, 30 e 40.
  - **Folha do Scourgedex para imprimir:** botão no Controle Flagelo para baixar o PDF, com a sigla da função de cada droid, a receita das fusões e 16 colunas, uma por prestígio.
- **v0.9 Beta:**
  - **Abas preferidas:** em Mais › Personalizar abas, escolha quais abas ficam na barra e em que ordem. Início é sempre a primeira. No App cabem 3 preferidas; no Site, até 6. As outras ficam em Mais, com as "Em breve" no fim.
  - **No Site, a barra de abas fica presa no topo** ao rolar a página, numa versão compacta.
  - **Almanaque** com todas as seções recolhidas e uma descrição nova.
  - Nova seção **Guia**: quando fazer o Super Renascimento (a regra do ritmo, em cristais por hora), metas por fase, onde gastar os Cristais Nova, onde colocar os icônicos e o Scourge Prime e o que fazer em cada corrida.
  - Nova seção **Custo e renda por droid:** uma grade com os 114 droids; ao tocar, abre a compra, a renda por segundo, o tempo de montagem, os chips por minuto e o perk de companheiro de cada variante. Os Kyber coloridos vêm com * (valor estimado), e as 8 fusões ainda sem números na wiki da comunidade aparecem com o adesivo **a confirmar**.
  - Novas seções **Chips das fusões**, **Estação de Chips**, **Cristais Kyber** e **Super Renascimento** (cristais e bônus do nível 12 ao 50, com 41 a 50 estimados).
- **v0.8 Beta:**
  - Card **Apoie o criador** no Início, aviso no rodapé das outras abas e no painel Sobre a ilha, com o código **themasterdjinn** e um botão para copiar.
  - **Controle Flagelo mais simples:** tocar no droid marca como entregue ou falta. Os Flagelos "com você" e os prontos para entregar vêm do Inventário.
  - Nova parte **Fusões Flagelo:** cada receita com caixas para marcar Flagelo (roxo), Estelar (dourado) e Kyber (cinza), já com a sugestão do plano mais barato, o aviso de "pronta para fundir" e o lembrete de colocar o Flagelo na primeira posição da esquerda quando houver Estelar. Uma caixa "Entregue" no canto de cada fusão marca também o espaço dela no Scourgedex.
  - Depois do primeiro prestígio, os marcos aparecem como concluídos e ficam recolhidos (dá para expandir).
  - Botões **Lista** e **Grade** para escolher como ver os droids do Scourgedex, no Site e no App. A escolha fica salva.
  - Quem usava o "Tenho" vê uma lista para registrar essas entregas antes de a marcação ser descartada.
  - **Almanaque** com seis temas: variantes, chips por passo, créditos e cristais dos renascimentos 1 a 50, droides icônicos, Scourgedex e vagas da base. Os próximos temas aparecem com o adesivo **Em breve**.
  - Adesivo **Novo** nas abas e partes que mudaram desde a versão anterior, e card **Novidades** no Início, com atalhos para cada aba.
- **v0.7 Beta:**
  - Aba **Nova Shop**: as 43 melhorias da Loja de Nova com o nível e o custo de cada nível (valor estimado), metas com o total de Cristais Nova que faltam, impulsos do lobby e droides icônicos. Marcar um icônico como comprado também marca no Droidex.
  - **Inventário** ligado à Nova Shop: as vagas do saguão (9 + 12), de projeto, das estações de chips, dos tanques de fusão e a segunda vaga de mascote (MS1 e MS2) ficam bloqueadas até a compra.
  - **Flagelo** nos renascimentos vale só até Kyber Verde; acima disso, só Kyber da cor pedida ou superior. Kyber Amarelo vale para todos.
  - **Fusão em Flagelo** com Estelar: o Flagelo vai primeiro na máquina. O plano passa a contar Estelar, que custa menos chips.
  - **Renascimentos** recolhíveis por nível, com os botões Recolher tudo, Mostrar tudo e Só a atual. A busca e os filtros ficam logo antes da lista. Os droids de fusão pedidos têm um símbolo e a receita.
  - Novos icônicos no Droidex: **B2-EMO** e **B1 Mercenary** (114 droids, 922 no total do jogo).
- **v0.6 Beta:**
  - Dados da ilha v1.42.0: renascimentos até o nível 50, com pedidos de fusões, protocolos e cores de Kyber. Um pedido de Kyber vale a cor pedida ou uma superior (Verde, Azul, Roxo, Amarelo).
  - **Início** com o progresso no jogo: total de renascimentos e de Super Renascimentos, que somam sozinhos, com botão **Atualizar**. Cards novos: evento de inverno, sexta do Scourge, impecáveis e inventário.
  - Botão **Fazer Super Renascimento**: aparece com o renascimento 12 concluído e um Lendário Arco-íris no inventário. Uma janela só confirma, pergunta em que nível foi, avisa dos projetos para o amigo e limpa o inventário.
  - **Sexta do Scourge** com contagem regressiva (horário da comunidade, valor estimado).
  - Aba **Eventos** com o evento de inverno, o evento B2-EMO e o Calendário do Advento.
  - **Busca única** em todas as abas.
  - Nova Shop e Minha Base no "Mais", com o selo "Em breve".
  - O site agora busca primeiro a versão mais nova: as próximas atualizações aparecem já na primeira visita.
- **v0.5 Beta:**
  - Barra nova com **Início**, **Droidex**, **Renascimentos**, **Controle Flagelo** e **Mais**, nos dois modos. A página abre no Início, e a aba usada por último ganha uma pequena marca.
  - **Inventário** de volta, vaga por vaga, com siglas (OP01, BT01, AS01, SG01, TQ01, PJ01, CH01, OPbf, OPpc…) e etiquetas (R23, SDEX, FUZ, VND, AMG, PRX). Ele conversa com Renascimentos nos dois sentidos e preenche o Droidex. Vender marca só o droid daquela vaga. Há um botão **Limpar inventário**.
  - Impecável agora vale para o droid, como no jogo: uma estrela ao lado do nome no Droidex e a nova aba **Impecáveis**, com filtros e o bônus de renda.
  - **Plano de chips** em Renascimentos, descontando o que já foi feito.
  - **Controle Flagelo** remodelado: receitas, "Entra em", cópias Flagelo e Kyber por droid, plano dentro de cada fusão, páginas do jogo, novos filtros e aviso de livro completo.
  - Valores que não puderam ser confirmados aparecem como **valor estimado**.
- **v0.4 Beta:**
  - A aba Inventário virou **Droidex**: marca as variantes feitas e as impecáveis, com filtros por variante e por raridade. Um botão traz o que estava marcado no inventário antigo (só nesta versão).
  - **Leitura de prints** do Droidex e do Scourgedex (prints de computador, 16:9).
  - Renascimentos e Controle Flagelo preenchem o Droidex sozinhos (o contrário não acontece).
  - **Modo App** com abas no rodapé, painel de opções, escolhas com botões grandes e o modo "Um por vez" com deslizar para o lado.
  - Ciclos agora se chamam **caminhos**, e "raridade" (Comum a Icônico) e "variante" (Padrão a Flagelo) são tratadas pelos nomes certos.
  - Concluir um renascimento conclui os anteriores; desmarcar desmarca os seguintes.
  - Fusão conta quando a variante é igual ou superior à pedida.
  - "Meus droids neste caminho", projetos que o amigo guardou, painel lateral no computador, aviso com Desfazer e lembrete de backup.
  - Visual da marca Master Djinn e dados da ilha v1.41.0 (Kyber Amarelo, bancada do Huyang).
- **v0.3 Beta:**
  - Inventário e Controle Flagelo na ordem do Scourgedex e do Droidex, com o número do espaço de cada droid.
  - No Inventário, cada raridade pode ser recolhida, e "Só esta" mostra uma raridade só.
  - Em Renascimentos, a seção "Pode vender agora" pode ser recolhida.
  - Nova lista "Fusões montadas neste ciclo".
  - Nomes na grafia do jogo (B-U4D, Mono-WLKR, J09-4MN, OPTI-STRK, PIT). As marcações antigas são convertidas sozinhas.
  - Ativar um Kyber custa Cristais Kyber. "Nova Crystals" passou a ser "Cristais Nova" em português.
- **v0.2 Beta:** seletor de idioma no topo, com versões em português, inglês e espanhol. Na primeira visita, o idioma segue o do navegador.
- **v0.1 Beta:** primeira versão pública.

## Fontes dos dados

Requisitos de renascimento: Tycoon Tools, Droidex (nackz.dev e droidex.dubtrackr.win) e Dilly. Droids, raridades e receitas: DroidIndex. Scourgedex: guia do DroidIndex. Bônus de impecáveis: conferido num print do jogo. Renascimentos 41 a 50 e Cristais Nova por nível: copiados da tela do jogo. Novidades da v1.42.0 e evento de inverno: notas da versão no Discord oficial. Horário da sexta do Scourge: guia da comunidade (valor estimado). Os preços usados para ordenar os projetos do amigo e o último passo dos chips (Estelar → Kyber) são valores estimados. Os dados vêm da comunidade e podem mudar com atualizações do jogo.

## Aviso

Projeto de fã, sem ligação com a Epic Games, a Lucasfilm ou a FOAD. Star Wars e Fortnite são marcas de seus donos.
