(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ee=globalThis,te=ee.ShadowRoot&&(ee.ShadyCSS===void 0||ee.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,re=Symbol(),le=new WeakMap,i=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==re)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(te&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=le.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&le.set(t,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,re),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,re),s=(e,t)=>{if(te)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=ee.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},c=te?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:f,getOwnPropertySymbols:p,getPrototypeOf:m}=Object,e=globalThis,t=e.trustedTypes,ne=t?t.emptyScript:``,n=e.reactiveElementPolyfillSupport,ie=(e,t)=>e,ae={toAttribute(e,t){switch(t){case Boolean:e=e?ne:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},oe=(e,t)=>!l(e,t),se={attribute:!0,type:String,converter:ae,reflect:!1,useDefault:!1,hasChanged:oe};Symbol.metadata??=Symbol(`metadata`),e.litPropertyMetadata??=new WeakMap;var ce=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=se){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??se}static _$Ei(){if(this.hasOwnProperty(ie(`elementProperties`)))return;let e=m(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ie(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ie(`properties`))){let e=this.properties,t=[...f(e),...p(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?ae:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?ae:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??oe)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};ce.elementStyles=[],ce.shadowRootOptions={mode:`open`},ce[ie(`elementProperties`)]=new Map,ce[ie(`finalized`)]=new Map,n?.({ReactiveElement:ce}),(e.reactiveElementVersions??=[]).push(`2.1.2`);var r=globalThis,ue=e=>e,de=r.trustedTypes,et=de?de.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,tt=`$lit$`,h=`lit$${Math.random().toFixed(9).slice(2)}$`,nt=`?`+h,rt=`<${nt}>`,g=document,it=()=>g.createComment(``),at=e=>e===null||typeof e!=`object`&&typeof e!=`function`,ot=Array.isArray,st=e=>ot(e)||typeof e?.[Symbol.iterator]==`function`,ct=`[ 	
\f\r]`,lt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ut=/-->/g,dt=/>/g,_=RegExp(`>|${ct}(?:([^\\s"'>=/]+)(${ct}*=${ct}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`),en=/'/g,tn=/"/g,nn=/^(?:script|style|textarea|title)$/i,rn=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),v=rn(1),y=rn(2),b=Symbol.for(`lit-noChange`),x=Symbol.for(`lit-nothing`),an=new WeakMap,S=g.createTreeWalker(g,129);function on(e,t){if(!ot(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return et===void 0?t:et.createHTML(t)}var sn=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=lt;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===lt?c[1]===`!--`?o=ut:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=_):(nn.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=_):o=dt:o===_?c[0]===`>`?(o=i??lt,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?_:c[3]===`"`?tn:en):o===tn||o===en?o=_:o===ut||o===dt?o=lt:(o=_,i=void 0);let d=o===_&&e[t+1].startsWith(`/>`)?` `:``;a+=o===lt?n+rt:l>=0?(r.push(s),n.slice(0,l)+tt+n.slice(l)+h+d):n+h+(l===-2?t:d)}return[on(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},cn=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=sn(t,n);if(this.el=e.createElement(l,r),S.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=S.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(tt)){let t=u[o++],n=i.getAttribute(e).split(h),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?er:r[1]===`?`?tr:r[1]===`@`?nr:dn}),i.removeAttribute(e)}else e.startsWith(h)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(nn.test(i.tagName)){let e=i.textContent.split(h),t=e.length-1;if(t>0){i.textContent=de?de.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],it()),S.nextNode(),c.push({type:2,index:++a});i.append(e[t],it())}}}else if(i.nodeType===8){if(i.data===nt)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(h,e+1))!==-1;)c.push({type:7,index:a}),e+=h.length-1}}a++}}static createElement(e,t){let n=g.createElement(`template`);return n.innerHTML=e,n}};function C(e,t,n=e,r){if(t===b)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=at(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=C(e,i._$AS(e,t.values),i,r)),t}var ln=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??g).importNode(t,!0);S.currentNode=r;let i=S.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new un(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new rr(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=S.nextNode(),a++)}return S.currentNode=g,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},un=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=x,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=C(this,e,t),at(e)?e===x||e==null||e===``?(this._$AH!==x&&this._$AR(),this._$AH=x):e!==this._$AH&&e!==b&&this._(e):e._$litType$===void 0?e.nodeType===void 0?st(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==x&&at(this._$AH)?this._$AA.nextSibling.data=e:this.T(g.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=cn.createElement(on(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ln(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=an.get(e.strings);return t===void 0&&an.set(e.strings,t=new cn(e)),t}k(t){ot(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(it()),this.O(it()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=ue(e).nextSibling;ue(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},dn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=x,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=x}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=C(this,e,t,0),(a=!at(e)||e!==this._$AH&&e!==b)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=C(this,r[n+o],t,o))===b&&(s=this._$AH[o]),a||=!at(s)||s!==this._$AH[o],s===x?e=x:e!==x&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===x?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},er=class extends dn{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===x?void 0:e}},tr=class extends dn{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==x)}},nr=class extends dn{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=C(this,e,t,0)??x)===b)return;let n=this._$AH,r=e===x&&n!==x||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==x&&(n===x||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},rr=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){C(this,e)}},ir={M:tt,P:h,A:nt,C:1,L:sn,R:ln,D:st,V:C,I:un,H:dn,N:tr,U:nr,B:er,F:rr};(0,r.litHtmlPolyfillSupport)?.(cn,un),(r.litHtmlVersions??=[]).push(`3.3.3`);var ar=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new un(t.insertBefore(it(),e),e,void 0,n??{})}return i._$AI(e),i},or=globalThis,w=class extends ce{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ar(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return b}};w._$litElement$=!0,w.finalized=!0,or.litElementHydrateSupport?.({LitElement:w}),(0,or.litElementPolyfillSupport)?.({LitElement:w}),(or.litElementVersions??=[]).push(`4.2.2`);var T={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},sr=e=>(...t)=>({_$litDirective$:e,values:t}),cr=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:lr}=ir,ur=e=>e,dr=()=>document.createComment(``),ei=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new lr(r.insertBefore(dr(),i),r.insertBefore(dr(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=ur(e).nextSibling;ur(r).insertBefore(e,i),e=t}}}return n},E=(e,t,n=e)=>(e._$AI(t,n),e),ti={},ni=(e,t=ti)=>e._$AH=t,ri=e=>{e._$AR(),e._$AA.remove()},ii=sr(class extends cr{constructor(){super(...arguments),this.key=x}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(ni(e),this.key=t),n}}),ai={attribute:!0,type:String,converter:ae,reflect:!1,hasChanged:oe},oi=(e=ai,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function D(e){return(t,n)=>typeof n==`object`?oi(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function O(e){return D({...e,state:!0,attribute:!1})}var k=o`
  :host {
    box-sizing: border-box;
    max-inline-size: 100%;
    font-family: var(--dz-font-family-base);
    color: var(--dz-color-text-default);
    overflow-wrap: break-word;
  }

  :host([hidden]) {
    display: none !important;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  button,
  input,
  textarea,
  select {
    margin: 0;
    font: inherit;
    color: inherit;
  }

  :focus-visible {
    outline: 0.125rem solid var(--dz-color-border-focus);
    outline-offset: 0.125rem;
  }

  .unseen {
    position: absolute;
    overflow: hidden;
    inline-size: 0.0625rem;
    block-size: 0.0625rem;
    clip-path: inset(50%);
    white-space: nowrap;
  }
`,si=o`
  .bowl {
    display: grid;
    flex: none;
    place-items: center;
    inline-size: var(--tall);
    block-size: var(--tall);
    border-start-start-radius: 0.375rem;
    border-end-start-radius: 0.375rem;
    /* Half of the height and not more, or the browser makes the flat corners smaller too. */
    border-start-end-radius: calc(var(--tall) / 2);
    border-end-end-radius: calc(var(--tall) / 2);
  }
`,ci=o`
  .neutral {
    --soft: var(--dz-color-bg-neutral-hover);
    --ink: var(--dz-color-text-default);
    --fill: var(--dz-color-text-muted);
    --on: var(--dz-color-bg-default);
  }

  .brand {
    --soft: var(--dz-color-bg-brand-soft);
    --ink: var(--dz-color-text-brand);
    --fill: var(--dz-color-bg-brand);
    --on: var(--dz-color-text-on-brand);
  }

  .info {
    --soft: var(--dz-color-bg-info);
    --ink: var(--dz-color-text-info);
    --fill: var(--dz-color-text-info);
    --on: var(--dz-color-bg-default);
  }

  .success {
    --soft: var(--dz-color-bg-success);
    --ink: var(--dz-color-text-success);
    --fill: var(--dz-color-text-success);
    --on: var(--dz-color-bg-default);
  }

  .warning {
    --soft: var(--dz-color-bg-warning);
    --ink: var(--dz-color-text-warning);
    --fill: var(--dz-color-text-warning);
    --on: var(--dz-color-bg-default);
  }

  .danger,
  .error {
    --soft: var(--dz-color-bg-danger);
    --ink: var(--dz-color-text-danger);
    --fill: var(--dz-color-bg-danger-strong);
    --on: var(--dz-color-text-on-danger-strong);
  }
`,A=(e,t)=>e.find(e=>e===t)??e[0],li=[`medium`,`small`,`large`];function ui(e,t){let n=getComputedStyle(e).getPropertyValue(`--dz-motion-duration-${t}`).trim();return(parseFloat(n)||0)*(n.endsWith(`ms`)?1:1e3)}var di=0,ea=e=>`dz-${e}-${++di}`;function j(e,t){customElements.get(e)||customElements.define(e,t)}var ta={close:`M6.5 6.5l11 11M17.5 6.5l-11 11`,check:`M5.5 12.5l4.2 4.2L18.5 7.8`,minus:`M6.5 12h11`,down:`M6.5 9.5l5.5 5.5 5.5-5.5`,info:`M12 11v6M12 7.2v.1`,warning:`M12 6.5v7M12 17v.1`,upload:`M12 15.5V5M7.5 9.5L12 5l4.5 4.5M5 15v4h14v-4`,rise:`M6.5 17.5l11-11M9 6.5h8.5V15`,fall:`M6.5 6.5l11 11M9 17.5h8.5V9`},M=e=>v`<svg class="sign ${e}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">${y`<path d=${ta[e]} />`}</svg>`,na=e=>e===`success`?`check`:e===`warning`||e===`error`?`warning`:`info`,ra=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ia=class extends w{constructor(){super(...arguments),this.heading=``,this.open=!1,this.name=``}static{this.shadowRootOptions={...w.shadowRootOptions,delegatesFocus:!0}}toggle(){if(this.open=!this.open,this.open&&this.name){let e=this.getRootNode();for(let t of e.querySelectorAll(`dz-accordion[open]`))t!==this&&t.name===this.name&&(t.open=!1)}this.dispatchEvent(new Event(`toggle`))}render(){return v`<div class="item" part="item">
      <h3><button type="button" aria-expanded=${this.open?`true`:`false`} aria-controls="panel" @click=${this.toggle}><span>${this.heading}</span><span class="sign-box">${M(`down`)}</span></button></h3>
      <div class="panel" id="panel" part="panel" ?inert=${!this.open}><div class="inside"><div class="text"><slot></slot></div></div></div>
    </div>`}static{this.styles=[k,o`
      :host {
        display: block;
      }

      .item {
        border-block-end: 0.0625rem solid var(--dz-color-border-default);
      }

      h3 {
        margin: 0;
      }

      button {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        inline-size: 100%;
        min-block-size: 3.5rem;
        padding: 0.5rem 0;
        border: 0;
        border-radius: var(--dz-radius-medium);
        background: none;
        font-size: 1rem;
        font-weight: 600;
        line-height: 1.5;
        text-align: start;
        cursor: pointer;
      }

      .sign-box {
        display: grid;
        flex: none;
        place-items: center;
        inline-size: 1.75rem;
        block-size: 1.75rem;
        border-radius: 50%;
        color: var(--dz-color-text-muted);
        transition: background-color var(--dz-motion-duration-normal), color var(--dz-motion-duration-normal);
      }

      .sign {
        inline-size: 1.25rem;
        block-size: 1.25rem;
        transition: rotate var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      @media (hover: hover) {
        button:hover .sign-box {
          background-color: var(--dz-color-bg-neutral-hover);
        }
      }

      :host([open]) .sign-box {
        background-color: var(--dz-color-bg-brand-soft);
        color: var(--dz-color-text-brand);
      }

      :host([open]) .sign {
        rotate: 180deg;
      }

      .panel {
        display: grid;
        grid-template-rows: 0fr;
        visibility: hidden;
        transition: grid-template-rows var(--dz-motion-duration-move) var(--dz-motion-easing-standard), visibility var(--dz-motion-duration-move);
      }

      :host([open]) .panel {
        grid-template-rows: 1fr;
        visibility: visible;
      }

      .inside {
        min-block-size: 0;
        overflow: hidden;
      }

      .text {
        padding-block-end: 1.25rem;
        padding-inline-end: 2.75rem;
        line-height: 1.6;
        color: var(--dz-color-text-muted);
      }
    `]}};ra([D()],ia.prototype,`heading`,void 0),ra([D({type:Boolean,reflect:!0})],ia.prototype,`open`,void 0),ra([D({reflect:!0})],ia.prototype,`name`,void 0),j(`dz-accordion`,ia);var aa=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},oa=[`medium`,`small`,`large`],sa=[`neutral`,`blue`,`teal`,`green`,`orange`,`red`],ca=class extends w{constructor(){super(...arguments),this.src=``,this.name=``,this.size=`medium`,this.color=`neutral`,this.broken=!1}willUpdate(e){e.has(`src`)&&(this.broken=!1)}get letters(){let e=this.name.trim().split(/\s+/).filter(Boolean),t=[e[0],e.length>1?e.at(-1):``].map(e=>[...e??``][0]??``);return t.join(/\p{Script=Arabic}/u.test(t[0]??``)?`‌`:``).toUpperCase()}render(){let e=this.src&&!this.broken;return v`<span class="avatar ${A(oa,this.size)} ${A(sa,this.color)}" part="avatar" role=${this.name?`img`:x} aria-label=${this.name||x}>
      ${e?v`<img src=${this.src} alt="" @error=${()=>this.broken=!0} />`:this.letters}
    </span>`}static{this.styles=[k,o`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .avatar {
        display: grid;
        place-items: center;
        flex: none;
        inline-size: var(--box);
        block-size: var(--box);
        overflow: hidden;
        border-radius: 50%;
        background-color: var(--soft);
        color: var(--ink);
        font-size: calc(var(--box) * 0.36);
        font-weight: 600;
        line-height: 1;
      }

      .small {
        --box: 2rem;
      }

      .medium {
        --box: 2.75rem;
      }

      .large {
        --box: 4rem;
      }

      .neutral {
        --soft: var(--dz-color-bg-neutral-active);
        --ink: var(--dz-color-text-default);
      }

      .blue {
        --soft: light-dark(#cadbfe, #113091);
        --ink: light-dark(#113091, #cadbfe);
      }

      .teal {
        --soft: light-dark(#b7e6e1, #014743);
        --ink: light-dark(#014743, #b7e6e1);
      }

      .green {
        --soft: light-dark(#bde7ca, #024a28);
        --ink: light-dark(#024a28, #bde7ca);
      }

      .orange {
        --soft: light-dark(#f2d6ac, #523702);
        --ink: light-dark(#523702, #f2d6ac);
      }

      .red {
        --soft: light-dark(#ffcec3, #740f00);
        --ink: light-dark(#740f00, #ffcec3);
      }

      img {
        inline-size: 100%;
        block-size: 100%;
        object-fit: cover;
      }
    `]}};aa([D()],ca.prototype,`src`,void 0),aa([D()],ca.prototype,`name`,void 0),aa([D()],ca.prototype,`size`,void 0),aa([D()],ca.prototype,`color`,void 0),aa([O()],ca.prototype,`broken`,void 0),j(`dz-avatar`,ca);var la=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ua=[`neutral`,`primary`,`info`,`success`,`warning`,`error`],da=[`light`,`solid`],eo=class extends w{constructor(){super(...arguments),this.variant=`neutral`,this.look=`light`}render(){return v`<span class="badge ${A(ua,this.variant)} ${A(da,this.look)}" part="badge"><slot></slot></span>`}static{this.styles=[k,ci,o`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .badge {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        min-block-size: 1.625rem;
        padding-inline: 0.625rem;
        border-radius: var(--dz-radius-full);
        background-color: var(--soft);
        color: var(--ink);
        font-size: 0.875rem;
        font-weight: 500;
        line-height: 1.3;
        font-variant-numeric: tabular-nums;
      }

      .primary {
        --soft: var(--dz-color-bg-brand-soft);
        --ink: var(--dz-color-text-brand);
        --fill: var(--dz-color-bg-brand);
        --on: var(--dz-color-text-on-brand);
      }

      .solid {
        background-color: var(--fill);
        color: var(--on);
      }
    `]}};la([D()],eo.prototype,`variant`,void 0),la([D()],eo.prototype,`look`,void 0),j(`dz-badge`,eo);var to={close:{en:`Close`,ar:`إغلاق`},loading:{en:`Loading`,ar:`جارٍ التحميل`},required:{en:`required`,ar:`مطلوب`},missing:{en:`This is needed.`,ar:`هذا الحقل مطلوب.`},choose:{en:`Choose one.`,ar:`اختر واحدًا.`},file:{en:`Add a file.`,ar:`أضف ملفًا.`},email:{en:`Write a whole address, such as name@example.com.`,ar:`اكتب عنوانًا كاملًا مثل name@example.com.`},url:{en:`Write a whole address, such as https://example.com.`,ar:`اكتب رابطًا كاملًا مثل https://example.com.`},optional:{en:`Optional`,ar:`اختياري`},up:{en:`Up`,ar:`ارتفاع`},down:{en:`Down`,ar:`انخفاض`},remove:{en:`Remove`,ar:`إزالة`},more:{en:`More`,ar:`المزيد`},previous:{en:`Previous`,ar:`السابق`},next:{en:`Next`,ar:`التالي`},page:{en:`Page`,ar:`صفحة`},pages:{en:`Pages`,ar:`الصفحات`},path:{en:`You are here`,ar:`مكانك الحالي`},done:{en:`done`,ar:`اكتمل`},current:{en:`now`,ar:`الآن`},problem:{en:`problem`,ar:`مشكلة`},drop:{en:`Drop files here or choose them`,ar:`أفلت الملفات هنا أو اخترها`},unfit:{en:`A file was left out: its kind or its size does not fit.`,ar:`تُرك ملف لأن نوعه أو حجمه غير مناسب.`},code:{en:`Code`,ar:`الرمز`},notices:{en:`Notices`,ar:`الإشعارات`}},N=e=>{let t=e.closest(`[lang]`)?.getAttribute(`lang`)||document.documentElement.lang||`en`;return t===`ar`?`ar-u-nu-latn`:t},P=(e,t)=>to[t][N(e).startsWith(`ar`)?`ar`:`en`],no=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ro=class extends w{constructor(){super(...arguments),this.label=``}mark(){let e=[...this.children];e.forEach((t,n)=>{n===e.length-1?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`)})}render(){return v`<nav aria-label=${this.label||P(this,`path`)} part="nav"><slot @slotchange=${this.mark}></slot></nav>`}static{this.styles=[k,o`
      :host {
        display: block;
      }

      nav {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        font-size: 0.9375rem;
        line-height: 1.5;
      }

      ::slotted(*) {
        display: inline-flex;
        align-items: center;
        min-block-size: 2rem;
        color: var(--dz-color-text-muted) !important;
        text-decoration: none !important;
        text-underline-offset: 0.25rem;
      }

      ::slotted(:not(:last-child))::after {
        content: "";
        inline-size: 0.3125rem;
        block-size: 0.5rem;
        margin-inline: 0.625rem;
        border-start-end-radius: 0.25rem;
        border-end-end-radius: 0.25rem;
        background-color: var(--dz-color-border-strong);
      }

      ::slotted(:last-child) {
        font-weight: 500;
        color: var(--dz-color-text-default) !important;
      }

      @media (hover: hover) {
        ::slotted(:hover:not(:last-child)) {
          color: var(--dz-color-text-brand) !important;
          text-decoration: underline !important;
        }
      }
    `]}};no([D()],ro.prototype,`label`,void 0),j(`dz-breadcrumb`,ro);var F=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},io=[`primary`,`accent`,`secondary`,`destructive`],ao=[`fill`,`outline`,`subtle`],oo=[`large`,`medium`,`small`],I=class extends w{static{this.formAssociated=!0}static{this.shadowRootOptions={...w.shadowRootOptions,delegatesFocus:!0}}constructor(){super(),this.variant=`primary`,this.look=`fill`,this.size=`large`,this.type=`button`,this.label=``,this.disabled=!1,this.loading=!1,this.block=!1,this.internals=this.attachInternals(),this.stopWhenOff=e=>{(this.off||this.loading)&&(e.preventDefault(),e.stopImmediatePropagation())},this.addEventListener(`click`,this.stopWhenOff,{capture:!0})}get off(){return this.disabled||this.matches(`:disabled`)}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}press(e){let t=this.internals.form;t&&this.type!==`button`&&queueMicrotask(()=>{e.defaultPrevented||(this.type===`submit`?t.requestSubmit():t.reset())})}render(){let e=`button ${A(io,this.variant)} ${A(ao,this.look)} ${A(oo,this.size)}`,t=v`
      <span class="content"><slot name="start"></slot><span class="text"><slot></slot></span><slot name="end"></slot></span>
      ${this.loading?v`<span class="wait" aria-hidden="true"></span>`:x}
    `;return v`<button
      class=${e}
      part="button"
      type="button"
      ?disabled=${this.off}
      aria-disabled=${this.loading?`true`:x}
      aria-busy=${this.loading?`true`:x}
      aria-label=${this.loading?`${this.label||this.textContent?.trim()}, ${P(this,`loading`)}`:this.label||x}
      @click=${this.press}
    >${t}</button>`}static{this.styles=[k,o`
      :host {
        display: inline-block;
        vertical-align: middle;
      }

      :host([block]) {
        display: block;
      }

      .button {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        inline-size: 100%;
        min-block-size: var(--height);
        padding: 0.25rem var(--side);
        border: 0.0625rem solid transparent;
        border-radius: var(--dz-radius-medium);
        background-color: var(--ground);
        color: var(--letters);
        font-size: var(--font);
        font-weight: 500;
        line-height: 1.3;
        text-align: center;
        cursor: pointer;
        transition:
          background-color var(--dz-motion-duration-fast) var(--dz-motion-easing-standard),
          border-color var(--dz-motion-duration-fast) var(--dz-motion-easing-standard),
          scale var(--dz-motion-duration-fast) var(--dz-motion-easing-standard);
        -webkit-tap-highlight-color: transparent;
      }

      .large {
        --height: var(--dz-size-control-large);
        --side: 1.5rem;
        --font: 1rem;
      }

      .medium {
        --height: var(--dz-size-control-medium);
        --side: 1.125rem;
        --font: 0.9375rem;
      }

      .small {
        --height: var(--dz-size-control-small);
        --side: 0.875rem;
        --font: 0.875rem;
      }

      /* Each variant brings its colors. The looks below choose among them. */
      .primary {
        --ground: var(--dz-color-text-default);
        --hover: color-mix(in oklab, var(--dz-color-text-default) 84%, var(--dz-color-bg-default));
        --active: color-mix(in oklab, var(--dz-color-text-default) 72%, var(--dz-color-bg-default));
        --letters: var(--dz-color-bg-default);
        --quiet: var(--dz-color-text-default);
      }

      .accent {
        --ground: var(--dz-color-bg-brand);
        --hover: var(--dz-color-bg-brand-hover);
        --active: var(--dz-color-bg-brand-active);
        --letters: var(--dz-color-text-on-brand);
        --quiet: var(--dz-color-text-brand);
      }

      .secondary {
        --ground: var(--dz-color-bg-neutral-hover);
        --hover: var(--dz-color-bg-neutral-active);
        --active: var(--dz-color-bg-neutral-active);
        --letters: var(--dz-color-text-default);
        --quiet: var(--dz-color-text-default);
      }

      .destructive {
        --ground: var(--dz-color-bg-danger-strong);
        --hover: var(--dz-color-bg-danger-strong-hover);
        --active: var(--dz-color-bg-danger-strong-active);
        --letters: var(--dz-color-text-on-danger-strong);
        --quiet: var(--dz-color-text-danger);
      }

      .outline,
      .subtle {
        --ground: transparent;
        --hover: color-mix(in oklab, var(--quiet) 9%, transparent);
        --active: color-mix(in oklab, var(--quiet) 16%, transparent);
        --letters: var(--quiet);
      }

      .outline {
        border-color: var(--dz-color-border-strong);
      }

      @media (hover: hover) {
        .button:hover:not(:disabled, [aria-disabled]) {
          background-color: var(--hover);
        }
      }

      .button:active:not(:disabled, [aria-disabled]) {
        background-color: var(--active);
        scale: 0.98;
      }

      .content {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        transition: opacity var(--dz-motion-duration-fast);
      }

      .text {
        min-inline-size: 0;
      }

      ::slotted(svg) {
        flex: none;
        inline-size: 1.25em;
        block-size: 1.25em;
      }

      :host(:disabled) .button {
        border-color: transparent;
        background-color: var(--dz-color-bg-disabled);
        color: var(--dz-color-text-disabled);
        cursor: not-allowed;
      }

      :host([loading]) .button {
        cursor: progress;
      }

      :host([loading]) .content {
        opacity: 0;
      }

      /* A quarter of the bowl of the mark, turning. */
      .wait {
        position: absolute;
        inline-size: 1.125rem;
        block-size: 1.125rem;
        border: 0.1875rem solid color-mix(in oklab, currentColor 28%, transparent);
        border-block-start-color: currentColor;
        border-radius: 50%;
        animation: turn 900ms linear infinite;
      }

      @keyframes turn {
        to {
          rotate: 1turn;
        }
      }

      @media (forced-colors: active) {
        .button {
          border-color: ButtonText;
        }
      }
    `]}};F([D()],I.prototype,`variant`,void 0),F([D()],I.prototype,`look`,void 0),F([D()],I.prototype,`size`,void 0),F([D()],I.prototype,`type`,void 0),F([D()],I.prototype,`label`,void 0),F([D({type:Boolean,reflect:!0})],I.prototype,`disabled`,void 0),F([D({type:Boolean,reflect:!0})],I.prototype,`loading`,void 0),F([D({type:Boolean,reflect:!0})],I.prototype,`block`,void 0),j(`dz-button`,I);var so=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},co=[`plain`,`soft`,`outline`],lo=class extends w{constructor(){super(...arguments),this.look=`plain`,this.filled=new Set}note(e){let t=e.target,n=new Set(this.filled);t.assignedNodes().length?n.add(t.name):n.delete(t.name),this.filled=n}place(e){return v`<div class=${e} part=${e} ?hidden=${!this.filled.has(e)}><slot name=${e} @slotchange=${this.note}></slot></div>`}render(){return v`<div class="card ${A(co,this.look)}" part="card">
      ${this.place(`media`)}
      <div class="body" part="body">
        <div class="head">${this.place(`title`)}${this.place(`subtitle`)}</div>
        <slot></slot>
        ${this.place(`footer`)}
      </div>
    </div>`}static{this.styles=[k,o`
      :host {
        display: block;
      }

      [hidden] {
        display: none !important;
      }

      .card {
        display: flex;
        flex-direction: column;
        block-size: 100%;
        overflow: hidden;
        border: 0.0625rem solid transparent;
        border-radius: var(--dz-radius-2xlarge);
      }

      .outline {
        border-color: var(--dz-color-border-default);
        background-color: var(--dz-color-bg-default);
      }

      .soft {
        background-color: var(--dz-color-bg-subtle);
      }

      .body {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 0.75rem;
        padding: 1.25rem;
        line-height: 1.6;
      }

      .plain .body {
        padding-inline: 0;
      }

      .plain .media {
        overflow: hidden;
        border-radius: var(--dz-radius-2xlarge);
      }

      ::slotted(:is([slot='title'], [slot='subtitle'], p)) {
        margin: 0;
      }

      ::slotted([slot='title']) {
        font-size: 1.125rem;
        font-weight: 600;
        line-height: 1.4;
      }

      ::slotted([slot='subtitle']) {
        color: var(--dz-color-text-muted);
        font-size: 0.875rem;
      }

      .media ::slotted(*) {
        display: block;
        inline-size: 100%;
      }

      .footer {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem;
        margin-block-start: auto;
        padding-block-start: 0.25rem;
      }
    `]}};so([D()],lo.prototype,`look`,void 0),so([O()],lo.prototype,`filled`,void 0),j(`dz-card`,lo);var L=sr(class extends cr{constructor(e){if(super(e),e.type!==T.PROPERTY&&e.type!==T.ATTRIBUTE&&e.type!==T.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(e.strings!==void 0)throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===b||t===x)return t;let n=e.element,r=e.name;if(e.type===T.PROPERTY){if(t===n[r])return b}else if(e.type===T.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return b}else if(e.type===T.ATTRIBUTE&&n.getAttribute(r)===t+``)return b;return ni(e),t}}),R=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},z=class extends w{static{this.formAssociated=!0}static{this.shadowRootOptions={...w.shadowRootOptions,delegatesFocus:!0}}constructor(){super(),this.label=``,this.help=``,this.error=``,this.name=``,this.required=!1,this.disabled=!1,this.refusal=``,this.internals=this.attachInternals(),this.showRefusal=e=>{e.preventDefault(),this.refusal=this.internals.validationMessage;let t=this.form?.querySelector(`:invalid:not(fieldset)`);t&&t!==this||this.focus()},this.addEventListener(`invalid`,this.showRefusal)}get form(){return this.internals.form}get validity(){return this.internals.validity}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}get control(){return this.renderRoot.querySelector(`input, textarea, select`)}focus(e){this.control?.focus(e)}get off(){return this.disabled||this.matches(`:disabled`)}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}formResetCallback(){this.startAgain(),this.refusal=``}updated(e){this.tellForm()}tellForm(){let{control:e}=this;this.internals.setFormValue(this.formValue(),null),e&&(this.error?this.internals.setValidity({customError:!0},this.error,e):e.validity.valid?this.internals.setValidity({}):this.internals.setValidity(e.validity,this.reason(e),e),this.validity.valid&&(this.refusal=``))}reason({type:e,validity:t,validationMessage:n}){return t.valueMissing?P(this,e===`select-one`?`choose`:`missing`):t.typeMismatch&&e===`email`?P(this,`email`):t.typeMismatch&&e===`url`?P(this,`url`):n}answered(){this.refusal=``}pass(e){e.composed||this.dispatchEvent(new Event(e.type,{bubbles:!0}))}get wrong(){return this.error||this.refusal}drawLabel(e){return this.label?v`<label class="label" part="label" for=${e}>${this.label}${this.required?v`<span class="star" aria-hidden="true">*</span>`:x}</label>`:x}drawNote(){let{wrong:e}=this;return v`<div class="note ${e?`is-wrong`:``}" id="note" part="note" aria-live="polite" ?hidden=${!e&&!this.help}>
      ${e?M(`warning`):x}<span>${e||this.help}</span>
    </div>`}get spokenName(){return!this.label&&this.ariaLabel||x}get spokenRequired(){return P(this,`required`)}};R([D()],z.prototype,`label`,void 0),R([D()],z.prototype,`help`,void 0),R([D()],z.prototype,`error`,void 0),R([D({reflect:!0})],z.prototype,`name`,void 0),R([D({type:Boolean,reflect:!0})],z.prototype,`required`,void 0),R([D({type:Boolean,reflect:!0})],z.prototype,`disabled`,void 0),R([O()],z.prototype,`refusal`,void 0);var B=o`
  :host {
    display: block;
  }

  .label {
    display: inline-block;
    margin-block-end: 0.375rem;
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.6;
  }

  .star {
    margin-inline-start: 0.25rem;
    color: var(--dz-color-text-danger);
  }

  .note {
    display: flex;
    align-items: flex-start;
    gap: 0.25rem;
    margin-block-start: 0.375rem;
    font-size: 0.875rem;
    line-height: 1.6;
    color: var(--dz-color-text-muted);
  }

  .note[hidden] {
    display: none;
  }

  .note .sign {
    flex: none;
    inline-size: 1.125rem;
    block-size: 1.375rem;
  }

  .note.is-wrong {
    color: var(--dz-color-text-danger);
    animation: notice var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
  }

  @keyframes notice {
    from {
      opacity: 0;
      translate: 0 -0.25rem;
    }
  }

  /* The box that is filled in, and its states. */
  .box {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    min-block-size: var(--height);
    padding-inline: 0.875rem;
    border: 0.0625rem solid var(--dz-color-border-strong);
    border-radius: var(--dz-radius-large);
    background-color: var(--dz-color-bg-default);
    font-size: 1rem;
    transition:
      border-color var(--dz-motion-duration-fast) var(--dz-motion-easing-standard),
      box-shadow var(--dz-motion-duration-fast) var(--dz-motion-easing-standard);
  }

  .small {
    --height: var(--dz-size-control-small);
  }

  .medium {
    --height: var(--dz-size-control-medium);
  }

  .large {
    --height: var(--dz-size-control-large);
  }

  .box.small {
    font-size: 0.875rem;
  }

  .box:focus-within {
    border-color: var(--dz-color-border-focus);
    box-shadow: 0 0 0 0.1875rem color-mix(in oklab, var(--dz-color-border-focus) 24%, transparent);
  }

  .box.is-wrong {
    border-color: var(--dz-color-text-danger);
  }

  .box.is-wrong:focus-within {
    box-shadow: 0 0 0 0.1875rem color-mix(in oklab, var(--dz-color-text-danger) 24%, transparent);
  }

  .box :is(input, textarea, select) {
    flex: 1;
    min-inline-size: 0;
    inline-size: 100%;
    padding: 0;
    border: 0;
    outline: 0;
    background: none;
    line-height: 1.5;
  }

  ::placeholder {
    color: var(--dz-color-text-muted);
    opacity: 1;
  }

  ::slotted(svg) {
    flex: none;
    inline-size: 1.25rem;
    block-size: 1.25rem;
    color: var(--dz-color-text-muted);
  }

  :host(:disabled) {
    color: var(--dz-color-text-disabled);
  }

  :host(:disabled) .box {
    border-color: var(--dz-color-border-default);
    background-color: var(--dz-color-bg-disabled);
  }

  :host(:disabled) :is(input, textarea, select, label) {
    cursor: not-allowed;
  }

  /* An old iPhone zooms into a field with small letters. */
  @media (pointer: coarse) {
    .box.small {
      font-size: 1rem;
    }
  }

  @media (forced-colors: active) {
    .box:focus-within {
      outline: 0.125rem solid Highlight;
    }
  }
`,uo=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},es=class extends z{constructor(){super(...arguments),this.checked=!1,this.value=`on`}formValue(){return this.checked?this.value:null}startAgain(){this.checked=this.hasAttribute(`checked`)}changed(e){this.checked=e.target.checked,this.answered(),this.pass(e)}drawCheck(e,t,n=!1){return v`
      <label class="row" part="row">
        <span class="mark ${this.wrong?`is-wrong`:``}" part="mark">
          <input
            type="checkbox"
            role=${e||x}
            .checked=${L(this.checked)}
            .indeterminate=${L(n)}
            ?required=${this.required}
            ?disabled=${this.off}
            aria-label=${this.label||x}
            aria-invalid=${this.wrong?`true`:x}
            aria-describedby="note"
            @change=${this.changed}
          />
          ${t}
        </span>
        <span class="text"><slot></slot></span>
      </label>
      ${this.drawNote()}
    `}};uo([D({type:Boolean})],es.prototype,`checked`,void 0),uo([D()],es.prototype,`value`,void 0);var ts=o`
  :host {
    display: block;
    inline-size: fit-content;
  }

  .row {
    display: flex;
    align-items: flex-start;
    gap: 0.625rem;
    min-block-size: 1.5rem;
    font-size: 1rem;
    line-height: 1.6;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  .mark {
    position: relative;
    display: inline-flex;
    flex: none;
  }

  /* As large as a finger needs, without moving anything. */
  input {
    position: absolute;
    z-index: 1;
    inset: -0.625rem;
    inline-size: auto;
    min-inline-size: calc(100% + 1.25rem);
    min-block-size: calc(100% + 1.25rem);
    opacity: 0;
    cursor: inherit;
  }

  input:focus-visible + * {
    outline: 0.125rem solid var(--dz-color-border-focus);
    outline-offset: 0.125rem;
  }

  .note {
    margin-block-start: 0.125rem;
  }

  :host(:disabled) .row {
    color: var(--dz-color-text-muted);
    cursor: not-allowed;
  }
`,ns=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},rs=class extends es{constructor(){super(...arguments),this.indeterminate=!1}changed(e){this.indeterminate=!1,super.changed(e)}render(){return this.drawCheck(``,v`<span class="square">${M(this.indeterminate?`minus`:`check`)}</span>`,this.indeterminate)}static{this.styles=[k,B,ts,o`
      .square {
        display: grid;
        place-items: center;
        inline-size: 1.25rem;
        block-size: 1.25rem;
        margin-block: 0.1875rem;
        border: 0.09375rem solid var(--dz-color-border-strong);
        border-radius: 0.375rem;
        background-color: var(--dz-color-bg-default);
        color: var(--dz-color-text-on-brand);
        transition: background-color var(--dz-motion-duration-fast), border-color var(--dz-motion-duration-fast);
      }

      .sign {
        inline-size: 1rem;
        block-size: 1rem;
        stroke-width: 3;
        stroke-dasharray: 24;
        stroke-dashoffset: 24;
        transition: stroke-dashoffset var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      :is(:checked, :indeterminate) + .square {
        border-color: var(--dz-color-bg-brand);
        background-color: var(--dz-color-bg-brand);
      }

      :is(:checked, :indeterminate) + .square .sign {
        stroke-dashoffset: 0;
      }

      .is-wrong .square {
        border-color: var(--dz-color-text-danger);
      }

      :disabled + .square {
        opacity: 0.55;
      }

      @media (hover: hover) {
        .row:hover :enabled + .square {
          border-color: var(--dz-color-bg-brand);
        }
      }

      @media (forced-colors: active) {
        :is(:checked, :indeterminate) + .square {
          background-color: Highlight;
        }
      }
    `]}};ns([D({type:Boolean})],rs.prototype,`indeterminate`,void 0),j(`dz-checkbox`,rs);var is=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},as=class extends w{constructor(){super(...arguments),this.heading=``,this.open=!1,this.locked=!1,this.hasFooter=!1,this.from=null}get window(){return this.renderRoot.querySelector(`dialog`)}show(){this.open=!0}close(){this.open=!1}updated(e){if(!e.has(`open`))return;let{window:t}=this;this.open&&!t?.open?t?.showModal():!this.open&&t?.open&&t.close()}disconnectedCallback(){super.disconnectedCallback(),this.open=!1}closed(){this.open=!1,this.dispatchEvent(new Event(`close`))}cancel(e){this.locked&&e.preventDefault()}press(e){let{window:t}=this;!this.locked&&e.target===t&&this.from===t&&this.close()}render(){return v`<dialog
      part="dialog"
      aria-labelledby=${this.heading?`heading`:x}
      @close=${this.closed}
      @cancel=${this.cancel}
      @pointerdown=${e=>this.from=e.target}
      @click=${this.press}
    >
      <div class="sheet">
        <div class="head">
          ${this.heading?v`<h2 id="heading" part="heading">${this.heading}</h2>`:x}
          ${this.locked?x:v`<button type="button" aria-label=${P(this,`close`)} @click=${this.close}>${M(`close`)}</button>`}
        </div>
        <div class="body" part="body"><slot></slot></div>
        <div class="foot" part="footer" ?hidden=${!this.hasFooter}><slot name="footer" @slotchange=${e=>this.hasFooter=e.target.assignedNodes().length>0}></slot></div>
      </div>
    </dialog>`}static{this.styles=[k,o`
      :host {
        display: contents;
      }

      dialog {
        inline-size: min(30rem, calc(100vw - 2rem));
        max-block-size: min(44rem, calc(100dvh - 2rem));
        padding: 0;
        border: 0.0625rem solid var(--dz-color-border-default);
        border-radius: var(--dz-radius-2xlarge);
        background-color: var(--dz-color-bg-default);
        color: var(--dz-color-text-default);
        box-shadow: 0 1.5rem 4rem -1rem rgb(0 0 0 / 0.4);
        opacity: 0;
        translate: 0 1.5rem;
        transition: opacity var(--dz-motion-duration-normal), translate var(--dz-motion-duration-normal) var(--dz-motion-easing-standard), overlay var(--dz-motion-duration-normal) allow-discrete, display var(--dz-motion-duration-normal) allow-discrete;
      }

      dialog[open] {
        opacity: 1;
        translate: 0 0;
      }

      @starting-style {
        dialog[open] {
          opacity: 0;
          translate: 0 1.5rem;
        }
      }

      dialog::backdrop {
        background-color: rgb(0 0 0 / 0.5);
        animation: dim var(--dz-motion-duration-normal);
      }

      @keyframes dim {
        from {
          opacity: 0;
        }
      }

      .sheet {
        padding: 1.5rem;
      }

      .head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 1rem;
      }

      h2 {
        margin: 0;
        font-size: 1.25rem;
        font-weight: 600;
        line-height: 1.5;
      }

      .head button {
        display: grid;
        flex: none;
        place-items: center;
        inline-size: 2.25rem;
        block-size: 2.25rem;
        margin: -0.1875rem;
        margin-inline-start: auto;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: none;
        color: var(--dz-color-text-muted);
        cursor: pointer;
      }

      .head .sign {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      @media (hover: hover) {
        .head button:hover {
          background-color: var(--dz-color-bg-neutral-hover);
        }
      }

      .body {
        margin-block-start: 0.5rem;
        line-height: 1.6;
      }

      .foot {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 0.5rem;
        margin-block-start: 1.5rem;
      }

      .foot[hidden] {
        display: none;
      }

      @media (max-width: 32rem) {
        dialog {
          inline-size: 100%;
          max-inline-size: 100%;
          margin-block-end: 0;
          border-radius: 1.5rem 1.5rem 0 0;
        }

        .sheet {
          padding-block-end: max(1.5rem, env(safe-area-inset-bottom));
        }
      }
    `]}};is([D()],as.prototype,`heading`,void 0),is([D({type:Boolean,reflect:!0})],as.prototype,`open`,void 0),is([D({type:Boolean})],as.prototype,`locked`,void 0),is([O()],as.prototype,`hasFooter`,void 0),j(`dz-dialog`,as);var os=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ss=[`search`,`inbox`,`cart`,`done`,`none`],cs=`M0 40A40 40 0 0 1 40 0V18A22 22 0 0 0 18 40Z`,ls={b:`brand`,s:`soft`,w:`warm`,i:`ink`},us={search:`. s0 b1 . . s1 . / s3 w2 . . . b0 s1 / b0 s1 . . . s2 w3 / . s3 i2 . b3 s2 .`,inbox:`. . s0 b1 s0 . . / s0 b1 . . . w0 s1 / s3 w2 . . . b3 s2 / . s0 i1 . s0 b1 .`,cart:`s0 w1 . . s0 . . / s3 b2 . . . b1 s2 / . s0 . . . s3 w2 / i3 b2 s1 . s3 b2 .`,done:`s0 b1 . . . b0 s1 / b3 w2 . . . w3 b2 / b0 w1 . . . w0 b1 / s3 b2 . . . b3 s2`},ds={search:y`<g class="roam"><circle class="paper line" cx="-4" cy="-4" r="22"/><path class="glint" d="M-17 -5A13 13 0 0 1 -4 -17"/><path class="line heavy" d="M13 13L28 28"/></g>`,inbox:y`<path class="paper line" d="M-32 4L-22 -18H22L32 4V22A6 6 0 0 1 26 28H-26A6 6 0 0 1 -32 22Z"/><g class="fall"><path class="warm line" d="M-14 -38H8L14 -32V-10H-14Z"/><path class="line" d="M-7 -28H4M-7 -20H7"/></g><path class="brand line" d="M-32 4H-13C-11 13 11 13 13 4H32V22A6 6 0 0 1 26 28H-26A6 6 0 0 1 -32 22Z"/>`,cart:y`<g class="roll"><path class="line" d="M-36 -24H-27L-18 12H20"/><path class="brand line" d="M-25 -16H30L23 5H-20Z"/><circle class="paper line" cx="-12" cy="23" r="6"/><circle class="paper line" cx="15" cy="23" r="6"/></g>`,done:y`<circle class="brand line" r="28"/><path class="check" d="M-12 1L-3 10L13 -9"/>`},ec=class extends w{constructor(){super(...arguments),this.heading=``,this.text=``,this.picture=`search`}drawWall(e){return(us[e]??``).split(` / `).flatMap((e,t)=>e.split(` `).map((e,n)=>{let r=ls[e[0]];return r?y`<g transform="translate(${n*40} ${t*40})"><path class="tile ${r}" data-turn=${Number(e[1])} data-at=${n+t} d=${cs} /></g>`:y``}))}updated(){this.renderRoot.querySelectorAll(`.tile`).forEach(e=>{e.style.setProperty(`--turn`,`${Number(e.dataset.turn)*90}deg`),e.style.setProperty(`--at`,e.dataset.at??`0`)})}render(){let e=A(ss,this.picture);return v`<div class="place" part="place">
      ${e===`none`?x:v`<svg class="scene" part="picture" viewBox="0 0 280 160" aria-hidden="true">${this.drawWall(e)}${y`<g transform="translate(140 80)"><circle class="plate" r="54" />${ds[e]}</g>`}</svg>`}
      ${this.heading?v`<h3 part="heading">${this.heading}</h3>`:x}
      ${this.text?v`<p part="text">${this.text}</p>`:x}
      <slot></slot>
      <div class="actions"><slot name="actions"></slot></div>
    </div>`}static{this.styles=[k,o`
      :host {
        display: block;
      }

      .place {
        display: grid;
        justify-items: center;
        gap: 0.5rem;
        padding: 1rem;
        text-align: center;
      }

      /* The wall. The tiles turn into their places, and turn again under the mouse. */
      .scene {
        inline-size: min(17.5rem, 100%);
        block-size: auto;
        margin-block-end: 1rem;
        overflow: visible;
      }

      .tile {
        transform-box: fill-box;
        transform-origin: center;
        rotate: var(--turn);
        transition: rotate calc(var(--dz-motion-duration-slow) * 1.5) calc(var(--at) * 35ms) var(--dz-motion-easing-standard);
        animation: settle calc(var(--dz-motion-duration-slow) * 2) calc(var(--at) * 50ms) var(--dz-motion-easing-standard) backwards;
      }

      @media (hover: hover) {
        .scene:hover .tile {
          rotate: calc(var(--turn) + 180deg);
        }
      }

      .brand {
        fill: var(--dz-color-bg-brand);
      }

      .soft {
        fill: color-mix(in oklab, var(--dz-color-bg-brand) 20%, var(--dz-color-bg-default));
      }

      .warm {
        fill: var(--dz-color-ochre-400);
      }

      .ink {
        fill: var(--dz-color-text-default);
      }

      .plate,
      .paper {
        fill: var(--dz-color-bg-default);
      }

      /* The drawing in the middle. */
      .line,
      .glint,
      .check {
        stroke: var(--dz-color-text-default);
        stroke-width: 3.5;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      path.line:not(.brand, .warm, .paper),
      .glint,
      .check {
        fill: none;
      }

      .line.heavy {
        stroke-width: 8;
      }

      .glint {
        stroke: var(--dz-color-ochre-400);
      }

      .check {
        stroke: var(--dz-color-text-on-brand);
        stroke-width: 6;
      }

      .roam {
        animation: roam 3.6s 700ms ease-in-out 2;
      }

      .fall {
        animation: fall 1.4s 500ms var(--dz-motion-easing-standard) backwards;
      }

      .roll {
        animation: roll 1.5s 300ms var(--dz-motion-easing-standard) backwards;
      }

      @keyframes settle {
        from {
          opacity: 0;
          rotate: calc(var(--turn) - 180deg);
          scale: 0.4;
        }
      }

      @keyframes roam {
        25% {
          translate: 0.75rem -0.5rem;
        }

        50% {
          translate: 0.25rem 0.625rem;
        }

        75% {
          translate: -0.75rem -0.25rem;
        }
      }

      @keyframes fall {
        from {
          opacity: 0;
          translate: 0 -2rem;
          rotate: -14deg;
        }
      }

      @keyframes roll {
        from {
          opacity: 0;
          translate: -4.5rem 0;
        }
      }

      h3,
      p {
        margin: 0;
      }

      h3 {
        font-size: 1.25rem;
        font-weight: 600;
        line-height: 1.4;
      }

      p {
        max-inline-size: 26rem;
        line-height: 1.6;
        color: var(--dz-color-text-muted);
      }

      .actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0.5rem;
        margin-block-start: 0.75rem;
      }

      @media (prefers-reduced-motion: reduce) {
        .scene * {
          animation: none;
          transition: none;
        }
      }
    `]}};os([D()],ec.prototype,`heading`,void 0),os([D()],ec.prototype,`text`,void 0),os([D()],ec.prototype,`picture`,void 0),j(`dz-empty-state`,ec);var tc=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},V=class extends z{constructor(){super(...arguments),this.text=``,this.accept=``,this.multiple=!1,this.limit=0,this.files=[],this.over=!1}formValue(){return null}startAgain(){this.files=[]}tellForm(){let e=new FormData;if(this.name)for(let t of this.files)e.append(this.name,t);this.internals.setFormValue(this.files.length?e:null);let{control:t}=this;this.error?this.internals.setValidity({customError:!0},this.error,t??void 0):this.required&&!this.files.length?this.internals.setValidity({valueMissing:!0},P(this,`file`),t??void 0):this.internals.setValidity({})}fits(e){if(this.limit>0&&e.size>this.limit*1e6)return!1;let t=this.accept.split(`,`).map(e=>e.trim().toLowerCase()).filter(Boolean);return!t.length||t.some(t=>t.startsWith(`.`)?e.name.toLowerCase().endsWith(t):t.endsWith(`/*`)?e.type.startsWith(t.slice(0,-1)):e.type===t)}take(e){let t=[...e??[]],n=t.filter(e=>this.fits(e));t.length&&!this.off&&(n.length?(this.files=this.multiple?[...this.files,...n]:n.slice(0,1),this.refusal=n.length<t.length?P(this,`unfit`):``,this.dispatchEvent(new Event(`change`,{bubbles:!0}))):this.refusal=P(this,`unfit`))}drop(e){e.preventDefault(),this.over=!1,this.take(e.dataTransfer?.files)}leave(e){this.files=this.files.filter(t=>t!==e),this.dispatchEvent(new Event(`change`,{bubbles:!0})),this.focus()}sizeOf(e){let t=e.size>=1e6,n={style:`unit`,unit:t?`megabyte`:`kilobyte`,maximumFractionDigits:+!!t};return new Intl.NumberFormat(N(this),n).format(e.size/(t?1e6:1e3))}render(){return v`
      ${this.drawLabel(`field`)}
      <div
        class="area ${this.over?`is-over`:``} ${this.wrong?`is-wrong`:``}"
        part="area"
        @dragover=${e=>{e.preventDefault(),this.over=!this.off}}
        @dragleave=${()=>this.over=!1}
        @drop=${this.drop}
      >
        <span class="bowl">${M(`upload`)}</span>
        <span class="text">${this.text||P(this,`drop`)}</span>
        <input
          id="field"
          type="file"
          accept=${this.accept||x}
          ?multiple=${this.multiple}
          ?disabled=${this.off}
          aria-label=${this.label?x:this.text||P(this,`drop`)}
          aria-describedby="note"
          @change=${e=>{let t=e.target;this.take(t.files),t.value=``}}
        />
      </div>
      ${this.files.length?v`<ul class="files">
            ${this.files.map(e=>v`<li>
                <span class="name">${e.name}</span><span class="size">${this.sizeOf(e)}</span>
                <button type="button" aria-label="${P(this,`remove`)} ${e.name}" @click=${()=>this.leave(e)}>${M(`close`)}</button>
              </li>`)}
          </ul>`:x}
      ${this.drawNote()}
    `}static{this.styles=[k,si,B,o`
      .area {
        position: relative;
        display: grid;
        justify-items: center;
        gap: 0.75rem;
        padding: 1.75rem 1.5rem;
        border: 0.125rem dashed var(--dz-color-border-default);
        border-radius: var(--dz-radius-2xlarge);
        background-color: var(--dz-color-bg-default);
        text-align: center;
        transition: background-color var(--dz-motion-duration-fast), border-color var(--dz-motion-duration-fast);
      }

      .area.is-wrong {
        border-color: var(--dz-color-text-danger);
      }

      .area:has(:focus-visible) {
        border-color: var(--dz-color-border-focus);
        box-shadow: 0 0 0 0.1875rem color-mix(in oklab, var(--dz-color-border-focus) 24%, transparent);
      }

      .bowl {
        --tall: 2.75rem;
        background-color: var(--dz-color-bg-brand-soft);
        color: var(--dz-color-text-brand);
      }

      .bowl .sign {
        inline-size: 1.5rem;
        block-size: 1.5rem;
        transition: translate var(--dz-motion-duration-normal) var(--dz-motion-easing-lively);
      }

      .text {
        font-weight: 500;
      }

      input {
        position: absolute;
        inset: 0;
        inline-size: 100%;
        opacity: 0;
        cursor: pointer;
      }

      /* A file comes near. */
      .is-over {
        border-color: var(--dz-color-bg-brand);
        background-color: var(--dz-color-bg-brand-soft);
      }

      .is-over .bowl .sign {
        translate: 0 -0.25rem;
      }

      @media (hover: hover) {
        .area:hover {
          border-color: var(--dz-color-bg-brand);
        }

        .area:hover .bowl .sign {
          translate: 0 -0.125rem;
        }
      }

      .files {
        display: grid;
        gap: 0.5rem;
        margin: 0.5rem 0 0;
        padding: 0;
        list-style: none;
      }

      li {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding-block: 0.375rem;
        padding-inline: 0.875rem 0.5rem;
        border: 0.0625rem solid var(--dz-color-border-default);
        border-radius: var(--dz-radius-large);
      }

      .name {
        flex: 1;
        min-inline-size: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .size {
        color: var(--dz-color-text-muted);
        font-size: 0.875rem;
      }

      button {
        display: grid;
        place-items: center;
        inline-size: 2rem;
        block-size: 2rem;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: none;
        cursor: pointer;
      }

      button .sign {
        inline-size: 1.125rem;
        block-size: 1.125rem;
      }

      :host(:disabled) .area {
        opacity: 0.55;
      }
    `]}};tc([D()],V.prototype,`text`,void 0),tc([D()],V.prototype,`accept`,void 0),tc([D({type:Boolean})],V.prototype,`multiple`,void 0),tc([D({type:Number})],V.prototype,`limit`,void 0),tc([O()],V.prototype,`files`,void 0),tc([O()],V.prototype,`over`,void 0),j(`dz-file-drop`,V);var H=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},nc=[`text`,`email`,`password`,`search`,`tel`,`url`,`number`],U=class extends z{constructor(){super(...arguments),this.value=``,this.type=`text`,this.placeholder=``,this.autocomplete=``,this.size=`medium`,this.pattern=``,this.minlength=0,this.maxlength=0,this.readonly=!1}formValue(){return this.value}startAgain(){this.value=this.getAttribute(`value`)??``}typed(e){this.value=e.target.value,this.answered(),this.tellForm()}key(e){e.key===`Enter`&&!e.isComposing&&this.form?.requestSubmit()}render(){return v`
      ${this.drawLabel(`field`)}
      <div class="box ${A(li,this.size)} ${this.wrong?`is-wrong`:``}" part="box">
        <slot name="start"></slot>
        <input
          id="field"
          part="field"
          type=${A(nc,this.type)}
          .value=${L(this.value)}
          placeholder=${this.placeholder||x}
          autocomplete=${this.autocomplete||x}
          pattern=${this.pattern||x}
          minlength=${this.minlength||x}
          maxlength=${this.maxlength||x}
          ?required=${this.required}
          ?disabled=${this.off}
          ?readonly=${this.readonly}
          aria-invalid=${this.wrong?`true`:x}
          aria-label=${this.spokenName}
          aria-describedby="note"
          @input=${this.typed}
          @change=${this.pass}
          @keydown=${this.key}
        />
        <slot name="end"></slot>
      </div>
      ${this.drawNote()}
    `}static{this.styles=[k,B]}};H([D()],U.prototype,`value`,void 0),H([D()],U.prototype,`type`,void 0),H([D()],U.prototype,`placeholder`,void 0),H([D()],U.prototype,`autocomplete`,void 0),H([D()],U.prototype,`size`,void 0),H([D()],U.prototype,`pattern`,void 0),H([D({type:Number})],U.prototype,`minlength`,void 0),H([D({type:Number})],U.prototype,`maxlength`,void 0),H([D({type:Boolean,reflect:!0})],U.prototype,`readonly`,void 0),j(`dz-input`,U);function rc(e,t,n){let r=getComputedStyle(n).direction===`rtl`,i=t!==`list`,a=t!==`row`;return i&&e.key===(r?`ArrowLeft`:`ArrowRight`)?1:i&&e.key===(r?`ArrowRight`:`ArrowLeft`)?-1:a&&e.key===`ArrowDown`?1:a&&e.key===`ArrowUp`?-1:0}function ic(e,t,n,r,i){if(!n)return-1;if(e.key===`Home`)return 0;if(e.key===`End`)return n-1;let a=rc(e,r,i);return a?(t+a+n)%n:-1}function ac(e,t,n,r){let i=()=>{let i=e.getBoundingClientRect(),{offsetWidth:a,offsetHeight:o}=t,s=getComputedStyle(e).direction===`rtl`,c=n?i.left+i.width/2-a/2:s?i.right-a:i.left,l=i.top-o-8,u=i.bottom+8,d=u+o<=innerHeight-8,f=r?l>=8?l:u:d||l<8?u:l,p=parseFloat(getComputedStyle(document.documentElement).fontSize);t.style.setProperty(`left`,`${Math.max(8,Math.min(c,document.documentElement.clientWidth-a-8))/p}rem`),t.style.setProperty(`top`,`${f/p}rem`)};return i(),addEventListener(`scroll`,i,{capture:!0,passive:!0}),addEventListener(`resize`,i),()=>{removeEventListener(`scroll`,i,{capture:!0}),removeEventListener(`resize`,i)}}var oc=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},sc=class extends w{constructor(){super(...arguments),this.disabled=!1,this.variant=`default`}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`menuitem`),this.tabIndex=-1}updated(){this.disabled?this.setAttribute(`aria-disabled`,`true`):this.removeAttribute(`aria-disabled`)}render(){return v`<slot name="start"></slot><span class="text"><slot></slot></span><slot name="end"></slot>`}static{this.styles=[k,o`
      :host {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        min-block-size: 2.75rem;
        padding-inline: 0.875rem;
        border-radius: 1.125rem;
        outline: 0;
        font-size: 1rem;
        cursor: pointer;
        user-select: none;
      }

      .text {
        flex: 1;
      }

      ::slotted(:is(svg, [slot='start'])) {
        flex: none;
        inline-size: 1.25rem;
        block-size: 1.25rem;
        color: var(--dz-color-text-muted);
      }

      :host(:focus) {
        background-color: var(--dz-color-bg-neutral-hover);
      }

      :host([variant='destructive']) {
        color: var(--dz-color-text-danger);
      }

      :host([variant='destructive']) ::slotted([slot='start']) {
        color: inherit;
      }

      :host([variant='destructive']:focus) {
        background-color: var(--dz-color-bg-danger);
      }

      :host([disabled]) {
        opacity: 0.5;
        cursor: not-allowed;
      }

      @media (forced-colors: active) {
        :host(:focus) {
          outline: 0.125rem solid Highlight;
        }
      }
    `]}};oc([D({type:Boolean,reflect:!0})],sc.prototype,`disabled`,void 0),oc([D({reflect:!0})],sc.prototype,`variant`,void 0);var cc=class extends w{constructor(){super(...arguments),this.open=!1,this.label=``,this.typed=``,this.typing=0,this.outside=e=>{e.composedPath().includes(this)||this.close(!1)}}get items(){return[...this.querySelectorAll(`dz-menu-item`)].filter(e=>!e.disabled&&!e.hidden)}get opener(){return this.querySelector(`[slot="trigger"]`)}get box(){return this.renderRoot.querySelector(`.box`)}disconnectedCallback(){super.disconnectedCallback(),this.close(!1)}show(e=!1){let{box:t,opener:n}=this;t&&n&&!this.open&&(this.open=!0,t.showPopover(),this.letGo=ac(n,t,!1,!1),n.setAttribute(`aria-expanded`,`true`),document.addEventListener(`pointerdown`,this.outside),this.items.at(e?-1:0)?.focus({preventScroll:!0}))}close(e=!0){this.open&&(this.open=!1,this.letGo?.(),this.box?.matches(`:popover-open`)&&this.box.hidePopover(),this.opener?.setAttribute(`aria-expanded`,`false`),document.removeEventListener(`pointerdown`,this.outside),e&&this.opener?.focus())}choose(e){this.itemOf(e)?this.close():e.stopPropagation()}itemOf(e){let t=e.target.closest(`dz-menu-item`);return t&&!t.disabled?t:void 0}key(e){let{items:t}=this,n=t.indexOf(e.target),r=ic(e,n,t.length,`list`,this);if(r>=0)t[r]?.focus();else if(e.key===`Enter`||e.key===` `)this.itemOf(e)?.click();else if(e.key===`Escape`)this.close();else if(e.key===`Tab`){this.close();return}else if(e.key.length===1&&!e.ctrlKey&&!e.metaKey)this.find(e.key,t,n);else return;e.preventDefault(),e.stopPropagation()}find(e,t,n){clearTimeout(this.typing),this.typed+=e.toLowerCase(),this.typing=window.setTimeout(()=>this.typed=``,600);let r=this.typed.length>1?n:n+1;[...t.slice(r),...t.slice(0,r)].find(e=>e.textContent?.trim().toLowerCase().startsWith(this.typed))?.focus()}openerKey(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),this.show(e.key===`ArrowUp`))}prepare(){this.opener?.setAttribute(`aria-haspopup`,`menu`),this.opener?.setAttribute(`aria-expanded`,String(this.open))}render(){return v`
      <slot name="trigger" @slotchange=${this.prepare} @click=${()=>this.open?this.close():this.show()} @keydown=${this.openerKey}></slot>
      <div
        class="box"
        part="menu"
        popover="manual"
        role="menu"
        aria-label=${this.label||x}
        @click=${this.choose}
        @keydown=${this.key}
        @pointermove=${e=>this.itemOf(e)?.focus({preventScroll:!0})}
      ><slot></slot></div>
    `}static{this.styles=[k,o`
      :host {
        display: inline-block;
      }

      /* The window under the button. */
      .box {
        position: fixed;
        inset: auto;
        min-inline-size: 14rem;
        max-inline-size: calc(100vw - 1rem);
        max-block-size: calc(100dvh - 1rem);
        margin: 0;
        padding: 0.375rem;
        overflow-y: auto;
        border: 0.0625rem solid var(--dz-color-border-default);
        border-radius: var(--dz-radius-2xlarge);
        background-color: var(--dz-color-bg-default);
        color: var(--dz-color-text-default);
        box-shadow: 0 1rem 2.5rem -0.75rem rgb(0 0 0 / 0.28);
      }

      .box:popover-open {
        animation: drop var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      @keyframes drop {
        from {
          opacity: 0;
          translate: 0 -0.5rem;
        }
      }
    `]}};oc([D({type:Boolean,reflect:!0})],cc.prototype,`open`,void 0),oc([D()],cc.prototype,`label`,void 0),j(`dz-menu-item`,sc),j(`dz-menu`,cc);var lc=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},uc=[`info`,`success`,`warning`,`error`,`neutral`],dc=class extends w{constructor(){super(...arguments),this.heading=``,this.variant=`info`,this.closable=!1}close(){this.dispatchEvent(new Event(`close`,{cancelable:!0}))&&(this.hidden=!0)}render(){let e=A(uc,this.variant);return v`<div class="message ${e}" part="message" role=${e===`error`?`alert`:`status`}>
      <span class="bowl">${M(na(e))}</span>
      <div class="body" part="body">
        <div class="words">${this.heading?v`<strong part="heading">${this.heading}</strong>`:x}<slot></slot></div>
        <slot name="actions"></slot>
      </div>
      ${this.closable?v`<button type="button" aria-label=${P(this,`close`)} @click=${this.close}>${M(`close`)}</button>`:x}
    </div>`}static{this.styles=[k,si,ci,o`
      :host {
        display: block;
      }

      .message {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 0.75rem;
        border-radius: var(--dz-radius-xlarge);
        background-color: var(--soft);
      }

      .bowl {
        --tall: 2.5rem;
        background-color: var(--fill);
        color: var(--on);
      }

      .bowl .sign {
        inline-size: 1.5rem;
        block-size: 1.5rem;
      }

      .body {
        display: flex;
        flex: 1;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem 0.75rem;
        min-inline-size: 0;
        min-block-size: 2.5rem;
        line-height: 1.6;
      }

      .words {
        flex: 1 1 12rem;
        min-inline-size: 0;
      }

      strong {
        display: block;
        font-weight: 600;
      }

      button {
        display: grid;
        flex: none;
        place-items: center;
        inline-size: 2rem;
        block-size: 2rem;
        margin-block: 0.25rem;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: none;
        cursor: pointer;
      }

      button .sign {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      @media (hover: hover) {
        button:hover {
          background-color: color-mix(in oklab, var(--ink) 14%, transparent);
        }
      }

      @media (forced-colors: active) {
        .message {
          border: 0.0625rem solid;
        }
      }
    `]}};lc([D()],dc.prototype,`heading`,void 0),lc([D()],dc.prototype,`variant`,void 0),lc([D({type:Boolean})],dc.prototype,`closable`,void 0),j(`dz-message`,dc);var el=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},tl=[`number`,`money`,`percent`,`short`];function nl(e,t,n,r){let i=A(tl,n),a=+!Number.isInteger(t),o=i===`money`?{style:`currency`,currency:/^[A-Za-z]{3}$/.test(r)?r:`EGP`,maximumFractionDigits:a?2:0,minimumFractionDigits:0}:i===`percent`?{style:`percent`,maximumFractionDigits:a}:i===`short`?{notation:`compact`,maximumFractionDigits:1}:{maximumFractionDigits:2};return new Intl.NumberFormat(N(e),o).format(i===`percent`?t/100:t)}var rl=`0123456789`,il=`٠١٢٣٤٥٦٧٨٩`,al=class extends w{constructor(){super(...arguments),this.value=0,this.format=`number`,this.currency=`EGP`}updated(e){this.renderRoot.querySelectorAll(`.wheel`).forEach(e=>e.style.setProperty(`--digit`,e.dataset.digit??`0`))}render(){let e=nl(this,this.value,this.format,this.currency),t=e=>{let t=rl.includes(e)?rl:il.includes(e)?il:``;return t?v`<span class="digit"><span class="wheel" data-digit=${t.indexOf(e)}>${[...t].map(e=>v`<span>${e}</span>`)}</span></span>`:v`<span>${e}</span>`};return v`<span class="unseen">${e}</span><span class="shown" aria-hidden="true">${e.replace(/[\u200e\u200f\u061c]/g,``).split(/([0-9\u0660-\u0669](?:.*[0-9\u0660-\u0669])?[%\u066a]?|\s)/).filter(Boolean).map(e=>/^[0-9\u0660-\u0669]/.test(e)?v`<span class="run">${[...e].map(t)}</span>`:v`<span dir="auto">${e}</span>`)}</span>`}static{this.styles=[k,o`
      :host {
        position: relative;
        display: inline-block;
        font-variant-numeric: tabular-nums;
        color: inherit;
      }

      .shown {
        display: inline-flex;
        line-height: 1.3;
        white-space: pre;
      }

      .run {
        display: inline-flex;
        direction: ltr;
      }

      .digit {
        block-size: 1.3em;
        overflow: hidden;
      }

      .wheel {
        --digit: 0;
        display: grid;
        translate: 0 calc(var(--digit) * -1.3em);
        transition: translate var(--dz-motion-duration-slow) var(--dz-motion-easing-standard);
      }

      .wheel > span {
        block-size: 1.3em;
        text-align: center;
      }
    `]}};el([D({type:Number})],al.prototype,`value`,void 0),el([D()],al.prototype,`format`,void 0),el([D()],al.prototype,`currency`,void 0),j(`dz-number`,al);var ol=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},sl=[``,`checking`,`right`,`wrong`],cl=class extends z{constructor(){super(...arguments),this.value=``,this.length=6,this.state=``,this.message=``,this.active=!1}get count(){return Math.min(8,Math.max(4,Math.round(this.length)||6))}formValue(){return this.value}startAgain(){this.value=this.getAttribute(`value`)??``,this.state=``}get wrong(){return this.state===`wrong`?this.message||this.error:super.wrong}typed(e){let t=e.target,n=this.value;this.value=t.value.replace(/[٠-٩]/g,e=>String(e.charCodeAt(0)-1632)).replace(/[۰-۹]/g,e=>String(e.charCodeAt(0)-1776)).replace(/\D/g,``).slice(0,this.count),t.value=this.value,this.state===`wrong`&&(this.state=``),this.answered(),this.tellForm(),this.value.length===this.count&&n!==this.value&&this.dispatchEvent(new Event(`complete`,{bubbles:!0}))}updated(e){super.updated(e);let t=this.renderRoot.querySelector(`.code`);t?.style.setProperty(`--count`,String(this.count)),t?.style.setProperty(`--at`,String(Math.min(this.value.length,this.count-1))),this.renderRoot.querySelectorAll(`.box-of`).forEach((e,t)=>e.style.setProperty(`--index`,String(t))),e.has(`state`)&&this.state===`wrong`&&this.shake()}shake(){let e=this.renderRoot.querySelector(`.boxes`),t=ui(this,`slow`);t&&e?.animate({translate:[`0`,`-0.5rem`,`0.4rem`,`-0.25rem`,`0.125rem`,`0`]},{duration:t,easing:`ease-out`})}render(){let e=A(sl,this.state),t=e===`checking`||e===`right`;return v`
      ${this.drawLabel(`field`)}
      <div class="code ${e||`open`} ${this.wrong?`is-wrong`:``}" part="code">
        <div class="boxes" aria-hidden="true">
          <span class="plate"></span>
          ${Array.from({length:this.count},(e,t)=>v`<span class="box-of ${this.value[t]?`is-full`:``}"><span class="figure">${this.value[t]??``}</span></span>`)}
          ${this.active&&!t?v`<span class="here ${this.value.length<this.count?`is-empty`:``}"></span>`:x}
          ${e===`right`||e===`wrong`?v`<span class="seal">${M(e===`right`?`check`:`close`)}</span>`:x}
        </div>
        <input
          id="field"
          inputmode="numeric"
          autocomplete="one-time-code"
          .value=${L(this.value)}
          minlength=${this.count}
          maxlength=${this.count+4}
          ?required=${this.required}
          ?disabled=${this.off}
          ?readonly=${t}
          aria-invalid=${this.wrong?`true`:x}
          aria-describedby="note said"
          @input=${this.typed}
          @change=${this.pass}
          @focus=${()=>this.active=!0}
          @blur=${()=>this.active=!1}
        />
      </div>
      <div class="note said ${e}" id="said" role="status" ?hidden=${!this.message||e===`wrong`}>${e===`wrong`?``:this.message}</div>
      ${this.drawNote()}
    `}static{this.styles=[k,B,o`
      :host {
        inline-size: fit-content;
      }

      /* Codes are read from the left in Arabic too. */
      .code {
        --wide: clamp(2.25rem, 11.5vw, 3rem);
        --high: 3.5rem;
        --space: clamp(0.25rem, 1.5vw, 0.5rem);
        position: relative;
        inline-size: fit-content;
        direction: ltr;
      }

      .boxes {
        position: relative;
        display: flex;
        gap: var(--space);
        border-radius: var(--dz-radius-large);
      }

      .box-of {
        position: relative;
        display: grid;
        place-items: center;
        inline-size: var(--wide);
        block-size: var(--high);
        border: 0.0625rem solid var(--dz-color-border-strong);
        border-radius: var(--dz-radius-large);
        background-color: var(--dz-color-bg-default);
        font-size: 1.5rem;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        line-height: 1;
        transition:
          background-color var(--dz-motion-duration-normal) var(--dz-motion-easing-standard),
          border-color var(--dz-motion-duration-normal) var(--dz-motion-easing-standard),
          color var(--dz-motion-duration-normal) var(--dz-motion-easing-standard),
          translate var(--dz-motion-duration-slow) calc(var(--index) * 30ms) var(--dz-motion-easing-standard);
      }

      /* A new digit rises into its box. */
      .figure {
        transition:
          translate var(--dz-motion-duration-normal) var(--dz-motion-easing-lively),
          scale var(--dz-motion-duration-normal) var(--dz-motion-easing-lively);
      }

      .box-of:not(.is-full) .figure {
        translate: 0 0.75rem;
        scale: 0.7;
        transition: none;
      }

      .is-full {
        border-color: var(--dz-color-border-focus);
      }

      /* One ring for all boxes. It travels to the box that gets the next digit. */
      .here {
        position: absolute;
        inset-block: 0;
        left: 0;
        display: grid;
        place-items: center;
        inline-size: var(--wide);
        border: 0.125rem solid var(--dz-color-border-focus);
        border-radius: var(--dz-radius-large);
        box-shadow: 0 0 0 0.1875rem color-mix(in oklab, var(--dz-color-border-focus) 24%, transparent);
        translate: calc(var(--at) * (var(--wide) + var(--space))) 0;
        transition: translate var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      .here.is-empty::after {
        content: '';
        inline-size: 0.125rem;
        block-size: 1.5rem;
        border-radius: var(--dz-radius-full);
        background-color: var(--dz-color-border-focus);
        animation: blink 1.1s step-end infinite;
      }

      @keyframes blink {
        50% {
          opacity: 0;
        }
      }

      /* Checking: a quiet wave runs through the boxes. */
      .checking .box-of {
        animation: wait 1.2s calc(var(--index) * 100ms) ease-in-out infinite;
      }

      @keyframes wait {
        30% {
          background-color: var(--dz-color-bg-brand-soft);
          translate: 0 -0.1875rem;
        }

        60% {
          translate: 0 0;
        }
      }

      /* Right: a plate runs in behind the digits, flat at the start and round at the end, and they move together for the sign. */
      .plate {
        position: absolute;
        inset: 0;
        border-radius: var(--dz-radius-large);
        background-color: var(--dz-color-text-success);
        clip-path: inset(0 100% 0 0);
      }

      .right .plate {
        border-radius: var(--dz-radius-large) calc(var(--high) / 2) calc(var(--high) / 2) var(--dz-radius-large);
        clip-path: inset(0);
        transition: clip-path var(--dz-motion-duration-slow) var(--dz-motion-easing-standard);
      }

      .right .box-of {
        border-color: transparent;
        background-color: transparent;
        color: var(--dz-color-bg-default);
        translate: calc(var(--high) * -0.85 * (var(--index) + 0.5) / var(--count)) 0;
      }

      .seal {
        position: absolute;
        display: grid;
        place-items: center;
        border-radius: 50%;
        animation: pop var(--dz-motion-duration-slow) var(--dz-motion-duration-normal) var(--dz-motion-easing-lively) backwards;
      }

      .right .seal {
        inset-block-start: calc(var(--high) * 0.25);
        right: calc(var(--high) * 0.175);
        inline-size: calc(var(--high) * 0.5);
        block-size: calc(var(--high) * 0.5);
        background-color: var(--dz-color-bg-default);
        color: var(--dz-color-text-success);
      }

      .wrong .seal {
        inset-block-start: -0.625rem;
        right: -0.625rem;
        inline-size: 1.625rem;
        block-size: 1.625rem;
        border: 0.125rem solid var(--dz-color-bg-default);
        background-color: var(--dz-color-text-danger);
        color: var(--dz-color-bg-default);
      }

      .seal .sign {
        inline-size: 70%;
        block-size: 70%;
      }

      @keyframes pop {
        from {
          opacity: 0;
          scale: 0.3;
        }
      }

      .code.is-wrong .box-of {
        border-color: var(--dz-color-text-danger);
        background-color: color-mix(in oklab, var(--dz-color-bg-danger) 60%, var(--dz-color-bg-default));
        color: var(--dz-color-text-danger);
      }

      :host(:disabled) .box-of {
        border-color: var(--dz-color-border-default);
        background-color: var(--dz-color-bg-disabled);
        color: var(--dz-color-text-disabled);
      }

      /* The real field lies over the boxes. Its own text is hidden, because the boxes show it. */
      input {
        position: absolute;
        inset: 0;
        inline-size: 100%;
        block-size: 100%;
        padding: 0;
        border: 0;
        opacity: 0;
        /* Under 16 pixels an iPhone zooms in. */
        font-size: 1rem;
        cursor: text;
      }

      .said.right {
        color: var(--dz-color-text-success);
      }

      @media (prefers-reduced-motion: reduce) {
        .checking .box-of,
        .here.is-empty::after {
          animation: none;
        }

        .checking .box-of {
          opacity: 0.6;
        }
      }

      @media (forced-colors: active) {
        .plate {
          border: 0.0625rem solid;
        }

        .here {
          outline: 0.125rem solid Highlight;
        }
      }
    `]}};ol([D()],cl.prototype,`value`,void 0),ol([D({type:Number})],cl.prototype,`length`,void 0),ol([D({reflect:!0})],cl.prototype,`state`,void 0),ol([D()],cl.prototype,`message`,void 0),ol([O()],cl.prototype,`active`,void 0),j(`dz-otp`,cl);var ll=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ul=class extends w{constructor(){super(...arguments),this.page=1,this.pages=1,this.label=``}get places(){let e=Math.max(1,Math.round(this.pages)||1);return e<=7?Array.from({length:e},(e,t)=>t+1):this.page<=4?[1,2,3,4,5,0,e]:this.page>=e-3?[1,0,e-4,e-3,e-2,e-1,e]:[1,0,this.page-1,this.page,this.page+1,0,e]}go(e){e===this.page||e<1||e>this.pages||(this.page=e,this.dispatchEvent(new Event(`change`,{bubbles:!0})))}render(){let e=new Intl.NumberFormat(N(this));return v`<nav aria-label=${this.label||P(this,`pages`)} part="nav">
      <button type="button" class="turn before" aria-label=${P(this,`previous`)} ?disabled=${this.page<=1} @click=${()=>this.go(this.page-1)}>${M(`down`)}</button>
      ${this.places.map(t=>t?v`<button type="button" class="page" aria-label="${P(this,`page`)} ${e.format(t)}" aria-current=${t===this.page?`page`:`false`} @click=${()=>this.go(t)}>${e.format(t)}</button>`:v`<span class="gap" aria-hidden="true"></span>`)}
      <button type="button" class="turn after" aria-label=${P(this,`next`)} ?disabled=${this.page>=this.pages} @click=${()=>this.go(this.page+1)}>${M(`down`)}</button>
    </nav>`}static{this.styles=[k,o`
      :host {
        display: block;
        inline-size: fit-content;
      }

      nav {
        display: flex;
        align-items: center;
        gap: 0.25rem;
      }

      button,
      .gap {
        display: grid;
        place-items: center;
        flex: 0 1 auto;
        inline-size: 2.5rem;
        min-inline-size: 1.5rem;
        block-size: 2.5rem;
      }

      button {
        padding: 0 0.25rem;
        border: 0;
        border-radius: var(--dz-radius-medium);
        background: none;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        transition: background-color var(--dz-motion-duration-fast), color var(--dz-motion-duration-fast);
      }

      @media (hover: hover) {
        button:hover:enabled {
          background-color: var(--dz-color-bg-neutral-hover);
        }
      }

      button[aria-current='page'] {
        background-color: var(--dz-color-bg-brand) !important;
        color: var(--dz-color-text-on-brand);
      }

      /* The pages that are left out: three points. */
      .gap::before {
        content: '';
        inline-size: 0.1875rem;
        block-size: 0.1875rem;
        border-radius: 50%;
        background-color: var(--dz-color-text-muted);
        box-shadow: 0.3125rem 0 var(--dz-color-text-muted), -0.3125rem 0 var(--dz-color-text-muted);
      }

      .turn .sign {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      .before .sign,
      :host(:dir(rtl)) .after .sign {
        rotate: 90deg;
      }

      .after .sign,
      :host(:dir(rtl)) .before .sign {
        rotate: -90deg;
      }

      button:disabled {
        color: var(--dz-color-text-disabled);
        cursor: not-allowed;
      }
    `]}};ll([D({type:Number})],ul.prototype,`page`,void 0),ll([D({type:Number})],ul.prototype,`pages`,void 0),ll([D()],ul.prototype,`label`,void 0),j(`dz-pagination`,ul);var dl=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},eu=class extends w{constructor(){super(...arguments),this.value=0,this.label=``,this.indeterminate=!1}get percent(){return Math.min(100,Math.max(0,this.value||0))}updated(){this.renderRoot.querySelector(`.line`)?.style.setProperty(`--part`,`${this.percent}%`)}render(){return v`
      ${this.label?v`<div class="head"><span id="name">${this.label}</span>${this.indeterminate?x:v`<span class="value" aria-hidden="true">${nl(this,Math.round(this.percent),`percent`,``)}</span>`}</div>`:x}
      <div
        class="line ${this.indeterminate?`going`:``}"
        part="line"
        role="progressbar"
        aria-labelledby=${this.label?`name`:x}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${this.indeterminate?x:this.percent}
      ><span class="done"></span></div>
    `}static{this.styles=[k,o`
      :host {
        display: block;
      }

      .head {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        margin-block-end: 0.5rem;
        font-size: 0.875rem;
        font-weight: 600;
      }

      .value {
        font-variant-numeric: tabular-nums;
      }

      .line {
        --part: 0%;
        position: relative;
        block-size: 0.5rem;
        overflow: hidden;
        border-radius: var(--dz-radius-full);
        background-color: var(--dz-color-bg-neutral-active);
      }

      .done {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        inline-size: var(--part);
        border-radius: inherit;
        background-color: var(--dz-color-bg-brand);
        transition: inline-size var(--dz-motion-duration-slow) var(--dz-motion-easing-standard);
      }

      .going .done {
        inline-size: 34%;
        animation: go 1.5s ease-in-out infinite;
      }

      @keyframes go {
        from {
          inset-inline-start: -36%;
        }

        to {
          inset-inline-start: 102%;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .going .done {
          animation-duration: 6s;
        }
      }

      @media (forced-colors: active) {
        .line {
          border: 0.0625rem solid;
        }

        .done {
          background-color: Highlight;
        }
      }
    `]}};dl([D({type:Number})],eu.prototype,`value`,void 0),dl([D()],eu.prototype,`label`,void 0),dl([D({type:Boolean})],eu.prototype,`indeterminate`,void 0),j(`dz-progress`,eu);var tu=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},nu=class extends w{constructor(){super(),this.value=``,this.help=``,this.disabled=!1,this.checked=!1,this.addEventListener(`click`,()=>this.choose()),this.addEventListener(`keydown`,e=>{e.key===` `&&(e.preventDefault(),this.choose())})}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`radio`)}choose(){this.disabled||this.dispatchEvent(new CustomEvent(`dz-choose`,{bubbles:!0}))}updated(){this.setAttribute(`aria-checked`,String(this.checked)),this.toggleAttribute(`aria-disabled`,!1),this.disabled&&this.setAttribute(`aria-disabled`,`true`)}render(){return v`<span class="ring" part="mark"></span><span class="text"><slot></slot>${this.help?v`<span class="help">${this.help}</span>`:x}</span>`}static{this.styles=[k,o`
      :host {
        display: flex;
        align-items: flex-start;
        gap: 0.625rem;
        inline-size: fit-content;
        padding-block: 0.3125rem;
        border-radius: 0.375rem;
        font-size: 1rem;
        line-height: 1.6;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }

      .ring {
        flex: none;
        inline-size: 1.25rem;
        block-size: 1.25rem;
        margin-block: 0.1875rem;
        border: 0.09375rem solid var(--dz-color-border-strong);
        border-radius: 50%;
        background-color: var(--dz-color-bg-default);
        transition: border-width var(--dz-motion-duration-normal) var(--dz-motion-easing-lively), border-color var(--dz-motion-duration-fast);
      }

      :host([checked]) .ring {
        border-width: 0.375rem;
        border-color: var(--dz-color-bg-brand);
      }

      .help {
        display: block;
        font-size: 0.875rem;
        color: var(--dz-color-text-muted);
      }

      :host(:focus-visible) {
        outline: 0.125rem solid var(--dz-color-border-focus);
        outline-offset: 0.125rem;
      }

      :host([disabled]) {
        color: var(--dz-color-text-muted);
        cursor: not-allowed;
      }

      :host([disabled]) .ring {
        opacity: 0.55;
      }

      @media (hover: hover) {
        :host(:hover:not([disabled])) .ring {
          border-color: var(--dz-color-bg-brand);
        }
      }

      @media (forced-colors: active) {
        :host([checked]) .ring {
          border-color: Highlight;
        }
      }
    `]}};tu([D({reflect:!0})],nu.prototype,`value`,void 0),tu([D()],nu.prototype,`help`,void 0),tu([D({type:Boolean,reflect:!0})],nu.prototype,`disabled`,void 0),tu([D({type:Boolean,reflect:!0})],nu.prototype,`checked`,void 0);var ru=class extends z{constructor(){super(),this.value=``,this.move=e=>{let t=this.radios.filter(e=>!e.disabled),n=t[ic(e,t.indexOf(e.target),t.length,`both`,this)];n&&(e.preventDefault(),n.focus(),this.choose(n))},this.addEventListener(`dz-choose`,e=>this.choose(e.target)),this.addEventListener(`keydown`,this.move)}get radios(){return[...this.querySelectorAll(`dz-radio`)]}formValue(){return this.value||null}startAgain(){this.value=this.getAttribute(`value`)??``}focus(e){(this.radios.find(e=>e.tabIndex===0)??this.radios[0])?.focus(e)}choose(e){this.off||this.value===e.value||(this.value=e.value,this.answered(),this.show(),this.tellForm(),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0})))}show(){let{radios:e}=this;for(let t of e)t.checked=t.value===this.value;let t=e.filter(e=>!e.disabled),n=t.find(e=>e.checked)??t[0];for(let t of e)t.tabIndex=t===n&&!this.off?0:-1}updated(e){this.show(),super.updated(e)}tellForm(){this.internals.setFormValue(this.formValue(),null),this.error?this.internals.setValidity({customError:!0},this.error):this.required&&!this.value?this.internals.setValidity({valueMissing:!0},P(this,`choose`)):this.internals.setValidity({}),this.validity.valid&&(this.refusal=``)}render(){return v`
      <div role="radiogroup" aria-labelledby=${this.label?`name`:x} aria-describedby="note" aria-required=${this.required?`true`:x}>
        ${this.label?v`<div class="label" id="name" part="label">${this.label}${this.required?v`<span class="star" aria-hidden="true">*</span>`:x}</div>`:x}
        <div class="list" part="list"><slot @slotchange=${()=>this.show()}></slot></div>
      </div>
      ${this.drawNote()}
    `}static{this.styles=[k,B,o`
      .label {
        margin-block-end: 0.25rem;
      }

      :host(:disabled) {
        opacity: 0.6;
        pointer-events: none;
      }
    `]}};tu([D()],ru.prototype,`value`,void 0),j(`dz-radio`,nu),j(`dz-radio-group`,ru);var iu=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},au=`M12 3.2l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17l-5.4 3 1.1-6.1L3.2 9.6l6.1-.8z`,ou=class extends z{constructor(){super(...arguments),this.value=0,this.max=5,this.readonly=!1}formValue(){return this.value?String(this.value):null}startAgain(){this.value=Number(this.getAttribute(`value`)??0)}get count(){return Math.min(10,Math.max(1,Math.round(this.max)||5))}give(e){this.value=Number(e.target.value),this.answered(),this.pass(e)}updated(){this.tellForm(),this.renderRoot.querySelectorAll(`.star-box`).forEach((e,t)=>{e.style.setProperty(`--full`,`${Math.min(1,Math.max(0,this.value-t))*100}%`)})}draw(){return v`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${au} /></svg>`}render(){let e=Array.from({length:this.count},(e,t)=>t+1),t=new Intl.NumberFormat(N(this)),n=`${t.format(this.value)} / ${t.format(this.count)}`,r=e.map(e=>{let n=v`${this.draw()}<span class="full">${this.draw()}</span>`;return this.readonly?v`<span class="star-box">${n}</span>`:v`<label class="star-box">
        <input type="radio" name="score" value=${e} .checked=${this.value===e} ?required=${this.required} ?disabled=${this.off} @change=${this.give} />
        ${n}<span class="unseen">${t.format(e)}</span>
      </label>`});return this.readonly?v`<span class="row" role="img" aria-label=${[this.label,n].filter(Boolean).join(`, `)}>${r}</span>`:v`
      <fieldset aria-describedby="note">
        <legend class=${this.label?`label`:`unseen`}>${this.label||n}${this.label&&this.required?v`<span class="star" aria-hidden="true">*</span>`:x}</legend>
        <div class="row">${r}</div>
      </fieldset>
      ${this.drawNote()}
    `}static{this.styles=[k,B,o`
      :host {
        inline-size: fit-content;
      }

      fieldset {
        margin: 0;
        padding: 0;
        border: 0;
      }

      .row {
        display: inline-flex;
      }

      .star-box {
        --full: 0%;
        position: relative;
        display: inline-flex;
        padding-inline-end: 0.125rem;
        color: var(--dz-color-bg-neutral-active);
        cursor: pointer;
      }

      :host([readonly]) .star-box {
        cursor: inherit;
      }

      svg {
        inline-size: 1.625rem;
        block-size: 1.625rem;
        fill: currentColor;
        stroke: currentColor;
        stroke-width: 1.5;
        stroke-linejoin: round;
        transition: scale var(--dz-motion-duration-normal) var(--dz-motion-easing-lively);
      }

      :host([readonly]) svg {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      .full {
        position: absolute;
        inset-block: 0;
        inset-inline-start: 0;
        inline-size: var(--full);
        overflow: hidden;
        color: var(--dz-chart-2);
      }

      input {
        position: absolute;
        inset: 0;
        opacity: 0;
        cursor: inherit;
      }

      .star-box:has(:focus-visible) {
        border-radius: 0.375rem;
        outline: 0.125rem solid var(--dz-color-border-focus);
      }

      .star-box:has(:checked) svg {
        scale: 1.12;
      }

      :host(:disabled) .row {
        opacity: 0.5;
      }

      /* The stars up to the mouse light up. */
      @media (hover: hover) {
        :host(:not([readonly], :disabled)) .row:hover .star-box {
          color: var(--dz-chart-2);
        }

        :host(:not([readonly], :disabled)) .row:hover .star-box:hover ~ .star-box {
          color: var(--dz-color-bg-neutral-active);
        }

        :host(:not([readonly], :disabled)) .row:hover .full {
          visibility: hidden;
        }
      }
    `]}};iu([D({type:Number})],ou.prototype,`value`,void 0),iu([D({type:Number})],ou.prototype,`max`,void 0),iu([D({type:Boolean,reflect:!0})],ou.prototype,`readonly`,void 0),j(`dz-rating`,ou);var su=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},cu=[`brand`,`success`,`warning`,`danger`,`info`,`quiet`],lu=[`medium`,`small`,`large`],uu=class extends w{constructor(){super(...arguments),this.value=0,this.max=100,this.label=``,this.tone=`brand`,this.size=`medium`}get share(){return this.max>0?Math.min(1,Math.max(0,this.value/this.max)):0}updated(){this.renderRoot.querySelector(`.ring`)?.style.setProperty(`--part`,String(this.share))}render(){return v`<div
      class="ring ${A(cu,this.tone)} ${A(lu,this.size)} ${this.share===0?`is-empty`:``}"
      part="ring"
      role=${this.label?`meter`:x}
      aria-label=${this.label||x}
      aria-valuenow=${this.label?this.value:x}
      aria-valuemin=${this.label?0:x}
      aria-valuemax=${this.label?this.max:x}
    >
      <svg aria-hidden="true">${y`<circle cx="50%" cy="50%" /><circle class="done" cx="50%" cy="50%" pathLength="1" />`}</svg>
      <span class="inside"><slot></slot></span>
    </div>`}static{this.styles=[k,o`
      :host {
        display: inline-block;
        vertical-align: middle;
      }

      .ring {
        --part: 0;
        --line: 0.3125rem;
        position: relative;
        display: grid;
        place-items: center;
        inline-size: var(--box);
        block-size: var(--box);
      }

      .small {
        --box: 3rem;
        --letters: 0.75rem;
      }

      .medium {
        --box: 5rem;
        --letters: 1.125rem;
      }

      .large {
        --box: 7rem;
        --letters: 1.5rem;
      }

      .brand {
        --fill: var(--dz-color-bg-brand);
      }

      .success {
        --fill: var(--dz-color-text-success);
      }

      .warning {
        --fill: var(--dz-chart-2);
      }

      .danger {
        --fill: var(--dz-color-bg-danger-strong);
      }

      .info {
        --fill: var(--dz-chart-3);
      }

      .quiet {
        --fill: var(--dz-color-border-strong);
      }

      svg {
        position: absolute;
        inset: 0;
        inline-size: 100%;
        block-size: 100%;
        overflow: visible;
        rotate: -90deg;
      }

      :host(:dir(rtl)) svg {
        scale: 1 -1;
      }

      /* The line keeps its thickness at every size. */
      circle {
        r: calc(50% - var(--line) / 2);
        fill: none;
        stroke: var(--dz-color-bg-neutral-active);
        stroke-width: var(--line);
      }

      .done {
        stroke: var(--fill);
        stroke-dasharray: var(--part) 1;
        stroke-linecap: round;
        transition: stroke-dasharray var(--dz-motion-duration-slow) var(--dz-motion-easing-standard);
      }

      .is-empty .done {
        visibility: hidden;
      }

      .inside {
        font-size: var(--letters);
        font-weight: 700;
        font-variant-numeric: tabular-nums;
      }

      @media (forced-colors: active) {
        .done {
          stroke: Highlight;
        }
      }
    `]}};su([D({type:Number})],uu.prototype,`value`,void 0),su([D({type:Number})],uu.prototype,`max`,void 0),su([D()],uu.prototype,`label`,void 0),su([D()],uu.prototype,`tone`,void 0),su([D()],uu.prototype,`size`,void 0),j(`dz-ring`,uu);function du(e,t){if(!e||(e.hidden=!t,!t))return;let n=!e.style.getPropertyValue(`--wide`),r=parseFloat(getComputedStyle(document.documentElement).fontSize);n&&e.style.setProperty(`transition`,`none`);let i=e.parentElement,a=t.getBoundingClientRect().left-i.getBoundingClientRect().left-i.clientLeft+i.scrollLeft;e.style.setProperty(`--from`,`${a/r}rem`),e.style.setProperty(`--wide`,`${t.offsetWidth/r}rem`),n&&requestAnimationFrame(()=>e.style.removeProperty(`transition`))}var ed=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},td=class extends w{constructor(){super(...arguments),this.value=``,this.disabled=!1}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`radio`)}updated(){this.disabled?this.setAttribute(`aria-disabled`,`true`):this.removeAttribute(`aria-disabled`)}render(){return v`<slot name="start"></slot><slot></slot>`}static{this.styles=[k,o`
      :host {
        position: relative;
        display: inline-flex;
        flex: 1;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        min-block-size: 2rem;
        padding-inline: 1rem;
        border-radius: var(--dz-radius-medium);
        color: var(--dz-color-text-muted);
        font-size: 0.875rem;
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        transition: color var(--dz-motion-duration-fast);
        -webkit-tap-highlight-color: transparent;
      }

      :host([aria-checked='true']) {
        color: var(--dz-color-text-default);
      }

      :host([disabled]) {
        opacity: 0.5;
        cursor: not-allowed;
      }

      :host(:focus-visible) {
        outline: 0.125rem solid var(--dz-color-border-focus);
      }

      ::slotted(svg) {
        inline-size: 1.125rem;
        block-size: 1.125rem;
      }

      @media (hover: hover) {
        :host(:hover:not([disabled])) {
          color: var(--dz-color-text-default);
        }
      }

      @media (forced-colors: active) {
        :host([aria-checked='true']) {
          outline: 0.125rem solid Highlight;
        }
      }
    `]}};ed([D({reflect:!0})],td.prototype,`value`,void 0),ed([D({type:Boolean,reflect:!0})],td.prototype,`disabled`,void 0);var nd=class extends w{constructor(){super(...arguments),this.value=``,this.label=``,this.measure=new ResizeObserver(()=>this.move())}connectedCallback(){super.connectedCallback(),this.measure.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.measure.disconnect()}focus(e){this.chosen?.focus(e)}get segments(){return[...this.querySelectorAll(`dz-segment`)]}get chosen(){let{segments:e}=this;return e.find(e=>e.value===this.value)??e.find(e=>!e.disabled)}choose(e){e&&!e.disabled&&e!==this.chosen&&(this.value=e.value,this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0})))}key(e){let t=e.target.closest(`dz-segment`),n=this.segments.filter(e=>!e.disabled),r=e.key===` `?t:n[ic(e,n.indexOf(t),n.length,`both`,this)];r&&(e.preventDefault(),r.focus(),this.choose(r))}move(){du(this.renderRoot.querySelector(`.mark`),this.chosen)}show(){let{chosen:e}=this;for(let t of this.segments)t.setAttribute(`aria-checked`,String(t===e)),t.tabIndex=t===e?0:-1;this.move()}updated(){this.show()}render(){return v`<div class="row" part="row" role="radiogroup" aria-label=${this.label||x} @click=${e=>this.choose(e.target.closest(`dz-segment`))} @keydown=${this.key}>
      <span class="mark" part="mark" hidden></span><slot @slotchange=${this.show}></slot>
    </div>`}static{this.styles=[k,o`
      :host {
        display: inline-block;
        vertical-align: middle;
      }

      .row {
        position: relative;
        display: flex;
        padding: 0.25rem;
        border-radius: var(--dz-radius-large);
        background-color: var(--dz-color-bg-neutral-hover);
      }

      .mark {
        position: absolute;
        inset-block: 0.25rem;
        left: 0;
        inline-size: var(--wide);
        translate: var(--from) 0;
        border-radius: var(--dz-radius-medium);
        background-color: light-dark(#ffffff, var(--dz-color-bg-neutral-active));
        box-shadow: 0 0.0625rem 0.1875rem rgb(0 0 0 / 0.14);
        transition:
          translate var(--dz-motion-duration-normal) var(--dz-motion-easing-standard),
          inline-size var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      .mark[hidden] {
        display: none;
      }
    `]}};ed([D()],nd.prototype,`value`,void 0),ed([D()],nd.prototype,`label`,void 0),j(`dz-segment`,td),j(`dz-segmented`,nd);var rd=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},id=class extends w{constructor(){super(...arguments),this.value=``,this.disabled=!1}static{this.styles=o`
    :host {
      display: none;
    }
  `}};rd([D({reflect:!0})],id.prototype,`value`,void 0),rd([D({type:Boolean,reflect:!0})],id.prototype,`disabled`,void 0);var ad=class extends z{constructor(){super(...arguments),this.value=``,this.placeholder=``,this.size=`medium`,this.watch=new MutationObserver(()=>this.requestUpdate())}connectedCallback(){super.connectedCallback(),this.watch.observe(this,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:[`value`,`disabled`]})}disconnectedCallback(){super.disconnectedCallback(),this.watch.disconnect()}formValue(){return this.value}startAgain(){this.value=this.getAttribute(`value`)??``}chosen(e){this.value=e.target.value,this.answered(),this.tellForm(),this.pass(e)}updated(e){let t=this.control;if(t){let e=[...this.querySelectorAll(`dz-option`)].map(e=>{let t=new Option(e.textContent?.trim(),e.getAttribute(`value`)??``);return t.disabled=e.hasAttribute(`disabled`),t}),n=new Option(this.placeholder,``);n.disabled=this.required,n.hidden=this.required,t.replaceChildren(...this.placeholder?[n]:[],...e),t.value=this.value,t.selectedIndex<0&&(t.selectedIndex=0),this.value!==t.value&&(this.value=t.value)}super.updated(e)}render(){return v`
      ${this.drawLabel(`field`)}
      <div class="box ${A(li,this.size)} ${this.wrong?`is-wrong`:``} ${this.value?``:`is-empty`}" part="box">
        <slot name="start"></slot>
        <select
          id="field"
          part="field"
          ?required=${this.required}
          ?disabled=${this.off}
          aria-invalid=${this.wrong?`true`:x}
          aria-label=${this.spokenName}
          aria-describedby="note"
          @change=${this.chosen}
        ></select>
        <span class="bowl">${M(`down`)}</span>
      </div>
      ${this.drawNote()}
    `}static{this.styles=[k,si,B,o`
      .box {
        position: relative;
        padding-inline: 0;
      }

      ::slotted([slot='start']) {
        margin-inline-start: 0.875rem;
      }

      .box select {
        appearance: none;
        min-block-size: calc(var(--height) - 0.125rem);
        padding-inline: 0.875rem calc(var(--height) + 0.25rem);
        border-radius: inherit;
        text-overflow: ellipsis;
        cursor: pointer;
      }

      .is-empty select {
        color: var(--dz-color-text-muted);
      }

      option {
        background-color: var(--dz-color-bg-default);
        color: var(--dz-color-text-default);
      }

      /* The piece that opens it. */
      .bowl {
        --tall: calc(var(--height) - 0.5rem);
        position: absolute;
        inset-inline-end: 0.1875rem;
        background-color: var(--dz-color-bg-neutral-hover);
        pointer-events: none;
        transition: background-color var(--dz-motion-duration-fast);
      }

      .down {
        inline-size: 1.125rem;
        block-size: 1.125rem;
      }

      @media (hover: hover) {
        .box:hover .bowl {
          background-color: var(--dz-color-bg-neutral-active);
        }
      }
    `]}};rd([D()],ad.prototype,`value`,void 0),rd([D()],ad.prototype,`placeholder`,void 0),rd([D()],ad.prototype,`size`,void 0),j(`dz-option`,id),j(`dz-select`,ad);var od=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},sd=[`text`,`list`,`card`],cd=class extends w{constructor(){super(...arguments),this.shape=`text`,this.lines=3}render(){let e=A(sd,this.shape),t=Array.from({length:Math.min(12,Math.max(1,Math.round(this.lines)||3))},()=>v`<span class="line"></span>`);return v`<div class="place ${e}" role="status" part="place">
      <span class="unseen">${P(this,`loading`)}</span>
      ${e===`text`?t:e===`list`?Array.from({length:3},()=>v`<span class="person"><span class="face"></span><span class="words"><span class="line"></span><span class="line"></span></span></span>`):v`<span class="picture"></span><span class="line"></span><span class="line"></span>`}
    </div>`}static{this.styles=[k,o`
      :host {
        display: block;
      }

      .place,
      .words {
        display: grid;
        flex: 1;
        gap: 0.75rem;
      }

      .list {
        gap: 1.25rem;
      }

      .words {
        gap: 0.5rem;
      }

      .person {
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }

      /* One light passes through all pieces. */
      .line,
      .face,
      .picture {
        background-color: var(--dz-color-bg-neutral-active);
        background-image: linear-gradient(100deg, transparent 35%, color-mix(in oklab, var(--dz-color-bg-brand) 22%, var(--dz-color-bg-default)) 50%, transparent 65%);
        background-size: 200% 100%;
        background-attachment: fixed;
        animation: sweep 2s linear infinite;
      }

      .line {
        block-size: 0.875rem;
        border-radius: var(--dz-radius-full);
      }

      .line:last-child {
        inline-size: 62%;
      }

      .face {
        flex: none;
        inline-size: 2.75rem;
        block-size: 2.75rem;
        border-radius: 50%;
      }

      .card {
        padding: 1rem;
        border: 0.0625rem solid var(--dz-color-border-default);
        border-radius: var(--dz-radius-2xlarge);
      }

      .picture {
        aspect-ratio: 16 / 9;
        border-radius: var(--dz-radius-large);
      }

      @keyframes sweep {
        from {
          background-position: 150% 0;
        }

        to {
          background-position: -50% 0;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .line,
        .face,
        .picture {
          animation: none;
          background-image: none;
        }
      }
    `]}};od([D()],cd.prototype,`shape`,void 0),od([D({type:Number})],cd.prototype,`lines`,void 0),j(`dz-skeleton`,cd);var ld=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},W=class extends z{constructor(){super(...arguments),this.value=0,this.min=0,this.max=100,this.step=1,this.unit=``,this.shown=!1}formValue(){return String(this.value)}startAgain(){this.value=Number(this.getAttribute(`value`)??0)}slide(e){this.value=e.target.valueAsNumber}key(e){let t=e.key===`ArrowLeft`||e.key===`ArrowRight`?rc(e,`row`,this):0;if(!t)return;e.preventDefault();let n=e.target,r=n.value;t>0?n.stepUp():n.stepDown(),n.value!==r&&(n.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),n.dispatchEvent(new Event(`change`,{bubbles:!0})))}get written(){return`${new Intl.NumberFormat(N(this)).format(this.value)}${this.unit}`}updated(e){super.updated(e);let t=this.max>this.min?(this.value-this.min)/(this.max-this.min):0;this.renderRoot.querySelector(`.line`)?.style.setProperty(`--part`,String(Math.min(1,Math.max(0,t))))}render(){return v`
      <div class="head">${this.drawLabel(`field`)}${this.shown?v`<output class="value" part="value" for="field" aria-hidden="true">${this.written}</output>`:x}</div>
      <div class="line" part="line">
        <span class="rail"><span class="done"></span></span><span class="knob" part="knob"></span>
        <input
          id="field"
          type="range"
          min=${this.min}
          max=${this.max}
          step=${this.step}
          .value=${L(String(this.value))}
          ?disabled=${this.off}
          aria-valuetext=${this.unit?this.written:x}
          aria-label=${this.spokenName}
          aria-describedby="note"
          @input=${this.slide}
          @keydown=${this.key}
          @change=${this.pass}
        />
      </div>
      ${this.drawNote()}
    `}static{this.styles=[k,B,o`
      .head {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
      }

      .value {
        margin-inline-start: auto;
        font-size: 0.875rem;
        font-weight: 600;
        line-height: 1.6;
        font-variant-numeric: tabular-nums;
      }

      .line {
        --part: 0;
        --knob: 1.375rem;
        --at: calc(var(--part) * (100% - var(--knob)));
        position: relative;
        block-size: 1.75rem;
      }

      .rail,
      .knob {
        position: absolute;
        pointer-events: none;
      }

      .rail {
        inset-block: 0.6875rem;
        inset-inline: 0;
        overflow: hidden;
        border-radius: var(--dz-radius-full);
        background-color: var(--dz-color-bg-neutral-active);
      }

      .done {
        display: block;
        inline-size: calc(var(--at) + var(--knob) / 2);
        block-size: 100%;
        background-color: var(--dz-color-bg-brand);
      }

      .knob {
        inset-block-start: 0.1875rem;
        inset-inline-start: var(--at);
        inline-size: var(--knob);
        block-size: var(--knob);
        border: 0.25rem solid var(--dz-color-bg-brand);
        border-radius: 50%;
        background-color: var(--dz-color-bg-default);
        transition: box-shadow var(--dz-motion-duration-fast), border-width var(--dz-motion-duration-fast);
      }

      input {
        position: absolute;
        inset: 0;
        inline-size: 100%;
        block-size: 100%;
        opacity: 0;
        cursor: grab;
        touch-action: pan-y;
      }

      input:active {
        cursor: grabbing;
      }

      .line:is(:has(:active), :has(:focus-visible)) .knob {
        box-shadow: 0 0 0 0.25rem color-mix(in oklab, var(--dz-color-bg-brand) 24%, transparent);
      }

      .line:has(:active) .knob {
        border-width: 0.375rem;
      }

      :host(:disabled) .line {
        opacity: 0.45;
      }

      @media (forced-colors: active) {
        .rail {
          border: 0.0625rem solid ButtonText;
        }

        .done {
          background-color: Highlight;
        }

        .knob {
          border-color: Highlight;
        }
      }
    `]}};ld([D({type:Number})],W.prototype,`value`,void 0),ld([D({type:Number})],W.prototype,`min`,void 0),ld([D({type:Number})],W.prototype,`max`,void 0),ld([D({type:Number})],W.prototype,`step`,void 0),ld([D()],W.prototype,`unit`,void 0),ld([D({type:Boolean})],W.prototype,`shown`,void 0),j(`dz-slider`,W);var G=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ud={number:`number`,compact:`short`,percent:`percent`,currency:`money`},K=class extends w{constructor(){super(...arguments),this.heading=``,this.value=0,this.was=0,this.text=``,this.format=`number`,this.currency=`EGP`,this.values=``,this.good=`up`,this.hasIcon=!1}get points(){let e=this.values.split(/[\s,]+/).filter(Boolean).map(Number).filter(Number.isFinite);if(e.length<2)return[];let t=Math.min(...e),n=Math.max(...e)-t||1,r=e=>Math.round(e*100)/100;return e.map((i,a)=>({x:r(a/(e.length-1)*100),y:r(36-(i-t)/n*32)}))}drawWay(){let{points:e}=this;if(!e.length)return x;let t=e.map(({x:t,y:n},r)=>{let i=e[r-1];if(!i)return`M${t} ${n}`;let a=(i.x+t)/2;return`C${a} ${i.y} ${a} ${n} ${t} ${n}`}).join(``);return v`<div class="way" part="chart" aria-hidden="true">
      <svg viewBox="0 0 100 40" preserveAspectRatio="none">${y`<path class="ground" d="${t}L100 40L0 40Z" /><path class="line" d=${t} />`}</svg>
      <span class="end"></span>
    </div>`}drawChange(){if(!this.was)return x;let e=(this.value-this.was)/Math.abs(this.was)*100,t=e>0,n=Math.abs(e)<.05?`neutral`:t===(A([`up`,`down`],this.good)===`up`)?`success`:`danger`;return v`<span class="change ${n}" part="change">${n===`neutral`?x:v`<span class="unseen">${P(this,t?`up`:`down`)}</span>${M(t?`rise`:`fall`)}`}${nl(this,Math.round(Math.abs(e)*10)/10,`percent`,``)}</span>`}updated(){let e=this.points.at(-1);e&&this.renderRoot.querySelector(`.end`)?.style.setProperty(`top`,`${e.y/40*100}%`)}render(){return v`<div class="card" part="card">
      <div class="top">
        <span class="bowl" part="icon" ?hidden=${!this.hasIcon}><slot name="icon" @slotchange=${e=>this.hasIcon=e.target.assignedNodes().length>0}></slot></span>
        <span part="heading">${this.heading}</span>
      </div>
      <div class="value" part="value"><dz-number .value=${this.value} .format=${ud[this.format]??`number`} .currency=${this.currency}></dz-number></div>
      ${this.was||this.text?v`<div class="under">${this.drawChange()}${this.text?v`<span part="text">${this.text}</span>`:x}</div>`:x}
      ${this.drawWay()}
    </div>`}static{this.styles=[k,si,ci,o`
      :host {
        display: block;
      }

      [hidden] {
        display: none !important;
      }

      .card {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        block-size: 100%;
        padding: 1.25rem;
        overflow: hidden;
        border: 0.0625rem solid var(--dz-color-border-default);
        border-radius: var(--dz-radius-2xlarge);
        background-color: var(--dz-color-bg-default);
      }

      .top {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        color: var(--dz-color-text-muted);
        font-weight: 500;
      }

      .bowl {
        --tall: 2.25rem;
        background-color: var(--dz-color-bg-brand-soft);
        color: var(--dz-color-text-brand);
      }

      ::slotted(*) {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      .value {
        font-size: 1.875rem;
        font-weight: 700;
        line-height: 1.1;
        letter-spacing: -0.02em;
      }

      .under {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.25rem 0.5rem;
        min-block-size: 1.5rem;
        color: var(--dz-color-text-muted);
        font-size: 0.875rem;
      }

      .change {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.125rem 0.5rem 0.125rem 0.375rem;
        border-radius: var(--dz-radius-full);
        background-color: var(--soft);
        color: var(--ink);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }

      .sign {
        inline-size: 1rem;
        block-size: 1rem;
      }

      /* The line, and its end. */
      .way {
        position: relative;
        block-size: 4.5rem;
        margin-block-start: auto;
        direction: ltr;
      }

      .way svg {
        display: block;
        inline-size: 100%;
        block-size: 100%;
        overflow: visible;
        animation: open calc(var(--dz-motion-duration-slow) * 2) var(--dz-motion-easing-standard);
      }

      .ground {
        fill: var(--dz-color-bg-brand);
        opacity: 0.13;
      }

      .line {
        fill: none;
        stroke: var(--dz-color-bg-brand);
        stroke-width: 0.1875rem;
        stroke-linecap: round;
        stroke-linejoin: round;
        vector-effect: non-scaling-stroke;
      }

      .end {
        position: absolute;
        left: 100%;
        inline-size: 0.875rem;
        block-size: 0.875rem;
        border: 0.1875rem solid var(--dz-color-bg-default);
        border-radius: 0.1875rem var(--dz-radius-full) var(--dz-radius-full) 0.1875rem;
        background-color: var(--dz-color-bg-brand);
        translate: -50% -50%;
      }

      @keyframes open {
        from {
          clip-path: inset(-20% 100% -20% 0);
        }

        to {
          clip-path: inset(-20% 0 -20% 0);
        }
      }
    `]}};G([D()],K.prototype,`heading`,void 0),G([D({type:Number})],K.prototype,`value`,void 0),G([D({type:Number})],K.prototype,`was`,void 0),G([D()],K.prototype,`text`,void 0),G([D()],K.prototype,`format`,void 0),G([D()],K.prototype,`currency`,void 0),G([D()],K.prototype,`values`,void 0),G([D()],K.prototype,`good`,void 0),G([O()],K.prototype,`hasIcon`,void 0),j(`dz-stat-card`,K);var dd=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ef=class extends z{constructor(){super(...arguments),this.value=0,this.min=0,this.max=99,this.step=1}formValue(){return String(this.value)}updated(e){super.updated(e),this.control?.style.setProperty(`--digits`,String(Math.max(String(this.value).length,2)))}startAgain(){this.value=Number(this.getAttribute(`value`)??0)}set(e){let t=Math.min(this.max,Math.max(this.min,Number.isFinite(e)?Number(e.toFixed(6)):this.min));t===this.value?this.requestUpdate():(this.value=t,this.answered(),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0})))}keepFocus(e){e.target.closest(`button`)&&e.preventDefault()}key(e){let t=e.key===`ArrowUp`?1:e.key===`ArrowDown`?-1:0;t&&!this.off&&(e.preventDefault(),this.set(this.value+t*this.step))}render(){let e=this.value-this.step,t=this.value+this.step;return v`
      ${this.drawLabel(`field`)}
      <div class="box medium ${this.wrong?`is-wrong`:``}" part="box" @mousedown=${this.keepFocus}>
        <button type="button" class="less" tabindex="-1" aria-hidden="true" ?disabled=${this.off||e<this.min} @click=${()=>this.set(e)}>${M(`minus`)}</button>
        <input
          id="field"
          part="field"
          inputmode="decimal"
          role="spinbutton"
          .value=${L(String(this.value))}
          ?disabled=${this.off}
          aria-valuenow=${this.value}
          aria-valuemin=${this.min}
          aria-valuemax=${this.max}
          aria-invalid=${this.wrong?`true`:x}
          aria-label=${this.spokenName}
          aria-describedby="note"
          @input=${e=>e.stopPropagation()}
          @change=${e=>this.set(Number.parseFloat(e.target.value))}
          @keydown=${this.key}
        />
        <button type="button" class="more bowl" tabindex="-1" aria-hidden="true" ?disabled=${this.off||t>this.max} @click=${()=>this.set(t)}>${M(`minus`)}${M(`minus`)}</button>
      </div>
      ${this.drawNote()}
    `}static{this.styles=[k,si,B,o`
      :host {
        inline-size: fit-content;
      }

      .box {
        gap: 0;
        padding-inline: 0.1875rem;
      }

      .box input {
        --digits: 2;
        flex: none;
        inline-size: calc(var(--digits) * 1ch + 1.75rem);
        text-align: center;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }

      button {
        --tall: calc(var(--height) - 0.5rem);
        display: grid;
        place-items: center;
        inline-size: var(--tall);
        block-size: var(--tall);
        padding: 0;
        border: 0;
        background-color: var(--dz-color-bg-neutral-hover);
        cursor: pointer;
        touch-action: manipulation;
        transition: background-color var(--dz-motion-duration-fast);
      }

      /* The two sides of it look outwards. */
      .less {
        border-start-start-radius: calc(var(--tall) / 2);
        border-end-start-radius: calc(var(--tall) / 2);
        border-start-end-radius: 0.375rem;
        border-end-end-radius: 0.375rem;
      }

      button .sign {
        grid-area: 1 / 1;
        inline-size: 1.125rem;
        block-size: 1.125rem;
        transition: scale var(--dz-motion-duration-normal) var(--dz-motion-easing-lively);
      }

      .more .sign + .sign {
        rotate: 90deg;
      }

      button:active:enabled .sign {
        scale: 0.7;
      }

      button:disabled {
        color: var(--dz-color-text-disabled);
        cursor: not-allowed;
      }

      @media (hover: hover) {
        button:hover:enabled {
          background-color: var(--dz-color-bg-neutral-active);
        }
      }
    `]}};dd([D({type:Number})],ef.prototype,`value`,void 0),dd([D({type:Number})],ef.prototype,`min`,void 0),dd([D({type:Number})],ef.prototype,`max`,void 0),dd([D({type:Number})],ef.prototype,`step`,void 0),j(`dz-stepper`,ef);var tf=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},nf=class extends w{constructor(){super(...arguments),this.heading=``,this.help=``}};tf([D({reflect:!0})],nf.prototype,`heading`,void 0),tf([D({reflect:!0})],nf.prototype,`help`,void 0);var rf=class extends w{constructor(){super(...arguments),this.current=1,this.label=``,this.watch=new MutationObserver(()=>this.requestUpdate())}connectedCallback(){super.connectedCallback(),this.watch.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`heading`,`help`]})}disconnectedCallback(){super.disconnectedCallback(),this.watch.disconnect()}render(){let e=new Intl.NumberFormat(N(this));return v`<ol part="list" aria-label=${this.label||x}>
      ${[...this.querySelectorAll(`dz-step`)].map((t,n)=>{let r=n+1<this.current,i=n+1===this.current,a=t.getAttribute(`help`);return v`<li class=${r?`done`:i?`now`:`next`} aria-current=${i?`step`:`false`}>
          <span class="rail"></span>
          <span class="mark" part="mark">${r?M(`check`):e.format(n+1)}</span>
          <span class="words"><span class="heading">${t.getAttribute(`heading`)}</span>${r?v`<span class="unseen">, ${P(this,`done`)}</span>`:x}${a?v`<span class="help">${a}</span>`:x}</span>
        </li>`})}
    </ol>`}static{this.styles=[k,o`
      :host {
        display: block;
      }

      ol {
        display: flex;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      li {
        --mark: 2.25rem;
        position: relative;
        display: grid;
        flex: 1;
        align-content: start;
        justify-items: center;
        gap: 0.625rem;
        min-inline-size: 0;
        padding-inline: 0.25rem;
        text-align: center;
      }

      /* The rail from the mark before to this one. It fills when that step is done. */
      .rail {
        position: absolute;
        inset-block-start: calc(var(--mark) / 2 - 0.09375rem);
        inset-inline: calc(-50% + var(--mark) / 2 + 0.375rem) calc(50% + var(--mark) / 2 + 0.375rem);
        block-size: 0.1875rem;
        overflow: hidden;
        border-radius: var(--dz-radius-full);
        background-color: var(--dz-color-bg-neutral-active);
      }

      .rail::after {
        content: '';
        position: absolute;
        inset: 0;
        inset-inline-end: 100%;
        background-color: var(--dz-color-bg-brand);
        transition: inset-inline-end var(--dz-motion-duration-slow) var(--dz-motion-easing-standard);
      }

      li:first-child .rail {
        display: none;
      }

      :is(.done, .now) .rail::after {
        inset-inline-end: 0;
      }

      .mark {
        display: grid;
        place-items: center;
        inline-size: var(--mark);
        block-size: var(--mark);
        border-radius: 50%;
        font-size: 0.9375rem;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        transition: background-color var(--dz-motion-duration-normal), color var(--dz-motion-duration-normal);
      }

      .done .mark {
        background-color: var(--dz-color-bg-brand);
        color: var(--dz-color-text-on-brand);
      }

      .now .mark {
        background-color: var(--dz-color-bg-brand-soft);
        box-shadow: inset 0 0 0 0.125rem var(--dz-color-bg-brand);
        color: var(--dz-color-text-brand);
      }

      .next .mark {
        box-shadow: inset 0 0 0 0.125rem var(--dz-color-bg-neutral-active);
        color: var(--dz-color-text-muted);
      }

      .sign {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      .words {
        display: grid;
        min-inline-size: 0;
        max-inline-size: 100%;
        line-height: 1.5;
      }

      .heading {
        font-weight: 600;
      }

      .next .heading,
      .help {
        color: var(--dz-color-text-muted);
      }

      .help {
        font-size: 0.875rem;
      }
    `]}};tf([D({type:Number})],rf.prototype,`current`,void 0),tf([D()],rf.prototype,`label`,void 0),j(`dz-step`,nf),j(`dz-steps`,rf);var af=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},of=[`medium`,`small`,`large`],sf=class extends w{constructor(){super(...arguments),this.size=`medium`,this.label=``}render(){return v`<span class="spinner ${A(of,this.size)}" role="status" part="spinner">
      <span class="unseen">${this.label||P(this,`loading`)}</span><svg viewBox="-20 -20 40 40" aria-hidden="true">${y`<path d="M0 -15A15 15 0 0 1 15 0" /><path class="far" d="M0 15A15 15 0 0 1 -15 0" />`}</svg>
    </span>`}static{this.styles=[k,o`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .spinner {
        display: inline-flex;
        inline-size: var(--box);
        block-size: var(--box);
        color: var(--dz-color-text-brand);
      }

      .small {
        --box: 1.25rem;
      }

      .medium {
        --box: 2rem;
      }

      .large {
        --box: 3.25rem;
      }

      svg {
        inline-size: 100%;
        block-size: 100%;
        fill: none;
        stroke: currentColor;
        stroke-width: 6;
        animation: turn 1s linear infinite;
      }

      .far {
        opacity: 0.45;
      }

      @keyframes turn {
        to {
          rotate: 1turn;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        svg {
          animation: fade 2s ease-in-out infinite;
        }
      }

      @keyframes fade {
        50% {
          opacity: 0.4;
        }
      }
    `]}};af([D()],sf.prototype,`size`,void 0),af([D()],sf.prototype,`label`,void 0),j(`dz-spinner`,sf),j(`dz-switch`,class extends es{render(){return this.drawCheck(`switch`,v`<span class="track"><span class="knob"></span></span>`)}static{this.styles=[k,B,ts,o`
      .track {
        position: relative;
        inline-size: 2.75rem;
        block-size: 1.625rem;
        border-radius: var(--dz-radius-full);
        background-color: var(--dz-color-border-strong);
        transition: background-color var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      .knob {
        position: absolute;
        inset-block: 0.1875rem;
        inset-inline-start: 0.1875rem;
        inline-size: 1.25rem;
        border-radius: var(--dz-radius-full);
        background-color: #ffffff;
        transition: inset-inline-start var(--dz-motion-duration-normal) var(--dz-motion-easing-lively), inline-size var(--dz-motion-duration-fast);
      }

      :checked + .track {
        background-color: var(--dz-color-bg-brand);
      }

      :checked + .track .knob {
        inset-inline-start: 1.3125rem;
        background-color: var(--dz-color-text-on-brand);
      }

      /* Held down, the knob leans to where it will go. */
      .row:active :enabled + .track .knob {
        inline-size: 1.5rem;
      }

      .row:active :enabled:checked + .track .knob {
        inset-inline-start: 1.0625rem;
      }

      .is-wrong .track {
        outline: 0.125rem solid var(--dz-color-text-danger);
        outline-offset: 0.125rem;
      }

      :disabled + .track {
        opacity: 0.45;
      }

      @media (forced-colors: active) {
        .track {
          border: 0.0625rem solid ButtonText;
        }

        .knob {
          background-color: ButtonText;
        }
      }
    `]}});var cf=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},lf=class extends w{constructor(){super(...arguments),this.value=``,this.disabled=!1}connectedCallback(){super.connectedCallback(),this.slot=`tab`,this.setAttribute(`role`,`tab`),this.id||=ea(`tab`)}updated(){this.disabled?this.setAttribute(`aria-disabled`,`true`):this.removeAttribute(`aria-disabled`)}render(){return v`<slot></slot>`}static{this.styles=[k,o`
      :host {
        display: inline-flex;
        flex: none;
        align-items: center;
        gap: 0.5rem;
        min-block-size: 2.75rem;
        border-radius: var(--dz-radius-small);
        font-size: 1rem;
        font-weight: 500;
        white-space: nowrap;
        color: var(--dz-color-text-muted);
        cursor: pointer;
        transition: color var(--dz-motion-duration-fast);
      }

      :host([aria-selected='true']) {
        color: var(--dz-color-text-brand);
      }

      :host([disabled]) {
        opacity: 0.5;
        cursor: not-allowed;
      }

      :host(:focus-visible) {
        outline: 0.125rem solid var(--dz-color-border-focus);
        outline-offset: -0.125rem;
      }

      @media (hover: hover) {
        :host(:hover:not([disabled], [aria-selected='true'])) {
          color: var(--dz-color-text-default);
        }
      }
    `]}};cf([D({reflect:!0})],lf.prototype,`value`,void 0),cf([D({type:Boolean,reflect:!0})],lf.prototype,`disabled`,void 0);var uf=class extends w{constructor(){super(...arguments),this.value=``}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`tabpanel`),this.id||=ea(`panel`)}render(){return v`<slot></slot>`}static{this.styles=[k,o`
      :host {
        display: block;
        padding-block-start: 1.25rem;
        animation: come var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      @keyframes come {
        from {
          opacity: 0;
          translate: 0 0.375rem;
        }
      }
    `]}};cf([D({reflect:!0})],uf.prototype,`value`,void 0);var df=class extends w{constructor(){super(...arguments),this.value=``,this.label=``,this.measure=new ResizeObserver(()=>this.move())}connectedCallback(){super.connectedCallback(),this.measure.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.measure.disconnect()}own(e){return[...this.children].filter(t=>t.localName===e)}get open(){let e=this.own(`dz-tab`);return e.find(e=>e.value===this.value)??e.find(e=>!e.disabled)}choose(e){e&&!e.disabled&&e!==this.open&&(this.value=e.value,this.dispatchEvent(new Event(`change`,{bubbles:!0})))}key(e){let t=this.own(`dz-tab`).filter(e=>!e.disabled),n=t[ic(e,t.indexOf(e.target.closest(`dz-tab`)),t.length,`row`,this)];n&&(e.preventDefault(),n.focus(),n.scrollIntoView({block:`nearest`,inline:`nearest`}),this.choose(n))}move(){du(this.renderRoot.querySelector(`.mark`),this.open)}show(){let{open:e}=this,t=this.own(`dz-tab-panel`);for(let n of this.own(`dz-tab`)){let r=t.find(e=>e.value===n.value);n.setAttribute(`aria-selected`,String(n===e)),n.tabIndex=n===e?0:-1,this.measure.observe(n),r&&(n.setAttribute(`aria-controls`,r.id),r.setAttribute(`aria-labelledby`,n.id),r.hidden=n!==e)}this.move()}updated(){this.show()}render(){return v`
      <div class="row" part="row" role="tablist" aria-label=${this.label||x} @click=${e=>this.choose(e.target.closest(`dz-tab`))} @keydown=${this.key}>
        <slot name="tab" @slotchange=${this.show}></slot>
        <span class="mark" part="mark" hidden></span>
      </div>
      <slot @slotchange=${this.show}></slot>
    `}static{this.styles=[k,o`
      :host {
        display: block;
        min-inline-size: 0;
      }

      .row {
        position: relative;
        display: flex;
        gap: 1.5rem;
        overflow-x: auto;
        scrollbar-width: none;
        box-shadow: inset 0 -0.0625rem 0 var(--dz-color-border-default);
      }

      .row::-webkit-scrollbar {
        display: none;
      }

      .mark {
        position: absolute;
        inset-block-end: 0;
        left: 0;
        inline-size: var(--wide);
        block-size: 0.1875rem;
        translate: var(--from) 0;
        border-radius: var(--dz-radius-full);
        background-color: var(--dz-color-bg-brand);
        transition: translate var(--dz-motion-duration-normal) var(--dz-motion-easing-standard), inline-size var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      .mark[hidden] {
        display: none;
      }
    `]}};cf([D()],df.prototype,`value`,void 0),cf([D()],df.prototype,`label`,void 0),j(`dz-tab`,lf),j(`dz-tab-panel`,uf),j(`dz-tabs`,df);var ep=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},tp=class extends w{constructor(){super(...arguments),this.removable=!1}leave(){this.dispatchEvent(new Event(`remove`,{bubbles:!0,cancelable:!0}))&&(this.hidden=!0)}render(){return v`<span class="tag ${this.removable?`removable`:``}" part="tag">
      <slot name="start"></slot><slot></slot>
      ${this.removable?v`<button type="button" aria-label="${P(this,`remove`)} ${this.textContent?.trim()}" @click=${this.leave}>${M(`close`)}</button>`:x}
    </span>`}static{this.styles=[k,o`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .tag {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        min-block-size: 2rem;
        padding-inline: 0.75rem;
        border-radius: var(--dz-radius-medium);
        background-color: var(--dz-color-bg-neutral-hover);
        font-size: 0.875rem;
        font-weight: 500;
      }

      .removable {
        padding-inline-end: 0.25rem;
      }

      ::slotted(svg) {
        inline-size: 1rem;
        block-size: 1rem;
      }

      button {
        display: grid;
        place-items: center;
        inline-size: 1.5rem;
        block-size: 1.5rem;
        padding: 0;
        border: 0;
        border-radius: 0.375rem;
        background: none;
        color: var(--dz-color-text-muted);
        cursor: pointer;
        transition: background-color var(--dz-motion-duration-fast), color var(--dz-motion-duration-fast);
      }

      .sign {
        inline-size: 1rem;
        block-size: 1rem;
      }

      @media (hover: hover) {
        button:hover {
          background-color: var(--dz-color-bg-neutral-active);
          color: var(--dz-color-text-default);
        }
      }
    `]}};ep([D({type:Boolean})],tp.prototype,`removable`,void 0),j(`dz-tag`,tp);var np=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},rp=class extends z{constructor(){super(...arguments),this.value=``,this.placeholder=``,this.rows=3,this.maxlength=0,this.readonly=!1}formValue(){return this.value}startAgain(){this.value=this.getAttribute(`value`)??``}updated(e){super.updated(e),this.control?.style.setProperty(`--rows`,String(Math.max(1,this.rows||3))),this.grow()}grow(){let{control:e}=this;e&&!CSS.supports(`field-sizing`,`content`)&&(e.style.setProperty(`block-size`,`auto`),e.style.setProperty(`block-size`,`${e.scrollHeight/parseFloat(getComputedStyle(document.documentElement).fontSize)}rem`))}typed(e){this.value=e.target.value,this.answered(),this.tellForm(),this.grow()}render(){return v`
      ${this.drawLabel(`field`)}
      <div class="box medium ${this.wrong?`is-wrong`:``}" part="box">
        <textarea
          id="field"
          part="field"
          rows=${Math.max(1,this.rows||3)}
          .value=${L(this.value)}
          placeholder=${this.placeholder||x}
          maxlength=${this.maxlength||x}
          ?required=${this.required}
          ?disabled=${this.off}
          ?readonly=${this.readonly}
          aria-invalid=${this.wrong?`true`:x}
          aria-label=${this.spokenName}
          aria-describedby="note"
          @input=${this.typed}
          @change=${this.pass}
        ></textarea>
      </div>
      ${this.drawNote()}
    `}static{this.styles=[k,B,o`
      .box {
        padding-block: 0.5rem;
      }

      textarea {
        display: block;
        min-block-size: calc(var(--rows, 3) * 1.5em);
        max-block-size: 20rem;
        field-sizing: content;
        resize: none;
      }
    `]}};np([D()],rp.prototype,`value`,void 0),np([D()],rp.prototype,`placeholder`,void 0),np([D({type:Number})],rp.prototype,`rows`,void 0),np([D({type:Number})],rp.prototype,`maxlength`,void 0),np([D({type:Boolean,reflect:!0})],rp.prototype,`readonly`,void 0),j(`dz-textarea`,rp);var ip=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ap=[`done`,`current`,`next`,`problem`],op=class extends w{connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`list`)}render(){return v`<slot></slot>`}static{this.styles=[k,o`
      :host {
        display: block;
      }
    `]}},sp=class extends w{constructor(){super(...arguments),this.heading=``,this.text=``,this.time=``,this.status=`done`}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`listitem`)}drawMark(e){return e===`done`?v`<svg viewBox="0 0 16 16">${y`<path d="M4 8.4L7 11.2L12 5" />`}</svg>`:e===`problem`?v`<svg viewBox="0 0 16 16">${y`<path d="M8 4V8.6M8 11.6V11.7" />`}</svg>`:e===`next`?v`<span class="hollow"></span>`:v`<svg class="turning" viewBox="-20 -20 40 40">${y`<path d="M0 -13A13 13 0 0 1 13 0" /><path class="far" d="M0 13A13 13 0 0 1 -13 0" />`}</svg>`}render(){let e=A(ap,this.status);return v`<div class="item ${e}" part="item">
      <span class="rail"></span>
      <span class="mark" part="mark" aria-hidden="true"><slot name="icon">${this.drawMark(e)}</slot></span>
      <div class="words">
        ${this.time?v`<span class="time" part="time">${this.time}</span>`:x}
        <span class="heading" part="heading"><span class="unseen">${P(this,e)}: </span>${this.heading}</span>
        ${this.text?v`<span class="text" part="text">${this.text}</span>`:x}
        <slot></slot>
      </div>
    </div>`}static{this.styles=[k,o`
      :host {
        display: block;
      }

      .item {
        --mark: 2.25rem;
        --color: var(--dz-color-bg-brand);
        --on: var(--dz-color-text-on-brand);
        position: relative;
        display: grid;
        grid-template-columns: var(--mark) minmax(0, 1fr);
        gap: 1rem;
        padding-block-end: 1.5rem;
      }

      .problem {
        --color: var(--dz-color-bg-danger-strong);
        --on: var(--dz-color-text-on-danger-strong);
      }

      /* The rail goes from this mark to the next one. The last one has none. */
      .rail {
        position: absolute;
        inset-block: var(--mark) 0;
        inset-inline-start: calc(var(--mark) / 2 - 0.09375rem);
        inline-size: 0.1875rem;
        background-color: var(--dz-color-bg-neutral-active);
      }

      :is(.done, .problem) .rail {
        background-color: var(--color);
      }

      :host(:last-of-type) .rail {
        display: none;
      }

      :host(:last-of-type) .item {
        padding-block-end: 0;
      }

      .mark {
        position: relative;
        display: grid;
        place-items: center;
        inline-size: var(--mark);
        block-size: var(--mark);
        border-radius: 50%;
        background-color: var(--color);
        color: var(--on);
      }

      .mark svg,
      .mark ::slotted(*) {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      .mark svg {
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .current .mark {
        background-color: color-mix(in oklab, var(--color) 16%, var(--dz-color-bg-default));
        color: var(--dz-color-text-brand);
      }

      .mark .turning {
        inline-size: 100%;
        block-size: 100%;
        stroke-width: 5;
        stroke-linecap: butt;
        animation: turn 2.4s linear infinite;
      }

      .far {
        opacity: 0.45;
      }

      @keyframes turn {
        to {
          rotate: 1turn;
        }
      }

      .next .mark {
        border: 0.1875rem solid var(--dz-color-bg-neutral-active);
        background-color: var(--dz-color-bg-default);
        color: var(--dz-color-text-muted);
      }

      .hollow {
        inline-size: 0.5rem;
        block-size: 0.5rem;
        border-radius: 50%;
        background-color: var(--dz-color-border-strong);
      }

      .words {
        display: grid;
        align-content: start;
        gap: 0.25rem;
        padding-block-start: 0.3125rem;
      }

      .time,
      .text {
        color: var(--dz-color-text-muted);
      }

      .time {
        font-size: 0.875rem;
        font-variant-numeric: tabular-nums;
      }

      .heading {
        font-size: 1.125rem;
        font-weight: 600;
        line-height: 1.3;
      }

      .next .heading {
        color: var(--dz-color-text-muted);
      }

      .text {
        line-height: 1.6;
      }

      @media (prefers-reduced-motion: reduce) {
        .mark .turning {
          animation: none;
        }
      }
    `]}};ip([D()],sp.prototype,`heading`,void 0),ip([D()],sp.prototype,`text`,void 0),ip([D()],sp.prototype,`time`,void 0),ip([D()],sp.prototype,`status`,void 0),j(`dz-timeline`,op),j(`dz-timeline-item`,sp);var cp=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},lp=sr(class extends cr{constructor(e){if(super(e),e.type!==T.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=e._$AH,{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=E(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=E(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=E(i[d],a[m]),ei(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=E(i[f],a[p]),ei(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=cp(o,p,m),u=cp(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=ei(e,i[d]);E(t,a[p]),c[p]=t}else c[p]=E(n,a[p]),ei(e,i[d],n),i[t]=null;p++}else ri(i[f]),f--}else ri(i[d]),d++;for(;p<=m;){let t=ei(e,c[m+1]);E(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&ri(e)}return this.ut=o,ni(e,c),b}}),up=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},dp=[`success`,`info`,`warning`,`error`],em=0,tm=class extends w{constructor(){super(...arguments),this.lang=``,this.list=[]}show(e){let t={...e,key:++em,left:e.duration??(e.action?8e3:5e3),since:0,timer:0};this.list=[...this.list,t].slice(-4);let n=this;return n.matches(`:popover-open`)&&n.hidePopover(),n.showPopover(),this.run(t),()=>this.close(t)}connectedCallback(){super.connectedCallback(),this.setAttribute(`popover`,`manual`)}run(e){e.left&&(e.since=performance.now(),e.timer=window.setTimeout(()=>this.close(e),e.left))}rest(e){clearTimeout(e.timer),e.left&&=Math.max(1e3,e.left-(performance.now()-e.since))}async close(e){clearTimeout(e.timer);let t=this.renderRoot.querySelector(`[data-key="${e.key}"]`),n=ui(this,`normal`);t&&n&&await t.animate({opacity:0,scale:.94},{duration:n,easing:`ease-in`,fill:`forwards`}).finished.catch(()=>void 0),this.list=this.list.filter(t=>t!==e),await this.updateComplete,!this.list.length&&this.matches(`:popover-open`)&&this.hidePopover()}render(){return v`<div class="list" role="region" aria-label=${P(this,`notices`)}>
      ${lp(this.list,e=>e.key,e=>{let t=A(dp,e.variant??`success`);return v`<div
            class="toast ${t}"
            data-key=${e.key}
            role=${t===`error`?`alert`:`status`}
            @pointerenter=${()=>this.rest(e)}
            @pointerleave=${()=>this.run(e)}
            @focusin=${()=>this.rest(e)}
            @focusout=${()=>this.run(e)}
          >
            <span class="bowl">${M(na(t))}</span>
            <div class="body">
              <div class="words"><strong>${e.heading}</strong>${e.text?v`<span>${e.text}</span>`:x}</div>
              ${e.action?v`<button
                    type="button"
                    class="action"
                    @click=${()=>{e.action?.run(),this.close(e)}}
                  >${e.action.label}</button>`:x}
              <button type="button" class="close" aria-label=${P(this,`close`)} @click=${()=>this.close(e)}>${M(`close`)}</button>
            </div>
          </div>`})}
    </div>`}static{this.styles=[k,si,ci,o`
      :host {
        position: fixed;
        inset: auto;
        inset-block-end: max(1rem, env(safe-area-inset-bottom));
        inset-inline-end: 1rem;
        inline-size: min(25rem, calc(100vw - 2rem));
        margin: 0;
        padding: 0;
        border: 0;
        background: none;
        overflow: visible;
      }

      :host(:not(:popover-open)) {
        display: none;
      }

      .list {
        display: grid;
        gap: 0.5rem;
      }

      .toast {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 0.75rem;
        border: 0.0625rem solid var(--dz-color-border-default);
        border-radius: var(--dz-radius-2xlarge);
        background-color: var(--dz-color-bg-default);
        color: var(--dz-color-text-default);
        box-shadow: 0 1rem 2.5rem -0.75rem rgb(0 0 0 / 0.28);
        animation: come var(--dz-motion-duration-slow) var(--dz-motion-easing-standard);
      }

      @keyframes come {
        from {
          translate: 0 1.5rem;
          opacity: 0;
        }
      }

      .bowl {
        --tall: 2.5rem;
        background-color: var(--soft);
        color: var(--ink);
      }

      .bowl .sign {
        inline-size: 1.5rem;
        block-size: 1.5rem;
      }

      .body {
        display: flex;
        flex: 1;
        align-items: center;
        gap: 0.25rem;
        min-inline-size: 0;
        min-block-size: 2.5rem;
        line-height: 1.5;
      }

      .words {
        flex: 1;
        min-inline-size: 0;
      }

      strong,
      .words span {
        display: block;
      }

      strong {
        font-weight: 600;
      }

      .words span {
        color: var(--dz-color-text-muted);
        font-size: 0.9375rem;
      }

      button {
        flex: none;
        min-block-size: 2rem;
        border: 0;
        background: none;
        cursor: pointer;
      }

      .action {
        padding-inline: 0.75rem;
        border-radius: var(--dz-radius-medium);
        font-weight: 500;
        color: var(--dz-color-text-brand);
      }

      .close {
        display: grid;
        place-items: center;
        inline-size: 2rem;
        padding: 0;
        border-radius: 50%;
        color: var(--dz-color-text-muted);
      }

      .close .sign {
        inline-size: 1.125rem;
        block-size: 1.125rem;
      }

      @media (hover: hover) {
        button:hover {
          background-color: var(--dz-color-bg-neutral-hover);
        }
      }
    `]}};up([D()],tm.prototype,`lang`,void 0),up([O()],tm.prototype,`list`,void 0),j(`dz-toaster`,tm);function nm(e){let t=document.querySelector(`dz-toaster`);return t||(t=document.createElement(`dz-toaster`),document.body.append(t)),t.show(e)}var rm=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},im=class extends w{constructor(){super(),this.text=``,this.timer=0,this.escape=e=>{e.key===`Escape`&&this.hide()},this.addEventListener(`pointerenter`,e=>{e.pointerType!==`touch`&&(this.timer=window.setTimeout(()=>this.show(),250))}),this.addEventListener(`pointerleave`,()=>this.hide()),this.addEventListener(`focusin`,()=>{this.querySelector(`:focus-visible`)&&this.show()}),this.addEventListener(`focusout`,()=>this.hide()),this.addEventListener(`pointerdown`,()=>this.hide())}disconnectedCallback(){super.disconnectedCallback(),this.hide()}get box(){return this.renderRoot.querySelector(`.box`)}show(){let{box:e}=this,t=this.firstElementChild;e&&t&&this.text&&!e.matches(`:popover-open`)&&(e.showPopover(),this.letGo=ac(t,e,!0,!0),document.addEventListener(`keydown`,this.escape,{capture:!0}))}hide(){clearTimeout(this.timer),this.letGo?.(),this.letGo=void 0,document.removeEventListener(`keydown`,this.escape,{capture:!0}),this.box?.matches(`:popover-open`)&&this.box.hidePopover()}tell(){this.firstElementChild?.setAttribute(`aria-description`,this.text)}updated(e){e.has(`text`)&&this.tell()}render(){return v`<slot @slotchange=${this.tell}></slot><span class="box" part="tooltip" popover="manual" aria-hidden="true">${this.text}</span>`}static{this.styles=[k,o`
      :host {
        display: inline-block;
      }

      .box {
        position: fixed;
        inset: auto;
        max-inline-size: min(18rem, calc(100vw - 1rem));
        margin: 0;
        padding: 0.375rem 0.75rem;
        border: 0;
        border-radius: var(--dz-radius-medium);
        background-color: var(--dz-color-text-default);
        color: var(--dz-color-bg-default);
        font-size: 0.875rem;
        line-height: 1.5;
        pointer-events: none;
      }

      .box:popover-open {
        animation: come var(--dz-motion-duration-normal) var(--dz-motion-easing-standard);
      }

      @keyframes come {
        from {
          opacity: 0;
          translate: 0 0.25rem;
          scale: 0.96;
        }
      }
    `]}};rm([D()],im.prototype,`text`,void 0),j(`dz-tooltip`,im);var q=e=>v`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${e} /></svg>`,J={mail:`M4 6.5h16v11H4zM4.5 7l7.5 6 7.5-6`,arrow:`M5.5 12h13M13 6.5l5.5 5.5-5.5 5.5`,pen:`M5 19l1-4L15.5 5.5l3 3L9 18z`,copy:`M9 9h10v10H9zM5 15V5h10`,share:`M12 15V4.5M8 8l4-4 4 4M5 13v6h14v-6`,chart:`M5 19V5M5 19h14M9 15l3.5-4 2.5 2.5L19 8`,bin:`M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7`},am=e=>v`<span slot="icon" class="pic">${q(e)}</span>`;function om(e){let t=e.currentTarget;t.state=`checking`,setTimeout(()=>t.state=t.value===`482913`?`right`:`wrong`,1100)}var sm=e=>e.currentTarget.closest(`.tile`).querySelector(`dz-dialog`),cm={actions:[{name:`button`,wide:!0,show:e=>v`<div class="row">
        <dz-button variant="accent">${e.save}</dz-button><dz-button>${e.next}</dz-button><dz-button variant="secondary">${e.cancel}</dz-button><dz-button variant="destructive">${e.remove}</dz-button>
      </div><div class="row second"><dz-button size="medium" variant="secondary" look="outline">${e.edit}</dz-button><dz-button size="medium" variant="accent" look="subtle">${e.more}</dz-button><dz-button size="medium" variant="accent" loading>${e.save}</dz-button><dz-button size="medium" disabled>${e.share}</dz-button></div>`},{name:`segmented`,show:e=>v`<dz-segmented value="week"><dz-segment value="day">${e.day}</dz-segment><dz-segment value="week">${e.week}</dz-segment><dz-segment value="month">${e.month}</dz-segment></dz-segmented>`},{name:`menu`,show:e=>v`<dz-menu label=${e.menu}>
        <dz-button slot="trigger" variant="secondary">${e.menu}</dz-button>
        <dz-menu-item><span slot="start" class="pic">${q(J.pen)}</span>${e.edit}</dz-menu-item>
        <dz-menu-item><span slot="start" class="pic">${q(J.copy)}</span>${e.copy}</dz-menu-item>
        <dz-menu-item><span slot="start" class="pic">${q(J.share)}</span>${e.share}</dz-menu-item>
        <dz-menu-item variant="destructive"><span slot="start" class="pic">${q(J.bin)}</span>${e.remove}</dz-menu-item>
      </dz-menu>`},{name:`tabs`,wide:!0,show:e=>v`<dz-tabs value="one">
        <dz-tab value="one">${e.t1}</dz-tab><dz-tab value="two">${e.t2}</dz-tab><dz-tab value="three">${e.t3}</dz-tab>
        <dz-tab-panel value="one">${e.p1}</dz-tab-panel><dz-tab-panel value="two">${e.p2}</dz-tab-panel><dz-tab-panel value="three">${e.p3}</dz-tab-panel>
      </dz-tabs>`},{name:`accordion`,wide:!0,show:e=>v`<div><dz-accordion name="ask" heading=${e.q1} open>${e.a1}</dz-accordion><dz-accordion name="ask" heading=${e.q2}>${e.a2}</dz-accordion></div>`},{name:`steps`,full:!0,show:e=>v`<dz-steps current="2"><dz-step heading=${e.s1} help=${e.s1h}></dz-step><dz-step heading=${e.s2} help=${e.s2h}></dz-step><dz-step heading=${e.s3} help=${e.s3h}></dz-step></dz-steps>`},{name:`pagination`,wide:!0,show:()=>v`<dz-pagination page="2" pages="12"></dz-pagination>`},{name:`breadcrumb`,wide:!0,show:e=>v`<dz-breadcrumb><a href="#parts">${e.home}</a><a href="#parts">${e.projects}</a><span>${e.now}</span></dz-breadcrumb>`}],forms:[{name:`input`,show:e=>v`<div class="stack">
        <dz-input label=${e.name} placeholder=${e.namePlace} required></dz-input>
        <dz-input label=${e.mail} value="salma.example.com" error=${e.mailWrong}><span slot="start" class="pic">${q(J.mail)}</span></dz-input>
      </div>`},{name:`otp`,wide:!0,show:e=>v`<div class="stack"><dz-otp label=${e.code} help=${e.codeHelp} length="6" @complete=${om}></dz-otp></div>`},{name:`select`,show:e=>v`<dz-select label=${e.city} placeholder=${e.cityPlace}><dz-option value="cairo">${e.c1}</dz-option><dz-option value="riyadh">${e.c2}</dz-option><dz-option value="dubai">${e.c3}</dz-option><dz-option value="casa">${e.c4}</dz-option></dz-select>`},{name:`radio`,show:e=>v`<dz-radio-group label=${e.ship} value="express"><dz-radio value="standard" help=${e.r1h}>${e.r1}</dz-radio><dz-radio value="express" help=${e.r2h}>${e.r2}</dz-radio></dz-radio-group>`},{name:`checkbox`,show:e=>v`<div class="stack tight"><dz-checkbox checked>${e.agree}</dz-checkbox><dz-checkbox>${e.gift}</dz-checkbox></div>`},{name:`switch`,show:e=>v`<dz-switch checked>${e.quiet}</dz-switch>`},{name:`slider`,show:e=>v`<dz-slider shown label=${e.budget} value="60" unit="%"></dz-slider>`},{name:`stepper`,show:e=>v`<dz-stepper label=${e.amount} value="2" min="1" max="9"></dz-stepper>`},{name:`rating`,show:e=>v`<div class="stack tight"><dz-rating label=${e.rate} value="4"></dz-rating></div>`},{name:`textarea`,show:e=>v`<dz-textarea label=${e.note} placeholder=${e.notePlace}></dz-textarea>`},{name:`file-drop`,show:e=>v`<dz-file-drop label=${e.dropLabel} text=${e.dropHead} help=${e.dropText} accept=".pdf,image/*" limit="10" multiple></dz-file-drop>`}],data:[{name:`stat-card`,wide:!0,show:e=>v`<div class="pair">
        <dz-stat-card heading=${e.sales} value="48200" was="41900" format="currency" currency="USD" text=${e.since} values="28,31,30,36,34,41,39,48">${am(J.chart)}</dz-stat-card>
        <dz-stat-card heading=${e.complaints} value="14" was="23" good="down" text=${e.since} values="26,24,25,21,23,18,16,14">${am(J.mail)}</dz-stat-card>
      </div>`},{name:`card`,show:e=>v`<dz-card look="outline"><img slot="media" src="./studio.webp" alt="" width="640" height="400" loading="lazy" /><h3 slot="title">${e.cardHead}</h3><p slot="subtitle">${e.cardPrice}</p><p>${e.cardText}</p><dz-button slot="footer" variant="accent" size="medium">${e.add}</dz-button></dz-card>`},{name:`timeline`,show:e=>v`<dz-timeline><dz-timeline-item heading=${e.tl1} time=${e.h1}></dz-timeline-item><dz-timeline-item heading=${e.tl2} time=${e.h2}></dz-timeline-item><dz-timeline-item heading=${e.tl3} time=${e.now2} text=${e.tl3t} status="current"></dz-timeline-item><dz-timeline-item heading=${e.tl4} status="next"></dz-timeline-item></dz-timeline>`},{name:`empty-state`,show:e=>v`<dz-empty-state picture="inbox" heading=${e.emptyHead} text=${e.emptyText}><dz-button slot="actions" variant="accent" size="medium">${e.emptyGo}</dz-button></dz-empty-state>`},{name:`ring`,show:e=>v`<div class="row"><dz-ring value="72" label=${e.goal} size="large">72%</dz-ring><dz-ring value="5" max="8" label=${e.goal} tone="success">5/8</dz-ring></div>`},{name:`number`,wide:!0,show:()=>v`<div class="big"><dz-number value="128450" format="money" currency="USD"></dz-number><dz-number value="18.4" format="percent"></dz-number><dz-number value="2600000" format="short"></dz-number></div>`},{name:`avatar`,show:()=>v`<div class="row"><dz-avatar name="Salma Adel" size="large" color="blue"></dz-avatar><dz-avatar name="Omar Said" color="orange"></dz-avatar><dz-avatar name="ليلى حسن" color="green"></dz-avatar><dz-avatar name="Nour Aziz" size="small"></dz-avatar></div>`},{name:`badge`,show:e=>v`<div class="row"><dz-badge variant="success">${e.active}</dz-badge><dz-badge>${e.draft}</dz-badge><dz-badge variant="warning">${e.late}</dz-badge><dz-badge variant="primary" look="solid">${e.fresh}</dz-badge></div>`},{name:`tag`,show:e=>v`<div class="row"><dz-tag removable>${e.f1}</dz-tag><dz-tag removable>${e.f2}</dz-tag><dz-tag>${e.f3}</dz-tag></div>`},{name:`skeleton`,show:()=>v`<div class="stack"><dz-skeleton shape="list"></dz-skeleton></div>`}],feedback:[{name:`message`,wide:!0,show:e=>v`<div class="stack"><dz-message variant="success" heading=${e.msgHead} closable>${e.msg}</dz-message><dz-message variant="warning" heading=${e.warnHead}>${e.warn}<dz-button slot="actions" size="medium" variant="secondary" look="outline">${e.renew}</dz-button></dz-message></div>`},{name:`toast`,show:e=>v`<dz-button variant="secondary" size="medium" @click=${()=>nm({heading:e.toastHead,text:e.toastText,variant:`success`,action:{label:e.undo,run:()=>void 0}})}>${e.toastGo}</dz-button>`},{name:`dialog`,show:e=>v`<dz-button variant="secondary" size="medium" @click=${e=>sm(e)?.show()}>${e.dialogGo}</dz-button>
        <dz-dialog heading=${e.dialogHead}>${e.dialogText}
          <dz-button slot="footer" size="medium" variant="secondary" @click=${e=>sm(e)?.close()}>${e.keep}</dz-button><dz-button slot="footer" size="medium" variant="destructive" @click=${e=>sm(e)?.close()}>${e.remove}</dz-button>
        </dz-dialog>`},{name:`progress`,wide:!0,show:e=>v`<dz-progress label=${e.upload} value="64"></dz-progress>`},{name:`tooltip`,show:e=>v`<dz-tooltip text=${e.tip}><dz-button variant="secondary" size="medium">${e.tipGo}</dz-button></dz-tooltip>`},{name:`spinner`,show:()=>v`<div class="row"><dz-spinner size="large"></dz-spinner><dz-spinner></dz-spinner><dz-spinner size="small"></dz-spinner></div>`}]},Y=[[`label`,`text`,``,`The words above the field`,`النص فوق الحقل`],[`help`,`text`,``,`One line under the field`,`سطر توضيح تحت الحقل`],[`error`,`text`,``,`Shows the field as wrong, with this sentence`,`يُظهر الحقل بحالة خطأ مع هذه الجملة`],[`name`,`text`,``,`The name the form sends`,`الاسم الذي يُرسل مع النموذج`],[`required`,`yes`,``,`The form waits until it is filled`,`لا يُرسل النموذج قبل ملئه`],[`disabled`,`yes`,``,`Switched off`,`غير متاح`]],X=[`label`,`text`,``,`Its name for screen readers`,`اسمه لقارئات الشاشة`],lm=[...Y.slice(1),X],Z=[`input`,`At every change, while people still type or drag`,`مع كل تغيير أثناء الكتابة أو السحب`],Q=[`change`,`When the new value is settled`,`عند اعتماد القيمة الجديدة`],um=[`start`,`An icon before the words`,`أيقونة قبل النص`],dm=[`end`,`An icon after the words`,`أيقونة بعد النص`],eh=e=>[`size`,`small|medium|large`,e,`How large it is`,`الحجم`],th=[{name:`button`,group:`actions`,en:`Does something on this page. To go to another page, use a link.`,ar:`ينفّذ إجراءً في الصفحة نفسها. للانتقال إلى صفحة أخرى استخدم رابطًا.`,example:`<dz-button variant="accent" size="large">Save changes</dz-button>`,options:[[`variant`,`primary|accent|secondary|destructive`,`primary`,`How important it is. "accent" wears your color`,`درجة الأهمية، و accent يأخذ لونك الأساسي`],[`look`,`fill|outline|subtle`,`fill`,`Full, only a line, or only words`,`ممتلئ، أو بإطار فقط، أو نص فقط`],eh(`large`),[`loading`,`yes`,``,`Busy: a turning sign, and no second press`,`مشغول: علامة دوران ولا يقبل ضغطة ثانية`],[`disabled`,`yes`,``,`Switched off`,`غير متاح`],[`block`,`yes`,``,`As wide as its place`,`بعرض المكان كله`],[`type`,`button|submit|reset`,`button`,`What it does to the form around it`,`ما يفعله بالنموذج المحيط به`],[`label`,`text`,``,`A name for screen readers, when it shows only an icon`,`اسم لقارئات الشاشة إذا كان أيقونة فقط`]],slots:[um,dm],events:[[`click`,`Pressed`,`عند الضغط`]]},{name:`segmented`,group:`actions`,en:`One choice out of two to five, all in sight.`,ar:`اختيار واحد من خيارين إلى خمسة، كلها ظاهرة.`,example:`<dz-segmented value="week" label="Period">
  <dz-segment value="day">Day</dz-segment>
  <dz-segment value="week">Week</dz-segment>
  <dz-segment value="month">Month</dz-segment>
</dz-segmented>`,options:[[`value`,`text`,``,`The value of the chosen segment`,`قيمة الخيار المحدد`],X],inside:[[`dz-segment`,[[`value`,`text`,``,`Its value`,`قيمته`],[`disabled`,`yes`,``,`Cannot be chosen`,`لا يمكن اختياره`]],[um]]],events:[Z,Q]},{name:`menu`,group:`actions`,en:`A short list of actions behind a button.`,ar:`قائمة إجراءات قصيرة خلف زر.`,example:`<dz-menu label="Options">
  <dz-button slot="trigger" variant="secondary">Options</dz-button>
  <dz-menu-item id="rename">Rename</dz-menu-item>
  <dz-menu-item variant="destructive">Delete</dz-menu-item>
</dz-menu>`,script:`document.querySelector("#rename").addEventListener("click", () => {
  console.log("Rename was chosen");
});`,options:[[`open`,`yes`,``,`Open or closed. Also show() and close()`,`مفتوحة أو مغلقة، ومعها show() و close()`],X],inside:[[`dz-menu-item`,[[`variant`,`default|destructive`,`default`,`For what cannot be taken back`,`destructive لما لا يمكن التراجع عنه`],[`disabled`,`yes`,``,`Cannot be chosen`,`لا يمكن اختياره`]],[um,dm]]],slots:[[`trigger`,`The button that opens it`,`الزر الذي يفتحها`]],events:[[`click`,`On the item that was chosen`,`على العنصر الذي اختير`]]},{name:`tabs`,group:`actions`,en:`Parts of one page, one at a time. A tab and its panel have the same value.`,ar:`أجزاء من صفحة واحدة، يظهر منها جزء في كل مرة. للتبويب ولوحته القيمة نفسها.`,example:`<dz-tabs value="overview" label="Project">
  <dz-tab value="overview">Overview</dz-tab>
  <dz-tab value="files">Files</dz-tab>
  <dz-tab-panel value="overview">The launch is on track.</dz-tab-panel>
  <dz-tab-panel value="files">12 files.</dz-tab-panel>
</dz-tabs>`,options:[[`value`,`text`,``,`The value of the open tab`,`قيمة التبويب المفتوح`],X],inside:[[`dz-tab`,[[`value`,`text`,``,`Joins it to its panel`,`تربطه بلوحته`],[`disabled`,`yes`,``,`Cannot be opened`,`لا يمكن فتحه`]]],[`dz-tab-panel`,[[`value`,`text`,``,`The value of its tab`,`قيمة التبويب الخاص بها`]]]],events:[Q]},{name:`accordion`,group:`actions`,en:`A heading that opens its text.`,ar:`عنوان يفتح النص الذي تحته.`,example:`<dz-accordion heading="Does it work in Arabic?" open>
  Yes. Set dir="rtl" on the page.
</dz-accordion>`,options:[[`heading`,`text`,``,`The words that are always seen`,`النص الظاهر دائمًا`],[`open`,`yes`,``,`Open or closed`,`مفتوح أو مغلق`],[`name`,`text`,``,`Those with one name close each other`,`ما يحمل الاسم نفسه يغلق بعضه بعضًا`]],events:[[`toggle`,`Opened or closed`,`عند الفتح أو الإغلاق`]]},{name:`steps`,group:`actions`,en:`Where people are in a task with several parts.`,ar:`موضع المستخدم في مهمة من عدة مراحل.`,example:`<dz-steps current="2" label="Order">
  <dz-step heading="Cart" help="Three things"></dz-step>
  <dz-step heading="Address" help="Where to send it"></dz-step>
  <dz-step heading="Payment"></dz-step>
</dz-steps>`,options:[[`current`,`number`,`1`,`The open step, from 1. One more than the last: all done`,`المرحلة الحالية بدءًا من 1، وواحد بعد الأخيرة يعني اكتمالها كلها`],X],inside:[[`dz-step`,[[`heading`,`text`,``,`Its name`,`اسمها`],[`help`,`text`,``,`A short line under it`,`سطر قصير تحتها`]]]]},{name:`pagination`,group:`actions`,en:`The pages of a long list.`,ar:`صفحات قائمة طويلة.`,example:`<dz-pagination page="2" pages="12"></dz-pagination>`,options:[[`page`,`number`,`1`,`The open page`,`الصفحة المفتوحة`],[`pages`,`number`,`1`,`How many there are`,`عدد الصفحات`],X],events:[[`change`,`Another page was chosen: read page`,`عند اختيار صفحة أخرى، واقرأ page`]]},{name:`breadcrumb`,group:`actions`,en:`The way from the home page to here. The last one is this page.`,ar:`الطريق من الصفحة الرئيسية إلى هنا، والأخير هو الصفحة الحالية.`,example:`<dz-breadcrumb>
  <a href="/">Home</a>
  <a href="/projects">Projects</a>
  <span>Spring launch</span>
</dz-breadcrumb>`,options:[X]},{name:`input`,group:`forms`,en:`One line of text.`,ar:`سطر واحد من النص.`,example:`<dz-input label="Email" type="email" name="email" help="For the receipt only." placeholder="salma@example.com"></dz-input>`,options:[...Y,[`value`,`text`,``,`What is written`,`المكتوب في الحقل`],[`type`,`text|email|password|search|tel|url|number`,`text`,`What is asked for, and the keyboard of the phone`,`نوع المطلوب، ولوحة المفاتيح على الهاتف`],[`placeholder`,`text`,``,`An example in the empty field`,`مثال داخل الحقل الفارغ`],eh(`medium`),[`readonly`,`yes`,``,`Can be read and copied, not changed`,`للقراءة والنسخ فقط`],[`autocomplete`,`text`,``,`What the browser may fill in. Write "off" or "new-password" for secrets`,`ما يملؤه المتصفح. اكتب off أو new-password للبيانات السرية`],[`pattern`,`text`,``,`A rule for the whole value, as in HTML`,`قاعدة للقيمة كلها كما في HTML`],[`minlength`,`number`,``,`The fewest letters`,`أقل عدد من الحروف`],[`maxlength`,`number`,``,`The most letters`,`أكبر عدد من الحروف`]],slots:[um,dm],events:[Z,Q]},{name:`otp`,group:`forms`,en:`A code from a message. It shows what your server answers, and never decides by itself.`,ar:`رمز مرسل في رسالة. يعرض جواب الخادم ولا يقرر بنفسه.`,example:`<dz-otp label="Code from your phone" name="code" length="6"></dz-otp>`,script:`const field = document.querySelector("dz-otp");
field.addEventListener("complete", () => {
  field.state = "checking";
  // Ask your server here. This only shows the answer.
  setTimeout(() => {
    field.state = field.value === "482913" ? "right" : "wrong";
  }, 900);
});`,options:[...Y,[`state`,`|checking|right|wrong`,``,`What you know about the code`,`ما تعرفه عن الرمز`],[`message`,`text`,``,`Said under the field together with the state`,`يظهر تحت الحقل مع الحالة`],[`length`,`number`,`6`,`How many digits`,`عدد الأرقام`],[`value`,`text`,``,`The digits so far`,`الأرقام المكتوبة`]],events:[[`complete`,`The last digit is in`,`عند كتابة آخر رقم`],Z,Q]},{name:`select`,group:`forms`,en:`One choice out of many.`,ar:`اختيار واحد من خيارات كثيرة.`,example:`<dz-select label="City" name="city" placeholder="Choose a city">
  <dz-option value="cairo">Cairo</dz-option>
  <dz-option value="riyadh">Riyadh</dz-option>
</dz-select>`,options:[...Y,[`value`,`text`,``,`The value of the chosen option`,`قيمة الخيار المحدد`],[`placeholder`,`text`,``,`Shown until something is chosen`,`يظهر إلى أن يختار المستخدم`],eh(`medium`)],inside:[[`dz-option`,[[`value`,`text`,``,`Its value`,`قيمته`],[`disabled`,`yes`,``,`Cannot be chosen`,`لا يمكن اختياره`]]]],slots:[um],events:[Z,Q]},{name:`radio`,tag:`dz-radio-group`,group:`forms`,en:`One choice out of a few, with room for an explanation.`,ar:`اختيار واحد من عدد قليل، مع مكان للتوضيح.`,example:`<dz-radio-group label="Delivery" name="delivery" value="express">
  <dz-radio value="standard" help="Three to five days, free">Standard</dz-radio>
  <dz-radio value="express" help="Tomorrow, $6">Express</dz-radio>
</dz-radio-group>`,options:[...Y,[`value`,`text`,``,`The value of the chosen radio`,`قيمة الخيار المحدد`]],inside:[[`dz-radio`,[[`value`,`text`,``,`Its value`,`قيمته`],[`help`,`text`,``,`A line under its words`,`سطر تحت نصه`],[`disabled`,`yes`,``,`Cannot be chosen`,`لا يمكن اختياره`],[`checked`,`yes`,``,`Chosen. The group looks after it`,`محدد، والمجموعة تتولى ذلك`]]]],events:[Z,Q]},{name:`checkbox`,group:`forms`,en:`Yes or no, or several out of a list. Its words go between the tags.`,ar:`نعم أو لا، أو عدة اختيارات من قائمة. نصه يُكتب بين الوسمين.`,example:`<dz-checkbox name="letter" checked>Send me the monthly letter</dz-checkbox>`,options:[[`checked`,`yes`,``,`On or off`,`محدد أو لا`],[`indeterminate`,`yes`,``,`Some of what it stands for, not all`,`بعض ما يمثله وليس كله`],[`value`,`text`,`on`,`What the form sends when it is on`,`ما يُرسل مع النموذج عند تحديده`],...lm],events:[Z,Q]},{name:`switch`,group:`forms`,en:`Turns a setting on or off at once.`,ar:`يشغّل إعدادًا أو يوقفه في الحال.`,example:`<dz-switch name="quiet" checked>Quiet hours</dz-switch>`,options:[[`checked`,`yes`,``,`On or off`,`يعمل أو متوقف`],[`value`,`text`,`on`,`What the form sends when it is on`,`ما يُرسل مع النموذج عند تشغيله`],...lm],events:[Z,Q]},{name:`slider`,group:`forms`,en:`A value that need not be exact.`,ar:`قيمة لا يلزم أن تكون دقيقة.`,example:`<dz-slider label="Budget" name="budget" value="60" unit="%" shown></dz-slider>`,options:[...Y,[`value`,`number`,`0`,`Where it stands`,`القيمة الحالية`],[`min`,`number`,`0`,`The smallest value`,`أصغر قيمة`],[`max`,`number`,`100`,`The largest value`,`أكبر قيمة`],[`step`,`number`,`1`,`How far one step goes`,`مقدار الخطوة`],[`shown`,`yes`,``,`Writes the value beside the label`,`يكتب القيمة بجانب العنوان`],[`unit`,`text`,``,`Written after the number`,`تُكتب بعد الرقم`]],events:[Z,Q]},{name:`stepper`,group:`forms`,en:`A small number, such as how many.`,ar:`رقم صغير، مثل الكمية.`,example:`<dz-stepper label="Quantity" name="count" value="2" min="1" max="9"></dz-stepper>`,options:[...Y,[`value`,`number`,`0`,`The number`,`الرقم`],[`min`,`number`,`0`,`The smallest`,`الأصغر`],[`max`,`number`,`99`,`The largest`,`الأكبر`],[`step`,`number`,`1`,`How much one press adds`,`مقدار ما تضيفه الضغطة`]],events:[Z,Q]},{name:`rating`,group:`forms`,en:`Stars, to give or to read.`,ar:`نجوم للتقييم أو للعرض.`,example:`<dz-rating label="How was it?" name="score" value="4"></dz-rating>`,options:[...Y,[`value`,`number`,`0`,`How many stars. With readonly also 4.6`,`عدد النجوم، ومع readonly يمكن كتابة 4.6`],[`max`,`number`,`5`,`Out of how many`,`من كم نجمة`],[`readonly`,`yes`,``,`Only shows the score`,`للعرض فقط`]],events:[Z,Q]},{name:`textarea`,group:`forms`,en:`Several lines. It grows with the text.`,ar:`عدة أسطر، ويكبر مع النص.`,example:`<dz-textarea label="A note for the courier" name="note" placeholder="Second floor, blue door"></dz-textarea>`,options:[...Y,[`value`,`text`,``,`What is written`,`المكتوب في الحقل`],[`placeholder`,`text`,``,`An example in the empty field`,`مثال داخل الحقل الفارغ`],[`rows`,`number`,`3`,`The height at the start, in lines`,`الارتفاع في البداية بعدد الأسطر`],[`maxlength`,`number`,``,`The most letters`,`أكبر عدد من الحروف`],[`readonly`,`yes`,``,`Can be read and copied, not changed`,`للقراءة والنسخ فقط`]],events:[Z,Q]},{name:`file-drop`,group:`forms`,en:`Files by dragging or choosing. Check them again on your server.`,ar:`ملفات بالسحب أو بالاختيار. افحصها مرة أخرى على الخادم.`,example:`<dz-file-drop label="Files" name="files" accept=".pdf,image/*" limit="10" multiple help="PDF or pictures, up to 10 MB each"></dz-file-drop>`,options:[...Y,[`text`,`text`,``,`The large line inside`,`السطر الكبير في الداخل`],[`multiple`,`yes`,``,`More than one file`,`أكثر من ملف`],[`accept`,`text`,``,`The kinds that fit, as in HTML`,`الأنواع المقبولة كما في HTML`],[`limit`,`number`,`0`,`The largest file in MB. 0 takes any size`,`أكبر ملف بالميجابايت، و 0 يقبل أي حجم`]],events:[[`change`,`Files were added or taken away`,`عند إضافة ملفات أو إزالتها`]]},{name:`stat-card`,group:`data`,en:`One number of a dashboard, with its change and its way there.`,ar:`رقم واحد في لوحة المتابعة، مع تغيّره ومساره.`,example:`<dz-stat-card heading="Sales this month" value="48200" was="41900" format="currency" currency="USD" text="since November" values="28,31,30,36,34,41,39,48"></dz-stat-card>`,options:[[`heading`,`text`,``,`What is counted`,`ما يُحسب`],[`value`,`number`,`0`,`The number now`,`الرقم الآن`],[`was`,`number`,`0`,`The number before. The percent is worked out`,`الرقم السابق، وتُحسب النسبة منه`],[`format`,`number|compact|percent|currency`,`number`,`How it is written`,`طريقة كتابته`],[`currency`,`text`,`EGP`,`Three letters, such as EGP or SAR`,`ثلاثة حروف مثل EGP أو SAR`],[`good`,`up|down`,`up`,`What is good news. "down" for complaints`,`الاتجاه الجيد، و down لما يُفضَّل أن يقل مثل الشكاوى`],[`text`,`text`,``,`Beside the change`,`بجانب نسبة التغيّر`],[`values`,`text`,``,`The line, with commas: 4,6,5,9`,`قيم الخط مفصولة بفواصل: 4,6,5,9`]],slots:[[`icon`,`An icon beside the heading`,`أيقونة بجانب العنوان`]]},{name:`card`,group:`data`,en:`Keeps what belongs together in one place.`,ar:`يجمع ما ينتمي بعضه إلى بعض في مكان واحد.`,example:`<dz-card look="outline">
  <h3 slot="title">Handmade cup</h3>
  <p slot="subtitle">$24</p>
  <p>Thrown and glazed in Fustat.</p>
  <dz-button slot="footer" variant="accent" size="medium">Add to cart</dz-button>
</dz-card>`,options:[[`look`,`plain|soft|outline`,`plain`,`No ground, a soft ground, or a line`,`بلا خلفية، أو بخلفية هادئة، أو بإطار`]],slots:[[`media`,`A picture over the whole width`,`صورة بعرض البطاقة`],[`title`,`The heading`,`العنوان`],[`subtitle`,`A quiet line under it`,`سطر هادئ تحته`],[`footer`,`The buttons`,`الأزرار`]]},{name:`timeline`,group:`data`,en:`What happened, what is going on and what comes next.`,ar:`ما حدث وما يحدث الآن وما سيأتي.`,example:`<dz-timeline>
  <dz-timeline-item heading="Order placed" time="9:10"></dz-timeline-item>
  <dz-timeline-item heading="On its way" time="Now" text="Arrives by 6 PM" status="current"></dz-timeline-item>
  <dz-timeline-item heading="Delivered" status="next"></dz-timeline-item>
</dz-timeline>`,options:[],inside:[[`dz-timeline-item`,[[`heading`,`text`,``,`What it is`,`الحدث`],[`text`,`text`,``,`More about it`,`تفاصيل عنه`],[`time`,`text`,``,`When, in your words`,`الوقت كما تكتبه`],[`status`,`done|current|next|problem`,`done`,`How far it is`,`حالته`]],[[`icon`,`Your own sign in place of ours`,`أيقونتك بدل العلامة`]]]]},{name:`empty-state`,group:`data`,en:`A place that has nothing in it yet, and what to do about it.`,ar:`مكان لا شيء فيه بعد، وما يمكن فعله.`,example:`<dz-empty-state picture="inbox" heading="No orders yet" text="The first one shows up here.">
  <dz-button slot="actions" variant="accent" size="medium">Add a product</dz-button>
</dz-empty-state>`,options:[[`picture`,`search|inbox|cart|done|none`,`search`,`The drawing. It wears your color`,`الرسم، ويأخذ لونك`],[`heading`,`text`,``,`What is missing`,`ما الناقص`],[`text`,`text`,``,`Why, or what comes next`,`السبب أو الخطوة التالية`]],slots:[[`actions`,`One or two buttons`,`زر أو زران`]]},{name:`ring`,group:`data`,en:`A share of a whole. Its words go between the tags.`,ar:`جزء من كل. نصه يُكتب بين الوسمين.`,example:`<dz-ring value="72" label="Goal of the month" size="large">72%</dz-ring>`,options:[[`value`,`number`,`0`,`How much`,`المقدار`],[`max`,`number`,`100`,`Out of how much`,`من كم`],[`tone`,`brand|success|warning|danger|info|quiet`,`brand`,`What the color says`,`معنى اللون`],eh(`medium`),X]},{name:`number`,group:`data`,en:`A number whose digits roll to the new value.`,ar:`رقم تتحرك خاناته إلى القيمة الجديدة.`,example:`<dz-number value="128450" format="money" currency="USD"></dz-number>`,script:`setTimeout(() => {
  document.querySelector("dz-number").value = 131200;
}, 1000);`,options:[[`value`,`number`,`0`,`The number. For percent, 12 is 12%`,`الرقم، ومع percent يكون 12 هو 12%`],[`format`,`number|money|percent|short`,`number`,`How it is written, by the language of the page`,`طريقة كتابته بحسب لغة الصفحة`],[`currency`,`text`,`EGP`,`Three letters, for money`,`ثلاثة حروف مع money`]]},{name:`avatar`,group:`data`,en:`A person: a picture, or the first letters of the name.`,ar:`شخص: صورته أو أوائل حروف اسمه.`,example:`<dz-avatar name="Salma Adel" size="large" color="blue"></dz-avatar>`,options:[[`name`,`text`,``,`The whole name`,`الاسم كاملًا`],[`src`,`text`,``,`The address of the picture. Without it the letters show`,`عنوان الصورة، ومن دونه تظهر الحروف`],eh(`medium`),[`color`,`neutral|blue|teal|green|orange|red`,`neutral`,`The ground behind the letters`,`الخلفية وراء الحروف`]]},{name:`badge`,group:`data`,en:`A state in one word.`,ar:`حالة في كلمة واحدة.`,example:`<dz-badge variant="success">Active</dz-badge>`,options:[[`variant`,`neutral|primary|info|success|warning|error`,`neutral`,`What the color says`,`معنى اللون`],[`look`,`light|solid`,`light`,`Quiet or strong`,`هادئ أو قوي`]]},{name:`tag`,group:`data`,en:`A filter or a word that can be taken away.`,ar:`عامل تصفية أو كلمة يمكن إزالتها.`,example:`<dz-tag removable>Cairo</dz-tag>`,script:`document.querySelector("dz-tag").addEventListener("remove", () => {
  console.log("It was taken away");
});`,options:[[`removable`,`yes`,``,`With a button that takes it away`,`مع زر لإزالته`]],slots:[um],events:[[`remove`,`Taken away. preventDefault() keeps it`,`عند الإزالة، و preventDefault() يبقيه`]]},{name:`skeleton`,group:`data`,en:`Holds the place while something loads.`,ar:`يحجز المكان أثناء التحميل.`,example:`<dz-skeleton shape="list"></dz-skeleton>`,options:[[`shape`,`text|list|card`,`text`,`What is on its way`,`شكل ما سيظهر`],[`lines`,`number`,`3`,`How many lines, for text`,`عدد الأسطر مع text`]]},{name:`message`,group:`feedback`,en:`News that stays on the page until it is settled.`,ar:`خبر يبقى في الصفحة إلى أن ينتهي أمره.`,example:`<dz-message variant="warning" heading="Your plan ends on Sunday" closable>
  Renew it to keep your files.
  <dz-button slot="actions" size="medium" variant="secondary" look="outline">Renew</dz-button>
</dz-message>`,options:[[`variant`,`info|success|warning|error|neutral`,`info`,`What kind of news`,`نوع الخبر`],[`heading`,`text`,``,`The news in a few words`,`الخبر في كلمات قليلة`],[`closable`,`yes`,``,`With a button that closes it`,`مع زر للإغلاق`]],slots:[[`actions`,`One or two buttons`,`زر أو زران`]],events:[[`close`,`Closed. preventDefault() keeps it`,`عند الإغلاق، و preventDefault() يبقيه`]]},{name:`toast`,tag:`dz-toaster`,group:`feedback`,en:`A short answer to what people just did. One call, no tag needed.`,ar:`رد قصير على ما فعله المستخدم. استدعاء واحد ولا يحتاج إلى وسم.`,call:`toast({
  heading: "Link copied",
  text: "Anyone on the team can open it.",
  variant: "success",
  action: { label: "Undo", run: () => console.log("Undo") },
});`,options:[[`heading`,`text`,``,`The answer in a few words`,`الرد في كلمات قليلة`],[`text`,`text`,``,`One more line`,`سطر إضافي`],[`variant`,`success|info|warning|error`,`success`,`What kind of answer`,`نوع الرد`],[`action`,`object`,``,`{ label, run }: one word to press`,`{ label, run }: كلمة واحدة للضغط`],[`duration`,`number`,`5000`,`Milliseconds, 8000 with an action. 0 keeps it`,`بالمللي ثانية، و 8000 مع action، و 0 يبقيه`]]},{name:`dialog`,group:`feedback`,en:`A question that has to be answered first.`,ar:`سؤال لا بد من إجابته أولًا.`,example:`<dz-dialog heading="Delete this project?">
  You can bring it back within 30 days.
  <dz-button slot="footer" variant="secondary">Keep it</dz-button>
  <dz-button slot="footer" variant="destructive">Delete</dz-button>
</dz-dialog>`,script:`const dialog = document.querySelector("dz-dialog");
dialog.show();
for (const button of dialog.querySelectorAll("dz-button")) {
  button.addEventListener("click", () => dialog.close());
}`,options:[[`open`,`yes`,``,`Open or closed. Also show() and close()`,`مفتوحة أو مغلقة، ومعها show() و close()`],[`heading`,`text`,``,`The question`,`السؤال`],[`locked`,`yes`,``,`Only your buttons close it`,`لا تُغلق إلا بأزرارك`]],slots:[[`footer`,`The buttons`,`الأزرار`]],events:[[`close`,`It was closed`,`عند الإغلاق`]]},{name:`progress`,group:`feedback`,en:`How far something is that takes a while.`,ar:`مدى تقدّم ما يستغرق وقتًا.`,example:`<dz-progress label="Uploading the photos" value="64"></dz-progress>`,options:[[`value`,`number`,`0`,`From 0 to 100`,`من 0 إلى 100`],[`label`,`text`,``,`What is going on`,`ما الذي يحدث`],[`indeterminate`,`yes`,``,`Nobody knows how long it takes`,`المدة غير معروفة`]]},{name:`tooltip`,group:`feedback`,en:`A few more words about one thing. Nothing people must read.`,ar:`كلمات قليلة إضافية عن شيء واحد، وليست ضرورية.`,example:`<dz-tooltip text="Opens in a new window">
  <dz-button variant="secondary">Point at me</dz-button>
</dz-tooltip>`,options:[[`text`,`text`,``,`The words`,`النص`]]},{name:`spinner`,group:`feedback`,en:`Something is going on.`,ar:`هناك ما يجري الآن.`,example:`<dz-spinner size="large" label="Fetching the orders"></dz-spinner>`,options:[eh(`medium`),X]}],nh=e=>e.tag??`dz-${e.name}`,rh=new Map;for(let e of th){rh.set(nh(e),new Map(e.options.map(([e,t])=>[e,t])));for(let[t,n]of e.inside??[])rh.set(t,new Map(n.map(([e,t])=>[e,t])))}var ih={"Save changes":`حفظ التغييرات`,Period:`الفترة`,Day:`يوم`,Week:`أسبوع`,Month:`شهر`,Options:`خيارات`,Rename:`إعادة التسمية`,Delete:`حذف`,Project:`المشروع`,Overview:`نظرة عامة`,Files:`الملفات`,"The launch is on track.":`الإطلاق في موعده.`,"12 files.":`12 ملفًا.`,"Does it work in Arabic?":`هل يعمل بالعربية؟`,'Yes. Set dir="rtl" on the page.':`نعم، ضع dir="rtl" في الصفحة.`,Order:`الطلب`,Cart:`السلة`,"Three things":`ثلاثة منتجات`,Address:`العنوان`,"Where to send it":`مكان التوصيل`,Payment:`الدفع`,Home:`الرئيسية`,Projects:`المشاريع`,"Spring launch":`إطلاق الربيع`,Email:`البريد الإلكتروني`,"For the receipt only.":`لإرسال الإيصال فقط.`,"Code from your phone":`الرمز المرسل إلى هاتفك`,City:`المدينة`,"Choose a city":`اختر مدينة`,Cairo:`القاهرة`,Riyadh:`الرياض`,Delivery:`التوصيل`,"Three to five days, free":`من ثلاثة إلى خمسة أيام، مجانًا`,Standard:`عادي`,"Tomorrow, $6":`غدًا، مقابل 6 دولارات`,Express:`سريع`,"Send me the monthly letter":`أرسلوا إليّ النشرة الشهرية`,"Quiet hours":`ساعات الهدوء`,Budget:`الميزانية`,Quantity:`الكمية`,"How was it?":`كيف كانت التجربة؟`,"A note for the courier":`ملاحظة لمندوب التوصيل`,"Second floor, blue door":`الطابق الثاني، الباب الأزرق`,"PDF or pictures, up to 10 MB each":`ملف PDF أو صور، حتى 10 ميجابايت لكل ملف`,"Sales this month":`مبيعات هذا الشهر`,"since November":`منذ نوفمبر`,"Handmade cup":`كوب مصنوع يدويًا`,$24:`24 دولارًا`,"Thrown and glazed in Fustat.":`شُكّل وطُلي في الفسطاط.`,"Add to cart":`أضف إلى السلة`,"Order placed":`تم الطلب`,"On its way":`في الطريق`,Now:`الآن`,"Arrives by 6 PM":`يصل قبل السادسة مساءً`,Delivered:`تم التسليم`,"No orders yet":`لا توجد طلبات بعد`,"The first one shows up here.":`يظهر الطلب الأول هنا.`,"Add a product":`أضف منتجًا`,"Goal of the month":`هدف الشهر`,"Salma Adel":`سلمى عادل`,Active:`نشط`,"Your plan ends on Sunday":`تنتهي خطتك يوم الأحد`,"Renew it to keep your files.":`جدّدها لتحتفظ بملفاتك.`,Renew:`تجديد`,"Link copied":`نُسخ الرابط`,"Anyone on the team can open it.":`يمكن لأي عضو في الفريق فتحه.`,Undo:`تراجع`,"Delete this project?":`هل تريد حذف هذا المشروع؟`,"You can bring it back within 30 days.":`يمكنك استعادته خلال 30 يومًا.`,"Keep it":`إبقاء`,"Uploading the photos":`رفع الصور`,"Opens in a new window":`يفتح في نافذة جديدة`,"Point at me":`أشِر إليّ`,"Fetching the orders":`تحميل الطلبات`},ah=e=>e.replace(/(>\s*)([^<>]+?)(\s*<)/g,(e,t,n,r)=>t+(ih[n]??n)+r).replace(/((?:label|heading|help|text|placeholder|time|name|run: [^"]*|): ?|(?:label|heading|help|text|placeholder|time|name)=)"([^"]*)"/g,(e,t,n)=>`${t}"${ih[n]??n}"`),oh={menu:[`open`],dialog:[`open`],toast:[`action`]},sh=class{constructor(e,t,n){this.stage=document.createElement(`div`),this.values=new Map,this.react=!1,this.say=()=>{let e=Object.fromEntries([...this.values].filter(([,e])=>e!==``));nm({...e,duration:Number(e.duration??5e3)})},this.part=th.find(t=>t.name===e),this.language=t,this.redraw=n;let r=this.part.example??``;this.model=new DOMParser().parseFromString(t===`ar`?ah(r):r,`text/html`).body,this.stage.className=`try-stage`;for(let e of this.model.childNodes)this.stage.append(document.importNode(e,!0));for(let[e,t,n]of this.part.options)this.values.set(e,this.read(e,t,n));if(this.part.call)for(let[,e,n]of(t===`ar`?ah(this.part.call):this.part.call).matchAll(/^ {2}(\w+): "([^"]*)"/gm))this.values.set(e,n);this.prepare()}get live(){return this.stage.querySelector(nh(this.part))}get asleep(){return this.model.querySelector(nh(this.part))}read(e,t,n){let{asleep:r}=this;return t===`yes`?!!r?.hasAttribute(e):r?.getAttribute(e)??n}prepare(){let{live:e,stage:t}=this;for(let e of t.querySelectorAll(`a`))e.addEventListener(`click`,e=>e.preventDefault());for(let n of t.querySelectorAll(`dz-dialog dz-button`))n.addEventListener(`click`,()=>e.close());e?.addEventListener(`complete`,()=>{let t=e;t.state=`checking`,setTimeout(()=>this.set(`state`,t.value===`482913`?`right`:`wrong`),900)});for(let t of[`change`,`toggle`])e?.addEventListener(t,()=>{for(let t of[`value`,`checked`,`page`,`open`,`state`])this.values.has(t)&&this.note(t,e[t]);this.redraw()})}note(e,t){let[,n,r]=this.part.options.find(([t])=>t===e),i=typeof t==`boolean`?t:String(t);this.values.set(e,i),(n===`yes`?!i:i===r||i===``)?this.asleep?.removeAttribute(e):this.asleep?.setAttribute(e,i===!0?``:String(i))}set(e,t){this.note(e,t);let{live:n,asleep:r}=this;if(n&&r){let[,i,a]=this.part.options.find(([t])=>t===e),o=i===`number`?Number(t||a||0):t;e in n&&(n[e]=o),r.hasAttribute(e)?n.setAttribute(e,r.getAttribute(e)??``):i!==`number`&&typeof t!=`boolean`&&n.removeAttribute(e)}this.redraw()}get code(){if(this.part.call){let e=`toast({
${this.part.options.flatMap(([e,t,n])=>{let r=this.values.get(e);return e===`action`||r===``||r===n?[]:[`  ${e}: ${t===`number`?r:JSON.stringify(r)},`]}).join(`
`)}
});`;return this.react?`import { toast } from "dezuno-design-system/react";

${e}`:`Dezuno.${e}`}let e=this.model.innerHTML.replaceAll(`=""`,``);return this.react?e.replace(/<(\/?)(dz-[\w-]+)([^>]*)>/g,(e,t,n,r)=>{let i=r.replace(/([\w-]+)="([^"]*)"/g,(e,t,r)=>rh.get(n)?.get(t)===`number`?`${t}={${r}}`:e);return`<${t}${n.replace(/(^|-)(\w)/g,(e,t,n)=>n.toUpperCase())}${i}>`}):e}control([e,t,n],r){let i=this.values.get(e)??n,a=n=>{n.stopPropagation();let r=n.currentTarget;this.set(e,t===`yes`?r.checked:String(r.value))};return t===`yes`?v`<dz-switch label=${e} .checked=${i===!0} @change=${a}></dz-switch>`:t===`number`?v`<dz-stepper aria-label=${e} max="1000000" .value=${Number(i)||0} @change=${a}></dz-stepper>`:t===`text`?v`<dz-input aria-label=${e} size="small" .value=${String(i)} @input=${a}></dz-input>`:v`<dz-select aria-label=${e} size="small" .value=${String(i)} @change=${a}>${t.split(`|`).map(e=>v`<dz-option value=${e}>${e||r.try.empty}</dz-option>`)}</dz-select>`}draw(e,t){let{part:n}=this,r=this.language===`ar`?2:1,i=n.options.filter(([e])=>!oh[n.name]?.includes(e)),a=(e,t)=>t?.length?v`<h3>${e}</h3><dl>${t.map(e=>v`<div><dt><code dir="ltr">${e[0]}</code></dt><dd>${e[r]}</dd></div>`)}</dl>`:x;return v`
      <p class="try-what">${n[this.language]}</p>
      <div class="try">
        <div class="try-seen">
          <div class="panel try-show">
            ${n.call?v`<dz-button variant="secondary" @click=${this.say}>${e.try.show}</dz-button>`:x}
            ${n.name===`dialog`?v`<dz-button variant="secondary" @click=${()=>this.live.show()}>${e.try.show}</dz-button>`:x}
            ${this.stage}
          </div>
          <div class="try-code">
            <div class="try-tools"><dz-segmented label=${e.code} .value=${this.react?`react`:`html`} @change=${e=>{this.react=e.target.value===`react`,this.redraw()}}><dz-segment value="html">HTML</dz-segment><dz-segment value="react">React</dz-segment></dz-segmented>${t}</div>
            <div class="code" dir="ltr" tabindex="0" role="group" aria-label=${e.code}><pre><code>${this.code}</code></pre></div>
          </div>
        </div>
        <div class="try-options">
          ${i.length?v`<h3>${e.try.options}</h3>${i.map(t=>v`<div class="try-option"><div><code dir="ltr">${t[0]}</code><span>${t[r+2]}</span></div>${this.control(t,e)}</div>`)}`:x}
          ${(n.inside??[]).map(([e,t])=>a(`<${e}>`,t.map(([e,,,t,n])=>[e,t,n])))}
          ${a(e.try.slots,n.slots)} ${a(e.try.events,n.events)}
        </div>
      </div>
    `}},ch={en:{title:`Dezuno Design System`,skip:`Skip to the components`,nav:{parts:`Components`,color:`Color`,start:`Start`},other:`العربية`,theme:`Dark`,hero:{head:`The essentials of your interface, in one place`,text:`35 free components for HTML and React. Light and dark, English and Arabic, and one color that changes everything.`,go:`See the components`,start:`Get started`},stage:{hi:`Confirm it is you`,sent:`We sent a code to +20 100 •••• 482`,code:`Your code`,right:`Welcome back, Salma`,trust:`Trust this device`,go:`Continue`},parts:{head:`Everything in the box`,text:`All of them are live. Press a name to try its options and copy its code.`},groups:{actions:`Actions and ways`,forms:`Forms`,data:`Showing things`,feedback:`Answers`},color:{head:`One color. That is the setup.`,text:`Fills, texts, soft grounds and focus rings are worked out from it, in light and in dark, and stay readable.`,pick:`Brand color`,made:`Worked out for you`},start:{head:`Start in a minute`,text:`No build step for HTML. Typed components for React.`},next:{head:`This is the free version. There is more.`,text:`The full Dezuno adds tables, charts, calendars, chat, ready pages, Next.js, Angular and a Figma file. It uses the same names and the same color setup, so what you build here moves up with you. It is available on request.`,ask:`Ask for the full version`,say:`Share your opinion`},foot:`Free under the MIT license.`,code:`Code`,copy:`Copy the code`,copied:`Copied`,try:{options:`Options`,slots:`Places inside (slot)`,events:`Events`,show:`Show it`,empty:`none`},d:{save:`Save changes`,next:`Continue`,cancel:`Cancel`,more:`Learn more`,remove:`Delete`,menu:`Options`,edit:`Rename`,copy:`Duplicate`,share:`Share`,day:`Day`,week:`Week`,month:`Month`,t1:`Overview`,t2:`Files`,t3:`Team`,p1:`The launch is on track. Two tasks are left for this week.`,p2:`12 files, the newest from this morning.`,p3:`Five people work on it.`,q1:`Can I use it in paid work?`,a1:`Yes. The MIT license allows it, also for clients.`,q2:`Does it work in Arabic?`,a2:`Yes. Set dir="rtl" and everything turns around, motion included.`,home:`Home`,projects:`Projects`,now:`Spring launch`,s1:`Cart`,s2:`Address`,s3:`Payment`,s1h:`Three things`,s2h:`Where to send it`,s3h:`Card or cash`,name:`Full name`,namePlace:`As on your card`,mail:`Email`,mailHelp:`For the receipt only.`,mailWrong:`This address has no @.`,note:`A note for the courier`,notePlace:`Second floor, blue door`,city:`City`,cityPlace:`Choose a city`,c1:`Cairo`,c2:`Riyadh`,c3:`Dubai`,c4:`Casablanca`,agree:`Send me the monthly letter`,gift:`Wrap it as a gift`,ship:`Delivery`,r1:`Standard`,r1h:`Three to five days, free`,r2:`Express`,r2h:`Tomorrow, $6`,quiet:`Quiet hours`,budget:`Budget`,amount:`Quantity`,rate:`How was it?`,code:`Code from your phone`,codeHelp:`Try 482913, then any other.`,dropLabel:`Files`,dropHead:`Drop your invoice here or choose it`,dropText:`PDF or pictures, up to 10 MB each`,active:`Active`,draft:`Draft`,late:`Late`,fresh:`New`,f1:`Cairo`,f2:`Under $50`,f3:`In stock`,cardHead:`Handmade cup`,cardPrice:`$24`,cardText:`Thrown and glazed in Fustat. Each one is a little different.`,add:`Add to cart`,sales:`Sales this month`,since:`since November`,complaints:`Open requests`,goal:`Goal`,tl1:`Order placed`,tl2:`Packed`,tl3:`On its way`,tl3t:`With the courier, arrives by 6 PM`,tl4:`Delivered`,now2:`Now`,h1:`9:10`,h2:`11:45`,emptyHead:`No orders yet`,emptyText:`The first one shows up here the moment it arrives.`,emptyGo:`Add a product`,msgHead:`Payment received`,msg:`The receipt is on its way to your mail.`,warnHead:`Your plan ends on Sunday`,warn:`Renew it to keep your files.`,renew:`Renew`,toastGo:`Show a toast`,toastHead:`Link copied`,toastText:`Anyone on the team can open it.`,undo:`Undo`,upload:`Uploading the photos`,dialogGo:`Open a dialog`,dialogHead:`Delete this project?`,dialogText:`Its 12 files go with it. You can bring it back within 30 days.`,keep:`Keep it`,tip:`Opens in a new window`,tipGo:`Point at me`,cap:`Revenue`}},ar:{title:`Dezuno Design System`,skip:`انتقل إلى المكوّنات`,nav:{parts:`المكوّنات`,color:`اللون`,start:`ابدأ`},other:`English`,theme:`داكن`,hero:{head:`كل أساسيات واجهتك في مكان واحد`,text:`35 مكوّنًا مجانيًا لـ HTML و React. فاتح وداكن، عربي وإنجليزي، ولون واحد يغيّر كل شيء.`,go:`شاهد المكوّنات`,start:`ابدأ الآن`},stage:{hi:`تأكيد الهوية`,sent:`أرسلنا رمزًا إلى رقمك المنتهي بـ 482`,code:`الرمز`,right:`مرحبًا بعودتك يا سلمى`,trust:`الوثوق بهذا الجهاز`,go:`متابعة`},parts:{head:`كل ما في الصندوق`,text:`كلها تعمل هنا. اضغط على اسم أي مكوّن لتجرّب خياراته وتنسخ الكود.`},groups:{actions:`الأفعال والتنقل`,forms:`النماذج`,data:`عرض البيانات`,feedback:`الاستجابة`},color:{head:`لون واحد، وهذا كل الإعداد.`,text:`تُحسب منه التعبئة والنصوص والخلفيات الهادئة وحلقات التركيز، في الفاتح والداكن، وتبقى مقروءة.`,pick:`لون العلامة`,made:`ألوان محسوبة لك`},start:{head:`ابدأ في دقيقة`,text:`لا تحتاج صفحات HTML إلى خطوة بناء، ومكوّنات React لها أنواع جاهزة.`},next:{head:`هذه هي النسخة المجانية، وهناك المزيد.`,text:`تضيف نسخة Dezuno الكاملة الجداول والرسوم البيانية والتقويم والمحادثة وصفحات جاهزة، مع Next.js و Angular وملف Figma. تستخدم الأسماء نفسها وإعداد اللون نفسه، فينتقل معك كل ما تبنيه هنا. وهي متاحة عند الطلب.`,ask:`اطلب النسخة الكاملة`,say:`شاركنا رأيك`},foot:`مجاني برخصة MIT.`,code:`الكود`,copy:`انسخ الكود`,copied:`تم النسخ`,try:{options:`الخيارات`,slots:`أماكن داخلية (slot)`,events:`الأحداث`,show:`اعرضه`,empty:`بدون`},d:{save:`حفظ التغييرات`,next:`متابعة`,cancel:`إلغاء`,more:`اعرف المزيد`,remove:`حذف`,menu:`خيارات`,edit:`إعادة التسمية`,copy:`إنشاء نسخة`,share:`مشاركة`,day:`يوم`,week:`أسبوع`,month:`شهر`,t1:`نظرة عامة`,t2:`الملفات`,t3:`الفريق`,p1:`الإطلاق في موعده، وبقيت مهمتان لهذا الأسبوع.`,p2:`12 ملفًا، أحدثها من هذا الصباح.`,p3:`يعمل عليه خمسة أشخاص.`,q1:`هل أستخدمه في عمل مدفوع؟`,a1:`نعم، رخصة MIT تسمح بذلك، وللعملاء أيضًا.`,q2:`هل يعمل بالعربية؟`,a2:`نعم. اكتب dir="rtl" فينعكس كل شيء، ومعه الحركة.`,home:`الرئيسية`,projects:`المشاريع`,now:`إطلاق الربيع`,s1:`السلة`,s2:`العنوان`,s3:`الدفع`,s1h:`ثلاثة منتجات`,s2h:`مكان التوصيل`,s3h:`بطاقة أو نقدًا`,name:`الاسم الكامل`,namePlace:`كما هو على البطاقة`,mail:`البريد الإلكتروني`,mailHelp:`من أجل الإيصال فقط.`,mailWrong:`ينقص هذا العنوان علامة @.`,note:`ملاحظة لمندوب التوصيل`,notePlace:`الطابق الثاني، الباب الأزرق`,city:`المدينة`,cityPlace:`اختر مدينة`,c1:`القاهرة`,c2:`الرياض`,c3:`دبي`,c4:`الدار البيضاء`,agree:`أرسلوا إليّ النشرة الشهرية`,gift:`تغليف كهدية`,ship:`التوصيل`,r1:`عادي`,r1h:`من ثلاثة إلى خمسة أيام، مجانًا`,r2:`سريع`,r2h:`غدًا، مقابل 6 دولارات`,quiet:`ساعات الهدوء`,budget:`الميزانية`,amount:`الكمية`,rate:`كيف كانت التجربة؟`,code:`الرمز المرسل إلى هاتفك`,codeHelp:`جرّب 482913 ثم أي رمز آخر.`,dropLabel:`الملفات`,dropHead:`أفلت الفاتورة هنا أو اخترها`,dropText:`ملف PDF أو صور، حتى 10 ميجابايت لكل ملف`,active:`نشط`,draft:`مسودة`,late:`متأخر`,fresh:`جديد`,f1:`القاهرة`,f2:`أقل من 50 دولارًا`,f3:`متوفر`,cardHead:`كوب مصنوع يدويًا`,cardPrice:`24 دولارًا`,cardText:`شُكّل وطُلي في الفسطاط. كل قطعة تختلف قليلًا عن الأخرى.`,add:`أضف إلى السلة`,sales:`مبيعات هذا الشهر`,since:`منذ نوفمبر`,complaints:`الطلبات المفتوحة`,goal:`الهدف`,tl1:`تم الطلب`,tl2:`تم التغليف`,tl3:`في الطريق`,tl3t:`مع المندوب، ويصل قبل السادسة مساءً`,tl4:`تم التسليم`,now2:`الآن`,h1:`9:10`,h2:`11:45`,emptyHead:`لا توجد طلبات بعد`,emptyText:`يظهر الطلب الأول هنا لحظة وصوله.`,emptyGo:`أضف منتجًا`,msgHead:`تم استلام الدفعة`,msg:`الإيصال في طريقه إلى بريدك.`,warnHead:`تنتهي خطتك يوم الأحد`,warn:`جدّدها لتحتفظ بملفاتك.`,renew:`تجديد`,toastGo:`أظهر إشعارًا`,toastHead:`تم نسخ الرابط`,toastText:`يستطيع كل أعضاء الفريق فتحه.`,undo:`تراجع`,upload:`رفع الصور`,dialogGo:`افتح نافذة`,dialogHead:`هل تريد حذف المشروع؟`,dialogText:`تُحذف معه 12 ملفًا. يمكنك استعادته خلال 30 يومًا.`,keep:`الاحتفاظ به`,tip:`يفتح في نافذة جديدة`,tipGo:`أشِر إليّ`,cap:`الإيراد`}}},lh=`https://github.com/mibrahimdesign/dezuno-design-system`,uh=`https://www.linkedin.com/in/mohamedibrahimdesigner`,dh=[`#2a57d9`,`#0b7a5b`,`#c2410c`,`#7c3aed`,`#be185d`,`#17181d`],eg=document.documentElement,tg=document.querySelector(`#page`),ng=new URLSearchParams(location.search),$=ng.get(`lang`)===`ar`?`ar`:`en`,rg=ng.get(`theme`)!==`light`,ig=dh[0],ag,og=!1,sg=`<link rel="stylesheet" href="dezuno/theme.css" />
<link rel="stylesheet" href="dezuno/fonts.css" />
<script src="dezuno/dezuno.js" defer><\/script>

<dz-button variant="accent">Save changes</dz-button>`,cg=`import "dezuno-design-system/theme.css";
import "dezuno-design-system/fonts.css";
import { DzButton, DzInput } from "dezuno-design-system/react";

export const Form = () => (
  <form>
    <DzInput label="Email" type="email" name="email" required />
    <DzButton type="submit" variant="accent">Save changes</DzButton>
  </form>
);`,lg=()=>v`<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><path class="logo-stem" d="M24 6V58H12V22.5L4 27V14.5L16 6Z" /><path d="M30 6H34A26 26 0 0 1 34 58H30V46H34A14 14 0 0 0 34 18H30Z" /></svg>`;async function ug(e){await navigator.clipboard.writeText(e).catch(()=>void 0),og=!0,t_(),setTimeout(()=>{og=!1,t_()},1600)}var dg=e=>v`<div class="tile ${e.full?`full`:e.wide?`wide`:``}">
  <div class="tile-show">${e.show(ch[$].d)}</div>
  <button class="tile-name" type="button" aria-haspopup="dialog" @click=${()=>function(e){ag=new sh(e.name,$,t_),t_(),tg.querySelector(`.code-window`)?.show()}(e)}><code dir="ltr">${(e=>`<dz-${e}>`)(e.name)}</code></button>
</div>`,e_=()=>{let e=ch[$];return v`
    <a class="skip" href="#parts">${e.skip}</a>
    <header class="top">
      <a class="brand" href="#top" aria-label="Dezuno Design System">${lg()}<span dir="ltr">dezuno</span></a>
      <nav><a href="#parts">${e.nav.parts}</a><a href="#color">${e.nav.color}</a><a href="#start">${e.nav.start}</a></nav>
      <div class="tools">
        <dz-switch .checked=${rg} @change=${e=>n_({dark:e.target.checked})}>${e.theme}</dz-switch>
        <dz-button size="medium" variant="secondary" lang=${$===`en`?`ar`:`en`} @click=${()=>n_({language:$===`en`?`ar`:`en`})}>${e.other}</dz-button>
      </div>
    </header>

    <main id="top">
      <section class="hero">
        <div class="hero-words">
          <h1>${e.hero.head}</h1>
          <p>${e.hero.text}</p>
          <div class="row"><a class="go" href="#parts">${e.hero.go}</a><a class="go quiet" href="#start">${e.hero.start}</a></div>
        </div>
        <div class="board">
          <div class="panel board-code">
            <div class="board-head"><dz-avatar name="Salma Adel" color="blue"></dz-avatar><div><h2>${e.stage.hi}</h2><p>${e.stage.sent}</p></div></div>
            <dz-otp class="stage-code" label=${e.stage.code} message=""></dz-otp>
            <div class="board-foot"><dz-switch checked>${e.stage.trust}</dz-switch><dz-button class="stage-go" variant="accent" disabled>${e.stage.go}</dz-button></div>
          </div>
          <dz-stat-card heading=${e.d.sales} value="48200" was="41900" format="currency" currency="USD" text=${e.d.since} values="28,31,30,36,34,41,39,48"><span slot="icon" class="pic">${q(J.chart)}</span></dz-stat-card>
          <div class="panel board-goal"><dz-ring value="72" size="large" label=${e.d.goal}>72%</dz-ring><dz-segmented label=${e.d.goal} value="week"><dz-segment value="day">${e.d.day}</dz-segment><dz-segment value="week">${e.d.week}</dz-segment><dz-segment value="month">${e.d.month}</dz-segment></dz-segmented></div>
        </div>
      </section>

      <section id="parts">
        <div class="section-head"><h2>${e.parts.head}</h2><p>${e.parts.text}</p></div>
        ${Object.keys(cm).map(t=>v`<h3 class="group">${e.groups[t]} <span>${new Intl.NumberFormat($).format(cm[t].length)}</span></h3><div class="grid">${cm[t].map(dg)}</div>`)}
      </section>

      <section id="color" class="split">
        <div class="section-head">
          <h2>${e.color.head}</h2><p>${e.color.text}</p>
          <div class="swatches" role="group" aria-label=${e.color.pick}>
            ${dh.map(e=>v`<button type="button" class="swatch" data-color=${e} aria-label=${e} aria-pressed=${e===ig?`true`:`false`} @click=${()=>n_({brand:e})}></button>`)}
            <label class="own"><input type="color" .value=${ig} aria-label=${e.color.pick} @input=${e=>n_({brand:e.target.value})} /></label>
          </div>
        </div>
        <div class="palette">
          <div class="palette-show">
            <dz-ring value="68" label=${e.d.goal}>68%</dz-ring>
            <div class="palette-words"><div class="row"><dz-button variant="accent">${e.d.save}</dz-button><dz-button variant="secondary">${e.d.cancel}</dz-button></div><dz-slider shown label=${e.d.budget} value="55" unit="%"></dz-slider><div class="row"><dz-switch checked>${e.d.quiet}</dz-switch><dz-checkbox checked>${e.d.gift}</dz-checkbox><dz-badge variant="primary">${e.d.fresh}</dz-badge></div></div>
          </div>
          <div class="code" dir="ltr" tabindex="0" role="group" aria-label="Code"><pre><code>${`:root {
  --dz-brand: ${ig};
}`}</code></pre></div>
        </div>
      </section>

      <section id="start" class="split">
        <div class="section-head"><h2>${e.start.head}</h2><p>${e.start.text}</p></div>
        <dz-tabs value="html">
          <dz-tab value="html">HTML</dz-tab><dz-tab value="react">React</dz-tab>
          <dz-tab-panel value="html"><div class="code" dir="ltr" tabindex="0" role="group" aria-label="Code"><pre><code>${sg}</code></pre></div></dz-tab-panel>
          <dz-tab-panel value="react"><div class="code" dir="ltr" tabindex="0" role="group" aria-label="Code"><pre><code>${cg}</code></pre></div></dz-tab-panel>
        </dz-tabs>
      </section>

      <section class="next">
        <div><h2>${e.next.head}</h2><p>${e.next.text}</p><div class="row"><a class="go" href=${uh}>${e.next.ask}</a><a class="go quiet" href="${lh}/issues">${e.next.say}</a></div></div>
      </section>
    </main>
    <footer>${lg()}<span>${e.foot}</span><a href=${lh}>GitHub</a></footer>

    <dz-dialog class="code-window" heading=${ag?`dz-${ag.part.name}`:``}>
      ${ag?.draw(e,v`<dz-button variant="accent" size="medium" @click=${()=>ug(ag?.code??``)}>${og?e.copied:e.copy}</dz-button>`)??x}
    </dz-dialog>
  `};function t_(){eg.lang=$,eg.dir=$===`ar`?`rtl`:`ltr`,eg.dataset.theme=rg?`dark`:`light`,document.title=ch[$].title,eg.style.setProperty(`--dz-brand`,ig),ar(v`${ii($,e_())}`,tg),tg.querySelectorAll(`[data-color]`).forEach(e=>e.style.setProperty(`--color`,e.dataset.color??``))}function n_(e){$=e.language??$,ag=void 0,rg=e.dark??rg,ig=e.brand??ig,t_()}var r_=e=>new Promise(t=>setTimeout(t,e));t_(),matchMedia(`(prefers-reduced-motion: reduce)`).matches||async function(){for(await r_(900);;){let e=tg.querySelector(`.stage-code`),t=tg.querySelector(`.stage-go`);if(!e||!t)return;let n=e.getBoundingClientRect();if(document.hidden||e.matches(`:focus-within`)||n.bottom<0||n.top>innerHeight)await r_(800);else{t.disabled=!0,e.state=``,e.message=``,e.value=``,await r_(900);for(let t of`482913`){if(e.matches(`:focus-within`))break;e.value+=t,await r_(190)}e.matches(`:focus-within`)||(e.state=`checking`,await r_(1300),e.state=`right`,e.message=ch[$].stage.right,t.disabled=!1,await r_(4200))}}}();