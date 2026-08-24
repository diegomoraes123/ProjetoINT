# FitGuard

Aplicativo de **treinos seguros e prevenção de lesões**, desenvolvido para auxiliar jovens e praticantes de musculação a treinarem com mais segurança.

O FitGuard reúne treinos, acompanhamento de volume, hidratação, alongamentos e objetivos em uma interface simples e moderna.

---

## Funcionalidades

* **Dashboard inicial** com resumo do treino e progresso.
* **Treino do dia** com exercícios e duração estimada.
* **Registro de treinos** e acompanhamento do histórico.
* **Controle de hidratação** com meta diária e progresso.
* **Acompanhamento de volume** dos treinos.
* **Alongamentos** para auxiliar na preparação e recuperação.
* **Objetivos** para acompanhar a evolução.
* **Configurações** para personalização do aplicativo.
* Interface responsiva para diferentes tamanhos de tela.
* Tema escuro com destaque em laranja.

---

## Stack

| Tecnologia       | Uso                              |
| ---------------- | -------------------------------- |
| **Next.js**      | Framework principal da aplicação |
| **React**        | Construção da interface          |
| **TypeScript**   | Tipagem e organização do código  |
| **Tailwind CSS** | Estilização e responsividade     |
| **Lucide React** | Ícones da interface              |

---

## Quick start

```bash
# Instalar dependências
npm install

# Iniciar o ambiente de desenvolvimento
npm run dev

# Build de produção
npm run build

# Rodar em produção
npm run start
```

Depois, acesse:

```text
http://localhost:3000
```

---

## Principais áreas

| Área          | Descrição                                                               |
| ------------- | ----------------------------------------------------------------------- |
| **Início**    | Dashboard com treino do dia, estatísticas, hidratação e últimos treinos |
| **Treino**    | Acesso aos treinos e exercícios disponíveis                             |
| **Alongar**   | Exercícios de alongamento e preparação                                  |
| **Objetivos** | Acompanhamento das metas e evolução                                     |
| **Ajustes**   | Configurações e preferências do aplicativo                              |

---

## Dashboard

A tela inicial apresenta as principais informações do usuário em um único lugar:

* Treino recomendado do dia.
* Duração e quantidade de exercícios.
* Quantidade de treinos realizados.
* Tempo total de treino.
* Volume total movimentado.
* Progresso da hidratação.
* Histórico dos últimos treinos.

### Exemplo

O dashboard apresenta uma meta de hidratação, como:

```text
2500 ml de 3000 ml
```

com uma barra de progresso para facilitar o acompanhamento durante o dia.

---

## Objetivo do projeto

O FitGuard foi desenvolvido com foco na **prevenção de lesões durante a prática de musculação**, especialmente entre jovens.

A proposta é incentivar hábitos mais seguros durante os treinos, considerando fatores como:

* Execução correta dos exercícios.
* Controle de carga.
* Aquecimento.
* Alongamento.
* Descanso adequado.
* Hidratação.
* Acompanhamento da evolução.
* Orientação para uma prática mais segura.

O aplicativo busca transformar essas informações em ferramentas práticas para o usuário acompanhar sua rotina de exercícios.

---

## Estrutura do projeto

```text
FitGuard/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   ├── layout/
│   └── ...
├── lib/
├── public/
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

> A estrutura pode variar conforme a organização atual do projeto.

---

## Interface

O aplicativo utiliza uma identidade visual baseada em:

* Fundo escuro.
* Elementos em tons de azul.
* Laranja como cor de destaque.
* Cards com bordas arredondadas.
* Ícones minimalistas.
* Navegação inferior.
* Design responsivo.

A interface foi pensada para deixar as informações importantes do treino acessíveis rapidamente.

---

## Desenvolvimento

Para executar o projeto localmente:

```bash
git clone <URL_DO_REPOSITORIO>

cd FitGuard

npm install

npm run dev
```

O projeto estará disponível em:

```text
http://localhost:3000
```

---

## Build

Para gerar uma versão de produção:

```bash
npm run build
```

Depois:

```bash
npm run start
```

---

## Projeto acadêmico

O FitGuard faz parte de um projeto voltado à **prevenção de lesões em treinos de musculação de jovens**, abordando a importância de práticas seguras durante a atividade física.

---

## Licença

Projeto desenvolvido para fins **educacionais e acadêmicos**.
