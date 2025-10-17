goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___38144 = arguments.length;
var i__5727__auto___38145 = (0);
while(true){
if((i__5727__auto___38145 < len__5726__auto___38144)){
args__5732__auto__.push((arguments[i__5727__auto___38145]));

var G__38146 = (i__5727__auto___38145 + (1));
i__5727__auto___38145 = G__38146;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic = (function (msg,args){
if(shadow.cljs.devtools.client.env.log){
if(cljs.core.seq(shadow.cljs.devtools.client.env.log_style)){
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [["%cshadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join(''),shadow.cljs.devtools.client.env.log_style], null),args)));
} else {
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [["shadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join('')], null),args)));
}
} else {
return null;
}
}));

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq37702){
var G__37703 = cljs.core.first(seq37702);
var seq37702__$1 = cljs.core.next(seq37702);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__37703,seq37702__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__37706 = cljs.core.seq(sources);
var chunk__37707 = null;
var count__37708 = (0);
var i__37709 = (0);
while(true){
if((i__37709 < count__37708)){
var map__37714 = chunk__37707.cljs$core$IIndexed$_nth$arity$2(null, i__37709);
var map__37714__$1 = cljs.core.__destructure_map(map__37714);
var src = map__37714__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37714__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37714__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37714__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37714__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e37715){var e_38150 = e37715;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_38150);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_38150.message)].join('')));
}

var G__38152 = seq__37706;
var G__38153 = chunk__37707;
var G__38154 = count__37708;
var G__38155 = (i__37709 + (1));
seq__37706 = G__38152;
chunk__37707 = G__38153;
count__37708 = G__38154;
i__37709 = G__38155;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__37706);
if(temp__5804__auto__){
var seq__37706__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__37706__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__37706__$1);
var G__38156 = cljs.core.chunk_rest(seq__37706__$1);
var G__38157 = c__5525__auto__;
var G__38158 = cljs.core.count(c__5525__auto__);
var G__38159 = (0);
seq__37706 = G__38156;
chunk__37707 = G__38157;
count__37708 = G__38158;
i__37709 = G__38159;
continue;
} else {
var map__37719 = cljs.core.first(seq__37706__$1);
var map__37719__$1 = cljs.core.__destructure_map(map__37719);
var src = map__37719__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37719__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37719__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37719__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37719__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e37721){var e_38160 = e37721;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_38160);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_38160.message)].join('')));
}

var G__38161 = cljs.core.next(seq__37706__$1);
var G__38162 = null;
var G__38163 = (0);
var G__38164 = (0);
seq__37706 = G__38161;
chunk__37707 = G__38162;
count__37708 = G__38163;
i__37709 = G__38164;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.do_js_reload = (function shadow$cljs$devtools$client$browser$do_js_reload(msg,sources,complete_fn,failure_fn){
return shadow.cljs.devtools.client.env.do_js_reload.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(msg,new cljs.core.Keyword(null,"log-missing-fn","log-missing-fn",732676765),(function (fn_sym){
return null;
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"log-call-async","log-call-async",183826192),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call async ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
}),new cljs.core.Keyword(null,"log-call","log-call",412404391),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
})], 0)),(function (){
return shadow.cljs.devtools.client.browser.do_js_load(sources);
}),complete_fn,failure_fn);
});
/**
 * when (require '["some-str" :as x]) is done at the REPL we need to manually call the shadow.js.require for it
 * since the file only adds the shadow$provide. only need to do this for shadow-js.
 */
