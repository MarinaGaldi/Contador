goog.provide('shadow.dom');
shadow.dom.transition_supported_QMARK_ = true;

/**
 * @interface
 */
shadow.dom.IElement = function(){};

var shadow$dom$IElement$_to_dom$dyn_29171 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_dom[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null, this$));
} else {
var m__5349__auto__ = (shadow.dom._to_dom["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null, this$));
} else {
throw cljs.core.missing_protocol("IElement.-to-dom",this$);
}
}
});
shadow.dom._to_dom = (function shadow$dom$_to_dom(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$IElement$_to_dom$arity$1 == null)))))){
return this$.shadow$dom$IElement$_to_dom$arity$1(this$);
} else {
return shadow$dom$IElement$_to_dom$dyn_29171(this$);
}
});


/**
 * @interface
 */
shadow.dom.SVGElement = function(){};

var shadow$dom$SVGElement$_to_svg$dyn_29174 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_svg[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null, this$));
} else {
var m__5349__auto__ = (shadow.dom._to_svg["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null, this$));
} else {
throw cljs.core.missing_protocol("SVGElement.-to-svg",this$);
}
}
});
shadow.dom._to_svg = (function shadow$dom$_to_svg(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$SVGElement$_to_svg$arity$1 == null)))))){
return this$.shadow$dom$SVGElement$_to_svg$arity$1(this$);
} else {
return shadow$dom$SVGElement$_to_svg$dyn_29174(this$);
}
});

shadow.dom.lazy_native_coll_seq = (function shadow$dom$lazy_native_coll_seq(coll,idx){
if((idx < coll.length)){
return (new cljs.core.LazySeq(null,(function (){
return cljs.core.cons((coll[idx]),(function (){var G__28234 = coll;
var G__28235 = (idx + (1));
return (shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2 ? shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2(G__28234,G__28235) : shadow.dom.lazy_native_coll_seq.call(null, G__28234,G__28235));
})());
}),null,null));
} else {
return null;
}
});

/**
* @constructor
 * @implements {cljs.core.IIndexed}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IDeref}
 * @implements {shadow.dom.IElement}
*/
shadow.dom.NativeColl = (function (coll){
this.coll = coll;
this.cljs$lang$protocol_mask$partition0$ = 8421394;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.dom.NativeColl.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$2 = (function (this$,n){
var self__ = this;
var this$__$1 = this;
return (self__.coll[n]);
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$3 = (function (this$,n,not_found){
var self__ = this;
var this$__$1 = this;
var or__5002__auto__ = (self__.coll[n]);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return not_found;
}
}));

(shadow.dom.NativeColl.prototype.cljs$core$ICounted$_count$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll.length;
}));

(shadow.dom.NativeColl.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return shadow.dom.lazy_native_coll_seq(self__.coll,(0));
}));

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"coll","coll",-1006698606,null)], null);
}));

(shadow.dom.NativeColl.cljs$lang$type = true);

(shadow.dom.NativeColl.cljs$lang$ctorStr = "shadow.dom/NativeColl");

(shadow.dom.NativeColl.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"shadow.dom/NativeColl");
}));

/**
 * Positional factory function for shadow.dom/NativeColl.
 */
shadow.dom.__GT_NativeColl = (function shadow$dom$__GT_NativeColl(coll){
return (new shadow.dom.NativeColl(coll));
});

shadow.dom.native_coll = (function shadow$dom$native_coll(coll){
return (new shadow.dom.NativeColl(coll));
});
shadow.dom.dom_node = (function shadow$dom$dom_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$IElement$))))?true:false):false)){
return el.shadow$dom$IElement$_to_dom$arity$1(null, );
} else {
if(typeof el === 'string'){
return document.createTextNode(el);
} else {
if(typeof el === 'number'){
return document.createTextNode(cljs.core.str.cljs$core$IFn$_invoke$arity$1(el));
} else {
return el;

}
}
}
}
});
shadow.dom.query_one = (function shadow$dom$query_one(var_args){
var G__28253 = arguments.length;
switch (G__28253) {
case 1:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return document.querySelector(sel);
}));

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return shadow.dom.dom_node(root).querySelector(sel);
}));

(shadow.dom.query_one.cljs$lang$maxFixedArity = 2);

