# PLEASE GIVE ME A RED PEN... (赤いペンをください)

Jogo de terror psicológico em formato de homepage japonesa de 2003. Jogável do começo ao fim.

## Testar e publicar
Abra `index.html` no navegador. Para publicar, envie **todos os arquivos** para a raiz do repositório e ative
Settings → Pages → Deploy from a branch → `main` / `(root)`.

## Arquivos
| Arquivo | Conteúdo |
|---|---|
| `index.html` | moldura do site |
| `style.css` | o CSS original, **sem nenhuma alteração** |
| `extra.css` | elementos novos e as fases visuais |
| `core.js` | salvamento, idiomas, senhas, nome provisório da entidade |
| `pages.js` | textos e páginas (`L('pt','en','ja')`) |
| `script.js` | navegação, puzzles, finais, familiaridade |
| `art.js` | arte pixel desenhada por código |
| `audio.js` | três músicas chiptune originais |
| `docs/BIBLIA.md` | história e **solução completa (spoilers)**. Não envie ao repositório público se quiser guardar segredo |

## Como trocar coisas
- **Senhas e nome da entidade:** `CFG`, em `core.js`. Se mudar uma senha, mude também as pistas e dicas em `pages.js`.
- **Seus GIFs:** substitua `Art.canvas(...)` por `<img src="gifs/nome.gif" alt="...">`.
- **Recomeçar:** "sobre / ajuda" no rodapé → Apagar meu progresso.