shadow.cljs.devtools.client.browser.do_js_requires = (function shadow$cljs$devtools$client$browser$do_js_requires(js_requires){
var seq__37724 = cljs.core.seq(js_requires);
var chunk__37725 = null;
var count__37726 = (0);
var i__37727 = (0);
while(true){
if((i__37727 < count__37726)){
var js_ns = chunk__37725.cljs$core$IIndexed$_nth$arity$2(null, i__37727);
var require_str_38166 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_38166);


var G__38167 = seq__37724;
var G__38168 = chunk__37725;
var G__38169 = count__37726;
var G__38170 = (i__37727 + (1));
seq__37724 = G__38167;
chunk__37725 = G__38168;
count__37726 = G__38169;
i__37727 = G__38170;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__37724);
if(temp__5804__auto__){
var seq__37724__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__37724__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__37724__$1);
var G__38171 = cljs.core.chunk_rest(seq__37724__$1);
var G__38172 = c__5525__auto__;
var G__38173 = cljs.core.count(c__5525__auto__);
var G__38174 = (0);
seq__37724 = G__38171;
chunk__37725 = G__38172;
count__37726 = G__38173;
i__37727 = G__38174;
continue;
} else {
var js_ns = cljs.core.first(seq__37724__$1);
var require_str_38175 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_38175);


var G__38176 = cljs.core.next(seq__37724__$1);
var G__38177 = null;
var G__38178 = (0);
var G__38179 = (0);
seq__37724 = G__38176;
chunk__37725 = G__38177;
count__37726 = G__38178;
i__37727 = G__38179;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__37729){
var map__37730 = p__37729;
var map__37730__$1 = cljs.core.__destructure_map(map__37730);
var msg = map__37730__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37730__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37730__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__37731(s__37732){
return (new cljs.core.LazySeq(null,(function (){
var s__37732__$1 = s__37732;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__37732__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var map__37737 = cljs.core.first(xs__6360__auto__);
var map__37737__$1 = cljs.core.__destructure_map(map__37737);
var src = map__37737__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37737__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37737__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5476__auto__ = ((function (s__37732__$1,map__37737,map__37737__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__37730,map__37730__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__37731_$_iter__37733(s__37734){
return (new cljs.core.LazySeq(null,((function (s__37732__$1,map__37737,map__37737__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__37730,map__37730__$1,msg,info,reload_info){
return (function (){
var s__37734__$1 = s__37734;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__37734__$1);
if(temp__5804__auto____$1){
var s__37734__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__37734__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__37734__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__37736 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__37735 = (0);
while(true){
if((i__37735 < size__5479__auto__)){
var warning = cljs.core._nth(c__5478__auto__,i__37735);
cljs.core.chunk_append(b__37736,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__38180 = (i__37735 + (1));
i__37735 = G__38180;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__37736),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__37731_$_iter__37733(cljs.core.chunk_rest(s__37734__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__37736),null);
}
} else {
var warning = cljs.core.first(s__37734__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__37731_$_iter__37733(cljs.core.rest(s__37734__$2)));
}
} else {
return null;
}
break;
}
});})(s__37732__$1,map__37737,map__37737__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__37730,map__37730__$1,msg,info,reload_info))
,null,null));
});})(s__37732__$1,map__37737,map__37737__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__37730,map__37730__$1,msg,info,reload_info))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(warnings));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__37731(cljs.core.rest(s__37732__$1)));
} else {
var G__38181 = cljs.core.rest(s__37732__$1);
s__37732__$1 = G__38181;
continue;
}
} else {
var G__38182 = cljs.core.rest(s__37732__$1);
s__37732__$1 = G__38182;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"sources","sources",-321166424).cljs$core$IFn$_invoke$arity$1(info));
})()));
if(shadow.cljs.devtools.client.env.log){
var seq__37738_38183 = cljs.core.seq(warnings);
var chunk__37739_38184 = null;
var count__37740_38185 = (0);
var i__37741_38186 = (0);
while(true){
if((i__37741_38186 < count__37740_38185)){
var map__37748_38187 = chunk__37739_38184.cljs$core$IIndexed$_nth$arity$2(null, i__37741_38186);
var map__37748_38188__$1 = cljs.core.__destructure_map(map__37748_38187);
var w_38189 = map__37748_38188__$1;
var msg_38190__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37748_38188__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_38191 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37748_38188__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_38192 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37748_38188__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_38193 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37748_38188__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_38193)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_38191),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_38192),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_38190__$1)].join(''));


var G__38194 = seq__37738_38183;
var G__38195 = chunk__37739_38184;
var G__38196 = count__37740_38185;
var G__38197 = (i__37741_38186 + (1));
seq__37738_38183 = G__38194;
chunk__37739_38184 = G__38195;
count__37740_38185 = G__38196;
i__37741_38186 = G__38197;
continue;
} else {
var temp__5804__auto___38198 = cljs.core.seq(seq__37738_38183);
if(temp__5804__auto___38198){
var seq__37738_38199__$1 = temp__5804__auto___38198;
if(cljs.core.chunked_seq_QMARK_(seq__37738_38199__$1)){
var c__5525__auto___38200 = cljs.core.chunk_first(seq__37738_38199__$1);
var G__38201 = cljs.core.chunk_rest(seq__37738_38199__$1);
var G__38202 = c__5525__auto___38200;
var G__38203 = cljs.core.count(c__5525__auto___38200);
var G__38204 = (0);
seq__37738_38183 = G__38201;
chunk__37739_38184 = G__38202;
count__37740_38185 = G__38203;
i__37741_38186 = G__38204;
continue;
} else {
var map__37751_38205 = cljs.core.first(seq__37738_38199__$1);
var map__37751_38206__$1 = cljs.core.__destructure_map(map__37751_38205);
var w_38207 = map__37751_38206__$1;
var msg_38208__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37751_38206__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_38209 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37751_38206__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_38210 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37751_38206__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_38211 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37751_38206__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_38211)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_38209),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_38210),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_38208__$1)].join(''));


var G__38212 = cljs.core.next(seq__37738_38199__$1);
var G__38213 = null;
var G__38214 = (0);
var G__38215 = (0);
seq__37738_38183 = G__38212;
chunk__37739_38184 = G__38213;
count__37740_38185 = G__38214;
i__37741_38186 = G__38215;
continue;
}
} else {
}
}
break;
}
} else {
}

