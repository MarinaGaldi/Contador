goog.provide('cljs.repl');
cljs.repl.print_doc = (function cljs$repl$print_doc(p__35868){
var map__35873 = p__35868;
var map__35873__$1 = cljs.core.__destructure_map(map__35873);
var m = map__35873__$1;
var n = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35873__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var nm = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35873__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["-------------------------"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return [(function (){var temp__5804__auto__ = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns),"/"].join('');
} else {
return null;
}
})(),cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('');
}
})()], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Protocol"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m))){
var seq__35880_36438 = cljs.core.seq(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m));
var chunk__35881_36439 = null;
var count__35882_36440 = (0);
var i__35883_36441 = (0);
while(true){
if((i__35883_36441 < count__35882_36440)){
var f_36442 = chunk__35881_36439.cljs$core$IIndexed$_nth$arity$2(null, i__35883_36441);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_36442], 0));


var G__36443 = seq__35880_36438;
var G__36444 = chunk__35881_36439;
var G__36445 = count__35882_36440;
var G__36446 = (i__35883_36441 + (1));
seq__35880_36438 = G__36443;
chunk__35881_36439 = G__36444;
count__35882_36440 = G__36445;
i__35883_36441 = G__36446;
continue;
} else {
var temp__5804__auto___36447 = cljs.core.seq(seq__35880_36438);
if(temp__5804__auto___36447){
var seq__35880_36448__$1 = temp__5804__auto___36447;
if(cljs.core.chunked_seq_QMARK_(seq__35880_36448__$1)){
var c__5525__auto___36449 = cljs.core.chunk_first(seq__35880_36448__$1);
var G__36450 = cljs.core.chunk_rest(seq__35880_36448__$1);
var G__36451 = c__5525__auto___36449;
var G__36452 = cljs.core.count(c__5525__auto___36449);
var G__36453 = (0);
seq__35880_36438 = G__36450;
chunk__35881_36439 = G__36451;
count__35882_36440 = G__36452;
i__35883_36441 = G__36453;
continue;
} else {
var f_36463 = cljs.core.first(seq__35880_36448__$1);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_36463], 0));


var G__36466 = cljs.core.next(seq__35880_36448__$1);
var G__36467 = null;
var G__36468 = (0);
var G__36469 = (0);
seq__35880_36438 = G__36466;
chunk__35881_36439 = G__36467;
count__35882_36440 = G__36468;
i__35883_36441 = G__36469;
continue;
}
} else {
}
}
break;
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m))){
var arglists_36471 = new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m);
}
})())){
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([arglists_36471], 0));
} else {
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),cljs.core.first(arglists_36471)))?cljs.core.second(arglists_36471):arglists_36471)], 0));
}
} else {
}
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"special-form","special-form",-1326536374).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Special Form"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.contains_QMARK_(m,new cljs.core.Keyword(null,"url","url",276297046))){
if(cljs.core.truth_(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
} else {
return null;
}
} else {
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/special_forms#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Macro"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["REPL Special Function"], 0));
} else {
}

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
var seq__35974_36479 = cljs.core.seq(new cljs.core.Keyword(null,"methods","methods",453930866).cljs$core$IFn$_invoke$arity$1(m));
var chunk__35975_36480 = null;
var count__35976_36481 = (0);
var i__35977_36482 = (0);
while(true){
if((i__35977_36482 < count__35976_36481)){
var vec__36015_36483 = chunk__35975_36480.cljs$core$IIndexed$_nth$arity$2(null, i__35977_36482);
var name_36484 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36015_36483,(0),null);
var map__36018_36485 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36015_36483,(1),null);
var map__36018_36486__$1 = cljs.core.__destructure_map(map__36018_36485);
var doc_36487 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36018_36486__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_36488 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36018_36486__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_36484], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_36488], 0));

if(cljs.core.truth_(doc_36487)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_36487], 0));
} else {
}


