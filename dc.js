/* morphdom 2.7.8, MIT License, (c) Patrick Steele-Idem */
(function(global,factory){typeof exports==="object"&&typeof module!=="undefined"?module.exports=factory():typeof define==="function"&&define.amd?define(factory):(global=global||self,global.morphdom=factory())})(this,function(){"use strict";var DOCUMENT_FRAGMENT_NODE=11;function morphAttrs(fromNode,toNode){var toNodeAttrs=toNode.attributes;var attr;var attrName;var attrNamespaceURI;var attrValue;var fromValue;if(toNode.nodeType===DOCUMENT_FRAGMENT_NODE||fromNode.nodeType===DOCUMENT_FRAGMENT_NODE){return}for(var i=toNodeAttrs.length-1;i>=0;i--){attr=toNodeAttrs[i];attrName=attr.name;attrNamespaceURI=attr.namespaceURI;attrValue=attr.value;if(attrNamespaceURI){attrName=attr.localName||attrName;fromValue=fromNode.getAttributeNS(attrNamespaceURI,attrName);if(fromValue!==attrValue){if(attr.prefix==="xmlns"){attrName=attr.name}fromNode.setAttributeNS(attrNamespaceURI,attrName,attrValue)}}else{fromValue=fromNode.getAttribute(attrName);if(fromValue!==attrValue){fromNode.setAttribute(attrName,attrValue)}}}var fromNodeAttrs=fromNode.attributes;for(var d=fromNodeAttrs.length-1;d>=0;d--){attr=fromNodeAttrs[d];attrName=attr.name;attrNamespaceURI=attr.namespaceURI;if(attrNamespaceURI){attrName=attr.localName||attrName;if(!toNode.hasAttributeNS(attrNamespaceURI,attrName)){fromNode.removeAttributeNS(attrNamespaceURI,attrName)}}else{if(!toNode.hasAttribute(attrName)){fromNode.removeAttribute(attrName)}}}}var range;var NS_XHTML="http://www.w3.org/1999/xhtml";var doc=typeof document==="undefined"?undefined:document;var HAS_TEMPLATE_SUPPORT=!!doc&&"content"in doc.createElement("template");var HAS_RANGE_SUPPORT=!!doc&&doc.createRange&&"createContextualFragment"in doc.createRange();function createFragmentFromTemplate(str){var template=doc.createElement("template");template.innerHTML=str;return template.content.childNodes[0]}function createFragmentFromRange(str){if(!range){range=doc.createRange();range.selectNode(doc.body)}var fragment=range.createContextualFragment(str);return fragment.childNodes[0]}function createFragmentFromWrap(str){var fragment=doc.createElement("body");fragment.innerHTML=str;return fragment.childNodes[0]}function toElement(str){str=str.trim();if(HAS_TEMPLATE_SUPPORT){return createFragmentFromTemplate(str)}else if(HAS_RANGE_SUPPORT){return createFragmentFromRange(str)}return createFragmentFromWrap(str)}function compareNodeNames(fromEl,toEl){var fromNodeName=fromEl.nodeName;var toNodeName=toEl.nodeName;var fromCodeStart,toCodeStart;if(fromNodeName===toNodeName){return true}fromCodeStart=fromNodeName.charCodeAt(0);toCodeStart=toNodeName.charCodeAt(0);if(fromCodeStart<=90&&toCodeStart>=97){return fromNodeName===toNodeName.toUpperCase()}else if(toCodeStart<=90&&fromCodeStart>=97){return toNodeName===fromNodeName.toUpperCase()}else{return false}}function createElementNS(name,namespaceURI){return!namespaceURI||namespaceURI===NS_XHTML?doc.createElement(name):doc.createElementNS(namespaceURI,name)}function moveChildren(fromEl,toEl){var curChild=fromEl.firstChild;while(curChild){var nextChild=curChild.nextSibling;toEl.appendChild(curChild);curChild=nextChild}return toEl}function syncBooleanAttrProp(fromEl,toEl,name){if(fromEl[name]!==toEl[name]){fromEl[name]=toEl[name];if(fromEl[name]){fromEl.setAttribute(name,"")}else{fromEl.removeAttribute(name)}}}var specialElHandlers={OPTION:function(fromEl,toEl){var parentNode=fromEl.parentNode;if(parentNode){var parentName=parentNode.nodeName.toUpperCase();if(parentName==="OPTGROUP"){parentNode=parentNode.parentNode;parentName=parentNode&&parentNode.nodeName.toUpperCase()}if(parentName==="SELECT"&&!parentNode.hasAttribute("multiple")){if(fromEl.hasAttribute("selected")&&!toEl.selected){fromEl.setAttribute("selected","selected");fromEl.removeAttribute("selected")}parentNode.selectedIndex=-1}}syncBooleanAttrProp(fromEl,toEl,"selected")},INPUT:function(fromEl,toEl){syncBooleanAttrProp(fromEl,toEl,"checked");syncBooleanAttrProp(fromEl,toEl,"disabled");if(fromEl.value!==toEl.value){fromEl.value=toEl.value}if(!toEl.hasAttribute("value")){fromEl.removeAttribute("value")}},TEXTAREA:function(fromEl,toEl){var newValue=toEl.value;if(fromEl.value!==newValue){fromEl.value=newValue}var firstChild=fromEl.firstChild;if(firstChild){var oldValue=firstChild.nodeValue;if(oldValue==newValue||!newValue&&oldValue==fromEl.placeholder){return}firstChild.nodeValue=newValue}},SELECT:function(fromEl,toEl){if(!toEl.hasAttribute("multiple")){var selectedIndex=-1;var i=0;var curChild=fromEl.firstChild;var optgroup;var nodeName;while(curChild){nodeName=curChild.nodeName&&curChild.nodeName.toUpperCase();if(nodeName==="OPTGROUP"){optgroup=curChild;curChild=optgroup.firstChild;if(!curChild){curChild=optgroup.nextSibling;optgroup=null}}else{if(nodeName==="OPTION"){if(curChild.hasAttribute("selected")){selectedIndex=i;break}i++}curChild=curChild.nextSibling;if(!curChild&&optgroup){curChild=optgroup.nextSibling;optgroup=null}}}fromEl.selectedIndex=selectedIndex}}};var ELEMENT_NODE=1;var DOCUMENT_FRAGMENT_NODE$1=11;var TEXT_NODE=3;var COMMENT_NODE=8;function noop(){}function defaultGetNodeKey(node){if(node){return node.getAttribute&&node.getAttribute("id")||node.id}}function morphdomFactory(morphAttrs){return function morphdom(fromNode,toNode,options){if(!options){options={}}if(typeof toNode==="string"){if(fromNode.nodeName==="#document"||fromNode.nodeName==="HTML"){var toNodeHtml=toNode;toNode=doc.createElement("html");toNode.innerHTML=toNodeHtml}else if(fromNode.nodeName==="BODY"){var toNodeBody=toNode;toNode=doc.createElement("html");toNode.innerHTML=toNodeBody;var bodyElement=toNode.querySelector("body");if(bodyElement){toNode=bodyElement}}else{toNode=toElement(toNode)}}else if(toNode.nodeType===DOCUMENT_FRAGMENT_NODE$1){toNode=toNode.firstElementChild}var getNodeKey=options.getNodeKey||defaultGetNodeKey;var onBeforeNodeAdded=options.onBeforeNodeAdded||noop;var onNodeAdded=options.onNodeAdded||noop;var onBeforeElUpdated=options.onBeforeElUpdated||noop;var onElUpdated=options.onElUpdated||noop;var onBeforeNodeDiscarded=options.onBeforeNodeDiscarded||noop;var onNodeDiscarded=options.onNodeDiscarded||noop;var onBeforeElChildrenUpdated=options.onBeforeElChildrenUpdated||noop;var skipFromChildren=options.skipFromChildren||noop;var addChild=options.addChild||function(parent,child){return parent.appendChild(child)};var childrenOnly=options.childrenOnly===true;var fromNodesLookup=Object.create(null);var keyedRemovalList=[];function addKeyedRemoval(key){keyedRemovalList.push(key)}function walkDiscardedChildNodes(node,skipKeyedNodes){if(node.nodeType===ELEMENT_NODE){var curChild=node.firstChild;while(curChild){var key=undefined;if(skipKeyedNodes&&(key=getNodeKey(curChild))){addKeyedRemoval(key)}else{onNodeDiscarded(curChild);if(curChild.firstChild){walkDiscardedChildNodes(curChild,skipKeyedNodes)}}curChild=curChild.nextSibling}}}function removeNode(node,parentNode,skipKeyedNodes){if(onBeforeNodeDiscarded(node)===false){return}if(parentNode){parentNode.removeChild(node)}onNodeDiscarded(node);walkDiscardedChildNodes(node,skipKeyedNodes)}function indexTree(node){if(node.nodeType===ELEMENT_NODE||node.nodeType===DOCUMENT_FRAGMENT_NODE$1){var curChild=node.firstChild;while(curChild){var key=getNodeKey(curChild);if(key){fromNodesLookup[key]=curChild}indexTree(curChild);curChild=curChild.nextSibling}}}indexTree(fromNode);function handleNodeAdded(el){onNodeAdded(el);var curChild=el.firstChild;while(curChild){var nextSibling=curChild.nextSibling;var key=getNodeKey(curChild);if(key){var unmatchedFromEl=fromNodesLookup[key];if(unmatchedFromEl&&compareNodeNames(curChild,unmatchedFromEl)){curChild.parentNode.replaceChild(unmatchedFromEl,curChild);morphEl(unmatchedFromEl,curChild)}else{handleNodeAdded(curChild)}}else{handleNodeAdded(curChild)}curChild=nextSibling}}function cleanupFromEl(fromEl,curFromNodeChild,curFromNodeKey){while(curFromNodeChild){var fromNextSibling=curFromNodeChild.nextSibling;if(curFromNodeKey=getNodeKey(curFromNodeChild)){addKeyedRemoval(curFromNodeKey)}else{removeNode(curFromNodeChild,fromEl,true)}curFromNodeChild=fromNextSibling}}function morphEl(fromEl,toEl,childrenOnly){var toElKey=getNodeKey(toEl);if(toElKey){delete fromNodesLookup[toElKey]}if(!childrenOnly){var beforeUpdateResult=onBeforeElUpdated(fromEl,toEl);if(beforeUpdateResult===false){return}else if(beforeUpdateResult instanceof HTMLElement){fromEl=beforeUpdateResult;indexTree(fromEl)}morphAttrs(fromEl,toEl);onElUpdated(fromEl);if(onBeforeElChildrenUpdated(fromEl,toEl)===false){return}}if(fromEl.nodeName!=="TEXTAREA"){morphChildren(fromEl,toEl)}else{specialElHandlers.TEXTAREA(fromEl,toEl)}}function morphChildren(fromEl,toEl){var skipFrom=skipFromChildren(fromEl,toEl);var curToNodeChild=toEl.firstChild;var curFromNodeChild=fromEl.firstChild;var curToNodeKey;var curFromNodeKey;var fromNextSibling;var toNextSibling;var matchingFromEl;outer:while(curToNodeChild){toNextSibling=curToNodeChild.nextSibling;curToNodeKey=getNodeKey(curToNodeChild);while(!skipFrom&&curFromNodeChild){fromNextSibling=curFromNodeChild.nextSibling;if(curToNodeChild.isSameNode&&curToNodeChild.isSameNode(curFromNodeChild)){curToNodeChild=toNextSibling;curFromNodeChild=fromNextSibling;continue outer}curFromNodeKey=getNodeKey(curFromNodeChild);var curFromNodeType=curFromNodeChild.nodeType;var isCompatible=undefined;if(curFromNodeType===curToNodeChild.nodeType){if(curFromNodeType===ELEMENT_NODE){if(curToNodeKey){if(curToNodeKey!==curFromNodeKey){if(matchingFromEl=fromNodesLookup[curToNodeKey]){if(fromNextSibling===matchingFromEl){isCompatible=false}else{fromEl.insertBefore(matchingFromEl,curFromNodeChild);if(curFromNodeKey){addKeyedRemoval(curFromNodeKey)}else{removeNode(curFromNodeChild,fromEl,true)}curFromNodeChild=matchingFromEl;curFromNodeKey=getNodeKey(curFromNodeChild)}}else{isCompatible=false}}}else if(curFromNodeKey){isCompatible=false}isCompatible=isCompatible!==false&&compareNodeNames(curFromNodeChild,curToNodeChild);if(isCompatible){morphEl(curFromNodeChild,curToNodeChild)}}else if(curFromNodeType===TEXT_NODE||curFromNodeType==COMMENT_NODE){isCompatible=true;if(curFromNodeChild.nodeValue!==curToNodeChild.nodeValue){curFromNodeChild.nodeValue=curToNodeChild.nodeValue}}}if(isCompatible){curToNodeChild=toNextSibling;curFromNodeChild=fromNextSibling;continue outer}if(curFromNodeKey){addKeyedRemoval(curFromNodeKey)}else{removeNode(curFromNodeChild,fromEl,true)}curFromNodeChild=fromNextSibling}if(curToNodeKey&&(matchingFromEl=fromNodesLookup[curToNodeKey])&&compareNodeNames(matchingFromEl,curToNodeChild)){if(!skipFrom){addChild(fromEl,matchingFromEl)}morphEl(matchingFromEl,curToNodeChild)}else{var onBeforeNodeAddedResult=onBeforeNodeAdded(curToNodeChild);if(onBeforeNodeAddedResult!==false){if(onBeforeNodeAddedResult){curToNodeChild=onBeforeNodeAddedResult}if(curToNodeChild.actualize){curToNodeChild=curToNodeChild.actualize(fromEl.ownerDocument||doc)}addChild(fromEl,curToNodeChild);handleNodeAdded(curToNodeChild)}}curToNodeChild=toNextSibling;curFromNodeChild=fromNextSibling}cleanupFromEl(fromEl,curFromNodeChild,curFromNodeKey);var specialElHandler=specialElHandlers[fromEl.nodeName];if(specialElHandler){specialElHandler(fromEl,toEl)}}var morphedNode=fromNode;var morphedNodeType=morphedNode.nodeType;var toNodeType=toNode.nodeType;if(!childrenOnly){if(morphedNodeType===ELEMENT_NODE){if(toNodeType===ELEMENT_NODE){if(!compareNodeNames(fromNode,toNode)){onNodeDiscarded(fromNode);morphedNode=moveChildren(fromNode,createElementNS(toNode.nodeName,toNode.namespaceURI))}}else{morphedNode=toNode}}else if(morphedNodeType===TEXT_NODE||morphedNodeType===COMMENT_NODE){if(toNodeType===morphedNodeType){if(morphedNode.nodeValue!==toNode.nodeValue){morphedNode.nodeValue=toNode.nodeValue}return morphedNode}else{morphedNode=toNode}}}if(morphedNode===toNode){onNodeDiscarded(fromNode)}else{if(toNode.isSameNode&&toNode.isSameNode(morphedNode)){return}morphEl(morphedNode,toNode,childrenOnly);if(keyedRemovalList){for(var i=0,len=keyedRemovalList.length;i<len;i++){var elToRemove=fromNodesLookup[keyedRemovalList[i]];if(elToRemove){removeNode(elToRemove,elToRemove.parentNode,false)}}}}if(!childrenOnly&&morphedNode!==fromNode&&fromNode.parentNode){if(morphedNode.actualize){morphedNode=morphedNode.actualize(fromNode.ownerDocument||doc)}fromNode.parentNode.replaceChild(morphedNode,fromNode)}return morphedNode}}var morphdom=morphdomFactory(morphAttrs);return morphdom});
/* Study app engine: runs the app's page template (sc-if, sc-for, {{ holes }}, onX handlers) and its
   Component logic in a normal browser, outside Claude. Each change of state draws the template to HTML
   and morphdom updates only what changed, so focus, typed text and scroll positions are kept. */
