📦 Order API

API REST para gerenciamento de pedidos (Orders), desenvolvida em Node.js com Express e documentação via Swagger.
O projeto demonstra boas práticas de organização de código, arquitetura em camadas e documentação de endpoints.

🔗 Repositório:
https://github.com/leticyadanielly/order-api.git


🚀 Tecnologias Utilizadas

Node.js

Express.js

Swagger (OpenAPI) – documentação da API

JavaScript (ES6+)

Nodemon – ambiente de desenvolvimento


📂 Estrutura do Projeto
order-api
│
├── src
│   ├── controllers
│   │   └── orderController.js
│   │
│   ├── models
│   │   └── orderModel.js
│   │
│   ├── routes
│   │   └── orderRoutes.js
│   │
│   ├── config
│   │   └── database.js
│   │
│   └── app.js
│
├── swagger.js
├── server.js
├── package.json
└── README.md



Descrição das camadas
Camada	                        Responsabilidade
Routes	                        Define os endpoints da API
Controllers	                    Controla a lógica das requisições
Models	                        Representação dos dados
Config	                        Configurações da aplicação
App / Server	                  Inicialização da API



⚙️ Instalação

Clone o repositório:  git clone https://github.com/leticyadanielly/order-api.git

Entre na pasta do projeto:  cd order-api

Instale as dependências:  npm install



▶️ Executando o Projeto

Modo desenvolvimento:  npm run dev

Modo padrão:  npm start

A API estará disponível em:  http://localhost:3000



📑 Documentação da API

A documentação interativa da API pode ser acessada via Swagger:  http://localhost:3000/api-docs

Ela permite:  visualizar endpoints
              testar requisições
              verificar estrutura de dados
              


📌 Endpoints Principais
Criar Pedido
POST /orders

Exemplo de body:

{
  "customerName": "Maria Silva",
  "items": [
    {
      "product": "Notebook",
      "quantity": 1
    }
  ],
  "total": 3500
}

Listar Pedidos                            GET /orders -
Buscar Pedido por ID                      GET /orders/:id -
Atualizar Pedido                          PUT /orders/:id -
Remover Pedido                            DELETE /orders/:id

🧪 Testando a API

Você pode testar usando:  Postman /
                          Insomnia /
                          Swagger UI
