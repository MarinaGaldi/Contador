goog.provide('frontend.core');
if((typeof frontend !== 'undefined') && (typeof frontend.core !== 'undefined') && (typeof frontend.core.state !== 'undefined')){
} else {
frontend.core.state = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"value","value",305978217),null,new cljs.core.Keyword(null,"history","history",-247395220),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),null], null));
}
frontend.core.fetch_json = (function frontend$core$fetch_json(method,url){
return fetch(url,({"method": clojure.string.upper_case(cljs.core.name(method))})).then((function (res){
if(cljs.core.truth_(res.ok)){
return res.json();
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("HTTP error",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),res.status], null));
}
})).catch((function (e){
throw e;
}));
});
frontend.core.load_state_BANG_ = (function frontend$core$load_state_BANG_(){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(frontend.core.state,cljs.core.assoc,new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null], 0));

return frontend.core.fetch_json(new cljs.core.Keyword(null,"get","get",1683182755),"/api/state").then((function (obj){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(frontend.core.state,cljs.core.assoc,new cljs.core.Keyword(null,"value","value",305978217),obj.value,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"history","history",-247395220),cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(obj.history,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], 0));
})).catch((function (e){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(frontend.core.state,cljs.core.assoc,new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.str.cljs$core$IFn$_invoke$arity$1(e),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], 0));
}));
});
frontend.core.inc_BANG_ = (function frontend$core$inc_BANG_(){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(frontend.core.state,cljs.core.assoc,new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null], 0));

return frontend.core.fetch_json(new cljs.core.Keyword(null,"post","post",269697687),"/api/inc").then((function (obj){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(frontend.core.state,cljs.core.assoc,new cljs.core.Keyword(null,"value","value",305978217),obj.value,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"history","history",-247395220),cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(obj.history,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], 0));
})).catch((function (e){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(frontend.core.state,cljs.core.assoc,new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.str.cljs$core$IFn$_invoke$arity$1(e),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], 0));
}));
});
frontend.core.reset_counter_BANG_ = (function frontend$core$reset_counter_BANG_(){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(frontend.core.state,cljs.core.assoc,new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null], 0));

return frontend.core.fetch_json(new cljs.core.Keyword(null,"post","post",269697687),"/api/reset").then((function (obj){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(frontend.core.state,cljs.core.assoc,new cljs.core.Keyword(null,"value","value",305978217),obj.value,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"history","history",-247395220),cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(obj.history,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0)),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], 0));
})).catch((function (e){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(frontend.core.state,cljs.core.assoc,new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.str.cljs$core$IFn$_invoke$arity$1(e),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"loading?","loading?",1905707049),false], 0));
}));
});
frontend.core.fmt_ts = (function frontend$core$fmt_ts(s){
var G__28432 = s;
var G__28432__$1 = (((G__28432 == null))?null:clojure.string.replace(G__28432,"T"," "));
if((G__28432__$1 == null)){
return null;
} else {
return clojure.string.replace(G__28432__$1,"Z","");
}
});
frontend.core.history_view = (function frontend$core$history_view(items){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.history","div.history",1357424362),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),"Hist\u00F3rico (\u00FAltimos)"], null),((cljs.core.seq(items))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ul","ul",-1349521403),(function (){var iter__5480__auto__ = (function frontend$core$history_view_$_iter__28433(s__28434){
return (new cljs.core.LazySeq(null,(function (){
var s__28434__$1 = s__28434;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__28434__$1);
if(temp__5804__auto__){
var s__28434__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__28434__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__28434__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__28436 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__28435 = (0);
while(true){
if((i__28435 < size__5479__auto__)){
var map__28437 = cljs.core._nth(c__5478__auto__,i__28435);
var map__28437__$1 = cljs.core.__destructure_map(map__28437);
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28437__$1,new cljs.core.Keyword(null,"value","value",305978217));
var ts = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28437__$1,new cljs.core.Keyword(null,"ts","ts",1617209904));
cljs.core.chunk_append(b__28436,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span.v","span.v",-2106418320),cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)], null)," \u2014 ",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span.ts","span.ts",-1540468666),frontend.core.fmt_ts(ts)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(ts),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)].join('')], null)));

var G__28440 = (i__28435 + (1));
i__28435 = G__28440;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__28436),frontend$core$history_view_$_iter__28433(cljs.core.chunk_rest(s__28434__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__28436),null);
}
} else {
var map__28438 = cljs.core.first(s__28434__$2);
var map__28438__$1 = cljs.core.__destructure_map(map__28438);
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28438__$1,new cljs.core.Keyword(null,"value","value",305978217));
var ts = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28438__$1,new cljs.core.Keyword(null,"ts","ts",1617209904));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span.v","span.v",-2106418320),cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)], null)," \u2014 ",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span.ts","span.ts",-1540468666),frontend.core.fmt_ts(ts)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(ts),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)].join('')], null)),frontend$core$history_view_$_iter__28433(cljs.core.rest(s__28434__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(items);
})()], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p.empty","p.empty",-231343869),"Sem registros ainda."], null))], null);
});
frontend.core.app = (function frontend$core$app(){
var map__28439 = cljs.core.deref(frontend.core.state);
var map__28439__$1 = cljs.core.__destructure_map(map__28439);
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28439__$1,new cljs.core.Keyword(null,"value","value",305978217));
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28439__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28439__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var history__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28439__$1,new cljs.core.Keyword(null,"history","history",-247395220));
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.container","div.container",72419955),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),"Contador"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p.value","p.value",429032929),((typeof value === 'number')?["Valor atual: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)].join(''):"Carregando\u2026")], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.buttons","div.buttons",-536342249),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button.btn","button.btn",-661984613),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return frontend.core.inc_BANG_();
}),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(function (){var or__5002__auto__ = loading_QMARK_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (!(typeof value === 'number'));
}
})()], null),"Incrementar"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button.btn.reset","button.btn.reset",-1658887175),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return frontend.core.reset_counter_BANG_();
}),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(function (){var or__5002__auto__ = loading_QMARK_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (!(typeof value === 'number'));
}
})()], null),"Zerar"], null)], null),(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pre.error","pre.error",956775623),["Erro: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(error)].join('')], null):null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [frontend.core.history_view,history__$1], null)], null);
});
if((typeof frontend !== 'undefined') && (typeof frontend.core !== 'undefined') && (typeof frontend.core.root_STAR_ !== 'undefined')){
} else {
frontend.core.root_STAR_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
frontend.core.mount_BANG_ = (function frontend$core$mount_BANG_(){
var el = document.getElementById("app");
if(cljs.core.truth_(el)){
var temp__5802__auto__ = cljs.core.deref(frontend.core.root_STAR_);
if(cljs.core.truth_(temp__5802__auto__)){
var root = temp__5802__auto__;
return reagent.dom.client.render.cljs$core$IFn$_invoke$arity$2(root,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [frontend.core.app], null));
} else {
var root = reagent.dom.client.create_root(el);
cljs.core.reset_BANG_(frontend.core.root_STAR_,root);

return reagent.dom.client.render.cljs$core$IFn$_invoke$arity$2(root,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [frontend.core.app], null));
}
} else {
return null;
}
});
frontend.core.init = (function frontend$core$init(){
frontend.core.mount_BANG_();

return frontend.core.load_state_BANG_();
});
goog.exportSymbol('frontend.core.init', frontend.core.init);
frontend.core.reload_BANG_ = (function frontend$core$reload_BANG_(){
return frontend.core.mount_BANG_();
});

//# sourceMappingURL=frontend.core.js.map
