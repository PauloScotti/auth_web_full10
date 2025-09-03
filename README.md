# Auth Web Full - Sistema de Gerenciamento de Usuários e Cargos

![React](https://img.shields.io/badge/React-19.1.0-blue)
![React Router](https://img.shields.io/badge/React%20Router-7.7.1-red)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.4-green)
![Vite](https://img.shields.io/badge/Vite-6.3.3-yellow)

## 📋 Sobre o Projeto

O **Auth Web Full** é uma aplicação React moderna para gerenciamento de usuários e cargos com sistema de autenticação completo. Desenvolvida com as mais recentes tecnologias do ecossistema React, a aplicação oferece uma interface intuitiva e responsiva para administração de usuários e controle de permissões.

## ✨ Funcionalidades

### 🔐 Autenticação

- **Login**: Sistema de autenticação com token JWT
- **Proteção de rotas**: Acesso controlado às páginas internas
- **Logout**: Desconexão segura do sistema

### 👥 Gerenciamento de Usuários

- **Listagem**: Visualização completa de todos os usuários cadastrados
- **Cadastro**: Criação de novos usuários através de modal
- **Edição**: Atualização de dados de usuários existentes
- **Exclusão**: Remoção de usuários com confirmação
- **Atribuição de Cargos**: Associação de múltiplos cargos aos usuários

### 🏷️ Gerenciamento de Cargos

- **Listagem**: Visualização de todos os cargos disponíveis
- **Cadastro**: Criação de novos cargos
- **Edição**: Modificação de cargos existentes
- **Exclusão**: Remoção de cargos do sistema

## 🚀 Tecnologias Utilizadas

### Frontend

- **React 19.1.0**: Framework JavaScript para construção da interface
- **React Router 7.7.1**: Roteamento e navegação
- **TypeScript 5.8.3**: Tipagem estática para JavaScript
- **TailwindCSS 4.1.4**: Framework CSS utilitário para estilização
- **Vite 6.3.3**: Build tool e bundler para desenvolvimento

### Arquitetura

- **React Router v7**: Estrutura de roteamento moderna
- **Componentes Funcionais**: Hooks e estado moderno do React
- **Separação de Responsabilidades**: Services, types e components organizados
- **HTTP Client**: Fetch API com serviços especializados

## 📁 Estrutura do Projeto

```
auth_web_full10/
├── app/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── auth.layout.tsx  # Layout para páginas de autenticação
│   │   ├── DeleteUserModal.tsx  # Modal de confirmação de exclusão
│   │   ├── ImputLayout.tsx  # Layout para inputs
│   │   └── UserModal.tsx    # Modal para CRUD de usuários
│   ├── pages/               # Páginas da aplicação
│   │   ├── login.tsx        # Página de login
│   │   ├── register.tsx     # Página de registro
│   │   ├── users/           # Páginas relacionadas a usuários
│   │   │   ├── list.tsx     # Listagem de usuários
│   │   │   └── edit/        # Edição de usuários
│   │   └── roles/           # Páginas relacionadas a cargos
│   │       ├── index.tsx    # Listagem de cargos
│   │       ├── register.tsx # Cadastro de cargos
│   │       └── edit/        # Edição de cargos
│   ├── services/            # Serviços para API
│   │   ├── auth.service.ts  # Autenticação
│   │   ├── HttpApiService.ts # Cliente HTTP base
│   │   ├── user.service.ts  # Operações de usuários
│   │   └── role.service.ts  # Operações de cargos
│   ├── types/               # Definições TypeScript
│   │   ├── user.type.ts     # Tipagem para usuários
│   │   └── role.type.ts     # Tipagem para cargos
│   ├── app.css             # Estilos globais
│   ├── root.tsx            # Componente raiz
│   └── routes.ts           # Configuração de rotas
├── public/                 # Arquivos estáticos
├── package.json            # Dependências e scripts
├── vite.config.ts         # Configuração do Vite
├── tsconfig.json          # Configuração TypeScript
└── README.md              # Este arquivo
```

## 🔧 Instalação e Configuração

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Backend API rodando na porta 3030

### Passo a passo

1. **Clone o repositório**

   ```bash
   git clone https://github.com/PauloScotti/auth_web_full10.git
   cd auth_web_full10
   ```

2. **Instale as dependências**

   ```bash
   npm install
   # ou
   yarn install
   ```

3. **Configure o ambiente**
   - Certifique-se de que o backend está rodando na porta 3030
   - Verifique se as URLs da API estão corretas nos services

4. **Execute a aplicação**

   ```bash
   npm run dev
   # ou
   yarn dev
   ```

5. **Acesse a aplicação**
   - Abra o navegador em `http://localhost:5173`

## 🎯 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de desenvolvimento

# Build
npm run build        # Gera build de produção
npm run start        # Inicia servidor de produção

# Verificação de tipos
npm run typecheck    # Executa verificação TypeScript
```

## 🖥️ Como Usar

### 1. Fazendo Login

1. Acesse a página inicial da aplicação
2. Insira suas credenciais (usuário e senha)
3. Clique em "Entrar"
4. Você será redirecionado para a lista de usuários

### 2. Gerenciando Usuários

- **Visualizar**: A lista de usuários é exibida automaticamente após o login
- **Adicionar**: Clique em "Adicionar Usuário" e preencha o modal
- **Editar**: Clique no ícone de lápis na linha do usuário desejado
- **Excluir**: Clique no ícone de lixeira e confirme a exclusão

### 3. Gerenciando Cargos

- **Acessar**: Clique em "Cargos" na navegação superior
- **Adicionar**: Use o botão "Adicionar Cargo"
- **Editar/Excluir**: Use os ícones na coluna "Ações"

### 4. Navegação

- Use o menu superior para alternar entre Usuários e Cargos
- O botão de logout está disponível na lista de usuários

## 🔌 API Endpoints

A aplicação consome os seguintes endpoints:

### Autenticação

- `POST /auth/login` - Login do usuário

### Usuários

- `GET /users` - Listar usuários
- `GET /users/:id` - Buscar usuário por ID
- `POST /users` - Criar novo usuário
- `PUT /users/:id` - Atualizar usuário
- `DELETE /users/:id` - Excluir usuário

### Cargos

- `GET /roles` - Listar cargos
- `POST /roles` - Criar novo cargo
- `PUT /roles/:id` - Atualizar cargo
- `DELETE /roles/:id` - Excluir cargo

## 🎨 Características da Interface

### Design System

- **TailwindCSS**: Estilização utilitária e responsiva
- **Dark Mode**: Interface escura moderna
- **Iconografia**: SVG icons para ações (editar, excluir)
- **Modais**: Interações não invasivas para CRUD

### UX/UI Features

- **Loading States**: Indicadores visuais durante requisições
- **Mensagens de Feedback**: Sucesso e erro claramente indicados
- **Validações**: Campos obrigatórios e formatos validados
- **Confirmações**: Modais de confirmação para ações destrutivas
- **Responsividade**: Layout adaptável a diferentes tamanhos de tela

## 🔒 Segurança

- **JWT Token**: Autenticação baseada em tokens
- **Local Storage**: Armazenamento seguro de dados de sessão
- **Proteção de Rotas**: Verificação de autenticação
- **CORS**: Configuração adequada para comunicação com API

## 🚧 Melhorias Futuras

- [ ] Implementar refresh token
- [ ] Adicionar paginação nas listagens
- [ ] Melhorar validações de formulário
- [ ] Implementar busca e filtros
- [ ] Adicionar testes unitários
- [ ] Implementar internacionalização (i18n)
- [ ] Otimizações de performance com React.memo
- [ ] PWA (Progressive Web App)

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

**Paulo Scotti**

- GitHub: [@PauloScotti](https://github.com/PauloScotti)
- LinkedIn: [Paulo Scotti](https://linkedin.com/in/pauloscotti)

---

**Desenvolvido com ❤️ para o curso Modern Web Development - React na Impacta**