shadow.dom.query = (function shadow$dom$query(var_args){
var G__28257 = arguments.length;
switch (G__28257) {
case 1:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return (new shadow.dom.NativeColl(document.querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(root).querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$lang$maxFixedArity = 2);

shadow.dom.by_id = (function shadow$dom$by_id(var_args){
var G__28260 = arguments.length;
switch (G__28260) {
case 2:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2 = (function (id,el){
return shadow.dom.dom_node(el).getElementById(id);
}));

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1 = (function (id){
return document.getElementById(id);
}));

(shadow.dom.by_id.cljs$lang$maxFixedArity = 2);

shadow.dom.build = shadow.dom.dom_node;
shadow.dom.ev_stop = (function shadow$dom$ev_stop(var_args){
var G__28271 = arguments.length;
switch (G__28271) {
case 1:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1 = (function (e){
if(cljs.core.truth_(e.stopPropagation)){
e.stopPropagation();

e.preventDefault();
} else {
(e.cancelBubble = true);

(e.returnValue = false);
}

return e;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2 = (function (e,el){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4 = (function (e,el,scope,owner){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$lang$maxFixedArity = 4);

/**
 * check wether a parent node (or the document) contains the child
 */
shadow.dom.contains_QMARK_ = (function shadow$dom$contains_QMARK_(var_args){
var G__28280 = arguments.length;
switch (G__28280) {
case 1:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1 = (function (el){
return goog.dom.contains(document,shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2 = (function (parent,el){
return goog.dom.contains(shadow.dom.dom_node(parent),shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$lang$maxFixedArity = 2);

shadow.dom.add_class = (function shadow$dom$add_class(el,cls){
return goog.dom.classlist.add(shadow.dom.dom_node(el),cls);
});
shadow.dom.remove_class = (function shadow$dom$remove_class(el,cls){
return goog.dom.classlist.remove(shadow.dom.dom_node(el),cls);
});
shadow.dom.toggle_class = (function shadow$dom$toggle_class(var_args){
var G__28285 = arguments.length;
switch (G__28285) {
case 2:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2 = (function (el,cls){
return goog.dom.classlist.toggle(shadow.dom.dom_node(el),cls);
}));

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3 = (function (el,cls,v){
if(cljs.core.truth_(v)){
return shadow.dom.add_class(el,cls);
} else {
return shadow.dom.remove_class(el,cls);
}
}));

(shadow.dom.toggle_class.cljs$lang$maxFixedArity = 3);

shadow.dom.dom_listen = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.addEventListener;
}
})())?(function shadow$dom$dom_listen_good(el,ev,handler){
return el.addEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_ie(el,ev,handler){
try{return el.attachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),(function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
}));
}catch (e28287){if((e28287 instanceof Object)){
var e = e28287;
return console.log("didnt support attachEvent",el,e);
} else {
throw e28287;

}
}}));
shadow.dom.dom_listen_remove = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.removeEventListener;
}
})())?(function shadow$dom$dom_listen_remove_good(el,ev,handler){
return el.removeEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_remove_ie(el,ev,handler){
return el.detachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),handler);
}));
shadow.dom.on_query = (function shadow$dom$on_query(root_el,ev,selector,handler){
var seq__28293 = cljs.core.seq(shadow.dom.query.cljs$core$IFn$_invoke$arity$2(selector,root_el));
var chunk__28294 = null;
var count__28295 = (0);
var i__28296 = (0);
while(true){
if((i__28296 < count__28295)){
var el = chunk__28294.cljs$core$IIndexed$_nth$arity$2(null, i__28296);
var handler_29234__$1 = ((function (seq__28293,chunk__28294,count__28295,i__28296,el){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
});})(seq__28293,chunk__28294,count__28295,i__28296,el))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_29234__$1);


var G__29237 = seq__28293;
var G__29238 = chunk__28294;
var G__29239 = count__28295;
var G__29240 = (i__28296 + (1));
seq__28293 = G__29237;
chunk__28294 = G__29238;
count__28295 = G__29239;
i__28296 = G__29240;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__28293);
if(temp__5804__auto__){
var seq__28293__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__28293__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__28293__$1);
var G__29242 = cljs.core.chunk_rest(seq__28293__$1);
var G__29243 = c__5525__auto__;
var G__29244 = cljs.core.count(c__5525__auto__);
var G__29245 = (0);
seq__28293 = G__29242;
chunk__28294 = G__29243;
count__28295 = G__29244;
i__28296 = G__29245;
continue;
} else {
var el = cljs.core.first(seq__28293__$1);
var handler_29248__$1 = ((function (seq__28293,chunk__28294,count__28295,i__28296,el,seq__28293__$1,temp__5804__auto__){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
});})(seq__28293,chunk__28294,count__28295,i__28296,el,seq__28293__$1,temp__5804__auto__))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_29248__$1);


var G__29251 = cljs.core.next(seq__28293__$1);
var G__29252 = null;
var G__29253 = (0);
var G__29254 = (0);
seq__28293 = G__29251;
chunk__28294 = G__29252;
count__28295 = G__29253;
i__28296 = G__29254;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.on = (function shadow$dom$on(var_args){
var G__28307 = arguments.length;
switch (G__28307) {
case 3:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.on.cljs$core$IFn$_invoke$arity$3 = (function (el,ev,handler){
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4(el,ev,handler,false);
}));

(shadow.dom.on.cljs$core$IFn$_invoke$arity$4 = (function (el,ev,handler,capture){
if(cljs.core.vector_QMARK_(ev)){
return shadow.dom.on_query(el,cljs.core.first(ev),cljs.core.second(ev),handler);
} else {
var handler__$1 = (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
});
return shadow.dom.dom_listen(shadow.dom.dom_node(el),cljs.core.name(ev),handler__$1);
}
}));

(shadow.dom.on.cljs$lang$maxFixedArity = 4);

shadow.dom.remove_event_handler = (function shadow$dom$remove_event_handler(el,ev,handler){
return shadow.dom.dom_listen_remove(shadow.dom.dom_node(el),cljs.core.name(ev),handler);
});
shadow.dom.add_event_listeners = (function shadow$dom$add_event_listeners(el,events){
var seq__28312 = cljs.core.seq(events);
var chunk__28313 = null;
var count__28314 = (0);
var i__28315 = (0);
while(true){
if((i__28315 < count__28314)){
var vec__28326 = chunk__28313.cljs$core$IIndexed$_nth$arity$2(null, i__28315);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28326,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28326,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__29262 = seq__28312;
var G__29263 = chunk__28313;
var G__29264 = count__28314;
var G__29265 = (i__28315 + (1));
seq__28312 = G__29262;
chunk__28313 = G__29263;
count__28314 = G__29264;
i__28315 = G__29265;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__28312);
if(temp__5804__auto__){
var seq__28312__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__28312__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__28312__$1);
var G__29267 = cljs.core.chunk_rest(seq__28312__$1);
var G__29268 = c__5525__auto__;
var G__29269 = cljs.core.count(c__5525__auto__);
var G__29270 = (0);
seq__28312 = G__29267;
chunk__28313 = G__29268;
count__28314 = G__29269;
i__28315 = G__29270;
continue;
} else {
var vec__28334 = cljs.core.first(seq__28312__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28334,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28334,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__29273 = cljs.core.next(seq__28312__$1);
var G__29274 = null;
var G__29275 = (0);
var G__29276 = (0);
seq__28312 = G__29273;
chunk__28313 = G__29274;
count__28314 = G__29275;
i__28315 = G__29276;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_style = (function shadow$dom$set_style(el,styles){
var dom = shadow.dom.dom_node(el);
var seq__28341 = cljs.core.seq(styles);
var chunk__28342 = null;
var count__28343 = (0);
var i__28344 = (0);
while(true){
if((i__28344 < count__28343)){
var vec__28352 = chunk__28342.cljs$core$IIndexed$_nth$arity$2(null, i__28344);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28352,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28352,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__29281 = seq__28341;
var G__29282 = chunk__28342;
var G__29283 = count__28343;
var G__29284 = (i__28344 + (1));
seq__28341 = G__29281;
chunk__28342 = G__29282;
count__28343 = G__29283;
i__28344 = G__29284;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__28341);
if(temp__5804__auto__){
var seq__28341__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__28341__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__28341__$1);
var G__29290 = cljs.core.chunk_rest(seq__28341__$1);
var G__29291 = c__5525__auto__;
var G__29292 = cljs.core.count(c__5525__auto__);
var G__29293 = (0);
seq__28341 = G__29290;
chunk__28342 = G__29291;
count__28343 = G__29292;
i__28344 = G__29293;
continue;
} else {
var vec__28358 = cljs.core.first(seq__28341__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28358,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28358,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__29300 = cljs.core.next(seq__28341__$1);
var G__29301 = null;
var G__29302 = (0);
var G__29303 = (0);
seq__28341 = G__29300;
chunk__28342 = G__29301;
count__28343 = G__29302;
i__28344 = G__29303;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_attr_STAR_ = (function shadow$dom$set_attr_STAR_(el,key,value){
var G__28362_29304 = key;
var G__28362_29305__$1 = (((G__28362_29304 instanceof cljs.core.Keyword))?G__28362_29304.fqn:null);
switch (G__28362_29305__$1) {
case "id":
(el.id = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "class":
(el.className = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "for":
(el.htmlFor = value);

break;
case "cellpadding":
el.setAttribute("cellPadding",value);

break;
case "cellspacing":
el.setAttribute("cellSpacing",value);

break;
case "colspan":
el.setAttribute("colSpan",value);

break;
case "frameborder":
el.setAttribute("frameBorder",value);

break;
case "height":
el.setAttribute("height",value);

break;
case "maxlength":
el.setAttribute("maxLength",value);

break;
case "role":
el.setAttribute("role",value);

break;
case "rowspan":
el.setAttribute("rowSpan",value);

break;
case "type":
el.setAttribute("type",value);

break;
case "usemap":
el.setAttribute("useMap",value);

break;
case "valign":
el.setAttribute("vAlign",value);

break;
case "width":
el.setAttribute("width",value);

break;
case "on":
shadow.dom.add_event_listeners(el,value);

break;
case "style":
if((value == null)){
} else {
if(typeof value === 'string'){
el.setAttribute("style",value);
} else {
if(cljs.core.map_QMARK_(value)){
shadow.dom.set_style(el,value);
} else {
goog.style.setStyle(el,value);

}
}
}

break;
default:
var ks_29312 = cljs.core.name(key);
if(cljs.core.truth_((function (){var or__5002__auto__ = goog.string.startsWith(ks_29312,"data-");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return goog.string.startsWith(ks_29312,"aria-");
}
})())){
el.setAttribute(ks_29312,value);
} else {
(el[ks_29312] = value);
}

}

return el;
});
shadow.dom.set_attrs = (function shadow$dom$set_attrs(el,attrs){
return cljs.core.reduce_kv((function (el__$1,key,value){
shadow.dom.set_attr_STAR_(el__$1,key,value);

return el__$1;
}),shadow.dom.dom_node(el),attrs);
});
shadow.dom.set_attr = (function shadow$dom$set_attr(el,key,value){
return shadow.dom.set_attr_STAR_(shadow.dom.dom_node(el),key,value);
});
shadow.dom.has_class_QMARK_ = (function shadow$dom$has_class_QMARK_(el,cls){
return goog.dom.classlist.contains(shadow.dom.dom_node(el),cls);
});
shadow.dom.merge_class_string = (function shadow$dom$merge_class_string(current,extra_class){
if(cljs.core.seq(current)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(current)," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(extra_class)].join('');
} else {
return extra_class;
}
});
shadow.dom.parse_tag = (function shadow$dom$parse_tag(spec){
var spec__$1 = cljs.core.name(spec);
var fdot = spec__$1.indexOf(".");
var fhash = spec__$1.indexOf("#");
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1,null,null], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fdot),null,clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1))),null], null);
} else {
if((fhash > fdot)){
throw ["cant have id after class?",spec__$1].join('');
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1)),fdot),clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);

}
}
}
}
});
shadow.dom.create_dom_node = (function shadow$dom$create_dom_node(tag_def,p__28376){
var map__28378 = p__28376;
var map__28378__$1 = cljs.core.__destructure_map(map__28378);
var props = map__28378__$1;
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28378__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tag_props = ({});
var vec__28380 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28380,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28380,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28380,(2),null);
if(cljs.core.truth_(tag_id)){
(tag_props["id"] = tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
(tag_props["class"] = shadow.dom.merge_class_string(class$,tag_classes));
} else {
}

var G__28389 = goog.dom.createDom(tag_name,tag_props);
shadow.dom.set_attrs(G__28389,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996)));

return G__28389;
});
shadow.dom.append = (function shadow$dom$append(var_args){
var G__28395 = arguments.length;
switch (G__28395) {
case 1:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.append.cljs$core$IFn$_invoke$arity$1 = (function (node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
document.body.appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$core$IFn$_invoke$arity$2 = (function (el,node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
shadow.dom.dom_node(el).appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$lang$maxFixedArity = 2);

shadow.dom.destructure_node = (function shadow$dom$destructure_node(create_fn,p__28408){
var vec__28409 = p__28408;
var seq__28410 = cljs.core.seq(vec__28409);
var first__28411 = cljs.core.first(seq__28410);
var seq__28410__$1 = cljs.core.next(seq__28410);
var nn = first__28411;
var first__28411__$1 = cljs.core.first(seq__28410__$1);
var seq__28410__$2 = cljs.core.next(seq__28410__$1);
var np = first__28411__$1;
var nc = seq__28410__$2;
var node = vec__28409;
if((nn instanceof cljs.core.Keyword)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid dom node",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"node","node",581201198),node], null));
}

if((((np == null)) && ((nc == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__28418 = nn;
var G__28419 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__28418,G__28419) : create_fn.call(null, G__28418,G__28419));
})(),cljs.core.List.EMPTY], null);
} else {
if(cljs.core.map_QMARK_(np)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(nn,np) : create_fn.call(null, nn,np)),nc], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__28420 = nn;
var G__28421 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__28420,G__28421) : create_fn.call(null, G__28420,G__28421));
})(),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(nc,np)], null);

}
}
});
shadow.dom.make_dom_node = (function shadow$dom$make_dom_node(structure){
var vec__28425 = shadow.dom.destructure_node(shadow.dom.create_dom_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28425,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28425,(1),null);
var seq__28431_29340 = cljs.core.seq(node_children);
var chunk__28432_29341 = null;
var count__28433_29342 = (0);
var i__28434_29343 = (0);
while(true){
if((i__28434_29343 < count__28433_29342)){
var child_struct_29345 = chunk__28432_29341.cljs$core$IIndexed$_nth$arity$2(null, i__28434_29343);
var children_29346 = shadow.dom.dom_node(child_struct_29345);
if(cljs.core.seq_QMARK_(children_29346)){
var seq__28479_29347 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_29346));
var chunk__28481_29348 = null;
var count__28482_29349 = (0);
var i__28483_29350 = (0);
while(true){
if((i__28483_29350 < count__28482_29349)){
var child_29352 = chunk__28481_29348.cljs$core$IIndexed$_nth$arity$2(null, i__28483_29350);
if(cljs.core.truth_(child_29352)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_29352);


var G__29353 = seq__28479_29347;
var G__29354 = chunk__28481_29348;
var G__29355 = count__28482_29349;
var G__29356 = (i__28483_29350 + (1));
seq__28479_29347 = G__29353;
chunk__28481_29348 = G__29354;
count__28482_29349 = G__29355;
i__28483_29350 = G__29356;
continue;
} else {
var G__29357 = seq__28479_29347;
var G__29358 = chunk__28481_29348;
var G__29359 = count__28482_29349;
var G__29360 = (i__28483_29350 + (1));
seq__28479_29347 = G__29357;
chunk__28481_29348 = G__29358;
count__28482_29349 = G__29359;
i__28483_29350 = G__29360;
continue;
}
} else {
var temp__5804__auto___29361 = cljs.core.seq(seq__28479_29347);
if(temp__5804__auto___29361){
var seq__28479_29362__$1 = temp__5804__auto___29361;
if(cljs.core.chunked_seq_QMARK_(seq__28479_29362__$1)){
var c__5525__auto___29363 = cljs.core.chunk_first(seq__28479_29362__$1);
var G__29364 = cljs.core.chunk_rest(seq__28479_29362__$1);
var G__29365 = c__5525__auto___29363;
var G__29366 = cljs.core.count(c__5525__auto___29363);
var G__29367 = (0);
seq__28479_29347 = G__29364;
chunk__28481_29348 = G__29365;
count__28482_29349 = G__29366;
i__28483_29350 = G__29367;
continue;
} else {
var child_29368 = cljs.core.first(seq__28479_29362__$1);
if(cljs.core.truth_(child_29368)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_29368);


var G__29371 = cljs.core.next(seq__28479_29362__$1);
var G__29372 = null;
var G__29373 = (0);
var G__29374 = (0);
seq__28479_29347 = G__29371;
chunk__28481_29348 = G__29372;
count__28482_29349 = G__29373;
i__28483_29350 = G__29374;
continue;
} else {
var G__29375 = cljs.core.next(seq__28479_29362__$1);
var G__29376 = null;
var G__29377 = (0);
var G__29378 = (0);
seq__28479_29347 = G__29375;
chunk__28481_29348 = G__29376;
count__28482_29349 = G__29377;
i__28483_29350 = G__29378;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_29346);
}


var G__29379 = seq__28431_29340;
var G__29380 = chunk__28432_29341;
var G__29381 = count__28433_29342;
var G__29382 = (i__28434_29343 + (1));
seq__28431_29340 = G__29379;
chunk__28432_29341 = G__29380;
count__28433_29342 = G__29381;
i__28434_29343 = G__29382;
continue;
} else {
var temp__5804__auto___29383 = cljs.core.seq(seq__28431_29340);
if(temp__5804__auto___29383){
var seq__28431_29384__$1 = temp__5804__auto___29383;
if(cljs.core.chunked_seq_QMARK_(seq__28431_29384__$1)){
var c__5525__auto___29385 = cljs.core.chunk_first(seq__28431_29384__$1);
var G__29386 = cljs.core.chunk_rest(seq__28431_29384__$1);
var G__29387 = c__5525__auto___29385;
var G__29388 = cljs.core.count(c__5525__auto___29385);
var G__29389 = (0);
seq__28431_29340 = G__29386;
chunk__28432_29341 = G__29387;
count__28433_29342 = G__29388;
i__28434_29343 = G__29389;
continue;
} else {
var child_struct_29390 = cljs.core.first(seq__28431_29384__$1);
var children_29392 = shadow.dom.dom_node(child_struct_29390);
if(cljs.core.seq_QMARK_(children_29392)){
var seq__28490_29393 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_29392));
var chunk__28492_29394 = null;
var count__28493_29395 = (0);
var i__28494_29396 = (0);
while(true){
if((i__28494_29396 < count__28493_29395)){
var child_29399 = chunk__28492_29394.cljs$core$IIndexed$_nth$arity$2(null, i__28494_29396);
if(cljs.core.truth_(child_29399)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_29399);


var G__29400 = seq__28490_29393;
var G__29401 = chunk__28492_29394;
var G__29402 = count__28493_29395;
var G__29404 = (i__28494_29396 + (1));
seq__28490_29393 = G__29400;
chunk__28492_29394 = G__29401;
count__28493_29395 = G__29402;
i__28494_29396 = G__29404;
continue;
} else {
var G__29406 = seq__28490_29393;
var G__29407 = chunk__28492_29394;
var G__29408 = count__28493_29395;
var G__29409 = (i__28494_29396 + (1));
seq__28490_29393 = G__29406;
chunk__28492_29394 = G__29407;
count__28493_29395 = G__29408;
i__28494_29396 = G__29409;
continue;
}
} else {
var temp__5804__auto___29410__$1 = cljs.core.seq(seq__28490_29393);
if(temp__5804__auto___29410__$1){
var seq__28490_29412__$1 = temp__5804__auto___29410__$1;
if(cljs.core.chunked_seq_QMARK_(seq__28490_29412__$1)){
var c__5525__auto___29414 = cljs.core.chunk_first(seq__28490_29412__$1);
var G__29415 = cljs.core.chunk_rest(seq__28490_29412__$1);
var G__29416 = c__5525__auto___29414;
var G__29417 = cljs.core.count(c__5525__auto___29414);
var G__29418 = (0);
seq__28490_29393 = G__29415;
chunk__28492_29394 = G__29416;
count__28493_29395 = G__29417;
i__28494_29396 = G__29418;
continue;
} else {
var child_29420 = cljs.core.first(seq__28490_29412__$1);
if(cljs.core.truth_(child_29420)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_29420);


var G__29421 = cljs.core.next(seq__28490_29412__$1);
var G__29422 = null;
var G__29423 = (0);
var G__29424 = (0);
seq__28490_29393 = G__29421;
chunk__28492_29394 = G__29422;
count__28493_29395 = G__29423;
i__28494_29396 = G__29424;
continue;
} else {
var G__29425 = cljs.core.next(seq__28490_29412__$1);
var G__29426 = null;
var G__29427 = (0);
var G__29428 = (0);
seq__28490_29393 = G__29425;
chunk__28492_29394 = G__29426;
count__28493_29395 = G__29427;
i__28494_29396 = G__29428;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_29392);
}


var G__29429 = cljs.core.next(seq__28431_29384__$1);
var G__29430 = null;
var G__29431 = (0);
var G__29432 = (0);
seq__28431_29340 = G__29429;
chunk__28432_29341 = G__29430;
count__28433_29342 = G__29431;
i__28434_29343 = G__29432;
continue;
}
} else {
}
}
break;
}

return node;
});
(cljs.core.Keyword.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.Keyword.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$__$1], null));
}));

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_dom,this$__$1);
}));
if(cljs.core.truth_(((typeof HTMLElement) != 'undefined'))){
(HTMLElement.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(HTMLElement.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
if(cljs.core.truth_(((typeof DocumentFragment) != 'undefined'))){
(DocumentFragment.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(DocumentFragment.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
/**
 * clear node children
 */
shadow.dom.reset = (function shadow$dom$reset(node){
return goog.dom.removeChildren(shadow.dom.dom_node(node));
});
shadow.dom.remove = (function shadow$dom$remove(node){
if((((!((node == null))))?(((((node.cljs$lang$protocol_mask$partition0$ & (8388608))) || ((cljs.core.PROTOCOL_SENTINEL === node.cljs$core$ISeqable$))))?true:false):false)){
var seq__28507 = cljs.core.seq(node);
var chunk__28508 = null;
var count__28509 = (0);
var i__28510 = (0);
while(true){
if((i__28510 < count__28509)){
var n = chunk__28508.cljs$core$IIndexed$_nth$arity$2(null, i__28510);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null, n));


var G__29446 = seq__28507;
var G__29447 = chunk__28508;
var G__29448 = count__28509;
var G__29449 = (i__28510 + (1));
seq__28507 = G__29446;
chunk__28508 = G__29447;
count__28509 = G__29448;
i__28510 = G__29449;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__28507);
if(temp__5804__auto__){
var seq__28507__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__28507__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__28507__$1);
var G__29451 = cljs.core.chunk_rest(seq__28507__$1);
var G__29452 = c__5525__auto__;
var G__29453 = cljs.core.count(c__5525__auto__);
var G__29454 = (0);
seq__28507 = G__29451;
chunk__28508 = G__29452;
count__28509 = G__29453;
i__28510 = G__29454;
continue;
} else {
var n = cljs.core.first(seq__28507__$1);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null, n));


var G__29458 = cljs.core.next(seq__28507__$1);
var G__29459 = null;
var G__29460 = (0);
var G__29461 = (0);
seq__28507 = G__29458;
chunk__28508 = G__29459;
count__28509 = G__29460;
i__28510 = G__29461;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return goog.dom.removeNode(node);
}
});
shadow.dom.replace_node = (function shadow$dom$replace_node(old,new$){
return goog.dom.replaceNode(shadow.dom.dom_node(new$),shadow.dom.dom_node(old));
});
shadow.dom.text = (function shadow$dom$text(var_args){
var G__28522 = arguments.length;
switch (G__28522) {
case 2:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.text.cljs$core$IFn$_invoke$arity$2 = (function (el,new_text){
return (shadow.dom.dom_node(el).innerText = new_text);
}));

(shadow.dom.text.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.dom_node(el).innerText;
}));

(shadow.dom.text.cljs$lang$maxFixedArity = 2);

shadow.dom.check = (function shadow$dom$check(var_args){
var G__28528 = arguments.length;
switch (G__28528) {
case 1:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.check.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2(el,true);
}));

(shadow.dom.check.cljs$core$IFn$_invoke$arity$2 = (function (el,checked){
return (shadow.dom.dom_node(el).checked = checked);
}));

(shadow.dom.check.cljs$lang$maxFixedArity = 2);

shadow.dom.checked_QMARK_ = (function shadow$dom$checked_QMARK_(el){
return shadow.dom.dom_node(el).checked;
});
shadow.dom.form_elements = (function shadow$dom$form_elements(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).elements));
});
shadow.dom.children = (function shadow$dom$children(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).children));
});
shadow.dom.child_nodes = (function shadow$dom$child_nodes(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).childNodes));
});
shadow.dom.attr = (function shadow$dom$attr(var_args){
var G__28536 = arguments.length;
switch (G__28536) {
case 2:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$2 = (function (el,key){
return shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
}));

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$3 = (function (el,key,default$){
var or__5002__auto__ = shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return default$;
}
}));