if((!(shadow.cljs.devtools.client.env.autoload))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(((cljs.core.empty_QMARK_(warnings)) || (shadow.cljs.devtools.client.env.ignore_warnings))){
var sources_to_get = shadow.cljs.devtools.client.env.filter_reload_sources(info,reload_info);
if(cljs.core.not(cljs.core.seq(sources_to_get))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"after-load","after-load",-1278503285)], null)))){
} else {
shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("reloading code but no :after-load hooks are configured!",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["https://shadow-cljs.github.io/docs/UsersGuide.html#_lifecycle_hooks"], 0));
}

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__37728_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__37728_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
}));
}
} else {
return null;
}
}
});
shadow.cljs.devtools.client.browser.page_load_uri = (cljs.core.truth_(goog.global.document)?goog.Uri.parse(document.location.href):null);
shadow.cljs.devtools.client.browser.match_paths = (function shadow$cljs$devtools$client$browser$match_paths(old,new$){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("file",shadow.cljs.devtools.client.browser.page_load_uri.getScheme())){
var rel_new = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new$,(1));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(old,rel_new)) || (clojure.string.starts_with_QMARK_(old,[rel_new,"?"].join(''))))){
return rel_new;
} else {
return null;
}
} else {
var node_uri = goog.Uri.parse(old);
var node_uri_resolved = shadow.cljs.devtools.client.browser.page_load_uri.resolve(node_uri);
var node_abs = node_uri_resolved.getPath();
var and__5000__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$1(shadow.cljs.devtools.client.browser.page_load_uri.hasSameDomainAs(node_uri))) || (cljs.core.not(node_uri.hasDomain())));
if(and__5000__auto__){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(node_abs,new$);
if(and__5000__auto____$1){
return new$;
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
}
});
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__37755){
var map__37756 = p__37755;
var map__37756__$1 = cljs.core.__destructure_map(map__37756);
var msg = map__37756__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37756__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37756__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__37757 = cljs.core.seq(updates);
var chunk__37759 = null;
var count__37760 = (0);
var i__37761 = (0);
while(true){
if((i__37761 < count__37760)){
var path = chunk__37759.cljs$core$IIndexed$_nth$arity$2(null, i__37761);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__37906_38222 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__37910_38223 = null;
var count__37911_38224 = (0);
var i__37912_38225 = (0);
while(true){
if((i__37912_38225 < count__37911_38224)){
var node_38226 = chunk__37910_38223.cljs$core$IIndexed$_nth$arity$2(null, i__37912_38225);
if(cljs.core.not(node_38226.shadow$old)){
var path_match_38227 = shadow.cljs.devtools.client.browser.match_paths(node_38226.getAttribute("href"),path);
if(cljs.core.truth_(path_match_38227)){
var new_link_38229 = (function (){var G__37947 = node_38226.cloneNode(true);
G__37947.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_38227),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__37947;
})();
(node_38226.shadow$old = true);

(new_link_38229.onload = ((function (seq__37906_38222,chunk__37910_38223,count__37911_38224,i__37912_38225,seq__37757,chunk__37759,count__37760,i__37761,new_link_38229,path_match_38227,node_38226,path,map__37756,map__37756__$1,msg,updates,reload_info){
return (function (e){
var seq__37948_38232 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__37950_38233 = null;
var count__37951_38234 = (0);
var i__37952_38235 = (0);
while(true){
if((i__37952_38235 < count__37951_38234)){
var map__37958_38236 = chunk__37950_38233.cljs$core$IIndexed$_nth$arity$2(null, i__37952_38235);
var map__37958_38237__$1 = cljs.core.__destructure_map(map__37958_38236);
var task_38238 = map__37958_38237__$1;
var fn_str_38239 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37958_38237__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_38240 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37958_38237__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_38241 = goog.getObjectByName(fn_str_38239,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_38240)].join(''));

(fn_obj_38241.cljs$core$IFn$_invoke$arity$2 ? fn_obj_38241.cljs$core$IFn$_invoke$arity$2(path,new_link_38229) : fn_obj_38241.call(null, path,new_link_38229));


var G__38242 = seq__37948_38232;
var G__38243 = chunk__37950_38233;
var G__38244 = count__37951_38234;
var G__38245 = (i__37952_38235 + (1));
seq__37948_38232 = G__38242;
chunk__37950_38233 = G__38243;
count__37951_38234 = G__38244;
i__37952_38235 = G__38245;
continue;
} else {
var temp__5804__auto___38246 = cljs.core.seq(seq__37948_38232);
if(temp__5804__auto___38246){
var seq__37948_38247__$1 = temp__5804__auto___38246;
if(cljs.core.chunked_seq_QMARK_(seq__37948_38247__$1)){
var c__5525__auto___38248 = cljs.core.chunk_first(seq__37948_38247__$1);
var G__38249 = cljs.core.chunk_rest(seq__37948_38247__$1);
var G__38250 = c__5525__auto___38248;
var G__38251 = cljs.core.count(c__5525__auto___38248);
var G__38252 = (0);
seq__37948_38232 = G__38249;
chunk__37950_38233 = G__38250;
count__37951_38234 = G__38251;
i__37952_38235 = G__38252;
continue;
} else {
var map__37959_38253 = cljs.core.first(seq__37948_38247__$1);
var map__37959_38254__$1 = cljs.core.__destructure_map(map__37959_38253);
var task_38255 = map__37959_38254__$1;
var fn_str_38256 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37959_38254__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_38257 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37959_38254__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_38258 = goog.getObjectByName(fn_str_38256,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_38257)].join(''));

(fn_obj_38258.cljs$core$IFn$_invoke$arity$2 ? fn_obj_38258.cljs$core$IFn$_invoke$arity$2(path,new_link_38229) : fn_obj_38258.call(null, path,new_link_38229));


var G__38259 = cljs.core.next(seq__37948_38247__$1);
var G__38260 = null;
var G__38261 = (0);
var G__38262 = (0);
seq__37948_38232 = G__38259;
chunk__37950_38233 = G__38260;
count__37951_38234 = G__38261;
i__37952_38235 = G__38262;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_38226);
});})(seq__37906_38222,chunk__37910_38223,count__37911_38224,i__37912_38225,seq__37757,chunk__37759,count__37760,i__37761,new_link_38229,path_match_38227,node_38226,path,map__37756,map__37756__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_38227], 0));

goog.dom.insertSiblingAfter(new_link_38229,node_38226);


var G__38266 = seq__37906_38222;
var G__38267 = chunk__37910_38223;
var G__38268 = count__37911_38224;
var G__38269 = (i__37912_38225 + (1));
seq__37906_38222 = G__38266;
chunk__37910_38223 = G__38267;
count__37911_38224 = G__38268;
i__37912_38225 = G__38269;
continue;
} else {
var G__38270 = seq__37906_38222;
var G__38271 = chunk__37910_38223;
var G__38272 = count__37911_38224;
var G__38273 = (i__37912_38225 + (1));
seq__37906_38222 = G__38270;
chunk__37910_38223 = G__38271;
count__37911_38224 = G__38272;
i__37912_38225 = G__38273;
continue;
}
} else {
var G__38274 = seq__37906_38222;
var G__38275 = chunk__37910_38223;
var G__38276 = count__37911_38224;
var G__38277 = (i__37912_38225 + (1));
seq__37906_38222 = G__38274;
chunk__37910_38223 = G__38275;
count__37911_38224 = G__38276;
i__37912_38225 = G__38277;
continue;
}
} else {
var temp__5804__auto___38278 = cljs.core.seq(seq__37906_38222);
if(temp__5804__auto___38278){
var seq__37906_38279__$1 = temp__5804__auto___38278;
if(cljs.core.chunked_seq_QMARK_(seq__37906_38279__$1)){
var c__5525__auto___38280 = cljs.core.chunk_first(seq__37906_38279__$1);
var G__38281 = cljs.core.chunk_rest(seq__37906_38279__$1);
var G__38282 = c__5525__auto___38280;
var G__38283 = cljs.core.count(c__5525__auto___38280);
var G__38284 = (0);
seq__37906_38222 = G__38281;
chunk__37910_38223 = G__38282;
count__37911_38224 = G__38283;
i__37912_38225 = G__38284;
continue;
} else {
var node_38285 = cljs.core.first(seq__37906_38279__$1);
if(cljs.core.not(node_38285.shadow$old)){
var path_match_38286 = shadow.cljs.devtools.client.browser.match_paths(node_38285.getAttribute("href"),path);
if(cljs.core.truth_(path_match_38286)){
var new_link_38287 = (function (){var G__37962 = node_38285.cloneNode(true);
G__37962.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_38286),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__37962;
})();
(node_38285.shadow$old = true);

(new_link_38287.onload = ((function (seq__37906_38222,chunk__37910_38223,count__37911_38224,i__37912_38225,seq__37757,chunk__37759,count__37760,i__37761,new_link_38287,path_match_38286,node_38285,seq__37906_38279__$1,temp__5804__auto___38278,path,map__37756,map__37756__$1,msg,updates,reload_info){
return (function (e){
var seq__37963_38290 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__37965_38291 = null;
var count__37966_38292 = (0);
var i__37967_38293 = (0);
while(true){
if((i__37967_38293 < count__37966_38292)){
var map__37971_38294 = chunk__37965_38291.cljs$core$IIndexed$_nth$arity$2(null, i__37967_38293);
var map__37971_38295__$1 = cljs.core.__destructure_map(map__37971_38294);
var task_38296 = map__37971_38295__$1;
var fn_str_38297 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37971_38295__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_38298 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37971_38295__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_38299 = goog.getObjectByName(fn_str_38297,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_38298)].join(''));

(fn_obj_38299.cljs$core$IFn$_invoke$arity$2 ? fn_obj_38299.cljs$core$IFn$_invoke$arity$2(path,new_link_38287) : fn_obj_38299.call(null, path,new_link_38287));


var G__38300 = seq__37963_38290;
var G__38301 = chunk__37965_38291;
var G__38302 = count__37966_38292;
var G__38303 = (i__37967_38293 + (1));
seq__37963_38290 = G__38300;
chunk__37965_38291 = G__38301;
count__37966_38292 = G__38302;
i__37967_38293 = G__38303;
continue;
} else {
var temp__5804__auto___38304__$1 = cljs.core.seq(seq__37963_38290);
if(temp__5804__auto___38304__$1){
var seq__37963_38305__$1 = temp__5804__auto___38304__$1;
if(cljs.core.chunked_seq_QMARK_(seq__37963_38305__$1)){
var c__5525__auto___38306 = cljs.core.chunk_first(seq__37963_38305__$1);
var G__38307 = cljs.core.chunk_rest(seq__37963_38305__$1);
var G__38308 = c__5525__auto___38306;
var G__38309 = cljs.core.count(c__5525__auto___38306);
var G__38310 = (0);
seq__37963_38290 = G__38307;
chunk__37965_38291 = G__38308;
count__37966_38292 = G__38309;
i__37967_38293 = G__38310;
continue;
} else {
var map__37972_38311 = cljs.core.first(seq__37963_38305__$1);
var map__37972_38312__$1 = cljs.core.__destructure_map(map__37972_38311);
var task_38313 = map__37972_38312__$1;
var fn_str_38314 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37972_38312__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_38315 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37972_38312__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_38316 = goog.getObjectByName(fn_str_38314,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_38315)].join(''));

(fn_obj_38316.cljs$core$IFn$_invoke$arity$2 ? fn_obj_38316.cljs$core$IFn$_invoke$arity$2(path,new_link_38287) : fn_obj_38316.call(null, path,new_link_38287));


var G__38317 = cljs.core.next(seq__37963_38305__$1);
var G__38318 = null;
var G__38319 = (0);
var G__38320 = (0);
seq__37963_38290 = G__38317;
chunk__37965_38291 = G__38318;
count__37966_38292 = G__38319;
i__37967_38293 = G__38320;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_38285);
});})(seq__37906_38222,chunk__37910_38223,count__37911_38224,i__37912_38225,seq__37757,chunk__37759,count__37760,i__37761,new_link_38287,path_match_38286,node_38285,seq__37906_38279__$1,temp__5804__auto___38278,path,map__37756,map__37756__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_38286], 0));

goog.dom.insertSiblingAfter(new_link_38287,node_38285);


var G__38321 = cljs.core.next(seq__37906_38279__$1);
var G__38322 = null;
var G__38323 = (0);
var G__38324 = (0);
seq__37906_38222 = G__38321;
chunk__37910_38223 = G__38322;
count__37911_38224 = G__38323;
i__37912_38225 = G__38324;
continue;
} else {
var G__38325 = cljs.core.next(seq__37906_38279__$1);
var G__38326 = null;
var G__38327 = (0);
var G__38328 = (0);
seq__37906_38222 = G__38325;
chunk__37910_38223 = G__38326;
count__37911_38224 = G__38327;
i__37912_38225 = G__38328;
continue;
}
} else {
var G__38329 = cljs.core.next(seq__37906_38279__$1);
var G__38330 = null;
var G__38331 = (0);
var G__38332 = (0);
seq__37906_38222 = G__38329;
chunk__37910_38223 = G__38330;
count__37911_38224 = G__38331;
i__37912_38225 = G__38332;
continue;
}
}
} else {
}
}
break;
}


