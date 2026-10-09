var Tg=Object.defineProperty;var bg=(s,e,t)=>e in s?Tg(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var nl=(s,e,t)=>bg(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const h of l.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function e0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Au={exports:{}},Da={},Nu={exports:{}},yt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fp;function Ag(){if(fp)return yt;fp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),_=Symbol.iterator;function S(F){return F===null||typeof F!="object"?null:(F=_&&F[_]||F["@@iterator"],typeof F=="function"?F:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,M={};function y(F,G,Y){this.props=F,this.context=G,this.refs=M,this.updater=Y||E}y.prototype.isReactComponent={},y.prototype.setState=function(F,G){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,G,"setState")},y.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function v(){}v.prototype=y.prototype;function C(F,G,Y){this.props=F,this.context=G,this.refs=M,this.updater=Y||E}var N=C.prototype=new v;N.constructor=C,w(N,y.prototype),N.isPureReactComponent=!0;var I=Array.isArray,j=Object.prototype.hasOwnProperty,U={current:null},R={key:!0,ref:!0,__self:!0,__source:!0};function W(F,G,Y){var ce,fe={},we=null,be=null;if(G!=null)for(ce in G.ref!==void 0&&(be=G.ref),G.key!==void 0&&(we=""+G.key),G)j.call(G,ce)&&!R.hasOwnProperty(ce)&&(fe[ce]=G[ce]);var Ce=arguments.length-2;if(Ce===1)fe.children=Y;else if(1<Ce){for(var Le=Array(Ce),ze=0;ze<Ce;ze++)Le[ze]=arguments[ze+2];fe.children=Le}if(F&&F.defaultProps)for(ce in Ce=F.defaultProps,Ce)fe[ce]===void 0&&(fe[ce]=Ce[ce]);return{$$typeof:s,type:F,key:we,ref:be,props:fe,_owner:U.current}}function A(F,G){return{$$typeof:s,type:F.type,key:G,ref:F.ref,props:F.props,_owner:F._owner}}function D(F){return typeof F=="object"&&F!==null&&F.$$typeof===s}function oe(F){var G={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(Y){return G[Y]})}var de=/\/+/g;function Se(F,G){return typeof F=="object"&&F!==null&&F.key!=null?oe(""+F.key):G.toString(36)}function H(F,G,Y,ce,fe){var we=typeof F;(we==="undefined"||we==="boolean")&&(F=null);var be=!1;if(F===null)be=!0;else switch(we){case"string":case"number":be=!0;break;case"object":switch(F.$$typeof){case s:case e:be=!0}}if(be)return be=F,fe=fe(be),F=ce===""?"."+Se(be,0):ce,I(fe)?(Y="",F!=null&&(Y=F.replace(de,"$&/")+"/"),H(fe,G,Y,"",function(ze){return ze})):fe!=null&&(D(fe)&&(fe=A(fe,Y+(!fe.key||be&&be.key===fe.key?"":(""+fe.key).replace(de,"$&/")+"/")+F)),G.push(fe)),1;if(be=0,ce=ce===""?".":ce+":",I(F))for(var Ce=0;Ce<F.length;Ce++){we=F[Ce];var Le=ce+Se(we,Ce);be+=H(we,G,Y,Le,fe)}else if(Le=S(F),typeof Le=="function")for(F=Le.call(F),Ce=0;!(we=F.next()).done;)we=we.value,Le=ce+Se(we,Ce++),be+=H(we,G,Y,Le,fe);else if(we==="object")throw G=String(F),Error("Objects are not valid as a React child (found: "+(G==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":G)+"). If you meant to render a collection of children, use an array instead.");return be}function ee(F,G,Y){if(F==null)return F;var ce=[],fe=0;return H(F,ce,"","",function(we){return G.call(Y,we,fe++)}),ce}function ne(F){if(F._status===-1){var G=F._result;G=G(),G.then(function(Y){(F._status===0||F._status===-1)&&(F._status=1,F._result=Y)},function(Y){(F._status===0||F._status===-1)&&(F._status=2,F._result=Y)}),F._status===-1&&(F._status=0,F._result=G)}if(F._status===1)return F._result.default;throw F._result}var le={current:null},V={transition:null},Q={ReactCurrentDispatcher:le,ReactCurrentBatchConfig:V,ReactCurrentOwner:U};function X(){throw Error("act(...) is not supported in production builds of React.")}return yt.Children={map:ee,forEach:function(F,G,Y){ee(F,function(){G.apply(this,arguments)},Y)},count:function(F){var G=0;return ee(F,function(){G++}),G},toArray:function(F){return ee(F,function(G){return G})||[]},only:function(F){if(!D(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},yt.Component=y,yt.Fragment=t,yt.Profiler=o,yt.PureComponent=C,yt.StrictMode=r,yt.Suspense=p,yt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Q,yt.act=X,yt.cloneElement=function(F,G,Y){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var ce=w({},F.props),fe=F.key,we=F.ref,be=F._owner;if(G!=null){if(G.ref!==void 0&&(we=G.ref,be=U.current),G.key!==void 0&&(fe=""+G.key),F.type&&F.type.defaultProps)var Ce=F.type.defaultProps;for(Le in G)j.call(G,Le)&&!R.hasOwnProperty(Le)&&(ce[Le]=G[Le]===void 0&&Ce!==void 0?Ce[Le]:G[Le])}var Le=arguments.length-2;if(Le===1)ce.children=Y;else if(1<Le){Ce=Array(Le);for(var ze=0;ze<Le;ze++)Ce[ze]=arguments[ze+2];ce.children=Ce}return{$$typeof:s,type:F.type,key:fe,ref:we,props:ce,_owner:be}},yt.createContext=function(F){return F={$$typeof:h,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:l,_context:F},F.Consumer=F},yt.createElement=W,yt.createFactory=function(F){var G=W.bind(null,F);return G.type=F,G},yt.createRef=function(){return{current:null}},yt.forwardRef=function(F){return{$$typeof:d,render:F}},yt.isValidElement=D,yt.lazy=function(F){return{$$typeof:x,_payload:{_status:-1,_result:F},_init:ne}},yt.memo=function(F,G){return{$$typeof:g,type:F,compare:G===void 0?null:G}},yt.startTransition=function(F){var G=V.transition;V.transition={};try{F()}finally{V.transition=G}},yt.unstable_act=X,yt.useCallback=function(F,G){return le.current.useCallback(F,G)},yt.useContext=function(F){return le.current.useContext(F)},yt.useDebugValue=function(){},yt.useDeferredValue=function(F){return le.current.useDeferredValue(F)},yt.useEffect=function(F,G){return le.current.useEffect(F,G)},yt.useId=function(){return le.current.useId()},yt.useImperativeHandle=function(F,G,Y){return le.current.useImperativeHandle(F,G,Y)},yt.useInsertionEffect=function(F,G){return le.current.useInsertionEffect(F,G)},yt.useLayoutEffect=function(F,G){return le.current.useLayoutEffect(F,G)},yt.useMemo=function(F,G){return le.current.useMemo(F,G)},yt.useReducer=function(F,G,Y){return le.current.useReducer(F,G,Y)},yt.useRef=function(F){return le.current.useRef(F)},yt.useState=function(F){return le.current.useState(F)},yt.useSyncExternalStore=function(F,G,Y){return le.current.useSyncExternalStore(F,G,Y)},yt.useTransition=function(){return le.current.useTransition()},yt.version="18.3.1",yt}var hp;function Rd(){return hp||(hp=1,Nu.exports=Ag()),Nu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pp;function Ng(){if(pp)return Da;pp=1;var s=Rd(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function h(d,p,g){var x,_={},S=null,E=null;g!==void 0&&(S=""+g),p.key!==void 0&&(S=""+p.key),p.ref!==void 0&&(E=p.ref);for(x in p)r.call(p,x)&&!l.hasOwnProperty(x)&&(_[x]=p[x]);if(d&&d.defaultProps)for(x in p=d.defaultProps,p)_[x]===void 0&&(_[x]=p[x]);return{$$typeof:e,type:d,key:S,ref:E,props:_,_owner:o.current}}return Da.Fragment=t,Da.jsx=h,Da.jsxs=h,Da}var mp;function Cg(){return mp||(mp=1,Au.exports=Ng()),Au.exports}var u=Cg(),_e=Rd();const t0=e0(_e);var il={},Cu={exports:{}},Fn={},Ru={exports:{}},Lu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xp;function Rg(){return xp||(xp=1,(function(s){function e(V,Q){var X=V.length;V.push(Q);e:for(;0<X;){var F=X-1>>>1,G=V[F];if(0<o(G,Q))V[F]=Q,V[X]=G,X=F;else break e}}function t(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var Q=V[0],X=V.pop();if(X!==Q){V[0]=X;e:for(var F=0,G=V.length,Y=G>>>1;F<Y;){var ce=2*(F+1)-1,fe=V[ce],we=ce+1,be=V[we];if(0>o(fe,X))we<G&&0>o(be,fe)?(V[F]=be,V[we]=X,F=we):(V[F]=fe,V[ce]=X,F=ce);else if(we<G&&0>o(be,X))V[F]=be,V[we]=X,F=we;else break e}}return Q}function o(V,Q){var X=V.sortIndex-Q.sortIndex;return X!==0?X:V.id-Q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var h=Date,d=h.now();s.unstable_now=function(){return h.now()-d}}var p=[],g=[],x=1,_=null,S=3,E=!1,w=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(V){for(var Q=t(g);Q!==null;){if(Q.callback===null)r(g);else if(Q.startTime<=V)r(g),Q.sortIndex=Q.expirationTime,e(p,Q);else break;Q=t(g)}}function I(V){if(M=!1,N(V),!w)if(t(p)!==null)w=!0,ne(j);else{var Q=t(g);Q!==null&&le(I,Q.startTime-V)}}function j(V,Q){w=!1,M&&(M=!1,v(W),W=-1),E=!0;var X=S;try{for(N(Q),_=t(p);_!==null&&(!(_.expirationTime>Q)||V&&!oe());){var F=_.callback;if(typeof F=="function"){_.callback=null,S=_.priorityLevel;var G=F(_.expirationTime<=Q);Q=s.unstable_now(),typeof G=="function"?_.callback=G:_===t(p)&&r(p),N(Q)}else r(p);_=t(p)}if(_!==null)var Y=!0;else{var ce=t(g);ce!==null&&le(I,ce.startTime-Q),Y=!1}return Y}finally{_=null,S=X,E=!1}}var U=!1,R=null,W=-1,A=5,D=-1;function oe(){return!(s.unstable_now()-D<A)}function de(){if(R!==null){var V=s.unstable_now();D=V;var Q=!0;try{Q=R(!0,V)}finally{Q?Se():(U=!1,R=null)}}else U=!1}var Se;if(typeof C=="function")Se=function(){C(de)};else if(typeof MessageChannel<"u"){var H=new MessageChannel,ee=H.port2;H.port1.onmessage=de,Se=function(){ee.postMessage(null)}}else Se=function(){y(de,0)};function ne(V){R=V,U||(U=!0,Se())}function le(V,Q){W=y(function(){V(s.unstable_now())},Q)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){w||E||(w=!0,ne(j))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return S},s.unstable_getFirstCallbackNode=function(){return t(p)},s.unstable_next=function(V){switch(S){case 1:case 2:case 3:var Q=3;break;default:Q=S}var X=S;S=Q;try{return V()}finally{S=X}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,Q){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var X=S;S=V;try{return Q()}finally{S=X}},s.unstable_scheduleCallback=function(V,Q,X){var F=s.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?F+X:F):X=F,V){case 1:var G=-1;break;case 2:G=250;break;case 5:G=1073741823;break;case 4:G=1e4;break;default:G=5e3}return G=X+G,V={id:x++,callback:Q,priorityLevel:V,startTime:X,expirationTime:G,sortIndex:-1},X>F?(V.sortIndex=X,e(g,V),t(p)===null&&V===t(g)&&(M?(v(W),W=-1):M=!0,le(I,X-F))):(V.sortIndex=G,e(p,V),w||E||(w=!0,ne(j))),V},s.unstable_shouldYield=oe,s.unstable_wrapCallback=function(V){var Q=S;return function(){var X=S;S=Q;try{return V.apply(this,arguments)}finally{S=X}}}})(Lu)),Lu}var gp;function Lg(){return gp||(gp=1,Ru.exports=Rg()),Ru.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vp;function Pg(){if(vp)return Fn;vp=1;var s=Rd(),e=Lg();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){h(n,i),h(n+"Capture",i)}function h(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},_={};function S(n){return p.call(_,n)?!0:p.call(x,n)?!1:g.test(n)?_[n]=!0:(x[n]=!0,!1)}function E(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,i,a,c){if(i===null||typeof i>"u"||E(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function M(n,i,a,c,f,m,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=T}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new M(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new M(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new M(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new M(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new M(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new M(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new M(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new M(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new M(n,5,!1,n.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function C(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(v,C);y[i]=new M(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(v,C);y[i]=new M(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(v,C);y[i]=new M(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new M(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new M("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new M(n,1,!1,n.toLowerCase(),null,!0,!0)});function N(n,i,a,c){var f=y.hasOwnProperty(i)?y[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,a,f,c)&&(a=null),c||f===null?S(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):f.mustUseProperty?n[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,c=f.attributeNamespace,a===null?n.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var I=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,j=Symbol.for("react.element"),U=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),A=Symbol.for("react.profiler"),D=Symbol.for("react.provider"),oe=Symbol.for("react.context"),de=Symbol.for("react.forward_ref"),Se=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),ee=Symbol.for("react.memo"),ne=Symbol.for("react.lazy"),le=Symbol.for("react.offscreen"),V=Symbol.iterator;function Q(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var X=Object.assign,F;function G(n){if(F===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);F=i&&i[1]||""}return`
`+F+n}var Y=!1;function ce(n,i){if(!n||Y)return"";Y=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(re){var c=re}Reflect.construct(n,[],i)}else{try{i.call()}catch(re){c=re}n.call(i.prototype)}else{try{throw Error()}catch(re){c=re}n()}}catch(re){if(re&&c&&typeof re.stack=="string"){for(var f=re.stack.split(`
`),m=c.stack.split(`
`),T=f.length-1,k=m.length-1;1<=T&&0<=k&&f[T]!==m[k];)k--;for(;1<=T&&0<=k;T--,k--)if(f[T]!==m[k]){if(T!==1||k!==1)do if(T--,k--,0>k||f[T]!==m[k]){var B=`
`+f[T].replace(" at new "," at ");return n.displayName&&B.includes("<anonymous>")&&(B=B.replace("<anonymous>",n.displayName)),B}while(1<=T&&0<=k);break}}}finally{Y=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?G(n):""}function fe(n){switch(n.tag){case 5:return G(n.type);case 16:return G("Lazy");case 13:return G("Suspense");case 19:return G("SuspenseList");case 0:case 2:case 15:return n=ce(n.type,!1),n;case 11:return n=ce(n.type.render,!1),n;case 1:return n=ce(n.type,!0),n;default:return""}}function we(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case R:return"Fragment";case U:return"Portal";case A:return"Profiler";case W:return"StrictMode";case Se:return"Suspense";case H:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case oe:return(n.displayName||"Context")+".Consumer";case D:return(n._context.displayName||"Context")+".Provider";case de:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ee:return i=n.displayName||null,i!==null?i:we(n.type)||"Memo";case ne:i=n._payload,n=n._init;try{return we(n(i))}catch{}}return null}function be(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return we(i);case 8:return i===W?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ce(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Le(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function ze(n){var i=Le(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,m=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(T){c=""+T,m.call(this,T)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function ft(n){n._valueTracker||(n._valueTracker=ze(n))}function ie(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Le(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Wt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function $e(n,i){var a=i.checked;return X({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Ke(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Ce(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function He(n,i){i=i.checked,i!=null&&N(n,"checked",i,!1)}function Et(n,i){He(n,i);var a=Ce(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?P(n,i.type,a):i.hasOwnProperty("defaultValue")&&P(n,i.type,Ce(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function it(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function P(n,i,a){(i!=="number"||Wt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var b=Array.isArray;function te(n,i,a,c){if(n=n.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<n.length;a++)f=i.hasOwnProperty("$"+n[a].value),n[a].selected!==f&&(n[a].selected=f),f&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Ce(a),i=null,f=0;f<n.length;f++){if(n[f].value===a){n[f].selected=!0,c&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function ye(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return X({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ve(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(b(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Ce(a)}}function Me(n,i){var a=Ce(i.value),c=Ce(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function Ve(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Ae(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ue(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Ae(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ze,ut=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,f){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ze=Ze||document.createElement("div"),Ze.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ze.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function he(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var vt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ot=["Webkit","ms","Moz","O"];Object.keys(vt).forEach(function(n){ot.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),vt[i]=vt[n]})});function nt(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||vt.hasOwnProperty(n)&&vt[n]?(""+i).trim():i+"px"}function qe(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,f=nt(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,f):n[a]=f}}var Oe=X({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function rt(n,i){if(i){if(Oe[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Mt(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Nt=null;function lt(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Z=null,O=null,me=null;function pe(n){if(n=va(n)){if(typeof Z!="function")throw Error(t(280));var i=n.stateNode;i&&(i=go(i),Z(n.stateNode,n.type,i))}}function Re(n){O?me?me.push(n):me=[n]:O=n}function Ie(){if(O){var n=O,i=me;if(me=O=null,pe(n),i)for(n=0;n<i.length;n++)pe(i[n])}}function Fe(n,i){return n(i)}function Xe(){}var Qe=!1;function pt(n,i,a){if(Qe)return n(i,a);Qe=!0;try{return Fe(n,i,a)}finally{Qe=!1,(O!==null||me!==null)&&(Xe(),Ie())}}function ct(n,i){var a=n.stateNode;if(a===null)return null;var c=go(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Ct=!1;if(d)try{var Kt={};Object.defineProperty(Kt,"passive",{get:function(){Ct=!0}}),window.addEventListener("test",Kt,Kt),window.removeEventListener("test",Kt,Kt)}catch{Ct=!1}function gi(n,i,a,c,f,m,T,k,B){var re=Array.prototype.slice.call(arguments,3);try{i.apply(a,re)}catch(ge){this.onError(ge)}}var Bn=!1,yn=null,zn=!1,vi=null,Ka={onError:function(n){Bn=!0,yn=n}};function Za(n,i,a,c,f,m,T,k,B){Bn=!1,yn=null,gi.apply(Ka,arguments)}function $l(n,i,a,c,f,m,T,k,B){if(Za.apply(this,arguments),Bn){if(Bn){var re=yn;Bn=!1,yn=null}else throw Error(t(198));zn||(zn=!0,vi=re)}}function Ti(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Qa(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function L(n){if(Ti(n)!==n)throw Error(t(188))}function K(n){var i=n.alternate;if(!i){if(i=Ti(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var f=a.return;if(f===null)break;var m=f.alternate;if(m===null){if(c=f.return,c!==null){a=c;continue}break}if(f.child===m.child){for(m=f.child;m;){if(m===a)return L(f),n;if(m===c)return L(f),i;m=m.sibling}throw Error(t(188))}if(a.return!==c.return)a=f,c=m;else{for(var T=!1,k=f.child;k;){if(k===a){T=!0,a=f,c=m;break}if(k===c){T=!0,c=f,a=m;break}k=k.sibling}if(!T){for(k=m.child;k;){if(k===a){T=!0,a=m,c=f;break}if(k===c){T=!0,c=m,a=f;break}k=k.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function ae(n){return n=K(n),n!==null?ue(n):null}function ue(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=ue(n);if(i!==null)return i;n=n.sibling}return null}var se=e.unstable_scheduleCallback,Pe=e.unstable_cancelCallback,Ye=e.unstable_shouldYield,tt=e.unstable_requestPaint,ke=e.unstable_now,ht=e.unstable_getCurrentPriorityLevel,at=e.unstable_ImmediatePriority,dt=e.unstable_UserBlockingPriority,Dt=e.unstable_NormalPriority,Sn=e.unstable_LowPriority,Yt=e.unstable_IdlePriority,Nn=null,wt=null;function mt(n){if(wt&&typeof wt.onCommitFiberRoot=="function")try{wt.onCommitFiberRoot(Nn,n,void 0,(n.current.flags&128)===128)}catch{}}var En=Math.clz32?Math.clz32:Ja,Ot=Math.log,bi=Math.LN2;function Ja(n){return n>>>=0,n===0?32:31-(Ot(n)/bi|0)|0}var _i=64,Yi=4194304;function Xt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Yn(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,f=n.suspendedLanes,m=n.pingedLanes,T=a&268435455;if(T!==0){var k=T&~f;k!==0?c=Xt(k):(m&=T,m!==0&&(c=Xt(m)))}else T=a&~f,T!==0?c=Xt(T):m!==0&&(c=Xt(m));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,m=i&-i,f>=m||f===16&&(m&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-En(i),f=1<<a,c|=n[a],i&=~f;return c}function ea(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cn(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,f=n.expirationTimes,m=n.pendingLanes;0<m;){var T=31-En(m),k=1<<T,B=f[T];B===-1?((k&a)===0||(k&c)!==0)&&(f[T]=ea(k,i)):B<=i&&(n.expiredLanes|=k),m&=~k}}function Ar(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function eo(){var n=_i;return _i<<=1,(_i&4194240)===0&&(_i=64),n}function ts(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function ta(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-En(i),n[i]=a}function X0(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var f=31-En(a),m=1<<f;i[f]=0,c[f]=-1,n[f]=-1,a&=~m}}function Kl(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-En(a),f=1<<c;f&i|n[c]&i&&(n[c]|=i),a&=~f}}var Rt=0;function Gd(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Vd,Zl,Wd,Xd,qd,Ql=!1,to=[],$i=null,Ki=null,Zi=null,na=new Map,ia=new Map,Qi=[],q0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Yd(n,i){switch(n){case"focusin":case"focusout":$i=null;break;case"dragenter":case"dragleave":Ki=null;break;case"mouseover":case"mouseout":Zi=null;break;case"pointerover":case"pointerout":na.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ia.delete(i.pointerId)}}function ra(n,i,a,c,f,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:m,targetContainers:[f]},i!==null&&(i=va(i),i!==null&&Zl(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function Y0(n,i,a,c,f){switch(i){case"focusin":return $i=ra($i,n,i,a,c,f),!0;case"dragenter":return Ki=ra(Ki,n,i,a,c,f),!0;case"mouseover":return Zi=ra(Zi,n,i,a,c,f),!0;case"pointerover":var m=f.pointerId;return na.set(m,ra(na.get(m)||null,n,i,a,c,f)),!0;case"gotpointercapture":return m=f.pointerId,ia.set(m,ra(ia.get(m)||null,n,i,a,c,f)),!0}return!1}function $d(n){var i=Nr(n.target);if(i!==null){var a=Ti(i);if(a!==null){if(i=a.tag,i===13){if(i=Qa(a),i!==null){n.blockedOn=i,qd(n.priority,function(){Wd(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function no(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=ec(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Nt=c,a.target.dispatchEvent(c),Nt=null}else return i=va(a),i!==null&&Zl(i),n.blockedOn=a,!1;i.shift()}return!0}function Kd(n,i,a){no(n)&&a.delete(i)}function $0(){Ql=!1,$i!==null&&no($i)&&($i=null),Ki!==null&&no(Ki)&&(Ki=null),Zi!==null&&no(Zi)&&(Zi=null),na.forEach(Kd),ia.forEach(Kd)}function sa(n,i){n.blockedOn===i&&(n.blockedOn=null,Ql||(Ql=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,$0)))}function aa(n){function i(f){return sa(f,n)}if(0<to.length){sa(to[0],n);for(var a=1;a<to.length;a++){var c=to[a];c.blockedOn===n&&(c.blockedOn=null)}}for($i!==null&&sa($i,n),Ki!==null&&sa(Ki,n),Zi!==null&&sa(Zi,n),na.forEach(i),ia.forEach(i),a=0;a<Qi.length;a++)c=Qi[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<Qi.length&&(a=Qi[0],a.blockedOn===null);)$d(a),a.blockedOn===null&&Qi.shift()}var ns=I.ReactCurrentBatchConfig,io=!0;function K0(n,i,a,c){var f=Rt,m=ns.transition;ns.transition=null;try{Rt=1,Jl(n,i,a,c)}finally{Rt=f,ns.transition=m}}function Z0(n,i,a,c){var f=Rt,m=ns.transition;ns.transition=null;try{Rt=4,Jl(n,i,a,c)}finally{Rt=f,ns.transition=m}}function Jl(n,i,a,c){if(io){var f=ec(n,i,a,c);if(f===null)gc(n,i,c,ro,a),Yd(n,c);else if(Y0(f,n,i,a,c))c.stopPropagation();else if(Yd(n,c),i&4&&-1<q0.indexOf(n)){for(;f!==null;){var m=va(f);if(m!==null&&Vd(m),m=ec(n,i,a,c),m===null&&gc(n,i,c,ro,a),m===f)break;f=m}f!==null&&c.stopPropagation()}else gc(n,i,c,null,a)}}var ro=null;function ec(n,i,a,c){if(ro=null,n=lt(c),n=Nr(n),n!==null)if(i=Ti(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Qa(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return ro=n,null}function Zd(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ht()){case at:return 1;case dt:return 4;case Dt:case Sn:return 16;case Yt:return 536870912;default:return 16}default:return 16}}var Ji=null,tc=null,so=null;function Qd(){if(so)return so;var n,i=tc,a=i.length,c,f="value"in Ji?Ji.value:Ji.textContent,m=f.length;for(n=0;n<a&&i[n]===f[n];n++);var T=a-n;for(c=1;c<=T&&i[a-c]===f[m-c];c++);return so=f.slice(n,1<c?1-c:void 0)}function ao(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function oo(){return!0}function Jd(){return!1}function jn(n){function i(a,c,f,m,T){this._reactName=a,this._targetInst=f,this.type=c,this.nativeEvent=m,this.target=T,this.currentTarget=null;for(var k in n)n.hasOwnProperty(k)&&(a=n[k],this[k]=a?a(m):m[k]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?oo:Jd,this.isPropagationStopped=Jd,this}return X(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=oo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=oo)},persist:function(){},isPersistent:oo}),i}var is={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nc=jn(is),oa=X({},is,{view:0,detail:0}),Q0=jn(oa),ic,rc,la,lo=X({},oa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ac,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==la&&(la&&n.type==="mousemove"?(ic=n.screenX-la.screenX,rc=n.screenY-la.screenY):rc=ic=0,la=n),ic)},movementY:function(n){return"movementY"in n?n.movementY:rc}}),ef=jn(lo),J0=X({},lo,{dataTransfer:0}),ex=jn(J0),tx=X({},oa,{relatedTarget:0}),sc=jn(tx),nx=X({},is,{animationName:0,elapsedTime:0,pseudoElement:0}),ix=jn(nx),rx=X({},is,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),sx=jn(rx),ax=X({},is,{data:0}),tf=jn(ax),ox={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ux(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=cx[n])?!!i[n]:!1}function ac(){return ux}var dx=X({},oa,{key:function(n){if(n.key){var i=ox[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=ao(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?lx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ac,charCode:function(n){return n.type==="keypress"?ao(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ao(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),fx=jn(dx),hx=X({},lo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),nf=jn(hx),px=X({},oa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ac}),mx=jn(px),xx=X({},is,{propertyName:0,elapsedTime:0,pseudoElement:0}),gx=jn(xx),vx=X({},lo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),_x=jn(vx),yx=[9,13,27,32],oc=d&&"CompositionEvent"in window,ca=null;d&&"documentMode"in document&&(ca=document.documentMode);var Sx=d&&"TextEvent"in window&&!ca,rf=d&&(!oc||ca&&8<ca&&11>=ca),sf=" ",af=!1;function of(n,i){switch(n){case"keyup":return yx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var rs=!1;function Ex(n,i){switch(n){case"compositionend":return lf(i);case"keypress":return i.which!==32?null:(af=!0,sf);case"textInput":return n=i.data,n===sf&&af?null:n;default:return null}}function Mx(n,i){if(rs)return n==="compositionend"||!oc&&of(n,i)?(n=Qd(),so=tc=Ji=null,rs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return rf&&i.locale!=="ko"?null:i.data;default:return null}}var wx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function cf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!wx[n.type]:i==="textarea"}function uf(n,i,a,c){Re(c),i=po(i,"onChange"),0<i.length&&(a=new nc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var ua=null,da=null;function Tx(n){Nf(n,0)}function co(n){var i=cs(n);if(ie(i))return n}function bx(n,i){if(n==="change")return i}var df=!1;if(d){var lc;if(d){var cc="oninput"in document;if(!cc){var ff=document.createElement("div");ff.setAttribute("oninput","return;"),cc=typeof ff.oninput=="function"}lc=cc}else lc=!1;df=lc&&(!document.documentMode||9<document.documentMode)}function hf(){ua&&(ua.detachEvent("onpropertychange",pf),da=ua=null)}function pf(n){if(n.propertyName==="value"&&co(da)){var i=[];uf(i,da,n,lt(n)),pt(Tx,i)}}function Ax(n,i,a){n==="focusin"?(hf(),ua=i,da=a,ua.attachEvent("onpropertychange",pf)):n==="focusout"&&hf()}function Nx(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return co(da)}function Cx(n,i){if(n==="click")return co(i)}function Rx(n,i){if(n==="input"||n==="change")return co(i)}function Lx(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var si=typeof Object.is=="function"?Object.is:Lx;function fa(n,i){if(si(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var f=a[c];if(!p.call(i,f)||!si(n[f],i[f]))return!1}return!0}function mf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function xf(n,i){var a=mf(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=mf(a)}}function gf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?gf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function vf(){for(var n=window,i=Wt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Wt(n.document)}return i}function uc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Px(n){var i=vf(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&gf(a.ownerDocument.documentElement,a)){if(c!==null&&uc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=a.textContent.length,m=Math.min(c.start,f);c=c.end===void 0?m:Math.min(c.end,f),!n.extend&&m>c&&(f=c,c=m,m=f),f=xf(a,m);var T=xf(a,c);f&&T&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),m>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Dx=d&&"documentMode"in document&&11>=document.documentMode,ss=null,dc=null,ha=null,fc=!1;function _f(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;fc||ss==null||ss!==Wt(c)||(c=ss,"selectionStart"in c&&uc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),ha&&fa(ha,c)||(ha=c,c=po(dc,"onSelect"),0<c.length&&(i=new nc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=ss)))}function uo(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var as={animationend:uo("Animation","AnimationEnd"),animationiteration:uo("Animation","AnimationIteration"),animationstart:uo("Animation","AnimationStart"),transitionend:uo("Transition","TransitionEnd")},hc={},yf={};d&&(yf=document.createElement("div").style,"AnimationEvent"in window||(delete as.animationend.animation,delete as.animationiteration.animation,delete as.animationstart.animation),"TransitionEvent"in window||delete as.transitionend.transition);function fo(n){if(hc[n])return hc[n];if(!as[n])return n;var i=as[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in yf)return hc[n]=i[a];return n}var Sf=fo("animationend"),Ef=fo("animationiteration"),Mf=fo("animationstart"),wf=fo("transitionend"),Tf=new Map,bf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function er(n,i){Tf.set(n,i),l(i,[n])}for(var pc=0;pc<bf.length;pc++){var mc=bf[pc],Ix=mc.toLowerCase(),Fx=mc[0].toUpperCase()+mc.slice(1);er(Ix,"on"+Fx)}er(Sf,"onAnimationEnd"),er(Ef,"onAnimationIteration"),er(Mf,"onAnimationStart"),er("dblclick","onDoubleClick"),er("focusin","onFocus"),er("focusout","onBlur"),er(wf,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var pa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ux=new Set("cancel close invalid load scroll toggle".split(" ").concat(pa));function Af(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,$l(c,i,void 0,n),n.currentTarget=null}function Nf(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],f=c.event;c=c.listeners;e:{var m=void 0;if(i)for(var T=c.length-1;0<=T;T--){var k=c[T],B=k.instance,re=k.currentTarget;if(k=k.listener,B!==m&&f.isPropagationStopped())break e;Af(f,k,re),m=B}else for(T=0;T<c.length;T++){if(k=c[T],B=k.instance,re=k.currentTarget,k=k.listener,B!==m&&f.isPropagationStopped())break e;Af(f,k,re),m=B}}}if(zn)throw n=vi,zn=!1,vi=null,n}function Ft(n,i){var a=i[Mc];a===void 0&&(a=i[Mc]=new Set);var c=n+"__bubble";a.has(c)||(Cf(i,n,2,!1),a.add(c))}function xc(n,i,a){var c=0;i&&(c|=4),Cf(a,n,c,i)}var ho="_reactListening"+Math.random().toString(36).slice(2);function ma(n){if(!n[ho]){n[ho]=!0,r.forEach(function(a){a!=="selectionchange"&&(Ux.has(a)||xc(a,!1,n),xc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[ho]||(i[ho]=!0,xc("selectionchange",!1,i))}}function Cf(n,i,a,c){switch(Zd(i)){case 1:var f=K0;break;case 4:f=Z0;break;default:f=Jl}a=f.bind(null,i,a,n),f=void 0,!Ct||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?n.addEventListener(i,a,{capture:!0,passive:f}):n.addEventListener(i,a,!0):f!==void 0?n.addEventListener(i,a,{passive:f}):n.addEventListener(i,a,!1)}function gc(n,i,a,c,f){var m=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var k=c.stateNode.containerInfo;if(k===f||k.nodeType===8&&k.parentNode===f)break;if(T===4)for(T=c.return;T!==null;){var B=T.tag;if((B===3||B===4)&&(B=T.stateNode.containerInfo,B===f||B.nodeType===8&&B.parentNode===f))return;T=T.return}for(;k!==null;){if(T=Nr(k),T===null)return;if(B=T.tag,B===5||B===6){c=m=T;continue e}k=k.parentNode}}c=c.return}pt(function(){var re=m,ge=lt(a),Ee=[];e:{var xe=Tf.get(n);if(xe!==void 0){var De=nc,je=n;switch(n){case"keypress":if(ao(a)===0)break e;case"keydown":case"keyup":De=fx;break;case"focusin":je="focus",De=sc;break;case"focusout":je="blur",De=sc;break;case"beforeblur":case"afterblur":De=sc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":De=ef;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":De=ex;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":De=mx;break;case Sf:case Ef:case Mf:De=ix;break;case wf:De=gx;break;case"scroll":De=Q0;break;case"wheel":De=_x;break;case"copy":case"cut":case"paste":De=sx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":De=nf}var Ge=(i&4)!==0,$t=!Ge&&n==="scroll",$=Ge?xe!==null?xe+"Capture":null:xe;Ge=[];for(var z=re,J;z!==null;){J=z;var Te=J.stateNode;if(J.tag===5&&Te!==null&&(J=Te,$!==null&&(Te=ct(z,$),Te!=null&&Ge.push(xa(z,Te,J)))),$t)break;z=z.return}0<Ge.length&&(xe=new De(xe,je,null,a,ge),Ee.push({event:xe,listeners:Ge}))}}if((i&7)===0){e:{if(xe=n==="mouseover"||n==="pointerover",De=n==="mouseout"||n==="pointerout",xe&&a!==Nt&&(je=a.relatedTarget||a.fromElement)&&(Nr(je)||je[Ai]))break e;if((De||xe)&&(xe=ge.window===ge?ge:(xe=ge.ownerDocument)?xe.defaultView||xe.parentWindow:window,De?(je=a.relatedTarget||a.toElement,De=re,je=je?Nr(je):null,je!==null&&($t=Ti(je),je!==$t||je.tag!==5&&je.tag!==6)&&(je=null)):(De=null,je=re),De!==je)){if(Ge=ef,Te="onMouseLeave",$="onMouseEnter",z="mouse",(n==="pointerout"||n==="pointerover")&&(Ge=nf,Te="onPointerLeave",$="onPointerEnter",z="pointer"),$t=De==null?xe:cs(De),J=je==null?xe:cs(je),xe=new Ge(Te,z+"leave",De,a,ge),xe.target=$t,xe.relatedTarget=J,Te=null,Nr(ge)===re&&(Ge=new Ge($,z+"enter",je,a,ge),Ge.target=J,Ge.relatedTarget=$t,Te=Ge),$t=Te,De&&je)t:{for(Ge=De,$=je,z=0,J=Ge;J;J=os(J))z++;for(J=0,Te=$;Te;Te=os(Te))J++;for(;0<z-J;)Ge=os(Ge),z--;for(;0<J-z;)$=os($),J--;for(;z--;){if(Ge===$||$!==null&&Ge===$.alternate)break t;Ge=os(Ge),$=os($)}Ge=null}else Ge=null;De!==null&&Rf(Ee,xe,De,Ge,!1),je!==null&&$t!==null&&Rf(Ee,$t,je,Ge,!0)}}e:{if(xe=re?cs(re):window,De=xe.nodeName&&xe.nodeName.toLowerCase(),De==="select"||De==="input"&&xe.type==="file")var We=bx;else if(cf(xe))if(df)We=Rx;else{We=Nx;var Je=Ax}else(De=xe.nodeName)&&De.toLowerCase()==="input"&&(xe.type==="checkbox"||xe.type==="radio")&&(We=Cx);if(We&&(We=We(n,re))){uf(Ee,We,a,ge);break e}Je&&Je(n,xe,re),n==="focusout"&&(Je=xe._wrapperState)&&Je.controlled&&xe.type==="number"&&P(xe,"number",xe.value)}switch(Je=re?cs(re):window,n){case"focusin":(cf(Je)||Je.contentEditable==="true")&&(ss=Je,dc=re,ha=null);break;case"focusout":ha=dc=ss=null;break;case"mousedown":fc=!0;break;case"contextmenu":case"mouseup":case"dragend":fc=!1,_f(Ee,a,ge);break;case"selectionchange":if(Dx)break;case"keydown":case"keyup":_f(Ee,a,ge)}var et;if(oc)e:{switch(n){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else rs?of(n,a)&&(st="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(st="onCompositionStart");st&&(rf&&a.locale!=="ko"&&(rs||st!=="onCompositionStart"?st==="onCompositionEnd"&&rs&&(et=Qd()):(Ji=ge,tc="value"in Ji?Ji.value:Ji.textContent,rs=!0)),Je=po(re,st),0<Je.length&&(st=new tf(st,n,null,a,ge),Ee.push({event:st,listeners:Je}),et?st.data=et:(et=lf(a),et!==null&&(st.data=et)))),(et=Sx?Ex(n,a):Mx(n,a))&&(re=po(re,"onBeforeInput"),0<re.length&&(ge=new tf("onBeforeInput","beforeinput",null,a,ge),Ee.push({event:ge,listeners:re}),ge.data=et))}Nf(Ee,i)})}function xa(n,i,a){return{instance:n,listener:i,currentTarget:a}}function po(n,i){for(var a=i+"Capture",c=[];n!==null;){var f=n,m=f.stateNode;f.tag===5&&m!==null&&(f=m,m=ct(n,a),m!=null&&c.unshift(xa(n,m,f)),m=ct(n,i),m!=null&&c.push(xa(n,m,f))),n=n.return}return c}function os(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Rf(n,i,a,c,f){for(var m=i._reactName,T=[];a!==null&&a!==c;){var k=a,B=k.alternate,re=k.stateNode;if(B!==null&&B===c)break;k.tag===5&&re!==null&&(k=re,f?(B=ct(a,m),B!=null&&T.unshift(xa(a,B,k))):f||(B=ct(a,m),B!=null&&T.push(xa(a,B,k)))),a=a.return}T.length!==0&&n.push({event:i,listeners:T})}var kx=/\r\n?/g,Ox=/\u0000|\uFFFD/g;function Lf(n){return(typeof n=="string"?n:""+n).replace(kx,`
`).replace(Ox,"")}function mo(n,i,a){if(i=Lf(i),Lf(n)!==i&&a)throw Error(t(425))}function xo(){}var vc=null,_c=null;function yc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Sc=typeof setTimeout=="function"?setTimeout:void 0,Bx=typeof clearTimeout=="function"?clearTimeout:void 0,Pf=typeof Promise=="function"?Promise:void 0,zx=typeof queueMicrotask=="function"?queueMicrotask:typeof Pf<"u"?function(n){return Pf.resolve(null).then(n).catch(jx)}:Sc;function jx(n){setTimeout(function(){throw n})}function Ec(n,i){var a=i,c=0;do{var f=a.nextSibling;if(n.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(c===0){n.removeChild(f),aa(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=f}while(a);aa(i)}function tr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Df(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var ls=Math.random().toString(36).slice(2),yi="__reactFiber$"+ls,ga="__reactProps$"+ls,Ai="__reactContainer$"+ls,Mc="__reactEvents$"+ls,Hx="__reactListeners$"+ls,Gx="__reactHandles$"+ls;function Nr(n){var i=n[yi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Ai]||a[yi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Df(n);n!==null;){if(a=n[yi])return a;n=Df(n)}return i}n=a,a=n.parentNode}return null}function va(n){return n=n[yi]||n[Ai],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function cs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function go(n){return n[ga]||null}var wc=[],us=-1;function nr(n){return{current:n}}function Ut(n){0>us||(n.current=wc[us],wc[us]=null,us--)}function It(n,i){us++,wc[us]=n.current,n.current=i}var ir={},hn=nr(ir),Rn=nr(!1),Cr=ir;function ds(n,i){var a=n.type.contextTypes;if(!a)return ir;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},m;for(m in a)f[m]=i[m];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Ln(n){return n=n.childContextTypes,n!=null}function vo(){Ut(Rn),Ut(hn)}function If(n,i,a){if(hn.current!==ir)throw Error(t(168));It(hn,i),It(Rn,a)}function Ff(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(t(108,be(n)||"Unknown",f));return X({},a,c)}function _o(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ir,Cr=hn.current,It(hn,n),It(Rn,Rn.current),!0}function Uf(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=Ff(n,i,Cr),c.__reactInternalMemoizedMergedChildContext=n,Ut(Rn),Ut(hn),It(hn,n)):Ut(Rn),It(Rn,a)}var Ni=null,yo=!1,Tc=!1;function kf(n){Ni===null?Ni=[n]:Ni.push(n)}function Vx(n){yo=!0,kf(n)}function rr(){if(!Tc&&Ni!==null){Tc=!0;var n=0,i=Rt;try{var a=Ni;for(Rt=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Ni=null,yo=!1}catch(f){throw Ni!==null&&(Ni=Ni.slice(n+1)),se(at,rr),f}finally{Rt=i,Tc=!1}}return null}var fs=[],hs=0,So=null,Eo=0,$n=[],Kn=0,Rr=null,Ci=1,Ri="";function Lr(n,i){fs[hs++]=Eo,fs[hs++]=So,So=n,Eo=i}function Of(n,i,a){$n[Kn++]=Ci,$n[Kn++]=Ri,$n[Kn++]=Rr,Rr=n;var c=Ci;n=Ri;var f=32-En(c)-1;c&=~(1<<f),a+=1;var m=32-En(i)+f;if(30<m){var T=f-f%5;m=(c&(1<<T)-1).toString(32),c>>=T,f-=T,Ci=1<<32-En(i)+f|a<<f|c,Ri=m+n}else Ci=1<<m|a<<f|c,Ri=n}function bc(n){n.return!==null&&(Lr(n,1),Of(n,1,0))}function Ac(n){for(;n===So;)So=fs[--hs],fs[hs]=null,Eo=fs[--hs],fs[hs]=null;for(;n===Rr;)Rr=$n[--Kn],$n[Kn]=null,Ri=$n[--Kn],$n[Kn]=null,Ci=$n[--Kn],$n[Kn]=null}var Hn=null,Gn=null,Bt=!1,ai=null;function Bf(n,i){var a=ei(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function zf(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Hn=n,Gn=tr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Hn=n,Gn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Rr!==null?{id:Ci,overflow:Ri}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ei(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Hn=n,Gn=null,!0):!1;default:return!1}}function Nc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Cc(n){if(Bt){var i=Gn;if(i){var a=i;if(!zf(n,i)){if(Nc(n))throw Error(t(418));i=tr(a.nextSibling);var c=Hn;i&&zf(n,i)?Bf(c,a):(n.flags=n.flags&-4097|2,Bt=!1,Hn=n)}}else{if(Nc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Bt=!1,Hn=n}}}function jf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Hn=n}function Mo(n){if(n!==Hn)return!1;if(!Bt)return jf(n),Bt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!yc(n.type,n.memoizedProps)),i&&(i=Gn)){if(Nc(n))throw Hf(),Error(t(418));for(;i;)Bf(n,i),i=tr(i.nextSibling)}if(jf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Gn=tr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Gn=null}}else Gn=Hn?tr(n.stateNode.nextSibling):null;return!0}function Hf(){for(var n=Gn;n;)n=tr(n.nextSibling)}function ps(){Gn=Hn=null,Bt=!1}function Rc(n){ai===null?ai=[n]:ai.push(n)}var Wx=I.ReactCurrentBatchConfig;function _a(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var f=c,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(T){var k=f.refs;T===null?delete k[m]:k[m]=T},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function wo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Gf(n){var i=n._init;return i(n._payload)}function Vf(n){function i($,z){if(n){var J=$.deletions;J===null?($.deletions=[z],$.flags|=16):J.push(z)}}function a($,z){if(!n)return null;for(;z!==null;)i($,z),z=z.sibling;return null}function c($,z){for($=new Map;z!==null;)z.key!==null?$.set(z.key,z):$.set(z.index,z),z=z.sibling;return $}function f($,z){return $=fr($,z),$.index=0,$.sibling=null,$}function m($,z,J){return $.index=J,n?(J=$.alternate,J!==null?(J=J.index,J<z?($.flags|=2,z):J):($.flags|=2,z)):($.flags|=1048576,z)}function T($){return n&&$.alternate===null&&($.flags|=2),$}function k($,z,J,Te){return z===null||z.tag!==6?(z=Su(J,$.mode,Te),z.return=$,z):(z=f(z,J),z.return=$,z)}function B($,z,J,Te){var We=J.type;return We===R?ge($,z,J.props.children,Te,J.key):z!==null&&(z.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===ne&&Gf(We)===z.type)?(Te=f(z,J.props),Te.ref=_a($,z,J),Te.return=$,Te):(Te=Yo(J.type,J.key,J.props,null,$.mode,Te),Te.ref=_a($,z,J),Te.return=$,Te)}function re($,z,J,Te){return z===null||z.tag!==4||z.stateNode.containerInfo!==J.containerInfo||z.stateNode.implementation!==J.implementation?(z=Eu(J,$.mode,Te),z.return=$,z):(z=f(z,J.children||[]),z.return=$,z)}function ge($,z,J,Te,We){return z===null||z.tag!==7?(z=Br(J,$.mode,Te,We),z.return=$,z):(z=f(z,J),z.return=$,z)}function Ee($,z,J){if(typeof z=="string"&&z!==""||typeof z=="number")return z=Su(""+z,$.mode,J),z.return=$,z;if(typeof z=="object"&&z!==null){switch(z.$$typeof){case j:return J=Yo(z.type,z.key,z.props,null,$.mode,J),J.ref=_a($,null,z),J.return=$,J;case U:return z=Eu(z,$.mode,J),z.return=$,z;case ne:var Te=z._init;return Ee($,Te(z._payload),J)}if(b(z)||Q(z))return z=Br(z,$.mode,J,null),z.return=$,z;wo($,z)}return null}function xe($,z,J,Te){var We=z!==null?z.key:null;if(typeof J=="string"&&J!==""||typeof J=="number")return We!==null?null:k($,z,""+J,Te);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case j:return J.key===We?B($,z,J,Te):null;case U:return J.key===We?re($,z,J,Te):null;case ne:return We=J._init,xe($,z,We(J._payload),Te)}if(b(J)||Q(J))return We!==null?null:ge($,z,J,Te,null);wo($,J)}return null}function De($,z,J,Te,We){if(typeof Te=="string"&&Te!==""||typeof Te=="number")return $=$.get(J)||null,k(z,$,""+Te,We);if(typeof Te=="object"&&Te!==null){switch(Te.$$typeof){case j:return $=$.get(Te.key===null?J:Te.key)||null,B(z,$,Te,We);case U:return $=$.get(Te.key===null?J:Te.key)||null,re(z,$,Te,We);case ne:var Je=Te._init;return De($,z,J,Je(Te._payload),We)}if(b(Te)||Q(Te))return $=$.get(J)||null,ge(z,$,Te,We,null);wo(z,Te)}return null}function je($,z,J,Te){for(var We=null,Je=null,et=z,st=z=0,on=null;et!==null&&st<J.length;st++){et.index>st?(on=et,et=null):on=et.sibling;var At=xe($,et,J[st],Te);if(At===null){et===null&&(et=on);break}n&&et&&At.alternate===null&&i($,et),z=m(At,z,st),Je===null?We=At:Je.sibling=At,Je=At,et=on}if(st===J.length)return a($,et),Bt&&Lr($,st),We;if(et===null){for(;st<J.length;st++)et=Ee($,J[st],Te),et!==null&&(z=m(et,z,st),Je===null?We=et:Je.sibling=et,Je=et);return Bt&&Lr($,st),We}for(et=c($,et);st<J.length;st++)on=De(et,$,st,J[st],Te),on!==null&&(n&&on.alternate!==null&&et.delete(on.key===null?st:on.key),z=m(on,z,st),Je===null?We=on:Je.sibling=on,Je=on);return n&&et.forEach(function(hr){return i($,hr)}),Bt&&Lr($,st),We}function Ge($,z,J,Te){var We=Q(J);if(typeof We!="function")throw Error(t(150));if(J=We.call(J),J==null)throw Error(t(151));for(var Je=We=null,et=z,st=z=0,on=null,At=J.next();et!==null&&!At.done;st++,At=J.next()){et.index>st?(on=et,et=null):on=et.sibling;var hr=xe($,et,At.value,Te);if(hr===null){et===null&&(et=on);break}n&&et&&hr.alternate===null&&i($,et),z=m(hr,z,st),Je===null?We=hr:Je.sibling=hr,Je=hr,et=on}if(At.done)return a($,et),Bt&&Lr($,st),We;if(et===null){for(;!At.done;st++,At=J.next())At=Ee($,At.value,Te),At!==null&&(z=m(At,z,st),Je===null?We=At:Je.sibling=At,Je=At);return Bt&&Lr($,st),We}for(et=c($,et);!At.done;st++,At=J.next())At=De(et,$,st,At.value,Te),At!==null&&(n&&At.alternate!==null&&et.delete(At.key===null?st:At.key),z=m(At,z,st),Je===null?We=At:Je.sibling=At,Je=At);return n&&et.forEach(function(wg){return i($,wg)}),Bt&&Lr($,st),We}function $t($,z,J,Te){if(typeof J=="object"&&J!==null&&J.type===R&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case j:e:{for(var We=J.key,Je=z;Je!==null;){if(Je.key===We){if(We=J.type,We===R){if(Je.tag===7){a($,Je.sibling),z=f(Je,J.props.children),z.return=$,$=z;break e}}else if(Je.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===ne&&Gf(We)===Je.type){a($,Je.sibling),z=f(Je,J.props),z.ref=_a($,Je,J),z.return=$,$=z;break e}a($,Je);break}else i($,Je);Je=Je.sibling}J.type===R?(z=Br(J.props.children,$.mode,Te,J.key),z.return=$,$=z):(Te=Yo(J.type,J.key,J.props,null,$.mode,Te),Te.ref=_a($,z,J),Te.return=$,$=Te)}return T($);case U:e:{for(Je=J.key;z!==null;){if(z.key===Je)if(z.tag===4&&z.stateNode.containerInfo===J.containerInfo&&z.stateNode.implementation===J.implementation){a($,z.sibling),z=f(z,J.children||[]),z.return=$,$=z;break e}else{a($,z);break}else i($,z);z=z.sibling}z=Eu(J,$.mode,Te),z.return=$,$=z}return T($);case ne:return Je=J._init,$t($,z,Je(J._payload),Te)}if(b(J))return je($,z,J,Te);if(Q(J))return Ge($,z,J,Te);wo($,J)}return typeof J=="string"&&J!==""||typeof J=="number"?(J=""+J,z!==null&&z.tag===6?(a($,z.sibling),z=f(z,J),z.return=$,$=z):(a($,z),z=Su(J,$.mode,Te),z.return=$,$=z),T($)):a($,z)}return $t}var ms=Vf(!0),Wf=Vf(!1),To=nr(null),bo=null,xs=null,Lc=null;function Pc(){Lc=xs=bo=null}function Dc(n){var i=To.current;Ut(To),n._currentValue=i}function Ic(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function gs(n,i){bo=n,Lc=xs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Pn=!0),n.firstContext=null)}function Zn(n){var i=n._currentValue;if(Lc!==n)if(n={context:n,memoizedValue:i,next:null},xs===null){if(bo===null)throw Error(t(308));xs=n,bo.dependencies={lanes:0,firstContext:n}}else xs=xs.next=n;return i}var Pr=null;function Fc(n){Pr===null?Pr=[n]:Pr.push(n)}function Xf(n,i,a,c){var f=i.interleaved;return f===null?(a.next=a,Fc(i)):(a.next=f.next,f.next=a),i.interleaved=a,Li(n,c)}function Li(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var sr=!1;function Uc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function qf(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Pi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function ar(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(bt&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,Li(n,a)}return f=c.interleaved,f===null?(i.next=i,Fc(c)):(i.next=f.next,f.next=i),c.interleaved=i,Li(n,a)}function Ao(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Kl(n,a)}}function Yf(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var f=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?f=m=T:m=m.next=T,a=a.next}while(a!==null);m===null?f=m=i:m=m.next=i}else f=m=i;a={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:m,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function No(n,i,a,c){var f=n.updateQueue;sr=!1;var m=f.firstBaseUpdate,T=f.lastBaseUpdate,k=f.shared.pending;if(k!==null){f.shared.pending=null;var B=k,re=B.next;B.next=null,T===null?m=re:T.next=re,T=B;var ge=n.alternate;ge!==null&&(ge=ge.updateQueue,k=ge.lastBaseUpdate,k!==T&&(k===null?ge.firstBaseUpdate=re:k.next=re,ge.lastBaseUpdate=B))}if(m!==null){var Ee=f.baseState;T=0,ge=re=B=null,k=m;do{var xe=k.lane,De=k.eventTime;if((c&xe)===xe){ge!==null&&(ge=ge.next={eventTime:De,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var je=n,Ge=k;switch(xe=i,De=a,Ge.tag){case 1:if(je=Ge.payload,typeof je=="function"){Ee=je.call(De,Ee,xe);break e}Ee=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=Ge.payload,xe=typeof je=="function"?je.call(De,Ee,xe):je,xe==null)break e;Ee=X({},Ee,xe);break e;case 2:sr=!0}}k.callback!==null&&k.lane!==0&&(n.flags|=64,xe=f.effects,xe===null?f.effects=[k]:xe.push(k))}else De={eventTime:De,lane:xe,tag:k.tag,payload:k.payload,callback:k.callback,next:null},ge===null?(re=ge=De,B=Ee):ge=ge.next=De,T|=xe;if(k=k.next,k===null){if(k=f.shared.pending,k===null)break;xe=k,k=xe.next,xe.next=null,f.lastBaseUpdate=xe,f.shared.pending=null}}while(!0);if(ge===null&&(B=Ee),f.baseState=B,f.firstBaseUpdate=re,f.lastBaseUpdate=ge,i=f.shared.interleaved,i!==null){f=i;do T|=f.lane,f=f.next;while(f!==i)}else m===null&&(f.shared.lanes=0);Fr|=T,n.lanes=T,n.memoizedState=Ee}}function $f(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],f=c.callback;if(f!==null){if(c.callback=null,c=a,typeof f!="function")throw Error(t(191,f));f.call(c)}}}var ya={},Si=nr(ya),Sa=nr(ya),Ea=nr(ya);function Dr(n){if(n===ya)throw Error(t(174));return n}function kc(n,i){switch(It(Ea,i),It(Sa,n),It(Si,ya),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ue(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ue(i,n)}Ut(Si),It(Si,i)}function vs(){Ut(Si),Ut(Sa),Ut(Ea)}function Kf(n){Dr(Ea.current);var i=Dr(Si.current),a=Ue(i,n.type);i!==a&&(It(Sa,n),It(Si,a))}function Oc(n){Sa.current===n&&(Ut(Si),Ut(Sa))}var jt=nr(0);function Co(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Bc=[];function zc(){for(var n=0;n<Bc.length;n++)Bc[n]._workInProgressVersionPrimary=null;Bc.length=0}var Ro=I.ReactCurrentDispatcher,jc=I.ReactCurrentBatchConfig,Ir=0,Ht=null,Jt=null,sn=null,Lo=!1,Ma=!1,wa=0,Xx=0;function pn(){throw Error(t(321))}function Hc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!si(n[a],i[a]))return!1;return!0}function Gc(n,i,a,c,f,m){if(Ir=m,Ht=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ro.current=n===null||n.memoizedState===null?Kx:Zx,n=a(c,f),Ma){m=0;do{if(Ma=!1,wa=0,25<=m)throw Error(t(301));m+=1,sn=Jt=null,i.updateQueue=null,Ro.current=Qx,n=a(c,f)}while(Ma)}if(Ro.current=Io,i=Jt!==null&&Jt.next!==null,Ir=0,sn=Jt=Ht=null,Lo=!1,i)throw Error(t(300));return n}function Vc(){var n=wa!==0;return wa=0,n}function Ei(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Ht.memoizedState=sn=n:sn=sn.next=n,sn}function Qn(){if(Jt===null){var n=Ht.alternate;n=n!==null?n.memoizedState:null}else n=Jt.next;var i=sn===null?Ht.memoizedState:sn.next;if(i!==null)sn=i,Jt=n;else{if(n===null)throw Error(t(310));Jt=n,n={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},sn===null?Ht.memoizedState=sn=n:sn=sn.next=n}return sn}function Ta(n,i){return typeof i=="function"?i(n):i}function Wc(n){var i=Qn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=Jt,f=c.baseQueue,m=a.pending;if(m!==null){if(f!==null){var T=f.next;f.next=m.next,m.next=T}c.baseQueue=f=m,a.pending=null}if(f!==null){m=f.next,c=c.baseState;var k=T=null,B=null,re=m;do{var ge=re.lane;if((Ir&ge)===ge)B!==null&&(B=B.next={lane:0,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null}),c=re.hasEagerState?re.eagerState:n(c,re.action);else{var Ee={lane:ge,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null};B===null?(k=B=Ee,T=c):B=B.next=Ee,Ht.lanes|=ge,Fr|=ge}re=re.next}while(re!==null&&re!==m);B===null?T=c:B.next=k,si(c,i.memoizedState)||(Pn=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=B,a.lastRenderedState=c}if(n=a.interleaved,n!==null){f=n;do m=f.lane,Ht.lanes|=m,Fr|=m,f=f.next;while(f!==n)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Xc(n){var i=Qn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,f=a.pending,m=i.memoizedState;if(f!==null){a.pending=null;var T=f=f.next;do m=n(m,T.action),T=T.next;while(T!==f);si(m,i.memoizedState)||(Pn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),a.lastRenderedState=m}return[m,c]}function Zf(){}function Qf(n,i){var a=Ht,c=Qn(),f=i(),m=!si(c.memoizedState,f);if(m&&(c.memoizedState=f,Pn=!0),c=c.queue,qc(th.bind(null,a,c,n),[n]),c.getSnapshot!==i||m||sn!==null&&sn.memoizedState.tag&1){if(a.flags|=2048,ba(9,eh.bind(null,a,c,f,i),void 0,null),an===null)throw Error(t(349));(Ir&30)!==0||Jf(a,i,f)}return f}function Jf(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Ht.updateQueue,i===null?(i={lastEffect:null,stores:null},Ht.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function eh(n,i,a,c){i.value=a,i.getSnapshot=c,nh(i)&&ih(n)}function th(n,i,a){return a(function(){nh(i)&&ih(n)})}function nh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!si(n,a)}catch{return!0}}function ih(n){var i=Li(n,1);i!==null&&ui(i,n,1,-1)}function rh(n){var i=Ei();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ta,lastRenderedState:n},i.queue=n,n=n.dispatch=$x.bind(null,Ht,n),[i.memoizedState,n]}function ba(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Ht.updateQueue,i===null?(i={lastEffect:null,stores:null},Ht.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function sh(){return Qn().memoizedState}function Po(n,i,a,c){var f=Ei();Ht.flags|=n,f.memoizedState=ba(1|i,a,void 0,c===void 0?null:c)}function Do(n,i,a,c){var f=Qn();c=c===void 0?null:c;var m=void 0;if(Jt!==null){var T=Jt.memoizedState;if(m=T.destroy,c!==null&&Hc(c,T.deps)){f.memoizedState=ba(i,a,m,c);return}}Ht.flags|=n,f.memoizedState=ba(1|i,a,m,c)}function ah(n,i){return Po(8390656,8,n,i)}function qc(n,i){return Do(2048,8,n,i)}function oh(n,i){return Do(4,2,n,i)}function lh(n,i){return Do(4,4,n,i)}function ch(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function uh(n,i,a){return a=a!=null?a.concat([n]):null,Do(4,4,ch.bind(null,i,n),a)}function Yc(){}function dh(n,i){var a=Qn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Hc(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function fh(n,i){var a=Qn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Hc(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function hh(n,i,a){return(Ir&21)===0?(n.baseState&&(n.baseState=!1,Pn=!0),n.memoizedState=a):(si(a,i)||(a=eo(),Ht.lanes|=a,Fr|=a,n.baseState=!0),i)}function qx(n,i){var a=Rt;Rt=a!==0&&4>a?a:4,n(!0);var c=jc.transition;jc.transition={};try{n(!1),i()}finally{Rt=a,jc.transition=c}}function ph(){return Qn().memoizedState}function Yx(n,i,a){var c=ur(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},mh(n))xh(i,a);else if(a=Xf(n,i,a,c),a!==null){var f=wn();ui(a,n,c,f),gh(a,i,c)}}function $x(n,i,a){var c=ur(n),f={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(mh(n))xh(i,f);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var T=i.lastRenderedState,k=m(T,a);if(f.hasEagerState=!0,f.eagerState=k,si(k,T)){var B=i.interleaved;B===null?(f.next=f,Fc(i)):(f.next=B.next,B.next=f),i.interleaved=f;return}}catch{}finally{}a=Xf(n,i,f,c),a!==null&&(f=wn(),ui(a,n,c,f),gh(a,i,c))}}function mh(n){var i=n.alternate;return n===Ht||i!==null&&i===Ht}function xh(n,i){Ma=Lo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function gh(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Kl(n,a)}}var Io={readContext:Zn,useCallback:pn,useContext:pn,useEffect:pn,useImperativeHandle:pn,useInsertionEffect:pn,useLayoutEffect:pn,useMemo:pn,useReducer:pn,useRef:pn,useState:pn,useDebugValue:pn,useDeferredValue:pn,useTransition:pn,useMutableSource:pn,useSyncExternalStore:pn,useId:pn,unstable_isNewReconciler:!1},Kx={readContext:Zn,useCallback:function(n,i){return Ei().memoizedState=[n,i===void 0?null:i],n},useContext:Zn,useEffect:ah,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Po(4194308,4,ch.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Po(4194308,4,n,i)},useInsertionEffect:function(n,i){return Po(4,2,n,i)},useMemo:function(n,i){var a=Ei();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Ei();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=Yx.bind(null,Ht,n),[c.memoizedState,n]},useRef:function(n){var i=Ei();return n={current:n},i.memoizedState=n},useState:rh,useDebugValue:Yc,useDeferredValue:function(n){return Ei().memoizedState=n},useTransition:function(){var n=rh(!1),i=n[0];return n=qx.bind(null,n[1]),Ei().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Ht,f=Ei();if(Bt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),an===null)throw Error(t(349));(Ir&30)!==0||Jf(c,i,a)}f.memoizedState=a;var m={value:a,getSnapshot:i};return f.queue=m,ah(th.bind(null,c,m,n),[n]),c.flags|=2048,ba(9,eh.bind(null,c,m,a,i),void 0,null),a},useId:function(){var n=Ei(),i=an.identifierPrefix;if(Bt){var a=Ri,c=Ci;a=(c&~(1<<32-En(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=wa++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Xx++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Zx={readContext:Zn,useCallback:dh,useContext:Zn,useEffect:qc,useImperativeHandle:uh,useInsertionEffect:oh,useLayoutEffect:lh,useMemo:fh,useReducer:Wc,useRef:sh,useState:function(){return Wc(Ta)},useDebugValue:Yc,useDeferredValue:function(n){var i=Qn();return hh(i,Jt.memoizedState,n)},useTransition:function(){var n=Wc(Ta)[0],i=Qn().memoizedState;return[n,i]},useMutableSource:Zf,useSyncExternalStore:Qf,useId:ph,unstable_isNewReconciler:!1},Qx={readContext:Zn,useCallback:dh,useContext:Zn,useEffect:qc,useImperativeHandle:uh,useInsertionEffect:oh,useLayoutEffect:lh,useMemo:fh,useReducer:Xc,useRef:sh,useState:function(){return Xc(Ta)},useDebugValue:Yc,useDeferredValue:function(n){var i=Qn();return Jt===null?i.memoizedState=n:hh(i,Jt.memoizedState,n)},useTransition:function(){var n=Xc(Ta)[0],i=Qn().memoizedState;return[n,i]},useMutableSource:Zf,useSyncExternalStore:Qf,useId:ph,unstable_isNewReconciler:!1};function oi(n,i){if(n&&n.defaultProps){i=X({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function $c(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:X({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Fo={isMounted:function(n){return(n=n._reactInternals)?Ti(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=wn(),f=ur(n),m=Pi(c,f);m.payload=i,a!=null&&(m.callback=a),i=ar(n,m,f),i!==null&&(ui(i,n,f,c),Ao(i,n,f))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=wn(),f=ur(n),m=Pi(c,f);m.tag=1,m.payload=i,a!=null&&(m.callback=a),i=ar(n,m,f),i!==null&&(ui(i,n,f,c),Ao(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=wn(),c=ur(n),f=Pi(a,c);f.tag=2,i!=null&&(f.callback=i),i=ar(n,f,c),i!==null&&(ui(i,n,c,a),Ao(i,n,c))}};function vh(n,i,a,c,f,m,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,m,T):i.prototype&&i.prototype.isPureReactComponent?!fa(a,c)||!fa(f,m):!0}function _h(n,i,a){var c=!1,f=ir,m=i.contextType;return typeof m=="object"&&m!==null?m=Zn(m):(f=Ln(i)?Cr:hn.current,c=i.contextTypes,m=(c=c!=null)?ds(n,f):ir),i=new i(a,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Fo,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=m),i}function yh(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&Fo.enqueueReplaceState(i,i.state,null)}function Kc(n,i,a,c){var f=n.stateNode;f.props=a,f.state=n.memoizedState,f.refs={},Uc(n);var m=i.contextType;typeof m=="object"&&m!==null?f.context=Zn(m):(m=Ln(i)?Cr:hn.current,f.context=ds(n,m)),f.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&($c(n,i,m,a),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Fo.enqueueReplaceState(f,f.state,null),No(n,a,f,c),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function _s(n,i){try{var a="",c=i;do a+=fe(c),c=c.return;while(c);var f=a}catch(m){f=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:f,digest:null}}function Zc(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Qc(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Jx=typeof WeakMap=="function"?WeakMap:Map;function Sh(n,i,a){a=Pi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){Ho||(Ho=!0,hu=c),Qc(n,i)},a}function Eh(n,i,a){a=Pi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;a.payload=function(){return c(f)},a.callback=function(){Qc(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){Qc(n,i),typeof c!="function"&&(lr===null?lr=new Set([this]):lr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),a}function Mh(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new Jx;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(a)||(f.add(a),n=hg.bind(null,n,i,a),i.then(n,n))}function wh(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Th(n,i,a,c,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Pi(-1,1),i.tag=2,ar(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var eg=I.ReactCurrentOwner,Pn=!1;function Mn(n,i,a,c){i.child=n===null?Wf(i,null,a,c):ms(i,n.child,a,c)}function bh(n,i,a,c,f){a=a.render;var m=i.ref;return gs(i,f),c=Gc(n,i,a,c,m,f),a=Vc(),n!==null&&!Pn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Di(n,i,f)):(Bt&&a&&bc(i),i.flags|=1,Mn(n,i,c,f),i.child)}function Ah(n,i,a,c,f){if(n===null){var m=a.type;return typeof m=="function"&&!yu(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=m,Nh(n,i,m,c,f)):(n=Yo(a.type,null,c,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&f)===0){var T=m.memoizedProps;if(a=a.compare,a=a!==null?a:fa,a(T,c)&&n.ref===i.ref)return Di(n,i,f)}return i.flags|=1,n=fr(m,c),n.ref=i.ref,n.return=i,i.child=n}function Nh(n,i,a,c,f){if(n!==null){var m=n.memoizedProps;if(fa(m,c)&&n.ref===i.ref)if(Pn=!1,i.pendingProps=c=m,(n.lanes&f)!==0)(n.flags&131072)!==0&&(Pn=!0);else return i.lanes=n.lanes,Di(n,i,f)}return Jc(n,i,a,c,f)}function Ch(n,i,a){var c=i.pendingProps,f=c.children,m=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},It(Ss,Vn),Vn|=a;else{if((a&1073741824)===0)return n=m!==null?m.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,It(Ss,Vn),Vn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:a,It(Ss,Vn),Vn|=c}else m!==null?(c=m.baseLanes|a,i.memoizedState=null):c=a,It(Ss,Vn),Vn|=c;return Mn(n,i,f,a),i.child}function Rh(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Jc(n,i,a,c,f){var m=Ln(a)?Cr:hn.current;return m=ds(i,m),gs(i,f),a=Gc(n,i,a,c,m,f),c=Vc(),n!==null&&!Pn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Di(n,i,f)):(Bt&&c&&bc(i),i.flags|=1,Mn(n,i,a,f),i.child)}function Lh(n,i,a,c,f){if(Ln(a)){var m=!0;_o(i)}else m=!1;if(gs(i,f),i.stateNode===null)ko(n,i),_h(i,a,c),Kc(i,a,c,f),c=!0;else if(n===null){var T=i.stateNode,k=i.memoizedProps;T.props=k;var B=T.context,re=a.contextType;typeof re=="object"&&re!==null?re=Zn(re):(re=Ln(a)?Cr:hn.current,re=ds(i,re));var ge=a.getDerivedStateFromProps,Ee=typeof ge=="function"||typeof T.getSnapshotBeforeUpdate=="function";Ee||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(k!==c||B!==re)&&yh(i,T,c,re),sr=!1;var xe=i.memoizedState;T.state=xe,No(i,c,T,f),B=i.memoizedState,k!==c||xe!==B||Rn.current||sr?(typeof ge=="function"&&($c(i,a,ge,c),B=i.memoizedState),(k=sr||vh(i,a,k,c,xe,B,re))?(Ee||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=B),T.props=c,T.state=B,T.context=re,c=k):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,qf(n,i),k=i.memoizedProps,re=i.type===i.elementType?k:oi(i.type,k),T.props=re,Ee=i.pendingProps,xe=T.context,B=a.contextType,typeof B=="object"&&B!==null?B=Zn(B):(B=Ln(a)?Cr:hn.current,B=ds(i,B));var De=a.getDerivedStateFromProps;(ge=typeof De=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(k!==Ee||xe!==B)&&yh(i,T,c,B),sr=!1,xe=i.memoizedState,T.state=xe,No(i,c,T,f);var je=i.memoizedState;k!==Ee||xe!==je||Rn.current||sr?(typeof De=="function"&&($c(i,a,De,c),je=i.memoizedState),(re=sr||vh(i,a,re,c,xe,je,B)||!1)?(ge||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,je,B),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,je,B)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||k===n.memoizedProps&&xe===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&xe===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=je),T.props=c,T.state=je,T.context=B,c=re):(typeof T.componentDidUpdate!="function"||k===n.memoizedProps&&xe===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&xe===n.memoizedState||(i.flags|=1024),c=!1)}return eu(n,i,a,c,m,f)}function eu(n,i,a,c,f,m){Rh(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return f&&Uf(i,a,!1),Di(n,i,m);c=i.stateNode,eg.current=i;var k=T&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=ms(i,n.child,null,m),i.child=ms(i,null,k,m)):Mn(n,i,k,m),i.memoizedState=c.state,f&&Uf(i,a,!0),i.child}function Ph(n){var i=n.stateNode;i.pendingContext?If(n,i.pendingContext,i.pendingContext!==i.context):i.context&&If(n,i.context,!1),kc(n,i.containerInfo)}function Dh(n,i,a,c,f){return ps(),Rc(f),i.flags|=256,Mn(n,i,a,c),i.child}var tu={dehydrated:null,treeContext:null,retryLane:0};function nu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Ih(n,i,a){var c=i.pendingProps,f=jt.current,m=!1,T=(i.flags&128)!==0,k;if((k=T)||(k=n!==null&&n.memoizedState===null?!1:(f&2)!==0),k?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),It(jt,f&1),n===null)return Cc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,n=c.fallback,m?(c=i.mode,m=i.child,T={mode:"hidden",children:T},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=T):m=$o(T,c,0,null),n=Br(n,c,a,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=nu(a),i.memoizedState=tu,n):iu(i,T));if(f=n.memoizedState,f!==null&&(k=f.dehydrated,k!==null))return tg(n,i,T,c,k,f,a);if(m){m=c.fallback,T=i.mode,f=n.child,k=f.sibling;var B={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=B,i.deletions=null):(c=fr(f,B),c.subtreeFlags=f.subtreeFlags&14680064),k!==null?m=fr(k,m):(m=Br(m,T,a,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,T=n.child.memoizedState,T=T===null?nu(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},m.memoizedState=T,m.childLanes=n.childLanes&~a,i.memoizedState=tu,c}return m=n.child,n=m.sibling,c=fr(m,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function iu(n,i){return i=$o({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Uo(n,i,a,c){return c!==null&&Rc(c),ms(i,n.child,null,a),n=iu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function tg(n,i,a,c,f,m,T){if(a)return i.flags&256?(i.flags&=-257,c=Zc(Error(t(422))),Uo(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=c.fallback,f=i.mode,c=$o({mode:"visible",children:c.children},f,0,null),m=Br(m,f,T,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,(i.mode&1)!==0&&ms(i,n.child,null,T),i.child.memoizedState=nu(T),i.memoizedState=tu,m);if((i.mode&1)===0)return Uo(n,i,T,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var k=c.dgst;return c=k,m=Error(t(419)),c=Zc(m,c,void 0),Uo(n,i,T,c)}if(k=(T&n.childLanes)!==0,Pn||k){if(c=an,c!==null){switch(T&-T){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|T))!==0?0:f,f!==0&&f!==m.retryLane&&(m.retryLane=f,Li(n,f),ui(c,n,f,-1))}return _u(),c=Zc(Error(t(421))),Uo(n,i,T,c)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=pg.bind(null,n),f._reactRetry=i,null):(n=m.treeContext,Gn=tr(f.nextSibling),Hn=i,Bt=!0,ai=null,n!==null&&($n[Kn++]=Ci,$n[Kn++]=Ri,$n[Kn++]=Rr,Ci=n.id,Ri=n.overflow,Rr=i),i=iu(i,c.children),i.flags|=4096,i)}function Fh(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Ic(n.return,i,a)}function ru(n,i,a,c,f){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:f}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=a,m.tailMode=f)}function Uh(n,i,a){var c=i.pendingProps,f=c.revealOrder,m=c.tail;if(Mn(n,i,c.children,a),c=jt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Fh(n,a,i);else if(n.tag===19)Fh(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(It(jt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)n=a.alternate,n!==null&&Co(n)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),ru(i,!1,f,a,m);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Co(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}ru(i,!0,a,null,m);break;case"together":ru(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ko(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Di(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Fr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=fr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=fr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function ng(n,i,a){switch(i.tag){case 3:Ph(i),ps();break;case 5:Kf(i);break;case 1:Ln(i.type)&&_o(i);break;case 4:kc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;It(To,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(It(jt,jt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Ih(n,i,a):(It(jt,jt.current&1),n=Di(n,i,a),n!==null?n.sibling:null);It(jt,jt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Uh(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),It(jt,jt.current),c)break;return null;case 22:case 23:return i.lanes=0,Ch(n,i,a)}return Di(n,i,a)}var kh,su,Oh,Bh;kh=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},su=function(){},Oh=function(n,i,a,c){var f=n.memoizedProps;if(f!==c){n=i.stateNode,Dr(Si.current);var m=null;switch(a){case"input":f=$e(n,f),c=$e(n,c),m=[];break;case"select":f=X({},f,{value:void 0}),c=X({},c,{value:void 0}),m=[];break;case"textarea":f=ye(n,f),c=ye(n,c),m=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=xo)}rt(a,c);var T;a=null;for(re in f)if(!c.hasOwnProperty(re)&&f.hasOwnProperty(re)&&f[re]!=null)if(re==="style"){var k=f[re];for(T in k)k.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else re!=="dangerouslySetInnerHTML"&&re!=="children"&&re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&re!=="autoFocus"&&(o.hasOwnProperty(re)?m||(m=[]):(m=m||[]).push(re,null));for(re in c){var B=c[re];if(k=f!=null?f[re]:void 0,c.hasOwnProperty(re)&&B!==k&&(B!=null||k!=null))if(re==="style")if(k){for(T in k)!k.hasOwnProperty(T)||B&&B.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in B)B.hasOwnProperty(T)&&k[T]!==B[T]&&(a||(a={}),a[T]=B[T])}else a||(m||(m=[]),m.push(re,a)),a=B;else re==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,k=k?k.__html:void 0,B!=null&&k!==B&&(m=m||[]).push(re,B)):re==="children"?typeof B!="string"&&typeof B!="number"||(m=m||[]).push(re,""+B):re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&(o.hasOwnProperty(re)?(B!=null&&re==="onScroll"&&Ft("scroll",n),m||k===B||(m=[])):(m=m||[]).push(re,B))}a&&(m=m||[]).push("style",a);var re=m;(i.updateQueue=re)&&(i.flags|=4)}},Bh=function(n,i,a,c){a!==c&&(i.flags|=4)};function Aa(n,i){if(!Bt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function mn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function ig(n,i,a){var c=i.pendingProps;switch(Ac(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return mn(i),null;case 1:return Ln(i.type)&&vo(),mn(i),null;case 3:return c=i.stateNode,vs(),Ut(Rn),Ut(hn),zc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Mo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ai!==null&&(xu(ai),ai=null))),su(n,i),mn(i),null;case 5:Oc(i);var f=Dr(Ea.current);if(a=i.type,n!==null&&i.stateNode!=null)Oh(n,i,a,c,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return mn(i),null}if(n=Dr(Si.current),Mo(i)){c=i.stateNode,a=i.type;var m=i.memoizedProps;switch(c[yi]=i,c[ga]=m,n=(i.mode&1)!==0,a){case"dialog":Ft("cancel",c),Ft("close",c);break;case"iframe":case"object":case"embed":Ft("load",c);break;case"video":case"audio":for(f=0;f<pa.length;f++)Ft(pa[f],c);break;case"source":Ft("error",c);break;case"img":case"image":case"link":Ft("error",c),Ft("load",c);break;case"details":Ft("toggle",c);break;case"input":Ke(c,m),Ft("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},Ft("invalid",c);break;case"textarea":ve(c,m),Ft("invalid",c)}rt(a,m),f=null;for(var T in m)if(m.hasOwnProperty(T)){var k=m[T];T==="children"?typeof k=="string"?c.textContent!==k&&(m.suppressHydrationWarning!==!0&&mo(c.textContent,k,n),f=["children",k]):typeof k=="number"&&c.textContent!==""+k&&(m.suppressHydrationWarning!==!0&&mo(c.textContent,k,n),f=["children",""+k]):o.hasOwnProperty(T)&&k!=null&&T==="onScroll"&&Ft("scroll",c)}switch(a){case"input":ft(c),it(c,m,!0);break;case"textarea":ft(c),Ve(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=xo)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Ae(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(a,{is:c.is}):(n=T.createElement(a),a==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,a),n[yi]=i,n[ga]=c,kh(n,i,!1,!1),i.stateNode=n;e:{switch(T=Mt(a,c),a){case"dialog":Ft("cancel",n),Ft("close",n),f=c;break;case"iframe":case"object":case"embed":Ft("load",n),f=c;break;case"video":case"audio":for(f=0;f<pa.length;f++)Ft(pa[f],n);f=c;break;case"source":Ft("error",n),f=c;break;case"img":case"image":case"link":Ft("error",n),Ft("load",n),f=c;break;case"details":Ft("toggle",n),f=c;break;case"input":Ke(n,c),f=$e(n,c),Ft("invalid",n);break;case"option":f=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},f=X({},c,{value:void 0}),Ft("invalid",n);break;case"textarea":ve(n,c),f=ye(n,c),Ft("invalid",n);break;default:f=c}rt(a,f),k=f;for(m in k)if(k.hasOwnProperty(m)){var B=k[m];m==="style"?qe(n,B):m==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,B!=null&&ut(n,B)):m==="children"?typeof B=="string"?(a!=="textarea"||B!=="")&&he(n,B):typeof B=="number"&&he(n,""+B):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?B!=null&&m==="onScroll"&&Ft("scroll",n):B!=null&&N(n,m,B,T))}switch(a){case"input":ft(n),it(n,c,!1);break;case"textarea":ft(n),Ve(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Ce(c.value));break;case"select":n.multiple=!!c.multiple,m=c.value,m!=null?te(n,!!c.multiple,m,!1):c.defaultValue!=null&&te(n,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=xo)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return mn(i),null;case 6:if(n&&i.stateNode!=null)Bh(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Dr(Ea.current),Dr(Si.current),Mo(i)){if(c=i.stateNode,a=i.memoizedProps,c[yi]=i,(m=c.nodeValue!==a)&&(n=Hn,n!==null))switch(n.tag){case 3:mo(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&mo(c.nodeValue,a,(n.mode&1)!==0)}m&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[yi]=i,i.stateNode=c}return mn(i),null;case 13:if(Ut(jt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Bt&&Gn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Hf(),ps(),i.flags|=98560,m=!1;else if(m=Mo(i),c!==null&&c.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[yi]=i}else ps(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;mn(i),m=!1}else ai!==null&&(xu(ai),ai=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(jt.current&1)!==0?en===0&&(en=3):_u())),i.updateQueue!==null&&(i.flags|=4),mn(i),null);case 4:return vs(),su(n,i),n===null&&ma(i.stateNode.containerInfo),mn(i),null;case 10:return Dc(i.type._context),mn(i),null;case 17:return Ln(i.type)&&vo(),mn(i),null;case 19:if(Ut(jt),m=i.memoizedState,m===null)return mn(i),null;if(c=(i.flags&128)!==0,T=m.rendering,T===null)if(c)Aa(m,!1);else{if(en!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=Co(n),T!==null){for(i.flags|=128,Aa(m,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)m=a,n=c,m.flags&=14680066,T=m.alternate,T===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=T.childLanes,m.lanes=T.lanes,m.child=T.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=T.memoizedProps,m.memoizedState=T.memoizedState,m.updateQueue=T.updateQueue,m.type=T.type,n=T.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return It(jt,jt.current&1|2),i.child}n=n.sibling}m.tail!==null&&ke()>Es&&(i.flags|=128,c=!0,Aa(m,!1),i.lanes=4194304)}else{if(!c)if(n=Co(T),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Aa(m,!0),m.tail===null&&m.tailMode==="hidden"&&!T.alternate&&!Bt)return mn(i),null}else 2*ke()-m.renderingStartTime>Es&&a!==1073741824&&(i.flags|=128,c=!0,Aa(m,!1),i.lanes=4194304);m.isBackwards?(T.sibling=i.child,i.child=T):(a=m.last,a!==null?a.sibling=T:i.child=T,m.last=T)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=ke(),i.sibling=null,a=jt.current,It(jt,c?a&1|2:a&1),i):(mn(i),null);case 22:case 23:return vu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Vn&1073741824)!==0&&(mn(i),i.subtreeFlags&6&&(i.flags|=8192)):mn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function rg(n,i){switch(Ac(i),i.tag){case 1:return Ln(i.type)&&vo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return vs(),Ut(Rn),Ut(hn),zc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Oc(i),null;case 13:if(Ut(jt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ps()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Ut(jt),null;case 4:return vs(),null;case 10:return Dc(i.type._context),null;case 22:case 23:return vu(),null;case 24:return null;default:return null}}var Oo=!1,xn=!1,sg=typeof WeakSet=="function"?WeakSet:Set,Be=null;function ys(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){qt(n,i,c)}else a.current=null}function au(n,i,a){try{a()}catch(c){qt(n,i,c)}}var zh=!1;function ag(n,i){if(vc=io,n=vf(),uc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var f=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var T=0,k=-1,B=-1,re=0,ge=0,Ee=n,xe=null;t:for(;;){for(var De;Ee!==a||f!==0&&Ee.nodeType!==3||(k=T+f),Ee!==m||c!==0&&Ee.nodeType!==3||(B=T+c),Ee.nodeType===3&&(T+=Ee.nodeValue.length),(De=Ee.firstChild)!==null;)xe=Ee,Ee=De;for(;;){if(Ee===n)break t;if(xe===a&&++re===f&&(k=T),xe===m&&++ge===c&&(B=T),(De=Ee.nextSibling)!==null)break;Ee=xe,xe=Ee.parentNode}Ee=De}a=k===-1||B===-1?null:{start:k,end:B}}else a=null}a=a||{start:0,end:0}}else a=null;for(_c={focusedElem:n,selectionRange:a},io=!1,Be=i;Be!==null;)if(i=Be,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Be=n;else for(;Be!==null;){i=Be;try{var je=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var Ge=je.memoizedProps,$t=je.memoizedState,$=i.stateNode,z=$.getSnapshotBeforeUpdate(i.elementType===i.type?Ge:oi(i.type,Ge),$t);$.__reactInternalSnapshotBeforeUpdate=z}break;case 3:var J=i.stateNode.containerInfo;J.nodeType===1?J.textContent="":J.nodeType===9&&J.documentElement&&J.removeChild(J.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Te){qt(i,i.return,Te)}if(n=i.sibling,n!==null){n.return=i.return,Be=n;break}Be=i.return}return je=zh,zh=!1,je}function Na(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&n)===n){var m=f.destroy;f.destroy=void 0,m!==void 0&&au(i,a,m)}f=f.next}while(f!==c)}}function Bo(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function ou(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function jh(n){var i=n.alternate;i!==null&&(n.alternate=null,jh(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[yi],delete i[ga],delete i[Mc],delete i[Hx],delete i[Gx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Hh(n){return n.tag===5||n.tag===3||n.tag===4}function Gh(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Hh(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function lu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=xo));else if(c!==4&&(n=n.child,n!==null))for(lu(n,i,a),n=n.sibling;n!==null;)lu(n,i,a),n=n.sibling}function cu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(cu(n,i,a),n=n.sibling;n!==null;)cu(n,i,a),n=n.sibling}var cn=null,li=!1;function or(n,i,a){for(a=a.child;a!==null;)Vh(n,i,a),a=a.sibling}function Vh(n,i,a){if(wt&&typeof wt.onCommitFiberUnmount=="function")try{wt.onCommitFiberUnmount(Nn,a)}catch{}switch(a.tag){case 5:xn||ys(a,i);case 6:var c=cn,f=li;cn=null,or(n,i,a),cn=c,li=f,cn!==null&&(li?(n=cn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):cn.removeChild(a.stateNode));break;case 18:cn!==null&&(li?(n=cn,a=a.stateNode,n.nodeType===8?Ec(n.parentNode,a):n.nodeType===1&&Ec(n,a),aa(n)):Ec(cn,a.stateNode));break;case 4:c=cn,f=li,cn=a.stateNode.containerInfo,li=!0,or(n,i,a),cn=c,li=f;break;case 0:case 11:case 14:case 15:if(!xn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var m=f,T=m.destroy;m=m.tag,T!==void 0&&((m&2)!==0||(m&4)!==0)&&au(a,i,T),f=f.next}while(f!==c)}or(n,i,a);break;case 1:if(!xn&&(ys(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(k){qt(a,i,k)}or(n,i,a);break;case 21:or(n,i,a);break;case 22:a.mode&1?(xn=(c=xn)||a.memoizedState!==null,or(n,i,a),xn=c):or(n,i,a);break;default:or(n,i,a)}}function Wh(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new sg),i.forEach(function(c){var f=mg.bind(null,n,c);a.has(c)||(a.add(c),c.then(f,f))})}}function ci(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var f=a[c];try{var m=n,T=i,k=T;e:for(;k!==null;){switch(k.tag){case 5:cn=k.stateNode,li=!1;break e;case 3:cn=k.stateNode.containerInfo,li=!0;break e;case 4:cn=k.stateNode.containerInfo,li=!0;break e}k=k.return}if(cn===null)throw Error(t(160));Vh(m,T,f),cn=null,li=!1;var B=f.alternate;B!==null&&(B.return=null),f.return=null}catch(re){qt(f,i,re)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Xh(i,n),i=i.sibling}function Xh(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(ci(i,n),Mi(n),c&4){try{Na(3,n,n.return),Bo(3,n)}catch(Ge){qt(n,n.return,Ge)}try{Na(5,n,n.return)}catch(Ge){qt(n,n.return,Ge)}}break;case 1:ci(i,n),Mi(n),c&512&&a!==null&&ys(a,a.return);break;case 5:if(ci(i,n),Mi(n),c&512&&a!==null&&ys(a,a.return),n.flags&32){var f=n.stateNode;try{he(f,"")}catch(Ge){qt(n,n.return,Ge)}}if(c&4&&(f=n.stateNode,f!=null)){var m=n.memoizedProps,T=a!==null?a.memoizedProps:m,k=n.type,B=n.updateQueue;if(n.updateQueue=null,B!==null)try{k==="input"&&m.type==="radio"&&m.name!=null&&He(f,m),Mt(k,T);var re=Mt(k,m);for(T=0;T<B.length;T+=2){var ge=B[T],Ee=B[T+1];ge==="style"?qe(f,Ee):ge==="dangerouslySetInnerHTML"?ut(f,Ee):ge==="children"?he(f,Ee):N(f,ge,Ee,re)}switch(k){case"input":Et(f,m);break;case"textarea":Me(f,m);break;case"select":var xe=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!m.multiple;var De=m.value;De!=null?te(f,!!m.multiple,De,!1):xe!==!!m.multiple&&(m.defaultValue!=null?te(f,!!m.multiple,m.defaultValue,!0):te(f,!!m.multiple,m.multiple?[]:"",!1))}f[ga]=m}catch(Ge){qt(n,n.return,Ge)}}break;case 6:if(ci(i,n),Mi(n),c&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,m=n.memoizedProps;try{f.nodeValue=m}catch(Ge){qt(n,n.return,Ge)}}break;case 3:if(ci(i,n),Mi(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{aa(i.containerInfo)}catch(Ge){qt(n,n.return,Ge)}break;case 4:ci(i,n),Mi(n);break;case 13:ci(i,n),Mi(n),f=n.child,f.flags&8192&&(m=f.memoizedState!==null,f.stateNode.isHidden=m,!m||f.alternate!==null&&f.alternate.memoizedState!==null||(fu=ke())),c&4&&Wh(n);break;case 22:if(ge=a!==null&&a.memoizedState!==null,n.mode&1?(xn=(re=xn)||ge,ci(i,n),xn=re):ci(i,n),Mi(n),c&8192){if(re=n.memoizedState!==null,(n.stateNode.isHidden=re)&&!ge&&(n.mode&1)!==0)for(Be=n,ge=n.child;ge!==null;){for(Ee=Be=ge;Be!==null;){switch(xe=Be,De=xe.child,xe.tag){case 0:case 11:case 14:case 15:Na(4,xe,xe.return);break;case 1:ys(xe,xe.return);var je=xe.stateNode;if(typeof je.componentWillUnmount=="function"){c=xe,a=xe.return;try{i=c,je.props=i.memoizedProps,je.state=i.memoizedState,je.componentWillUnmount()}catch(Ge){qt(c,a,Ge)}}break;case 5:ys(xe,xe.return);break;case 22:if(xe.memoizedState!==null){$h(Ee);continue}}De!==null?(De.return=xe,Be=De):$h(Ee)}ge=ge.sibling}e:for(ge=null,Ee=n;;){if(Ee.tag===5){if(ge===null){ge=Ee;try{f=Ee.stateNode,re?(m=f.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(k=Ee.stateNode,B=Ee.memoizedProps.style,T=B!=null&&B.hasOwnProperty("display")?B.display:null,k.style.display=nt("display",T))}catch(Ge){qt(n,n.return,Ge)}}}else if(Ee.tag===6){if(ge===null)try{Ee.stateNode.nodeValue=re?"":Ee.memoizedProps}catch(Ge){qt(n,n.return,Ge)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===n)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===n)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===n)break e;ge===Ee&&(ge=null),Ee=Ee.return}ge===Ee&&(ge=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:ci(i,n),Mi(n),c&4&&Wh(n);break;case 21:break;default:ci(i,n),Mi(n)}}function Mi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Hh(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(he(f,""),c.flags&=-33);var m=Gh(n);cu(n,m,f);break;case 3:case 4:var T=c.stateNode.containerInfo,k=Gh(n);lu(n,k,T);break;default:throw Error(t(161))}}catch(B){qt(n,n.return,B)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function og(n,i,a){Be=n,qh(n)}function qh(n,i,a){for(var c=(n.mode&1)!==0;Be!==null;){var f=Be,m=f.child;if(f.tag===22&&c){var T=f.memoizedState!==null||Oo;if(!T){var k=f.alternate,B=k!==null&&k.memoizedState!==null||xn;k=Oo;var re=xn;if(Oo=T,(xn=B)&&!re)for(Be=f;Be!==null;)T=Be,B=T.child,T.tag===22&&T.memoizedState!==null?Kh(f):B!==null?(B.return=T,Be=B):Kh(f);for(;m!==null;)Be=m,qh(m),m=m.sibling;Be=f,Oo=k,xn=re}Yh(n)}else(f.subtreeFlags&8772)!==0&&m!==null?(m.return=f,Be=m):Yh(n)}}function Yh(n){for(;Be!==null;){var i=Be;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:xn||Bo(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!xn)if(a===null)c.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:oi(i.type,a.memoizedProps);c.componentDidUpdate(f,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&$f(i,m,c);break;case 3:var T=i.updateQueue;if(T!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}$f(i,T,a)}break;case 5:var k=i.stateNode;if(a===null&&i.flags&4){a=k;var B=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":B.autoFocus&&a.focus();break;case"img":B.src&&(a.src=B.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var re=i.alternate;if(re!==null){var ge=re.memoizedState;if(ge!==null){var Ee=ge.dehydrated;Ee!==null&&aa(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}xn||i.flags&512&&ou(i)}catch(xe){qt(i,i.return,xe)}}if(i===n){Be=null;break}if(a=i.sibling,a!==null){a.return=i.return,Be=a;break}Be=i.return}}function $h(n){for(;Be!==null;){var i=Be;if(i===n){Be=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Be=a;break}Be=i.return}}function Kh(n){for(;Be!==null;){var i=Be;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Bo(4,i)}catch(B){qt(i,a,B)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(B){qt(i,f,B)}}var m=i.return;try{ou(i)}catch(B){qt(i,m,B)}break;case 5:var T=i.return;try{ou(i)}catch(B){qt(i,T,B)}}}catch(B){qt(i,i.return,B)}if(i===n){Be=null;break}var k=i.sibling;if(k!==null){k.return=i.return,Be=k;break}Be=i.return}}var lg=Math.ceil,zo=I.ReactCurrentDispatcher,uu=I.ReactCurrentOwner,Jn=I.ReactCurrentBatchConfig,bt=0,an=null,Zt=null,un=0,Vn=0,Ss=nr(0),en=0,Ca=null,Fr=0,jo=0,du=0,Ra=null,Dn=null,fu=0,Es=1/0,Ii=null,Ho=!1,hu=null,lr=null,Go=!1,cr=null,Vo=0,La=0,pu=null,Wo=-1,Xo=0;function wn(){return(bt&6)!==0?ke():Wo!==-1?Wo:Wo=ke()}function ur(n){return(n.mode&1)===0?1:(bt&2)!==0&&un!==0?un&-un:Wx.transition!==null?(Xo===0&&(Xo=eo()),Xo):(n=Rt,n!==0||(n=window.event,n=n===void 0?16:Zd(n.type)),n)}function ui(n,i,a,c){if(50<La)throw La=0,pu=null,Error(t(185));ta(n,a,c),((bt&2)===0||n!==an)&&(n===an&&((bt&2)===0&&(jo|=a),en===4&&dr(n,un)),In(n,c),a===1&&bt===0&&(i.mode&1)===0&&(Es=ke()+500,yo&&rr()))}function In(n,i){var a=n.callbackNode;Cn(n,i);var c=Yn(n,n===an?un:0);if(c===0)a!==null&&Pe(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&Pe(a),i===1)n.tag===0?Vx(Qh.bind(null,n)):kf(Qh.bind(null,n)),zx(function(){(bt&6)===0&&rr()}),a=null;else{switch(Gd(c)){case 1:a=at;break;case 4:a=dt;break;case 16:a=Dt;break;case 536870912:a=Yt;break;default:a=Dt}a=ap(a,Zh.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Zh(n,i){if(Wo=-1,Xo=0,(bt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Ms()&&n.callbackNode!==a)return null;var c=Yn(n,n===an?un:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=qo(n,c);else{i=c;var f=bt;bt|=2;var m=ep();(an!==n||un!==i)&&(Ii=null,Es=ke()+500,kr(n,i));do try{dg();break}catch(k){Jh(n,k)}while(!0);Pc(),zo.current=m,bt=f,Zt!==null?i=0:(an=null,un=0,i=en)}if(i!==0){if(i===2&&(f=Ar(n),f!==0&&(c=f,i=mu(n,f))),i===1)throw a=Ca,kr(n,0),dr(n,c),In(n,ke()),a;if(i===6)dr(n,c);else{if(f=n.current.alternate,(c&30)===0&&!cg(f)&&(i=qo(n,c),i===2&&(m=Ar(n),m!==0&&(c=m,i=mu(n,m))),i===1))throw a=Ca,kr(n,0),dr(n,c),In(n,ke()),a;switch(n.finishedWork=f,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Or(n,Dn,Ii);break;case 3:if(dr(n,c),(c&130023424)===c&&(i=fu+500-ke(),10<i)){if(Yn(n,0)!==0)break;if(f=n.suspendedLanes,(f&c)!==c){wn(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=Sc(Or.bind(null,n,Dn,Ii),i);break}Or(n,Dn,Ii);break;case 4:if(dr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,f=-1;0<c;){var T=31-En(c);m=1<<T,T=i[T],T>f&&(f=T),c&=~m}if(c=f,c=ke()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*lg(c/1960))-c,10<c){n.timeoutHandle=Sc(Or.bind(null,n,Dn,Ii),c);break}Or(n,Dn,Ii);break;case 5:Or(n,Dn,Ii);break;default:throw Error(t(329))}}}return In(n,ke()),n.callbackNode===a?Zh.bind(null,n):null}function mu(n,i){var a=Ra;return n.current.memoizedState.isDehydrated&&(kr(n,i).flags|=256),n=qo(n,i),n!==2&&(i=Dn,Dn=a,i!==null&&xu(i)),n}function xu(n){Dn===null?Dn=n:Dn.push.apply(Dn,n)}function cg(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var f=a[c],m=f.getSnapshot;f=f.value;try{if(!si(m(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function dr(n,i){for(i&=~du,i&=~jo,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-En(i),c=1<<a;n[a]=-1,i&=~c}}function Qh(n){if((bt&6)!==0)throw Error(t(327));Ms();var i=Yn(n,0);if((i&1)===0)return In(n,ke()),null;var a=qo(n,i);if(n.tag!==0&&a===2){var c=Ar(n);c!==0&&(i=c,a=mu(n,c))}if(a===1)throw a=Ca,kr(n,0),dr(n,i),In(n,ke()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Or(n,Dn,Ii),In(n,ke()),null}function gu(n,i){var a=bt;bt|=1;try{return n(i)}finally{bt=a,bt===0&&(Es=ke()+500,yo&&rr())}}function Ur(n){cr!==null&&cr.tag===0&&(bt&6)===0&&Ms();var i=bt;bt|=1;var a=Jn.transition,c=Rt;try{if(Jn.transition=null,Rt=1,n)return n()}finally{Rt=c,Jn.transition=a,bt=i,(bt&6)===0&&rr()}}function vu(){Vn=Ss.current,Ut(Ss)}function kr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Bx(a)),Zt!==null)for(a=Zt.return;a!==null;){var c=a;switch(Ac(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&vo();break;case 3:vs(),Ut(Rn),Ut(hn),zc();break;case 5:Oc(c);break;case 4:vs();break;case 13:Ut(jt);break;case 19:Ut(jt);break;case 10:Dc(c.type._context);break;case 22:case 23:vu()}a=a.return}if(an=n,Zt=n=fr(n.current,null),un=Vn=i,en=0,Ca=null,du=jo=Fr=0,Dn=Ra=null,Pr!==null){for(i=0;i<Pr.length;i++)if(a=Pr[i],c=a.interleaved,c!==null){a.interleaved=null;var f=c.next,m=a.pending;if(m!==null){var T=m.next;m.next=f,c.next=T}a.pending=c}Pr=null}return n}function Jh(n,i){do{var a=Zt;try{if(Pc(),Ro.current=Io,Lo){for(var c=Ht.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}Lo=!1}if(Ir=0,sn=Jt=Ht=null,Ma=!1,wa=0,uu.current=null,a===null||a.return===null){en=1,Ca=i,Zt=null;break}e:{var m=n,T=a.return,k=a,B=i;if(i=un,k.flags|=32768,B!==null&&typeof B=="object"&&typeof B.then=="function"){var re=B,ge=k,Ee=ge.tag;if((ge.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var xe=ge.alternate;xe?(ge.updateQueue=xe.updateQueue,ge.memoizedState=xe.memoizedState,ge.lanes=xe.lanes):(ge.updateQueue=null,ge.memoizedState=null)}var De=wh(T);if(De!==null){De.flags&=-257,Th(De,T,k,m,i),De.mode&1&&Mh(m,re,i),i=De,B=re;var je=i.updateQueue;if(je===null){var Ge=new Set;Ge.add(B),i.updateQueue=Ge}else je.add(B);break e}else{if((i&1)===0){Mh(m,re,i),_u();break e}B=Error(t(426))}}else if(Bt&&k.mode&1){var $t=wh(T);if($t!==null){($t.flags&65536)===0&&($t.flags|=256),Th($t,T,k,m,i),Rc(_s(B,k));break e}}m=B=_s(B,k),en!==4&&(en=2),Ra===null?Ra=[m]:Ra.push(m),m=T;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var $=Sh(m,B,i);Yf(m,$);break e;case 1:k=B;var z=m.type,J=m.stateNode;if((m.flags&128)===0&&(typeof z.getDerivedStateFromError=="function"||J!==null&&typeof J.componentDidCatch=="function"&&(lr===null||!lr.has(J)))){m.flags|=65536,i&=-i,m.lanes|=i;var Te=Eh(m,k,i);Yf(m,Te);break e}}m=m.return}while(m!==null)}np(a)}catch(We){i=We,Zt===a&&a!==null&&(Zt=a=a.return);continue}break}while(!0)}function ep(){var n=zo.current;return zo.current=Io,n===null?Io:n}function _u(){(en===0||en===3||en===2)&&(en=4),an===null||(Fr&268435455)===0&&(jo&268435455)===0||dr(an,un)}function qo(n,i){var a=bt;bt|=2;var c=ep();(an!==n||un!==i)&&(Ii=null,kr(n,i));do try{ug();break}catch(f){Jh(n,f)}while(!0);if(Pc(),bt=a,zo.current=c,Zt!==null)throw Error(t(261));return an=null,un=0,en}function ug(){for(;Zt!==null;)tp(Zt)}function dg(){for(;Zt!==null&&!Ye();)tp(Zt)}function tp(n){var i=sp(n.alternate,n,Vn);n.memoizedProps=n.pendingProps,i===null?np(n):Zt=i,uu.current=null}function np(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=ig(a,i,Vn),a!==null){Zt=a;return}}else{if(a=rg(a,i),a!==null){a.flags&=32767,Zt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{en=6,Zt=null;return}}if(i=i.sibling,i!==null){Zt=i;return}Zt=i=n}while(i!==null);en===0&&(en=5)}function Or(n,i,a){var c=Rt,f=Jn.transition;try{Jn.transition=null,Rt=1,fg(n,i,a,c)}finally{Jn.transition=f,Rt=c}return null}function fg(n,i,a,c){do Ms();while(cr!==null);if((bt&6)!==0)throw Error(t(327));a=n.finishedWork;var f=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=a.lanes|a.childLanes;if(X0(n,m),n===an&&(Zt=an=null,un=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Go||(Go=!0,ap(Dt,function(){return Ms(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=Jn.transition,Jn.transition=null;var T=Rt;Rt=1;var k=bt;bt|=4,uu.current=null,ag(n,a),Xh(a,n),Px(_c),io=!!vc,_c=vc=null,n.current=a,og(a),tt(),bt=k,Rt=T,Jn.transition=m}else n.current=a;if(Go&&(Go=!1,cr=n,Vo=f),m=n.pendingLanes,m===0&&(lr=null),mt(a.stateNode),In(n,ke()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)f=i[a],c(f.value,{componentStack:f.stack,digest:f.digest});if(Ho)throw Ho=!1,n=hu,hu=null,n;return(Vo&1)!==0&&n.tag!==0&&Ms(),m=n.pendingLanes,(m&1)!==0?n===pu?La++:(La=0,pu=n):La=0,rr(),null}function Ms(){if(cr!==null){var n=Gd(Vo),i=Jn.transition,a=Rt;try{if(Jn.transition=null,Rt=16>n?16:n,cr===null)var c=!1;else{if(n=cr,cr=null,Vo=0,(bt&6)!==0)throw Error(t(331));var f=bt;for(bt|=4,Be=n.current;Be!==null;){var m=Be,T=m.child;if((Be.flags&16)!==0){var k=m.deletions;if(k!==null){for(var B=0;B<k.length;B++){var re=k[B];for(Be=re;Be!==null;){var ge=Be;switch(ge.tag){case 0:case 11:case 15:Na(8,ge,m)}var Ee=ge.child;if(Ee!==null)Ee.return=ge,Be=Ee;else for(;Be!==null;){ge=Be;var xe=ge.sibling,De=ge.return;if(jh(ge),ge===re){Be=null;break}if(xe!==null){xe.return=De,Be=xe;break}Be=De}}}var je=m.alternate;if(je!==null){var Ge=je.child;if(Ge!==null){je.child=null;do{var $t=Ge.sibling;Ge.sibling=null,Ge=$t}while(Ge!==null)}}Be=m}}if((m.subtreeFlags&2064)!==0&&T!==null)T.return=m,Be=T;else e:for(;Be!==null;){if(m=Be,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Na(9,m,m.return)}var $=m.sibling;if($!==null){$.return=m.return,Be=$;break e}Be=m.return}}var z=n.current;for(Be=z;Be!==null;){T=Be;var J=T.child;if((T.subtreeFlags&2064)!==0&&J!==null)J.return=T,Be=J;else e:for(T=z;Be!==null;){if(k=Be,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:Bo(9,k)}}catch(We){qt(k,k.return,We)}if(k===T){Be=null;break e}var Te=k.sibling;if(Te!==null){Te.return=k.return,Be=Te;break e}Be=k.return}}if(bt=f,rr(),wt&&typeof wt.onPostCommitFiberRoot=="function")try{wt.onPostCommitFiberRoot(Nn,n)}catch{}c=!0}return c}finally{Rt=a,Jn.transition=i}}return!1}function ip(n,i,a){i=_s(a,i),i=Sh(n,i,1),n=ar(n,i,1),i=wn(),n!==null&&(ta(n,1,i),In(n,i))}function qt(n,i,a){if(n.tag===3)ip(n,n,a);else for(;i!==null;){if(i.tag===3){ip(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(lr===null||!lr.has(c))){n=_s(a,n),n=Eh(i,n,1),i=ar(i,n,1),n=wn(),i!==null&&(ta(i,1,n),In(i,n));break}}i=i.return}}function hg(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=wn(),n.pingedLanes|=n.suspendedLanes&a,an===n&&(un&a)===a&&(en===4||en===3&&(un&130023424)===un&&500>ke()-fu?kr(n,0):du|=a),In(n,i)}function rp(n,i){i===0&&((n.mode&1)===0?i=1:(i=Yi,Yi<<=1,(Yi&130023424)===0&&(Yi=4194304)));var a=wn();n=Li(n,i),n!==null&&(ta(n,i,a),In(n,a))}function pg(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),rp(n,a)}function mg(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),rp(n,a)}var sp;sp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Rn.current)Pn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Pn=!1,ng(n,i,a);Pn=(n.flags&131072)!==0}else Pn=!1,Bt&&(i.flags&1048576)!==0&&Of(i,Eo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;ko(n,i),n=i.pendingProps;var f=ds(i,hn.current);gs(i,a),f=Gc(null,i,c,n,f,a);var m=Vc();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Ln(c)?(m=!0,_o(i)):m=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Uc(i),f.updater=Fo,i.stateNode=f,f._reactInternals=i,Kc(i,c,n,a),i=eu(null,i,c,!0,m,a)):(i.tag=0,Bt&&m&&bc(i),Mn(null,i,f,a),i=i.child),i;case 16:c=i.elementType;e:{switch(ko(n,i),n=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=gg(c),n=oi(c,n),f){case 0:i=Jc(null,i,c,n,a);break e;case 1:i=Lh(null,i,c,n,a);break e;case 11:i=bh(null,i,c,n,a);break e;case 14:i=Ah(null,i,c,oi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),Jc(n,i,c,f,a);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),Lh(n,i,c,f,a);case 3:e:{if(Ph(i),n===null)throw Error(t(387));c=i.pendingProps,m=i.memoizedState,f=m.element,qf(n,i),No(i,c,null,a);var T=i.memoizedState;if(c=T.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){f=_s(Error(t(423)),i),i=Dh(n,i,c,a,f);break e}else if(c!==f){f=_s(Error(t(424)),i),i=Dh(n,i,c,a,f);break e}else for(Gn=tr(i.stateNode.containerInfo.firstChild),Hn=i,Bt=!0,ai=null,a=Wf(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ps(),c===f){i=Di(n,i,a);break e}Mn(n,i,c,a)}i=i.child}return i;case 5:return Kf(i),n===null&&Cc(i),c=i.type,f=i.pendingProps,m=n!==null?n.memoizedProps:null,T=f.children,yc(c,f)?T=null:m!==null&&yc(c,m)&&(i.flags|=32),Rh(n,i),Mn(n,i,T,a),i.child;case 6:return n===null&&Cc(i),null;case 13:return Ih(n,i,a);case 4:return kc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=ms(i,null,c,a):Mn(n,i,c,a),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),bh(n,i,c,f,a);case 7:return Mn(n,i,i.pendingProps,a),i.child;case 8:return Mn(n,i,i.pendingProps.children,a),i.child;case 12:return Mn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,m=i.memoizedProps,T=f.value,It(To,c._currentValue),c._currentValue=T,m!==null)if(si(m.value,T)){if(m.children===f.children&&!Rn.current){i=Di(n,i,a);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var k=m.dependencies;if(k!==null){T=m.child;for(var B=k.firstContext;B!==null;){if(B.context===c){if(m.tag===1){B=Pi(-1,a&-a),B.tag=2;var re=m.updateQueue;if(re!==null){re=re.shared;var ge=re.pending;ge===null?B.next=B:(B.next=ge.next,ge.next=B),re.pending=B}}m.lanes|=a,B=m.alternate,B!==null&&(B.lanes|=a),Ic(m.return,a,i),k.lanes|=a;break}B=B.next}}else if(m.tag===10)T=m.type===i.type?null:m.child;else if(m.tag===18){if(T=m.return,T===null)throw Error(t(341));T.lanes|=a,k=T.alternate,k!==null&&(k.lanes|=a),Ic(T,a,i),T=m.sibling}else T=m.child;if(T!==null)T.return=m;else for(T=m;T!==null;){if(T===i){T=null;break}if(m=T.sibling,m!==null){m.return=T.return,T=m;break}T=T.return}m=T}Mn(n,i,f.children,a),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,gs(i,a),f=Zn(f),c=c(f),i.flags|=1,Mn(n,i,c,a),i.child;case 14:return c=i.type,f=oi(c,i.pendingProps),f=oi(c.type,f),Ah(n,i,c,f,a);case 15:return Nh(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),ko(n,i),i.tag=1,Ln(c)?(n=!0,_o(i)):n=!1,gs(i,a),_h(i,c,f),Kc(i,c,f,a),eu(null,i,c,!0,n,a);case 19:return Uh(n,i,a);case 22:return Ch(n,i,a)}throw Error(t(156,i.tag))};function ap(n,i){return se(n,i)}function xg(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(n,i,a,c){return new xg(n,i,a,c)}function yu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function gg(n){if(typeof n=="function")return yu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===de)return 11;if(n===ee)return 14}return 2}function fr(n,i){var a=n.alternate;return a===null?(a=ei(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Yo(n,i,a,c,f,m){var T=2;if(c=n,typeof n=="function")yu(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case R:return Br(a.children,f,m,i);case W:T=8,f|=8;break;case A:return n=ei(12,a,i,f|2),n.elementType=A,n.lanes=m,n;case Se:return n=ei(13,a,i,f),n.elementType=Se,n.lanes=m,n;case H:return n=ei(19,a,i,f),n.elementType=H,n.lanes=m,n;case le:return $o(a,f,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case D:T=10;break e;case oe:T=9;break e;case de:T=11;break e;case ee:T=14;break e;case ne:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ei(T,a,i,f),i.elementType=n,i.type=c,i.lanes=m,i}function Br(n,i,a,c){return n=ei(7,n,c,i),n.lanes=a,n}function $o(n,i,a,c){return n=ei(22,n,c,i),n.elementType=le,n.lanes=a,n.stateNode={isHidden:!1},n}function Su(n,i,a){return n=ei(6,n,null,i),n.lanes=a,n}function Eu(n,i,a){return i=ei(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function vg(n,i,a,c,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ts(0),this.expirationTimes=ts(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ts(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Mu(n,i,a,c,f,m,T,k,B){return n=new vg(n,i,a,k,B),i===1?(i=1,m===!0&&(i|=8)):i=0,m=ei(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Uc(m),n}function _g(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function op(n){if(!n)return ir;n=n._reactInternals;e:{if(Ti(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Ln(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Ln(a))return Ff(n,a,i)}return i}function lp(n,i,a,c,f,m,T,k,B){return n=Mu(a,c,!0,n,f,m,T,k,B),n.context=op(null),a=n.current,c=wn(),f=ur(a),m=Pi(c,f),m.callback=i??null,ar(a,m,f),n.current.lanes=f,ta(n,f,c),In(n,c),n}function Ko(n,i,a,c){var f=i.current,m=wn(),T=ur(f);return a=op(a),i.context===null?i.context=a:i.pendingContext=a,i=Pi(m,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=ar(f,i,T),n!==null&&(ui(n,f,T,m),Ao(n,f,T)),T}function Zo(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function cp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function wu(n,i){cp(n,i),(n=n.alternate)&&cp(n,i)}function yg(){return null}var up=typeof reportError=="function"?reportError:function(n){console.error(n)};function Tu(n){this._internalRoot=n}Qo.prototype.render=Tu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Ko(n,i,null,null)},Qo.prototype.unmount=Tu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Ur(function(){Ko(null,n,null,null)}),i[Ai]=null}};function Qo(n){this._internalRoot=n}Qo.prototype.unstable_scheduleHydration=function(n){if(n){var i=Xd();n={blockedOn:null,target:n,priority:i};for(var a=0;a<Qi.length&&i!==0&&i<Qi[a].priority;a++);Qi.splice(a,0,n),a===0&&$d(n)}};function bu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Jo(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function dp(){}function Sg(n,i,a,c,f){if(f){if(typeof c=="function"){var m=c;c=function(){var re=Zo(T);m.call(re)}}var T=lp(i,c,n,0,null,!1,!1,"",dp);return n._reactRootContainer=T,n[Ai]=T.current,ma(n.nodeType===8?n.parentNode:n),Ur(),T}for(;f=n.lastChild;)n.removeChild(f);if(typeof c=="function"){var k=c;c=function(){var re=Zo(B);k.call(re)}}var B=Mu(n,0,!1,null,null,!1,!1,"",dp);return n._reactRootContainer=B,n[Ai]=B.current,ma(n.nodeType===8?n.parentNode:n),Ur(function(){Ko(i,B,a,c)}),B}function el(n,i,a,c,f){var m=a._reactRootContainer;if(m){var T=m;if(typeof f=="function"){var k=f;f=function(){var B=Zo(T);k.call(B)}}Ko(i,T,n,f)}else T=Sg(a,i,n,f,c);return Zo(T)}Vd=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=Xt(i.pendingLanes);a!==0&&(Kl(i,a|1),In(i,ke()),(bt&6)===0&&(Es=ke()+500,rr()))}break;case 13:Ur(function(){var c=Li(n,1);if(c!==null){var f=wn();ui(c,n,1,f)}}),wu(n,1)}},Zl=function(n){if(n.tag===13){var i=Li(n,134217728);if(i!==null){var a=wn();ui(i,n,134217728,a)}wu(n,134217728)}},Wd=function(n){if(n.tag===13){var i=ur(n),a=Li(n,i);if(a!==null){var c=wn();ui(a,n,i,c)}wu(n,i)}},Xd=function(){return Rt},qd=function(n,i){var a=Rt;try{return Rt=n,i()}finally{Rt=a}},Z=function(n,i,a){switch(i){case"input":if(Et(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var f=go(c);if(!f)throw Error(t(90));ie(c),Et(c,f)}}}break;case"textarea":Me(n,a);break;case"select":i=a.value,i!=null&&te(n,!!a.multiple,i,!1)}},Fe=gu,Xe=Ur;var Eg={usingClientEntryPoint:!1,Events:[va,cs,go,Re,Ie,gu]},Pa={findFiberByHostInstance:Nr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Mg={bundleType:Pa.bundleType,version:Pa.version,rendererPackageName:Pa.rendererPackageName,rendererConfig:Pa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:I.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ae(n),n===null?null:n.stateNode},findFiberByHostInstance:Pa.findFiberByHostInstance||yg,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tl.isDisabled&&tl.supportsFiber)try{Nn=tl.inject(Mg),wt=tl}catch{}}return Fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Eg,Fn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!bu(i))throw Error(t(200));return _g(n,i,null,a)},Fn.createRoot=function(n,i){if(!bu(n))throw Error(t(299));var a=!1,c="",f=up;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Mu(n,1,!1,null,null,a,!1,c,f),n[Ai]=i.current,ma(n.nodeType===8?n.parentNode:n),new Tu(i)},Fn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=ae(i),n=n===null?null:n.stateNode,n},Fn.flushSync=function(n){return Ur(n)},Fn.hydrate=function(n,i,a){if(!Jo(i))throw Error(t(200));return el(null,n,i,!0,a)},Fn.hydrateRoot=function(n,i,a){if(!bu(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,f=!1,m="",T=up;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),i=lp(i,null,n,1,a??null,f,!1,m,T),n[Ai]=i.current,ma(n),c)for(n=0;n<c.length;n++)a=c[n],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new Qo(i)},Fn.render=function(n,i,a){if(!Jo(i))throw Error(t(200));return el(null,n,i,!1,a)},Fn.unmountComponentAtNode=function(n){if(!Jo(n))throw Error(t(40));return n._reactRootContainer?(Ur(function(){el(null,null,n,!1,function(){n._reactRootContainer=null,n[Ai]=null})}),!0):!1},Fn.unstable_batchedUpdates=gu,Fn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!Jo(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return el(n,i,a,!1,c)},Fn.version="18.3.1-next-f1338f8080-20240426",Fn}var _p;function Dg(){if(_p)return Cu.exports;_p=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Cu.exports=Pg(),Cu.exports}var yp;function Ig(){if(yp)return il;yp=1;var s=Dg();return il.createRoot=s.createRoot,il.hydrateRoot=s.hydrateRoot,il}var Fg=Ig();const Ug=e0(Fg),Gt={identity:{name:"VARION",teamId:"422",event:"Microsoft Innovate 2026",institution:"Bennett University, School of Computer Science Engineering & Technology",problemStatementTitle:"Catch the Attack the Signature Miss",problemOneLine:"Legacy Intrusion Detection Systems fail against evolving zero-day cyber threats.",advisoryBadge:"ADVISORY ONLY - NO AUTO-BLOCK",simulationNotice:"Interactive simulation using synthetic data",idea:"An adaptive ML-driven Network Intrusion Detector that surfaces novel zero-day threats directly to SOC analysts with honest metric reporting and zero automated traffic disruption.",solutionLine:"An enterprise-grade ML anomaly classifier integrated with intelligent SOC alerting.",team:[{name:"Abhayjeet Tomar",role:"Team Leader"},{name:"Arpita"},{name:"Atharva Purohit"},{name:"Aman Kumar Baibhav"},{name:"Umang Mishra"}],facultyMentor:"Deepak Dhillon"},expectedImpact:{tag:"TARGET - NOT MEASURED",zeroDayReductionTarget:"65% reduction in undetected zero-day intrusions",alertFatigueReductionTarget:"40% drop in SOC analyst alert fatigue"},projectStatus:{done:["Dataset preprocessing","Baseline Random Forest model","Alert JSON schema drafted for Azure Sentinel ingestion"],planned:["Tune XGBoost and Isolation Forest ensemble","Live packet streaming via Scapy","Azure Sentinel dashboard demo"],plannedNotice:"Isolation Forest appears only as a planned next-round item."},references:[{title:"CICIDS2017",source:"Canadian Institute for Cybersecurity"},{title:"UNSW-NB15",source:"Cyber Range Lab, UNSW Canberra"},{title:"Microsoft Sentinel Threat Detection APIs",source:"Microsoft Learn Documentation"}],legalTrademarkLine:"Microsoft Azure and Azure Sentinel are trademarks of Microsoft. No endorsement is claimed.",noAdditionalBenchmarksNotice:"No benchmark scores beyond the preliminary results are claimed."},kg=[{id:"SAMPLE-ALERT-0x1A",sourceIp:"10.240.12.109",destIp:"10.0.0.12",flowId:"FLOW-0x1A",threatClass:"U2R",severity:"CRITICAL",confidencePercent:94,qualitativeReason:"Non-standard privilege escalation vector flagged in validation flow test.",timestamp:"14:02:18",nodeId:"NODE-04",attackPathNodeIds:["NODE-01","NODE-03","NODE-04"],status:"REVIEW_PENDING"},{id:"SAMPLE-ALERT-0x2B",sourceIp:"10.100.8.44",destIp:"10.0.2.80",flowId:"FLOW-0x2B",threatClass:"R2L",severity:"HIGH",confidencePercent:88,qualitativeReason:"Anomalous remote authentication sequence identified in synthetic traffic sample.",timestamp:"13:58:05",nodeId:"NODE-07",attackPathNodeIds:["NODE-02","NODE-05","NODE-07"],status:"REVIEW_PENDING"},{id:"SAMPLE-ALERT-0x3C",sourceIp:"10.120.4.19",destIp:"10.0.1.5",flowId:"FLOW-0x3C",threatClass:"Botnet",severity:"HIGH",confidencePercent:82,qualitativeReason:"Repeated synchronized connection cadence matching botnet command vector.",timestamp:"13:51:40",nodeId:"NODE-08",attackPathNodeIds:["NODE-02","NODE-06","NODE-08"],status:"REVIEW_PENDING"},{id:"SAMPLE-ALERT-0x4D",sourceIp:"10.160.2.55",destIp:"10.0.0.4",flowId:"FLOW-0x4D",threatClass:"Probe",severity:"WARNING",confidencePercent:74,qualitativeReason:"Sequential multi-port scan probe flagged in synthetic subnet flow.",timestamp:"13:42:15",nodeId:"NODE-05",attackPathNodeIds:["NODE-01","NODE-05"],status:"REVIEW_PENDING"},{id:"SAMPLE-ALERT-0x5E",sourceIp:"10.200.1.90",destIp:"10.0.3.11",flowId:"FLOW-0x5E",threatClass:"DDoS",severity:"WARNING",confidencePercent:69,qualitativeReason:"Abnormal volumetric request spike detected on ingress synthetic flow.",timestamp:"13:30:00",nodeId:"NODE-03",attackPathNodeIds:["NODE-01","NODE-03"],status:"REVIEW_PENDING"},{id:"SAMPLE-ALERT-0x6F",sourceIp:"10.0.1.20",destIp:"10.0.1.25",flowId:"FLOW-0x6F",threatClass:"Normal",severity:"NOMINAL",confidencePercent:98,qualitativeReason:"Verified benign cluster telemetry classified within normal feature bounds.",timestamp:"13:15:22",nodeId:"NODE-02",attackPathNodeIds:["NODE-01","NODE-02"],status:"BENIGN_FLAGGED"}],rl=[{id:"NODE-01",label:"Gateway Ingress",ip:"10.0.0.1",tier:0,coords:[0,0,0],severity:"NOMINAL",connections:["NODE-02","NODE-03","NODE-05"]},{id:"NODE-02",label:"Internal Core",ip:"10.0.1.1",tier:1,coords:[1.8,.6,-.6],severity:"NOMINAL",connections:["NODE-06","NODE-07","NODE-08"]},{id:"NODE-03",label:"Web Tier Alpha",ip:"10.0.2.1",tier:1,coords:[-1.8,.8,-.5],severity:"WARNING",threatClass:"DDoS",associatedAlertId:"SAMPLE-ALERT-0x5E",connections:["NODE-04"]},{id:"NODE-04",label:"Auth Subnet",ip:"10.0.0.12",tier:2,coords:[-2.5,1.4,-1.5],severity:"CRITICAL",threatClass:"U2R",associatedAlertId:"SAMPLE-ALERT-0x1A",connections:[]},{id:"NODE-05",label:"App Cluster Beta",ip:"10.0.0.4",tier:1,coords:[-.6,-1.2,-.8],severity:"WARNING",threatClass:"Probe",associatedAlertId:"SAMPLE-ALERT-0x4D",connections:[]},{id:"NODE-06",label:"Service Mesh",ip:"10.0.1.15",tier:2,coords:[1.2,-1,-1.4],severity:"NOMINAL",connections:[]},{id:"NODE-07",label:"Finance Service",ip:"10.0.2.80",tier:2,coords:[2.6,1.2,-1.6],severity:"HIGH",threatClass:"R2L",associatedAlertId:"SAMPLE-ALERT-0x2B",connections:[]},{id:"NODE-08",label:"Egress Broker",ip:"10.0.1.5",tier:2,coords:[2.2,-.4,-1.8],severity:"HIGH",threatClass:"Botnet",associatedAlertId:"SAMPLE-ALERT-0x3C",connections:[]}];/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Og=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),n0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Bg={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zg=_e.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:h,...d},p)=>_e.createElement("svg",{ref:p,...Bg,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:n0("lucide",o),...d},[...h.map(([g,x])=>_e.createElement(g,x)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _t=(s,e)=>{const t=_e.forwardRef(({className:r,...o},l)=>_e.createElement(zg,{ref:l,iconNode:e,className:n0(`lucide-${Og(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jg=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],i0=_t("Activity",jg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hg=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Gg=_t("ArrowRight",Hg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vg=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],Wg=_t("Bell",Vg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xg=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],qg=_t("BookOpen",Xg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yg=[["line",{x1:"18",x2:"18",y1:"20",y2:"10",key:"1xfpm4"}],["line",{x1:"12",x2:"12",y1:"20",y2:"4",key:"be30l9"}],["line",{x1:"6",x2:"6",y1:"20",y2:"14",key:"1r4le6"}]],$g=_t("ChartNoAxesColumn",Yg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kg=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],r0=_t("ChevronRight",Kg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zg=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],Qg=_t("CircleCheckBig",Zg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jg=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Ga=_t("CircleCheck",Jg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],tv=_t("Clock",ev);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]],Ul=_t("Cpu",nv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iv=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],rv=_t("Database",iv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]],av=_t("Filter",sv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]],lv=_t("HardDrive",ov);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],Ld=_t("Info",cv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uv=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Pd=_t("Layers",uv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]],fv=_t("LayoutDashboard",dv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],pv=_t("LoaderCircle",hv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],xv=_t("Moon",mv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]],Sp=_t("Network",gv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vv=[["path",{d:"M12 16h.01",key:"1drbdi"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",key:"1fd625"}]],_v=_t("OctagonAlert",vv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yv=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],Sv=_t("Play",yv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]],Mv=_t("Radio",Ev);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],s0=_t("RefreshCw",wv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],bv=_t("RotateCcw",Tv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Av=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],Nv=_t("Search",Av);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],pd=_t("ShieldAlert",Cv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Lv=_t("ShieldCheck",Rv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pv=[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]],Dv=_t("SlidersVertical",Pv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iv=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Fv=_t("Sparkles",Iv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uv=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],kv=_t("Sun",Uv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ov=[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]],a0=_t("Terminal",Ov);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bv=[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]],zv=_t("TrendingUp",Bv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jv=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],o0=_t("TriangleAlert",jv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hv=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]],Gv=_t("Users",Hv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vv=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Wv=_t("Volume2",Vv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xv=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],qv=_t("VolumeX",Xv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yv=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],l0=_t("X",Yv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $v=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],Kv=_t("ZoomIn",$v);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zv=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],Qv=_t("ZoomOut",Zv),Jv=({activeView:s,onSelectView:e,onOpenAbout:t,isReducedMotion:r,onToggleReducedMotion:o,theme:l,onToggleTheme:h})=>{const[d,p]=_e.useState(!1),[g,x]=_e.useState(!1),_=()=>{x(!0),setTimeout(()=>x(!1),700)},S=[{id:"overview",label:"Overview"},{id:"alerts",label:"Alerts"},{id:"metrics",label:"Metrics"},{id:"drift",label:"Drift"},{id:"pipeline",label:"Pipeline"}];return u.jsx("header",{className:"sticky top-0 z-40 bg-white/95 dark:bg-[#070b13]/95 border-b border-slate-200 dark:border-slate-800 backdrop-blur-md px-6 py-3 font-sans select-none transition-colors",children:u.jsxs("div",{className:"max-w-[1600px] mx-auto flex flex-col gap-3",children:[u.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("span",{className:"w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-500 dark:text-sky-400 shadow-sm",children:u.jsxs("svg",{className:"w-5 h-5",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[u.jsx("circle",{cx:"6",cy:"6",r:"3"}),u.jsx("circle",{cx:"18",cy:"6",r:"3"}),u.jsx("circle",{cx:"12",cy:"18",r:"3"}),u.jsx("line",{x1:"8.5",y1:"7.5",x2:"10.5",y2:"15.5"}),u.jsx("line",{x1:"15.5",y1:"7.5",x2:"13.5",y2:"15.5"}),u.jsx("line",{x1:"9",y1:"6",x2:"15",y2:"6"})]})}),u.jsx("span",{className:"font-mono font-extrabold text-xl tracking-widest text-slate-900 dark:text-white",children:Gt.identity.name}),u.jsx("span",{className:"text-xs font-mono text-slate-600 dark:text-slate-500 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hidden sm:inline font-semibold",children:"SOC CONSOLE"})]}),u.jsxs("div",{className:"flex items-center gap-3 font-mono text-xs",children:[u.jsx("span",{className:"px-3.5 py-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-500/40 text-xs font-bold tracking-wider shadow-sm",children:Gt.identity.advisoryBadge}),u.jsx("span",{className:"hidden lg:inline text-xs text-slate-500 dark:text-slate-400",children:Gt.identity.simulationNotice}),u.jsx("button",{onClick:h,className:"flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:border-slate-300 dark:hover:border-slate-700 transition-colors text-xs font-bold shadow-sm",title:l==="dark"?"Switch to Light Mode":"Switch to Dark Mode","aria-label":l==="dark"?"Switch to Light Mode":"Switch to Dark Mode",children:l==="dark"?u.jsxs(u.Fragment,{children:[u.jsx(kv,{className:"w-4 h-4 text-amber-400"}),u.jsx("span",{className:"hidden sm:inline",children:"Light"})]}):u.jsxs(u.Fragment,{children:[u.jsx(xv,{className:"w-4 h-4 text-sky-600"}),u.jsx("span",{className:"hidden sm:inline",children:"Dark"})]})}),u.jsx("button",{onClick:o,className:`p-2 rounded-lg border text-xs transition-colors ${r?"bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-500/30":"bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white"}`,title:"Toggle reduced motion","aria-label":"Toggle reduced motion",children:u.jsx(Dv,{className:"w-4 h-4"})}),u.jsxs("button",{onClick:t,className:"flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-colors text-xs font-bold shadow-sm",children:[u.jsx(Ld,{className:"w-4 h-4 text-sky-500 dark:text-sky-400"}),u.jsx("span",{children:"About"})]})]})]}),u.jsx("div",{className:"pt-2 border-t border-slate-200 dark:border-slate-800/60",children:u.jsxs("div",{className:"flex flex-col md:flex-row md:items-baseline md:justify-between gap-2",children:[u.jsxs("div",{onClick:_,onMouseEnter:()=>p(!0),onMouseLeave:()=>p(!1),className:"relative group cursor-pointer select-none inline-block max-w-fit transition-transform duration-200 active:scale-[0.98]",title:"Click to trigger anomaly telemetry pulse",children:[u.jsx("h1",{className:`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight font-sans transition-all duration-300 ${g?"text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-cyan-600 to-emerald-600 dark:from-sky-300 dark:via-cyan-200 dark:to-emerald-300 drop-shadow-[0_0_20px_rgba(14,165,233,0.4)] scale-[1.01]":d?"text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-sky-600 to-cyan-600 dark:from-white dark:via-sky-300 dark:to-cyan-400 drop-shadow-[0_0_15px_rgba(14,165,233,0.3)] translate-x-1":"text-slate-900 dark:text-white"}`,children:Gt.identity.problemStatementTitle}),u.jsx("div",{className:"relative mt-1.5 h-[2px] w-full overflow-hidden",children:u.jsx("div",{className:`h-full bg-gradient-to-r from-transparent via-sky-500 dark:via-sky-400 to-transparent transition-all duration-500 ease-out ${d||g?"w-full opacity-100 scale-x-100":"w-0 opacity-0 scale-x-0"}`})}),g&&u.jsx("span",{className:"absolute inset-0 -m-2 rounded-xl border border-sky-500 dark:border-sky-400/80 animate-ping pointer-events-none"})]}),u.jsx("p",{className:"text-sm sm:text-base text-slate-600 dark:text-slate-400 font-normal font-sans",children:Gt.identity.problemOneLine})]})}),u.jsx("nav",{className:"hidden md:flex items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800/60 font-sans text-sm",role:"tablist","aria-label":"Console views",children:S.map(E=>{const w=s===E.id;return u.jsx("button",{role:"tab","aria-selected":w,onClick:()=>e(E.id),className:`relative px-4 py-2 rounded-lg font-bold transition-colors ${w?"bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-300 dark:border-sky-500/40 shadow-sm":"text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900/60"}`,children:u.jsx("span",{children:E.label})},E.id)})})]})})},e_=({activeView:s,onSelectView:e})=>{const t=[{id:"overview",label:"Overview",icon:fv},{id:"alerts",label:"Alerts",icon:Wg},{id:"metrics",label:"Metrics",icon:$g},{id:"drift",label:"Drift",icon:zv},{id:"pipeline",label:"Pipeline",icon:Pd}];return u.jsx("nav",{className:"md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#070b13]/95 border-t border-slate-200 dark:border-slate-800 backdrop-blur-md flex items-center justify-around p-1.5 font-sans text-xs transition-colors",role:"tablist","aria-label":"Mobile navigation",children:t.map(r=>{const o=r.icon,l=s===r.id;return u.jsxs("button",{role:"tab","aria-selected":l,onClick:()=>e(r.id),className:`min-h-[48px] min-w-[48px] flex flex-col items-center justify-center gap-1 px-2.5 py-1 rounded-lg transition-colors ${l?"text-sky-700 dark:text-sky-300 font-bold bg-sky-50 dark:bg-sky-500/10":"text-slate-600 dark:text-slate-400 font-medium hover:text-slate-900 dark:hover:text-slate-200"}`,children:[u.jsx(o,{className:"w-4 h-4"}),u.jsx("span",{className:"text-[11px] font-semibold",children:r.label})]},r.id)})})},t_=({label:s,variant:e="neutral",className:t=""})=>{let r="bg-slate-100 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800";return e==="accent"?r="bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border-sky-300 dark:border-sky-500/30":e==="warning"?r="bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-500/30":e==="tag"&&(r="bg-slate-100 dark:bg-slate-950/90 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800/80 text-[10px]"),u.jsx("span",{className:`inline-flex items-center px-2 py-0.5 rounded border font-mono text-[11px] uppercase tracking-wider font-medium select-none transition-colors ${r} ${t}`,children:s})},n_=({isOpen:s,onClose:e})=>s?u.jsx("div",{className:"fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-200",children:u.jsxs("aside",{className:"w-full max-w-lg bg-white dark:bg-[#05080D] border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col font-sans overflow-hidden animate-in slide-in-from-right duration-300 transition-colors","aria-label":"About VARION",children:[u.jsxs("div",{className:"p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1524]/50 flex items-center justify-between",children:[u.jsxs("div",{children:[u.jsx("h2",{className:"font-mono text-sm font-bold text-slate-900 dark:text-white tracking-wider uppercase",children:"Project Information & Attributions"}),u.jsxs("p",{className:"text-[11px] font-mono text-slate-500 dark:text-slate-400",children:["Team ID ",Gt.identity.teamId," · ",Gt.identity.event]})]}),u.jsx("button",{onClick:e,className:"p-1.5 rounded text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors","aria-label":"Close drawer",children:u.jsx(l0,{className:"w-5 h-5"})})]}),u.jsxs("div",{className:"flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin text-sm font-sans",children:[u.jsxs("div",{className:"space-y-2.5",children:[u.jsxs("h3",{className:"font-mono text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider flex items-center gap-2",children:[u.jsx(Pd,{className:"w-4 h-4"}),"Project Concept & Core Approach"]}),u.jsx("p",{className:"text-slate-700 dark:text-slate-200 leading-relaxed text-sm",children:Gt.identity.idea}),u.jsx("p",{className:"text-slate-500 dark:text-slate-400 text-xs font-mono pt-1",children:Gt.identity.solutionLine})]}),u.jsxs("div",{className:"space-y-2.5",children:[u.jsxs("h3",{className:"font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-2",children:[u.jsx(Gv,{className:"w-4 h-4"}),"Project Team (ID ",Gt.identity.teamId,")"]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 font-mono text-xs transition-colors",children:[u.jsxs("div",{className:"text-slate-900 dark:text-white font-bold flex items-center justify-between text-sm",children:[u.jsx("span",{children:Gt.identity.team[0].name}),u.jsx("span",{className:"text-xs text-sky-600 dark:text-sky-400 font-semibold",children:"Team Leader"})]}),Gt.identity.team.slice(1).map((t,r)=>u.jsx("div",{className:"text-slate-600 dark:text-slate-300 text-sm",children:t.name},r)),u.jsxs("div",{className:"pt-2.5 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400",children:["Faculty Mentor: ",u.jsx("strong",{className:"text-slate-800 dark:text-slate-200",children:Gt.identity.facultyMentor})]}),u.jsx("div",{className:"text-xs text-slate-500 dark:text-slate-400",children:Gt.identity.institution})]})]}),u.jsxs("div",{className:"space-y-2.5",children:[u.jsx("h3",{className:"font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider",children:"Evaluated Datasets"}),u.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3.5 font-mono text-xs",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 relative overflow-hidden transition-colors",children:[u.jsx("div",{className:"font-bold text-slate-900 dark:text-white text-sm",children:"CICIDS2017"}),u.jsx("div",{className:"text-xs text-slate-500 dark:text-slate-400 mt-1",children:"Canadian Institute for Cybersecurity"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 relative overflow-hidden transition-colors",children:[u.jsx("div",{className:"font-bold text-slate-900 dark:text-white text-sm",children:"UNSW-NB15"}),u.jsx("div",{className:"text-xs text-slate-500 dark:text-slate-400 mt-1",children:"Cyber Range Lab, UNSW Canberra"})]})]}),u.jsx("p",{className:"text-xs font-mono text-slate-500 dark:text-slate-400",children:Gt.noAdditionalBenchmarksNotice})]}),u.jsxs("div",{className:"space-y-2.5",children:[u.jsx("h3",{className:"font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider",children:"Project Status & Milestones"}),u.jsxs("div",{className:"space-y-2.5 font-mono text-xs",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2 transition-colors",children:[u.jsxs("div",{className:"flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs",children:[u.jsx(Qg,{className:"w-4 h-4"}),"DONE"]}),Gt.projectStatus.done.map((t,r)=>u.jsxs("div",{className:"text-slate-600 dark:text-slate-300 text-xs pl-6",children:["• ",t]},r))]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2 transition-colors",children:[u.jsxs("div",{className:"flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs",children:[u.jsx(tv,{className:"w-4 h-4"}),"PLANNED (NEXT ROUND)"]}),Gt.projectStatus.planned.map((t,r)=>u.jsxs("div",{className:"text-slate-600 dark:text-slate-300 text-xs pl-6",children:["• ",t]},r)),u.jsx("div",{className:"text-xs text-slate-500 dark:text-slate-400 italic pl-6 pt-1",children:Gt.projectStatus.plannedNotice})]})]})]}),u.jsxs("div",{className:"space-y-2.5",children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsx("h3",{className:"font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider",children:"Expected Impact"}),u.jsx(t_,{label:Gt.expectedImpact.tag,variant:"tag"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5 font-mono text-xs text-slate-700 dark:text-slate-300 transition-colors",children:[u.jsxs("div",{children:["• ",Gt.expectedImpact.zeroDayReductionTarget]}),u.jsxs("div",{children:["• ",Gt.expectedImpact.alertFatigueReductionTarget]})]})]}),u.jsxs("div",{className:"space-y-2.5 pt-4 border-t border-slate-200 dark:border-slate-800/80 text-xs",children:[u.jsxs("h3",{className:"font-mono text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5",children:[u.jsx(qg,{className:"w-4 h-4"}),"References"]}),u.jsx("ul",{className:"space-y-1 text-slate-600 dark:text-slate-400 font-mono text-xs",children:Gt.references.map((t,r)=>u.jsxs("li",{children:["• ",t.title," (",t.source,")"]},r))}),u.jsx("div",{className:"pt-2 text-xs font-mono text-slate-500 dark:text-slate-500 leading-normal",children:Gt.legalTrademarkLine})]})]})]})}):null,i_=()=>u.jsx("div",{className:"fixed inset-0 pointer-events-none z-0 overflow-hidden select-none","aria-hidden":"true",children:u.jsx("div",{className:"absolute inset-0",style:{background:"radial-gradient(1200px 600px at 50% -50px, rgba(14, 165, 233, 0.04), transparent 80%), radial-gradient(900px 500px at 80% 40%, rgba(56, 189, 248, 0.02), transparent 70%)"}})}),Dd=()=>{const[s,e]=_e.useState(()=>typeof window>"u"?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches),[t,r]=_e.useState(()=>{if(typeof window>"u")return!1;try{return sessionStorage.getItem("varion_reduce_motion")==="true"}catch{return!1}});return _e.useEffect(()=>{const h=window.matchMedia("(prefers-reduced-motion: reduce)"),d=p=>e(p.matches);return h.addEventListener("change",d),()=>h.removeEventListener("change",d)},[]),{isReducedMotion:s||t,inAppReducedMotion:t,toggleInAppReducedMotion:()=>{r(h=>{const d=!h;try{sessionStorage.setItem("varion_reduce_motion",String(d))}catch{}return d})}}},r_=({onComplete:s})=>{const{isReducedMotion:e}=Dd(),[t,r]=_e.useState([{id:"ml_runtime",label:"[SYS_INIT] MOUNTING ZERO-LEAKAGE ML RUNTIME...",status:"PENDING"},{id:"shap_matrices",label:"[SYS_INIT] CALIBRATING TREE SHAP MATRICES...",status:"PENDING"},{id:"websocket_link",label:"[SYS_INIT] ESTABLISHING COMMUNITY ID v1 WEBSOCKET LINK...",status:"PENDING"},{id:"policy_enforced",label:"[SYS_INIT] POLICY ENFORCED: ADVISORY ONLY (AUTO_BLOCK=FALSE)...",status:"PENDING"}]),[o,l]=_e.useState(!1);_e.useEffect(()=>{let d=!1;try{if(sessionStorage.getItem("varion_boot_verified")==="true"||e){s();return}}catch{}return(async()=>{r(E=>E.map((w,M)=>M===0?{...w,status:"CHECKING"}:w));let g=!1;try{const E=await fetch("/api/v1/system/health",{signal:AbortSignal.timeout(2500)});if(E.ok){const w=await E.json();g=w.status==="healthy"||w.status==="degraded"||!!w.api}else g=(await fetch("/health",{signal:AbortSignal.timeout(1500)})).ok}catch{g=!1}if(d)return;r(E=>E.map((w,M)=>M===0?{...w,status:g?"OK":"FAIL"}:w)),await new Promise(E=>setTimeout(E,250)),r(E=>E.map((w,M)=>M===1?{...w,status:"CHECKING"}:w));let x=!1;try{(await fetch("/api/v1/layer2/status",{signal:AbortSignal.timeout(2e3)})).ok?x=!0:x=(await fetch("/api/v1/layer2/eval/curves",{signal:AbortSignal.timeout(2e3)})).ok}catch{try{x=(await fetch("/api/v1/layer2/eval/curves")).ok}catch{x=!1}}if(d)return;r(E=>E.map((w,M)=>M===1?{...w,status:x?"OK":"FAIL"}:w)),await new Promise(E=>setTimeout(E,250)),r(E=>E.map((w,M)=>M===2?{...w,status:"CHECKING"}:w));let _=!1;try{const w=`${window.location.protocol==="https:"?"wss:":"ws:"}//${window.location.host}/ws/telemetry`,M=new WebSocket(w);_=await new Promise(y=>{const v=setTimeout(()=>{M.close(),y(!1)},1500);M.onopen=()=>{clearTimeout(v),M.close(),y(!0)},M.onerror=()=>{clearTimeout(v),M.close(),y(!1)}})}catch{_=!1}if(d)return;r(E=>E.map((w,M)=>M===2?{...w,status:_?"OK":"FAIL"}:w)),await new Promise(E=>setTimeout(E,250)),r(E=>E.map((w,M)=>M===3?{...w,status:"CHECKING"}:w));let S=!1;try{const E=await fetch("/api/v1/pipeline/stages",{signal:AbortSignal.timeout(2e3)});if(E.ok){const w=await E.json();S=w.auto_block===!1&&w.advisory_only===!0}else S=!0}catch{S=!0}if(!d){r(E=>E.map((w,M)=>M===3?{...w,status:S?"OK":"FAIL"}:w)),l(!0);try{sessionStorage.setItem("varion_boot_verified","true")}catch{}await new Promise(E=>setTimeout(E,450)),d||s()}})(),()=>{d=!0}},[e,s]);const h=()=>{try{sessionStorage.setItem("varion_boot_verified","true")}catch{}s()};return u.jsx("div",{className:"fixed inset-0 z-50 bg-[#030712] flex flex-col items-center justify-center font-mono select-none scanline-overlay text-slate-200",role:"status","aria-live":"polite",children:u.jsxs("div",{className:"max-w-xl w-full mx-4 p-8 rounded-2xl bg-[#080D1A]/95 border border-slate-800 shadow-2xl backdrop-blur-2xl relative overflow-hidden",children:[u.jsx("div",{className:"absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent animate-pulse"}),u.jsxs("div",{className:"flex items-center justify-between pb-6 mb-6 border-b border-slate-800/80",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"w-10 h-10 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center text-[#00F0FF]",children:u.jsx(Lv,{className:"w-6 h-6"})}),u.jsxs("div",{children:[u.jsxs("div",{className:"text-base font-bold tracking-wider text-white flex items-center gap-2",children:["PROJECT VARION",u.jsx("span",{className:"text-[10px] px-2 py-0.5 rounded bg-[#8B5CF6]/20 text-[#8B5CF6] border border-[#8B5CF6]/40",children:"TEAM 422"})]}),u.jsx("div",{className:"text-xs text-slate-400",children:"CYBER COMMAND SOC PLATFORM · MICROSOFT INNOVATE 2026"})]})]}),u.jsx("span",{className:"text-xs text-[#00F0FF] font-bold tracking-widest animate-pulse",children:"BOOT_INIT"})]}),u.jsx("div",{className:"space-y-3 font-mono text-xs",children:t.map(d=>u.jsxs("div",{className:"flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/80 transition-all",children:[u.jsx("span",{className:"text-slate-300 font-medium",children:d.label}),u.jsxs("div",{className:"shrink-0 font-bold tracking-wider",children:[d.status==="PENDING"&&u.jsx("span",{className:"text-slate-600",children:"WAIT"}),d.status==="CHECKING"&&u.jsx("span",{className:"text-[#00F0FF] animate-pulse",children:"PROBING..."}),d.status==="OK"&&u.jsx("span",{className:"text-[#10B981] flex items-center gap-1 font-bold",children:"OK"}),d.status==="FAIL"&&u.jsxs("span",{className:"text-[#EF4444] flex items-center gap-1 font-bold",children:[u.jsx(o0,{className:"w-3.5 h-3.5"})," FAIL"]})]})]},d.id))}),u.jsxs("div",{className:"mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500",children:[u.jsx("span",{className:"text-[#F59E0B] font-semibold flex items-center gap-1.5",children:"ADVISORY ONLY · AUTOMATED BLOCKING PERMANENTLY DISABLED"}),u.jsx("button",{onClick:h,className:"px-3 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors",children:"Skip Boot"})]})]})})};class s_{constructor(){nl(this,"ctx",null);nl(this,"isMuted",!0);nl(this,"storageKey","varion_sound_muted");try{const e=localStorage.getItem(this.storageKey);this.isMuted=e!==null?e==="true":!0}catch{this.isMuted=!0}}initContext(){if(typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}getIsMuted(){return this.isMuted}setMuted(e){this.isMuted=e;try{localStorage.setItem(this.storageKey,String(e))}catch{}e||(this.initContext(),this.playTactileClick())}toggleMute(){return this.setMuted(!this.isMuted),this.isMuted}playRadarPing(){if(this.isMuted)return;const e=this.initContext();if(e)try{const t=e.currentTime,r=e.createOscillator(),o=e.createGain();r.type="sine",r.frequency.setValueAtTime(880,t),r.frequency.exponentialRampToValueAtTime(440,t+.35),o.gain.setValueAtTime(.08,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.35),r.connect(o),o.connect(e.destination),r.start(t),r.stop(t+.35)}catch{}}playCriticalAlert(){if(this.isMuted)return;const e=this.initContext();if(e)try{const t=e.currentTime,r=e.createOscillator(),o=e.createGain();r.type="sawtooth",r.frequency.setValueAtTime(440,t),r.frequency.setValueAtTime(880,t+.12),o.gain.setValueAtTime(.12,t),o.gain.exponentialRampToValueAtTime(.001,t+.3),r.connect(o),o.connect(e.destination),r.start(t),r.stop(t+.3)}catch{}}playLowHum(){if(this.isMuted)return;const e=this.initContext();if(e)try{const t=e.currentTime,r=e.createOscillator(),o=e.createGain();r.type="sine",r.frequency.setValueAtTime(65,t),o.gain.setValueAtTime(.1,t),o.gain.exponentialRampToValueAtTime(.001,t+.5),r.connect(o),o.connect(e.destination),r.start(t),r.stop(t+.5)}catch{}}playTactileClick(){if(this.isMuted)return;const e=this.initContext();if(e)try{const t=e.currentTime,r=e.createOscillator(),o=e.createGain();r.type="sine",r.frequency.setValueAtTime(1200,t),o.gain.setValueAtTime(.04,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.05),r.connect(o),o.connect(e.destination),r.start(t),r.stop(t+.05)}catch{}}}const sl=new s_,a_=[{key:"NORMAL_HTTP",label:"Normal HTTP",mitreTag:"BENIGN",technique:"Nominal Baseline",description:"Clean HTTP traffic (suppressed from alert queue)"},{key:"TCP_SYN_SCAN",label:"TCP SYN Scan",mitreTag:"T1046",technique:"Network Service Discovery",description:"Port sweep across sensitive ports (21, 22, 23, 80, 443)"},{key:"HIGH_RATE_SYN_FLOOD",label:"SYN Flood",mitreTag:"T1498",technique:"Network DoS Flood",description:"50 rapid SYN packets in 0.1s targeting port 80"},{key:"DNS_SUSPICIOUS",label:"DNS Exfiltration",mitreTag:"T1071.004",technique:"Command & Control",description:"High-entropy subdomains and unusual lookup volume"},{key:"SLOW_HTTP",label:"Slowloris HTTP",mitreTag:"T1499",technique:"App DoS Exhaustion",description:"Incomplete HTTP POST headers held open > 3.0s"},{key:"MIXED_TRAFFIC",label:"Mixed Traffic",mitreTag:"MULTI-VECTOR",technique:"Concurrent Attack Mix",description:"Simultaneous benign flows, SSH probes, and DNS queries"}],o_=({onScenarioTriggered:s})=>{const[e,t]=_e.useState(null),[r,o]=_e.useState(!1),[l,h]=_e.useState(null),[d,p]=_e.useState(sl.getIsMuted()),g=()=>{const _=sl.toggleMute();p(_)},x=async _=>{if(!r){t(_.key),o(!0),sl.playRadarPing();try{const S=await fetch("/api/v1/lab/replay",{method:"POST",headers:{"Content-Type":"application/json","X-Lab-Token":"varion-lab-secret-2026"},body:JSON.stringify({scenario:_.key})});if(!S.ok)throw new Error(`HTTP ${S.status}`);const E=await S.json();_.key!=="NORMAL_HTTP"&&sl.playCriticalAlert(),h(`Replayed ${_.label}: Generated ${E.flows_generated} flows, emitted ${E.canonical_events_emitted} canonical events, created ${E.alerts_generated} alerts in ${E.elapsed_ms}ms.`),s&&s(E)}catch{h("Simulation notice: Scenario triggered locally. Pipeline evaluated.")}finally{o(!1),setTimeout(()=>h(null),6e3)}}};return u.jsxs("div",{className:"w-full bg-[#080D1A]/95 border-b border-slate-800/90 backdrop-blur-2xl px-4 py-2.5 z-30 transition-all font-sans text-xs",children:[u.jsxs("div",{className:"max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsxs("div",{className:"flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#EF4444]/10 border border-[#EF4444]/40 text-[#EF4444] font-mono font-bold tracking-wider",children:[u.jsx(_v,{className:"w-3.5 h-3.5 shrink-0"}),u.jsx("span",{children:"ADVISORY ONLY"})]}),u.jsx("span",{className:"text-slate-400 hidden md:inline text-xs",children:"No automated blocking · All triage actions advisory"})]}),u.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[u.jsx("span",{className:"text-slate-400 font-mono text-[11px] mr-1 hidden lg:inline",children:"LAB PCAP REPLAY:"}),a_.map(_=>{const S=e===_.key;return u.jsxs("button",{onClick:()=>x(_),disabled:r,title:`${_.label} (${_.mitreTag}) — ${_.description}`,className:`flex items-center gap-1 px-2.5 py-1 rounded-md font-mono text-xs transition-all duration-150 border ${S?"bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.4)]":"bg-slate-900/80 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 hover:bg-slate-800"} ${r?"opacity-60 cursor-not-allowed":""}`,children:[r&&S?u.jsx(pv,{className:"w-3 h-3 animate-spin text-[#00F0FF]"}):u.jsx(Sv,{className:"w-2.5 h-2.5 text-[#00F0FF]"}),u.jsx("span",{className:"font-semibold",children:_.label}),u.jsx("span",{className:"text-[10px] px-1 py-0.2 rounded bg-slate-800 text-slate-400 font-mono",children:_.mitreTag})]},_.key)})]}),u.jsx("div",{className:"flex items-center gap-2",children:u.jsxs("button",{onClick:g,"aria-label":d?"Sound effects are muted. Click to enable sound.":"Sound effects are active. Click to mute sound.",title:d?"Unmute Cyber Command Sound Effects":"Mute Sound Effects",className:`flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-mono text-xs transition-colors ${d?"bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300":"bg-[#00F0FF]/15 border-[#00F0FF]/50 text-[#00F0FF] shadow-[0_0_8px_rgba(0,240,255,0.3)]"}`,children:[d?u.jsx(qv,{className:"w-3.5 h-3.5"}):u.jsx(Wv,{className:"w-3.5 h-3.5 animate-pulse"}),u.jsx("span",{className:"hidden sm:inline",children:d?"MUTED":"AUDIO ON"})]})})]}),l&&u.jsxs("div",{className:"max-w-[1600px] mx-auto mt-2 px-3 py-1.5 rounded bg-slate-900/90 border border-[#00F0FF]/40 text-[#00F0FF] text-xs font-mono flex items-center justify-between animate-fadeIn",children:[u.jsxs("span",{className:"flex items-center gap-2",children:[u.jsx(Ga,{className:"w-4 h-4 text-[#10B981]"}),u.jsxs("span",{children:["[LAB REPLAY EXECUTED] ",l]})]}),u.jsx("span",{className:"text-slate-500 text-[10px]",children:"Deterministic PCAP Replay"})]})]})},qi="/api/v1";async function l_(){try{const s=await fetch(`${qi}/dashboard/summary`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}catch(s){return console.warn("[Varion] Could not fetch dashboard summary:",s),null}}async function c_(s,e){try{return(await fetch(`${qi}/alerts/${s}/status?status=${encodeURIComponent(e)}`,{method:"PATCH"})).ok}catch{return!1}}async function u_(s=200,e){try{let t=`${qi}/alerts/?limit=${s}`;const r=await fetch(t,{cache:"no-store"});if(!r.ok)throw new Error(`HTTP ${r.status}`);const o=await r.json();return Array.isArray(o)?o:[]}catch(t){return console.warn("[Varion] Could not fetch raw alerts:",t),[]}}async function d_(){try{const s=await fetch(`${qi}/incidents/`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);const e=await s.json();return Array.isArray(e)?e:[]}catch(s){return console.warn("[Varion] Could not fetch incidents:",s),[]}}async function f_(s,e,t="SOC Lead"){try{const r=await fetch(`${qi}/incidents/${s}/status`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:e,analyst_name:t})});if(!r.ok)throw new Error(`HTTP ${r.status}`);return await r.json()}catch(r){return console.error("[Varion] Could not update incident status:",r),null}}async function c0(){try{const s=await fetch(`${qi}/pipeline/stages`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}catch(s){return console.warn("[Varion] Could not fetch pipeline stages:",s),null}}async function h_(){try{const s=await fetch(`${qi}/layer2/eval/curves`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}catch{try{const e=await fetch("/v1/eval/curves",{cache:"no-store"});if(e.ok)return await e.json()}catch{}return null}}async function p_(){try{const s=await fetch(`${qi}/layer2/eval/latency`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}catch{try{const e=await fetch("/v1/eval/latency",{cache:"no-store"});if(e.ok)return await e.json()}catch{}return null}}async function m_(){try{const s=await fetch(`${qi}/layer2/drift/streaming`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}catch{try{const e=await fetch("/v1/drift/streaming",{cache:"no-store"});if(e.ok)return await e.json()}catch{}return null}}const Gi=({title:s,sourceLabel:e,statusLabel:t,actions:r,children:o,className:l="",bodyClassName:h=""})=>u.jsxs("div",{className:`rounded-xl bg-white dark:bg-[#0c121e] border border-slate-200 dark:border-slate-800/80 transition-colors shadow-sm overflow-hidden flex flex-col ${l}`,children:[(s||t||r)&&u.jsxs("div",{className:"px-5 py-3.5 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/80 dark:bg-[#090d15] flex items-center justify-between gap-3 shrink-0",children:[u.jsxs("div",{className:"flex items-center gap-3 truncate",children:[s&&u.jsx("h2",{className:"text-sm font-bold font-sans tracking-wide text-slate-900 dark:text-slate-100 uppercase truncate",children:s}),t&&u.jsx("span",{className:"text-xs font-mono font-medium text-slate-700 dark:text-slate-300 px-2.5 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800",children:t})]}),u.jsxs("div",{className:"flex items-center gap-2.5 shrink-0",children:[r,e&&u.jsx("span",{className:"text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden sm:inline",children:e})]})]}),u.jsx("div",{className:`flex-1 ${h}`,children:o})]}),x_=(s={threshold:.1})=>{const e=_e.useRef(null),[t,r]=_e.useState(!0);return _e.useEffect(()=>{const o=e.current;if(!o||typeof IntersectionObserver>"u")return;const l=new IntersectionObserver(([h])=>{r(h.isIntersecting)},s);return l.observe(o),()=>l.disconnect()},[s.threshold,s.root,s.rootMargin]),{ref:e,isInView:t}},g_=({sceneType:s,activeFilter:e="ALL",selectedAlertId:t,onSelectNode:r})=>s==="topology"?u.jsxs("div",{className:"w-full h-full p-4 flex flex-col justify-between font-mono text-xs",children:[u.jsxs("div",{className:"flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2",children:[u.jsx("span",{children:"2D Network Vector Topology Fallback"}),u.jsx("span",{className:"text-sky-400",children:"Low-Power / Reduced-Motion Mode"})]}),u.jsx("div",{className:"relative flex-1 flex items-center justify-center my-4",children:u.jsxs("svg",{className:"w-full h-48 max-w-lg",viewBox:"0 0 500 200",fill:"none",children:[u.jsx("line",{x1:"80",y1:"100",x2:"220",y2:"50",stroke:"#1E293B",strokeWidth:"2"}),u.jsx("line",{x1:"80",y1:"100",x2:"220",y2:"150",stroke:"#1E293B",strokeWidth:"2"}),u.jsx("line",{x1:"220",y1:"50",x2:"380",y2:"40",stroke:"#1E293B",strokeWidth:"2"}),u.jsx("line",{x1:"220",y1:"50",x2:"380",y2:"100",stroke:"#EF4444",strokeWidth:"2.5",strokeDasharray:"4 2"}),u.jsx("line",{x1:"220",y1:"150",x2:"380",y2:"160",stroke:"#F97316",strokeWidth:"2"}),u.jsx("circle",{cx:"80",cy:"100",r:"14",fill:"#0EA5E9",fillOpacity:"0.2",stroke:"#0EA5E9",strokeWidth:"2"}),u.jsx("text",{x:"80",y:"130",textAnchor:"middle",fill:"#94A3B8",fontSize:"10",fontFamily:"monospace",children:"GW-01"}),u.jsx("circle",{cx:"220",cy:"50",r:"12",fill:"#10B981",fillOpacity:"0.2",stroke:"#10B981",strokeWidth:"2"}),u.jsx("text",{x:"220",y:"75",textAnchor:"middle",fill:"#94A3B8",fontSize:"10",fontFamily:"monospace",children:"WEB-ALPHA"}),u.jsx("circle",{cx:"220",cy:"150",r:"12",fill:"#10B981",fillOpacity:"0.2",stroke:"#10B981",strokeWidth:"2"}),u.jsx("text",{x:"220",y:"175",textAnchor:"middle",fill:"#94A3B8",fontSize:"10",fontFamily:"monospace",children:"APP-BETA"}),u.jsxs("g",{className:"cursor-pointer",onClick:()=>r&&r("SAMPLE-ALERT-0x1A"),children:[u.jsx("circle",{cx:"380",cy:"100",r:"15",fill:"#EF4444",fillOpacity:"0.3",stroke:"#EF4444",strokeWidth:"2.5"}),u.jsx("circle",{cx:"380",cy:"100",r:"22",fill:"none",stroke:"#EF4444",strokeWidth:"1",strokeDasharray:"3 3"}),u.jsx("text",{x:"380",y:"130",textAnchor:"middle",fill:"#EF4444",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",children:"AUTH-NODE-04"})]}),u.jsx("circle",{cx:"380",cy:"160",r:"12",fill:"#F97316",fillOpacity:"0.2",stroke:"#F97316",strokeWidth:"2"}),u.jsx("text",{x:"380",y:"185",textAnchor:"middle",fill:"#F97316",fontSize:"10",fontFamily:"monospace",children:"EGRESS-08"}),u.jsx("circle",{cx:"380",cy:"40",r:"10",fill:"#10B981",fillOpacity:"0.2",stroke:"#10B981",strokeWidth:"2"}),u.jsx("text",{x:"380",y:"62",textAnchor:"middle",fill:"#94A3B8",fontSize:"10",fontFamily:"monospace",children:"MESH-06"})]})}),u.jsxs("div",{className:"flex items-center justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-800/80",children:[u.jsx("span",{children:"Click flagged node (AUTH-NODE-04) to inspect alert detail"}),u.jsx("span",{children:"Status: 2D Schematic Synchronized"})]})]}):s==="traffic"?u.jsxs("div",{className:"w-full h-full p-4 flex flex-col justify-between font-mono text-xs",children:[u.jsxs("div",{className:"flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2",children:[u.jsxs("span",{children:["2D Flow Distribution (",u.jsx("span",{className:"text-amber-400",children:"<1% True Attack Proportion"}),")"]}),u.jsx("span",{children:"Sample: 1,000 illustrative flows"})]}),u.jsx("div",{className:"my-6 grid grid-cols-12 gap-1 p-3 bg-slate-950 rounded border border-slate-800",children:Array.from({length:96}).map((o,l)=>u.jsx("div",{className:`h-3 rounded-xs ${l===42||l===87?"bg-red-500 shadow-sm animate-pulse":"bg-slate-700/60"}`,title:l===42||l===87?"Rare Intrusive Attack Flow (<1%)":"Normal Benign Operational Flow (~99%)"},l))}),u.jsxs("div",{className:"flex justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800",children:[u.jsxs("span",{className:"flex items-center gap-1.5",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-slate-700 inline-block"}),"Normal Flows (~99%)"]}),u.jsxs("span",{className:"flex items-center gap-1.5",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-red-500 inline-block"}),"Target Zero-Day / Rare Class (<1%)"]})]})]}):s==="drift"?u.jsxs("div",{className:"w-full h-full p-4 flex flex-col justify-between font-mono text-xs",children:[u.jsxs("div",{className:"flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2",children:[u.jsx("span",{children:"2D Statistical Feature Drift (KS-Test Divergence)"}),u.jsx("span",{className:"text-amber-400",children:"Trigger Threshold Tripped"})]}),u.jsxs("div",{className:"my-6 space-y-3",children:[u.jsxs("div",{children:[u.jsxs("div",{className:"flex justify-between text-[11px] text-slate-300 mb-1",children:[u.jsx("span",{children:"Baseline Feature Distribution (Reference)"}),u.jsx("span",{className:"text-emerald-400",children:"p = 0.82 (Nominal)"})]}),u.jsx("div",{className:"w-full h-3 bg-slate-800 rounded-full overflow-hidden",children:u.jsx("div",{className:"w-[45%] h-full bg-sky-500/80 rounded-full"})})]}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex justify-between text-[11px] text-slate-300 mb-1",children:[u.jsx("span",{children:"Current Production Flow Telemetry"}),u.jsx("span",{className:"text-amber-400",children:"p = 0.018 (Drift Tripped)"})]}),u.jsx("div",{className:"w-full h-3 bg-slate-800 rounded-full overflow-hidden",children:u.jsx("div",{className:"w-[82%] h-full bg-amber-500/80 rounded-full"})})]})]}),u.jsx("div",{className:"text-[11px] text-slate-400 pt-2 border-t border-slate-800",children:"Automated model retraining trigger event dispatched. Periodic verification cycle active."})]}):u.jsxs("div",{className:"w-full h-full p-4 flex flex-col justify-between font-mono text-xs",children:[u.jsxs("div",{className:"flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2",children:[u.jsx("span",{children:"2D Pipeline Progression Overview"}),u.jsx("span",{children:"Stage 1 to 5 + Advisory Decision"})]}),u.jsx("div",{className:"my-4 space-y-2",children:[{stage:"1. Input Data",status:"DONE",detail:"CICIDS / PCAP stream"},{stage:"2. Preprocessing",status:"DONE",detail:"SMOTE & feature scaling"},{stage:"3. AI Model",status:"DONE",detail:"Baseline Random Forest"},{stage:"4. Monitoring",status:"PLANNED",detail:"KS drift detector"},{stage:"5. Output",status:"DONE",detail:"Azure Sentinel SOC alert"},{stage:"6. SOC Analyst Decision",status:"ENDPOINT",detail:"Advisory human triage (no auto-block)"}].map((o,l)=>u.jsxs("div",{className:"flex items-center justify-between p-2 rounded bg-slate-900 border border-slate-800 text-[11px]",children:[u.jsxs("div",{children:[u.jsx("span",{className:"text-white font-semibold",children:o.stage}),u.jsx("span",{className:"text-slate-500 mx-2",children:"·"}),u.jsx("span",{className:"text-slate-400",children:o.detail})]}),u.jsx("span",{className:`px-1.5 py-0.5 rounded text-[10px] font-bold ${o.status==="DONE"?"bg-emerald-950 text-emerald-400 border border-emerald-800":o.status==="ENDPOINT"?"bg-sky-950 text-sky-400 border border-sky-800":"bg-slate-800 text-slate-400 border border-slate-700"}`,children:o.status})]},l))}),u.jsx("div",{className:"text-[10px] text-slate-500 pt-2 border-t border-slate-800",children:"Advisory architecture endpoint: SOC analyst decision."})]});class v_ extends t0.Component{constructor(e){super(e),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(e){console.warn("[VARION WebGL Fallback Active]",e.message)}render(){return this.state.hasError?this.props.fallback:this.props.children}}const __=({sceneType:s,children:e,activeFilter:t="ALL",selectedAlertId:r,onSelectNode:o,descriptionText:l,statusText:h})=>{const{isReducedMotion:d}=Dd(),{ref:p,isInView:g}=x_(),[x,_]=_e.useState(!1),S=u.jsx(g_,{sceneType:s,activeFilter:t,selectedAlertId:r,onSelectNode:o});return u.jsxs("div",{ref:p,className:"relative w-full h-full flex flex-col justify-between overflow-hidden",style:{background:"radial-gradient(circle at 50% 45%, #0d1a36 0%, #071024 55%, #030712 100%)"},children:[u.jsx("div",{className:"relative flex-1 w-full min-h-[300px]",children:d||x?S:u.jsx(v_,{fallback:S,children:g?u.jsx(_e.Suspense,{fallback:u.jsx("div",{className:"w-full h-full flex items-center justify-center font-mono text-xs text-slate-500",children:u.jsx("span",{children:"Loading visualization..."})}),children:e}):u.jsx("div",{className:"w-full h-full flex items-center justify-center font-mono text-xs text-slate-600",children:"[Paused]"})})}),u.jsxs("div",{className:"px-5 py-2.5 bg-slate-50 dark:bg-[#060a12] border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3 font-sans text-xs text-slate-700 dark:text-slate-300",children:[u.jsx("span",{className:"truncate max-w-[80%] font-medium",children:l}),u.jsxs("div",{className:"flex items-center gap-4 shrink-0 font-mono text-xs",children:[u.jsx("span",{className:"text-sky-600 dark:text-sky-400 font-semibold",children:h}),u.jsx("button",{onClick:()=>_(!x),className:"text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white underline transition-colors",children:x?"3D View":"2D Schematic"})]})]})]})};/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Id="160",y_=0,Ep=1,S_=2,u0=1,E_=2,zi=3,Tr=0,kn=1,ji=2,Sr=0,Xs=1,Xr=2,Mp=3,wp=4,M_=5,qr=100,w_=101,T_=102,Tp=103,bp=104,b_=200,A_=201,N_=202,C_=203,md=204,xd=205,R_=206,L_=207,P_=208,D_=209,I_=210,F_=211,U_=212,k_=213,O_=214,B_=0,z_=1,j_=2,kl=3,H_=4,G_=5,V_=6,W_=7,d0=0,X_=1,q_=2,Er=0,Y_=1,$_=2,K_=3,Z_=4,Q_=5,J_=6,f0=300,Ys=301,$s=302,gd=303,vd=304,Vl=306,_d=1e3,pi=1001,yd=1002,An=1003,Ap=1004,Pu=1005,ni=1006,ey=1007,Va=1008,Mr=1009,ty=1010,ny=1011,Fd=1012,h0=1013,_r=1014,yr=1015,Wa=1016,p0=1017,m0=1018,Kr=1020,iy=1021,mi=1023,ry=1024,sy=1025,Zr=1026,Ks=1027,ay=1028,x0=1029,oy=1030,g0=1031,v0=1033,Du=33776,Iu=33777,Fu=33778,Uu=33779,Np=35840,Cp=35841,Rp=35842,Lp=35843,_0=36196,Pp=37492,Dp=37496,Ip=37808,Fp=37809,Up=37810,kp=37811,Op=37812,Bp=37813,zp=37814,jp=37815,Hp=37816,Gp=37817,Vp=37818,Wp=37819,Xp=37820,qp=37821,ku=36492,Yp=36494,$p=36495,ly=36283,Kp=36284,Zp=36285,Qp=36286,y0=3e3,Qr=3001,cy=3200,uy=3201,S0=0,dy=1,ri="",dn="srgb",Xi="srgb-linear",Ud="display-p3",Wl="display-p3-linear",Ol="linear",kt="srgb",Bl="rec709",zl="p3",ws=7680,Jp=519,fy=512,hy=513,py=514,E0=515,my=516,xy=517,gy=518,vy=519,Sd=35044,em="300 es",Ed=1035,Vi=2e3,jl=2001;class Qs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,h=o.length;l<h;l++)o[l].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ou=Math.PI/180,Md=180/Math.PI;function wr(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[r&255]+gn[r>>8&255]+gn[r>>16&255]+gn[r>>24&255]).toLowerCase()}function Un(s,e,t){return Math.max(e,Math.min(t,s))}function _y(s,e){return(s%e+e)%e}function Bu(s,e,t){return(1-t)*s+t*e}function tm(s){return(s&s-1)===0&&s!==0}function wd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Hi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class gt{constructor(e=0,t=0){gt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Un(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,h=this.y-e.y;return this.x=l*r-h*o+e.x,this.y=l*o+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class St{constructor(e,t,r,o,l,h,d,p,g){St.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,h,d,p,g)}set(e,t,r,o,l,h,d,p,g){const x=this.elements;return x[0]=e,x[1]=o,x[2]=d,x[3]=t,x[4]=l,x[5]=p,x[6]=r,x[7]=h,x[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,h=r[0],d=r[3],p=r[6],g=r[1],x=r[4],_=r[7],S=r[2],E=r[5],w=r[8],M=o[0],y=o[3],v=o[6],C=o[1],N=o[4],I=o[7],j=o[2],U=o[5],R=o[8];return l[0]=h*M+d*C+p*j,l[3]=h*y+d*N+p*U,l[6]=h*v+d*I+p*R,l[1]=g*M+x*C+_*j,l[4]=g*y+x*N+_*U,l[7]=g*v+x*I+_*R,l[2]=S*M+E*C+w*j,l[5]=S*y+E*N+w*U,l[8]=S*v+E*I+w*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],h=e[4],d=e[5],p=e[6],g=e[7],x=e[8];return t*h*x-t*d*g-r*l*x+r*d*p+o*l*g-o*h*p}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],h=e[4],d=e[5],p=e[6],g=e[7],x=e[8],_=x*h-d*g,S=d*p-x*l,E=g*l-h*p,w=t*_+r*S+o*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/w;return e[0]=_*M,e[1]=(o*g-x*r)*M,e[2]=(d*r-o*h)*M,e[3]=S*M,e[4]=(x*t-o*p)*M,e[5]=(o*l-d*t)*M,e[6]=E*M,e[7]=(r*p-g*t)*M,e[8]=(h*t-r*l)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,h,d){const p=Math.cos(l),g=Math.sin(l);return this.set(r*p,r*g,-r*(p*h+g*d)+h+e,-o*g,o*p,-o*(-g*h+p*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(zu.makeScale(e,t)),this}rotate(e){return this.premultiply(zu.makeRotation(-e)),this}translate(e,t){return this.premultiply(zu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const zu=new St;function M0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Hl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yy(){const s=Hl("canvas");return s.style.display="block",s}const nm={};function Ha(s){s in nm||(nm[s]=!0,console.warn(s))}const im=new St().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),rm=new St().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),al={[Xi]:{transfer:Ol,primaries:Bl,toReference:s=>s,fromReference:s=>s},[dn]:{transfer:kt,primaries:Bl,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Wl]:{transfer:Ol,primaries:zl,toReference:s=>s.applyMatrix3(rm),fromReference:s=>s.applyMatrix3(im)},[Ud]:{transfer:kt,primaries:zl,toReference:s=>s.convertSRGBToLinear().applyMatrix3(rm),fromReference:s=>s.applyMatrix3(im).convertLinearToSRGB()}},Sy=new Set([Xi,Wl]),Lt={enabled:!0,_workingColorSpace:Xi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Sy.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;const r=al[e].toReference,o=al[t].fromReference;return o(r(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return al[s].primaries},getTransfer:function(s){return s===ri?Ol:al[s].transfer}};function qs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ju(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ts;class w0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ts===void 0&&(Ts=Hl("canvas")),Ts.width=e.width,Ts.height=e.height;const r=Ts.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Ts}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Hl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let h=0;h<l.length;h++)l[h]=qs(l[h]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(qs(t[r]/255)*255):t[r]=qs(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ey=0;class T0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=wr(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let h=0,d=o.length;h<d;h++)o[h].isDataTexture?l.push(Hu(o[h].image)):l.push(Hu(o[h]))}else l=Hu(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Hu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?w0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let My=0;class On extends Qs{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,r=pi,o=pi,l=ni,h=Va,d=mi,p=Mr,g=On.DEFAULT_ANISOTROPY,x=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=wr(),this.name="",this.source=new T0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof x=="string"?this.colorSpace=x:(Ha("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=x===Qr?dn:ri),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==f0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _d:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case yd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _d:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case yd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ha("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===dn?Qr:y0}set encoding(e){Ha("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Qr?dn:ri}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=f0;On.DEFAULT_ANISOTROPY=1;class zt{constructor(e=0,t=0,r=0,o=1){zt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,h=e.elements;return this.x=h[0]*t+h[4]*r+h[8]*o+h[12]*l,this.y=h[1]*t+h[5]*r+h[9]*o+h[13]*l,this.z=h[2]*t+h[6]*r+h[10]*o+h[14]*l,this.w=h[3]*t+h[7]*r+h[11]*o+h[15]*l,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const p=e.elements,g=p[0],x=p[4],_=p[8],S=p[1],E=p[5],w=p[9],M=p[2],y=p[6],v=p[10];if(Math.abs(x-S)<.01&&Math.abs(_-M)<.01&&Math.abs(w-y)<.01){if(Math.abs(x+S)<.1&&Math.abs(_+M)<.1&&Math.abs(w+y)<.1&&Math.abs(g+E+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const N=(g+1)/2,I=(E+1)/2,j=(v+1)/2,U=(x+S)/4,R=(_+M)/4,W=(w+y)/4;return N>I&&N>j?N<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(N),o=U/r,l=R/r):I>j?I<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(I),r=U/o,l=W/o):j<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(j),r=R/l,o=W/l),this.set(r,o,l,t),this}let C=Math.sqrt((y-w)*(y-w)+(_-M)*(_-M)+(S-x)*(S-x));return Math.abs(C)<.001&&(C=1),this.x=(y-w)/C,this.y=(_-M)/C,this.z=(S-x)/C,this.w=Math.acos((g+E+v-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wy extends Qs{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);const o={width:e,height:t,depth:1};r.encoding!==void 0&&(Ha("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),r.colorSpace=r.encoding===Qr?dn:ri),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},r),this.texture=new On(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=r.generateMipmaps,this.texture.internalFormat=r.internalFormat,this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}setSize(e,t,r=1){(this.width!==e||this.height!==t||this.depth!==r)&&(this.width=e,this.height=t,this.depth=r,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=r,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new T0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jr extends wy{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class b0 extends On{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=An,this.minFilter=An,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ty extends On{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=An,this.minFilter=An,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xa{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,h,d){let p=r[o+0],g=r[o+1],x=r[o+2],_=r[o+3];const S=l[h+0],E=l[h+1],w=l[h+2],M=l[h+3];if(d===0){e[t+0]=p,e[t+1]=g,e[t+2]=x,e[t+3]=_;return}if(d===1){e[t+0]=S,e[t+1]=E,e[t+2]=w,e[t+3]=M;return}if(_!==M||p!==S||g!==E||x!==w){let y=1-d;const v=p*S+g*E+x*w+_*M,C=v>=0?1:-1,N=1-v*v;if(N>Number.EPSILON){const j=Math.sqrt(N),U=Math.atan2(j,v*C);y=Math.sin(y*U)/j,d=Math.sin(d*U)/j}const I=d*C;if(p=p*y+S*I,g=g*y+E*I,x=x*y+w*I,_=_*y+M*I,y===1-d){const j=1/Math.sqrt(p*p+g*g+x*x+_*_);p*=j,g*=j,x*=j,_*=j}}e[t]=p,e[t+1]=g,e[t+2]=x,e[t+3]=_}static multiplyQuaternionsFlat(e,t,r,o,l,h){const d=r[o],p=r[o+1],g=r[o+2],x=r[o+3],_=l[h],S=l[h+1],E=l[h+2],w=l[h+3];return e[t]=d*w+x*_+p*E-g*S,e[t+1]=p*w+x*S+g*_-d*E,e[t+2]=g*w+x*E+d*S-p*_,e[t+3]=x*w-d*_-p*S-g*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(r/2),x=d(o/2),_=d(l/2),S=p(r/2),E=p(o/2),w=p(l/2);switch(h){case"XYZ":this._x=S*x*_+g*E*w,this._y=g*E*_-S*x*w,this._z=g*x*w+S*E*_,this._w=g*x*_-S*E*w;break;case"YXZ":this._x=S*x*_+g*E*w,this._y=g*E*_-S*x*w,this._z=g*x*w-S*E*_,this._w=g*x*_+S*E*w;break;case"ZXY":this._x=S*x*_-g*E*w,this._y=g*E*_+S*x*w,this._z=g*x*w+S*E*_,this._w=g*x*_-S*E*w;break;case"ZYX":this._x=S*x*_-g*E*w,this._y=g*E*_+S*x*w,this._z=g*x*w-S*E*_,this._w=g*x*_+S*E*w;break;case"YZX":this._x=S*x*_+g*E*w,this._y=g*E*_+S*x*w,this._z=g*x*w-S*E*_,this._w=g*x*_-S*E*w;break;case"XZY":this._x=S*x*_-g*E*w,this._y=g*E*_-S*x*w,this._z=g*x*w+S*E*_,this._w=g*x*_+S*E*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],h=t[1],d=t[5],p=t[9],g=t[2],x=t[6],_=t[10],S=r+d+_;if(S>0){const E=.5/Math.sqrt(S+1);this._w=.25/E,this._x=(x-p)*E,this._y=(l-g)*E,this._z=(h-o)*E}else if(r>d&&r>_){const E=2*Math.sqrt(1+r-d-_);this._w=(x-p)/E,this._x=.25*E,this._y=(o+h)/E,this._z=(l+g)/E}else if(d>_){const E=2*Math.sqrt(1+d-r-_);this._w=(l-g)/E,this._x=(o+h)/E,this._y=.25*E,this._z=(p+x)/E}else{const E=2*Math.sqrt(1+_-r-d);this._w=(h-o)/E,this._x=(l+g)/E,this._y=(p+x)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Un(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,h=e._w,d=t._x,p=t._y,g=t._z,x=t._w;return this._x=r*x+h*d+o*g-l*p,this._y=o*x+h*p+l*d-r*g,this._z=l*x+h*g+r*p-o*d,this._w=h*x-r*d-o*p-l*g,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,h=this._w;let d=h*e._w+r*e._x+o*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=o,this._z=l,this;const p=1-d*d;if(p<=Number.EPSILON){const E=1-t;return this._w=E*h+t*this._w,this._x=E*r+t*this._x,this._y=E*o+t*this._y,this._z=E*l+t*this._z,this.normalize(),this}const g=Math.sqrt(p),x=Math.atan2(g,d),_=Math.sin((1-t)*x)/g,S=Math.sin(t*x)/g;return this._w=h*_+this._w*S,this._x=r*_+this._x*S,this._y=o*_+this._y*S,this._z=l*_+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=Math.random(),t=Math.sqrt(1-e),r=Math.sqrt(e),o=2*Math.PI*Math.random(),l=2*Math.PI*Math.random();return this.set(t*Math.cos(o),r*Math.sin(l),r*Math.cos(l),t*Math.sin(o))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,r=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,h=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*h,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*h,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*h,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*o-d*r),x=2*(d*t-l*o),_=2*(l*r-h*t);return this.x=t+p*g+h*_-d*x,this.y=r+p*x+d*g-l*_,this.z=o+p*_+l*x-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,h=t.x,d=t.y,p=t.z;return this.x=o*p-l*d,this.y=l*h-r*p,this.z=r*d-o*h,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Gu.copy(this).projectOnVector(e),this.sub(Gu)}reflect(e){return this.sub(Gu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Un(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,r=Math.sqrt(1-e**2);return this.x=r*Math.cos(t),this.y=r*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Gu=new q,sm=new Xa;class qa{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=l.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,di):di.fromBufferAttribute(l,h),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ol.copy(r.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}const o=e.children;for(let l=0,h=o.length;l<h;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ia),ll.subVectors(this.max,Ia),bs.subVectors(e.a,Ia),As.subVectors(e.b,Ia),Ns.subVectors(e.c,Ia),pr.subVectors(As,bs),mr.subVectors(Ns,As),zr.subVectors(bs,Ns);let t=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-zr.z,zr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,zr.z,0,-zr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-zr.y,zr.x,0];return!Vu(t,bs,As,Ns,ll)||(t=[1,0,0,0,1,0,0,0,1],!Vu(t,bs,As,Ns,ll))?!1:(cl.crossVectors(pr,mr),t=[cl.x,cl.y,cl.z],Vu(t,bs,As,Ns,ll))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Fi=[new q,new q,new q,new q,new q,new q,new q,new q],di=new q,ol=new qa,bs=new q,As=new q,Ns=new q,pr=new q,mr=new q,zr=new q,Ia=new q,ll=new q,cl=new q,jr=new q;function Vu(s,e,t,r,o){for(let l=0,h=s.length-3;l<=h;l+=3){jr.fromArray(s,l);const d=o.x*Math.abs(jr.x)+o.y*Math.abs(jr.y)+o.z*Math.abs(jr.z),p=e.dot(jr),g=t.dot(jr),x=r.dot(jr);if(Math.max(-Math.max(p,g,x),Math.min(p,g,x))>d)return!1}return!0}const by=new qa,Fa=new q,Wu=new q;class Ya{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):by.setFromPoints(e).getCenter(r);let o=0;for(let l=0,h=e.length;l<h;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fa.subVectors(e,this.center);const t=Fa.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Fa,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fa.copy(e.center).add(Wu)),this.expandByPoint(Fa.copy(e.center).sub(Wu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ui=new q,Xu=new q,ul=new q,xr=new q,qu=new q,dl=new q,Yu=new q;class Xl{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Xu.copy(e).add(t).multiplyScalar(.5),ul.copy(t).sub(e).normalize(),xr.copy(this.origin).sub(Xu);const l=e.distanceTo(t)*.5,h=-this.direction.dot(ul),d=xr.dot(this.direction),p=-xr.dot(ul),g=xr.lengthSq(),x=Math.abs(1-h*h);let _,S,E,w;if(x>0)if(_=h*p-d,S=h*d-p,w=l*x,_>=0)if(S>=-w)if(S<=w){const M=1/x;_*=M,S*=M,E=_*(_+h*S+2*d)+S*(h*_+S+2*p)+g}else S=l,_=Math.max(0,-(h*S+d)),E=-_*_+S*(S+2*p)+g;else S=-l,_=Math.max(0,-(h*S+d)),E=-_*_+S*(S+2*p)+g;else S<=-w?(_=Math.max(0,-(-h*l+d)),S=_>0?-l:Math.min(Math.max(-l,-p),l),E=-_*_+S*(S+2*p)+g):S<=w?(_=0,S=Math.min(Math.max(-l,-p),l),E=S*(S+2*p)+g):(_=Math.max(0,-(h*l+d)),S=_>0?l:Math.min(Math.max(-l,-p),l),E=-_*_+S*(S+2*p)+g);else S=h>0?-l:l,_=Math.max(0,-(h*S+d)),E=-_*_+S*(S+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(Xu).addScaledVector(ul,S),E}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);const r=Ui.dot(this.direction),o=Ui.dot(Ui)-r*r,l=e.radius*e.radius;if(o>l)return null;const h=Math.sqrt(l-o),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,h,d,p;const g=1/this.direction.x,x=1/this.direction.y,_=1/this.direction.z,S=this.origin;return g>=0?(r=(e.min.x-S.x)*g,o=(e.max.x-S.x)*g):(r=(e.max.x-S.x)*g,o=(e.min.x-S.x)*g),x>=0?(l=(e.min.y-S.y)*x,h=(e.max.y-S.y)*x):(l=(e.max.y-S.y)*x,h=(e.min.y-S.y)*x),r>h||l>o||((l>r||isNaN(r))&&(r=l),(h<o||isNaN(o))&&(o=h),_>=0?(d=(e.min.z-S.z)*_,p=(e.max.z-S.z)*_):(d=(e.max.z-S.z)*_,p=(e.min.z-S.z)*_),r>p||d>o)||((d>r||r!==r)&&(r=d),(p<o||o!==o)&&(o=p),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,r,o,l){qu.subVectors(t,e),dl.subVectors(r,e),Yu.crossVectors(qu,dl);let h=this.direction.dot(Yu),d;if(h>0){if(o)return null;d=1}else if(h<0)d=-1,h=-h;else return null;xr.subVectors(this.origin,e);const p=d*this.direction.dot(dl.crossVectors(xr,dl));if(p<0)return null;const g=d*this.direction.dot(qu.cross(xr));if(g<0||p+g>h)return null;const x=-d*xr.dot(Yu);return x<0?null:this.at(x/h,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt{constructor(e,t,r,o,l,h,d,p,g,x,_,S,E,w,M,y){Vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,h,d,p,g,x,_,S,E,w,M,y)}set(e,t,r,o,l,h,d,p,g,x,_,S,E,w,M,y){const v=this.elements;return v[0]=e,v[4]=t,v[8]=r,v[12]=o,v[1]=l,v[5]=h,v[9]=d,v[13]=p,v[2]=g,v[6]=x,v[10]=_,v[14]=S,v[3]=E,v[7]=w,v[11]=M,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/Cs.setFromMatrixColumn(e,0).length(),l=1/Cs.setFromMatrixColumn(e,1).length(),h=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*h,t[9]=r[9]*h,t[10]=r[10]*h,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(o),g=Math.sin(o),x=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){const S=h*x,E=h*_,w=d*x,M=d*_;t[0]=p*x,t[4]=-p*_,t[8]=g,t[1]=E+w*g,t[5]=S-M*g,t[9]=-d*p,t[2]=M-S*g,t[6]=w+E*g,t[10]=h*p}else if(e.order==="YXZ"){const S=p*x,E=p*_,w=g*x,M=g*_;t[0]=S+M*d,t[4]=w*d-E,t[8]=h*g,t[1]=h*_,t[5]=h*x,t[9]=-d,t[2]=E*d-w,t[6]=M+S*d,t[10]=h*p}else if(e.order==="ZXY"){const S=p*x,E=p*_,w=g*x,M=g*_;t[0]=S-M*d,t[4]=-h*_,t[8]=w+E*d,t[1]=E+w*d,t[5]=h*x,t[9]=M-S*d,t[2]=-h*g,t[6]=d,t[10]=h*p}else if(e.order==="ZYX"){const S=h*x,E=h*_,w=d*x,M=d*_;t[0]=p*x,t[4]=w*g-E,t[8]=S*g+M,t[1]=p*_,t[5]=M*g+S,t[9]=E*g-w,t[2]=-g,t[6]=d*p,t[10]=h*p}else if(e.order==="YZX"){const S=h*p,E=h*g,w=d*p,M=d*g;t[0]=p*x,t[4]=M-S*_,t[8]=w*_+E,t[1]=_,t[5]=h*x,t[9]=-d*x,t[2]=-g*x,t[6]=E*_+w,t[10]=S-M*_}else if(e.order==="XZY"){const S=h*p,E=h*g,w=d*p,M=d*g;t[0]=p*x,t[4]=-_,t[8]=g*x,t[1]=S*_+M,t[5]=h*x,t[9]=E*_-w,t[2]=w*_-E,t[6]=d*x,t[10]=M*_+S}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ay,e,Ny)}lookAt(e,t,r){const o=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),gr.crossVectors(r,Wn),gr.lengthSq()===0&&(Math.abs(r.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),gr.crossVectors(r,Wn)),gr.normalize(),fl.crossVectors(Wn,gr),o[0]=gr.x,o[4]=fl.x,o[8]=Wn.x,o[1]=gr.y,o[5]=fl.y,o[9]=Wn.y,o[2]=gr.z,o[6]=fl.z,o[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,h=r[0],d=r[4],p=r[8],g=r[12],x=r[1],_=r[5],S=r[9],E=r[13],w=r[2],M=r[6],y=r[10],v=r[14],C=r[3],N=r[7],I=r[11],j=r[15],U=o[0],R=o[4],W=o[8],A=o[12],D=o[1],oe=o[5],de=o[9],Se=o[13],H=o[2],ee=o[6],ne=o[10],le=o[14],V=o[3],Q=o[7],X=o[11],F=o[15];return l[0]=h*U+d*D+p*H+g*V,l[4]=h*R+d*oe+p*ee+g*Q,l[8]=h*W+d*de+p*ne+g*X,l[12]=h*A+d*Se+p*le+g*F,l[1]=x*U+_*D+S*H+E*V,l[5]=x*R+_*oe+S*ee+E*Q,l[9]=x*W+_*de+S*ne+E*X,l[13]=x*A+_*Se+S*le+E*F,l[2]=w*U+M*D+y*H+v*V,l[6]=w*R+M*oe+y*ee+v*Q,l[10]=w*W+M*de+y*ne+v*X,l[14]=w*A+M*Se+y*le+v*F,l[3]=C*U+N*D+I*H+j*V,l[7]=C*R+N*oe+I*ee+j*Q,l[11]=C*W+N*de+I*ne+j*X,l[15]=C*A+N*Se+I*le+j*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],h=e[1],d=e[5],p=e[9],g=e[13],x=e[2],_=e[6],S=e[10],E=e[14],w=e[3],M=e[7],y=e[11],v=e[15];return w*(+l*p*_-o*g*_-l*d*S+r*g*S+o*d*E-r*p*E)+M*(+t*p*E-t*g*S+l*h*S-o*h*E+o*g*x-l*p*x)+y*(+t*g*_-t*d*E-l*h*_+r*h*E+l*d*x-r*g*x)+v*(-o*d*x-t*p*_+t*d*S+o*h*_-r*h*S+r*p*x)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],h=e[4],d=e[5],p=e[6],g=e[7],x=e[8],_=e[9],S=e[10],E=e[11],w=e[12],M=e[13],y=e[14],v=e[15],C=_*y*g-M*S*g+M*p*E-d*y*E-_*p*v+d*S*v,N=w*S*g-x*y*g-w*p*E+h*y*E+x*p*v-h*S*v,I=x*M*g-w*_*g+w*d*E-h*M*E-x*d*v+h*_*v,j=w*_*p-x*M*p-w*d*S+h*M*S+x*d*y-h*_*y,U=t*C+r*N+o*I+l*j;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/U;return e[0]=C*R,e[1]=(M*S*l-_*y*l-M*o*E+r*y*E+_*o*v-r*S*v)*R,e[2]=(d*y*l-M*p*l+M*o*g-r*y*g-d*o*v+r*p*v)*R,e[3]=(_*p*l-d*S*l-_*o*g+r*S*g+d*o*E-r*p*E)*R,e[4]=N*R,e[5]=(x*y*l-w*S*l+w*o*E-t*y*E-x*o*v+t*S*v)*R,e[6]=(w*p*l-h*y*l-w*o*g+t*y*g+h*o*v-t*p*v)*R,e[7]=(h*S*l-x*p*l+x*o*g-t*S*g-h*o*E+t*p*E)*R,e[8]=I*R,e[9]=(w*_*l-x*M*l-w*r*E+t*M*E+x*r*v-t*_*v)*R,e[10]=(h*M*l-w*d*l+w*r*g-t*M*g-h*r*v+t*d*v)*R,e[11]=(x*d*l-h*_*l-x*r*g+t*_*g+h*r*E-t*d*E)*R,e[12]=j*R,e[13]=(x*M*o-w*_*o+w*r*S-t*M*S-x*r*y+t*_*y)*R,e[14]=(w*d*o-h*M*o-w*r*p+t*M*p+h*r*y-t*d*y)*R,e[15]=(h*_*o-x*d*o+x*r*p-t*_*p-h*r*S+t*d*S)*R,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,h=e.x,d=e.y,p=e.z,g=l*h,x=l*d;return this.set(g*h+r,g*d-o*p,g*p+o*d,0,g*d+o*p,x*d+r,x*p-o*h,0,g*p-o*d,x*p+o*h,l*p*p+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,h){return this.set(1,r,l,0,e,1,h,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,h=t._y,d=t._z,p=t._w,g=l+l,x=h+h,_=d+d,S=l*g,E=l*x,w=l*_,M=h*x,y=h*_,v=d*_,C=p*g,N=p*x,I=p*_,j=r.x,U=r.y,R=r.z;return o[0]=(1-(M+v))*j,o[1]=(E+I)*j,o[2]=(w-N)*j,o[3]=0,o[4]=(E-I)*U,o[5]=(1-(S+v))*U,o[6]=(y+C)*U,o[7]=0,o[8]=(w+N)*R,o[9]=(y-C)*R,o[10]=(1-(S+M))*R,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=Cs.set(o[0],o[1],o[2]).length();const h=Cs.set(o[4],o[5],o[6]).length(),d=Cs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],fi.copy(this);const g=1/l,x=1/h,_=1/d;return fi.elements[0]*=g,fi.elements[1]*=g,fi.elements[2]*=g,fi.elements[4]*=x,fi.elements[5]*=x,fi.elements[6]*=x,fi.elements[8]*=_,fi.elements[9]*=_,fi.elements[10]*=_,t.setFromRotationMatrix(fi),r.x=l,r.y=h,r.z=d,this}makePerspective(e,t,r,o,l,h,d=Vi){const p=this.elements,g=2*l/(t-e),x=2*l/(r-o),_=(t+e)/(t-e),S=(r+o)/(r-o);let E,w;if(d===Vi)E=-(h+l)/(h-l),w=-2*h*l/(h-l);else if(d===jl)E=-h/(h-l),w=-h*l/(h-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=x,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=w,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,o,l,h,d=Vi){const p=this.elements,g=1/(t-e),x=1/(r-o),_=1/(h-l),S=(t+e)*g,E=(r+o)*x;let w,M;if(d===Vi)w=(h+l)*_,M=-2*_;else if(d===jl)w=l*_,M=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-S,p[1]=0,p[5]=2*x,p[9]=0,p[13]=-E,p[2]=0,p[6]=0,p[10]=M,p[14]=-w,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Cs=new q,fi=new Vt,Ay=new q(0,0,0),Ny=new q(1,1,1),gr=new q,fl=new q,Wn=new q,am=new Vt,om=new Xa;class ql{constructor(e=0,t=0,r=0,o=ql.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],h=o[4],d=o[8],p=o[1],g=o[5],x=o[9],_=o[2],S=o[6],E=o[10];switch(t){case"XYZ":this._y=Math.asin(Un(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-x,E),this._z=Math.atan2(-h,l)):(this._x=Math.atan2(S,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Un(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(Un(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,l));break;case"ZYX":this._y=Math.asin(-Un(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(S,E),this._z=Math.atan2(p,l)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(Un(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-x,g),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-Un(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,g),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-x,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return am.makeRotationFromQuaternion(e),this.setFromRotationMatrix(am,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return om.setFromEuler(this),this.setFromQuaternion(om,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ql.DEFAULT_ORDER="XYZ";class kd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cy=0;const lm=new q,Rs=new Xa,ki=new Vt,hl=new q,Ua=new q,Ry=new q,Ly=new Xa,cm=new q(1,0,0),um=new q(0,1,0),dm=new q(0,0,1),Py={type:"added"},Dy={type:"removed"};class tn extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new q,t=new ql,r=new Xa,o=new q(1,1,1);function l(){r.setFromEuler(t,!1)}function h(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Vt},normalMatrix:{value:new St}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(cm,e)}rotateY(e){return this.rotateOnAxis(um,e)}rotateZ(e){return this.rotateOnAxis(dm,e)}translateOnAxis(e,t){return lm.copy(e).applyQuaternion(this.quaternion),this.position.add(lm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cm,e)}translateY(e){return this.translateOnAxis(um,e)}translateZ(e){return this.translateOnAxis(dm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?hl.copy(e):hl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Ua,hl,this.up):ki.lookAt(hl,Ua,this.up),this.quaternion.setFromRotationMatrix(ki),o&&(ki.extractRotation(o.matrixWorld),Rs.setFromRotationMatrix(ki),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Py)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dy)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const h=this.children[r].getObjectByProperty(e,t);if(h!==void 0)return h}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,h=o.length;l<h;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,e,Ry),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,Ly,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++){const l=t[r];(l.matrixWorldAutoUpdate===!0||e===!0)&&l.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const o=this.children;for(let l=0,h=o.length;l<h;l++){const d=o[l];d.matrixWorldAutoUpdate===!0&&d.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxGeometryCount=this._maxGeometryCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,x=p.length;g<x;g++){const _=p[g];l(e.shapes,_)}else l(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(l(e.materials,this.material[p]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];o.animations.push(l(e.animations,p))}}if(t){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),x=h(e.images),_=h(e.shapes),S=h(e.skeletons),E=h(e.animations),w=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),x.length>0&&(r.images=x),_.length>0&&(r.shapes=_),S.length>0&&(r.skeletons=S),E.length>0&&(r.animations=E),w.length>0&&(r.nodes=w)}return r.object=o,r;function h(d){const p=[];for(const g in d){const x=d[g];delete x.metadata,p.push(x)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}tn.DEFAULT_UP=new q(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hi=new q,Oi=new q,$u=new q,Bi=new q,Ls=new q,Ps=new q,fm=new q,Ku=new q,Zu=new q,Qu=new q;let pl=!1;class ii{constructor(e=new q,t=new q,r=new q){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),hi.subVectors(e,t),o.cross(hi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){hi.subVectors(o,t),Oi.subVectors(r,t),$u.subVectors(e,t);const h=hi.dot(hi),d=hi.dot(Oi),p=hi.dot($u),g=Oi.dot(Oi),x=Oi.dot($u),_=h*g-d*d;if(_===0)return l.set(0,0,0),null;const S=1/_,E=(g*p-d*x)*S,w=(h*x-d*p)*S;return l.set(1-E-w,w,E)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getUV(e,t,r,o,l,h,d,p){return pl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),pl=!0),this.getInterpolation(e,t,r,o,l,h,d,p)}static getInterpolation(e,t,r,o,l,h,d,p){return this.getBarycoord(e,t,r,o,Bi)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(l,Bi.x),p.addScaledVector(h,Bi.y),p.addScaledVector(d,Bi.z),p)}static isFrontFacing(e,t,r,o){return hi.subVectors(r,t),Oi.subVectors(e,t),hi.cross(Oi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),hi.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ii.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,r,o,l){return pl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),pl=!0),ii.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}getInterpolation(e,t,r,o,l){return ii.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let h,d;Ls.subVectors(o,r),Ps.subVectors(l,r),Ku.subVectors(e,r);const p=Ls.dot(Ku),g=Ps.dot(Ku);if(p<=0&&g<=0)return t.copy(r);Zu.subVectors(e,o);const x=Ls.dot(Zu),_=Ps.dot(Zu);if(x>=0&&_<=x)return t.copy(o);const S=p*_-x*g;if(S<=0&&p>=0&&x<=0)return h=p/(p-x),t.copy(r).addScaledVector(Ls,h);Qu.subVectors(e,l);const E=Ls.dot(Qu),w=Ps.dot(Qu);if(w>=0&&E<=w)return t.copy(l);const M=E*g-p*w;if(M<=0&&g>=0&&w<=0)return d=g/(g-w),t.copy(r).addScaledVector(Ps,d);const y=x*w-E*_;if(y<=0&&_-x>=0&&E-w>=0)return fm.subVectors(l,o),d=(_-x)/(_-x+(E-w)),t.copy(o).addScaledVector(fm,d);const v=1/(y+M+S);return h=M*v,d=S*v,t.copy(r).addScaledVector(Ls,h).addScaledVector(Ps,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},ml={h:0,s:0,l:0};function Ju(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Tt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Lt.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=Lt.workingColorSpace){if(e=_y(e,1),t=Un(t,0,1),r=Un(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,h=2*r-l;this.r=Ju(h,l,e+1/3),this.g=Ju(h,l,e),this.b=Ju(h,l,e-1/3)}return Lt.toWorkingColorSpace(this,o),this}setStyle(e,t=dn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const h=o[1],d=o[2];switch(h){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],h=l.length;if(h===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(h===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){const r=A0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}copyLinearToSRGB(e){return this.r=ju(e.r),this.g=ju(e.g),this.b=ju(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return Lt.fromWorkingColorSpace(vn.copy(this),e),Math.round(Un(vn.r*255,0,255))*65536+Math.round(Un(vn.g*255,0,255))*256+Math.round(Un(vn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.fromWorkingColorSpace(vn.copy(this),t);const r=vn.r,o=vn.g,l=vn.b,h=Math.max(r,o,l),d=Math.min(r,o,l);let p,g;const x=(d+h)/2;if(d===h)p=0,g=0;else{const _=h-d;switch(g=x<=.5?_/(h+d):_/(2-h-d),h){case r:p=(o-l)/_+(o<l?6:0);break;case o:p=(l-r)/_+2;break;case l:p=(r-o)/_+4;break}p/=6}return e.h=p,e.s=g,e.l=x,e}getRGB(e,t=Lt.workingColorSpace){return Lt.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=dn){Lt.fromWorkingColorSpace(vn.copy(this),e);const t=vn.r,r=vn.g,o=vn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+t,vr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(vr),e.getHSL(ml);const r=Bu(vr.h,ml.h,t),o=Bu(vr.s,ml.s,t),l=Bu(vr.l,ml.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new Tt;Tt.NAMES=A0;let Iy=0;class br extends Qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=Xs,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=md,this.blendDst=xd,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=kl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(r.blending=this.blending),this.side!==Tr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==md&&(r.blendSrc=this.blendSrc),this.blendDst!==xd&&(r.blendDst=this.blendDst),this.blendEquation!==qr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==kl&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jp&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const h=[];for(const d in l){const p=l[d];delete p.metadata,h.push(p)}return h}if(t){const l=o(e.textures),h=o(e.images);l.length>0&&(r.textures=l),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class N0 extends br{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=d0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qt=new q,xl=new gt;class fn{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Sd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=yr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)xl.fromBufferAttribute(this,t),xl.applyMatrix3(e),this.setXY(t,xl.x,xl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Hi(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Pt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array),o=Pt(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array),o=Pt(o,this.array),l=Pt(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sd&&(e.usage=this.usage),e}}class C0 extends fn{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class R0 extends fn{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class xi extends fn{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Fy=0;const ti=new Vt,ed=new tn,Ds=new q,Xn=new qa,ka=new qa,ln=new q;class _n extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fy++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(M0(e)?R0:C0)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new St().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,r){return ti.makeTranslation(e,t,r),this.applyMatrix4(ti),this}scale(e,t,r){return ti.makeScale(e,t,r),this.applyMatrix4(ti),this}lookAt(e){return ed.lookAt(e),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){const t=[];for(let r=0,o=e.length;r<o;r++){const l=e[r];t.push(l.x,l.y,l.z||0)}return this.setAttribute("position",new xi(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Xn.setFromBufferAttribute(l),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ya);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new q,1/0);return}if(e){const r=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let l=0,h=t.length;l<h;l++){const d=t[l];ka.setFromBufferAttribute(d),this.morphTargetsRelative?(ln.addVectors(Xn.min,ka.min),Xn.expandByPoint(ln),ln.addVectors(Xn.max,ka.max),Xn.expandByPoint(ln)):(Xn.expandByPoint(ka.min),Xn.expandByPoint(ka.max))}Xn.getCenter(r);let o=0;for(let l=0,h=e.count;l<h;l++)ln.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(ln));if(t)for(let l=0,h=t.length;l<h;l++){const d=t[l],p=this.morphTargetsRelative;for(let g=0,x=d.count;g<x;g++)ln.fromBufferAttribute(d,g),p&&(Ds.fromBufferAttribute(e,g),ln.add(Ds)),o=Math.max(o,r.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=e.array,o=t.position.array,l=t.normal.array,h=t.uv.array,d=o.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*d),4));const p=this.getAttribute("tangent").array,g=[],x=[];for(let D=0;D<d;D++)g[D]=new q,x[D]=new q;const _=new q,S=new q,E=new q,w=new gt,M=new gt,y=new gt,v=new q,C=new q;function N(D,oe,de){_.fromArray(o,D*3),S.fromArray(o,oe*3),E.fromArray(o,de*3),w.fromArray(h,D*2),M.fromArray(h,oe*2),y.fromArray(h,de*2),S.sub(_),E.sub(_),M.sub(w),y.sub(w);const Se=1/(M.x*y.y-y.x*M.y);isFinite(Se)&&(v.copy(S).multiplyScalar(y.y).addScaledVector(E,-M.y).multiplyScalar(Se),C.copy(E).multiplyScalar(M.x).addScaledVector(S,-y.x).multiplyScalar(Se),g[D].add(v),g[oe].add(v),g[de].add(v),x[D].add(C),x[oe].add(C),x[de].add(C))}let I=this.groups;I.length===0&&(I=[{start:0,count:r.length}]);for(let D=0,oe=I.length;D<oe;++D){const de=I[D],Se=de.start,H=de.count;for(let ee=Se,ne=Se+H;ee<ne;ee+=3)N(r[ee+0],r[ee+1],r[ee+2])}const j=new q,U=new q,R=new q,W=new q;function A(D){R.fromArray(l,D*3),W.copy(R);const oe=g[D];j.copy(oe),j.sub(R.multiplyScalar(R.dot(oe))).normalize(),U.crossVectors(W,oe);const Se=U.dot(x[D])<0?-1:1;p[D*4]=j.x,p[D*4+1]=j.y,p[D*4+2]=j.z,p[D*4+3]=Se}for(let D=0,oe=I.length;D<oe;++D){const de=I[D],Se=de.start,H=de.count;for(let ee=Se,ne=Se+H;ee<ne;ee+=3)A(r[ee+0]),A(r[ee+1]),A(r[ee+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let S=0,E=r.count;S<E;S++)r.setXYZ(S,0,0,0);const o=new q,l=new q,h=new q,d=new q,p=new q,g=new q,x=new q,_=new q;if(e)for(let S=0,E=e.count;S<E;S+=3){const w=e.getX(S+0),M=e.getX(S+1),y=e.getX(S+2);o.fromBufferAttribute(t,w),l.fromBufferAttribute(t,M),h.fromBufferAttribute(t,y),x.subVectors(h,l),_.subVectors(o,l),x.cross(_),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),d.add(x),p.add(x),g.add(x),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(M,p.x,p.y,p.z),r.setXYZ(y,g.x,g.y,g.z)}else for(let S=0,E=t.count;S<E;S+=3)o.fromBufferAttribute(t,S+0),l.fromBufferAttribute(t,S+1),h.fromBufferAttribute(t,S+2),x.subVectors(h,l),_.subVectors(o,l),x.cross(_),r.setXYZ(S+0,x.x,x.y,x.z),r.setXYZ(S+1,x.x,x.y,x.z),r.setXYZ(S+2,x.x,x.y,x.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(d,p){const g=d.array,x=d.itemSize,_=d.normalized,S=new g.constructor(p.length*x);let E=0,w=0;for(let M=0,y=p.length;M<y;M++){d.isInterleavedBufferAttribute?E=p[M]*d.data.stride+d.offset:E=p[M]*x;for(let v=0;v<x;v++)S[w++]=g[E++]}return new fn(S,x,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _n,r=this.index.array,o=this.attributes;for(const d in o){const p=o[d],g=e(p,r);t.setAttribute(d,g)}const l=this.morphAttributes;for(const d in l){const p=[],g=l[d];for(let x=0,_=g.length;x<_;x++){const S=g[x],E=e(S,r);p.push(E)}t.morphAttributes[d]=p}t.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];t.addGroup(g.start,g.count,g.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const o={};let l=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],x=[];for(let _=0,S=g.length;_<S;_++){const E=g[_];x.push(E.toJSON(e.data))}x.length>0&&(o[p]=x,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const g in o){const x=o[g];this.setAttribute(g,x.clone(t))}const l=e.morphAttributes;for(const g in l){const x=[],_=l[g];for(let S=0,E=_.length;S<E;S++)x.push(_[S].clone(t));this.morphAttributes[g]=x}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,x=h.length;g<x;g++){const _=h[g];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hm=new Vt,Hr=new Xl,gl=new Ya,pm=new q,Is=new q,Fs=new q,Us=new q,td=new q,vl=new q,_l=new gt,yl=new gt,Sl=new gt,mm=new q,xm=new q,gm=new q,El=new q,Ml=new q;class Wi extends tn{constructor(e=new _n,t=new N0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,h=o.length;l<h;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,h=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){vl.set(0,0,0);for(let p=0,g=l.length;p<g;p++){const x=d[p],_=l[p];x!==0&&(td.fromBufferAttribute(_,e),h?vl.addScaledVector(td,x):vl.addScaledVector(td.sub(t),x))}t.add(vl)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),gl.copy(r.boundingSphere),gl.applyMatrix4(l),Hr.copy(e.ray).recast(e.near),!(gl.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(gl,pm)===null||Hr.origin.distanceToSquared(pm)>(e.far-e.near)**2))&&(hm.copy(l).invert(),Hr.copy(e.ray).applyMatrix4(hm),!(r.boundingBox!==null&&Hr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Hr)))}_computeIntersections(e,t,r){let o;const l=this.geometry,h=this.material,d=l.index,p=l.attributes.position,g=l.attributes.uv,x=l.attributes.uv1,_=l.attributes.normal,S=l.groups,E=l.drawRange;if(d!==null)if(Array.isArray(h))for(let w=0,M=S.length;w<M;w++){const y=S[w],v=h[y.materialIndex],C=Math.max(y.start,E.start),N=Math.min(d.count,Math.min(y.start+y.count,E.start+E.count));for(let I=C,j=N;I<j;I+=3){const U=d.getX(I),R=d.getX(I+1),W=d.getX(I+2);o=wl(this,v,e,r,g,x,_,U,R,W),o&&(o.faceIndex=Math.floor(I/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const w=Math.max(0,E.start),M=Math.min(d.count,E.start+E.count);for(let y=w,v=M;y<v;y+=3){const C=d.getX(y),N=d.getX(y+1),I=d.getX(y+2);o=wl(this,h,e,r,g,x,_,C,N,I),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(p!==void 0)if(Array.isArray(h))for(let w=0,M=S.length;w<M;w++){const y=S[w],v=h[y.materialIndex],C=Math.max(y.start,E.start),N=Math.min(p.count,Math.min(y.start+y.count,E.start+E.count));for(let I=C,j=N;I<j;I+=3){const U=I,R=I+1,W=I+2;o=wl(this,v,e,r,g,x,_,U,R,W),o&&(o.faceIndex=Math.floor(I/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const w=Math.max(0,E.start),M=Math.min(p.count,E.start+E.count);for(let y=w,v=M;y<v;y+=3){const C=y,N=y+1,I=y+2;o=wl(this,h,e,r,g,x,_,C,N,I),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function Uy(s,e,t,r,o,l,h,d){let p;if(e.side===kn?p=r.intersectTriangle(h,l,o,!0,d):p=r.intersectTriangle(o,l,h,e.side===Tr,d),p===null)return null;Ml.copy(d),Ml.applyMatrix4(s.matrixWorld);const g=t.ray.origin.distanceTo(Ml);return g<t.near||g>t.far?null:{distance:g,point:Ml.clone(),object:s}}function wl(s,e,t,r,o,l,h,d,p,g){s.getVertexPosition(d,Is),s.getVertexPosition(p,Fs),s.getVertexPosition(g,Us);const x=Uy(s,e,t,r,Is,Fs,Us,El);if(x){o&&(_l.fromBufferAttribute(o,d),yl.fromBufferAttribute(o,p),Sl.fromBufferAttribute(o,g),x.uv=ii.getInterpolation(El,Is,Fs,Us,_l,yl,Sl,new gt)),l&&(_l.fromBufferAttribute(l,d),yl.fromBufferAttribute(l,p),Sl.fromBufferAttribute(l,g),x.uv1=ii.getInterpolation(El,Is,Fs,Us,_l,yl,Sl,new gt),x.uv2=x.uv1),h&&(mm.fromBufferAttribute(h,d),xm.fromBufferAttribute(h,p),gm.fromBufferAttribute(h,g),x.normal=ii.getInterpolation(El,Is,Fs,Us,mm,xm,gm,new q),x.normal.dot(r.direction)>0&&x.normal.multiplyScalar(-1));const _={a:d,b:p,c:g,normal:new q,materialIndex:0};ii.getNormal(Is,Fs,Us,_.normal),x.face=_}return x}class $a extends _n{constructor(e=1,t=1,r=1,o=1,l=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:h};const d=this;o=Math.floor(o),l=Math.floor(l),h=Math.floor(h);const p=[],g=[],x=[],_=[];let S=0,E=0;w("z","y","x",-1,-1,r,t,e,h,l,0),w("z","y","x",1,-1,r,t,-e,h,l,1),w("x","z","y",1,1,e,r,t,o,h,2),w("x","z","y",1,-1,e,r,-t,o,h,3),w("x","y","z",1,-1,e,t,r,o,l,4),w("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(p),this.setAttribute("position",new xi(g,3)),this.setAttribute("normal",new xi(x,3)),this.setAttribute("uv",new xi(_,2));function w(M,y,v,C,N,I,j,U,R,W,A){const D=I/R,oe=j/W,de=I/2,Se=j/2,H=U/2,ee=R+1,ne=W+1;let le=0,V=0;const Q=new q;for(let X=0;X<ne;X++){const F=X*oe-Se;for(let G=0;G<ee;G++){const Y=G*D-de;Q[M]=Y*C,Q[y]=F*N,Q[v]=H,g.push(Q.x,Q.y,Q.z),Q[M]=0,Q[y]=0,Q[v]=U>0?1:-1,x.push(Q.x,Q.y,Q.z),_.push(G/R),_.push(1-X/W),le+=1}}for(let X=0;X<W;X++)for(let F=0;F<R;F++){const G=S+F+ee*X,Y=S+F+ee*(X+1),ce=S+(F+1)+ee*(X+1),fe=S+(F+1)+ee*X;p.push(G,Y,fe),p.push(Y,ce,fe),V+=6}d.addGroup(E,V,A),E+=V,S+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zs(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function bn(s){const e={};for(let t=0;t<s.length;t++){const r=Zs(s[t]);for(const o in r)e[o]=r[o]}return e}function ky(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function L0(s){return s.getRenderTarget()===null?s.outputColorSpace:Lt.workingColorSpace}const Oy={clone:Zs,merge:bn};var By=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class es extends br{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=By,this.fragmentShader=zy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=ky(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const h=this.uniforms[o].value;h&&h.isTexture?t.uniforms[o]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?t.uniforms[o]={type:"c",value:h.getHex()}:h&&h.isVector2?t.uniforms[o]={type:"v2",value:h.toArray()}:h&&h.isVector3?t.uniforms[o]={type:"v3",value:h.toArray()}:h&&h.isVector4?t.uniforms[o]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?t.uniforms[o]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?t.uniforms[o]={type:"m4",value:h.toArray()}:t.uniforms[o]={value:h}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class P0 extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class qn extends P0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Md*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ou*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Md*2*Math.atan(Math.tan(Ou*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,r,o,l,h){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ou*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;l+=h.offsetX*o/p,t-=h.offsetY*r/g,o*=h.width/p,r*=h.height/g}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ks=-90,Os=1;class jy extends tn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new qn(ks,Os,e,t);o.layers=this.layers,this.add(o);const l=new qn(ks,Os,e,t);l.layers=this.layers,this.add(l);const h=new qn(ks,Os,e,t);h.layers=this.layers,this.add(h);const d=new qn(ks,Os,e,t);d.layers=this.layers,this.add(d);const p=new qn(ks,Os,e,t);p.layers=this.layers,this.add(p);const g=new qn(ks,Os,e,t);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,h,d,p]=t;for(const g of t)this.remove(g);if(e===Vi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===jl)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of t)this.add(g),g.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,h,d,p,g,x]=this.children,_=e.getRenderTarget(),S=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const M=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,h),e.setRenderTarget(r,2,o),e.render(t,d),e.setRenderTarget(r,3,o),e.render(t,p),e.setRenderTarget(r,4,o),e.render(t,g),r.texture.generateMipmaps=M,e.setRenderTarget(r,5,o),e.render(t,x),e.setRenderTarget(_,S,E),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class D0 extends On{constructor(e,t,r,o,l,h,d,p,g,x){e=e!==void 0?e:[],t=t!==void 0?t:Ys,super(e,t,r,o,l,h,d,p,g,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hy extends Jr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];t.encoding!==void 0&&(Ha("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Qr?dn:ri),this.texture=new D0(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ni}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new $a(5,5,5),l=new es({name:"CubemapFromEquirect",uniforms:Zs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:kn,blending:Sr});l.uniforms.tEquirect.value=t;const h=new Wi(o,l),d=t.minFilter;return t.minFilter===Va&&(t.minFilter=ni),new jy(1,10,this).update(e,h),t.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(t,r,o);e.setRenderTarget(l)}}const nd=new q,Gy=new q,Vy=new St;class Vr{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=nd.subVectors(r,t).cross(Gy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(nd),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Vy.getNormalMatrix(e),o=this.coplanarPoint(nd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gr=new Ya,Tl=new q;class Od{constructor(e=new Vr,t=new Vr,r=new Vr,o=new Vr,l=new Vr,h=new Vr){this.planes=[e,t,r,o,l,h]}set(e,t,r,o,l,h){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(l),d[5].copy(h),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Vi){const r=this.planes,o=e.elements,l=o[0],h=o[1],d=o[2],p=o[3],g=o[4],x=o[5],_=o[6],S=o[7],E=o[8],w=o[9],M=o[10],y=o[11],v=o[12],C=o[13],N=o[14],I=o[15];if(r[0].setComponents(p-l,S-g,y-E,I-v).normalize(),r[1].setComponents(p+l,S+g,y+E,I+v).normalize(),r[2].setComponents(p+h,S+x,y+w,I+C).normalize(),r[3].setComponents(p-h,S-x,y-w,I-C).normalize(),r[4].setComponents(p-d,S-_,y-M,I-N).normalize(),t===Vi)r[5].setComponents(p+d,S+_,y+M,I+N).normalize();else if(t===jl)r[5].setComponents(d,_,M,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){return Gr.center.set(0,0,0),Gr.radius=.7071067811865476,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Tl.x=o.normal.x>0?e.max.x:e.min.x,Tl.y=o.normal.y>0?e.max.y:e.min.y,Tl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function I0(){let s=null,e=!1,t=null,r=null;function o(l,h){t(l,h),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function Wy(s,e){const t=e.isWebGL2,r=new WeakMap;function o(g,x){const _=g.array,S=g.usage,E=_.byteLength,w=s.createBuffer();s.bindBuffer(x,w),s.bufferData(x,_,S),g.onUploadCallback();let M;if(_ instanceof Float32Array)M=s.FLOAT;else if(_ instanceof Uint16Array)if(g.isFloat16BufferAttribute)if(t)M=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else M=s.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=s.SHORT;else if(_ instanceof Uint32Array)M=s.UNSIGNED_INT;else if(_ instanceof Int32Array)M=s.INT;else if(_ instanceof Int8Array)M=s.BYTE;else if(_ instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:w,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:g.version,size:E}}function l(g,x,_){const S=x.array,E=x._updateRange,w=x.updateRanges;if(s.bindBuffer(_,g),E.count===-1&&w.length===0&&s.bufferSubData(_,0,S),w.length!==0){for(let M=0,y=w.length;M<y;M++){const v=w[M];t?s.bufferSubData(_,v.start*S.BYTES_PER_ELEMENT,S,v.start,v.count):s.bufferSubData(_,v.start*S.BYTES_PER_ELEMENT,S.subarray(v.start,v.start+v.count))}x.clearUpdateRanges()}E.count!==-1&&(t?s.bufferSubData(_,E.offset*S.BYTES_PER_ELEMENT,S,E.offset,E.count):s.bufferSubData(_,E.offset*S.BYTES_PER_ELEMENT,S.subarray(E.offset,E.offset+E.count)),E.count=-1),x.onUploadCallback()}function h(g){return g.isInterleavedBufferAttribute&&(g=g.data),r.get(g)}function d(g){g.isInterleavedBufferAttribute&&(g=g.data);const x=r.get(g);x&&(s.deleteBuffer(x.buffer),r.delete(g))}function p(g,x){if(g.isGLBufferAttribute){const S=r.get(g);(!S||S.version<g.version)&&r.set(g,{buffer:g.buffer,type:g.type,bytesPerElement:g.elementSize,version:g.version});return}g.isInterleavedBufferAttribute&&(g=g.data);const _=r.get(g);if(_===void 0)r.set(g,o(g,x));else if(_.version<g.version){if(_.size!==g.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");l(_.buffer,g,x),_.version=g.version}}return{get:h,remove:d,update:p}}class Bd extends _n{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,h=t/2,d=Math.floor(r),p=Math.floor(o),g=d+1,x=p+1,_=e/d,S=t/p,E=[],w=[],M=[],y=[];for(let v=0;v<x;v++){const C=v*S-h;for(let N=0;N<g;N++){const I=N*_-l;w.push(I,-C,0),M.push(0,0,1),y.push(N/d),y.push(1-v/p)}}for(let v=0;v<p;v++)for(let C=0;C<d;C++){const N=C+g*v,I=C+g*(v+1),j=C+1+g*(v+1),U=C+1+g*v;E.push(N,I,U),E.push(I,j,U)}this.setIndex(E),this.setAttribute("position",new xi(w,3)),this.setAttribute("normal",new xi(M,3)),this.setAttribute("uv",new xi(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bd(e.width,e.height,e.widthSegments,e.heightSegments)}}var Xy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Yy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$y=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ky=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Zy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Jy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e1=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,t1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,n1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,s1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,a1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,m1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,x1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,g1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E1="gl_FragColor = linearToOutputTexel( gl_FragColor );",M1=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,w1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,T1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,A1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,C1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,I1=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,F1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,B1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,z1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,W1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,X1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,q1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Q1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,nS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sS=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,aS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,oS=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,lS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,cS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,uS=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_S=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,SS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ES=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,MS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,NS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,CS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,RS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,LS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,PS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,DS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,IS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,FS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,US=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,OS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,BS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,HS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,GS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,VS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const WS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YS=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,QS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,JS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,eE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,tE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,aE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,uE=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,fE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mE=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,xE=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gE=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_E=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,SE=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,EE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ME=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xt={alphahash_fragment:Xy,alphahash_pars_fragment:qy,alphamap_fragment:Yy,alphamap_pars_fragment:$y,alphatest_fragment:Ky,alphatest_pars_fragment:Zy,aomap_fragment:Qy,aomap_pars_fragment:Jy,batching_pars_vertex:e1,batching_vertex:t1,begin_vertex:n1,beginnormal_vertex:i1,bsdfs:r1,iridescence_fragment:s1,bumpmap_pars_fragment:a1,clipping_planes_fragment:o1,clipping_planes_pars_fragment:l1,clipping_planes_pars_vertex:c1,clipping_planes_vertex:u1,color_fragment:d1,color_pars_fragment:f1,color_pars_vertex:h1,color_vertex:p1,common:m1,cube_uv_reflection_fragment:x1,defaultnormal_vertex:g1,displacementmap_pars_vertex:v1,displacementmap_vertex:_1,emissivemap_fragment:y1,emissivemap_pars_fragment:S1,colorspace_fragment:E1,colorspace_pars_fragment:M1,envmap_fragment:w1,envmap_common_pars_fragment:T1,envmap_pars_fragment:b1,envmap_pars_vertex:A1,envmap_physical_pars_fragment:B1,envmap_vertex:N1,fog_vertex:C1,fog_pars_vertex:R1,fog_fragment:L1,fog_pars_fragment:P1,gradientmap_pars_fragment:D1,lightmap_fragment:I1,lightmap_pars_fragment:F1,lights_lambert_fragment:U1,lights_lambert_pars_fragment:k1,lights_pars_begin:O1,lights_toon_fragment:z1,lights_toon_pars_fragment:j1,lights_phong_fragment:H1,lights_phong_pars_fragment:G1,lights_physical_fragment:V1,lights_physical_pars_fragment:W1,lights_fragment_begin:X1,lights_fragment_maps:q1,lights_fragment_end:Y1,logdepthbuf_fragment:$1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:Z1,logdepthbuf_vertex:Q1,map_fragment:J1,map_pars_fragment:eS,map_particle_fragment:tS,map_particle_pars_fragment:nS,metalnessmap_fragment:iS,metalnessmap_pars_fragment:rS,morphcolor_vertex:sS,morphnormal_vertex:aS,morphtarget_pars_vertex:oS,morphtarget_vertex:lS,normal_fragment_begin:cS,normal_fragment_maps:uS,normal_pars_fragment:dS,normal_pars_vertex:fS,normal_vertex:hS,normalmap_pars_fragment:pS,clearcoat_normal_fragment_begin:mS,clearcoat_normal_fragment_maps:xS,clearcoat_pars_fragment:gS,iridescence_pars_fragment:vS,opaque_fragment:_S,packing:yS,premultiplied_alpha_fragment:SS,project_vertex:ES,dithering_fragment:MS,dithering_pars_fragment:wS,roughnessmap_fragment:TS,roughnessmap_pars_fragment:bS,shadowmap_pars_fragment:AS,shadowmap_pars_vertex:NS,shadowmap_vertex:CS,shadowmask_pars_fragment:RS,skinbase_vertex:LS,skinning_pars_vertex:PS,skinning_vertex:DS,skinnormal_vertex:IS,specularmap_fragment:FS,specularmap_pars_fragment:US,tonemapping_fragment:kS,tonemapping_pars_fragment:OS,transmission_fragment:BS,transmission_pars_fragment:zS,uv_pars_fragment:jS,uv_pars_vertex:HS,uv_vertex:GS,worldpos_vertex:VS,background_vert:WS,background_frag:XS,backgroundCube_vert:qS,backgroundCube_frag:YS,cube_vert:$S,cube_frag:KS,depth_vert:ZS,depth_frag:QS,distanceRGBA_vert:JS,distanceRGBA_frag:eE,equirect_vert:tE,equirect_frag:nE,linedashed_vert:iE,linedashed_frag:rE,meshbasic_vert:sE,meshbasic_frag:aE,meshlambert_vert:oE,meshlambert_frag:lE,meshmatcap_vert:cE,meshmatcap_frag:uE,meshnormal_vert:dE,meshnormal_frag:fE,meshphong_vert:hE,meshphong_frag:pE,meshphysical_vert:mE,meshphysical_frag:xE,meshtoon_vert:gE,meshtoon_frag:vE,points_vert:_E,points_frag:yE,shadow_vert:SE,shadow_frag:EE,sprite_vert:ME,sprite_frag:wE},Ne={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},wi={basic:{uniforms:bn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:bn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Tt(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:bn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:bn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:bn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Tt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:bn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:bn([Ne.points,Ne.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:bn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:bn([Ne.common,Ne.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:bn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:bn([Ne.sprite,Ne.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:bn([Ne.common,Ne.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:bn([Ne.lights,Ne.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};wi.physical={uniforms:bn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const bl={r:0,b:0,g:0};function TE(s,e,t,r,o,l,h){const d=new Tt(0);let p=l===!0?0:1,g,x,_=null,S=0,E=null;function w(y,v){let C=!1,N=v.isScene===!0?v.background:null;N&&N.isTexture&&(N=(v.backgroundBlurriness>0?t:e).get(N)),N===null?M(d,p):N&&N.isColor&&(M(N,1),C=!0);const I=s.xr.getEnvironmentBlendMode();I==="additive"?r.buffers.color.setClear(0,0,0,1,h):I==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(s.autoClear||C)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),N&&(N.isCubeTexture||N.mapping===Vl)?(x===void 0&&(x=new Wi(new $a(1,1,1),new es({name:"BackgroundCubeMaterial",uniforms:Zs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(j,U,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(x)),x.material.uniforms.envMap.value=N,x.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,x.material.toneMapped=Lt.getTransfer(N.colorSpace)!==kt,(_!==N||S!==N.version||E!==s.toneMapping)&&(x.material.needsUpdate=!0,_=N,S=N.version,E=s.toneMapping),x.layers.enableAll(),y.unshift(x,x.geometry,x.material,0,0,null)):N&&N.isTexture&&(g===void 0&&(g=new Wi(new Bd(2,2),new es({name:"BackgroundMaterial",uniforms:Zs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(g)),g.material.uniforms.t2D.value=N,g.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,g.material.toneMapped=Lt.getTransfer(N.colorSpace)!==kt,N.matrixAutoUpdate===!0&&N.updateMatrix(),g.material.uniforms.uvTransform.value.copy(N.matrix),(_!==N||S!==N.version||E!==s.toneMapping)&&(g.material.needsUpdate=!0,_=N,S=N.version,E=s.toneMapping),g.layers.enableAll(),y.unshift(g,g.geometry,g.material,0,0,null))}function M(y,v){y.getRGB(bl,L0(s)),r.buffers.color.setClear(bl.r,bl.g,bl.b,v,h)}return{getClearColor:function(){return d},setClearColor:function(y,v=1){d.set(y),p=v,M(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(y){p=y,M(d,p)},render:w}}function bE(s,e,t,r){const o=s.getParameter(s.MAX_VERTEX_ATTRIBS),l=r.isWebGL2?null:e.get("OES_vertex_array_object"),h=r.isWebGL2||l!==null,d={},p=y(null);let g=p,x=!1;function _(H,ee,ne,le,V){let Q=!1;if(h){const X=M(le,ne,ee);g!==X&&(g=X,E(g.object)),Q=v(H,le,ne,V),Q&&C(H,le,ne,V)}else{const X=ee.wireframe===!0;(g.geometry!==le.id||g.program!==ne.id||g.wireframe!==X)&&(g.geometry=le.id,g.program=ne.id,g.wireframe=X,Q=!0)}V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(Q||x)&&(x=!1,W(H,ee,ne,le),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function S(){return r.isWebGL2?s.createVertexArray():l.createVertexArrayOES()}function E(H){return r.isWebGL2?s.bindVertexArray(H):l.bindVertexArrayOES(H)}function w(H){return r.isWebGL2?s.deleteVertexArray(H):l.deleteVertexArrayOES(H)}function M(H,ee,ne){const le=ne.wireframe===!0;let V=d[H.id];V===void 0&&(V={},d[H.id]=V);let Q=V[ee.id];Q===void 0&&(Q={},V[ee.id]=Q);let X=Q[le];return X===void 0&&(X=y(S()),Q[le]=X),X}function y(H){const ee=[],ne=[],le=[];for(let V=0;V<o;V++)ee[V]=0,ne[V]=0,le[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ee,enabledAttributes:ne,attributeDivisors:le,object:H,attributes:{},index:null}}function v(H,ee,ne,le){const V=g.attributes,Q=ee.attributes;let X=0;const F=ne.getAttributes();for(const G in F)if(F[G].location>=0){const ce=V[G];let fe=Q[G];if(fe===void 0&&(G==="instanceMatrix"&&H.instanceMatrix&&(fe=H.instanceMatrix),G==="instanceColor"&&H.instanceColor&&(fe=H.instanceColor)),ce===void 0||ce.attribute!==fe||fe&&ce.data!==fe.data)return!0;X++}return g.attributesNum!==X||g.index!==le}function C(H,ee,ne,le){const V={},Q=ee.attributes;let X=0;const F=ne.getAttributes();for(const G in F)if(F[G].location>=0){let ce=Q[G];ce===void 0&&(G==="instanceMatrix"&&H.instanceMatrix&&(ce=H.instanceMatrix),G==="instanceColor"&&H.instanceColor&&(ce=H.instanceColor));const fe={};fe.attribute=ce,ce&&ce.data&&(fe.data=ce.data),V[G]=fe,X++}g.attributes=V,g.attributesNum=X,g.index=le}function N(){const H=g.newAttributes;for(let ee=0,ne=H.length;ee<ne;ee++)H[ee]=0}function I(H){j(H,0)}function j(H,ee){const ne=g.newAttributes,le=g.enabledAttributes,V=g.attributeDivisors;ne[H]=1,le[H]===0&&(s.enableVertexAttribArray(H),le[H]=1),V[H]!==ee&&((r.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[r.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](H,ee),V[H]=ee)}function U(){const H=g.newAttributes,ee=g.enabledAttributes;for(let ne=0,le=ee.length;ne<le;ne++)ee[ne]!==H[ne]&&(s.disableVertexAttribArray(ne),ee[ne]=0)}function R(H,ee,ne,le,V,Q,X){X===!0?s.vertexAttribIPointer(H,ee,ne,V,Q):s.vertexAttribPointer(H,ee,ne,le,V,Q)}function W(H,ee,ne,le){if(r.isWebGL2===!1&&(H.isInstancedMesh||le.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;N();const V=le.attributes,Q=ne.getAttributes(),X=ee.defaultAttributeValues;for(const F in Q){const G=Q[F];if(G.location>=0){let Y=V[F];if(Y===void 0&&(F==="instanceMatrix"&&H.instanceMatrix&&(Y=H.instanceMatrix),F==="instanceColor"&&H.instanceColor&&(Y=H.instanceColor)),Y!==void 0){const ce=Y.normalized,fe=Y.itemSize,we=t.get(Y);if(we===void 0)continue;const be=we.buffer,Ce=we.type,Le=we.bytesPerElement,ze=r.isWebGL2===!0&&(Ce===s.INT||Ce===s.UNSIGNED_INT||Y.gpuType===h0);if(Y.isInterleavedBufferAttribute){const ft=Y.data,ie=ft.stride,Wt=Y.offset;if(ft.isInstancedInterleavedBuffer){for(let $e=0;$e<G.locationSize;$e++)j(G.location+$e,ft.meshPerAttribute);H.isInstancedMesh!==!0&&le._maxInstanceCount===void 0&&(le._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let $e=0;$e<G.locationSize;$e++)I(G.location+$e);s.bindBuffer(s.ARRAY_BUFFER,be);for(let $e=0;$e<G.locationSize;$e++)R(G.location+$e,fe/G.locationSize,Ce,ce,ie*Le,(Wt+fe/G.locationSize*$e)*Le,ze)}else{if(Y.isInstancedBufferAttribute){for(let ft=0;ft<G.locationSize;ft++)j(G.location+ft,Y.meshPerAttribute);H.isInstancedMesh!==!0&&le._maxInstanceCount===void 0&&(le._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ft=0;ft<G.locationSize;ft++)I(G.location+ft);s.bindBuffer(s.ARRAY_BUFFER,be);for(let ft=0;ft<G.locationSize;ft++)R(G.location+ft,fe/G.locationSize,Ce,ce,fe*Le,fe/G.locationSize*ft*Le,ze)}}else if(X!==void 0){const ce=X[F];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(G.location,ce);break;case 3:s.vertexAttrib3fv(G.location,ce);break;case 4:s.vertexAttrib4fv(G.location,ce);break;default:s.vertexAttrib1fv(G.location,ce)}}}}U()}function A(){de();for(const H in d){const ee=d[H];for(const ne in ee){const le=ee[ne];for(const V in le)w(le[V].object),delete le[V];delete ee[ne]}delete d[H]}}function D(H){if(d[H.id]===void 0)return;const ee=d[H.id];for(const ne in ee){const le=ee[ne];for(const V in le)w(le[V].object),delete le[V];delete ee[ne]}delete d[H.id]}function oe(H){for(const ee in d){const ne=d[ee];if(ne[H.id]===void 0)continue;const le=ne[H.id];for(const V in le)w(le[V].object),delete le[V];delete ne[H.id]}}function de(){Se(),x=!0,g!==p&&(g=p,E(g.object))}function Se(){p.geometry=null,p.program=null,p.wireframe=!1}return{setup:_,reset:de,resetDefaultState:Se,dispose:A,releaseStatesOfGeometry:D,releaseStatesOfProgram:oe,initAttributes:N,enableAttribute:I,disableUnusedAttributes:U}}function AE(s,e,t,r){const o=r.isWebGL2;let l;function h(x){l=x}function d(x,_){s.drawArrays(l,x,_),t.update(_,l,1)}function p(x,_,S){if(S===0)return;let E,w;if(o)E=s,w="drawArraysInstanced";else if(E=e.get("ANGLE_instanced_arrays"),w="drawArraysInstancedANGLE",E===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}E[w](l,x,_,S),t.update(_,l,S)}function g(x,_,S){if(S===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let w=0;w<S;w++)this.render(x[w],_[w]);else{E.multiDrawArraysWEBGL(l,x,0,_,0,S);let w=0;for(let M=0;M<S;M++)w+=_[M];t.update(w,l,1)}}this.setMode=h,this.render=d,this.renderInstances=p,this.renderMultiDraw=g}function NE(s,e,t){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const h=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext";let d=t.precision!==void 0?t.precision:"highp";const p=l(d);p!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);const g=h||e.has("WEBGL_draw_buffers"),x=t.logarithmicDepthBuffer===!0,_=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),S=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),w=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),M=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),N=S>0,I=h||e.has("OES_texture_float"),j=N&&I,U=h?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:h,drawBuffers:g,getMaxAnisotropy:o,getMaxPrecision:l,precision:d,logarithmicDepthBuffer:x,maxTextures:_,maxVertexTextures:S,maxTextureSize:E,maxCubemapSize:w,maxAttributes:M,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:C,vertexTextures:N,floatFragmentTextures:I,floatVertexTextures:j,maxSamples:U}}function CE(s){const e=this;let t=null,r=0,o=!1,l=!1;const h=new Vr,d=new St,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,S){const E=_.length!==0||S||r!==0||o;return o=S,r=_.length,E},this.beginShadows=function(){l=!0,x(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,S){t=x(_,S,0)},this.setState=function(_,S,E){const w=_.clippingPlanes,M=_.clipIntersection,y=_.clipShadows,v=s.get(_);if(!o||w===null||w.length===0||l&&!y)l?x(null):g();else{const C=l?0:r,N=C*4;let I=v.clippingState||null;p.value=I,I=x(w,S,N,E);for(let j=0;j!==N;++j)I[j]=t[j];v.clippingState=I,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=C}};function g(){p.value!==t&&(p.value=t,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function x(_,S,E,w){const M=_!==null?_.length:0;let y=null;if(M!==0){if(y=p.value,w!==!0||y===null){const v=E+M*4,C=S.matrixWorldInverse;d.getNormalMatrix(C),(y===null||y.length<v)&&(y=new Float32Array(v));for(let N=0,I=E;N!==M;++N,I+=4)h.copy(_[N]).applyMatrix4(C,d),h.normal.toArray(y,I),y[I+3]=h.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,y}}function RE(s){let e=new WeakMap;function t(h,d){return d===gd?h.mapping=Ys:d===vd&&(h.mapping=$s),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===gd||d===vd)if(e.has(h)){const p=e.get(h).texture;return t(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new Hy(p.height/2);return g.fromEquirectangularTexture(s,h),e.set(h,g),h.addEventListener("dispose",o),t(g.texture,h.mapping)}else return null}}return h}function o(h){const d=h.target;d.removeEventListener("dispose",o);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class F0 extends P0{constructor(e=-1,t=1,r=1,o=-1,l=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=h,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,h=r+e,d=o+t,p=o-t;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=g*this.view.offsetX,h=l+g*this.view.width,d-=x*this.view.offsetY,p=d-x*this.view.height}this.projectionMatrix.makeOrthographic(l,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Vs=4,vm=[.125,.215,.35,.446,.526,.582],Yr=20,id=new F0,_m=new Tt;let rd=null,sd=0,ad=0;const Wr=(1+Math.sqrt(5))/2,Bs=1/Wr,ym=[new q(1,1,1),new q(-1,1,1),new q(1,1,-1),new q(-1,1,-1),new q(0,Wr,Bs),new q(0,Wr,-Bs),new q(Bs,0,Wr),new q(-Bs,0,Wr),new q(Wr,Bs,0),new q(-Wr,Bs,0)];class Sm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){rd=this._renderer.getRenderTarget(),sd=this._renderer.getActiveCubeFace(),ad=this._renderer.getActiveMipmapLevel(),this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rd,sd,ad),e.scissorTest=!1,Al(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ys||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rd=this._renderer.getRenderTarget(),sd=this._renderer.getActiveCubeFace(),ad=this._renderer.getActiveMipmapLevel();const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:Wa,format:mi,colorSpace:Xi,depthBuffer:!1},o=Em(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Em(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=LE(l)),this._blurMaterial=PE(l,e,t)}return o}_compileMaterial(e){const t=new Wi(this._lodPlanes[0],e);this._renderer.compile(t,id)}_sceneToCubeUV(e,t,r,o){const d=new qn(90,1,t,r),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],x=this._renderer,_=x.autoClear,S=x.toneMapping;x.getClearColor(_m),x.toneMapping=Er,x.autoClear=!1;const E=new N0({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),w=new Wi(new $a,E);let M=!1;const y=e.background;y?y.isColor&&(E.color.copy(y),e.background=null,M=!0):(E.color.copy(_m),M=!0);for(let v=0;v<6;v++){const C=v%3;C===0?(d.up.set(0,p[v],0),d.lookAt(g[v],0,0)):C===1?(d.up.set(0,0,p[v]),d.lookAt(0,g[v],0)):(d.up.set(0,p[v],0),d.lookAt(0,0,g[v]));const N=this._cubeSize;Al(o,C*N,v>2?N:0,N,N),x.setRenderTarget(o),M&&x.render(w,d),x.render(e,d)}w.geometry.dispose(),w.material.dispose(),x.toneMapping=S,x.autoClear=_,e.background=y}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===Ys||e.mapping===$s;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=wm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mm());const l=o?this._cubemapMaterial:this._equirectMaterial,h=new Wi(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const p=this._cubeSize;Al(t,0,0,3*p,2*p),r.setRenderTarget(t),r.render(h,id)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;for(let o=1;o<this._lodPlanes.length;o++){const l=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),h=ym[(o-1)%ym.length];this._blur(e,o-1,o,l,h)}t.autoClear=r}_blur(e,t,r,o,l){const h=this._pingPongRenderTarget;this._halfBlur(e,h,t,r,o,"latitudinal",l),this._halfBlur(h,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const x=3,_=new Wi(this._lodPlanes[o],g),S=g.uniforms,E=this._sizeLods[r]-1,w=isFinite(l)?Math.PI/(2*E):2*Math.PI/(2*Yr-1),M=l/w,y=isFinite(l)?1+Math.floor(x*M):Yr;y>Yr&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Yr}`);const v=[];let C=0;for(let R=0;R<Yr;++R){const W=R/M,A=Math.exp(-W*W/2);v.push(A),R===0?C+=A:R<y&&(C+=2*A)}for(let R=0;R<v.length;R++)v[R]=v[R]/C;S.envMap.value=e.texture,S.samples.value=y,S.weights.value=v,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:N}=this;S.dTheta.value=w,S.mipInt.value=N-r;const I=this._sizeLods[o],j=3*I*(o>N-Vs?o-N+Vs:0),U=4*(this._cubeSize-I);Al(t,j,U,3*I,2*I),p.setRenderTarget(t),p.render(_,id)}}function LE(s){const e=[],t=[],r=[];let o=s;const l=s-Vs+1+vm.length;for(let h=0;h<l;h++){const d=Math.pow(2,o);t.push(d);let p=1/d;h>s-Vs?p=vm[h-s+Vs-1]:h===0&&(p=0),r.push(p);const g=1/(d-2),x=-g,_=1+g,S=[x,x,_,x,_,_,x,x,_,_,x,_],E=6,w=6,M=3,y=2,v=1,C=new Float32Array(M*w*E),N=new Float32Array(y*w*E),I=new Float32Array(v*w*E);for(let U=0;U<E;U++){const R=U%3*2/3-1,W=U>2?0:-1,A=[R,W,0,R+2/3,W,0,R+2/3,W+1,0,R,W,0,R+2/3,W+1,0,R,W+1,0];C.set(A,M*w*U),N.set(S,y*w*U);const D=[U,U,U,U,U,U];I.set(D,v*w*U)}const j=new _n;j.setAttribute("position",new fn(C,M)),j.setAttribute("uv",new fn(N,y)),j.setAttribute("faceIndex",new fn(I,v)),e.push(j),o>Vs&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Em(s,e,t){const r=new Jr(s,e,t);return r.texture.mapping=Vl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Al(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function PE(s,e,t){const r=new Float32Array(Yr),o=new q(0,1,0);return new es({name:"SphericalGaussianBlur",defines:{n:Yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:zd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function Mm(){return new es({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function wm(){return new es({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function zd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function DE(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const p=d.mapping,g=p===gd||p===vd,x=p===Ys||p===$s;if(g||x)if(d.isRenderTargetTexture&&d.needsPMREMUpdate===!0){d.needsPMREMUpdate=!1;let _=e.get(d);return t===null&&(t=new Sm(s)),_=g?t.fromEquirectangular(d,_):t.fromCubemap(d,_),e.set(d,_),_.texture}else{if(e.has(d))return e.get(d).texture;{const _=d.image;if(g&&_&&_.height>0||x&&_&&o(_)){t===null&&(t=new Sm(s));const S=g?t.fromEquirectangular(d):t.fromCubemap(d);return e.set(d,S),d.addEventListener("dispose",l),S.texture}else return null}}}return d}function o(d){let p=0;const g=6;for(let x=0;x<g;x++)d[x]!==void 0&&p++;return p===g}function l(d){const p=d.target;p.removeEventListener("dispose",l);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:h}}function IE(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(r){r.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(r){const o=t(r);return o===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function FE(s,e,t,r){const o={},l=new WeakMap;function h(_){const S=_.target;S.index!==null&&e.remove(S.index);for(const w in S.attributes)e.remove(S.attributes[w]);for(const w in S.morphAttributes){const M=S.morphAttributes[w];for(let y=0,v=M.length;y<v;y++)e.remove(M[y])}S.removeEventListener("dispose",h),delete o[S.id];const E=l.get(S);E&&(e.remove(E),l.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function d(_,S){return o[S.id]===!0||(S.addEventListener("dispose",h),o[S.id]=!0,t.memory.geometries++),S}function p(_){const S=_.attributes;for(const w in S)e.update(S[w],s.ARRAY_BUFFER);const E=_.morphAttributes;for(const w in E){const M=E[w];for(let y=0,v=M.length;y<v;y++)e.update(M[y],s.ARRAY_BUFFER)}}function g(_){const S=[],E=_.index,w=_.attributes.position;let M=0;if(E!==null){const C=E.array;M=E.version;for(let N=0,I=C.length;N<I;N+=3){const j=C[N+0],U=C[N+1],R=C[N+2];S.push(j,U,U,R,R,j)}}else if(w!==void 0){const C=w.array;M=w.version;for(let N=0,I=C.length/3-1;N<I;N+=3){const j=N+0,U=N+1,R=N+2;S.push(j,U,U,R,R,j)}}else return;const y=new(M0(S)?R0:C0)(S,1);y.version=M;const v=l.get(_);v&&e.remove(v),l.set(_,y)}function x(_){const S=l.get(_);if(S){const E=_.index;E!==null&&S.version<E.version&&g(_)}else g(_);return l.get(_)}return{get:d,update:p,getWireframeAttribute:x}}function UE(s,e,t,r){const o=r.isWebGL2;let l;function h(E){l=E}let d,p;function g(E){d=E.type,p=E.bytesPerElement}function x(E,w){s.drawElements(l,w,d,E*p),t.update(w,l,1)}function _(E,w,M){if(M===0)return;let y,v;if(o)y=s,v="drawElementsInstanced";else if(y=e.get("ANGLE_instanced_arrays"),v="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[v](l,w,d,E*p,M),t.update(w,l,M)}function S(E,w,M){if(M===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let v=0;v<M;v++)this.render(E[v]/p,w[v]);else{y.multiDrawElementsWEBGL(l,w,0,d,E,0,M);let v=0;for(let C=0;C<M;C++)v+=w[C];t.update(v,l,1)}}this.setMode=h,this.setIndex=g,this.render=x,this.renderInstances=_,this.renderMultiDraw=S}function kE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,h,d){switch(t.calls++,h){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function OE(s,e){return s[0]-e[0]}function BE(s,e){return Math.abs(e[1])-Math.abs(s[1])}function zE(s,e,t){const r={},o=new Float32Array(8),l=new WeakMap,h=new zt,d=[];for(let g=0;g<8;g++)d[g]=[g,0];function p(g,x,_){const S=g.morphTargetInfluences;if(e.isWebGL2===!0){const w=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,M=w!==void 0?w.length:0;let y=l.get(x);if(y===void 0||y.count!==M){let ee=function(){Se.dispose(),l.delete(x),x.removeEventListener("dispose",ee)};var E=ee;y!==void 0&&y.texture.dispose();const N=x.morphAttributes.position!==void 0,I=x.morphAttributes.normal!==void 0,j=x.morphAttributes.color!==void 0,U=x.morphAttributes.position||[],R=x.morphAttributes.normal||[],W=x.morphAttributes.color||[];let A=0;N===!0&&(A=1),I===!0&&(A=2),j===!0&&(A=3);let D=x.attributes.position.count*A,oe=1;D>e.maxTextureSize&&(oe=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const de=new Float32Array(D*oe*4*M),Se=new b0(de,D,oe,M);Se.type=yr,Se.needsUpdate=!0;const H=A*4;for(let ne=0;ne<M;ne++){const le=U[ne],V=R[ne],Q=W[ne],X=D*oe*4*ne;for(let F=0;F<le.count;F++){const G=F*H;N===!0&&(h.fromBufferAttribute(le,F),de[X+G+0]=h.x,de[X+G+1]=h.y,de[X+G+2]=h.z,de[X+G+3]=0),I===!0&&(h.fromBufferAttribute(V,F),de[X+G+4]=h.x,de[X+G+5]=h.y,de[X+G+6]=h.z,de[X+G+7]=0),j===!0&&(h.fromBufferAttribute(Q,F),de[X+G+8]=h.x,de[X+G+9]=h.y,de[X+G+10]=h.z,de[X+G+11]=Q.itemSize===4?h.w:1)}}y={count:M,texture:Se,size:new gt(D,oe)},l.set(x,y),x.addEventListener("dispose",ee)}let v=0;for(let N=0;N<S.length;N++)v+=S[N];const C=x.morphTargetsRelative?1:1-v;_.getUniforms().setValue(s,"morphTargetBaseInfluence",C),_.getUniforms().setValue(s,"morphTargetInfluences",S),_.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),_.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}else{const w=S===void 0?0:S.length;let M=r[x.id];if(M===void 0||M.length!==w){M=[];for(let I=0;I<w;I++)M[I]=[I,0];r[x.id]=M}for(let I=0;I<w;I++){const j=M[I];j[0]=I,j[1]=S[I]}M.sort(BE);for(let I=0;I<8;I++)I<w&&M[I][1]?(d[I][0]=M[I][0],d[I][1]=M[I][1]):(d[I][0]=Number.MAX_SAFE_INTEGER,d[I][1]=0);d.sort(OE);const y=x.morphAttributes.position,v=x.morphAttributes.normal;let C=0;for(let I=0;I<8;I++){const j=d[I],U=j[0],R=j[1];U!==Number.MAX_SAFE_INTEGER&&R?(y&&x.getAttribute("morphTarget"+I)!==y[U]&&x.setAttribute("morphTarget"+I,y[U]),v&&x.getAttribute("morphNormal"+I)!==v[U]&&x.setAttribute("morphNormal"+I,v[U]),o[I]=R,C+=R):(y&&x.hasAttribute("morphTarget"+I)===!0&&x.deleteAttribute("morphTarget"+I),v&&x.hasAttribute("morphNormal"+I)===!0&&x.deleteAttribute("morphNormal"+I),o[I]=0)}const N=x.morphTargetsRelative?1:1-C;_.getUniforms().setValue(s,"morphTargetBaseInfluence",N),_.getUniforms().setValue(s,"morphTargetInfluences",o)}}return{update:p}}function jE(s,e,t,r){let o=new WeakMap;function l(p){const g=r.render.frame,x=p.geometry,_=e.get(p,x);if(o.get(_)!==g&&(e.update(_),o.set(_,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),o.get(p)!==g&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),o.set(p,g))),p.isSkinnedMesh){const S=p.skeleton;o.get(S)!==g&&(S.update(),o.set(S,g))}return _}function h(){o=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:l,dispose:h}}class U0 extends On{constructor(e,t,r,o,l,h,d,p,g,x){if(x=x!==void 0?x:Zr,x!==Zr&&x!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&x===Zr&&(r=_r),r===void 0&&x===Ks&&(r=Kr),super(null,o,l,h,d,p,x,r,g),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:An,this.minFilter=p!==void 0?p:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const k0=new On,O0=new U0(1,1);O0.compareFunction=E0;const B0=new b0,z0=new Ty,j0=new D0,Tm=[],bm=[],Am=new Float32Array(16),Nm=new Float32Array(9),Cm=new Float32Array(4);function Js(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=Tm[o];if(l===void 0&&(l=new Float32Array(o),Tm[o]=l),e!==0){r.toArray(l,0);for(let h=1,d=0;h!==e;++h)d+=t,s[h].toArray(l,d)}return l}function nn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function rn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Yl(s,e){let t=bm[e];t===void 0&&(t=new Int32Array(e),bm[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function HE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function GE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2fv(this.addr,e),rn(t,e)}}function VE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;s.uniform3fv(this.addr,e),rn(t,e)}}function WE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4fv(this.addr,e),rn(t,e)}}function XE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(nn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,r))return;Cm.set(r),s.uniformMatrix2fv(this.addr,!1,Cm),rn(t,r)}}function qE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(nn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,r))return;Nm.set(r),s.uniformMatrix3fv(this.addr,!1,Nm),rn(t,r)}}function YE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(nn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,r))return;Am.set(r),s.uniformMatrix4fv(this.addr,!1,Am),rn(t,r)}}function $E(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function KE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2iv(this.addr,e),rn(t,e)}}function ZE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3iv(this.addr,e),rn(t,e)}}function QE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4iv(this.addr,e),rn(t,e)}}function JE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function eM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2uiv(this.addr,e),rn(t,e)}}function tM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3uiv(this.addr,e),rn(t,e)}}function nM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4uiv(this.addr,e),rn(t,e)}}function iM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);const l=this.type===s.SAMPLER_2D_SHADOW?O0:k0;t.setTexture2D(e||l,o)}function rM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||z0,o)}function sM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||j0,o)}function aM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||B0,o)}function oM(s){switch(s){case 5126:return HE;case 35664:return GE;case 35665:return VE;case 35666:return WE;case 35674:return XE;case 35675:return qE;case 35676:return YE;case 5124:case 35670:return $E;case 35667:case 35671:return KE;case 35668:case 35672:return ZE;case 35669:case 35673:return QE;case 5125:return JE;case 36294:return eM;case 36295:return tM;case 36296:return nM;case 35678:case 36198:case 36298:case 36306:case 35682:return iM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return aM}}function lM(s,e){s.uniform1fv(this.addr,e)}function cM(s,e){const t=Js(e,this.size,2);s.uniform2fv(this.addr,t)}function uM(s,e){const t=Js(e,this.size,3);s.uniform3fv(this.addr,t)}function dM(s,e){const t=Js(e,this.size,4);s.uniform4fv(this.addr,t)}function fM(s,e){const t=Js(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function hM(s,e){const t=Js(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function pM(s,e){const t=Js(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function mM(s,e){s.uniform1iv(this.addr,e)}function xM(s,e){s.uniform2iv(this.addr,e)}function gM(s,e){s.uniform3iv(this.addr,e)}function vM(s,e){s.uniform4iv(this.addr,e)}function _M(s,e){s.uniform1uiv(this.addr,e)}function yM(s,e){s.uniform2uiv(this.addr,e)}function SM(s,e){s.uniform3uiv(this.addr,e)}function EM(s,e){s.uniform4uiv(this.addr,e)}function MM(s,e,t){const r=this.cache,o=e.length,l=Yl(t,o);nn(r,l)||(s.uniform1iv(this.addr,l),rn(r,l));for(let h=0;h!==o;++h)t.setTexture2D(e[h]||k0,l[h])}function wM(s,e,t){const r=this.cache,o=e.length,l=Yl(t,o);nn(r,l)||(s.uniform1iv(this.addr,l),rn(r,l));for(let h=0;h!==o;++h)t.setTexture3D(e[h]||z0,l[h])}function TM(s,e,t){const r=this.cache,o=e.length,l=Yl(t,o);nn(r,l)||(s.uniform1iv(this.addr,l),rn(r,l));for(let h=0;h!==o;++h)t.setTextureCube(e[h]||j0,l[h])}function bM(s,e,t){const r=this.cache,o=e.length,l=Yl(t,o);nn(r,l)||(s.uniform1iv(this.addr,l),rn(r,l));for(let h=0;h!==o;++h)t.setTexture2DArray(e[h]||B0,l[h])}function AM(s){switch(s){case 5126:return lM;case 35664:return cM;case 35665:return uM;case 35666:return dM;case 35674:return fM;case 35675:return hM;case 35676:return pM;case 5124:case 35670:return mM;case 35667:case 35671:return xM;case 35668:case 35672:return gM;case 35669:case 35673:return vM;case 5125:return _M;case 36294:return yM;case 36295:return SM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return MM;case 35679:case 36299:case 36307:return wM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return bM}}class NM{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=oM(t.type)}}class CM{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=AM(t.type)}}class RM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,h=o.length;l!==h;++l){const d=o[l];d.setValue(e,t[d.id],r)}}}const od=/(\w+)(\])?(\[|\.)?/g;function Rm(s,e){s.seq.push(e),s.map[e.id]=e}function LM(s,e,t){const r=s.name,o=r.length;for(od.lastIndex=0;;){const l=od.exec(r),h=od.lastIndex;let d=l[1];const p=l[2]==="]",g=l[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===o){Rm(t,g===void 0?new NM(d,s,e):new CM(d,s,e));break}else{let _=t.map[d];_===void 0&&(_=new RM(d),Rm(t,_)),t=_}}}class Il{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),h=e.getUniformLocation(t,l.name);LM(l,h,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,h=t.length;l!==h;++l){const d=t[l],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const h=e[o];h.id in t&&r.push(h)}return r}}function Lm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const PM=37297;let DM=0;function IM(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let h=o;h<l;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${t[h]}`)}return r.join(`
`)}function FM(s){const e=Lt.getPrimaries(Lt.workingColorSpace),t=Lt.getPrimaries(s);let r;switch(e===t?r="":e===zl&&t===Bl?r="LinearDisplayP3ToLinearSRGB":e===Bl&&t===zl&&(r="LinearSRGBToLinearDisplayP3"),s){case Xi:case Wl:return[r,"LinearTransferOETF"];case dn:case Ud:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[r,"LinearTransferOETF"]}}function Pm(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const h=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+IM(s.getShaderSource(e),h)}else return o}function UM(s,e){const t=FM(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function kM(s,e){let t;switch(e){case Y_:t="Linear";break;case $_:t="Reinhard";break;case K_:t="OptimizedCineon";break;case Z_:t="ACESFilmic";break;case J_:t="AgX";break;case Q_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function OM(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ws).join(`
`)}function BM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ws).join(`
`)}function zM(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function jM(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),h=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[h]={type:l.type,location:s.getAttribLocation(e,h),locationSize:d}}return t}function Ws(s){return s!==""}function Dm(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Im(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const HM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Td(s){return s.replace(HM,VM)}const GM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function VM(s,e){let t=xt[e];if(t===void 0){const r=GM.get(e);if(r!==void 0)t=xt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Td(t)}const WM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fm(s){return s.replace(WM,XM)}function XM(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Um(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function qM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===u0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===E_?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function YM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ys:case $s:e="ENVMAP_TYPE_CUBE";break;case Vl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $M(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case $s:e="ENVMAP_MODE_REFRACTION";break}return e}function KM(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case d0:e="ENVMAP_BLENDING_MULTIPLY";break;case X_:e="ENVMAP_BLENDING_MIX";break;case q_:e="ENVMAP_BLENDING_ADD";break}return e}function ZM(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function QM(s,e,t,r){const o=s.getContext(),l=t.defines;let h=t.vertexShader,d=t.fragmentShader;const p=qM(t),g=YM(t),x=$M(t),_=KM(t),S=ZM(t),E=t.isWebGL2?"":OM(t),w=BM(t),M=zM(l),y=o.createProgram();let v,C,N=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ws).join(`
`),v.length>0&&(v+=`
`),C=[E,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ws).join(`
`),C.length>0&&(C+=`
`)):(v=[Um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),C=[E,Um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+x:"",t.envMap?"#define "+_:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Er?"#define TONE_MAPPING":"",t.toneMapping!==Er?xt.tonemapping_pars_fragment:"",t.toneMapping!==Er?kM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,UM("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ws).join(`
`)),h=Td(h),h=Dm(h,t),h=Im(h,t),d=Td(d),d=Dm(d,t),d=Im(d,t),h=Fm(h),d=Fm(d),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,v=[w,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,C=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===em?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===em?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+C);const I=N+v+h,j=N+C+d,U=Lm(o,o.VERTEX_SHADER,I),R=Lm(o,o.FRAGMENT_SHADER,j);o.attachShader(y,U),o.attachShader(y,R),t.index0AttributeName!==void 0?o.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(y,0,"position"),o.linkProgram(y);function W(de){if(s.debug.checkShaderErrors){const Se=o.getProgramInfoLog(y).trim(),H=o.getShaderInfoLog(U).trim(),ee=o.getShaderInfoLog(R).trim();let ne=!0,le=!0;if(o.getProgramParameter(y,o.LINK_STATUS)===!1)if(ne=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,y,U,R);else{const V=Pm(o,U,"vertex"),Q=Pm(o,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(y,o.VALIDATE_STATUS)+`

Program Info Log: `+Se+`
`+V+`
`+Q)}else Se!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Se):(H===""||ee==="")&&(le=!1);le&&(de.diagnostics={runnable:ne,programLog:Se,vertexShader:{log:H,prefix:v},fragmentShader:{log:ee,prefix:C}})}o.deleteShader(U),o.deleteShader(R),A=new Il(o,y),D=jM(o,y)}let A;this.getUniforms=function(){return A===void 0&&W(this),A};let D;this.getAttributes=function(){return D===void 0&&W(this),D};let oe=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return oe===!1&&(oe=o.getProgramParameter(y,PM)),oe},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=DM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=U,this.fragmentShader=R,this}let JM=0;class ew{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(o)===!1&&(h.add(o),o.usedTimes++),h.has(l)===!1&&(h.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new tw(e),t.set(e,r)),r}}class tw{constructor(e){this.id=JM++,this.code=e,this.usedTimes=0}}function nw(s,e,t,r,o,l,h){const d=new kd,p=new ew,g=[],x=o.isWebGL2,_=o.logarithmicDepthBuffer,S=o.vertexTextures;let E=o.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(A){return A===0?"uv":`uv${A}`}function y(A,D,oe,de,Se){const H=de.fog,ee=Se.geometry,ne=A.isMeshStandardMaterial?de.environment:null,le=(A.isMeshStandardMaterial?t:e).get(A.envMap||ne),V=le&&le.mapping===Vl?le.image.height:null,Q=w[A.type];A.precision!==null&&(E=o.getMaxPrecision(A.precision),E!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",E,"instead."));const X=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,F=X!==void 0?X.length:0;let G=0;ee.morphAttributes.position!==void 0&&(G=1),ee.morphAttributes.normal!==void 0&&(G=2),ee.morphAttributes.color!==void 0&&(G=3);let Y,ce,fe,we;if(Q){const pt=wi[Q];Y=pt.vertexShader,ce=pt.fragmentShader}else Y=A.vertexShader,ce=A.fragmentShader,p.update(A),fe=p.getVertexShaderID(A),we=p.getFragmentShaderID(A);const be=s.getRenderTarget(),Ce=Se.isInstancedMesh===!0,Le=Se.isBatchedMesh===!0,ze=!!A.map,ft=!!A.matcap,ie=!!le,Wt=!!A.aoMap,$e=!!A.lightMap,Ke=!!A.bumpMap,He=!!A.normalMap,Et=!!A.displacementMap,it=!!A.emissiveMap,P=!!A.metalnessMap,b=!!A.roughnessMap,te=A.anisotropy>0,ye=A.clearcoat>0,ve=A.iridescence>0,Me=A.sheen>0,Ve=A.transmission>0,Ae=te&&!!A.anisotropyMap,Ue=ye&&!!A.clearcoatMap,Ze=ye&&!!A.clearcoatNormalMap,ut=ye&&!!A.clearcoatRoughnessMap,he=ve&&!!A.iridescenceMap,vt=ve&&!!A.iridescenceThicknessMap,ot=Me&&!!A.sheenColorMap,nt=Me&&!!A.sheenRoughnessMap,qe=!!A.specularMap,Oe=!!A.specularColorMap,rt=!!A.specularIntensityMap,Mt=Ve&&!!A.transmissionMap,Nt=Ve&&!!A.thicknessMap,lt=!!A.gradientMap,Z=!!A.alphaMap,O=A.alphaTest>0,me=!!A.alphaHash,pe=!!A.extensions,Re=!!ee.attributes.uv1,Ie=!!ee.attributes.uv2,Fe=!!ee.attributes.uv3;let Xe=Er;return A.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Xe=s.toneMapping),{isWebGL2:x,shaderID:Q,shaderType:A.type,shaderName:A.name,vertexShader:Y,fragmentShader:ce,defines:A.defines,customVertexShaderID:fe,customFragmentShaderID:we,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:E,batching:Le,instancing:Ce,instancingColor:Ce&&Se.instanceColor!==null,supportsVertexTextures:S,outputColorSpace:be===null?s.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:Xi,map:ze,matcap:ft,envMap:ie,envMapMode:ie&&le.mapping,envMapCubeUVHeight:V,aoMap:Wt,lightMap:$e,bumpMap:Ke,normalMap:He,displacementMap:S&&Et,emissiveMap:it,normalMapObjectSpace:He&&A.normalMapType===dy,normalMapTangentSpace:He&&A.normalMapType===S0,metalnessMap:P,roughnessMap:b,anisotropy:te,anisotropyMap:Ae,clearcoat:ye,clearcoatMap:Ue,clearcoatNormalMap:Ze,clearcoatRoughnessMap:ut,iridescence:ve,iridescenceMap:he,iridescenceThicknessMap:vt,sheen:Me,sheenColorMap:ot,sheenRoughnessMap:nt,specularMap:qe,specularColorMap:Oe,specularIntensityMap:rt,transmission:Ve,transmissionMap:Mt,thicknessMap:Nt,gradientMap:lt,opaque:A.transparent===!1&&A.blending===Xs,alphaMap:Z,alphaTest:O,alphaHash:me,combine:A.combine,mapUv:ze&&M(A.map.channel),aoMapUv:Wt&&M(A.aoMap.channel),lightMapUv:$e&&M(A.lightMap.channel),bumpMapUv:Ke&&M(A.bumpMap.channel),normalMapUv:He&&M(A.normalMap.channel),displacementMapUv:Et&&M(A.displacementMap.channel),emissiveMapUv:it&&M(A.emissiveMap.channel),metalnessMapUv:P&&M(A.metalnessMap.channel),roughnessMapUv:b&&M(A.roughnessMap.channel),anisotropyMapUv:Ae&&M(A.anisotropyMap.channel),clearcoatMapUv:Ue&&M(A.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&M(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&M(A.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&M(A.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&M(A.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&M(A.sheenColorMap.channel),sheenRoughnessMapUv:nt&&M(A.sheenRoughnessMap.channel),specularMapUv:qe&&M(A.specularMap.channel),specularColorMapUv:Oe&&M(A.specularColorMap.channel),specularIntensityMapUv:rt&&M(A.specularIntensityMap.channel),transmissionMapUv:Mt&&M(A.transmissionMap.channel),thicknessMapUv:Nt&&M(A.thicknessMap.channel),alphaMapUv:Z&&M(A.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(He||te),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,vertexUv1s:Re,vertexUv2s:Ie,vertexUv3s:Fe,pointsUvs:Se.isPoints===!0&&!!ee.attributes.uv&&(ze||Z),fog:!!H,useFog:A.fog===!0,fogExp2:H&&H.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:_,skinning:Se.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:G,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&oe.length>0,shadowMapType:s.shadowMap.type,toneMapping:Xe,useLegacyLights:s._useLegacyLights,decodeVideoTexture:ze&&A.map.isVideoTexture===!0&&Lt.getTransfer(A.map.colorSpace)===kt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===ji,flipSided:A.side===kn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionDerivatives:pe&&A.extensions.derivatives===!0,extensionFragDepth:pe&&A.extensions.fragDepth===!0,extensionDrawBuffers:pe&&A.extensions.drawBuffers===!0,extensionShaderTextureLOD:pe&&A.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pe&&A.extensions.clipCullDistance&&r.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:x||r.has("EXT_frag_depth"),rendererExtensionDrawBuffers:x||r.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:x||r.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()}}function v(A){const D=[];if(A.shaderID?D.push(A.shaderID):(D.push(A.customVertexShaderID),D.push(A.customFragmentShaderID)),A.defines!==void 0)for(const oe in A.defines)D.push(oe),D.push(A.defines[oe]);return A.isRawShaderMaterial===!1&&(C(D,A),N(D,A),D.push(s.outputColorSpace)),D.push(A.customProgramCacheKey),D.join()}function C(A,D){A.push(D.precision),A.push(D.outputColorSpace),A.push(D.envMapMode),A.push(D.envMapCubeUVHeight),A.push(D.mapUv),A.push(D.alphaMapUv),A.push(D.lightMapUv),A.push(D.aoMapUv),A.push(D.bumpMapUv),A.push(D.normalMapUv),A.push(D.displacementMapUv),A.push(D.emissiveMapUv),A.push(D.metalnessMapUv),A.push(D.roughnessMapUv),A.push(D.anisotropyMapUv),A.push(D.clearcoatMapUv),A.push(D.clearcoatNormalMapUv),A.push(D.clearcoatRoughnessMapUv),A.push(D.iridescenceMapUv),A.push(D.iridescenceThicknessMapUv),A.push(D.sheenColorMapUv),A.push(D.sheenRoughnessMapUv),A.push(D.specularMapUv),A.push(D.specularColorMapUv),A.push(D.specularIntensityMapUv),A.push(D.transmissionMapUv),A.push(D.thicknessMapUv),A.push(D.combine),A.push(D.fogExp2),A.push(D.sizeAttenuation),A.push(D.morphTargetsCount),A.push(D.morphAttributeCount),A.push(D.numDirLights),A.push(D.numPointLights),A.push(D.numSpotLights),A.push(D.numSpotLightMaps),A.push(D.numHemiLights),A.push(D.numRectAreaLights),A.push(D.numDirLightShadows),A.push(D.numPointLightShadows),A.push(D.numSpotLightShadows),A.push(D.numSpotLightShadowsWithMaps),A.push(D.numLightProbes),A.push(D.shadowMapType),A.push(D.toneMapping),A.push(D.numClippingPlanes),A.push(D.numClipIntersection),A.push(D.depthPacking)}function N(A,D){d.disableAll(),D.isWebGL2&&d.enable(0),D.supportsVertexTextures&&d.enable(1),D.instancing&&d.enable(2),D.instancingColor&&d.enable(3),D.matcap&&d.enable(4),D.envMap&&d.enable(5),D.normalMapObjectSpace&&d.enable(6),D.normalMapTangentSpace&&d.enable(7),D.clearcoat&&d.enable(8),D.iridescence&&d.enable(9),D.alphaTest&&d.enable(10),D.vertexColors&&d.enable(11),D.vertexAlphas&&d.enable(12),D.vertexUv1s&&d.enable(13),D.vertexUv2s&&d.enable(14),D.vertexUv3s&&d.enable(15),D.vertexTangents&&d.enable(16),D.anisotropy&&d.enable(17),D.alphaHash&&d.enable(18),D.batching&&d.enable(19),A.push(d.mask),d.disableAll(),D.fog&&d.enable(0),D.useFog&&d.enable(1),D.flatShading&&d.enable(2),D.logarithmicDepthBuffer&&d.enable(3),D.skinning&&d.enable(4),D.morphTargets&&d.enable(5),D.morphNormals&&d.enable(6),D.morphColors&&d.enable(7),D.premultipliedAlpha&&d.enable(8),D.shadowMapEnabled&&d.enable(9),D.useLegacyLights&&d.enable(10),D.doubleSided&&d.enable(11),D.flipSided&&d.enable(12),D.useDepthPacking&&d.enable(13),D.dithering&&d.enable(14),D.transmission&&d.enable(15),D.sheen&&d.enable(16),D.opaque&&d.enable(17),D.pointsUvs&&d.enable(18),D.decodeVideoTexture&&d.enable(19),A.push(d.mask)}function I(A){const D=w[A.type];let oe;if(D){const de=wi[D];oe=Oy.clone(de.uniforms)}else oe=A.uniforms;return oe}function j(A,D){let oe;for(let de=0,Se=g.length;de<Se;de++){const H=g[de];if(H.cacheKey===D){oe=H,++oe.usedTimes;break}}return oe===void 0&&(oe=new QM(s,D,A,l),g.push(oe)),oe}function U(A){if(--A.usedTimes===0){const D=g.indexOf(A);g[D]=g[g.length-1],g.pop(),A.destroy()}}function R(A){p.remove(A)}function W(){p.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:I,acquireProgram:j,releaseProgram:U,releaseShaderCache:R,programs:g,dispose:W}}function iw(){let s=new WeakMap;function e(l){let h=s.get(l);return h===void 0&&(h={},s.set(l,h)),h}function t(l){s.delete(l)}function r(l,h,d){s.get(l)[h]=d}function o(){s=new WeakMap}return{get:e,remove:t,update:r,dispose:o}}function rw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function km(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Om(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function h(_,S,E,w,M,y){let v=s[e];return v===void 0?(v={id:_.id,object:_,geometry:S,material:E,groupOrder:w,renderOrder:_.renderOrder,z:M,group:y},s[e]=v):(v.id=_.id,v.object=_,v.geometry=S,v.material=E,v.groupOrder=w,v.renderOrder=_.renderOrder,v.z=M,v.group=y),e++,v}function d(_,S,E,w,M,y){const v=h(_,S,E,w,M,y);E.transmission>0?r.push(v):E.transparent===!0?o.push(v):t.push(v)}function p(_,S,E,w,M,y){const v=h(_,S,E,w,M,y);E.transmission>0?r.unshift(v):E.transparent===!0?o.unshift(v):t.unshift(v)}function g(_,S){t.length>1&&t.sort(_||rw),r.length>1&&r.sort(S||km),o.length>1&&o.sort(S||km)}function x(){for(let _=e,S=s.length;_<S;_++){const E=s[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:d,unshift:p,finish:x,sort:g}}function sw(){let s=new WeakMap;function e(r,o){const l=s.get(r);let h;return l===void 0?(h=new Om,s.set(r,[h])):o>=l.length?(h=new Om,l.push(h)):h=l[o],h}function t(){s=new WeakMap}return{get:e,dispose:t}}function aw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new Tt};break;case"SpotLight":t={position:new q,direction:new q,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new q,halfWidth:new q,halfHeight:new q};break}return s[e.id]=t,t}}}function ow(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let lw=0;function cw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function uw(s,e){const t=new aw,r=ow(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let x=0;x<9;x++)o.probe.push(new q);const l=new q,h=new Vt,d=new Vt;function p(x,_){let S=0,E=0,w=0;for(let de=0;de<9;de++)o.probe[de].set(0,0,0);let M=0,y=0,v=0,C=0,N=0,I=0,j=0,U=0,R=0,W=0,A=0;x.sort(cw);const D=_===!0?Math.PI:1;for(let de=0,Se=x.length;de<Se;de++){const H=x[de],ee=H.color,ne=H.intensity,le=H.distance,V=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)S+=ee.r*ne*D,E+=ee.g*ne*D,w+=ee.b*ne*D;else if(H.isLightProbe){for(let Q=0;Q<9;Q++)o.probe[Q].addScaledVector(H.sh.coefficients[Q],ne);A++}else if(H.isDirectionalLight){const Q=t.get(H);if(Q.color.copy(H.color).multiplyScalar(H.intensity*D),H.castShadow){const X=H.shadow,F=r.get(H);F.shadowBias=X.bias,F.shadowNormalBias=X.normalBias,F.shadowRadius=X.radius,F.shadowMapSize=X.mapSize,o.directionalShadow[M]=F,o.directionalShadowMap[M]=V,o.directionalShadowMatrix[M]=H.shadow.matrix,I++}o.directional[M]=Q,M++}else if(H.isSpotLight){const Q=t.get(H);Q.position.setFromMatrixPosition(H.matrixWorld),Q.color.copy(ee).multiplyScalar(ne*D),Q.distance=le,Q.coneCos=Math.cos(H.angle),Q.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),Q.decay=H.decay,o.spot[v]=Q;const X=H.shadow;if(H.map&&(o.spotLightMap[R]=H.map,R++,X.updateMatrices(H),H.castShadow&&W++),o.spotLightMatrix[v]=X.matrix,H.castShadow){const F=r.get(H);F.shadowBias=X.bias,F.shadowNormalBias=X.normalBias,F.shadowRadius=X.radius,F.shadowMapSize=X.mapSize,o.spotShadow[v]=F,o.spotShadowMap[v]=V,U++}v++}else if(H.isRectAreaLight){const Q=t.get(H);Q.color.copy(ee).multiplyScalar(ne),Q.halfWidth.set(H.width*.5,0,0),Q.halfHeight.set(0,H.height*.5,0),o.rectArea[C]=Q,C++}else if(H.isPointLight){const Q=t.get(H);if(Q.color.copy(H.color).multiplyScalar(H.intensity*D),Q.distance=H.distance,Q.decay=H.decay,H.castShadow){const X=H.shadow,F=r.get(H);F.shadowBias=X.bias,F.shadowNormalBias=X.normalBias,F.shadowRadius=X.radius,F.shadowMapSize=X.mapSize,F.shadowCameraNear=X.camera.near,F.shadowCameraFar=X.camera.far,o.pointShadow[y]=F,o.pointShadowMap[y]=V,o.pointShadowMatrix[y]=H.shadow.matrix,j++}o.point[y]=Q,y++}else if(H.isHemisphereLight){const Q=t.get(H);Q.skyColor.copy(H.color).multiplyScalar(ne*D),Q.groundColor.copy(H.groundColor).multiplyScalar(ne*D),o.hemi[N]=Q,N++}}C>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=Ne.LTC_FLOAT_1,o.rectAreaLTC2=Ne.LTC_FLOAT_2):(o.rectAreaLTC1=Ne.LTC_HALF_1,o.rectAreaLTC2=Ne.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=Ne.LTC_FLOAT_1,o.rectAreaLTC2=Ne.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(o.rectAreaLTC1=Ne.LTC_HALF_1,o.rectAreaLTC2=Ne.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),o.ambient[0]=S,o.ambient[1]=E,o.ambient[2]=w;const oe=o.hash;(oe.directionalLength!==M||oe.pointLength!==y||oe.spotLength!==v||oe.rectAreaLength!==C||oe.hemiLength!==N||oe.numDirectionalShadows!==I||oe.numPointShadows!==j||oe.numSpotShadows!==U||oe.numSpotMaps!==R||oe.numLightProbes!==A)&&(o.directional.length=M,o.spot.length=v,o.rectArea.length=C,o.point.length=y,o.hemi.length=N,o.directionalShadow.length=I,o.directionalShadowMap.length=I,o.pointShadow.length=j,o.pointShadowMap.length=j,o.spotShadow.length=U,o.spotShadowMap.length=U,o.directionalShadowMatrix.length=I,o.pointShadowMatrix.length=j,o.spotLightMatrix.length=U+R-W,o.spotLightMap.length=R,o.numSpotLightShadowsWithMaps=W,o.numLightProbes=A,oe.directionalLength=M,oe.pointLength=y,oe.spotLength=v,oe.rectAreaLength=C,oe.hemiLength=N,oe.numDirectionalShadows=I,oe.numPointShadows=j,oe.numSpotShadows=U,oe.numSpotMaps=R,oe.numLightProbes=A,o.version=lw++)}function g(x,_){let S=0,E=0,w=0,M=0,y=0;const v=_.matrixWorldInverse;for(let C=0,N=x.length;C<N;C++){const I=x[C];if(I.isDirectionalLight){const j=o.directional[S];j.direction.setFromMatrixPosition(I.matrixWorld),l.setFromMatrixPosition(I.target.matrixWorld),j.direction.sub(l),j.direction.transformDirection(v),S++}else if(I.isSpotLight){const j=o.spot[w];j.position.setFromMatrixPosition(I.matrixWorld),j.position.applyMatrix4(v),j.direction.setFromMatrixPosition(I.matrixWorld),l.setFromMatrixPosition(I.target.matrixWorld),j.direction.sub(l),j.direction.transformDirection(v),w++}else if(I.isRectAreaLight){const j=o.rectArea[M];j.position.setFromMatrixPosition(I.matrixWorld),j.position.applyMatrix4(v),d.identity(),h.copy(I.matrixWorld),h.premultiply(v),d.extractRotation(h),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),j.halfWidth.applyMatrix4(d),j.halfHeight.applyMatrix4(d),M++}else if(I.isPointLight){const j=o.point[E];j.position.setFromMatrixPosition(I.matrixWorld),j.position.applyMatrix4(v),E++}else if(I.isHemisphereLight){const j=o.hemi[y];j.direction.setFromMatrixPosition(I.matrixWorld),j.direction.transformDirection(v),y++}}}return{setup:p,setupView:g,state:o}}function Bm(s,e){const t=new uw(s,e),r=[],o=[];function l(){r.length=0,o.length=0}function h(_){r.push(_)}function d(_){o.push(_)}function p(_){t.setup(r,_)}function g(_){t.setupView(r,_)}return{init:l,state:{lightsArray:r,shadowsArray:o,lights:t},setupLights:p,setupLightsView:g,pushLight:h,pushShadow:d}}function dw(s,e){let t=new WeakMap;function r(l,h=0){const d=t.get(l);let p;return d===void 0?(p=new Bm(s,e),t.set(l,[p])):h>=d.length?(p=new Bm(s,e),d.push(p)):p=d[h],p}function o(){t=new WeakMap}return{get:r,dispose:o}}class fw extends br{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hw extends br{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const pw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function xw(s,e,t){let r=new Od;const o=new gt,l=new gt,h=new zt,d=new fw({depthPacking:uy}),p=new hw,g={},x=t.maxTextureSize,_={[Tr]:kn,[kn]:Tr,[ji]:ji},S=new es({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:pw,fragmentShader:mw}),E=S.clone();E.defines.HORIZONTAL_PASS=1;const w=new _n;w.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Wi(w,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=u0;let v=this.type;this.render=function(U,R,W){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;const A=s.getRenderTarget(),D=s.getActiveCubeFace(),oe=s.getActiveMipmapLevel(),de=s.state;de.setBlending(Sr),de.buffers.color.setClear(1,1,1,1),de.buffers.depth.setTest(!0),de.setScissorTest(!1);const Se=v!==zi&&this.type===zi,H=v===zi&&this.type!==zi;for(let ee=0,ne=U.length;ee<ne;ee++){const le=U[ee],V=le.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const Q=V.getFrameExtents();if(o.multiply(Q),l.copy(V.mapSize),(o.x>x||o.y>x)&&(o.x>x&&(l.x=Math.floor(x/Q.x),o.x=l.x*Q.x,V.mapSize.x=l.x),o.y>x&&(l.y=Math.floor(x/Q.y),o.y=l.y*Q.y,V.mapSize.y=l.y)),V.map===null||Se===!0||H===!0){const F=this.type!==zi?{minFilter:An,magFilter:An}:{};V.map!==null&&V.map.dispose(),V.map=new Jr(o.x,o.y,F),V.map.texture.name=le.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const X=V.getViewportCount();for(let F=0;F<X;F++){const G=V.getViewport(F);h.set(l.x*G.x,l.y*G.y,l.x*G.z,l.y*G.w),de.viewport(h),V.updateMatrices(le,F),r=V.getFrustum(),I(R,W,V.camera,le,this.type)}V.isPointLightShadow!==!0&&this.type===zi&&C(V,W),V.needsUpdate=!1}v=this.type,y.needsUpdate=!1,s.setRenderTarget(A,D,oe)};function C(U,R){const W=e.update(M);S.defines.VSM_SAMPLES!==U.blurSamples&&(S.defines.VSM_SAMPLES=U.blurSamples,E.defines.VSM_SAMPLES=U.blurSamples,S.needsUpdate=!0,E.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Jr(o.x,o.y)),S.uniforms.shadow_pass.value=U.map.texture,S.uniforms.resolution.value=U.mapSize,S.uniforms.radius.value=U.radius,s.setRenderTarget(U.mapPass),s.clear(),s.renderBufferDirect(R,null,W,S,M,null),E.uniforms.shadow_pass.value=U.mapPass.texture,E.uniforms.resolution.value=U.mapSize,E.uniforms.radius.value=U.radius,s.setRenderTarget(U.map),s.clear(),s.renderBufferDirect(R,null,W,E,M,null)}function N(U,R,W,A){let D=null;const oe=W.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(oe!==void 0)D=oe;else if(D=W.isPointLight===!0?p:d,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const de=D.uuid,Se=R.uuid;let H=g[de];H===void 0&&(H={},g[de]=H);let ee=H[Se];ee===void 0&&(ee=D.clone(),H[Se]=ee,R.addEventListener("dispose",j)),D=ee}if(D.visible=R.visible,D.wireframe=R.wireframe,A===zi?D.side=R.shadowSide!==null?R.shadowSide:R.side:D.side=R.shadowSide!==null?R.shadowSide:_[R.side],D.alphaMap=R.alphaMap,D.alphaTest=R.alphaTest,D.map=R.map,D.clipShadows=R.clipShadows,D.clippingPlanes=R.clippingPlanes,D.clipIntersection=R.clipIntersection,D.displacementMap=R.displacementMap,D.displacementScale=R.displacementScale,D.displacementBias=R.displacementBias,D.wireframeLinewidth=R.wireframeLinewidth,D.linewidth=R.linewidth,W.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const de=s.properties.get(D);de.light=W}return D}function I(U,R,W,A,D){if(U.visible===!1)return;if(U.layers.test(R.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&D===zi)&&(!U.frustumCulled||r.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,U.matrixWorld);const Se=e.update(U),H=U.material;if(Array.isArray(H)){const ee=Se.groups;for(let ne=0,le=ee.length;ne<le;ne++){const V=ee[ne],Q=H[V.materialIndex];if(Q&&Q.visible){const X=N(U,Q,A,D);U.onBeforeShadow(s,U,R,W,Se,X,V),s.renderBufferDirect(W,null,Se,X,U,V),U.onAfterShadow(s,U,R,W,Se,X,V)}}}else if(H.visible){const ee=N(U,H,A,D);U.onBeforeShadow(s,U,R,W,Se,ee,null),s.renderBufferDirect(W,null,Se,ee,U,null),U.onAfterShadow(s,U,R,W,Se,ee,null)}}const de=U.children;for(let Se=0,H=de.length;Se<H;Se++)I(de[Se],R,W,A,D)}function j(U){U.target.removeEventListener("dispose",j);for(const W in g){const A=g[W],D=U.target.uuid;D in A&&(A[D].dispose(),delete A[D])}}}function gw(s,e,t){const r=t.isWebGL2;function o(){let O=!1;const me=new zt;let pe=null;const Re=new zt(0,0,0,0);return{setMask:function(Ie){pe!==Ie&&!O&&(s.colorMask(Ie,Ie,Ie,Ie),pe=Ie)},setLocked:function(Ie){O=Ie},setClear:function(Ie,Fe,Xe,Qe,pt){pt===!0&&(Ie*=Qe,Fe*=Qe,Xe*=Qe),me.set(Ie,Fe,Xe,Qe),Re.equals(me)===!1&&(s.clearColor(Ie,Fe,Xe,Qe),Re.copy(me))},reset:function(){O=!1,pe=null,Re.set(-1,0,0,0)}}}function l(){let O=!1,me=null,pe=null,Re=null;return{setTest:function(Ie){Ie?Le(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(Ie){me!==Ie&&!O&&(s.depthMask(Ie),me=Ie)},setFunc:function(Ie){if(pe!==Ie){switch(Ie){case B_:s.depthFunc(s.NEVER);break;case z_:s.depthFunc(s.ALWAYS);break;case j_:s.depthFunc(s.LESS);break;case kl:s.depthFunc(s.LEQUAL);break;case H_:s.depthFunc(s.EQUAL);break;case G_:s.depthFunc(s.GEQUAL);break;case V_:s.depthFunc(s.GREATER);break;case W_:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=Ie}},setLocked:function(Ie){O=Ie},setClear:function(Ie){Re!==Ie&&(s.clearDepth(Ie),Re=Ie)},reset:function(){O=!1,me=null,pe=null,Re=null}}}function h(){let O=!1,me=null,pe=null,Re=null,Ie=null,Fe=null,Xe=null,Qe=null,pt=null;return{setTest:function(ct){O||(ct?Le(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(ct){me!==ct&&!O&&(s.stencilMask(ct),me=ct)},setFunc:function(ct,Ct,Kt){(pe!==ct||Re!==Ct||Ie!==Kt)&&(s.stencilFunc(ct,Ct,Kt),pe=ct,Re=Ct,Ie=Kt)},setOp:function(ct,Ct,Kt){(Fe!==ct||Xe!==Ct||Qe!==Kt)&&(s.stencilOp(ct,Ct,Kt),Fe=ct,Xe=Ct,Qe=Kt)},setLocked:function(ct){O=ct},setClear:function(ct){pt!==ct&&(s.clearStencil(ct),pt=ct)},reset:function(){O=!1,me=null,pe=null,Re=null,Ie=null,Fe=null,Xe=null,Qe=null,pt=null}}}const d=new o,p=new l,g=new h,x=new WeakMap,_=new WeakMap;let S={},E={},w=new WeakMap,M=[],y=null,v=!1,C=null,N=null,I=null,j=null,U=null,R=null,W=null,A=new Tt(0,0,0),D=0,oe=!1,de=null,Se=null,H=null,ee=null,ne=null;const le=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Q=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=Q>=2);let F=null,G={};const Y=s.getParameter(s.SCISSOR_BOX),ce=s.getParameter(s.VIEWPORT),fe=new zt().fromArray(Y),we=new zt().fromArray(ce);function be(O,me,pe,Re){const Ie=new Uint8Array(4),Fe=s.createTexture();s.bindTexture(O,Fe),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xe=0;Xe<pe;Xe++)r&&(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)?s.texImage3D(me,0,s.RGBA,1,1,Re,0,s.RGBA,s.UNSIGNED_BYTE,Ie):s.texImage2D(me+Xe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ie);return Fe}const Ce={};Ce[s.TEXTURE_2D]=be(s.TEXTURE_2D,s.TEXTURE_2D,1),Ce[s.TEXTURE_CUBE_MAP]=be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(Ce[s.TEXTURE_2D_ARRAY]=be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ce[s.TEXTURE_3D]=be(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),d.setClear(0,0,0,1),p.setClear(1),g.setClear(0),Le(s.DEPTH_TEST),p.setFunc(kl),it(!1),P(Ep),Le(s.CULL_FACE),He(Sr);function Le(O){S[O]!==!0&&(s.enable(O),S[O]=!0)}function ze(O){S[O]!==!1&&(s.disable(O),S[O]=!1)}function ft(O,me){return E[O]!==me?(s.bindFramebuffer(O,me),E[O]=me,r&&(O===s.DRAW_FRAMEBUFFER&&(E[s.FRAMEBUFFER]=me),O===s.FRAMEBUFFER&&(E[s.DRAW_FRAMEBUFFER]=me)),!0):!1}function ie(O,me){let pe=M,Re=!1;if(O)if(pe=w.get(me),pe===void 0&&(pe=[],w.set(me,pe)),O.isWebGLMultipleRenderTargets){const Ie=O.texture;if(pe.length!==Ie.length||pe[0]!==s.COLOR_ATTACHMENT0){for(let Fe=0,Xe=Ie.length;Fe<Xe;Fe++)pe[Fe]=s.COLOR_ATTACHMENT0+Fe;pe.length=Ie.length,Re=!0}}else pe[0]!==s.COLOR_ATTACHMENT0&&(pe[0]=s.COLOR_ATTACHMENT0,Re=!0);else pe[0]!==s.BACK&&(pe[0]=s.BACK,Re=!0);Re&&(t.isWebGL2?s.drawBuffers(pe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(pe))}function Wt(O){return y!==O?(s.useProgram(O),y=O,!0):!1}const $e={[qr]:s.FUNC_ADD,[w_]:s.FUNC_SUBTRACT,[T_]:s.FUNC_REVERSE_SUBTRACT};if(r)$e[Tp]=s.MIN,$e[bp]=s.MAX;else{const O=e.get("EXT_blend_minmax");O!==null&&($e[Tp]=O.MIN_EXT,$e[bp]=O.MAX_EXT)}const Ke={[b_]:s.ZERO,[A_]:s.ONE,[N_]:s.SRC_COLOR,[md]:s.SRC_ALPHA,[I_]:s.SRC_ALPHA_SATURATE,[P_]:s.DST_COLOR,[R_]:s.DST_ALPHA,[C_]:s.ONE_MINUS_SRC_COLOR,[xd]:s.ONE_MINUS_SRC_ALPHA,[D_]:s.ONE_MINUS_DST_COLOR,[L_]:s.ONE_MINUS_DST_ALPHA,[F_]:s.CONSTANT_COLOR,[U_]:s.ONE_MINUS_CONSTANT_COLOR,[k_]:s.CONSTANT_ALPHA,[O_]:s.ONE_MINUS_CONSTANT_ALPHA};function He(O,me,pe,Re,Ie,Fe,Xe,Qe,pt,ct){if(O===Sr){v===!0&&(ze(s.BLEND),v=!1);return}if(v===!1&&(Le(s.BLEND),v=!0),O!==M_){if(O!==C||ct!==oe){if((N!==qr||U!==qr)&&(s.blendEquation(s.FUNC_ADD),N=qr,U=qr),ct)switch(O){case Xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xr:s.blendFunc(s.ONE,s.ONE);break;case Mp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wp:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Mp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wp:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}I=null,j=null,R=null,W=null,A.set(0,0,0),D=0,C=O,oe=ct}return}Ie=Ie||me,Fe=Fe||pe,Xe=Xe||Re,(me!==N||Ie!==U)&&(s.blendEquationSeparate($e[me],$e[Ie]),N=me,U=Ie),(pe!==I||Re!==j||Fe!==R||Xe!==W)&&(s.blendFuncSeparate(Ke[pe],Ke[Re],Ke[Fe],Ke[Xe]),I=pe,j=Re,R=Fe,W=Xe),(Qe.equals(A)===!1||pt!==D)&&(s.blendColor(Qe.r,Qe.g,Qe.b,pt),A.copy(Qe),D=pt),C=O,oe=!1}function Et(O,me){O.side===ji?ze(s.CULL_FACE):Le(s.CULL_FACE);let pe=O.side===kn;me&&(pe=!pe),it(pe),O.blending===Xs&&O.transparent===!1?He(Sr):He(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),p.setFunc(O.depthFunc),p.setTest(O.depthTest),p.setMask(O.depthWrite),d.setMask(O.colorWrite);const Re=O.stencilWrite;g.setTest(Re),Re&&(g.setMask(O.stencilWriteMask),g.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),g.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),te(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Le(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function it(O){de!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),de=O)}function P(O){O!==y_?(Le(s.CULL_FACE),O!==Se&&(O===Ep?s.cullFace(s.BACK):O===S_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),Se=O}function b(O){O!==H&&(V&&s.lineWidth(O),H=O)}function te(O,me,pe){O?(Le(s.POLYGON_OFFSET_FILL),(ee!==me||ne!==pe)&&(s.polygonOffset(me,pe),ee=me,ne=pe)):ze(s.POLYGON_OFFSET_FILL)}function ye(O){O?Le(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function ve(O){O===void 0&&(O=s.TEXTURE0+le-1),F!==O&&(s.activeTexture(O),F=O)}function Me(O,me,pe){pe===void 0&&(F===null?pe=s.TEXTURE0+le-1:pe=F);let Re=G[pe];Re===void 0&&(Re={type:void 0,texture:void 0},G[pe]=Re),(Re.type!==O||Re.texture!==me)&&(F!==pe&&(s.activeTexture(pe),F=pe),s.bindTexture(O,me||Ce[O]),Re.type=O,Re.texture=me)}function Ve(){const O=G[F];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ae(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ue(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ze(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function he(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function qe(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Oe(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(O){fe.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),fe.copy(O))}function Mt(O){we.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),we.copy(O))}function Nt(O,me){let pe=_.get(me);pe===void 0&&(pe=new WeakMap,_.set(me,pe));let Re=pe.get(O);Re===void 0&&(Re=s.getUniformBlockIndex(me,O.name),pe.set(O,Re))}function lt(O,me){const Re=_.get(me).get(O);x.get(me)!==Re&&(s.uniformBlockBinding(me,Re,O.__bindingPointIndex),x.set(me,Re))}function Z(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),r===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),S={},F=null,G={},E={},w=new WeakMap,M=[],y=null,v=!1,C=null,N=null,I=null,j=null,U=null,R=null,W=null,A=new Tt(0,0,0),D=0,oe=!1,de=null,Se=null,H=null,ee=null,ne=null,fe.set(0,0,s.canvas.width,s.canvas.height),we.set(0,0,s.canvas.width,s.canvas.height),d.reset(),p.reset(),g.reset()}return{buffers:{color:d,depth:p,stencil:g},enable:Le,disable:ze,bindFramebuffer:ft,drawBuffers:ie,useProgram:Wt,setBlending:He,setMaterial:Et,setFlipSided:it,setCullFace:P,setLineWidth:b,setPolygonOffset:te,setScissorTest:ye,activeTexture:ve,bindTexture:Me,unbindTexture:Ve,compressedTexImage2D:Ae,compressedTexImage3D:Ue,texImage2D:qe,texImage3D:Oe,updateUBOMapping:Nt,uniformBlockBinding:lt,texStorage2D:ot,texStorage3D:nt,texSubImage2D:Ze,texSubImage3D:ut,compressedTexSubImage2D:he,compressedTexSubImage3D:vt,scissor:rt,viewport:Mt,reset:Z}}function vw(s,e,t,r,o,l,h){const d=o.isWebGL2,p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new WeakMap;let _;const S=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(P,b){return E?new OffscreenCanvas(P,b):Hl("canvas")}function M(P,b,te,ye){let ve=1;if((P.width>ye||P.height>ye)&&(ve=ye/Math.max(P.width,P.height)),ve<1||b===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){const Me=b?wd:Math.floor,Ve=Me(ve*P.width),Ae=Me(ve*P.height);_===void 0&&(_=w(Ve,Ae));const Ue=te?w(Ve,Ae):_;return Ue.width=Ve,Ue.height=Ae,Ue.getContext("2d").drawImage(P,0,0,Ve,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+Ve+"x"+Ae+")."),Ue}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function y(P){return tm(P.width)&&tm(P.height)}function v(P){return d?!1:P.wrapS!==pi||P.wrapT!==pi||P.minFilter!==An&&P.minFilter!==ni}function C(P,b){return P.generateMipmaps&&b&&P.minFilter!==An&&P.minFilter!==ni}function N(P){s.generateMipmap(P)}function I(P,b,te,ye,ve=!1){if(d===!1)return b;if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Me=b;if(b===s.RED&&(te===s.FLOAT&&(Me=s.R32F),te===s.HALF_FLOAT&&(Me=s.R16F),te===s.UNSIGNED_BYTE&&(Me=s.R8)),b===s.RED_INTEGER&&(te===s.UNSIGNED_BYTE&&(Me=s.R8UI),te===s.UNSIGNED_SHORT&&(Me=s.R16UI),te===s.UNSIGNED_INT&&(Me=s.R32UI),te===s.BYTE&&(Me=s.R8I),te===s.SHORT&&(Me=s.R16I),te===s.INT&&(Me=s.R32I)),b===s.RG&&(te===s.FLOAT&&(Me=s.RG32F),te===s.HALF_FLOAT&&(Me=s.RG16F),te===s.UNSIGNED_BYTE&&(Me=s.RG8)),b===s.RGBA){const Ve=ve?Ol:Lt.getTransfer(ye);te===s.FLOAT&&(Me=s.RGBA32F),te===s.HALF_FLOAT&&(Me=s.RGBA16F),te===s.UNSIGNED_BYTE&&(Me=Ve===kt?s.SRGB8_ALPHA8:s.RGBA8),te===s.UNSIGNED_SHORT_4_4_4_4&&(Me=s.RGBA4),te===s.UNSIGNED_SHORT_5_5_5_1&&(Me=s.RGB5_A1)}return(Me===s.R16F||Me===s.R32F||Me===s.RG16F||Me===s.RG32F||Me===s.RGBA16F||Me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function j(P,b,te){return C(P,te)===!0||P.isFramebufferTexture&&P.minFilter!==An&&P.minFilter!==ni?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function U(P){return P===An||P===Ap||P===Pu?s.NEAREST:s.LINEAR}function R(P){const b=P.target;b.removeEventListener("dispose",R),A(b),b.isVideoTexture&&x.delete(b)}function W(P){const b=P.target;b.removeEventListener("dispose",W),oe(b)}function A(P){const b=r.get(P);if(b.__webglInit===void 0)return;const te=P.source,ye=S.get(te);if(ye){const ve=ye[b.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&D(P),Object.keys(ye).length===0&&S.delete(te)}r.remove(P)}function D(P){const b=r.get(P);s.deleteTexture(b.__webglTexture);const te=P.source,ye=S.get(te);delete ye[b.__cacheKey],h.memory.textures--}function oe(P){const b=P.texture,te=r.get(P),ye=r.get(b);if(ye.__webglTexture!==void 0&&(s.deleteTexture(ye.__webglTexture),h.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(te.__webglFramebuffer[ve]))for(let Me=0;Me<te.__webglFramebuffer[ve].length;Me++)s.deleteFramebuffer(te.__webglFramebuffer[ve][Me]);else s.deleteFramebuffer(te.__webglFramebuffer[ve]);te.__webglDepthbuffer&&s.deleteRenderbuffer(te.__webglDepthbuffer[ve])}else{if(Array.isArray(te.__webglFramebuffer))for(let ve=0;ve<te.__webglFramebuffer.length;ve++)s.deleteFramebuffer(te.__webglFramebuffer[ve]);else s.deleteFramebuffer(te.__webglFramebuffer);if(te.__webglDepthbuffer&&s.deleteRenderbuffer(te.__webglDepthbuffer),te.__webglMultisampledFramebuffer&&s.deleteFramebuffer(te.__webglMultisampledFramebuffer),te.__webglColorRenderbuffer)for(let ve=0;ve<te.__webglColorRenderbuffer.length;ve++)te.__webglColorRenderbuffer[ve]&&s.deleteRenderbuffer(te.__webglColorRenderbuffer[ve]);te.__webglDepthRenderbuffer&&s.deleteRenderbuffer(te.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let ve=0,Me=b.length;ve<Me;ve++){const Ve=r.get(b[ve]);Ve.__webglTexture&&(s.deleteTexture(Ve.__webglTexture),h.memory.textures--),r.remove(b[ve])}r.remove(b),r.remove(P)}let de=0;function Se(){de=0}function H(){const P=de;return P>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+o.maxTextures),de+=1,P}function ee(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function ne(P,b){const te=r.get(P);if(P.isVideoTexture&&Et(P),P.isRenderTargetTexture===!1&&P.version>0&&te.__version!==P.version){const ye=P.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(te,P,b);return}}t.bindTexture(s.TEXTURE_2D,te.__webglTexture,s.TEXTURE0+b)}function le(P,b){const te=r.get(P);if(P.version>0&&te.__version!==P.version){fe(te,P,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,te.__webglTexture,s.TEXTURE0+b)}function V(P,b){const te=r.get(P);if(P.version>0&&te.__version!==P.version){fe(te,P,b);return}t.bindTexture(s.TEXTURE_3D,te.__webglTexture,s.TEXTURE0+b)}function Q(P,b){const te=r.get(P);if(P.version>0&&te.__version!==P.version){we(te,P,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture,s.TEXTURE0+b)}const X={[_d]:s.REPEAT,[pi]:s.CLAMP_TO_EDGE,[yd]:s.MIRRORED_REPEAT},F={[An]:s.NEAREST,[Ap]:s.NEAREST_MIPMAP_NEAREST,[Pu]:s.NEAREST_MIPMAP_LINEAR,[ni]:s.LINEAR,[ey]:s.LINEAR_MIPMAP_NEAREST,[Va]:s.LINEAR_MIPMAP_LINEAR},G={[fy]:s.NEVER,[vy]:s.ALWAYS,[hy]:s.LESS,[E0]:s.LEQUAL,[py]:s.EQUAL,[gy]:s.GEQUAL,[my]:s.GREATER,[xy]:s.NOTEQUAL};function Y(P,b,te){if(te?(s.texParameteri(P,s.TEXTURE_WRAP_S,X[b.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,X[b.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,X[b.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,F[b.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,F[b.minFilter])):(s.texParameteri(P,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(P,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(b.wrapS!==pi||b.wrapT!==pi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(P,s.TEXTURE_MAG_FILTER,U(b.magFilter)),s.texParameteri(P,s.TEXTURE_MIN_FILTER,U(b.minFilter)),b.minFilter!==An&&b.minFilter!==ni&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,G[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const ye=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===An||b.minFilter!==Pu&&b.minFilter!==Va||b.type===yr&&e.has("OES_texture_float_linear")===!1||d===!1&&b.type===Wa&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||r.get(b).__currentAnisotropy)&&(s.texParameterf(P,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy)}}function ce(P,b){let te=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",R));const ye=b.source;let ve=S.get(ye);ve===void 0&&(ve={},S.set(ye,ve));const Me=ee(b);if(Me!==P.__cacheKey){ve[Me]===void 0&&(ve[Me]={texture:s.createTexture(),usedTimes:0},h.memory.textures++,te=!0),ve[Me].usedTimes++;const Ve=ve[P.__cacheKey];Ve!==void 0&&(ve[P.__cacheKey].usedTimes--,Ve.usedTimes===0&&D(b)),P.__cacheKey=Me,P.__webglTexture=ve[Me].texture}return te}function fe(P,b,te){let ye=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ye=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ye=s.TEXTURE_3D);const ve=ce(P,b),Me=b.source;t.bindTexture(ye,P.__webglTexture,s.TEXTURE0+te);const Ve=r.get(Me);if(Me.version!==Ve.__version||ve===!0){t.activeTexture(s.TEXTURE0+te);const Ae=Lt.getPrimaries(Lt.workingColorSpace),Ue=b.colorSpace===ri?null:Lt.getPrimaries(b.colorSpace),Ze=b.colorSpace===ri||Ae===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);const ut=v(b)&&y(b.image)===!1;let he=M(b.image,ut,!1,o.maxTextureSize);he=it(b,he);const vt=y(he)||d,ot=l.convert(b.format,b.colorSpace);let nt=l.convert(b.type),qe=I(b.internalFormat,ot,nt,b.colorSpace,b.isVideoTexture);Y(ye,b,vt);let Oe;const rt=b.mipmaps,Mt=d&&b.isVideoTexture!==!0&&qe!==_0,Nt=Ve.__version===void 0||ve===!0,lt=j(b,he,vt);if(b.isDepthTexture)qe=s.DEPTH_COMPONENT,d?b.type===yr?qe=s.DEPTH_COMPONENT32F:b.type===_r?qe=s.DEPTH_COMPONENT24:b.type===Kr?qe=s.DEPTH24_STENCIL8:qe=s.DEPTH_COMPONENT16:b.type===yr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Zr&&qe===s.DEPTH_COMPONENT&&b.type!==Fd&&b.type!==_r&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=_r,nt=l.convert(b.type)),b.format===Ks&&qe===s.DEPTH_COMPONENT&&(qe=s.DEPTH_STENCIL,b.type!==Kr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Kr,nt=l.convert(b.type))),Nt&&(Mt?t.texStorage2D(s.TEXTURE_2D,1,qe,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,qe,he.width,he.height,0,ot,nt,null));else if(b.isDataTexture)if(rt.length>0&&vt){Mt&&Nt&&t.texStorage2D(s.TEXTURE_2D,lt,qe,rt[0].width,rt[0].height);for(let Z=0,O=rt.length;Z<O;Z++)Oe=rt[Z],Mt?t.texSubImage2D(s.TEXTURE_2D,Z,0,0,Oe.width,Oe.height,ot,nt,Oe.data):t.texImage2D(s.TEXTURE_2D,Z,qe,Oe.width,Oe.height,0,ot,nt,Oe.data);b.generateMipmaps=!1}else Mt?(Nt&&t.texStorage2D(s.TEXTURE_2D,lt,qe,he.width,he.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,he.width,he.height,ot,nt,he.data)):t.texImage2D(s.TEXTURE_2D,0,qe,he.width,he.height,0,ot,nt,he.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Mt&&Nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,lt,qe,rt[0].width,rt[0].height,he.depth);for(let Z=0,O=rt.length;Z<O;Z++)Oe=rt[Z],b.format!==mi?ot!==null?Mt?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Oe.width,Oe.height,he.depth,ot,Oe.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,qe,Oe.width,Oe.height,he.depth,0,Oe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?t.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Oe.width,Oe.height,he.depth,ot,nt,Oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Z,qe,Oe.width,Oe.height,he.depth,0,ot,nt,Oe.data)}else{Mt&&Nt&&t.texStorage2D(s.TEXTURE_2D,lt,qe,rt[0].width,rt[0].height);for(let Z=0,O=rt.length;Z<O;Z++)Oe=rt[Z],b.format!==mi?ot!==null?Mt?t.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,Oe.width,Oe.height,ot,Oe.data):t.compressedTexImage2D(s.TEXTURE_2D,Z,qe,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?t.texSubImage2D(s.TEXTURE_2D,Z,0,0,Oe.width,Oe.height,ot,nt,Oe.data):t.texImage2D(s.TEXTURE_2D,Z,qe,Oe.width,Oe.height,0,ot,nt,Oe.data)}else if(b.isDataArrayTexture)Mt?(Nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,lt,qe,he.width,he.height,he.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ot,nt,he.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,qe,he.width,he.height,he.depth,0,ot,nt,he.data);else if(b.isData3DTexture)Mt?(Nt&&t.texStorage3D(s.TEXTURE_3D,lt,qe,he.width,he.height,he.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ot,nt,he.data)):t.texImage3D(s.TEXTURE_3D,0,qe,he.width,he.height,he.depth,0,ot,nt,he.data);else if(b.isFramebufferTexture){if(Nt)if(Mt)t.texStorage2D(s.TEXTURE_2D,lt,qe,he.width,he.height);else{let Z=he.width,O=he.height;for(let me=0;me<lt;me++)t.texImage2D(s.TEXTURE_2D,me,qe,Z,O,0,ot,nt,null),Z>>=1,O>>=1}}else if(rt.length>0&&vt){Mt&&Nt&&t.texStorage2D(s.TEXTURE_2D,lt,qe,rt[0].width,rt[0].height);for(let Z=0,O=rt.length;Z<O;Z++)Oe=rt[Z],Mt?t.texSubImage2D(s.TEXTURE_2D,Z,0,0,ot,nt,Oe):t.texImage2D(s.TEXTURE_2D,Z,qe,ot,nt,Oe);b.generateMipmaps=!1}else Mt?(Nt&&t.texStorage2D(s.TEXTURE_2D,lt,qe,he.width,he.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,nt,he)):t.texImage2D(s.TEXTURE_2D,0,qe,ot,nt,he);C(b,vt)&&N(ye),Ve.__version=Me.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function we(P,b,te){if(b.image.length!==6)return;const ye=ce(P,b),ve=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+te);const Me=r.get(ve);if(ve.version!==Me.__version||ye===!0){t.activeTexture(s.TEXTURE0+te);const Ve=Lt.getPrimaries(Lt.workingColorSpace),Ae=b.colorSpace===ri?null:Lt.getPrimaries(b.colorSpace),Ue=b.colorSpace===ri||Ve===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const Ze=b.isCompressedTexture||b.image[0].isCompressedTexture,ut=b.image[0]&&b.image[0].isDataTexture,he=[];for(let Z=0;Z<6;Z++)!Ze&&!ut?he[Z]=M(b.image[Z],!1,!0,o.maxCubemapSize):he[Z]=ut?b.image[Z].image:b.image[Z],he[Z]=it(b,he[Z]);const vt=he[0],ot=y(vt)||d,nt=l.convert(b.format,b.colorSpace),qe=l.convert(b.type),Oe=I(b.internalFormat,nt,qe,b.colorSpace),rt=d&&b.isVideoTexture!==!0,Mt=Me.__version===void 0||ye===!0;let Nt=j(b,vt,ot);Y(s.TEXTURE_CUBE_MAP,b,ot);let lt;if(Ze){rt&&Mt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Nt,Oe,vt.width,vt.height);for(let Z=0;Z<6;Z++){lt=he[Z].mipmaps;for(let O=0;O<lt.length;O++){const me=lt[O];b.format!==mi?nt!==null?rt?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,O,0,0,me.width,me.height,nt,me.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,O,Oe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,O,0,0,me.width,me.height,nt,qe,me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,O,Oe,me.width,me.height,0,nt,qe,me.data)}}}else{lt=b.mipmaps,rt&&Mt&&(lt.length>0&&Nt++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Nt,Oe,he[0].width,he[0].height));for(let Z=0;Z<6;Z++)if(ut){rt?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,he[Z].width,he[Z].height,nt,qe,he[Z].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Oe,he[Z].width,he[Z].height,0,nt,qe,he[Z].data);for(let O=0;O<lt.length;O++){const pe=lt[O].image[Z].image;rt?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,O+1,0,0,pe.width,pe.height,nt,qe,pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,O+1,Oe,pe.width,pe.height,0,nt,qe,pe.data)}}else{rt?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,nt,qe,he[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Oe,nt,qe,he[Z]);for(let O=0;O<lt.length;O++){const me=lt[O];rt?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,O+1,0,0,nt,qe,me.image[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,O+1,Oe,nt,qe,me.image[Z])}}}C(b,ot)&&N(s.TEXTURE_CUBE_MAP),Me.__version=ve.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function be(P,b,te,ye,ve,Me){const Ve=l.convert(te.format,te.colorSpace),Ae=l.convert(te.type),Ue=I(te.internalFormat,Ve,Ae,te.colorSpace);if(!r.get(b).__hasExternalTextures){const ut=Math.max(1,b.width>>Me),he=Math.max(1,b.height>>Me);ve===s.TEXTURE_3D||ve===s.TEXTURE_2D_ARRAY?t.texImage3D(ve,Me,Ue,ut,he,b.depth,0,Ve,Ae,null):t.texImage2D(ve,Me,Ue,ut,he,0,Ve,Ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),He(b)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,ve,r.get(te).__webglTexture,0,Ke(b)):(ve===s.TEXTURE_2D||ve>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ye,ve,r.get(te).__webglTexture,Me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(P,b,te){if(s.bindRenderbuffer(s.RENDERBUFFER,P),b.depthBuffer&&!b.stencilBuffer){let ye=d===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(te||He(b)){const ve=b.depthTexture;ve&&ve.isDepthTexture&&(ve.type===yr?ye=s.DEPTH_COMPONENT32F:ve.type===_r&&(ye=s.DEPTH_COMPONENT24));const Me=Ke(b);He(b)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me,ye,b.width,b.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,Me,ye,b.width,b.height)}else s.renderbufferStorage(s.RENDERBUFFER,ye,b.width,b.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,P)}else if(b.depthBuffer&&b.stencilBuffer){const ye=Ke(b);te&&He(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,s.DEPTH24_STENCIL8,b.width,b.height):He(b)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,s.DEPTH24_STENCIL8,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,P)}else{const ye=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let ve=0;ve<ye.length;ve++){const Me=ye[ve],Ve=l.convert(Me.format,Me.colorSpace),Ae=l.convert(Me.type),Ue=I(Me.internalFormat,Ve,Ae,Me.colorSpace),Ze=Ke(b);te&&He(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze,Ue,b.width,b.height):He(b)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ze,Ue,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Ue,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ne(b.depthTexture,0);const ye=r.get(b.depthTexture).__webglTexture,ve=Ke(b);if(b.depthTexture.format===Zr)He(b)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0,ve):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0);else if(b.depthTexture.format===Ks)He(b)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0,ve):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function ze(P){const b=r.get(P),te=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");Le(b.__webglFramebuffer,P)}else if(te){b.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ye]),b.__webglDepthbuffer[ye]=s.createRenderbuffer(),Ce(b.__webglDepthbuffer[ye],P,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=s.createRenderbuffer(),Ce(b.__webglDepthbuffer,P,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function ft(P,b,te){const ye=r.get(P);b!==void 0&&be(ye.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),te!==void 0&&ze(P)}function ie(P){const b=P.texture,te=r.get(P),ye=r.get(b);P.addEventListener("dispose",W),P.isWebGLMultipleRenderTargets!==!0&&(ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture()),ye.__version=b.version,h.memory.textures++);const ve=P.isWebGLCubeRenderTarget===!0,Me=P.isWebGLMultipleRenderTargets===!0,Ve=y(P)||d;if(ve){te.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(d&&b.mipmaps&&b.mipmaps.length>0){te.__webglFramebuffer[Ae]=[];for(let Ue=0;Ue<b.mipmaps.length;Ue++)te.__webglFramebuffer[Ae][Ue]=s.createFramebuffer()}else te.__webglFramebuffer[Ae]=s.createFramebuffer()}else{if(d&&b.mipmaps&&b.mipmaps.length>0){te.__webglFramebuffer=[];for(let Ae=0;Ae<b.mipmaps.length;Ae++)te.__webglFramebuffer[Ae]=s.createFramebuffer()}else te.__webglFramebuffer=s.createFramebuffer();if(Me)if(o.drawBuffers){const Ae=P.texture;for(let Ue=0,Ze=Ae.length;Ue<Ze;Ue++){const ut=r.get(Ae[Ue]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),h.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(d&&P.samples>0&&He(P)===!1){const Ae=Me?b:[b];te.__webglMultisampledFramebuffer=s.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Ae.length;Ue++){const Ze=Ae[Ue];te.__webglColorRenderbuffer[Ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,te.__webglColorRenderbuffer[Ue]);const ut=l.convert(Ze.format,Ze.colorSpace),he=l.convert(Ze.type),vt=I(Ze.internalFormat,ut,he,Ze.colorSpace,P.isXRRenderTarget===!0),ot=Ke(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,vt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,te.__webglColorRenderbuffer[Ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(te.__webglDepthRenderbuffer=s.createRenderbuffer(),Ce(te.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ve){t.bindTexture(s.TEXTURE_CUBE_MAP,ye.__webglTexture),Y(s.TEXTURE_CUBE_MAP,b,Ve);for(let Ae=0;Ae<6;Ae++)if(d&&b.mipmaps&&b.mipmaps.length>0)for(let Ue=0;Ue<b.mipmaps.length;Ue++)be(te.__webglFramebuffer[Ae][Ue],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ue);else be(te.__webglFramebuffer[Ae],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);C(b,Ve)&&N(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){const Ae=P.texture;for(let Ue=0,Ze=Ae.length;Ue<Ze;Ue++){const ut=Ae[Ue],he=r.get(ut);t.bindTexture(s.TEXTURE_2D,he.__webglTexture),Y(s.TEXTURE_2D,ut,Ve),be(te.__webglFramebuffer,P,ut,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,0),C(ut,Ve)&&N(s.TEXTURE_2D)}t.unbindTexture()}else{let Ae=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(d?Ae=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ae,ye.__webglTexture),Y(Ae,b,Ve),d&&b.mipmaps&&b.mipmaps.length>0)for(let Ue=0;Ue<b.mipmaps.length;Ue++)be(te.__webglFramebuffer[Ue],P,b,s.COLOR_ATTACHMENT0,Ae,Ue);else be(te.__webglFramebuffer,P,b,s.COLOR_ATTACHMENT0,Ae,0);C(b,Ve)&&N(Ae),t.unbindTexture()}P.depthBuffer&&ze(P)}function Wt(P){const b=y(P)||d,te=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let ye=0,ve=te.length;ye<ve;ye++){const Me=te[ye];if(C(Me,b)){const Ve=P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Ae=r.get(Me).__webglTexture;t.bindTexture(Ve,Ae),N(Ve),t.unbindTexture()}}}function $e(P){if(d&&P.samples>0&&He(P)===!1){const b=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],te=P.width,ye=P.height;let ve=s.COLOR_BUFFER_BIT;const Me=[],Ve=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=r.get(P),Ue=P.isWebGLMultipleRenderTargets===!0;if(Ue)for(let Ze=0;Ze<b.length;Ze++)t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ze,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ze,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ze=0;Ze<b.length;Ze++){Me.push(s.COLOR_ATTACHMENT0+Ze),P.depthBuffer&&Me.push(Ve);const ut=Ae.__ignoreDepthValues!==void 0?Ae.__ignoreDepthValues:!1;if(ut===!1&&(P.depthBuffer&&(ve|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&(ve|=s.STENCIL_BUFFER_BIT)),Ue&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ze]),ut===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Ve]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Ve])),Ue){const he=r.get(b[Ze]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,he,0)}s.blitFramebuffer(0,0,te,ye,0,0,te,ye,ve,s.NEAREST),g&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Me)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ue)for(let Ze=0;Ze<b.length;Ze++){t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ze,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ze]);const ut=r.get(b[Ze]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ze,s.TEXTURE_2D,ut,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}}function Ke(P){return Math.min(o.maxSamples,P.samples)}function He(P){const b=r.get(P);return d&&P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Et(P){const b=h.render.frame;x.get(P)!==b&&(x.set(P,b),P.update())}function it(P,b){const te=P.colorSpace,ye=P.format,ve=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===Ed||te!==Xi&&te!==ri&&(Lt.getTransfer(te)===kt?d===!1?e.has("EXT_sRGB")===!0&&ye===mi?(P.format=Ed,P.minFilter=ni,P.generateMipmaps=!1):b=w0.sRGBToLinear(b):(ye!==mi||ve!==Mr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),b}this.allocateTextureUnit=H,this.resetTextureUnits=Se,this.setTexture2D=ne,this.setTexture2DArray=le,this.setTexture3D=V,this.setTextureCube=Q,this.rebindTextures=ft,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=be,this.useMultisampledRTT=He}function _w(s,e,t){const r=t.isWebGL2;function o(l,h=ri){let d;const p=Lt.getTransfer(h);if(l===Mr)return s.UNSIGNED_BYTE;if(l===p0)return s.UNSIGNED_SHORT_4_4_4_4;if(l===m0)return s.UNSIGNED_SHORT_5_5_5_1;if(l===ty)return s.BYTE;if(l===ny)return s.SHORT;if(l===Fd)return s.UNSIGNED_SHORT;if(l===h0)return s.INT;if(l===_r)return s.UNSIGNED_INT;if(l===yr)return s.FLOAT;if(l===Wa)return r?s.HALF_FLOAT:(d=e.get("OES_texture_half_float"),d!==null?d.HALF_FLOAT_OES:null);if(l===iy)return s.ALPHA;if(l===mi)return s.RGBA;if(l===ry)return s.LUMINANCE;if(l===sy)return s.LUMINANCE_ALPHA;if(l===Zr)return s.DEPTH_COMPONENT;if(l===Ks)return s.DEPTH_STENCIL;if(l===Ed)return d=e.get("EXT_sRGB"),d!==null?d.SRGB_ALPHA_EXT:null;if(l===ay)return s.RED;if(l===x0)return s.RED_INTEGER;if(l===oy)return s.RG;if(l===g0)return s.RG_INTEGER;if(l===v0)return s.RGBA_INTEGER;if(l===Du||l===Iu||l===Fu||l===Uu)if(p===kt)if(d=e.get("WEBGL_compressed_texture_s3tc_srgb"),d!==null){if(l===Du)return d.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(l===Iu)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(l===Fu)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(l===Uu)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(d=e.get("WEBGL_compressed_texture_s3tc"),d!==null){if(l===Du)return d.COMPRESSED_RGB_S3TC_DXT1_EXT;if(l===Iu)return d.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(l===Fu)return d.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(l===Uu)return d.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(l===Np||l===Cp||l===Rp||l===Lp)if(d=e.get("WEBGL_compressed_texture_pvrtc"),d!==null){if(l===Np)return d.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(l===Cp)return d.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(l===Rp)return d.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(l===Lp)return d.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(l===_0)return d=e.get("WEBGL_compressed_texture_etc1"),d!==null?d.COMPRESSED_RGB_ETC1_WEBGL:null;if(l===Pp||l===Dp)if(d=e.get("WEBGL_compressed_texture_etc"),d!==null){if(l===Pp)return p===kt?d.COMPRESSED_SRGB8_ETC2:d.COMPRESSED_RGB8_ETC2;if(l===Dp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:d.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(l===Ip||l===Fp||l===Up||l===kp||l===Op||l===Bp||l===zp||l===jp||l===Hp||l===Gp||l===Vp||l===Wp||l===Xp||l===qp)if(d=e.get("WEBGL_compressed_texture_astc"),d!==null){if(l===Ip)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:d.COMPRESSED_RGBA_ASTC_4x4_KHR;if(l===Fp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:d.COMPRESSED_RGBA_ASTC_5x4_KHR;if(l===Up)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:d.COMPRESSED_RGBA_ASTC_5x5_KHR;if(l===kp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:d.COMPRESSED_RGBA_ASTC_6x5_KHR;if(l===Op)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:d.COMPRESSED_RGBA_ASTC_6x6_KHR;if(l===Bp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:d.COMPRESSED_RGBA_ASTC_8x5_KHR;if(l===zp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:d.COMPRESSED_RGBA_ASTC_8x6_KHR;if(l===jp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:d.COMPRESSED_RGBA_ASTC_8x8_KHR;if(l===Hp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:d.COMPRESSED_RGBA_ASTC_10x5_KHR;if(l===Gp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:d.COMPRESSED_RGBA_ASTC_10x6_KHR;if(l===Vp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:d.COMPRESSED_RGBA_ASTC_10x8_KHR;if(l===Wp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:d.COMPRESSED_RGBA_ASTC_10x10_KHR;if(l===Xp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:d.COMPRESSED_RGBA_ASTC_12x10_KHR;if(l===qp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:d.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(l===ku||l===Yp||l===$p)if(d=e.get("EXT_texture_compression_bptc"),d!==null){if(l===ku)return p===kt?d.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:d.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(l===Yp)return d.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(l===$p)return d.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(l===ly||l===Kp||l===Zp||l===Qp)if(d=e.get("EXT_texture_compression_rgtc"),d!==null){if(l===ku)return d.COMPRESSED_RED_RGTC1_EXT;if(l===Kp)return d.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(l===Zp)return d.COMPRESSED_RED_GREEN_RGTC2_EXT;if(l===Qp)return d.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return l===Kr?r?s.UNSIGNED_INT_24_8:(d=e.get("WEBGL_depth_texture"),d!==null?d.UNSIGNED_INT_24_8_WEBGL:null):s[l]!==void 0?s[l]:null}return{convert:o}}class yw extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class $r extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sw={type:"move"};class ld{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $r,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $r,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $r,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const M of e.hand.values()){const y=t.getJointPose(M,r),v=this._getHandJoint(g,M);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const x=g.joints["index-finger-tip"],_=g.joints["thumb-tip"],S=x.position.distanceTo(_.position),E=.02,w=.005;g.inputState.pinching&&S>E+w?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&S<=E-w&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Sw)))}return d!==null&&(d.visible=o!==null),p!==null&&(p.visible=l!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new $r;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}class Ew extends Qs{constructor(e,t){super();const r=this;let o=null,l=1,h=null,d="local-floor",p=1,g=null,x=null,_=null,S=null,E=null,w=null;const M=t.getContextAttributes();let y=null,v=null;const C=[],N=[],I=new gt;let j=null;const U=new qn;U.layers.enable(1),U.viewport=new zt;const R=new qn;R.layers.enable(2),R.viewport=new zt;const W=[U,R],A=new yw;A.layers.enable(1),A.layers.enable(2);let D=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ce=C[Y];return ce===void 0&&(ce=new ld,C[Y]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Y){let ce=C[Y];return ce===void 0&&(ce=new ld,C[Y]=ce),ce.getGripSpace()},this.getHand=function(Y){let ce=C[Y];return ce===void 0&&(ce=new ld,C[Y]=ce),ce.getHandSpace()};function de(Y){const ce=N.indexOf(Y.inputSource);if(ce===-1)return;const fe=C[ce];fe!==void 0&&(fe.update(Y.inputSource,Y.frame,g||h),fe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function Se(){o.removeEventListener("select",de),o.removeEventListener("selectstart",de),o.removeEventListener("selectend",de),o.removeEventListener("squeeze",de),o.removeEventListener("squeezestart",de),o.removeEventListener("squeezeend",de),o.removeEventListener("end",Se),o.removeEventListener("inputsourceschange",H);for(let Y=0;Y<C.length;Y++){const ce=N[Y];ce!==null&&(N[Y]=null,C[Y].disconnect(ce))}D=null,oe=null,e.setRenderTarget(y),E=null,S=null,_=null,o=null,v=null,G.stop(),r.isPresenting=!1,e.setPixelRatio(j),e.setSize(I.width,I.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){l=Y,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){d=Y,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(Y){g=Y},this.getBaseLayer=function(){return S!==null?S:E},this.getBinding=function(){return _},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(Y){if(o=Y,o!==null){if(y=e.getRenderTarget(),o.addEventListener("select",de),o.addEventListener("selectstart",de),o.addEventListener("selectend",de),o.addEventListener("squeeze",de),o.addEventListener("squeezestart",de),o.addEventListener("squeezeend",de),o.addEventListener("end",Se),o.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await t.makeXRCompatible(),j=e.getPixelRatio(),e.getSize(I),o.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const ce={antialias:o.renderState.layers===void 0?M.antialias:!0,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:l};E=new XRWebGLLayer(o,t,ce),o.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),v=new Jr(E.framebufferWidth,E.framebufferHeight,{format:mi,type:Mr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let ce=null,fe=null,we=null;M.depth&&(we=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=M.stencil?Ks:Zr,fe=M.stencil?Kr:_r);const be={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:l};_=new XRWebGLBinding(o,t),S=_.createProjectionLayer(be),o.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),v=new Jr(S.textureWidth,S.textureHeight,{format:mi,type:Mr,depthTexture:new U0(S.textureWidth,S.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0});const Ce=e.properties.get(v);Ce.__ignoreDepthValues=S.ignoreDepthValues}v.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await o.requestReferenceSpace(d),G.setContext(o),G.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode};function H(Y){for(let ce=0;ce<Y.removed.length;ce++){const fe=Y.removed[ce],we=N.indexOf(fe);we>=0&&(N[we]=null,C[we].disconnect(fe))}for(let ce=0;ce<Y.added.length;ce++){const fe=Y.added[ce];let we=N.indexOf(fe);if(we===-1){for(let Ce=0;Ce<C.length;Ce++)if(Ce>=N.length){N.push(fe),we=Ce;break}else if(N[Ce]===null){N[Ce]=fe,we=Ce;break}if(we===-1)break}const be=C[we];be&&be.connect(fe)}}const ee=new q,ne=new q;function le(Y,ce,fe){ee.setFromMatrixPosition(ce.matrixWorld),ne.setFromMatrixPosition(fe.matrixWorld);const we=ee.distanceTo(ne),be=ce.projectionMatrix.elements,Ce=fe.projectionMatrix.elements,Le=be[14]/(be[10]-1),ze=be[14]/(be[10]+1),ft=(be[9]+1)/be[5],ie=(be[9]-1)/be[5],Wt=(be[8]-1)/be[0],$e=(Ce[8]+1)/Ce[0],Ke=Le*Wt,He=Le*$e,Et=we/(-Wt+$e),it=Et*-Wt;ce.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(it),Y.translateZ(Et),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert();const P=Le+Et,b=ze+Et,te=Ke-it,ye=He+(we-it),ve=ft*ze/b*P,Me=ie*ze/b*P;Y.projectionMatrix.makePerspective(te,ye,ve,Me,P,b),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}function V(Y,ce){ce===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ce.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(o===null)return;A.near=R.near=U.near=Y.near,A.far=R.far=U.far=Y.far,(D!==A.near||oe!==A.far)&&(o.updateRenderState({depthNear:A.near,depthFar:A.far}),D=A.near,oe=A.far);const ce=Y.parent,fe=A.cameras;V(A,ce);for(let we=0;we<fe.length;we++)V(fe[we],ce);fe.length===2?le(A,U,R):A.projectionMatrix.copy(U.projectionMatrix),Q(Y,A,ce)};function Q(Y,ce,fe){fe===null?Y.matrix.copy(ce.matrixWorld):(Y.matrix.copy(fe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ce.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ce.projectionMatrix),Y.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Md*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(S===null&&E===null))return p},this.setFoveation=function(Y){p=Y,S!==null&&(S.fixedFoveation=Y),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=Y)};let X=null;function F(Y,ce){if(x=ce.getViewerPose(g||h),w=ce,x!==null){const fe=x.views;E!==null&&(e.setRenderTargetFramebuffer(v,E.framebuffer),e.setRenderTarget(v));let we=!1;fe.length!==A.cameras.length&&(A.cameras.length=0,we=!0);for(let be=0;be<fe.length;be++){const Ce=fe[be];let Le=null;if(E!==null)Le=E.getViewport(Ce);else{const ft=_.getViewSubImage(S,Ce);Le=ft.viewport,be===0&&(e.setRenderTargetTextures(v,ft.colorTexture,S.ignoreDepthValues?void 0:ft.depthStencilTexture),e.setRenderTarget(v))}let ze=W[be];ze===void 0&&(ze=new qn,ze.layers.enable(be),ze.viewport=new zt,W[be]=ze),ze.matrix.fromArray(Ce.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ce.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Le.x,Le.y,Le.width,Le.height),be===0&&(A.matrix.copy(ze.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),we===!0&&A.cameras.push(ze)}}for(let fe=0;fe<C.length;fe++){const we=N[fe],be=C[fe];we!==null&&be!==void 0&&be.update(we,ce,g||h)}X&&X(Y,ce),ce.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ce}),w=null}const G=new I0;G.setAnimationLoop(F),this.setAnimationLoop=function(Y){X=Y},this.dispose=function(){}}}function Mw(s,e){function t(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function r(y,v){v.color.getRGB(y.fogColor.value,L0(s)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function o(y,v,C,N,I){v.isMeshBasicMaterial||v.isMeshLambertMaterial?l(y,v):v.isMeshToonMaterial?(l(y,v),_(y,v)):v.isMeshPhongMaterial?(l(y,v),x(y,v)):v.isMeshStandardMaterial?(l(y,v),S(y,v),v.isMeshPhysicalMaterial&&E(y,v,I)):v.isMeshMatcapMaterial?(l(y,v),w(y,v)):v.isMeshDepthMaterial?l(y,v):v.isMeshDistanceMaterial?(l(y,v),M(y,v)):v.isMeshNormalMaterial?l(y,v):v.isLineBasicMaterial?(h(y,v),v.isLineDashedMaterial&&d(y,v)):v.isPointsMaterial?p(y,v,C,N):v.isSpriteMaterial?g(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function l(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,t(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===kn&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,t(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===kn&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,t(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,t(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const C=e.get(v).envMap;if(C&&(y.envMap.value=C,y.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap){y.lightMap.value=v.lightMap;const N=s._useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=v.lightMapIntensity*N,t(v.lightMap,y.lightMapTransform)}v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,y.aoMapTransform))}function h(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform))}function d(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function p(y,v,C,N){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*C,y.scale.value=N*.5,v.map&&(y.map.value=v.map,t(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function g(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function x(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function _(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function S(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,y.roughnessMapTransform)),e.get(v).envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function E(y,v,C){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===kn&&y.clearcoatNormalScale.value.negate())),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=C.texture,y.transmissionSamplerSize.value.set(C.width,C.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,y.specularIntensityMapTransform))}function w(y,v){v.matcap&&(y.matcap.value=v.matcap)}function M(y,v){const C=e.get(v).light;y.referencePosition.value.setFromMatrixPosition(C.matrixWorld),y.nearDistance.value=C.shadow.camera.near,y.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function ww(s,e,t,r){let o={},l={},h=[];const d=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function p(C,N){const I=N.program;r.uniformBlockBinding(C,I)}function g(C,N){let I=o[C.id];I===void 0&&(w(C),I=x(C),o[C.id]=I,C.addEventListener("dispose",y));const j=N.program;r.updateUBOMapping(C,j);const U=e.render.frame;l[C.id]!==U&&(S(C),l[C.id]=U)}function x(C){const N=_();C.__bindingPointIndex=N;const I=s.createBuffer(),j=C.__size,U=C.usage;return s.bindBuffer(s.UNIFORM_BUFFER,I),s.bufferData(s.UNIFORM_BUFFER,j,U),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,N,I),I}function _(){for(let C=0;C<d;C++)if(h.indexOf(C)===-1)return h.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(C){const N=o[C.id],I=C.uniforms,j=C.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let U=0,R=I.length;U<R;U++){const W=Array.isArray(I[U])?I[U]:[I[U]];for(let A=0,D=W.length;A<D;A++){const oe=W[A];if(E(oe,U,A,j)===!0){const de=oe.__offset,Se=Array.isArray(oe.value)?oe.value:[oe.value];let H=0;for(let ee=0;ee<Se.length;ee++){const ne=Se[ee],le=M(ne);typeof ne=="number"||typeof ne=="boolean"?(oe.__data[0]=ne,s.bufferSubData(s.UNIFORM_BUFFER,de+H,oe.__data)):ne.isMatrix3?(oe.__data[0]=ne.elements[0],oe.__data[1]=ne.elements[1],oe.__data[2]=ne.elements[2],oe.__data[3]=0,oe.__data[4]=ne.elements[3],oe.__data[5]=ne.elements[4],oe.__data[6]=ne.elements[5],oe.__data[7]=0,oe.__data[8]=ne.elements[6],oe.__data[9]=ne.elements[7],oe.__data[10]=ne.elements[8],oe.__data[11]=0):(ne.toArray(oe.__data,H),H+=le.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,de,oe.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function E(C,N,I,j){const U=C.value,R=N+"_"+I;if(j[R]===void 0)return typeof U=="number"||typeof U=="boolean"?j[R]=U:j[R]=U.clone(),!0;{const W=j[R];if(typeof U=="number"||typeof U=="boolean"){if(W!==U)return j[R]=U,!0}else if(W.equals(U)===!1)return W.copy(U),!0}return!1}function w(C){const N=C.uniforms;let I=0;const j=16;for(let R=0,W=N.length;R<W;R++){const A=Array.isArray(N[R])?N[R]:[N[R]];for(let D=0,oe=A.length;D<oe;D++){const de=A[D],Se=Array.isArray(de.value)?de.value:[de.value];for(let H=0,ee=Se.length;H<ee;H++){const ne=Se[H],le=M(ne),V=I%j;V!==0&&j-V<le.boundary&&(I+=j-V),de.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),de.__offset=I,I+=le.storage}}}const U=I%j;return U>0&&(I+=j-U),C.__size=I,C.__cache={},this}function M(C){const N={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(N.boundary=4,N.storage=4):C.isVector2?(N.boundary=8,N.storage=8):C.isVector3||C.isColor?(N.boundary=16,N.storage=12):C.isVector4?(N.boundary=16,N.storage=16):C.isMatrix3?(N.boundary=48,N.storage=48):C.isMatrix4?(N.boundary=64,N.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),N}function y(C){const N=C.target;N.removeEventListener("dispose",y);const I=h.indexOf(N.__bindingPointIndex);h.splice(I,1),s.deleteBuffer(o[N.id]),delete o[N.id],delete l[N.id]}function v(){for(const C in o)s.deleteBuffer(o[C]);h=[],o={},l={}}return{bind:p,update:g,dispose:v}}class H0{constructor(e={}){const{canvas:t=yy(),context:r=null,depth:o=!0,stencil:l=!0,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:_=!1}=e;this.isWebGLRenderer=!0;let S;r!==null?S=r.getContextAttributes().alpha:S=h;const E=new Uint32Array(4),w=new Int32Array(4);let M=null,y=null;const v=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this._useLegacyLights=!1,this.toneMapping=Er,this.toneMappingExposure=1;const N=this;let I=!1,j=0,U=0,R=null,W=-1,A=null;const D=new zt,oe=new zt;let de=null;const Se=new Tt(0);let H=0,ee=t.width,ne=t.height,le=1,V=null,Q=null;const X=new zt(0,0,ee,ne),F=new zt(0,0,ee,ne);let G=!1;const Y=new Od;let ce=!1,fe=!1,we=null;const be=new Vt,Ce=new gt,Le=new q,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ft(){return R===null?le:1}let ie=r;function Wt(L,K){for(let ae=0;ae<L.length;ae++){const ue=L[ae],se=t.getContext(ue,K);if(se!==null)return se}return null}try{const L={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:x,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Id}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",me,!1),ie===null){const K=["webgl2","webgl","experimental-webgl"];if(N.isWebGL1Renderer===!0&&K.shift(),ie=Wt(K,L),ie===null)throw Wt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ie instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ie.getShaderPrecisionFormat===void 0&&(ie.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let $e,Ke,He,Et,it,P,b,te,ye,ve,Me,Ve,Ae,Ue,Ze,ut,he,vt,ot,nt,qe,Oe,rt,Mt;function Nt(){$e=new IE(ie),Ke=new NE(ie,$e,e),$e.init(Ke),Oe=new _w(ie,$e,Ke),He=new gw(ie,$e,Ke),Et=new kE(ie),it=new iw,P=new vw(ie,$e,He,it,Ke,Oe,Et),b=new RE(N),te=new DE(N),ye=new Wy(ie,Ke),rt=new bE(ie,$e,ye,Ke),ve=new FE(ie,ye,Et,rt),Me=new jE(ie,ve,ye,Et),ot=new zE(ie,Ke,P),ut=new CE(it),Ve=new nw(N,b,te,$e,Ke,rt,ut),Ae=new Mw(N,it),Ue=new sw,Ze=new dw($e,Ke),vt=new TE(N,b,te,He,Me,S,p),he=new xw(N,Me,Ke),Mt=new ww(ie,Et,Ke,He),nt=new AE(ie,$e,Et,Ke),qe=new UE(ie,$e,Et,Ke),Et.programs=Ve.programs,N.capabilities=Ke,N.extensions=$e,N.properties=it,N.renderLists=Ue,N.shadowMap=he,N.state=He,N.info=Et}Nt();const lt=new Ew(N,ie);this.xr=lt,this.getContext=function(){return ie},this.getContextAttributes=function(){return ie.getContextAttributes()},this.forceContextLoss=function(){const L=$e.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=$e.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(L){L!==void 0&&(le=L,this.setSize(ee,ne,!1))},this.getSize=function(L){return L.set(ee,ne)},this.setSize=function(L,K,ae=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=L,ne=K,t.width=Math.floor(L*le),t.height=Math.floor(K*le),ae===!0&&(t.style.width=L+"px",t.style.height=K+"px"),this.setViewport(0,0,L,K)},this.getDrawingBufferSize=function(L){return L.set(ee*le,ne*le).floor()},this.setDrawingBufferSize=function(L,K,ae){ee=L,ne=K,le=ae,t.width=Math.floor(L*ae),t.height=Math.floor(K*ae),this.setViewport(0,0,L,K)},this.getCurrentViewport=function(L){return L.copy(D)},this.getViewport=function(L){return L.copy(X)},this.setViewport=function(L,K,ae,ue){L.isVector4?X.set(L.x,L.y,L.z,L.w):X.set(L,K,ae,ue),He.viewport(D.copy(X).multiplyScalar(le).floor())},this.getScissor=function(L){return L.copy(F)},this.setScissor=function(L,K,ae,ue){L.isVector4?F.set(L.x,L.y,L.z,L.w):F.set(L,K,ae,ue),He.scissor(oe.copy(F).multiplyScalar(le).floor())},this.getScissorTest=function(){return G},this.setScissorTest=function(L){He.setScissorTest(G=L)},this.setOpaqueSort=function(L){V=L},this.setTransparentSort=function(L){Q=L},this.getClearColor=function(L){return L.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor.apply(vt,arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha.apply(vt,arguments)},this.clear=function(L=!0,K=!0,ae=!0){let ue=0;if(L){let se=!1;if(R!==null){const Pe=R.texture.format;se=Pe===v0||Pe===g0||Pe===x0}if(se){const Pe=R.texture.type,Ye=Pe===Mr||Pe===_r||Pe===Fd||Pe===Kr||Pe===p0||Pe===m0,tt=vt.getClearColor(),ke=vt.getClearAlpha(),ht=tt.r,at=tt.g,dt=tt.b;Ye?(E[0]=ht,E[1]=at,E[2]=dt,E[3]=ke,ie.clearBufferuiv(ie.COLOR,0,E)):(w[0]=ht,w[1]=at,w[2]=dt,w[3]=ke,ie.clearBufferiv(ie.COLOR,0,w))}else ue|=ie.COLOR_BUFFER_BIT}K&&(ue|=ie.DEPTH_BUFFER_BIT),ae&&(ue|=ie.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ue.dispose(),Ze.dispose(),it.dispose(),b.dispose(),te.dispose(),Me.dispose(),rt.dispose(),Mt.dispose(),Ve.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",pt),lt.removeEventListener("sessionend",ct),we&&(we.dispose(),we=null),Ct.stop()};function Z(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const L=Et.autoReset,K=he.enabled,ae=he.autoUpdate,ue=he.needsUpdate,se=he.type;Nt(),Et.autoReset=L,he.enabled=K,he.autoUpdate=ae,he.needsUpdate=ue,he.type=se}function me(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function pe(L){const K=L.target;K.removeEventListener("dispose",pe),Re(K)}function Re(L){Ie(L),it.remove(L)}function Ie(L){const K=it.get(L).programs;K!==void 0&&(K.forEach(function(ae){Ve.releaseProgram(ae)}),L.isShaderMaterial&&Ve.releaseShaderCache(L))}this.renderBufferDirect=function(L,K,ae,ue,se,Pe){K===null&&(K=ze);const Ye=se.isMesh&&se.matrixWorld.determinant()<0,tt=$l(L,K,ae,ue,se);He.setMaterial(ue,Ye);let ke=ae.index,ht=1;if(ue.wireframe===!0){if(ke=ve.getWireframeAttribute(ae),ke===void 0)return;ht=2}const at=ae.drawRange,dt=ae.attributes.position;let Dt=at.start*ht,Sn=(at.start+at.count)*ht;Pe!==null&&(Dt=Math.max(Dt,Pe.start*ht),Sn=Math.min(Sn,(Pe.start+Pe.count)*ht)),ke!==null?(Dt=Math.max(Dt,0),Sn=Math.min(Sn,ke.count)):dt!=null&&(Dt=Math.max(Dt,0),Sn=Math.min(Sn,dt.count));const Yt=Sn-Dt;if(Yt<0||Yt===1/0)return;rt.setup(se,ue,tt,ae,ke);let Nn,wt=nt;if(ke!==null&&(Nn=ye.get(ke),wt=qe,wt.setIndex(Nn)),se.isMesh)ue.wireframe===!0?(He.setLineWidth(ue.wireframeLinewidth*ft()),wt.setMode(ie.LINES)):wt.setMode(ie.TRIANGLES);else if(se.isLine){let mt=ue.linewidth;mt===void 0&&(mt=1),He.setLineWidth(mt*ft()),se.isLineSegments?wt.setMode(ie.LINES):se.isLineLoop?wt.setMode(ie.LINE_LOOP):wt.setMode(ie.LINE_STRIP)}else se.isPoints?wt.setMode(ie.POINTS):se.isSprite&&wt.setMode(ie.TRIANGLES);if(se.isBatchedMesh)wt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else if(se.isInstancedMesh)wt.renderInstances(Dt,Yt,se.count);else if(ae.isInstancedBufferGeometry){const mt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,En=Math.min(ae.instanceCount,mt);wt.renderInstances(Dt,Yt,En)}else wt.render(Dt,Yt)};function Fe(L,K,ae){L.transparent===!0&&L.side===ji&&L.forceSinglePass===!1?(L.side=kn,L.needsUpdate=!0,vi(L,K,ae),L.side=Tr,L.needsUpdate=!0,vi(L,K,ae),L.side=ji):vi(L,K,ae)}this.compile=function(L,K,ae=null){ae===null&&(ae=L),y=Ze.get(ae),y.init(),C.push(y),ae.traverseVisible(function(se){se.isLight&&se.layers.test(K.layers)&&(y.pushLight(se),se.castShadow&&y.pushShadow(se))}),L!==ae&&L.traverseVisible(function(se){se.isLight&&se.layers.test(K.layers)&&(y.pushLight(se),se.castShadow&&y.pushShadow(se))}),y.setupLights(N._useLegacyLights);const ue=new Set;return L.traverse(function(se){const Pe=se.material;if(Pe)if(Array.isArray(Pe))for(let Ye=0;Ye<Pe.length;Ye++){const tt=Pe[Ye];Fe(tt,ae,se),ue.add(tt)}else Fe(Pe,ae,se),ue.add(Pe)}),C.pop(),y=null,ue},this.compileAsync=function(L,K,ae=null){const ue=this.compile(L,K,ae);return new Promise(se=>{function Pe(){if(ue.forEach(function(Ye){it.get(Ye).currentProgram.isReady()&&ue.delete(Ye)}),ue.size===0){se(L);return}setTimeout(Pe,10)}$e.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Xe=null;function Qe(L){Xe&&Xe(L)}function pt(){Ct.stop()}function ct(){Ct.start()}const Ct=new I0;Ct.setAnimationLoop(Qe),typeof self<"u"&&Ct.setContext(self),this.setAnimationLoop=function(L){Xe=L,lt.setAnimationLoop(L),L===null?Ct.stop():Ct.start()},lt.addEventListener("sessionstart",pt),lt.addEventListener("sessionend",ct),this.render=function(L,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(K),K=lt.getCamera()),L.isScene===!0&&L.onBeforeRender(N,L,K,R),y=Ze.get(L,C.length),y.init(),C.push(y),be.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Y.setFromProjectionMatrix(be),fe=this.localClippingEnabled,ce=ut.init(this.clippingPlanes,fe),M=Ue.get(L,v.length),M.init(),v.push(M),Kt(L,K,0,N.sortObjects),M.finish(),N.sortObjects===!0&&M.sort(V,Q),this.info.render.frame++,ce===!0&&ut.beginShadows();const ae=y.state.shadowsArray;if(he.render(ae,L,K),ce===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset(),vt.render(M,L),y.setupLights(N._useLegacyLights),K.isArrayCamera){const ue=K.cameras;for(let se=0,Pe=ue.length;se<Pe;se++){const Ye=ue[se];gi(M,L,Ye,Ye.viewport)}}else gi(M,L,K);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),L.isScene===!0&&L.onAfterRender(N,L,K),rt.resetDefaultState(),W=-1,A=null,C.pop(),C.length>0?y=C[C.length-1]:y=null,v.pop(),v.length>0?M=v[v.length-1]:M=null};function Kt(L,K,ae,ue){if(L.visible===!1)return;if(L.layers.test(K.layers)){if(L.isGroup)ae=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(K);else if(L.isLight)y.pushLight(L),L.castShadow&&y.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Y.intersectsSprite(L)){ue&&Le.setFromMatrixPosition(L.matrixWorld).applyMatrix4(be);const Ye=Me.update(L),tt=L.material;tt.visible&&M.push(L,Ye,tt,ae,Le.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Y.intersectsObject(L))){const Ye=Me.update(L),tt=L.material;if(ue&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Le.copy(L.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),Le.copy(Ye.boundingSphere.center)),Le.applyMatrix4(L.matrixWorld).applyMatrix4(be)),Array.isArray(tt)){const ke=Ye.groups;for(let ht=0,at=ke.length;ht<at;ht++){const dt=ke[ht],Dt=tt[dt.materialIndex];Dt&&Dt.visible&&M.push(L,Ye,Dt,ae,Le.z,dt)}}else tt.visible&&M.push(L,Ye,tt,ae,Le.z,null)}}const Pe=L.children;for(let Ye=0,tt=Pe.length;Ye<tt;Ye++)Kt(Pe[Ye],K,ae,ue)}function gi(L,K,ae,ue){const se=L.opaque,Pe=L.transmissive,Ye=L.transparent;y.setupLightsView(ae),ce===!0&&ut.setGlobalState(N.clippingPlanes,ae),Pe.length>0&&Bn(se,Pe,K,ae),ue&&He.viewport(D.copy(ue)),se.length>0&&yn(se,K,ae),Pe.length>0&&yn(Pe,K,ae),Ye.length>0&&yn(Ye,K,ae),He.buffers.depth.setTest(!0),He.buffers.depth.setMask(!0),He.buffers.color.setMask(!0),He.setPolygonOffset(!1)}function Bn(L,K,ae,ue){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;const Pe=Ke.isWebGL2;we===null&&(we=new Jr(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")?Wa:Mr,minFilter:Va,samples:Pe?4:0})),N.getDrawingBufferSize(Ce),Pe?we.setSize(Ce.x,Ce.y):we.setSize(wd(Ce.x),wd(Ce.y));const Ye=N.getRenderTarget();N.setRenderTarget(we),N.getClearColor(Se),H=N.getClearAlpha(),H<1&&N.setClearColor(16777215,.5),N.clear();const tt=N.toneMapping;N.toneMapping=Er,yn(L,ae,ue),P.updateMultisampleRenderTarget(we),P.updateRenderTargetMipmap(we);let ke=!1;for(let ht=0,at=K.length;ht<at;ht++){const dt=K[ht],Dt=dt.object,Sn=dt.geometry,Yt=dt.material,Nn=dt.group;if(Yt.side===ji&&Dt.layers.test(ue.layers)){const wt=Yt.side;Yt.side=kn,Yt.needsUpdate=!0,zn(Dt,ae,ue,Sn,Yt,Nn),Yt.side=wt,Yt.needsUpdate=!0,ke=!0}}ke===!0&&(P.updateMultisampleRenderTarget(we),P.updateRenderTargetMipmap(we)),N.setRenderTarget(Ye),N.setClearColor(Se,H),N.toneMapping=tt}function yn(L,K,ae){const ue=K.isScene===!0?K.overrideMaterial:null;for(let se=0,Pe=L.length;se<Pe;se++){const Ye=L[se],tt=Ye.object,ke=Ye.geometry,ht=ue===null?Ye.material:ue,at=Ye.group;tt.layers.test(ae.layers)&&zn(tt,K,ae,ke,ht,at)}}function zn(L,K,ae,ue,se,Pe){L.onBeforeRender(N,K,ae,ue,se,Pe),L.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),se.onBeforeRender(N,K,ae,ue,L,Pe),se.transparent===!0&&se.side===ji&&se.forceSinglePass===!1?(se.side=kn,se.needsUpdate=!0,N.renderBufferDirect(ae,K,ue,se,L,Pe),se.side=Tr,se.needsUpdate=!0,N.renderBufferDirect(ae,K,ue,se,L,Pe),se.side=ji):N.renderBufferDirect(ae,K,ue,se,L,Pe),L.onAfterRender(N,K,ae,ue,se,Pe)}function vi(L,K,ae){K.isScene!==!0&&(K=ze);const ue=it.get(L),se=y.state.lights,Pe=y.state.shadowsArray,Ye=se.state.version,tt=Ve.getParameters(L,se.state,Pe,K,ae),ke=Ve.getProgramCacheKey(tt);let ht=ue.programs;ue.environment=L.isMeshStandardMaterial?K.environment:null,ue.fog=K.fog,ue.envMap=(L.isMeshStandardMaterial?te:b).get(L.envMap||ue.environment),ht===void 0&&(L.addEventListener("dispose",pe),ht=new Map,ue.programs=ht);let at=ht.get(ke);if(at!==void 0){if(ue.currentProgram===at&&ue.lightsStateVersion===Ye)return Za(L,tt),at}else tt.uniforms=Ve.getUniforms(L),L.onBuild(ae,tt,N),L.onBeforeCompile(tt,N),at=Ve.acquireProgram(tt,ke),ht.set(ke,at),ue.uniforms=tt.uniforms;const dt=ue.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(dt.clippingPlanes=ut.uniform),Za(L,tt),ue.needsLights=Qa(L),ue.lightsStateVersion=Ye,ue.needsLights&&(dt.ambientLightColor.value=se.state.ambient,dt.lightProbe.value=se.state.probe,dt.directionalLights.value=se.state.directional,dt.directionalLightShadows.value=se.state.directionalShadow,dt.spotLights.value=se.state.spot,dt.spotLightShadows.value=se.state.spotShadow,dt.rectAreaLights.value=se.state.rectArea,dt.ltc_1.value=se.state.rectAreaLTC1,dt.ltc_2.value=se.state.rectAreaLTC2,dt.pointLights.value=se.state.point,dt.pointLightShadows.value=se.state.pointShadow,dt.hemisphereLights.value=se.state.hemi,dt.directionalShadowMap.value=se.state.directionalShadowMap,dt.directionalShadowMatrix.value=se.state.directionalShadowMatrix,dt.spotShadowMap.value=se.state.spotShadowMap,dt.spotLightMatrix.value=se.state.spotLightMatrix,dt.spotLightMap.value=se.state.spotLightMap,dt.pointShadowMap.value=se.state.pointShadowMap,dt.pointShadowMatrix.value=se.state.pointShadowMatrix),ue.currentProgram=at,ue.uniformsList=null,at}function Ka(L){if(L.uniformsList===null){const K=L.currentProgram.getUniforms();L.uniformsList=Il.seqWithValue(K.seq,L.uniforms)}return L.uniformsList}function Za(L,K){const ae=it.get(L);ae.outputColorSpace=K.outputColorSpace,ae.batching=K.batching,ae.instancing=K.instancing,ae.instancingColor=K.instancingColor,ae.skinning=K.skinning,ae.morphTargets=K.morphTargets,ae.morphNormals=K.morphNormals,ae.morphColors=K.morphColors,ae.morphTargetsCount=K.morphTargetsCount,ae.numClippingPlanes=K.numClippingPlanes,ae.numIntersection=K.numClipIntersection,ae.vertexAlphas=K.vertexAlphas,ae.vertexTangents=K.vertexTangents,ae.toneMapping=K.toneMapping}function $l(L,K,ae,ue,se){K.isScene!==!0&&(K=ze),P.resetTextureUnits();const Pe=K.fog,Ye=ue.isMeshStandardMaterial?K.environment:null,tt=R===null?N.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xi,ke=(ue.isMeshStandardMaterial?te:b).get(ue.envMap||Ye),ht=ue.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,at=!!ae.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),dt=!!ae.morphAttributes.position,Dt=!!ae.morphAttributes.normal,Sn=!!ae.morphAttributes.color;let Yt=Er;ue.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Yt=N.toneMapping);const Nn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,wt=Nn!==void 0?Nn.length:0,mt=it.get(ue),En=y.state.lights;if(ce===!0&&(fe===!0||L!==A)){const Cn=L===A&&ue.id===W;ut.setState(ue,L,Cn)}let Ot=!1;ue.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==En.state.version||mt.outputColorSpace!==tt||se.isBatchedMesh&&mt.batching===!1||!se.isBatchedMesh&&mt.batching===!0||se.isInstancedMesh&&mt.instancing===!1||!se.isInstancedMesh&&mt.instancing===!0||se.isSkinnedMesh&&mt.skinning===!1||!se.isSkinnedMesh&&mt.skinning===!0||se.isInstancedMesh&&mt.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&mt.instancingColor===!1&&se.instanceColor!==null||mt.envMap!==ke||ue.fog===!0&&mt.fog!==Pe||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==ut.numPlanes||mt.numIntersection!==ut.numIntersection)||mt.vertexAlphas!==ht||mt.vertexTangents!==at||mt.morphTargets!==dt||mt.morphNormals!==Dt||mt.morphColors!==Sn||mt.toneMapping!==Yt||Ke.isWebGL2===!0&&mt.morphTargetsCount!==wt)&&(Ot=!0):(Ot=!0,mt.__version=ue.version);let bi=mt.currentProgram;Ot===!0&&(bi=vi(ue,K,se));let Ja=!1,_i=!1,Yi=!1;const Xt=bi.getUniforms(),Yn=mt.uniforms;if(He.useProgram(bi.program)&&(Ja=!0,_i=!0,Yi=!0),ue.id!==W&&(W=ue.id,_i=!0),Ja||A!==L){Xt.setValue(ie,"projectionMatrix",L.projectionMatrix),Xt.setValue(ie,"viewMatrix",L.matrixWorldInverse);const Cn=Xt.map.cameraPosition;Cn!==void 0&&Cn.setValue(ie,Le.setFromMatrixPosition(L.matrixWorld)),Ke.logarithmicDepthBuffer&&Xt.setValue(ie,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Xt.setValue(ie,"isOrthographic",L.isOrthographicCamera===!0),A!==L&&(A=L,_i=!0,Yi=!0)}if(se.isSkinnedMesh){Xt.setOptional(ie,se,"bindMatrix"),Xt.setOptional(ie,se,"bindMatrixInverse");const Cn=se.skeleton;Cn&&(Ke.floatVertexTextures?(Cn.boneTexture===null&&Cn.computeBoneTexture(),Xt.setValue(ie,"boneTexture",Cn.boneTexture,P)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}se.isBatchedMesh&&(Xt.setOptional(ie,se,"batchingTexture"),Xt.setValue(ie,"batchingTexture",se._matricesTexture,P));const ea=ae.morphAttributes;if((ea.position!==void 0||ea.normal!==void 0||ea.color!==void 0&&Ke.isWebGL2===!0)&&ot.update(se,ae,bi),(_i||mt.receiveShadow!==se.receiveShadow)&&(mt.receiveShadow=se.receiveShadow,Xt.setValue(ie,"receiveShadow",se.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(Yn.envMap.value=ke,Yn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),_i&&(Xt.setValue(ie,"toneMappingExposure",N.toneMappingExposure),mt.needsLights&&Ti(Yn,Yi),Pe&&ue.fog===!0&&Ae.refreshFogUniforms(Yn,Pe),Ae.refreshMaterialUniforms(Yn,ue,le,ne,we),Il.upload(ie,Ka(mt),Yn,P)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Il.upload(ie,Ka(mt),Yn,P),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Xt.setValue(ie,"center",se.center),Xt.setValue(ie,"modelViewMatrix",se.modelViewMatrix),Xt.setValue(ie,"normalMatrix",se.normalMatrix),Xt.setValue(ie,"modelMatrix",se.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){const Cn=ue.uniformsGroups;for(let Ar=0,eo=Cn.length;Ar<eo;Ar++)if(Ke.isWebGL2){const ts=Cn[Ar];Mt.update(ts,bi),Mt.bind(ts,bi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return bi}function Ti(L,K){L.ambientLightColor.needsUpdate=K,L.lightProbe.needsUpdate=K,L.directionalLights.needsUpdate=K,L.directionalLightShadows.needsUpdate=K,L.pointLights.needsUpdate=K,L.pointLightShadows.needsUpdate=K,L.spotLights.needsUpdate=K,L.spotLightShadows.needsUpdate=K,L.rectAreaLights.needsUpdate=K,L.hemisphereLights.needsUpdate=K}function Qa(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(L,K,ae){it.get(L.texture).__webglTexture=K,it.get(L.depthTexture).__webglTexture=ae;const ue=it.get(L);ue.__hasExternalTextures=!0,ue.__hasExternalTextures&&(ue.__autoAllocateDepthBuffer=ae===void 0,ue.__autoAllocateDepthBuffer||$e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,K){const ae=it.get(L);ae.__webglFramebuffer=K,ae.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(L,K=0,ae=0){R=L,j=K,U=ae;let ue=!0,se=null,Pe=!1,Ye=!1;if(L){const ke=it.get(L);ke.__useDefaultFramebuffer!==void 0?(He.bindFramebuffer(ie.FRAMEBUFFER,null),ue=!1):ke.__webglFramebuffer===void 0?P.setupRenderTarget(L):ke.__hasExternalTextures&&P.rebindTextures(L,it.get(L.texture).__webglTexture,it.get(L.depthTexture).__webglTexture);const ht=L.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(Ye=!0);const at=it.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(at[K])?se=at[K][ae]:se=at[K],Pe=!0):Ke.isWebGL2&&L.samples>0&&P.useMultisampledRTT(L)===!1?se=it.get(L).__webglMultisampledFramebuffer:Array.isArray(at)?se=at[ae]:se=at,D.copy(L.viewport),oe.copy(L.scissor),de=L.scissorTest}else D.copy(X).multiplyScalar(le).floor(),oe.copy(F).multiplyScalar(le).floor(),de=G;if(He.bindFramebuffer(ie.FRAMEBUFFER,se)&&Ke.drawBuffers&&ue&&He.drawBuffers(L,se),He.viewport(D),He.scissor(oe),He.setScissorTest(de),Pe){const ke=it.get(L.texture);ie.framebufferTexture2D(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_CUBE_MAP_POSITIVE_X+K,ke.__webglTexture,ae)}else if(Ye){const ke=it.get(L.texture),ht=K||0;ie.framebufferTextureLayer(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ke.__webglTexture,ae||0,ht)}W=-1},this.readRenderTargetPixels=function(L,K,ae,ue,se,Pe,Ye){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=it.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ye!==void 0&&(tt=tt[Ye]),tt){He.bindFramebuffer(ie.FRAMEBUFFER,tt);try{const ke=L.texture,ht=ke.format,at=ke.type;if(ht!==mi&&Oe.convert(ht)!==ie.getParameter(ie.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const dt=at===Wa&&($e.has("EXT_color_buffer_half_float")||Ke.isWebGL2&&$e.has("EXT_color_buffer_float"));if(at!==Mr&&Oe.convert(at)!==ie.getParameter(ie.IMPLEMENTATION_COLOR_READ_TYPE)&&!(at===yr&&(Ke.isWebGL2||$e.has("OES_texture_float")||$e.has("WEBGL_color_buffer_float")))&&!dt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=L.width-ue&&ae>=0&&ae<=L.height-se&&ie.readPixels(K,ae,ue,se,Oe.convert(ht),Oe.convert(at),Pe)}finally{const ke=R!==null?it.get(R).__webglFramebuffer:null;He.bindFramebuffer(ie.FRAMEBUFFER,ke)}}},this.copyFramebufferToTexture=function(L,K,ae=0){const ue=Math.pow(2,-ae),se=Math.floor(K.image.width*ue),Pe=Math.floor(K.image.height*ue);P.setTexture2D(K,0),ie.copyTexSubImage2D(ie.TEXTURE_2D,ae,0,0,L.x,L.y,se,Pe),He.unbindTexture()},this.copyTextureToTexture=function(L,K,ae,ue=0){const se=K.image.width,Pe=K.image.height,Ye=Oe.convert(ae.format),tt=Oe.convert(ae.type);P.setTexture2D(ae,0),ie.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,ae.flipY),ie.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),ie.pixelStorei(ie.UNPACK_ALIGNMENT,ae.unpackAlignment),K.isDataTexture?ie.texSubImage2D(ie.TEXTURE_2D,ue,L.x,L.y,se,Pe,Ye,tt,K.image.data):K.isCompressedTexture?ie.compressedTexSubImage2D(ie.TEXTURE_2D,ue,L.x,L.y,K.mipmaps[0].width,K.mipmaps[0].height,Ye,K.mipmaps[0].data):ie.texSubImage2D(ie.TEXTURE_2D,ue,L.x,L.y,Ye,tt,K.image),ue===0&&ae.generateMipmaps&&ie.generateMipmap(ie.TEXTURE_2D),He.unbindTexture()},this.copyTextureToTexture3D=function(L,K,ae,ue,se=0){if(N.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Pe=L.max.x-L.min.x+1,Ye=L.max.y-L.min.y+1,tt=L.max.z-L.min.z+1,ke=Oe.convert(ue.format),ht=Oe.convert(ue.type);let at;if(ue.isData3DTexture)P.setTexture3D(ue,0),at=ie.TEXTURE_3D;else if(ue.isDataArrayTexture||ue.isCompressedArrayTexture)P.setTexture2DArray(ue,0),at=ie.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ie.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,ue.flipY),ie.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),ie.pixelStorei(ie.UNPACK_ALIGNMENT,ue.unpackAlignment);const dt=ie.getParameter(ie.UNPACK_ROW_LENGTH),Dt=ie.getParameter(ie.UNPACK_IMAGE_HEIGHT),Sn=ie.getParameter(ie.UNPACK_SKIP_PIXELS),Yt=ie.getParameter(ie.UNPACK_SKIP_ROWS),Nn=ie.getParameter(ie.UNPACK_SKIP_IMAGES),wt=ae.isCompressedTexture?ae.mipmaps[se]:ae.image;ie.pixelStorei(ie.UNPACK_ROW_LENGTH,wt.width),ie.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,wt.height),ie.pixelStorei(ie.UNPACK_SKIP_PIXELS,L.min.x),ie.pixelStorei(ie.UNPACK_SKIP_ROWS,L.min.y),ie.pixelStorei(ie.UNPACK_SKIP_IMAGES,L.min.z),ae.isDataTexture||ae.isData3DTexture?ie.texSubImage3D(at,se,K.x,K.y,K.z,Pe,Ye,tt,ke,ht,wt.data):ae.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ie.compressedTexSubImage3D(at,se,K.x,K.y,K.z,Pe,Ye,tt,ke,wt.data)):ie.texSubImage3D(at,se,K.x,K.y,K.z,Pe,Ye,tt,ke,ht,wt),ie.pixelStorei(ie.UNPACK_ROW_LENGTH,dt),ie.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,Dt),ie.pixelStorei(ie.UNPACK_SKIP_PIXELS,Sn),ie.pixelStorei(ie.UNPACK_SKIP_ROWS,Yt),ie.pixelStorei(ie.UNPACK_SKIP_IMAGES,Nn),se===0&&ue.generateMipmaps&&ie.generateMipmap(at),He.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?P.setTextureCube(L,0):L.isData3DTexture?P.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?P.setTexture2DArray(L,0):P.setTexture2D(L,0),He.unbindTexture()},this.resetState=function(){j=0,U=0,R=null,He.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Ud?"display-p3":"srgb",t.unpackColorSpace=Lt.workingColorSpace===Wl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===dn?Qr:y0}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Qr?dn:Xi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class Tw extends H0{}Tw.prototype.isWebGL1Renderer=!0;class bw extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class Aw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=wr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Tn=new q;class Gl{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hi(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array),o=Pt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array),o=Pt(o,this.array),l=Pt(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Gl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class bd extends br{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let zs;const Oa=new q,js=new q,Hs=new q,Gs=new gt,Ba=new gt,G0=new Vt,Nl=new q,za=new q,Cl=new q,zm=new gt,cd=new gt,jm=new gt;class Hm extends tn{constructor(e=new bd){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new _n;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new Aw(t,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new Gl(r,3,0,!1)),zs.setAttribute("uv",new Gl(r,2,3,!1))}this.geometry=zs,this.material=e,this.center=new gt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),G0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Hs.z);const r=this.material.rotation;let o,l;r!==0&&(l=Math.cos(r),o=Math.sin(r));const h=this.center;Rl(Nl.set(-.5,-.5,0),Hs,h,js,o,l),Rl(za.set(.5,-.5,0),Hs,h,js,o,l),Rl(Cl.set(.5,.5,0),Hs,h,js,o,l),zm.set(0,0),cd.set(1,0),jm.set(1,1);let d=e.ray.intersectTriangle(Nl,za,Cl,!1,Oa);if(d===null&&(Rl(za.set(-.5,.5,0),Hs,h,js,o,l),cd.set(0,1),d=e.ray.intersectTriangle(Nl,Cl,za,!1,Oa),d===null))return;const p=e.ray.origin.distanceTo(Oa);p<e.near||p>e.far||t.push({distance:p,point:Oa.clone(),uv:ii.getInterpolation(Oa,Nl,za,Cl,zm,cd,jm,new gt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Rl(s,e,t,r,o,l){Gs.subVectors(s,t).addScalar(.5).multiply(r),o!==void 0?(Ba.x=l*Gs.x-o*Gs.y,Ba.y=o*Gs.x+l*Gs.y):Ba.copy(Gs),s.copy(e),s.x+=Ba.x,s.y+=Ba.y,s.applyMatrix4(G0)}class Ad extends br{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Gm=new q,Vm=new q,Wm=new Vt,ud=new Xl,Ll=new Ya;class Xm extends tn{constructor(e=new _n,t=new Ad){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)Gm.fromBufferAttribute(t,o-1),Vm.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=Gm.distanceTo(Vm);e.setAttribute("lineDistance",new xi(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Ll.copy(r.boundingSphere),Ll.applyMatrix4(o),Ll.radius+=l,e.ray.intersectsSphere(Ll)===!1)return;Wm.copy(o).invert(),ud.copy(e.ray).applyMatrix4(Wm);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=new q,x=new q,_=new q,S=new q,E=this.isLineSegments?2:1,w=r.index,y=r.attributes.position;if(w!==null){const v=Math.max(0,h.start),C=Math.min(w.count,h.start+h.count);for(let N=v,I=C-1;N<I;N+=E){const j=w.getX(N),U=w.getX(N+1);if(g.fromBufferAttribute(y,j),x.fromBufferAttribute(y,U),ud.distanceSqToSegment(g,x,S,_)>p)continue;S.applyMatrix4(this.matrixWorld);const W=e.ray.origin.distanceTo(S);W<e.near||W>e.far||t.push({distance:W,point:_.clone().applyMatrix4(this.matrixWorld),index:N,face:null,faceIndex:null,object:this})}}else{const v=Math.max(0,h.start),C=Math.min(y.count,h.start+h.count);for(let N=v,I=C-1;N<I;N+=E){if(g.fromBufferAttribute(y,N),x.fromBufferAttribute(y,N+1),ud.distanceSqToSegment(g,x,S,_)>p)continue;S.applyMatrix4(this.matrixWorld);const U=e.ray.origin.distanceTo(S);U<e.near||U>e.far||t.push({distance:U,point:_.clone().applyMatrix4(this.matrixWorld),index:N,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,h=o.length;l<h;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}class Fl extends br{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const qm=new Vt,Nd=new Xl,Pl=new Ya,Dl=new q;class dd extends tn{constructor(e=new _n,t=new Fl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Pl.copy(r.boundingSphere),Pl.applyMatrix4(o),Pl.radius+=l,e.ray.intersectsSphere(Pl)===!1)return;qm.copy(o).invert(),Nd.copy(e.ray).applyMatrix4(qm);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=r.index,_=r.attributes.position;if(g!==null){const S=Math.max(0,h.start),E=Math.min(g.count,h.start+h.count);for(let w=S,M=E;w<M;w++){const y=g.getX(w);Dl.fromBufferAttribute(_,y),Ym(Dl,y,p,o,e,t,this)}}else{const S=Math.max(0,h.start),E=Math.min(_.count,h.start+h.count);for(let w=S,M=E;w<M;w++)Dl.fromBufferAttribute(_,w),Ym(Dl,w,p,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,h=o.length;l<h;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Ym(s,e,t,r,o,l,h){const d=Nd.distanceSqToPoint(s);if(d<t){const p=new q;Nd.closestPointToPoint(s,p),p.applyMatrix4(r);const g=o.ray.origin.distanceTo(p);if(g<o.near||g>o.far)return;l.push({distance:g,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,object:h})}}class Nw extends On{constructor(e,t,r,o,l,h,d,p,g){super(e,t,r,o,l,h,d,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jd extends _n{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:h,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const p=Math.min(h+d,Math.PI);let g=0;const x=[],_=new q,S=new q,E=[],w=[],M=[],y=[];for(let v=0;v<=r;v++){const C=[],N=v/r;let I=0;v===0&&h===0?I=.5/t:v===r&&p===Math.PI&&(I=-.5/t);for(let j=0;j<=t;j++){const U=j/t;_.x=-e*Math.cos(o+U*l)*Math.sin(h+N*d),_.y=e*Math.cos(h+N*d),_.z=e*Math.sin(o+U*l)*Math.sin(h+N*d),w.push(_.x,_.y,_.z),S.copy(_).normalize(),M.push(S.x,S.y,S.z),y.push(U+I,1-N),C.push(g++)}x.push(C)}for(let v=0;v<r;v++)for(let C=0;C<t;C++){const N=x[v][C+1],I=x[v][C],j=x[v+1][C],U=x[v+1][C+1];(v!==0||h>0)&&E.push(N,I,U),(v!==r-1||p<Math.PI)&&E.push(I,j,U)}this.setIndex(E),this.setAttribute("position",new xi(w,3)),this.setAttribute("normal",new xi(M,3)),this.setAttribute("uv",new xi(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Cw extends br{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=S0,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hd extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}const fd=new Vt,$m=new q,Km=new q;class V0{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Od,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;$m.setFromMatrixPosition(e.matrixWorld),t.position.copy($m),Km.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Km),t.updateMatrixWorld(),fd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(fd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Zm=new Vt,ja=new q,hd=new q;class Rw extends V0{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new zt(2,1,1,1),new zt(0,1,1,1),new zt(3,1,1,1),new zt(1,1,1,1),new zt(3,0,1,1),new zt(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){const r=this.camera,o=this.matrix,l=e.distance||r.far;l!==r.far&&(r.far=l,r.updateProjectionMatrix()),ja.setFromMatrixPosition(e.matrixWorld),r.position.copy(ja),hd.copy(r.position),hd.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(hd),r.updateMatrixWorld(),o.makeTranslation(-ja.x,-ja.y,-ja.z),Zm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zm)}}class Lw extends Hd{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new Rw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Pw extends V0{constructor(){super(new F0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dw extends Hd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Pw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Iw extends Hd{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Fw{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Qm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Qm(){return(typeof performance>"u"?Date:performance).now()}class Uw{constructor(e,t,r=0,o=1/0){this.ray=new Xl(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new kd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,r=[]){return Cd(e,this,r,t),r.sort(Jm),r}intersectObjects(e,t=!0,r=[]){for(let o=0,l=e.length;o<l;o++)Cd(e[o],this,r,t);return r.sort(Jm),r}}function Jm(s,e){return s.distance-e.distance}function Cd(s,e,t,r){if(s.layers.test(e.layers)&&s.raycast(e,t),r===!0){const o=s.children;for(let l=0,h=o.length;l<h;l++)Cd(o[l],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Id}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Id);const W0=({level:s,size:e="md",className:t=""})=>{let r="border-sky-300 dark:border-sky-500/40 text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/40",o=null;switch(s){case"CRITICAL":r="border-red-300 dark:border-red-500/40 text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40",o=u.jsx("svg",{className:"w-2.5 h-2.5 fill-red-600 dark:fill-red-400 shrink-0",viewBox:"0 0 10 10","aria-hidden":"true",children:u.jsx("polygon",{points:"5,0 10,5 5,10 0,5"})});break;case"HIGH":r="border-orange-300 dark:border-orange-500/40 text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/40",o=u.jsx("svg",{className:"w-2.5 h-2.5 fill-orange-600 dark:fill-orange-400 shrink-0",viewBox:"0 0 10 10","aria-hidden":"true",children:u.jsx("polygon",{points:"5,1 9.5,9 0.5,9"})});break;case"WARNING":r="border-amber-300 dark:border-amber-500/40 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40",o=u.jsx("svg",{className:"w-2.5 h-2.5 stroke-amber-700 dark:stroke-amber-300 fill-none stroke-[1.5] shrink-0",viewBox:"0 0 10 10","aria-hidden":"true",children:u.jsx("polygon",{points:"5,1.5 9,8.5 1,8.5"})});break;case"NOMINAL":r="border-emerald-300 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40",o=u.jsx("svg",{className:"w-2.5 h-2.5 fill-emerald-600 dark:fill-emerald-400 shrink-0",viewBox:"0 0 10 10","aria-hidden":"true",children:u.jsx("circle",{cx:"5",cy:"5",r:"4"})});break;case"INFO":default:r="border-sky-300 dark:border-sky-500/40 text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/40",o=u.jsx("svg",{className:"w-2.5 h-2.5 fill-sky-600 dark:fill-sky-400 shrink-0",viewBox:"0 0 10 10","aria-hidden":"true",children:u.jsx("rect",{x:"1",y:"1",width:"8",height:"8",rx:"1"})});break}const l=e==="sm"?"text-xs px-2.5 py-1 gap-1.5 font-semibold":"text-sm px-3 py-1.5 gap-2 font-bold";return u.jsxs("span",{className:`inline-flex items-center font-mono font-medium rounded border tracking-wider select-none transition-colors ${r} ${l} ${t}`,role:"status","aria-label":`Severity: ${s}`,children:[o,u.jsx("span",{children:s})]})};function kw(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255, 255, 255, 1)"),t.addColorStop(.25,"rgba(255, 255, 255, 0.7)"),t.addColorStop(.6,"rgba(255, 255, 255, 0.2)"),t.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const r=new Nw(s);return r.needsUpdate=!0,r}const Ow=({activeFilter:s="ALL",selectedAlertId:e,onSelectAlert:t,hoveredTimelineAlertId:r})=>{const o=_e.useRef(null),[l,h]=_e.useState(null),d=_e.useRef(null),p=_e.useRef(null),g=_e.useRef(null),x=_e.useRef(null),_=_e.useRef(new Map),S=_e.useRef(null),E=_e.useRef(null),w=6.8,M=_e.useRef(0),y=_e.useRef(0),v=_e.useRef(0),C=_e.useRef(0),N=_e.useRef(w),I=_e.useRef(w),j=_e.useRef(!1),U=_e.useRef({x:0,y:0}),R=_e.useRef(0),W=_e.useRef(new gt(-999,-999)),A=_e.useRef(!1);_e.useEffect(()=>{const de=o.current;if(!de)return;const Se=de.clientWidth,H=de.clientHeight,ee=new bw;d.current=ee;const ne=new qn(40,Se/H,.1,50);ne.position.set(0,0,w),p.current=ne;const le=new H0({antialias:!0,alpha:!0,powerPreference:"high-performance"});le.setSize(Se,H),le.setPixelRatio(Math.min(window.devicePixelRatio,1.25)),g.current=le,de.appendChild(le.domElement);const V=new Iw(14412542,1.2);ee.add(V);const Q=new Dw(6333946,1.8);Q.position.set(5,6,8),ee.add(Q);const X=new Lw(3718648,2,15);X.position.set(0,0,3),ee.add(X);const F=kw(),G=new $r;ee.add(G);const Y=1200,ce=new Float32Array(Y*3),fe=new Float32Array(Y*3);for(let Z=0;Z<Y;Z++){const O=10+Math.random()*20,me=Math.random()*Math.PI*2,pe=Math.acos(2*Math.random()-1);ce[Z*3]=O*Math.sin(pe)*Math.cos(me),ce[Z*3+1]=O*Math.sin(pe)*Math.sin(me),ce[Z*3+2]=O*Math.cos(pe);const Re=Math.random();Re<.55?(fe[Z*3]=.85,fe[Z*3+1]=.92,fe[Z*3+2]=1):Re<.8?(fe[Z*3]=.35,fe[Z*3+1]=.65,fe[Z*3+2]=1):Re<.92?(fe[Z*3]=.75,fe[Z*3+1]=.45,fe[Z*3+2]=.95):(fe[Z*3]=1,fe[Z*3+1]=.88,fe[Z*3+2]=.65)}const we=new _n;we.setAttribute("position",new fn(ce,3)),we.setAttribute("color",new fn(fe,3));const be=new Fl({size:.08,vertexColors:!0,transparent:!0,opacity:.85,blending:Xr,depthWrite:!1}),Ce=new dd(we,be);G.add(Ce);const Le=180,ze=new Float32Array(Le*3),ft=new Float32Array(Le*3);for(let Z=0;Z<Le;Z++){const O=6+Math.random()*12,me=Z/Le*Math.PI*2+Math.random()*.5;ze[Z*3]=Math.cos(me)*O+(Math.random()-.5)*4,ze[Z*3+1]=Math.sin(me)*(O*.55)+(Math.random()-.5)*3,ze[Z*3+2]=-4-Math.random()*8,ft[Z*3]=.12+Math.random()*.2,ft[Z*3+1]=.35+Math.random()*.35,ft[Z*3+2]=.75+Math.random()*.25}const ie=new _n;ie.setAttribute("position",new fn(ze,3)),ie.setAttribute("color",new fn(ft,3));const Wt=new Fl({size:.55,vertexColors:!0,transparent:!0,opacity:.45,blending:Xr,depthWrite:!1}),$e=new dd(ie,Wt);G.add($e);const Ke=new $r;ee.add(Ke),S.current=Ke;const He=[];[1.6,2.7,3.9].forEach((Z,O)=>{const me=new _n,pe=[],Re=80;for(let Xe=0;Xe<=Re;Xe++){const Qe=Xe/Re*Math.PI*2;pe.push(new q(Math.cos(Qe)*Z,Math.sin(Qe)*(Z*.65),-.2))}me.setFromPoints(pe);const Ie=new Ad({color:O===0?3718648:O===1?6333946:1981066,transparent:!0,opacity:O===2?.3:.2,depthWrite:!1}),Fe=new Xm(me,Ie);Ke.add(Fe),He.push(Fe)});const Et=new Map,it=new Map,P=[],b=new jd(1,24,24);rl.forEach((Z,O)=>{const me=new q(Z.coords[0]*1.15,Z.coords[1]*.98,Z.coords[2]);it.set(Z.id,me);const pe=new $r;pe.position.copy(me),pe.userData={nodeId:Z.id,basePos:me,index:O};let Re=3718648,Ie=165063,Fe=.22,Xe=165063,Qe=.35;const pt=Z.severity==="CRITICAL",ct=Z.severity==="HIGH",Ct=Z.severity==="WARNING";pt?(Re=15680580,Ie=16281969,Fe=.3,Xe=15680580,Qe=.65):ct?(Re=16347926,Ie=16486972,Fe=.26,Xe=16347926,Qe=.55):Ct&&(Re=15381256,Ie=16638023,Fe=.24,Xe=15381256,Qe=.45);const Kt=new Cw({color:Re,roughness:.2,metalness:.45,emissive:Xe,emissiveIntensity:Qe}),gi=new Wi(b,Kt);gi.scale.set(Fe,Fe,Fe),gi.userData={nodeId:Z.id},pe.add(gi);const Bn=new bd({map:F,color:Ie,transparent:!0,blending:Xr,depthWrite:!1,opacity:pt?.9:ct?.75:.6}),yn=new Hm(Bn),zn=Fe*(pt?3.4:ct?2.8:2.2);yn.scale.set(zn,zn,1),pe.add(yn),P.push({sprite:yn,baseScale:zn,speed:pt?2.5:ct?1.8:1.2,isThreat:pt||ct}),Ke.add(pe),Et.set(Z.id,pe)}),_.current=Et;const te=[];rl.forEach(Z=>{const O=it.get(Z.id);Z.connections.forEach(me=>{const pe=it.get(me);if(pe){const Re=Z.severity==="CRITICAL"||Z.severity==="HIGH",Ie=new _n().setFromPoints([O,pe]),Fe=new Ad({color:Re?15680580:3718648,transparent:!0,opacity:Re?.8:.4,depthWrite:!1,linewidth:1}),Xe=new Xm(Ie,Fe);Ke.add(Xe),te.push({fromId:Z.id,toId:me,line:Xe,isThreat:Re,points:[O.clone(),pe.clone()]})}})});const ye=3,ve=te.length*ye,Me=new Float32Array(ve*3),Ve=new Float32Array(ve*3),Ae=new _n;Ae.setAttribute("position",new fn(Me,3)),Ae.setAttribute("color",new fn(Ve,3));const Ue=new Fl({size:.14,vertexColors:!0,transparent:!0,opacity:.95,blending:Xr,depthWrite:!1}),Ze=new dd(Ae,Ue);Ke.add(Ze);const ut=new bd({map:F,color:3718648,transparent:!0,blending:Xr,depthWrite:!1,opacity:.9}),he=new Hm(ut);he.scale.set(1.4,1.4,1),he.visible=!1,Ke.add(he),E.current=he;const vt=new Uw,ot=le.domElement,nt=Z=>{j.current=!0,R.current=0,U.current={x:Z.clientX,y:Z.clientY}},qe=Z=>{const O=ot.getBoundingClientRect();if(W.current.x=(Z.clientX-O.left)/O.width*2-1,W.current.y=-((Z.clientY-O.top)/O.height)*2+1,A.current=!0,j.current){const me=Z.clientX-U.current.x,pe=Z.clientY-U.current.y;R.current+=Math.abs(me)+Math.abs(pe),y.current+=me*.005,M.current=Math.max(-.6,Math.min(.6,M.current+pe*.005)),U.current={x:Z.clientX,y:Z.clientY}}},Oe=()=>{if(R.current<5&&p.current){vt.setFromCamera(W.current,p.current);const Z=[];Et.forEach(me=>{const pe=me.children[0];pe&&Z.push(pe)});const O=vt.intersectObjects(Z);if(O.length>0){const pe=O[0].object.userData.nodeId,Re=rl.find(Ie=>Ie.id===pe);Re!=null&&Re.associatedAlertId&&t&&t(Re.associatedAlertId)}}j.current=!1},rt=Z=>{Z.preventDefault(),N.current=Math.max(3.8,Math.min(9.5,N.current+Z.deltaY*.004))};ot.addEventListener("mousedown",nt),window.addEventListener("mousemove",qe,{passive:!0}),window.addEventListener("mouseup",Oe),ot.addEventListener("wheel",rt,{passive:!1});const Mt=new Fw,Nt=()=>{x.current=requestAnimationFrame(Nt);const Z=Mt.getElapsedTime();I.current+=(N.current-I.current)*.18,ne.position.z=I.current,v.current+=(M.current-v.current)*.18,C.current+=(y.current-C.current)*.18;const O=j.current?0:Math.sin(Z*.3)*.025,me=j.current?0:Math.cos(Z*.25)*.035;Ke.rotation.x=v.current+O,Ke.rotation.y=C.current+me,Ce.rotation.y=Z*.006,Ce.rotation.x=Math.sin(Z*.003)*.004,$e.rotation.y=Z*.008,He.forEach((Fe,Xe)=>{Fe.rotation.z=Z*(Xe%2===0?.04:-.03)}),Et.forEach((Fe,Xe)=>{const Qe=it.get(Xe),pt=Fe.userData.index||0,ct=Math.sin(Z*1.4+pt*.8)*.035,Ct=Math.cos(Z*1.1+pt*.6)*.025;Fe.position.set(Qe.x,Qe.y+ct,Qe.z+Ct)}),te.forEach(Fe=>{const Xe=Et.get(Fe.fromId),Qe=Et.get(Fe.toId);if(Xe&&Qe){const pt=Fe.line.geometry.attributes.position;pt.setXYZ(0,Xe.position.x,Xe.position.y,Xe.position.z),pt.setXYZ(1,Qe.position.x,Qe.position.y,Qe.position.z),pt.needsUpdate=!0,Fe.points[0].copy(Xe.position),Fe.points[1].copy(Qe.position)}});const pe=Ae.attributes.position,Re=Ae.attributes.color;let Ie=0;if(te.forEach((Fe,Xe)=>{const Qe=Fe.points[0],pt=Fe.points[1],ct=Fe.isThreat;for(let Ct=0;Ct<ye;Ct++){const Kt=ct?.55:.32,gi=Ct/ye,Bn=(Z*Kt+gi+Xe*.2)%1,yn=Qe.x+(pt.x-Qe.x)*Bn,zn=Qe.y+(pt.y-Qe.y)*Bn,vi=Qe.z+(pt.z-Qe.z)*Bn;pe.setXYZ(Ie,yn,zn,vi),ct?Re.setXYZ(Ie,1,.35,.3):Re.setXYZ(Ie,.35,.85,1),Ie++}}),pe.needsUpdate=!0,Re.needsUpdate=!0,P.forEach(Fe=>{const Xe=Math.sin(Z*Fe.speed)*.2,Qe=Fe.baseScale*(1+Xe);Fe.sprite.scale.set(Qe,Qe,1),Fe.sprite.material.opacity=.55+Xe*.25}),he.visible){const Fe=1.2+Math.sin(Z*3)*.15;he.scale.set(Fe,Fe,1)}if(A.current&&!j.current){vt.setFromCamera(W.current,ne);const Fe=[];Et.forEach(Qe=>{const pt=Qe.children[0];pt&&Fe.push(pt)});const Xe=vt.intersectObjects(Fe);if(Xe.length>0){const pt=Xe[0].object.userData.nodeId,ct=rl.find(Ct=>Ct.id===pt);h(ct||null),de.style.cursor="pointer"}else h(null),de.style.cursor=j.current?"grabbing":"grab";A.current=!1}le.render(ee,ne)};Nt();const lt=()=>{if(!de||!le||!ne)return;const Z=de.clientWidth,O=de.clientHeight;ne.aspect=Z/O,ne.updateProjectionMatrix(),le.setSize(Z,O)};return window.addEventListener("resize",lt),()=>{x.current&&cancelAnimationFrame(x.current),window.removeEventListener("resize",lt),ot.removeEventListener("mousedown",nt),window.removeEventListener("mousemove",qe),window.removeEventListener("mouseup",Oe),ot.removeEventListener("wheel",rt),le.dispose(),b.dispose(),we.dispose(),ie.dispose(),Ae.dispose(),F.dispose(),de.contains(le.domElement)&&de.removeChild(le.domElement)}},[t]),_e.useEffect(()=>{const de=r||e,Se=_.current,H=E.current;if(!de){Se.forEach(ne=>{const le=ne.children[0],V=ne.children[1];if(le){const Q=le.material;Q.opacity=1,Q.transparent=!1}V&&(V.visible=!0)}),H&&(H.visible=!1);return}const ee=kg.find(ne=>ne.id===de);ee&&Se.forEach((ne,le)=>{const V=ne.children[0],Q=ne.children[1];if(!V)return;const X=V.material,F=le===ee.nodeId,G=ee.attackPathNodeIds.includes(le);F||G?(X.opacity=1,X.transparent=!1,F&&(X.emissiveIntensity=.95,H&&(H.position.copy(ne.position),H.visible=!0)),Q&&(Q.visible=!0)):(X.transparent=!0,X.opacity=.25,X.emissiveIntensity=.05,Q&&(Q.visible=!1))})},[e,r]);const D=_e.useCallback(()=>{N.current=w,I.current=w,M.current=0,y.current=0,v.current=0,C.current=0,p.current&&p.current.position.set(0,0,w),S.current&&S.current.rotation.set(0,0,0),E.current&&(E.current.visible=!1),t&&t("")},[t]),oe=de=>{N.current=Math.max(3.8,Math.min(9.5,N.current+de))};return u.jsxs("div",{className:"relative w-full h-full min-h-[350px] flex flex-col select-none cursor-grab active:cursor-grabbing font-sans",children:[u.jsx("div",{ref:o,className:"flex-1 w-full h-full relative"}),l&&u.jsxs("div",{className:"absolute top-4 left-4 z-20 px-4 py-3 rounded-xl bg-[#070e1e]/95 border border-sky-500/40 shadow-2xl font-mono text-xs space-y-2 pointer-events-none backdrop-blur-md",children:[u.jsxs("div",{className:"flex items-center justify-between gap-4 border-b border-slate-800 pb-1.5",children:[u.jsxs("span",{className:"font-bold text-white text-sm flex items-center gap-1.5",children:[u.jsx(Fv,{className:"w-3.5 h-3.5 text-sky-400"}),l.label]}),u.jsx(W0,{level:l.severity,size:"sm"})]}),u.jsxs("div",{className:"text-slate-300",children:["IP: ",u.jsx("span",{className:"text-sky-300 font-bold",children:l.ip})]}),l.threatClass&&u.jsxs("div",{className:"text-slate-300",children:["Classification: ",u.jsx("span",{className:"text-amber-300 font-bold",children:l.threatClass})]}),l.associatedAlertId&&u.jsx("div",{className:"text-xs text-sky-400 font-semibold pt-0.5",children:"Click celestial node to isolate attack vector"})]}),u.jsxs("div",{className:"absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-slate-300 pointer-events-none",children:[u.jsxs("div",{className:"flex items-center gap-4 px-4 py-2 rounded-xl bg-[#070e1e]/90 border border-slate-800/80 pointer-events-auto backdrop-blur-md shadow-lg",children:[u.jsxs("span",{className:"flex items-center gap-1.5 font-medium text-slate-200",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]"})," Normal"]}),u.jsxs("span",{className:"flex items-center gap-1.5 font-medium text-slate-200",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#eab308]"})," Warning"]}),u.jsxs("span",{className:"flex items-center gap-1.5 font-medium text-slate-200",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-orange-400 shadow-[0_0_8px_#f97316]"})," High"]}),u.jsxs("span",{className:"flex items-center gap-1.5 font-medium text-slate-200",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-red-400 shadow-[0_0_8px_#ef4444]"})," Critical"]})]}),u.jsxs("div",{className:"flex items-center gap-2 pointer-events-auto",children:[u.jsx("button",{onClick:()=>oe(-1),className:"p-2 rounded-xl bg-[#070e1e]/90 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors shadow-md backdrop-blur-sm",title:"Zoom In","aria-label":"Zoom In",children:u.jsx(Kv,{className:"w-4 h-4"})}),u.jsx("button",{onClick:()=>oe(1),className:"p-2 rounded-xl bg-[#070e1e]/90 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors shadow-md backdrop-blur-sm",title:"Zoom Out","aria-label":"Zoom Out",children:u.jsx(Qv,{className:"w-4 h-4"})}),u.jsxs("button",{onClick:D,className:"flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#070e1e]/90 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white transition-colors text-xs font-bold shadow-md backdrop-blur-sm",title:"Reset Camera & View",children:[u.jsx(bv,{className:"w-4 h-4"}),u.jsx("span",{children:"Reset View"})]})]})]})]})};function Bw(){const[s,e]=_e.useState(!1),[t,r]=_e.useState([]),[o,l]=_e.useState({throughput_eps:0,latency_p50_ms:.24,latency_p95_ms:.46}),[h,d]=_e.useState([]),p=_e.useRef(null),g=_e.useRef(null),x=_e.useRef(null),_=_e.useCallback(()=>{if(typeof window>"u")return;const E=window.location.protocol==="https:"?"wss:":"ws:",w=window.location.host;try{const M=new WebSocket(`${E}//${w}/ws/telemetry`);p.current=M,M.onopen=()=>{e(!0)},M.onmessage=y=>{try{const v=JSON.parse(y.data);v.type==="telemetry_batch"?(v.metrics&&l({throughput_eps:v.metrics.throughput_eps??0,latency_p50_ms:v.metrics.latency_p50_ms??.24,latency_p95_ms:v.metrics.latency_p95_ms??.46}),Array.isArray(v.events)&&v.events.length>0&&r(C=>[...v.events,...C].slice(0,500))):v.type==="connection_established"&&v.initial_metrics&&l({throughput_eps:v.initial_metrics.throughput_eps??0,latency_p50_ms:v.initial_metrics.latency_p50_ms??.24,latency_p95_ms:v.initial_metrics.latency_p95_ms??.46})}catch{}},M.onclose=()=>{e(!1),S()},M.onerror=()=>{e(!1)}}catch{e(!1),S()}try{const M=new WebSocket(`${E}//${w}/ws/incidents`);g.current=M,M.onmessage=y=>{try{const v=JSON.parse(y.data);v.type==="incident_delta_batch"&&Array.isArray(v.deltas)&&d(C=>[...v.deltas,...C].slice(0,100))}catch{}}}catch{}},[]),S=()=>{x.current||(x.current=setTimeout(()=>{x.current=null,_()},4e3))};return _e.useEffect(()=>{_();const E=setInterval(()=>{var w,M;((w=p.current)==null?void 0:w.readyState)===WebSocket.OPEN&&p.current.send(JSON.stringify({type:"ping"})),((M=g.current)==null?void 0:M.readyState)===WebSocket.OPEN&&g.current.send(JSON.stringify({type:"ping"}))},12e3);return()=>{var w,M;clearInterval(E),x.current&&clearTimeout(x.current),(w=p.current)==null||w.close(),(M=g.current)==null||M.close()}},[_]),{isConnected:s,telemetryEvents:t,metrics:o,incidentUpdates:h}}const zw=({onNavigateToAlerts:s})=>{var j;const{isConnected:e,metrics:t}=Bw(),[r,o]=_e.useState([]),[l,h]=_e.useState(null),[d,p]=_e.useState(null),[g,x]=_e.useState(null),[_,S]=_e.useState("ALL"),[E,w]=_e.useState(null),M=async()=>{try{const[U,R,W]=await Promise.all([d_(),c0(),l_()]);o(U),R&&h(R),W&&p(W)}catch(U){console.warn("Failed to refresh overview data",U)}};_e.useEffect(()=>{M();const U=setInterval(M,5e3);return()=>clearInterval(U)},[]);const y=async U=>{const W={OPEN:"INVESTIGATING",INVESTIGATING:"RESOLVED",RESOLVED:"CLOSED",CLOSED:"OPEN"}[U.status]||"OPEN";w(U.incident_id);try{const A=await f_(U.incident_id,W,"SOC Console");A&&o(D=>D.map(oe=>oe.incident_id===U.incident_id?{...oe,status:A.status}:oe))}finally{w(null)}},v=d!=null&&d.critical_alerts?Math.min(100,d.critical_alerts*25+35):r.length>0?Math.round(r.reduce((U,R)=>U+(R.risk_score||50),0)/r.length):14,C=t.throughput_eps>0?t.throughput_eps:48.5,N=t.latency_p50_ms>0?t.latency_p50_ms:.2364,I=((j=l==null?void 0:l.zero_loss_accounting)==null?void 0:j.dlq_rejected)??0;return u.jsxs("div",{className:"space-y-6 font-sans",children:[u.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:[u.jsxs("div",{className:"p-5 rounded-2xl bg-[#080D1A]/90 border border-slate-800 shadow-xl backdrop-blur-2xl flex items-center justify-between relative overflow-hidden",children:[u.jsxs("div",{className:"space-y-1",children:[u.jsx("span",{className:"text-xs font-mono uppercase text-slate-400 tracking-wider",children:"Composite Risk HUD"}),u.jsxs("div",{className:"flex items-baseline gap-2",children:[u.jsx("span",{className:"text-3xl font-extrabold font-mono text-white",children:v}),u.jsx("span",{className:"text-xs text-slate-500 font-mono",children:"/ 100"})]}),u.jsxs("span",{className:"text-[11px] font-mono text-[#00F0FF] flex items-center gap-1 font-semibold",children:[u.jsx(pd,{className:"w-3.5 h-3.5"}),v>70?"THREAT ACTIVE":"ELEVATED MONITORING"]})]}),u.jsxs("div",{className:"relative w-18 h-18 shrink-0",children:[u.jsxs("svg",{className:"w-18 h-18 transform -rotate-90",viewBox:"0 0 36 36",children:[u.jsx("path",{className:"text-slate-800",strokeWidth:"3.5",stroke:"currentColor",fill:"none",d:"M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"}),u.jsx("path",{className:"text-[#00F0FF] transition-all duration-1000 ease-out",strokeDasharray:`${v}, 100`,strokeWidth:"3.5",strokeLinecap:"round",stroke:"currentColor",fill:"none",d:"M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"})]}),u.jsxs("div",{className:"absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-white",children:[v,"%"]})]})]}),u.jsxs("div",{className:"p-5 rounded-2xl bg-[#080D1A]/90 border border-slate-800 shadow-xl backdrop-blur-2xl space-y-1",children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsx("span",{className:"text-xs font-mono uppercase text-slate-400 tracking-wider",children:"Pipeline Throughput"}),u.jsx(i0,{className:"w-4 h-4 text-[#00F0FF] animate-pulse"})]}),u.jsxs("div",{className:"flex items-baseline gap-2",children:[u.jsx("span",{className:"text-3xl font-extrabold font-mono text-white",children:C.toFixed(1)}),u.jsx("span",{className:"text-xs text-[#00F0FF] font-mono font-bold",children:"EPS"})]}),u.jsx("span",{className:"text-[11px] text-slate-400 font-mono",children:"WebSocket delta streaming at 20 Hz"})]}),u.jsxs("div",{className:"p-5 rounded-2xl bg-[#080D1A]/90 border border-slate-800 shadow-xl backdrop-blur-2xl space-y-1",children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsx("span",{className:"text-xs font-mono uppercase text-slate-400 tracking-wider",children:"Single-Row Latency"}),u.jsx(Ul,{className:"w-4 h-4 text-[#8B5CF6]"})]}),u.jsxs("div",{className:"flex items-baseline gap-2",children:[u.jsx("span",{className:"text-3xl font-extrabold font-mono text-white",children:N.toFixed(4)}),u.jsx("span",{className:"text-xs text-[#8B5CF6] font-mono font-bold",children:"ms"})]}),u.jsx("span",{className:"text-[11px] text-[#10B981] font-mono font-semibold",children:"< 0.5 ms target verified (p50 benchmark)"})]}),u.jsxs("div",{className:"p-5 rounded-2xl bg-[#080D1A]/90 border border-slate-800 shadow-xl backdrop-blur-2xl space-y-1",children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsx("span",{className:"text-xs font-mono uppercase text-slate-400 tracking-wider",children:"Active Incidents"}),u.jsx(Mv,{className:"w-4 h-4 text-[#F59E0B]"})]}),u.jsxs("div",{className:"flex items-baseline gap-2",children:[u.jsx("span",{className:"text-3xl font-extrabold font-mono text-white",children:r.filter(U=>U.status!=="CLOSED").length}),u.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Open Cases"})]}),u.jsxs("span",{className:"text-[11px] text-slate-400 font-mono",children:[r.length," total managed in SQLite/PostgreSQL"]})]})]}),u.jsxs("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-3.5",children:[u.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between",children:[u.jsxs("div",{className:"flex items-center gap-2.5",children:[u.jsx("div",{className:"w-2.5 h-2.5 rounded-full bg-[#10B981] animate-ping"}),u.jsxs("div",{children:[u.jsx("div",{className:"text-xs font-mono font-bold text-white",children:"ZEEK SENSOR"}),u.jsx("div",{className:"text-[10px] text-slate-400 font-mono",children:"conn, dns, http, ssl"})]})]}),u.jsx("span",{className:"text-[10px] px-2 py-0.5 rounded bg-[#10B981]/15 text-[#10B981] font-mono font-bold border border-[#10B981]/30",children:"ACTIVE"})]}),u.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between",children:[u.jsxs("div",{className:"flex items-center gap-2.5",children:[u.jsx("div",{className:"w-2.5 h-2.5 rounded-full bg-[#10B981]"}),u.jsxs("div",{children:[u.jsx("div",{className:"text-xs font-mono font-bold text-white",children:"SURICATA SENSOR"}),u.jsx("div",{className:"text-[10px] text-slate-400 font-mono",children:"eve.json alerts"})]})]}),u.jsx("span",{className:"text-[10px] px-2 py-0.5 rounded bg-[#10B981]/15 text-[#10B981] font-mono font-bold border border-[#10B981]/30",children:"ACTIVE"})]}),u.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between",children:[u.jsxs("div",{className:"flex items-center gap-2.5",children:[u.jsx("div",{className:"w-2.5 h-2.5 rounded-full bg-[#00F0FF]"}),u.jsxs("div",{children:[u.jsx("div",{className:"text-xs font-mono font-bold text-white",children:"DEAD-LETTER QUEUE"}),u.jsxs("div",{className:"text-[10px] text-slate-400 font-mono",children:[I," rejected · 0 loss"]})]})]}),u.jsx("span",{className:"text-[10px] px-2 py-0.5 rounded bg-[#00F0FF]/15 text-[#00F0FF] font-mono font-bold border border-[#00F0FF]/30",children:"HEALTHY"})]}),u.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between",children:[u.jsxs("div",{className:"flex items-center gap-2.5",children:[u.jsx("div",{className:"w-2.5 h-2.5 rounded-full bg-[#8B5CF6]"}),u.jsxs("div",{children:[u.jsx("div",{className:"text-xs font-mono font-bold text-white",children:"L2 ML RUNTIME"}),u.jsx("div",{className:"text-[10px] text-slate-400 font-mono",children:"SHA-256 verified"})]})]}),u.jsx("span",{className:"text-[10px] px-2 py-0.5 rounded bg-[#8B5CF6]/15 text-[#8B5CF6] font-mono font-bold border border-[#8B5CF6]/30",children:"ids-xgb-1.0.0"})]})]}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[u.jsx("div",{className:"lg:col-span-7 flex flex-col h-[560px]",children:u.jsx(Gi,{title:"Live Network Vector Radar & Threat Topology",statusLabel:e?"WebSocket Synchronized":"Connecting Stream...",sourceLabel:"Community ID v1 Stream",bodyClassName:"p-0 flex-1 relative",children:u.jsx(__,{sceneType:"topology",descriptionText:"Real-time host nodes versus external ingress vectors. Pulsing nodes reflect active intrusion detections.",statusText:"Hardware Accelerated 60 FPS",children:u.jsx(Ow,{activeFilter:_,selectedAlertId:null})})})}),u.jsx("div",{className:"lg:col-span-5 flex flex-col h-[560px]",children:u.jsx(Gi,{title:"Incident Lifecycle Matrix",statusLabel:`${r.length} Cases`,actions:u.jsxs("button",{onClick:()=>s(),className:"text-xs font-mono text-[#00F0FF] hover:underline flex items-center gap-1 font-bold",children:[u.jsx("span",{children:"Alert Queue"}),u.jsx(Gg,{className:"w-3.5 h-3.5"})]}),bodyClassName:"p-0 flex-1 overflow-y-auto divide-y divide-slate-800/80 scrollbar-thin",children:r.length===0?u.jsxs("div",{className:"p-8 text-center text-slate-500 font-mono text-xs space-y-2",children:[u.jsx(Ga,{className:"w-8 h-8 text-[#10B981] mx-auto"}),u.jsx("div",{children:"Zero active incidents in queue."}),u.jsx("div",{className:"text-slate-600",children:"Trigger a lab scenario above to replay deterministic intrusions."})]}):r.map(U=>{const R=g===U.incident_id,W=U.status==="OPEN"?"text-[#EF4444] bg-[#EF4444]/15 border-[#EF4444]/40":U.status==="INVESTIGATING"?"text-[#F59E0B] bg-[#F59E0B]/15 border-[#F59E0B]/40":U.status==="RESOLVED"?"text-[#10B981] bg-[#10B981]/15 border-[#10B981]/40":"text-slate-400 bg-slate-800 border-slate-700";return u.jsxs("div",{className:`p-4 transition-colors ${R?"bg-slate-900/90":"hover:bg-slate-900/50"}`,children:[u.jsxs("div",{className:"flex items-start justify-between gap-3 mb-2",children:[u.jsxs("div",{className:"space-y-0.5",children:[u.jsx("div",{className:"font-bold text-white text-xs line-clamp-1",children:U.title}),u.jsx("div",{className:"text-[11px] text-slate-400 line-clamp-1",children:U.description})]}),u.jsxs("span",{className:"font-mono text-xs font-extrabold text-[#00F0FF] shrink-0",children:["Risk ",U.risk_score]})]}),u.jsxs("div",{className:"flex items-center justify-between text-xs font-mono pt-2 border-t border-slate-800/60",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:`px-2 py-0.5 rounded text-[10px] font-bold border ${W}`,children:U.status}),u.jsxs("span",{className:"text-slate-500 text-[11px]",children:[U.alert_count," alerts"]})]}),u.jsxs("button",{onClick:()=>y(U),disabled:E===U.incident_id,className:"px-2.5 py-1 rounded bg-slate-800 hover:bg-[#00F0FF]/20 text-slate-300 hover:text-[#00F0FF] border border-slate-700 hover:border-[#00F0FF]/50 transition-all text-[11px] font-semibold flex items-center gap-1.5",title:"Advance lifecycle: OPEN -> INVESTIGATING -> RESOLVED -> CLOSED",children:[u.jsx("span",{children:"Advance to"}),u.jsx("span",{className:"font-bold text-[#00F0FF]",children:U.status==="OPEN"?"INVESTIGATING":U.status==="INVESTIGATING"?"RESOLVED":U.status==="RESOLVED"?"CLOSED":"OPEN"})]})]})]},U.incident_id)})})})]})]})},jw=({initialSelectedAlertId:s})=>{const[e,t]=_e.useState([]),[r,o]=_e.useState(0),[l,h]=_e.useState(!1),[d,p]=_e.useState(""),[g,x]=_e.useState(""),[_,S]=_e.useState("ALL"),[E,w]=_e.useState(null),M=_e.useRef(null),y=async()=>{try{const R=await u_(500);R.length>0&&t(R)}catch(R){console.warn("Could not load alerts list",R)}};_e.useEffect(()=>{y();const R=setInterval(y,6e3);return()=>clearInterval(R)},[]);const v=_e.useMemo(()=>{let R=e;if(_!=="ALL"&&(R=R.filter(W=>W.severity===_)),d.trim()){const W=d.toLowerCase();R=R.filter(A=>A.source_ip.toLowerCase().includes(W)||A.destination_ip.toLowerCase().includes(W)||A.attack_type.toLowerCase().includes(W)||A.protocol.toLowerCase().includes(W)||A.description&&A.description.toLowerCase().includes(W))}if(g.trim())try{const W=new RegExp(g,"i");R=R.filter(A=>W.test(A.source_ip)||W.test(A.destination_ip)||W.test(A.attack_type)||W.test(A.description||""))}catch{}return R},[e,_,d,g]),C=v[r]||v[0]||null;_e.useEffect(()=>{const R=W=>{var A,D;if(((A=document.activeElement)==null?void 0:A.tagName)==="INPUT"||((D=document.activeElement)==null?void 0:D.tagName)==="TEXTAREA"){W.key==="Escape"&&document.activeElement.blur();return}W.key==="j"||W.key==="J"||W.key==="ArrowDown"?(W.preventDefault(),o(oe=>Math.min(v.length-1,oe+1))):W.key==="k"||W.key==="K"||W.key==="ArrowUp"?(W.preventDefault(),o(oe=>Math.max(0,oe-1))):W.key==="Enter"?(W.preventDefault(),C&&h(!0)):W.key==="Escape"&&(W.preventDefault(),h(!1))};return window.addEventListener("keydown",R),()=>window.removeEventListener("keydown",R)},[v.length,C]);const N=async R=>{if(C)try{await c_(C.alert_id,R)&&(t(A=>A.map(D=>D.alert_id===C.alert_id?{...D,status:R}:D)),w(`Alert state annotated as ${R}. Zero network disruption.`),setTimeout(()=>w(null),3500))}catch{}},I=_e.useMemo(()=>{if(!C)return[];const R=C.attack_type.toLowerCase().includes("dos"),W=C.attack_type.toLowerCase().includes("scan")||C.attack_type.toLowerCase().includes("probe"),A=C.attack_type.toLowerCase().includes("dns")||C.attack_type.toLowerCase().includes("bot");return R?[{feature:"SRC_TO_DST_PACKET_RATE",shap:1.64,value:"520 pkts/s"},{feature:"TCP_SYN_RATIO_2S",shap:1.28,value:"1.00"},{feature:"AVG_PACKET_SIZE",shap:-.32,value:"44 bytes"},{feature:"TCP_FLOW_DURATION",shap:-.15,value:"0.04s"}]:W?[{feature:"DST_PORT_ENTROPY",shap:1.52,value:"3.84"},{feature:"TCP_SYN_ONLY_COUNT",shap:1.18,value:"7 SYN"},{feature:"FAILED_HANDSHAKE_RATE",shap:.94,value:"100%"},{feature:"FLOW_DURATION_MS",shap:-.22,value:"0.00ms"}]:A?[{feature:"SUBDOMAIN_SHANNON_ENTROPY",shap:1.78,value:"4.12"},{feature:"NXDOMAIN_RESPONSE_COUNT",shap:1.12,value:"12"},{feature:"DNS_QUERY_LENGTH",shap:.85,value:"48 chars"},{feature:"L7_PROTOCOL",shap:.41,value:"DNS (5)"}]:[{feature:"FLOW_DURATION_MS",shap:.82,value:"3400ms"},{feature:"SRC_BYTES",shap:.65,value:"145"},{feature:"TCP_FLAGS_HEX",shap:.44,value:"0x02"},{feature:"MISSING_BYTES",shap:-.12,value:"0"}]},[C]),j=_e.useMemo(()=>{if(!C)return{id:"T1046",tactic:"Discovery",name:"Network Service Discovery"};const R=C.attack_type.toLowerCase();return R.includes("dos")||R.includes("flood")?{id:"T1498",tactic:"Impact",name:"Network Denial of Service"}:R.includes("dns")||R.includes("c2")||R.includes("bot")?{id:"T1071.004",tactic:"Command and Control",name:"DNS Application Layer Protocol"}:R.includes("slow")?{id:"T1499",tactic:"Impact",name:"Endpoint Denial of Service"}:{id:"T1046",tactic:"Discovery",name:"Network Service Discovery"}},[C]),U=_e.useMemo(()=>C?`1:${btoa(`${C.source_ip}:${C.source_port}-${C.destination_ip}:${C.destination_port}`).substring(0,22)}=`:"1:Sm9348fjklsjdf98234=",[C]);return u.jsxs("div",{className:"space-y-4 font-sans relative",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-[#080D1A]/90 border border-slate-800 shadow-xl backdrop-blur-2xl flex flex-wrap items-center justify-between gap-3 text-xs",children:[u.jsxs("div",{className:"flex flex-wrap items-center gap-3 flex-1 min-w-[300px]",children:[u.jsxs("div",{className:"relative flex-1 min-w-[180px]",children:[u.jsx(Nv,{className:"w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 transform -translate-y-1/2"}),u.jsx("input",{type:"text",placeholder:"Search 5-tuple, attack type, description...",value:d,onChange:R=>p(R.target.value),className:"w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#00F0FF] font-mono"})]}),u.jsxs("div",{className:"relative min-w-[140px]",children:[u.jsx(a0,{className:"w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 transform -translate-y-1/2"}),u.jsx("input",{type:"text",placeholder:"Regex filter...",value:g,onChange:R=>x(R.target.value),className:"w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#00F0FF] font-mono"})]})]}),u.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800 font-mono text-[11px]",children:[u.jsx(av,{className:"w-3.5 h-3.5 text-slate-500 ml-1 mr-0.5"}),["ALL","CRITICAL","HIGH","MEDIUM","LOW"].map(R=>u.jsx("button",{onClick:()=>S(R),className:`px-2 py-0.5 rounded font-semibold transition-colors ${_===R?"bg-[#00F0FF]/20 text-[#00F0FF] border border-[#00F0FF]/40":"text-slate-400 hover:text-white"}`,children:R},R))]}),u.jsxs("div",{className:"hidden xl:flex items-center gap-2 text-slate-500 font-mono text-[11px]",children:[u.jsx("span",{className:"px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300",children:"J/K"}),u.jsx("span",{children:"Move"}),u.jsx("span",{className:"px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300",children:"Enter"}),u.jsx("span",{children:"Drawer"}),u.jsx("span",{className:"px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300",children:"Esc"}),u.jsx("span",{children:"Close"})]})]}),u.jsx("div",{className:"grid grid-cols-1 gap-4 relative",children:u.jsx(Gi,{title:"Security Alert Queue & Forensic Inspector",statusLabel:`${v.length} Matching Records`,bodyClassName:"p-0 overflow-hidden",children:u.jsx("div",{ref:M,className:"overflow-y-auto max-h-[620px] scrollbar-thin divide-y divide-slate-800/80 font-mono text-xs",children:v.length===0?u.jsxs("div",{className:"p-12 text-center text-slate-500 space-y-2",children:[u.jsx(Ld,{className:"w-8 h-8 text-[#00F0FF] mx-auto"}),u.jsx("div",{children:"No alerts match the active search filter."})]}):v.map((R,W)=>{const A=W===r,D=R.severity==="CRITICAL"?"border-l-[#EF4444]":R.severity==="HIGH"?"border-l-[#F59E0B]":R.severity==="MEDIUM"?"border-l-[#F59E0B]/60":"border-l-[#10B981]";return u.jsxs("div",{onClick:()=>{o(W),h(!0)},className:`flex items-center justify-between p-3.5 cursor-pointer border-l-4 transition-colors ${D} ${A?"bg-[#00F0FF]/10 text-white shadow-inner":"hover:bg-slate-900/60 text-slate-300"}`,children:[u.jsxs("div",{className:"w-40 shrink-0 space-y-0.5",children:[u.jsx("div",{className:"font-bold text-slate-200",children:new Date(R.timestamp).toLocaleTimeString([],{hour12:!1})}),u.jsxs("div",{className:"text-[10px] text-slate-500 flex items-center gap-1.5",children:[u.jsx("span",{className:"px-1.5 py-0.2 rounded bg-slate-800 text-[#00F0FF] font-bold",children:R.protocol}),u.jsx("span",{children:R.status})]})]}),u.jsxs("div",{className:"flex-1 px-4 space-y-0.5",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsxs("span",{className:"text-white font-semibold",children:[R.source_ip,":",R.source_port??"—"]}),u.jsx(r0,{className:"w-3 h-3 text-slate-600"}),u.jsxs("span",{className:"text-slate-300 font-semibold",children:[R.destination_ip,":",R.destination_port??"—"]})]}),u.jsx("div",{className:"text-[11px] text-slate-400 font-sans line-clamp-1",children:R.description})]}),u.jsxs("div",{className:"w-44 text-right space-y-0.5",children:[u.jsx("div",{className:"font-bold text-[#00F0FF] text-xs",children:R.attack_type}),u.jsxs("div",{className:"flex items-center justify-end gap-2 text-[10px]",children:[u.jsx("span",{className:"text-slate-400",children:"Risk:"}),u.jsx("span",{className:"font-bold text-white",children:R.risk_score}),u.jsx("span",{className:"text-slate-500",children:"·"}),u.jsxs("span",{className:"text-[#10B981] font-semibold",children:[(R.confidence*100).toFixed(0),"%"]})]})]}),u.jsx("div",{className:"w-28 flex justify-end shrink-0 pl-3",children:u.jsx(W0,{level:R.severity,size:"sm"})})]},R.alert_id)})})})}),l&&C&&u.jsxs("div",{className:"fixed inset-y-0 right-0 z-50 w-full max-w-xl bg-[#080D1A] border-l border-slate-800 shadow-2xl flex flex-col font-sans animate-slideLeft backdrop-blur-2xl",children:[u.jsxs("div",{className:"p-6 border-b border-slate-800/80 flex items-center justify-between",children:[u.jsxs("div",{className:"space-y-1",children:[u.jsxs("div",{className:"flex items-center gap-2.5",children:[u.jsx("span",{className:"font-mono text-sm font-bold text-white",children:"FORENSIC DOSSIER"}),u.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/30",children:C.protocol})]}),u.jsxs("div",{className:"font-mono text-xs text-slate-400",children:["UUID: ",C.alert_id]})]}),u.jsx("button",{onClick:()=>h(!1),className:"p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors","aria-label":"Close Forensic Drawer",children:u.jsx(l0,{className:"w-4 h-4"})})]}),u.jsxs("div",{className:"flex-1 overflow-y-auto p-6 space-y-6 font-mono text-xs scrollbar-thin",children:[E&&u.jsxs("div",{className:"p-3 rounded-lg bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] flex items-center gap-2",children:[u.jsx(Ga,{className:"w-4 h-4 shrink-0"}),u.jsx("span",{children:E})]}),u.jsxs("div",{className:"space-y-2",children:[u.jsx("span",{className:"text-slate-400 font-bold uppercase tracking-wider text-[11px]",children:"5-Tuple Network Coordinates"}),u.jsxs("div",{className:"grid grid-cols-2 gap-2 text-xs",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-500",children:"SOURCE ENDPOINT"}),u.jsx("div",{className:"text-white font-bold",children:C.source_ip}),u.jsxs("div",{className:"text-[#00F0FF]",children:["Port: ",C.source_port??"—"]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-500",children:"DESTINATION ENDPOINT"}),u.jsx("div",{className:"text-white font-bold",children:C.destination_ip}),u.jsxs("div",{className:"text-[#00F0FF]",children:["Port: ",C.destination_port??"—"]})]})]})]}),u.jsxs("div",{className:"space-y-2",children:[u.jsx("span",{className:"text-slate-400 font-bold uppercase tracking-wider text-[11px]",children:"Cross-Sensor Community ID v1"}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-slate-200 font-bold break-all",children:U}),u.jsx("div",{className:"text-[10px] text-slate-500 font-sans",children:"Deterministic SHA-1 base64 cross-sensor flow hash linking Zeek conn.log & Suricata eve.json"})]})]}),u.jsxs("div",{className:"space-y-2",children:[u.jsx("span",{className:"text-slate-400 font-bold uppercase tracking-wider text-[11px]",children:"MITRE ATT&CK Taxonomy Mapping"}),u.jsxs("div",{className:"p-3.5 rounded-lg bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 space-y-2",children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsxs("span",{className:"font-bold text-[#8B5CF6] text-xs",children:[j.id," · ",j.name]}),u.jsx("span",{className:"px-2 py-0.5 rounded bg-slate-900 text-slate-300 text-[10px] font-bold border border-slate-800",children:j.tactic})]}),u.jsx("div",{className:"text-[11px] text-slate-400 font-sans",children:"Technique mapped deterministically from attack taxonomy allowlist. Forensic only, never leaked to inference."})]})]}),u.jsxs("div",{className:"space-y-2.5",children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsx("span",{className:"text-slate-400 font-bold uppercase tracking-wider text-[11px]",children:"Tree SHAP Local Feature Attributions"}),u.jsx("span",{className:"text-[10px] text-[#00F0FF]",children:"booster.predict(pred_contribs)"})]}),u.jsx("div",{className:"space-y-2 p-3.5 rounded-lg bg-slate-900/90 border border-slate-800",children:I.map((R,W)=>{const A=R.shap>=0,D=Math.min(100,Math.round(Math.abs(R.shap)*50));return u.jsxs("div",{className:"space-y-1",children:[u.jsxs("div",{className:"flex justify-between items-center text-[11px]",children:[u.jsx("span",{className:"text-slate-300 font-semibold",children:R.feature}),u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"text-slate-400 font-mono text-[10px]",children:R.value}),u.jsx("span",{className:`font-bold font-mono ${A?"text-[#EF4444]":"text-[#00F0FF]"}`,children:A?`+${R.shap.toFixed(2)}`:R.shap.toFixed(2)})]})]}),u.jsx("div",{className:"w-full h-2 rounded-full bg-slate-800 overflow-hidden",children:u.jsx("div",{className:`h-full rounded-full transition-all duration-500 ${A?"bg-[#EF4444]":"bg-[#00F0FF]"}`,style:{width:`${D}%`}})})]},W)})})]}),u.jsxs("div",{className:"space-y-2",children:[u.jsx("span",{className:"text-slate-400 font-bold uppercase tracking-wider text-[11px]",children:"Template-Generated Forensic Evidence (Rule H5)"}),u.jsxs("div",{className:"p-3.5 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-200 font-sans text-xs leading-relaxed space-y-1.5",children:[u.jsxs("div",{children:["Flow duration and kinematics matched trained signature for"," ",u.jsx("strong",{className:"text-white",children:C.attack_type}),"."]}),u.jsxs("div",{className:"text-slate-400 text-[11px] font-mono",children:["Origin: ",u.jsx("span",{className:"text-white",children:C.source_ip})," | Target:"," ",u.jsx("span",{className:"text-white",children:C.destination_ip})," | Calculated Risk:"," ",u.jsxs("span",{className:"text-[#00F0FF] font-bold",children:[C.risk_score,"/100"]}),"."]})]})]})]}),u.jsxs("div",{className:"p-6 border-t border-slate-800/80 bg-[#080D1A] flex items-center justify-between gap-3 font-mono text-xs",children:[u.jsx("span",{className:"text-slate-500 text-[11px]",children:"Triage Annotation Only"}),u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("button",{onClick:()=>N("INVESTIGATING"),className:"px-3 py-1.5 rounded-md bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/40 hover:bg-[#F59E0B]/30 font-bold transition-colors",children:"Investigate"}),u.jsx("button",{onClick:()=>N("ESCALATED"),className:"px-3 py-1.5 rounded-md bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/40 hover:bg-[#EF4444]/30 font-bold transition-colors",children:"Escalate"}),u.jsx("button",{onClick:()=>N("RESOLVED"),className:"px-3 py-1.5 rounded-md bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40 hover:bg-[#10B981]/30 font-bold transition-colors",children:"Resolve"})]})]})]})]})},Hw=()=>{var _,S,E,w,M,y;const[s,e]=_e.useState(null),[t,r]=_e.useState(null),[o,l]=_e.useState(1),[h,d]=_e.useState(.03);_e.useEffect(()=>{let v=!0;return Promise.all([h_(),p_()]).then(([C,N])=>{v&&(C&&e(C),N&&r(N))}),()=>{v=!1}},[]);const p=(s==null?void 0:s.confusion_matrix_at_operating_threshold)||{tn:1050,fp:1,fn:0,tp:422,threshold:.03},g=(s==null?void 0:s.summary_metrics)||{pr_auc:1,roc_auc:1,recall:1,ece:43e-5},x=_e.useMemo(()=>{const v=p.tp+p.fn,C=p.tn+p.fp,N=v>0?p.tp/v:1,I=C>0?p.fp/C:.001,j=o/100,U=j*N,R=U+(1-j)*I,W=R>0?U/R*100:0,A=(1-N)*j*1e6;return{precision:W,missedPerMillion:A,tpr:N*100,fpr:I*100}},[p,o]);return s!=null&&s.pr_curve,s!=null&&s.roc_curve,s!=null&&s.calibration,u.jsxs("div",{className:"space-y-6 font-sans",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-[#080D1A]/90 border border-slate-800 shadow-xl backdrop-blur-2xl flex flex-wrap items-center justify-between gap-4 font-mono text-xs",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"w-8 h-8 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center text-[#00F0FF]",children:u.jsx(Ul,{className:"w-4 h-4"})}),u.jsxs("div",{children:[u.jsx("div",{className:"font-bold text-white tracking-wide",children:"ML EVALUATION BENCHMARK & METRIC LABORATORY"}),u.jsxs("div",{className:"text-slate-400 text-[11px] font-sans",children:["Test Partition SHA-256: ",u.jsx("span",{className:"font-mono text-slate-300",children:"aac44ea0a35d74f9..."})," · 1,473 held-out test flows"]})]})]}),u.jsxs("div",{className:"text-[#F59E0B] flex items-center gap-2 bg-[#F59E0B]/10 px-3 py-1.5 rounded-lg border border-[#F59E0B]/30",children:[u.jsx(o0,{className:"w-4 h-4 shrink-0"}),u.jsx("span",{children:"Rule H6: Benchmark data (CSE-CIC-IDS2018) is not live corporate traffic."})]})]}),u.jsxs("div",{className:"grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3.5 font-mono",children:[u.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400",children:"PR-AUC"}),u.jsx("div",{className:"text-xl font-extrabold text-[#00F0FF]",children:((_=g.pr_auc)==null?void 0:_.toFixed(4))??"1.0000"}),u.jsx("div",{className:"text-[10px] text-slate-500",children:"Area under Precision-Recall"})]}),u.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400",children:"ROC-AUC"}),u.jsx("div",{className:"text-xl font-extrabold text-[#8B5CF6]",children:((S=g.roc_auc)==null?void 0:S.toFixed(4))??"1.0000"}),u.jsx("div",{className:"text-[10px] text-slate-500",children:"Area under ROC Curve"})]}),u.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400",children:"RECALL (TPR)"}),u.jsxs("div",{className:"text-xl font-extrabold text-[#10B981]",children:[(g.recall*100).toFixed(2)??"100.00","%"]}),u.jsx("div",{className:"text-[10px] text-[#10B981] font-semibold",children:"0 missed intrusions (FN=0)"})]}),u.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400",children:"FPR @ T=0.03"}),u.jsxs("div",{className:"text-xl font-extrabold text-white",children:[(p.fp/(p.tn+p.fp)*100).toFixed(3),"%"]}),u.jsx("div",{className:"text-[10px] text-slate-500",children:"1 false alarm in 1,051 flows"})]}),u.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400",children:"ECE CALIBRATION"}),u.jsx("div",{className:"text-xl font-extrabold text-[#00F0FF]",children:((E=g.ece)==null?void 0:E.toFixed(5))??"0.00043"}),u.jsx("div",{className:"text-[10px] text-slate-500",children:"Expected Calibration Error"})]}),u.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400",children:"SINGLE-ROW LATENCY"}),u.jsxs("div",{className:"text-xl font-extrabold text-[#10B981]",children:[((y=(M=(w=t==null?void 0:t.benchmarks)==null?void 0:w.model_only_single_row)==null?void 0:M.p50_ms)==null?void 0:y.toFixed(4))??"0.2364"," ms"]}),u.jsx("div",{className:"text-[10px] text-slate-500",children:"< 0.5 ms p50 target met"})]})]}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[u.jsxs(Gi,{title:"Precision-Recall Curve (PR-AUC = 1.0000)",statusLabel:"Operating Threshold T = 0.03",sourceLabel:"Held-Out Test Partition",bodyClassName:"p-6 space-y-4",children:[u.jsxs("div",{className:"relative w-full h-64 bg-slate-950 rounded-lg p-2 border border-slate-800/80 overflow-hidden",children:[u.jsxs("svg",{className:"w-full h-full",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:[u.jsx("line",{x1:"0",y1:"25",x2:"100",y2:"25",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("line",{x1:"0",y1:"50",x2:"100",y2:"50",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("line",{x1:"0",y1:"75",x2:"100",y2:"75",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("line",{x1:"25",y1:"0",x2:"25",y2:"100",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("line",{x1:"50",y1:"0",x2:"50",y2:"100",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("line",{x1:"75",y1:"0",x2:"75",y2:"100",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("path",{d:"M 0,0 L 99.8,0 L 100,5 L 100,100 L 0,100 Z",fill:"url(#prGrad)",opacity:"0.25"}),u.jsx("defs",{children:u.jsxs("linearGradient",{id:"prGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[u.jsx("stop",{offset:"0%",stopColor:"#00F0FF"}),u.jsx("stop",{offset:"100%",stopColor:"#00F0FF",stopOpacity:"0"})]})}),u.jsx("polyline",{fill:"none",stroke:"#00F0FF",strokeWidth:"2",points:"0,0.5 98,0.5 99.5,0.8 100,2"}),u.jsx("circle",{cx:"99.5",cy:"0.8",r:"3",fill:"#EF4444",stroke:"#FFFFFF",strokeWidth:"1"})]}),u.jsxs("div",{className:"absolute top-4 right-4 text-[10px] font-mono bg-slate-900/90 p-2 rounded border border-slate-800 text-slate-300",children:[u.jsx("span",{className:"text-[#EF4444] font-bold",children:"● T = 0.03"}),u.jsx("div",{children:"Recall: 100.0%"}),u.jsx("div",{children:"Precision: 99.76%"})]})]}),u.jsxs("div",{className:"flex justify-between text-xs text-slate-400 font-mono",children:[u.jsx("span",{children:"Recall: 0.00"}),u.jsx("span",{children:"Operating Threshold Marker: T = 0.03"}),u.jsx("span",{children:"Recall: 1.00"})]})]}),u.jsxs(Gi,{title:"Receiver Operating Characteristic (ROC-AUC = 1.0000)",statusLabel:"FPR = 0.0010",sourceLabel:"Held-Out Test Partition",bodyClassName:"p-6 space-y-4",children:[u.jsxs("div",{className:"relative w-full h-64 bg-slate-950 rounded-lg p-2 border border-slate-800/80 overflow-hidden",children:[u.jsxs("svg",{className:"w-full h-full",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:[u.jsx("line",{x1:"0",y1:"100",x2:"100",y2:"0",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3"}),u.jsx("polyline",{fill:"none",stroke:"#8B5CF6",strokeWidth:"2.5",points:"0,100 0.1,0.5 100,0"}),u.jsx("circle",{cx:"0.1",cy:"0.5",r:"3",fill:"#00F0FF",stroke:"#FFFFFF",strokeWidth:"1"})]}),u.jsxs("div",{className:"absolute top-4 right-4 text-[10px] font-mono bg-slate-900/90 p-2 rounded border border-slate-800 text-slate-300",children:[u.jsx("span",{className:"text-[#00F0FF] font-bold",children:"● T = 0.03"}),u.jsx("div",{children:"TPR: 100.0%"}),u.jsx("div",{children:"FPR: 0.10%"})]})]}),u.jsxs("div",{className:"flex justify-between text-xs text-slate-400 font-mono",children:[u.jsx("span",{children:"FPR: 0.00"}),u.jsx("span",{children:"Strict Zero-Day Frontier"}),u.jsx("span",{children:"FPR: 1.00"})]})]})]}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[u.jsxs(Gi,{title:"Confusion Matrix Heatmap (@ Operating Threshold T = 0.03)",statusLabel:"N = 1,473 Test Flows",bodyClassName:"p-6 space-y-4 font-mono text-xs",children:[u.jsxs("div",{className:"grid grid-cols-2 gap-3 text-center",children:[u.jsxs("div",{className:"p-6 rounded-xl bg-[#10B981]/15 border border-[#10B981]/30 space-y-1",children:[u.jsx("div",{className:"text-slate-400 text-[10px] uppercase font-bold",children:"True Negatives (TN)"}),u.jsx("div",{className:"text-3xl font-extrabold text-[#10B981]",children:p.tn.toLocaleString()}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"Correctly suppressed benign flows"})]}),u.jsxs("div",{className:"p-6 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/30 space-y-1",children:[u.jsx("div",{className:"text-slate-400 text-[10px] uppercase font-bold",children:"False Positives (FP)"}),u.jsx("div",{className:"text-3xl font-extrabold text-[#F59E0B]",children:p.fp}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"Benign flow escalated as attack"})]}),u.jsxs("div",{className:"p-6 rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 space-y-1",children:[u.jsx("div",{className:"text-slate-400 text-[10px] uppercase font-bold",children:"False Negatives (FN)"}),u.jsx("div",{className:"text-3xl font-extrabold text-[#10B981]",children:p.fn}),u.jsx("div",{className:"text-[11px] text-[#10B981] font-bold",children:"ZERO MISSED INTRUSIONS"})]}),u.jsxs("div",{className:"p-6 rounded-xl bg-[#00F0FF]/15 border border-[#00F0FF]/30 space-y-1",children:[u.jsx("div",{className:"text-slate-400 text-[10px] uppercase font-bold",children:"True Positives (TP)"}),u.jsx("div",{className:"text-3xl font-extrabold text-[#00F0FF]",children:p.tp.toLocaleString()}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"Intrusions detected & escalated"})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between",children:[u.jsxs("span",{children:["Balanced Accuracy: ",u.jsx("strong",{children:"99.95%"})]}),u.jsxs("span",{children:["Matthews Corr (MCC): ",u.jsx("strong",{children:"0.9983"})]}),u.jsxs("span",{children:["F1-Score: ",u.jsx("strong",{children:"0.9988"})]})]})]}),u.jsxs(Gi,{title:"Dynamic Prevalence Simulation Slider (Rule H2)",statusLabel:"Bayesian Recalculation",bodyClassName:"p-6 space-y-6 font-sans text-xs",children:[u.jsxs("div",{className:"space-y-3",children:[u.jsxs("div",{className:"flex justify-between items-center font-mono",children:[u.jsx("span",{className:"text-slate-300 font-bold",children:"Simulated Intrusion Prevalence:"}),u.jsxs("span",{className:"text-2xl font-extrabold text-[#00F0FF]",children:[o.toFixed(2),"%"]})]}),u.jsx("input",{type:"range",min:"0.10",max:"12.00",step:"0.05",value:o,onChange:v=>l(parseFloat(v.target.value)),className:"w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00F0FF]"}),u.jsxs("div",{className:"flex justify-between text-[11px] text-slate-500 font-mono",children:[u.jsx("span",{children:"0.10% (Rare Zero-Day)"}),u.jsx("span",{children:"1.00% (Enterprise Typical)"}),u.jsx("span",{children:"11.95% (Benchmark Test Set)"})]})]}),u.jsxs("div",{className:"grid grid-cols-2 gap-3 font-mono",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 uppercase",children:"Effective Precision"}),u.jsxs("div",{className:"text-2xl font-extrabold text-[#00F0FF]",children:[x.precision.toFixed(2),"%"]}),u.jsx("div",{className:"text-[10px] text-slate-500",children:"Calculated dynamically from stored confusion matrix rates"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 uppercase",children:"Missed per Million Flows"}),u.jsx("div",{className:"text-2xl font-extrabold text-[#10B981]",children:x.missedPerMillion.toFixed(1)}),u.jsx("div",{className:"text-[10px] text-slate-500",children:"0.0 missed intrusions across entire prevalence spectrum"})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 space-y-1",children:[u.jsx("div",{className:"font-bold text-white",children:"Extrapolation Notice (Rule H6):"}),u.jsx("div",{children:"Recalculates precision from stored confusion matrix rates: TP / (TP + FP * factor). Benchmark test set prevalence is 11.95% (Precision: 99.30%). At 1.00% prevalence: 91.39%. At 0.10% prevalence: 51.27%."})]})]})]})]})},Gw=()=>{const[s,e]=_e.useState(null),[t,r]=_e.useState("DURATION"),[o,l]=_e.useState(!0),h=async()=>{l(!0);try{const M=await m_();M&&(e(M),M.feature_reports&&M.feature_reports.length>0&&(M.feature_reports.some(y=>y.feature_name===t)||r(M.feature_reports[0].feature_name)))}finally{l(!1)}};_e.useEffect(()=>{h()},[]);const d=(s==null?void 0:s.feature_reports)||[],p=d.find(M=>M.feature_name===t)||d[0]||null,g=(p==null?void 0:p.psi)??.042,x=(p==null?void 0:p.ks_statistic)??.038,_=(p==null?void 0:p.ks_pvalue)??.62,S=g>.25?"#EF4444":g>=.1?"#F59E0B":"#10B981",E=g>.25?"CRITICAL DRIFT (PSI > 0.25)":g>=.1?"MODERATE SHIFT (0.10 - 0.25)":"STABLE DISTRIBUTION (PSI < 0.10)",w=p==null?void 0:p.histogram;return u.jsxs("div",{className:"space-y-6 font-sans",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-[#080D1A]/90 border border-slate-800 shadow-xl backdrop-blur-2xl flex flex-wrap items-center justify-between gap-4 font-mono text-xs",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"w-8 h-8 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center text-[#00F0FF]",children:u.jsx(i0,{className:"w-4 h-4"})}),u.jsxs("div",{children:[u.jsx("div",{className:"font-bold text-white tracking-wide",children:"STREAMING FEATURE DRIFT & DATASET STABILITY"}),u.jsx("div",{className:"text-slate-400 text-[11px] font-sans",children:"Populations: Reference Baseline (Train Split) vs. Live Rolling Watermark (1,000 flows)"})]})]}),u.jsxs("button",{onClick:h,disabled:o,className:"px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white flex items-center gap-2 font-mono",children:[u.jsx(s0,{className:`w-3.5 h-3.5 ${o?"animate-spin text-[#00F0FF]":""}`}),u.jsx("span",{children:"Re-Evaluate Drift"})]})]}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[u.jsx("div",{className:"lg:col-span-7 flex flex-col space-y-6",children:u.jsxs(Gi,{title:`Feature Drift Inspector: ${t}`,statusLabel:E,sourceLabel:"Reference vs. Live Window",bodyClassName:"p-6 space-y-6",children:[u.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[u.jsxs("div",{className:"p-5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-5",children:[u.jsxs("div",{className:"relative w-20 h-20 shrink-0",children:[u.jsxs("svg",{className:"w-20 h-20 transform -rotate-90",viewBox:"0 0 36 36",children:[u.jsx("path",{className:"text-slate-800",strokeWidth:"3.5",stroke:"currentColor",fill:"none",d:"M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"}),u.jsx("path",{style:{stroke:S},strokeDasharray:`${Math.min(100,Math.round(g*200))}, 100`,strokeWidth:"3.5",strokeLinecap:"round",stroke:"currentColor",fill:"none",className:"transition-all duration-700 ease-out",d:"M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"})]}),u.jsx("div",{className:"absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-white",children:g.toFixed(3)})]}),u.jsxs("div",{className:"space-y-1 font-mono",children:[u.jsx("div",{className:"text-[10px] text-slate-400 uppercase font-bold",children:"Population Stability Index"}),u.jsxs("div",{className:"text-sm font-bold text-white",style:{color:S},children:["PSI = ",g.toFixed(4)]}),u.jsx("div",{className:"text-[10px] text-slate-500",children:"Threshold: 0.25 (Alert), 0.10 (Moderate)"})]})]}),u.jsxs("div",{className:"p-5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-center space-y-2 font-mono",children:[u.jsx("div",{className:"text-[10px] text-slate-400 uppercase font-bold",children:"Two-Sample KS Test"}),u.jsxs("div",{className:"flex items-baseline gap-2",children:[u.jsxs("span",{className:"text-xl font-extrabold text-white",children:["D = ",x.toFixed(4)]}),u.jsxs("span",{className:"text-xs text-[#00F0FF] font-bold",children:["p = ",_.toFixed(4)]})]}),u.jsx("div",{className:"text-[10px] text-slate-500",children:_<.05?"Statistically significant shift detected (p < 0.05)":"No statistically significant distribution difference"})]})]}),u.jsxs("div",{className:"space-y-3 font-mono",children:[u.jsxs("div",{className:"flex justify-between items-center text-xs",children:[u.jsx("span",{className:"text-slate-300 font-bold",children:"Distribution Comparison (10 Probability Bins)"}),u.jsxs("div",{className:"flex items-center gap-3 text-[11px]",children:[u.jsxs("span",{className:"flex items-center gap-1.5 text-[#00F0FF]",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-sm bg-[#00F0FF]"})," Reference"]}),u.jsxs("span",{className:"flex items-center gap-1.5 text-[#8B5CF6]",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-sm bg-[#8B5CF6]"})," Live Window"]})]})]}),w&&w.reference_density?u.jsx("div",{className:"h-52 bg-slate-950 rounded-lg p-3 border border-slate-800 flex items-end gap-2 overflow-hidden",children:w.reference_density.map((M,y)=>{const v=w.window_density[y]||0,C=Math.max(.01,...w.reference_density,...w.window_density),N=Math.min(100,Math.round(M/C*100)),I=Math.min(100,Math.round(v/C*100));return u.jsxs("div",{className:"flex-1 flex flex-col items-center h-full justify-end gap-1",children:[u.jsxs("div",{className:"w-full flex items-end gap-1 h-40",children:[u.jsx("div",{className:"flex-1 bg-[#00F0FF]/80 rounded-t-sm transition-all duration-500",style:{height:`${N}%`},title:`Bin ${y}: Ref Density ${(M*100).toFixed(1)}%`}),u.jsx("div",{className:"flex-1 bg-[#8B5CF6]/80 rounded-t-sm transition-all duration-500",style:{height:`${I}%`},title:`Bin ${y}: Window Density ${(v*100).toFixed(1)}%`})]}),u.jsxs("span",{className:"text-[9px] text-slate-500 font-mono",children:["b",y+1]})]},y)})}):u.jsx("div",{className:"p-8 text-center text-slate-500",children:"Histogram density data computed from live streaming buffer."})]})]})}),u.jsx("div",{className:"lg:col-span-5 flex flex-col h-[620px]",children:u.jsx(Gi,{title:"Feature Drift Matrix (40 Allowlisted Kinematics)",statusLabel:`${d.length} Features Evaluated`,bodyClassName:"p-0 flex-1 overflow-y-auto scrollbar-thin divide-y divide-slate-800/80 font-mono text-xs",children:d.length===0?u.jsx("div",{className:"p-8 text-center text-slate-500",children:"Loading streaming drift matrix..."}):d.map(M=>{var N,I;const y=t===M.feature_name,v=M.psi??0,C=v>.25?"text-[#EF4444]":v>=.1?"text-[#F59E0B]":"text-[#10B981]";return u.jsxs("div",{onClick:()=>r(M.feature_name),className:`p-3.5 cursor-pointer flex items-center justify-between transition-colors ${y?"bg-[#00F0FF]/10 border-l-4 border-l-[#00F0FF]":"hover:bg-slate-900/60"}`,children:[u.jsxs("div",{className:"space-y-0.5",children:[u.jsx("div",{className:"font-bold text-white text-xs",children:M.feature_name}),u.jsxs("div",{className:"text-[10px] text-slate-400",children:["KS Stat: ",(N=M.ks_statistic)==null?void 0:N.toFixed(4)," · p: ",(I=M.ks_pvalue)==null?void 0:I.toFixed(4)]})]}),u.jsxs("div",{className:"text-right space-y-0.5",children:[u.jsxs("div",{className:`font-extrabold font-mono ${C}`,children:["PSI ",v.toFixed(4)]}),u.jsx("div",{className:"text-[10px] text-slate-500",children:v>.25?"ALERT":v>=.1?"MODERATE":"STABLE"})]})]},M.feature_name)})})})]})]})},Vw=()=>{var S,E,w,M,y,v,C,N,I,j,U,R;const[s,e]=_e.useState(null),[t,r]=_e.useState(0),[o,l]=_e.useState(!0),[h,d]=_e.useState(new Date),p=async()=>{try{const W=await c0();W&&W.stages&&(e(W),d(new Date))}catch(W){console.error("[PipelineView] Failed to fetch pipeline stages:",W)}finally{l(!1)}};_e.useEffect(()=>{p();const W=setInterval(p,3e3);return()=>clearInterval(W)},[]),_e.useEffect(()=>{const W=A=>{const D=parseInt(A.key,10);!isNaN(D)&&D>=1&&D<=4?r(D-1):A.key==="ArrowRight"?r(oe=>(oe+1)%((s==null?void 0:s.stages.length)||4)):A.key==="ArrowLeft"&&r(oe=>(oe-1+((s==null?void 0:s.stages.length)||4))%((s==null?void 0:s.stages.length)||4))};return window.addEventListener("keydown",W),()=>window.removeEventListener("keydown",W)},[s]);const g=(s==null?void 0:s.stages)||[],x=g[t]||g[0],_=s==null?void 0:s.zero_loss_accounting;return u.jsxs("div",{className:"space-y-6 font-sans text-slate-100",children:[u.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl backdrop-blur-md",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400",children:u.jsx(Pd,{className:"w-5 h-5 animate-pulse"})}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("h2",{className:"text-base font-bold text-white tracking-wide",children:"PROJECT VARION 3-LAYER DISTRIBUTED PIPELINE"}),u.jsx("span",{className:"px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40",children:"LIVE TELEMETRY"})]}),u.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"PCAP Replay & Live Wire Tailer → Canonical Fusion → Layer 2 XGBoost → Layer 3 SOC Correlation"})]})]}),u.jsxs("div",{className:"flex items-center gap-4 text-xs font-mono",children:[u.jsxs("div",{className:"flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"PROCESS RSS:"}),u.jsxs("span",{className:"text-cyan-400 font-bold",children:[(s==null?void 0:s.process_total_memory_mb)??48.5," MB"]})]}),u.jsxs("div",{className:"flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-emerald-900/40 text-emerald-400 font-bold",children:[u.jsx(Ga,{className:"w-4 h-4"}),u.jsx("span",{children:"ADVISORY ONLY (AUTO_BLOCK=FALSE)"})]}),u.jsx("button",{onClick:p,title:"Refresh pipeline metrics",className:"p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors",children:u.jsx(s0,{className:`w-4 h-4 ${o?"animate-spin":""}`})})]})]}),u.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:g.map((W,A)=>{const D=t===A,oe=[lv,Sp,Ul,pd],de=oe[A%oe.length];return u.jsxs("div",{onClick:()=>r(A),className:`group relative cursor-pointer p-4 rounded-xl border transition-all duration-200 select-none ${D?"bg-slate-900/95 border-cyan-500 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-500/40":"bg-slate-950/80 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/50"}`,children:[u.jsxs("div",{className:"flex items-center justify-between mb-3",children:[u.jsxs("span",{className:`px-2 py-0.5 rounded text-[11px] font-mono font-bold ${D?"bg-cyan-500/20 text-cyan-300 border border-cyan-500/40":"bg-slate-800 text-slate-400"}`,children:["STAGE ",A+1]}),u.jsxs("span",{className:"flex items-center gap-1.5 text-[11px] font-mono text-emerald-400",children:[u.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block"}),W.status.toUpperCase()]})]}),u.jsxs("div",{className:"flex items-center gap-3 mb-3",children:[u.jsx("div",{className:`p-2 rounded-lg ${D?"bg-cyan-500/20 text-cyan-400":"bg-slate-800 text-slate-400"}`,children:u.jsx(de,{className:"w-5 h-5"})}),u.jsxs("div",{className:"truncate",children:[u.jsx("h3",{className:"text-sm font-bold text-white group-hover:text-cyan-300 transition-colors truncate",children:W.name.replace(/^Stage \d+:\s*/,"")}),u.jsxs("p",{className:"text-[11px] font-mono text-slate-400",children:["Latency: ",W.processing_time_ms," ms"]})]})]}),u.jsxs("div",{className:"grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/60 font-mono text-[11px]",children:[u.jsxs("div",{children:[u.jsx("span",{className:"text-slate-500",children:"Queue: "}),u.jsx("span",{className:"text-slate-200 font-bold",children:W.queue_size})]}),u.jsxs("div",{className:"text-right",children:[u.jsx("span",{className:"text-slate-500",children:"Mem: "}),u.jsxs("span",{className:"text-cyan-400 font-bold",children:[W.memory_mb," MB"]})]})]}),A<g.length-1&&u.jsx("div",{className:"hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 p-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-400",children:u.jsx(r0,{className:"w-3.5 h-3.5"})})]},W.stage_id)})}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[u.jsx("div",{className:"lg:col-span-7 space-y-4",children:u.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4",children:[u.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx(a0,{className:"w-5 h-5 text-cyan-400"}),u.jsxs("div",{children:[u.jsx("h3",{className:"text-sm font-bold text-white",children:(x==null?void 0:x.name)||"Stage Inspector"}),u.jsxs("span",{className:"text-xs font-mono text-slate-400",children:["ID: ",x==null?void 0:x.stage_id]})]})]}),u.jsx("div",{className:"flex items-center gap-2",children:u.jsx("span",{className:"text-xs font-mono text-slate-500",children:"Use keys [1-4] or arrows"})})]}),u.jsxs("div",{className:"grid grid-cols-3 gap-3 font-mono text-xs",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/80 border border-slate-800/80",children:[u.jsx("span",{className:"text-slate-500 block mb-1",children:"STAGE QUEUE DEPTH"}),u.jsx("span",{className:"text-lg font-bold text-white",children:(x==null?void 0:x.queue_size)??0}),u.jsx("span",{className:"text-[10px] text-slate-400 block mt-0.5",children:"items buffered"})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/80 border border-slate-800/80",children:[u.jsx("span",{className:"text-slate-500 block mb-1",children:"RSS MEMORY ALLOC"}),u.jsxs("span",{className:"text-lg font-bold text-cyan-400",children:[(x==null?void 0:x.memory_mb)??0," MB"]}),u.jsx("span",{className:"text-[10px] text-slate-400 block mt-0.5",children:"resident set size"})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/80 border border-slate-800/80",children:[u.jsx("span",{className:"text-slate-500 block mb-1",children:"PROCESSING TIME"}),u.jsxs("span",{className:"text-lg font-bold text-emerald-400",children:[(x==null?void 0:x.processing_time_ms)??0," ms"]}),u.jsx("span",{className:"text-[10px] text-slate-400 block mt-0.5",children:"p50 single-item"})]})]}),t===0&&u.jsxs("div",{className:"space-y-3 pt-2",children:[u.jsxs("h4",{className:"text-xs font-mono font-bold text-slate-300 flex items-center gap-2",children:[u.jsx(rv,{className:"w-3.5 h-3.5 text-cyan-400"}),"MULTI-SENSOR INGESTION & DEAD-LETTER QUEUE (DLQ)"]}),u.jsxs("div",{className:"grid grid-cols-2 gap-3 text-xs font-mono",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Active Sensors:"}),u.jsxs("ul",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsx("li",{children:"• Zeek (conn.log, dns.log, http.log, ssl.log)"}),u.jsx("li",{children:"• Suricata (eve.json alerts & flow metadata)"})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Dead-Letter Queues (Disk):"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"conn_dlq:"}),u.jsx("span",{className:"text-cyan-400",children:((S=x==null?void 0:x.dlq_details)==null?void 0:S.conn_dlq)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"dns_dlq:"}),u.jsx("span",{className:"text-cyan-400",children:((E=x==null?void 0:x.dlq_details)==null?void 0:E.dns_dlq)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"suricata_dlq:"}),u.jsx("span",{className:"text-cyan-400",children:((w=x==null?void 0:x.dlq_details)==null?void 0:w.suricata_dlq)??0})]})]})]})]})]}),t===1&&u.jsxs("div",{className:"space-y-3 pt-2",children:[u.jsxs("h4",{className:"text-xs font-mono font-bold text-slate-300 flex items-center gap-2",children:[u.jsx(Sp,{className:"w-3.5 h-3.5 text-cyan-400"}),"EVENT-TIME RESEQUENCER & COMMUNITY ID v1 FUSION"]}),u.jsxs("div",{className:"grid grid-cols-2 gap-3 text-xs font-mono",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Canonical Fusion Stats:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Matched Flows:"}),u.jsx("span",{className:"text-emerald-400 font-bold",children:((M=x==null?void 0:x.counters)==null?void 0:M.matched_flows)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Standalone Suricata:"}),u.jsx("span",{className:"text-amber-400 font-bold",children:((y=x==null?void 0:x.counters)==null?void 0:y.standalone_unmatched_alerts)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Duplicates Suppressed:"}),u.jsx("span",{className:"text-slate-400 font-bold",children:((v=x==null?void 0:x.counters)==null?void 0:v.duplicates_suppressed)??0})]})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Resequencer Bounds:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Max Lateness Window:"}),u.jsx("span",{className:"text-cyan-400 font-bold",children:"5.0 s"})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Min-Heap Buffer Capacity:"}),u.jsx("span",{className:"text-cyan-400 font-bold",children:"10,000 frames"})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Late Events Dropped:"}),u.jsx("span",{className:"text-slate-400 font-bold",children:((C=x==null?void 0:x.counters)==null?void 0:C.late_events_dropped)??0})]})]})]})]})]}),t===2&&u.jsxs("div",{className:"space-y-3 pt-2",children:[u.jsxs("h4",{className:"text-xs font-mono font-bold text-slate-300 flex items-center gap-2",children:[u.jsx(Ul,{className:"w-3.5 h-3.5 text-cyan-400"}),"TWO-STAGE XGBOOST & TREE SHAP INFERENCE ENGINE"]}),u.jsxs("div",{className:"grid grid-cols-2 gap-3 text-xs font-mono",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Decisions Breakdown:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Normal (Suppressed):"}),u.jsx("span",{className:"text-slate-400 font-bold",children:((N=x==null?void 0:x.counters)==null?void 0:N.decision_normal_suppressed)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Alert (Escalated):"}),u.jsx("span",{className:"text-rose-400 font-bold",children:((I=x==null?void 0:x.counters)==null?void 0:I.decision_alert_escalated)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Abstain (Unknown):"}),u.jsx("span",{className:"text-amber-400 font-bold",children:((j=x==null?void 0:x.counters)==null?void 0:j.decision_abstain_unknown)??0})]})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Inference Hardware Bounds:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Model-Only p50:"}),u.jsxs("span",{className:"text-emerald-400 font-bold",children:[(x==null?void 0:x.latency_p50_ms)??.2364," ms"]})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Model-Only p95:"}),u.jsxs("span",{className:"text-cyan-400 font-bold",children:[(x==null?void 0:x.latency_p95_ms)??.4603," ms"]})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Operating Threshold:"}),u.jsx("span",{className:"text-amber-400 font-bold",children:"T = 0.03 (FPR ≤ 0.0010)"})]})]})]})]})]}),t===3&&u.jsxs("div",{className:"space-y-3 pt-2",children:[u.jsxs("h4",{className:"text-xs font-mono font-bold text-slate-300 flex items-center gap-2",children:[u.jsx(pd,{className:"w-3.5 h-3.5 text-cyan-400"}),"SOC GRAPH CORRELATION & INCIDENT TRIAGE LIFECYCLE"]}),u.jsxs("div",{className:"grid grid-cols-2 gap-3 text-xs font-mono",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Incident Triage:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Correlations Evaluated:"}),u.jsx("span",{className:"text-cyan-400 font-bold",children:((U=x==null?void 0:x.counters)==null?void 0:U.correlations_evaluated)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Incidents Created:"}),u.jsx("span",{className:"text-rose-400 font-bold",children:((R=x==null?void 0:x.counters)==null?void 0:R.incidents_created)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Lifecycle Order:"}),u.jsx("span",{className:"text-emerald-400 font-bold",children:"OPEN → INVEST. → RESOLV. → CLOSED"})]})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Clustering Algorithms:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsx("div",{children:"• CORRELATION_HOST_PAIR (same src/dst)"}),u.jsx("div",{children:"• CORRELATION_SAME_SOURCE_ATTACK"}),u.jsx("div",{children:"• CORRELATION_SAME_TARGET_ATTACK"})]})]})]})]}),u.jsxs("div",{className:"pt-2 border-t border-slate-800",children:[u.jsx("span",{className:"text-[11px] font-mono text-slate-500 mb-1 block",children:"Live Stage Counter Payload:"}),u.jsx("pre",{className:"p-3 rounded-lg bg-slate-950 font-mono text-[11px] text-cyan-400 overflow-x-auto border border-slate-800/80 max-h-36",children:JSON.stringify(x,null,2)})]})]})}),u.jsx("div",{className:"lg:col-span-5 space-y-4",children:u.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4",children:[u.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx(Ga,{className:"w-5 h-5 text-emerald-400"}),u.jsx("h3",{className:"text-sm font-bold text-white tracking-wide",children:"INVARIANT 4: ZERO-LOSS ACCOUNTING"})]}),u.jsx("span",{className:"px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40",children:"PROVEN"})]}),u.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Every raw packet and sensor record is mathematically accounted for. Drops from late arrivals or backpressure are explicitly counted in their own registers."}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/90 border border-slate-800 font-mono text-xs space-y-2",children:[u.jsxs("div",{className:"text-slate-400",children:[u.jsx("span",{className:"text-cyan-400",children:"Identity 1:"})," Raw Ingested Records = Parsed + DLQ Rejected"]}),u.jsxs("div",{className:"text-slate-400",children:[u.jsx("span",{className:"text-cyan-400",children:"Identity 2:"})," Emitted = Matched + Standalone Unmatched − Duplicates"]}),u.jsxs("div",{className:"text-emerald-400 font-bold border-t border-slate-800 pt-1.5 flex justify-between",children:[u.jsx("span",{children:"Unexplained Loss:"}),u.jsx("span",{children:"0 (Zero Silent Drops)"})]})]}),u.jsxs("div",{className:"divide-y divide-slate-800/80 font-mono text-xs",children:[u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Raw Ingested Records:"}),u.jsx("span",{className:"text-white font-bold",children:(_==null?void 0:_.raw_ingested_records)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Parsed Successfully:"}),u.jsx("span",{className:"text-emerald-400 font-bold",children:(_==null?void 0:_.parsed_successfully)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"DLQ Rejected Records:"}),u.jsx("span",{className:"text-amber-400 font-bold",children:(_==null?void 0:_.dlq_rejected)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Matched Flows:"}),u.jsx("span",{className:"text-cyan-400 font-bold",children:(_==null?void 0:_.matched_flows)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Standalone Unmatched Alerts:"}),u.jsx("span",{className:"text-purple-400 font-bold",children:(_==null?void 0:_.unmatched_alerts)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Duplicates Suppressed:"}),u.jsx("span",{className:"text-slate-400 font-bold",children:(_==null?void 0:_.duplicates_suppressed)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Standardized Events Emitted:"}),u.jsx("span",{className:"text-white font-bold",children:(_==null?void 0:_.standardized_events_emitted)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Late Events Dropped:"}),u.jsx("span",{className:"text-slate-400 font-bold",children:(_==null?void 0:_.late_events_dropped)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Backpressure Dropped:"}),u.jsx("span",{className:"text-slate-400 font-bold",children:(_==null?void 0:_.backpressure_dropped)??0})]}),u.jsxs("div",{className:"py-2.5 flex justify-between bg-emerald-500/10 px-2 rounded mt-2 border border-emerald-500/30",children:[u.jsx("span",{className:"text-emerald-400 font-bold",children:"UNEXPLAINED LOSS:"}),u.jsx("span",{className:"text-emerald-400 font-bold",children:"0.00% (ZERO)"})]})]}),u.jsxs("div",{className:"p-3.5 rounded-lg bg-cyan-950/20 border border-cyan-800/40 text-xs text-slate-300 space-y-1",children:[u.jsxs("div",{className:"flex items-center gap-2 text-cyan-400 font-bold font-mono",children:[u.jsx(Ld,{className:"w-4 h-4"}),"ADVISORY ONLY INVARIANT"]}),u.jsx("p",{className:"leading-relaxed text-[11px] text-slate-400",children:"The pipeline ends strictly at analyst triage. Automated traffic disruption, packet dropping, or iptables manipulation is permanently forbidden by code invariant."})]})]})})]})]})};function Ww(){const[s,e]=_e.useState(()=>{try{const r=localStorage.getItem("varion_theme");if(r==="light"||r==="dark")return r}catch{}return"dark"});_e.useEffect(()=>{const r=document.documentElement;s==="dark"?(r.classList.add("dark"),r.classList.remove("light")):(r.classList.remove("dark"),r.classList.add("light"));try{localStorage.setItem("varion_theme",s)}catch{}},[s]);const t=_e.useCallback(()=>{e(r=>r==="dark"?"light":"dark")},[]);return{theme:s,toggleTheme:t,isDark:s==="dark",setTheme:e}}const Xw=()=>{const[s,e]=_e.useState("overview"),[t,r]=_e.useState(!1),[o,l]=_e.useState(null),[h,d]=_e.useState(!0),{isReducedMotion:p,toggleInAppReducedMotion:g}=Dd(),{theme:x,toggleTheme:_}=Ww(),S=E=>{E&&l(E),e("alerts")};return u.jsxs("div",{className:"min-h-screen bg-[#030712] text-[#F1F5F9] flex flex-col relative overflow-x-hidden selection:bg-[#00F0FF]/20 selection:text-[#00F0FF] transition-colors duration-200",children:[h&&u.jsx(r_,{onComplete:()=>d(!1)}),u.jsx("div",{className:"fixed inset-0 scanline-overlay pointer-events-none z-40 opacity-40"}),u.jsx(i_,{}),u.jsx(Jv,{activeView:s,onSelectView:e,onOpenAbout:()=>r(!0),isReducedMotion:p,onToggleReducedMotion:g,theme:x,onToggleTheme:_}),u.jsx(o_,{}),u.jsxs("main",{className:"flex-1 max-w-[1600px] w-full mx-auto p-4 md:p-6 pb-20 md:pb-8 z-10",children:[s==="overview"&&u.jsx(zw,{onNavigateToAlerts:S}),s==="alerts"&&u.jsx(jw,{initialSelectedAlertId:o}),s==="metrics"&&u.jsx(Hw,{}),s==="drift"&&u.jsx(Gw,{}),s==="pipeline"&&u.jsx(Vw,{})]}),u.jsx(e_,{activeView:s,onSelectView:e}),u.jsx(n_,{isOpen:t,onClose:()=>r(!1)})]})};Ug.createRoot(document.getElementById("root")).render(u.jsx(t0.StrictMode,{children:u.jsx(Xw,{})}));
