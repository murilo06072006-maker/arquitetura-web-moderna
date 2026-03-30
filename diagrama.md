# 📐 Diagrama Detalhado — Fluxo da Loja Virtual

## Fluxo de uma Compra Completa

```
1. Usuário acessa a URL da loja
       ↓
2. DNS resolve → CDN verifica cache
   ├── Cache HIT  → entrega HTML/CSS/JS imediatamente
   └── Cache MISS → busca no servidor de origem
       ↓
3. Browser renderiza o Frontend (HTML5 semântico)
   ├── <header>, <main>, <section>, <article>, <footer>
   └── JavaScript inicia conexão WebSocket com servidor
       ↓
4. Usuário pesquisa: "tênis de corrida"
   → Frontend envia GET /api/produtos?q=tenis+corrida
   → Microserviço Catálogo executa SPARQL no triplestore RDF
   → Retorna produtos com dados semânticos
       ↓
5. Usuário adiciona produto ao carrinho
   → POST /api/carrinho
   → Microserviço Pedidos registra item
   → WebSocket dispara para todos: "Estoque reduziu para 3 unidades"
       ↓
6. Usuário finaliza compra
   → POST /api/pagamento
   → Microserviço Pagamentos chama Gateway externo
   → OAuth 2.0 autentica a operação
   → WAF monitora toda a requisição contra injeções/ataques
       ↓
7. Pedido confirmado
   → Serverless Function (AWS Lambda) ativa
   → Analisa histórico → gera lista de recomendações
   → Atualiza vitrine personalizada do usuário (Data-Driven)
```

## Comunicação entre Microserviços

```
[ Catálogo ] ←──REST──→ [ Pedidos ] ←──REST──→ [ Pagamentos ]
     │                       │
     ▼                       ▼
[ RDF Triplestore ]    [ Banco Relacional ]
[ SPARQL Engine  ]    [ (PostgreSQL) ]
```

## Resumo dos Protocolos

| Situação | Protocolo usado |
|---|---|
| Carregar a página | HTTP/2 via CDN |
| Buscar produtos | REST (HTTP GET) |
| Notificação de estoque | WebSocket |
| Login do usuário | OAuth 2.0 (HTTPS) |
| Busca semântica avançada | SPARQL sobre RDF |
| Recomendação personalizada | Serverless (Lambda) |