var G__38333 = seq__37757;
var G__38334 = chunk__37759;
var G__38335 = count__37760;
var G__38336 = (i__37761 + (1));
seq__37757 = G__38333;
chunk__37759 = G__38334;
count__37760 = G__38335;
i__37761 = G__38336;
continue;
} else {
var G__38337 = seq__37757;
var G__38338 = chunk__37759;
var G__38339 = count__37760;
var G__38340 = (i__37761 + (1));
seq__37757 = G__38337;
chunk__37759 = G__38338;
count__37760 = G__38339;
i__37761 = G__38340;
continue;
}
} else {
var temp__5804__auto__ = cljs.core.seq(seq__37757);
if(temp__5804__auto__){
var seq__37757__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__37757__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__37757__$1);
var G__38341 = cljs.core.chunk_rest(seq__37757__$1);
var G__38342 = c__5525__auto__;
var G__38343 = cljs.core.count(c__5525__auto__);
var G__38344 = (0);
seq__37757 = G__38341;
chunk__37759 = G__38342;
count__37760 = G__38343;
i__37761 = G__38344;
continue;
} else {
var path = cljs.core.first(seq__37757__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__37973_38345 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__37977_38346 = null;
var count__37978_38347 = (0);
var i__37979_38348 = (0);
while(true){
if((i__37979_38348 < count__37978_38347)){
var node_38349 = chunk__37977_38346.cljs$core$IIndexed$_nth$arity$2(null, i__37979_38348);
if(cljs.core.not(node_38349.shadow$old)){
var path_match_38350 = shadow.cljs.devtools.client.browser.match_paths(node_38349.getAttribute("href"),path);
if(cljs.core.truth_(path_match_38350)){
var new_link_38351 = (function (){var G__38011 = node_38349.cloneNode(true);
G__38011.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_38350),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__38011;
})();
(node_38349.shadow$old = true);

(new_link_38351.onload = ((function (seq__37973_38345,chunk__37977_38346,count__37978_38347,i__37979_38348,seq__37757,chunk__37759,count__37760,i__37761,new_link_38351,path_match_38350,node_38349,path,seq__37757__$1,temp__5804__auto__,map__37756,map__37756__$1,msg,updates,reload_info){
return (function (e){
var seq__38015_38352 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__38017_38353 = null;
var count__38018_38354 = (0);
var i__38019_38355 = (0);
while(true){
if((i__38019_38355 < count__38018_38354)){
var map__38027_38356 = chunk__38017_38353.cljs$core$IIndexed$_nth$arity$2(null, i__38019_38355);
var map__38027_38357__$1 = cljs.core.__destructure_map(map__38027_38356);
var task_38358 = map__38027_38357__$1;
var fn_str_38359 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38027_38357__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_38360 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38027_38357__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_38364 = goog.getObjectByName(fn_str_38359,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_38360)].join(''));

(fn_obj_38364.cljs$core$IFn$_invoke$arity$2 ? fn_obj_38364.cljs$core$IFn$_invoke$arity$2(path,new_link_38351) : fn_obj_38364.call(null, path,new_link_38351));


var G__38368 = seq__38015_38352;
var G__38369 = chunk__38017_38353;
var G__38370 = count__38018_38354;
var G__38371 = (i__38019_38355 + (1));
seq__38015_38352 = G__38368;
chunk__38017_38353 = G__38369;
count__38018_38354 = G__38370;
i__38019_38355 = G__38371;
continue;
} else {
var temp__5804__auto___38372__$1 = cljs.core.seq(seq__38015_38352);
if(temp__5804__auto___38372__$1){
var seq__38015_38373__$1 = temp__5804__auto___38372__$1;
if(cljs.core.chunked_seq_QMARK_(seq__38015_38373__$1)){
var c__5525__auto___38374 = cljs.core.chunk_first(seq__38015_38373__$1);
var G__38375 = cljs.core.chunk_rest(seq__38015_38373__$1);
var G__38376 = c__5525__auto___38374;
var G__38377 = cljs.core.count(c__5525__auto___38374);
var G__38378 = (0);
seq__38015_38352 = G__38375;
chunk__38017_38353 = G__38376;
count__38018_38354 = G__38377;
i__38019_38355 = G__38378;
continue;
} else {
var map__38028_38379 = cljs.core.first(seq__38015_38373__$1);
var map__38028_38380__$1 = cljs.core.__destructure_map(map__38028_38379);
var task_38381 = map__38028_38380__$1;
var fn_str_38382 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38028_38380__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_38383 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38028_38380__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_38384 = goog.getObjectByName(fn_str_38382,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_38383)].join(''));

(fn_obj_38384.cljs$core$IFn$_invoke$arity$2 ? fn_obj_38384.cljs$core$IFn$_invoke$arity$2(path,new_link_38351) : fn_obj_38384.call(null, path,new_link_38351));


var G__38385 = cljs.core.next(seq__38015_38373__$1);
var G__38386 = null;
var G__38387 = (0);
var G__38388 = (0);
seq__38015_38352 = G__38385;
chunk__38017_38353 = G__38386;
count__38018_38354 = G__38387;
i__38019_38355 = G__38388;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_38349);
});})(seq__37973_38345,chunk__37977_38346,count__37978_38347,i__37979_38348,seq__37757,chunk__37759,count__37760,i__37761,new_link_38351,path_match_38350,node_38349,path,seq__37757__$1,temp__5804__auto__,map__37756,map__37756__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_38350], 0));

goog.dom.insertSiblingAfter(new_link_38351,node_38349);


var G__38389 = seq__37973_38345;
var G__38390 = chunk__37977_38346;
var G__38391 = count__37978_38347;
var G__38392 = (i__37979_38348 + (1));
seq__37973_38345 = G__38389;
chunk__37977_38346 = G__38390;
count__37978_38347 = G__38391;
i__37979_38348 = G__38392;
continue;
} else {
var G__38393 = seq__37973_38345;
var G__38394 = chunk__37977_38346;
var G__38395 = count__37978_38347;
var G__38396 = (i__37979_38348 + (1));
seq__37973_38345 = G__38393;
chunk__37977_38346 = G__38394;
count__37978_38347 = G__38395;
i__37979_38348 = G__38396;
continue;
}
} else {
var G__38397 = seq__37973_38345;
var G__38398 = chunk__37977_38346;
var G__38399 = count__37978_38347;
var G__38400 = (i__37979_38348 + (1));
seq__37973_38345 = G__38397;
chunk__37977_38346 = G__38398;
count__37978_38347 = G__38399;
i__37979_38348 = G__38400;
continue;
}
} else {
var temp__5804__auto___38401__$1 = cljs.core.seq(seq__37973_38345);
if(temp__5804__auto___38401__$1){
var seq__37973_38402__$1 = temp__5804__auto___38401__$1;
if(cljs.core.chunked_seq_QMARK_(seq__37973_38402__$1)){
var c__5525__auto___38403 = cljs.core.chunk_first(seq__37973_38402__$1);
var G__38404 = cljs.core.chunk_rest(seq__37973_38402__$1);
var G__38405 = c__5525__auto___38403;
var G__38406 = cljs.core.count(c__5525__auto___38403);
var G__38407 = (0);
seq__37973_38345 = G__38404;
chunk__37977_38346 = G__38405;
count__37978_38347 = G__38406;
i__37979_38348 = G__38407;
continue;
} else {
var node_38408 = cljs.core.first(seq__37973_38402__$1);
if(cljs.core.not(node_38408.shadow$old)){
var path_match_38409 = shadow.cljs.devtools.client.browser.match_paths(node_38408.getAttribute("href"),path);
if(cljs.core.truth_(path_match_38409)){
var new_link_38410 = (function (){var G__38039 = node_38408.cloneNode(true);
G__38039.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_38409),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__38039;
})();
(node_38408.shadow$old = true);

(new_link_38410.onload = ((function (seq__37973_38345,chunk__37977_38346,count__37978_38347,i__37979_38348,seq__37757,chunk__37759,count__37760,i__37761,new_link_38410,path_match_38409,node_38408,seq__37973_38402__$1,temp__5804__auto___38401__$1,path,seq__37757__$1,temp__5804__auto__,map__37756,map__37756__$1,msg,updates,reload_info){
return (function (e){
var seq__38040_38411 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__38042_38412 = null;
var count__38043_38413 = (0);
var i__38044_38414 = (0);
while(true){
if((i__38044_38414 < count__38043_38413)){
var map__38049_38415 = chunk__38042_38412.cljs$core$IIndexed$_nth$arity$2(null, i__38044_38414);
var map__38049_38416__$1 = cljs.core.__destructure_map(map__38049_38415);
var task_38417 = map__38049_38416__$1;
var fn_str_38418 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38049_38416__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_38419 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38049_38416__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_38420 = goog.getObjectByName(fn_str_38418,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_38419)].join(''));

(fn_obj_38420.cljs$core$IFn$_invoke$arity$2 ? fn_obj_38420.cljs$core$IFn$_invoke$arity$2(path,new_link_38410) : fn_obj_38420.call(null, path,new_link_38410));


var G__38421 = seq__38040_38411;
var G__38422 = chunk__38042_38412;
var G__38423 = count__38043_38413;
var G__38424 = (i__38044_38414 + (1));
seq__38040_38411 = G__38421;
chunk__38042_38412 = G__38422;
count__38043_38413 = G__38423;
i__38044_38414 = G__38424;
continue;
} else {
var temp__5804__auto___38425__$2 = cljs.core.seq(seq__38040_38411);
if(temp__5804__auto___38425__$2){
var seq__38040_38426__$1 = temp__5804__auto___38425__$2;
if(cljs.core.chunked_seq_QMARK_(seq__38040_38426__$1)){
var c__5525__auto___38427 = cljs.core.chunk_first(seq__38040_38426__$1);
var G__38428 = cljs.core.chunk_rest(seq__38040_38426__$1);
var G__38429 = c__5525__auto___38427;
var G__38430 = cljs.core.count(c__5525__auto___38427);
var G__38431 = (0);
seq__38040_38411 = G__38428;
chunk__38042_38412 = G__38429;
count__38043_38413 = G__38430;
i__38044_38414 = G__38431;
continue;
} else {
var map__38051_38432 = cljs.core.first(seq__38040_38426__$1);
var map__38051_38433__$1 = cljs.core.__destructure_map(map__38051_38432);
var task_38434 = map__38051_38433__$1;
var fn_str_38435 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38051_38433__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_38436 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38051_38433__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_38437 = goog.getObjectByName(fn_str_38435,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_38436)].join(''));

(fn_obj_38437.cljs$core$IFn$_invoke$arity$2 ? fn_obj_38437.cljs$core$IFn$_invoke$arity$2(path,new_link_38410) : fn_obj_38437.call(null, path,new_link_38410));


var G__38438 = cljs.core.next(seq__38040_38426__$1);
var G__38439 = null;
var G__38440 = (0);
var G__38441 = (0);
seq__38040_38411 = G__38438;
chunk__38042_38412 = G__38439;
count__38043_38413 = G__38440;
i__38044_38414 = G__38441;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_38408);
});})(seq__37973_38345,chunk__37977_38346,count__37978_38347,i__37979_38348,seq__37757,chunk__37759,count__37760,i__37761,new_link_38410,path_match_38409,node_38408,seq__37973_38402__$1,temp__5804__auto___38401__$1,path,seq__37757__$1,temp__5804__auto__,map__37756,map__37756__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_38409], 0));

goog.dom.insertSiblingAfter(new_link_38410,node_38408);


var G__38442 = cljs.core.next(seq__37973_38402__$1);
var G__38443 = null;
var G__38444 = (0);
var G__38445 = (0);
seq__37973_38345 = G__38442;
chunk__37977_38346 = G__38443;
count__37978_38347 = G__38444;
i__37979_38348 = G__38445;
continue;
} else {
var G__38446 = cljs.core.next(seq__37973_38402__$1);
var G__38447 = null;
var G__38448 = (0);
var G__38449 = (0);
seq__37973_38345 = G__38446;
chunk__37977_38346 = G__38447;
count__37978_38347 = G__38448;
i__37979_38348 = G__38449;
continue;
}
} else {
var G__38450 = cljs.core.next(seq__37973_38402__$1);
var G__38451 = null;
var G__38452 = (0);
var G__38453 = (0);
seq__37973_38345 = G__38450;
chunk__37977_38346 = G__38451;
count__37978_38347 = G__38452;
i__37979_38348 = G__38453;
continue;
}
}
} else {
}
}
break;
}