(shadow.dom.attr.cljs$lang$maxFixedArity = 3);

shadow.dom.del_attr = (function shadow$dom$del_attr(el,key){
return shadow.dom.dom_node(el).removeAttribute(cljs.core.name(key));
});
shadow.dom.data = (function shadow$dom$data(el,key){
return shadow.dom.dom_node(el).getAttribute(["data-",cljs.core.name(key)].join(''));
});
shadow.dom.set_data = (function shadow$dom$set_data(el,key,value){
return shadow.dom.dom_node(el).setAttribute(["data-",cljs.core.name(key)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));
});
shadow.dom.set_html = (function shadow$dom$set_html(node,text){
return (shadow.dom.dom_node(node).innerHTML = text);
});
shadow.dom.get_html = (function shadow$dom$get_html(node){
return shadow.dom.dom_node(node).innerHTML;
});
shadow.dom.fragment = (function shadow$dom$fragment(var_args){
var args__5732__auto__ = [];
var len__5726__auto___29480 = arguments.length;
var i__5727__auto___29481 = (0);
while(true){
if((i__5727__auto___29481 < len__5726__auto___29480)){
args__5732__auto__.push((arguments[i__5727__auto___29481]));

var G__29482 = (i__5727__auto___29481 + (1));
i__5727__auto___29481 = G__29482;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic = (function (nodes){
var fragment = document.createDocumentFragment();
var seq__28563_29484 = cljs.core.seq(nodes);
var chunk__28564_29485 = null;
var count__28565_29486 = (0);
var i__28566_29487 = (0);
while(true){
if((i__28566_29487 < count__28565_29486)){
var node_29489 = chunk__28564_29485.cljs$core$IIndexed$_nth$arity$2(null, i__28566_29487);
fragment.appendChild(shadow.dom._to_dom(node_29489));


var G__29494 = seq__28563_29484;
var G__29495 = chunk__28564_29485;
var G__29496 = count__28565_29486;
var G__29497 = (i__28566_29487 + (1));
seq__28563_29484 = G__29494;
chunk__28564_29485 = G__29495;
count__28565_29486 = G__29496;
i__28566_29487 = G__29497;
continue;
} else {
var temp__5804__auto___29498 = cljs.core.seq(seq__28563_29484);
if(temp__5804__auto___29498){
var seq__28563_29503__$1 = temp__5804__auto___29498;
if(cljs.core.chunked_seq_QMARK_(seq__28563_29503__$1)){
var c__5525__auto___29505 = cljs.core.chunk_first(seq__28563_29503__$1);
var G__29506 = cljs.core.chunk_rest(seq__28563_29503__$1);
var G__29507 = c__5525__auto___29505;
var G__29508 = cljs.core.count(c__5525__auto___29505);
var G__29509 = (0);
seq__28563_29484 = G__29506;
chunk__28564_29485 = G__29507;
count__28565_29486 = G__29508;
i__28566_29487 = G__29509;
continue;
} else {
var node_29510 = cljs.core.first(seq__28563_29503__$1);
fragment.appendChild(shadow.dom._to_dom(node_29510));


var G__29511 = cljs.core.next(seq__28563_29503__$1);
var G__29512 = null;
var G__29513 = (0);
var G__29514 = (0);
seq__28563_29484 = G__29511;
chunk__28564_29485 = G__29512;
count__28565_29486 = G__29513;
i__28566_29487 = G__29514;
continue;
}
} else {
}
}
break;
}

return (new shadow.dom.NativeColl(fragment));
}));

(shadow.dom.fragment.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(shadow.dom.fragment.cljs$lang$applyTo = (function (seq28558){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq28558));
}));

/**
 * given a html string, eval all <script> tags and return the html without the scripts
 * don't do this for everything, only content you trust.
 */
shadow.dom.eval_scripts = (function shadow$dom$eval_scripts(s){
var scripts = cljs.core.re_seq(/<script[^>]*?>(.+?)<\/script>/,s);
var seq__28602_29516 = cljs.core.seq(scripts);
var chunk__28603_29517 = null;
var count__28604_29518 = (0);
var i__28605_29519 = (0);
while(true){
if((i__28605_29519 < count__28604_29518)){
var vec__28638_29520 = chunk__28603_29517.cljs$core$IIndexed$_nth$arity$2(null, i__28605_29519);
var script_tag_29521 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28638_29520,(0),null);
var script_body_29522 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28638_29520,(1),null);
eval(script_body_29522);


var G__29524 = seq__28602_29516;
var G__29525 = chunk__28603_29517;
var G__29526 = count__28604_29518;
var G__29527 = (i__28605_29519 + (1));
seq__28602_29516 = G__29524;
chunk__28603_29517 = G__29525;
count__28604_29518 = G__29526;
i__28605_29519 = G__29527;
continue;
} else {
var temp__5804__auto___29529 = cljs.core.seq(seq__28602_29516);
if(temp__5804__auto___29529){
var seq__28602_29531__$1 = temp__5804__auto___29529;
if(cljs.core.chunked_seq_QMARK_(seq__28602_29531__$1)){
var c__5525__auto___29532 = cljs.core.chunk_first(seq__28602_29531__$1);
var G__29533 = cljs.core.chunk_rest(seq__28602_29531__$1);
var G__29534 = c__5525__auto___29532;
var G__29535 = cljs.core.count(c__5525__auto___29532);
var G__29536 = (0);
seq__28602_29516 = G__29533;
chunk__28603_29517 = G__29534;
count__28604_29518 = G__29535;
i__28605_29519 = G__29536;
continue;
} else {
var vec__28645_29538 = cljs.core.first(seq__28602_29531__$1);
var script_tag_29539 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28645_29538,(0),null);
var script_body_29540 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28645_29538,(1),null);
eval(script_body_29540);


var G__29541 = cljs.core.next(seq__28602_29531__$1);
var G__29542 = null;
var G__29543 = (0);
var G__29544 = (0);
seq__28602_29516 = G__29541;
chunk__28603_29517 = G__29542;
count__28604_29518 = G__29543;
i__28605_29519 = G__29544;
continue;
}
} else {
}
}
break;
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s__$1,p__28655){
var vec__28656 = p__28655;
var script_tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28656,(0),null);
var script_body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28656,(1),null);
return clojure.string.replace(s__$1,script_tag,"");
}),s,scripts);
});
shadow.dom.str__GT_fragment = (function shadow$dom$str__GT_fragment(s){
var el = document.createElement("div");
(el.innerHTML = s);

return (new shadow.dom.NativeColl(goog.dom.childrenToNode_(document,el)));
});
shadow.dom.node_name = (function shadow$dom$node_name(el){
return shadow.dom.dom_node(el).nodeName;
});
shadow.dom.ancestor_by_class = (function shadow$dom$ancestor_by_class(el,cls){
return goog.dom.getAncestorByClass(shadow.dom.dom_node(el),cls);
});
shadow.dom.ancestor_by_tag = (function shadow$dom$ancestor_by_tag(var_args){
var G__28693 = arguments.length;
switch (G__28693) {
case 2:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2 = (function (el,tag){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag));
}));

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3 = (function (el,tag,cls){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag),cljs.core.name(cls));
}));

