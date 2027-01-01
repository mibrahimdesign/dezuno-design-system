var Dezuno=(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:`Module`});var te=globalThis,ne=te.ShadowRoot&&(te.ShadyCSS===void 0||te.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,ie=Symbol(),i=new WeakMap,a=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==ie)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ne&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=i.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&i.set(t,e))}return e}toString(){return this.cssText}},o=e=>new a(typeof e==`string`?e:e+``,void 0,ie),s=(e,...t)=>new a(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,ie),c=(e,t)=>{if(ne)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=te.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},l=ne?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return o(t)})(e):e,{is:u,defineProperty:d,getOwnPropertyDescriptor:f,getOwnPropertyNames:p,getOwnPropertySymbols:m,getPrototypeOf:ee}=Object,t=globalThis,n=t.trustedTypes,re=n?n.emptyScript:``,r=t.reactiveElementPolyfillSupport,ae=(e,t)=>e,oe={toAttribute(e,t){switch(t){case Boolean:e=e?re:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},se=(e,t)=>!u(e,t),ce={attribute:!0,type:String,converter:oe,reflect:!1,useDefault:!1,hasChanged:se};Symbol.metadata??=Symbol(`metadata`),t.litPropertyMetadata??=new WeakMap;var h=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ce){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&d(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=f(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ce}static _$Ei(){if(this.hasOwnProperty(ae(`elementProperties`)))return;let e=ee(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ae(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ae(`properties`))){let e=this.properties,t=[...p(e),...m(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(l(e))}else e!==void 0&&t.push(l(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return c(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?oe:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?oe:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??se)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};h.elementStyles=[],h.shadowRootOptions={mode:`open`},h[ae(`elementProperties`)]=new Map,h[ae(`finalized`)]=new Map,r?.({ReactiveElement:h}),(t.reactiveElementVersions??=[]).push(`2.1.2`);var le=globalThis,ue=e=>e,de=le.trustedTypes,et=de?de.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,tt=`$lit$`,g=`lit$${Math.random().toFixed(9).slice(2)}$`,nt=`?`+g,rt=`<${nt}>`,_=document,it=()=>_.createComment(``),at=e=>e===null||typeof e!=`object`&&typeof e!=`function`,ot=Array.isArray,st=e=>ot(e)||typeof e?.[Symbol.iterator]==`function`,ct=`[ 	
\f\r]`,lt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ut=/-->/g,dt=/>/g,v=RegExp(`>|${ct}(?:([^\\s"'>=/]+)(${ct}*=${ct}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`),en=/'/g,tn=/"/g,nn=/^(?:script|style|textarea|title)$/i,rn=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),y=rn(1),b=rn(2),x=Symbol.for(`lit-noChange`),S=Symbol.for(`lit-nothing`),an=new WeakMap,C=_.createTreeWalker(_,129);function on(e,t){if(!ot(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return et===void 0?t:et.createHTML(t)}var sn=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=lt;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===lt?c[1]===`!--`?o=ut:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=v):(nn.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=v):o=dt:o===v?c[0]===`>`?(o=i??lt,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?v:c[3]===`"`?tn:en):o===tn||o===en?o=v:o===ut||o===dt?o=lt:(o=v,i=void 0);let d=o===v&&e[t+1].startsWith(`/>`)?` `:``;a+=o===lt?n+rt:l>=0?(r.push(s),n.slice(0,l)+tt+n.slice(l)+g+d):n+g+(l===-2?t:d)}return[on(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},cn=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=sn(t,n);if(this.el=e.createElement(l,r),C.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=C.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(tt)){let t=u[o++],n=i.getAttribute(e).split(g),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?er:r[1]===`?`?tr:r[1]===`@`?nr:dn}),i.removeAttribute(e)}else e.startsWith(g)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(nn.test(i.tagName)){let e=i.textContent.split(g),t=e.length-1;if(t>0){i.textContent=de?de.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],it()),C.nextNode(),c.push({type:2,index:++a});i.append(e[t],it())}}}else if(i.nodeType===8){if(i.data===nt)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(g,e+1))!==-1;)c.push({type:7,index:a}),e+=g.length-1}}a++}}static createElement(e,t){let n=_.createElement(`template`);return n.innerHTML=e,n}};function w(e,t,n=e,r){if(t===x)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=at(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=w(e,i._$AS(e,t.values),i,r)),t}var ln=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??_).importNode(t,!0);C.currentNode=r;let i=C.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new un(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new rr(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=C.nextNode(),a++)}return C.currentNode=_,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},un=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=S,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=w(this,e,t),at(e)?e===S||e==null||e===``?(this._$AH!==S&&this._$AR(),this._$AH=S):e!==this._$AH&&e!==x&&this._(e):e._$litType$===void 0?e.nodeType===void 0?st(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==S&&at(this._$AH)?this._$AA.nextSibling.data=e:this.T(_.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=cn.createElement(on(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ln(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=an.get(e.strings);return t===void 0&&an.set(e.strings,t=new cn(e)),t}k(t){ot(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(it()),this.O(it()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=ue(e).nextSibling;ue(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},dn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=S,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=S}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=w(this,e,t,0),(a=!at(e)||e!==this._$AH&&e!==x)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=w(this,r[n+o],t,o))===x&&(s=this._$AH[o]),a||=!at(s)||s!==this._$AH[o],s===S?e=S:e!==S&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===S?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},er=class extends dn{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===S?void 0:e}},tr=class extends dn{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==S)}},nr=class extends dn{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=w(this,e,t,0)??S)===x)return;let n=this._$AH,r=e===S&&n!==S||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==S&&(n===S||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},rr=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){w(this,e)}},ir={M:tt,P:g,A:nt,C:1,L:sn,R:ln,D:st,V:w,I:un,H:dn,N:tr,U:nr,B:er,F:rr};(0,le.litHtmlPolyfillSupport)?.(cn,un),(le.litHtmlVersions??=[]).push(`3.3.3`);var ar=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new un(t.insertBefore(it(),e),e,void 0,n??{})}return i._$AI(e),i},or=globalThis,T=class extends h{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ar(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return x}};T._$litElement$=!0,T.finalized=!0,or.litElementHydrateSupport?.({LitElement:T}),(0,or.litElementPolyfillSupport)?.({LitElement:T}),(or.litElementVersions??=[]).push(`4.2.2`);var sr={attribute:!0,type:String,converter:oe,reflect:!1,hasChanged:se},cr=(e=sr,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function E(e){return(t,n)=>typeof n==`object`?cr(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function D(e){return E({...e,state:!0,attribute:!1})}var O=s`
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
`,lr=s`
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
`,ur=s`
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
`,k=(e,t)=>e.find(e=>e===t)??e[0],dr=[`medium`,`small`,`large`];function ei(e,t){let n=getComputedStyle(e).getPropertyValue(`--dz-motion-duration-${t}`).trim();return(parseFloat(n)||0)*(n.endsWith(`ms`)?1:1e3)}var ti=0,ni=e=>`dz-${e}-${++ti}`;function A(e,t){customElements.get(e)||customElements.define(e,t)}var ri={close:`M6.5 6.5l11 11M17.5 6.5l-11 11`,check:`M5.5 12.5l4.2 4.2L18.5 7.8`,minus:`M6.5 12h11`,down:`M6.5 9.5l5.5 5.5 5.5-5.5`,info:`M12 11v6M12 7.2v.1`,warning:`M12 6.5v7M12 17v.1`,upload:`M12 15.5V5M7.5 9.5L12 5l4.5 4.5M5 15v4h14v-4`,rise:`M6.5 17.5l11-11M9 6.5h8.5V15`,fall:`M6.5 6.5l11 11M9 17.5h8.5V9`},j=e=>y`<svg class="sign ${e}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">${b`<path d=${ri[e]} />`}</svg>`,ii=e=>e===`success`?`check`:e===`warning`||e===`error`?`warning`:`info`,ai=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},oi=class extends T{constructor(){super(...arguments),this.heading=``,this.open=!1,this.name=``}static{this.shadowRootOptions={...T.shadowRootOptions,delegatesFocus:!0}}toggle(){if(this.open=!this.open,this.open&&this.name){let e=this.getRootNode();for(let t of e.querySelectorAll(`dz-accordion[open]`))t!==this&&t.name===this.name&&(t.open=!1)}this.dispatchEvent(new Event(`toggle`))}render(){return y`<div class="item" part="item">
      <h3><button type="button" aria-expanded=${this.open?`true`:`false`} aria-controls="panel" @click=${this.toggle}><span>${this.heading}</span><span class="sign-box">${j(`down`)}</span></button></h3>
      <div class="panel" id="panel" part="panel" ?inert=${!this.open}><div class="inside"><div class="text"><slot></slot></div></div></div>
    </div>`}static{this.styles=[O,s`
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
    `]}};ai([E()],oi.prototype,`heading`,void 0),ai([E({type:Boolean,reflect:!0})],oi.prototype,`open`,void 0),ai([E({reflect:!0})],oi.prototype,`name`,void 0),A(`dz-accordion`,oi);var si=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ci=[`medium`,`small`,`large`],li=[`neutral`,`blue`,`teal`,`green`,`orange`,`red`],M=class extends T{constructor(){super(...arguments),this.src=``,this.name=``,this.size=`medium`,this.color=`neutral`,this.broken=!1}willUpdate(e){e.has(`src`)&&(this.broken=!1)}get letters(){let e=this.name.trim().split(/\s+/).filter(Boolean),t=[e[0],e.length>1?e.at(-1):``].map(e=>[...e??``][0]??``);return t.join(/\p{Script=Arabic}/u.test(t[0]??``)?`‌`:``).toUpperCase()}render(){let e=this.src&&!this.broken;return y`<span class="avatar ${k(ci,this.size)} ${k(li,this.color)}" part="avatar" role=${this.name?`img`:S} aria-label=${this.name||S}>
      ${e?y`<img src=${this.src} alt="" @error=${()=>this.broken=!0} />`:this.letters}
    </span>`}static{this.styles=[O,s`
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
    `]}};si([E()],M.prototype,`src`,void 0),si([E()],M.prototype,`name`,void 0),si([E()],M.prototype,`size`,void 0),si([E()],M.prototype,`color`,void 0),si([D()],M.prototype,`broken`,void 0),A(`dz-avatar`,M);var ui=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},di=[`neutral`,`primary`,`info`,`success`,`warning`,`error`],ea=[`light`,`solid`],ta=class extends T{constructor(){super(...arguments),this.variant=`neutral`,this.look=`light`}render(){return y`<span class="badge ${k(di,this.variant)} ${k(ea,this.look)}" part="badge"><slot></slot></span>`}static{this.styles=[O,ur,s`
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
    `]}};ui([E()],ta.prototype,`variant`,void 0),ui([E()],ta.prototype,`look`,void 0),A(`dz-badge`,ta);var na={close:{en:`Close`,ar:`إغلاق`},loading:{en:`Loading`,ar:`جارٍ التحميل`},required:{en:`required`,ar:`مطلوب`},missing:{en:`This is needed.`,ar:`هذا الحقل مطلوب.`},choose:{en:`Choose one.`,ar:`اختر واحدًا.`},file:{en:`Add a file.`,ar:`أضف ملفًا.`},email:{en:`Write a whole address, such as name@example.com.`,ar:`اكتب عنوانًا كاملًا مثل name@example.com.`},url:{en:`Write a whole address, such as https://example.com.`,ar:`اكتب رابطًا كاملًا مثل https://example.com.`},optional:{en:`Optional`,ar:`اختياري`},up:{en:`Up`,ar:`ارتفاع`},down:{en:`Down`,ar:`انخفاض`},remove:{en:`Remove`,ar:`إزالة`},more:{en:`More`,ar:`المزيد`},previous:{en:`Previous`,ar:`السابق`},next:{en:`Next`,ar:`التالي`},page:{en:`Page`,ar:`صفحة`},pages:{en:`Pages`,ar:`الصفحات`},path:{en:`You are here`,ar:`مكانك الحالي`},done:{en:`done`,ar:`اكتمل`},current:{en:`now`,ar:`الآن`},problem:{en:`problem`,ar:`مشكلة`},drop:{en:`Drop files here or choose them`,ar:`أفلت الملفات هنا أو اخترها`},unfit:{en:`A file was left out: its kind or its size does not fit.`,ar:`تُرك ملف لأن نوعه أو حجمه غير مناسب.`},code:{en:`Code`,ar:`الرمز`},notices:{en:`Notices`,ar:`الإشعارات`}},N=e=>{let t=e.closest(`[lang]`)?.getAttribute(`lang`)||document.documentElement.lang||`en`;return t===`ar`?`ar-u-nu-latn`:t},P=(e,t)=>na[t][N(e).startsWith(`ar`)?`ar`:`en`],ra=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ia=class extends T{constructor(){super(...arguments),this.label=``}mark(){let e=[...this.children];e.forEach((t,n)=>{n===e.length-1?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`)})}render(){return y`<nav aria-label=${this.label||P(this,`path`)} part="nav"><slot @slotchange=${this.mark}></slot></nav>`}static{this.styles=[O,s`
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
    `]}};ra([E()],ia.prototype,`label`,void 0),A(`dz-breadcrumb`,ia);var F=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},aa=[`primary`,`accent`,`secondary`,`destructive`],oa=[`fill`,`outline`,`subtle`],sa=[`large`,`medium`,`small`],I=class extends T{static{this.formAssociated=!0}static{this.shadowRootOptions={...T.shadowRootOptions,delegatesFocus:!0}}constructor(){super(),this.variant=`primary`,this.look=`fill`,this.size=`large`,this.type=`button`,this.label=``,this.disabled=!1,this.loading=!1,this.block=!1,this.internals=this.attachInternals(),this.stopWhenOff=e=>{(this.off||this.loading)&&(e.preventDefault(),e.stopImmediatePropagation())},this.addEventListener(`click`,this.stopWhenOff,{capture:!0})}get off(){return this.disabled||this.matches(`:disabled`)}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}press(e){let t=this.internals.form;t&&this.type!==`button`&&queueMicrotask(()=>{e.defaultPrevented||(this.type===`submit`?t.requestSubmit():t.reset())})}render(){let e=`button ${k(aa,this.variant)} ${k(oa,this.look)} ${k(sa,this.size)}`,t=y`
      <span class="content"><slot name="start"></slot><span class="text"><slot></slot></span><slot name="end"></slot></span>
      ${this.loading?y`<span class="wait" aria-hidden="true"></span>`:S}
    `;return y`<button
      class=${e}
      part="button"
      type="button"
      ?disabled=${this.off}
      aria-disabled=${this.loading?`true`:S}
      aria-busy=${this.loading?`true`:S}
      aria-label=${this.loading?`${this.label||this.textContent?.trim()}, ${P(this,`loading`)}`:this.label||S}
      @click=${this.press}
    >${t}</button>`}static{this.styles=[O,s`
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
    `]}};F([E()],I.prototype,`variant`,void 0),F([E()],I.prototype,`look`,void 0),F([E()],I.prototype,`size`,void 0),F([E()],I.prototype,`type`,void 0),F([E()],I.prototype,`label`,void 0),F([E({type:Boolean,reflect:!0})],I.prototype,`disabled`,void 0),F([E({type:Boolean,reflect:!0})],I.prototype,`loading`,void 0),F([E({type:Boolean,reflect:!0})],I.prototype,`block`,void 0),A(`dz-button`,I);var ca=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},la=[`plain`,`soft`,`outline`],ua=class extends T{constructor(){super(...arguments),this.look=`plain`,this.filled=new Set}note(e){let t=e.target,n=new Set(this.filled);t.assignedNodes().length?n.add(t.name):n.delete(t.name),this.filled=n}place(e){return y`<div class=${e} part=${e} ?hidden=${!this.filled.has(e)}><slot name=${e} @slotchange=${this.note}></slot></div>`}render(){return y`<div class="card ${k(la,this.look)}" part="card">
      ${this.place(`media`)}
      <div class="body" part="body">
        <div class="head">${this.place(`title`)}${this.place(`subtitle`)}</div>
        <slot></slot>
        ${this.place(`footer`)}
      </div>
    </div>`}static{this.styles=[O,s`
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
    `]}};ca([E()],ua.prototype,`look`,void 0),ca([D()],ua.prototype,`filled`,void 0),A(`dz-card`,ua);var L={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},da=e=>(...t)=>({_$litDirective$:e,values:t}),eo=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:to}=ir,no=e=>e,ro=e=>e.strings===void 0,io=()=>document.createComment(``),ao=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new to(r.insertBefore(io(),i),r.insertBefore(io(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=no(e).nextSibling;no(r).insertBefore(e,i),e=t}}}return n},R=(e,t,n=e)=>(e._$AI(t,n),e),oo={},so=(e,t=oo)=>e._$AH=t,co=e=>e._$AH,lo=e=>{e._$AR(),e._$AA.remove()},z=da(class extends eo{constructor(e){if(super(e),e.type!==L.PROPERTY&&e.type!==L.ATTRIBUTE&&e.type!==L.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!ro(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===x||t===S)return t;let n=e.element,r=e.name;if(e.type===L.PROPERTY){if(t===n[r])return x}else if(e.type===L.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return x}else if(e.type===L.ATTRIBUTE&&n.getAttribute(r)===t+``)return x;return so(e),t}}),B=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},V=class extends T{static{this.formAssociated=!0}static{this.shadowRootOptions={...T.shadowRootOptions,delegatesFocus:!0}}constructor(){super(),this.label=``,this.help=``,this.error=``,this.name=``,this.required=!1,this.disabled=!1,this.refusal=``,this.internals=this.attachInternals(),this.showRefusal=e=>{e.preventDefault(),this.refusal=this.internals.validationMessage;let t=this.form?.querySelector(`:invalid:not(fieldset)`);t&&t!==this||this.focus()},this.addEventListener(`invalid`,this.showRefusal)}get form(){return this.internals.form}get validity(){return this.internals.validity}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}get control(){return this.renderRoot.querySelector(`input, textarea, select`)}focus(e){this.control?.focus(e)}get off(){return this.disabled||this.matches(`:disabled`)}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}formResetCallback(){this.startAgain(),this.refusal=``}updated(e){this.tellForm()}tellForm(){let{control:e}=this;this.internals.setFormValue(this.formValue(),null),e&&(this.error?this.internals.setValidity({customError:!0},this.error,e):e.validity.valid?this.internals.setValidity({}):this.internals.setValidity(e.validity,this.reason(e),e),this.validity.valid&&(this.refusal=``))}reason({type:e,validity:t,validationMessage:n}){return t.valueMissing?P(this,e===`select-one`?`choose`:`missing`):t.typeMismatch&&e===`email`?P(this,`email`):t.typeMismatch&&e===`url`?P(this,`url`):n}answered(){this.refusal=``}pass(e){e.composed||this.dispatchEvent(new Event(e.type,{bubbles:!0}))}get wrong(){return this.error||this.refusal}drawLabel(e){return this.label?y`<label class="label" part="label" for=${e}>${this.label}${this.required?y`<span class="star" aria-hidden="true">*</span>`:S}</label>`:S}drawNote(){let{wrong:e}=this;return y`<div class="note ${e?`is-wrong`:``}" id="note" part="note" aria-live="polite" ?hidden=${!e&&!this.help}>
      ${e?j(`warning`):S}<span>${e||this.help}</span>
    </div>`}get spokenName(){return!this.label&&this.ariaLabel||S}get spokenRequired(){return P(this,`required`)}};B([E()],V.prototype,`label`,void 0),B([E()],V.prototype,`help`,void 0),B([E()],V.prototype,`error`,void 0),B([E({reflect:!0})],V.prototype,`name`,void 0),B([E({type:Boolean,reflect:!0})],V.prototype,`required`,void 0),B([E({type:Boolean,reflect:!0})],V.prototype,`disabled`,void 0),B([D()],V.prototype,`refusal`,void 0);var H=s`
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
`,uo=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},es=class extends V{constructor(){super(...arguments),this.checked=!1,this.value=`on`}formValue(){return this.checked?this.value:null}startAgain(){this.checked=this.hasAttribute(`checked`)}changed(e){this.checked=e.target.checked,this.answered(),this.pass(e)}drawCheck(e,t,n=!1){return y`
      <label class="row" part="row">
        <span class="mark ${this.wrong?`is-wrong`:``}" part="mark">
          <input
            type="checkbox"
            role=${e||S}
            .checked=${z(this.checked)}
            .indeterminate=${z(n)}
            ?required=${this.required}
            ?disabled=${this.off}
            aria-label=${this.label||S}
            aria-invalid=${this.wrong?`true`:S}
            aria-describedby="note"
            @change=${this.changed}
          />
          ${t}
        </span>
        <span class="text"><slot></slot></span>
      </label>
      ${this.drawNote()}
    `}};uo([E({type:Boolean})],es.prototype,`checked`,void 0),uo([E()],es.prototype,`value`,void 0);var ts=s`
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
`,ns=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},rs=class extends es{constructor(){super(...arguments),this.indeterminate=!1}changed(e){this.indeterminate=!1,super.changed(e)}render(){return this.drawCheck(``,y`<span class="square">${j(this.indeterminate?`minus`:`check`)}</span>`,this.indeterminate)}static{this.styles=[O,H,ts,s`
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
    `]}};ns([E({type:Boolean})],rs.prototype,`indeterminate`,void 0),A(`dz-checkbox`,rs);var is=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},U=class extends T{constructor(){super(...arguments),this.heading=``,this.open=!1,this.locked=!1,this.hasFooter=!1,this.from=null}get window(){return this.renderRoot.querySelector(`dialog`)}show(){this.open=!0}close(){this.open=!1}updated(e){if(!e.has(`open`))return;let{window:t}=this;this.open&&!t?.open?t?.showModal():!this.open&&t?.open&&t.close()}disconnectedCallback(){super.disconnectedCallback(),this.open=!1}closed(){this.open=!1,this.dispatchEvent(new Event(`close`))}cancel(e){this.locked&&e.preventDefault()}press(e){let{window:t}=this;!this.locked&&e.target===t&&this.from===t&&this.close()}render(){return y`<dialog
      part="dialog"
      aria-labelledby=${this.heading?`heading`:S}
      @close=${this.closed}
      @cancel=${this.cancel}
      @pointerdown=${e=>this.from=e.target}
      @click=${this.press}
    >
      <div class="sheet">
        <div class="head">
          ${this.heading?y`<h2 id="heading" part="heading">${this.heading}</h2>`:S}
          ${this.locked?S:y`<button type="button" aria-label=${P(this,`close`)} @click=${this.close}>${j(`close`)}</button>`}
        </div>
        <div class="body" part="body"><slot></slot></div>
        <div class="foot" part="footer" ?hidden=${!this.hasFooter}><slot name="footer" @slotchange=${e=>this.hasFooter=e.target.assignedNodes().length>0}></slot></div>
      </div>
    </dialog>`}static{this.styles=[O,s`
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
    `]}};is([E()],U.prototype,`heading`,void 0),is([E({type:Boolean,reflect:!0})],U.prototype,`open`,void 0),is([E({type:Boolean})],U.prototype,`locked`,void 0),is([D()],U.prototype,`hasFooter`,void 0),A(`dz-dialog`,U);var as=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},os=[`search`,`inbox`,`cart`,`done`,`none`],ss=`M0 40A40 40 0 0 1 40 0V18A22 22 0 0 0 18 40Z`,cs={b:`brand`,s:`soft`,w:`warm`,i:`ink`},ls={search:`. s0 b1 . . s1 . / s3 w2 . . . b0 s1 / b0 s1 . . . s2 w3 / . s3 i2 . b3 s2 .`,inbox:`. . s0 b1 s0 . . / s0 b1 . . . w0 s1 / s3 w2 . . . b3 s2 / . s0 i1 . s0 b1 .`,cart:`s0 w1 . . s0 . . / s3 b2 . . . b1 s2 / . s0 . . . s3 w2 / i3 b2 s1 . s3 b2 .`,done:`s0 b1 . . . b0 s1 / b3 w2 . . . w3 b2 / b0 w1 . . . w0 b1 / s3 b2 . . . b3 s2`},us={search:b`<g class="roam"><circle class="paper line" cx="-4" cy="-4" r="22"/><path class="glint" d="M-17 -5A13 13 0 0 1 -4 -17"/><path class="line heavy" d="M13 13L28 28"/></g>`,inbox:b`<path class="paper line" d="M-32 4L-22 -18H22L32 4V22A6 6 0 0 1 26 28H-26A6 6 0 0 1 -32 22Z"/><g class="fall"><path class="warm line" d="M-14 -38H8L14 -32V-10H-14Z"/><path class="line" d="M-7 -28H4M-7 -20H7"/></g><path class="brand line" d="M-32 4H-13C-11 13 11 13 13 4H32V22A6 6 0 0 1 26 28H-26A6 6 0 0 1 -32 22Z"/>`,cart:b`<g class="roll"><path class="line" d="M-36 -24H-27L-18 12H20"/><path class="brand line" d="M-25 -16H30L23 5H-20Z"/><circle class="paper line" cx="-12" cy="23" r="6"/><circle class="paper line" cx="15" cy="23" r="6"/></g>`,done:b`<circle class="brand line" r="28"/><path class="check" d="M-12 1L-3 10L13 -9"/>`},ds=class extends T{constructor(){super(...arguments),this.heading=``,this.text=``,this.picture=`search`}drawWall(e){return(ls[e]??``).split(` / `).flatMap((e,t)=>e.split(` `).map((e,n)=>{let r=cs[e[0]];return r?b`<g transform="translate(${n*40} ${t*40})"><path class="tile ${r}" data-turn=${Number(e[1])} data-at=${n+t} d=${ss} /></g>`:b``}))}updated(){this.renderRoot.querySelectorAll(`.tile`).forEach(e=>{e.style.setProperty(`--turn`,`${Number(e.dataset.turn)*90}deg`),e.style.setProperty(`--at`,e.dataset.at??`0`)})}render(){let e=k(os,this.picture);return y`<div class="place" part="place">
      ${e===`none`?S:y`<svg class="scene" part="picture" viewBox="0 0 280 160" aria-hidden="true">${this.drawWall(e)}${b`<g transform="translate(140 80)"><circle class="plate" r="54" />${us[e]}</g>`}</svg>`}
      ${this.heading?y`<h3 part="heading">${this.heading}</h3>`:S}
      ${this.text?y`<p part="text">${this.text}</p>`:S}
      <slot></slot>
      <div class="actions"><slot name="actions"></slot></div>
    </div>`}static{this.styles=[O,s`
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
    `]}};as([E()],ds.prototype,`heading`,void 0),as([E()],ds.prototype,`text`,void 0),as([E()],ds.prototype,`picture`,void 0),A(`dz-empty-state`,ds);var W=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},G=class extends V{constructor(){super(...arguments),this.text=``,this.accept=``,this.multiple=!1,this.limit=0,this.files=[],this.over=!1}formValue(){return null}startAgain(){this.files=[]}tellForm(){let e=new FormData;if(this.name)for(let t of this.files)e.append(this.name,t);this.internals.setFormValue(this.files.length?e:null);let{control:t}=this;this.error?this.internals.setValidity({customError:!0},this.error,t??void 0):this.required&&!this.files.length?this.internals.setValidity({valueMissing:!0},P(this,`file`),t??void 0):this.internals.setValidity({})}fits(e){if(this.limit>0&&e.size>this.limit*1e6)return!1;let t=this.accept.split(`,`).map(e=>e.trim().toLowerCase()).filter(Boolean);return!t.length||t.some(t=>t.startsWith(`.`)?e.name.toLowerCase().endsWith(t):t.endsWith(`/*`)?e.type.startsWith(t.slice(0,-1)):e.type===t)}take(e){let t=[...e??[]],n=t.filter(e=>this.fits(e));t.length&&!this.off&&(n.length?(this.files=this.multiple?[...this.files,...n]:n.slice(0,1),this.refusal=n.length<t.length?P(this,`unfit`):``,this.dispatchEvent(new Event(`change`,{bubbles:!0}))):this.refusal=P(this,`unfit`))}drop(e){e.preventDefault(),this.over=!1,this.take(e.dataTransfer?.files)}leave(e){this.files=this.files.filter(t=>t!==e),this.dispatchEvent(new Event(`change`,{bubbles:!0})),this.focus()}sizeOf(e){let t=e.size>=1e6,n={style:`unit`,unit:t?`megabyte`:`kilobyte`,maximumFractionDigits:+!!t};return new Intl.NumberFormat(N(this),n).format(e.size/(t?1e6:1e3))}render(){return y`
      ${this.drawLabel(`field`)}
      <div
        class="area ${this.over?`is-over`:``} ${this.wrong?`is-wrong`:``}"
        part="area"
        @dragover=${e=>{e.preventDefault(),this.over=!this.off}}
        @dragleave=${()=>this.over=!1}
        @drop=${this.drop}
      >
        <span class="bowl">${j(`upload`)}</span>
        <span class="text">${this.text||P(this,`drop`)}</span>
        <input
          id="field"
          type="file"
          accept=${this.accept||S}
          ?multiple=${this.multiple}
          ?disabled=${this.off}
          aria-label=${this.label?S:this.text||P(this,`drop`)}
          aria-describedby="note"
          @change=${e=>{let t=e.target;this.take(t.files),t.value=``}}
        />
      </div>
      ${this.files.length?y`<ul class="files">
            ${this.files.map(e=>y`<li>
                <span class="name">${e.name}</span><span class="size">${this.sizeOf(e)}</span>
                <button type="button" aria-label="${P(this,`remove`)} ${e.name}" @click=${()=>this.leave(e)}>${j(`close`)}</button>
              </li>`)}
          </ul>`:S}
      ${this.drawNote()}
    `}static{this.styles=[O,lr,H,s`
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
    `]}};W([E()],G.prototype,`text`,void 0),W([E()],G.prototype,`accept`,void 0),W([E({type:Boolean})],G.prototype,`multiple`,void 0),W([E({type:Number})],G.prototype,`limit`,void 0),W([D()],G.prototype,`files`,void 0),W([D()],G.prototype,`over`,void 0),A(`dz-file-drop`,G);var K=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ec=[`text`,`email`,`password`,`search`,`tel`,`url`,`number`],q=class extends V{constructor(){super(...arguments),this.value=``,this.type=`text`,this.placeholder=``,this.autocomplete=``,this.size=`medium`,this.pattern=``,this.minlength=0,this.maxlength=0,this.readonly=!1}formValue(){return this.value}startAgain(){this.value=this.getAttribute(`value`)??``}typed(e){this.value=e.target.value,this.answered(),this.tellForm()}key(e){e.key===`Enter`&&!e.isComposing&&this.form?.requestSubmit()}render(){return y`
      ${this.drawLabel(`field`)}
      <div class="box ${k(dr,this.size)} ${this.wrong?`is-wrong`:``}" part="box">
        <slot name="start"></slot>
        <input
          id="field"
          part="field"
          type=${k(ec,this.type)}
          .value=${z(this.value)}
          placeholder=${this.placeholder||S}
          autocomplete=${this.autocomplete||S}
          pattern=${this.pattern||S}
          minlength=${this.minlength||S}
          maxlength=${this.maxlength||S}
          ?required=${this.required}
          ?disabled=${this.off}
          ?readonly=${this.readonly}
          aria-invalid=${this.wrong?`true`:S}
          aria-label=${this.spokenName}
          aria-describedby="note"
          @input=${this.typed}
          @change=${this.pass}
          @keydown=${this.key}
        />
        <slot name="end"></slot>
      </div>
      ${this.drawNote()}
    `}static{this.styles=[O,H]}};K([E()],q.prototype,`value`,void 0),K([E()],q.prototype,`type`,void 0),K([E()],q.prototype,`placeholder`,void 0),K([E()],q.prototype,`autocomplete`,void 0),K([E()],q.prototype,`size`,void 0),K([E()],q.prototype,`pattern`,void 0),K([E({type:Number})],q.prototype,`minlength`,void 0),K([E({type:Number})],q.prototype,`maxlength`,void 0),K([E({type:Boolean,reflect:!0})],q.prototype,`readonly`,void 0),A(`dz-input`,q);function tc(e,t,n){let r=getComputedStyle(n).direction===`rtl`,i=t!==`list`,a=t!==`row`;return i&&e.key===(r?`ArrowLeft`:`ArrowRight`)?1:i&&e.key===(r?`ArrowRight`:`ArrowLeft`)?-1:a&&e.key===`ArrowDown`?1:a&&e.key===`ArrowUp`?-1:0}function nc(e,t,n,r,i){if(!n)return-1;if(e.key===`Home`)return 0;if(e.key===`End`)return n-1;let a=tc(e,r,i);return a?(t+a+n)%n:-1}function rc(e,t,n,r){let i=()=>{let i=e.getBoundingClientRect(),{offsetWidth:a,offsetHeight:o}=t,s=getComputedStyle(e).direction===`rtl`,c=n?i.left+i.width/2-a/2:s?i.right-a:i.left,l=i.top-o-8,u=i.bottom+8,d=u+o<=innerHeight-8,f=r?l>=8?l:u:d||l<8?u:l,p=parseFloat(getComputedStyle(document.documentElement).fontSize);t.style.setProperty(`left`,`${Math.max(8,Math.min(c,document.documentElement.clientWidth-a-8))/p}rem`),t.style.setProperty(`top`,`${f/p}rem`)};return i(),addEventListener(`scroll`,i,{capture:!0,passive:!0}),addEventListener(`resize`,i),()=>{removeEventListener(`scroll`,i,{capture:!0}),removeEventListener(`resize`,i)}}var ic=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ac=class extends T{constructor(){super(...arguments),this.disabled=!1,this.variant=`default`}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`menuitem`),this.tabIndex=-1}updated(){this.disabled?this.setAttribute(`aria-disabled`,`true`):this.removeAttribute(`aria-disabled`)}render(){return y`<slot name="start"></slot><span class="text"><slot></slot></span><slot name="end"></slot>`}static{this.styles=[O,s`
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
    `]}};ic([E({type:Boolean,reflect:!0})],ac.prototype,`disabled`,void 0),ic([E({reflect:!0})],ac.prototype,`variant`,void 0);var oc=class extends T{constructor(){super(...arguments),this.open=!1,this.label=``,this.typed=``,this.typing=0,this.outside=e=>{e.composedPath().includes(this)||this.close(!1)}}get items(){return[...this.querySelectorAll(`dz-menu-item`)].filter(e=>!e.disabled&&!e.hidden)}get opener(){return this.querySelector(`[slot="trigger"]`)}get box(){return this.renderRoot.querySelector(`.box`)}disconnectedCallback(){super.disconnectedCallback(),this.close(!1)}show(e=!1){let{box:t,opener:n}=this;t&&n&&!this.open&&(this.open=!0,t.showPopover(),this.letGo=rc(n,t,!1,!1),n.setAttribute(`aria-expanded`,`true`),document.addEventListener(`pointerdown`,this.outside),this.items.at(e?-1:0)?.focus({preventScroll:!0}))}close(e=!0){this.open&&(this.open=!1,this.letGo?.(),this.box?.matches(`:popover-open`)&&this.box.hidePopover(),this.opener?.setAttribute(`aria-expanded`,`false`),document.removeEventListener(`pointerdown`,this.outside),e&&this.opener?.focus())}choose(e){this.itemOf(e)?this.close():e.stopPropagation()}itemOf(e){let t=e.target.closest(`dz-menu-item`);return t&&!t.disabled?t:void 0}key(e){let{items:t}=this,n=t.indexOf(e.target),r=nc(e,n,t.length,`list`,this);if(r>=0)t[r]?.focus();else if(e.key===`Enter`||e.key===` `)this.itemOf(e)?.click();else if(e.key===`Escape`)this.close();else if(e.key===`Tab`){this.close();return}else if(e.key.length===1&&!e.ctrlKey&&!e.metaKey)this.find(e.key,t,n);else return;e.preventDefault(),e.stopPropagation()}find(e,t,n){clearTimeout(this.typing),this.typed+=e.toLowerCase(),this.typing=window.setTimeout(()=>this.typed=``,600);let r=this.typed.length>1?n:n+1;[...t.slice(r),...t.slice(0,r)].find(e=>e.textContent?.trim().toLowerCase().startsWith(this.typed))?.focus()}openerKey(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),this.show(e.key===`ArrowUp`))}prepare(){this.opener?.setAttribute(`aria-haspopup`,`menu`),this.opener?.setAttribute(`aria-expanded`,String(this.open))}render(){return y`
      <slot name="trigger" @slotchange=${this.prepare} @click=${()=>this.open?this.close():this.show()} @keydown=${this.openerKey}></slot>
      <div
        class="box"
        part="menu"
        popover="manual"
        role="menu"
        aria-label=${this.label||S}
        @click=${this.choose}
        @keydown=${this.key}
        @pointermove=${e=>this.itemOf(e)?.focus({preventScroll:!0})}
      ><slot></slot></div>
    `}static{this.styles=[O,s`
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
    `]}};ic([E({type:Boolean,reflect:!0})],oc.prototype,`open`,void 0),ic([E()],oc.prototype,`label`,void 0),A(`dz-menu-item`,ac),A(`dz-menu`,oc);var sc=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},cc=[`info`,`success`,`warning`,`error`,`neutral`],lc=class extends T{constructor(){super(...arguments),this.heading=``,this.variant=`info`,this.closable=!1}close(){this.dispatchEvent(new Event(`close`,{cancelable:!0}))&&(this.hidden=!0)}render(){let e=k(cc,this.variant);return y`<div class="message ${e}" part="message" role=${e===`error`?`alert`:`status`}>
      <span class="bowl">${j(ii(e))}</span>
      <div class="body" part="body">
        <div class="words">${this.heading?y`<strong part="heading">${this.heading}</strong>`:S}<slot></slot></div>
        <slot name="actions"></slot>
      </div>
      ${this.closable?y`<button type="button" aria-label=${P(this,`close`)} @click=${this.close}>${j(`close`)}</button>`:S}
    </div>`}static{this.styles=[O,lr,ur,s`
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
    `]}};sc([E()],lc.prototype,`heading`,void 0),sc([E()],lc.prototype,`variant`,void 0),sc([E({type:Boolean})],lc.prototype,`closable`,void 0),A(`dz-message`,lc);var uc=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},dc=[`number`,`money`,`percent`,`short`];function el(e,t,n,r){let i=k(dc,n),a=+!Number.isInteger(t),o=i===`money`?{style:`currency`,currency:/^[A-Za-z]{3}$/.test(r)?r:`EGP`,maximumFractionDigits:a?2:0,minimumFractionDigits:0}:i===`percent`?{style:`percent`,maximumFractionDigits:a}:i===`short`?{notation:`compact`,maximumFractionDigits:1}:{maximumFractionDigits:2};return new Intl.NumberFormat(N(e),o).format(i===`percent`?t/100:t)}var tl=`0123456789`,nl=`٠١٢٣٤٥٦٧٨٩`,rl=class extends T{constructor(){super(...arguments),this.value=0,this.format=`number`,this.currency=`EGP`}updated(e){this.renderRoot.querySelectorAll(`.wheel`).forEach(e=>e.style.setProperty(`--digit`,e.dataset.digit??`0`))}render(){let e=el(this,this.value,this.format,this.currency),t=e=>{let t=tl.includes(e)?tl:nl.includes(e)?nl:``;return t?y`<span class="digit"><span class="wheel" data-digit=${t.indexOf(e)}>${[...t].map(e=>y`<span>${e}</span>`)}</span></span>`:y`<span>${e}</span>`};return y`<span class="unseen">${e}</span><span class="shown" aria-hidden="true">${e.replace(/[\u200e\u200f\u061c]/g,``).split(/([0-9\u0660-\u0669](?:.*[0-9\u0660-\u0669])?[%\u066a]?|\s)/).filter(Boolean).map(e=>/^[0-9\u0660-\u0669]/.test(e)?y`<span class="run">${[...e].map(t)}</span>`:y`<span dir="auto">${e}</span>`)}</span>`}static{this.styles=[O,s`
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
    `]}};uc([E({type:Number})],rl.prototype,`value`,void 0),uc([E()],rl.prototype,`format`,void 0),uc([E()],rl.prototype,`currency`,void 0),A(`dz-number`,rl);var il=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},al=[``,`checking`,`right`,`wrong`],ol=e=>e.replace(/[٠-٩]/g,e=>String(e.charCodeAt(0)-1632)).replace(/[۰-۹]/g,e=>String(e.charCodeAt(0)-1776)).replace(/\D/g,``),J=class extends V{constructor(){super(...arguments),this.value=``,this.length=6,this.state=``,this.message=``,this.active=!1}get count(){return Math.min(8,Math.max(4,Math.round(this.length)||6))}formValue(){return this.value}startAgain(){this.value=this.getAttribute(`value`)??``,this.state=``}get wrong(){return this.state===`wrong`?this.message||this.error:super.wrong}typed(e){let t=e.target,n=this.value;this.value=ol(t.value).slice(0,this.count),t.value=this.value,this.state===`wrong`&&(this.state=``),this.answered(),this.tellForm(),this.value.length===this.count&&n!==this.value&&this.dispatchEvent(new Event(`complete`,{bubbles:!0}))}updated(e){super.updated(e);let t=this.renderRoot.querySelector(`.code`);t?.style.setProperty(`--count`,String(this.count)),t?.style.setProperty(`--at`,String(Math.min(this.value.length,this.count-1))),this.renderRoot.querySelectorAll(`.box-of`).forEach((e,t)=>e.style.setProperty(`--index`,String(t))),e.has(`state`)&&this.state===`wrong`&&this.shake()}shake(){let e=this.renderRoot.querySelector(`.boxes`),t=ei(this,`slow`);t&&e?.animate({translate:[`0`,`-0.5rem`,`0.4rem`,`-0.25rem`,`0.125rem`,`0`]},{duration:t,easing:`ease-out`})}render(){let e=k(al,this.state),t=e===`checking`||e===`right`;return y`
      ${this.drawLabel(`field`)}
      <div class="code ${e||`open`} ${this.wrong?`is-wrong`:``}" part="code">
        <div class="boxes" aria-hidden="true">
          <span class="plate"></span>
          ${Array.from({length:this.count},(e,t)=>y`<span class="box-of ${this.value[t]?`is-full`:``}"><span class="figure">${this.value[t]??``}</span></span>`)}
          ${this.active&&!t?y`<span class="here ${this.value.length<this.count?`is-empty`:``}"></span>`:S}
          ${e===`right`||e===`wrong`?y`<span class="seal">${j(e===`right`?`check`:`close`)}</span>`:S}
        </div>
        <input
          id="field"
          inputmode="numeric"
          autocomplete="one-time-code"
          .value=${z(this.value)}
          minlength=${this.count}
          maxlength=${this.count+4}
          ?required=${this.required}
          ?disabled=${this.off}
          ?readonly=${t}
          aria-invalid=${this.wrong?`true`:S}
          aria-describedby="note said"
          @input=${this.typed}
          @change=${this.pass}
          @focus=${()=>this.active=!0}
          @blur=${()=>this.active=!1}
        />
      </div>
      <div class="note said ${e}" id="said" role="status" ?hidden=${!this.message||e===`wrong`}>${e===`wrong`?``:this.message}</div>
      ${this.drawNote()}
    `}static{this.styles=[O,H,s`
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
    `]}};il([E()],J.prototype,`value`,void 0),il([E({type:Number})],J.prototype,`length`,void 0),il([E({reflect:!0})],J.prototype,`state`,void 0),il([E()],J.prototype,`message`,void 0),il([D()],J.prototype,`active`,void 0),A(`dz-otp`,J);var sl=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},cl=class extends T{constructor(){super(...arguments),this.page=1,this.pages=1,this.label=``}get places(){let e=Math.max(1,Math.round(this.pages)||1);return e<=7?Array.from({length:e},(e,t)=>t+1):this.page<=4?[1,2,3,4,5,0,e]:this.page>=e-3?[1,0,e-4,e-3,e-2,e-1,e]:[1,0,this.page-1,this.page,this.page+1,0,e]}go(e){e===this.page||e<1||e>this.pages||(this.page=e,this.dispatchEvent(new Event(`change`,{bubbles:!0})))}render(){let e=new Intl.NumberFormat(N(this));return y`<nav aria-label=${this.label||P(this,`pages`)} part="nav">
      <button type="button" class="turn before" aria-label=${P(this,`previous`)} ?disabled=${this.page<=1} @click=${()=>this.go(this.page-1)}>${j(`down`)}</button>
      ${this.places.map(t=>t?y`<button type="button" class="page" aria-label="${P(this,`page`)} ${e.format(t)}" aria-current=${t===this.page?`page`:`false`} @click=${()=>this.go(t)}>${e.format(t)}</button>`:y`<span class="gap" aria-hidden="true"></span>`)}
      <button type="button" class="turn after" aria-label=${P(this,`next`)} ?disabled=${this.page>=this.pages} @click=${()=>this.go(this.page+1)}>${j(`down`)}</button>
    </nav>`}static{this.styles=[O,s`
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
    `]}};sl([E({type:Number})],cl.prototype,`page`,void 0),sl([E({type:Number})],cl.prototype,`pages`,void 0),sl([E()],cl.prototype,`label`,void 0),A(`dz-pagination`,cl);var ll=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ul=class extends T{constructor(){super(...arguments),this.value=0,this.label=``,this.indeterminate=!1}get percent(){return Math.min(100,Math.max(0,this.value||0))}updated(){this.renderRoot.querySelector(`.line`)?.style.setProperty(`--part`,`${this.percent}%`)}render(){return y`
      ${this.label?y`<div class="head"><span id="name">${this.label}</span>${this.indeterminate?S:y`<span class="value" aria-hidden="true">${el(this,Math.round(this.percent),`percent`,``)}</span>`}</div>`:S}
      <div
        class="line ${this.indeterminate?`going`:``}"
        part="line"
        role="progressbar"
        aria-labelledby=${this.label?`name`:S}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${this.indeterminate?S:this.percent}
      ><span class="done"></span></div>
    `}static{this.styles=[O,s`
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
    `]}};ll([E({type:Number})],ul.prototype,`value`,void 0),ll([E()],ul.prototype,`label`,void 0),ll([E({type:Boolean})],ul.prototype,`indeterminate`,void 0),A(`dz-progress`,ul);var dl=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},eu=class extends T{constructor(){super(),this.value=``,this.help=``,this.disabled=!1,this.checked=!1,this.addEventListener(`click`,()=>this.choose()),this.addEventListener(`keydown`,e=>{e.key===` `&&(e.preventDefault(),this.choose())})}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`radio`)}choose(){this.disabled||this.dispatchEvent(new CustomEvent(`dz-choose`,{bubbles:!0}))}updated(){this.setAttribute(`aria-checked`,String(this.checked)),this.toggleAttribute(`aria-disabled`,!1),this.disabled&&this.setAttribute(`aria-disabled`,`true`)}render(){return y`<span class="ring" part="mark"></span><span class="text"><slot></slot>${this.help?y`<span class="help">${this.help}</span>`:S}</span>`}static{this.styles=[O,s`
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
    `]}};dl([E({reflect:!0})],eu.prototype,`value`,void 0),dl([E()],eu.prototype,`help`,void 0),dl([E({type:Boolean,reflect:!0})],eu.prototype,`disabled`,void 0),dl([E({type:Boolean,reflect:!0})],eu.prototype,`checked`,void 0);var tu=class extends V{constructor(){super(),this.value=``,this.move=e=>{let t=this.radios.filter(e=>!e.disabled),n=t[nc(e,t.indexOf(e.target),t.length,`both`,this)];n&&(e.preventDefault(),n.focus(),this.choose(n))},this.addEventListener(`dz-choose`,e=>this.choose(e.target)),this.addEventListener(`keydown`,this.move)}get radios(){return[...this.querySelectorAll(`dz-radio`)]}formValue(){return this.value||null}startAgain(){this.value=this.getAttribute(`value`)??``}focus(e){(this.radios.find(e=>e.tabIndex===0)??this.radios[0])?.focus(e)}choose(e){this.off||this.value===e.value||(this.value=e.value,this.answered(),this.show(),this.tellForm(),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0})))}show(){let{radios:e}=this;for(let t of e)t.checked=t.value===this.value;let t=e.filter(e=>!e.disabled),n=t.find(e=>e.checked)??t[0];for(let t of e)t.tabIndex=t===n&&!this.off?0:-1}updated(e){this.show(),super.updated(e)}tellForm(){this.internals.setFormValue(this.formValue(),null),this.error?this.internals.setValidity({customError:!0},this.error):this.required&&!this.value?this.internals.setValidity({valueMissing:!0},P(this,`choose`)):this.internals.setValidity({}),this.validity.valid&&(this.refusal=``)}render(){return y`
      <div role="radiogroup" aria-labelledby=${this.label?`name`:S} aria-describedby="note" aria-required=${this.required?`true`:S}>
        ${this.label?y`<div class="label" id="name" part="label">${this.label}${this.required?y`<span class="star" aria-hidden="true">*</span>`:S}</div>`:S}
        <div class="list" part="list"><slot @slotchange=${()=>this.show()}></slot></div>
      </div>
      ${this.drawNote()}
    `}static{this.styles=[O,H,s`
      .label {
        margin-block-end: 0.25rem;
      }

      :host(:disabled) {
        opacity: 0.6;
        pointer-events: none;
      }
    `]}};dl([E()],tu.prototype,`value`,void 0),A(`dz-radio`,eu),A(`dz-radio-group`,tu);var nu=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ru=`M12 3.2l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17l-5.4 3 1.1-6.1L3.2 9.6l6.1-.8z`,iu=class extends V{constructor(){super(...arguments),this.value=0,this.max=5,this.readonly=!1}formValue(){return this.value?String(this.value):null}startAgain(){this.value=Number(this.getAttribute(`value`)??0)}get count(){return Math.min(10,Math.max(1,Math.round(this.max)||5))}give(e){this.value=Number(e.target.value),this.answered(),this.pass(e)}updated(){this.tellForm(),this.renderRoot.querySelectorAll(`.star-box`).forEach((e,t)=>{e.style.setProperty(`--full`,`${Math.min(1,Math.max(0,this.value-t))*100}%`)})}draw(){return y`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${ru} /></svg>`}render(){let e=Array.from({length:this.count},(e,t)=>t+1),t=new Intl.NumberFormat(N(this)),n=`${t.format(this.value)} / ${t.format(this.count)}`,r=e.map(e=>{let n=y`${this.draw()}<span class="full">${this.draw()}</span>`;return this.readonly?y`<span class="star-box">${n}</span>`:y`<label class="star-box">
        <input type="radio" name="score" value=${e} .checked=${this.value===e} ?required=${this.required} ?disabled=${this.off} @change=${this.give} />
        ${n}<span class="unseen">${t.format(e)}</span>
      </label>`});return this.readonly?y`<span class="row" role="img" aria-label=${[this.label,n].filter(Boolean).join(`, `)}>${r}</span>`:y`
      <fieldset aria-describedby="note">
        <legend class=${this.label?`label`:`unseen`}>${this.label||n}${this.label&&this.required?y`<span class="star" aria-hidden="true">*</span>`:S}</legend>
        <div class="row">${r}</div>
      </fieldset>
      ${this.drawNote()}
    `}static{this.styles=[O,H,s`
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
    `]}};nu([E({type:Number})],iu.prototype,`value`,void 0),nu([E({type:Number})],iu.prototype,`max`,void 0),nu([E({type:Boolean,reflect:!0})],iu.prototype,`readonly`,void 0),A(`dz-rating`,iu);var au=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ou=[`brand`,`success`,`warning`,`danger`,`info`,`quiet`],su=[`medium`,`small`,`large`],Y=class extends T{constructor(){super(...arguments),this.value=0,this.max=100,this.label=``,this.tone=`brand`,this.size=`medium`}get share(){return this.max>0?Math.min(1,Math.max(0,this.value/this.max)):0}updated(){this.renderRoot.querySelector(`.ring`)?.style.setProperty(`--part`,String(this.share))}render(){return y`<div
      class="ring ${k(ou,this.tone)} ${k(su,this.size)} ${this.share===0?`is-empty`:``}"
      part="ring"
      role=${this.label?`meter`:S}
      aria-label=${this.label||S}
      aria-valuenow=${this.label?this.value:S}
      aria-valuemin=${this.label?0:S}
      aria-valuemax=${this.label?this.max:S}
    >
      <svg aria-hidden="true">${b`<circle cx="50%" cy="50%" /><circle class="done" cx="50%" cy="50%" pathLength="1" />`}</svg>
      <span class="inside"><slot></slot></span>
    </div>`}static{this.styles=[O,s`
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
    `]}};au([E({type:Number})],Y.prototype,`value`,void 0),au([E({type:Number})],Y.prototype,`max`,void 0),au([E()],Y.prototype,`label`,void 0),au([E()],Y.prototype,`tone`,void 0),au([E()],Y.prototype,`size`,void 0),A(`dz-ring`,Y);function cu(e,t){if(!e||(e.hidden=!t,!t))return;let n=!e.style.getPropertyValue(`--wide`),r=parseFloat(getComputedStyle(document.documentElement).fontSize);n&&e.style.setProperty(`transition`,`none`);let i=e.parentElement,a=t.getBoundingClientRect().left-i.getBoundingClientRect().left-i.clientLeft+i.scrollLeft;e.style.setProperty(`--from`,`${a/r}rem`),e.style.setProperty(`--wide`,`${t.offsetWidth/r}rem`),n&&requestAnimationFrame(()=>e.style.removeProperty(`transition`))}var lu=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},uu=class extends T{constructor(){super(...arguments),this.value=``,this.disabled=!1}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`radio`)}updated(){this.disabled?this.setAttribute(`aria-disabled`,`true`):this.removeAttribute(`aria-disabled`)}render(){return y`<slot name="start"></slot><slot></slot>`}static{this.styles=[O,s`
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
    `]}};lu([E({reflect:!0})],uu.prototype,`value`,void 0),lu([E({type:Boolean,reflect:!0})],uu.prototype,`disabled`,void 0);var du=class extends T{constructor(){super(...arguments),this.value=``,this.label=``,this.measure=new ResizeObserver(()=>this.move())}connectedCallback(){super.connectedCallback(),this.measure.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.measure.disconnect()}focus(e){this.chosen?.focus(e)}get segments(){return[...this.querySelectorAll(`dz-segment`)]}get chosen(){let{segments:e}=this;return e.find(e=>e.value===this.value)??e.find(e=>!e.disabled)}choose(e){e&&!e.disabled&&e!==this.chosen&&(this.value=e.value,this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0})))}key(e){let t=e.target.closest(`dz-segment`),n=this.segments.filter(e=>!e.disabled),r=e.key===` `?t:n[nc(e,n.indexOf(t),n.length,`both`,this)];r&&(e.preventDefault(),r.focus(),this.choose(r))}move(){cu(this.renderRoot.querySelector(`.mark`),this.chosen)}show(){let{chosen:e}=this;for(let t of this.segments)t.setAttribute(`aria-checked`,String(t===e)),t.tabIndex=t===e?0:-1;this.move()}updated(){this.show()}render(){return y`<div class="row" part="row" role="radiogroup" aria-label=${this.label||S} @click=${e=>this.choose(e.target.closest(`dz-segment`))} @keydown=${this.key}>
      <span class="mark" part="mark" hidden></span><slot @slotchange=${this.show}></slot>
    </div>`}static{this.styles=[O,s`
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
    `]}};lu([E()],du.prototype,`value`,void 0),lu([E()],du.prototype,`label`,void 0),A(`dz-segment`,uu),A(`dz-segmented`,du);var ed=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},td=class extends T{constructor(){super(...arguments),this.value=``,this.disabled=!1}static{this.styles=s`
    :host {
      display: none;
    }
  `}};ed([E({reflect:!0})],td.prototype,`value`,void 0),ed([E({type:Boolean,reflect:!0})],td.prototype,`disabled`,void 0);var nd=class extends V{constructor(){super(...arguments),this.value=``,this.placeholder=``,this.size=`medium`,this.watch=new MutationObserver(()=>this.requestUpdate())}connectedCallback(){super.connectedCallback(),this.watch.observe(this,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:[`value`,`disabled`]})}disconnectedCallback(){super.disconnectedCallback(),this.watch.disconnect()}formValue(){return this.value}startAgain(){this.value=this.getAttribute(`value`)??``}chosen(e){this.value=e.target.value,this.answered(),this.tellForm(),this.pass(e)}updated(e){let t=this.control;if(t){let e=[...this.querySelectorAll(`dz-option`)].map(e=>{let t=new Option(e.textContent?.trim(),e.getAttribute(`value`)??``);return t.disabled=e.hasAttribute(`disabled`),t}),n=new Option(this.placeholder,``);n.disabled=this.required,n.hidden=this.required,t.replaceChildren(...this.placeholder?[n]:[],...e),t.value=this.value,t.selectedIndex<0&&(t.selectedIndex=0),this.value!==t.value&&(this.value=t.value)}super.updated(e)}render(){return y`
      ${this.drawLabel(`field`)}
      <div class="box ${k(dr,this.size)} ${this.wrong?`is-wrong`:``} ${this.value?``:`is-empty`}" part="box">
        <slot name="start"></slot>
        <select
          id="field"
          part="field"
          ?required=${this.required}
          ?disabled=${this.off}
          aria-invalid=${this.wrong?`true`:S}
          aria-label=${this.spokenName}
          aria-describedby="note"
          @change=${this.chosen}
        ></select>
        <span class="bowl">${j(`down`)}</span>
      </div>
      ${this.drawNote()}
    `}static{this.styles=[O,lr,H,s`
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
    `]}};ed([E()],nd.prototype,`value`,void 0),ed([E()],nd.prototype,`placeholder`,void 0),ed([E()],nd.prototype,`size`,void 0),A(`dz-option`,td),A(`dz-select`,nd);var rd=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},id=[`text`,`list`,`card`],ad=class extends T{constructor(){super(...arguments),this.shape=`text`,this.lines=3}render(){let e=k(id,this.shape),t=Array.from({length:Math.min(12,Math.max(1,Math.round(this.lines)||3))},()=>y`<span class="line"></span>`);return y`<div class="place ${e}" role="status" part="place">
      <span class="unseen">${P(this,`loading`)}</span>
      ${e===`text`?t:e===`list`?Array.from({length:3},()=>y`<span class="person"><span class="face"></span><span class="words"><span class="line"></span><span class="line"></span></span></span>`):y`<span class="picture"></span><span class="line"></span><span class="line"></span>`}
    </div>`}static{this.styles=[O,s`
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
    `]}};rd([E()],ad.prototype,`shape`,void 0),rd([E({type:Number})],ad.prototype,`lines`,void 0),A(`dz-skeleton`,ad);var od=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},X=class extends V{constructor(){super(...arguments),this.value=0,this.min=0,this.max=100,this.step=1,this.unit=``,this.shown=!1}formValue(){return String(this.value)}startAgain(){this.value=Number(this.getAttribute(`value`)??0)}slide(e){this.value=e.target.valueAsNumber}key(e){let t=e.key===`ArrowLeft`||e.key===`ArrowRight`?tc(e,`row`,this):0;if(!t)return;e.preventDefault();let n=e.target,r=n.value;t>0?n.stepUp():n.stepDown(),n.value!==r&&(n.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),n.dispatchEvent(new Event(`change`,{bubbles:!0})))}get written(){return`${new Intl.NumberFormat(N(this)).format(this.value)}${this.unit}`}updated(e){super.updated(e);let t=this.max>this.min?(this.value-this.min)/(this.max-this.min):0;this.renderRoot.querySelector(`.line`)?.style.setProperty(`--part`,String(Math.min(1,Math.max(0,t))))}render(){return y`
      <div class="head">${this.drawLabel(`field`)}${this.shown?y`<output class="value" part="value" for="field" aria-hidden="true">${this.written}</output>`:S}</div>
      <div class="line" part="line">
        <span class="rail"><span class="done"></span></span><span class="knob" part="knob"></span>
        <input
          id="field"
          type="range"
          min=${this.min}
          max=${this.max}
          step=${this.step}
          .value=${z(String(this.value))}
          ?disabled=${this.off}
          aria-valuetext=${this.unit?this.written:S}
          aria-label=${this.spokenName}
          aria-describedby="note"
          @input=${this.slide}
          @keydown=${this.key}
          @change=${this.pass}
        />
      </div>
      ${this.drawNote()}
    `}static{this.styles=[O,H,s`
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
    `]}};od([E({type:Number})],X.prototype,`value`,void 0),od([E({type:Number})],X.prototype,`min`,void 0),od([E({type:Number})],X.prototype,`max`,void 0),od([E({type:Number})],X.prototype,`step`,void 0),od([E()],X.prototype,`unit`,void 0),od([E({type:Boolean})],X.prototype,`shown`,void 0),A(`dz-slider`,X);var Z=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},sd={number:`number`,compact:`short`,percent:`percent`,currency:`money`},Q=class extends T{constructor(){super(...arguments),this.heading=``,this.value=0,this.was=0,this.text=``,this.format=`number`,this.currency=`EGP`,this.values=``,this.good=`up`,this.hasIcon=!1}get points(){let e=this.values.split(/[\s,]+/).filter(Boolean).map(Number).filter(Number.isFinite);if(e.length<2)return[];let t=Math.min(...e),n=Math.max(...e)-t||1,r=e=>Math.round(e*100)/100;return e.map((i,a)=>({x:r(a/(e.length-1)*100),y:r(36-(i-t)/n*32)}))}drawWay(){let{points:e}=this;if(!e.length)return S;let t=e.map(({x:t,y:n},r)=>{let i=e[r-1];if(!i)return`M${t} ${n}`;let a=(i.x+t)/2;return`C${a} ${i.y} ${a} ${n} ${t} ${n}`}).join(``);return y`<div class="way" part="chart" aria-hidden="true">
      <svg viewBox="0 0 100 40" preserveAspectRatio="none">${b`<path class="ground" d="${t}L100 40L0 40Z" /><path class="line" d=${t} />`}</svg>
      <span class="end"></span>
    </div>`}drawChange(){if(!this.was)return S;let e=(this.value-this.was)/Math.abs(this.was)*100,t=e>0,n=Math.abs(e)<.05?`neutral`:t===(k([`up`,`down`],this.good)===`up`)?`success`:`danger`;return y`<span class="change ${n}" part="change">${n===`neutral`?S:y`<span class="unseen">${P(this,t?`up`:`down`)}</span>${j(t?`rise`:`fall`)}`}${el(this,Math.round(Math.abs(e)*10)/10,`percent`,``)}</span>`}updated(){let e=this.points.at(-1);e&&this.renderRoot.querySelector(`.end`)?.style.setProperty(`top`,`${e.y/40*100}%`)}render(){return y`<div class="card" part="card">
      <div class="top">
        <span class="bowl" part="icon" ?hidden=${!this.hasIcon}><slot name="icon" @slotchange=${e=>this.hasIcon=e.target.assignedNodes().length>0}></slot></span>
        <span part="heading">${this.heading}</span>
      </div>
      <div class="value" part="value"><dz-number .value=${this.value} .format=${sd[this.format]??`number`} .currency=${this.currency}></dz-number></div>
      ${this.was||this.text?y`<div class="under">${this.drawChange()}${this.text?y`<span part="text">${this.text}</span>`:S}</div>`:S}
      ${this.drawWay()}
    </div>`}static{this.styles=[O,lr,ur,s`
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
    `]}};Z([E()],Q.prototype,`heading`,void 0),Z([E({type:Number})],Q.prototype,`value`,void 0),Z([E({type:Number})],Q.prototype,`was`,void 0),Z([E()],Q.prototype,`text`,void 0),Z([E()],Q.prototype,`format`,void 0),Z([E()],Q.prototype,`currency`,void 0),Z([E()],Q.prototype,`values`,void 0),Z([E()],Q.prototype,`good`,void 0),Z([D()],Q.prototype,`hasIcon`,void 0),A(`dz-stat-card`,Q);var cd=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ld=class extends V{constructor(){super(...arguments),this.value=0,this.min=0,this.max=99,this.step=1}formValue(){return String(this.value)}updated(e){super.updated(e),this.control?.style.setProperty(`--digits`,String(Math.max(String(this.value).length,2)))}startAgain(){this.value=Number(this.getAttribute(`value`)??0)}set(e){let t=Math.min(this.max,Math.max(this.min,Number.isFinite(e)?Number(e.toFixed(6)):this.min));t===this.value?this.requestUpdate():(this.value=t,this.answered(),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0})))}keepFocus(e){e.target.closest(`button`)&&e.preventDefault()}key(e){let t=e.key===`ArrowUp`?1:e.key===`ArrowDown`?-1:0;t&&!this.off&&(e.preventDefault(),this.set(this.value+t*this.step))}render(){let e=this.value-this.step,t=this.value+this.step;return y`
      ${this.drawLabel(`field`)}
      <div class="box medium ${this.wrong?`is-wrong`:``}" part="box" @mousedown=${this.keepFocus}>
        <button type="button" class="less" tabindex="-1" aria-hidden="true" ?disabled=${this.off||e<this.min} @click=${()=>this.set(e)}>${j(`minus`)}</button>
        <input
          id="field"
          part="field"
          inputmode="decimal"
          role="spinbutton"
          .value=${z(String(this.value))}
          ?disabled=${this.off}
          aria-valuenow=${this.value}
          aria-valuemin=${this.min}
          aria-valuemax=${this.max}
          aria-invalid=${this.wrong?`true`:S}
          aria-label=${this.spokenName}
          aria-describedby="note"
          @input=${e=>e.stopPropagation()}
          @change=${e=>this.set(Number.parseFloat(e.target.value))}
          @keydown=${this.key}
        />
        <button type="button" class="more bowl" tabindex="-1" aria-hidden="true" ?disabled=${this.off||t>this.max} @click=${()=>this.set(t)}>${j(`minus`)}${j(`minus`)}</button>
      </div>
      ${this.drawNote()}
    `}static{this.styles=[O,lr,H,s`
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
    `]}};cd([E({type:Number})],ld.prototype,`value`,void 0),cd([E({type:Number})],ld.prototype,`min`,void 0),cd([E({type:Number})],ld.prototype,`max`,void 0),cd([E({type:Number})],ld.prototype,`step`,void 0),A(`dz-stepper`,ld);var ud=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},dd=class extends T{constructor(){super(...arguments),this.heading=``,this.help=``}};ud([E({reflect:!0})],dd.prototype,`heading`,void 0),ud([E({reflect:!0})],dd.prototype,`help`,void 0);var ef=class extends T{constructor(){super(...arguments),this.current=1,this.label=``,this.watch=new MutationObserver(()=>this.requestUpdate())}connectedCallback(){super.connectedCallback(),this.watch.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`heading`,`help`]})}disconnectedCallback(){super.disconnectedCallback(),this.watch.disconnect()}render(){let e=new Intl.NumberFormat(N(this));return y`<ol part="list" aria-label=${this.label||S}>
      ${[...this.querySelectorAll(`dz-step`)].map((t,n)=>{let r=n+1<this.current,i=n+1===this.current,a=t.getAttribute(`help`);return y`<li class=${r?`done`:i?`now`:`next`} aria-current=${i?`step`:`false`}>
          <span class="rail"></span>
          <span class="mark" part="mark">${r?j(`check`):e.format(n+1)}</span>
          <span class="words"><span class="heading">${t.getAttribute(`heading`)}</span>${r?y`<span class="unseen">, ${P(this,`done`)}</span>`:S}${a?y`<span class="help">${a}</span>`:S}</span>
        </li>`})}
    </ol>`}static{this.styles=[O,s`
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
    `]}};ud([E({type:Number})],ef.prototype,`current`,void 0),ud([E()],ef.prototype,`label`,void 0),A(`dz-step`,dd),A(`dz-steps`,ef);var tf=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},nf=[`medium`,`small`,`large`],rf=class extends T{constructor(){super(...arguments),this.size=`medium`,this.label=``}render(){return y`<span class="spinner ${k(nf,this.size)}" role="status" part="spinner">
      <span class="unseen">${this.label||P(this,`loading`)}</span><svg viewBox="-20 -20 40 40" aria-hidden="true">${b`<path d="M0 -15A15 15 0 0 1 15 0" /><path class="far" d="M0 15A15 15 0 0 1 -15 0" />`}</svg>
    </span>`}static{this.styles=[O,s`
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
    `]}};tf([E()],rf.prototype,`size`,void 0),tf([E()],rf.prototype,`label`,void 0),A(`dz-spinner`,rf);var af=class extends es{render(){return this.drawCheck(`switch`,y`<span class="track"><span class="knob"></span></span>`)}static{this.styles=[O,H,ts,s`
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
    `]}};A(`dz-switch`,af);var of=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},sf=class extends T{constructor(){super(...arguments),this.value=``,this.disabled=!1}connectedCallback(){super.connectedCallback(),this.slot=`tab`,this.setAttribute(`role`,`tab`),this.id||=ni(`tab`)}updated(){this.disabled?this.setAttribute(`aria-disabled`,`true`):this.removeAttribute(`aria-disabled`)}render(){return y`<slot></slot>`}static{this.styles=[O,s`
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
    `]}};of([E({reflect:!0})],sf.prototype,`value`,void 0),of([E({type:Boolean,reflect:!0})],sf.prototype,`disabled`,void 0);var cf=class extends T{constructor(){super(...arguments),this.value=``}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`tabpanel`),this.id||=ni(`panel`)}render(){return y`<slot></slot>`}static{this.styles=[O,s`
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
    `]}};of([E({reflect:!0})],cf.prototype,`value`,void 0);var lf=class extends T{constructor(){super(...arguments),this.value=``,this.label=``,this.measure=new ResizeObserver(()=>this.move())}connectedCallback(){super.connectedCallback(),this.measure.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.measure.disconnect()}own(e){return[...this.children].filter(t=>t.localName===e)}get open(){let e=this.own(`dz-tab`);return e.find(e=>e.value===this.value)??e.find(e=>!e.disabled)}choose(e){e&&!e.disabled&&e!==this.open&&(this.value=e.value,this.dispatchEvent(new Event(`change`,{bubbles:!0})))}key(e){let t=this.own(`dz-tab`).filter(e=>!e.disabled),n=t[nc(e,t.indexOf(e.target.closest(`dz-tab`)),t.length,`row`,this)];n&&(e.preventDefault(),n.focus(),n.scrollIntoView({block:`nearest`,inline:`nearest`}),this.choose(n))}move(){cu(this.renderRoot.querySelector(`.mark`),this.open)}show(){let{open:e}=this,t=this.own(`dz-tab-panel`);for(let n of this.own(`dz-tab`)){let r=t.find(e=>e.value===n.value);n.setAttribute(`aria-selected`,String(n===e)),n.tabIndex=n===e?0:-1,this.measure.observe(n),r&&(n.setAttribute(`aria-controls`,r.id),r.setAttribute(`aria-labelledby`,n.id),r.hidden=n!==e)}this.move()}updated(){this.show()}render(){return y`
      <div class="row" part="row" role="tablist" aria-label=${this.label||S} @click=${e=>this.choose(e.target.closest(`dz-tab`))} @keydown=${this.key}>
        <slot name="tab" @slotchange=${this.show}></slot>
        <span class="mark" part="mark" hidden></span>
      </div>
      <slot @slotchange=${this.show}></slot>
    `}static{this.styles=[O,s`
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
    `]}};of([E()],lf.prototype,`value`,void 0),of([E()],lf.prototype,`label`,void 0),A(`dz-tab`,sf),A(`dz-tab-panel`,cf),A(`dz-tabs`,lf);var uf=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},df=class extends T{constructor(){super(...arguments),this.removable=!1}leave(){this.dispatchEvent(new Event(`remove`,{bubbles:!0,cancelable:!0}))&&(this.hidden=!0)}render(){return y`<span class="tag ${this.removable?`removable`:``}" part="tag">
      <slot name="start"></slot><slot></slot>
      ${this.removable?y`<button type="button" aria-label="${P(this,`remove`)} ${this.textContent?.trim()}" @click=${this.leave}>${j(`close`)}</button>`:S}
    </span>`}static{this.styles=[O,s`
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
    `]}};uf([E({type:Boolean})],df.prototype,`removable`,void 0),A(`dz-tag`,df);var ep=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},$=class extends V{constructor(){super(...arguments),this.value=``,this.placeholder=``,this.rows=3,this.maxlength=0,this.readonly=!1}formValue(){return this.value}startAgain(){this.value=this.getAttribute(`value`)??``}updated(e){super.updated(e),this.control?.style.setProperty(`--rows`,String(Math.max(1,this.rows||3))),this.grow()}grow(){let{control:e}=this;e&&!CSS.supports(`field-sizing`,`content`)&&(e.style.setProperty(`block-size`,`auto`),e.style.setProperty(`block-size`,`${e.scrollHeight/parseFloat(getComputedStyle(document.documentElement).fontSize)}rem`))}typed(e){this.value=e.target.value,this.answered(),this.tellForm(),this.grow()}render(){return y`
      ${this.drawLabel(`field`)}
      <div class="box medium ${this.wrong?`is-wrong`:``}" part="box">
        <textarea
          id="field"
          part="field"
          rows=${Math.max(1,this.rows||3)}
          .value=${z(this.value)}
          placeholder=${this.placeholder||S}
          maxlength=${this.maxlength||S}
          ?required=${this.required}
          ?disabled=${this.off}
          ?readonly=${this.readonly}
          aria-invalid=${this.wrong?`true`:S}
          aria-label=${this.spokenName}
          aria-describedby="note"
          @input=${this.typed}
          @change=${this.pass}
        ></textarea>
      </div>
      ${this.drawNote()}
    `}static{this.styles=[O,H,s`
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
    `]}};ep([E()],$.prototype,`value`,void 0),ep([E()],$.prototype,`placeholder`,void 0),ep([E({type:Number})],$.prototype,`rows`,void 0),ep([E({type:Number})],$.prototype,`maxlength`,void 0),ep([E({type:Boolean,reflect:!0})],$.prototype,`readonly`,void 0),A(`dz-textarea`,$);var tp=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},np=[`done`,`current`,`next`,`problem`],rp=class extends T{connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`list`)}render(){return y`<slot></slot>`}static{this.styles=[O,s`
      :host {
        display: block;
      }
    `]}},ip=class extends T{constructor(){super(...arguments),this.heading=``,this.text=``,this.time=``,this.status=`done`}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`listitem`)}drawMark(e){return e===`done`?y`<svg viewBox="0 0 16 16">${b`<path d="M4 8.4L7 11.2L12 5" />`}</svg>`:e===`problem`?y`<svg viewBox="0 0 16 16">${b`<path d="M8 4V8.6M8 11.6V11.7" />`}</svg>`:e===`next`?y`<span class="hollow"></span>`:y`<svg class="turning" viewBox="-20 -20 40 40">${b`<path d="M0 -13A13 13 0 0 1 13 0" /><path class="far" d="M0 13A13 13 0 0 1 -13 0" />`}</svg>`}render(){let e=k(np,this.status);return y`<div class="item ${e}" part="item">
      <span class="rail"></span>
      <span class="mark" part="mark" aria-hidden="true"><slot name="icon">${this.drawMark(e)}</slot></span>
      <div class="words">
        ${this.time?y`<span class="time" part="time">${this.time}</span>`:S}
        <span class="heading" part="heading"><span class="unseen">${P(this,e)}: </span>${this.heading}</span>
        ${this.text?y`<span class="text" part="text">${this.text}</span>`:S}
        <slot></slot>
      </div>
    </div>`}static{this.styles=[O,s`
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
    `]}};tp([E()],ip.prototype,`heading`,void 0),tp([E()],ip.prototype,`text`,void 0),tp([E()],ip.prototype,`time`,void 0),tp([E()],ip.prototype,`status`,void 0),A(`dz-timeline`,rp),A(`dz-timeline-item`,ip);var ap=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},op=da(class extends eo{constructor(e){if(super(e),e.type!==L.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=co(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=R(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=R(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=R(i[d],a[m]),ao(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=R(i[f],a[p]),ao(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=ap(o,p,m),u=ap(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=ao(e,i[d]);R(t,a[p]),c[p]=t}else c[p]=R(n,a[p]),ao(e,i[d],n),i[t]=null;p++}else lo(i[f]),f--}else lo(i[d]),d++;for(;p<=m;){let t=ao(e,c[m+1]);R(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&lo(e)}return this.ut=o,so(e,c),x}}),sp=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},cp=[`success`,`info`,`warning`,`error`],lp=0,up=class extends T{constructor(){super(...arguments),this.lang=``,this.list=[]}show(e){let t={...e,key:++lp,left:e.duration??(e.action?8e3:5e3),since:0,timer:0};this.list=[...this.list,t].slice(-4);let n=this;return n.matches(`:popover-open`)&&n.hidePopover(),n.showPopover(),this.run(t),()=>this.close(t)}connectedCallback(){super.connectedCallback(),this.setAttribute(`popover`,`manual`)}run(e){e.left&&(e.since=performance.now(),e.timer=window.setTimeout(()=>this.close(e),e.left))}rest(e){clearTimeout(e.timer),e.left&&=Math.max(1e3,e.left-(performance.now()-e.since))}async close(e){clearTimeout(e.timer);let t=this.renderRoot.querySelector(`[data-key="${e.key}"]`),n=ei(this,`normal`);t&&n&&await t.animate({opacity:0,scale:.94},{duration:n,easing:`ease-in`,fill:`forwards`}).finished.catch(()=>void 0),this.list=this.list.filter(t=>t!==e),await this.updateComplete,!this.list.length&&this.matches(`:popover-open`)&&this.hidePopover()}render(){return y`<div class="list" role="region" aria-label=${P(this,`notices`)}>
      ${op(this.list,e=>e.key,e=>{let t=k(cp,e.variant??`success`);return y`<div
            class="toast ${t}"
            data-key=${e.key}
            role=${t===`error`?`alert`:`status`}
            @pointerenter=${()=>this.rest(e)}
            @pointerleave=${()=>this.run(e)}
            @focusin=${()=>this.rest(e)}
            @focusout=${()=>this.run(e)}
          >
            <span class="bowl">${j(ii(t))}</span>
            <div class="body">
              <div class="words"><strong>${e.heading}</strong>${e.text?y`<span>${e.text}</span>`:S}</div>
              ${e.action?y`<button
                    type="button"
                    class="action"
                    @click=${()=>{e.action?.run(),this.close(e)}}
                  >${e.action.label}</button>`:S}
              <button type="button" class="close" aria-label=${P(this,`close`)} @click=${()=>this.close(e)}>${j(`close`)}</button>
            </div>
          </div>`})}
    </div>`}static{this.styles=[O,lr,ur,s`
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
    `]}};sp([E()],up.prototype,`lang`,void 0),sp([D()],up.prototype,`list`,void 0),A(`dz-toaster`,up);var dp=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},em=class extends T{constructor(){super(),this.text=``,this.timer=0,this.escape=e=>{e.key===`Escape`&&this.hide()},this.addEventListener(`pointerenter`,e=>{e.pointerType!==`touch`&&(this.timer=window.setTimeout(()=>this.show(),250))}),this.addEventListener(`pointerleave`,()=>this.hide()),this.addEventListener(`focusin`,()=>{this.querySelector(`:focus-visible`)&&this.show()}),this.addEventListener(`focusout`,()=>this.hide()),this.addEventListener(`pointerdown`,()=>this.hide())}disconnectedCallback(){super.disconnectedCallback(),this.hide()}get box(){return this.renderRoot.querySelector(`.box`)}show(){let{box:e}=this,t=this.firstElementChild;e&&t&&this.text&&!e.matches(`:popover-open`)&&(e.showPopover(),this.letGo=rc(t,e,!0,!0),document.addEventListener(`keydown`,this.escape,{capture:!0}))}hide(){clearTimeout(this.timer),this.letGo?.(),this.letGo=void 0,document.removeEventListener(`keydown`,this.escape,{capture:!0}),this.box?.matches(`:popover-open`)&&this.box.hidePopover()}tell(){this.firstElementChild?.setAttribute(`aria-description`,this.text)}updated(e){e.has(`text`)&&this.tell()}render(){return y`<slot @slotchange=${this.tell}></slot><span class="box" part="tooltip" popover="manual" aria-hidden="true">${this.text}</span>`}static{this.styles=[O,s`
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
    `]}};return dp([E()],em.prototype,`text`,void 0),A(`dz-tooltip`,em),e.DzAccordion=oi,e.DzAvatar=M,e.DzBadge=ta,e.DzBreadcrumb=ia,e.DzButton=I,e.DzCard=ua,e.DzCheckbox=rs,e.DzDialog=U,e.DzEmptyState=ds,e.DzFileDrop=G,e.DzInput=q,e.DzMenu=oc,e.DzMenuItem=ac,e.DzMessage=lc,e.DzNumber=rl,e.DzOption=td,e.DzOtp=J,e.DzPagination=cl,e.DzProgress=ul,e.DzRadio=eu,e.DzRadioGroup=tu,e.DzRating=iu,e.DzRing=Y,e.DzSegment=uu,e.DzSegmented=du,e.DzSelect=nd,e.DzSkeleton=ad,e.DzSlider=X,e.DzSpinner=rf,e.DzStatCard=Q,e.DzStep=dd,e.DzStepper=ld,e.DzSteps=ef,e.DzSwitch=af,e.DzTab=sf,e.DzTabPanel=cf,e.DzTabs=lf,e.DzTag=df,e.DzTextarea=$,e.DzTimeline=rp,e.DzTimelineItem=ip,e.DzToaster=up,e.DzTooltip=em,e.toast=function(e){let t=document.querySelector(`dz-toaster`);return t||(t=document.createElement(`dz-toaster`),document.body.append(t)),t.show(e)},e})({});