(function () {
  'use strict';
  var EVENTS = { onclick: 'click', oninput: 'input', onchange: 'change', onkeydown: 'keydown', onfocus: 'focus', onblur: 'blur' };
  var DOM_EVENT = { click: 'click', input: 'input', change: 'change', keydown: 'keydown', focus: 'focusin', blur: 'focusout' };
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var VOID = { area: 1, base: 1, br: 1, col: 1, embed: 1, hr: 1, img: 1, input: 1, link: 1, meta: 1, source: 1, track: 1, wbr: 1 };
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function escText(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function escAttr(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function show(v) { return v == null ? '' : typeof v === 'number' && !isFinite(v) ? '' : v; }

  // ---- compile: the template becomes a tree of small functions that write HTML ----
  function lookup(path) {
    if (path === 'true') return function () { return true; };
    if (path === 'false') return function () { return false; };
    if (/^-?\d+(\.\d+)?$/.test(path)) { var n = Number(path); return function () { return n; }; }
    var parts = path.split('.');
    return function (sc) {
      var v, head = parts[0];
      for (var s = sc; s; s = s.up) if (s.name === head) { v = s.val; break; }
      if (!s) v = sc.root[head];
      for (var i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
      return v;
    };
  }
  function pieces(text) { // static text and holes, in order
    var out = [], last = 0, m;
    HOLE.lastIndex = 0;
    while ((m = HOLE.exec(text))) { if (m.index > last) out.push(text.slice(last, m.index)); out.push(lookup(m[1])); last = HOLE.lastIndex; }
    if (last < text.length) out.push(text.slice(last));
    return out;
  }
  function only(text) { HOLE.lastIndex = 0; var m = HOLE.exec(text); return m && m[0].length === text.trim().length ? lookup(m[1]) : null; }

  var BARE = { ol: 1, ul: 1, dl: 1, table: 1, thead: 1, tbody: 1, tfoot: 1, tr: 1, select: 1, optgroup: 1, colgroup: 1 };
  function compileChildren(node, inSvg, bare) {
    var fns = [];
    bare = bare || !!(node.localName && BARE[node.localName]);
    for (var c = node.firstChild; c; c = c.nextSibling) { var f = compile(c, inSvg, bare); if (f) fns.push(f); }
    return function (sc, out, H) { for (var i = 0; i < fns.length; i++) fns[i](sc, out, H); };
  }
  function compile(node, inSvg, bare) {
    if (node.nodeType === 3) {
      var p = pieces(node.data);
      if (p.length === 1 && typeof p[0] === 'string') { var t = escText(p[0]); return function (sc, out) { out.push(t); }; }
      return function (sc, out) { for (var i = 0; i < p.length; i++) out.push(typeof p[i] === 'string' ? escText(p[i]) : escText(show(p[i](sc)))); };
    }
    if (node.nodeType !== 1) return null;
    var tag = node.localName, svg = inSvg || node.namespaceURI === SVG_NS;
    if (tag === 'sc-if') {
      var cond = only(node.getAttribute('value') || '') || function () { return false; }, kids = compileChildren(node, svg, bare);
      if (svg || bare) return function (sc, out, H) { if (cond(sc)) kids(sc, out, H); };
      return function (sc, out, H) { out.push('<dc-if>'); if (cond(sc)) kids(sc, out, H); out.push('</dc-if>'); };
    }
    if (tag === 'sc-for') {
      var list = only(node.getAttribute('list') || '') || function () { return []; }, as = node.getAttribute('as') || 'item', body = compileChildren(node, svg, bare);
      var loop = function (sc, out, H) {
        var L = list(sc);
        if (!L || !L.length) return;
        for (var i = 0; i < L.length; i++) body({ name: as, val: L[i], up: { name: '$index', val: i, up: sc }, root: sc.root }, out, H);
      };
      if (svg || bare) return loop;
      return function (sc, out, H) { out.push('<dc-for>'); loop(sc, out, H); out.push('</dc-for>'); };
    }
    var name = svg ? (node.tagName.indexOf(':') < 0 ? node.tagName : node.localName) : tag;
    if (!svg) name = tag;
    var attrs = [], bound = false;
    for (var i = 0; i < node.attributes.length; i++) {
      var a = node.attributes[i], an = a.name, low = an.toLowerCase();
      if (low.indexOf('hint-') === 0) continue;
      if (EVENTS[low]) { var fn = only(a.value); if (fn) attrs.push({ ev: EVENTS[low], fn: fn }); continue; }
      if (low === 'value' && (tag === 'textarea')) { var tv = only(a.value) || (function (s) { return function () { return s; }; })(a.value); attrs.push({ text: tv }); bound = true; continue; }
      if (low === 'value' && tag === 'input') bound = true;
      var pv = pieces(a.value);
      attrs.push({ name: an, p: pv });
    }
    if (bound) attrs.push({ name: 'data-dc-v', p: ['1'] });
    var kidsFn = compileChildren(node, svg && tag !== 'foreignobject');
    var isVoid = !svg && VOID[tag];
    return function (sc, out, H) {
      out.push('<' + name);
      var text = null;
      for (var k = 0; k < attrs.length; k++) {
        var at = attrs[k];
        if (at.ev) { var f = at.fn(sc); if (typeof f === 'function') { H.push(f); out.push(' data-dc-' + at.ev + '="' + (H.length - 1) + '"'); } continue; }
        if (at.text) { text = show(at.text(sc)); continue; }
        var s = '';
        for (var j = 0; j < at.p.length; j++) s += typeof at.p[j] === 'string' ? at.p[j] : show(at.p[j](sc));
        out.push(' ' + at.name + '="' + escAttr(s) + '"');
      }
      out.push('>');
      if (isVoid) return;
      if (text !== null) out.push(escText(text)); else kidsFn(sc, out, H);
      out.push('</' + name + '>');
    };
  }

  // ---- the base class the app's logic extends ----
  function DCLogic() {}
  DCLogic.prototype.setState = function (patch, done) {
    if (typeof patch === 'function') patch = patch(this.state);
    if (patch) Object.assign(this.state, patch);
    if (this.__dc) this.__dc.schedule(done);
  };
  DCLogic.prototype.forceUpdate = function (done) { if (this.__dc) this.__dc.schedule(done); };
  window.DCLogic = DCLogic;

  function syncAttrs(from, to) {
    var i, a;
    for (i = to.attributes.length - 1; i >= 0; i--) { a = to.attributes[i]; if (a.name !== 'value' && from.getAttribute(a.name) !== a.value) from.setAttribute(a.name, a.value); }
    for (i = from.attributes.length - 1; i >= 0; i--) { a = from.attributes[i]; if (a.name !== 'value' && !to.hasAttribute(a.name)) from.removeAttribute(a.name); }
  }

  function mount(Comp, root, tplEl) {
    var tpl = compileChildren(tplEl.content, false);
    var comp = new Comp();
    var H = [], pending = false, waiting = [], rendering = false, first = true;
    var api = {
      schedule: function (done) {
        if (typeof done === 'function') waiting.push(done);
        if (pending) return;
        pending = true;
        Promise.resolve().then(draw);
      }
    };
    comp.__dc = api;
    function draw() {
      pending = false;
      if (rendering) { api.schedule(); return; }
      rendering = true;
      var cbs = waiting; waiting = [];
      try {
        var vals = comp.renderVals(), out = [], H2 = [];
        tpl({ root: vals, up: null }, out, H2);
        H = H2;
        window.morphdom(root, '<div id="' + root.id + '">' + out.join('') + '</div>', {
          onBeforeElUpdated: function (from, to) {
            if (from.isEqualNode(to)) return false;
            var tn = from.nodeName;
            if ((tn === 'INPUT' || tn === 'TEXTAREA') && !to.hasAttribute('data-dc-v')) { syncAttrs(from, to); return false; }
            return true;
          }
        });
      } catch (e) {
        if (window.console) console.error(e);
      }
      rendering = false;
      try {
        if (first) { first = false; if (comp.componentDidMount) comp.componentDidMount(); }
        if (comp.componentDidUpdate) comp.componentDidUpdate();
      } catch (e) { if (window.console) console.error(e); }
      for (var i = 0; i < cbs.length; i++) { try { cbs[i](); } catch (e) { if (window.console) console.error(e); } }
    }
    Object.keys(DOM_EVENT).forEach(function (ev) {
      root.addEventListener(DOM_EVENT[ev], function (e) {
        var attr = 'data-dc-' + ev;
        for (var el = e.target; el && el !== root; el = el.parentNode) {
          if (el.nodeType === 1 && el.hasAttribute(attr)) {
            var h = H[+el.getAttribute(attr)];
            if (typeof h === 'function') { try { h(e); } catch (err) { if (window.console) console.error(err); } }
            if (e.cancelBubble) break;
          }
        }
      });
    });
    draw();
    return comp;
  }
  window.DC = { mount: mount, compile: compileChildren };
})();
