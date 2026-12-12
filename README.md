# FormarPro — Plataforma de Formação

Landing page de um formador com catálogo de cursos (Formação e Vídeo Aula),
inscrições e páginas de informação de pagamento.

Os cursos são definidos diretamente no ficheiro `src/data/courses.ts` —
para adicionar, editar ou remover cursos, basta editar esse ficheiro.

## Como correr localmente

1. **Instalar as dependências**

   ```bash
   npm install
   ```

2. **Configurar o endereço da função de email**

   O projeto usa um ficheiro `.env` que **não é guardado no GitHub** (por segurança).
   Copie o exemplo:

   ```bash
   cp .env.example .env
   ```

   Sem este ficheiro, o site abre normalmente, as páginas de cursos funcionam,
   mas o email de notificação ao formador não é enviado (aparece um aviso
   amarelo no canto do ecrã).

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

- `src/data/courses.ts` — catálogo de cursos (editar aqui para mudar os cursos)
- `src/pages/` — páginas (Início, Formação, Vídeo Aula, Inscrição, Pagamento)
- `src/components/` — barra de navegação, rodapé, avisos
- `src/lib/` — configuração e navegação
- `supabase/functions/send-registration-email/` — envia email ao formador quando alguém se inscreve

## Nota sobre emails

O email de notificação ao formador precisa de uma chave da API Resend
(`RESEND_API_KEY`) configurada como segredo no Supabase, além do endereço
de email do formador (`TRAINER_EMAIL`). Sem isso, a inscrição continua a
funcionar, mas o email não é enviado.