var G__36489 = seq__35974_36479;
var G__36490 = chunk__35975_36480;
var G__36491 = count__35976_36481;
var G__36492 = (i__35977_36482 + (1));
seq__35974_36479 = G__36489;
chunk__35975_36480 = G__36490;
count__35976_36481 = G__36491;
i__35977_36482 = G__36492;
continue;
} else {
var temp__5804__auto___36493 = cljs.core.seq(seq__35974_36479);
if(temp__5804__auto___36493){
var seq__35974_36494__$1 = temp__5804__auto___36493;
if(cljs.core.chunked_seq_QMARK_(seq__35974_36494__$1)){
var c__5525__auto___36495 = cljs.core.chunk_first(seq__35974_36494__$1);
var G__36496 = cljs.core.chunk_rest(seq__35974_36494__$1);
var G__36497 = c__5525__auto___36495;
var G__36498 = cljs.core.count(c__5525__auto___36495);
var G__36499 = (0);
seq__35974_36479 = G__36496;
chunk__35975_36480 = G__36497;
count__35976_36481 = G__36498;
i__35977_36482 = G__36499;
continue;
} else {
var vec__36051_36500 = cljs.core.first(seq__35974_36494__$1);
var name_36501 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36051_36500,(0),null);
var map__36056_36502 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36051_36500,(1),null);
var map__36056_36503__$1 = cljs.core.__destructure_map(map__36056_36502);
var doc_36504 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36056_36503__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_36505 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36056_36503__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_36501], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_36505], 0));

if(cljs.core.truth_(doc_36504)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_36504], 0));
} else {
}


var G__36506 = cljs.core.next(seq__35974_36494__$1);
var G__36507 = null;
var G__36508 = (0);
var G__36509 = (0);
seq__35974_36479 = G__36506;
chunk__35975_36480 = G__36507;
count__35976_36481 = G__36508;
i__35977_36482 = G__36509;
continue;
}
} else {
}
}
break;
}
} else {
}

if(cljs.core.truth_(n)){
var temp__5804__auto__ = cljs.spec.alpha.get_spec(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ns_name(n)),cljs.core.name(nm)));
if(cljs.core.truth_(temp__5804__auto__)){
var fnspec = temp__5804__auto__;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));

var seq__36059 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"ret","ret",-468222814),new cljs.core.Keyword(null,"fn","fn",-1175266204)], null));
var chunk__36060 = null;
var count__36061 = (0);
var i__36062 = (0);
while(true){
if((i__36062 < count__36061)){
var role = chunk__36060.cljs$core$IIndexed$_nth$arity$2(null, i__36062);
var temp__5804__auto___36513__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5804__auto___36513__$1)){
var spec_36517 = temp__5804__auto___36513__$1;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_36517)], 0));
} else {
}


var G__36519 = seq__36059;
var G__36520 = chunk__36060;
var G__36521 = count__36061;
var G__36522 = (i__36062 + (1));
seq__36059 = G__36519;
chunk__36060 = G__36520;
count__36061 = G__36521;
i__36062 = G__36522;
continue;
} else {
var temp__5804__auto____$1 = cljs.core.seq(seq__36059);
if(temp__5804__auto____$1){
var seq__36059__$1 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(seq__36059__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__36059__$1);
var G__36523 = cljs.core.chunk_rest(seq__36059__$1);
var G__36524 = c__5525__auto__;
var G__36525 = cljs.core.count(c__5525__auto__);
var G__36526 = (0);
seq__36059 = G__36523;
chunk__36060 = G__36524;
count__36061 = G__36525;
i__36062 = G__36526;
continue;
} else {
var role = cljs.core.first(seq__36059__$1);
var temp__5804__auto___36527__$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5804__auto___36527__$2)){
var spec_36528 = temp__5804__auto___36527__$2;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_36528)], 0));
} else {
}


var G__36536 = cljs.core.next(seq__36059__$1);
var G__36537 = null;
var G__36538 = (0);
var G__36539 = (0);
seq__36059 = G__36536;
chunk__36060 = G__36537;
count__36061 = G__36538;
i__36062 = G__36539;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Constructs a data representation for a Error with keys:
 *  :cause - root cause message
 *  :phase - error phase
 *  :via - cause chain, with cause keys:
 *           :type - exception class symbol
 *           :message - exception message
 *           :data - ex-data
 *           :at - top stack element
 *  :trace - root cause stack elements
 */
cljs.repl.Error__GT_map = (function cljs$repl$Error__GT_map(o){
return cljs.core.Throwable__GT_map(o);
});
/**
 * Returns an analysis of the phase, error, cause, and location of an error that occurred
 *   based on Throwable data, as returned by Throwable->map. All attributes other than phase
 *   are optional:
 *  :clojure.error/phase - keyword phase indicator, one of:
 *    :read-source :compile-syntax-check :compilation :macro-syntax-check :macroexpansion
 *    :execution :read-eval-result :print-eval-result
 *  :clojure.error/source - file name (no path)
 *  :clojure.error/line - integer line number
 *  :clojure.error/column - integer column number
 *  :clojure.error/symbol - symbol being expanded/compiled/invoked
 *  :clojure.error/class - cause exception class symbol
 *  :clojure.error/cause - cause exception message
 *  :clojure.error/spec - explain-data for spec error
 */
