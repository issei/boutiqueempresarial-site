# Metaprompt: novo texto da página /analise (foco em "tudo passa por você")

2026-12-02 · v1 · `issei/boutiqueempresarial-site` · página `/analise` (`src/analise.html`) · sem arquivos anexos (o texto completo está na seção 5)

Use este arquivo como instrução para planejar e implementar. Leia antes o CLAUDE.md e as specs do repositório: se conflitarem com este pedido, aponte o conflito e pergunte a Issei. Push, PR e deploy só com decisão de Issei.

**URGENTE: a Talita quer no ar hoje (02/12).**

## 1. Contexto

A `/analise` (<https://boutiqueempresarial.com.br/analise>) é a página de entrada da Análise de Operação e Equipe, com formulário próprio (`pagina-analise-operacao.md`, última rodada em `analise-alteracoes-24-11.md`, PR #62). Hoje o texto fala em "faturamento", "retrabalho" e "pagar duas vezes". A Talita reescreveu trechos para focar em outra dor: **o empresário por onde tudo passa** (aprova, confere e decide tudo, e o time depende dele).

Conferência feita em 02/12 contra `origin/main` (`31b458c`) e a página no ar: **os 37 trechos "Hoje" da seção 5 batem literalmente** com o que está publicado. Não há divergência de base.

## 2. Para quem é

O mesmo público de hoje da `/analise`: empresário com 3 ou mais pessoas na equipe, vindo do tráfego que o Issei direciona (anúncio, bio).

## 3. Objetivo e resultado esperado

Trocar só os trechos da seção 5, de "Hoje" para "Novo", mantendo estrutura, layout e todo o resto do texto. A página passa a falar de controle e de dependência do empresário, em vez de faturamento e retrabalho.

## 4. O que muda

| Hoje | Como deve ficar | Por quê |
| :-- | :-- | :-- |
| Título fala do plano para aumentar o faturamento em 30 dias | Título fala da dor: time cresceu, custo subiu, lucro não acompanhou | Decisão da Talita |
| Um parágrafo de apoio no topo | Dois blocos: subtítulo + apoio | Decisão da Talita |
| Sinais, ciclo, "A análise", "Dois caminhos", "Para quem é", FAQ e "Por que agora" falam de retrabalho e faturamento | Falam do que só anda se passar pelo empresário | Decisão da Talita |
| Pergunta aberta do formulário: "maior desafio com o seu time" | "O que hoje só anda se passar por você?" | Decisão da Talita |
| Prévia do link (imagem `og-analise.jpg` e description/OG/Twitter) com o título e a promessa antigos | Imagem com o título novo; description = subtítulo novo | Decidido pela Talita em 02/12 (sugestão do Claude, aceita) |

## 5. Texto e comportamento finais

Texto final da Talita, literal. Não reescrever. Trechos entre `<em>` ficam em itálico laranja, no padrão atual. Onde está escrito "Novo (ajustado)", a mudança foi decidida com a Talita em 02/12.

### 5.1 Topo

- **Título.** Hoje: "O plano para aumentar o faturamento da sua empresa nos próximos 30 dias, <em>com a equipe que você já tem.</em>" → Novo: "Seu time cresceu, os custos subiram e <em>o lucro não acompanhou.</em>"
- **Texto de apoio** (hoje um parágrafo; vira subtítulo + apoio). Hoje: "Se a sua operação cresceu, os custos subiram e o lucro não acompanhou na mesma proporção, você está pagando caro por horas da equipe que não viram faturamento: retrabalho, falhas na execução e um time totalmente dependente de você para resolver problemas básicos."
  - Novo, subtítulo: "Em 45 minutos, descubra onde a sua empresa está perdendo dinheiro com um time que depende de você para tudo."
  - Novo, apoio: "A equipe que você já tem poderia produzir mais. Hoje, boa parte do dia dela vai para esperar uma decisão sua ou refazer o que não saiu certo. Na análise, eu mostro onde esse tempo se perde e por onde começar."

### 5.2 Card "Análise de Operação e Equipe"

- **Título do card.** Hoje: "Em 45 minutos, mapeamos os pontos da sua operação e da sua equipe que hoje reduzem o seu faturamento, e o que resolver primeiro." → Novo: "Em 45 minutos, eu olho com você como o trabalho anda na sua empresa e onde ele trava: o que só sai se passar por você, o que cada pessoa faz de um jeito e o que o time não decide sem te chamar."
- **Texto.** Hoje: "Você sai com um plano de ação de 30 dias e as prioridades exatas da sua próxima semana." → Novo: "Você sai com um plano de ação de 30 dias e as prioridades da sua próxima semana."

### 5.3 Checklist "Veja se isto acontece na sua empresa"

- **Item 1.** Hoje: "A entrega chega e você precisa conferir antes de mandar para o cliente." → Novo: "A entrega fica pronta, mas só vai para o cliente depois que você confere."
- **Item 2.** Hoje: "A entrega volta, e o time refaz um trabalho que já estava pago." → Novo: "O time te chama no WhatsApp para decidir o que poderia resolver sozinho."
- **Item 3.** Hoje: "Você encontra o mesmo erro que já tinha corrigido no mês passado." → Novo: "Você explica a mesma coisa pela décima vez, para a mesma pessoa."
- **Item 7.** Hoje: "Quando você passa um dia fora, a equipe não consegue decidir e o trabalho para." → Novo: "Quando você passa um dia fora, o trabalho para esperando você voltar."
- **Texto do contador (0 de 8).** Hoje: "Toque nas frases ao lado. Cada uma é um sinal de que parte do que você paga ao time não está virando faturamento." → Novo: "Toque nas frases ao lado. Cada frase marcada é um lugar onde você paga o time e ainda faz parte do trabalho junto."
- Itens 4, 5, 6 e 8 não mudam. O comportamento do contador não muda.

### 5.4 O ponto cego

- **Texto.** Hoje: "Cada pessoa nova aumenta a folha no primeiro dia. Sem um padrão claro de execução, ela também aumenta o tempo que você passa treinando, conferindo e corrigindo." → Novo: "Cada pessoa nova aumenta a folha no primeiro dia. Só que o jeito certo de fazer o trabalho continua na sua cabeça. Então ela aprende perguntando para você, e cada entrega dela também passa pela sua mão."
- **Ciclo, passos 2 a 4.** Hoje: "2. Cada um faz do seu jeito / 3. O erro volta como retrabalho / 4. A correção sobe para você" → Novo: "2. Aprende perguntando para você / 3. Cada um faz do seu jeito / 4. A entrega volta para você conferir". Passo 1 ("Entra alguém novo") não muda.
- **Caixa abaixo do botão.** Hoje: "Quando a empresa tem um método claro de execução, a equipe para de depender de você para resolver o básico e as horas pagas passam a virar faturamento. É isso que mapeamos na sua Análise de Operação e Equipe." → Novo: "Quando o jeito certo está escrito e o time sabe o que pode decidir sozinho, cada pessoa contratada passa a produzir, e você deixa de ser o ponto por onde tudo passa. É isso que eu mapeio com você na Análise de Operação e Equipe."

### 5.5 A análise (o que você leva)

- **Item 01, título.** Hoje: "Quanto do trabalho pago vira retrabalho" → Novo: "O que hoje só anda se passar por você"
- **Item 01, texto.** Hoje: "Onde a sua empresa paga duas vezes pela mesma entrega: uma para o time fazer e outra para refazer." → Novo: "As aprovações, conferências e decisões que seguram a entrega e ocupam a sua semana."
- **Item 02, texto.** Hoje: "Se a próxima contratação vai aumentar o faturamento ou só a folha, e o que resolver antes de contratar." → Novo: "Se a próxima contratação vai aumentar o que a empresa entrega ou só a folha, e o que precisa estar definido antes de alguém entrar."
- **Item 03, texto.** Hoje: "Por que o time não segue o processo nem usa a ferramenta pela qual você pagou, e o que muda para ele passar a seguir." → Novo: "Onde o processo ficou só no papel ou na ferramenta, por que o time volta para o WhatsApp e o que muda para ele passar a seguir."
- **Item 04, texto.** Hoje: "O plano de 30 dias com os pontos que mais reduzem o seu faturamento, e o que fazer primeiro na próxima semana." → Novo: "Os pontos que mais pesam na sua operação, em ordem, e o que fazer primeiro na próxima semana."
- Títulos dos itens 02 a 04 e o card escuro "O plano de 30 dias é seu" **não mudam** (o card escuro tem uma sugestão pendente, seção 9).

### 5.6 Dois caminhos

- **Card "Se nada mudar", item 2.** Hoje: "Parte do que você paga ao time continua indo para refazer entregas." → Novo: "Você continua sendo quem aprova, responde e decide quase tudo."
- **Card "Se nada mudar", item 3.** Hoje: "Para atender mais clientes, você precisa contratar mais." → Novo: "Para atender mais clientes, você contrata mais, e o lucro fica no mesmo lugar."
- **Card "Com a operação organizada", título.** Hoje: "O que muda quando o time entrega certo da primeira vez" → Novo: "O que muda quando você tem controle <em>sem estar em tudo</em>"
- **Card "Com a operação organizada", itens (4, nesta ordem).** Hoje: "Menos retrabalho, e as horas do time vão para atender mais clientes." / "Quem entra aprende o padrão e passa a produzir mais rápido." / "Sobra tempo para vender e para pensar no crescimento da empresa." / "A equipe resolve o dia a dia, e você consegue passar uns dias fora." → Novo:
  1. "Você acompanha o time pelos números da operação e para de conferir entrega por entrega."
  2. "Quem entra aprende pelo processo escrito e produz mais rápido."
  3. "Você passa uns dias fora sem levar a empresa no celular."
  4. "As horas que você paga ao time viram mais clientes atendidos, e sobra tempo para pensar o crescimento."

### 5.7 Quem vai conversar com você

- **Segundo parágrafo, última frase.** Hoje: "Trabalho com o empresário e com o time, na forma como o trabalho é montado, registrado e acompanhado." → **Novo (ajustado):** "Eu escuto o empresário e escuto o time, separadamente. Onde as duas versões não batem, é ali que a operação trava."
  - O texto original da Talita dizia "o dono". A regra da página proíbe "dono" (`home-analise-operacao.md` e o teste "sem dono" em `tests/analise.spec.js`). A Talita decidiu em 02/12 trocar por "empresário".

### 5.8 Para quem é esta análise

- **Não é para você.** Hoje: "Se você ainda não tem equipe, ou se acha que o time funciona bem sem uma estrutura organizada por trás." → Novo: "Se você ainda não tem equipe, ou se procura ajuda para vender mais. O trabalho aqui é na operação e no time."
- **É para você.** Hoje: "Se você tem 3 ou mais pessoas na equipe e quer faturar mais sem contratar no mesmo ritmo." → Novo: "Se você tem 3 ou mais pessoas na equipe, sente que tudo passa pela sua mão e quer crescer sem contratar no mesmo ritmo."

### 5.9 Formulário (`#aplicar`)

- **Pergunta aberta (rótulo de `#f-desafio`).** Hoje: "Qual é o seu maior desafio com o seu time hoje?" → Novo: "O que hoje só anda se passar por você?"
- **Placeholder.** Hoje: "Ex.: muito retrabalho, tudo passa por mim, quem entra demora para aprender." → Novo: "Ex.: aprovar entrega, responder cliente, fazer orçamento."
- Campos, número de perguntas, ordem, validação, payload e envio **não mudam** por este pedido. Ver seção 7 sobre o efeito no CRM e sobre a mensagem de erro.

### 5.10 Perguntas frequentes

- **Abertura.** Hoje: "Na Análise de Operação e Equipe, em 45 minutos, mapeamos os pontos da sua operação e da sua equipe que hoje reduzem o seu faturamento. Você sai com um plano de ação de 30 dias." → Novo: "Na Análise de Operação e Equipe, em 45 minutos, eu olho com você onde a operação e o time travam a sua empresa hoje. Você sai com um plano de ação de 30 dias."
- **"O meu time não segue processo nenhum. Por onde começa?"** Hoje: "Pela entrega que mais gera retrabalho ou que mais passa pela sua mão. É ela que entra no plano de 30 dias como primeiro ponto." → Novo: "Pela entrega que mais passa pela sua mão. É ela que entra no plano de 30 dias como primeiro ponto."
- **"Vou receber uma proposta no final?"** Hoje: "Se fizer sentido para o seu caso, sim. Eu apresento como posso te acompanhar para colocar o plano em prática. A decisão é sua, e o plano fica com você de qualquer forma." → Novo: "Se fizer sentido para o seu caso, sim. O plano de 30 dias é a primeira etapa, e eu apresento como posso te acompanhar nas seguintes. A decisão é sua, e o plano fica com você de qualquer forma."
- As outras perguntas não mudam. Continuam 7.

### 5.11 Por que agora

- **Texto.** Hoje: "Antes da próxima contratação, vale saber se você está pagando duas vezes pelo mesmo trabalho." → Novo: "Antes da próxima contratação, vale saber o que hoje só anda se passar por você."
- **Título final.** Hoje: "Em 45 minutos, veja o que reduz o seu faturamento hoje e o que resolver primeiro." → Novo: "Em 45 minutos, veja onde a sua empresa perde dinheiro hoje e o que resolver primeiro."

### 5.12 Prévia do link (decidido em 02/12)

- **Imagem `public/og-analise.jpg`:** trocar o título antigo pelo novo, "Seu time cresceu, os custos subiram e <em>o lucro não acompanhou.</em>" (gerada por `node scripts/gen-og.mjs analise`). A imagem da home (`og-image.jpg`) não muda.
- **`description`, `og:description` e `twitter:description`:** Hoje: "Em 45 minutos, mapeamos o que reduz o faturamento da sua empresa e você sai com um plano de ação de 30 dias para faturar mais com a equipe que já tem." → Novo: "Em 45 minutos, descubra onde a sua empresa está perdendo dinheiro com um time que depende de você para tudo." (106 caracteres; o teste aceita de 50 a 160).
- `title`, `og:title` e `twitter:title` não mudam.

### Estados

- **Celular (390 px):** o título novo é mais curto que o atual; o subtítulo vira um bloco a mais no topo. Sem rolagem lateral.
- **Erro e vazio:** só a mensagem de erro da pergunta aberta é afetada (seção 7).

## 6. Regras e o que não pode mudar

- Estrutura, layout, cores, fontes e o resto do texto da `/analise` continuam iguais.
- A home (`src/index.html`) não muda.
- A página segue sem "dono", sem preço, sem "Diagnóstico Gratuito", sem "grátis"/"gratuita" e sem verbo de garantia ("garante", "elimina", "assegura") fora da frase legal já publicada (`tests/analise.spec.js`, `HARNESS_AEO.md` §B6). Os textos novos foram conferidos contra essas regras e passam, com o ajuste "dono" → "empresário" da seção 5.7.
- Campos, payload, `formulario: "analise"`, Apps Script, planilha e CRM não mudam por este pedido.
- Sem nome de cliente e sem depoimento na página (seção 9).

## 7. Partes técnicas a conferir

- **Arquivos que parecem afetados:** `src/analise.html`, `tests/analise.spec.js` (fixa H1, SUB, DESC, ciclo, cartões, itens, contador, FAQ e placeholder, linhas 8–226), `public/og-analise.jpg` e `scripts/gen-og.mjs` (o título da imagem está fixo no script), e uma spec nova em `docs/specs/design/` com este texto vigente (regra 3 do `CLAUDE.md`). A `/analise` é `noindex` e não tem JSON-LD, `.md` nem entrada de texto em `llms*.txt` (D2/D3 de `pagina-analise-operacao.md`), então não há o que atualizar ali.
- **Subtítulo + apoio:** hoje é um parágrafo só no topo. Vira dois elementos. Conferir a hierarquia visual com o `design-system/` e o `STYLE_GUIDE.md` (sem cor ou fonte nova).
- **Pergunta aberta e o CRM (lista vermelha do projeto, por isso veio para você):** a resposta vai para `maior_problema_gestao: "Outro"` com o texto em `maior_problema_gestao_outro` (comentário em `src/analise.html` ~linha 984). Mudando a pergunta, as respostas novas passam a responder outra coisa ("o que só anda se passar por você") no mesmo campo do CRM, ao lado das respostas antigas ("maior desafio com o time"). Vale conferir se isso afeta como o CRM mostra ou classifica o lead (por exemplo, `domain.RequerAnalise`, que recebe o desafio; e o e-mail de aviso, que mostra o "maior desafio").
- **Mensagem de erro da pergunta aberta:** hoje é "Conte o seu maior desafio com o time." (`src/analise.html` ~linha 956). Ela não está no pedido da Talita e fica desalinhada com a pergunta nova. Ver seção 9.
- **"faturamento" continua** em dois trechos não citados: a faixa "Operação ✦ Equipe ✦ Faturamento" e o título do ponto cego, "Por que contratar mais gente não aumenta o faturamento na mesma proporção". A Talita pediu para manter o resto como está, então não mudam.
- **Caminhos possíveis para a imagem da prévia:** (a) regerar com o script, mudando só o título (mais rápido); (b) ajustar também o tamanho da fonte, já que o título novo é mais curto. Sem decidir aqui.

## 8. Pronto quando

- [ ] Todos os trechos "Novo" da seção 5 aparecem literais em `/analise`, e nenhum trecho "Hoje" substituído aparece mais.
- [ ] Seção 7 do topo, "Quem vai conversar com você", diz "empresário" e a página continua sem "dono".
- [ ] Ao colar o link da `/analise` no WhatsApp, a prévia mostra o título novo e a descrição nova.
- [ ] Formulário envia o mesmo payload de hoje (teste interceptado, sem envio real).
- [ ] 390 px sem rolagem lateral; axe sem serious/critical.
- [ ] `git diff origin/main -- src/index.html` vazio.
- [ ] `npm run gate` verde.

## 9. Dúvidas em aberto

Nada desta lista está decidido. Não aplicar sem confirmação.

1. **Mensagem de erro da pergunta aberta** (hoje "Conte o seu maior desafio com o time."): trocar para combinar com a pergunta nova? Texto `[A DEFINIR]`. **Quem responde:** Talita (texto) e Issei (se muda).
2. **Card escuro "O plano de 30 dias é seu", texto** (sugestão pendente da Talita). Hoje: "Se fizer sentido para o seu caso, no final eu apresento como posso te acompanhar. A decisão de seguir é sua." Sugestão: "Ele é a primeira etapa do trabalho que eu faço com empresas. Se fizer sentido para o seu caso, no final eu mostro como posso te acompanhar nas próximas etapas. A decisão de seguir é sua." **Quem responde:** Talita.
3. **Duas perguntas novas no formulário** (sugestão pendente): "Você é sócio(a) ou decide sobre a empresa?" (Sou sócio(a) / Decido junto com os sócios / Não decido) e "Qual é o segmento da sua empresa?". Se entrarem, o texto de quantidade de perguntas muda no topo e na aplicação. Atenção: hoje a página diz **6** perguntas (o e-mail foi incluído em 21/11), não 5 como a nota da Talita supõe; com as duas novas seriam 8, não 7. Isso mexe em campo, payload, Apps Script e CRM. **Quem responde:** Talita (se quer) e Issei (como).
4. **Pergunta nova no FAQ** (sugestão pendente): "Isso é consultoria de vendas?" Resposta: "Não. Eu não mexo no seu comercial. Eu olho como o trabalho é feito, conferido e decidido dentro da empresa, porque é ali que o dinheiro que entra se perde." **Quem responde:** Talita.
5. **Prova em "Quem vai conversar com você"** (sugestão pendente): um caso de cliente e um depoimento de cliente. **Só entra com autorização confirmada da cliente.** O nome e o texto ficam com a Talita, fora deste arquivo. **Quem responde:** Talita (autorização) e Issei.

## 10. Urgência e prazo

**Urgente.** A Talita quer a página atualizada **hoje, 02/12/2026**.
