goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async31045 = (function (f,blockable,meta31046){
this.f = f;
this.blockable = blockable;
this.meta31046 = meta31046;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async31045.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_31047,meta31046__$1){
var self__ = this;
var _31047__$1 = this;
return (new cljs.core.async.t_cljs$core$async31045(self__.f,self__.blockable,meta31046__$1));
}));

(cljs.core.async.t_cljs$core$async31045.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_31047){
var self__ = this;
var _31047__$1 = this;
return self__.meta31046;
}));

(cljs.core.async.t_cljs$core$async31045.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async31045.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async31045.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async31045.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async31045.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta31046","meta31046",-751795223,null)], null);
}));

(cljs.core.async.t_cljs$core$async31045.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async31045.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async31045");

(cljs.core.async.t_cljs$core$async31045.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async31045");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async31045.
 */
cljs.core.async.__GT_t_cljs$core$async31045 = (function cljs$core$async$__GT_t_cljs$core$async31045(f,blockable,meta31046){
return (new cljs.core.async.t_cljs$core$async31045(f,blockable,meta31046));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__31040 = arguments.length;
switch (G__31040) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async31045(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__31058 = arguments.length;
switch (G__31058) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error(["Assert failed: ","buffer must be supplied when transducer is","\n","buf-or-n"].join('')));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed. See chan for the semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__31063 = arguments.length;
switch (G__31063) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__31070 = arguments.length;
switch (G__31070) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_34288 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_34288) : fn1.call(null, val_34288));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_34288) : fn1.call(null, val_34288));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__31083 = arguments.length;
switch (G__31083) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5802__auto__)){
var ret = temp__5802__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5802__auto__)){
var retb = temp__5802__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null, ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null, ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5593__auto___34295 = n;
var x_34296 = (0);
while(true){
if((x_34296 < n__5593__auto___34295)){
(a[x_34296] = x_34296);

var G__34297 = (x_34296 + (1));
x_34296 = G__34297;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async31115 = (function (flag,meta31116){
this.flag = flag;
this.meta31116 = meta31116;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async31115.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_31117,meta31116__$1){
var self__ = this;
var _31117__$1 = this;
return (new cljs.core.async.t_cljs$core$async31115(self__.flag,meta31116__$1));
}));

(cljs.core.async.t_cljs$core$async31115.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_31117){
var self__ = this;
var _31117__$1 = this;
return self__.meta31116;
}));

(cljs.core.async.t_cljs$core$async31115.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async31115.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async31115.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async31115.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async31115.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta31116","meta31116",79610267,null)], null);
}));

(cljs.core.async.t_cljs$core$async31115.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async31115.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async31115");

(cljs.core.async.t_cljs$core$async31115.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async31115");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async31115.
 */
cljs.core.async.__GT_t_cljs$core$async31115 = (function cljs$core$async$__GT_t_cljs$core$async31115(flag,meta31116){
return (new cljs.core.async.t_cljs$core$async31115(flag,meta31116));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async31115(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async31149 = (function (flag,cb,meta31150){
this.flag = flag;
this.cb = cb;
this.meta31150 = meta31150;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async31149.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_31151,meta31150__$1){
var self__ = this;
var _31151__$1 = this;
return (new cljs.core.async.t_cljs$core$async31149(self__.flag,self__.cb,meta31150__$1));
}));

(cljs.core.async.t_cljs$core$async31149.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_31151){
var self__ = this;
var _31151__$1 = this;
return self__.meta31150;
}));

(cljs.core.async.t_cljs$core$async31149.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async31149.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async31149.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async31149.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async31149.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta31150","meta31150",1955243389,null)], null);
}));

