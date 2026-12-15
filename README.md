# Apoia+ — Plataforma de Assistência Social

**Conectando quem precisa de ajuda a quem pode ajudar.**

## 📌 Sobre o projeto

O **Apoia+** é uma plataforma de assistência social idealizada para conectar pessoas em situação de vulnerabilidade social a instituições, organizações e pessoas dispostas a ajudar por meio de doações.

A proposta surgiu da necessidade de facilitar o acesso a itens essenciais, como alimentos, roupas, produtos de higiene e outros recursos básicos, aproximando quem precisa de assistência de quem deseja contribuir.

Por meio da plataforma, será possível cadastrar pessoas que necessitam de ajuda, instituições sociais, campanhas de arrecadação e itens disponíveis para doação, tornando o processo de identificação, organização e solicitação de assistência mais acessível.

O Apoia+ busca utilizar a tecnologia como ferramenta de transformação social, incentivando a solidariedade e facilitando a conexão entre doadores e beneficiários.

## 🎯 Problema identificado

Muitas famílias em situação de vulnerabilidade social enfrentam dificuldades para conseguir alimentos, roupas, produtos de higiene e outros itens essenciais.

Ao mesmo tempo, pessoas, comércios e instituições frequentemente possuem recursos disponíveis para doação, mas nem sempre encontram uma maneira simples e organizada de chegar a quem realmente precisa.

Essa dificuldade de comunicação pode fazer com que doações disponíveis não alcancem as pessoas que necessitam de assistência.

## 💡 Solução proposta

O Apoia+ propõe uma plataforma digital para centralizar informações sobre necessidades sociais e oportunidades de doação.

A ideia é conectar três principais participantes:

- **Beneficiários:** pessoas que precisam de assistência.
- **Doadores:** pessoas e estabelecimentos que desejam realizar doações.
- **Instituições sociais:** organizações que auxiliam na distribuição e organização das doações.

Dessa forma, a plataforma pretende facilitar o encontro entre necessidades e recursos disponíveis.

## ⚙️ Funcionalidades da plataforma

A proposta contempla as seguintes funcionalidades:

### 👥 Cadastro de pessoas que precisam de ajuda
- Cadastro de beneficiários.
- Registro de informações necessárias para identificação das necessidades.
- Consulta e atualização dos cadastros.

### 🏢 Cadastro de instituições sociais
- Cadastro de instituições e organizações.
- Registro de informações institucionais.
- Consulta e atualização dos dados.

### 🎁 Gerenciamento de doações
- Cadastro de itens disponíveis para doação.
- Identificação do tipo de item, como alimentos, roupas e produtos de higiene.
- Registro da quantidade disponível.
- Consulta, atualização e exclusão de doações.

### ❤️ Campanhas de doação
- Cadastro de campanhas de arrecadação.
- Divulgação de campanhas disponíveis.
- Consulta das informações das campanhas.

### 📋 Solicitações de assistência
- Registro de solicitações de ajuda.
- Consulta das solicitações realizadas.
- Acompanhamento do processo de atendimento.

## 🔄 Exemplo de funcionamento

Imagine que um supermercado possua alimentos disponíveis para doação.

1. O supermercado cadastra os itens disponíveis na plataforma.
2. Uma instituição social consulta as doações cadastradas.
3. A instituição identifica os alimentos que podem atender às necessidades das famílias assistidas.
4. A instituição registra uma solicitação de doação.
5. O processo de atendimento pode ser acompanhado pela plataforma, conforme as funcionalidades forem implementadas.

Assim, o Apoia+ pretende facilitar a comunicação e a organização entre quem deseja doar e quem precisa de ajuda.


