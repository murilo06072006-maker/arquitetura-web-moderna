# 🏗️ Arquitetura Web Moderna — Loja Virtual

> **Atividade — Prof. Eleniny Cunha**  
> Disciplina: A Saga da Web: Da Semântica às Arquiteturas Modernosas

---

## 🎯 Sistema Escolhido: Loja Virtual (E-commerce)

O sistema modelado é uma **loja virtual completa**, com frontend, backend, notificações em tempo real, CDN para entrega de assets e estratégia de dados orientada a microserviços.

---

## 🧱 Visão Geral da Arquitetura

```
[ Usuário / Browser ]
        │
        ▼
[ CDN (Cloudflare / AWS CloudFront) ]
  ├── Assets estáticos (imagens, CSS, JS)
  └── Cache global distribuído
        │
        ▼
[ Frontend — HTML5 + JS (SPA) ]
  ├── Tags semânticas HTML5 (header, main, section, article)
  ├── WebSockets → notificações de estoque em tempo real
  └── REST API → consultas de produtos e pedidos
        │
  ┌─────┴──────────────────┐
  ▼                        ▼
[ Microserviço:        [ Microserviço:
  Catálogo ]             Pedidos & Pagamentos ]
  └── RDF/OWL             └── Eventos via WebSockets
      (semântica             └── Integração com gateway
       dos produtos)              de pagamento
        │
        ▼
[ Banco de Dados + Camada Semântica ]
  ├── RDF Triplestore (dados de produto com semântica)
  ├── SPARQL para buscas inteligentes
  └── Data-driven: perfil do usuário → recomendações
        │
        ▼
[ Serverless Functions — AWS Lambda ]
  └── Recomendações personalizadas (IA/ML)
```

---

## 🔌 Tecnologias Utilizadas

| Camada | Tecnologia | Por quê? |
|---|---|---|
| Frontend | HTML5 semântico + JS | SEO, acessibilidade e velocidade |
| Comunicação tempo real | WebSockets | Notificações de estoque ao vivo |
| Distribuição de conteúdo | CDN (CloudFront) | Velocidade global e resistência a ataques |
| Backend | Microserviços REST | Escalabilidade independente por domínio |
| Semântica dos dados | RDF + OWL + SPARQL | Máquinas entendem os produtos (ex: categoria, atributos) |
| Computação sob demanda | Serverless (AWS Lambda) | Paga só quando usa, ideal pra recomendações |
| Segurança | OAuth 2.0 + Firewall (WAF) | Login seguro e proteção contra ataques DDoS |
| Privacidade | LGPD + Criptografia | Conformidade legal e proteção dos dados do cliente |

---

## ⚡ WebSockets — Como funcionam na Loja

Quando um produto está acabando, o servidor envia uma mensagem em tempo real para todos os navegadores conectados:

```
Servidor ──WebSocket──▶ Browser do Cliente
"Apenas 2 unidades do produto X restantes!"
```

Isso é diferente do HTTP tradicional, onde o cliente teria que ficar perguntando repetidamente ao servidor se algo mudou (modelo *polling*). Com WebSockets, a conversa é **bidirecional e contínua**.

---

## 🌍 CDN — Por que é indispensável

A CDN distribui cópias dos arquivos estáticos (imagens de produto, CSS, JS) em servidores pelo mundo. Quando um usuário no Amazonas acessa a loja, ele recebe os arquivos do servidor mais próximo — não do servidor central nos EUA. Resultado: **menos latência, mais velocidade e proteção contra DDoS**.

---

## 🧠 Estratégia de Dados (Data-Driven)

- Cada produto é descrito em **RDF** com atributos semânticos (marca, categoria, compatibilidade).
- O motor de busca usa **SPARQL** para responder perguntas como: *"Mostre todos os tênis de corrida menores que R$300"*.
- As compras do usuário alimentam um modelo de **recomendação Serverless** que personaliza a vitrine.

---

## 🔐 Cibersegurança

- **OAuth 2.0**: login com Google/Facebook de forma segura, sem armazenar senhas.
- **WAF (Web Application Firewall)**: bloqueia tentativas de SQL Injection e DDoS.
- **LGPD**: dados do usuário são coletados com consentimento explícito e podem ser excluídos a qualquer momento.

---

## 📊 Linha do Tempo da Web aplicada ao Sistema

| Versão | Aplicação na Loja Virtual |
|---|---|
| Web 1.0 | Catálogo estático, sem interação |
| Web 2.0 | Avaliações, comentários, wishlists |
| Web 3.0 | Dados semânticos com RDF/OWL, busca inteligente |
| Web 4.0 | Recomendações com IA, IoT (ex: geladeira pedindo reposição automática) |

---

## 📁 Estrutura do Repositório

```
arquitetura-web-moderna/
├── README.md          ← Documentação principal da arquitetura
├── diagrama.md        ← Diagrama textual detalhado do fluxo
└── exemplos/
    ├── rdf-produto.xml     ← Exemplo de produto descrito em RDF
    └── websocket-demo.js   ← Exemplo de WebSocket no frontend
```

---

*Murilo de Oliveira Menezes — Ciência da Computação / FAPAN (UNIP)*
