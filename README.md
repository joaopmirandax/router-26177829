# Loja de games — João

João Pedro Miranda · RA 26177829

SPA em React e React Router para cadastrar e consultar jogos. A aplicação começa com três exemplos. O registro “Jogo de teste” traz o RA no campo complementar.

## Meus parâmetros

Dígitos do RA: 2, 6, 1, 7, 7, 8, 2, 9.

| Parâmetro | Cálculo | Resultado |
| --- | --- | --- |
| A | Últimos dois dígitos = 29. 29 = 20 × 1 + 9. | **9** · Loja de games, slug `jogos` |
| B | Antepenúltimo dígito = 2. | **2** · Título deve ser único, ignorando maiúsculas e minúsculas |
| C | 2 + 6 + 1 + 7 + 7 + 8 + 2 + 9 = 42. 42 = 6 × 7 + 0. | **0** · Lista com um jogo por linha |
| D | Quarto dígito a partir do fim = 7. 7 = 4 × 1 + 3. | **3** · Nome à esquerda no topo, links à direita e contador ao lado de Jogos |
| Cor | Últimos três dígitos = 829. 829 = 360 × 2 + 109. | **109** · `hsl(109, 60%, 35%)` |

Campos do cadastro: título, preço (R$), plataforma (PC, Console ou Mobile) e classificação etária. Todos são obrigatórios.

## Como rodar

Use Node.js 22.12+ ou 24.

```bash
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite. Para gerar os arquivos de produção, execute `npm run build`.

| Caminho | Página |
| --- | --- |
| `/` | Home com o nome do sistema, autor e total de jogos |
| `/jogos/novo` | Cadastro |
| `/jogos` | Lista de jogos |
| `*` | Página não encontrada com o caminho acessado e link para a Home |

## Fluxo do cadastro

O formulário guarda os valores dos quatro campos em estado local. Quando o usuário salva, a página valida os campos e compara o título com os registros recebidos do App. Se tudo estiver válido, chama `adicionarRegistro`, recebida via props. O App cria um novo array com spread, e o React Router abre a visualização. A lista e o contador recebem os dados atualizados do App.

## Opcionais feitos

Nenhum.

## Roteiro para as evidências

1. Abra a Home e mostre os três registros iniciais no contador.
2. No cadastro, tente salvar `miNEcraft` com os outros campos preenchidos. A tela deve apresentar o erro de título repetido.
3. Cadastre dois jogos com títulos novos. A lista e o contador devem mostrar cinco registros.
4. Digite `/rota-inexistente` na barra de endereço e use o link da página para voltar à Home.
5. No vídeo de até três minutos, mostre o estado do App pelo React DevTools ou use temporariamente `console.log(registro)` em `adicionarRegistro`. Faça uma pequena alteração visível ao vivo, como ajustar o texto do botão Salvar.
