# Blade Hub — Landing Page

Landing page moderna e responsiva para uma barbearia, desenvolvida com React, TypeScript e Tailwind CSS. O projeto apresenta uma identidade visual minimalista e elegante, com foco na experiência do usuário, animações e apresentação dos serviços.

## Tecnologias utilizadas

- **React 19** — construção da interface.
- **TypeScript** — tipagem estática.
- **Vite** — ambiente de desenvolvimento e build.
- **Tailwind CSS 4** — estilização da aplicação.
- **Motion** — animações e transições.
- **Lucide React** — biblioteca de ícones.

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js 22 LTS](https://nodejs.org/)
- npm (instalado junto com o Node.js)
- Git (opcional, para versionamento)

Para verificar as versões instaladas:

```bash
node -v
npm -v
git --version
```

## Instalação

### 1. Clonar o repositório

```bash
git clone URL_DO_SEU_REPOSITORIO
```

Entre na pasta do projeto:

```bash
cd blade-hub
```

### 2. Instalar as dependências

```bash
npm install
```

Esse comando instala todas as dependências definidas no arquivo `package.json`.

### 3. Executar o projeto

```bash
npm run dev
```

Após executar o comando, o Vite disponibilizará um endereço local, geralmente:

```text
http://localhost:5173
```

Acesse esse endereço no navegador para visualizar a aplicação.

## Comandos disponíveis

| Comando | Descrição |
|---|---|
| `npm install` | Instala as dependências |
| `npm run dev` | Inicia o ambiente de desenvolvimento |
| `npm run build` | Gera a versão de produção |
| `npm run preview` | Visualiza localmente a versão de produção |

## Estrutura do projeto

```text
blade-hub/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   └── ui/
│   │       ├── Container.tsx
│   │       ├── SectionHeading.tsx
│   │       └── BookButton.tsx
│   │
│   ├── sections/
│   │   ├── Hero/
│   │   ├── Intro/
│   │   ├── Services/
│   │   ├── Features/
│   │   ├── About/
│   │   ├── Gallery/
│   │   └── Location/
│   │
│   ├── data/
│   │   └── site.ts
│   │
│   ├── styles/
│   │   └── globals.css
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Funcionalidades

- Layout responsivo para dispositivos móveis e desktops.
- Hero section com imagem de fundo e efeitos de movimento.
- Animações de entrada e transições utilizando Motion.
- Apresentação dos serviços da barbearia.
- Seção institucional sobre a barbearia.
- Galeria de imagens com visualização ampliada.
- Botão de agendamento integrado ao WhatsApp.
- Seção de localização com mapa incorporado do Google Maps.
- Navegação entre as seções da página.



## Objetivo do projeto

Este projeto foi desenvolvido como prática de desenvolvimento Front-End, explorando a criação de interfaces modernas, organização de componentes, responsividade, animações e integração com serviços externos.

---

**Desenvolvido com React, TypeScript e Tailwind CSS.**