(shadow.dom.ancestor_by_tag.cljs$lang$maxFixedArity = 3);

shadow.dom.get_value = (function shadow$dom$get_value(dom){
return goog.dom.forms.getValue(shadow.dom.dom_node(dom));
});
shadow.dom.set_value = (function shadow$dom$set_value(dom,value){
return goog.dom.forms.setValue(shadow.dom.dom_node(dom),value);
});
shadow.dom.px = (function shadow$dom$px(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1((value | (0))),"px"].join('');
});
shadow.dom.pct = (function shadow$dom$pct(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(value),"%"].join('');
});
shadow.dom.remove_style_STAR_ = (function shadow$dom$remove_style_STAR_(el,style){
return el.style.removeProperty(cljs.core.name(style));
});
shadow.dom.remove_style = (function shadow$dom$remove_style(el,style){
var el__$1 = shadow.dom.dom_node(el);
return shadow.dom.remove_style_STAR_(el__$1,style);
});
shadow.dom.remove_styles = (function shadow$dom$remove_styles(el,style_keys){
var el__$1 = shadow.dom.dom_node(el);
var seq__28771 = cljs.core.seq(style_keys);
var chunk__28772 = null;
var count__28773 = (0);
var i__28774 = (0);
while(true){
if((i__28774 < count__28773)){
var it = chunk__28772.cljs$core$IIndexed$_nth$arity$2(null, i__28774);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__29562 = seq__28771;
var G__29563 = chunk__28772;
var G__29564 = count__28773;
var G__29565 = (i__28774 + (1));
seq__28771 = G__29562;
chunk__28772 = G__29563;
count__28773 = G__29564;
i__28774 = G__29565;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__28771);
if(temp__5804__auto__){
var seq__28771__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__28771__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__28771__$1);
var G__29569 = cljs.core.chunk_rest(seq__28771__$1);
var G__29570 = c__5525__auto__;
var G__29571 = cljs.core.count(c__5525__auto__);
var G__29572 = (0);
seq__28771 = G__29569;
chunk__28772 = G__29570;
count__28773 = G__29571;
i__28774 = G__29572;
continue;
} else {
var it = cljs.core.first(seq__28771__$1);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__29575 = cljs.core.next(seq__28771__$1);
var G__29576 = null;
var G__29577 = (0);
var G__29578 = (0);
seq__28771 = G__29575;
chunk__28772 = G__29576;
count__28773 = G__29577;
i__28774 = G__29578;
continue;
}
} else {
return null;
}
}
break;
}
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Coordinate = (function (x,y,__meta,__extmap,__hash){
this.x = x;
this.y = y;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null, k__5301__auto__,null);
}));