var G__38454 = cljs.core.next(seq__37757__$1);
var G__38455 = null;
var G__38456 = (0);
var G__38457 = (0);
seq__37757 = G__38454;
chunk__37759 = G__38455;
count__37760 = G__38456;
i__37761 = G__38457;
continue;
} else {
var G__38458 = cljs.core.next(seq__37757__$1);
var G__38459 = null;
var G__38460 = (0);
var G__38461 = (0);
seq__37757 = G__38458;
chunk__37759 = G__38459;
count__37760 = G__38460;
i__37761 = G__38461;
continue;
}
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.global_eval = (function shadow$cljs$devtools$client$browser$global_eval(js){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("undefined",typeof(module))){
return eval(js);
} else {
return (0,eval)(js);;
}
});
shadow.cljs.devtools.client.browser.runtime_info = (((typeof SHADOW_CONFIG !== 'undefined'))?shadow.json.to_clj.cljs$core$IFn$_invoke$arity$1(SHADOW_CONFIG):null);
shadow.cljs.devtools.client.browser.client_info = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.cljs.devtools.client.browser.runtime_info,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"host","host",-1558485167),(cljs.core.truth_(goog.global.document)?new cljs.core.Keyword(null,"browser","browser",828191719):new cljs.core.Keyword(null,"browser-worker","browser-worker",1638998282)),new cljs.core.Keyword(null,"user-agent","user-agent",1220426212),[(cljs.core.truth_(goog.userAgent.OPERA)?"Opera":(cljs.core.truth_(goog.userAgent.product.CHROME)?"Chrome":(cljs.core.truth_(goog.userAgent.IE)?"MSIE":(cljs.core.truth_(goog.userAgent.EDGE)?"Edge":(cljs.core.truth_(goog.userAgent.GECKO)?"Firefox":(cljs.core.truth_(goog.userAgent.SAFARI)?"Safari":(cljs.core.truth_(goog.userAgent.WEBKIT)?"Webkit":null)))))))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.VERSION)," [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.PLATFORM),"]"].join(''),new cljs.core.Keyword(null,"dom","dom",-1236537922),(!((goog.global.document == null)))], null)], 0));
if((typeof shadow !== 'undefined') && (typeof shadow.cljs !== 'undefined') && (typeof shadow.cljs.devtools !== 'undefined') && (typeof shadow.cljs.devtools.client !== 'undefined') && (typeof shadow.cljs.devtools.client.browser !== 'undefined') && (typeof shadow.cljs.devtools.client.browser.ws_was_welcome_ref !== 'undefined')){
} else {
shadow.cljs.devtools.client.browser.ws_was_welcome_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
if(((shadow.cljs.devtools.client.env.enabled) && ((shadow.cljs.devtools.client.env.worker_client_id > (0))))){
(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$_js_eval$arity$2 = (function (this$,code){
var this$__$1 = this;
return shadow.cljs.devtools.client.browser.global_eval(code);
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$3 = (function (this$,ns,p__38094){
var map__38100 = p__38094;
var map__38100__$1 = cljs.core.__destructure_map(map__38100);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38100__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
return shadow.cljs.devtools.client.browser.global_eval(js);
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__38113,done,error){
var map__38115 = p__38113;
var map__38115__$1 = cljs.core.__destructure_map(map__38115);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38115__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null, ));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__38117,done,error){
var map__38118 = p__38117;
var map__38118__$1 = cljs.core.__destructure_map(map__38118);
var msg = map__38118__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38118__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38118__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38118__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__38119){
var map__38120 = p__38119;
var map__38120__$1 = cljs.core.__destructure_map(map__38120);
var src = map__38120__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38120__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5000__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5000__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__38125 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__38125) : done.call(null, G__38125));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__38126){
var map__38127 = p__38126;
var map__38127__$1 = cljs.core.__destructure_map(map__38127);
var msg__$1 = map__38127__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38127__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null, sources_to_load));
}catch (e38128){var ex = e38128;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null, ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__38136){
var map__38137 = p__38136;
var map__38137__$1 = cljs.core.__destructure_map(map__38137);
var env = map__38137__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38137__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var svc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125),(function (){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,true);

shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.env.patch_goog_BANG_();

return shadow.cljs.devtools.client.browser.devtools_msg(["#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"state-ref","state-ref",2127874952).cljs$core$IFn$_invoke$arity$1(runtime))))," ready!"].join(''));
}),new cljs.core.Keyword(null,"on-disconnect","on-disconnect",-809021814),(function (e){
if(cljs.core.truth_(cljs.core.deref(shadow.cljs.devtools.client.browser.ws_was_welcome_ref))){
shadow.cljs.devtools.client.hud.connection_error("The Websocket connection was closed!");

return cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-reconnect","on-reconnect",1239988702),(function (e){
return shadow.cljs.devtools.client.hud.connection_error("Reconnecting ...");
}),new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"access-denied","access-denied",959449406),(function (msg){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);

return shadow.cljs.devtools.client.hud.connection_error(["Stale Output! Your loaded JS was not produced by the running shadow-cljs instance."," Is the watch for this build running?"].join(''));
}),new cljs.core.Keyword(null,"cljs-asset-update","cljs-asset-update",1224093028),(function (msg){
return shadow.cljs.devtools.client.browser.handle_asset_update(msg);
}),new cljs.core.Keyword(null,"cljs-build-configure","cljs-build-configure",-2089891268),(function (msg){
return null;
}),new cljs.core.Keyword(null,"cljs-build-start","cljs-build-start",-725781241),(function (msg){
shadow.cljs.devtools.client.hud.hud_hide();

shadow.cljs.devtools.client.hud.load_start();

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-start","build-start",-959649480)));
}),new cljs.core.Keyword(null,"cljs-build-complete","cljs-build-complete",273626153),(function (msg){
var msg__$1 = shadow.cljs.devtools.client.env.add_warnings_to_info(msg);
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.hud.hud_warnings(msg__$1);

shadow.cljs.devtools.client.browser.handle_build_complete(runtime,msg__$1);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-complete","build-complete",-501868472)));
}),new cljs.core.Keyword(null,"cljs-build-failure","cljs-build-failure",1718154990),(function (msg){
shadow.cljs.devtools.client.hud.load_end();

shadow.cljs.devtools.client.hud.hud_error(msg);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-failure","build-failure",-2107487466)));
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__38138){
var map__38139 = p__38138;
var map__38139__$1 = cljs.core.__destructure_map(map__38139);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38139__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38139__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-disconnect","client-disconnect",640227957),event_op)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(client_id,shadow.cljs.devtools.client.env.worker_client_id)))){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was stopped!");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-connect","client-connect",-1113973888),event_op)){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was restarted. Reload required!");
} else {
return null;
}
}
})], null)], null));

return svc;
}),(function (p__38140){
var map__38141 = p__38140;
var map__38141__$1 = cljs.core.__destructure_map(map__38141);
var svc = map__38141__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38141__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map
