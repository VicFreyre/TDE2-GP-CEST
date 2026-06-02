## Como rodar no VS Code

### 1. Pré-requisitos

Instale antes de começar:

- [Node.js 20+](https://nodejs.org/) (vem com `npm`)
- [Bun](https://bun.sh/) (gerenciador de pacotes usado pelo projeto)
  ```bash
  # Linux / macOS
  curl -fsSL https://bun.sh/install | bash

  # Windows (PowerShell)
  powershell -c "irm bun.sh/install.ps1 | iex"
  ```
- [Visual Studio Code](https://code.visualstudio.com/)

### 2. Abrir o projeto no VS Code

```bash
git clone <url-do-repositorio>
cd <pasta-do-projeto>
code .
```

### 3. Instalar as dependências

Abra um terminal integrado no VS Code (**Ctrl + `** ou **Cmd + `**) e rode:

```bash
bun install
```

### 4. Rodar em modo desenvolvimento

```bash
bun run dev
```

Abra no navegador: **http://localhost:8080**

A página recarrega automaticamente ao salvar um arquivo.

### 5. Build de produção (opcional)

```bash
bun run build
bun run start
```

---

## Extensões recomendadas no VS Code

- **ESLint** (`dbaeumer.vscode-eslint`)
- **Prettier** (`esbenp.prettier-vscode`)
- **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`)

---

## Estrutura

```
src/
├── assets/          # Imagens (sticks motivacional / desmotivacional)
├── components/      # Header, MotivationCard, StatsPanel, Footer, Particles
├── lib/             # Frases (PT-BR / EN-US) e textos de UI (i18n)
├── routes/          # Rotas TanStack Start
└── styles.css       # Design system retrô 50s
```