(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k28806,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__28822 = k28806;
var G__28822__$1 = (((G__28822 instanceof cljs.core.Keyword))?G__28822.fqn:null);
switch (G__28822__$1) {
case "x":
return self__.x;

break;
case "y":
return self__.y;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k28806,else__5303__auto__);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__28829){
var vec__28830 = p__28829;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28830,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28830,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null, ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Coordinate.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Coordinate{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"x","x",2099068185),self__.x],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"y","y",-1757859776),self__.y],null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__28804){
var self__ = this;
var G__28804__$1 = this;
return (new cljs.core.RecordIter((0),G__28804__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (145542109 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this28809,other28810){
var self__ = this;
var this28809__$1 = this;
return (((!((other28810 == null)))) && ((((this28809__$1.constructor === other28810.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this28809__$1.x,other28810.x)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this28809__$1.y,other28810.y)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this28809__$1.__extmap,other28810.__extmap)))))))));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"y","y",-1757859776),null,new cljs.core.Keyword(null,"x","x",2099068185),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k28806){
var self__ = this;
var this__5307__auto____$1 = this;
var G__28853 = k28806;
var G__28853__$1 = (((G__28853 instanceof cljs.core.Keyword))?G__28853.fqn:null);
switch (G__28853__$1) {
case "x":
case "y":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k28806);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__28804){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__28854 = cljs.core.keyword_identical_QMARK_;
var expr__28855 = k__5309__auto__;
if(cljs.core.truth_((pred__28854.cljs$core$IFn$_invoke$arity$2 ? pred__28854.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),expr__28855) : pred__28854.call(null, new cljs.core.Keyword(null,"x","x",2099068185),expr__28855)))){
return (new shadow.dom.Coordinate(G__28804,self__.y,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__28854.cljs$core$IFn$_invoke$arity$2 ? pred__28854.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),expr__28855) : pred__28854.call(null, new cljs.core.Keyword(null,"y","y",-1757859776),expr__28855)))){
return (new shadow.dom.Coordinate(self__.x,G__28804,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__28804),null));
}
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"x","x",2099068185),self__.x,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"y","y",-1757859776),self__.y,null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__28804){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,G__28804,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null, cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Coordinate.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"x","x",-555367584,null),new cljs.core.Symbol(null,"y","y",-117328249,null)], null);
}));

