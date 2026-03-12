# QuickContact 📱

QuickContact é uma aplicação web moderna e responsiva para gerenciamento de contatos e compartilhamento de perfis via QR Code. O projeto utiliza React com Vite e preza por uma estética premium, incluindo suporte a modo escuro e animações sutis.

## 🚀 Funcionalidades

- **Gerenciamento de Contatos**: Criação, visualização e listagem de contatos em uma interface intuitiva.
- **Integração com Firebase**:
  - **Firestore**: Armazenamento em tempo real dos dados dos contatos.
  - **Storage**: Upload e persistência de imagens de perfil.
- **Compartilhamento via QR Code**: Gere um QR Code exclusivo para cada contato para compartilhamento instantâneo.
- **Design Premium**: Interface responsiva com foco na experiência do usuário (UX) e estética "glassmorphism".
- **Modo Escuro**: Suporte nativo a temas visuais modernos.

## 🛠️ Tecnologias Utilizadas

- **Core**: React 18, TypeScript
- **Build Tool**: Vite
- **Backend/BAAS**: Firebase (Auth, Firestore, Storage)
- **Styling**: Vanilla CSS com variáveis para design system
- **Icons**: Lucide React

## 📦 Configuração e Instalação

### Pré-requisitos

- Node.js (v16 ou superior)
- npm ou yarn
- Uma conta no Firebase

### Passo a Passo

1.  **Clone o repositório**:
    ```bash
    git clone https://github.com/darthurr1/QuickContact.git
    cd QuickContact
    ```

2.  **Instale as dependências**:
    ```bash
    npm install
    ```

3.  **Configuração do Firebase**:
    - Crie um projeto no [Firebase Console](https://console.firebase.google.com/).
    - Ative o **Firestore Database** e o **Firebase Storage**.
    - Obtenha suas credenciais de configuração (SDK Setup).

4.  **Variáveis de Ambiente**:
    - Crie um arquivo `.env` na raiz do projeto baseado no `.env.sample`:
    ```env
    VITE_FIREBASE_API_KEY=sua_api_key
    VITE_FIREBASE_AUTH_DOMAIN=seu_projeto.firebaseapp.com
    VITE_FIREBASE_PROJECT_ID=seu_projeto_id
    VITE_FIREBASE_STORAGE_BUCKET=seu_projeto.appspot.com
    VITE_FIREBASE_MESSAGING_SENDER_ID=seu_sender_id
    VITE_FIREBASE_APP_ID=seu_app_id
    ```

5.  **Inicie o ambiente de desenvolvimento**:
    ```bash
    npm run dev
    ```

## 📂 Estrutura do Projeto

- `src/components`: Componentes reutilizáveis da interface.
- `src/context`: Gerenciamento de estado global (ContactContext).
- `src/lib`: Configuração de bibliotecas externas (Firebase).
- `src/pages`: Páginas principais da aplicação.
- `src/services`: Lógica de interação com APIs e serviços (Firestore/Storage).

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).

---
Desenvolvido com ❤️ no ecossistema Antigravity.
