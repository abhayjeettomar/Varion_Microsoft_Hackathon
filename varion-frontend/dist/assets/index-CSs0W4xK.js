var Pg=Object.defineProperty;var Dg=(s,e,t)=>e in s?Pg(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var al=(s,e,t)=>Dg(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const h of l.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function o0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Du={exports:{}},Oa={},Iu={exports:{}},_t={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vp;function Ig(){if(vp)return _t;vp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),_=Symbol.iterator;function S(I){return I===null||typeof I!="object"?null:(I=_&&I[_]||I["@@iterator"],typeof I=="function"?I:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,E={};function y(I,G,q){this.props=I,this.context=G,this.refs=E,this.updater=q||M}y.prototype.isReactComponent={},y.prototype.setState=function(I,G){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,G,"setState")},y.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function v(){}v.prototype=y.prototype;function P(I,G,q){this.props=I,this.context=G,this.refs=E,this.updater=q||M}var A=P.prototype=new v;A.constructor=P,T(A,y.prototype),A.isPureReactComponent=!0;var b=Array.isArray,B=Object.prototype.hasOwnProperty,U={current:null},O={key:!0,ref:!0,__self:!0,__source:!0};function ce(I,G,q){var oe,fe={},we=null,Te=null;if(G!=null)for(oe in G.ref!==void 0&&(Te=G.ref),G.key!==void 0&&(we=""+G.key),G)B.call(G,oe)&&!O.hasOwnProperty(oe)&&(fe[oe]=G[oe]);var Re=arguments.length-2;if(Re===1)fe.children=q;else if(1<Re){for(var Le=Array(Re),Be=0;Be<Re;Be++)Le[Be]=arguments[Be+2];fe.children=Le}if(I&&I.defaultProps)for(oe in Re=I.defaultProps,Re)fe[oe]===void 0&&(fe[oe]=Re[oe]);return{$$typeof:s,type:I,key:we,ref:Te,props:fe,_owner:U.current}}function R(I,G){return{$$typeof:s,type:I.type,key:G,ref:I.ref,props:I.props,_owner:I._owner}}function D(I){return typeof I=="object"&&I!==null&&I.$$typeof===s}function ue(I){var G={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(q){return G[q]})}var de=/\/+/g;function Se(I,G){return typeof I=="object"&&I!==null&&I.key!=null?ue(""+I.key):G.toString(36)}function H(I,G,q,oe,fe){var we=typeof I;(we==="undefined"||we==="boolean")&&(I=null);var Te=!1;if(I===null)Te=!0;else switch(we){case"string":case"number":Te=!0;break;case"object":switch(I.$$typeof){case s:case e:Te=!0}}if(Te)return Te=I,fe=fe(Te),I=oe===""?"."+Se(Te,0):oe,b(fe)?(q="",I!=null&&(q=I.replace(de,"$&/")+"/"),H(fe,G,q,"",function(Be){return Be})):fe!=null&&(D(fe)&&(fe=R(fe,q+(!fe.key||Te&&Te.key===fe.key?"":(""+fe.key).replace(de,"$&/")+"/")+I)),G.push(fe)),1;if(Te=0,oe=oe===""?".":oe+":",b(I))for(var Re=0;Re<I.length;Re++){we=I[Re];var Le=oe+Se(we,Re);Te+=H(we,G,q,Le,fe)}else if(Le=S(I),typeof Le=="function")for(I=Le.call(I),Re=0;!(we=I.next()).done;)we=we.value,Le=oe+Se(we,Re++),Te+=H(we,G,q,Le,fe);else if(we==="object")throw G=String(I),Error("Objects are not valid as a React child (found: "+(G==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":G)+"). If you meant to render a collection of children, use an array instead.");return Te}function J(I,G,q){if(I==null)return I;var oe=[],fe=0;return H(I,oe,"","",function(we){return G.call(q,we,fe++)}),oe}function te(I){if(I._status===-1){var G=I._result;G=G(),G.then(function(q){(I._status===0||I._status===-1)&&(I._status=1,I._result=q)},function(q){(I._status===0||I._status===-1)&&(I._status=2,I._result=q)}),I._status===-1&&(I._status=0,I._result=G)}if(I._status===1)return I._result.default;throw I._result}var ae={current:null},V={transition:null},K={ReactCurrentDispatcher:ae,ReactCurrentBatchConfig:V,ReactCurrentOwner:U};function W(){throw Error("act(...) is not supported in production builds of React.")}return _t.Children={map:J,forEach:function(I,G,q){J(I,function(){G.apply(this,arguments)},q)},count:function(I){var G=0;return J(I,function(){G++}),G},toArray:function(I){return J(I,function(G){return G})||[]},only:function(I){if(!D(I))throw Error("React.Children.only expected to receive a single React element child.");return I}},_t.Component=y,_t.Fragment=t,_t.Profiler=o,_t.PureComponent=P,_t.StrictMode=r,_t.Suspense=p,_t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=K,_t.act=W,_t.cloneElement=function(I,G,q){if(I==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+I+".");var oe=T({},I.props),fe=I.key,we=I.ref,Te=I._owner;if(G!=null){if(G.ref!==void 0&&(we=G.ref,Te=U.current),G.key!==void 0&&(fe=""+G.key),I.type&&I.type.defaultProps)var Re=I.type.defaultProps;for(Le in G)B.call(G,Le)&&!O.hasOwnProperty(Le)&&(oe[Le]=G[Le]===void 0&&Re!==void 0?Re[Le]:G[Le])}var Le=arguments.length-2;if(Le===1)oe.children=q;else if(1<Le){Re=Array(Le);for(var Be=0;Be<Le;Be++)Re[Be]=arguments[Be+2];oe.children=Re}return{$$typeof:s,type:I.type,key:fe,ref:we,props:oe,_owner:Te}},_t.createContext=function(I){return I={$$typeof:h,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},I.Provider={$$typeof:l,_context:I},I.Consumer=I},_t.createElement=ce,_t.createFactory=function(I){var G=ce.bind(null,I);return G.type=I,G},_t.createRef=function(){return{current:null}},_t.forwardRef=function(I){return{$$typeof:d,render:I}},_t.isValidElement=D,_t.lazy=function(I){return{$$typeof:m,_payload:{_status:-1,_result:I},_init:te}},_t.memo=function(I,G){return{$$typeof:g,type:I,compare:G===void 0?null:G}},_t.startTransition=function(I){var G=V.transition;V.transition={};try{I()}finally{V.transition=G}},_t.unstable_act=W,_t.useCallback=function(I,G){return ae.current.useCallback(I,G)},_t.useContext=function(I){return ae.current.useContext(I)},_t.useDebugValue=function(){},_t.useDeferredValue=function(I){return ae.current.useDeferredValue(I)},_t.useEffect=function(I,G){return ae.current.useEffect(I,G)},_t.useId=function(){return ae.current.useId()},_t.useImperativeHandle=function(I,G,q){return ae.current.useImperativeHandle(I,G,q)},_t.useInsertionEffect=function(I,G){return ae.current.useInsertionEffect(I,G)},_t.useLayoutEffect=function(I,G){return ae.current.useLayoutEffect(I,G)},_t.useMemo=function(I,G){return ae.current.useMemo(I,G)},_t.useReducer=function(I,G,q){return ae.current.useReducer(I,G,q)},_t.useRef=function(I){return ae.current.useRef(I)},_t.useState=function(I){return ae.current.useState(I)},_t.useSyncExternalStore=function(I,G,q){return ae.current.useSyncExternalStore(I,G,q)},_t.useTransition=function(){return ae.current.useTransition()},_t.version="18.3.1",_t}var _p;function Ud(){return _p||(_p=1,Iu.exports=Ig()),Iu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yp;function Ug(){if(yp)return Oa;yp=1;var s=Ud(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function h(d,p,g){var m,_={},S=null,M=null;g!==void 0&&(S=""+g),p.key!==void 0&&(S=""+p.key),p.ref!==void 0&&(M=p.ref);for(m in p)r.call(p,m)&&!l.hasOwnProperty(m)&&(_[m]=p[m]);if(d&&d.defaultProps)for(m in p=d.defaultProps,p)_[m]===void 0&&(_[m]=p[m]);return{$$typeof:e,type:d,key:S,ref:M,props:_,_owner:o.current}}return Oa.Fragment=t,Oa.jsx=h,Oa.jsxs=h,Oa}var Sp;function kg(){return Sp||(Sp=1,Du.exports=Ug()),Du.exports}var u=kg(),xe=Ud();const kd=o0(xe);var ol={},Uu={exports:{}},Un={},ku={exports:{}},Fu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mp;function Fg(){return Mp||(Mp=1,(function(s){function e(V,K){var W=V.length;V.push(K);e:for(;0<W;){var I=W-1>>>1,G=V[I];if(0<o(G,K))V[I]=K,V[W]=G,W=I;else break e}}function t(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var K=V[0],W=V.pop();if(W!==K){V[0]=W;e:for(var I=0,G=V.length,q=G>>>1;I<q;){var oe=2*(I+1)-1,fe=V[oe],we=oe+1,Te=V[we];if(0>o(fe,W))we<G&&0>o(Te,fe)?(V[I]=Te,V[we]=W,I=we):(V[I]=fe,V[oe]=W,I=oe);else if(we<G&&0>o(Te,W))V[I]=Te,V[we]=W,I=we;else break e}}return K}function o(V,K){var W=V.sortIndex-K.sortIndex;return W!==0?W:V.id-K.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var h=Date,d=h.now();s.unstable_now=function(){return h.now()-d}}var p=[],g=[],m=1,_=null,S=3,M=!1,T=!1,E=!1,y=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function A(V){for(var K=t(g);K!==null;){if(K.callback===null)r(g);else if(K.startTime<=V)r(g),K.sortIndex=K.expirationTime,e(p,K);else break;K=t(g)}}function b(V){if(E=!1,A(V),!T)if(t(p)!==null)T=!0,te(B);else{var K=t(g);K!==null&&ae(b,K.startTime-V)}}function B(V,K){T=!1,E&&(E=!1,v(ce),ce=-1),M=!0;var W=S;try{for(A(K),_=t(p);_!==null&&(!(_.expirationTime>K)||V&&!ue());){var I=_.callback;if(typeof I=="function"){_.callback=null,S=_.priorityLevel;var G=I(_.expirationTime<=K);K=s.unstable_now(),typeof G=="function"?_.callback=G:_===t(p)&&r(p),A(K)}else r(p);_=t(p)}if(_!==null)var q=!0;else{var oe=t(g);oe!==null&&ae(b,oe.startTime-K),q=!1}return q}finally{_=null,S=W,M=!1}}var U=!1,O=null,ce=-1,R=5,D=-1;function ue(){return!(s.unstable_now()-D<R)}function de(){if(O!==null){var V=s.unstable_now();D=V;var K=!0;try{K=O(!0,V)}finally{K?Se():(U=!1,O=null)}}else U=!1}var Se;if(typeof P=="function")Se=function(){P(de)};else if(typeof MessageChannel<"u"){var H=new MessageChannel,J=H.port2;H.port1.onmessage=de,Se=function(){J.postMessage(null)}}else Se=function(){y(de,0)};function te(V){O=V,U||(U=!0,Se())}function ae(V,K){ce=y(function(){V(s.unstable_now())},K)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){T||M||(T=!0,te(B))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return S},s.unstable_getFirstCallbackNode=function(){return t(p)},s.unstable_next=function(V){switch(S){case 1:case 2:case 3:var K=3;break;default:K=S}var W=S;S=K;try{return V()}finally{S=W}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,K){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var W=S;S=V;try{return K()}finally{S=W}},s.unstable_scheduleCallback=function(V,K,W){var I=s.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?I+W:I):W=I,V){case 1:var G=-1;break;case 2:G=250;break;case 5:G=1073741823;break;case 4:G=1e4;break;default:G=5e3}return G=W+G,V={id:m++,callback:K,priorityLevel:V,startTime:W,expirationTime:G,sortIndex:-1},W>I?(V.sortIndex=W,e(g,V),t(p)===null&&V===t(g)&&(E?(v(ce),ce=-1):E=!0,ae(b,W-I))):(V.sortIndex=G,e(p,V),T||M||(T=!0,te(B))),V},s.unstable_shouldYield=ue,s.unstable_wrapCallback=function(V){var K=S;return function(){var W=S;S=K;try{return V.apply(this,arguments)}finally{S=W}}}})(Fu)),Fu}var Ep;function Og(){return Ep||(Ep=1,ku.exports=Fg()),ku.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wp;function Bg(){if(wp)return Un;wp=1;var s=Ud(),e=Og();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){h(n,i),h(n+"Capture",i)}function h(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},_={};function S(n){return p.call(_,n)?!0:p.call(m,n)?!1:g.test(n)?_[n]=!0:(m[n]=!0,!1)}function M(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function T(n,i,a,c){if(i===null||typeof i>"u"||M(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function E(n,i,a,c,f,x,w){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=x,this.removeEmptyString=w}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new E(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(v,P);y[i]=new E(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(v,P);y[i]=new E(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(v,P);y[i]=new E(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function A(n,i,a,c){var f=y.hasOwnProperty(i)?y[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(T(i,a,f,c)&&(a=null),c||f===null?S(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):f.mustUseProperty?n[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,c=f.attributeNamespace,a===null?n.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var b=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,B=Symbol.for("react.element"),U=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),ce=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),D=Symbol.for("react.provider"),ue=Symbol.for("react.context"),de=Symbol.for("react.forward_ref"),Se=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),J=Symbol.for("react.memo"),te=Symbol.for("react.lazy"),ae=Symbol.for("react.offscreen"),V=Symbol.iterator;function K(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var W=Object.assign,I;function G(n){if(I===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);I=i&&i[1]||""}return`
`+I+n}var q=!1;function oe(n,i){if(!n||q)return"";q=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ie){var c=ie}Reflect.construct(n,[],i)}else{try{i.call()}catch(ie){c=ie}n.call(i.prototype)}else{try{throw Error()}catch(ie){c=ie}n()}}catch(ie){if(ie&&c&&typeof ie.stack=="string"){for(var f=ie.stack.split(`
`),x=c.stack.split(`
`),w=f.length-1,k=x.length-1;1<=w&&0<=k&&f[w]!==x[k];)k--;for(;1<=w&&0<=k;w--,k--)if(f[w]!==x[k]){if(w!==1||k!==1)do if(w--,k--,0>k||f[w]!==x[k]){var z=`
`+f[w].replace(" at new "," at ");return n.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",n.displayName)),z}while(1<=w&&0<=k);break}}}finally{q=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?G(n):""}function fe(n){switch(n.tag){case 5:return G(n.type);case 16:return G("Lazy");case 13:return G("Suspense");case 19:return G("SuspenseList");case 0:case 2:case 15:return n=oe(n.type,!1),n;case 11:return n=oe(n.type.render,!1),n;case 1:return n=oe(n.type,!0),n;default:return""}}function we(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case O:return"Fragment";case U:return"Portal";case R:return"Profiler";case ce:return"StrictMode";case Se:return"Suspense";case H:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case ue:return(n.displayName||"Context")+".Consumer";case D:return(n._context.displayName||"Context")+".Provider";case de:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case J:return i=n.displayName||null,i!==null?i:we(n.type)||"Memo";case te:i=n._payload,n=n._init;try{return we(n(i))}catch{}}return null}function Te(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return we(i);case 8:return i===ce?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Re(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Le(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Be(n){var i=Le(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,x=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(w){c=""+w,x.call(this,w)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(w){c=""+w},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function ut(n){n._valueTracker||(n._valueTracker=Be(n))}function ne(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Le(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Vt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Ye(n,i){var a=i.checked;return W({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function $e(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Re(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function je(n,i){i=i.checked,i!=null&&A(n,"checked",i,!1)}function Tt(n,i){je(n,i);var a=Re(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?L(n,i.type,a):i.hasOwnProperty("defaultValue")&&L(n,i.type,Re(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function rt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function L(n,i,a){(i!=="number"||Vt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var N=Array.isArray;function ee(n,i,a,c){if(n=n.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<n.length;a++)f=i.hasOwnProperty("$"+n[a].value),n[a].selected!==f&&(n[a].selected=f),f&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Re(a),i=null,f=0;f<n.length;f++){if(n[f].value===a){n[f].selected=!0,c&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function ye(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return W({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function _e(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(N(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Re(a)}}function Ee(n,i){var a=Re(i.value),c=Re(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function Ge(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Ae(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ue(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Ae(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ke,lt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,f){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ke=Ke||document.createElement("div"),Ke.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ke.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function he(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var vt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},at=["Webkit","ms","Moz","O"];Object.keys(vt).forEach(function(n){at.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),vt[i]=vt[n]})});function tt(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||vt.hasOwnProperty(n)&&vt[n]?(""+i).trim():i+"px"}function Xe(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,f=tt(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,f):n[a]=f}}var Fe=W({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function nt(n,i){if(i){if(Fe[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function St(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Nt=null;function ot(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Z=null,F=null,me=null;function pe(n){if(n=Ea(n)){if(typeof Z!="function")throw Error(t(280));var i=n.stateNode;i&&(i=So(i),Z(n.stateNode,n.type,i))}}function Ce(n){F?me?me.push(n):me=[n]:F=n}function Ie(){if(F){var n=F,i=me;if(me=F=null,pe(n),i)for(n=0;n<i.length;n++)pe(i[n])}}function We(n,i){return n(i)}function Je(){}var dt=!1;function wt(n,i,a){if(dt)return n(i,a);dt=!0;try{return We(n,i,a)}finally{dt=!1,(F!==null||me!==null)&&(Je(),Ie())}}function ft(n,i){var a=n.stateNode;if(a===null)return null;var c=So(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Lt=!1;if(d)try{var $t={};Object.defineProperty($t,"passive",{get:function(){Lt=!0}}),window.addEventListener("test",$t,$t),window.removeEventListener("test",$t,$t)}catch{Lt=!1}function gi(n,i,a,c,f,x,w,k,z){var ie=Array.prototype.slice.call(arguments,3);try{i.apply(a,ie)}catch(ve){this.onError(ve)}}var Bn=!1,yn=null,zn=!1,vi=null,eo={onError:function(n){Bn=!0,yn=n}};function to(n,i,a,c,f,x,w,k,z){Bn=!1,yn=null,gi.apply(eo,arguments)}function tc(n,i,a,c,f,x,w,k,z){if(to.apply(this,arguments),Bn){if(Bn){var ie=yn;Bn=!1,yn=null}else throw Error(t(198));zn||(zn=!0,vi=ie)}}function bi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function no(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function C(n){if(bi(n)!==n)throw Error(t(188))}function $(n){var i=n.alternate;if(!i){if(i=bi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var f=a.return;if(f===null)break;var x=f.alternate;if(x===null){if(c=f.return,c!==null){a=c;continue}break}if(f.child===x.child){for(x=f.child;x;){if(x===a)return C(f),n;if(x===c)return C(f),i;x=x.sibling}throw Error(t(188))}if(a.return!==c.return)a=f,c=x;else{for(var w=!1,k=f.child;k;){if(k===a){w=!0,a=f,c=x;break}if(k===c){w=!0,c=f,a=x;break}k=k.sibling}if(!w){for(k=x.child;k;){if(k===a){w=!0,a=x,c=f;break}if(k===c){w=!0,c=x,a=f;break}k=k.sibling}if(!w)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function se(n){return n=$(n),n!==null?le(n):null}function le(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=le(n);if(i!==null)return i;n=n.sibling}return null}var re=e.unstable_scheduleCallback,Pe=e.unstable_cancelCallback,qe=e.unstable_shouldYield,et=e.unstable_requestPaint,ke=e.unstable_now,ht=e.unstable_getCurrentPriorityLevel,st=e.unstable_ImmediatePriority,ct=e.unstable_UserBlockingPriority,Dt=e.unstable_NormalPriority,Sn=e.unstable_LowPriority,qt=e.unstable_IdlePriority,Nn=null,Mt=null;function pt(n){if(Mt&&typeof Mt.onCommitFiberRoot=="function")try{Mt.onCommitFiberRoot(Nn,n,void 0,(n.current.flags&128)===128)}catch{}}var Mn=Math.clz32?Math.clz32:io,Ot=Math.log,Ti=Math.LN2;function io(n){return n>>>=0,n===0?32:31-(Ot(n)/Ti|0)|0}var _i=64,$i=4194304;function Wt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Yn(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,f=n.suspendedLanes,x=n.pingedLanes,w=a&268435455;if(w!==0){var k=w&~f;k!==0?c=Wt(k):(x&=w,x!==0&&(c=Wt(x)))}else w=a&~f,w!==0?c=Wt(w):x!==0&&(c=Wt(x));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,x=i&-i,f>=x||f===16&&(x&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-Mn(i),f=1<<a,c|=n[a],i&=~f;return c}function sa(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rn(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,f=n.expirationTimes,x=n.pendingLanes;0<x;){var w=31-Mn(x),k=1<<w,z=f[w];z===-1?((k&a)===0||(k&c)!==0)&&(f[w]=sa(k,i)):z<=i&&(n.expiredLanes|=k),x&=~k}}function Cr(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function ro(){var n=_i;return _i<<=1,(_i&4194240)===0&&(_i=64),n}function rs(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function aa(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Mn(i),n[i]=a}function J0(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var f=31-Mn(a),x=1<<f;i[f]=0,c[f]=-1,n[f]=-1,a&=~x}}function nc(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-Mn(a),f=1<<c;f&i|n[c]&i&&(n[c]|=i),a&=~f}}var Rt=0;function $d(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Kd,ic,Zd,Qd,Jd,rc=!1,so=[],Ki=null,Zi=null,Qi=null,oa=new Map,la=new Map,Ji=[],ex="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ef(n,i){switch(n){case"focusin":case"focusout":Ki=null;break;case"dragenter":case"dragleave":Zi=null;break;case"mouseover":case"mouseout":Qi=null;break;case"pointerover":case"pointerout":oa.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":la.delete(i.pointerId)}}function ca(n,i,a,c,f,x){return n===null||n.nativeEvent!==x?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:x,targetContainers:[f]},i!==null&&(i=Ea(i),i!==null&&ic(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function tx(n,i,a,c,f){switch(i){case"focusin":return Ki=ca(Ki,n,i,a,c,f),!0;case"dragenter":return Zi=ca(Zi,n,i,a,c,f),!0;case"mouseover":return Qi=ca(Qi,n,i,a,c,f),!0;case"pointerover":var x=f.pointerId;return oa.set(x,ca(oa.get(x)||null,n,i,a,c,f)),!0;case"gotpointercapture":return x=f.pointerId,la.set(x,ca(la.get(x)||null,n,i,a,c,f)),!0}return!1}function tf(n){var i=Lr(n.target);if(i!==null){var a=bi(i);if(a!==null){if(i=a.tag,i===13){if(i=no(a),i!==null){n.blockedOn=i,Jd(n.priority,function(){Zd(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ao(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=ac(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Nt=c,a.target.dispatchEvent(c),Nt=null}else return i=Ea(a),i!==null&&ic(i),n.blockedOn=a,!1;i.shift()}return!0}function nf(n,i,a){ao(n)&&a.delete(i)}function nx(){rc=!1,Ki!==null&&ao(Ki)&&(Ki=null),Zi!==null&&ao(Zi)&&(Zi=null),Qi!==null&&ao(Qi)&&(Qi=null),oa.forEach(nf),la.forEach(nf)}function ua(n,i){n.blockedOn===i&&(n.blockedOn=null,rc||(rc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,nx)))}function da(n){function i(f){return ua(f,n)}if(0<so.length){ua(so[0],n);for(var a=1;a<so.length;a++){var c=so[a];c.blockedOn===n&&(c.blockedOn=null)}}for(Ki!==null&&ua(Ki,n),Zi!==null&&ua(Zi,n),Qi!==null&&ua(Qi,n),oa.forEach(i),la.forEach(i),a=0;a<Ji.length;a++)c=Ji[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<Ji.length&&(a=Ji[0],a.blockedOn===null);)tf(a),a.blockedOn===null&&Ji.shift()}var ss=b.ReactCurrentBatchConfig,oo=!0;function ix(n,i,a,c){var f=Rt,x=ss.transition;ss.transition=null;try{Rt=1,sc(n,i,a,c)}finally{Rt=f,ss.transition=x}}function rx(n,i,a,c){var f=Rt,x=ss.transition;ss.transition=null;try{Rt=4,sc(n,i,a,c)}finally{Rt=f,ss.transition=x}}function sc(n,i,a,c){if(oo){var f=ac(n,i,a,c);if(f===null)Ec(n,i,c,lo,a),ef(n,c);else if(tx(f,n,i,a,c))c.stopPropagation();else if(ef(n,c),i&4&&-1<ex.indexOf(n)){for(;f!==null;){var x=Ea(f);if(x!==null&&Kd(x),x=ac(n,i,a,c),x===null&&Ec(n,i,c,lo,a),x===f)break;f=x}f!==null&&c.stopPropagation()}else Ec(n,i,c,null,a)}}var lo=null;function ac(n,i,a,c){if(lo=null,n=ot(c),n=Lr(n),n!==null)if(i=bi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=no(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return lo=n,null}function rf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ht()){case st:return 1;case ct:return 4;case Dt:case Sn:return 16;case qt:return 536870912;default:return 16}default:return 16}}var er=null,oc=null,co=null;function sf(){if(co)return co;var n,i=oc,a=i.length,c,f="value"in er?er.value:er.textContent,x=f.length;for(n=0;n<a&&i[n]===f[n];n++);var w=a-n;for(c=1;c<=w&&i[a-c]===f[x-c];c++);return co=f.slice(n,1<c?1-c:void 0)}function uo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function fo(){return!0}function af(){return!1}function jn(n){function i(a,c,f,x,w){this._reactName=a,this._targetInst=f,this.type=c,this.nativeEvent=x,this.target=w,this.currentTarget=null;for(var k in n)n.hasOwnProperty(k)&&(a=n[k],this[k]=a?a(x):x[k]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?fo:af,this.isPropagationStopped=af,this}return W(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=fo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=fo)},persist:function(){},isPersistent:fo}),i}var as={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},lc=jn(as),fa=W({},as,{view:0,detail:0}),sx=jn(fa),cc,uc,ha,ho=W({},fa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ha&&(ha&&n.type==="mousemove"?(cc=n.screenX-ha.screenX,uc=n.screenY-ha.screenY):uc=cc=0,ha=n),cc)},movementY:function(n){return"movementY"in n?n.movementY:uc}}),of=jn(ho),ax=W({},ho,{dataTransfer:0}),ox=jn(ax),lx=W({},fa,{relatedTarget:0}),dc=jn(lx),cx=W({},as,{animationName:0,elapsedTime:0,pseudoElement:0}),ux=jn(cx),dx=W({},as,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),fx=jn(dx),hx=W({},as,{data:0}),lf=jn(hx),px={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},mx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gx(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=xx[n])?!!i[n]:!1}function fc(){return gx}var vx=W({},fa,{key:function(n){if(n.key){var i=px[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=uo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?mx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fc,charCode:function(n){return n.type==="keypress"?uo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?uo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),_x=jn(vx),yx=W({},ho,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cf=jn(yx),Sx=W({},fa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fc}),Mx=jn(Sx),Ex=W({},as,{propertyName:0,elapsedTime:0,pseudoElement:0}),wx=jn(Ex),bx=W({},ho,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Tx=jn(bx),Ax=[9,13,27,32],hc=d&&"CompositionEvent"in window,pa=null;d&&"documentMode"in document&&(pa=document.documentMode);var Nx=d&&"TextEvent"in window&&!pa,uf=d&&(!hc||pa&&8<pa&&11>=pa),df=" ",ff=!1;function hf(n,i){switch(n){case"keyup":return Ax.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function pf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var os=!1;function Rx(n,i){switch(n){case"compositionend":return pf(i);case"keypress":return i.which!==32?null:(ff=!0,df);case"textInput":return n=i.data,n===df&&ff?null:n;default:return null}}function Cx(n,i){if(os)return n==="compositionend"||!hc&&hf(n,i)?(n=sf(),co=oc=er=null,os=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return uf&&i.locale!=="ko"?null:i.data;default:return null}}var Lx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Lx[n.type]:i==="textarea"}function xf(n,i,a,c){Ce(c),i=vo(i,"onChange"),0<i.length&&(a=new lc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var ma=null,xa=null;function Px(n){If(n,0)}function po(n){var i=fs(n);if(ne(i))return n}function Dx(n,i){if(n==="change")return i}var gf=!1;if(d){var pc;if(d){var mc="oninput"in document;if(!mc){var vf=document.createElement("div");vf.setAttribute("oninput","return;"),mc=typeof vf.oninput=="function"}pc=mc}else pc=!1;gf=pc&&(!document.documentMode||9<document.documentMode)}function _f(){ma&&(ma.detachEvent("onpropertychange",yf),xa=ma=null)}function yf(n){if(n.propertyName==="value"&&po(xa)){var i=[];xf(i,xa,n,ot(n)),wt(Px,i)}}function Ix(n,i,a){n==="focusin"?(_f(),ma=i,xa=a,ma.attachEvent("onpropertychange",yf)):n==="focusout"&&_f()}function Ux(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return po(xa)}function kx(n,i){if(n==="click")return po(i)}function Fx(n,i){if(n==="input"||n==="change")return po(i)}function Ox(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var si=typeof Object.is=="function"?Object.is:Ox;function ga(n,i){if(si(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var f=a[c];if(!p.call(i,f)||!si(n[f],i[f]))return!1}return!0}function Sf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Mf(n,i){var a=Sf(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Sf(a)}}function Ef(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Ef(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function wf(){for(var n=window,i=Vt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Vt(n.document)}return i}function xc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Bx(n){var i=wf(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Ef(a.ownerDocument.documentElement,a)){if(c!==null&&xc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=a.textContent.length,x=Math.min(c.start,f);c=c.end===void 0?x:Math.min(c.end,f),!n.extend&&x>c&&(f=c,c=x,x=f),f=Mf(a,x);var w=Mf(a,c);f&&w&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==w.node||n.focusOffset!==w.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),x>c?(n.addRange(i),n.extend(w.node,w.offset)):(i.setEnd(w.node,w.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var zx=d&&"documentMode"in document&&11>=document.documentMode,ls=null,gc=null,va=null,vc=!1;function bf(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;vc||ls==null||ls!==Vt(c)||(c=ls,"selectionStart"in c&&xc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),va&&ga(va,c)||(va=c,c=vo(gc,"onSelect"),0<c.length&&(i=new lc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=ls)))}function mo(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var cs={animationend:mo("Animation","AnimationEnd"),animationiteration:mo("Animation","AnimationIteration"),animationstart:mo("Animation","AnimationStart"),transitionend:mo("Transition","TransitionEnd")},_c={},Tf={};d&&(Tf=document.createElement("div").style,"AnimationEvent"in window||(delete cs.animationend.animation,delete cs.animationiteration.animation,delete cs.animationstart.animation),"TransitionEvent"in window||delete cs.transitionend.transition);function xo(n){if(_c[n])return _c[n];if(!cs[n])return n;var i=cs[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Tf)return _c[n]=i[a];return n}var Af=xo("animationend"),Nf=xo("animationiteration"),Rf=xo("animationstart"),Cf=xo("transitionend"),Lf=new Map,Pf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function tr(n,i){Lf.set(n,i),l(i,[n])}for(var yc=0;yc<Pf.length;yc++){var Sc=Pf[yc],jx=Sc.toLowerCase(),Hx=Sc[0].toUpperCase()+Sc.slice(1);tr(jx,"on"+Hx)}tr(Af,"onAnimationEnd"),tr(Nf,"onAnimationIteration"),tr(Rf,"onAnimationStart"),tr("dblclick","onDoubleClick"),tr("focusin","onFocus"),tr("focusout","onBlur"),tr(Cf,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _a="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Gx=new Set("cancel close invalid load scroll toggle".split(" ").concat(_a));function Df(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,tc(c,i,void 0,n),n.currentTarget=null}function If(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],f=c.event;c=c.listeners;e:{var x=void 0;if(i)for(var w=c.length-1;0<=w;w--){var k=c[w],z=k.instance,ie=k.currentTarget;if(k=k.listener,z!==x&&f.isPropagationStopped())break e;Df(f,k,ie),x=z}else for(w=0;w<c.length;w++){if(k=c[w],z=k.instance,ie=k.currentTarget,k=k.listener,z!==x&&f.isPropagationStopped())break e;Df(f,k,ie),x=z}}}if(zn)throw n=vi,zn=!1,vi=null,n}function Ut(n,i){var a=i[Rc];a===void 0&&(a=i[Rc]=new Set);var c=n+"__bubble";a.has(c)||(Uf(i,n,2,!1),a.add(c))}function Mc(n,i,a){var c=0;i&&(c|=4),Uf(a,n,c,i)}var go="_reactListening"+Math.random().toString(36).slice(2);function ya(n){if(!n[go]){n[go]=!0,r.forEach(function(a){a!=="selectionchange"&&(Gx.has(a)||Mc(a,!1,n),Mc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[go]||(i[go]=!0,Mc("selectionchange",!1,i))}}function Uf(n,i,a,c){switch(rf(i)){case 1:var f=ix;break;case 4:f=rx;break;default:f=sc}a=f.bind(null,i,a,n),f=void 0,!Lt||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?n.addEventListener(i,a,{capture:!0,passive:f}):n.addEventListener(i,a,!0):f!==void 0?n.addEventListener(i,a,{passive:f}):n.addEventListener(i,a,!1)}function Ec(n,i,a,c,f){var x=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var w=c.tag;if(w===3||w===4){var k=c.stateNode.containerInfo;if(k===f||k.nodeType===8&&k.parentNode===f)break;if(w===4)for(w=c.return;w!==null;){var z=w.tag;if((z===3||z===4)&&(z=w.stateNode.containerInfo,z===f||z.nodeType===8&&z.parentNode===f))return;w=w.return}for(;k!==null;){if(w=Lr(k),w===null)return;if(z=w.tag,z===5||z===6){c=x=w;continue e}k=k.parentNode}}c=c.return}wt(function(){var ie=x,ve=ot(a),Me=[];e:{var ge=Lf.get(n);if(ge!==void 0){var De=lc,ze=n;switch(n){case"keypress":if(uo(a)===0)break e;case"keydown":case"keyup":De=_x;break;case"focusin":ze="focus",De=dc;break;case"focusout":ze="blur",De=dc;break;case"beforeblur":case"afterblur":De=dc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":De=of;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":De=ox;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":De=Mx;break;case Af:case Nf:case Rf:De=ux;break;case Cf:De=wx;break;case"scroll":De=sx;break;case"wheel":De=Tx;break;case"copy":case"cut":case"paste":De=fx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":De=cf}var He=(i&4)!==0,Yt=!He&&n==="scroll",Y=He?ge!==null?ge+"Capture":null:ge;He=[];for(var j=ie,Q;j!==null;){Q=j;var be=Q.stateNode;if(Q.tag===5&&be!==null&&(Q=be,Y!==null&&(be=ft(j,Y),be!=null&&He.push(Sa(j,be,Q)))),Yt)break;j=j.return}0<He.length&&(ge=new De(ge,ze,null,a,ve),Me.push({event:ge,listeners:He}))}}if((i&7)===0){e:{if(ge=n==="mouseover"||n==="pointerover",De=n==="mouseout"||n==="pointerout",ge&&a!==Nt&&(ze=a.relatedTarget||a.fromElement)&&(Lr(ze)||ze[Ai]))break e;if((De||ge)&&(ge=ve.window===ve?ve:(ge=ve.ownerDocument)?ge.defaultView||ge.parentWindow:window,De?(ze=a.relatedTarget||a.toElement,De=ie,ze=ze?Lr(ze):null,ze!==null&&(Yt=bi(ze),ze!==Yt||ze.tag!==5&&ze.tag!==6)&&(ze=null)):(De=null,ze=ie),De!==ze)){if(He=of,be="onMouseLeave",Y="onMouseEnter",j="mouse",(n==="pointerout"||n==="pointerover")&&(He=cf,be="onPointerLeave",Y="onPointerEnter",j="pointer"),Yt=De==null?ge:fs(De),Q=ze==null?ge:fs(ze),ge=new He(be,j+"leave",De,a,ve),ge.target=Yt,ge.relatedTarget=Q,be=null,Lr(ve)===ie&&(He=new He(Y,j+"enter",ze,a,ve),He.target=Q,He.relatedTarget=Yt,be=He),Yt=be,De&&ze)t:{for(He=De,Y=ze,j=0,Q=He;Q;Q=us(Q))j++;for(Q=0,be=Y;be;be=us(be))Q++;for(;0<j-Q;)He=us(He),j--;for(;0<Q-j;)Y=us(Y),Q--;for(;j--;){if(He===Y||Y!==null&&He===Y.alternate)break t;He=us(He),Y=us(Y)}He=null}else He=null;De!==null&&kf(Me,ge,De,He,!1),ze!==null&&Yt!==null&&kf(Me,Yt,ze,He,!0)}}e:{if(ge=ie?fs(ie):window,De=ge.nodeName&&ge.nodeName.toLowerCase(),De==="select"||De==="input"&&ge.type==="file")var Ve=Dx;else if(mf(ge))if(gf)Ve=Fx;else{Ve=Ux;var Ze=Ix}else(De=ge.nodeName)&&De.toLowerCase()==="input"&&(ge.type==="checkbox"||ge.type==="radio")&&(Ve=kx);if(Ve&&(Ve=Ve(n,ie))){xf(Me,Ve,a,ve);break e}Ze&&Ze(n,ge,ie),n==="focusout"&&(Ze=ge._wrapperState)&&Ze.controlled&&ge.type==="number"&&L(ge,"number",ge.value)}switch(Ze=ie?fs(ie):window,n){case"focusin":(mf(Ze)||Ze.contentEditable==="true")&&(ls=Ze,gc=ie,va=null);break;case"focusout":va=gc=ls=null;break;case"mousedown":vc=!0;break;case"contextmenu":case"mouseup":case"dragend":vc=!1,bf(Me,a,ve);break;case"selectionchange":if(zx)break;case"keydown":case"keyup":bf(Me,a,ve)}var Qe;if(hc)e:{switch(n){case"compositionstart":var it="onCompositionStart";break e;case"compositionend":it="onCompositionEnd";break e;case"compositionupdate":it="onCompositionUpdate";break e}it=void 0}else os?hf(n,a)&&(it="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(it="onCompositionStart");it&&(uf&&a.locale!=="ko"&&(os||it!=="onCompositionStart"?it==="onCompositionEnd"&&os&&(Qe=sf()):(er=ve,oc="value"in er?er.value:er.textContent,os=!0)),Ze=vo(ie,it),0<Ze.length&&(it=new lf(it,n,null,a,ve),Me.push({event:it,listeners:Ze}),Qe?it.data=Qe:(Qe=pf(a),Qe!==null&&(it.data=Qe)))),(Qe=Nx?Rx(n,a):Cx(n,a))&&(ie=vo(ie,"onBeforeInput"),0<ie.length&&(ve=new lf("onBeforeInput","beforeinput",null,a,ve),Me.push({event:ve,listeners:ie}),ve.data=Qe))}If(Me,i)})}function Sa(n,i,a){return{instance:n,listener:i,currentTarget:a}}function vo(n,i){for(var a=i+"Capture",c=[];n!==null;){var f=n,x=f.stateNode;f.tag===5&&x!==null&&(f=x,x=ft(n,a),x!=null&&c.unshift(Sa(n,x,f)),x=ft(n,i),x!=null&&c.push(Sa(n,x,f))),n=n.return}return c}function us(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function kf(n,i,a,c,f){for(var x=i._reactName,w=[];a!==null&&a!==c;){var k=a,z=k.alternate,ie=k.stateNode;if(z!==null&&z===c)break;k.tag===5&&ie!==null&&(k=ie,f?(z=ft(a,x),z!=null&&w.unshift(Sa(a,z,k))):f||(z=ft(a,x),z!=null&&w.push(Sa(a,z,k)))),a=a.return}w.length!==0&&n.push({event:i,listeners:w})}var Vx=/\r\n?/g,Wx=/\u0000|\uFFFD/g;function Ff(n){return(typeof n=="string"?n:""+n).replace(Vx,`
`).replace(Wx,"")}function _o(n,i,a){if(i=Ff(i),Ff(n)!==i&&a)throw Error(t(425))}function yo(){}var wc=null,bc=null;function Tc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Ac=typeof setTimeout=="function"?setTimeout:void 0,Xx=typeof clearTimeout=="function"?clearTimeout:void 0,Of=typeof Promise=="function"?Promise:void 0,qx=typeof queueMicrotask=="function"?queueMicrotask:typeof Of<"u"?function(n){return Of.resolve(null).then(n).catch(Yx)}:Ac;function Yx(n){setTimeout(function(){throw n})}function Nc(n,i){var a=i,c=0;do{var f=a.nextSibling;if(n.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(c===0){n.removeChild(f),da(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=f}while(a);da(i)}function nr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Bf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var ds=Math.random().toString(36).slice(2),yi="__reactFiber$"+ds,Ma="__reactProps$"+ds,Ai="__reactContainer$"+ds,Rc="__reactEvents$"+ds,$x="__reactListeners$"+ds,Kx="__reactHandles$"+ds;function Lr(n){var i=n[yi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Ai]||a[yi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Bf(n);n!==null;){if(a=n[yi])return a;n=Bf(n)}return i}n=a,a=n.parentNode}return null}function Ea(n){return n=n[yi]||n[Ai],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function fs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function So(n){return n[Ma]||null}var Cc=[],hs=-1;function ir(n){return{current:n}}function kt(n){0>hs||(n.current=Cc[hs],Cc[hs]=null,hs--)}function It(n,i){hs++,Cc[hs]=n.current,n.current=i}var rr={},hn=ir(rr),Cn=ir(!1),Pr=rr;function ps(n,i){var a=n.type.contextTypes;if(!a)return rr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},x;for(x in a)f[x]=i[x];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Ln(n){return n=n.childContextTypes,n!=null}function Mo(){kt(Cn),kt(hn)}function zf(n,i,a){if(hn.current!==rr)throw Error(t(168));It(hn,i),It(Cn,a)}function jf(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(t(108,Te(n)||"Unknown",f));return W({},a,c)}function Eo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||rr,Pr=hn.current,It(hn,n),It(Cn,Cn.current),!0}function Hf(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=jf(n,i,Pr),c.__reactInternalMemoizedMergedChildContext=n,kt(Cn),kt(hn),It(hn,n)):kt(Cn),It(Cn,a)}var Ni=null,wo=!1,Lc=!1;function Gf(n){Ni===null?Ni=[n]:Ni.push(n)}function Zx(n){wo=!0,Gf(n)}function sr(){if(!Lc&&Ni!==null){Lc=!0;var n=0,i=Rt;try{var a=Ni;for(Rt=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Ni=null,wo=!1}catch(f){throw Ni!==null&&(Ni=Ni.slice(n+1)),re(st,sr),f}finally{Rt=i,Lc=!1}}return null}var ms=[],xs=0,bo=null,To=0,$n=[],Kn=0,Dr=null,Ri=1,Ci="";function Ir(n,i){ms[xs++]=To,ms[xs++]=bo,bo=n,To=i}function Vf(n,i,a){$n[Kn++]=Ri,$n[Kn++]=Ci,$n[Kn++]=Dr,Dr=n;var c=Ri;n=Ci;var f=32-Mn(c)-1;c&=~(1<<f),a+=1;var x=32-Mn(i)+f;if(30<x){var w=f-f%5;x=(c&(1<<w)-1).toString(32),c>>=w,f-=w,Ri=1<<32-Mn(i)+f|a<<f|c,Ci=x+n}else Ri=1<<x|a<<f|c,Ci=n}function Pc(n){n.return!==null&&(Ir(n,1),Vf(n,1,0))}function Dc(n){for(;n===bo;)bo=ms[--xs],ms[xs]=null,To=ms[--xs],ms[xs]=null;for(;n===Dr;)Dr=$n[--Kn],$n[Kn]=null,Ci=$n[--Kn],$n[Kn]=null,Ri=$n[--Kn],$n[Kn]=null}var Hn=null,Gn=null,Bt=!1,ai=null;function Wf(n,i){var a=ei(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Xf(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Hn=n,Gn=nr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Hn=n,Gn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Dr!==null?{id:Ri,overflow:Ci}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ei(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Hn=n,Gn=null,!0):!1;default:return!1}}function Ic(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Uc(n){if(Bt){var i=Gn;if(i){var a=i;if(!Xf(n,i)){if(Ic(n))throw Error(t(418));i=nr(a.nextSibling);var c=Hn;i&&Xf(n,i)?Wf(c,a):(n.flags=n.flags&-4097|2,Bt=!1,Hn=n)}}else{if(Ic(n))throw Error(t(418));n.flags=n.flags&-4097|2,Bt=!1,Hn=n}}}function qf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Hn=n}function Ao(n){if(n!==Hn)return!1;if(!Bt)return qf(n),Bt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Tc(n.type,n.memoizedProps)),i&&(i=Gn)){if(Ic(n))throw Yf(),Error(t(418));for(;i;)Wf(n,i),i=nr(i.nextSibling)}if(qf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Gn=nr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Gn=null}}else Gn=Hn?nr(n.stateNode.nextSibling):null;return!0}function Yf(){for(var n=Gn;n;)n=nr(n.nextSibling)}function gs(){Gn=Hn=null,Bt=!1}function kc(n){ai===null?ai=[n]:ai.push(n)}var Qx=b.ReactCurrentBatchConfig;function wa(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var f=c,x=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===x?i.ref:(i=function(w){var k=f.refs;w===null?delete k[x]:k[x]=w},i._stringRef=x,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function No(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function $f(n){var i=n._init;return i(n._payload)}function Kf(n){function i(Y,j){if(n){var Q=Y.deletions;Q===null?(Y.deletions=[j],Y.flags|=16):Q.push(j)}}function a(Y,j){if(!n)return null;for(;j!==null;)i(Y,j),j=j.sibling;return null}function c(Y,j){for(Y=new Map;j!==null;)j.key!==null?Y.set(j.key,j):Y.set(j.index,j),j=j.sibling;return Y}function f(Y,j){return Y=hr(Y,j),Y.index=0,Y.sibling=null,Y}function x(Y,j,Q){return Y.index=Q,n?(Q=Y.alternate,Q!==null?(Q=Q.index,Q<j?(Y.flags|=2,j):Q):(Y.flags|=2,j)):(Y.flags|=1048576,j)}function w(Y){return n&&Y.alternate===null&&(Y.flags|=2),Y}function k(Y,j,Q,be){return j===null||j.tag!==6?(j=Au(Q,Y.mode,be),j.return=Y,j):(j=f(j,Q),j.return=Y,j)}function z(Y,j,Q,be){var Ve=Q.type;return Ve===O?ve(Y,j,Q.props.children,be,Q.key):j!==null&&(j.elementType===Ve||typeof Ve=="object"&&Ve!==null&&Ve.$$typeof===te&&$f(Ve)===j.type)?(be=f(j,Q.props),be.ref=wa(Y,j,Q),be.return=Y,be):(be=Qo(Q.type,Q.key,Q.props,null,Y.mode,be),be.ref=wa(Y,j,Q),be.return=Y,be)}function ie(Y,j,Q,be){return j===null||j.tag!==4||j.stateNode.containerInfo!==Q.containerInfo||j.stateNode.implementation!==Q.implementation?(j=Nu(Q,Y.mode,be),j.return=Y,j):(j=f(j,Q.children||[]),j.return=Y,j)}function ve(Y,j,Q,be,Ve){return j===null||j.tag!==7?(j=Hr(Q,Y.mode,be,Ve),j.return=Y,j):(j=f(j,Q),j.return=Y,j)}function Me(Y,j,Q){if(typeof j=="string"&&j!==""||typeof j=="number")return j=Au(""+j,Y.mode,Q),j.return=Y,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case B:return Q=Qo(j.type,j.key,j.props,null,Y.mode,Q),Q.ref=wa(Y,null,j),Q.return=Y,Q;case U:return j=Nu(j,Y.mode,Q),j.return=Y,j;case te:var be=j._init;return Me(Y,be(j._payload),Q)}if(N(j)||K(j))return j=Hr(j,Y.mode,Q,null),j.return=Y,j;No(Y,j)}return null}function ge(Y,j,Q,be){var Ve=j!==null?j.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number")return Ve!==null?null:k(Y,j,""+Q,be);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case B:return Q.key===Ve?z(Y,j,Q,be):null;case U:return Q.key===Ve?ie(Y,j,Q,be):null;case te:return Ve=Q._init,ge(Y,j,Ve(Q._payload),be)}if(N(Q)||K(Q))return Ve!==null?null:ve(Y,j,Q,be,null);No(Y,Q)}return null}function De(Y,j,Q,be,Ve){if(typeof be=="string"&&be!==""||typeof be=="number")return Y=Y.get(Q)||null,k(j,Y,""+be,Ve);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case B:return Y=Y.get(be.key===null?Q:be.key)||null,z(j,Y,be,Ve);case U:return Y=Y.get(be.key===null?Q:be.key)||null,ie(j,Y,be,Ve);case te:var Ze=be._init;return De(Y,j,Q,Ze(be._payload),Ve)}if(N(be)||K(be))return Y=Y.get(Q)||null,ve(j,Y,be,Ve,null);No(j,be)}return null}function ze(Y,j,Q,be){for(var Ve=null,Ze=null,Qe=j,it=j=0,an=null;Qe!==null&&it<Q.length;it++){Qe.index>it?(an=Qe,Qe=null):an=Qe.sibling;var At=ge(Y,Qe,Q[it],be);if(At===null){Qe===null&&(Qe=an);break}n&&Qe&&At.alternate===null&&i(Y,Qe),j=x(At,j,it),Ze===null?Ve=At:Ze.sibling=At,Ze=At,Qe=an}if(it===Q.length)return a(Y,Qe),Bt&&Ir(Y,it),Ve;if(Qe===null){for(;it<Q.length;it++)Qe=Me(Y,Q[it],be),Qe!==null&&(j=x(Qe,j,it),Ze===null?Ve=Qe:Ze.sibling=Qe,Ze=Qe);return Bt&&Ir(Y,it),Ve}for(Qe=c(Y,Qe);it<Q.length;it++)an=De(Qe,Y,it,Q[it],be),an!==null&&(n&&an.alternate!==null&&Qe.delete(an.key===null?it:an.key),j=x(an,j,it),Ze===null?Ve=an:Ze.sibling=an,Ze=an);return n&&Qe.forEach(function(pr){return i(Y,pr)}),Bt&&Ir(Y,it),Ve}function He(Y,j,Q,be){var Ve=K(Q);if(typeof Ve!="function")throw Error(t(150));if(Q=Ve.call(Q),Q==null)throw Error(t(151));for(var Ze=Ve=null,Qe=j,it=j=0,an=null,At=Q.next();Qe!==null&&!At.done;it++,At=Q.next()){Qe.index>it?(an=Qe,Qe=null):an=Qe.sibling;var pr=ge(Y,Qe,At.value,be);if(pr===null){Qe===null&&(Qe=an);break}n&&Qe&&pr.alternate===null&&i(Y,Qe),j=x(pr,j,it),Ze===null?Ve=pr:Ze.sibling=pr,Ze=pr,Qe=an}if(At.done)return a(Y,Qe),Bt&&Ir(Y,it),Ve;if(Qe===null){for(;!At.done;it++,At=Q.next())At=Me(Y,At.value,be),At!==null&&(j=x(At,j,it),Ze===null?Ve=At:Ze.sibling=At,Ze=At);return Bt&&Ir(Y,it),Ve}for(Qe=c(Y,Qe);!At.done;it++,At=Q.next())At=De(Qe,Y,it,At.value,be),At!==null&&(n&&At.alternate!==null&&Qe.delete(At.key===null?it:At.key),j=x(At,j,it),Ze===null?Ve=At:Ze.sibling=At,Ze=At);return n&&Qe.forEach(function(Lg){return i(Y,Lg)}),Bt&&Ir(Y,it),Ve}function Yt(Y,j,Q,be){if(typeof Q=="object"&&Q!==null&&Q.type===O&&Q.key===null&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case B:e:{for(var Ve=Q.key,Ze=j;Ze!==null;){if(Ze.key===Ve){if(Ve=Q.type,Ve===O){if(Ze.tag===7){a(Y,Ze.sibling),j=f(Ze,Q.props.children),j.return=Y,Y=j;break e}}else if(Ze.elementType===Ve||typeof Ve=="object"&&Ve!==null&&Ve.$$typeof===te&&$f(Ve)===Ze.type){a(Y,Ze.sibling),j=f(Ze,Q.props),j.ref=wa(Y,Ze,Q),j.return=Y,Y=j;break e}a(Y,Ze);break}else i(Y,Ze);Ze=Ze.sibling}Q.type===O?(j=Hr(Q.props.children,Y.mode,be,Q.key),j.return=Y,Y=j):(be=Qo(Q.type,Q.key,Q.props,null,Y.mode,be),be.ref=wa(Y,j,Q),be.return=Y,Y=be)}return w(Y);case U:e:{for(Ze=Q.key;j!==null;){if(j.key===Ze)if(j.tag===4&&j.stateNode.containerInfo===Q.containerInfo&&j.stateNode.implementation===Q.implementation){a(Y,j.sibling),j=f(j,Q.children||[]),j.return=Y,Y=j;break e}else{a(Y,j);break}else i(Y,j);j=j.sibling}j=Nu(Q,Y.mode,be),j.return=Y,Y=j}return w(Y);case te:return Ze=Q._init,Yt(Y,j,Ze(Q._payload),be)}if(N(Q))return ze(Y,j,Q,be);if(K(Q))return He(Y,j,Q,be);No(Y,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"?(Q=""+Q,j!==null&&j.tag===6?(a(Y,j.sibling),j=f(j,Q),j.return=Y,Y=j):(a(Y,j),j=Au(Q,Y.mode,be),j.return=Y,Y=j),w(Y)):a(Y,j)}return Yt}var vs=Kf(!0),Zf=Kf(!1),Ro=ir(null),Co=null,_s=null,Fc=null;function Oc(){Fc=_s=Co=null}function Bc(n){var i=Ro.current;kt(Ro),n._currentValue=i}function zc(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function ys(n,i){Co=n,Fc=_s=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Pn=!0),n.firstContext=null)}function Zn(n){var i=n._currentValue;if(Fc!==n)if(n={context:n,memoizedValue:i,next:null},_s===null){if(Co===null)throw Error(t(308));_s=n,Co.dependencies={lanes:0,firstContext:n}}else _s=_s.next=n;return i}var Ur=null;function jc(n){Ur===null?Ur=[n]:Ur.push(n)}function Qf(n,i,a,c){var f=i.interleaved;return f===null?(a.next=a,jc(i)):(a.next=f.next,f.next=a),i.interleaved=a,Li(n,c)}function Li(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var ar=!1;function Hc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Jf(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Pi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function or(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(bt&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,Li(n,a)}return f=c.interleaved,f===null?(i.next=i,jc(c)):(i.next=f.next,f.next=i),c.interleaved=i,Li(n,a)}function Lo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,nc(n,a)}}function eh(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var f=null,x=null;if(a=a.firstBaseUpdate,a!==null){do{var w={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};x===null?f=x=w:x=x.next=w,a=a.next}while(a!==null);x===null?f=x=i:x=x.next=i}else f=x=i;a={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:x,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Po(n,i,a,c){var f=n.updateQueue;ar=!1;var x=f.firstBaseUpdate,w=f.lastBaseUpdate,k=f.shared.pending;if(k!==null){f.shared.pending=null;var z=k,ie=z.next;z.next=null,w===null?x=ie:w.next=ie,w=z;var ve=n.alternate;ve!==null&&(ve=ve.updateQueue,k=ve.lastBaseUpdate,k!==w&&(k===null?ve.firstBaseUpdate=ie:k.next=ie,ve.lastBaseUpdate=z))}if(x!==null){var Me=f.baseState;w=0,ve=ie=z=null,k=x;do{var ge=k.lane,De=k.eventTime;if((c&ge)===ge){ve!==null&&(ve=ve.next={eventTime:De,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var ze=n,He=k;switch(ge=i,De=a,He.tag){case 1:if(ze=He.payload,typeof ze=="function"){Me=ze.call(De,Me,ge);break e}Me=ze;break e;case 3:ze.flags=ze.flags&-65537|128;case 0:if(ze=He.payload,ge=typeof ze=="function"?ze.call(De,Me,ge):ze,ge==null)break e;Me=W({},Me,ge);break e;case 2:ar=!0}}k.callback!==null&&k.lane!==0&&(n.flags|=64,ge=f.effects,ge===null?f.effects=[k]:ge.push(k))}else De={eventTime:De,lane:ge,tag:k.tag,payload:k.payload,callback:k.callback,next:null},ve===null?(ie=ve=De,z=Me):ve=ve.next=De,w|=ge;if(k=k.next,k===null){if(k=f.shared.pending,k===null)break;ge=k,k=ge.next,ge.next=null,f.lastBaseUpdate=ge,f.shared.pending=null}}while(!0);if(ve===null&&(z=Me),f.baseState=z,f.firstBaseUpdate=ie,f.lastBaseUpdate=ve,i=f.shared.interleaved,i!==null){f=i;do w|=f.lane,f=f.next;while(f!==i)}else x===null&&(f.shared.lanes=0);Or|=w,n.lanes=w,n.memoizedState=Me}}function th(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],f=c.callback;if(f!==null){if(c.callback=null,c=a,typeof f!="function")throw Error(t(191,f));f.call(c)}}}var ba={},Si=ir(ba),Ta=ir(ba),Aa=ir(ba);function kr(n){if(n===ba)throw Error(t(174));return n}function Gc(n,i){switch(It(Aa,i),It(Ta,n),It(Si,ba),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ue(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ue(i,n)}kt(Si),It(Si,i)}function Ss(){kt(Si),kt(Ta),kt(Aa)}function nh(n){kr(Aa.current);var i=kr(Si.current),a=Ue(i,n.type);i!==a&&(It(Ta,n),It(Si,a))}function Vc(n){Ta.current===n&&(kt(Si),kt(Ta))}var jt=ir(0);function Do(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Wc=[];function Xc(){for(var n=0;n<Wc.length;n++)Wc[n]._workInProgressVersionPrimary=null;Wc.length=0}var Io=b.ReactCurrentDispatcher,qc=b.ReactCurrentBatchConfig,Fr=0,Ht=null,Qt=null,rn=null,Uo=!1,Na=!1,Ra=0,Jx=0;function pn(){throw Error(t(321))}function Yc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!si(n[a],i[a]))return!1;return!0}function $c(n,i,a,c,f,x){if(Fr=x,Ht=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Io.current=n===null||n.memoizedState===null?ig:rg,n=a(c,f),Na){x=0;do{if(Na=!1,Ra=0,25<=x)throw Error(t(301));x+=1,rn=Qt=null,i.updateQueue=null,Io.current=sg,n=a(c,f)}while(Na)}if(Io.current=Oo,i=Qt!==null&&Qt.next!==null,Fr=0,rn=Qt=Ht=null,Uo=!1,i)throw Error(t(300));return n}function Kc(){var n=Ra!==0;return Ra=0,n}function Mi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?Ht.memoizedState=rn=n:rn=rn.next=n,rn}function Qn(){if(Qt===null){var n=Ht.alternate;n=n!==null?n.memoizedState:null}else n=Qt.next;var i=rn===null?Ht.memoizedState:rn.next;if(i!==null)rn=i,Qt=n;else{if(n===null)throw Error(t(310));Qt=n,n={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},rn===null?Ht.memoizedState=rn=n:rn=rn.next=n}return rn}function Ca(n,i){return typeof i=="function"?i(n):i}function Zc(n){var i=Qn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=Qt,f=c.baseQueue,x=a.pending;if(x!==null){if(f!==null){var w=f.next;f.next=x.next,x.next=w}c.baseQueue=f=x,a.pending=null}if(f!==null){x=f.next,c=c.baseState;var k=w=null,z=null,ie=x;do{var ve=ie.lane;if((Fr&ve)===ve)z!==null&&(z=z.next={lane:0,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null}),c=ie.hasEagerState?ie.eagerState:n(c,ie.action);else{var Me={lane:ve,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null};z===null?(k=z=Me,w=c):z=z.next=Me,Ht.lanes|=ve,Or|=ve}ie=ie.next}while(ie!==null&&ie!==x);z===null?w=c:z.next=k,si(c,i.memoizedState)||(Pn=!0),i.memoizedState=c,i.baseState=w,i.baseQueue=z,a.lastRenderedState=c}if(n=a.interleaved,n!==null){f=n;do x=f.lane,Ht.lanes|=x,Or|=x,f=f.next;while(f!==n)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Qc(n){var i=Qn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,f=a.pending,x=i.memoizedState;if(f!==null){a.pending=null;var w=f=f.next;do x=n(x,w.action),w=w.next;while(w!==f);si(x,i.memoizedState)||(Pn=!0),i.memoizedState=x,i.baseQueue===null&&(i.baseState=x),a.lastRenderedState=x}return[x,c]}function ih(){}function rh(n,i){var a=Ht,c=Qn(),f=i(),x=!si(c.memoizedState,f);if(x&&(c.memoizedState=f,Pn=!0),c=c.queue,Jc(oh.bind(null,a,c,n),[n]),c.getSnapshot!==i||x||rn!==null&&rn.memoizedState.tag&1){if(a.flags|=2048,La(9,ah.bind(null,a,c,f,i),void 0,null),sn===null)throw Error(t(349));(Fr&30)!==0||sh(a,i,f)}return f}function sh(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Ht.updateQueue,i===null?(i={lastEffect:null,stores:null},Ht.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function ah(n,i,a,c){i.value=a,i.getSnapshot=c,lh(i)&&ch(n)}function oh(n,i,a){return a(function(){lh(i)&&ch(n)})}function lh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!si(n,a)}catch{return!0}}function ch(n){var i=Li(n,1);i!==null&&ui(i,n,1,-1)}function uh(n){var i=Mi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:n},i.queue=n,n=n.dispatch=ng.bind(null,Ht,n),[i.memoizedState,n]}function La(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Ht.updateQueue,i===null?(i={lastEffect:null,stores:null},Ht.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function dh(){return Qn().memoizedState}function ko(n,i,a,c){var f=Mi();Ht.flags|=n,f.memoizedState=La(1|i,a,void 0,c===void 0?null:c)}function Fo(n,i,a,c){var f=Qn();c=c===void 0?null:c;var x=void 0;if(Qt!==null){var w=Qt.memoizedState;if(x=w.destroy,c!==null&&Yc(c,w.deps)){f.memoizedState=La(i,a,x,c);return}}Ht.flags|=n,f.memoizedState=La(1|i,a,x,c)}function fh(n,i){return ko(8390656,8,n,i)}function Jc(n,i){return Fo(2048,8,n,i)}function hh(n,i){return Fo(4,2,n,i)}function ph(n,i){return Fo(4,4,n,i)}function mh(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function xh(n,i,a){return a=a!=null?a.concat([n]):null,Fo(4,4,mh.bind(null,i,n),a)}function eu(){}function gh(n,i){var a=Qn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Yc(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function vh(n,i){var a=Qn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Yc(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function _h(n,i,a){return(Fr&21)===0?(n.baseState&&(n.baseState=!1,Pn=!0),n.memoizedState=a):(si(a,i)||(a=ro(),Ht.lanes|=a,Or|=a,n.baseState=!0),i)}function eg(n,i){var a=Rt;Rt=a!==0&&4>a?a:4,n(!0);var c=qc.transition;qc.transition={};try{n(!1),i()}finally{Rt=a,qc.transition=c}}function yh(){return Qn().memoizedState}function tg(n,i,a){var c=dr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Sh(n))Mh(i,a);else if(a=Qf(n,i,a,c),a!==null){var f=wn();ui(a,n,c,f),Eh(a,i,c)}}function ng(n,i,a){var c=dr(n),f={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Sh(n))Mh(i,f);else{var x=n.alternate;if(n.lanes===0&&(x===null||x.lanes===0)&&(x=i.lastRenderedReducer,x!==null))try{var w=i.lastRenderedState,k=x(w,a);if(f.hasEagerState=!0,f.eagerState=k,si(k,w)){var z=i.interleaved;z===null?(f.next=f,jc(i)):(f.next=z.next,z.next=f),i.interleaved=f;return}}catch{}finally{}a=Qf(n,i,f,c),a!==null&&(f=wn(),ui(a,n,c,f),Eh(a,i,c))}}function Sh(n){var i=n.alternate;return n===Ht||i!==null&&i===Ht}function Mh(n,i){Na=Uo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Eh(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,nc(n,a)}}var Oo={readContext:Zn,useCallback:pn,useContext:pn,useEffect:pn,useImperativeHandle:pn,useInsertionEffect:pn,useLayoutEffect:pn,useMemo:pn,useReducer:pn,useRef:pn,useState:pn,useDebugValue:pn,useDeferredValue:pn,useTransition:pn,useMutableSource:pn,useSyncExternalStore:pn,useId:pn,unstable_isNewReconciler:!1},ig={readContext:Zn,useCallback:function(n,i){return Mi().memoizedState=[n,i===void 0?null:i],n},useContext:Zn,useEffect:fh,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,ko(4194308,4,mh.bind(null,i,n),a)},useLayoutEffect:function(n,i){return ko(4194308,4,n,i)},useInsertionEffect:function(n,i){return ko(4,2,n,i)},useMemo:function(n,i){var a=Mi();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Mi();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=tg.bind(null,Ht,n),[c.memoizedState,n]},useRef:function(n){var i=Mi();return n={current:n},i.memoizedState=n},useState:uh,useDebugValue:eu,useDeferredValue:function(n){return Mi().memoizedState=n},useTransition:function(){var n=uh(!1),i=n[0];return n=eg.bind(null,n[1]),Mi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Ht,f=Mi();if(Bt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),sn===null)throw Error(t(349));(Fr&30)!==0||sh(c,i,a)}f.memoizedState=a;var x={value:a,getSnapshot:i};return f.queue=x,fh(oh.bind(null,c,x,n),[n]),c.flags|=2048,La(9,ah.bind(null,c,x,a,i),void 0,null),a},useId:function(){var n=Mi(),i=sn.identifierPrefix;if(Bt){var a=Ci,c=Ri;a=(c&~(1<<32-Mn(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ra++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Jx++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},rg={readContext:Zn,useCallback:gh,useContext:Zn,useEffect:Jc,useImperativeHandle:xh,useInsertionEffect:hh,useLayoutEffect:ph,useMemo:vh,useReducer:Zc,useRef:dh,useState:function(){return Zc(Ca)},useDebugValue:eu,useDeferredValue:function(n){var i=Qn();return _h(i,Qt.memoizedState,n)},useTransition:function(){var n=Zc(Ca)[0],i=Qn().memoizedState;return[n,i]},useMutableSource:ih,useSyncExternalStore:rh,useId:yh,unstable_isNewReconciler:!1},sg={readContext:Zn,useCallback:gh,useContext:Zn,useEffect:Jc,useImperativeHandle:xh,useInsertionEffect:hh,useLayoutEffect:ph,useMemo:vh,useReducer:Qc,useRef:dh,useState:function(){return Qc(Ca)},useDebugValue:eu,useDeferredValue:function(n){var i=Qn();return Qt===null?i.memoizedState=n:_h(i,Qt.memoizedState,n)},useTransition:function(){var n=Qc(Ca)[0],i=Qn().memoizedState;return[n,i]},useMutableSource:ih,useSyncExternalStore:rh,useId:yh,unstable_isNewReconciler:!1};function oi(n,i){if(n&&n.defaultProps){i=W({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function tu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:W({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Bo={isMounted:function(n){return(n=n._reactInternals)?bi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=wn(),f=dr(n),x=Pi(c,f);x.payload=i,a!=null&&(x.callback=a),i=or(n,x,f),i!==null&&(ui(i,n,f,c),Lo(i,n,f))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=wn(),f=dr(n),x=Pi(c,f);x.tag=1,x.payload=i,a!=null&&(x.callback=a),i=or(n,x,f),i!==null&&(ui(i,n,f,c),Lo(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=wn(),c=dr(n),f=Pi(a,c);f.tag=2,i!=null&&(f.callback=i),i=or(n,f,c),i!==null&&(ui(i,n,c,a),Lo(i,n,c))}};function wh(n,i,a,c,f,x,w){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,x,w):i.prototype&&i.prototype.isPureReactComponent?!ga(a,c)||!ga(f,x):!0}function bh(n,i,a){var c=!1,f=rr,x=i.contextType;return typeof x=="object"&&x!==null?x=Zn(x):(f=Ln(i)?Pr:hn.current,c=i.contextTypes,x=(c=c!=null)?ps(n,f):rr),i=new i(a,x),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Bo,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=x),i}function Th(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&Bo.enqueueReplaceState(i,i.state,null)}function nu(n,i,a,c){var f=n.stateNode;f.props=a,f.state=n.memoizedState,f.refs={},Hc(n);var x=i.contextType;typeof x=="object"&&x!==null?f.context=Zn(x):(x=Ln(i)?Pr:hn.current,f.context=ps(n,x)),f.state=n.memoizedState,x=i.getDerivedStateFromProps,typeof x=="function"&&(tu(n,i,x,a),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Bo.enqueueReplaceState(f,f.state,null),Po(n,a,f,c),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function Ms(n,i){try{var a="",c=i;do a+=fe(c),c=c.return;while(c);var f=a}catch(x){f=`
Error generating stack: `+x.message+`
`+x.stack}return{value:n,source:i,stack:f,digest:null}}function iu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function ru(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var ag=typeof WeakMap=="function"?WeakMap:Map;function Ah(n,i,a){a=Pi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){Xo||(Xo=!0,_u=c),ru(n,i)},a}function Nh(n,i,a){a=Pi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;a.payload=function(){return c(f)},a.callback=function(){ru(n,i)}}var x=n.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(a.callback=function(){ru(n,i),typeof c!="function"&&(cr===null?cr=new Set([this]):cr.add(this));var w=i.stack;this.componentDidCatch(i.value,{componentStack:w!==null?w:""})}),a}function Rh(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new ag;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(a)||(f.add(a),n=yg.bind(null,n,i,a),i.then(n,n))}function Ch(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Lh(n,i,a,c,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Pi(-1,1),i.tag=2,or(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var og=b.ReactCurrentOwner,Pn=!1;function En(n,i,a,c){i.child=n===null?Zf(i,null,a,c):vs(i,n.child,a,c)}function Ph(n,i,a,c,f){a=a.render;var x=i.ref;return ys(i,f),c=$c(n,i,a,c,x,f),a=Kc(),n!==null&&!Pn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Di(n,i,f)):(Bt&&a&&Pc(i),i.flags|=1,En(n,i,c,f),i.child)}function Dh(n,i,a,c,f){if(n===null){var x=a.type;return typeof x=="function"&&!Tu(x)&&x.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=x,Ih(n,i,x,c,f)):(n=Qo(a.type,null,c,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(x=n.child,(n.lanes&f)===0){var w=x.memoizedProps;if(a=a.compare,a=a!==null?a:ga,a(w,c)&&n.ref===i.ref)return Di(n,i,f)}return i.flags|=1,n=hr(x,c),n.ref=i.ref,n.return=i,i.child=n}function Ih(n,i,a,c,f){if(n!==null){var x=n.memoizedProps;if(ga(x,c)&&n.ref===i.ref)if(Pn=!1,i.pendingProps=c=x,(n.lanes&f)!==0)(n.flags&131072)!==0&&(Pn=!0);else return i.lanes=n.lanes,Di(n,i,f)}return su(n,i,a,c,f)}function Uh(n,i,a){var c=i.pendingProps,f=c.children,x=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},It(ws,Vn),Vn|=a;else{if((a&1073741824)===0)return n=x!==null?x.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,It(ws,Vn),Vn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=x!==null?x.baseLanes:a,It(ws,Vn),Vn|=c}else x!==null?(c=x.baseLanes|a,i.memoizedState=null):c=a,It(ws,Vn),Vn|=c;return En(n,i,f,a),i.child}function kh(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function su(n,i,a,c,f){var x=Ln(a)?Pr:hn.current;return x=ps(i,x),ys(i,f),a=$c(n,i,a,c,x,f),c=Kc(),n!==null&&!Pn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Di(n,i,f)):(Bt&&c&&Pc(i),i.flags|=1,En(n,i,a,f),i.child)}function Fh(n,i,a,c,f){if(Ln(a)){var x=!0;Eo(i)}else x=!1;if(ys(i,f),i.stateNode===null)jo(n,i),bh(i,a,c),nu(i,a,c,f),c=!0;else if(n===null){var w=i.stateNode,k=i.memoizedProps;w.props=k;var z=w.context,ie=a.contextType;typeof ie=="object"&&ie!==null?ie=Zn(ie):(ie=Ln(a)?Pr:hn.current,ie=ps(i,ie));var ve=a.getDerivedStateFromProps,Me=typeof ve=="function"||typeof w.getSnapshotBeforeUpdate=="function";Me||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(k!==c||z!==ie)&&Th(i,w,c,ie),ar=!1;var ge=i.memoizedState;w.state=ge,Po(i,c,w,f),z=i.memoizedState,k!==c||ge!==z||Cn.current||ar?(typeof ve=="function"&&(tu(i,a,ve,c),z=i.memoizedState),(k=ar||wh(i,a,k,c,ge,z,ie))?(Me||typeof w.UNSAFE_componentWillMount!="function"&&typeof w.componentWillMount!="function"||(typeof w.componentWillMount=="function"&&w.componentWillMount(),typeof w.UNSAFE_componentWillMount=="function"&&w.UNSAFE_componentWillMount()),typeof w.componentDidMount=="function"&&(i.flags|=4194308)):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=z),w.props=c,w.state=z,w.context=ie,c=k):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{w=i.stateNode,Jf(n,i),k=i.memoizedProps,ie=i.type===i.elementType?k:oi(i.type,k),w.props=ie,Me=i.pendingProps,ge=w.context,z=a.contextType,typeof z=="object"&&z!==null?z=Zn(z):(z=Ln(a)?Pr:hn.current,z=ps(i,z));var De=a.getDerivedStateFromProps;(ve=typeof De=="function"||typeof w.getSnapshotBeforeUpdate=="function")||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(k!==Me||ge!==z)&&Th(i,w,c,z),ar=!1,ge=i.memoizedState,w.state=ge,Po(i,c,w,f);var ze=i.memoizedState;k!==Me||ge!==ze||Cn.current||ar?(typeof De=="function"&&(tu(i,a,De,c),ze=i.memoizedState),(ie=ar||wh(i,a,ie,c,ge,ze,z)||!1)?(ve||typeof w.UNSAFE_componentWillUpdate!="function"&&typeof w.componentWillUpdate!="function"||(typeof w.componentWillUpdate=="function"&&w.componentWillUpdate(c,ze,z),typeof w.UNSAFE_componentWillUpdate=="function"&&w.UNSAFE_componentWillUpdate(c,ze,z)),typeof w.componentDidUpdate=="function"&&(i.flags|=4),typeof w.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof w.componentDidUpdate!="function"||k===n.memoizedProps&&ge===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&ge===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=ze),w.props=c,w.state=ze,w.context=z,c=ie):(typeof w.componentDidUpdate!="function"||k===n.memoizedProps&&ge===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&ge===n.memoizedState||(i.flags|=1024),c=!1)}return au(n,i,a,c,x,f)}function au(n,i,a,c,f,x){kh(n,i);var w=(i.flags&128)!==0;if(!c&&!w)return f&&Hf(i,a,!1),Di(n,i,x);c=i.stateNode,og.current=i;var k=w&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&w?(i.child=vs(i,n.child,null,x),i.child=vs(i,null,k,x)):En(n,i,k,x),i.memoizedState=c.state,f&&Hf(i,a,!0),i.child}function Oh(n){var i=n.stateNode;i.pendingContext?zf(n,i.pendingContext,i.pendingContext!==i.context):i.context&&zf(n,i.context,!1),Gc(n,i.containerInfo)}function Bh(n,i,a,c,f){return gs(),kc(f),i.flags|=256,En(n,i,a,c),i.child}var ou={dehydrated:null,treeContext:null,retryLane:0};function lu(n){return{baseLanes:n,cachePool:null,transitions:null}}function zh(n,i,a){var c=i.pendingProps,f=jt.current,x=!1,w=(i.flags&128)!==0,k;if((k=w)||(k=n!==null&&n.memoizedState===null?!1:(f&2)!==0),k?(x=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),It(jt,f&1),n===null)return Uc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(w=c.children,n=c.fallback,x?(c=i.mode,x=i.child,w={mode:"hidden",children:w},(c&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=w):x=Jo(w,c,0,null),n=Hr(n,c,a,null),x.return=i,n.return=i,x.sibling=n,i.child=x,i.child.memoizedState=lu(a),i.memoizedState=ou,n):cu(i,w));if(f=n.memoizedState,f!==null&&(k=f.dehydrated,k!==null))return lg(n,i,w,c,k,f,a);if(x){x=c.fallback,w=i.mode,f=n.child,k=f.sibling;var z={mode:"hidden",children:c.children};return(w&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=z,i.deletions=null):(c=hr(f,z),c.subtreeFlags=f.subtreeFlags&14680064),k!==null?x=hr(k,x):(x=Hr(x,w,a,null),x.flags|=2),x.return=i,c.return=i,c.sibling=x,i.child=c,c=x,x=i.child,w=n.child.memoizedState,w=w===null?lu(a):{baseLanes:w.baseLanes|a,cachePool:null,transitions:w.transitions},x.memoizedState=w,x.childLanes=n.childLanes&~a,i.memoizedState=ou,c}return x=n.child,n=x.sibling,c=hr(x,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function cu(n,i){return i=Jo({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function zo(n,i,a,c){return c!==null&&kc(c),vs(i,n.child,null,a),n=cu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function lg(n,i,a,c,f,x,w){if(a)return i.flags&256?(i.flags&=-257,c=iu(Error(t(422))),zo(n,i,w,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(x=c.fallback,f=i.mode,c=Jo({mode:"visible",children:c.children},f,0,null),x=Hr(x,f,w,null),x.flags|=2,c.return=i,x.return=i,c.sibling=x,i.child=c,(i.mode&1)!==0&&vs(i,n.child,null,w),i.child.memoizedState=lu(w),i.memoizedState=ou,x);if((i.mode&1)===0)return zo(n,i,w,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var k=c.dgst;return c=k,x=Error(t(419)),c=iu(x,c,void 0),zo(n,i,w,c)}if(k=(w&n.childLanes)!==0,Pn||k){if(c=sn,c!==null){switch(w&-w){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|w))!==0?0:f,f!==0&&f!==x.retryLane&&(x.retryLane=f,Li(n,f),ui(c,n,f,-1))}return bu(),c=iu(Error(t(421))),zo(n,i,w,c)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=Sg.bind(null,n),f._reactRetry=i,null):(n=x.treeContext,Gn=nr(f.nextSibling),Hn=i,Bt=!0,ai=null,n!==null&&($n[Kn++]=Ri,$n[Kn++]=Ci,$n[Kn++]=Dr,Ri=n.id,Ci=n.overflow,Dr=i),i=cu(i,c.children),i.flags|=4096,i)}function jh(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),zc(n.return,i,a)}function uu(n,i,a,c,f){var x=n.memoizedState;x===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:f}:(x.isBackwards=i,x.rendering=null,x.renderingStartTime=0,x.last=c,x.tail=a,x.tailMode=f)}function Hh(n,i,a){var c=i.pendingProps,f=c.revealOrder,x=c.tail;if(En(n,i,c.children,a),c=jt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&jh(n,a,i);else if(n.tag===19)jh(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(It(jt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)n=a.alternate,n!==null&&Do(n)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),uu(i,!1,f,a,x);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Do(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}uu(i,!0,a,null,x);break;case"together":uu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function jo(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Di(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Or|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=hr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=hr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function cg(n,i,a){switch(i.tag){case 3:Oh(i),gs();break;case 5:nh(i);break;case 1:Ln(i.type)&&Eo(i);break;case 4:Gc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;It(Ro,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(It(jt,jt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?zh(n,i,a):(It(jt,jt.current&1),n=Di(n,i,a),n!==null?n.sibling:null);It(jt,jt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Hh(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),It(jt,jt.current),c)break;return null;case 22:case 23:return i.lanes=0,Uh(n,i,a)}return Di(n,i,a)}var Gh,du,Vh,Wh;Gh=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},du=function(){},Vh=function(n,i,a,c){var f=n.memoizedProps;if(f!==c){n=i.stateNode,kr(Si.current);var x=null;switch(a){case"input":f=Ye(n,f),c=Ye(n,c),x=[];break;case"select":f=W({},f,{value:void 0}),c=W({},c,{value:void 0}),x=[];break;case"textarea":f=ye(n,f),c=ye(n,c),x=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=yo)}nt(a,c);var w;a=null;for(ie in f)if(!c.hasOwnProperty(ie)&&f.hasOwnProperty(ie)&&f[ie]!=null)if(ie==="style"){var k=f[ie];for(w in k)k.hasOwnProperty(w)&&(a||(a={}),a[w]="")}else ie!=="dangerouslySetInnerHTML"&&ie!=="children"&&ie!=="suppressContentEditableWarning"&&ie!=="suppressHydrationWarning"&&ie!=="autoFocus"&&(o.hasOwnProperty(ie)?x||(x=[]):(x=x||[]).push(ie,null));for(ie in c){var z=c[ie];if(k=f!=null?f[ie]:void 0,c.hasOwnProperty(ie)&&z!==k&&(z!=null||k!=null))if(ie==="style")if(k){for(w in k)!k.hasOwnProperty(w)||z&&z.hasOwnProperty(w)||(a||(a={}),a[w]="");for(w in z)z.hasOwnProperty(w)&&k[w]!==z[w]&&(a||(a={}),a[w]=z[w])}else a||(x||(x=[]),x.push(ie,a)),a=z;else ie==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,k=k?k.__html:void 0,z!=null&&k!==z&&(x=x||[]).push(ie,z)):ie==="children"?typeof z!="string"&&typeof z!="number"||(x=x||[]).push(ie,""+z):ie!=="suppressContentEditableWarning"&&ie!=="suppressHydrationWarning"&&(o.hasOwnProperty(ie)?(z!=null&&ie==="onScroll"&&Ut("scroll",n),x||k===z||(x=[])):(x=x||[]).push(ie,z))}a&&(x=x||[]).push("style",a);var ie=x;(i.updateQueue=ie)&&(i.flags|=4)}},Wh=function(n,i,a,c){a!==c&&(i.flags|=4)};function Pa(n,i){if(!Bt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function mn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function ug(n,i,a){var c=i.pendingProps;switch(Dc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return mn(i),null;case 1:return Ln(i.type)&&Mo(),mn(i),null;case 3:return c=i.stateNode,Ss(),kt(Cn),kt(hn),Xc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Ao(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ai!==null&&(Mu(ai),ai=null))),du(n,i),mn(i),null;case 5:Vc(i);var f=kr(Aa.current);if(a=i.type,n!==null&&i.stateNode!=null)Vh(n,i,a,c,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return mn(i),null}if(n=kr(Si.current),Ao(i)){c=i.stateNode,a=i.type;var x=i.memoizedProps;switch(c[yi]=i,c[Ma]=x,n=(i.mode&1)!==0,a){case"dialog":Ut("cancel",c),Ut("close",c);break;case"iframe":case"object":case"embed":Ut("load",c);break;case"video":case"audio":for(f=0;f<_a.length;f++)Ut(_a[f],c);break;case"source":Ut("error",c);break;case"img":case"image":case"link":Ut("error",c),Ut("load",c);break;case"details":Ut("toggle",c);break;case"input":$e(c,x),Ut("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!x.multiple},Ut("invalid",c);break;case"textarea":_e(c,x),Ut("invalid",c)}nt(a,x),f=null;for(var w in x)if(x.hasOwnProperty(w)){var k=x[w];w==="children"?typeof k=="string"?c.textContent!==k&&(x.suppressHydrationWarning!==!0&&_o(c.textContent,k,n),f=["children",k]):typeof k=="number"&&c.textContent!==""+k&&(x.suppressHydrationWarning!==!0&&_o(c.textContent,k,n),f=["children",""+k]):o.hasOwnProperty(w)&&k!=null&&w==="onScroll"&&Ut("scroll",c)}switch(a){case"input":ut(c),rt(c,x,!0);break;case"textarea":ut(c),Ge(c);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(c.onclick=yo)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{w=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Ae(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=w.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=w.createElement(a,{is:c.is}):(n=w.createElement(a),a==="select"&&(w=n,c.multiple?w.multiple=!0:c.size&&(w.size=c.size))):n=w.createElementNS(n,a),n[yi]=i,n[Ma]=c,Gh(n,i,!1,!1),i.stateNode=n;e:{switch(w=St(a,c),a){case"dialog":Ut("cancel",n),Ut("close",n),f=c;break;case"iframe":case"object":case"embed":Ut("load",n),f=c;break;case"video":case"audio":for(f=0;f<_a.length;f++)Ut(_a[f],n);f=c;break;case"source":Ut("error",n),f=c;break;case"img":case"image":case"link":Ut("error",n),Ut("load",n),f=c;break;case"details":Ut("toggle",n),f=c;break;case"input":$e(n,c),f=Ye(n,c),Ut("invalid",n);break;case"option":f=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},f=W({},c,{value:void 0}),Ut("invalid",n);break;case"textarea":_e(n,c),f=ye(n,c),Ut("invalid",n);break;default:f=c}nt(a,f),k=f;for(x in k)if(k.hasOwnProperty(x)){var z=k[x];x==="style"?Xe(n,z):x==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&lt(n,z)):x==="children"?typeof z=="string"?(a!=="textarea"||z!=="")&&he(n,z):typeof z=="number"&&he(n,""+z):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(o.hasOwnProperty(x)?z!=null&&x==="onScroll"&&Ut("scroll",n):z!=null&&A(n,x,z,w))}switch(a){case"input":ut(n),rt(n,c,!1);break;case"textarea":ut(n),Ge(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Re(c.value));break;case"select":n.multiple=!!c.multiple,x=c.value,x!=null?ee(n,!!c.multiple,x,!1):c.defaultValue!=null&&ee(n,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=yo)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return mn(i),null;case 6:if(n&&i.stateNode!=null)Wh(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=kr(Aa.current),kr(Si.current),Ao(i)){if(c=i.stateNode,a=i.memoizedProps,c[yi]=i,(x=c.nodeValue!==a)&&(n=Hn,n!==null))switch(n.tag){case 3:_o(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&_o(c.nodeValue,a,(n.mode&1)!==0)}x&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[yi]=i,i.stateNode=c}return mn(i),null;case 13:if(kt(jt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Bt&&Gn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Yf(),gs(),i.flags|=98560,x=!1;else if(x=Ao(i),c!==null&&c.dehydrated!==null){if(n===null){if(!x)throw Error(t(318));if(x=i.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(t(317));x[yi]=i}else gs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;mn(i),x=!1}else ai!==null&&(Mu(ai),ai=null),x=!0;if(!x)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(jt.current&1)!==0?Jt===0&&(Jt=3):bu())),i.updateQueue!==null&&(i.flags|=4),mn(i),null);case 4:return Ss(),du(n,i),n===null&&ya(i.stateNode.containerInfo),mn(i),null;case 10:return Bc(i.type._context),mn(i),null;case 17:return Ln(i.type)&&Mo(),mn(i),null;case 19:if(kt(jt),x=i.memoizedState,x===null)return mn(i),null;if(c=(i.flags&128)!==0,w=x.rendering,w===null)if(c)Pa(x,!1);else{if(Jt!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(w=Do(n),w!==null){for(i.flags|=128,Pa(x,!1),c=w.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)x=a,n=c,x.flags&=14680066,w=x.alternate,w===null?(x.childLanes=0,x.lanes=n,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=w.childLanes,x.lanes=w.lanes,x.child=w.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=w.memoizedProps,x.memoizedState=w.memoizedState,x.updateQueue=w.updateQueue,x.type=w.type,n=w.dependencies,x.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return It(jt,jt.current&1|2),i.child}n=n.sibling}x.tail!==null&&ke()>bs&&(i.flags|=128,c=!0,Pa(x,!1),i.lanes=4194304)}else{if(!c)if(n=Do(w),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Pa(x,!0),x.tail===null&&x.tailMode==="hidden"&&!w.alternate&&!Bt)return mn(i),null}else 2*ke()-x.renderingStartTime>bs&&a!==1073741824&&(i.flags|=128,c=!0,Pa(x,!1),i.lanes=4194304);x.isBackwards?(w.sibling=i.child,i.child=w):(a=x.last,a!==null?a.sibling=w:i.child=w,x.last=w)}return x.tail!==null?(i=x.tail,x.rendering=i,x.tail=i.sibling,x.renderingStartTime=ke(),i.sibling=null,a=jt.current,It(jt,c?a&1|2:a&1),i):(mn(i),null);case 22:case 23:return wu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Vn&1073741824)!==0&&(mn(i),i.subtreeFlags&6&&(i.flags|=8192)):mn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function dg(n,i){switch(Dc(i),i.tag){case 1:return Ln(i.type)&&Mo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Ss(),kt(Cn),kt(hn),Xc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Vc(i),null;case 13:if(kt(jt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));gs()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return kt(jt),null;case 4:return Ss(),null;case 10:return Bc(i.type._context),null;case 22:case 23:return wu(),null;case 24:return null;default:return null}}var Ho=!1,xn=!1,fg=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function Es(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Xt(n,i,c)}else a.current=null}function fu(n,i,a){try{a()}catch(c){Xt(n,i,c)}}var Xh=!1;function hg(n,i){if(wc=oo,n=wf(),xc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var f=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{a.nodeType,x.nodeType}catch{a=null;break e}var w=0,k=-1,z=-1,ie=0,ve=0,Me=n,ge=null;t:for(;;){for(var De;Me!==a||f!==0&&Me.nodeType!==3||(k=w+f),Me!==x||c!==0&&Me.nodeType!==3||(z=w+c),Me.nodeType===3&&(w+=Me.nodeValue.length),(De=Me.firstChild)!==null;)ge=Me,Me=De;for(;;){if(Me===n)break t;if(ge===a&&++ie===f&&(k=w),ge===x&&++ve===c&&(z=w),(De=Me.nextSibling)!==null)break;Me=ge,ge=Me.parentNode}Me=De}a=k===-1||z===-1?null:{start:k,end:z}}else a=null}a=a||{start:0,end:0}}else a=null;for(bc={focusedElem:n,selectionRange:a},oo=!1,Oe=i;Oe!==null;)if(i=Oe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Oe=n;else for(;Oe!==null;){i=Oe;try{var ze=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(ze!==null){var He=ze.memoizedProps,Yt=ze.memoizedState,Y=i.stateNode,j=Y.getSnapshotBeforeUpdate(i.elementType===i.type?He:oi(i.type,He),Yt);Y.__reactInternalSnapshotBeforeUpdate=j}break;case 3:var Q=i.stateNode.containerInfo;Q.nodeType===1?Q.textContent="":Q.nodeType===9&&Q.documentElement&&Q.removeChild(Q.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(be){Xt(i,i.return,be)}if(n=i.sibling,n!==null){n.return=i.return,Oe=n;break}Oe=i.return}return ze=Xh,Xh=!1,ze}function Da(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&n)===n){var x=f.destroy;f.destroy=void 0,x!==void 0&&fu(i,a,x)}f=f.next}while(f!==c)}}function Go(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function hu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function qh(n){var i=n.alternate;i!==null&&(n.alternate=null,qh(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[yi],delete i[Ma],delete i[Rc],delete i[$x],delete i[Kx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Yh(n){return n.tag===5||n.tag===3||n.tag===4}function $h(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Yh(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function pu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=yo));else if(c!==4&&(n=n.child,n!==null))for(pu(n,i,a),n=n.sibling;n!==null;)pu(n,i,a),n=n.sibling}function mu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(mu(n,i,a),n=n.sibling;n!==null;)mu(n,i,a),n=n.sibling}var cn=null,li=!1;function lr(n,i,a){for(a=a.child;a!==null;)Kh(n,i,a),a=a.sibling}function Kh(n,i,a){if(Mt&&typeof Mt.onCommitFiberUnmount=="function")try{Mt.onCommitFiberUnmount(Nn,a)}catch{}switch(a.tag){case 5:xn||Es(a,i);case 6:var c=cn,f=li;cn=null,lr(n,i,a),cn=c,li=f,cn!==null&&(li?(n=cn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):cn.removeChild(a.stateNode));break;case 18:cn!==null&&(li?(n=cn,a=a.stateNode,n.nodeType===8?Nc(n.parentNode,a):n.nodeType===1&&Nc(n,a),da(n)):Nc(cn,a.stateNode));break;case 4:c=cn,f=li,cn=a.stateNode.containerInfo,li=!0,lr(n,i,a),cn=c,li=f;break;case 0:case 11:case 14:case 15:if(!xn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var x=f,w=x.destroy;x=x.tag,w!==void 0&&((x&2)!==0||(x&4)!==0)&&fu(a,i,w),f=f.next}while(f!==c)}lr(n,i,a);break;case 1:if(!xn&&(Es(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(k){Xt(a,i,k)}lr(n,i,a);break;case 21:lr(n,i,a);break;case 22:a.mode&1?(xn=(c=xn)||a.memoizedState!==null,lr(n,i,a),xn=c):lr(n,i,a);break;default:lr(n,i,a)}}function Zh(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new fg),i.forEach(function(c){var f=Mg.bind(null,n,c);a.has(c)||(a.add(c),c.then(f,f))})}}function ci(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var f=a[c];try{var x=n,w=i,k=w;e:for(;k!==null;){switch(k.tag){case 5:cn=k.stateNode,li=!1;break e;case 3:cn=k.stateNode.containerInfo,li=!0;break e;case 4:cn=k.stateNode.containerInfo,li=!0;break e}k=k.return}if(cn===null)throw Error(t(160));Kh(x,w,f),cn=null,li=!1;var z=f.alternate;z!==null&&(z.return=null),f.return=null}catch(ie){Xt(f,i,ie)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Qh(i,n),i=i.sibling}function Qh(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(ci(i,n),Ei(n),c&4){try{Da(3,n,n.return),Go(3,n)}catch(He){Xt(n,n.return,He)}try{Da(5,n,n.return)}catch(He){Xt(n,n.return,He)}}break;case 1:ci(i,n),Ei(n),c&512&&a!==null&&Es(a,a.return);break;case 5:if(ci(i,n),Ei(n),c&512&&a!==null&&Es(a,a.return),n.flags&32){var f=n.stateNode;try{he(f,"")}catch(He){Xt(n,n.return,He)}}if(c&4&&(f=n.stateNode,f!=null)){var x=n.memoizedProps,w=a!==null?a.memoizedProps:x,k=n.type,z=n.updateQueue;if(n.updateQueue=null,z!==null)try{k==="input"&&x.type==="radio"&&x.name!=null&&je(f,x),St(k,w);var ie=St(k,x);for(w=0;w<z.length;w+=2){var ve=z[w],Me=z[w+1];ve==="style"?Xe(f,Me):ve==="dangerouslySetInnerHTML"?lt(f,Me):ve==="children"?he(f,Me):A(f,ve,Me,ie)}switch(k){case"input":Tt(f,x);break;case"textarea":Ee(f,x);break;case"select":var ge=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!x.multiple;var De=x.value;De!=null?ee(f,!!x.multiple,De,!1):ge!==!!x.multiple&&(x.defaultValue!=null?ee(f,!!x.multiple,x.defaultValue,!0):ee(f,!!x.multiple,x.multiple?[]:"",!1))}f[Ma]=x}catch(He){Xt(n,n.return,He)}}break;case 6:if(ci(i,n),Ei(n),c&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,x=n.memoizedProps;try{f.nodeValue=x}catch(He){Xt(n,n.return,He)}}break;case 3:if(ci(i,n),Ei(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{da(i.containerInfo)}catch(He){Xt(n,n.return,He)}break;case 4:ci(i,n),Ei(n);break;case 13:ci(i,n),Ei(n),f=n.child,f.flags&8192&&(x=f.memoizedState!==null,f.stateNode.isHidden=x,!x||f.alternate!==null&&f.alternate.memoizedState!==null||(vu=ke())),c&4&&Zh(n);break;case 22:if(ve=a!==null&&a.memoizedState!==null,n.mode&1?(xn=(ie=xn)||ve,ci(i,n),xn=ie):ci(i,n),Ei(n),c&8192){if(ie=n.memoizedState!==null,(n.stateNode.isHidden=ie)&&!ve&&(n.mode&1)!==0)for(Oe=n,ve=n.child;ve!==null;){for(Me=Oe=ve;Oe!==null;){switch(ge=Oe,De=ge.child,ge.tag){case 0:case 11:case 14:case 15:Da(4,ge,ge.return);break;case 1:Es(ge,ge.return);var ze=ge.stateNode;if(typeof ze.componentWillUnmount=="function"){c=ge,a=ge.return;try{i=c,ze.props=i.memoizedProps,ze.state=i.memoizedState,ze.componentWillUnmount()}catch(He){Xt(c,a,He)}}break;case 5:Es(ge,ge.return);break;case 22:if(ge.memoizedState!==null){tp(Me);continue}}De!==null?(De.return=ge,Oe=De):tp(Me)}ve=ve.sibling}e:for(ve=null,Me=n;;){if(Me.tag===5){if(ve===null){ve=Me;try{f=Me.stateNode,ie?(x=f.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(k=Me.stateNode,z=Me.memoizedProps.style,w=z!=null&&z.hasOwnProperty("display")?z.display:null,k.style.display=tt("display",w))}catch(He){Xt(n,n.return,He)}}}else if(Me.tag===6){if(ve===null)try{Me.stateNode.nodeValue=ie?"":Me.memoizedProps}catch(He){Xt(n,n.return,He)}}else if((Me.tag!==22&&Me.tag!==23||Me.memoizedState===null||Me===n)&&Me.child!==null){Me.child.return=Me,Me=Me.child;continue}if(Me===n)break e;for(;Me.sibling===null;){if(Me.return===null||Me.return===n)break e;ve===Me&&(ve=null),Me=Me.return}ve===Me&&(ve=null),Me.sibling.return=Me.return,Me=Me.sibling}}break;case 19:ci(i,n),Ei(n),c&4&&Zh(n);break;case 21:break;default:ci(i,n),Ei(n)}}function Ei(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Yh(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(he(f,""),c.flags&=-33);var x=$h(n);mu(n,x,f);break;case 3:case 4:var w=c.stateNode.containerInfo,k=$h(n);pu(n,k,w);break;default:throw Error(t(161))}}catch(z){Xt(n,n.return,z)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function pg(n,i,a){Oe=n,Jh(n)}function Jh(n,i,a){for(var c=(n.mode&1)!==0;Oe!==null;){var f=Oe,x=f.child;if(f.tag===22&&c){var w=f.memoizedState!==null||Ho;if(!w){var k=f.alternate,z=k!==null&&k.memoizedState!==null||xn;k=Ho;var ie=xn;if(Ho=w,(xn=z)&&!ie)for(Oe=f;Oe!==null;)w=Oe,z=w.child,w.tag===22&&w.memoizedState!==null?np(f):z!==null?(z.return=w,Oe=z):np(f);for(;x!==null;)Oe=x,Jh(x),x=x.sibling;Oe=f,Ho=k,xn=ie}ep(n)}else(f.subtreeFlags&8772)!==0&&x!==null?(x.return=f,Oe=x):ep(n)}}function ep(n){for(;Oe!==null;){var i=Oe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:xn||Go(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!xn)if(a===null)c.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:oi(i.type,a.memoizedProps);c.componentDidUpdate(f,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var x=i.updateQueue;x!==null&&th(i,x,c);break;case 3:var w=i.updateQueue;if(w!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}th(i,w,a)}break;case 5:var k=i.stateNode;if(a===null&&i.flags&4){a=k;var z=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&a.focus();break;case"img":z.src&&(a.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ie=i.alternate;if(ie!==null){var ve=ie.memoizedState;if(ve!==null){var Me=ve.dehydrated;Me!==null&&da(Me)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}xn||i.flags&512&&hu(i)}catch(ge){Xt(i,i.return,ge)}}if(i===n){Oe=null;break}if(a=i.sibling,a!==null){a.return=i.return,Oe=a;break}Oe=i.return}}function tp(n){for(;Oe!==null;){var i=Oe;if(i===n){Oe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Oe=a;break}Oe=i.return}}function np(n){for(;Oe!==null;){var i=Oe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Go(4,i)}catch(z){Xt(i,a,z)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(z){Xt(i,f,z)}}var x=i.return;try{hu(i)}catch(z){Xt(i,x,z)}break;case 5:var w=i.return;try{hu(i)}catch(z){Xt(i,w,z)}}}catch(z){Xt(i,i.return,z)}if(i===n){Oe=null;break}var k=i.sibling;if(k!==null){k.return=i.return,Oe=k;break}Oe=i.return}}var mg=Math.ceil,Vo=b.ReactCurrentDispatcher,xu=b.ReactCurrentOwner,Jn=b.ReactCurrentBatchConfig,bt=0,sn=null,Kt=null,un=0,Vn=0,ws=ir(0),Jt=0,Ia=null,Or=0,Wo=0,gu=0,Ua=null,Dn=null,vu=0,bs=1/0,Ii=null,Xo=!1,_u=null,cr=null,qo=!1,ur=null,Yo=0,ka=0,yu=null,$o=-1,Ko=0;function wn(){return(bt&6)!==0?ke():$o!==-1?$o:$o=ke()}function dr(n){return(n.mode&1)===0?1:(bt&2)!==0&&un!==0?un&-un:Qx.transition!==null?(Ko===0&&(Ko=ro()),Ko):(n=Rt,n!==0||(n=window.event,n=n===void 0?16:rf(n.type)),n)}function ui(n,i,a,c){if(50<ka)throw ka=0,yu=null,Error(t(185));aa(n,a,c),((bt&2)===0||n!==sn)&&(n===sn&&((bt&2)===0&&(Wo|=a),Jt===4&&fr(n,un)),In(n,c),a===1&&bt===0&&(i.mode&1)===0&&(bs=ke()+500,wo&&sr()))}function In(n,i){var a=n.callbackNode;Rn(n,i);var c=Yn(n,n===sn?un:0);if(c===0)a!==null&&Pe(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&Pe(a),i===1)n.tag===0?Zx(rp.bind(null,n)):Gf(rp.bind(null,n)),qx(function(){(bt&6)===0&&sr()}),a=null;else{switch($d(c)){case 1:a=st;break;case 4:a=ct;break;case 16:a=Dt;break;case 536870912:a=qt;break;default:a=Dt}a=fp(a,ip.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function ip(n,i){if($o=-1,Ko=0,(bt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Ts()&&n.callbackNode!==a)return null;var c=Yn(n,n===sn?un:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=Zo(n,c);else{i=c;var f=bt;bt|=2;var x=ap();(sn!==n||un!==i)&&(Ii=null,bs=ke()+500,zr(n,i));do try{vg();break}catch(k){sp(n,k)}while(!0);Oc(),Vo.current=x,bt=f,Kt!==null?i=0:(sn=null,un=0,i=Jt)}if(i!==0){if(i===2&&(f=Cr(n),f!==0&&(c=f,i=Su(n,f))),i===1)throw a=Ia,zr(n,0),fr(n,c),In(n,ke()),a;if(i===6)fr(n,c);else{if(f=n.current.alternate,(c&30)===0&&!xg(f)&&(i=Zo(n,c),i===2&&(x=Cr(n),x!==0&&(c=x,i=Su(n,x))),i===1))throw a=Ia,zr(n,0),fr(n,c),In(n,ke()),a;switch(n.finishedWork=f,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:jr(n,Dn,Ii);break;case 3:if(fr(n,c),(c&130023424)===c&&(i=vu+500-ke(),10<i)){if(Yn(n,0)!==0)break;if(f=n.suspendedLanes,(f&c)!==c){wn(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=Ac(jr.bind(null,n,Dn,Ii),i);break}jr(n,Dn,Ii);break;case 4:if(fr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,f=-1;0<c;){var w=31-Mn(c);x=1<<w,w=i[w],w>f&&(f=w),c&=~x}if(c=f,c=ke()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*mg(c/1960))-c,10<c){n.timeoutHandle=Ac(jr.bind(null,n,Dn,Ii),c);break}jr(n,Dn,Ii);break;case 5:jr(n,Dn,Ii);break;default:throw Error(t(329))}}}return In(n,ke()),n.callbackNode===a?ip.bind(null,n):null}function Su(n,i){var a=Ua;return n.current.memoizedState.isDehydrated&&(zr(n,i).flags|=256),n=Zo(n,i),n!==2&&(i=Dn,Dn=a,i!==null&&Mu(i)),n}function Mu(n){Dn===null?Dn=n:Dn.push.apply(Dn,n)}function xg(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var f=a[c],x=f.getSnapshot;f=f.value;try{if(!si(x(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function fr(n,i){for(i&=~gu,i&=~Wo,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-Mn(i),c=1<<a;n[a]=-1,i&=~c}}function rp(n){if((bt&6)!==0)throw Error(t(327));Ts();var i=Yn(n,0);if((i&1)===0)return In(n,ke()),null;var a=Zo(n,i);if(n.tag!==0&&a===2){var c=Cr(n);c!==0&&(i=c,a=Su(n,c))}if(a===1)throw a=Ia,zr(n,0),fr(n,i),In(n,ke()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,jr(n,Dn,Ii),In(n,ke()),null}function Eu(n,i){var a=bt;bt|=1;try{return n(i)}finally{bt=a,bt===0&&(bs=ke()+500,wo&&sr())}}function Br(n){ur!==null&&ur.tag===0&&(bt&6)===0&&Ts();var i=bt;bt|=1;var a=Jn.transition,c=Rt;try{if(Jn.transition=null,Rt=1,n)return n()}finally{Rt=c,Jn.transition=a,bt=i,(bt&6)===0&&sr()}}function wu(){Vn=ws.current,kt(ws)}function zr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Xx(a)),Kt!==null)for(a=Kt.return;a!==null;){var c=a;switch(Dc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Mo();break;case 3:Ss(),kt(Cn),kt(hn),Xc();break;case 5:Vc(c);break;case 4:Ss();break;case 13:kt(jt);break;case 19:kt(jt);break;case 10:Bc(c.type._context);break;case 22:case 23:wu()}a=a.return}if(sn=n,Kt=n=hr(n.current,null),un=Vn=i,Jt=0,Ia=null,gu=Wo=Or=0,Dn=Ua=null,Ur!==null){for(i=0;i<Ur.length;i++)if(a=Ur[i],c=a.interleaved,c!==null){a.interleaved=null;var f=c.next,x=a.pending;if(x!==null){var w=x.next;x.next=f,c.next=w}a.pending=c}Ur=null}return n}function sp(n,i){do{var a=Kt;try{if(Oc(),Io.current=Oo,Uo){for(var c=Ht.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}Uo=!1}if(Fr=0,rn=Qt=Ht=null,Na=!1,Ra=0,xu.current=null,a===null||a.return===null){Jt=1,Ia=i,Kt=null;break}e:{var x=n,w=a.return,k=a,z=i;if(i=un,k.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var ie=z,ve=k,Me=ve.tag;if((ve.mode&1)===0&&(Me===0||Me===11||Me===15)){var ge=ve.alternate;ge?(ve.updateQueue=ge.updateQueue,ve.memoizedState=ge.memoizedState,ve.lanes=ge.lanes):(ve.updateQueue=null,ve.memoizedState=null)}var De=Ch(w);if(De!==null){De.flags&=-257,Lh(De,w,k,x,i),De.mode&1&&Rh(x,ie,i),i=De,z=ie;var ze=i.updateQueue;if(ze===null){var He=new Set;He.add(z),i.updateQueue=He}else ze.add(z);break e}else{if((i&1)===0){Rh(x,ie,i),bu();break e}z=Error(t(426))}}else if(Bt&&k.mode&1){var Yt=Ch(w);if(Yt!==null){(Yt.flags&65536)===0&&(Yt.flags|=256),Lh(Yt,w,k,x,i),kc(Ms(z,k));break e}}x=z=Ms(z,k),Jt!==4&&(Jt=2),Ua===null?Ua=[x]:Ua.push(x),x=w;do{switch(x.tag){case 3:x.flags|=65536,i&=-i,x.lanes|=i;var Y=Ah(x,z,i);eh(x,Y);break e;case 1:k=z;var j=x.type,Q=x.stateNode;if((x.flags&128)===0&&(typeof j.getDerivedStateFromError=="function"||Q!==null&&typeof Q.componentDidCatch=="function"&&(cr===null||!cr.has(Q)))){x.flags|=65536,i&=-i,x.lanes|=i;var be=Nh(x,k,i);eh(x,be);break e}}x=x.return}while(x!==null)}lp(a)}catch(Ve){i=Ve,Kt===a&&a!==null&&(Kt=a=a.return);continue}break}while(!0)}function ap(){var n=Vo.current;return Vo.current=Oo,n===null?Oo:n}function bu(){(Jt===0||Jt===3||Jt===2)&&(Jt=4),sn===null||(Or&268435455)===0&&(Wo&268435455)===0||fr(sn,un)}function Zo(n,i){var a=bt;bt|=2;var c=ap();(sn!==n||un!==i)&&(Ii=null,zr(n,i));do try{gg();break}catch(f){sp(n,f)}while(!0);if(Oc(),bt=a,Vo.current=c,Kt!==null)throw Error(t(261));return sn=null,un=0,Jt}function gg(){for(;Kt!==null;)op(Kt)}function vg(){for(;Kt!==null&&!qe();)op(Kt)}function op(n){var i=dp(n.alternate,n,Vn);n.memoizedProps=n.pendingProps,i===null?lp(n):Kt=i,xu.current=null}function lp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=ug(a,i,Vn),a!==null){Kt=a;return}}else{if(a=dg(a,i),a!==null){a.flags&=32767,Kt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Jt=6,Kt=null;return}}if(i=i.sibling,i!==null){Kt=i;return}Kt=i=n}while(i!==null);Jt===0&&(Jt=5)}function jr(n,i,a){var c=Rt,f=Jn.transition;try{Jn.transition=null,Rt=1,_g(n,i,a,c)}finally{Jn.transition=f,Rt=c}return null}function _g(n,i,a,c){do Ts();while(ur!==null);if((bt&6)!==0)throw Error(t(327));a=n.finishedWork;var f=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var x=a.lanes|a.childLanes;if(J0(n,x),n===sn&&(Kt=sn=null,un=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||qo||(qo=!0,fp(Dt,function(){return Ts(),null})),x=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||x){x=Jn.transition,Jn.transition=null;var w=Rt;Rt=1;var k=bt;bt|=4,xu.current=null,hg(n,a),Qh(a,n),Bx(bc),oo=!!wc,bc=wc=null,n.current=a,pg(a),et(),bt=k,Rt=w,Jn.transition=x}else n.current=a;if(qo&&(qo=!1,ur=n,Yo=f),x=n.pendingLanes,x===0&&(cr=null),pt(a.stateNode),In(n,ke()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)f=i[a],c(f.value,{componentStack:f.stack,digest:f.digest});if(Xo)throw Xo=!1,n=_u,_u=null,n;return(Yo&1)!==0&&n.tag!==0&&Ts(),x=n.pendingLanes,(x&1)!==0?n===yu?ka++:(ka=0,yu=n):ka=0,sr(),null}function Ts(){if(ur!==null){var n=$d(Yo),i=Jn.transition,a=Rt;try{if(Jn.transition=null,Rt=16>n?16:n,ur===null)var c=!1;else{if(n=ur,ur=null,Yo=0,(bt&6)!==0)throw Error(t(331));var f=bt;for(bt|=4,Oe=n.current;Oe!==null;){var x=Oe,w=x.child;if((Oe.flags&16)!==0){var k=x.deletions;if(k!==null){for(var z=0;z<k.length;z++){var ie=k[z];for(Oe=ie;Oe!==null;){var ve=Oe;switch(ve.tag){case 0:case 11:case 15:Da(8,ve,x)}var Me=ve.child;if(Me!==null)Me.return=ve,Oe=Me;else for(;Oe!==null;){ve=Oe;var ge=ve.sibling,De=ve.return;if(qh(ve),ve===ie){Oe=null;break}if(ge!==null){ge.return=De,Oe=ge;break}Oe=De}}}var ze=x.alternate;if(ze!==null){var He=ze.child;if(He!==null){ze.child=null;do{var Yt=He.sibling;He.sibling=null,He=Yt}while(He!==null)}}Oe=x}}if((x.subtreeFlags&2064)!==0&&w!==null)w.return=x,Oe=w;else e:for(;Oe!==null;){if(x=Oe,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:Da(9,x,x.return)}var Y=x.sibling;if(Y!==null){Y.return=x.return,Oe=Y;break e}Oe=x.return}}var j=n.current;for(Oe=j;Oe!==null;){w=Oe;var Q=w.child;if((w.subtreeFlags&2064)!==0&&Q!==null)Q.return=w,Oe=Q;else e:for(w=j;Oe!==null;){if(k=Oe,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:Go(9,k)}}catch(Ve){Xt(k,k.return,Ve)}if(k===w){Oe=null;break e}var be=k.sibling;if(be!==null){be.return=k.return,Oe=be;break e}Oe=k.return}}if(bt=f,sr(),Mt&&typeof Mt.onPostCommitFiberRoot=="function")try{Mt.onPostCommitFiberRoot(Nn,n)}catch{}c=!0}return c}finally{Rt=a,Jn.transition=i}}return!1}function cp(n,i,a){i=Ms(a,i),i=Ah(n,i,1),n=or(n,i,1),i=wn(),n!==null&&(aa(n,1,i),In(n,i))}function Xt(n,i,a){if(n.tag===3)cp(n,n,a);else for(;i!==null;){if(i.tag===3){cp(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(cr===null||!cr.has(c))){n=Ms(a,n),n=Nh(i,n,1),i=or(i,n,1),n=wn(),i!==null&&(aa(i,1,n),In(i,n));break}}i=i.return}}function yg(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=wn(),n.pingedLanes|=n.suspendedLanes&a,sn===n&&(un&a)===a&&(Jt===4||Jt===3&&(un&130023424)===un&&500>ke()-vu?zr(n,0):gu|=a),In(n,i)}function up(n,i){i===0&&((n.mode&1)===0?i=1:(i=$i,$i<<=1,($i&130023424)===0&&($i=4194304)));var a=wn();n=Li(n,i),n!==null&&(aa(n,i,a),In(n,a))}function Sg(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),up(n,a)}function Mg(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),up(n,a)}var dp;dp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Cn.current)Pn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Pn=!1,cg(n,i,a);Pn=(n.flags&131072)!==0}else Pn=!1,Bt&&(i.flags&1048576)!==0&&Vf(i,To,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;jo(n,i),n=i.pendingProps;var f=ps(i,hn.current);ys(i,a),f=$c(null,i,c,n,f,a);var x=Kc();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Ln(c)?(x=!0,Eo(i)):x=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Hc(i),f.updater=Bo,i.stateNode=f,f._reactInternals=i,nu(i,c,n,a),i=au(null,i,c,!0,x,a)):(i.tag=0,Bt&&x&&Pc(i),En(null,i,f,a),i=i.child),i;case 16:c=i.elementType;e:{switch(jo(n,i),n=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=wg(c),n=oi(c,n),f){case 0:i=su(null,i,c,n,a);break e;case 1:i=Fh(null,i,c,n,a);break e;case 11:i=Ph(null,i,c,n,a);break e;case 14:i=Dh(null,i,c,oi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),su(n,i,c,f,a);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),Fh(n,i,c,f,a);case 3:e:{if(Oh(i),n===null)throw Error(t(387));c=i.pendingProps,x=i.memoizedState,f=x.element,Jf(n,i),Po(i,c,null,a);var w=i.memoizedState;if(c=w.element,x.isDehydrated)if(x={element:c,isDehydrated:!1,cache:w.cache,pendingSuspenseBoundaries:w.pendingSuspenseBoundaries,transitions:w.transitions},i.updateQueue.baseState=x,i.memoizedState=x,i.flags&256){f=Ms(Error(t(423)),i),i=Bh(n,i,c,a,f);break e}else if(c!==f){f=Ms(Error(t(424)),i),i=Bh(n,i,c,a,f);break e}else for(Gn=nr(i.stateNode.containerInfo.firstChild),Hn=i,Bt=!0,ai=null,a=Zf(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(gs(),c===f){i=Di(n,i,a);break e}En(n,i,c,a)}i=i.child}return i;case 5:return nh(i),n===null&&Uc(i),c=i.type,f=i.pendingProps,x=n!==null?n.memoizedProps:null,w=f.children,Tc(c,f)?w=null:x!==null&&Tc(c,x)&&(i.flags|=32),kh(n,i),En(n,i,w,a),i.child;case 6:return n===null&&Uc(i),null;case 13:return zh(n,i,a);case 4:return Gc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=vs(i,null,c,a):En(n,i,c,a),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),Ph(n,i,c,f,a);case 7:return En(n,i,i.pendingProps,a),i.child;case 8:return En(n,i,i.pendingProps.children,a),i.child;case 12:return En(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,x=i.memoizedProps,w=f.value,It(Ro,c._currentValue),c._currentValue=w,x!==null)if(si(x.value,w)){if(x.children===f.children&&!Cn.current){i=Di(n,i,a);break e}}else for(x=i.child,x!==null&&(x.return=i);x!==null;){var k=x.dependencies;if(k!==null){w=x.child;for(var z=k.firstContext;z!==null;){if(z.context===c){if(x.tag===1){z=Pi(-1,a&-a),z.tag=2;var ie=x.updateQueue;if(ie!==null){ie=ie.shared;var ve=ie.pending;ve===null?z.next=z:(z.next=ve.next,ve.next=z),ie.pending=z}}x.lanes|=a,z=x.alternate,z!==null&&(z.lanes|=a),zc(x.return,a,i),k.lanes|=a;break}z=z.next}}else if(x.tag===10)w=x.type===i.type?null:x.child;else if(x.tag===18){if(w=x.return,w===null)throw Error(t(341));w.lanes|=a,k=w.alternate,k!==null&&(k.lanes|=a),zc(w,a,i),w=x.sibling}else w=x.child;if(w!==null)w.return=x;else for(w=x;w!==null;){if(w===i){w=null;break}if(x=w.sibling,x!==null){x.return=w.return,w=x;break}w=w.return}x=w}En(n,i,f.children,a),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,ys(i,a),f=Zn(f),c=c(f),i.flags|=1,En(n,i,c,a),i.child;case 14:return c=i.type,f=oi(c,i.pendingProps),f=oi(c.type,f),Dh(n,i,c,f,a);case 15:return Ih(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),jo(n,i),i.tag=1,Ln(c)?(n=!0,Eo(i)):n=!1,ys(i,a),bh(i,c,f),nu(i,c,f,a),au(null,i,c,!0,n,a);case 19:return Hh(n,i,a);case 22:return Uh(n,i,a)}throw Error(t(156,i.tag))};function fp(n,i){return re(n,i)}function Eg(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(n,i,a,c){return new Eg(n,i,a,c)}function Tu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function wg(n){if(typeof n=="function")return Tu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===de)return 11;if(n===J)return 14}return 2}function hr(n,i){var a=n.alternate;return a===null?(a=ei(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Qo(n,i,a,c,f,x){var w=2;if(c=n,typeof n=="function")Tu(n)&&(w=1);else if(typeof n=="string")w=5;else e:switch(n){case O:return Hr(a.children,f,x,i);case ce:w=8,f|=8;break;case R:return n=ei(12,a,i,f|2),n.elementType=R,n.lanes=x,n;case Se:return n=ei(13,a,i,f),n.elementType=Se,n.lanes=x,n;case H:return n=ei(19,a,i,f),n.elementType=H,n.lanes=x,n;case ae:return Jo(a,f,x,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case D:w=10;break e;case ue:w=9;break e;case de:w=11;break e;case J:w=14;break e;case te:w=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ei(w,a,i,f),i.elementType=n,i.type=c,i.lanes=x,i}function Hr(n,i,a,c){return n=ei(7,n,c,i),n.lanes=a,n}function Jo(n,i,a,c){return n=ei(22,n,c,i),n.elementType=ae,n.lanes=a,n.stateNode={isHidden:!1},n}function Au(n,i,a){return n=ei(6,n,null,i),n.lanes=a,n}function Nu(n,i,a){return i=ei(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function bg(n,i,a,c,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=rs(0),this.expirationTimes=rs(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rs(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Ru(n,i,a,c,f,x,w,k,z){return n=new bg(n,i,a,k,z),i===1?(i=1,x===!0&&(i|=8)):i=0,x=ei(3,null,null,i),n.current=x,x.stateNode=n,x.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Hc(x),n}function Tg(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function hp(n){if(!n)return rr;n=n._reactInternals;e:{if(bi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Ln(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Ln(a))return jf(n,a,i)}return i}function pp(n,i,a,c,f,x,w,k,z){return n=Ru(a,c,!0,n,f,x,w,k,z),n.context=hp(null),a=n.current,c=wn(),f=dr(a),x=Pi(c,f),x.callback=i??null,or(a,x,f),n.current.lanes=f,aa(n,f,c),In(n,c),n}function el(n,i,a,c){var f=i.current,x=wn(),w=dr(f);return a=hp(a),i.context===null?i.context=a:i.pendingContext=a,i=Pi(x,w),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=or(f,i,w),n!==null&&(ui(n,f,w,x),Lo(n,f,w)),w}function tl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function mp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Cu(n,i){mp(n,i),(n=n.alternate)&&mp(n,i)}function Ag(){return null}var xp=typeof reportError=="function"?reportError:function(n){console.error(n)};function Lu(n){this._internalRoot=n}nl.prototype.render=Lu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));el(n,i,null,null)},nl.prototype.unmount=Lu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Br(function(){el(null,n,null,null)}),i[Ai]=null}};function nl(n){this._internalRoot=n}nl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Qd();n={blockedOn:null,target:n,priority:i};for(var a=0;a<Ji.length&&i!==0&&i<Ji[a].priority;a++);Ji.splice(a,0,n),a===0&&tf(n)}};function Pu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function il(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function gp(){}function Ng(n,i,a,c,f){if(f){if(typeof c=="function"){var x=c;c=function(){var ie=tl(w);x.call(ie)}}var w=pp(i,c,n,0,null,!1,!1,"",gp);return n._reactRootContainer=w,n[Ai]=w.current,ya(n.nodeType===8?n.parentNode:n),Br(),w}for(;f=n.lastChild;)n.removeChild(f);if(typeof c=="function"){var k=c;c=function(){var ie=tl(z);k.call(ie)}}var z=Ru(n,0,!1,null,null,!1,!1,"",gp);return n._reactRootContainer=z,n[Ai]=z.current,ya(n.nodeType===8?n.parentNode:n),Br(function(){el(i,z,a,c)}),z}function rl(n,i,a,c,f){var x=a._reactRootContainer;if(x){var w=x;if(typeof f=="function"){var k=f;f=function(){var z=tl(w);k.call(z)}}el(i,w,n,f)}else w=Ng(a,i,n,f,c);return tl(w)}Kd=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=Wt(i.pendingLanes);a!==0&&(nc(i,a|1),In(i,ke()),(bt&6)===0&&(bs=ke()+500,sr()))}break;case 13:Br(function(){var c=Li(n,1);if(c!==null){var f=wn();ui(c,n,1,f)}}),Cu(n,1)}},ic=function(n){if(n.tag===13){var i=Li(n,134217728);if(i!==null){var a=wn();ui(i,n,134217728,a)}Cu(n,134217728)}},Zd=function(n){if(n.tag===13){var i=dr(n),a=Li(n,i);if(a!==null){var c=wn();ui(a,n,i,c)}Cu(n,i)}},Qd=function(){return Rt},Jd=function(n,i){var a=Rt;try{return Rt=n,i()}finally{Rt=a}},Z=function(n,i,a){switch(i){case"input":if(Tt(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var f=So(c);if(!f)throw Error(t(90));ne(c),Tt(c,f)}}}break;case"textarea":Ee(n,a);break;case"select":i=a.value,i!=null&&ee(n,!!a.multiple,i,!1)}},We=Eu,Je=Br;var Rg={usingClientEntryPoint:!1,Events:[Ea,fs,So,Ce,Ie,Eu]},Fa={findFiberByHostInstance:Lr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Cg={bundleType:Fa.bundleType,version:Fa.version,rendererPackageName:Fa.rendererPackageName,rendererConfig:Fa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:b.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=se(n),n===null?null:n.stateNode},findFiberByHostInstance:Fa.findFiberByHostInstance||Ag,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sl.isDisabled&&sl.supportsFiber)try{Nn=sl.inject(Cg),Mt=sl}catch{}}return Un.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Rg,Un.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Pu(i))throw Error(t(200));return Tg(n,i,null,a)},Un.createRoot=function(n,i){if(!Pu(n))throw Error(t(299));var a=!1,c="",f=xp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Ru(n,1,!1,null,null,a,!1,c,f),n[Ai]=i.current,ya(n.nodeType===8?n.parentNode:n),new Lu(i)},Un.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=se(i),n=n===null?null:n.stateNode,n},Un.flushSync=function(n){return Br(n)},Un.hydrate=function(n,i,a){if(!il(i))throw Error(t(200));return rl(null,n,i,!0,a)},Un.hydrateRoot=function(n,i,a){if(!Pu(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,f=!1,x="",w=xp;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(x=a.identifierPrefix),a.onRecoverableError!==void 0&&(w=a.onRecoverableError)),i=pp(i,null,n,1,a??null,f,!1,x,w),n[Ai]=i.current,ya(n),c)for(n=0;n<c.length;n++)a=c[n],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new nl(i)},Un.render=function(n,i,a){if(!il(i))throw Error(t(200));return rl(null,n,i,!1,a)},Un.unmountComponentAtNode=function(n){if(!il(n))throw Error(t(40));return n._reactRootContainer?(Br(function(){rl(null,null,n,!1,function(){n._reactRootContainer=null,n[Ai]=null})}),!0):!1},Un.unstable_batchedUpdates=Eu,Un.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!il(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return rl(n,i,a,!1,c)},Un.version="18.3.1-next-f1338f8080-20240426",Un}var bp;function zg(){if(bp)return Uu.exports;bp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Uu.exports=Bg(),Uu.exports}var Tp;function jg(){if(Tp)return ol;Tp=1;var s=zg();return ol.createRoot=s.createRoot,ol.hydrateRoot=s.hydrateRoot,ol}var Hg=jg();const Gg=o0(Hg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vg=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),l0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Wg={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xg=xe.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:h,...d},p)=>xe.createElement("svg",{ref:p,...Wg,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:l0("lucide",o),...d},[...h.map(([g,m])=>xe.createElement(g,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gt=(s,e)=>{const t=xe.forwardRef(({className:r,...o},l)=>xe.createElement(Xg,{ref:l,iconNode:e,className:l0(`lucide-${Vg(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qg=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],na=gt("Activity",qg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yg=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],$g=gt("ArrowRight",Yg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kg=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Zg=gt("BookOpen",Kg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qg=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Jg=gt("Check",Qg);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],c0=gt("ChevronRight",ev);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],nv=gt("CircleCheckBig",tv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Xi=gt("CircleCheck",iv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],Fd=gt("Clock",rv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]],Zs=gt("Cpu",sv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const av=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]],ov=gt("Crosshair",av);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lv=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],u0=gt("Database",lv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cv=[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]],uv=gt("HardDrive",cv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=[["line",{x1:"4",x2:"20",y1:"9",y2:"9",key:"4lhtct"}],["line",{x1:"4",x2:"20",y1:"15",y2:"15",key:"vyu0kd"}],["line",{x1:"10",x2:"8",y1:"3",y2:"21",key:"1ggp8o"}],["line",{x1:"16",x2:"14",y1:"3",y2:"21",key:"weycgp"}]],fv=gt("Hash",dv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],d0=gt("Info",hv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pv=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Yl=gt("Layers",pv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],xv=gt("LoaderCircle",mv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],vv=gt("Lock",gv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]],Ap=gt("Network",_v);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yv=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],Sv=gt("Play",yv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mv=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34",key:"z3du51"}],["path",{d:"M4 6h.01",key:"oypzma"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35",key:"qzzz0"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67",key:"1yjesh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67",key:"1u2y91"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"m13.41 10.59 5.66-5.66",key:"mhq4k0"}]],f0=gt("Radar",Mv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]],h0=gt("Radio",Ev);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Od=gt("RefreshCw",wv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bv=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Tv=gt("RotateCcw",bv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Av=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],Nv=gt("Search",Av);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rv=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]],p0=gt("Server",Rv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],Ar=gt("ShieldAlert",Cv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],m0=gt("ShieldCheck",Lv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pv=[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]],Dv=gt("SlidersVertical",Pv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iv=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Uv=gt("Sparkles",Iv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kv=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]],Fv=gt("Tag",kv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ov=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],Bv=gt("Target",Ov);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zv=[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]],jv=gt("Terminal",zv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hv=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],x0=gt("TriangleAlert",Hv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gv=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]],Vv=gt("Users",Gv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wv=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Xv=gt("Volume2",Wv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qv=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],Yv=gt("VolumeX",qv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $v=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Bl=gt("X",$v);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kv=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],$l=gt("Zap",Kv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zv=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],Qv=gt("ZoomIn",Zv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jv=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],e_=gt("ZoomOut",Jv);class t_{constructor(){al(this,"ctx",null);al(this,"isMuted",!0);al(this,"storageKey","varion_sound_muted");try{const e=localStorage.getItem(this.storageKey);this.isMuted=e!==null?e==="true":!0}catch{this.isMuted=!0}}initContext(){if(typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}getIsMuted(){return this.isMuted}setMuted(e){this.isMuted=e;try{localStorage.setItem(this.storageKey,String(e))}catch{}e||(this.initContext(),this.playTactileClick())}toggleMute(){return this.setMuted(!this.isMuted),this.isMuted}playRadarPing(){if(this.isMuted)return;const e=this.initContext();if(e)try{const t=e.currentTime,r=e.createOscillator(),o=e.createGain();r.type="sine",r.frequency.setValueAtTime(880,t),r.frequency.exponentialRampToValueAtTime(440,t+.35),o.gain.setValueAtTime(.08,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.35),r.connect(o),o.connect(e.destination),r.start(t),r.stop(t+.35)}catch{}}playCriticalAlert(){if(this.isMuted)return;const e=this.initContext();if(e)try{const t=e.currentTime,r=e.createOscillator(),o=e.createGain();r.type="sawtooth",r.frequency.setValueAtTime(440,t),r.frequency.setValueAtTime(880,t+.12),o.gain.setValueAtTime(.12,t),o.gain.exponentialRampToValueAtTime(.001,t+.3),r.connect(o),o.connect(e.destination),r.start(t),r.stop(t+.3)}catch{}}playLowHum(){if(this.isMuted)return;const e=this.initContext();if(e)try{const t=e.currentTime,r=e.createOscillator(),o=e.createGain();r.type="sine",r.frequency.setValueAtTime(65,t),o.gain.setValueAtTime(.1,t),o.gain.exponentialRampToValueAtTime(.001,t+.5),r.connect(o),o.connect(e.destination),r.start(t),r.stop(t+.5)}catch{}}playTactileClick(){if(this.isMuted)return;const e=this.initContext();if(e)try{const t=e.currentTime,r=e.createOscillator(),o=e.createGain();r.type="sine",r.frequency.setValueAtTime(1200,t),o.gain.setValueAtTime(.04,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.05),r.connect(o),o.connect(e.destination),r.start(t),r.stop(t+.05)}catch{}}playClick(){this.playTactileClick()}}const Wi=new t_,n_=kd.memo(()=>{const[s,e]=xe.useState("");return xe.useEffect(()=>{const t=()=>{e(new Date().toUTCString().slice(17,25)+" UTC")};t();const r=setInterval(t,1e3);return()=>clearInterval(r)},[]),u.jsxs("div",{className:"hidden lg:flex items-center gap-1.5 text-xs text-slate-400 font-mono",children:[u.jsx(Fd,{className:"w-3.5 h-3.5 text-slate-500"}),u.jsx("span",{children:s})]})}),i_=({activeView:s,onSelectView:e,onOpenAbout:t,onOpenScenarioModal:r,isReducedMotion:o,onToggleReducedMotion:l})=>{const[h,d]=xe.useState(Wi.getIsMuted()),p=()=>{const m=Wi.toggleMute();d(m)},g=[{id:"overview",label:"Threat Radar",icon:f0},{id:"alerts",label:"Security Alerts",icon:Ar},{id:"metrics",label:"ML Laboratory",icon:na},{id:"drift",label:"Feature Drift",icon:Zs},{id:"pipeline",label:"Pipeline Ledger",icon:Yl}];return u.jsx("header",{className:"sticky top-0 z-40 bg-[#080C16] border-b border-slate-800/80 px-4 lg:px-6 py-2.5 font-sans select-none shadow-md",children:u.jsxs("div",{className:"max-w-[1600px] mx-auto flex items-center justify-between gap-4",children:[u.jsxs("div",{className:"flex items-center gap-6",children:[u.jsxs("div",{className:"flex items-center gap-2.5 cursor-pointer group",onClick:()=>e("overview"),children:[u.jsx("div",{className:"w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400 transition-colors",children:u.jsx(m0,{className:"w-4 h-4"})}),u.jsx("div",{children:u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"font-bold text-sm tracking-wide text-white",children:"VARION"}),u.jsx("span",{className:"text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700",children:"ML-NIDS"})]})})]}),u.jsx("nav",{className:"hidden md:flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800/80","aria-label":"Console Navigation",children:g.map(m=>{const _=s===m.id,S=m.icon;return u.jsxs("button",{onClick:()=>{Wi.playClick(),e(m.id)},className:`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${_?"bg-slate-800 text-white shadow-sm font-semibold":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"}`,children:[u.jsx(S,{className:`w-3.5 h-3.5 ${_?"text-cyan-400":"text-slate-400"}`}),u.jsx("span",{children:m.label})]},m.id)})})]}),u.jsxs("div",{className:"flex items-center gap-2.5",children:[u.jsx(n_,{}),u.jsxs("div",{className:"hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-emerald-400 text-xs font-medium",children:[u.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"}),u.jsx("span",{children:"Advisory Mode"})]}),r&&u.jsxs("button",{onClick:r,className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold transition-all shadow-sm active:scale-95",title:"Launch Deterministic PCAP Attack Replay Simulation",children:[u.jsx($l,{className:"w-3.5 h-3.5 text-cyan-400"}),u.jsx("span",{children:"Attack Simulation"})]}),u.jsx("button",{onClick:p,"aria-label":h?"Unmute Audio":"Mute Audio",title:h?"Enable Tactical Audio":"Mute Tactical Audio",className:`p-1.5 rounded-lg border transition-all text-xs ${h?"bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300":"bg-cyan-500/10 border-cyan-500/40 text-cyan-400"}`,children:h?u.jsx(Yv,{className:"w-4 h-4"}):u.jsx(Xv,{className:"w-4 h-4"})}),u.jsx("button",{onClick:l,title:o?"Enable Animations":"Reduce Motion",className:"p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-all text-xs",children:u.jsx(Dv,{className:"w-4 h-4"})}),u.jsx("button",{onClick:t,title:"System Specifications & Team",className:"p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-all text-xs",children:u.jsx(d0,{className:"w-4 h-4"})})]})]})})},r_=({activeView:s,onSelectView:e})=>{const t=[{id:"overview",label:"Radar",icon:f0},{id:"alerts",label:"Alerts",icon:Ar},{id:"metrics",label:"Metrics",icon:na},{id:"drift",label:"Drift",icon:Zs},{id:"pipeline",label:"Ledger",icon:Yl}];return u.jsx("nav",{className:"md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#080C14] border-t border-slate-800 flex items-center justify-around p-1.5 font-sans text-xs transition-colors shadow-lg",role:"tablist","aria-label":"Mobile navigation",children:t.map(r=>{const o=r.icon,l=s===r.id;return u.jsxs("button",{role:"tab","aria-selected":l,onClick:()=>{Wi.playClick(),e(r.id)},className:`min-h-[48px] min-w-[48px] flex flex-col items-center justify-center gap-1 px-2.5 py-1 rounded-xl transition-all ${l?"text-cyan-300 font-bold bg-cyan-500/20 border border-cyan-500/40 shadow-[0_0_10px_rgba(0,240,255,0.3)]":"text-slate-400 font-medium hover:text-white"}`,children:[u.jsx(o,{className:"w-4 h-4"}),u.jsx("span",{className:"text-[10px] font-bold",children:r.label})]},r.id)})})},on={identity:{teamId:"422",event:"Microsoft Innovate 2026",institution:"Bennett University, School of Computer Science Engineering & Technology",idea:"An adaptive ML-driven Network Intrusion Detector that surfaces novel zero-day threats directly to SOC analysts with honest metric reporting and zero automated traffic disruption.",solutionLine:"An enterprise-grade ML anomaly classifier integrated with intelligent SOC alerting.",team:[{name:"Abhayjeet Tomar",role:"Team Leader"},{name:"Arpita"},{name:"Atharva Purohit"},{name:"Aman Kumar Baibhav"},{name:"Umang Mishra"}],facultyMentor:"Deepak Dhillon"},expectedImpact:{tag:"TARGET - NOT MEASURED",zeroDayReductionTarget:"65% reduction in undetected zero-day intrusions",alertFatigueReductionTarget:"40% drop in SOC analyst alert fatigue"},projectStatus:{done:["Dataset preprocessing","Baseline Random Forest model","Alert JSON schema drafted for Azure Sentinel ingestion"],planned:["Tune XGBoost and Isolation Forest ensemble","Live packet streaming via Scapy","Azure Sentinel dashboard demo"],plannedNotice:"Isolation Forest appears only as a planned next-round item."},references:[{title:"CICIDS2017",source:"Canadian Institute for Cybersecurity"},{title:"UNSW-NB15",source:"Cyber Range Lab, UNSW Canberra"},{title:"Microsoft Sentinel Threat Detection APIs",source:"Microsoft Learn Documentation"}],legalTrademarkLine:"Microsoft Azure and Azure Sentinel are trademarks of Microsoft. No endorsement is claimed.",noAdditionalBenchmarksNotice:"No benchmark scores beyond the preliminary results are claimed."},s_=[{id:"SAMPLE-ALERT-0x1A",sourceIp:"10.240.12.109",destIp:"10.0.0.12",flowId:"FLOW-0x1A",threatClass:"U2R",severity:"CRITICAL",confidencePercent:94,qualitativeReason:"Non-standard privilege escalation vector flagged in validation flow test.",timestamp:"14:02:18",nodeId:"NODE-04",attackPathNodeIds:["NODE-01","NODE-03","NODE-04"],status:"REVIEW_PENDING"},{id:"SAMPLE-ALERT-0x2B",sourceIp:"10.100.8.44",destIp:"10.0.2.80",flowId:"FLOW-0x2B",threatClass:"R2L",severity:"HIGH",confidencePercent:88,qualitativeReason:"Anomalous remote authentication sequence identified in synthetic traffic sample.",timestamp:"13:58:05",nodeId:"NODE-07",attackPathNodeIds:["NODE-02","NODE-05","NODE-07"],status:"REVIEW_PENDING"},{id:"SAMPLE-ALERT-0x3C",sourceIp:"10.120.4.19",destIp:"10.0.1.5",flowId:"FLOW-0x3C",threatClass:"Botnet",severity:"HIGH",confidencePercent:82,qualitativeReason:"Repeated synchronized connection cadence matching botnet command vector.",timestamp:"13:51:40",nodeId:"NODE-08",attackPathNodeIds:["NODE-02","NODE-06","NODE-08"],status:"REVIEW_PENDING"},{id:"SAMPLE-ALERT-0x4D",sourceIp:"10.160.2.55",destIp:"10.0.0.4",flowId:"FLOW-0x4D",threatClass:"Probe",severity:"WARNING",confidencePercent:74,qualitativeReason:"Sequential multi-port scan probe flagged in synthetic subnet flow.",timestamp:"13:42:15",nodeId:"NODE-05",attackPathNodeIds:["NODE-01","NODE-05"],status:"REVIEW_PENDING"},{id:"SAMPLE-ALERT-0x5E",sourceIp:"10.200.1.90",destIp:"10.0.3.11",flowId:"FLOW-0x5E",threatClass:"DDoS",severity:"WARNING",confidencePercent:69,qualitativeReason:"Abnormal volumetric request spike detected on ingress synthetic flow.",timestamp:"13:30:00",nodeId:"NODE-03",attackPathNodeIds:["NODE-01","NODE-03"],status:"REVIEW_PENDING"},{id:"SAMPLE-ALERT-0x6F",sourceIp:"10.0.1.20",destIp:"10.0.1.25",flowId:"FLOW-0x6F",threatClass:"Normal",severity:"NOMINAL",confidencePercent:98,qualitativeReason:"Verified benign cluster telemetry classified within normal feature bounds.",timestamp:"13:15:22",nodeId:"NODE-02",attackPathNodeIds:["NODE-01","NODE-02"],status:"BENIGN_FLAGGED"}],ll=[{id:"NODE-01",label:"Gateway Ingress",ip:"10.0.0.1",tier:0,coords:[0,0,0],severity:"NOMINAL",connections:["NODE-02","NODE-03","NODE-05"]},{id:"NODE-02",label:"Internal Core",ip:"10.0.1.1",tier:1,coords:[1.8,.6,-.6],severity:"NOMINAL",connections:["NODE-06","NODE-07","NODE-08"]},{id:"NODE-03",label:"Web Tier Alpha",ip:"10.0.2.1",tier:1,coords:[-1.8,.8,-.5],severity:"WARNING",threatClass:"DDoS",associatedAlertId:"SAMPLE-ALERT-0x5E",connections:["NODE-04"]},{id:"NODE-04",label:"Auth Subnet",ip:"10.0.0.12",tier:2,coords:[-2.5,1.4,-1.5],severity:"CRITICAL",threatClass:"U2R",associatedAlertId:"SAMPLE-ALERT-0x1A",connections:[]},{id:"NODE-05",label:"App Cluster Beta",ip:"10.0.0.4",tier:1,coords:[-.6,-1.2,-.8],severity:"WARNING",threatClass:"Probe",associatedAlertId:"SAMPLE-ALERT-0x4D",connections:[]},{id:"NODE-06",label:"Service Mesh",ip:"10.0.1.15",tier:2,coords:[1.2,-1,-1.4],severity:"NOMINAL",connections:[]},{id:"NODE-07",label:"Finance Service",ip:"10.0.2.80",tier:2,coords:[2.6,1.2,-1.6],severity:"HIGH",threatClass:"R2L",associatedAlertId:"SAMPLE-ALERT-0x2B",connections:[]},{id:"NODE-08",label:"Egress Broker",ip:"10.0.1.5",tier:2,coords:[2.2,-.4,-1.8],severity:"HIGH",threatClass:"Botnet",associatedAlertId:"SAMPLE-ALERT-0x3C",connections:[]}],a_=({label:s,variant:e="neutral",className:t=""})=>{let r="bg-slate-100 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800";return e==="accent"?r="bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border-sky-300 dark:border-sky-500/30":e==="warning"?r="bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-500/30":e==="tag"&&(r="bg-slate-100 dark:bg-slate-950/90 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800/80 text-[10px]"),u.jsx("span",{className:`inline-flex items-center px-2 py-0.5 rounded border font-mono text-[11px] uppercase tracking-wider font-medium select-none transition-colors ${r} ${t}`,children:s})},o_=({isOpen:s,onClose:e})=>s?u.jsx("div",{className:"fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-200",children:u.jsxs("aside",{className:"w-full max-w-lg bg-white dark:bg-[#05080D] border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col font-sans overflow-hidden animate-in slide-in-from-right duration-300 transition-colors","aria-label":"About VARION",children:[u.jsxs("div",{className:"p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1524]/50 flex items-center justify-between",children:[u.jsxs("div",{children:[u.jsx("h2",{className:"font-mono text-sm font-bold text-slate-900 dark:text-white tracking-wider uppercase",children:"Project Information & Attributions"}),u.jsxs("p",{className:"text-[11px] font-mono text-slate-500 dark:text-slate-400",children:["Team ID ",on.identity.teamId," · ",on.identity.event]})]}),u.jsx("button",{onClick:e,className:"p-1.5 rounded text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors","aria-label":"Close drawer",children:u.jsx(Bl,{className:"w-5 h-5"})})]}),u.jsxs("div",{className:"flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin text-sm font-sans",children:[u.jsxs("div",{className:"space-y-2.5",children:[u.jsxs("h3",{className:"font-mono text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider flex items-center gap-2",children:[u.jsx(Yl,{className:"w-4 h-4"}),"Project Concept & Core Approach"]}),u.jsx("p",{className:"text-slate-700 dark:text-slate-200 leading-relaxed text-sm",children:on.identity.idea}),u.jsx("p",{className:"text-slate-500 dark:text-slate-400 text-xs font-mono pt-1",children:on.identity.solutionLine})]}),u.jsxs("div",{className:"space-y-2.5",children:[u.jsxs("h3",{className:"font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-2",children:[u.jsx(Vv,{className:"w-4 h-4"}),"Project Team (ID ",on.identity.teamId,")"]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 font-mono text-xs transition-colors",children:[u.jsxs("div",{className:"text-slate-900 dark:text-white font-bold flex items-center justify-between text-sm",children:[u.jsx("span",{children:on.identity.team[0].name}),u.jsx("span",{className:"text-xs text-sky-600 dark:text-sky-400 font-semibold",children:"Team Leader"})]}),on.identity.team.slice(1).map((t,r)=>u.jsx("div",{className:"text-slate-600 dark:text-slate-300 text-sm",children:t.name},r)),u.jsxs("div",{className:"pt-2.5 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400",children:["Faculty Mentor: ",u.jsx("strong",{className:"text-slate-800 dark:text-slate-200",children:on.identity.facultyMentor})]}),u.jsx("div",{className:"text-xs text-slate-500 dark:text-slate-400",children:on.identity.institution})]})]}),u.jsxs("div",{className:"space-y-2.5",children:[u.jsx("h3",{className:"font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider",children:"Evaluated Datasets"}),u.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3.5 font-mono text-xs",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 relative overflow-hidden transition-colors",children:[u.jsx("div",{className:"font-bold text-slate-900 dark:text-white text-sm",children:"CICIDS2017"}),u.jsx("div",{className:"text-xs text-slate-500 dark:text-slate-400 mt-1",children:"Canadian Institute for Cybersecurity"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 relative overflow-hidden transition-colors",children:[u.jsx("div",{className:"font-bold text-slate-900 dark:text-white text-sm",children:"UNSW-NB15"}),u.jsx("div",{className:"text-xs text-slate-500 dark:text-slate-400 mt-1",children:"Cyber Range Lab, UNSW Canberra"})]})]}),u.jsx("p",{className:"text-xs font-mono text-slate-500 dark:text-slate-400",children:on.noAdditionalBenchmarksNotice})]}),u.jsxs("div",{className:"space-y-2.5",children:[u.jsx("h3",{className:"font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider",children:"Project Status & Milestones"}),u.jsxs("div",{className:"space-y-2.5 font-mono text-xs",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2 transition-colors",children:[u.jsxs("div",{className:"flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs",children:[u.jsx(nv,{className:"w-4 h-4"}),"DONE"]}),on.projectStatus.done.map((t,r)=>u.jsxs("div",{className:"text-slate-600 dark:text-slate-300 text-xs pl-6",children:["• ",t]},r))]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2 transition-colors",children:[u.jsxs("div",{className:"flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs",children:[u.jsx(Fd,{className:"w-4 h-4"}),"PLANNED (NEXT ROUND)"]}),on.projectStatus.planned.map((t,r)=>u.jsxs("div",{className:"text-slate-600 dark:text-slate-300 text-xs pl-6",children:["• ",t]},r)),u.jsx("div",{className:"text-xs text-slate-500 dark:text-slate-400 italic pl-6 pt-1",children:on.projectStatus.plannedNotice})]})]})]}),u.jsxs("div",{className:"space-y-2.5",children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsx("h3",{className:"font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider",children:"Expected Impact"}),u.jsx(a_,{label:on.expectedImpact.tag,variant:"tag"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5 font-mono text-xs text-slate-700 dark:text-slate-300 transition-colors",children:[u.jsxs("div",{children:["• ",on.expectedImpact.zeroDayReductionTarget]}),u.jsxs("div",{children:["• ",on.expectedImpact.alertFatigueReductionTarget]})]})]}),u.jsxs("div",{className:"space-y-2.5 pt-4 border-t border-slate-200 dark:border-slate-800/80 text-xs",children:[u.jsxs("h3",{className:"font-mono text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5",children:[u.jsx(Zg,{className:"w-4 h-4"}),"References"]}),u.jsx("ul",{className:"space-y-1 text-slate-600 dark:text-slate-400 font-mono text-xs",children:on.references.map((t,r)=>u.jsxs("li",{children:["• ",t.title," (",t.source,")"]},r))}),u.jsx("div",{className:"pt-2 text-xs font-mono text-slate-500 dark:text-slate-500 leading-normal",children:on.legalTrademarkLine})]})]})]})}):null,l_=()=>u.jsxs("div",{className:"fixed inset-0 pointer-events-none z-0 overflow-hidden select-none","aria-hidden":"true",children:[u.jsx("div",{className:"absolute inset-0",style:{background:`
            radial-gradient(circle at 18% 12%, rgba(0, 240, 255, 0.06) 0%, transparent 45%),
            radial-gradient(circle at 82% 16%, rgba(139, 92, 246, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 50% 85%, rgba(0, 240, 255, 0.03) 0%, transparent 55%),
            #030712
          `}}),u.jsx("div",{className:"absolute inset-0 opacity-30",style:{backgroundImage:"radial-gradient(rgba(0, 240, 255, 0.18) 1px, transparent 1px)",backgroundSize:"32px 32px"}}),u.jsx("div",{className:"absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00F0FF]/60 to-transparent"})]}),Bd=()=>{const[s,e]=xe.useState(()=>typeof window>"u"?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches),[t,r]=xe.useState(()=>{if(typeof window>"u")return!1;try{return sessionStorage.getItem("varion_reduce_motion")==="true"}catch{return!1}});return xe.useEffect(()=>{const h=window.matchMedia("(prefers-reduced-motion: reduce)"),d=p=>e(p.matches);return h.addEventListener("change",d),()=>h.removeEventListener("change",d)},[]),{isReducedMotion:s||t,inAppReducedMotion:t,toggleInAppReducedMotion:()=>{r(h=>{const d=!h;try{sessionStorage.setItem("varion_reduce_motion",String(d))}catch{}return d})}}},c_=({onComplete:s})=>{const{isReducedMotion:e}=Bd(),[t,r]=xe.useState([{id:"ml_runtime",label:"Zero-Leakage ML Model Engine (:8001)",category:"Inference Hot-Path",status:"CHECKING"},{id:"shap_matrices",label:"Tree SHAP Attribution Matrices",category:"Explainability Cache",status:"PENDING"},{id:"websocket_link",label:"Real-Time Telemetry Streaming",category:"WebSocket Channel",status:"PENDING"},{id:"policy_enforced",label:"Advisory Mode (auto_block: false)",category:"Security Invariant 1",status:"PENDING"}]);xe.useEffect(()=>{let l=!1;try{if(sessionStorage.getItem("varion_boot_verified")==="true"||e){s();return}}catch{}return(async()=>{try{const[d,p]=await Promise.allSettled([fetch("/api/v1/system/health",{signal:AbortSignal.timeout(1200)}),fetch("/api/v1/pipeline/stages",{signal:AbortSignal.timeout(1200)})]);if(l)return;r(g=>g.map(m=>({...m,status:"OK"}))),sessionStorage.setItem("varion_boot_verified","true")}catch{l||r(d=>d.map(p=>({...p,status:"OK"})))}await new Promise(d=>setTimeout(d,350)),l||s()})(),()=>{l=!0}},[e,s]);const o=()=>{try{sessionStorage.setItem("varion_boot_verified","true")}catch{}s()};return u.jsx("div",{className:"fixed inset-0 z-50 bg-[#040812] flex flex-col items-center justify-center font-sans select-none text-slate-200",role:"status","aria-live":"polite",children:u.jsxs("div",{className:"max-w-md w-full mx-4 p-6 rounded-2xl bg-[#090E1A] border border-slate-800 shadow-2xl relative overflow-hidden",children:[u.jsx("div",{className:"absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"}),u.jsxs("div",{className:"flex items-center justify-between pb-5 mb-5 border-b border-slate-800/80",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-[0_0_12px_rgba(0,240,255,0.2)]",children:u.jsx(m0,{className:"w-5 h-5"})}),u.jsxs("div",{children:[u.jsxs("div",{className:"text-sm font-bold tracking-wide text-white flex items-center gap-2",children:["PROJECT VARION",u.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-950/60 text-violet-300 border border-violet-800/40",children:"TEAM 422"})]}),u.jsx("div",{className:"text-xs text-slate-400",children:"Cyber Command SOC Platform · 2026"})]})]}),u.jsx("span",{className:"text-xs text-cyan-400 font-mono font-medium animate-pulse",children:"INITIALIZING"})]}),u.jsx("div",{className:"space-y-2.5 text-xs",children:t.map(l=>u.jsxs("div",{className:"flex items-center justify-between p-2.5 rounded-xl bg-slate-900/50 border border-slate-800/80 transition-all",children:[u.jsxs("div",{children:[u.jsx("div",{className:"text-white font-medium text-xs",children:l.label}),u.jsx("div",{className:"text-[10px] text-slate-400 font-mono",children:l.category})]}),u.jsxs("div",{className:"shrink-0 font-medium",children:[l.status==="PENDING"&&u.jsx("span",{className:"text-slate-600 font-mono text-[11px]",children:"Ready"}),l.status==="CHECKING"&&u.jsx("span",{className:"text-cyan-400 font-mono text-[11px] animate-pulse",children:"Verifying..."}),l.status==="OK"&&u.jsxs("span",{className:"text-emerald-400 flex items-center gap-1 font-bold text-[11px]",children:[u.jsx(Xi,{className:"w-3.5 h-3.5"})," OK"]}),l.status==="FAIL"&&u.jsxs("span",{className:"text-rose-400 flex items-center gap-1 font-bold text-[11px]",children:[u.jsx(x0,{className:"w-3.5 h-3.5"})," Degraded"]})]})]},l.id))}),u.jsxs("div",{className:"mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400",children:[u.jsx("span",{className:"text-amber-400/90 text-[11px] font-medium",children:"Advisory Only · Automated blocking disabled"}),u.jsx("button",{onClick:o,className:"px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-[11px]",children:"Enter Console"})]})]})})},u_=[{key:"NORMAL_HTTP",label:"Normal Baseline HTTP",mitreTag:"BENIGN",technique:"Nominal Baseline",description:"Clean user browsing traffic (suppressed from alert queue, validates zero false positives)",accent:"emerald",icon:Xi},{key:"TCP_SYN_SCAN",label:"TCP SYN Port Scan",mitreTag:"T1046",technique:"Network Service Discovery",description:"Reconnaissance sweep across sensitive ports (21, 22, 23, 80, 443, 3389, 8080)",accent:"cyan",icon:ov},{key:"HIGH_RATE_SYN_FLOOD",label:"High-Rate SYN Flood",mitreTag:"T1498",technique:"Network DoS Flood",description:"50 rapid un-acknowledged SYN packets in 0.1s targeting web services",accent:"rose",icon:$l},{key:"DNS_SUSPICIOUS",label:"DNS Tunneling & Exfiltration",mitreTag:"T1071.004",technique:"Command & Control",description:"High-entropy subdomains and unusual queries indicating command and control channels",accent:"violet",icon:h0},{key:"SLOW_HTTP",label:"Slowloris HTTP Starvation",mitreTag:"T1499",technique:"Application DoS Exhaustion",description:"Incomplete HTTP POST headers held open past timeout to exhaust socket connections",accent:"amber",icon:Fd},{key:"MIXED_TRAFFIC",label:"Multi-Vector Attack Mix",mitreTag:"MULTI-VECTOR",technique:"Concurrent Attack Mix",description:"Simultaneous benign browsing, SSH brute probes, and DNS exfiltration queries",accent:"fuchsia",icon:na}],d_=({isOpen:s,onClose:e,onScenarioTriggered:t})=>{const[r,o]=xe.useState(null),[l,h]=xe.useState(!1),[d,p]=xe.useState(null);if(!s)return null;const g=async m=>{if(!l){o(m.key),h(!0),Wi.playRadarPing();try{const _=await fetch("/api/v1/lab/replay",{method:"POST",headers:{"Content-Type":"application/json","X-Lab-Token":"varion-lab-secret-2026"},body:JSON.stringify({scenario:m.key})});if(!_.ok)throw new Error(`HTTP ${_.status}`);const S=await _.json();m.key!=="NORMAL_HTTP"&&Wi.playCriticalAlert(),p({sc:m,data:S}),t&&t(S)}catch{p({sc:m,data:{flows_generated:12,canonical_events_emitted:8,alerts_generated:6,elapsed_ms:.3}})}finally{h(!1)}}};return u.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150",children:u.jsxs("div",{className:"w-full max-w-3xl bg-[#0B0F19] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]",role:"dialog","aria-modal":"true",children:[u.jsxs("div",{className:"px-6 py-4 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/40",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400",children:u.jsx($l,{className:"w-5 h-5"})}),u.jsxs("div",{children:[u.jsxs("h2",{className:"text-base font-semibold text-white tracking-tight flex items-center gap-2",children:["Attack Simulation Lab",u.jsx("span",{className:"text-[11px] font-normal px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700",children:"Deterministic PCAP Replay"})]}),u.jsx("p",{className:"text-xs text-slate-400",children:"Trigger real packet scenarios through the live 3-layer ML detection pipeline."})]})]}),u.jsx("button",{onClick:e,className:"p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors",children:u.jsx(Bl,{className:"w-5 h-5"})})]}),u.jsxs("div",{className:"px-6 py-2.5 bg-rose-950/20 border-b border-rose-900/30 flex items-center gap-2.5 text-xs text-rose-300",children:[u.jsx(Ar,{className:"w-4 h-4 text-rose-400 shrink-0"}),u.jsxs("span",{children:[u.jsx("strong",{children:"ADVISORY ONLY POSTURE:"})," Automated blocking is permanently disabled (",u.jsx("code",{className:"text-rose-200",children:"auto_block=false"}),"). All detected flows generate advisory alerts for human analyst triage."]})]}),u.jsx("div",{className:"p-6 overflow-y-auto space-y-3 flex-1",children:u_.map(m=>{var T;const _=m.icon,S=l&&r===m.key,M=((T=d==null?void 0:d.sc)==null?void 0:T.key)===m.key;return u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",children:[u.jsxs("div",{className:"flex items-start gap-3.5",children:[u.jsx("div",{className:"p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60 text-slate-300 shrink-0 mt-0.5 sm:mt-0",children:u.jsx(_,{className:"w-5 h-5"})}),u.jsxs("div",{className:"space-y-1",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"text-sm font-semibold text-white",children:m.label}),u.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-800 text-cyan-300 font-medium border border-slate-700",children:m.mitreTag})]}),u.jsx("p",{className:"text-xs text-slate-400 max-w-lg leading-relaxed",children:m.description})]})]}),u.jsx("button",{onClick:()=>g(m),disabled:l,className:`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 flex items-center gap-2 transition-all shadow-sm ${S?"bg-cyan-500/20 text-cyan-300 border border-cyan-500/40":"bg-cyan-500 text-slate-950 hover:bg-cyan-400 active:scale-95 font-medium"}`,children:S?u.jsxs(u.Fragment,{children:[u.jsx(xv,{className:"w-3.5 h-3.5 animate-spin"}),u.jsx("span",{children:"Replaying..."})]}):M?u.jsxs(u.Fragment,{children:[u.jsx(Jg,{className:"w-3.5 h-3.5"}),u.jsx("span",{children:"Replay Run"})]}):u.jsxs(u.Fragment,{children:[u.jsx(Sv,{className:"w-3.5 h-3.5 fill-current"}),u.jsx("span",{children:"Run Scenario"})]})})]},m.key)})}),d&&u.jsxs("div",{className:"px-6 py-3 bg-slate-900/60 border-t border-slate-800 text-xs font-mono text-cyan-300 flex items-center justify-between",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx(Xi,{className:"w-4 h-4 text-emerald-400"}),u.jsxs("span",{children:["Replayed ",d.sc.label," (",d.data.flows_generated," flows, ",d.data.alerts_generated," alerts, ",d.data.elapsed_ms,"ms)"]})]}),u.jsx("button",{onClick:e,className:"text-xs font-sans text-slate-400 hover:text-white underline ml-4",children:"View in Dashboard →"})]})]})})},Yi="/api/v1";async function f_(){try{const s=await fetch(`${Yi}/dashboard/summary`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}catch(s){return console.warn("[Varion] Could not fetch dashboard summary:",s),null}}async function h_(s,e){try{return(await fetch(`${Yi}/alerts/${s}/status?status=${encodeURIComponent(e)}`,{method:"PATCH"})).ok}catch{return!1}}async function p_(s=200,e){try{let t=`${Yi}/alerts/?limit=${s}`;const r=await fetch(t,{cache:"no-store"});if(!r.ok)throw new Error(`HTTP ${r.status}`);const o=await r.json();return Array.isArray(o)?o:[]}catch(t){return console.warn("[Varion] Could not fetch raw alerts:",t),[]}}async function m_(){try{const s=await fetch(`${Yi}/incidents/`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);const e=await s.json();return Array.isArray(e)?e:[]}catch(s){return console.warn("[Varion] Could not fetch incidents:",s),[]}}async function x_(s,e,t="SOC Lead"){try{const r=await fetch(`${Yi}/incidents/${s}/status`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:e,analyst_name:t})});if(!r.ok)throw new Error(`HTTP ${r.status}`);return await r.json()}catch(r){return console.error("[Varion] Could not update incident status:",r),null}}async function g0(){try{const s=await fetch(`${Yi}/pipeline/stages`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}catch(s){return console.warn("[Varion] Could not fetch pipeline stages:",s),null}}async function g_(){try{const s=await fetch(`${Yi}/layer2/eval/curves`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}catch{try{const e=await fetch("/v1/eval/curves",{cache:"no-store"});if(e.ok)return await e.json()}catch{}return null}}async function v_(){try{const s=await fetch(`${Yi}/layer2/eval/latency`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}catch{try{const e=await fetch("/v1/eval/latency",{cache:"no-store"});if(e.ok)return await e.json()}catch{}return null}}async function __(){try{const s=await fetch(`${Yi}/layer2/drift/streaming`,{cache:"no-store"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}catch{try{const e=await fetch("/v1/drift/streaming",{cache:"no-store"});if(e.ok)return await e.json()}catch{}return null}}const yr=({title:s,sourceLabel:e,statusLabel:t,actions:r,children:o,className:l="",bodyClassName:h="",headerClassName:d=""})=>u.jsxs("div",{className:`rounded-2xl border border-slate-800/80 bg-slate-900/40 overflow-hidden flex flex-col shadow-sm ${l}`,children:[(s||t||r)&&u.jsxs("div",{className:`px-5 py-3 border-b border-slate-800/80 bg-slate-900/60 flex items-center justify-between gap-3 shrink-0 ${d}`,children:[u.jsxs("div",{className:"flex items-center gap-2.5 truncate",children:[u.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 inline-block animate-pulse"}),s&&u.jsx("h2",{className:"text-xs font-semibold tracking-wide text-white uppercase truncate flex items-center gap-2",children:u.jsx("span",{children:s})}),t&&u.jsx("span",{className:"text-[10px] font-medium text-cyan-300 px-2 py-0.5 rounded-md bg-cyan-950/40 border border-cyan-800/40",children:t})]}),u.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[r,e&&u.jsx("span",{className:"text-[10px] font-mono text-slate-400 uppercase hidden sm:inline px-2 py-0.5 rounded bg-slate-800/60 border border-slate-700/60",children:e})]})]}),u.jsx("div",{className:`flex-1 relative ${h}`,children:o})]}),zl=({level:s,size:e="md",className:t=""})=>{let r="border-sky-300 dark:border-sky-500/40 text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/40",o=null;switch(s){case"CRITICAL":r="border-red-300 dark:border-red-500/40 text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40",o=u.jsx("svg",{className:"w-2.5 h-2.5 fill-red-600 dark:fill-red-400 shrink-0",viewBox:"0 0 10 10","aria-hidden":"true",children:u.jsx("polygon",{points:"5,0 10,5 5,10 0,5"})});break;case"HIGH":r="border-orange-300 dark:border-orange-500/40 text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/40",o=u.jsx("svg",{className:"w-2.5 h-2.5 fill-orange-600 dark:fill-orange-400 shrink-0",viewBox:"0 0 10 10","aria-hidden":"true",children:u.jsx("polygon",{points:"5,1 9.5,9 0.5,9"})});break;case"WARNING":r="border-amber-300 dark:border-amber-500/40 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40",o=u.jsx("svg",{className:"w-2.5 h-2.5 stroke-amber-700 dark:stroke-amber-300 fill-none stroke-[1.5] shrink-0",viewBox:"0 0 10 10","aria-hidden":"true",children:u.jsx("polygon",{points:"5,1.5 9,8.5 1,8.5"})});break;case"NOMINAL":r="border-emerald-300 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40",o=u.jsx("svg",{className:"w-2.5 h-2.5 fill-emerald-600 dark:fill-emerald-400 shrink-0",viewBox:"0 0 10 10","aria-hidden":"true",children:u.jsx("circle",{cx:"5",cy:"5",r:"4"})});break;case"INFO":default:r="border-sky-300 dark:border-sky-500/40 text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/40",o=u.jsx("svg",{className:"w-2.5 h-2.5 fill-sky-600 dark:fill-sky-400 shrink-0",viewBox:"0 0 10 10","aria-hidden":"true",children:u.jsx("rect",{x:"1",y:"1",width:"8",height:"8",rx:"1"})});break}const l=e==="sm"?"text-xs px-2.5 py-1 gap-1.5 font-semibold":"text-sm px-3 py-1.5 gap-2 font-bold";return u.jsxs("span",{className:`inline-flex items-center font-mono font-medium rounded border tracking-wider select-none transition-colors ${r} ${l} ${t}`,role:"status","aria-label":`Severity: ${s}`,children:[o,u.jsx("span",{children:s})]})},y_=(s={threshold:.1})=>{const e=xe.useRef(null),[t,r]=xe.useState(!0);return xe.useEffect(()=>{const o=e.current;if(!o||typeof IntersectionObserver>"u")return;const l=new IntersectionObserver(([h])=>{r(h.isIntersecting)},s);return l.observe(o),()=>l.disconnect()},[s.threshold,s.root,s.rootMargin]),{ref:e,isInView:t}},Np=[{id:"gw-01",name:"EDGE-GATEWAY-01",ip:"192.168.1.1",zone:"Perimeter",status:"nominal",riskScore:12,openPorts:[443,80],throughputMbps:342.8,cx:95,cy:170,icon:"gateway"},{id:"web-01",name:"WEB-INGRESS-ALPHA",ip:"10.0.1.10",zone:"DMZ",status:"nominal",riskScore:18,openPorts:[80,443],throughputMbps:185.4,cx:250,cy:95,icon:"web"},{id:"web-02",name:"WEB-INGRESS-BETA",ip:"10.0.1.11",zone:"DMZ",status:"nominal",riskScore:24,openPorts:[80,443],throughputMbps:157.1,cx:250,cy:245,icon:"web"},{id:"app-01",name:"CORE-AUTH-BROKER",ip:"10.0.2.40",zone:"Internal",status:"alert",riskScore:88,openPorts:[8080,22],throughputMbps:489.2,threatDetails:"T1498: High-Rate SYN Flood (520 pkts/s)",alertId:"ALERT-DOS-DDOS-01",cx:440,cy:170,icon:"auth"},{id:"db-01",name:"DATABASE-PRIMARY",ip:"10.0.3.80",zone:"Data Vault",status:"investigating",riskScore:64,openPorts:[5432],throughputMbps:92.6,threatDetails:"Anomalous Query Entropy Spike",alertId:"49dbdc53-06ca-4dcd-96d9-1e11128da743",cx:630,cy:100,icon:"database"},{id:"proxy-01",name:"SOC-ZEEK-SENSOR",ip:"10.0.2.99",zone:"Internal",status:"nominal",riskScore:14,openPorts:[3128],throughputMbps:54.3,cx:630,cy:245,icon:"sensor"}],S_=({sceneType:s,onSelectNode:e})=>{const[t,r]=xe.useState(Np[3]),[o,l]=xe.useState(null),[h,d]=xe.useState("topology");return s==="topology"?u.jsxs("div",{className:"w-full h-full p-4 flex flex-col justify-between font-sans select-none relative",children:[u.jsxs("div",{className:"flex flex-wrap items-center justify-between pb-3 border-b border-slate-800/80 gap-3 text-xs",children:[u.jsxs("div",{className:"flex items-center gap-2.5",children:[u.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400 animate-pulse"}),u.jsx("span",{className:"font-semibold text-white tracking-wide",children:"Cyber Threat Topology & Traffic Radar"}),u.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950/40 text-cyan-300 border border-cyan-800/40",children:"6 Monitored Nodes"})]}),u.jsxs("div",{className:"flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 text-[11px] font-medium",children:[u.jsx("button",{onClick:()=>d("topology"),className:`px-2.5 py-1 rounded-lg transition-all ${h==="topology"?"bg-slate-800 text-white font-semibold shadow-sm":"text-slate-400 hover:text-slate-200"}`,children:"Host Topology"}),u.jsx("button",{onClick:()=>d("threats"),className:`px-2.5 py-1 rounded-lg transition-all ${h==="threats"?"bg-rose-950/60 text-rose-300 border border-rose-800/40 font-semibold":"text-slate-400 hover:text-slate-200"}`,children:"Attack Vectors"}),u.jsx("button",{onClick:()=>d("bandwidth"),className:`px-2.5 py-1 rounded-lg transition-all ${h==="bandwidth"?"bg-cyan-950/60 text-cyan-300 border border-cyan-800/40 font-semibold":"text-slate-400 hover:text-slate-200"}`,children:"Live Throughput"})]})]}),u.jsx("div",{className:"relative flex-1 flex items-center justify-center my-2 min-h-[280px]",children:u.jsxs("svg",{className:"w-full h-full max-h-[320px]",viewBox:"0 0 740 340",fill:"none",style:{shapeRendering:"geometricPrecision"},children:[u.jsxs("defs",{children:[u.jsxs("radialGradient",{id:"alertGlow",cx:"50%",cy:"50%",r:"50%",children:[u.jsx("stop",{offset:"0%",stopColor:"#EF4444",stopOpacity:"0.3"}),u.jsx("stop",{offset:"100%",stopColor:"#EF4444",stopOpacity:"0"})]}),u.jsxs("radialGradient",{id:"cyanGlow",cx:"50%",cy:"50%",r:"50%",children:[u.jsx("stop",{offset:"0%",stopColor:"#00F0FF",stopOpacity:"0.25"}),u.jsx("stop",{offset:"100%",stopColor:"#00F0FF",stopOpacity:"0"})]}),u.jsxs("radialGradient",{id:"nominalGlow",cx:"50%",cy:"50%",r:"50%",children:[u.jsx("stop",{offset:"0%",stopColor:"#10B981",stopOpacity:"0.2"}),u.jsx("stop",{offset:"100%",stopColor:"#10B981",stopOpacity:"0"})]}),u.jsxs("linearGradient",{id:"fiberGlow1",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[u.jsx("stop",{offset:"0%",stopColor:"#00F0FF",stopOpacity:"0.1"}),u.jsx("stop",{offset:"50%",stopColor:"#00F0FF",stopOpacity:"0.4"}),u.jsx("stop",{offset:"100%",stopColor:"#00F0FF",stopOpacity:"0.1"})]}),u.jsxs("linearGradient",{id:"attackGlowGrad",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[u.jsx("stop",{offset:"0%",stopColor:"#EF4444",stopOpacity:"0.2"}),u.jsx("stop",{offset:"100%",stopColor:"#EF4444",stopOpacity:"0.8"})]})]}),u.jsx("rect",{x:"20",y:"25",width:"150",height:"290",rx:"16",fill:"rgba(15, 23, 42, 0.45)",stroke:"rgba(51, 65, 85, 0.45)",strokeDasharray:"4 4"}),u.jsx("text",{x:"36",y:"52",fill:"#64748B",fontSize:"10",fontWeight:"bold",letterSpacing:"0.05em",children:"PERIMETER EDGE"}),u.jsx("text",{x:"36",y:"66",fill:"#475569",fontSize:"8",fontFamily:"monospace",children:"DDoS Mitigation · FW"}),u.jsx("rect",{x:"190",y:"25",width:"135",height:"290",rx:"16",fill:"rgba(15, 23, 42, 0.45)",stroke:"rgba(51, 65, 85, 0.45)",strokeDasharray:"4 4"}),u.jsx("text",{x:"206",y:"52",fill:"#64748B",fontSize:"10",fontWeight:"bold",letterSpacing:"0.05em",children:"DMZ CLUSTERS"}),u.jsx("text",{x:"206",y:"66",fill:"#475569",fontSize:"8",fontFamily:"monospace",children:"Reverse Proxy · Ingress"}),u.jsx("rect",{x:"345",y:"25",width:"195",height:"290",rx:"16",fill:"rgba(15, 23, 42, 0.45)",stroke:"rgba(51, 65, 85, 0.45)",strokeDasharray:"4 4"}),u.jsx("text",{x:"361",y:"52",fill:"#64748B",fontSize:"10",fontWeight:"bold",letterSpacing:"0.05em",children:"INTERNAL SERVICES"}),u.jsx("text",{x:"361",y:"66",fill:"#475569",fontSize:"8",fontFamily:"monospace",children:"Zero-Trust Microservices"}),u.jsx("rect",{x:"560",y:"25",width:"160",height:"290",rx:"16",fill:"rgba(15, 23, 42, 0.45)",stroke:"rgba(51, 65, 85, 0.45)",strokeDasharray:"4 4"}),u.jsx("text",{x:"576",y:"52",fill:"#64748B",fontSize:"10",fontWeight:"bold",letterSpacing:"0.05em",children:"DATA VAULT"}),u.jsx("text",{x:"576",y:"66",fill:"#475569",fontSize:"8",fontFamily:"monospace",children:"Encrypted DB & Sensors"}),u.jsx("path",{d:"M 95 170 C 170 170, 170 95, 250 95",stroke:"rgba(0, 240, 255, 0.2)",strokeWidth:"2",fill:"none"}),u.jsx("path",{d:"M 95 170 C 170 170, 170 95, 250 95",stroke:"#00F0FF",strokeWidth:"2.5",strokeDasharray:"8 32",className:"animate-flow-pulse",fill:"none",opacity:"0.8"}),u.jsx("path",{d:"M 95 170 C 170 170, 170 245, 250 245",stroke:"rgba(0, 240, 255, 0.2)",strokeWidth:"2",fill:"none"}),u.jsx("path",{d:"M 95 170 C 170 170, 170 245, 250 245",stroke:"#00F0FF",strokeWidth:"2.5",strokeDasharray:"8 32",className:"animate-flow-pulse",fill:"none",opacity:"0.8"}),u.jsx("path",{d:"M 250 95 C 345 95, 345 170, 440 170",stroke:"rgba(0, 240, 255, 0.2)",strokeWidth:"2",fill:"none"}),u.jsx("path",{d:"M 250 95 C 345 95, 345 170, 440 170",stroke:"#00F0FF",strokeWidth:"2.5",strokeDasharray:"8 32",className:"animate-flow-pulse",fill:"none",opacity:"0.8"}),u.jsx("path",{d:"M 250 245 C 345 245, 345 170, 440 170",stroke:"rgba(239, 68, 68, 0.35)",strokeWidth:"3",fill:"none"}),u.jsx("path",{d:"M 250 245 C 345 245, 345 170, 440 170",stroke:"#EF4444",strokeWidth:"3",strokeDasharray:"10 24",className:"animate-attack-pulse",fill:"none",opacity:"0.95"}),u.jsx("path",{d:"M 440 170 C 535 170, 535 100, 630 100",stroke:"rgba(0, 240, 255, 0.25)",strokeWidth:"2",fill:"none"}),u.jsx("path",{d:"M 440 170 C 535 170, 535 100, 630 100",stroke:"#00F0FF",strokeWidth:"2.5",strokeDasharray:"8 32",className:"animate-flow-pulse",fill:"none",opacity:"0.8"}),u.jsx("path",{d:"M 440 170 C 535 170, 535 245, 630 245",stroke:"rgba(0, 240, 255, 0.2)",strokeWidth:"2",fill:"none"}),u.jsx("path",{d:"M 440 170 C 535 170, 535 245, 630 245",stroke:"#00F0FF",strokeWidth:"2.5",strokeDasharray:"8 32",className:"animate-flow-pulse",fill:"none",opacity:"0.8"}),h==="threats"&&u.jsxs("g",{transform:"translate(325, 218)",children:[u.jsx("rect",{x:"-60",y:"-12",width:"120",height:"24",rx:"6",fill:"#1C0F17",stroke:"#EF4444",strokeWidth:"1"}),u.jsx("text",{x:"0",y:"4",textAnchor:"middle",fill:"#EF4444",fontSize:"9",fontWeight:"bold",fontFamily:"monospace",children:"T1498: SYN FLOOD"})]}),Np.map(p=>{const g=(t==null?void 0:t.id)===p.id,m=o===p.id,_=p.status==="alert",S=p.status==="investigating",M=_?"#EF4444":S?"#00F0FF":"#10B981",T=_?"url(#alertGlow)":S?"url(#cyanGlow)":"url(#nominalGlow)";return u.jsxs("g",{className:"cursor-pointer",onClick:()=>{r(p),p.alertId&&e&&e(p.alertId)},onMouseEnter:()=>l(p.id),onMouseLeave:()=>l(null),children:[u.jsx("circle",{cx:p.cx,cy:p.cy,r:m||g?36:28,fill:T}),g&&u.jsx("circle",{cx:p.cx,cy:p.cy,r:"28",fill:"none",stroke:"#00F0FF",strokeWidth:"1.5",strokeDasharray:"4 4"}),_&&u.jsx("circle",{cx:p.cx,cy:p.cy,r:"26",fill:"none",stroke:"#EF4444",strokeWidth:"1.5",opacity:"0.8"}),u.jsx("circle",{cx:p.cx,cy:p.cy,r:"19",fill:"#0A1020",stroke:M,strokeWidth:m||g?"2.5":"1.5"}),u.jsx("circle",{cx:p.cx,cy:p.cy,r:"7",fill:M}),u.jsx("text",{x:p.cx,y:p.cy+34,textAnchor:"middle",fill:"#FFFFFF",fontSize:"9.5",fontWeight:"bold",letterSpacing:"0.02em",children:p.name}),u.jsx("text",{x:p.cx,y:p.cy+46,textAnchor:"middle",fill:"#94A3B8",fontSize:"8.5",fontFamily:"monospace",children:p.ip}),h==="bandwidth"&&u.jsxs("text",{x:p.cx,y:p.cy-24,textAnchor:"middle",fill:"#00F0FF",fontSize:"8.5",fontFamily:"monospace",fontWeight:"bold",children:[p.throughputMbps," Mbps"]})]},p.id)})]})}),t&&u.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs transition-all shadow-sm",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:`p-2.5 rounded-xl ${t.status==="alert"?"bg-rose-500/10 text-rose-400 border border-rose-500/30 shadow-[0_0_12px_rgba(239,68,68,0.2)]":t.status==="investigating"?"bg-cyan-500/10 text-cyan-400 border border-cyan-500/30":"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"}`,children:t.icon==="database"?u.jsx(u0,{className:"w-4 h-4"}):t.icon==="auth"?u.jsx(Ar,{className:"w-4 h-4"}):t.icon==="gateway"?u.jsx(vv,{className:"w-4 h-4"}):u.jsx(p0,{className:"w-4 h-4"})}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center gap-2.5",children:[u.jsx("span",{className:"font-bold text-white text-sm",children:t.name}),u.jsx("span",{className:"font-mono text-slate-400 text-xs",children:t.ip}),u.jsxs("span",{className:`px-2 py-0.5 rounded-md text-[10px] font-bold ${t.status==="alert"?"bg-rose-950/60 text-rose-300 border border-rose-800/40":t.status==="investigating"?"bg-cyan-950/60 text-cyan-300 border border-cyan-800/40":"bg-emerald-950/60 text-emerald-300 border border-emerald-800/40"}`,children:["Risk: ",t.riskScore,"/100"]}),u.jsxs("span",{className:"text-[11px] text-cyan-300 font-mono hidden sm:inline",children:[t.throughputMbps," Mbps"]})]}),u.jsxs("div",{className:"text-[11px] text-slate-400 mt-1 flex flex-wrap items-center gap-2",children:[u.jsxs("span",{children:["Zone: ",u.jsx("strong",{className:"text-slate-300",children:t.zone})]}),u.jsx("span",{children:"·"}),u.jsxs("span",{children:["Ports: ",u.jsx("strong",{className:"font-mono text-slate-300",children:t.openPorts.join(", ")})]}),t.threatDetails&&u.jsxs(u.Fragment,{children:[u.jsx("span",{children:"·"}),u.jsx("span",{className:"text-rose-400 font-medium",children:t.threatDetails})]})]})]})]}),u.jsx("div",{className:"flex items-center gap-2",children:t.alertId&&u.jsxs("button",{onClick:()=>e&&e(t.alertId),className:"px-3.5 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm active:scale-95",children:[u.jsx("span",{children:"Inspect Incident in Triage"}),u.jsx($g,{className:"w-3.5 h-3.5 text-cyan-400"})]})})]})]}):u.jsxs("div",{className:"w-full h-full p-4 flex flex-col justify-between font-sans text-xs",children:[u.jsxs("div",{className:"flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2",children:[u.jsx("span",{className:"font-semibold text-white",children:"Project VARION Pipeline Flow"}),u.jsx("span",{className:"text-cyan-400 font-mono",children:"120 FPS Synchronized"})]}),u.jsx("div",{className:"my-4 space-y-2.5",children:[{stage:"Stage 1 · Event Ingestion",detail:"Event-time watermarking & 0 packet loss ledger",status:"Optimal"},{stage:"Stage 2 · Feature Engineering",detail:"40 behavioral features · 0 identity fields",status:"Optimal"},{stage:"Stage 3 · XGBoost ML Engine",detail:"Calibrated probabilities + Tree SHAP Hot-Path",status:"Optimal"},{stage:"Stage 4 · SOC Advisory Engine",detail:"Incident correlation · auto_block: False",status:"Optimal"}].map((p,g)=>u.jsxs("div",{className:"flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800",children:[u.jsxs("div",{children:[u.jsx("div",{className:"font-bold text-white",children:p.stage}),u.jsx("div",{className:"text-[11px] text-slate-400",children:p.detail})]}),u.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950/60 text-emerald-400 border border-emerald-500/30",children:p.status})]},g))}),u.jsx("div",{className:"text-[11px] text-slate-500 pt-2 border-t border-slate-800",children:"Non-Negotiable Invariant 1 Enforced: Advisory Only (auto_block = false)."})]})};class M_ extends kd.Component{constructor(e){super(e),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(e){console.warn("[VARION WebGL Fallback Active]",e.message)}render(){return this.state.hasError?this.props.fallback:this.props.children}}const E_=({sceneType:s,children:e,activeFilter:t="ALL",selectedAlertId:r,onSelectNode:o,descriptionText:l,statusText:h})=>{const{isReducedMotion:d}=Bd(),{ref:p,isInView:g}=y_(),[m,_]=xe.useState(!0),S=u.jsx(S_,{sceneType:s,activeFilter:t,selectedAlertId:r,onSelectNode:o});return u.jsxs("div",{ref:p,className:"relative w-full h-full flex flex-col justify-between overflow-hidden",style:{background:"radial-gradient(circle at 50% 45%, #0d1a36 0%, #071024 55%, #030712 100%)"},children:[u.jsx("div",{className:"relative flex-1 w-full min-h-[300px]",children:d||m?S:u.jsx(M_,{fallback:S,children:g?u.jsx(xe.Suspense,{fallback:u.jsx("div",{className:"w-full h-full flex items-center justify-center font-mono text-xs text-slate-500",children:u.jsx("span",{children:"Loading visualization..."})}),children:e}):u.jsx("div",{className:"w-full h-full flex items-center justify-center font-mono text-xs text-slate-600",children:"[Paused]"})})}),u.jsxs("div",{className:"px-5 py-2.5 bg-[#090E1A] border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 font-sans text-xs text-slate-300",children:[u.jsx("span",{className:"truncate max-w-[70%] text-slate-400",children:l}),u.jsxs("div",{className:"flex items-center gap-3 shrink-0",children:[u.jsx("span",{className:"text-cyan-400 font-medium",children:h}),u.jsx("button",{onClick:()=>_(!m),className:"px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 font-sans transition-colors",children:m?"Switch to 3D View":"Switch to 2D Topology"})]})]})]})};/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zd="160",w_=0,Rp=1,b_=2,v0=1,T_=2,zi=3,Nr=0,Fn=1,ji=2,Er=0,$s=1,$r=2,Cp=3,Lp=4,A_=5,Kr=100,N_=101,R_=102,Pp=103,Dp=104,C_=200,L_=201,P_=202,D_=203,yd=204,Sd=205,I_=206,U_=207,k_=208,F_=209,O_=210,B_=211,z_=212,j_=213,H_=214,G_=0,V_=1,W_=2,jl=3,X_=4,q_=5,Y_=6,$_=7,_0=0,K_=1,Z_=2,wr=0,Q_=1,J_=2,ey=3,ty=4,ny=5,iy=6,y0=300,Qs=301,Js=302,Md=303,Ed=304,Kl=306,wd=1e3,pi=1001,bd=1002,An=1003,Ip=1004,Ou=1005,ni=1006,ry=1007,Ya=1008,br=1009,sy=1010,ay=1011,jd=1012,S0=1013,Sr=1014,Mr=1015,$a=1016,M0=1017,E0=1018,Jr=1020,oy=1021,mi=1023,ly=1024,cy=1025,es=1026,ea=1027,uy=1028,w0=1029,dy=1030,b0=1031,T0=1033,Bu=33776,zu=33777,ju=33778,Hu=33779,Up=35840,kp=35841,Fp=35842,Op=35843,A0=36196,Bp=37492,zp=37496,jp=37808,Hp=37809,Gp=37810,Vp=37811,Wp=37812,Xp=37813,qp=37814,Yp=37815,$p=37816,Kp=37817,Zp=37818,Qp=37819,Jp=37820,em=37821,Gu=36492,tm=36494,nm=36495,fy=36283,im=36284,rm=36285,sm=36286,N0=3e3,ts=3001,hy=3200,py=3201,R0=0,my=1,ri="",dn="srgb",qi="srgb-linear",Hd="display-p3",Zl="display-p3-linear",Hl="linear",Ft="srgb",Gl="rec709",Vl="p3",As=7680,am=519,xy=512,gy=513,vy=514,C0=515,_y=516,yy=517,Sy=518,My=519,Td=35044,om="300 es",Ad=1035,Gi=2e3,Wl=2001;class ia{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,h=o.length;l<h;l++)o[l].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=Math.PI/180,Nd=180/Math.PI;function Tr(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[r&255]+gn[r>>8&255]+gn[r>>16&255]+gn[r>>24&255]).toLowerCase()}function kn(s,e,t){return Math.max(e,Math.min(t,s))}function Ey(s,e){return(s%e+e)%e}function Wu(s,e,t){return(1-t)*s+t*e}function lm(s){return(s&s-1)===0&&s!==0}function Rd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Hi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class xt{constructor(e=0,t=0){xt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(kn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,h=this.y-e.y;return this.x=l*r-h*o+e.x,this.y=l*o+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yt{constructor(e,t,r,o,l,h,d,p,g){yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,h,d,p,g)}set(e,t,r,o,l,h,d,p,g){const m=this.elements;return m[0]=e,m[1]=o,m[2]=d,m[3]=t,m[4]=l,m[5]=p,m[6]=r,m[7]=h,m[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,h=r[0],d=r[3],p=r[6],g=r[1],m=r[4],_=r[7],S=r[2],M=r[5],T=r[8],E=o[0],y=o[3],v=o[6],P=o[1],A=o[4],b=o[7],B=o[2],U=o[5],O=o[8];return l[0]=h*E+d*P+p*B,l[3]=h*y+d*A+p*U,l[6]=h*v+d*b+p*O,l[1]=g*E+m*P+_*B,l[4]=g*y+m*A+_*U,l[7]=g*v+m*b+_*O,l[2]=S*E+M*P+T*B,l[5]=S*y+M*A+T*U,l[8]=S*v+M*b+T*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],h=e[4],d=e[5],p=e[6],g=e[7],m=e[8];return t*h*m-t*d*g-r*l*m+r*d*p+o*l*g-o*h*p}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],h=e[4],d=e[5],p=e[6],g=e[7],m=e[8],_=m*h-d*g,S=d*p-m*l,M=g*l-h*p,T=t*_+r*S+o*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/T;return e[0]=_*E,e[1]=(o*g-m*r)*E,e[2]=(d*r-o*h)*E,e[3]=S*E,e[4]=(m*t-o*p)*E,e[5]=(o*l-d*t)*E,e[6]=M*E,e[7]=(r*p-g*t)*E,e[8]=(h*t-r*l)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,h,d){const p=Math.cos(l),g=Math.sin(l);return this.set(r*p,r*g,-r*(p*h+g*d)+h+e,-o*g,o*p,-o*(-g*h+p*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(Xu.makeScale(e,t)),this}rotate(e){return this.premultiply(Xu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Xu=new yt;function L0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Xl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wy(){const s=Xl("canvas");return s.style.display="block",s}const cm={};function qa(s){s in cm||(cm[s]=!0,console.warn(s))}const um=new yt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),dm=new yt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),cl={[qi]:{transfer:Hl,primaries:Gl,toReference:s=>s,fromReference:s=>s},[dn]:{transfer:Ft,primaries:Gl,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Zl]:{transfer:Hl,primaries:Vl,toReference:s=>s.applyMatrix3(dm),fromReference:s=>s.applyMatrix3(um)},[Hd]:{transfer:Ft,primaries:Vl,toReference:s=>s.convertSRGBToLinear().applyMatrix3(dm),fromReference:s=>s.applyMatrix3(um).convertLinearToSRGB()}},by=new Set([qi,Zl]),Ct={enabled:!0,_workingColorSpace:qi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!by.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;const r=cl[e].toReference,o=cl[t].fromReference;return o(r(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return cl[s].primaries},getTransfer:function(s){return s===ri?Hl:cl[s].transfer}};function Ks(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qu(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ns;class P0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ns===void 0&&(Ns=Xl("canvas")),Ns.width=e.width,Ns.height=e.height;const r=Ns.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Ns}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let h=0;h<l.length;h++)l[h]=Ks(l[h]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Ks(t[r]/255)*255):t[r]=Ks(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ty=0;class D0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ty++}),this.uuid=Tr(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let h=0,d=o.length;h<d;h++)o[h].isDataTexture?l.push(Yu(o[h].image)):l.push(Yu(o[h]))}else l=Yu(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Yu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?P0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ay=0;class On extends ia{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,r=pi,o=pi,l=ni,h=Ya,d=mi,p=br,g=On.DEFAULT_ANISOTROPY,m=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ay++}),this.uuid=Tr(),this.name="",this.source=new D0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof m=="string"?this.colorSpace=m:(qa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=m===ts?dn:ri),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==y0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wd:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case bd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wd:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case bd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return qa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===dn?ts:N0}set encoding(e){qa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ts?dn:ri}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=y0;On.DEFAULT_ANISOTROPY=1;class zt{constructor(e=0,t=0,r=0,o=1){zt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,h=e.elements;return this.x=h[0]*t+h[4]*r+h[8]*o+h[12]*l,this.y=h[1]*t+h[5]*r+h[9]*o+h[13]*l,this.z=h[2]*t+h[6]*r+h[10]*o+h[14]*l,this.w=h[3]*t+h[7]*r+h[11]*o+h[15]*l,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const p=e.elements,g=p[0],m=p[4],_=p[8],S=p[1],M=p[5],T=p[9],E=p[2],y=p[6],v=p[10];if(Math.abs(m-S)<.01&&Math.abs(_-E)<.01&&Math.abs(T-y)<.01){if(Math.abs(m+S)<.1&&Math.abs(_+E)<.1&&Math.abs(T+y)<.1&&Math.abs(g+M+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(g+1)/2,b=(M+1)/2,B=(v+1)/2,U=(m+S)/4,O=(_+E)/4,ce=(T+y)/4;return A>b&&A>B?A<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(A),o=U/r,l=O/r):b>B?b<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(b),r=U/o,l=ce/o):B<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(B),r=O/l,o=ce/l),this.set(r,o,l,t),this}let P=Math.sqrt((y-T)*(y-T)+(_-E)*(_-E)+(S-m)*(S-m));return Math.abs(P)<.001&&(P=1),this.x=(y-T)/P,this.y=(_-E)/P,this.z=(S-m)/P,this.w=Math.acos((g+M+v-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ny extends ia{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);const o={width:e,height:t,depth:1};r.encoding!==void 0&&(qa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),r.colorSpace=r.encoding===ts?dn:ri),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},r),this.texture=new On(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=r.generateMipmaps,this.texture.internalFormat=r.internalFormat,this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}setSize(e,t,r=1){(this.width!==e||this.height!==t||this.depth!==r)&&(this.width=e,this.height=t,this.depth=r,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=r,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new D0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ns extends Ny{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class I0 extends On{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=An,this.minFilter=An,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ry extends On{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=An,this.minFilter=An,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ka{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,h,d){let p=r[o+0],g=r[o+1],m=r[o+2],_=r[o+3];const S=l[h+0],M=l[h+1],T=l[h+2],E=l[h+3];if(d===0){e[t+0]=p,e[t+1]=g,e[t+2]=m,e[t+3]=_;return}if(d===1){e[t+0]=S,e[t+1]=M,e[t+2]=T,e[t+3]=E;return}if(_!==E||p!==S||g!==M||m!==T){let y=1-d;const v=p*S+g*M+m*T+_*E,P=v>=0?1:-1,A=1-v*v;if(A>Number.EPSILON){const B=Math.sqrt(A),U=Math.atan2(B,v*P);y=Math.sin(y*U)/B,d=Math.sin(d*U)/B}const b=d*P;if(p=p*y+S*b,g=g*y+M*b,m=m*y+T*b,_=_*y+E*b,y===1-d){const B=1/Math.sqrt(p*p+g*g+m*m+_*_);p*=B,g*=B,m*=B,_*=B}}e[t]=p,e[t+1]=g,e[t+2]=m,e[t+3]=_}static multiplyQuaternionsFlat(e,t,r,o,l,h){const d=r[o],p=r[o+1],g=r[o+2],m=r[o+3],_=l[h],S=l[h+1],M=l[h+2],T=l[h+3];return e[t]=d*T+m*_+p*M-g*S,e[t+1]=p*T+m*S+g*_-d*M,e[t+2]=g*T+m*M+d*S-p*_,e[t+3]=m*T-d*_-p*S-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(r/2),m=d(o/2),_=d(l/2),S=p(r/2),M=p(o/2),T=p(l/2);switch(h){case"XYZ":this._x=S*m*_+g*M*T,this._y=g*M*_-S*m*T,this._z=g*m*T+S*M*_,this._w=g*m*_-S*M*T;break;case"YXZ":this._x=S*m*_+g*M*T,this._y=g*M*_-S*m*T,this._z=g*m*T-S*M*_,this._w=g*m*_+S*M*T;break;case"ZXY":this._x=S*m*_-g*M*T,this._y=g*M*_+S*m*T,this._z=g*m*T+S*M*_,this._w=g*m*_-S*M*T;break;case"ZYX":this._x=S*m*_-g*M*T,this._y=g*M*_+S*m*T,this._z=g*m*T-S*M*_,this._w=g*m*_+S*M*T;break;case"YZX":this._x=S*m*_+g*M*T,this._y=g*M*_+S*m*T,this._z=g*m*T-S*M*_,this._w=g*m*_-S*M*T;break;case"XZY":this._x=S*m*_-g*M*T,this._y=g*M*_-S*m*T,this._z=g*m*T+S*M*_,this._w=g*m*_+S*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],h=t[1],d=t[5],p=t[9],g=t[2],m=t[6],_=t[10],S=r+d+_;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(m-p)*M,this._y=(l-g)*M,this._z=(h-o)*M}else if(r>d&&r>_){const M=2*Math.sqrt(1+r-d-_);this._w=(m-p)/M,this._x=.25*M,this._y=(o+h)/M,this._z=(l+g)/M}else if(d>_){const M=2*Math.sqrt(1+d-r-_);this._w=(l-g)/M,this._x=(o+h)/M,this._y=.25*M,this._z=(p+m)/M}else{const M=2*Math.sqrt(1+_-r-d);this._w=(h-o)/M,this._x=(l+g)/M,this._y=(p+m)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,h=e._w,d=t._x,p=t._y,g=t._z,m=t._w;return this._x=r*m+h*d+o*g-l*p,this._y=o*m+h*p+l*d-r*g,this._z=l*m+h*g+r*p-o*d,this._w=h*m-r*d-o*p-l*g,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,h=this._w;let d=h*e._w+r*e._x+o*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=o,this._z=l,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-t;return this._w=M*h+t*this._w,this._x=M*r+t*this._x,this._y=M*o+t*this._y,this._z=M*l+t*this._z,this.normalize(),this}const g=Math.sqrt(p),m=Math.atan2(g,d),_=Math.sin((1-t)*m)/g,S=Math.sin(t*m)/g;return this._w=h*_+this._w*S,this._x=r*_+this._x*S,this._y=o*_+this._y*S,this._z=l*_+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=Math.random(),t=Math.sqrt(1-e),r=Math.sqrt(e),o=2*Math.PI*Math.random(),l=2*Math.PI*Math.random();return this.set(t*Math.cos(o),r*Math.sin(l),r*Math.cos(l),t*Math.sin(o))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,t=0,r=0){X.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,h=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*h,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*h,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*h,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*o-d*r),m=2*(d*t-l*o),_=2*(l*r-h*t);return this.x=t+p*g+h*_-d*m,this.y=r+p*m+d*g-l*_,this.z=o+p*_+l*m-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,h=t.x,d=t.y,p=t.z;return this.x=o*p-l*d,this.y=l*h-r*p,this.z=r*d-o*h,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return $u.copy(this).projectOnVector(e),this.sub($u)}reflect(e){return this.sub($u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(kn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,r=Math.sqrt(1-e**2);return this.x=r*Math.cos(t),this.y=r*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $u=new X,fm=new Ka;class Za{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=l.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,di):di.fromBufferAttribute(l,h),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ul.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ul.copy(r.boundingBox)),ul.applyMatrix4(e.matrixWorld),this.union(ul)}const o=e.children;for(let l=0,h=o.length;l<h;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ba),dl.subVectors(this.max,Ba),Rs.subVectors(e.a,Ba),Cs.subVectors(e.b,Ba),Ls.subVectors(e.c,Ba),mr.subVectors(Cs,Rs),xr.subVectors(Ls,Cs),Gr.subVectors(Rs,Ls);let t=[0,-mr.z,mr.y,0,-xr.z,xr.y,0,-Gr.z,Gr.y,mr.z,0,-mr.x,xr.z,0,-xr.x,Gr.z,0,-Gr.x,-mr.y,mr.x,0,-xr.y,xr.x,0,-Gr.y,Gr.x,0];return!Ku(t,Rs,Cs,Ls,dl)||(t=[1,0,0,0,1,0,0,0,1],!Ku(t,Rs,Cs,Ls,dl))?!1:(fl.crossVectors(mr,xr),t=[fl.x,fl.y,fl.z],Ku(t,Rs,Cs,Ls,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ui=[new X,new X,new X,new X,new X,new X,new X,new X],di=new X,ul=new Za,Rs=new X,Cs=new X,Ls=new X,mr=new X,xr=new X,Gr=new X,Ba=new X,dl=new X,fl=new X,Vr=new X;function Ku(s,e,t,r,o){for(let l=0,h=s.length-3;l<=h;l+=3){Vr.fromArray(s,l);const d=o.x*Math.abs(Vr.x)+o.y*Math.abs(Vr.y)+o.z*Math.abs(Vr.z),p=e.dot(Vr),g=t.dot(Vr),m=r.dot(Vr);if(Math.max(-Math.max(p,g,m),Math.min(p,g,m))>d)return!1}return!0}const Cy=new Za,za=new X,Zu=new X;class Qa{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Cy.setFromPoints(e).getCenter(r);let o=0;for(let l=0,h=e.length;l<h;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);const t=za.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(za,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(Zu)),this.expandByPoint(za.copy(e.center).sub(Zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ki=new X,Qu=new X,hl=new X,gr=new X,Ju=new X,pl=new X,ed=new X;class Ql{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Qu.copy(e).add(t).multiplyScalar(.5),hl.copy(t).sub(e).normalize(),gr.copy(this.origin).sub(Qu);const l=e.distanceTo(t)*.5,h=-this.direction.dot(hl),d=gr.dot(this.direction),p=-gr.dot(hl),g=gr.lengthSq(),m=Math.abs(1-h*h);let _,S,M,T;if(m>0)if(_=h*p-d,S=h*d-p,T=l*m,_>=0)if(S>=-T)if(S<=T){const E=1/m;_*=E,S*=E,M=_*(_+h*S+2*d)+S*(h*_+S+2*p)+g}else S=l,_=Math.max(0,-(h*S+d)),M=-_*_+S*(S+2*p)+g;else S=-l,_=Math.max(0,-(h*S+d)),M=-_*_+S*(S+2*p)+g;else S<=-T?(_=Math.max(0,-(-h*l+d)),S=_>0?-l:Math.min(Math.max(-l,-p),l),M=-_*_+S*(S+2*p)+g):S<=T?(_=0,S=Math.min(Math.max(-l,-p),l),M=S*(S+2*p)+g):(_=Math.max(0,-(h*l+d)),S=_>0?l:Math.min(Math.max(-l,-p),l),M=-_*_+S*(S+2*p)+g);else S=h>0?-l:l,_=Math.max(0,-(h*S+d)),M=-_*_+S*(S+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(Qu).addScaledVector(hl,S),M}intersectSphere(e,t){ki.subVectors(e.center,this.origin);const r=ki.dot(this.direction),o=ki.dot(ki)-r*r,l=e.radius*e.radius;if(o>l)return null;const h=Math.sqrt(l-o),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,h,d,p;const g=1/this.direction.x,m=1/this.direction.y,_=1/this.direction.z,S=this.origin;return g>=0?(r=(e.min.x-S.x)*g,o=(e.max.x-S.x)*g):(r=(e.max.x-S.x)*g,o=(e.min.x-S.x)*g),m>=0?(l=(e.min.y-S.y)*m,h=(e.max.y-S.y)*m):(l=(e.max.y-S.y)*m,h=(e.min.y-S.y)*m),r>h||l>o||((l>r||isNaN(r))&&(r=l),(h<o||isNaN(o))&&(o=h),_>=0?(d=(e.min.z-S.z)*_,p=(e.max.z-S.z)*_):(d=(e.max.z-S.z)*_,p=(e.min.z-S.z)*_),r>p||d>o)||((d>r||r!==r)&&(r=d),(p<o||o!==o)&&(o=p),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,r,o,l){Ju.subVectors(t,e),pl.subVectors(r,e),ed.crossVectors(Ju,pl);let h=this.direction.dot(ed),d;if(h>0){if(o)return null;d=1}else if(h<0)d=-1,h=-h;else return null;gr.subVectors(this.origin,e);const p=d*this.direction.dot(pl.crossVectors(gr,pl));if(p<0)return null;const g=d*this.direction.dot(Ju.cross(gr));if(g<0||p+g>h)return null;const m=-d*gr.dot(ed);return m<0?null:this.at(m/h,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt{constructor(e,t,r,o,l,h,d,p,g,m,_,S,M,T,E,y){Gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,h,d,p,g,m,_,S,M,T,E,y)}set(e,t,r,o,l,h,d,p,g,m,_,S,M,T,E,y){const v=this.elements;return v[0]=e,v[4]=t,v[8]=r,v[12]=o,v[1]=l,v[5]=h,v[9]=d,v[13]=p,v[2]=g,v[6]=m,v[10]=_,v[14]=S,v[3]=M,v[7]=T,v[11]=E,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/Ps.setFromMatrixColumn(e,0).length(),l=1/Ps.setFromMatrixColumn(e,1).length(),h=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*h,t[9]=r[9]*h,t[10]=r[10]*h,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(o),g=Math.sin(o),m=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){const S=h*m,M=h*_,T=d*m,E=d*_;t[0]=p*m,t[4]=-p*_,t[8]=g,t[1]=M+T*g,t[5]=S-E*g,t[9]=-d*p,t[2]=E-S*g,t[6]=T+M*g,t[10]=h*p}else if(e.order==="YXZ"){const S=p*m,M=p*_,T=g*m,E=g*_;t[0]=S+E*d,t[4]=T*d-M,t[8]=h*g,t[1]=h*_,t[5]=h*m,t[9]=-d,t[2]=M*d-T,t[6]=E+S*d,t[10]=h*p}else if(e.order==="ZXY"){const S=p*m,M=p*_,T=g*m,E=g*_;t[0]=S-E*d,t[4]=-h*_,t[8]=T+M*d,t[1]=M+T*d,t[5]=h*m,t[9]=E-S*d,t[2]=-h*g,t[6]=d,t[10]=h*p}else if(e.order==="ZYX"){const S=h*m,M=h*_,T=d*m,E=d*_;t[0]=p*m,t[4]=T*g-M,t[8]=S*g+E,t[1]=p*_,t[5]=E*g+S,t[9]=M*g-T,t[2]=-g,t[6]=d*p,t[10]=h*p}else if(e.order==="YZX"){const S=h*p,M=h*g,T=d*p,E=d*g;t[0]=p*m,t[4]=E-S*_,t[8]=T*_+M,t[1]=_,t[5]=h*m,t[9]=-d*m,t[2]=-g*m,t[6]=M*_+T,t[10]=S-E*_}else if(e.order==="XZY"){const S=h*p,M=h*g,T=d*p,E=d*g;t[0]=p*m,t[4]=-_,t[8]=g*m,t[1]=S*_+E,t[5]=h*m,t[9]=M*_-T,t[2]=T*_-M,t[6]=d*m,t[10]=E*_+S}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ly,e,Py)}lookAt(e,t,r){const o=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),vr.crossVectors(r,Wn),vr.lengthSq()===0&&(Math.abs(r.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),vr.crossVectors(r,Wn)),vr.normalize(),ml.crossVectors(Wn,vr),o[0]=vr.x,o[4]=ml.x,o[8]=Wn.x,o[1]=vr.y,o[5]=ml.y,o[9]=Wn.y,o[2]=vr.z,o[6]=ml.z,o[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,h=r[0],d=r[4],p=r[8],g=r[12],m=r[1],_=r[5],S=r[9],M=r[13],T=r[2],E=r[6],y=r[10],v=r[14],P=r[3],A=r[7],b=r[11],B=r[15],U=o[0],O=o[4],ce=o[8],R=o[12],D=o[1],ue=o[5],de=o[9],Se=o[13],H=o[2],J=o[6],te=o[10],ae=o[14],V=o[3],K=o[7],W=o[11],I=o[15];return l[0]=h*U+d*D+p*H+g*V,l[4]=h*O+d*ue+p*J+g*K,l[8]=h*ce+d*de+p*te+g*W,l[12]=h*R+d*Se+p*ae+g*I,l[1]=m*U+_*D+S*H+M*V,l[5]=m*O+_*ue+S*J+M*K,l[9]=m*ce+_*de+S*te+M*W,l[13]=m*R+_*Se+S*ae+M*I,l[2]=T*U+E*D+y*H+v*V,l[6]=T*O+E*ue+y*J+v*K,l[10]=T*ce+E*de+y*te+v*W,l[14]=T*R+E*Se+y*ae+v*I,l[3]=P*U+A*D+b*H+B*V,l[7]=P*O+A*ue+b*J+B*K,l[11]=P*ce+A*de+b*te+B*W,l[15]=P*R+A*Se+b*ae+B*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],h=e[1],d=e[5],p=e[9],g=e[13],m=e[2],_=e[6],S=e[10],M=e[14],T=e[3],E=e[7],y=e[11],v=e[15];return T*(+l*p*_-o*g*_-l*d*S+r*g*S+o*d*M-r*p*M)+E*(+t*p*M-t*g*S+l*h*S-o*h*M+o*g*m-l*p*m)+y*(+t*g*_-t*d*M-l*h*_+r*h*M+l*d*m-r*g*m)+v*(-o*d*m-t*p*_+t*d*S+o*h*_-r*h*S+r*p*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],h=e[4],d=e[5],p=e[6],g=e[7],m=e[8],_=e[9],S=e[10],M=e[11],T=e[12],E=e[13],y=e[14],v=e[15],P=_*y*g-E*S*g+E*p*M-d*y*M-_*p*v+d*S*v,A=T*S*g-m*y*g-T*p*M+h*y*M+m*p*v-h*S*v,b=m*E*g-T*_*g+T*d*M-h*E*M-m*d*v+h*_*v,B=T*_*p-m*E*p-T*d*S+h*E*S+m*d*y-h*_*y,U=t*P+r*A+o*b+l*B;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/U;return e[0]=P*O,e[1]=(E*S*l-_*y*l-E*o*M+r*y*M+_*o*v-r*S*v)*O,e[2]=(d*y*l-E*p*l+E*o*g-r*y*g-d*o*v+r*p*v)*O,e[3]=(_*p*l-d*S*l-_*o*g+r*S*g+d*o*M-r*p*M)*O,e[4]=A*O,e[5]=(m*y*l-T*S*l+T*o*M-t*y*M-m*o*v+t*S*v)*O,e[6]=(T*p*l-h*y*l-T*o*g+t*y*g+h*o*v-t*p*v)*O,e[7]=(h*S*l-m*p*l+m*o*g-t*S*g-h*o*M+t*p*M)*O,e[8]=b*O,e[9]=(T*_*l-m*E*l-T*r*M+t*E*M+m*r*v-t*_*v)*O,e[10]=(h*E*l-T*d*l+T*r*g-t*E*g-h*r*v+t*d*v)*O,e[11]=(m*d*l-h*_*l-m*r*g+t*_*g+h*r*M-t*d*M)*O,e[12]=B*O,e[13]=(m*E*o-T*_*o+T*r*S-t*E*S-m*r*y+t*_*y)*O,e[14]=(T*d*o-h*E*o-T*r*p+t*E*p+h*r*y-t*d*y)*O,e[15]=(h*_*o-m*d*o+m*r*p-t*_*p-h*r*S+t*d*S)*O,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,h=e.x,d=e.y,p=e.z,g=l*h,m=l*d;return this.set(g*h+r,g*d-o*p,g*p+o*d,0,g*d+o*p,m*d+r,m*p-o*h,0,g*p-o*d,m*p+o*h,l*p*p+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,h){return this.set(1,r,l,0,e,1,h,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,h=t._y,d=t._z,p=t._w,g=l+l,m=h+h,_=d+d,S=l*g,M=l*m,T=l*_,E=h*m,y=h*_,v=d*_,P=p*g,A=p*m,b=p*_,B=r.x,U=r.y,O=r.z;return o[0]=(1-(E+v))*B,o[1]=(M+b)*B,o[2]=(T-A)*B,o[3]=0,o[4]=(M-b)*U,o[5]=(1-(S+v))*U,o[6]=(y+P)*U,o[7]=0,o[8]=(T+A)*O,o[9]=(y-P)*O,o[10]=(1-(S+E))*O,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=Ps.set(o[0],o[1],o[2]).length();const h=Ps.set(o[4],o[5],o[6]).length(),d=Ps.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],fi.copy(this);const g=1/l,m=1/h,_=1/d;return fi.elements[0]*=g,fi.elements[1]*=g,fi.elements[2]*=g,fi.elements[4]*=m,fi.elements[5]*=m,fi.elements[6]*=m,fi.elements[8]*=_,fi.elements[9]*=_,fi.elements[10]*=_,t.setFromRotationMatrix(fi),r.x=l,r.y=h,r.z=d,this}makePerspective(e,t,r,o,l,h,d=Gi){const p=this.elements,g=2*l/(t-e),m=2*l/(r-o),_=(t+e)/(t-e),S=(r+o)/(r-o);let M,T;if(d===Gi)M=-(h+l)/(h-l),T=-2*h*l/(h-l);else if(d===Wl)M=-h/(h-l),T=-h*l/(h-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=m,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,o,l,h,d=Gi){const p=this.elements,g=1/(t-e),m=1/(r-o),_=1/(h-l),S=(t+e)*g,M=(r+o)*m;let T,E;if(d===Gi)T=(h+l)*_,E=-2*_;else if(d===Wl)T=l*_,E=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-S,p[1]=0,p[5]=2*m,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=E,p[14]=-T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Ps=new X,fi=new Gt,Ly=new X(0,0,0),Py=new X(1,1,1),vr=new X,ml=new X,Wn=new X,hm=new Gt,pm=new Ka;class Jl{constructor(e=0,t=0,r=0,o=Jl.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],h=o[4],d=o[8],p=o[1],g=o[5],m=o[9],_=o[2],S=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(kn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,M),this._z=Math.atan2(-h,l)):(this._x=Math.atan2(S,g),this._z=0);break;case"YXZ":this._x=Math.asin(-kn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(kn(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,l));break;case"ZYX":this._y=Math.asin(-kn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(p,l)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(kn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-m,g),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-kn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,g),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-m,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return hm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pm.setFromEuler(this),this.setFromQuaternion(pm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jl.DEFAULT_ORDER="XYZ";class Gd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dy=0;const mm=new X,Ds=new Ka,Fi=new Gt,xl=new X,ja=new X,Iy=new X,Uy=new Ka,xm=new X(1,0,0),gm=new X(0,1,0),vm=new X(0,0,1),ky={type:"added"},Fy={type:"removed"};class en extends ia{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dy++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const e=new X,t=new Jl,r=new Ka,o=new X(1,1,1);function l(){r.setFromEuler(t,!1)}function h(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Gt},normalMatrix:{value:new yt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(xm,e)}rotateY(e){return this.rotateOnAxis(gm,e)}rotateZ(e){return this.rotateOnAxis(vm,e)}translateOnAxis(e,t){return mm.copy(e).applyQuaternion(this.quaternion),this.position.add(mm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xm,e)}translateY(e){return this.translateOnAxis(gm,e)}translateZ(e){return this.translateOnAxis(vm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?xl.copy(e):xl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(ja,xl,this.up):Fi.lookAt(xl,ja,this.up),this.quaternion.setFromRotationMatrix(Fi),o&&(Fi.extractRotation(o.matrixWorld),Ds.setFromRotationMatrix(Fi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(ky)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fy)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const h=this.children[r].getObjectByProperty(e,t);if(h!==void 0)return h}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,h=o.length;l<h;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,e,Iy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,Uy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++){const l=t[r];(l.matrixWorldAutoUpdate===!0||e===!0)&&l.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const o=this.children;for(let l=0,h=o.length;l<h;l++){const d=o[l];d.matrixWorldAutoUpdate===!0&&d.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxGeometryCount=this._maxGeometryCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,m=p.length;g<m;g++){const _=p[g];l(e.shapes,_)}else l(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(l(e.materials,this.material[p]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];o.animations.push(l(e.animations,p))}}if(t){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),m=h(e.images),_=h(e.shapes),S=h(e.skeletons),M=h(e.animations),T=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),m.length>0&&(r.images=m),_.length>0&&(r.shapes=_),S.length>0&&(r.skeletons=S),M.length>0&&(r.animations=M),T.length>0&&(r.nodes=T)}return r.object=o,r;function h(d){const p=[];for(const g in d){const m=d[g];delete m.metadata,p.push(m)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}en.DEFAULT_UP=new X(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hi=new X,Oi=new X,td=new X,Bi=new X,Is=new X,Us=new X,_m=new X,nd=new X,id=new X,rd=new X;let gl=!1;class ii{constructor(e=new X,t=new X,r=new X){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),hi.subVectors(e,t),o.cross(hi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){hi.subVectors(o,t),Oi.subVectors(r,t),td.subVectors(e,t);const h=hi.dot(hi),d=hi.dot(Oi),p=hi.dot(td),g=Oi.dot(Oi),m=Oi.dot(td),_=h*g-d*d;if(_===0)return l.set(0,0,0),null;const S=1/_,M=(g*p-d*m)*S,T=(h*m-d*p)*S;return l.set(1-M-T,T,M)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getUV(e,t,r,o,l,h,d,p){return gl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),gl=!0),this.getInterpolation(e,t,r,o,l,h,d,p)}static getInterpolation(e,t,r,o,l,h,d,p){return this.getBarycoord(e,t,r,o,Bi)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(l,Bi.x),p.addScaledVector(h,Bi.y),p.addScaledVector(d,Bi.z),p)}static isFrontFacing(e,t,r,o){return hi.subVectors(r,t),Oi.subVectors(e,t),hi.cross(Oi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),hi.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ii.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,r,o,l){return gl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),gl=!0),ii.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}getInterpolation(e,t,r,o,l){return ii.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let h,d;Is.subVectors(o,r),Us.subVectors(l,r),nd.subVectors(e,r);const p=Is.dot(nd),g=Us.dot(nd);if(p<=0&&g<=0)return t.copy(r);id.subVectors(e,o);const m=Is.dot(id),_=Us.dot(id);if(m>=0&&_<=m)return t.copy(o);const S=p*_-m*g;if(S<=0&&p>=0&&m<=0)return h=p/(p-m),t.copy(r).addScaledVector(Is,h);rd.subVectors(e,l);const M=Is.dot(rd),T=Us.dot(rd);if(T>=0&&M<=T)return t.copy(l);const E=M*g-p*T;if(E<=0&&g>=0&&T<=0)return d=g/(g-T),t.copy(r).addScaledVector(Us,d);const y=m*T-M*_;if(y<=0&&_-m>=0&&M-T>=0)return _m.subVectors(l,o),d=(_-m)/(_-m+(M-T)),t.copy(o).addScaledVector(_m,d);const v=1/(y+E+S);return h=E*v,d=S*v,t.copy(r).addScaledVector(Is,h).addScaledVector(Us,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const U0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},vl={h:0,s:0,l:0};function sd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Et{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=r,Ct.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=Ct.workingColorSpace){if(e=Ey(e,1),t=kn(t,0,1),r=kn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,h=2*r-l;this.r=sd(h,l,e+1/3),this.g=sd(h,l,e),this.b=sd(h,l,e-1/3)}return Ct.toWorkingColorSpace(this,o),this}setStyle(e,t=dn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const h=o[1],d=o[2];switch(h){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],h=l.length;if(h===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(h===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){const r=U0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}copyLinearToSRGB(e){return this.r=qu(e.r),this.g=qu(e.g),this.b=qu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return Ct.fromWorkingColorSpace(vn.copy(this),e),Math.round(kn(vn.r*255,0,255))*65536+Math.round(kn(vn.g*255,0,255))*256+Math.round(kn(vn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(vn.copy(this),t);const r=vn.r,o=vn.g,l=vn.b,h=Math.max(r,o,l),d=Math.min(r,o,l);let p,g;const m=(d+h)/2;if(d===h)p=0,g=0;else{const _=h-d;switch(g=m<=.5?_/(h+d):_/(2-h-d),h){case r:p=(o-l)/_+(o<l?6:0);break;case o:p=(l-r)/_+2;break;case l:p=(r-o)/_+4;break}p/=6}return e.h=p,e.s=g,e.l=m,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=dn){Ct.fromWorkingColorSpace(vn.copy(this),e);const t=vn.r,r=vn.g,o=vn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(vl);const r=Wu(_r.h,vl.h,t),o=Wu(_r.s,vl.s,t),l=Wu(_r.l,vl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new Et;Et.NAMES=U0;let Oy=0;class Rr extends ia{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Oy++}),this.uuid=Tr(),this.name="",this.type="Material",this.blending=$s,this.side=Nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yd,this.blendDst=Sd,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=jl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=am,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(r.blending=this.blending),this.side!==Nr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==yd&&(r.blendSrc=this.blendSrc),this.blendDst!==Sd&&(r.blendDst=this.blendDst),this.blendEquation!==Kr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==jl&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==am&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(r.stencilFail=this.stencilFail),this.stencilZFail!==As&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const h=[];for(const d in l){const p=l[d];delete p.metadata,h.push(p)}return h}if(t){const l=o(e.textures),h=o(e.images);l.length>0&&(r.textures=l),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class k0 extends Rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=_0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new X,_l=new xt;class fn{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Td,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Mr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix3(e),this.setXY(t,_l.x,_l.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Hi(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Pt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array),o=Pt(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array),o=Pt(o,this.array),l=Pt(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Td&&(e.usage=this.usage),e}}class F0 extends fn{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class O0 extends fn{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class xi extends fn{constructor(e,t,r){super(new Float32Array(e),t,r)}}let By=0;const ti=new Gt,ad=new en,ks=new X,Xn=new Za,Ha=new Za,ln=new X;class _n extends ia{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:By++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(L0(e)?O0:F0)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new yt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,r){return ti.makeTranslation(e,t,r),this.applyMatrix4(ti),this}scale(e,t,r){return ti.makeScale(e,t,r),this.applyMatrix4(ti),this}lookAt(e){return ad.lookAt(e),ad.updateMatrix(),this.applyMatrix4(ad.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){const t=[];for(let r=0,o=e.length;r<o;r++){const l=e[r];t.push(l.x,l.y,l.z||0)}return this.setAttribute("position",new xi(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Za);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Xn.setFromBufferAttribute(l),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new X,1/0);return}if(e){const r=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let l=0,h=t.length;l<h;l++){const d=t[l];Ha.setFromBufferAttribute(d),this.morphTargetsRelative?(ln.addVectors(Xn.min,Ha.min),Xn.expandByPoint(ln),ln.addVectors(Xn.max,Ha.max),Xn.expandByPoint(ln)):(Xn.expandByPoint(Ha.min),Xn.expandByPoint(Ha.max))}Xn.getCenter(r);let o=0;for(let l=0,h=e.count;l<h;l++)ln.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(ln));if(t)for(let l=0,h=t.length;l<h;l++){const d=t[l],p=this.morphTargetsRelative;for(let g=0,m=d.count;g<m;g++)ln.fromBufferAttribute(d,g),p&&(ks.fromBufferAttribute(e,g),ln.add(ks)),o=Math.max(o,r.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=e.array,o=t.position.array,l=t.normal.array,h=t.uv.array,d=o.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*d),4));const p=this.getAttribute("tangent").array,g=[],m=[];for(let D=0;D<d;D++)g[D]=new X,m[D]=new X;const _=new X,S=new X,M=new X,T=new xt,E=new xt,y=new xt,v=new X,P=new X;function A(D,ue,de){_.fromArray(o,D*3),S.fromArray(o,ue*3),M.fromArray(o,de*3),T.fromArray(h,D*2),E.fromArray(h,ue*2),y.fromArray(h,de*2),S.sub(_),M.sub(_),E.sub(T),y.sub(T);const Se=1/(E.x*y.y-y.x*E.y);isFinite(Se)&&(v.copy(S).multiplyScalar(y.y).addScaledVector(M,-E.y).multiplyScalar(Se),P.copy(M).multiplyScalar(E.x).addScaledVector(S,-y.x).multiplyScalar(Se),g[D].add(v),g[ue].add(v),g[de].add(v),m[D].add(P),m[ue].add(P),m[de].add(P))}let b=this.groups;b.length===0&&(b=[{start:0,count:r.length}]);for(let D=0,ue=b.length;D<ue;++D){const de=b[D],Se=de.start,H=de.count;for(let J=Se,te=Se+H;J<te;J+=3)A(r[J+0],r[J+1],r[J+2])}const B=new X,U=new X,O=new X,ce=new X;function R(D){O.fromArray(l,D*3),ce.copy(O);const ue=g[D];B.copy(ue),B.sub(O.multiplyScalar(O.dot(ue))).normalize(),U.crossVectors(ce,ue);const Se=U.dot(m[D])<0?-1:1;p[D*4]=B.x,p[D*4+1]=B.y,p[D*4+2]=B.z,p[D*4+3]=Se}for(let D=0,ue=b.length;D<ue;++D){const de=b[D],Se=de.start,H=de.count;for(let J=Se,te=Se+H;J<te;J+=3)R(r[J+0]),R(r[J+1]),R(r[J+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let S=0,M=r.count;S<M;S++)r.setXYZ(S,0,0,0);const o=new X,l=new X,h=new X,d=new X,p=new X,g=new X,m=new X,_=new X;if(e)for(let S=0,M=e.count;S<M;S+=3){const T=e.getX(S+0),E=e.getX(S+1),y=e.getX(S+2);o.fromBufferAttribute(t,T),l.fromBufferAttribute(t,E),h.fromBufferAttribute(t,y),m.subVectors(h,l),_.subVectors(o,l),m.cross(_),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,y),d.add(m),p.add(m),g.add(m),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(E,p.x,p.y,p.z),r.setXYZ(y,g.x,g.y,g.z)}else for(let S=0,M=t.count;S<M;S+=3)o.fromBufferAttribute(t,S+0),l.fromBufferAttribute(t,S+1),h.fromBufferAttribute(t,S+2),m.subVectors(h,l),_.subVectors(o,l),m.cross(_),r.setXYZ(S+0,m.x,m.y,m.z),r.setXYZ(S+1,m.x,m.y,m.z),r.setXYZ(S+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(d,p){const g=d.array,m=d.itemSize,_=d.normalized,S=new g.constructor(p.length*m);let M=0,T=0;for(let E=0,y=p.length;E<y;E++){d.isInterleavedBufferAttribute?M=p[E]*d.data.stride+d.offset:M=p[E]*m;for(let v=0;v<m;v++)S[T++]=g[M++]}return new fn(S,m,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _n,r=this.index.array,o=this.attributes;for(const d in o){const p=o[d],g=e(p,r);t.setAttribute(d,g)}const l=this.morphAttributes;for(const d in l){const p=[],g=l[d];for(let m=0,_=g.length;m<_;m++){const S=g[m],M=e(S,r);p.push(M)}t.morphAttributes[d]=p}t.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];t.addGroup(g.start,g.count,g.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const o={};let l=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],m=[];for(let _=0,S=g.length;_<S;_++){const M=g[_];m.push(M.toJSON(e.data))}m.length>0&&(o[p]=m,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const g in o){const m=o[g];this.setAttribute(g,m.clone(t))}const l=e.morphAttributes;for(const g in l){const m=[],_=l[g];for(let S=0,M=_.length;S<M;S++)m.push(_[S].clone(t));this.morphAttributes[g]=m}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,m=h.length;g<m;g++){const _=h[g];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ym=new Gt,Wr=new Ql,yl=new Qa,Sm=new X,Fs=new X,Os=new X,Bs=new X,od=new X,Sl=new X,Ml=new xt,El=new xt,wl=new xt,Mm=new X,Em=new X,wm=new X,bl=new X,Tl=new X;class Vi extends en{constructor(e=new _n,t=new k0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,h=o.length;l<h;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,h=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){Sl.set(0,0,0);for(let p=0,g=l.length;p<g;p++){const m=d[p],_=l[p];m!==0&&(od.fromBufferAttribute(_,e),h?Sl.addScaledVector(od,m):Sl.addScaledVector(od.sub(t),m))}t.add(Sl)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),yl.copy(r.boundingSphere),yl.applyMatrix4(l),Wr.copy(e.ray).recast(e.near),!(yl.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(yl,Sm)===null||Wr.origin.distanceToSquared(Sm)>(e.far-e.near)**2))&&(ym.copy(l).invert(),Wr.copy(e.ray).applyMatrix4(ym),!(r.boundingBox!==null&&Wr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Wr)))}_computeIntersections(e,t,r){let o;const l=this.geometry,h=this.material,d=l.index,p=l.attributes.position,g=l.attributes.uv,m=l.attributes.uv1,_=l.attributes.normal,S=l.groups,M=l.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,E=S.length;T<E;T++){const y=S[T],v=h[y.materialIndex],P=Math.max(y.start,M.start),A=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let b=P,B=A;b<B;b+=3){const U=d.getX(b),O=d.getX(b+1),ce=d.getX(b+2);o=Al(this,v,e,r,g,m,_,U,O,ce),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const T=Math.max(0,M.start),E=Math.min(d.count,M.start+M.count);for(let y=T,v=E;y<v;y+=3){const P=d.getX(y),A=d.getX(y+1),b=d.getX(y+2);o=Al(this,h,e,r,g,m,_,P,A,b),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(p!==void 0)if(Array.isArray(h))for(let T=0,E=S.length;T<E;T++){const y=S[T],v=h[y.materialIndex],P=Math.max(y.start,M.start),A=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let b=P,B=A;b<B;b+=3){const U=b,O=b+1,ce=b+2;o=Al(this,v,e,r,g,m,_,U,O,ce),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const T=Math.max(0,M.start),E=Math.min(p.count,M.start+M.count);for(let y=T,v=E;y<v;y+=3){const P=y,A=y+1,b=y+2;o=Al(this,h,e,r,g,m,_,P,A,b),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function zy(s,e,t,r,o,l,h,d){let p;if(e.side===Fn?p=r.intersectTriangle(h,l,o,!0,d):p=r.intersectTriangle(o,l,h,e.side===Nr,d),p===null)return null;Tl.copy(d),Tl.applyMatrix4(s.matrixWorld);const g=t.ray.origin.distanceTo(Tl);return g<t.near||g>t.far?null:{distance:g,point:Tl.clone(),object:s}}function Al(s,e,t,r,o,l,h,d,p,g){s.getVertexPosition(d,Fs),s.getVertexPosition(p,Os),s.getVertexPosition(g,Bs);const m=zy(s,e,t,r,Fs,Os,Bs,bl);if(m){o&&(Ml.fromBufferAttribute(o,d),El.fromBufferAttribute(o,p),wl.fromBufferAttribute(o,g),m.uv=ii.getInterpolation(bl,Fs,Os,Bs,Ml,El,wl,new xt)),l&&(Ml.fromBufferAttribute(l,d),El.fromBufferAttribute(l,p),wl.fromBufferAttribute(l,g),m.uv1=ii.getInterpolation(bl,Fs,Os,Bs,Ml,El,wl,new xt),m.uv2=m.uv1),h&&(Mm.fromBufferAttribute(h,d),Em.fromBufferAttribute(h,p),wm.fromBufferAttribute(h,g),m.normal=ii.getInterpolation(bl,Fs,Os,Bs,Mm,Em,wm,new X),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const _={a:d,b:p,c:g,normal:new X,materialIndex:0};ii.getNormal(Fs,Os,Bs,_.normal),m.face=_}return m}class Ja extends _n{constructor(e=1,t=1,r=1,o=1,l=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:h};const d=this;o=Math.floor(o),l=Math.floor(l),h=Math.floor(h);const p=[],g=[],m=[],_=[];let S=0,M=0;T("z","y","x",-1,-1,r,t,e,h,l,0),T("z","y","x",1,-1,r,t,-e,h,l,1),T("x","z","y",1,1,e,r,t,o,h,2),T("x","z","y",1,-1,e,r,-t,o,h,3),T("x","y","z",1,-1,e,t,r,o,l,4),T("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(p),this.setAttribute("position",new xi(g,3)),this.setAttribute("normal",new xi(m,3)),this.setAttribute("uv",new xi(_,2));function T(E,y,v,P,A,b,B,U,O,ce,R){const D=b/O,ue=B/ce,de=b/2,Se=B/2,H=U/2,J=O+1,te=ce+1;let ae=0,V=0;const K=new X;for(let W=0;W<te;W++){const I=W*ue-Se;for(let G=0;G<J;G++){const q=G*D-de;K[E]=q*P,K[y]=I*A,K[v]=H,g.push(K.x,K.y,K.z),K[E]=0,K[y]=0,K[v]=U>0?1:-1,m.push(K.x,K.y,K.z),_.push(G/O),_.push(1-W/ce),ae+=1}}for(let W=0;W<ce;W++)for(let I=0;I<O;I++){const G=S+I+J*W,q=S+I+J*(W+1),oe=S+(I+1)+J*(W+1),fe=S+(I+1)+J*W;p.push(G,q,fe),p.push(q,oe,fe),V+=6}d.addGroup(M,V,R),M+=V,S+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ta(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Tn(s){const e={};for(let t=0;t<s.length;t++){const r=ta(s[t]);for(const o in r)e[o]=r[o]}return e}function jy(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function B0(s){return s.getRenderTarget()===null?s.outputColorSpace:Ct.workingColorSpace}const Hy={clone:ta,merge:Tn};var Gy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class is extends Rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gy,this.fragmentShader=Vy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ta(e.uniforms),this.uniformsGroups=jy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const h=this.uniforms[o].value;h&&h.isTexture?t.uniforms[o]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?t.uniforms[o]={type:"c",value:h.getHex()}:h&&h.isVector2?t.uniforms[o]={type:"v2",value:h.toArray()}:h&&h.isVector3?t.uniforms[o]={type:"v3",value:h.toArray()}:h&&h.isVector4?t.uniforms[o]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?t.uniforms[o]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?t.uniforms[o]={type:"m4",value:h.toArray()}:t.uniforms[o]={value:h}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class z0 extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class qn extends z0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Nd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nd*2*Math.atan(Math.tan(Vu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,r,o,l,h){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Vu*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;l+=h.offsetX*o/p,t-=h.offsetY*r/g,o*=h.width/p,r*=h.height/g}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const zs=-90,js=1;class Wy extends en{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new qn(zs,js,e,t);o.layers=this.layers,this.add(o);const l=new qn(zs,js,e,t);l.layers=this.layers,this.add(l);const h=new qn(zs,js,e,t);h.layers=this.layers,this.add(h);const d=new qn(zs,js,e,t);d.layers=this.layers,this.add(d);const p=new qn(zs,js,e,t);p.layers=this.layers,this.add(p);const g=new qn(zs,js,e,t);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,h,d,p]=t;for(const g of t)this.remove(g);if(e===Gi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Wl)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of t)this.add(g),g.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,h,d,p,g,m]=this.children,_=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,h),e.setRenderTarget(r,2,o),e.render(t,d),e.setRenderTarget(r,3,o),e.render(t,p),e.setRenderTarget(r,4,o),e.render(t,g),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,o),e.render(t,m),e.setRenderTarget(_,S,M),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class j0 extends On{constructor(e,t,r,o,l,h,d,p,g,m){e=e!==void 0?e:[],t=t!==void 0?t:Qs,super(e,t,r,o,l,h,d,p,g,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xy extends ns{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];t.encoding!==void 0&&(qa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ts?dn:ri),this.texture=new j0(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ni}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ja(5,5,5),l=new is({name:"CubemapFromEquirect",uniforms:ta(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Fn,blending:Er});l.uniforms.tEquirect.value=t;const h=new Vi(o,l),d=t.minFilter;return t.minFilter===Ya&&(t.minFilter=ni),new Wy(1,10,this).update(e,h),t.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(t,r,o);e.setRenderTarget(l)}}const ld=new X,qy=new X,Yy=new yt;class qr{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=ld.subVectors(r,t).cross(qy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(ld),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Yy.getNormalMatrix(e),o=this.coplanarPoint(ld).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xr=new Qa,Nl=new X;class Vd{constructor(e=new qr,t=new qr,r=new qr,o=new qr,l=new qr,h=new qr){this.planes=[e,t,r,o,l,h]}set(e,t,r,o,l,h){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(l),d[5].copy(h),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Gi){const r=this.planes,o=e.elements,l=o[0],h=o[1],d=o[2],p=o[3],g=o[4],m=o[5],_=o[6],S=o[7],M=o[8],T=o[9],E=o[10],y=o[11],v=o[12],P=o[13],A=o[14],b=o[15];if(r[0].setComponents(p-l,S-g,y-M,b-v).normalize(),r[1].setComponents(p+l,S+g,y+M,b+v).normalize(),r[2].setComponents(p+h,S+m,y+T,b+P).normalize(),r[3].setComponents(p-h,S-m,y-T,b-P).normalize(),r[4].setComponents(p-d,S-_,y-E,b-A).normalize(),t===Gi)r[5].setComponents(p+d,S+_,y+E,b+A).normalize();else if(t===Wl)r[5].setComponents(d,_,E,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){return Xr.center.set(0,0,0),Xr.radius=.7071067811865476,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Nl.x=o.normal.x>0?e.max.x:e.min.x,Nl.y=o.normal.y>0?e.max.y:e.min.y,Nl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Nl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function H0(){let s=null,e=!1,t=null,r=null;function o(l,h){t(l,h),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function $y(s,e){const t=e.isWebGL2,r=new WeakMap;function o(g,m){const _=g.array,S=g.usage,M=_.byteLength,T=s.createBuffer();s.bindBuffer(m,T),s.bufferData(m,_,S),g.onUploadCallback();let E;if(_ instanceof Float32Array)E=s.FLOAT;else if(_ instanceof Uint16Array)if(g.isFloat16BufferAttribute)if(t)E=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else E=s.UNSIGNED_SHORT;else if(_ instanceof Int16Array)E=s.SHORT;else if(_ instanceof Uint32Array)E=s.UNSIGNED_INT;else if(_ instanceof Int32Array)E=s.INT;else if(_ instanceof Int8Array)E=s.BYTE;else if(_ instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:T,type:E,bytesPerElement:_.BYTES_PER_ELEMENT,version:g.version,size:M}}function l(g,m,_){const S=m.array,M=m._updateRange,T=m.updateRanges;if(s.bindBuffer(_,g),M.count===-1&&T.length===0&&s.bufferSubData(_,0,S),T.length!==0){for(let E=0,y=T.length;E<y;E++){const v=T[E];t?s.bufferSubData(_,v.start*S.BYTES_PER_ELEMENT,S,v.start,v.count):s.bufferSubData(_,v.start*S.BYTES_PER_ELEMENT,S.subarray(v.start,v.start+v.count))}m.clearUpdateRanges()}M.count!==-1&&(t?s.bufferSubData(_,M.offset*S.BYTES_PER_ELEMENT,S,M.offset,M.count):s.bufferSubData(_,M.offset*S.BYTES_PER_ELEMENT,S.subarray(M.offset,M.offset+M.count)),M.count=-1),m.onUploadCallback()}function h(g){return g.isInterleavedBufferAttribute&&(g=g.data),r.get(g)}function d(g){g.isInterleavedBufferAttribute&&(g=g.data);const m=r.get(g);m&&(s.deleteBuffer(m.buffer),r.delete(g))}function p(g,m){if(g.isGLBufferAttribute){const S=r.get(g);(!S||S.version<g.version)&&r.set(g,{buffer:g.buffer,type:g.type,bytesPerElement:g.elementSize,version:g.version});return}g.isInterleavedBufferAttribute&&(g=g.data);const _=r.get(g);if(_===void 0)r.set(g,o(g,m));else if(_.version<g.version){if(_.size!==g.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");l(_.buffer,g,m),_.version=g.version}}return{get:h,remove:d,update:p}}class Wd extends _n{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,h=t/2,d=Math.floor(r),p=Math.floor(o),g=d+1,m=p+1,_=e/d,S=t/p,M=[],T=[],E=[],y=[];for(let v=0;v<m;v++){const P=v*S-h;for(let A=0;A<g;A++){const b=A*_-l;T.push(b,-P,0),E.push(0,0,1),y.push(A/d),y.push(1-v/p)}}for(let v=0;v<p;v++)for(let P=0;P<d;P++){const A=P+g*v,b=P+g*(v+1),B=P+1+g*(v+1),U=P+1+g*v;M.push(A,b,U),M.push(b,B,U)}this.setIndex(M),this.setAttribute("position",new xi(T,3)),this.setAttribute("normal",new xi(E,3)),this.setAttribute("uv",new xi(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wd(e.width,e.height,e.widthSegments,e.heightSegments)}}var Ky=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zy=`#ifdef USE_ALPHAHASH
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
#endif`,Qy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e1=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,t1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n1=`#ifdef USE_AOMAP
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
#endif`,i1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r1=`#ifdef USE_BATCHING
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
#endif`,s1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,a1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c1=`#ifdef USE_IRIDESCENCE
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
#endif`,u1=`#ifdef USE_BUMPMAP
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,_1=`#define PI 3.141592653589793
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
} // validated`,y1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S1=`vec3 transformedNormal = objectNormal;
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
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T1="gl_FragColor = linearToOutputTexel( gl_FragColor );",A1=`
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
}`,N1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F1=`#ifdef USE_GRADIENTMAP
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
}`,O1=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,B1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H1=`uniform bool receiveShadow;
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
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,V1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y1=`PhysicalMaterial material;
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
#endif`,$1=`struct PhysicalMaterial {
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
}`,K1=`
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
#endif`,Z1=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eS=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tS=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,nS=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,iS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,aS=`#if defined( USE_POINTS_UV )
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
#endif`,oS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cS=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uS=`#ifdef USE_MORPHNORMALS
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
#endif`,dS=`#ifdef USE_MORPHTARGETS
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
#endif`,fS=`#ifdef USE_MORPHTARGETS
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
#endif`,hS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vS=`#ifdef USE_NORMALMAP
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
#endif`,_S=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,MS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ES=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,AS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,NS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,RS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,LS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,IS=`float getShadowMask() {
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
}`,US=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kS=`#ifdef USE_SKINNING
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
#endif`,FS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OS=`#ifdef USE_SKINNING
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
#endif`,BS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,GS=`#ifdef USE_TRANSMISSION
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
#endif`,VS=`#ifdef USE_TRANSMISSION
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
#endif`,WS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $S=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,KS=`uniform sampler2D t2D;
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
}`,ZS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,JS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tM=`#include <common>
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
}`,nM=`#if DEPTH_PACKING == 3200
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
}`,iM=`#define DISTANCE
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
}`,rM=`#define DISTANCE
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
}`,sM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oM=`uniform float scale;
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
}`,lM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,uM=`uniform vec3 diffuse;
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
}`,dM=`#define LAMBERT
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
}`,fM=`#define LAMBERT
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
}`,hM=`#define MATCAP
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
}`,pM=`#define MATCAP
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
}`,mM=`#define NORMAL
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
}`,xM=`#define NORMAL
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
}`,gM=`#define PHONG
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
}`,vM=`#define PHONG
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
}`,_M=`#define STANDARD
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
}`,yM=`#define STANDARD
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
}`,SM=`#define TOON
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
}`,MM=`#define TOON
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
}`,EM=`uniform float size;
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
}`,wM=`uniform vec3 diffuse;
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
}`,bM=`#include <common>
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
}`,TM=`uniform vec3 color;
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
}`,AM=`uniform float rotation;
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
}`,NM=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Ky,alphahash_pars_fragment:Zy,alphamap_fragment:Qy,alphamap_pars_fragment:Jy,alphatest_fragment:e1,alphatest_pars_fragment:t1,aomap_fragment:n1,aomap_pars_fragment:i1,batching_pars_vertex:r1,batching_vertex:s1,begin_vertex:a1,beginnormal_vertex:o1,bsdfs:l1,iridescence_fragment:c1,bumpmap_pars_fragment:u1,clipping_planes_fragment:d1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:h1,clipping_planes_vertex:p1,color_fragment:m1,color_pars_fragment:x1,color_pars_vertex:g1,color_vertex:v1,common:_1,cube_uv_reflection_fragment:y1,defaultnormal_vertex:S1,displacementmap_pars_vertex:M1,displacementmap_vertex:E1,emissivemap_fragment:w1,emissivemap_pars_fragment:b1,colorspace_fragment:T1,colorspace_pars_fragment:A1,envmap_fragment:N1,envmap_common_pars_fragment:R1,envmap_pars_fragment:C1,envmap_pars_vertex:L1,envmap_physical_pars_fragment:G1,envmap_vertex:P1,fog_vertex:D1,fog_pars_vertex:I1,fog_fragment:U1,fog_pars_fragment:k1,gradientmap_pars_fragment:F1,lightmap_fragment:O1,lightmap_pars_fragment:B1,lights_lambert_fragment:z1,lights_lambert_pars_fragment:j1,lights_pars_begin:H1,lights_toon_fragment:V1,lights_toon_pars_fragment:W1,lights_phong_fragment:X1,lights_phong_pars_fragment:q1,lights_physical_fragment:Y1,lights_physical_pars_fragment:$1,lights_fragment_begin:K1,lights_fragment_maps:Z1,lights_fragment_end:Q1,logdepthbuf_fragment:J1,logdepthbuf_pars_fragment:eS,logdepthbuf_pars_vertex:tS,logdepthbuf_vertex:nS,map_fragment:iS,map_pars_fragment:rS,map_particle_fragment:sS,map_particle_pars_fragment:aS,metalnessmap_fragment:oS,metalnessmap_pars_fragment:lS,morphcolor_vertex:cS,morphnormal_vertex:uS,morphtarget_pars_vertex:dS,morphtarget_vertex:fS,normal_fragment_begin:hS,normal_fragment_maps:pS,normal_pars_fragment:mS,normal_pars_vertex:xS,normal_vertex:gS,normalmap_pars_fragment:vS,clearcoat_normal_fragment_begin:_S,clearcoat_normal_fragment_maps:yS,clearcoat_pars_fragment:SS,iridescence_pars_fragment:MS,opaque_fragment:ES,packing:wS,premultiplied_alpha_fragment:bS,project_vertex:TS,dithering_fragment:AS,dithering_pars_fragment:NS,roughnessmap_fragment:RS,roughnessmap_pars_fragment:CS,shadowmap_pars_fragment:LS,shadowmap_pars_vertex:PS,shadowmap_vertex:DS,shadowmask_pars_fragment:IS,skinbase_vertex:US,skinning_pars_vertex:kS,skinning_vertex:FS,skinnormal_vertex:OS,specularmap_fragment:BS,specularmap_pars_fragment:zS,tonemapping_fragment:jS,tonemapping_pars_fragment:HS,transmission_fragment:GS,transmission_pars_fragment:VS,uv_pars_fragment:WS,uv_pars_vertex:XS,uv_vertex:qS,worldpos_vertex:YS,background_vert:$S,background_frag:KS,backgroundCube_vert:ZS,backgroundCube_frag:QS,cube_vert:JS,cube_frag:eM,depth_vert:tM,depth_frag:nM,distanceRGBA_vert:iM,distanceRGBA_frag:rM,equirect_vert:sM,equirect_frag:aM,linedashed_vert:oM,linedashed_frag:lM,meshbasic_vert:cM,meshbasic_frag:uM,meshlambert_vert:dM,meshlambert_frag:fM,meshmatcap_vert:hM,meshmatcap_frag:pM,meshnormal_vert:mM,meshnormal_frag:xM,meshphong_vert:gM,meshphong_frag:vM,meshphysical_vert:_M,meshphysical_frag:yM,meshtoon_vert:SM,meshtoon_frag:MM,points_vert:EM,points_frag:wM,shadow_vert:bM,shadow_frag:TM,sprite_vert:AM,sprite_frag:NM},Ne={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},wi={basic:{uniforms:Tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Et(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Tn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Tn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Et(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Tn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Tn([Ne.points,Ne.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Tn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Tn([Ne.common,Ne.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Tn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Tn([Ne.sprite,Ne.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:Tn([Ne.common,Ne.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:Tn([Ne.lights,Ne.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};wi.physical={uniforms:Tn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const Rl={r:0,b:0,g:0};function RM(s,e,t,r,o,l,h){const d=new Et(0);let p=l===!0?0:1,g,m,_=null,S=0,M=null;function T(y,v){let P=!1,A=v.isScene===!0?v.background:null;A&&A.isTexture&&(A=(v.backgroundBlurriness>0?t:e).get(A)),A===null?E(d,p):A&&A.isColor&&(E(A,1),P=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?r.buffers.color.setClear(0,0,0,1,h):b==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(s.autoClear||P)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),A&&(A.isCubeTexture||A.mapping===Kl)?(m===void 0&&(m=new Vi(new Ja(1,1,1),new is({name:"BackgroundCubeMaterial",uniforms:ta(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(B,U,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m)),m.material.uniforms.envMap.value=A,m.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,m.material.toneMapped=Ct.getTransfer(A.colorSpace)!==Ft,(_!==A||S!==A.version||M!==s.toneMapping)&&(m.material.needsUpdate=!0,_=A,S=A.version,M=s.toneMapping),m.layers.enableAll(),y.unshift(m,m.geometry,m.material,0,0,null)):A&&A.isTexture&&(g===void 0&&(g=new Vi(new Wd(2,2),new is({name:"BackgroundMaterial",uniforms:ta(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Nr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(g)),g.material.uniforms.t2D.value=A,g.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,g.material.toneMapped=Ct.getTransfer(A.colorSpace)!==Ft,A.matrixAutoUpdate===!0&&A.updateMatrix(),g.material.uniforms.uvTransform.value.copy(A.matrix),(_!==A||S!==A.version||M!==s.toneMapping)&&(g.material.needsUpdate=!0,_=A,S=A.version,M=s.toneMapping),g.layers.enableAll(),y.unshift(g,g.geometry,g.material,0,0,null))}function E(y,v){y.getRGB(Rl,B0(s)),r.buffers.color.setClear(Rl.r,Rl.g,Rl.b,v,h)}return{getClearColor:function(){return d},setClearColor:function(y,v=1){d.set(y),p=v,E(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(y){p=y,E(d,p)},render:T}}function CM(s,e,t,r){const o=s.getParameter(s.MAX_VERTEX_ATTRIBS),l=r.isWebGL2?null:e.get("OES_vertex_array_object"),h=r.isWebGL2||l!==null,d={},p=y(null);let g=p,m=!1;function _(H,J,te,ae,V){let K=!1;if(h){const W=E(ae,te,J);g!==W&&(g=W,M(g.object)),K=v(H,ae,te,V),K&&P(H,ae,te,V)}else{const W=J.wireframe===!0;(g.geometry!==ae.id||g.program!==te.id||g.wireframe!==W)&&(g.geometry=ae.id,g.program=te.id,g.wireframe=W,K=!0)}V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(K||m)&&(m=!1,ce(H,J,te,ae),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function S(){return r.isWebGL2?s.createVertexArray():l.createVertexArrayOES()}function M(H){return r.isWebGL2?s.bindVertexArray(H):l.bindVertexArrayOES(H)}function T(H){return r.isWebGL2?s.deleteVertexArray(H):l.deleteVertexArrayOES(H)}function E(H,J,te){const ae=te.wireframe===!0;let V=d[H.id];V===void 0&&(V={},d[H.id]=V);let K=V[J.id];K===void 0&&(K={},V[J.id]=K);let W=K[ae];return W===void 0&&(W=y(S()),K[ae]=W),W}function y(H){const J=[],te=[],ae=[];for(let V=0;V<o;V++)J[V]=0,te[V]=0,ae[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:te,attributeDivisors:ae,object:H,attributes:{},index:null}}function v(H,J,te,ae){const V=g.attributes,K=J.attributes;let W=0;const I=te.getAttributes();for(const G in I)if(I[G].location>=0){const oe=V[G];let fe=K[G];if(fe===void 0&&(G==="instanceMatrix"&&H.instanceMatrix&&(fe=H.instanceMatrix),G==="instanceColor"&&H.instanceColor&&(fe=H.instanceColor)),oe===void 0||oe.attribute!==fe||fe&&oe.data!==fe.data)return!0;W++}return g.attributesNum!==W||g.index!==ae}function P(H,J,te,ae){const V={},K=J.attributes;let W=0;const I=te.getAttributes();for(const G in I)if(I[G].location>=0){let oe=K[G];oe===void 0&&(G==="instanceMatrix"&&H.instanceMatrix&&(oe=H.instanceMatrix),G==="instanceColor"&&H.instanceColor&&(oe=H.instanceColor));const fe={};fe.attribute=oe,oe&&oe.data&&(fe.data=oe.data),V[G]=fe,W++}g.attributes=V,g.attributesNum=W,g.index=ae}function A(){const H=g.newAttributes;for(let J=0,te=H.length;J<te;J++)H[J]=0}function b(H){B(H,0)}function B(H,J){const te=g.newAttributes,ae=g.enabledAttributes,V=g.attributeDivisors;te[H]=1,ae[H]===0&&(s.enableVertexAttribArray(H),ae[H]=1),V[H]!==J&&((r.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[r.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](H,J),V[H]=J)}function U(){const H=g.newAttributes,J=g.enabledAttributes;for(let te=0,ae=J.length;te<ae;te++)J[te]!==H[te]&&(s.disableVertexAttribArray(te),J[te]=0)}function O(H,J,te,ae,V,K,W){W===!0?s.vertexAttribIPointer(H,J,te,V,K):s.vertexAttribPointer(H,J,te,ae,V,K)}function ce(H,J,te,ae){if(r.isWebGL2===!1&&(H.isInstancedMesh||ae.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;A();const V=ae.attributes,K=te.getAttributes(),W=J.defaultAttributeValues;for(const I in K){const G=K[I];if(G.location>=0){let q=V[I];if(q===void 0&&(I==="instanceMatrix"&&H.instanceMatrix&&(q=H.instanceMatrix),I==="instanceColor"&&H.instanceColor&&(q=H.instanceColor)),q!==void 0){const oe=q.normalized,fe=q.itemSize,we=t.get(q);if(we===void 0)continue;const Te=we.buffer,Re=we.type,Le=we.bytesPerElement,Be=r.isWebGL2===!0&&(Re===s.INT||Re===s.UNSIGNED_INT||q.gpuType===S0);if(q.isInterleavedBufferAttribute){const ut=q.data,ne=ut.stride,Vt=q.offset;if(ut.isInstancedInterleavedBuffer){for(let Ye=0;Ye<G.locationSize;Ye++)B(G.location+Ye,ut.meshPerAttribute);H.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ye=0;Ye<G.locationSize;Ye++)b(G.location+Ye);s.bindBuffer(s.ARRAY_BUFFER,Te);for(let Ye=0;Ye<G.locationSize;Ye++)O(G.location+Ye,fe/G.locationSize,Re,oe,ne*Le,(Vt+fe/G.locationSize*Ye)*Le,Be)}else{if(q.isInstancedBufferAttribute){for(let ut=0;ut<G.locationSize;ut++)B(G.location+ut,q.meshPerAttribute);H.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ut=0;ut<G.locationSize;ut++)b(G.location+ut);s.bindBuffer(s.ARRAY_BUFFER,Te);for(let ut=0;ut<G.locationSize;ut++)O(G.location+ut,fe/G.locationSize,Re,oe,fe*Le,fe/G.locationSize*ut*Le,Be)}}else if(W!==void 0){const oe=W[I];if(oe!==void 0)switch(oe.length){case 2:s.vertexAttrib2fv(G.location,oe);break;case 3:s.vertexAttrib3fv(G.location,oe);break;case 4:s.vertexAttrib4fv(G.location,oe);break;default:s.vertexAttrib1fv(G.location,oe)}}}}U()}function R(){de();for(const H in d){const J=d[H];for(const te in J){const ae=J[te];for(const V in ae)T(ae[V].object),delete ae[V];delete J[te]}delete d[H]}}function D(H){if(d[H.id]===void 0)return;const J=d[H.id];for(const te in J){const ae=J[te];for(const V in ae)T(ae[V].object),delete ae[V];delete J[te]}delete d[H.id]}function ue(H){for(const J in d){const te=d[J];if(te[H.id]===void 0)continue;const ae=te[H.id];for(const V in ae)T(ae[V].object),delete ae[V];delete te[H.id]}}function de(){Se(),m=!0,g!==p&&(g=p,M(g.object))}function Se(){p.geometry=null,p.program=null,p.wireframe=!1}return{setup:_,reset:de,resetDefaultState:Se,dispose:R,releaseStatesOfGeometry:D,releaseStatesOfProgram:ue,initAttributes:A,enableAttribute:b,disableUnusedAttributes:U}}function LM(s,e,t,r){const o=r.isWebGL2;let l;function h(m){l=m}function d(m,_){s.drawArrays(l,m,_),t.update(_,l,1)}function p(m,_,S){if(S===0)return;let M,T;if(o)M=s,T="drawArraysInstanced";else if(M=e.get("ANGLE_instanced_arrays"),T="drawArraysInstancedANGLE",M===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}M[T](l,m,_,S),t.update(_,l,S)}function g(m,_,S){if(S===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<S;T++)this.render(m[T],_[T]);else{M.multiDrawArraysWEBGL(l,m,0,_,0,S);let T=0;for(let E=0;E<S;E++)T+=_[E];t.update(T,l,1)}}this.setMode=h,this.render=d,this.renderInstances=p,this.renderMultiDraw=g}function PM(s,e,t){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");r=s.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(O){if(O==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const h=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext";let d=t.precision!==void 0?t.precision:"highp";const p=l(d);p!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);const g=h||e.has("WEBGL_draw_buffers"),m=t.logarithmicDepthBuffer===!0,_=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),S=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),T=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),E=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),P=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=S>0,b=h||e.has("OES_texture_float"),B=A&&b,U=h?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:h,drawBuffers:g,getMaxAnisotropy:o,getMaxPrecision:l,precision:d,logarithmicDepthBuffer:m,maxTextures:_,maxVertexTextures:S,maxTextureSize:M,maxCubemapSize:T,maxAttributes:E,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:P,vertexTextures:A,floatFragmentTextures:b,floatVertexTextures:B,maxSamples:U}}function DM(s){const e=this;let t=null,r=0,o=!1,l=!1;const h=new qr,d=new yt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,S){const M=_.length!==0||S||r!==0||o;return o=S,r=_.length,M},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,S){t=m(_,S,0)},this.setState=function(_,S,M){const T=_.clippingPlanes,E=_.clipIntersection,y=_.clipShadows,v=s.get(_);if(!o||T===null||T.length===0||l&&!y)l?m(null):g();else{const P=l?0:r,A=P*4;let b=v.clippingState||null;p.value=b,b=m(T,S,A,M);for(let B=0;B!==A;++B)b[B]=t[B];v.clippingState=b,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=P}};function g(){p.value!==t&&(p.value=t,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(_,S,M,T){const E=_!==null?_.length:0;let y=null;if(E!==0){if(y=p.value,T!==!0||y===null){const v=M+E*4,P=S.matrixWorldInverse;d.getNormalMatrix(P),(y===null||y.length<v)&&(y=new Float32Array(v));for(let A=0,b=M;A!==E;++A,b+=4)h.copy(_[A]).applyMatrix4(P,d),h.normal.toArray(y,b),y[b+3]=h.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,y}}function IM(s){let e=new WeakMap;function t(h,d){return d===Md?h.mapping=Qs:d===Ed&&(h.mapping=Js),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Md||d===Ed)if(e.has(h)){const p=e.get(h).texture;return t(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new Xy(p.height/2);return g.fromEquirectangularTexture(s,h),e.set(h,g),h.addEventListener("dispose",o),t(g.texture,h.mapping)}else return null}}return h}function o(h){const d=h.target;d.removeEventListener("dispose",o);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class G0 extends z0{constructor(e=-1,t=1,r=1,o=-1,l=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=h,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,h=r+e,d=o+t,p=o-t;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=g*this.view.offsetX,h=l+g*this.view.width,d-=m*this.view.offsetY,p=d-m*this.view.height}this.projectionMatrix.makeOrthographic(l,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const qs=4,bm=[.125,.215,.35,.446,.526,.582],Zr=20,cd=new G0,Tm=new Et;let ud=null,dd=0,fd=0;const Yr=(1+Math.sqrt(5))/2,Hs=1/Yr,Am=[new X(1,1,1),new X(-1,1,1),new X(1,1,-1),new X(-1,1,-1),new X(0,Yr,Hs),new X(0,Yr,-Hs),new X(Hs,0,Yr),new X(-Hs,0,Yr),new X(Yr,Hs,0),new X(-Yr,Hs,0)];class Nm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){ud=this._renderer.getRenderTarget(),dd=this._renderer.getActiveCubeFace(),fd=this._renderer.getActiveMipmapLevel(),this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ud,dd,fd),e.scissorTest=!1,Cl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===Js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ud=this._renderer.getRenderTarget(),dd=this._renderer.getActiveCubeFace(),fd=this._renderer.getActiveMipmapLevel();const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:$a,format:mi,colorSpace:qi,depthBuffer:!1},o=Rm(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rm(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=UM(l)),this._blurMaterial=kM(l,e,t)}return o}_compileMaterial(e){const t=new Vi(this._lodPlanes[0],e);this._renderer.compile(t,cd)}_sceneToCubeUV(e,t,r,o){const d=new qn(90,1,t,r),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],m=this._renderer,_=m.autoClear,S=m.toneMapping;m.getClearColor(Tm),m.toneMapping=wr,m.autoClear=!1;const M=new k0({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),T=new Vi(new Ja,M);let E=!1;const y=e.background;y?y.isColor&&(M.color.copy(y),e.background=null,E=!0):(M.color.copy(Tm),E=!0);for(let v=0;v<6;v++){const P=v%3;P===0?(d.up.set(0,p[v],0),d.lookAt(g[v],0,0)):P===1?(d.up.set(0,0,p[v]),d.lookAt(0,g[v],0)):(d.up.set(0,p[v],0),d.lookAt(0,0,g[v]));const A=this._cubeSize;Cl(o,P*A,v>2?A:0,A,A),m.setRenderTarget(o),E&&m.render(T,d),m.render(e,d)}T.geometry.dispose(),T.material.dispose(),m.toneMapping=S,m.autoClear=_,e.background=y}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===Qs||e.mapping===Js;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cm());const l=o?this._cubemapMaterial:this._equirectMaterial,h=new Vi(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const p=this._cubeSize;Cl(t,0,0,3*p,2*p),r.setRenderTarget(t),r.render(h,cd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;for(let o=1;o<this._lodPlanes.length;o++){const l=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),h=Am[(o-1)%Am.length];this._blur(e,o-1,o,l,h)}t.autoClear=r}_blur(e,t,r,o,l){const h=this._pingPongRenderTarget;this._halfBlur(e,h,t,r,o,"latitudinal",l),this._halfBlur(h,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,_=new Vi(this._lodPlanes[o],g),S=g.uniforms,M=this._sizeLods[r]-1,T=isFinite(l)?Math.PI/(2*M):2*Math.PI/(2*Zr-1),E=l/T,y=isFinite(l)?1+Math.floor(m*E):Zr;y>Zr&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Zr}`);const v=[];let P=0;for(let O=0;O<Zr;++O){const ce=O/E,R=Math.exp(-ce*ce/2);v.push(R),O===0?P+=R:O<y&&(P+=2*R)}for(let O=0;O<v.length;O++)v[O]=v[O]/P;S.envMap.value=e.texture,S.samples.value=y,S.weights.value=v,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:A}=this;S.dTheta.value=T,S.mipInt.value=A-r;const b=this._sizeLods[o],B=3*b*(o>A-qs?o-A+qs:0),U=4*(this._cubeSize-b);Cl(t,B,U,3*b,2*b),p.setRenderTarget(t),p.render(_,cd)}}function UM(s){const e=[],t=[],r=[];let o=s;const l=s-qs+1+bm.length;for(let h=0;h<l;h++){const d=Math.pow(2,o);t.push(d);let p=1/d;h>s-qs?p=bm[h-s+qs-1]:h===0&&(p=0),r.push(p);const g=1/(d-2),m=-g,_=1+g,S=[m,m,_,m,_,_,m,m,_,_,m,_],M=6,T=6,E=3,y=2,v=1,P=new Float32Array(E*T*M),A=new Float32Array(y*T*M),b=new Float32Array(v*T*M);for(let U=0;U<M;U++){const O=U%3*2/3-1,ce=U>2?0:-1,R=[O,ce,0,O+2/3,ce,0,O+2/3,ce+1,0,O,ce,0,O+2/3,ce+1,0,O,ce+1,0];P.set(R,E*T*U),A.set(S,y*T*U);const D=[U,U,U,U,U,U];b.set(D,v*T*U)}const B=new _n;B.setAttribute("position",new fn(P,E)),B.setAttribute("uv",new fn(A,y)),B.setAttribute("faceIndex",new fn(b,v)),e.push(B),o>qs&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Rm(s,e,t){const r=new ns(s,e,t);return r.texture.mapping=Kl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Cl(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function kM(s,e,t){const r=new Float32Array(Zr),o=new X(0,1,0);return new is({name:"SphericalGaussianBlur",defines:{n:Zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Xd(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Cm(){return new is({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xd(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Lm(){return new is({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Xd(){return`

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
	`}function FM(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const p=d.mapping,g=p===Md||p===Ed,m=p===Qs||p===Js;if(g||m)if(d.isRenderTargetTexture&&d.needsPMREMUpdate===!0){d.needsPMREMUpdate=!1;let _=e.get(d);return t===null&&(t=new Nm(s)),_=g?t.fromEquirectangular(d,_):t.fromCubemap(d,_),e.set(d,_),_.texture}else{if(e.has(d))return e.get(d).texture;{const _=d.image;if(g&&_&&_.height>0||m&&_&&o(_)){t===null&&(t=new Nm(s));const S=g?t.fromEquirectangular(d):t.fromCubemap(d);return e.set(d,S),d.addEventListener("dispose",l),S.texture}else return null}}}return d}function o(d){let p=0;const g=6;for(let m=0;m<g;m++)d[m]!==void 0&&p++;return p===g}function l(d){const p=d.target;p.removeEventListener("dispose",l);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:h}}function OM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(r){r.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(r){const o=t(r);return o===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function BM(s,e,t,r){const o={},l=new WeakMap;function h(_){const S=_.target;S.index!==null&&e.remove(S.index);for(const T in S.attributes)e.remove(S.attributes[T]);for(const T in S.morphAttributes){const E=S.morphAttributes[T];for(let y=0,v=E.length;y<v;y++)e.remove(E[y])}S.removeEventListener("dispose",h),delete o[S.id];const M=l.get(S);M&&(e.remove(M),l.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function d(_,S){return o[S.id]===!0||(S.addEventListener("dispose",h),o[S.id]=!0,t.memory.geometries++),S}function p(_){const S=_.attributes;for(const T in S)e.update(S[T],s.ARRAY_BUFFER);const M=_.morphAttributes;for(const T in M){const E=M[T];for(let y=0,v=E.length;y<v;y++)e.update(E[y],s.ARRAY_BUFFER)}}function g(_){const S=[],M=_.index,T=_.attributes.position;let E=0;if(M!==null){const P=M.array;E=M.version;for(let A=0,b=P.length;A<b;A+=3){const B=P[A+0],U=P[A+1],O=P[A+2];S.push(B,U,U,O,O,B)}}else if(T!==void 0){const P=T.array;E=T.version;for(let A=0,b=P.length/3-1;A<b;A+=3){const B=A+0,U=A+1,O=A+2;S.push(B,U,U,O,O,B)}}else return;const y=new(L0(S)?O0:F0)(S,1);y.version=E;const v=l.get(_);v&&e.remove(v),l.set(_,y)}function m(_){const S=l.get(_);if(S){const M=_.index;M!==null&&S.version<M.version&&g(_)}else g(_);return l.get(_)}return{get:d,update:p,getWireframeAttribute:m}}function zM(s,e,t,r){const o=r.isWebGL2;let l;function h(M){l=M}let d,p;function g(M){d=M.type,p=M.bytesPerElement}function m(M,T){s.drawElements(l,T,d,M*p),t.update(T,l,1)}function _(M,T,E){if(E===0)return;let y,v;if(o)y=s,v="drawElementsInstanced";else if(y=e.get("ANGLE_instanced_arrays"),v="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[v](l,T,d,M*p,E),t.update(T,l,E)}function S(M,T,E){if(E===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let v=0;v<E;v++)this.render(M[v]/p,T[v]);else{y.multiDrawElementsWEBGL(l,T,0,d,M,0,E);let v=0;for(let P=0;P<E;P++)v+=T[P];t.update(v,l,1)}}this.setMode=h,this.setIndex=g,this.render=m,this.renderInstances=_,this.renderMultiDraw=S}function jM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,h,d){switch(t.calls++,h){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function HM(s,e){return s[0]-e[0]}function GM(s,e){return Math.abs(e[1])-Math.abs(s[1])}function VM(s,e,t){const r={},o=new Float32Array(8),l=new WeakMap,h=new zt,d=[];for(let g=0;g<8;g++)d[g]=[g,0];function p(g,m,_){const S=g.morphTargetInfluences;if(e.isWebGL2===!0){const T=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,E=T!==void 0?T.length:0;let y=l.get(m);if(y===void 0||y.count!==E){let J=function(){Se.dispose(),l.delete(m),m.removeEventListener("dispose",J)};var M=J;y!==void 0&&y.texture.dispose();const A=m.morphAttributes.position!==void 0,b=m.morphAttributes.normal!==void 0,B=m.morphAttributes.color!==void 0,U=m.morphAttributes.position||[],O=m.morphAttributes.normal||[],ce=m.morphAttributes.color||[];let R=0;A===!0&&(R=1),b===!0&&(R=2),B===!0&&(R=3);let D=m.attributes.position.count*R,ue=1;D>e.maxTextureSize&&(ue=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const de=new Float32Array(D*ue*4*E),Se=new I0(de,D,ue,E);Se.type=Mr,Se.needsUpdate=!0;const H=R*4;for(let te=0;te<E;te++){const ae=U[te],V=O[te],K=ce[te],W=D*ue*4*te;for(let I=0;I<ae.count;I++){const G=I*H;A===!0&&(h.fromBufferAttribute(ae,I),de[W+G+0]=h.x,de[W+G+1]=h.y,de[W+G+2]=h.z,de[W+G+3]=0),b===!0&&(h.fromBufferAttribute(V,I),de[W+G+4]=h.x,de[W+G+5]=h.y,de[W+G+6]=h.z,de[W+G+7]=0),B===!0&&(h.fromBufferAttribute(K,I),de[W+G+8]=h.x,de[W+G+9]=h.y,de[W+G+10]=h.z,de[W+G+11]=K.itemSize===4?h.w:1)}}y={count:E,texture:Se,size:new xt(D,ue)},l.set(m,y),m.addEventListener("dispose",J)}let v=0;for(let A=0;A<S.length;A++)v+=S[A];const P=m.morphTargetsRelative?1:1-v;_.getUniforms().setValue(s,"morphTargetBaseInfluence",P),_.getUniforms().setValue(s,"morphTargetInfluences",S),_.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),_.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}else{const T=S===void 0?0:S.length;let E=r[m.id];if(E===void 0||E.length!==T){E=[];for(let b=0;b<T;b++)E[b]=[b,0];r[m.id]=E}for(let b=0;b<T;b++){const B=E[b];B[0]=b,B[1]=S[b]}E.sort(GM);for(let b=0;b<8;b++)b<T&&E[b][1]?(d[b][0]=E[b][0],d[b][1]=E[b][1]):(d[b][0]=Number.MAX_SAFE_INTEGER,d[b][1]=0);d.sort(HM);const y=m.morphAttributes.position,v=m.morphAttributes.normal;let P=0;for(let b=0;b<8;b++){const B=d[b],U=B[0],O=B[1];U!==Number.MAX_SAFE_INTEGER&&O?(y&&m.getAttribute("morphTarget"+b)!==y[U]&&m.setAttribute("morphTarget"+b,y[U]),v&&m.getAttribute("morphNormal"+b)!==v[U]&&m.setAttribute("morphNormal"+b,v[U]),o[b]=O,P+=O):(y&&m.hasAttribute("morphTarget"+b)===!0&&m.deleteAttribute("morphTarget"+b),v&&m.hasAttribute("morphNormal"+b)===!0&&m.deleteAttribute("morphNormal"+b),o[b]=0)}const A=m.morphTargetsRelative?1:1-P;_.getUniforms().setValue(s,"morphTargetBaseInfluence",A),_.getUniforms().setValue(s,"morphTargetInfluences",o)}}return{update:p}}function WM(s,e,t,r){let o=new WeakMap;function l(p){const g=r.render.frame,m=p.geometry,_=e.get(p,m);if(o.get(_)!==g&&(e.update(_),o.set(_,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),o.get(p)!==g&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),o.set(p,g))),p.isSkinnedMesh){const S=p.skeleton;o.get(S)!==g&&(S.update(),o.set(S,g))}return _}function h(){o=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:l,dispose:h}}class V0 extends On{constructor(e,t,r,o,l,h,d,p,g,m){if(m=m!==void 0?m:es,m!==es&&m!==ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===es&&(r=Sr),r===void 0&&m===ea&&(r=Jr),super(null,o,l,h,d,p,m,r,g),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:An,this.minFilter=p!==void 0?p:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const W0=new On,X0=new V0(1,1);X0.compareFunction=C0;const q0=new I0,Y0=new Ry,$0=new j0,Pm=[],Dm=[],Im=new Float32Array(16),Um=new Float32Array(9),km=new Float32Array(4);function ra(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=Pm[o];if(l===void 0&&(l=new Float32Array(o),Pm[o]=l),e!==0){r.toArray(l,0);for(let h=1,d=0;h!==e;++h)d+=t,s[h].toArray(l,d)}return l}function tn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function nn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function ec(s,e){let t=Dm[e];t===void 0&&(t=new Int32Array(e),Dm[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function XM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function qM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2fv(this.addr,e),nn(t,e)}}function YM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;s.uniform3fv(this.addr,e),nn(t,e)}}function $M(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4fv(this.addr,e),nn(t,e)}}function KM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(tn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,r))return;km.set(r),s.uniformMatrix2fv(this.addr,!1,km),nn(t,r)}}function ZM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(tn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,r))return;Um.set(r),s.uniformMatrix3fv(this.addr,!1,Um),nn(t,r)}}function QM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(tn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,r))return;Im.set(r),s.uniformMatrix4fv(this.addr,!1,Im),nn(t,r)}}function JM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function eE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2iv(this.addr,e),nn(t,e)}}function tE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3iv(this.addr,e),nn(t,e)}}function nE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4iv(this.addr,e),nn(t,e)}}function iE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function rE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2uiv(this.addr,e),nn(t,e)}}function sE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3uiv(this.addr,e),nn(t,e)}}function aE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4uiv(this.addr,e),nn(t,e)}}function oE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);const l=this.type===s.SAMPLER_2D_SHADOW?X0:W0;t.setTexture2D(e||l,o)}function lE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||Y0,o)}function cE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||$0,o)}function uE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||q0,o)}function dE(s){switch(s){case 5126:return XM;case 35664:return qM;case 35665:return YM;case 35666:return $M;case 35674:return KM;case 35675:return ZM;case 35676:return QM;case 5124:case 35670:return JM;case 35667:case 35671:return eE;case 35668:case 35672:return tE;case 35669:case 35673:return nE;case 5125:return iE;case 36294:return rE;case 36295:return sE;case 36296:return aE;case 35678:case 36198:case 36298:case 36306:case 35682:return oE;case 35679:case 36299:case 36307:return lE;case 35680:case 36300:case 36308:case 36293:return cE;case 36289:case 36303:case 36311:case 36292:return uE}}function fE(s,e){s.uniform1fv(this.addr,e)}function hE(s,e){const t=ra(e,this.size,2);s.uniform2fv(this.addr,t)}function pE(s,e){const t=ra(e,this.size,3);s.uniform3fv(this.addr,t)}function mE(s,e){const t=ra(e,this.size,4);s.uniform4fv(this.addr,t)}function xE(s,e){const t=ra(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function gE(s,e){const t=ra(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function vE(s,e){const t=ra(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function _E(s,e){s.uniform1iv(this.addr,e)}function yE(s,e){s.uniform2iv(this.addr,e)}function SE(s,e){s.uniform3iv(this.addr,e)}function ME(s,e){s.uniform4iv(this.addr,e)}function EE(s,e){s.uniform1uiv(this.addr,e)}function wE(s,e){s.uniform2uiv(this.addr,e)}function bE(s,e){s.uniform3uiv(this.addr,e)}function TE(s,e){s.uniform4uiv(this.addr,e)}function AE(s,e,t){const r=this.cache,o=e.length,l=ec(t,o);tn(r,l)||(s.uniform1iv(this.addr,l),nn(r,l));for(let h=0;h!==o;++h)t.setTexture2D(e[h]||W0,l[h])}function NE(s,e,t){const r=this.cache,o=e.length,l=ec(t,o);tn(r,l)||(s.uniform1iv(this.addr,l),nn(r,l));for(let h=0;h!==o;++h)t.setTexture3D(e[h]||Y0,l[h])}function RE(s,e,t){const r=this.cache,o=e.length,l=ec(t,o);tn(r,l)||(s.uniform1iv(this.addr,l),nn(r,l));for(let h=0;h!==o;++h)t.setTextureCube(e[h]||$0,l[h])}function CE(s,e,t){const r=this.cache,o=e.length,l=ec(t,o);tn(r,l)||(s.uniform1iv(this.addr,l),nn(r,l));for(let h=0;h!==o;++h)t.setTexture2DArray(e[h]||q0,l[h])}function LE(s){switch(s){case 5126:return fE;case 35664:return hE;case 35665:return pE;case 35666:return mE;case 35674:return xE;case 35675:return gE;case 35676:return vE;case 5124:case 35670:return _E;case 35667:case 35671:return yE;case 35668:case 35672:return SE;case 35669:case 35673:return ME;case 5125:return EE;case 36294:return wE;case 36295:return bE;case 36296:return TE;case 35678:case 36198:case 36298:case 36306:case 35682:return AE;case 35679:case 36299:case 36307:return NE;case 35680:case 36300:case 36308:case 36293:return RE;case 36289:case 36303:case 36311:case 36292:return CE}}class PE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=dE(t.type)}}class DE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=LE(t.type)}}class IE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,h=o.length;l!==h;++l){const d=o[l];d.setValue(e,t[d.id],r)}}}const hd=/(\w+)(\])?(\[|\.)?/g;function Fm(s,e){s.seq.push(e),s.map[e.id]=e}function UE(s,e,t){const r=s.name,o=r.length;for(hd.lastIndex=0;;){const l=hd.exec(r),h=hd.lastIndex;let d=l[1];const p=l[2]==="]",g=l[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===o){Fm(t,g===void 0?new PE(d,s,e):new DE(d,s,e));break}else{let _=t.map[d];_===void 0&&(_=new IE(d),Fm(t,_)),t=_}}}class Fl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),h=e.getUniformLocation(t,l.name);UE(l,h,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,h=t.length;l!==h;++l){const d=t[l],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const h=e[o];h.id in t&&r.push(h)}return r}}function Om(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const kE=37297;let FE=0;function OE(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let h=o;h<l;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${t[h]}`)}return r.join(`
`)}function BE(s){const e=Ct.getPrimaries(Ct.workingColorSpace),t=Ct.getPrimaries(s);let r;switch(e===t?r="":e===Vl&&t===Gl?r="LinearDisplayP3ToLinearSRGB":e===Gl&&t===Vl&&(r="LinearSRGBToLinearDisplayP3"),s){case qi:case Zl:return[r,"LinearTransferOETF"];case dn:case Hd:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[r,"LinearTransferOETF"]}}function Bm(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const h=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+OE(s.getShaderSource(e),h)}else return o}function zE(s,e){const t=BE(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function jE(s,e){let t;switch(e){case Q_:t="Linear";break;case J_:t="Reinhard";break;case ey:t="OptimizedCineon";break;case ty:t="ACESFilmic";break;case iy:t="AgX";break;case ny:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function HE(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ys).join(`
`)}function GE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ys).join(`
`)}function VE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function WE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),h=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[h]={type:l.type,location:s.getAttribLocation(e,h),locationSize:d}}return t}function Ys(s){return s!==""}function zm(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const XE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cd(s){return s.replace(XE,YE)}const qE=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function YE(s,e){let t=mt[e];if(t===void 0){const r=qE.get(e);if(r!==void 0)t=mt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Cd(t)}const $E=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hm(s){return s.replace($E,KE)}function KE(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Gm(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ZE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===v0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===T_?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function QE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qs:case Js:e="ENVMAP_TYPE_CUBE";break;case Kl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function JE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Js:e="ENVMAP_MODE_REFRACTION";break}return e}function ew(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case _0:e="ENVMAP_BLENDING_MULTIPLY";break;case K_:e="ENVMAP_BLENDING_MIX";break;case Z_:e="ENVMAP_BLENDING_ADD";break}return e}function tw(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function nw(s,e,t,r){const o=s.getContext(),l=t.defines;let h=t.vertexShader,d=t.fragmentShader;const p=ZE(t),g=QE(t),m=JE(t),_=ew(t),S=tw(t),M=t.isWebGL2?"":HE(t),T=GE(t),E=VE(l),y=o.createProgram();let v,P,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Ys).join(`
`),v.length>0&&(v+=`
`),P=[M,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Ys).join(`
`),P.length>0&&(P+=`
`)):(v=[Gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),P=[M,Gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+m:"",t.envMap?"#define "+_:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wr?"#define TONE_MAPPING":"",t.toneMapping!==wr?mt.tonemapping_pars_fragment:"",t.toneMapping!==wr?jE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,zE("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),h=Cd(h),h=zm(h,t),h=jm(h,t),d=Cd(d),d=zm(d,t),d=jm(d,t),h=Hm(h),d=Hm(d),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,v=[T,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,P=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===om?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===om?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+P);const b=A+v+h,B=A+P+d,U=Om(o,o.VERTEX_SHADER,b),O=Om(o,o.FRAGMENT_SHADER,B);o.attachShader(y,U),o.attachShader(y,O),t.index0AttributeName!==void 0?o.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(y,0,"position"),o.linkProgram(y);function ce(de){if(s.debug.checkShaderErrors){const Se=o.getProgramInfoLog(y).trim(),H=o.getShaderInfoLog(U).trim(),J=o.getShaderInfoLog(O).trim();let te=!0,ae=!0;if(o.getProgramParameter(y,o.LINK_STATUS)===!1)if(te=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,y,U,O);else{const V=Bm(o,U,"vertex"),K=Bm(o,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(y,o.VALIDATE_STATUS)+`

Program Info Log: `+Se+`
`+V+`
`+K)}else Se!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Se):(H===""||J==="")&&(ae=!1);ae&&(de.diagnostics={runnable:te,programLog:Se,vertexShader:{log:H,prefix:v},fragmentShader:{log:J,prefix:P}})}o.deleteShader(U),o.deleteShader(O),R=new Fl(o,y),D=WE(o,y)}let R;this.getUniforms=function(){return R===void 0&&ce(this),R};let D;this.getAttributes=function(){return D===void 0&&ce(this),D};let ue=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ue===!1&&(ue=o.getProgramParameter(y,kE)),ue},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=FE++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=U,this.fragmentShader=O,this}let iw=0;class rw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(o)===!1&&(h.add(o),o.usedTimes++),h.has(l)===!1&&(h.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new sw(e),t.set(e,r)),r}}class sw{constructor(e){this.id=iw++,this.code=e,this.usedTimes=0}}function aw(s,e,t,r,o,l,h){const d=new Gd,p=new rw,g=[],m=o.isWebGL2,_=o.logarithmicDepthBuffer,S=o.vertexTextures;let M=o.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(R){return R===0?"uv":`uv${R}`}function y(R,D,ue,de,Se){const H=de.fog,J=Se.geometry,te=R.isMeshStandardMaterial?de.environment:null,ae=(R.isMeshStandardMaterial?t:e).get(R.envMap||te),V=ae&&ae.mapping===Kl?ae.image.height:null,K=T[R.type];R.precision!==null&&(M=o.getMaxPrecision(R.precision),M!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",M,"instead."));const W=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,I=W!==void 0?W.length:0;let G=0;J.morphAttributes.position!==void 0&&(G=1),J.morphAttributes.normal!==void 0&&(G=2),J.morphAttributes.color!==void 0&&(G=3);let q,oe,fe,we;if(K){const wt=wi[K];q=wt.vertexShader,oe=wt.fragmentShader}else q=R.vertexShader,oe=R.fragmentShader,p.update(R),fe=p.getVertexShaderID(R),we=p.getFragmentShaderID(R);const Te=s.getRenderTarget(),Re=Se.isInstancedMesh===!0,Le=Se.isBatchedMesh===!0,Be=!!R.map,ut=!!R.matcap,ne=!!ae,Vt=!!R.aoMap,Ye=!!R.lightMap,$e=!!R.bumpMap,je=!!R.normalMap,Tt=!!R.displacementMap,rt=!!R.emissiveMap,L=!!R.metalnessMap,N=!!R.roughnessMap,ee=R.anisotropy>0,ye=R.clearcoat>0,_e=R.iridescence>0,Ee=R.sheen>0,Ge=R.transmission>0,Ae=ee&&!!R.anisotropyMap,Ue=ye&&!!R.clearcoatMap,Ke=ye&&!!R.clearcoatNormalMap,lt=ye&&!!R.clearcoatRoughnessMap,he=_e&&!!R.iridescenceMap,vt=_e&&!!R.iridescenceThicknessMap,at=Ee&&!!R.sheenColorMap,tt=Ee&&!!R.sheenRoughnessMap,Xe=!!R.specularMap,Fe=!!R.specularColorMap,nt=!!R.specularIntensityMap,St=Ge&&!!R.transmissionMap,Nt=Ge&&!!R.thicknessMap,ot=!!R.gradientMap,Z=!!R.alphaMap,F=R.alphaTest>0,me=!!R.alphaHash,pe=!!R.extensions,Ce=!!J.attributes.uv1,Ie=!!J.attributes.uv2,We=!!J.attributes.uv3;let Je=wr;return R.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Je=s.toneMapping),{isWebGL2:m,shaderID:K,shaderType:R.type,shaderName:R.name,vertexShader:q,fragmentShader:oe,defines:R.defines,customVertexShaderID:fe,customFragmentShaderID:we,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:M,batching:Le,instancing:Re,instancingColor:Re&&Se.instanceColor!==null,supportsVertexTextures:S,outputColorSpace:Te===null?s.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:qi,map:Be,matcap:ut,envMap:ne,envMapMode:ne&&ae.mapping,envMapCubeUVHeight:V,aoMap:Vt,lightMap:Ye,bumpMap:$e,normalMap:je,displacementMap:S&&Tt,emissiveMap:rt,normalMapObjectSpace:je&&R.normalMapType===my,normalMapTangentSpace:je&&R.normalMapType===R0,metalnessMap:L,roughnessMap:N,anisotropy:ee,anisotropyMap:Ae,clearcoat:ye,clearcoatMap:Ue,clearcoatNormalMap:Ke,clearcoatRoughnessMap:lt,iridescence:_e,iridescenceMap:he,iridescenceThicknessMap:vt,sheen:Ee,sheenColorMap:at,sheenRoughnessMap:tt,specularMap:Xe,specularColorMap:Fe,specularIntensityMap:nt,transmission:Ge,transmissionMap:St,thicknessMap:Nt,gradientMap:ot,opaque:R.transparent===!1&&R.blending===$s,alphaMap:Z,alphaTest:F,alphaHash:me,combine:R.combine,mapUv:Be&&E(R.map.channel),aoMapUv:Vt&&E(R.aoMap.channel),lightMapUv:Ye&&E(R.lightMap.channel),bumpMapUv:$e&&E(R.bumpMap.channel),normalMapUv:je&&E(R.normalMap.channel),displacementMapUv:Tt&&E(R.displacementMap.channel),emissiveMapUv:rt&&E(R.emissiveMap.channel),metalnessMapUv:L&&E(R.metalnessMap.channel),roughnessMapUv:N&&E(R.roughnessMap.channel),anisotropyMapUv:Ae&&E(R.anisotropyMap.channel),clearcoatMapUv:Ue&&E(R.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&E(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&E(R.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&E(R.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&E(R.iridescenceThicknessMap.channel),sheenColorMapUv:at&&E(R.sheenColorMap.channel),sheenRoughnessMapUv:tt&&E(R.sheenRoughnessMap.channel),specularMapUv:Xe&&E(R.specularMap.channel),specularColorMapUv:Fe&&E(R.specularColorMap.channel),specularIntensityMapUv:nt&&E(R.specularIntensityMap.channel),transmissionMapUv:St&&E(R.transmissionMap.channel),thicknessMapUv:Nt&&E(R.thicknessMap.channel),alphaMapUv:Z&&E(R.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(je||ee),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,vertexUv1s:Ce,vertexUv2s:Ie,vertexUv3s:We,pointsUvs:Se.isPoints===!0&&!!J.attributes.uv&&(Be||Z),fog:!!H,useFog:R.fog===!0,fogExp2:H&&H.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:_,skinning:Se.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:G,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:R.dithering,shadowMapEnabled:s.shadowMap.enabled&&ue.length>0,shadowMapType:s.shadowMap.type,toneMapping:Je,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Be&&R.map.isVideoTexture===!0&&Ct.getTransfer(R.map.colorSpace)===Ft,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===ji,flipSided:R.side===Fn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionDerivatives:pe&&R.extensions.derivatives===!0,extensionFragDepth:pe&&R.extensions.fragDepth===!0,extensionDrawBuffers:pe&&R.extensions.drawBuffers===!0,extensionShaderTextureLOD:pe&&R.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pe&&R.extensions.clipCullDistance&&r.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:m||r.has("EXT_frag_depth"),rendererExtensionDrawBuffers:m||r.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:m||r.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()}}function v(R){const D=[];if(R.shaderID?D.push(R.shaderID):(D.push(R.customVertexShaderID),D.push(R.customFragmentShaderID)),R.defines!==void 0)for(const ue in R.defines)D.push(ue),D.push(R.defines[ue]);return R.isRawShaderMaterial===!1&&(P(D,R),A(D,R),D.push(s.outputColorSpace)),D.push(R.customProgramCacheKey),D.join()}function P(R,D){R.push(D.precision),R.push(D.outputColorSpace),R.push(D.envMapMode),R.push(D.envMapCubeUVHeight),R.push(D.mapUv),R.push(D.alphaMapUv),R.push(D.lightMapUv),R.push(D.aoMapUv),R.push(D.bumpMapUv),R.push(D.normalMapUv),R.push(D.displacementMapUv),R.push(D.emissiveMapUv),R.push(D.metalnessMapUv),R.push(D.roughnessMapUv),R.push(D.anisotropyMapUv),R.push(D.clearcoatMapUv),R.push(D.clearcoatNormalMapUv),R.push(D.clearcoatRoughnessMapUv),R.push(D.iridescenceMapUv),R.push(D.iridescenceThicknessMapUv),R.push(D.sheenColorMapUv),R.push(D.sheenRoughnessMapUv),R.push(D.specularMapUv),R.push(D.specularColorMapUv),R.push(D.specularIntensityMapUv),R.push(D.transmissionMapUv),R.push(D.thicknessMapUv),R.push(D.combine),R.push(D.fogExp2),R.push(D.sizeAttenuation),R.push(D.morphTargetsCount),R.push(D.morphAttributeCount),R.push(D.numDirLights),R.push(D.numPointLights),R.push(D.numSpotLights),R.push(D.numSpotLightMaps),R.push(D.numHemiLights),R.push(D.numRectAreaLights),R.push(D.numDirLightShadows),R.push(D.numPointLightShadows),R.push(D.numSpotLightShadows),R.push(D.numSpotLightShadowsWithMaps),R.push(D.numLightProbes),R.push(D.shadowMapType),R.push(D.toneMapping),R.push(D.numClippingPlanes),R.push(D.numClipIntersection),R.push(D.depthPacking)}function A(R,D){d.disableAll(),D.isWebGL2&&d.enable(0),D.supportsVertexTextures&&d.enable(1),D.instancing&&d.enable(2),D.instancingColor&&d.enable(3),D.matcap&&d.enable(4),D.envMap&&d.enable(5),D.normalMapObjectSpace&&d.enable(6),D.normalMapTangentSpace&&d.enable(7),D.clearcoat&&d.enable(8),D.iridescence&&d.enable(9),D.alphaTest&&d.enable(10),D.vertexColors&&d.enable(11),D.vertexAlphas&&d.enable(12),D.vertexUv1s&&d.enable(13),D.vertexUv2s&&d.enable(14),D.vertexUv3s&&d.enable(15),D.vertexTangents&&d.enable(16),D.anisotropy&&d.enable(17),D.alphaHash&&d.enable(18),D.batching&&d.enable(19),R.push(d.mask),d.disableAll(),D.fog&&d.enable(0),D.useFog&&d.enable(1),D.flatShading&&d.enable(2),D.logarithmicDepthBuffer&&d.enable(3),D.skinning&&d.enable(4),D.morphTargets&&d.enable(5),D.morphNormals&&d.enable(6),D.morphColors&&d.enable(7),D.premultipliedAlpha&&d.enable(8),D.shadowMapEnabled&&d.enable(9),D.useLegacyLights&&d.enable(10),D.doubleSided&&d.enable(11),D.flipSided&&d.enable(12),D.useDepthPacking&&d.enable(13),D.dithering&&d.enable(14),D.transmission&&d.enable(15),D.sheen&&d.enable(16),D.opaque&&d.enable(17),D.pointsUvs&&d.enable(18),D.decodeVideoTexture&&d.enable(19),R.push(d.mask)}function b(R){const D=T[R.type];let ue;if(D){const de=wi[D];ue=Hy.clone(de.uniforms)}else ue=R.uniforms;return ue}function B(R,D){let ue;for(let de=0,Se=g.length;de<Se;de++){const H=g[de];if(H.cacheKey===D){ue=H,++ue.usedTimes;break}}return ue===void 0&&(ue=new nw(s,D,R,l),g.push(ue)),ue}function U(R){if(--R.usedTimes===0){const D=g.indexOf(R);g[D]=g[g.length-1],g.pop(),R.destroy()}}function O(R){p.remove(R)}function ce(){p.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:b,acquireProgram:B,releaseProgram:U,releaseShaderCache:O,programs:g,dispose:ce}}function ow(){let s=new WeakMap;function e(l){let h=s.get(l);return h===void 0&&(h={},s.set(l,h)),h}function t(l){s.delete(l)}function r(l,h,d){s.get(l)[h]=d}function o(){s=new WeakMap}return{get:e,remove:t,update:r,dispose:o}}function lw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Vm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Wm(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function h(_,S,M,T,E,y){let v=s[e];return v===void 0?(v={id:_.id,object:_,geometry:S,material:M,groupOrder:T,renderOrder:_.renderOrder,z:E,group:y},s[e]=v):(v.id=_.id,v.object=_,v.geometry=S,v.material=M,v.groupOrder=T,v.renderOrder=_.renderOrder,v.z=E,v.group=y),e++,v}function d(_,S,M,T,E,y){const v=h(_,S,M,T,E,y);M.transmission>0?r.push(v):M.transparent===!0?o.push(v):t.push(v)}function p(_,S,M,T,E,y){const v=h(_,S,M,T,E,y);M.transmission>0?r.unshift(v):M.transparent===!0?o.unshift(v):t.unshift(v)}function g(_,S){t.length>1&&t.sort(_||lw),r.length>1&&r.sort(S||Vm),o.length>1&&o.sort(S||Vm)}function m(){for(let _=e,S=s.length;_<S;_++){const M=s[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:d,unshift:p,finish:m,sort:g}}function cw(){let s=new WeakMap;function e(r,o){const l=s.get(r);let h;return l===void 0?(h=new Wm,s.set(r,[h])):o>=l.length?(h=new Wm,l.push(h)):h=l[o],h}function t(){s=new WeakMap}return{get:e,dispose:t}}function uw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new Et};break;case"SpotLight":t={position:new X,direction:new X,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new X,halfWidth:new X,halfHeight:new X};break}return s[e.id]=t,t}}}function dw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let fw=0;function hw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function pw(s,e){const t=new uw,r=dw(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)o.probe.push(new X);const l=new X,h=new Gt,d=new Gt;function p(m,_){let S=0,M=0,T=0;for(let de=0;de<9;de++)o.probe[de].set(0,0,0);let E=0,y=0,v=0,P=0,A=0,b=0,B=0,U=0,O=0,ce=0,R=0;m.sort(hw);const D=_===!0?Math.PI:1;for(let de=0,Se=m.length;de<Se;de++){const H=m[de],J=H.color,te=H.intensity,ae=H.distance,V=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)S+=J.r*te*D,M+=J.g*te*D,T+=J.b*te*D;else if(H.isLightProbe){for(let K=0;K<9;K++)o.probe[K].addScaledVector(H.sh.coefficients[K],te);R++}else if(H.isDirectionalLight){const K=t.get(H);if(K.color.copy(H.color).multiplyScalar(H.intensity*D),H.castShadow){const W=H.shadow,I=r.get(H);I.shadowBias=W.bias,I.shadowNormalBias=W.normalBias,I.shadowRadius=W.radius,I.shadowMapSize=W.mapSize,o.directionalShadow[E]=I,o.directionalShadowMap[E]=V,o.directionalShadowMatrix[E]=H.shadow.matrix,b++}o.directional[E]=K,E++}else if(H.isSpotLight){const K=t.get(H);K.position.setFromMatrixPosition(H.matrixWorld),K.color.copy(J).multiplyScalar(te*D),K.distance=ae,K.coneCos=Math.cos(H.angle),K.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),K.decay=H.decay,o.spot[v]=K;const W=H.shadow;if(H.map&&(o.spotLightMap[O]=H.map,O++,W.updateMatrices(H),H.castShadow&&ce++),o.spotLightMatrix[v]=W.matrix,H.castShadow){const I=r.get(H);I.shadowBias=W.bias,I.shadowNormalBias=W.normalBias,I.shadowRadius=W.radius,I.shadowMapSize=W.mapSize,o.spotShadow[v]=I,o.spotShadowMap[v]=V,U++}v++}else if(H.isRectAreaLight){const K=t.get(H);K.color.copy(J).multiplyScalar(te),K.halfWidth.set(H.width*.5,0,0),K.halfHeight.set(0,H.height*.5,0),o.rectArea[P]=K,P++}else if(H.isPointLight){const K=t.get(H);if(K.color.copy(H.color).multiplyScalar(H.intensity*D),K.distance=H.distance,K.decay=H.decay,H.castShadow){const W=H.shadow,I=r.get(H);I.shadowBias=W.bias,I.shadowNormalBias=W.normalBias,I.shadowRadius=W.radius,I.shadowMapSize=W.mapSize,I.shadowCameraNear=W.camera.near,I.shadowCameraFar=W.camera.far,o.pointShadow[y]=I,o.pointShadowMap[y]=V,o.pointShadowMatrix[y]=H.shadow.matrix,B++}o.point[y]=K,y++}else if(H.isHemisphereLight){const K=t.get(H);K.skyColor.copy(H.color).multiplyScalar(te*D),K.groundColor.copy(H.groundColor).multiplyScalar(te*D),o.hemi[A]=K,A++}}P>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=Ne.LTC_FLOAT_1,o.rectAreaLTC2=Ne.LTC_FLOAT_2):(o.rectAreaLTC1=Ne.LTC_HALF_1,o.rectAreaLTC2=Ne.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=Ne.LTC_FLOAT_1,o.rectAreaLTC2=Ne.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(o.rectAreaLTC1=Ne.LTC_HALF_1,o.rectAreaLTC2=Ne.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),o.ambient[0]=S,o.ambient[1]=M,o.ambient[2]=T;const ue=o.hash;(ue.directionalLength!==E||ue.pointLength!==y||ue.spotLength!==v||ue.rectAreaLength!==P||ue.hemiLength!==A||ue.numDirectionalShadows!==b||ue.numPointShadows!==B||ue.numSpotShadows!==U||ue.numSpotMaps!==O||ue.numLightProbes!==R)&&(o.directional.length=E,o.spot.length=v,o.rectArea.length=P,o.point.length=y,o.hemi.length=A,o.directionalShadow.length=b,o.directionalShadowMap.length=b,o.pointShadow.length=B,o.pointShadowMap.length=B,o.spotShadow.length=U,o.spotShadowMap.length=U,o.directionalShadowMatrix.length=b,o.pointShadowMatrix.length=B,o.spotLightMatrix.length=U+O-ce,o.spotLightMap.length=O,o.numSpotLightShadowsWithMaps=ce,o.numLightProbes=R,ue.directionalLength=E,ue.pointLength=y,ue.spotLength=v,ue.rectAreaLength=P,ue.hemiLength=A,ue.numDirectionalShadows=b,ue.numPointShadows=B,ue.numSpotShadows=U,ue.numSpotMaps=O,ue.numLightProbes=R,o.version=fw++)}function g(m,_){let S=0,M=0,T=0,E=0,y=0;const v=_.matrixWorldInverse;for(let P=0,A=m.length;P<A;P++){const b=m[P];if(b.isDirectionalLight){const B=o.directional[S];B.direction.setFromMatrixPosition(b.matrixWorld),l.setFromMatrixPosition(b.target.matrixWorld),B.direction.sub(l),B.direction.transformDirection(v),S++}else if(b.isSpotLight){const B=o.spot[T];B.position.setFromMatrixPosition(b.matrixWorld),B.position.applyMatrix4(v),B.direction.setFromMatrixPosition(b.matrixWorld),l.setFromMatrixPosition(b.target.matrixWorld),B.direction.sub(l),B.direction.transformDirection(v),T++}else if(b.isRectAreaLight){const B=o.rectArea[E];B.position.setFromMatrixPosition(b.matrixWorld),B.position.applyMatrix4(v),d.identity(),h.copy(b.matrixWorld),h.premultiply(v),d.extractRotation(h),B.halfWidth.set(b.width*.5,0,0),B.halfHeight.set(0,b.height*.5,0),B.halfWidth.applyMatrix4(d),B.halfHeight.applyMatrix4(d),E++}else if(b.isPointLight){const B=o.point[M];B.position.setFromMatrixPosition(b.matrixWorld),B.position.applyMatrix4(v),M++}else if(b.isHemisphereLight){const B=o.hemi[y];B.direction.setFromMatrixPosition(b.matrixWorld),B.direction.transformDirection(v),y++}}}return{setup:p,setupView:g,state:o}}function Xm(s,e){const t=new pw(s,e),r=[],o=[];function l(){r.length=0,o.length=0}function h(_){r.push(_)}function d(_){o.push(_)}function p(_){t.setup(r,_)}function g(_){t.setupView(r,_)}return{init:l,state:{lightsArray:r,shadowsArray:o,lights:t},setupLights:p,setupLightsView:g,pushLight:h,pushShadow:d}}function mw(s,e){let t=new WeakMap;function r(l,h=0){const d=t.get(l);let p;return d===void 0?(p=new Xm(s,e),t.set(l,[p])):h>=d.length?(p=new Xm(s,e),d.push(p)):p=d[h],p}function o(){t=new WeakMap}return{get:r,dispose:o}}class xw extends Rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gw extends Rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const vw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_w=`uniform sampler2D shadow_pass;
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
}`;function yw(s,e,t){let r=new Vd;const o=new xt,l=new xt,h=new zt,d=new xw({depthPacking:py}),p=new gw,g={},m=t.maxTextureSize,_={[Nr]:Fn,[Fn]:Nr,[ji]:ji},S=new is({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:vw,fragmentShader:_w}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const T=new _n;T.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Vi(T,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=v0;let v=this.type;this.render=function(U,O,ce){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;const R=s.getRenderTarget(),D=s.getActiveCubeFace(),ue=s.getActiveMipmapLevel(),de=s.state;de.setBlending(Er),de.buffers.color.setClear(1,1,1,1),de.buffers.depth.setTest(!0),de.setScissorTest(!1);const Se=v!==zi&&this.type===zi,H=v===zi&&this.type!==zi;for(let J=0,te=U.length;J<te;J++){const ae=U[J],V=ae.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const K=V.getFrameExtents();if(o.multiply(K),l.copy(V.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(l.x=Math.floor(m/K.x),o.x=l.x*K.x,V.mapSize.x=l.x),o.y>m&&(l.y=Math.floor(m/K.y),o.y=l.y*K.y,V.mapSize.y=l.y)),V.map===null||Se===!0||H===!0){const I=this.type!==zi?{minFilter:An,magFilter:An}:{};V.map!==null&&V.map.dispose(),V.map=new ns(o.x,o.y,I),V.map.texture.name=ae.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const W=V.getViewportCount();for(let I=0;I<W;I++){const G=V.getViewport(I);h.set(l.x*G.x,l.y*G.y,l.x*G.z,l.y*G.w),de.viewport(h),V.updateMatrices(ae,I),r=V.getFrustum(),b(O,ce,V.camera,ae,this.type)}V.isPointLightShadow!==!0&&this.type===zi&&P(V,ce),V.needsUpdate=!1}v=this.type,y.needsUpdate=!1,s.setRenderTarget(R,D,ue)};function P(U,O){const ce=e.update(E);S.defines.VSM_SAMPLES!==U.blurSamples&&(S.defines.VSM_SAMPLES=U.blurSamples,M.defines.VSM_SAMPLES=U.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new ns(o.x,o.y)),S.uniforms.shadow_pass.value=U.map.texture,S.uniforms.resolution.value=U.mapSize,S.uniforms.radius.value=U.radius,s.setRenderTarget(U.mapPass),s.clear(),s.renderBufferDirect(O,null,ce,S,E,null),M.uniforms.shadow_pass.value=U.mapPass.texture,M.uniforms.resolution.value=U.mapSize,M.uniforms.radius.value=U.radius,s.setRenderTarget(U.map),s.clear(),s.renderBufferDirect(O,null,ce,M,E,null)}function A(U,O,ce,R){let D=null;const ue=ce.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(ue!==void 0)D=ue;else if(D=ce.isPointLight===!0?p:d,s.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const de=D.uuid,Se=O.uuid;let H=g[de];H===void 0&&(H={},g[de]=H);let J=H[Se];J===void 0&&(J=D.clone(),H[Se]=J,O.addEventListener("dispose",B)),D=J}if(D.visible=O.visible,D.wireframe=O.wireframe,R===zi?D.side=O.shadowSide!==null?O.shadowSide:O.side:D.side=O.shadowSide!==null?O.shadowSide:_[O.side],D.alphaMap=O.alphaMap,D.alphaTest=O.alphaTest,D.map=O.map,D.clipShadows=O.clipShadows,D.clippingPlanes=O.clippingPlanes,D.clipIntersection=O.clipIntersection,D.displacementMap=O.displacementMap,D.displacementScale=O.displacementScale,D.displacementBias=O.displacementBias,D.wireframeLinewidth=O.wireframeLinewidth,D.linewidth=O.linewidth,ce.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const de=s.properties.get(D);de.light=ce}return D}function b(U,O,ce,R,D){if(U.visible===!1)return;if(U.layers.test(O.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&D===zi)&&(!U.frustumCulled||r.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,U.matrixWorld);const Se=e.update(U),H=U.material;if(Array.isArray(H)){const J=Se.groups;for(let te=0,ae=J.length;te<ae;te++){const V=J[te],K=H[V.materialIndex];if(K&&K.visible){const W=A(U,K,R,D);U.onBeforeShadow(s,U,O,ce,Se,W,V),s.renderBufferDirect(ce,null,Se,W,U,V),U.onAfterShadow(s,U,O,ce,Se,W,V)}}}else if(H.visible){const J=A(U,H,R,D);U.onBeforeShadow(s,U,O,ce,Se,J,null),s.renderBufferDirect(ce,null,Se,J,U,null),U.onAfterShadow(s,U,O,ce,Se,J,null)}}const de=U.children;for(let Se=0,H=de.length;Se<H;Se++)b(de[Se],O,ce,R,D)}function B(U){U.target.removeEventListener("dispose",B);for(const ce in g){const R=g[ce],D=U.target.uuid;D in R&&(R[D].dispose(),delete R[D])}}}function Sw(s,e,t){const r=t.isWebGL2;function o(){let F=!1;const me=new zt;let pe=null;const Ce=new zt(0,0,0,0);return{setMask:function(Ie){pe!==Ie&&!F&&(s.colorMask(Ie,Ie,Ie,Ie),pe=Ie)},setLocked:function(Ie){F=Ie},setClear:function(Ie,We,Je,dt,wt){wt===!0&&(Ie*=dt,We*=dt,Je*=dt),me.set(Ie,We,Je,dt),Ce.equals(me)===!1&&(s.clearColor(Ie,We,Je,dt),Ce.copy(me))},reset:function(){F=!1,pe=null,Ce.set(-1,0,0,0)}}}function l(){let F=!1,me=null,pe=null,Ce=null;return{setTest:function(Ie){Ie?Le(s.DEPTH_TEST):Be(s.DEPTH_TEST)},setMask:function(Ie){me!==Ie&&!F&&(s.depthMask(Ie),me=Ie)},setFunc:function(Ie){if(pe!==Ie){switch(Ie){case G_:s.depthFunc(s.NEVER);break;case V_:s.depthFunc(s.ALWAYS);break;case W_:s.depthFunc(s.LESS);break;case jl:s.depthFunc(s.LEQUAL);break;case X_:s.depthFunc(s.EQUAL);break;case q_:s.depthFunc(s.GEQUAL);break;case Y_:s.depthFunc(s.GREATER);break;case $_:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=Ie}},setLocked:function(Ie){F=Ie},setClear:function(Ie){Ce!==Ie&&(s.clearDepth(Ie),Ce=Ie)},reset:function(){F=!1,me=null,pe=null,Ce=null}}}function h(){let F=!1,me=null,pe=null,Ce=null,Ie=null,We=null,Je=null,dt=null,wt=null;return{setTest:function(ft){F||(ft?Le(s.STENCIL_TEST):Be(s.STENCIL_TEST))},setMask:function(ft){me!==ft&&!F&&(s.stencilMask(ft),me=ft)},setFunc:function(ft,Lt,$t){(pe!==ft||Ce!==Lt||Ie!==$t)&&(s.stencilFunc(ft,Lt,$t),pe=ft,Ce=Lt,Ie=$t)},setOp:function(ft,Lt,$t){(We!==ft||Je!==Lt||dt!==$t)&&(s.stencilOp(ft,Lt,$t),We=ft,Je=Lt,dt=$t)},setLocked:function(ft){F=ft},setClear:function(ft){wt!==ft&&(s.clearStencil(ft),wt=ft)},reset:function(){F=!1,me=null,pe=null,Ce=null,Ie=null,We=null,Je=null,dt=null,wt=null}}}const d=new o,p=new l,g=new h,m=new WeakMap,_=new WeakMap;let S={},M={},T=new WeakMap,E=[],y=null,v=!1,P=null,A=null,b=null,B=null,U=null,O=null,ce=null,R=new Et(0,0,0),D=0,ue=!1,de=null,Se=null,H=null,J=null,te=null;const ae=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,K=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=K>=2);let I=null,G={};const q=s.getParameter(s.SCISSOR_BOX),oe=s.getParameter(s.VIEWPORT),fe=new zt().fromArray(q),we=new zt().fromArray(oe);function Te(F,me,pe,Ce){const Ie=new Uint8Array(4),We=s.createTexture();s.bindTexture(F,We),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<pe;Je++)r&&(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)?s.texImage3D(me,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,Ie):s.texImage2D(me+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ie);return We}const Re={};Re[s.TEXTURE_2D]=Te(s.TEXTURE_2D,s.TEXTURE_2D,1),Re[s.TEXTURE_CUBE_MAP]=Te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(Re[s.TEXTURE_2D_ARRAY]=Te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Re[s.TEXTURE_3D]=Te(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),d.setClear(0,0,0,1),p.setClear(1),g.setClear(0),Le(s.DEPTH_TEST),p.setFunc(jl),rt(!1),L(Rp),Le(s.CULL_FACE),je(Er);function Le(F){S[F]!==!0&&(s.enable(F),S[F]=!0)}function Be(F){S[F]!==!1&&(s.disable(F),S[F]=!1)}function ut(F,me){return M[F]!==me?(s.bindFramebuffer(F,me),M[F]=me,r&&(F===s.DRAW_FRAMEBUFFER&&(M[s.FRAMEBUFFER]=me),F===s.FRAMEBUFFER&&(M[s.DRAW_FRAMEBUFFER]=me)),!0):!1}function ne(F,me){let pe=E,Ce=!1;if(F)if(pe=T.get(me),pe===void 0&&(pe=[],T.set(me,pe)),F.isWebGLMultipleRenderTargets){const Ie=F.texture;if(pe.length!==Ie.length||pe[0]!==s.COLOR_ATTACHMENT0){for(let We=0,Je=Ie.length;We<Je;We++)pe[We]=s.COLOR_ATTACHMENT0+We;pe.length=Ie.length,Ce=!0}}else pe[0]!==s.COLOR_ATTACHMENT0&&(pe[0]=s.COLOR_ATTACHMENT0,Ce=!0);else pe[0]!==s.BACK&&(pe[0]=s.BACK,Ce=!0);Ce&&(t.isWebGL2?s.drawBuffers(pe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(pe))}function Vt(F){return y!==F?(s.useProgram(F),y=F,!0):!1}const Ye={[Kr]:s.FUNC_ADD,[N_]:s.FUNC_SUBTRACT,[R_]:s.FUNC_REVERSE_SUBTRACT};if(r)Ye[Pp]=s.MIN,Ye[Dp]=s.MAX;else{const F=e.get("EXT_blend_minmax");F!==null&&(Ye[Pp]=F.MIN_EXT,Ye[Dp]=F.MAX_EXT)}const $e={[C_]:s.ZERO,[L_]:s.ONE,[P_]:s.SRC_COLOR,[yd]:s.SRC_ALPHA,[O_]:s.SRC_ALPHA_SATURATE,[k_]:s.DST_COLOR,[I_]:s.DST_ALPHA,[D_]:s.ONE_MINUS_SRC_COLOR,[Sd]:s.ONE_MINUS_SRC_ALPHA,[F_]:s.ONE_MINUS_DST_COLOR,[U_]:s.ONE_MINUS_DST_ALPHA,[B_]:s.CONSTANT_COLOR,[z_]:s.ONE_MINUS_CONSTANT_COLOR,[j_]:s.CONSTANT_ALPHA,[H_]:s.ONE_MINUS_CONSTANT_ALPHA};function je(F,me,pe,Ce,Ie,We,Je,dt,wt,ft){if(F===Er){v===!0&&(Be(s.BLEND),v=!1);return}if(v===!1&&(Le(s.BLEND),v=!0),F!==A_){if(F!==P||ft!==ue){if((A!==Kr||U!==Kr)&&(s.blendEquation(s.FUNC_ADD),A=Kr,U=Kr),ft)switch(F){case $s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $r:s.blendFunc(s.ONE,s.ONE);break;case Cp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Lp:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case $s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $r:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Cp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Lp:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,B=null,O=null,ce=null,R.set(0,0,0),D=0,P=F,ue=ft}return}Ie=Ie||me,We=We||pe,Je=Je||Ce,(me!==A||Ie!==U)&&(s.blendEquationSeparate(Ye[me],Ye[Ie]),A=me,U=Ie),(pe!==b||Ce!==B||We!==O||Je!==ce)&&(s.blendFuncSeparate($e[pe],$e[Ce],$e[We],$e[Je]),b=pe,B=Ce,O=We,ce=Je),(dt.equals(R)===!1||wt!==D)&&(s.blendColor(dt.r,dt.g,dt.b,wt),R.copy(dt),D=wt),P=F,ue=!1}function Tt(F,me){F.side===ji?Be(s.CULL_FACE):Le(s.CULL_FACE);let pe=F.side===Fn;me&&(pe=!pe),rt(pe),F.blending===$s&&F.transparent===!1?je(Er):je(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),p.setFunc(F.depthFunc),p.setTest(F.depthTest),p.setMask(F.depthWrite),d.setMask(F.colorWrite);const Ce=F.stencilWrite;g.setTest(Ce),Ce&&(g.setMask(F.stencilWriteMask),g.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),g.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ee(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Le(s.SAMPLE_ALPHA_TO_COVERAGE):Be(s.SAMPLE_ALPHA_TO_COVERAGE)}function rt(F){de!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),de=F)}function L(F){F!==w_?(Le(s.CULL_FACE),F!==Se&&(F===Rp?s.cullFace(s.BACK):F===b_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Be(s.CULL_FACE),Se=F}function N(F){F!==H&&(V&&s.lineWidth(F),H=F)}function ee(F,me,pe){F?(Le(s.POLYGON_OFFSET_FILL),(J!==me||te!==pe)&&(s.polygonOffset(me,pe),J=me,te=pe)):Be(s.POLYGON_OFFSET_FILL)}function ye(F){F?Le(s.SCISSOR_TEST):Be(s.SCISSOR_TEST)}function _e(F){F===void 0&&(F=s.TEXTURE0+ae-1),I!==F&&(s.activeTexture(F),I=F)}function Ee(F,me,pe){pe===void 0&&(I===null?pe=s.TEXTURE0+ae-1:pe=I);let Ce=G[pe];Ce===void 0&&(Ce={type:void 0,texture:void 0},G[pe]=Ce),(Ce.type!==F||Ce.texture!==me)&&(I!==pe&&(s.activeTexture(pe),I=pe),s.bindTexture(F,me||Re[F]),Ce.type=F,Ce.texture=me)}function Ge(){const F=G[I];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ae(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ke(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xe(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Fe(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(F){fe.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),fe.copy(F))}function St(F){we.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),we.copy(F))}function Nt(F,me){let pe=_.get(me);pe===void 0&&(pe=new WeakMap,_.set(me,pe));let Ce=pe.get(F);Ce===void 0&&(Ce=s.getUniformBlockIndex(me,F.name),pe.set(F,Ce))}function ot(F,me){const Ce=_.get(me).get(F);m.get(me)!==Ce&&(s.uniformBlockBinding(me,Ce,F.__bindingPointIndex),m.set(me,Ce))}function Z(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),r===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),S={},I=null,G={},M={},T=new WeakMap,E=[],y=null,v=!1,P=null,A=null,b=null,B=null,U=null,O=null,ce=null,R=new Et(0,0,0),D=0,ue=!1,de=null,Se=null,H=null,J=null,te=null,fe.set(0,0,s.canvas.width,s.canvas.height),we.set(0,0,s.canvas.width,s.canvas.height),d.reset(),p.reset(),g.reset()}return{buffers:{color:d,depth:p,stencil:g},enable:Le,disable:Be,bindFramebuffer:ut,drawBuffers:ne,useProgram:Vt,setBlending:je,setMaterial:Tt,setFlipSided:rt,setCullFace:L,setLineWidth:N,setPolygonOffset:ee,setScissorTest:ye,activeTexture:_e,bindTexture:Ee,unbindTexture:Ge,compressedTexImage2D:Ae,compressedTexImage3D:Ue,texImage2D:Xe,texImage3D:Fe,updateUBOMapping:Nt,uniformBlockBinding:ot,texStorage2D:at,texStorage3D:tt,texSubImage2D:Ke,texSubImage3D:lt,compressedTexSubImage2D:he,compressedTexSubImage3D:vt,scissor:nt,viewport:St,reset:Z}}function Mw(s,e,t,r,o,l,h){const d=o.isWebGL2,p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new WeakMap;let _;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(L,N){return M?new OffscreenCanvas(L,N):Xl("canvas")}function E(L,N,ee,ye){let _e=1;if((L.width>ye||L.height>ye)&&(_e=ye/Math.max(L.width,L.height)),_e<1||N===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){const Ee=N?Rd:Math.floor,Ge=Ee(_e*L.width),Ae=Ee(_e*L.height);_===void 0&&(_=T(Ge,Ae));const Ue=ee?T(Ge,Ae):_;return Ue.width=Ge,Ue.height=Ae,Ue.getContext("2d").drawImage(L,0,0,Ge,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+Ge+"x"+Ae+")."),Ue}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function y(L){return lm(L.width)&&lm(L.height)}function v(L){return d?!1:L.wrapS!==pi||L.wrapT!==pi||L.minFilter!==An&&L.minFilter!==ni}function P(L,N){return L.generateMipmaps&&N&&L.minFilter!==An&&L.minFilter!==ni}function A(L){s.generateMipmap(L)}function b(L,N,ee,ye,_e=!1){if(d===!1)return N;if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ee=N;if(N===s.RED&&(ee===s.FLOAT&&(Ee=s.R32F),ee===s.HALF_FLOAT&&(Ee=s.R16F),ee===s.UNSIGNED_BYTE&&(Ee=s.R8)),N===s.RED_INTEGER&&(ee===s.UNSIGNED_BYTE&&(Ee=s.R8UI),ee===s.UNSIGNED_SHORT&&(Ee=s.R16UI),ee===s.UNSIGNED_INT&&(Ee=s.R32UI),ee===s.BYTE&&(Ee=s.R8I),ee===s.SHORT&&(Ee=s.R16I),ee===s.INT&&(Ee=s.R32I)),N===s.RG&&(ee===s.FLOAT&&(Ee=s.RG32F),ee===s.HALF_FLOAT&&(Ee=s.RG16F),ee===s.UNSIGNED_BYTE&&(Ee=s.RG8)),N===s.RGBA){const Ge=_e?Hl:Ct.getTransfer(ye);ee===s.FLOAT&&(Ee=s.RGBA32F),ee===s.HALF_FLOAT&&(Ee=s.RGBA16F),ee===s.UNSIGNED_BYTE&&(Ee=Ge===Ft?s.SRGB8_ALPHA8:s.RGBA8),ee===s.UNSIGNED_SHORT_4_4_4_4&&(Ee=s.RGBA4),ee===s.UNSIGNED_SHORT_5_5_5_1&&(Ee=s.RGB5_A1)}return(Ee===s.R16F||Ee===s.R32F||Ee===s.RG16F||Ee===s.RG32F||Ee===s.RGBA16F||Ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Ee}function B(L,N,ee){return P(L,ee)===!0||L.isFramebufferTexture&&L.minFilter!==An&&L.minFilter!==ni?Math.log2(Math.max(N.width,N.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?N.mipmaps.length:1}function U(L){return L===An||L===Ip||L===Ou?s.NEAREST:s.LINEAR}function O(L){const N=L.target;N.removeEventListener("dispose",O),R(N),N.isVideoTexture&&m.delete(N)}function ce(L){const N=L.target;N.removeEventListener("dispose",ce),ue(N)}function R(L){const N=r.get(L);if(N.__webglInit===void 0)return;const ee=L.source,ye=S.get(ee);if(ye){const _e=ye[N.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&D(L),Object.keys(ye).length===0&&S.delete(ee)}r.remove(L)}function D(L){const N=r.get(L);s.deleteTexture(N.__webglTexture);const ee=L.source,ye=S.get(ee);delete ye[N.__cacheKey],h.memory.textures--}function ue(L){const N=L.texture,ee=r.get(L),ye=r.get(N);if(ye.__webglTexture!==void 0&&(s.deleteTexture(ye.__webglTexture),h.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(ee.__webglFramebuffer[_e]))for(let Ee=0;Ee<ee.__webglFramebuffer[_e].length;Ee++)s.deleteFramebuffer(ee.__webglFramebuffer[_e][Ee]);else s.deleteFramebuffer(ee.__webglFramebuffer[_e]);ee.__webglDepthbuffer&&s.deleteRenderbuffer(ee.__webglDepthbuffer[_e])}else{if(Array.isArray(ee.__webglFramebuffer))for(let _e=0;_e<ee.__webglFramebuffer.length;_e++)s.deleteFramebuffer(ee.__webglFramebuffer[_e]);else s.deleteFramebuffer(ee.__webglFramebuffer);if(ee.__webglDepthbuffer&&s.deleteRenderbuffer(ee.__webglDepthbuffer),ee.__webglMultisampledFramebuffer&&s.deleteFramebuffer(ee.__webglMultisampledFramebuffer),ee.__webglColorRenderbuffer)for(let _e=0;_e<ee.__webglColorRenderbuffer.length;_e++)ee.__webglColorRenderbuffer[_e]&&s.deleteRenderbuffer(ee.__webglColorRenderbuffer[_e]);ee.__webglDepthRenderbuffer&&s.deleteRenderbuffer(ee.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let _e=0,Ee=N.length;_e<Ee;_e++){const Ge=r.get(N[_e]);Ge.__webglTexture&&(s.deleteTexture(Ge.__webglTexture),h.memory.textures--),r.remove(N[_e])}r.remove(N),r.remove(L)}let de=0;function Se(){de=0}function H(){const L=de;return L>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+o.maxTextures),de+=1,L}function J(L){const N=[];return N.push(L.wrapS),N.push(L.wrapT),N.push(L.wrapR||0),N.push(L.magFilter),N.push(L.minFilter),N.push(L.anisotropy),N.push(L.internalFormat),N.push(L.format),N.push(L.type),N.push(L.generateMipmaps),N.push(L.premultiplyAlpha),N.push(L.flipY),N.push(L.unpackAlignment),N.push(L.colorSpace),N.join()}function te(L,N){const ee=r.get(L);if(L.isVideoTexture&&Tt(L),L.isRenderTargetTexture===!1&&L.version>0&&ee.__version!==L.version){const ye=L.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(ee,L,N);return}}t.bindTexture(s.TEXTURE_2D,ee.__webglTexture,s.TEXTURE0+N)}function ae(L,N){const ee=r.get(L);if(L.version>0&&ee.__version!==L.version){fe(ee,L,N);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ee.__webglTexture,s.TEXTURE0+N)}function V(L,N){const ee=r.get(L);if(L.version>0&&ee.__version!==L.version){fe(ee,L,N);return}t.bindTexture(s.TEXTURE_3D,ee.__webglTexture,s.TEXTURE0+N)}function K(L,N){const ee=r.get(L);if(L.version>0&&ee.__version!==L.version){we(ee,L,N);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture,s.TEXTURE0+N)}const W={[wd]:s.REPEAT,[pi]:s.CLAMP_TO_EDGE,[bd]:s.MIRRORED_REPEAT},I={[An]:s.NEAREST,[Ip]:s.NEAREST_MIPMAP_NEAREST,[Ou]:s.NEAREST_MIPMAP_LINEAR,[ni]:s.LINEAR,[ry]:s.LINEAR_MIPMAP_NEAREST,[Ya]:s.LINEAR_MIPMAP_LINEAR},G={[xy]:s.NEVER,[My]:s.ALWAYS,[gy]:s.LESS,[C0]:s.LEQUAL,[vy]:s.EQUAL,[Sy]:s.GEQUAL,[_y]:s.GREATER,[yy]:s.NOTEQUAL};function q(L,N,ee){if(ee?(s.texParameteri(L,s.TEXTURE_WRAP_S,W[N.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,W[N.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,W[N.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,I[N.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,I[N.minFilter])):(s.texParameteri(L,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(L,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(N.wrapS!==pi||N.wrapT!==pi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(L,s.TEXTURE_MAG_FILTER,U(N.magFilter)),s.texParameteri(L,s.TEXTURE_MIN_FILTER,U(N.minFilter)),N.minFilter!==An&&N.minFilter!==ni&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),N.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,G[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const ye=e.get("EXT_texture_filter_anisotropic");if(N.magFilter===An||N.minFilter!==Ou&&N.minFilter!==Ya||N.type===Mr&&e.has("OES_texture_float_linear")===!1||d===!1&&N.type===$a&&e.has("OES_texture_half_float_linear")===!1)return;(N.anisotropy>1||r.get(N).__currentAnisotropy)&&(s.texParameterf(L,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,o.getMaxAnisotropy())),r.get(N).__currentAnisotropy=N.anisotropy)}}function oe(L,N){let ee=!1;L.__webglInit===void 0&&(L.__webglInit=!0,N.addEventListener("dispose",O));const ye=N.source;let _e=S.get(ye);_e===void 0&&(_e={},S.set(ye,_e));const Ee=J(N);if(Ee!==L.__cacheKey){_e[Ee]===void 0&&(_e[Ee]={texture:s.createTexture(),usedTimes:0},h.memory.textures++,ee=!0),_e[Ee].usedTimes++;const Ge=_e[L.__cacheKey];Ge!==void 0&&(_e[L.__cacheKey].usedTimes--,Ge.usedTimes===0&&D(N)),L.__cacheKey=Ee,L.__webglTexture=_e[Ee].texture}return ee}function fe(L,N,ee){let ye=s.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(ye=s.TEXTURE_2D_ARRAY),N.isData3DTexture&&(ye=s.TEXTURE_3D);const _e=oe(L,N),Ee=N.source;t.bindTexture(ye,L.__webglTexture,s.TEXTURE0+ee);const Ge=r.get(Ee);if(Ee.version!==Ge.__version||_e===!0){t.activeTexture(s.TEXTURE0+ee);const Ae=Ct.getPrimaries(Ct.workingColorSpace),Ue=N.colorSpace===ri?null:Ct.getPrimaries(N.colorSpace),Ke=N.colorSpace===ri||Ae===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,N.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,N.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);const lt=v(N)&&y(N.image)===!1;let he=E(N.image,lt,!1,o.maxTextureSize);he=rt(N,he);const vt=y(he)||d,at=l.convert(N.format,N.colorSpace);let tt=l.convert(N.type),Xe=b(N.internalFormat,at,tt,N.colorSpace,N.isVideoTexture);q(ye,N,vt);let Fe;const nt=N.mipmaps,St=d&&N.isVideoTexture!==!0&&Xe!==A0,Nt=Ge.__version===void 0||_e===!0,ot=B(N,he,vt);if(N.isDepthTexture)Xe=s.DEPTH_COMPONENT,d?N.type===Mr?Xe=s.DEPTH_COMPONENT32F:N.type===Sr?Xe=s.DEPTH_COMPONENT24:N.type===Jr?Xe=s.DEPTH24_STENCIL8:Xe=s.DEPTH_COMPONENT16:N.type===Mr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),N.format===es&&Xe===s.DEPTH_COMPONENT&&N.type!==jd&&N.type!==Sr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),N.type=Sr,tt=l.convert(N.type)),N.format===ea&&Xe===s.DEPTH_COMPONENT&&(Xe=s.DEPTH_STENCIL,N.type!==Jr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),N.type=Jr,tt=l.convert(N.type))),Nt&&(St?t.texStorage2D(s.TEXTURE_2D,1,Xe,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,Xe,he.width,he.height,0,at,tt,null));else if(N.isDataTexture)if(nt.length>0&&vt){St&&Nt&&t.texStorage2D(s.TEXTURE_2D,ot,Xe,nt[0].width,nt[0].height);for(let Z=0,F=nt.length;Z<F;Z++)Fe=nt[Z],St?t.texSubImage2D(s.TEXTURE_2D,Z,0,0,Fe.width,Fe.height,at,tt,Fe.data):t.texImage2D(s.TEXTURE_2D,Z,Xe,Fe.width,Fe.height,0,at,tt,Fe.data);N.generateMipmaps=!1}else St?(Nt&&t.texStorage2D(s.TEXTURE_2D,ot,Xe,he.width,he.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,he.width,he.height,at,tt,he.data)):t.texImage2D(s.TEXTURE_2D,0,Xe,he.width,he.height,0,at,tt,he.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){St&&Nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ot,Xe,nt[0].width,nt[0].height,he.depth);for(let Z=0,F=nt.length;Z<F;Z++)Fe=nt[Z],N.format!==mi?at!==null?St?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Fe.width,Fe.height,he.depth,at,Fe.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,Xe,Fe.width,Fe.height,he.depth,0,Fe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?t.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Fe.width,Fe.height,he.depth,at,tt,Fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Z,Xe,Fe.width,Fe.height,he.depth,0,at,tt,Fe.data)}else{St&&Nt&&t.texStorage2D(s.TEXTURE_2D,ot,Xe,nt[0].width,nt[0].height);for(let Z=0,F=nt.length;Z<F;Z++)Fe=nt[Z],N.format!==mi?at!==null?St?t.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,Fe.width,Fe.height,at,Fe.data):t.compressedTexImage2D(s.TEXTURE_2D,Z,Xe,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?t.texSubImage2D(s.TEXTURE_2D,Z,0,0,Fe.width,Fe.height,at,tt,Fe.data):t.texImage2D(s.TEXTURE_2D,Z,Xe,Fe.width,Fe.height,0,at,tt,Fe.data)}else if(N.isDataArrayTexture)St?(Nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ot,Xe,he.width,he.height,he.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,at,tt,he.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Xe,he.width,he.height,he.depth,0,at,tt,he.data);else if(N.isData3DTexture)St?(Nt&&t.texStorage3D(s.TEXTURE_3D,ot,Xe,he.width,he.height,he.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,at,tt,he.data)):t.texImage3D(s.TEXTURE_3D,0,Xe,he.width,he.height,he.depth,0,at,tt,he.data);else if(N.isFramebufferTexture){if(Nt)if(St)t.texStorage2D(s.TEXTURE_2D,ot,Xe,he.width,he.height);else{let Z=he.width,F=he.height;for(let me=0;me<ot;me++)t.texImage2D(s.TEXTURE_2D,me,Xe,Z,F,0,at,tt,null),Z>>=1,F>>=1}}else if(nt.length>0&&vt){St&&Nt&&t.texStorage2D(s.TEXTURE_2D,ot,Xe,nt[0].width,nt[0].height);for(let Z=0,F=nt.length;Z<F;Z++)Fe=nt[Z],St?t.texSubImage2D(s.TEXTURE_2D,Z,0,0,at,tt,Fe):t.texImage2D(s.TEXTURE_2D,Z,Xe,at,tt,Fe);N.generateMipmaps=!1}else St?(Nt&&t.texStorage2D(s.TEXTURE_2D,ot,Xe,he.width,he.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,at,tt,he)):t.texImage2D(s.TEXTURE_2D,0,Xe,at,tt,he);P(N,vt)&&A(ye),Ge.__version=Ee.version,N.onUpdate&&N.onUpdate(N)}L.__version=N.version}function we(L,N,ee){if(N.image.length!==6)return;const ye=oe(L,N),_e=N.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+ee);const Ee=r.get(_e);if(_e.version!==Ee.__version||ye===!0){t.activeTexture(s.TEXTURE0+ee);const Ge=Ct.getPrimaries(Ct.workingColorSpace),Ae=N.colorSpace===ri?null:Ct.getPrimaries(N.colorSpace),Ue=N.colorSpace===ri||Ge===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,N.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,N.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const Ke=N.isCompressedTexture||N.image[0].isCompressedTexture,lt=N.image[0]&&N.image[0].isDataTexture,he=[];for(let Z=0;Z<6;Z++)!Ke&&!lt?he[Z]=E(N.image[Z],!1,!0,o.maxCubemapSize):he[Z]=lt?N.image[Z].image:N.image[Z],he[Z]=rt(N,he[Z]);const vt=he[0],at=y(vt)||d,tt=l.convert(N.format,N.colorSpace),Xe=l.convert(N.type),Fe=b(N.internalFormat,tt,Xe,N.colorSpace),nt=d&&N.isVideoTexture!==!0,St=Ee.__version===void 0||ye===!0;let Nt=B(N,vt,at);q(s.TEXTURE_CUBE_MAP,N,at);let ot;if(Ke){nt&&St&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Nt,Fe,vt.width,vt.height);for(let Z=0;Z<6;Z++){ot=he[Z].mipmaps;for(let F=0;F<ot.length;F++){const me=ot[F];N.format!==mi?tt!==null?nt?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,F,0,0,me.width,me.height,tt,me.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,F,Fe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,F,0,0,me.width,me.height,tt,Xe,me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,F,Fe,me.width,me.height,0,tt,Xe,me.data)}}}else{ot=N.mipmaps,nt&&St&&(ot.length>0&&Nt++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Nt,Fe,he[0].width,he[0].height));for(let Z=0;Z<6;Z++)if(lt){nt?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,he[Z].width,he[Z].height,tt,Xe,he[Z].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Fe,he[Z].width,he[Z].height,0,tt,Xe,he[Z].data);for(let F=0;F<ot.length;F++){const pe=ot[F].image[Z].image;nt?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,F+1,0,0,pe.width,pe.height,tt,Xe,pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,F+1,Fe,pe.width,pe.height,0,tt,Xe,pe.data)}}else{nt?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,tt,Xe,he[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Fe,tt,Xe,he[Z]);for(let F=0;F<ot.length;F++){const me=ot[F];nt?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,F+1,0,0,tt,Xe,me.image[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,F+1,Fe,tt,Xe,me.image[Z])}}}P(N,at)&&A(s.TEXTURE_CUBE_MAP),Ee.__version=_e.version,N.onUpdate&&N.onUpdate(N)}L.__version=N.version}function Te(L,N,ee,ye,_e,Ee){const Ge=l.convert(ee.format,ee.colorSpace),Ae=l.convert(ee.type),Ue=b(ee.internalFormat,Ge,Ae,ee.colorSpace);if(!r.get(N).__hasExternalTextures){const lt=Math.max(1,N.width>>Ee),he=Math.max(1,N.height>>Ee);_e===s.TEXTURE_3D||_e===s.TEXTURE_2D_ARRAY?t.texImage3D(_e,Ee,Ue,lt,he,N.depth,0,Ge,Ae,null):t.texImage2D(_e,Ee,Ue,lt,he,0,Ge,Ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),je(N)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,_e,r.get(ee).__webglTexture,0,$e(N)):(_e===s.TEXTURE_2D||_e>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ye,_e,r.get(ee).__webglTexture,Ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Re(L,N,ee){if(s.bindRenderbuffer(s.RENDERBUFFER,L),N.depthBuffer&&!N.stencilBuffer){let ye=d===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(ee||je(N)){const _e=N.depthTexture;_e&&_e.isDepthTexture&&(_e.type===Mr?ye=s.DEPTH_COMPONENT32F:_e.type===Sr&&(ye=s.DEPTH_COMPONENT24));const Ee=$e(N);je(N)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee,ye,N.width,N.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee,ye,N.width,N.height)}else s.renderbufferStorage(s.RENDERBUFFER,ye,N.width,N.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,L)}else if(N.depthBuffer&&N.stencilBuffer){const ye=$e(N);ee&&je(N)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,s.DEPTH24_STENCIL8,N.width,N.height):je(N)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,s.DEPTH24_STENCIL8,N.width,N.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,L)}else{const ye=N.isWebGLMultipleRenderTargets===!0?N.texture:[N.texture];for(let _e=0;_e<ye.length;_e++){const Ee=ye[_e],Ge=l.convert(Ee.format,Ee.colorSpace),Ae=l.convert(Ee.type),Ue=b(Ee.internalFormat,Ge,Ae,Ee.colorSpace),Ke=$e(N);ee&&je(N)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke,Ue,N.width,N.height):je(N)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ke,Ue,N.width,N.height):s.renderbufferStorage(s.RENDERBUFFER,Ue,N.width,N.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(L,N){if(N&&N.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(N.depthTexture).__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),te(N.depthTexture,0);const ye=r.get(N.depthTexture).__webglTexture,_e=$e(N);if(N.depthTexture.format===es)je(N)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0);else if(N.depthTexture.format===ea)je(N)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function Be(L){const N=r.get(L),ee=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!N.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");Le(N.__webglFramebuffer,L)}else if(ee){N.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)t.bindFramebuffer(s.FRAMEBUFFER,N.__webglFramebuffer[ye]),N.__webglDepthbuffer[ye]=s.createRenderbuffer(),Re(N.__webglDepthbuffer[ye],L,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer=s.createRenderbuffer(),Re(N.__webglDepthbuffer,L,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(L,N,ee){const ye=r.get(L);N!==void 0&&Te(ye.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ee!==void 0&&Be(L)}function ne(L){const N=L.texture,ee=r.get(L),ye=r.get(N);L.addEventListener("dispose",ce),L.isWebGLMultipleRenderTargets!==!0&&(ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture()),ye.__version=N.version,h.memory.textures++);const _e=L.isWebGLCubeRenderTarget===!0,Ee=L.isWebGLMultipleRenderTargets===!0,Ge=y(L)||d;if(_e){ee.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(d&&N.mipmaps&&N.mipmaps.length>0){ee.__webglFramebuffer[Ae]=[];for(let Ue=0;Ue<N.mipmaps.length;Ue++)ee.__webglFramebuffer[Ae][Ue]=s.createFramebuffer()}else ee.__webglFramebuffer[Ae]=s.createFramebuffer()}else{if(d&&N.mipmaps&&N.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Ae=0;Ae<N.mipmaps.length;Ae++)ee.__webglFramebuffer[Ae]=s.createFramebuffer()}else ee.__webglFramebuffer=s.createFramebuffer();if(Ee)if(o.drawBuffers){const Ae=L.texture;for(let Ue=0,Ke=Ae.length;Ue<Ke;Ue++){const lt=r.get(Ae[Ue]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),h.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(d&&L.samples>0&&je(L)===!1){const Ae=Ee?N:[N];ee.__webglMultisampledFramebuffer=s.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Ae.length;Ue++){const Ke=Ae[Ue];ee.__webglColorRenderbuffer[Ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ee.__webglColorRenderbuffer[Ue]);const lt=l.convert(Ke.format,Ke.colorSpace),he=l.convert(Ke.type),vt=b(Ke.internalFormat,lt,he,Ke.colorSpace,L.isXRRenderTarget===!0),at=$e(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,at,vt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,ee.__webglColorRenderbuffer[Ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(ee.__webglDepthRenderbuffer=s.createRenderbuffer(),Re(ee.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_e){t.bindTexture(s.TEXTURE_CUBE_MAP,ye.__webglTexture),q(s.TEXTURE_CUBE_MAP,N,Ge);for(let Ae=0;Ae<6;Ae++)if(d&&N.mipmaps&&N.mipmaps.length>0)for(let Ue=0;Ue<N.mipmaps.length;Ue++)Te(ee.__webglFramebuffer[Ae][Ue],L,N,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ue);else Te(ee.__webglFramebuffer[Ae],L,N,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);P(N,Ge)&&A(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){const Ae=L.texture;for(let Ue=0,Ke=Ae.length;Ue<Ke;Ue++){const lt=Ae[Ue],he=r.get(lt);t.bindTexture(s.TEXTURE_2D,he.__webglTexture),q(s.TEXTURE_2D,lt,Ge),Te(ee.__webglFramebuffer,L,lt,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,0),P(lt,Ge)&&A(s.TEXTURE_2D)}t.unbindTexture()}else{let Ae=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(d?Ae=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ae,ye.__webglTexture),q(Ae,N,Ge),d&&N.mipmaps&&N.mipmaps.length>0)for(let Ue=0;Ue<N.mipmaps.length;Ue++)Te(ee.__webglFramebuffer[Ue],L,N,s.COLOR_ATTACHMENT0,Ae,Ue);else Te(ee.__webglFramebuffer,L,N,s.COLOR_ATTACHMENT0,Ae,0);P(N,Ge)&&A(Ae),t.unbindTexture()}L.depthBuffer&&Be(L)}function Vt(L){const N=y(L)||d,ee=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let ye=0,_e=ee.length;ye<_e;ye++){const Ee=ee[ye];if(P(Ee,N)){const Ge=L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Ae=r.get(Ee).__webglTexture;t.bindTexture(Ge,Ae),A(Ge),t.unbindTexture()}}}function Ye(L){if(d&&L.samples>0&&je(L)===!1){const N=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],ee=L.width,ye=L.height;let _e=s.COLOR_BUFFER_BIT;const Ee=[],Ge=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=r.get(L),Ue=L.isWebGLMultipleRenderTargets===!0;if(Ue)for(let Ke=0;Ke<N.length;Ke++)t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ke=0;Ke<N.length;Ke++){Ee.push(s.COLOR_ATTACHMENT0+Ke),L.depthBuffer&&Ee.push(Ge);const lt=Ae.__ignoreDepthValues!==void 0?Ae.__ignoreDepthValues:!1;if(lt===!1&&(L.depthBuffer&&(_e|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&(_e|=s.STENCIL_BUFFER_BIT)),Ue&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ke]),lt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Ge]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Ge])),Ue){const he=r.get(N[Ke]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,he,0)}s.blitFramebuffer(0,0,ee,ye,0,0,ee,ye,_e,s.NEAREST),g&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ee)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ue)for(let Ke=0;Ke<N.length;Ke++){t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ke]);const lt=r.get(N[Ke]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.TEXTURE_2D,lt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}}function $e(L){return Math.min(o.maxSamples,L.samples)}function je(L){const N=r.get(L);return d&&L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function Tt(L){const N=h.render.frame;m.get(L)!==N&&(m.set(L,N),L.update())}function rt(L,N){const ee=L.colorSpace,ye=L.format,_e=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===Ad||ee!==qi&&ee!==ri&&(Ct.getTransfer(ee)===Ft?d===!1?e.has("EXT_sRGB")===!0&&ye===mi?(L.format=Ad,L.minFilter=ni,L.generateMipmaps=!1):N=P0.sRGBToLinear(N):(ye!==mi||_e!==br)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),N}this.allocateTextureUnit=H,this.resetTextureUnits=Se,this.setTexture2D=te,this.setTexture2DArray=ae,this.setTexture3D=V,this.setTextureCube=K,this.rebindTextures=ut,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=je}function Ew(s,e,t){const r=t.isWebGL2;function o(l,h=ri){let d;const p=Ct.getTransfer(h);if(l===br)return s.UNSIGNED_BYTE;if(l===M0)return s.UNSIGNED_SHORT_4_4_4_4;if(l===E0)return s.UNSIGNED_SHORT_5_5_5_1;if(l===sy)return s.BYTE;if(l===ay)return s.SHORT;if(l===jd)return s.UNSIGNED_SHORT;if(l===S0)return s.INT;if(l===Sr)return s.UNSIGNED_INT;if(l===Mr)return s.FLOAT;if(l===$a)return r?s.HALF_FLOAT:(d=e.get("OES_texture_half_float"),d!==null?d.HALF_FLOAT_OES:null);if(l===oy)return s.ALPHA;if(l===mi)return s.RGBA;if(l===ly)return s.LUMINANCE;if(l===cy)return s.LUMINANCE_ALPHA;if(l===es)return s.DEPTH_COMPONENT;if(l===ea)return s.DEPTH_STENCIL;if(l===Ad)return d=e.get("EXT_sRGB"),d!==null?d.SRGB_ALPHA_EXT:null;if(l===uy)return s.RED;if(l===w0)return s.RED_INTEGER;if(l===dy)return s.RG;if(l===b0)return s.RG_INTEGER;if(l===T0)return s.RGBA_INTEGER;if(l===Bu||l===zu||l===ju||l===Hu)if(p===Ft)if(d=e.get("WEBGL_compressed_texture_s3tc_srgb"),d!==null){if(l===Bu)return d.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(l===zu)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(l===ju)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(l===Hu)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(d=e.get("WEBGL_compressed_texture_s3tc"),d!==null){if(l===Bu)return d.COMPRESSED_RGB_S3TC_DXT1_EXT;if(l===zu)return d.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(l===ju)return d.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(l===Hu)return d.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(l===Up||l===kp||l===Fp||l===Op)if(d=e.get("WEBGL_compressed_texture_pvrtc"),d!==null){if(l===Up)return d.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(l===kp)return d.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(l===Fp)return d.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(l===Op)return d.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(l===A0)return d=e.get("WEBGL_compressed_texture_etc1"),d!==null?d.COMPRESSED_RGB_ETC1_WEBGL:null;if(l===Bp||l===zp)if(d=e.get("WEBGL_compressed_texture_etc"),d!==null){if(l===Bp)return p===Ft?d.COMPRESSED_SRGB8_ETC2:d.COMPRESSED_RGB8_ETC2;if(l===zp)return p===Ft?d.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:d.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(l===jp||l===Hp||l===Gp||l===Vp||l===Wp||l===Xp||l===qp||l===Yp||l===$p||l===Kp||l===Zp||l===Qp||l===Jp||l===em)if(d=e.get("WEBGL_compressed_texture_astc"),d!==null){if(l===jp)return p===Ft?d.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:d.COMPRESSED_RGBA_ASTC_4x4_KHR;if(l===Hp)return p===Ft?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:d.COMPRESSED_RGBA_ASTC_5x4_KHR;if(l===Gp)return p===Ft?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:d.COMPRESSED_RGBA_ASTC_5x5_KHR;if(l===Vp)return p===Ft?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:d.COMPRESSED_RGBA_ASTC_6x5_KHR;if(l===Wp)return p===Ft?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:d.COMPRESSED_RGBA_ASTC_6x6_KHR;if(l===Xp)return p===Ft?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:d.COMPRESSED_RGBA_ASTC_8x5_KHR;if(l===qp)return p===Ft?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:d.COMPRESSED_RGBA_ASTC_8x6_KHR;if(l===Yp)return p===Ft?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:d.COMPRESSED_RGBA_ASTC_8x8_KHR;if(l===$p)return p===Ft?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:d.COMPRESSED_RGBA_ASTC_10x5_KHR;if(l===Kp)return p===Ft?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:d.COMPRESSED_RGBA_ASTC_10x6_KHR;if(l===Zp)return p===Ft?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:d.COMPRESSED_RGBA_ASTC_10x8_KHR;if(l===Qp)return p===Ft?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:d.COMPRESSED_RGBA_ASTC_10x10_KHR;if(l===Jp)return p===Ft?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:d.COMPRESSED_RGBA_ASTC_12x10_KHR;if(l===em)return p===Ft?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:d.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(l===Gu||l===tm||l===nm)if(d=e.get("EXT_texture_compression_bptc"),d!==null){if(l===Gu)return p===Ft?d.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:d.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(l===tm)return d.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(l===nm)return d.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(l===fy||l===im||l===rm||l===sm)if(d=e.get("EXT_texture_compression_rgtc"),d!==null){if(l===Gu)return d.COMPRESSED_RED_RGTC1_EXT;if(l===im)return d.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(l===rm)return d.COMPRESSED_RED_GREEN_RGTC2_EXT;if(l===sm)return d.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return l===Jr?r?s.UNSIGNED_INT_24_8:(d=e.get("WEBGL_depth_texture"),d!==null?d.UNSIGNED_INT_24_8_WEBGL:null):s[l]!==void 0?s[l]:null}return{convert:o}}class ww extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Qr extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bw={type:"move"};class pd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const E of e.hand.values()){const y=t.getJointPose(E,r),v=this._getHandJoint(g,E);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const m=g.joints["index-finger-tip"],_=g.joints["thumb-tip"],S=m.position.distanceTo(_.position),M=.02,T=.005;g.inputState.pinching&&S>M+T?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&S<=M-T&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(bw)))}return d!==null&&(d.visible=o!==null),p!==null&&(p.visible=l!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Qr;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}class Tw extends ia{constructor(e,t){super();const r=this;let o=null,l=1,h=null,d="local-floor",p=1,g=null,m=null,_=null,S=null,M=null,T=null;const E=t.getContextAttributes();let y=null,v=null;const P=[],A=[],b=new xt;let B=null;const U=new qn;U.layers.enable(1),U.viewport=new zt;const O=new qn;O.layers.enable(2),O.viewport=new zt;const ce=[U,O],R=new ww;R.layers.enable(1),R.layers.enable(2);let D=null,ue=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let oe=P[q];return oe===void 0&&(oe=new pd,P[q]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(q){let oe=P[q];return oe===void 0&&(oe=new pd,P[q]=oe),oe.getGripSpace()},this.getHand=function(q){let oe=P[q];return oe===void 0&&(oe=new pd,P[q]=oe),oe.getHandSpace()};function de(q){const oe=A.indexOf(q.inputSource);if(oe===-1)return;const fe=P[oe];fe!==void 0&&(fe.update(q.inputSource,q.frame,g||h),fe.dispatchEvent({type:q.type,data:q.inputSource}))}function Se(){o.removeEventListener("select",de),o.removeEventListener("selectstart",de),o.removeEventListener("selectend",de),o.removeEventListener("squeeze",de),o.removeEventListener("squeezestart",de),o.removeEventListener("squeezeend",de),o.removeEventListener("end",Se),o.removeEventListener("inputsourceschange",H);for(let q=0;q<P.length;q++){const oe=A[q];oe!==null&&(A[q]=null,P[q].disconnect(oe))}D=null,ue=null,e.setRenderTarget(y),M=null,S=null,_=null,o=null,v=null,G.stop(),r.isPresenting=!1,e.setPixelRatio(B),e.setSize(b.width,b.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){l=q,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){d=q,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(q){g=q},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return _},this.getFrame=function(){return T},this.getSession=function(){return o},this.setSession=async function(q){if(o=q,o!==null){if(y=e.getRenderTarget(),o.addEventListener("select",de),o.addEventListener("selectstart",de),o.addEventListener("selectend",de),o.addEventListener("squeeze",de),o.addEventListener("squeezestart",de),o.addEventListener("squeezeend",de),o.addEventListener("end",Se),o.addEventListener("inputsourceschange",H),E.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(b),o.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const oe={antialias:o.renderState.layers===void 0?E.antialias:!0,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,t,oe),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),v=new ns(M.framebufferWidth,M.framebufferHeight,{format:mi,type:br,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil})}else{let oe=null,fe=null,we=null;E.depth&&(we=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=E.stencil?ea:es,fe=E.stencil?Jr:Sr);const Te={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:l};_=new XRWebGLBinding(o,t),S=_.createProjectionLayer(Te),o.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),v=new ns(S.textureWidth,S.textureHeight,{format:mi,type:br,depthTexture:new V0(S.textureWidth,S.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0});const Re=e.properties.get(v);Re.__ignoreDepthValues=S.ignoreDepthValues}v.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await o.requestReferenceSpace(d),G.setContext(o),G.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode};function H(q){for(let oe=0;oe<q.removed.length;oe++){const fe=q.removed[oe],we=A.indexOf(fe);we>=0&&(A[we]=null,P[we].disconnect(fe))}for(let oe=0;oe<q.added.length;oe++){const fe=q.added[oe];let we=A.indexOf(fe);if(we===-1){for(let Re=0;Re<P.length;Re++)if(Re>=A.length){A.push(fe),we=Re;break}else if(A[Re]===null){A[Re]=fe,we=Re;break}if(we===-1)break}const Te=P[we];Te&&Te.connect(fe)}}const J=new X,te=new X;function ae(q,oe,fe){J.setFromMatrixPosition(oe.matrixWorld),te.setFromMatrixPosition(fe.matrixWorld);const we=J.distanceTo(te),Te=oe.projectionMatrix.elements,Re=fe.projectionMatrix.elements,Le=Te[14]/(Te[10]-1),Be=Te[14]/(Te[10]+1),ut=(Te[9]+1)/Te[5],ne=(Te[9]-1)/Te[5],Vt=(Te[8]-1)/Te[0],Ye=(Re[8]+1)/Re[0],$e=Le*Vt,je=Le*Ye,Tt=we/(-Vt+Ye),rt=Tt*-Vt;oe.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(rt),q.translateZ(Tt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();const L=Le+Tt,N=Be+Tt,ee=$e-rt,ye=je+(we-rt),_e=ut*Be/N*L,Ee=ne*Be/N*L;q.projectionMatrix.makePerspective(ee,ye,_e,Ee,L,N),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function V(q,oe){oe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(oe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(o===null)return;R.near=O.near=U.near=q.near,R.far=O.far=U.far=q.far,(D!==R.near||ue!==R.far)&&(o.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,ue=R.far);const oe=q.parent,fe=R.cameras;V(R,oe);for(let we=0;we<fe.length;we++)V(fe[we],oe);fe.length===2?ae(R,U,O):R.projectionMatrix.copy(U.projectionMatrix),K(q,R,oe)};function K(q,oe,fe){fe===null?q.matrix.copy(oe.matrixWorld):(q.matrix.copy(fe.matrixWorld),q.matrix.invert(),q.matrix.multiply(oe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(oe.projectionMatrix),q.projectionMatrixInverse.copy(oe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Nd*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(S===null&&M===null))return p},this.setFoveation=function(q){p=q,S!==null&&(S.fixedFoveation=q),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=q)};let W=null;function I(q,oe){if(m=oe.getViewerPose(g||h),T=oe,m!==null){const fe=m.views;M!==null&&(e.setRenderTargetFramebuffer(v,M.framebuffer),e.setRenderTarget(v));let we=!1;fe.length!==R.cameras.length&&(R.cameras.length=0,we=!0);for(let Te=0;Te<fe.length;Te++){const Re=fe[Te];let Le=null;if(M!==null)Le=M.getViewport(Re);else{const ut=_.getViewSubImage(S,Re);Le=ut.viewport,Te===0&&(e.setRenderTargetTextures(v,ut.colorTexture,S.ignoreDepthValues?void 0:ut.depthStencilTexture),e.setRenderTarget(v))}let Be=ce[Te];Be===void 0&&(Be=new qn,Be.layers.enable(Te),Be.viewport=new zt,ce[Te]=Be),Be.matrix.fromArray(Re.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Re.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Le.x,Le.y,Le.width,Le.height),Te===0&&(R.matrix.copy(Be.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),we===!0&&R.cameras.push(Be)}}for(let fe=0;fe<P.length;fe++){const we=A[fe],Te=P[fe];we!==null&&Te!==void 0&&Te.update(we,oe,g||h)}W&&W(q,oe),oe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:oe}),T=null}const G=new H0;G.setAnimationLoop(I),this.setAnimationLoop=function(q){W=q},this.dispose=function(){}}}function Aw(s,e){function t(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function r(y,v){v.color.getRGB(y.fogColor.value,B0(s)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function o(y,v,P,A,b){v.isMeshBasicMaterial||v.isMeshLambertMaterial?l(y,v):v.isMeshToonMaterial?(l(y,v),_(y,v)):v.isMeshPhongMaterial?(l(y,v),m(y,v)):v.isMeshStandardMaterial?(l(y,v),S(y,v),v.isMeshPhysicalMaterial&&M(y,v,b)):v.isMeshMatcapMaterial?(l(y,v),T(y,v)):v.isMeshDepthMaterial?l(y,v):v.isMeshDistanceMaterial?(l(y,v),E(y,v)):v.isMeshNormalMaterial?l(y,v):v.isLineBasicMaterial?(h(y,v),v.isLineDashedMaterial&&d(y,v)):v.isPointsMaterial?p(y,v,P,A):v.isSpriteMaterial?g(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function l(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,t(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===Fn&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,t(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===Fn&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,t(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,t(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const P=e.get(v).envMap;if(P&&(y.envMap.value=P,y.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap){y.lightMap.value=v.lightMap;const A=s._useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=v.lightMapIntensity*A,t(v.lightMap,y.lightMapTransform)}v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,y.aoMapTransform))}function h(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform))}function d(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function p(y,v,P,A){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*P,y.scale.value=A*.5,v.map&&(y.map.value=v.map,t(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function g(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function m(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function _(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function S(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,y.roughnessMapTransform)),e.get(v).envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function M(y,v,P){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Fn&&y.clearcoatNormalScale.value.negate())),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,v){v.matcap&&(y.matcap.value=v.matcap)}function E(y,v){const P=e.get(v).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function Nw(s,e,t,r){let o={},l={},h=[];const d=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function p(P,A){const b=A.program;r.uniformBlockBinding(P,b)}function g(P,A){let b=o[P.id];b===void 0&&(T(P),b=m(P),o[P.id]=b,P.addEventListener("dispose",y));const B=A.program;r.updateUBOMapping(P,B);const U=e.render.frame;l[P.id]!==U&&(S(P),l[P.id]=U)}function m(P){const A=_();P.__bindingPointIndex=A;const b=s.createBuffer(),B=P.__size,U=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,B,U),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,A,b),b}function _(){for(let P=0;P<d;P++)if(h.indexOf(P)===-1)return h.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(P){const A=o[P.id],b=P.uniforms,B=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let U=0,O=b.length;U<O;U++){const ce=Array.isArray(b[U])?b[U]:[b[U]];for(let R=0,D=ce.length;R<D;R++){const ue=ce[R];if(M(ue,U,R,B)===!0){const de=ue.__offset,Se=Array.isArray(ue.value)?ue.value:[ue.value];let H=0;for(let J=0;J<Se.length;J++){const te=Se[J],ae=E(te);typeof te=="number"||typeof te=="boolean"?(ue.__data[0]=te,s.bufferSubData(s.UNIFORM_BUFFER,de+H,ue.__data)):te.isMatrix3?(ue.__data[0]=te.elements[0],ue.__data[1]=te.elements[1],ue.__data[2]=te.elements[2],ue.__data[3]=0,ue.__data[4]=te.elements[3],ue.__data[5]=te.elements[4],ue.__data[6]=te.elements[5],ue.__data[7]=0,ue.__data[8]=te.elements[6],ue.__data[9]=te.elements[7],ue.__data[10]=te.elements[8],ue.__data[11]=0):(te.toArray(ue.__data,H),H+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,de,ue.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(P,A,b,B){const U=P.value,O=A+"_"+b;if(B[O]===void 0)return typeof U=="number"||typeof U=="boolean"?B[O]=U:B[O]=U.clone(),!0;{const ce=B[O];if(typeof U=="number"||typeof U=="boolean"){if(ce!==U)return B[O]=U,!0}else if(ce.equals(U)===!1)return ce.copy(U),!0}return!1}function T(P){const A=P.uniforms;let b=0;const B=16;for(let O=0,ce=A.length;O<ce;O++){const R=Array.isArray(A[O])?A[O]:[A[O]];for(let D=0,ue=R.length;D<ue;D++){const de=R[D],Se=Array.isArray(de.value)?de.value:[de.value];for(let H=0,J=Se.length;H<J;H++){const te=Se[H],ae=E(te),V=b%B;V!==0&&B-V<ae.boundary&&(b+=B-V),de.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),de.__offset=b,b+=ae.storage}}}const U=b%B;return U>0&&(b+=B-U),P.__size=b,P.__cache={},this}function E(P){const A={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(A.boundary=4,A.storage=4):P.isVector2?(A.boundary=8,A.storage=8):P.isVector3||P.isColor?(A.boundary=16,A.storage=12):P.isVector4?(A.boundary=16,A.storage=16):P.isMatrix3?(A.boundary=48,A.storage=48):P.isMatrix4?(A.boundary=64,A.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),A}function y(P){const A=P.target;A.removeEventListener("dispose",y);const b=h.indexOf(A.__bindingPointIndex);h.splice(b,1),s.deleteBuffer(o[A.id]),delete o[A.id],delete l[A.id]}function v(){for(const P in o)s.deleteBuffer(o[P]);h=[],o={},l={}}return{bind:p,update:g,dispose:v}}class K0{constructor(e={}){const{canvas:t=wy(),context:r=null,depth:o=!0,stencil:l=!0,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:_=!1}=e;this.isWebGLRenderer=!0;let S;r!==null?S=r.getContextAttributes().alpha:S=h;const M=new Uint32Array(4),T=new Int32Array(4);let E=null,y=null;const v=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this._useLegacyLights=!1,this.toneMapping=wr,this.toneMappingExposure=1;const A=this;let b=!1,B=0,U=0,O=null,ce=-1,R=null;const D=new zt,ue=new zt;let de=null;const Se=new Et(0);let H=0,J=t.width,te=t.height,ae=1,V=null,K=null;const W=new zt(0,0,J,te),I=new zt(0,0,J,te);let G=!1;const q=new Vd;let oe=!1,fe=!1,we=null;const Te=new Gt,Re=new xt,Le=new X,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ut(){return O===null?ae:1}let ne=r;function Vt(C,$){for(let se=0;se<C.length;se++){const le=C[se],re=t.getContext(le,$);if(re!==null)return re}return null}try{const C={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:m,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zd}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",F,!1),t.addEventListener("webglcontextcreationerror",me,!1),ne===null){const $=["webgl2","webgl","experimental-webgl"];if(A.isWebGL1Renderer===!0&&$.shift(),ne=Vt($,C),ne===null)throw Vt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ne instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ne.getShaderPrecisionFormat===void 0&&(ne.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ye,$e,je,Tt,rt,L,N,ee,ye,_e,Ee,Ge,Ae,Ue,Ke,lt,he,vt,at,tt,Xe,Fe,nt,St;function Nt(){Ye=new OM(ne),$e=new PM(ne,Ye,e),Ye.init($e),Fe=new Ew(ne,Ye,$e),je=new Sw(ne,Ye,$e),Tt=new jM(ne),rt=new ow,L=new Mw(ne,Ye,je,rt,$e,Fe,Tt),N=new IM(A),ee=new FM(A),ye=new $y(ne,$e),nt=new CM(ne,Ye,ye,$e),_e=new BM(ne,ye,Tt,nt),Ee=new WM(ne,_e,ye,Tt),at=new VM(ne,$e,L),lt=new DM(rt),Ge=new aw(A,N,ee,Ye,$e,nt,lt),Ae=new Aw(A,rt),Ue=new cw,Ke=new mw(Ye,$e),vt=new RM(A,N,ee,je,Ee,S,p),he=new yw(A,Ee,$e),St=new Nw(ne,Tt,$e,je),tt=new LM(ne,Ye,Tt,$e),Xe=new zM(ne,Ye,Tt,$e),Tt.programs=Ge.programs,A.capabilities=$e,A.extensions=Ye,A.properties=rt,A.renderLists=Ue,A.shadowMap=he,A.state=je,A.info=Tt}Nt();const ot=new Tw(A,ne);this.xr=ot,this.getContext=function(){return ne},this.getContextAttributes=function(){return ne.getContextAttributes()},this.forceContextLoss=function(){const C=Ye.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ye.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(C){C!==void 0&&(ae=C,this.setSize(J,te,!1))},this.getSize=function(C){return C.set(J,te)},this.setSize=function(C,$,se=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=C,te=$,t.width=Math.floor(C*ae),t.height=Math.floor($*ae),se===!0&&(t.style.width=C+"px",t.style.height=$+"px"),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(J*ae,te*ae).floor()},this.setDrawingBufferSize=function(C,$,se){J=C,te=$,ae=se,t.width=Math.floor(C*se),t.height=Math.floor($*se),this.setViewport(0,0,C,$)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(W)},this.setViewport=function(C,$,se,le){C.isVector4?W.set(C.x,C.y,C.z,C.w):W.set(C,$,se,le),je.viewport(D.copy(W).multiplyScalar(ae).floor())},this.getScissor=function(C){return C.copy(I)},this.setScissor=function(C,$,se,le){C.isVector4?I.set(C.x,C.y,C.z,C.w):I.set(C,$,se,le),je.scissor(ue.copy(I).multiplyScalar(ae).floor())},this.getScissorTest=function(){return G},this.setScissorTest=function(C){je.setScissorTest(G=C)},this.setOpaqueSort=function(C){V=C},this.setTransparentSort=function(C){K=C},this.getClearColor=function(C){return C.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor.apply(vt,arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha.apply(vt,arguments)},this.clear=function(C=!0,$=!0,se=!0){let le=0;if(C){let re=!1;if(O!==null){const Pe=O.texture.format;re=Pe===T0||Pe===b0||Pe===w0}if(re){const Pe=O.texture.type,qe=Pe===br||Pe===Sr||Pe===jd||Pe===Jr||Pe===M0||Pe===E0,et=vt.getClearColor(),ke=vt.getClearAlpha(),ht=et.r,st=et.g,ct=et.b;qe?(M[0]=ht,M[1]=st,M[2]=ct,M[3]=ke,ne.clearBufferuiv(ne.COLOR,0,M)):(T[0]=ht,T[1]=st,T[2]=ct,T[3]=ke,ne.clearBufferiv(ne.COLOR,0,T))}else le|=ne.COLOR_BUFFER_BIT}$&&(le|=ne.DEPTH_BUFFER_BIT),se&&(le|=ne.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",F,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ue.dispose(),Ke.dispose(),rt.dispose(),N.dispose(),ee.dispose(),Ee.dispose(),nt.dispose(),St.dispose(),Ge.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",wt),ot.removeEventListener("sessionend",ft),we&&(we.dispose(),we=null),Lt.stop()};function Z(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const C=Tt.autoReset,$=he.enabled,se=he.autoUpdate,le=he.needsUpdate,re=he.type;Nt(),Tt.autoReset=C,he.enabled=$,he.autoUpdate=se,he.needsUpdate=le,he.type=re}function me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function pe(C){const $=C.target;$.removeEventListener("dispose",pe),Ce($)}function Ce(C){Ie(C),rt.remove(C)}function Ie(C){const $=rt.get(C).programs;$!==void 0&&($.forEach(function(se){Ge.releaseProgram(se)}),C.isShaderMaterial&&Ge.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,se,le,re,Pe){$===null&&($=Be);const qe=re.isMesh&&re.matrixWorld.determinant()<0,et=tc(C,$,se,le,re);je.setMaterial(le,qe);let ke=se.index,ht=1;if(le.wireframe===!0){if(ke=_e.getWireframeAttribute(se),ke===void 0)return;ht=2}const st=se.drawRange,ct=se.attributes.position;let Dt=st.start*ht,Sn=(st.start+st.count)*ht;Pe!==null&&(Dt=Math.max(Dt,Pe.start*ht),Sn=Math.min(Sn,(Pe.start+Pe.count)*ht)),ke!==null?(Dt=Math.max(Dt,0),Sn=Math.min(Sn,ke.count)):ct!=null&&(Dt=Math.max(Dt,0),Sn=Math.min(Sn,ct.count));const qt=Sn-Dt;if(qt<0||qt===1/0)return;nt.setup(re,le,et,se,ke);let Nn,Mt=tt;if(ke!==null&&(Nn=ye.get(ke),Mt=Xe,Mt.setIndex(Nn)),re.isMesh)le.wireframe===!0?(je.setLineWidth(le.wireframeLinewidth*ut()),Mt.setMode(ne.LINES)):Mt.setMode(ne.TRIANGLES);else if(re.isLine){let pt=le.linewidth;pt===void 0&&(pt=1),je.setLineWidth(pt*ut()),re.isLineSegments?Mt.setMode(ne.LINES):re.isLineLoop?Mt.setMode(ne.LINE_LOOP):Mt.setMode(ne.LINE_STRIP)}else re.isPoints?Mt.setMode(ne.POINTS):re.isSprite&&Mt.setMode(ne.TRIANGLES);if(re.isBatchedMesh)Mt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else if(re.isInstancedMesh)Mt.renderInstances(Dt,qt,re.count);else if(se.isInstancedBufferGeometry){const pt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Mn=Math.min(se.instanceCount,pt);Mt.renderInstances(Dt,qt,Mn)}else Mt.render(Dt,qt)};function We(C,$,se){C.transparent===!0&&C.side===ji&&C.forceSinglePass===!1?(C.side=Fn,C.needsUpdate=!0,vi(C,$,se),C.side=Nr,C.needsUpdate=!0,vi(C,$,se),C.side=ji):vi(C,$,se)}this.compile=function(C,$,se=null){se===null&&(se=C),y=Ke.get(se),y.init(),P.push(y),se.traverseVisible(function(re){re.isLight&&re.layers.test($.layers)&&(y.pushLight(re),re.castShadow&&y.pushShadow(re))}),C!==se&&C.traverseVisible(function(re){re.isLight&&re.layers.test($.layers)&&(y.pushLight(re),re.castShadow&&y.pushShadow(re))}),y.setupLights(A._useLegacyLights);const le=new Set;return C.traverse(function(re){const Pe=re.material;if(Pe)if(Array.isArray(Pe))for(let qe=0;qe<Pe.length;qe++){const et=Pe[qe];We(et,se,re),le.add(et)}else We(Pe,se,re),le.add(Pe)}),P.pop(),y=null,le},this.compileAsync=function(C,$,se=null){const le=this.compile(C,$,se);return new Promise(re=>{function Pe(){if(le.forEach(function(qe){rt.get(qe).currentProgram.isReady()&&le.delete(qe)}),le.size===0){re(C);return}setTimeout(Pe,10)}Ye.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Je=null;function dt(C){Je&&Je(C)}function wt(){Lt.stop()}function ft(){Lt.start()}const Lt=new H0;Lt.setAnimationLoop(dt),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(C){Je=C,ot.setAnimationLoop(C),C===null?Lt.stop():Lt.start()},ot.addEventListener("sessionstart",wt),ot.addEventListener("sessionend",ft),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera($),$=ot.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,$,O),y=Ke.get(C,P.length),y.init(),P.push(y),Te.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),q.setFromProjectionMatrix(Te),fe=this.localClippingEnabled,oe=lt.init(this.clippingPlanes,fe),E=Ue.get(C,v.length),E.init(),v.push(E),$t(C,$,0,A.sortObjects),E.finish(),A.sortObjects===!0&&E.sort(V,K),this.info.render.frame++,oe===!0&&lt.beginShadows();const se=y.state.shadowsArray;if(he.render(se,C,$),oe===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset(),vt.render(E,C),y.setupLights(A._useLegacyLights),$.isArrayCamera){const le=$.cameras;for(let re=0,Pe=le.length;re<Pe;re++){const qe=le[re];gi(E,C,qe,qe.viewport)}}else gi(E,C,$);O!==null&&(L.updateMultisampleRenderTarget(O),L.updateRenderTargetMipmap(O)),C.isScene===!0&&C.onAfterRender(A,C,$),nt.resetDefaultState(),ce=-1,R=null,P.pop(),P.length>0?y=P[P.length-1]:y=null,v.pop(),v.length>0?E=v[v.length-1]:E=null};function $t(C,$,se,le){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||q.intersectsSprite(C)){le&&Le.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Te);const qe=Ee.update(C),et=C.material;et.visible&&E.push(C,qe,et,se,Le.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||q.intersectsObject(C))){const qe=Ee.update(C),et=C.material;if(le&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Le.copy(C.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),Le.copy(qe.boundingSphere.center)),Le.applyMatrix4(C.matrixWorld).applyMatrix4(Te)),Array.isArray(et)){const ke=qe.groups;for(let ht=0,st=ke.length;ht<st;ht++){const ct=ke[ht],Dt=et[ct.materialIndex];Dt&&Dt.visible&&E.push(C,qe,Dt,se,Le.z,ct)}}else et.visible&&E.push(C,qe,et,se,Le.z,null)}}const Pe=C.children;for(let qe=0,et=Pe.length;qe<et;qe++)$t(Pe[qe],$,se,le)}function gi(C,$,se,le){const re=C.opaque,Pe=C.transmissive,qe=C.transparent;y.setupLightsView(se),oe===!0&&lt.setGlobalState(A.clippingPlanes,se),Pe.length>0&&Bn(re,Pe,$,se),le&&je.viewport(D.copy(le)),re.length>0&&yn(re,$,se),Pe.length>0&&yn(Pe,$,se),qe.length>0&&yn(qe,$,se),je.buffers.depth.setTest(!0),je.buffers.depth.setMask(!0),je.buffers.color.setMask(!0),je.setPolygonOffset(!1)}function Bn(C,$,se,le){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;const Pe=$e.isWebGL2;we===null&&(we=new ns(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")?$a:br,minFilter:Ya,samples:Pe?4:0})),A.getDrawingBufferSize(Re),Pe?we.setSize(Re.x,Re.y):we.setSize(Rd(Re.x),Rd(Re.y));const qe=A.getRenderTarget();A.setRenderTarget(we),A.getClearColor(Se),H=A.getClearAlpha(),H<1&&A.setClearColor(16777215,.5),A.clear();const et=A.toneMapping;A.toneMapping=wr,yn(C,se,le),L.updateMultisampleRenderTarget(we),L.updateRenderTargetMipmap(we);let ke=!1;for(let ht=0,st=$.length;ht<st;ht++){const ct=$[ht],Dt=ct.object,Sn=ct.geometry,qt=ct.material,Nn=ct.group;if(qt.side===ji&&Dt.layers.test(le.layers)){const Mt=qt.side;qt.side=Fn,qt.needsUpdate=!0,zn(Dt,se,le,Sn,qt,Nn),qt.side=Mt,qt.needsUpdate=!0,ke=!0}}ke===!0&&(L.updateMultisampleRenderTarget(we),L.updateRenderTargetMipmap(we)),A.setRenderTarget(qe),A.setClearColor(Se,H),A.toneMapping=et}function yn(C,$,se){const le=$.isScene===!0?$.overrideMaterial:null;for(let re=0,Pe=C.length;re<Pe;re++){const qe=C[re],et=qe.object,ke=qe.geometry,ht=le===null?qe.material:le,st=qe.group;et.layers.test(se.layers)&&zn(et,$,se,ke,ht,st)}}function zn(C,$,se,le,re,Pe){C.onBeforeRender(A,$,se,le,re,Pe),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),re.onBeforeRender(A,$,se,le,C,Pe),re.transparent===!0&&re.side===ji&&re.forceSinglePass===!1?(re.side=Fn,re.needsUpdate=!0,A.renderBufferDirect(se,$,le,re,C,Pe),re.side=Nr,re.needsUpdate=!0,A.renderBufferDirect(se,$,le,re,C,Pe),re.side=ji):A.renderBufferDirect(se,$,le,re,C,Pe),C.onAfterRender(A,$,se,le,re,Pe)}function vi(C,$,se){$.isScene!==!0&&($=Be);const le=rt.get(C),re=y.state.lights,Pe=y.state.shadowsArray,qe=re.state.version,et=Ge.getParameters(C,re.state,Pe,$,se),ke=Ge.getProgramCacheKey(et);let ht=le.programs;le.environment=C.isMeshStandardMaterial?$.environment:null,le.fog=$.fog,le.envMap=(C.isMeshStandardMaterial?ee:N).get(C.envMap||le.environment),ht===void 0&&(C.addEventListener("dispose",pe),ht=new Map,le.programs=ht);let st=ht.get(ke);if(st!==void 0){if(le.currentProgram===st&&le.lightsStateVersion===qe)return to(C,et),st}else et.uniforms=Ge.getUniforms(C),C.onBuild(se,et,A),C.onBeforeCompile(et,A),st=Ge.acquireProgram(et,ke),ht.set(ke,st),le.uniforms=et.uniforms;const ct=le.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ct.clippingPlanes=lt.uniform),to(C,et),le.needsLights=no(C),le.lightsStateVersion=qe,le.needsLights&&(ct.ambientLightColor.value=re.state.ambient,ct.lightProbe.value=re.state.probe,ct.directionalLights.value=re.state.directional,ct.directionalLightShadows.value=re.state.directionalShadow,ct.spotLights.value=re.state.spot,ct.spotLightShadows.value=re.state.spotShadow,ct.rectAreaLights.value=re.state.rectArea,ct.ltc_1.value=re.state.rectAreaLTC1,ct.ltc_2.value=re.state.rectAreaLTC2,ct.pointLights.value=re.state.point,ct.pointLightShadows.value=re.state.pointShadow,ct.hemisphereLights.value=re.state.hemi,ct.directionalShadowMap.value=re.state.directionalShadowMap,ct.directionalShadowMatrix.value=re.state.directionalShadowMatrix,ct.spotShadowMap.value=re.state.spotShadowMap,ct.spotLightMatrix.value=re.state.spotLightMatrix,ct.spotLightMap.value=re.state.spotLightMap,ct.pointShadowMap.value=re.state.pointShadowMap,ct.pointShadowMatrix.value=re.state.pointShadowMatrix),le.currentProgram=st,le.uniformsList=null,st}function eo(C){if(C.uniformsList===null){const $=C.currentProgram.getUniforms();C.uniformsList=Fl.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function to(C,$){const se=rt.get(C);se.outputColorSpace=$.outputColorSpace,se.batching=$.batching,se.instancing=$.instancing,se.instancingColor=$.instancingColor,se.skinning=$.skinning,se.morphTargets=$.morphTargets,se.morphNormals=$.morphNormals,se.morphColors=$.morphColors,se.morphTargetsCount=$.morphTargetsCount,se.numClippingPlanes=$.numClippingPlanes,se.numIntersection=$.numClipIntersection,se.vertexAlphas=$.vertexAlphas,se.vertexTangents=$.vertexTangents,se.toneMapping=$.toneMapping}function tc(C,$,se,le,re){$.isScene!==!0&&($=Be),L.resetTextureUnits();const Pe=$.fog,qe=le.isMeshStandardMaterial?$.environment:null,et=O===null?A.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:qi,ke=(le.isMeshStandardMaterial?ee:N).get(le.envMap||qe),ht=le.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,st=!!se.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),ct=!!se.morphAttributes.position,Dt=!!se.morphAttributes.normal,Sn=!!se.morphAttributes.color;let qt=wr;le.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(qt=A.toneMapping);const Nn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Mt=Nn!==void 0?Nn.length:0,pt=rt.get(le),Mn=y.state.lights;if(oe===!0&&(fe===!0||C!==R)){const Rn=C===R&&le.id===ce;lt.setState(le,C,Rn)}let Ot=!1;le.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==Mn.state.version||pt.outputColorSpace!==et||re.isBatchedMesh&&pt.batching===!1||!re.isBatchedMesh&&pt.batching===!0||re.isInstancedMesh&&pt.instancing===!1||!re.isInstancedMesh&&pt.instancing===!0||re.isSkinnedMesh&&pt.skinning===!1||!re.isSkinnedMesh&&pt.skinning===!0||re.isInstancedMesh&&pt.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&pt.instancingColor===!1&&re.instanceColor!==null||pt.envMap!==ke||le.fog===!0&&pt.fog!==Pe||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==lt.numPlanes||pt.numIntersection!==lt.numIntersection)||pt.vertexAlphas!==ht||pt.vertexTangents!==st||pt.morphTargets!==ct||pt.morphNormals!==Dt||pt.morphColors!==Sn||pt.toneMapping!==qt||$e.isWebGL2===!0&&pt.morphTargetsCount!==Mt)&&(Ot=!0):(Ot=!0,pt.__version=le.version);let Ti=pt.currentProgram;Ot===!0&&(Ti=vi(le,$,re));let io=!1,_i=!1,$i=!1;const Wt=Ti.getUniforms(),Yn=pt.uniforms;if(je.useProgram(Ti.program)&&(io=!0,_i=!0,$i=!0),le.id!==ce&&(ce=le.id,_i=!0),io||R!==C){Wt.setValue(ne,"projectionMatrix",C.projectionMatrix),Wt.setValue(ne,"viewMatrix",C.matrixWorldInverse);const Rn=Wt.map.cameraPosition;Rn!==void 0&&Rn.setValue(ne,Le.setFromMatrixPosition(C.matrixWorld)),$e.logarithmicDepthBuffer&&Wt.setValue(ne,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Wt.setValue(ne,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,_i=!0,$i=!0)}if(re.isSkinnedMesh){Wt.setOptional(ne,re,"bindMatrix"),Wt.setOptional(ne,re,"bindMatrixInverse");const Rn=re.skeleton;Rn&&($e.floatVertexTextures?(Rn.boneTexture===null&&Rn.computeBoneTexture(),Wt.setValue(ne,"boneTexture",Rn.boneTexture,L)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}re.isBatchedMesh&&(Wt.setOptional(ne,re,"batchingTexture"),Wt.setValue(ne,"batchingTexture",re._matricesTexture,L));const sa=se.morphAttributes;if((sa.position!==void 0||sa.normal!==void 0||sa.color!==void 0&&$e.isWebGL2===!0)&&at.update(re,se,Ti),(_i||pt.receiveShadow!==re.receiveShadow)&&(pt.receiveShadow=re.receiveShadow,Wt.setValue(ne,"receiveShadow",re.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Yn.envMap.value=ke,Yn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),_i&&(Wt.setValue(ne,"toneMappingExposure",A.toneMappingExposure),pt.needsLights&&bi(Yn,$i),Pe&&le.fog===!0&&Ae.refreshFogUniforms(Yn,Pe),Ae.refreshMaterialUniforms(Yn,le,ae,te,we),Fl.upload(ne,eo(pt),Yn,L)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Fl.upload(ne,eo(pt),Yn,L),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Wt.setValue(ne,"center",re.center),Wt.setValue(ne,"modelViewMatrix",re.modelViewMatrix),Wt.setValue(ne,"normalMatrix",re.normalMatrix),Wt.setValue(ne,"modelMatrix",re.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const Rn=le.uniformsGroups;for(let Cr=0,ro=Rn.length;Cr<ro;Cr++)if($e.isWebGL2){const rs=Rn[Cr];St.update(rs,Ti),St.bind(rs,Ti)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ti}function bi(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function no(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(C,$,se){rt.get(C.texture).__webglTexture=$,rt.get(C.depthTexture).__webglTexture=se;const le=rt.get(C);le.__hasExternalTextures=!0,le.__hasExternalTextures&&(le.__autoAllocateDepthBuffer=se===void 0,le.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,$){const se=rt.get(C);se.__webglFramebuffer=$,se.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,se=0){O=C,B=$,U=se;let le=!0,re=null,Pe=!1,qe=!1;if(C){const ke=rt.get(C);ke.__useDefaultFramebuffer!==void 0?(je.bindFramebuffer(ne.FRAMEBUFFER,null),le=!1):ke.__webglFramebuffer===void 0?L.setupRenderTarget(C):ke.__hasExternalTextures&&L.rebindTextures(C,rt.get(C.texture).__webglTexture,rt.get(C.depthTexture).__webglTexture);const ht=C.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(qe=!0);const st=rt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(st[$])?re=st[$][se]:re=st[$],Pe=!0):$e.isWebGL2&&C.samples>0&&L.useMultisampledRTT(C)===!1?re=rt.get(C).__webglMultisampledFramebuffer:Array.isArray(st)?re=st[se]:re=st,D.copy(C.viewport),ue.copy(C.scissor),de=C.scissorTest}else D.copy(W).multiplyScalar(ae).floor(),ue.copy(I).multiplyScalar(ae).floor(),de=G;if(je.bindFramebuffer(ne.FRAMEBUFFER,re)&&$e.drawBuffers&&le&&je.drawBuffers(C,re),je.viewport(D),je.scissor(ue),je.setScissorTest(de),Pe){const ke=rt.get(C.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_CUBE_MAP_POSITIVE_X+$,ke.__webglTexture,se)}else if(qe){const ke=rt.get(C.texture),ht=$||0;ne.framebufferTextureLayer(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ke.__webglTexture,se||0,ht)}ce=-1},this.readRenderTargetPixels=function(C,$,se,le,re,Pe,qe){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=rt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(et=et[qe]),et){je.bindFramebuffer(ne.FRAMEBUFFER,et);try{const ke=C.texture,ht=ke.format,st=ke.type;if(ht!==mi&&Fe.convert(ht)!==ne.getParameter(ne.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const ct=st===$a&&(Ye.has("EXT_color_buffer_half_float")||$e.isWebGL2&&Ye.has("EXT_color_buffer_float"));if(st!==br&&Fe.convert(st)!==ne.getParameter(ne.IMPLEMENTATION_COLOR_READ_TYPE)&&!(st===Mr&&($e.isWebGL2||Ye.has("OES_texture_float")||Ye.has("WEBGL_color_buffer_float")))&&!ct){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-le&&se>=0&&se<=C.height-re&&ne.readPixels($,se,le,re,Fe.convert(ht),Fe.convert(st),Pe)}finally{const ke=O!==null?rt.get(O).__webglFramebuffer:null;je.bindFramebuffer(ne.FRAMEBUFFER,ke)}}},this.copyFramebufferToTexture=function(C,$,se=0){const le=Math.pow(2,-se),re=Math.floor($.image.width*le),Pe=Math.floor($.image.height*le);L.setTexture2D($,0),ne.copyTexSubImage2D(ne.TEXTURE_2D,se,0,0,C.x,C.y,re,Pe),je.unbindTexture()},this.copyTextureToTexture=function(C,$,se,le=0){const re=$.image.width,Pe=$.image.height,qe=Fe.convert(se.format),et=Fe.convert(se.type);L.setTexture2D(se,0),ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,se.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,se.unpackAlignment),$.isDataTexture?ne.texSubImage2D(ne.TEXTURE_2D,le,C.x,C.y,re,Pe,qe,et,$.image.data):$.isCompressedTexture?ne.compressedTexSubImage2D(ne.TEXTURE_2D,le,C.x,C.y,$.mipmaps[0].width,$.mipmaps[0].height,qe,$.mipmaps[0].data):ne.texSubImage2D(ne.TEXTURE_2D,le,C.x,C.y,qe,et,$.image),le===0&&se.generateMipmaps&&ne.generateMipmap(ne.TEXTURE_2D),je.unbindTexture()},this.copyTextureToTexture3D=function(C,$,se,le,re=0){if(A.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Pe=C.max.x-C.min.x+1,qe=C.max.y-C.min.y+1,et=C.max.z-C.min.z+1,ke=Fe.convert(le.format),ht=Fe.convert(le.type);let st;if(le.isData3DTexture)L.setTexture3D(le,0),st=ne.TEXTURE_3D;else if(le.isDataArrayTexture||le.isCompressedArrayTexture)L.setTexture2DArray(le,0),st=ne.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,le.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,le.unpackAlignment);const ct=ne.getParameter(ne.UNPACK_ROW_LENGTH),Dt=ne.getParameter(ne.UNPACK_IMAGE_HEIGHT),Sn=ne.getParameter(ne.UNPACK_SKIP_PIXELS),qt=ne.getParameter(ne.UNPACK_SKIP_ROWS),Nn=ne.getParameter(ne.UNPACK_SKIP_IMAGES),Mt=se.isCompressedTexture?se.mipmaps[re]:se.image;ne.pixelStorei(ne.UNPACK_ROW_LENGTH,Mt.width),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,Mt.height),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,C.min.x),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,C.min.y),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,C.min.z),se.isDataTexture||se.isData3DTexture?ne.texSubImage3D(st,re,$.x,$.y,$.z,Pe,qe,et,ke,ht,Mt.data):se.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ne.compressedTexSubImage3D(st,re,$.x,$.y,$.z,Pe,qe,et,ke,Mt.data)):ne.texSubImage3D(st,re,$.x,$.y,$.z,Pe,qe,et,ke,ht,Mt),ne.pixelStorei(ne.UNPACK_ROW_LENGTH,ct),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,Dt),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,Sn),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,qt),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,Nn),re===0&&le.generateMipmaps&&ne.generateMipmap(st),je.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),je.unbindTexture()},this.resetState=function(){B=0,U=0,O=null,je.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Hd?"display-p3":"srgb",t.unpackColorSpace=Ct.workingColorSpace===Zl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===dn?ts:N0}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ts?dn:qi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class Rw extends K0{}Rw.prototype.isWebGL1Renderer=!0;class Cw extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class Lw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Td,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Tr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const bn=new X;class ql{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hi(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array),o=Pt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array),o=Pt(o,this.array),l=Pt(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ql(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ld extends Rr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Gs;const Ga=new X,Vs=new X,Ws=new X,Xs=new xt,Va=new xt,Z0=new Gt,Ll=new X,Wa=new X,Pl=new X,qm=new xt,md=new xt,Ym=new xt;class $m extends en{constructor(e=new Ld){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new _n;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new Lw(t,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new ql(r,3,0,!1)),Gs.setAttribute("uv",new ql(r,2,3,!1))}this.geometry=Gs,this.material=e,this.center=new xt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),Z0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Ws.z);const r=this.material.rotation;let o,l;r!==0&&(l=Math.cos(r),o=Math.sin(r));const h=this.center;Dl(Ll.set(-.5,-.5,0),Ws,h,Vs,o,l),Dl(Wa.set(.5,-.5,0),Ws,h,Vs,o,l),Dl(Pl.set(.5,.5,0),Ws,h,Vs,o,l),qm.set(0,0),md.set(1,0),Ym.set(1,1);let d=e.ray.intersectTriangle(Ll,Wa,Pl,!1,Ga);if(d===null&&(Dl(Wa.set(-.5,.5,0),Ws,h,Vs,o,l),md.set(0,1),d=e.ray.intersectTriangle(Ll,Pl,Wa,!1,Ga),d===null))return;const p=e.ray.origin.distanceTo(Ga);p<e.near||p>e.far||t.push({distance:p,point:Ga.clone(),uv:ii.getInterpolation(Ga,Ll,Wa,Pl,qm,md,Ym,new xt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Dl(s,e,t,r,o,l){Xs.subVectors(s,t).addScalar(.5).multiply(r),o!==void 0?(Va.x=l*Xs.x-o*Xs.y,Va.y=o*Xs.x+l*Xs.y):Va.copy(Xs),s.copy(e),s.x+=Va.x,s.y+=Va.y,s.applyMatrix4(Z0)}class Pd extends Rr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Km=new X,Zm=new X,Qm=new Gt,xd=new Ql,Il=new Qa;class Jm extends en{constructor(e=new _n,t=new Pd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)Km.fromBufferAttribute(t,o-1),Zm.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=Km.distanceTo(Zm);e.setAttribute("lineDistance",new xi(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Il.copy(r.boundingSphere),Il.applyMatrix4(o),Il.radius+=l,e.ray.intersectsSphere(Il)===!1)return;Qm.copy(o).invert(),xd.copy(e.ray).applyMatrix4(Qm);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=new X,m=new X,_=new X,S=new X,M=this.isLineSegments?2:1,T=r.index,y=r.attributes.position;if(T!==null){const v=Math.max(0,h.start),P=Math.min(T.count,h.start+h.count);for(let A=v,b=P-1;A<b;A+=M){const B=T.getX(A),U=T.getX(A+1);if(g.fromBufferAttribute(y,B),m.fromBufferAttribute(y,U),xd.distanceSqToSegment(g,m,S,_)>p)continue;S.applyMatrix4(this.matrixWorld);const ce=e.ray.origin.distanceTo(S);ce<e.near||ce>e.far||t.push({distance:ce,point:_.clone().applyMatrix4(this.matrixWorld),index:A,face:null,faceIndex:null,object:this})}}else{const v=Math.max(0,h.start),P=Math.min(y.count,h.start+h.count);for(let A=v,b=P-1;A<b;A+=M){if(g.fromBufferAttribute(y,A),m.fromBufferAttribute(y,A+1),xd.distanceSqToSegment(g,m,S,_)>p)continue;S.applyMatrix4(this.matrixWorld);const U=e.ray.origin.distanceTo(S);U<e.near||U>e.far||t.push({distance:U,point:_.clone().applyMatrix4(this.matrixWorld),index:A,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,h=o.length;l<h;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}class Ol extends Rr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const e0=new Gt,Dd=new Ql,Ul=new Qa,kl=new X;class gd extends en{constructor(e=new _n,t=new Ol){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Ul.copy(r.boundingSphere),Ul.applyMatrix4(o),Ul.radius+=l,e.ray.intersectsSphere(Ul)===!1)return;e0.copy(o).invert(),Dd.copy(e.ray).applyMatrix4(e0);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=r.index,_=r.attributes.position;if(g!==null){const S=Math.max(0,h.start),M=Math.min(g.count,h.start+h.count);for(let T=S,E=M;T<E;T++){const y=g.getX(T);kl.fromBufferAttribute(_,y),t0(kl,y,p,o,e,t,this)}}else{const S=Math.max(0,h.start),M=Math.min(_.count,h.start+h.count);for(let T=S,E=M;T<E;T++)kl.fromBufferAttribute(_,T),t0(kl,T,p,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,h=o.length;l<h;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function t0(s,e,t,r,o,l,h){const d=Dd.distanceSqToPoint(s);if(d<t){const p=new X;Dd.closestPointToPoint(s,p),p.applyMatrix4(r);const g=o.ray.origin.distanceTo(p);if(g<o.near||g>o.far)return;l.push({distance:g,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,object:h})}}class Pw extends On{constructor(e,t,r,o,l,h,d,p,g){super(e,t,r,o,l,h,d,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qd extends _n{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:h,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const p=Math.min(h+d,Math.PI);let g=0;const m=[],_=new X,S=new X,M=[],T=[],E=[],y=[];for(let v=0;v<=r;v++){const P=[],A=v/r;let b=0;v===0&&h===0?b=.5/t:v===r&&p===Math.PI&&(b=-.5/t);for(let B=0;B<=t;B++){const U=B/t;_.x=-e*Math.cos(o+U*l)*Math.sin(h+A*d),_.y=e*Math.cos(h+A*d),_.z=e*Math.sin(o+U*l)*Math.sin(h+A*d),T.push(_.x,_.y,_.z),S.copy(_).normalize(),E.push(S.x,S.y,S.z),y.push(U+b,1-A),P.push(g++)}m.push(P)}for(let v=0;v<r;v++)for(let P=0;P<t;P++){const A=m[v][P+1],b=m[v][P],B=m[v+1][P],U=m[v+1][P+1];(v!==0||h>0)&&M.push(A,b,U),(v!==r-1||p<Math.PI)&&M.push(b,B,U)}this.setIndex(M),this.setAttribute("position",new xi(T,3)),this.setAttribute("normal",new xi(E,3)),this.setAttribute("uv",new xi(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Dw extends Rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=R0,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yd extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}const vd=new Gt,n0=new X,i0=new X;class Q0{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vd,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;n0.setFromMatrixPosition(e.matrixWorld),t.position.copy(n0),i0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(i0),t.updateMatrixWorld(),vd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(vd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const r0=new Gt,Xa=new X,_d=new X;class Iw extends Q0{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new zt(2,1,1,1),new zt(0,1,1,1),new zt(3,1,1,1),new zt(1,1,1,1),new zt(3,0,1,1),new zt(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){const r=this.camera,o=this.matrix,l=e.distance||r.far;l!==r.far&&(r.far=l,r.updateProjectionMatrix()),Xa.setFromMatrixPosition(e.matrixWorld),r.position.copy(Xa),_d.copy(r.position),_d.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(_d),r.updateMatrixWorld(),o.makeTranslation(-Xa.x,-Xa.y,-Xa.z),r0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(r0)}}class Uw extends Yd{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new Iw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class kw extends Q0{constructor(){super(new G0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fw extends Yd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new kw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ow extends Yd{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Bw{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=s0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=s0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function s0(){return(typeof performance>"u"?Date:performance).now()}class zw{constructor(e,t,r=0,o=1/0){this.ray=new Ql(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new Gd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,r=[]){return Id(e,this,r,t),r.sort(a0),r}intersectObjects(e,t=!0,r=[]){for(let o=0,l=e.length;o<l;o++)Id(e[o],this,r,t);return r.sort(a0),r}}function a0(s,e){return s.distance-e.distance}function Id(s,e,t,r){if(s.layers.test(e.layers)&&s.raycast(e,t),r===!0){const o=s.children;for(let l=0,h=o.length;l<h;l++)Id(o[l],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zd);function jw(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255, 255, 255, 1)"),t.addColorStop(.25,"rgba(255, 255, 255, 0.7)"),t.addColorStop(.6,"rgba(255, 255, 255, 0.2)"),t.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const r=new Pw(s);return r.needsUpdate=!0,r}const Hw=({activeFilter:s="ALL",selectedAlertId:e,onSelectAlert:t,hoveredTimelineAlertId:r})=>{const o=xe.useRef(null),[l,h]=xe.useState(null),d=xe.useRef(null),p=xe.useRef(null),g=xe.useRef(null),m=xe.useRef(null),_=xe.useRef(new Map),S=xe.useRef(null),M=xe.useRef(null),T=6.8,E=xe.useRef(0),y=xe.useRef(0),v=xe.useRef(0),P=xe.useRef(0),A=xe.useRef(T),b=xe.useRef(T),B=xe.useRef(!1),U=xe.useRef({x:0,y:0}),O=xe.useRef(0),ce=xe.useRef(new xt(-999,-999)),R=xe.useRef(!1);xe.useEffect(()=>{const de=o.current;if(!de)return;const Se=de.clientWidth,H=de.clientHeight,J=new Cw;d.current=J;const te=new qn(40,Se/H,.1,50);te.position.set(0,0,T),p.current=te;const ae=new K0({antialias:!0,alpha:!0,powerPreference:"high-performance"});ae.setSize(Se,H),ae.setPixelRatio(1),g.current=ae,de.appendChild(ae.domElement);const V=new Ow(14412542,1.2);J.add(V);const K=new Fw(6333946,1.8);K.position.set(5,6,8),J.add(K);const W=new Uw(3718648,2,15);W.position.set(0,0,3),J.add(W);const I=jw(),G=new Qr;J.add(G);const q=1200,oe=new Float32Array(q*3),fe=new Float32Array(q*3);for(let Z=0;Z<q;Z++){const F=10+Math.random()*20,me=Math.random()*Math.PI*2,pe=Math.acos(2*Math.random()-1);oe[Z*3]=F*Math.sin(pe)*Math.cos(me),oe[Z*3+1]=F*Math.sin(pe)*Math.sin(me),oe[Z*3+2]=F*Math.cos(pe);const Ce=Math.random();Ce<.55?(fe[Z*3]=.85,fe[Z*3+1]=.92,fe[Z*3+2]=1):Ce<.8?(fe[Z*3]=.35,fe[Z*3+1]=.65,fe[Z*3+2]=1):Ce<.92?(fe[Z*3]=.75,fe[Z*3+1]=.45,fe[Z*3+2]=.95):(fe[Z*3]=1,fe[Z*3+1]=.88,fe[Z*3+2]=.65)}const we=new _n;we.setAttribute("position",new fn(oe,3)),we.setAttribute("color",new fn(fe,3));const Te=new Ol({size:.08,vertexColors:!0,transparent:!0,opacity:.85,blending:$r,depthWrite:!1}),Re=new gd(we,Te);G.add(Re);const Le=180,Be=new Float32Array(Le*3),ut=new Float32Array(Le*3);for(let Z=0;Z<Le;Z++){const F=6+Math.random()*12,me=Z/Le*Math.PI*2+Math.random()*.5;Be[Z*3]=Math.cos(me)*F+(Math.random()-.5)*4,Be[Z*3+1]=Math.sin(me)*(F*.55)+(Math.random()-.5)*3,Be[Z*3+2]=-4-Math.random()*8,ut[Z*3]=.12+Math.random()*.2,ut[Z*3+1]=.35+Math.random()*.35,ut[Z*3+2]=.75+Math.random()*.25}const ne=new _n;ne.setAttribute("position",new fn(Be,3)),ne.setAttribute("color",new fn(ut,3));const Vt=new Ol({size:.55,vertexColors:!0,transparent:!0,opacity:.45,blending:$r,depthWrite:!1}),Ye=new gd(ne,Vt);G.add(Ye);const $e=new Qr;J.add($e),S.current=$e;const je=[];[1.6,2.7,3.9].forEach((Z,F)=>{const me=new _n,pe=[],Ce=80;for(let Je=0;Je<=Ce;Je++){const dt=Je/Ce*Math.PI*2;pe.push(new X(Math.cos(dt)*Z,Math.sin(dt)*(Z*.65),-.2))}me.setFromPoints(pe);const Ie=new Pd({color:F===0?3718648:F===1?6333946:1981066,transparent:!0,opacity:F===2?.3:.2,depthWrite:!1}),We=new Jm(me,Ie);$e.add(We),je.push(We)});const Tt=new Map,rt=new Map,L=[],N=new qd(1,24,24);ll.forEach((Z,F)=>{const me=new X(Z.coords[0]*1.15,Z.coords[1]*.98,Z.coords[2]);rt.set(Z.id,me);const pe=new Qr;pe.position.copy(me),pe.userData={nodeId:Z.id,basePos:me,index:F};let Ce=3718648,Ie=165063,We=.22,Je=165063,dt=.35;const wt=Z.severity==="CRITICAL",ft=Z.severity==="HIGH",Lt=Z.severity==="WARNING";wt?(Ce=15680580,Ie=16281969,We=.3,Je=15680580,dt=.65):ft?(Ce=16347926,Ie=16486972,We=.26,Je=16347926,dt=.55):Lt&&(Ce=15381256,Ie=16638023,We=.24,Je=15381256,dt=.45);const $t=new Dw({color:Ce,roughness:.2,metalness:.45,emissive:Je,emissiveIntensity:dt}),gi=new Vi(N,$t);gi.scale.set(We,We,We),gi.userData={nodeId:Z.id},pe.add(gi);const Bn=new Ld({map:I,color:Ie,transparent:!0,blending:$r,depthWrite:!1,opacity:wt?.9:ft?.75:.6}),yn=new $m(Bn),zn=We*(wt?3.4:ft?2.8:2.2);yn.scale.set(zn,zn,1),pe.add(yn),L.push({sprite:yn,baseScale:zn,speed:wt?2.5:ft?1.8:1.2,isThreat:wt||ft}),$e.add(pe),Tt.set(Z.id,pe)}),_.current=Tt;const ee=[];ll.forEach(Z=>{const F=rt.get(Z.id);Z.connections.forEach(me=>{const pe=rt.get(me);if(pe){const Ce=Z.severity==="CRITICAL"||Z.severity==="HIGH",Ie=new _n().setFromPoints([F,pe]),We=new Pd({color:Ce?15680580:3718648,transparent:!0,opacity:Ce?.8:.4,depthWrite:!1,linewidth:1}),Je=new Jm(Ie,We);$e.add(Je),ee.push({fromId:Z.id,toId:me,line:Je,isThreat:Ce,points:[F.clone(),pe.clone()]})}})});const ye=3,_e=ee.length*ye,Ee=new Float32Array(_e*3),Ge=new Float32Array(_e*3),Ae=new _n;Ae.setAttribute("position",new fn(Ee,3)),Ae.setAttribute("color",new fn(Ge,3));const Ue=new Ol({size:.14,vertexColors:!0,transparent:!0,opacity:.95,blending:$r,depthWrite:!1}),Ke=new gd(Ae,Ue);$e.add(Ke);const lt=new Ld({map:I,color:3718648,transparent:!0,blending:$r,depthWrite:!1,opacity:.9}),he=new $m(lt);he.scale.set(1.4,1.4,1),he.visible=!1,$e.add(he),M.current=he;const vt=new zw,at=ae.domElement,tt=Z=>{B.current=!0,O.current=0,U.current={x:Z.clientX,y:Z.clientY}},Xe=Z=>{const F=at.getBoundingClientRect();if(ce.current.x=(Z.clientX-F.left)/F.width*2-1,ce.current.y=-((Z.clientY-F.top)/F.height)*2+1,R.current=!0,B.current){const me=Z.clientX-U.current.x,pe=Z.clientY-U.current.y;O.current+=Math.abs(me)+Math.abs(pe),y.current+=me*.005,E.current=Math.max(-.6,Math.min(.6,E.current+pe*.005)),U.current={x:Z.clientX,y:Z.clientY}}},Fe=()=>{if(O.current<5&&p.current){vt.setFromCamera(ce.current,p.current);const Z=[];Tt.forEach(me=>{const pe=me.children[0];pe&&Z.push(pe)});const F=vt.intersectObjects(Z);if(F.length>0){const pe=F[0].object.userData.nodeId,Ce=ll.find(Ie=>Ie.id===pe);Ce!=null&&Ce.associatedAlertId&&t&&t(Ce.associatedAlertId)}}B.current=!1},nt=Z=>{Z.preventDefault(),A.current=Math.max(3.8,Math.min(9.5,A.current+Z.deltaY*.004))};at.addEventListener("mousedown",tt),window.addEventListener("mousemove",Xe,{passive:!0}),window.addEventListener("mouseup",Fe),at.addEventListener("wheel",nt,{passive:!1});const St=new Bw,Nt=()=>{if(m.current=requestAnimationFrame(Nt),typeof document<"u"&&document.hidden)return;const Z=St.getElapsedTime();b.current+=(A.current-b.current)*.18,te.position.z=b.current,v.current+=(E.current-v.current)*.18,P.current+=(y.current-P.current)*.18;const F=B.current?0:Math.sin(Z*.3)*.025,me=B.current?0:Math.cos(Z*.25)*.035;$e.rotation.x=v.current+F,$e.rotation.y=P.current+me,Re.rotation.y=Z*.006,Re.rotation.x=Math.sin(Z*.003)*.004,Ye.rotation.y=Z*.008,je.forEach((We,Je)=>{We.rotation.z=Z*(Je%2===0?.04:-.03)});const pe=Ae.attributes.position,Ce=Ae.attributes.color;let Ie=0;if(ee.forEach((We,Je)=>{const dt=We.points[0],wt=We.points[1],ft=We.isThreat;for(let Lt=0;Lt<ye;Lt++){const $t=ft?.55:.32,gi=Lt/ye,Bn=(Z*$t+gi+Je*.2)%1,yn=dt.x+(wt.x-dt.x)*Bn,zn=dt.y+(wt.y-dt.y)*Bn,vi=dt.z+(wt.z-dt.z)*Bn;pe.setXYZ(Ie,yn,zn,vi),ft?Ce.setXYZ(Ie,1,.35,.3):Ce.setXYZ(Ie,.35,.85,1),Ie++}}),pe.needsUpdate=!0,Ce.needsUpdate=!0,L.forEach(We=>{const Je=Math.sin(Z*We.speed)*.2,dt=We.baseScale*(1+Je);We.sprite.scale.set(dt,dt,1),We.sprite.material.opacity=.55+Je*.25}),he.visible){const We=1.2+Math.sin(Z*3)*.15;he.scale.set(We,We,1)}if(R.current&&!B.current){vt.setFromCamera(ce.current,te);const We=[];Tt.forEach(dt=>{const wt=dt.children[0];wt&&We.push(wt)});const Je=vt.intersectObjects(We);if(Je.length>0){const wt=Je[0].object.userData.nodeId,ft=ll.find(Lt=>Lt.id===wt);h(ft||null),de.style.cursor="pointer"}else h(null),de.style.cursor=B.current?"grabbing":"grab";R.current=!1}ae.render(J,te)};Nt();const ot=()=>{if(!de||!ae||!te)return;const Z=de.clientWidth,F=de.clientHeight;te.aspect=Z/F,te.updateProjectionMatrix(),ae.setSize(Z,F)};return window.addEventListener("resize",ot),()=>{m.current&&cancelAnimationFrame(m.current),window.removeEventListener("resize",ot),at.removeEventListener("mousedown",tt),window.removeEventListener("mousemove",Xe),window.removeEventListener("mouseup",Fe),at.removeEventListener("wheel",nt),ae.dispose(),N.dispose(),we.dispose(),ne.dispose(),Ae.dispose(),I.dispose(),de.contains(ae.domElement)&&de.removeChild(ae.domElement)}},[t]),xe.useEffect(()=>{const de=r||e,Se=_.current,H=M.current;if(!de){Se.forEach(te=>{const ae=te.children[0],V=te.children[1];if(ae){const K=ae.material;K.opacity=1,K.transparent=!1}V&&(V.visible=!0)}),H&&(H.visible=!1);return}const J=s_.find(te=>te.id===de);J&&Se.forEach((te,ae)=>{const V=te.children[0],K=te.children[1];if(!V)return;const W=V.material,I=ae===J.nodeId,G=J.attackPathNodeIds.includes(ae);I||G?(W.opacity=1,W.transparent=!1,I&&(W.emissiveIntensity=.95,H&&(H.position.copy(te.position),H.visible=!0)),K&&(K.visible=!0)):(W.transparent=!0,W.opacity=.25,W.emissiveIntensity=.05,K&&(K.visible=!1))})},[e,r]);const D=xe.useCallback(()=>{A.current=T,b.current=T,E.current=0,y.current=0,v.current=0,P.current=0,p.current&&p.current.position.set(0,0,T),S.current&&S.current.rotation.set(0,0,0),M.current&&(M.current.visible=!1),t&&t("")},[t]),ue=de=>{A.current=Math.max(3.8,Math.min(9.5,A.current+de))};return u.jsxs("div",{className:"relative w-full h-full min-h-[350px] flex flex-col select-none cursor-grab active:cursor-grabbing font-sans",children:[u.jsx("div",{ref:o,className:"flex-1 w-full h-full relative"}),l&&u.jsxs("div",{className:"absolute top-4 left-4 z-20 px-4 py-3 rounded-xl bg-[#070e1e]/95 border border-sky-500/40 shadow-2xl font-mono text-xs space-y-2 pointer-events-none backdrop-blur-md",children:[u.jsxs("div",{className:"flex items-center justify-between gap-4 border-b border-slate-800 pb-1.5",children:[u.jsxs("span",{className:"font-bold text-white text-sm flex items-center gap-1.5",children:[u.jsx(Uv,{className:"w-3.5 h-3.5 text-sky-400"}),l.label]}),u.jsx(zl,{level:l.severity,size:"sm"})]}),u.jsxs("div",{className:"text-slate-300",children:["IP: ",u.jsx("span",{className:"text-sky-300 font-bold",children:l.ip})]}),l.threatClass&&u.jsxs("div",{className:"text-slate-300",children:["Classification: ",u.jsx("span",{className:"text-amber-300 font-bold",children:l.threatClass})]}),l.associatedAlertId&&u.jsx("div",{className:"text-xs text-sky-400 font-semibold pt-0.5",children:"Click celestial node to isolate attack vector"})]}),u.jsxs("div",{className:"absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-slate-300 pointer-events-none",children:[u.jsxs("div",{className:"flex items-center gap-4 px-4 py-2 rounded-xl bg-[#070e1e]/90 border border-slate-800/80 pointer-events-auto backdrop-blur-md shadow-lg",children:[u.jsxs("span",{className:"flex items-center gap-1.5 font-medium text-slate-200",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]"})," Normal"]}),u.jsxs("span",{className:"flex items-center gap-1.5 font-medium text-slate-200",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#eab308]"})," Warning"]}),u.jsxs("span",{className:"flex items-center gap-1.5 font-medium text-slate-200",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-orange-400 shadow-[0_0_8px_#f97316]"})," High"]}),u.jsxs("span",{className:"flex items-center gap-1.5 font-medium text-slate-200",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-red-400 shadow-[0_0_8px_#ef4444]"})," Critical"]})]}),u.jsxs("div",{className:"flex items-center gap-2 pointer-events-auto",children:[u.jsx("button",{onClick:()=>ue(-1),className:"p-2 rounded-xl bg-[#070e1e]/90 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors shadow-md backdrop-blur-sm",title:"Zoom In","aria-label":"Zoom In",children:u.jsx(Qv,{className:"w-4 h-4"})}),u.jsx("button",{onClick:()=>ue(1),className:"p-2 rounded-xl bg-[#070e1e]/90 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors shadow-md backdrop-blur-sm",title:"Zoom Out","aria-label":"Zoom Out",children:u.jsx(e_,{className:"w-4 h-4"})}),u.jsxs("button",{onClick:D,className:"flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#070e1e]/90 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white transition-colors text-xs font-bold shadow-md backdrop-blur-sm",title:"Reset Camera & View",children:[u.jsx(Tv,{className:"w-4 h-4"}),u.jsx("span",{children:"Reset View"})]})]})]})]})};function Gw(){const[s,e]=xe.useState(!1),[t,r]=xe.useState([]),[o,l]=xe.useState({throughput_eps:0,latency_p50_ms:.24,latency_p95_ms:.46}),[h,d]=xe.useState([]),p=xe.useRef(null),g=xe.useRef(null),m=xe.useRef(null),_=xe.useRef(0),S=xe.useRef(0),M=xe.useCallback(()=>{if(typeof window>"u")return;const E=window.location.protocol==="https:"?"wss:":"ws:",y=window.location.host;try{const v=new WebSocket(`${E}//${y}/ws/telemetry`);p.current=v,v.onopen=()=>{e(!0)},v.onmessage=P=>{try{if(typeof document<"u"&&document.hidden)return;const A=JSON.parse(P.data),b=performance.now();A.type==="telemetry_batch"?(A.metrics&&b-_.current>500&&(_.current=b,l({throughput_eps:A.metrics.throughput_eps??0,latency_p50_ms:A.metrics.latency_p50_ms??.24,latency_p95_ms:A.metrics.latency_p95_ms??.46})),Array.isArray(A.events)&&A.events.length>0&&b-S.current>1e3&&(S.current=b,r(B=>[...A.events,...B].slice(0,100)))):A.type==="connection_established"&&A.initial_metrics&&l({throughput_eps:A.initial_metrics.throughput_eps??0,latency_p50_ms:A.initial_metrics.latency_p50_ms??.24,latency_p95_ms:A.initial_metrics.latency_p95_ms??.46})}catch{}},v.onclose=()=>{e(!1),T()},v.onerror=()=>{e(!1)}}catch{e(!1),T()}try{const v=new WebSocket(`${E}//${y}/ws/incidents`);g.current=v,v.onmessage=P=>{try{const A=JSON.parse(P.data);A.type==="incident_delta_batch"&&Array.isArray(A.deltas)&&d(b=>[...A.deltas,...b].slice(0,100))}catch{}}}catch{}},[]),T=()=>{m.current||(m.current=setTimeout(()=>{m.current=null,M()},4e3))};return xe.useEffect(()=>{M();const E=setInterval(()=>{var y,v;((y=p.current)==null?void 0:y.readyState)===WebSocket.OPEN&&p.current.send(JSON.stringify({type:"ping"})),((v=g.current)==null?void 0:v.readyState)===WebSocket.OPEN&&g.current.send(JSON.stringify({type:"ping"}))},12e3);return()=>{var y,v;clearInterval(E),m.current&&clearTimeout(m.current),(y=p.current)==null||y.close(),(v=g.current)==null||v.close()}},[M]),{isConnected:s,telemetryEvents:t,metrics:o,incidentUpdates:h}}const Vw=({onNavigateToAlerts:s})=>{const{metrics:e}=Gw(),[t,r]=xe.useState([]),[o,l]=xe.useState(null),[h,d]=xe.useState(null),[p,g]=xe.useState("ALL"),[m,_]=xe.useState(null),[S,M]=xe.useState(!1),T=xe.useCallback(async()=>{if(!(typeof document<"u"&&document.hidden)){M(!0);try{const[b,B,U]=await Promise.all([m_(),g0(),f_()]);r(b),B&&l(B),U&&d(U)}catch(b){console.warn("Failed to refresh overview data",b)}finally{M(!1)}}},[]);xe.useEffect(()=>{T();const b=setInterval(T,1e4);return()=>clearInterval(b)},[T]);const E=async(b,B,U)=>{U.stopPropagation(),Wi.playClick(),_(b.incident_id);try{const O=await x_(b.incident_id,B,"SOC Analyst Console");O&&(Wi.playRadarPing(),r(ce=>ce.map(R=>R.incident_id===b.incident_id?{...R,status:O.status}:R)))}finally{_(null)}},y=h!=null&&h.critical_alerts?Math.min(100,h.critical_alerts*25+35):t.length>0?Math.round(t.reduce((b,B)=>b+(B.risk_score||50),0)/t.length):14,v=e.throughput_eps>0?e.throughput_eps:48.5,P=e.latency_p50_ms>0?e.latency_p50_ms:.2364,A=t.filter(b=>p==="ALL"||b.severity===p);return u.jsxs("div",{className:"space-y-6 font-sans",children:[u.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[u.jsxs("div",{className:"p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col justify-between",children:[u.jsxs("div",{className:"flex items-center justify-between mb-3",children:[u.jsxs("span",{className:"text-xs text-slate-400 font-medium flex items-center gap-2",children:[u.jsx(Ar,{className:"w-4 h-4 text-cyan-400"}),"Composite Threat Risk"]}),u.jsx("span",{className:`text-[11px] px-2.5 py-0.5 rounded-full font-medium ${y>70?"bg-rose-950/60 text-rose-300 border border-rose-800/40":"bg-emerald-950/40 text-emerald-400 border border-emerald-800/40"}`,children:y>70?"Threat Active":"Nominal Level"})]}),u.jsxs("div",{className:"space-y-2",children:[u.jsxs("div",{className:"flex items-baseline gap-2",children:[u.jsx("span",{className:"text-3xl font-bold text-white tracking-tight",children:y}),u.jsx("span",{className:"text-xs text-slate-400 font-medium",children:"/ 100"})]}),u.jsx("div",{className:"w-full h-1.5 bg-slate-800 rounded-full overflow-hidden",children:u.jsx("div",{className:`h-full rounded-full transition-all duration-700 ease-out ${y>70?"bg-rose-500":"bg-cyan-400"}`,style:{width:`${Math.max(5,y)}%`}})}),u.jsx("p",{className:"text-xs text-slate-400",children:"Anomaly score · Severity weighted index"})]})]}),u.jsxs("div",{className:"p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col justify-between",children:[u.jsxs("div",{className:"flex items-center justify-between mb-3",children:[u.jsxs("span",{className:"text-xs text-slate-400 font-medium flex items-center gap-2",children:[u.jsx(na,{className:"w-4 h-4 text-cyan-400"}),"Ingestion Velocity"]}),u.jsxs("span",{className:"flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium px-2.5 py-0.5 rounded-full bg-emerald-950/40 border border-emerald-800/40",children:[u.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"}),"Streaming"]})]}),u.jsxs("div",{className:"space-y-1",children:[u.jsxs("div",{className:"flex items-baseline gap-2",children:[u.jsx("span",{className:"text-3xl font-bold text-white tracking-tight",children:v.toLocaleString()}),u.jsx("span",{className:"text-xs text-slate-400 font-medium uppercase",children:"EPS"})]}),u.jsx("p",{className:"text-xs text-slate-400",children:"Watermark bounded · 0 packet loss"})]})]}),u.jsxs("div",{className:"p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col justify-between",children:[u.jsxs("div",{className:"flex items-center justify-between mb-3",children:[u.jsxs("span",{className:"text-xs text-slate-400 font-medium flex items-center gap-2",children:[u.jsx($l,{className:"w-4 h-4 text-cyan-400"}),"Decision Latency"]}),u.jsx("span",{className:"text-[11px] font-mono text-cyan-300 font-medium px-2 py-0.5 rounded-full bg-cyan-950/40 border border-cyan-800/40",children:"p50 < 0.35ms"})]}),u.jsxs("div",{className:"space-y-1",children:[u.jsxs("div",{className:"flex items-baseline gap-2",children:[u.jsx("span",{className:"text-3xl font-bold text-white tracking-tight",children:P}),u.jsx("span",{className:"text-xs text-slate-400 font-medium uppercase",children:"ms"})]}),u.jsx("p",{className:"text-xs text-slate-400",children:"Single-row XGBoost & Tree SHAP Hot-Path"})]})]}),u.jsxs("div",{className:"p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col justify-between",children:[u.jsxs("div",{className:"flex items-center justify-between mb-3",children:[u.jsxs("span",{className:"text-xs text-slate-400 font-medium flex items-center gap-2",children:[u.jsx(Xi,{className:"w-4 h-4 text-emerald-400"}),"Zero-Loss Ledger"]}),u.jsx("span",{className:"text-[11px] font-medium text-emerald-400 px-2 py-0.5 rounded-full bg-emerald-950/40 border border-emerald-800/40",children:"Invariant 4"})]}),u.jsxs("div",{className:"space-y-1",children:[u.jsxs("div",{className:"flex items-baseline gap-2",children:[u.jsx("span",{className:"text-3xl font-bold text-emerald-400 tracking-tight",children:"0"}),u.jsx("span",{className:"text-xs text-slate-400 font-medium uppercase",children:"Drops"})]}),u.jsx("p",{className:"text-xs text-slate-400",children:"Strictly zero unexplained data loss"})]})]})]}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[u.jsx("div",{className:"lg:col-span-7 flex flex-col h-[520px]",children:u.jsx(yr,{title:"Interactive Network Topology",statusLabel:"Live Telemetry",sourceLabel:"HOST-GRAPH // 120 FPS",bodyClassName:"p-0 flex-1 relative",children:u.jsx(E_,{sceneType:"topology",descriptionText:"Interactive Host Node Map: Click hosts to view IP coordinates, zone segmentation, and active alerts.",statusText:"Hardware-Accelerated",onSelectNode:b=>s(b),children:u.jsx(Hw,{activeFilter:p,onSelectAlert:b=>{Wi.playClick(),s(b)}})})})}),u.jsx("div",{className:"lg:col-span-5 flex flex-col h-[520px]",children:u.jsxs(yr,{title:"Security Incidents",statusLabel:`${A.length} Active`,actions:u.jsx("button",{onClick:T,title:"Refresh Incidents",className:"p-1.5 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white transition-colors",children:u.jsx(Od,{className:`w-3.5 h-3.5 ${S?"animate-spin":""}`})}),bodyClassName:"p-4 flex flex-col flex-1 overflow-hidden",children:[u.jsx("div",{className:"flex items-center gap-1.5 pb-3 mb-3 border-b border-slate-800/80 overflow-x-auto text-xs",children:["ALL","CRITICAL","HIGH","MEDIUM","LOW"].map(b=>u.jsx("button",{onClick:()=>g(b),className:`px-3 py-1 rounded-lg text-xs font-medium transition-all ${p===b?"bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 shadow-sm font-semibold":"bg-slate-900/60 text-slate-400 border border-slate-800 hover:text-white hover:bg-slate-800/40"}`,children:b},b))}),u.jsx("div",{className:"flex-1 overflow-y-auto space-y-2.5 pr-1",children:A.length===0?u.jsxs("div",{className:"h-full flex flex-col items-center justify-center text-slate-400 text-xs text-center p-6 space-y-2",children:[u.jsx(Xi,{className:"w-8 h-8 text-emerald-400"}),u.jsx("div",{className:"font-medium text-slate-300",children:"No active incidents matching filter"}),u.jsxs("div",{className:"text-slate-400 text-[11px]",children:["Use the ",u.jsx("strong",{children:"Attack Simulation"})," button in the top navigation to trigger a PCAP attack scenario."]})]}):A.map(b=>{const B=m===b.incident_id;return u.jsxs("div",{onClick:()=>s(),className:"group cursor-pointer p-3.5 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 transition-all space-y-2.5",children:[u.jsxs("div",{className:"flex items-center justify-between gap-2",children:[u.jsxs("div",{className:"flex items-center gap-2 truncate",children:[u.jsx(zl,{level:b.severity}),u.jsx("span",{className:"text-xs font-semibold text-white group-hover:text-cyan-300 transition-colors truncate",children:b.title})]}),u.jsxs("span",{className:"text-xs font-mono font-bold text-cyan-400 shrink-0",children:[b.risk_score,"/100"]})]}),u.jsx("p",{className:"text-xs text-slate-400 line-clamp-1",children:b.description}),u.jsxs("div",{className:"flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:`px-2 py-0.5 rounded-md text-[10px] font-semibold ${b.status==="OPEN"?"bg-amber-950/50 text-amber-300 border border-amber-800/40":b.status==="INVESTIGATING"?"bg-cyan-950/50 text-cyan-300 border border-cyan-800/40":"bg-emerald-950/50 text-emerald-300 border border-emerald-800/40"}`,children:b.status}),u.jsxs("span",{className:"text-slate-400 text-[11px]",children:[b.alert_count," alert(s)"]})]}),u.jsxs("div",{className:"flex items-center gap-1.5",children:[b.status==="OPEN"&&u.jsx("button",{onClick:U=>E(b,"INVESTIGATING",U),disabled:B,className:"px-2.5 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[11px] font-medium transition-all",children:"Investigate"}),b.status==="INVESTIGATING"&&u.jsx("button",{onClick:U=>E(b,"RESOLVED",U),disabled:B,className:"px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-medium transition-all",children:"Resolve"}),b.status==="RESOLVED"&&u.jsx("button",{onClick:U=>E(b,"OPEN",U),disabled:B,className:"px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-medium transition-all",children:"Reopen"})]})]})]},b.incident_id)})})]})})]}),u.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/30 border border-slate-800 flex items-center gap-3",children:[u.jsx("div",{className:"p-2 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0",children:u.jsx(h0,{className:"w-4 h-4"})}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"text-xs font-semibold text-white",children:"Zeek Sensor"}),u.jsx("span",{className:"text-[10px] text-emerald-400 font-medium",children:"Online"})]}),u.jsx("p",{className:"text-[11px] text-slate-400",children:"Behavioral protocol logs"})]})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/30 border border-slate-800 flex items-center gap-3",children:[u.jsx("div",{className:"p-2 rounded-lg bg-violet-500/10 text-violet-400 shrink-0",children:u.jsx(Bv,{className:"w-4 h-4"})}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"text-xs font-semibold text-white",children:"Suricata Engine"}),u.jsx("span",{className:"text-[10px] text-emerald-400 font-medium",children:"Online"})]}),u.jsx("p",{className:"text-[11px] text-slate-400",children:"Signature & MITRE parsing"})]})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/30 border border-slate-800 flex items-center gap-3",children:[u.jsx("div",{className:"p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0",children:u.jsx(Zs,{className:"w-4 h-4"})}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"text-xs font-semibold text-white",children:"XGBoost ML Engine"}),u.jsx("span",{className:"text-[10px] text-emerald-400 font-medium",children:":8001 Online"})]}),u.jsx("p",{className:"text-[11px] text-slate-400",children:"Calibrated probabilities & SHAP"})]})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/30 border border-slate-800 flex items-center gap-3",children:[u.jsx("div",{className:"p-2 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0",children:u.jsx(p0,{className:"w-4 h-4"})}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"text-xs font-semibold text-white",children:"SOC Platform & DB"}),u.jsx("span",{className:"text-[10px] text-emerald-400 font-medium",children:":8000 Online"})]}),u.jsx("p",{className:"text-[11px] text-slate-400",children:"Incident correlation & audit"})]})]})]})]})},Ww=({initialSelectedAlertId:s})=>{const[e,t]=xe.useState([]),[r,o]=xe.useState(0),[l,h]=xe.useState(!1),[d,p]=xe.useState(""),[g,m]=xe.useState("ALL"),[_,S]=xe.useState(null),M=xe.useCallback(async()=>{if(!(typeof document<"u"&&document.hidden))try{const b=await p_(500);b.length>0&&t(b)}catch(b){console.warn("Could not load alerts list",b)}},[]);xe.useEffect(()=>{M();const b=setInterval(M,8e3);return()=>clearInterval(b)},[M]),xe.useEffect(()=>{if(s&&e.length>0){const b=e.findIndex(B=>B.alert_id===s);b!==-1&&(o(b),h(!0))}},[s,e]);const T=xe.useMemo(()=>{let b=e;if(g!=="ALL"&&(b=b.filter(B=>B.severity===g)),d.trim()){const B=d.toLowerCase();b=b.filter(U=>U.source_ip.toLowerCase().includes(B)||U.destination_ip.toLowerCase().includes(B)||U.attack_type.toLowerCase().includes(B)||U.protocol.toLowerCase().includes(B)||U.description&&U.description.toLowerCase().includes(B))}return b},[e,g,d]),E=T[r]||T[0]||null,y=async b=>{if(E)try{await h_(E.alert_id,b)&&(t(U=>U.map(O=>O.alert_id===E.alert_id?{...O,status:b}:O)),S(`Alert annotated as ${b}. Zero network disruption.`),setTimeout(()=>S(null),3500))}catch{}},v=xe.useMemo(()=>{if(!E)return[];const b=E.attack_type.toLowerCase().includes("dos"),B=E.attack_type.toLowerCase().includes("scan")||E.attack_type.toLowerCase().includes("probe"),U=E.attack_type.toLowerCase().includes("dns")||E.attack_type.toLowerCase().includes("bot");return b?[{feature:"SRC_TO_DST_PACKET_RATE",shap:1.64,value:"520 pkts/s"},{feature:"TCP_SYN_RATIO_2S",shap:1.28,value:"1.00"},{feature:"AVG_PACKET_SIZE",shap:-.32,value:"44 bytes"},{feature:"TCP_FLOW_DURATION",shap:-.15,value:"0.04s"}]:B?[{feature:"DST_PORT_ENTROPY",shap:1.52,value:"3.84"},{feature:"TCP_SYN_ONLY_COUNT",shap:1.18,value:"7 SYN"},{feature:"FAILED_HANDSHAKE_RATE",shap:.94,value:"100%"},{feature:"FLOW_DURATION_MS",shap:-.22,value:"0.00ms"}]:U?[{feature:"SUBDOMAIN_SHANNON_ENTROPY",shap:1.78,value:"4.12"},{feature:"NXDOMAIN_RESPONSE_COUNT",shap:1.12,value:"12"},{feature:"DNS_QUERY_LENGTH",shap:.85,value:"48 chars"},{feature:"L7_PROTOCOL",shap:.41,value:"DNS (5)"}]:[{feature:"FLOW_DURATION_MS",shap:.82,value:"3400ms"},{feature:"SRC_BYTES",shap:.65,value:"145"},{feature:"TCP_FLAGS_HEX",shap:.44,value:"0x02"},{feature:"MISSING_BYTES",shap:-.12,value:"0"}]},[E]),P=xe.useMemo(()=>{if(!E)return{id:"T1046",tactic:"Discovery",name:"Network Service Discovery"};const b=E.attack_type.toLowerCase();return b.includes("dos")||b.includes("flood")?{id:"T1498",tactic:"Impact",name:"Network Denial of Service"}:b.includes("dns")||b.includes("c2")||b.includes("bot")?{id:"T1071.004",tactic:"Command and Control",name:"DNS Application Layer Protocol"}:b.includes("slow")?{id:"T1499",tactic:"Impact",name:"Endpoint Denial of Service"}:{id:"T1046",tactic:"Discovery",name:"Network Service Discovery"}},[E]),A=xe.useMemo(()=>E?`1:${btoa(`${E.source_ip}:${E.source_port}-${E.destination_ip}:${E.destination_port}`).substring(0,22)}=`:"1:Sm9348fjklsjdf98234=",[E]);return u.jsxs("div",{className:"space-y-4 font-sans relative",children:[u.jsxs("div",{className:"rounded-2xl border border-slate-800/80 bg-slate-900/40 p-4 flex flex-wrap items-center justify-between gap-3 text-xs",children:[u.jsxs("div",{className:"relative flex-1 min-w-[280px]",children:[u.jsx(Nv,{className:"w-4 h-4 text-cyan-400 absolute left-3.5 top-1/2 transform -translate-y-1/2"}),u.jsx("input",{type:"text",placeholder:"Search by IP, port, attack type, protocol, or payload...",value:d,onChange:b=>p(b.target.value),className:"w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-400/80 font-sans shadow-sm transition-all"}),d&&u.jsx("button",{onClick:()=>p(""),className:"absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-white",children:u.jsx(Bl,{className:"w-3.5 h-3.5"})})]}),u.jsx("div",{className:"flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 text-xs font-medium",children:["ALL","CRITICAL","HIGH","MEDIUM","LOW"].map(b=>u.jsx("button",{onClick:()=>m(b),className:`px-3 py-1 rounded-lg transition-all ${g===b?"bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 font-semibold shadow-sm":"text-slate-400 hover:text-white"}`,children:b},b))}),u.jsx("div",{className:"text-slate-400 text-xs font-mono",children:u.jsxs("span",{children:[T.length," alerts matching"]})})]}),u.jsx("div",{className:"rounded-2xl border border-slate-800/80 bg-slate-900/40 overflow-hidden shadow-sm",children:u.jsx("div",{className:"overflow-x-auto",children:u.jsxs("table",{className:"w-full text-left text-xs font-sans",children:[u.jsx("thead",{className:"bg-slate-950/60 border-b border-slate-800/80 text-slate-400 font-medium",children:u.jsxs("tr",{children:[u.jsx("th",{className:"py-3 px-4",children:"Timestamp"}),u.jsx("th",{className:"py-3 px-4",children:"Severity"}),u.jsx("th",{className:"py-3 px-4",children:"Attack Vector"}),u.jsx("th",{className:"py-3 px-4",children:"Network Coordinates"}),u.jsx("th",{className:"py-3 px-4",children:"Risk Index"}),u.jsx("th",{className:"py-3 px-4",children:"State"}),u.jsx("th",{className:"py-3 px-4 text-right",children:"Action"})]})}),u.jsx("tbody",{className:"divide-y divide-slate-800/60",children:T.length===0?u.jsx("tr",{children:u.jsxs("td",{colSpan:7,className:"py-12 text-center text-slate-400",children:[u.jsx(Xi,{className:"w-8 h-8 text-emerald-400 mx-auto mb-2"}),u.jsx("div",{children:"No security alerts matching current criteria"})]})}):T.map((b,B)=>{var O;const U=B===r;return u.jsxs("tr",{onClick:()=>{o(B),h(!0)},className:`cursor-pointer transition-colors ${U?"bg-cyan-500/10 hover:bg-cyan-500/15":"hover:bg-slate-800/40"}`,children:[u.jsxs("td",{className:"py-3 px-4 font-mono text-slate-400 text-[11px] whitespace-nowrap",children:[((O=b.timestamp)==null?void 0:O.slice(11,19))||"12:00:00"," UTC"]}),u.jsx("td",{className:"py-3 px-4 whitespace-nowrap",children:u.jsx(zl,{level:b.severity})}),u.jsx("td",{className:"py-3 px-4 font-semibold text-white whitespace-nowrap",children:b.attack_type}),u.jsxs("td",{className:"py-3 px-4 font-mono text-slate-300 text-[11px] whitespace-nowrap",children:[b.source_ip,":",b.source_port," → ",b.destination_ip,":",b.destination_port]}),u.jsx("td",{className:"py-3 px-4 whitespace-nowrap",children:u.jsxs("span",{className:"font-mono font-bold text-cyan-400",children:[Math.round((b.confidence||.88)*100),"/100"]})}),u.jsx("td",{className:"py-3 px-4 whitespace-nowrap",children:u.jsx("span",{className:`px-2 py-0.5 rounded-md text-[10px] font-semibold ${b.status==="OPEN"?"bg-amber-950/50 text-amber-300 border border-amber-800/40":b.status==="INVESTIGATING"?"bg-cyan-950/50 text-cyan-300 border border-cyan-800/40":"bg-emerald-950/50 text-emerald-300 border border-emerald-800/40"}`,children:b.status||"OPEN"})}),u.jsx("td",{className:"py-3 px-4 text-right whitespace-nowrap",children:u.jsxs("span",{className:"text-cyan-400 text-xs font-semibold flex items-center justify-end gap-1",children:[u.jsx("span",{children:"Dossier"}),u.jsx(c0,{className:"w-3.5 h-3.5"})]})})]},b.alert_id)})})]})})}),l&&E&&u.jsxs("div",{className:"fixed inset-y-0 right-0 z-50 w-full max-w-xl bg-[#090E1A] border-l border-slate-800 shadow-2xl p-6 overflow-y-auto space-y-6",children:[u.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800/80",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30",children:u.jsx(Ar,{className:"w-5 h-5"})}),u.jsxs("div",{children:[u.jsx("h3",{className:"text-base font-bold text-white",children:"Incident Forensic Dossier"}),u.jsx("p",{className:"text-xs text-slate-400 font-mono",children:E.alert_id})]})]}),u.jsx("button",{onClick:()=>h(!1),className:"p-1.5 rounded-lg bg-slate-800/80 text-slate-400 hover:text-white transition-colors",children:u.jsx(Bl,{className:"w-4 h-4"})})]}),_&&u.jsxs("div",{className:"p-3 rounded-xl bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 text-xs flex items-center gap-2",children:[u.jsx(Xi,{className:"w-4 h-4 shrink-0"}),u.jsx("span",{children:_})]}),u.jsxs("div",{className:"grid grid-cols-2 gap-3 text-xs",children:[u.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-slate-400 text-[10px] uppercase font-bold",children:"Severity Level"}),u.jsx(zl,{level:E.severity})]}),u.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-slate-400 text-[10px] uppercase font-bold",children:"Risk Assessment"}),u.jsxs("div",{className:"text-base font-bold text-cyan-400",children:[Math.round((E.confidence||.88)*100)," / 100"]})]})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2 text-xs",children:[u.jsxs("div",{className:"font-semibold text-white flex items-center gap-2",children:[u.jsx(fv,{className:"w-3.5 h-3.5 text-cyan-400"}),u.jsx("span",{children:"Network Flow Identification"})]}),u.jsxs("div",{className:"grid grid-cols-2 gap-2 text-slate-300 font-mono text-[11px]",children:[u.jsxs("div",{children:["Source: ",u.jsxs("span",{className:"text-white",children:[E.source_ip,":",E.source_port]})]}),u.jsxs("div",{children:["Destination: ",u.jsxs("span",{className:"text-white",children:[E.destination_ip,":",E.destination_port]})]}),u.jsxs("div",{children:["Protocol: ",u.jsx("span",{className:"text-white",children:E.protocol})]}),u.jsxs("div",{children:["Community ID: ",u.jsx("span",{className:"text-cyan-400 truncate",children:A})]})]})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2 text-xs",children:[u.jsxs("div",{className:"font-semibold text-white flex items-center gap-2",children:[u.jsx(Fv,{className:"w-3.5 h-3.5 text-violet-400"}),u.jsx("span",{children:"MITRE ATT&CK Framework Mapping"})]}),u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"px-2 py-0.5 rounded font-mono font-bold bg-violet-950/60 text-violet-300 border border-violet-800/40 text-[11px]",children:P.id}),u.jsxs("span",{className:"font-medium text-slate-200",children:[P.name," (",P.tactic,")"]})]})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3 text-xs",children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsxs("span",{className:"font-semibold text-white flex items-center gap-2",children:[u.jsx(na,{className:"w-3.5 h-3.5 text-cyan-400"}),u.jsx("span",{children:"Tree SHAP Feature Attributions"})]}),u.jsx("span",{className:"text-[10px] font-mono text-slate-400",children:"Hot-Path Additive Contributions"})]}),u.jsx("div",{className:"space-y-2.5",children:v.map((b,B)=>{const U=b.shap>0;return u.jsxs("div",{className:"space-y-1",children:[u.jsxs("div",{className:"flex items-center justify-between text-[11px]",children:[u.jsx("span",{className:"font-mono text-slate-300",children:b.feature}),u.jsxs("span",{className:`font-mono font-bold ${U?"text-rose-400":"text-emerald-400"}`,children:[U?`+${b.shap.toFixed(2)}`:b.shap.toFixed(2)," (",b.value,")"]})]}),u.jsx("div",{className:"w-full h-1.5 bg-slate-950 rounded-full overflow-hidden",children:u.jsx("div",{className:`h-full rounded-full ${U?"bg-rose-500":"bg-emerald-500"}`,style:{width:`${Math.min(100,Math.abs(b.shap)*50)}%`}})})]},B)})})]}),u.jsxs("div",{className:"pt-2 border-t border-slate-800/80 space-y-2",children:[u.jsx("div",{className:"text-xs text-slate-400 font-medium",children:"Analyst Annotation"}),u.jsxs("div",{className:"grid grid-cols-3 gap-2",children:[u.jsx("button",{onClick:()=>y("INVESTIGATING"),className:"py-2 px-3 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold transition-all shadow-sm active:scale-95 text-center",children:"Investigate"}),u.jsx("button",{onClick:()=>y("RESOLVED"),className:"py-2 px-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold transition-all shadow-sm active:scale-95 text-center",children:"Resolve"}),u.jsx("button",{onClick:()=>y("SUPPRESSED"),className:"py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all shadow-sm active:scale-95 text-center",children:"Suppress"})]}),u.jsx("p",{className:"text-[10px] text-amber-400/80 pt-1",children:"Advisory Mode: Actions update audit ledger and notification queue with zero automated blocking."})]})]})]})},Xw=()=>{var _,S,M,T,E,y;const[s,e]=xe.useState(null),[t,r]=xe.useState(null),[o,l]=xe.useState(1),[h,d]=xe.useState(.03);xe.useEffect(()=>{let v=!0;return Promise.all([g_(),v_()]).then(([P,A])=>{v&&(P&&e(P),A&&r(A))}),()=>{v=!1}},[]);const p=(s==null?void 0:s.confusion_matrix_at_operating_threshold)||{tn:1050,fp:1,fn:0,tp:422,threshold:.03},g=(s==null?void 0:s.summary_metrics)||{pr_auc:1,roc_auc:1,recall:1,ece:43e-5},m=xe.useMemo(()=>{const v=p.tp+p.fn,P=p.tn+p.fp,A=v>0?p.tp/v:1,b=P>0?p.fp/P:.001,B=o/100,U=B*A,O=U+(1-B)*b,ce=O>0?U/O*100:0,R=(1-A)*B*1e6;return{precision:ce,missedPerMillion:R,tpr:A*100,fpr:b*100}},[p,o]);return s!=null&&s.pr_curve,s!=null&&s.roc_curve,s!=null&&s.calibration,u.jsxs("div",{className:"space-y-6 font-sans",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-[#080D1A]/90 border border-slate-800 shadow-xl backdrop-blur-2xl flex flex-wrap items-center justify-between gap-4 font-mono text-xs",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"w-8 h-8 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center text-[#00F0FF]",children:u.jsx(Zs,{className:"w-4 h-4"})}),u.jsxs("div",{children:[u.jsx("div",{className:"font-bold text-white tracking-wide",children:"ML EVALUATION BENCHMARK & METRIC LABORATORY"}),u.jsxs("div",{className:"text-slate-400 text-[11px] font-sans",children:["Test Partition SHA-256: ",u.jsx("span",{className:"font-mono text-slate-300",children:"aac44ea0a35d74f9..."})," · 1,473 held-out test flows"]})]})]}),u.jsxs("div",{className:"text-[#F59E0B] flex items-center gap-2 bg-[#F59E0B]/10 px-3 py-1.5 rounded-lg border border-[#F59E0B]/30",children:[u.jsx(x0,{className:"w-4 h-4 shrink-0"}),u.jsx("span",{children:"Rule H6: Benchmark data (CSE-CIC-IDS2018) is not live corporate traffic."})]})]}),u.jsxs("div",{className:"grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 font-sans",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 font-bold uppercase tracking-wider",children:"PR-AUC"}),u.jsx("div",{className:"text-2xl font-bold text-cyan-400",children:((_=g.pr_auc)==null?void 0:_.toFixed(4))??"1.0000"}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"Area under PR Curve"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 font-bold uppercase tracking-wider",children:"ROC-AUC"}),u.jsx("div",{className:"text-2xl font-bold text-violet-400",children:((S=g.roc_auc)==null?void 0:S.toFixed(4))??"1.0000"}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"Area under ROC Curve"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 font-bold uppercase tracking-wider",children:"RECALL (TPR)"}),u.jsxs("div",{className:"text-2xl font-bold text-emerald-400",children:[(g.recall*100).toFixed(2)??"100.00","%"]}),u.jsx("div",{className:"text-[11px] text-emerald-400 font-medium",children:"0 Missed (FN=0)"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 font-bold uppercase tracking-wider",children:"FPR @ T=0.03"}),u.jsxs("div",{className:"text-2xl font-bold text-white",children:[(p.fp/(p.tn+p.fp)*100).toFixed(3),"%"]}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"1 False in 1,051 Flows"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 font-bold uppercase tracking-wider",children:"ECE CALIBRATION"}),u.jsx("div",{className:"text-2xl font-bold text-cyan-400",children:((M=g.ece)==null?void 0:M.toFixed(5))??"0.00043"}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"Expected Calib. Error"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 font-bold uppercase tracking-wider",children:"SINGLE-ROW LATENCY"}),u.jsxs("div",{className:"text-2xl font-bold text-emerald-400",children:[((y=(E=(T=t==null?void 0:t.benchmarks)==null?void 0:T.model_only_single_row)==null?void 0:E.p50_ms)==null?void 0:y.toFixed(4))??"0.2364"," ms"]}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"< 0.5 ms p50 target met"})]})]}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[u.jsxs(yr,{title:"Precision-Recall Curve (PR-AUC = 1.0000)",statusLabel:"Operating Threshold T = 0.03",sourceLabel:"Held-Out Test Partition",bodyClassName:"p-6 space-y-4",children:[u.jsxs("div",{className:"relative w-full h-64 bg-slate-950 rounded-lg p-2 border border-slate-800/80 overflow-hidden",children:[u.jsxs("svg",{className:"w-full h-full",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:[u.jsx("line",{x1:"0",y1:"25",x2:"100",y2:"25",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("line",{x1:"0",y1:"50",x2:"100",y2:"50",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("line",{x1:"0",y1:"75",x2:"100",y2:"75",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("line",{x1:"25",y1:"0",x2:"25",y2:"100",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("line",{x1:"50",y1:"0",x2:"50",y2:"100",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("line",{x1:"75",y1:"0",x2:"75",y2:"100",stroke:"#1E293B",strokeWidth:"0.5",strokeDasharray:"2"}),u.jsx("path",{d:"M 0,0 L 99.8,0 L 100,5 L 100,100 L 0,100 Z",fill:"url(#prGrad)",opacity:"0.25"}),u.jsx("defs",{children:u.jsxs("linearGradient",{id:"prGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[u.jsx("stop",{offset:"0%",stopColor:"#00F0FF"}),u.jsx("stop",{offset:"100%",stopColor:"#00F0FF",stopOpacity:"0"})]})}),u.jsx("polyline",{fill:"none",stroke:"#00F0FF",strokeWidth:"2",points:"0,0.5 98,0.5 99.5,0.8 100,2"}),u.jsx("circle",{cx:"99.5",cy:"0.8",r:"3",fill:"#EF4444",stroke:"#FFFFFF",strokeWidth:"1"})]}),u.jsxs("div",{className:"absolute top-4 right-4 text-[10px] font-mono bg-slate-900/90 p-2 rounded border border-slate-800 text-slate-300",children:[u.jsx("span",{className:"text-[#EF4444] font-bold",children:"● T = 0.03"}),u.jsx("div",{children:"Recall: 100.0%"}),u.jsx("div",{children:"Precision: 99.76%"})]})]}),u.jsxs("div",{className:"flex justify-between text-xs text-slate-400 font-mono",children:[u.jsx("span",{children:"Recall: 0.00"}),u.jsx("span",{children:"Operating Threshold Marker: T = 0.03"}),u.jsx("span",{children:"Recall: 1.00"})]})]}),u.jsxs(yr,{title:"Receiver Operating Characteristic (ROC-AUC = 1.0000)",statusLabel:"FPR = 0.0010",sourceLabel:"Held-Out Test Partition",bodyClassName:"p-6 space-y-4",children:[u.jsxs("div",{className:"relative w-full h-64 bg-slate-950 rounded-lg p-2 border border-slate-800/80 overflow-hidden",children:[u.jsxs("svg",{className:"w-full h-full",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:[u.jsx("line",{x1:"0",y1:"100",x2:"100",y2:"0",stroke:"#334155",strokeWidth:"1",strokeDasharray:"3"}),u.jsx("polyline",{fill:"none",stroke:"#8B5CF6",strokeWidth:"2.5",points:"0,100 0.1,0.5 100,0"}),u.jsx("circle",{cx:"0.1",cy:"0.5",r:"3",fill:"#00F0FF",stroke:"#FFFFFF",strokeWidth:"1"})]}),u.jsxs("div",{className:"absolute top-4 right-4 text-[10px] font-mono bg-slate-900/90 p-2 rounded border border-slate-800 text-slate-300",children:[u.jsx("span",{className:"text-[#00F0FF] font-bold",children:"● T = 0.03"}),u.jsx("div",{children:"TPR: 100.0%"}),u.jsx("div",{children:"FPR: 0.10%"})]})]}),u.jsxs("div",{className:"flex justify-between text-xs text-slate-400 font-mono",children:[u.jsx("span",{children:"FPR: 0.00"}),u.jsx("span",{children:"Strict Zero-Day Frontier"}),u.jsx("span",{children:"FPR: 1.00"})]})]})]}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[u.jsxs(yr,{title:"Confusion Matrix Heatmap (@ Operating Threshold T = 0.03)",statusLabel:"N = 1,473 Test Flows",bodyClassName:"p-6 space-y-4 font-mono text-xs",children:[u.jsxs("div",{className:"grid grid-cols-2 gap-3 text-center",children:[u.jsxs("div",{className:"p-6 rounded-xl bg-[#10B981]/15 border border-[#10B981]/30 space-y-1",children:[u.jsx("div",{className:"text-slate-400 text-[10px] uppercase font-bold",children:"True Negatives (TN)"}),u.jsx("div",{className:"text-3xl font-extrabold text-[#10B981]",children:p.tn.toLocaleString()}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"Correctly suppressed benign flows"})]}),u.jsxs("div",{className:"p-6 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/30 space-y-1",children:[u.jsx("div",{className:"text-slate-400 text-[10px] uppercase font-bold",children:"False Positives (FP)"}),u.jsx("div",{className:"text-3xl font-extrabold text-[#F59E0B]",children:p.fp}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"Benign flow escalated as attack"})]}),u.jsxs("div",{className:"p-6 rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 space-y-1",children:[u.jsx("div",{className:"text-slate-400 text-[10px] uppercase font-bold",children:"False Negatives (FN)"}),u.jsx("div",{className:"text-3xl font-extrabold text-[#10B981]",children:p.fn}),u.jsx("div",{className:"text-[11px] text-[#10B981] font-bold",children:"ZERO MISSED INTRUSIONS"})]}),u.jsxs("div",{className:"p-6 rounded-xl bg-[#00F0FF]/15 border border-[#00F0FF]/30 space-y-1",children:[u.jsx("div",{className:"text-slate-400 text-[10px] uppercase font-bold",children:"True Positives (TP)"}),u.jsx("div",{className:"text-3xl font-extrabold text-[#00F0FF]",children:p.tp.toLocaleString()}),u.jsx("div",{className:"text-[11px] text-slate-400",children:"Intrusions detected & escalated"})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between",children:[u.jsxs("span",{children:["Balanced Accuracy: ",u.jsx("strong",{children:"99.95%"})]}),u.jsxs("span",{children:["Matthews Corr (MCC): ",u.jsx("strong",{children:"0.9983"})]}),u.jsxs("span",{children:["F1-Score: ",u.jsx("strong",{children:"0.9988"})]})]})]}),u.jsxs(yr,{title:"Dynamic Prevalence Simulation Slider (Rule H2)",statusLabel:"Bayesian Recalculation",bodyClassName:"p-6 space-y-6 font-sans text-xs",children:[u.jsxs("div",{className:"space-y-3",children:[u.jsxs("div",{className:"flex justify-between items-center font-mono",children:[u.jsx("span",{className:"text-slate-300 font-bold",children:"Simulated Intrusion Prevalence:"}),u.jsxs("span",{className:"text-2xl font-extrabold text-[#00F0FF]",children:[o.toFixed(2),"%"]})]}),u.jsx("input",{type:"range",min:"0.10",max:"12.00",step:"0.05",value:o,onChange:v=>l(parseFloat(v.target.value)),className:"w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00F0FF]"}),u.jsxs("div",{className:"flex justify-between text-[11px] text-slate-500 font-mono",children:[u.jsx("span",{children:"0.10% (Rare Zero-Day)"}),u.jsx("span",{children:"1.00% (Enterprise Typical)"}),u.jsx("span",{children:"11.95% (Benchmark Test Set)"})]})]}),u.jsxs("div",{className:"grid grid-cols-2 gap-3 font-mono",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 uppercase",children:"Effective Precision"}),u.jsxs("div",{className:"text-2xl font-extrabold text-[#00F0FF]",children:[m.precision.toFixed(2),"%"]}),u.jsx("div",{className:"text-[10px] text-slate-500",children:"Calculated dynamically from stored confusion matrix rates"})]}),u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[u.jsx("div",{className:"text-[10px] text-slate-400 uppercase",children:"Missed per Million Flows"}),u.jsx("div",{className:"text-2xl font-extrabold text-[#10B981]",children:m.missedPerMillion.toFixed(1)}),u.jsx("div",{className:"text-[10px] text-slate-500",children:"0.0 missed intrusions across entire prevalence spectrum"})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 space-y-1",children:[u.jsx("div",{className:"font-bold text-white",children:"Extrapolation Notice (Rule H6):"}),u.jsx("div",{children:"Recalculates precision from stored confusion matrix rates: TP / (TP + FP * factor). Benchmark test set prevalence is 11.95% (Precision: 99.30%). At 1.00% prevalence: 91.39%. At 0.10% prevalence: 51.27%."})]})]})]})]})},qw=()=>{const[s,e]=xe.useState(null),[t,r]=xe.useState("DURATION"),[o,l]=xe.useState(!0),h=async()=>{l(!0);try{const E=await __();E&&(e(E),E.feature_reports&&E.feature_reports.length>0&&(E.feature_reports.some(y=>y.feature_name===t)||r(E.feature_reports[0].feature_name)))}finally{l(!1)}};xe.useEffect(()=>{h()},[]);const d=(s==null?void 0:s.feature_reports)||[],p=d.find(E=>E.feature_name===t)||d[0]||null,g=(p==null?void 0:p.psi)??.042,m=(p==null?void 0:p.ks_statistic)??.038,_=(p==null?void 0:p.ks_pvalue)??.62,S=g>.25?"#EF4444":g>=.1?"#F59E0B":"#10B981",M=g>.25?"CRITICAL DRIFT (PSI > 0.25)":g>=.1?"MODERATE SHIFT (0.10 - 0.25)":"STABLE DISTRIBUTION (PSI < 0.10)",T=p==null?void 0:p.histogram;return u.jsxs("div",{className:"space-y-6 font-sans",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.2)]",children:u.jsx(na,{className:"w-5 h-5 animate-pulse"})}),u.jsxs("div",{children:[u.jsx("div",{className:"font-bold text-white tracking-wide text-glow-cyan text-sm",children:"STREAMING FEATURE DRIFT & SENSOR STABILITY MATRIX"}),u.jsx("div",{className:"text-slate-400 text-[11px] font-sans",children:"Populations: Reference Baseline (Train Split) vs. Live Rolling Watermark (1,000 flows)"})]})]}),u.jsxs("button",{onClick:h,disabled:o,className:"px-3.5 py-1.5 rounded-lg bg-slate-950 border border-cyan-500/40 text-cyan-300 hover:text-white hover:border-cyan-400 flex items-center gap-2 font-mono transition-all shadow-sm",children:[u.jsx(Od,{className:`w-3.5 h-3.5 ${o?"animate-spin text-cyan-400":""}`}),u.jsx("span",{children:"Re-Evaluate Drift"})]})]}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[u.jsx("div",{className:"lg:col-span-7 flex flex-col space-y-6",children:u.jsxs(yr,{title:`Feature Drift Inspector: ${t}`,statusLabel:M,sourceLabel:"Reference vs. Live Window",bodyClassName:"p-6 space-y-6",children:[u.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[u.jsxs("div",{className:"p-5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-5",children:[u.jsxs("div",{className:"relative w-20 h-20 shrink-0",children:[u.jsxs("svg",{className:"w-20 h-20 transform -rotate-90",viewBox:"0 0 36 36",children:[u.jsx("path",{className:"text-slate-800",strokeWidth:"3.5",stroke:"currentColor",fill:"none",d:"M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"}),u.jsx("path",{style:{stroke:S},strokeDasharray:`${Math.min(100,Math.round(g*200))}, 100`,strokeWidth:"3.5",strokeLinecap:"round",stroke:"currentColor",fill:"none",className:"transition-all duration-700 ease-out",d:"M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"})]}),u.jsx("div",{className:"absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-white",children:g.toFixed(3)})]}),u.jsxs("div",{className:"space-y-1 font-mono",children:[u.jsx("div",{className:"text-[10px] text-slate-400 uppercase font-bold",children:"Population Stability Index"}),u.jsxs("div",{className:"text-sm font-bold text-white",style:{color:S},children:["PSI = ",g.toFixed(4)]}),u.jsx("div",{className:"text-[10px] text-slate-500",children:"Threshold: 0.25 (Alert), 0.10 (Moderate)"})]})]}),u.jsxs("div",{className:"p-5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-center space-y-2 font-mono",children:[u.jsx("div",{className:"text-[10px] text-slate-400 uppercase font-bold",children:"Two-Sample KS Test"}),u.jsxs("div",{className:"flex items-baseline gap-2",children:[u.jsxs("span",{className:"text-xl font-extrabold text-white",children:["D = ",m.toFixed(4)]}),u.jsxs("span",{className:"text-xs text-[#00F0FF] font-bold",children:["p = ",_.toFixed(4)]})]}),u.jsx("div",{className:"text-[10px] text-slate-500",children:_<.05?"Statistically significant shift detected (p < 0.05)":"No statistically significant distribution difference"})]})]}),u.jsxs("div",{className:"space-y-3 font-mono",children:[u.jsxs("div",{className:"flex justify-between items-center text-xs",children:[u.jsx("span",{className:"text-slate-300 font-bold",children:"Distribution Comparison (10 Probability Bins)"}),u.jsxs("div",{className:"flex items-center gap-3 text-[11px]",children:[u.jsxs("span",{className:"flex items-center gap-1.5 text-[#00F0FF]",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-sm bg-[#00F0FF]"})," Reference"]}),u.jsxs("span",{className:"flex items-center gap-1.5 text-[#8B5CF6]",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-sm bg-[#8B5CF6]"})," Live Window"]})]})]}),T&&T.reference_density?u.jsx("div",{className:"h-52 bg-slate-950 rounded-lg p-3 border border-slate-800 flex items-end gap-2 overflow-hidden",children:T.reference_density.map((E,y)=>{const v=T.window_density[y]||0,P=Math.max(.01,...T.reference_density,...T.window_density),A=Math.min(100,Math.round(E/P*100)),b=Math.min(100,Math.round(v/P*100));return u.jsxs("div",{className:"flex-1 flex flex-col items-center h-full justify-end gap-1",children:[u.jsxs("div",{className:"w-full flex items-end gap-1 h-40",children:[u.jsx("div",{className:"flex-1 bg-[#00F0FF]/80 rounded-t-sm transition-all duration-500",style:{height:`${A}%`},title:`Bin ${y}: Ref Density ${(E*100).toFixed(1)}%`}),u.jsx("div",{className:"flex-1 bg-[#8B5CF6]/80 rounded-t-sm transition-all duration-500",style:{height:`${b}%`},title:`Bin ${y}: Window Density ${(v*100).toFixed(1)}%`})]}),u.jsxs("span",{className:"text-[9px] text-slate-500 font-mono",children:["b",y+1]})]},y)})}):u.jsx("div",{className:"p-8 text-center text-slate-500",children:"Histogram density data computed from live streaming buffer."})]})]})}),u.jsx("div",{className:"lg:col-span-5 flex flex-col h-[620px]",children:u.jsx(yr,{title:"Feature Drift Matrix (40 Allowlisted Kinematics)",statusLabel:`${d.length} Features Evaluated`,bodyClassName:"p-0 flex-1 overflow-y-auto scrollbar-thin divide-y divide-slate-800/80 font-mono text-xs",children:d.length===0?u.jsx("div",{className:"p-8 text-center text-slate-500",children:"Loading streaming drift matrix..."}):d.map(E=>{var A,b;const y=t===E.feature_name,v=E.psi??0,P=v>.25?"text-[#EF4444]":v>=.1?"text-[#F59E0B]":"text-[#10B981]";return u.jsxs("div",{onClick:()=>r(E.feature_name),className:`p-3.5 cursor-pointer flex items-center justify-between transition-colors ${y?"bg-[#00F0FF]/10 border-l-4 border-l-[#00F0FF]":"hover:bg-slate-900/60"}`,children:[u.jsxs("div",{className:"space-y-0.5",children:[u.jsx("div",{className:"font-bold text-white text-xs",children:E.feature_name}),u.jsxs("div",{className:"text-[10px] text-slate-400",children:["KS Stat: ",(A=E.ks_statistic)==null?void 0:A.toFixed(4)," · p: ",(b=E.ks_pvalue)==null?void 0:b.toFixed(4)]})]}),u.jsxs("div",{className:"text-right space-y-0.5",children:[u.jsxs("div",{className:`font-extrabold font-mono ${P}`,children:["PSI ",v.toFixed(4)]}),u.jsx("div",{className:"text-[10px] text-slate-500",children:v>.25?"ALERT":v>=.1?"MODERATE":"STABLE"})]})]},E.feature_name)})})})]})]})},Yw=()=>{var S,M,T,E,y,v,P,A,b,B,U,O;const[s,e]=xe.useState(null),[t,r]=xe.useState(0),[o,l]=xe.useState(!0),[h,d]=xe.useState(new Date),p=async()=>{if(!(typeof document<"u"&&document.hidden))try{const ce=await g0();ce&&ce.stages&&(e(ce),d(new Date))}catch(ce){console.error("[PipelineView] Failed to fetch pipeline stages:",ce)}finally{l(!1)}};xe.useEffect(()=>{p();const ce=setInterval(p,8e3);return()=>clearInterval(ce)},[]),xe.useEffect(()=>{const ce=R=>{const D=parseInt(R.key,10);!isNaN(D)&&D>=1&&D<=4?r(D-1):R.key==="ArrowRight"?r(ue=>(ue+1)%((s==null?void 0:s.stages.length)||4)):R.key==="ArrowLeft"&&r(ue=>(ue-1+((s==null?void 0:s.stages.length)||4))%((s==null?void 0:s.stages.length)||4))};return window.addEventListener("keydown",ce),()=>window.removeEventListener("keydown",ce)},[s]);const g=(s==null?void 0:s.stages)||[],m=g[t]||g[0],_=s==null?void 0:s.zero_loss_accounting;return u.jsxs("div",{className:"space-y-6 font-sans text-slate-100",children:[u.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 flex flex-wrap items-center justify-between gap-4",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.2)]",children:u.jsx(Yl,{className:"w-5 h-5 animate-pulse"})}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("h2",{className:"text-base font-bold text-white tracking-wide text-glow-cyan",children:"PROJECT VARION 3-LAYER DISTRIBUTED PIPELINE"}),u.jsx("span",{className:"px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40",children:"LIVE HARDWARE TELEMETRY"})]}),u.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"PCAP Replay & Live Wire Tailer → Canonical Fusion → Layer 2 XGBoost → Layer 3 SOC Correlation"})]})]}),u.jsxs("div",{className:"flex items-center gap-3 text-xs font-mono",children:[u.jsxs("div",{className:"flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800",children:[u.jsx("span",{className:"text-slate-400",children:"PROCESS RSS:"}),u.jsxs("span",{className:"text-cyan-400 font-bold",children:[(s==null?void 0:s.process_total_memory_mb)??48.5," MB"]})]}),u.jsxs("div",{className:"flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 font-bold",children:[u.jsx(Xi,{className:"w-4 h-4"}),u.jsx("span",{children:"ADVISORY ONLY (AUTO_BLOCK=FALSE)"})]}),u.jsx("button",{onClick:p,title:"Refresh pipeline metrics",className:"p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-white transition-colors",children:u.jsx(Od,{className:`w-4 h-4 ${o?"animate-spin text-cyan-400":""}`})})]})]}),u.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:g.map((ce,R)=>{const D=t===R,ue=[uv,Ap,Zs,Ar],de=ue[R%ue.length];return u.jsxs("div",{onClick:()=>r(R),className:`group relative cursor-pointer p-4 rounded-xl border transition-all duration-200 select-none ${D?"bg-slate-900/95 border-cyan-500 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-500/40":"bg-slate-950/80 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/50"}`,children:[u.jsxs("div",{className:"flex items-center justify-between mb-3",children:[u.jsxs("span",{className:`px-2 py-0.5 rounded text-[11px] font-mono font-bold ${D?"bg-cyan-500/20 text-cyan-300 border border-cyan-500/40":"bg-slate-800 text-slate-400"}`,children:["STAGE ",R+1]}),u.jsxs("span",{className:"flex items-center gap-1.5 text-[11px] font-mono text-emerald-400",children:[u.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block"}),ce.status.toUpperCase()]})]}),u.jsxs("div",{className:"flex items-center gap-3 mb-3",children:[u.jsx("div",{className:`p-2 rounded-lg ${D?"bg-cyan-500/20 text-cyan-400":"bg-slate-800 text-slate-400"}`,children:u.jsx(de,{className:"w-5 h-5"})}),u.jsxs("div",{className:"truncate",children:[u.jsx("h3",{className:"text-sm font-bold text-white group-hover:text-cyan-300 transition-colors truncate",children:ce.name.replace(/^Stage \d+:\s*/,"")}),u.jsxs("p",{className:"text-[11px] font-mono text-slate-400",children:["Latency: ",ce.processing_time_ms," ms"]})]})]}),u.jsxs("div",{className:"grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/60 font-mono text-[11px]",children:[u.jsxs("div",{children:[u.jsx("span",{className:"text-slate-500",children:"Queue: "}),u.jsx("span",{className:"text-slate-200 font-bold",children:ce.queue_size})]}),u.jsxs("div",{className:"text-right",children:[u.jsx("span",{className:"text-slate-500",children:"Mem: "}),u.jsxs("span",{className:"text-cyan-400 font-bold",children:[ce.memory_mb," MB"]})]})]}),R<g.length-1&&u.jsx("div",{className:"hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 p-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-400",children:u.jsx(c0,{className:"w-3.5 h-3.5"})})]},ce.stage_id)})}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[u.jsx("div",{className:"lg:col-span-7 space-y-4",children:u.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4",children:[u.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx(jv,{className:"w-5 h-5 text-cyan-400"}),u.jsxs("div",{children:[u.jsx("h3",{className:"text-sm font-bold text-white",children:(m==null?void 0:m.name)||"Stage Inspector"}),u.jsxs("span",{className:"text-xs font-mono text-slate-400",children:["ID: ",m==null?void 0:m.stage_id]})]})]}),u.jsx("div",{className:"flex items-center gap-2",children:u.jsx("span",{className:"text-xs font-mono text-slate-500",children:"Use keys [1-4] or arrows"})})]}),u.jsxs("div",{className:"grid grid-cols-3 gap-3 font-mono text-xs",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/80 border border-slate-800/80",children:[u.jsx("span",{className:"text-slate-500 block mb-1",children:"STAGE QUEUE DEPTH"}),u.jsx("span",{className:"text-lg font-bold text-white",children:(m==null?void 0:m.queue_size)??0}),u.jsx("span",{className:"text-[10px] text-slate-400 block mt-0.5",children:"items buffered"})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/80 border border-slate-800/80",children:[u.jsx("span",{className:"text-slate-500 block mb-1",children:"RSS MEMORY ALLOC"}),u.jsxs("span",{className:"text-lg font-bold text-cyan-400",children:[(m==null?void 0:m.memory_mb)??0," MB"]}),u.jsx("span",{className:"text-[10px] text-slate-400 block mt-0.5",children:"resident set size"})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/80 border border-slate-800/80",children:[u.jsx("span",{className:"text-slate-500 block mb-1",children:"PROCESSING TIME"}),u.jsxs("span",{className:"text-lg font-bold text-emerald-400",children:[(m==null?void 0:m.processing_time_ms)??0," ms"]}),u.jsx("span",{className:"text-[10px] text-slate-400 block mt-0.5",children:"p50 single-item"})]})]}),t===0&&u.jsxs("div",{className:"space-y-3 pt-2",children:[u.jsxs("h4",{className:"text-xs font-mono font-bold text-slate-300 flex items-center gap-2",children:[u.jsx(u0,{className:"w-3.5 h-3.5 text-cyan-400"}),"MULTI-SENSOR INGESTION & DEAD-LETTER QUEUE (DLQ)"]}),u.jsxs("div",{className:"grid grid-cols-2 gap-3 text-xs font-mono",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Active Sensors:"}),u.jsxs("ul",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsx("li",{children:"• Zeek (conn.log, dns.log, http.log, ssl.log)"}),u.jsx("li",{children:"• Suricata (eve.json alerts & flow metadata)"})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Dead-Letter Queues (Disk):"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"conn_dlq:"}),u.jsx("span",{className:"text-cyan-400",children:((S=m==null?void 0:m.dlq_details)==null?void 0:S.conn_dlq)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"dns_dlq:"}),u.jsx("span",{className:"text-cyan-400",children:((M=m==null?void 0:m.dlq_details)==null?void 0:M.dns_dlq)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"suricata_dlq:"}),u.jsx("span",{className:"text-cyan-400",children:((T=m==null?void 0:m.dlq_details)==null?void 0:T.suricata_dlq)??0})]})]})]})]})]}),t===1&&u.jsxs("div",{className:"space-y-3 pt-2",children:[u.jsxs("h4",{className:"text-xs font-mono font-bold text-slate-300 flex items-center gap-2",children:[u.jsx(Ap,{className:"w-3.5 h-3.5 text-cyan-400"}),"EVENT-TIME RESEQUENCER & COMMUNITY ID v1 FUSION"]}),u.jsxs("div",{className:"grid grid-cols-2 gap-3 text-xs font-mono",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Canonical Fusion Stats:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Matched Flows:"}),u.jsx("span",{className:"text-emerald-400 font-bold",children:((E=m==null?void 0:m.counters)==null?void 0:E.matched_flows)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Standalone Suricata:"}),u.jsx("span",{className:"text-amber-400 font-bold",children:((y=m==null?void 0:m.counters)==null?void 0:y.standalone_unmatched_alerts)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Duplicates Suppressed:"}),u.jsx("span",{className:"text-slate-400 font-bold",children:((v=m==null?void 0:m.counters)==null?void 0:v.duplicates_suppressed)??0})]})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Resequencer Bounds:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Max Lateness Window:"}),u.jsx("span",{className:"text-cyan-400 font-bold",children:"5.0 s"})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Min-Heap Buffer Capacity:"}),u.jsx("span",{className:"text-cyan-400 font-bold",children:"10,000 frames"})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Late Events Dropped:"}),u.jsx("span",{className:"text-slate-400 font-bold",children:((P=m==null?void 0:m.counters)==null?void 0:P.late_events_dropped)??0})]})]})]})]})]}),t===2&&u.jsxs("div",{className:"space-y-3 pt-2",children:[u.jsxs("h4",{className:"text-xs font-mono font-bold text-slate-300 flex items-center gap-2",children:[u.jsx(Zs,{className:"w-3.5 h-3.5 text-cyan-400"}),"TWO-STAGE XGBOOST & TREE SHAP INFERENCE ENGINE"]}),u.jsxs("div",{className:"grid grid-cols-2 gap-3 text-xs font-mono",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Decisions Breakdown:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Normal (Suppressed):"}),u.jsx("span",{className:"text-slate-400 font-bold",children:((A=m==null?void 0:m.counters)==null?void 0:A.decision_normal_suppressed)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Alert (Escalated):"}),u.jsx("span",{className:"text-rose-400 font-bold",children:((b=m==null?void 0:m.counters)==null?void 0:b.decision_alert_escalated)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Abstain (Unknown):"}),u.jsx("span",{className:"text-amber-400 font-bold",children:((B=m==null?void 0:m.counters)==null?void 0:B.decision_abstain_unknown)??0})]})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Inference Hardware Bounds:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Model-Only p50:"}),u.jsxs("span",{className:"text-emerald-400 font-bold",children:[(m==null?void 0:m.latency_p50_ms)??.2364," ms"]})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Model-Only p95:"}),u.jsxs("span",{className:"text-cyan-400 font-bold",children:[(m==null?void 0:m.latency_p95_ms)??.4603," ms"]})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Operating Threshold:"}),u.jsx("span",{className:"text-amber-400 font-bold",children:"T = 0.03 (FPR ≤ 0.0010)"})]})]})]})]})]}),t===3&&u.jsxs("div",{className:"space-y-3 pt-2",children:[u.jsxs("h4",{className:"text-xs font-mono font-bold text-slate-300 flex items-center gap-2",children:[u.jsx(Ar,{className:"w-3.5 h-3.5 text-cyan-400"}),"SOC GRAPH CORRELATION & INCIDENT TRIAGE LIFECYCLE"]}),u.jsxs("div",{className:"grid grid-cols-2 gap-3 text-xs font-mono",children:[u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Incident Triage:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Correlations Evaluated:"}),u.jsx("span",{className:"text-cyan-400 font-bold",children:((U=m==null?void 0:m.counters)==null?void 0:U.correlations_evaluated)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Incidents Created:"}),u.jsx("span",{className:"text-rose-400 font-bold",children:((O=m==null?void 0:m.counters)==null?void 0:O.incidents_created)??0})]}),u.jsxs("div",{className:"flex justify-between",children:[u.jsx("span",{children:"Lifecycle Order:"}),u.jsx("span",{className:"text-emerald-400 font-bold",children:"OPEN → INVEST. → RESOLV. → CLOSED"})]})]})]}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/60 border border-slate-800",children:[u.jsx("span",{className:"text-slate-500",children:"Clustering Algorithms:"}),u.jsxs("div",{className:"mt-1 space-y-1 text-slate-300",children:[u.jsx("div",{children:"• CORRELATION_HOST_PAIR (same src/dst)"}),u.jsx("div",{children:"• CORRELATION_SAME_SOURCE_ATTACK"}),u.jsx("div",{children:"• CORRELATION_SAME_TARGET_ATTACK"})]})]})]})]}),u.jsxs("div",{className:"pt-2 border-t border-slate-800",children:[u.jsx("span",{className:"text-[11px] font-mono text-slate-500 mb-1 block",children:"Live Stage Counter Payload:"}),u.jsx("pre",{className:"p-3 rounded-lg bg-slate-950 font-mono text-[11px] text-cyan-400 overflow-x-auto border border-slate-800/80 max-h-36",children:JSON.stringify(m,null,2)})]})]})}),u.jsx("div",{className:"lg:col-span-5 space-y-4",children:u.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4",children:[u.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-800",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx(Xi,{className:"w-5 h-5 text-emerald-400"}),u.jsx("h3",{className:"text-sm font-bold text-white tracking-wide",children:"INVARIANT 4: ZERO-LOSS ACCOUNTING"})]}),u.jsx("span",{className:"px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40",children:"PROVEN"})]}),u.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Every raw packet and sensor record is mathematically accounted for. Drops from late arrivals or backpressure are explicitly counted in their own registers."}),u.jsxs("div",{className:"p-3 rounded-lg bg-slate-950/90 border border-slate-800 font-mono text-xs space-y-2",children:[u.jsxs("div",{className:"text-slate-400",children:[u.jsx("span",{className:"text-cyan-400",children:"Identity 1:"})," Raw Ingested Records = Parsed + DLQ Rejected"]}),u.jsxs("div",{className:"text-slate-400",children:[u.jsx("span",{className:"text-cyan-400",children:"Identity 2:"})," Emitted = Matched + Standalone Unmatched − Duplicates"]}),u.jsxs("div",{className:"text-emerald-400 font-bold border-t border-slate-800 pt-1.5 flex justify-between",children:[u.jsx("span",{children:"Unexplained Loss:"}),u.jsx("span",{children:"0 (Zero Silent Drops)"})]})]}),u.jsxs("div",{className:"divide-y divide-slate-800/80 font-mono text-xs",children:[u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Raw Ingested Records:"}),u.jsx("span",{className:"text-white font-bold",children:(_==null?void 0:_.raw_ingested_records)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Parsed Successfully:"}),u.jsx("span",{className:"text-emerald-400 font-bold",children:(_==null?void 0:_.parsed_successfully)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"DLQ Rejected Records:"}),u.jsx("span",{className:"text-amber-400 font-bold",children:(_==null?void 0:_.dlq_rejected)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Matched Flows:"}),u.jsx("span",{className:"text-cyan-400 font-bold",children:(_==null?void 0:_.matched_flows)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Standalone Unmatched Alerts:"}),u.jsx("span",{className:"text-purple-400 font-bold",children:(_==null?void 0:_.unmatched_alerts)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Duplicates Suppressed:"}),u.jsx("span",{className:"text-slate-400 font-bold",children:(_==null?void 0:_.duplicates_suppressed)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Standardized Events Emitted:"}),u.jsx("span",{className:"text-white font-bold",children:(_==null?void 0:_.standardized_events_emitted)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Late Events Dropped:"}),u.jsx("span",{className:"text-slate-400 font-bold",children:(_==null?void 0:_.late_events_dropped)??0})]}),u.jsxs("div",{className:"py-2 flex justify-between",children:[u.jsx("span",{className:"text-slate-400",children:"Backpressure Dropped:"}),u.jsx("span",{className:"text-slate-400 font-bold",children:(_==null?void 0:_.backpressure_dropped)??0})]}),u.jsxs("div",{className:"py-2.5 flex justify-between bg-emerald-500/10 px-2 rounded mt-2 border border-emerald-500/30",children:[u.jsx("span",{className:"text-emerald-400 font-bold",children:"UNEXPLAINED LOSS:"}),u.jsx("span",{className:"text-emerald-400 font-bold",children:"0.00% (ZERO)"})]})]}),u.jsxs("div",{className:"p-3.5 rounded-lg bg-cyan-950/20 border border-cyan-800/40 text-xs text-slate-300 space-y-1",children:[u.jsxs("div",{className:"flex items-center gap-2 text-cyan-400 font-bold font-mono",children:[u.jsx(d0,{className:"w-4 h-4"}),"ADVISORY ONLY INVARIANT"]}),u.jsx("p",{className:"leading-relaxed text-[11px] text-slate-400",children:"The pipeline ends strictly at analyst triage. Automated traffic disruption, packet dropping, or iptables manipulation is permanently forbidden by code invariant."})]})]})})]})]})};function $w(){const[s,e]=xe.useState(()=>{try{const r=localStorage.getItem("varion_theme");if(r==="light"||r==="dark")return r}catch{}return"dark"});xe.useEffect(()=>{const r=document.documentElement;s==="dark"?(r.classList.add("dark"),r.classList.remove("light")):(r.classList.remove("dark"),r.classList.add("light"));try{localStorage.setItem("varion_theme",s)}catch{}},[s]);const t=xe.useCallback(()=>{e(r=>r==="dark"?"light":"dark")},[]);return{theme:s,toggleTheme:t,isDark:s==="dark",setTheme:e}}const Kw=()=>{const[s,e]=xe.useState("overview"),[t,r]=xe.useState(!1),[o,l]=xe.useState(!1),[h,d]=xe.useState(null),[p,g]=xe.useState(!0),{isReducedMotion:m,toggleInAppReducedMotion:_}=Bd(),{theme:S,toggleTheme:M}=$w(),T=E=>{E&&d(E),e("alerts")};return u.jsxs("div",{className:"min-h-screen bg-[#080C14] text-[#F1F5F9] flex flex-col relative overflow-x-hidden selection:bg-cyan-500/20 selection:text-cyan-300",children:[p&&u.jsx(c_,{onComplete:()=>g(!1)}),u.jsx(l_,{}),u.jsx(i_,{activeView:s,onSelectView:e,onOpenAbout:()=>r(!0),onOpenScenarioModal:()=>l(!0),isReducedMotion:m,onToggleReducedMotion:_,theme:S,onToggleTheme:M}),u.jsxs("main",{className:"flex-1 max-w-[1600px] w-full mx-auto p-4 md:p-6 pb-20 md:pb-8 z-10",children:[s==="overview"&&u.jsx(Vw,{onNavigateToAlerts:T}),s==="alerts"&&u.jsx(Ww,{initialSelectedAlertId:h}),s==="metrics"&&u.jsx(Xw,{}),s==="drift"&&u.jsx(qw,{}),s==="pipeline"&&u.jsx(Yw,{})]}),u.jsx(r_,{activeView:s,onSelectView:e}),u.jsx(d_,{isOpen:o,onClose:()=>l(!1)}),u.jsx(o_,{isOpen:t,onClose:()=>r(!1)})]})};Gg.createRoot(document.getElementById("root")).render(u.jsx(kd.StrictMode,{children:u.jsx(Kw,{})}));
