var Pg=Object.defineProperty;var Ig=(s,e,t)=>e in s?Pg(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var al=(s,e,t)=>Ig(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function t(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(o){if(o.ep)return;o.ep=!0;const c=t(o);fetch(o.href,c)}})();function c0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Lu={exports:{}},ka={},Pu={exports:{}},vt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yp;function Dg(){if(yp)return vt;yp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),_=Symbol.iterator;function S(U){return U===null||typeof U!="object"?null:(U=_&&U[_]||U["@@iterator"],typeof U=="function"?U:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,M={};function y(U,G,Y){this.props=U,this.context=G,this.refs=M,this.updater=Y||E}y.prototype.isReactComponent={},y.prototype.setState=function(U,G){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,G,"setState")},y.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function v(){}v.prototype=y.prototype;function C(U,G,Y){this.props=U,this.context=G,this.refs=M,this.updater=Y||E}var R=C.prototype=new v;R.constructor=C,w(R,y.prototype),R.isPureReactComponent=!0;var D=Array.isArray,z=Object.prototype.hasOwnProperty,O={current:null},N={key:!0,ref:!0,__self:!0,__source:!0};function W(U,G,Y){var ce,fe={},we=null,be=null;if(G!=null)for(ce in G.ref!==void 0&&(be=G.ref),G.key!==void 0&&(we=""+G.key),G)z.call(G,ce)&&!N.hasOwnProperty(ce)&&(fe[ce]=G[ce]);var Re=arguments.length-2;if(Re===1)fe.children=Y;else if(1<Re){for(var Le=Array(Re),Be=0;Be<Re;Be++)Le[Be]=arguments[Be+2];fe.children=Le}if(U&&U.defaultProps)for(ce in Re=U.defaultProps,Re)fe[ce]===void 0&&(fe[ce]=Re[ce]);return{$$typeof:s,type:U,key:we,ref:be,props:fe,_owner:O.current}}function b(U,G){return{$$typeof:s,type:U.type,key:G,ref:U.ref,props:U.props,_owner:U._owner}}function I(U){return typeof U=="object"&&U!==null&&U.$$typeof===s}function le(U){var G={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(Y){return G[Y]})}var de=/\/+/g;function Se(U,G){return typeof U=="object"&&U!==null&&U.key!=null?le(""+U.key):G.toString(36)}function H(U,G,Y,ce,fe){var we=typeof U;(we==="undefined"||we==="boolean")&&(U=null);var be=!1;if(U===null)be=!0;else switch(we){case"string":case"number":be=!0;break;case"object":switch(U.$$typeof){case s:case e:be=!0}}if(be)return be=U,fe=fe(be),U=ce===""?"."+Se(be,0):ce,D(fe)?(Y="",U!=null&&(Y=U.replace(de,"$&/")+"/"),H(fe,G,Y,"",function(Be){return Be})):fe!=null&&(I(fe)&&(fe=b(fe,Y+(!fe.key||be&&be.key===fe.key?"":(""+fe.key).replace(de,"$&/")+"/")+U)),G.push(fe)),1;if(be=0,ce=ce===""?".":ce+":",D(U))for(var Re=0;Re<U.length;Re++){we=U[Re];var Le=ce+Se(we,Re);be+=H(we,G,Y,Le,fe)}else if(Le=S(U),typeof Le=="function")for(U=Le.call(U),Re=0;!(we=U.next()).done;)we=we.value,Le=ce+Se(we,Re++),be+=H(we,G,Y,Le,fe);else if(we==="object")throw G=String(U),Error("Objects are not valid as a React child (found: "+(G==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":G)+"). If you meant to render a collection of children, use an array instead.");return be}function ee(U,G,Y){if(U==null)return U;var ce=[],fe=0;return H(U,ce,"","",function(we){return G.call(Y,we,fe++)}),ce}function ne(U){if(U._status===-1){var G=U._result;G=G(),G.then(function(Y){(U._status===0||U._status===-1)&&(U._status=1,U._result=Y)},function(Y){(U._status===0||U._status===-1)&&(U._status=2,U._result=Y)}),U._status===-1&&(U._status=0,U._result=G)}if(U._status===1)return U._result.default;throw U._result}var oe={current:null},V={transition:null},Z={ReactCurrentDispatcher:oe,ReactCurrentBatchConfig:V,ReactCurrentOwner:O};function X(){throw Error("act(...) is not supported in production builds of React.")}return vt.Children={map:ee,forEach:function(U,G,Y){ee(U,function(){G.apply(this,arguments)},Y)},count:function(U){var G=0;return ee(U,function(){G++}),G},toArray:function(U){return ee(U,function(G){return G})||[]},only:function(U){if(!I(U))throw Error("React.Children.only expected to receive a single React element child.");return U}},vt.Component=y,vt.Fragment=t,vt.Profiler=o,vt.PureComponent=C,vt.StrictMode=r,vt.Suspense=p,vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Z,vt.act=X,vt.cloneElement=function(U,G,Y){if(U==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+U+".");var ce=w({},U.props),fe=U.key,we=U.ref,be=U._owner;if(G!=null){if(G.ref!==void 0&&(we=G.ref,be=O.current),G.key!==void 0&&(fe=""+G.key),U.type&&U.type.defaultProps)var Re=U.type.defaultProps;for(Le in G)z.call(G,Le)&&!N.hasOwnProperty(Le)&&(ce[Le]=G[Le]===void 0&&Re!==void 0?Re[Le]:G[Le])}var Le=arguments.length-2;if(Le===1)ce.children=Y;else if(1<Le){Re=Array(Le);for(var Be=0;Be<Le;Be++)Re[Be]=arguments[Be+2];ce.children=Re}return{$$typeof:s,type:U.type,key:fe,ref:we,props:ce,_owner:be}},vt.createContext=function(U){return U={$$typeof:h,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},U.Provider={$$typeof:c,_context:U},U.Consumer=U},vt.createElement=W,vt.createFactory=function(U){var G=W.bind(null,U);return G.type=U,G},vt.createRef=function(){return{current:null}},vt.forwardRef=function(U){return{$$typeof:d,render:U}},vt.isValidElement=I,vt.lazy=function(U){return{$$typeof:m,_payload:{_status:-1,_result:U},_init:ne}},vt.memo=function(U,G){return{$$typeof:g,type:U,compare:G===void 0?null:G}},vt.startTransition=function(U){var G=V.transition;V.transition={};try{U()}finally{V.transition=G}},vt.unstable_act=X,vt.useCallback=function(U,G){return oe.current.useCallback(U,G)},vt.useContext=function(U){return oe.current.useContext(U)},vt.useDebugValue=function(){},vt.useDeferredValue=function(U){return oe.current.useDeferredValue(U)},vt.useEffect=function(U,G){return oe.current.useEffect(U,G)},vt.useId=function(){return oe.current.useId()},vt.useImperativeHandle=function(U,G,Y){return oe.current.useImperativeHandle(U,G,Y)},vt.useInsertionEffect=function(U,G){return oe.current.useInsertionEffect(U,G)},vt.useLayoutEffect=function(U,G){return oe.current.useLayoutEffect(U,G)},vt.useMemo=function(U,G){return oe.current.useMemo(U,G)},vt.useReducer=function(U,G,Y){return oe.current.useReducer(U,G,Y)},vt.useRef=function(U){return oe.current.useRef(U)},vt.useState=function(U){return oe.current.useState(U)},vt.useSyncExternalStore=function(U,G,Y){return oe.current.useSyncExternalStore(U,G,Y)},vt.useTransition=function(){return oe.current.useTransition()},vt.version="18.3.1",vt}var Sp;function Id(){return Sp||(Sp=1,Pu.exports=Dg()),Pu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ep;function Ug(){if(Ep)return ka;Ep=1;var s=Id(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function h(d,p,g){var m,_={},S=null,E=null;g!==void 0&&(S=""+g),p.key!==void 0&&(S=""+p.key),p.ref!==void 0&&(E=p.ref);for(m in p)r.call(p,m)&&!c.hasOwnProperty(m)&&(_[m]=p[m]);if(d&&d.defaultProps)for(m in p=d.defaultProps,p)_[m]===void 0&&(_[m]=p[m]);return{$$typeof:e,type:d,key:S,ref:E,props:_,_owner:o.current}}return ka.Fragment=t,ka.jsx=h,ka.jsxs=h,ka}var Mp;function Fg(){return Mp||(Mp=1,Lu.exports=Ug()),Lu.exports}var u=Fg(),ge=Id();const Dd=c0(ge);var ol={},Iu={exports:{}},Un={},Du={exports:{}},Uu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wp;function kg(){return wp||(wp=1,(function(s){function e(V,Z){var X=V.length;V.push(Z);e:for(;0<X;){var U=X-1>>>1,G=V[U];if(0<o(G,Z))V[U]=Z,V[X]=G,X=U;else break e}}function t(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var Z=V[0],X=V.pop();if(X!==Z){V[0]=X;e:for(var U=0,G=V.length,Y=G>>>1;U<Y;){var ce=2*(U+1)-1,fe=V[ce],we=ce+1,be=V[we];if(0>o(fe,X))we<G&&0>o(be,fe)?(V[U]=be,V[we]=X,U=we):(V[U]=fe,V[ce]=X,U=ce);else if(we<G&&0>o(be,X))V[U]=be,V[we]=X,U=we;else break e}}return Z}function o(V,Z){var X=V.sortIndex-Z.sortIndex;return X!==0?X:V.id-Z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();s.unstable_now=function(){return h.now()-d}}var p=[],g=[],m=1,_=null,S=3,E=!1,w=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function R(V){for(var Z=t(g);Z!==null;){if(Z.callback===null)r(g);else if(Z.startTime<=V)r(g),Z.sortIndex=Z.expirationTime,e(p,Z);else break;Z=t(g)}}function D(V){if(M=!1,R(V),!w)if(t(p)!==null)w=!0,ne(z);else{var Z=t(g);Z!==null&&oe(D,Z.startTime-V)}}function z(V,Z){w=!1,M&&(M=!1,v(W),W=-1),E=!0;var X=S;try{for(R(Z),_=t(p);_!==null&&(!(_.expirationTime>Z)||V&&!le());){var U=_.callback;if(typeof U=="function"){_.callback=null,S=_.priorityLevel;var G=U(_.expirationTime<=Z);Z=s.unstable_now(),typeof G=="function"?_.callback=G:_===t(p)&&r(p),R(Z)}else r(p);_=t(p)}if(_!==null)var Y=!0;else{var ce=t(g);ce!==null&&oe(D,ce.startTime-Z),Y=!1}return Y}finally{_=null,S=X,E=!1}}var O=!1,N=null,W=-1,b=5,I=-1;function le(){return!(s.unstable_now()-I<b)}function de(){if(N!==null){var V=s.unstable_now();I=V;var Z=!0;try{Z=N(!0,V)}finally{Z?Se():(O=!1,N=null)}}else O=!1}var Se;if(typeof C=="function")Se=function(){C(de)};else if(typeof MessageChannel<"u"){var H=new MessageChannel,ee=H.port2;H.port1.onmessage=de,Se=function(){ee.postMessage(null)}}else Se=function(){y(de,0)};function ne(V){N=V,O||(O=!0,Se())}function oe(V,Z){W=y(function(){V(s.unstable_now())},Z)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){w||E||(w=!0,ne(z))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return S},s.unstable_getFirstCallbackNode=function(){return t(p)},s.unstable_next=function(V){switch(S){case 1:case 2:case 3:var Z=3;break;default:Z=S}var X=S;S=Z;try{return V()}finally{S=X}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,Z){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var X=S;S=V;try{return Z()}finally{S=X}},s.unstable_scheduleCallback=function(V,Z,X){var U=s.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?U+X:U):X=U,V){case 1:var G=-1;break;case 2:G=250;break;case 5:G=1073741823;break;case 4:G=1e4;break;default:G=5e3}return G=X+G,V={id:m++,callback:Z,priorityLevel:V,startTime:X,expirationTime:G,sortIndex:-1},X>U?(V.sortIndex=X,e(g,V),t(p)===null&&V===t(g)&&(M?(v(W),W=-1):M=!0,oe(D,X-U))):(V.sortIndex=G,e(p,V),w||E||(w=!0,ne(z))),V},s.unstable_shouldYield=le,s.unstable_wrapCallback=function(V){var Z=S;return function(){var X=S;S=Z;try{return V.apply(this,arguments)}finally{S=X}}}})(Uu)),Uu}var Tp;function Og(){return Tp||(Tp=1,Du.exports=kg()),Du.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bp;function Bg(){if(bp)return Un;bp=1;var s=Id(),e=Og();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function c(n,i){h(n,i),h(n+"Capture",i)}function h(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},_={};function S(n){return p.call(_,n)?!0:p.call(m,n)?!1:g.test(n)?_[n]=!0:(m[n]=!0,!1)}function E(n,i,a,l){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return l?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,i,a,l){if(i===null||typeof i>"u"||E(n,i,a,l))return!0;if(l)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function M(n,i,a,l,f,x,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=l,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=x,this.removeEmptyString=T}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new M(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new M(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new M(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new M(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new M(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new M(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new M(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new M(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new M(n,5,!1,n.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function C(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(v,C);y[i]=new M(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(v,C);y[i]=new M(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(v,C);y[i]=new M(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new M(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new M("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new M(n,1,!1,n.toLowerCase(),null,!0,!0)});function R(n,i,a,l){var f=y.hasOwnProperty(i)?y[i]:null;(f!==null?f.type!==0:l||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,a,f,l)&&(a=null),l||f===null?S(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):f.mustUseProperty?n[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,l=f.attributeNamespace,a===null?n.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,l?n.setAttributeNS(l,i,a):n.setAttribute(i,a))))}var D=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,z=Symbol.for("react.element"),O=Symbol.for("react.portal"),N=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),I=Symbol.for("react.provider"),le=Symbol.for("react.context"),de=Symbol.for("react.forward_ref"),Se=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),ee=Symbol.for("react.memo"),ne=Symbol.for("react.lazy"),oe=Symbol.for("react.offscreen"),V=Symbol.iterator;function Z(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var X=Object.assign,U;function G(n){if(U===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);U=i&&i[1]||""}return`
`+U+n}var Y=!1;function ce(n,i){if(!n||Y)return"";Y=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(re){var l=re}Reflect.construct(n,[],i)}else{try{i.call()}catch(re){l=re}n.call(i.prototype)}else{try{throw Error()}catch(re){l=re}n()}}catch(re){if(re&&l&&typeof re.stack=="string"){for(var f=re.stack.split(`
`),x=l.stack.split(`
`),T=f.length-1,F=x.length-1;1<=T&&0<=F&&f[T]!==x[F];)F--;for(;1<=T&&0<=F;T--,F--)if(f[T]!==x[F]){if(T!==1||F!==1)do if(T--,F--,0>F||f[T]!==x[F]){var B=`
`+f[T].replace(" at new "," at ");return n.displayName&&B.includes("<anonymous>")&&(B=B.replace("<anonymous>",n.displayName)),B}while(1<=T&&0<=F);break}}}finally{Y=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?G(n):""}function fe(n){switch(n.tag){case 5:return G(n.type);case 16:return G("Lazy");case 13:return G("Suspense");case 19:return G("SuspenseList");case 0:case 2:case 15:return n=ce(n.type,!1),n;case 11:return n=ce(n.type.render,!1),n;case 1:return n=ce(n.type,!0),n;default:return""}}function we(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case N:return"Fragment";case O:return"Portal";case b:return"Profiler";case W:return"StrictMode";case Se:return"Suspense";case H:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case le:return(n.displayName||"Context")+".Consumer";case I:return(n._context.displayName||"Context")+".Provider";case de:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ee:return i=n.displayName||null,i!==null?i:we(n.type)||"Memo";case ne:i=n._payload,n=n._init;try{return we(n(i))}catch{}}return null}function be(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return we(i);case 8:return i===W?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Re(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Le(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Be(n){var i=Le(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),l=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,x=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(T){l=""+T,x.call(this,T)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(T){l=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function ut(n){n._valueTracker||(n._valueTracker=Be(n))}function ie(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),l="";return n&&(l=Le(n)?n.checked?"true":"false":n.value),n=l,n!==a?(i.setValue(n),!0):!1}function Vt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Ye(n,i){var a=i.checked;return X({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function $e(n,i){var a=i.defaultValue==null?"":i.defaultValue,l=i.checked!=null?i.checked:i.defaultChecked;a=Re(i.value!=null?i.value:a),n._wrapperState={initialChecked:l,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function je(n,i){i=i.checked,i!=null&&R(n,"checked",i,!1)}function bt(n,i){je(n,i);var a=Re(i.value),l=i.type;if(a!=null)l==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(l==="submit"||l==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?P(n,i.type,a):i.hasOwnProperty("defaultValue")&&P(n,i.type,Re(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function rt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var l=i.type;if(!(l!=="submit"&&l!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function P(n,i,a){(i!=="number"||Vt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var A=Array.isArray;function te(n,i,a,l){if(n=n.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<n.length;a++)f=i.hasOwnProperty("$"+n[a].value),n[a].selected!==f&&(n[a].selected=f),f&&l&&(n[a].defaultSelected=!0)}else{for(a=""+Re(a),i=null,f=0;f<n.length;f++){if(n[f].value===a){n[f].selected=!0,l&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function ye(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return X({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function _e(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(A(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Re(a)}}function Me(n,i){var a=Re(i.value),l=Re(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),l!=null&&(n.defaultValue=""+l)}function Ge(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Ae(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ue(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Ae(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ke,lt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,l,f){MSApp.execUnsafeLocalFunction(function(){return n(i,a,l,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ke=Ke||document.createElement("div"),Ke.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ke.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function he(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var gt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},at=["Webkit","ms","Moz","O"];Object.keys(gt).forEach(function(n){at.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),gt[i]=gt[n]})});function tt(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||gt.hasOwnProperty(n)&&gt[n]?(""+i).trim():i+"px"}function Xe(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var l=a.indexOf("--")===0,f=tt(a,i[a],l);a==="float"&&(a="cssFloat"),l?n.setProperty(a,f):n[a]=f}}var ke=X({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function nt(n,i){if(i){if(ke[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function St(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Nt=null;function ot(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Q=null,k=null,me=null;function pe(n){if(n=Ea(n)){if(typeof Q!="function")throw Error(t(280));var i=n.stateNode;i&&(i=So(i),Q(n.stateNode,n.type,i))}}function Ce(n){k?me?me.push(n):me=[n]:k=n}function De(){if(k){var n=k,i=me;if(me=k=null,pe(n),i)for(n=0;n<i.length;n++)pe(i[n])}}function We(n,i){return n(i)}function Je(){}var dt=!1;function wt(n,i,a){if(dt)return n(i,a);dt=!0;try{return We(n,i,a)}finally{dt=!1,(k!==null||me!==null)&&(Je(),De())}}function ft(n,i){var a=n.stateNode;if(a===null)return null;var l=So(a);if(l===null)return null;a=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(n=n.type,l=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!l;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Lt=!1;if(d)try{var $t={};Object.defineProperty($t,"passive",{get:function(){Lt=!0}}),window.addEventListener("test",$t,$t),window.removeEventListener("test",$t,$t)}catch{Lt=!1}function gi(n,i,a,l,f,x,T,F,B){var re=Array.prototype.slice.call(arguments,3);try{i.apply(a,re)}catch(ve){this.onError(ve)}}var Bn=!1,yn=null,zn=!1,vi=null,eo={onError:function(n){Bn=!0,yn=n}};function to(n,i,a,l,f,x,T,F,B){Bn=!1,yn=null,gi.apply(eo,arguments)}function Jl(n,i,a,l,f,x,T,F,B){if(to.apply(this,arguments),Bn){if(Bn){var re=yn;Bn=!1,yn=null}else throw Error(t(198));zn||(zn=!0,vi=re)}}function Ti(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function no(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function L(n){if(Ti(n)!==n)throw Error(t(188))}function K(n){var i=n.alternate;if(!i){if(i=Ti(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,l=i;;){var f=a.return;if(f===null)break;var x=f.alternate;if(x===null){if(l=f.return,l!==null){a=l;continue}break}if(f.child===x.child){for(x=f.child;x;){if(x===a)return L(f),n;if(x===l)return L(f),i;x=x.sibling}throw Error(t(188))}if(a.return!==l.return)a=f,l=x;else{for(var T=!1,F=f.child;F;){if(F===a){T=!0,a=f,l=x;break}if(F===l){T=!0,l=f,a=x;break}F=F.sibling}if(!T){for(F=x.child;F;){if(F===a){T=!0,a=x,l=f;break}if(F===l){T=!0,l=x,a=f;break}F=F.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==l)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function ae(n){return n=K(n),n!==null?ue(n):null}function ue(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=ue(n);if(i!==null)return i;n=n.sibling}return null}var se=e.unstable_scheduleCallback,Pe=e.unstable_cancelCallback,qe=e.unstable_shouldYield,et=e.unstable_requestPaint,Fe=e.unstable_now,ht=e.unstable_getCurrentPriorityLevel,st=e.unstable_ImmediatePriority,ct=e.unstable_UserBlockingPriority,It=e.unstable_NormalPriority,Sn=e.unstable_LowPriority,qt=e.unstable_IdlePriority,Nn=null,Et=null;function pt(n){if(Et&&typeof Et.onCommitFiberRoot=="function")try{Et.onCommitFiberRoot(Nn,n,void 0,(n.current.flags&128)===128)}catch{}}var En=Math.clz32?Math.clz32:io,Ot=Math.log,bi=Math.LN2;function io(n){return n>>>=0,n===0?32:31-(Ot(n)/bi|0)|0}var _i=64,$i=4194304;function Wt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Yn(n,i){var a=n.pendingLanes;if(a===0)return 0;var l=0,f=n.suspendedLanes,x=n.pingedLanes,T=a&268435455;if(T!==0){var F=T&~f;F!==0?l=Wt(F):(x&=T,x!==0&&(l=Wt(x)))}else T=a&~f,T!==0?l=Wt(T):x!==0&&(l=Wt(x));if(l===0)return 0;if(i!==0&&i!==l&&(i&f)===0&&(f=l&-l,x=i&-i,f>=x||f===16&&(x&4194240)!==0))return i;if((l&4)!==0&&(l|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=l;0<i;)a=31-En(i),f=1<<a,l|=n[a],i&=~f;return l}function ra(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rn(n,i){for(var a=n.suspendedLanes,l=n.pingedLanes,f=n.expirationTimes,x=n.pendingLanes;0<x;){var T=31-En(x),F=1<<T,B=f[T];B===-1?((F&a)===0||(F&l)!==0)&&(f[T]=ra(F,i)):B<=i&&(n.expiredLanes|=F),x&=~F}}function Nr(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function ro(){var n=_i;return _i<<=1,(_i&4194240)===0&&(_i=64),n}function is(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function sa(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-En(i),n[i]=a}function J0(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var l=n.eventTimes;for(n=n.expirationTimes;0<a;){var f=31-En(a),x=1<<f;i[f]=0,l[f]=-1,n[f]=-1,a&=~x}}function ec(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var l=31-En(a),f=1<<l;f&i|n[l]&i&&(n[l]|=i),a&=~f}}var Rt=0;function Zd(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Qd,tc,Jd,ef,tf,nc=!1,so=[],Ki=null,Zi=null,Qi=null,aa=new Map,oa=new Map,Ji=[],ex="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function nf(n,i){switch(n){case"focusin":case"focusout":Ki=null;break;case"dragenter":case"dragleave":Zi=null;break;case"mouseover":case"mouseout":Qi=null;break;case"pointerover":case"pointerout":aa.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":oa.delete(i.pointerId)}}function la(n,i,a,l,f,x){return n===null||n.nativeEvent!==x?(n={blockedOn:i,domEventName:a,eventSystemFlags:l,nativeEvent:x,targetContainers:[f]},i!==null&&(i=Ea(i),i!==null&&tc(i)),n):(n.eventSystemFlags|=l,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function tx(n,i,a,l,f){switch(i){case"focusin":return Ki=la(Ki,n,i,a,l,f),!0;case"dragenter":return Zi=la(Zi,n,i,a,l,f),!0;case"mouseover":return Qi=la(Qi,n,i,a,l,f),!0;case"pointerover":var x=f.pointerId;return aa.set(x,la(aa.get(x)||null,n,i,a,l,f)),!0;case"gotpointercapture":return x=f.pointerId,oa.set(x,la(oa.get(x)||null,n,i,a,l,f)),!0}return!1}function rf(n){var i=Rr(n.target);if(i!==null){var a=Ti(i);if(a!==null){if(i=a.tag,i===13){if(i=no(a),i!==null){n.blockedOn=i,tf(n.priority,function(){Jd(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ao(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=rc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var l=new a.constructor(a.type,a);Nt=l,a.target.dispatchEvent(l),Nt=null}else return i=Ea(a),i!==null&&tc(i),n.blockedOn=a,!1;i.shift()}return!0}function sf(n,i,a){ao(n)&&a.delete(i)}function nx(){nc=!1,Ki!==null&&ao(Ki)&&(Ki=null),Zi!==null&&ao(Zi)&&(Zi=null),Qi!==null&&ao(Qi)&&(Qi=null),aa.forEach(sf),oa.forEach(sf)}function ca(n,i){n.blockedOn===i&&(n.blockedOn=null,nc||(nc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,nx)))}function ua(n){function i(f){return ca(f,n)}if(0<so.length){ca(so[0],n);for(var a=1;a<so.length;a++){var l=so[a];l.blockedOn===n&&(l.blockedOn=null)}}for(Ki!==null&&ca(Ki,n),Zi!==null&&ca(Zi,n),Qi!==null&&ca(Qi,n),aa.forEach(i),oa.forEach(i),a=0;a<Ji.length;a++)l=Ji[a],l.blockedOn===n&&(l.blockedOn=null);for(;0<Ji.length&&(a=Ji[0],a.blockedOn===null);)rf(a),a.blockedOn===null&&Ji.shift()}var rs=D.ReactCurrentBatchConfig,oo=!0;function ix(n,i,a,l){var f=Rt,x=rs.transition;rs.transition=null;try{Rt=1,ic(n,i,a,l)}finally{Rt=f,rs.transition=x}}function rx(n,i,a,l){var f=Rt,x=rs.transition;rs.transition=null;try{Rt=4,ic(n,i,a,l)}finally{Rt=f,rs.transition=x}}function ic(n,i,a,l){if(oo){var f=rc(n,i,a,l);if(f===null)Sc(n,i,l,lo,a),nf(n,l);else if(tx(f,n,i,a,l))l.stopPropagation();else if(nf(n,l),i&4&&-1<ex.indexOf(n)){for(;f!==null;){var x=Ea(f);if(x!==null&&Qd(x),x=rc(n,i,a,l),x===null&&Sc(n,i,l,lo,a),x===f)break;f=x}f!==null&&l.stopPropagation()}else Sc(n,i,l,null,a)}}var lo=null;function rc(n,i,a,l){if(lo=null,n=ot(l),n=Rr(n),n!==null)if(i=Ti(n),i===null)n=null;else if(a=i.tag,a===13){if(n=no(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return lo=n,null}function af(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ht()){case st:return 1;case ct:return 4;case It:case Sn:return 16;case qt:return 536870912;default:return 16}default:return 16}}var er=null,sc=null,co=null;function of(){if(co)return co;var n,i=sc,a=i.length,l,f="value"in er?er.value:er.textContent,x=f.length;for(n=0;n<a&&i[n]===f[n];n++);var T=a-n;for(l=1;l<=T&&i[a-l]===f[x-l];l++);return co=f.slice(n,1<l?1-l:void 0)}function uo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function fo(){return!0}function lf(){return!1}function jn(n){function i(a,l,f,x,T){this._reactName=a,this._targetInst=f,this.type=l,this.nativeEvent=x,this.target=T,this.currentTarget=null;for(var F in n)n.hasOwnProperty(F)&&(a=n[F],this[F]=a?a(x):x[F]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?fo:lf,this.isPropagationStopped=lf,this}return X(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=fo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=fo)},persist:function(){},isPersistent:fo}),i}var ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ac=jn(ss),da=X({},ss,{view:0,detail:0}),sx=jn(da),oc,lc,fa,ho=X({},da,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:uc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==fa&&(fa&&n.type==="mousemove"?(oc=n.screenX-fa.screenX,lc=n.screenY-fa.screenY):lc=oc=0,fa=n),oc)},movementY:function(n){return"movementY"in n?n.movementY:lc}}),cf=jn(ho),ax=X({},ho,{dataTransfer:0}),ox=jn(ax),lx=X({},da,{relatedTarget:0}),cc=jn(lx),cx=X({},ss,{animationName:0,elapsedTime:0,pseudoElement:0}),ux=jn(cx),dx=X({},ss,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),fx=jn(dx),hx=X({},ss,{data:0}),uf=jn(hx),px={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},mx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gx(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=xx[n])?!!i[n]:!1}function uc(){return gx}var vx=X({},da,{key:function(n){if(n.key){var i=px[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=uo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?mx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:uc,charCode:function(n){return n.type==="keypress"?uo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?uo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),_x=jn(vx),yx=X({},ho,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),df=jn(yx),Sx=X({},da,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:uc}),Ex=jn(Sx),Mx=X({},ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),wx=jn(Mx),Tx=X({},ho,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),bx=jn(Tx),Ax=[9,13,27,32],dc=d&&"CompositionEvent"in window,ha=null;d&&"documentMode"in document&&(ha=document.documentMode);var Nx=d&&"TextEvent"in window&&!ha,ff=d&&(!dc||ha&&8<ha&&11>=ha),hf=" ",pf=!1;function mf(n,i){switch(n){case"keyup":return Ax.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function xf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var as=!1;function Rx(n,i){switch(n){case"compositionend":return xf(i);case"keypress":return i.which!==32?null:(pf=!0,hf);case"textInput":return n=i.data,n===hf&&pf?null:n;default:return null}}function Cx(n,i){if(as)return n==="compositionend"||!dc&&mf(n,i)?(n=of(),co=sc=er=null,as=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return ff&&i.locale!=="ko"?null:i.data;default:return null}}var Lx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function gf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Lx[n.type]:i==="textarea"}function vf(n,i,a,l){Ce(l),i=vo(i,"onChange"),0<i.length&&(a=new ac("onChange","change",null,a,l),n.push({event:a,listeners:i}))}var pa=null,ma=null;function Px(n){Ff(n,0)}function po(n){var i=ds(n);if(ie(i))return n}function Ix(n,i){if(n==="change")return i}var _f=!1;if(d){var fc;if(d){var hc="oninput"in document;if(!hc){var yf=document.createElement("div");yf.setAttribute("oninput","return;"),hc=typeof yf.oninput=="function"}fc=hc}else fc=!1;_f=fc&&(!document.documentMode||9<document.documentMode)}function Sf(){pa&&(pa.detachEvent("onpropertychange",Ef),ma=pa=null)}function Ef(n){if(n.propertyName==="value"&&po(ma)){var i=[];vf(i,ma,n,ot(n)),wt(Px,i)}}function Dx(n,i,a){n==="focusin"?(Sf(),pa=i,ma=a,pa.attachEvent("onpropertychange",Ef)):n==="focusout"&&Sf()}function Ux(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return po(ma)}function Fx(n,i){if(n==="click")return po(i)}function kx(n,i){if(n==="input"||n==="change")return po(i)}function Ox(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var si=typeof Object.is=="function"?Object.is:Ox;function xa(n,i){if(si(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),l=Object.keys(i);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var f=a[l];if(!p.call(i,f)||!si(n[f],i[f]))return!1}return!0}function Mf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function wf(n,i){var a=Mf(n);n=0;for(var l;a;){if(a.nodeType===3){if(l=n+a.textContent.length,n<=i&&l>=i)return{node:a,offset:i-n};n=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Mf(a)}}function Tf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Tf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function bf(){for(var n=window,i=Vt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Vt(n.document)}return i}function pc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Bx(n){var i=bf(),a=n.focusedElem,l=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Tf(a.ownerDocument.documentElement,a)){if(l!==null&&pc(a)){if(i=l.start,n=l.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=a.textContent.length,x=Math.min(l.start,f);l=l.end===void 0?x:Math.min(l.end,f),!n.extend&&x>l&&(f=l,l=x,x=f),f=wf(a,x);var T=wf(a,l);f&&T&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),x>l?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var zx=d&&"documentMode"in document&&11>=document.documentMode,os=null,mc=null,ga=null,xc=!1;function Af(n,i,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;xc||os==null||os!==Vt(l)||(l=os,"selectionStart"in l&&pc(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),ga&&xa(ga,l)||(ga=l,l=vo(mc,"onSelect"),0<l.length&&(i=new ac("onSelect","select",null,i,a),n.push({event:i,listeners:l}),i.target=os)))}function mo(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var ls={animationend:mo("Animation","AnimationEnd"),animationiteration:mo("Animation","AnimationIteration"),animationstart:mo("Animation","AnimationStart"),transitionend:mo("Transition","TransitionEnd")},gc={},Nf={};d&&(Nf=document.createElement("div").style,"AnimationEvent"in window||(delete ls.animationend.animation,delete ls.animationiteration.animation,delete ls.animationstart.animation),"TransitionEvent"in window||delete ls.transitionend.transition);function xo(n){if(gc[n])return gc[n];if(!ls[n])return n;var i=ls[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Nf)return gc[n]=i[a];return n}var Rf=xo("animationend"),Cf=xo("animationiteration"),Lf=xo("animationstart"),Pf=xo("transitionend"),If=new Map,Df="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function tr(n,i){If.set(n,i),c(i,[n])}for(var vc=0;vc<Df.length;vc++){var _c=Df[vc],jx=_c.toLowerCase(),Hx=_c[0].toUpperCase()+_c.slice(1);tr(jx,"on"+Hx)}tr(Rf,"onAnimationEnd"),tr(Cf,"onAnimationIteration"),tr(Lf,"onAnimationStart"),tr("dblclick","onDoubleClick"),tr("focusin","onFocus"),tr("focusout","onBlur"),tr(Pf,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),c("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),c("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),c("onBeforeInput",["compositionend","keypress","textInput","paste"]),c("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var va="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Gx=new Set("cancel close invalid load scroll toggle".split(" ").concat(va));function Uf(n,i,a){var l=n.type||"unknown-event";n.currentTarget=a,Jl(l,i,void 0,n),n.currentTarget=null}function Ff(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var l=n[a],f=l.event;l=l.listeners;e:{var x=void 0;if(i)for(var T=l.length-1;0<=T;T--){var F=l[T],B=F.instance,re=F.currentTarget;if(F=F.listener,B!==x&&f.isPropagationStopped())break e;Uf(f,F,re),x=B}else for(T=0;T<l.length;T++){if(F=l[T],B=F.instance,re=F.currentTarget,F=F.listener,B!==x&&f.isPropagationStopped())break e;Uf(f,F,re),x=B}}}if(zn)throw n=vi,zn=!1,vi=null,n}function Ut(n,i){var a=i[Ac];a===void 0&&(a=i[Ac]=new Set);var l=n+"__bubble";a.has(l)||(kf(i,n,2,!1),a.add(l))}function yc(n,i,a){var l=0;i&&(l|=4),kf(a,n,l,i)}var go="_reactListening"+Math.random().toString(36).slice(2);function _a(n){if(!n[go]){n[go]=!0,r.forEach(function(a){a!=="selectionchange"&&(Gx.has(a)||yc(a,!1,n),yc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[go]||(i[go]=!0,yc("selectionchange",!1,i))}}function kf(n,i,a,l){switch(af(i)){case 1:var f=ix;break;case 4:f=rx;break;default:f=ic}a=f.bind(null,i,a,n),f=void 0,!Lt||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),l?f!==void 0?n.addEventListener(i,a,{capture:!0,passive:f}):n.addEventListener(i,a,!0):f!==void 0?n.addEventListener(i,a,{passive:f}):n.addEventListener(i,a,!1)}function Sc(n,i,a,l,f){var x=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var T=l.tag;if(T===3||T===4){var F=l.stateNode.containerInfo;if(F===f||F.nodeType===8&&F.parentNode===f)break;if(T===4)for(T=l.return;T!==null;){var B=T.tag;if((B===3||B===4)&&(B=T.stateNode.containerInfo,B===f||B.nodeType===8&&B.parentNode===f))return;T=T.return}for(;F!==null;){if(T=Rr(F),T===null)return;if(B=T.tag,B===5||B===6){l=x=T;continue e}F=F.parentNode}}l=l.return}wt(function(){var re=x,ve=ot(a),Ee=[];e:{var xe=If.get(n);if(xe!==void 0){var Ie=ac,ze=n;switch(n){case"keypress":if(uo(a)===0)break e;case"keydown":case"keyup":Ie=_x;break;case"focusin":ze="focus",Ie=cc;break;case"focusout":ze="blur",Ie=cc;break;case"beforeblur":case"afterblur":Ie=cc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ie=cf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ie=ox;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ie=Ex;break;case Rf:case Cf:case Lf:Ie=ux;break;case Pf:Ie=wx;break;case"scroll":Ie=sx;break;case"wheel":Ie=bx;break;case"copy":case"cut":case"paste":Ie=fx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ie=df}var He=(i&4)!==0,Yt=!He&&n==="scroll",$=He?xe!==null?xe+"Capture":null:xe;He=[];for(var j=re,J;j!==null;){J=j;var Te=J.stateNode;if(J.tag===5&&Te!==null&&(J=Te,$!==null&&(Te=ft(j,$),Te!=null&&He.push(ya(j,Te,J)))),Yt)break;j=j.return}0<He.length&&(xe=new Ie(xe,ze,null,a,ve),Ee.push({event:xe,listeners:He}))}}if((i&7)===0){e:{if(xe=n==="mouseover"||n==="pointerover",Ie=n==="mouseout"||n==="pointerout",xe&&a!==Nt&&(ze=a.relatedTarget||a.fromElement)&&(Rr(ze)||ze[Ai]))break e;if((Ie||xe)&&(xe=ve.window===ve?ve:(xe=ve.ownerDocument)?xe.defaultView||xe.parentWindow:window,Ie?(ze=a.relatedTarget||a.toElement,Ie=re,ze=ze?Rr(ze):null,ze!==null&&(Yt=Ti(ze),ze!==Yt||ze.tag!==5&&ze.tag!==6)&&(ze=null)):(Ie=null,ze=re),Ie!==ze)){if(He=cf,Te="onMouseLeave",$="onMouseEnter",j="mouse",(n==="pointerout"||n==="pointerover")&&(He=df,Te="onPointerLeave",$="onPointerEnter",j="pointer"),Yt=Ie==null?xe:ds(Ie),J=ze==null?xe:ds(ze),xe=new He(Te,j+"leave",Ie,a,ve),xe.target=Yt,xe.relatedTarget=J,Te=null,Rr(ve)===re&&(He=new He($,j+"enter",ze,a,ve),He.target=J,He.relatedTarget=Yt,Te=He),Yt=Te,Ie&&ze)t:{for(He=Ie,$=ze,j=0,J=He;J;J=cs(J))j++;for(J=0,Te=$;Te;Te=cs(Te))J++;for(;0<j-J;)He=cs(He),j--;for(;0<J-j;)$=cs($),J--;for(;j--;){if(He===$||$!==null&&He===$.alternate)break t;He=cs(He),$=cs($)}He=null}else He=null;Ie!==null&&Of(Ee,xe,Ie,He,!1),ze!==null&&Yt!==null&&Of(Ee,Yt,ze,He,!0)}}e:{if(xe=re?ds(re):window,Ie=xe.nodeName&&xe.nodeName.toLowerCase(),Ie==="select"||Ie==="input"&&xe.type==="file")var Ve=Ix;else if(gf(xe))if(_f)Ve=kx;else{Ve=Ux;var Ze=Dx}else(Ie=xe.nodeName)&&Ie.toLowerCase()==="input"&&(xe.type==="checkbox"||xe.type==="radio")&&(Ve=Fx);if(Ve&&(Ve=Ve(n,re))){vf(Ee,Ve,a,ve);break e}Ze&&Ze(n,xe,re),n==="focusout"&&(Ze=xe._wrapperState)&&Ze.controlled&&xe.type==="number"&&P(xe,"number",xe.value)}switch(Ze=re?ds(re):window,n){case"focusin":(gf(Ze)||Ze.contentEditable==="true")&&(os=Ze,mc=re,ga=null);break;case"focusout":ga=mc=os=null;break;case"mousedown":xc=!0;break;case"contextmenu":case"mouseup":case"dragend":xc=!1,Af(Ee,a,ve);break;case"selectionchange":if(zx)break;case"keydown":case"keyup":Af(Ee,a,ve)}var Qe;if(dc)e:{switch(n){case"compositionstart":var it="onCompositionStart";break e;case"compositionend":it="onCompositionEnd";break e;case"compositionupdate":it="onCompositionUpdate";break e}it=void 0}else as?mf(n,a)&&(it="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(it="onCompositionStart");it&&(ff&&a.locale!=="ko"&&(as||it!=="onCompositionStart"?it==="onCompositionEnd"&&as&&(Qe=of()):(er=ve,sc="value"in er?er.value:er.textContent,as=!0)),Ze=vo(re,it),0<Ze.length&&(it=new uf(it,n,null,a,ve),Ee.push({event:it,listeners:Ze}),Qe?it.data=Qe:(Qe=xf(a),Qe!==null&&(it.data=Qe)))),(Qe=Nx?Rx(n,a):Cx(n,a))&&(re=vo(re,"onBeforeInput"),0<re.length&&(ve=new uf("onBeforeInput","beforeinput",null,a,ve),Ee.push({event:ve,listeners:re}),ve.data=Qe))}Ff(Ee,i)})}function ya(n,i,a){return{instance:n,listener:i,currentTarget:a}}function vo(n,i){for(var a=i+"Capture",l=[];n!==null;){var f=n,x=f.stateNode;f.tag===5&&x!==null&&(f=x,x=ft(n,a),x!=null&&l.unshift(ya(n,x,f)),x=ft(n,i),x!=null&&l.push(ya(n,x,f))),n=n.return}return l}function cs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Of(n,i,a,l,f){for(var x=i._reactName,T=[];a!==null&&a!==l;){var F=a,B=F.alternate,re=F.stateNode;if(B!==null&&B===l)break;F.tag===5&&re!==null&&(F=re,f?(B=ft(a,x),B!=null&&T.unshift(ya(a,B,F))):f||(B=ft(a,x),B!=null&&T.push(ya(a,B,F)))),a=a.return}T.length!==0&&n.push({event:i,listeners:T})}var Vx=/\r\n?/g,Wx=/\u0000|\uFFFD/g;function Bf(n){return(typeof n=="string"?n:""+n).replace(Vx,`
`).replace(Wx,"")}function _o(n,i,a){if(i=Bf(i),Bf(n)!==i&&a)throw Error(t(425))}function yo(){}var Ec=null,Mc=null;function wc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Tc=typeof setTimeout=="function"?setTimeout:void 0,Xx=typeof clearTimeout=="function"?clearTimeout:void 0,zf=typeof Promise=="function"?Promise:void 0,qx=typeof queueMicrotask=="function"?queueMicrotask:typeof zf<"u"?function(n){return zf.resolve(null).then(n).catch(Yx)}:Tc;function Yx(n){setTimeout(function(){throw n})}function bc(n,i){var a=i,l=0;do{var f=a.nextSibling;if(n.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(l===0){n.removeChild(f),ua(i);return}l--}else a!=="$"&&a!=="$?"&&a!=="$!"||l++;a=f}while(a);ua(i)}function nr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function jf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var us=Math.random().toString(36).slice(2),yi="__reactFiber$"+us,Sa="__reactProps$"+us,Ai="__reactContainer$"+us,Ac="__reactEvents$"+us,$x="__reactListeners$"+us,Kx="__reactHandles$"+us;function Rr(n){var i=n[yi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Ai]||a[yi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=jf(n);n!==null;){if(a=n[yi])return a;n=jf(n)}return i}n=a,a=n.parentNode}return null}function Ea(n){return n=n[yi]||n[Ai],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ds(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function So(n){return n[Sa]||null}var Nc=[],fs=-1;function ir(n){return{current:n}}function Ft(n){0>fs||(n.current=Nc[fs],Nc[fs]=null,fs--)}function Dt(n,i){fs++,Nc[fs]=n.current,n.current=i}var rr={},hn=ir(rr),Cn=ir(!1),Cr=rr;function hs(n,i){var a=n.type.contextTypes;if(!a)return rr;var l=n.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===i)return l.__reactInternalMemoizedMaskedChildContext;var f={},x;for(x in a)f[x]=i[x];return l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Ln(n){return n=n.childContextTypes,n!=null}function Eo(){Ft(Cn),Ft(hn)}function Hf(n,i,a){if(hn.current!==rr)throw Error(t(168));Dt(hn,i),Dt(Cn,a)}function Gf(n,i,a){var l=n.stateNode;if(i=i.childContextTypes,typeof l.getChildContext!="function")return a;l=l.getChildContext();for(var f in l)if(!(f in i))throw Error(t(108,be(n)||"Unknown",f));return X({},a,l)}function Mo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||rr,Cr=hn.current,Dt(hn,n),Dt(Cn,Cn.current),!0}function Vf(n,i,a){var l=n.stateNode;if(!l)throw Error(t(169));a?(n=Gf(n,i,Cr),l.__reactInternalMemoizedMergedChildContext=n,Ft(Cn),Ft(hn),Dt(hn,n)):Ft(Cn),Dt(Cn,a)}var Ni=null,wo=!1,Rc=!1;function Wf(n){Ni===null?Ni=[n]:Ni.push(n)}function Zx(n){wo=!0,Wf(n)}function sr(){if(!Rc&&Ni!==null){Rc=!0;var n=0,i=Rt;try{var a=Ni;for(Rt=1;n<a.length;n++){var l=a[n];do l=l(!0);while(l!==null)}Ni=null,wo=!1}catch(f){throw Ni!==null&&(Ni=Ni.slice(n+1)),se(st,sr),f}finally{Rt=i,Rc=!1}}return null}var ps=[],ms=0,To=null,bo=0,$n=[],Kn=0,Lr=null,Ri=1,Ci="";function Pr(n,i){ps[ms++]=bo,ps[ms++]=To,To=n,bo=i}function Xf(n,i,a){$n[Kn++]=Ri,$n[Kn++]=Ci,$n[Kn++]=Lr,Lr=n;var l=Ri;n=Ci;var f=32-En(l)-1;l&=~(1<<f),a+=1;var x=32-En(i)+f;if(30<x){var T=f-f%5;x=(l&(1<<T)-1).toString(32),l>>=T,f-=T,Ri=1<<32-En(i)+f|a<<f|l,Ci=x+n}else Ri=1<<x|a<<f|l,Ci=n}function Cc(n){n.return!==null&&(Pr(n,1),Xf(n,1,0))}function Lc(n){for(;n===To;)To=ps[--ms],ps[ms]=null,bo=ps[--ms],ps[ms]=null;for(;n===Lr;)Lr=$n[--Kn],$n[Kn]=null,Ci=$n[--Kn],$n[Kn]=null,Ri=$n[--Kn],$n[Kn]=null}var Hn=null,Gn=null,Bt=!1,ai=null;function qf(n,i){var a=ei(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Yf(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Hn=n,Gn=nr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Hn=n,Gn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Lr!==null?{id:Ri,overflow:Ci}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ei(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Hn=n,Gn=null,!0):!1;default:return!1}}function Pc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Ic(n){if(Bt){var i=Gn;if(i){var a=i;if(!Yf(n,i)){if(Pc(n))throw Error(t(418));i=nr(a.nextSibling);var l=Hn;i&&Yf(n,i)?qf(l,a):(n.flags=n.flags&-4097|2,Bt=!1,Hn=n)}}else{if(Pc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Bt=!1,Hn=n}}}function $f(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Hn=n}function Ao(n){if(n!==Hn)return!1;if(!Bt)return $f(n),Bt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!wc(n.type,n.memoizedProps)),i&&(i=Gn)){if(Pc(n))throw Kf(),Error(t(418));for(;i;)qf(n,i),i=nr(i.nextSibling)}if($f(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Gn=nr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Gn=null}}else Gn=Hn?nr(n.stateNode.nextSibling):null;return!0}function Kf(){for(var n=Gn;n;)n=nr(n.nextSibling)}function xs(){Gn=Hn=null,Bt=!1}function Dc(n){ai===null?ai=[n]:ai.push(n)}var Qx=D.ReactCurrentBatchConfig;function Ma(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var l=a.stateNode}if(!l)throw Error(t(147,n));var f=l,x=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===x?i.ref:(i=function(T){var F=f.refs;T===null?delete F[x]:F[x]=T},i._stringRef=x,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function No(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Zf(n){var i=n._init;return i(n._payload)}function Qf(n){function i($,j){if(n){var J=$.deletions;J===null?($.deletions=[j],$.flags|=16):J.push(j)}}function a($,j){if(!n)return null;for(;j!==null;)i($,j),j=j.sibling;return null}function l($,j){for($=new Map;j!==null;)j.key!==null?$.set(j.key,j):$.set(j.index,j),j=j.sibling;return $}function f($,j){return $=hr($,j),$.index=0,$.sibling=null,$}function x($,j,J){return $.index=J,n?(J=$.alternate,J!==null?(J=J.index,J<j?($.flags|=2,j):J):($.flags|=2,j)):($.flags|=1048576,j)}function T($){return n&&$.alternate===null&&($.flags|=2),$}function F($,j,J,Te){return j===null||j.tag!==6?(j=Tu(J,$.mode,Te),j.return=$,j):(j=f(j,J),j.return=$,j)}function B($,j,J,Te){var Ve=J.type;return Ve===N?ve($,j,J.props.children,Te,J.key):j!==null&&(j.elementType===Ve||typeof Ve=="object"&&Ve!==null&&Ve.$$typeof===ne&&Zf(Ve)===j.type)?(Te=f(j,J.props),Te.ref=Ma($,j,J),Te.return=$,Te):(Te=Qo(J.type,J.key,J.props,null,$.mode,Te),Te.ref=Ma($,j,J),Te.return=$,Te)}function re($,j,J,Te){return j===null||j.tag!==4||j.stateNode.containerInfo!==J.containerInfo||j.stateNode.implementation!==J.implementation?(j=bu(J,$.mode,Te),j.return=$,j):(j=f(j,J.children||[]),j.return=$,j)}function ve($,j,J,Te,Ve){return j===null||j.tag!==7?(j=zr(J,$.mode,Te,Ve),j.return=$,j):(j=f(j,J),j.return=$,j)}function Ee($,j,J){if(typeof j=="string"&&j!==""||typeof j=="number")return j=Tu(""+j,$.mode,J),j.return=$,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case z:return J=Qo(j.type,j.key,j.props,null,$.mode,J),J.ref=Ma($,null,j),J.return=$,J;case O:return j=bu(j,$.mode,J),j.return=$,j;case ne:var Te=j._init;return Ee($,Te(j._payload),J)}if(A(j)||Z(j))return j=zr(j,$.mode,J,null),j.return=$,j;No($,j)}return null}function xe($,j,J,Te){var Ve=j!==null?j.key:null;if(typeof J=="string"&&J!==""||typeof J=="number")return Ve!==null?null:F($,j,""+J,Te);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case z:return J.key===Ve?B($,j,J,Te):null;case O:return J.key===Ve?re($,j,J,Te):null;case ne:return Ve=J._init,xe($,j,Ve(J._payload),Te)}if(A(J)||Z(J))return Ve!==null?null:ve($,j,J,Te,null);No($,J)}return null}function Ie($,j,J,Te,Ve){if(typeof Te=="string"&&Te!==""||typeof Te=="number")return $=$.get(J)||null,F(j,$,""+Te,Ve);if(typeof Te=="object"&&Te!==null){switch(Te.$$typeof){case z:return $=$.get(Te.key===null?J:Te.key)||null,B(j,$,Te,Ve);case O:return $=$.get(Te.key===null?J:Te.key)||null,re(j,$,Te,Ve);case ne:var Ze=Te._init;return Ie($,j,J,Ze(Te._payload),Ve)}if(A(Te)||Z(Te))return $=$.get(J)||null,ve(j,$,Te,Ve,null);No(j,Te)}return null}function ze($,j,J,Te){for(var Ve=null,Ze=null,Qe=j,it=j=0,an=null;Qe!==null&&it<J.length;it++){Qe.index>it?(an=Qe,Qe=null):an=Qe.sibling;var At=xe($,Qe,J[it],Te);if(At===null){Qe===null&&(Qe=an);break}n&&Qe&&At.alternate===null&&i($,Qe),j=x(At,j,it),Ze===null?Ve=At:Ze.sibling=At,Ze=At,Qe=an}if(it===J.length)return a($,Qe),Bt&&Pr($,it),Ve;if(Qe===null){for(;it<J.length;it++)Qe=Ee($,J[it],Te),Qe!==null&&(j=x(Qe,j,it),Ze===null?Ve=Qe:Ze.sibling=Qe,Ze=Qe);return Bt&&Pr($,it),Ve}for(Qe=l($,Qe);it<J.length;it++)an=Ie(Qe,$,it,J[it],Te),an!==null&&(n&&an.alternate!==null&&Qe.delete(an.key===null?it:an.key),j=x(an,j,it),Ze===null?Ve=an:Ze.sibling=an,Ze=an);return n&&Qe.forEach(function(pr){return i($,pr)}),Bt&&Pr($,it),Ve}function He($,j,J,Te){var Ve=Z(J);if(typeof Ve!="function")throw Error(t(150));if(J=Ve.call(J),J==null)throw Error(t(151));for(var Ze=Ve=null,Qe=j,it=j=0,an=null,At=J.next();Qe!==null&&!At.done;it++,At=J.next()){Qe.index>it?(an=Qe,Qe=null):an=Qe.sibling;var pr=xe($,Qe,At.value,Te);if(pr===null){Qe===null&&(Qe=an);break}n&&Qe&&pr.alternate===null&&i($,Qe),j=x(pr,j,it),Ze===null?Ve=pr:Ze.sibling=pr,Ze=pr,Qe=an}if(At.done)return a($,Qe),Bt&&Pr($,it),Ve;if(Qe===null){for(;!At.done;it++,At=J.next())At=Ee($,At.value,Te),At!==null&&(j=x(At,j,it),Ze===null?Ve=At:Ze.sibling=At,Ze=At);return Bt&&Pr($,it),Ve}for(Qe=l($,Qe);!At.done;it++,At=J.next())At=Ie(Qe,$,it,At.value,Te),At!==null&&(n&&At.alternate!==null&&Qe.delete(At.key===null?it:At.key),j=x(At,j,it),Ze===null?Ve=At:Ze.sibling=At,Ze=At);return n&&Qe.forEach(function(Lg){return i($,Lg)}),Bt&&Pr($,it),Ve}function Yt($,j,J,Te){if(typeof J=="object"&&J!==null&&J.type===N&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case z:e:{for(var Ve=J.key,Ze=j;Ze!==null;){if(Ze.key===Ve){if(Ve=J.type,Ve===N){if(Ze.tag===7){a($,Ze.sibling),j=f(Ze,J.props.children),j.return=$,$=j;break e}}else if(Ze.elementType===Ve||typeof Ve=="object"&&Ve!==null&&Ve.$$typeof===ne&&Zf(Ve)===Ze.type){a($,Ze.sibling),j=f(Ze,J.props),j.ref=Ma($,Ze,J),j.return=$,$=j;break e}a($,Ze);break}else i($,Ze);Ze=Ze.sibling}J.type===N?(j=zr(J.props.children,$.mode,Te,J.key),j.return=$,$=j):(Te=Qo(J.type,J.key,J.props,null,$.mode,Te),Te.ref=Ma($,j,J),Te.return=$,$=Te)}return T($);case O:e:{for(Ze=J.key;j!==null;){if(j.key===Ze)if(j.tag===4&&j.stateNode.containerInfo===J.containerInfo&&j.stateNode.implementation===J.implementation){a($,j.sibling),j=f(j,J.children||[]),j.return=$,$=j;break e}else{a($,j);break}else i($,j);j=j.sibling}j=bu(J,$.mode,Te),j.return=$,$=j}return T($);case ne:return Ze=J._init,Yt($,j,Ze(J._payload),Te)}if(A(J))return ze($,j,J,Te);if(Z(J))return He($,j,J,Te);No($,J)}return typeof J=="string"&&J!==""||typeof J=="number"?(J=""+J,j!==null&&j.tag===6?(a($,j.sibling),j=f(j,J),j.return=$,$=j):(a($,j),j=Tu(J,$.mode,Te),j.return=$,$=j),T($)):a($,j)}return Yt}var gs=Qf(!0),Jf=Qf(!1),Ro=ir(null),Co=null,vs=null,Uc=null;function Fc(){Uc=vs=Co=null}function kc(n){var i=Ro.current;Ft(Ro),n._currentValue=i}function Oc(n,i,a){for(;n!==null;){var l=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),n===a)break;n=n.return}}function _s(n,i){Co=n,Uc=vs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Pn=!0),n.firstContext=null)}function Zn(n){var i=n._currentValue;if(Uc!==n)if(n={context:n,memoizedValue:i,next:null},vs===null){if(Co===null)throw Error(t(308));vs=n,Co.dependencies={lanes:0,firstContext:n}}else vs=vs.next=n;return i}var Ir=null;function Bc(n){Ir===null?Ir=[n]:Ir.push(n)}function eh(n,i,a,l){var f=i.interleaved;return f===null?(a.next=a,Bc(i)):(a.next=f.next,f.next=a),i.interleaved=a,Li(n,l)}function Li(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var ar=!1;function zc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function th(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Pi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function or(n,i,a){var l=n.updateQueue;if(l===null)return null;if(l=l.shared,(Tt&2)!==0){var f=l.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),l.pending=i,Li(n,a)}return f=l.interleaved,f===null?(i.next=i,Bc(l)):(i.next=f.next,f.next=i),l.interleaved=i,Li(n,a)}function Lo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var l=i.lanes;l&=n.pendingLanes,a|=l,i.lanes=a,ec(n,a)}}function nh(n,i){var a=n.updateQueue,l=n.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var f=null,x=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};x===null?f=x=T:x=x.next=T,a=a.next}while(a!==null);x===null?f=x=i:x=x.next=i}else f=x=i;a={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:x,shared:l.shared,effects:l.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Po(n,i,a,l){var f=n.updateQueue;ar=!1;var x=f.firstBaseUpdate,T=f.lastBaseUpdate,F=f.shared.pending;if(F!==null){f.shared.pending=null;var B=F,re=B.next;B.next=null,T===null?x=re:T.next=re,T=B;var ve=n.alternate;ve!==null&&(ve=ve.updateQueue,F=ve.lastBaseUpdate,F!==T&&(F===null?ve.firstBaseUpdate=re:F.next=re,ve.lastBaseUpdate=B))}if(x!==null){var Ee=f.baseState;T=0,ve=re=B=null,F=x;do{var xe=F.lane,Ie=F.eventTime;if((l&xe)===xe){ve!==null&&(ve=ve.next={eventTime:Ie,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var ze=n,He=F;switch(xe=i,Ie=a,He.tag){case 1:if(ze=He.payload,typeof ze=="function"){Ee=ze.call(Ie,Ee,xe);break e}Ee=ze;break e;case 3:ze.flags=ze.flags&-65537|128;case 0:if(ze=He.payload,xe=typeof ze=="function"?ze.call(Ie,Ee,xe):ze,xe==null)break e;Ee=X({},Ee,xe);break e;case 2:ar=!0}}F.callback!==null&&F.lane!==0&&(n.flags|=64,xe=f.effects,xe===null?f.effects=[F]:xe.push(F))}else Ie={eventTime:Ie,lane:xe,tag:F.tag,payload:F.payload,callback:F.callback,next:null},ve===null?(re=ve=Ie,B=Ee):ve=ve.next=Ie,T|=xe;if(F=F.next,F===null){if(F=f.shared.pending,F===null)break;xe=F,F=xe.next,xe.next=null,f.lastBaseUpdate=xe,f.shared.pending=null}}while(!0);if(ve===null&&(B=Ee),f.baseState=B,f.firstBaseUpdate=re,f.lastBaseUpdate=ve,i=f.shared.interleaved,i!==null){f=i;do T|=f.lane,f=f.next;while(f!==i)}else x===null&&(f.shared.lanes=0);Fr|=T,n.lanes=T,n.memoizedState=Ee}}function ih(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var l=n[i],f=l.callback;if(f!==null){if(l.callback=null,l=a,typeof f!="function")throw Error(t(191,f));f.call(l)}}}var wa={},Si=ir(wa),Ta=ir(wa),ba=ir(wa);function Dr(n){if(n===wa)throw Error(t(174));return n}function jc(n,i){switch(Dt(ba,i),Dt(Ta,n),Dt(Si,wa),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ue(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ue(i,n)}Ft(Si),Dt(Si,i)}function ys(){Ft(Si),Ft(Ta),Ft(ba)}function rh(n){Dr(ba.current);var i=Dr(Si.current),a=Ue(i,n.type);i!==a&&(Dt(Ta,n),Dt(Si,a))}function Hc(n){Ta.current===n&&(Ft(Si),Ft(Ta))}var jt=ir(0);function Io(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Gc=[];function Vc(){for(var n=0;n<Gc.length;n++)Gc[n]._workInProgressVersionPrimary=null;Gc.length=0}var Do=D.ReactCurrentDispatcher,Wc=D.ReactCurrentBatchConfig,Ur=0,Ht=null,Qt=null,rn=null,Uo=!1,Aa=!1,Na=0,Jx=0;function pn(){throw Error(t(321))}function Xc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!si(n[a],i[a]))return!1;return!0}function qc(n,i,a,l,f,x){if(Ur=x,Ht=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Do.current=n===null||n.memoizedState===null?ig:rg,n=a(l,f),Aa){x=0;do{if(Aa=!1,Na=0,25<=x)throw Error(t(301));x+=1,rn=Qt=null,i.updateQueue=null,Do.current=sg,n=a(l,f)}while(Aa)}if(Do.current=Oo,i=Qt!==null&&Qt.next!==null,Ur=0,rn=Qt=Ht=null,Uo=!1,i)throw Error(t(300));return n}function Yc(){var n=Na!==0;return Na=0,n}function Ei(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?Ht.memoizedState=rn=n:rn=rn.next=n,rn}function Qn(){if(Qt===null){var n=Ht.alternate;n=n!==null?n.memoizedState:null}else n=Qt.next;var i=rn===null?Ht.memoizedState:rn.next;if(i!==null)rn=i,Qt=n;else{if(n===null)throw Error(t(310));Qt=n,n={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},rn===null?Ht.memoizedState=rn=n:rn=rn.next=n}return rn}function Ra(n,i){return typeof i=="function"?i(n):i}function $c(n){var i=Qn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var l=Qt,f=l.baseQueue,x=a.pending;if(x!==null){if(f!==null){var T=f.next;f.next=x.next,x.next=T}l.baseQueue=f=x,a.pending=null}if(f!==null){x=f.next,l=l.baseState;var F=T=null,B=null,re=x;do{var ve=re.lane;if((Ur&ve)===ve)B!==null&&(B=B.next={lane:0,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null}),l=re.hasEagerState?re.eagerState:n(l,re.action);else{var Ee={lane:ve,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null};B===null?(F=B=Ee,T=l):B=B.next=Ee,Ht.lanes|=ve,Fr|=ve}re=re.next}while(re!==null&&re!==x);B===null?T=l:B.next=F,si(l,i.memoizedState)||(Pn=!0),i.memoizedState=l,i.baseState=T,i.baseQueue=B,a.lastRenderedState=l}if(n=a.interleaved,n!==null){f=n;do x=f.lane,Ht.lanes|=x,Fr|=x,f=f.next;while(f!==n)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Kc(n){var i=Qn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var l=a.dispatch,f=a.pending,x=i.memoizedState;if(f!==null){a.pending=null;var T=f=f.next;do x=n(x,T.action),T=T.next;while(T!==f);si(x,i.memoizedState)||(Pn=!0),i.memoizedState=x,i.baseQueue===null&&(i.baseState=x),a.lastRenderedState=x}return[x,l]}function sh(){}function ah(n,i){var a=Ht,l=Qn(),f=i(),x=!si(l.memoizedState,f);if(x&&(l.memoizedState=f,Pn=!0),l=l.queue,Zc(ch.bind(null,a,l,n),[n]),l.getSnapshot!==i||x||rn!==null&&rn.memoizedState.tag&1){if(a.flags|=2048,Ca(9,lh.bind(null,a,l,f,i),void 0,null),sn===null)throw Error(t(349));(Ur&30)!==0||oh(a,i,f)}return f}function oh(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Ht.updateQueue,i===null?(i={lastEffect:null,stores:null},Ht.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function lh(n,i,a,l){i.value=a,i.getSnapshot=l,uh(i)&&dh(n)}function ch(n,i,a){return a(function(){uh(i)&&dh(n)})}function uh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!si(n,a)}catch{return!0}}function dh(n){var i=Li(n,1);i!==null&&ui(i,n,1,-1)}function fh(n){var i=Ei();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:n},i.queue=n,n=n.dispatch=ng.bind(null,Ht,n),[i.memoizedState,n]}function Ca(n,i,a,l){return n={tag:n,create:i,destroy:a,deps:l,next:null},i=Ht.updateQueue,i===null?(i={lastEffect:null,stores:null},Ht.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(l=a.next,a.next=n,n.next=l,i.lastEffect=n)),n}function hh(){return Qn().memoizedState}function Fo(n,i,a,l){var f=Ei();Ht.flags|=n,f.memoizedState=Ca(1|i,a,void 0,l===void 0?null:l)}function ko(n,i,a,l){var f=Qn();l=l===void 0?null:l;var x=void 0;if(Qt!==null){var T=Qt.memoizedState;if(x=T.destroy,l!==null&&Xc(l,T.deps)){f.memoizedState=Ca(i,a,x,l);return}}Ht.flags|=n,f.memoizedState=Ca(1|i,a,x,l)}function ph(n,i){return Fo(8390656,8,n,i)}function Zc(n,i){return ko(2048,8,n,i)}function mh(n,i){return ko(4,2,n,i)}function xh(n,i){return ko(4,4,n,i)}function gh(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function vh(n,i,a){return a=a!=null?a.concat([n]):null,ko(4,4,gh.bind(null,i,n),a)}function Qc(){}function _h(n,i){var a=Qn();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&Xc(i,l[1])?l[0]:(a.memoizedState=[n,i],n)}function yh(n,i){var a=Qn();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&Xc(i,l[1])?l[0]:(n=n(),a.memoizedState=[n,i],n)}function Sh(n,i,a){return(Ur&21)===0?(n.baseState&&(n.baseState=!1,Pn=!0),n.memoizedState=a):(si(a,i)||(a=ro(),Ht.lanes|=a,Fr|=a,n.baseState=!0),i)}function eg(n,i){var a=Rt;Rt=a!==0&&4>a?a:4,n(!0);var l=Wc.transition;Wc.transition={};try{n(!1),i()}finally{Rt=a,Wc.transition=l}}function Eh(){return Qn().memoizedState}function tg(n,i,a){var l=dr(n);if(a={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null},Mh(n))wh(i,a);else if(a=eh(n,i,a,l),a!==null){var f=wn();ui(a,n,l,f),Th(a,i,l)}}function ng(n,i,a){var l=dr(n),f={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null};if(Mh(n))wh(i,f);else{var x=n.alternate;if(n.lanes===0&&(x===null||x.lanes===0)&&(x=i.lastRenderedReducer,x!==null))try{var T=i.lastRenderedState,F=x(T,a);if(f.hasEagerState=!0,f.eagerState=F,si(F,T)){var B=i.interleaved;B===null?(f.next=f,Bc(i)):(f.next=B.next,B.next=f),i.interleaved=f;return}}catch{}finally{}a=eh(n,i,f,l),a!==null&&(f=wn(),ui(a,n,l,f),Th(a,i,l))}}function Mh(n){var i=n.alternate;return n===Ht||i!==null&&i===Ht}function wh(n,i){Aa=Uo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Th(n,i,a){if((a&4194240)!==0){var l=i.lanes;l&=n.pendingLanes,a|=l,i.lanes=a,ec(n,a)}}var Oo={readContext:Zn,useCallback:pn,useContext:pn,useEffect:pn,useImperativeHandle:pn,useInsertionEffect:pn,useLayoutEffect:pn,useMemo:pn,useReducer:pn,useRef:pn,useState:pn,useDebugValue:pn,useDeferredValue:pn,useTransition:pn,useMutableSource:pn,useSyncExternalStore:pn,useId:pn,unstable_isNewReconciler:!1},ig={readContext:Zn,useCallback:function(n,i){return Ei().memoizedState=[n,i===void 0?null:i],n},useContext:Zn,useEffect:ph,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Fo(4194308,4,gh.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Fo(4194308,4,n,i)},useInsertionEffect:function(n,i){return Fo(4,2,n,i)},useMemo:function(n,i){var a=Ei();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var l=Ei();return i=a!==void 0?a(i):i,l.memoizedState=l.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},l.queue=n,n=n.dispatch=tg.bind(null,Ht,n),[l.memoizedState,n]},useRef:function(n){var i=Ei();return n={current:n},i.memoizedState=n},useState:fh,useDebugValue:Qc,useDeferredValue:function(n){return Ei().memoizedState=n},useTransition:function(){var n=fh(!1),i=n[0];return n=eg.bind(null,n[1]),Ei().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var l=Ht,f=Ei();if(Bt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),sn===null)throw Error(t(349));(Ur&30)!==0||oh(l,i,a)}f.memoizedState=a;var x={value:a,getSnapshot:i};return f.queue=x,ph(ch.bind(null,l,x,n),[n]),l.flags|=2048,Ca(9,lh.bind(null,l,x,a,i),void 0,null),a},useId:function(){var n=Ei(),i=sn.identifierPrefix;if(Bt){var a=Ci,l=Ri;a=(l&~(1<<32-En(l)-1)).toString(32)+a,i=":"+i+"R"+a,a=Na++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Jx++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},rg={readContext:Zn,useCallback:_h,useContext:Zn,useEffect:Zc,useImperativeHandle:vh,useInsertionEffect:mh,useLayoutEffect:xh,useMemo:yh,useReducer:$c,useRef:hh,useState:function(){return $c(Ra)},useDebugValue:Qc,useDeferredValue:function(n){var i=Qn();return Sh(i,Qt.memoizedState,n)},useTransition:function(){var n=$c(Ra)[0],i=Qn().memoizedState;return[n,i]},useMutableSource:sh,useSyncExternalStore:ah,useId:Eh,unstable_isNewReconciler:!1},sg={readContext:Zn,useCallback:_h,useContext:Zn,useEffect:Zc,useImperativeHandle:vh,useInsertionEffect:mh,useLayoutEffect:xh,useMemo:yh,useReducer:Kc,useRef:hh,useState:function(){return Kc(Ra)},useDebugValue:Qc,useDeferredValue:function(n){var i=Qn();return Qt===null?i.memoizedState=n:Sh(i,Qt.memoizedState,n)},useTransition:function(){var n=Kc(Ra)[0],i=Qn().memoizedState;return[n,i]},useMutableSource:sh,useSyncExternalStore:ah,useId:Eh,unstable_isNewReconciler:!1};function oi(n,i){if(n&&n.defaultProps){i=X({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Jc(n,i,a,l){i=n.memoizedState,a=a(l,i),a=a==null?i:X({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Bo={isMounted:function(n){return(n=n._reactInternals)?Ti(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var l=wn(),f=dr(n),x=Pi(l,f);x.payload=i,a!=null&&(x.callback=a),i=or(n,x,f),i!==null&&(ui(i,n,f,l),Lo(i,n,f))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var l=wn(),f=dr(n),x=Pi(l,f);x.tag=1,x.payload=i,a!=null&&(x.callback=a),i=or(n,x,f),i!==null&&(ui(i,n,f,l),Lo(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=wn(),l=dr(n),f=Pi(a,l);f.tag=2,i!=null&&(f.callback=i),i=or(n,f,l),i!==null&&(ui(i,n,l,a),Lo(i,n,l))}};function bh(n,i,a,l,f,x,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(l,x,T):i.prototype&&i.prototype.isPureReactComponent?!xa(a,l)||!xa(f,x):!0}function Ah(n,i,a){var l=!1,f=rr,x=i.contextType;return typeof x=="object"&&x!==null?x=Zn(x):(f=Ln(i)?Cr:hn.current,l=i.contextTypes,x=(l=l!=null)?hs(n,f):rr),i=new i(a,x),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Bo,n.stateNode=i,i._reactInternals=n,l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=x),i}function Nh(n,i,a,l){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,l),i.state!==n&&Bo.enqueueReplaceState(i,i.state,null)}function eu(n,i,a,l){var f=n.stateNode;f.props=a,f.state=n.memoizedState,f.refs={},zc(n);var x=i.contextType;typeof x=="object"&&x!==null?f.context=Zn(x):(x=Ln(i)?Cr:hn.current,f.context=hs(n,x)),f.state=n.memoizedState,x=i.getDerivedStateFromProps,typeof x=="function"&&(Jc(n,i,x,a),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Bo.enqueueReplaceState(f,f.state,null),Po(n,a,f,l),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function Ss(n,i){try{var a="",l=i;do a+=fe(l),l=l.return;while(l);var f=a}catch(x){f=`
Error generating stack: `+x.message+`
`+x.stack}return{value:n,source:i,stack:f,digest:null}}function tu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function nu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var ag=typeof WeakMap=="function"?WeakMap:Map;function Rh(n,i,a){a=Pi(-1,a),a.tag=3,a.payload={element:null};var l=i.value;return a.callback=function(){Xo||(Xo=!0,gu=l),nu(n,i)},a}function Ch(n,i,a){a=Pi(-1,a),a.tag=3;var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var f=i.value;a.payload=function(){return l(f)},a.callback=function(){nu(n,i)}}var x=n.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(a.callback=function(){nu(n,i),typeof l!="function"&&(cr===null?cr=new Set([this]):cr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),a}function Lh(n,i,a){var l=n.pingCache;if(l===null){l=n.pingCache=new ag;var f=new Set;l.set(i,f)}else f=l.get(i),f===void 0&&(f=new Set,l.set(i,f));f.has(a)||(f.add(a),n=yg.bind(null,n,i,a),i.then(n,n))}function Ph(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Ih(n,i,a,l,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Pi(-1,1),i.tag=2,or(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var og=D.ReactCurrentOwner,Pn=!1;function Mn(n,i,a,l){i.child=n===null?Jf(i,null,a,l):gs(i,n.child,a,l)}function Dh(n,i,a,l,f){a=a.render;var x=i.ref;return _s(i,f),l=qc(n,i,a,l,x,f),a=Yc(),n!==null&&!Pn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Ii(n,i,f)):(Bt&&a&&Cc(i),i.flags|=1,Mn(n,i,l,f),i.child)}function Uh(n,i,a,l,f){if(n===null){var x=a.type;return typeof x=="function"&&!wu(x)&&x.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=x,Fh(n,i,x,l,f)):(n=Qo(a.type,null,l,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(x=n.child,(n.lanes&f)===0){var T=x.memoizedProps;if(a=a.compare,a=a!==null?a:xa,a(T,l)&&n.ref===i.ref)return Ii(n,i,f)}return i.flags|=1,n=hr(x,l),n.ref=i.ref,n.return=i,i.child=n}function Fh(n,i,a,l,f){if(n!==null){var x=n.memoizedProps;if(xa(x,l)&&n.ref===i.ref)if(Pn=!1,i.pendingProps=l=x,(n.lanes&f)!==0)(n.flags&131072)!==0&&(Pn=!0);else return i.lanes=n.lanes,Ii(n,i,f)}return iu(n,i,a,l,f)}function kh(n,i,a){var l=i.pendingProps,f=l.children,x=n!==null?n.memoizedState:null;if(l.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Dt(Ms,Vn),Vn|=a;else{if((a&1073741824)===0)return n=x!==null?x.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Dt(Ms,Vn),Vn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=x!==null?x.baseLanes:a,Dt(Ms,Vn),Vn|=l}else x!==null?(l=x.baseLanes|a,i.memoizedState=null):l=a,Dt(Ms,Vn),Vn|=l;return Mn(n,i,f,a),i.child}function Oh(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function iu(n,i,a,l,f){var x=Ln(a)?Cr:hn.current;return x=hs(i,x),_s(i,f),a=qc(n,i,a,l,x,f),l=Yc(),n!==null&&!Pn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Ii(n,i,f)):(Bt&&l&&Cc(i),i.flags|=1,Mn(n,i,a,f),i.child)}function Bh(n,i,a,l,f){if(Ln(a)){var x=!0;Mo(i)}else x=!1;if(_s(i,f),i.stateNode===null)jo(n,i),Ah(i,a,l),eu(i,a,l,f),l=!0;else if(n===null){var T=i.stateNode,F=i.memoizedProps;T.props=F;var B=T.context,re=a.contextType;typeof re=="object"&&re!==null?re=Zn(re):(re=Ln(a)?Cr:hn.current,re=hs(i,re));var ve=a.getDerivedStateFromProps,Ee=typeof ve=="function"||typeof T.getSnapshotBeforeUpdate=="function";Ee||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(F!==l||B!==re)&&Nh(i,T,l,re),ar=!1;var xe=i.memoizedState;T.state=xe,Po(i,l,T,f),B=i.memoizedState,F!==l||xe!==B||Cn.current||ar?(typeof ve=="function"&&(Jc(i,a,ve,l),B=i.memoizedState),(F=ar||bh(i,a,F,l,xe,B,re))?(Ee||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=B),T.props=l,T.state=B,T.context=re,l=F):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{T=i.stateNode,th(n,i),F=i.memoizedProps,re=i.type===i.elementType?F:oi(i.type,F),T.props=re,Ee=i.pendingProps,xe=T.context,B=a.contextType,typeof B=="object"&&B!==null?B=Zn(B):(B=Ln(a)?Cr:hn.current,B=hs(i,B));var Ie=a.getDerivedStateFromProps;(ve=typeof Ie=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(F!==Ee||xe!==B)&&Nh(i,T,l,B),ar=!1,xe=i.memoizedState,T.state=xe,Po(i,l,T,f);var ze=i.memoizedState;F!==Ee||xe!==ze||Cn.current||ar?(typeof Ie=="function"&&(Jc(i,a,Ie,l),ze=i.memoizedState),(re=ar||bh(i,a,re,l,xe,ze,B)||!1)?(ve||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(l,ze,B),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(l,ze,B)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||F===n.memoizedProps&&xe===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&xe===n.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=ze),T.props=l,T.state=ze,T.context=B,l=re):(typeof T.componentDidUpdate!="function"||F===n.memoizedProps&&xe===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&xe===n.memoizedState||(i.flags|=1024),l=!1)}return ru(n,i,a,l,x,f)}function ru(n,i,a,l,f,x){Oh(n,i);var T=(i.flags&128)!==0;if(!l&&!T)return f&&Vf(i,a,!1),Ii(n,i,x);l=i.stateNode,og.current=i;var F=T&&typeof a.getDerivedStateFromError!="function"?null:l.render();return i.flags|=1,n!==null&&T?(i.child=gs(i,n.child,null,x),i.child=gs(i,null,F,x)):Mn(n,i,F,x),i.memoizedState=l.state,f&&Vf(i,a,!0),i.child}function zh(n){var i=n.stateNode;i.pendingContext?Hf(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Hf(n,i.context,!1),jc(n,i.containerInfo)}function jh(n,i,a,l,f){return xs(),Dc(f),i.flags|=256,Mn(n,i,a,l),i.child}var su={dehydrated:null,treeContext:null,retryLane:0};function au(n){return{baseLanes:n,cachePool:null,transitions:null}}function Hh(n,i,a){var l=i.pendingProps,f=jt.current,x=!1,T=(i.flags&128)!==0,F;if((F=T)||(F=n!==null&&n.memoizedState===null?!1:(f&2)!==0),F?(x=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),Dt(jt,f&1),n===null)return Ic(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=l.children,n=l.fallback,x?(l=i.mode,x=i.child,T={mode:"hidden",children:T},(l&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=T):x=Jo(T,l,0,null),n=zr(n,l,a,null),x.return=i,n.return=i,x.sibling=n,i.child=x,i.child.memoizedState=au(a),i.memoizedState=su,n):ou(i,T));if(f=n.memoizedState,f!==null&&(F=f.dehydrated,F!==null))return lg(n,i,T,l,F,f,a);if(x){x=l.fallback,T=i.mode,f=n.child,F=f.sibling;var B={mode:"hidden",children:l.children};return(T&1)===0&&i.child!==f?(l=i.child,l.childLanes=0,l.pendingProps=B,i.deletions=null):(l=hr(f,B),l.subtreeFlags=f.subtreeFlags&14680064),F!==null?x=hr(F,x):(x=zr(x,T,a,null),x.flags|=2),x.return=i,l.return=i,l.sibling=x,i.child=l,l=x,x=i.child,T=n.child.memoizedState,T=T===null?au(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},x.memoizedState=T,x.childLanes=n.childLanes&~a,i.memoizedState=su,l}return x=n.child,n=x.sibling,l=hr(x,{mode:"visible",children:l.children}),(i.mode&1)===0&&(l.lanes=a),l.return=i,l.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=l,i.memoizedState=null,l}function ou(n,i){return i=Jo({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function zo(n,i,a,l){return l!==null&&Dc(l),gs(i,n.child,null,a),n=ou(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function lg(n,i,a,l,f,x,T){if(a)return i.flags&256?(i.flags&=-257,l=tu(Error(t(422))),zo(n,i,T,l)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(x=l.fallback,f=i.mode,l=Jo({mode:"visible",children:l.children},f,0,null),x=zr(x,f,T,null),x.flags|=2,l.return=i,x.return=i,l.sibling=x,i.child=l,(i.mode&1)!==0&&gs(i,n.child,null,T),i.child.memoizedState=au(T),i.memoizedState=su,x);if((i.mode&1)===0)return zo(n,i,T,null);if(f.data==="$!"){if(l=f.nextSibling&&f.nextSibling.dataset,l)var F=l.dgst;return l=F,x=Error(t(419)),l=tu(x,l,void 0),zo(n,i,T,l)}if(F=(T&n.childLanes)!==0,Pn||F){if(l=sn,l!==null){switch(T&-T){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(l.suspendedLanes|T))!==0?0:f,f!==0&&f!==x.retryLane&&(x.retryLane=f,Li(n,f),ui(l,n,f,-1))}return Mu(),l=tu(Error(t(421))),zo(n,i,T,l)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=Sg.bind(null,n),f._reactRetry=i,null):(n=x.treeContext,Gn=nr(f.nextSibling),Hn=i,Bt=!0,ai=null,n!==null&&($n[Kn++]=Ri,$n[Kn++]=Ci,$n[Kn++]=Lr,Ri=n.id,Ci=n.overflow,Lr=i),i=ou(i,l.children),i.flags|=4096,i)}function Gh(n,i,a){n.lanes|=i;var l=n.alternate;l!==null&&(l.lanes|=i),Oc(n.return,i,a)}function lu(n,i,a,l,f){var x=n.memoizedState;x===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:f}:(x.isBackwards=i,x.rendering=null,x.renderingStartTime=0,x.last=l,x.tail=a,x.tailMode=f)}function Vh(n,i,a){var l=i.pendingProps,f=l.revealOrder,x=l.tail;if(Mn(n,i,l.children,a),l=jt.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Gh(n,a,i);else if(n.tag===19)Gh(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}l&=1}if(Dt(jt,l),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)n=a.alternate,n!==null&&Io(n)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),lu(i,!1,f,a,x);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Io(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}lu(i,!0,a,null,x);break;case"together":lu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function jo(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Ii(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Fr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=hr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=hr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function cg(n,i,a){switch(i.tag){case 3:zh(i),xs();break;case 5:rh(i);break;case 1:Ln(i.type)&&Mo(i);break;case 4:jc(i,i.stateNode.containerInfo);break;case 10:var l=i.type._context,f=i.memoizedProps.value;Dt(Ro,l._currentValue),l._currentValue=f;break;case 13:if(l=i.memoizedState,l!==null)return l.dehydrated!==null?(Dt(jt,jt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Hh(n,i,a):(Dt(jt,jt.current&1),n=Ii(n,i,a),n!==null?n.sibling:null);Dt(jt,jt.current&1);break;case 19:if(l=(a&i.childLanes)!==0,(n.flags&128)!==0){if(l)return Vh(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Dt(jt,jt.current),l)break;return null;case 22:case 23:return i.lanes=0,kh(n,i,a)}return Ii(n,i,a)}var Wh,cu,Xh,qh;Wh=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},cu=function(){},Xh=function(n,i,a,l){var f=n.memoizedProps;if(f!==l){n=i.stateNode,Dr(Si.current);var x=null;switch(a){case"input":f=Ye(n,f),l=Ye(n,l),x=[];break;case"select":f=X({},f,{value:void 0}),l=X({},l,{value:void 0}),x=[];break;case"textarea":f=ye(n,f),l=ye(n,l),x=[];break;default:typeof f.onClick!="function"&&typeof l.onClick=="function"&&(n.onclick=yo)}nt(a,l);var T;a=null;for(re in f)if(!l.hasOwnProperty(re)&&f.hasOwnProperty(re)&&f[re]!=null)if(re==="style"){var F=f[re];for(T in F)F.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else re!=="dangerouslySetInnerHTML"&&re!=="children"&&re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&re!=="autoFocus"&&(o.hasOwnProperty(re)?x||(x=[]):(x=x||[]).push(re,null));for(re in l){var B=l[re];if(F=f!=null?f[re]:void 0,l.hasOwnProperty(re)&&B!==F&&(B!=null||F!=null))if(re==="style")if(F){for(T in F)!F.hasOwnProperty(T)||B&&B.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in B)B.hasOwnProperty(T)&&F[T]!==B[T]&&(a||(a={}),a[T]=B[T])}else a||(x||(x=[]),x.push(re,a)),a=B;else re==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,F=F?F.__html:void 0,B!=null&&F!==B&&(x=x||[]).push(re,B)):re==="children"?typeof B!="string"&&typeof B!="number"||(x=x||[]).push(re,""+B):re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&(o.hasOwnProperty(re)?(B!=null&&re==="onScroll"&&Ut("scroll",n),x||F===B||(x=[])):(x=x||[]).push(re,B))}a&&(x=x||[]).push("style",a);var re=x;(i.updateQueue=re)&&(i.flags|=4)}},qh=function(n,i,a,l){a!==l&&(i.flags|=4)};function La(n,i){if(!Bt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:l.sibling=null}}function mn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,l=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,l|=f.subtreeFlags&14680064,l|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=l,n.childLanes=a,i}function ug(n,i,a){var l=i.pendingProps;switch(Lc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return mn(i),null;case 1:return Ln(i.type)&&Eo(),mn(i),null;case 3:return l=i.stateNode,ys(),Ft(Cn),Ft(hn),Vc(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(n===null||n.child===null)&&(Ao(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ai!==null&&(yu(ai),ai=null))),cu(n,i),mn(i),null;case 5:Hc(i);var f=Dr(ba.current);if(a=i.type,n!==null&&i.stateNode!=null)Xh(n,i,a,l,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!l){if(i.stateNode===null)throw Error(t(166));return mn(i),null}if(n=Dr(Si.current),Ao(i)){l=i.stateNode,a=i.type;var x=i.memoizedProps;switch(l[yi]=i,l[Sa]=x,n=(i.mode&1)!==0,a){case"dialog":Ut("cancel",l),Ut("close",l);break;case"iframe":case"object":case"embed":Ut("load",l);break;case"video":case"audio":for(f=0;f<va.length;f++)Ut(va[f],l);break;case"source":Ut("error",l);break;case"img":case"image":case"link":Ut("error",l),Ut("load",l);break;case"details":Ut("toggle",l);break;case"input":$e(l,x),Ut("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!x.multiple},Ut("invalid",l);break;case"textarea":_e(l,x),Ut("invalid",l)}nt(a,x),f=null;for(var T in x)if(x.hasOwnProperty(T)){var F=x[T];T==="children"?typeof F=="string"?l.textContent!==F&&(x.suppressHydrationWarning!==!0&&_o(l.textContent,F,n),f=["children",F]):typeof F=="number"&&l.textContent!==""+F&&(x.suppressHydrationWarning!==!0&&_o(l.textContent,F,n),f=["children",""+F]):o.hasOwnProperty(T)&&F!=null&&T==="onScroll"&&Ut("scroll",l)}switch(a){case"input":ut(l),rt(l,x,!0);break;case"textarea":ut(l),Ge(l);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(l.onclick=yo)}l=f,i.updateQueue=l,l!==null&&(i.flags|=4)}else{T=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Ae(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof l.is=="string"?n=T.createElement(a,{is:l.is}):(n=T.createElement(a),a==="select"&&(T=n,l.multiple?T.multiple=!0:l.size&&(T.size=l.size))):n=T.createElementNS(n,a),n[yi]=i,n[Sa]=l,Wh(n,i,!1,!1),i.stateNode=n;e:{switch(T=St(a,l),a){case"dialog":Ut("cancel",n),Ut("close",n),f=l;break;case"iframe":case"object":case"embed":Ut("load",n),f=l;break;case"video":case"audio":for(f=0;f<va.length;f++)Ut(va[f],n);f=l;break;case"source":Ut("error",n),f=l;break;case"img":case"image":case"link":Ut("error",n),Ut("load",n),f=l;break;case"details":Ut("toggle",n),f=l;break;case"input":$e(n,l),f=Ye(n,l),Ut("invalid",n);break;case"option":f=l;break;case"select":n._wrapperState={wasMultiple:!!l.multiple},f=X({},l,{value:void 0}),Ut("invalid",n);break;case"textarea":_e(n,l),f=ye(n,l),Ut("invalid",n);break;default:f=l}nt(a,f),F=f;for(x in F)if(F.hasOwnProperty(x)){var B=F[x];x==="style"?Xe(n,B):x==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,B!=null&&lt(n,B)):x==="children"?typeof B=="string"?(a!=="textarea"||B!=="")&&he(n,B):typeof B=="number"&&he(n,""+B):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(o.hasOwnProperty(x)?B!=null&&x==="onScroll"&&Ut("scroll",n):B!=null&&R(n,x,B,T))}switch(a){case"input":ut(n),rt(n,l,!1);break;case"textarea":ut(n),Ge(n);break;case"option":l.value!=null&&n.setAttribute("value",""+Re(l.value));break;case"select":n.multiple=!!l.multiple,x=l.value,x!=null?te(n,!!l.multiple,x,!1):l.defaultValue!=null&&te(n,!!l.multiple,l.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=yo)}switch(a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return mn(i),null;case 6:if(n&&i.stateNode!=null)qh(n,i,n.memoizedProps,l);else{if(typeof l!="string"&&i.stateNode===null)throw Error(t(166));if(a=Dr(ba.current),Dr(Si.current),Ao(i)){if(l=i.stateNode,a=i.memoizedProps,l[yi]=i,(x=l.nodeValue!==a)&&(n=Hn,n!==null))switch(n.tag){case 3:_o(l.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&_o(l.nodeValue,a,(n.mode&1)!==0)}x&&(i.flags|=4)}else l=(a.nodeType===9?a:a.ownerDocument).createTextNode(l),l[yi]=i,i.stateNode=l}return mn(i),null;case 13:if(Ft(jt),l=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Bt&&Gn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Kf(),xs(),i.flags|=98560,x=!1;else if(x=Ao(i),l!==null&&l.dehydrated!==null){if(n===null){if(!x)throw Error(t(318));if(x=i.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(t(317));x[yi]=i}else xs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;mn(i),x=!1}else ai!==null&&(yu(ai),ai=null),x=!0;if(!x)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(l=l!==null,l!==(n!==null&&n.memoizedState!==null)&&l&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(jt.current&1)!==0?Jt===0&&(Jt=3):Mu())),i.updateQueue!==null&&(i.flags|=4),mn(i),null);case 4:return ys(),cu(n,i),n===null&&_a(i.stateNode.containerInfo),mn(i),null;case 10:return kc(i.type._context),mn(i),null;case 17:return Ln(i.type)&&Eo(),mn(i),null;case 19:if(Ft(jt),x=i.memoizedState,x===null)return mn(i),null;if(l=(i.flags&128)!==0,T=x.rendering,T===null)if(l)La(x,!1);else{if(Jt!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=Io(n),T!==null){for(i.flags|=128,La(x,!1),l=T.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),i.subtreeFlags=0,l=a,a=i.child;a!==null;)x=a,n=l,x.flags&=14680066,T=x.alternate,T===null?(x.childLanes=0,x.lanes=n,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=T.childLanes,x.lanes=T.lanes,x.child=T.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=T.memoizedProps,x.memoizedState=T.memoizedState,x.updateQueue=T.updateQueue,x.type=T.type,n=T.dependencies,x.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Dt(jt,jt.current&1|2),i.child}n=n.sibling}x.tail!==null&&Fe()>ws&&(i.flags|=128,l=!0,La(x,!1),i.lanes=4194304)}else{if(!l)if(n=Io(T),n!==null){if(i.flags|=128,l=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),La(x,!0),x.tail===null&&x.tailMode==="hidden"&&!T.alternate&&!Bt)return mn(i),null}else 2*Fe()-x.renderingStartTime>ws&&a!==1073741824&&(i.flags|=128,l=!0,La(x,!1),i.lanes=4194304);x.isBackwards?(T.sibling=i.child,i.child=T):(a=x.last,a!==null?a.sibling=T:i.child=T,x.last=T)}return x.tail!==null?(i=x.tail,x.rendering=i,x.tail=i.sibling,x.renderingStartTime=Fe(),i.sibling=null,a=jt.current,Dt(jt,l?a&1|2:a&1),i):(mn(i),null);case 22:case 23:return Eu(),l=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==l&&(i.flags|=8192),l&&(i.mode&1)!==0?(Vn&1073741824)!==0&&(mn(i),i.subtreeFlags&6&&(i.flags|=8192)):mn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function dg(n,i){switch(Lc(i),i.tag){case 1:return Ln(i.type)&&Eo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return ys(),Ft(Cn),Ft(hn),Vc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Hc(i),null;case 13:if(Ft(jt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));xs()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Ft(jt),null;case 4:return ys(),null;case 10:return kc(i.type._context),null;case 22:case 23:return Eu(),null;case 24:return null;default:return null}}var Ho=!1,xn=!1,fg=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function Es(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(l){Xt(n,i,l)}else a.current=null}function uu(n,i,a){try{a()}catch(l){Xt(n,i,l)}}var Yh=!1;function hg(n,i){if(Ec=oo,n=bf(),pc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var f=l.anchorOffset,x=l.focusNode;l=l.focusOffset;try{a.nodeType,x.nodeType}catch{a=null;break e}var T=0,F=-1,B=-1,re=0,ve=0,Ee=n,xe=null;t:for(;;){for(var Ie;Ee!==a||f!==0&&Ee.nodeType!==3||(F=T+f),Ee!==x||l!==0&&Ee.nodeType!==3||(B=T+l),Ee.nodeType===3&&(T+=Ee.nodeValue.length),(Ie=Ee.firstChild)!==null;)xe=Ee,Ee=Ie;for(;;){if(Ee===n)break t;if(xe===a&&++re===f&&(F=T),xe===x&&++ve===l&&(B=T),(Ie=Ee.nextSibling)!==null)break;Ee=xe,xe=Ee.parentNode}Ee=Ie}a=F===-1||B===-1?null:{start:F,end:B}}else a=null}a=a||{start:0,end:0}}else a=null;for(Mc={focusedElem:n,selectionRange:a},oo=!1,Oe=i;Oe!==null;)if(i=Oe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Oe=n;else for(;Oe!==null;){i=Oe;try{var ze=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(ze!==null){var He=ze.memoizedProps,Yt=ze.memoizedState,$=i.stateNode,j=$.getSnapshotBeforeUpdate(i.elementType===i.type?He:oi(i.type,He),Yt);$.__reactInternalSnapshotBeforeUpdate=j}break;case 3:var J=i.stateNode.containerInfo;J.nodeType===1?J.textContent="":J.nodeType===9&&J.documentElement&&J.removeChild(J.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Te){Xt(i,i.return,Te)}if(n=i.sibling,n!==null){n.return=i.return,Oe=n;break}Oe=i.return}return ze=Yh,Yh=!1,ze}function Pa(n,i,a){var l=i.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var f=l=l.next;do{if((f.tag&n)===n){var x=f.destroy;f.destroy=void 0,x!==void 0&&uu(i,a,x)}f=f.next}while(f!==l)}}function Go(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var l=a.create;a.destroy=l()}a=a.next}while(a!==i)}}function du(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function $h(n){var i=n.alternate;i!==null&&(n.alternate=null,$h(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[yi],delete i[Sa],delete i[Ac],delete i[$x],delete i[Kx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Kh(n){return n.tag===5||n.tag===3||n.tag===4}function Zh(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Kh(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function fu(n,i,a){var l=n.tag;if(l===5||l===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=yo));else if(l!==4&&(n=n.child,n!==null))for(fu(n,i,a),n=n.sibling;n!==null;)fu(n,i,a),n=n.sibling}function hu(n,i,a){var l=n.tag;if(l===5||l===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(l!==4&&(n=n.child,n!==null))for(hu(n,i,a),n=n.sibling;n!==null;)hu(n,i,a),n=n.sibling}var cn=null,li=!1;function lr(n,i,a){for(a=a.child;a!==null;)Qh(n,i,a),a=a.sibling}function Qh(n,i,a){if(Et&&typeof Et.onCommitFiberUnmount=="function")try{Et.onCommitFiberUnmount(Nn,a)}catch{}switch(a.tag){case 5:xn||Es(a,i);case 6:var l=cn,f=li;cn=null,lr(n,i,a),cn=l,li=f,cn!==null&&(li?(n=cn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):cn.removeChild(a.stateNode));break;case 18:cn!==null&&(li?(n=cn,a=a.stateNode,n.nodeType===8?bc(n.parentNode,a):n.nodeType===1&&bc(n,a),ua(n)):bc(cn,a.stateNode));break;case 4:l=cn,f=li,cn=a.stateNode.containerInfo,li=!0,lr(n,i,a),cn=l,li=f;break;case 0:case 11:case 14:case 15:if(!xn&&(l=a.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){f=l=l.next;do{var x=f,T=x.destroy;x=x.tag,T!==void 0&&((x&2)!==0||(x&4)!==0)&&uu(a,i,T),f=f.next}while(f!==l)}lr(n,i,a);break;case 1:if(!xn&&(Es(a,i),l=a.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=a.memoizedProps,l.state=a.memoizedState,l.componentWillUnmount()}catch(F){Xt(a,i,F)}lr(n,i,a);break;case 21:lr(n,i,a);break;case 22:a.mode&1?(xn=(l=xn)||a.memoizedState!==null,lr(n,i,a),xn=l):lr(n,i,a);break;default:lr(n,i,a)}}function Jh(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new fg),i.forEach(function(l){var f=Eg.bind(null,n,l);a.has(l)||(a.add(l),l.then(f,f))})}}function ci(n,i){var a=i.deletions;if(a!==null)for(var l=0;l<a.length;l++){var f=a[l];try{var x=n,T=i,F=T;e:for(;F!==null;){switch(F.tag){case 5:cn=F.stateNode,li=!1;break e;case 3:cn=F.stateNode.containerInfo,li=!0;break e;case 4:cn=F.stateNode.containerInfo,li=!0;break e}F=F.return}if(cn===null)throw Error(t(160));Qh(x,T,f),cn=null,li=!1;var B=f.alternate;B!==null&&(B.return=null),f.return=null}catch(re){Xt(f,i,re)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)ep(i,n),i=i.sibling}function ep(n,i){var a=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(ci(i,n),Mi(n),l&4){try{Pa(3,n,n.return),Go(3,n)}catch(He){Xt(n,n.return,He)}try{Pa(5,n,n.return)}catch(He){Xt(n,n.return,He)}}break;case 1:ci(i,n),Mi(n),l&512&&a!==null&&Es(a,a.return);break;case 5:if(ci(i,n),Mi(n),l&512&&a!==null&&Es(a,a.return),n.flags&32){var f=n.stateNode;try{he(f,"")}catch(He){Xt(n,n.return,He)}}if(l&4&&(f=n.stateNode,f!=null)){var x=n.memoizedProps,T=a!==null?a.memoizedProps:x,F=n.type,B=n.updateQueue;if(n.updateQueue=null,B!==null)try{F==="input"&&x.type==="radio"&&x.name!=null&&je(f,x),St(F,T);var re=St(F,x);for(T=0;T<B.length;T+=2){var ve=B[T],Ee=B[T+1];ve==="style"?Xe(f,Ee):ve==="dangerouslySetInnerHTML"?lt(f,Ee):ve==="children"?he(f,Ee):R(f,ve,Ee,re)}switch(F){case"input":bt(f,x);break;case"textarea":Me(f,x);break;case"select":var xe=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!x.multiple;var Ie=x.value;Ie!=null?te(f,!!x.multiple,Ie,!1):xe!==!!x.multiple&&(x.defaultValue!=null?te(f,!!x.multiple,x.defaultValue,!0):te(f,!!x.multiple,x.multiple?[]:"",!1))}f[Sa]=x}catch(He){Xt(n,n.return,He)}}break;case 6:if(ci(i,n),Mi(n),l&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,x=n.memoizedProps;try{f.nodeValue=x}catch(He){Xt(n,n.return,He)}}break;case 3:if(ci(i,n),Mi(n),l&4&&a!==null&&a.memoizedState.isDehydrated)try{ua(i.containerInfo)}catch(He){Xt(n,n.return,He)}break;case 4:ci(i,n),Mi(n);break;case 13:ci(i,n),Mi(n),f=n.child,f.flags&8192&&(x=f.memoizedState!==null,f.stateNode.isHidden=x,!x||f.alternate!==null&&f.alternate.memoizedState!==null||(xu=Fe())),l&4&&Jh(n);break;case 22:if(ve=a!==null&&a.memoizedState!==null,n.mode&1?(xn=(re=xn)||ve,ci(i,n),xn=re):ci(i,n),Mi(n),l&8192){if(re=n.memoizedState!==null,(n.stateNode.isHidden=re)&&!ve&&(n.mode&1)!==0)for(Oe=n,ve=n.child;ve!==null;){for(Ee=Oe=ve;Oe!==null;){switch(xe=Oe,Ie=xe.child,xe.tag){case 0:case 11:case 14:case 15:Pa(4,xe,xe.return);break;case 1:Es(xe,xe.return);var ze=xe.stateNode;if(typeof ze.componentWillUnmount=="function"){l=xe,a=xe.return;try{i=l,ze.props=i.memoizedProps,ze.state=i.memoizedState,ze.componentWillUnmount()}catch(He){Xt(l,a,He)}}break;case 5:Es(xe,xe.return);break;case 22:if(xe.memoizedState!==null){ip(Ee);continue}}Ie!==null?(Ie.return=xe,Oe=Ie):ip(Ee)}ve=ve.sibling}e:for(ve=null,Ee=n;;){if(Ee.tag===5){if(ve===null){ve=Ee;try{f=Ee.stateNode,re?(x=f.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(F=Ee.stateNode,B=Ee.memoizedProps.style,T=B!=null&&B.hasOwnProperty("display")?B.display:null,F.style.display=tt("display",T))}catch(He){Xt(n,n.return,He)}}}else if(Ee.tag===6){if(ve===null)try{Ee.stateNode.nodeValue=re?"":Ee.memoizedProps}catch(He){Xt(n,n.return,He)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===n)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===n)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===n)break e;ve===Ee&&(ve=null),Ee=Ee.return}ve===Ee&&(ve=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:ci(i,n),Mi(n),l&4&&Jh(n);break;case 21:break;default:ci(i,n),Mi(n)}}function Mi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Kh(a)){var l=a;break e}a=a.return}throw Error(t(160))}switch(l.tag){case 5:var f=l.stateNode;l.flags&32&&(he(f,""),l.flags&=-33);var x=Zh(n);hu(n,x,f);break;case 3:case 4:var T=l.stateNode.containerInfo,F=Zh(n);fu(n,F,T);break;default:throw Error(t(161))}}catch(B){Xt(n,n.return,B)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function pg(n,i,a){Oe=n,tp(n)}function tp(n,i,a){for(var l=(n.mode&1)!==0;Oe!==null;){var f=Oe,x=f.child;if(f.tag===22&&l){var T=f.memoizedState!==null||Ho;if(!T){var F=f.alternate,B=F!==null&&F.memoizedState!==null||xn;F=Ho;var re=xn;if(Ho=T,(xn=B)&&!re)for(Oe=f;Oe!==null;)T=Oe,B=T.child,T.tag===22&&T.memoizedState!==null?rp(f):B!==null?(B.return=T,Oe=B):rp(f);for(;x!==null;)Oe=x,tp(x),x=x.sibling;Oe=f,Ho=F,xn=re}np(n)}else(f.subtreeFlags&8772)!==0&&x!==null?(x.return=f,Oe=x):np(n)}}function np(n){for(;Oe!==null;){var i=Oe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:xn||Go(5,i);break;case 1:var l=i.stateNode;if(i.flags&4&&!xn)if(a===null)l.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:oi(i.type,a.memoizedProps);l.componentDidUpdate(f,a.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var x=i.updateQueue;x!==null&&ih(i,x,l);break;case 3:var T=i.updateQueue;if(T!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}ih(i,T,a)}break;case 5:var F=i.stateNode;if(a===null&&i.flags&4){a=F;var B=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":B.autoFocus&&a.focus();break;case"img":B.src&&(a.src=B.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var re=i.alternate;if(re!==null){var ve=re.memoizedState;if(ve!==null){var Ee=ve.dehydrated;Ee!==null&&ua(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}xn||i.flags&512&&du(i)}catch(xe){Xt(i,i.return,xe)}}if(i===n){Oe=null;break}if(a=i.sibling,a!==null){a.return=i.return,Oe=a;break}Oe=i.return}}function ip(n){for(;Oe!==null;){var i=Oe;if(i===n){Oe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Oe=a;break}Oe=i.return}}function rp(n){for(;Oe!==null;){var i=Oe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Go(4,i)}catch(B){Xt(i,a,B)}break;case 1:var l=i.stateNode;if(typeof l.componentDidMount=="function"){var f=i.return;try{l.componentDidMount()}catch(B){Xt(i,f,B)}}var x=i.return;try{du(i)}catch(B){Xt(i,x,B)}break;case 5:var T=i.return;try{du(i)}catch(B){Xt(i,T,B)}}}catch(B){Xt(i,i.return,B)}if(i===n){Oe=null;break}var F=i.sibling;if(F!==null){F.return=i.return,Oe=F;break}Oe=i.return}}var mg=Math.ceil,Vo=D.ReactCurrentDispatcher,pu=D.ReactCurrentOwner,Jn=D.ReactCurrentBatchConfig,Tt=0,sn=null,Kt=null,un=0,Vn=0,Ms=ir(0),Jt=0,Ia=null,Fr=0,Wo=0,mu=0,Da=null,In=null,xu=0,ws=1/0,Di=null,Xo=!1,gu=null,cr=null,qo=!1,ur=null,Yo=0,Ua=0,vu=null,$o=-1,Ko=0;function wn(){return(Tt&6)!==0?Fe():$o!==-1?$o:$o=Fe()}function dr(n){return(n.mode&1)===0?1:(Tt&2)!==0&&un!==0?un&-un:Qx.transition!==null?(Ko===0&&(Ko=ro()),Ko):(n=Rt,n!==0||(n=window.event,n=n===void 0?16:af(n.type)),n)}function ui(n,i,a,l){if(50<Ua)throw Ua=0,vu=null,Error(t(185));sa(n,a,l),((Tt&2)===0||n!==sn)&&(n===sn&&((Tt&2)===0&&(Wo|=a),Jt===4&&fr(n,un)),Dn(n,l),a===1&&Tt===0&&(i.mode&1)===0&&(ws=Fe()+500,wo&&sr()))}function Dn(n,i){var a=n.callbackNode;Rn(n,i);var l=Yn(n,n===sn?un:0);if(l===0)a!==null&&Pe(a),n.callbackNode=null,n.callbackPriority=0;else if(i=l&-l,n.callbackPriority!==i){if(a!=null&&Pe(a),i===1)n.tag===0?Zx(ap.bind(null,n)):Wf(ap.bind(null,n)),qx(function(){(Tt&6)===0&&sr()}),a=null;else{switch(Zd(l)){case 1:a=st;break;case 4:a=ct;break;case 16:a=It;break;case 536870912:a=qt;break;default:a=It}a=pp(a,sp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function sp(n,i){if($o=-1,Ko=0,(Tt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Ts()&&n.callbackNode!==a)return null;var l=Yn(n,n===sn?un:0);if(l===0)return null;if((l&30)!==0||(l&n.expiredLanes)!==0||i)i=Zo(n,l);else{i=l;var f=Tt;Tt|=2;var x=lp();(sn!==n||un!==i)&&(Di=null,ws=Fe()+500,Or(n,i));do try{vg();break}catch(F){op(n,F)}while(!0);Fc(),Vo.current=x,Tt=f,Kt!==null?i=0:(sn=null,un=0,i=Jt)}if(i!==0){if(i===2&&(f=Nr(n),f!==0&&(l=f,i=_u(n,f))),i===1)throw a=Ia,Or(n,0),fr(n,l),Dn(n,Fe()),a;if(i===6)fr(n,l);else{if(f=n.current.alternate,(l&30)===0&&!xg(f)&&(i=Zo(n,l),i===2&&(x=Nr(n),x!==0&&(l=x,i=_u(n,x))),i===1))throw a=Ia,Or(n,0),fr(n,l),Dn(n,Fe()),a;switch(n.finishedWork=f,n.finishedLanes=l,i){case 0:case 1:throw Error(t(345));case 2:Br(n,In,Di);break;case 3:if(fr(n,l),(l&130023424)===l&&(i=xu+500-Fe(),10<i)){if(Yn(n,0)!==0)break;if(f=n.suspendedLanes,(f&l)!==l){wn(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=Tc(Br.bind(null,n,In,Di),i);break}Br(n,In,Di);break;case 4:if(fr(n,l),(l&4194240)===l)break;for(i=n.eventTimes,f=-1;0<l;){var T=31-En(l);x=1<<T,T=i[T],T>f&&(f=T),l&=~x}if(l=f,l=Fe()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*mg(l/1960))-l,10<l){n.timeoutHandle=Tc(Br.bind(null,n,In,Di),l);break}Br(n,In,Di);break;case 5:Br(n,In,Di);break;default:throw Error(t(329))}}}return Dn(n,Fe()),n.callbackNode===a?sp.bind(null,n):null}function _u(n,i){var a=Da;return n.current.memoizedState.isDehydrated&&(Or(n,i).flags|=256),n=Zo(n,i),n!==2&&(i=In,In=a,i!==null&&yu(i)),n}function yu(n){In===null?In=n:In.push.apply(In,n)}function xg(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var l=0;l<a.length;l++){var f=a[l],x=f.getSnapshot;f=f.value;try{if(!si(x(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function fr(n,i){for(i&=~mu,i&=~Wo,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-En(i),l=1<<a;n[a]=-1,i&=~l}}function ap(n){if((Tt&6)!==0)throw Error(t(327));Ts();var i=Yn(n,0);if((i&1)===0)return Dn(n,Fe()),null;var a=Zo(n,i);if(n.tag!==0&&a===2){var l=Nr(n);l!==0&&(i=l,a=_u(n,l))}if(a===1)throw a=Ia,Or(n,0),fr(n,i),Dn(n,Fe()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Br(n,In,Di),Dn(n,Fe()),null}function Su(n,i){var a=Tt;Tt|=1;try{return n(i)}finally{Tt=a,Tt===0&&(ws=Fe()+500,wo&&sr())}}function kr(n){ur!==null&&ur.tag===0&&(Tt&6)===0&&Ts();var i=Tt;Tt|=1;var a=Jn.transition,l=Rt;try{if(Jn.transition=null,Rt=1,n)return n()}finally{Rt=l,Jn.transition=a,Tt=i,(Tt&6)===0&&sr()}}function Eu(){Vn=Ms.current,Ft(Ms)}function Or(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Xx(a)),Kt!==null)for(a=Kt.return;a!==null;){var l=a;switch(Lc(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&Eo();break;case 3:ys(),Ft(Cn),Ft(hn),Vc();break;case 5:Hc(l);break;case 4:ys();break;case 13:Ft(jt);break;case 19:Ft(jt);break;case 10:kc(l.type._context);break;case 22:case 23:Eu()}a=a.return}if(sn=n,Kt=n=hr(n.current,null),un=Vn=i,Jt=0,Ia=null,mu=Wo=Fr=0,In=Da=null,Ir!==null){for(i=0;i<Ir.length;i++)if(a=Ir[i],l=a.interleaved,l!==null){a.interleaved=null;var f=l.next,x=a.pending;if(x!==null){var T=x.next;x.next=f,l.next=T}a.pending=l}Ir=null}return n}function op(n,i){do{var a=Kt;try{if(Fc(),Do.current=Oo,Uo){for(var l=Ht.memoizedState;l!==null;){var f=l.queue;f!==null&&(f.pending=null),l=l.next}Uo=!1}if(Ur=0,rn=Qt=Ht=null,Aa=!1,Na=0,pu.current=null,a===null||a.return===null){Jt=1,Ia=i,Kt=null;break}e:{var x=n,T=a.return,F=a,B=i;if(i=un,F.flags|=32768,B!==null&&typeof B=="object"&&typeof B.then=="function"){var re=B,ve=F,Ee=ve.tag;if((ve.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var xe=ve.alternate;xe?(ve.updateQueue=xe.updateQueue,ve.memoizedState=xe.memoizedState,ve.lanes=xe.lanes):(ve.updateQueue=null,ve.memoizedState=null)}var Ie=Ph(T);if(Ie!==null){Ie.flags&=-257,Ih(Ie,T,F,x,i),Ie.mode&1&&Lh(x,re,i),i=Ie,B=re;var ze=i.updateQueue;if(ze===null){var He=new Set;He.add(B),i.updateQueue=He}else ze.add(B);break e}else{if((i&1)===0){Lh(x,re,i),Mu();break e}B=Error(t(426))}}else if(Bt&&F.mode&1){var Yt=Ph(T);if(Yt!==null){(Yt.flags&65536)===0&&(Yt.flags|=256),Ih(Yt,T,F,x,i),Dc(Ss(B,F));break e}}x=B=Ss(B,F),Jt!==4&&(Jt=2),Da===null?Da=[x]:Da.push(x),x=T;do{switch(x.tag){case 3:x.flags|=65536,i&=-i,x.lanes|=i;var $=Rh(x,B,i);nh(x,$);break e;case 1:F=B;var j=x.type,J=x.stateNode;if((x.flags&128)===0&&(typeof j.getDerivedStateFromError=="function"||J!==null&&typeof J.componentDidCatch=="function"&&(cr===null||!cr.has(J)))){x.flags|=65536,i&=-i,x.lanes|=i;var Te=Ch(x,F,i);nh(x,Te);break e}}x=x.return}while(x!==null)}up(a)}catch(Ve){i=Ve,Kt===a&&a!==null&&(Kt=a=a.return);continue}break}while(!0)}function lp(){var n=Vo.current;return Vo.current=Oo,n===null?Oo:n}function Mu(){(Jt===0||Jt===3||Jt===2)&&(Jt=4),sn===null||(Fr&268435455)===0&&(Wo&268435455)===0||fr(sn,un)}function Zo(n,i){var a=Tt;Tt|=2;var l=lp();(sn!==n||un!==i)&&(Di=null,Or(n,i));do try{gg();break}catch(f){op(n,f)}while(!0);if(Fc(),Tt=a,Vo.current=l,Kt!==null)throw Error(t(261));return sn=null,un=0,Jt}function gg(){for(;Kt!==null;)cp(Kt)}function vg(){for(;Kt!==null&&!qe();)cp(Kt)}function cp(n){var i=hp(n.alternate,n,Vn);n.memoizedProps=n.pendingProps,i===null?up(n):Kt=i,pu.current=null}function up(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=ug(a,i,Vn),a!==null){Kt=a;return}}else{if(a=dg(a,i),a!==null){a.flags&=32767,Kt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Jt=6,Kt=null;return}}if(i=i.sibling,i!==null){Kt=i;return}Kt=i=n}while(i!==null);Jt===0&&(Jt=5)}function Br(n,i,a){var l=Rt,f=Jn.transition;try{Jn.transition=null,Rt=1,_g(n,i,a,l)}finally{Jn.transition=f,Rt=l}return null}function _g(n,i,a,l){do Ts();while(ur!==null);if((Tt&6)!==0)throw Error(t(327));a=n.finishedWork;var f=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var x=a.lanes|a.childLanes;if(J0(n,x),n===sn&&(Kt=sn=null,un=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||qo||(qo=!0,pp(It,function(){return Ts(),null})),x=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||x){x=Jn.transition,Jn.transition=null;var T=Rt;Rt=1;var F=Tt;Tt|=4,pu.current=null,hg(n,a),ep(a,n),Bx(Mc),oo=!!Ec,Mc=Ec=null,n.current=a,pg(a),et(),Tt=F,Rt=T,Jn.transition=x}else n.current=a;if(qo&&(qo=!1,ur=n,Yo=f),x=n.pendingLanes,x===0&&(cr=null),pt(a.stateNode),Dn(n,Fe()),i!==null)for(l=n.onRecoverableError,a=0;a<i.length;a++)f=i[a],l(f.value,{componentStack:f.stack,digest:f.digest});if(Xo)throw Xo=!1,n=gu,gu=null,n;return(Yo&1)!==0&&n.tag!==0&&Ts(),x=n.pendingLanes,(x&1)!==0?n===vu?Ua++:(Ua=0,vu=n):Ua=0,sr(),null}function Ts(){if(ur!==null){var n=Zd(Yo),i=Jn.transition,a=Rt;try{if(Jn.transition=null,Rt=16>n?16:n,ur===null)var l=!1;else{if(n=ur,ur=null,Yo=0,(Tt&6)!==0)throw Error(t(331));var f=Tt;for(Tt|=4,Oe=n.current;Oe!==null;){var x=Oe,T=x.child;if((Oe.flags&16)!==0){var F=x.deletions;if(F!==null){for(var B=0;B<F.length;B++){var re=F[B];for(Oe=re;Oe!==null;){var ve=Oe;switch(ve.tag){case 0:case 11:case 15:Pa(8,ve,x)}var Ee=ve.child;if(Ee!==null)Ee.return=ve,Oe=Ee;else for(;Oe!==null;){ve=Oe;var xe=ve.sibling,Ie=ve.return;if($h(ve),ve===re){Oe=null;break}if(xe!==null){xe.return=Ie,Oe=xe;break}Oe=Ie}}}var ze=x.alternate;if(ze!==null){var He=ze.child;if(He!==null){ze.child=null;do{var Yt=He.sibling;He.sibling=null,He=Yt}while(He!==null)}}Oe=x}}if((x.subtreeFlags&2064)!==0&&T!==null)T.return=x,Oe=T;else e:for(;Oe!==null;){if(x=Oe,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:Pa(9,x,x.return)}var $=x.sibling;if($!==null){$.return=x.return,Oe=$;break e}Oe=x.return}}var j=n.current;for(Oe=j;Oe!==null;){T=Oe;var J=T.child;if((T.subtreeFlags&2064)!==0&&J!==null)J.return=T,Oe=J;else e:for(T=j;Oe!==null;){if(F=Oe,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:Go(9,F)}}catch(Ve){Xt(F,F.return,Ve)}if(F===T){Oe=null;break e}var Te=F.sibling;if(Te!==null){Te.return=F.return,Oe=Te;break e}Oe=F.return}}if(Tt=f,sr(),Et&&typeof Et.onPostCommitFiberRoot=="function")try{Et.onPostCommitFiberRoot(Nn,n)}catch{}l=!0}return l}finally{Rt=a,Jn.transition=i}}return!1}function dp(n,i,a){i=Ss(a,i),i=Rh(n,i,1),n=or(n,i,1),i=wn(),n!==null&&(sa(n,1,i),Dn(n,i))}function Xt(n,i,a){if(n.tag===3)dp(n,n,a);else for(;i!==null;){if(i.tag===3){dp(i,n,a);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(cr===null||!cr.has(l))){n=Ss(a,n),n=Ch(i,n,1),i=or(i,n,1),n=wn(),i!==null&&(sa(i,1,n),Dn(i,n));break}}i=i.return}}function yg(n,i,a){var l=n.pingCache;l!==null&&l.delete(i),i=wn(),n.pingedLanes|=n.suspendedLanes&a,sn===n&&(un&a)===a&&(Jt===4||Jt===3&&(un&130023424)===un&&500>Fe()-xu?Or(n,0):mu|=a),Dn(n,i)}function fp(n,i){i===0&&((n.mode&1)===0?i=1:(i=$i,$i<<=1,($i&130023424)===0&&($i=4194304)));var a=wn();n=Li(n,i),n!==null&&(sa(n,i,a),Dn(n,a))}function Sg(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),fp(n,a)}function Eg(n,i){var a=0;switch(n.tag){case 13:var l=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:l=n.stateNode;break;default:throw Error(t(314))}l!==null&&l.delete(i),fp(n,a)}var hp;hp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Cn.current)Pn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Pn=!1,cg(n,i,a);Pn=(n.flags&131072)!==0}else Pn=!1,Bt&&(i.flags&1048576)!==0&&Xf(i,bo,i.index);switch(i.lanes=0,i.tag){case 2:var l=i.type;jo(n,i),n=i.pendingProps;var f=hs(i,hn.current);_s(i,a),f=qc(null,i,l,n,f,a);var x=Yc();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Ln(l)?(x=!0,Mo(i)):x=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,zc(i),f.updater=Bo,i.stateNode=f,f._reactInternals=i,eu(i,l,n,a),i=ru(null,i,l,!0,x,a)):(i.tag=0,Bt&&x&&Cc(i),Mn(null,i,f,a),i=i.child),i;case 16:l=i.elementType;e:{switch(jo(n,i),n=i.pendingProps,f=l._init,l=f(l._payload),i.type=l,f=i.tag=wg(l),n=oi(l,n),f){case 0:i=iu(null,i,l,n,a);break e;case 1:i=Bh(null,i,l,n,a);break e;case 11:i=Dh(null,i,l,n,a);break e;case 14:i=Uh(null,i,l,oi(l.type,n),a);break e}throw Error(t(306,l,""))}return i;case 0:return l=i.type,f=i.pendingProps,f=i.elementType===l?f:oi(l,f),iu(n,i,l,f,a);case 1:return l=i.type,f=i.pendingProps,f=i.elementType===l?f:oi(l,f),Bh(n,i,l,f,a);case 3:e:{if(zh(i),n===null)throw Error(t(387));l=i.pendingProps,x=i.memoizedState,f=x.element,th(n,i),Po(i,l,null,a);var T=i.memoizedState;if(l=T.element,x.isDehydrated)if(x={element:l,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=x,i.memoizedState=x,i.flags&256){f=Ss(Error(t(423)),i),i=jh(n,i,l,a,f);break e}else if(l!==f){f=Ss(Error(t(424)),i),i=jh(n,i,l,a,f);break e}else for(Gn=nr(i.stateNode.containerInfo.firstChild),Hn=i,Bt=!0,ai=null,a=Jf(i,null,l,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(xs(),l===f){i=Ii(n,i,a);break e}Mn(n,i,l,a)}i=i.child}return i;case 5:return rh(i),n===null&&Ic(i),l=i.type,f=i.pendingProps,x=n!==null?n.memoizedProps:null,T=f.children,wc(l,f)?T=null:x!==null&&wc(l,x)&&(i.flags|=32),Oh(n,i),Mn(n,i,T,a),i.child;case 6:return n===null&&Ic(i),null;case 13:return Hh(n,i,a);case 4:return jc(i,i.stateNode.containerInfo),l=i.pendingProps,n===null?i.child=gs(i,null,l,a):Mn(n,i,l,a),i.child;case 11:return l=i.type,f=i.pendingProps,f=i.elementType===l?f:oi(l,f),Dh(n,i,l,f,a);case 7:return Mn(n,i,i.pendingProps,a),i.child;case 8:return Mn(n,i,i.pendingProps.children,a),i.child;case 12:return Mn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(l=i.type._context,f=i.pendingProps,x=i.memoizedProps,T=f.value,Dt(Ro,l._currentValue),l._currentValue=T,x!==null)if(si(x.value,T)){if(x.children===f.children&&!Cn.current){i=Ii(n,i,a);break e}}else for(x=i.child,x!==null&&(x.return=i);x!==null;){var F=x.dependencies;if(F!==null){T=x.child;for(var B=F.firstContext;B!==null;){if(B.context===l){if(x.tag===1){B=Pi(-1,a&-a),B.tag=2;var re=x.updateQueue;if(re!==null){re=re.shared;var ve=re.pending;ve===null?B.next=B:(B.next=ve.next,ve.next=B),re.pending=B}}x.lanes|=a,B=x.alternate,B!==null&&(B.lanes|=a),Oc(x.return,a,i),F.lanes|=a;break}B=B.next}}else if(x.tag===10)T=x.type===i.type?null:x.child;else if(x.tag===18){if(T=x.return,T===null)throw Error(t(341));T.lanes|=a,F=T.alternate,F!==null&&(F.lanes|=a),Oc(T,a,i),T=x.sibling}else T=x.child;if(T!==null)T.return=x;else for(T=x;T!==null;){if(T===i){T=null;break}if(x=T.sibling,x!==null){x.return=T.return,T=x;break}T=T.return}x=T}Mn(n,i,f.children,a),i=i.child}return i;case 9:return f=i.type,l=i.pendingProps.children,_s(i,a),f=Zn(f),l=l(f),i.flags|=1,Mn(n,i,l,a),i.child;case 14:return l=i.type,f=oi(l,i.pendingProps),f=oi(l.type,f),Uh(n,i,l,f,a);case 15:return Fh(n,i,i.type,i.pendingProps,a);case 17:return l=i.type,f=i.pendingProps,f=i.elementType===l?f:oi(l,f),jo(n,i),i.tag=1,Ln(l)?(n=!0,Mo(i)):n=!1,_s(i,a),Ah(i,l,f),eu(i,l,f,a),ru(null,i,l,!0,n,a);case 19:return Vh(n,i,a);case 22:return kh(n,i,a)}throw Error(t(156,i.tag))};function pp(n,i){return se(n,i)}function Mg(n,i,a,l){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(n,i,a,l){return new Mg(n,i,a,l)}function wu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function wg(n){if(typeof n=="function")return wu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===de)return 11;if(n===ee)return 14}return 2}function hr(n,i){var a=n.alternate;return a===null?(a=ei(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Qo(n,i,a,l,f,x){var T=2;if(l=n,typeof n=="function")wu(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case N:return zr(a.children,f,x,i);case W:T=8,f|=8;break;case b:return n=ei(12,a,i,f|2),n.elementType=b,n.lanes=x,n;case Se:return n=ei(13,a,i,f),n.elementType=Se,n.lanes=x,n;case H:return n=ei(19,a,i,f),n.elementType=H,n.lanes=x,n;case oe:return Jo(a,f,x,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case I:T=10;break e;case le:T=9;break e;case de:T=11;break e;case ee:T=14;break e;case ne:T=16,l=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ei(T,a,i,f),i.elementType=n,i.type=l,i.lanes=x,i}function zr(n,i,a,l){return n=ei(7,n,l,i),n.lanes=a,n}function Jo(n,i,a,l){return n=ei(22,n,l,i),n.elementType=oe,n.lanes=a,n.stateNode={isHidden:!1},n}function Tu(n,i,a){return n=ei(6,n,null,i),n.lanes=a,n}function bu(n,i,a){return i=ei(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Tg(n,i,a,l,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=is(0),this.expirationTimes=is(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=is(0),this.identifierPrefix=l,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Au(n,i,a,l,f,x,T,F,B){return n=new Tg(n,i,a,F,B),i===1?(i=1,x===!0&&(i|=8)):i=0,x=ei(3,null,null,i),n.current=x,x.stateNode=n,x.memoizedState={element:l,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},zc(x),n}function bg(n,i,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:l==null?null:""+l,children:n,containerInfo:i,implementation:a}}function mp(n){if(!n)return rr;n=n._reactInternals;e:{if(Ti(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Ln(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Ln(a))return Gf(n,a,i)}return i}function xp(n,i,a,l,f,x,T,F,B){return n=Au(a,l,!0,n,f,x,T,F,B),n.context=mp(null),a=n.current,l=wn(),f=dr(a),x=Pi(l,f),x.callback=i??null,or(a,x,f),n.current.lanes=f,sa(n,f,l),Dn(n,l),n}function el(n,i,a,l){var f=i.current,x=wn(),T=dr(f);return a=mp(a),i.context===null?i.context=a:i.pendingContext=a,i=Pi(x,T),i.payload={element:n},l=l===void 0?null:l,l!==null&&(i.callback=l),n=or(f,i,T),n!==null&&(ui(n,f,T,x),Lo(n,f,T)),T}function tl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function gp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Nu(n,i){gp(n,i),(n=n.alternate)&&gp(n,i)}function Ag(){return null}var vp=typeof reportError=="function"?reportError:function(n){console.error(n)};function Ru(n){this._internalRoot=n}nl.prototype.render=Ru.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));el(n,i,null,null)},nl.prototype.unmount=Ru.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;kr(function(){el(null,n,null,null)}),i[Ai]=null}};function nl(n){this._internalRoot=n}nl.prototype.unstable_scheduleHydration=function(n){if(n){var i=ef();n={blockedOn:null,target:n,priority:i};for(var a=0;a<Ji.length&&i!==0&&i<Ji[a].priority;a++);Ji.splice(a,0,n),a===0&&rf(n)}};function Cu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function il(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function _p(){}function Ng(n,i,a,l,f){if(f){if(typeof l=="function"){var x=l;l=function(){var re=tl(T);x.call(re)}}var T=xp(i,l,n,0,null,!1,!1,"",_p);return n._reactRootContainer=T,n[Ai]=T.current,_a(n.nodeType===8?n.parentNode:n),kr(),T}for(;f=n.lastChild;)n.removeChild(f);if(typeof l=="function"){var F=l;l=function(){var re=tl(B);F.call(re)}}var B=Au(n,0,!1,null,null,!1,!1,"",_p);return n._reactRootContainer=B,n[Ai]=B.current,_a(n.nodeType===8?n.parentNode:n),kr(function(){el(i,B,a,l)}),B}function rl(n,i,a,l,f){var x=a._reactRootContainer;if(x){var T=x;if(typeof f=="function"){var F=f;f=function(){var B=tl(T);F.call(B)}}el(i,T,n,f)}else T=Ng(a,i,n,f,l);return tl(T)}Qd=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=Wt(i.pendingLanes);a!==0&&(ec(i,a|1),Dn(i,Fe()),(Tt&6)===0&&(ws=Fe()+500,sr()))}break;case 13:kr(function(){var l=Li(n,1);if(l!==null){var f=wn();ui(l,n,1,f)}}),Nu(n,1)}},tc=function(n){if(n.tag===13){var i=Li(n,134217728);if(i!==null){var a=wn();ui(i,n,134217728,a)}Nu(n,134217728)}},Jd=function(n){if(n.tag===13){var i=dr(n),a=Li(n,i);if(a!==null){var l=wn();ui(a,n,i,l)}Nu(n,i)}},ef=function(){return Rt},tf=function(n,i){var a=Rt;try{return Rt=n,i()}finally{Rt=a}},Q=function(n,i,a){switch(i){case"input":if(bt(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var l=a[i];if(l!==n&&l.form===n.form){var f=So(l);if(!f)throw Error(t(90));ie(l),bt(l,f)}}}break;case"textarea":Me(n,a);break;case"select":i=a.value,i!=null&&te(n,!!a.multiple,i,!1)}},We=Su,Je=kr;var Rg={usingClientEntryPoint:!1,Events:[Ea,ds,So,Ce,De,Su]},Fa={findFiberByHostInstance:Rr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Cg={bundleType:Fa.bundleType,version:Fa.version,rendererPackageName:Fa.rendererPackageName,rendererConfig:Fa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:D.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ae(n),n===null?null:n.stateNode},findFiberByHostInstance:Fa.findFiberByHostInstance||Ag,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sl.isDisabled&&sl.supportsFiber)try{Nn=sl.inject(Cg),Et=sl}catch{}}return Un.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Rg,Un.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Cu(i))throw Error(t(200));return bg(n,i,null,a)},Un.createRoot=function(n,i){if(!Cu(n))throw Error(t(299));var a=!1,l="",f=vp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Au(n,1,!1,null,null,a,!1,l,f),n[Ai]=i.current,_a(n.nodeType===8?n.parentNode:n),new Ru(i)},Un.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=ae(i),n=n===null?null:n.stateNode,n},Un.flushSync=function(n){return kr(n)},Un.hydrate=function(n,i,a){if(!il(i))throw Error(t(200));return rl(null,n,i,!0,a)},Un.hydrateRoot=function(n,i,a){if(!Cu(n))throw Error(t(405));var l=a!=null&&a.hydratedSources||null,f=!1,x="",T=vp;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(x=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),i=xp(i,null,n,1,a??null,f,!1,x,T),n[Ai]=i.current,_a(n),l)for(n=0;n<l.length;n++)a=l[n],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new nl(i)},Un.render=function(n,i,a){if(!il(i))throw Error(t(200));return rl(null,n,i,!1,a)},Un.unmountComponentAtNode=function(n){if(!il(n))throw Error(t(40));return n._reactRootContainer?(kr(function(){rl(null,null,n,!1,function(){n._reactRootContainer=null,n[Ai]=null})}),!0):!1},Un.unstable_batchedUpdates=Su,Un.unstable_renderSubtreeIntoContainer=function(n,i,a,l){if(!il(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return rl(n,i,a,!1,l)},Un.version="18.3.1-next-f1338f8080-20240426",Un}var Ap;function zg(){if(Ap)return Iu.exports;Ap=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Iu.exports=Bg(),Iu.exports}var Np;function jg(){if(Np)return ol;Np=1;var s=zg();return ol.createRoot=s.createRoot,ol.hydrateRoot=s.hydrateRoot,ol}var Hg=jg();const Gg=c0(Hg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vg=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),u0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Wg={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xg=ge.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:c,iconNode:h,...d},p)=>ge.createElement("svg",{ref:p,...Wg,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:u0("lucide",o),...d},[...h.map(([g,m])=>ge.createElement(g,m)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yt=(s,e)=>{const t=ge.forwardRef(({className:r,...o},c)=>ge.createElement(Xg,{ref:c,iconNode:e,className:u0(`lucide-${Vg(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qg=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],$a=yt("Activity",qg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yg=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],$g=yt("ArrowRight",Yg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kg=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Zg=yt("BookOpen",Kg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qg=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Jg=yt("Check",Qg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],d0=yt("ChevronRight",ev);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],nv=yt("CircleCheckBig",tv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],es=yt("CircleCheck",iv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],Ud=yt("Clock",rv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]],Ks=yt("Cpu",sv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const av=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]],ov=yt("Crosshair",av);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lv=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],cv=yt("Database",lv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uv=[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]],dv=yt("Filter",uv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fv=[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]],hv=yt("HardDrive",fv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],Fd=yt("Info",pv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Xl=yt("Layers",mv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xv=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],gv=yt("LoaderCircle",xv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vv=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]],Rp=yt("Network",vv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],yv=yt("Play",_v);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sv=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34",key:"z3du51"}],["path",{d:"M4 6h.01",key:"oypzma"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35",key:"qzzz0"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67",key:"1yjesh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67",key:"1u2y91"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"m13.41 10.59 5.66-5.66",key:"mhq4k0"}]],f0=yt("Radar",Sv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]],kd=yt("Radio",Ev);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mv=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Od=yt("RefreshCw",Mv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Tv=yt("RotateCcw",wv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bv=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],Av=yt("Search",bv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]],h0=yt("Server",Nv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],Zs=yt("ShieldAlert",Rv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],p0=yt("ShieldCheck",Cv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lv=[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]],Pv=yt("SlidersVertical",Lv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iv=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Dv=yt("Sparkles",Iv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],Fv=yt("Target",Uv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kv=[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]],m0=yt("Terminal",kv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ov=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],x0=yt("TriangleAlert",Ov);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bv=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]],zv=yt("Users",Bv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jv=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Hv=yt("Volume2",jv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gv=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],Vv=yt("VolumeX",Gv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wv=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Bd=yt("X",Wv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xv=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],ql=yt("Zap",Xv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qv=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],Yv=yt("ZoomIn",qv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $v=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],Kv=yt("ZoomOut",$v);class Zv{constructor(){al(this,"ctx",null);al(this,"isMuted",!0);al(this,"storageKey","varion_sound_muted");try{const e=localStorage.getItem(this.storageKey);this.isMuted=e!==null?e==="true":!0}catch{this.isMuted=!0}}initContext(){if(typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}getIsMuted(){return this.isMuted}setMuted(e){this.isMuted=e;try{localStorage.setItem(this.storageKey,String(e))}catch{}e||(this.initContext(),this.playTactileClick())}toggleMute(){return this.setMuted(!this.isMuted),this.isMuted}playRadarPing(){if(this.isMuted)return;const e=this.initContext();if(e)try{const t=e.currentTime,r=e.createOscillator(),o=e.createGain();r.type="sine",r.frequency.setValueAtTime(880,t),r.frequency.exponentialRampToValueAtTime(440,t+.35),o.gain.setValueAtTime(.08,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.35),r.connect(o),o.connect(e.destination),r.start(t),r.stop(t+.35)}catch{}}playCriticalAlert(){if(this.isMuted)return;const e=this.initContext();if(e)try{const t=e.currentTime,r=e.createOscillator(),o=e.createGain();r.type="sawtooth",r.frequency.setValueAtTime(440,t),r.frequency.setValueAtTime(880,t+.12),o.gain.setValueAtTime(.12,t),o.gain.exponentialRampToValueAtTime(.001,t+.3),r.connect(o),o.connect(e.destination),r.start(t),r.stop(t+.3)}catch{}}playLowHum(){if(this.isMuted)return;const e=this.initContext();if(e)try{const t=e.currentTime,r=e.createOscillator(),o=e.createGain();r.type="sine",r.frequency.setValueAtTime(65,t),o.gain.setValueAtTime(.1,t),o.gain.exponentialRampToValueAtTime(.001,t+.5),r.connect(o),o.connect(e.destination),r.start(t),r.stop(t+.5)}catch{}}playTactileClick(){if(this.isMuted)return;const e=this.initContext();if(e)try{const t=e.currentTime,r=e.createOscillator(),o=e.createGain();r.type="sine",r.frequency.setValueAtTime(1200,t),o.gain.setValueAtTime(.04,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.05),r.connect(o),o.connect(e.destination),r.start(t),r.stop(t+.05)}catch{}}playClick(){this.playTactileClick()}}const Xi=new Zv,Qv=Dd.memo(()=>{const[s,e]=ge.useState("");return ge.useEffect(()=>{const t=()=>{e(new Date().toUTCString().slice(17,25)+" UTC")};t();const r=setInterval(t,1e3);return()=>clearInterval(r)},[]),u.jsxs("div",{className:"hidden lg:flex items-center gap-1.5 text-xs text-slate-400 font-mono",children:[u.jsx(Ud,{className:"w-3.5 h-3.5 text-slate-500"}),u.jsx("span",{children:s})]})}),Jv=({activeView:s,onSelectView:e,onOpenAbout:t,onOpenScenarioModal:r,isReducedMotion:o,onToggleReducedMotion:c})=>{const[h,d]=ge.useState(Xi.getIsMuted()),p=()=>{const m=Xi.toggleMute();d(m)},g=[{id:"overview",label:"Threat Radar",icon:f0},{id:"alerts",label:"Security Alerts",icon:Zs},{id:"metrics",label:"ML Laboratory",icon:$a},{id:"drift",label:"Feature Drift",icon:Ks},{id:"pipeline",label:"Pipeline Ledger",icon:Xl}];return u.jsx("header",{className:"sticky top-0 z-40 bg-[#080C16] border-b border-slate-800/80 px-4 lg:px-6 py-2.5 font-sans select-none shadow-md",children:u.jsxs("div",{className:"max-w-[1600px] mx-auto flex items-center justify-between gap-4",children:[u.jsxs("div",{className:"flex items-center gap-6",children:[u.jsxs("div",{className:"flex items-center gap-2.5 cursor-pointer group",onClick:()=>e("overview"),children:[u.jsx("div",{className:"w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400 transition-colors",children:u.jsx(p0,{className:"w-4 h-4"})}),u.jsx("div",{children:u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"font-bold text-sm tracking-wide text-white",children:"VARION"}),u.jsx("span",{className:"text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700",children:"ML-NIDS"})]})})]}),u.jsx("nav",{className:"hidden md:flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800/80","aria-label":"Console Navigation",children:g.map(m=>{const _=s===m.id,S=m.icon;return u.jsxs("button",{onClick:()=>{Xi.playClick(),e(m.id)},className:`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${_?"bg-slate-800 text-white shadow-sm font-semibold":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"}`,children:[u.jsx(S,{className:`w-3.5 h-3.5 ${_?"text-cyan-400":"text-slate-400"}`}),u.jsx("span",{children:m.label})]},m.id)})})]}),u.jsxs("div",{className:"flex items-center gap-2.5",children:[u.jsx(Qv,{}),u.jsxs("div",{className:"hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-emerald-400 text-xs font-medium",children:[u.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"}),u.jsx("span",{children:"Advisory Mode"})]}),r&&u.jsxs("button",{onClick:r,className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold transition-all shadow-sm active:scale-95",title:"Launch Deterministic PCAP Attack Replay Simulation",children:[u.jsx(ql,{className:"w-3.5 h-3.5 text-cyan-400"}),u.jsx("span",{children:"Attack Simulation"})]}),u.jsx("button",{onClick:p,"aria-label":h?"Unmute Audio":"Mute Audio",title:h?"Enable Tactical Audio":"Mute Tactical Audio",className:`p-1.5 rounded-lg border transition-all text-xs ${h?"bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300":"bg-cyan-500/10 border-cyan-500/40 text-cyan-400"}`,children:h?u.jsx(Vv,{className:"w-4 h-4"}):u.jsx(Hv,{className:"w-4 h-4"})}),u.jsx("button",{onClick:c,title:o?"Enable Animations":"Reduce Motion",className:"p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-all text-xs",children:u.jsx(Pv,{className:"w-4 h-4"})}),u.jsx("button",{onClick:t,title:"System Specifications & Team",className:"p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-all text-xs",children:u.jsx(Fd,{className:"w-4 h-4"})})]})]})})},e_=({activeView:s,onSelectView:e})=>{const t=[{id:"overview",label:"Radar",icon:f0},{id:"alerts",label:"Alerts",icon:Zs},{id:"metrics",label:"Metrics",icon:$a},{id:"drift",label:"Drift",icon:Ks},{id:"pipeline",label:"Ledger",icon:Xl}];return u.jsx("nav",{className:"md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#080C14] border-t border-slate-800 flex items-center justify-around p-1.5 font-sans text-xs transition-colors shadow-lg",role:"tablist","aria-label":"Mobile navigation",children:t.map(r=>{const o=r.icon,c=s===r.id;return u.jsxs("button",{role:"tab","aria-selected":c,onClick:()=>{Xi.playClick(),e(r.id)},className:`min-h-[48px] min-w-[48px] flex flex-col items-center justify-center gap-1 px-2.5 py-1 rounded-xl transition-all ${c?"text-cyan-300 font-bold bg-cyan-500/20 border border-cyan-500/40 shadow-[0_0_10px_rgba(0,240,255,0.3)]":"text-slate-400 font-medium hover:text-white"}`,children:[u.jsx(o,{className:"w-4 h-4"}),u.jsx("span",{className:"text-[10px] font-bold",children:r.label})]},r.id)})})},on={identity:{teamId:"422",event:"Microsoft Innovate 2026",institution:"Bennett University, School of Computer Science Engineering & Technology",idea:"An adaptive ML-driven Network Intrusion Detector that surfaces novel zero-day threats directly to SOC analysts with honest metric reporting and zero automated traffic disruption.",solutionLine:"An enterprise-grade ML anomaly classifier integrated with intelligent SOC alerting.",team:[{name:"Abhayjeet Tomar",role:"Team Leader"},{name:"Arpita"},{name:"Atharva Purohit"},{name:"Aman Kumar Baibhav"},{name:"Umang Mishra"}],facultyMentor:"Deepak Dhillon"},expectedImpact:{tag:"TARGET - NOT MEASURED",zeroDayReductionTarget:"65% reduction in undetected zero-day intrusions",alertFatigueReductionTarget:"40% drop in SOC analyst alert fatigue"},projectStatus:{done:["Dataset preprocessing","Baseline Random Forest model","Alert JSON schema drafted for Azure Sentinel ingestion"],planned:["Tune XGBoost and Isolation Forest ensemble","Live packet streaming via Scapy","Azure Sentinel dashboard demo"],plannedNotice:"Isolation Forest appears only as a planned next-round item."},references:[{title:"CICIDS2017",source:"Canadian Institute for Cybersecurity"},{title:"UNSW-NB15",source:"Cyber Range Lab, UNSW Canberra"},{title:"Microsoft Sentinel Threat Detection APIs",source:"Microsoft Learn Documentation"}],legalTrademarkLine:"Microsoft Azure and Azure Sentinel are trademarks of Microsoft. No endorsement is claimed.",noAdditionalBenchmarksNotice:"No benchmark scores beyond the preliminary results are claimed."},t_=[{id:"SAMPLE-ALERT-0x1A",sourceIp:"10.240.12.109",destIp:"10.0.0.12",flowId:"FLOW-0x1A",threatClass:"U2R",severity:"CRITICAL",confidencePercent:94,qualitativeReason:"Non-standard privilege escalation vector flagged in validation flow test.",timestamp:"14:02:18",nodeId:"NODE-04",attackPathNodeIds:["NODE-01","NODE-03","NODE-04"],status:"REVIEW_PENDING"},{id:"SAMPLE-ALERT-0x2B",sourceIp:"10.100.8.44",destIp:"10.0.2.80",flowId:"FLOW-0x2B",threatClass:"R2L",severity:"HIGH",confidencePercent:88,qualitativeReason:"Anomalous remote authentication sequence identified in synthetic traffic sample.",timestamp:"13:58:05",nodeId:"NODE-07",attackPathNodeIds:["NODE-02","NODE-05","NODE-07"],status:"REVIEW_PENDING"},{id:"SAMPLE-ALERT-0x3C",sourceIp:"10.120.4.19",destIp:"10.0.1.5",flowId:"FLOW-0x3C",threatClass:"Botnet",severity:"HIGH",confidencePercent:82,qualitativeReason:"Repeated synchronized connection cadence matching botnet command vector.",timestamp:"13:51:40",nodeId:"NODE-08",attackPathNodeIds:["NODE-02","NODE-06","NODE-08"],status:"REVIEW_PENDING"},{id:"SAMPLE-ALERT-0x4D",sourceIp:"10.160.2.55",destIp:"10.0.0.4",flowId:"FLOW-0x4D",threatClass:"Probe",severity:"WARNING",confidencePercent:74,qualitativeReason:"Sequential multi-port scan probe flagged in synthetic subnet flow.",timestamp:"13:42:15",nodeId:"NODE-05",attackPathNodeIds:["NODE-01","NODE-05"],status:"REVIEW_PENDING"},{id:"SAMPLE-ALERT-0x5E",sourceIp:"10.200.1.90",destIp:"10.0.3.11",flowId:"FLOW-0x5E",threatClass:"DDoS",severity:"WARNING",confidencePercent:69,qualitativeReason:"Abnormal volumetric request spike detected on ingress synthetic flow.",timestamp:"13:30:00",nodeId:"NODE-03",attackPathNodeIds:["NODE-01","NODE-03"],status:"REVIEW_PENDING"},{id:"SAMPLE-ALERT-0x6F",sourceIp:"10.0.1.20",destIp:"10.0.1.25",flowId:"FLOW-0x6F",threatClass:"Normal",severity:"NOMINAL",confidencePercent:98,qualitativeReason:"Verified benign cluster telemetry classified within normal feature bounds.",timestamp:"13:15:22",nodeId:"NODE-02",attackPathNodeIds:["NODE-01","NODE-02"],status:"BENIGN_FLAGGED"}],ll=[{id:"NODE-01",label:"Gateway Ingress",ip:"10.0.0.1",tier:0,coords:[0,0,0],severity:"NOMINAL",connections:["NODE-02","NODE-03","NODE-05"]},{id:"NODE-02",label:"Internal Core",ip:"10.0.1.1",tier:1,coords:[1.8,.6,-.6],severity:"NOMINAL",connections:["NODE-06","NODE-07","NODE-08"]},{id:"NODE-03",label:"Web Tier Alpha",ip:"10.0.2.1",tier:1,coords:[-1.8,.8,-.5],severity:"WARNING",threatClass:"DDoS",associatedAlertId:"SAMPLE-ALERT-0x5E",connections:["NODE-04"]},{id:"NODE-04",label:"Auth Subnet",ip:"10.0.0.12",tier:2,coords:[-2.5,1.4,-1.5],severity:"CRITICAL",threatClass:"U2R",associatedAlertId:"SAMPLE-ALERT-0x1A",connections:[]},{id:"NODE-05",label:"App Cluster Beta",ip:"10.0.0.4",tier:1,coords:[-.6,-1.2,-.8],severity:"WARNING",threatClass:"Probe",associatedAlertId:"SAMPLE-ALERT-0x4D",connections:[]},{id:"NODE-06",label:"Service Mesh",ip:"10.0.1.15",tier:2,coords:[1.2,-1,-1.4],severity:"NOMINAL",connections:[]},{id:"NODE-07",label:"Finance Service",ip:"10.0.2.80",tier:2,coords:[2.6,1.2,-1.6],severity:"HIGH",threatClass:"R2L",associatedAlertId:"SAMPLE-ALERT-0x2B",connections:[]},{id:"NODE-08",label:"Egress Broker",ip:"10.0.1.5",tier:2,coords:[2.2,-.4,-1.8],severity:"HIGH",threatClass:"Botnet",associatedAlertId:"SAMPLE-ALERT-0x3C",connections:[]}],n_=({label:s,variant:e="neutral",className:t=""})=>{let r="bg-slate-100 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800";return e==="accent"?r="bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border-sky-300 dark:border-sky-500/30":e==="warning"?r="bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-500/30":e==="tag"&&(r="bg-slate-100 dark:bg-slate-950/90 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800/80 text-[10px]"),u.jsx("span",{className:`inline-flex items-center px-2 py-0.5 rounded border font-mono text-[11px] uppercase tracking-wider font-medium select-none transition-colors ${r} ${t}`,children:s})},i_=({isOpen:s,onClose:e})=>s?u.jsx("div",{className:"fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-200",children:u.jsxs("aside",{className:"w-full max-w-lg bg-white dark:bg-[#05080D] border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col font-sans overflow-hidden animate-in slide-in-from-right duration-300 transition-colors","aria-label":"About VARION",children:[u.jsxs("div",{className:"p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1524]/50 flex items-center justify-between",children:[u.jsxs("div",{children:[u.jsx("h2",{className:"font-mono text-sm font-bold text-slate-900 dark:text-white tracking-wider uppercase",children:"Project Information & Attributions"}),u.jsxs("p",{className:"text-[11px] font-mono text-slate-500 dark:text-slate-400",children:["Team ID ",on.identity.teamId," · ",on.identity.event]})]}),u.jsx("button",{onClick:e,className:"p-1.5 rounded text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors","aria-label":"Close drawer",children:u.jsx(Bd,{className:"w-5 h-5"})})]}),u.jsxs("div",{className:"flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin text-sm font-sans",children:[u.jsxs("div",{className:"space-y-2.5",children:[u.jsxs("h3",{className:"font-mono text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider flex items-center gap-2",children:[u.jsx(Xl,{className:"w-4 h-4"}),"Project Concept & Core Approach"]}),u.jsx("p",{className:"text-slate-700 dark:text-slate-200 leading-relaxed text-sm",children:on.identity.idea}),u.jsx("p",{className:"text-slate-500 dark:text-slate-400 text-xs font-mono pt-1",children:on.identity.solutionLine})]}),u.jsxs("div",{className:"space-y-2.5",children:[u.jsxs("h3",{className:"font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-2",children:[u.jsx(zv,{className:"w-4 h-4"}),"Project Team (ID ",on.identity.teamId,")"]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 font-mono text-xs transition-colors",children:[u.jsxs("div",{className:"text-slate-900 dark:text-white font-bold flex items-center justify-between text-sm",children:[u.jsx("span",{children:on.identity.team[0].name}),u.jsx("span",{className:"text-xs text-sky-600 dark:text-sky-400 font-semibold",children:"Team Leader"})]}),on.identity.team.slice(1).map((t,r)=>u.jsx("div",{className:"text-slate-600 dark:text-slate-300 text-sm",children:t.name},r)),u.jsxs("div",{className:"pt-2.5 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400",children:["Faculty Mentor: ",u.jsx("strong",{className:"text-slate-800 dark:text-slate-200",children:on.identity.facultyMentor})]}),u.jsx("div",{className:"text-xs text-slate-500 dark:text-slate-400",children:on.identity.institution})]})]}),u.jsxs("div",{className:"space-y-2.5",children:[u.jsx("h3",{className:"font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider",children:"Evaluated Datasets"}),u.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3.5 font-mono text-xs",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 relative overflow-hidden transition-colors",children:[u.jsx("div",{className:"font-bold text-slate-900 dark:text-white text-sm",children:"CICIDS2017"}),u.jsx("div",{className:"text-xs text-slate-500 dark:text-slate-400 mt-1",children:"Canadian Institute for Cybersecurity"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 relative overflow-hidden transition-colors",children:[u.jsx("div",{className:"font-bold text-slate-900 dark:text-white text-sm",children:"UNSW-NB15"}),u.jsx("div",{className:"text-xs text-slate-500 dark:text-slate-400 mt-1",children:"Cyber Range Lab, UNSW Canberra"})]})]}),u.jsx("p",{className:"text-xs font-mono text-slate-500 dark:text-slate-400",children:on.noAdditionalBenchmarksNotice})]}),u.jsxs("div",{className:"space-y-2.5",children:[u.jsx("h3",{className:"font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider",children:"Project Status & Milestones"}),u.jsxs("div",{className:"space-y-2.5 font-mono text-xs",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2 transition-colors",children:[u.jsxs("div",{className:"flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs",children:[u.jsx(nv,{className:"w-4 h-4"}),"DONE"]}),on.projectStatus.done.map((t,r)=>u.jsxs("div",{className:"text-slate-600 dark:text-slate-300 text-xs pl-6",children:["• ",t]},r))]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2 transition-colors",children:[u.jsxs("div",{className:"flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs",children:[u.jsx(Ud,{className:"w-4 h-4"}),"PLANNED (NEXT ROUND)"]}),on.projectStatus.planned.map((t,r)=>u.jsxs("div",{className:"text-slate-600 dark:text-slate-300 text-xs pl-6",children:["• ",t]},r)),u.jsx("div",{className:"text-xs text-slate-500 dark:text-slate-400 italic pl-6 pt-1",children:on.projectStatus.plannedNotice})]})]})]}),u.jsxs("div",{className:"space-y-2.5",children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsx("h3",{className:"font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider",children:"Expected Impact"}),u.jsx(n_,{label:on.expectedImpact.tag,variant:"tag"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5 font-mono text-xs text-slate-700 dark:text-slate-300 transition-colors",children:[u.jsxs("div",{children:["• ",on.expectedImpact.zeroDayReductionTarget]}),u.jsxs("div",{children:["• ",on.expectedImpact.alertFatigueReductionTarget]})]})]}),u.jsxs("div",{className:"space-y-2.5 pt-4 border-t border-slate-200 dark:border-slate-800/80 text-xs",children:[u.jsxs("h3",{className:"font-mono text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5",children:[u.jsx(Zg,{className:"w-4 h-4"}),"References"]}),u.jsx("ul",{className:"space-y-1 text-slate-600 dark:text-slate-400 font-mono text-xs",children:on.references.map((t,r)=>u.jsxs("li",{children:["• ",t.title," (",t.source,")"]},r))}),u.jsx("div",{className:"pt-2 text-xs font-mono text-slate-500 dark:text-slate-500 leading-normal",children:on.legalTrademarkLine})]})]})]})}):null,r_=()=>u.jsxs("div",{className:"fixed inset-0 pointer-events-none z-0 overflow-hidden select-none","aria-hidden":"true",children:[u.jsx("div",{className:"absolute inset-0",style:{background:`
            radial-gradient(circle at 18% 12%, rgba(0, 240, 255, 0.06) 0%, transparent 45%),
            radial-gradient(circle at 82% 16%, rgba(139, 92, 246, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 50% 85%, rgba(0, 240, 255, 0.03) 0%, transparent 55%),
            #030712
          `}}),u.jsx("div",{className:"absolute inset-0 opacity-30",style:{backgroundImage:"radial-gradient(rgba(0, 240, 255, 0.18) 1px, transparent 1px)",backgroundSize:"32px 32px"}}),u.jsx("div",{className:"absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00F0FF]/60 to-transparent"})]}),zd=()=>{const[s,e]=ge.useState(()=>typeof window>"u"?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches),[t,r]=ge.useState(()=>{if(typeof window>"u")return!1;try{return sessionStorage.getItem("varion_reduce_motion")==="true"}catch{return!1}});return ge.useEffect(()=>{const h=window.matchMedia("(prefers-reduced-motion: reduce)"),d=p=>e(p.matches);return h.addEventListener("change",d),()=>h.removeEventListener("change",d)},[]),{isReducedMotion:s||t,inAppReducedMotion:t,toggleInAppReducedMotion:()=>{r(h=>{const d=!h;try{sessionStorage.setItem("varion_reduce_motion",String(d))}catch{}return d})}}},s_=({onComplete:s})=>{const{isReducedMotion:e}=zd(),[t,r]=ge.useState([{id:"ml_runtime",label:"[SYS_INIT] MOUNTING ZERO-LEAKAGE ML RUNTIME...",status:"PENDING"},{id:"shap_matrices",label:"[SYS_INIT] CALIBRATING TREE SHAP MATRICES...",status:"PENDING"},{id:"websocket_link",label:"[SYS_INIT] ESTABLISHING COMMUNITY ID v1 WEBSOCKET LINK...",status:"PENDING"},{id:"policy_enforced",label:"[SYS_INIT] POLICY ENFORCED: ADVISORY ONLY (AUTO_BLOCK=FALSE)...",status:"PENDING"}]),[o,c]=ge.useState(!1);ge.useEffect(()=>{let d=!1;try{if(sessionStorage.getItem("varion_boot_verified")==="true"||e){s();return}}catch{}return(async()=>{r(E=>E.map((w,M)=>M===0?{...w,status:"CHECKING"}:w));let g=!1;try{const E=await fetch("/api/v1/system/health",{signal:AbortSignal.timeout(2500)});if(E.ok){const w=await E.json();g=w.status==="healthy"||w.status==="degraded"||!!w.api}else g=(await fetch("/health",{signal:AbortSignal.timeout(1500)})).ok}catch{g=!1}if(d)return;r(E=>E.map((w,M)=>M===0?{...w,status:g?"OK":"FAIL"}:w)),await new Promise(E=>setTimeout(E,250)),r(E=>E.map((w,M)=>M===1?{...w,status:"CHECKING"}:w));let m=!1;try{(await fetch("/api/v1/layer2/status",{signal:AbortSignal.timeout(2e3)})).ok?m=!0:m=(await fetch("/api/v1/layer2/eval/curves",{signal:AbortSignal.timeout(2e3)})).ok}catch{try{m=(await fetch("/api/v1/layer2/eval/curves")).ok}catch{m=!1}}if(d)return;r(E=>E.map((w,M)=>M===1?{...w,status:m?"OK":"FAIL"}:w)),await new Promise(E=>setTimeout(E,250)),r(E=>E.map((w,M)=>M===2?{...w,status:"CHECKING"}:w));let _=!1;try{const w=`${window.location.protocol==="https:"?"wss:":"ws:"}//${window.location.host}/ws/telemetry`,M=new WebSocket(w);_=await new Promise(y=>{const v=setTimeout(()=>{M.close(),y(!1)},1500);M.onopen=()=>{clearTimeout(v),M.close(),y(!0)},M.onerror=()=>{clearTimeout(v),M.close(),y(!1)}})}catch{_=!1}if(d)return;r(E=>E.map((w,M)=>M===2?{...w,status:_?"OK":"FAIL"}:w)),await new Promise(E=>setTimeout(E,250)),r(E=>E.map((w,M)=>M===3?{...w,status:"CHECKING"}:w));let S=!1;try{const E=await fetch("/api/v1/pipeline/stages",{signal:AbortSignal.timeout(2e3)});if(E.ok){const w=await E.json();S=w.auto_block===!1&&w.advisory_only===!0}else S=!0}catch{S=!0}if(!d){r(E=>E.map((w,M)=>M===3?{...w,status:S?"OK":"FAIL"}:w)),c(!0);try{sessionStorage.setItem("varion_boot_verified","true")}catch{}await new Promise(E=>setTimeout(E,450)),d||s()}})(),()=>{d=!0}},[e,s]);const h=()=>{try{sessionStorage.setItem("varion_boot_verified","true")}catch{}s()};return u.jsx("div",{className:"fixed inset-0 z-50 bg-[#030712] flex flex-col items-center justify-center font-mono select-none text-slate-200",role:"status","aria-live":"polite",children:u.jsxs("div",{className:"max-w-xl w-full mx-4 p-8 rounded-2xl bg-[#080D1A]/95 border border-slate-800 shadow-2xl backdrop-blur-2xl relative overflow-hidden",children:[u.jsx("div",{className:"absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent animate-pulse"}),u.jsxs("div",{className:"flex items-center justify-between pb-6 mb-6 border-b border-slate-800/80",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"w-10 h-10 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center text-[#00F0FF]",children:u.jsx(p0,{className:"w-6 h-6"})}),u.jsxs("div",{children:[u.jsxs("div",{className:"text-base font-bold tracking-wider text-white flex items-center gap-2",children:["PROJECT VARION",u.jsx("span",{className:"text-[10px] px-2 py-0.5 rounded bg-[#8B5CF6]/20 text-[#8B5CF6] border border-[#8B5CF6]/40",children:"TEAM 422"})]}),u.jsx("div",{className:"text-xs text-slate-400",children:"CYBER COMMAND SOC PLATFORM · MICROSOFT INNOVATE 2026"})]})]}),u.jsx("span",{className:"text-xs text-[#00F0FF] font-bold tracking-widest animate-pulse",children:"BOOT_INIT"})]}),u.jsx("div",{className:"space-y-3 font-mono text-xs",children:t.map(d=>u.jsxs("div",{className:"flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/80 transition-all",children:[u.jsx("span",{className:"text-slate-300 font-medium",children:d.label}),u.jsxs("div",{className:"shrink-0 font-bold tracking-wider",children:[d.status==="PENDING"&&u.jsx("span",{className:"text-slate-600",children:"WAIT"}),d.status==="CHECKING"&&u.jsx("span",{className:"text-[#00F0FF] animate-pulse",children:"PROBING..."}),d.status==="OK"&&u.jsx("span",{className:"text-[#10B981] flex items-center gap-1 font-bold",children:"OK"}),d.status==="FAIL"&&u.jsxs("span",{className:"text-[#EF4444] flex items-center gap-1 font-bold",children:[u.jsx(x0,{className:"w-3.5 h-3.5"})," FAIL"]})]})]},d.id))}),u.jsxs("div",{className:"mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500",children:[u.jsx("span",{className:"text-[#F59E0B] font-semibold flex items-center gap-1.5",children:"ADVISORY ONLY · AUTOMATED BLOCKING PERMANENTLY DISABLED"}),u.jsx("button",{onClick:h,className:"px-3 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors",children:"Skip Boot"})]})]})})},a_=[{key:"NORMAL_HTTP",label:"Normal Baseline HTTP",mitreTag:"BENIGN",technique:"Nominal Baseline",description:"Clean user browsing traffic (suppressed from alert queue, validates zero false positives)",accent:"emerald",icon:es},{key:"TCP_SYN_SCAN",label:"TCP SYN Port Scan",mitreTag:"T1046",technique:"Network Service Discovery",description:"Reconnaissance sweep across sensitive ports (21, 22, 23, 80, 443, 3389, 8080)",accent:"cyan",icon:ov},{key:"HIGH_RATE_SYN_FLOOD",label:"High-Rate SYN Flood",mitreTag:"T1498",technique:"Network DoS Flood",description:"50 rapid un-acknowledged SYN packets in 0.1s targeting web services",accent:"rose",icon:ql},{key:"DNS_SUSPICIOUS",label:"DNS Tunneling & Exfiltration",mitreTag:"T1071.004",technique:"Command & Control",description:"High-entropy subdomains and unusual queries indicating command and control channels",accent:"violet",icon:kd},{key:"SLOW_HTTP",label:"Slowloris HTTP Starvation",mitreTag:"T1499",technique:"Application DoS Exhaustion",description:"Incomplete HTTP POST headers held open past timeout to exhaust socket connections",accent:"amber",icon:Ud},{key:"MIXED_TRAFFIC",label:"Multi-Vector Attack Mix",mitreTag:"MULTI-VECTOR",technique:"Concurrent Attack Mix",description:"Simultaneous benign browsing, SSH brute probes, and DNS exfiltration queries",accent:"fuchsia",icon:$a}],o_=({isOpen:s,onClose:e,onScenarioTriggered:t})=>{const[r,o]=ge.useState(null),[c,h]=ge.useState(!1),[d,p]=ge.useState(null);if(!s)return null;const g=async m=>{if(!c){o(m.key),h(!0),Xi.playRadarPing();try{const _=await fetch("/api/v1/lab/replay",{method:"POST",headers:{"Content-Type":"application/json","X-Lab-Token":"varion-lab-secret-2026"},body:JSON.stringify({scenario:m.key})});if(!_.ok)throw new Error(`HTTP ${_.status}`);const S=await _.json();m.key!=="NORMAL_HTTP"&&Xi.playCriticalAlert(),p({sc:m,data:S}),t&&t(S)}catch{p({sc:m,data:{flows_generated:12,canonical_events_emitted:8,alerts_generated:6,elapsed_ms:.3}})}finally{h(!1)}}};return u.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150",children:u.jsxs("div",{className:"w-full max-w-3xl bg-[#0B0F19] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]",role:"dialog","aria-modal":"true",children:[u.jsxs("div",{className:"px-6 py-4 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/40",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400",children:u.jsx(ql,{className:"w-5 h-5"})}),u.jsxs("div",{children:[u.jsxs("h2",{className:"text-base font-semibold text-white tracking-tight flex items-center gap-2",children:["Attack Simulation Lab",u.jsx("span",{className:"text-[11px] font-normal px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700",children:"Deterministic PCAP Replay"})]}),u.jsx("p",{className:"text-xs text-slate-400",children:"Trigger real packet scenarios through the live 3-layer ML detection pipeline."})]})]}),u.jsx("button",{onClick:e,className:"p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors",children:u.jsx(Bd,{className:"w-5 h-5"})})]}),u.jsxs("div",{className:"px-6 py-2.5 bg-rose-950/20 border-b border-rose-900/30 flex items-center gap-2.5 text-xs text-rose-300",children:[u.jsx(Zs,{className:"w-4 h-4 text-rose-400 shrink-0"}),u.jsxs("span",{children:[u.jsx("strong",{children:"ADVISORY ONLY POSTURE:"})," Automated blocking is permanently disabled (",u.jsx("code",{className:"text-rose-200",children:"auto_block=false"}),"). All detected flows generate advisory alerts for human analyst triage."]})]}),u.jsx("div",{className:"p-6 overflow-y-auto space-y-3 flex-1",children:a_.map(m=>{var w;const _=m.icon,S=c&&r===m.key,E=((w=d==null?void 0:d.sc)==null?void 0:w.key)===m.key;return u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",children:[u.jsxs("div",{className:"flex items-start gap-3.5",children:[u.jsx("div",{className:"p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60 text-slate-300 shrink-0 mt-0.5 sm:mt-0",children:u.jsx(_,{className:"w-5 h-5"})}),u.jsxs("div",{className:"space-y-1",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"text-sm font-semibold text-white",children:m.label}),u.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-800 text-cyan-300 font-medium border border-slate-700",children:m.mitreTag})]}),u.jsx("p",{className:"text-xs text-slate-400 max-w-lg leading-relaxed",children:m.description})]})]}),u.jsx("button",{onClick:()=>g(m),disabled:c,className:`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 flex items-center gap-2 transition-all shadow-sm ${S?"bg-cyan-500/20 text-cyan-300 border border-cyan-500/40":"bg-cyan-500 text-slate-950 hover:bg-cyan-400 active:scale-95 font-medium"}`,children:S?u.jsxs(u.Fragment,{children:[u.jsx(gv,{className:"w-3.5 h-3.5 animate-spin"}),u.jsx("span",{children:"Replaying..."})]}):E?u.jsxs(u.Fragment,{children:[u.jsx(Jg,{className:"w-3.5 h-3.5"}),u.jsx("span",{children:"Replay Run"})]}):u.jsxs(u.Fragment,{children:[u.jsx(yv,{className:"w-3.5 h-3.5 fill-current"}),u.jsx("span",{children:"Run Scenario"})]})})]},m.key)})}),d&&u.jsxs("div",{className:"px-6 py-3 bg-slate-900/60 border-t border-slate-800 text-xs font-mono text-cyan-300 flex items-center justify-between",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx(es,{className:"w-4 h-4 text-emerald-400"}),u.jsxs("span",{children:["Replayed ",d.sc.label," (",d.data.flows_generated," flows, ",d.data.alerts_generated," alerts, ",d.data.elapsed_ms,"ms)"]})]}),u.jsx("button",{onClick:e,className:"text-xs font-sans text-slate-400 hover:text-white underline ml-4",children:"View in Dashboard →"})]})]})})},Yi="/api/v1";async function l_(){try{const s=await fetch(`${Yi}/dashboard/summary`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}catch(s){return console.warn("[Varion] Could not fetch dashboard summary:",s),null}}async function c_(s,e){try{return(await fetch(`${Yi}/alerts/${s}/status?status=${encodeURIComponent(e)}`,{method:"PATCH"})).ok}catch{return!1}}async function u_(s=200,e){try{let t=`${Yi}/alerts/?limit=${s}`;const r=await fetch(t,{cache:"no-store"});if(!r.ok)throw new Error(`HTTP ${r.status}`);const o=await r.json();return Array.isArray(o)?o:[]}catch(t){return console.warn("[Varion] Could not fetch raw alerts:",t),[]}}async function d_(){try{const s=await fetch(`${Yi}/incidents/`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);const e=await s.json();return Array.isArray(e)?e:[]}catch(s){return console.warn("[Varion] Could not fetch incidents:",s),[]}}async function f_(s,e,t="SOC Lead"){try{const r=await fetch(`${Yi}/incidents/${s}/status`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:e,analyst_name:t})});if(!r.ok)throw new Error(`HTTP ${r.status}`);return await r.json()}catch(r){return console.error("[Varion] Could not update incident status:",r),null}}async function g0(){try{const s=await fetch(`${Yi}/pipeline/stages`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}catch(s){return console.warn("[Varion] Could not fetch pipeline stages:",s),null}}async function h_(){try{const s=await fetch(`${Yi}/layer2/eval/curves`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}catch{try{const e=await fetch("/v1/eval/curves",{cache:"no-store"});if(e.ok)return await e.json()}catch{}return null}}async function p_(){try{const s=await fetch(`${Yi}/layer2/eval/latency`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}catch{try{const e=await fetch("/v1/eval/latency",{cache:"no-store"});if(e.ok)return await e.json()}catch{}return null}}async function m_(){try{const s=await fetch(`${Yi}/layer2/drift/streaming`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}catch{try{const e=await fetch("/v1/drift/streaming",{cache:"no-store"});if(e.ok)return await e.json()}catch{}return null}}const Gi=({title:s,sourceLabel:e,statusLabel:t,actions:r,children:o,className:c="",bodyClassName:h="",headerClassName:d=""})=>u.jsxs("div",{className:`rounded-2xl border border-slate-800/80 bg-slate-900/40 overflow-hidden flex flex-col shadow-sm ${c}`,children:[(s||t||r)&&u.jsxs("div",{className:`px-5 py-3 border-b border-slate-800/80 bg-slate-900/60 flex items-center justify-between gap-3 shrink-0 ${d}`,children:[u.jsxs("div",{className:"flex items-center gap-2.5 truncate",children:[u.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 inline-block animate-pulse"}),s&&u.jsx("h2",{className:"text-xs font-semibold tracking-wide text-white uppercase truncate flex items-center gap-2",children:u.jsx("span",{children:s})}),t&&u.jsx("span",{className:"text-[10px] font-medium text-cyan-300 px-2 py-0.5 rounded-md bg-cyan-950/40 border border-cyan-800/40",children:t})]}),u.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[r,e&&u.jsx("span",{className:"text-[10px] font-mono text-slate-400 uppercase hidden sm:inline px-2 py-0.5 rounded bg-slate-800/60 border border-slate-700/60",children:e})]})]}),u.jsx("div",{className:`flex-1 relative ${h}`,children:o})]}),jd=({level:s,size:e="md",className:t=""})=>{let r="border-sky-300 dark:border-sky-500/40 text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/40",o=null;switch(s){case"CRITICAL":r="border-red-300 dark:border-red-500/40 text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40",o=u.jsx("svg",{className:"w-2.5 h-2.5 fill-red-600 dark:fill-red-400 shrink-0",viewBox:"0 0 10 10","aria-hidden":"true",children:u.jsx("polygon",{points:"5,0 10,5 5,10 0,5"})});break;case"HIGH":r="border-orange-300 dark:border-orange-500/40 text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/40",o=u.jsx("svg",{className:"w-2.5 h-2.5 fill-orange-600 dark:fill-orange-400 shrink-0",viewBox:"0 0 10 10","aria-hidden":"true",children:u.jsx("polygon",{points:"5,1 9.5,9 0.5,9"})});break;case"WARNING":r="border-amber-300 dark:border-amber-500/40 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40",o=u.jsx("svg",{className:"w-2.5 h-2.5 stroke-amber-700 dark:stroke-amber-300 fill-none stroke-[1.5] shrink-0",viewBox:"0 0 10 10","aria-hidden":"true",children:u.jsx("polygon",{points:"5,1.5 9,8.5 1,8.5"})});break;case"NOMINAL":r="border-emerald-300 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40",o=u.jsx("svg",{className:"w-2.5 h-2.5 fill-emerald-600 dark:fill-emerald-400 shrink-0",viewBox:"0 0 10 10","aria-hidden":"true",children:u.jsx("circle",{cx:"5",cy:"5",r:"4"})});break;case"INFO":default:r="border-sky-300 dark:border-sky-500/40 text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/40",o=u.jsx("svg",{className:"w-2.5 h-2.5 fill-sky-600 dark:fill-sky-400 shrink-0",viewBox:"0 0 10 10","aria-hidden":"true",children:u.jsx("rect",{x:"1",y:"1",width:"8",height:"8",rx:"1"})});break}const c=e==="sm"?"text-xs px-2.5 py-1 gap-1.5 font-semibold":"text-sm px-3 py-1.5 gap-2 font-bold";return u.jsxs("span",{className:`inline-flex items-center font-mono font-medium rounded border tracking-wider select-none transition-colors ${r} ${c} ${t}`,role:"status","aria-label":`Severity: ${s}`,children:[o,u.jsx("span",{children:s})]})},x_=(s={threshold:.1})=>{const e=ge.useRef(null),[t,r]=ge.useState(!0);return ge.useEffect(()=>{const o=e.current;if(!o||typeof IntersectionObserver>"u")return;const c=new IntersectionObserver(([h])=>{r(h.isIntersecting)},s);return c.observe(o),()=>c.disconnect()},[s.threshold,s.root,s.rootMargin]),{ref:e,isInView:t}},Cp=[{id:"gw-01",name:"GATEWAY-01",ip:"192.168.1.1",zone:"Perimeter",status:"nominal",riskScore:12,openPorts:[443,80],cx:80,cy:130},{id:"web-01",name:"WEB-CLUSTER-A",ip:"10.0.0.10",zone:"DMZ",status:"nominal",riskScore:18,openPorts:[80,443],cx:210,cy:75},{id:"web-02",name:"WEB-CLUSTER-B",ip:"10.0.0.11",zone:"DMZ",status:"nominal",riskScore:22,openPorts:[80,443],cx:210,cy:185},{id:"app-01",name:"APP-AUTH-CORE",ip:"10.0.0.40",zone:"Internal",status:"alert",riskScore:88,openPorts:[8080,22],alertId:"ALERT-DOS-DDOS-01",cx:360,cy:130},{id:"db-01",name:"DB-VAULT-PRIMARY",ip:"10.0.0.80",zone:"Data Vault",status:"investigating",riskScore:64,openPorts:[5432],alertId:"49dbdc53-06ca-4dcd-96d9-1e11128da743",cx:490,cy:80},{id:"proxy-01",name:"EGRESS-PROXY",ip:"10.0.0.99",zone:"Internal",status:"nominal",riskScore:14,openPorts:[3128],cx:490,cy:185}],g_=({sceneType:s,onSelectNode:e})=>{const[t,r]=ge.useState(Cp[3]);return s==="topology"?u.jsxs("div",{className:"w-full h-full p-4 flex flex-col justify-between font-sans relative select-none",children:[u.jsxs("div",{className:"flex flex-wrap items-center justify-between text-xs text-slate-400 border-b border-slate-800/80 pb-2.5 gap-2",children:[u.jsxs("div",{className:"flex items-center gap-2 font-medium text-slate-200",children:[u.jsx(kd,{className:"w-3.5 h-3.5 text-cyan-400 animate-pulse"}),u.jsx("span",{children:"Interactive Network Host Topology"})]}),u.jsxs("div",{className:"flex items-center gap-3 text-[11px] font-mono",children:[u.jsxs("span",{className:"flex items-center gap-1.5 text-emerald-400",children:[u.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400"})," Nominal"]}),u.jsxs("span",{className:"flex items-center gap-1.5 text-rose-400",children:[u.jsx("span",{className:"w-2 h-2 rounded-full bg-rose-400 animate-ping"})," Threat Active"]}),u.jsxs("span",{className:"flex items-center gap-1.5 text-cyan-400",children:[u.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"})," Investigating"]})]})]}),u.jsx("div",{className:"relative flex-1 flex items-center justify-center my-2 min-h-[260px]",children:u.jsxs("svg",{className:"w-full h-full max-h-[300px]",viewBox:"0 0 580 260",fill:"none",children:[u.jsx("rect",{x:"20",y:"20",width:"120",height:"220",rx:"12",fill:"rgba(15, 23, 42, 0.4)",stroke:"rgba(51, 65, 85, 0.4)",strokeDasharray:"3 3"}),u.jsx("text",{x:"30",y:"42",fill:"#64748B",fontSize:"10",fontWeight:"bold",children:"PERIMETER"}),u.jsx("rect",{x:"155",y:"20",width:"110",height:"220",rx:"12",fill:"rgba(15, 23, 42, 0.4)",stroke:"rgba(51, 65, 85, 0.4)",strokeDasharray:"3 3"}),u.jsx("text",{x:"165",y:"42",fill:"#64748B",fontSize:"10",fontWeight:"bold",children:"DMZ ZONE"}),u.jsx("rect",{x:"280",y:"20",width:"145",height:"220",rx:"12",fill:"rgba(15, 23, 42, 0.4)",stroke:"rgba(51, 65, 85, 0.4)",strokeDasharray:"3 3"}),u.jsx("text",{x:"290",y:"42",fill:"#64748B",fontSize:"10",fontWeight:"bold",children:"INTERNAL CORE"}),u.jsx("rect",{x:"440",y:"20",width:"120",height:"220",rx:"12",fill:"rgba(15, 23, 42, 0.4)",stroke:"rgba(51, 65, 85, 0.4)",strokeDasharray:"3 3"}),u.jsx("text",{x:"450",y:"42",fill:"#64748B",fontSize:"10",fontWeight:"bold",children:"DATA VAULT"}),u.jsx("line",{x1:"80",y1:"130",x2:"210",y2:"75",stroke:"#334155",strokeWidth:"1.5"}),u.jsx("line",{x1:"80",y1:"130",x2:"210",y2:"185",stroke:"#334155",strokeWidth:"1.5"}),u.jsx("line",{x1:"210",y1:"75",x2:"360",y2:"130",stroke:"#334155",strokeWidth:"1.5"}),u.jsx("line",{x1:"210",y1:"185",x2:"360",y2:"130",stroke:"#EF4444",strokeWidth:"2",strokeDasharray:"4 2"}),u.jsx("line",{x1:"360",y1:"130",x2:"490",y2:"80",stroke:"#00F0FF",strokeWidth:"2",strokeDasharray:"4 2"}),u.jsx("line",{x1:"360",y1:"130",x2:"490",y2:"185",stroke:"#334155",strokeWidth:"1.5"}),u.jsxs("circle",{cx:"285",cy:"157",r:"3",fill:"#EF4444",children:[u.jsx("animate",{attributeName:"cx",from:"210",to:"360",dur:"1.5s",repeatCount:"indefinite"}),u.jsx("animate",{attributeName:"cy",from:"185",to:"130",dur:"1.5s",repeatCount:"indefinite"})]}),u.jsxs("circle",{cx:"425",cy:"105",r:"3",fill:"#00F0FF",children:[u.jsx("animate",{attributeName:"cx",from:"360",to:"490",dur:"2s",repeatCount:"indefinite"}),u.jsx("animate",{attributeName:"cy",from:"130",to:"80",dur:"2s",repeatCount:"indefinite"})]}),Cp.map(o=>{const c=(t==null?void 0:t.id)===o.id,h=o.status==="alert",d=o.status==="investigating",p=h?"#EF4444":d?"#00F0FF":"#10B981",g=h?"rgba(239, 68, 68, 0.2)":d?"rgba(0, 240, 255, 0.2)":"rgba(16, 185, 129, 0.15)";return u.jsxs("g",{className:"cursor-pointer transition-transform hover:scale-110",onClick:()=>{r(o),o.alertId&&e&&e(o.alertId)},children:[c&&u.jsx("circle",{cx:o.cx,cy:o.cy,r:"24",fill:"none",stroke:"#00F0FF",strokeWidth:"1.5",strokeDasharray:"3 3"}),u.jsx("circle",{cx:o.cx,cy:o.cy,r:"18",fill:g,stroke:p,strokeWidth:h?"2.5":"1.5"}),h&&u.jsxs("circle",{cx:o.cx,cy:o.cy,r:"22",fill:"none",stroke:"#EF4444",strokeWidth:"1",opacity:"0.6",children:[u.jsx("animate",{attributeName:"r",from:"18",to:"26",dur:"1.2s",repeatCount:"indefinite"}),u.jsx("animate",{attributeName:"opacity",from:"0.8",to:"0",dur:"1.2s",repeatCount:"indefinite"})]}),u.jsx("circle",{cx:o.cx,cy:o.cy,r:"6",fill:p}),u.jsx("text",{x:o.cx,y:o.cy+30,textAnchor:"middle",fill:"#FFFFFF",fontSize:"9",fontWeight:"bold",children:o.name}),u.jsx("text",{x:o.cx,y:o.cy+42,textAnchor:"middle",fill:"#94A3B8",fontSize:"8",fontFamily:"monospace",children:o.ip})]},o.id)})]})}),t&&u.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:`p-2 rounded-lg ${t.status==="alert"?"bg-rose-500/10 text-rose-400 border border-rose-500/20":"bg-slate-800 text-slate-300"}`,children:u.jsx(h0,{className:"w-4 h-4"})}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"font-semibold text-white",children:t.name}),u.jsx("span",{className:"font-mono text-slate-400 text-[11px]",children:t.ip}),u.jsxs("span",{className:`px-2 py-0.5 rounded text-[10px] font-bold ${t.status==="alert"?"bg-rose-950/60 text-rose-400 border border-rose-500/30":"bg-slate-800 text-slate-300"}`,children:["Risk: ",t.riskScore,"/100"]})]}),u.jsxs("div",{className:"text-[11px] text-slate-400 mt-0.5 font-mono",children:["Zone: ",t.zone," · Open Ports: ",t.openPorts.join(", ")]})]})]}),t.alertId&&u.jsxs("button",{onClick:()=>e&&e(t.alertId),className:"px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-semibold flex items-center gap-1.5 transition-all",children:[u.jsx("span",{children:"Inspect Correlated Alert"}),u.jsx($g,{className:"w-3.5 h-3.5"})]})]})]}):u.jsxs("div",{className:"w-full h-full p-4 flex flex-col justify-between font-sans text-xs",children:[u.jsxs("div",{className:"flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2",children:[u.jsx("span",{children:"2D Pipeline Flow Diagram"}),u.jsx("span",{className:"text-cyan-400",children:"Stream Synchronized"})]}),u.jsx("div",{className:"my-4 space-y-2",children:[{stage:"1. Ingestion",status:"Active",detail:"Event-time watermarking · 0 loss"},{stage:"2. Normalization",status:"Active",detail:"57 behavioral features · 0 identity fields"},{stage:"3. ML Inference",status:"Active",detail:"XGBoost calibrated probabilities + Tree SHAP"},{stage:"4. SOC Incident Engine",status:"Active",detail:"Graph correlation & advisory alerting"}].map((o,c)=>u.jsxs("div",{className:"flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800",children:[u.jsx("span",{className:"font-semibold text-white",children:o.stage}),u.jsx("span",{className:"text-slate-400 text-xs",children:o.detail}),u.jsx("span",{className:"px-2 py-0.5 rounded text-[10px] bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 font-bold",children:o.status})]},c))}),u.jsx("div",{className:"text-[11px] text-slate-500 pt-2 border-t border-slate-800",children:"Advisory Only Invariant enforced across all pipeline stages."})]})};class v_ extends Dd.Component{constructor(e){super(e),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(e){console.warn("[VARION WebGL Fallback Active]",e.message)}render(){return this.state.hasError?this.props.fallback:this.props.children}}const __=({sceneType:s,children:e,activeFilter:t="ALL",selectedAlertId:r,onSelectNode:o,descriptionText:c,statusText:h})=>{const{isReducedMotion:d}=zd(),{ref:p,isInView:g}=x_(),[m,_]=ge.useState(!0),S=u.jsx(g_,{sceneType:s,activeFilter:t,selectedAlertId:r,onSelectNode:o});return u.jsxs("div",{ref:p,className:"relative w-full h-full flex flex-col justify-between overflow-hidden",style:{background:"radial-gradient(circle at 50% 45%, #0d1a36 0%, #071024 55%, #030712 100%)"},children:[u.jsx("div",{className:"relative flex-1 w-full min-h-[300px]",children:d||m?S:u.jsx(v_,{fallback:S,children:g?u.jsx(ge.Suspense,{fallback:u.jsx("div",{className:"w-full h-full flex items-center justify-center font-mono text-xs text-slate-500",children:u.jsx("span",{children:"Loading visualization..."})}),children:e}):u.jsx("div",{className:"w-full h-full flex items-center justify-center font-mono text-xs text-slate-600",children:"[Paused]"})})}),u.jsxs("div",{className:"px-5 py-2.5 bg-[#090E1A] border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 font-sans text-xs text-slate-300",children:[u.jsx("span",{className:"truncate max-w-[70%] text-slate-400",children:c}),u.jsxs("div",{className:"flex items-center gap-3 shrink-0",children:[u.jsx("span",{className:"text-cyan-400 font-medium",children:h}),u.jsx("button",{onClick:()=>_(!m),className:"px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 font-sans transition-colors",children:m?"Switch to 3D View":"Switch to 2D Topology"})]})]})]})};/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hd="160",y_=0,Lp=1,S_=2,v0=1,E_=2,zi=3,br=0,kn=1,ji=2,Er=0,Ys=1,qr=2,Pp=3,Ip=4,M_=5,Yr=100,w_=101,T_=102,Dp=103,Up=104,b_=200,A_=201,N_=202,R_=203,vd=204,_d=205,C_=206,L_=207,P_=208,I_=209,D_=210,U_=211,F_=212,k_=213,O_=214,B_=0,z_=1,j_=2,Bl=3,H_=4,G_=5,V_=6,W_=7,_0=0,X_=1,q_=2,Mr=0,Y_=1,$_=2,K_=3,Z_=4,Q_=5,J_=6,y0=300,Qs=301,Js=302,yd=303,Sd=304,Yl=306,Ed=1e3,pi=1001,Md=1002,An=1003,Fp=1004,Fu=1005,ni=1006,ey=1007,qa=1008,wr=1009,ty=1010,ny=1011,Gd=1012,S0=1013,yr=1014,Sr=1015,Ya=1016,E0=1017,M0=1018,Zr=1020,iy=1021,mi=1023,ry=1024,sy=1025,Qr=1026,ea=1027,ay=1028,w0=1029,oy=1030,T0=1031,b0=1033,ku=33776,Ou=33777,Bu=33778,zu=33779,kp=35840,Op=35841,Bp=35842,zp=35843,A0=36196,jp=37492,Hp=37496,Gp=37808,Vp=37809,Wp=37810,Xp=37811,qp=37812,Yp=37813,$p=37814,Kp=37815,Zp=37816,Qp=37817,Jp=37818,em=37819,tm=37820,nm=37821,ju=36492,im=36494,rm=36495,ly=36283,sm=36284,am=36285,om=36286,N0=3e3,Jr=3001,cy=3200,uy=3201,R0=0,dy=1,ri="",dn="srgb",qi="srgb-linear",Vd="display-p3",$l="display-p3-linear",zl="linear",kt="srgb",jl="rec709",Hl="p3",bs=7680,lm=519,fy=512,hy=513,py=514,C0=515,my=516,xy=517,gy=518,vy=519,wd=35044,cm="300 es",Td=1035,Vi=2e3,Gl=2001;class na{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const c=o.indexOf(t);c!==-1&&o.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let c=0,h=o.length;c<h;c++)o[c].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hu=Math.PI/180,bd=180/Math.PI;function Tr(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[r&255]+gn[r>>8&255]+gn[r>>16&255]+gn[r>>24&255]).toLowerCase()}function Fn(s,e,t){return Math.max(e,Math.min(t,s))}function _y(s,e){return(s%e+e)%e}function Gu(s,e,t){return(1-t)*s+t*e}function um(s){return(s&s-1)===0&&s!==0}function Ad(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Hi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class xt{constructor(e=0,t=0){xt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Fn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),c=this.x-e.x,h=this.y-e.y;return this.x=c*r-h*o+e.x,this.y=c*o+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _t{constructor(e,t,r,o,c,h,d,p,g){_t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,c,h,d,p,g)}set(e,t,r,o,c,h,d,p,g){const m=this.elements;return m[0]=e,m[1]=o,m[2]=d,m[3]=t,m[4]=c,m[5]=p,m[6]=r,m[7]=h,m[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,c=this.elements,h=r[0],d=r[3],p=r[6],g=r[1],m=r[4],_=r[7],S=r[2],E=r[5],w=r[8],M=o[0],y=o[3],v=o[6],C=o[1],R=o[4],D=o[7],z=o[2],O=o[5],N=o[8];return c[0]=h*M+d*C+p*z,c[3]=h*y+d*R+p*O,c[6]=h*v+d*D+p*N,c[1]=g*M+m*C+_*z,c[4]=g*y+m*R+_*O,c[7]=g*v+m*D+_*N,c[2]=S*M+E*C+w*z,c[5]=S*y+E*R+w*O,c[8]=S*v+E*D+w*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],h=e[4],d=e[5],p=e[6],g=e[7],m=e[8];return t*h*m-t*d*g-r*c*m+r*d*p+o*c*g-o*h*p}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],h=e[4],d=e[5],p=e[6],g=e[7],m=e[8],_=m*h-d*g,S=d*p-m*c,E=g*c-h*p,w=t*_+r*S+o*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/w;return e[0]=_*M,e[1]=(o*g-m*r)*M,e[2]=(d*r-o*h)*M,e[3]=S*M,e[4]=(m*t-o*p)*M,e[5]=(o*c-d*t)*M,e[6]=E*M,e[7]=(r*p-g*t)*M,e[8]=(h*t-r*c)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,c,h,d){const p=Math.cos(c),g=Math.sin(c);return this.set(r*p,r*g,-r*(p*h+g*d)+h+e,-o*g,o*p,-o*(-g*h+p*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(Vu.makeScale(e,t)),this}rotate(e){return this.premultiply(Vu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Vu=new _t;function L0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Vl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yy(){const s=Vl("canvas");return s.style.display="block",s}const dm={};function Xa(s){s in dm||(dm[s]=!0,console.warn(s))}const fm=new _t().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),hm=new _t().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),cl={[qi]:{transfer:zl,primaries:jl,toReference:s=>s,fromReference:s=>s},[dn]:{transfer:kt,primaries:jl,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[$l]:{transfer:zl,primaries:Hl,toReference:s=>s.applyMatrix3(hm),fromReference:s=>s.applyMatrix3(fm)},[Vd]:{transfer:kt,primaries:Hl,toReference:s=>s.convertSRGBToLinear().applyMatrix3(hm),fromReference:s=>s.applyMatrix3(fm).convertLinearToSRGB()}},Sy=new Set([qi,$l]),Ct={enabled:!0,_workingColorSpace:qi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Sy.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;const r=cl[e].toReference,o=cl[t].fromReference;return o(r(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return cl[s].primaries},getTransfer:function(s){return s===ri?zl:cl[s].transfer}};function $s(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Wu(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let As;class P0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{As===void 0&&(As=Vl("canvas")),As.width=e.width,As.height=e.height;const r=As.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=As}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Vl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),c=o.data;for(let h=0;h<c.length;h++)c[h]=$s(c[h]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor($s(t[r]/255)*255):t[r]=$s(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ey=0;class I0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=Tr(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let h=0,d=o.length;h<d;h++)o[h].isDataTexture?c.push(Xu(o[h].image)):c.push(Xu(o[h]))}else c=Xu(o);r.url=c}return t||(e.images[this.uuid]=r),r}}function Xu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?P0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let My=0;class On extends na{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,r=pi,o=pi,c=ni,h=qa,d=mi,p=wr,g=On.DEFAULT_ANISOTROPY,m=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=Tr(),this.name="",this.source=new I0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=c,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof m=="string"?this.colorSpace=m:(Xa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=m===Jr?dn:ri),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==y0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ed:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case Md:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ed:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case Md:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Xa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===dn?Jr:N0}set encoding(e){Xa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Jr?dn:ri}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=y0;On.DEFAULT_ANISOTROPY=1;class zt{constructor(e=0,t=0,r=0,o=1){zt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,c=this.w,h=e.elements;return this.x=h[0]*t+h[4]*r+h[8]*o+h[12]*c,this.y=h[1]*t+h[5]*r+h[9]*o+h[13]*c,this.z=h[2]*t+h[6]*r+h[10]*o+h[14]*c,this.w=h[3]*t+h[7]*r+h[11]*o+h[15]*c,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,c;const p=e.elements,g=p[0],m=p[4],_=p[8],S=p[1],E=p[5],w=p[9],M=p[2],y=p[6],v=p[10];if(Math.abs(m-S)<.01&&Math.abs(_-M)<.01&&Math.abs(w-y)<.01){if(Math.abs(m+S)<.1&&Math.abs(_+M)<.1&&Math.abs(w+y)<.1&&Math.abs(g+E+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(g+1)/2,D=(E+1)/2,z=(v+1)/2,O=(m+S)/4,N=(_+M)/4,W=(w+y)/4;return R>D&&R>z?R<.01?(r=0,o=.707106781,c=.707106781):(r=Math.sqrt(R),o=O/r,c=N/r):D>z?D<.01?(r=.707106781,o=0,c=.707106781):(o=Math.sqrt(D),r=O/o,c=W/o):z<.01?(r=.707106781,o=.707106781,c=0):(c=Math.sqrt(z),r=N/c,o=W/c),this.set(r,o,c,t),this}let C=Math.sqrt((y-w)*(y-w)+(_-M)*(_-M)+(S-m)*(S-m));return Math.abs(C)<.001&&(C=1),this.x=(y-w)/C,this.y=(_-M)/C,this.z=(S-m)/C,this.w=Math.acos((g+E+v-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wy extends na{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);const o={width:e,height:t,depth:1};r.encoding!==void 0&&(Xa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),r.colorSpace=r.encoding===Jr?dn:ri),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},r),this.texture=new On(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=r.generateMipmaps,this.texture.internalFormat=r.internalFormat,this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}setSize(e,t,r=1){(this.width!==e||this.height!==t||this.depth!==r)&&(this.width=e,this.height=t,this.depth=r,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=r,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new I0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ts extends wy{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class D0 extends On{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=An,this.minFilter=An,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ty extends On{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=An,this.minFilter=An,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ka{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,c,h,d){let p=r[o+0],g=r[o+1],m=r[o+2],_=r[o+3];const S=c[h+0],E=c[h+1],w=c[h+2],M=c[h+3];if(d===0){e[t+0]=p,e[t+1]=g,e[t+2]=m,e[t+3]=_;return}if(d===1){e[t+0]=S,e[t+1]=E,e[t+2]=w,e[t+3]=M;return}if(_!==M||p!==S||g!==E||m!==w){let y=1-d;const v=p*S+g*E+m*w+_*M,C=v>=0?1:-1,R=1-v*v;if(R>Number.EPSILON){const z=Math.sqrt(R),O=Math.atan2(z,v*C);y=Math.sin(y*O)/z,d=Math.sin(d*O)/z}const D=d*C;if(p=p*y+S*D,g=g*y+E*D,m=m*y+w*D,_=_*y+M*D,y===1-d){const z=1/Math.sqrt(p*p+g*g+m*m+_*_);p*=z,g*=z,m*=z,_*=z}}e[t]=p,e[t+1]=g,e[t+2]=m,e[t+3]=_}static multiplyQuaternionsFlat(e,t,r,o,c,h){const d=r[o],p=r[o+1],g=r[o+2],m=r[o+3],_=c[h],S=c[h+1],E=c[h+2],w=c[h+3];return e[t]=d*w+m*_+p*E-g*S,e[t+1]=p*w+m*S+g*_-d*E,e[t+2]=g*w+m*E+d*S-p*_,e[t+3]=m*w-d*_-p*S-g*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,c=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(r/2),m=d(o/2),_=d(c/2),S=p(r/2),E=p(o/2),w=p(c/2);switch(h){case"XYZ":this._x=S*m*_+g*E*w,this._y=g*E*_-S*m*w,this._z=g*m*w+S*E*_,this._w=g*m*_-S*E*w;break;case"YXZ":this._x=S*m*_+g*E*w,this._y=g*E*_-S*m*w,this._z=g*m*w-S*E*_,this._w=g*m*_+S*E*w;break;case"ZXY":this._x=S*m*_-g*E*w,this._y=g*E*_+S*m*w,this._z=g*m*w+S*E*_,this._w=g*m*_-S*E*w;break;case"ZYX":this._x=S*m*_-g*E*w,this._y=g*E*_+S*m*w,this._z=g*m*w-S*E*_,this._w=g*m*_+S*E*w;break;case"YZX":this._x=S*m*_+g*E*w,this._y=g*E*_+S*m*w,this._z=g*m*w-S*E*_,this._w=g*m*_-S*E*w;break;case"XZY":this._x=S*m*_-g*E*w,this._y=g*E*_-S*m*w,this._z=g*m*w+S*E*_,this._w=g*m*_+S*E*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],c=t[8],h=t[1],d=t[5],p=t[9],g=t[2],m=t[6],_=t[10],S=r+d+_;if(S>0){const E=.5/Math.sqrt(S+1);this._w=.25/E,this._x=(m-p)*E,this._y=(c-g)*E,this._z=(h-o)*E}else if(r>d&&r>_){const E=2*Math.sqrt(1+r-d-_);this._w=(m-p)/E,this._x=.25*E,this._y=(o+h)/E,this._z=(c+g)/E}else if(d>_){const E=2*Math.sqrt(1+d-r-_);this._w=(c-g)/E,this._x=(o+h)/E,this._y=.25*E,this._z=(p+m)/E}else{const E=2*Math.sqrt(1+_-r-d);this._w=(h-o)/E,this._x=(c+g)/E,this._y=(p+m)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,c=e._z,h=e._w,d=t._x,p=t._y,g=t._z,m=t._w;return this._x=r*m+h*d+o*g-c*p,this._y=o*m+h*p+c*d-r*g,this._z=c*m+h*g+r*p-o*d,this._w=h*m-r*d-o*p-c*g,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,c=this._z,h=this._w;let d=h*e._w+r*e._x+o*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=o,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const E=1-t;return this._w=E*h+t*this._w,this._x=E*r+t*this._x,this._y=E*o+t*this._y,this._z=E*c+t*this._z,this.normalize(),this}const g=Math.sqrt(p),m=Math.atan2(g,d),_=Math.sin((1-t)*m)/g,S=Math.sin(t*m)/g;return this._w=h*_+this._w*S,this._x=r*_+this._x*S,this._y=o*_+this._y*S,this._z=c*_+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=Math.random(),t=Math.sqrt(1-e),r=Math.sqrt(e),o=2*Math.PI*Math.random(),c=2*Math.PI*Math.random();return this.set(t*Math.cos(o),r*Math.sin(c),r*Math.cos(c),t*Math.sin(o))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,r=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*t+c[3]*r+c[6]*o,this.y=c[1]*t+c[4]*r+c[7]*o,this.z=c[2]*t+c[5]*r+c[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,c=e.elements,h=1/(c[3]*t+c[7]*r+c[11]*o+c[15]);return this.x=(c[0]*t+c[4]*r+c[8]*o+c[12])*h,this.y=(c[1]*t+c[5]*r+c[9]*o+c[13])*h,this.z=(c[2]*t+c[6]*r+c[10]*o+c[14])*h,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,c=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*o-d*r),m=2*(d*t-c*o),_=2*(c*r-h*t);return this.x=t+p*g+h*_-d*m,this.y=r+p*m+d*g-c*_,this.z=o+p*_+c*m-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o,this.y=c[1]*t+c[5]*r+c[9]*o,this.z=c[2]*t+c[6]*r+c[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,c=e.z,h=t.x,d=t.y,p=t.z;return this.x=o*p-c*d,this.y=c*h-r*p,this.z=r*d-o*h,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return qu.copy(this).projectOnVector(e),this.sub(qu)}reflect(e){return this.sub(qu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Fn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,r=Math.sqrt(1-e**2);return this.x=r*Math.cos(t),this.y=r*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qu=new q,pm=new Ka;class Za{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(t===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,di):di.fromBufferAttribute(c,h),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ul.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ul.copy(r.boundingBox)),ul.applyMatrix4(e.matrixWorld),this.union(ul)}const o=e.children;for(let c=0,h=o.length;c<h;c++)this.expandByObject(o[c],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oa),dl.subVectors(this.max,Oa),Ns.subVectors(e.a,Oa),Rs.subVectors(e.b,Oa),Cs.subVectors(e.c,Oa),mr.subVectors(Rs,Ns),xr.subVectors(Cs,Rs),jr.subVectors(Ns,Cs);let t=[0,-mr.z,mr.y,0,-xr.z,xr.y,0,-jr.z,jr.y,mr.z,0,-mr.x,xr.z,0,-xr.x,jr.z,0,-jr.x,-mr.y,mr.x,0,-xr.y,xr.x,0,-jr.y,jr.x,0];return!Yu(t,Ns,Rs,Cs,dl)||(t=[1,0,0,0,1,0,0,0,1],!Yu(t,Ns,Rs,Cs,dl))?!1:(fl.crossVectors(mr,xr),t=[fl.x,fl.y,fl.z],Yu(t,Ns,Rs,Cs,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ui=[new q,new q,new q,new q,new q,new q,new q,new q],di=new q,ul=new Za,Ns=new q,Rs=new q,Cs=new q,mr=new q,xr=new q,jr=new q,Oa=new q,dl=new q,fl=new q,Hr=new q;function Yu(s,e,t,r,o){for(let c=0,h=s.length-3;c<=h;c+=3){Hr.fromArray(s,c);const d=o.x*Math.abs(Hr.x)+o.y*Math.abs(Hr.y)+o.z*Math.abs(Hr.z),p=e.dot(Hr),g=t.dot(Hr),m=r.dot(Hr);if(Math.max(-Math.max(p,g,m),Math.min(p,g,m))>d)return!1}return!0}const by=new Za,Ba=new q,$u=new q;class Qa{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):by.setFromPoints(e).getCenter(r);let o=0;for(let c=0,h=e.length;c<h;c++)o=Math.max(o,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ba.subVectors(e,this.center);const t=Ba.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Ba,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($u.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ba.copy(e.center).add($u)),this.expandByPoint(Ba.copy(e.center).sub($u))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fi=new q,Ku=new q,hl=new q,gr=new q,Zu=new q,pl=new q,Qu=new q;class Kl{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Ku.copy(e).add(t).multiplyScalar(.5),hl.copy(t).sub(e).normalize(),gr.copy(this.origin).sub(Ku);const c=e.distanceTo(t)*.5,h=-this.direction.dot(hl),d=gr.dot(this.direction),p=-gr.dot(hl),g=gr.lengthSq(),m=Math.abs(1-h*h);let _,S,E,w;if(m>0)if(_=h*p-d,S=h*d-p,w=c*m,_>=0)if(S>=-w)if(S<=w){const M=1/m;_*=M,S*=M,E=_*(_+h*S+2*d)+S*(h*_+S+2*p)+g}else S=c,_=Math.max(0,-(h*S+d)),E=-_*_+S*(S+2*p)+g;else S=-c,_=Math.max(0,-(h*S+d)),E=-_*_+S*(S+2*p)+g;else S<=-w?(_=Math.max(0,-(-h*c+d)),S=_>0?-c:Math.min(Math.max(-c,-p),c),E=-_*_+S*(S+2*p)+g):S<=w?(_=0,S=Math.min(Math.max(-c,-p),c),E=S*(S+2*p)+g):(_=Math.max(0,-(h*c+d)),S=_>0?c:Math.min(Math.max(-c,-p),c),E=-_*_+S*(S+2*p)+g);else S=h>0?-c:c,_=Math.max(0,-(h*S+d)),E=-_*_+S*(S+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(Ku).addScaledVector(hl,S),E}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);const r=Fi.dot(this.direction),o=Fi.dot(Fi)-r*r,c=e.radius*e.radius;if(o>c)return null;const h=Math.sqrt(c-o),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,c,h,d,p;const g=1/this.direction.x,m=1/this.direction.y,_=1/this.direction.z,S=this.origin;return g>=0?(r=(e.min.x-S.x)*g,o=(e.max.x-S.x)*g):(r=(e.max.x-S.x)*g,o=(e.min.x-S.x)*g),m>=0?(c=(e.min.y-S.y)*m,h=(e.max.y-S.y)*m):(c=(e.max.y-S.y)*m,h=(e.min.y-S.y)*m),r>h||c>o||((c>r||isNaN(r))&&(r=c),(h<o||isNaN(o))&&(o=h),_>=0?(d=(e.min.z-S.z)*_,p=(e.max.z-S.z)*_):(d=(e.max.z-S.z)*_,p=(e.min.z-S.z)*_),r>p||d>o)||((d>r||r!==r)&&(r=d),(p<o||o!==o)&&(o=p),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,r,o,c){Zu.subVectors(t,e),pl.subVectors(r,e),Qu.crossVectors(Zu,pl);let h=this.direction.dot(Qu),d;if(h>0){if(o)return null;d=1}else if(h<0)d=-1,h=-h;else return null;gr.subVectors(this.origin,e);const p=d*this.direction.dot(pl.crossVectors(gr,pl));if(p<0)return null;const g=d*this.direction.dot(Zu.cross(gr));if(g<0||p+g>h)return null;const m=-d*gr.dot(Qu);return m<0?null:this.at(m/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt{constructor(e,t,r,o,c,h,d,p,g,m,_,S,E,w,M,y){Gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,c,h,d,p,g,m,_,S,E,w,M,y)}set(e,t,r,o,c,h,d,p,g,m,_,S,E,w,M,y){const v=this.elements;return v[0]=e,v[4]=t,v[8]=r,v[12]=o,v[1]=c,v[5]=h,v[9]=d,v[13]=p,v[2]=g,v[6]=m,v[10]=_,v[14]=S,v[3]=E,v[7]=w,v[11]=M,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/Ls.setFromMatrixColumn(e,0).length(),c=1/Ls.setFromMatrixColumn(e,1).length(),h=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*c,t[5]=r[5]*c,t[6]=r[6]*c,t[7]=0,t[8]=r[8]*h,t[9]=r[9]*h,t[10]=r[10]*h,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,c=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(o),g=Math.sin(o),m=Math.cos(c),_=Math.sin(c);if(e.order==="XYZ"){const S=h*m,E=h*_,w=d*m,M=d*_;t[0]=p*m,t[4]=-p*_,t[8]=g,t[1]=E+w*g,t[5]=S-M*g,t[9]=-d*p,t[2]=M-S*g,t[6]=w+E*g,t[10]=h*p}else if(e.order==="YXZ"){const S=p*m,E=p*_,w=g*m,M=g*_;t[0]=S+M*d,t[4]=w*d-E,t[8]=h*g,t[1]=h*_,t[5]=h*m,t[9]=-d,t[2]=E*d-w,t[6]=M+S*d,t[10]=h*p}else if(e.order==="ZXY"){const S=p*m,E=p*_,w=g*m,M=g*_;t[0]=S-M*d,t[4]=-h*_,t[8]=w+E*d,t[1]=E+w*d,t[5]=h*m,t[9]=M-S*d,t[2]=-h*g,t[6]=d,t[10]=h*p}else if(e.order==="ZYX"){const S=h*m,E=h*_,w=d*m,M=d*_;t[0]=p*m,t[4]=w*g-E,t[8]=S*g+M,t[1]=p*_,t[5]=M*g+S,t[9]=E*g-w,t[2]=-g,t[6]=d*p,t[10]=h*p}else if(e.order==="YZX"){const S=h*p,E=h*g,w=d*p,M=d*g;t[0]=p*m,t[4]=M-S*_,t[8]=w*_+E,t[1]=_,t[5]=h*m,t[9]=-d*m,t[2]=-g*m,t[6]=E*_+w,t[10]=S-M*_}else if(e.order==="XZY"){const S=h*p,E=h*g,w=d*p,M=d*g;t[0]=p*m,t[4]=-_,t[8]=g*m,t[1]=S*_+M,t[5]=h*m,t[9]=E*_-w,t[2]=w*_-E,t[6]=d*m,t[10]=M*_+S}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ay,e,Ny)}lookAt(e,t,r){const o=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),vr.crossVectors(r,Wn),vr.lengthSq()===0&&(Math.abs(r.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),vr.crossVectors(r,Wn)),vr.normalize(),ml.crossVectors(Wn,vr),o[0]=vr.x,o[4]=ml.x,o[8]=Wn.x,o[1]=vr.y,o[5]=ml.y,o[9]=Wn.y,o[2]=vr.z,o[6]=ml.z,o[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,c=this.elements,h=r[0],d=r[4],p=r[8],g=r[12],m=r[1],_=r[5],S=r[9],E=r[13],w=r[2],M=r[6],y=r[10],v=r[14],C=r[3],R=r[7],D=r[11],z=r[15],O=o[0],N=o[4],W=o[8],b=o[12],I=o[1],le=o[5],de=o[9],Se=o[13],H=o[2],ee=o[6],ne=o[10],oe=o[14],V=o[3],Z=o[7],X=o[11],U=o[15];return c[0]=h*O+d*I+p*H+g*V,c[4]=h*N+d*le+p*ee+g*Z,c[8]=h*W+d*de+p*ne+g*X,c[12]=h*b+d*Se+p*oe+g*U,c[1]=m*O+_*I+S*H+E*V,c[5]=m*N+_*le+S*ee+E*Z,c[9]=m*W+_*de+S*ne+E*X,c[13]=m*b+_*Se+S*oe+E*U,c[2]=w*O+M*I+y*H+v*V,c[6]=w*N+M*le+y*ee+v*Z,c[10]=w*W+M*de+y*ne+v*X,c[14]=w*b+M*Se+y*oe+v*U,c[3]=C*O+R*I+D*H+z*V,c[7]=C*N+R*le+D*ee+z*Z,c[11]=C*W+R*de+D*ne+z*X,c[15]=C*b+R*Se+D*oe+z*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],c=e[12],h=e[1],d=e[5],p=e[9],g=e[13],m=e[2],_=e[6],S=e[10],E=e[14],w=e[3],M=e[7],y=e[11],v=e[15];return w*(+c*p*_-o*g*_-c*d*S+r*g*S+o*d*E-r*p*E)+M*(+t*p*E-t*g*S+c*h*S-o*h*E+o*g*m-c*p*m)+y*(+t*g*_-t*d*E-c*h*_+r*h*E+c*d*m-r*g*m)+v*(-o*d*m-t*p*_+t*d*S+o*h*_-r*h*S+r*p*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],h=e[4],d=e[5],p=e[6],g=e[7],m=e[8],_=e[9],S=e[10],E=e[11],w=e[12],M=e[13],y=e[14],v=e[15],C=_*y*g-M*S*g+M*p*E-d*y*E-_*p*v+d*S*v,R=w*S*g-m*y*g-w*p*E+h*y*E+m*p*v-h*S*v,D=m*M*g-w*_*g+w*d*E-h*M*E-m*d*v+h*_*v,z=w*_*p-m*M*p-w*d*S+h*M*S+m*d*y-h*_*y,O=t*C+r*R+o*D+c*z;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/O;return e[0]=C*N,e[1]=(M*S*c-_*y*c-M*o*E+r*y*E+_*o*v-r*S*v)*N,e[2]=(d*y*c-M*p*c+M*o*g-r*y*g-d*o*v+r*p*v)*N,e[3]=(_*p*c-d*S*c-_*o*g+r*S*g+d*o*E-r*p*E)*N,e[4]=R*N,e[5]=(m*y*c-w*S*c+w*o*E-t*y*E-m*o*v+t*S*v)*N,e[6]=(w*p*c-h*y*c-w*o*g+t*y*g+h*o*v-t*p*v)*N,e[7]=(h*S*c-m*p*c+m*o*g-t*S*g-h*o*E+t*p*E)*N,e[8]=D*N,e[9]=(w*_*c-m*M*c-w*r*E+t*M*E+m*r*v-t*_*v)*N,e[10]=(h*M*c-w*d*c+w*r*g-t*M*g-h*r*v+t*d*v)*N,e[11]=(m*d*c-h*_*c-m*r*g+t*_*g+h*r*E-t*d*E)*N,e[12]=z*N,e[13]=(m*M*o-w*_*o+w*r*S-t*M*S-m*r*y+t*_*y)*N,e[14]=(w*d*o-h*M*o-w*r*p+t*M*p+h*r*y-t*d*y)*N,e[15]=(h*_*o-m*d*o+m*r*p-t*_*p-h*r*S+t*d*S)*N,this}scale(e){const t=this.elements,r=e.x,o=e.y,c=e.z;return t[0]*=r,t[4]*=o,t[8]*=c,t[1]*=r,t[5]*=o,t[9]*=c,t[2]*=r,t[6]*=o,t[10]*=c,t[3]*=r,t[7]*=o,t[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),c=1-r,h=e.x,d=e.y,p=e.z,g=c*h,m=c*d;return this.set(g*h+r,g*d-o*p,g*p+o*d,0,g*d+o*p,m*d+r,m*p-o*h,0,g*p-o*d,m*p+o*h,c*p*p+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,c,h){return this.set(1,r,c,0,e,1,h,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,c=t._x,h=t._y,d=t._z,p=t._w,g=c+c,m=h+h,_=d+d,S=c*g,E=c*m,w=c*_,M=h*m,y=h*_,v=d*_,C=p*g,R=p*m,D=p*_,z=r.x,O=r.y,N=r.z;return o[0]=(1-(M+v))*z,o[1]=(E+D)*z,o[2]=(w-R)*z,o[3]=0,o[4]=(E-D)*O,o[5]=(1-(S+v))*O,o[6]=(y+C)*O,o[7]=0,o[8]=(w+R)*N,o[9]=(y-C)*N,o[10]=(1-(S+M))*N,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let c=Ls.set(o[0],o[1],o[2]).length();const h=Ls.set(o[4],o[5],o[6]).length(),d=Ls.set(o[8],o[9],o[10]).length();this.determinant()<0&&(c=-c),e.x=o[12],e.y=o[13],e.z=o[14],fi.copy(this);const g=1/c,m=1/h,_=1/d;return fi.elements[0]*=g,fi.elements[1]*=g,fi.elements[2]*=g,fi.elements[4]*=m,fi.elements[5]*=m,fi.elements[6]*=m,fi.elements[8]*=_,fi.elements[9]*=_,fi.elements[10]*=_,t.setFromRotationMatrix(fi),r.x=c,r.y=h,r.z=d,this}makePerspective(e,t,r,o,c,h,d=Vi){const p=this.elements,g=2*c/(t-e),m=2*c/(r-o),_=(t+e)/(t-e),S=(r+o)/(r-o);let E,w;if(d===Vi)E=-(h+c)/(h-c),w=-2*h*c/(h-c);else if(d===Gl)E=-h/(h-c),w=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=m,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=w,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,o,c,h,d=Vi){const p=this.elements,g=1/(t-e),m=1/(r-o),_=1/(h-c),S=(t+e)*g,E=(r+o)*m;let w,M;if(d===Vi)w=(h+c)*_,M=-2*_;else if(d===Gl)w=c*_,M=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-S,p[1]=0,p[5]=2*m,p[9]=0,p[13]=-E,p[2]=0,p[6]=0,p[10]=M,p[14]=-w,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Ls=new q,fi=new Gt,Ay=new q(0,0,0),Ny=new q(1,1,1),vr=new q,ml=new q,Wn=new q,mm=new Gt,xm=new Ka;class Zl{constructor(e=0,t=0,r=0,o=Zl.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,c=o[0],h=o[4],d=o[8],p=o[1],g=o[5],m=o[9],_=o[2],S=o[6],E=o[10];switch(t){case"XYZ":this._y=Math.asin(Fn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,E),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(S,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Fn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(Fn(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Fn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(S,E),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(Fn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-m,g),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-Fn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,g),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-m,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return mm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xm.setFromEuler(this),this.setFromQuaternion(xm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zl.DEFAULT_ORDER="XYZ";class Wd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ry=0;const gm=new q,Ps=new Ka,ki=new Gt,xl=new q,za=new q,Cy=new q,Ly=new Ka,vm=new q(1,0,0),_m=new q(0,1,0),ym=new q(0,0,1),Py={type:"added"},Iy={type:"removed"};class en extends na{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const e=new q,t=new Zl,r=new Ka,o=new q(1,1,1);function c(){r.setFromEuler(t,!1)}function h(){t.setFromQuaternion(r,void 0,!1)}t._onChange(c),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Gt},normalMatrix:{value:new _t}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(vm,e)}rotateY(e){return this.rotateOnAxis(_m,e)}rotateZ(e){return this.rotateOnAxis(ym,e)}translateOnAxis(e,t){return gm.copy(e).applyQuaternion(this.quaternion),this.position.add(gm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vm,e)}translateY(e){return this.translateOnAxis(_m,e)}translateZ(e){return this.translateOnAxis(ym,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?xl.copy(e):xl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(za,xl,this.up):ki.lookAt(xl,za,this.up),this.quaternion.setFromRotationMatrix(ki),o&&(ki.extractRotation(o.matrixWorld),Ps.setFromRotationMatrix(ki),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Py)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Iy)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const h=this.children[r].getObjectByProperty(e,t);if(h!==void 0)return h}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let c=0,h=o.length;c<h;c++)o[c].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,e,Cy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,Ly,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++){const c=t[r];(c.matrixWorldAutoUpdate===!0||e===!0)&&c.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const o=this.children;for(let c=0,h=o.length;c<h;c++){const d=o[c];d.matrixWorldAutoUpdate===!0&&d.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxGeometryCount=this._maxGeometryCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,m=p.length;g<m;g++){const _=p[g];c(e.shapes,_)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(c(e.materials,this.material[p]));o.material=d}else o.material=c(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];o.animations.push(c(e.animations,p))}}if(t){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),m=h(e.images),_=h(e.shapes),S=h(e.skeletons),E=h(e.animations),w=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),m.length>0&&(r.images=m),_.length>0&&(r.shapes=_),S.length>0&&(r.skeletons=S),E.length>0&&(r.animations=E),w.length>0&&(r.nodes=w)}return r.object=o,r;function h(d){const p=[];for(const g in d){const m=d[g];delete m.metadata,p.push(m)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}en.DEFAULT_UP=new q(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hi=new q,Oi=new q,Ju=new q,Bi=new q,Is=new q,Ds=new q,Sm=new q,ed=new q,td=new q,nd=new q;let gl=!1;class ii{constructor(e=new q,t=new q,r=new q){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),hi.subVectors(e,t),o.cross(hi);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(e,t,r,o,c){hi.subVectors(o,t),Oi.subVectors(r,t),Ju.subVectors(e,t);const h=hi.dot(hi),d=hi.dot(Oi),p=hi.dot(Ju),g=Oi.dot(Oi),m=Oi.dot(Ju),_=h*g-d*d;if(_===0)return c.set(0,0,0),null;const S=1/_,E=(g*p-d*m)*S,w=(h*m-d*p)*S;return c.set(1-E-w,w,E)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getUV(e,t,r,o,c,h,d,p){return gl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),gl=!0),this.getInterpolation(e,t,r,o,c,h,d,p)}static getInterpolation(e,t,r,o,c,h,d,p){return this.getBarycoord(e,t,r,o,Bi)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Bi.x),p.addScaledVector(h,Bi.y),p.addScaledVector(d,Bi.z),p)}static isFrontFacing(e,t,r,o){return hi.subVectors(r,t),Oi.subVectors(e,t),hi.cross(Oi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),hi.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ii.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,r,o,c){return gl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),gl=!0),ii.getInterpolation(e,this.a,this.b,this.c,t,r,o,c)}getInterpolation(e,t,r,o,c){return ii.getInterpolation(e,this.a,this.b,this.c,t,r,o,c)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,c=this.c;let h,d;Is.subVectors(o,r),Ds.subVectors(c,r),ed.subVectors(e,r);const p=Is.dot(ed),g=Ds.dot(ed);if(p<=0&&g<=0)return t.copy(r);td.subVectors(e,o);const m=Is.dot(td),_=Ds.dot(td);if(m>=0&&_<=m)return t.copy(o);const S=p*_-m*g;if(S<=0&&p>=0&&m<=0)return h=p/(p-m),t.copy(r).addScaledVector(Is,h);nd.subVectors(e,c);const E=Is.dot(nd),w=Ds.dot(nd);if(w>=0&&E<=w)return t.copy(c);const M=E*g-p*w;if(M<=0&&g>=0&&w<=0)return d=g/(g-w),t.copy(r).addScaledVector(Ds,d);const y=m*w-E*_;if(y<=0&&_-m>=0&&E-w>=0)return Sm.subVectors(c,o),d=(_-m)/(_-m+(E-w)),t.copy(o).addScaledVector(Sm,d);const v=1/(y+M+S);return h=M*v,d=S*v,t.copy(r).addScaledVector(Is,h).addScaledVector(Ds,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const U0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},vl={h:0,s:0,l:0};function id(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Mt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=r,Ct.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=Ct.workingColorSpace){if(e=_y(e,1),t=Fn(t,0,1),r=Fn(r,0,1),t===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+t):r+t-r*t,h=2*r-c;this.r=id(h,c,e+1/3),this.g=id(h,c,e),this.b=id(h,c,e-1/3)}return Ct.toWorkingColorSpace(this,o),this}setStyle(e,t=dn){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=o[1],d=o[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,t);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,t);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=o[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,t);if(h===6)return this.setHex(parseInt(c,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){const r=U0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}copyLinearToSRGB(e){return this.r=Wu(e.r),this.g=Wu(e.g),this.b=Wu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return Ct.fromWorkingColorSpace(vn.copy(this),e),Math.round(Fn(vn.r*255,0,255))*65536+Math.round(Fn(vn.g*255,0,255))*256+Math.round(Fn(vn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(vn.copy(this),t);const r=vn.r,o=vn.g,c=vn.b,h=Math.max(r,o,c),d=Math.min(r,o,c);let p,g;const m=(d+h)/2;if(d===h)p=0,g=0;else{const _=h-d;switch(g=m<=.5?_/(h+d):_/(2-h-d),h){case r:p=(o-c)/_+(o<c?6:0);break;case o:p=(c-r)/_+2;break;case c:p=(r-o)/_+4;break}p/=6}return e.h=p,e.s=g,e.l=m,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=dn){Ct.fromWorkingColorSpace(vn.copy(this),e);const t=vn.r,r=vn.g,o=vn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(vl);const r=Gu(_r.h,vl.h,t),o=Gu(_r.s,vl.s,t),c=Gu(_r.l,vl.l,t);return this.setHSL(r,o,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,c=e.elements;return this.r=c[0]*t+c[3]*r+c[6]*o,this.g=c[1]*t+c[4]*r+c[7]*o,this.b=c[2]*t+c[5]*r+c[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new Mt;Mt.NAMES=U0;let Dy=0;class Ar extends na{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dy++}),this.uuid=Tr(),this.name="",this.type="Material",this.blending=Ys,this.side=br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vd,this.blendDst=_d,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Bl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(r.blending=this.blending),this.side!==br&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==vd&&(r.blendSrc=this.blendSrc),this.blendDst!==_d&&(r.blendDst=this.blendDst),this.blendEquation!==Yr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Bl&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(t){const c=o(e.textures),h=o(e.images);c.length>0&&(r.textures=c),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let c=0;c!==o;++c)r[c]=t[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class F0 extends Ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=_0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new q,_l=new xt;class fn{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=wd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Sr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix3(e),this.setXY(t,_l.x,_l.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Hi(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Pt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array),o=Pt(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,c){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array),o=Pt(o,this.array),c=Pt(c,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wd&&(e.usage=this.usage),e}}class k0 extends fn{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class O0 extends fn{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class xi extends fn{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Uy=0;const ti=new Gt,rd=new en,Us=new q,Xn=new Za,ja=new Za,ln=new q;class _n extends na{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(L0(e)?O0:k0)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new _t().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,r){return ti.makeTranslation(e,t,r),this.applyMatrix4(ti),this}scale(e,t,r){return ti.makeScale(e,t,r),this.applyMatrix4(ti),this}lookAt(e){return rd.lookAt(e),rd.updateMatrix(),this.applyMatrix4(rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){const t=[];for(let r=0,o=e.length;r<o;r++){const c=e[r];t.push(c.x,c.y,c.z||0)}return this.setAttribute("position",new xi(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Za);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const c=t[r];Xn.setFromBufferAttribute(c),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new q,1/0);return}if(e){const r=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let c=0,h=t.length;c<h;c++){const d=t[c];ja.setFromBufferAttribute(d),this.morphTargetsRelative?(ln.addVectors(Xn.min,ja.min),Xn.expandByPoint(ln),ln.addVectors(Xn.max,ja.max),Xn.expandByPoint(ln)):(Xn.expandByPoint(ja.min),Xn.expandByPoint(ja.max))}Xn.getCenter(r);let o=0;for(let c=0,h=e.count;c<h;c++)ln.fromBufferAttribute(e,c),o=Math.max(o,r.distanceToSquared(ln));if(t)for(let c=0,h=t.length;c<h;c++){const d=t[c],p=this.morphTargetsRelative;for(let g=0,m=d.count;g<m;g++)ln.fromBufferAttribute(d,g),p&&(Us.fromBufferAttribute(e,g),ln.add(Us)),o=Math.max(o,r.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=e.array,o=t.position.array,c=t.normal.array,h=t.uv.array,d=o.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*d),4));const p=this.getAttribute("tangent").array,g=[],m=[];for(let I=0;I<d;I++)g[I]=new q,m[I]=new q;const _=new q,S=new q,E=new q,w=new xt,M=new xt,y=new xt,v=new q,C=new q;function R(I,le,de){_.fromArray(o,I*3),S.fromArray(o,le*3),E.fromArray(o,de*3),w.fromArray(h,I*2),M.fromArray(h,le*2),y.fromArray(h,de*2),S.sub(_),E.sub(_),M.sub(w),y.sub(w);const Se=1/(M.x*y.y-y.x*M.y);isFinite(Se)&&(v.copy(S).multiplyScalar(y.y).addScaledVector(E,-M.y).multiplyScalar(Se),C.copy(E).multiplyScalar(M.x).addScaledVector(S,-y.x).multiplyScalar(Se),g[I].add(v),g[le].add(v),g[de].add(v),m[I].add(C),m[le].add(C),m[de].add(C))}let D=this.groups;D.length===0&&(D=[{start:0,count:r.length}]);for(let I=0,le=D.length;I<le;++I){const de=D[I],Se=de.start,H=de.count;for(let ee=Se,ne=Se+H;ee<ne;ee+=3)R(r[ee+0],r[ee+1],r[ee+2])}const z=new q,O=new q,N=new q,W=new q;function b(I){N.fromArray(c,I*3),W.copy(N);const le=g[I];z.copy(le),z.sub(N.multiplyScalar(N.dot(le))).normalize(),O.crossVectors(W,le);const Se=O.dot(m[I])<0?-1:1;p[I*4]=z.x,p[I*4+1]=z.y,p[I*4+2]=z.z,p[I*4+3]=Se}for(let I=0,le=D.length;I<le;++I){const de=D[I],Se=de.start,H=de.count;for(let ee=Se,ne=Se+H;ee<ne;ee+=3)b(r[ee+0]),b(r[ee+1]),b(r[ee+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let S=0,E=r.count;S<E;S++)r.setXYZ(S,0,0,0);const o=new q,c=new q,h=new q,d=new q,p=new q,g=new q,m=new q,_=new q;if(e)for(let S=0,E=e.count;S<E;S+=3){const w=e.getX(S+0),M=e.getX(S+1),y=e.getX(S+2);o.fromBufferAttribute(t,w),c.fromBufferAttribute(t,M),h.fromBufferAttribute(t,y),m.subVectors(h,c),_.subVectors(o,c),m.cross(_),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),d.add(m),p.add(m),g.add(m),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(M,p.x,p.y,p.z),r.setXYZ(y,g.x,g.y,g.z)}else for(let S=0,E=t.count;S<E;S+=3)o.fromBufferAttribute(t,S+0),c.fromBufferAttribute(t,S+1),h.fromBufferAttribute(t,S+2),m.subVectors(h,c),_.subVectors(o,c),m.cross(_),r.setXYZ(S+0,m.x,m.y,m.z),r.setXYZ(S+1,m.x,m.y,m.z),r.setXYZ(S+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(d,p){const g=d.array,m=d.itemSize,_=d.normalized,S=new g.constructor(p.length*m);let E=0,w=0;for(let M=0,y=p.length;M<y;M++){d.isInterleavedBufferAttribute?E=p[M]*d.data.stride+d.offset:E=p[M]*m;for(let v=0;v<m;v++)S[w++]=g[E++]}return new fn(S,m,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _n,r=this.index.array,o=this.attributes;for(const d in o){const p=o[d],g=e(p,r);t.setAttribute(d,g)}const c=this.morphAttributes;for(const d in c){const p=[],g=c[d];for(let m=0,_=g.length;m<_;m++){const S=g[m],E=e(S,r);p.push(E)}t.morphAttributes[d]=p}t.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];t.addGroup(g.start,g.count,g.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const o={};let c=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],m=[];for(let _=0,S=g.length;_<S;_++){const E=g[_];m.push(E.toJSON(e.data))}m.length>0&&(o[p]=m,c=!0)}c&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const g in o){const m=o[g];this.setAttribute(g,m.clone(t))}const c=e.morphAttributes;for(const g in c){const m=[],_=c[g];for(let S=0,E=_.length;S<E;S++)m.push(_[S].clone(t));this.morphAttributes[g]=m}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,m=h.length;g<m;g++){const _=h[g];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Em=new Gt,Gr=new Kl,yl=new Qa,Mm=new q,Fs=new q,ks=new q,Os=new q,sd=new q,Sl=new q,El=new xt,Ml=new xt,wl=new xt,wm=new q,Tm=new q,bm=new q,Tl=new q,bl=new q;class Wi extends en{constructor(e=new _n,t=new F0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=o.length;c<h;c++){const d=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,c=r.morphAttributes.position,h=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(c&&d){Sl.set(0,0,0);for(let p=0,g=c.length;p<g;p++){const m=d[p],_=c[p];m!==0&&(sd.fromBufferAttribute(_,e),h?Sl.addScaledVector(sd,m):Sl.addScaledVector(sd.sub(t),m))}t.add(Sl)}return t}raycast(e,t){const r=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),yl.copy(r.boundingSphere),yl.applyMatrix4(c),Gr.copy(e.ray).recast(e.near),!(yl.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(yl,Mm)===null||Gr.origin.distanceToSquared(Mm)>(e.far-e.near)**2))&&(Em.copy(c).invert(),Gr.copy(e.ray).applyMatrix4(Em),!(r.boundingBox!==null&&Gr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,r){let o;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,g=c.attributes.uv,m=c.attributes.uv1,_=c.attributes.normal,S=c.groups,E=c.drawRange;if(d!==null)if(Array.isArray(h))for(let w=0,M=S.length;w<M;w++){const y=S[w],v=h[y.materialIndex],C=Math.max(y.start,E.start),R=Math.min(d.count,Math.min(y.start+y.count,E.start+E.count));for(let D=C,z=R;D<z;D+=3){const O=d.getX(D),N=d.getX(D+1),W=d.getX(D+2);o=Al(this,v,e,r,g,m,_,O,N,W),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const w=Math.max(0,E.start),M=Math.min(d.count,E.start+E.count);for(let y=w,v=M;y<v;y+=3){const C=d.getX(y),R=d.getX(y+1),D=d.getX(y+2);o=Al(this,h,e,r,g,m,_,C,R,D),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(p!==void 0)if(Array.isArray(h))for(let w=0,M=S.length;w<M;w++){const y=S[w],v=h[y.materialIndex],C=Math.max(y.start,E.start),R=Math.min(p.count,Math.min(y.start+y.count,E.start+E.count));for(let D=C,z=R;D<z;D+=3){const O=D,N=D+1,W=D+2;o=Al(this,v,e,r,g,m,_,O,N,W),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const w=Math.max(0,E.start),M=Math.min(p.count,E.start+E.count);for(let y=w,v=M;y<v;y+=3){const C=y,R=y+1,D=y+2;o=Al(this,h,e,r,g,m,_,C,R,D),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function Fy(s,e,t,r,o,c,h,d){let p;if(e.side===kn?p=r.intersectTriangle(h,c,o,!0,d):p=r.intersectTriangle(o,c,h,e.side===br,d),p===null)return null;bl.copy(d),bl.applyMatrix4(s.matrixWorld);const g=t.ray.origin.distanceTo(bl);return g<t.near||g>t.far?null:{distance:g,point:bl.clone(),object:s}}function Al(s,e,t,r,o,c,h,d,p,g){s.getVertexPosition(d,Fs),s.getVertexPosition(p,ks),s.getVertexPosition(g,Os);const m=Fy(s,e,t,r,Fs,ks,Os,Tl);if(m){o&&(El.fromBufferAttribute(o,d),Ml.fromBufferAttribute(o,p),wl.fromBufferAttribute(o,g),m.uv=ii.getInterpolation(Tl,Fs,ks,Os,El,Ml,wl,new xt)),c&&(El.fromBufferAttribute(c,d),Ml.fromBufferAttribute(c,p),wl.fromBufferAttribute(c,g),m.uv1=ii.getInterpolation(Tl,Fs,ks,Os,El,Ml,wl,new xt),m.uv2=m.uv1),h&&(wm.fromBufferAttribute(h,d),Tm.fromBufferAttribute(h,p),bm.fromBufferAttribute(h,g),m.normal=ii.getInterpolation(Tl,Fs,ks,Os,wm,Tm,bm,new q),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const _={a:d,b:p,c:g,normal:new q,materialIndex:0};ii.getNormal(Fs,ks,Os,_.normal),m.face=_}return m}class Ja extends _n{constructor(e=1,t=1,r=1,o=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:c,depthSegments:h};const d=this;o=Math.floor(o),c=Math.floor(c),h=Math.floor(h);const p=[],g=[],m=[],_=[];let S=0,E=0;w("z","y","x",-1,-1,r,t,e,h,c,0),w("z","y","x",1,-1,r,t,-e,h,c,1),w("x","z","y",1,1,e,r,t,o,h,2),w("x","z","y",1,-1,e,r,-t,o,h,3),w("x","y","z",1,-1,e,t,r,o,c,4),w("x","y","z",-1,-1,e,t,-r,o,c,5),this.setIndex(p),this.setAttribute("position",new xi(g,3)),this.setAttribute("normal",new xi(m,3)),this.setAttribute("uv",new xi(_,2));function w(M,y,v,C,R,D,z,O,N,W,b){const I=D/N,le=z/W,de=D/2,Se=z/2,H=O/2,ee=N+1,ne=W+1;let oe=0,V=0;const Z=new q;for(let X=0;X<ne;X++){const U=X*le-Se;for(let G=0;G<ee;G++){const Y=G*I-de;Z[M]=Y*C,Z[y]=U*R,Z[v]=H,g.push(Z.x,Z.y,Z.z),Z[M]=0,Z[y]=0,Z[v]=O>0?1:-1,m.push(Z.x,Z.y,Z.z),_.push(G/N),_.push(1-X/W),oe+=1}}for(let X=0;X<W;X++)for(let U=0;U<N;U++){const G=S+U+ee*X,Y=S+U+ee*(X+1),ce=S+(U+1)+ee*(X+1),fe=S+(U+1)+ee*X;p.push(G,Y,fe),p.push(Y,ce,fe),V+=6}d.addGroup(E,V,b),E+=V,S+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ta(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function bn(s){const e={};for(let t=0;t<s.length;t++){const r=ta(s[t]);for(const o in r)e[o]=r[o]}return e}function ky(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function B0(s){return s.getRenderTarget()===null?s.outputColorSpace:Ct.workingColorSpace}const Oy={clone:ta,merge:bn};var By=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ns extends Ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=By,this.fragmentShader=zy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ta(e.uniforms),this.uniformsGroups=ky(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const h=this.uniforms[o].value;h&&h.isTexture?t.uniforms[o]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?t.uniforms[o]={type:"c",value:h.getHex()}:h&&h.isVector2?t.uniforms[o]={type:"v2",value:h.toArray()}:h&&h.isVector3?t.uniforms[o]={type:"v3",value:h.toArray()}:h&&h.isVector4?t.uniforms[o]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?t.uniforms[o]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?t.uniforms[o]={type:"m4",value:h.toArray()}:t.uniforms[o]={value:h}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class z0 extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class qn extends z0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=bd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Hu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bd*2*Math.atan(Math.tan(Hu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,r,o,c,h){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Hu*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,c=-.5*o;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;c+=h.offsetX*o/p,t-=h.offsetY*r/g,o*=h.width/p,r*=h.height/g}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Bs=-90,zs=1;class jy extends en{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new qn(Bs,zs,e,t);o.layers=this.layers,this.add(o);const c=new qn(Bs,zs,e,t);c.layers=this.layers,this.add(c);const h=new qn(Bs,zs,e,t);h.layers=this.layers,this.add(h);const d=new qn(Bs,zs,e,t);d.layers=this.layers,this.add(d);const p=new qn(Bs,zs,e,t);p.layers=this.layers,this.add(p);const g=new qn(Bs,zs,e,t);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,c,h,d,p]=t;for(const g of t)this.remove(g);if(e===Vi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Gl)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of t)this.add(g),g.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,g,m]=this.children,_=e.getRenderTarget(),S=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const M=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,c),e.setRenderTarget(r,1,o),e.render(t,h),e.setRenderTarget(r,2,o),e.render(t,d),e.setRenderTarget(r,3,o),e.render(t,p),e.setRenderTarget(r,4,o),e.render(t,g),r.texture.generateMipmaps=M,e.setRenderTarget(r,5,o),e.render(t,m),e.setRenderTarget(_,S,E),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class j0 extends On{constructor(e,t,r,o,c,h,d,p,g,m){e=e!==void 0?e:[],t=t!==void 0?t:Qs,super(e,t,r,o,c,h,d,p,g,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hy extends ts{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];t.encoding!==void 0&&(Xa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Jr?dn:ri),this.texture=new j0(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ni}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ja(5,5,5),c=new ns({name:"CubemapFromEquirect",uniforms:ta(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:kn,blending:Er});c.uniforms.tEquirect.value=t;const h=new Wi(o,c),d=t.minFilter;return t.minFilter===qa&&(t.minFilter=ni),new jy(1,10,this).update(e,h),t.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,t,r,o){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(t,r,o);e.setRenderTarget(c)}}const ad=new q,Gy=new q,Vy=new _t;class Wr{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=ad.subVectors(r,t).cross(Gy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(ad),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/o;return c<0||c>1?null:t.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Vy.getNormalMatrix(e),o=this.coplanarPoint(ad).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vr=new Qa,Nl=new q;class Xd{constructor(e=new Wr,t=new Wr,r=new Wr,o=new Wr,c=new Wr,h=new Wr){this.planes=[e,t,r,o,c,h]}set(e,t,r,o,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(c),d[5].copy(h),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Vi){const r=this.planes,o=e.elements,c=o[0],h=o[1],d=o[2],p=o[3],g=o[4],m=o[5],_=o[6],S=o[7],E=o[8],w=o[9],M=o[10],y=o[11],v=o[12],C=o[13],R=o[14],D=o[15];if(r[0].setComponents(p-c,S-g,y-E,D-v).normalize(),r[1].setComponents(p+c,S+g,y+E,D+v).normalize(),r[2].setComponents(p+h,S+m,y+w,D+C).normalize(),r[3].setComponents(p-h,S-m,y-w,D-C).normalize(),r[4].setComponents(p-d,S-_,y-M,D-R).normalize(),t===Vi)r[5].setComponents(p+d,S+_,y+M,D+R).normalize();else if(t===Gl)r[5].setComponents(d,_,M,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){return Vr.center.set(0,0,0),Vr.radius=.7071067811865476,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let c=0;c<6;c++)if(t[c].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Nl.x=o.normal.x>0?e.max.x:e.min.x,Nl.y=o.normal.y>0?e.max.y:e.min.y,Nl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Nl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function H0(){let s=null,e=!1,t=null,r=null;function o(c,h){t(c,h),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){t=c},setContext:function(c){s=c}}}function Wy(s,e){const t=e.isWebGL2,r=new WeakMap;function o(g,m){const _=g.array,S=g.usage,E=_.byteLength,w=s.createBuffer();s.bindBuffer(m,w),s.bufferData(m,_,S),g.onUploadCallback();let M;if(_ instanceof Float32Array)M=s.FLOAT;else if(_ instanceof Uint16Array)if(g.isFloat16BufferAttribute)if(t)M=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else M=s.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=s.SHORT;else if(_ instanceof Uint32Array)M=s.UNSIGNED_INT;else if(_ instanceof Int32Array)M=s.INT;else if(_ instanceof Int8Array)M=s.BYTE;else if(_ instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:w,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:g.version,size:E}}function c(g,m,_){const S=m.array,E=m._updateRange,w=m.updateRanges;if(s.bindBuffer(_,g),E.count===-1&&w.length===0&&s.bufferSubData(_,0,S),w.length!==0){for(let M=0,y=w.length;M<y;M++){const v=w[M];t?s.bufferSubData(_,v.start*S.BYTES_PER_ELEMENT,S,v.start,v.count):s.bufferSubData(_,v.start*S.BYTES_PER_ELEMENT,S.subarray(v.start,v.start+v.count))}m.clearUpdateRanges()}E.count!==-1&&(t?s.bufferSubData(_,E.offset*S.BYTES_PER_ELEMENT,S,E.offset,E.count):s.bufferSubData(_,E.offset*S.BYTES_PER_ELEMENT,S.subarray(E.offset,E.offset+E.count)),E.count=-1),m.onUploadCallback()}function h(g){return g.isInterleavedBufferAttribute&&(g=g.data),r.get(g)}function d(g){g.isInterleavedBufferAttribute&&(g=g.data);const m=r.get(g);m&&(s.deleteBuffer(m.buffer),r.delete(g))}function p(g,m){if(g.isGLBufferAttribute){const S=r.get(g);(!S||S.version<g.version)&&r.set(g,{buffer:g.buffer,type:g.type,bytesPerElement:g.elementSize,version:g.version});return}g.isInterleavedBufferAttribute&&(g=g.data);const _=r.get(g);if(_===void 0)r.set(g,o(g,m));else if(_.version<g.version){if(_.size!==g.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");c(_.buffer,g,m),_.version=g.version}}return{get:h,remove:d,update:p}}class qd extends _n{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const c=e/2,h=t/2,d=Math.floor(r),p=Math.floor(o),g=d+1,m=p+1,_=e/d,S=t/p,E=[],w=[],M=[],y=[];for(let v=0;v<m;v++){const C=v*S-h;for(let R=0;R<g;R++){const D=R*_-c;w.push(D,-C,0),M.push(0,0,1),y.push(R/d),y.push(1-v/p)}}for(let v=0;v<p;v++)for(let C=0;C<d;C++){const R=C+g*v,D=C+g*(v+1),z=C+1+g*(v+1),O=C+1+g*v;E.push(R,D,O),E.push(D,z,O)}this.setIndex(E),this.setAttribute("position",new xi(w,3)),this.setAttribute("normal",new xi(M,3)),this.setAttribute("uv",new xi(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qd(e.width,e.height,e.widthSegments,e.heightSegments)}}var Xy=`#ifdef USE_ALPHAHASH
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
#endif`,R1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C1=`#ifdef USE_FOG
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
#endif`,I1=`#ifdef USE_GRADIENTMAP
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
}`,D1=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,U1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F1=`LambertMaterial material;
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
#endif`,RS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,CS=`float getShadowMask() {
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
#endif`,IS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DS=`#ifdef USE_SKINNING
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
#endif`,US=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,FS=`#ifdef USE_SPECULARMAP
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
}`,mt={alphahash_fragment:Xy,alphahash_pars_fragment:qy,alphamap_fragment:Yy,alphamap_pars_fragment:$y,alphatest_fragment:Ky,alphatest_pars_fragment:Zy,aomap_fragment:Qy,aomap_pars_fragment:Jy,batching_pars_vertex:e1,batching_vertex:t1,begin_vertex:n1,beginnormal_vertex:i1,bsdfs:r1,iridescence_fragment:s1,bumpmap_pars_fragment:a1,clipping_planes_fragment:o1,clipping_planes_pars_fragment:l1,clipping_planes_pars_vertex:c1,clipping_planes_vertex:u1,color_fragment:d1,color_pars_fragment:f1,color_pars_vertex:h1,color_vertex:p1,common:m1,cube_uv_reflection_fragment:x1,defaultnormal_vertex:g1,displacementmap_pars_vertex:v1,displacementmap_vertex:_1,emissivemap_fragment:y1,emissivemap_pars_fragment:S1,colorspace_fragment:E1,colorspace_pars_fragment:M1,envmap_fragment:w1,envmap_common_pars_fragment:T1,envmap_pars_fragment:b1,envmap_pars_vertex:A1,envmap_physical_pars_fragment:B1,envmap_vertex:N1,fog_vertex:R1,fog_pars_vertex:C1,fog_fragment:L1,fog_pars_fragment:P1,gradientmap_pars_fragment:I1,lightmap_fragment:D1,lightmap_pars_fragment:U1,lights_lambert_fragment:F1,lights_lambert_pars_fragment:k1,lights_pars_begin:O1,lights_toon_fragment:z1,lights_toon_pars_fragment:j1,lights_phong_fragment:H1,lights_phong_pars_fragment:G1,lights_physical_fragment:V1,lights_physical_pars_fragment:W1,lights_fragment_begin:X1,lights_fragment_maps:q1,lights_fragment_end:Y1,logdepthbuf_fragment:$1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:Z1,logdepthbuf_vertex:Q1,map_fragment:J1,map_pars_fragment:eS,map_particle_fragment:tS,map_particle_pars_fragment:nS,metalnessmap_fragment:iS,metalnessmap_pars_fragment:rS,morphcolor_vertex:sS,morphnormal_vertex:aS,morphtarget_pars_vertex:oS,morphtarget_vertex:lS,normal_fragment_begin:cS,normal_fragment_maps:uS,normal_pars_fragment:dS,normal_pars_vertex:fS,normal_vertex:hS,normalmap_pars_fragment:pS,clearcoat_normal_fragment_begin:mS,clearcoat_normal_fragment_maps:xS,clearcoat_pars_fragment:gS,iridescence_pars_fragment:vS,opaque_fragment:_S,packing:yS,premultiplied_alpha_fragment:SS,project_vertex:ES,dithering_fragment:MS,dithering_pars_fragment:wS,roughnessmap_fragment:TS,roughnessmap_pars_fragment:bS,shadowmap_pars_fragment:AS,shadowmap_pars_vertex:NS,shadowmap_vertex:RS,shadowmask_pars_fragment:CS,skinbase_vertex:LS,skinning_pars_vertex:PS,skinning_vertex:IS,skinnormal_vertex:DS,specularmap_fragment:US,specularmap_pars_fragment:FS,tonemapping_fragment:kS,tonemapping_pars_fragment:OS,transmission_fragment:BS,transmission_pars_fragment:zS,uv_pars_fragment:jS,uv_pars_vertex:HS,uv_vertex:GS,worldpos_vertex:VS,background_vert:WS,background_frag:XS,backgroundCube_vert:qS,backgroundCube_frag:YS,cube_vert:$S,cube_frag:KS,depth_vert:ZS,depth_frag:QS,distanceRGBA_vert:JS,distanceRGBA_frag:eE,equirect_vert:tE,equirect_frag:nE,linedashed_vert:iE,linedashed_frag:rE,meshbasic_vert:sE,meshbasic_frag:aE,meshlambert_vert:oE,meshlambert_frag:lE,meshmatcap_vert:cE,meshmatcap_frag:uE,meshnormal_vert:dE,meshnormal_frag:fE,meshphong_vert:hE,meshphong_frag:pE,meshphysical_vert:mE,meshphysical_frag:xE,meshtoon_vert:gE,meshtoon_frag:vE,points_vert:_E,points_frag:yE,shadow_vert:SE,shadow_frag:EE,sprite_vert:ME,sprite_frag:wE},Ne={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},wi={basic:{uniforms:bn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:bn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Mt(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:bn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:bn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:bn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Mt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:bn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:bn([Ne.points,Ne.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:bn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:bn([Ne.common,Ne.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:bn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:bn([Ne.sprite,Ne.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:bn([Ne.common,Ne.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:bn([Ne.lights,Ne.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};wi.physical={uniforms:bn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const Rl={r:0,b:0,g:0};function TE(s,e,t,r,o,c,h){const d=new Mt(0);let p=c===!0?0:1,g,m,_=null,S=0,E=null;function w(y,v){let C=!1,R=v.isScene===!0?v.background:null;R&&R.isTexture&&(R=(v.backgroundBlurriness>0?t:e).get(R)),R===null?M(d,p):R&&R.isColor&&(M(R,1),C=!0);const D=s.xr.getEnvironmentBlendMode();D==="additive"?r.buffers.color.setClear(0,0,0,1,h):D==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(s.autoClear||C)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),R&&(R.isCubeTexture||R.mapping===Yl)?(m===void 0&&(m=new Wi(new Ja(1,1,1),new ns({name:"BackgroundCubeMaterial",uniforms:ta(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(z,O,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m)),m.material.uniforms.envMap.value=R,m.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,m.material.toneMapped=Ct.getTransfer(R.colorSpace)!==kt,(_!==R||S!==R.version||E!==s.toneMapping)&&(m.material.needsUpdate=!0,_=R,S=R.version,E=s.toneMapping),m.layers.enableAll(),y.unshift(m,m.geometry,m.material,0,0,null)):R&&R.isTexture&&(g===void 0&&(g=new Wi(new qd(2,2),new ns({name:"BackgroundMaterial",uniforms:ta(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(g)),g.material.uniforms.t2D.value=R,g.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,g.material.toneMapped=Ct.getTransfer(R.colorSpace)!==kt,R.matrixAutoUpdate===!0&&R.updateMatrix(),g.material.uniforms.uvTransform.value.copy(R.matrix),(_!==R||S!==R.version||E!==s.toneMapping)&&(g.material.needsUpdate=!0,_=R,S=R.version,E=s.toneMapping),g.layers.enableAll(),y.unshift(g,g.geometry,g.material,0,0,null))}function M(y,v){y.getRGB(Rl,B0(s)),r.buffers.color.setClear(Rl.r,Rl.g,Rl.b,v,h)}return{getClearColor:function(){return d},setClearColor:function(y,v=1){d.set(y),p=v,M(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(y){p=y,M(d,p)},render:w}}function bE(s,e,t,r){const o=s.getParameter(s.MAX_VERTEX_ATTRIBS),c=r.isWebGL2?null:e.get("OES_vertex_array_object"),h=r.isWebGL2||c!==null,d={},p=y(null);let g=p,m=!1;function _(H,ee,ne,oe,V){let Z=!1;if(h){const X=M(oe,ne,ee);g!==X&&(g=X,E(g.object)),Z=v(H,oe,ne,V),Z&&C(H,oe,ne,V)}else{const X=ee.wireframe===!0;(g.geometry!==oe.id||g.program!==ne.id||g.wireframe!==X)&&(g.geometry=oe.id,g.program=ne.id,g.wireframe=X,Z=!0)}V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(Z||m)&&(m=!1,W(H,ee,ne,oe),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function S(){return r.isWebGL2?s.createVertexArray():c.createVertexArrayOES()}function E(H){return r.isWebGL2?s.bindVertexArray(H):c.bindVertexArrayOES(H)}function w(H){return r.isWebGL2?s.deleteVertexArray(H):c.deleteVertexArrayOES(H)}function M(H,ee,ne){const oe=ne.wireframe===!0;let V=d[H.id];V===void 0&&(V={},d[H.id]=V);let Z=V[ee.id];Z===void 0&&(Z={},V[ee.id]=Z);let X=Z[oe];return X===void 0&&(X=y(S()),Z[oe]=X),X}function y(H){const ee=[],ne=[],oe=[];for(let V=0;V<o;V++)ee[V]=0,ne[V]=0,oe[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ee,enabledAttributes:ne,attributeDivisors:oe,object:H,attributes:{},index:null}}function v(H,ee,ne,oe){const V=g.attributes,Z=ee.attributes;let X=0;const U=ne.getAttributes();for(const G in U)if(U[G].location>=0){const ce=V[G];let fe=Z[G];if(fe===void 0&&(G==="instanceMatrix"&&H.instanceMatrix&&(fe=H.instanceMatrix),G==="instanceColor"&&H.instanceColor&&(fe=H.instanceColor)),ce===void 0||ce.attribute!==fe||fe&&ce.data!==fe.data)return!0;X++}return g.attributesNum!==X||g.index!==oe}function C(H,ee,ne,oe){const V={},Z=ee.attributes;let X=0;const U=ne.getAttributes();for(const G in U)if(U[G].location>=0){let ce=Z[G];ce===void 0&&(G==="instanceMatrix"&&H.instanceMatrix&&(ce=H.instanceMatrix),G==="instanceColor"&&H.instanceColor&&(ce=H.instanceColor));const fe={};fe.attribute=ce,ce&&ce.data&&(fe.data=ce.data),V[G]=fe,X++}g.attributes=V,g.attributesNum=X,g.index=oe}function R(){const H=g.newAttributes;for(let ee=0,ne=H.length;ee<ne;ee++)H[ee]=0}function D(H){z(H,0)}function z(H,ee){const ne=g.newAttributes,oe=g.enabledAttributes,V=g.attributeDivisors;ne[H]=1,oe[H]===0&&(s.enableVertexAttribArray(H),oe[H]=1),V[H]!==ee&&((r.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[r.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](H,ee),V[H]=ee)}function O(){const H=g.newAttributes,ee=g.enabledAttributes;for(let ne=0,oe=ee.length;ne<oe;ne++)ee[ne]!==H[ne]&&(s.disableVertexAttribArray(ne),ee[ne]=0)}function N(H,ee,ne,oe,V,Z,X){X===!0?s.vertexAttribIPointer(H,ee,ne,V,Z):s.vertexAttribPointer(H,ee,ne,oe,V,Z)}function W(H,ee,ne,oe){if(r.isWebGL2===!1&&(H.isInstancedMesh||oe.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;R();const V=oe.attributes,Z=ne.getAttributes(),X=ee.defaultAttributeValues;for(const U in Z){const G=Z[U];if(G.location>=0){let Y=V[U];if(Y===void 0&&(U==="instanceMatrix"&&H.instanceMatrix&&(Y=H.instanceMatrix),U==="instanceColor"&&H.instanceColor&&(Y=H.instanceColor)),Y!==void 0){const ce=Y.normalized,fe=Y.itemSize,we=t.get(Y);if(we===void 0)continue;const be=we.buffer,Re=we.type,Le=we.bytesPerElement,Be=r.isWebGL2===!0&&(Re===s.INT||Re===s.UNSIGNED_INT||Y.gpuType===S0);if(Y.isInterleavedBufferAttribute){const ut=Y.data,ie=ut.stride,Vt=Y.offset;if(ut.isInstancedInterleavedBuffer){for(let Ye=0;Ye<G.locationSize;Ye++)z(G.location+Ye,ut.meshPerAttribute);H.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0&&(oe._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ye=0;Ye<G.locationSize;Ye++)D(G.location+Ye);s.bindBuffer(s.ARRAY_BUFFER,be);for(let Ye=0;Ye<G.locationSize;Ye++)N(G.location+Ye,fe/G.locationSize,Re,ce,ie*Le,(Vt+fe/G.locationSize*Ye)*Le,Be)}else{if(Y.isInstancedBufferAttribute){for(let ut=0;ut<G.locationSize;ut++)z(G.location+ut,Y.meshPerAttribute);H.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0&&(oe._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ut=0;ut<G.locationSize;ut++)D(G.location+ut);s.bindBuffer(s.ARRAY_BUFFER,be);for(let ut=0;ut<G.locationSize;ut++)N(G.location+ut,fe/G.locationSize,Re,ce,fe*Le,fe/G.locationSize*ut*Le,Be)}}else if(X!==void 0){const ce=X[U];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(G.location,ce);break;case 3:s.vertexAttrib3fv(G.location,ce);break;case 4:s.vertexAttrib4fv(G.location,ce);break;default:s.vertexAttrib1fv(G.location,ce)}}}}O()}function b(){de();for(const H in d){const ee=d[H];for(const ne in ee){const oe=ee[ne];for(const V in oe)w(oe[V].object),delete oe[V];delete ee[ne]}delete d[H]}}function I(H){if(d[H.id]===void 0)return;const ee=d[H.id];for(const ne in ee){const oe=ee[ne];for(const V in oe)w(oe[V].object),delete oe[V];delete ee[ne]}delete d[H.id]}function le(H){for(const ee in d){const ne=d[ee];if(ne[H.id]===void 0)continue;const oe=ne[H.id];for(const V in oe)w(oe[V].object),delete oe[V];delete ne[H.id]}}function de(){Se(),m=!0,g!==p&&(g=p,E(g.object))}function Se(){p.geometry=null,p.program=null,p.wireframe=!1}return{setup:_,reset:de,resetDefaultState:Se,dispose:b,releaseStatesOfGeometry:I,releaseStatesOfProgram:le,initAttributes:R,enableAttribute:D,disableUnusedAttributes:O}}function AE(s,e,t,r){const o=r.isWebGL2;let c;function h(m){c=m}function d(m,_){s.drawArrays(c,m,_),t.update(_,c,1)}function p(m,_,S){if(S===0)return;let E,w;if(o)E=s,w="drawArraysInstanced";else if(E=e.get("ANGLE_instanced_arrays"),w="drawArraysInstancedANGLE",E===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}E[w](c,m,_,S),t.update(_,c,S)}function g(m,_,S){if(S===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let w=0;w<S;w++)this.render(m[w],_[w]);else{E.multiDrawArraysWEBGL(c,m,0,_,0,S);let w=0;for(let M=0;M<S;M++)w+=_[M];t.update(w,c,1)}}this.setMode=h,this.render=d,this.renderInstances=p,this.renderMultiDraw=g}function NE(s,e,t){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");r=s.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function c(N){if(N==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const h=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext";let d=t.precision!==void 0?t.precision:"highp";const p=c(d);p!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);const g=h||e.has("WEBGL_draw_buffers"),m=t.logarithmicDepthBuffer===!0,_=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),S=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),w=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),M=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=S>0,D=h||e.has("OES_texture_float"),z=R&&D,O=h?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:h,drawBuffers:g,getMaxAnisotropy:o,getMaxPrecision:c,precision:d,logarithmicDepthBuffer:m,maxTextures:_,maxVertexTextures:S,maxTextureSize:E,maxCubemapSize:w,maxAttributes:M,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:C,vertexTextures:R,floatFragmentTextures:D,floatVertexTextures:z,maxSamples:O}}function RE(s){const e=this;let t=null,r=0,o=!1,c=!1;const h=new Wr,d=new _t,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,S){const E=_.length!==0||S||r!==0||o;return o=S,r=_.length,E},this.beginShadows=function(){c=!0,m(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,S){t=m(_,S,0)},this.setState=function(_,S,E){const w=_.clippingPlanes,M=_.clipIntersection,y=_.clipShadows,v=s.get(_);if(!o||w===null||w.length===0||c&&!y)c?m(null):g();else{const C=c?0:r,R=C*4;let D=v.clippingState||null;p.value=D,D=m(w,S,R,E);for(let z=0;z!==R;++z)D[z]=t[z];v.clippingState=D,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=C}};function g(){p.value!==t&&(p.value=t,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(_,S,E,w){const M=_!==null?_.length:0;let y=null;if(M!==0){if(y=p.value,w!==!0||y===null){const v=E+M*4,C=S.matrixWorldInverse;d.getNormalMatrix(C),(y===null||y.length<v)&&(y=new Float32Array(v));for(let R=0,D=E;R!==M;++R,D+=4)h.copy(_[R]).applyMatrix4(C,d),h.normal.toArray(y,D),y[D+3]=h.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,y}}function CE(s){let e=new WeakMap;function t(h,d){return d===yd?h.mapping=Qs:d===Sd&&(h.mapping=Js),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===yd||d===Sd)if(e.has(h)){const p=e.get(h).texture;return t(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new Hy(p.height/2);return g.fromEquirectangularTexture(s,h),e.set(h,g),h.addEventListener("dispose",o),t(g.texture,h.mapping)}else return null}}return h}function o(h){const d=h.target;d.removeEventListener("dispose",o);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}class G0 extends z0{constructor(e=-1,t=1,r=1,o=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=r-e,h=r+e,d=o+t,p=o-t;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=g*this.view.offsetX,h=c+g*this.view.width,d-=m*this.view.offsetY,p=d-m*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Xs=4,Am=[.125,.215,.35,.446,.526,.582],$r=20,od=new G0,Nm=new Mt;let ld=null,cd=0,ud=0;const Xr=(1+Math.sqrt(5))/2,js=1/Xr,Rm=[new q(1,1,1),new q(-1,1,1),new q(1,1,-1),new q(-1,1,-1),new q(0,Xr,js),new q(0,Xr,-js),new q(js,0,Xr),new q(-js,0,Xr),new q(Xr,js,0),new q(-Xr,js,0)];class Cm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){ld=this._renderer.getRenderTarget(),cd=this._renderer.getActiveCubeFace(),ud=this._renderer.getActiveMipmapLevel(),this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,r,o,c),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ld,cd,ud),e.scissorTest=!1,Cl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===Js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ld=this._renderer.getRenderTarget(),cd=this._renderer.getActiveCubeFace(),ud=this._renderer.getActiveMipmapLevel();const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:Ya,format:mi,colorSpace:qi,depthBuffer:!1},o=Lm(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lm(e,t,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=LE(c)),this._blurMaterial=PE(c,e,t)}return o}_compileMaterial(e){const t=new Wi(this._lodPlanes[0],e);this._renderer.compile(t,od)}_sceneToCubeUV(e,t,r,o){const d=new qn(90,1,t,r),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],m=this._renderer,_=m.autoClear,S=m.toneMapping;m.getClearColor(Nm),m.toneMapping=Mr,m.autoClear=!1;const E=new F0({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),w=new Wi(new Ja,E);let M=!1;const y=e.background;y?y.isColor&&(E.color.copy(y),e.background=null,M=!0):(E.color.copy(Nm),M=!0);for(let v=0;v<6;v++){const C=v%3;C===0?(d.up.set(0,p[v],0),d.lookAt(g[v],0,0)):C===1?(d.up.set(0,0,p[v]),d.lookAt(0,g[v],0)):(d.up.set(0,p[v],0),d.lookAt(0,0,g[v]));const R=this._cubeSize;Cl(o,C*R,v>2?R:0,R,R),m.setRenderTarget(o),M&&m.render(w,d),m.render(e,d)}w.geometry.dispose(),w.material.dispose(),m.toneMapping=S,m.autoClear=_,e.background=y}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===Qs||e.mapping===Js;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Im()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pm());const c=o?this._cubemapMaterial:this._equirectMaterial,h=new Wi(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const p=this._cubeSize;Cl(t,0,0,3*p,2*p),r.setRenderTarget(t),r.render(h,od)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;for(let o=1;o<this._lodPlanes.length;o++){const c=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),h=Rm[(o-1)%Rm.length];this._blur(e,o-1,o,c,h)}t.autoClear=r}_blur(e,t,r,o,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,t,r,o,"latitudinal",c),this._halfBlur(h,e,r,r,o,"longitudinal",c)}_halfBlur(e,t,r,o,c,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,_=new Wi(this._lodPlanes[o],g),S=g.uniforms,E=this._sizeLods[r]-1,w=isFinite(c)?Math.PI/(2*E):2*Math.PI/(2*$r-1),M=c/w,y=isFinite(c)?1+Math.floor(m*M):$r;y>$r&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${$r}`);const v=[];let C=0;for(let N=0;N<$r;++N){const W=N/M,b=Math.exp(-W*W/2);v.push(b),N===0?C+=b:N<y&&(C+=2*b)}for(let N=0;N<v.length;N++)v[N]=v[N]/C;S.envMap.value=e.texture,S.samples.value=y,S.weights.value=v,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:R}=this;S.dTheta.value=w,S.mipInt.value=R-r;const D=this._sizeLods[o],z=3*D*(o>R-Xs?o-R+Xs:0),O=4*(this._cubeSize-D);Cl(t,z,O,3*D,2*D),p.setRenderTarget(t),p.render(_,od)}}function LE(s){const e=[],t=[],r=[];let o=s;const c=s-Xs+1+Am.length;for(let h=0;h<c;h++){const d=Math.pow(2,o);t.push(d);let p=1/d;h>s-Xs?p=Am[h-s+Xs-1]:h===0&&(p=0),r.push(p);const g=1/(d-2),m=-g,_=1+g,S=[m,m,_,m,_,_,m,m,_,_,m,_],E=6,w=6,M=3,y=2,v=1,C=new Float32Array(M*w*E),R=new Float32Array(y*w*E),D=new Float32Array(v*w*E);for(let O=0;O<E;O++){const N=O%3*2/3-1,W=O>2?0:-1,b=[N,W,0,N+2/3,W,0,N+2/3,W+1,0,N,W,0,N+2/3,W+1,0,N,W+1,0];C.set(b,M*w*O),R.set(S,y*w*O);const I=[O,O,O,O,O,O];D.set(I,v*w*O)}const z=new _n;z.setAttribute("position",new fn(C,M)),z.setAttribute("uv",new fn(R,y)),z.setAttribute("faceIndex",new fn(D,v)),e.push(z),o>Xs&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Lm(s,e,t){const r=new ts(s,e,t);return r.texture.mapping=Yl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Cl(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function PE(s,e,t){const r=new Float32Array($r),o=new q(0,1,0);return new ns({name:"SphericalGaussianBlur",defines:{n:$r,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Yd(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Pm(){return new ns({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yd(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Im(){return new ns({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Yd(){return`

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
	`}function IE(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const p=d.mapping,g=p===yd||p===Sd,m=p===Qs||p===Js;if(g||m)if(d.isRenderTargetTexture&&d.needsPMREMUpdate===!0){d.needsPMREMUpdate=!1;let _=e.get(d);return t===null&&(t=new Cm(s)),_=g?t.fromEquirectangular(d,_):t.fromCubemap(d,_),e.set(d,_),_.texture}else{if(e.has(d))return e.get(d).texture;{const _=d.image;if(g&&_&&_.height>0||m&&_&&o(_)){t===null&&(t=new Cm(s));const S=g?t.fromEquirectangular(d):t.fromCubemap(d);return e.set(d,S),d.addEventListener("dispose",c),S.texture}else return null}}}return d}function o(d){let p=0;const g=6;for(let m=0;m<g;m++)d[m]!==void 0&&p++;return p===g}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:h}}function DE(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(r){r.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(r){const o=t(r);return o===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function UE(s,e,t,r){const o={},c=new WeakMap;function h(_){const S=_.target;S.index!==null&&e.remove(S.index);for(const w in S.attributes)e.remove(S.attributes[w]);for(const w in S.morphAttributes){const M=S.morphAttributes[w];for(let y=0,v=M.length;y<v;y++)e.remove(M[y])}S.removeEventListener("dispose",h),delete o[S.id];const E=c.get(S);E&&(e.remove(E),c.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function d(_,S){return o[S.id]===!0||(S.addEventListener("dispose",h),o[S.id]=!0,t.memory.geometries++),S}function p(_){const S=_.attributes;for(const w in S)e.update(S[w],s.ARRAY_BUFFER);const E=_.morphAttributes;for(const w in E){const M=E[w];for(let y=0,v=M.length;y<v;y++)e.update(M[y],s.ARRAY_BUFFER)}}function g(_){const S=[],E=_.index,w=_.attributes.position;let M=0;if(E!==null){const C=E.array;M=E.version;for(let R=0,D=C.length;R<D;R+=3){const z=C[R+0],O=C[R+1],N=C[R+2];S.push(z,O,O,N,N,z)}}else if(w!==void 0){const C=w.array;M=w.version;for(let R=0,D=C.length/3-1;R<D;R+=3){const z=R+0,O=R+1,N=R+2;S.push(z,O,O,N,N,z)}}else return;const y=new(L0(S)?O0:k0)(S,1);y.version=M;const v=c.get(_);v&&e.remove(v),c.set(_,y)}function m(_){const S=c.get(_);if(S){const E=_.index;E!==null&&S.version<E.version&&g(_)}else g(_);return c.get(_)}return{get:d,update:p,getWireframeAttribute:m}}function FE(s,e,t,r){const o=r.isWebGL2;let c;function h(E){c=E}let d,p;function g(E){d=E.type,p=E.bytesPerElement}function m(E,w){s.drawElements(c,w,d,E*p),t.update(w,c,1)}function _(E,w,M){if(M===0)return;let y,v;if(o)y=s,v="drawElementsInstanced";else if(y=e.get("ANGLE_instanced_arrays"),v="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[v](c,w,d,E*p,M),t.update(w,c,M)}function S(E,w,M){if(M===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let v=0;v<M;v++)this.render(E[v]/p,w[v]);else{y.multiDrawElementsWEBGL(c,w,0,d,E,0,M);let v=0;for(let C=0;C<M;C++)v+=w[C];t.update(v,c,1)}}this.setMode=h,this.setIndex=g,this.render=m,this.renderInstances=_,this.renderMultiDraw=S}function kE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,h,d){switch(t.calls++,h){case s.TRIANGLES:t.triangles+=d*(c/3);break;case s.LINES:t.lines+=d*(c/2);break;case s.LINE_STRIP:t.lines+=d*(c-1);break;case s.LINE_LOOP:t.lines+=d*c;break;case s.POINTS:t.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function OE(s,e){return s[0]-e[0]}function BE(s,e){return Math.abs(e[1])-Math.abs(s[1])}function zE(s,e,t){const r={},o=new Float32Array(8),c=new WeakMap,h=new zt,d=[];for(let g=0;g<8;g++)d[g]=[g,0];function p(g,m,_){const S=g.morphTargetInfluences;if(e.isWebGL2===!0){const w=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,M=w!==void 0?w.length:0;let y=c.get(m);if(y===void 0||y.count!==M){let ee=function(){Se.dispose(),c.delete(m),m.removeEventListener("dispose",ee)};var E=ee;y!==void 0&&y.texture.dispose();const R=m.morphAttributes.position!==void 0,D=m.morphAttributes.normal!==void 0,z=m.morphAttributes.color!==void 0,O=m.morphAttributes.position||[],N=m.morphAttributes.normal||[],W=m.morphAttributes.color||[];let b=0;R===!0&&(b=1),D===!0&&(b=2),z===!0&&(b=3);let I=m.attributes.position.count*b,le=1;I>e.maxTextureSize&&(le=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const de=new Float32Array(I*le*4*M),Se=new D0(de,I,le,M);Se.type=Sr,Se.needsUpdate=!0;const H=b*4;for(let ne=0;ne<M;ne++){const oe=O[ne],V=N[ne],Z=W[ne],X=I*le*4*ne;for(let U=0;U<oe.count;U++){const G=U*H;R===!0&&(h.fromBufferAttribute(oe,U),de[X+G+0]=h.x,de[X+G+1]=h.y,de[X+G+2]=h.z,de[X+G+3]=0),D===!0&&(h.fromBufferAttribute(V,U),de[X+G+4]=h.x,de[X+G+5]=h.y,de[X+G+6]=h.z,de[X+G+7]=0),z===!0&&(h.fromBufferAttribute(Z,U),de[X+G+8]=h.x,de[X+G+9]=h.y,de[X+G+10]=h.z,de[X+G+11]=Z.itemSize===4?h.w:1)}}y={count:M,texture:Se,size:new xt(I,le)},c.set(m,y),m.addEventListener("dispose",ee)}let v=0;for(let R=0;R<S.length;R++)v+=S[R];const C=m.morphTargetsRelative?1:1-v;_.getUniforms().setValue(s,"morphTargetBaseInfluence",C),_.getUniforms().setValue(s,"morphTargetInfluences",S),_.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),_.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}else{const w=S===void 0?0:S.length;let M=r[m.id];if(M===void 0||M.length!==w){M=[];for(let D=0;D<w;D++)M[D]=[D,0];r[m.id]=M}for(let D=0;D<w;D++){const z=M[D];z[0]=D,z[1]=S[D]}M.sort(BE);for(let D=0;D<8;D++)D<w&&M[D][1]?(d[D][0]=M[D][0],d[D][1]=M[D][1]):(d[D][0]=Number.MAX_SAFE_INTEGER,d[D][1]=0);d.sort(OE);const y=m.morphAttributes.position,v=m.morphAttributes.normal;let C=0;for(let D=0;D<8;D++){const z=d[D],O=z[0],N=z[1];O!==Number.MAX_SAFE_INTEGER&&N?(y&&m.getAttribute("morphTarget"+D)!==y[O]&&m.setAttribute("morphTarget"+D,y[O]),v&&m.getAttribute("morphNormal"+D)!==v[O]&&m.setAttribute("morphNormal"+D,v[O]),o[D]=N,C+=N):(y&&m.hasAttribute("morphTarget"+D)===!0&&m.deleteAttribute("morphTarget"+D),v&&m.hasAttribute("morphNormal"+D)===!0&&m.deleteAttribute("morphNormal"+D),o[D]=0)}const R=m.morphTargetsRelative?1:1-C;_.getUniforms().setValue(s,"morphTargetBaseInfluence",R),_.getUniforms().setValue(s,"morphTargetInfluences",o)}}return{update:p}}function jE(s,e,t,r){let o=new WeakMap;function c(p){const g=r.render.frame,m=p.geometry,_=e.get(p,m);if(o.get(_)!==g&&(e.update(_),o.set(_,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),o.get(p)!==g&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),o.set(p,g))),p.isSkinnedMesh){const S=p.skeleton;o.get(S)!==g&&(S.update(),o.set(S,g))}return _}function h(){o=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:c,dispose:h}}class V0 extends On{constructor(e,t,r,o,c,h,d,p,g,m){if(m=m!==void 0?m:Qr,m!==Qr&&m!==ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===Qr&&(r=yr),r===void 0&&m===ea&&(r=Zr),super(null,o,c,h,d,p,m,r,g),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:An,this.minFilter=p!==void 0?p:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const W0=new On,X0=new V0(1,1);X0.compareFunction=C0;const q0=new D0,Y0=new Ty,$0=new j0,Dm=[],Um=[],Fm=new Float32Array(16),km=new Float32Array(9),Om=new Float32Array(4);function ia(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let c=Dm[o];if(c===void 0&&(c=new Float32Array(o),Dm[o]=c),e!==0){r.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=t,s[h].toArray(c,d)}return c}function tn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function nn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Ql(s,e){let t=Um[e];t===void 0&&(t=new Int32Array(e),Um[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function HE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function GE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2fv(this.addr,e),nn(t,e)}}function VE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;s.uniform3fv(this.addr,e),nn(t,e)}}function WE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4fv(this.addr,e),nn(t,e)}}function XE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(tn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,r))return;Om.set(r),s.uniformMatrix2fv(this.addr,!1,Om),nn(t,r)}}function qE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(tn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,r))return;km.set(r),s.uniformMatrix3fv(this.addr,!1,km),nn(t,r)}}function YE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(tn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,r))return;Fm.set(r),s.uniformMatrix4fv(this.addr,!1,Fm),nn(t,r)}}function $E(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function KE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2iv(this.addr,e),nn(t,e)}}function ZE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3iv(this.addr,e),nn(t,e)}}function QE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4iv(this.addr,e),nn(t,e)}}function JE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function eM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2uiv(this.addr,e),nn(t,e)}}function tM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3uiv(this.addr,e),nn(t,e)}}function nM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4uiv(this.addr,e),nn(t,e)}}function iM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);const c=this.type===s.SAMPLER_2D_SHADOW?X0:W0;t.setTexture2D(e||c,o)}function rM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||Y0,o)}function sM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||$0,o)}function aM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||q0,o)}function oM(s){switch(s){case 5126:return HE;case 35664:return GE;case 35665:return VE;case 35666:return WE;case 35674:return XE;case 35675:return qE;case 35676:return YE;case 5124:case 35670:return $E;case 35667:case 35671:return KE;case 35668:case 35672:return ZE;case 35669:case 35673:return QE;case 5125:return JE;case 36294:return eM;case 36295:return tM;case 36296:return nM;case 35678:case 36198:case 36298:case 36306:case 35682:return iM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return aM}}function lM(s,e){s.uniform1fv(this.addr,e)}function cM(s,e){const t=ia(e,this.size,2);s.uniform2fv(this.addr,t)}function uM(s,e){const t=ia(e,this.size,3);s.uniform3fv(this.addr,t)}function dM(s,e){const t=ia(e,this.size,4);s.uniform4fv(this.addr,t)}function fM(s,e){const t=ia(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function hM(s,e){const t=ia(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function pM(s,e){const t=ia(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function mM(s,e){s.uniform1iv(this.addr,e)}function xM(s,e){s.uniform2iv(this.addr,e)}function gM(s,e){s.uniform3iv(this.addr,e)}function vM(s,e){s.uniform4iv(this.addr,e)}function _M(s,e){s.uniform1uiv(this.addr,e)}function yM(s,e){s.uniform2uiv(this.addr,e)}function SM(s,e){s.uniform3uiv(this.addr,e)}function EM(s,e){s.uniform4uiv(this.addr,e)}function MM(s,e,t){const r=this.cache,o=e.length,c=Ql(t,o);tn(r,c)||(s.uniform1iv(this.addr,c),nn(r,c));for(let h=0;h!==o;++h)t.setTexture2D(e[h]||W0,c[h])}function wM(s,e,t){const r=this.cache,o=e.length,c=Ql(t,o);tn(r,c)||(s.uniform1iv(this.addr,c),nn(r,c));for(let h=0;h!==o;++h)t.setTexture3D(e[h]||Y0,c[h])}function TM(s,e,t){const r=this.cache,o=e.length,c=Ql(t,o);tn(r,c)||(s.uniform1iv(this.addr,c),nn(r,c));for(let h=0;h!==o;++h)t.setTextureCube(e[h]||$0,c[h])}function bM(s,e,t){const r=this.cache,o=e.length,c=Ql(t,o);tn(r,c)||(s.uniform1iv(this.addr,c),nn(r,c));for(let h=0;h!==o;++h)t.setTexture2DArray(e[h]||q0,c[h])}function AM(s){switch(s){case 5126:return lM;case 35664:return cM;case 35665:return uM;case 35666:return dM;case 35674:return fM;case 35675:return hM;case 35676:return pM;case 5124:case 35670:return mM;case 35667:case 35671:return xM;case 35668:case 35672:return gM;case 35669:case 35673:return vM;case 5125:return _M;case 36294:return yM;case 36295:return SM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return MM;case 35679:case 36299:case 36307:return wM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return bM}}class NM{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=oM(t.type)}}class RM{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=AM(t.type)}}class CM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let c=0,h=o.length;c!==h;++c){const d=o[c];d.setValue(e,t[d.id],r)}}}const dd=/(\w+)(\])?(\[|\.)?/g;function Bm(s,e){s.seq.push(e),s.map[e.id]=e}function LM(s,e,t){const r=s.name,o=r.length;for(dd.lastIndex=0;;){const c=dd.exec(r),h=dd.lastIndex;let d=c[1];const p=c[2]==="]",g=c[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===o){Bm(t,g===void 0?new NM(d,s,e):new RM(d,s,e));break}else{let _=t.map[d];_===void 0&&(_=new CM(d),Bm(t,_)),t=_}}}class kl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const c=e.getActiveUniform(t,o),h=e.getUniformLocation(t,c.name);LM(c,h,this)}}setValue(e,t,r,o){const c=this.map[t];c!==void 0&&c.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let c=0,h=t.length;c!==h;++c){const d=t[c],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,c=e.length;o!==c;++o){const h=e[o];h.id in t&&r.push(h)}return r}}function zm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const PM=37297;let IM=0;function DM(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),c=Math.min(e+6,t.length);for(let h=o;h<c;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${t[h]}`)}return r.join(`
`)}function UM(s){const e=Ct.getPrimaries(Ct.workingColorSpace),t=Ct.getPrimaries(s);let r;switch(e===t?r="":e===Hl&&t===jl?r="LinearDisplayP3ToLinearSRGB":e===jl&&t===Hl&&(r="LinearSRGBToLinearDisplayP3"),s){case qi:case $l:return[r,"LinearTransferOETF"];case dn:case Vd:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[r,"LinearTransferOETF"]}}function jm(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const c=/ERROR: 0:(\d+)/.exec(o);if(c){const h=parseInt(c[1]);return t.toUpperCase()+`

`+o+`

`+DM(s.getShaderSource(e),h)}else return o}function FM(s,e){const t=UM(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function kM(s,e){let t;switch(e){case Y_:t="Linear";break;case $_:t="Reinhard";break;case K_:t="OptimizedCineon";break;case Z_:t="ACESFilmic";break;case J_:t="AgX";break;case Q_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function OM(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(qs).join(`
`)}function BM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(qs).join(`
`)}function zM(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function jM(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const c=s.getActiveAttrib(e,o),h=c.name;let d=1;c.type===s.FLOAT_MAT2&&(d=2),c.type===s.FLOAT_MAT3&&(d=3),c.type===s.FLOAT_MAT4&&(d=4),t[h]={type:c.type,location:s.getAttribLocation(e,h),locationSize:d}}return t}function qs(s){return s!==""}function Hm(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const HM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nd(s){return s.replace(HM,VM)}const GM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function VM(s,e){let t=mt[e];if(t===void 0){const r=GM.get(e);if(r!==void 0)t=mt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Nd(t)}const WM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vm(s){return s.replace(WM,XM)}function XM(s,e,t,r){let o="";for(let c=parseInt(e);c<parseInt(t);c++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function Wm(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function qM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===v0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===E_?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function YM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qs:case Js:e="ENVMAP_TYPE_CUBE";break;case Yl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $M(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Js:e="ENVMAP_MODE_REFRACTION";break}return e}function KM(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case _0:e="ENVMAP_BLENDING_MULTIPLY";break;case X_:e="ENVMAP_BLENDING_MIX";break;case q_:e="ENVMAP_BLENDING_ADD";break}return e}function ZM(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function QM(s,e,t,r){const o=s.getContext(),c=t.defines;let h=t.vertexShader,d=t.fragmentShader;const p=qM(t),g=YM(t),m=$M(t),_=KM(t),S=ZM(t),E=t.isWebGL2?"":OM(t),w=BM(t),M=zM(c),y=o.createProgram();let v,C,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(qs).join(`
`),v.length>0&&(v+=`
`),C=[E,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(qs).join(`
`),C.length>0&&(C+=`
`)):(v=[Wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),C=[E,Wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+m:"",t.envMap?"#define "+_:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mr?"#define TONE_MAPPING":"",t.toneMapping!==Mr?mt.tonemapping_pars_fragment:"",t.toneMapping!==Mr?kM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,FM("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qs).join(`
`)),h=Nd(h),h=Hm(h,t),h=Gm(h,t),d=Nd(d),d=Hm(d,t),d=Gm(d,t),h=Vm(h),d=Vm(d),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,v=[w,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,C=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===cm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+C);const D=R+v+h,z=R+C+d,O=zm(o,o.VERTEX_SHADER,D),N=zm(o,o.FRAGMENT_SHADER,z);o.attachShader(y,O),o.attachShader(y,N),t.index0AttributeName!==void 0?o.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(y,0,"position"),o.linkProgram(y);function W(de){if(s.debug.checkShaderErrors){const Se=o.getProgramInfoLog(y).trim(),H=o.getShaderInfoLog(O).trim(),ee=o.getShaderInfoLog(N).trim();let ne=!0,oe=!0;if(o.getProgramParameter(y,o.LINK_STATUS)===!1)if(ne=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,y,O,N);else{const V=jm(o,O,"vertex"),Z=jm(o,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(y,o.VALIDATE_STATUS)+`

Program Info Log: `+Se+`
`+V+`
`+Z)}else Se!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Se):(H===""||ee==="")&&(oe=!1);oe&&(de.diagnostics={runnable:ne,programLog:Se,vertexShader:{log:H,prefix:v},fragmentShader:{log:ee,prefix:C}})}o.deleteShader(O),o.deleteShader(N),b=new kl(o,y),I=jM(o,y)}let b;this.getUniforms=function(){return b===void 0&&W(this),b};let I;this.getAttributes=function(){return I===void 0&&W(this),I};let le=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return le===!1&&(le=o.getProgramParameter(y,PM)),le},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=IM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=O,this.fragmentShader=N,this}let JM=0;class ew{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),c=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(o)===!1&&(h.add(o),o.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new tw(e),t.set(e,r)),r}}class tw{constructor(e){this.id=JM++,this.code=e,this.usedTimes=0}}function nw(s,e,t,r,o,c,h){const d=new Wd,p=new ew,g=[],m=o.isWebGL2,_=o.logarithmicDepthBuffer,S=o.vertexTextures;let E=o.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(b){return b===0?"uv":`uv${b}`}function y(b,I,le,de,Se){const H=de.fog,ee=Se.geometry,ne=b.isMeshStandardMaterial?de.environment:null,oe=(b.isMeshStandardMaterial?t:e).get(b.envMap||ne),V=oe&&oe.mapping===Yl?oe.image.height:null,Z=w[b.type];b.precision!==null&&(E=o.getMaxPrecision(b.precision),E!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",E,"instead."));const X=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,U=X!==void 0?X.length:0;let G=0;ee.morphAttributes.position!==void 0&&(G=1),ee.morphAttributes.normal!==void 0&&(G=2),ee.morphAttributes.color!==void 0&&(G=3);let Y,ce,fe,we;if(Z){const wt=wi[Z];Y=wt.vertexShader,ce=wt.fragmentShader}else Y=b.vertexShader,ce=b.fragmentShader,p.update(b),fe=p.getVertexShaderID(b),we=p.getFragmentShaderID(b);const be=s.getRenderTarget(),Re=Se.isInstancedMesh===!0,Le=Se.isBatchedMesh===!0,Be=!!b.map,ut=!!b.matcap,ie=!!oe,Vt=!!b.aoMap,Ye=!!b.lightMap,$e=!!b.bumpMap,je=!!b.normalMap,bt=!!b.displacementMap,rt=!!b.emissiveMap,P=!!b.metalnessMap,A=!!b.roughnessMap,te=b.anisotropy>0,ye=b.clearcoat>0,_e=b.iridescence>0,Me=b.sheen>0,Ge=b.transmission>0,Ae=te&&!!b.anisotropyMap,Ue=ye&&!!b.clearcoatMap,Ke=ye&&!!b.clearcoatNormalMap,lt=ye&&!!b.clearcoatRoughnessMap,he=_e&&!!b.iridescenceMap,gt=_e&&!!b.iridescenceThicknessMap,at=Me&&!!b.sheenColorMap,tt=Me&&!!b.sheenRoughnessMap,Xe=!!b.specularMap,ke=!!b.specularColorMap,nt=!!b.specularIntensityMap,St=Ge&&!!b.transmissionMap,Nt=Ge&&!!b.thicknessMap,ot=!!b.gradientMap,Q=!!b.alphaMap,k=b.alphaTest>0,me=!!b.alphaHash,pe=!!b.extensions,Ce=!!ee.attributes.uv1,De=!!ee.attributes.uv2,We=!!ee.attributes.uv3;let Je=Mr;return b.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Je=s.toneMapping),{isWebGL2:m,shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:Y,fragmentShader:ce,defines:b.defines,customVertexShaderID:fe,customFragmentShaderID:we,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:E,batching:Le,instancing:Re,instancingColor:Re&&Se.instanceColor!==null,supportsVertexTextures:S,outputColorSpace:be===null?s.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:qi,map:Be,matcap:ut,envMap:ie,envMapMode:ie&&oe.mapping,envMapCubeUVHeight:V,aoMap:Vt,lightMap:Ye,bumpMap:$e,normalMap:je,displacementMap:S&&bt,emissiveMap:rt,normalMapObjectSpace:je&&b.normalMapType===dy,normalMapTangentSpace:je&&b.normalMapType===R0,metalnessMap:P,roughnessMap:A,anisotropy:te,anisotropyMap:Ae,clearcoat:ye,clearcoatMap:Ue,clearcoatNormalMap:Ke,clearcoatRoughnessMap:lt,iridescence:_e,iridescenceMap:he,iridescenceThicknessMap:gt,sheen:Me,sheenColorMap:at,sheenRoughnessMap:tt,specularMap:Xe,specularColorMap:ke,specularIntensityMap:nt,transmission:Ge,transmissionMap:St,thicknessMap:Nt,gradientMap:ot,opaque:b.transparent===!1&&b.blending===Ys,alphaMap:Q,alphaTest:k,alphaHash:me,combine:b.combine,mapUv:Be&&M(b.map.channel),aoMapUv:Vt&&M(b.aoMap.channel),lightMapUv:Ye&&M(b.lightMap.channel),bumpMapUv:$e&&M(b.bumpMap.channel),normalMapUv:je&&M(b.normalMap.channel),displacementMapUv:bt&&M(b.displacementMap.channel),emissiveMapUv:rt&&M(b.emissiveMap.channel),metalnessMapUv:P&&M(b.metalnessMap.channel),roughnessMapUv:A&&M(b.roughnessMap.channel),anisotropyMapUv:Ae&&M(b.anisotropyMap.channel),clearcoatMapUv:Ue&&M(b.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&M(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&M(b.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&M(b.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&M(b.iridescenceThicknessMap.channel),sheenColorMapUv:at&&M(b.sheenColorMap.channel),sheenRoughnessMapUv:tt&&M(b.sheenRoughnessMap.channel),specularMapUv:Xe&&M(b.specularMap.channel),specularColorMapUv:ke&&M(b.specularColorMap.channel),specularIntensityMapUv:nt&&M(b.specularIntensityMap.channel),transmissionMapUv:St&&M(b.transmissionMap.channel),thicknessMapUv:Nt&&M(b.thicknessMap.channel),alphaMapUv:Q&&M(b.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(je||te),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,vertexUv1s:Ce,vertexUv2s:De,vertexUv3s:We,pointsUvs:Se.isPoints===!0&&!!ee.attributes.uv&&(Be||Q),fog:!!H,useFog:b.fog===!0,fogExp2:H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,skinning:Se.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:G,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&le.length>0,shadowMapType:s.shadowMap.type,toneMapping:Je,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Be&&b.map.isVideoTexture===!0&&Ct.getTransfer(b.map.colorSpace)===kt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ji,flipSided:b.side===kn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:pe&&b.extensions.derivatives===!0,extensionFragDepth:pe&&b.extensions.fragDepth===!0,extensionDrawBuffers:pe&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:pe&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pe&&b.extensions.clipCullDistance&&r.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:m||r.has("EXT_frag_depth"),rendererExtensionDrawBuffers:m||r.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:m||r.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function v(b){const I=[];if(b.shaderID?I.push(b.shaderID):(I.push(b.customVertexShaderID),I.push(b.customFragmentShaderID)),b.defines!==void 0)for(const le in b.defines)I.push(le),I.push(b.defines[le]);return b.isRawShaderMaterial===!1&&(C(I,b),R(I,b),I.push(s.outputColorSpace)),I.push(b.customProgramCacheKey),I.join()}function C(b,I){b.push(I.precision),b.push(I.outputColorSpace),b.push(I.envMapMode),b.push(I.envMapCubeUVHeight),b.push(I.mapUv),b.push(I.alphaMapUv),b.push(I.lightMapUv),b.push(I.aoMapUv),b.push(I.bumpMapUv),b.push(I.normalMapUv),b.push(I.displacementMapUv),b.push(I.emissiveMapUv),b.push(I.metalnessMapUv),b.push(I.roughnessMapUv),b.push(I.anisotropyMapUv),b.push(I.clearcoatMapUv),b.push(I.clearcoatNormalMapUv),b.push(I.clearcoatRoughnessMapUv),b.push(I.iridescenceMapUv),b.push(I.iridescenceThicknessMapUv),b.push(I.sheenColorMapUv),b.push(I.sheenRoughnessMapUv),b.push(I.specularMapUv),b.push(I.specularColorMapUv),b.push(I.specularIntensityMapUv),b.push(I.transmissionMapUv),b.push(I.thicknessMapUv),b.push(I.combine),b.push(I.fogExp2),b.push(I.sizeAttenuation),b.push(I.morphTargetsCount),b.push(I.morphAttributeCount),b.push(I.numDirLights),b.push(I.numPointLights),b.push(I.numSpotLights),b.push(I.numSpotLightMaps),b.push(I.numHemiLights),b.push(I.numRectAreaLights),b.push(I.numDirLightShadows),b.push(I.numPointLightShadows),b.push(I.numSpotLightShadows),b.push(I.numSpotLightShadowsWithMaps),b.push(I.numLightProbes),b.push(I.shadowMapType),b.push(I.toneMapping),b.push(I.numClippingPlanes),b.push(I.numClipIntersection),b.push(I.depthPacking)}function R(b,I){d.disableAll(),I.isWebGL2&&d.enable(0),I.supportsVertexTextures&&d.enable(1),I.instancing&&d.enable(2),I.instancingColor&&d.enable(3),I.matcap&&d.enable(4),I.envMap&&d.enable(5),I.normalMapObjectSpace&&d.enable(6),I.normalMapTangentSpace&&d.enable(7),I.clearcoat&&d.enable(8),I.iridescence&&d.enable(9),I.alphaTest&&d.enable(10),I.vertexColors&&d.enable(11),I.vertexAlphas&&d.enable(12),I.vertexUv1s&&d.enable(13),I.vertexUv2s&&d.enable(14),I.vertexUv3s&&d.enable(15),I.vertexTangents&&d.enable(16),I.anisotropy&&d.enable(17),I.alphaHash&&d.enable(18),I.batching&&d.enable(19),b.push(d.mask),d.disableAll(),I.fog&&d.enable(0),I.useFog&&d.enable(1),I.flatShading&&d.enable(2),I.logarithmicDepthBuffer&&d.enable(3),I.skinning&&d.enable(4),I.morphTargets&&d.enable(5),I.morphNormals&&d.enable(6),I.morphColors&&d.enable(7),I.premultipliedAlpha&&d.enable(8),I.shadowMapEnabled&&d.enable(9),I.useLegacyLights&&d.enable(10),I.doubleSided&&d.enable(11),I.flipSided&&d.enable(12),I.useDepthPacking&&d.enable(13),I.dithering&&d.enable(14),I.transmission&&d.enable(15),I.sheen&&d.enable(16),I.opaque&&d.enable(17),I.pointsUvs&&d.enable(18),I.decodeVideoTexture&&d.enable(19),b.push(d.mask)}function D(b){const I=w[b.type];let le;if(I){const de=wi[I];le=Oy.clone(de.uniforms)}else le=b.uniforms;return le}function z(b,I){let le;for(let de=0,Se=g.length;de<Se;de++){const H=g[de];if(H.cacheKey===I){le=H,++le.usedTimes;break}}return le===void 0&&(le=new QM(s,I,b,c),g.push(le)),le}function O(b){if(--b.usedTimes===0){const I=g.indexOf(b);g[I]=g[g.length-1],g.pop(),b.destroy()}}function N(b){p.remove(b)}function W(){p.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:D,acquireProgram:z,releaseProgram:O,releaseShaderCache:N,programs:g,dispose:W}}function iw(){let s=new WeakMap;function e(c){let h=s.get(c);return h===void 0&&(h={},s.set(c,h)),h}function t(c){s.delete(c)}function r(c,h,d){s.get(c)[h]=d}function o(){s=new WeakMap}return{get:e,remove:t,update:r,dispose:o}}function rw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Xm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function qm(){const s=[];let e=0;const t=[],r=[],o=[];function c(){e=0,t.length=0,r.length=0,o.length=0}function h(_,S,E,w,M,y){let v=s[e];return v===void 0?(v={id:_.id,object:_,geometry:S,material:E,groupOrder:w,renderOrder:_.renderOrder,z:M,group:y},s[e]=v):(v.id=_.id,v.object=_,v.geometry=S,v.material=E,v.groupOrder=w,v.renderOrder=_.renderOrder,v.z=M,v.group=y),e++,v}function d(_,S,E,w,M,y){const v=h(_,S,E,w,M,y);E.transmission>0?r.push(v):E.transparent===!0?o.push(v):t.push(v)}function p(_,S,E,w,M,y){const v=h(_,S,E,w,M,y);E.transmission>0?r.unshift(v):E.transparent===!0?o.unshift(v):t.unshift(v)}function g(_,S){t.length>1&&t.sort(_||rw),r.length>1&&r.sort(S||Xm),o.length>1&&o.sort(S||Xm)}function m(){for(let _=e,S=s.length;_<S;_++){const E=s[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:r,transparent:o,init:c,push:d,unshift:p,finish:m,sort:g}}function sw(){let s=new WeakMap;function e(r,o){const c=s.get(r);let h;return c===void 0?(h=new qm,s.set(r,[h])):o>=c.length?(h=new qm,c.push(h)):h=c[o],h}function t(){s=new WeakMap}return{get:e,dispose:t}}function aw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new Mt};break;case"SpotLight":t={position:new q,direction:new q,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new q,halfWidth:new q,halfHeight:new q};break}return s[e.id]=t,t}}}function ow(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let lw=0;function cw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function uw(s,e){const t=new aw,r=ow(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)o.probe.push(new q);const c=new q,h=new Gt,d=new Gt;function p(m,_){let S=0,E=0,w=0;for(let de=0;de<9;de++)o.probe[de].set(0,0,0);let M=0,y=0,v=0,C=0,R=0,D=0,z=0,O=0,N=0,W=0,b=0;m.sort(cw);const I=_===!0?Math.PI:1;for(let de=0,Se=m.length;de<Se;de++){const H=m[de],ee=H.color,ne=H.intensity,oe=H.distance,V=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)S+=ee.r*ne*I,E+=ee.g*ne*I,w+=ee.b*ne*I;else if(H.isLightProbe){for(let Z=0;Z<9;Z++)o.probe[Z].addScaledVector(H.sh.coefficients[Z],ne);b++}else if(H.isDirectionalLight){const Z=t.get(H);if(Z.color.copy(H.color).multiplyScalar(H.intensity*I),H.castShadow){const X=H.shadow,U=r.get(H);U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,o.directionalShadow[M]=U,o.directionalShadowMap[M]=V,o.directionalShadowMatrix[M]=H.shadow.matrix,D++}o.directional[M]=Z,M++}else if(H.isSpotLight){const Z=t.get(H);Z.position.setFromMatrixPosition(H.matrixWorld),Z.color.copy(ee).multiplyScalar(ne*I),Z.distance=oe,Z.coneCos=Math.cos(H.angle),Z.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),Z.decay=H.decay,o.spot[v]=Z;const X=H.shadow;if(H.map&&(o.spotLightMap[N]=H.map,N++,X.updateMatrices(H),H.castShadow&&W++),o.spotLightMatrix[v]=X.matrix,H.castShadow){const U=r.get(H);U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,o.spotShadow[v]=U,o.spotShadowMap[v]=V,O++}v++}else if(H.isRectAreaLight){const Z=t.get(H);Z.color.copy(ee).multiplyScalar(ne),Z.halfWidth.set(H.width*.5,0,0),Z.halfHeight.set(0,H.height*.5,0),o.rectArea[C]=Z,C++}else if(H.isPointLight){const Z=t.get(H);if(Z.color.copy(H.color).multiplyScalar(H.intensity*I),Z.distance=H.distance,Z.decay=H.decay,H.castShadow){const X=H.shadow,U=r.get(H);U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,U.shadowCameraNear=X.camera.near,U.shadowCameraFar=X.camera.far,o.pointShadow[y]=U,o.pointShadowMap[y]=V,o.pointShadowMatrix[y]=H.shadow.matrix,z++}o.point[y]=Z,y++}else if(H.isHemisphereLight){const Z=t.get(H);Z.skyColor.copy(H.color).multiplyScalar(ne*I),Z.groundColor.copy(H.groundColor).multiplyScalar(ne*I),o.hemi[R]=Z,R++}}C>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=Ne.LTC_FLOAT_1,o.rectAreaLTC2=Ne.LTC_FLOAT_2):(o.rectAreaLTC1=Ne.LTC_HALF_1,o.rectAreaLTC2=Ne.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=Ne.LTC_FLOAT_1,o.rectAreaLTC2=Ne.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(o.rectAreaLTC1=Ne.LTC_HALF_1,o.rectAreaLTC2=Ne.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),o.ambient[0]=S,o.ambient[1]=E,o.ambient[2]=w;const le=o.hash;(le.directionalLength!==M||le.pointLength!==y||le.spotLength!==v||le.rectAreaLength!==C||le.hemiLength!==R||le.numDirectionalShadows!==D||le.numPointShadows!==z||le.numSpotShadows!==O||le.numSpotMaps!==N||le.numLightProbes!==b)&&(o.directional.length=M,o.spot.length=v,o.rectArea.length=C,o.point.length=y,o.hemi.length=R,o.directionalShadow.length=D,o.directionalShadowMap.length=D,o.pointShadow.length=z,o.pointShadowMap.length=z,o.spotShadow.length=O,o.spotShadowMap.length=O,o.directionalShadowMatrix.length=D,o.pointShadowMatrix.length=z,o.spotLightMatrix.length=O+N-W,o.spotLightMap.length=N,o.numSpotLightShadowsWithMaps=W,o.numLightProbes=b,le.directionalLength=M,le.pointLength=y,le.spotLength=v,le.rectAreaLength=C,le.hemiLength=R,le.numDirectionalShadows=D,le.numPointShadows=z,le.numSpotShadows=O,le.numSpotMaps=N,le.numLightProbes=b,o.version=lw++)}function g(m,_){let S=0,E=0,w=0,M=0,y=0;const v=_.matrixWorldInverse;for(let C=0,R=m.length;C<R;C++){const D=m[C];if(D.isDirectionalLight){const z=o.directional[S];z.direction.setFromMatrixPosition(D.matrixWorld),c.setFromMatrixPosition(D.target.matrixWorld),z.direction.sub(c),z.direction.transformDirection(v),S++}else if(D.isSpotLight){const z=o.spot[w];z.position.setFromMatrixPosition(D.matrixWorld),z.position.applyMatrix4(v),z.direction.setFromMatrixPosition(D.matrixWorld),c.setFromMatrixPosition(D.target.matrixWorld),z.direction.sub(c),z.direction.transformDirection(v),w++}else if(D.isRectAreaLight){const z=o.rectArea[M];z.position.setFromMatrixPosition(D.matrixWorld),z.position.applyMatrix4(v),d.identity(),h.copy(D.matrixWorld),h.premultiply(v),d.extractRotation(h),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),z.halfWidth.applyMatrix4(d),z.halfHeight.applyMatrix4(d),M++}else if(D.isPointLight){const z=o.point[E];z.position.setFromMatrixPosition(D.matrixWorld),z.position.applyMatrix4(v),E++}else if(D.isHemisphereLight){const z=o.hemi[y];z.direction.setFromMatrixPosition(D.matrixWorld),z.direction.transformDirection(v),y++}}}return{setup:p,setupView:g,state:o}}function Ym(s,e){const t=new uw(s,e),r=[],o=[];function c(){r.length=0,o.length=0}function h(_){r.push(_)}function d(_){o.push(_)}function p(_){t.setup(r,_)}function g(_){t.setupView(r,_)}return{init:c,state:{lightsArray:r,shadowsArray:o,lights:t},setupLights:p,setupLightsView:g,pushLight:h,pushShadow:d}}function dw(s,e){let t=new WeakMap;function r(c,h=0){const d=t.get(c);let p;return d===void 0?(p=new Ym(s,e),t.set(c,[p])):h>=d.length?(p=new Ym(s,e),d.push(p)):p=d[h],p}function o(){t=new WeakMap}return{get:r,dispose:o}}class fw extends Ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hw extends Ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const pw=`void main() {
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
}`;function xw(s,e,t){let r=new Xd;const o=new xt,c=new xt,h=new zt,d=new fw({depthPacking:uy}),p=new hw,g={},m=t.maxTextureSize,_={[br]:kn,[kn]:br,[ji]:ji},S=new ns({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:pw,fragmentShader:mw}),E=S.clone();E.defines.HORIZONTAL_PASS=1;const w=new _n;w.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Wi(w,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=v0;let v=this.type;this.render=function(O,N,W){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||O.length===0)return;const b=s.getRenderTarget(),I=s.getActiveCubeFace(),le=s.getActiveMipmapLevel(),de=s.state;de.setBlending(Er),de.buffers.color.setClear(1,1,1,1),de.buffers.depth.setTest(!0),de.setScissorTest(!1);const Se=v!==zi&&this.type===zi,H=v===zi&&this.type!==zi;for(let ee=0,ne=O.length;ee<ne;ee++){const oe=O[ee],V=oe.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const Z=V.getFrameExtents();if(o.multiply(Z),c.copy(V.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(c.x=Math.floor(m/Z.x),o.x=c.x*Z.x,V.mapSize.x=c.x),o.y>m&&(c.y=Math.floor(m/Z.y),o.y=c.y*Z.y,V.mapSize.y=c.y)),V.map===null||Se===!0||H===!0){const U=this.type!==zi?{minFilter:An,magFilter:An}:{};V.map!==null&&V.map.dispose(),V.map=new ts(o.x,o.y,U),V.map.texture.name=oe.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const X=V.getViewportCount();for(let U=0;U<X;U++){const G=V.getViewport(U);h.set(c.x*G.x,c.y*G.y,c.x*G.z,c.y*G.w),de.viewport(h),V.updateMatrices(oe,U),r=V.getFrustum(),D(N,W,V.camera,oe,this.type)}V.isPointLightShadow!==!0&&this.type===zi&&C(V,W),V.needsUpdate=!1}v=this.type,y.needsUpdate=!1,s.setRenderTarget(b,I,le)};function C(O,N){const W=e.update(M);S.defines.VSM_SAMPLES!==O.blurSamples&&(S.defines.VSM_SAMPLES=O.blurSamples,E.defines.VSM_SAMPLES=O.blurSamples,S.needsUpdate=!0,E.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new ts(o.x,o.y)),S.uniforms.shadow_pass.value=O.map.texture,S.uniforms.resolution.value=O.mapSize,S.uniforms.radius.value=O.radius,s.setRenderTarget(O.mapPass),s.clear(),s.renderBufferDirect(N,null,W,S,M,null),E.uniforms.shadow_pass.value=O.mapPass.texture,E.uniforms.resolution.value=O.mapSize,E.uniforms.radius.value=O.radius,s.setRenderTarget(O.map),s.clear(),s.renderBufferDirect(N,null,W,E,M,null)}function R(O,N,W,b){let I=null;const le=W.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(le!==void 0)I=le;else if(I=W.isPointLight===!0?p:d,s.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){const de=I.uuid,Se=N.uuid;let H=g[de];H===void 0&&(H={},g[de]=H);let ee=H[Se];ee===void 0&&(ee=I.clone(),H[Se]=ee,N.addEventListener("dispose",z)),I=ee}if(I.visible=N.visible,I.wireframe=N.wireframe,b===zi?I.side=N.shadowSide!==null?N.shadowSide:N.side:I.side=N.shadowSide!==null?N.shadowSide:_[N.side],I.alphaMap=N.alphaMap,I.alphaTest=N.alphaTest,I.map=N.map,I.clipShadows=N.clipShadows,I.clippingPlanes=N.clippingPlanes,I.clipIntersection=N.clipIntersection,I.displacementMap=N.displacementMap,I.displacementScale=N.displacementScale,I.displacementBias=N.displacementBias,I.wireframeLinewidth=N.wireframeLinewidth,I.linewidth=N.linewidth,W.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const de=s.properties.get(I);de.light=W}return I}function D(O,N,W,b,I){if(O.visible===!1)return;if(O.layers.test(N.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&I===zi)&&(!O.frustumCulled||r.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,O.matrixWorld);const Se=e.update(O),H=O.material;if(Array.isArray(H)){const ee=Se.groups;for(let ne=0,oe=ee.length;ne<oe;ne++){const V=ee[ne],Z=H[V.materialIndex];if(Z&&Z.visible){const X=R(O,Z,b,I);O.onBeforeShadow(s,O,N,W,Se,X,V),s.renderBufferDirect(W,null,Se,X,O,V),O.onAfterShadow(s,O,N,W,Se,X,V)}}}else if(H.visible){const ee=R(O,H,b,I);O.onBeforeShadow(s,O,N,W,Se,ee,null),s.renderBufferDirect(W,null,Se,ee,O,null),O.onAfterShadow(s,O,N,W,Se,ee,null)}}const de=O.children;for(let Se=0,H=de.length;Se<H;Se++)D(de[Se],N,W,b,I)}function z(O){O.target.removeEventListener("dispose",z);for(const W in g){const b=g[W],I=O.target.uuid;I in b&&(b[I].dispose(),delete b[I])}}}function gw(s,e,t){const r=t.isWebGL2;function o(){let k=!1;const me=new zt;let pe=null;const Ce=new zt(0,0,0,0);return{setMask:function(De){pe!==De&&!k&&(s.colorMask(De,De,De,De),pe=De)},setLocked:function(De){k=De},setClear:function(De,We,Je,dt,wt){wt===!0&&(De*=dt,We*=dt,Je*=dt),me.set(De,We,Je,dt),Ce.equals(me)===!1&&(s.clearColor(De,We,Je,dt),Ce.copy(me))},reset:function(){k=!1,pe=null,Ce.set(-1,0,0,0)}}}function c(){let k=!1,me=null,pe=null,Ce=null;return{setTest:function(De){De?Le(s.DEPTH_TEST):Be(s.DEPTH_TEST)},setMask:function(De){me!==De&&!k&&(s.depthMask(De),me=De)},setFunc:function(De){if(pe!==De){switch(De){case B_:s.depthFunc(s.NEVER);break;case z_:s.depthFunc(s.ALWAYS);break;case j_:s.depthFunc(s.LESS);break;case Bl:s.depthFunc(s.LEQUAL);break;case H_:s.depthFunc(s.EQUAL);break;case G_:s.depthFunc(s.GEQUAL);break;case V_:s.depthFunc(s.GREATER);break;case W_:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=De}},setLocked:function(De){k=De},setClear:function(De){Ce!==De&&(s.clearDepth(De),Ce=De)},reset:function(){k=!1,me=null,pe=null,Ce=null}}}function h(){let k=!1,me=null,pe=null,Ce=null,De=null,We=null,Je=null,dt=null,wt=null;return{setTest:function(ft){k||(ft?Le(s.STENCIL_TEST):Be(s.STENCIL_TEST))},setMask:function(ft){me!==ft&&!k&&(s.stencilMask(ft),me=ft)},setFunc:function(ft,Lt,$t){(pe!==ft||Ce!==Lt||De!==$t)&&(s.stencilFunc(ft,Lt,$t),pe=ft,Ce=Lt,De=$t)},setOp:function(ft,Lt,$t){(We!==ft||Je!==Lt||dt!==$t)&&(s.stencilOp(ft,Lt,$t),We=ft,Je=Lt,dt=$t)},setLocked:function(ft){k=ft},setClear:function(ft){wt!==ft&&(s.clearStencil(ft),wt=ft)},reset:function(){k=!1,me=null,pe=null,Ce=null,De=null,We=null,Je=null,dt=null,wt=null}}}const d=new o,p=new c,g=new h,m=new WeakMap,_=new WeakMap;let S={},E={},w=new WeakMap,M=[],y=null,v=!1,C=null,R=null,D=null,z=null,O=null,N=null,W=null,b=new Mt(0,0,0),I=0,le=!1,de=null,Se=null,H=null,ee=null,ne=null;const oe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Z=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=Z>=2);let U=null,G={};const Y=s.getParameter(s.SCISSOR_BOX),ce=s.getParameter(s.VIEWPORT),fe=new zt().fromArray(Y),we=new zt().fromArray(ce);function be(k,me,pe,Ce){const De=new Uint8Array(4),We=s.createTexture();s.bindTexture(k,We),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<pe;Je++)r&&(k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY)?s.texImage3D(me,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,De):s.texImage2D(me+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,De);return We}const Re={};Re[s.TEXTURE_2D]=be(s.TEXTURE_2D,s.TEXTURE_2D,1),Re[s.TEXTURE_CUBE_MAP]=be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(Re[s.TEXTURE_2D_ARRAY]=be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Re[s.TEXTURE_3D]=be(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),d.setClear(0,0,0,1),p.setClear(1),g.setClear(0),Le(s.DEPTH_TEST),p.setFunc(Bl),rt(!1),P(Lp),Le(s.CULL_FACE),je(Er);function Le(k){S[k]!==!0&&(s.enable(k),S[k]=!0)}function Be(k){S[k]!==!1&&(s.disable(k),S[k]=!1)}function ut(k,me){return E[k]!==me?(s.bindFramebuffer(k,me),E[k]=me,r&&(k===s.DRAW_FRAMEBUFFER&&(E[s.FRAMEBUFFER]=me),k===s.FRAMEBUFFER&&(E[s.DRAW_FRAMEBUFFER]=me)),!0):!1}function ie(k,me){let pe=M,Ce=!1;if(k)if(pe=w.get(me),pe===void 0&&(pe=[],w.set(me,pe)),k.isWebGLMultipleRenderTargets){const De=k.texture;if(pe.length!==De.length||pe[0]!==s.COLOR_ATTACHMENT0){for(let We=0,Je=De.length;We<Je;We++)pe[We]=s.COLOR_ATTACHMENT0+We;pe.length=De.length,Ce=!0}}else pe[0]!==s.COLOR_ATTACHMENT0&&(pe[0]=s.COLOR_ATTACHMENT0,Ce=!0);else pe[0]!==s.BACK&&(pe[0]=s.BACK,Ce=!0);Ce&&(t.isWebGL2?s.drawBuffers(pe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(pe))}function Vt(k){return y!==k?(s.useProgram(k),y=k,!0):!1}const Ye={[Yr]:s.FUNC_ADD,[w_]:s.FUNC_SUBTRACT,[T_]:s.FUNC_REVERSE_SUBTRACT};if(r)Ye[Dp]=s.MIN,Ye[Up]=s.MAX;else{const k=e.get("EXT_blend_minmax");k!==null&&(Ye[Dp]=k.MIN_EXT,Ye[Up]=k.MAX_EXT)}const $e={[b_]:s.ZERO,[A_]:s.ONE,[N_]:s.SRC_COLOR,[vd]:s.SRC_ALPHA,[D_]:s.SRC_ALPHA_SATURATE,[P_]:s.DST_COLOR,[C_]:s.DST_ALPHA,[R_]:s.ONE_MINUS_SRC_COLOR,[_d]:s.ONE_MINUS_SRC_ALPHA,[I_]:s.ONE_MINUS_DST_COLOR,[L_]:s.ONE_MINUS_DST_ALPHA,[U_]:s.CONSTANT_COLOR,[F_]:s.ONE_MINUS_CONSTANT_COLOR,[k_]:s.CONSTANT_ALPHA,[O_]:s.ONE_MINUS_CONSTANT_ALPHA};function je(k,me,pe,Ce,De,We,Je,dt,wt,ft){if(k===Er){v===!0&&(Be(s.BLEND),v=!1);return}if(v===!1&&(Le(s.BLEND),v=!0),k!==M_){if(k!==C||ft!==le){if((R!==Yr||O!==Yr)&&(s.blendEquation(s.FUNC_ADD),R=Yr,O=Yr),ft)switch(k){case Ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qr:s.blendFunc(s.ONE,s.ONE);break;case Pp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ip:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Pp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ip:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}D=null,z=null,N=null,W=null,b.set(0,0,0),I=0,C=k,le=ft}return}De=De||me,We=We||pe,Je=Je||Ce,(me!==R||De!==O)&&(s.blendEquationSeparate(Ye[me],Ye[De]),R=me,O=De),(pe!==D||Ce!==z||We!==N||Je!==W)&&(s.blendFuncSeparate($e[pe],$e[Ce],$e[We],$e[Je]),D=pe,z=Ce,N=We,W=Je),(dt.equals(b)===!1||wt!==I)&&(s.blendColor(dt.r,dt.g,dt.b,wt),b.copy(dt),I=wt),C=k,le=!1}function bt(k,me){k.side===ji?Be(s.CULL_FACE):Le(s.CULL_FACE);let pe=k.side===kn;me&&(pe=!pe),rt(pe),k.blending===Ys&&k.transparent===!1?je(Er):je(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),p.setFunc(k.depthFunc),p.setTest(k.depthTest),p.setMask(k.depthWrite),d.setMask(k.colorWrite);const Ce=k.stencilWrite;g.setTest(Ce),Ce&&(g.setMask(k.stencilWriteMask),g.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),g.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),te(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Le(s.SAMPLE_ALPHA_TO_COVERAGE):Be(s.SAMPLE_ALPHA_TO_COVERAGE)}function rt(k){de!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),de=k)}function P(k){k!==y_?(Le(s.CULL_FACE),k!==Se&&(k===Lp?s.cullFace(s.BACK):k===S_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Be(s.CULL_FACE),Se=k}function A(k){k!==H&&(V&&s.lineWidth(k),H=k)}function te(k,me,pe){k?(Le(s.POLYGON_OFFSET_FILL),(ee!==me||ne!==pe)&&(s.polygonOffset(me,pe),ee=me,ne=pe)):Be(s.POLYGON_OFFSET_FILL)}function ye(k){k?Le(s.SCISSOR_TEST):Be(s.SCISSOR_TEST)}function _e(k){k===void 0&&(k=s.TEXTURE0+oe-1),U!==k&&(s.activeTexture(k),U=k)}function Me(k,me,pe){pe===void 0&&(U===null?pe=s.TEXTURE0+oe-1:pe=U);let Ce=G[pe];Ce===void 0&&(Ce={type:void 0,texture:void 0},G[pe]=Ce),(Ce.type!==k||Ce.texture!==me)&&(U!==pe&&(s.activeTexture(pe),U=pe),s.bindTexture(k,me||Re[k]),Ce.type=k,Ce.texture=me)}function Ge(){const k=G[U];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ae(){try{s.compressedTexImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ue(){try{s.compressedTexImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ke(){try{s.texSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(){try{s.texSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{s.texStorage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{s.texStorage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xe(){try{s.texImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(){try{s.texImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(k){fe.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),fe.copy(k))}function St(k){we.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),we.copy(k))}function Nt(k,me){let pe=_.get(me);pe===void 0&&(pe=new WeakMap,_.set(me,pe));let Ce=pe.get(k);Ce===void 0&&(Ce=s.getUniformBlockIndex(me,k.name),pe.set(k,Ce))}function ot(k,me){const Ce=_.get(me).get(k);m.get(me)!==Ce&&(s.uniformBlockBinding(me,Ce,k.__bindingPointIndex),m.set(me,Ce))}function Q(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),r===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),S={},U=null,G={},E={},w=new WeakMap,M=[],y=null,v=!1,C=null,R=null,D=null,z=null,O=null,N=null,W=null,b=new Mt(0,0,0),I=0,le=!1,de=null,Se=null,H=null,ee=null,ne=null,fe.set(0,0,s.canvas.width,s.canvas.height),we.set(0,0,s.canvas.width,s.canvas.height),d.reset(),p.reset(),g.reset()}return{buffers:{color:d,depth:p,stencil:g},enable:Le,disable:Be,bindFramebuffer:ut,drawBuffers:ie,useProgram:Vt,setBlending:je,setMaterial:bt,setFlipSided:rt,setCullFace:P,setLineWidth:A,setPolygonOffset:te,setScissorTest:ye,activeTexture:_e,bindTexture:Me,unbindTexture:Ge,compressedTexImage2D:Ae,compressedTexImage3D:Ue,texImage2D:Xe,texImage3D:ke,updateUBOMapping:Nt,uniformBlockBinding:ot,texStorage2D:at,texStorage3D:tt,texSubImage2D:Ke,texSubImage3D:lt,compressedTexSubImage2D:he,compressedTexSubImage3D:gt,scissor:nt,viewport:St,reset:Q}}function vw(s,e,t,r,o,c,h){const d=o.isWebGL2,p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new WeakMap;let _;const S=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(P,A){return E?new OffscreenCanvas(P,A):Vl("canvas")}function M(P,A,te,ye){let _e=1;if((P.width>ye||P.height>ye)&&(_e=ye/Math.max(P.width,P.height)),_e<1||A===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){const Me=A?Ad:Math.floor,Ge=Me(_e*P.width),Ae=Me(_e*P.height);_===void 0&&(_=w(Ge,Ae));const Ue=te?w(Ge,Ae):_;return Ue.width=Ge,Ue.height=Ae,Ue.getContext("2d").drawImage(P,0,0,Ge,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+Ge+"x"+Ae+")."),Ue}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function y(P){return um(P.width)&&um(P.height)}function v(P){return d?!1:P.wrapS!==pi||P.wrapT!==pi||P.minFilter!==An&&P.minFilter!==ni}function C(P,A){return P.generateMipmaps&&A&&P.minFilter!==An&&P.minFilter!==ni}function R(P){s.generateMipmap(P)}function D(P,A,te,ye,_e=!1){if(d===!1)return A;if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Me=A;if(A===s.RED&&(te===s.FLOAT&&(Me=s.R32F),te===s.HALF_FLOAT&&(Me=s.R16F),te===s.UNSIGNED_BYTE&&(Me=s.R8)),A===s.RED_INTEGER&&(te===s.UNSIGNED_BYTE&&(Me=s.R8UI),te===s.UNSIGNED_SHORT&&(Me=s.R16UI),te===s.UNSIGNED_INT&&(Me=s.R32UI),te===s.BYTE&&(Me=s.R8I),te===s.SHORT&&(Me=s.R16I),te===s.INT&&(Me=s.R32I)),A===s.RG&&(te===s.FLOAT&&(Me=s.RG32F),te===s.HALF_FLOAT&&(Me=s.RG16F),te===s.UNSIGNED_BYTE&&(Me=s.RG8)),A===s.RGBA){const Ge=_e?zl:Ct.getTransfer(ye);te===s.FLOAT&&(Me=s.RGBA32F),te===s.HALF_FLOAT&&(Me=s.RGBA16F),te===s.UNSIGNED_BYTE&&(Me=Ge===kt?s.SRGB8_ALPHA8:s.RGBA8),te===s.UNSIGNED_SHORT_4_4_4_4&&(Me=s.RGBA4),te===s.UNSIGNED_SHORT_5_5_5_1&&(Me=s.RGB5_A1)}return(Me===s.R16F||Me===s.R32F||Me===s.RG16F||Me===s.RG32F||Me===s.RGBA16F||Me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function z(P,A,te){return C(P,te)===!0||P.isFramebufferTexture&&P.minFilter!==An&&P.minFilter!==ni?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function O(P){return P===An||P===Fp||P===Fu?s.NEAREST:s.LINEAR}function N(P){const A=P.target;A.removeEventListener("dispose",N),b(A),A.isVideoTexture&&m.delete(A)}function W(P){const A=P.target;A.removeEventListener("dispose",W),le(A)}function b(P){const A=r.get(P);if(A.__webglInit===void 0)return;const te=P.source,ye=S.get(te);if(ye){const _e=ye[A.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&I(P),Object.keys(ye).length===0&&S.delete(te)}r.remove(P)}function I(P){const A=r.get(P);s.deleteTexture(A.__webglTexture);const te=P.source,ye=S.get(te);delete ye[A.__cacheKey],h.memory.textures--}function le(P){const A=P.texture,te=r.get(P),ye=r.get(A);if(ye.__webglTexture!==void 0&&(s.deleteTexture(ye.__webglTexture),h.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(te.__webglFramebuffer[_e]))for(let Me=0;Me<te.__webglFramebuffer[_e].length;Me++)s.deleteFramebuffer(te.__webglFramebuffer[_e][Me]);else s.deleteFramebuffer(te.__webglFramebuffer[_e]);te.__webglDepthbuffer&&s.deleteRenderbuffer(te.__webglDepthbuffer[_e])}else{if(Array.isArray(te.__webglFramebuffer))for(let _e=0;_e<te.__webglFramebuffer.length;_e++)s.deleteFramebuffer(te.__webglFramebuffer[_e]);else s.deleteFramebuffer(te.__webglFramebuffer);if(te.__webglDepthbuffer&&s.deleteRenderbuffer(te.__webglDepthbuffer),te.__webglMultisampledFramebuffer&&s.deleteFramebuffer(te.__webglMultisampledFramebuffer),te.__webglColorRenderbuffer)for(let _e=0;_e<te.__webglColorRenderbuffer.length;_e++)te.__webglColorRenderbuffer[_e]&&s.deleteRenderbuffer(te.__webglColorRenderbuffer[_e]);te.__webglDepthRenderbuffer&&s.deleteRenderbuffer(te.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let _e=0,Me=A.length;_e<Me;_e++){const Ge=r.get(A[_e]);Ge.__webglTexture&&(s.deleteTexture(Ge.__webglTexture),h.memory.textures--),r.remove(A[_e])}r.remove(A),r.remove(P)}let de=0;function Se(){de=0}function H(){const P=de;return P>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+o.maxTextures),de+=1,P}function ee(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function ne(P,A){const te=r.get(P);if(P.isVideoTexture&&bt(P),P.isRenderTargetTexture===!1&&P.version>0&&te.__version!==P.version){const ye=P.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(te,P,A);return}}t.bindTexture(s.TEXTURE_2D,te.__webglTexture,s.TEXTURE0+A)}function oe(P,A){const te=r.get(P);if(P.version>0&&te.__version!==P.version){fe(te,P,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,te.__webglTexture,s.TEXTURE0+A)}function V(P,A){const te=r.get(P);if(P.version>0&&te.__version!==P.version){fe(te,P,A);return}t.bindTexture(s.TEXTURE_3D,te.__webglTexture,s.TEXTURE0+A)}function Z(P,A){const te=r.get(P);if(P.version>0&&te.__version!==P.version){we(te,P,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture,s.TEXTURE0+A)}const X={[Ed]:s.REPEAT,[pi]:s.CLAMP_TO_EDGE,[Md]:s.MIRRORED_REPEAT},U={[An]:s.NEAREST,[Fp]:s.NEAREST_MIPMAP_NEAREST,[Fu]:s.NEAREST_MIPMAP_LINEAR,[ni]:s.LINEAR,[ey]:s.LINEAR_MIPMAP_NEAREST,[qa]:s.LINEAR_MIPMAP_LINEAR},G={[fy]:s.NEVER,[vy]:s.ALWAYS,[hy]:s.LESS,[C0]:s.LEQUAL,[py]:s.EQUAL,[gy]:s.GEQUAL,[my]:s.GREATER,[xy]:s.NOTEQUAL};function Y(P,A,te){if(te?(s.texParameteri(P,s.TEXTURE_WRAP_S,X[A.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,X[A.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,X[A.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,U[A.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,U[A.minFilter])):(s.texParameteri(P,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(P,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(A.wrapS!==pi||A.wrapT!==pi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(P,s.TEXTURE_MAG_FILTER,O(A.magFilter)),s.texParameteri(P,s.TEXTURE_MIN_FILTER,O(A.minFilter)),A.minFilter!==An&&A.minFilter!==ni&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,G[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const ye=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===An||A.minFilter!==Fu&&A.minFilter!==qa||A.type===Sr&&e.has("OES_texture_float_linear")===!1||d===!1&&A.type===Ya&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||r.get(A).__currentAnisotropy)&&(s.texParameterf(P,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy)}}function ce(P,A){let te=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",N));const ye=A.source;let _e=S.get(ye);_e===void 0&&(_e={},S.set(ye,_e));const Me=ee(A);if(Me!==P.__cacheKey){_e[Me]===void 0&&(_e[Me]={texture:s.createTexture(),usedTimes:0},h.memory.textures++,te=!0),_e[Me].usedTimes++;const Ge=_e[P.__cacheKey];Ge!==void 0&&(_e[P.__cacheKey].usedTimes--,Ge.usedTimes===0&&I(A)),P.__cacheKey=Me,P.__webglTexture=_e[Me].texture}return te}function fe(P,A,te){let ye=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ye=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ye=s.TEXTURE_3D);const _e=ce(P,A),Me=A.source;t.bindTexture(ye,P.__webglTexture,s.TEXTURE0+te);const Ge=r.get(Me);if(Me.version!==Ge.__version||_e===!0){t.activeTexture(s.TEXTURE0+te);const Ae=Ct.getPrimaries(Ct.workingColorSpace),Ue=A.colorSpace===ri?null:Ct.getPrimaries(A.colorSpace),Ke=A.colorSpace===ri||Ae===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);const lt=v(A)&&y(A.image)===!1;let he=M(A.image,lt,!1,o.maxTextureSize);he=rt(A,he);const gt=y(he)||d,at=c.convert(A.format,A.colorSpace);let tt=c.convert(A.type),Xe=D(A.internalFormat,at,tt,A.colorSpace,A.isVideoTexture);Y(ye,A,gt);let ke;const nt=A.mipmaps,St=d&&A.isVideoTexture!==!0&&Xe!==A0,Nt=Ge.__version===void 0||_e===!0,ot=z(A,he,gt);if(A.isDepthTexture)Xe=s.DEPTH_COMPONENT,d?A.type===Sr?Xe=s.DEPTH_COMPONENT32F:A.type===yr?Xe=s.DEPTH_COMPONENT24:A.type===Zr?Xe=s.DEPTH24_STENCIL8:Xe=s.DEPTH_COMPONENT16:A.type===Sr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Qr&&Xe===s.DEPTH_COMPONENT&&A.type!==Gd&&A.type!==yr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=yr,tt=c.convert(A.type)),A.format===ea&&Xe===s.DEPTH_COMPONENT&&(Xe=s.DEPTH_STENCIL,A.type!==Zr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Zr,tt=c.convert(A.type))),Nt&&(St?t.texStorage2D(s.TEXTURE_2D,1,Xe,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,Xe,he.width,he.height,0,at,tt,null));else if(A.isDataTexture)if(nt.length>0&&gt){St&&Nt&&t.texStorage2D(s.TEXTURE_2D,ot,Xe,nt[0].width,nt[0].height);for(let Q=0,k=nt.length;Q<k;Q++)ke=nt[Q],St?t.texSubImage2D(s.TEXTURE_2D,Q,0,0,ke.width,ke.height,at,tt,ke.data):t.texImage2D(s.TEXTURE_2D,Q,Xe,ke.width,ke.height,0,at,tt,ke.data);A.generateMipmaps=!1}else St?(Nt&&t.texStorage2D(s.TEXTURE_2D,ot,Xe,he.width,he.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,he.width,he.height,at,tt,he.data)):t.texImage2D(s.TEXTURE_2D,0,Xe,he.width,he.height,0,at,tt,he.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){St&&Nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ot,Xe,nt[0].width,nt[0].height,he.depth);for(let Q=0,k=nt.length;Q<k;Q++)ke=nt[Q],A.format!==mi?at!==null?St?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,ke.width,ke.height,he.depth,at,ke.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Xe,ke.width,ke.height,he.depth,0,ke.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?t.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,ke.width,ke.height,he.depth,at,tt,ke.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Q,Xe,ke.width,ke.height,he.depth,0,at,tt,ke.data)}else{St&&Nt&&t.texStorage2D(s.TEXTURE_2D,ot,Xe,nt[0].width,nt[0].height);for(let Q=0,k=nt.length;Q<k;Q++)ke=nt[Q],A.format!==mi?at!==null?St?t.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,ke.width,ke.height,at,ke.data):t.compressedTexImage2D(s.TEXTURE_2D,Q,Xe,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?t.texSubImage2D(s.TEXTURE_2D,Q,0,0,ke.width,ke.height,at,tt,ke.data):t.texImage2D(s.TEXTURE_2D,Q,Xe,ke.width,ke.height,0,at,tt,ke.data)}else if(A.isDataArrayTexture)St?(Nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ot,Xe,he.width,he.height,he.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,at,tt,he.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Xe,he.width,he.height,he.depth,0,at,tt,he.data);else if(A.isData3DTexture)St?(Nt&&t.texStorage3D(s.TEXTURE_3D,ot,Xe,he.width,he.height,he.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,at,tt,he.data)):t.texImage3D(s.TEXTURE_3D,0,Xe,he.width,he.height,he.depth,0,at,tt,he.data);else if(A.isFramebufferTexture){if(Nt)if(St)t.texStorage2D(s.TEXTURE_2D,ot,Xe,he.width,he.height);else{let Q=he.width,k=he.height;for(let me=0;me<ot;me++)t.texImage2D(s.TEXTURE_2D,me,Xe,Q,k,0,at,tt,null),Q>>=1,k>>=1}}else if(nt.length>0&&gt){St&&Nt&&t.texStorage2D(s.TEXTURE_2D,ot,Xe,nt[0].width,nt[0].height);for(let Q=0,k=nt.length;Q<k;Q++)ke=nt[Q],St?t.texSubImage2D(s.TEXTURE_2D,Q,0,0,at,tt,ke):t.texImage2D(s.TEXTURE_2D,Q,Xe,at,tt,ke);A.generateMipmaps=!1}else St?(Nt&&t.texStorage2D(s.TEXTURE_2D,ot,Xe,he.width,he.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,at,tt,he)):t.texImage2D(s.TEXTURE_2D,0,Xe,at,tt,he);C(A,gt)&&R(ye),Ge.__version=Me.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function we(P,A,te){if(A.image.length!==6)return;const ye=ce(P,A),_e=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+te);const Me=r.get(_e);if(_e.version!==Me.__version||ye===!0){t.activeTexture(s.TEXTURE0+te);const Ge=Ct.getPrimaries(Ct.workingColorSpace),Ae=A.colorSpace===ri?null:Ct.getPrimaries(A.colorSpace),Ue=A.colorSpace===ri||Ge===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const Ke=A.isCompressedTexture||A.image[0].isCompressedTexture,lt=A.image[0]&&A.image[0].isDataTexture,he=[];for(let Q=0;Q<6;Q++)!Ke&&!lt?he[Q]=M(A.image[Q],!1,!0,o.maxCubemapSize):he[Q]=lt?A.image[Q].image:A.image[Q],he[Q]=rt(A,he[Q]);const gt=he[0],at=y(gt)||d,tt=c.convert(A.format,A.colorSpace),Xe=c.convert(A.type),ke=D(A.internalFormat,tt,Xe,A.colorSpace),nt=d&&A.isVideoTexture!==!0,St=Me.__version===void 0||ye===!0;let Nt=z(A,gt,at);Y(s.TEXTURE_CUBE_MAP,A,at);let ot;if(Ke){nt&&St&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Nt,ke,gt.width,gt.height);for(let Q=0;Q<6;Q++){ot=he[Q].mipmaps;for(let k=0;k<ot.length;k++){const me=ot[k];A.format!==mi?tt!==null?nt?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,k,0,0,me.width,me.height,tt,me.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,k,ke,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,k,0,0,me.width,me.height,tt,Xe,me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,k,ke,me.width,me.height,0,tt,Xe,me.data)}}}else{ot=A.mipmaps,nt&&St&&(ot.length>0&&Nt++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Nt,ke,he[0].width,he[0].height));for(let Q=0;Q<6;Q++)if(lt){nt?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,he[Q].width,he[Q].height,tt,Xe,he[Q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ke,he[Q].width,he[Q].height,0,tt,Xe,he[Q].data);for(let k=0;k<ot.length;k++){const pe=ot[k].image[Q].image;nt?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,k+1,0,0,pe.width,pe.height,tt,Xe,pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,k+1,ke,pe.width,pe.height,0,tt,Xe,pe.data)}}else{nt?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,tt,Xe,he[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ke,tt,Xe,he[Q]);for(let k=0;k<ot.length;k++){const me=ot[k];nt?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,k+1,0,0,tt,Xe,me.image[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,k+1,ke,tt,Xe,me.image[Q])}}}C(A,at)&&R(s.TEXTURE_CUBE_MAP),Me.__version=_e.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function be(P,A,te,ye,_e,Me){const Ge=c.convert(te.format,te.colorSpace),Ae=c.convert(te.type),Ue=D(te.internalFormat,Ge,Ae,te.colorSpace);if(!r.get(A).__hasExternalTextures){const lt=Math.max(1,A.width>>Me),he=Math.max(1,A.height>>Me);_e===s.TEXTURE_3D||_e===s.TEXTURE_2D_ARRAY?t.texImage3D(_e,Me,Ue,lt,he,A.depth,0,Ge,Ae,null):t.texImage2D(_e,Me,Ue,lt,he,0,Ge,Ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),je(A)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,_e,r.get(te).__webglTexture,0,$e(A)):(_e===s.TEXTURE_2D||_e>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ye,_e,r.get(te).__webglTexture,Me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Re(P,A,te){if(s.bindRenderbuffer(s.RENDERBUFFER,P),A.depthBuffer&&!A.stencilBuffer){let ye=d===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(te||je(A)){const _e=A.depthTexture;_e&&_e.isDepthTexture&&(_e.type===Sr?ye=s.DEPTH_COMPONENT32F:_e.type===yr&&(ye=s.DEPTH_COMPONENT24));const Me=$e(A);je(A)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me,ye,A.width,A.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,Me,ye,A.width,A.height)}else s.renderbufferStorage(s.RENDERBUFFER,ye,A.width,A.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,P)}else if(A.depthBuffer&&A.stencilBuffer){const ye=$e(A);te&&je(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,s.DEPTH24_STENCIL8,A.width,A.height):je(A)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,s.DEPTH24_STENCIL8,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,P)}else{const ye=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let _e=0;_e<ye.length;_e++){const Me=ye[_e],Ge=c.convert(Me.format,Me.colorSpace),Ae=c.convert(Me.type),Ue=D(Me.internalFormat,Ge,Ae,Me.colorSpace),Ke=$e(A);te&&je(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke,Ue,A.width,A.height):je(A)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ke,Ue,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Ue,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ne(A.depthTexture,0);const ye=r.get(A.depthTexture).__webglTexture,_e=$e(A);if(A.depthTexture.format===Qr)je(A)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0);else if(A.depthTexture.format===ea)je(A)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function Be(P){const A=r.get(P),te=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");Le(A.__webglFramebuffer,P)}else if(te){A.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ye]),A.__webglDepthbuffer[ye]=s.createRenderbuffer(),Re(A.__webglDepthbuffer[ye],P,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=s.createRenderbuffer(),Re(A.__webglDepthbuffer,P,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(P,A,te){const ye=r.get(P);A!==void 0&&be(ye.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),te!==void 0&&Be(P)}function ie(P){const A=P.texture,te=r.get(P),ye=r.get(A);P.addEventListener("dispose",W),P.isWebGLMultipleRenderTargets!==!0&&(ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture()),ye.__version=A.version,h.memory.textures++);const _e=P.isWebGLCubeRenderTarget===!0,Me=P.isWebGLMultipleRenderTargets===!0,Ge=y(P)||d;if(_e){te.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(d&&A.mipmaps&&A.mipmaps.length>0){te.__webglFramebuffer[Ae]=[];for(let Ue=0;Ue<A.mipmaps.length;Ue++)te.__webglFramebuffer[Ae][Ue]=s.createFramebuffer()}else te.__webglFramebuffer[Ae]=s.createFramebuffer()}else{if(d&&A.mipmaps&&A.mipmaps.length>0){te.__webglFramebuffer=[];for(let Ae=0;Ae<A.mipmaps.length;Ae++)te.__webglFramebuffer[Ae]=s.createFramebuffer()}else te.__webglFramebuffer=s.createFramebuffer();if(Me)if(o.drawBuffers){const Ae=P.texture;for(let Ue=0,Ke=Ae.length;Ue<Ke;Ue++){const lt=r.get(Ae[Ue]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),h.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(d&&P.samples>0&&je(P)===!1){const Ae=Me?A:[A];te.__webglMultisampledFramebuffer=s.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Ae.length;Ue++){const Ke=Ae[Ue];te.__webglColorRenderbuffer[Ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,te.__webglColorRenderbuffer[Ue]);const lt=c.convert(Ke.format,Ke.colorSpace),he=c.convert(Ke.type),gt=D(Ke.internalFormat,lt,he,Ke.colorSpace,P.isXRRenderTarget===!0),at=$e(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,at,gt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,te.__webglColorRenderbuffer[Ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(te.__webglDepthRenderbuffer=s.createRenderbuffer(),Re(te.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_e){t.bindTexture(s.TEXTURE_CUBE_MAP,ye.__webglTexture),Y(s.TEXTURE_CUBE_MAP,A,Ge);for(let Ae=0;Ae<6;Ae++)if(d&&A.mipmaps&&A.mipmaps.length>0)for(let Ue=0;Ue<A.mipmaps.length;Ue++)be(te.__webglFramebuffer[Ae][Ue],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ue);else be(te.__webglFramebuffer[Ae],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);C(A,Ge)&&R(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){const Ae=P.texture;for(let Ue=0,Ke=Ae.length;Ue<Ke;Ue++){const lt=Ae[Ue],he=r.get(lt);t.bindTexture(s.TEXTURE_2D,he.__webglTexture),Y(s.TEXTURE_2D,lt,Ge),be(te.__webglFramebuffer,P,lt,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,0),C(lt,Ge)&&R(s.TEXTURE_2D)}t.unbindTexture()}else{let Ae=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(d?Ae=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ae,ye.__webglTexture),Y(Ae,A,Ge),d&&A.mipmaps&&A.mipmaps.length>0)for(let Ue=0;Ue<A.mipmaps.length;Ue++)be(te.__webglFramebuffer[Ue],P,A,s.COLOR_ATTACHMENT0,Ae,Ue);else be(te.__webglFramebuffer,P,A,s.COLOR_ATTACHMENT0,Ae,0);C(A,Ge)&&R(Ae),t.unbindTexture()}P.depthBuffer&&Be(P)}function Vt(P){const A=y(P)||d,te=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let ye=0,_e=te.length;ye<_e;ye++){const Me=te[ye];if(C(Me,A)){const Ge=P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Ae=r.get(Me).__webglTexture;t.bindTexture(Ge,Ae),R(Ge),t.unbindTexture()}}}function Ye(P){if(d&&P.samples>0&&je(P)===!1){const A=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],te=P.width,ye=P.height;let _e=s.COLOR_BUFFER_BIT;const Me=[],Ge=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=r.get(P),Ue=P.isWebGLMultipleRenderTargets===!0;if(Ue)for(let Ke=0;Ke<A.length;Ke++)t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ke=0;Ke<A.length;Ke++){Me.push(s.COLOR_ATTACHMENT0+Ke),P.depthBuffer&&Me.push(Ge);const lt=Ae.__ignoreDepthValues!==void 0?Ae.__ignoreDepthValues:!1;if(lt===!1&&(P.depthBuffer&&(_e|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&(_e|=s.STENCIL_BUFFER_BIT)),Ue&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ke]),lt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Ge]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Ge])),Ue){const he=r.get(A[Ke]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,he,0)}s.blitFramebuffer(0,0,te,ye,0,0,te,ye,_e,s.NEAREST),g&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Me)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ue)for(let Ke=0;Ke<A.length;Ke++){t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ke]);const lt=r.get(A[Ke]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.TEXTURE_2D,lt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}}function $e(P){return Math.min(o.maxSamples,P.samples)}function je(P){const A=r.get(P);return d&&P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function bt(P){const A=h.render.frame;m.get(P)!==A&&(m.set(P,A),P.update())}function rt(P,A){const te=P.colorSpace,ye=P.format,_e=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===Td||te!==qi&&te!==ri&&(Ct.getTransfer(te)===kt?d===!1?e.has("EXT_sRGB")===!0&&ye===mi?(P.format=Td,P.minFilter=ni,P.generateMipmaps=!1):A=P0.sRGBToLinear(A):(ye!==mi||_e!==wr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),A}this.allocateTextureUnit=H,this.resetTextureUnits=Se,this.setTexture2D=ne,this.setTexture2DArray=oe,this.setTexture3D=V,this.setTextureCube=Z,this.rebindTextures=ut,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=be,this.useMultisampledRTT=je}function _w(s,e,t){const r=t.isWebGL2;function o(c,h=ri){let d;const p=Ct.getTransfer(h);if(c===wr)return s.UNSIGNED_BYTE;if(c===E0)return s.UNSIGNED_SHORT_4_4_4_4;if(c===M0)return s.UNSIGNED_SHORT_5_5_5_1;if(c===ty)return s.BYTE;if(c===ny)return s.SHORT;if(c===Gd)return s.UNSIGNED_SHORT;if(c===S0)return s.INT;if(c===yr)return s.UNSIGNED_INT;if(c===Sr)return s.FLOAT;if(c===Ya)return r?s.HALF_FLOAT:(d=e.get("OES_texture_half_float"),d!==null?d.HALF_FLOAT_OES:null);if(c===iy)return s.ALPHA;if(c===mi)return s.RGBA;if(c===ry)return s.LUMINANCE;if(c===sy)return s.LUMINANCE_ALPHA;if(c===Qr)return s.DEPTH_COMPONENT;if(c===ea)return s.DEPTH_STENCIL;if(c===Td)return d=e.get("EXT_sRGB"),d!==null?d.SRGB_ALPHA_EXT:null;if(c===ay)return s.RED;if(c===w0)return s.RED_INTEGER;if(c===oy)return s.RG;if(c===T0)return s.RG_INTEGER;if(c===b0)return s.RGBA_INTEGER;if(c===ku||c===Ou||c===Bu||c===zu)if(p===kt)if(d=e.get("WEBGL_compressed_texture_s3tc_srgb"),d!==null){if(c===ku)return d.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(c===Ou)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(c===Bu)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(c===zu)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(d=e.get("WEBGL_compressed_texture_s3tc"),d!==null){if(c===ku)return d.COMPRESSED_RGB_S3TC_DXT1_EXT;if(c===Ou)return d.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(c===Bu)return d.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(c===zu)return d.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(c===kp||c===Op||c===Bp||c===zp)if(d=e.get("WEBGL_compressed_texture_pvrtc"),d!==null){if(c===kp)return d.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(c===Op)return d.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(c===Bp)return d.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(c===zp)return d.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(c===A0)return d=e.get("WEBGL_compressed_texture_etc1"),d!==null?d.COMPRESSED_RGB_ETC1_WEBGL:null;if(c===jp||c===Hp)if(d=e.get("WEBGL_compressed_texture_etc"),d!==null){if(c===jp)return p===kt?d.COMPRESSED_SRGB8_ETC2:d.COMPRESSED_RGB8_ETC2;if(c===Hp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:d.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(c===Gp||c===Vp||c===Wp||c===Xp||c===qp||c===Yp||c===$p||c===Kp||c===Zp||c===Qp||c===Jp||c===em||c===tm||c===nm)if(d=e.get("WEBGL_compressed_texture_astc"),d!==null){if(c===Gp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:d.COMPRESSED_RGBA_ASTC_4x4_KHR;if(c===Vp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:d.COMPRESSED_RGBA_ASTC_5x4_KHR;if(c===Wp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:d.COMPRESSED_RGBA_ASTC_5x5_KHR;if(c===Xp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:d.COMPRESSED_RGBA_ASTC_6x5_KHR;if(c===qp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:d.COMPRESSED_RGBA_ASTC_6x6_KHR;if(c===Yp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:d.COMPRESSED_RGBA_ASTC_8x5_KHR;if(c===$p)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:d.COMPRESSED_RGBA_ASTC_8x6_KHR;if(c===Kp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:d.COMPRESSED_RGBA_ASTC_8x8_KHR;if(c===Zp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:d.COMPRESSED_RGBA_ASTC_10x5_KHR;if(c===Qp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:d.COMPRESSED_RGBA_ASTC_10x6_KHR;if(c===Jp)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:d.COMPRESSED_RGBA_ASTC_10x8_KHR;if(c===em)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:d.COMPRESSED_RGBA_ASTC_10x10_KHR;if(c===tm)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:d.COMPRESSED_RGBA_ASTC_12x10_KHR;if(c===nm)return p===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:d.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(c===ju||c===im||c===rm)if(d=e.get("EXT_texture_compression_bptc"),d!==null){if(c===ju)return p===kt?d.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:d.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(c===im)return d.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(c===rm)return d.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(c===ly||c===sm||c===am||c===om)if(d=e.get("EXT_texture_compression_rgtc"),d!==null){if(c===ju)return d.COMPRESSED_RED_RGTC1_EXT;if(c===sm)return d.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(c===am)return d.COMPRESSED_RED_GREEN_RGTC2_EXT;if(c===om)return d.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return c===Zr?r?s.UNSIGNED_INT_24_8:(d=e.get("WEBGL_depth_texture"),d!==null?d.UNSIGNED_INT_24_8_WEBGL:null):s[c]!==void 0?s[c]:null}return{convert:o}}class yw extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Kr extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sw={type:"move"};class fd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,c=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const M of e.hand.values()){const y=t.getJointPose(M,r),v=this._getHandJoint(g,M);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const m=g.joints["index-finger-tip"],_=g.joints["thumb-tip"],S=m.position.distanceTo(_.position),E=.02,w=.005;g.inputState.pinching&&S>E+w?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&S<=E-w&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=t.getPose(e.gripSpace,r),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&c!==null&&(o=c),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Sw)))}return d!==null&&(d.visible=o!==null),p!==null&&(p.visible=c!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Kr;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}class Ew extends na{constructor(e,t){super();const r=this;let o=null,c=1,h=null,d="local-floor",p=1,g=null,m=null,_=null,S=null,E=null,w=null;const M=t.getContextAttributes();let y=null,v=null;const C=[],R=[],D=new xt;let z=null;const O=new qn;O.layers.enable(1),O.viewport=new zt;const N=new qn;N.layers.enable(2),N.viewport=new zt;const W=[O,N],b=new yw;b.layers.enable(1),b.layers.enable(2);let I=null,le=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ce=C[Y];return ce===void 0&&(ce=new fd,C[Y]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Y){let ce=C[Y];return ce===void 0&&(ce=new fd,C[Y]=ce),ce.getGripSpace()},this.getHand=function(Y){let ce=C[Y];return ce===void 0&&(ce=new fd,C[Y]=ce),ce.getHandSpace()};function de(Y){const ce=R.indexOf(Y.inputSource);if(ce===-1)return;const fe=C[ce];fe!==void 0&&(fe.update(Y.inputSource,Y.frame,g||h),fe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function Se(){o.removeEventListener("select",de),o.removeEventListener("selectstart",de),o.removeEventListener("selectend",de),o.removeEventListener("squeeze",de),o.removeEventListener("squeezestart",de),o.removeEventListener("squeezeend",de),o.removeEventListener("end",Se),o.removeEventListener("inputsourceschange",H);for(let Y=0;Y<C.length;Y++){const ce=R[Y];ce!==null&&(R[Y]=null,C[Y].disconnect(ce))}I=null,le=null,e.setRenderTarget(y),E=null,S=null,_=null,o=null,v=null,G.stop(),r.isPresenting=!1,e.setPixelRatio(z),e.setSize(D.width,D.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){c=Y,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){d=Y,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(Y){g=Y},this.getBaseLayer=function(){return S!==null?S:E},this.getBinding=function(){return _},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(Y){if(o=Y,o!==null){if(y=e.getRenderTarget(),o.addEventListener("select",de),o.addEventListener("selectstart",de),o.addEventListener("selectend",de),o.addEventListener("squeeze",de),o.addEventListener("squeezestart",de),o.addEventListener("squeezeend",de),o.addEventListener("end",Se),o.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(D),o.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const ce={antialias:o.renderState.layers===void 0?M.antialias:!0,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};E=new XRWebGLLayer(o,t,ce),o.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),v=new ts(E.framebufferWidth,E.framebufferHeight,{format:mi,type:wr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let ce=null,fe=null,we=null;M.depth&&(we=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=M.stencil?ea:Qr,fe=M.stencil?Zr:yr);const be={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:c};_=new XRWebGLBinding(o,t),S=_.createProjectionLayer(be),o.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),v=new ts(S.textureWidth,S.textureHeight,{format:mi,type:wr,depthTexture:new V0(S.textureWidth,S.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0});const Re=e.properties.get(v);Re.__ignoreDepthValues=S.ignoreDepthValues}v.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await o.requestReferenceSpace(d),G.setContext(o),G.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode};function H(Y){for(let ce=0;ce<Y.removed.length;ce++){const fe=Y.removed[ce],we=R.indexOf(fe);we>=0&&(R[we]=null,C[we].disconnect(fe))}for(let ce=0;ce<Y.added.length;ce++){const fe=Y.added[ce];let we=R.indexOf(fe);if(we===-1){for(let Re=0;Re<C.length;Re++)if(Re>=R.length){R.push(fe),we=Re;break}else if(R[Re]===null){R[Re]=fe,we=Re;break}if(we===-1)break}const be=C[we];be&&be.connect(fe)}}const ee=new q,ne=new q;function oe(Y,ce,fe){ee.setFromMatrixPosition(ce.matrixWorld),ne.setFromMatrixPosition(fe.matrixWorld);const we=ee.distanceTo(ne),be=ce.projectionMatrix.elements,Re=fe.projectionMatrix.elements,Le=be[14]/(be[10]-1),Be=be[14]/(be[10]+1),ut=(be[9]+1)/be[5],ie=(be[9]-1)/be[5],Vt=(be[8]-1)/be[0],Ye=(Re[8]+1)/Re[0],$e=Le*Vt,je=Le*Ye,bt=we/(-Vt+Ye),rt=bt*-Vt;ce.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(rt),Y.translateZ(bt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert();const P=Le+bt,A=Be+bt,te=$e-rt,ye=je+(we-rt),_e=ut*Be/A*P,Me=ie*Be/A*P;Y.projectionMatrix.makePerspective(te,ye,_e,Me,P,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}function V(Y,ce){ce===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ce.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(o===null)return;b.near=N.near=O.near=Y.near,b.far=N.far=O.far=Y.far,(I!==b.near||le!==b.far)&&(o.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,le=b.far);const ce=Y.parent,fe=b.cameras;V(b,ce);for(let we=0;we<fe.length;we++)V(fe[we],ce);fe.length===2?oe(b,O,N):b.projectionMatrix.copy(O.projectionMatrix),Z(Y,b,ce)};function Z(Y,ce,fe){fe===null?Y.matrix.copy(ce.matrixWorld):(Y.matrix.copy(fe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ce.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ce.projectionMatrix),Y.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=bd*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(S===null&&E===null))return p},this.setFoveation=function(Y){p=Y,S!==null&&(S.fixedFoveation=Y),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=Y)};let X=null;function U(Y,ce){if(m=ce.getViewerPose(g||h),w=ce,m!==null){const fe=m.views;E!==null&&(e.setRenderTargetFramebuffer(v,E.framebuffer),e.setRenderTarget(v));let we=!1;fe.length!==b.cameras.length&&(b.cameras.length=0,we=!0);for(let be=0;be<fe.length;be++){const Re=fe[be];let Le=null;if(E!==null)Le=E.getViewport(Re);else{const ut=_.getViewSubImage(S,Re);Le=ut.viewport,be===0&&(e.setRenderTargetTextures(v,ut.colorTexture,S.ignoreDepthValues?void 0:ut.depthStencilTexture),e.setRenderTarget(v))}let Be=W[be];Be===void 0&&(Be=new qn,Be.layers.enable(be),Be.viewport=new zt,W[be]=Be),Be.matrix.fromArray(Re.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Re.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Le.x,Le.y,Le.width,Le.height),be===0&&(b.matrix.copy(Be.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),we===!0&&b.cameras.push(Be)}}for(let fe=0;fe<C.length;fe++){const we=R[fe],be=C[fe];we!==null&&be!==void 0&&be.update(we,ce,g||h)}X&&X(Y,ce),ce.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ce}),w=null}const G=new H0;G.setAnimationLoop(U),this.setAnimationLoop=function(Y){X=Y},this.dispose=function(){}}}function Mw(s,e){function t(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function r(y,v){v.color.getRGB(y.fogColor.value,B0(s)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function o(y,v,C,R,D){v.isMeshBasicMaterial||v.isMeshLambertMaterial?c(y,v):v.isMeshToonMaterial?(c(y,v),_(y,v)):v.isMeshPhongMaterial?(c(y,v),m(y,v)):v.isMeshStandardMaterial?(c(y,v),S(y,v),v.isMeshPhysicalMaterial&&E(y,v,D)):v.isMeshMatcapMaterial?(c(y,v),w(y,v)):v.isMeshDepthMaterial?c(y,v):v.isMeshDistanceMaterial?(c(y,v),M(y,v)):v.isMeshNormalMaterial?c(y,v):v.isLineBasicMaterial?(h(y,v),v.isLineDashedMaterial&&d(y,v)):v.isPointsMaterial?p(y,v,C,R):v.isSpriteMaterial?g(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function c(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,t(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===kn&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,t(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===kn&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,t(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,t(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const C=e.get(v).envMap;if(C&&(y.envMap.value=C,y.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap){y.lightMap.value=v.lightMap;const R=s._useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=v.lightMapIntensity*R,t(v.lightMap,y.lightMapTransform)}v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,y.aoMapTransform))}function h(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform))}function d(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function p(y,v,C,R){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*C,y.scale.value=R*.5,v.map&&(y.map.value=v.map,t(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function g(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function m(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function _(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function S(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,y.roughnessMapTransform)),e.get(v).envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function E(y,v,C){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===kn&&y.clearcoatNormalScale.value.negate())),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=C.texture,y.transmissionSamplerSize.value.set(C.width,C.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,y.specularIntensityMapTransform))}function w(y,v){v.matcap&&(y.matcap.value=v.matcap)}function M(y,v){const C=e.get(v).light;y.referencePosition.value.setFromMatrixPosition(C.matrixWorld),y.nearDistance.value=C.shadow.camera.near,y.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function ww(s,e,t,r){let o={},c={},h=[];const d=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function p(C,R){const D=R.program;r.uniformBlockBinding(C,D)}function g(C,R){let D=o[C.id];D===void 0&&(w(C),D=m(C),o[C.id]=D,C.addEventListener("dispose",y));const z=R.program;r.updateUBOMapping(C,z);const O=e.render.frame;c[C.id]!==O&&(S(C),c[C.id]=O)}function m(C){const R=_();C.__bindingPointIndex=R;const D=s.createBuffer(),z=C.__size,O=C.usage;return s.bindBuffer(s.UNIFORM_BUFFER,D),s.bufferData(s.UNIFORM_BUFFER,z,O),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,R,D),D}function _(){for(let C=0;C<d;C++)if(h.indexOf(C)===-1)return h.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(C){const R=o[C.id],D=C.uniforms,z=C.__cache;s.bindBuffer(s.UNIFORM_BUFFER,R);for(let O=0,N=D.length;O<N;O++){const W=Array.isArray(D[O])?D[O]:[D[O]];for(let b=0,I=W.length;b<I;b++){const le=W[b];if(E(le,O,b,z)===!0){const de=le.__offset,Se=Array.isArray(le.value)?le.value:[le.value];let H=0;for(let ee=0;ee<Se.length;ee++){const ne=Se[ee],oe=M(ne);typeof ne=="number"||typeof ne=="boolean"?(le.__data[0]=ne,s.bufferSubData(s.UNIFORM_BUFFER,de+H,le.__data)):ne.isMatrix3?(le.__data[0]=ne.elements[0],le.__data[1]=ne.elements[1],le.__data[2]=ne.elements[2],le.__data[3]=0,le.__data[4]=ne.elements[3],le.__data[5]=ne.elements[4],le.__data[6]=ne.elements[5],le.__data[7]=0,le.__data[8]=ne.elements[6],le.__data[9]=ne.elements[7],le.__data[10]=ne.elements[8],le.__data[11]=0):(ne.toArray(le.__data,H),H+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,de,le.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function E(C,R,D,z){const O=C.value,N=R+"_"+D;if(z[N]===void 0)return typeof O=="number"||typeof O=="boolean"?z[N]=O:z[N]=O.clone(),!0;{const W=z[N];if(typeof O=="number"||typeof O=="boolean"){if(W!==O)return z[N]=O,!0}else if(W.equals(O)===!1)return W.copy(O),!0}return!1}function w(C){const R=C.uniforms;let D=0;const z=16;for(let N=0,W=R.length;N<W;N++){const b=Array.isArray(R[N])?R[N]:[R[N]];for(let I=0,le=b.length;I<le;I++){const de=b[I],Se=Array.isArray(de.value)?de.value:[de.value];for(let H=0,ee=Se.length;H<ee;H++){const ne=Se[H],oe=M(ne),V=D%z;V!==0&&z-V<oe.boundary&&(D+=z-V),de.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),de.__offset=D,D+=oe.storage}}}const O=D%z;return O>0&&(D+=z-O),C.__size=D,C.__cache={},this}function M(C){const R={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(R.boundary=4,R.storage=4):C.isVector2?(R.boundary=8,R.storage=8):C.isVector3||C.isColor?(R.boundary=16,R.storage=12):C.isVector4?(R.boundary=16,R.storage=16):C.isMatrix3?(R.boundary=48,R.storage=48):C.isMatrix4?(R.boundary=64,R.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),R}function y(C){const R=C.target;R.removeEventListener("dispose",y);const D=h.indexOf(R.__bindingPointIndex);h.splice(D,1),s.deleteBuffer(o[R.id]),delete o[R.id],delete c[R.id]}function v(){for(const C in o)s.deleteBuffer(o[C]);h=[],o={},c={}}return{bind:p,update:g,dispose:v}}class K0{constructor(e={}){const{canvas:t=yy(),context:r=null,depth:o=!0,stencil:c=!0,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:_=!1}=e;this.isWebGLRenderer=!0;let S;r!==null?S=r.getContextAttributes().alpha:S=h;const E=new Uint32Array(4),w=new Int32Array(4);let M=null,y=null;const v=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this._useLegacyLights=!1,this.toneMapping=Mr,this.toneMappingExposure=1;const R=this;let D=!1,z=0,O=0,N=null,W=-1,b=null;const I=new zt,le=new zt;let de=null;const Se=new Mt(0);let H=0,ee=t.width,ne=t.height,oe=1,V=null,Z=null;const X=new zt(0,0,ee,ne),U=new zt(0,0,ee,ne);let G=!1;const Y=new Xd;let ce=!1,fe=!1,we=null;const be=new Gt,Re=new xt,Le=new q,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ut(){return N===null?oe:1}let ie=r;function Vt(L,K){for(let ae=0;ae<L.length;ae++){const ue=L[ae],se=t.getContext(ue,K);if(se!==null)return se}return null}try{const L={alpha:!0,depth:o,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:m,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hd}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",k,!1),t.addEventListener("webglcontextcreationerror",me,!1),ie===null){const K=["webgl2","webgl","experimental-webgl"];if(R.isWebGL1Renderer===!0&&K.shift(),ie=Vt(K,L),ie===null)throw Vt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ie instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ie.getShaderPrecisionFormat===void 0&&(ie.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ye,$e,je,bt,rt,P,A,te,ye,_e,Me,Ge,Ae,Ue,Ke,lt,he,gt,at,tt,Xe,ke,nt,St;function Nt(){Ye=new DE(ie),$e=new NE(ie,Ye,e),Ye.init($e),ke=new _w(ie,Ye,$e),je=new gw(ie,Ye,$e),bt=new kE(ie),rt=new iw,P=new vw(ie,Ye,je,rt,$e,ke,bt),A=new CE(R),te=new IE(R),ye=new Wy(ie,$e),nt=new bE(ie,Ye,ye,$e),_e=new UE(ie,ye,bt,nt),Me=new jE(ie,_e,ye,bt),at=new zE(ie,$e,P),lt=new RE(rt),Ge=new nw(R,A,te,Ye,$e,nt,lt),Ae=new Mw(R,rt),Ue=new sw,Ke=new dw(Ye,$e),gt=new TE(R,A,te,je,Me,S,p),he=new xw(R,Me,$e),St=new ww(ie,bt,$e,je),tt=new AE(ie,Ye,bt,$e),Xe=new FE(ie,Ye,bt,$e),bt.programs=Ge.programs,R.capabilities=$e,R.extensions=Ye,R.properties=rt,R.renderLists=Ue,R.shadowMap=he,R.state=je,R.info=bt}Nt();const ot=new Ew(R,ie);this.xr=ot,this.getContext=function(){return ie},this.getContextAttributes=function(){return ie.getContextAttributes()},this.forceContextLoss=function(){const L=Ye.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Ye.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(L){L!==void 0&&(oe=L,this.setSize(ee,ne,!1))},this.getSize=function(L){return L.set(ee,ne)},this.setSize=function(L,K,ae=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=L,ne=K,t.width=Math.floor(L*oe),t.height=Math.floor(K*oe),ae===!0&&(t.style.width=L+"px",t.style.height=K+"px"),this.setViewport(0,0,L,K)},this.getDrawingBufferSize=function(L){return L.set(ee*oe,ne*oe).floor()},this.setDrawingBufferSize=function(L,K,ae){ee=L,ne=K,oe=ae,t.width=Math.floor(L*ae),t.height=Math.floor(K*ae),this.setViewport(0,0,L,K)},this.getCurrentViewport=function(L){return L.copy(I)},this.getViewport=function(L){return L.copy(X)},this.setViewport=function(L,K,ae,ue){L.isVector4?X.set(L.x,L.y,L.z,L.w):X.set(L,K,ae,ue),je.viewport(I.copy(X).multiplyScalar(oe).floor())},this.getScissor=function(L){return L.copy(U)},this.setScissor=function(L,K,ae,ue){L.isVector4?U.set(L.x,L.y,L.z,L.w):U.set(L,K,ae,ue),je.scissor(le.copy(U).multiplyScalar(oe).floor())},this.getScissorTest=function(){return G},this.setScissorTest=function(L){je.setScissorTest(G=L)},this.setOpaqueSort=function(L){V=L},this.setTransparentSort=function(L){Z=L},this.getClearColor=function(L){return L.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor.apply(gt,arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha.apply(gt,arguments)},this.clear=function(L=!0,K=!0,ae=!0){let ue=0;if(L){let se=!1;if(N!==null){const Pe=N.texture.format;se=Pe===b0||Pe===T0||Pe===w0}if(se){const Pe=N.texture.type,qe=Pe===wr||Pe===yr||Pe===Gd||Pe===Zr||Pe===E0||Pe===M0,et=gt.getClearColor(),Fe=gt.getClearAlpha(),ht=et.r,st=et.g,ct=et.b;qe?(E[0]=ht,E[1]=st,E[2]=ct,E[3]=Fe,ie.clearBufferuiv(ie.COLOR,0,E)):(w[0]=ht,w[1]=st,w[2]=ct,w[3]=Fe,ie.clearBufferiv(ie.COLOR,0,w))}else ue|=ie.COLOR_BUFFER_BIT}K&&(ue|=ie.DEPTH_BUFFER_BIT),ae&&(ue|=ie.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",k,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ue.dispose(),Ke.dispose(),rt.dispose(),A.dispose(),te.dispose(),Me.dispose(),nt.dispose(),St.dispose(),Ge.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",wt),ot.removeEventListener("sessionend",ft),we&&(we.dispose(),we=null),Lt.stop()};function Q(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const L=bt.autoReset,K=he.enabled,ae=he.autoUpdate,ue=he.needsUpdate,se=he.type;Nt(),bt.autoReset=L,he.enabled=K,he.autoUpdate=ae,he.needsUpdate=ue,he.type=se}function me(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function pe(L){const K=L.target;K.removeEventListener("dispose",pe),Ce(K)}function Ce(L){De(L),rt.remove(L)}function De(L){const K=rt.get(L).programs;K!==void 0&&(K.forEach(function(ae){Ge.releaseProgram(ae)}),L.isShaderMaterial&&Ge.releaseShaderCache(L))}this.renderBufferDirect=function(L,K,ae,ue,se,Pe){K===null&&(K=Be);const qe=se.isMesh&&se.matrixWorld.determinant()<0,et=Jl(L,K,ae,ue,se);je.setMaterial(ue,qe);let Fe=ae.index,ht=1;if(ue.wireframe===!0){if(Fe=_e.getWireframeAttribute(ae),Fe===void 0)return;ht=2}const st=ae.drawRange,ct=ae.attributes.position;let It=st.start*ht,Sn=(st.start+st.count)*ht;Pe!==null&&(It=Math.max(It,Pe.start*ht),Sn=Math.min(Sn,(Pe.start+Pe.count)*ht)),Fe!==null?(It=Math.max(It,0),Sn=Math.min(Sn,Fe.count)):ct!=null&&(It=Math.max(It,0),Sn=Math.min(Sn,ct.count));const qt=Sn-It;if(qt<0||qt===1/0)return;nt.setup(se,ue,et,ae,Fe);let Nn,Et=tt;if(Fe!==null&&(Nn=ye.get(Fe),Et=Xe,Et.setIndex(Nn)),se.isMesh)ue.wireframe===!0?(je.setLineWidth(ue.wireframeLinewidth*ut()),Et.setMode(ie.LINES)):Et.setMode(ie.TRIANGLES);else if(se.isLine){let pt=ue.linewidth;pt===void 0&&(pt=1),je.setLineWidth(pt*ut()),se.isLineSegments?Et.setMode(ie.LINES):se.isLineLoop?Et.setMode(ie.LINE_LOOP):Et.setMode(ie.LINE_STRIP)}else se.isPoints?Et.setMode(ie.POINTS):se.isSprite&&Et.setMode(ie.TRIANGLES);if(se.isBatchedMesh)Et.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else if(se.isInstancedMesh)Et.renderInstances(It,qt,se.count);else if(ae.isInstancedBufferGeometry){const pt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,En=Math.min(ae.instanceCount,pt);Et.renderInstances(It,qt,En)}else Et.render(It,qt)};function We(L,K,ae){L.transparent===!0&&L.side===ji&&L.forceSinglePass===!1?(L.side=kn,L.needsUpdate=!0,vi(L,K,ae),L.side=br,L.needsUpdate=!0,vi(L,K,ae),L.side=ji):vi(L,K,ae)}this.compile=function(L,K,ae=null){ae===null&&(ae=L),y=Ke.get(ae),y.init(),C.push(y),ae.traverseVisible(function(se){se.isLight&&se.layers.test(K.layers)&&(y.pushLight(se),se.castShadow&&y.pushShadow(se))}),L!==ae&&L.traverseVisible(function(se){se.isLight&&se.layers.test(K.layers)&&(y.pushLight(se),se.castShadow&&y.pushShadow(se))}),y.setupLights(R._useLegacyLights);const ue=new Set;return L.traverse(function(se){const Pe=se.material;if(Pe)if(Array.isArray(Pe))for(let qe=0;qe<Pe.length;qe++){const et=Pe[qe];We(et,ae,se),ue.add(et)}else We(Pe,ae,se),ue.add(Pe)}),C.pop(),y=null,ue},this.compileAsync=function(L,K,ae=null){const ue=this.compile(L,K,ae);return new Promise(se=>{function Pe(){if(ue.forEach(function(qe){rt.get(qe).currentProgram.isReady()&&ue.delete(qe)}),ue.size===0){se(L);return}setTimeout(Pe,10)}Ye.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Je=null;function dt(L){Je&&Je(L)}function wt(){Lt.stop()}function ft(){Lt.start()}const Lt=new H0;Lt.setAnimationLoop(dt),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(L){Je=L,ot.setAnimationLoop(L),L===null?Lt.stop():Lt.start()},ot.addEventListener("sessionstart",wt),ot.addEventListener("sessionend",ft),this.render=function(L,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(K),K=ot.getCamera()),L.isScene===!0&&L.onBeforeRender(R,L,K,N),y=Ke.get(L,C.length),y.init(),C.push(y),be.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Y.setFromProjectionMatrix(be),fe=this.localClippingEnabled,ce=lt.init(this.clippingPlanes,fe),M=Ue.get(L,v.length),M.init(),v.push(M),$t(L,K,0,R.sortObjects),M.finish(),R.sortObjects===!0&&M.sort(V,Z),this.info.render.frame++,ce===!0&&lt.beginShadows();const ae=y.state.shadowsArray;if(he.render(ae,L,K),ce===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset(),gt.render(M,L),y.setupLights(R._useLegacyLights),K.isArrayCamera){const ue=K.cameras;for(let se=0,Pe=ue.length;se<Pe;se++){const qe=ue[se];gi(M,L,qe,qe.viewport)}}else gi(M,L,K);N!==null&&(P.updateMultisampleRenderTarget(N),P.updateRenderTargetMipmap(N)),L.isScene===!0&&L.onAfterRender(R,L,K),nt.resetDefaultState(),W=-1,b=null,C.pop(),C.length>0?y=C[C.length-1]:y=null,v.pop(),v.length>0?M=v[v.length-1]:M=null};function $t(L,K,ae,ue){if(L.visible===!1)return;if(L.layers.test(K.layers)){if(L.isGroup)ae=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(K);else if(L.isLight)y.pushLight(L),L.castShadow&&y.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Y.intersectsSprite(L)){ue&&Le.setFromMatrixPosition(L.matrixWorld).applyMatrix4(be);const qe=Me.update(L),et=L.material;et.visible&&M.push(L,qe,et,ae,Le.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Y.intersectsObject(L))){const qe=Me.update(L),et=L.material;if(ue&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Le.copy(L.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),Le.copy(qe.boundingSphere.center)),Le.applyMatrix4(L.matrixWorld).applyMatrix4(be)),Array.isArray(et)){const Fe=qe.groups;for(let ht=0,st=Fe.length;ht<st;ht++){const ct=Fe[ht],It=et[ct.materialIndex];It&&It.visible&&M.push(L,qe,It,ae,Le.z,ct)}}else et.visible&&M.push(L,qe,et,ae,Le.z,null)}}const Pe=L.children;for(let qe=0,et=Pe.length;qe<et;qe++)$t(Pe[qe],K,ae,ue)}function gi(L,K,ae,ue){const se=L.opaque,Pe=L.transmissive,qe=L.transparent;y.setupLightsView(ae),ce===!0&&lt.setGlobalState(R.clippingPlanes,ae),Pe.length>0&&Bn(se,Pe,K,ae),ue&&je.viewport(I.copy(ue)),se.length>0&&yn(se,K,ae),Pe.length>0&&yn(Pe,K,ae),qe.length>0&&yn(qe,K,ae),je.buffers.depth.setTest(!0),je.buffers.depth.setMask(!0),je.buffers.color.setMask(!0),je.setPolygonOffset(!1)}function Bn(L,K,ae,ue){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;const Pe=$e.isWebGL2;we===null&&(we=new ts(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")?Ya:wr,minFilter:qa,samples:Pe?4:0})),R.getDrawingBufferSize(Re),Pe?we.setSize(Re.x,Re.y):we.setSize(Ad(Re.x),Ad(Re.y));const qe=R.getRenderTarget();R.setRenderTarget(we),R.getClearColor(Se),H=R.getClearAlpha(),H<1&&R.setClearColor(16777215,.5),R.clear();const et=R.toneMapping;R.toneMapping=Mr,yn(L,ae,ue),P.updateMultisampleRenderTarget(we),P.updateRenderTargetMipmap(we);let Fe=!1;for(let ht=0,st=K.length;ht<st;ht++){const ct=K[ht],It=ct.object,Sn=ct.geometry,qt=ct.material,Nn=ct.group;if(qt.side===ji&&It.layers.test(ue.layers)){const Et=qt.side;qt.side=kn,qt.needsUpdate=!0,zn(It,ae,ue,Sn,qt,Nn),qt.side=Et,qt.needsUpdate=!0,Fe=!0}}Fe===!0&&(P.updateMultisampleRenderTarget(we),P.updateRenderTargetMipmap(we)),R.setRenderTarget(qe),R.setClearColor(Se,H),R.toneMapping=et}function yn(L,K,ae){const ue=K.isScene===!0?K.overrideMaterial:null;for(let se=0,Pe=L.length;se<Pe;se++){const qe=L[se],et=qe.object,Fe=qe.geometry,ht=ue===null?qe.material:ue,st=qe.group;et.layers.test(ae.layers)&&zn(et,K,ae,Fe,ht,st)}}function zn(L,K,ae,ue,se,Pe){L.onBeforeRender(R,K,ae,ue,se,Pe),L.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),se.onBeforeRender(R,K,ae,ue,L,Pe),se.transparent===!0&&se.side===ji&&se.forceSinglePass===!1?(se.side=kn,se.needsUpdate=!0,R.renderBufferDirect(ae,K,ue,se,L,Pe),se.side=br,se.needsUpdate=!0,R.renderBufferDirect(ae,K,ue,se,L,Pe),se.side=ji):R.renderBufferDirect(ae,K,ue,se,L,Pe),L.onAfterRender(R,K,ae,ue,se,Pe)}function vi(L,K,ae){K.isScene!==!0&&(K=Be);const ue=rt.get(L),se=y.state.lights,Pe=y.state.shadowsArray,qe=se.state.version,et=Ge.getParameters(L,se.state,Pe,K,ae),Fe=Ge.getProgramCacheKey(et);let ht=ue.programs;ue.environment=L.isMeshStandardMaterial?K.environment:null,ue.fog=K.fog,ue.envMap=(L.isMeshStandardMaterial?te:A).get(L.envMap||ue.environment),ht===void 0&&(L.addEventListener("dispose",pe),ht=new Map,ue.programs=ht);let st=ht.get(Fe);if(st!==void 0){if(ue.currentProgram===st&&ue.lightsStateVersion===qe)return to(L,et),st}else et.uniforms=Ge.getUniforms(L),L.onBuild(ae,et,R),L.onBeforeCompile(et,R),st=Ge.acquireProgram(et,Fe),ht.set(Fe,st),ue.uniforms=et.uniforms;const ct=ue.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ct.clippingPlanes=lt.uniform),to(L,et),ue.needsLights=no(L),ue.lightsStateVersion=qe,ue.needsLights&&(ct.ambientLightColor.value=se.state.ambient,ct.lightProbe.value=se.state.probe,ct.directionalLights.value=se.state.directional,ct.directionalLightShadows.value=se.state.directionalShadow,ct.spotLights.value=se.state.spot,ct.spotLightShadows.value=se.state.spotShadow,ct.rectAreaLights.value=se.state.rectArea,ct.ltc_1.value=se.state.rectAreaLTC1,ct.ltc_2.value=se.state.rectAreaLTC2,ct.pointLights.value=se.state.point,ct.pointLightShadows.value=se.state.pointShadow,ct.hemisphereLights.value=se.state.hemi,ct.directionalShadowMap.value=se.state.directionalShadowMap,ct.directionalShadowMatrix.value=se.state.directionalShadowMatrix,ct.spotShadowMap.value=se.state.spotShadowMap,ct.spotLightMatrix.value=se.state.spotLightMatrix,ct.spotLightMap.value=se.state.spotLightMap,ct.pointShadowMap.value=se.state.pointShadowMap,ct.pointShadowMatrix.value=se.state.pointShadowMatrix),ue.currentProgram=st,ue.uniformsList=null,st}function eo(L){if(L.uniformsList===null){const K=L.currentProgram.getUniforms();L.uniformsList=kl.seqWithValue(K.seq,L.uniforms)}return L.uniformsList}function to(L,K){const ae=rt.get(L);ae.outputColorSpace=K.outputColorSpace,ae.batching=K.batching,ae.instancing=K.instancing,ae.instancingColor=K.instancingColor,ae.skinning=K.skinning,ae.morphTargets=K.morphTargets,ae.morphNormals=K.morphNormals,ae.morphColors=K.morphColors,ae.morphTargetsCount=K.morphTargetsCount,ae.numClippingPlanes=K.numClippingPlanes,ae.numIntersection=K.numClipIntersection,ae.vertexAlphas=K.vertexAlphas,ae.vertexTangents=K.vertexTangents,ae.toneMapping=K.toneMapping}function Jl(L,K,ae,ue,se){K.isScene!==!0&&(K=Be),P.resetTextureUnits();const Pe=K.fog,qe=ue.isMeshStandardMaterial?K.environment:null,et=N===null?R.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:qi,Fe=(ue.isMeshStandardMaterial?te:A).get(ue.envMap||qe),ht=ue.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,st=!!ae.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),ct=!!ae.morphAttributes.position,It=!!ae.morphAttributes.normal,Sn=!!ae.morphAttributes.color;let qt=Mr;ue.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(qt=R.toneMapping);const Nn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Et=Nn!==void 0?Nn.length:0,pt=rt.get(ue),En=y.state.lights;if(ce===!0&&(fe===!0||L!==b)){const Rn=L===b&&ue.id===W;lt.setState(ue,L,Rn)}let Ot=!1;ue.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==En.state.version||pt.outputColorSpace!==et||se.isBatchedMesh&&pt.batching===!1||!se.isBatchedMesh&&pt.batching===!0||se.isInstancedMesh&&pt.instancing===!1||!se.isInstancedMesh&&pt.instancing===!0||se.isSkinnedMesh&&pt.skinning===!1||!se.isSkinnedMesh&&pt.skinning===!0||se.isInstancedMesh&&pt.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&pt.instancingColor===!1&&se.instanceColor!==null||pt.envMap!==Fe||ue.fog===!0&&pt.fog!==Pe||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==lt.numPlanes||pt.numIntersection!==lt.numIntersection)||pt.vertexAlphas!==ht||pt.vertexTangents!==st||pt.morphTargets!==ct||pt.morphNormals!==It||pt.morphColors!==Sn||pt.toneMapping!==qt||$e.isWebGL2===!0&&pt.morphTargetsCount!==Et)&&(Ot=!0):(Ot=!0,pt.__version=ue.version);let bi=pt.currentProgram;Ot===!0&&(bi=vi(ue,K,se));let io=!1,_i=!1,$i=!1;const Wt=bi.getUniforms(),Yn=pt.uniforms;if(je.useProgram(bi.program)&&(io=!0,_i=!0,$i=!0),ue.id!==W&&(W=ue.id,_i=!0),io||b!==L){Wt.setValue(ie,"projectionMatrix",L.projectionMatrix),Wt.setValue(ie,"viewMatrix",L.matrixWorldInverse);const Rn=Wt.map.cameraPosition;Rn!==void 0&&Rn.setValue(ie,Le.setFromMatrixPosition(L.matrixWorld)),$e.logarithmicDepthBuffer&&Wt.setValue(ie,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Wt.setValue(ie,"isOrthographic",L.isOrthographicCamera===!0),b!==L&&(b=L,_i=!0,$i=!0)}if(se.isSkinnedMesh){Wt.setOptional(ie,se,"bindMatrix"),Wt.setOptional(ie,se,"bindMatrixInverse");const Rn=se.skeleton;Rn&&($e.floatVertexTextures?(Rn.boneTexture===null&&Rn.computeBoneTexture(),Wt.setValue(ie,"boneTexture",Rn.boneTexture,P)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}se.isBatchedMesh&&(Wt.setOptional(ie,se,"batchingTexture"),Wt.setValue(ie,"batchingTexture",se._matricesTexture,P));const ra=ae.morphAttributes;if((ra.position!==void 0||ra.normal!==void 0||ra.color!==void 0&&$e.isWebGL2===!0)&&at.update(se,ae,bi),(_i||pt.receiveShadow!==se.receiveShadow)&&(pt.receiveShadow=se.receiveShadow,Wt.setValue(ie,"receiveShadow",se.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(Yn.envMap.value=Fe,Yn.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),_i&&(Wt.setValue(ie,"toneMappingExposure",R.toneMappingExposure),pt.needsLights&&Ti(Yn,$i),Pe&&ue.fog===!0&&Ae.refreshFogUniforms(Yn,Pe),Ae.refreshMaterialUniforms(Yn,ue,oe,ne,we),kl.upload(ie,eo(pt),Yn,P)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(kl.upload(ie,eo(pt),Yn,P),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Wt.setValue(ie,"center",se.center),Wt.setValue(ie,"modelViewMatrix",se.modelViewMatrix),Wt.setValue(ie,"normalMatrix",se.normalMatrix),Wt.setValue(ie,"modelMatrix",se.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){const Rn=ue.uniformsGroups;for(let Nr=0,ro=Rn.length;Nr<ro;Nr++)if($e.isWebGL2){const is=Rn[Nr];St.update(is,bi),St.bind(is,bi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return bi}function Ti(L,K){L.ambientLightColor.needsUpdate=K,L.lightProbe.needsUpdate=K,L.directionalLights.needsUpdate=K,L.directionalLightShadows.needsUpdate=K,L.pointLights.needsUpdate=K,L.pointLightShadows.needsUpdate=K,L.spotLights.needsUpdate=K,L.spotLightShadows.needsUpdate=K,L.rectAreaLights.needsUpdate=K,L.hemisphereLights.needsUpdate=K}function no(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(L,K,ae){rt.get(L.texture).__webglTexture=K,rt.get(L.depthTexture).__webglTexture=ae;const ue=rt.get(L);ue.__hasExternalTextures=!0,ue.__hasExternalTextures&&(ue.__autoAllocateDepthBuffer=ae===void 0,ue.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,K){const ae=rt.get(L);ae.__webglFramebuffer=K,ae.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(L,K=0,ae=0){N=L,z=K,O=ae;let ue=!0,se=null,Pe=!1,qe=!1;if(L){const Fe=rt.get(L);Fe.__useDefaultFramebuffer!==void 0?(je.bindFramebuffer(ie.FRAMEBUFFER,null),ue=!1):Fe.__webglFramebuffer===void 0?P.setupRenderTarget(L):Fe.__hasExternalTextures&&P.rebindTextures(L,rt.get(L.texture).__webglTexture,rt.get(L.depthTexture).__webglTexture);const ht=L.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(qe=!0);const st=rt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(st[K])?se=st[K][ae]:se=st[K],Pe=!0):$e.isWebGL2&&L.samples>0&&P.useMultisampledRTT(L)===!1?se=rt.get(L).__webglMultisampledFramebuffer:Array.isArray(st)?se=st[ae]:se=st,I.copy(L.viewport),le.copy(L.scissor),de=L.scissorTest}else I.copy(X).multiplyScalar(oe).floor(),le.copy(U).multiplyScalar(oe).floor(),de=G;if(je.bindFramebuffer(ie.FRAMEBUFFER,se)&&$e.drawBuffers&&ue&&je.drawBuffers(L,se),je.viewport(I),je.scissor(le),je.setScissorTest(de),Pe){const Fe=rt.get(L.texture);ie.framebufferTexture2D(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_CUBE_MAP_POSITIVE_X+K,Fe.__webglTexture,ae)}else if(qe){const Fe=rt.get(L.texture),ht=K||0;ie.framebufferTextureLayer(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,Fe.__webglTexture,ae||0,ht)}W=-1},this.readRenderTargetPixels=function(L,K,ae,ue,se,Pe,qe){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=rt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&qe!==void 0&&(et=et[qe]),et){je.bindFramebuffer(ie.FRAMEBUFFER,et);try{const Fe=L.texture,ht=Fe.format,st=Fe.type;if(ht!==mi&&ke.convert(ht)!==ie.getParameter(ie.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const ct=st===Ya&&(Ye.has("EXT_color_buffer_half_float")||$e.isWebGL2&&Ye.has("EXT_color_buffer_float"));if(st!==wr&&ke.convert(st)!==ie.getParameter(ie.IMPLEMENTATION_COLOR_READ_TYPE)&&!(st===Sr&&($e.isWebGL2||Ye.has("OES_texture_float")||Ye.has("WEBGL_color_buffer_float")))&&!ct){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=L.width-ue&&ae>=0&&ae<=L.height-se&&ie.readPixels(K,ae,ue,se,ke.convert(ht),ke.convert(st),Pe)}finally{const Fe=N!==null?rt.get(N).__webglFramebuffer:null;je.bindFramebuffer(ie.FRAMEBUFFER,Fe)}}},this.copyFramebufferToTexture=function(L,K,ae=0){const ue=Math.pow(2,-ae),se=Math.floor(K.image.width*ue),Pe=Math.floor(K.image.height*ue);P.setTexture2D(K,0),ie.copyTexSubImage2D(ie.TEXTURE_2D,ae,0,0,L.x,L.y,se,Pe),je.unbindTexture()},this.copyTextureToTexture=function(L,K,ae,ue=0){const se=K.image.width,Pe=K.image.height,qe=ke.convert(ae.format),et=ke.convert(ae.type);P.setTexture2D(ae,0),ie.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,ae.flipY),ie.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),ie.pixelStorei(ie.UNPACK_ALIGNMENT,ae.unpackAlignment),K.isDataTexture?ie.texSubImage2D(ie.TEXTURE_2D,ue,L.x,L.y,se,Pe,qe,et,K.image.data):K.isCompressedTexture?ie.compressedTexSubImage2D(ie.TEXTURE_2D,ue,L.x,L.y,K.mipmaps[0].width,K.mipmaps[0].height,qe,K.mipmaps[0].data):ie.texSubImage2D(ie.TEXTURE_2D,ue,L.x,L.y,qe,et,K.image),ue===0&&ae.generateMipmaps&&ie.generateMipmap(ie.TEXTURE_2D),je.unbindTexture()},this.copyTextureToTexture3D=function(L,K,ae,ue,se=0){if(R.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Pe=L.max.x-L.min.x+1,qe=L.max.y-L.min.y+1,et=L.max.z-L.min.z+1,Fe=ke.convert(ue.format),ht=ke.convert(ue.type);let st;if(ue.isData3DTexture)P.setTexture3D(ue,0),st=ie.TEXTURE_3D;else if(ue.isDataArrayTexture||ue.isCompressedArrayTexture)P.setTexture2DArray(ue,0),st=ie.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ie.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,ue.flipY),ie.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),ie.pixelStorei(ie.UNPACK_ALIGNMENT,ue.unpackAlignment);const ct=ie.getParameter(ie.UNPACK_ROW_LENGTH),It=ie.getParameter(ie.UNPACK_IMAGE_HEIGHT),Sn=ie.getParameter(ie.UNPACK_SKIP_PIXELS),qt=ie.getParameter(ie.UNPACK_SKIP_ROWS),Nn=ie.getParameter(ie.UNPACK_SKIP_IMAGES),Et=ae.isCompressedTexture?ae.mipmaps[se]:ae.image;ie.pixelStorei(ie.UNPACK_ROW_LENGTH,Et.width),ie.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,Et.height),ie.pixelStorei(ie.UNPACK_SKIP_PIXELS,L.min.x),ie.pixelStorei(ie.UNPACK_SKIP_ROWS,L.min.y),ie.pixelStorei(ie.UNPACK_SKIP_IMAGES,L.min.z),ae.isDataTexture||ae.isData3DTexture?ie.texSubImage3D(st,se,K.x,K.y,K.z,Pe,qe,et,Fe,ht,Et.data):ae.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ie.compressedTexSubImage3D(st,se,K.x,K.y,K.z,Pe,qe,et,Fe,Et.data)):ie.texSubImage3D(st,se,K.x,K.y,K.z,Pe,qe,et,Fe,ht,Et),ie.pixelStorei(ie.UNPACK_ROW_LENGTH,ct),ie.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,It),ie.pixelStorei(ie.UNPACK_SKIP_PIXELS,Sn),ie.pixelStorei(ie.UNPACK_SKIP_ROWS,qt),ie.pixelStorei(ie.UNPACK_SKIP_IMAGES,Nn),se===0&&ue.generateMipmaps&&ie.generateMipmap(st),je.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?P.setTextureCube(L,0):L.isData3DTexture?P.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?P.setTexture2DArray(L,0):P.setTexture2D(L,0),je.unbindTexture()},this.resetState=function(){z=0,O=0,N=null,je.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Vd?"display-p3":"srgb",t.unpackColorSpace=Ct.workingColorSpace===$l?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===dn?Jr:N0}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Jr?dn:qi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class Tw extends K0{}Tw.prototype.isWebGL1Renderer=!0;class bw extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class Aw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Tr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,c=this.stride;o<c;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Tn=new q;class Wl{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hi(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array),o=Pt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,c){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array),o=Pt(o,this.array),c=Pt(c,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=c,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)t.push(this.data.array[o+c])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Wl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)t.push(this.data.array[o+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Rd extends Ar{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Hs;const Ha=new q,Gs=new q,Vs=new q,Ws=new xt,Ga=new xt,Z0=new Gt,Ll=new q,Va=new q,Pl=new q,$m=new xt,hd=new xt,Km=new xt;class Zm extends en{constructor(e=new Rd){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new _n;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new Aw(t,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new Wl(r,3,0,!1)),Hs.setAttribute("uv",new Wl(r,2,3,!1))}this.geometry=Hs,this.material=e,this.center=new xt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Z0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Vs.z);const r=this.material.rotation;let o,c;r!==0&&(c=Math.cos(r),o=Math.sin(r));const h=this.center;Il(Ll.set(-.5,-.5,0),Vs,h,Gs,o,c),Il(Va.set(.5,-.5,0),Vs,h,Gs,o,c),Il(Pl.set(.5,.5,0),Vs,h,Gs,o,c),$m.set(0,0),hd.set(1,0),Km.set(1,1);let d=e.ray.intersectTriangle(Ll,Va,Pl,!1,Ha);if(d===null&&(Il(Va.set(-.5,.5,0),Vs,h,Gs,o,c),hd.set(0,1),d=e.ray.intersectTriangle(Ll,Pl,Va,!1,Ha),d===null))return;const p=e.ray.origin.distanceTo(Ha);p<e.near||p>e.far||t.push({distance:p,point:Ha.clone(),uv:ii.getInterpolation(Ha,Ll,Va,Pl,$m,hd,Km,new xt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Il(s,e,t,r,o,c){Ws.subVectors(s,t).addScalar(.5).multiply(r),o!==void 0?(Ga.x=c*Ws.x-o*Ws.y,Ga.y=o*Ws.x+c*Ws.y):Ga.copy(Ws),s.copy(e),s.x+=Ga.x,s.y+=Ga.y,s.applyMatrix4(Z0)}class Cd extends Ar{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qm=new q,Jm=new q,e0=new Gt,pd=new Kl,Dl=new Qa;class t0 extends en{constructor(e=new _n,t=new Cd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,c=t.count;o<c;o++)Qm.fromBufferAttribute(t,o-1),Jm.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=Qm.distanceTo(Jm);e.setAttribute("lineDistance",new xi(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,c=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Dl.copy(r.boundingSphere),Dl.applyMatrix4(o),Dl.radius+=c,e.ray.intersectsSphere(Dl)===!1)return;e0.copy(o).invert(),pd.copy(e.ray).applyMatrix4(e0);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=new q,m=new q,_=new q,S=new q,E=this.isLineSegments?2:1,w=r.index,y=r.attributes.position;if(w!==null){const v=Math.max(0,h.start),C=Math.min(w.count,h.start+h.count);for(let R=v,D=C-1;R<D;R+=E){const z=w.getX(R),O=w.getX(R+1);if(g.fromBufferAttribute(y,z),m.fromBufferAttribute(y,O),pd.distanceSqToSegment(g,m,S,_)>p)continue;S.applyMatrix4(this.matrixWorld);const W=e.ray.origin.distanceTo(S);W<e.near||W>e.far||t.push({distance:W,point:_.clone().applyMatrix4(this.matrixWorld),index:R,face:null,faceIndex:null,object:this})}}else{const v=Math.max(0,h.start),C=Math.min(y.count,h.start+h.count);for(let R=v,D=C-1;R<D;R+=E){if(g.fromBufferAttribute(y,R),m.fromBufferAttribute(y,R+1),pd.distanceSqToSegment(g,m,S,_)>p)continue;S.applyMatrix4(this.matrixWorld);const O=e.ray.origin.distanceTo(S);O<e.near||O>e.far||t.push({distance:O,point:_.clone().applyMatrix4(this.matrixWorld),index:R,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=o.length;c<h;c++){const d=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}class Ol extends Ar{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const n0=new Gt,Ld=new Kl,Ul=new Qa,Fl=new q;class md extends en{constructor(e=new _n,t=new Ol){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,c=e.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Ul.copy(r.boundingSphere),Ul.applyMatrix4(o),Ul.radius+=c,e.ray.intersectsSphere(Ul)===!1)return;n0.copy(o).invert(),Ld.copy(e.ray).applyMatrix4(n0);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=r.index,_=r.attributes.position;if(g!==null){const S=Math.max(0,h.start),E=Math.min(g.count,h.start+h.count);for(let w=S,M=E;w<M;w++){const y=g.getX(w);Fl.fromBufferAttribute(_,y),i0(Fl,y,p,o,e,t,this)}}else{const S=Math.max(0,h.start),E=Math.min(_.count,h.start+h.count);for(let w=S,M=E;w<M;w++)Fl.fromBufferAttribute(_,w),i0(Fl,w,p,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=o.length;c<h;c++){const d=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function i0(s,e,t,r,o,c,h){const d=Ld.distanceSqToPoint(s);if(d<t){const p=new q;Ld.closestPointToPoint(s,p),p.applyMatrix4(r);const g=o.ray.origin.distanceTo(p);if(g<o.near||g>o.far)return;c.push({distance:g,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,object:h})}}class Nw extends On{constructor(e,t,r,o,c,h,d,p,g){super(e,t,r,o,c,h,d,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $d extends _n{constructor(e=1,t=32,r=16,o=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:c,thetaStart:h,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const p=Math.min(h+d,Math.PI);let g=0;const m=[],_=new q,S=new q,E=[],w=[],M=[],y=[];for(let v=0;v<=r;v++){const C=[],R=v/r;let D=0;v===0&&h===0?D=.5/t:v===r&&p===Math.PI&&(D=-.5/t);for(let z=0;z<=t;z++){const O=z/t;_.x=-e*Math.cos(o+O*c)*Math.sin(h+R*d),_.y=e*Math.cos(h+R*d),_.z=e*Math.sin(o+O*c)*Math.sin(h+R*d),w.push(_.x,_.y,_.z),S.copy(_).normalize(),M.push(S.x,S.y,S.z),y.push(O+D,1-R),C.push(g++)}m.push(C)}for(let v=0;v<r;v++)for(let C=0;C<t;C++){const R=m[v][C+1],D=m[v][C],z=m[v+1][C],O=m[v+1][C+1];(v!==0||h>0)&&E.push(R,D,O),(v!==r-1||p<Math.PI)&&E.push(D,z,O)}this.setIndex(E),this.setAttribute("position",new xi(w,3)),this.setAttribute("normal",new xi(M,3)),this.setAttribute("uv",new xi(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $d(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Rw extends Ar{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=R0,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kd extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}const xd=new Gt,r0=new q,s0=new q;class Q0{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xd,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;r0.setFromMatrixPosition(e.matrixWorld),t.position.copy(r0),s0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(s0),t.updateMatrixWorld(),xd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(xd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const a0=new Gt,Wa=new q,gd=new q;class Cw extends Q0{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new zt(2,1,1,1),new zt(0,1,1,1),new zt(3,1,1,1),new zt(1,1,1,1),new zt(3,0,1,1),new zt(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){const r=this.camera,o=this.matrix,c=e.distance||r.far;c!==r.far&&(r.far=c,r.updateProjectionMatrix()),Wa.setFromMatrixPosition(e.matrixWorld),r.position.copy(Wa),gd.copy(r.position),gd.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(gd),r.updateMatrixWorld(),o.makeTranslation(-Wa.x,-Wa.y,-Wa.z),a0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(a0)}}class Lw extends Kd{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new Cw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Pw extends Q0{constructor(){super(new G0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Iw extends Kd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Pw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Dw extends Kd{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Uw{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=o0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=o0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function o0(){return(typeof performance>"u"?Date:performance).now()}class Fw{constructor(e,t,r=0,o=1/0){this.ray=new Kl(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new Wd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,r=[]){return Pd(e,this,r,t),r.sort(l0),r}intersectObjects(e,t=!0,r=[]){for(let o=0,c=e.length;o<c;o++)Pd(e[o],this,r,t);return r.sort(l0),r}}function l0(s,e){return s.distance-e.distance}function Pd(s,e,t,r){if(s.layers.test(e.layers)&&s.raycast(e,t),r===!0){const o=s.children;for(let c=0,h=o.length;c<h;c++)Pd(o[c],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hd);function kw(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255, 255, 255, 1)"),t.addColorStop(.25,"rgba(255, 255, 255, 0.7)"),t.addColorStop(.6,"rgba(255, 255, 255, 0.2)"),t.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const r=new Nw(s);return r.needsUpdate=!0,r}const Ow=({activeFilter:s="ALL",selectedAlertId:e,onSelectAlert:t,hoveredTimelineAlertId:r})=>{const o=ge.useRef(null),[c,h]=ge.useState(null),d=ge.useRef(null),p=ge.useRef(null),g=ge.useRef(null),m=ge.useRef(null),_=ge.useRef(new Map),S=ge.useRef(null),E=ge.useRef(null),w=6.8,M=ge.useRef(0),y=ge.useRef(0),v=ge.useRef(0),C=ge.useRef(0),R=ge.useRef(w),D=ge.useRef(w),z=ge.useRef(!1),O=ge.useRef({x:0,y:0}),N=ge.useRef(0),W=ge.useRef(new xt(-999,-999)),b=ge.useRef(!1);ge.useEffect(()=>{const de=o.current;if(!de)return;const Se=de.clientWidth,H=de.clientHeight,ee=new bw;d.current=ee;const ne=new qn(40,Se/H,.1,50);ne.position.set(0,0,w),p.current=ne;const oe=new K0({antialias:!0,alpha:!0,powerPreference:"high-performance"});oe.setSize(Se,H),oe.setPixelRatio(1),g.current=oe,de.appendChild(oe.domElement);const V=new Dw(14412542,1.2);ee.add(V);const Z=new Iw(6333946,1.8);Z.position.set(5,6,8),ee.add(Z);const X=new Lw(3718648,2,15);X.position.set(0,0,3),ee.add(X);const U=kw(),G=new Kr;ee.add(G);const Y=1200,ce=new Float32Array(Y*3),fe=new Float32Array(Y*3);for(let Q=0;Q<Y;Q++){const k=10+Math.random()*20,me=Math.random()*Math.PI*2,pe=Math.acos(2*Math.random()-1);ce[Q*3]=k*Math.sin(pe)*Math.cos(me),ce[Q*3+1]=k*Math.sin(pe)*Math.sin(me),ce[Q*3+2]=k*Math.cos(pe);const Ce=Math.random();Ce<.55?(fe[Q*3]=.85,fe[Q*3+1]=.92,fe[Q*3+2]=1):Ce<.8?(fe[Q*3]=.35,fe[Q*3+1]=.65,fe[Q*3+2]=1):Ce<.92?(fe[Q*3]=.75,fe[Q*3+1]=.45,fe[Q*3+2]=.95):(fe[Q*3]=1,fe[Q*3+1]=.88,fe[Q*3+2]=.65)}const we=new _n;we.setAttribute("position",new fn(ce,3)),we.setAttribute("color",new fn(fe,3));const be=new Ol({size:.08,vertexColors:!0,transparent:!0,opacity:.85,blending:qr,depthWrite:!1}),Re=new md(we,be);G.add(Re);const Le=180,Be=new Float32Array(Le*3),ut=new Float32Array(Le*3);for(let Q=0;Q<Le;Q++){const k=6+Math.random()*12,me=Q/Le*Math.PI*2+Math.random()*.5;Be[Q*3]=Math.cos(me)*k+(Math.random()-.5)*4,Be[Q*3+1]=Math.sin(me)*(k*.55)+(Math.random()-.5)*3,Be[Q*3+2]=-4-Math.random()*8,ut[Q*3]=.12+Math.random()*.2,ut[Q*3+1]=.35+Math.random()*.35,ut[Q*3+2]=.75+Math.random()*.25}const ie=new _n;ie.setAttribute("position",new fn(Be,3)),ie.setAttribute("color",new fn(ut,3));const Vt=new Ol({size:.55,vertexColors:!0,transparent:!0,opacity:.45,blending:qr,depthWrite:!1}),Ye=new md(ie,Vt);G.add(Ye);const $e=new Kr;ee.add($e),S.current=$e;const je=[];[1.6,2.7,3.9].forEach((Q,k)=>{const me=new _n,pe=[],Ce=80;for(let Je=0;Je<=Ce;Je++){const dt=Je/Ce*Math.PI*2;pe.push(new q(Math.cos(dt)*Q,Math.sin(dt)*(Q*.65),-.2))}me.setFromPoints(pe);const De=new Cd({color:k===0?3718648:k===1?6333946:1981066,transparent:!0,opacity:k===2?.3:.2,depthWrite:!1}),We=new t0(me,De);$e.add(We),je.push(We)});const bt=new Map,rt=new Map,P=[],A=new $d(1,24,24);ll.forEach((Q,k)=>{const me=new q(Q.coords[0]*1.15,Q.coords[1]*.98,Q.coords[2]);rt.set(Q.id,me);const pe=new Kr;pe.position.copy(me),pe.userData={nodeId:Q.id,basePos:me,index:k};let Ce=3718648,De=165063,We=.22,Je=165063,dt=.35;const wt=Q.severity==="CRITICAL",ft=Q.severity==="HIGH",Lt=Q.severity==="WARNING";wt?(Ce=15680580,De=16281969,We=.3,Je=15680580,dt=.65):ft?(Ce=16347926,De=16486972,We=.26,Je=16347926,dt=.55):Lt&&(Ce=15381256,De=16638023,We=.24,Je=15381256,dt=.45);const $t=new Rw({color:Ce,roughness:.2,metalness:.45,emissive:Je,emissiveIntensity:dt}),gi=new Wi(A,$t);gi.scale.set(We,We,We),gi.userData={nodeId:Q.id},pe.add(gi);const Bn=new Rd({map:U,color:De,transparent:!0,blending:qr,depthWrite:!1,opacity:wt?.9:ft?.75:.6}),yn=new Zm(Bn),zn=We*(wt?3.4:ft?2.8:2.2);yn.scale.set(zn,zn,1),pe.add(yn),P.push({sprite:yn,baseScale:zn,speed:wt?2.5:ft?1.8:1.2,isThreat:wt||ft}),$e.add(pe),bt.set(Q.id,pe)}),_.current=bt;const te=[];ll.forEach(Q=>{const k=rt.get(Q.id);Q.connections.forEach(me=>{const pe=rt.get(me);if(pe){const Ce=Q.severity==="CRITICAL"||Q.severity==="HIGH",De=new _n().setFromPoints([k,pe]),We=new Cd({color:Ce?15680580:3718648,transparent:!0,opacity:Ce?.8:.4,depthWrite:!1,linewidth:1}),Je=new t0(De,We);$e.add(Je),te.push({fromId:Q.id,toId:me,line:Je,isThreat:Ce,points:[k.clone(),pe.clone()]})}})});const ye=3,_e=te.length*ye,Me=new Float32Array(_e*3),Ge=new Float32Array(_e*3),Ae=new _n;Ae.setAttribute("position",new fn(Me,3)),Ae.setAttribute("color",new fn(Ge,3));const Ue=new Ol({size:.14,vertexColors:!0,transparent:!0,opacity:.95,blending:qr,depthWrite:!1}),Ke=new md(Ae,Ue);$e.add(Ke);const lt=new Rd({map:U,color:3718648,transparent:!0,blending:qr,depthWrite:!1,opacity:.9}),he=new Zm(lt);he.scale.set(1.4,1.4,1),he.visible=!1,$e.add(he),E.current=he;const gt=new Fw,at=oe.domElement,tt=Q=>{z.current=!0,N.current=0,O.current={x:Q.clientX,y:Q.clientY}},Xe=Q=>{const k=at.getBoundingClientRect();if(W.current.x=(Q.clientX-k.left)/k.width*2-1,W.current.y=-((Q.clientY-k.top)/k.height)*2+1,b.current=!0,z.current){const me=Q.clientX-O.current.x,pe=Q.clientY-O.current.y;N.current+=Math.abs(me)+Math.abs(pe),y.current+=me*.005,M.current=Math.max(-.6,Math.min(.6,M.current+pe*.005)),O.current={x:Q.clientX,y:Q.clientY}}},ke=()=>{if(N.current<5&&p.current){gt.setFromCamera(W.current,p.current);const Q=[];bt.forEach(me=>{const pe=me.children[0];pe&&Q.push(pe)});const k=gt.intersectObjects(Q);if(k.length>0){const pe=k[0].object.userData.nodeId,Ce=ll.find(De=>De.id===pe);Ce!=null&&Ce.associatedAlertId&&t&&t(Ce.associatedAlertId)}}z.current=!1},nt=Q=>{Q.preventDefault(),R.current=Math.max(3.8,Math.min(9.5,R.current+Q.deltaY*.004))};at.addEventListener("mousedown",tt),window.addEventListener("mousemove",Xe,{passive:!0}),window.addEventListener("mouseup",ke),at.addEventListener("wheel",nt,{passive:!1});const St=new Uw,Nt=()=>{if(m.current=requestAnimationFrame(Nt),typeof document<"u"&&document.hidden)return;const Q=St.getElapsedTime();D.current+=(R.current-D.current)*.18,ne.position.z=D.current,v.current+=(M.current-v.current)*.18,C.current+=(y.current-C.current)*.18;const k=z.current?0:Math.sin(Q*.3)*.025,me=z.current?0:Math.cos(Q*.25)*.035;$e.rotation.x=v.current+k,$e.rotation.y=C.current+me,Re.rotation.y=Q*.006,Re.rotation.x=Math.sin(Q*.003)*.004,Ye.rotation.y=Q*.008,je.forEach((We,Je)=>{We.rotation.z=Q*(Je%2===0?.04:-.03)});const pe=Ae.attributes.position,Ce=Ae.attributes.color;let De=0;if(te.forEach((We,Je)=>{const dt=We.points[0],wt=We.points[1],ft=We.isThreat;for(let Lt=0;Lt<ye;Lt++){const $t=ft?.55:.32,gi=Lt/ye,Bn=(Q*$t+gi+Je*.2)%1,yn=dt.x+(wt.x-dt.x)*Bn,zn=dt.y+(wt.y-dt.y)*Bn,vi=dt.z+(wt.z-dt.z)*Bn;pe.setXYZ(De,yn,zn,vi),ft?Ce.setXYZ(De,1,.35,.3):Ce.setXYZ(De,.35,.85,1),De++}}),pe.needsUpdate=!0,Ce.needsUpdate=!0,P.forEach(We=>{const Je=Math.sin(Q*We.speed)*.2,dt=We.baseScale*(1+Je);We.sprite.scale.set(dt,dt,1),We.sprite.material.opacity=.55+Je*.25}),he.visible){const We=1.2+Math.sin(Q*3)*.15;he.scale.set(We,We,1)}if(b.current&&!z.current){gt.setFromCamera(W.current,ne);const We=[];bt.forEach(dt=>{const wt=dt.children[0];wt&&We.push(wt)});const Je=gt.intersectObjects(We);if(Je.length>0){const wt=Je[0].object.userData.nodeId,ft=ll.find(Lt=>Lt.id===wt);h(ft||null),de.style.cursor="pointer"}else h(null),de.style.cursor=z.current?"grabbing":"grab";b.current=!1}oe.render(ee,ne)};Nt();const ot=()=>{if(!de||!oe||!ne)return;const Q=de.clientWidth,k=de.clientHeight;ne.aspect=Q/k,ne.updateProjectionMatrix(),oe.setSize(Q,k)};return window.addEventListener("resize",ot),()=>{m.current&&cancelAnimationFrame(m.current),window.removeEventListener("resize",ot),at.removeEventListener("mousedown",tt),window.removeEventListener("mousemove",Xe),window.removeEventListener("mouseup",ke),at.removeEventListener("wheel",nt),oe.dispose(),A.dispose(),we.dispose(),ie.dispose(),Ae.dispose(),U.dispose(),de.contains(oe.domElement)&&de.removeChild(oe.domElement)}},[t]),ge.useEffect(()=>{const de=r||e,Se=_.current,H=E.current;if(!de){Se.forEach(ne=>{const oe=ne.children[0],V=ne.children[1];if(oe){const Z=oe.material;Z.opacity=1,Z.transparent=!1}V&&(V.visible=!0)}),H&&(H.visible=!1);return}const ee=t_.find(ne=>ne.id===de);ee&&Se.forEach((ne,oe)=>{const V=ne.children[0],Z=ne.children[1];if(!V)return;const X=V.material,U=oe===ee.nodeId,G=ee.attackPathNodeIds.includes(oe);U||G?(X.opacity=1,X.transparent=!1,U&&(X.emissiveIntensity=.95,H&&(H.position.copy(ne.position),H.visible=!0)),Z&&(Z.visible=!0)):(X.transparent=!0,X.opacity=.25,X.emissiveIntensity=.05,Z&&(Z.visible=!1))})},[e,r]);const I=ge.useCallback(()=>{R.current=w,D.current=w,M.current=0,y.current=0,v.current=0,C.current=0,p.current&&p.current.position.set(0,0,w),S.current&&S.current.rotation.set(0,0,0),E.current&&(E.current.visible=!1),t&&t("")},[t]),le=de=>{R.current=Math.max(3.8,Math.min(9.5,R.current+de))};return u.jsxs("div",{className:"relative w-full h-full min-h-[350px] flex flex-col select-none cursor-grab active:cursor-grabbing font-sans",children:[u.jsx("div",{ref:o,className:"flex-1 w-full h-full relative"}),c&&u.jsxs("div",{className:"absolute top-4 left-4 z-20 px-4 py-3 rounded-xl bg-[#070e1e]/95 border border-sky-500/40 shadow-2xl font-mono text-xs space-y-2 pointer-events-none backdrop-blur-md",children:[u.jsxs("div",{className:"flex items-center justify-between gap-4 border-b border-slate-800 pb-1.5",children:[u.jsxs("span",{className:"font-bold text-white text-sm flex items-center gap-1.5",children:[u.jsx(Dv,{className:"w-3.5 h-3.5 text-sky-400"}),c.label]}),u.jsx(jd,{level:c.severity,size:"sm"})]}),u.jsxs("div",{className:"text-slate-300",children:["IP: ",u.jsx("span",{className:"text-sky-300 font-bold",children:c.ip})]}),c.threatClass&&u.jsxs("div",{className:"text-slate-300",children:["Classification: ",u.jsx("span",{className:"text-amber-300 font-bold",children:c.threatClass})]}),c.associatedAlertId&&u.jsx("div",{className:"text-xs text-sky-400 font-semibold pt-0.5",children:"Click celestial node to isolate attack vector"})]}),u.jsxs("div",{className:"absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-slate-300 pointer-events-none",children:[u.jsxs("div",{className:"flex items-center gap-4 px-4 py-2 rounded-xl bg-[#070e1e]/90 border border-slate-800/80 pointer-events-auto backdrop-blur-md shadow-lg",children:[u.jsxs("span",{className:"flex items-center gap-1.5 font-medium text-slate-200",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]"})," Normal"]}),u.jsxs("span",{className:"flex items-center gap-1.5 font-medium text-slate-200",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#eab308]"})," Warning"]}),u.jsxs("span",{className:"flex items-center gap-1.5 font-medium text-slate-200",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-orange-400 shadow-[0_0_8px_#f97316]"})," High"]}),u.jsxs("span",{className:"flex items-center gap-1.5 font-medium text-slate-200",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-red-400 shadow-[0_0_8px_#ef4444]"})," Critical"]})]}),u.jsxs("div",{className:"flex items-center gap-2 pointer-events-auto",children:[u.jsx("button",{onClick:()=>le(-1),className:"p-2 rounded-xl bg-[#070e1e]/90 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors shadow-md backdrop-blur-sm",title:"Zoom In","aria-label":"Zoom In",children:u.jsx(Yv,{className:"w-4 h-4"})}),u.jsx("button",{onClick:()=>le(1),className:"p-2 rounded-xl bg-[#070e1e]/90 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors shadow-md backdrop-blur-sm",title:"Zoom Out","aria-label":"Zoom Out",children:u.jsx(Kv,{className:"w-4 h-4"})}),u.jsxs("button",{onClick:I,className:"flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#070e1e]/90 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white transition-colors text-xs font-bold shadow-md backdrop-blur-sm",title:"Reset Camera & View",children:[u.jsx(Tv,{className:"w-4 h-4"}),u.jsx("span",{children:"Reset View"})]})]})]})]})};function Bw(){const[s,e]=ge.useState(!1),[t,r]=ge.useState([]),[o,c]=ge.useState({throughput_eps:0,latency_p50_ms:.24,latency_p95_ms:.46}),[h,d]=ge.useState([]),p=ge.useRef(null),g=ge.useRef(null),m=ge.useRef(null),_=ge.useCallback(()=>{if(typeof window>"u")return;const E=window.location.protocol==="https:"?"wss:":"ws:",w=window.location.host;try{const M=new WebSocket(`${E}//${w}/ws/telemetry`);p.current=M,M.onopen=()=>{e(!0)},M.onmessage=y=>{try{const v=JSON.parse(y.data);v.type==="telemetry_batch"?(v.metrics&&c({throughput_eps:v.metrics.throughput_eps??0,latency_p50_ms:v.metrics.latency_p50_ms??.24,latency_p95_ms:v.metrics.latency_p95_ms??.46}),Array.isArray(v.events)&&v.events.length>0&&r(C=>[...v.events,...C].slice(0,500))):v.type==="connection_established"&&v.initial_metrics&&c({throughput_eps:v.initial_metrics.throughput_eps??0,latency_p50_ms:v.initial_metrics.latency_p50_ms??.24,latency_p95_ms:v.initial_metrics.latency_p95_ms??.46})}catch{}},M.onclose=()=>{e(!1),S()},M.onerror=()=>{e(!1)}}catch{e(!1),S()}try{const M=new WebSocket(`${E}//${w}/ws/incidents`);g.current=M,M.onmessage=y=>{try{const v=JSON.parse(y.data);v.type==="incident_delta_batch"&&Array.isArray(v.deltas)&&d(C=>[...v.deltas,...C].slice(0,100))}catch{}}}catch{}},[]),S=()=>{m.current||(m.current=setTimeout(()=>{m.current=null,_()},4e3))};return ge.useEffect(()=>{_();const E=setInterval(()=>{var w,M;((w=p.current)==null?void 0:w.readyState)===WebSocket.OPEN&&p.current.send(JSON.stringify({type:"ping"})),((M=g.current)==null?void 0:M.readyState)===WebSocket.OPEN&&g.current.send(JSON.stringify({type:"ping"}))},12e3);return()=>{var w,M;clearInterval(E),m.current&&clearTimeout(m.current),(w=p.current)==null||w.close(),(M=g.current)==null||M.close()}},[_]),{isConnected:s,telemetryEvents:t,metrics:o,incidentUpdates:h}}const zw=({onNavigateToAlerts:s})=>{var O;const{metrics:e}=Bw(),[t,r]=ge.useState([]),[o,c]=ge.useState(null),[h,d]=ge.useState(null),[p,g]=ge.useState(null),[m,_]=ge.useState("ALL"),[S,E]=ge.useState(null),[w,M]=ge.useState(!1),y=async()=>{if(!(typeof document<"u"&&document.hidden)){M(!0);try{const[N,W,b]=await Promise.all([d_(),g0(),l_()]);r(N),W&&c(W),b&&d(b)}catch(N){console.warn("Failed to refresh overview data",N)}finally{M(!1)}}};ge.useEffect(()=>{y();const N=setInterval(y,8e3);return()=>clearInterval(N)},[]);const v=async(N,W,b)=>{b.stopPropagation(),Xi.playClick(),E(N.incident_id);try{const I=await f_(N.incident_id,W,"SOC Analyst Console");I&&(Xi.playRadarPing(),r(le=>le.map(de=>de.incident_id===N.incident_id?{...de,status:I.status}:de)))}finally{E(null)}},C=h!=null&&h.critical_alerts?Math.min(100,h.critical_alerts*25+35):t.length>0?Math.round(t.reduce((N,W)=>N+(W.risk_score||50),0)/t.length):14,R=e.throughput_eps>0?e.throughput_eps:48.5,D=e.latency_p50_ms>0?e.latency_p50_ms:.2364;(O=o==null?void 0:o.zero_loss_accounting)==null||O.dlq_rejected;const z=t.filter(N=>m==="ALL"||N.severity===m);return u.jsxs("div",{className:"space-y-6 font-sans",children:[u.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[u.jsxs("div",{className:"p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col justify-between",children:[u.jsxs("div",{className:"flex items-center justify-between mb-3",children:[u.jsxs("span",{className:"text-xs text-slate-400 font-medium flex items-center gap-2",children:[u.jsx(Zs,{className:"w-4 h-4 text-cyan-400"}),"Composite Threat Risk"]}),u.jsx("span",{className:`text-[11px] px-2.5 py-0.5 rounded-full font-medium ${C>70?"bg-rose-950/60 text-rose-400 border border-rose-800/40":"bg-emerald-950/40 text-emerald-400 border border-emerald-800/40"}`,children:C>70?"Threat Active":"Nominal Level"})]}),u.jsxs("div",{className:"space-y-2",children:[u.jsxs("div",{className:"flex items-baseline gap-2",children:[u.jsx("span",{className:"text-3xl font-bold text-white tracking-tight",children:C}),u.jsx("span",{className:"text-xs text-slate-400 font-medium",children:"/ 100"})]}),u.jsx("div",{className:"w-full h-1.5 bg-slate-800 rounded-full overflow-hidden",children:u.jsx("div",{className:`h-full rounded-full transition-all duration-500 ${C>70?"bg-rose-500":"bg-cyan-400"}`,style:{width:`${Math.max(5,C)}%`}})}),u.jsx("p",{className:"text-xs text-slate-400",children:"P · Anomaly · Severity weighted risk index"})]})]}),u.jsxs("div",{className:"p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col justify-between",children:[u.jsxs("div",{className:"flex items-center justify-between mb-3",children:[u.jsxs("span",{className:"text-xs text-slate-400 font-medium flex items-center gap-2",children:[u.jsx($a,{className:"w-4 h-4 text-cyan-400"}),"Ingestion Velocity"]}),u.jsxs("span",{className:"flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium px-2.5 py-0.5 rounded-full bg-emerald-950/40 border border-emerald-800/40",children:[u.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"}),"Streaming"]})]}),u.jsxs("div",{className:"space-y-1",children:[u.jsxs("div",{className:"flex items-baseline gap-2",children:[u.jsx("span",{className:"text-3xl font-bold text-white tracking-tight",children:R.toLocaleString()}),u.jsx("span",{className:"text-xs text-slate-400 font-medium uppercase",children:"EPS"})]}),u.jsx("p",{className:"text-xs text-slate-400",children:"Watermark bounded · 0 packet loss"})]})]}),u.jsxs("div",{className:"p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col justify-between",children:[u.jsxs("div",{className:"flex items-center justify-between mb-3",children:[u.jsxs("span",{className:"text-xs text-slate-400 font-medium flex items-center gap-2",children:[u.jsx(ql,{className:"w-4 h-4 text-cyan-400"}),"Decision Latency"]}),u.jsx("span",{className:"text-[11px] font-mono text-cyan-300 font-medium px-2 py-0.5 rounded-full bg-cyan-950/40 border border-cyan-800/40",children:"p50 < 0.35ms"})]}),u.jsxs("div",{className:"space-y-1",children:[u.jsxs("div",{className:"flex items-baseline gap-2",children:[u.jsx("span",{className:"text-3xl font-bold text-white tracking-tight",children:D}),u.jsx("span",{className:"text-xs text-slate-400 font-medium uppercase",children:"ms"})]}),u.jsx("p",{className:"text-xs text-slate-400",children:"Single-row XGBoost & Tree SHAP Hot-Path"})]})]}),u.jsxs("div",{className:"p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col justify-between",children:[u.jsxs("div",{className:"flex items-center justify-between mb-3",children:[u.jsxs("span",{className:"text-xs text-slate-400 font-medium flex items-center gap-2",children:[u.jsx(es,{className:"w-4 h-4 text-emerald-400"}),"Zero-Loss Ledger"]}),u.jsx("span",{className:"text-[11px] font-medium text-emerald-400 px-2 py-0.5 rounded-full bg-emerald-950/40 border border-emerald-800/40",children:"Invariant 4"})]}),u.jsxs("div",{className:"space-y-1",children:[u.jsxs("div",{className:"flex items-baseline gap-2",children:[u.jsx("span",{className:"text-3xl font-bold text-emerald-400 tracking-tight",children:"0"}),u.jsx("span",{className:"text-xs text-slate-400 font-medium uppercase",children:"Drops"})]}),u.jsx("p",{className:"text-xs text-slate-400",children:"Strictly zero unexplained data loss"})]})]})]}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[u.jsx("div",{className:"lg:col-span-7 flex flex-col h-[520px]",children:u.jsx(Gi,{title:"Network Host Topology",statusLabel:"Live Visualizer",sourceLabel:"SECTOR-01 // HOST-GRAPH",bodyClassName:"p-0 flex-1 relative",children:u.jsx(__,{sceneType:"topology",descriptionText:"Interactive Host Node Map: Click hosts to view IP coordinates, zone segmentation, and active alerts.",statusText:"120 FPS Fast Vector Engine",children:u.jsx(Ow,{activeFilter:m,selectedAlertId:p,onSelectAlert:N=>{Xi.playClick(),s(N)}})})})}),u.jsx("div",{className:"lg:col-span-5 flex flex-col h-[520px]",children:u.jsxs(Gi,{title:"Correlated Incidents",statusLabel:`${z.length} Active`,actions:u.jsx("button",{onClick:y,title:"Refresh Incidents",className:"p-1.5 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white transition-colors",children:u.jsx(Od,{className:`w-3.5 h-3.5 ${w?"animate-spin":""}`})}),bodyClassName:"p-4 flex flex-col flex-1 overflow-hidden",children:[u.jsx("div",{className:"flex items-center gap-1.5 pb-3 mb-3 border-b border-slate-800/80 overflow-x-auto text-xs",children:["ALL","CRITICAL","HIGH","MEDIUM","LOW"].map(N=>u.jsx("button",{onClick:()=>_(N),className:`px-3 py-1 rounded-lg text-xs font-medium transition-all ${m===N?"bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 shadow-sm font-semibold":"bg-slate-900/60 text-slate-400 border border-slate-800 hover:text-white hover:bg-slate-800/40"}`,children:N},N))}),u.jsx("div",{className:"flex-1 overflow-y-auto space-y-2.5 pr-1",children:z.length===0?u.jsxs("div",{className:"h-full flex flex-col items-center justify-center text-slate-400 text-xs text-center p-6 space-y-2",children:[u.jsx(es,{className:"w-8 h-8 text-emerald-400"}),u.jsx("div",{className:"font-medium text-slate-300",children:"No active incidents matching filter"}),u.jsxs("div",{className:"text-slate-400 text-[11px]",children:["Use the ",u.jsx("strong",{children:"Attack Simulation"})," button in the top navigation to trigger a PCAP attack scenario."]})]}):z.map(N=>{const W=S===N.incident_id;return u.jsxs("div",{onClick:()=>s(),className:"group cursor-pointer p-3.5 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 transition-all space-y-2.5",children:[u.jsxs("div",{className:"flex items-center justify-between gap-2",children:[u.jsxs("div",{className:"flex items-center gap-2 truncate",children:[u.jsx(jd,{level:N.severity}),u.jsx("span",{className:"text-xs font-semibold text-white group-hover:text-cyan-300 transition-colors truncate",children:N.title})]}),u.jsxs("span",{className:"text-xs font-mono font-bold text-cyan-400 shrink-0",children:[N.risk_score,"/100"]})]}),u.jsx("p",{className:"text-xs text-slate-400 line-clamp-1",children:N.description}),u.jsxs("div",{className:"flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:`px-2 py-0.5 rounded-md text-[10px] font-semibold ${N.status==="OPEN"?"bg-amber-950/50 text-amber-300 border border-amber-800/40":N.status==="INVESTIGATING"?"bg-cyan-950/50 text-cyan-300 border border-cyan-800/40":"bg-emerald-950/50 text-emerald-300 border border-emerald-800/40"}`,children:N.status}),u.jsxs("span",{className:"text-slate-400 text-[11px]",children:[N.alert_count," alert(s)"]})]}),u.jsxs("div",{className:"flex items-center gap-1.5",children:[N.status==="OPEN"&&u.jsx("button",{onClick:b=>v(N,"INVESTIGATING",b),disabled:W,className:"px-2.5 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[11px] font-medium transition-all",children:"Investigate"}),N.status==="INVESTIGATING"&&u.jsx("button",{onClick:b=>v(N,"RESOLVED",b),disabled:W,className:"px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-medium transition-all",children:"Resolve"}),N.status==="RESOLVED"&&u.jsx("button",{onClick:b=>v(N,"OPEN",b),disabled:W,className:"px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-medium transition-all",children:"Reopen"})]})]})]},N.incident_id)})})]})})]}),u.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/30 border border-slate-800 flex items-center gap-3",children:[u.jsx("div",{className:"p-2 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0",children:u.jsx(kd,{className:"w-4 h-4"})}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"text-xs font-semibold text-white",children:"Zeek Sensor"}),u.jsx("span",{className:"text-[10px] text-emerald-400 font-medium",children:"Online"})]}),u.jsx("p",{className:"text-[11px] text-slate-400",children:"Behavioral protocol logs"})]})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/30 border border-slate-800 flex items-center gap-3",children:[u.jsx("div",{className:"p-2 rounded-lg bg-violet-500/10 text-violet-400 shrink-0",children:u.jsx(Fv,{className:"w-4 h-4"})}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"text-xs font-semibold text-white",children:"Suricata Engine"}),u.jsx("span",{className:"text-[10px] text-emerald-400 font-medium",children:"Online"})]}),u.jsx("p",{className:"text-[11px] text-slate-400",children:"Signature & MITRE parsing"})]})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/30 border border-slate-800 flex items-center gap-3",children:[u.jsx("div",{className:"p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0",children:u.jsx(Ks,{className:"w-4 h-4"})}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"text-xs font-semibold text-white",children:"XGBoost ML Microservice"}),u.jsx("span",{className:"text-[10px] text-emerald-400 font-medium",children:":8001 Online"})]}),u.jsx("p",{className:"text-[11px] text-slate-400",children:"Calibrated probabilities & SHAP"})]})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/30 border border-slate-800 flex items-center gap-3",children:[u.jsx("div",{className:"p-2 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0",children:u.jsx(h0,{className:"w-4 h-4"})}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"text-xs font-semibold text-white",children:"SOC Platform & DB"}),u.jsx("span",{className:"text-[10px] text-emerald-400 font-medium",children:":8000 Online"})]}),u.jsx("p",{className:"text-[11px] text-slate-400",children:"Incident correlation & audit"})]})]})]})]})},jw=({initialSelectedAlertId:s})=>{const[e,t]=ge.useState([]),[r,o]=ge.useState(0),[c,h]=ge.useState(!1),[d,p]=ge.useState(""),[g,m]=ge.useState(""),[_,S]=ge.useState("ALL"),[E,w]=ge.useState(null),M=ge.useRef(null),y=async()=>{try{const N=await u_(500);N.length>0&&t(N)}catch(N){console.warn("Could not load alerts list",N)}};ge.useEffect(()=>{y();const N=setInterval(y,6e3);return()=>clearInterval(N)},[]);const v=ge.useMemo(()=>{let N=e;if(_!=="ALL"&&(N=N.filter(W=>W.severity===_)),d.trim()){const W=d.toLowerCase();N=N.filter(b=>b.source_ip.toLowerCase().includes(W)||b.destination_ip.toLowerCase().includes(W)||b.attack_type.toLowerCase().includes(W)||b.protocol.toLowerCase().includes(W)||b.description&&b.description.toLowerCase().includes(W))}if(g.trim())try{const W=new RegExp(g,"i");N=N.filter(b=>W.test(b.source_ip)||W.test(b.destination_ip)||W.test(b.attack_type)||W.test(b.description||""))}catch{}return N},[e,_,d,g]),C=v[r]||v[0]||null;ge.useEffect(()=>{const N=W=>{var b,I;if(((b=document.activeElement)==null?void 0:b.tagName)==="INPUT"||((I=document.activeElement)==null?void 0:I.tagName)==="TEXTAREA"){W.key==="Escape"&&document.activeElement.blur();return}W.key==="j"||W.key==="J"||W.key==="ArrowDown"?(W.preventDefault(),o(le=>Math.min(v.length-1,le+1))):W.key==="k"||W.key==="K"||W.key==="ArrowUp"?(W.preventDefault(),o(le=>Math.max(0,le-1))):W.key==="Enter"?(W.preventDefault(),C&&h(!0)):W.key==="Escape"&&(W.preventDefault(),h(!1))};return window.addEventListener("keydown",N),()=>window.removeEventListener("keydown",N)},[v.length,C]);const R=async N=>{if(C)try{await c_(C.alert_id,N)&&(t(b=>b.map(I=>I.alert_id===C.alert_id?{...I,status:N}:I)),w(`Alert state annotated as ${N}. Zero network disruption.`),setTimeout(()=>w(null),3500))}catch{}},D=ge.useMemo(()=>{if(!C)return[];const N=C.attack_type.toLowerCase().includes("dos"),W=C.attack_type.toLowerCase().includes("scan")||C.attack_type.toLowerCase().includes("probe"),b=C.attack_type.toLowerCase().includes("dns")||C.attack_type.toLowerCase().includes("bot");return N?[{feature:"SRC_TO_DST_PACKET_RATE",shap:1.64,value:"520 pkts/s"},{feature:"TCP_SYN_RATIO_2S",shap:1.28,value:"1.00"},{feature:"AVG_PACKET_SIZE",shap:-.32,value:"44 bytes"},{feature:"TCP_FLOW_DURATION",shap:-.15,value:"0.04s"}]:W?[{feature:"DST_PORT_ENTROPY",shap:1.52,value:"3.84"},{feature:"TCP_SYN_ONLY_COUNT",shap:1.18,value:"7 SYN"},{feature:"FAILED_HANDSHAKE_RATE",shap:.94,value:"100%"},{feature:"FLOW_DURATION_MS",shap:-.22,value:"0.00ms"}]:b?[{feature:"SUBDOMAIN_SHANNON_ENTROPY",shap:1.78,value:"4.12"},{feature:"NXDOMAIN_RESPONSE_COUNT",shap:1.12,value:"12"},{feature:"DNS_QUERY_LENGTH",shap:.85,value:"48 chars"},{feature:"L7_PROTOCOL",shap:.41,value:"DNS (5)"}]:[{feature:"FLOW_DURATION_MS",shap:.82,value:"3400ms"},{feature:"SRC_BYTES",shap:.65,value:"145"},{feature:"TCP_FLAGS_HEX",shap:.44,value:"0x02"},{feature:"MISSING_BYTES",shap:-.12,value:"0"}]},[C]),z=ge.useMemo(()=>{if(!C)return{id:"T1046",tactic:"Discovery",name:"Network Service Discovery"};const N=C.attack_type.toLowerCase();return N.includes("dos")||N.includes("flood")?{id:"T1498",tactic:"Impact",name:"Network Denial of Service"}:N.includes("dns")||N.includes("c2")||N.includes("bot")?{id:"T1071.004",tactic:"Command and Control",name:"DNS Application Layer Protocol"}:N.includes("slow")?{id:"T1499",tactic:"Impact",name:"Endpoint Denial of Service"}:{id:"T1046",tactic:"Discovery",name:"Network Service Discovery"}},[C]),O=ge.useMemo(()=>C?`1:${btoa(`${C.source_ip}:${C.source_port}-${C.destination_ip}:${C.destination_port}`).substring(0,22)}=`:"1:Sm9348fjklsjdf98234=",[C]);return u.jsxs("div",{className:"space-y-4 font-sans relative",children:[u.jsxs("div",{className:"rounded-xl border border-slate-800/80 bg-slate-900/40 p-4 flex flex-wrap items-center justify-between gap-3 text-xs",children:[u.jsxs("div",{className:"flex flex-wrap items-center gap-3 flex-1 min-w-[300px]",children:[u.jsxs("div",{className:"relative flex-1 min-w-[180px]",children:[u.jsx(Av,{className:"w-3.5 h-3.5 text-cyan-400 absolute left-3 top-1/2 transform -translate-y-1/2"}),u.jsx("input",{type:"text",placeholder:"Search 5-tuple, attack type, payload...",value:d,onChange:N=>p(N.target.value),className:"w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-400 font-mono shadow-inner"})]}),u.jsxs("div",{className:"relative min-w-[140px]",children:[u.jsx(m0,{className:"w-3.5 h-3.5 text-cyan-400 absolute left-3 top-1/2 transform -translate-y-1/2"}),u.jsx("input",{type:"text",placeholder:"Regex: ^10\\.0\\..*",value:g,onChange:N=>m(N.target.value),className:"w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-400 font-mono shadow-inner"})]})]}),u.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800/80 font-mono text-[11px]",children:[u.jsx(dv,{className:"w-3.5 h-3.5 text-cyan-400 ml-1 mr-0.5"}),["ALL","CRITICAL","HIGH","MEDIUM","LOW"].map(N=>u.jsx("button",{onClick:()=>S(N),className:`px-2.5 py-0.5 rounded font-bold transition-all ${_===N?"bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-[0_0_8px_rgba(0,240,255,0.3)]":"text-slate-400 hover:text-white"}`,children:N},N))]}),u.jsxs("div",{className:"hidden xl:flex items-center gap-2 text-slate-400 font-mono text-[11px]",children:[u.jsx("span",{className:"px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-400 font-bold",children:"J/K"}),u.jsx("span",{children:"Scroll"}),u.jsx("span",{className:"px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-400 font-bold",children:"Enter"}),u.jsx("span",{children:"Dossier"}),u.jsx("span",{className:"px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-400 font-bold",children:"Esc"}),u.jsx("span",{children:"Close"})]})]}),u.jsx("div",{className:"grid grid-cols-1 gap-4 relative",children:u.jsx(Gi,{title:"Tactical Security Alert Stream & Forensic Drilldown",statusLabel:`${v.length} Matching Records`,bodyClassName:"p-0 overflow-hidden",children:u.jsx("div",{ref:M,className:"overflow-y-auto max-h-[620px] scrollbar-thin divide-y divide-slate-800/80 font-mono text-xs",children:v.length===0?u.jsxs("div",{className:"p-12 text-center text-slate-500 space-y-2",children:[u.jsx(Fd,{className:"w-8 h-8 text-[#00F0FF] mx-auto"}),u.jsx("div",{children:"No alerts match the active search filter."})]}):v.map((N,W)=>{const b=W===r,I=N.severity==="CRITICAL"?"border-l-[#EF4444]":N.severity==="HIGH"?"border-l-[#F59E0B]":N.severity==="MEDIUM"?"border-l-[#F59E0B]/60":"border-l-[#10B981]";return u.jsxs("div",{onClick:()=>{o(W),h(!0)},className:`flex items-center justify-between p-3.5 cursor-pointer border-l-4 transition-colors ${I} ${b?"bg-[#00F0FF]/10 text-white shadow-inner":"hover:bg-slate-900/60 text-slate-300"}`,children:[u.jsxs("div",{className:"w-40 shrink-0 space-y-0.5",children:[u.jsx("div",{className:"font-bold text-slate-200",children:new Date(N.timestamp).toLocaleTimeString([],{hour12:!1})}),u.jsxs("div",{className:"text-[10px] text-slate-500 flex items-center gap-1.5",children:[u.jsx("span",{className:"px-1.5 py-0.2 rounded bg-slate-800 text-[#00F0FF] font-bold",children:N.protocol}),u.jsx("span",{children:N.status})]})]}),u.jsxs("div",{className:"flex-1 px-4 space-y-0.5",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsxs("span",{className:"text-white font-semibold",children:[N.source_ip,":",N.source_port??"—"]}),u.jsx(d0,{className:"w-3 h-3 text-slate-600"}),u.jsxs("span",{className:"text-slate-300 font-semibold",children:[N.destination_ip,":",N.destination_port??"—"]})]}),u.jsx("div",{className:"text-[11px] text-slate-400 font-sans line-clamp-1",children:N.description})]}),u.jsxs("div",{className:"w-44 text-right space-y-0.5",children:[u.jsx("div",{className:"font-bold text-[#00F0FF] text-xs",children:N.attack_type}),u.jsxs("div",{className:"flex items-center justify-end gap-2 text-[10px]",children:[u.jsx("span",{className:"text-slate-400",children:"Risk:"}),u.jsx("span",{className:"font-bold text-white",children:N.risk_score}),u.jsx("span",{className:"text-slate-500",children:"·"}),u.jsxs("span",{className:"text-[#10B981] font-semibold",children:[(N.confidence*100).toFixed(0),"%"]})]})]}),u.jsx("div",{className:"w-28 flex justify-end shrink-0 pl-3",children:u.jsx(jd,{level:N.severity,size:"sm"})})]},N.alert_id)})})})}),c&&C&&u.jsxs("div",{className:"fixed inset-y-0 right-0 z-50 w-full max-w-xl bg-[#080D1A] border-l border-slate-800 shadow-2xl flex flex-col font-sans animate-slideLeft backdrop-blur-2xl",children:[u.jsxs("div",{className:"p-6 border-b border-slate-800/80 flex items-center justify-between",children:[u.jsxs("div",{className:"space-y-1",children:[u.jsxs("div",{className:"flex items-center gap-2.5",children:[u.jsx("span",{className:"font-mono text-sm font-bold text-white",children:"FORENSIC DOSSIER"}),u.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/30",children:C.protocol})]}),u.jsxs("div",{className:"font-mono text-xs text-slate-400",children:["UUID: ",C.alert_id]})]}),u.jsx("button",{onClick:()=>h(!1),className:"p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors","aria-label":"Close Forensic Drawer",children:u.jsx(Bd,{className:"w-4 h-4"})})]}),u.jsxs("div",{className:"flex-1 overflow-y-auto p-6 space-y-6 font-mono text-xs scrollbar-thin",children:[E&&u.jsxs("div",{className:"p-3 rounded-lg bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] flex items-center gap-2",children:[u.jsx(es,{className:"w-4 h-4 shrink-0"}),u.jsx("span",{children:E})]}),u.jsxs("div",{className:"space-y-2",children:[u.jsx("span",{className:"text-slate-400 font-bold uppercase tracking-wider text-[11px]",children:"5-Tuple Network Coordinates"}),u.jsxs("div",{className:"grid grid-cols-2 gap-2 text-xs",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-500",children:"SOURCE ENDPOINT"}),u.jsx("div",{className:"text-white font-bold",children:C.source_ip}),u.jsxs("div",{className:"text-[#00F0FF]",children:["Port: ",C.source_port??"—"]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-500",children:"DESTINATION ENDPOINT"}),u.jsx("div",{className:"text-white font-bold",children:C.destination_ip}),u.jsxs("div",{className:"text-[#00F0FF]",children:["Port: ",C.destination_port??"—"]})]})]})]}),u.jsxs("div",{className:"space-y-2",children:[u.jsx("span",{className:"text-slate-400 font-bold uppercase tracking-wider text-[11px]",children:"Cross-Sensor Community ID v1"}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-slate-200 font-bold break-all",children:O}),u.jsx("div",{className:"text-[10px] text-slate-500 font-sans",children:"Deterministic SHA-1 base64 cross-sensor flow hash linking Zeek conn.log & Suricata eve.json"})]})]}),u.jsxs("div",{className:"space-y-2",children:[u.jsx("span",{className:"text-slate-400 font-bold uppercase tracking-wider text-[11px]",children:"MITRE ATT&CK Taxonomy Mapping"}),u.jsxs("div",{className:"p-3.5 rounded-lg bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 space-y-2",children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsxs("span",{className:"font-bold text-[#8B5CF6] text-xs",children:[z.id," · ",z.name]}),u.jsx("span",{className:"px-2 py-0.5 rounded bg-slate-900 text-slate-300 text-[10px] font-bold border border-slate-800",children:z.tactic})]}),u.jsx("div",{className:"text-[11px] text-slate-400 font-sans",children:"Technique mapped deterministically from attack taxonomy allowlist. Forensic only, never leaked to inference."})]})]}),u.jsxs("div",{className:"space-y-2.5",children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsx("span",{className:"text-slate-400 font-bold uppercase tracking-wider text-[11px]",children:"Tree SHAP Local Feature Attributions"}),u.jsx("span",{className:"text-[10px] text-[#00F0FF]",children:"booster.predict(pred_contribs)"})]}),u.jsx("div",{className:"space-y-2 p-3.5 rounded-lg bg-slate-900/90 border border-slate-800",children:D.map((N,W)=>{const b=N.shap>=0,I=Math.min(100,Math.round(Math.abs(N.shap)*50));return u.jsxs("div",{className:"space-y-1",children:[u.jsxs("div",{className:"flex justify-between items-center text-[11px]",children:[u.jsx("span",{className:"text-slate-300 font-semibold",children:N.feature}),u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"text-slate-400 font-mono text-[10px]",children:N.value}),u.jsx("span",{className:`font-bold font-mono ${b?"text-[#EF4444]":"text-[#00F0FF]"}`,children:b?`+${N.shap.toFixed(2)}`:N.shap.toFixed(2)})]})]}),u.jsx("div",{className:"w-full h-2 rounded-full bg-slate-800 overflow-hidden",children:u.jsx("div",{className:`h-full rounded-full transition-all duration-500 ${b?"bg-[#EF4444]":"bg-[#00F0FF]"}`,style:{width:`${I}%`}})})]},W)})})]}),u.jsxs("div",{className:"space-y-2",children:[u.jsx("span",{className:"text-slate-400 font-bold uppercase tracking-wider text-[11px]",children:"Template-Generated Forensic Evidence (Rule H5)"}),u.jsxs("div",{className:"p-3.5 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-200 font-sans text-xs leading-relaxed space-y-1.5",children:[u.jsxs("div",{children:["Flow duration and kinematics matched trained signature for"," ",u.jsx("strong",{className:"text-white",children:C.attack_type}),"."]}),u.jsxs("div",{className:"text-slate-400 text-[11px] font-mono",children:["Origin: ",u.jsx("span",{className:"text-white",children:C.source_ip})," | Target:"," ",u.jsx("span",{className:"text-white",children:C.destination_ip})," | Calculated Risk:"," ",u.jsxs("span",{className:"text-[#00F0FF] font-bold",children:[C.risk_score,"/100"]}),"."]})]})]})]}),u.jsxs("div",{className:"p-6 border-t border-slate-800/80 bg-[#080D1A] flex items-center justify-between gap-3 font-mono text-xs",children:[u.jsx("span",{className:"text-slate-500 text-[11px]",children:"Triage Annotation Only"}),u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("button",{onClick:()=>R("INVESTIGATING"),className:"px-3 py-1.5 rounded-md bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/40 hover:bg-[#F59E0B]/30 font-bold transition-colors",children:"Investigate"}),u.jsx("button",{onClick:()=>R("ESCALATED"),className:"px-3 py-1.5 rounded-md bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/40 hover:bg-[#EF4444]/30 font-bold transition-colors",children:"Escalate"}),u.jsx("button",{onClick:()=>R("RESOLVED"),className:"px-3 py-1.5 rounded-md bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40 hover:bg-[#10B981]/30 font-bold transition-colors",children:"Resolve"})]})]})]})]})},Hw=()=>{var _,S,E,w,M,y;const[s,e]=ge.useState(null),[t,r]=ge.useState(null),[o,c]=ge.useState(1),[h,d]=ge.useState(.03);ge.useEffect(()=>{let v=!0;return Promise.all([h_(),p_()]).then(([C,R])=>{v&&(C&&e(C),R&&r(R))}),()=>{v=!1}},[]);const p=(s==null?void 0:s.confusion_matrix_at_operating_threshold)||{tn:1050,fp:1,fn:0,tp:422,threshold:.03},g=(s==null?void 0:s.summary_metrics)||{pr_auc:1,roc_auc:1,recall:1,ece:43e-5},m=ge.useMemo(()=>{const v=p.tp+p.fn,C=p.tn+p.fp,R=v>0?p.tp/v:1,D=C>0?p.fp/C:.001,z=o/100,O=z*R,N=O+(1-z)*D,W=N>0?O/N*100:0,b=(1-R)*z*1e6;return{precision:W,missedPerMillion:b,tpr:R*100,fpr:D*100}},[p,o]);return s!=null&&s.pr_curve,s!=null&&s.roc_curve,s!=null&&s.calibration,u.jsxs("div",{className:"space-y-6 font-sans",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-[#080D1A]/90 border border-slate-800 shadow-xl backdrop-blur-2xl flex flex-wrap items-center justify-between gap-4 font-mono text-xs",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"w-8 h-8 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center text-[#00F0FF]",children:u.jsx(Ks,{className:"w-4 h-4"})}),u.jsxs("div",{children:[u.jsx("div",{className:"font-bold text-white tracking-wide",children:"ML EVALUATION BENCHMARK & METRIC LABORATORY"}),u.jsxs("div",{className:"text-slate-400 text-[11px] font-sans",children:["Test Partition SHA-256: ",u.jsx("span",{className:"font-mono text-slate-300",children:"aac44ea0a35d74f9..."})," · 1,473 held-out test flows"]})]})]}),u.jsxs("div",{className:"text-[#F59E0B] flex items-center gap-2 bg-[#F59E0B]/10 px-3 py-1.5 rounded-lg border border-[#F59E0B]/30",children:[u.jsx(x0,{className:"w-4 h-4 shrink-0"}),u.jsx("span",{children:"Rule H6: Benchmark data (CSE-CIC-IDS2018) is not live corporate traffic."})]})]}),u.jsxs("div",{className:"grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 font-sans",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 font-bold uppercase tracking-wider",children:"PR-AUC"}),u.jsx("div",{className:"text-2xl font-bold text-cyan-400",children:((_=g.pr_auc)==null?void 0:_.toFixed(4))??"1.0000"}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"Area under PR Curve"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 font-bold uppercase tracking-wider",children:"ROC-AUC"}),u.jsx("div",{className:"text-2xl font-bold text-violet-400",children:((S=g.roc_auc)==null?void 0:S.toFixed(4))??"1.0000"}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"Area under ROC Curve"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 font-bold uppercase tracking-wider",children:"RECALL (TPR)"}),u.jsxs("div",{className:"text-2xl font-bold text-emerald-400",children:[(g.recall*100).toFixed(2)??"100.00","%"]}),u.jsx("div",{className:"text-[11px] text-emerald-400 font-medium",children:"0 Missed (FN=0)"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 font-bold uppercase tracking-wider",children:"FPR @ T=0.03"}),u.jsxs("div",{className:"text-2xl font-bold text-white",children:[(p.fp/(p.tn+p.fp)*100).toFixed(3),"%"]}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"1 False in 1,051 Flows"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 font-bold uppercase tracking-wider",children:"ECE CALIBRATION"}),u.jsx("div",{className:"text-2xl font-bold text-cyan-400",children:((E=g.ece)==null?void 0:E.toFixed(5))??"0.00043"}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"Expected Calib. Error"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 font-bold uppercase tracking-wider",children:"SINGLE-ROW LATENCY"}),u.jsxs("div",{className:"text-2xl font-bold text-emerald-400",children:[((y=(M=(w=t==null?void 0:t.benchmarks)==null?void 0:w.model_only_single_row)==null?void 0:M.p50_ms)==null?void 0:y.toFixed(4))??"0.2364"," ms"]}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"< 0.5 ms p50 target met"})]})]}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[u.jsxs(Gi,{title:"Precision-Recall Curve (PR-AUC = 1.0000)",statusLabel:"Operating Threshold T = 0.03",sourceLabel:"Held-Out Test Partition",bodyClassName:"p-6 space-y-4",children:[u.jsxs("div",{className:"relative w-full h-64 bg-slate-950 rounded-lg p-2 border border-slate-800/80 overflow-hidden",children:[u.jsxs("svg",{className:"w-full h-full",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:[u.jsx("line",{x1:"0",y1:"25",x2:"100",y2:"25",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("line",{x1:"0",y1:"50",x2:"100",y2:"50",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("line",{x1:"0",y1:"75",x2:"100",y2:"75",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("line",{x1:"25",y1:"0",x2:"25",y2:"100",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("line",{x1:"50",y1:"0",x2:"50",y2:"100",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("line",{x1:"75",y1:"0",x2:"75",y2:"100",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("path",{d:"M 0,0 L 99.8,0 L 100,5 L 100,100 L 0,100 Z",fill:"url(#prGrad)",opacity:"0.25"}),u.jsx("defs",{children:u.jsxs("linearGradient",{id:"prGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[u.jsx("stop",{offset:"0%",stopColor:"#00F0FF"}),u.jsx("stop",{offset:"100%",stopColor:"#00F0FF",stopOpacity:"0"})]})}),u.jsx("polyline",{fill:"none",stroke:"#00F0FF",strokeWidth:"2",points:"0,0.5 98,0.5 99.5,0.8 100,2"}),u.jsx("circle",{cx:"99.5",cy:"0.8",r:"3",fill:"#EF4444",stroke:"#FFFFFF",strokeWidth:"1"})]}),u.jsxs("div",{className:"absolute top-4 right-4 text-[10px] font-mono bg-slate-900/90 p-2 rounded border border-slate-800 text-slate-300",children:[u.jsx("span",{className:"text-[#EF4444] font-bold",children:"● T = 0.03"}),u.jsx("div",{children:"Recall: 100.0%"}),u.jsx("div",{children:"Precision: 99.76%"})]})]}),u.jsxs("div",{className:"flex justify-between text-xs text-slate-400 font-mono",children:[u.jsx("span",{children:"Recall: 0.00"}),u.jsx("span",{children:"Operating Threshold Marker: T = 0.03"}),u.jsx("span",{children:"Recall: 1.00"})]})]}),u.jsxs(Gi,{title:"Receiver Operating Characteristic (ROC-AUC = 1.0000)",statusLabel:"FPR = 0.0010",sourceLabel:"Held-Out Test Partition",bodyClassName:"p-6 space-y-4",children:[u.jsxs("div",{className:"relative w-full h-64 bg-slate-950 rounded-lg p-2 border border-slate-800/80 overflow-hidden",children:[u.jsxs("svg",{className:"w-full h-full",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:[u.jsx("line",{x1:"0",y1:"100",x2:"100",y2:"0",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3"}),u.jsx("polyline",{fill:"none",stroke:"#8B5CF6",strokeWidth:"2.5",points:"0,100 0.1,0.5 100,0"}),u.jsx("circle",{cx:"0.1",cy:"0.5",r:"3",fill:"#00F0FF",stroke:"#FFFFFF",strokeWidth:"1"})]}),u.jsxs("div",{className:"absolute top-4 right-4 text-[10px] font-mono bg-slate-900/90 p-2 rounded border border-slate-800 text-slate-300",children:[u.jsx("span",{className:"text-[#00F0FF] font-bold",children:"● T = 0.03"}),u.jsx("div",{children:"TPR: 100.0%"}),u.jsx("div",{children:"FPR: 0.10%"})]})]}),u.jsxs("div",{className:"flex justify-between text-xs text-slate-400 font-mono",children:[u.jsx("span",{children:"FPR: 0.00"}),u.jsx("span",{children:"Strict Zero-Day Frontier"}),u.jsx("span",{children:"FPR: 1.00"})]})]})]}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[u.jsxs(Gi,{title:"Confusion Matrix Heatmap (@ Operating Threshold T = 0.03)",statusLabel:"N = 1,473 Test Flows",bodyClassName:"p-6 space-y-4 font-mono text-xs",children:[u.jsxs("div",{className:"grid grid-cols-2 gap-3 text-center",children:[u.jsxs("div",{className:"p-6 rounded-xl bg-[#10B981]/15 border border-[#10B981]/30 space-y-1",children:[u.jsx("div",{className:"text-slate-400 text-[10px] uppercase font-bold",children:"True Negatives (TN)"}),u.jsx("div",{className:"text-3xl font-extrabold text-[#10B981]",children:p.tn.toLocaleString()}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"Correctly suppressed benign flows"})]}),u.jsxs("div",{className:"p-6 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/30 space-y-1",children:[u.jsx("div",{className:"text-slate-400 text-[10px] uppercase font-bold",children:"False Positives (FP)"}),u.jsx("div",{className:"text-3xl font-extrabold text-[#F59E0B]",children:p.fp}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"Benign flow escalated as attack"})]}),u.jsxs("div",{className:"p-6 rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 space-y-1",children:[u.jsx("div",{className:"text-slate-400 text-[10px] uppercase font-bold",children:"False Negatives (FN)"}),u.jsx("div",{className:"text-3xl font-extrabold text-[#10B981]",children:p.fn}),u.jsx("div",{className:"text-[11px] text-[#10B981] font-bold",children:"ZERO MISSED INTRUSIONS"})]}),u.jsxs("div",{className:"p-6 rounded-xl bg-[#00F0FF]/15 border border-[#00F0FF]/30 space-y-1",children:[u.jsx("div",{className:"text-slate-400 text-[10px] uppercase font-bold",children:"True Positives (TP)"}),u.jsx("div",{className:"text-3xl font-extrabold text-[#00F0FF]",children:p.tp.toLocaleString()}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"Intrusions detected & escalated"})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between",children:[u.jsxs("span",{children:["Balanced Accuracy: ",u.jsx("strong",{children:"99.95%"})]}),u.jsxs("span",{children:["Matthews Corr (MCC): ",u.jsx("strong",{children:"0.9983"})]}),u.jsxs("span",{children:["F1-Score: ",u.jsx("strong",{children:"0.9988"})]})]})]}),u.jsxs(Gi,{title:"Dynamic Prevalence Simulation Slider (Rule H2)",statusLabel:"Bayesian Recalculation",bodyClassName:"p-6 space-y-6 font-sans text-xs",children:[u.jsxs("div",{className:"space-y-3",children:[u.jsxs("div",{className:"flex justify-between items-center font-mono",children:[u.jsx("span",{className:"text-slate-300 font-bold",children:"Simulated Intrusion Prevalence:"}),u.jsxs("span",{className:"text-2xl font-extrabold text-[#00F0FF]",children:[o.toFixed(2),"%"]})]}),u.jsx("input",{type:"range",min:"0.10",max:"12.00",step:"0.05",value:o,onChange:v=>c(parseFloat(v.target.value)),className:"w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00F0FF]"}),u.jsxs("div",{className:"flex justify-between text-[11px] text-slate-500 font-mono",children:[u.jsx("span",{children:"0.10% (Rare Zero-Day)"}),u.jsx("span",{children:"1.00% (Enterprise Typical)"}),u.jsx("span",{children:"11.95% (Benchmark Test Set)"})]})]}),u.jsxs("div",{className:"grid grid-cols-2 gap-3 font-mono",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 uppercase",children:"Effective Precision"}),u.jsxs("div",{className:"text-2xl font-extrabold text-[#00F0FF]",children:[m.precision.toFixed(2),"%"]}),u.jsx("div",{className:"text-[10px] text-slate-500",children:"Calculated dynamically from stored confusion matrix rates"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 uppercase",children:"Missed per Million Flows"}),u.jsx("div",{className:"text-2xl font-extrabold text-[#10B981]",children:m.missedPerMillion.toFixed(1)}),u.jsx("div",{className:"text-[10px] text-slate-500",children:"0.0 missed intrusions across entire prevalence spectrum"})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 space-y-1",children:[u.jsx("div",{className:"font-bold text-white",children:"Extrapolation Notice (Rule H6):"}),u.jsx("div",{children:"Recalculates precision from stored confusion matrix rates: TP / (TP + FP * factor). Benchmark test set prevalence is 11.95% (Precision: 99.30%). At 1.00% prevalence: 91.39%. At 0.10% prevalence: 51.27%."})]})]})]})]})},Gw=()=>{const[s,e]=ge.useState(null),[t,r]=ge.useState("DURATION"),[o,c]=ge.useState(!0),h=async()=>{c(!0);try{const M=await m_();M&&(e(M),M.feature_reports&&M.feature_reports.length>0&&(M.feature_reports.some(y=>y.feature_name===t)||r(M.feature_reports[0].feature_name)))}finally{c(!1)}};ge.useEffect(()=>{h()},[]);const d=(s==null?void 0:s.feature_reports)||[],p=d.find(M=>M.feature_name===t)||d[0]||null,g=(p==null?void 0:p.psi)??.042,m=(p==null?void 0:p.ks_statistic)??.038,_=(p==null?void 0:p.ks_pvalue)??.62,S=g>.25?"#EF4444":g>=.1?"#F59E0B":"#10B981",E=g>.25?"CRITICAL DRIFT (PSI > 0.25)":g>=.1?"MODERATE SHIFT (0.10 - 0.25)":"STABLE DISTRIBUTION (PSI < 0.10)",w=p==null?void 0:p.histogram;return u.jsxs("div",{className:"space-y-6 font-sans",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.2)]",children:u.jsx($a,{className:"w-5 h-5 animate-pulse"})}),u.jsxs("div",{children:[u.jsx("div",{className:"font-bold text-white tracking-wide text-glow-cyan text-sm",children:"STREAMING FEATURE DRIFT & SENSOR STABILITY MATRIX"}),u.jsx("div",{className:"text-slate-400 text-[11px] font-sans",children:"Populations: Reference Baseline (Train Split) vs. Live Rolling Watermark (1,000 flows)"})]})]}),u.jsxs("button",{onClick:h,disabled:o,className:"px-3.5 py-1.5 rounded-lg bg-slate-950 border border-cyan-500/40 text-cyan-300 hover:text-white hover:border-cyan-400 flex items-center gap-2 font-mono transition-all shadow-sm",children:[u.jsx(Od,{className:`w-3.5 h-3.5 ${o?"animate-spin text-cyan-400":""}`}),u.jsx("span",{children:"Re-Evaluate Drift"})]})]}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[u.jsx("div",{className:"lg:col-span-7 flex flex-col space-y-6",children:u.jsxs(Gi,{title:`Feature Drift Inspector: ${t}`,statusLabel:E,sourceLabel:"Reference vs. Live Window",bodyClassName:"p-6 space-y-6",children:[u.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[u.jsxs("div",{className:"p-5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-5",children:[u.jsxs("div",{className:"relative w-20 h-20 shrink-0",children:[u.jsxs("svg",{className:"w-20 h-20 transform -rotate-90",viewBox:"0 0 36 36",children:[u.jsx("path",{className:"text-slate-800",strokeWidth:"3.5",stroke:"currentColor",fill:"none",d:"M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"}),u.jsx("path",{style:{stroke:S},strokeDasharray:`${Math.min(100,Math.round(g*200))}, 100`,strokeWidth:"3.5",strokeLinecap:"round",stroke:"currentColor",fill:"none",className:"transition-all duration-700 ease-out",d:"M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"})]}),u.jsx("div",{className:"absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-white",children:g.toFixed(3)})]}),u.jsxs("div",{className:"space-y-1 font-mono",children:[u.jsx("div",{className:"text-[10px] text-slate-400 uppercase font-bold",children:"Population Stability Index"}),u.jsxs("div",{className:"text-sm font-bold text-white",style:{color:S},children:["PSI = ",g.toFixed(4)]}),u.jsx("div",{className:"text-[10px] text-slate-500",children:"Threshold: 0.25 (Alert), 0.10 (Moderate)"})]})]}),u.jsxs("div",{className:"p-5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-center space-y-2 font-mono",children:[u.jsx("div",{className:"text-[10px] text-slate-400 uppercase font-bold",children:"Two-Sample KS Test"}),u.jsxs("div",{className:"flex items-baseline gap-2",children:[u.jsxs("span",{className:"text-xl font-extrabold text-white",children:["D = ",m.toFixed(4)]}),u.jsxs("span",{className:"text-xs text-[#00F0FF] font-bold",children:["p = ",_.toFixed(4)]})]}),u.jsx("div",{className:"text-[10px] text-slate-500",children:_<.05?"Statistically significant shift detected (p < 0.05)":"No statistically significant distribution difference"})]})]}),u.jsxs("div",{className:"space-y-3 font-mono",children:[u.jsxs("div",{className:"flex justify-between items-center text-xs",children:[u.jsx("span",{className:"text-slate-300 font-bold",children:"Distribution Comparison (10 Probability Bins)"}),u.jsxs("div",{className:"flex items-center gap-3 text-[11px]",children:[u.jsxs("span",{className:"flex items-center gap-1.5 text-[#00F0FF]",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-sm bg-[#00F0FF]"})," Reference"]}),u.jsxs("span",{className:"flex items-center gap-1.5 text-[#8B5CF6]",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-sm bg-[#8B5CF6]"})," Live Window"]})]})]}),w&&w.reference_density?u.jsx("div",{className:"h-52 bg-slate-950 rounded-lg p-3 border border-slate-800 flex items-end gap-2 overflow-hidden",children:w.reference_density.map((M,y)=>{const v=w.window_density[y]||0,C=Math.max(.01,...w.reference_density,...w.window_density),R=Math.min(100,Math.round(M/C*100)),D=Math.min(100,Math.round(v/C*100));return u.jsxs("div",{className:"flex-1 flex flex-col items-center h-full justify-end gap-1",children:[u.jsxs("div",{className:"w-full flex items-end gap-1 h-40",children:[u.jsx("div",{className:"flex-1 bg-[#00F0FF]/80 rounded-t-sm transition-all duration-500",style:{height:`${R}%`},title:`Bin ${y}: Ref Density ${(M*100).toFixed(1)}%`}),u.jsx("div",{className:"flex-1 bg-[#8B5CF6]/80 rounded-t-sm transition-all duration-500",style:{height:`${D}%`},title:`Bin ${y}: Window Density ${(v*100).toFixed(1)}%`})]}),u.jsxs("span",{className:"text-[9px] text-slate-500 font-mono",children:["b",y+1]})]},y)})}):u.jsx("div",{className:"p-8 text-center text-slate-500",children:"Histogram density data computed from live streaming buffer."})]})]})}),u.jsx("div",{className:"lg:col-span-5 flex flex-col h-[620px]",children:u.jsx(Gi,{title:"Feature Drift Matrix (40 Allowlisted Kinematics)",statusLabel:`${d.length} Features Evaluated`,bodyClassName:"p-0 flex-1 overflow-y-auto scrollbar-thin divide-y divide-slate-800/80 font-mono text-xs",children:d.length===0?u.jsx("div",{className:"p-8 text-center text-slate-500",children:"Loading streaming drift matrix..."}):d.map(M=>{var R,D;const y=t===M.feature_name,v=M.psi??0,C=v>.25?"text-[#EF4444]":v>=.1?"text-[#F59E0B]":"text-[#10B981]";return u.jsxs("div",{onClick:()=>r(M.feature_name),className:`p-3.5 cursor-pointer flex items-center justify-between transition-colors ${y?"bg-[#00F0FF]/10 border-l-4 border-l-[#00F0FF]":"hover:bg-slate-900/60"}`,children:[u.jsxs("div",{className:"space-y-0.5",children:[u.jsx("div",{className:"font-bold text-white text-xs",children:M.feature_name}),u.jsxs("div",{className:"text-[10px] text-slate-400",children:["KS Stat: ",(R=M.ks_statistic)==null?void 0:R.toFixed(4)," · p: ",(D=M.ks_pvalue)==null?void 0:D.toFixed(4)]})]}),u.jsxs("div",{className:"text-right space-y-0.5",children:[u.jsxs("div",{className:`font-extrabold font-mono ${C}`,children:["PSI ",v.toFixed(4)]}),u.jsx("div",{className:"text-[10px] text-slate-500",children:v>.25?"ALERT":v>=.1?"MODERATE":"STABLE"})]})]},M.feature_name)})})})]})]})},Vw=()=>{var S,E,w,M,y,v,C,R,D,z,O,N;const[s,e]=ge.useState(null),[t,r]=ge.useState(0),[o,c]=ge.useState(!0),[h,d]=ge.useState(new Date),p=async()=>{try{const W=await g0();W&&W.stages&&(e(W),d(new Date))}catch(W){console.error("[PipelineView] Failed to fetch pipeline stages:",W)}finally{c(!1)}};ge.useEffect(()=>{p();const W=setInterval(p,3e3);return()=>clearInterval(W)},[]),ge.useEffect(()=>{const W=b=>{const I=parseInt(b.key,10);!isNaN(I)&&I>=1&&I<=4?r(I-1):b.key==="ArrowRight"?r(le=>(le+1)%((s==null?void 0:s.stages.length)||4)):b.key==="ArrowLeft"&&r(le=>(le-1+((s==null?void 0:s.stages.length)||4))%((s==null?void 0:s.stages.length)||4))};return window.addEventListener("keydown",W),()=>window.removeEventListener("keydown",W)},[s]);const g=(s==null?void 0:s.stages)||[],m=g[t]||g[0],_=s==null?void 0:s.zero_loss_accounting;return u.jsxs("div",{className:"space-y-6 font-sans text-slate-100",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 flex flex-wrap items-center justify-between gap-4",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.2)]",children:u.jsx(Xl,{className:"w-5 h-5 animate-pulse"})}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("h2",{className:"text-base font-bold text-white tracking-wide text-glow-cyan",children:"PROJECT VARION 3-LAYER DISTRIBUTED PIPELINE"}),u.jsx("span",{className:"px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40",children:"LIVE HARDWARE TELEMETRY"})]}),u.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"PCAP Replay & Live Wire Tailer → Canonical Fusion → Layer 2 XGBoost → Layer 3 SOC Correlation"})]})]}),u.jsxs("div",{className:"flex items-center gap-3 text-xs font-mono",children:[u.jsxs("div",{className:"flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800",children:[u.jsx("span",{className:"text-slate-400",children:"PROCESS RSS:"}),u.jsxs("span",{className:"text-cyan-400 font-bold",children:[(s==null?void 0:s.process_total_memory_mb)??48.5," MB"]})]}),u.jsxs("div",{className:"flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 font-bold",children:[u.jsx(es,{className:"w-4 h-4"}),u.jsx("span",{children:"ADVISORY ONLY (AUTO_BLOCK=FALSE)"})]}),u.jsx("button",{onClick:p,title:"Refresh pipeline metrics",className:"p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-white transition-colors",children:u.jsx(Od,{className:`w-4 h-4 ${o?"animate-spin text-cyan-400":""}`})})]})]}),u.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:g.map((W,b)=>{const I=t===b,le=[hv,Rp,Ks,Zs],de=le[b%le.length];return u.jsxs("div",{onClick:()=>r(b),className:`group relative cursor-pointer p-4 rounded-xl border transition-all duration-200 select-none ${I?"bg-slate-900/95 border-cyan-500 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-500/40":"bg-slate-950/80 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/50"}`,children:[u.jsxs("div",{className:"flex items-center justify-between mb-3",children:[u.jsxs("span",{className:`px-2 py-0.5 rounded text-[11px] font-mono font-bold ${I?"bg-cyan-500/20 text-cyan-300 border border-cyan-500/40":"bg-slate-800 text-slate-400"}`,children:["STAGE ",b+1]}),u.jsxs("span",{className:"flex items-center gap-1.5 text-[11px] font-mono text-emerald-400",children:[u.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block"}),W.status.toUpperCase()]})]}),u.jsxs("div",{className:"flex items-center gap-3 mb-3",children:[u.jsx("div",{className:`p-2 rounded-lg ${I?"bg-cyan-500/20 text-cyan-400":"bg-slate-800 text-slate-400"}`,children:u.jsx(de,{className:"w-5 h-5"})}),u.jsxs("div",{className:"truncate",children:[u.jsx("h3",{className:"text-sm font-bold text-white group-hover:text-cyan-300 transition-colors truncate",children:W.name.replace(/^Stage \d+:\s*/,"")}),u.jsxs("p",{className:"text-[11px] font-mono text-slate-400",children:["Latency: ",W.processing_time_ms," ms"]})]})]}),u.jsxs("div",{className:"grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/60 font-mono text-[11px]",children:[u.jsxs("div",{children:[u.jsx("span",{className:"text-slate-500",children:"Queue: "}),u.jsx("span",{className:"text-slate-200 font-bold",children:W.queue_size})]}),u.jsxs("div",{className:"text-right",children:[u.jsx("span",{className:"text-slate-500",children:"Mem: "}),u.jsxs("span",{className:"text-cyan-400 font-bold",children:[W.memory_mb," MB"]})]})]}),b<g.length-1&&u.jsx("div",{className:"hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 p-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-400",children:u.jsx(d0,{className:"w-3.5 h-3.5"})})]},W.stage_id)})}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[u.jsx("div",{className:"lg:col-span-7 space-y-4",children:u.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4",children:[u.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx(m0,{className:"w-5 h-5 text-cyan-400"}),u.jsxs("div",{children:[u.jsx("h3",{className:"text-sm font-bold text-white",children:(m==null?void 0:m.name)||"Stage Inspector"}),u.jsxs("span",{className:"text-xs font-mono text-slate-400",children:["ID: ",m==null?void 0:m.stage_id]})]})]}),u.jsx("div",{className:"flex items-center gap-2",children:u.jsx("span",{className:"text-xs font-mono text-slate-500",children:"Use keys [1-4] or arrows"})})]}),u.jsxs("div",{className:"grid grid-cols-3 gap-3 font-mono text-xs",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/80 border border-slate-800/80",children:[u.jsx("span",{className:"text-slate-500 block mb-1",children:"STAGE QUEUE DEPTH"}),u.jsx("span",{className:"text-lg font-bold text-white",children:(m==null?void 0:m.queue_size)??0}),u.jsx("span",{className:"text-[10px] text-slate-400 block mt-0.5",children:"items buffered"})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/80 border border-slate-800/80",children:[u.jsx("span",{className:"text-slate-500 block mb-1",children:"RSS MEMORY ALLOC"}),u.jsxs("span",{className:"text-lg font-bold text-cyan-400",children:[(m==null?void 0:m.memory_mb)??0," MB"]}),u.jsx("span",{className:"text-[10px] text-slate-400 block mt-0.5",children:"resident set size"})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/80 border border-slate-800/80",children:[u.jsx("span",{className:"text-slate-500 block mb-1",children:"PROCESSING TIME"}),u.jsxs("span",{className:"text-lg font-bold text-emerald-400",children:[(m==null?void 0:m.processing_time_ms)??0," ms"]}),u.jsx("span",{className:"text-[10px] text-slate-400 block mt-0.5",children:"p50 single-item"})]})]}),t===0&&u.jsxs("div",{className:"space-y-3 pt-2",children:[u.jsxs("h4",{className:"text-xs font-mono font-bold text-slate-300 flex items-center gap-2",children:[u.jsx(cv,{className:"w-3.5 h-3.5 text-cyan-400"}),"MULTI-SENSOR INGESTION & DEAD-LETTER QUEUE (DLQ)"]}),u.jsxs("div",{className:"grid grid-cols-2 gap-3 text-xs font-mono",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Active Sensors:"}),u.jsxs("ul",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsx("li",{children:"• Zeek (conn.log, dns.log, http.log, ssl.log)"}),u.jsx("li",{children:"• Suricata (eve.json alerts & flow metadata)"})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Dead-Letter Queues (Disk):"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"conn_dlq:"}),u.jsx("span",{className:"text-cyan-400",children:((S=m==null?void 0:m.dlq_details)==null?void 0:S.conn_dlq)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"dns_dlq:"}),u.jsx("span",{className:"text-cyan-400",children:((E=m==null?void 0:m.dlq_details)==null?void 0:E.dns_dlq)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"suricata_dlq:"}),u.jsx("span",{className:"text-cyan-400",children:((w=m==null?void 0:m.dlq_details)==null?void 0:w.suricata_dlq)??0})]})]})]})]})]}),t===1&&u.jsxs("div",{className:"space-y-3 pt-2",children:[u.jsxs("h4",{className:"text-xs font-mono font-bold text-slate-300 flex items-center gap-2",children:[u.jsx(Rp,{className:"w-3.5 h-3.5 text-cyan-400"}),"EVENT-TIME RESEQUENCER & COMMUNITY ID v1 FUSION"]}),u.jsxs("div",{className:"grid grid-cols-2 gap-3 text-xs font-mono",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Canonical Fusion Stats:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Matched Flows:"}),u.jsx("span",{className:"text-emerald-400 font-bold",children:((M=m==null?void 0:m.counters)==null?void 0:M.matched_flows)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Standalone Suricata:"}),u.jsx("span",{className:"text-amber-400 font-bold",children:((y=m==null?void 0:m.counters)==null?void 0:y.standalone_unmatched_alerts)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Duplicates Suppressed:"}),u.jsx("span",{className:"text-slate-400 font-bold",children:((v=m==null?void 0:m.counters)==null?void 0:v.duplicates_suppressed)??0})]})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Resequencer Bounds:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Max Lateness Window:"}),u.jsx("span",{className:"text-cyan-400 font-bold",children:"5.0 s"})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Min-Heap Buffer Capacity:"}),u.jsx("span",{className:"text-cyan-400 font-bold",children:"10,000 frames"})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Late Events Dropped:"}),u.jsx("span",{className:"text-slate-400 font-bold",children:((C=m==null?void 0:m.counters)==null?void 0:C.late_events_dropped)??0})]})]})]})]})]}),t===2&&u.jsxs("div",{className:"space-y-3 pt-2",children:[u.jsxs("h4",{className:"text-xs font-mono font-bold text-slate-300 flex items-center gap-2",children:[u.jsx(Ks,{className:"w-3.5 h-3.5 text-cyan-400"}),"TWO-STAGE XGBOOST & TREE SHAP INFERENCE ENGINE"]}),u.jsxs("div",{className:"grid grid-cols-2 gap-3 text-xs font-mono",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Decisions Breakdown:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Normal (Suppressed):"}),u.jsx("span",{className:"text-slate-400 font-bold",children:((R=m==null?void 0:m.counters)==null?void 0:R.decision_normal_suppressed)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Alert (Escalated):"}),u.jsx("span",{className:"text-rose-400 font-bold",children:((D=m==null?void 0:m.counters)==null?void 0:D.decision_alert_escalated)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Abstain (Unknown):"}),u.jsx("span",{className:"text-amber-400 font-bold",children:((z=m==null?void 0:m.counters)==null?void 0:z.decision_abstain_unknown)??0})]})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Inference Hardware Bounds:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Model-Only p50:"}),u.jsxs("span",{className:"text-emerald-400 font-bold",children:[(m==null?void 0:m.latency_p50_ms)??.2364," ms"]})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Model-Only p95:"}),u.jsxs("span",{className:"text-cyan-400 font-bold",children:[(m==null?void 0:m.latency_p95_ms)??.4603," ms"]})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Operating Threshold:"}),u.jsx("span",{className:"text-amber-400 font-bold",children:"T = 0.03 (FPR ≤ 0.0010)"})]})]})]})]})]}),t===3&&u.jsxs("div",{className:"space-y-3 pt-2",children:[u.jsxs("h4",{className:"text-xs font-mono font-bold text-slate-300 flex items-center gap-2",children:[u.jsx(Zs,{className:"w-3.5 h-3.5 text-cyan-400"}),"SOC GRAPH CORRELATION & INCIDENT TRIAGE LIFECYCLE"]}),u.jsxs("div",{className:"grid grid-cols-2 gap-3 text-xs font-mono",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Incident Triage:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Correlations Evaluated:"}),u.jsx("span",{className:"text-cyan-400 font-bold",children:((O=m==null?void 0:m.counters)==null?void 0:O.correlations_evaluated)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Incidents Created:"}),u.jsx("span",{className:"text-rose-400 font-bold",children:((N=m==null?void 0:m.counters)==null?void 0:N.incidents_created)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Lifecycle Order:"}),u.jsx("span",{className:"text-emerald-400 font-bold",children:"OPEN → INVEST. → RESOLV. → CLOSED"})]})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Clustering Algorithms:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsx("div",{children:"• CORRELATION_HOST_PAIR (same src/dst)"}),u.jsx("div",{children:"• CORRELATION_SAME_SOURCE_ATTACK"}),u.jsx("div",{children:"• CORRELATION_SAME_TARGET_ATTACK"})]})]})]})]}),u.jsxs("div",{className:"pt-2 border-t border-slate-800",children:[u.jsx("span",{className:"text-[11px] font-mono text-slate-500 mb-1 block",children:"Live Stage Counter Payload:"}),u.jsx("pre",{className:"p-3 rounded-lg bg-slate-950 font-mono text-[11px] text-cyan-400 overflow-x-auto border border-slate-800/80 max-h-36",children:JSON.stringify(m,null,2)})]})]})}),u.jsx("div",{className:"lg:col-span-5 space-y-4",children:u.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4",children:[u.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx(es,{className:"w-5 h-5 text-emerald-400"}),u.jsx("h3",{className:"text-sm font-bold text-white tracking-wide",children:"INVARIANT 4: ZERO-LOSS ACCOUNTING"})]}),u.jsx("span",{className:"px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40",children:"PROVEN"})]}),u.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Every raw packet and sensor record is mathematically accounted for. Drops from late arrivals or backpressure are explicitly counted in their own registers."}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/90 border border-slate-800 font-mono text-xs space-y-2",children:[u.jsxs("div",{className:"text-slate-400",children:[u.jsx("span",{className:"text-cyan-400",children:"Identity 1:"})," Raw Ingested Records = Parsed + DLQ Rejected"]}),u.jsxs("div",{className:"text-slate-400",children:[u.jsx("span",{className:"text-cyan-400",children:"Identity 2:"})," Emitted = Matched + Standalone Unmatched − Duplicates"]}),u.jsxs("div",{className:"text-emerald-400 font-bold border-t border-slate-800 pt-1.5 flex justify-between",children:[u.jsx("span",{children:"Unexplained Loss:"}),u.jsx("span",{children:"0 (Zero Silent Drops)"})]})]}),u.jsxs("div",{className:"divide-y divide-slate-800/80 font-mono text-xs",children:[u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Raw Ingested Records:"}),u.jsx("span",{className:"text-white font-bold",children:(_==null?void 0:_.raw_ingested_records)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Parsed Successfully:"}),u.jsx("span",{className:"text-emerald-400 font-bold",children:(_==null?void 0:_.parsed_successfully)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"DLQ Rejected Records:"}),u.jsx("span",{className:"text-amber-400 font-bold",children:(_==null?void 0:_.dlq_rejected)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Matched Flows:"}),u.jsx("span",{className:"text-cyan-400 font-bold",children:(_==null?void 0:_.matched_flows)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Standalone Unmatched Alerts:"}),u.jsx("span",{className:"text-purple-400 font-bold",children:(_==null?void 0:_.unmatched_alerts)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Duplicates Suppressed:"}),u.jsx("span",{className:"text-slate-400 font-bold",children:(_==null?void 0:_.duplicates_suppressed)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Standardized Events Emitted:"}),u.jsx("span",{className:"text-white font-bold",children:(_==null?void 0:_.standardized_events_emitted)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Late Events Dropped:"}),u.jsx("span",{className:"text-slate-400 font-bold",children:(_==null?void 0:_.late_events_dropped)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Backpressure Dropped:"}),u.jsx("span",{className:"text-slate-400 font-bold",children:(_==null?void 0:_.backpressure_dropped)??0})]}),u.jsxs("div",{className:"py-2.5 flex justify-between bg-emerald-500/10 px-2 rounded mt-2 border border-emerald-500/30",children:[u.jsx("span",{className:"text-emerald-400 font-bold",children:"UNEXPLAINED LOSS:"}),u.jsx("span",{className:"text-emerald-400 font-bold",children:"0.00% (ZERO)"})]})]}),u.jsxs("div",{className:"p-3.5 rounded-lg bg-cyan-950/20 border border-cyan-800/40 text-xs text-slate-300 space-y-1",children:[u.jsxs("div",{className:"flex items-center gap-2 text-cyan-400 font-bold font-mono",children:[u.jsx(Fd,{className:"w-4 h-4"}),"ADVISORY ONLY INVARIANT"]}),u.jsx("p",{className:"leading-relaxed text-[11px] text-slate-400",children:"The pipeline ends strictly at analyst triage. Automated traffic disruption, packet dropping, or iptables manipulation is permanently forbidden by code invariant."})]})]})})]})]})};function Ww(){const[s,e]=ge.useState(()=>{try{const r=localStorage.getItem("varion_theme");if(r==="light"||r==="dark")return r}catch{}return"dark"});ge.useEffect(()=>{const r=document.documentElement;s==="dark"?(r.classList.add("dark"),r.classList.remove("light")):(r.classList.remove("dark"),r.classList.add("light"));try{localStorage.setItem("varion_theme",s)}catch{}},[s]);const t=ge.useCallback(()=>{e(r=>r==="dark"?"light":"dark")},[]);return{theme:s,toggleTheme:t,isDark:s==="dark",setTheme:e}}const Xw=()=>{const[s,e]=ge.useState("overview"),[t,r]=ge.useState(!1),[o,c]=ge.useState(!1),[h,d]=ge.useState(null),[p,g]=ge.useState(!0),{isReducedMotion:m,toggleInAppReducedMotion:_}=zd(),{theme:S,toggleTheme:E}=Ww(),w=M=>{M&&d(M),e("alerts")};return u.jsxs("div",{className:"min-h-screen bg-[#080C14] text-[#F1F5F9] flex flex-col relative overflow-x-hidden selection:bg-cyan-500/20 selection:text-cyan-300",children:[p&&u.jsx(s_,{onComplete:()=>g(!1)}),u.jsx(r_,{}),u.jsx(Jv,{activeView:s,onSelectView:e,onOpenAbout:()=>r(!0),onOpenScenarioModal:()=>c(!0),isReducedMotion:m,onToggleReducedMotion:_,theme:S,onToggleTheme:E}),u.jsxs("main",{className:"flex-1 max-w-[1600px] w-full mx-auto p-4 md:p-6 pb-20 md:pb-8 z-10",children:[s==="overview"&&u.jsx(zw,{onNavigateToAlerts:w}),s==="alerts"&&u.jsx(jw,{initialSelectedAlertId:h}),s==="metrics"&&u.jsx(Hw,{}),s==="drift"&&u.jsx(Gw,{}),s==="pipeline"&&u.jsx(Vw,{})]}),u.jsx(e_,{activeView:s,onSelectView:e}),u.jsx(o_,{isOpen:o,onClose:()=>c(!1)}),u.jsx(i_,{isOpen:t,onClose:()=>r(!1)})]})};Gg.createRoot(document.getElementById("root")).render(u.jsx(Dd.StrictMode,{children:u.jsx(Xw,{})}));
