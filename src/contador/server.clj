(ns contador.server
  (:require
    [clojure.string :as str]
    [ring.adapter.jetty :as jetty]
    [ring.util.response :as resp]
    [ring.middleware.params :refer [wrap-params]]
    [ring.util.codec :as codec]
    [datomic.client.api :as d])
  (:import [java.util Date]
           [java.time Instant])
  (:gen-class))

;; --- Datomic Local -------------------------------------------------
(def client
  (d/client {:server-type :datomic-local
             :system "dev"}))

(def db-name "contador")

(defn ensure-db! []
  (when-not (some #{db-name} (d/list-databases client {}))
    (println "[datomic] criando database:" db-name)
    (d/create-database client {:db-name db-name})))

(defn conn [] (d/connect client {:db-name db-name}))

(def schema
  [;; contador
   {:db/ident :counter/id
    :db/valueType :db.type/string
    :db/cardinality :db.cardinality/one
    :db/unique :db.unique/identity}
   {:db/ident :counter/value
    :db/valueType :db.type/long
    :db/cardinality :db.cardinality/one}

   ;; histórico (salvo ao zerar)
   {:db/ident :history/value
    :db/valueType :db.type/long
    :db/cardinality :db.cardinality/one}
   {:db/ident :history/ts
    :db/valueType :db.type/instant
    :db/cardinality :db.cardinality/one}])

(defn q1 [query db] (ffirst (d/q query db)))

(defn ensure-schema-and-seed! [c]
  (d/transact c {:tx-data schema})
  (let [db (d/db c)
        exists? (boolean (q1 '[:find ?e :where [?e :counter/id "principal"]] db))]
    (when-not exists?
      (println "[datomic] inserindo contador inicial")
      (d/transact c {:tx-data [{:counter/id "principal" :counter/value 0}]}))))

(defn read-value [db]
  (or (q1 '[:find ?v
            :where
            [?e :counter/id "principal"]
            [?e :counter/value ?v]]
          db)
      0))

(defn inc-by! [c n]
  (let [db (d/db c)
        cur (read-value db)
        newv (+ cur n)]
    (d/transact c {:tx-data [[:db/add [:counter/id "principal"] :counter/value newv]]})
    newv))

(defn add-history! [c v]
  (d/transact c {:tx-data [{:history/value v
                            :history/ts (Date.)}]}))

(defn read-history
  "Retorna coleção de maps {:value long :ts java.util.Date}, ordenados do mais recente para o mais antigo. Limite default 20."
  ([db] (read-history db 20))
  ([db limit]
   (let [tuples (d/q '[:find ?v ?ts
                       :where
                       [?e :history/value ?v]
                       [?e :history/ts ?ts]]
                     db)]
     (->> tuples
          (sort-by second #(compare %2 %1)) ; desc por ts
          (take limit)
          (map (fn [[v ts]] {:value v :ts ts}))
          (vec)))))

;; --- HTTP helpers --------------------------------------------------
(defn text [status body]
  (-> (resp/response (str body))
      (resp/status status)
      (resp/content-type "text/plain; charset=utf-8")))

(defn inst->iso ^String [^Date d]
  (str (Instant/ofEpochMilli (.getTime d))))

(defn state-json-body [value history]
  ;; Monta um JSON minimalista seguro (números + ISO-8601)
  (let [items (->> history
                   (map (fn [{:keys [value ts]}]
                          (str "{\"value\":" (long value)
                               ",\"ts\":\"" (inst->iso ts) "\"}")))
                   (str/join ","))]
    (str "{\"value\":" (long value) ",\"history\":[" items "]}")))

(defn ok-json-state [value history]
  (-> (resp/response (state-json-body value history))
      (resp/content-type "application/json; charset=utf-8")))

(defn parse-long-safe [s]
  (when (and s (not (str/blank? s)))
    (try (Long/parseLong (str s))
         (catch NumberFormatException _ ::invalid))))

(defn pick [req k]
  (or (get-in req [:params k])
      (get-in req [:params (name k)])
      (get-in req [:query-params k])
      (get-in req [:query-params (name k)])
      (some-> (:query-string req) codec/form-decode (get (name k)))))

;; --- Router --------------------------------------------------------
(defn route [{:keys [uri request-method] :as req}]
  (try
    (ensure-db!)
    (let [c  (conn)
          _  (ensure-schema-and-seed! c)
          db (d/db c)]
      (cond
        ;; NOVO: estado completo (valor + histórico)
        (and (= uri "/api/state") (= request-method :get))
        (ok-json-state (read-value db) (read-history db))

        ;; incrementar (+1 por default se não enviado)
        (and (= uri "/api/inc") (= request-method :post))
        (let [by (or (parse-long-safe (pick req :by)) 1)]
          (if (= by ::invalid)
            (text 400 "parâmetro inválido: by\n")
            (ok-json-state (inc-by! c by) (read-history (d/db c)))))

        ;; zerar: salva histórico do valor atual e zera
        (and (= uri "/api/reset") (= request-method :post))
        (let [v (read-value db)]
          (add-history! c v)
          (inc-by! c (- v))  ; soma negativo -> vai para 0
          (ok-json-state 0 (read-history (d/db c))))

        ;; servir página e assets
        (= uri "/")
        (-> (resp/resource-response "public/index.html")
            (resp/content-type "text/html; charset=utf-8"))

        (str/starts-with? uri "/js/")
        (resp/resource-response (str "public" uri))

        (= uri "/styles.css")
        (-> (resp/resource-response "public/styles.css")
            (resp/content-type "text/css; charset=utf-8"))

        ;; fallback: rota antiga textual (opcional)
        :else
        (text 404 "Not found\n")))
    (catch Throwable t
      (println "=== ERRO no handler =================================")
      (.printStackTrace t)
      (println "=====================================================")
      (text 500 "erro interno (veja o console para detalhes)\n"))))

(def app
  (wrap-params route))

(defn -main [& _]
  (println "Servidor em http://localhost:3000 …")
  (jetty/run-jetty #'app {:port 3000 :join? true}))

