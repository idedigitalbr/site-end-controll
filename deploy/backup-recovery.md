# Backup e recuperação EndControl

## Objetivo e ativação

O workflow separado `.github/workflows/backup-endcontrol.yml` prepara um backup diário às 03h30 de Belém. Não é executado em PRs. Está desabilitado por padrão e exige a variável de repositório `ENDCONTROL_BACKUP_ENABLED=true` configurada por mantenedor depois de revisar este procedimento. Não há contratação, serviço externo nem download de dados para o GitHub.

Reutiliza os secrets de SSH e fingerprint já aprovados da stack `endcontrol`; nunca copiar seus valores para logs/configuração versionada. O host e os volumes `endcontrol_cms_db`, `endcontrol_cms_media` são verificados antes de qualquer gravação. Não altera `sistema-endcontrol` ou qualquer outro projeto. A autorização dos secrets deve permanecer limitada a workflows confiáveis de produção.

## Cópia e garantias

Salva somente em `/var/backups/endcontrol/periodic-<UTC>-<run>-<attempt>`, com permissões 0700 no diretório e 0600 nos arquivos. Usa dump MySQL transacional, tar dos uploads e tar do Compose/configuração privada. Os arquivos de configuração contêm segredos: acesso somente ao responsável autorizado de infraestrutura, não compartilhar arquivos nem publicar artifacts no GitHub.

Valida integridade dos comprimidos, hashes SHA256, e compara fingerprints do CMS e inventário de mídia antes/depois. A comparação detecta mudanças usuais, não é snapshot atômico entre MySQL e arquivos e não detecta toda sequência intermediária de mudanças; restauração em isolamento é imprescindível. Não bloqueia edições do cliente. Se houver alteração ou falha, a pasta `.partial-periodic-*` é mantida para diagnóstico, sem marcador de êxito. O status `CMS_BACKUP_VERIFIED` confirma integridade e estabilidade observada da cópia, **não** restauração testada.

A concorrência usa o mesmo grupo do deploy com `cancel-in-progress: false` e um flock local. GitHub pode substituir um job ainda pendente no mesmo grupo por outro; revisar e habilitar somente se aceitável, evitando horário habitual de publicação. O flock não é uma garantia para scripts manuais que desrespeitem o lock e a stack.

## Revisão de espaço e retenção

O workflow verifica espaço antes de iniciar, reserva folga conservadora e jamais apaga backups, imagens, arquivos ou volumes. Revisar semanalmente o crescimento da pasta, capacidade do disco e backups incompletos. Definir política de retenção e eventual cópia off-host criptografada com o responsável antes de apagar ou contratar algo. Se houver pouco espaço, investigar a capacidade; não limpar automaticamente. Manter também os backups pré-deploy e históricos durante a investigação atual.

## Teste de restauração isolada

1. Escolher um backup verificado, conferir SHA256 e registrar imagem/SHA da release compatível; nunca restaurar sobre a produção.
2. Usar ambiente isolado com nome, rede, porta, credencial e volumes de MySQL/mídia distintos da stack real; assegurar que nenhum serviço ou tarefa externa seja chamado.
3. Criar banco vazio e restaurar o dump; extrair mídia em volume de teste. Não reutilizar a configuração privada de produção literalmente; adequar variáveis, desabilitar integrações e bloquear saídas externas. Não copiar dados para ferramentas externas.
4. Conferir tabelas, versão/publicação, referências de mídia, existência dos arquivos, usuários/controle de acesso e fingerprints. Executar o verificador de conteúdo do candidato, abrir Home e Sobre Nós, testar imagens e editor com dados sintéticos, incluindo remoção, persistência e stale tabs. Não tocar nos dados reais.
5. Registrar data, SHA do código, backup escolhido, verificações, tempo e resultado. Somente após isso denominar a cópia restaurável. Descarte do ambiente isolado/arquivos exclusivamente sob autorização apropriada.

## Recuperação de conteúdo

Usar histórico `page_versions`, `cms_page_audit_events`, backup e referências de mídia para reconciliação seletiva com o conteúdo atual. Não trocar produção por um dump antigo para corrigir código. Não deletar versões históricas ou imagens referenciadas. Preserve a publicação atual até haver prova de recuperação e aprovação de operações destrutivas.
