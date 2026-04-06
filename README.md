# Movie Recommendation Microservices App

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat&logo=nestjs&logoColor=white)
![Kafka](https://img.shields.io/badge/Kafka-231F20?style=flat&logo=apachekafka&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=flat&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat&logo=redis&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=nextdotjs&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)

> Projet personnel en cours de développement

## 1. Contexte & Objectif

Cette application est un **système de recommandation de films** basé sur une **architecture microservices conteneurisée**.

### Objectifs techniques

Explorer en conditions réelles :

- Communication asynchrone via bus de messages (Kafka)
- Cohérence distribuée avec le **pattern SAGA**
- Recherche sémantique via **vector search**
- Mise en cache applicative
- Intégration LLM dans une architecture distribuée

Ce projet prolonge une expérience en intégration API multi-systèmes.

---

## 🧱 2. Stack technique

| Technologie               | Rôle                                           |
| ------------------------- | ---------------------------------------------- |
| **Next.js 15**            | Frontend (RSC + Client)                        |
| **NestJS**                | API Gateway                                    |
| **Kafka (KRaft)**         | Bus de messages                                |
| **Redis**                 | Cache applicatif                               |
| **PostgreSQL + pgvector** | Base relationnelle + vectorielle               |
| **Ollama (phi3:mini)**    | Commenté trop lourd pour le système + inadapté |
| **LLM via appels API**    | meilleure solution en cours d'exploration      |

---

## 3. Fonctionnalités (cibles)

- Recherche de films via prompt utilisateur
- Enrichissement des résultats via LLM
- Gestion des favoris par catégorie dans un second temps
- Historique des recherches
- Optimisation via cache Redis

---

## 4. État actuel du projet

### Implémenté

- Docker Compose fonctionnel et automatisé pour injection des films initiaux dans PGVector:
- PostgreSQL + pgvector
- dossiers et structure implémentés
- Pipeline d’indexation vectorielle opérationnel
- Schéma Prisma défini et injecté automatiquement
- Diagramme d’architecture réalisé
- Infrastructure LLM (désactivée pour le moment)

### En attente

- Activation LLM (contrainte mémoire locale)
- Implémentation du cache Redis
- Kafka (KRaft)
- NestJS avec l'api gateway complète
- Next.js

---

## 5. Architecture des services

### Frontend (Next.js) (en cours)

- Interface utilisateur
- Prompt de recherche
- Gestion des favoris
- Historique

---

### API Gateway (NestJS) (en cours)

- Point d’entrée unique (HTTP)
- Orchestration via Kafka (SAGA)
- Authentification JWT
- Validation des données

---

### Kafka (KRaft) (en cours)

- Bus de messages asynchrone
- Communication inter-services
- Gestion des événements métier
- Mode KRaft (sans Zookeeper)

---

### Redis (en cours)

- Cache applicatif
- Évite les appels redondants :
- LLM
- Requêtes vectorielles

---

### PostgreSQL + pgvector (effectué)

- Stockage relationnel + vectoriel
- Similarité cosinus native en SQL
- Embeddings dimension 384

---

### LLM (Ollama - phi3:mini) (désactivé)

- Génération de recommandations
- Infrastructure prête
- Désactivé (RAM insuffisante en local)

---

## 6. Choix d’architecture

### 6.1 Pattern SAGA (Kafka)

- Orchestration via API Gateway
- Chaque étape = événement Kafka
- En cas d’échec → rollback via événements compensatoires

---

### 6.2 Recherche vectorielle

- Modèle utilisé : `all-MiniLM-L6-v2`
- Embeddings (384 dimensions)
- Données encodées :
  - Tags
  - Genres
  - Synopsis (TMDb)
  - Mots-clés

- Stockage : PostgreSQL (pgvector)
- Calcul : similarité cosinus en SQL

---

### 6.3 Cache Redis

- Objectif :
  - Éviter recalcul LLM
  - Éviter requêtes vectorielles répétées

- Fonctionnement prévu :
  - Cache basé sur le prompt utilisateur

---

## 7. Modélisation des données (Prisma)

### User

- `id`
- `name`
- `password`

Authentification + relation avec History

---

### History

- `id`
- `request_text`
- `id_vecteur`
- `id_category`
- `id_user`

Trace des recherches utilisateur

---

### MovieVector

- `id`
- `title`
- `tags`
- `embedding (vector 384)`

Film indexé + recherche sémantique

---

### Category

- `id`
- `name`

Créée dynamiquement via LLM mais cette fonctionnalité sera réalisée dans un second temps

---

## 8. Infrastructure Docker

### Choix techniques

- Kafka en mode **KRaft** (sans Zookeeper)
- Redis pour le cache
- Prisma auto-migrate au démarrage
- Attente PostgreSQL via `pg_isready`
- Limite mémoire frontend :
  ```yaml
  mem_limit: 4g
  ```

## Littérature

0 - protocoles :
👉 WebSocket – communication bidirectionnelle en temps réel
https://fr.wikipedia.org/wiki/WebSocket

👉 Pub/Sub & message brokers – pattern clé pour Kafka
https://en.wikipedia.org/wiki/Publish%E2%80%93subscribe_pattern

👉 GRPC
https://docs.nest-js.fr/microservices/grpc?utm_source=chatgpt.com

🧱 1️⃣ NestJS — création d’une API Gateway + logique microservices (Kafka, LLM)
🎯 NestJS documentation officielle

Guide API REST, modules, contrôleurs, providers — base solide pour une API Gateway
👉 https://docs.nestjs.com/
(documentation officielle)

📡 Microservices & transport Kafka (transport layer)

NestJS microservices & Kafka intégration (producteur/consommateur)
👉 https://docs.nestjs.com/microservices/kafka

Ta phrase est correcte : l’API Gateway expose les endpoints HTTP et communique avec les services via events/messages, p. ex. Kafka, Redis ou HTTP direct.

🧠 2️⃣ NestJS + Kafka — event‑driven workflows & gestion d’événements
📘 NestJS microservices + Kafka (patterns & options)

Comment configurer un client Kafka, produire et consommer des messages
👉 https://docs.nestjs.com/microservices/kafka

📙 Tutoriel pratique intégration Kafka + NestJS

Introduction pratique (non officiel mais concret)
👉 https://www.telerik.com/blogs/how-to-integrate-kafka-nestjs-event-driven-microservices

🐘 3️⃣ PostgreSQL — stockage des vecteurs avec pgvector
📌 pgvector extension (GitHub)

Extension officielle PostgreSQL pour vecteurs
👉 https://github.com/pgvector/pgvector

📘 Supabase docs — pgvector (concept & API)

Présentation / guide d’installation simple
👉 https://supabase.com/docs/guides/database/extensions/pgvector

📙 pgvector tutorial (intégration vector search)

Tutoriel complet pour utiliser pgvector pour recherche AI
👉 https://www.datacamp.com/tutorial/pgvector-tutorial

🤖 4️⃣ Gestion des requêtes LLM + stockage vecteurs via API Gateway

⚠️ Il n’existe pas une seule doc officielle couvrant exactement cette orchestrations complète, mais tu peux combiner ces ressources :

📘 NestJS + Base de données

Documentation Base de données NestJS (Prisma/TypeORM)
👉 https://docs.nestjs.com/techniques/database

📗 Exemple RAG + vector store intégration (LangChain + pgvector)

Même si ce n’est pas purement NestJS, c’est un bon modèle architectural :
👉 https://docs.langchain.com/oss/javascript/integrations/vectorstores/pgvector

Ce type d’intégration illustre la logique embedding → vector store → query → LLM que tu veux implémenter dans Nest.

🧠 5️⃣ Redis cache — stockage & interrogation des résultats
📘 NestJS cache (with Redis)

Cache interne à Nest et intégration avec Redis cache‑manager
👉 https://docs.nestjs.com/techniques/caching

📌 Bonus & ressources avancées
🧠 Redis pour AI / cache sémantique

Redis documentation pour AI & vector caches (utile si tu changes d’avis)
👉 https://redis.io/docs/latest/integrate/redis-ai-libraries/

🧠 LangChain vector store concepts (optionnel)

Intégration avec vecteur stores (Redis, pgvector)
👉 https://docs.langchain.com/oss/javascript/integrations/vectorstores/redis

- pour commencer je voulais faire l'interface statique nextjs - ensuite installer prisma dans nextjs ainsi que le schéma bdd / dis moi si il est ok : User : id, name, password History: id, request_text, request_vector, id_category, id_user Category: id, name yes I want to generate request groups from vectors along all request in History entity, is it easy, will my model give me vectors to group requests, summarize info from request and group similar requests together in category entity

- create seed user for prisma in nestjs
- create authentication in nestjs but at the end when I managed to create a full flow
- create a request to llm from gateway by creating a service llm in nestjs
- get answer, store it in postgre
- store answer in redis as well
- once this works I want to add kafka messaging by creating services : LLMKafkaMessage PostgreKafkaMessage RedisKafkaMessage If answers correct then process postgre and redis populating if not rollback if needed
