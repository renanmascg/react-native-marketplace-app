# 📱 Marketplace App - React Native

> ⚠️ **ATENÇÃO: Backend Customizado Necessário**
> 
> Este aplicativo **requer** um backend customizado com sistema de autenticação (registro/login) e todas as features relacionadas ao marketplace. O backend **NÃO está incluído** neste repositório e deve ser desenvolvido separadamente com os seguintes endpoints mínimos:
> - `POST /auth/register` - Registro de usuários
> - `POST /auth/login` - Login de usuários
> - Sistema de refresh token
> - Gerenciamento de produtos (CRUD)
> - Upload de imagens
> 
> Configure a URL base do backend em `src/shared/api/marketplace.ts` antes de executar o aplicativo.

## 📖 Sobre o Projeto

Aplicativo mobile desenvolvido para **fins educacionais** com foco no aprendizado de **React Native** e **boas práticas** de desenvolvimento. O projeto implementa uma arquitetura **MVVM** (Model-View-ViewModel) e é composto por **componentes genéricos e reutilizáveis** que demonstram padrões modernos de desenvolvimento mobile.

### 🎯 Principais Características

- **Arquitetura MVVM** para separação clara de responsabilidades
- **Componentes genéricos** e altamente reutilizáveis
- **Formulários controlados** com validação robusta
- **Gerenciamento de estado** global e local
- **Estilização moderna** com TailwindCSS (NativeWind)
- **Type-safe** com TypeScript
- **Expo Router** para navegação file-based

## 📁 Estrutura de Pastas

```
marketplace-app/
│
├── src/
│   ├── app/                          # 🗺️ Rotas da aplicação (Expo Router)
│   │   ├── _layout.tsx              # Layout raiz com providers
│   │   ├── index.tsx                # Tela inicial/redirect
│   │   ├── login.tsx                # Tela de login
│   │   ├── register.tsx             # Tela de registro
│   │   └── (private)/               # Grupo de rotas privadas
│   │       ├── _layout.tsx
│   │       └── home.tsx
│   │
│   ├── viewModels/                   # 🧠 ViewModels (Lógica de negócio)
│   │   ├── Login/
│   │   │   ├── Login.view.tsx       # View (UI)
│   │   │   ├── useLogin.viewModel.ts # ViewModel (lógica)
│   │   │   └── login.scheme.ts      # Schema de validação
│   │   └── Register/
│   │       ├── Register.view.tsx
│   │       ├── useRegister.viewModel.ts
│   │       └── register.scheme.ts
│   │
│   ├── shared/                       # 📦 Recursos compartilhados
│   │   ├── components/              # Componentes reutilizáveis
│   │   │   ├── AppButton/
│   │   │   ├── AppInput/
│   │   │   ├── AppInputController/  # Controller de formulário
│   │   │   ├── AppModal/
│   │   │   ├── AuthFormHeader/
│   │   │   ├── KeyboardContainer/
│   │   │   └── Modals/
│   │   │       └── SelectionModal/
│   │   │
│   │   ├── api/                     # 🌐 Cliente HTTP
│   │   │   └── marketplace.ts       # Configuração Axios
│   │   │
│   │   ├── hooks/                   # 🎣 Custom Hooks
│   │   │   ├── useAppModal.ts
│   │   │   ├── useCamera.ts
│   │   │   └── useGalery.ts
│   │   │
│   │   ├── interfaces/              # 📝 Types/Interfaces
│   │   │   └── http/
│   │   │       ├── auth-response.ts
│   │   │       ├── login.ts
│   │   │       ├── register.ts
│   │   │       └── user.ts
│   │   │
│   │   ├── queries/                 # 🔄 React Query mutations
│   │   │   └── auth/
│   │   │       ├── use-login.mutation.ts
│   │   │       └── use-register.mutation.ts
│   │   │
│   │   ├── services/                # 🔧 Services (API calls)
│   │   │   └── auth.service.ts
│   │   │
│   │   └── store/                   # 💾 Estado global (Zustand)
│   │       ├── user-store.ts        # Estado do usuário
│   │       └── modal-store.ts       # Estado dos modais
│   │
│   ├── styles/                       # 🎨 Estilos globais
│   │   ├── colors.ts                # Paleta de cores
│   │   └── global.css               # CSS global (Tailwind)
│   │
│   └── assets/                       # 🖼️ Recursos estáticos
│       └── images/
│
├── android/                          # 🤖 Arquivos nativos Android
├── ios/                              # 🍎 Arquivos nativos iOS
│
└── Arquivos de configuração
    ├── app.json                     # Configuração Expo
    ├── babel.config.js
    ├── metro.config.js
    ├── tailwind.config.js
    ├── tsconfig.json
    └── package.json
```

## 🔑 Permissões Necessárias

Para o funcionamento completo do aplicativo, as seguintes permissões são **obrigatórias**:

### 📸 Câmera
- **Android**: `android.permission.CAMERA`
- **iOS**: `NSCameraUsageDescription`
- **Uso**: Captura de foto de perfil do usuário

### 🖼️ Galeria de Fotos
- **Android**: 
  - `android.permission.READ_EXTERNAL_STORAGE`
  - `android.permission.WRITE_EXTERNAL_STORAGE` (Android < 10)
- **iOS**: `NSPhotoLibraryUsageDescription`
- **Uso**: Seleção de fotos existentes para perfil

> 💡 As mensagens de permissão personalizadas estão configuradas em `app.json` no plugin `expo-image-picker`.

## 🚀 Como Executar

### Pré-requisitos

- Node.js 18+
- npm ou yarn
- Expo CLI
- Android Studio (para Android) ou Xcode (para iOS)

### Instalação

```bash
# Instalar dependências
npm install

# Iniciar o servidor de desenvolvimento
npm start

# Executar no Android
npm run android

# Executar no iOS
npm run ios
```

## 🛠️ Principais Tecnologias

| Tecnologia | Versão | Propósito |
|-----------|--------|-----------|
| React Native | 0.81.5 | Framework mobile |
| Expo | ~54.0.25 | Toolchain e SDK |
| TypeScript | ~5.9.2 | Type safety |
| Expo Router | ~6.0.15 | Navegação file-based |
| NativeWind | ^4.2.1 | Estilização (Tailwind) |
| React Hook Form | ^7.67.0 | Gerenciamento de formulários |
| Yup | ^1.7.1 | Validação de schemas |
| Zustand | ^5.0.9 | Gerenciamento de estado |
| React Query | ^5.90.11 | Cache e sincronização de dados |
| Axios | ^1.13.2 | Cliente HTTP |

## 📚 Padrões e Boas Práticas

- ✅ **Arquitetura MVVM** - Separação de UI, lógica e dados
- ✅ **Componentes atômicos** - Componentes pequenos e reutilizáveis
- ✅ **Type Safety** - Uso extensivo de TypeScript
- ✅ **Validação de formulários** - Schemas Yup com React Hook Form
- ✅ **Gerenciamento de estado** - Zustand para estado global
- ✅ **Custom Hooks** - Lógica reutilizável encapsulada
- ✅ **Tailwind Variants** - Estilização com variantes tipadas
- ✅ **Async Storage** - Persistência de autenticação

## 📄 Licença

Este projeto é de código aberto para fins educacionais.

---

**Desenvolvido com 💜 para aprendizado de React Native**