(cljs.core.async.t_cljs$core$async31149.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async31149.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async31149");

(cljs.core.async.t_cljs$core$async31149.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async31149");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async31149.
 */
cljs.core.async.__GT_t_cljs$core$async31149 = (function cljs$core$async$__GT_t_cljs$core$async31149(flag,cb,meta31150){
return (new cljs.core.async.t_cljs$core$async31149(flag,cb,meta31150));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async31149(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error(["Assert failed: ","alts must have at least one channel operation","\n","(pos? (count ports))"].join('')));
}

var flag = cljs.core.async.alt_flag();
var ports__$1 = cljs.core.vec(ports);
var n = cljs.core.count(ports__$1);
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null, (0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null, (1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,ports__$1,n,idxs,priority){
return (function (p1__31169_SHARP_){
var G__31180 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__31169_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__31180) : fret.call(null, G__31180));
});})(i,val,idx,port,wport,flag,ports__$1,n,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,ports__$1,n,idxs,priority){
return (function (p1__31170_SHARP_){
var G__31181 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__31170_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__31181) : fret.call(null, G__31181));
});})(i,idx,port,wport,flag,ports__$1,n,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5002__auto__ = wport;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return port;
}
})()], null));
} else {
var G__34322 = (i + (1));
i = G__34322;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5002__auto__ = ret;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5804__auto__ = (function (){var and__5000__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null, );
if(cljs.core.truth_(and__5000__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null, );
} else {
return and__5000__auto__;
}
})();
if(cljs.core.truth_(temp__5804__auto__)){
var got = temp__5804__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___34323 = arguments.length;
var i__5727__auto___34324 = (0);
while(true){
if((i__5727__auto___34324 < len__5726__auto___34323)){
args__5732__auto__.push((arguments[i__5727__auto___34324]));

var G__34325 = (i__5727__auto___34324 + (1));
i__5727__auto___34324 = G__34325;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__31194){
var map__31195 = p__31194;
var map__31195__$1 = cljs.core.__destructure_map(map__31195);
var opts = map__31195__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq31186){
var G__31188 = cljs.core.first(seq31186);
var seq31186__$1 = cljs.core.next(seq31186);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__31188,seq31186__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__31214 = arguments.length;
switch (G__31214) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__30965__auto___34352 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_31270){
var state_val_31276 = (state_31270[(1)]);
if((state_val_31276 === (7))){
var inst_31256 = (state_31270[(2)]);
var state_31270__$1 = state_31270;
var statearr_31298_34354 = state_31270__$1;
(statearr_31298_34354[(2)] = inst_31256);

(statearr_31298_34354[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31276 === (1))){
var state_31270__$1 = state_31270;
var statearr_31299_34355 = state_31270__$1;
(statearr_31299_34355[(2)] = null);

(statearr_31299_34355[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31276 === (4))){
var inst_31237 = (state_31270[(7)]);
var inst_31237__$1 = (state_31270[(2)]);
var inst_31239 = (inst_31237__$1 == null);
var state_31270__$1 = (function (){var statearr_31302 = state_31270;
(statearr_31302[(7)] = inst_31237__$1);

return statearr_31302;
})();
if(cljs.core.truth_(inst_31239)){
var statearr_31303_34357 = state_31270__$1;
(statearr_31303_34357[(1)] = (5));

} else {
var statearr_31304_34358 = state_31270__$1;
(statearr_31304_34358[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31276 === (13))){
var state_31270__$1 = state_31270;
var statearr_31308_34359 = state_31270__$1;
(statearr_31308_34359[(2)] = null);

(statearr_31308_34359[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31276 === (6))){
var inst_31237 = (state_31270[(7)]);
var state_31270__$1 = state_31270;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_31270__$1,(11),to,inst_31237);
} else {
if((state_val_31276 === (3))){
var inst_31258 = (state_31270[(2)]);
var state_31270__$1 = state_31270;
return cljs.core.async.impl.ioc_helpers.return_chan(state_31270__$1,inst_31258);
} else {
if((state_val_31276 === (12))){
var state_31270__$1 = state_31270;
var statearr_31343_34361 = state_31270__$1;
(statearr_31343_34361[(2)] = null);

(statearr_31343_34361[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31276 === (2))){
var state_31270__$1 = state_31270;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_31270__$1,(4),from);
} else {
if((state_val_31276 === (11))){
var inst_31249 = (state_31270[(2)]);
var state_31270__$1 = state_31270;
if(cljs.core.truth_(inst_31249)){
var statearr_31352_34363 = state_31270__$1;
(statearr_31352_34363[(1)] = (12));

} else {
var statearr_31353_34364 = state_31270__$1;
(statearr_31353_34364[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31276 === (9))){
var state_31270__$1 = state_31270;
var statearr_31354_34365 = state_31270__$1;
(statearr_31354_34365[(2)] = null);

(statearr_31354_34365[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31276 === (5))){
var state_31270__$1 = state_31270;
if(cljs.core.truth_(close_QMARK_)){
var statearr_31356_34366 = state_31270__$1;
(statearr_31356_34366[(1)] = (8));

} else {
var statearr_31359_34367 = state_31270__$1;
(statearr_31359_34367[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31276 === (14))){
var inst_31254 = (state_31270[(2)]);
var state_31270__$1 = state_31270;
var statearr_31363_34368 = state_31270__$1;
(statearr_31363_34368[(2)] = inst_31254);

(statearr_31363_34368[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31276 === (10))){
var inst_31246 = (state_31270[(2)]);
var state_31270__$1 = state_31270;
var statearr_31371_34369 = state_31270__$1;
(statearr_31371_34369[(2)] = inst_31246);

(statearr_31371_34369[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31276 === (8))){
var inst_31243 = cljs.core.async.close_BANG_(to);
var state_31270__$1 = state_31270;
var statearr_31383_34370 = state_31270__$1;
(statearr_31383_34370[(2)] = inst_31243);

(statearr_31383_34370[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__30653__auto__ = null;
var cljs$core$async$state_machine__30653__auto____0 = (function (){
var statearr_31404 = [null,null,null,null,null,null,null,null];
(statearr_31404[(0)] = cljs$core$async$state_machine__30653__auto__);

(statearr_31404[(1)] = (1));

return statearr_31404;
});
var cljs$core$async$state_machine__30653__auto____1 = (function (state_31270){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_31270);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e31419){var ex__30656__auto__ = e31419;
var statearr_31420_34371 = state_31270;
(statearr_31420_34371[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_31270[(4)]))){
var statearr_31425_34372 = state_31270;
(statearr_31425_34372[(1)] = cljs.core.first((state_31270[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__34373 = state_31270;
state_31270 = G__34373;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$state_machine__30653__auto__ = function(state_31270){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30653__auto____1.call(this,state_31270);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30653__auto____0;
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30653__auto____1;
return cljs$core$async$state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_31439 = f__30966__auto__();
(statearr_31439[(6)] = c__30965__auto___34352);

return statearr_31439;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__31469){
var vec__31470 = p__31469;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31470,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31470,(1),null);
var job = vec__31470;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__30965__auto___34382 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_31480){
var state_val_31482 = (state_31480[(1)]);
if((state_val_31482 === (1))){
var state_31480__$1 = state_31480;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_31480__$1,(2),res,v);
} else {
if((state_val_31482 === (2))){
var inst_31477 = (state_31480[(2)]);
var inst_31478 = cljs.core.async.close_BANG_(res);
var state_31480__$1 = (function (){var statearr_31496 = state_31480;
(statearr_31496[(7)] = inst_31477);

return statearr_31496;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_31480__$1,inst_31478);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____0 = (function (){
var statearr_31504 = [null,null,null,null,null,null,null,null];
(statearr_31504[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__);

(statearr_31504[(1)] = (1));

return statearr_31504;
});
var cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____1 = (function (state_31480){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_31480);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e31508){var ex__30656__auto__ = e31508;
var statearr_31509_34393 = state_31480;
(statearr_31509_34393[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_31480[(4)]))){
var statearr_31511_34394 = state_31480;
(statearr_31511_34394[(1)] = cljs.core.first((state_31480[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__34396 = state_31480;
state_31480 = G__34396;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__ = function(state_31480){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____1.call(this,state_31480);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_31525 = f__30966__auto__();
(statearr_31525[(6)] = c__30965__auto___34382);

return statearr_31525;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__31535){
var vec__31537 = p__31535;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31537,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31537,(1),null);
var job = vec__31537;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null, v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5593__auto___34397 = n;
var __34398 = (0);
while(true){
if((__34398 < n__5593__auto___34397)){
var G__31545_34399 = type;
var G__31545_34400__$1 = (((G__31545_34399 instanceof cljs.core.Keyword))?G__31545_34399.fqn:null);
switch (G__31545_34400__$1) {
case "compute":
var c__30965__auto___34404 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__34398,c__30965__auto___34404,G__31545_34399,G__31545_34400__$1,n__5593__auto___34397,jobs,results,process__$1,async){
return (function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = ((function (__34398,c__30965__auto___34404,G__31545_34399,G__31545_34400__$1,n__5593__auto___34397,jobs,results,process__$1,async){
return (function (state_31566){
var state_val_31567 = (state_31566[(1)]);
if((state_val_31567 === (1))){
var state_31566__$1 = state_31566;
var statearr_31568_34412 = state_31566__$1;
(statearr_31568_34412[(2)] = null);

(statearr_31568_34412[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31567 === (2))){
var state_31566__$1 = state_31566;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_31566__$1,(4),jobs);
} else {
if((state_val_31567 === (3))){
var inst_31563 = (state_31566[(2)]);
var state_31566__$1 = state_31566;
return cljs.core.async.impl.ioc_helpers.return_chan(state_31566__$1,inst_31563);
} else {
if((state_val_31567 === (4))){
var inst_31551 = (state_31566[(2)]);
var inst_31552 = process__$1(inst_31551);
var state_31566__$1 = state_31566;
if(cljs.core.truth_(inst_31552)){
var statearr_31582_34426 = state_31566__$1;
(statearr_31582_34426[(1)] = (5));

} else {
var statearr_31583_34427 = state_31566__$1;
(statearr_31583_34427[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31567 === (5))){
var state_31566__$1 = state_31566;
var statearr_31584_34428 = state_31566__$1;
(statearr_31584_34428[(2)] = null);

(statearr_31584_34428[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31567 === (6))){
var state_31566__$1 = state_31566;
var statearr_31586_34430 = state_31566__$1;
(statearr_31586_34430[(2)] = null);

(statearr_31586_34430[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31567 === (7))){
var inst_31558 = (state_31566[(2)]);
var state_31566__$1 = state_31566;
var statearr_31587_34431 = state_31566__$1;
(statearr_31587_34431[(2)] = inst_31558);

(statearr_31587_34431[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__34398,c__30965__auto___34404,G__31545_34399,G__31545_34400__$1,n__5593__auto___34397,jobs,results,process__$1,async))
;
return ((function (__34398,switch__30652__auto__,c__30965__auto___34404,G__31545_34399,G__31545_34400__$1,n__5593__auto___34397,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____0 = (function (){
var statearr_31590 = [null,null,null,null,null,null,null];
(statearr_31590[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__);

(statearr_31590[(1)] = (1));

return statearr_31590;
});
var cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____1 = (function (state_31566){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_31566);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e31598){var ex__30656__auto__ = e31598;
var statearr_31599_34432 = state_31566;
(statearr_31599_34432[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_31566[(4)]))){
var statearr_31600_34433 = state_31566;
(statearr_31600_34433[(1)] = cljs.core.first((state_31566[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__34434 = state_31566;
state_31566 = G__34434;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__ = function(state_31566){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____1.call(this,state_31566);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__;
})()
;})(__34398,switch__30652__auto__,c__30965__auto___34404,G__31545_34399,G__31545_34400__$1,n__5593__auto___34397,jobs,results,process__$1,async))
})();
var state__30967__auto__ = (function (){var statearr_31605 = f__30966__auto__();
(statearr_31605[(6)] = c__30965__auto___34404);

return statearr_31605;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
});})(__34398,c__30965__auto___34404,G__31545_34399,G__31545_34400__$1,n__5593__auto___34397,jobs,results,process__$1,async))
);


break;
case "async":
var c__30965__auto___34435 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__34398,c__30965__auto___34435,G__31545_34399,G__31545_34400__$1,n__5593__auto___34397,jobs,results,process__$1,async){
return (function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = ((function (__34398,c__30965__auto___34435,G__31545_34399,G__31545_34400__$1,n__5593__auto___34397,jobs,results,process__$1,async){
return (function (state_31619){
var state_val_31620 = (state_31619[(1)]);
if((state_val_31620 === (1))){
var state_31619__$1 = state_31619;
var statearr_31625_34438 = state_31619__$1;
(statearr_31625_34438[(2)] = null);

(statearr_31625_34438[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31620 === (2))){
var state_31619__$1 = state_31619;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_31619__$1,(4),jobs);
} else {
if((state_val_31620 === (3))){
var inst_31616 = (state_31619[(2)]);
var state_31619__$1 = state_31619;
return cljs.core.async.impl.ioc_helpers.return_chan(state_31619__$1,inst_31616);
} else {
if((state_val_31620 === (4))){
var inst_31608 = (state_31619[(2)]);
var inst_31609 = async(inst_31608);
var state_31619__$1 = state_31619;
if(cljs.core.truth_(inst_31609)){
var statearr_31626_34444 = state_31619__$1;
(statearr_31626_34444[(1)] = (5));

} else {
var statearr_31627_34445 = state_31619__$1;
(statearr_31627_34445[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31620 === (5))){
var state_31619__$1 = state_31619;
var statearr_31628_34446 = state_31619__$1;
(statearr_31628_34446[(2)] = null);

(statearr_31628_34446[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31620 === (6))){
var state_31619__$1 = state_31619;
var statearr_31630_34450 = state_31619__$1;
(statearr_31630_34450[(2)] = null);

(statearr_31630_34450[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31620 === (7))){
var inst_31614 = (state_31619[(2)]);
var state_31619__$1 = state_31619;
var statearr_31633_34452 = state_31619__$1;
(statearr_31633_34452[(2)] = inst_31614);

(statearr_31633_34452[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__34398,c__30965__auto___34435,G__31545_34399,G__31545_34400__$1,n__5593__auto___34397,jobs,results,process__$1,async))
;
return ((function (__34398,switch__30652__auto__,c__30965__auto___34435,G__31545_34399,G__31545_34400__$1,n__5593__auto___34397,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____0 = (function (){
var statearr_31636 = [null,null,null,null,null,null,null];
(statearr_31636[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__);

(statearr_31636[(1)] = (1));

return statearr_31636;
});
var cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____1 = (function (state_31619){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_31619);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e31638){var ex__30656__auto__ = e31638;
var statearr_31639_34459 = state_31619;
(statearr_31639_34459[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_31619[(4)]))){
var statearr_31642_34461 = state_31619;
(statearr_31642_34461[(1)] = cljs.core.first((state_31619[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__34462 = state_31619;
state_31619 = G__34462;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__ = function(state_31619){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____1.call(this,state_31619);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__;
})()
;})(__34398,switch__30652__auto__,c__30965__auto___34435,G__31545_34399,G__31545_34400__$1,n__5593__auto___34397,jobs,results,process__$1,async))
})();
var state__30967__auto__ = (function (){var statearr_31645 = f__30966__auto__();
(statearr_31645[(6)] = c__30965__auto___34435);

return statearr_31645;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
});})(__34398,c__30965__auto___34435,G__31545_34399,G__31545_34400__$1,n__5593__auto___34397,jobs,results,process__$1,async))
);


break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__31545_34400__$1)].join('')));

}

var G__34466 = (__34398 + (1));
__34398 = G__34466;
continue;
} else {
}
break;
}

var c__30965__auto___34467 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_31668){
var state_val_31669 = (state_31668[(1)]);
if((state_val_31669 === (7))){
var inst_31664 = (state_31668[(2)]);
var state_31668__$1 = state_31668;
var statearr_31671_34472 = state_31668__$1;
(statearr_31671_34472[(2)] = inst_31664);

(statearr_31671_34472[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31669 === (1))){
var state_31668__$1 = state_31668;
var statearr_31673_34473 = state_31668__$1;
(statearr_31673_34473[(2)] = null);

(statearr_31673_34473[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31669 === (4))){
var inst_31649 = (state_31668[(7)]);
var inst_31649__$1 = (state_31668[(2)]);
var inst_31650 = (inst_31649__$1 == null);
var state_31668__$1 = (function (){var statearr_31675 = state_31668;
(statearr_31675[(7)] = inst_31649__$1);

return statearr_31675;
})();
if(cljs.core.truth_(inst_31650)){
var statearr_31678_34475 = state_31668__$1;
(statearr_31678_34475[(1)] = (5));

} else {
var statearr_31682_34482 = state_31668__$1;
(statearr_31682_34482[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31669 === (6))){
var inst_31649 = (state_31668[(7)]);
var inst_31654 = (state_31668[(8)]);
var inst_31654__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_31655 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_31656 = [inst_31649,inst_31654__$1];
var inst_31657 = (new cljs.core.PersistentVector(null,2,(5),inst_31655,inst_31656,null));
var state_31668__$1 = (function (){var statearr_31694 = state_31668;
(statearr_31694[(8)] = inst_31654__$1);

return statearr_31694;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_31668__$1,(8),jobs,inst_31657);
} else {
if((state_val_31669 === (3))){
var inst_31666 = (state_31668[(2)]);
var state_31668__$1 = state_31668;
return cljs.core.async.impl.ioc_helpers.return_chan(state_31668__$1,inst_31666);
} else {
if((state_val_31669 === (2))){
var state_31668__$1 = state_31668;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_31668__$1,(4),from);
} else {
if((state_val_31669 === (9))){
var inst_31661 = (state_31668[(2)]);
var state_31668__$1 = (function (){var statearr_31702 = state_31668;
(statearr_31702[(9)] = inst_31661);

return statearr_31702;
})();
var statearr_31704_34484 = state_31668__$1;
(statearr_31704_34484[(2)] = null);

(statearr_31704_34484[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31669 === (5))){
var inst_31652 = cljs.core.async.close_BANG_(jobs);
var state_31668__$1 = state_31668;
var statearr_31707_34485 = state_31668__$1;
(statearr_31707_34485[(2)] = inst_31652);

(statearr_31707_34485[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31669 === (8))){
var inst_31654 = (state_31668[(8)]);
var inst_31659 = (state_31668[(2)]);
var state_31668__$1 = (function (){var statearr_31710 = state_31668;
(statearr_31710[(10)] = inst_31659);

return statearr_31710;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_31668__$1,(9),results,inst_31654);
} else {
return null;
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____0 = (function (){
var statearr_31712 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_31712[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__);

(statearr_31712[(1)] = (1));

return statearr_31712;
});
var cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____1 = (function (state_31668){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_31668);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e31716){var ex__30656__auto__ = e31716;
var statearr_31717_34490 = state_31668;
(statearr_31717_34490[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_31668[(4)]))){
var statearr_31720_34491 = state_31668;
(statearr_31720_34491[(1)] = cljs.core.first((state_31668[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__34492 = state_31668;
state_31668 = G__34492;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__ = function(state_31668){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____1.call(this,state_31668);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_31726 = f__30966__auto__();
(statearr_31726[(6)] = c__30965__auto___34467);

return statearr_31726;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));


var c__30965__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_31774){
var state_val_31775 = (state_31774[(1)]);
if((state_val_31775 === (7))){
var inst_31767 = (state_31774[(2)]);
var state_31774__$1 = state_31774;
var statearr_31778_34495 = state_31774__$1;
(statearr_31778_34495[(2)] = inst_31767);

(statearr_31778_34495[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31775 === (20))){
var state_31774__$1 = state_31774;
var statearr_31783_34499 = state_31774__$1;
(statearr_31783_34499[(2)] = null);

(statearr_31783_34499[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31775 === (1))){
var state_31774__$1 = state_31774;
var statearr_31785_34500 = state_31774__$1;
(statearr_31785_34500[(2)] = null);

(statearr_31785_34500[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31775 === (4))){
var inst_31732 = (state_31774[(7)]);
var inst_31732__$1 = (state_31774[(2)]);
var inst_31733 = (inst_31732__$1 == null);
var state_31774__$1 = (function (){var statearr_31790 = state_31774;
(statearr_31790[(7)] = inst_31732__$1);

return statearr_31790;
})();
if(cljs.core.truth_(inst_31733)){
var statearr_31791_34503 = state_31774__$1;
(statearr_31791_34503[(1)] = (5));

} else {
var statearr_31793_34504 = state_31774__$1;
(statearr_31793_34504[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31775 === (15))){
var inst_31746 = (state_31774[(8)]);
var state_31774__$1 = state_31774;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_31774__$1,(18),to,inst_31746);
} else {
if((state_val_31775 === (21))){
var inst_31762 = (state_31774[(2)]);
var state_31774__$1 = state_31774;
var statearr_31798_34514 = state_31774__$1;
(statearr_31798_34514[(2)] = inst_31762);

(statearr_31798_34514[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31775 === (13))){
var inst_31764 = (state_31774[(2)]);
var state_31774__$1 = (function (){var statearr_31802 = state_31774;
(statearr_31802[(9)] = inst_31764);

return statearr_31802;
})();
var statearr_31804_34519 = state_31774__$1;
(statearr_31804_34519[(2)] = null);

(statearr_31804_34519[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31775 === (6))){
var inst_31732 = (state_31774[(7)]);
var state_31774__$1 = state_31774;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_31774__$1,(11),inst_31732);
} else {
if((state_val_31775 === (17))){
var inst_31757 = (state_31774[(2)]);
var state_31774__$1 = state_31774;
if(cljs.core.truth_(inst_31757)){
var statearr_31813_34523 = state_31774__$1;
(statearr_31813_34523[(1)] = (19));

} else {
var statearr_31814_34526 = state_31774__$1;
(statearr_31814_34526[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31775 === (3))){
var inst_31771 = (state_31774[(2)]);
var state_31774__$1 = state_31774;
return cljs.core.async.impl.ioc_helpers.return_chan(state_31774__$1,inst_31771);
} else {
if((state_val_31775 === (12))){
var inst_31743 = (state_31774[(10)]);
var state_31774__$1 = state_31774;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_31774__$1,(14),inst_31743);
} else {
if((state_val_31775 === (2))){
var state_31774__$1 = state_31774;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_31774__$1,(4),results);
} else {
if((state_val_31775 === (19))){
var state_31774__$1 = state_31774;
var statearr_31824_34529 = state_31774__$1;
(statearr_31824_34529[(2)] = null);

(statearr_31824_34529[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31775 === (11))){
var inst_31743 = (state_31774[(2)]);
var state_31774__$1 = (function (){var statearr_31828 = state_31774;
(statearr_31828[(10)] = inst_31743);

return statearr_31828;
})();
var statearr_31834_34530 = state_31774__$1;
(statearr_31834_34530[(2)] = null);

(statearr_31834_34530[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31775 === (9))){
var state_31774__$1 = state_31774;
var statearr_31838_34531 = state_31774__$1;
(statearr_31838_34531[(2)] = null);

(statearr_31838_34531[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31775 === (5))){
var state_31774__$1 = state_31774;
if(cljs.core.truth_(close_QMARK_)){
var statearr_31839_34532 = state_31774__$1;
(statearr_31839_34532[(1)] = (8));

} else {
var statearr_31841_34533 = state_31774__$1;
(statearr_31841_34533[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31775 === (14))){
var inst_31746 = (state_31774[(8)]);
var inst_31749 = (state_31774[(11)]);
var inst_31746__$1 = (state_31774[(2)]);
var inst_31748 = (inst_31746__$1 == null);
var inst_31749__$1 = cljs.core.not(inst_31748);
var state_31774__$1 = (function (){var statearr_31846 = state_31774;
(statearr_31846[(8)] = inst_31746__$1);

(statearr_31846[(11)] = inst_31749__$1);

return statearr_31846;
})();
if(inst_31749__$1){
var statearr_31847_34537 = state_31774__$1;
(statearr_31847_34537[(1)] = (15));

} else {
var statearr_31849_34539 = state_31774__$1;
(statearr_31849_34539[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31775 === (16))){
var inst_31749 = (state_31774[(11)]);
var state_31774__$1 = state_31774;
var statearr_31856_34545 = state_31774__$1;
(statearr_31856_34545[(2)] = inst_31749);

(statearr_31856_34545[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31775 === (10))){
var inst_31740 = (state_31774[(2)]);
var state_31774__$1 = state_31774;
var statearr_31859_34546 = state_31774__$1;
(statearr_31859_34546[(2)] = inst_31740);

(statearr_31859_34546[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31775 === (18))){
var inst_31753 = (state_31774[(2)]);
var state_31774__$1 = state_31774;
var statearr_31861_34547 = state_31774__$1;
(statearr_31861_34547[(2)] = inst_31753);

(statearr_31861_34547[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31775 === (8))){
var inst_31737 = cljs.core.async.close_BANG_(to);
var state_31774__$1 = state_31774;
var statearr_31866_34548 = state_31774__$1;
(statearr_31866_34548[(2)] = inst_31737);

(statearr_31866_34548[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____0 = (function (){
var statearr_31873 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_31873[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__);

(statearr_31873[(1)] = (1));

return statearr_31873;
});
var cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____1 = (function (state_31774){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_31774);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e31877){var ex__30656__auto__ = e31877;
var statearr_31878_34549 = state_31774;
(statearr_31878_34549[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_31774[(4)]))){
var statearr_31881_34550 = state_31774;
(statearr_31881_34550[(1)] = cljs.core.first((state_31774[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__34551 = state_31774;
state_31774 = G__34551;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__ = function(state_31774){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____1.call(this,state_31774);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__30653__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_31891 = f__30966__auto__();
(statearr_31891[(6)] = c__30965__auto__);

return statearr_31891;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));

return c__30965__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__31903 = arguments.length;
switch (G__31903) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__31929 = arguments.length;
switch (G__31929) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__31957 = arguments.length;
switch (G__31957) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__30965__auto___34568 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_31990){
var state_val_31991 = (state_31990[(1)]);
if((state_val_31991 === (7))){
var inst_31985 = (state_31990[(2)]);
var state_31990__$1 = state_31990;
var statearr_31992_34569 = state_31990__$1;
(statearr_31992_34569[(2)] = inst_31985);

(statearr_31992_34569[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31991 === (1))){
var state_31990__$1 = state_31990;
var statearr_31993_34570 = state_31990__$1;
(statearr_31993_34570[(2)] = null);

(statearr_31993_34570[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31991 === (4))){
var inst_31963 = (state_31990[(7)]);
var inst_31963__$1 = (state_31990[(2)]);
var inst_31964 = (inst_31963__$1 == null);
var state_31990__$1 = (function (){var statearr_31994 = state_31990;
(statearr_31994[(7)] = inst_31963__$1);

return statearr_31994;
})();
if(cljs.core.truth_(inst_31964)){
var statearr_31995_34571 = state_31990__$1;
(statearr_31995_34571[(1)] = (5));

} else {
var statearr_31997_34572 = state_31990__$1;
(statearr_31997_34572[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31991 === (13))){
var state_31990__$1 = state_31990;
var statearr_31999_34576 = state_31990__$1;
(statearr_31999_34576[(2)] = null);

(statearr_31999_34576[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31991 === (6))){
var inst_31963 = (state_31990[(7)]);
var inst_31970 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_31963) : p.call(null, inst_31963));
var state_31990__$1 = state_31990;
if(cljs.core.truth_(inst_31970)){
var statearr_32003_34580 = state_31990__$1;
(statearr_32003_34580[(1)] = (9));

} else {
var statearr_32004_34581 = state_31990__$1;
(statearr_32004_34581[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31991 === (3))){
var inst_31988 = (state_31990[(2)]);
var state_31990__$1 = state_31990;
return cljs.core.async.impl.ioc_helpers.return_chan(state_31990__$1,inst_31988);
} else {
if((state_val_31991 === (12))){
var state_31990__$1 = state_31990;
var statearr_32006_34582 = state_31990__$1;
(statearr_32006_34582[(2)] = null);

(statearr_32006_34582[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31991 === (2))){
var state_31990__$1 = state_31990;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_31990__$1,(4),ch);
} else {
if((state_val_31991 === (11))){
var inst_31963 = (state_31990[(7)]);
var inst_31974 = (state_31990[(2)]);
var state_31990__$1 = state_31990;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_31990__$1,(8),inst_31974,inst_31963);
} else {
if((state_val_31991 === (9))){
var state_31990__$1 = state_31990;
var statearr_32007_34584 = state_31990__$1;
(statearr_32007_34584[(2)] = tc);

(statearr_32007_34584[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31991 === (5))){
var inst_31967 = cljs.core.async.close_BANG_(tc);
var inst_31968 = cljs.core.async.close_BANG_(fc);
var state_31990__$1 = (function (){var statearr_32008 = state_31990;
(statearr_32008[(8)] = inst_31967);

return statearr_32008;
})();
var statearr_32009_34585 = state_31990__$1;
(statearr_32009_34585[(2)] = inst_31968);

(statearr_32009_34585[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31991 === (14))){
var inst_31983 = (state_31990[(2)]);
var state_31990__$1 = state_31990;
var statearr_32010_34586 = state_31990__$1;
(statearr_32010_34586[(2)] = inst_31983);

(statearr_32010_34586[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31991 === (10))){
var state_31990__$1 = state_31990;
var statearr_32011_34587 = state_31990__$1;
(statearr_32011_34587[(2)] = fc);

(statearr_32011_34587[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31991 === (8))){
var inst_31977 = (state_31990[(2)]);
var state_31990__$1 = state_31990;
if(cljs.core.truth_(inst_31977)){
var statearr_32012_34588 = state_31990__$1;
(statearr_32012_34588[(1)] = (12));

} else {
var statearr_32013_34589 = state_31990__$1;
(statearr_32013_34589[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__30653__auto__ = null;
var cljs$core$async$state_machine__30653__auto____0 = (function (){
var statearr_32016 = [null,null,null,null,null,null,null,null,null];
(statearr_32016[(0)] = cljs$core$async$state_machine__30653__auto__);

(statearr_32016[(1)] = (1));

return statearr_32016;
});
var cljs$core$async$state_machine__30653__auto____1 = (function (state_31990){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_31990);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e32018){var ex__30656__auto__ = e32018;
var statearr_32019_34593 = state_31990;
(statearr_32019_34593[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_31990[(4)]))){
var statearr_32020_34594 = state_31990;
(statearr_32020_34594[(1)] = cljs.core.first((state_31990[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__34595 = state_31990;
state_31990 = G__34595;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$state_machine__30653__auto__ = function(state_31990){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30653__auto____1.call(this,state_31990);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30653__auto____0;
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30653__auto____1;
return cljs$core$async$state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_32025 = f__30966__auto__();
(statearr_32025[(6)] = c__30965__auto___34568);

return statearr_32025;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__30965__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_32052){
var state_val_32053 = (state_32052[(1)]);
if((state_val_32053 === (7))){
var inst_32048 = (state_32052[(2)]);
var state_32052__$1 = state_32052;
var statearr_32057_34598 = state_32052__$1;
(statearr_32057_34598[(2)] = inst_32048);

(statearr_32057_34598[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32053 === (1))){
var inst_32028 = init;
var inst_32031 = inst_32028;
var state_32052__$1 = (function (){var statearr_32061 = state_32052;
(statearr_32061[(7)] = inst_32031);

return statearr_32061;
})();
var statearr_32062_34599 = state_32052__$1;
(statearr_32062_34599[(2)] = null);

(statearr_32062_34599[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32053 === (4))){
var inst_32035 = (state_32052[(8)]);
var inst_32035__$1 = (state_32052[(2)]);
var inst_32036 = (inst_32035__$1 == null);
var state_32052__$1 = (function (){var statearr_32063 = state_32052;
(statearr_32063[(8)] = inst_32035__$1);

return statearr_32063;
})();
if(cljs.core.truth_(inst_32036)){
var statearr_32065_34601 = state_32052__$1;
(statearr_32065_34601[(1)] = (5));

} else {
var statearr_32067_34604 = state_32052__$1;
(statearr_32067_34604[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32053 === (6))){
var inst_32031 = (state_32052[(7)]);
var inst_32035 = (state_32052[(8)]);
var inst_32039 = (state_32052[(9)]);
var inst_32039__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_32031,inst_32035) : f.call(null, inst_32031,inst_32035));
var inst_32040 = cljs.core.reduced_QMARK_(inst_32039__$1);
var state_32052__$1 = (function (){var statearr_32069 = state_32052;
(statearr_32069[(9)] = inst_32039__$1);

return statearr_32069;
})();
if(inst_32040){
var statearr_32071_34612 = state_32052__$1;
(statearr_32071_34612[(1)] = (8));

} else {
var statearr_32072_34613 = state_32052__$1;
(statearr_32072_34613[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32053 === (3))){
var inst_32050 = (state_32052[(2)]);
var state_32052__$1 = state_32052;
return cljs.core.async.impl.ioc_helpers.return_chan(state_32052__$1,inst_32050);
} else {
if((state_val_32053 === (2))){
var state_32052__$1 = state_32052;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_32052__$1,(4),ch);
} else {
if((state_val_32053 === (9))){
var inst_32039 = (state_32052[(9)]);
var inst_32031 = inst_32039;
var state_32052__$1 = (function (){var statearr_32077 = state_32052;
(statearr_32077[(7)] = inst_32031);

return statearr_32077;
})();
var statearr_32080_34621 = state_32052__$1;
(statearr_32080_34621[(2)] = null);

(statearr_32080_34621[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32053 === (5))){
var inst_32031 = (state_32052[(7)]);
var state_32052__$1 = state_32052;
var statearr_32084_34622 = state_32052__$1;
(statearr_32084_34622[(2)] = inst_32031);

(statearr_32084_34622[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32053 === (10))){
var inst_32046 = (state_32052[(2)]);
var state_32052__$1 = state_32052;
var statearr_32085_34623 = state_32052__$1;
(statearr_32085_34623[(2)] = inst_32046);

(statearr_32085_34623[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32053 === (8))){
var inst_32039 = (state_32052[(9)]);
var inst_32042 = cljs.core.deref(inst_32039);
var state_32052__$1 = state_32052;
var statearr_32086_34624 = state_32052__$1;
(statearr_32086_34624[(2)] = inst_32042);

(statearr_32086_34624[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$reduce_$_state_machine__30653__auto__ = null;
var cljs$core$async$reduce_$_state_machine__30653__auto____0 = (function (){
var statearr_32088 = [null,null,null,null,null,null,null,null,null,null];
(statearr_32088[(0)] = cljs$core$async$reduce_$_state_machine__30653__auto__);

(statearr_32088[(1)] = (1));

return statearr_32088;
});
var cljs$core$async$reduce_$_state_machine__30653__auto____1 = (function (state_32052){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_32052);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e32089){var ex__30656__auto__ = e32089;
var statearr_32090_34628 = state_32052;
(statearr_32090_34628[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_32052[(4)]))){
var statearr_32094_34630 = state_32052;
(statearr_32094_34630[(1)] = cljs.core.first((state_32052[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__34637 = state_32052;
state_32052 = G__34637;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__30653__auto__ = function(state_32052){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__30653__auto____1.call(this,state_32052);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__30653__auto____0;
cljs$core$async$reduce_$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__30653__auto____1;
return cljs$core$async$reduce_$_state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_32096 = f__30966__auto__();
(statearr_32096[(6)] = c__30965__auto__);

return statearr_32096;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));

return c__30965__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null, f));
var c__30965__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_32110){
var state_val_32111 = (state_32110[(1)]);
if((state_val_32111 === (1))){
var inst_32103 = cljs.core.async.reduce(f__$1,init,ch);
var state_32110__$1 = state_32110;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_32110__$1,(2),inst_32103);
} else {
if((state_val_32111 === (2))){
var inst_32105 = (state_32110[(2)]);
var inst_32106 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_32105) : f__$1.call(null, inst_32105));
var state_32110__$1 = state_32110;
return cljs.core.async.impl.ioc_helpers.return_chan(state_32110__$1,inst_32106);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__30653__auto__ = null;
var cljs$core$async$transduce_$_state_machine__30653__auto____0 = (function (){
var statearr_32123 = [null,null,null,null,null,null,null];
(statearr_32123[(0)] = cljs$core$async$transduce_$_state_machine__30653__auto__);

(statearr_32123[(1)] = (1));

return statearr_32123;
});
var cljs$core$async$transduce_$_state_machine__30653__auto____1 = (function (state_32110){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_32110);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e32126){var ex__30656__auto__ = e32126;
var statearr_32129_34649 = state_32110;
(statearr_32129_34649[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_32110[(4)]))){
var statearr_32133_34650 = state_32110;
(statearr_32133_34650[(1)] = cljs.core.first((state_32110[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__34651 = state_32110;
state_32110 = G__34651;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__30653__auto__ = function(state_32110){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__30653__auto____1.call(this,state_32110);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__30653__auto____0;
cljs$core$async$transduce_$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__30653__auto____1;
return cljs$core$async$transduce_$_state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_32134 = f__30966__auto__();
(statearr_32134[(6)] = c__30965__auto__);

return statearr_32134;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));

return c__30965__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__32143 = arguments.length;
switch (G__32143) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__30965__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_32174){
var state_val_32175 = (state_32174[(1)]);
if((state_val_32175 === (7))){
var inst_32154 = (state_32174[(2)]);
var state_32174__$1 = state_32174;
var statearr_32180_34666 = state_32174__$1;
(statearr_32180_34666[(2)] = inst_32154);

(statearr_32180_34666[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32175 === (1))){
var inst_32148 = cljs.core.seq(coll);
var inst_32149 = inst_32148;
var state_32174__$1 = (function (){var statearr_32181 = state_32174;
(statearr_32181[(7)] = inst_32149);

return statearr_32181;
})();
var statearr_32182_34672 = state_32174__$1;
(statearr_32182_34672[(2)] = null);

(statearr_32182_34672[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32175 === (4))){
var inst_32149 = (state_32174[(7)]);
var inst_32152 = cljs.core.first(inst_32149);
var state_32174__$1 = state_32174;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_32174__$1,(7),ch,inst_32152);
} else {
if((state_val_32175 === (13))){
var inst_32167 = (state_32174[(2)]);
var state_32174__$1 = state_32174;
var statearr_32185_34673 = state_32174__$1;
(statearr_32185_34673[(2)] = inst_32167);

(statearr_32185_34673[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32175 === (6))){
var inst_32157 = (state_32174[(2)]);
var state_32174__$1 = state_32174;
if(cljs.core.truth_(inst_32157)){
var statearr_32190_34674 = state_32174__$1;
(statearr_32190_34674[(1)] = (8));

} else {
var statearr_32191_34675 = state_32174__$1;
(statearr_32191_34675[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32175 === (3))){
var inst_32172 = (state_32174[(2)]);
var state_32174__$1 = state_32174;
return cljs.core.async.impl.ioc_helpers.return_chan(state_32174__$1,inst_32172);
} else {
if((state_val_32175 === (12))){
var state_32174__$1 = state_32174;
var statearr_32193_34676 = state_32174__$1;
(statearr_32193_34676[(2)] = null);

(statearr_32193_34676[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32175 === (2))){
var inst_32149 = (state_32174[(7)]);
var state_32174__$1 = state_32174;
if(cljs.core.truth_(inst_32149)){
var statearr_32198_34679 = state_32174__$1;
(statearr_32198_34679[(1)] = (4));

} else {
var statearr_32199_34680 = state_32174__$1;
(statearr_32199_34680[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32175 === (11))){
var inst_32164 = cljs.core.async.close_BANG_(ch);
var state_32174__$1 = state_32174;
var statearr_32202_34693 = state_32174__$1;
(statearr_32202_34693[(2)] = inst_32164);

(statearr_32202_34693[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32175 === (9))){
var state_32174__$1 = state_32174;
if(cljs.core.truth_(close_QMARK_)){
var statearr_32207_34697 = state_32174__$1;
(statearr_32207_34697[(1)] = (11));

} else {
var statearr_32208_34698 = state_32174__$1;
(statearr_32208_34698[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32175 === (5))){
var inst_32149 = (state_32174[(7)]);
var state_32174__$1 = state_32174;
var statearr_32212_34699 = state_32174__$1;
(statearr_32212_34699[(2)] = inst_32149);

(statearr_32212_34699[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32175 === (10))){
var inst_32169 = (state_32174[(2)]);
var state_32174__$1 = state_32174;
var statearr_32214_34700 = state_32174__$1;
(statearr_32214_34700[(2)] = inst_32169);

(statearr_32214_34700[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32175 === (8))){
var inst_32149 = (state_32174[(7)]);
var inst_32160 = cljs.core.next(inst_32149);
var inst_32149__$1 = inst_32160;
var state_32174__$1 = (function (){var statearr_32215 = state_32174;
(statearr_32215[(7)] = inst_32149__$1);

return statearr_32215;
})();
var statearr_32216_34701 = state_32174__$1;
(statearr_32216_34701[(2)] = null);

(statearr_32216_34701[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__30653__auto__ = null;
var cljs$core$async$state_machine__30653__auto____0 = (function (){
var statearr_32217 = [null,null,null,null,null,null,null,null];
(statearr_32217[(0)] = cljs$core$async$state_machine__30653__auto__);

(statearr_32217[(1)] = (1));

return statearr_32217;
});
var cljs$core$async$state_machine__30653__auto____1 = (function (state_32174){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_32174);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e32219){var ex__30656__auto__ = e32219;
var statearr_32220_34702 = state_32174;
(statearr_32220_34702[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_32174[(4)]))){
var statearr_32222_34703 = state_32174;
(statearr_32222_34703[(1)] = cljs.core.first((state_32174[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__34704 = state_32174;
state_32174 = G__34704;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$state_machine__30653__auto__ = function(state_32174){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30653__auto____1.call(this,state_32174);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30653__auto____0;
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30653__auto____1;
return cljs$core$async$state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_32224 = f__30966__auto__();
(statearr_32224[(6)] = c__30965__auto__);

return statearr_32224;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));

return c__30965__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__32235 = arguments.length;
switch (G__32235) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_34709 = (function (_){
var x__5350__auto__ = (((_ == null))?null:_);
var m__5351__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5351__auto__.call(null, _));
} else {
var m__5349__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5349__auto__.call(null, _));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_34709(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_34710 = (function (m,ch,close_QMARK_){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5351__auto__.call(null, m,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5349__auto__.call(null, m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_34710(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_34711 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null, m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null, m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_34711(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_34712 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null, m));
} else {
var m__5349__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null, m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_34712(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async32273 = (function (ch,cs,meta32274){
this.ch = ch;
this.cs = cs;
this.meta32274 = meta32274;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async32273.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_32275,meta32274__$1){
var self__ = this;
var _32275__$1 = this;
return (new cljs.core.async.t_cljs$core$async32273(self__.ch,self__.cs,meta32274__$1));
}));

(cljs.core.async.t_cljs$core$async32273.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_32275){
var self__ = this;
var _32275__$1 = this;
return self__.meta32274;
}));

(cljs.core.async.t_cljs$core$async32273.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async32273.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async32273.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async32273.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async32273.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async32273.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async32273.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta32274","meta32274",43471515,null)], null);
}));

(cljs.core.async.t_cljs$core$async32273.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async32273.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async32273");

(cljs.core.async.t_cljs$core$async32273.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async32273");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async32273.
 */
cljs.core.async.__GT_t_cljs$core$async32273 = (function cljs$core$async$__GT_t_cljs$core$async32273(ch,cs,meta32274){
return (new cljs.core.async.t_cljs$core$async32273(ch,cs,meta32274));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async32273(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__30965__auto___34716 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_32439){
var state_val_32441 = (state_32439[(1)]);
if((state_val_32441 === (7))){
var inst_32435 = (state_32439[(2)]);
var state_32439__$1 = state_32439;
var statearr_32443_34717 = state_32439__$1;
(statearr_32443_34717[(2)] = inst_32435);

(statearr_32443_34717[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (20))){
var inst_32324 = (state_32439[(7)]);
var inst_32340 = cljs.core.first(inst_32324);
var inst_32341 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_32340,(0),null);
var inst_32342 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_32340,(1),null);
var state_32439__$1 = (function (){var statearr_32445 = state_32439;
(statearr_32445[(8)] = inst_32341);

return statearr_32445;
})();
if(cljs.core.truth_(inst_32342)){
var statearr_32447_34718 = state_32439__$1;
(statearr_32447_34718[(1)] = (22));

} else {
var statearr_32448_34719 = state_32439__$1;
(statearr_32448_34719[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (27))){
var inst_32371 = (state_32439[(9)]);
var inst_32373 = (state_32439[(10)]);
var inst_32380 = (state_32439[(11)]);
var inst_32291 = (state_32439[(12)]);
var inst_32380__$1 = cljs.core._nth(inst_32371,inst_32373);
var inst_32382 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_32380__$1,inst_32291,done);
var state_32439__$1 = (function (){var statearr_32454 = state_32439;
(statearr_32454[(11)] = inst_32380__$1);

return statearr_32454;
})();
if(cljs.core.truth_(inst_32382)){
var statearr_32455_34721 = state_32439__$1;
(statearr_32455_34721[(1)] = (30));

} else {
var statearr_32456_34722 = state_32439__$1;
(statearr_32456_34722[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (1))){
var state_32439__$1 = state_32439;
var statearr_32457_34723 = state_32439__$1;
(statearr_32457_34723[(2)] = null);

(statearr_32457_34723[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (24))){
var inst_32324 = (state_32439[(7)]);
var inst_32347 = (state_32439[(2)]);
var inst_32348 = cljs.core.next(inst_32324);
var inst_32301 = inst_32348;
var inst_32302 = null;
var inst_32303 = (0);
var inst_32304 = (0);
var state_32439__$1 = (function (){var statearr_32458 = state_32439;
(statearr_32458[(13)] = inst_32347);

(statearr_32458[(14)] = inst_32301);

(statearr_32458[(15)] = inst_32302);

(statearr_32458[(16)] = inst_32303);

(statearr_32458[(17)] = inst_32304);

return statearr_32458;
})();
var statearr_32460_34730 = state_32439__$1;
(statearr_32460_34730[(2)] = null);

(statearr_32460_34730[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (39))){
var state_32439__$1 = state_32439;
var statearr_32469_34731 = state_32439__$1;
(statearr_32469_34731[(2)] = null);

(statearr_32469_34731[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (4))){
var inst_32291 = (state_32439[(12)]);
var inst_32291__$1 = (state_32439[(2)]);
var inst_32292 = (inst_32291__$1 == null);
var state_32439__$1 = (function (){var statearr_32471 = state_32439;
(statearr_32471[(12)] = inst_32291__$1);

return statearr_32471;
})();
if(cljs.core.truth_(inst_32292)){
var statearr_32472_34732 = state_32439__$1;
(statearr_32472_34732[(1)] = (5));

} else {
var statearr_32474_34733 = state_32439__$1;
(statearr_32474_34733[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (15))){
var inst_32304 = (state_32439[(17)]);
var inst_32301 = (state_32439[(14)]);
var inst_32302 = (state_32439[(15)]);
var inst_32303 = (state_32439[(16)]);
var inst_32319 = (state_32439[(2)]);
var inst_32320 = (inst_32304 + (1));
var tmp32462 = inst_32303;
var tmp32463 = inst_32301;
var tmp32464 = inst_32302;
var inst_32301__$1 = tmp32463;
var inst_32302__$1 = tmp32464;
var inst_32303__$1 = tmp32462;
var inst_32304__$1 = inst_32320;
var state_32439__$1 = (function (){var statearr_32478 = state_32439;
(statearr_32478[(18)] = inst_32319);

(statearr_32478[(14)] = inst_32301__$1);

(statearr_32478[(15)] = inst_32302__$1);

(statearr_32478[(16)] = inst_32303__$1);

(statearr_32478[(17)] = inst_32304__$1);

return statearr_32478;
})();
var statearr_32480_34734 = state_32439__$1;
(statearr_32480_34734[(2)] = null);

(statearr_32480_34734[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (21))){
var inst_32351 = (state_32439[(2)]);
var state_32439__$1 = state_32439;
var statearr_32487_34735 = state_32439__$1;
(statearr_32487_34735[(2)] = inst_32351);

(statearr_32487_34735[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (31))){
var inst_32380 = (state_32439[(11)]);
var inst_32385 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null, inst_32380);
var state_32439__$1 = state_32439;
var statearr_32491_34737 = state_32439__$1;
(statearr_32491_34737[(2)] = inst_32385);

(statearr_32491_34737[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (32))){
var inst_32373 = (state_32439[(10)]);
var inst_32370 = (state_32439[(19)]);
var inst_32371 = (state_32439[(9)]);
var inst_32372 = (state_32439[(20)]);
var inst_32387 = (state_32439[(2)]);
var inst_32388 = (inst_32373 + (1));
var tmp32484 = inst_32370;
var tmp32485 = inst_32371;
var tmp32486 = inst_32372;
var inst_32370__$1 = tmp32484;
var inst_32371__$1 = tmp32485;
var inst_32372__$1 = tmp32486;
var inst_32373__$1 = inst_32388;
var state_32439__$1 = (function (){var statearr_32498 = state_32439;
(statearr_32498[(21)] = inst_32387);

(statearr_32498[(19)] = inst_32370__$1);

(statearr_32498[(9)] = inst_32371__$1);

(statearr_32498[(20)] = inst_32372__$1);

(statearr_32498[(10)] = inst_32373__$1);

return statearr_32498;
})();
var statearr_32499_34751 = state_32439__$1;
(statearr_32499_34751[(2)] = null);

(statearr_32499_34751[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (40))){
var inst_32406 = (state_32439[(22)]);
var inst_32411 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null, inst_32406);
var state_32439__$1 = state_32439;
var statearr_32501_34754 = state_32439__$1;
(statearr_32501_34754[(2)] = inst_32411);

(statearr_32501_34754[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (33))){
var inst_32393 = (state_32439[(23)]);
var inst_32399 = cljs.core.chunked_seq_QMARK_(inst_32393);
var state_32439__$1 = state_32439;
if(inst_32399){
var statearr_32502_34755 = state_32439__$1;
(statearr_32502_34755[(1)] = (36));

} else {
var statearr_32503_34756 = state_32439__$1;
(statearr_32503_34756[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (13))){
var inst_32313 = (state_32439[(24)]);
var inst_32316 = cljs.core.async.close_BANG_(inst_32313);
var state_32439__$1 = state_32439;
var statearr_32504_34759 = state_32439__$1;
(statearr_32504_34759[(2)] = inst_32316);

(statearr_32504_34759[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (22))){
var inst_32341 = (state_32439[(8)]);
var inst_32344 = cljs.core.async.close_BANG_(inst_32341);
var state_32439__$1 = state_32439;
var statearr_32506_34760 = state_32439__$1;
(statearr_32506_34760[(2)] = inst_32344);

(statearr_32506_34760[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (36))){
var inst_32393 = (state_32439[(23)]);
var inst_32401 = cljs.core.chunk_first(inst_32393);
var inst_32402 = cljs.core.chunk_rest(inst_32393);
var inst_32403 = cljs.core.count(inst_32401);
var inst_32370 = inst_32402;
var inst_32371 = inst_32401;
var inst_32372 = inst_32403;
var inst_32373 = (0);
var state_32439__$1 = (function (){var statearr_32507 = state_32439;
(statearr_32507[(19)] = inst_32370);

(statearr_32507[(9)] = inst_32371);

(statearr_32507[(20)] = inst_32372);

(statearr_32507[(10)] = inst_32373);

return statearr_32507;
})();
var statearr_32508_34763 = state_32439__$1;
(statearr_32508_34763[(2)] = null);

(statearr_32508_34763[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (41))){
var inst_32393 = (state_32439[(23)]);
var inst_32413 = (state_32439[(2)]);
var inst_32415 = cljs.core.next(inst_32393);
var inst_32370 = inst_32415;
var inst_32371 = null;
var inst_32372 = (0);
var inst_32373 = (0);
var state_32439__$1 = (function (){var statearr_32509 = state_32439;
(statearr_32509[(25)] = inst_32413);

(statearr_32509[(19)] = inst_32370);

(statearr_32509[(9)] = inst_32371);

(statearr_32509[(20)] = inst_32372);

(statearr_32509[(10)] = inst_32373);

return statearr_32509;
})();
var statearr_32511_34764 = state_32439__$1;
(statearr_32511_34764[(2)] = null);

(statearr_32511_34764[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (43))){
var state_32439__$1 = state_32439;
var statearr_32513_34768 = state_32439__$1;
(statearr_32513_34768[(2)] = null);

(statearr_32513_34768[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (29))){
var inst_32423 = (state_32439[(2)]);
var state_32439__$1 = state_32439;
var statearr_32517_34769 = state_32439__$1;
(statearr_32517_34769[(2)] = inst_32423);

(statearr_32517_34769[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (44))){
var inst_32432 = (state_32439[(2)]);
var state_32439__$1 = (function (){var statearr_32518 = state_32439;
(statearr_32518[(26)] = inst_32432);

return statearr_32518;
})();
var statearr_32519_34770 = state_32439__$1;
(statearr_32519_34770[(2)] = null);

(statearr_32519_34770[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (6))){
var inst_32361 = (state_32439[(27)]);
var inst_32360 = cljs.core.deref(cs);
var inst_32361__$1 = cljs.core.keys(inst_32360);
var inst_32363 = cljs.core.count(inst_32361__$1);
var inst_32364 = cljs.core.reset_BANG_(dctr,inst_32363);
var inst_32369 = cljs.core.seq(inst_32361__$1);
var inst_32370 = inst_32369;
var inst_32371 = null;
var inst_32372 = (0);
var inst_32373 = (0);
var state_32439__$1 = (function (){var statearr_32521 = state_32439;
(statearr_32521[(27)] = inst_32361__$1);

(statearr_32521[(28)] = inst_32364);

(statearr_32521[(19)] = inst_32370);

(statearr_32521[(9)] = inst_32371);

(statearr_32521[(20)] = inst_32372);

(statearr_32521[(10)] = inst_32373);

return statearr_32521;
})();
var statearr_32522_34775 = state_32439__$1;
(statearr_32522_34775[(2)] = null);

(statearr_32522_34775[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (28))){
var inst_32370 = (state_32439[(19)]);
var inst_32393 = (state_32439[(23)]);
var inst_32393__$1 = cljs.core.seq(inst_32370);
var state_32439__$1 = (function (){var statearr_32524 = state_32439;
(statearr_32524[(23)] = inst_32393__$1);

return statearr_32524;
})();
if(inst_32393__$1){
var statearr_32525_34776 = state_32439__$1;
(statearr_32525_34776[(1)] = (33));

} else {
var statearr_32526_34780 = state_32439__$1;
(statearr_32526_34780[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (25))){
var inst_32373 = (state_32439[(10)]);
var inst_32372 = (state_32439[(20)]);
var inst_32377 = (inst_32373 < inst_32372);
var inst_32378 = inst_32377;
var state_32439__$1 = state_32439;
if(cljs.core.truth_(inst_32378)){
var statearr_32530_34786 = state_32439__$1;
(statearr_32530_34786[(1)] = (27));

} else {
var statearr_32532_34787 = state_32439__$1;
(statearr_32532_34787[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (34))){
var state_32439__$1 = state_32439;
var statearr_32533_34788 = state_32439__$1;
(statearr_32533_34788[(2)] = null);

(statearr_32533_34788[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (17))){
var state_32439__$1 = state_32439;
var statearr_32534_34789 = state_32439__$1;
(statearr_32534_34789[(2)] = null);

(statearr_32534_34789[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (3))){
var inst_32437 = (state_32439[(2)]);
var state_32439__$1 = state_32439;
return cljs.core.async.impl.ioc_helpers.return_chan(state_32439__$1,inst_32437);
} else {
if((state_val_32441 === (12))){
var inst_32356 = (state_32439[(2)]);
var state_32439__$1 = state_32439;
var statearr_32537_34790 = state_32439__$1;
(statearr_32537_34790[(2)] = inst_32356);

(statearr_32537_34790[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (2))){
var state_32439__$1 = state_32439;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_32439__$1,(4),ch);
} else {
if((state_val_32441 === (23))){
var state_32439__$1 = state_32439;
var statearr_32543_34791 = state_32439__$1;
(statearr_32543_34791[(2)] = null);

(statearr_32543_34791[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (35))){
var inst_32421 = (state_32439[(2)]);
var state_32439__$1 = state_32439;
var statearr_32544_34792 = state_32439__$1;
(statearr_32544_34792[(2)] = inst_32421);

(statearr_32544_34792[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (19))){
var inst_32324 = (state_32439[(7)]);
var inst_32330 = cljs.core.chunk_first(inst_32324);
var inst_32332 = cljs.core.chunk_rest(inst_32324);
var inst_32333 = cljs.core.count(inst_32330);
var inst_32301 = inst_32332;
var inst_32302 = inst_32330;
var inst_32303 = inst_32333;
var inst_32304 = (0);
var state_32439__$1 = (function (){var statearr_32545 = state_32439;
(statearr_32545[(14)] = inst_32301);

(statearr_32545[(15)] = inst_32302);

(statearr_32545[(16)] = inst_32303);

(statearr_32545[(17)] = inst_32304);

return statearr_32545;
})();
var statearr_32546_34796 = state_32439__$1;
(statearr_32546_34796[(2)] = null);

(statearr_32546_34796[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (11))){
var inst_32301 = (state_32439[(14)]);
var inst_32324 = (state_32439[(7)]);
var inst_32324__$1 = cljs.core.seq(inst_32301);
var state_32439__$1 = (function (){var statearr_32548 = state_32439;
(statearr_32548[(7)] = inst_32324__$1);

return statearr_32548;
})();
if(inst_32324__$1){
var statearr_32549_34797 = state_32439__$1;
(statearr_32549_34797[(1)] = (16));

} else {
var statearr_32551_34798 = state_32439__$1;
(statearr_32551_34798[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (9))){
var inst_32358 = (state_32439[(2)]);
var state_32439__$1 = state_32439;
var statearr_32552_34799 = state_32439__$1;
(statearr_32552_34799[(2)] = inst_32358);

(statearr_32552_34799[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (5))){
var inst_32299 = cljs.core.deref(cs);
var inst_32300 = cljs.core.seq(inst_32299);
var inst_32301 = inst_32300;
var inst_32302 = null;
var inst_32303 = (0);
var inst_32304 = (0);
var state_32439__$1 = (function (){var statearr_32556 = state_32439;
(statearr_32556[(14)] = inst_32301);

(statearr_32556[(15)] = inst_32302);

(statearr_32556[(16)] = inst_32303);

(statearr_32556[(17)] = inst_32304);

return statearr_32556;
})();
var statearr_32557_34800 = state_32439__$1;
(statearr_32557_34800[(2)] = null);

(statearr_32557_34800[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (14))){
var state_32439__$1 = state_32439;
var statearr_32558_34801 = state_32439__$1;
(statearr_32558_34801[(2)] = null);

(statearr_32558_34801[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (45))){
var inst_32429 = (state_32439[(2)]);
var state_32439__$1 = state_32439;
var statearr_32562_34804 = state_32439__$1;
(statearr_32562_34804[(2)] = inst_32429);

(statearr_32562_34804[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (26))){
var inst_32361 = (state_32439[(27)]);
var inst_32425 = (state_32439[(2)]);
var inst_32426 = cljs.core.seq(inst_32361);
var state_32439__$1 = (function (){var statearr_32567 = state_32439;
(statearr_32567[(29)] = inst_32425);

return statearr_32567;
})();
if(inst_32426){
var statearr_32568_34808 = state_32439__$1;
(statearr_32568_34808[(1)] = (42));

} else {
var statearr_32569_34809 = state_32439__$1;
(statearr_32569_34809[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (16))){
var inst_32324 = (state_32439[(7)]);
var inst_32326 = cljs.core.chunked_seq_QMARK_(inst_32324);
var state_32439__$1 = state_32439;
if(inst_32326){
var statearr_32574_34810 = state_32439__$1;
(statearr_32574_34810[(1)] = (19));

} else {
var statearr_32575_34811 = state_32439__$1;
(statearr_32575_34811[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (38))){
var inst_32418 = (state_32439[(2)]);
var state_32439__$1 = state_32439;
var statearr_32576_34813 = state_32439__$1;
(statearr_32576_34813[(2)] = inst_32418);

(statearr_32576_34813[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (30))){
var state_32439__$1 = state_32439;
var statearr_32578_34814 = state_32439__$1;
(statearr_32578_34814[(2)] = null);

(statearr_32578_34814[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (10))){
var inst_32302 = (state_32439[(15)]);
var inst_32304 = (state_32439[(17)]);
var inst_32312 = cljs.core._nth(inst_32302,inst_32304);
var inst_32313 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_32312,(0),null);
var inst_32314 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_32312,(1),null);
var state_32439__$1 = (function (){var statearr_32580 = state_32439;
(statearr_32580[(24)] = inst_32313);

return statearr_32580;
})();
if(cljs.core.truth_(inst_32314)){
var statearr_32581_34815 = state_32439__$1;
(statearr_32581_34815[(1)] = (13));

} else {
var statearr_32582_34816 = state_32439__$1;
(statearr_32582_34816[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (18))){
var inst_32354 = (state_32439[(2)]);
var state_32439__$1 = state_32439;
var statearr_32587_34817 = state_32439__$1;
(statearr_32587_34817[(2)] = inst_32354);

(statearr_32587_34817[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (42))){
var state_32439__$1 = state_32439;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_32439__$1,(45),dchan);
} else {
if((state_val_32441 === (37))){
var inst_32393 = (state_32439[(23)]);
var inst_32406 = (state_32439[(22)]);
var inst_32291 = (state_32439[(12)]);
var inst_32406__$1 = cljs.core.first(inst_32393);
var inst_32407 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_32406__$1,inst_32291,done);
var state_32439__$1 = (function (){var statearr_32592 = state_32439;
(statearr_32592[(22)] = inst_32406__$1);

return statearr_32592;
})();
if(cljs.core.truth_(inst_32407)){
var statearr_32593_34824 = state_32439__$1;
(statearr_32593_34824[(1)] = (39));

} else {
var statearr_32594_34825 = state_32439__$1;
(statearr_32594_34825[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32441 === (8))){
var inst_32304 = (state_32439[(17)]);
var inst_32303 = (state_32439[(16)]);
var inst_32306 = (inst_32304 < inst_32303);
var inst_32307 = inst_32306;
var state_32439__$1 = state_32439;
if(cljs.core.truth_(inst_32307)){
var statearr_32597_34826 = state_32439__$1;
(statearr_32597_34826[(1)] = (10));

} else {
var statearr_32598_34827 = state_32439__$1;
(statearr_32598_34827[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mult_$_state_machine__30653__auto__ = null;
var cljs$core$async$mult_$_state_machine__30653__auto____0 = (function (){
var statearr_32599 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_32599[(0)] = cljs$core$async$mult_$_state_machine__30653__auto__);

(statearr_32599[(1)] = (1));

return statearr_32599;
});
var cljs$core$async$mult_$_state_machine__30653__auto____1 = (function (state_32439){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_32439);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e32600){var ex__30656__auto__ = e32600;
var statearr_32601_34838 = state_32439;
(statearr_32601_34838[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_32439[(4)]))){
var statearr_32602_34840 = state_32439;
(statearr_32602_34840[(1)] = cljs.core.first((state_32439[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__34841 = state_32439;
state_32439 = G__34841;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__30653__auto__ = function(state_32439){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__30653__auto____1.call(this,state_32439);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__30653__auto____0;
cljs$core$async$mult_$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__30653__auto____1;
return cljs$core$async$mult_$_state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_32603 = f__30966__auto__();
(statearr_32603[(6)] = c__30965__auto___34716);

return statearr_32603;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__32609 = arguments.length;
switch (G__32609) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_34851 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null, m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null, m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_34851(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_34852 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null, m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null, m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_34852(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_34855 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null, m));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null, m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_34855(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_34856 = (function (m,state_map){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5351__auto__.call(null, m,state_map));
} else {
var m__5349__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5349__auto__.call(null, m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_34856(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_34857 = (function (m,mode){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5351__auto__.call(null, m,mode));
} else {
var m__5349__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5349__auto__.call(null, m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_34857(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___34861 = arguments.length;
var i__5727__auto___34862 = (0);
while(true){
if((i__5727__auto___34862 < len__5726__auto___34861)){
args__5732__auto__.push((arguments[i__5727__auto___34862]));

var G__34863 = (i__5727__auto___34862 + (1));
i__5727__auto___34862 = G__34863;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((3) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5733__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__32684){
var map__32685 = p__32684;
var map__32685__$1 = cljs.core.__destructure_map(map__32685);
var opts = map__32685__$1;
var statearr_32688_34864 = state;
(statearr_32688_34864[(1)] = cont_block);


var temp__5804__auto__ = cljs.core.async.do_alts((function (val){
var statearr_32690_34867 = state;
(statearr_32690_34867[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5804__auto__)){
var cb = temp__5804__auto__;
var statearr_32692_34868 = state;
(statearr_32692_34868[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq32672){
var G__32673 = cljs.core.first(seq32672);
var seq32672__$1 = cljs.core.next(seq32672);
var G__32674 = cljs.core.first(seq32672__$1);
var seq32672__$2 = cljs.core.next(seq32672__$1);
var G__32675 = cljs.core.first(seq32672__$2);
var seq32672__$3 = cljs.core.next(seq32672__$2);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__32673,G__32674,G__32675,seq32672__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async32716 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta32717){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta32717 = meta32717;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async32716.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_32718,meta32717__$1){
var self__ = this;
var _32718__$1 = this;
return (new cljs.core.async.t_cljs$core$async32716(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta32717__$1));
}));

(cljs.core.async.t_cljs$core$async32716.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_32718){
var self__ = this;
var _32718__$1 = this;
return self__.meta32717;
}));

(cljs.core.async.t_cljs$core$async32716.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async32716.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async32716.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async32716.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async32716.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async32716.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async32716.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async32716.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null, mode)))){
} else {
throw (new Error(["Assert failed: ",["mode must be one of: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)].join(''),"\n","(solo-modes mode)"].join('')));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async32716.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta32717","meta32717",-1343833990,null)], null);
}));

(cljs.core.async.t_cljs$core$async32716.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async32716.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async32716");

(cljs.core.async.t_cljs$core$async32716.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async32716");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async32716.
 */
cljs.core.async.__GT_t_cljs$core$async32716 = (function cljs$core$async$__GT_t_cljs$core$async32716(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta32717){
return (new cljs.core.async.t_cljs$core$async32716(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta32717));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null, v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && (cljs.core.seq(solos))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async32716(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__30965__auto___34880 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_32837){
var state_val_32838 = (state_32837[(1)]);
if((state_val_32838 === (7))){
var inst_32787 = (state_32837[(2)]);
var state_32837__$1 = state_32837;
if(cljs.core.truth_(inst_32787)){
var statearr_32847_34890 = state_32837__$1;
(statearr_32847_34890[(1)] = (8));

} else {
var statearr_32849_34891 = state_32837__$1;
(statearr_32849_34891[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (20))){
var inst_32777 = (state_32837[(7)]);
var state_32837__$1 = state_32837;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_32837__$1,(23),out,inst_32777);
} else {
if((state_val_32838 === (1))){
var inst_32752 = calc_state();
var inst_32753 = cljs.core.__destructure_map(inst_32752);
var inst_32754 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_32753,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_32755 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_32753,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_32756 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_32753,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_32757 = inst_32752;
var state_32837__$1 = (function (){var statearr_32855 = state_32837;
(statearr_32855[(8)] = inst_32754);

(statearr_32855[(9)] = inst_32755);

(statearr_32855[(10)] = inst_32756);

(statearr_32855[(11)] = inst_32757);

return statearr_32855;
})();
var statearr_32856_34893 = state_32837__$1;
(statearr_32856_34893[(2)] = null);

(statearr_32856_34893[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (24))){
var inst_32761 = (state_32837[(12)]);
var inst_32757 = inst_32761;
var state_32837__$1 = (function (){var statearr_32860 = state_32837;
(statearr_32860[(11)] = inst_32757);

return statearr_32860;
})();
var statearr_32862_34894 = state_32837__$1;
(statearr_32862_34894[(2)] = null);

(statearr_32862_34894[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (4))){
var inst_32777 = (state_32837[(7)]);
var inst_32781 = (state_32837[(13)]);
var inst_32773 = (state_32837[(2)]);
var inst_32777__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_32773,(0),null);
var inst_32780 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_32773,(1),null);
var inst_32781__$1 = (inst_32777__$1 == null);
var state_32837__$1 = (function (){var statearr_32867 = state_32837;
(statearr_32867[(7)] = inst_32777__$1);

(statearr_32867[(14)] = inst_32780);

(statearr_32867[(13)] = inst_32781__$1);

return statearr_32867;
})();
if(cljs.core.truth_(inst_32781__$1)){
var statearr_32869_34906 = state_32837__$1;
(statearr_32869_34906[(1)] = (5));

} else {
var statearr_32870_34908 = state_32837__$1;
(statearr_32870_34908[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (15))){
var inst_32762 = (state_32837[(15)]);
var inst_32803 = (state_32837[(16)]);
var inst_32803__$1 = cljs.core.empty_QMARK_(inst_32762);
var state_32837__$1 = (function (){var statearr_32872 = state_32837;
(statearr_32872[(16)] = inst_32803__$1);

return statearr_32872;
})();
if(inst_32803__$1){
var statearr_32876_34909 = state_32837__$1;
(statearr_32876_34909[(1)] = (17));

} else {
var statearr_32877_34910 = state_32837__$1;
(statearr_32877_34910[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (21))){
var inst_32761 = (state_32837[(12)]);
var inst_32757 = inst_32761;
var state_32837__$1 = (function (){var statearr_32879 = state_32837;
(statearr_32879[(11)] = inst_32757);

return statearr_32879;
})();
var statearr_32880_34911 = state_32837__$1;
(statearr_32880_34911[(2)] = null);

(statearr_32880_34911[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (13))){
var inst_32795 = (state_32837[(2)]);
var inst_32797 = calc_state();
var inst_32757 = inst_32797;
var state_32837__$1 = (function (){var statearr_32884 = state_32837;
(statearr_32884[(17)] = inst_32795);

(statearr_32884[(11)] = inst_32757);

return statearr_32884;
})();
var statearr_32885_34917 = state_32837__$1;
(statearr_32885_34917[(2)] = null);

(statearr_32885_34917[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (22))){
var inst_32826 = (state_32837[(2)]);
var state_32837__$1 = state_32837;
var statearr_32887_34918 = state_32837__$1;
(statearr_32887_34918[(2)] = inst_32826);

(statearr_32887_34918[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (6))){
var inst_32780 = (state_32837[(14)]);
var inst_32785 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_32780,change);
var state_32837__$1 = state_32837;
var statearr_32892_34920 = state_32837__$1;
(statearr_32892_34920[(2)] = inst_32785);

(statearr_32892_34920[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (25))){
var state_32837__$1 = state_32837;
var statearr_32893_34921 = state_32837__$1;
(statearr_32893_34921[(2)] = null);

(statearr_32893_34921[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (17))){
var inst_32764 = (state_32837[(18)]);
var inst_32780 = (state_32837[(14)]);
var inst_32807 = (inst_32764.cljs$core$IFn$_invoke$arity$1 ? inst_32764.cljs$core$IFn$_invoke$arity$1(inst_32780) : inst_32764.call(null, inst_32780));
var inst_32808 = cljs.core.not(inst_32807);
var state_32837__$1 = state_32837;
var statearr_32897_34929 = state_32837__$1;
(statearr_32897_34929[(2)] = inst_32808);

(statearr_32897_34929[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (3))){
var inst_32830 = (state_32837[(2)]);
var state_32837__$1 = state_32837;
return cljs.core.async.impl.ioc_helpers.return_chan(state_32837__$1,inst_32830);
} else {
if((state_val_32838 === (12))){
var state_32837__$1 = state_32837;
var statearr_32906_34930 = state_32837__$1;
(statearr_32906_34930[(2)] = null);

(statearr_32906_34930[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (2))){
var inst_32757 = (state_32837[(11)]);
var inst_32761 = (state_32837[(12)]);
var inst_32761__$1 = cljs.core.__destructure_map(inst_32757);
var inst_32762 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_32761__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_32764 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_32761__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_32765 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_32761__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_32837__$1 = (function (){var statearr_32913 = state_32837;
(statearr_32913[(12)] = inst_32761__$1);

(statearr_32913[(15)] = inst_32762);

(statearr_32913[(18)] = inst_32764);

return statearr_32913;
})();
return cljs.core.async.ioc_alts_BANG_(state_32837__$1,(4),inst_32765);
} else {
if((state_val_32838 === (23))){
var inst_32817 = (state_32837[(2)]);
var state_32837__$1 = state_32837;
if(cljs.core.truth_(inst_32817)){
var statearr_32915_34933 = state_32837__$1;
(statearr_32915_34933[(1)] = (24));

} else {
var statearr_32918_34934 = state_32837__$1;
(statearr_32918_34934[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (19))){
var inst_32811 = (state_32837[(2)]);
var state_32837__$1 = state_32837;
var statearr_32922_34935 = state_32837__$1;
(statearr_32922_34935[(2)] = inst_32811);

(statearr_32922_34935[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (11))){
var inst_32780 = (state_32837[(14)]);
var inst_32792 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_32780);
var state_32837__$1 = state_32837;
var statearr_32924_34936 = state_32837__$1;
(statearr_32924_34936[(2)] = inst_32792);

(statearr_32924_34936[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (9))){
var inst_32762 = (state_32837[(15)]);
var inst_32780 = (state_32837[(14)]);
var inst_32800 = (state_32837[(19)]);
var inst_32800__$1 = (inst_32762.cljs$core$IFn$_invoke$arity$1 ? inst_32762.cljs$core$IFn$_invoke$arity$1(inst_32780) : inst_32762.call(null, inst_32780));
var state_32837__$1 = (function (){var statearr_32930 = state_32837;
(statearr_32930[(19)] = inst_32800__$1);

return statearr_32930;
})();
if(cljs.core.truth_(inst_32800__$1)){
var statearr_32931_34940 = state_32837__$1;
(statearr_32931_34940[(1)] = (14));

} else {
var statearr_32932_34941 = state_32837__$1;
(statearr_32932_34941[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (5))){
var inst_32781 = (state_32837[(13)]);
var state_32837__$1 = state_32837;
var statearr_32934_34942 = state_32837__$1;
(statearr_32934_34942[(2)] = inst_32781);

(statearr_32934_34942[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (14))){
var inst_32800 = (state_32837[(19)]);
var state_32837__$1 = state_32837;
var statearr_32937_34943 = state_32837__$1;
(statearr_32937_34943[(2)] = inst_32800);

(statearr_32937_34943[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (26))){
var inst_32822 = (state_32837[(2)]);
var state_32837__$1 = state_32837;
var statearr_32940_34947 = state_32837__$1;
(statearr_32940_34947[(2)] = inst_32822);

(statearr_32940_34947[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (16))){
var inst_32813 = (state_32837[(2)]);
var state_32837__$1 = state_32837;
if(cljs.core.truth_(inst_32813)){
var statearr_32942_34950 = state_32837__$1;
(statearr_32942_34950[(1)] = (20));

} else {
var statearr_32943_34951 = state_32837__$1;
(statearr_32943_34951[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (10))){
var inst_32828 = (state_32837[(2)]);
var state_32837__$1 = state_32837;
var statearr_32947_34955 = state_32837__$1;
(statearr_32947_34955[(2)] = inst_32828);

(statearr_32947_34955[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (18))){
var inst_32803 = (state_32837[(16)]);
var state_32837__$1 = state_32837;
var statearr_32949_34960 = state_32837__$1;
(statearr_32949_34960[(2)] = inst_32803);

(statearr_32949_34960[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32838 === (8))){
var inst_32777 = (state_32837[(7)]);
var inst_32789 = (inst_32777 == null);
var state_32837__$1 = state_32837;
if(cljs.core.truth_(inst_32789)){
var statearr_32951_34961 = state_32837__$1;
(statearr_32951_34961[(1)] = (11));

} else {
var statearr_32953_34962 = state_32837__$1;
(statearr_32953_34962[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mix_$_state_machine__30653__auto__ = null;
var cljs$core$async$mix_$_state_machine__30653__auto____0 = (function (){
var statearr_32957 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_32957[(0)] = cljs$core$async$mix_$_state_machine__30653__auto__);

(statearr_32957[(1)] = (1));

return statearr_32957;
});
var cljs$core$async$mix_$_state_machine__30653__auto____1 = (function (state_32837){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_32837);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e32960){var ex__30656__auto__ = e32960;
var statearr_32963_34966 = state_32837;
(statearr_32963_34966[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_32837[(4)]))){
var statearr_32965_34967 = state_32837;
(statearr_32965_34967[(1)] = cljs.core.first((state_32837[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__34972 = state_32837;
state_32837 = G__34972;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__30653__auto__ = function(state_32837){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__30653__auto____1.call(this,state_32837);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__30653__auto____0;
cljs$core$async$mix_$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__30653__auto____1;
return cljs$core$async$mix_$_state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_32968 = f__30966__auto__();
(statearr_32968[(6)] = c__30965__auto___34880);

return statearr_32968;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_34977 = (function (p,v,ch,close_QMARK_){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5351__auto__.call(null, p,v,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5349__auto__.call(null, p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_34977(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_34978 = (function (p,v,ch){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5351__auto__.call(null, p,v,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5349__auto__.call(null, p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_34978(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_34981 = (function() {
var G__34982 = null;
var G__34982__1 = (function (p){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5351__auto__.call(null, p));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5349__auto__.call(null, p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__34982__2 = (function (p,v){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5351__auto__.call(null, p,v));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5349__auto__.call(null, p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__34982 = function(p,v){
switch(arguments.length){
case 1:
return G__34982__1.call(this,p);
case 2:
return G__34982__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__34982.cljs$core$IFn$_invoke$arity$1 = G__34982__1;
G__34982.cljs$core$IFn$_invoke$arity$2 = G__34982__2;
return G__34982;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__33029 = arguments.length;
switch (G__33029) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_34981(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_34981(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async33055 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta33056){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta33056 = meta33056;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async33055.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_33057,meta33056__$1){
var self__ = this;
var _33057__$1 = this;
return (new cljs.core.async.t_cljs$core$async33055(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta33056__$1));
}));

(cljs.core.async.t_cljs$core$async33055.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_33057){
var self__ = this;
var _33057__$1 = this;
return self__.meta33056;
}));

(cljs.core.async.t_cljs$core$async33055.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async33055.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async33055.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async33055.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null, topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async33055.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5804__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5804__auto__)){
var m = temp__5804__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async33055.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async33055.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async33055.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta33056","meta33056",419062992,null)], null);
}));

(cljs.core.async.t_cljs$core$async33055.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async33055.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async33055");

(cljs.core.async.t_cljs$core$async33055.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async33055");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async33055.
 */
cljs.core.async.__GT_t_cljs$core$async33055 = (function cljs$core$async$__GT_t_cljs$core$async33055(ch,topic_fn,buf_fn,mults,ensure_mult,meta33056){
return (new cljs.core.async.t_cljs$core$async33055(ch,topic_fn,buf_fn,mults,ensure_mult,meta33056));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__33049 = arguments.length;
switch (G__33049) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__33044_SHARP_){
if(cljs.core.truth_((p1__33044_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__33044_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__33044_SHARP_.call(null, topic)))){
return p1__33044_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__33044_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null, topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async33055(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__30965__auto___35046 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_33171){
var state_val_33172 = (state_33171[(1)]);
if((state_val_33172 === (7))){
var inst_33166 = (state_33171[(2)]);
var state_33171__$1 = state_33171;
var statearr_33177_35051 = state_33171__$1;
(statearr_33177_35051[(2)] = inst_33166);

(statearr_33177_35051[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (20))){
var state_33171__$1 = state_33171;
var statearr_33178_35052 = state_33171__$1;
(statearr_33178_35052[(2)] = null);

(statearr_33178_35052[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (1))){
var state_33171__$1 = state_33171;
var statearr_33179_35054 = state_33171__$1;
(statearr_33179_35054[(2)] = null);

(statearr_33179_35054[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (24))){
var inst_33149 = (state_33171[(7)]);
var inst_33158 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_33149);
var state_33171__$1 = state_33171;
var statearr_33185_35057 = state_33171__$1;
(statearr_33185_35057[(2)] = inst_33158);

(statearr_33185_35057[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (4))){
var inst_33091 = (state_33171[(8)]);
var inst_33091__$1 = (state_33171[(2)]);
var inst_33092 = (inst_33091__$1 == null);
var state_33171__$1 = (function (){var statearr_33195 = state_33171;
(statearr_33195[(8)] = inst_33091__$1);

return statearr_33195;
})();
if(cljs.core.truth_(inst_33092)){
var statearr_33197_35061 = state_33171__$1;
(statearr_33197_35061[(1)] = (5));

} else {
var statearr_33201_35062 = state_33171__$1;
(statearr_33201_35062[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (15))){
var inst_33143 = (state_33171[(2)]);
var state_33171__$1 = state_33171;
var statearr_33203_35063 = state_33171__$1;
(statearr_33203_35063[(2)] = inst_33143);

(statearr_33203_35063[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (21))){
var inst_33163 = (state_33171[(2)]);
var state_33171__$1 = (function (){var statearr_33207 = state_33171;
(statearr_33207[(9)] = inst_33163);

return statearr_33207;
})();
var statearr_33208_35065 = state_33171__$1;
(statearr_33208_35065[(2)] = null);

(statearr_33208_35065[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (13))){
var inst_33117 = (state_33171[(10)]);
var inst_33121 = cljs.core.chunked_seq_QMARK_(inst_33117);
var state_33171__$1 = state_33171;
if(inst_33121){
var statearr_33212_35066 = state_33171__$1;
(statearr_33212_35066[(1)] = (16));

} else {
var statearr_33213_35067 = state_33171__$1;
(statearr_33213_35067[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (22))){
var inst_33155 = (state_33171[(2)]);
var state_33171__$1 = state_33171;
if(cljs.core.truth_(inst_33155)){
var statearr_33216_35068 = state_33171__$1;
(statearr_33216_35068[(1)] = (23));

} else {
var statearr_33217_35069 = state_33171__$1;
(statearr_33217_35069[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (6))){
var inst_33091 = (state_33171[(8)]);
var inst_33149 = (state_33171[(7)]);
var inst_33151 = (state_33171[(11)]);
var inst_33149__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_33091) : topic_fn.call(null, inst_33091));
var inst_33150 = cljs.core.deref(mults);
var inst_33151__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_33150,inst_33149__$1);
var state_33171__$1 = (function (){var statearr_33225 = state_33171;
(statearr_33225[(7)] = inst_33149__$1);

(statearr_33225[(11)] = inst_33151__$1);

return statearr_33225;
})();
if(cljs.core.truth_(inst_33151__$1)){
var statearr_33227_35073 = state_33171__$1;
(statearr_33227_35073[(1)] = (19));

} else {
var statearr_33229_35076 = state_33171__$1;
(statearr_33229_35076[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (25))){
var inst_33160 = (state_33171[(2)]);
var state_33171__$1 = state_33171;
var statearr_33236_35078 = state_33171__$1;
(statearr_33236_35078[(2)] = inst_33160);

(statearr_33236_35078[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (17))){
var inst_33117 = (state_33171[(10)]);
var inst_33134 = cljs.core.first(inst_33117);
var inst_33135 = cljs.core.async.muxch_STAR_(inst_33134);
var inst_33136 = cljs.core.async.close_BANG_(inst_33135);
var inst_33137 = cljs.core.next(inst_33117);
var inst_33102 = inst_33137;
var inst_33103 = null;
var inst_33104 = (0);
var inst_33105 = (0);
var state_33171__$1 = (function (){var statearr_33240 = state_33171;
(statearr_33240[(12)] = inst_33136);

(statearr_33240[(13)] = inst_33102);

(statearr_33240[(14)] = inst_33103);

(statearr_33240[(15)] = inst_33104);

(statearr_33240[(16)] = inst_33105);

return statearr_33240;
})();
var statearr_33241_35079 = state_33171__$1;
(statearr_33241_35079[(2)] = null);

(statearr_33241_35079[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (3))){
var inst_33168 = (state_33171[(2)]);
var state_33171__$1 = state_33171;
return cljs.core.async.impl.ioc_helpers.return_chan(state_33171__$1,inst_33168);
} else {
if((state_val_33172 === (12))){
var inst_33145 = (state_33171[(2)]);
var state_33171__$1 = state_33171;
var statearr_33246_35080 = state_33171__$1;
(statearr_33246_35080[(2)] = inst_33145);

(statearr_33246_35080[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (2))){
var state_33171__$1 = state_33171;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_33171__$1,(4),ch);
} else {
if((state_val_33172 === (23))){
var state_33171__$1 = state_33171;
var statearr_33250_35082 = state_33171__$1;
(statearr_33250_35082[(2)] = null);

(statearr_33250_35082[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (19))){
var inst_33151 = (state_33171[(11)]);
var inst_33091 = (state_33171[(8)]);
var inst_33153 = cljs.core.async.muxch_STAR_(inst_33151);
var state_33171__$1 = state_33171;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_33171__$1,(22),inst_33153,inst_33091);
} else {
if((state_val_33172 === (11))){
var inst_33102 = (state_33171[(13)]);
var inst_33117 = (state_33171[(10)]);
var inst_33117__$1 = cljs.core.seq(inst_33102);
var state_33171__$1 = (function (){var statearr_33258 = state_33171;
(statearr_33258[(10)] = inst_33117__$1);

return statearr_33258;
})();
if(inst_33117__$1){
var statearr_33259_35083 = state_33171__$1;
(statearr_33259_35083[(1)] = (13));

} else {
var statearr_33260_35088 = state_33171__$1;
(statearr_33260_35088[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (9))){
var inst_33147 = (state_33171[(2)]);
var state_33171__$1 = state_33171;
var statearr_33261_35090 = state_33171__$1;
(statearr_33261_35090[(2)] = inst_33147);

(statearr_33261_35090[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (5))){
var inst_33099 = cljs.core.deref(mults);
var inst_33100 = cljs.core.vals(inst_33099);
var inst_33101 = cljs.core.seq(inst_33100);
var inst_33102 = inst_33101;
var inst_33103 = null;
var inst_33104 = (0);
var inst_33105 = (0);
var state_33171__$1 = (function (){var statearr_33264 = state_33171;
(statearr_33264[(13)] = inst_33102);

(statearr_33264[(14)] = inst_33103);

(statearr_33264[(15)] = inst_33104);

(statearr_33264[(16)] = inst_33105);

return statearr_33264;
})();
var statearr_33265_35093 = state_33171__$1;
(statearr_33265_35093[(2)] = null);

(statearr_33265_35093[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (14))){
var state_33171__$1 = state_33171;
var statearr_33273_35094 = state_33171__$1;
(statearr_33273_35094[(2)] = null);

(statearr_33273_35094[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (16))){
var inst_33117 = (state_33171[(10)]);
var inst_33128 = cljs.core.chunk_first(inst_33117);
var inst_33129 = cljs.core.chunk_rest(inst_33117);
var inst_33130 = cljs.core.count(inst_33128);
var inst_33102 = inst_33129;
var inst_33103 = inst_33128;
var inst_33104 = inst_33130;
var inst_33105 = (0);
var state_33171__$1 = (function (){var statearr_33278 = state_33171;
(statearr_33278[(13)] = inst_33102);

(statearr_33278[(14)] = inst_33103);

(statearr_33278[(15)] = inst_33104);

(statearr_33278[(16)] = inst_33105);

return statearr_33278;
})();
var statearr_33281_35099 = state_33171__$1;
(statearr_33281_35099[(2)] = null);

(statearr_33281_35099[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (10))){
var inst_33103 = (state_33171[(14)]);
var inst_33105 = (state_33171[(16)]);
var inst_33102 = (state_33171[(13)]);
var inst_33104 = (state_33171[(15)]);
var inst_33111 = cljs.core._nth(inst_33103,inst_33105);
var inst_33112 = cljs.core.async.muxch_STAR_(inst_33111);
var inst_33113 = cljs.core.async.close_BANG_(inst_33112);
var inst_33114 = (inst_33105 + (1));
var tmp33266 = inst_33104;
var tmp33267 = inst_33103;
var tmp33268 = inst_33102;
var inst_33102__$1 = tmp33268;
var inst_33103__$1 = tmp33267;
var inst_33104__$1 = tmp33266;
var inst_33105__$1 = inst_33114;
var state_33171__$1 = (function (){var statearr_33286 = state_33171;
(statearr_33286[(17)] = inst_33113);

(statearr_33286[(13)] = inst_33102__$1);

(statearr_33286[(14)] = inst_33103__$1);

(statearr_33286[(15)] = inst_33104__$1);

(statearr_33286[(16)] = inst_33105__$1);

return statearr_33286;
})();
var statearr_33288_35103 = state_33171__$1;
(statearr_33288_35103[(2)] = null);

(statearr_33288_35103[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (18))){
var inst_33140 = (state_33171[(2)]);
var state_33171__$1 = state_33171;
var statearr_33289_35109 = state_33171__$1;
(statearr_33289_35109[(2)] = inst_33140);

(statearr_33289_35109[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33172 === (8))){
var inst_33105 = (state_33171[(16)]);
var inst_33104 = (state_33171[(15)]);
var inst_33108 = (inst_33105 < inst_33104);
var inst_33109 = inst_33108;
var state_33171__$1 = state_33171;
if(cljs.core.truth_(inst_33109)){
var statearr_33293_35116 = state_33171__$1;
(statearr_33293_35116[(1)] = (10));

} else {
var statearr_33294_35117 = state_33171__$1;
(statearr_33294_35117[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__30653__auto__ = null;
var cljs$core$async$state_machine__30653__auto____0 = (function (){
var statearr_33297 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_33297[(0)] = cljs$core$async$state_machine__30653__auto__);

(statearr_33297[(1)] = (1));

return statearr_33297;
});
var cljs$core$async$state_machine__30653__auto____1 = (function (state_33171){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_33171);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e33298){var ex__30656__auto__ = e33298;
var statearr_33299_35123 = state_33171;
(statearr_33299_35123[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_33171[(4)]))){
var statearr_33303_35126 = state_33171;
(statearr_33303_35126[(1)] = cljs.core.first((state_33171[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35128 = state_33171;
state_33171 = G__35128;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$state_machine__30653__auto__ = function(state_33171){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30653__auto____1.call(this,state_33171);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30653__auto____0;
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30653__auto____1;
return cljs$core$async$state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_33306 = f__30966__auto__();
(statearr_33306[(6)] = c__30965__auto___35046);

return statearr_33306;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__33313 = arguments.length;
switch (G__33313) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__33319 = arguments.length;
switch (G__33319) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__33322 = arguments.length;
switch (G__33322) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__30965__auto___35148 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_33385){
var state_val_33386 = (state_33385[(1)]);
if((state_val_33386 === (7))){
var state_33385__$1 = state_33385;
var statearr_33387_35149 = state_33385__$1;
(statearr_33387_35149[(2)] = null);

(statearr_33387_35149[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33386 === (1))){
var state_33385__$1 = state_33385;
var statearr_33388_35153 = state_33385__$1;
(statearr_33388_35153[(2)] = null);

(statearr_33388_35153[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33386 === (4))){
var inst_33340 = (state_33385[(7)]);
var inst_33339 = (state_33385[(8)]);
var inst_33342 = (inst_33340 < inst_33339);
var state_33385__$1 = state_33385;
if(cljs.core.truth_(inst_33342)){
var statearr_33389_35159 = state_33385__$1;
(statearr_33389_35159[(1)] = (6));

} else {
var statearr_33390_35160 = state_33385__$1;
(statearr_33390_35160[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33386 === (15))){
var inst_33371 = (state_33385[(9)]);
var inst_33376 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_33371);
var state_33385__$1 = state_33385;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_33385__$1,(17),out,inst_33376);
} else {
if((state_val_33386 === (13))){
var inst_33371 = (state_33385[(9)]);
var inst_33371__$1 = (state_33385[(2)]);
var inst_33372 = cljs.core.some(cljs.core.nil_QMARK_,inst_33371__$1);
var state_33385__$1 = (function (){var statearr_33391 = state_33385;
(statearr_33391[(9)] = inst_33371__$1);

return statearr_33391;
})();
if(cljs.core.truth_(inst_33372)){
var statearr_33392_35163 = state_33385__$1;
(statearr_33392_35163[(1)] = (14));

} else {
var statearr_33393_35166 = state_33385__$1;
(statearr_33393_35166[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33386 === (6))){
var state_33385__$1 = state_33385;
var statearr_33394_35169 = state_33385__$1;
(statearr_33394_35169[(2)] = null);

(statearr_33394_35169[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33386 === (17))){
var inst_33378 = (state_33385[(2)]);
var state_33385__$1 = (function (){var statearr_33402 = state_33385;
(statearr_33402[(10)] = inst_33378);

return statearr_33402;
})();
var statearr_33403_35170 = state_33385__$1;
(statearr_33403_35170[(2)] = null);

(statearr_33403_35170[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33386 === (3))){
var inst_33383 = (state_33385[(2)]);
var state_33385__$1 = state_33385;
return cljs.core.async.impl.ioc_helpers.return_chan(state_33385__$1,inst_33383);
} else {
if((state_val_33386 === (12))){
var _ = (function (){var statearr_33404 = state_33385;
(statearr_33404[(4)] = cljs.core.rest((state_33385[(4)])));

return statearr_33404;
})();
var state_33385__$1 = state_33385;
var ex33401 = (state_33385__$1[(2)]);
var statearr_33405_35180 = state_33385__$1;
(statearr_33405_35180[(5)] = ex33401);


if((ex33401 instanceof Object)){
var statearr_33412_35185 = state_33385__$1;
(statearr_33412_35185[(1)] = (11));

(statearr_33412_35185[(5)] = null);

} else {
throw ex33401;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33386 === (2))){
var inst_33338 = cljs.core.reset_BANG_(dctr,cnt);
var inst_33339 = cnt;
var inst_33340 = (0);
var state_33385__$1 = (function (){var statearr_33416 = state_33385;
(statearr_33416[(11)] = inst_33338);

(statearr_33416[(8)] = inst_33339);

(statearr_33416[(7)] = inst_33340);

return statearr_33416;
})();
var statearr_33417_35186 = state_33385__$1;
(statearr_33417_35186[(2)] = null);

(statearr_33417_35186[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33386 === (11))){
var inst_33348 = (state_33385[(2)]);
var inst_33349 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_33385__$1 = (function (){var statearr_33418 = state_33385;
(statearr_33418[(12)] = inst_33348);

return statearr_33418;
})();
var statearr_33419_35187 = state_33385__$1;
(statearr_33419_35187[(2)] = inst_33349);

(statearr_33419_35187[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33386 === (9))){
var inst_33340 = (state_33385[(7)]);
var _ = (function (){var statearr_33420 = state_33385;
(statearr_33420[(4)] = cljs.core.cons((12),(state_33385[(4)])));

return statearr_33420;
})();
var inst_33357 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_33340) : chs__$1.call(null, inst_33340));
var inst_33358 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_33340) : done.call(null, inst_33340));
var inst_33359 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_33357,inst_33358);
var ___$1 = (function (){var statearr_33422 = state_33385;
(statearr_33422[(4)] = cljs.core.rest((state_33385[(4)])));

return statearr_33422;
})();
var state_33385__$1 = state_33385;
var statearr_33424_35189 = state_33385__$1;
(statearr_33424_35189[(2)] = inst_33359);

(statearr_33424_35189[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33386 === (5))){
var inst_33369 = (state_33385[(2)]);
var state_33385__$1 = (function (){var statearr_33425 = state_33385;
(statearr_33425[(13)] = inst_33369);

return statearr_33425;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_33385__$1,(13),dchan);
} else {
if((state_val_33386 === (14))){
var inst_33374 = cljs.core.async.close_BANG_(out);
var state_33385__$1 = state_33385;
var statearr_33426_35198 = state_33385__$1;
(statearr_33426_35198[(2)] = inst_33374);

(statearr_33426_35198[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33386 === (16))){
var inst_33381 = (state_33385[(2)]);
var state_33385__$1 = state_33385;
var statearr_33428_35199 = state_33385__$1;
(statearr_33428_35199[(2)] = inst_33381);

(statearr_33428_35199[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33386 === (10))){
var inst_33340 = (state_33385[(7)]);
var inst_33362 = (state_33385[(2)]);
var inst_33363 = (inst_33340 + (1));
var inst_33340__$1 = inst_33363;
var state_33385__$1 = (function (){var statearr_33429 = state_33385;
(statearr_33429[(14)] = inst_33362);

(statearr_33429[(7)] = inst_33340__$1);

return statearr_33429;
})();
var statearr_33430_35205 = state_33385__$1;
(statearr_33430_35205[(2)] = null);

(statearr_33430_35205[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33386 === (8))){
var inst_33367 = (state_33385[(2)]);
var state_33385__$1 = state_33385;
var statearr_33431_35206 = state_33385__$1;
(statearr_33431_35206[(2)] = inst_33367);

(statearr_33431_35206[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__30653__auto__ = null;
var cljs$core$async$state_machine__30653__auto____0 = (function (){
var statearr_33432 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_33432[(0)] = cljs$core$async$state_machine__30653__auto__);

(statearr_33432[(1)] = (1));

return statearr_33432;
});
var cljs$core$async$state_machine__30653__auto____1 = (function (state_33385){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_33385);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e33433){var ex__30656__auto__ = e33433;
var statearr_33434_35210 = state_33385;
(statearr_33434_35210[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_33385[(4)]))){
var statearr_33435_35211 = state_33385;
(statearr_33435_35211[(1)] = cljs.core.first((state_33385[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35213 = state_33385;
state_33385 = G__35213;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$state_machine__30653__auto__ = function(state_33385){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30653__auto____1.call(this,state_33385);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30653__auto____0;
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30653__auto____1;
return cljs$core$async$state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_33438 = f__30966__auto__();
(statearr_33438[(6)] = c__30965__auto___35148);

return statearr_33438;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__33442 = arguments.length;
switch (G__33442) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__30965__auto___35217 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_33475){
var state_val_33476 = (state_33475[(1)]);
if((state_val_33476 === (7))){
var inst_33454 = (state_33475[(7)]);
var inst_33455 = (state_33475[(8)]);
var inst_33454__$1 = (state_33475[(2)]);
var inst_33455__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_33454__$1,(0),null);
var inst_33456 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_33454__$1,(1),null);
var inst_33457 = (inst_33455__$1 == null);
var state_33475__$1 = (function (){var statearr_33477 = state_33475;
(statearr_33477[(7)] = inst_33454__$1);

(statearr_33477[(8)] = inst_33455__$1);

(statearr_33477[(9)] = inst_33456);

return statearr_33477;
})();
if(cljs.core.truth_(inst_33457)){
var statearr_33478_35219 = state_33475__$1;
(statearr_33478_35219[(1)] = (8));

} else {
var statearr_33479_35220 = state_33475__$1;
(statearr_33479_35220[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33476 === (1))){
var inst_33444 = cljs.core.vec(chs);
var inst_33445 = inst_33444;
var state_33475__$1 = (function (){var statearr_33480 = state_33475;
(statearr_33480[(10)] = inst_33445);

return statearr_33480;
})();
var statearr_33481_35226 = state_33475__$1;
(statearr_33481_35226[(2)] = null);

(statearr_33481_35226[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33476 === (4))){
var inst_33445 = (state_33475[(10)]);
var state_33475__$1 = state_33475;
return cljs.core.async.ioc_alts_BANG_(state_33475__$1,(7),inst_33445);
} else {
if((state_val_33476 === (6))){
var inst_33471 = (state_33475[(2)]);
var state_33475__$1 = state_33475;
var statearr_33485_35227 = state_33475__$1;
(statearr_33485_35227[(2)] = inst_33471);

(statearr_33485_35227[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33476 === (3))){
var inst_33473 = (state_33475[(2)]);
var state_33475__$1 = state_33475;
return cljs.core.async.impl.ioc_helpers.return_chan(state_33475__$1,inst_33473);
} else {
if((state_val_33476 === (2))){
var inst_33445 = (state_33475[(10)]);
var inst_33447 = cljs.core.count(inst_33445);
var inst_33448 = (inst_33447 > (0));
var state_33475__$1 = state_33475;
if(cljs.core.truth_(inst_33448)){
var statearr_33487_35236 = state_33475__$1;
(statearr_33487_35236[(1)] = (4));

} else {
var statearr_33488_35241 = state_33475__$1;
(statearr_33488_35241[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33476 === (11))){
var inst_33445 = (state_33475[(10)]);
var inst_33464 = (state_33475[(2)]);
var tmp33486 = inst_33445;
var inst_33445__$1 = tmp33486;
var state_33475__$1 = (function (){var statearr_33490 = state_33475;
(statearr_33490[(11)] = inst_33464);

(statearr_33490[(10)] = inst_33445__$1);

return statearr_33490;
})();
var statearr_33491_35242 = state_33475__$1;
(statearr_33491_35242[(2)] = null);

(statearr_33491_35242[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33476 === (9))){
var inst_33455 = (state_33475[(8)]);
var state_33475__$1 = state_33475;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_33475__$1,(11),out,inst_33455);
} else {
if((state_val_33476 === (5))){
var inst_33469 = cljs.core.async.close_BANG_(out);
var state_33475__$1 = state_33475;
var statearr_33518_35243 = state_33475__$1;
(statearr_33518_35243[(2)] = inst_33469);

(statearr_33518_35243[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33476 === (10))){
var inst_33467 = (state_33475[(2)]);
var state_33475__$1 = state_33475;
var statearr_33520_35245 = state_33475__$1;
(statearr_33520_35245[(2)] = inst_33467);

(statearr_33520_35245[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33476 === (8))){
var inst_33445 = (state_33475[(10)]);
var inst_33454 = (state_33475[(7)]);
var inst_33455 = (state_33475[(8)]);
var inst_33456 = (state_33475[(9)]);
var inst_33459 = (function (){var cs = inst_33445;
var vec__33450 = inst_33454;
var v = inst_33455;
var c = inst_33456;
return (function (p1__33440_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__33440_SHARP_);
});
})();
var inst_33460 = cljs.core.filterv(inst_33459,inst_33445);
var inst_33445__$1 = inst_33460;
var state_33475__$1 = (function (){var statearr_33521 = state_33475;
(statearr_33521[(10)] = inst_33445__$1);

return statearr_33521;
})();
var statearr_33523_35248 = state_33475__$1;
(statearr_33523_35248[(2)] = null);

(statearr_33523_35248[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__30653__auto__ = null;
var cljs$core$async$state_machine__30653__auto____0 = (function (){
var statearr_33529 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_33529[(0)] = cljs$core$async$state_machine__30653__auto__);

(statearr_33529[(1)] = (1));

return statearr_33529;
});
var cljs$core$async$state_machine__30653__auto____1 = (function (state_33475){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_33475);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e33532){var ex__30656__auto__ = e33532;
var statearr_33533_35255 = state_33475;
(statearr_33533_35255[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_33475[(4)]))){
var statearr_33534_35258 = state_33475;
(statearr_33534_35258[(1)] = cljs.core.first((state_33475[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35259 = state_33475;
state_33475 = G__35259;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$state_machine__30653__auto__ = function(state_33475){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30653__auto____1.call(this,state_33475);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30653__auto____0;
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30653__auto____1;
return cljs$core$async$state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_33535 = f__30966__auto__();
(statearr_33535[(6)] = c__30965__auto___35217);

return statearr_33535;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__33541 = arguments.length;
switch (G__33541) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__30965__auto___35264 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_33577){
var state_val_33578 = (state_33577[(1)]);
if((state_val_33578 === (7))){
var inst_33556 = (state_33577[(7)]);
var inst_33556__$1 = (state_33577[(2)]);
var inst_33558 = (inst_33556__$1 == null);
var inst_33559 = cljs.core.not(inst_33558);
var state_33577__$1 = (function (){var statearr_33584 = state_33577;
(statearr_33584[(7)] = inst_33556__$1);

return statearr_33584;
})();
if(inst_33559){
var statearr_33585_35267 = state_33577__$1;
(statearr_33585_35267[(1)] = (8));

} else {
var statearr_33586_35268 = state_33577__$1;
(statearr_33586_35268[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33578 === (1))){
var inst_33548 = (0);
var state_33577__$1 = (function (){var statearr_33587 = state_33577;
(statearr_33587[(8)] = inst_33548);

return statearr_33587;
})();
var statearr_33588_35276 = state_33577__$1;
(statearr_33588_35276[(2)] = null);

(statearr_33588_35276[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33578 === (4))){
var state_33577__$1 = state_33577;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_33577__$1,(7),ch);
} else {
if((state_val_33578 === (6))){
var inst_33572 = (state_33577[(2)]);
var state_33577__$1 = state_33577;
var statearr_33589_35280 = state_33577__$1;
(statearr_33589_35280[(2)] = inst_33572);

(statearr_33589_35280[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33578 === (3))){
var inst_33574 = (state_33577[(2)]);
var inst_33575 = cljs.core.async.close_BANG_(out);
var state_33577__$1 = (function (){var statearr_33590 = state_33577;
(statearr_33590[(9)] = inst_33574);

return statearr_33590;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_33577__$1,inst_33575);
} else {
if((state_val_33578 === (2))){
var inst_33548 = (state_33577[(8)]);
var inst_33552 = (inst_33548 < n);
var state_33577__$1 = state_33577;
if(cljs.core.truth_(inst_33552)){
var statearr_33591_35287 = state_33577__$1;
(statearr_33591_35287[(1)] = (4));

} else {
var statearr_33592_35288 = state_33577__$1;
(statearr_33592_35288[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33578 === (11))){
var inst_33548 = (state_33577[(8)]);
var inst_33564 = (state_33577[(2)]);
var inst_33565 = (inst_33548 + (1));
var inst_33548__$1 = inst_33565;
var state_33577__$1 = (function (){var statearr_33593 = state_33577;
(statearr_33593[(10)] = inst_33564);

(statearr_33593[(8)] = inst_33548__$1);

return statearr_33593;
})();
var statearr_33594_35289 = state_33577__$1;
(statearr_33594_35289[(2)] = null);

(statearr_33594_35289[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33578 === (9))){
var state_33577__$1 = state_33577;
var statearr_33595_35292 = state_33577__$1;
(statearr_33595_35292[(2)] = null);

(statearr_33595_35292[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33578 === (5))){
var state_33577__$1 = state_33577;
var statearr_33599_35294 = state_33577__$1;
(statearr_33599_35294[(2)] = null);

(statearr_33599_35294[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33578 === (10))){
var inst_33569 = (state_33577[(2)]);
var state_33577__$1 = state_33577;
var statearr_33608_35295 = state_33577__$1;
(statearr_33608_35295[(2)] = inst_33569);

(statearr_33608_35295[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33578 === (8))){
var inst_33556 = (state_33577[(7)]);
var state_33577__$1 = state_33577;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_33577__$1,(11),out,inst_33556);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__30653__auto__ = null;
var cljs$core$async$state_machine__30653__auto____0 = (function (){
var statearr_33615 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_33615[(0)] = cljs$core$async$state_machine__30653__auto__);

(statearr_33615[(1)] = (1));

return statearr_33615;
});
var cljs$core$async$state_machine__30653__auto____1 = (function (state_33577){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_33577);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e33624){var ex__30656__auto__ = e33624;
var statearr_33625_35299 = state_33577;
(statearr_33625_35299[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_33577[(4)]))){
var statearr_33626_35300 = state_33577;
(statearr_33626_35300[(1)] = cljs.core.first((state_33577[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35301 = state_33577;
state_33577 = G__35301;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$state_machine__30653__auto__ = function(state_33577){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30653__auto____1.call(this,state_33577);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30653__auto____0;
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30653__auto____1;
return cljs$core$async$state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_33627 = f__30966__auto__();
(statearr_33627[(6)] = c__30965__auto___35264);

return statearr_33627;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async33655 = (function (f,ch,meta33634,_,fn1,meta33656){
this.f = f;
this.ch = ch;
this.meta33634 = meta33634;
this._ = _;
this.fn1 = fn1;
this.meta33656 = meta33656;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async33655.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_33657,meta33656__$1){
var self__ = this;
var _33657__$1 = this;
return (new cljs.core.async.t_cljs$core$async33655(self__.f,self__.ch,self__.meta33634,self__._,self__.fn1,meta33656__$1));
}));

(cljs.core.async.t_cljs$core$async33655.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_33657){
var self__ = this;
var _33657__$1 = this;
return self__.meta33656;
}));

(cljs.core.async.t_cljs$core$async33655.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async33655.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async33655.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async33655.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__33628_SHARP_){
var G__33670 = (((p1__33628_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__33628_SHARP_) : self__.f.call(null, p1__33628_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__33670) : f1.call(null, G__33670));
});
}));

(cljs.core.async.t_cljs$core$async33655.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta33634","meta33634",164471265,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async33633","cljs.core.async/t_cljs$core$async33633",-1409742096,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta33656","meta33656",-27304228,null)], null);
}));

(cljs.core.async.t_cljs$core$async33655.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async33655.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async33655");

(cljs.core.async.t_cljs$core$async33655.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async33655");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async33655.
 */
cljs.core.async.__GT_t_cljs$core$async33655 = (function cljs$core$async$__GT_t_cljs$core$async33655(f,ch,meta33634,_,fn1,meta33656){
return (new cljs.core.async.t_cljs$core$async33655(f,ch,meta33634,_,fn1,meta33656));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async33633 = (function (f,ch,meta33634){
this.f = f;
this.ch = ch;
this.meta33634 = meta33634;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async33633.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_33635,meta33634__$1){
var self__ = this;
var _33635__$1 = this;
return (new cljs.core.async.t_cljs$core$async33633(self__.f,self__.ch,meta33634__$1));
}));

(cljs.core.async.t_cljs$core$async33633.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_33635){
var self__ = this;
var _33635__$1 = this;
return self__.meta33634;
}));

(cljs.core.async.t_cljs$core$async33633.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async33633.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async33633.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async33633.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async33633.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async33655(self__.f,self__.ch,self__.meta33634,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5000__auto__ = ret;
if(cljs.core.truth_(and__5000__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5000__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__33675 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__33675) : self__.f.call(null, G__33675));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async33633.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async33633.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async33633.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta33634","meta33634",164471265,null)], null);
}));

(cljs.core.async.t_cljs$core$async33633.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async33633.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async33633");

(cljs.core.async.t_cljs$core$async33633.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async33633");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async33633.
 */
cljs.core.async.__GT_t_cljs$core$async33633 = (function cljs$core$async$__GT_t_cljs$core$async33633(f,ch,meta33634){
return (new cljs.core.async.t_cljs$core$async33633(f,ch,meta33634));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async33633(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async33676 = (function (f,ch,meta33677){
this.f = f;
this.ch = ch;
this.meta33677 = meta33677;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async33676.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_33678,meta33677__$1){
var self__ = this;
var _33678__$1 = this;
return (new cljs.core.async.t_cljs$core$async33676(self__.f,self__.ch,meta33677__$1));
}));

(cljs.core.async.t_cljs$core$async33676.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_33678){
var self__ = this;
var _33678__$1 = this;
return self__.meta33677;
}));

(cljs.core.async.t_cljs$core$async33676.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async33676.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async33676.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async33676.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async33676.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async33676.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null, val)),fn1);
}));

(cljs.core.async.t_cljs$core$async33676.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta33677","meta33677",1037058364,null)], null);
}));

(cljs.core.async.t_cljs$core$async33676.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async33676.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async33676");

(cljs.core.async.t_cljs$core$async33676.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async33676");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async33676.
 */
cljs.core.async.__GT_t_cljs$core$async33676 = (function cljs$core$async$__GT_t_cljs$core$async33676(f,ch,meta33677){
return (new cljs.core.async.t_cljs$core$async33676(f,ch,meta33677));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async33676(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async33692 = (function (p,ch,meta33693){
this.p = p;
this.ch = ch;
this.meta33693 = meta33693;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async33692.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_33694,meta33693__$1){
var self__ = this;
var _33694__$1 = this;
return (new cljs.core.async.t_cljs$core$async33692(self__.p,self__.ch,meta33693__$1));
}));

(cljs.core.async.t_cljs$core$async33692.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_33694){
var self__ = this;
var _33694__$1 = this;
return self__.meta33693;
}));

(cljs.core.async.t_cljs$core$async33692.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async33692.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async33692.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async33692.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async33692.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async33692.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async33692.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null, val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async33692.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta33693","meta33693",2042723339,null)], null);
}));

(cljs.core.async.t_cljs$core$async33692.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async33692.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async33692");

(cljs.core.async.t_cljs$core$async33692.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async33692");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async33692.
 */
cljs.core.async.__GT_t_cljs$core$async33692 = (function cljs$core$async$__GT_t_cljs$core$async33692(p,ch,meta33693){
return (new cljs.core.async.t_cljs$core$async33692(p,ch,meta33693));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async33692(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__33710 = arguments.length;
switch (G__33710) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__30965__auto___35319 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_33740){
var state_val_33741 = (state_33740[(1)]);
if((state_val_33741 === (7))){
var inst_33730 = (state_33740[(2)]);
var state_33740__$1 = state_33740;
var statearr_33743_35321 = state_33740__$1;
(statearr_33743_35321[(2)] = inst_33730);

(statearr_33743_35321[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33741 === (1))){
var state_33740__$1 = state_33740;
var statearr_33744_35322 = state_33740__$1;
(statearr_33744_35322[(2)] = null);

(statearr_33744_35322[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33741 === (4))){
var inst_33715 = (state_33740[(7)]);
var inst_33715__$1 = (state_33740[(2)]);
var inst_33716 = (inst_33715__$1 == null);
var state_33740__$1 = (function (){var statearr_33745 = state_33740;
(statearr_33745[(7)] = inst_33715__$1);

return statearr_33745;
})();
if(cljs.core.truth_(inst_33716)){
var statearr_33746_35323 = state_33740__$1;
(statearr_33746_35323[(1)] = (5));

} else {
var statearr_33747_35324 = state_33740__$1;
(statearr_33747_35324[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33741 === (6))){
var inst_33715 = (state_33740[(7)]);
var inst_33720 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_33715) : p.call(null, inst_33715));
var state_33740__$1 = state_33740;
if(cljs.core.truth_(inst_33720)){
var statearr_33749_35325 = state_33740__$1;
(statearr_33749_35325[(1)] = (8));

} else {
var statearr_33753_35326 = state_33740__$1;
(statearr_33753_35326[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33741 === (3))){
var inst_33732 = (state_33740[(2)]);
var state_33740__$1 = state_33740;
return cljs.core.async.impl.ioc_helpers.return_chan(state_33740__$1,inst_33732);
} else {
if((state_val_33741 === (2))){
var state_33740__$1 = state_33740;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_33740__$1,(4),ch);
} else {
if((state_val_33741 === (11))){
var inst_33724 = (state_33740[(2)]);
var state_33740__$1 = state_33740;
var statearr_33756_35327 = state_33740__$1;
(statearr_33756_35327[(2)] = inst_33724);

(statearr_33756_35327[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33741 === (9))){
var state_33740__$1 = state_33740;
var statearr_33764_35328 = state_33740__$1;
(statearr_33764_35328[(2)] = null);

(statearr_33764_35328[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33741 === (5))){
var inst_33718 = cljs.core.async.close_BANG_(out);
var state_33740__$1 = state_33740;
var statearr_33766_35329 = state_33740__$1;
(statearr_33766_35329[(2)] = inst_33718);

(statearr_33766_35329[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33741 === (10))){
var inst_33727 = (state_33740[(2)]);
var state_33740__$1 = (function (){var statearr_33767 = state_33740;
(statearr_33767[(8)] = inst_33727);

return statearr_33767;
})();
var statearr_33768_35333 = state_33740__$1;
(statearr_33768_35333[(2)] = null);

(statearr_33768_35333[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33741 === (8))){
var inst_33715 = (state_33740[(7)]);
var state_33740__$1 = state_33740;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_33740__$1,(11),out,inst_33715);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__30653__auto__ = null;
var cljs$core$async$state_machine__30653__auto____0 = (function (){
var statearr_33769 = [null,null,null,null,null,null,null,null,null];
(statearr_33769[(0)] = cljs$core$async$state_machine__30653__auto__);

(statearr_33769[(1)] = (1));

return statearr_33769;
});
var cljs$core$async$state_machine__30653__auto____1 = (function (state_33740){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_33740);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e33770){var ex__30656__auto__ = e33770;
var statearr_33771_35341 = state_33740;
(statearr_33771_35341[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_33740[(4)]))){
var statearr_33772_35342 = state_33740;
(statearr_33772_35342[(1)] = cljs.core.first((state_33740[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35343 = state_33740;
state_33740 = G__35343;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$state_machine__30653__auto__ = function(state_33740){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30653__auto____1.call(this,state_33740);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30653__auto____0;
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30653__auto____1;
return cljs$core$async$state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_33773 = f__30966__auto__();
(statearr_33773[(6)] = c__30965__auto___35319);

return statearr_33773;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__33775 = arguments.length;
switch (G__33775) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__30965__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_33841){
var state_val_33843 = (state_33841[(1)]);
if((state_val_33843 === (7))){
var inst_33837 = (state_33841[(2)]);
var state_33841__$1 = state_33841;
var statearr_33849_35346 = state_33841__$1;
(statearr_33849_35346[(2)] = inst_33837);

(statearr_33849_35346[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (20))){
var inst_33807 = (state_33841[(7)]);
var inst_33818 = (state_33841[(2)]);
var inst_33819 = cljs.core.next(inst_33807);
var inst_33790 = inst_33819;
var inst_33791 = null;
var inst_33792 = (0);
var inst_33793 = (0);
var state_33841__$1 = (function (){var statearr_33852 = state_33841;
(statearr_33852[(8)] = inst_33818);

(statearr_33852[(9)] = inst_33790);

(statearr_33852[(10)] = inst_33791);

(statearr_33852[(11)] = inst_33792);

(statearr_33852[(12)] = inst_33793);

return statearr_33852;
})();
var statearr_33855_35347 = state_33841__$1;
(statearr_33855_35347[(2)] = null);

(statearr_33855_35347[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (1))){
var state_33841__$1 = state_33841;
var statearr_33864_35349 = state_33841__$1;
(statearr_33864_35349[(2)] = null);

(statearr_33864_35349[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (4))){
var inst_33778 = (state_33841[(13)]);
var inst_33778__$1 = (state_33841[(2)]);
var inst_33780 = (inst_33778__$1 == null);
var state_33841__$1 = (function (){var statearr_33868 = state_33841;
(statearr_33868[(13)] = inst_33778__$1);

return statearr_33868;
})();
if(cljs.core.truth_(inst_33780)){
var statearr_33869_35350 = state_33841__$1;
(statearr_33869_35350[(1)] = (5));

} else {
var statearr_33870_35351 = state_33841__$1;
(statearr_33870_35351[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (15))){
var state_33841__$1 = state_33841;
var statearr_33874_35352 = state_33841__$1;
(statearr_33874_35352[(2)] = null);

(statearr_33874_35352[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (21))){
var state_33841__$1 = state_33841;
var statearr_33878_35353 = state_33841__$1;
(statearr_33878_35353[(2)] = null);

(statearr_33878_35353[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (13))){
var inst_33793 = (state_33841[(12)]);
var inst_33790 = (state_33841[(9)]);
var inst_33791 = (state_33841[(10)]);
var inst_33792 = (state_33841[(11)]);
var inst_33803 = (state_33841[(2)]);
var inst_33804 = (inst_33793 + (1));
var tmp33871 = inst_33792;
var tmp33872 = inst_33791;
var tmp33873 = inst_33790;
var inst_33790__$1 = tmp33873;
var inst_33791__$1 = tmp33872;
var inst_33792__$1 = tmp33871;
var inst_33793__$1 = inst_33804;
var state_33841__$1 = (function (){var statearr_33879 = state_33841;
(statearr_33879[(14)] = inst_33803);

(statearr_33879[(9)] = inst_33790__$1);

(statearr_33879[(10)] = inst_33791__$1);

(statearr_33879[(11)] = inst_33792__$1);

(statearr_33879[(12)] = inst_33793__$1);

return statearr_33879;
})();
var statearr_33881_35358 = state_33841__$1;
(statearr_33881_35358[(2)] = null);

(statearr_33881_35358[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (22))){
var state_33841__$1 = state_33841;
var statearr_33883_35359 = state_33841__$1;
(statearr_33883_35359[(2)] = null);

(statearr_33883_35359[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (6))){
var inst_33778 = (state_33841[(13)]);
var inst_33788 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_33778) : f.call(null, inst_33778));
var inst_33789 = cljs.core.seq(inst_33788);
var inst_33790 = inst_33789;
var inst_33791 = null;
var inst_33792 = (0);
var inst_33793 = (0);
var state_33841__$1 = (function (){var statearr_33887 = state_33841;
(statearr_33887[(9)] = inst_33790);

(statearr_33887[(10)] = inst_33791);

(statearr_33887[(11)] = inst_33792);

(statearr_33887[(12)] = inst_33793);

return statearr_33887;
})();
var statearr_33888_35360 = state_33841__$1;
(statearr_33888_35360[(2)] = null);

(statearr_33888_35360[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (17))){
var inst_33807 = (state_33841[(7)]);
var inst_33811 = cljs.core.chunk_first(inst_33807);
var inst_33812 = cljs.core.chunk_rest(inst_33807);
var inst_33813 = cljs.core.count(inst_33811);
var inst_33790 = inst_33812;
var inst_33791 = inst_33811;
var inst_33792 = inst_33813;
var inst_33793 = (0);
var state_33841__$1 = (function (){var statearr_33889 = state_33841;
(statearr_33889[(9)] = inst_33790);

(statearr_33889[(10)] = inst_33791);

(statearr_33889[(11)] = inst_33792);

(statearr_33889[(12)] = inst_33793);

return statearr_33889;
})();
var statearr_33890_35361 = state_33841__$1;
(statearr_33890_35361[(2)] = null);

(statearr_33890_35361[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (3))){
var inst_33839 = (state_33841[(2)]);
var state_33841__$1 = state_33841;
return cljs.core.async.impl.ioc_helpers.return_chan(state_33841__$1,inst_33839);
} else {
if((state_val_33843 === (12))){
var inst_33827 = (state_33841[(2)]);
var state_33841__$1 = state_33841;
var statearr_33894_35362 = state_33841__$1;
(statearr_33894_35362[(2)] = inst_33827);

(statearr_33894_35362[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (2))){
var state_33841__$1 = state_33841;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_33841__$1,(4),in$);
} else {
if((state_val_33843 === (23))){
var inst_33835 = (state_33841[(2)]);
var state_33841__$1 = state_33841;
var statearr_33895_35363 = state_33841__$1;
(statearr_33895_35363[(2)] = inst_33835);

(statearr_33895_35363[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (19))){
var inst_33822 = (state_33841[(2)]);
var state_33841__$1 = state_33841;
var statearr_33897_35364 = state_33841__$1;
(statearr_33897_35364[(2)] = inst_33822);

(statearr_33897_35364[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (11))){
var inst_33790 = (state_33841[(9)]);
var inst_33807 = (state_33841[(7)]);
var inst_33807__$1 = cljs.core.seq(inst_33790);
var state_33841__$1 = (function (){var statearr_33898 = state_33841;
(statearr_33898[(7)] = inst_33807__$1);

return statearr_33898;
})();
if(inst_33807__$1){
var statearr_33899_35365 = state_33841__$1;
(statearr_33899_35365[(1)] = (14));

} else {
var statearr_33900_35366 = state_33841__$1;
(statearr_33900_35366[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (9))){
var inst_33829 = (state_33841[(2)]);
var inst_33830 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_33841__$1 = (function (){var statearr_33902 = state_33841;
(statearr_33902[(15)] = inst_33829);

return statearr_33902;
})();
if(cljs.core.truth_(inst_33830)){
var statearr_33903_35367 = state_33841__$1;
(statearr_33903_35367[(1)] = (21));

} else {
var statearr_33904_35368 = state_33841__$1;
(statearr_33904_35368[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (5))){
var inst_33782 = cljs.core.async.close_BANG_(out);
var state_33841__$1 = state_33841;
var statearr_33905_35370 = state_33841__$1;
(statearr_33905_35370[(2)] = inst_33782);

(statearr_33905_35370[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (14))){
var inst_33807 = (state_33841[(7)]);
var inst_33809 = cljs.core.chunked_seq_QMARK_(inst_33807);
var state_33841__$1 = state_33841;
if(inst_33809){
var statearr_33906_35371 = state_33841__$1;
(statearr_33906_35371[(1)] = (17));

} else {
var statearr_33907_35372 = state_33841__$1;
(statearr_33907_35372[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (16))){
var inst_33825 = (state_33841[(2)]);
var state_33841__$1 = state_33841;
var statearr_33909_35373 = state_33841__$1;
(statearr_33909_35373[(2)] = inst_33825);

(statearr_33909_35373[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33843 === (10))){
var inst_33791 = (state_33841[(10)]);
var inst_33793 = (state_33841[(12)]);
var inst_33801 = cljs.core._nth(inst_33791,inst_33793);
var state_33841__$1 = state_33841;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_33841__$1,(13),out,inst_33801);
} else {
if((state_val_33843 === (18))){
var inst_33807 = (state_33841[(7)]);
var inst_33816 = cljs.core.first(inst_33807);
var state_33841__$1 = state_33841;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_33841__$1,(20),out,inst_33816);
} else {
if((state_val_33843 === (8))){
var inst_33793 = (state_33841[(12)]);
var inst_33792 = (state_33841[(11)]);
var inst_33795 = (inst_33793 < inst_33792);
var inst_33796 = inst_33795;
var state_33841__$1 = state_33841;
if(cljs.core.truth_(inst_33796)){
var statearr_33913_35377 = state_33841__$1;
(statearr_33913_35377[(1)] = (10));

} else {
var statearr_33914_35379 = state_33841__$1;
(statearr_33914_35379[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__30653__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__30653__auto____0 = (function (){
var statearr_33915 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_33915[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__30653__auto__);

(statearr_33915[(1)] = (1));

return statearr_33915;
});
var cljs$core$async$mapcat_STAR__$_state_machine__30653__auto____1 = (function (state_33841){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_33841);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e33916){var ex__30656__auto__ = e33916;
var statearr_33918_35384 = state_33841;
(statearr_33918_35384[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_33841[(4)]))){
var statearr_33919_35385 = state_33841;
(statearr_33919_35385[(1)] = cljs.core.first((state_33841[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35386 = state_33841;
state_33841 = G__35386;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__30653__auto__ = function(state_33841){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__30653__auto____1.call(this,state_33841);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__30653__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__30653__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_33923 = f__30966__auto__();
(statearr_33923[(6)] = c__30965__auto__);

return statearr_33923;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));

return c__30965__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__33926 = arguments.length;
switch (G__33926) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__33935 = arguments.length;
switch (G__33935) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__33937 = arguments.length;
switch (G__33937) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__30965__auto___35395 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_33962){
var state_val_33963 = (state_33962[(1)]);
if((state_val_33963 === (7))){
var inst_33957 = (state_33962[(2)]);
var state_33962__$1 = state_33962;
var statearr_33964_35396 = state_33962__$1;
(statearr_33964_35396[(2)] = inst_33957);

(statearr_33964_35396[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33963 === (1))){
var inst_33938 = null;
var state_33962__$1 = (function (){var statearr_33966 = state_33962;
(statearr_33966[(7)] = inst_33938);

return statearr_33966;
})();
var statearr_33967_35397 = state_33962__$1;
(statearr_33967_35397[(2)] = null);

(statearr_33967_35397[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33963 === (4))){
var inst_33942 = (state_33962[(8)]);
var inst_33942__$1 = (state_33962[(2)]);
var inst_33943 = (inst_33942__$1 == null);
var inst_33944 = cljs.core.not(inst_33943);
var state_33962__$1 = (function (){var statearr_33969 = state_33962;
(statearr_33969[(8)] = inst_33942__$1);

return statearr_33969;
})();
if(inst_33944){
var statearr_33970_35399 = state_33962__$1;
(statearr_33970_35399[(1)] = (5));

} else {
var statearr_33971_35400 = state_33962__$1;
(statearr_33971_35400[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33963 === (6))){
var state_33962__$1 = state_33962;
var statearr_33972_35401 = state_33962__$1;
(statearr_33972_35401[(2)] = null);

(statearr_33972_35401[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33963 === (3))){
var inst_33959 = (state_33962[(2)]);
var inst_33960 = cljs.core.async.close_BANG_(out);
var state_33962__$1 = (function (){var statearr_33973 = state_33962;
(statearr_33973[(9)] = inst_33959);

return statearr_33973;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_33962__$1,inst_33960);
} else {
if((state_val_33963 === (2))){
var state_33962__$1 = state_33962;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_33962__$1,(4),ch);
} else {
if((state_val_33963 === (11))){
var inst_33942 = (state_33962[(8)]);
var inst_33951 = (state_33962[(2)]);
var inst_33938 = inst_33942;
var state_33962__$1 = (function (){var statearr_33974 = state_33962;
(statearr_33974[(10)] = inst_33951);

(statearr_33974[(7)] = inst_33938);

return statearr_33974;
})();
var statearr_33975_35409 = state_33962__$1;
(statearr_33975_35409[(2)] = null);

(statearr_33975_35409[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33963 === (9))){
var inst_33942 = (state_33962[(8)]);
var state_33962__$1 = state_33962;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_33962__$1,(11),out,inst_33942);
} else {
if((state_val_33963 === (5))){
var inst_33942 = (state_33962[(8)]);
var inst_33938 = (state_33962[(7)]);
var inst_33946 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_33942,inst_33938);
var state_33962__$1 = state_33962;
if(inst_33946){
var statearr_33980_35410 = state_33962__$1;
(statearr_33980_35410[(1)] = (8));

} else {
var statearr_33981_35411 = state_33962__$1;
(statearr_33981_35411[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33963 === (10))){
var inst_33954 = (state_33962[(2)]);
var state_33962__$1 = state_33962;
var statearr_33982_35412 = state_33962__$1;
(statearr_33982_35412[(2)] = inst_33954);

(statearr_33982_35412[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33963 === (8))){
var inst_33938 = (state_33962[(7)]);
var tmp33976 = inst_33938;
var inst_33938__$1 = tmp33976;
var state_33962__$1 = (function (){var statearr_33983 = state_33962;
(statearr_33983[(7)] = inst_33938__$1);

return statearr_33983;
})();
var statearr_33984_35414 = state_33962__$1;
(statearr_33984_35414[(2)] = null);

(statearr_33984_35414[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__30653__auto__ = null;
var cljs$core$async$state_machine__30653__auto____0 = (function (){
var statearr_33985 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_33985[(0)] = cljs$core$async$state_machine__30653__auto__);

(statearr_33985[(1)] = (1));

return statearr_33985;
});
var cljs$core$async$state_machine__30653__auto____1 = (function (state_33962){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_33962);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e33986){var ex__30656__auto__ = e33986;
var statearr_33987_35415 = state_33962;
(statearr_33987_35415[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_33962[(4)]))){
var statearr_33988_35416 = state_33962;
(statearr_33988_35416[(1)] = cljs.core.first((state_33962[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35417 = state_33962;
state_33962 = G__35417;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$state_machine__30653__auto__ = function(state_33962){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30653__auto____1.call(this,state_33962);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30653__auto____0;
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30653__auto____1;
return cljs$core$async$state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_33989 = f__30966__auto__();
(statearr_33989[(6)] = c__30965__auto___35395);

return statearr_33989;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__33991 = arguments.length;
switch (G__33991) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__30965__auto___35425 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_34044){
var state_val_34045 = (state_34044[(1)]);
if((state_val_34045 === (7))){
var inst_34036 = (state_34044[(2)]);
var state_34044__$1 = state_34044;
var statearr_34046_35426 = state_34044__$1;
(statearr_34046_35426[(2)] = inst_34036);

(statearr_34046_35426[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34045 === (1))){
var inst_33992 = (new Array(n));
var inst_33993 = inst_33992;
var inst_33994 = (0);
var state_34044__$1 = (function (){var statearr_34047 = state_34044;
(statearr_34047[(7)] = inst_33993);

(statearr_34047[(8)] = inst_33994);

return statearr_34047;
})();
var statearr_34048_35428 = state_34044__$1;
(statearr_34048_35428[(2)] = null);

(statearr_34048_35428[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34045 === (4))){
var inst_33997 = (state_34044[(9)]);
var inst_33997__$1 = (state_34044[(2)]);
var inst_34001 = (inst_33997__$1 == null);
var inst_34002 = cljs.core.not(inst_34001);
var state_34044__$1 = (function (){var statearr_34051 = state_34044;
(statearr_34051[(9)] = inst_33997__$1);

return statearr_34051;
})();
if(inst_34002){
var statearr_34052_35430 = state_34044__$1;
(statearr_34052_35430[(1)] = (5));

} else {
var statearr_34053_35431 = state_34044__$1;
(statearr_34053_35431[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34045 === (15))){
var inst_34030 = (state_34044[(2)]);
var state_34044__$1 = state_34044;
var statearr_34054_35432 = state_34044__$1;
(statearr_34054_35432[(2)] = inst_34030);

(statearr_34054_35432[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34045 === (13))){
var state_34044__$1 = state_34044;
var statearr_34055_35434 = state_34044__$1;
(statearr_34055_35434[(2)] = null);

(statearr_34055_35434[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34045 === (6))){
var inst_33994 = (state_34044[(8)]);
var inst_34026 = (inst_33994 > (0));
var state_34044__$1 = state_34044;
if(cljs.core.truth_(inst_34026)){
var statearr_34056_35435 = state_34044__$1;
(statearr_34056_35435[(1)] = (12));

} else {
var statearr_34057_35436 = state_34044__$1;
(statearr_34057_35436[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34045 === (3))){
var inst_34038 = (state_34044[(2)]);
var state_34044__$1 = state_34044;
return cljs.core.async.impl.ioc_helpers.return_chan(state_34044__$1,inst_34038);
} else {
if((state_val_34045 === (12))){
var inst_33993 = (state_34044[(7)]);
var inst_34028 = cljs.core.vec(inst_33993);
var state_34044__$1 = state_34044;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_34044__$1,(15),out,inst_34028);
} else {
if((state_val_34045 === (2))){
var state_34044__$1 = state_34044;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_34044__$1,(4),ch);
} else {
if((state_val_34045 === (11))){
var inst_34020 = (state_34044[(2)]);
var inst_34021 = (new Array(n));
var inst_33993 = inst_34021;
var inst_33994 = (0);
var state_34044__$1 = (function (){var statearr_34058 = state_34044;
(statearr_34058[(10)] = inst_34020);

(statearr_34058[(7)] = inst_33993);

(statearr_34058[(8)] = inst_33994);

return statearr_34058;
})();
var statearr_34059_35441 = state_34044__$1;
(statearr_34059_35441[(2)] = null);

(statearr_34059_35441[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34045 === (9))){
var inst_33993 = (state_34044[(7)]);
var inst_34017 = cljs.core.vec(inst_33993);
var state_34044__$1 = state_34044;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_34044__$1,(11),out,inst_34017);
} else {
if((state_val_34045 === (5))){
var inst_33993 = (state_34044[(7)]);
var inst_33994 = (state_34044[(8)]);
var inst_33997 = (state_34044[(9)]);
var inst_34009 = (state_34044[(11)]);
var inst_34008 = (inst_33993[inst_33994] = inst_33997);
var inst_34009__$1 = (inst_33994 + (1));
var inst_34010 = (inst_34009__$1 < n);
var state_34044__$1 = (function (){var statearr_34060 = state_34044;
(statearr_34060[(12)] = inst_34008);

(statearr_34060[(11)] = inst_34009__$1);

return statearr_34060;
})();
if(cljs.core.truth_(inst_34010)){
var statearr_34061_35449 = state_34044__$1;
(statearr_34061_35449[(1)] = (8));

} else {
var statearr_34062_35450 = state_34044__$1;
(statearr_34062_35450[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34045 === (14))){
var inst_34033 = (state_34044[(2)]);
var inst_34034 = cljs.core.async.close_BANG_(out);
var state_34044__$1 = (function (){var statearr_34064 = state_34044;
(statearr_34064[(13)] = inst_34033);

return statearr_34064;
})();
var statearr_34065_35455 = state_34044__$1;
(statearr_34065_35455[(2)] = inst_34034);

(statearr_34065_35455[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34045 === (10))){
var inst_34024 = (state_34044[(2)]);
var state_34044__$1 = state_34044;
var statearr_34066_35456 = state_34044__$1;
(statearr_34066_35456[(2)] = inst_34024);

(statearr_34066_35456[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34045 === (8))){
var inst_33993 = (state_34044[(7)]);
var inst_34009 = (state_34044[(11)]);
var tmp34063 = inst_33993;
var inst_33993__$1 = tmp34063;
var inst_33994 = inst_34009;
var state_34044__$1 = (function (){var statearr_34067 = state_34044;
(statearr_34067[(7)] = inst_33993__$1);

(statearr_34067[(8)] = inst_33994);

return statearr_34067;
})();
var statearr_34068_35458 = state_34044__$1;
(statearr_34068_35458[(2)] = null);

(statearr_34068_35458[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__30653__auto__ = null;
var cljs$core$async$state_machine__30653__auto____0 = (function (){
var statearr_34069 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_34069[(0)] = cljs$core$async$state_machine__30653__auto__);

(statearr_34069[(1)] = (1));

return statearr_34069;
});
var cljs$core$async$state_machine__30653__auto____1 = (function (state_34044){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_34044);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e34072){var ex__30656__auto__ = e34072;
var statearr_34073_35463 = state_34044;
(statearr_34073_35463[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_34044[(4)]))){
var statearr_34074_35464 = state_34044;
(statearr_34074_35464[(1)] = cljs.core.first((state_34044[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35465 = state_34044;
state_34044 = G__35465;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$state_machine__30653__auto__ = function(state_34044){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30653__auto____1.call(this,state_34044);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30653__auto____0;
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30653__auto____1;
return cljs$core$async$state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_34079 = f__30966__auto__();
(statearr_34079[(6)] = c__30965__auto___35425);

return statearr_34079;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__34081 = arguments.length;
switch (G__34081) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__30965__auto___35472 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__30966__auto__ = (function (){var switch__30652__auto__ = (function (state_34140){
var state_val_34141 = (state_34140[(1)]);
if((state_val_34141 === (7))){
var inst_34134 = (state_34140[(2)]);
var state_34140__$1 = state_34140;
var statearr_34148_35474 = state_34140__$1;
(statearr_34148_35474[(2)] = inst_34134);

(statearr_34148_35474[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34141 === (1))){
var inst_34090 = [];
var inst_34091 = inst_34090;
var inst_34092 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_34140__$1 = (function (){var statearr_34149 = state_34140;
(statearr_34149[(7)] = inst_34091);

(statearr_34149[(8)] = inst_34092);

return statearr_34149;
})();
var statearr_34150_35478 = state_34140__$1;
(statearr_34150_35478[(2)] = null);

(statearr_34150_35478[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34141 === (4))){
var inst_34095 = (state_34140[(9)]);
var inst_34095__$1 = (state_34140[(2)]);
var inst_34097 = (inst_34095__$1 == null);
var inst_34098 = cljs.core.not(inst_34097);
var state_34140__$1 = (function (){var statearr_34151 = state_34140;
(statearr_34151[(9)] = inst_34095__$1);

return statearr_34151;
})();
if(inst_34098){
var statearr_34152_35479 = state_34140__$1;
(statearr_34152_35479[(1)] = (5));

} else {
var statearr_34153_35480 = state_34140__$1;
(statearr_34153_35480[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34141 === (15))){
var inst_34091 = (state_34140[(7)]);
var inst_34126 = cljs.core.vec(inst_34091);
var state_34140__$1 = state_34140;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_34140__$1,(18),out,inst_34126);
} else {
if((state_val_34141 === (13))){
var inst_34121 = (state_34140[(2)]);
var state_34140__$1 = state_34140;
var statearr_34157_35481 = state_34140__$1;
(statearr_34157_35481[(2)] = inst_34121);

(statearr_34157_35481[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34141 === (6))){
var inst_34091 = (state_34140[(7)]);
var inst_34123 = inst_34091.length;
var inst_34124 = (inst_34123 > (0));
var state_34140__$1 = state_34140;
if(cljs.core.truth_(inst_34124)){
var statearr_34158_35483 = state_34140__$1;
(statearr_34158_35483[(1)] = (15));

} else {
var statearr_34159_35484 = state_34140__$1;
(statearr_34159_35484[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34141 === (17))){
var inst_34131 = (state_34140[(2)]);
var inst_34132 = cljs.core.async.close_BANG_(out);
var state_34140__$1 = (function (){var statearr_34164 = state_34140;
(statearr_34164[(10)] = inst_34131);

return statearr_34164;
})();
var statearr_34165_35488 = state_34140__$1;
(statearr_34165_35488[(2)] = inst_34132);

(statearr_34165_35488[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34141 === (3))){
var inst_34136 = (state_34140[(2)]);
var state_34140__$1 = state_34140;
return cljs.core.async.impl.ioc_helpers.return_chan(state_34140__$1,inst_34136);
} else {
if((state_val_34141 === (12))){
var inst_34091 = (state_34140[(7)]);
var inst_34113 = cljs.core.vec(inst_34091);
var state_34140__$1 = state_34140;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_34140__$1,(14),out,inst_34113);
} else {
if((state_val_34141 === (2))){
var state_34140__$1 = state_34140;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_34140__$1,(4),ch);
} else {
if((state_val_34141 === (11))){
var inst_34091 = (state_34140[(7)]);
var inst_34095 = (state_34140[(9)]);
var inst_34101 = (state_34140[(11)]);
var inst_34110 = inst_34091.push(inst_34095);
var tmp34169 = inst_34091;
var inst_34091__$1 = tmp34169;
var inst_34092 = inst_34101;
var state_34140__$1 = (function (){var statearr_34172 = state_34140;
(statearr_34172[(12)] = inst_34110);

(statearr_34172[(7)] = inst_34091__$1);

(statearr_34172[(8)] = inst_34092);

return statearr_34172;
})();
var statearr_34173_35494 = state_34140__$1;
(statearr_34173_35494[(2)] = null);

(statearr_34173_35494[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34141 === (9))){
var inst_34092 = (state_34140[(8)]);
var inst_34106 = cljs.core.keyword_identical_QMARK_(inst_34092,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_34140__$1 = state_34140;
var statearr_34177_35495 = state_34140__$1;
(statearr_34177_35495[(2)] = inst_34106);

(statearr_34177_35495[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34141 === (5))){
var inst_34095 = (state_34140[(9)]);
var inst_34101 = (state_34140[(11)]);
var inst_34092 = (state_34140[(8)]);
var inst_34103 = (state_34140[(13)]);
var inst_34101__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_34095) : f.call(null, inst_34095));
var inst_34103__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_34101__$1,inst_34092);
var state_34140__$1 = (function (){var statearr_34181 = state_34140;
(statearr_34181[(11)] = inst_34101__$1);

(statearr_34181[(13)] = inst_34103__$1);

return statearr_34181;
})();
if(inst_34103__$1){
var statearr_34182_35502 = state_34140__$1;
(statearr_34182_35502[(1)] = (8));

} else {
var statearr_34185_35503 = state_34140__$1;
(statearr_34185_35503[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34141 === (14))){
var inst_34095 = (state_34140[(9)]);
var inst_34101 = (state_34140[(11)]);
var inst_34115 = (state_34140[(2)]);
var inst_34117 = [];
var inst_34118 = inst_34117.push(inst_34095);
var inst_34091 = inst_34117;
var inst_34092 = inst_34101;
var state_34140__$1 = (function (){var statearr_34186 = state_34140;
(statearr_34186[(14)] = inst_34115);

(statearr_34186[(15)] = inst_34118);

(statearr_34186[(7)] = inst_34091);

(statearr_34186[(8)] = inst_34092);

return statearr_34186;
})();
var statearr_34187_35504 = state_34140__$1;
(statearr_34187_35504[(2)] = null);

(statearr_34187_35504[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34141 === (16))){
var state_34140__$1 = state_34140;
var statearr_34188_35505 = state_34140__$1;
(statearr_34188_35505[(2)] = null);

(statearr_34188_35505[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34141 === (10))){
var inst_34108 = (state_34140[(2)]);
var state_34140__$1 = state_34140;
if(cljs.core.truth_(inst_34108)){
var statearr_34193_35506 = state_34140__$1;
(statearr_34193_35506[(1)] = (11));

} else {
var statearr_34195_35507 = state_34140__$1;
(statearr_34195_35507[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34141 === (18))){
var inst_34128 = (state_34140[(2)]);
var state_34140__$1 = state_34140;
var statearr_34199_35508 = state_34140__$1;
(statearr_34199_35508[(2)] = inst_34128);

(statearr_34199_35508[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34141 === (8))){
var inst_34103 = (state_34140[(13)]);
var state_34140__$1 = state_34140;
var statearr_34204_35509 = state_34140__$1;
(statearr_34204_35509[(2)] = inst_34103);

(statearr_34204_35509[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__30653__auto__ = null;
var cljs$core$async$state_machine__30653__auto____0 = (function (){
var statearr_34209 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_34209[(0)] = cljs$core$async$state_machine__30653__auto__);

(statearr_34209[(1)] = (1));

return statearr_34209;
});
var cljs$core$async$state_machine__30653__auto____1 = (function (state_34140){
while(true){
var ret_value__30654__auto__ = (function (){try{while(true){
var result__30655__auto__ = switch__30652__auto__(state_34140);
if(cljs.core.keyword_identical_QMARK_(result__30655__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30655__auto__;
}
break;
}
}catch (e34210){var ex__30656__auto__ = e34210;
var statearr_34211_35511 = state_34140;
(statearr_34211_35511[(2)] = ex__30656__auto__);


if(cljs.core.seq((state_34140[(4)]))){
var statearr_34212_35512 = state_34140;
(statearr_34212_35512[(1)] = cljs.core.first((state_34140[(4)])));

} else {
throw ex__30656__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30654__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35513 = state_34140;
state_34140 = G__35513;
continue;
} else {
return ret_value__30654__auto__;
}
break;
}
});
cljs$core$async$state_machine__30653__auto__ = function(state_34140){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30653__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30653__auto____1.call(this,state_34140);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30653__auto____0;
cljs$core$async$state_machine__30653__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30653__auto____1;
return cljs$core$async$state_machine__30653__auto__;
})()
})();
var state__30967__auto__ = (function (){var statearr_34216 = f__30966__auto__();
(statearr_34216[(6)] = c__30965__auto___35472);

return statearr_34216;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__30967__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