cljs.repl.ex_triage = (function cljs$repl$ex_triage(datafied_throwable){
var map__36126 = datafied_throwable;
var map__36126__$1 = cljs.core.__destructure_map(map__36126);
var via = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36126__$1,new cljs.core.Keyword(null,"via","via",-1904457336));
var trace = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36126__$1,new cljs.core.Keyword(null,"trace","trace",-1082747415));
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__36126__$1,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"execution","execution",253283524));
var map__36127 = cljs.core.last(via);
var map__36127__$1 = cljs.core.__destructure_map(map__36127);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36127__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36127__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36127__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var map__36128 = data;
var map__36128__$1 = cljs.core.__destructure_map(map__36128);
var problems = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36128__$1,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814));
var fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36128__$1,new cljs.core.Keyword("cljs.spec.alpha","fn","cljs.spec.alpha/fn",408600443));
var caller = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36128__$1,new cljs.core.Keyword("cljs.spec.test.alpha","caller","cljs.spec.test.alpha/caller",-398302390));
var map__36129 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.first(via));
var map__36129__$1 = cljs.core.__destructure_map(map__36129);
var top_data = map__36129__$1;
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36129__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var G__36133 = phase;
var G__36133__$1 = (((G__36133 instanceof cljs.core.Keyword))?G__36133.fqn:null);
switch (G__36133__$1) {
case "read-source":
var map__36136 = data;
var map__36136__$1 = cljs.core.__destructure_map(map__36136);
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36136__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36136__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var G__36144 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.second(via)),top_data], 0));
var G__36144__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36144,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__36144);
var G__36144__$2 = (cljs.core.truth_((function (){var fexpr__36147 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__36147.cljs$core$IFn$_invoke$arity$1 ? fexpr__36147.cljs$core$IFn$_invoke$arity$1(source) : fexpr__36147.call(null, source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__36144__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__36144__$1);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36144__$2,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__36144__$2;
}

break;
case "compile-syntax-check":
case "compilation":
case "macro-syntax-check":
case "macroexpansion":
var G__36175 = top_data;
var G__36175__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36175,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__36175);
var G__36175__$2 = (cljs.core.truth_((function (){var fexpr__36179 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__36179.cljs$core$IFn$_invoke$arity$1 ? fexpr__36179.cljs$core$IFn$_invoke$arity$1(source) : fexpr__36179.call(null, source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__36175__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__36175__$1);
var G__36175__$3 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36175__$2,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__36175__$2);
var G__36175__$4 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36175__$3,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__36175__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36175__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__36175__$4;
}

break;
case "read-eval-result":
case "print-eval-result":
var vec__36185 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36185,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36185,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36185,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36185,(3),null);
var G__36191 = top_data;
var G__36191__$1 = (cljs.core.truth_(line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36191,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),line):G__36191);
var G__36191__$2 = (cljs.core.truth_(file)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36191__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file):G__36191__$1);
var G__36191__$3 = (cljs.core.truth_((function (){var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36191__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null))):G__36191__$2);
var G__36191__$4 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36191__$3,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__36191__$3);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36191__$4,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__36191__$4;
}

break;
case "execution":
var vec__36217 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36217,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36217,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36217,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36217,(3),null);
var file__$1 = cljs.core.first(cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__36114_SHARP_){
var or__5002__auto__ = (p1__36114_SHARP_ == null);
if(or__5002__auto__){
return or__5002__auto__;
} else {
var fexpr__36220 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__36220.cljs$core$IFn$_invoke$arity$1 ? fexpr__36220.cljs$core$IFn$_invoke$arity$1(p1__36114_SHARP_) : fexpr__36220.call(null, p1__36114_SHARP_));
}
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(caller),file], null)));
var err_line = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(caller);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return line;
}
})();
var G__36224 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type], null);
var G__36224__$1 = (cljs.core.truth_(err_line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36224,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),err_line):G__36224);
var G__36224__$2 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36224__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__36224__$1);
var G__36224__$3 = (cljs.core.truth_((function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36224__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null));
}
})()):G__36224__$2);
var G__36224__$4 = (cljs.core.truth_(file__$1)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36224__$3,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file__$1):G__36224__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36224__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__36224__$4;
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__36133__$1)].join('')));

}
})(),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),phase);
});
/**
 * Returns a string from exception data, as produced by ex-triage.
 *   The first line summarizes the exception phase and location.
 *   The subsequent lines describe the cause.
 */
