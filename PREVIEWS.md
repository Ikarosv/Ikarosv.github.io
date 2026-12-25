# Prévias dos projetos

Proposta local. Ativar apenas depois da revisão do workflow, das regras de escrita na main e da franquia da Vercel. Um push pode disparar um deploy. A captura usa o Chrome com sandbox e Node 22 ou superior do executor Linux padrão, sem dependências do site. Não há execução na visita ao portfólio.

1. Confirme a autoria da demo e confira se a página inicial é pública, sem login, formulários ou dados pessoais. Revise a página antes de autorizar a captura automática. Não inclua sistemas administrativos ou endereços que possam ser transferidos.
2. Em src/data/demos.json adicione o identificador repo usado pelo card, a raiz HTTPS pública em vercel.app e um texto visível exclusivo em marker. Aceita até cinco demos estáticas com recursos da mesma origem. Outros domínios exigem revisão do código.
3. Após aprovação, rode Public demo previews manualmente pelo GitHub Actions. A agenda semanal é segunda às 10h23 UTC. O job só grava alterações na main se houver diferenças. Exige permissão de escrita e regras de branch compatíveis. Em branch protegida, mantenha desativado até adaptar para revisão por PR.
4. O navegador recebe somente a página e os recursos estáticos permitidos. Limites por site de 25 segundos, 80 requisições e 16 MiB. A imagem JPEG tem 1280 × 720 e até 350 kB. Falha na captura retira a entrada do manifesto e mantém o texto do card. Se o próprio job falhar, permanece o último deploy.
5. Para retirar uma demo, remova a linha da lista e do manifesto src/data/previews.json e exclua o JPEG correspondente em public/previews. Arquivos já publicados permanecem no histórico Git.
