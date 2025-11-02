# Contador — Clojure + Datomic + Reagent

Aplicação full-stack minimalista para demonstração técnica.

- **Backend:** Clojure (Ring/Jetty) com Datomic Local (persistência)  
- **Frontend:** ClojureScript (Reagent/React) com Shadow-CLJS
- **Funcionalidades:**
  - Exibe automaticamente o valor atual do contador;
  - **Incrementar (+1)**;
  - **Zerar** (salva o valor atual no histórico com timestamp e redefine para 0);
  - Histórico listado abaixo dos botões.

---

## Requisitos

- **Java 11+** (recomendado JDK 17)
- **Clojure CLI** (`clj`)
- **Datomic Local** via Maven (`com.datomic/local`)
- **Node.js + npm** (para o frontend com Reagent/Shadow)  

### Configuração mínima do Datomic Local (uma vez)

Crie um diretório de dados e a configuração local:

```bash
mkdir -p "$HOME/datomic-data"
cat > ~/.datomic/local.edn <<'EOF'
{:storage-dir "/home/SEU_USUARIO/datomic-data"}
EOF
```

> [!IMPORTANT]
> Ajuste o caminho de `:storage-dir` para o seu ambiente.

---

## Como executar (desenvolvimento)

Abra dois terminais na raiz do projeto.

### 1) Backend (API + Jetty)

```bash
clj -M:run
# Servidor em http://localhost:3000
```

### 2) Frontend (Shadow-CLJS)

Instale as dependências (apenas na 1ª vez):

```bash
npm install
npm install --save-dev shadow-cljs
npm install react react-dom
```

Inicie o build em modo watch:

```bash
npx shadow-cljs watch app
```

Acesse no navegador: **http://localhost:3000**

---

## Endpoints (teste rápido)

```bash
# Estado atual (valor + histórico)
curl -s http://localhost:3000/api/state

# Incrementar (+1)
curl -s -X POST http://localhost:3000/api/inc

# Zerar (salva valor atual no histórico e volta a 0)
curl -s -X POST http://localhost:3000/api/reset
```

---

## Build de produção do frontend

```bash
npx shadow-cljs release app
# Artefatos gerados em: resources/public/js
```

---

**Feitos por Marina Agostini Galdi**
