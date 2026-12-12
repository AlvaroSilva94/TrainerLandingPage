# FormarPro — Plataforma de Formação

Landing page de um formador com catálogo de cursos (Formação e Vídeo Aula),
inscrições e páginas de informação de pagamento.

## Como correr localmente

1. **Instalar as dependências**

   ```bash
   npm install
   ```

2. **Configurar as chaves do Supabase**

   O projeto usa um ficheiro `.env` que **não é guardado no GitHub** (por segurança).
   Copie o exemplo e mantenha os valores que já lá estão:

   ```bash
   cp .env.example .env
   ```

   O ficheiro `.env.example` já contém o endereço e a chave do projeto Supabase
   deste site. Sem este ficheiro, o site abre mas os cursos não carregam
   (aparece um aviso amarelo no canto do ecrã).

3. **Arrancar o servidor de desenvolvimento**

   ```bash
   npm run dev
   ```

   Abra o endereço que aparece no terminal (normalmente `http://localhost:5173`).

## Outros comandos

```bash
npm run build      # gera a versão de produção na pasta dist/
npm run preview    # pré-visualiza a versão de produção
npm run typecheck  # verificação de tipos TypeScript
npm run lint       # verificação de qualidade de código
```

## Estrutura

- `src/pages/` — páginas (Início, Formação, Vídeo Aula, Inscrição, Pagamento)
- `src/components/` — barra de navegação, rodapé, avisos
- `src/lib/` — ligação à base de dados (Supabase) e navegação
- `supabase/functions/send-registration-email/` — envia email ao formador quando alguém se inscreve
- `supabase/migrations/` — estrutura da base de dados (tabelas `courses` e `registrations`)

## Nota sobre emails

O email de notificação ao formador precisa de uma chave da API Resend
(`RESEND_API_KEY`) configurada como segredo no Supabase, além do endereço
de email do formador (`TRAINER_EMAIL`). Sem isso, as inscrições continuam
a ser guardadas, mas o email não é enviado.
