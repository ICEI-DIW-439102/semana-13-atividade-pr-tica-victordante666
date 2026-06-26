# GameWiki - Semana 13

## Informações do trabalho

- **Nome:** Victor Dante Fonseca Oliveira
- **Matrícula:**909385
- **Proposta de projeto escolhida:** GameWiki — catálogo de jogos
- **Breve descrição:** Projeto que consome dados de um JSON Server local e exibe cards de jogos na Home, com página de detalhes acessada via QueryString.

## Estrutura do db.json

| Coleção | Descrição |
|---|---|
| `jogos` | Coleção principal com 10 jogos, cada um com título, descrição, imagem, categoria, preço, tags e destaque |
| `categorias` | Lista das 5 categorias possíveis dos jogos |

### Exemplo de item (jogo):
```json
{
  "id": 1,
  "titulo": "The Legend of Zelda: Breath of the Wild",
  "descricaoCurta": "Aventura em mundo aberto no reino de Hyrule.",
  "descricaoCompleta": "Um dos maiores jogos de mundo aberto já criados.",
  "imagem": "https://...",
  "categoria": "Aventura",
  "preco": 299.90,
  "tags": ["mundo aberto", "nintendo", "fantasia"],
  "destaque": true,
  "desenvolvedora": "Nintendo",
  "ano": 2017
}
## Print da tela com a implementação

Home com carrossel de destaques e cards de todos os jogos carregados via Fetch API do JSON Server.
Página de detalhes exibindo imagem, informações completas e tags do jogo selecionado via QueryString.



![Home](public/assets/prints/home.jpeg)




![Detalhes](public/assets/prints/detalhes.jpeg)