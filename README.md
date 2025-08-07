#  Testes de Front-End com Cypress + Mochawesome

Este projeto utiliza [Cypress](https://www.cypress.io/) para automação de testes end-to-end em aplicações web, com geração de relatórios HTML integrados usando o plugin [cypress-mochawesome-reporter](https://www.npmjs.com/package/cypress-mochawesome-reporter).

---

##  Pré-requisitos

- Node.js (v16 ou superior)
- NPM ou Yarn
- Navegador instalado (para testes interativos com `cypress open`)

---

##  Instalação

1. Clone este repositório:
```bash
git clone 
cd fabrica_front
```

2. Instale as dependências:
```bash
npm install
```

---

## Executando os testes

###  Executar em modo headless (terminal):

```bash
npx cypress run
```

> Isso executa os testes e gera o relatório HTML automaticamente.

###  Executar com interface interativa:

```bash
npx cypress open
```

---

##  Acessando o Relatório HTML

Após a execução, abra:

```
cypress/reports/mochawesome.html
```

> O relatório apresenta gráficos, status, detalhes de cada teste e evidências com screenshots (se configurado).

---

##  Estrutura do projeto

```
.
├── cypress/
│   ├── e2e/
│   │   └── front-tests.cy.js       # Testes principais
│   ├── reports/                    # Relatórios gerados
│   └── screenshots/                # Capturas em caso de falha
├── cypress.config.js              # Configuração Cypress + Reporter
├── package.json
└── README.md
```

---

##  Scripts úteis

Adicione ao seu `package.json`:

```json
"scripts": {
  "test": "cypress run",
  "test:report": "cypress run && start cypress/reports/mochawesome.html"
}
```

Então execute:

```bash
npm run test:report
```

---

## 🔌 Tecnologias

- [Cypress](https://www.cypress.io/)
- [cypress-mochawesome-reporter](https://github.com/LironEr/cypress-mochawesome-reporter)
- [Mochawesome](https://github.com/adamgruber/mochawesome)

---

##  Dica

> Se quiser salvar prints em caso de falha, basta garantir que o teste falhado seja deixado com `.should('exist')` ou `.should('be.visible')`.

---

## 🫱🏻‍🫲🏻 Contribuindo

Pull requests são bem-vindos! Testes novos e melhorias no README são sempre aceitos.

---

##  Licença

Este projeto está sob a licença MIT.