(shadow.dom.Coordinate.cljs$lang$type = true);

(shadow.dom.Coordinate.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Coordinate",null,(1),null));
}));

(shadow.dom.Coordinate.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Coordinate");
}));

/**
 * Positional factory function for shadow.dom/Coordinate.
 */
shadow.dom.__GT_Coordinate = (function shadow$dom$__GT_Coordinate(x,y){
return (new shadow.dom.Coordinate(x,y,null,null,null));
});

/**
 * Factory function for shadow.dom/Coordinate, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Coordinate = (function shadow$dom$map__GT_Coordinate(G__28817){
var extmap__5342__auto__ = (function (){var G__28883 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__28817,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"y","y",-1757859776)], 0));
if(cljs.core.record_QMARK_(G__28817)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__28883);
} else {
return G__28883;
}
})();
return (new shadow.dom.Coordinate(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(G__28817),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(G__28817),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.get_position = (function shadow$dom$get_position(el){
var pos = goog.style.getPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_client_position = (function shadow$dom$get_client_position(el){
var pos = goog.style.getClientPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_page_offset = (function shadow$dom$get_page_offset(el){
var pos = goog.style.getPageOffset(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Size = (function (w,h,__meta,__extmap,__hash){
this.w = w;
this.h = h;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null, k__5301__auto__,null);
}));

(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k28907,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__28914 = k28907;
var G__28914__$1 = (((G__28914 instanceof cljs.core.Keyword))?G__28914.fqn:null);
switch (G__28914__$1) {
case "w":
return self__.w;

break;
case "h":
return self__.h;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k28907,else__5303__auto__);

}
}));

(shadow.dom.Size.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__28918){
var vec__28919 = p__28918;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28919,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28919,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null, ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Size.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Size{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"w","w",354169001),self__.w],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"h","h",1109658740),self__.h],null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__28906){
var self__ = this;
var G__28906__$1 = this;
return (new cljs.core.RecordIter((0),G__28906__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"h","h",1109658740)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Size.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Size.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (-1228019642 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Size.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this28908,other28909){
var self__ = this;
var this28908__$1 = this;
return (((!((other28909 == null)))) && ((((this28908__$1.constructor === other28909.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this28908__$1.w,other28909.w)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this28908__$1.h,other28909.h)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this28908__$1.__extmap,other28909.__extmap)))))))));
}));

(shadow.dom.Size.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),null,new cljs.core.Keyword(null,"h","h",1109658740),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k28907){
var self__ = this;
var this__5307__auto____$1 = this;
var G__28938 = k28907;
var G__28938__$1 = (((G__28938 instanceof cljs.core.Keyword))?G__28938.fqn:null);
switch (G__28938__$1) {
case "w":
case "h":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k28907);

}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__28906){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__28942 = cljs.core.keyword_identical_QMARK_;
var expr__28943 = k__5309__auto__;
if(cljs.core.truth_((pred__28942.cljs$core$IFn$_invoke$arity$2 ? pred__28942.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"w","w",354169001),expr__28943) : pred__28942.call(null, new cljs.core.Keyword(null,"w","w",354169001),expr__28943)))){
return (new shadow.dom.Size(G__28906,self__.h,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__28942.cljs$core$IFn$_invoke$arity$2 ? pred__28942.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"h","h",1109658740),expr__28943) : pred__28942.call(null, new cljs.core.Keyword(null,"h","h",1109658740),expr__28943)))){
return (new shadow.dom.Size(self__.w,G__28906,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__28906),null));
}
}
}));

(shadow.dom.Size.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"w","w",354169001),self__.w,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"h","h",1109658740),self__.h,null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__28906){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,G__28906,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null, cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Size.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"w","w",1994700528,null),new cljs.core.Symbol(null,"h","h",-1544777029,null)], null);
}));

(shadow.dom.Size.cljs$lang$type = true);

(shadow.dom.Size.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Size",null,(1),null));
}));

(shadow.dom.Size.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Size");
}));

/**
 * Positional factory function for shadow.dom/Size.
 */
shadow.dom.__GT_Size = (function shadow$dom$__GT_Size(w,h){
return (new shadow.dom.Size(w,h,null,null,null));
});