cljs.repl.ex_str = (function cljs$repl$ex_str(p__36297){
var map__36298 = p__36297;
var map__36298__$1 = cljs.core.__destructure_map(map__36298);
var triage_data = map__36298__$1;
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36298__$1,new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36298__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36298__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36298__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var symbol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36298__$1,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36298__$1,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890));
var cause = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36298__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742));
var spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36298__$1,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595));
var loc = [cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = source;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "<cljs repl>";
}
})()),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = line;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (1);
}
})()),(cljs.core.truth_(column)?[":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column)].join(''):"")].join('');
var class_name = cljs.core.name((function (){var or__5002__auto__ = class$;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var simple_class = class_name;
var cause_type = ((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["RuntimeException",null,"Exception",null], null), null),simple_class))?"":[" (",simple_class,")"].join(''));
var format = goog.string.format;
var G__36350 = phase;
var G__36350__$1 = (((G__36350 instanceof cljs.core.Keyword))?G__36350.fqn:null);
switch (G__36350__$1) {
case "read-source":
return (format.cljs$core$IFn$_invoke$arity$3 ? format.cljs$core$IFn$_invoke$arity$3("Syntax error reading source at (%s).\n%s\n",loc,cause) : format.call(null, "Syntax error reading source at (%s).\n%s\n",loc,cause));

break;
case "macro-syntax-check":
var G__36351 = "Syntax error macroexpanding %sat (%s).\n%s";
var G__36352 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__36353 = loc;
var G__36354 = (cljs.core.truth_(spec)?(function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__36358_36574 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__36359_36575 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__36360_36576 = true;
var _STAR_print_fn_STAR__temp_val__36361_36577 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__36360_36576);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__36361_36577);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__36270_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__36270_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__36359_36575);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__36358_36574);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})():(format.cljs$core$IFn$_invoke$arity$2 ? format.cljs$core$IFn$_invoke$arity$2("%s\n",cause) : format.call(null, "%s\n",cause)));
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__36351,G__36352,G__36353,G__36354) : format.call(null, G__36351,G__36352,G__36353,G__36354));

break;
case "macroexpansion":
var G__36375 = "Unexpected error%s macroexpanding %sat (%s).\n%s\n";
var G__36376 = cause_type;
var G__36377 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__36378 = loc;
var G__36379 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__36375,G__36376,G__36377,G__36378,G__36379) : format.call(null, G__36375,G__36376,G__36377,G__36378,G__36379));

break;
case "compile-syntax-check":
var G__36380 = "Syntax error%s compiling %sat (%s).\n%s\n";
var G__36381 = cause_type;
var G__36382 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__36383 = loc;
var G__36384 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__36380,G__36381,G__36382,G__36383,G__36384) : format.call(null, G__36380,G__36381,G__36382,G__36383,G__36384));

break;
case "compilation":
var G__36385 = "Unexpected error%s compiling %sat (%s).\n%s\n";
var G__36386 = cause_type;
var G__36387 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__36388 = loc;
var G__36389 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__36385,G__36386,G__36387,G__36388,G__36389) : format.call(null, G__36385,G__36386,G__36387,G__36388,G__36389));

break;
case "read-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null, "Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "print-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null, "Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "execution":
if(cljs.core.truth_(spec)){
var G__36398 = "Execution error - invalid arguments to %s at (%s).\n%s";
var G__36399 = symbol;
var G__36400 = loc;
var G__36401 = (function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__36404_36582 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__36405_36583 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__36406_36584 = true;
var _STAR_print_fn_STAR__temp_val__36407_36585 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__36406_36584);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__36407_36585);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__36287_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__36287_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__36405_36583);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__36404_36582);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})();
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__36398,G__36399,G__36400,G__36401) : format.call(null, G__36398,G__36399,G__36400,G__36401));
} else {
var G__36413 = "Execution error%s at %s(%s).\n%s\n";
var G__36414 = cause_type;
var G__36415 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__36416 = loc;
var G__36417 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__36413,G__36414,G__36415,G__36416,G__36417) : format.call(null, G__36413,G__36414,G__36415,G__36416,G__36417));
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__36350__$1)].join('')));

}
});
cljs.repl.error__GT_str = (function cljs$repl$error__GT_str(error){
return cljs.repl.ex_str(cljs.repl.ex_triage(cljs.repl.Error__GT_map(error)));
});

//# sourceMappingURL=cljs.repl.js.map
