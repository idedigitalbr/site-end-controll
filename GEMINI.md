# 🚨 REGRAS OBRIGATÓRIAS DE DOMÍNIO, DEPLOY E INFRAESTRUTURA — PROJETO ENDCONTROL

> [!CRITICAL]
> ## 🛡️ MEMÓRIA PERMANENTE DO PROJETO (NUNCA ESQUECER)
>
> 1. **🌐 PRODUÇÃO ATUAL E DESTINO FUTURO:**
>    - Corte autorizado e realizado em 2026-11-25: **`https://endcontrol.suporteide.digital/`** é o endereço oficial do site Next.js e CMS.
>    - GitHub Pages foi **desligado em 2026-12-29** a pedido do usuário. Não reativar.
>    - A stack `sistema-endcontrol` é outro sistema e permanece fora do escopo.
>
> 2. **🚀 DEPLOY AUTOMÁTICO NA VPS:**
>    - Push na `main` dispara `.github/workflows/deploy-vps.yml`, que entra na VPS da stack `endcontrol` (161.97.108.92) pelos segredos `VPS_*`, faz backup de banco, mídia e configuração, e roda `deploy/release.sh`.
>    - Preservar banco e uploads em volumes próprios; backup atualizado antes das migrações é parte do workflow.
>    - Consulte `deploy/README.md` para caminhos e rollback.
>
> 3. **📱 RELATÓRIOS DO WHATSAPP, NOTION E DOCUMENTAÇÃO:**
>    - Relatórios atuais devem apontar para `https://endcontrol.suporteide.digital/`.
>    - Referências ao GitHub Pages em registros antigos são históricas.
>
> 4. **🐙 CONFIRMAÇÃO DE REPOSITÓRIO GITHUB (REGRA DE OURO):**
>    - Sempre solicitar confirmação antes do `git push`:
>      *"Tá, vou fazer, mas só confirma se o GitHub é esse: `https://github.com/idedigitalbr/site-end-controll.git`"*
