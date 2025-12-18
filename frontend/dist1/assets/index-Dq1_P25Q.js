(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const x of document.querySelectorAll('link[rel="modulepreload"]'))c(x);new MutationObserver(x=>{for(const g of x)if(g.type==="childList")for(const y of g.addedNodes)y.tagName==="LINK"&&y.rel==="modulepreload"&&c(y)}).observe(document,{childList:!0,subtree:!0});function p(x){const g={};return x.integrity&&(g.integrity=x.integrity),x.referrerPolicy&&(g.referrerPolicy=x.referrerPolicy),x.crossOrigin==="use-credentials"?g.credentials="include":x.crossOrigin==="anonymous"?g.credentials="omit":g.credentials="same-origin",g}function c(x){if(x.ep)return;x.ep=!0;const g=p(x);fetch(x.href,g)}})();var Yo={exports:{}},Jl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ef;function ng(){if(ef)return Jl;ef=1;var o=Symbol.for("react.transitional.element"),u=Symbol.for("react.fragment");function p(c,x,g){var y=null;if(g!==void 0&&(y=""+g),x.key!==void 0&&(y=""+x.key),"key"in x){g={};for(var k in x)k!=="key"&&(g[k]=x[k])}else g=x;return x=g.ref,{$$typeof:o,type:c,key:y,ref:x!==void 0?x:null,props:g}}return Jl.Fragment=u,Jl.jsx=p,Jl.jsxs=p,Jl}var tf;function lg(){return tf||(tf=1,Yo.exports=ng()),Yo.exports}var l=lg(),Bo={exports:{}},de={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var af;function ig(){if(af)return de;af=1;var o=Symbol.for("react.transitional.element"),u=Symbol.for("react.portal"),p=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),g=Symbol.for("react.consumer"),y=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),N=Symbol.for("react.lazy"),S=Symbol.for("react.activity"),U=Symbol.iterator;function q(f){return f===null||typeof f!="object"?null:(f=U&&f[U]||f["@@iterator"],typeof f=="function"?f:null)}var V={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},G=Object.assign,C={};function R(f,z,L){this.props=f,this.context=z,this.refs=C,this.updater=L||V}R.prototype.isReactComponent={},R.prototype.setState=function(f,z){if(typeof f!="object"&&typeof f!="function"&&f!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,f,z,"setState")},R.prototype.forceUpdate=function(f){this.updater.enqueueForceUpdate(this,f,"forceUpdate")};function X(){}X.prototype=R.prototype;function J(f,z,L){this.props=f,this.context=z,this.refs=C,this.updater=L||V}var ne=J.prototype=new X;ne.constructor=J,G(ne,R.prototype),ne.isPureReactComponent=!0;var F=Array.isArray;function I(){}var $={H:null,A:null,T:null,S:null},K=Object.prototype.hasOwnProperty;function P(f,z,L){var Q=L.ref;return{$$typeof:o,type:f,key:z,ref:Q!==void 0?Q:null,props:L}}function re(f,z){return P(f.type,z,f.props)}function me(f){return typeof f=="object"&&f!==null&&f.$$typeof===o}function je(f){var z={"=":"=0",":":"=2"};return"$"+f.replace(/[=:]/g,function(L){return z[L]})}var Oe=/\/+/g;function De(f,z){return typeof f=="object"&&f!==null&&f.key!=null?je(""+f.key):z.toString(36)}function Ee(f){switch(f.status){case"fulfilled":return f.value;case"rejected":throw f.reason;default:switch(typeof f.status=="string"?f.then(I,I):(f.status="pending",f.then(function(z){f.status==="pending"&&(f.status="fulfilled",f.value=z)},function(z){f.status==="pending"&&(f.status="rejected",f.reason=z)})),f.status){case"fulfilled":return f.value;case"rejected":throw f.reason}}throw f}function M(f,z,L,Q,le){var ae=typeof f;(ae==="undefined"||ae==="boolean")&&(f=null);var ue=!1;if(f===null)ue=!0;else switch(ae){case"bigint":case"string":case"number":ue=!0;break;case"object":switch(f.$$typeof){case o:case u:ue=!0;break;case N:return ue=f._init,M(ue(f._payload),z,L,Q,le)}}if(ue)return le=le(f),ue=Q===""?"."+De(f,0):Q,F(le)?(L="",ue!=null&&(L=ue.replace(Oe,"$&/")+"/"),M(le,z,L,"",function(Qt){return Qt})):le!=null&&(me(le)&&(le=re(le,L+(le.key==null||f&&f.key===le.key?"":(""+le.key).replace(Oe,"$&/")+"/")+ue)),z.push(le)),1;ue=0;var Qe=Q===""?".":Q+":";if(F(f))for(var Re=0;Re<f.length;Re++)Q=f[Re],ae=Qe+De(Q,Re),ue+=M(Q,z,L,ae,le);else if(Re=q(f),typeof Re=="function")for(f=Re.call(f),Re=0;!(Q=f.next()).done;)Q=Q.value,ae=Qe+De(Q,Re++),ue+=M(Q,z,L,ae,le);else if(ae==="object"){if(typeof f.then=="function")return M(Ee(f),z,L,Q,le);throw z=String(f),Error("Objects are not valid as a React child (found: "+(z==="[object Object]"?"object with keys {"+Object.keys(f).join(", ")+"}":z)+"). If you meant to render a collection of children, use an array instead.")}return ue}function Z(f,z,L){if(f==null)return f;var Q=[],le=0;return M(f,Q,"","",function(ae){return z.call(L,ae,le++)}),Q}function O(f){if(f._status===-1){var z=f._result;z=z(),z.then(function(L){(f._status===0||f._status===-1)&&(f._status=1,f._result=L)},function(L){(f._status===0||f._status===-1)&&(f._status=2,f._result=L)}),f._status===-1&&(f._status=0,f._result=z)}if(f._status===1)return f._result.default;throw f._result}var W=typeof reportError=="function"?reportError:function(f){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof f=="object"&&f!==null&&typeof f.message=="string"?String(f.message):String(f),error:f});if(!window.dispatchEvent(z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",f);return}console.error(f)},_={map:Z,forEach:function(f,z,L){Z(f,function(){z.apply(this,arguments)},L)},count:function(f){var z=0;return Z(f,function(){z++}),z},toArray:function(f){return Z(f,function(z){return z})||[]},only:function(f){if(!me(f))throw Error("React.Children.only expected to receive a single React element child.");return f}};return de.Activity=S,de.Children=_,de.Component=R,de.Fragment=p,de.Profiler=x,de.PureComponent=J,de.StrictMode=c,de.Suspense=v,de.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=$,de.__COMPILER_RUNTIME={__proto__:null,c:function(f){return $.H.useMemoCache(f)}},de.cache=function(f){return function(){return f.apply(null,arguments)}},de.cacheSignal=function(){return null},de.cloneElement=function(f,z,L){if(f==null)throw Error("The argument must be a React element, but you passed "+f+".");var Q=G({},f.props),le=f.key;if(z!=null)for(ae in z.key!==void 0&&(le=""+z.key),z)!K.call(z,ae)||ae==="key"||ae==="__self"||ae==="__source"||ae==="ref"&&z.ref===void 0||(Q[ae]=z[ae]);var ae=arguments.length-2;if(ae===1)Q.children=L;else if(1<ae){for(var ue=Array(ae),Qe=0;Qe<ae;Qe++)ue[Qe]=arguments[Qe+2];Q.children=ue}return P(f.type,le,Q)},de.createContext=function(f){return f={$$typeof:y,_currentValue:f,_currentValue2:f,_threadCount:0,Provider:null,Consumer:null},f.Provider=f,f.Consumer={$$typeof:g,_context:f},f},de.createElement=function(f,z,L){var Q,le={},ae=null;if(z!=null)for(Q in z.key!==void 0&&(ae=""+z.key),z)K.call(z,Q)&&Q!=="key"&&Q!=="__self"&&Q!=="__source"&&(le[Q]=z[Q]);var ue=arguments.length-2;if(ue===1)le.children=L;else if(1<ue){for(var Qe=Array(ue),Re=0;Re<ue;Re++)Qe[Re]=arguments[Re+2];le.children=Qe}if(f&&f.defaultProps)for(Q in ue=f.defaultProps,ue)le[Q]===void 0&&(le[Q]=ue[Q]);return P(f,ae,le)},de.createRef=function(){return{current:null}},de.forwardRef=function(f){return{$$typeof:k,render:f}},de.isValidElement=me,de.lazy=function(f){return{$$typeof:N,_payload:{_status:-1,_result:f},_init:O}},de.memo=function(f,z){return{$$typeof:h,type:f,compare:z===void 0?null:z}},de.startTransition=function(f){var z=$.T,L={};$.T=L;try{var Q=f(),le=$.S;le!==null&&le(L,Q),typeof Q=="object"&&Q!==null&&typeof Q.then=="function"&&Q.then(I,W)}catch(ae){W(ae)}finally{z!==null&&L.types!==null&&(z.types=L.types),$.T=z}},de.unstable_useCacheRefresh=function(){return $.H.useCacheRefresh()},de.use=function(f){return $.H.use(f)},de.useActionState=function(f,z,L){return $.H.useActionState(f,z,L)},de.useCallback=function(f,z){return $.H.useCallback(f,z)},de.useContext=function(f){return $.H.useContext(f)},de.useDebugValue=function(){},de.useDeferredValue=function(f,z){return $.H.useDeferredValue(f,z)},de.useEffect=function(f,z){return $.H.useEffect(f,z)},de.useEffectEvent=function(f){return $.H.useEffectEvent(f)},de.useId=function(){return $.H.useId()},de.useImperativeHandle=function(f,z,L){return $.H.useImperativeHandle(f,z,L)},de.useInsertionEffect=function(f,z){return $.H.useInsertionEffect(f,z)},de.useLayoutEffect=function(f,z){return $.H.useLayoutEffect(f,z)},de.useMemo=function(f,z){return $.H.useMemo(f,z)},de.useOptimistic=function(f,z){return $.H.useOptimistic(f,z)},de.useReducer=function(f,z,L){return $.H.useReducer(f,z,L)},de.useRef=function(f){return $.H.useRef(f)},de.useState=function(f){return $.H.useState(f)},de.useSyncExternalStore=function(f,z,L){return $.H.useSyncExternalStore(f,z,L)},de.useTransition=function(){return $.H.useTransition()},de.version="19.2.0",de}var nf;function Fo(){return nf||(nf=1,Bo.exports=ig()),Bo.exports}var m=Fo(),Lo={exports:{}},Kl={},Ho={exports:{}},qo={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lf;function sg(){return lf||(lf=1,(function(o){function u(M,Z){var O=M.length;M.push(Z);e:for(;0<O;){var W=O-1>>>1,_=M[W];if(0<x(_,Z))M[W]=Z,M[O]=_,O=W;else break e}}function p(M){return M.length===0?null:M[0]}function c(M){if(M.length===0)return null;var Z=M[0],O=M.pop();if(O!==Z){M[0]=O;e:for(var W=0,_=M.length,f=_>>>1;W<f;){var z=2*(W+1)-1,L=M[z],Q=z+1,le=M[Q];if(0>x(L,O))Q<_&&0>x(le,L)?(M[W]=le,M[Q]=O,W=Q):(M[W]=L,M[z]=O,W=z);else if(Q<_&&0>x(le,O))M[W]=le,M[Q]=O,W=Q;else break e}}return Z}function x(M,Z){var O=M.sortIndex-Z.sortIndex;return O!==0?O:M.id-Z.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var g=performance;o.unstable_now=function(){return g.now()}}else{var y=Date,k=y.now();o.unstable_now=function(){return y.now()-k}}var v=[],h=[],N=1,S=null,U=3,q=!1,V=!1,G=!1,C=!1,R=typeof setTimeout=="function"?setTimeout:null,X=typeof clearTimeout=="function"?clearTimeout:null,J=typeof setImmediate<"u"?setImmediate:null;function ne(M){for(var Z=p(h);Z!==null;){if(Z.callback===null)c(h);else if(Z.startTime<=M)c(h),Z.sortIndex=Z.expirationTime,u(v,Z);else break;Z=p(h)}}function F(M){if(G=!1,ne(M),!V)if(p(v)!==null)V=!0,I||(I=!0,je());else{var Z=p(h);Z!==null&&Ee(F,Z.startTime-M)}}var I=!1,$=-1,K=5,P=-1;function re(){return C?!0:!(o.unstable_now()-P<K)}function me(){if(C=!1,I){var M=o.unstable_now();P=M;var Z=!0;try{e:{V=!1,G&&(G=!1,X($),$=-1),q=!0;var O=U;try{t:{for(ne(M),S=p(v);S!==null&&!(S.expirationTime>M&&re());){var W=S.callback;if(typeof W=="function"){S.callback=null,U=S.priorityLevel;var _=W(S.expirationTime<=M);if(M=o.unstable_now(),typeof _=="function"){S.callback=_,ne(M),Z=!0;break t}S===p(v)&&c(v),ne(M)}else c(v);S=p(v)}if(S!==null)Z=!0;else{var f=p(h);f!==null&&Ee(F,f.startTime-M),Z=!1}}break e}finally{S=null,U=O,q=!1}Z=void 0}}finally{Z?je():I=!1}}}var je;if(typeof J=="function")je=function(){J(me)};else if(typeof MessageChannel<"u"){var Oe=new MessageChannel,De=Oe.port2;Oe.port1.onmessage=me,je=function(){De.postMessage(null)}}else je=function(){R(me,0)};function Ee(M,Z){$=R(function(){M(o.unstable_now())},Z)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(M){M.callback=null},o.unstable_forceFrameRate=function(M){0>M||125<M?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):K=0<M?Math.floor(1e3/M):5},o.unstable_getCurrentPriorityLevel=function(){return U},o.unstable_next=function(M){switch(U){case 1:case 2:case 3:var Z=3;break;default:Z=U}var O=U;U=Z;try{return M()}finally{U=O}},o.unstable_requestPaint=function(){C=!0},o.unstable_runWithPriority=function(M,Z){switch(M){case 1:case 2:case 3:case 4:case 5:break;default:M=3}var O=U;U=M;try{return Z()}finally{U=O}},o.unstable_scheduleCallback=function(M,Z,O){var W=o.unstable_now();switch(typeof O=="object"&&O!==null?(O=O.delay,O=typeof O=="number"&&0<O?W+O:W):O=W,M){case 1:var _=-1;break;case 2:_=250;break;case 5:_=1073741823;break;case 4:_=1e4;break;default:_=5e3}return _=O+_,M={id:N++,callback:Z,priorityLevel:M,startTime:O,expirationTime:_,sortIndex:-1},O>W?(M.sortIndex=O,u(h,M),p(v)===null&&M===p(h)&&(G?(X($),$=-1):G=!0,Ee(F,O-W))):(M.sortIndex=_,u(v,M),V||q||(V=!0,I||(I=!0,je()))),M},o.unstable_shouldYield=re,o.unstable_wrapCallback=function(M){var Z=U;return function(){var O=U;U=Z;try{return M.apply(this,arguments)}finally{U=O}}}})(qo)),qo}var sf;function rg(){return sf||(sf=1,Ho.exports=sg()),Ho.exports}var Go={exports:{}},rt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rf;function og(){if(rf)return rt;rf=1;var o=Fo();function u(v){var h="https://react.dev/errors/"+v;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var N=2;N<arguments.length;N++)h+="&args[]="+encodeURIComponent(arguments[N])}return"Minified React error #"+v+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function p(){}var c={d:{f:p,r:function(){throw Error(u(522))},D:p,C:p,L:p,m:p,X:p,S:p,M:p},p:0,findDOMNode:null},x=Symbol.for("react.portal");function g(v,h,N){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:x,key:S==null?null:""+S,children:v,containerInfo:h,implementation:N}}var y=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function k(v,h){if(v==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return rt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,rt.createPortal=function(v,h){var N=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(u(299));return g(v,h,null,N)},rt.flushSync=function(v){var h=y.T,N=c.p;try{if(y.T=null,c.p=2,v)return v()}finally{y.T=h,c.p=N,c.d.f()}},rt.preconnect=function(v,h){typeof v=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,c.d.C(v,h))},rt.prefetchDNS=function(v){typeof v=="string"&&c.d.D(v)},rt.preinit=function(v,h){if(typeof v=="string"&&h&&typeof h.as=="string"){var N=h.as,S=k(N,h.crossOrigin),U=typeof h.integrity=="string"?h.integrity:void 0,q=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;N==="style"?c.d.S(v,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:S,integrity:U,fetchPriority:q}):N==="script"&&c.d.X(v,{crossOrigin:S,integrity:U,fetchPriority:q,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},rt.preinitModule=function(v,h){if(typeof v=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var N=k(h.as,h.crossOrigin);c.d.M(v,{crossOrigin:N,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&c.d.M(v)},rt.preload=function(v,h){if(typeof v=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var N=h.as,S=k(N,h.crossOrigin);c.d.L(v,N,{crossOrigin:S,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},rt.preloadModule=function(v,h){if(typeof v=="string")if(h){var N=k(h.as,h.crossOrigin);c.d.m(v,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:N,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else c.d.m(v)},rt.requestFormReset=function(v){c.d.r(v)},rt.unstable_batchedUpdates=function(v,h){return v(h)},rt.useFormState=function(v,h,N){return y.H.useFormState(v,h,N)},rt.useFormStatus=function(){return y.H.useHostTransitionStatus()},rt.version="19.2.0",rt}var of;function cg(){if(of)return Go.exports;of=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(u){console.error(u)}}return o(),Go.exports=og(),Go.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cf;function dg(){if(cf)return Kl;cf=1;var o=rg(),u=Fo(),p=cg();function c(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function x(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function g(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function y(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function k(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function v(e){if(g(e)!==e)throw Error(c(188))}function h(e){var t=e.alternate;if(!t){if(t=g(e),t===null)throw Error(c(188));return t!==e?null:e}for(var a=e,n=t;;){var i=a.return;if(i===null)break;var s=i.alternate;if(s===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===a)return v(i),e;if(s===n)return v(i),t;s=s.sibling}throw Error(c(188))}if(a.return!==n.return)a=i,n=s;else{for(var r=!1,d=i.child;d;){if(d===a){r=!0,a=i,n=s;break}if(d===n){r=!0,n=i,a=s;break}d=d.sibling}if(!r){for(d=s.child;d;){if(d===a){r=!0,a=s,n=i;break}if(d===n){r=!0,n=s,a=i;break}d=d.sibling}if(!r)throw Error(c(189))}}if(a.alternate!==n)throw Error(c(190))}if(a.tag!==3)throw Error(c(188));return a.stateNode.current===a?e:t}function N(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=N(e),t!==null)return t;e=e.sibling}return null}var S=Object.assign,U=Symbol.for("react.element"),q=Symbol.for("react.transitional.element"),V=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),C=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),X=Symbol.for("react.consumer"),J=Symbol.for("react.context"),ne=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),I=Symbol.for("react.suspense_list"),$=Symbol.for("react.memo"),K=Symbol.for("react.lazy"),P=Symbol.for("react.activity"),re=Symbol.for("react.memo_cache_sentinel"),me=Symbol.iterator;function je(e){return e===null||typeof e!="object"?null:(e=me&&e[me]||e["@@iterator"],typeof e=="function"?e:null)}var Oe=Symbol.for("react.client.reference");function De(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Oe?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case G:return"Fragment";case R:return"Profiler";case C:return"StrictMode";case F:return"Suspense";case I:return"SuspenseList";case P:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case V:return"Portal";case J:return e.displayName||"Context";case X:return(e._context.displayName||"Context")+".Consumer";case ne:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case $:return t=e.displayName||null,t!==null?t:De(e.type)||"Memo";case K:t=e._payload,e=e._init;try{return De(e(t))}catch{}}return null}var Ee=Array.isArray,M=u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z=p.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,O={pending:!1,data:null,method:null,action:null},W=[],_=-1;function f(e){return{current:e}}function z(e){0>_||(e.current=W[_],W[_]=null,_--)}function L(e,t){_++,W[_]=e.current,e.current=t}var Q=f(null),le=f(null),ae=f(null),ue=f(null);function Qe(e,t){switch(L(ae,t),L(le,e),L(Q,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?wp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=wp(t),e=Np(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}z(Q),L(Q,e)}function Re(){z(Q),z(le),z(ae)}function Qt(e){e.memoizedState!==null&&L(ue,e);var t=Q.current,a=Np(t,e.type);t!==a&&(L(le,e),L(Q,a))}function rn(e){le.current===e&&(z(Q),z(le)),ue.current===e&&(z(ue),Xl._currentValue=O)}var Fn,ti;function Zt(e){if(Fn===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Fn=t&&t[1]||"",ti=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Fn+e+ti}var Wn=!1;function Pn(e,t){if(!e||Wn)return"";Wn=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var H=function(){throw Error()};if(Object.defineProperty(H.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(H,[])}catch(D){var T=D}Reflect.construct(e,[],H)}else{try{H.call()}catch(D){T=D}e.call(H.prototype)}}else{try{throw Error()}catch(D){T=D}(H=e())&&typeof H.catch=="function"&&H.catch(function(){})}}catch(D){if(D&&T&&typeof D.stack=="string")return[D.stack,T.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=n.DetermineComponentFrameRoot(),r=s[0],d=s[1];if(r&&d){var b=r.split(`
`),A=d.split(`
`);for(i=n=0;n<b.length&&!b[n].includes("DetermineComponentFrameRoot");)n++;for(;i<A.length&&!A[i].includes("DetermineComponentFrameRoot");)i++;if(n===b.length||i===A.length)for(n=b.length-1,i=A.length-1;1<=n&&0<=i&&b[n]!==A[i];)i--;for(;1<=n&&0<=i;n--,i--)if(b[n]!==A[i]){if(n!==1||i!==1)do if(n--,i--,0>i||b[n]!==A[i]){var Y=`
`+b[n].replace(" at new "," at ");return e.displayName&&Y.includes("<anonymous>")&&(Y=Y.replace("<anonymous>",e.displayName)),Y}while(1<=n&&0<=i);break}}}finally{Wn=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Zt(a):""}function In(e,t){switch(e.tag){case 26:case 27:case 5:return Zt(e.type);case 16:return Zt("Lazy");case 13:return e.child!==t&&t!==null?Zt("Suspense Fallback"):Zt("Suspense");case 19:return Zt("SuspenseList");case 0:case 15:return Pn(e.type,!1);case 11:return Pn(e.type.render,!1);case 1:return Pn(e.type,!0);case 31:return Zt("Activity");default:return""}}function oe(e){try{var t="",a=null;do t+=In(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var ie=Object.prototype.hasOwnProperty,ve=o.unstable_scheduleCallback,Ye=o.unstable_cancelCallback,st=o.unstable_shouldYield,Vt=o.unstable_requestPaint,Ze=o.unstable_now,ac=o.unstable_getCurrentPriorityLevel,on=o.unstable_ImmediatePriority,cn=o.unstable_UserBlockingPriority,dn=o.unstable_NormalPriority,nc=o.unstable_LowPriority,el=o.unstable_IdlePriority,Lf=o.log,Hf=o.unstable_setDisableYieldValue,tl=null,xt=null;function ma(e){if(typeof Lf=="function"&&Hf(e),xt&&typeof xt.setStrictMode=="function")try{xt.setStrictMode(tl,e)}catch{}}var ht=Math.clz32?Math.clz32:Xf,qf=Math.log,Gf=Math.LN2;function Xf(e){return e>>>=0,e===0?32:31-(qf(e)/Gf|0)|0}var ai=256,ni=262144,li=4194304;function Ha(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ii(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var i=0,s=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var d=n&134217727;return d!==0?(n=d&~s,n!==0?i=Ha(n):(r&=d,r!==0?i=Ha(r):a||(a=d&~e,a!==0&&(i=Ha(a))))):(d=n&~s,d!==0?i=Ha(d):r!==0?i=Ha(r):a||(a=n&~e,a!==0&&(i=Ha(a)))),i===0?0:t!==0&&t!==i&&(t&s)===0&&(s=i&-i,a=t&-t,s>=a||s===32&&(a&4194048)!==0)?t:i}function al(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Qf(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function lc(){var e=li;return li<<=1,(li&62914560)===0&&(li=4194304),e}function Ns(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function nl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Zf(e,t,a,n,i,s){var r=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var d=e.entanglements,b=e.expirationTimes,A=e.hiddenUpdates;for(a=r&~a;0<a;){var Y=31-ht(a),H=1<<Y;d[Y]=0,b[Y]=-1;var T=A[Y];if(T!==null)for(A[Y]=null,Y=0;Y<T.length;Y++){var D=T[Y];D!==null&&(D.lane&=-536870913)}a&=~H}n!==0&&ic(e,n,0),s!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=s&~(r&~t))}function ic(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-ht(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function sc(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-ht(a),i=1<<n;i&t|e[n]&t&&(e[n]|=t),a&=~i}}function rc(e,t){var a=t&-t;return a=(a&42)!==0?1:Ss(a),(a&(e.suspendedLanes|t))!==0?0:a}function Ss(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function zs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function oc(){var e=Z.p;return e!==0?e:(e=window.event,e===void 0?32:Jp(e.type))}function cc(e,t){var a=Z.p;try{return Z.p=e,t()}finally{Z.p=a}}var ga=Math.random().toString(36).slice(2),tt="__reactFiber$"+ga,ct="__reactProps$"+ga,un="__reactContainer$"+ga,Es="__reactEvents$"+ga,Vf="__reactListeners$"+ga,Jf="__reactHandles$"+ga,dc="__reactResources$"+ga,ll="__reactMarker$"+ga;function As(e){delete e[tt],delete e[ct],delete e[Es],delete e[Vf],delete e[Jf]}function pn(e){var t=e[tt];if(t)return t;for(var a=e.parentNode;a;){if(t=a[un]||a[tt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Rp(e);e!==null;){if(a=e[tt])return a;e=Rp(e)}return t}e=a,a=e.parentNode}return null}function fn(e){if(e=e[tt]||e[un]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function il(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(c(33))}function mn(e){var t=e[dc];return t||(t=e[dc]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Pe(e){e[ll]=!0}var uc=new Set,pc={};function qa(e,t){gn(e,t),gn(e+"Capture",t)}function gn(e,t){for(pc[e]=t,e=0;e<t.length;e++)uc.add(t[e])}var Kf=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),fc={},mc={};function $f(e){return ie.call(mc,e)?!0:ie.call(fc,e)?!1:Kf.test(e)?mc[e]=!0:(fc[e]=!0,!1)}function si(e,t,a){if($f(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function ri(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function Jt(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}function St(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function gc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ff(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(r){a=""+r,s.call(this,r)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ts(e){if(!e._valueTracker){var t=gc(e)?"checked":"value";e._valueTracker=Ff(e,t,""+e[t])}}function xc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=gc(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function oi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Wf=/[\n"\\]/g;function zt(e){return e.replace(Wf,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Cs(e,t,a,n,i,s,r,d){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+St(t)):e.value!==""+St(t)&&(e.value=""+St(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?Rs(e,r,St(t)):a!=null?Rs(e,r,St(a)):n!=null&&e.removeAttribute("value"),i==null&&s!=null&&(e.defaultChecked=!!s),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"?e.name=""+St(d):e.removeAttribute("name")}function hc(e,t,a,n,i,s,r,d){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.type=s),t!=null||a!=null){if(!(s!=="submit"&&s!=="reset"||t!=null)){Ts(e);return}a=a!=null?""+St(a):"",t=t!=null?""+St(t):a,d||t===e.value||(e.value=t),e.defaultValue=t}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=d?e.checked:!!n,e.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Ts(e)}function Rs(e,t,a){t==="number"&&oi(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function xn(e,t,a,n){if(e=e.options,t){t={};for(var i=0;i<a.length;i++)t["$"+a[i]]=!0;for(a=0;a<e.length;a++)i=t.hasOwnProperty("$"+e[a].value),e[a].selected!==i&&(e[a].selected=i),i&&n&&(e[a].defaultSelected=!0)}else{for(a=""+St(a),t=null,i=0;i<e.length;i++){if(e[i].value===a){e[i].selected=!0,n&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function bc(e,t,a){if(t!=null&&(t=""+St(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+St(a):""}function vc(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(c(92));if(Ee(n)){if(1<n.length)throw Error(c(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=St(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),Ts(e)}function hn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Pf=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function yc(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||Pf.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function jc(e,t,a){if(t!=null&&typeof t!="object")throw Error(c(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var i in t)n=t[i],t.hasOwnProperty(i)&&a[i]!==n&&yc(e,i,n)}else for(var s in t)t.hasOwnProperty(s)&&yc(e,s,t[s])}function Ms(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var If=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),e0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ci(e){return e0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Kt(){}var Os=null;function Ds(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var bn=null,vn=null;function kc(e){var t=fn(e);if(t&&(e=t.stateNode)){var a=e[ct]||null;e:switch(e=t.stateNode,t.type){case"input":if(Cs(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+zt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var i=n[ct]||null;if(!i)throw Error(c(90));Cs(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&xc(n)}break e;case"textarea":bc(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&xn(e,!!a.multiple,t,!1)}}}var _s=!1;function wc(e,t,a){if(_s)return e(t,a);_s=!0;try{var n=e(t);return n}finally{if(_s=!1,(bn!==null||vn!==null)&&(Fi(),bn&&(t=bn,e=vn,vn=bn=null,kc(t),e)))for(t=0;t<e.length;t++)kc(e[t])}}function sl(e,t){var a=e.stateNode;if(a===null)return null;var n=a[ct]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(c(231,t,typeof a));return a}var $t=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Us=!1;if($t)try{var rl={};Object.defineProperty(rl,"passive",{get:function(){Us=!0}}),window.addEventListener("test",rl,rl),window.removeEventListener("test",rl,rl)}catch{Us=!1}var xa=null,Ys=null,di=null;function Nc(){if(di)return di;var e,t=Ys,a=t.length,n,i="value"in xa?xa.value:xa.textContent,s=i.length;for(e=0;e<a&&t[e]===i[e];e++);var r=a-e;for(n=1;n<=r&&t[a-n]===i[s-n];n++);return di=i.slice(e,1<n?1-n:void 0)}function ui(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function pi(){return!0}function Sc(){return!1}function dt(e){function t(a,n,i,s,r){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var d in e)e.hasOwnProperty(d)&&(a=e[d],this[d]=a?a(s):s[d]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?pi:Sc,this.isPropagationStopped=Sc,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=pi)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=pi)},persist:function(){},isPersistent:pi}),t}var Ga={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fi=dt(Ga),ol=S({},Ga,{view:0,detail:0}),t0=dt(ol),Bs,Ls,cl,mi=S({},ol,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==cl&&(cl&&e.type==="mousemove"?(Bs=e.screenX-cl.screenX,Ls=e.screenY-cl.screenY):Ls=Bs=0,cl=e),Bs)},movementY:function(e){return"movementY"in e?e.movementY:Ls}}),zc=dt(mi),a0=S({},mi,{dataTransfer:0}),n0=dt(a0),l0=S({},ol,{relatedTarget:0}),Hs=dt(l0),i0=S({},Ga,{animationName:0,elapsedTime:0,pseudoElement:0}),s0=dt(i0),r0=S({},Ga,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),o0=dt(r0),c0=S({},Ga,{data:0}),Ec=dt(c0),d0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},u0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},p0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function f0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=p0[e])?!!t[e]:!1}function qs(){return f0}var m0=S({},ol,{key:function(e){if(e.key){var t=d0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ui(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?u0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qs,charCode:function(e){return e.type==="keypress"?ui(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ui(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),g0=dt(m0),x0=S({},mi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ac=dt(x0),h0=S({},ol,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qs}),b0=dt(h0),v0=S({},Ga,{propertyName:0,elapsedTime:0,pseudoElement:0}),y0=dt(v0),j0=S({},mi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),k0=dt(j0),w0=S({},Ga,{newState:0,oldState:0}),N0=dt(w0),S0=[9,13,27,32],Gs=$t&&"CompositionEvent"in window,dl=null;$t&&"documentMode"in document&&(dl=document.documentMode);var z0=$t&&"TextEvent"in window&&!dl,Tc=$t&&(!Gs||dl&&8<dl&&11>=dl),Cc=" ",Rc=!1;function Mc(e,t){switch(e){case"keyup":return S0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Oc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var yn=!1;function E0(e,t){switch(e){case"compositionend":return Oc(t);case"keypress":return t.which!==32?null:(Rc=!0,Cc);case"textInput":return e=t.data,e===Cc&&Rc?null:e;default:return null}}function A0(e,t){if(yn)return e==="compositionend"||!Gs&&Mc(e,t)?(e=Nc(),di=Ys=xa=null,yn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Tc&&t.locale!=="ko"?null:t.data;default:return null}}var T0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!T0[e.type]:t==="textarea"}function _c(e,t,a,n){bn?vn?vn.push(n):vn=[n]:bn=n,t=ns(t,"onChange"),0<t.length&&(a=new fi("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var ul=null,pl=null;function C0(e){hp(e,0)}function gi(e){var t=il(e);if(xc(t))return e}function Uc(e,t){if(e==="change")return t}var Yc=!1;if($t){var Xs;if($t){var Qs="oninput"in document;if(!Qs){var Bc=document.createElement("div");Bc.setAttribute("oninput","return;"),Qs=typeof Bc.oninput=="function"}Xs=Qs}else Xs=!1;Yc=Xs&&(!document.documentMode||9<document.documentMode)}function Lc(){ul&&(ul.detachEvent("onpropertychange",Hc),pl=ul=null)}function Hc(e){if(e.propertyName==="value"&&gi(pl)){var t=[];_c(t,pl,e,Ds(e)),wc(C0,t)}}function R0(e,t,a){e==="focusin"?(Lc(),ul=t,pl=a,ul.attachEvent("onpropertychange",Hc)):e==="focusout"&&Lc()}function M0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return gi(pl)}function O0(e,t){if(e==="click")return gi(t)}function D0(e,t){if(e==="input"||e==="change")return gi(t)}function _0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var bt=typeof Object.is=="function"?Object.is:_0;function fl(e,t){if(bt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!ie.call(t,i)||!bt(e[i],t[i]))return!1}return!0}function qc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Gc(e,t){var a=qc(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=qc(a)}}function Xc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Xc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Qc(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=oi(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=oi(e.document)}return t}function Zs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var U0=$t&&"documentMode"in document&&11>=document.documentMode,jn=null,Vs=null,ml=null,Js=!1;function Zc(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Js||jn==null||jn!==oi(n)||(n=jn,"selectionStart"in n&&Zs(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),ml&&fl(ml,n)||(ml=n,n=ns(Vs,"onSelect"),0<n.length&&(t=new fi("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=jn)))}function Xa(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var kn={animationend:Xa("Animation","AnimationEnd"),animationiteration:Xa("Animation","AnimationIteration"),animationstart:Xa("Animation","AnimationStart"),transitionrun:Xa("Transition","TransitionRun"),transitionstart:Xa("Transition","TransitionStart"),transitioncancel:Xa("Transition","TransitionCancel"),transitionend:Xa("Transition","TransitionEnd")},Ks={},Vc={};$t&&(Vc=document.createElement("div").style,"AnimationEvent"in window||(delete kn.animationend.animation,delete kn.animationiteration.animation,delete kn.animationstart.animation),"TransitionEvent"in window||delete kn.transitionend.transition);function Qa(e){if(Ks[e])return Ks[e];if(!kn[e])return e;var t=kn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Vc)return Ks[e]=t[a];return e}var Jc=Qa("animationend"),Kc=Qa("animationiteration"),$c=Qa("animationstart"),Y0=Qa("transitionrun"),B0=Qa("transitionstart"),L0=Qa("transitioncancel"),Fc=Qa("transitionend"),Wc=new Map,$s="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");$s.push("scrollEnd");function Ut(e,t){Wc.set(e,t),qa(t,[e])}var xi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Et=[],wn=0,Fs=0;function hi(){for(var e=wn,t=Fs=wn=0;t<e;){var a=Et[t];Et[t++]=null;var n=Et[t];Et[t++]=null;var i=Et[t];Et[t++]=null;var s=Et[t];if(Et[t++]=null,n!==null&&i!==null){var r=n.pending;r===null?i.next=i:(i.next=r.next,r.next=i),n.pending=i}s!==0&&Pc(a,i,s)}}function bi(e,t,a,n){Et[wn++]=e,Et[wn++]=t,Et[wn++]=a,Et[wn++]=n,Fs|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Ws(e,t,a,n){return bi(e,t,a,n),vi(e)}function Za(e,t){return bi(e,null,null,t),vi(e)}function Pc(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var i=!1,s=e.return;s!==null;)s.childLanes|=a,n=s.alternate,n!==null&&(n.childLanes|=a),s.tag===22&&(e=s.stateNode,e===null||e._visibility&1||(i=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,i&&t!==null&&(i=31-ht(a),e=s.hiddenUpdates,n=e[i],n===null?e[i]=[t]:n.push(t),t.lane=a|536870912),s):null}function vi(e){if(50<Ul)throw Ul=0,so=null,Error(c(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Nn={};function H0(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vt(e,t,a,n){return new H0(e,t,a,n)}function Ps(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ft(e,t){var a=e.alternate;return a===null?(a=vt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Ic(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function yi(e,t,a,n,i,s){var r=0;if(n=e,typeof e=="function")Ps(e)&&(r=1);else if(typeof e=="string")r=Zm(e,a,Q.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case P:return e=vt(31,a,t,i),e.elementType=P,e.lanes=s,e;case G:return Va(a.children,i,s,t);case C:r=8,i|=24;break;case R:return e=vt(12,a,t,i|2),e.elementType=R,e.lanes=s,e;case F:return e=vt(13,a,t,i),e.elementType=F,e.lanes=s,e;case I:return e=vt(19,a,t,i),e.elementType=I,e.lanes=s,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case J:r=10;break e;case X:r=9;break e;case ne:r=11;break e;case $:r=14;break e;case K:r=16,n=null;break e}r=29,a=Error(c(130,e===null?"null":typeof e,"")),n=null}return t=vt(r,a,t,i),t.elementType=e,t.type=n,t.lanes=s,t}function Va(e,t,a,n){return e=vt(7,e,n,t),e.lanes=a,e}function Is(e,t,a){return e=vt(6,e,null,t),e.lanes=a,e}function ed(e){var t=vt(18,null,null,0);return t.stateNode=e,t}function er(e,t,a){return t=vt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var td=new WeakMap;function At(e,t){if(typeof e=="object"&&e!==null){var a=td.get(e);return a!==void 0?a:(t={value:e,source:t,stack:oe(t)},td.set(e,t),t)}return{value:e,source:t,stack:oe(t)}}var Sn=[],zn=0,ji=null,gl=0,Tt=[],Ct=0,ha=null,Lt=1,Ht="";function Wt(e,t){Sn[zn++]=gl,Sn[zn++]=ji,ji=e,gl=t}function ad(e,t,a){Tt[Ct++]=Lt,Tt[Ct++]=Ht,Tt[Ct++]=ha,ha=e;var n=Lt;e=Ht;var i=32-ht(n)-1;n&=~(1<<i),a+=1;var s=32-ht(t)+i;if(30<s){var r=i-i%5;s=(n&(1<<r)-1).toString(32),n>>=r,i-=r,Lt=1<<32-ht(t)+i|a<<i|n,Ht=s+e}else Lt=1<<s|a<<i|n,Ht=e}function tr(e){e.return!==null&&(Wt(e,1),ad(e,1,0))}function ar(e){for(;e===ji;)ji=Sn[--zn],Sn[zn]=null,gl=Sn[--zn],Sn[zn]=null;for(;e===ha;)ha=Tt[--Ct],Tt[Ct]=null,Ht=Tt[--Ct],Tt[Ct]=null,Lt=Tt[--Ct],Tt[Ct]=null}function nd(e,t){Tt[Ct++]=Lt,Tt[Ct++]=Ht,Tt[Ct++]=ha,Lt=t.id,Ht=t.overflow,ha=e}var at=null,_e=null,ye=!1,ba=null,Rt=!1,nr=Error(c(519));function va(e){var t=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw xl(At(t,e)),nr}function ld(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[tt]=e,t[ct]=n,a){case"dialog":xe("cancel",t),xe("close",t);break;case"iframe":case"object":case"embed":xe("load",t);break;case"video":case"audio":for(a=0;a<Bl.length;a++)xe(Bl[a],t);break;case"source":xe("error",t);break;case"img":case"image":case"link":xe("error",t),xe("load",t);break;case"details":xe("toggle",t);break;case"input":xe("invalid",t),hc(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":xe("invalid",t);break;case"textarea":xe("invalid",t),vc(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||jp(t.textContent,a)?(n.popover!=null&&(xe("beforetoggle",t),xe("toggle",t)),n.onScroll!=null&&xe("scroll",t),n.onScrollEnd!=null&&xe("scrollend",t),n.onClick!=null&&(t.onclick=Kt),t=!0):t=!1,t||va(e,!0)}function id(e){for(at=e.return;at;)switch(at.tag){case 5:case 31:case 13:Rt=!1;return;case 27:case 3:Rt=!0;return;default:at=at.return}}function En(e){if(e!==at)return!1;if(!ye)return id(e),ye=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||ko(e.type,e.memoizedProps)),a=!a),a&&_e&&va(e),id(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));_e=Cp(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));_e=Cp(e)}else t===27?(t=_e,Oa(e.type)?(e=Eo,Eo=null,_e=e):_e=t):_e=at?Ot(e.stateNode.nextSibling):null;return!0}function Ja(){_e=at=null,ye=!1}function lr(){var e=ba;return e!==null&&(mt===null?mt=e:mt.push.apply(mt,e),ba=null),e}function xl(e){ba===null?ba=[e]:ba.push(e)}var ir=f(null),Ka=null,Pt=null;function ya(e,t,a){L(ir,t._currentValue),t._currentValue=a}function It(e){e._currentValue=ir.current,z(ir)}function sr(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function rr(e,t,a,n){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var s=i.dependencies;if(s!==null){var r=i.child;s=s.firstContext;e:for(;s!==null;){var d=s;s=i;for(var b=0;b<t.length;b++)if(d.context===t[b]){s.lanes|=a,d=s.alternate,d!==null&&(d.lanes|=a),sr(s.return,a,e),n||(r=null);break e}s=d.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(c(341));r.lanes|=a,s=r.alternate,s!==null&&(s.lanes|=a),sr(r,a,e),r=null}else r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===e){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function An(e,t,a,n){e=null;for(var i=t,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(c(387));if(r=r.memoizedProps,r!==null){var d=i.type;bt(i.pendingProps.value,r.value)||(e!==null?e.push(d):e=[d])}}else if(i===ue.current){if(r=i.alternate,r===null)throw Error(c(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(Xl):e=[Xl])}i=i.return}e!==null&&rr(t,e,a,n),t.flags|=262144}function ki(e){for(e=e.firstContext;e!==null;){if(!bt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function $a(e){Ka=e,Pt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function nt(e){return sd(Ka,e)}function wi(e,t){return Ka===null&&$a(e),sd(e,t)}function sd(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Pt===null){if(e===null)throw Error(c(308));Pt=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Pt=Pt.next=t;return a}var q0=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},G0=o.unstable_scheduleCallback,X0=o.unstable_NormalPriority,Ve={$$typeof:J,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function or(){return{controller:new q0,data:new Map,refCount:0}}function hl(e){e.refCount--,e.refCount===0&&G0(X0,function(){e.controller.abort()})}var bl=null,cr=0,Tn=0,Cn=null;function Q0(e,t){if(bl===null){var a=bl=[];cr=0,Tn=fo(),Cn={status:"pending",value:void 0,then:function(n){a.push(n)}}}return cr++,t.then(rd,rd),t}function rd(){if(--cr===0&&bl!==null){Cn!==null&&(Cn.status="fulfilled");var e=bl;bl=null,Tn=0,Cn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Z0(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var i=0;i<a.length;i++)(0,a[i])(t)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var od=M.S;M.S=function(e,t){Zu=Ze(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Q0(e,t),od!==null&&od(e,t)};var Fa=f(null);function dr(){var e=Fa.current;return e!==null?e:Me.pooledCache}function Ni(e,t){t===null?L(Fa,Fa.current):L(Fa,t.pool)}function cd(){var e=dr();return e===null?null:{parent:Ve._currentValue,pool:e}}var Rn=Error(c(460)),ur=Error(c(474)),Si=Error(c(542)),zi={then:function(){}};function dd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ud(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Kt,Kt),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,fd(e),e;default:if(typeof t.status=="string")t.then(Kt,Kt);else{if(e=Me,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=n}},function(n){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,fd(e),e}throw Pa=t,Rn}}function Wa(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Pa=a,Rn):a}}var Pa=null;function pd(){if(Pa===null)throw Error(c(459));var e=Pa;return Pa=null,e}function fd(e){if(e===Rn||e===Si)throw Error(c(483))}var Mn=null,vl=0;function Ei(e){var t=vl;return vl+=1,Mn===null&&(Mn=[]),ud(Mn,e,t)}function yl(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ai(e,t){throw t.$$typeof===U?Error(c(525)):(e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function md(e){function t(w,j){if(e){var E=w.deletions;E===null?(w.deletions=[j],w.flags|=16):E.push(j)}}function a(w,j){if(!e)return null;for(;j!==null;)t(w,j),j=j.sibling;return null}function n(w){for(var j=new Map;w!==null;)w.key!==null?j.set(w.key,w):j.set(w.index,w),w=w.sibling;return j}function i(w,j){return w=Ft(w,j),w.index=0,w.sibling=null,w}function s(w,j,E){return w.index=E,e?(E=w.alternate,E!==null?(E=E.index,E<j?(w.flags|=67108866,j):E):(w.flags|=67108866,j)):(w.flags|=1048576,j)}function r(w){return e&&w.alternate===null&&(w.flags|=67108866),w}function d(w,j,E,B){return j===null||j.tag!==6?(j=Is(E,w.mode,B),j.return=w,j):(j=i(j,E),j.return=w,j)}function b(w,j,E,B){var se=E.type;return se===G?Y(w,j,E.props.children,B,E.key):j!==null&&(j.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===K&&Wa(se)===j.type)?(j=i(j,E.props),yl(j,E),j.return=w,j):(j=yi(E.type,E.key,E.props,null,w.mode,B),yl(j,E),j.return=w,j)}function A(w,j,E,B){return j===null||j.tag!==4||j.stateNode.containerInfo!==E.containerInfo||j.stateNode.implementation!==E.implementation?(j=er(E,w.mode,B),j.return=w,j):(j=i(j,E.children||[]),j.return=w,j)}function Y(w,j,E,B,se){return j===null||j.tag!==7?(j=Va(E,w.mode,B,se),j.return=w,j):(j=i(j,E),j.return=w,j)}function H(w,j,E){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=Is(""+j,w.mode,E),j.return=w,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case q:return E=yi(j.type,j.key,j.props,null,w.mode,E),yl(E,j),E.return=w,E;case V:return j=er(j,w.mode,E),j.return=w,j;case K:return j=Wa(j),H(w,j,E)}if(Ee(j)||je(j))return j=Va(j,w.mode,E,null),j.return=w,j;if(typeof j.then=="function")return H(w,Ei(j),E);if(j.$$typeof===J)return H(w,wi(w,j),E);Ai(w,j)}return null}function T(w,j,E,B){var se=j!==null?j.key:null;if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return se!==null?null:d(w,j,""+E,B);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case q:return E.key===se?b(w,j,E,B):null;case V:return E.key===se?A(w,j,E,B):null;case K:return E=Wa(E),T(w,j,E,B)}if(Ee(E)||je(E))return se!==null?null:Y(w,j,E,B,null);if(typeof E.then=="function")return T(w,j,Ei(E),B);if(E.$$typeof===J)return T(w,j,wi(w,E),B);Ai(w,E)}return null}function D(w,j,E,B,se){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return w=w.get(E)||null,d(j,w,""+B,se);if(typeof B=="object"&&B!==null){switch(B.$$typeof){case q:return w=w.get(B.key===null?E:B.key)||null,b(j,w,B,se);case V:return w=w.get(B.key===null?E:B.key)||null,A(j,w,B,se);case K:return B=Wa(B),D(w,j,E,B,se)}if(Ee(B)||je(B))return w=w.get(E)||null,Y(j,w,B,se,null);if(typeof B.then=="function")return D(w,j,E,Ei(B),se);if(B.$$typeof===J)return D(w,j,E,wi(j,B),se);Ai(j,B)}return null}function ee(w,j,E,B){for(var se=null,ke=null,te=j,fe=j=0,be=null;te!==null&&fe<E.length;fe++){te.index>fe?(be=te,te=null):be=te.sibling;var we=T(w,te,E[fe],B);if(we===null){te===null&&(te=be);break}e&&te&&we.alternate===null&&t(w,te),j=s(we,j,fe),ke===null?se=we:ke.sibling=we,ke=we,te=be}if(fe===E.length)return a(w,te),ye&&Wt(w,fe),se;if(te===null){for(;fe<E.length;fe++)te=H(w,E[fe],B),te!==null&&(j=s(te,j,fe),ke===null?se=te:ke.sibling=te,ke=te);return ye&&Wt(w,fe),se}for(te=n(te);fe<E.length;fe++)be=D(te,w,fe,E[fe],B),be!==null&&(e&&be.alternate!==null&&te.delete(be.key===null?fe:be.key),j=s(be,j,fe),ke===null?se=be:ke.sibling=be,ke=be);return e&&te.forEach(function(Ba){return t(w,Ba)}),ye&&Wt(w,fe),se}function ce(w,j,E,B){if(E==null)throw Error(c(151));for(var se=null,ke=null,te=j,fe=j=0,be=null,we=E.next();te!==null&&!we.done;fe++,we=E.next()){te.index>fe?(be=te,te=null):be=te.sibling;var Ba=T(w,te,we.value,B);if(Ba===null){te===null&&(te=be);break}e&&te&&Ba.alternate===null&&t(w,te),j=s(Ba,j,fe),ke===null?se=Ba:ke.sibling=Ba,ke=Ba,te=be}if(we.done)return a(w,te),ye&&Wt(w,fe),se;if(te===null){for(;!we.done;fe++,we=E.next())we=H(w,we.value,B),we!==null&&(j=s(we,j,fe),ke===null?se=we:ke.sibling=we,ke=we);return ye&&Wt(w,fe),se}for(te=n(te);!we.done;fe++,we=E.next())we=D(te,w,fe,we.value,B),we!==null&&(e&&we.alternate!==null&&te.delete(we.key===null?fe:we.key),j=s(we,j,fe),ke===null?se=we:ke.sibling=we,ke=we);return e&&te.forEach(function(ag){return t(w,ag)}),ye&&Wt(w,fe),se}function Ce(w,j,E,B){if(typeof E=="object"&&E!==null&&E.type===G&&E.key===null&&(E=E.props.children),typeof E=="object"&&E!==null){switch(E.$$typeof){case q:e:{for(var se=E.key;j!==null;){if(j.key===se){if(se=E.type,se===G){if(j.tag===7){a(w,j.sibling),B=i(j,E.props.children),B.return=w,w=B;break e}}else if(j.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===K&&Wa(se)===j.type){a(w,j.sibling),B=i(j,E.props),yl(B,E),B.return=w,w=B;break e}a(w,j);break}else t(w,j);j=j.sibling}E.type===G?(B=Va(E.props.children,w.mode,B,E.key),B.return=w,w=B):(B=yi(E.type,E.key,E.props,null,w.mode,B),yl(B,E),B.return=w,w=B)}return r(w);case V:e:{for(se=E.key;j!==null;){if(j.key===se)if(j.tag===4&&j.stateNode.containerInfo===E.containerInfo&&j.stateNode.implementation===E.implementation){a(w,j.sibling),B=i(j,E.children||[]),B.return=w,w=B;break e}else{a(w,j);break}else t(w,j);j=j.sibling}B=er(E,w.mode,B),B.return=w,w=B}return r(w);case K:return E=Wa(E),Ce(w,j,E,B)}if(Ee(E))return ee(w,j,E,B);if(je(E)){if(se=je(E),typeof se!="function")throw Error(c(150));return E=se.call(E),ce(w,j,E,B)}if(typeof E.then=="function")return Ce(w,j,Ei(E),B);if(E.$$typeof===J)return Ce(w,j,wi(w,E),B);Ai(w,E)}return typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint"?(E=""+E,j!==null&&j.tag===6?(a(w,j.sibling),B=i(j,E),B.return=w,w=B):(a(w,j),B=Is(E,w.mode,B),B.return=w,w=B),r(w)):a(w,j)}return function(w,j,E,B){try{vl=0;var se=Ce(w,j,E,B);return Mn=null,se}catch(te){if(te===Rn||te===Si)throw te;var ke=vt(29,te,null,w.mode);return ke.lanes=B,ke.return=w,ke}finally{}}}var Ia=md(!0),gd=md(!1),ja=!1;function pr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function fr(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ka(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wa(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(Ne&2)!==0){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,t=vi(e),Pc(e,null,a),t}return bi(e,n,t,a),vi(e)}function jl(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,sc(e,a)}}function mr(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,s=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};s===null?i=s=r:s=s.next=r,a=a.next}while(a!==null);s===null?i=s=t:s=s.next=t}else i=s=t;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var gr=!1;function kl(){if(gr){var e=Cn;if(e!==null)throw e}}function wl(e,t,a,n){gr=!1;var i=e.updateQueue;ja=!1;var s=i.firstBaseUpdate,r=i.lastBaseUpdate,d=i.shared.pending;if(d!==null){i.shared.pending=null;var b=d,A=b.next;b.next=null,r===null?s=A:r.next=A,r=b;var Y=e.alternate;Y!==null&&(Y=Y.updateQueue,d=Y.lastBaseUpdate,d!==r&&(d===null?Y.firstBaseUpdate=A:d.next=A,Y.lastBaseUpdate=b))}if(s!==null){var H=i.baseState;r=0,Y=A=b=null,d=s;do{var T=d.lane&-536870913,D=T!==d.lane;if(D?(he&T)===T:(n&T)===T){T!==0&&T===Tn&&(gr=!0),Y!==null&&(Y=Y.next={lane:0,tag:d.tag,payload:d.payload,callback:null,next:null});e:{var ee=e,ce=d;T=t;var Ce=a;switch(ce.tag){case 1:if(ee=ce.payload,typeof ee=="function"){H=ee.call(Ce,H,T);break e}H=ee;break e;case 3:ee.flags=ee.flags&-65537|128;case 0:if(ee=ce.payload,T=typeof ee=="function"?ee.call(Ce,H,T):ee,T==null)break e;H=S({},H,T);break e;case 2:ja=!0}}T=d.callback,T!==null&&(e.flags|=64,D&&(e.flags|=8192),D=i.callbacks,D===null?i.callbacks=[T]:D.push(T))}else D={lane:T,tag:d.tag,payload:d.payload,callback:d.callback,next:null},Y===null?(A=Y=D,b=H):Y=Y.next=D,r|=T;if(d=d.next,d===null){if(d=i.shared.pending,d===null)break;D=d,d=D.next,D.next=null,i.lastBaseUpdate=D,i.shared.pending=null}}while(!0);Y===null&&(b=H),i.baseState=b,i.firstBaseUpdate=A,i.lastBaseUpdate=Y,s===null&&(i.shared.lanes=0),Aa|=r,e.lanes=r,e.memoizedState=H}}function xd(e,t){if(typeof e!="function")throw Error(c(191,e));e.call(t)}function hd(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)xd(a[e],t)}var On=f(null),Ti=f(0);function bd(e,t){e=oa,L(Ti,e),L(On,t),oa=e|t.baseLanes}function xr(){L(Ti,oa),L(On,On.current)}function hr(){oa=Ti.current,z(On),z(Ti)}var yt=f(null),Mt=null;function Na(e){var t=e.alternate;L(Ge,Ge.current&1),L(yt,e),Mt===null&&(t===null||On.current!==null||t.memoizedState!==null)&&(Mt=e)}function br(e){L(Ge,Ge.current),L(yt,e),Mt===null&&(Mt=e)}function vd(e){e.tag===22?(L(Ge,Ge.current),L(yt,e),Mt===null&&(Mt=e)):Sa()}function Sa(){L(Ge,Ge.current),L(yt,yt.current)}function jt(e){z(yt),Mt===e&&(Mt=null),z(Ge)}var Ge=f(0);function Ci(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||So(a)||zo(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ea=0,pe=null,Ae=null,Je=null,Ri=!1,Dn=!1,en=!1,Mi=0,Nl=0,_n=null,V0=0;function He(){throw Error(c(321))}function vr(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!bt(e[a],t[a]))return!1;return!0}function yr(e,t,a,n,i,s){return ea=s,pe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,M.H=e===null||e.memoizedState===null?au:_r,en=!1,s=a(n,i),en=!1,Dn&&(s=jd(t,a,n,i)),yd(e),s}function yd(e){M.H=El;var t=Ae!==null&&Ae.next!==null;if(ea=0,Je=Ae=pe=null,Ri=!1,Nl=0,_n=null,t)throw Error(c(300));e===null||Ke||(e=e.dependencies,e!==null&&ki(e)&&(Ke=!0))}function jd(e,t,a,n){pe=e;var i=0;do{if(Dn&&(_n=null),Nl=0,Dn=!1,25<=i)throw Error(c(301));if(i+=1,Je=Ae=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}M.H=nu,s=t(a,n)}while(Dn);return s}function J0(){var e=M.H,t=e.useState()[0];return t=typeof t.then=="function"?Sl(t):t,e=e.useState()[0],(Ae!==null?Ae.memoizedState:null)!==e&&(pe.flags|=1024),t}function jr(){var e=Mi!==0;return Mi=0,e}function kr(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function wr(e){if(Ri){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ri=!1}ea=0,Je=Ae=pe=null,Dn=!1,Nl=Mi=0,_n=null}function ot(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Je===null?pe.memoizedState=Je=e:Je=Je.next=e,Je}function Xe(){if(Ae===null){var e=pe.alternate;e=e!==null?e.memoizedState:null}else e=Ae.next;var t=Je===null?pe.memoizedState:Je.next;if(t!==null)Je=t,Ae=e;else{if(e===null)throw pe.alternate===null?Error(c(467)):Error(c(310));Ae=e,e={memoizedState:Ae.memoizedState,baseState:Ae.baseState,baseQueue:Ae.baseQueue,queue:Ae.queue,next:null},Je===null?pe.memoizedState=Je=e:Je=Je.next=e}return Je}function Oi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Sl(e){var t=Nl;return Nl+=1,_n===null&&(_n=[]),e=ud(_n,e,t),t=pe,(Je===null?t.memoizedState:Je.next)===null&&(t=t.alternate,M.H=t===null||t.memoizedState===null?au:_r),e}function Di(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Sl(e);if(e.$$typeof===J)return nt(e)}throw Error(c(438,String(e)))}function Nr(e){var t=null,a=pe.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=pe.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Oi(),pe.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=re;return t.index++,a}function ta(e,t){return typeof t=="function"?t(e):t}function _i(e){var t=Xe();return Sr(t,Ae,e)}function Sr(e,t,a){var n=e.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=a;var i=e.baseQueue,s=n.pending;if(s!==null){if(i!==null){var r=i.next;i.next=s.next,s.next=r}t.baseQueue=i=s,n.pending=null}if(s=e.baseState,i===null)e.memoizedState=s;else{t=i.next;var d=r=null,b=null,A=t,Y=!1;do{var H=A.lane&-536870913;if(H!==A.lane?(he&H)===H:(ea&H)===H){var T=A.revertLane;if(T===0)b!==null&&(b=b.next={lane:0,revertLane:0,gesture:null,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null}),H===Tn&&(Y=!0);else if((ea&T)===T){A=A.next,T===Tn&&(Y=!0);continue}else H={lane:0,revertLane:A.revertLane,gesture:null,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null},b===null?(d=b=H,r=s):b=b.next=H,pe.lanes|=T,Aa|=T;H=A.action,en&&a(s,H),s=A.hasEagerState?A.eagerState:a(s,H)}else T={lane:H,revertLane:A.revertLane,gesture:A.gesture,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null},b===null?(d=b=T,r=s):b=b.next=T,pe.lanes|=H,Aa|=H;A=A.next}while(A!==null&&A!==t);if(b===null?r=s:b.next=d,!bt(s,e.memoizedState)&&(Ke=!0,Y&&(a=Cn,a!==null)))throw a;e.memoizedState=s,e.baseState=r,e.baseQueue=b,n.lastRenderedState=s}return i===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function zr(e){var t=Xe(),a=t.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=e;var n=a.dispatch,i=a.pending,s=t.memoizedState;if(i!==null){a.pending=null;var r=i=i.next;do s=e(s,r.action),r=r.next;while(r!==i);bt(s,t.memoizedState)||(Ke=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),a.lastRenderedState=s}return[s,n]}function kd(e,t,a){var n=pe,i=Xe(),s=ye;if(s){if(a===void 0)throw Error(c(407));a=a()}else a=t();var r=!bt((Ae||i).memoizedState,a);if(r&&(i.memoizedState=a,Ke=!0),i=i.queue,Tr(Sd.bind(null,n,i,e),[e]),i.getSnapshot!==t||r||Je!==null&&Je.memoizedState.tag&1){if(n.flags|=2048,Un(9,{destroy:void 0},Nd.bind(null,n,i,a,t),null),Me===null)throw Error(c(349));s||(ea&127)!==0||wd(n,t,a)}return a}function wd(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=pe.updateQueue,t===null?(t=Oi(),pe.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Nd(e,t,a,n){t.value=a,t.getSnapshot=n,zd(t)&&Ed(e)}function Sd(e,t,a){return a(function(){zd(t)&&Ed(e)})}function zd(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!bt(e,a)}catch{return!0}}function Ed(e){var t=Za(e,2);t!==null&&gt(t,e,2)}function Er(e){var t=ot();if(typeof e=="function"){var a=e;if(e=a(),en){ma(!0);try{a()}finally{ma(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ta,lastRenderedState:e},t}function Ad(e,t,a,n){return e.baseState=a,Sr(e,Ae,typeof n=="function"?n:ta)}function K0(e,t,a,n,i){if(Bi(e))throw Error(c(485));if(e=t.action,e!==null){var s={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};M.T!==null?a(!0):s.isTransition=!1,n(s),a=t.pending,a===null?(s.next=t.pending=s,Td(t,s)):(s.next=a.next,t.pending=a.next=s)}}function Td(e,t){var a=t.action,n=t.payload,i=e.state;if(t.isTransition){var s=M.T,r={};M.T=r;try{var d=a(i,n),b=M.S;b!==null&&b(r,d),Cd(e,t,d)}catch(A){Ar(e,t,A)}finally{s!==null&&r.types!==null&&(s.types=r.types),M.T=s}}else try{s=a(i,n),Cd(e,t,s)}catch(A){Ar(e,t,A)}}function Cd(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Rd(e,t,n)},function(n){return Ar(e,t,n)}):Rd(e,t,a)}function Rd(e,t,a){t.status="fulfilled",t.value=a,Md(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Td(e,a)))}function Ar(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,Md(t),t=t.next;while(t!==n)}e.action=null}function Md(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Od(e,t){return t}function Dd(e,t){if(ye){var a=Me.formState;if(a!==null){e:{var n=pe;if(ye){if(_e){t:{for(var i=_e,s=Rt;i.nodeType!==8;){if(!s){i=null;break t}if(i=Ot(i.nextSibling),i===null){i=null;break t}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){_e=Ot(i.nextSibling),n=i.data==="F!";break e}}va(n)}n=!1}n&&(t=a[0])}}return a=ot(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Od,lastRenderedState:t},a.queue=n,a=Id.bind(null,pe,n),n.dispatch=a,n=Er(!1),s=Dr.bind(null,pe,!1,n.queue),n=ot(),i={state:t,dispatch:null,action:e,pending:null},n.queue=i,a=K0.bind(null,pe,i,s,a),i.dispatch=a,n.memoizedState=e,[t,a,!1]}function _d(e){var t=Xe();return Ud(t,Ae,e)}function Ud(e,t,a){if(t=Sr(e,t,Od)[0],e=_i(ta)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Sl(t)}catch(r){throw r===Rn?Si:r}else n=t;t=Xe();var i=t.queue,s=i.dispatch;return a!==t.memoizedState&&(pe.flags|=2048,Un(9,{destroy:void 0},$0.bind(null,i,a),null)),[n,s,e]}function $0(e,t){e.action=t}function Yd(e){var t=Xe(),a=Ae;if(a!==null)return Ud(t,a,e);Xe(),t=t.memoizedState,a=Xe();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function Un(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=pe.updateQueue,t===null&&(t=Oi(),pe.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function Bd(){return Xe().memoizedState}function Ui(e,t,a,n){var i=ot();pe.flags|=e,i.memoizedState=Un(1|t,{destroy:void 0},a,n===void 0?null:n)}function Yi(e,t,a,n){var i=Xe();n=n===void 0?null:n;var s=i.memoizedState.inst;Ae!==null&&n!==null&&vr(n,Ae.memoizedState.deps)?i.memoizedState=Un(t,s,a,n):(pe.flags|=e,i.memoizedState=Un(1|t,s,a,n))}function Ld(e,t){Ui(8390656,8,e,t)}function Tr(e,t){Yi(2048,8,e,t)}function F0(e){pe.flags|=4;var t=pe.updateQueue;if(t===null)t=Oi(),pe.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Hd(e){var t=Xe().memoizedState;return F0({ref:t,nextImpl:e}),function(){if((Ne&2)!==0)throw Error(c(440));return t.impl.apply(void 0,arguments)}}function qd(e,t){return Yi(4,2,e,t)}function Gd(e,t){return Yi(4,4,e,t)}function Xd(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Qd(e,t,a){a=a!=null?a.concat([e]):null,Yi(4,4,Xd.bind(null,t,e),a)}function Cr(){}function Zd(e,t){var a=Xe();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&vr(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function Vd(e,t){var a=Xe();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&vr(t,n[1]))return n[0];if(n=e(),en){ma(!0);try{e()}finally{ma(!1)}}return a.memoizedState=[n,t],n}function Rr(e,t,a){return a===void 0||(ea&1073741824)!==0&&(he&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=Ju(),pe.lanes|=e,Aa|=e,a)}function Jd(e,t,a,n){return bt(a,t)?a:On.current!==null?(e=Rr(e,a,n),bt(e,t)||(Ke=!0),e):(ea&42)===0||(ea&1073741824)!==0&&(he&261930)===0?(Ke=!0,e.memoizedState=a):(e=Ju(),pe.lanes|=e,Aa|=e,t)}function Kd(e,t,a,n,i){var s=Z.p;Z.p=s!==0&&8>s?s:8;var r=M.T,d={};M.T=d,Dr(e,!1,t,a);try{var b=i(),A=M.S;if(A!==null&&A(d,b),b!==null&&typeof b=="object"&&typeof b.then=="function"){var Y=Z0(b,n);zl(e,t,Y,Nt(e))}else zl(e,t,n,Nt(e))}catch(H){zl(e,t,{then:function(){},status:"rejected",reason:H},Nt())}finally{Z.p=s,r!==null&&d.types!==null&&(r.types=d.types),M.T=r}}function W0(){}function Mr(e,t,a,n){if(e.tag!==5)throw Error(c(476));var i=$d(e).queue;Kd(e,i,t,O,a===null?W0:function(){return Fd(e),a(n)})}function $d(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:O,baseState:O,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ta,lastRenderedState:O},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ta,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Fd(e){var t=$d(e);t.next===null&&(t=e.alternate.memoizedState),zl(e,t.next.queue,{},Nt())}function Or(){return nt(Xl)}function Wd(){return Xe().memoizedState}function Pd(){return Xe().memoizedState}function P0(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Nt();e=ka(a);var n=wa(t,e,a);n!==null&&(gt(n,t,a),jl(n,t,a)),t={cache:or()},e.payload=t;return}t=t.return}}function I0(e,t,a){var n=Nt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Bi(e)?eu(t,a):(a=Ws(e,t,a,n),a!==null&&(gt(a,e,n),tu(a,t,n)))}function Id(e,t,a){var n=Nt();zl(e,t,a,n)}function zl(e,t,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Bi(e))eu(t,i);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var r=t.lastRenderedState,d=s(r,a);if(i.hasEagerState=!0,i.eagerState=d,bt(d,r))return bi(e,t,i,0),Me===null&&hi(),!1}catch{}finally{}if(a=Ws(e,t,i,n),a!==null)return gt(a,e,n),tu(a,t,n),!0}return!1}function Dr(e,t,a,n){if(n={lane:2,revertLane:fo(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Bi(e)){if(t)throw Error(c(479))}else t=Ws(e,a,n,2),t!==null&&gt(t,e,2)}function Bi(e){var t=e.alternate;return e===pe||t!==null&&t===pe}function eu(e,t){Dn=Ri=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function tu(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,sc(e,a)}}var El={readContext:nt,use:Di,useCallback:He,useContext:He,useEffect:He,useImperativeHandle:He,useLayoutEffect:He,useInsertionEffect:He,useMemo:He,useReducer:He,useRef:He,useState:He,useDebugValue:He,useDeferredValue:He,useTransition:He,useSyncExternalStore:He,useId:He,useHostTransitionStatus:He,useFormState:He,useActionState:He,useOptimistic:He,useMemoCache:He,useCacheRefresh:He};El.useEffectEvent=He;var au={readContext:nt,use:Di,useCallback:function(e,t){return ot().memoizedState=[e,t===void 0?null:t],e},useContext:nt,useEffect:Ld,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Ui(4194308,4,Xd.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Ui(4194308,4,e,t)},useInsertionEffect:function(e,t){Ui(4,2,e,t)},useMemo:function(e,t){var a=ot();t=t===void 0?null:t;var n=e();if(en){ma(!0);try{e()}finally{ma(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=ot();if(a!==void 0){var i=a(t);if(en){ma(!0);try{a(t)}finally{ma(!1)}}}else i=t;return n.memoizedState=n.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},n.queue=e,e=e.dispatch=I0.bind(null,pe,e),[n.memoizedState,e]},useRef:function(e){var t=ot();return e={current:e},t.memoizedState=e},useState:function(e){e=Er(e);var t=e.queue,a=Id.bind(null,pe,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Cr,useDeferredValue:function(e,t){var a=ot();return Rr(a,e,t)},useTransition:function(){var e=Er(!1);return e=Kd.bind(null,pe,e.queue,!0,!1),ot().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=pe,i=ot();if(ye){if(a===void 0)throw Error(c(407));a=a()}else{if(a=t(),Me===null)throw Error(c(349));(he&127)!==0||wd(n,t,a)}i.memoizedState=a;var s={value:a,getSnapshot:t};return i.queue=s,Ld(Sd.bind(null,n,s,e),[e]),n.flags|=2048,Un(9,{destroy:void 0},Nd.bind(null,n,s,a,t),null),a},useId:function(){var e=ot(),t=Me.identifierPrefix;if(ye){var a=Ht,n=Lt;a=(n&~(1<<32-ht(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Mi++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=V0++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Or,useFormState:Dd,useActionState:Dd,useOptimistic:function(e){var t=ot();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Dr.bind(null,pe,!0,a),a.dispatch=t,[e,t]},useMemoCache:Nr,useCacheRefresh:function(){return ot().memoizedState=P0.bind(null,pe)},useEffectEvent:function(e){var t=ot(),a={impl:e};return t.memoizedState=a,function(){if((Ne&2)!==0)throw Error(c(440));return a.impl.apply(void 0,arguments)}}},_r={readContext:nt,use:Di,useCallback:Zd,useContext:nt,useEffect:Tr,useImperativeHandle:Qd,useInsertionEffect:qd,useLayoutEffect:Gd,useMemo:Vd,useReducer:_i,useRef:Bd,useState:function(){return _i(ta)},useDebugValue:Cr,useDeferredValue:function(e,t){var a=Xe();return Jd(a,Ae.memoizedState,e,t)},useTransition:function(){var e=_i(ta)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:Sl(e),t]},useSyncExternalStore:kd,useId:Wd,useHostTransitionStatus:Or,useFormState:_d,useActionState:_d,useOptimistic:function(e,t){var a=Xe();return Ad(a,Ae,e,t)},useMemoCache:Nr,useCacheRefresh:Pd};_r.useEffectEvent=Hd;var nu={readContext:nt,use:Di,useCallback:Zd,useContext:nt,useEffect:Tr,useImperativeHandle:Qd,useInsertionEffect:qd,useLayoutEffect:Gd,useMemo:Vd,useReducer:zr,useRef:Bd,useState:function(){return zr(ta)},useDebugValue:Cr,useDeferredValue:function(e,t){var a=Xe();return Ae===null?Rr(a,e,t):Jd(a,Ae.memoizedState,e,t)},useTransition:function(){var e=zr(ta)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:Sl(e),t]},useSyncExternalStore:kd,useId:Wd,useHostTransitionStatus:Or,useFormState:Yd,useActionState:Yd,useOptimistic:function(e,t){var a=Xe();return Ae!==null?Ad(a,Ae,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Nr,useCacheRefresh:Pd};nu.useEffectEvent=Hd;function Ur(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:S({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Yr={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Nt(),i=ka(n);i.payload=t,a!=null&&(i.callback=a),t=wa(e,i,n),t!==null&&(gt(t,e,n),jl(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Nt(),i=ka(n);i.tag=1,i.payload=t,a!=null&&(i.callback=a),t=wa(e,i,n),t!==null&&(gt(t,e,n),jl(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Nt(),n=ka(a);n.tag=2,t!=null&&(n.callback=t),t=wa(e,n,a),t!==null&&(gt(t,e,a),jl(t,e,a))}};function lu(e,t,a,n,i,s,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,s,r):t.prototype&&t.prototype.isPureReactComponent?!fl(a,n)||!fl(i,s):!0}function iu(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&Yr.enqueueReplaceState(t,t.state,null)}function tn(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=S({},a));for(var i in e)a[i]===void 0&&(a[i]=e[i])}return a}function su(e){xi(e)}function ru(e){console.error(e)}function ou(e){xi(e)}function Li(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function cu(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Br(e,t,a){return a=ka(a),a.tag=3,a.payload={element:null},a.callback=function(){Li(e,t)},a}function du(e){return e=ka(e),e.tag=3,e}function uu(e,t,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var s=n.value;e.payload=function(){return i(s)},e.callback=function(){cu(t,a,n)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){cu(t,a,n),typeof i!="function"&&(Ta===null?Ta=new Set([this]):Ta.add(this));var d=n.stack;this.componentDidCatch(n.value,{componentStack:d!==null?d:""})})}function em(e,t,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&An(t,a,i,!0),a=yt.current,a!==null){switch(a.tag){case 31:case 13:return Mt===null?Wi():a.alternate===null&&qe===0&&(qe=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===zi?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),co(e,n,i)),!1;case 22:return a.flags|=65536,n===zi?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),co(e,n,i)),!1}throw Error(c(435,a.tag))}return co(e,n,i),Wi(),!1}if(ye)return t=yt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,n!==nr&&(e=Error(c(422),{cause:n}),xl(At(e,a)))):(n!==nr&&(t=Error(c(423),{cause:n}),xl(At(t,a))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,n=At(n,a),i=Br(e.stateNode,n,i),mr(e,i),qe!==4&&(qe=2)),!1;var s=Error(c(520),{cause:n});if(s=At(s,a),_l===null?_l=[s]:_l.push(s),qe!==4&&(qe=2),t===null)return!0;n=At(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=i&-i,a.lanes|=e,e=Br(a.stateNode,n,e),mr(a,e),!1;case 1:if(t=a.type,s=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Ta===null||!Ta.has(s))))return a.flags|=65536,i&=-i,a.lanes|=i,i=du(i),uu(i,e,a,n),mr(a,i),!1}a=a.return}while(a!==null);return!1}var Lr=Error(c(461)),Ke=!1;function lt(e,t,a,n){t.child=e===null?gd(t,null,a,n):Ia(t,e.child,a,n)}function pu(e,t,a,n,i){a=a.render;var s=t.ref;if("ref"in n){var r={};for(var d in n)d!=="ref"&&(r[d]=n[d])}else r=n;return $a(t),n=yr(e,t,a,r,s,i),d=jr(),e!==null&&!Ke?(kr(e,t,i),aa(e,t,i)):(ye&&d&&tr(t),t.flags|=1,lt(e,t,n,i),t.child)}function fu(e,t,a,n,i){if(e===null){var s=a.type;return typeof s=="function"&&!Ps(s)&&s.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=s,mu(e,t,s,n,i)):(e=yi(a.type,null,n,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,!Jr(e,i)){var r=s.memoizedProps;if(a=a.compare,a=a!==null?a:fl,a(r,n)&&e.ref===t.ref)return aa(e,t,i)}return t.flags|=1,e=Ft(s,n),e.ref=t.ref,e.return=t,t.child=e}function mu(e,t,a,n,i){if(e!==null){var s=e.memoizedProps;if(fl(s,n)&&e.ref===t.ref)if(Ke=!1,t.pendingProps=n=s,Jr(e,i))(e.flags&131072)!==0&&(Ke=!0);else return t.lanes=e.lanes,aa(e,t,i)}return Hr(e,t,a,n,i)}function gu(e,t,a,n){var i=n.children,s=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(s=s!==null?s.baseLanes|a:a,e!==null){for(n=t.child=e.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~s}else n=0,t.child=null;return xu(e,t,s,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ni(t,s!==null?s.cachePool:null),s!==null?bd(t,s):xr(),vd(t);else return n=t.lanes=536870912,xu(e,t,s!==null?s.baseLanes|a:a,a,n)}else s!==null?(Ni(t,s.cachePool),bd(t,s),Sa(),t.memoizedState=null):(e!==null&&Ni(t,null),xr(),Sa());return lt(e,t,i,a),t.child}function Al(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function xu(e,t,a,n,i){var s=dr();return s=s===null?null:{parent:Ve._currentValue,pool:s},t.memoizedState={baseLanes:a,cachePool:s},e!==null&&Ni(t,null),xr(),vd(t),e!==null&&An(e,t,n,!0),t.childLanes=i,null}function Hi(e,t){return t=Gi({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function hu(e,t,a){return Ia(t,e.child,null,a),e=Hi(t,t.pendingProps),e.flags|=2,jt(t),t.memoizedState=null,e}function tm(e,t,a){var n=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ye){if(n.mode==="hidden")return e=Hi(t,n),t.lanes=536870912,Al(null,e);if(br(t),(e=_e)?(e=Tp(e,Rt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ha!==null?{id:Lt,overflow:Ht}:null,retryLane:536870912,hydrationErrors:null},a=ed(e),a.return=t,t.child=a,at=t,_e=null)):e=null,e===null)throw va(t);return t.lanes=536870912,null}return Hi(t,n)}var s=e.memoizedState;if(s!==null){var r=s.dehydrated;if(br(t),i)if(t.flags&256)t.flags&=-257,t=hu(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(c(558));else if(Ke||An(e,t,a,!1),i=(a&e.childLanes)!==0,Ke||i){if(n=Me,n!==null&&(r=rc(n,a),r!==0&&r!==s.retryLane))throw s.retryLane=r,Za(e,r),gt(n,e,r),Lr;Wi(),t=hu(e,t,a)}else e=s.treeContext,_e=Ot(r.nextSibling),at=t,ye=!0,ba=null,Rt=!1,e!==null&&nd(t,e),t=Hi(t,n),t.flags|=4096;return t}return e=Ft(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function qi(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(c(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function Hr(e,t,a,n,i){return $a(t),a=yr(e,t,a,n,void 0,i),n=jr(),e!==null&&!Ke?(kr(e,t,i),aa(e,t,i)):(ye&&n&&tr(t),t.flags|=1,lt(e,t,a,i),t.child)}function bu(e,t,a,n,i,s){return $a(t),t.updateQueue=null,a=jd(t,n,a,i),yd(e),n=jr(),e!==null&&!Ke?(kr(e,t,s),aa(e,t,s)):(ye&&n&&tr(t),t.flags|=1,lt(e,t,a,s),t.child)}function vu(e,t,a,n,i){if($a(t),t.stateNode===null){var s=Nn,r=a.contextType;typeof r=="object"&&r!==null&&(s=nt(r)),s=new a(n,s),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Yr,t.stateNode=s,s._reactInternals=t,s=t.stateNode,s.props=n,s.state=t.memoizedState,s.refs={},pr(t),r=a.contextType,s.context=typeof r=="object"&&r!==null?nt(r):Nn,s.state=t.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(Ur(t,a,r,n),s.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&Yr.enqueueReplaceState(s,s.state,null),wl(t,n,s,i),kl(),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){s=t.stateNode;var d=t.memoizedProps,b=tn(a,d);s.props=b;var A=s.context,Y=a.contextType;r=Nn,typeof Y=="object"&&Y!==null&&(r=nt(Y));var H=a.getDerivedStateFromProps;Y=typeof H=="function"||typeof s.getSnapshotBeforeUpdate=="function",d=t.pendingProps!==d,Y||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(d||A!==r)&&iu(t,s,n,r),ja=!1;var T=t.memoizedState;s.state=T,wl(t,n,s,i),kl(),A=t.memoizedState,d||T!==A||ja?(typeof H=="function"&&(Ur(t,a,H,n),A=t.memoizedState),(b=ja||lu(t,a,b,n,T,A,r))?(Y||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=A),s.props=n,s.state=A,s.context=r,n=b):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{s=t.stateNode,fr(e,t),r=t.memoizedProps,Y=tn(a,r),s.props=Y,H=t.pendingProps,T=s.context,A=a.contextType,b=Nn,typeof A=="object"&&A!==null&&(b=nt(A)),d=a.getDerivedStateFromProps,(A=typeof d=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==H||T!==b)&&iu(t,s,n,b),ja=!1,T=t.memoizedState,s.state=T,wl(t,n,s,i),kl();var D=t.memoizedState;r!==H||T!==D||ja||e!==null&&e.dependencies!==null&&ki(e.dependencies)?(typeof d=="function"&&(Ur(t,a,d,n),D=t.memoizedState),(Y=ja||lu(t,a,Y,n,T,D,b)||e!==null&&e.dependencies!==null&&ki(e.dependencies))?(A||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,D,b),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,D,b)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=D),s.props=n,s.state=D,s.context=b,n=Y):(typeof s.componentDidUpdate!="function"||r===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),n=!1)}return s=n,qi(e,t),n=(t.flags&128)!==0,s||n?(s=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:s.render(),t.flags|=1,e!==null&&n?(t.child=Ia(t,e.child,null,i),t.child=Ia(t,null,a,i)):lt(e,t,a,i),t.memoizedState=s.state,e=t.child):e=aa(e,t,i),e}function yu(e,t,a,n){return Ja(),t.flags|=256,lt(e,t,a,n),t.child}var qr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Gr(e){return{baseLanes:e,cachePool:cd()}}function Xr(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=wt),e}function ju(e,t,a){var n=t.pendingProps,i=!1,s=(t.flags&128)!==0,r;if((r=s)||(r=e!==null&&e.memoizedState===null?!1:(Ge.current&2)!==0),r&&(i=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(ye){if(i?Na(t):Sa(),(e=_e)?(e=Tp(e,Rt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ha!==null?{id:Lt,overflow:Ht}:null,retryLane:536870912,hydrationErrors:null},a=ed(e),a.return=t,t.child=a,at=t,_e=null)):e=null,e===null)throw va(t);return zo(e)?t.lanes=32:t.lanes=536870912,null}var d=n.children;return n=n.fallback,i?(Sa(),i=t.mode,d=Gi({mode:"hidden",children:d},i),n=Va(n,i,a,null),d.return=t,n.return=t,d.sibling=n,t.child=d,n=t.child,n.memoizedState=Gr(a),n.childLanes=Xr(e,r,a),t.memoizedState=qr,Al(null,n)):(Na(t),Qr(t,d))}var b=e.memoizedState;if(b!==null&&(d=b.dehydrated,d!==null)){if(s)t.flags&256?(Na(t),t.flags&=-257,t=Zr(e,t,a)):t.memoizedState!==null?(Sa(),t.child=e.child,t.flags|=128,t=null):(Sa(),d=n.fallback,i=t.mode,n=Gi({mode:"visible",children:n.children},i),d=Va(d,i,a,null),d.flags|=2,n.return=t,d.return=t,n.sibling=d,t.child=n,Ia(t,e.child,null,a),n=t.child,n.memoizedState=Gr(a),n.childLanes=Xr(e,r,a),t.memoizedState=qr,t=Al(null,n));else if(Na(t),zo(d)){if(r=d.nextSibling&&d.nextSibling.dataset,r)var A=r.dgst;r=A,n=Error(c(419)),n.stack="",n.digest=r,xl({value:n,source:null,stack:null}),t=Zr(e,t,a)}else if(Ke||An(e,t,a,!1),r=(a&e.childLanes)!==0,Ke||r){if(r=Me,r!==null&&(n=rc(r,a),n!==0&&n!==b.retryLane))throw b.retryLane=n,Za(e,n),gt(r,e,n),Lr;So(d)||Wi(),t=Zr(e,t,a)}else So(d)?(t.flags|=192,t.child=e.child,t=null):(e=b.treeContext,_e=Ot(d.nextSibling),at=t,ye=!0,ba=null,Rt=!1,e!==null&&nd(t,e),t=Qr(t,n.children),t.flags|=4096);return t}return i?(Sa(),d=n.fallback,i=t.mode,b=e.child,A=b.sibling,n=Ft(b,{mode:"hidden",children:n.children}),n.subtreeFlags=b.subtreeFlags&65011712,A!==null?d=Ft(A,d):(d=Va(d,i,a,null),d.flags|=2),d.return=t,n.return=t,n.sibling=d,t.child=n,Al(null,n),n=t.child,d=e.child.memoizedState,d===null?d=Gr(a):(i=d.cachePool,i!==null?(b=Ve._currentValue,i=i.parent!==b?{parent:b,pool:b}:i):i=cd(),d={baseLanes:d.baseLanes|a,cachePool:i}),n.memoizedState=d,n.childLanes=Xr(e,r,a),t.memoizedState=qr,Al(e.child,n)):(Na(t),a=e.child,e=a.sibling,a=Ft(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=a,t.memoizedState=null,a)}function Qr(e,t){return t=Gi({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Gi(e,t){return e=vt(22,e,null,t),e.lanes=0,e}function Zr(e,t,a){return Ia(t,e.child,null,a),e=Qr(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ku(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),sr(e.return,t,a)}function Vr(e,t,a,n,i,s){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:s}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i,r.treeForkCount=s)}function wu(e,t,a){var n=t.pendingProps,i=n.revealOrder,s=n.tail;n=n.children;var r=Ge.current,d=(r&2)!==0;if(d?(r=r&1|2,t.flags|=128):r&=1,L(Ge,r),lt(e,t,n,a),n=ye?gl:0,!d&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ku(e,a,t);else if(e.tag===19)ku(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"forwards":for(a=t.child,i=null;a!==null;)e=a.alternate,e!==null&&Ci(e)===null&&(i=a),a=a.sibling;a=i,a===null?(i=t.child,t.child=null):(i=a.sibling,a.sibling=null),Vr(t,!1,i,a,s,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ci(e)===null){t.child=i;break}e=i.sibling,i.sibling=a,a=i,i=e}Vr(t,!0,a,null,s,n);break;case"together":Vr(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function aa(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Aa|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(An(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,a=Ft(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Ft(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Jr(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ki(e)))}function am(e,t,a){switch(t.tag){case 3:Qe(t,t.stateNode.containerInfo),ya(t,Ve,e.memoizedState.cache),Ja();break;case 27:case 5:Qt(t);break;case 4:Qe(t,t.stateNode.containerInfo);break;case 10:ya(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,br(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(Na(t),t.flags|=128,null):(a&t.child.childLanes)!==0?ju(e,t,a):(Na(t),e=aa(e,t,a),e!==null?e.sibling:null);Na(t);break;case 19:var i=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(An(e,t,a,!1),n=(a&t.childLanes)!==0),i){if(n)return wu(e,t,a);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),L(Ge,Ge.current),n)break;return null;case 22:return t.lanes=0,gu(e,t,a,t.pendingProps);case 24:ya(t,Ve,e.memoizedState.cache)}return aa(e,t,a)}function Nu(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ke=!0;else{if(!Jr(e,a)&&(t.flags&128)===0)return Ke=!1,am(e,t,a);Ke=(e.flags&131072)!==0}else Ke=!1,ye&&(t.flags&1048576)!==0&&ad(t,gl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Wa(t.elementType),t.type=e,typeof e=="function")Ps(e)?(n=tn(e,n),t.tag=1,t=vu(null,t,e,n,a)):(t.tag=0,t=Hr(null,t,e,n,a));else{if(e!=null){var i=e.$$typeof;if(i===ne){t.tag=11,t=pu(null,t,e,n,a);break e}else if(i===$){t.tag=14,t=fu(null,t,e,n,a);break e}}throw t=De(e)||e,Error(c(306,t,""))}}return t;case 0:return Hr(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,i=tn(n,t.pendingProps),vu(e,t,n,i,a);case 3:e:{if(Qe(t,t.stateNode.containerInfo),e===null)throw Error(c(387));n=t.pendingProps;var s=t.memoizedState;i=s.element,fr(e,t),wl(t,n,null,a);var r=t.memoizedState;if(n=r.cache,ya(t,Ve,n),n!==s.cache&&rr(t,[Ve],a,!0),kl(),n=r.element,s.isDehydrated)if(s={element:n,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){t=yu(e,t,n,a);break e}else if(n!==i){i=At(Error(c(424)),t),xl(i),t=yu(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(_e=Ot(e.firstChild),at=t,ye=!0,ba=null,Rt=!0,a=gd(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Ja(),n===i){t=aa(e,t,a);break e}lt(e,t,n,a)}t=t.child}return t;case 26:return qi(e,t),e===null?(a=_p(t.type,null,t.pendingProps,null))?t.memoizedState=a:ye||(a=t.type,e=t.pendingProps,n=ls(ae.current).createElement(a),n[tt]=t,n[ct]=e,it(n,a,e),Pe(n),t.stateNode=n):t.memoizedState=_p(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Qt(t),e===null&&ye&&(n=t.stateNode=Mp(t.type,t.pendingProps,ae.current),at=t,Rt=!0,i=_e,Oa(t.type)?(Eo=i,_e=Ot(n.firstChild)):_e=i),lt(e,t,t.pendingProps.children,a),qi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ye&&((i=n=_e)&&(n=Mm(n,t.type,t.pendingProps,Rt),n!==null?(t.stateNode=n,at=t,_e=Ot(n.firstChild),Rt=!1,i=!0):i=!1),i||va(t)),Qt(t),i=t.type,s=t.pendingProps,r=e!==null?e.memoizedProps:null,n=s.children,ko(i,s)?n=null:r!==null&&ko(i,r)&&(t.flags|=32),t.memoizedState!==null&&(i=yr(e,t,J0,null,null,a),Xl._currentValue=i),qi(e,t),lt(e,t,n,a),t.child;case 6:return e===null&&ye&&((e=a=_e)&&(a=Om(a,t.pendingProps,Rt),a!==null?(t.stateNode=a,at=t,_e=null,e=!0):e=!1),e||va(t)),null;case 13:return ju(e,t,a);case 4:return Qe(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Ia(t,null,n,a):lt(e,t,n,a),t.child;case 11:return pu(e,t,t.type,t.pendingProps,a);case 7:return lt(e,t,t.pendingProps,a),t.child;case 8:return lt(e,t,t.pendingProps.children,a),t.child;case 12:return lt(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,ya(t,t.type,n.value),lt(e,t,n.children,a),t.child;case 9:return i=t.type._context,n=t.pendingProps.children,$a(t),i=nt(i),n=n(i),t.flags|=1,lt(e,t,n,a),t.child;case 14:return fu(e,t,t.type,t.pendingProps,a);case 15:return mu(e,t,t.type,t.pendingProps,a);case 19:return wu(e,t,a);case 31:return tm(e,t,a);case 22:return gu(e,t,a,t.pendingProps);case 24:return $a(t),n=nt(Ve),e===null?(i=dr(),i===null&&(i=Me,s=or(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=a),i=s),t.memoizedState={parent:n,cache:i},pr(t),ya(t,Ve,i)):((e.lanes&a)!==0&&(fr(e,t),wl(t,null,null,a),kl()),i=e.memoizedState,s=t.memoizedState,i.parent!==n?(i={parent:n,cache:n},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),ya(t,Ve,n)):(n=s.cache,ya(t,Ve,n),n!==i.cache&&rr(t,[Ve],a,!0))),lt(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(c(156,t.tag))}function na(e){e.flags|=4}function Kr(e,t,a,n,i){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(Wu())e.flags|=8192;else throw Pa=zi,ur}else e.flags&=-16777217}function Su(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Hp(t))if(Wu())e.flags|=8192;else throw Pa=zi,ur}function Xi(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?lc():536870912,e.lanes|=t,Hn|=t)}function Tl(e,t){if(!ye)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Ue(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function nm(e,t,a){var n=t.pendingProps;switch(ar(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ue(t),null;case 1:return Ue(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),It(Ve),Re(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(En(t)?na(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,lr())),Ue(t),null;case 26:var i=t.type,s=t.memoizedState;return e===null?(na(t),s!==null?(Ue(t),Su(t,s)):(Ue(t),Kr(t,i,null,n,a))):s?s!==e.memoizedState?(na(t),Ue(t),Su(t,s)):(Ue(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&na(t),Ue(t),Kr(t,i,e,n,a)),null;case 27:if(rn(t),a=ae.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&na(t);else{if(!n){if(t.stateNode===null)throw Error(c(166));return Ue(t),null}e=Q.current,En(t)?ld(t):(e=Mp(i,n,a),t.stateNode=e,na(t))}return Ue(t),null;case 5:if(rn(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&na(t);else{if(!n){if(t.stateNode===null)throw Error(c(166));return Ue(t),null}if(s=Q.current,En(t))ld(t);else{var r=ls(ae.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?s.multiple=!0:n.size&&(s.size=n.size);break;default:s=typeof n.is=="string"?r.createElement(i,{is:n.is}):r.createElement(i)}}s[tt]=t,s[ct]=n;e:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break e;for(;r.sibling===null;){if(r.return===null||r.return===t)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=s;e:switch(it(s,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&na(t)}}return Ue(t),Kr(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&na(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(c(166));if(e=ae.current,En(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,i=at,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}e[tt]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||jp(e.nodeValue,a)),e||va(t,!0)}else e=ls(e).createTextNode(n),e[tt]=t,t.stateNode=e}return Ue(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=En(t),a!==null){if(e===null){if(!n)throw Error(c(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(557));e[tt]=t}else Ja(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),e=!1}else a=lr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(jt(t),t):(jt(t),null);if((t.flags&128)!==0)throw Error(c(558))}return Ue(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=En(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(c(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(c(317));i[tt]=t}else Ja(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),i=!1}else i=lr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(jt(t),t):(jt(t),null)}return jt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Xi(t,t.updateQueue),Ue(t),null);case 4:return Re(),e===null&&ho(t.stateNode.containerInfo),Ue(t),null;case 10:return It(t.type),Ue(t),null;case 19:if(z(Ge),n=t.memoizedState,n===null)return Ue(t),null;if(i=(t.flags&128)!==0,s=n.rendering,s===null)if(i)Tl(n,!1);else{if(qe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=Ci(e),s!==null){for(t.flags|=128,Tl(n,!1),e=s.updateQueue,t.updateQueue=e,Xi(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Ic(a,e),a=a.sibling;return L(Ge,Ge.current&1|2),ye&&Wt(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&Ze()>Ki&&(t.flags|=128,i=!0,Tl(n,!1),t.lanes=4194304)}else{if(!i)if(e=Ci(s),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Xi(t,e),Tl(n,!0),n.tail===null&&n.tailMode==="hidden"&&!s.alternate&&!ye)return Ue(t),null}else 2*Ze()-n.renderingStartTime>Ki&&a!==536870912&&(t.flags|=128,i=!0,Tl(n,!1),t.lanes=4194304);n.isBackwards?(s.sibling=t.child,t.child=s):(e=n.last,e!==null?e.sibling=s:t.child=s,n.last=s)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=Ze(),e.sibling=null,a=Ge.current,L(Ge,i?a&1|2:a&1),ye&&Wt(t,n.treeForkCount),e):(Ue(t),null);case 22:case 23:return jt(t),hr(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(Ue(t),t.subtreeFlags&6&&(t.flags|=8192)):Ue(t),a=t.updateQueue,a!==null&&Xi(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&z(Fa),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),It(Ve),Ue(t),null;case 25:return null;case 30:return null}throw Error(c(156,t.tag))}function lm(e,t){switch(ar(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return It(Ve),Re(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return rn(t),null;case 31:if(t.memoizedState!==null){if(jt(t),t.alternate===null)throw Error(c(340));Ja()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(jt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));Ja()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return z(Ge),null;case 4:return Re(),null;case 10:return It(t.type),null;case 22:case 23:return jt(t),hr(),e!==null&&z(Fa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return It(Ve),null;case 25:return null;default:return null}}function zu(e,t){switch(ar(t),t.tag){case 3:It(Ve),Re();break;case 26:case 27:case 5:rn(t);break;case 4:Re();break;case 31:t.memoizedState!==null&&jt(t);break;case 13:jt(t);break;case 19:z(Ge);break;case 10:It(t.type);break;case 22:case 23:jt(t),hr(),e!==null&&z(Fa);break;case 24:It(Ve)}}function Cl(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&e)===e){n=void 0;var s=a.create,r=a.inst;n=s(),r.destroy=n}a=a.next}while(a!==i)}}catch(d){ze(t,t.return,d)}}function za(e,t,a){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){var r=n.inst,d=r.destroy;if(d!==void 0){r.destroy=void 0,i=t;var b=a,A=d;try{A()}catch(Y){ze(i,b,Y)}}}n=n.next}while(n!==s)}}catch(Y){ze(t,t.return,Y)}}function Eu(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{hd(t,a)}catch(n){ze(e,e.return,n)}}}function Au(e,t,a){a.props=tn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){ze(e,t,n)}}function Rl(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(i){ze(e,t,i)}}function qt(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){ze(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){ze(e,t,i)}else a.current=null}function Tu(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){ze(e,e.return,i)}}function $r(e,t,a){try{var n=e.stateNode;zm(n,e.type,a,t),n[ct]=t}catch(i){ze(e,e.return,i)}}function Cu(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Oa(e.type)||e.tag===4}function Fr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Cu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Oa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Wr(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Kt));else if(n!==4&&(n===27&&Oa(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(Wr(e,t,a),e=e.sibling;e!==null;)Wr(e,t,a),e=e.sibling}function Qi(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&Oa(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Qi(e,t,a),e=e.sibling;e!==null;)Qi(e,t,a),e=e.sibling}function Ru(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);it(t,n,a),t[tt]=e,t[ct]=a}catch(s){ze(e,e.return,s)}}var la=!1,$e=!1,Pr=!1,Mu=typeof WeakSet=="function"?WeakSet:Set,Ie=null;function im(e,t){if(e=e.containerInfo,yo=us,e=Qc(e),Zs(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var i=n.anchorOffset,s=n.focusNode;n=n.focusOffset;try{a.nodeType,s.nodeType}catch{a=null;break e}var r=0,d=-1,b=-1,A=0,Y=0,H=e,T=null;t:for(;;){for(var D;H!==a||i!==0&&H.nodeType!==3||(d=r+i),H!==s||n!==0&&H.nodeType!==3||(b=r+n),H.nodeType===3&&(r+=H.nodeValue.length),(D=H.firstChild)!==null;)T=H,H=D;for(;;){if(H===e)break t;if(T===a&&++A===i&&(d=r),T===s&&++Y===n&&(b=r),(D=H.nextSibling)!==null)break;H=T,T=H.parentNode}H=D}a=d===-1||b===-1?null:{start:d,end:b}}else a=null}a=a||{start:0,end:0}}else a=null;for(jo={focusedElem:e,selectionRange:a},us=!1,Ie=t;Ie!==null;)if(t=Ie,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Ie=e;else for(;Ie!==null;){switch(t=Ie,s=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)i=e[a],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&s!==null){e=void 0,a=t,i=s.memoizedProps,s=s.memoizedState,n=a.stateNode;try{var ee=tn(a.type,i);e=n.getSnapshotBeforeUpdate(ee,s),n.__reactInternalSnapshotBeforeUpdate=e}catch(ce){ze(a,a.return,ce)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)No(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":No(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(c(163))}if(e=t.sibling,e!==null){e.return=t.return,Ie=e;break}Ie=t.return}}function Ou(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:sa(e,a),n&4&&Cl(5,a);break;case 1:if(sa(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(r){ze(a,a.return,r)}else{var i=tn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){ze(a,a.return,r)}}n&64&&Eu(a),n&512&&Rl(a,a.return);break;case 3:if(sa(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{hd(e,t)}catch(r){ze(a,a.return,r)}}break;case 27:t===null&&n&4&&Ru(a);case 26:case 5:sa(e,a),t===null&&n&4&&Tu(a),n&512&&Rl(a,a.return);break;case 12:sa(e,a);break;case 31:sa(e,a),n&4&&Uu(e,a);break;case 13:sa(e,a),n&4&&Yu(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=mm.bind(null,a),Dm(e,a))));break;case 22:if(n=a.memoizedState!==null||la,!n){t=t!==null&&t.memoizedState!==null||$e,i=la;var s=$e;la=n,($e=t)&&!s?ra(e,a,(a.subtreeFlags&8772)!==0):sa(e,a),la=i,$e=s}break;case 30:break;default:sa(e,a)}}function Du(e){var t=e.alternate;t!==null&&(e.alternate=null,Du(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&As(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Be=null,ut=!1;function ia(e,t,a){for(a=a.child;a!==null;)_u(e,t,a),a=a.sibling}function _u(e,t,a){if(xt&&typeof xt.onCommitFiberUnmount=="function")try{xt.onCommitFiberUnmount(tl,a)}catch{}switch(a.tag){case 26:$e||qt(a,t),ia(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:$e||qt(a,t);var n=Be,i=ut;Oa(a.type)&&(Be=a.stateNode,ut=!1),ia(e,t,a),Hl(a.stateNode),Be=n,ut=i;break;case 5:$e||qt(a,t);case 6:if(n=Be,i=ut,Be=null,ia(e,t,a),Be=n,ut=i,Be!==null)if(ut)try{(Be.nodeType===9?Be.body:Be.nodeName==="HTML"?Be.ownerDocument.body:Be).removeChild(a.stateNode)}catch(s){ze(a,t,s)}else try{Be.removeChild(a.stateNode)}catch(s){ze(a,t,s)}break;case 18:Be!==null&&(ut?(e=Be,Ep(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Kn(e)):Ep(Be,a.stateNode));break;case 4:n=Be,i=ut,Be=a.stateNode.containerInfo,ut=!0,ia(e,t,a),Be=n,ut=i;break;case 0:case 11:case 14:case 15:za(2,a,t),$e||za(4,a,t),ia(e,t,a);break;case 1:$e||(qt(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Au(a,t,n)),ia(e,t,a);break;case 21:ia(e,t,a);break;case 22:$e=(n=$e)||a.memoizedState!==null,ia(e,t,a),$e=n;break;default:ia(e,t,a)}}function Uu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Kn(e)}catch(a){ze(t,t.return,a)}}}function Yu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Kn(e)}catch(a){ze(t,t.return,a)}}function sm(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Mu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Mu),t;default:throw Error(c(435,e.tag))}}function Zi(e,t){var a=sm(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var i=gm.bind(null,e,n);n.then(i,i)}})}function pt(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n],s=e,r=t,d=r;e:for(;d!==null;){switch(d.tag){case 27:if(Oa(d.type)){Be=d.stateNode,ut=!1;break e}break;case 5:Be=d.stateNode,ut=!1;break e;case 3:case 4:Be=d.stateNode.containerInfo,ut=!0;break e}d=d.return}if(Be===null)throw Error(c(160));_u(s,r,i),Be=null,ut=!1,s=i.alternate,s!==null&&(s.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Bu(t,e),t=t.sibling}var Yt=null;function Bu(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:pt(t,e),ft(e),n&4&&(za(3,e,e.return),Cl(3,e),za(5,e,e.return));break;case 1:pt(t,e),ft(e),n&512&&($e||a===null||qt(a,a.return)),n&64&&la&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var i=Yt;if(pt(t,e),ft(e),n&512&&($e||a===null||qt(a,a.return)),n&4){var s=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,i=i.ownerDocument||i;t:switch(n){case"title":s=i.getElementsByTagName("title")[0],(!s||s[ll]||s[tt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=i.createElement(n),i.head.insertBefore(s,i.querySelector("head > title"))),it(s,n,a),s[tt]=e,Pe(s),n=s;break e;case"link":var r=Bp("link","href",i).get(n+(a.href||""));if(r){for(var d=0;d<r.length;d++)if(s=r[d],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(d,1);break t}}s=i.createElement(n),it(s,n,a),i.head.appendChild(s);break;case"meta":if(r=Bp("meta","content",i).get(n+(a.content||""))){for(d=0;d<r.length;d++)if(s=r[d],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(d,1);break t}}s=i.createElement(n),it(s,n,a),i.head.appendChild(s);break;default:throw Error(c(468,n))}s[tt]=e,Pe(s),n=s}e.stateNode=n}else Lp(i,e.type,e.stateNode);else e.stateNode=Yp(i,n,e.memoizedProps);else s!==n?(s===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):s.count--,n===null?Lp(i,e.type,e.stateNode):Yp(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&$r(e,e.memoizedProps,a.memoizedProps)}break;case 27:pt(t,e),ft(e),n&512&&($e||a===null||qt(a,a.return)),a!==null&&n&4&&$r(e,e.memoizedProps,a.memoizedProps);break;case 5:if(pt(t,e),ft(e),n&512&&($e||a===null||qt(a,a.return)),e.flags&32){i=e.stateNode;try{hn(i,"")}catch(ee){ze(e,e.return,ee)}}n&4&&e.stateNode!=null&&(i=e.memoizedProps,$r(e,i,a!==null?a.memoizedProps:i)),n&1024&&(Pr=!0);break;case 6:if(pt(t,e),ft(e),n&4){if(e.stateNode===null)throw Error(c(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch(ee){ze(e,e.return,ee)}}break;case 3:if(rs=null,i=Yt,Yt=is(t.containerInfo),pt(t,e),Yt=i,ft(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{Kn(t.containerInfo)}catch(ee){ze(e,e.return,ee)}Pr&&(Pr=!1,Lu(e));break;case 4:n=Yt,Yt=is(e.stateNode.containerInfo),pt(t,e),ft(e),Yt=n;break;case 12:pt(t,e),ft(e);break;case 31:pt(t,e),ft(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Zi(e,n)));break;case 13:pt(t,e),ft(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Ji=Ze()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Zi(e,n)));break;case 22:i=e.memoizedState!==null;var b=a!==null&&a.memoizedState!==null,A=la,Y=$e;if(la=A||i,$e=Y||b,pt(t,e),$e=Y,la=A,ft(e),n&8192)e:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(a===null||b||la||$e||an(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){b=a=t;try{if(s=b.stateNode,i)r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{d=b.stateNode;var H=b.memoizedProps.style,T=H!=null&&H.hasOwnProperty("display")?H.display:null;d.style.display=T==null||typeof T=="boolean"?"":(""+T).trim()}}catch(ee){ze(b,b.return,ee)}}}else if(t.tag===6){if(a===null){b=t;try{b.stateNode.nodeValue=i?"":b.memoizedProps}catch(ee){ze(b,b.return,ee)}}}else if(t.tag===18){if(a===null){b=t;try{var D=b.stateNode;i?Ap(D,!0):Ap(b.stateNode,!1)}catch(ee){ze(b,b.return,ee)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Zi(e,a))));break;case 19:pt(t,e),ft(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Zi(e,n)));break;case 30:break;case 21:break;default:pt(t,e),ft(e)}}function ft(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(Cu(n)){a=n;break}n=n.return}if(a==null)throw Error(c(160));switch(a.tag){case 27:var i=a.stateNode,s=Fr(e);Qi(e,s,i);break;case 5:var r=a.stateNode;a.flags&32&&(hn(r,""),a.flags&=-33);var d=Fr(e);Qi(e,d,r);break;case 3:case 4:var b=a.stateNode.containerInfo,A=Fr(e);Wr(e,A,b);break;default:throw Error(c(161))}}catch(Y){ze(e,e.return,Y)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Lu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Lu(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function sa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Ou(e,t.alternate,t),t=t.sibling}function an(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:za(4,t,t.return),an(t);break;case 1:qt(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&Au(t,t.return,a),an(t);break;case 27:Hl(t.stateNode);case 26:case 5:qt(t,t.return),an(t);break;case 22:t.memoizedState===null&&an(t);break;case 30:an(t);break;default:an(t)}e=e.sibling}}function ra(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,i=e,s=t,r=s.flags;switch(s.tag){case 0:case 11:case 15:ra(i,s,a),Cl(4,s);break;case 1:if(ra(i,s,a),n=s,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(A){ze(n,n.return,A)}if(n=s,i=n.updateQueue,i!==null){var d=n.stateNode;try{var b=i.shared.hiddenCallbacks;if(b!==null)for(i.shared.hiddenCallbacks=null,i=0;i<b.length;i++)xd(b[i],d)}catch(A){ze(n,n.return,A)}}a&&r&64&&Eu(s),Rl(s,s.return);break;case 27:Ru(s);case 26:case 5:ra(i,s,a),a&&n===null&&r&4&&Tu(s),Rl(s,s.return);break;case 12:ra(i,s,a);break;case 31:ra(i,s,a),a&&r&4&&Uu(i,s);break;case 13:ra(i,s,a),a&&r&4&&Yu(i,s);break;case 22:s.memoizedState===null&&ra(i,s,a),Rl(s,s.return);break;case 30:break;default:ra(i,s,a)}t=t.sibling}}function Ir(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&hl(a))}function eo(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&hl(e))}function Bt(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Hu(e,t,a,n),t=t.sibling}function Hu(e,t,a,n){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Bt(e,t,a,n),i&2048&&Cl(9,t);break;case 1:Bt(e,t,a,n);break;case 3:Bt(e,t,a,n),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&hl(e)));break;case 12:if(i&2048){Bt(e,t,a,n),e=t.stateNode;try{var s=t.memoizedProps,r=s.id,d=s.onPostCommit;typeof d=="function"&&d(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(b){ze(t,t.return,b)}}else Bt(e,t,a,n);break;case 31:Bt(e,t,a,n);break;case 13:Bt(e,t,a,n);break;case 23:break;case 22:s=t.stateNode,r=t.alternate,t.memoizedState!==null?s._visibility&2?Bt(e,t,a,n):Ml(e,t):s._visibility&2?Bt(e,t,a,n):(s._visibility|=2,Yn(e,t,a,n,(t.subtreeFlags&10256)!==0||!1)),i&2048&&Ir(r,t);break;case 24:Bt(e,t,a,n),i&2048&&eo(t.alternate,t);break;default:Bt(e,t,a,n)}}function Yn(e,t,a,n,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var s=e,r=t,d=a,b=n,A=r.flags;switch(r.tag){case 0:case 11:case 15:Yn(s,r,d,b,i),Cl(8,r);break;case 23:break;case 22:var Y=r.stateNode;r.memoizedState!==null?Y._visibility&2?Yn(s,r,d,b,i):Ml(s,r):(Y._visibility|=2,Yn(s,r,d,b,i)),i&&A&2048&&Ir(r.alternate,r);break;case 24:Yn(s,r,d,b,i),i&&A&2048&&eo(r.alternate,r);break;default:Yn(s,r,d,b,i)}t=t.sibling}}function Ml(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,i=n.flags;switch(n.tag){case 22:Ml(a,n),i&2048&&Ir(n.alternate,n);break;case 24:Ml(a,n),i&2048&&eo(n.alternate,n);break;default:Ml(a,n)}t=t.sibling}}var Ol=8192;function Bn(e,t,a){if(e.subtreeFlags&Ol)for(e=e.child;e!==null;)qu(e,t,a),e=e.sibling}function qu(e,t,a){switch(e.tag){case 26:Bn(e,t,a),e.flags&Ol&&e.memoizedState!==null&&Vm(a,Yt,e.memoizedState,e.memoizedProps);break;case 5:Bn(e,t,a);break;case 3:case 4:var n=Yt;Yt=is(e.stateNode.containerInfo),Bn(e,t,a),Yt=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=Ol,Ol=16777216,Bn(e,t,a),Ol=n):Bn(e,t,a));break;default:Bn(e,t,a)}}function Gu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Dl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];Ie=n,Qu(n,e)}Gu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Xu(e),e=e.sibling}function Xu(e){switch(e.tag){case 0:case 11:case 15:Dl(e),e.flags&2048&&za(9,e,e.return);break;case 3:Dl(e);break;case 12:Dl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Vi(e)):Dl(e);break;default:Dl(e)}}function Vi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];Ie=n,Qu(n,e)}Gu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:za(8,t,t.return),Vi(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Vi(t));break;default:Vi(t)}e=e.sibling}}function Qu(e,t){for(;Ie!==null;){var a=Ie;switch(a.tag){case 0:case 11:case 15:za(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:hl(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Ie=n;else e:for(a=e;Ie!==null;){n=Ie;var i=n.sibling,s=n.return;if(Du(n),n===a){Ie=null;break e}if(i!==null){i.return=s,Ie=i;break e}Ie=s}}}var rm={getCacheForType:function(e){var t=nt(Ve),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return nt(Ve).controller.signal}},om=typeof WeakMap=="function"?WeakMap:Map,Ne=0,Me=null,ge=null,he=0,Se=0,kt=null,Ea=!1,Ln=!1,to=!1,oa=0,qe=0,Aa=0,nn=0,ao=0,wt=0,Hn=0,_l=null,mt=null,no=!1,Ji=0,Zu=0,Ki=1/0,$i=null,Ta=null,Fe=0,Ca=null,qn=null,ca=0,lo=0,io=null,Vu=null,Ul=0,so=null;function Nt(){return(Ne&2)!==0&&he!==0?he&-he:M.T!==null?fo():oc()}function Ju(){if(wt===0)if((he&536870912)===0||ye){var e=ni;ni<<=1,(ni&3932160)===0&&(ni=262144),wt=e}else wt=536870912;return e=yt.current,e!==null&&(e.flags|=32),wt}function gt(e,t,a){(e===Me&&(Se===2||Se===9)||e.cancelPendingCommit!==null)&&(Gn(e,0),Ra(e,he,wt,!1)),nl(e,a),((Ne&2)===0||e!==Me)&&(e===Me&&((Ne&2)===0&&(nn|=a),qe===4&&Ra(e,he,wt,!1)),Gt(e))}function Ku(e,t,a){if((Ne&6)!==0)throw Error(c(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||al(e,t),i=n?um(e,t):oo(e,t,!0),s=n;do{if(i===0){Ln&&!n&&Ra(e,t,0,!1);break}else{if(a=e.current.alternate,s&&!cm(a)){i=oo(e,t,!1),s=!1;continue}if(i===2){if(s=t,e.errorRecoveryDisabledLanes&s)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var d=e;i=_l;var b=d.current.memoizedState.isDehydrated;if(b&&(Gn(d,r).flags|=256),r=oo(d,r,!1),r!==2){if(to&&!b){d.errorRecoveryDisabledLanes|=s,nn|=s,i=4;break e}s=mt,mt=i,s!==null&&(mt===null?mt=s:mt.push.apply(mt,s))}i=r}if(s=!1,i!==2)continue}}if(i===1){Gn(e,0),Ra(e,t,0,!0);break}e:{switch(n=e,s=i,s){case 0:case 1:throw Error(c(345));case 4:if((t&4194048)!==t)break;case 6:Ra(n,t,wt,!Ea);break e;case 2:mt=null;break;case 3:case 5:break;default:throw Error(c(329))}if((t&62914560)===t&&(i=Ji+300-Ze(),10<i)){if(Ra(n,t,wt,!Ea),ii(n,0,!0)!==0)break e;ca=t,n.timeoutHandle=Sp($u.bind(null,n,a,mt,$i,no,t,wt,nn,Hn,Ea,s,"Throttled",-0,0),i);break e}$u(n,a,mt,$i,no,t,wt,nn,Hn,Ea,s,null,-0,0)}}break}while(!0);Gt(e)}function $u(e,t,a,n,i,s,r,d,b,A,Y,H,T,D){if(e.timeoutHandle=-1,H=t.subtreeFlags,H&8192||(H&16785408)===16785408){H={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Kt},qu(t,s,H);var ee=(s&62914560)===s?Ji-Ze():(s&4194048)===s?Zu-Ze():0;if(ee=Jm(H,ee),ee!==null){ca=s,e.cancelPendingCommit=ee(np.bind(null,e,t,s,a,n,i,r,d,b,Y,H,null,T,D)),Ra(e,s,r,!A);return}}np(e,t,s,a,n,i,r,d,b)}function cm(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],s=i.getSnapshot;i=i.value;try{if(!bt(s(),i))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ra(e,t,a,n){t&=~ao,t&=~nn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var i=t;0<i;){var s=31-ht(i),r=1<<s;n[s]=-1,i&=~r}a!==0&&ic(e,a,t)}function Fi(){return(Ne&6)===0?(Yl(0),!1):!0}function ro(){if(ge!==null){if(Se===0)var e=ge.return;else e=ge,Pt=Ka=null,wr(e),Mn=null,vl=0,e=ge;for(;e!==null;)zu(e.alternate,e),e=e.return;ge=null}}function Gn(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,Tm(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ca=0,ro(),Me=e,ge=a=Ft(e.current,null),he=t,Se=0,kt=null,Ea=!1,Ln=al(e,t),to=!1,Hn=wt=ao=nn=Aa=qe=0,mt=_l=null,no=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-ht(n),s=1<<i;t|=e[i],n&=~s}return oa=t,hi(),a}function Fu(e,t){pe=null,M.H=El,t===Rn||t===Si?(t=pd(),Se=3):t===ur?(t=pd(),Se=4):Se=t===Lr?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,kt=t,ge===null&&(qe=1,Li(e,At(t,e.current)))}function Wu(){var e=yt.current;return e===null?!0:(he&4194048)===he?Mt===null:(he&62914560)===he||(he&536870912)!==0?e===Mt:!1}function Pu(){var e=M.H;return M.H=El,e===null?El:e}function Iu(){var e=M.A;return M.A=rm,e}function Wi(){qe=4,Ea||(he&4194048)!==he&&yt.current!==null||(Ln=!0),(Aa&134217727)===0&&(nn&134217727)===0||Me===null||Ra(Me,he,wt,!1)}function oo(e,t,a){var n=Ne;Ne|=2;var i=Pu(),s=Iu();(Me!==e||he!==t)&&($i=null,Gn(e,t)),t=!1;var r=qe;e:do try{if(Se!==0&&ge!==null){var d=ge,b=kt;switch(Se){case 8:ro(),r=6;break e;case 3:case 2:case 9:case 6:yt.current===null&&(t=!0);var A=Se;if(Se=0,kt=null,Xn(e,d,b,A),a&&Ln){r=0;break e}break;default:A=Se,Se=0,kt=null,Xn(e,d,b,A)}}dm(),r=qe;break}catch(Y){Fu(e,Y)}while(!0);return t&&e.shellSuspendCounter++,Pt=Ka=null,Ne=n,M.H=i,M.A=s,ge===null&&(Me=null,he=0,hi()),r}function dm(){for(;ge!==null;)ep(ge)}function um(e,t){var a=Ne;Ne|=2;var n=Pu(),i=Iu();Me!==e||he!==t?($i=null,Ki=Ze()+500,Gn(e,t)):Ln=al(e,t);e:do try{if(Se!==0&&ge!==null){t=ge;var s=kt;t:switch(Se){case 1:Se=0,kt=null,Xn(e,t,s,1);break;case 2:case 9:if(dd(s)){Se=0,kt=null,tp(t);break}t=function(){Se!==2&&Se!==9||Me!==e||(Se=7),Gt(e)},s.then(t,t);break e;case 3:Se=7;break e;case 4:Se=5;break e;case 7:dd(s)?(Se=0,kt=null,tp(t)):(Se=0,kt=null,Xn(e,t,s,7));break;case 5:var r=null;switch(ge.tag){case 26:r=ge.memoizedState;case 5:case 27:var d=ge;if(r?Hp(r):d.stateNode.complete){Se=0,kt=null;var b=d.sibling;if(b!==null)ge=b;else{var A=d.return;A!==null?(ge=A,Pi(A)):ge=null}break t}}Se=0,kt=null,Xn(e,t,s,5);break;case 6:Se=0,kt=null,Xn(e,t,s,6);break;case 8:ro(),qe=6;break e;default:throw Error(c(462))}}pm();break}catch(Y){Fu(e,Y)}while(!0);return Pt=Ka=null,M.H=n,M.A=i,Ne=a,ge!==null?0:(Me=null,he=0,hi(),qe)}function pm(){for(;ge!==null&&!st();)ep(ge)}function ep(e){var t=Nu(e.alternate,e,oa);e.memoizedProps=e.pendingProps,t===null?Pi(e):ge=t}function tp(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=bu(a,t,t.pendingProps,t.type,void 0,he);break;case 11:t=bu(a,t,t.pendingProps,t.type.render,t.ref,he);break;case 5:wr(t);default:zu(a,t),t=ge=Ic(t,oa),t=Nu(a,t,oa)}e.memoizedProps=e.pendingProps,t===null?Pi(e):ge=t}function Xn(e,t,a,n){Pt=Ka=null,wr(t),Mn=null,vl=0;var i=t.return;try{if(em(e,i,t,a,he)){qe=1,Li(e,At(a,e.current)),ge=null;return}}catch(s){if(i!==null)throw ge=i,s;qe=1,Li(e,At(a,e.current)),ge=null;return}t.flags&32768?(ye||n===1?e=!0:Ln||(he&536870912)!==0?e=!1:(Ea=e=!0,(n===2||n===9||n===3||n===6)&&(n=yt.current,n!==null&&n.tag===13&&(n.flags|=16384))),ap(t,e)):Pi(t)}function Pi(e){var t=e;do{if((t.flags&32768)!==0){ap(t,Ea);return}e=t.return;var a=nm(t.alternate,t,oa);if(a!==null){ge=a;return}if(t=t.sibling,t!==null){ge=t;return}ge=t=e}while(t!==null);qe===0&&(qe=5)}function ap(e,t){do{var a=lm(e.alternate,e);if(a!==null){a.flags&=32767,ge=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){ge=e;return}ge=e=a}while(e!==null);qe=6,ge=null}function np(e,t,a,n,i,s,r,d,b){e.cancelPendingCommit=null;do Ii();while(Fe!==0);if((Ne&6)!==0)throw Error(c(327));if(t!==null){if(t===e.current)throw Error(c(177));if(s=t.lanes|t.childLanes,s|=Fs,Zf(e,a,s,r,d,b),e===Me&&(ge=Me=null,he=0),qn=t,Ca=e,ca=a,lo=s,io=i,Vu=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,xm(dn,function(){return op(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=M.T,M.T=null,i=Z.p,Z.p=2,r=Ne,Ne|=4;try{im(e,t,a)}finally{Ne=r,Z.p=i,M.T=n}}Fe=1,lp(),ip(),sp()}}function lp(){if(Fe===1){Fe=0;var e=Ca,t=qn,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=M.T,M.T=null;var n=Z.p;Z.p=2;var i=Ne;Ne|=4;try{Bu(t,e);var s=jo,r=Qc(e.containerInfo),d=s.focusedElem,b=s.selectionRange;if(r!==d&&d&&d.ownerDocument&&Xc(d.ownerDocument.documentElement,d)){if(b!==null&&Zs(d)){var A=b.start,Y=b.end;if(Y===void 0&&(Y=A),"selectionStart"in d)d.selectionStart=A,d.selectionEnd=Math.min(Y,d.value.length);else{var H=d.ownerDocument||document,T=H&&H.defaultView||window;if(T.getSelection){var D=T.getSelection(),ee=d.textContent.length,ce=Math.min(b.start,ee),Ce=b.end===void 0?ce:Math.min(b.end,ee);!D.extend&&ce>Ce&&(r=Ce,Ce=ce,ce=r);var w=Gc(d,ce),j=Gc(d,Ce);if(w&&j&&(D.rangeCount!==1||D.anchorNode!==w.node||D.anchorOffset!==w.offset||D.focusNode!==j.node||D.focusOffset!==j.offset)){var E=H.createRange();E.setStart(w.node,w.offset),D.removeAllRanges(),ce>Ce?(D.addRange(E),D.extend(j.node,j.offset)):(E.setEnd(j.node,j.offset),D.addRange(E))}}}}for(H=[],D=d;D=D.parentNode;)D.nodeType===1&&H.push({element:D,left:D.scrollLeft,top:D.scrollTop});for(typeof d.focus=="function"&&d.focus(),d=0;d<H.length;d++){var B=H[d];B.element.scrollLeft=B.left,B.element.scrollTop=B.top}}us=!!yo,jo=yo=null}finally{Ne=i,Z.p=n,M.T=a}}e.current=t,Fe=2}}function ip(){if(Fe===2){Fe=0;var e=Ca,t=qn,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=M.T,M.T=null;var n=Z.p;Z.p=2;var i=Ne;Ne|=4;try{Ou(e,t.alternate,t)}finally{Ne=i,Z.p=n,M.T=a}}Fe=3}}function sp(){if(Fe===4||Fe===3){Fe=0,Vt();var e=Ca,t=qn,a=ca,n=Vu;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Fe=5:(Fe=0,qn=Ca=null,rp(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(Ta=null),zs(a),t=t.stateNode,xt&&typeof xt.onCommitFiberRoot=="function")try{xt.onCommitFiberRoot(tl,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=M.T,i=Z.p,Z.p=2,M.T=null;try{for(var s=e.onRecoverableError,r=0;r<n.length;r++){var d=n[r];s(d.value,{componentStack:d.stack})}}finally{M.T=t,Z.p=i}}(ca&3)!==0&&Ii(),Gt(e),i=e.pendingLanes,(a&261930)!==0&&(i&42)!==0?e===so?Ul++:(Ul=0,so=e):Ul=0,Yl(0)}}function rp(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,hl(t)))}function Ii(){return lp(),ip(),sp(),op()}function op(){if(Fe!==5)return!1;var e=Ca,t=lo;lo=0;var a=zs(ca),n=M.T,i=Z.p;try{Z.p=32>a?32:a,M.T=null,a=io,io=null;var s=Ca,r=ca;if(Fe=0,qn=Ca=null,ca=0,(Ne&6)!==0)throw Error(c(331));var d=Ne;if(Ne|=4,Xu(s.current),Hu(s,s.current,r,a),Ne=d,Yl(0,!1),xt&&typeof xt.onPostCommitFiberRoot=="function")try{xt.onPostCommitFiberRoot(tl,s)}catch{}return!0}finally{Z.p=i,M.T=n,rp(e,t)}}function cp(e,t,a){t=At(a,t),t=Br(e.stateNode,t,2),e=wa(e,t,2),e!==null&&(nl(e,2),Gt(e))}function ze(e,t,a){if(e.tag===3)cp(e,e,a);else for(;t!==null;){if(t.tag===3){cp(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ta===null||!Ta.has(n))){e=At(a,e),a=du(2),n=wa(t,a,2),n!==null&&(uu(a,n,t,e),nl(n,2),Gt(n));break}}t=t.return}}function co(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new om;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(a)||(to=!0,i.add(a),e=fm.bind(null,e,t,a),t.then(e,e))}function fm(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Me===e&&(he&a)===a&&(qe===4||qe===3&&(he&62914560)===he&&300>Ze()-Ji?(Ne&2)===0&&Gn(e,0):ao|=a,Hn===he&&(Hn=0)),Gt(e)}function dp(e,t){t===0&&(t=lc()),e=Za(e,t),e!==null&&(nl(e,t),Gt(e))}function mm(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),dp(e,a)}function gm(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,i=e.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(c(314))}n!==null&&n.delete(t),dp(e,a)}function xm(e,t){return ve(e,t)}var es=null,Qn=null,uo=!1,ts=!1,po=!1,Ma=0;function Gt(e){e!==Qn&&e.next===null&&(Qn===null?es=Qn=e:Qn=Qn.next=e),ts=!0,uo||(uo=!0,bm())}function Yl(e,t){if(!po&&ts){po=!0;do for(var a=!1,n=es;n!==null;){if(e!==0){var i=n.pendingLanes;if(i===0)var s=0;else{var r=n.suspendedLanes,d=n.pingedLanes;s=(1<<31-ht(42|e)+1)-1,s&=i&~(r&~d),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(a=!0,mp(n,s))}else s=he,s=ii(n,n===Me?s:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(s&3)===0||al(n,s)||(a=!0,mp(n,s));n=n.next}while(a);po=!1}}function hm(){up()}function up(){ts=uo=!1;var e=0;Ma!==0&&Am()&&(e=Ma);for(var t=Ze(),a=null,n=es;n!==null;){var i=n.next,s=pp(n,t);s===0?(n.next=null,a===null?es=i:a.next=i,i===null&&(Qn=a)):(a=n,(e!==0||(s&3)!==0)&&(ts=!0)),n=i}Fe!==0&&Fe!==5||Yl(e),Ma!==0&&(Ma=0)}function pp(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,i=e.expirationTimes,s=e.pendingLanes&-62914561;0<s;){var r=31-ht(s),d=1<<r,b=i[r];b===-1?((d&a)===0||(d&n)!==0)&&(i[r]=Qf(d,t)):b<=t&&(e.expiredLanes|=d),s&=~d}if(t=Me,a=he,a=ii(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(Se===2||Se===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Ye(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||al(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&Ye(n),zs(a)){case 2:case 8:a=cn;break;case 32:a=dn;break;case 268435456:a=el;break;default:a=dn}return n=fp.bind(null,e),a=ve(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&Ye(n),e.callbackPriority=2,e.callbackNode=null,2}function fp(e,t){if(Fe!==0&&Fe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Ii()&&e.callbackNode!==a)return null;var n=he;return n=ii(e,e===Me?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Ku(e,n,t),pp(e,Ze()),e.callbackNode!=null&&e.callbackNode===a?fp.bind(null,e):null)}function mp(e,t){if(Ii())return null;Ku(e,t,!0)}function bm(){Cm(function(){(Ne&6)!==0?ve(on,hm):up()})}function fo(){if(Ma===0){var e=Tn;e===0&&(e=ai,ai<<=1,(ai&261888)===0&&(ai=256)),Ma=e}return Ma}function gp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ci(""+e)}function xp(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function vm(e,t,a,n,i){if(t==="submit"&&a&&a.stateNode===i){var s=gp((i[ct]||null).action),r=n.submitter;r&&(t=(t=r[ct]||null)?gp(t.formAction):r.getAttribute("formAction"),t!==null&&(s=t,r=null));var d=new fi("action","action",null,n,i);e.push({event:d,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Ma!==0){var b=r?xp(i,r):new FormData(i);Mr(a,{pending:!0,data:b,method:i.method,action:s},null,b)}}else typeof s=="function"&&(d.preventDefault(),b=r?xp(i,r):new FormData(i),Mr(a,{pending:!0,data:b,method:i.method,action:s},s,b))},currentTarget:i}]})}}for(var mo=0;mo<$s.length;mo++){var go=$s[mo],ym=go.toLowerCase(),jm=go[0].toUpperCase()+go.slice(1);Ut(ym,"on"+jm)}Ut(Jc,"onAnimationEnd"),Ut(Kc,"onAnimationIteration"),Ut($c,"onAnimationStart"),Ut("dblclick","onDoubleClick"),Ut("focusin","onFocus"),Ut("focusout","onBlur"),Ut(Y0,"onTransitionRun"),Ut(B0,"onTransitionStart"),Ut(L0,"onTransitionCancel"),Ut(Fc,"onTransitionEnd"),gn("onMouseEnter",["mouseout","mouseover"]),gn("onMouseLeave",["mouseout","mouseover"]),gn("onPointerEnter",["pointerout","pointerover"]),gn("onPointerLeave",["pointerout","pointerover"]),qa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),qa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),qa("onBeforeInput",["compositionend","keypress","textInput","paste"]),qa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),qa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),qa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Bl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),km=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Bl));function hp(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],i=n.event;n=n.listeners;e:{var s=void 0;if(t)for(var r=n.length-1;0<=r;r--){var d=n[r],b=d.instance,A=d.currentTarget;if(d=d.listener,b!==s&&i.isPropagationStopped())break e;s=d,i.currentTarget=A;try{s(i)}catch(Y){xi(Y)}i.currentTarget=null,s=b}else for(r=0;r<n.length;r++){if(d=n[r],b=d.instance,A=d.currentTarget,d=d.listener,b!==s&&i.isPropagationStopped())break e;s=d,i.currentTarget=A;try{s(i)}catch(Y){xi(Y)}i.currentTarget=null,s=b}}}}function xe(e,t){var a=t[Es];a===void 0&&(a=t[Es]=new Set);var n=e+"__bubble";a.has(n)||(bp(t,e,2,!1),a.add(n))}function xo(e,t,a){var n=0;t&&(n|=4),bp(a,e,n,t)}var as="_reactListening"+Math.random().toString(36).slice(2);function ho(e){if(!e[as]){e[as]=!0,uc.forEach(function(a){a!=="selectionchange"&&(km.has(a)||xo(a,!1,e),xo(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[as]||(t[as]=!0,xo("selectionchange",!1,t))}}function bp(e,t,a,n){switch(Jp(t)){case 2:var i=Fm;break;case 8:i=Wm;break;default:i=Mo}a=i.bind(null,t,a,e),i=void 0,!Us||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?e.addEventListener(t,a,{capture:!0,passive:i}):e.addEventListener(t,a,!0):i!==void 0?e.addEventListener(t,a,{passive:i}):e.addEventListener(t,a,!1)}function bo(e,t,a,n,i){var s=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var d=n.stateNode.containerInfo;if(d===i)break;if(r===4)for(r=n.return;r!==null;){var b=r.tag;if((b===3||b===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;d!==null;){if(r=pn(d),r===null)return;if(b=r.tag,b===5||b===6||b===26||b===27){n=s=r;continue e}d=d.parentNode}}n=n.return}wc(function(){var A=s,Y=Ds(a),H=[];e:{var T=Wc.get(e);if(T!==void 0){var D=fi,ee=e;switch(e){case"keypress":if(ui(a)===0)break e;case"keydown":case"keyup":D=g0;break;case"focusin":ee="focus",D=Hs;break;case"focusout":ee="blur",D=Hs;break;case"beforeblur":case"afterblur":D=Hs;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":D=zc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":D=n0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":D=b0;break;case Jc:case Kc:case $c:D=s0;break;case Fc:D=y0;break;case"scroll":case"scrollend":D=t0;break;case"wheel":D=k0;break;case"copy":case"cut":case"paste":D=o0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":D=Ac;break;case"toggle":case"beforetoggle":D=N0}var ce=(t&4)!==0,Ce=!ce&&(e==="scroll"||e==="scrollend"),w=ce?T!==null?T+"Capture":null:T;ce=[];for(var j=A,E;j!==null;){var B=j;if(E=B.stateNode,B=B.tag,B!==5&&B!==26&&B!==27||E===null||w===null||(B=sl(j,w),B!=null&&ce.push(Ll(j,B,E))),Ce)break;j=j.return}0<ce.length&&(T=new D(T,ee,null,a,Y),H.push({event:T,listeners:ce}))}}if((t&7)===0){e:{if(T=e==="mouseover"||e==="pointerover",D=e==="mouseout"||e==="pointerout",T&&a!==Os&&(ee=a.relatedTarget||a.fromElement)&&(pn(ee)||ee[un]))break e;if((D||T)&&(T=Y.window===Y?Y:(T=Y.ownerDocument)?T.defaultView||T.parentWindow:window,D?(ee=a.relatedTarget||a.toElement,D=A,ee=ee?pn(ee):null,ee!==null&&(Ce=g(ee),ce=ee.tag,ee!==Ce||ce!==5&&ce!==27&&ce!==6)&&(ee=null)):(D=null,ee=A),D!==ee)){if(ce=zc,B="onMouseLeave",w="onMouseEnter",j="mouse",(e==="pointerout"||e==="pointerover")&&(ce=Ac,B="onPointerLeave",w="onPointerEnter",j="pointer"),Ce=D==null?T:il(D),E=ee==null?T:il(ee),T=new ce(B,j+"leave",D,a,Y),T.target=Ce,T.relatedTarget=E,B=null,pn(Y)===A&&(ce=new ce(w,j+"enter",ee,a,Y),ce.target=E,ce.relatedTarget=Ce,B=ce),Ce=B,D&&ee)t:{for(ce=wm,w=D,j=ee,E=0,B=w;B;B=ce(B))E++;B=0;for(var se=j;se;se=ce(se))B++;for(;0<E-B;)w=ce(w),E--;for(;0<B-E;)j=ce(j),B--;for(;E--;){if(w===j||j!==null&&w===j.alternate){ce=w;break t}w=ce(w),j=ce(j)}ce=null}else ce=null;D!==null&&vp(H,T,D,ce,!1),ee!==null&&Ce!==null&&vp(H,Ce,ee,ce,!0)}}e:{if(T=A?il(A):window,D=T.nodeName&&T.nodeName.toLowerCase(),D==="select"||D==="input"&&T.type==="file")var ke=Uc;else if(Dc(T))if(Yc)ke=D0;else{ke=M0;var te=R0}else D=T.nodeName,!D||D.toLowerCase()!=="input"||T.type!=="checkbox"&&T.type!=="radio"?A&&Ms(A.elementType)&&(ke=Uc):ke=O0;if(ke&&(ke=ke(e,A))){_c(H,ke,a,Y);break e}te&&te(e,T,A),e==="focusout"&&A&&T.type==="number"&&A.memoizedProps.value!=null&&Rs(T,"number",T.value)}switch(te=A?il(A):window,e){case"focusin":(Dc(te)||te.contentEditable==="true")&&(jn=te,Vs=A,ml=null);break;case"focusout":ml=Vs=jn=null;break;case"mousedown":Js=!0;break;case"contextmenu":case"mouseup":case"dragend":Js=!1,Zc(H,a,Y);break;case"selectionchange":if(U0)break;case"keydown":case"keyup":Zc(H,a,Y)}var fe;if(Gs)e:{switch(e){case"compositionstart":var be="onCompositionStart";break e;case"compositionend":be="onCompositionEnd";break e;case"compositionupdate":be="onCompositionUpdate";break e}be=void 0}else yn?Mc(e,a)&&(be="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(be="onCompositionStart");be&&(Tc&&a.locale!=="ko"&&(yn||be!=="onCompositionStart"?be==="onCompositionEnd"&&yn&&(fe=Nc()):(xa=Y,Ys="value"in xa?xa.value:xa.textContent,yn=!0)),te=ns(A,be),0<te.length&&(be=new Ec(be,e,null,a,Y),H.push({event:be,listeners:te}),fe?be.data=fe:(fe=Oc(a),fe!==null&&(be.data=fe)))),(fe=z0?E0(e,a):A0(e,a))&&(be=ns(A,"onBeforeInput"),0<be.length&&(te=new Ec("onBeforeInput","beforeinput",null,a,Y),H.push({event:te,listeners:be}),te.data=fe)),vm(H,e,A,a,Y)}hp(H,t)})}function Ll(e,t,a){return{instance:e,listener:t,currentTarget:a}}function ns(e,t){for(var a=t+"Capture",n=[];e!==null;){var i=e,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=sl(e,a),i!=null&&n.unshift(Ll(e,i,s)),i=sl(e,t),i!=null&&n.push(Ll(e,i,s))),e.tag===3)return n;e=e.return}return[]}function wm(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function vp(e,t,a,n,i){for(var s=t._reactName,r=[];a!==null&&a!==n;){var d=a,b=d.alternate,A=d.stateNode;if(d=d.tag,b!==null&&b===n)break;d!==5&&d!==26&&d!==27||A===null||(b=A,i?(A=sl(a,s),A!=null&&r.unshift(Ll(a,A,b))):i||(A=sl(a,s),A!=null&&r.push(Ll(a,A,b)))),a=a.return}r.length!==0&&e.push({event:t,listeners:r})}var Nm=/\r\n?/g,Sm=/\u0000|\uFFFD/g;function yp(e){return(typeof e=="string"?e:""+e).replace(Nm,`
`).replace(Sm,"")}function jp(e,t){return t=yp(t),yp(e)===t}function Te(e,t,a,n,i,s){switch(a){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||hn(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&hn(e,""+n);break;case"className":ri(e,"class",n);break;case"tabIndex":ri(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":ri(e,a,n);break;case"style":jc(e,n,s);break;case"data":if(t!=="object"){ri(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=ci(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(a==="formAction"?(t!=="input"&&Te(e,t,"name",i.name,i,null),Te(e,t,"formEncType",i.formEncType,i,null),Te(e,t,"formMethod",i.formMethod,i,null),Te(e,t,"formTarget",i.formTarget,i,null)):(Te(e,t,"encType",i.encType,i,null),Te(e,t,"method",i.method,i,null),Te(e,t,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=ci(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=Kt);break;case"onScroll":n!=null&&xe("scroll",e);break;case"onScrollEnd":n!=null&&xe("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(c(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=ci(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":xe("beforetoggle",e),xe("toggle",e),si(e,"popover",n);break;case"xlinkActuate":Jt(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Jt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Jt(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Jt(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Jt(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Jt(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Jt(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Jt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Jt(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":si(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=If.get(a)||a,si(e,a,n))}}function vo(e,t,a,n,i,s){switch(a){case"style":jc(e,n,s);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(c(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"children":typeof n=="string"?hn(e,n):(typeof n=="number"||typeof n=="bigint")&&hn(e,""+n);break;case"onScroll":n!=null&&xe("scroll",e);break;case"onScrollEnd":n!=null&&xe("scrollend",e);break;case"onClick":n!=null&&(e.onclick=Kt);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!pc.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),t=a.slice(2,i?a.length-7:void 0),s=e[ct]||null,s=s!=null?s[a]:null,typeof s=="function"&&e.removeEventListener(t,s,i),typeof n=="function")){typeof s!="function"&&s!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,i);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):si(e,a,n)}}}function it(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",e),xe("load",e);var n=!1,i=!1,s;for(s in a)if(a.hasOwnProperty(s)){var r=a[s];if(r!=null)switch(s){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:Te(e,t,s,r,a,null)}}i&&Te(e,t,"srcSet",a.srcSet,a,null),n&&Te(e,t,"src",a.src,a,null);return;case"input":xe("invalid",e);var d=s=r=i=null,b=null,A=null;for(n in a)if(a.hasOwnProperty(n)){var Y=a[n];if(Y!=null)switch(n){case"name":i=Y;break;case"type":r=Y;break;case"checked":b=Y;break;case"defaultChecked":A=Y;break;case"value":s=Y;break;case"defaultValue":d=Y;break;case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(c(137,t));break;default:Te(e,t,n,Y,a,null)}}hc(e,s,d,b,A,r,i,!1);return;case"select":xe("invalid",e),n=r=s=null;for(i in a)if(a.hasOwnProperty(i)&&(d=a[i],d!=null))switch(i){case"value":s=d;break;case"defaultValue":r=d;break;case"multiple":n=d;default:Te(e,t,i,d,a,null)}t=s,a=r,e.multiple=!!n,t!=null?xn(e,!!n,t,!1):a!=null&&xn(e,!!n,a,!0);return;case"textarea":xe("invalid",e),s=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&(d=a[r],d!=null))switch(r){case"value":n=d;break;case"defaultValue":i=d;break;case"children":s=d;break;case"dangerouslySetInnerHTML":if(d!=null)throw Error(c(91));break;default:Te(e,t,r,d,a,null)}vc(e,n,i,s);return;case"option":for(b in a)if(a.hasOwnProperty(b)&&(n=a[b],n!=null))switch(b){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:Te(e,t,b,n,a,null)}return;case"dialog":xe("beforetoggle",e),xe("toggle",e),xe("cancel",e),xe("close",e);break;case"iframe":case"object":xe("load",e);break;case"video":case"audio":for(n=0;n<Bl.length;n++)xe(Bl[n],e);break;case"image":xe("error",e),xe("load",e);break;case"details":xe("toggle",e);break;case"embed":case"source":case"link":xe("error",e),xe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(A in a)if(a.hasOwnProperty(A)&&(n=a[A],n!=null))switch(A){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:Te(e,t,A,n,a,null)}return;default:if(Ms(t)){for(Y in a)a.hasOwnProperty(Y)&&(n=a[Y],n!==void 0&&vo(e,t,Y,n,a,void 0));return}}for(d in a)a.hasOwnProperty(d)&&(n=a[d],n!=null&&Te(e,t,d,n,a,null))}function zm(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,r=null,d=null,b=null,A=null,Y=null;for(D in a){var H=a[D];if(a.hasOwnProperty(D)&&H!=null)switch(D){case"checked":break;case"value":break;case"defaultValue":b=H;default:n.hasOwnProperty(D)||Te(e,t,D,null,n,H)}}for(var T in n){var D=n[T];if(H=a[T],n.hasOwnProperty(T)&&(D!=null||H!=null))switch(T){case"type":s=D;break;case"name":i=D;break;case"checked":A=D;break;case"defaultChecked":Y=D;break;case"value":r=D;break;case"defaultValue":d=D;break;case"children":case"dangerouslySetInnerHTML":if(D!=null)throw Error(c(137,t));break;default:D!==H&&Te(e,t,T,D,n,H)}}Cs(e,r,d,b,A,Y,s,i);return;case"select":D=r=d=T=null;for(s in a)if(b=a[s],a.hasOwnProperty(s)&&b!=null)switch(s){case"value":break;case"multiple":D=b;default:n.hasOwnProperty(s)||Te(e,t,s,null,n,b)}for(i in n)if(s=n[i],b=a[i],n.hasOwnProperty(i)&&(s!=null||b!=null))switch(i){case"value":T=s;break;case"defaultValue":d=s;break;case"multiple":r=s;default:s!==b&&Te(e,t,i,s,n,b)}t=d,a=r,n=D,T!=null?xn(e,!!a,T,!1):!!n!=!!a&&(t!=null?xn(e,!!a,t,!0):xn(e,!!a,a?[]:"",!1));return;case"textarea":D=T=null;for(d in a)if(i=a[d],a.hasOwnProperty(d)&&i!=null&&!n.hasOwnProperty(d))switch(d){case"value":break;case"children":break;default:Te(e,t,d,null,n,i)}for(r in n)if(i=n[r],s=a[r],n.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":T=i;break;case"defaultValue":D=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(c(91));break;default:i!==s&&Te(e,t,r,i,n,s)}bc(e,T,D);return;case"option":for(var ee in a)if(T=a[ee],a.hasOwnProperty(ee)&&T!=null&&!n.hasOwnProperty(ee))switch(ee){case"selected":e.selected=!1;break;default:Te(e,t,ee,null,n,T)}for(b in n)if(T=n[b],D=a[b],n.hasOwnProperty(b)&&T!==D&&(T!=null||D!=null))switch(b){case"selected":e.selected=T&&typeof T!="function"&&typeof T!="symbol";break;default:Te(e,t,b,T,n,D)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ce in a)T=a[ce],a.hasOwnProperty(ce)&&T!=null&&!n.hasOwnProperty(ce)&&Te(e,t,ce,null,n,T);for(A in n)if(T=n[A],D=a[A],n.hasOwnProperty(A)&&T!==D&&(T!=null||D!=null))switch(A){case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(c(137,t));break;default:Te(e,t,A,T,n,D)}return;default:if(Ms(t)){for(var Ce in a)T=a[Ce],a.hasOwnProperty(Ce)&&T!==void 0&&!n.hasOwnProperty(Ce)&&vo(e,t,Ce,void 0,n,T);for(Y in n)T=n[Y],D=a[Y],!n.hasOwnProperty(Y)||T===D||T===void 0&&D===void 0||vo(e,t,Y,T,n,D);return}}for(var w in a)T=a[w],a.hasOwnProperty(w)&&T!=null&&!n.hasOwnProperty(w)&&Te(e,t,w,null,n,T);for(H in n)T=n[H],D=a[H],!n.hasOwnProperty(H)||T===D||T==null&&D==null||Te(e,t,H,T,n,D)}function kp(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Em(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],s=i.transferSize,r=i.initiatorType,d=i.duration;if(s&&d&&kp(r)){for(r=0,d=i.responseEnd,n+=1;n<a.length;n++){var b=a[n],A=b.startTime;if(A>d)break;var Y=b.transferSize,H=b.initiatorType;Y&&kp(H)&&(b=b.responseEnd,r+=Y*(b<d?1:(d-A)/(b-A)))}if(--n,t+=8*(s+r)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var yo=null,jo=null;function ls(e){return e.nodeType===9?e:e.ownerDocument}function wp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Np(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function ko(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var wo=null;function Am(){var e=window.event;return e&&e.type==="popstate"?e===wo?!1:(wo=e,!0):(wo=null,!1)}var Sp=typeof setTimeout=="function"?setTimeout:void 0,Tm=typeof clearTimeout=="function"?clearTimeout:void 0,zp=typeof Promise=="function"?Promise:void 0,Cm=typeof queueMicrotask=="function"?queueMicrotask:typeof zp<"u"?function(e){return zp.resolve(null).then(e).catch(Rm)}:Sp;function Rm(e){setTimeout(function(){throw e})}function Oa(e){return e==="head"}function Ep(e,t){var a=t,n=0;do{var i=a.nextSibling;if(e.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(i),Kn(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Hl(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Hl(a);for(var s=a.firstChild;s;){var r=s.nextSibling,d=s.nodeName;s[ll]||d==="SCRIPT"||d==="STYLE"||d==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=r}}else a==="body"&&Hl(e.ownerDocument.body);a=i}while(a);Kn(t)}function Ap(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function No(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":No(a),As(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Mm(e,t,a,n){for(;e.nodeType===1;){var i=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[ll])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(s!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;if(e=Ot(e.nextSibling),e===null)break}return null}function Om(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ot(e.nextSibling),e===null))return null;return e}function Tp(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ot(e.nextSibling),e===null))return null;return e}function So(e){return e.data==="$?"||e.data==="$~"}function zo(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Dm(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Ot(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Eo=null;function Cp(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Ot(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Rp(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Mp(e,t,a){switch(t=ls(a),e){case"html":if(e=t.documentElement,!e)throw Error(c(452));return e;case"head":if(e=t.head,!e)throw Error(c(453));return e;case"body":if(e=t.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function Hl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);As(e)}var Dt=new Map,Op=new Set;function is(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var da=Z.d;Z.d={f:_m,r:Um,D:Ym,C:Bm,L:Lm,m:Hm,X:Gm,S:qm,M:Xm};function _m(){var e=da.f(),t=Fi();return e||t}function Um(e){var t=fn(e);t!==null&&t.tag===5&&t.type==="form"?Fd(t):da.r(e)}var Zn=typeof document>"u"?null:document;function Dp(e,t,a){var n=Zn;if(n&&typeof t=="string"&&t){var i=zt(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),Op.has(i)||(Op.add(i),e={rel:e,crossOrigin:a,href:t},n.querySelector(i)===null&&(t=n.createElement("link"),it(t,"link",e),Pe(t),n.head.appendChild(t)))}}function Ym(e){da.D(e),Dp("dns-prefetch",e,null)}function Bm(e,t){da.C(e,t),Dp("preconnect",e,t)}function Lm(e,t,a){da.L(e,t,a);var n=Zn;if(n&&e&&t){var i='link[rel="preload"][as="'+zt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+zt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+zt(a.imageSizes)+'"]')):i+='[href="'+zt(e)+'"]';var s=i;switch(t){case"style":s=Vn(e);break;case"script":s=Jn(e)}Dt.has(s)||(e=S({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Dt.set(s,e),n.querySelector(i)!==null||t==="style"&&n.querySelector(ql(s))||t==="script"&&n.querySelector(Gl(s))||(t=n.createElement("link"),it(t,"link",e),Pe(t),n.head.appendChild(t)))}}function Hm(e,t){da.m(e,t);var a=Zn;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+zt(n)+'"][href="'+zt(e)+'"]',s=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Jn(e)}if(!Dt.has(s)&&(e=S({rel:"modulepreload",href:e},t),Dt.set(s,e),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Gl(s)))return}n=a.createElement("link"),it(n,"link",e),Pe(n),a.head.appendChild(n)}}}function qm(e,t,a){da.S(e,t,a);var n=Zn;if(n&&e){var i=mn(n).hoistableStyles,s=Vn(e);t=t||"default";var r=i.get(s);if(!r){var d={loading:0,preload:null};if(r=n.querySelector(ql(s)))d.loading=5;else{e=S({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Dt.get(s))&&Ao(e,a);var b=r=n.createElement("link");Pe(b),it(b,"link",e),b._p=new Promise(function(A,Y){b.onload=A,b.onerror=Y}),b.addEventListener("load",function(){d.loading|=1}),b.addEventListener("error",function(){d.loading|=2}),d.loading|=4,ss(r,t,n)}r={type:"stylesheet",instance:r,count:1,state:d},i.set(s,r)}}}function Gm(e,t){da.X(e,t);var a=Zn;if(a&&e){var n=mn(a).hoistableScripts,i=Jn(e),s=n.get(i);s||(s=a.querySelector(Gl(i)),s||(e=S({src:e,async:!0},t),(t=Dt.get(i))&&To(e,t),s=a.createElement("script"),Pe(s),it(s,"link",e),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function Xm(e,t){da.M(e,t);var a=Zn;if(a&&e){var n=mn(a).hoistableScripts,i=Jn(e),s=n.get(i);s||(s=a.querySelector(Gl(i)),s||(e=S({src:e,async:!0,type:"module"},t),(t=Dt.get(i))&&To(e,t),s=a.createElement("script"),Pe(s),it(s,"link",e),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function _p(e,t,a,n){var i=(i=ae.current)?is(i):null;if(!i)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=Vn(a.href),a=mn(i).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Vn(a.href);var s=mn(i).hoistableStyles,r=s.get(e);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(e,r),(s=i.querySelector(ql(e)))&&!s._p&&(r.instance=s,r.state.loading=5),Dt.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Dt.set(e,a),s||Qm(i,e,a,r.state))),t&&n===null)throw Error(c(528,""));return r}if(t&&n!==null)throw Error(c(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Jn(a),a=mn(i).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function Vn(e){return'href="'+zt(e)+'"'}function ql(e){return'link[rel="stylesheet"]['+e+"]"}function Up(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function Qm(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),it(t,"link",a),Pe(t),e.head.appendChild(t))}function Jn(e){return'[src="'+zt(e)+'"]'}function Gl(e){return"script[async]"+e}function Yp(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+zt(a.href)+'"]');if(n)return t.instance=n,Pe(n),n;var i=S({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),Pe(n),it(n,"style",i),ss(n,a.precedence,e),t.instance=n;case"stylesheet":i=Vn(a.href);var s=e.querySelector(ql(i));if(s)return t.state.loading|=4,t.instance=s,Pe(s),s;n=Up(a),(i=Dt.get(i))&&Ao(n,i),s=(e.ownerDocument||e).createElement("link"),Pe(s);var r=s;return r._p=new Promise(function(d,b){r.onload=d,r.onerror=b}),it(s,"link",n),t.state.loading|=4,ss(s,a.precedence,e),t.instance=s;case"script":return s=Jn(a.src),(i=e.querySelector(Gl(s)))?(t.instance=i,Pe(i),i):(n=a,(i=Dt.get(s))&&(n=S({},a),To(n,i)),e=e.ownerDocument||e,i=e.createElement("script"),Pe(i),it(i,"link",n),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(c(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,ss(n,a.precedence,e));return t.instance}function ss(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,s=i,r=0;r<n.length;r++){var d=n[r];if(d.dataset.precedence===t)s=d;else if(s!==i)break}s?s.parentNode.insertBefore(e,s.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Ao(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function To(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var rs=null;function Bp(e,t,a){if(rs===null){var n=new Map,i=rs=new Map;i.set(a,n)}else i=rs,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),i=0;i<a.length;i++){var s=a[i];if(!(s[ll]||s[tt]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(t)||"";r=e+r;var d=n.get(r);d?d.push(s):n.set(r,[s])}}return n}function Lp(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Zm(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Hp(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Vm(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=Vn(n.href),s=t.querySelector(ql(i));if(s){t=s._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=os.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=s,Pe(s);return}s=t.ownerDocument||t,n=Up(n),(i=Dt.get(i))&&Ao(n,i),s=s.createElement("link"),Pe(s);var r=s;r._p=new Promise(function(d,b){r.onload=d,r.onerror=b}),it(s,"link",n),a.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=os.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var Co=0;function Jm(e,t){return e.stylesheets&&e.count===0&&ds(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&ds(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},6e4+t);0<e.imgBytes&&Co===0&&(Co=62500*Em());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ds(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>Co?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function os(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ds(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var cs=null;function ds(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,cs=new Map,t.forEach(Km,e),cs=null,os.call(e))}function Km(e,t){if(!(t.state.loading&4)){var a=cs.get(e);if(a)var n=a.get(null);else{a=new Map,cs.set(e,a);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var r=i[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),n=r)}n&&a.set(null,n)}i=t.instance,r=i.getAttribute("data-precedence"),s=a.get(r)||n,s===n&&a.set(null,i),a.set(r,i),this.count++,n=os.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),s?s.parentNode.insertBefore(i,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Xl={$$typeof:J,Provider:null,Consumer:null,_currentValue:O,_currentValue2:O,_threadCount:0};function $m(e,t,a,n,i,s,r,d,b){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ns(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ns(0),this.hiddenUpdates=Ns(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=b,this.incompleteTransitions=new Map}function qp(e,t,a,n,i,s,r,d,b,A,Y,H){return e=new $m(e,t,a,r,b,A,Y,H,d),t=1,s===!0&&(t|=24),s=vt(3,null,null,t),e.current=s,s.stateNode=e,t=or(),t.refCount++,e.pooledCache=t,t.refCount++,s.memoizedState={element:n,isDehydrated:a,cache:t},pr(s),e}function Gp(e){return e?(e=Nn,e):Nn}function Xp(e,t,a,n,i,s){i=Gp(i),n.context===null?n.context=i:n.pendingContext=i,n=ka(t),n.payload={element:a},s=s===void 0?null:s,s!==null&&(n.callback=s),a=wa(e,n,t),a!==null&&(gt(a,e,t),jl(a,e,t))}function Qp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Ro(e,t){Qp(e,t),(e=e.alternate)&&Qp(e,t)}function Zp(e){if(e.tag===13||e.tag===31){var t=Za(e,67108864);t!==null&&gt(t,e,67108864),Ro(e,67108864)}}function Vp(e){if(e.tag===13||e.tag===31){var t=Nt();t=Ss(t);var a=Za(e,t);a!==null&&gt(a,e,t),Ro(e,t)}}var us=!0;function Fm(e,t,a,n){var i=M.T;M.T=null;var s=Z.p;try{Z.p=2,Mo(e,t,a,n)}finally{Z.p=s,M.T=i}}function Wm(e,t,a,n){var i=M.T;M.T=null;var s=Z.p;try{Z.p=8,Mo(e,t,a,n)}finally{Z.p=s,M.T=i}}function Mo(e,t,a,n){if(us){var i=Oo(n);if(i===null)bo(e,t,n,ps,a),Kp(e,n);else if(Im(i,e,t,a,n))n.stopPropagation();else if(Kp(e,n),t&4&&-1<Pm.indexOf(e)){for(;i!==null;){var s=fn(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Ha(s.pendingLanes);if(r!==0){var d=s;for(d.pendingLanes|=2,d.entangledLanes|=2;r;){var b=1<<31-ht(r);d.entanglements[1]|=b,r&=~b}Gt(s),(Ne&6)===0&&(Ki=Ze()+500,Yl(0))}}break;case 31:case 13:d=Za(s,2),d!==null&&gt(d,s,2),Fi(),Ro(s,2)}if(s=Oo(n),s===null&&bo(e,t,n,ps,a),s===i)break;i=s}i!==null&&n.stopPropagation()}else bo(e,t,n,null,a)}}function Oo(e){return e=Ds(e),Do(e)}var ps=null;function Do(e){if(ps=null,e=pn(e),e!==null){var t=g(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=y(t),e!==null)return e;e=null}else if(a===31){if(e=k(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return ps=e,null}function Jp(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ac()){case on:return 2;case cn:return 8;case dn:case nc:return 32;case el:return 268435456;default:return 32}default:return 32}}var _o=!1,Da=null,_a=null,Ua=null,Ql=new Map,Zl=new Map,Ya=[],Pm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Kp(e,t){switch(e){case"focusin":case"focusout":Da=null;break;case"dragenter":case"dragleave":_a=null;break;case"mouseover":case"mouseout":Ua=null;break;case"pointerover":case"pointerout":Ql.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zl.delete(t.pointerId)}}function Vl(e,t,a,n,i,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:s,targetContainers:[i]},t!==null&&(t=fn(t),t!==null&&Zp(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Im(e,t,a,n,i){switch(t){case"focusin":return Da=Vl(Da,e,t,a,n,i),!0;case"dragenter":return _a=Vl(_a,e,t,a,n,i),!0;case"mouseover":return Ua=Vl(Ua,e,t,a,n,i),!0;case"pointerover":var s=i.pointerId;return Ql.set(s,Vl(Ql.get(s)||null,e,t,a,n,i)),!0;case"gotpointercapture":return s=i.pointerId,Zl.set(s,Vl(Zl.get(s)||null,e,t,a,n,i)),!0}return!1}function $p(e){var t=pn(e.target);if(t!==null){var a=g(t);if(a!==null){if(t=a.tag,t===13){if(t=y(a),t!==null){e.blockedOn=t,cc(e.priority,function(){Vp(a)});return}}else if(t===31){if(t=k(a),t!==null){e.blockedOn=t,cc(e.priority,function(){Vp(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function fs(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Oo(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Os=n,a.target.dispatchEvent(n),Os=null}else return t=fn(a),t!==null&&Zp(t),e.blockedOn=a,!1;t.shift()}return!0}function Fp(e,t,a){fs(e)&&a.delete(t)}function eg(){_o=!1,Da!==null&&fs(Da)&&(Da=null),_a!==null&&fs(_a)&&(_a=null),Ua!==null&&fs(Ua)&&(Ua=null),Ql.forEach(Fp),Zl.forEach(Fp)}function ms(e,t){e.blockedOn===t&&(e.blockedOn=null,_o||(_o=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,eg)))}var gs=null;function Wp(e){gs!==e&&(gs=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){gs===e&&(gs=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],i=e[t+2];if(typeof n!="function"){if(Do(n||a)===null)continue;break}var s=fn(a);s!==null&&(e.splice(t,3),t-=3,Mr(s,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function Kn(e){function t(b){return ms(b,e)}Da!==null&&ms(Da,e),_a!==null&&ms(_a,e),Ua!==null&&ms(Ua,e),Ql.forEach(t),Zl.forEach(t);for(var a=0;a<Ya.length;a++){var n=Ya[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Ya.length&&(a=Ya[0],a.blockedOn===null);)$p(a),a.blockedOn===null&&Ya.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],s=a[n+1],r=i[ct]||null;if(typeof s=="function")r||Wp(a);else if(r){var d=null;if(s&&s.hasAttribute("formAction")){if(i=s,r=s[ct]||null)d=r.formAction;else if(Do(i)!==null)continue}else d=r.action;typeof d=="function"?a[n+1]=d:(a.splice(n,3),n-=3),Wp(a)}}}function Pp(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function Uo(e){this._internalRoot=e}xs.prototype.render=Uo.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));var a=t.current,n=Nt();Xp(a,n,e,t,null,null)},xs.prototype.unmount=Uo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Xp(e.current,2,null,e,null,null),Fi(),t[un]=null}};function xs(e){this._internalRoot=e}xs.prototype.unstable_scheduleHydration=function(e){if(e){var t=oc();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Ya.length&&t!==0&&t<Ya[a].priority;a++);Ya.splice(a,0,e),a===0&&$p(e)}};var Ip=u.version;if(Ip!=="19.2.0")throw Error(c(527,Ip,"19.2.0"));Z.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=h(t),e=e!==null?N(e):null,e=e===null?null:e.stateNode,e};var tg={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:M,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var hs=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!hs.isDisabled&&hs.supportsFiber)try{tl=hs.inject(tg),xt=hs}catch{}}return Kl.createRoot=function(e,t){if(!x(e))throw Error(c(299));var a=!1,n="",i=su,s=ru,r=ou;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=qp(e,1,!1,null,null,a,n,null,i,s,r,Pp),e[un]=t.current,ho(e),new Uo(t)},Kl.hydrateRoot=function(e,t,a){if(!x(e))throw Error(c(299));var n=!1,i="",s=su,r=ru,d=ou,b=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(d=a.onRecoverableError),a.formState!==void 0&&(b=a.formState)),t=qp(e,1,!0,t,a??null,n,i,b,s,r,d,Pp),t.context=Gp(null),a=t.current,n=Nt(),n=Ss(n),i=ka(n),i.callback=null,wa(a,i,n),a=n,t.current.lanes=a,nl(t,a),Gt(t),e[un]=t.current,ho(e),new xs(t)},Kl.version="19.2.0",Kl}var df;function ug(){if(df)return Lo.exports;df=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(u){console.error(u)}}return o(),Lo.exports=dg(),Lo.exports}var pg=ug();/**
 * react-router v7.9.5
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var uf="popstate";function fg(o={}){function u(x,g){let{pathname:y="/",search:k="",hash:v=""}=sn(x.location.hash.substring(1));return!y.startsWith("/")&&!y.startsWith(".")&&(y="/"+y),Jo("",{pathname:y,search:k,hash:v},g.state&&g.state.usr||null,g.state&&g.state.key||"default")}function p(x,g){let y=x.document.querySelector("base"),k="";if(y&&y.getAttribute("href")){let v=x.location.href,h=v.indexOf("#");k=h===-1?v:v.slice(0,h)}return k+"#"+(typeof g=="string"?g:Wl(g))}function c(x,g){_t(x.pathname.charAt(0)==="/",`relative pathnames are not supported in hash history.push(${JSON.stringify(g)})`)}return gg(u,p,c,o)}function Le(o,u){if(o===!1||o===null||typeof o>"u")throw new Error(u)}function _t(o,u){if(!o){typeof console<"u"&&console.warn(u);try{throw new Error(u)}catch{}}}function mg(){return Math.random().toString(36).substring(2,10)}function pf(o,u){return{usr:o.state,key:o.key,idx:u}}function Jo(o,u,p=null,c){return{pathname:typeof o=="string"?o:o.pathname,search:"",hash:"",...typeof u=="string"?sn(u):u,state:p,key:u&&u.key||c||mg()}}function Wl({pathname:o="/",search:u="",hash:p=""}){return u&&u!=="?"&&(o+=u.charAt(0)==="?"?u:"?"+u),p&&p!=="#"&&(o+=p.charAt(0)==="#"?p:"#"+p),o}function sn(o){let u={};if(o){let p=o.indexOf("#");p>=0&&(u.hash=o.substring(p),o=o.substring(0,p));let c=o.indexOf("?");c>=0&&(u.search=o.substring(c),o=o.substring(0,c)),o&&(u.pathname=o)}return u}function gg(o,u,p,c={}){let{window:x=document.defaultView,v5Compat:g=!1}=c,y=x.history,k="POP",v=null,h=N();h==null&&(h=0,y.replaceState({...y.state,idx:h},""));function N(){return(y.state||{idx:null}).idx}function S(){k="POP";let C=N(),R=C==null?null:C-h;h=C,v&&v({action:k,location:G.location,delta:R})}function U(C,R){k="PUSH";let X=Jo(G.location,C,R);p&&p(X,C),h=N()+1;let J=pf(X,h),ne=G.createHref(X);try{y.pushState(J,"",ne)}catch(F){if(F instanceof DOMException&&F.name==="DataCloneError")throw F;x.location.assign(ne)}g&&v&&v({action:k,location:G.location,delta:1})}function q(C,R){k="REPLACE";let X=Jo(G.location,C,R);p&&p(X,C),h=N();let J=pf(X,h),ne=G.createHref(X);y.replaceState(J,"",ne),g&&v&&v({action:k,location:G.location,delta:0})}function V(C){return xg(C)}let G={get action(){return k},get location(){return o(x,y)},listen(C){if(v)throw new Error("A history only accepts one active listener");return x.addEventListener(uf,S),v=C,()=>{x.removeEventListener(uf,S),v=null}},createHref(C){return u(x,C)},createURL:V,encodeLocation(C){let R=V(C);return{pathname:R.pathname,search:R.search,hash:R.hash}},push:U,replace:q,go(C){return y.go(C)}};return G}function xg(o,u=!1){let p="http://localhost";typeof window<"u"&&(p=window.location.origin!=="null"?window.location.origin:window.location.href),Le(p,"No window.location.(origin|href) available to create URL");let c=typeof o=="string"?o:Wl(o);return c=c.replace(/ $/,"%20"),!u&&c.startsWith("//")&&(c=p+c),new URL(c,p)}function wf(o,u,p="/"){return hg(o,u,p,!1)}function hg(o,u,p,c){let x=typeof u=="string"?sn(u):u,g=pa(x.pathname||"/",p);if(g==null)return null;let y=Nf(o);bg(y);let k=null;for(let v=0;k==null&&v<y.length;++v){let h=Tg(g);k=Eg(y[v],h,c)}return k}function Nf(o,u=[],p=[],c="",x=!1){let g=(y,k,v=x,h)=>{let N={relativePath:h===void 0?y.path||"":h,caseSensitive:y.caseSensitive===!0,childrenIndex:k,route:y};if(N.relativePath.startsWith("/")){if(!N.relativePath.startsWith(c)&&v)return;Le(N.relativePath.startsWith(c),`Absolute route path "${N.relativePath}" nested under path "${c}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),N.relativePath=N.relativePath.slice(c.length)}let S=ua([c,N.relativePath]),U=p.concat(N);y.children&&y.children.length>0&&(Le(y.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${S}".`),Nf(y.children,u,U,S,v)),!(y.path==null&&!y.index)&&u.push({path:S,score:Sg(S,y.index),routesMeta:U})};return o.forEach((y,k)=>{if(y.path===""||!y.path?.includes("?"))g(y,k);else for(let v of Sf(y.path))g(y,k,!0,v)}),u}function Sf(o){let u=o.split("/");if(u.length===0)return[];let[p,...c]=u,x=p.endsWith("?"),g=p.replace(/\?$/,"");if(c.length===0)return x?[g,""]:[g];let y=Sf(c.join("/")),k=[];return k.push(...y.map(v=>v===""?g:[g,v].join("/"))),x&&k.push(...y),k.map(v=>o.startsWith("/")&&v===""?"/":v)}function bg(o){o.sort((u,p)=>u.score!==p.score?p.score-u.score:zg(u.routesMeta.map(c=>c.childrenIndex),p.routesMeta.map(c=>c.childrenIndex)))}var vg=/^:[\w-]+$/,yg=3,jg=2,kg=1,wg=10,Ng=-2,ff=o=>o==="*";function Sg(o,u){let p=o.split("/"),c=p.length;return p.some(ff)&&(c+=Ng),u&&(c+=jg),p.filter(x=>!ff(x)).reduce((x,g)=>x+(vg.test(g)?yg:g===""?kg:wg),c)}function zg(o,u){return o.length===u.length&&o.slice(0,-1).every((c,x)=>c===u[x])?o[o.length-1]-u[u.length-1]:0}function Eg(o,u,p=!1){let{routesMeta:c}=o,x={},g="/",y=[];for(let k=0;k<c.length;++k){let v=c[k],h=k===c.length-1,N=g==="/"?u:u.slice(g.length)||"/",S=js({path:v.relativePath,caseSensitive:v.caseSensitive,end:h},N),U=v.route;if(!S&&h&&p&&!c[c.length-1].route.index&&(S=js({path:v.relativePath,caseSensitive:v.caseSensitive,end:!1},N)),!S)return null;Object.assign(x,S.params),y.push({params:x,pathname:ua([g,S.pathname]),pathnameBase:Og(ua([g,S.pathnameBase])),route:U}),S.pathnameBase!=="/"&&(g=ua([g,S.pathnameBase]))}return y}function js(o,u){typeof o=="string"&&(o={path:o,caseSensitive:!1,end:!0});let[p,c]=Ag(o.path,o.caseSensitive,o.end),x=u.match(p);if(!x)return null;let g=x[0],y=g.replace(/(.)\/+$/,"$1"),k=x.slice(1);return{params:c.reduce((h,{paramName:N,isOptional:S},U)=>{if(N==="*"){let V=k[U]||"";y=g.slice(0,g.length-V.length).replace(/(.)\/+$/,"$1")}const q=k[U];return S&&!q?h[N]=void 0:h[N]=(q||"").replace(/%2F/g,"/"),h},{}),pathname:g,pathnameBase:y,pattern:o}}function Ag(o,u=!1,p=!0){_t(o==="*"||!o.endsWith("*")||o.endsWith("/*"),`Route path "${o}" will be treated as if it were "${o.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${o.replace(/\*$/,"/*")}".`);let c=[],x="^"+o.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(y,k,v)=>(c.push({paramName:k,isOptional:v!=null}),v?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return o.endsWith("*")?(c.push({paramName:"*"}),x+=o==="*"||o==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):p?x+="\\/*$":o!==""&&o!=="/"&&(x+="(?:(?=\\/|$))"),[new RegExp(x,u?void 0:"i"),c]}function Tg(o){try{return o.split("/").map(u=>decodeURIComponent(u).replace(/\//g,"%2F")).join("/")}catch(u){return _t(!1,`The URL path "${o}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${u}).`),o}}function pa(o,u){if(u==="/")return o;if(!o.toLowerCase().startsWith(u.toLowerCase()))return null;let p=u.endsWith("/")?u.length-1:u.length,c=o.charAt(p);return c&&c!=="/"?null:o.slice(p)||"/"}function Cg(o,u="/"){let{pathname:p,search:c="",hash:x=""}=typeof o=="string"?sn(o):o;return{pathname:p?p.startsWith("/")?p:Rg(p,u):u,search:Dg(c),hash:_g(x)}}function Rg(o,u){let p=u.replace(/\/+$/,"").split("/");return o.split("/").forEach(x=>{x===".."?p.length>1&&p.pop():x!=="."&&p.push(x)}),p.length>1?p.join("/"):"/"}function Xo(o,u,p,c){return`Cannot include a '${o}' character in a manually specified \`to.${u}\` field [${JSON.stringify(c)}].  Please separate it out to the \`to.${p}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Mg(o){return o.filter((u,p)=>p===0||u.route.path&&u.route.path.length>0)}function zf(o){let u=Mg(o);return u.map((p,c)=>c===u.length-1?p.pathname:p.pathnameBase)}function Ef(o,u,p,c=!1){let x;typeof o=="string"?x=sn(o):(x={...o},Le(!x.pathname||!x.pathname.includes("?"),Xo("?","pathname","search",x)),Le(!x.pathname||!x.pathname.includes("#"),Xo("#","pathname","hash",x)),Le(!x.search||!x.search.includes("#"),Xo("#","search","hash",x)));let g=o===""||x.pathname==="",y=g?"/":x.pathname,k;if(y==null)k=p;else{let S=u.length-1;if(!c&&y.startsWith("..")){let U=y.split("/");for(;U[0]==="..";)U.shift(),S-=1;x.pathname=U.join("/")}k=S>=0?u[S]:"/"}let v=Cg(x,k),h=y&&y!=="/"&&y.endsWith("/"),N=(g||y===".")&&p.endsWith("/");return!v.pathname.endsWith("/")&&(h||N)&&(v.pathname+="/"),v}var ua=o=>o.join("/").replace(/\/\/+/g,"/"),Og=o=>o.replace(/\/+$/,"").replace(/^\/*/,"/"),Dg=o=>!o||o==="?"?"":o.startsWith("?")?o:"?"+o,_g=o=>!o||o==="#"?"":o.startsWith("#")?o:"#"+o;function Ug(o){return o!=null&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.internal=="boolean"&&"data"in o}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Af=["POST","PUT","PATCH","DELETE"];new Set(Af);var Yg=["GET",...Af];new Set(Yg);var $n=m.createContext(null);$n.displayName="DataRouter";var ks=m.createContext(null);ks.displayName="DataRouterState";m.createContext(!1);var Tf=m.createContext({isTransitioning:!1});Tf.displayName="ViewTransition";var Bg=m.createContext(new Map);Bg.displayName="Fetchers";var Lg=m.createContext(null);Lg.displayName="Await";var Xt=m.createContext(null);Xt.displayName="Navigation";var Pl=m.createContext(null);Pl.displayName="Location";var fa=m.createContext({outlet:null,matches:[],isDataRoute:!1});fa.displayName="Route";var Wo=m.createContext(null);Wo.displayName="RouteError";function Hg(o,{relative:u}={}){Le(Il(),"useHref() may be used only in the context of a <Router> component.");let{basename:p,navigator:c}=m.useContext(Xt),{hash:x,pathname:g,search:y}=ei(o,{relative:u}),k=g;return p!=="/"&&(k=g==="/"?p:ua([p,g])),c.createHref({pathname:k,search:y,hash:x})}function Il(){return m.useContext(Pl)!=null}function La(){return Le(Il(),"useLocation() may be used only in the context of a <Router> component."),m.useContext(Pl).location}var Cf="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Rf(o){m.useContext(Xt).static||m.useLayoutEffect(o)}function We(){let{isDataRoute:o}=m.useContext(fa);return o?Ig():qg()}function qg(){Le(Il(),"useNavigate() may be used only in the context of a <Router> component.");let o=m.useContext($n),{basename:u,navigator:p}=m.useContext(Xt),{matches:c}=m.useContext(fa),{pathname:x}=La(),g=JSON.stringify(zf(c)),y=m.useRef(!1);return Rf(()=>{y.current=!0}),m.useCallback((v,h={})=>{if(_t(y.current,Cf),!y.current)return;if(typeof v=="number"){p.go(v);return}let N=Ef(v,JSON.parse(g),x,h.relative==="path");o==null&&u!=="/"&&(N.pathname=N.pathname==="/"?u:ua([u,N.pathname])),(h.replace?p.replace:p.push)(N,h.state,h)},[u,p,g,x,o])}m.createContext(null);function ei(o,{relative:u}={}){let{matches:p}=m.useContext(fa),{pathname:c}=La(),x=JSON.stringify(zf(p));return m.useMemo(()=>Ef(o,JSON.parse(x),c,u==="path"),[o,x,c,u])}function Gg(o,u){return Mf(o,u)}function Mf(o,u,p,c,x){Le(Il(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:g}=m.useContext(Xt),{matches:y}=m.useContext(fa),k=y[y.length-1],v=k?k.params:{},h=k?k.pathname:"/",N=k?k.pathnameBase:"/",S=k&&k.route;{let X=S&&S.path||"";Of(h,!S||X.endsWith("*")||X.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${X}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${X}"> to <Route path="${X==="/"?"*":`${X}/*`}">.`)}let U=La(),q;if(u){let X=typeof u=="string"?sn(u):u;Le(N==="/"||X.pathname?.startsWith(N),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${N}" but pathname "${X.pathname}" was given in the \`location\` prop.`),q=X}else q=U;let V=q.pathname||"/",G=V;if(N!=="/"){let X=N.replace(/^\//,"").split("/");G="/"+V.replace(/^\//,"").split("/").slice(X.length).join("/")}let C=wf(o,{pathname:G});_t(S||C!=null,`No routes matched location "${q.pathname}${q.search}${q.hash}" `),_t(C==null||C[C.length-1].route.element!==void 0||C[C.length-1].route.Component!==void 0||C[C.length-1].route.lazy!==void 0,`Matched leaf route at location "${q.pathname}${q.search}${q.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let R=Jg(C&&C.map(X=>Object.assign({},X,{params:Object.assign({},v,X.params),pathname:ua([N,g.encodeLocation?g.encodeLocation(X.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:X.pathname]),pathnameBase:X.pathnameBase==="/"?N:ua([N,g.encodeLocation?g.encodeLocation(X.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:X.pathnameBase])})),y,p,c,x);return u&&R?m.createElement(Pl.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...q},navigationType:"POP"}},R):R}function Xg(){let o=Pg(),u=Ug(o)?`${o.status} ${o.statusText}`:o instanceof Error?o.message:JSON.stringify(o),p=o instanceof Error?o.stack:null,c="rgba(200,200,200, 0.5)",x={padding:"0.5rem",backgroundColor:c},g={padding:"2px 4px",backgroundColor:c},y=null;return console.error("Error handled by React Router default ErrorBoundary:",o),y=m.createElement(m.Fragment,null,m.createElement("p",null,"💿 Hey developer 👋"),m.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",m.createElement("code",{style:g},"ErrorBoundary")," or"," ",m.createElement("code",{style:g},"errorElement")," prop on your route.")),m.createElement(m.Fragment,null,m.createElement("h2",null,"Unexpected Application Error!"),m.createElement("h3",{style:{fontStyle:"italic"}},u),p?m.createElement("pre",{style:x},p):null,y)}var Qg=m.createElement(Xg,null),Zg=class extends m.Component{constructor(o){super(o),this.state={location:o.location,revalidation:o.revalidation,error:o.error}}static getDerivedStateFromError(o){return{error:o}}static getDerivedStateFromProps(o,u){return u.location!==o.location||u.revalidation!=="idle"&&o.revalidation==="idle"?{error:o.error,location:o.location,revalidation:o.revalidation}:{error:o.error!==void 0?o.error:u.error,location:u.location,revalidation:o.revalidation||u.revalidation}}componentDidCatch(o,u){this.props.unstable_onError?this.props.unstable_onError(o,u):console.error("React Router caught the following error during render",o)}render(){return this.state.error!==void 0?m.createElement(fa.Provider,{value:this.props.routeContext},m.createElement(Wo.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function Vg({routeContext:o,match:u,children:p}){let c=m.useContext($n);return c&&c.static&&c.staticContext&&(u.route.errorElement||u.route.ErrorBoundary)&&(c.staticContext._deepestRenderedBoundaryId=u.route.id),m.createElement(fa.Provider,{value:o},p)}function Jg(o,u=[],p=null,c=null,x=null){if(o==null){if(!p)return null;if(p.errors)o=p.matches;else if(u.length===0&&!p.initialized&&p.matches.length>0)o=p.matches;else return null}let g=o,y=p?.errors;if(y!=null){let h=g.findIndex(N=>N.route.id&&y?.[N.route.id]!==void 0);Le(h>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(y).join(",")}`),g=g.slice(0,Math.min(g.length,h+1))}let k=!1,v=-1;if(p)for(let h=0;h<g.length;h++){let N=g[h];if((N.route.HydrateFallback||N.route.hydrateFallbackElement)&&(v=h),N.route.id){let{loaderData:S,errors:U}=p,q=N.route.loader&&!S.hasOwnProperty(N.route.id)&&(!U||U[N.route.id]===void 0);if(N.route.lazy||q){k=!0,v>=0?g=g.slice(0,v+1):g=[g[0]];break}}}return g.reduceRight((h,N,S)=>{let U,q=!1,V=null,G=null;p&&(U=y&&N.route.id?y[N.route.id]:void 0,V=N.route.errorElement||Qg,k&&(v<0&&S===0?(Of("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),q=!0,G=null):v===S&&(q=!0,G=N.route.hydrateFallbackElement||null)));let C=u.concat(g.slice(0,S+1)),R=()=>{let X;return U?X=V:q?X=G:N.route.Component?X=m.createElement(N.route.Component,null):N.route.element?X=N.route.element:X=h,m.createElement(Vg,{match:N,routeContext:{outlet:h,matches:C,isDataRoute:p!=null},children:X})};return p&&(N.route.ErrorBoundary||N.route.errorElement||S===0)?m.createElement(Zg,{location:p.location,revalidation:p.revalidation,component:V,error:U,children:R(),routeContext:{outlet:null,matches:C,isDataRoute:!0},unstable_onError:c}):R()},null)}function Po(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Kg(o){let u=m.useContext($n);return Le(u,Po(o)),u}function $g(o){let u=m.useContext(ks);return Le(u,Po(o)),u}function Fg(o){let u=m.useContext(fa);return Le(u,Po(o)),u}function Io(o){let u=Fg(o),p=u.matches[u.matches.length-1];return Le(p.route.id,`${o} can only be used on routes that contain a unique "id"`),p.route.id}function Wg(){return Io("useRouteId")}function Pg(){let o=m.useContext(Wo),u=$g("useRouteError"),p=Io("useRouteError");return o!==void 0?o:u.errors?.[p]}function Ig(){let{router:o}=Kg("useNavigate"),u=Io("useNavigate"),p=m.useRef(!1);return Rf(()=>{p.current=!0}),m.useCallback(async(x,g={})=>{_t(p.current,Cf),p.current&&(typeof x=="number"?o.navigate(x):await o.navigate(x,{fromRouteId:u,...g}))},[o,u])}var mf={};function Of(o,u,p){!u&&!mf[o]&&(mf[o]=!0,_t(!1,p))}m.memo(ex);function ex({routes:o,future:u,state:p,unstable_onError:c}){return Mf(o,void 0,p,c,u)}function et(o){Le(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function tx({basename:o="/",children:u=null,location:p,navigationType:c="POP",navigator:x,static:g=!1}){Le(!Il(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let y=o.replace(/^\/*/,"/"),k=m.useMemo(()=>({basename:y,navigator:x,static:g,future:{}}),[y,x,g]);typeof p=="string"&&(p=sn(p));let{pathname:v="/",search:h="",hash:N="",state:S=null,key:U="default"}=p,q=m.useMemo(()=>{let V=pa(v,y);return V==null?null:{location:{pathname:V,search:h,hash:N,state:S,key:U},navigationType:c}},[y,v,h,N,S,U,c]);return _t(q!=null,`<Router basename="${y}"> is not able to match the URL "${v}${h}${N}" because it does not start with the basename, so the <Router> won't render anything.`),q==null?null:m.createElement(Xt.Provider,{value:k},m.createElement(Pl.Provider,{children:u,value:q}))}function ax({children:o,location:u}){return Gg(Ko(o),u)}function Ko(o,u=[]){let p=[];return m.Children.forEach(o,(c,x)=>{if(!m.isValidElement(c))return;let g=[...u,x];if(c.type===m.Fragment){p.push.apply(p,Ko(c.props.children,g));return}Le(c.type===et,`[${typeof c.type=="string"?c.type:c.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Le(!c.props.index||!c.props.children,"An index route cannot have child routes.");let y={id:c.props.id||g.join("-"),caseSensitive:c.props.caseSensitive,element:c.props.element,Component:c.props.Component,index:c.props.index,path:c.props.path,middleware:c.props.middleware,loader:c.props.loader,action:c.props.action,hydrateFallbackElement:c.props.hydrateFallbackElement,HydrateFallback:c.props.HydrateFallback,errorElement:c.props.errorElement,ErrorBoundary:c.props.ErrorBoundary,hasErrorBoundary:c.props.hasErrorBoundary===!0||c.props.ErrorBoundary!=null||c.props.errorElement!=null,shouldRevalidate:c.props.shouldRevalidate,handle:c.props.handle,lazy:c.props.lazy};c.props.children&&(y.children=Ko(c.props.children,g)),p.push(y)}),p}var vs="get",ys="application/x-www-form-urlencoded";function ws(o){return o!=null&&typeof o.tagName=="string"}function nx(o){return ws(o)&&o.tagName.toLowerCase()==="button"}function lx(o){return ws(o)&&o.tagName.toLowerCase()==="form"}function ix(o){return ws(o)&&o.tagName.toLowerCase()==="input"}function sx(o){return!!(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)}function rx(o,u){return o.button===0&&(!u||u==="_self")&&!sx(o)}function $o(o=""){return new URLSearchParams(typeof o=="string"||Array.isArray(o)||o instanceof URLSearchParams?o:Object.keys(o).reduce((u,p)=>{let c=o[p];return u.concat(Array.isArray(c)?c.map(x=>[p,x]):[[p,c]])},[]))}function ox(o,u){let p=$o(o);return u&&u.forEach((c,x)=>{p.has(x)||u.getAll(x).forEach(g=>{p.append(x,g)})}),p}var bs=null;function cx(){if(bs===null)try{new FormData(document.createElement("form"),0),bs=!1}catch{bs=!0}return bs}var dx=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Qo(o){return o!=null&&!dx.has(o)?(_t(!1,`"${o}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${ys}"`),null):o}function ux(o,u){let p,c,x,g,y;if(lx(o)){let k=o.getAttribute("action");c=k?pa(k,u):null,p=o.getAttribute("method")||vs,x=Qo(o.getAttribute("enctype"))||ys,g=new FormData(o)}else if(nx(o)||ix(o)&&(o.type==="submit"||o.type==="image")){let k=o.form;if(k==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let v=o.getAttribute("formaction")||k.getAttribute("action");if(c=v?pa(v,u):null,p=o.getAttribute("formmethod")||k.getAttribute("method")||vs,x=Qo(o.getAttribute("formenctype"))||Qo(k.getAttribute("enctype"))||ys,g=new FormData(k,o),!cx()){let{name:h,type:N,value:S}=o;if(N==="image"){let U=h?`${h}.`:"";g.append(`${U}x`,"0"),g.append(`${U}y`,"0")}else h&&g.append(h,S)}}else{if(ws(o))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');p=vs,c=null,x=ys,y=o}return g&&x==="text/plain"&&(y=g,g=void 0),{action:c,method:p.toLowerCase(),encType:x,formData:g,body:y}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function ec(o,u){if(o===!1||o===null||typeof o>"u")throw new Error(u)}function px(o,u,p){let c=typeof o=="string"?new URL(o,typeof window>"u"?"server://singlefetch/":window.location.origin):o;return c.pathname==="/"?c.pathname=`_root.${p}`:u&&pa(c.pathname,u)==="/"?c.pathname=`${u.replace(/\/$/,"")}/_root.${p}`:c.pathname=`${c.pathname.replace(/\/$/,"")}.${p}`,c}async function fx(o,u){if(o.id in u)return u[o.id];try{let p=await import(o.module);return u[o.id]=p,p}catch(p){return console.error(`Error loading route module \`${o.module}\`, reloading page...`),console.error(p),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function mx(o){return o==null?!1:o.href==null?o.rel==="preload"&&typeof o.imageSrcSet=="string"&&typeof o.imageSizes=="string":typeof o.rel=="string"&&typeof o.href=="string"}async function gx(o,u,p){let c=await Promise.all(o.map(async x=>{let g=u.routes[x.route.id];if(g){let y=await fx(g,p);return y.links?y.links():[]}return[]}));return vx(c.flat(1).filter(mx).filter(x=>x.rel==="stylesheet"||x.rel==="preload").map(x=>x.rel==="stylesheet"?{...x,rel:"prefetch",as:"style"}:{...x,rel:"prefetch"}))}function gf(o,u,p,c,x,g){let y=(v,h)=>p[h]?v.route.id!==p[h].route.id:!0,k=(v,h)=>p[h].pathname!==v.pathname||p[h].route.path?.endsWith("*")&&p[h].params["*"]!==v.params["*"];return g==="assets"?u.filter((v,h)=>y(v,h)||k(v,h)):g==="data"?u.filter((v,h)=>{let N=c.routes[v.route.id];if(!N||!N.hasLoader)return!1;if(y(v,h)||k(v,h))return!0;if(v.route.shouldRevalidate){let S=v.route.shouldRevalidate({currentUrl:new URL(x.pathname+x.search+x.hash,window.origin),currentParams:p[0]?.params||{},nextUrl:new URL(o,window.origin),nextParams:v.params,defaultShouldRevalidate:!0});if(typeof S=="boolean")return S}return!0}):[]}function xx(o,u,{includeHydrateFallback:p}={}){return hx(o.map(c=>{let x=u.routes[c.route.id];if(!x)return[];let g=[x.module];return x.clientActionModule&&(g=g.concat(x.clientActionModule)),x.clientLoaderModule&&(g=g.concat(x.clientLoaderModule)),p&&x.hydrateFallbackModule&&(g=g.concat(x.hydrateFallbackModule)),x.imports&&(g=g.concat(x.imports)),g}).flat(1))}function hx(o){return[...new Set(o)]}function bx(o){let u={},p=Object.keys(o).sort();for(let c of p)u[c]=o[c];return u}function vx(o,u){let p=new Set;return new Set(u),o.reduce((c,x)=>{let g=JSON.stringify(bx(x));return p.has(g)||(p.add(g),c.push({key:g,link:x})),c},[])}function Df(){let o=m.useContext($n);return ec(o,"You must render this element inside a <DataRouterContext.Provider> element"),o}function yx(){let o=m.useContext(ks);return ec(o,"You must render this element inside a <DataRouterStateContext.Provider> element"),o}var tc=m.createContext(void 0);tc.displayName="FrameworkContext";function _f(){let o=m.useContext(tc);return ec(o,"You must render this element inside a <HydratedRouter> element"),o}function jx(o,u){let p=m.useContext(tc),[c,x]=m.useState(!1),[g,y]=m.useState(!1),{onFocus:k,onBlur:v,onMouseEnter:h,onMouseLeave:N,onTouchStart:S}=u,U=m.useRef(null);m.useEffect(()=>{if(o==="render"&&y(!0),o==="viewport"){let G=R=>{R.forEach(X=>{y(X.isIntersecting)})},C=new IntersectionObserver(G,{threshold:.5});return U.current&&C.observe(U.current),()=>{C.disconnect()}}},[o]),m.useEffect(()=>{if(c){let G=setTimeout(()=>{y(!0)},100);return()=>{clearTimeout(G)}}},[c]);let q=()=>{x(!0)},V=()=>{x(!1),y(!1)};return p?o!=="intent"?[g,U,{}]:[g,U,{onFocus:$l(k,q),onBlur:$l(v,V),onMouseEnter:$l(h,q),onMouseLeave:$l(N,V),onTouchStart:$l(S,q)}]:[!1,U,{}]}function $l(o,u){return p=>{o&&o(p),p.defaultPrevented||u(p)}}function kx({page:o,...u}){let{router:p}=Df(),c=m.useMemo(()=>wf(p.routes,o,p.basename),[p.routes,o,p.basename]);return c?m.createElement(Nx,{page:o,matches:c,...u}):null}function wx(o){let{manifest:u,routeModules:p}=_f(),[c,x]=m.useState([]);return m.useEffect(()=>{let g=!1;return gx(o,u,p).then(y=>{g||x(y)}),()=>{g=!0}},[o,u,p]),c}function Nx({page:o,matches:u,...p}){let c=La(),{manifest:x,routeModules:g}=_f(),{basename:y}=Df(),{loaderData:k,matches:v}=yx(),h=m.useMemo(()=>gf(o,u,v,x,c,"data"),[o,u,v,x,c]),N=m.useMemo(()=>gf(o,u,v,x,c,"assets"),[o,u,v,x,c]),S=m.useMemo(()=>{if(o===c.pathname+c.search+c.hash)return[];let V=new Set,G=!1;if(u.forEach(R=>{let X=x.routes[R.route.id];!X||!X.hasLoader||(!h.some(J=>J.route.id===R.route.id)&&R.route.id in k&&g[R.route.id]?.shouldRevalidate||X.hasClientLoader?G=!0:V.add(R.route.id))}),V.size===0)return[];let C=px(o,y,"data");return G&&V.size>0&&C.searchParams.set("_routes",u.filter(R=>V.has(R.route.id)).map(R=>R.route.id).join(",")),[C.pathname+C.search]},[y,k,c,x,h,u,o,g]),U=m.useMemo(()=>xx(N,x),[N,x]),q=wx(N);return m.createElement(m.Fragment,null,S.map(V=>m.createElement("link",{key:V,rel:"prefetch",as:"fetch",href:V,...p})),U.map(V=>m.createElement("link",{key:V,rel:"modulepreload",href:V,...p})),q.map(({key:V,link:G})=>m.createElement("link",{key:V,nonce:p.nonce,...G})))}function Sx(...o){return u=>{o.forEach(p=>{typeof p=="function"?p(u):p!=null&&(p.current=u)})}}var Uf=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Uf&&(window.__reactRouterVersion="7.9.5")}catch{}function zx({basename:o,children:u,window:p}){let c=m.useRef();c.current==null&&(c.current=fg({window:p,v5Compat:!0}));let x=c.current,[g,y]=m.useState({action:x.action,location:x.location}),k=m.useCallback(v=>{m.startTransition(()=>y(v))},[y]);return m.useLayoutEffect(()=>x.listen(k),[x,k]),m.createElement(tx,{basename:o,children:u,location:g.location,navigationType:g.action,navigator:x})}var Yf=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,ln=m.forwardRef(function({onClick:u,discover:p="render",prefetch:c="none",relative:x,reloadDocument:g,replace:y,state:k,target:v,to:h,preventScrollReset:N,viewTransition:S,...U},q){let{basename:V}=m.useContext(Xt),G=typeof h=="string"&&Yf.test(h),C,R=!1;if(typeof h=="string"&&G&&(C=h,Uf))try{let P=new URL(window.location.href),re=h.startsWith("//")?new URL(P.protocol+h):new URL(h),me=pa(re.pathname,V);re.origin===P.origin&&me!=null?h=me+re.search+re.hash:R=!0}catch{_t(!1,`<Link to="${h}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let X=Hg(h,{relative:x}),[J,ne,F]=jx(c,U),I=Cx(h,{replace:y,state:k,target:v,preventScrollReset:N,relative:x,viewTransition:S});function $(P){u&&u(P),P.defaultPrevented||I(P)}let K=m.createElement("a",{...U,...F,href:C||X,onClick:R||g?u:$,ref:Sx(q,ne),target:v,"data-discover":!G&&p==="render"?"true":void 0});return J&&!G?m.createElement(m.Fragment,null,K,m.createElement(kx,{page:X})):K});ln.displayName="Link";var Ex=m.forwardRef(function({"aria-current":u="page",caseSensitive:p=!1,className:c="",end:x=!1,style:g,to:y,viewTransition:k,children:v,...h},N){let S=ei(y,{relative:h.relative}),U=La(),q=m.useContext(ks),{navigator:V,basename:G}=m.useContext(Xt),C=q!=null&&Ux(S)&&k===!0,R=V.encodeLocation?V.encodeLocation(S).pathname:S.pathname,X=U.pathname,J=q&&q.navigation&&q.navigation.location?q.navigation.location.pathname:null;p||(X=X.toLowerCase(),J=J?J.toLowerCase():null,R=R.toLowerCase()),J&&G&&(J=pa(J,G)||J);const ne=R!=="/"&&R.endsWith("/")?R.length-1:R.length;let F=X===R||!x&&X.startsWith(R)&&X.charAt(ne)==="/",I=J!=null&&(J===R||!x&&J.startsWith(R)&&J.charAt(R.length)==="/"),$={isActive:F,isPending:I,isTransitioning:C},K=F?u:void 0,P;typeof c=="function"?P=c($):P=[c,F?"active":null,I?"pending":null,C?"transitioning":null].filter(Boolean).join(" ");let re=typeof g=="function"?g($):g;return m.createElement(ln,{...h,"aria-current":K,className:P,ref:N,style:re,to:y,viewTransition:k},typeof v=="function"?v($):v)});Ex.displayName="NavLink";var Ax=m.forwardRef(({discover:o="render",fetcherKey:u,navigate:p,reloadDocument:c,replace:x,state:g,method:y=vs,action:k,onSubmit:v,relative:h,preventScrollReset:N,viewTransition:S,...U},q)=>{let V=Dx(),G=_x(k,{relative:h}),C=y.toLowerCase()==="get"?"get":"post",R=typeof k=="string"&&Yf.test(k),X=J=>{if(v&&v(J),J.defaultPrevented)return;J.preventDefault();let ne=J.nativeEvent.submitter,F=ne?.getAttribute("formmethod")||y;V(ne||J.currentTarget,{fetcherKey:u,method:F,navigate:p,replace:x,state:g,relative:h,preventScrollReset:N,viewTransition:S})};return m.createElement("form",{ref:q,method:C,action:G,onSubmit:c?v:X,...U,"data-discover":!R&&o==="render"?"true":void 0})});Ax.displayName="Form";function Tx(o){return`${o} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Bf(o){let u=m.useContext($n);return Le(u,Tx(o)),u}function Cx(o,{target:u,replace:p,state:c,preventScrollReset:x,relative:g,viewTransition:y}={}){let k=We(),v=La(),h=ei(o,{relative:g});return m.useCallback(N=>{if(rx(N,u)){N.preventDefault();let S=p!==void 0?p:Wl(v)===Wl(h);k(o,{replace:S,state:c,preventScrollReset:x,relative:g,viewTransition:y})}},[v,k,h,p,c,u,o,x,g,y])}function Rx(o){_t(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let u=m.useRef($o(o)),p=m.useRef(!1),c=La(),x=m.useMemo(()=>ox(c.search,p.current?null:u.current),[c.search]),g=We(),y=m.useCallback((k,v)=>{const h=$o(typeof k=="function"?k(new URLSearchParams(x)):k);p.current=!0,g("?"+h,v)},[g,x]);return[x,y]}var Mx=0,Ox=()=>`__${String(++Mx)}__`;function Dx(){let{router:o}=Bf("useSubmit"),{basename:u}=m.useContext(Xt),p=Wg();return m.useCallback(async(c,x={})=>{let{action:g,method:y,encType:k,formData:v,body:h}=ux(c,u);if(x.navigate===!1){let N=x.fetcherKey||Ox();await o.fetch(N,p,x.action||g,{preventScrollReset:x.preventScrollReset,formData:v,body:h,formMethod:x.method||y,formEncType:x.encType||k,flushSync:x.flushSync})}else await o.navigate(x.action||g,{preventScrollReset:x.preventScrollReset,formData:v,body:h,formMethod:x.method||y,formEncType:x.encType||k,replace:x.replace,state:x.state,fromRouteId:p,flushSync:x.flushSync,viewTransition:x.viewTransition})},[o,u,p])}function _x(o,{relative:u}={}){let{basename:p}=m.useContext(Xt),c=m.useContext(fa);Le(c,"useFormAction must be used inside a RouteContext");let[x]=c.matches.slice(-1),g={...ei(o||".",{relative:u})},y=La();if(o==null){g.search=y.search;let k=new URLSearchParams(g.search),v=k.getAll("index");if(v.some(N=>N==="")){k.delete("index"),v.filter(S=>S).forEach(S=>k.append("index",S));let N=k.toString();g.search=N?`?${N}`:""}}return(!o||o===".")&&x.route.index&&(g.search=g.search?g.search.replace(/^\?/,"?index&"):"?index"),p!=="/"&&(g.pathname=g.pathname==="/"?p:ua([p,g.pathname])),Wl(g)}function Ux(o,{relative:u}={}){let p=m.useContext(Tf);Le(p!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:c}=Bf("useViewTransitionState"),x=ei(o,{relative:u});if(!p.isTransitioning)return!1;let g=pa(p.currentLocation.pathname,c)||p.currentLocation.pathname,y=pa(p.nextLocation.pathname,c)||p.nextLocation.pathname;return js(x.pathname,y)!=null||js(x.pathname,g)!=null}const Yx=()=>{const o=We();return l.jsx("div",{className:"homepage",children:l.jsxs("div",{className:"homepage-wrapper",children:[l.jsxs("div",{className:"left-section",children:[l.jsx("h1",{className:"title-left",children:"GAMBLERS"}),l.jsx("h1",{className:"title-right",children:"PARADISE"}),l.jsx("div",{className:"homepage-logo",children:"♠♥♦♣"})]}),l.jsx("div",{className:"right-section",children:l.jsxs("div",{className:"content",children:[l.jsx("h2",{className:"welcome",children:"Welcome to"}),l.jsx("h1",{className:"main-title",children:"Gamblers Paradise"}),l.jsxs("div",{className:"button-container",children:[l.jsx("button",{className:"btn login-btn",onClick:()=>o("/login"),children:"Login"}),l.jsx("button",{className:"btn register-btn",onClick:()=>o("/register"),children:"Register"})]})]})})]})})};function Bx(){const[o,u]=m.useState(""),[p,c]=m.useState(""),[x,g]=m.useState(""),[y,k]=m.useState(!1),v=We(),h=()=>Math.random().toString(36).substring(2,15)+Math.random().toString(36).substring(2,15),N=async S=>{S.preventDefault(),g(""),k(!0);const U=h();try{(await(await fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/login.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({user:o,pass:p,auth_token:U}),credentials:"include"})).json()).ok?(document.cookie=`auth_token=${U}; path=/; SameSite=Lax`,v("/LandingPage")):g("Username or Password is incorrect")}catch(q){console.error(q),g("Failed to connect to server")}finally{k(!1)}};return l.jsxs("div",{className:"pk-screen",children:[l.jsxs("nav",{className:"pk-side",children:[l.jsxs("h1",{className:"pk-brand",children:["GAMBLERS",l.jsx("br",{}),"PARADISE"]}),l.jsx("div",{className:"pk-logo",children:"♠♥♦♣"}),l.jsx("div",{className:"pk-welcome",children:"Welcome Back!"})]}),l.jsx("main",{className:"pk-main",children:l.jsxs("div",{className:"pk-container pk-auth-container",children:[l.jsxs("div",{className:"pk-header",children:[l.jsx("h2",{className:"pk-title",children:"Player Login"}),l.jsx("p",{className:"pk-subtitle",children:"Enter your credentials to continue"})]}),l.jsxs("form",{className:"pk-form",onSubmit:N,autoComplete:"on",children:[l.jsxs("div",{className:"pk-field",children:[l.jsx("label",{className:"pk-label",children:"Username"}),l.jsx("input",{className:"pk-input",type:"text",placeholder:"Enter your username",value:o,onChange:S=>u(S.target.value),required:!0})]}),l.jsxs("div",{className:"pk-field",children:[l.jsx("label",{className:"pk-label",children:"Password"}),l.jsx("input",{className:"pk-input",type:"password",placeholder:"Enter your password",value:p,onChange:S=>c(S.target.value),required:!0})]}),x&&l.jsx("div",{className:"pk-error",children:x}),l.jsx("button",{className:"pk-btn pk-primary pk-btn-full",type:"submit",disabled:y,children:y?"Logging in...":"LOGIN"}),l.jsx(ln,{to:"/forgot-password-otp",className:"pk-link-center",children:"Forgot password?"})]}),l.jsx("div",{className:"pk-divider",children:l.jsx("span",{children:"New Player?"})}),l.jsx(ln,{className:"pk-btn pk-check pk-btn-full",to:"/register",children:"CREATE ACCOUNT"})]})})]})}function Lx(){const[o,u]=m.useState({email:"",username:"",password:"",confirmPassword:""}),[p,c]=m.useState({}),[x,g]=m.useState(!1),y=We(),k=S=>{const{name:U,value:q}=S.target;u({...o,[U]:q}),c({...p,[U]:""})},v=S=>/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_=+]).{6,}$/.test(S),h=S=>/^[A-Za-z0-9._%+-]+@buffalo\.edu$/.test(S),N=async S=>{S.preventDefault();const U={};if(o.email?h(o.email)||(U.email="Email must be a valid @buffalo.edu address."):U.email="Email is required.",o.username||(U.username="Username is required."),v(o.password)||(U.password="Password must be at least 6 characters, include 1 uppercase, 1 lowercase, 1 number, and 1 symbol."),o.password!==o.confirmPassword&&(U.confirmPassword="Passwords do not match."),Object.keys(U).length>0){c(U);return}try{g(!0);const q=await fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/Register.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:o.email,username:o.username,password:o.password})}),V=await q.text();console.log("Raw PHP response:",V);let G;try{G=JSON.parse(V)}catch{throw new Error("Server did not return valid JSON. See console log.")}q.ok?(alert(G.message||"Registered successfully!"),y("/login")):alert(G.message||"Registration failed.")}catch(q){console.error("Error:",q),alert("Something went wrong. Check the console.")}finally{g(!1)}};return l.jsxs("div",{className:"pk-screen",children:[l.jsxs("nav",{className:"pk-side",children:[l.jsxs("h1",{className:"pk-brand",children:["GAMBLERS",l.jsx("br",{}),"PARADISE"]}),l.jsx("div",{className:"pk-logo",children:"♠♥♦♣"}),l.jsx("div",{className:"pk-welcome",children:"Join the Game!"})]}),l.jsx("main",{className:"pk-main",children:l.jsxs("div",{className:"pk-container pk-auth-container",children:[l.jsxs("div",{className:"pk-header",children:[l.jsx("h2",{className:"pk-title",children:"Create Account"}),l.jsx("p",{className:"pk-subtitle",children:"Sign up to start playing"})]}),l.jsxs("form",{className:"pk-form",onSubmit:N,children:[l.jsxs("div",{className:"pk-field",children:[l.jsx("label",{className:"pk-label",children:"Email (@buffalo.edu)"}),l.jsx("input",{className:"pk-input",type:"email",name:"email",placeholder:"yourname@buffalo.edu",value:o.email,onChange:k,required:!0}),p.email&&l.jsx("span",{className:"pk-error-text",children:p.email})]}),l.jsxs("div",{className:"pk-field",children:[l.jsx("label",{className:"pk-label",children:"Username"}),l.jsx("input",{className:"pk-input",type:"text",name:"username",placeholder:"Choose a username",value:o.username,onChange:k,required:!0}),p.username&&l.jsx("span",{className:"pk-error-text",children:p.username})]}),l.jsxs("div",{className:"pk-field",children:[l.jsx("label",{className:"pk-label",children:"Password"}),l.jsx("input",{className:"pk-input",type:"password",name:"password",placeholder:"Create a strong password",value:o.password,onChange:k,required:!0}),p.password&&l.jsx("span",{className:"pk-error-text",children:p.password})]}),l.jsxs("div",{className:"pk-field",children:[l.jsx("label",{className:"pk-label",children:"Confirm Password"}),l.jsx("input",{className:"pk-input",type:"password",name:"confirmPassword",placeholder:"Re-enter your password",value:o.confirmPassword,onChange:k,required:!0}),p.confirmPassword&&l.jsx("span",{className:"pk-error-text",children:p.confirmPassword})]}),l.jsx("button",{className:"pk-btn pk-primary pk-btn-full",type:"submit",disabled:x,children:x?"Creating Account...":"REGISTER"})]}),l.jsx("div",{className:"pk-divider",children:l.jsx("span",{children:"Already have an account?"})}),l.jsx("button",{className:"pk-btn pk-check pk-btn-full",onClick:()=>y("/login"),children:"LOGIN"})]})})]})}const Hx=""+new URL("dice-BMp586ua.png",import.meta.url).href,qx=""+new URL("poker-BzMC6XHP.png",import.meta.url).href,Gx=""+new URL("roulette-BhTMbTws.png",import.meta.url).href,Xx=""+new URL("blackjack-fpDPlk5v.png",import.meta.url).href,Qx=""+new URL("slots-nnbCEKTP.png",import.meta.url).href;function Zx(){const[o,u]=m.useState(""),[p,c]=m.useState(0),[x,g]=m.useState(""),y=We(),k=()=>{fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/userProfile.php",{credentials:"include"}).then(h=>h.json()).then(h=>{h.ok&&(c(h.balance),g(h.username))}).catch(()=>console.error("Failed to load user data"))};m.useEffect(()=>{k();const h=setInterval(k,5e3);return()=>clearInterval(h)},[]);const v=[{name:"Dice",img:Hx,route:"/Dice"},{name:"Poker",img:qx,route:"/Poker"},{name:"Roulette",img:Gx,route:"/Roulette"},{name:"Blackjack",img:Xx,route:"/BlackJ"},{name:"Slots",img:Qx,route:"/Slots"}];return l.jsxs("div",{className:"lp-screen",children:[l.jsx("style",{children:Vx}),l.jsxs("div",{className:"lp-side",children:[l.jsxs("h1",{className:"lp-brand",children:["GAMBLERS",l.jsx("br",{}),"PARADISE"]}),l.jsx("div",{className:"lp-logo",children:"💰"}),l.jsxs("div",{className:"lp-user-info",children:[l.jsx("div",{className:"lp-username",children:x||"Guest"}),l.jsxs("div",{className:"lp-balance-box",children:[l.jsx("div",{className:"lp-balance-label",children:"BALANCE"}),l.jsxs("div",{className:"lp-balance-value",children:["$",p]})]})]})]}),l.jsx("div",{className:"lp-main",children:l.jsxs("div",{className:"lp-container",children:[l.jsx("div",{className:"lp-header",children:l.jsx("h2",{className:"lp-title",children:"SELECT A GAME TO PLAY"})}),l.jsx("div",{className:"lp-games-grid",children:v.map(h=>l.jsxs("button",{className:"lp-game-card",onClick:()=>y(h.route),children:[l.jsx("div",{className:"lp-card-shine"}),l.jsx("div",{className:"lp-game-icon",children:l.jsx("img",{src:h.img,alt:h.name})}),l.jsx("div",{className:"lp-game-name",children:h.name})]},h.name))}),l.jsxs("div",{className:"lp-actions",children:[l.jsx("button",{className:"lp-action-btn",onClick:()=>y("/UserProfile"),children:"👤 User Profile"}),l.jsx("button",{className:"lp-action-btn secondary",onClick:()=>y("/"),children:"🚪 Log Out"})]})]})}),o&&l.jsx("div",{className:"lp-message",children:o})]})}const Vx=`
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; }

.lp-screen {
  display: flex;
  min-height: 100vh;
  background: #0b1324;
  font-family: "Work Sans", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  color: #fff;
}

/* Left Sidebar - Purple */
.lp-side {
  width: 280px;
  min-width: 280px;
  background: linear-gradient(180deg, #573ff5 0%, #7c3aed 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  box-shadow: 4px 0 20px rgba(0, 0, 0, 0.3);
}

.lp-brand {
  font-size: 28px;
  font-weight: 900;
  letter-spacing: 1px;
  text-align: center;
  line-height: 1.3;
  color: #fff;
  text-shadow: 0 0 16px rgba(255, 255, 255, 0.3);
  margin-bottom: 20px;
}

.lp-logo {
  font-size: 64px;
  margin: 20px 0 40px;
  filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.3));
}

.lp-user-info {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.lp-username {
  background: rgba(0, 0, 0, 0.25);
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 12px 16px;
  text-align: center;
  font-size: 18px;
  font-weight: 700;
  color: #fff;
}

.lp-balance-box {
  background: rgba(0, 0, 0, 0.25);
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 20px;
  text-align: center;
}

.lp-balance-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.75);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin-bottom: 8px;
}

.lp-balance-value {
  font-size: 32px;
  font-weight: 900;
  color: #4ade80;
  text-shadow: 0 0 12px rgba(74, 222, 128, 0.5);
}

/* Main Game Area */
.lp-main {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background: radial-gradient(circle at center, rgba(139, 92, 246, 0.15) 0%, transparent 70%);
}

.lp-container {
  max-width: 1200px;
  margin: 0 auto;
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}

.lp-header {
  text-align: center;
  margin-bottom: 40px;
}

.lp-title {
  color: #fff;
  font-weight: 900;
  letter-spacing: 2px;
  font-size: 32px;
  text-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
}

/* Games Grid */
.lp-games-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
}

.lp-game-card {
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(99, 102, 241, 0.15) 100%);
  border: 2px solid transparent;
  border-radius: 20px;
  padding: 28px;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  box-shadow: 
    0 8px 20px rgba(0, 0, 0, 0.3),
    0 0 0 1px rgba(139, 92, 246, 0.2);
  position: relative;
  overflow: hidden;
  animation: lp-card-float 3s ease-in-out infinite;
}

@keyframes lp-card-float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
  }
}

.lp-game-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.4), rgba(99, 102, 241, 0.3));
  opacity: 0;
  transition: opacity 0.4s ease;
  border-radius: 20px;
}

.lp-game-card::after {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
  opacity: 0;
  transform: scale(0);
  transition: all 0.6s ease;
}

.lp-game-card:hover {
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.35) 0%, rgba(99, 102, 241, 0.25) 100%);
  border-color: rgba(139, 92, 246, 0.8);
  transform: translateY(-8px) scale(1.05);
  box-shadow: 
    0 16px 40px rgba(139, 92, 246, 0.5),
    0 0 60px rgba(139, 92, 246, 0.3),
    inset 0 0 20px rgba(255, 255, 255, 0.1);
  animation: none;
}

.lp-game-card:hover::before {
  opacity: 1;
}

.lp-game-card:hover::after {
  opacity: 1;
  transform: scale(1);
}

.lp-game-card:active {
  transform: translateY(-4px) scale(1.02);
}

.lp-game-icon {
  width: 120px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 100%);
  border-radius: 20px;
  padding: 16px;
  position: relative;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  box-shadow: 
    0 4px 12px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.lp-game-icon::before {
  content: '';
  position: absolute;
  inset: -2px;
  background: linear-gradient(135deg, #8b5cf6, #6366f1, #ec4899);
  border-radius: 20px;
  opacity: 0;
  z-index: -1;
  transition: opacity 0.4s ease;
}

.lp-game-card:hover .lp-game-icon {
  transform: rotateY(360deg) scale(1.1);
  box-shadow: 
    0 8px 24px rgba(139, 92, 246, 0.6),
    0 0 40px rgba(139, 92, 246, 0.4);
}

.lp-game-card:hover .lp-game-icon::before {
  opacity: 1;
  animation: lp-icon-glow 1.5s ease-in-out infinite;
}

@keyframes lp-icon-glow {
  0%, 100% {
    opacity: 0.6;
    filter: blur(8px);
  }
  50% {
    opacity: 1;
    filter: blur(12px);
  }
}

.lp-game-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.5));
  transition: all 0.4s ease;
  position: relative;
  z-index: 1;
}

.lp-game-card:hover .lp-game-icon img {
  filter: drop-shadow(0 8px 20px rgba(139, 92, 246, 0.8)) brightness(1.2);
}

.lp-game-name {
  font-size: 22px;
  font-weight: 900;
  color: #fff;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  text-align: center;
  position: relative;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
  transition: all 0.3s ease;
}

.lp-game-card:hover .lp-game-name {
  color: #fff;
  text-shadow: 
    0 0 10px rgba(139, 92, 246, 0.8),
    0 0 20px rgba(139, 92, 246, 0.6),
    0 2px 8px rgba(0, 0, 0, 0.5);
  transform: scale(1.05);
}

/* Card Shine Effect */
.lp-card-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.1) 30%,
    rgba(255, 255, 255, 0.3) 50%,
    rgba(255, 255, 255, 0.1) 70%,
    transparent 100%
  );
  transform: skewX(-20deg);
  pointer-events: none;
}

.lp-game-card:hover .lp-card-shine {
  animation: lp-shine-sweep 1.5s ease-in-out infinite;
}

@keyframes lp-shine-sweep {
  0% {
    left: -100%;
  }
  50% {
    left: 100%;
  }
  100% {
    left: 100%;
  }
}

/* Bottom Actions */
.lp-actions {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.lp-action-btn {
  padding: 14px 32px;
  border: none;lp-logo
  border-radius: 12px;
  font-weight: 900;
  font-size: 16px;
  letter-spacing: 0.5px;
  color: #fff;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  transition: all 0.2s;
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  display: flex;
  align-items: center;
  gap: 8px;
}

.lp-action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(139, 92, 246, 0.5);
}

.lp-action-btn.secondary {
  background: linear-gradient(135deg, #64748b 0%, #475569 100%);
}

.lp-action-btn.secondary:hover {
  box-shadow: 0 6px 16px rgba(100, 116, 139, 0.5);
}

/* Message Popup */
.lp-message {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.9);
  color: white;
  padding: 16px 32px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 700;
  z-index: 1000;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.2);
  max-width: 90%;
  text-align: center;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .lp-games-grid {
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 20px;
  }
}

@media (max-width: 768px) {
  .lp-screen {
    flex-direction: column;
  }
  
  .lp-side {
    width: 100%;
    min-width: 100%;
    flex-direction: row;
    justify-content: space-between;
    padding: 16px 20px;
    align-items: center;
  }
  
  .lp-brand {
    font-size: 20px;
    margin-bottom: 0;
  }
  
  .lp-logo {
    font-size: 40px;
    margin: 0;
  }
  
  .lp-user-info {
    max-width: 180px;
  }
  
  .lp-username {
    font-size: 14px;
    padding: 8px 12px;
  }
  
  .lp-balance-box {
    padding: 12px;
  }
  
  .lp-balance-value {
    font-size: 24px;
  }
  
  .lp-main {
    padding: 16px;
  }
  
  .lp-container {
    padding: 20px;
  }
  
  .lp-title {
    font-size: 24px;
  }
  
  .lp-games-grid {
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 16px;
  }
  
  .lp-game-card {
    padding: 20px;
  }
  
  .lp-game-icon {
    width: 80px;
    height: 80px;
  }
  
  .lp-game-name {
    font-size: 16px;
  }
}

@media (max-width: 480px) {
  .lp-side {
    flex-direction: column;
    padding: 16px;
    gap: 12px;
  }
  
  .lp-brand {
    font-size: 18px;
  }
  
  .lp-logo {
    font-size: 32px;
  }
  
  .lp-user-info {
    max-width: 100%;
    width: 100%;
  }
  
  .lp-main {
    padding: 12px;
  }
  
  .lp-container {
    padding: 16px;
  }
  
  .lp-title {
    font-size: 20px;
  }
  
  .lp-games-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  
  .lp-game-card {
    padding: 16px;
  }
  
  .lp-game-icon {
    width: 70px;
    height: 70px;
  }
  
  .lp-game-name {
    font-size: 14px;
  }
  
  .lp-actions {
    flex-direction: column;
  }
  
  .lp-action-btn {
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 360px) {
  .lp-games-grid {
    grid-template-columns: 1fr;
  }
  
  .lp-game-icon {
    width: 60px;
    height: 60px;
  }
}
`;function Jx(){const[o,u]=m.useState(""),[p,c]=m.useState("guest"),[x,g]=m.useState(0),[y,k]=m.useState(!0),[v,h]=m.useState(null),[N,S]=m.useState(1),[U,q]=m.useState({1:!0,2:!1,3:!1,4:!1}),[V,G]=m.useState(!1),C=We(),R=K=>{u(K),setTimeout(()=>u(""),3e3)},X=async()=>{try{const P=await(await fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/avatar.php",{credentials:"include"})).json();if(console.log("Avatar API Response:",P),P.ok){console.log("Selected Avatar:",P.selectedAvatar),console.log("Purchased Avatars:",P.purchasedAvatars),S(P.selectedAvatar||1);const re={1:P.purchasedAvatars?.["1"]||P.purchasedAvatars?.[1]||!0,2:P.purchasedAvatars?.["2"]||P.purchasedAvatars?.[2]||!1,3:P.purchasedAvatars?.["3"]||P.purchasedAvatars?.[3]||!1,4:P.purchasedAvatars?.["4"]||P.purchasedAvatars?.[4]||!1};console.log("Processed Purchased Avatars:",re),q(re)}else console.error("Avatar API error:",P.message)}catch(K){console.error("Avatar fetch error:",K)}},J=async()=>{try{const P=await(await fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/userProfile.php",{credentials:"include"})).json();P.ok?(c(P.username),g(P.balance)):(console.error(P.message||"Unknown error"),R("Failed to load user info")),k(!1)}catch(K){console.error("Fetch error:",K),R("Error connecting to server"),k(!1)}};m.useEffect(()=>{J(),X();const K=setInterval(()=>{J(),X()},5e3);return()=>clearInterval(K)},[]);const ne=async K=>{try{const re=await(await fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/avatar.php",{method:"POST",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({avatarId:K})})).json();re.ok?(S(K),G(!1),R("Avatar updated successfully!")):R(re.message||"Failed to update avatar")}catch(P){console.error("Avatar update error:",P),R("Error updating avatar")}},F=K=>({1:"👤",2:"🔴",3:"🔵",4:"🟢"})[K]||"👤",I=K=>({1:"",2:"avatar2",3:"avatar3",4:"avatar4"})[K]||"",$=[{id:"stats",icon:"📊",title:"STATISTICS",desc:"View your gaming performance",color:"primary",gradient:"linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",action:()=>C("/UserStats")},{id:"points",icon:"💎",title:"BUY POINTS",desc:"Boost your balance",color:"success",gradient:"linear-gradient(135deg, #10b981 0%, #059669 100%)",action:()=>C("/Shop")},{id:"watchad",icon:"🎥",title:"WATCH AD",desc:"Earn rewards by watching ads",color:"warning",gradient:"linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",action:()=>C("/WatchAd")},{id:"edit",icon:"✏️",title:"EDIT PROFILE",desc:"Customize your account",color:"info",gradient:"linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",action:()=>C("/EditProfile")},{id:"logout",icon:"🚪",title:"LOG OUT",desc:"Exit your session",color:"danger",gradient:"linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",action:()=>C("/")}];return l.jsxs("div",{className:"up-screen",children:[l.jsx("style",{children:Kx}),l.jsxs("div",{className:"up-bg-animation",children:[l.jsx("div",{className:"up-orb up-orb-1"}),l.jsx("div",{className:"up-orb up-orb-2"}),l.jsx("div",{className:"up-orb up-orb-3"})]}),l.jsxs("nav",{className:"up-navbar",children:[l.jsxs("div",{className:"up-nav-brand",children:[l.jsx("span",{className:"up-nav-logo",children:"💰"}),l.jsx("span",{className:"up-nav-title",children:"GAMBLERS PARADISE"})]}),l.jsxs("div",{className:"up-nav-links",children:[l.jsxs("button",{className:"up-nav-btn",onClick:()=>C("/LandingPage"),children:[l.jsx("span",{className:"up-nav-icon",children:"🎮"}),l.jsx("span",{children:"Games"})]}),l.jsxs("button",{className:"up-nav-btn",onClick:()=>C("/Shop"),children:[l.jsx("span",{className:"up-nav-icon",children:"🛒"}),l.jsx("span",{children:"Shop"})]}),l.jsxs("button",{className:"up-nav-btn",onClick:()=>C("/Leaderboard"),children:[l.jsx("span",{className:"up-nav-icon",children:"🏆"}),l.jsx("span",{children:"Leaderboard"})]})]})]}),l.jsx("div",{className:"up-main",children:l.jsxs("div",{className:"up-container",children:[l.jsxs("div",{className:"up-hero",children:[l.jsx("div",{className:"up-hero-bg"}),l.jsxs("div",{className:"up-hero-content",children:[l.jsxs("div",{className:"up-avatar-wrapper",children:[l.jsxs("div",{className:"up-avatar",onClick:()=>G(!V),style:{cursor:"pointer"},children:[l.jsx("div",{className:"up-avatar-ring"}),l.jsx("div",{className:"up-avatar-ring-2"}),l.jsx("div",{className:`up-avatar-icon ${I(N)}`,children:F(N)})]}),Object.keys(U).filter(K=>U[K]).length>1&&l.jsx("div",{className:"up-avatar-change-hint",children:"✏️ Click to change"})]}),l.jsx("h1",{className:"up-username",children:y?"...":p}),l.jsx("p",{className:"up-subtitle",children:"Master Gambler"}),l.jsxs("div",{className:"up-balance-card",children:[l.jsx("div",{className:"up-balance-shimmer"}),l.jsxs("div",{className:"up-balance-content",children:[l.jsxs("div",{className:"up-balance-label",children:[l.jsx("span",{className:"up-balance-icon",children:"💵"}),l.jsx("span",{children:"Total Balance"})]}),l.jsxs("div",{className:"up-balance-amount",children:["$",y?"...":x.toLocaleString()]}),l.jsxs("div",{className:"up-balance-sparkles",children:[l.jsx("span",{className:"up-sparkle",children:"✨"}),l.jsx("span",{className:"up-sparkle",children:"✨"}),l.jsx("span",{className:"up-sparkle",children:"✨"})]})]})]}),l.jsxs("div",{className:"up-hero-buttons",children:[l.jsxs("button",{className:"up-stats-btn",onClick:()=>C("/UserStats"),children:[l.jsx("span",{className:"up-stats-icon",children:"📊"}),l.jsx("span",{children:"View Statistics"})]}),l.jsx("button",{className:"up-back-btn",onClick:()=>C("/LandingPage"),children:l.jsx("span",{children:"← Back to Games"})})]})]})]}),l.jsxs("div",{className:"up-quick-stats",children:[l.jsxs("div",{className:"up-stat-card",children:[l.jsx("div",{className:"up-stat-icon",children:"🎯"}),l.jsxs("div",{className:"up-stat-info",children:[l.jsx("div",{className:"up-stat-label",children:"Win Rate"}),l.jsx("div",{className:"up-stat-value",children:"Coming Soon"})]})]}),l.jsxs("div",{className:"up-stat-card",children:[l.jsx("div",{className:"up-stat-icon",children:"🎲"}),l.jsxs("div",{className:"up-stat-info",children:[l.jsx("div",{className:"up-stat-label",children:"Games Played"}),l.jsx("div",{className:"up-stat-value",children:"Coming Soon"})]})]}),l.jsxs("div",{className:"up-stat-card",children:[l.jsx("div",{className:"up-stat-icon",children:"🏅"}),l.jsxs("div",{className:"up-stat-info",children:[l.jsx("div",{className:"up-stat-label",children:"Rank"}),l.jsx("div",{className:"up-stat-value",children:"Coming Soon"})]})]})]}),l.jsx("div",{className:"up-section-title",children:"Quick Actions"}),l.jsx("div",{className:"up-actions-grid",children:$.map(K=>l.jsxs("button",{className:`up-action-card ${v===K.id?"up-selected":""}`,onClick:K.action,onMouseEnter:()=>h(K.id),onMouseLeave:()=>h(null),style:{"--card-gradient":K.gradient},children:[l.jsx("div",{className:"up-card-glow"}),l.jsxs("div",{className:"up-card-content",children:[l.jsx("div",{className:"up-action-icon-wrapper",children:l.jsx("div",{className:"up-action-icon",children:K.icon})}),l.jsx("div",{className:"up-action-title",children:K.title}),l.jsx("div",{className:"up-action-desc",children:K.desc}),l.jsx("div",{className:"up-card-arrow",children:"→"})]})]},K.id))})]})}),V&&l.jsx("div",{className:"up-modal-overlay",onClick:()=>G(!1),children:l.jsxs("div",{className:"up-avatar-modal",onClick:K=>K.stopPropagation(),children:[l.jsx("h3",{className:"up-avatar-modal-title",children:"Choose Your Avatar"}),l.jsx("div",{className:"up-avatar-grid",children:[1,2,3,4].map(K=>l.jsxs("div",{className:`up-avatar-option ${U[K]?"":"locked"} ${N===K?"selected":""}`,onClick:()=>U[K]&&ne(K),children:[l.jsx("div",{className:`up-avatar-option-icon ${I(K)}`,children:F(K)}),!U[K]&&l.jsx("div",{className:"up-avatar-lock",children:"🔒"}),N===K&&l.jsx("div",{className:"up-avatar-check",children:"✓"})]},K))}),l.jsx("button",{className:"up-modal-close",onClick:()=>G(!1),children:"Close"})]})}),o&&l.jsxs("div",{className:"up-message",children:[l.jsx("span",{className:"up-message-icon",children:"ℹ️"}),o]})]})}const Kx=`
* { box-sizing: border-box; margin: 0; padding: 0; }

html, body {
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes pulse-glow {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.1); }
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translate(-50%, 20px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

@keyframes sparkle {
  0%, 100% { opacity: 0; transform: scale(0); }
  50% { opacity: 1; transform: scale(1); }
}

@keyframes orb-float {
  0%, 100% { transform: translate(0, 0); }
  33% { transform: translate(30px, -30px); }
  66% { transform: translate(-20px, 20px); }
}

.up-screen {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #0a0e1a;
  font-family: "Work Sans", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  color: #fff;
  position: relative;
  overflow: hidden;
}

/* Animated Background */
.up-bg-animation {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.up-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.3;
  animation: orb-float 20s ease-in-out infinite;
}

.up-orb-1 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, #8b5cf6, transparent);
  top: 10%;
  left: 10%;
  animation-delay: 0s;
}

.up-orb-2 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, #6366f1, transparent);
  top: 50%;
  right: 10%;
  animation-delay: 7s;
}

.up-orb-3 {
  width: 350px;
  height: 350px;
  background: radial-gradient(circle, #ec4899, transparent);
  bottom: 10%;
  left: 30%;
  animation-delay: 14s;
}

/* Navigation Bar */
.up-navbar {
  background: rgba(10, 14, 26, 0.8);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(139, 92, 246, 0.2);
  padding: 12px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  animation: slideDown 0.5s ease;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
  flex-shrink: 0;
}

.up-nav-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.up-nav-logo {
  font-size: 26px;
  filter: drop-shadow(0 0 12px rgba(139, 92, 246, 0.8));
  animation: float 3s ease-in-out infinite;
}

.up-nav-title {
  font-size: 18px;
  font-weight: 900;
  letter-spacing: 1px;
  background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.up-nav-links {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.up-nav-btn {
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.3);
  color: #fff;
  padding: 8px 16px;
  border-radius: 10px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.up-nav-icon {
  font-size: 16px;
}

.up-nav-btn:hover {
  background: rgba(139, 92, 246, 0.2);
  border-color: rgba(139, 92, 246, 0.6);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(139, 92, 246, 0.4);
}

/* Main Content */
.up-main {
  flex: 1;
  padding: 20px 24px;
  overflow-y: auto;
  animation: fadeIn 0.6s ease;
  position: relative;
  z-index: 1;
}

.up-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* Hero Section */
.up-hero {
  position: relative;
  margin-bottom: 24px;
  border-radius: 20px;
  overflow: hidden;
  animation: scaleIn 0.6s ease;
}

.up-hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(99, 102, 241, 0.2) 50%, rgba(236, 72, 153, 0.2) 100%);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 32px;
}

.up-hero-content {
  position: relative;
  padding: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 16px;
}

/* Avatar */
.up-avatar-wrapper {
  position: relative;
  animation: float 4s ease-in-out infinite;
}

.up-avatar {
  position: relative;
  width: 120px;
  height: 120px;
}

.up-avatar-ring,
.up-avatar-ring-2 {
  position: absolute;
  inset: -10px;
  border-radius: 50%;
  border: 3px solid;
  border-color: #8b5cf6 transparent #ec4899 transparent;
  animation: rotate 3s linear infinite;
}

.up-avatar-ring-2 {
  inset: -20px;
  border-color: #6366f1 transparent #8b5cf6 transparent;
  animation-duration: 4s;
  animation-direction: reverse;
}

.up-avatar-icon {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 60px;
  border: 4px solid rgba(139, 92, 246, 0.5);
  box-shadow: 0 0 40px rgba(139, 92, 246, 0.6), inset 0 0 20px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 2;
}

.up-username {
  font-size: 36px;
  font-weight: 900;
  background: linear-gradient(135deg, #fff 0%, #8b5cf6 50%, #ec4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 1.5px;
  text-shadow: 0 0 40px rgba(139, 92, 246, 0.5);
  margin: 0;
}

.up-subtitle {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2.5px;
}

/* Balance Card */
.up-balance-card {
  position: relative;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%);
  border: 2px solid rgba(16, 185, 129, 0.4);
  border-radius: 16px;
  padding: 20px 32px;
  min-width: 260px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(16, 185, 129, 0.3);
  transition: all 0.3s;
}

.up-balance-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 48px rgba(16, 185, 129, 0.5);
}

.up-balance-shimmer {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  background-size: 200% 100%;
  animation: shimmer 3s linear infinite;
}

.up-balance-content {
  position: relative;
  z-index: 1;
}

.up-balance-label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.8);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 700;
  margin-bottom: 6px;
}

.up-balance-icon {
  font-size: 14px;
  animation: pulse-glow 2s ease-in-out infinite;
}

.up-balance-amount {
  font-size: 42px;
  font-weight: 900;
  color: #10b981;
  text-shadow: 0 0 30px rgba(16, 185, 129, 0.8), 0 0 60px rgba(16, 185, 129, 0.4);
  letter-spacing: 1px;
}

.up-balance-sparkles {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 8px;
}

.up-sparkle {
  font-size: 16px;
  animation: sparkle 2s ease-in-out infinite;
}

.up-sparkle:nth-child(1) { animation-delay: 0s; }
.up-sparkle:nth-child(2) { animation-delay: 0.7s; }
.up-sparkle:nth-child(3) { animation-delay: 1.4s; }

.up-back-btn {
  background: rgba(100, 116, 139, 0.2);
  border: 1px solid rgba(100, 116, 139, 0.4);
  color: #fff;
  padding: 12px 32px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.up-back-btn:hover {
  background: rgba(100, 116, 139, 0.4);
  transform: translateX(-4px);
  box-shadow: 0 4px 16px rgba(100, 116, 139, 0.4);
}

.up-hero-buttons {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
}

.up-stats-btn {
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.3) 0%, rgba(99, 102, 241, 0.3) 100%);
  border: 2px solid rgba(139, 92, 246, 0.6);
  color: #fff;
  padding: 14px 36px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 4px 20px rgba(139, 92, 246, 0.3);
}

.up-stats-icon {
  font-size: 20px;
}

.up-stats-btn:hover {
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.5) 0%, rgba(99, 102, 241, 0.5) 100%);
  border-color: rgba(139, 92, 246, 0.8);
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(139, 92, 246, 0.6);
}

/* Quick Stats */
.up-quick-stats {
  display: none;
}

.up-stat-card {
  background: rgba(139, 92, 246, 0.05);
  border: 1px solid rgba(139, 92, 246, 0.2);
  border-radius: 20px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s;
}

.up-stat-card:hover {
  background: rgba(139, 92, 246, 0.1);
  border-color: rgba(139, 92, 246, 0.4);
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(139, 92, 246, 0.3);
}

.up-stat-icon {
  font-size: 40px;
  filter: drop-shadow(0 4px 12px rgba(139, 92, 246, 0.5));
}

.up-stat-info {
  flex: 1;
}

.up-stat-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
  margin-bottom: 4px;
}

.up-stat-value {
  font-size: 20px;
  font-weight: 900;
  color: #fff;
}

/* Section Title */
.up-section-title {
  font-size: 22px;
  font-weight: 900;
  color: #fff;
  margin-bottom: 18px;
  text-align: center;
  letter-spacing: 1.5px;
  animation: slideDown 0.6s ease 0.3s both;
}

/* Action Cards */
.up-actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 18px;
  animation: slideDown 0.6s ease 0.4s both;
}

.up-action-card {
  position: relative;
  background: rgba(10, 14, 26, 0.6);
  border: 2px solid rgba(139, 92, 246, 0.2);
  border-radius: 16px;
  padding: 0;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  overflow: hidden;
  min-height: 160px;
}

.up-card-glow {
  position: absolute;
  inset: -2px;
  background: var(--card-gradient);
  opacity: 0;
  filter: blur(20px);
  transition: opacity 0.4s;
  z-index: 0;
}

.up-action-card:hover .up-card-glow {
  opacity: 0.6;
}

.up-card-content {
  position: relative;
  z-index: 1;
  background: rgba(10, 14, 26, 0.9);
  border-radius: 14px;
  padding: 20px;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
  transition: all 0.3s;
}

.up-action-card:hover .up-card-content {
  background: rgba(10, 14, 26, 0.7);
}

.up-action-card:hover {
  transform: translateY(-12px) scale(1.02);
  border-color: rgba(139, 92, 246, 0.6);
  box-shadow: 0 20px 60px rgba(139, 92, 246, 0.4);
}

.up-action-icon-wrapper {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--card-gradient);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.up-action-card:hover .up-action-icon-wrapper {
  transform: rotate(360deg) scale(1.1);
  box-shadow: 0 12px 32px rgba(139, 92, 246, 0.6);
}

.up-action-icon {
  font-size: 28px;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.5));
}

.up-action-title {
  font-size: 16px;
  font-weight: 900;
  color: #fff;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  margin-top: 6px;
}

.up-action-desc {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  font-weight: 500;
  line-height: 1.4;
}

.up-card-arrow {
  margin-top: auto;
  font-size: 24px;
  color: rgba(255, 255, 255, 0.4);
  transition: all 0.3s;
}

.up-action-card:hover .up-card-arrow {
  color: rgba(255, 255, 255, 0.9);
  transform: translateX(8px);
}

/* Message Popup */
.up-message {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.95) 0%, rgba(99, 102, 241, 0.95) 100%);
  color: white;
  padding: 16px 32px;
  border-radius: 16px;
  font-size: 16px;
  font-weight: 700;
  z-index: 1000;
  box-shadow: 0 8px 32px rgba(139, 92, 246, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.2);
  max-width: 90%;
  text-align: center;
  animation: slideUp 0.3s ease;
  display: flex;
  align-items: center;
  gap: 12px;
  backdrop-filter: blur(10px);
}

.up-message-icon {
  font-size: 20px;
}

/* Avatar Change Hint */
.up-avatar-change-hint {
  position: absolute;
  bottom: -30px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
  text-align: center;
  width: 100%;
  animation: pulse 2s infinite;
}

/* Avatar Modal */
.up-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fadeIn 0.3s ease;
}

.up-avatar-modal {
  background: linear-gradient(135deg, rgba(16, 20, 38, 0.95) 0%, rgba(26, 32, 58, 0.95) 100%);
  border: 2px solid rgba(139, 92, 246, 0.3);
  border-radius: 24px;
  padding: 32px;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  animation: scaleIn 0.3s ease;
}

.up-avatar-modal-title {
  font-size: 24px;
  font-weight: 900;
  color: #fff;
  margin-bottom: 24px;
  text-align: center;
  letter-spacing: 1px;
}

.up-avatar-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.up-avatar-option {
  position: relative;
  aspect-ratio: 1;
  border-radius: 16px;
  background: rgba(139, 92, 246, 0.1);
  border: 2px solid rgba(139, 92, 246, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
}

.up-avatar-option:hover:not(.locked) {
  transform: scale(1.05);
  border-color: rgba(139, 92, 246, 0.6);
  background: rgba(139, 92, 246, 0.2);
  box-shadow: 0 8px 24px rgba(139, 92, 246, 0.4);
}

.up-avatar-option.selected {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.2);
  box-shadow: 0 8px 24px rgba(16, 185, 129, 0.4);
}

.up-avatar-option.locked {
  opacity: 0.5;
  cursor: not-allowed;
}

.up-avatar-option-icon {
  font-size: 48px;
  filter: drop-shadow(0 4px 12px rgba(139, 92, 246, 0.6));
}

.up-avatar-option-icon.avatar2 {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.up-avatar-option-icon.avatar3 {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.up-avatar-option-icon.avatar4 {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.up-avatar-lock {
  position: absolute;
  font-size: 24px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.up-avatar-check {
  position: absolute;
  top: 4px;
  right: 4px;
  background: #10b981;
  color: white;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  font-size: 14px;
}

.up-modal-close {
  width: 100%;
  background: rgba(139, 92, 246, 0.2);
  border: 1px solid rgba(139, 92, 246, 0.4);
  color: #fff;
  padding: 12px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.up-modal-close:hover {
  background: rgba(139, 92, 246, 0.3);
  border-color: rgba(139, 92, 246, 0.6);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.4);
}

/* Avatar icon styling in main display */
.up-avatar-icon.avatar2 {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
}

.up-avatar-icon.avatar3 {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
}

.up-avatar-icon.avatar4 {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}

/* Responsive Design */
@media (max-width: 1024px) {
  .up-actions-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .up-navbar {
    flex-direction: column;
    gap: 12px;
    padding: 12px 16px;
    align-items: stretch;
  }
  
  .up-nav-brand {
    justify-content: center;
  }
  
  .up-nav-title {
    font-size: 18px;
  }
  
  .up-nav-links {
    justify-content: center;
    gap: 8px;
  }
  
  .up-nav-btn {
    padding: 8px 16px;
    font-size: 13px;
    flex: 1;
    justify-content: center;
  }
  
  .up-main {
    padding: 24px 16px;
  }
  
  .up-hero-content {
    padding: 40px 24px;
  }
  
  .up-avatar {
    width: 140px;
    height: 140px;
  }
  
  .up-avatar-icon {
    font-size: 70px;
  }
  
  .up-username {
    font-size: 36px;
  }
  
  .up-subtitle {
    font-size: 14px;
  }
  
  .up-balance-card {
    padding: 24px 32px;
    min-width: 280px;
  }
  
  .up-balance-amount {
    font-size: 44px;
  }
  
  .up-quick-stats {
    grid-template-columns: 1fr;
  }
  
  .up-actions-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .up-section-title {
    font-size: 24px;
  }
}

@media (max-width: 480px) {
  .up-navbar {
    padding: 10px 12px;
  }
  
  .up-nav-logo {
    font-size: 24px;
  }
  
  .up-nav-title {
    font-size: 14px;
  }
  
  .up-nav-btn {
    padding: 6px 12px;
    font-size: 11px;
    gap: 4px;
  }
  
  .up-nav-icon {
    font-size: 14px;
  }
  
  .up-main {
    padding: 20px 12px;
  }
  
  .up-hero {
    border-radius: 24px;
  }
  
  .up-hero-content {
    padding: 32px 20px;
  }
  
  .up-avatar {
    width: 120px;
    height: 120px;
  }
  
  .up-avatar-icon {
    font-size: 60px;
    border-width: 3px;
  }
  
  .up-avatar-ring,
  .up-avatar-ring-2 {
    border-width: 2px;
  }
  
  .up-username {
    font-size: 28px;
  }
  
  .up-subtitle {
    font-size: 12px;
  }
  
  .up-balance-card {
    padding: 20px 24px;
    min-width: 240px;
  }
  
  .up-balance-amount {
    font-size: 36px;
  }
  
  .up-balance-icon {
    font-size: 16px;
  }
  
  .up-section-title {
    font-size: 20px;
  }
  
  .up-action-card {
    min-height: 180px;
  }
  
  .up-card-content {
    padding: 24px 20px;
  }
  
  .up-action-icon-wrapper {
    width: 70px;
    height: 70px;
  }
  
  .up-action-icon {
    font-size: 36px;
  }
  
  .up-action-title {
    font-size: 18px;
  }
}

@media (max-width: 360px) {
  .up-nav-links {
    flex-direction: column;
    width: 100%;
  }
  
  .up-nav-btn {
    width: 100%;
  }
  
  .up-username {
    font-size: 24px;
  }
  
  .up-balance-amount {
    font-size: 32px;
  }
}
`,xf="https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/EditProfile.php",$x="https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/Shop.php";function Fx(){const o=We(),[u,p]=m.useState(""),[c,x]=m.useState(!0),[g,y]=m.useState(!1),[k,v]=m.useState(!1),[h,N]=m.useState(""),[S,U]=m.useState(!1),[q,V]=m.useState(""),[G,C]=m.useState(""),[R,X]=m.useState(!1),[J,ne]=m.useState(1),[F,I]=m.useState({username:"",email:"",avatar:1}),[$,K]=m.useState({item1:0,item2:0,item3:0}),P=O=>O===1?"avatar":`avatar${O}`,re=O=>{p(O),setTimeout(()=>p(""),3e3)};m.useEffect(()=>{let O=!1;const W=async()=>{try{const f=await fetch(xf,{method:"GET",credentials:"include"});if(O)return;const z=await f.text();let L={};try{L=z?JSON.parse(z):{}}catch(Q){console.error("JSON parse error:",Q)}if(O)return;if(!f.ok){console.error(L.error||"Failed to load profile"),re("Failed to load profile info");return}L.username&&N(L.username),L.email&&V(L.email),L.pfp&&ne(L.pfp)}catch(f){O||(console.error("Fetch error:",f),re("Error connecting to server"))}finally{O||x(!1)}},_=async()=>{try{const f=await fetch($x,{method:"GET",credentials:"include"});if(O)return;const z=await f.text();let L={};try{L=z?JSON.parse(z):{}}catch(Q){console.error("Shop JSON parse error:",Q)}if(O)return;K({item1:L.item1===1?1:0,item2:L.item2===1?1:0,item3:L.item3===1?1:0})}catch(f){O||console.error("Shop fetch error:",f)}};return W(),_(),()=>{O=!0}},[]);const me=async()=>{y(!0);try{const O=await fetch(xf,{method:"PUT",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:h,email:q,pfp:J})}),W=await O.text();let _={};try{_=W?JSON.parse(W):{}}catch(f){console.error("JSON parse error:",f)}O.ok?re(_.message||"Profile updated successfully"):(console.error(_),re(_.message||_.error||"Failed to update profile"))}catch(O){console.error(O),re("Error connecting to server")}finally{y(!1)}},je=O=>{V(O),!O||O.toLowerCase().endsWith("@buffalo.edu")?C(""):C("Email must be a @buffalo.edu address")},Oe=[{label:"Games",action:()=>o("/LandingPage")},{label:"Shop",action:()=>o("/Shop")},{label:"Leaderboard",action:()=>o("/Leaderboard")},{label:"Logout",action:()=>o("/")}],De=Oe.filter(O=>O.label!=="Logout"),Ee=Oe.find(O=>O.label==="Logout"),M=O=>{I(W=>{const _={...W};return O==="username"&&(_.username=h),O==="email"&&(_.email=q),O==="avatar"&&(_.avatar=J),_}),O==="username"&&v(!0),O==="email"&&U(!0),O==="avatar"&&X(!0)},Z=O=>{O==="username"&&(N(F.username),v(!1)),O==="email"&&(V(F.email),U(!1)),O==="avatar"&&(ne(F.avatar),X(!1))};return l.jsxs("div",{className:"profile-screen",children:[l.jsxs("nav",{className:"profile-side",children:[l.jsxs("h1",{className:"profile-brand",children:["GAMBLERS",l.jsx("br",{}),"PARADISE"]}),l.jsx("div",{className:"profile-logo",children:"♠♥♦♣"}),l.jsx("div",{className:"profile-nav",children:De.map(O=>l.jsx("button",{onClick:O.action,type:"button",children:O.label},O.label))}),Ee&&l.jsx("div",{className:"profile-nav pk-logout-container",children:l.jsx("button",{onClick:Ee.action,type:"button",children:Ee.label})})]}),l.jsx("main",{className:"profile-main",children:l.jsxs("div",{className:"profile-card",children:[l.jsxs("header",{className:"profile-header",children:[l.jsx("h2",{className:"profile-title",children:"Player Profile"}),l.jsx("p",{className:"profile-subtitle",children:"Review and update your account details"})]}),l.jsxs("div",{className:"profile-body",children:[l.jsxs("section",{className:"profile-avatar-block",children:[l.jsx("div",{className:`profile-avatar-frame ${P(J)}`}),l.jsx("div",{className:"profile-avatar-actions",children:R?l.jsxs(l.Fragment,{children:[l.jsx("div",{className:"profile-option-row",children:l.jsx("button",{className:`profile-avatar-option ${J===1?"is-active":""}`,onClick:()=>ne(1),type:"button",children:"Classic"})}),l.jsx("div",{className:"profile-option-row",children:$.item1===1&&l.jsx("button",{className:`profile-avatar-option ${J===2?"is-active":""}`,onClick:()=>ne(2),type:"button",children:"Crimson"})}),l.jsx("div",{className:"profile-option-row",children:$.item2===1&&l.jsx("button",{className:`profile-avatar-option ${J===3?"is-active":""}`,onClick:()=>ne(3),type:"button",children:"Azure"})}),l.jsx("div",{className:"profile-option-row",children:$.item3===1&&l.jsx("button",{className:`profile-avatar-option ${J===4?"is-active":""}`,onClick:()=>ne(4),type:"button",children:"Forest"})}),l.jsxs("div",{className:"profile-option-row",children:[l.jsx("button",{className:"profile-btn profile-btn-primary",type:"button",onClick:()=>X(!1),children:"Save Avatar"}),l.jsx("button",{className:"profile-btn profile-btn-secondary",type:"button",onClick:()=>Z("avatar"),children:"Cancel"})]})]}):l.jsx("button",{className:"profile-btn profile-btn-primary",type:"button",onClick:()=>M("avatar"),children:"Change Avatar"})})]}),l.jsxs("section",{className:"profile-info-block",children:[l.jsxs("div",{className:"profile-field",children:[l.jsx("span",{className:"profile-label",children:"Username"}),k?l.jsxs("div",{className:"profile-edit-row",children:[l.jsx("input",{className:"profile-input",value:h,onChange:O=>N(O.target.value),autoFocus:!0}),l.jsx("button",{className:"profile-btn profile-btn-primary",type:"button",onClick:()=>v(!1),children:"Save"}),l.jsx("button",{className:"profile-btn profile-btn-secondary",type:"button",onClick:()=>Z("username"),children:"Cancel"})]}):l.jsxs("div",{className:"profile-display",children:[l.jsx("span",{children:c?"Loading...":h||"Not set"}),l.jsx("button",{className:"profile-btn profile-btn-icon",type:"button",onClick:()=>M("username"),children:"✎"})]})]}),l.jsxs("div",{className:"profile-field",children:[l.jsx("span",{className:"profile-label",children:"Password"}),l.jsx("div",{className:"profile-display",children:l.jsx("span",{children:"********"})})]}),l.jsxs("div",{className:"profile-field",children:[l.jsx("span",{className:"profile-label",children:"Email"}),S?l.jsxs("div",{className:"profile-edit-row",children:[l.jsx("input",{className:"profile-input",type:"email",value:q,onChange:O=>je(O.target.value)}),l.jsx("button",{className:"profile-btn profile-btn-primary",type:"button",onClick:()=>U(!1),disabled:!!G,children:"Save"}),l.jsx("button",{className:"profile-btn profile-btn-secondary",type:"button",onClick:()=>Z("email"),children:"Cancel"}),l.jsx("div",{children:G&&l.jsx("span",{className:"profile-hint",style:{color:"#ef4444"},children:G})})]}):l.jsxs("div",{className:"profile-display",children:[l.jsx("span",{children:c?"Loading...":q||"Not set"}),l.jsx("button",{className:"profile-btn profile-btn-icon",type:"button",onClick:()=>M("email"),children:"✎"})]})]})]})]}),l.jsxs("footer",{className:"profile-footer",children:[l.jsx("div",{className:"profile-hint"}),l.jsx("button",{className:"profile-btn profile-btn-primary profile-save",onClick:me,disabled:g||!!G,type:"button",children:g?"Saving…":"Save Profile"})]}),l.jsx("div",{style:{textAlign:"center",marginTop:"16px"},children:l.jsx("button",{className:"bj-back",onClick:async()=>{o("/UserProfile")},children:"← Back to Profile"})})]})}),u&&l.jsx("div",{className:"message-popup",children:u})]})}function Wx(){const[o,u]=m.useState(1),[p,c]=m.useState(""),[x,g]=m.useState(""),[y,k]=m.useState(""),[v,h]=m.useState(""),[N,S]=m.useState(""),[U,q]=m.useState(""),[V,G]=m.useState(!1),C=We(),R=async J=>{J.preventDefault(),S(""),q(""),G(!0);try{const F=await(await fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/forgot-password-otp.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:p})})).json();F.ok?(S(F.message),u(2)):q(F.message||"An error occurred")}catch(ne){q("Failed to connect to server"),console.error(ne)}finally{G(!1)}},X=async J=>{if(J.preventDefault(),S(""),q(""),y!==v){q("Passwords do not match");return}if(y.length<6){q("Password must be at least 6 characters");return}G(!0);try{const F=await(await fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/verify-otp-reset.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:p,otp:x,password:y,confirmPassword:v})})).json();F.ok?(S(F.message),setTimeout(()=>{C("/login")},2e3)):q(F.message||"An error occurred")}catch(ne){q("Failed to connect to server"),console.error(ne)}finally{G(!1)}};return l.jsxs("div",{className:"pk-screen",children:[l.jsxs("nav",{className:"pk-side",children:[l.jsxs("h1",{className:"pk-brand",children:["GAMBLERS",l.jsx("br",{}),"PARADISE"]}),l.jsx("div",{className:"pk-logo",children:"♠♥♦♣"}),l.jsx("div",{className:"pk-welcome",children:"Password Recovery"})]}),l.jsx("main",{className:"pk-main",children:l.jsx("div",{className:"pk-container pk-auth-container",children:o===1?l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"pk-header",children:[l.jsx("h2",{className:"pk-title",children:"Forgot Password"}),l.jsx("p",{className:"pk-subtitle",children:"Enter your email to receive a 6-digit OTP"})]}),l.jsxs("form",{className:"pk-form",onSubmit:R,children:[l.jsxs("div",{className:"pk-field",children:[l.jsx("label",{className:"pk-label",children:"Email Address"}),l.jsx("input",{className:"pk-input",type:"email",placeholder:"yourname@buffalo.edu",value:p,onChange:J=>c(J.target.value),required:!0})]}),U&&l.jsx("div",{className:"pk-error",children:U}),N&&l.jsx("div",{className:"pk-success",children:N}),l.jsx("button",{className:"pk-btn pk-primary pk-btn-full",type:"submit",disabled:V,children:V?"SENDING...":"SEND OTP"})]}),l.jsx(ln,{className:"pk-link-center",to:"/login",children:"← Back to Login"})]}):l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"pk-header",children:[l.jsx("h2",{className:"pk-title",children:"Reset Password"}),l.jsxs("p",{className:"pk-subtitle",children:["Enter the 6-digit OTP sent to ",p]})]}),l.jsxs("form",{className:"pk-form",onSubmit:X,children:[l.jsxs("div",{className:"pk-field",children:[l.jsx("label",{className:"pk-label",children:"6-Digit OTP"}),l.jsx("input",{className:"pk-input pk-input-otp",type:"text",placeholder:"000000",value:x,onChange:J=>g(J.target.value.replace(/\D/g,"").slice(0,6)),maxLength:6,required:!0,style:{textAlign:"center",fontSize:"28px",letterSpacing:"0.5rem",fontWeight:"900"}})]}),l.jsxs("div",{className:"pk-field",children:[l.jsx("label",{className:"pk-label",children:"New Password"}),l.jsx("input",{className:"pk-input",type:"password",placeholder:"Enter new password",value:y,onChange:J=>k(J.target.value),required:!0})]}),l.jsxs("div",{className:"pk-field",children:[l.jsx("label",{className:"pk-label",children:"Confirm Password"}),l.jsx("input",{className:"pk-input",type:"password",placeholder:"Re-enter new password",value:v,onChange:J=>h(J.target.value),required:!0})]}),U&&l.jsx("div",{className:"pk-error",children:U}),N&&l.jsx("div",{className:"pk-success",children:N}),l.jsx("button",{className:"pk-btn pk-primary pk-btn-full",type:"submit",disabled:V,children:V?"RESETTING...":"RESET PASSWORD"}),l.jsx("button",{type:"button",onClick:()=>{u(1),g(""),k(""),h(""),q(""),S("")},className:"pk-btn pk-check pk-btn-full",style:{marginTop:"10px"},children:"RESEND OTP"})]}),l.jsx(ln,{className:"pk-link-center",to:"/login",children:"← Back to Login"})]})})})]})}function Px(){const[o]=Rx(),u=We(),[p,c]=m.useState(""),[x,g]=m.useState(""),[y,k]=m.useState(""),[v,h]=m.useState(""),[N,S]=m.useState(""),[U,q]=m.useState(!1);m.useEffect(()=>{const G=o.get("token");G?c(G):S("Invalid reset link. Token is missing.")},[o]);const V=async G=>{if(G.preventDefault(),h(""),S(""),x!==y){S("Passwords do not match");return}if(x.length<6){S("Password must be at least 6 characters");return}q(!0);try{const R=await(await fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/reset-password.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token:p,password:x,confirmPassword:y})})).json();R.ok?(h(R.message),g(""),k(""),setTimeout(()=>{u("/login")},2e3)):S(R.message||"An error occurred")}catch(C){S("Failed to connect to server"),console.error(C)}finally{q(!1)}};return l.jsxs("div",{className:"pk-screen",children:[l.jsxs("nav",{className:"pk-side",children:[l.jsxs("h1",{className:"pk-brand",children:["GAMBLERS",l.jsx("br",{}),"PARADISE"]}),l.jsx("div",{className:"pk-logo",children:"♠♥♦♣"}),l.jsx("div",{className:"pk-welcome",children:"Set New Password"})]}),l.jsx("main",{className:"pk-main",children:l.jsxs("div",{className:"pk-container pk-auth-container",children:[l.jsxs("div",{className:"pk-header",children:[l.jsx("h2",{className:"pk-title",children:"Reset Password"}),l.jsx("p",{className:"pk-subtitle",children:"Enter your new password below"})]}),l.jsxs("form",{className:"pk-form",onSubmit:V,children:[l.jsxs("div",{className:"pk-field",children:[l.jsx("label",{className:"pk-label",children:"New Password"}),l.jsx("input",{className:"pk-input",type:"password",placeholder:"Enter new password",value:x,onChange:G=>g(G.target.value),required:!0,disabled:!p})]}),l.jsxs("div",{className:"pk-field",children:[l.jsx("label",{className:"pk-label",children:"Confirm Password"}),l.jsx("input",{className:"pk-input",type:"password",placeholder:"Re-enter new password",value:y,onChange:G=>k(G.target.value),required:!0,disabled:!p})]}),N&&l.jsx("div",{className:"pk-error",children:N}),v&&l.jsx("div",{className:"pk-success",children:v}),l.jsx("button",{className:"pk-btn pk-primary pk-btn-full",type:"submit",disabled:U||!p,children:U?"RESETTING...":"RESET PASSWORD"})]}),l.jsx(ln,{className:"pk-link-center",to:"/login",children:"← Back to Login"})]})})]})}const Ix="https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/statistics.php";function eh(){const[o,u]=m.useState("Guest"),[p,c]=m.useState(0),[x,g]=m.useState(0),[y,k]=m.useState(0),[v,h]=m.useState("None"),[N,S]=m.useState(0),[U,q]=m.useState(0),[V,G]=m.useState(!0),[C,R]=m.useState({winnings:0,loss:0,games:0,bigWin:0,bigLoss:0}),X=We();m.useEffect(()=>{(async()=>{try{const I=await fetch(Ix,{method:"GET",credentials:"include"});if(!I.ok){console.warn("Failed to fetch statistics"),G(!1);return}const $=await I.json();$.ok?(u($.username||"Guest"),c($.lifeWin||0),g($.lifeLoss||0),k($.gamesPlayed||0),h($["Favourite Game"]||"None"),S($.biggestWin||0),q($.biggestLoss||0)):console.warn("Statistics not found:",$.message)}catch(I){console.error("Failed to fetch statistics:",I)}finally{G(!1)}})()},[]),m.useEffect(()=>{if(!V){let K=0;const P=setInterval(()=>{K++;const re=K/60;R({winnings:Math.floor(p*re),loss:Math.floor(x*re),games:Math.floor(y*re),bigWin:Math.floor(N*re),bigLoss:Math.floor(U*re)}),K>=60&&(clearInterval(P),R({winnings:p,loss:x,games:y,bigWin:N,bigLoss:U}))},25);return()=>clearInterval(P)}},[V,p,x,y,N,U]);const J=p-x,ne=y>0?(p/(p+x)*100).toFixed(1):0;return V?l.jsxs("div",{className:"st-screen",children:[l.jsx("style",{children:hf}),l.jsxs("div",{className:"st-loader",children:[l.jsx("div",{className:"st-spinner"}),l.jsx("div",{className:"st-loader-text",children:"Loading Your Epic Stats..."})]})]}):l.jsxs("div",{className:"st-screen",children:[l.jsx("style",{children:hf}),l.jsxs("div",{className:"st-bg-animation",children:[l.jsx("div",{className:"st-orb st-orb-1"}),l.jsx("div",{className:"st-orb st-orb-2"}),l.jsx("div",{className:"st-orb st-orb-3"}),l.jsx("div",{className:"st-orb st-orb-4"})]}),l.jsx("div",{className:"st-particles",children:[...Array(20)].map((F,I)=>l.jsx("div",{className:"st-particle",style:{left:`${Math.random()*100}%`,animationDelay:`${Math.random()*5}s`,animationDuration:`${5+Math.random()*10}s`}},I))}),l.jsxs("div",{className:"st-header",children:[l.jsx("div",{className:"st-header-bg"}),l.jsxs("div",{className:"st-header-content",children:[l.jsxs("button",{className:"st-back-btn",onClick:()=>X("/UserProfile"),children:[l.jsx("span",{className:"st-back-icon",children:"←"}),l.jsx("span",{children:"Back"})]}),l.jsxs("div",{className:"st-title-group",children:[l.jsxs("div",{className:"st-icon-wrapper",children:[l.jsx("div",{className:"st-icon-ring"}),l.jsx("div",{className:"st-icon",children:"📊"})]}),l.jsx("h1",{className:"st-title",children:"PERFORMANCE DASHBOARD"}),l.jsx("p",{className:"st-subtitle",children:"Your Gaming Journey Unveiled"})]}),l.jsxs("div",{className:"st-user-badge",children:[l.jsx("div",{className:"st-user-avatar",children:"👤"}),l.jsxs("div",{className:"st-user-info",children:[l.jsx("div",{className:"st-user-label",children:"Player"}),l.jsx("div",{className:"st-user-name",children:o})]})]})]})]}),l.jsx("div",{className:"st-main",children:l.jsxs("div",{className:"st-container",children:[l.jsxs("div",{className:"st-hero-stats",children:[l.jsxs("div",{className:"st-hero-card st-profit",children:[l.jsx("div",{className:"st-hero-bg"}),l.jsxs("div",{className:"st-hero-content",children:[l.jsx("div",{className:"st-hero-icon",children:"💰"}),l.jsx("div",{className:"st-hero-label",children:"Net Profit/Loss"}),l.jsxs("div",{className:`st-hero-value ${J>=0?"st-positive":"st-negative"}`,children:[J>=0?"+":"","$",J.toLocaleString()]}),l.jsx("div",{className:"st-hero-badge",children:J>=0?"📈 Winning":"📉 Recovering"})]})]}),l.jsxs("div",{className:"st-hero-card st-winrate",children:[l.jsx("div",{className:"st-hero-bg"}),l.jsxs("div",{className:"st-hero-content",children:[l.jsx("div",{className:"st-hero-icon",children:"🎯"}),l.jsx("div",{className:"st-hero-label",children:"Win Rate"}),l.jsxs("div",{className:"st-hero-value st-accent",children:[ne,"%"]}),l.jsx("div",{className:"st-hero-progress",children:l.jsx("div",{className:"st-progress-bar",style:{width:`${ne}%`}})})]})]})]}),l.jsxs("div",{className:"st-section-title",children:[l.jsx("span",{className:"st-section-icon",children:"🏆"}),l.jsx("span",{children:"Your Achievements"})]}),l.jsxs("div",{className:"st-stats-grid",children:[l.jsxs("div",{className:"st-stat-card st-card-1",children:[l.jsx("div",{className:"st-card-glow"}),l.jsxs("div",{className:"st-card-inner",children:[l.jsxs("div",{className:"st-card-header",children:[l.jsx("div",{className:"st-card-icon",children:"💸"}),l.jsx("div",{className:"st-card-badge",children:"Total"})]}),l.jsx("div",{className:"st-card-label",children:"Lifetime Winnings"}),l.jsxs("div",{className:"st-card-value st-value-green",children:["$",C.winnings.toLocaleString()]}),l.jsx("div",{className:"st-card-footer",children:l.jsx("div",{className:"st-card-trend st-trend-up",children:"↗ All Time High"})})]})]}),l.jsxs("div",{className:"st-stat-card st-card-2",children:[l.jsx("div",{className:"st-card-glow"}),l.jsxs("div",{className:"st-card-inner",children:[l.jsxs("div",{className:"st-card-header",children:[l.jsx("div",{className:"st-card-icon",children:"💔"}),l.jsx("div",{className:"st-card-badge",children:"Total"})]}),l.jsx("div",{className:"st-card-label",children:"Lifetime Losses"}),l.jsxs("div",{className:"st-card-value st-value-red",children:["$",C.loss.toLocaleString()]}),l.jsx("div",{className:"st-card-footer",children:l.jsx("div",{className:"st-card-trend st-trend-down",children:"Learning Curve"})})]})]}),l.jsxs("div",{className:"st-stat-card st-card-3",children:[l.jsx("div",{className:"st-card-glow"}),l.jsxs("div",{className:"st-card-inner",children:[l.jsxs("div",{className:"st-card-header",children:[l.jsx("div",{className:"st-card-icon",children:"🎲"}),l.jsx("div",{className:"st-card-badge",children:"Count"})]}),l.jsx("div",{className:"st-card-label",children:"Games Played"}),l.jsx("div",{className:"st-card-value st-value-blue","data-testid":"gamesPlayed",children:C.games.toLocaleString()}),l.jsx("div",{className:"st-card-footer",children:l.jsx("div",{className:"st-card-trend",children:"Experience Points"})})]})]}),l.jsxs("div",{className:"st-stat-card st-card-4",children:[l.jsx("div",{className:"st-card-glow"}),l.jsxs("div",{className:"st-card-inner",children:[l.jsxs("div",{className:"st-card-header",children:[l.jsx("div",{className:"st-card-icon",children:"⭐"}),l.jsx("div",{className:"st-card-badge",children:"Preference"})]}),l.jsx("div",{className:"st-card-label",children:"Favorite Game"}),l.jsx("div",{className:"st-card-value st-value-purple","data-testid":"favoriteGame",children:v}),l.jsx("div",{className:"st-card-footer",children:l.jsx("div",{className:"st-card-trend",children:"Most Played"})})]})]})]}),l.jsxs("div",{className:"st-section-title",children:[l.jsx("span",{className:"st-section-icon",children:"🔥"}),l.jsx("span",{children:"Record Breakers"})]}),l.jsxs("div",{className:"st-records-grid",children:[l.jsxs("div",{className:"st-record-card st-record-win",children:[l.jsx("div",{className:"st-record-bg"}),l.jsxs("div",{className:"st-record-content",children:[l.jsxs("div",{className:"st-record-icon-wrapper",children:[l.jsx("div",{className:"st-record-icon",children:"🏅"}),l.jsx("div",{className:"st-record-ring"})]}),l.jsx("div",{className:"st-record-label",children:"Biggest Win"}),l.jsxs("div",{className:"st-record-value st-win-glow",children:["$",C.bigWin.toLocaleString()]}),l.jsx("div",{className:"st-record-subtitle",children:"Your Greatest Victory"})]})]}),l.jsxs("div",{className:"st-record-card st-record-loss",children:[l.jsx("div",{className:"st-record-bg"}),l.jsxs("div",{className:"st-record-content",children:[l.jsxs("div",{className:"st-record-icon-wrapper",children:[l.jsx("div",{className:"st-record-icon",children:"⚡"}),l.jsx("div",{className:"st-record-ring"})]}),l.jsx("div",{className:"st-record-label",children:"Biggest Loss"}),l.jsxs("div",{className:"st-record-value st-loss-glow",children:["$",C.bigLoss.toLocaleString()]}),l.jsx("div",{className:"st-record-subtitle",children:"The One That Got Away"})]})]})]}),l.jsxs("div",{className:"st-motivational",children:[l.jsx("div",{className:"st-motivational-bg"}),l.jsxs("div",{className:"st-motivational-content",children:[l.jsx("div",{className:"st-quote-icon",children:"💬"}),l.jsx("div",{className:"st-quote-text",children:J>=0?"Fortune favors the bold! Keep riding your winning streak! 🚀":"Every loss is a lesson. Your comeback story starts now! 💪"})]})]})]})})]})}const hf=`
* { box-sizing: border-box; margin: 0; padding: 0; }

html, body {
  height: 100%;
  overflow: auto;
}

@keyframes st-orb-float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(30px, -30px) scale(1.1); }
  50% { transform: translate(-20px, 20px) scale(0.9); }
  75% { transform: translate(40px, 10px) scale(1.05); }
}

@keyframes st-particle-rise {
  0% {
    opacity: 0;
    transform: translateY(0) scale(0);
  }
  50% {
    opacity: 0.8;
  }
  100% {
    opacity: 0;
    transform: translateY(-100vh) scale(1);
  }
}

@keyframes st-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes st-pulse-ring {
  0% {
    transform: scale(0.8);
    opacity: 1;
  }
  100% {
    transform: scale(1.3);
    opacity: 0;
  }
}

@keyframes st-slide-up {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes st-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes st-glow-pulse {
  0%, 100% {
    box-shadow: 0 0 20px rgba(139, 92, 246, 0.4);
  }
  50% {
    box-shadow: 0 0 40px rgba(139, 92, 246, 0.8);
  }
}

@keyframes st-shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

@keyframes st-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.st-screen {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #050812;
  font-family: "Inter", "Work Sans", system-ui, -apple-system, sans-serif;
  color: #fff;
  position: relative;
  overflow: hidden;
}

/* Background Animation */
.st-bg-animation {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.st-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  opacity: 0.25;
  animation: st-orb-float 25s ease-in-out infinite;
}

.st-orb-1 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, #8b5cf6, transparent);
  top: -10%;
  left: -10%;
  animation-delay: 0s;
}

.st-orb-2 {
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, #06b6d4, transparent);
  top: 40%;
  right: -15%;
  animation-delay: 8s;
}

.st-orb-3 {
  width: 450px;
  height: 450px;
  background: radial-gradient(circle, #ec4899, transparent);
  bottom: -10%;
  left: 20%;
  animation-delay: 16s;
}

.st-orb-4 {
  width: 550px;
  height: 550px;
  background: radial-gradient(circle, #10b981, transparent);
  top: 20%;
  left: 40%;
  animation-delay: 12s;
}

/* Particles */
.st-particles {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.st-particle {
  position: absolute;
  width: 4px;
  height: 4px;
  background: rgba(139, 92, 246, 0.6);
  border-radius: 50%;
  animation: st-particle-rise linear infinite;
  bottom: -10px;
}

/* Loader */
.st-loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  gap: 24px;
}

.st-spinner {
  width: 80px;
  height: 80px;
  border: 6px solid rgba(139, 92, 246, 0.2);
  border-top-color: #8b5cf6;
  border-radius: 50%;
  animation: st-spin 1s linear infinite;
}

.st-loader-text {
  font-size: 20px;
  font-weight: 700;
  background: linear-gradient(135deg, #8b5cf6, #06b6d4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Header */
.st-header {
  position: relative;
  padding: 18px 24px;
  animation: st-slide-up 0.6s ease;
  z-index: 10;
  flex-shrink: 0;
}

.st-header-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(139, 92, 246, 0.1) 0%, transparent 100%);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(139, 92, 246, 0.2);
}

.st-header-content {
  position: relative;
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 24px;
}

.st-back-btn {
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.3);
  color: #fff;
  padding: 10px 18px;
  border-radius: 10px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 8px;
}

.st-back-icon {
  font-size: 18px;
  transition: transform 0.3s;
}

.st-back-btn:hover {
  background: rgba(139, 92, 246, 0.2);
  border-color: rgba(139, 92, 246, 0.6);
  transform: translateX(-4px);
}

.st-back-btn:hover .st-back-icon {
  transform: translateX(-4px);
}

.st-title-group {
  text-align: center;
}

.st-icon-wrapper {
  position: relative;
  display: inline-block;
  margin-bottom: 16px;
}

.st-icon {
  font-size: 48px;
  filter: drop-shadow(0 0 20px rgba(139, 92, 246, 0.8));
  animation: st-bounce 2s ease-in-out infinite;
}

.st-icon-ring {
  position: absolute;
  inset: -10px;
  border: 3px solid rgba(139, 92, 246, 0.5);
  border-radius: 50%;
  animation: st-pulse-ring 2s ease-out infinite;
}

.st-title {
  font-size: 42px;
  font-weight: 900;
  background: linear-gradient(135deg, #fff 0%, #8b5cf6 50%, #06b6d4 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 2px;
  margin-bottom: 8px;
}

.st-subtitle {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.6);
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.st-user-badge {
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 16px;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.st-user-avatar {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #8b5cf6, #06b6d4);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  box-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
}

.st-user-info {
  text-align: left;
}

.st-user-label {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
}

.st-user-name {
  font-size: 16px;
  font-weight: 700;
  color: #fff;
}

/* Main Content */
.st-main {
  flex: 1;
  position: relative;
  z-index: 2;
  padding: 40px 24px 80px;
  animation: st-fade-in 0.8s ease;
  overflow-y: auto;
}

.st-container {
  max-width: 1400px;
  margin: 0 auto;
}

/* Hero Stats */
.st-hero-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  margin-bottom: 18px;
  animation: st-slide-up 0.6s ease 0.2s both;
}

.st-hero-card {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  min-height: 160px;
  cursor: pointer;
  transition: all 0.4s;
}

.st-hero-card:hover {
  transform: translateY(-8px) scale(1.02);
}

.st-hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(99, 102, 241, 0.15));
  backdrop-filter: blur(10px);
  border: 2px solid rgba(139, 92, 246, 0.3);
  border-radius: 24px;
  transition: all 0.4s;
}

.st-hero-card:hover .st-hero-bg {
  border-color: rgba(139, 92, 246, 0.6);
  box-shadow: 0 20px 60px rgba(139, 92, 246, 0.4);
}

.st-hero-content {
  position: relative;
  padding: 24px;
  text-align: center;
}

.st-hero-icon {
  font-size: 40px;
  margin-bottom: 12px;
  filter: drop-shadow(0 4px 20px rgba(139, 92, 246, 0.6));
}

.st-hero-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-weight: 700;
  margin-bottom: 8px;
}

.st-hero-value {
  font-size: 34px;
  font-weight: 900;
  margin-bottom: 10px;
  letter-spacing: 1px;
}

.st-positive {
  color: #10b981;
  text-shadow: 0 0 30px rgba(16, 185, 129, 0.6);
}

.st-negative {
  color: #ef4444;
  text-shadow: 0 0 30px rgba(239, 68, 68, 0.6);
}

.st-accent {
  color: #06b6d4;
  text-shadow: 0 0 30px rgba(6, 182, 212, 0.6);
}

.st-hero-badge {
  display: inline-block;
  background: rgba(139, 92, 246, 0.2);
  border: 1px solid rgba(139, 92, 246, 0.4);
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.st-hero-progress {
  margin-top: 16px;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
}

.st-progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #06b6d4, #8b5cf6);
  border-radius: 4px;
  transition: width 1.5s ease;
  box-shadow: 0 0 20px rgba(6, 182, 212, 0.8);
}

/* Section Title */
.st-section-title {
  font-size: 20px;
  font-weight: 900;
  color: #fff;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  letter-spacing: 1.5px;
  animation: st-slide-up 0.6s ease 0.3s both;
}

.st-section-icon {
  font-size: 24px;
  filter: drop-shadow(0 0 12px rgba(139, 92, 246, 0.6));
}

/* Stats Grid */
.st-stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-bottom: 18px;
  animation: st-slide-up 0.6s ease 0.4s both;
}

.st-stat-card {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.st-stat-card:hover {
  transform: translateY(-12px) scale(1.03);
}

.st-card-glow {
  position: absolute;
  inset: -3px;
  background: linear-gradient(135deg, #8b5cf6, #06b6d4);
  opacity: 0;
  filter: blur(20px);
  transition: opacity 0.4s;
  z-index: 0;
}

.st-stat-card:hover .st-card-glow {
  opacity: 0.7;
}

.st-card-inner {
  position: relative;
  background: rgba(10, 14, 26, 0.9);
  border: 2px solid rgba(139, 92, 246, 0.3);
  border-radius: 18px;
  padding: 28px 24px;
  z-index: 1;
  transition: all 0.3s;
}

.st-stat-card:hover .st-card-inner {
  background: rgba(10, 14, 26, 0.7);
  border-color: rgba(139, 92, 246, 0.6);
}

.st-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.st-card-icon {
  font-size: 28px;
  filter: drop-shadow(0 4px 12px rgba(139, 92, 246, 0.6));
}

.st-card-badge {
  background: rgba(139, 92, 246, 0.2);
  border: 1px solid rgba(139, 92, 246, 0.4);
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.st-card-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
  margin-bottom: 8px;
}

.st-card-value {
  font-size: 28px;
  font-weight: 900;
  margin-bottom: 8px;
  letter-spacing: 1px;
}

.st-value-green {
  color: #10b981;
  text-shadow: 0 0 20px rgba(16, 185, 129, 0.5);
}

.st-value-red {
  color: #ef4444;
  text-shadow: 0 0 20px rgba(239, 68, 68, 0.5);
}

.st-value-blue {
  color: #06b6d4;
  text-shadow: 0 0 20px rgba(6, 182, 212, 0.5);
}

.st-value-purple {
  color: #8b5cf6;
  text-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
}

.st-card-footer {
  border-top: 1px solid rgba(139, 92, 246, 0.2);
  padding-top: 12px;
}

.st-card-trend {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 600;
}

.st-trend-up {
  color: #10b981;
}

.st-trend-down {
  color: #ef4444;
}

/* Records Grid */
.st-records-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  margin-bottom: 18px;
  animation: st-slide-up 0.6s ease 0.5s both;
}

.st-record-card {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  min-height: 180px;
  cursor: pointer;
  transition: all 0.4s;
}

.st-record-card:hover {
  transform: translateY(-12px) scale(1.02);
}

.st-record-bg {
  position: absolute;
  inset: 0;
  backdrop-filter: blur(10px);
  border: 2px solid;
  border-radius: 24px;
  transition: all 0.4s;
}

.st-record-win .st-record-bg {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(5, 150, 105, 0.15));
  border-color: rgba(16, 185, 129, 0.3);
}

.st-record-win:hover .st-record-bg {
  border-color: rgba(16, 185, 129, 0.6);
  box-shadow: 0 20px 60px rgba(16, 185, 129, 0.4);
}

.st-record-loss .st-record-bg {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(220, 38, 38, 0.15));
  border-color: rgba(239, 68, 68, 0.3);
}

.st-record-loss:hover .st-record-bg {
  border-color: rgba(239, 68, 68, 0.6);
  box-shadow: 0 20px 60px rgba(239, 68, 68, 0.4);
}

.st-record-content {
  position: relative;
  padding: 24px;
  text-align: center;
}

.st-record-icon-wrapper {
  position: relative;
  display: inline-block;
  margin-bottom: 8px;
}

.st-record-icon {
  font-size: 48px;
  filter: drop-shadow(0 8px 24px rgba(139, 92, 246, 0.8));
  position: relative;
  z-index: 2;
}

.st-record-ring {
  position: absolute;
  inset: -20px;
  border: 4px solid rgba(139, 92, 246, 0.4);
  border-radius: 50%;
  animation: st-pulse-ring 2s ease-out infinite;
}

.st-record-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-weight: 700;
  margin-bottom: 10px;
}

.st-record-value {
  font-size: 38px;
  font-weight: 900;
  margin-bottom: 8px;
  letter-spacing: 1px;
}

.st-win-glow {
  color: #10b981;
  text-shadow: 0 0 40px rgba(16, 185, 129, 0.8), 0 0 80px rgba(16, 185, 129, 0.4);
}

.st-loss-glow {
  color: #ef4444;
  text-shadow: 0 0 40px rgba(239, 68, 68, 0.8), 0 0 80px rgba(239, 68, 68, 0.4);
}

.st-record-subtitle {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  font-style: italic;
  font-weight: 500;
}

/* Motivational Section */
.st-motivational {
  display: none;
}

.st-motivational-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2));
  backdrop-filter: blur(10px);
  border: 2px solid rgba(139, 92, 246, 0.4);
  border-radius: 24px;
}

.st-motivational-content {
  position: relative;
  padding: 40px 32px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.st-quote-icon {
  font-size: 48px;
  filter: drop-shadow(0 4px 20px rgba(139, 92, 246, 0.8));
}

.st-quote-text {
  font-size: 24px;
  font-weight: 700;
  color: #fff;
  line-height: 1.6;
  max-width: 800px;
  background: linear-gradient(135deg, #fff, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .st-header-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .st-back-btn {
    justify-self: start;
  }
  
  .st-user-badge {
    justify-self: end;
  }
}

@media (max-width: 768px) {
  .st-title {
    font-size: 32px;
  }
  
  .st-subtitle {
    font-size: 13px;
  }
  
  .st-hero-stats,
  .st-stats-grid,
  .st-records-grid {
    grid-template-columns: 1fr;
  }
  
  .st-hero-value {
    font-size: 40px;
  }
  
  .st-card-value {
    font-size: 32px;
  }
  
  .st-record-value {
    font-size: 44px;
  }
  
  .st-quote-text {
    font-size: 20px;
  }
}

@media (max-width: 480px) {
  .st-header {
    padding: 20px 16px;
  }
  
  .st-title {
    font-size: 24px;
  }
  
  .st-icon {
    font-size: 36px;
  }
  
  .st-main {
    padding: 24px 16px 60px;
  }
  
  .st-hero-value {
    font-size: 32px;
  }
  
  .st-card-value {
    font-size: 28px;
  }
  
  .st-record-value {
    font-size: 36px;
  }
  
  .st-record-icon {
    font-size: 56px;
  }
  
  .st-section-title {
    font-size: 22px;
  }
  
  .st-quote-text {
    font-size: 18px;
  }
}
`,Zo=["🍒","🍋","🍊","🍉","⭐","💎","7️⃣","🔔"],th="7️⃣";function ah(){const o=We(),[u,p]=m.useState(!0),[c,x]=m.useState(0),[g,y]=m.useState(10),[k,v]=m.useState(!1),[h,N]=m.useState([0,0,0]),[S,U]=m.useState([[0,1,2],[0,1,2],[0,1,2]]),[q,V]=m.useState(""),[G,C]=m.useState(0),[R,X]=m.useState(!1),[J,ne]=m.useState(!1),[F,I]=m.useState([]),[$,K]=m.useState(!1),[P,re]=m.useState(null),me=[m.useRef(null),m.useRef(null),m.useRef(null)];m.useEffect(()=>{(async()=>{await je(),setTimeout(()=>p(!1),600)})()},[]);const je=async()=>{try{const O=await fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/balance.php",{method:"POST",credentials:"include"});if(!O.ok)throw new Error(`HTTP error! status: ${O.status}`);const W=await O.text(),_=W?JSON.parse(W):{};_.ok&&x(_.balance)}catch(O){console.error("Failed to fetch balance:",O)}},Oe=async()=>{if(k)return;if(g<=0){Ee("Please set a bet!");return}if(g>c){Ee("Insufficient balance!");return}v(!0),V(""),X(!1),ne(!1),C(0);const O=me.map((W,_)=>setInterval(()=>{W.current?.classList.add("slots-reel-spinning");const f=Array(3).fill(0).map(()=>Math.floor(Math.random()*Zo.length));U(z=>{const L=[...z];return L[_]=f,L})},50));try{const W=await fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/slots.php",{method:"POST",credentials:"include",body:new URLSearchParams({bet:g})});if(!W.ok)throw new Error(`HTTP error! status: ${W.status}`);const _=await W.text(),f=_?JSON.parse(_):{};if(!f.ok){Ee(f.message||"Spin failed"),De(O);return}const z=f.indexes||[0,0,0];N(z),setTimeout(()=>{clearInterval(O[0]),me[0].current?.classList.remove("slots-reel-spinning"),U(L=>{const Q=[...L];return Q[0]=[z[0],z[0],z[0]],Q})},1e3),setTimeout(()=>{clearInterval(O[1]),me[1].current?.classList.remove("slots-reel-spinning"),U(L=>{const Q=[...L];return Q[1]=[z[1],z[1],z[1]],Q})},1500),setTimeout(()=>{clearInterval(O[2]),me[2].current?.classList.remove("slots-reel-spinning"),U(L=>{const Q=[...L];return Q[2]=[z[2],z[2],z[2]],Q}),setTimeout(()=>{if(f.win){C(f.winnings),X(!0);const L=z.every(Q=>Zo[Q]===th);re({isWin:!0,isJackpot:L,winnings:f.winnings,message:L?"JACKPOT!":`You won $${f.winnings}!`}),setTimeout(()=>{K(!0)},800),M()}else re({isWin:!1,isJackpot:!1,winnings:0,message:"Better luck next time!"}),setTimeout(()=>{K(!0)},800);je(),v(!1)},500)},2e3)}catch(W){console.error("Spin error:",W),Ee("Error spinning!"),De(O)}},De=O=>{O.forEach(W=>clearInterval(W)),me.forEach(W=>W.current?.classList.remove("slots-reel-spinning")),v(!1)},Ee=O=>{V(O),setTimeout(()=>V(""),3e3)},M=()=>{const O=Array(20).fill(0).map((W,_)=>({id:Date.now()+_,x:Math.random()*100,y:Math.random()*100,delay:Math.random()*.5}));I(O),setTimeout(()=>I([]),2e3)},Z=()=>{K(!1),re(null),X(!1),ne(!1)};return u?l.jsxs("div",{className:"slots-loading-screen",children:[l.jsx("style",{children:bf}),l.jsxs("div",{className:"slots-loading-content",children:[l.jsxs("div",{className:"slots-loading-reels",children:[l.jsxs("div",{className:"slots-loading-reel",children:[l.jsx("div",{className:"slots-loading-symbol",children:"🍒"}),l.jsx("div",{className:"slots-loading-symbol",children:"🍋"}),l.jsx("div",{className:"slots-loading-symbol",children:"⭐"})]}),l.jsxs("div",{className:"slots-loading-reel",children:[l.jsx("div",{className:"slots-loading-symbol",children:"💎"}),l.jsx("div",{className:"slots-loading-symbol",children:"7️⃣"}),l.jsx("div",{className:"slots-loading-symbol",children:"🔔"})]}),l.jsxs("div",{className:"slots-loading-reel",children:[l.jsx("div",{className:"slots-loading-symbol",children:"🍉"}),l.jsx("div",{className:"slots-loading-symbol",children:"🍊"}),l.jsx("div",{className:"slots-loading-symbol",children:"⭐"})]})]}),l.jsx("div",{className:"slots-loading-title",children:"Spinning Up the Reels..."}),l.jsxs("div",{className:"slots-loading-messages",children:[l.jsx("div",{className:"slots-loading-message",children:"🎰 Warming up the machine"}),l.jsx("div",{className:"slots-loading-message",children:"✨ Polishing the symbols"}),l.jsx("div",{className:"slots-loading-message",children:"💰 Ready to win big!"})]}),l.jsxs("div",{className:"slots-loading-spinner",children:[l.jsx("div",{className:"slots-spinner-dot"}),l.jsx("div",{className:"slots-spinner-dot"}),l.jsx("div",{className:"slots-spinner-dot"})]})]})]}):l.jsxs("div",{className:"slots-screen",children:[l.jsx("style",{children:bf}),l.jsxs("div",{className:"slots-header",children:[l.jsxs("div",{className:"slots-header-brand",onClick:()=>o("/LandingPage"),children:[l.jsx("div",{className:"slots-logo",children:"🎰"}),l.jsxs("div",{className:"slots-brand-text",children:[l.jsx("h1",{children:"GAMBLERS PARADISE"}),l.jsx("p",{children:"SLOTS GAME"})]})]}),l.jsx("div",{className:"slots-header-stats",children:l.jsxs("div",{className:"slots-stat-card",children:[l.jsx("div",{className:"slots-stat-icon",children:"💰"}),l.jsxs("div",{className:"slots-stat-info",children:[l.jsx("div",{className:"slots-stat-label",children:"Balance"}),l.jsxs("div",{className:"slots-stat-value",children:["$",c.toLocaleString()]})]})]})})]}),l.jsx("div",{className:"slots-main-container",children:l.jsx("div",{className:"slots-table-wrapper",children:l.jsxs("div",{className:"slots-table",children:[J&&l.jsxs("div",{className:"slots-jackpot-overlay",children:[l.jsx("div",{className:"slots-jackpot-text",children:"🎰 JACKPOT! 🎰"}),l.jsxs("div",{className:"slots-jackpot-amount",children:["$",G.toLocaleString()]})]}),F.map(O=>l.jsx("div",{className:"slots-coin",style:{left:`${O.x}%`,top:`${O.y}%`,animationDelay:`${O.delay}s`},children:"💰"},O.id)),l.jsxs("div",{className:"slots-game-content",children:[l.jsxs("div",{className:"slots-machine",children:[l.jsxs("div",{className:"slots-machine-top",children:[l.jsx("div",{className:"slots-light"}),l.jsx("div",{className:"slots-light"}),l.jsx("div",{className:"slots-light"})]}),l.jsxs("div",{className:"slots-display-container",children:[l.jsx("div",{className:"slots-display",children:S.map((O,W)=>l.jsx("div",{ref:me[W],className:"slots-reel",children:O.map((_,f)=>l.jsx("div",{className:"slots-symbol",children:Zo[_]},f))},W))}),l.jsx("div",{className:"slots-win-line"})]}),R&&l.jsxs("div",{className:"slots-win-banner",children:[l.jsx("div",{className:"slots-win-text",children:"WIN!"}),l.jsxs("div",{className:"slots-win-value",children:["+$",G.toLocaleString()]})]}),l.jsxs("div",{className:"slots-controls",children:[l.jsxs("div",{className:"slots-bet-section",children:[l.jsx("div",{className:"slots-bet-label",children:"Bet Amount"}),l.jsxs("div",{className:"slots-bet-controls",children:[l.jsx("button",{className:"slots-bet-btn",onClick:()=>y(Math.max(10,g-10)),disabled:k,children:"-"}),l.jsxs("div",{className:"slots-bet-display",children:["$",g]}),l.jsx("button",{className:"slots-bet-btn",onClick:()=>y(Math.min(c,g+10)),disabled:k,children:"+"})]}),l.jsx("div",{className:"slots-quick-bets",children:[10,50,100,500].map(O=>l.jsxs("button",{className:`slots-quick-bet ${g===O?"active":""}`,onClick:()=>y(O),disabled:k,children:["$",O]},O))})]}),l.jsxs("button",{className:`slots-spin-btn ${k?"spinning":""}`,onClick:Oe,disabled:k,children:[l.jsx("div",{className:"slots-spin-icon",children:"🎰"}),l.jsx("div",{className:"slots-spin-text",children:k?"SPINNING...":"SPIN"})]})]}),l.jsx("div",{className:"slots-machine-bottom"})]}),l.jsxs("div",{className:"slots-paytable",children:[l.jsx("h3",{className:"slots-paytable-title",children:"💎 Paytable"}),l.jsxs("div",{className:"slots-paytable-grid",children:[l.jsxs("div",{className:"slots-paytable-row",children:[l.jsx("span",{children:"7️⃣ 7️⃣ 7️⃣"}),l.jsx("span",{className:"slots-payout jackpot",children:"JACKPOT!"})]}),l.jsxs("div",{className:"slots-paytable-row",children:[l.jsx("span",{children:"💎 💎 💎"}),l.jsx("span",{className:"slots-payout",children:"×50"})]}),l.jsxs("div",{className:"slots-paytable-row",children:[l.jsx("span",{children:"⭐ ⭐ ⭐"}),l.jsx("span",{className:"slots-payout",children:"×25"})]}),l.jsxs("div",{className:"slots-paytable-row",children:[l.jsx("span",{children:"🔔 🔔 🔔"}),l.jsx("span",{className:"slots-payout",children:"×15"})]}),l.jsxs("div",{className:"slots-paytable-row",children:[l.jsx("span",{children:"🍉 🍉 🍉"}),l.jsx("span",{className:"slots-payout",children:"×10"})]}),l.jsxs("div",{className:"slots-paytable-row",children:[l.jsx("span",{children:"Any 3 Same"}),l.jsx("span",{className:"slots-payout",children:"×5"})]})]})]})]}),q&&l.jsx("div",{className:"slots-toast",children:q}),l.jsx("button",{className:"slots-back-link",onClick:()=>o("/LandingPage"),children:"← Back to Games"})]})})}),$&&P&&l.jsx("div",{className:"slots-overlay",onClick:Z,children:l.jsx("div",{className:`slots-overlay-content ${P.isWin?"win":"loss"}`,onClick:O=>O.stopPropagation(),children:P.isWin?l.jsxs(l.Fragment,{children:[l.jsx("div",{className:"slots-confetti-overlay",children:[...Array(30)].map((O,W)=>l.jsx("div",{className:"slots-confetti-piece",style:{left:`${Math.random()*100}%`,animationDelay:`${Math.random()*.8}s`,fontSize:`${1.5+Math.random()}rem`},children:["🎉","✨","💎","⭐","🌟","💰","🎊"][W%7]},W))}),l.jsx("div",{className:"slots-win-particles",children:[...Array(20)].map((O,W)=>{const _=W/20*Math.PI*2,f=150+Math.random()*100;return l.jsx("div",{className:"slots-particle",style:{"--tx":`${Math.cos(_)*f}px`,"--ty":`${Math.sin(_)*f}px`,animationDelay:`${W*.05}s`,top:"50%",left:"50%"}},W)})}),l.jsx("div",{className:"slots-overlay-icon",children:P.isJackpot?"🎰":"🏆"}),l.jsx("div",{className:"slots-overlay-title win",children:P.isJackpot?"JACKPOT!":"WINNER!"}),l.jsx("div",{className:"slots-overlay-message",children:P.message}),l.jsxs("div",{className:"slots-overlay-winnings",children:["+$",P.winnings.toLocaleString()]}),l.jsx("button",{className:"slots-overlay-btn",onClick:Z,children:"⚡ Spin Again"})]}):l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"slots-mining",children:[l.jsx("div",{className:"slots-miner",children:"⛏️"}),l.jsx("div",{className:"slots-miner",children:"⛏️"}),l.jsx("div",{className:"slots-miner",children:"⛏️"}),[...Array(15)].map((O,W)=>l.jsx("div",{className:"slots-diamond",style:{top:`${15+Math.random()*70}%`,left:`${5+Math.random()*90}%`,animationDelay:`${Math.random()*2}s`,fontSize:`${1.5+Math.random()*1.5}rem`},children:"💎"},W))]}),l.jsx("div",{className:"slots-overlay-icon",children:"😢"}),l.jsx("div",{className:"slots-overlay-title loss",children:"Better Luck Next Time!"}),l.jsx("div",{className:"slots-overlay-message",children:P.message}),l.jsxs("div",{className:"slots-motivational",children:["Keep spinning for that jackpot! 💰",l.jsx("br",{}),"Your lucky spin is just around the corner!"]}),l.jsx("button",{className:"slots-overlay-btn",onClick:Z,children:"⚡ Try Again"})]})})})]})}const bf=`
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Poppins:wght@400;600;700;900&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Loading Screen */
.slots-loading-screen {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.slots-loading-content {
  text-align: center;
  color: #fff;
  animation: slideUp 0.6s ease;
}

@keyframes slideUp {
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.slots-loading-reels {
  display: flex;
  gap: 24px;
  justify-content: center;
  margin-bottom: 32px;
}

.slots-loading-reel {
  background: rgba(0, 0, 0, 0.4);
  border: 3px solid rgba(139, 92, 246, 0.4);
  border-radius: 16px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  animation: reelGlow 2s ease-in-out infinite;
}

@keyframes reelGlow {
  0%, 100% { box-shadow: 0 0 20px rgba(139, 92, 246, 0.3); }
  50% { box-shadow: 0 0 40px rgba(139, 92, 246, 0.6); }
}

.slots-loading-symbol {
  font-size: 48px;
  animation: symbolSpin 1.5s ease-in-out infinite;
}

.slots-loading-reel:nth-child(1) .slots-loading-symbol { animation-delay: 0s; }
.slots-loading-reel:nth-child(2) .slots-loading-symbol { animation-delay: 0.2s; }
.slots-loading-reel:nth-child(3) .slots-loading-symbol { animation-delay: 0.4s; }

@keyframes symbolSpin {
  0%, 100% { transform: translateY(0) scale(1); opacity: 1; }
  50% { transform: translateY(-10px) scale(1.2); opacity: 0.7; }
}

.slots-loading-title {
  font-size: 36px;
  font-weight: 900;
  letter-spacing: 2px;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 24px;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.slots-loading-messages {
  margin-bottom: 32px;
}

.slots-loading-message {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.8);
  margin: 8px 0;
  animation: messageFade 3s ease-in-out infinite;
}

.slots-loading-message:nth-child(1) { animation-delay: 0s; }
.slots-loading-message:nth-child(2) { animation-delay: 1s; }
.slots-loading-message:nth-child(3) { animation-delay: 2s; }

@keyframes messageFade {
  0%, 33%, 100% { opacity: 0.4; transform: translateX(0); }
  16% { opacity: 1; transform: translateX(5px); }
}

.slots-loading-spinner {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.slots-spinner-dot {
  width: 12px;
  height: 12px;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  border-radius: 50%;
  animation: bounce 1.4s ease-in-out infinite;
  box-shadow: 0 0 20px rgba(139, 92, 246, 0.6);
}

.slots-spinner-dot:nth-child(1) { animation-delay: 0s; }
.slots-spinner-dot:nth-child(2) { animation-delay: 0.2s; }
.slots-spinner-dot:nth-child(3) { animation-delay: 0.4s; }

@keyframes bounce {
  0%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-20px); }
}

/* Main Screen - Poker Style */
.slots-screen {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  animation: screenFadeIn 0.6s ease;
}

@keyframes screenFadeIn {
  from { opacity: 0; transform: scale(0.98); }
  to { opacity: 1; transform: scale(1); }
}

/* Header - Poker Style */
.slots-header {
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(139, 92, 246, 0.3);
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.slots-header-brand {
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: transform 0.3s;
}

.slots-header-brand:hover {
  transform: scale(1.05);
}

.slots-logo {
  font-size: 48px;
  filter: drop-shadow(0 0 20px rgba(139, 92, 246, 0.8));
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.slots-brand-text h1 {
  font-size: 28px;
  font-weight: 900;
  letter-spacing: 2px;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 2px;
}

.slots-brand-text p {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 2px;
}

.slots-header-stats {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.slots-stat-card {
  background: rgba(139, 92, 246, 0.15);
  border: 2px solid rgba(139, 92, 246, 0.3);
  border-radius: 16px;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: all 0.3s;
}

.slots-stat-card:hover {
  background: rgba(139, 92, 246, 0.25);
  border-color: rgba(139, 92, 246, 0.5);
  transform: translateY(-2px);
}

.slots-stat-icon {
  font-size: 32px;
  filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.3));
}

.slots-stat-label {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 4px;
}

.slots-stat-value {
  font-size: 24px;
  font-weight: 900;
  color: #10b981;
  text-shadow: 0 0 20px rgba(16, 185, 129, 0.5);
}

/* Main Container - Poker Style */
.slots-main-container {
  flex: 1;
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
}

.slots-table-wrapper {
  width: 100%;
  max-width: 1400px;
}

.slots-table {
  position: relative;
  background: radial-gradient(ellipse at center, #1a1f3a 0%, #0a0e27 100%);
  border-radius: 24px;
  padding: 40px;
  box-shadow: inset 0 0 60px rgba(0, 0, 0, 0.6), 0 20px 60px rgba(0, 0, 0, 0.5);
  min-height: 500px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
}

.slots-game-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  position: relative;
  z-index: 2;
}

/* Back Link - Poker Style */
.slots-back-link {
  display: block;
  text-align: center;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  font-weight: 700;
  cursor: pointer;
  background: none;
  border: none;
  padding: 12px;
  font-size: 14px;
  transition: color 0.3s;
}

.slots-back-link:hover {
  color: #fff;
}

/* Jackpot Overlay */
.slots-jackpot-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.9);
  z-index: 2000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  animation: jackpotFadeIn 0.5s ease;
}

@keyframes jackpotFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.slots-jackpot-text {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 8rem;
  color: #ffd700;
  text-shadow: 
    0 0 20px #ffd700,
    0 0 40px #ffd700,
    0 0 60px #ff6b00;
  animation: jackpotPulse 1s ease-in-out infinite;
}

.slots-jackpot-amount {
  font-size: 4rem;
  font-weight: 900;
  color: white;
  margin-top: 2rem;
  text-shadow: 0 0 30px rgba(255, 255, 255, 0.8);
}

@keyframes jackpotPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

/* Coin Explosion */
.slots-coin {
  position: fixed;
  font-size: 3rem;
  z-index: 1500;
  animation: coinExplode 2s ease-out forwards;
  pointer-events: none;
}

@keyframes coinExplode {
  0% {
    transform: translate(0, 0) rotate(0deg) scale(0);
    opacity: 1;
  }
  100% {
    transform: translate(
      calc((var(--random-x, 0.5) - 0.5) * 200vw),
      calc((var(--random-y, 0.5) - 0.5) * 200vh)
    ) rotate(720deg) scale(1);
    opacity: 0;
  }
}

/* Slot Machine */
.slots-main {
  position: relative;
  z-index: 1;
  padding: 3rem 2rem;
  display: flex;
  gap: 3rem;
  max-width: 1400px;
  margin: 0 auto;
  align-items: flex-start;
}

/* Slot Machine */
.slots-machine {
  flex: 1;
  background: linear-gradient(180deg, #ff6b00 0%, #d35400 100%);
  border-radius: 2rem;
  padding: 2rem;
  box-shadow: 
    0 20px 60px rgba(0, 0, 0, 0.5),
    inset 0 0 50px rgba(255, 255, 255, 0.1);
  position: relative;
}

.slots-machine-top {
  display: flex;
  justify-content: space-around;
  margin-bottom: 2rem;
}

.slots-light {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: radial-gradient(circle, #fff 0%, #ffd700 100%);
  box-shadow: 0 0 20px #ffd700;
  animation: lightBlink 1s ease-in-out infinite alternate;
}

.slots-light:nth-child(2) {
  animation-delay: 0.33s;
}

.slots-light:nth-child(3) {
  animation-delay: 0.66s;
}

@keyframes lightBlink {
  from { opacity: 0.5; }
  to { opacity: 1; }
}

/* Display */
.slots-display-container {
  position: relative;
  margin-bottom: 2rem;
}

.slots-display {
  background: #000;
  border: 8px solid #2c3e50;
  border-radius: 1.5rem;
  padding: 2rem;
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  align-items: center;
  box-shadow: inset 0 10px 30px rgba(0, 0, 0, 0.8);
  overflow: visible;
  min-height: 300px;
}

.slots-reel {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 1rem;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 120px;
  height: fit-content;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.5);
  transition: transform 0.3s ease;
}

.slots-reel-spinning {
  animation: reelSpin 0.1s linear infinite;
}

@keyframes reelSpin {
  from { transform: translateY(0); }
  to { transform: translateY(-10px); }
}

.slots-symbol {
  font-size: 4rem;
  text-align: center;
  line-height: 1;
  min-height: 4rem;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: symbolAppear 0.5s ease-out;
}

.slots-symbol:nth-child(2) {
  transform: scale(1.1);
  filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.5));
}

@keyframes symbolAppear {
  from {
    transform: scale(0) rotate(180deg);
    opacity: 0;
  }
  to {
    transform: scale(1) rotate(0deg);
    opacity: 1;
  }
}

/* Win Line */
.slots-win-line {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, 
    transparent,
    #ffd700 20%,
    #ffd700 80%,
    transparent
  );
  transform: translateY(-50%);
  box-shadow: 0 0 20px #ffd700;
  pointer-events: none;
}

/* Win Banner */
.slots-win-banner {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.9);
  border: 3px solid #ffd700;
  border-radius: 1rem;
  padding: 2rem 3rem;
  text-align: center;
  z-index: 100;
  animation: winBannerAppear 0.5s ease-out;
  box-shadow: 
    0 0 40px rgba(255, 215, 0, 0.8),
    0 10px 30px rgba(0, 0, 0, 0.5);
}

@keyframes winBannerAppear {
  from {
    transform: translate(-50%, -50%) scale(0) rotate(180deg);
    opacity: 0;
  }
  to {
    transform: translate(-50%, -50%) scale(1) rotate(0deg);
    opacity: 1;
  }
}

.slots-win-text {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 3rem;
  color: #ffd700;
  text-shadow: 0 0 20px #ffd700;
}

.slots-win-value {
  font-size: 2rem;
  font-weight: 900;
  color: white;
  margin-top: 0.5rem;
}

/* Controls */
.slots-controls {
  display: flex;
  gap: 2rem;
  align-items: flex-end;
}

.slots-bet-section {
  flex: 1;
}

.slots-bet-label {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: rgba(255, 255, 255, 0.9);
}

.slots-bet-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.slots-bet-btn {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.3);
  background: rgba(0, 0, 0, 0.3);
  color: white;
  font-size: 1.5rem;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s ease;
}

.slots-bet-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.2);
  border-color: #ffd700;
  transform: scale(1.1);
}

.slots-bet-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.slots-bet-display {
  flex: 1;
  background: rgba(0, 0, 0, 0.5);
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 0.75rem;
  padding: 0.75rem;
  text-align: center;
  font-size: 1.5rem;
  font-weight: 900;
  color: #ffd700;
}

.slots-quick-bets {
  display: flex;
  gap: 0.5rem;
}

.slots-quick-bet {
  flex: 1;
  background: rgba(0, 0, 0, 0.3);
  border: 2px solid rgba(255, 255, 255, 0.2);
  color: white;
  padding: 0.5rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
}

.slots-quick-bet:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.1);
  border-color: #ffd700;
}

.slots-quick-bet.active {
  background: #ffd700;
  color: #000;
  border-color: #ffd700;
}

.slots-quick-bet:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

/* Spin Button */
.slots-spin-btn {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-radius: 1.5rem;
  padding: 1.5rem 3rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  min-width: 200px;
  box-shadow: 0 10px 30px rgba(16, 185, 129, 0.4);
}

.slots-spin-btn:hover:not(:disabled) {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(16, 185, 129, 0.6);
  border-color: #ffd700;
}

.slots-spin-btn:active:not(:disabled) {
  transform: translateY(-2px);
}

.slots-spin-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.slots-spin-btn.spinning {
  animation: spinBtnPulse 0.5s ease-in-out infinite alternate;
}

@keyframes spinBtnPulse {
  from { transform: scale(1); }
  to { transform: scale(1.05); }
}

.slots-spin-icon {
  font-size: 2.5rem;
  animation: spinIconRotate 2s linear infinite;
}

.slots-spin-btn.spinning .slots-spin-icon {
  animation: spinIconRotate 0.5s linear infinite;
}

@keyframes spinIconRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.slots-spin-text {
  font-size: 1.25rem;
  font-weight: 900;
  color: white;
}

.slots-machine-bottom {
  height: 30px;
  background: linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.3));
  border-radius: 0 0 1rem 1rem;
  margin: -1rem -2rem 0;
}

/* Paytable */
.slots-paytable {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 1.5rem;
  padding: 2rem;
  min-width: 300px;
}

.slots-paytable-title {
  font-size: 1.5rem;
  font-weight: 900;
  margin-bottom: 1.5rem;
  text-align: center;
  color: #ffd700;
}

.slots-paytable-grid {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.slots-paytable-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.75rem;
  font-size: 1.125rem;
}

.slots-payout {
  font-weight: 900;
  color: #10b981;
}

.slots-payout.jackpot {
  color: #ffd700;
  font-size: 1.25rem;
  animation: jackpotGlow 1s ease-in-out infinite alternate;
}

@keyframes jackpotGlow {
  from { text-shadow: 0 0 10px #ffd700; }
  to { text-shadow: 0 0 20px #ffd700; }
}

/* Toast */
.slots-toast {
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.9);
  color: white;
  padding: 1rem 2rem;
  border-radius: 0.75rem;
  font-weight: 700;
  z-index: 2000;
  animation: toastSlideUp 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

@keyframes toastSlideUp {
  from {
    transform: translate(-50%, 20px);
    opacity: 0;
  }
  to {
    transform: translate(-50%, 0);
    opacity: 1;
  }
}

/* Overlay Styles */
.slots-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3000;
  animation: fadeIn 0.3s ease;
}

.slots-overlay-content {
  background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
  border-radius: 2rem;
  padding: 3rem;
  text-align: center;
  position: relative;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  animation: popIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  overflow: hidden;
}

.slots-overlay-content.win {
  border: 3px solid #10b981;
  box-shadow: 0 0 60px rgba(16, 185, 129, 0.4);
}

.slots-overlay-content.loss {
  border: 3px solid #ef4444;
  box-shadow: 0 0 60px rgba(239, 68, 68, 0.4);
}

@keyframes popIn {
  0% {
    transform: scale(0.3);
    opacity: 0;
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.slots-overlay-icon {
  font-size: 6rem;
  margin-bottom: 1rem;
  animation: bounceIn 0.8s ease;
}

@keyframes bounceIn {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-30px);
  }
  60% {
    transform: translateY(-15px);
  }
}

.slots-overlay-title {
  font-size: 3rem;
  font-weight: 900;
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  animation: glow 2s ease-in-out infinite;
}

.slots-overlay-title.win {
  color: #10b981;
  text-shadow: 0 0 20px rgba(16, 185, 129, 0.8);
}

.slots-overlay-title.loss {
  color: #ef4444;
  text-shadow: 0 0 20px rgba(239, 68, 68, 0.8);
}

@keyframes glow {
  0%, 100% { text-shadow: 0 0 20px currentColor; }
  50% { text-shadow: 0 0 40px currentColor, 0 0 60px currentColor; }
}

.slots-overlay-message {
  font-size: 1.5rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 1rem;
}

.slots-overlay-winnings {
  font-size: 2rem;
  font-weight: 900;
  color: #10b981;
  margin-bottom: 2rem;
  text-shadow: 0 0 20px rgba(16, 185, 129, 0.6);
}

.slots-motivational {
  font-size: 1.125rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 2rem;
  line-height: 1.6;
}

.slots-overlay-btn {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  border: none;
  color: white;
  padding: 1rem 3rem;
  font-size: 1.25rem;
  font-weight: 900;
  border-radius: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);
}

.slots-overlay-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(139, 92, 246, 0.6);
}

.slots-confetti-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.slots-confetti-piece {
  position: absolute;
  animation: confettiFall 3s ease-in-out forwards;
  top: -10%;
}

@keyframes confettiFall {
  to {
    transform: translateY(120vh) rotate(720deg);
    opacity: 0;
  }
}

.slots-win-particles {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.slots-particle {
  position: absolute;
  width: 8px;
  height: 8px;
  background: radial-gradient(circle, #10b981, transparent);
  border-radius: 50%;
  animation: particleExplode 1.5s ease-out forwards;
}

@keyframes particleExplode {
  0% {
    transform: translate(0, 0) scale(1);
    opacity: 1;
  }
  100% {
    transform: translate(var(--tx), var(--ty)) scale(0);
    opacity: 0;
  }
}

.slots-mining {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.slots-miner {
  position: absolute;
  font-size: 2.5rem;
  animation: mining 2s ease-in-out infinite;
}

.slots-miner:nth-child(1) {
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.slots-miner:nth-child(2) {
  top: 60%;
  right: 15%;
  animation-delay: 0.5s;
}

.slots-miner:nth-child(3) {
  bottom: 25%;
  left: 20%;
  animation-delay: 1s;
}

@keyframes mining {
  0%, 100% { transform: rotate(-10deg); }
  50% { transform: rotate(10deg); }
}

.slots-diamond {
  position: absolute;
  animation: floatDiamond 3s ease-in-out infinite;
  opacity: 0.6;
}

@keyframes floatDiamond {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

/* Responsive Design */
@media (max-width: 1024px) {
  .slots-header {
    padding: 14px 20px;
  }
  
  .slots-logo {
    font-size: 40px;
  }
  
  .slots-brand-text h1 {
    font-size: 24px;
  }
  
  .slots-main {
    flex-direction: column;
  }
  
  .slots-paytable {
    width: 100%;
  }
}

@media (max-width: 768px) {
  .slots-header {
    padding: 12px 16px;
    flex-direction: column;
    gap: 12px;
  }
  
  .slots-logo {
    font-size: 36px;
  }
  
  .slots-brand-text h1 {
    font-size: 20px;
  }
  
  .slots-brand-text p {
    font-size: 10px;
  }
  
  .slots-stat-card {
    padding: 10px 16px;
  }
  
  .slots-stat-icon {
    font-size: 28px;
  }
  
  .slots-stat-value {
    font-size: 20px;
  }
  
  .slots-main-container {
    padding: 16px;
  }
  
  .slots-table {
    padding: 24px;
    border-radius: 16px;
    min-height: 350px;
    gap: 24px;
  }
  
  .slots-display {
    gap: 0.5rem;
    padding: 1rem;
  }
  
  .slots-reel {
    min-width: 80px;
  }
  
  .slots-symbol {
    font-size: 2.5rem;
  }
  
  .slots-controls {
    flex-direction: column;
  }
  
  .slots-spin-btn {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .slots-header {
    padding: 10px 12px;
  }
  
  .slots-header-brand {
    gap: 10px;
  }
  
  .slots-logo {
    font-size: 32px;
  }
  
  .slots-brand-text h1 {
    font-size: 18px;
  }
  
  .slots-stat-card {
    padding: 8px 12px;
  }
  
  .slots-stat-icon {
    font-size: 24px;
  }
  
  .slots-stat-value {
    font-size: 18px;
  }
  
  .slots-main-container {
    padding: 12px;
  }
  
  .slots-table {
    padding: 20px;
    border-radius: 12px;
    min-height: 300px;
    gap: 20px;
  }
}
`,vf="https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/";function yf({value:o,rolling:u,side:p,settled:c}){const x=y=>{switch(y){case 1:return"rotateX(0deg) rotateY(0deg)";case 2:return"rotateX(0deg) rotateY(180deg)";case 3:return"rotateX(0deg) rotateY(-90deg)";case 4:return"rotateX(0deg) rotateY(90deg)";case 5:return"rotateX(-90deg) rotateY(0deg)";case 6:return"rotateX(90deg) rotateY(0deg)";default:return"rotateX(0deg) rotateY(0deg)"}},g=y=>{const k=[];return({1:[[50,50]],2:[[25,25],[75,75]],3:[[25,25],[50,50],[75,75]],4:[[25,25],[75,25],[25,75],[75,75]],5:[[25,25],[75,25],[50,50],[25,75],[75,75]],6:[[25,25],[75,25],[25,50],[75,50],[25,75],[75,75]]}[y]||[]).forEach(([h,N],S)=>{k.push(l.jsx("div",{className:"pip-3d",style:{left:`${h}%`,top:`${N}%`}},S))}),k};return l.jsx("div",{className:`dice-container-3d dice-${p} ${u?"rolling":""} ${c?"settled":""}`,children:l.jsxs("div",{className:"dice-3d",style:{transform:u?"":x(o)},children:[l.jsx("div",{className:"face front",children:g(1)}),l.jsx("div",{className:"face back",children:g(2)}),l.jsx("div",{className:"face right",children:g(3)}),l.jsx("div",{className:"face left",children:g(4)}),l.jsx("div",{className:"face top",children:g(5)}),l.jsx("div",{className:"face bottom",children:g(6)})]})})}function nh(){const o=We(),[u,p]=m.useState(!0),[c,x]=m.useState("higher"),[g,y]=m.useState(""),[k,v]=m.useState(!1),[h,N]=m.useState(!1),[S,U]=m.useState(!1),[q,V]=m.useState(1),[G,C]=m.useState(6),[R,X]=m.useState(null),[J,ne]=m.useState(null),[F,I]=m.useState(""),[$,K]=m.useState(null),[P,re]=m.useState(!1),[me,je]=m.useState(0),[Oe,De]=m.useState([]);m.useEffect(()=>{Ee(),setTimeout(()=>p(!1),600)},[]);const Ee=async()=>{try{const _=await fetch(`${vf}balance.php`,{method:"POST",credentials:"include"});if(!_.ok){console.error("Balance fetch failed with status:",_.status),I(`Failed to load balance (Status: ${_.status})`);return}const f=await _.text();console.log("Balance response:",f);let z;try{z=JSON.parse(f)}catch{console.error("Failed to parse balance response:",f),I("Invalid response from server");return}z.ok&&typeof z.balance<"u"?(ne(Number(z.balance)),I("")):(console.error("Balance response not ok:",z),I(z.message||"Failed to fetch balance"),(z.message?.includes("auth")||z.message?.includes("login"))&&setTimeout(Ee,2e3))}catch(_){console.error("Balance fetch error:",_),I("Network error - retrying..."),setTimeout(Ee,2e3)}},M=(_,f)=>{K({icon:_,message:f}),setTimeout(()=>K(null),2500)},Z=_=>{if(J===null){M("⏳","Loading balance...");return}y(_==="max"?J.toString():_.toString())},O=async _=>{if(_.preventDefault(),k)return;I(""),X(null),re(!1);const f=parseInt(g,10);if(!f||f<=0){I("Enter a valid wager"),M("⚠️","Enter a valid wager");return}if(J===null){I("Loading balance..."),M("⏳","Loading balance...");return}if(f>J){I("Insufficient balance"),M("❌","Insufficient balance");return}M("🎲",`Bet $${f} on ${{higher:"Higher (8-12)",lower:"Lower (2-6)",seven:"Seven (7)"}[c]}`),v(!0),N(!1),U(!0);const L=setInterval(()=>{V(Math.floor(Math.random()*6)+1),C(Math.floor(Math.random()*6)+1)},100);setTimeout(async()=>{clearInterval(L);const Q=new FormData;Q.append("bet",c),Q.append("wager",f);try{const ae=await(await fetch(`${vf}dice_play.php`,{method:"POST",body:Q,credentials:"include"})).json();ae.ok?(V(ae.d1),C(ae.d2),X(ae),ne(ue=>ue+ae.payout),y(""),ae.payout>0?(je(ue=>ue+1),M("🎉",ae.message)):(je(0),M("💔",ae.message)),De(ue=>[{d1:ae.d1,d2:ae.d2,sum:ae.sum,win:ae.payout>0},...ue.slice(0,4)]),setTimeout(()=>N(!0),1800),setTimeout(()=>re(!0),2800)):(I(ae.message||"Something went wrong"),M("❌",ae.message||"Error"))}catch{I("Network error"),M("⚠️","Network error")}v(!1)},2500)},W=()=>{re(!1),X(null),N(!1),U(!1)};return u?l.jsxs(l.Fragment,{children:[l.jsx("style",{children:`
          .dc-loading-screen {
            min-height: 100vh;
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.5s ease;
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .dc-loading-content {
            text-align: center;
            color: #fff;
            animation: slideUp 0.6s ease;
          }
          @keyframes slideUp {
            from { transform: translateY(30px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .dc-loading-dice {
            display: flex;
            gap: 24px;
            justify-content: center;
            margin-bottom: 32px;
          }
          .dc-loading-die {
            width: 80px;
            height: 80px;
            background: linear-gradient(135deg, #8b5cf6, #6366f1);
            border-radius: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 48px;
            animation: diceRoll 1.5s ease-in-out infinite;
            box-shadow: 0 0 30px rgba(139, 92, 246, 0.6);
          }
          .dc-loading-die:nth-child(1) { animation-delay: 0s; }
          .dc-loading-die:nth-child(2) { animation-delay: 0.3s; }
          @keyframes diceRoll {
            0%, 100% { transform: rotate(0deg) scale(1); }
            25% { transform: rotate(90deg) scale(1.1); }
            50% { transform: rotate(180deg) scale(1); }
            75% { transform: rotate(270deg) scale(1.1); }
          }
          .dc-loading-title {
            font-size: 36px;
            font-weight: 900;
            letter-spacing: 2px;
            background: linear-gradient(135deg, #8b5cf6, #ec4899);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 8px;
            animation: pulse 2s ease-in-out infinite;
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
          }
          .dc-loading-subtitle {
            font-size: 16px;
            color: rgba(255, 255, 255, 0.7);
            margin-bottom: 24px;
          }
          .dc-loading-messages {
            margin-bottom: 32px;
          }
          .dc-loading-message {
            font-size: 16px;
            color: rgba(255, 255, 255, 0.8);
            margin: 8px 0;
            animation: messageFade 3s ease-in-out infinite;
          }
          .dc-loading-message:nth-child(1) { animation-delay: 0s; }
          .dc-loading-message:nth-child(2) { animation-delay: 1s; }
          .dc-loading-message:nth-child(3) { animation-delay: 2s; }
          @keyframes messageFade {
            0%, 33%, 100% { opacity: 0.4; transform: translateX(0); }
            16% { opacity: 1; transform: translateX(5px); }
          }
          .dc-loading-spinner {
            display: flex;
            gap: 12px;
            justify-content: center;
          }
          .dc-spinner-dot {
            width: 12px;
            height: 12px;
            background: linear-gradient(135deg, #8b5cf6, #ec4899);
            border-radius: 50%;
            animation: bounce 1.4s ease-in-out infinite;
            box-shadow: 0 0 20px rgba(139, 92, 246, 0.6);
          }
          .dc-spinner-dot:nth-child(1) { animation-delay: 0s; }
          .dc-spinner-dot:nth-child(2) { animation-delay: 0.2s; }
          .dc-spinner-dot:nth-child(3) { animation-delay: 0.4s; }
          @keyframes bounce {
            0%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-20px); }
          }
        `}),l.jsx("div",{className:"dc-loading-screen",children:l.jsxs("div",{className:"dc-loading-content",children:[l.jsxs("div",{className:"dc-loading-dice",children:[l.jsx("div",{className:"dc-loading-die",children:"🎲"}),l.jsx("div",{className:"dc-loading-die",children:"🎲"})]}),l.jsx("div",{className:"dc-loading-title",children:"Rolling the Dice..."}),l.jsx("div",{className:"dc-loading-subtitle",children:"Get ready to win big!"}),l.jsxs("div",{className:"dc-loading-messages",children:[l.jsx("div",{className:"dc-loading-message",children:"🎲 Shaking the dice"}),l.jsx("div",{className:"dc-loading-message",children:"🎯 Setting the table"}),l.jsx("div",{className:"dc-loading-message",children:"💰 Ready to roll!"})]}),l.jsxs("div",{className:"dc-loading-spinner",children:[l.jsx("div",{className:"dc-spinner-dot"}),l.jsx("div",{className:"dc-spinner-dot"}),l.jsx("div",{className:"dc-spinner-dot"})]})]})})]}):l.jsxs(l.Fragment,{children:[l.jsx("style",{children:`
        .dc-screen {
          min-height: 100vh;
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
          display: flex;
          flex-direction: column;
          color: #fff;
          animation: screenFadeIn 0.6s ease;
        }
        @keyframes screenFadeIn {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        
        /* Header - Poker Style */
        .dc-header {
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(139, 92, 246, 0.3);
          padding: 16px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        }
        .dc-header-brand {
          display: flex;
          align-items: center;
          gap: 16px;
          cursor: pointer;
          transition: transform 0.3s;
        }
        .dc-header-brand:hover {
          transform: scale(1.05);
        }
        .dc-logo {
          font-size: 48px;
          filter: drop-shadow(0 0 20px rgba(139, 92, 246, 0.8));
          animation: dc-float 3s ease-in-out infinite;
        }
        @keyframes dc-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .dc-brand-text h1 {
          font-size: 28px;
          font-weight: 900;
          letter-spacing: 2px;
          background: linear-gradient(135deg, #8b5cf6, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 2px;
        }
        .dc-brand-text p {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.6);
          text-transform: uppercase;
          letter-spacing: 2px;
        }
        .dc-header-stats {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        .dc-stat-card {
          background: rgba(139, 92, 246, 0.15);
          border: 2px solid rgba(139, 92, 246, 0.3);
          border-radius: 16px;
          padding: 12px 20px;
          display: flex;
          align-items: center;
          gap: 12px;
          transition: all 0.3s;
          backdrop-filter: blur(10px);
        }
        .dc-stat-card:hover {
          background: rgba(139, 92, 246, 0.25);
          border-color: rgba(139, 92, 246, 0.5);
          transform: translateY(-2px);
        }
        .dc-stat-icon {
          font-size: 32px;
          filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.3));
        }
        .dc-stat-label {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.6);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 4px;
        }
        .dc-stat-value {
          font-size: 24px;
          font-weight: 900;
          color: #ffd700;
          text-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
          transition: all 0.3s;
        }
        .dc-pulse {
          animation: dc-pulse 0.5s ease;
        }
        @keyframes dc-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); color: #ffed4e; }
        }
        
        /* Main Content */
        .dc-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem 1rem;
          gap: 2rem;
        }
        
        /* Game Table */
        .dc-table {
          position: relative;
          background: radial-gradient(circle at center, #1a5f3a 0%, #0d3d24 100%);
          border: 12px solid #8b4513;
          border-radius: 24px;
          padding: 2rem;
          box-shadow: 
            0 0 0 4px #654321,
            0 20px 60px rgba(0, 0, 0, 0.5),
            inset 0 2px 20px rgba(0, 0, 0, 0.3);
          max-width: 800px;
          width: 90%;
        }
        .dc-table-inner {
          background: radial-gradient(circle at 30% 40%, rgba(26, 95, 58, 0.8), rgba(13, 61, 36, 0.95));
          border-radius: 16px;
          padding: 2rem;
          border: 2px dashed rgba(255, 215, 0, 0.2);
        }
        
        /* Title */
        .dc-title {
          text-align: center;
          font-size: 2.5rem;
          font-weight: 900;
          margin-bottom: 1.5rem;
          background: linear-gradient(45deg, #ffd700, #ffed4e, #ffe55c, #ffd700);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: dc-glow 2s ease-in-out infinite, dc-gradient-shift 3s ease infinite;
          filter: drop-shadow(0 0 20px rgba(255, 215, 0, 0.4));
        }
        @keyframes dc-glow {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.4)); }
          50% { filter: drop-shadow(0 0 25px rgba(255, 215, 0, 0.8)); }
        }
        @keyframes dc-gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        /* Bet Selection */
        .dc-bet-section {
          margin-bottom: 2rem;
        }
        .dc-bet-label {
          text-align: center;
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: #ffd700;
        }
        .dc-bet-options {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .dc-bet-chip {
          position: relative;
          background: linear-gradient(135deg, #4a5568 0%, #3a4556 50%, #2d3748 100%);
          border: 3px solid #718096;
          padding: 1rem 1.5rem;
          border-radius: 16px;
          cursor: pointer;
          font-weight: 700;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          min-width: 140px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2), inset 0 1px 3px rgba(255, 255, 255, 0.1);
        }
        .dc-bet-chip input { display: none; }
        .dc-bet-chip:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 8px 20px rgba(255, 215, 0, 0.3), 0 4px 10px rgba(0, 0, 0, 0.2);
          border-color: #9ca3af;
        }
        .dc-bet-chip.active {
          background: linear-gradient(135deg, #ffd700 0%, #ffed4e 50%, #ffd700 100%);
          border-color: #ff8c00;
          color: #000;
          box-shadow: 
            0 0 30px rgba(255, 215, 0, 0.7), 
            0 0 50px rgba(255, 215, 0, 0.4),
            0 8px 25px rgba(255, 165, 0, 0.5),
            inset 0 0 20px rgba(255, 255, 255, 0.4),
            inset 0 2px 4px rgba(255, 255, 255, 0.6);
          animation: dc-pulse 1.5s ease-in-out infinite;
          transform: scale(1.05);
        }
        @keyframes dc-pulse {
          0%, 100% { transform: scale(1.05); box-shadow: 0 0 30px rgba(255, 215, 0, 0.7), 0 8px 25px rgba(255, 165, 0, 0.5); }
          50% { transform: scale(1.08); box-shadow: 0 0 50px rgba(255, 215, 0, 1), 0 10px 30px rgba(255, 165, 0, 0.7); }
        }
        .dc-bet-emoji {
          font-size: 1.5rem;
        }
        .dc-bet-name {
          font-size: 0.95rem;
          font-weight: 800;
        }
        .dc-bet-range {
          font-size: 0.75rem;
          opacity: 0.8;
        }
        
        /* Wager Input */
        .dc-wager-section {
          margin-bottom: 2rem;
        }
        .dc-wager-label {
          text-align: center;
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: #ffd700;
        }
        .dc-quick-bets {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          margin-bottom: 1rem;
          flex-wrap: wrap;
        }
        .dc-quick-btn {
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(255, 215, 0, 0.3);
          color: #fff;
          padding: 0.5rem 1rem;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 700;
          transition: all 0.2s ease;
        }
        .dc-quick-btn:hover {
          background: rgba(255, 215, 0, 0.2);
          border-color: #ffd700;
          transform: scale(1.05);
        }
        .dc-wager-input-group {
          display: flex;
          gap: 1rem;
          max-width: 500px;
          margin: 0 auto;
        }
        .dc-input {
          flex: 1;
          background: rgba(0, 0, 0, 0.3);
          border: 2px solid rgba(255, 215, 0, 0.3);
          color: #fff;
          padding: 1rem;
          border-radius: 12px;
          font-size: 1.2rem;
          font-weight: 700;
          text-align: center;
        }
        .dc-input:focus {
          outline: none;
          border-color: #ffd700;
          box-shadow: 0 0 20px rgba(255, 215, 0, 0.3);
        }
        .dc-roll-btn {
          background: linear-gradient(135deg, #ff6b6b 0%, #ff5252 50%, #ee5a6f 100%);
          border: none;
          color: #fff;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-size: 1.2rem;
          font-weight: 900;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 
            0 4px 15px rgba(255, 107, 107, 0.5),
            0 2px 8px rgba(255, 82, 82, 0.3),
            inset 0 1px 3px rgba(255, 255, 255, 0.3);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .dc-roll-btn:hover:not(:disabled) {
          transform: scale(1.08) translateY(-2px);
          box-shadow: 
            0 8px 30px rgba(255, 107, 107, 0.7),
            0 4px 15px rgba(255, 82, 82, 0.5),
            inset 0 1px 3px rgba(255, 255, 255, 0.4);
          background: linear-gradient(135deg, #ff5252 0%, #ff4040 50%, #ee4a5f 100%);
        }
        .dc-roll-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        /* Dice Area */
        .dc-dice-area {
          display: flex;
          gap: 2rem;
          justify-content: center;
          align-items: center;
          margin: 2rem 0;
          min-height: 140px;
          position: relative;
          overflow: visible;
        }
        .dc-die {
          width: 120px;
          height: 120px;
          background: linear-gradient(145deg, #ffffff, #f5f5f5, #e8e8e8);
          border-radius: 20px;
          position: relative;
          box-shadow: 
            0 10px 30px rgba(0, 0, 0, 0.3),
            0 5px 15px rgba(0, 0, 0, 0.2),
            inset 0 -2px 8px rgba(0, 0, 0, 0.1),
            inset 0 2px 8px rgba(255, 255, 255, 0.9),
            inset -2px 0 8px rgba(0, 0, 0, 0.05),
            inset 2px 0 8px rgba(255, 255, 255, 0.5);
          transform-style: preserve-3d;
          transition: all 0.3s ease;
          opacity: 0;
          pointer-events: none;
        }
        .dc-die.dc-visible {
          opacity: 1;
          pointer-events: auto;
        }
        .dc-die:nth-child(1) {
          z-index: 1;
        }
        .dc-die:nth-child(3) {
          z-index: 1;
        }
        .dc-die:hover {
          transform: scale(1.05) rotateX(5deg) rotateY(5deg);
          box-shadow: 
            0 15px 40px rgba(0, 0, 0, 0.4),
            0 8px 20px rgba(0, 0, 0, 0.25),
            inset 0 -2px 8px rgba(0, 0, 0, 0.1),
            inset 0 2px 8px rgba(255, 255, 255, 0.9);
        }
        .dc-die.dc-rolling {
          position: fixed;
          z-index: 1000;
          animation-delay: 0s;
        }
        .dc-die.dc-rolling:nth-child(1) {
          animation: dc-dice-materialize-left 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0s, 
                     dc-dance-left 3s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.6s;
        }
        .dc-die.dc-rolling:nth-child(3) {
          animation: dc-dice-materialize-right 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0s,
                     dc-dance-right 3s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.6s;
        }
        @keyframes dc-dice-materialize-left {
          0% {
            left: calc(50% - 80px);
            top: 50%;
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
            opacity: 0;
            filter: brightness(5) blur(10px);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.3) rotate(180deg);
            filter: brightness(2) blur(3px);
            opacity: 0.8;
          }
          100% {
            left: calc(50% - 80px);
            top: 50%;
            transform: translate(-50%, -50%) scale(1) rotate(360deg);
            opacity: 1;
            filter: brightness(1) blur(0px);
          }
        }
        @keyframes dc-dice-materialize-right {
          0% {
            left: calc(50% + 80px);
            top: 50%;
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
            opacity: 0;
            filter: brightness(5) blur(10px);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.3) rotate(-180deg);
            filter: brightness(2) blur(3px);
            opacity: 0.8;
          }
          100% {
            left: calc(50% + 80px);
            top: 50%;
            transform: translate(-50%, -50%) scale(1) rotate(-360deg);
            opacity: 1;
            filter: brightness(1) blur(0px);
          }
        }
        @keyframes dc-dance-left {
          0% {
            left: calc(50% - 80px);
            top: 50%;
            transform: translate(-50%, -50%) rotate(360deg) scale(1);
          }
          10% {
            left: 20%;
            top: 20%;
            transform: translate(-50%, -50%) rotate(540deg) scale(1.7);
          }
          20% {
            left: 60%;
            top: 30%;
            transform: translate(-50%, -50%) rotate(720deg) scale(1.5);
          }
          30% {
            left: 30%;
            top: 60%;
            transform: translate(-50%, -50%) rotate(900deg) scale(1.8);
          }
          40% {
            left: 70%;
            top: 50%;
            transform: translate(-50%, -50%) rotate(1080deg) scale(1.6);
          }
          50% {
            left: 40%;
            top: 25%;
            transform: translate(-50%, -50%) rotate(1260deg) scale(1.9);
          }
          60% {
            left: 65%;
            top: 65%;
            transform: translate(-50%, -50%) rotate(1440deg) scale(1.5);
          }
          70% {
            left: 35%;
            top: 40%;
            transform: translate(-50%, -50%) rotate(1620deg) scale(1.7);
          }
          80% {
            left: 55%;
            top: 55%;
            transform: translate(-50%, -50%) rotate(1800deg) scale(1.4);
          }
          90% {
            left: 45%;
            top: 45%;
            transform: translate(-50%, -50%) rotate(1980deg) scale(1.2);
          }
          100% {
            left: 50%;
            top: 50%;
            transform: translate(calc(-50% - 80px), -50%) rotate(2160deg) scale(1.0);
          }
        }
        @keyframes dc-dance-right {
          0% {
            left: calc(50% + 80px);
            top: 50%;
            transform: translate(-50%, -50%) rotate(-360deg) scale(1);
          }
          10% {
            left: 70%;
            top: 25%;
            transform: translate(-50%, -50%) rotate(-540deg) scale(1.6);
          }
          20% {
            left: 35%;
            top: 35%;
            transform: translate(-50%, -50%) rotate(-720deg) scale(1.8);
          }
          30% {
            left: 65%;
            top: 55%;
            transform: translate(-50%, -50%) rotate(-900deg) scale(1.5);
          }
          40% {
            left: 25%;
            top: 45%;
            transform: translate(-50%, -50%) rotate(-1080deg) scale(1.7);
          }
          50% {
            left: 55%;
            top: 30%;
            transform: translate(-50%, -50%) rotate(-1260deg) scale(1.9);
          }
          60% {
            left: 30%;
            top: 70%;
            transform: translate(-50%, -50%) rotate(-1440deg) scale(1.6);
          }
          70% {
            left: 60%;
            top: 40%;
            transform: translate(-50%, -50%) rotate(-1620deg) scale(1.5);
          }
          80% {
            left: 40%;
            top: 60%;
            transform: translate(-50%, -50%) rotate(-1800deg) scale(1.3);
          }
          90% {
            left: 52%;
            top: 48%;
            transform: translate(-50%, -50%) rotate(-1980deg) scale(1.1);
          }
          100% {
            left: 50%;
            top: 50%;
            transform: translate(calc(-50% + 80px), -50%) rotate(-2160deg) scale(1.0);
          }
        }
        .dc-die.dc-winner {
          animation: dc-winner-glow 1s ease-in-out infinite;
        }
        @keyframes dc-winner-glow {
          0%, 100% { 
            box-shadow: 
              0 10px 30px rgba(0, 0, 0, 0.3),
              0 0 20px rgba(255, 215, 0, 0.4),
              0 0 40px rgba(255, 215, 0, 0.2),
              inset 0 -2px 8px rgba(0, 0, 0, 0.1),
              inset 0 2px 8px rgba(255, 255, 255, 0.8);
            transform: scale(1.05);
          }
          50% { 
            box-shadow: 
              0 10px 30px rgba(0, 0, 0, 0.3),
              0 0 40px rgba(255, 215, 0, 0.8),
              0 0 60px rgba(255, 215, 0, 0.4),
              inset 0 -2px 8px rgba(0, 0, 0, 0.1),
              inset 0 2px 8px rgba(255, 255, 255, 0.8);
            transform: scale(1.08);
          }
        }
        
        /* 3D Dice Container */
        .dice-container-3d {
          position: fixed;
          width: 200px;
          height: 200px;
          perspective: 1200px;
          z-index: 1000;
          transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .dice-left {
          left: 20%;
          top: 50%;
        }
        .dice-right {
          right: 20%;
          top: 50%;
        }
        
        /* Settled position - on sides of the table */
        .dice-left.settled {
          left: calc(50% - 450px);
          top: 50%;
        }
        .dice-right.settled {
          right: calc(50% - 450px);
          top: 50%;
        }
        
        /* 3D Dice Cube */
        .dice-3d {
          width: 100%;
          height: 100%;
          position: relative;
          transform-style: preserve-3d;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .dice-container-3d.rolling .dice-3d {
          animation: dice-roll-3d 0.3s linear infinite;
        }
        
        @keyframes dice-roll-3d {
          0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          100% { transform: rotateX(720deg) rotateY(720deg) rotateZ(360deg); }
        }
        
        /* Dice Faces */
        .face {
          position: absolute;
          width: 200px;
          height: 200px;
          background: linear-gradient(145deg, #ffffff 0%, #f5f5f5 100%);
          border: 2px solid #ddd;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          backface-visibility: visible;
          box-shadow: 
            inset 0 5px 15px rgba(255, 255, 255, 0.9),
            inset 0 -5px 15px rgba(0, 0, 0, 0.1),
            0 10px 30px rgba(0, 0, 0, 0.3);
        }
        
        .face.front  { transform: translateZ(100px); }
        .face.back   { transform: rotateY(180deg) translateZ(100px); }
        .face.right  { transform: rotateY(90deg) translateZ(100px); }
        .face.left   { transform: rotateY(-90deg) translateZ(100px); }
        .face.top    { transform: rotateX(90deg) translateZ(100px); }
        .face.bottom { transform: rotateX(-90deg) translateZ(100px); }
        
        /* Dice Pips */
        .pip-3d {
          position: absolute;
          width: 32px;
          height: 32px;
          background: radial-gradient(circle, #1a1a1a 0%, #000 100%);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          box-shadow: 
            inset 0 2px 6px rgba(0, 0, 0, 0.5),
            0 2px 4px rgba(0, 0, 0, 0.3);
        }
        
        /* Dice bounce animation - throw from top, bounce on horizontal surface */
        @keyframes dice-bounce-left {
          0% {
            top: -250px;
            left: calc(50% - 450px);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          /* First bounce */
          25% {
            top: calc(50% + 80px);
          }
          35% {
            top: calc(50% - 40px);
          }
          /* Second bounce */
          45% {
            top: calc(50% + 40px);
          }
          55% {
            top: calc(50% - 20px);
          }
          /* Third bounce */
          65% {
            top: calc(50% + 20px);
          }
          75% {
            top: calc(50% - 8px);
          }
          /* Fourth bounce */
          82% {
            top: calc(50% + 8px);
          }
          88% {
            top: calc(50% - 3px);
          }
          /* Settle to left side of table */
          100% {
            top: 50%;
            left: 20%;
            opacity: 1;
          }
        }
        
        @keyframes dice-bounce-right {
          0% {
            top: -250px;
            right: calc(50% - 450px);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          /* First bounce */
          25% {
            top: calc(50% + 80px);
          }
          35% {
            top: calc(50% - 40px);
          }
          /* Second bounce */
          45% {
            top: calc(50% + 40px);
          }
          55% {
            top: calc(50% - 20px);
          }
          /* Third bounce */
          65% {
            top: calc(50% + 20px);
          }
          75% {
            top: calc(50% - 8px);
          }
          /* Fourth bounce */
          82% {
            top: calc(50% + 8px);
          }
          88% {
            top: calc(50% - 3px);
          }
          /* Settle to right side of table */
          100% {
            top: 50%;
            right: 20%;
            opacity: 1;
          }
        }
        
        .dice-left {
          animation: dice-bounce-left 1.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        
        .dice-right {
          animation: dice-bounce-right 1.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        
        /* After settling, slide to sides of table */
        @keyframes settle-left {
          from {
            left: 20%;
          }
          to {
            left: calc(50% - 450px);
          }
        }
        
        @keyframes settle-right {
          from {
            right: 20%;
          }
          to {
            right: calc(50% - 450px);
          }
        }
        
        .dice-left.settled {
          animation: settle-left 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 1.8s forwards;
        }
        
        .dice-right.settled {
          animation: settle-right 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 1.8s forwards;
        }
        
        /* Horizontal ground line indicator */
        .dc-ground-line {
          position: fixed;
          top: 50%;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, 
            transparent 0%, 
            rgba(255, 215, 0, 0.3) 20%, 
            rgba(255, 215, 0, 0.6) 50%, 
            rgba(255, 215, 0, 0.3) 80%, 
            transparent 100%);
          z-index: 999;
          opacity: 0;
          animation: ground-line-pulse 1.8s ease-in-out;
        }
        
        @keyframes ground-line-pulse {
          0%, 100% { opacity: 0; }
          15%, 85% { opacity: 1; }
        }
        
        /* Pips */
        .dc-pip {
          position: fixed;
          width: 140px;
          height: 180px;
          z-index: 1000;
          opacity: 0;
          filter: drop-shadow(0 10px 30px rgba(139, 92, 246, 0.6));
        }
        .dc-robot-left {
          left: -200px;
          top: 50%;
          transform: translateY(-50%);
          animation: dc-robot-walk-jump-left 2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .dc-robot-right {
          right: -200px;
          top: 50%;
          transform: translateY(-50%) scaleX(-1);
          animation: dc-robot-walk-jump-right 2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .dc-robot.dc-transforming {
          animation: dc-robot-transform 1.8s cubic-bezier(0.68, -0.55, 0.27, 1.55) forwards !important;
        }
        .dc-robot.dc-transforming .dc-robot-dice-body {
          animation: dc-dice-body-spin-morph 1.8s cubic-bezier(0.68, -0.55, 0.27, 1.55) forwards;
        }
        .dc-robot.dc-transforming .dc-robot-face,
        .dc-robot.dc-transforming .dc-robot-arm,
        .dc-robot.dc-transforming .dc-robot-leg {
          animation: dc-features-dissolve 1.8s ease-out forwards;
        }
        
        /* Enhanced Dice-shaped body with holographic effect */
        .dc-robot-dice-body {
          width: 100px;
          height: 100px;
          background: linear-gradient(145deg, #ffffff 0%, #e0e7ff 50%, #c7d2fe 100%);
          border-radius: 20px;
          margin: 0 auto 12px;
          position: relative;
          box-shadow: 
            0 10px 30px rgba(0, 0, 0, 0.4),
            0 5px 15px rgba(139, 92, 246, 0.3),
            inset 0 -3px 10px rgba(0, 0, 0, 0.15),
            inset 0 3px 10px rgba(255, 255, 255, 0.9),
            inset 0 0 30px rgba(139, 92, 246, 0.1);
          animation: dc-dice-pulse 2s ease-in-out infinite;
          transform-style: preserve-3d;
        }
        .dc-robot-dice-body::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, transparent 0%, rgba(139, 92, 246, 0.2) 50%, transparent 100%);
          border-radius: 20px;
          animation: dc-hologram-shift 3s linear infinite;
        }
        @keyframes dc-dice-pulse {
          0%, 100% { 
            transform: scale(1);
            box-shadow: 
              0 10px 30px rgba(0, 0, 0, 0.4),
              0 5px 15px rgba(139, 92, 246, 0.3),
              inset 0 0 30px rgba(139, 92, 246, 0.1);
          }
          50% { 
            transform: scale(1.02);
            box-shadow: 
              0 12px 35px rgba(0, 0, 0, 0.5),
              0 6px 20px rgba(139, 92, 246, 0.5),
              inset 0 0 40px rgba(139, 92, 246, 0.2);
          }
        }
        @keyframes dc-hologram-shift {
          0% { transform: translateX(-10%) translateY(-10%); opacity: 0.3; }
          50% { transform: translateX(10%) translateY(10%); opacity: 0.6; }
          100% { transform: translateX(-10%) translateY(-10%); opacity: 0.3; }
        }
        
        /* Top holographic face */
        .dc-robot-top-face {
          position: absolute;
          top: -5px;
          left: 50%;
          transform: translateX(-50%) rotateX(60deg);
          width: 90%;
          height: 20px;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(99, 102, 241, 0.2));
          border-radius: 10px;
          opacity: 0.8;
        }
        
        /* Enhanced dice pips with glow */
        .dc-robot-pip {
          position: absolute;
          width: 10px;
          height: 10px;
          background: radial-gradient(circle, #6366f1, #4f46e5);
          border-radius: 50%;
          box-shadow: 
            inset 0 2px 4px rgba(0, 0, 0, 0.3),
            0 0 10px rgba(99, 102, 241, 0.8);
          opacity: 0.4;
          animation: dc-pip-glow 2s ease-in-out infinite;
        }
        @keyframes dc-pip-glow {
          0%, 100% { opacity: 0.4; box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3), 0 0 10px rgba(99, 102, 241, 0.8); }
          50% { opacity: 0.7; box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3), 0 0 15px rgba(99, 102, 241, 1); }
        }
        .dc-robot-pip-1 { left: 12px; top: 5px; }
        .dc-robot-pip-2 { right: 12px; top: 5px; }
        .dc-robot-pip-3 { left: 12px; top: 15px; }
        
        /* Cool visor face */
        .dc-robot-face {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
        }
        .dc-robot-visor {
          position: absolute;
          width: 75px;
          height: 25px;
          background: linear-gradient(135deg, rgba(0, 255, 136, 0.3), rgba(0, 200, 255, 0.3));
          border: 2px solid rgba(0, 255, 200, 0.6);
          border-radius: 12px;
          top: 32px;
          left: 50%;
          transform: translateX(-50%);
          box-shadow: 
            inset 0 0 15px rgba(0, 255, 200, 0.5),
            0 0 20px rgba(0, 255, 200, 0.3);
          overflow: hidden;
        }
        .dc-robot-scanline {
          position: absolute;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(0, 255, 200, 0.8), transparent);
          top: 0;
          animation: dc-scanline-move 2s linear infinite;
        }
        @keyframes dc-scanline-move {
          0% { top: 0%; }
          100% { top: 100%; }
        }
        
        /* Glowing eyes inside visor */
        .dc-robot-eye {
          position: absolute;
          width: 12px;
          height: 12px;
          background: radial-gradient(circle, #00ffaa, #00cc88);
          border-radius: 50%;
          top: 50%;
          transform: translateY(-50%);
          box-shadow: 0 0 15px rgba(0, 255, 170, 0.9);
          animation: dc-eye-intense-glow 1.5s ease-in-out infinite;
        }
        @keyframes dc-eye-intense-glow {
          0%, 100% { 
            box-shadow: 0 0 15px rgba(0, 255, 170, 0.9);
            transform: translateY(-50%) scale(1);
          }
          50% { 
            box-shadow: 0 0 25px rgba(0, 255, 170, 1), 0 0 35px rgba(0, 255, 170, 0.5);
            transform: translateY(-50%) scale(1.1);
          }
        }
        .dc-robot-eye-left { left: 15px; }
        .dc-robot-eye-right { right: 15px; }
        
        .dc-robot-eye-glow {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.8), transparent);
          animation: dc-eye-shine-pulse 2s ease-in-out infinite;
        }
        @keyframes dc-eye-shine-pulse {
          0%, 100% { opacity: 0.8; transform: scale(0.5); }
          50% { opacity: 1; transform: scale(0.8); }
        }
        
        /* Antenna */
        .dc-robot-antenna {
          position: absolute;
          width: 4px;
          height: 18px;
          background: linear-gradient(180deg, #555, #333);
          top: -18px;
          left: 50%;
          transform: translateX(-50%);
          border-radius: 2px;
        }
        .dc-antenna-tip {
          position: absolute;
          top: -8px;
          left: 50%;
          transform: translateX(-50%);
          width: 10px;
          height: 10px;
          background: radial-gradient(circle, #ff0066, #cc0044);
          border-radius: 50%;
          box-shadow: 0 0 20px #ff0066;
          animation: dc-antenna-pulse 1s ease-in-out infinite;
        }
        @keyframes dc-antenna-pulse {
          0%, 100% { 
            box-shadow: 0 0 20px #ff0066;
            transform: translateX(-50%) scale(1);
          }
          50% { 
            box-shadow: 0 0 30px #ff0066, 0 0 40px #ff0066;
            transform: translateX(-50%) scale(1.2);
          }
        }
        
        /* Mouth with LED light */
        .dc-robot-mouth {
          position: absolute;
          width: 40px;
          height: 8px;
          background: rgba(0, 0, 0, 0.3);
          border: 2px solid rgba(100, 100, 100, 0.5);
          border-radius: 4px;
          bottom: 15px;
          left: 50%;
          transform: translateX(-50%);
          overflow: hidden;
        }
        .dc-mouth-light {
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, 
            transparent 0%, 
            rgba(0, 255, 200, 0.6) 50%, 
            transparent 100%
          );
          animation: dc-mouth-scan 1.5s ease-in-out infinite;
        }
        @keyframes dc-mouth-scan {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        /* Energy core */
        .dc-robot-core {
          position: absolute;
          width: 30px;
          height: 30px;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }
        .dc-core-ring {
          position: absolute;
          inset: 0;
          border: 2px solid rgba(255, 153, 0, 0.6);
          border-radius: 50%;
          animation: dc-core-pulse 1.5s ease-in-out infinite;
        }
        .dc-core-ring:nth-child(2) {
          animation-delay: 0.5s;
        }
        @keyframes dc-core-pulse {
          0% {
            transform: scale(0.8);
            opacity: 1;
          }
          100% {
            transform: scale(1.3);
            opacity: 0;
          }
        }
        .dc-core-center {
          position: absolute;
          width: 12px;
          height: 12px;
          background: radial-gradient(circle, #ffaa00, #ff6600);
          border-radius: 50%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          box-shadow: 
            0 0 20px rgba(255, 153, 0, 0.9),
            inset 0 0 10px rgba(255, 200, 0, 0.8);
          animation: dc-core-spin 2s linear infinite;
        }
        @keyframes dc-core-spin {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
        
        /* Enhanced robotic arms */
        .dc-robot-arm {
          position: absolute;
          top: 35px;
          width: 14px;
          z-index: -1;
        }
        .dc-arm-shoulder {
          width: 18px;
          height: 18px;
          background: radial-gradient(circle, #888, #666);
          border-radius: 50%;
          box-shadow: 
            0 2px 5px rgba(0, 0, 0, 0.4),
            inset 0 1px 3px rgba(255, 255, 255, 0.3);
          position: relative;
        }
        .dc-arm-segment {
          width: 14px;
          height: 40px;
          background: linear-gradient(180deg, #aaa 0%, #888 50%, #666 100%);
          border-radius: 7px;
          margin-top: -5px;
          box-shadow: 
            inset -2px 0 5px rgba(0, 0, 0, 0.3),
            inset 2px 0 5px rgba(255, 255, 255, 0.2);
          position: relative;
        }
        .dc-arm-segment::before {
          content: '';
          position: absolute;
          width: 8px;
          height: 8px;
          background: #ff6600;
          border-radius: 50%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          box-shadow: 0 0 10px rgba(255, 102, 0, 0.8);
        }
        .dc-arm-hand {
          width: 16px;
          height: 16px;
          background: radial-gradient(circle, #999, #777);
          border-radius: 50%;
          margin-top: -3px;
          box-shadow: 0 3px 6px rgba(0, 0, 0, 0.4);
        }
        .dc-robot-arm-left {
          left: -16px;
          animation: dc-arm-power-wave-left 1.2s ease-in-out infinite;
        }
        .dc-robot-arm-right {
          right: -16px;
          animation: dc-arm-power-wave-right 1.2s ease-in-out infinite;
        }
        @keyframes dc-arm-power-wave-left {
          0%, 100% { transform: rotate(-20deg); }
          50% { transform: rotate(20deg); }
        }
        @keyframes dc-arm-power-wave-right {
          0%, 100% { transform: rotate(20deg); }
          50% { transform: rotate(-20deg); }
        }
        
        /* Enhanced robotic legs */
        .dc-robot-legs {
          width: 100px;
          height: 45px;
          margin: 0 auto;
          position: relative;
        }
        .dc-robot-leg {
          position: absolute;
          width: 20px;
          bottom: 0;
        }
        .dc-leg-joint {
          width: 20px;
          height: 20px;
          background: radial-gradient(circle, #888, #666);
          border-radius: 50%;
          box-shadow: 
            0 2px 5px rgba(0, 0, 0, 0.4),
            inset 0 1px 3px rgba(255, 255, 255, 0.3);
        }
        .dc-leg-segment {
          width: 18px;
          height: 35px;
          background: linear-gradient(180deg, #aaa 0%, #888 50%, #666 100%);
          border-radius: 9px;
          margin: -3px auto 0;
          box-shadow: 
            inset -2px 0 5px rgba(0, 0, 0, 0.3),
            inset 2px 0 5px rgba(255, 255, 255, 0.2);
          position: relative;
        }
        .dc-leg-segment::after {
          content: '';
          position: absolute;
          width: 6px;
          height: 15px;
          background: linear-gradient(180deg, #666, #444);
          border-radius: 3px;
          left: 50%;
          transform: translateX(-50%);
          top: 10px;
        }
        .dc-leg-foot {
          width: 26px;
          height: 12px;
          background: linear-gradient(135deg, #999, #777);
          border-radius: 6px 6px 3px 3px;
          margin: -2px auto 0;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.5);
          position: relative;
        }
        .dc-leg-foot::before {
          content: '';
          position: absolute;
          width: 100%;
          height: 3px;
          background: rgba(255, 102, 0, 0.6);
          bottom: 0;
          left: 0;
          border-radius: 0 0 3px 3px;
          box-shadow: 0 0 8px rgba(255, 102, 0, 0.8);
        }
        .dc-robot-leg-left {
          left: 20px;
          animation: dc-leg-march-left 1s ease-in-out infinite;
        }
        .dc-robot-leg-right {
          right: 20px;
          animation: dc-leg-march-right 1s ease-in-out infinite;
        }
        @keyframes dc-leg-march-left {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-15deg); }
        }
        @keyframes dc-leg-march-right {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(15deg); }
        }
        
        /* Walk-jump animation with spin */
        @keyframes dc-robot-walk-jump-left {
          0% {
            transform: translateX(-100vw) translateY(0) rotate(0deg) scale(1);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          35% {
            transform: translateX(-15vw) translateY(0) rotate(0deg) scale(1);
            opacity: 1;
          }
          50% {
            transform: translateX(0vw) translateY(-80px) rotate(360deg) scale(1.15);
            opacity: 1;
          }
          65% {
            transform: translateX(15vw) translateY(0) rotate(720deg) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateX(25vw) translateY(0) rotate(720deg) scale(1);
            opacity: 1;
          }
        }
        @keyframes dc-robot-walk-jump-right {
          0% {
            transform: translateX(100vw) translateY(0) rotate(0deg) scale(1) scaleX(-1);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          35% {
            transform: translateX(15vw) translateY(0) rotate(0deg) scale(1) scaleX(-1);
            opacity: 1;
          }
          50% {
            transform: translateX(0vw) translateY(-80px) rotate(-360deg) scale(1.15) scaleX(-1);
            opacity: 1;
          }
          65% {
            transform: translateX(-15vw) translateY(0) rotate(-720deg) scale(1) scaleX(-1);
            opacity: 1;
          }
          100% {
            transform: translateX(-25vw) translateY(0) rotate(-720deg) scale(1) scaleX(-1);
            opacity: 1;
          }
        }
        
        .dc-transform-particles {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          pointer-events: none;
        }
        .dc-particle {
          position: absolute;
          width: 8px;
          height: 8px;
          background: radial-gradient(circle, #00d4ff, #ff0066);
          border-radius: 50%;
          top: 50%;
          left: 50%;
          opacity: 0;
          animation: dc-particle-burst 1.5s ease-out forwards;
          animation-delay: var(--delay);
          box-shadow: 0 0 10px currentColor;
        }
        @keyframes dc-particle-burst {
          0% {
            transform: translate(-50%, -50%) rotate(var(--angle)) translateX(0) scale(1);
            opacity: 1;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) rotate(var(--angle)) translateX(100px) scale(0);
            opacity: 0;
          }
        }
        .dc-transform-glow {
          position: absolute;
          width: 150%;
          height: 150%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: radial-gradient(circle, rgba(0, 212, 255, 0.4), rgba(255, 0, 102, 0.4), transparent);
          border-radius: 50%;
          opacity: 0;
          animation: dc-glow-pulse 1.5s ease-out forwards;
          pointer-events: none;
        }
        @keyframes dc-glow-pulse {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
          }
          30% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.5);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(2.5);
          }
        }
        
        /* Transformation effects */
        .dc-energy-spiral {
          position: absolute;
          width: 120%;
          height: 120%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border: 2px solid transparent;
          border-top-color: rgba(0, 212, 255, 0.8);
          border-right-color: rgba(255, 0, 102, 0.6);
          border-radius: 50%;
          opacity: 0;
          animation: dc-spiral-spin 1.5s ease-out forwards;
          pointer-events: none;
        }
        @keyframes dc-spiral-spin {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(0.5) rotate(0deg);
          }
          50% {
            opacity: 0.8;
            transform: translate(-50%, -50%) scale(1.2) rotate(720deg);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(2) rotate(1440deg);
          }
        }
        
        .dc-transform-ring {
          position: absolute;
          width: 200%;
          height: 200%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border: 3px solid rgba(0, 255, 136, 0.6);
          border-radius: 50%;
          opacity: 0;
          animation: dc-ring-expand 1.5s ease-out forwards;
          pointer-events: none;
        }
        @keyframes dc-ring-expand {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(0.3) rotate(0deg);
            border-width: 4px;
          }
          50% {
            opacity: 0.8;
            border-width: 2px;
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(2) rotate(720deg);
            border-width: 1px;
          }
        }
        
        /* Robot walk and transform animations */
        @keyframes dc-robot-walk-left {
          0% {
            left: -180px;
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          100% {
            left: calc(50% - 90px);
            opacity: 1;
          }
        }
        @keyframes dc-robot-walk-right {
          0% {
            right: -180px;
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          100% {
            right: calc(50% - 90px);
            opacity: 1;
          }
        }
        @keyframes dc-robot-transform {
          0% {
            transform: translateY(-50%) scale(1) rotate(0deg);
            opacity: 1;
            filter: brightness(1) blur(0px);
          }
          20% {
            transform: translateY(-50%) scale(1.2) rotate(180deg);
            filter: brightness(1.5) blur(1px);
          }
          40% {
            transform: translateY(-50%) scale(1.05) rotate(360deg);
            opacity: 1;
            filter: brightness(2) blur(2px);
          }
          60% {
            transform: translateY(-50%) scale(0.85) rotate(540deg);
            filter: brightness(2.5) blur(3px);
          }
          80% {
            transform: translateY(-50%) scale(0.5) rotate(720deg);
            opacity: 0.6;
            filter: brightness(3) blur(5px);
          }
          100% {
            transform: translateY(-50%) scale(0) rotate(900deg);
            opacity: 0;
            filter: brightness(5) blur(10px);
          }
        }
        @keyframes dc-dice-body-morph {
          0% {
            border-radius: 18px;
            transform: scale(1);
          }
          50% {
            border-radius: 20px;
            transform: scale(1.15) rotate(180deg);
          }
          100% {
            border-radius: 20px;
            transform: scale(0.7) rotate(360deg);
            opacity: 0;
          }
        }
        @keyframes dc-features-fade {
          0% {
            opacity: 1;
            transform: scale(1);
          }
          60% {
            transform: scale(0.8);
          }
          100% {
            opacity: 0;
            transform: scale(0);
          }
        }
        
        /* Pips */
        .dc-pip {
          width: 16px;
          height: 16px;
          background: #1a1a1a;
          border-radius: 50%;
          position: absolute;
          opacity: 0;
          box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3);
        }
        .dc-die[data-value="1"] .dc-pip-3 { opacity: 1; }
        .dc-die[data-value="2"] .dc-pip-1,
        .dc-die[data-value="2"] .dc-pip-6 { opacity: 1; }
        .dc-die[data-value="3"] .dc-pip-1,
        .dc-die[data-value="3"] .dc-pip-3,
        .dc-die[data-value="3"] .dc-pip-6 { opacity: 1; }
        .dc-die[data-value="4"] .dc-pip-1,
        .dc-die[data-value="4"] .dc-pip-2,
        .dc-die[data-value="4"] .dc-pip-5,
        .dc-die[data-value="4"] .dc-pip-6 { opacity: 1; }
        .dc-die[data-value="5"] .dc-pip-1,
        .dc-die[data-value="5"] .dc-pip-2,
        .dc-die[data-value="5"] .dc-pip-3,
        .dc-die[data-value="5"] .dc-pip-5,
        .dc-die[data-value="5"] .dc-pip-6 { opacity: 1; }
        .dc-die[data-value="6"] .dc-pip-1,
        .dc-die[data-value="6"] .dc-pip-2,
        .dc-die[data-value="6"] .dc-pip-4,
        .dc-die[data-value="6"] .dc-pip-5,
        .dc-die[data-value="6"] .dc-pip-6,
        .dc-die[data-value="6"] .dc-pip-0 { opacity: 1; }
        
        .dc-pip-1 { left: 18px; top: 18px; }
        .dc-pip-2 { right: 18px; top: 18px; }
        .dc-pip-3 { left: calc(50% - 8px); top: calc(50% - 8px); }
        .dc-pip-4 { left: 18px; top: calc(50% - 8px); }
        .dc-pip-5 { right: 18px; bottom: 18px; }
        .dc-pip-6 { left: 18px; bottom: 18px; }
        .dc-pip-0 { right: 18px; top: calc(50% - 8px); }
        
        .dc-plus {
          font-size: 3rem;
          font-weight: 900;
          color: rgba(255, 215, 0, 0.5);
        }
        
        /* Sum Display */
        .dc-sum-display {
          text-align: center;
          font-size: 1.5rem;
          font-weight: 900;
          color: #ffd700;
          margin-top: 1rem;
        }
        
        /* Last Rolls */
        .dc-history {
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 2px dashed rgba(255, 215, 0, 0.2);
        }
        .dc-history-title {
          text-align: center;
          font-size: 0.9rem;
          font-weight: 700;
          color: #ffd700;
          margin-bottom: 0.75rem;
          opacity: 0.8;
        }
        .dc-history-list {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .dc-history-item {
          background: rgba(0, 0, 0, 0.3);
          padding: 0.4rem 0.8rem;
          border-radius: 8px;
          font-size: 0.85rem;
          font-weight: 700;
          border: 2px solid rgba(255, 215, 0, 0.2);
        }
        .dc-history-item.win {
          background: rgba(46, 213, 115, 0.2);
          border-color: rgba(46, 213, 115, 0.5);
          color: #2ed573;
        }
        .dc-history-item.loss {
          background: rgba(255, 71, 87, 0.2);
          border-color: rgba(255, 71, 87, 0.5);
          color: #ff4757;
        }
        
        /* Toast Notifications */
        .dc-toast {
          position: fixed;
          top: 100px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(0, 0, 0, 0.9);
          color: #fff;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-weight: 700;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          gap: 12px;
          z-index: 1000;
          border: 2px solid rgba(255, 215, 0, 0.5);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
          animation: dc-toast-slide 0.3s ease-out;
        }
        @keyframes dc-toast-slide {
          from { transform: translateX(-50%) translateY(-20px); opacity: 0; }
          to { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
        .dc-toast-icon {
          font-size: 1.5rem;
        }
        
        /* Result Overlay */
        .dc-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 999;
          animation: dc-fade-in 0.3s ease-out;
          cursor: pointer;
        }
        @keyframes dc-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .dc-overlay-content {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          border: 4px solid;
          border-radius: 24px;
          padding: 3rem 2rem;
          text-align: center;
          max-width: 500px;
          width: 90%;
          position: relative;
          cursor: default;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.7);
          animation: dc-content-appear 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes dc-content-appear {
          0% {
            transform: scale(0.3) rotate(-10deg);
            opacity: 0;
          }
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }
        .dc-overlay-content.win {
          border-color: #2ed573;
          animation: dc-content-appear 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), 
                     dc-win-shake 0.5s ease-in-out 0.5s;
        }
        .dc-overlay-content.win::before {
          content: '';
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          background: radial-gradient(circle at 50% 50%, rgba(46, 213, 115, 0.1), transparent 70%);
          animation: dc-win-flash 0.8s ease-out;
          z-index: -1;
        }
        .dc-overlay-content.loss {
          border-color: #ff4757;
          animation: dc-content-appear 0.5s cubic-bezier(0.34, 1.56, 0.64, 1),
                     dc-loss-shake 0.4s ease-in-out 0.5s;
        }
        .dc-overlay-content.loss::before {
          content: '';
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          background: radial-gradient(circle at 50% 50%, rgba(255, 71, 87, 0.15), transparent 70%);
          animation: dc-loss-flash 0.6s ease-out;
          z-index: -1;
        }
        @keyframes dc-win-flash {
          0%, 100% { opacity: 0; }
          10%, 30%, 50% { opacity: 1; }
          20%, 40% { opacity: 0.3; }
        }
        @keyframes dc-loss-flash {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
        @keyframes dc-win-shake {
          0%, 100% { transform: scale(1) rotate(0deg); }
          10% { transform: scale(1.05) rotate(2deg); }
          20% { transform: scale(1.05) rotate(-2deg); }
          30% { transform: scale(1.05) rotate(2deg); }
          40% { transform: scale(1.05) rotate(-2deg); }
          50% { transform: scale(1.05) rotate(0deg); }
        }
        @keyframes dc-loss-shake {
          0%, 100% { transform: scale(1) translateX(0); }
          10%, 30%, 50%, 70% { transform: scale(0.98) translateX(-10px); }
          20%, 40%, 60% { transform: scale(0.98) translateX(10px); }
        }
        
        .dc-overlay-icon {
          font-size: 5rem;
          margin-bottom: 1rem;
          animation: dc-bounce 0.6s ease-out;
        }
        @keyframes dc-bounce {
          0%, 100% { transform: translateY(0); }
          25% { transform: translateY(-20px); }
          50% { transform: translateY(0); }
          75% { transform: translateY(-10px); }
        }
        .dc-overlay-title {
          font-size: 2.5rem;
          font-weight: 900;
          margin-bottom: 1rem;
        }
        .dc-overlay-title.win {
          background: linear-gradient(45deg, #2ed573, #7bed9f);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .dc-overlay-title.loss {
          background: linear-gradient(45deg, #ff4757, #ff6348);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .dc-overlay-message {
          font-size: 1.3rem;
          margin-bottom: 2rem;
          font-weight: 700;
        }
        .dc-overlay-btn {
          background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
          border: none;
          color: #000;
          padding: 1rem 2.5rem;
          border-radius: 12px;
          font-size: 1.2rem;
          font-weight: 900;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(255, 215, 0, 0.4);
          animation: dc-btn-pulse 2s ease-in-out infinite;
        }
        @keyframes dc-btn-pulse {
          0%, 100% { box-shadow: 0 4px 15px rgba(255, 215, 0, 0.4); }
          50% { box-shadow: 0 6px 25px rgba(255, 215, 0, 0.8); }
        }
        .dc-overlay-btn:hover {
          transform: scale(1.05);
        }
        
        /* Confetti */
        .dc-confetti {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          overflow: hidden;
          z-index: 9999;
        }
        .dc-confetti-piece {
          position: absolute;
          font-size: 2rem;
          animation: dc-confetti-fall 4s ease-out forwards;
          filter: drop-shadow(0 0 8px currentColor);
        }
        @keyframes dc-confetti-fall {
          0% { 
            transform: translateY(-100%) rotate(0deg) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translateY(-50%) rotate(90deg) scale(1.2);
          }
          25% {
            transform: translateY(0%) rotate(180deg) scale(1);
          }
          50% {
            transform: translateY(250px) rotate(360deg) scale(0.9);
          }
          75% {
            transform: translateY(500px) rotate(540deg) scale(0.8);
          }
          100% { 
            transform: translateY(100vh) rotate(720deg) scale(0.5);
            opacity: 0;
          }
        }
        
        /* Win Particles */
        .dc-win-particles {
          position: fixed;
          top: 50%;
          left: 50%;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 9998;
        }
        .dc-win-particles .dc-particle {
          position: absolute;
          width: 10px;
          height: 10px;
          background: radial-gradient(circle, #ffd700, #ff8c00);
          border-radius: 50%;
          box-shadow: 0 0 15px #ffd700;
          animation: dc-particle-burst 2s ease-out forwards;
        }
        @keyframes dc-particle-burst {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) translate(var(--tx), var(--ty)) scale(2);
            opacity: 0;
          }
        }
        
        /* Mining Animation (for losses) */
        .dc-mining {
          position: fixed;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          z-index: 9997;
        }
        .dc-mining::before {
          content: '';
          position: fixed;
          inset: 0;
          background: repeating-linear-gradient(
            0deg,
            rgba(255, 0, 0, 0.03) 0px,
            transparent 2px,
            transparent 4px,
            rgba(255, 0, 0, 0.03) 6px
          );
          animation: dc-scanlines 8s linear infinite;
          pointer-events: none;
        }
        @keyframes dc-scanlines {
          0% { transform: translateY(0); }
          100% { transform: translateY(8px); }
        }
        .dc-mining::after {
          content: '';
          position: fixed;
          inset: 0;
          background: radial-gradient(circle at 50% 50%, transparent 0%, rgba(0, 0, 0, 0.3) 100%);
          animation: dc-vignette-pulse 1.5s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes dc-vignette-pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        .dc-miner {
          position: absolute;
          font-size: 3.5rem;
          animation: dc-mine 1.2s ease-in-out infinite;
          filter: drop-shadow(0 0 10px rgba(255, 71, 87, 0.8));
        }
        @keyframes dc-mine {
          0%, 100% { 
            transform: rotate(-15deg) translateY(0) scale(1);
          }
          50% { 
            transform: rotate(-25deg) translateY(-15px) scale(1.1);
          }
        }
        .dc-miner:nth-child(1) {
          top: 20%;
          left: 15%;
          animation-delay: 0s;
        }
        .dc-miner:nth-child(2) {
          bottom: 25%;
          right: 15%;
          animation-delay: 0.4s;
        }
        .dc-miner:nth-child(3) {
          top: 60%;
          left: 25%;
          animation-delay: 0.8s;
          font-size: 2.5rem;
        }
        .dc-diamond {
          position: absolute;
          font-size: 1.8rem;
          animation: dc-sparkle 2s ease-in-out infinite;
        }
        @keyframes dc-sparkle {
          0%, 100% { opacity: 0.4; transform: scale(1) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.2) rotate(180deg); }
        }
        .dc-motivational {
          font-style: italic;
          font-size: 1rem;
          opacity: 0.9;
          margin-top: 1rem;
        }
        
        /* Back Button */
        .dc-back-btn {
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(139, 92, 246, 0.3);
          color: #fff;
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-weight: 700;
          cursor: pointer;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 1rem;
        }
        .dc-back-btn:hover {
          background: rgba(139, 92, 246, 0.2);
          border-color: rgba(139, 92, 246, 0.6);
          transform: scale(1.05);
        }
        
        /* Responsive */
        @media (max-width: 1200px) {
          .dc-title { font-size: 2.2rem; }
          .dc-die { width: 108px; height: 108px; }
        }
        @media (max-width: 1024px) {
          .dc-header { padding: 14px 20px; }
          .dc-logo { font-size: 40px; }
          .dc-brand-text h1 { font-size: 24px; }
          .dc-title { font-size: 2rem; }
          .dc-table { padding: 1.5rem; }
          .dc-die { width: 102px; height: 102px; }
        }
        @media (max-width: 768px) {
          .dc-header { padding: 12px 16px; flex-direction: column; gap: 12px; }
          .dc-logo { font-size: 36px; }
          .dc-brand-text h1 { font-size: 20px; }
          .dc-brand-text p { font-size: 10px; }
          .dc-stat-card { padding: 10px 16px; }
          .dc-stat-icon { font-size: 28px; }
          .dc-stat-value { font-size: 20px; }
          .dc-title { font-size: 1.75rem; }
          .dc-table-inner { padding: 1.5rem; }
          .dc-bet-options { gap: 0.75rem; }
          .dc-bet-chip { min-width: 120px; padding: 0.875rem 1.25rem; }
          .dc-wager-input-group { flex-direction: column; }
          .dc-die { width: 90px; height: 90px; }
          .dc-pip { width: 17px; height: 17px; }
          .dc-pip-1 { left: 17px; top: 17px; }
          .dc-pip-2 { right: 17px; top: 17px; }
          .dc-pip-3 { left: calc(50% - 8.5px); top: calc(50% - 8.5px); }
          .dc-pip-4 { left: 17px; top: calc(50% - 8.5px); }
          .dc-pip-5 { right: 17px; bottom: 17px; }
          .dc-pip-6 { left: 17px; bottom: 17px; }
          .dc-pip-0 { right: 17px; top: calc(50% - 8.5px); }
          .dc-overlay-content { padding: 2rem 1.5rem; }
          .dc-overlay-title { font-size: 2rem; }
        }
        @media (max-width: 480px) {
          .dc-header { padding: 10px 12px; }
          .dc-header-brand { gap: 10px; }
          .dc-logo { font-size: 32px; }
          .dc-brand-text h1 { font-size: 18px; }
          .dc-stat-card { padding: 8px 12px; }
          .dc-stat-icon { font-size: 24px; }
          .dc-stat-value { font-size: 18px; }
          .dc-title { font-size: 1.5rem; }
          .dc-table { padding: 1rem; }
          .dc-table-inner { padding: 1rem; }
          .dc-bet-options { flex-direction: column; gap: 0.5rem; }
          .dc-bet-chip { width: 100%; min-width: auto; }
          .dc-quick-bets { gap: 0.4rem; }
          .dc-quick-btn { padding: 0.4rem 0.75rem; font-size: 0.9rem; }
          .dc-dice-area { gap: 1rem; }
          .dc-die { width: 78px; height: 78px; }
          .dc-pip { width: 14px; height: 14px; }
          .dc-pip-1 { left: 15px; top: 15px; }
          .dc-pip-2 { right: 15px; top: 15px; }
          .dc-pip-3 { left: calc(50% - 7px); top: calc(50% - 7px); }
          .dc-pip-4 { left: 15px; top: calc(50% - 7px); }
          .dc-pip-5 { right: 15px; bottom: 15px; }
          .dc-pip-6 { left: 15px; bottom: 15px; }
          .dc-pip-0 { right: 15px; top: calc(50% - 7px); }
          .dc-plus { font-size: 2rem; }
          .dc-overlay-icon { font-size: 3.5rem; }
          .dc-overlay-title { font-size: 1.75rem; }
          .dc-overlay-message { font-size: 1.1rem; }
          .dc-back-btn { padding: 0.5rem 1rem; font-size: 0.9rem; }
        }
        @media (max-width: 360px) {
          .dc-title { font-size: 1.3rem; }
          .dc-die { width: 66px; height: 66px; }
          .dc-pip { width: 12px; height: 12px; }
          .dc-pip-1 { left: 12px; top: 12px; }
          .dc-pip-2 { right: 12px; top: 12px; }
          .dc-pip-3 { left: calc(50% - 6px); top: calc(50% - 6px); }
          .dc-pip-4 { left: 12px; top: calc(50% - 6px); }
          .dc-pip-5 { right: 12px; bottom: 12px; }
          .dc-pip-6 { left: 12px; bottom: 12px; }
          .dc-pip-0 { right: 12px; top: calc(50% - 6px); }
        }
      `}),l.jsxs("div",{className:"dc-screen",children:[l.jsxs("header",{className:"dc-header",children:[l.jsxs("div",{className:"dc-header-brand",onClick:()=>o("/LandingPage"),children:[l.jsx("span",{className:"dc-logo",children:"🎲"}),l.jsxs("div",{className:"dc-brand-text",children:[l.jsx("h1",{children:"GAMBLERS PARADISE"}),l.jsx("p",{children:"DICE GAME"})]})]}),l.jsxs("div",{className:"dc-header-stats",children:[l.jsxs("div",{className:"dc-stat-card",children:[l.jsx("span",{className:"dc-stat-icon",children:"💰"}),l.jsxs("div",{children:[l.jsx("div",{className:"dc-stat-label",children:"Balance"}),l.jsxs("div",{className:"dc-stat-value",children:["$",J===null?"...":J]})]})]}),me>0&&l.jsxs("div",{className:"dc-stat-card",children:[l.jsx("span",{className:"dc-stat-icon",children:"🔥"}),l.jsxs("div",{children:[l.jsx("div",{className:"dc-stat-label",children:"Win Streak"}),l.jsx("div",{className:"dc-stat-value",children:me})]})]})]})]}),l.jsx("main",{className:"dc-main",children:l.jsx("div",{className:"dc-table",children:l.jsxs("div",{className:"dc-table-inner",children:[l.jsx("h1",{className:"dc-title",children:"🎲 ROLL THE DICE 🎲"}),l.jsxs("div",{className:"dc-bet-section",children:[l.jsx("div",{className:"dc-bet-label",children:"Choose Your Bet"}),l.jsxs("div",{className:"dc-bet-options",children:[l.jsxs("label",{className:`dc-bet-chip ${c==="higher"?"active":""}`,children:[l.jsx("input",{type:"radio",name:"bet",value:"higher",checked:c==="higher",onChange:()=>x("higher")}),l.jsx("div",{className:"dc-bet-emoji",children:"📈"}),l.jsx("div",{className:"dc-bet-name",children:"HIGHER"}),l.jsx("div",{className:"dc-bet-range",children:"8-12 (2x)"})]}),l.jsxs("label",{className:`dc-bet-chip ${c==="lower"?"active":""}`,children:[l.jsx("input",{type:"radio",name:"bet",value:"lower",checked:c==="lower",onChange:()=>x("lower")}),l.jsx("div",{className:"dc-bet-emoji",children:"📉"}),l.jsx("div",{className:"dc-bet-name",children:"LOWER"}),l.jsx("div",{className:"dc-bet-range",children:"2-6 (2x)"})]}),l.jsxs("label",{className:`dc-bet-chip ${c==="seven"?"active":""}`,children:[l.jsx("input",{type:"radio",name:"bet",value:"seven",checked:c==="seven",onChange:()=>x("seven")}),l.jsx("div",{className:"dc-bet-emoji",children:"🎯"}),l.jsx("div",{className:"dc-bet-name",children:"SEVEN"}),l.jsx("div",{className:"dc-bet-range",children:"Exactly 7 (5x)"})]})]})]}),l.jsxs("div",{className:"dc-wager-section",children:[l.jsx("div",{className:"dc-wager-label",children:"Place Your Wager"}),l.jsxs("div",{className:"dc-quick-bets",children:[l.jsx("button",{type:"button",className:"dc-quick-btn",onClick:()=>Z(10),children:"$10"}),l.jsx("button",{type:"button",className:"dc-quick-btn",onClick:()=>Z(50),children:"$50"}),l.jsx("button",{type:"button",className:"dc-quick-btn",onClick:()=>Z(100),children:"$100"}),l.jsx("button",{type:"button",className:"dc-quick-btn",onClick:()=>Z(500),children:"$500"}),l.jsx("button",{type:"button",className:"dc-quick-btn",onClick:()=>Z("max"),children:"All-In 💰"})]}),l.jsxs("form",{onSubmit:O,className:"dc-wager-input-group",children:[l.jsx("input",{type:"number",className:"dc-input",min:"1",step:"1",value:g,onChange:_=>y(_.target.value),placeholder:"Enter amount..."}),l.jsx("button",{type:"submit",className:"dc-roll-btn",disabled:k,children:k?"🎲 ROLLING...":"🎲 ROLL!"})]})]}),S&&l.jsxs(l.Fragment,{children:[l.jsx("div",{className:"dc-ground-line"}),l.jsx(yf,{value:q,side:"left",rolling:k,settled:h}),l.jsx(yf,{value:G,side:"right",rolling:k,settled:h})]}),R&&!k&&l.jsxs("div",{className:"dc-sum-display",children:["Sum: ",R.sum]}),Oe.length>0&&l.jsxs("div",{className:"dc-history",children:[l.jsx("div",{className:"dc-history-title",children:"Recent Rolls"}),l.jsx("div",{className:"dc-history-list",children:Oe.map((_,f)=>l.jsxs("div",{className:`dc-history-item ${_.win?"win":"loss"}`,children:[_.d1," + ",_.d2," = ",_.sum," ",_.win?"✓":"✗"]},f))})]}),F&&!F.includes("Error loading balance")&&l.jsx("div",{style:{textAlign:"center",color:"#ff4757",fontWeight:700,marginTop:"1rem"},children:F}),l.jsx("div",{style:{textAlign:"center",marginTop:"2rem"},children:l.jsx("button",{className:"dc-back-btn",onClick:()=>o("/LandingPage"),onMouseEnter:_=>{_.currentTarget.style.background="rgba(139, 92, 246, 0.25)",_.currentTarget.style.borderColor="rgba(139, 92, 246, 0.6)",_.currentTarget.style.transform="scale(1.05)"},onMouseLeave:_=>{_.currentTarget.style.background="rgba(255, 255, 255, 0.1)",_.currentTarget.style.borderColor="rgba(139, 92, 246, 0.3)",_.currentTarget.style.transform="scale(1)"},children:"← Back to Games"})})]})})}),$&&l.jsxs("div",{className:"dc-toast",children:[l.jsx("div",{className:"dc-toast-icon",children:$.icon}),l.jsx("div",{children:$.message})]}),P&&R&&l.jsx("div",{className:"dc-overlay",onClick:W,children:l.jsx("div",{className:`dc-overlay-content ${R.payout>0?"win":"loss"}`,onClick:_=>_.stopPropagation(),children:R.payout>0?l.jsxs(l.Fragment,{children:[l.jsx("div",{className:"dc-confetti",children:[...Array(30)].map((_,f)=>l.jsx("div",{className:"dc-confetti-piece",style:{left:`${Math.random()*100}%`,animationDelay:`${Math.random()*.8}s`,fontSize:`${1.5+Math.random()}rem`},children:["🎉","✨","💎","⭐","🌟","💰","🎊"][f%7]},f))}),l.jsx("div",{className:"dc-win-particles",children:[...Array(20)].map((_,f)=>{const z=f/20*Math.PI*2,L=150+Math.random()*100;return l.jsx("div",{className:"dc-particle",style:{"--tx":`${Math.cos(z)*L}px`,"--ty":`${Math.sin(z)*L}px`,animationDelay:`${f*.05}s`,top:"50%",left:"50%"}},f)})}),l.jsx("div",{className:"dc-overlay-icon",children:"🏆"}),l.jsx("div",{className:"dc-overlay-title win",children:"WINNER!"}),l.jsx("div",{className:"dc-overlay-message",children:R.message}),l.jsx("button",{className:"dc-overlay-btn",onClick:W,children:"⚡ Roll Again"})]}):l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"dc-mining",children:[l.jsx("div",{className:"dc-miner",children:"⛏️"}),l.jsx("div",{className:"dc-miner",children:"⛏️"}),l.jsx("div",{className:"dc-miner",children:"⛏️"}),[...Array(15)].map((_,f)=>l.jsx("div",{className:"dc-diamond",style:{top:`${15+Math.random()*70}%`,left:`${5+Math.random()*90}%`,animationDelay:`${Math.random()*2}s`,fontSize:`${1.5+Math.random()*1.5}rem`},children:"💎"},f))]}),l.jsx("div",{className:"dc-overlay-icon",children:"😢"}),l.jsx("div",{className:"dc-overlay-title loss",children:"Better Luck Next Time!"}),l.jsx("div",{className:"dc-overlay-message",children:R.message}),l.jsxs("div",{className:"dc-motivational",children:["Keep rolling for that big win! 💰",l.jsx("br",{}),"Your lucky streak is just around the corner!"]}),l.jsx("button",{className:"dc-overlay-btn",onClick:W,children:"⚡ Try Again"})]})})})]})]})}const Vo="https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/blackjack/Blackjack.php",lh="https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/Shamil/balance.php";function ih(){const o=We(),[u,p]=m.useState(""),[c,x]=m.useState(0),[g,y]=m.useState(0),[k,v]=m.useState(0),[h,N]=m.useState(0),[S,U]=m.useState(""),[q,V]=m.useState(""),[G,C]=m.useState(""),[R,X]=m.useState(""),[J,ne]=m.useState(0),[F,I]=m.useState(!0),[$,K]=m.useState(""),[P,re]=m.useState(!1),[me,je]=m.useState(!1),[Oe,De]=m.useState(!1),[Ee,M]=m.useState(!1),[Z,O]=m.useState(!1),W=m.useRef(!1),_=oe=>{p(oe),setTimeout(()=>p(""),3e3)},f=oe=>oe.toString().padStart(3,"0"),z=()=>y(oe=>Math.min(oe+1,999)),L=()=>y(oe=>Math.max(oe-1,0)),Q=async()=>{try{const ie=await(await fetch(Vo,{credentials:"include"})).json();return ie&&typeof ie=="object"&&("bet"in ie&&y(Number(ie.bet)||0),"dealer_faceup"in ie&&v(ie.dealer_faceup),"dealer_facedown"in ie&&N(ie.dealer_facedown),"player_cards"in ie&&V(ie.player_cards),"dealer_extra_cards"in ie&&X(ie.dealer_extra_cards)),ie?.error&&(console.error(ie.error),_("Failed to load game info: "+ie.error)),ie}catch(oe){return console.error("Fetch error:",oe),_("Error connecting to server: "+oe.message),null}},le=async()=>{try{const ie=await(await fetch(lh,{method:"GET",credentials:"include"})).json();ie.ok&&x(ie.balance)}catch(oe){console.error("Failed to fetch balance:",oe)}},ae=async(oe=g)=>{try{const ie=await fetch(Vo,{method:"POST",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({bet:oe})});let ve=null;try{ve=await ie.json()}catch{}ie.ok||ve&&console.error(ve)}catch(ie){console.error(ie),_("Error connecting to server")}},ue=async()=>{try{const oe=await fetch(Vo,{method:"PATCH",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({hits:J})});let ie=null;try{ie=await oe.json()}catch{}oe.ok||ie&&console.error(ie)}catch(oe){console.error(oe),_("Error connecting to server")}};m.useEffect(()=>{Q(),le()},[]);const Qe=({number:oe,faceUp:ie=!0,index:ve=0})=>{const Ye=`${ve*.08}s`;if(!oe||!ie)return l.jsx("div",{className:`bj-card bj-back ${Z?"bj-deal":""}`,style:{animationDelay:Ye},children:l.jsx("div",{className:"bj-back-tex"})});const st=oe-1,Vt=Math.floor(st/4)+1,Ze=st%4,on=["spades","hearts","clubs","diamonds"][Ze],cn={spades:"♠",hearts:"♥",clubs:"♣",diamonds:"♦"}[on]||"•",dn=on==="hearts"||on==="diamonds",el={1:"A",11:"J",12:"Q",13:"K"}[Vt]||String(Vt);return l.jsxs("div",{className:`bj-card ${dn?"bj-red":"bj-blue"} bj-flip-in ${Z?"bj-deal":""}`,style:{animationDelay:Ye},children:[l.jsxs("div",{className:"bj-corner bj-tl",children:[l.jsx("div",{className:"bj-rank",children:el}),l.jsx("div",{className:"bj-suit",children:cn})]}),l.jsx("div",{className:"bj-center",children:cn}),l.jsxs("div",{className:"bj-corner bj-br",children:[l.jsx("div",{className:"bj-rank",children:el}),l.jsx("div",{className:"bj-suit",children:cn})]})]})},Re=m.useMemo(()=>S.split(",").filter(ie=>ie).map((ie,ve)=>l.jsx(Qe,{number:parseInt(ie),faceUp:!0,index:ve},ve)),[S,Z]),Qt=m.useMemo(()=>{const oe=(G||"").split(",").filter(ve=>ve&&ve!=="0").map(ve=>parseInt(ve));return[k,h,...oe].filter(ve=>ve).map((ve,Ye)=>Ye===1&&F?l.jsx(Qe,{number:null,faceUp:!1,index:Ye},Ye):l.jsx(Qe,{number:parseInt(ve),faceUp:!0,index:Ye},Ye))},[k,h,G,F,Z]);function rn(){const oe=G.split(",").filter(Vt=>Vt&&Vt!=="0");let ie=0,ve=0,Ye=Math.floor((parseInt(k)-1)/4)+1,st=Math.floor((parseInt(h)-1)/4)+1;if(Ye>10&&(Ye=10),st>10&&(st=10),Ye==1&&st==10||Ye==10&&st==1)return 21;for(Ye==1?ve++:ie+=Ye,st==1?ve++:ie+=st,oe.forEach(Vt=>{let Ze=Math.floor((parseInt(Vt)-1)/4)+1;Ze>10&&(Ze=10),Ze==1?ve++:ie+=Ze});ve!=0;)ie+11>21-(ve-1)?ie+=1:ie+=11,ve--;return ie>21?"BUST":ie}function Fn(){const oe=S.split(",").filter(Ye=>Ye&&Ye!=="0");let ie=0,ve=0;for(oe.forEach(Ye=>{let st=Math.floor((parseInt(Ye)-1)/4)+1;st>10&&(st=10),st==1?ve++:ie+=st});ve!=0;)ie+11>21-(ve-1)?ie+=1:ie+=11,ve--;return ie>21?(!P&&!W.current&&(W.current=!0,Pn()),"BUST"):ie}function ti(){O(!0),setTimeout(()=>O(!1),600);const oe=q.split(","),ie=oe[J+2]?","+oe[J+2]:"";return ne(J+1),S+ie}async function Zt(){if(De(!1),M(!1),W.current=!1,g===0)De(!0);else if(g>c)M(!0);else{O(!0),setTimeout(()=>O(!1),600),await ae();const oe=await Q();if(oe&&typeof oe=="object"){const ve=(oe.player_cards||"").split(",").slice(0,2).join(",");N(oe.dealer_facedown),v(oe.dealer_faceup),U(ve),I(!0),je(!0)}}}async function Wn(){await ue();const oe=await Q();oe&&typeof oe=="object"&&(I(!1),K(oe.result_message),re(!0),C(R))}async function Pn(){await ue();const oe=await Q();oe&&typeof oe=="object"&&(I(!1),K(oe.result_message),re(!0),C(""))}async function In(){y(0),await ae(0),U(""),C(""),I(!0),K(""),re(!1),De(!1),M(!1),je(!1),ne(0),W.current=!1,await le()}return l.jsxs("div",{className:"bj-screen",children:[l.jsx("style",{children:sh}),l.jsxs("div",{className:"bj-side",children:[l.jsxs("h1",{className:"bj-brand",children:["GAMBLERS",l.jsx("br",{}),"PARADISE"]}),l.jsx("div",{className:"bj-logo",children:"♠♥♦♣"}),l.jsxs("div",{className:"bj-stats",children:[l.jsxs("div",{className:"bj-stat",children:[l.jsx("div",{className:"bj-stat-l",children:"Balance"}),l.jsxs("div",{className:"bj-stat-v",children:["$",c]})]}),l.jsxs("div",{className:"bj-stat",children:[l.jsx("div",{className:"bj-stat-l",children:"Bet"}),l.jsxs("div",{className:"bj-stat-v",children:["$",g]})]})]})]}),l.jsx("div",{className:"bj-main",children:l.jsxs("div",{className:"bj-container",children:[l.jsx("div",{className:"bj-header",children:l.jsx("h2",{className:"bj-title",children:"Blackjack"})}),me?l.jsxs("div",{className:"bj-game-section",children:[l.jsxs("div",{className:"bj-seat",children:[l.jsxs("div",{className:"bj-label",children:["Dealer ",P?`: ${rn()}`:": ?"]}),l.jsx("div",{className:"bj-hand",children:Qt})]}),l.jsxs("div",{className:"bj-seat",children:[l.jsxs("div",{className:"bj-label",children:["Player: ",Fn()]}),l.jsx("div",{className:"bj-hand",children:Re})]}),P?l.jsxs("div",{className:"bj-actions",children:[l.jsx("div",{className:"bj-status bj-result",children:$}),l.jsx("button",{className:"bj-btn bj-primary",onClick:In,children:"Play Again"}),l.jsx("div",{style:{textAlign:"center",marginTop:"16px"},children:l.jsx("button",{className:"bj-back",onClick:async()=>{await In(),o("/LandingPage")},children:"← Back to Games"})})]}):l.jsxs("div",{className:"bj-actions",children:[l.jsx("button",{className:"bj-btn bj-hit",onClick:()=>U(ti()),children:"Hit"}),l.jsx("button",{className:"bj-btn bj-stand",onClick:Wn,children:"Stand"})]})]}):l.jsxs("div",{className:"bj-bet-section",children:[l.jsxs("div",{className:"bj-bet-controls",children:[l.jsx("div",{className:"bj-digital-screen",children:f(g)}),l.jsxs("div",{className:"bj-arrows",children:[l.jsx("button",{className:"bj-arrow-btn",onClick:z,children:"▲"}),l.jsx("button",{className:"bj-arrow-btn",onClick:L,children:"▼"})]})]}),l.jsx("button",{className:"bj-btn bj-primary",onClick:Zt,children:"Deal"}),Oe&&l.jsx("div",{className:"bj-status bj-error",children:"Please enter a bet higher than 0!"}),Ee&&l.jsx("div",{className:"bj-status bj-error",children:"Not enough points in your balance for that bet!"}),l.jsx("div",{style:{textAlign:"center",marginTop:"16px"},children:l.jsx("button",{className:"bj-back",onClick:async()=>{await In(),o("/LandingPage")},children:"← Back to Games"})})]}),u&&l.jsx("div",{className:"bj-status",children:u})]})})]})}const sh=`
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;900&display=swap');

*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Poppins',sans-serif;overflow-x:hidden}

.bj-screen{display:flex;min-height:100vh;background:linear-gradient(135deg,#1e1b4b 0%,#312e81 50%,#4c1d95 100%)}
.bj-side{width:280px;min-width:280px;background:rgba(0,0,0,.35);border-right:1px solid rgba(255,255,255,.15);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:30px 20px;color:#fff;gap:20px}
.bj-brand{font-size:28px;font-weight:900;letter-spacing:1px;text-align:center;line-height:1.3;color:#a78bfa;text-shadow:0 0 16px rgba(167,139,250,.4)}
.bj-logo{font-size:42px;margin-top:10px;filter:drop-shadow(0 0 8px rgba(255,255,255,.3))}
.bj-main{flex:1;padding:20px;overflow-y:auto;background:radial-gradient(circle at center,rgba(139,92,246,.15) 0%,transparent 70%)}
.bj-container{max-width:1400px;margin:0 auto;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.15);border-radius:20px;padding:18px;box-shadow:0 12px 40px rgba(0,0,0,.3)}
.bj-header{margin-bottom:16px;text-align:center}
.bj-title{color:#fff;font-weight:900;letter-spacing:.5px;font-size:clamp(16px, 4vw, 24px)}
.bj-stats{display:flex;gap:12px;flex-wrap:wrap}
.bj-stat{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);padding:10px 16px;border-radius:12px;display:flex;flex-direction:column;align-items:center;min-width:100px}
.bj-stat-l{font-size:11px;color:rgba(255,255,255,.75);text-transform:uppercase;letter-spacing:1px;margin-bottom:4px}
.bj-stat-v{font-size:20px;color:#4ade80;font-weight:900;text-shadow:0 0 10px rgba(74,222,128,.5)}

.bj-bet-section{display:flex;flex-direction:column;align-items:center;gap:20px;padding:20px}
.bj-bet-controls{display:flex;flex-direction:column;align-items:center;gap:12px}
.bj-digital-screen{font-size:48px;font-weight:900;color:#4ade80;text-shadow:0 0 20px rgba(74,222,128,.6);font-family:ui-monospace,Menlo,Consolas,monospace;padding:16px 32px;background:rgba(0,0,0,.4);border:2px solid rgba(74,222,128,.3);border-radius:12px}
.bj-arrows{display:flex;gap:8px}
.bj-arrow-btn{width:50px;height:50px;border:none;border-radius:8px;background:linear-gradient(135deg,#8b5cf6 0%,#7c3aed 100%);color:#fff;font-size:20px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3);transition:.15s;font-weight:900}
.bj-arrow-btn:hover{transform:translateY(-2px);box-shadow:0 6px 16px rgba(0,0,0,.4)}

.bj-game-section{display:flex;flex-direction:column;gap:24px;padding:20px}
.bj-seat{display:flex;flex-direction:column;align-items:center;gap:12px}
.bj-label{font-size:18px;font-weight:900;color:#fff;text-shadow:0 0 10px rgba(255,255,255,.3)}
.bj-hand{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.bj-card{width:64px;height:88px;background:#fff;border-radius:10px;box-shadow:0 8px 16px rgba(0,0,0,.35);position:relative;overflow:hidden;transform-style:preserve-3d;color:#0b1324;backface-visibility:hidden;will-change:transform, opacity;transform:translateZ(0);flex-shrink:0;display:flex;flex-direction:column;justify-content:space-between;padding:6px}
.bj-back{background:linear-gradient(135deg,#2563eb 0%,#1e40af 100%)}
.bj-back-tex{position:absolute;inset:0;background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.12) 0 10px,transparent 10px 20px),repeating-linear-gradient(-45deg,rgba(255,255,255,.12) 0 10px,transparent 10px 20px)}
.bj-deal{animation:bj-deal .5s ease}
@keyframes bj-deal{0%{transform:translateY(-80px) rotateY(90deg);opacity:0}100%{transform:translateY(0) rotateY(0);opacity:1}}
.bj-flip-in{animation:bj-flip .45s ease}
@keyframes bj-flip{0%{transform:rotateY(90deg)}100%{transform:rotateY(0)}}
.bj-red,.bj-red .bj-rank,.bj-red .bj-suit,.bj-red .bj-center{color:#dc2626}
.bj-blue,.bj-blue .bj-rank,.bj-blue .bj-suit,.bj-blue .bj-center{color:#3b82f6}
.bj-corner{position:absolute;display:flex;flex-direction:column;align-items:center;font-weight:900;line-height:1}
.bj-tl{top:6px;left:6px}
.bj-br{bottom:6px;right:6px;transform:rotate(180deg)}
.bj-rank{font-size:16px}
.bj-suit{font-size:14px}
.bj-center{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:28px;opacity:.22;font-weight:900}

.bj-actions{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%}
.bj-btnrow{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;width:100%}
.bj-btn{padding:12px 20px;border:none;border-radius:12px;font-weight:900;letter-spacing:.5px;color:#fff;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3);transition:.15s;font-size:clamp(12px, 2vw, 16px);white-space:nowrap}
.bj-btn:hover{transform:translateY(-2px)}
.bj-btn:disabled{opacity:0.6;cursor:not-allowed}
.bj-primary{background:linear-gradient(135deg,#8b5cf6 0%,#7c3aed 100%)}
.bj-hit{background:linear-gradient(135deg,#10b981 0%,#059669 100%)}
.bj-stand{background:linear-gradient(135deg,#3b82f6 0%,#2563eb 100%)}

.bj-status{margin-top:10px;background:rgba(74,222,128,.18);color:#4ade80;border:1px solid rgba(74,222,128,.3);border-radius:12px;padding:10px;text-align:center;font-weight:800;font-size:clamp(12px, 2vw, 14px);word-wrap:break-word}
.bj-status.bj-error{background:rgba(239,68,68,.18);color:#ef4444;border-color:rgba(239,68,68,.3)}
.bj-status.bj-result{background:rgba(255,193,7,.18);color:#ffc107;border-color:rgba(255,193,7,.3);font-size:clamp(18px, 4vw, 28px)}

.bj-back{display:inline-block;margin-top:6px;color:rgba(255,255,255,.85);text-decoration:none;font-weight:800;cursor:pointer;background:none;padding:8px 16px;font-size:clamp(12px, 2vw, 14px);border:none}
.bj-back:hover{color:#fff}

@media (max-width: 1024px){
  .bj-side{width:220px;min-width:220px;padding:26px 16px}
  .bj-brand{font-size:26px}
  .bj-logo{font-size:36px}
}

@media (max-width: 768px){
  .bj-screen{flex-direction:column;min-height:100vh}
  .bj-side{width:100%;min-width:100%;flex-direction:row;justify-content:space-between;padding:14px 20px;align-items:center}
  .bj-brand{font-size:20px;line-height:1.2}
  .bj-logo{font-size:28px;margin-top:0}
  .bj-main{padding:16px}
  .bj-container{padding:12px;border-radius:16px}
  .bj-card{width:56px;height:78px}
  .bj-rank{font-size:14px}
  .bj-suit{font-size:12px}
  .bj-center{font-size:22px}
  .bj-digital-screen{font-size:36px;padding:12px 24px}
  .bj-arrow-btn{width:40px;height:40px;font-size:16px}
}

@media (max-width: 480px){
  .bj-side{padding:12px 16px}
  .bj-brand{font-size:18px}
  .bj-logo{font-size:24px}
  .bj-main{padding:12px}
  .bj-container{padding:10px}
  .bj-card{width:48px;height:68px}
  .bj-rank{font-size:12px}
  .bj-suit{font-size:10px}
  .bj-center{font-size:18px}
  .bj-digital-screen{font-size:28px;padding:10px 20px}
  .bj-arrow-btn{width:36px;height:36px;font-size:14px}
  .bj-btn{padding:10px 14px;font-size:13px}
}
`,Fl=[{num:0,color:"green"},{num:32,color:"red"},{num:15,color:"black"},{num:19,color:"red"},{num:4,color:"black"},{num:21,color:"red"},{num:2,color:"black"},{num:25,color:"red"},{num:17,color:"black"},{num:34,color:"red"},{num:6,color:"black"},{num:27,color:"red"},{num:13,color:"black"},{num:36,color:"red"},{num:11,color:"black"},{num:30,color:"red"},{num:8,color:"black"},{num:23,color:"red"},{num:10,color:"black"},{num:5,color:"red"},{num:24,color:"black"},{num:16,color:"red"},{num:33,color:"black"},{num:1,color:"red"},{num:20,color:"black"},{num:14,color:"red"},{num:31,color:"black"},{num:9,color:"red"},{num:22,color:"black"},{num:18,color:"red"},{num:29,color:"black"},{num:7,color:"red"},{num:28,color:"black"},{num:12,color:"red"},{num:35,color:"black"},{num:3,color:"red"},{num:26,color:"black"}];function rh(){const o=We(),[u,p]=m.useState(0),[c,x]=m.useState(10),[g,y]=m.useState({}),[k,v]=m.useState(!1),[h,N]=m.useState(null),[S,U]=m.useState(""),[q,V]=m.useState(0);m.useEffect(()=>{fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/balance.php",{method:"POST",credentials:"include"}).then(F=>F.json()).then(F=>{F.ok?p(F.balance):G("Failed to load balance")}).catch(()=>G("Error connecting to server"))},[]);const G=F=>{U(F),setTimeout(()=>U(""),3e3)},C=(F,I)=>{if(k)return;if(Object.values(g).reduce((me,je)=>me+je.amount,0)+c>u){G("Insufficient balance!");return}const K=`${F}-${I}`,re={"color-red":"color-black","color-black":"color-red","parity-even":"parity-odd","parity-odd":"parity-even","range-low":"range-high","range-high":"range-low"}[K];if(re&&g[re]){G("Cannot bet on both options of the same type!");return}y(me=>({...me,[K]:{type:F,value:I,amount:(me[K]?.amount||0)+c}}))},R=()=>{k||y({})},X=async()=>{const F=Object.values(g).reduce((I,$)=>I+$.amount,0);if(F===0){G("Place a bet first!");return}v(!0),N(null);try{const $=await(await fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/play-roulette.php",{method:"POST",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({bets:Object.values(g)})})).json();if($.ok){const K=Fl.findIndex(me=>me.num===$.winningNumber),P=360/Fl.length,re=K*P;V(0),setTimeout(()=>{const je=-(1800+re);V(je),setTimeout(()=>{N($.winningNumber),p($.newBalance),$.totalWin>0?G(`You won ${$.totalWin} points!`):G(`You lost ${F} points. Try again!`),v(!1),y({})},3e3)},50)}else G($.message||"Error occurred"),v(!1)}catch{G("Error connecting to server"),v(!1)}},J=F=>{if(F===0)return"green";const I=Fl.find($=>$.num===F);return I?I.color:"black"},ne=()=>Object.values(g).reduce((F,I)=>F+I.amount,0);return l.jsxs("div",{className:"rt-screen",children:[l.jsx("style",{children:oh}),l.jsxs("div",{className:"rt-side",children:[l.jsxs("h1",{className:"rt-brand",children:["GAMBLERS",l.jsx("br",{}),"PARADISE"]}),l.jsx("div",{className:"rt-logo",children:"🎡"}),l.jsxs("div",{className:"rt-balance",children:[l.jsx("div",{className:"rt-balance-label",children:"BALANCE"}),l.jsxs("div",{className:"rt-balance-value",children:["$",u]})]})]}),l.jsx("div",{className:"rt-main",children:l.jsxs("div",{className:"rt-container",children:[l.jsx("div",{className:"rt-header",children:l.jsx("h2",{className:"rt-title",children:"Roulette"})}),l.jsxs("div",{className:"rt-layout",children:[l.jsxs("div",{className:"rt-wheel-section",children:[l.jsxs("div",{className:"rt-wheel-container",children:[l.jsx("div",{className:"rt-wheel",style:{transform:`rotate(${q}deg)`,transition:k&&q!==0?"transform 3s cubic-bezier(0.17, 0.67, 0.12, 0.99)":"none"},children:Fl.map((F,I)=>{const $=I*360/Fl.length;return l.jsx("div",{className:`rt-number ${F.color}`,style:{transform:`rotate(${$}deg) translateY(-120px)`},children:l.jsx("span",{style:{transform:`rotate(-${$}deg)`},children:F.num})},I)})}),l.jsx("div",{className:"rt-pointer"})]}),h!==null&&l.jsx("div",{className:`rt-winning ${J(h)}`,children:h})]}),l.jsxs("div",{className:"rt-betting",children:[l.jsx("div",{className:"rt-chips",children:[10,25,50,100].map(F=>l.jsxs("button",{className:`rt-chip ${c===F?"active":""}`,onClick:()=>x(F),disabled:k,children:["$",F]},F))}),l.jsxs("div",{className:"rt-grid",children:[l.jsx("div",{className:"rt-zero-col",children:l.jsxs("button",{className:"rt-spot zero",onClick:()=>C("number",0),disabled:k,children:["0",g["number-0"]&&l.jsx("span",{className:"rt-bet-marker",children:g["number-0"].amount})]})}),l.jsx("div",{className:"rt-numbers",children:[0,1,2].map(F=>l.jsx("div",{className:"rt-row",children:Array.from({length:12},(I,$)=>{const K=F+$*3+1;return l.jsxs("button",{className:`rt-spot ${J(K)}`,onClick:()=>C("number",K),disabled:k,children:[K,g[`number-${K}`]&&l.jsx("span",{className:"rt-bet-marker",children:g[`number-${K}`].amount})]},K)})},F))})]}),l.jsxs("div",{className:"rt-outside",children:[l.jsxs("button",{className:"rt-outside-btn",onClick:()=>C("range","low"),disabled:k,children:["1-18",g["range-low"]&&l.jsx("span",{className:"rt-bet-marker",children:g["range-low"].amount})]}),l.jsxs("button",{className:"rt-outside-btn",onClick:()=>C("parity","even"),disabled:k,children:["EVEN",g["parity-even"]&&l.jsx("span",{className:"rt-bet-marker",children:g["parity-even"].amount})]}),l.jsxs("button",{className:"rt-outside-btn red",onClick:()=>C("color","red"),disabled:k,children:["RED",g["color-red"]&&l.jsx("span",{className:"rt-bet-marker",children:g["color-red"].amount})]}),l.jsxs("button",{className:"rt-outside-btn black",onClick:()=>C("color","black"),disabled:k,children:["BLACK",g["color-black"]&&l.jsx("span",{className:"rt-bet-marker",children:g["color-black"].amount})]}),l.jsxs("button",{className:"rt-outside-btn",onClick:()=>C("parity","odd"),disabled:k,children:["ODD",g["parity-odd"]&&l.jsx("span",{className:"rt-bet-marker",children:g["parity-odd"].amount})]}),l.jsxs("button",{className:"rt-outside-btn",onClick:()=>C("range","high"),disabled:k,children:["19-36",g["range-high"]&&l.jsx("span",{className:"rt-bet-marker",children:g["range-high"].amount})]})]}),l.jsxs("div",{className:"rt-controls",children:[l.jsxs("div",{className:"rt-total",children:["Total: $",ne()]}),l.jsx("button",{className:"rt-btn clear",onClick:R,disabled:k,children:"CLEAR"}),l.jsx("button",{className:"rt-btn spin",onClick:X,disabled:k||ne()===0,children:k?"SPINNING...":"SPIN"})]})]})]}),l.jsx("button",{className:"rt-back",onClick:()=>o("/LandingPage"),children:"← Back to Games"})]})}),S&&l.jsx("div",{className:"rt-message",children:S})]})}const oh=`
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; font-family: "Work Sans", sans-serif; }

.rt-screen {
  display: flex;
  min-height: 100vh;
  background: #0b1324;
  color: white;
}

/* Left Sidebar */
.rt-side {
  width: 280px;
  min-width: 280px;
  background: linear-gradient(180deg, #573ff5 0%, #7c3aed 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  box-shadow: 4px 0 20px rgba(0,0,0,0.3);
}

.rt-brand {
  font-size: 28px;
  font-weight: 900;
  text-align: center;
  line-height: 1.3;
  margin-bottom: 20px;
  text-shadow: 0 0 16px rgba(255,255,255,0.3);
}

.rt-logo {
  font-size: 64px;
  margin-bottom: 40px;
  filter: drop-shadow(0 0 10px rgba(255,255,255,0.3));
}

.rt-balance {
  background: rgba(0,0,0,0.25);
  border: 2px solid rgba(255,255,255,0.2);
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  width: 100%;
}

.rt-balance-label {
  font-size: 12px;
  color: rgba(255,255,255,0.75);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.rt-balance-value {
  font-size: 32px;
  font-weight: 900;
  color: #4ade80;
  text-shadow: 0 0 12px rgba(74,222,128,0.5);
}

/* Main Area */
.rt-main {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}

.rt-container {
  max-width: 1400px;
  margin: 0 auto;
  background: rgba(0,0,0,0.25);
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 12px 40px rgba(0,0,0,0.3);
}

.rt-header {
  text-align: center;
  margin-bottom: 20px;
}

.rt-title {
  font-size: 32px;
  font-weight: 900;
  color: white;
  text-shadow: 0 0 20px rgba(139,92,246,0.5);
}

/* Game Layout */
.rt-layout {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 24px;
  margin-bottom: 20px;
}

/* Wheel Section */
.rt-wheel-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.rt-wheel-container {
  position: relative;
  width: 260px;
  height: 260px;
  margin-bottom: 20px;
}

.rt-wheel {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: linear-gradient(135deg, #2d3436 0%, #1a1a1a 100%);
  border: 8px solid #fdcb6e;
  box-shadow: 0 0 30px rgba(253,203,110,0.5), inset 0 0 20px rgba(0,0,0,0.5);
}

.rt-number {
  position: absolute;
  width: 32px;
  height: 32px;
  top: 50%;
  left: 50%;
  margin-left: -16px;
  margin-top: -16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 900;
  border-radius: 50%;
  border: 2px solid white;
  color: white;
  transform-origin: center;
}

.rt-number.red { background: #d63031; }
.rt-number.black { background: #2d3436; }
.rt-number.green { background: #00b894; }

.rt-pointer {
  position: absolute;
  top: -20px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 16px solid transparent;
  border-right: 16px solid transparent;
  border-top: 28px solid #fdcb6e;
  z-index: 10;
  filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3));
}

.rt-winning {
  padding: 16px 32px;
  border-radius: 16px;
  font-size: 48px;
  font-weight: 900;
  text-align: center;
  border: 4px solid white;
  color: white;
  min-width: 100px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.4);
}

.rt-winning.red { background: #d63031; }
.rt-winning.black { background: #2d3436; }
.rt-winning.green { background: #00b894; }

/* Betting Section */
.rt-betting {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Chip Selection */
.rt-chips {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.rt-chip {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: 4px solid #fdcb6e;
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  color: white;
  font-size: 16px;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
}

.rt-chip:hover:not(:disabled) {
  transform: scale(1.1);
  box-shadow: 0 6px 16px rgba(139,92,246,0.5);
}

.rt-chip.active {
  background: #fdcb6e;
  color: #333;
  border-color: #8b5cf6;
  transform: scale(1.15);
}

.rt-chip:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Betting Grid */
.rt-grid {
  display: flex;
  gap: 4px;
  margin-bottom: 12px;
}

.rt-zero-col {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.rt-numbers {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.rt-row {
  display: flex;
  gap: 4px;
}

.rt-spot {
  position: relative;
  flex: 1;
  padding: 12px 8px;
  font-size: 14px;
  font-weight: 900;
  border: 2px solid rgba(255,255,255,0.3);
  border-radius: 8px;
  cursor: pointer;
  color: white;
  transition: all 0.2s;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.rt-spot:hover:not(:disabled) {
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.rt-spot:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.rt-spot.red { background: #d63031; }
.rt-spot.black { background: #2d3436; }
.rt-spot.green { background: #00b894; }
.rt-spot.zero {
  writing-mode: vertical-rl;
  text-orientation: upright;
  padding: 20px 8px;
  background: #00b894;
}

.rt-bet-marker {
  position: absolute;
  top: -8px;
  right: -8px;
  background: #fdcb6e;
  color: #333;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 900;
  border: 2px solid white;
  z-index: 2;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

/* Outside Bets */
.rt-outside {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
  margin-bottom: 16px;
}

.rt-outside-btn {
  position: relative;
  padding: 14px 10px;
  font-size: 13px;
  font-weight: 900;
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  min-height: 44px;
}

.rt-outside-btn:hover:not(:disabled) {
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.5);
  transform: translateY(-2px);
}

.rt-outside-btn.red {
  background: #d63031;
  border-color: #b22222;
}

.rt-outside-btn.black {
  background: #2d3436;
  border-color: #1a1a1a;
}

.rt-outside-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Controls */
.rt-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
}

.rt-total {
  font-size: 18px;
  font-weight: 900;
  color: #fdcb6e;
  min-width: 140px;
  text-align: center;
}

.rt-btn {
  padding: 14px 28px;
  border: none;
  border-radius: 12px;
  font-weight: 900;
  font-size: 16px;
  letter-spacing: 0.5px;
  color: white;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  transition: all 0.2s;
}

.rt-btn:hover:not(:disabled) {
  transform: translateY(-2px);
}

.rt-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.rt-btn.clear {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
}

.rt-btn.spin {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}

/* Back Button */
.rt-back {
  display: block;
  margin: 20px auto 0;
  color: rgba(255, 255, 255, 0.85);
  background: none;
  border: none;
  cursor: pointer;
  font-weight: 800;
  font-size: 16px;
  padding: 10px 20px;
}

.rt-back:hover {
  color: #fff;
}

/* Message Popup */
.rt-message {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.9);
  color: white;
  padding: 16px 32px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 700;
  z-index: 1000;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.2);
  max-width: 90%;
  text-align: center;
}

/* Responsive Design */
@media (max-width: 1200px) {
  .rt-layout {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .rt-wheel-section {
    flex-direction: row;
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .rt-screen {
    flex-direction: column;
  }
  
  .rt-side {
    width: 100%;
    min-width: 100%;
    flex-direction: row;
    justify-content: space-between;
    padding: 16px 20px;
    align-items: center;
  }
  
  .rt-brand {
    font-size: 20px;
  }
  
  .rt-logo {
    font-size: 32px;
    margin: 0;
  }
  
  .rt-balance {
    max-width: 140px;
    padding: 12px;
  }
  
  .rt-balance-value {
    font-size: 24px;
  }
  
  .rt-main {
    padding: 16px;
  }
  
  .rt-container {
    padding: 16px;
  }
  
  .rt-wheel-container {
    width: 160px;
    height: 160px;
  }
  
  .rt-chip {
    width: 52px;
    height: 52px;
    font-size: 14px;
  }
  
  .rt-outside {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 480px) {
  .rt-side {
    padding: 12px 16px;
  }
  
  .rt-brand {
    font-size: 16px;
  }
  
  .rt-logo {
    font-size: 24px;
  }
  
  .rt-balance {
    max-width: 120px;
    padding: 8px;
  }
  
  .rt-balance-value {
    font-size: 20px;
  }
  
  .rt-main {
    padding: 12px;
  }
  
  .rt-container {
    padding: 12px;
  }
  
  .rt-title {
    font-size: 24px;
  }
  
  .rt-wheel-container {
    width: 140px;
    height: 140px;
  }
  
  .rt-chip {
    width: 48px;
    height: 48px;
    font-size: 13px;
  }
  
  .rt-spot {
    padding: 10px 6px;
    font-size: 12px;
    min-height: 40px;
  }
  
  .rt-outside {
    grid-template-columns: repeat(2, 1fr);
    gap: 6px;
  }
  
  .rt-outside-btn {
    padding: 12px 8px;
    font-size: 11px;
  }
  
  .rt-btn {
    padding: 12px 20px;
    font-size: 14px;
  }
  
  .rt-total {
    font-size: 16px;
    min-width: 120px;
  }
  
  .rt-winning {
    padding: 12px 24px;
    font-size: 32px;
  }
}
`,ch="https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/poker_play.php",dh="https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/balance.php";function uh(){const o=We(),[u,p]=m.useState(null),[c,x]=m.useState(!1),[g,y]=m.useState(""),[k,v]=m.useState(null),[h,N]=m.useState(!1),[S,U]=m.useState(!1),[q,V]=m.useState(20),[G,C]=m.useState(null),[R,X]=m.useState(null),[J,ne]=m.useState(!1),[F,I]=m.useState("player"),$=m.useRef(null),K=(_,f=null)=>{const L={check:{text:"✓ CHECK",color:"#64748b"},call:{text:`📞 CALL $${f}`,color:"#3b82f6"},bet:{text:`💰 BET $${f}`,color:"#10b981"},raise:{text:`🚀 RAISE $${f}`,color:"#f59e0b"},fold:{text:"❌ FOLD",color:"#ef4444"},deal:{text:"🎴 DEALING CARDS",color:"#8b5cf6"},new_hand:{text:"🔄 NEW HAND",color:"#8b5cf6"}}[_]||{text:_.toUpperCase(),color:"#8b5cf6"};X(L),setTimeout(()=>X(null),2e3)},P=async()=>{try{const f=await(await fetch(dh,{method:"POST",credentials:"include"})).json().catch(()=>({}));f?.ok&&typeof f.balance<"u"&&(C(Number(f.balance)),p(z=>z&&{...z,player:{...z.player,stack:Number(f.balance)}}))}catch(_){console.error("Balance fetch failed",_)}},re=async _=>{x(!0),y(""),$.current=_?.action||null,_?.action&&K(_.action,_.amount);try{const f=new URLSearchParams(_),z=await fetch(ch,{method:"POST",body:f,credentials:"include"}),L=await z.text();let Q=null;try{Q=JSON.parse(L)}catch{throw new Error(L||"Invalid server response")}if(!z.ok||!Q?.ok){y(Q?.message||"Server error");return}if(["deal","call","raise","bet","check","fold"].includes(_.action)&&(N(!0),setTimeout(()=>N(!1),600),U(!0),setTimeout(()=>U(!1),850)),p(Q.state),Q.message&&y(Q.message),Q.state.stage==="showdown"){ne(!0);const le=Q.result?.winner||Q.state.last_winner||null;setTimeout(()=>{v(le==="player"?"win":le==="cpu"?"lose":le==="split"?"split":null)},800)}else v(null),ne(!1);_.action==="new_hand"&&I(le=>le==="player"?"cpu":"player")}catch(f){console.error(f),y("Network error contacting poker API.")}finally{x(!1),P(),$.current=null}};m.useEffect(()=>{(async()=>(await re({action:"init"}),await P()))()},[]),m.useEffect(()=>{if(!u)return;const _=Math.max(20,Number(u.min_raise||20)),f=Math.max(0,Number(u.player?.stack||0));V(z=>Math.min(Math.max(_,z),Math.max(_,f)))},[u?.min_raise,u?.player?.stack]);const me=(_,f=0)=>{re({action:_,amount:String(f)})},je=({c:_,faceUp:f=!0,index:z=0,glowing:L=!1})=>{const Q=`${z*.08}s`;if(!_||!f)return l.jsx("div",{className:`pk-card pk-back ${h?"pk-deal":""}`,style:{animationDelay:Q},children:l.jsx("div",{className:"pk-back-pattern"})});const le=String(_).trim(),ae=le.slice(0,-1),ue=le.slice(-1).toLowerCase(),Re={h:"♥",d:"♦",c:"♣",s:"♠"}[ue]||"•",Qt=ue==="h"||ue==="d";return l.jsxs("div",{className:`pk-card ${Qt?"pk-red":"pk-black"} pk-flip-in ${h?"pk-deal":""} ${L?"pk-glow":""}`,style:{animationDelay:Q},children:[l.jsxs("div",{className:"pk-corner pk-tl",children:[l.jsx("div",{className:"pk-rank",children:ae}),l.jsx("div",{className:"pk-suit",children:Re})]}),l.jsx("div",{className:"pk-center-suit",children:Re}),l.jsxs("div",{className:"pk-corner pk-br",children:[l.jsx("div",{className:"pk-rank",children:ae}),l.jsx("div",{className:"pk-suit",children:Re})]}),L&&l.jsx("div",{className:"pk-card-shine"})]})};if(!u)return l.jsxs("div",{className:"pk-loading-screen",children:[l.jsx("style",{children:jf}),l.jsxs("div",{className:"pk-loading-content",children:[l.jsxs("div",{className:"pk-loading-cards",children:[l.jsx("div",{className:"pk-loading-card pk-card-1",children:"♠"}),l.jsx("div",{className:"pk-loading-card pk-card-2",children:"♥"}),l.jsx("div",{className:"pk-loading-card pk-card-3",children:"♦"}),l.jsx("div",{className:"pk-loading-card pk-card-4",children:"♣"})]}),l.jsx("div",{className:"pk-loading-title",children:"Dealing the Cards..."}),l.jsx("div",{className:"pk-loading-subtitle",children:"Preparing your Poker table"}),l.jsxs("div",{className:"pk-loading-messages",children:[l.jsx("div",{className:"pk-loading-message",children:"🃏 Shuffling the deck"}),l.jsx("div",{className:"pk-loading-message",children:"💰 Setting up the table"}),l.jsx("div",{className:"pk-loading-message",children:"🎲 Ready to play!"})]}),l.jsxs("div",{className:"pk-loading-spinner",children:[l.jsx("div",{className:"pk-spinner-dot"}),l.jsx("div",{className:"pk-spinner-dot"}),l.jsx("div",{className:"pk-spinner-dot"})]})]})]});const Oe=u.player||{},De=u.cpu||{},Ee=u.board||[],M=Number(u.pot||0);Number(u.to_call||0);const Z=Number(u.min_raise||20),O=String(u.stage||"predeal"),W=u.buttons||[];return u.history,l.jsxs("div",{className:"pk-screen",children:[l.jsx("style",{children:jf}),R&&l.jsx("div",{className:"pk-action-toast",style:{borderColor:R.color},children:l.jsx("div",{className:"pk-toast-text",style:{color:R.color},children:R.text})}),l.jsxs("div",{className:"pk-header",children:[l.jsxs("div",{className:"pk-header-brand",onClick:()=>o("/LandingPage"),children:[l.jsx("span",{className:"pk-logo",children:"♠♥♦♣"}),l.jsxs("div",{className:"pk-brand-text",children:[l.jsx("h1",{children:"TEXAS HOLD'EM"}),l.jsx("p",{children:"Gamblers Paradise"})]})]}),l.jsxs("div",{className:"pk-header-stats",children:[l.jsxs("div",{className:"pk-stat-card",children:[l.jsx("span",{className:"pk-stat-icon",children:"💰"}),l.jsxs("div",{children:[l.jsx("div",{className:"pk-stat-label",children:"Balance"}),l.jsxs("div",{className:`pk-stat-value ${S?"pk-pulse":""}`,children:["$",G??Oe.stack??0]})]})]}),l.jsxs("div",{className:"pk-stat-card pk-pot-stat",children:[l.jsx("span",{className:"pk-stat-icon",children:"🎁"}),l.jsxs("div",{children:[l.jsx("div",{className:"pk-stat-label",children:"Pot"}),l.jsxs("div",{className:`pk-stat-value ${S?"pk-pulse":""}`,children:["$",M]})]})]})]})]}),l.jsx("div",{className:"pk-main-container",children:l.jsxs("div",{className:"pk-table-wrapper",children:[l.jsxs("div",{className:"pk-table",children:[l.jsx("div",{className:"pk-table-felt"}),l.jsxs("div",{className:"pk-player-section pk-cpu-section",children:[l.jsxs("div",{className:"pk-player-info",children:[l.jsx("div",{className:"pk-player-avatar pk-cpu-avatar",children:"🤖"}),l.jsxs("div",{className:"pk-player-details",children:[l.jsxs("h3",{className:"pk-player-name",children:["CPU",F==="cpu"&&l.jsx("span",{className:"pk-dealer-btn",children:"D"})]}),l.jsxs("div",{className:"pk-player-stack",children:[l.jsx("span",{className:"pk-chip-icon",children:"🎰"}),"$",De.stack??0]})]})]}),De.bet>0&&l.jsxs("div",{className:"pk-bet-chip pk-cpu-bet",children:[l.jsx("div",{className:"pk-chip-stack"}),l.jsxs("span",{className:"pk-chip-amount",children:["$",De.bet]})]}),l.jsx("div",{className:"pk-player-cards",children:(De.cards||[]).map((_,f)=>l.jsx(je,{c:_,faceUp:O==="showdown",index:f},f))})]}),l.jsxs("div",{className:"pk-board-section",children:[O!=="predeal"&&l.jsx("div",{className:"pk-stage-indicator",children:l.jsx("span",{className:"pk-stage-text",children:O.toUpperCase()})}),l.jsx("div",{className:"pk-community-cards",children:Ee.map((_,f)=>l.jsx(je,{c:_,faceUp:!!_,index:f,glowing:O==="showdown"},f))}),M>0&&O!=="predeal"&&l.jsxs("div",{className:"pk-pot-display",children:[l.jsx("div",{className:"pk-pot-chips"}),l.jsxs("span",{className:"pk-pot-amount",children:["$",M]})]})]}),l.jsxs("div",{className:"pk-player-section pk-player-player-section",children:[l.jsx("div",{className:"pk-player-cards",children:(Oe.cards||[]).map((_,f)=>l.jsx(je,{c:_,faceUp:!0,index:f,glowing:O==="showdown"},f))}),Oe.bet>0&&l.jsxs("div",{className:"pk-bet-chip pk-player-bet",children:[l.jsx("div",{className:"pk-chip-stack"}),l.jsxs("span",{className:"pk-chip-amount",children:["$",Oe.bet]})]}),l.jsxs("div",{className:"pk-player-info",children:[l.jsx("div",{className:"pk-player-avatar pk-you-avatar",children:"👤"}),l.jsxs("div",{className:"pk-player-details",children:[l.jsxs("h3",{className:"pk-player-name",children:["YOU",F==="player"&&l.jsx("span",{className:"pk-dealer-btn",children:"D"})]}),l.jsxs("div",{className:"pk-player-stack",children:[l.jsx("span",{className:"pk-chip-icon",children:"🎰"}),"$",Oe.stack??0]})]})]})]})]}),g&&l.jsxs("div",{className:"pk-status-banner",children:[l.jsx("span",{className:"pk-status-icon",children:"ℹ️"}),g]}),l.jsxs("div",{className:"pk-action-panel",children:[W.some(_=>_.a==="bet"||_.a==="raise")&&l.jsxs("div",{className:"pk-bet-slider",children:[l.jsxs("div",{className:"pk-slider-header",children:[l.jsx("span",{className:"pk-slider-label",children:"Bet Amount"}),l.jsxs("span",{className:"pk-slider-amount",children:["$",q]})]}),l.jsx("input",{type:"range",className:"pk-slider-input",min:Z,max:Math.max(Z,Oe.stack||0),step:"10",value:q,onChange:_=>V(Number(_.target.value)),disabled:c}),l.jsxs("div",{className:"pk-slider-marks",children:[l.jsxs("span",{children:["$",Z]}),l.jsxs("span",{children:["All-in: $",Math.max(Z,Oe.stack||0)]})]})]}),l.jsx("div",{className:"pk-action-buttons",children:W.map((_,f)=>{const z=_.a,L=_.l,le={deal:{class:"pk-btn-primary",icon:"🎴"},new_hand:{class:"pk-btn-primary",icon:"🔄"},check:{class:"pk-btn-check",icon:"✓"},call:{class:"pk-btn-call",icon:"📞"},bet:{class:"pk-btn-bet",icon:"💰"},raise:{class:"pk-btn-raise",icon:"🚀"},fold:{class:"pk-btn-fold",icon:"❌"}}[z]||{class:"pk-btn-primary",icon:"🎲"},ae=z==="bet"||z==="raise"?q:0;return l.jsxs("button",{className:`pk-action-btn ${le.class} ${c?"pk-btn-disabled":""}`,onClick:()=>me(z,ae),disabled:c,children:[l.jsx("span",{className:"pk-btn-icon",children:le.icon}),l.jsx("span",{className:"pk-btn-label",children:L})]},f)})}),l.jsx("button",{className:"pk-back-link",onClick:()=>o("/LandingPage"),children:"← Back to Games"})]})]})}),k&&l.jsx("div",{className:"pk-result-overlay",onClick:()=>v(null),children:l.jsxs("div",{className:`pk-result-content pk-result-${k}`,onClick:_=>_.stopPropagation(),children:[k==="win"&&l.jsxs(l.Fragment,{children:[l.jsx("div",{className:"pk-result-icon",children:"🏆"}),l.jsx("h2",{className:"pk-result-title",children:"VICTORY!"}),l.jsx("p",{className:"pk-result-subtitle",children:"You won the hand"}),l.jsx("div",{className:"pk-result-confetti",children:[...Array(20)].map((_,f)=>l.jsx("span",{className:"confetti",style:{left:`${Math.random()*100}%`,animationDelay:`${Math.random()*.5}s`},children:"✨"},f))}),l.jsx("button",{className:"pk-overlay-btn",onClick:()=>v(null),children:"Continue"})]}),k==="lose"&&l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"pk-mining-animation",children:[l.jsx("div",{className:"pk-miner pk-miner-top",children:"⛏️"}),l.jsx("div",{className:"pk-ground pk-ground-top"}),l.jsx("div",{className:"pk-diamonds pk-diamonds-right",children:[...Array(12)].map((_,f)=>l.jsx("span",{className:"pk-diamond",style:{left:`${Math.random()*100}%`,animationDelay:`${Math.random()*2}s`,top:`${Math.random()*100}%`},children:"💎"},f))}),l.jsx("div",{className:"pk-miner pk-miner-bottom",children:"⛏️"}),l.jsx("div",{className:"pk-ground pk-ground-bottom"})]}),l.jsx("div",{className:"pk-result-icon pk-lose-icon",children:"😤"}),l.jsx("h2",{className:"pk-result-title",children:"Don't Give Up!"}),l.jsx("p",{className:"pk-result-subtitle",children:"Keep mining for that big win! 💰"}),l.jsx("p",{className:"pk-motivational-text",children:"Your diamonds are just around the corner!"}),l.jsx("button",{className:"pk-overlay-btn pk-play-again-btn",onClick:()=>v(null),children:"⚡ Play Again"})]}),k==="split"&&l.jsxs(l.Fragment,{children:[l.jsx("div",{className:"pk-result-icon",children:"🤝"}),l.jsx("h2",{className:"pk-result-title",children:"SPLIT POT"}),l.jsx("p",{className:"pk-result-subtitle",children:"Tie game!"}),l.jsx("button",{className:"pk-overlay-btn",onClick:()=>v(null),children:"Continue"})]})]})})]})}const jf=`
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;900&display=swap');

*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Poppins',sans-serif;overflow-x:hidden}

.pk-screen{min-height:100vh;background:linear-gradient(135deg,#0f172a 0%,#1e293b 50%,#334155 100%);display:flex;flex-direction:column;overflow-x:hidden;animation:screenFadeIn .6s ease}
@keyframes screenFadeIn{from{opacity:0;transform:scale(.98)}to{opacity:1;transform:scale(1)}}


.pk-card{width:72px;height:100px;background:#fff;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.4);position:relative;overflow:hidden;transform-style:preserve-3d;backface-visibility:hidden;flex-shrink:0;transition:transform .3s,box-shadow .3s;cursor:pointer}
.pk-back{background:linear-gradient(135deg,#1e40af 0%,#1e3a8a 100%)}
.pk-deal{animation:pk-deal .6s ease}
@keyframes pk-deal{0%{transform:translateY(-100px) rotateY(180deg);opacity:0}100%{transform:translateY(0) rotateY(0);opacity:1}}
.pk-flip-in{animation:pk-flip .5s ease}
@keyframes pk-flip{0%{transform:rotateY(90deg)}100%{transform:rotateY(0)}}
.pk-red{color:#dc2626}
.pk-black{color:#1e293b}
.pk-corner{position:absolute;display:flex;flex-direction:column;align-items:center;font-weight:900;line-height:1.1}
.pk-tl{top:8px;left:8px}
.pk-br{bottom:8px;right:8px;transform:rotate(180deg)}
.pk-rank{font-size:20px}
.pk-suit{font-size:18px}







/* Responsive Design */
@media (max-width: 1200px){
  .pk-table{padding:32px;min-height:450px;border-radius:120px}
  .pk-card{width:64px;height:90px}
  .pk-rank{font-size:18px}
  .pk-suit{font-size:16px}
}

@media (max-width: 1024px){
  .pk-header{padding:14px 20px}
  .pk-logo{font-size:40px}
  .pk-brand-text h1{font-size:24px}
  .pk-table{border-radius:100px;padding:28px;min-height:400px;border-width:10px}
  .pk-card{width:58px;height:82px}
  .pk-rank{font-size:16px}
  .pk-suit{font-size:14px}
  .pk-action-btn{padding:14px 24px;font-size:14px}
}

@media (max-width: 768px){
  .pk-header{padding:12px 16px;flex-direction:column;gap:12px}
  .pk-logo{font-size:36px}
  .pk-brand-text h1{font-size:20px}
  .pk-brand-text p{font-size:10px}
  .pk-stat-card{padding:10px 16px}
  .pk-stat-icon{font-size:28px}
  .pk-stat-value{font-size:20px}
  .pk-main-container{padding:16px}
  .pk-table{border-radius:80px;padding:24px;border-width:8px;min-height:350px;gap:24px}
  .pk-card{width:52px;height:74px}
  .pk-rank{font-size:14px}
  .pk-suit{font-size:12px}
  .pk-center-suit{font-size:32px}
  .pk-player-avatar{width:48px;height:48px;font-size:28px}
  .pk-player-name{font-size:16px}
  .pk-player-stack{font-size:14px}
  .pk-action-panel{padding:20px}
  .pk-action-btn{padding:12px 20px;font-size:13px}
  .pk-result-title{font-size:42px}
  .pk-result-icon{font-size:72px}
}

@media (max-width: 480px){
  .pk-header{padding:10px 12px}
  .pk-header-brand{gap:10px}
  .pk-logo{font-size:32px}
  .pk-brand-text h1{font-size:18px}
  .pk-stat-card{padding:8px 12px}
  .pk-stat-icon{font-size:24px}
  .pk-stat-value{font-size:18px}
  .pk-main-container{padding:12px}
  .pk-table{border-radius:60px;padding:20px;border-width:6px;min-height:300px;gap:20px}
  .pk-card{width:48px;height:68px}
  .pk-rank{font-size:12px}
  .pk-suit{font-size:10px}
  .pk-center-suit{font-size:26px}
  .pk-player-info{padding:6px 16px 6px 6px}
  .pk-player-avatar{width:40px;height:40px;font-size:24px}
  .pk-player-name{font-size:14px}
  .pk-player-stack{font-size:12px}
  .pk-chip-icon{font-size:16px}
  .pk-action-panel{padding:16px}
  .pk-bet-slider{padding:16px}
  .pk-slider-amount{font-size:20px}
  .pk-action-buttons{gap:8px}
  .pk-action-btn{padding:10px 16px;font-size:12px}
  .pk-btn-icon{font-size:16px}
  .pk-toast-text{font-size:16px}
  .pk-result-title{font-size:32px}
  .pk-result-subtitle{font-size:16px}
  .pk-result-icon{font-size:60px}
}

@media (max-width: 360px){
  .pk-table{border-radius:50px;padding:16px;gap:16px}
  .pk-card{width:44px;height:62px}
  .pk-community-cards{gap:8px}
  .pk-player-cards{gap:8px}
  .pk-action-btn{padding:8px 14px;font-size:11px}
}

/* Enhanced Action Feedback Toast */
.pk-action-toast{position:fixed;top:90px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.95);backdrop-filter:blur(10px);border:3px solid;border-radius:50px;padding:14px 36px;z-index:9999;animation:toastIn .4s ease,toastOut .4s ease 1.6s;box-shadow:0 10px 40px rgba(0,0,0,.6)}
@keyframes toastIn{0%{transform:translateX(-50%) translateY(-100px) scale(.5);opacity:0}100%{transform:translateX(-50%) translateY(0) scale(1);opacity:1}}
@keyframes toastOut{0%{transform:translateX(-50%) translateY(0) scale(1);opacity:1}100%{transform:translateX(-50%) translateY(-100px) scale(.5);opacity:0}}
.pk-toast-text{font-size:22px;font-weight:900;letter-spacing:2px;text-shadow:0 0 20px currentColor}

/* Enhanced Loading Screen */
.pk-loading-screen{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#0f172a 0%,#1e293b 50%,#334155 100%);animation:fadeIn .5s ease}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.pk-loading-content{text-align:center;color:#fff;animation:slideUp .6s ease}
@keyframes slideUp{from{transform:translateY(30px);opacity:0}to{transform:translateY(0);opacity:1}}
.pk-loading-cards{display:flex;gap:16px;justify-content:center;margin-bottom:32px;perspective:1000px}
.pk-loading-card{font-size:72px;animation:cardShuffle 2s ease-in-out infinite;filter:drop-shadow(0 0 30px rgba(139,92,246,.8));transform-style:preserve-3d}
.pk-card-1{animation-delay:0s}
.pk-card-2{animation-delay:.15s}
.pk-card-3{animation-delay:.3s}
.pk-card-4{animation-delay:.45s}
@keyframes cardShuffle{0%{transform:translateY(0) rotateY(0deg) scale(1);opacity:1}25%{transform:translateY(-30px) rotateY(90deg) scale(1.2);opacity:.8}50%{transform:translateY(-40px) rotateY(180deg) scale(1.3);opacity:.6}75%{transform:translateY(-30px) rotateY(270deg) scale(1.2);opacity:.8}100%{transform:translateY(0) rotateY(360deg) scale(1);opacity:1}}
.pk-loading-title{font-size:36px;font-weight:900;letter-spacing:2px;background:linear-gradient(135deg,#8b5cf6,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px;animation:titlePulse 2s ease-in-out infinite}
@keyframes titlePulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.8;transform:scale(1.05)}}
.pk-loading-subtitle{font-size:16px;color:rgba(255,255,255,.7);margin-bottom:24px;animation:subtitleFade 2s ease-in-out infinite}
@keyframes subtitleFade{0%,100%{opacity:.7}50%{opacity:1}}
.pk-loading-messages{margin-bottom:32px}
.pk-loading-message{font-size:16px;color:rgba(255,255,255,.8);margin:8px 0;animation:messageFade 3s ease-in-out infinite}
.pk-loading-message:nth-child(1){animation-delay:0s}
.pk-loading-message:nth-child(2){animation-delay:1s}
.pk-loading-message:nth-child(3){animation-delay:2s}
@keyframes messageFade{0%,33%,100%{opacity:.4;transform:translateX(0)}16%{opacity:1;transform:translateX(5px)}}
.pk-loading-spinner{display:flex;gap:12px;justify-content:center}
.pk-spinner-dot{width:12px;height:12px;background:linear-gradient(135deg,#8b5cf6,#ec4899);border-radius:50%;animation:bounce 1.4s ease-in-out infinite;box-shadow:0 0 20px rgba(139,92,246,.6)}
.pk-spinner-dot:nth-child(1){animation-delay:0s}
.pk-spinner-dot:nth-child(2){animation-delay:.2s}
.pk-spinner-dot:nth-child(3){animation-delay:.4s}
@keyframes bounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-20px)}}

/* Enhanced Header */
.pk-header{background:rgba(0,0,0,.4);backdrop-filter:blur(20px);border-bottom:1px solid rgba(139,92,246,.3);padding:16px 24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;box-shadow:0 4px 20px rgba(0,0,0,.3)}
.pk-header-brand{display:flex;align-items:center;gap:16px;cursor:pointer;transition:transform .3s}
.pk-header-brand:hover{transform:scale(1.05)}
.pk-logo{font-size:48px;filter:drop-shadow(0 0 20px rgba(139,92,246,.8));animation:float 3s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.pk-brand-text h1{font-size:28px;font-weight:900;letter-spacing:2px;background:linear-gradient(135deg,#8b5cf6,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:2px}
.pk-brand-text p{font-size:12px;color:rgba(255,255,255,.6);text-transform:uppercase;letter-spacing:2px}
.pk-header-stats{display:flex;gap:16px;flex-wrap:wrap}
.pk-stat-card{background:rgba(139,92,246,.15);border:2px solid rgba(139,92,246,.3);border-radius:16px;padding:12px 20px;display:flex;align-items:center;gap:12px;transition:all .3s}
.pk-stat-card:hover{background:rgba(139,92,246,.25);border-color:rgba(139,92,246,.5);transform:translateY(-2px)}
.pk-pot-stat{background:rgba(16,185,129,.15);border-color:rgba(16,185,129,.3)}
.pk-pot-stat:hover{background:rgba(16,185,129,.25);border-color:rgba(16,185,129,.5)}
.pk-stat-icon{font-size:32px;filter:drop-shadow(0 2px 8px rgba(0,0,0,.3))}
.pk-stat-label{font-size:11px;color:rgba(255,255,255,.6);text-transform:uppercase;letter-spacing:1px;margin-bottom:4px}
.pk-stat-value{font-size:24px;font-weight:900;color:#10b981;text-shadow:0 0 20px rgba(16,185,129,.5);transition:all .3s}
.pk-pulse{animation:pulse .5s ease}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.15);color:#fbbf24}}

/* Enhanced Table Layout */
.pk-main-container{flex:1;padding:24px;display:flex;align-items:center;justify-content:center;overflow-y:auto}
.pk-table-wrapper{width:100%;max-width:1400px}
.pk-table{position:relative;background:radial-gradient(ellipse at center,#0d7540 0%,#0a5c32 60%,#084525 100%);border-radius:160px;padding:40px;border:12px solid #5a3a1a;box-shadow:inset 0 0 60px rgba(0,0,0,.6),0 20px 60px rgba(0,0,0,.5);min-height:500px;display:flex;flex-direction:column;justify-content:space-between;gap:32px}
.pk-table-felt{position:absolute;inset:20px;border-radius:140px;background:repeating-linear-gradient(45deg,transparent,transparent 4px,rgba(255,255,255,.02) 4px,rgba(255,255,255,.02) 8px);pointer-events:none}
.pk-player-section{display:flex;flex-direction:column;align-items:center;gap:16px;position:relative;z-index:2}
.pk-player-info{display:flex;align-items:center;gap:16px;background:rgba(0,0,0,.6);backdrop-filter:blur(10px);border:3px solid rgba(139,92,246,.4);border-radius:50px;padding:8px 20px 8px 8px;box-shadow:0 8px 24px rgba(0,0,0,.4)}
.pk-player-avatar{width:56px;height:56px;background:linear-gradient(135deg,#8b5cf6,#6366f1);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:32px;border:3px solid rgba(255,255,255,.3);box-shadow:0 0 20px rgba(139,92,246,.6)}
.pk-cpu-avatar{background:linear-gradient(135deg,#ef4444,#dc2626)}
.pk-you-avatar{background:linear-gradient(135deg,#10b981,#059669)}
.pk-player-details{color:#fff}
.pk-player-name{font-size:18px;font-weight:900;letter-spacing:1px;margin-bottom:4px;display:flex;align-items:center;gap:8px}
.pk-dealer-btn{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;background:#fbbf24;color:#000;border-radius:50%;font-size:12px;font-weight:900;box-shadow:0 2px 8px rgba(251,191,36,.5)}
.pk-player-stack{display:flex;align-items:center;gap:6px;color:#10b981;font-size:16px;font-weight:700}
.pk-chip-icon{font-size:20px}
.pk-player-cards{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}

/* Bet Chips */
.pk-bet-chip{position:absolute;background:rgba(251,191,36,.9);border:3px solid #fbbf24;border-radius:50%;padding:8px 16px;box-shadow:0 8px 20px rgba(251,191,36,.4);z-index:5;animation:chipAppear .4s ease}
@keyframes chipAppear{0%{transform:scale(0) rotate(180deg);opacity:0}100%{transform:scale(1) rotate(0);opacity:1}}
.pk-cpu-bet{bottom:-40px}
.pk-player-bet{top:-40px}
.pk-chip-stack{position:absolute;top:-6px;left:50%;transform:translateX(-50%);width:40px;height:8px;background:repeating-linear-gradient(90deg,#fbbf24,#fbbf24 4px,#f59e0b 4px,#f59e0b 8px);border-radius:4px}
.pk-chip-amount{font-weight:900;color:#000;font-size:14px;white-space:nowrap}

/* Board Section */
.pk-board-section{display:flex;flex-direction:column;align-items:center;gap:20px;position:relative}
.pk-stage-indicator{position:absolute;top:-28px;background:linear-gradient(135deg,#8b5cf6,#6366f1);border:3px solid #fff;border-radius:20px;padding:6px 20px;box-shadow:0 4px 16px rgba(139,92,246,.5)}
.pk-stage-text{font-size:14px;font-weight:900;color:#fff;letter-spacing:2px}
.pk-community-cards{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;min-height:100px}
.pk-pot-display{position:absolute;bottom:-32px;background:rgba(0,0,0,.75);backdrop-filter:blur(10px);border:3px solid #fbbf24;border-radius:30px;padding:8px 20px;box-shadow:0 8px 24px rgba(251,191,36,.4);display:flex;align-items:center;gap:10px;animation:potGlow 2s infinite}
@keyframes potGlow{0%,100%{box-shadow:0 8px 24px rgba(251,191,36,.4)}50%{box-shadow:0 8px 32px rgba(251,191,36,.7)}}
.pk-pot-chips{width:32px;height:24px;background:repeating-linear-gradient(90deg,#fbbf24,#fbbf24 3px,#f59e0b 3px,#f59e0b 6px);border-radius:50%;border:2px solid #f59e0b}
.pk-pot-amount{font-size:20px;font-weight:900;color:#fbbf24;text-shadow:0 0 12px rgba(251,191,36,.8);white-space:nowrap}

/* Enhanced Cards */
.pk-card:hover{transform:translateY(-8px) scale(1.05);box-shadow:0 16px 40px rgba(0,0,0,.5)}
.pk-glow{animation:cardGlow 2s infinite}
@keyframes cardGlow{0%,100%{box-shadow:0 10px 30px rgba(0,0,0,.4)}50%{box-shadow:0 10px 40px rgba(251,191,36,.8),0 0 30px rgba(251,191,36,.6)}}
.pk-card-shine{position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:linear-gradient(45deg,transparent 40%,rgba(255,255,255,.3) 50%,transparent 60%);animation:shine 3s infinite}
@keyframes shine{0%{transform:translateX(-100%) translateY(-100%)}100%{transform:translateX(100%) translateY(100%)}}
.pk-back-pattern{position:absolute;inset:0;background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.1) 0 12px,transparent 12px 24px),repeating-linear-gradient(-45deg,rgba(255,255,255,.1) 0 12px,transparent 12px 24px)}
.pk-black{color:#1e293b}
.pk-center-suit{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:40px;opacity:.15;font-weight:900}

/* Status Banner */
.pk-status-banner{margin:20px 0;background:rgba(16,185,129,.2);border:2px solid rgba(16,185,129,.4);border-radius:16px;padding:16px 24px;display:flex;align-items:center;gap:12px;color:#10b981;font-weight:700;font-size:16px;box-shadow:0 4px 20px rgba(16,185,129,.2);animation:slideIn .4s ease}
@keyframes slideIn{0%{transform:translateX(-100%);opacity:0}100%{transform:translateX(0);opacity:1}}
.pk-status-icon{font-size:24px}

/* Action Panel */
.pk-action-panel{margin-top:24px;background:rgba(0,0,0,.3);backdrop-filter:blur(10px);border:2px solid rgba(139,92,246,.3);border-radius:24px;padding:24px;box-shadow:0 8px 32px rgba(0,0,0,.3)}
.pk-bet-slider{margin-bottom:20px;padding:20px;background:rgba(139,92,246,.1);border:2px solid rgba(139,92,246,.3);border-radius:16px}
.pk-slider-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.pk-slider-label{font-size:14px;color:rgba(255,255,255,.7);font-weight:600;text-transform:uppercase;letter-spacing:1px}
.pk-slider-amount{font-size:24px;font-weight:900;color:#fbbf24;text-shadow:0 0 12px rgba(251,191,36,.5)}
.pk-slider-input{width:100%;height:8px;border-radius:4px;background:rgba(255,255,255,.2);outline:none;cursor:pointer;margin-bottom:8px}
.pk-slider-input::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:24px;height:24px;border-radius:50%;background:linear-gradient(135deg,#fbbf24,#f59e0b);cursor:pointer;box-shadow:0 4px 12px rgba(251,191,36,.5);transition:transform .2s}
.pk-slider-input::-webkit-slider-thumb:hover{transform:scale(1.2)}
.pk-slider-marks{display:flex;justify-content:space-between;font-size:12px;color:rgba(255,255,255,.5)}

/* Action Buttons */
.pk-action-buttons{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-bottom:16px}
.pk-action-btn{padding:16px 32px;border:none;border-radius:16px;font-weight:900;letter-spacing:1px;color:#fff;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.3);transition:all .2s;font-size:16px;display:flex;align-items:center;gap:8px;white-space:nowrap;position:relative;overflow:hidden}
.pk-action-btn::before{content:'';position:absolute;top:50%;left:50%;width:0;height:0;border-radius:50%;background:rgba(255,255,255,.3);transform:translate(-50%,-50%);transition:width .6s,height .6s}
.pk-action-btn:active::before{width:300px;height:300px}
.pk-action-btn:hover{transform:translateY(-3px);box-shadow:0 10px 30px rgba(0,0,0,.4)}
.pk-action-btn:active{transform:translateY(-1px)}
.pk-btn-disabled{opacity:.6;cursor:not-allowed;pointer-events:none}
.pk-btn-icon{font-size:20px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.3))}
.pk-btn-label{position:relative;z-index:1}
.pk-btn-primary{background:linear-gradient(135deg,#8b5cf6 0%,#7c3aed 100%)}
.pk-btn-check{background:linear-gradient(135deg,#64748b 0%,#475569 100%)}
.pk-btn-call{background:linear-gradient(135deg,#3b82f6 0%,#2563eb 100%)}
.pk-btn-bet{background:linear-gradient(135deg,#10b981 0%,#059669 100%)}
.pk-btn-raise{background:linear-gradient(135deg,#f59e0b 0%,#d97706 100%)}
.pk-btn-fold{background:linear-gradient(135deg,#ef4444 0%,#dc2626 100%)}

/* Back Link */
.pk-back-link{display:block;text-align:center;color:rgba(255,255,255,.7);text-decoration:none;font-weight:700;cursor:pointer;background:none;border:none;padding:12px;font-size:14px;transition:color .3s}
.pk-back-link:hover{color:#fff}

/* Epic Result Overlay */
.pk-result-overlay{position:fixed;inset:0;background:rgba(0,0,0,.85);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;z-index:10000;animation:overlayFade .5s ease}
@keyframes overlayFade{0%{opacity:0}100%{opacity:1}}
.pk-result-content{text-align:center;padding:48px;border-radius:32px;box-shadow:0 20px 60px rgba(0,0,0,.5);animation:resultZoom .6s cubic-bezier(.175,.885,.32,1.275);position:relative}
@keyframes resultZoom{0%{transform:scale(.3) rotate(-10deg);opacity:0}100%{transform:scale(1) rotate(0);opacity:1}}
.pk-result-win{background:linear-gradient(135deg,#10b981,#059669);border:4px solid #fbbf24}
.pk-result-lose{background:linear-gradient(135deg,#ef4444,#dc2626);border:4px solid #991b1b}
.pk-result-split{background:linear-gradient(135deg,#3b82f6,#2563eb);border:4px solid #1e40af}
.pk-result-icon{font-size:96px;margin-bottom:24px;filter:drop-shadow(0 8px 24px rgba(0,0,0,.5));animation:iconPulse 1.5s infinite}
@keyframes iconPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}
.pk-result-title{font-size:56px;font-weight:900;color:#fff;margin-bottom:12px;letter-spacing:3px;text-shadow:0 4px 20px rgba(0,0,0,.5)}
.pk-result-subtitle{font-size:20px;color:rgba(255,255,255,.9);font-weight:600;margin-bottom:24px}
.pk-result-confetti{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.confetti{position:absolute;top:-20px;font-size:24px;animation:confettiFall 3s linear infinite}
@keyframes confettiFall{0%{transform:translateY(0) rotate(0deg);opacity:1}100%{transform:translateY(600px) rotate(720deg);opacity:0}}
.pk-overlay-btn{padding:16px 48px;background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.4);border-radius:50px;color:#fff;font-size:18px;font-weight:900;cursor:pointer;transition:all .3s;backdrop-filter:blur(10px);margin-top:8px}
.pk-overlay-btn:hover{background:rgba(255,255,255,.3);border-color:rgba(255,255,255,.6);transform:scale(1.05)}
.pk-overlay-btn:active{transform:scale(0.98)}
.pk-play-again-btn{background:linear-gradient(135deg,#f59e0b,#d97706);border:3px solid #fbbf24;box-shadow:0 8px 24px rgba(251,191,36,.4);animation:btnPulse 2s infinite}
@keyframes btnPulse{0%,100%{box-shadow:0 8px 24px rgba(251,191,36,.4)}50%{box-shadow:0 8px 32px rgba(251,191,36,.7),0 0 40px rgba(251,191,36,.3)}}

/* Mining Animation */
.pk-mining-animation{position:absolute;width:100%;height:100%;top:0;left:0;overflow:hidden;pointer-events:none;z-index:0}
.pk-miner{position:absolute;font-size:48px;animation:mining 2s ease-in-out infinite}
.pk-miner-top{top:10%;left:15%;animation-delay:0s}
.pk-miner-bottom{bottom:15%;left:75%;animation-delay:1s}
@keyframes mining{0%,100%{transform:rotate(-15deg) translateY(0)}25%{transform:rotate(-25deg) translateY(-8px)}75%{transform:rotate(-5deg) translateY(-4px)}}
.pk-ground{position:absolute;width:200px;height:80px;background:linear-gradient(135deg,#92400e,#78350f);border-radius:50%;opacity:.6}
.pk-ground-top{top:18%;left:10%}
.pk-ground-bottom{bottom:18%;left:70%}
.pk-diamonds{position:absolute;width:200px;height:200px}
.pk-diamonds-right{right:5%;top:20%}
.pk-diamond{position:absolute;font-size:28px;animation:sparkle 2s ease-in-out infinite;filter:drop-shadow(0 0 10px rgba(96,165,250,.8))}
@keyframes sparkle{0%,100%{opacity:.4;transform:scale(1) rotate(0deg)}50%{opacity:1;transform:scale(1.2) rotate(180deg)}}
.pk-lose-icon{position:relative;z-index:1}
.pk-motivational-text{font-size:16px;color:rgba(255,255,255,.8);margin-top:12px;margin-bottom:16px;font-style:italic;position:relative;z-index:1}

/* Responsive Overrides */
@media (max-width: 768px){
  .pk-action-toast{top:70px;padding:12px 28px}
  .pk-toast-text{font-size:18px}
  .pk-header{padding:14px 20px}
  .pk-logo{font-size:40px}
  .pk-brand-text h1{font-size:24px}
  .pk-stat-card{padding:10px 16px}
  .pk-stat-icon{font-size:28px}
  .pk-stat-value{font-size:20px}
  .pk-result-title{font-size:42px}
  .pk-result-icon{font-size:72px}
}

@media (max-width: 480px){
  .pk-action-toast{padding:10px 24px}
  .pk-toast-text{font-size:16px}
  .pk-header{padding:12px 16px}
  .pk-logo{font-size:36px}
  .pk-brand-text h1{font-size:20px}
  .pk-stat-card{padding:8px 12px}
  .pk-stat-icon{font-size:24px}
  .pk-stat-value{font-size:18px}
  .pk-action-btn{padding:12px 20px;font-size:13px}
  .pk-result-title{font-size:32px}
  .pk-result-icon{font-size:60px}
}
`;function ph(){const o=We(),[u,p]=m.useState("balance"),[c,x]=m.useState([]),[g,y]=m.useState(!0),[k,v]=m.useState(""),[h,N]=m.useState("");m.useEffect(()=>{fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/userProfile.php",{credentials:"include"}).then(C=>C.json()).then(C=>{C.ok&&N(C.username)}).catch(()=>console.error("Failed to load user data"))},[]),m.useEffect(()=>{S(u)},[u]);const S=async C=>{y(!0);try{const X=await(await fetch(`https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/leaderboard.php?type=${C}`,{credentials:"include"})).json();X.ok?x(X.leaderboard):U("Failed to load leaderboard")}catch{U("Error connecting to server")}finally{y(!1)}},U=C=>{v(C),setTimeout(()=>v(""),3e3)},q=C=>{switch(C){case"balance":return"balance";case"wins":return"lifeWin";case"games":return"totalGames";case"bigwin":return"biggestWin";default:return"balance"}},V=(C,R)=>C==null?R==="games"?"0":"$0":R==="games"?C:`$${C.toLocaleString()}`,G=C=>C===1?"🥇":C===2?"🥈":C===3?"🥉":"🏅";return l.jsxs("div",{className:"lb-screen",children:[l.jsx("style",{children:fh}),l.jsxs("div",{className:"lb-side",children:[l.jsxs("h1",{className:"lb-brand",children:["GAMBLERS",l.jsx("br",{}),"PARADISE"]}),l.jsx("div",{className:"lb-logo",children:"🏆"}),l.jsx("div",{className:"lb-info",children:l.jsxs("div",{className:"lb-user",children:["Playing as:",l.jsx("br",{}),l.jsx("strong",{children:h||"Guest"})]})})]}),l.jsx("div",{className:"lb-main",children:l.jsxs("div",{className:"lb-container",children:[l.jsxs("div",{className:"lb-header",children:[l.jsx("h2",{className:"lb-title",children:"🏆 LEADERBOARD"}),l.jsx("p",{className:"lb-subtitle",children:"Top 10 Players"})]}),l.jsxs("div",{className:"lb-tabs",children:[l.jsxs("button",{className:`lb-tab ${u==="balance"?"active":""}`,onClick:()=>p("balance"),children:[l.jsx("span",{className:"lb-tab-icon",children:"💰"}),l.jsx("span",{className:"lb-tab-text",children:"Balance"})]}),l.jsxs("button",{className:`lb-tab ${u==="wins"?"active":""}`,onClick:()=>p("wins"),children:[l.jsx("span",{className:"lb-tab-icon",children:"🎯"}),l.jsx("span",{className:"lb-tab-text",children:"Wins"})]}),l.jsxs("button",{className:`lb-tab ${u==="games"?"active":""}`,onClick:()=>p("games"),children:[l.jsx("span",{className:"lb-tab-icon",children:"🎮"}),l.jsx("span",{className:"lb-tab-text",children:"Games"})]}),l.jsxs("button",{className:`lb-tab ${u==="bigwin"?"active":""}`,onClick:()=>p("bigwin"),children:[l.jsx("span",{className:"lb-tab-icon",children:"⭐"}),l.jsx("span",{className:"lb-tab-text",children:"Big Win"})]})]}),l.jsx("div",{className:"lb-content",children:g?l.jsxs("div",{className:"lb-loading",children:[l.jsx("div",{className:"lb-spinner"}),l.jsx("div",{children:"Loading leaderboard..."})]}):c.length===0?l.jsxs("div",{className:"lb-empty",children:[l.jsx("div",{className:"lb-empty-icon",children:"🎲"}),l.jsx("div",{children:"No players yet. Be the first!"})]}):l.jsx("div",{className:"lb-list",children:c.map(C=>l.jsxs("div",{className:`lb-item ${C.username===h?"highlight":""} ${C.rank<=3?"podium":""}`,children:[l.jsxs("div",{className:"lb-rank",children:[l.jsx("span",{className:"lb-rank-medal",children:G(C.rank)}),l.jsxs("span",{className:"lb-rank-number",children:["#",C.rank]})]}),l.jsxs("div",{className:"lb-username",children:[C.username,C.username===h&&l.jsx("span",{className:"lb-you-badge",children:"YOU"})]}),l.jsx("div",{className:"lb-value",children:V(C[q(u)],u)})]},C.rank))})}),l.jsx("button",{className:"lb-back",onClick:()=>o("/LandingPage"),children:"← Back to Games"})]})}),k&&l.jsx("div",{className:"lb-message",children:k})]})}const fh=`
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; }

.lb-screen {
  display: flex;
  min-height: 100vh;
  height: 100vh;
  background: #0b1324;
  font-family: "Work Sans", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  color: #fff;
  overflow: hidden;
}

/* Left Sidebar - Purple */
.lb-side {
  width: 280px;
  min-width: 280px;
  background: linear-gradient(180deg, #573ff5 0%, #7c3aed 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  box-shadow: 4px 0 20px rgba(0, 0, 0, 0.3);
  overflow-y: auto;
}

.lb-brand {
  font-size: 28px;
  font-weight: 900;
  letter-spacing: 1px;
  text-align: center;
  line-height: 1.3;
  color: #fff;
  text-shadow: 0 0 16px rgba(255, 255, 255, 0.3);
  margin-bottom: 20px;
}

.lb-logo {
  font-size: 64px;
  margin: 20px 0 40px;
  filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.3));
}

.lb-info {
  width: 100%;
}

.lb-user {
  background: rgba(0, 0, 0, 0.25);
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  font-size: 16px;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.6;
}

.lb-user strong {
  color: #fff;
  font-size: 20px;
  display: block;
  margin-top: 8px;
}

/* Main Area */
.lb-main {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background: radial-gradient(circle at center, rgba(139, 92, 246, 0.15) 0%, transparent 70%);
}

.lb-container {
  max-width: 1000px;
  margin: 0 auto;
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}

.lb-header {
  text-align: center;
  margin-bottom: 30px;
}

.lb-title {
  color: #fff;
  font-weight: 900;
  letter-spacing: 2px;
  font-size: 36px;
  text-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
  margin-bottom: 10px;
}

.lb-subtitle {
  color: rgba(255, 255, 255, 0.7);
  font-size: 18px;
  font-weight: 600;
}

/* Tabs */
.lb-tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 30px;
}

.lb-tab {
  padding: 12px 16px;
  border: 2px solid rgba(139, 92, 246, 0.3);
  border-radius: 12px;
  background: rgba(139, 92, 246, 0.15);
  color: rgba(255, 255, 255, 0.8);
  font-weight: 700;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.3s;
  white-space: nowrap;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.lb-tab-icon {
  font-size: 20px;
}

.lb-tab-text {
  font-size: 13px;
}

.lb-tab:hover {
  background: rgba(139, 92, 246, 0.25);
  border-color: rgba(139, 92, 246, 0.5);
  transform: translateY(-2px);
}

.lb-tab.active {
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  border-color: #8b5cf6;
  color: #fff;
  box-shadow: 0 4px 16px rgba(139, 92, 246, 0.5);
}

/* Content */
.lb-content {
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 16px;
  padding: 20px;
  min-height: 400px;
  max-height: 600px;
  overflow-y: auto;
  margin-bottom: 20px;
  /* Custom scrollbar */
  scrollbar-width: thin;
  scrollbar-color: rgba(139, 92, 246, 0.5) rgba(255, 255, 255, 0.1);
}

.lb-content::-webkit-scrollbar {
  width: 8px;
}

.lb-content::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}

.lb-content::-webkit-scrollbar-thumb {
  background: rgba(139, 92, 246, 0.5);
  border-radius: 4px;
}

.lb-content::-webkit-scrollbar-thumb:hover {
  background: rgba(139, 92, 246, 0.7);
}

/* Loading */
.lb-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 60px 20px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 18px;
}

.lb-spinner {
  width: 50px;
  height: 50px;
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top-color: #8b5cf6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Empty State */
.lb-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 60px 20px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 18px;
}

.lb-empty-icon {
  font-size: 64px;
  opacity: 0.5;
}

/* Leaderboard List */
.lb-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.lb-item {
  display: grid;
  grid-template-columns: 80px 1fr auto;
  gap: 16px;
  align-items: center;
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 16px 20px;
  transition: all 0.3s;
}

.lb-item:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(139, 92, 246, 0.3);
  transform: translateX(4px);
}

.lb-item.podium {
  border-color: rgba(255, 193, 7, 0.4);
  background: rgba(255, 193, 7, 0.08);
}

.lb-item.highlight {
  border-color: rgba(74, 222, 128, 0.5);
  background: rgba(74, 222, 128, 0.1);
  box-shadow: 0 0 20px rgba(74, 222, 128, 0.2);
}

.lb-rank {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lb-rank-medal {
  font-size: 28px;
}

.lb-rank-number {
  font-size: 20px;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.9);
}

.lb-username {
  font-size: 20px;
  font-weight: 700;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.lb-you-badge {
  background: #4ade80;
  color: #000;
  padding: 4px 12px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 1px;
}

.lb-value {
  font-size: 24px;
  font-weight: 900;
  color: #ffc107;
  text-align: right;
  white-space: nowrap;
}

/* Back Button */
.lb-back {
  display: block;
  margin: 0 auto;
  color: rgba(255, 255, 255, 0.85);
  background: none;
  border: none;
  cursor: pointer;
  font-weight: 800;
  font-size: 16px;
  padding: 12px 24px;
  transition: all 0.2s;
}

.lb-back:hover {
  color: #fff;
  transform: translateX(-4px);
}

/* Message Popup */
.lb-message {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.9);
  color: white;
  padding: 16px 32px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 700;
  z-index: 1000;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.2);
  max-width: 90%;
  text-align: center;
}

/* Tablet (768px - 1024px) */
@media (max-width: 1024px) {
  .lb-title {
    font-size: 32px;
  }
  
  .lb-tabs {
    gap: 10px;
  }
  
  .lb-tab {
    padding: 10px 12px;
  }
  
  .lb-item {
    grid-template-columns: 70px 1fr auto;
    gap: 14px;
  }
}

/* Mobile Landscape & Tablet Portrait (max-width: 768px) */
@media (max-width: 768px) {
  .lb-screen {
    flex-direction: column;
    height: auto;
    min-height: 100vh;
  }
  
  .lb-side {
    width: 100%;
    min-width: 100%;
    flex-direction: row;
    justify-content: space-between;
    padding: 16px 20px;
    align-items: center;
    overflow-y: visible;
  }
  
  .lb-brand {
    font-size: 18px;
    margin-bottom: 0;
    line-height: 1.2;
  }
  
  .lb-logo {
    font-size: 40px;
    margin: 0;
  }
  
  .lb-info {
    max-width: 180px;
  }
  
  .lb-user {
    padding: 12px;
    font-size: 14px;
  }
  
  .lb-user strong {
    font-size: 16px;
  }
  
  .lb-main {
    padding: 16px;
    height: auto;
    overflow-y: visible;
  }
  
  .lb-container {
    padding: 20px;
  }
  
  .lb-title {
    font-size: 28px;
  }
  
  .lb-subtitle {
    font-size: 16px;
  }
  
  .lb-tabs {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  
  .lb-tab {
    padding: 12px 10px;
  }
  
  .lb-tab-icon {
    font-size: 22px;
  }
  
  .lb-tab-text {
    font-size: 12px;
  }
  
  .lb-content {
    max-height: 500px;
  }
  
  .lb-item {
    grid-template-columns: 60px 1fr auto;
    gap: 12px;
    padding: 14px 16px;
  }
  
  .lb-rank-medal {
    font-size: 24px;
  }
  
  .lb-rank-number {
    font-size: 16px;
  }
  
  .lb-username {
    font-size: 16px;
  }
  
  .lb-value {
    font-size: 18px;
  }
  
  .lb-you-badge {
    font-size: 10px;
    padding: 3px 8px;
  }
}

/* Mobile Portrait (max-width: 480px) */
@media (max-width: 480px) {
  .lb-side {
    flex-direction: column;
    padding: 16px;
    gap: 12px;
  }
  
  .lb-brand {
    font-size: 16px;
  }
  
  .lb-logo {
    font-size: 32px;
  }
  
  .lb-info {
    max-width: 100%;
    width: 100%;
  }
  
  .lb-main {
    padding: 12px;
  }
  
  .lb-container {
    padding: 16px;
  }
  
  .lb-header {
    margin-bottom: 20px;
  }
  
  .lb-title {
    font-size: 24px;
  }
  
  .lb-subtitle {
    font-size: 14px;
  }
  
  .lb-tabs {
    gap: 8px;
  }
  
  .lb-tab {
    padding: 10px 8px;
  }
  
  .lb-tab-icon {
    font-size: 20px;
  }
  
  .lb-tab-text {
    font-size: 11px;
  }
  
  .lb-content {
    padding: 16px;
    max-height: 400px;
  }
  
  .lb-item {
    grid-template-columns: 50px 1fr;
    grid-template-rows: auto auto;
    gap: 8px;
    padding: 12px 14px;
  }
  
  .lb-rank {
    gap: 6px;
  }
  
  .lb-rank-medal {
    font-size: 20px;
  }
  
  .lb-rank-number {
    font-size: 14px;
  }
  
  .lb-username {
    font-size: 14px;
    gap: 8px;
  }
  
  .lb-value {
    grid-column: 2;
    text-align: left;
    font-size: 16px;
  }
  
  .lb-you-badge {
    padding: 2px 6px;
    font-size: 9px;
  }
  
  .lb-back {
    font-size: 14px;
    padding: 10px 20px;
  }
}

/* Extra Small Mobile (max-width: 360px) */
@media (max-width: 360px) {
  .lb-brand {
    font-size: 14px;
  }
  
  .lb-logo {
    font-size: 28px;
  }
  
  .lb-title {
    font-size: 20px;
  }
  
  .lb-subtitle {
    font-size: 12px;
  }
  
  .lb-tabs {
    gap: 6px;
  }
  
  .lb-tab {
    padding: 8px 6px;
  }
  
  .lb-tab-icon {
    font-size: 18px;
  }
  
  .lb-tab-text {
    font-size: 10px;
  }
  
  .lb-content {
    padding: 12px;
    max-height: 350px;
  }
  
  .lb-item {
    padding: 10px 12px;
  }
  
  .lb-username {
    font-size: 13px;
  }
  
  .lb-value {
    font-size: 14px;
  }
}

/* Landscape mode adjustments */
@media (max-height: 600px) and (orientation: landscape) {
  .lb-side {
    padding: 12px 16px;
  }
  
  .lb-brand {
    font-size: 16px;
  }
  
  .lb-logo {
    font-size: 28px;
  }
  
  .lb-main {
    padding: 12px;
  }
  
  .lb-container {
    padding: 16px;
  }
  
  .lb-header {
    margin-bottom: 16px;
  }
  
  .lb-title {
    font-size: 24px;
  }
  
  .lb-content {
    max-height: 300px;
    min-height: 250px;
  }
}
`,kf="https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/Shop.php";function mh(){const o=We(),[u,p]=m.useState(""),[c,x]=m.useState(0),[g,y]=m.useState(!1),[k,v]=m.useState({item1:0,item2:0,item3:0}),h=[{id:1,name:"Crimson Avatar",description:"Unlock the crimson avatar!",price:100,avatarClass:"avatar2",itemKey:"item1"},{id:2,name:"Azure Avatar",description:"Unlock the azure avatar!",price:100,avatarClass:"avatar3",itemKey:"item2"},{id:3,name:"Forest Avatar",description:"Unlock the forest avatar!",price:100,avatarClass:"avatar4",itemKey:"item3"}];m.useEffect(()=>{S(),N()},[]);const N=async()=>{try{const R=await fetch(kf,{method:"GET",credentials:"include"});if(R.ok){const X=await R.json();X.item1!==void 0&&v({item1:X.item1||0,item2:X.item2||0,item3:X.item3||0})}}catch(R){console.error("Error fetching purchased items:",R)}},S=async()=>{try{const R=await fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/balance.php",{method:"POST",credentials:"include",headers:{"Content-Type":"application/json"}});if(R.ok){const X=await R.json();X.ok&&x(X.balance)}}catch(R){console.error("Error fetching balance:",R)}},U=(R,X=!1)=>{p(R),setTimeout(()=>p(""),3e3)},q=async R=>{if(!g){if(c<R.price){U(`Insufficient balance! You need $${R.price} but only have $${c}`,!0);return}y(!0);try{const X=await fetch(kf,{method:"POST",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({itemID:R.id})}),J=await X.json();if(X.ok&&!J.error){const ne=c-R.price;x(ne),v(F=>({...F,[R.itemKey]:1})),U(`Successfully purchased ${R.name}!`,!1)}else U(J.error||J.message||"Purchase failed. Please try again.",!0)}catch(X){console.error("Purchase error:",X),U("Network error. Please try again.",!0)}finally{y(!1)}}},V=[{label:"Profile",action:()=>o("/UserProfile")},{label:"Games",action:()=>o("/LandingPage")},{label:"Leaderboard",action:()=>o("/Leaderboard")},{label:"Logout",action:()=>o("/")}],G=V.filter(R=>R.label!=="Logout"),C=V.find(R=>R.label==="Logout");return l.jsxs("div",{className:"pk-screen",children:[l.jsx("style",{children:gh}),l.jsxs("nav",{className:"pk-side",children:[l.jsxs("h1",{className:"pk-brand",children:["GAMBLERS",l.jsx("br",{}),"PARADISE"]}),l.jsx("div",{className:"pk-logo",children:"♠♥♦♣"}),l.jsx("div",{className:"pk-stats",children:l.jsxs("div",{className:"pk-stat",children:[l.jsx("div",{className:"pk-stat-l",children:"Balance"}),l.jsxs("div",{className:"pk-stat-v",children:["$",c]})]})}),l.jsx("div",{className:"profile-nav",children:G.map(R=>l.jsx("button",{onClick:R.action,type:"button",children:R.label},R.label))}),C&&l.jsx("div",{className:"profile-nav pk-logout-container",children:l.jsx("button",{onClick:C.action,type:"button",children:C.label})})]}),l.jsx("div",{className:"pk-main",children:l.jsxs("div",{className:"pk-container",children:[l.jsx("div",{className:"pk-header",children:l.jsx("h2",{className:"pk-title",children:"Shop"})}),l.jsx("div",{className:"shop-items-container",children:h.map(R=>l.jsxs("div",{className:"shop-item-card",children:[l.jsx("div",{className:"item-image-container",children:l.jsx("div",{className:`profile-avatar-frame ${R.avatarClass}`})}),l.jsxs("div",{className:"item-info",children:[l.jsx("h3",{className:"item-name",children:R.name}),l.jsx("p",{className:"item-description",children:R.description}),l.jsxs("div",{className:"item-price",children:["$",R.price]})]}),l.jsx("div",{className:"item-actions",children:k[R.itemKey]===1?l.jsx("div",{className:"pk-status",style:{margin:0,fontSize:"14px"},children:"Already Purchased"}):l.jsx("button",{className:`pk-btn pk-primary ${c<R.price?"pk-disabled":""}`,onClick:()=>q(R),disabled:g||c<R.price,children:g?"Processing...":c<R.price?"Insufficient Funds":"Buy Now"})})]},R.id))}),u&&l.jsx("div",{className:`pk-status ${u.includes("Insufficient")||u.includes("failed")||u.includes("error")?"pk-error":""}`,children:u})]})})]})}const gh=`
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;900&display=swap');

*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Poppins',sans-serif;overflow-x:hidden}

.pk-screen{display:flex;min-height:100vh;background:linear-gradient(135deg,#1e1b4b 0%,#312e81 50%,#4c1d95 100%)}
.pk-side{width:280px;min-width:280px;background:rgba(0,0,0,.35);border-right:1px solid rgba(255,255,255,.15);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:30px 20px;color:#fff;gap:20px}
.pk-logout-container{margin-top:auto;width:100%}
.pk-brand{font-size:28px;font-weight:900;letter-spacing:1px;text-align:center;line-height:1.3;color:#a78bfa;text-shadow:0 0 16px rgba(167,139,250,.4)}
.pk-logo{font-size:42px;margin-top:10px;filter:drop-shadow(0 0 8px rgba(255,255,255,.3))}
.pk-main{flex:1;padding:20px;overflow-y:auto;background:radial-gradient(circle at center,rgba(139,92,246,.15) 0%,transparent 70%)}
.pk-container{max-width:1400px;margin:0 auto;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.15);border-radius:20px;padding:18px;box-shadow:0 12px 40px rgba(0,0,0,.3)}
.pk-header{margin-bottom:16px;text-align:center}
.pk-title{color:#fff;font-weight:900;letter-spacing:.5px;font-size:clamp(16px, 4vw, 24px)}
.pk-stats{display:flex;gap:12px;flex-wrap:wrap}
.pk-stat{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);padding:10px 16px;border-radius:12px;display:flex;flex-direction:column;align-items:center;min-width:100px}
.pk-stat-l{font-size:11px;color:rgba(255,255,255,.75);text-transform:uppercase;letter-spacing:1px;margin-bottom:4px}
.pk-stat-v{font-size:20px;color:#4ade80;font-weight:900;text-shadow:0 0 10px rgba(74,222,128,.5)}

.shop-items-container{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:20px;margin-bottom:20px}
.shop-item-card{background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.15);border-radius:16px;padding:20px;display:flex;flex-direction:column;gap:12px;transition:transform .2s,box-shadow .2s}
.shop-item-card:hover{transform:translateY(-4px);box-shadow:0 8px 24px rgba(0,0,0,.4)}
.item-image-container{width:100%;height:180px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.05);border-radius:12px;overflow:hidden}
.item-image{max-width:100%;max-height:100%;object-fit:contain}
.item-info{flex:1;display:flex;flex-direction:column;gap:8px}
.item-name{color:#fff;font-weight:900;font-size:18px;letter-spacing:.5px}
.item-description{color:rgba(255,255,255,.7);font-size:14px;line-height:1.4}
.item-price{color:#4ade80;font-size:24px;font-weight:900;text-shadow:0 0 10px rgba(74,222,128,.5)}
.item-actions{display:flex;gap:8px}

.pk-status{margin-top:12px;background:rgba(74,222,128,.18);color:#4ade80;border:1px solid rgba(74,222,128,.3);border-radius:12px;padding:10px;text-align:center;font-weight:800;font-size:clamp(12px, 2vw, 14px);word-wrap:break-word}
.pk-status.pk-error{background:rgba(239,68,68,.18);color:#ef4444;border-color:rgba(239,68,68,.3)}

.pk-actions,.shop-actions{margin-top:12px;display:flex;gap:10px;flex-wrap:wrap;justify-content:center;width:100%}
.pk-btn{padding:12px 20px;border:none;border-radius:12px;font-weight:900;letter-spacing:.5px;color:#fff;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3);transition:.15s;font-size:clamp(12px, 2vw, 16px);white-space:nowrap}
.pk-btn:hover{transform:translateY(-2px)}
.pk-btn:disabled,.pk-btn.pk-disabled{opacity:0.6;cursor:not-allowed}
.pk-primary{background:linear-gradient(135deg,#8b5cf6 0%,#7c3aed 100%)}
.pk-check{background:linear-gradient(135deg,#64748b 0%,#475569 100%)}
.pk-fold{background:linear-gradient(135deg,#ef4444 0%,#dc2626 100%)}

@media (max-width: 1024px){
  .pk-side{width:220px;min-width:220px;padding:26px 16px}
  .pk-brand{font-size:26px}
  .pk-logo{font-size:36px}
  .shop-items-container{grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px}
}

@media (max-width: 768px){
  .pk-screen{flex-direction:column;min-height:100vh}
  .pk-side{width:100%;min-width:100%;flex-direction:row;justify-content:space-between;padding:14px 20px;align-items:center}
  .pk-brand{font-size:20px;line-height:1.2}
  .pk-logo{font-size:28px;margin-top:0}
  .pk-main{padding:16px}
  .pk-container{padding:12px;border-radius:16px}
  .shop-items-container{grid-template-columns:1fr;gap:12px}
  .pk-btn{padding:10px 14px;font-size:13px}
  .pk-stat{padding:8px 12px;min-width:80px}
  .pk-stat-v{font-size:18px}
  .pk-logout-container{margin-top:0;width:auto}
}

@media (max-width: 480px){
  .pk-screen{min-height:100vh}
  .pk-side{padding:12px 16px}
  .pk-brand{font-size:18px}
  .pk-logo{font-size:24px}
  .pk-main{padding:12px}
  .pk-container{padding:10px}
  .shop-item-card{padding:16px}
  .item-image-container{height:150px}
  .item-name{font-size:16px}
  .item-description{font-size:13px}
  .item-price{font-size:20px}
  .pk-stat{padding:6px 10px;min-width:70px}
  .pk-stat-l{font-size:9px}
  .pk-stat-v{font-size:16px}
  .pk-btn{padding:8px 12px;font-size:12px}
}
`,xh=""+new URL("ad10-Do2D8NzB.mp4",import.meta.url).href,hh=""+new URL("ad30-Cqeqmrbe.mp4",import.meta.url).href,bh=""+new URL("ad60-Cpr3r_9c.mp4",import.meta.url).href,vh=()=>{const[o,u]=m.useState(0),[p,c]=m.useState(null),[x,g]=m.useState(!1),[y,k]=m.useState(0),[v,h]=m.useState(0),N=m.useRef(null),S=We(),U=async()=>{try{const R=await(await fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/balance.php",{method:"POST",credentials:"include"})).json();R.ok&&u(R.balance)}catch(C){console.error("Balance fetch failed:",C)}};m.useEffect(()=>{U()},[]);const q=C=>{c({10:xh,30:hh,60:bh}[C]),k(C),h(C),g(!0)};m.useEffect(()=>{if(x&&v>0){const C=setTimeout(()=>h(v-1),1e3);return()=>clearTimeout(C)}},[x,v]);const V=async()=>{g(!1);const R={10:10,30:50,60:100}[y]||0;try{await fetch("https://cattle.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/alamintu/WatchAd.php",{method:"POST",credentials:"include",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:`duration=${y}&reward=${R}`})}catch(X){console.error("WatchAd.php request failed:",X)}u(X=>X+R),c(null)},G=()=>{if(!N.current||!x)return;const C=N.current.currentTime,R=y-v;v>0&&C>R&&(N.current.currentTime=R)};return l.jsxs("div",{className:"wa-screen",children:[l.jsxs("div",{className:"wa-side",children:[l.jsxs("h1",{className:"wa-brand",children:["GAMBLERS",l.jsx("br",{}),"PARADISE"]}),l.jsx("div",{className:"wa-logo",children:"🎥"}),l.jsxs("div",{className:"wa-balance",children:[l.jsx("div",{className:"wa-balance-label",children:"BALANCE"}),l.jsxs("div",{className:"wa-balance-value",children:["$",o]})]})]}),l.jsx("div",{className:"wa-main",children:l.jsxs("div",{className:"wa-container",children:[l.jsx("h2",{className:"wa-title",children:"WATCH ADS • EARN REWARDS"}),x?l.jsxs("div",{className:"wa-video-box",children:[l.jsx("video",{ref:N,src:p,autoPlay:!0,onEnded:V,onTimeUpdate:G,disablePictureInPicture:!0,controls:!1,className:"wa-video-player"}),l.jsxs("div",{className:"wa-timer",children:["⏳ Watching Ad... ",v,"s left"]})]}):l.jsxs("div",{className:"wa-buttons",children:[l.jsx("button",{onClick:()=>q(10),className:"wa-btn short",children:"10 sec (+10)"}),l.jsx("button",{onClick:()=>q(30),className:"wa-btn medium",children:"30 sec (+50)"}),l.jsx("button",{onClick:()=>q(60),className:"wa-btn long",children:"60 sec (+100)"})]}),l.jsx("button",{className:"wa-back",onClick:()=>S("/UserProfile"),children:"← Back"})]})})]})};function yh(){return l.jsx(zx,{children:l.jsxs(ax,{children:[l.jsx(et,{path:"/",element:l.jsx(Yx,{})}),l.jsx(et,{path:"/register",element:l.jsx(Lx,{})}),l.jsx(et,{path:"/login",element:l.jsx(Bx,{})}),l.jsx(et,{path:"/LandingPage",element:l.jsx(Zx,{})}),l.jsx(et,{path:"/UserProfile",element:l.jsx(Jx,{})}),l.jsx(et,{path:"/EditProfile",element:l.jsx(Fx,{})}),l.jsx(et,{path:"/forgot-password-otp",element:l.jsx(Wx,{})}),l.jsx(et,{path:"/reset-password",element:l.jsx(Px,{})}),l.jsx(et,{path:"/UserStats",element:l.jsx(eh,{})}),l.jsx(et,{path:"/Slots",element:l.jsx(ah,{})}),l.jsx(et,{path:"/Dice",element:l.jsx(nh,{})}),l.jsx(et,{path:"/BlackJ",element:l.jsx(ih,{})}),l.jsx(et,{path:"/Roulette",element:l.jsx(rh,{})}),l.jsx(et,{path:"/Poker",element:l.jsx(uh,{})}),l.jsx(et,{path:"/Leaderboard",element:l.jsx(ph,{})}),l.jsx(et,{path:"/Shop",element:l.jsx(mh,{})}),l.jsx(et,{path:"/WatchAd",element:l.jsx(vh,{})})]})})}pg.createRoot(document.getElementById("root")).render(l.jsx(m.StrictMode,{children:l.jsx(yh,{})}));