![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.x-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)
![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Spring Security](https://img.shields.io/badge/Spring_Security-JWT-6DB33F?style=for-the-badge&logo=springsecurity&logoColor=white)

> **Apoia+** é uma plataforma web full-stack de assistência social desenvolvida para centralizar, organizar e rastrear o fluxo solidário entre doadores, instituições parceiras e beneficiários.

---

## 📋 Sobre o Projeto

Muitas iniciativas sociais dependem de controles informais ou planilhas isoladas, o que dificulta a visibilidade sobre os itens disponíveis em estoque, o mapeamento de pontos de coleta e a triagem rápida das solicitações de ajuda.

O **Apoia+** resolve esse problema reunindo em um único sistema:
- O gerenciamento completo de **doações arrecadadas**;
- O cadastro estruturado de **beneficiários**;
- O mapeamento de **instituições parceiras** (ONGs, abrigos e centros de apoio) com seus respectivos itens prioritários;
- A criação e o acompanhamento de **campanhas solidárias**;
- O controle de **solicitações** de apoio recebidas pela rede.

---

## 🏗️ Arquitetura e Stack Tecnológica

O sistema adota uma arquitetura desacoplada em três camadas, comunicando-se via API RESTful com payloads em JSON:

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                    CAMADA DE APRESENTAÇÃO (Front-End)                   │
│       React + Vite • React Router • Hooks • Busca em Tempo Real         │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ HTTP / JSON (JWT Auth)
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                   CAMADA DE APLICAÇÃO (Back-End API)                    │
│   Java 21 • Spring Boot • Spring Security • Bean Validation • JPA       │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ JDBC / Hibernate ORM
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    CAMADA DE PERSISTÊNCIA (Database)                    │
│                        MySQL 8 — Schema: apoia_plus                     │
└─────────────────────────────────────────────────────────────────────────┘
```

### Tecnologias Utilizadas

| Camada | Tecnologias |
| :--- | :--- |
| **Front-End** | React, Vite, JavaScript (ES6+), CSS modular, Fetch/Axios HTTP Client |
| **Back-End** | Java 21, Spring Boot, Spring Web, Spring Security (JWT), Spring Data JPA, Bean Validation |
| **Banco de Dados** | MySQL 8 (`apoia_plus`) |
| **Ferramentas** | Maven, MySQL Workbench, Git & GitHub |

---

## ✨ Funcionalidades Principais

O **Apoia+** oferece operações completas de **CRUD (Cadastrar, Listar/Buscar, Editar e Excluir)** integradas ponta a ponta:

- **🏠 Painel Inicial:** Visão consolidada da plataforma com indicadores gerais e acesso rápido a todos os módulos.
- **📦 Doações:** Registro de itens arrecadados contendo nome do item, descrição, doador, quantidade e categoria (alimentos, roupas, móveis, higiene, etc.).
- **👥 Beneficiários:** Cadastro e atualização das pessoas e famílias atendidas pela rede assistencial.
- **🏢 Instituições Parceiras:** Mapeamento de ONGs e pontos de coleta com nome, endereço, área de atuação, itens prioritários e filtro de busca instantânea.
- **📢 Campanhas Solidárias:** Gerenciamento de campanhas temáticas de arrecadação com título, descrição, categoria, metas e status.
- **📝 Solicitações:** Controle e triagem dos pedidos de ajuda encaminhados à rede solidária.
- **🔐 Autenticação e Segurança:** Controle de sessão com perfil `ADMIN` protegido via Spring Security/JWT e validação dupla de dados (Front-End + Bean Validation no Back-End).

---

## 🗄️ Estrutura do Banco de Dados (`apoia_plus`)

O banco relacional MySQL é composto pelas seguintes tabelas principais:

- `usuarios` — Credenciais de acesso e perfis de autorização (`ADMIN`).
- `doacoes` — Registro dos itens doados, quantidades, categorias e doadores.
- `beneficiarios` — Dados das pessoas e famílias assistidas.
- `instituicoes` — Cadastro de ONGs, abrigos, endereços, áreas de atuação e necessidades prioritárias.
- `campanhas` — Campanhas ativas e encerradas com metas e descrições.
- `solicitacoes` — Demandas e pedidos de assistência registrados.

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
Certifique-se de ter instalado em sua máquina:
- **Java JDK 21**
- **Maven 3.8+** (ou utilize o wrapper `./mvnw` incluído no projeto)
- **Node.js 18+** e **npm**
- **MySQL 8.0+**

---

### 1️⃣ Configurar o Banco de Dados (MySQL)

1. Inicie o serviço do MySQL na porta padrão `3306`.
2. Crie o schema do banco de dados no MySQL Workbench ou terminal:
   ```sql
   CREATE DATABASE IF NOT EXISTS apoia_plus
     CHARACTER SET utf8mb4
     COLLATE utf8mb4_unicode_ci;
   ```
3. Configure as credenciais no arquivo `src/main/resources/application.properties` do back-end:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/apoia_plus?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
   spring.datasource.username=seu_usuario_mysql
   spring.datasource.password=sua_senha_mysql
   spring.jpa.hibernate.ddl-auto=update
   ```

---

### 2️⃣ Executar o Back-End (Spring Boot)

1. Acesse a pasta do back-end e compile/inicie a aplicação:
   ```bash
   cd apoia-backend
   ./mvnw spring-boot:run
   ```
2. A API estará disponível em:
   ```text
   http://localhost:8080
   ```

---

### 3️⃣ Executar o Front-End (React + Vite)

1. Em outro terminal, acesse a pasta do front-end e instale as dependências:
   ```bash
   cd apoia-frontend
   npm install
   ```
2. Caso utilize variável de ambiente para a URL da API, crie um arquivo `.env` na raiz do front-end:
   ```env
   VITE_API_URL=http://localhost:8080
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Acesse a aplicação no navegador em:
   ```text
   http://localhost:5173
   ```

---

## 🔗 Principais Endpoints da API REST

| Recurso | Método | Endpoint | Descrição |
| :--- | :---: | :--- | :--- |
| **Autenticação** | `POST` | `/api/auth/login` | Autentica o usuário e retorna o token de sessão |
| **Doações** | `GET / POST` | `/api/doacoes` | Lista ou cadastra uma nova doação |
| **Doações (ID)** | `PUT / DELETE` | `/api/doacoes/{id}` | Atualiza ou remove uma doação existente |
| **Beneficiários** | `GET / POST` | `/api/beneficiarios` | Lista ou cadastra um beneficiário |
| **Instituições** | `GET / POST` | `/api/instituicoes` | Lista ou cadastra uma instituição parceira |
| **Campanhas** | `GET / POST` | `/api/campanhas` | Lista ou cria uma campanha solidária |
| **Solicitações** | `GET / POST` | `/api/solicitacoes` | Lista ou registra uma solicitação de apoio |

---



## 📁 Estrutura do projeto

```text
Apoia-Backend/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── apoia_plus/
│   │   │       ├── ApoiaPlusApplication.java
│   │   │       ├── Doacao.java
│   │   │       ├── DoacaoController.java
│   │   │       └── StatusController.java
│   │   │
│   │   └── resources/
│   │       └── application.properties
│   │
│   └── test/
│       └── java/
│
├── pom.xml
├── mvnw
├── mvnw.cmd
└── .gitignore
```

## 🔭 Próximas etapas de desenvolvimento

A evolução do Apoia+ prevê a ampliação da API para contemplar:

- Cadastro e gerenciamento de beneficiários.
- Cadastro e gerenciamento de instituições sociais.
- Gerenciamento de campanhas de arrecadação.
- Registro e acompanhamento de solicitações de assistência.
- Integração entre doadores, instituições e beneficiários.
- Expansão das funcionalidades de gerenciamento de doações.

Essas funcionalidades representam a evolução planejada da plataforma e não devem ser confundidas com os recursos já implementados na versão atual.

## 🌍 Impacto social

Mais do que uma aplicação tecnológica, o Apoia+ tem como propósito contribuir para uma sociedade mais solidária e colaborativa.

Ao facilitar a conexão entre pessoas que precisam de ajuda e pessoas dispostas a contribuir, a plataforma busca tornar a distribuição de recursos mais organizada e ampliar as possibilidades de apoio a famílias em situação de vulnerabilidade.

**Acreditamos que a tecnologia pode aproximar pessoas, fortalecer iniciativas sociais e transformar solidariedade em ação.**

---

## 🗺️ Próximos Passos (Roadmap)

- [ ] Pipeline de deploy contínuo em nuvem (Front-End na Vercel + API e MySQL gerenciados).
- [ ] Dashboard analítico com gráficos de arrecadação e distribuição por categoria e período.
- [ ] Exportação de relatórios em PDF/CSV para prestação de contas das instituições.
- [ ] Notificações automáticas de status para solicitações atendidas.

---

## 👨‍💻 Autor

Desenvolvido por **Samuel Franco**  
🔗 GitHub: [@samuel-franco](https://github.com/samuel-franco)

---

## 📄 Licença

Este projeto foi desenvolvido para fins acadêmicos e de portfólio. Sinta-se à vontade para explorar e contribuir.

---

*Projeto desenvolvido com Java e Spring Boot, com foco em desenvolvimento backend e tecnologia aplicada ao impacto social.*
