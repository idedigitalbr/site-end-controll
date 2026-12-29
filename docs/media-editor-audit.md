# Auditoria de paridade de imagens — CMS EndControl

Data: 28/12/2026. Base da auditoria: `4b363dc816d13b71513799a39a8e52ecb0b442cb`.
Escopo: Home, Sobre Nós, Política de Privacidade e as 12 páginas de soluções
(15 rotas do inventário CMS), componentes dinâmicos, biblioteca e fundo global do
menu. O site legado e a stack `sistema-endcontrol` não foram alterados.

## Causas

1. O bootstrap do editor visual definia `canEditMedia` apenas para admin. O mesmo
   sinal era reutilizado para imagens, navegação, ordem de seções e identificação
   do papel na interface. Liberá-lo sem separar essas responsabilidades produziria
   uma concessão administrativa indevida.
2. O endpoint de mídia recusava upload de imagem de editor fora de dois escopos
   especiais; PATCH (descrição) e DELETE exigiam superadmin.
3. A publicação visual examinava patches de foto, fundo, cards e enquadramento
   para devolver 403 ao editor comum, mesmo com uma sessão CMS válida.
4. O fundo global do menu era configurado exclusivamente pela área de identidade
   visual administrativa. O editor também dependia de hover para localizar
   fotografias e entrar no modo de edição.
5. Duas fotos decorativas visíveis eram ignoradas por estarem em elementos
   `aria-hidden`; a chave da solução de certificação de matéria-prima não
   correspondia à rota real. Havia capas de vídeo e fotografias de coleções
   especiais sem acesso pelo seletor de imagens.
6. Não existia operação uniforme de remoção de uma foto sem destruir o slot;
   alguns componentes exigem o elemento para preservar a estrutura.

## Correção e política

| Operação | Admin | Editor ativo | Anônimo/inativo |
|---|---|---|---|
| Selecionar, substituir, enviar e remover imagem em slot suportado | Sim | Sim | Não |
| Biblioteca de imagens: ler, upload, descrição e exclusão de arquivo não utilizado | Sim | Sim | Não |
| Enquadramento de fotos normais, cards e soluções | Sim | Sim | Não |
| Logos, direção, capas de vídeo e coleções gerenciadas | Sim | Sim | Não |
| Fundo global do menu (desktop e celular) | Sim | Sim | Não |
| Salvar e publicar conteúdo conforme política atual | Sim | Sim | Não |
| Gerenciar usuários, identidade visual, navegação e ordem de seções | Sim | Não | Não |
| Gerenciar arquivos de vídeo na biblioteca | Sim | Não | Não |

Os escopos de upload de vídeo já existentes permanecem intactos. As validações
de sessão, origem, MIME, tamanho, URLs conhecidas, rate limit, auditoria de
publicação e histórico foram preservadas. As imagens originais e os arquivos
referenciados (inclusive em revisões antigas ou fundos globais) não podem ser
apagados fisicamente por nenhum dos dois papéis. Remover uma imagem do conteúdo
não equivale a excluir o arquivo da biblioteca.

O espaço de uma imagem removida é preservado por um SVG transparente fixo do
projeto (não é permitido enviar SVG arbitrário). Assim o slot continua disponível
para adicionar uma nova foto ou restaurar a original. O editor ganha a lista
pesquisável **Imagens da página**, sem depender do hover. O enquadramento também
pode ser definido por controles horizontal e vertical para os tipos suportados.
A proporção/tamanho do layout continua sob controle do template responsivo;
não foi introduzido um redimensionador arbitrário de elementos/arquivos.

## Arquivos modificados

- `src/app/api/admin/media/route.ts`: autorização de mídia por capacidade e
  tipo de arquivo.
- `src/app/api/admin/inline-editor/publish/route.ts`: remover bloqueio de fotos
  e preservar restrição de ordenação.
- `src/lib/cms/public-renderer.ts`: bootstrap de mídia; navegação somente admin.
- `src/lib/cms/page-content.ts`, `inline-editor-types.ts`, `background-content.ts`:
  campos, validação, remoção e renderização.
- `src/components/public/inline-editor/`: context, shell, top bar, section toolbar,
  navigation editor, DOM overlays, DOM, CSS, media modal e novo image picker.
- `src/components/admin/`: background form, page editor form, user create form.
- `src/app/(admin)/admin/`: media/page, users/page e settings/background-actions.
- `src/js/solucoes.js`: imagem removida nos cartões da Home.
- `assets/cms/empty-image.svg`: espaço transparente para remoção reversível.
- `tests/cms/media-removal.test.ts`: regressões, incluindo 15 rotas e capa de
  vídeo institucional.
- `scripts/qa/media-editor-parity.mjs`: testes integrados reais, com guardas
  explícitas para executar exclusivamente em um banco local descartável `*_qa`.

## Evidências

- TypeScript: `npx tsc --noEmit` aprovado.
- Testes CMS: `node --import tsx --test tests/cms/*.test.ts src/lib/cms/*.test.ts`:
  **106/106 aprovados**, incluindo remoção/reinserção, preservação de slot,
  URLs inseguras, posição, hidratação de rascunho e fundo global.
- Integração real (Next.js + MySQL 8.4.13 local): contas admin/editor criadas e
  autenticadas pelo sistema; upload PNG com metadados reais (120×80), entrega
  HTTP, edição de descrição, exclusão de arquivo órfão (404 após apagar),
  impedimento de exclusão de imagem referenciada (409). Rotas administrativas,
  criação de admin, edição de navegação e ordem de seções negadas ao editor.
- Execução integrada final: **15/15 rotas** publicadas com os dois
  papéis e novamente com remoções do editor (45 publicações). Confirmados
  identificador da versão publicada e conteúdo persistido no MySQL, além do
  HTML público numa nova requisição.
- Teste visual real no Chromium local: upload, aplicar, publicar, recarregar,
  remover e publicar novamente foram confirmados com as contas admin e editor.
  O seletor apresentou a mesma contagem de slots nas 15 rotas para ambos
  os perfis em viewport móvel. O teste
  usa a rota real do editor e autenticação real; a instalação do Chromium
  original do ambiente estava incompleta. Foi utilizado Chromium headless e
  espelhado apenas o JS Lucide 0.321.0 (mesma dependência CDN original); o
  download de vídeos foi desativado por se tratar de QA de imagens.

- Teste focado adicional no Chromium, aprovado para os dois papéis: trocar,
  remover e restaurar o fundo de menu; conferir CSS desktop e responsivo e o
  valor no MySQL. Selecionar da biblioteca, ajustar enquadramento a 35%/65%,
  recarregar rascunho ainda não publicado, confirmar imagem e posição no DOM,
  publicar e consultar a página pública novamente.

Os testes de integração e visuais foram executados até o final, ambos com
código de saída 0. O fluxo visual completo foi exercitado em Sobre Nós; as
outras rotas tiveram acesso ao seletor verificado no navegador e os campos
mapeados foram testados integralmente na API. Não se afirma ter clicado
manualmente em cada campo de todas as páginas, nem testado em aparelhos
físicos ou em produção.

## Limitações e liberação

A validação é feita em ambiente local com dados descartáveis, não em produção.
A remoção conserva o slot para permitir nova imagem. A exclusão de originais
e de mídias vinculadas continua protegida. A identidade visual administrativa
não foi concedida ao editor. Não se alterou o design público, salvo quando um
usuário autorizado editar uma imagem.

Antes do deploy oficial: revisar o PR, revalidar o navegador, o fundo global e os fluxos de conteúdo com as contas reais do ambiente de
homologação, fazer backup de banco e uploads e seguir `deploy/README.md`.
