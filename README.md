@'
# Catálogo Interativo Mobile (Expo + React Native)

Aplicativo mobile para listar produtos por categoria, navegar entre telas e visualizar detalhes, consumindo a API DummyJSON com Axios.

## ✅ Requisitos
- **Node.js** LTS instalado
- **Expo Go** no celular ou Android Studio (AVD) se quiser emular

**Como Rodar**

01)Instalar dependências
```bash

npm install

2)Rodar no celular (Expo Go)

npx expo start -- Tunnel-c

Abra o Expo Go  → Scaneie o QR Code → irá abrir uma página do Expo.

3) Rodar no emulador Android (AVD)

No terminal do Expo, pressione:

A

4) Rodar no navegador (Web)

npx expo start --web --clear



5) Estrutura (principais arquivos)


catalogo-loja/
├─ App.js
├─ index.js
├─ app.json
├─ babel.config.js
└─ src/
   ├─ api/
   │  └─ client.js
   ├─ auth/
   │  └─ AuthContext.js
   ├─ components/
   │  ├─ ErrorState.js
   │  └─ ProductCard.js
   ├─ hooks/
   │  ├─ useProductById.js
   │  └─ useProductsByCategory.js
   ├─ navigation/
   │  └─ RootNavigator.js
   └─ screens/
      ├─ LoginScreen.js
      ├─ ProductsTabs.js
      ├─ MasculinoTabs.js
      ├─ FemininoTabs.js
      ├─ ProductListScreen.js
      └─ ProductDetailScreen.js


06)  API (DummyJSON)

Lista por categoria: https://dummyjson.com/products/category/{categoria}

Masculino: mens-shirts, mens-shoes, mens-watches

Feminino: womens-bags, womens-dresses, womens-jewellery, womens-shoes, womens-watches

Detalhe por ID: https://dummyjson.com/products/{id}


07) Fluxo do app

Login (simulado: validação básica de e-mail/senha).

Abas: Masculino / Feminino.

Lista por categoria (carregando/erro/atualizar puxando para baixo).

Detalhes do produto (imagem, nome, descrição, preço, desconto).

Logout ( volta ao Login).
