# Foco ADS - Organizador de Estudos

Site simples para organizar as tarefas da faculdade. A pessoa adiciona as atividades por materia, marca o que ja foi feito e acompanha o progresso em uma barra de porcentagem.

**Autor:** Luiz Felipe Costa, estudante de Analise e Desenvolvimento de Sistemas (ADS).
**Auxilio de IA:** o projeto foi feito com o auxilio de inteligencia artificial (Claude, da Anthropic), que ajudou a gerar o codigo e esta documentacao.

## Funcionalidades

- Adicionar tarefas com nome e materia
- Marcar tarefas como concluidas
- Excluir tarefas
- Barra de progresso com a porcentagem de tarefas concluidas
- Filtros: Todas, Pendentes e Concluidas
- Tema claro e escuro (botao no topo da pagina)
- Tarefas salvas no navegador (localStorage), entao continuam la ao recarregar a pagina
- Layout responsivo (funciona em celular e computador)

## Tecnologias utilizadas

- HTML5
- CSS3 (variaveis CSS, flexbox e media queries)
- JavaScript puro (sem frameworks e sem bibliotecas)

## Estrutura do projeto

```
minha-pag/
├── index.html     # estrutura da pagina
├── style.css      # estilos, tema claro/escuro e responsividade
├── script.js      # logica das tarefas, filtros, progresso e tema
├── README.md      # documentacao do projeto
└── prototipos/    # prints do projeto
```

## Como cada arquivo funciona

**index.html**
Contem o formulario para adicionar tarefas, a barra de progresso, os botoes de filtro e a lista de tarefas, que comeca vazia e e preenchida pelo JavaScript.

**style.css**
Usa variaveis de cor definidas em `:root`. Quando o `body` recebe a classe `escuro`, os valores das variaveis mudam e o tema da pagina inteira muda junto. Tambem tem uma media query para telas pequenas.

**script.js**
- Guarda as tarefas em um array (lista).
- Cada vez que algo muda (adicionar, marcar ou excluir), salva no `localStorage` e redesenha a lista com a funcao `renderizar()`.
- Calcula o progresso dividindo as tarefas concluidas pelo total.
- Os filtros mostram so as tarefas pendentes ou so as concluidas.
- O texto digitado pelo usuario e inserido com `textContent`, por seguranca.

## Como rodar o projeto

1. Baixe ou clone o repositorio.
2. Deixe os arquivos `index.html`, `style.css` e `script.js` na mesma pasta.
3. Abra o `index.html` no navegador.

Nao precisa instalar nada.

## Como publicar no GitHub Pages

1. Suba os arquivos para um repositorio no GitHub.
2. Va em **Settings > Pages**.
3. Em **Branch**, escolha `main` e a pasta `/ (root)`, depois clique em **Save**.
4. Depois de alguns minutos o site fica disponivel no link que o GitHub mostrar.

## Prototipos

Tela inicial:

![Tela inicial](prototipos/01-tela-inicial.png)

Com tarefas e progresso:

![Com tarefas](prototipos/02-com-tarefas.png)

Tema escuro:

![Tema escuro](prototipos/03-tema-escuro.png)

Versao mobile:

![Mobile](prototipos/04-mobile.png)

## Creditos

Feito por **Luiz Felipe Costa**, estudante de ADS, com auxilio de IA.