/**
 * Factory function for shadow.dom/Size, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Size = (function shadow$dom$map__GT_Size(G__28911){
var extmap__5342__auto__ = (function (){var G__28950 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__28911,new cljs.core.Keyword(null,"w","w",354169001),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"h","h",1109658740)], 0));
if(cljs.core.record_QMARK_(G__28911)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__28950);
} else {
return G__28950;
}
})();
return (new shadow.dom.Size(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(G__28911),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(G__28911),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.size__GT_clj = (function shadow$dom$size__GT_clj(size){
return (new shadow.dom.Size(size.width,size.height,null,null,null));
});
shadow.dom.get_size = (function shadow$dom$get_size(el){
return shadow.dom.size__GT_clj(goog.style.getSize(shadow.dom.dom_node(el)));
});
shadow.dom.get_height = (function shadow$dom$get_height(el){
return shadow.dom.get_size(el).h;
});
shadow.dom.get_viewport_size = (function shadow$dom$get_viewport_size(){
return shadow.dom.size__GT_clj(goog.dom.getViewportSize());
});
shadow.dom.first_child = (function shadow$dom$first_child(el){
return (shadow.dom.dom_node(el).children[(0)]);
});
shadow.dom.select_option_values = (function shadow$dom$select_option_values(el){
var native$ = shadow.dom.dom_node(el);
var opts = (native$["options"]);
var a__5590__auto__ = opts;
var l__5591__auto__ = a__5590__auto__.length;
var i = (0);
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if((i < l__5591__auto__)){
var G__29676 = (i + (1));
var G__29677 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,(opts[i]["value"]));
i = G__29676;
ret = G__29677;
continue;
} else {
return ret;
}
break;
}
});
shadow.dom.build_url = (function shadow$dom$build_url(path,query_params){
if(cljs.core.empty_QMARK_(query_params)){
return path;
} else {
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path),"?",clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__28970){
var vec__28971 = p__28970;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28971,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28971,(1),null);
return [cljs.core.name(k),"=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))].join('');
}),query_params))].join('');
}
});
shadow.dom.redirect = (function shadow$dom$redirect(var_args){
var G__28986 = arguments.length;
switch (G__28986) {
case 1:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1 = (function (path){
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2(path,cljs.core.PersistentArrayMap.EMPTY);
}));

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2 = (function (path,query_params){
return (document["location"]["href"] = shadow.dom.build_url(path,query_params));
}));

(shadow.dom.redirect.cljs$lang$maxFixedArity = 2);

shadow.dom.reload_BANG_ = (function shadow$dom$reload_BANG_(){
return (document.location.href = document.location.href);
});
shadow.dom.tag_name = (function shadow$dom$tag_name(el){
var dom = shadow.dom.dom_node(el);
return dom.tagName;
});
shadow.dom.insert_after = (function shadow$dom$insert_after(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingAfter(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_before = (function shadow$dom$insert_before(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingBefore(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_first = (function shadow$dom$insert_first(ref,new$){
var temp__5802__auto__ = shadow.dom.dom_node(ref).firstChild;
if(cljs.core.truth_(temp__5802__auto__)){
var child = temp__5802__auto__;
return shadow.dom.insert_before(child,new$);
} else {
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2(ref,new$);
}
});
shadow.dom.index_of = (function shadow$dom$index_of(el){
var el__$1 = shadow.dom.dom_node(el);
var i = (0);
while(true){
var ps = el__$1.previousSibling;
if((ps == null)){
return i;
} else {
var G__29692 = ps;
var G__29693 = (i + (1));
el__$1 = G__29692;
i = G__29693;
continue;
}
break;
}
});
shadow.dom.get_parent = (function shadow$dom$get_parent(el){
return goog.dom.getParentElement(shadow.dom.dom_node(el));
});
shadow.dom.parents = (function shadow$dom$parents(el){
var parent = shadow.dom.get_parent(el);
if(cljs.core.truth_(parent)){
return cljs.core.cons(parent,(new cljs.core.LazySeq(null,(function (){
return (shadow.dom.parents.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.parents.cljs$core$IFn$_invoke$arity$1(parent) : shadow.dom.parents.call(null, parent));
}),null,null)));
} else {
return null;
}
});
shadow.dom.matches = (function shadow$dom$matches(el,sel){
return shadow.dom.dom_node(el).matches(sel);
});
shadow.dom.get_next_sibling = (function shadow$dom$get_next_sibling(el){
return goog.dom.getNextElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.get_previous_sibling = (function shadow$dom$get_previous_sibling(el){
return goog.dom.getPreviousElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.xmlns = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, ["svg","http://www.w3.org/2000/svg","xlink","http://www.w3.org/1999/xlink"], null));
shadow.dom.create_svg_node = (function shadow$dom$create_svg_node(tag_def,props){
var vec__29006 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29006,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29006,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29006,(2),null);
var el = document.createElementNS("http://www.w3.org/2000/svg",tag_name);
if(cljs.core.truth_(tag_id)){
el.setAttribute("id",tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
el.setAttribute("class",shadow.dom.merge_class_string(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props),tag_classes));
} else {
}

var seq__29012_29713 = cljs.core.seq(props);
var chunk__29013_29714 = null;
var count__29014_29715 = (0);
var i__29015_29717 = (0);
while(true){
if((i__29015_29717 < count__29014_29715)){
var vec__29027_29719 = chunk__29013_29714.cljs$core$IIndexed$_nth$arity$2(null, i__29015_29717);
var k_29720 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29027_29719,(0),null);
var v_29721 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29027_29719,(1),null);
el.setAttributeNS((function (){var temp__5804__auto__ = cljs.core.namespace(k_29720);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_29720),v_29721);


var G__29723 = seq__29012_29713;
var G__29724 = chunk__29013_29714;
var G__29725 = count__29014_29715;
var G__29726 = (i__29015_29717 + (1));
seq__29012_29713 = G__29723;
chunk__29013_29714 = G__29724;
count__29014_29715 = G__29725;
i__29015_29717 = G__29726;
continue;
} else {
var temp__5804__auto___29727 = cljs.core.seq(seq__29012_29713);
if(temp__5804__auto___29727){
var seq__29012_29729__$1 = temp__5804__auto___29727;
if(cljs.core.chunked_seq_QMARK_(seq__29012_29729__$1)){
var c__5525__auto___29733 = cljs.core.chunk_first(seq__29012_29729__$1);
var G__29734 = cljs.core.chunk_rest(seq__29012_29729__$1);
var G__29735 = c__5525__auto___29733;
var G__29736 = cljs.core.count(c__5525__auto___29733);
var G__29737 = (0);
seq__29012_29713 = G__29734;
chunk__29013_29714 = G__29735;
count__29014_29715 = G__29736;
i__29015_29717 = G__29737;
continue;
} else {
var vec__29032_29740 = cljs.core.first(seq__29012_29729__$1);
var k_29741 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29032_29740,(0),null);
var v_29742 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29032_29740,(1),null);
el.setAttributeNS((function (){var temp__5804__auto____$1 = cljs.core.namespace(k_29741);
if(cljs.core.truth_(temp__5804__auto____$1)){
var ns = temp__5804__auto____$1;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_29741),v_29742);


var G__29751 = cljs.core.next(seq__29012_29729__$1);
var G__29752 = null;
var G__29753 = (0);
var G__29754 = (0);
seq__29012_29713 = G__29751;
chunk__29013_29714 = G__29752;
count__29014_29715 = G__29753;
i__29015_29717 = G__29754;
continue;
}
} else {
}
}
break;
}

return el;
});
shadow.dom.svg_node = (function shadow$dom$svg_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$SVGElement$))))?true:false):false)){
return el.shadow$dom$SVGElement$_to_svg$arity$1(null, );
} else {
return el;

}
}
});
shadow.dom.make_svg_node = (function shadow$dom$make_svg_node(structure){
var vec__29057 = shadow.dom.destructure_node(shadow.dom.create_svg_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29057,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29057,(1),null);
var seq__29061_29762 = cljs.core.seq(node_children);
var chunk__29063_29763 = null;
var count__29064_29764 = (0);
var i__29065_29765 = (0);
while(true){
if((i__29065_29765 < count__29064_29764)){
var child_struct_29769 = chunk__29063_29763.cljs$core$IIndexed$_nth$arity$2(null, i__29065_29765);
if((!((child_struct_29769 == null)))){
if(typeof child_struct_29769 === 'string'){
var text_29771 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_29771),child_struct_29769].join(''));
} else {
var children_29773 = shadow.dom.svg_node(child_struct_29769);
if(cljs.core.seq_QMARK_(children_29773)){
var seq__29107_29777 = cljs.core.seq(children_29773);
var chunk__29109_29778 = null;
var count__29110_29779 = (0);
var i__29111_29780 = (0);
while(true){
if((i__29111_29780 < count__29110_29779)){
var child_29790 = chunk__29109_29778.cljs$core$IIndexed$_nth$arity$2(null, i__29111_29780);
if(cljs.core.truth_(child_29790)){
node.appendChild(child_29790);


var G__29793 = seq__29107_29777;
var G__29794 = chunk__29109_29778;
var G__29795 = count__29110_29779;
var G__29796 = (i__29111_29780 + (1));
seq__29107_29777 = G__29793;
chunk__29109_29778 = G__29794;
count__29110_29779 = G__29795;
i__29111_29780 = G__29796;
continue;
} else {
var G__29797 = seq__29107_29777;
var G__29798 = chunk__29109_29778;
var G__29799 = count__29110_29779;
var G__29800 = (i__29111_29780 + (1));
seq__29107_29777 = G__29797;
chunk__29109_29778 = G__29798;
count__29110_29779 = G__29799;
i__29111_29780 = G__29800;
continue;
}
} else {
var temp__5804__auto___29802 = cljs.core.seq(seq__29107_29777);
if(temp__5804__auto___29802){
var seq__29107_29803__$1 = temp__5804__auto___29802;
if(cljs.core.chunked_seq_QMARK_(seq__29107_29803__$1)){
var c__5525__auto___29805 = cljs.core.chunk_first(seq__29107_29803__$1);
var G__29806 = cljs.core.chunk_rest(seq__29107_29803__$1);
var G__29807 = c__5525__auto___29805;
var G__29808 = cljs.core.count(c__5525__auto___29805);
var G__29809 = (0);
seq__29107_29777 = G__29806;
chunk__29109_29778 = G__29807;
count__29110_29779 = G__29808;
i__29111_29780 = G__29809;
continue;
} else {
var child_29811 = cljs.core.first(seq__29107_29803__$1);
if(cljs.core.truth_(child_29811)){
node.appendChild(child_29811);


var G__29812 = cljs.core.next(seq__29107_29803__$1);
var G__29813 = null;
var G__29814 = (0);
var G__29815 = (0);
seq__29107_29777 = G__29812;
chunk__29109_29778 = G__29813;
count__29110_29779 = G__29814;
i__29111_29780 = G__29815;
continue;
} else {
var G__29816 = cljs.core.next(seq__29107_29803__$1);
var G__29817 = null;
var G__29818 = (0);
var G__29819 = (0);
seq__29107_29777 = G__29816;
chunk__29109_29778 = G__29817;
count__29110_29779 = G__29818;
i__29111_29780 = G__29819;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_29773);
}
}


var G__29820 = seq__29061_29762;
var G__29821 = chunk__29063_29763;
var G__29822 = count__29064_29764;
var G__29823 = (i__29065_29765 + (1));
seq__29061_29762 = G__29820;
chunk__29063_29763 = G__29821;
count__29064_29764 = G__29822;
i__29065_29765 = G__29823;
continue;
} else {
var G__29824 = seq__29061_29762;
var G__29825 = chunk__29063_29763;
var G__29826 = count__29064_29764;
var G__29827 = (i__29065_29765 + (1));
seq__29061_29762 = G__29824;
chunk__29063_29763 = G__29825;
count__29064_29764 = G__29826;
i__29065_29765 = G__29827;
continue;
}
} else {
var temp__5804__auto___29828 = cljs.core.seq(seq__29061_29762);
if(temp__5804__auto___29828){
var seq__29061_29829__$1 = temp__5804__auto___29828;
if(cljs.core.chunked_seq_QMARK_(seq__29061_29829__$1)){
var c__5525__auto___29830 = cljs.core.chunk_first(seq__29061_29829__$1);
var G__29832 = cljs.core.chunk_rest(seq__29061_29829__$1);
var G__29833 = c__5525__auto___29830;
var G__29834 = cljs.core.count(c__5525__auto___29830);
var G__29835 = (0);
seq__29061_29762 = G__29832;
chunk__29063_29763 = G__29833;
count__29064_29764 = G__29834;
i__29065_29765 = G__29835;
continue;
} else {
var child_struct_29836 = cljs.core.first(seq__29061_29829__$1);
if((!((child_struct_29836 == null)))){
if(typeof child_struct_29836 === 'string'){
var text_29837 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_29837),child_struct_29836].join(''));
} else {
var children_29840 = shadow.dom.svg_node(child_struct_29836);
if(cljs.core.seq_QMARK_(children_29840)){
var seq__29122_29844 = cljs.core.seq(children_29840);
var chunk__29124_29845 = null;
var count__29125_29846 = (0);
var i__29126_29847 = (0);
while(true){
if((i__29126_29847 < count__29125_29846)){
var child_29849 = chunk__29124_29845.cljs$core$IIndexed$_nth$arity$2(null, i__29126_29847);
if(cljs.core.truth_(child_29849)){
node.appendChild(child_29849);


var G__29850 = seq__29122_29844;
var G__29851 = chunk__29124_29845;
var G__29852 = count__29125_29846;
var G__29853 = (i__29126_29847 + (1));
seq__29122_29844 = G__29850;
chunk__29124_29845 = G__29851;
count__29125_29846 = G__29852;
i__29126_29847 = G__29853;
continue;
} else {
var G__29855 = seq__29122_29844;
var G__29856 = chunk__29124_29845;
var G__29857 = count__29125_29846;
var G__29858 = (i__29126_29847 + (1));
seq__29122_29844 = G__29855;
chunk__29124_29845 = G__29856;
count__29125_29846 = G__29857;
i__29126_29847 = G__29858;
continue;
}
} else {
var temp__5804__auto___29859__$1 = cljs.core.seq(seq__29122_29844);
if(temp__5804__auto___29859__$1){
var seq__29122_29860__$1 = temp__5804__auto___29859__$1;
if(cljs.core.chunked_seq_QMARK_(seq__29122_29860__$1)){
var c__5525__auto___29861 = cljs.core.chunk_first(seq__29122_29860__$1);
var G__29862 = cljs.core.chunk_rest(seq__29122_29860__$1);
var G__29863 = c__5525__auto___29861;
var G__29864 = cljs.core.count(c__5525__auto___29861);
var G__29865 = (0);
seq__29122_29844 = G__29862;
chunk__29124_29845 = G__29863;
count__29125_29846 = G__29864;
i__29126_29847 = G__29865;
continue;
} else {
var child_29866 = cljs.core.first(seq__29122_29860__$1);
if(cljs.core.truth_(child_29866)){
node.appendChild(child_29866);


var G__29867 = cljs.core.next(seq__29122_29860__$1);
var G__29868 = null;
var G__29869 = (0);
var G__29870 = (0);
seq__29122_29844 = G__29867;
chunk__29124_29845 = G__29868;
count__29125_29846 = G__29869;
i__29126_29847 = G__29870;
continue;
} else {
var G__29871 = cljs.core.next(seq__29122_29860__$1);
var G__29872 = null;
var G__29873 = (0);
var G__29874 = (0);
seq__29122_29844 = G__29871;
chunk__29124_29845 = G__29872;
count__29125_29846 = G__29873;
i__29126_29847 = G__29874;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_29840);
}
}


var G__29917 = cljs.core.next(seq__29061_29829__$1);
var G__29918 = null;
var G__29919 = (0);
var G__29920 = (0);
seq__29061_29762 = G__29917;
chunk__29063_29763 = G__29918;
count__29064_29764 = G__29919;
i__29065_29765 = G__29920;
continue;
} else {
var G__29930 = cljs.core.next(seq__29061_29829__$1);
var G__29931 = null;
var G__29932 = (0);
var G__29933 = (0);
seq__29061_29762 = G__29930;
chunk__29063_29763 = G__29931;
count__29064_29764 = G__29932;
i__29065_29765 = G__29933;
continue;
}
}
} else {
}
}
break;
}

return node;
});
(shadow.dom.SVGElement["string"] = true);

(shadow.dom._to_svg["string"] = (function (this$){
if((this$ instanceof cljs.core.Keyword)){
return shadow.dom.make_svg_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$], null));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("strings cannot be in svgs",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"this","this",-611633625),this$], null));
}
}));

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_svg_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_svg,this$__$1);
}));

(shadow.dom.SVGElement["null"] = true);

(shadow.dom._to_svg["null"] = (function (_){
return null;
}));
shadow.dom.svg = (function shadow$dom$svg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___29954 = arguments.length;
var i__5727__auto___29955 = (0);
while(true){
if((i__5727__auto___29955 < len__5726__auto___29954)){
args__5732__auto__.push((arguments[i__5727__auto___29955]));

var G__29960 = (i__5727__auto___29955 + (1));
i__5727__auto___29955 = G__29960;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (attrs,children){
return shadow.dom._to_svg(cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),attrs], null),children)));
}));

(shadow.dom.svg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.dom.svg.cljs$lang$applyTo = (function (seq29156){
var G__29157 = cljs.core.first(seq29156);
var seq29156__$1 = cljs.core.next(seq29156);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__29157,seq29156__$1);
}));


//# sourceMappingURL=shadow.dom.js.map
