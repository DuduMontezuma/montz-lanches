# Montz - Lanches

<div align="center">
  <a href="https://dudumontezuma.github.io/montz-lanches/" target="_blank">
    <img src="https://img.shields.io/badge/Acessar%20Site-d63230?style=for-the-badge&logo=github" alt="Acessar o site">
  </a>
</div>
<br>

![Preview do Projeto](https://github.com/DuduMontezuma/montz-lanches/blob/main/img/mockup.png?raw=true)

## Demonstração (Deploy)

Você pode testar a aplicação interagindo com os filtros diretamente no seu navegador através do link abaixo:

👉 **[Acesse o Montz Lanches aqui](https://dudumontezuma.github.io/montz-lanches/)**

## Sobre o projeto

O **Montz Lanches** é uma aplicação interativa de cardápio. O objetivo principal deste projeto foi aprofundar os conhecimentos na manipulação de arrays no JavaScript, aplicando na prática os métodos mais utilizados no mercado: `forEach`, `map`, `reduce` e `filter`. 

## Funcionalidades e Aprendizados

*   **Renderização Dinâmica:** Exibe os lanches iterando sobre a base de dados e manipulando a árvore DOM com `forEach` ao clicar em "Mostrar todos os Lanches".
*   **Aplicação de Desconto:** Gera um novo array mapeado, aplicando 10% de desconto no preço de todos os lanches ao acionar o botão "Adicionar Desconto".
*   **Soma do Pedido:** Calcula e exibe o valor total de todos os itens do cardápio somados utilizando o método `reduce`.
*   **Filtro de Categoria:** O botão "Mostrar somente os veganos" separa e exibe apenas as opções que contêm a propriedade `vegan: true`.
*   **Formatação de Moeda:** Utilização da API nativa `.toLocaleString()` na função `formatCurrency` para converter os valores numéricos para o padrão visual do Real brasileiro (BRL).
*   **Design Responsivo:** A interface se adapta perfeitamente a dispositivos móveis, ajustando a estrutura do Grid para uma única coluna e redimensionando os botões em telas de até 400px.

## Tecnologias Utilizadas

*   **HTML5:** Estruturação semântica e textos de botões focados na experiência do usuário.
*   **CSS3:** Uso de CSS Grid, variáveis nativas (`:root`), e Media Queries para adaptação mobile.
*   **JavaScript (Vanilla):** Lógica funcional separada em base de dados e scripts de execução.
