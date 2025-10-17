(ns frontend.core
  (:require [reagent.core :as r]
            [reagent.dom.client :as rdom]
            [clojure.string :as str]))

(defonce state (r/atom {:value nil :history [] :loading? false :error nil}))

(defn fetch-json [method url]
  (-> (js/fetch url #js {:method (str/upper-case (name method))})
      (.then (fn [res]
               (if (.-ok res)
                 (.json res)
                 (throw (ex-info "HTTP error" {:status (.-status res)})))))
      (.catch (fn [e] (throw e)))))

(defn load-state! []
  (swap! state assoc :loading? true :error nil)
  (-> (fetch-json :get "/api/state")
      (.then (fn [obj]
               (swap! state assoc
                      :value (.-value obj)
                      :history (js->clj (.-history obj) :keywordize-keys true)
                      :loading? false)))
      (.catch (fn [e]
                (swap! state assoc :error (str e) :loading? false)))))

(defn inc! []
  (swap! state assoc :loading? true :error nil)
  (-> (fetch-json :post "/api/inc")
      (.then (fn [obj]
               (swap! state assoc
                      :value (.-value obj)
                      :history (js->clj (.-history obj) :keywordize-keys true)
                      :loading? false)))
      (.catch (fn [e]
                (swap! state assoc :error (str e) :loading? false)))))

;; renomeada para não colidir com cljs.core/reset!
(defn reset-counter! []
  (swap! state assoc :loading? true :error nil)
  (-> (fetch-json :post "/api/reset")
      (.then (fn [obj]
               (swap! state assoc
                      :value (.-value obj)
                      :history (js->clj (.-history obj) :keywordize-keys true)
                      :loading? false)))
      (.catch (fn [e]
                (swap! state assoc :error (str e) :loading? false)))))

(defn fmt-ts [s]
  (some-> s (str/replace "T" " ") (str/replace "Z" "")))

(defn history-view [items]
  [:div.history
   [:h2 "Histórico (últimos)"]
   (if (seq items)
     [:ul
      (for [{:keys [value ts]} items]
        ^{:key (str ts "-" value)}
        [:li [:span.v (str value)]
             " — "
             [:span.ts (fmt-ts ts)]])]
     [:p.empty "Sem registros ainda."])])

(defn app []
  (let [{:keys [value loading? error history]} @state]
    [:div.container
     [:h1 "Contador"]
     [:p.value (if (number? value)
                 (str "Valor atual: " value)
                 "Carregando…")]
     [:div.buttons
      [:button.btn {:on-click #(inc!) :disabled (or loading? (not (number? value)))}
       "Incrementar"]
      [:button.btn.reset {:on-click #(reset-counter!) :disabled (or loading? (not (number? value)))}
       "Zerar"]]
     (when error
       [:pre.error (str "Erro: " error)])
     [history-view history]]))

;; ------ mount ------
(defonce root* (atom nil))

(defn mount! []
  (let [el (.getElementById js/document "app")]
    (when el
      (if-let [root @root*]
        (rdom/render root [app])
        (let [root (rdom/create-root el)]
          (reset! root* root)         ;; <- isto agora é cljs.core/reset! (ok)
          (rdom/render root [app]))))))

(defn ^:export init []
  (mount!)
  (load-state!))

(defn ^:dev/after-load reload! [] (mount!))

