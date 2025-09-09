import { effectScope as bn, ref as En, shallowRef as Tn, computed as ke, watch as Nt, isRef as Nn, defineComponent as xt, getCurrentInstance as we, h as Oo, Fragment as ko, inject as yn, onMounted as Pn, onUnmounted as Cn, createVNode as Sn, Text as Dn } from "vue";
/*!
  * shared v10.0.8
  * (c) 2025 kazuya kawaguchi
  * Released under the MIT License.
  */
function de(e, t) {
  typeof console < "u" && (console.warn("[intlify] " + e), t && console.warn(t.stack));
}
const Kt = {};
function xo(e) {
  Kt[e] || (Kt[e] = !0, de(e));
}
const se = typeof window < "u";
let ee, Ee;
if (process.env.NODE_ENV !== "production") {
  const e = se && window.performance;
  e && e.mark && e.measure && e.clearMarks && // @ts-ignore browser compat
  e.clearMeasures && (ee = (t) => {
    e.mark(t);
  }, Ee = (t, o, n) => {
    e.measure(t, o, n), e.clearMarks(o), e.clearMarks(n);
  });
}
const In = /\{([0-9a-zA-Z]+)\}/g;
function Ke(e, ...t) {
  return t.length === 1 && k(t[0]) && (t = t[0]), (!t || !t.hasOwnProperty) && (t = {}), e.replace(In, (o, n) => t.hasOwnProperty(n) ? t[n] : "");
}
const ie = (e, t = !1) => t ? Symbol.for(e) : Symbol(e), Rn = (e, t, o) => vn({ l: e, k: t, s: o }), vn = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), Q = (e) => typeof e == "number" && isFinite(e), Mn = (e) => wt(e) === "[object Date]", De = (e) => wt(e) === "[object RegExp]", Xe = (e) => F(e) && Object.keys(e).length === 0, Y = Object.assign, Fn = Object.create, B = (e = null) => Fn(e);
let Xt;
const be = () => Xt || (Xt = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : B());
function Jt(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function Zt(e) {
  return e.replace(/&(?![a-zA-Z0-9#]{2,6};)/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function On(e) {
  return e = e.replace(/(\w+)\s*=\s*"([^"]*)"/g, (n, r, s) => `${r}="${Zt(s)}"`), e = e.replace(/(\w+)\s*=\s*'([^']*)'/g, (n, r, s) => `${r}='${Zt(s)}'`), /\s*on\w+\s*=\s*["']?[^"'>]+["']?/gi.test(e) && (process.env.NODE_ENV !== "production" && de("Potentially dangerous event handlers detected in translation. Consider removing onclick, onerror, etc. from your translation messages."), e = e.replace(/(\s+)(on)(\w+\s*=)/gi, "$1&#111;n$3")), [
    // In href, src, action, formaction attributes
    /(\s+(?:href|src|action|formaction)\s*=\s*["']?)\s*javascript:/gi,
    // In style attributes within url()
    /(style\s*=\s*["'][^"']*url\s*\(\s*)javascript:/gi
  ].forEach((n) => {
    e = e.replace(n, "$1javascript&#58;");
  }), e;
}
const kn = Object.prototype.hasOwnProperty;
function re(e, t) {
  return kn.call(e, t);
}
const q = Array.isArray, U = (e) => typeof e == "function", y = (e) => typeof e == "string", x = (e) => typeof e == "boolean", k = (e) => e !== null && typeof e == "object", xn = (e) => k(e) && U(e.then) && U(e.catch), wo = Object.prototype.toString, wt = (e) => wo.call(e), F = (e) => wt(e) === "[object Object]", wn = (e) => e == null ? "" : q(e) || F(e) && e.toString === wo ? JSON.stringify(e, null, 2) : String(e);
function At(e, t = "") {
  return e.reduce((o, n, r) => r === 0 ? o + n : o + t + n, "");
}
const eo = 2;
function An(e, t = 0, o = e.length) {
  const n = e.split(/\r?\n/);
  let r = 0;
  const s = [];
  for (let a = 0; a < n.length; a++)
    if (r += n[a].length + 1, r >= t) {
      for (let c = a - eo; c <= a + eo || o > r; c++) {
        if (c < 0 || c >= n.length)
          continue;
        const u = c + 1;
        s.push(`${u}${" ".repeat(3 - String(u).length)}|  ${n[c]}`);
        const f = n[c].length;
        if (c === a) {
          const N = t - (r - f) + 1, T = Math.max(1, o > r ? f - N : o - t);
          s.push("   |  " + " ".repeat(N) + "^".repeat(T));
        } else if (c > a) {
          if (o > r) {
            const N = Math.max(Math.min(o - r, f), 1);
            s.push("   |  " + "^".repeat(N));
          }
          r += f + 1;
        }
      }
      break;
    }
  return s.join(`
`);
}
function Lt() {
  const e = /* @__PURE__ */ new Map();
  return {
    events: e,
    on(o, n) {
      const r = e.get(o);
      r && r.push(n) || e.set(o, [n]);
    },
    off(o, n) {
      const r = e.get(o);
      r && r.splice(r.indexOf(n) >>> 0, 1);
    },
    emit(o, n) {
      (e.get(o) || []).slice().map((r) => r(n)), (e.get("*") || []).slice().map((r) => r(o, n));
    }
  };
}
const Ge = (e) => !k(e) || q(e);
function He(e, t) {
  if (Ge(e) || Ge(t))
    throw new Error("Invalid value");
  const o = [{ src: e, des: t }];
  for (; o.length; ) {
    const { src: n, des: r } = o.pop();
    Object.keys(n).forEach((s) => {
      s !== "__proto__" && (k(n[s]) && !k(r[s]) && (r[s] = Array.isArray(n[s]) ? [] : B()), Ge(r[s]) || Ge(n[s]) ? r[s] = n[s] : o.push({ src: n[s], des: r[s] }));
    });
  }
}
/*!
  * message-compiler v10.0.8
  * (c) 2025 kazuya kawaguchi
  * Released under the MIT License.
  */
function Ln(e, t, o) {
  return { line: e, column: t, offset: o };
}
function yt(e, t, o) {
  return { start: e, end: t };
}
const M = {
  // tokenizer error codes
  EXPECTED_TOKEN: 1,
  INVALID_TOKEN_IN_PLACEHOLDER: 2,
  UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER: 3,
  UNKNOWN_ESCAPE_SEQUENCE: 4,
  INVALID_UNICODE_ESCAPE_SEQUENCE: 5,
  UNBALANCED_CLOSING_BRACE: 6,
  UNTERMINATED_CLOSING_BRACE: 7,
  EMPTY_PLACEHOLDER: 8,
  NOT_ALLOW_NEST_PLACEHOLDER: 9,
  INVALID_LINKED_FORMAT: 10,
  // parser error codes
  MUST_HAVE_MESSAGES_IN_PLURAL: 11,
  UNEXPECTED_EMPTY_LINKED_MODIFIER: 12,
  UNEXPECTED_EMPTY_LINKED_KEY: 13,
  UNEXPECTED_LEXICAL_ANALYSIS: 14,
  // generator error codes
  UNHANDLED_CODEGEN_NODE_TYPE: 15,
  // minifier error codes
  UNHANDLED_MINIFIER_NODE_TYPE: 16
}, Bn = 17, Wn = {
  // tokenizer error messages
  [M.EXPECTED_TOKEN]: "Expected token: '{0}'",
  [M.INVALID_TOKEN_IN_PLACEHOLDER]: "Invalid token in placeholder: '{0}'",
  [M.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER]: "Unterminated single quote in placeholder",
  [M.UNKNOWN_ESCAPE_SEQUENCE]: "Unknown escape sequence: \\{0}",
  [M.INVALID_UNICODE_ESCAPE_SEQUENCE]: "Invalid unicode escape sequence: {0}",
  [M.UNBALANCED_CLOSING_BRACE]: "Unbalanced closing brace",
  [M.UNTERMINATED_CLOSING_BRACE]: "Unterminated closing brace",
  [M.EMPTY_PLACEHOLDER]: "Empty placeholder",
  [M.NOT_ALLOW_NEST_PLACEHOLDER]: "Not allowed nest placeholder",
  [M.INVALID_LINKED_FORMAT]: "Invalid linked format",
  // parser error messages
  [M.MUST_HAVE_MESSAGES_IN_PLURAL]: "Plural must have messages",
  [M.UNEXPECTED_EMPTY_LINKED_MODIFIER]: "Unexpected empty linked modifier",
  [M.UNEXPECTED_EMPTY_LINKED_KEY]: "Unexpected empty linked key",
  [M.UNEXPECTED_LEXICAL_ANALYSIS]: "Unexpected lexical analysis in token: '{0}'",
  // generator error messages
  [M.UNHANDLED_CODEGEN_NODE_TYPE]: "unhandled codegen node type: '{0}'",
  // minimizer error messages
  [M.UNHANDLED_MINIFIER_NODE_TYPE]: "unhandled mimifier node type: '{0}'"
};
function Re(e, t, o = {}) {
  const { domain: n, messages: r, args: s } = o, a = process.env.NODE_ENV !== "production" ? Ke((r || Wn)[e] || "", ...s || []) : e, c = new SyntaxError(String(a));
  return c.code = e, t && (c.location = t), c.domain = n, c;
}
function Un(e) {
  throw e;
}
const qn = /<\/?[\w\s="/.':;#-\/]+>/, Vn = (e) => qn.test(e), le = " ", jn = "\r", X = `
`, Gn = "\u2028", zn = "\u2029";
function Qn(e) {
  const t = e;
  let o = 0, n = 1, r = 1, s = 0;
  const a = ($) => t[$] === jn && t[$ + 1] === X, c = ($) => t[$] === X, u = ($) => t[$] === zn, f = ($) => t[$] === Gn, N = ($) => a($) || c($) || u($) || f($), T = () => o, _ = () => n, D = () => r, v = () => s, S = ($) => a($) || u($) || f($) ? X : t[$], I = () => S(o), d = () => S(o + s);
  function p() {
    return s = 0, N(o) && (n++, r = 0), a(o) && o++, o++, r++, t[o];
  }
  function E() {
    return a(o + s) && s++, s++, t[o + s];
  }
  function g() {
    o = 0, n = 1, r = 1, s = 0;
  }
  function P($ = 0) {
    s = $;
  }
  function C() {
    const $ = o + s;
    for (; $ !== o; )
      p();
    s = 0;
  }
  return {
    index: T,
    line: _,
    column: D,
    peekOffset: v,
    charAt: S,
    currentChar: I,
    currentPeek: d,
    next: p,
    peek: E,
    reset: g,
    resetPeek: P,
    skipToPeek: C
  };
}
const me = void 0, Hn = ".", to = "'", Yn = "tokenizer";
function Kn(e, t = {}) {
  const o = t.location !== !1, n = Qn(e), r = () => n.index(), s = () => Ln(n.line(), n.column(), n.index()), a = s(), c = r(), u = {
    currentType: 13,
    offset: c,
    startLoc: a,
    endLoc: a,
    lastType: 13,
    lastOffset: c,
    lastStartLoc: a,
    lastEndLoc: a,
    braceNest: 0,
    inLinked: !1,
    text: ""
  }, f = () => u, { onError: N } = t;
  function T(i, l, h, ...R) {
    const j = f();
    if (l.column += h, l.offset += h, N) {
      const G = o ? yt(j.startLoc, l) : null, w = Re(i, G, {
        domain: Yn,
        args: R
      });
      N(w);
    }
  }
  function _(i, l, h) {
    i.endLoc = s(), i.currentType = l;
    const R = { type: l };
    return o && (R.loc = yt(i.startLoc, i.endLoc)), h != null && (R.value = h), R;
  }
  const D = (i) => _(
    i,
    13
    /* TokenTypes.EOF */
  );
  function v(i, l) {
    return i.currentChar() === l ? (i.next(), l) : (T(M.EXPECTED_TOKEN, s(), 0, l), "");
  }
  function S(i) {
    let l = "";
    for (; i.currentPeek() === le || i.currentPeek() === X; )
      l += i.currentPeek(), i.peek();
    return l;
  }
  function I(i) {
    const l = S(i);
    return i.skipToPeek(), l;
  }
  function d(i) {
    if (i === me)
      return !1;
    const l = i.charCodeAt(0);
    return l >= 97 && l <= 122 || // a-z
    l >= 65 && l <= 90 || // A-Z
    l === 95;
  }
  function p(i) {
    if (i === me)
      return !1;
    const l = i.charCodeAt(0);
    return l >= 48 && l <= 57;
  }
  function E(i, l) {
    const { currentType: h } = l;
    if (h !== 2)
      return !1;
    S(i);
    const R = d(i.currentPeek());
    return i.resetPeek(), R;
  }
  function g(i, l) {
    const { currentType: h } = l;
    if (h !== 2)
      return !1;
    S(i);
    const R = i.currentPeek() === "-" ? i.peek() : i.currentPeek(), j = p(R);
    return i.resetPeek(), j;
  }
  function P(i, l) {
    const { currentType: h } = l;
    if (h !== 2)
      return !1;
    S(i);
    const R = i.currentPeek() === to;
    return i.resetPeek(), R;
  }
  function C(i, l) {
    const { currentType: h } = l;
    if (h !== 7)
      return !1;
    S(i);
    const R = i.currentPeek() === ".";
    return i.resetPeek(), R;
  }
  function $(i, l) {
    const { currentType: h } = l;
    if (h !== 8)
      return !1;
    S(i);
    const R = d(i.currentPeek());
    return i.resetPeek(), R;
  }
  function O(i, l) {
    const { currentType: h } = l;
    if (!(h === 7 || h === 11))
      return !1;
    S(i);
    const R = i.currentPeek() === ":";
    return i.resetPeek(), R;
  }
  function A(i, l) {
    const { currentType: h } = l;
    if (h !== 9)
      return !1;
    const R = () => {
      const G = i.currentPeek();
      return G === "{" ? d(i.peek()) : G === "@" || G === "|" || G === ":" || G === "." || G === le || !G ? !1 : G === X ? (i.peek(), R()) : ne(i, !1);
    }, j = R();
    return i.resetPeek(), j;
  }
  function H(i) {
    S(i);
    const l = i.currentPeek() === "|";
    return i.resetPeek(), l;
  }
  function ne(i, l = !0) {
    const h = (j = !1, G = "") => {
      const w = i.currentPeek();
      return w === "{" || w === "@" || !w ? j : w === "|" ? !(G === le || G === X) : w === le ? (i.peek(), h(!0, le)) : w === X ? (i.peek(), h(!0, X)) : !0;
    }, R = h();
    return l && i.resetPeek(), R;
  }
  function V(i, l) {
    const h = i.currentChar();
    return h === me ? me : l(h) ? (i.next(), h) : null;
  }
  function ye(i) {
    const l = i.charCodeAt(0);
    return l >= 97 && l <= 122 || // a-z
    l >= 65 && l <= 90 || // A-Z
    l >= 48 && l <= 57 || // 0-9
    l === 95 || // _
    l === 36;
  }
  function tt(i) {
    return V(i, ye);
  }
  function ot(i) {
    const l = i.charCodeAt(0);
    return l >= 97 && l <= 122 || // a-z
    l >= 65 && l <= 90 || // A-Z
    l >= 48 && l <= 57 || // 0-9
    l === 95 || // _
    l === 36 || // $
    l === 45;
  }
  function nt(i) {
    return V(i, ot);
  }
  function rt(i) {
    const l = i.charCodeAt(0);
    return l >= 48 && l <= 57;
  }
  function st(i) {
    return V(i, rt);
  }
  function at(i) {
    const l = i.charCodeAt(0);
    return l >= 48 && l <= 57 || // 0-9
    l >= 65 && l <= 70 || // A-F
    l >= 97 && l <= 102;
  }
  function ce(i) {
    return V(i, at);
  }
  function ve(i) {
    let l = "", h = "";
    for (; l = st(i); )
      h += l;
    return h;
  }
  function it(i) {
    let l = "";
    for (; ; ) {
      const h = i.currentChar();
      if (h === "{" || h === "}" || h === "@" || h === "|" || !h)
        break;
      if (h === le || h === X)
        if (ne(i))
          l += h, i.next();
        else {
          if (H(i))
            break;
          l += h, i.next();
        }
      else
        l += h, i.next();
    }
    return l;
  }
  function ct(i) {
    I(i);
    let l = "", h = "";
    for (; l = nt(i); )
      h += l;
    return i.currentChar() === me && T(M.UNTERMINATED_CLOSING_BRACE, s(), 0), h;
  }
  function lt(i) {
    I(i);
    let l = "";
    return i.currentChar() === "-" ? (i.next(), l += `-${ve(i)}`) : l += ve(i), i.currentChar() === me && T(M.UNTERMINATED_CLOSING_BRACE, s(), 0), l;
  }
  function ut(i) {
    return i !== to && i !== X;
  }
  function Ht(i) {
    I(i), v(i, "'");
    let l = "", h = "";
    for (; l = V(i, ut); )
      l === "\\" ? h += dt(i) : h += l;
    const R = i.currentChar();
    return R === X || R === me ? (T(M.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, s(), 0), R === X && (i.next(), v(i, "'")), h) : (v(i, "'"), h);
  }
  function dt(i) {
    const l = i.currentChar();
    switch (l) {
      case "\\":
      case "'":
        return i.next(), `\\${l}`;
      case "u":
        return Ve(i, l, 4);
      case "U":
        return Ve(i, l, 6);
      default:
        return T(M.UNKNOWN_ESCAPE_SEQUENCE, s(), 0, l), "";
    }
  }
  function Ve(i, l, h) {
    v(i, l);
    let R = "";
    for (let j = 0; j < h; j++) {
      const G = ce(i);
      if (!G) {
        T(M.INVALID_UNICODE_ESCAPE_SEQUENCE, s(), 0, `\\${l}${R}${i.currentChar()}`);
        break;
      }
      R += G;
    }
    return `\\${l}${R}`;
  }
  function mt(i) {
    return i !== "{" && i !== "}" && i !== le && i !== X;
  }
  function pt(i) {
    I(i);
    let l = "", h = "";
    for (; l = V(i, mt); )
      h += l;
    return h;
  }
  function ft(i) {
    let l = "", h = "";
    for (; l = tt(i); )
      h += l;
    return h;
  }
  function gt(i) {
    const l = (h) => {
      const R = i.currentChar();
      return R === "{" || R === "@" || R === "|" || R === "(" || R === ")" || !R || R === le ? h : (h += R, i.next(), l(h));
    };
    return l("");
  }
  function Me(i) {
    I(i);
    const l = v(
      i,
      "|"
      /* TokenChars.Pipe */
    );
    return I(i), l;
  }
  function Fe(i, l) {
    let h = null;
    switch (i.currentChar()) {
      case "{":
        return l.braceNest >= 1 && T(M.NOT_ALLOW_NEST_PLACEHOLDER, s(), 0), i.next(), h = _(
          l,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), I(i), l.braceNest++, h;
      case "}":
        return l.braceNest > 0 && l.currentType === 2 && T(M.EMPTY_PLACEHOLDER, s(), 0), i.next(), h = _(
          l,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), l.braceNest--, l.braceNest > 0 && I(i), l.inLinked && l.braceNest === 0 && (l.inLinked = !1), h;
      case "@":
        return l.braceNest > 0 && T(M.UNTERMINATED_CLOSING_BRACE, s(), 0), h = _e(i, l) || D(l), l.braceNest = 0, h;
      default: {
        let j = !0, G = !0, w = !0;
        if (H(i))
          return l.braceNest > 0 && T(M.UNTERMINATED_CLOSING_BRACE, s(), 0), h = _(l, 1, Me(i)), l.braceNest = 0, l.inLinked = !1, h;
        if (l.braceNest > 0 && (l.currentType === 4 || l.currentType === 5 || l.currentType === 6))
          return T(M.UNTERMINATED_CLOSING_BRACE, s(), 0), l.braceNest = 0, Oe(i, l);
        if (j = E(i, l))
          return h = _(l, 4, ct(i)), I(i), h;
        if (G = g(i, l))
          return h = _(l, 5, lt(i)), I(i), h;
        if (w = P(i, l))
          return h = _(l, 6, Ht(i)), I(i), h;
        if (!j && !G && !w)
          return h = _(l, 12, pt(i)), T(M.INVALID_TOKEN_IN_PLACEHOLDER, s(), 0, h.value), I(i), h;
        break;
      }
    }
    return h;
  }
  function _e(i, l) {
    const { currentType: h } = l;
    let R = null;
    const j = i.currentChar();
    switch ((h === 7 || h === 8 || h === 11 || h === 9) && (j === X || j === le) && T(M.INVALID_LINKED_FORMAT, s(), 0), j) {
      case "@":
        return i.next(), R = _(
          l,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), l.inLinked = !0, R;
      case ".":
        return I(i), i.next(), _(
          l,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return I(i), i.next(), _(
          l,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return H(i) ? (R = _(l, 1, Me(i)), l.braceNest = 0, l.inLinked = !1, R) : C(i, l) || O(i, l) ? (I(i), _e(i, l)) : $(i, l) ? (I(i), _(l, 11, ft(i))) : A(i, l) ? (I(i), j === "{" ? Fe(i, l) || R : _(l, 10, gt(i))) : (h === 7 && T(M.INVALID_LINKED_FORMAT, s(), 0), l.braceNest = 0, l.inLinked = !1, Oe(i, l));
    }
  }
  function Oe(i, l) {
    let h = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (l.braceNest > 0)
      return Fe(i, l) || D(l);
    if (l.inLinked)
      return _e(i, l) || D(l);
    switch (i.currentChar()) {
      case "{":
        return Fe(i, l) || D(l);
      case "}":
        return T(M.UNBALANCED_CLOSING_BRACE, s(), 0), i.next(), _(
          l,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return _e(i, l) || D(l);
      default: {
        if (H(i))
          return h = _(l, 1, Me(i)), l.braceNest = 0, l.inLinked = !1, h;
        if (ne(i))
          return _(l, 0, it(i));
        break;
      }
    }
    return h;
  }
  function _t() {
    const { currentType: i, offset: l, startLoc: h, endLoc: R } = u;
    return u.lastType = i, u.lastOffset = l, u.lastStartLoc = h, u.lastEndLoc = R, u.offset = r(), u.startLoc = s(), n.currentChar() === me ? _(
      u,
      13
      /* TokenTypes.EOF */
    ) : Oe(n, u);
  }
  return {
    nextToken: _t,
    currentOffset: r,
    currentPosition: s,
    context: f
  };
}
const Xn = "parser", Jn = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g;
function Zn(e, t, o) {
  switch (e) {
    case "\\\\":
      return "\\";
    // eslint-disable-next-line no-useless-escape
    case "\\'":
      return "'";
    default: {
      const n = parseInt(t || o, 16);
      return n <= 55295 || n >= 57344 ? String.fromCodePoint(n) : "�";
    }
  }
}
function er(e = {}) {
  const t = e.location !== !1, { onError: o } = e;
  function n(d, p, E, g, ...P) {
    const C = d.currentPosition();
    if (C.offset += g, C.column += g, o) {
      const $ = t ? yt(E, C) : null, O = Re(p, $, {
        domain: Xn,
        args: P
      });
      o(O);
    }
  }
  function r(d, p, E) {
    const g = { type: d };
    return t && (g.start = p, g.end = p, g.loc = { start: E, end: E }), g;
  }
  function s(d, p, E, g) {
    t && (d.end = p, d.loc && (d.loc.end = E));
  }
  function a(d, p) {
    const E = d.context(), g = r(3, E.offset, E.startLoc);
    return g.value = p, s(g, d.currentOffset(), d.currentPosition()), g;
  }
  function c(d, p) {
    const E = d.context(), { lastOffset: g, lastStartLoc: P } = E, C = r(5, g, P);
    return C.index = parseInt(p, 10), d.nextToken(), s(C, d.currentOffset(), d.currentPosition()), C;
  }
  function u(d, p) {
    const E = d.context(), { lastOffset: g, lastStartLoc: P } = E, C = r(4, g, P);
    return C.key = p, d.nextToken(), s(C, d.currentOffset(), d.currentPosition()), C;
  }
  function f(d, p) {
    const E = d.context(), { lastOffset: g, lastStartLoc: P } = E, C = r(9, g, P);
    return C.value = p.replace(Jn, Zn), d.nextToken(), s(C, d.currentOffset(), d.currentPosition()), C;
  }
  function N(d) {
    const p = d.nextToken(), E = d.context(), { lastOffset: g, lastStartLoc: P } = E, C = r(8, g, P);
    return p.type !== 11 ? (n(d, M.UNEXPECTED_EMPTY_LINKED_MODIFIER, E.lastStartLoc, 0), C.value = "", s(C, g, P), {
      nextConsumeToken: p,
      node: C
    }) : (p.value == null && n(d, M.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, ae(p)), C.value = p.value || "", s(C, d.currentOffset(), d.currentPosition()), {
      node: C
    });
  }
  function T(d, p) {
    const E = d.context(), g = r(7, E.offset, E.startLoc);
    return g.value = p, s(g, d.currentOffset(), d.currentPosition()), g;
  }
  function _(d) {
    const p = d.context(), E = r(6, p.offset, p.startLoc);
    let g = d.nextToken();
    if (g.type === 8) {
      const P = N(d);
      E.modifier = P.node, g = P.nextConsumeToken || d.nextToken();
    }
    switch (g.type !== 9 && n(d, M.UNEXPECTED_LEXICAL_ANALYSIS, p.lastStartLoc, 0, ae(g)), g = d.nextToken(), g.type === 2 && (g = d.nextToken()), g.type) {
      case 10:
        g.value == null && n(d, M.UNEXPECTED_LEXICAL_ANALYSIS, p.lastStartLoc, 0, ae(g)), E.key = T(d, g.value || "");
        break;
      case 4:
        g.value == null && n(d, M.UNEXPECTED_LEXICAL_ANALYSIS, p.lastStartLoc, 0, ae(g)), E.key = u(d, g.value || "");
        break;
      case 5:
        g.value == null && n(d, M.UNEXPECTED_LEXICAL_ANALYSIS, p.lastStartLoc, 0, ae(g)), E.key = c(d, g.value || "");
        break;
      case 6:
        g.value == null && n(d, M.UNEXPECTED_LEXICAL_ANALYSIS, p.lastStartLoc, 0, ae(g)), E.key = f(d, g.value || "");
        break;
      default: {
        n(d, M.UNEXPECTED_EMPTY_LINKED_KEY, p.lastStartLoc, 0);
        const P = d.context(), C = r(7, P.offset, P.startLoc);
        return C.value = "", s(C, P.offset, P.startLoc), E.key = C, s(E, P.offset, P.startLoc), {
          nextConsumeToken: g,
          node: E
        };
      }
    }
    return s(E, d.currentOffset(), d.currentPosition()), {
      node: E
    };
  }
  function D(d) {
    const p = d.context(), E = p.currentType === 1 ? d.currentOffset() : p.offset, g = p.currentType === 1 ? p.endLoc : p.startLoc, P = r(2, E, g);
    P.items = [];
    let C = null;
    do {
      const A = C || d.nextToken();
      switch (C = null, A.type) {
        case 0:
          A.value == null && n(d, M.UNEXPECTED_LEXICAL_ANALYSIS, p.lastStartLoc, 0, ae(A)), P.items.push(a(d, A.value || ""));
          break;
        case 5:
          A.value == null && n(d, M.UNEXPECTED_LEXICAL_ANALYSIS, p.lastStartLoc, 0, ae(A)), P.items.push(c(d, A.value || ""));
          break;
        case 4:
          A.value == null && n(d, M.UNEXPECTED_LEXICAL_ANALYSIS, p.lastStartLoc, 0, ae(A)), P.items.push(u(d, A.value || ""));
          break;
        case 6:
          A.value == null && n(d, M.UNEXPECTED_LEXICAL_ANALYSIS, p.lastStartLoc, 0, ae(A)), P.items.push(f(d, A.value || ""));
          break;
        case 7: {
          const H = _(d);
          P.items.push(H.node), C = H.nextConsumeToken || null;
          break;
        }
      }
    } while (p.currentType !== 13 && p.currentType !== 1);
    const $ = p.currentType === 1 ? p.lastOffset : d.currentOffset(), O = p.currentType === 1 ? p.lastEndLoc : d.currentPosition();
    return s(P, $, O), P;
  }
  function v(d, p, E, g) {
    const P = d.context();
    let C = g.items.length === 0;
    const $ = r(1, p, E);
    $.cases = [], $.cases.push(g);
    do {
      const O = D(d);
      C || (C = O.items.length === 0), $.cases.push(O);
    } while (P.currentType !== 13);
    return C && n(d, M.MUST_HAVE_MESSAGES_IN_PLURAL, E, 0), s($, d.currentOffset(), d.currentPosition()), $;
  }
  function S(d) {
    const p = d.context(), { offset: E, startLoc: g } = p, P = D(d);
    return p.currentType === 13 ? P : v(d, E, g, P);
  }
  function I(d) {
    const p = Kn(d, Y({}, e)), E = p.context(), g = r(0, E.offset, E.startLoc);
    return t && g.loc && (g.loc.source = d), g.body = S(p), e.onCacheKey && (g.cacheKey = e.onCacheKey(d)), E.currentType !== 13 && n(p, M.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, d[E.offset] || ""), s(g, p.currentOffset(), p.currentPosition()), g;
  }
  return { parse: I };
}
function ae(e) {
  if (e.type === 13)
    return "EOF";
  const t = (e.value || "").replace(/\r?\n/gu, "\\n");
  return t.length > 10 ? t.slice(0, 9) + "…" : t;
}
function tr(e, t = {}) {
  const o = {
    ast: e,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => o, helper: (s) => (o.helpers.add(s), s) };
}
function oo(e, t) {
  for (let o = 0; o < e.length; o++)
    Bt(e[o], t);
}
function Bt(e, t) {
  switch (e.type) {
    case 1:
      oo(e.cases, t), t.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      oo(e.items, t);
      break;
    case 6: {
      Bt(e.key, t), t.helper(
        "linked"
        /* HelperNameMap.LINKED */
      ), t.helper(
        "type"
        /* HelperNameMap.TYPE */
      );
      break;
    }
    case 5:
      t.helper(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      ), t.helper(
        "list"
        /* HelperNameMap.LIST */
      );
      break;
    case 4:
      t.helper(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      ), t.helper(
        "named"
        /* HelperNameMap.NAMED */
      );
      break;
  }
}
function or(e, t = {}) {
  const o = tr(e);
  o.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), e.body && Bt(e.body, o);
  const n = o.context();
  e.helpers = Array.from(n.helpers);
}
function nr(e) {
  const t = e.body;
  return t.type === 2 ? no(t) : t.cases.forEach((o) => no(o)), e;
}
function no(e) {
  if (e.items.length === 1) {
    const t = e.items[0];
    (t.type === 3 || t.type === 9) && (e.static = t.value, delete t.value);
  } else {
    const t = [];
    for (let o = 0; o < e.items.length; o++) {
      const n = e.items[o];
      if (!(n.type === 3 || n.type === 9) || n.value == null)
        break;
      t.push(n.value);
    }
    if (t.length === e.items.length) {
      e.static = At(t);
      for (let o = 0; o < e.items.length; o++) {
        const n = e.items[o];
        (n.type === 3 || n.type === 9) && delete n.value;
      }
    }
  }
}
const rr = "minifier";
function Se(e) {
  switch (e.t = e.type, e.type) {
    case 0: {
      const t = e;
      Se(t.body), t.b = t.body, delete t.body;
      break;
    }
    case 1: {
      const t = e, o = t.cases;
      for (let n = 0; n < o.length; n++)
        Se(o[n]);
      t.c = o, delete t.cases;
      break;
    }
    case 2: {
      const t = e, o = t.items;
      for (let n = 0; n < o.length; n++)
        Se(o[n]);
      t.i = o, delete t.items, t.static && (t.s = t.static, delete t.static);
      break;
    }
    case 3:
    case 9:
    case 8:
    case 7: {
      const t = e;
      t.value && (t.v = t.value, delete t.value);
      break;
    }
    case 6: {
      const t = e;
      Se(t.key), t.k = t.key, delete t.key, t.modifier && (Se(t.modifier), t.m = t.modifier, delete t.modifier);
      break;
    }
    case 5: {
      const t = e;
      t.i = t.index, delete t.index;
      break;
    }
    case 4: {
      const t = e;
      t.k = t.key, delete t.key;
      break;
    }
    default:
      if (process.env.NODE_ENV !== "production")
        throw Re(M.UNHANDLED_MINIFIER_NODE_TYPE, null, {
          domain: rr,
          args: [e.type]
        });
  }
  delete e.type;
}
const sr = "parser";
function ar(e, t) {
  const { filename: o, breakLineCode: n, needIndent: r } = t, s = t.location !== !1, a = {
    filename: o,
    code: "",
    column: 1,
    line: 1,
    offset: 0,
    map: void 0,
    breakLineCode: n,
    needIndent: r,
    indentLevel: 0
  };
  s && e.loc && (a.source = e.loc.source);
  const c = () => a;
  function u(S, I) {
    a.code += S;
  }
  function f(S, I = !0) {
    const d = I ? n : "";
    u(r ? d + "  ".repeat(S) : d);
  }
  function N(S = !0) {
    const I = ++a.indentLevel;
    S && f(I);
  }
  function T(S = !0) {
    const I = --a.indentLevel;
    S && f(I);
  }
  function _() {
    f(a.indentLevel);
  }
  return {
    context: c,
    push: u,
    indent: N,
    deindent: T,
    newline: _,
    helper: (S) => `_${S}`,
    needIndent: () => a.needIndent
  };
}
function ir(e, t) {
  const { helper: o } = e;
  e.push(`${o(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), Ie(e, t.key), t.modifier ? (e.push(", "), Ie(e, t.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function cr(e, t) {
  const { helper: o, needIndent: n } = e;
  e.push(`${o(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), e.indent(n());
  const r = t.items.length;
  for (let s = 0; s < r && (Ie(e, t.items[s]), s !== r - 1); s++)
    e.push(", ");
  e.deindent(n()), e.push("])");
}
function lr(e, t) {
  const { helper: o, needIndent: n } = e;
  if (t.cases.length > 1) {
    e.push(`${o(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), e.indent(n());
    const r = t.cases.length;
    for (let s = 0; s < r && (Ie(e, t.cases[s]), s !== r - 1); s++)
      e.push(", ");
    e.deindent(n()), e.push("])");
  }
}
function ur(e, t) {
  t.body ? Ie(e, t.body) : e.push("null");
}
function Ie(e, t) {
  const { helper: o } = e;
  switch (t.type) {
    case 0:
      ur(e, t);
      break;
    case 1:
      lr(e, t);
      break;
    case 2:
      cr(e, t);
      break;
    case 6:
      ir(e, t);
      break;
    case 8:
      e.push(JSON.stringify(t.value), t);
      break;
    case 7:
      e.push(JSON.stringify(t.value), t);
      break;
    case 5:
      e.push(`${o(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${o(
        "list"
        /* HelperNameMap.LIST */
      )}(${t.index}))`, t);
      break;
    case 4:
      e.push(`${o(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${o(
        "named"
        /* HelperNameMap.NAMED */
      )}(${JSON.stringify(t.key)}))`, t);
      break;
    case 9:
      e.push(JSON.stringify(t.value), t);
      break;
    case 3:
      e.push(JSON.stringify(t.value), t);
      break;
    default:
      if (process.env.NODE_ENV !== "production")
        throw Re(M.UNHANDLED_CODEGEN_NODE_TYPE, null, {
          domain: sr,
          args: [t.type]
        });
  }
}
const dr = (e, t = {}) => {
  const o = y(t.mode) ? t.mode : "normal", n = y(t.filename) ? t.filename : "message.intl";
  t.sourceMap;
  const r = t.breakLineCode != null ? t.breakLineCode : o === "arrow" ? ";" : `
`, s = t.needIndent ? t.needIndent : o !== "arrow", a = e.helpers || [], c = ar(e, {
    filename: n,
    breakLineCode: r,
    needIndent: s
  });
  c.push(o === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), c.indent(s), a.length > 0 && (c.push(`const { ${At(a.map((N) => `${N}: _${N}`), ", ")} } = ctx`), c.newline()), c.push("return "), Ie(c, e), c.deindent(s), c.push("}"), delete e.helpers;
  const { code: u, map: f } = c.context();
  return {
    ast: e,
    code: u,
    map: f ? f.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function mr(e, t = {}) {
  const o = Y({}, t), n = !!o.jit, r = !!o.minify, s = o.optimize == null ? !0 : o.optimize, c = er(o).parse(e);
  return n ? (s && nr(c), r && Se(c), { ast: c, code: "" }) : (or(c, o), dr(c, o));
}
/*!
  * core-base v10.0.8
  * (c) 2025 kazuya kawaguchi
  * Released under the MIT License.
  */
function pr() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (be().__INTLIFY_PROD_DEVTOOLS__ = !1), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (be().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1);
}
function oe(e) {
  return k(e) && Wt(e) === 0 && (re(e, "b") || re(e, "body"));
}
const Ao = ["b", "body"];
function fr(e) {
  return fe(e, Ao);
}
const Lo = ["c", "cases"];
function gr(e) {
  return fe(e, Lo, []);
}
const Bo = ["s", "static"];
function _r(e) {
  return fe(e, Bo);
}
const Wo = ["i", "items"];
function $r(e) {
  return fe(e, Wo, []);
}
const Uo = ["t", "type"];
function Wt(e) {
  return fe(e, Uo);
}
const qo = ["v", "value"];
function ze(e, t) {
  const o = fe(e, qo);
  if (o != null)
    return o;
  throw Ae(t);
}
const Vo = ["m", "modifier"];
function hr(e) {
  return fe(e, Vo);
}
const jo = ["k", "key"];
function br(e) {
  const t = fe(e, jo);
  if (t)
    return t;
  throw Ae(
    6
    /* NodeTypes.Linked */
  );
}
function fe(e, t, o) {
  for (let n = 0; n < t.length; n++) {
    const r = t[n];
    if (re(e, r) && e[r] != null)
      return e[r];
  }
  return o;
}
const Go = [
  ...Ao,
  ...Lo,
  ...Bo,
  ...Wo,
  ...jo,
  ...Vo,
  ...qo,
  ...Uo
];
function Ae(e) {
  return new Error(`unhandled node type: ${e}`);
}
function $t(e) {
  return (o) => Er(o, e);
}
function Er(e, t) {
  const o = fr(t);
  if (o == null)
    throw Ae(
      0
      /* NodeTypes.Resource */
    );
  if (Wt(o) === 1) {
    const s = gr(o);
    return e.plural(s.reduce((a, c) => [
      ...a,
      ro(e, c)
    ], []));
  } else
    return ro(e, o);
}
function ro(e, t) {
  const o = _r(t);
  if (o != null)
    return e.type === "text" ? o : e.normalize([o]);
  {
    const n = $r(t).reduce((r, s) => [...r, Pt(e, s)], []);
    return e.normalize(n);
  }
}
function Pt(e, t) {
  const o = Wt(t);
  switch (o) {
    case 3:
      return ze(t, o);
    case 9:
      return ze(t, o);
    case 4: {
      const n = t;
      if (re(n, "k") && n.k)
        return e.interpolate(e.named(n.k));
      if (re(n, "key") && n.key)
        return e.interpolate(e.named(n.key));
      throw Ae(o);
    }
    case 5: {
      const n = t;
      if (re(n, "i") && Q(n.i))
        return e.interpolate(e.list(n.i));
      if (re(n, "index") && Q(n.index))
        return e.interpolate(e.list(n.index));
      throw Ae(o);
    }
    case 6: {
      const n = t, r = hr(n), s = br(n);
      return e.linked(Pt(e, s), r ? Pt(e, r) : void 0, e.type);
    }
    case 7:
      return ze(t, o);
    case 8:
      return ze(t, o);
    default:
      throw new Error(`unhandled node on format message part: ${o}`);
  }
}
const Tr = "Detected HTML in '{source}' message. Recommend not using HTML messages to avoid XSS.";
function Nr(e, t) {
  t && Vn(e) && de(Ke(Tr, { source: e }));
}
const yr = (e) => e;
let Qe = B();
function Pr(e, t = {}) {
  let o = !1;
  const n = t.onError || Un;
  return t.onError = (r) => {
    o = !0, n(r);
  }, { ...mr(e, t), detectError: o };
}
// @__NO_SIDE_EFFECTS__
function Cr(e, t) {
  if (!__INTLIFY_DROP_MESSAGE_COMPILER__ && y(e)) {
    const o = x(t.warnHtmlMessage) ? t.warnHtmlMessage : !0;
    process.env.NODE_ENV !== "production" && Nr(e, o);
    const r = (t.onCacheKey || yr)(e), s = Qe[r];
    if (s)
      return s;
    const { ast: a, detectError: c } = Pr(e, {
      ...t,
      location: process.env.NODE_ENV !== "production",
      jit: !0
    }), u = $t(a);
    return c ? u : Qe[r] = u;
  } else {
    if (process.env.NODE_ENV !== "production" && !oe(e))
      return de(`the message that is resolve with key '${t.key}' is not supported for jit compilation`), (() => e);
    const o = e.cacheKey;
    if (o) {
      const n = Qe[o];
      return n || (Qe[o] = $t(e));
    } else
      return $t(e);
  }
}
let Le = null;
function Sr(e) {
  Le = e;
}
function Dr(e, t, o) {
  Le && Le.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: e,
    version: t,
    meta: o
  });
}
const Ir = /* @__PURE__ */ Rr("function:translate");
function Rr(e) {
  return (t) => Le && Le.emit(e, t);
}
const K = {
  INVALID_ARGUMENT: Bn,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_NON_STRING_MESSAGE: 20,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, vr = 24;
function ue(e) {
  return Re(e, null, process.env.NODE_ENV !== "production" ? { messages: Mr } : void 0);
}
const Mr = {
  [K.INVALID_ARGUMENT]: "Invalid arguments",
  [K.INVALID_DATE_ARGUMENT]: "The date provided is an invalid Date object.Make sure your Date represents a valid date.",
  [K.INVALID_ISO_DATE_ARGUMENT]: "The argument provided is not a valid ISO date string",
  [K.NOT_SUPPORT_NON_STRING_MESSAGE]: "Not support non-string message",
  [K.NOT_SUPPORT_LOCALE_PROMISE_VALUE]: "cannot support promise value",
  [K.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION]: "cannot support async function",
  [K.NOT_SUPPORT_LOCALE_TYPE]: "cannot support locale type"
};
function Ut(e, t) {
  return t.locale != null ? so(t.locale) : so(e.locale);
}
let ht;
function so(e) {
  if (y(e))
    return e;
  if (U(e)) {
    if (e.resolvedOnce && ht != null)
      return ht;
    if (e.constructor.name === "Function") {
      const t = e();
      if (xn(t))
        throw ue(K.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return ht = t;
    } else
      throw ue(K.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw ue(K.NOT_SUPPORT_LOCALE_TYPE);
}
function Fr(e, t, o) {
  return [.../* @__PURE__ */ new Set([
    o,
    ...q(t) ? t : k(t) ? Object.keys(t) : y(t) ? [t] : [o]
  ])];
}
function zo(e, t, o) {
  const n = y(o) ? o : Be, r = e;
  r.__localeChainCache || (r.__localeChainCache = /* @__PURE__ */ new Map());
  let s = r.__localeChainCache.get(n);
  if (!s) {
    s = [];
    let a = [o];
    for (; q(a); )
      a = ao(s, a, t);
    const c = q(t) || !F(t) ? t : t.default ? t.default : null;
    a = y(c) ? [c] : c, q(a) && ao(s, a, !1), r.__localeChainCache.set(n, s);
  }
  return s;
}
function ao(e, t, o) {
  let n = !0;
  for (let r = 0; r < t.length && x(n); r++) {
    const s = t[r];
    y(s) && (n = Or(e, t[r], o));
  }
  return n;
}
function Or(e, t, o) {
  let n;
  const r = t.split("-");
  do {
    const s = r.join("-");
    n = kr(e, s, o), r.splice(-1, 1);
  } while (r.length && n === !0);
  return n;
}
function kr(e, t, o) {
  let n = !1;
  if (!e.includes(t) && (n = !0, t)) {
    n = t[t.length - 1] !== "!";
    const r = t.replace(/!/g, "");
    e.push(r), (q(o) || F(o)) && o[r] && (n = o[r]);
  }
  return n;
}
const ge = [];
ge[
  0
  /* States.BEFORE_PATH */
] = {
  w: [
    0
    /* States.BEFORE_PATH */
  ],
  i: [
    3,
    0
    /* Actions.APPEND */
  ],
  "[": [
    4
    /* States.IN_SUB_PATH */
  ],
  o: [
    7
    /* States.AFTER_PATH */
  ]
};
ge[
  1
  /* States.IN_PATH */
] = {
  w: [
    1
    /* States.IN_PATH */
  ],
  ".": [
    2
    /* States.BEFORE_IDENT */
  ],
  "[": [
    4
    /* States.IN_SUB_PATH */
  ],
  o: [
    7
    /* States.AFTER_PATH */
  ]
};
ge[
  2
  /* States.BEFORE_IDENT */
] = {
  w: [
    2
    /* States.BEFORE_IDENT */
  ],
  i: [
    3,
    0
    /* Actions.APPEND */
  ],
  0: [
    3,
    0
    /* Actions.APPEND */
  ]
};
ge[
  3
  /* States.IN_IDENT */
] = {
  i: [
    3,
    0
    /* Actions.APPEND */
  ],
  0: [
    3,
    0
    /* Actions.APPEND */
  ],
  w: [
    1,
    1
    /* Actions.PUSH */
  ],
  ".": [
    2,
    1
    /* Actions.PUSH */
  ],
  "[": [
    4,
    1
    /* Actions.PUSH */
  ],
  o: [
    7,
    1
    /* Actions.PUSH */
  ]
};
ge[
  4
  /* States.IN_SUB_PATH */
] = {
  "'": [
    5,
    0
    /* Actions.APPEND */
  ],
  '"': [
    6,
    0
    /* Actions.APPEND */
  ],
  "[": [
    4,
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ],
  "]": [
    1,
    3
    /* Actions.PUSH_SUB_PATH */
  ],
  o: 8,
  l: [
    4,
    0
    /* Actions.APPEND */
  ]
};
ge[
  5
  /* States.IN_SINGLE_QUOTE */
] = {
  "'": [
    4,
    0
    /* Actions.APPEND */
  ],
  o: 8,
  l: [
    5,
    0
    /* Actions.APPEND */
  ]
};
ge[
  6
  /* States.IN_DOUBLE_QUOTE */
] = {
  '"': [
    4,
    0
    /* Actions.APPEND */
  ],
  o: 8,
  l: [
    6,
    0
    /* Actions.APPEND */
  ]
};
const xr = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function wr(e) {
  return xr.test(e);
}
function Ar(e) {
  const t = e.charCodeAt(0), o = e.charCodeAt(e.length - 1);
  return t === o && (t === 34 || t === 39) ? e.slice(1, -1) : e;
}
function Lr(e) {
  if (e == null)
    return "o";
  switch (e.charCodeAt(0)) {
    case 91:
    // [
    case 93:
    // ]
    case 46:
    // .
    case 34:
    // "
    case 39:
      return e;
    case 95:
    // _
    case 36:
    // $
    case 45:
      return "i";
    case 9:
    // Tab (HT)
    case 10:
    // Newline (LF)
    case 13:
    // Return (CR)
    case 160:
    // No-break space (NBSP)
    case 65279:
    // Byte Order Mark (BOM)
    case 8232:
    // Line Separator (LS)
    case 8233:
      return "w";
  }
  return "i";
}
function Br(e) {
  const t = e.trim();
  return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : wr(t) ? Ar(t) : "*" + t;
}
function Wr(e) {
  const t = [];
  let o = -1, n = 0, r = 0, s, a, c, u, f, N, T;
  const _ = [];
  _[
    0
    /* Actions.APPEND */
  ] = () => {
    a === void 0 ? a = c : a += c;
  }, _[
    1
    /* Actions.PUSH */
  ] = () => {
    a !== void 0 && (t.push(a), a = void 0);
  }, _[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    _[
      0
      /* Actions.APPEND */
    ](), r++;
  }, _[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (r > 0)
      r--, n = 4, _[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (r = 0, a === void 0 || (a = Br(a), a === !1))
        return !1;
      _[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function D() {
    const v = e[o + 1];
    if (n === 5 && v === "'" || n === 6 && v === '"')
      return o++, c = "\\" + v, _[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; n !== null; )
    if (o++, s = e[o], !(s === "\\" && D())) {
      if (u = Lr(s), T = ge[n], f = T[u] || T.l || 8, f === 8 || (n = f[0], f[1] !== void 0 && (N = _[f[1]], N && (c = s, N() === !1))))
        return;
      if (n === 7)
        return t;
    }
}
const io = /* @__PURE__ */ new Map();
function Ur(e, t) {
  return k(e) ? e[t] : null;
}
function qr(e, t) {
  if (!k(e))
    return null;
  let o = io.get(t);
  if (o || (o = Wr(t), o && io.set(t, o)), !o)
    return null;
  const n = o.length;
  let r = e, s = 0;
  for (; s < n; ) {
    const a = o[s];
    if (Go.includes(a) && oe(r))
      return null;
    const c = r[a];
    if (c === void 0 || U(r))
      return null;
    r = c, s++;
  }
  return r;
}
const Z = {
  NOT_FOUND_KEY: 1,
  FALLBACK_TO_TRANSLATE: 2,
  CANNOT_FORMAT_NUMBER: 3,
  FALLBACK_TO_NUMBER_FORMAT: 4,
  CANNOT_FORMAT_DATE: 5,
  FALLBACK_TO_DATE_FORMAT: 6,
  EXPERIMENTAL_CUSTOM_MESSAGE_COMPILER: 7
}, Vr = 8, jr = {
  [Z.NOT_FOUND_KEY]: "Not found '{key}' key in '{locale}' locale messages.",
  [Z.FALLBACK_TO_TRANSLATE]: "Fall back to translate '{key}' key with '{target}' locale.",
  [Z.CANNOT_FORMAT_NUMBER]: "Cannot format a number value due to not supported Intl.NumberFormat.",
  [Z.FALLBACK_TO_NUMBER_FORMAT]: "Fall back to number format '{key}' key with '{target}' locale.",
  [Z.CANNOT_FORMAT_DATE]: "Cannot format a date value due to not supported Intl.DateTimeFormat.",
  [Z.FALLBACK_TO_DATE_FORMAT]: "Fall back to datetime format '{key}' key with '{target}' locale.",
  [Z.EXPERIMENTAL_CUSTOM_MESSAGE_COMPILER]: "This project is using Custom Message Compiler, which is an experimental feature. It may receive breaking changes or be removed in the future."
};
function Te(e, ...t) {
  return Ke(jr[e], ...t);
}
const Gr = "10.0.8", Je = -1, Be = "en-US", Ye = "", co = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function zr() {
  return {
    upper: (e, t) => t === "text" && y(e) ? e.toUpperCase() : t === "vnode" && k(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
    lower: (e, t) => t === "text" && y(e) ? e.toLowerCase() : t === "vnode" && k(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
    capitalize: (e, t) => t === "text" && y(e) ? co(e) : t === "vnode" && k(e) && "__v_isVNode" in e ? co(e.children) : e
  };
}
let Qo;
function Qr(e) {
  Qo = e;
}
let Ho;
function Hr(e) {
  Ho = e;
}
let Yo;
function Yr(e) {
  Yo = e;
}
let Ko = null;
const Kr = /* @__NO_SIDE_EFFECTS__ */ (e) => {
  Ko = e;
}, Xr = /* @__NO_SIDE_EFFECTS__ */ () => Ko;
let Xo = null;
const lo = (e) => {
  Xo = e;
}, Jr = () => Xo;
let uo = 0;
function Zr(e = {}) {
  const t = U(e.onWarn) ? e.onWarn : de, o = y(e.version) ? e.version : Gr, n = y(e.locale) || U(e.locale) ? e.locale : Be, r = U(n) ? Be : n, s = q(e.fallbackLocale) || F(e.fallbackLocale) || y(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : r, a = F(e.messages) ? e.messages : bt(r), c = F(e.datetimeFormats) ? e.datetimeFormats : bt(r), u = F(e.numberFormats) ? e.numberFormats : bt(r), f = Y(B(), e.modifiers, zr()), N = e.pluralRules || B(), T = U(e.missing) ? e.missing : null, _ = x(e.missingWarn) || De(e.missingWarn) ? e.missingWarn : !0, D = x(e.fallbackWarn) || De(e.fallbackWarn) ? e.fallbackWarn : !0, v = !!e.fallbackFormat, S = !!e.unresolving, I = U(e.postTranslation) ? e.postTranslation : null, d = F(e.processor) ? e.processor : null, p = x(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, E = !!e.escapeParameter, g = U(e.messageCompiler) ? e.messageCompiler : Qo;
  process.env.NODE_ENV !== "production" && U(e.messageCompiler) && xo(Te(Z.EXPERIMENTAL_CUSTOM_MESSAGE_COMPILER));
  const P = U(e.messageResolver) ? e.messageResolver : Ho || Ur, C = U(e.localeFallbacker) ? e.localeFallbacker : Yo || Fr, $ = k(e.fallbackContext) ? e.fallbackContext : void 0, O = e, A = k(O.__datetimeFormatters) ? O.__datetimeFormatters : /* @__PURE__ */ new Map(), H = k(O.__numberFormatters) ? O.__numberFormatters : /* @__PURE__ */ new Map(), ne = k(O.__meta) ? O.__meta : {};
  uo++;
  const V = {
    version: o,
    cid: uo,
    locale: n,
    fallbackLocale: s,
    messages: a,
    modifiers: f,
    pluralRules: N,
    missing: T,
    missingWarn: _,
    fallbackWarn: D,
    fallbackFormat: v,
    unresolving: S,
    postTranslation: I,
    processor: d,
    warnHtmlMessage: p,
    escapeParameter: E,
    messageCompiler: g,
    messageResolver: P,
    localeFallbacker: C,
    fallbackContext: $,
    onWarn: t,
    __meta: ne
  };
  return V.datetimeFormats = c, V.numberFormats = u, V.__datetimeFormatters = A, V.__numberFormatters = H, process.env.NODE_ENV !== "production" && (V.__v_emitter = O.__v_emitter != null ? O.__v_emitter : void 0), (process.env.NODE_ENV !== "production" || __INTLIFY_PROD_DEVTOOLS__) && Dr(V, o, ne), V;
}
const bt = (e) => ({ [e]: B() });
function Ze(e, t) {
  return e instanceof RegExp ? e.test(t) : e;
}
function Jo(e, t) {
  return e instanceof RegExp ? e.test(t) : e;
}
function qt(e, t, o, n, r) {
  const { missing: s, onWarn: a } = e;
  if (process.env.NODE_ENV !== "production") {
    const c = e.__v_emitter;
    c && c.emit("missing", {
      locale: o,
      key: t,
      type: r,
      groupId: `${r}:${t}`
    });
  }
  if (s !== null) {
    const c = s(e, o, t, r);
    return y(c) ? c : t;
  } else
    return process.env.NODE_ENV !== "production" && Jo(n, t) && a(Te(Z.NOT_FOUND_KEY, { key: t, locale: o })), t;
}
function xe(e, t, o) {
  const n = e;
  n.__localeChainCache = /* @__PURE__ */ new Map(), e.localeFallbacker(e, o, t);
}
function Zo(e, t) {
  return e === t ? !1 : e.split("-")[0] === t.split("-")[0];
}
function es(e, t) {
  const o = t.indexOf(e);
  if (o === -1)
    return !1;
  for (let n = o + 1; n < t.length; n++)
    if (Zo(e, t[n]))
      return !0;
  return !1;
}
const mo = typeof Intl < "u", en = {
  dateTimeFormat: mo && typeof Intl.DateTimeFormat < "u",
  numberFormat: mo && typeof Intl.NumberFormat < "u"
};
function po(e, ...t) {
  const { datetimeFormats: o, unresolving: n, fallbackLocale: r, onWarn: s, localeFallbacker: a } = e, { __datetimeFormatters: c } = e;
  if (process.env.NODE_ENV !== "production" && !en.dateTimeFormat)
    return s(Te(Z.CANNOT_FORMAT_DATE)), Ye;
  const [u, f, N, T] = Ct(...t), _ = x(N.missingWarn) ? N.missingWarn : e.missingWarn, D = x(N.fallbackWarn) ? N.fallbackWarn : e.fallbackWarn, v = !!N.part, S = Ut(e, N), I = a(
    e,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    r,
    S
  );
  if (!y(u) || u === "")
    return new Intl.DateTimeFormat(S, T).format(f);
  let d = {}, p, E = null, g = S, P = null;
  const C = "datetime format";
  for (let A = 0; A < I.length; A++) {
    if (p = P = I[A], process.env.NODE_ENV !== "production" && S !== p && Ze(D, u) && s(Te(Z.FALLBACK_TO_DATE_FORMAT, {
      key: u,
      target: p
    })), process.env.NODE_ENV !== "production" && S !== p) {
      const H = e.__v_emitter;
      H && H.emit("fallback", {
        type: C,
        key: u,
        from: g,
        to: P,
        groupId: `${C}:${u}`
      });
    }
    if (d = o[p] || {}, E = d[u], F(E))
      break;
    qt(e, u, p, _, C), g = P;
  }
  if (!F(E) || !y(p))
    return n ? Je : u;
  let $ = `${p}__${u}`;
  Xe(T) || ($ = `${$}__${JSON.stringify(T)}`);
  let O = c.get($);
  return O || (O = new Intl.DateTimeFormat(p, Y({}, E, T)), c.set($, O)), v ? O.formatToParts(f) : O.format(f);
}
const tn = [
  "localeMatcher",
  "weekday",
  "era",
  "year",
  "month",
  "day",
  "hour",
  "minute",
  "second",
  "timeZoneName",
  "formatMatcher",
  "hour12",
  "timeZone",
  "dateStyle",
  "timeStyle",
  "calendar",
  "dayPeriod",
  "numberingSystem",
  "hourCycle",
  "fractionalSecondDigits"
];
function Ct(...e) {
  const [t, o, n, r] = e, s = B();
  let a = B(), c;
  if (y(t)) {
    const u = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!u)
      throw ue(K.INVALID_ISO_DATE_ARGUMENT);
    const f = u[3] ? u[3].trim().startsWith("T") ? `${u[1].trim()}${u[3].trim()}` : `${u[1].trim()}T${u[3].trim()}` : u[1].trim();
    c = new Date(f);
    try {
      c.toISOString();
    } catch {
      throw ue(K.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (Mn(t)) {
    if (isNaN(t.getTime()))
      throw ue(K.INVALID_DATE_ARGUMENT);
    c = t;
  } else if (Q(t))
    c = t;
  else
    throw ue(K.INVALID_ARGUMENT);
  return y(o) ? s.key = o : F(o) && Object.keys(o).forEach((u) => {
    tn.includes(u) ? a[u] = o[u] : s[u] = o[u];
  }), y(n) ? s.locale = n : F(n) && (a = n), F(r) && (a = r), [s.key || "", c, s, a];
}
function fo(e, t, o) {
  const n = e;
  for (const r in o) {
    const s = `${t}__${r}`;
    n.__datetimeFormatters.has(s) && n.__datetimeFormatters.delete(s);
  }
}
function go(e, ...t) {
  const { numberFormats: o, unresolving: n, fallbackLocale: r, onWarn: s, localeFallbacker: a } = e, { __numberFormatters: c } = e;
  if (process.env.NODE_ENV !== "production" && !en.numberFormat)
    return s(Te(Z.CANNOT_FORMAT_NUMBER)), Ye;
  const [u, f, N, T] = St(...t), _ = x(N.missingWarn) ? N.missingWarn : e.missingWarn, D = x(N.fallbackWarn) ? N.fallbackWarn : e.fallbackWarn, v = !!N.part, S = Ut(e, N), I = a(
    e,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    r,
    S
  );
  if (!y(u) || u === "")
    return new Intl.NumberFormat(S, T).format(f);
  let d = {}, p, E = null, g = S, P = null;
  const C = "number format";
  for (let A = 0; A < I.length; A++) {
    if (p = P = I[A], process.env.NODE_ENV !== "production" && S !== p && Ze(D, u) && s(Te(Z.FALLBACK_TO_NUMBER_FORMAT, {
      key: u,
      target: p
    })), process.env.NODE_ENV !== "production" && S !== p) {
      const H = e.__v_emitter;
      H && H.emit("fallback", {
        type: C,
        key: u,
        from: g,
        to: P,
        groupId: `${C}:${u}`
      });
    }
    if (d = o[p] || {}, E = d[u], F(E))
      break;
    qt(e, u, p, _, C), g = P;
  }
  if (!F(E) || !y(p))
    return n ? Je : u;
  let $ = `${p}__${u}`;
  Xe(T) || ($ = `${$}__${JSON.stringify(T)}`);
  let O = c.get($);
  return O || (O = new Intl.NumberFormat(p, Y({}, E, T)), c.set($, O)), v ? O.formatToParts(f) : O.format(f);
}
const on = [
  "localeMatcher",
  "style",
  "currency",
  "currencyDisplay",
  "currencySign",
  "useGrouping",
  "minimumIntegerDigits",
  "minimumFractionDigits",
  "maximumFractionDigits",
  "minimumSignificantDigits",
  "maximumSignificantDigits",
  "compactDisplay",
  "notation",
  "signDisplay",
  "unit",
  "unitDisplay",
  "roundingMode",
  "roundingPriority",
  "roundingIncrement",
  "trailingZeroDisplay"
];
function St(...e) {
  const [t, o, n, r] = e, s = B();
  let a = B();
  if (!Q(t))
    throw ue(K.INVALID_ARGUMENT);
  const c = t;
  return y(o) ? s.key = o : F(o) && Object.keys(o).forEach((u) => {
    on.includes(u) ? a[u] = o[u] : s[u] = o[u];
  }), y(n) ? s.locale = n : F(n) && (a = n), F(r) && (a = r), [s.key || "", c, s, a];
}
function _o(e, t, o) {
  const n = e;
  for (const r in o) {
    const s = `${t}__${r}`;
    n.__numberFormatters.has(s) && n.__numberFormatters.delete(s);
  }
}
const ts = (e) => e, os = (e) => "", ns = "text", rs = (e) => e.length === 0 ? "" : At(e), ss = wn;
function $o(e, t) {
  return e = Math.abs(e), t === 2 ? e ? e > 1 ? 1 : 0 : 1 : e ? Math.min(e, 2) : 0;
}
function as(e) {
  const t = Q(e.pluralIndex) ? e.pluralIndex : -1;
  return e.named && (Q(e.named.count) || Q(e.named.n)) ? Q(e.named.count) ? e.named.count : Q(e.named.n) ? e.named.n : t : t;
}
function is(e, t) {
  t.count || (t.count = e), t.n || (t.n = e);
}
function cs(e = {}) {
  const t = e.locale, o = as(e), n = k(e.pluralRules) && y(t) && U(e.pluralRules[t]) ? e.pluralRules[t] : $o, r = k(e.pluralRules) && y(t) && U(e.pluralRules[t]) ? $o : void 0, s = (d) => d[n(o, d.length, r)], a = e.list || [], c = (d) => a[d], u = e.named || B();
  Q(e.pluralIndex) && is(o, u);
  const f = (d) => u[d];
  function N(d, p) {
    const E = U(e.messages) ? e.messages(d, !!p) : k(e.messages) ? e.messages[d] : !1;
    return E || (e.parent ? e.parent.message(d) : os);
  }
  const T = (d) => e.modifiers ? e.modifiers[d] : ts, _ = F(e.processor) && U(e.processor.normalize) ? e.processor.normalize : rs, D = F(e.processor) && U(e.processor.interpolate) ? e.processor.interpolate : ss, v = F(e.processor) && y(e.processor.type) ? e.processor.type : ns, I = {
    list: c,
    named: f,
    plural: s,
    linked: (d, ...p) => {
      const [E, g] = p;
      let P = "text", C = "";
      p.length === 1 ? k(E) ? (C = E.modifier || C, P = E.type || P) : y(E) && (C = E || C) : p.length === 2 && (y(E) && (C = E || C), y(g) && (P = g || P));
      const $ = N(d, !0)(I), O = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        P === "vnode" && q($) && C ? $[0] : $
      );
      return C ? T(C)(O, P) : O;
    },
    message: N,
    type: v,
    interpolate: D,
    normalize: _,
    values: Y(B(), a, u)
  };
  return I;
}
const ho = () => "", te = (e) => U(e);
function bo(e, ...t) {
  const { fallbackFormat: o, postTranslation: n, unresolving: r, messageCompiler: s, fallbackLocale: a, messages: c } = e, [u, f] = Dt(...t), N = x(f.missingWarn) ? f.missingWarn : e.missingWarn, T = x(f.fallbackWarn) ? f.fallbackWarn : e.fallbackWarn, _ = x(f.escapeParameter) ? f.escapeParameter : e.escapeParameter, D = !!f.resolvedMessage, v = y(f.default) || x(f.default) ? x(f.default) ? s ? u : () => u : f.default : o ? s ? u : () => u : null, S = o || v != null && (y(v) || U(v)), I = Ut(e, f);
  _ && ls(f);
  let [d, p, E] = D ? [
    u,
    I,
    c[I] || B()
  ] : nn(e, u, I, a, T, N), g = d, P = u;
  if (!D && !(y(g) || oe(g) || te(g)) && S && (g = v, P = g), !D && (!(y(g) || oe(g) || te(g)) || !y(p)))
    return r ? Je : u;
  if (process.env.NODE_ENV !== "production" && y(g) && e.messageCompiler == null)
    return de(`The message format compilation is not supported in this build. Because message compiler isn't included. You need to pre-compilation all message format. So translate function return '${u}'.`), u;
  let C = !1;
  const $ = () => {
    C = !0;
  }, O = te(g) ? g : rn(e, u, p, g, P, $);
  if (C)
    return g;
  const A = ps(e, p, E, f), H = cs(A), ne = us(e, O, H);
  let V = n ? n(ne, u) : ne;
  if (_ && y(V) && (V = On(V)), process.env.NODE_ENV !== "production" || __INTLIFY_PROD_DEVTOOLS__) {
    const ye = {
      timestamp: Date.now(),
      key: y(u) ? u : te(g) ? g.key : "",
      locale: p || (te(g) ? g.locale : ""),
      format: y(g) ? g : te(g) ? g.source : "",
      message: V
    };
    ye.meta = Y({}, e.__meta, /* @__PURE__ */ Xr() || {}), Ir(ye);
  }
  return V;
}
function ls(e) {
  q(e.list) ? e.list = e.list.map((t) => y(t) ? Jt(t) : t) : k(e.named) && Object.keys(e.named).forEach((t) => {
    y(e.named[t]) && (e.named[t] = Jt(e.named[t]));
  });
}
function nn(e, t, o, n, r, s) {
  const { messages: a, onWarn: c, messageResolver: u, localeFallbacker: f } = e, N = f(e, n, o);
  let T = B(), _, D = null, v = o, S = null;
  const I = "translate";
  for (let d = 0; d < N.length; d++) {
    if (_ = S = N[d], process.env.NODE_ENV !== "production" && o !== _ && !Zo(o, _) && Ze(r, t) && c(Te(Z.FALLBACK_TO_TRANSLATE, {
      key: t,
      target: _
    })), process.env.NODE_ENV !== "production" && o !== _) {
      const P = e.__v_emitter;
      P && P.emit("fallback", {
        type: I,
        key: t,
        from: v,
        to: S,
        groupId: `${I}:${t}`
      });
    }
    T = a[_] || B();
    let p = null, E, g;
    if (process.env.NODE_ENV !== "production" && se && (p = window.performance.now(), E = "intlify-message-resolve-start", g = "intlify-message-resolve-end", ee && ee(E)), (D = u(T, t)) === null && (D = T[t]), process.env.NODE_ENV !== "production" && se) {
      const P = window.performance.now(), C = e.__v_emitter;
      C && p && D && C.emit("message-resolve", {
        type: "message-resolve",
        key: t,
        message: D,
        time: P - p,
        groupId: `${I}:${t}`
      }), E && g && ee && Ee && (ee(g), Ee("intlify message resolve", E, g));
    }
    if (y(D) || oe(D) || te(D))
      break;
    if (!es(_, N)) {
      const P = qt(
        e,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        t,
        _,
        s,
        I
      );
      P !== t && (D = P);
    }
    v = S;
  }
  return [D, _, T];
}
function rn(e, t, o, n, r, s) {
  const { messageCompiler: a, warnHtmlMessage: c } = e;
  if (te(n)) {
    const _ = n;
    return _.locale = _.locale || o, _.key = _.key || t, _;
  }
  if (a == null) {
    const _ = (() => n);
    return _.locale = o, _.key = t, _;
  }
  let u = null, f, N;
  process.env.NODE_ENV !== "production" && se && (u = window.performance.now(), f = "intlify-message-compilation-start", N = "intlify-message-compilation-end", ee && ee(f));
  const T = a(n, ds(e, o, r, n, c, s));
  if (process.env.NODE_ENV !== "production" && se) {
    const _ = window.performance.now(), D = e.__v_emitter;
    D && u && D.emit("message-compilation", {
      type: "message-compilation",
      message: n,
      time: _ - u,
      groupId: `translate:${t}`
    }), f && N && ee && Ee && (ee(N), Ee("intlify message compilation", f, N));
  }
  return T.locale = o, T.key = t, T.source = n, T;
}
function us(e, t, o) {
  let n = null, r, s;
  process.env.NODE_ENV !== "production" && se && (n = window.performance.now(), r = "intlify-message-evaluation-start", s = "intlify-message-evaluation-end", ee && ee(r));
  const a = t(o);
  if (process.env.NODE_ENV !== "production" && se) {
    const c = window.performance.now(), u = e.__v_emitter;
    u && n && u.emit("message-evaluation", {
      type: "message-evaluation",
      value: a,
      time: c - n,
      groupId: `translate:${t.key}`
    }), r && s && ee && Ee && (ee(s), Ee("intlify message evaluation", r, s));
  }
  return a;
}
function Dt(...e) {
  const [t, o, n] = e, r = B();
  if (!y(t) && !Q(t) && !te(t) && !oe(t))
    throw ue(K.INVALID_ARGUMENT);
  const s = Q(t) ? String(t) : (te(t), t);
  return Q(o) ? r.plural = o : y(o) ? r.default = o : F(o) && !Xe(o) ? r.named = o : q(o) && (r.list = o), Q(n) ? r.plural = n : y(n) ? r.default = n : F(n) && Y(r, n), [s, r];
}
function ds(e, t, o, n, r, s) {
  return {
    locale: t,
    key: o,
    warnHtmlMessage: r,
    onError: (a) => {
      if (s && s(a), process.env.NODE_ENV !== "production") {
        const c = ms(n), u = `Message compilation error: ${a.message}`, f = a.location && c && An(c, a.location.start.offset, a.location.end.offset), N = e.__v_emitter;
        N && c && N.emit("compile-error", {
          message: c,
          error: a.message,
          start: a.location && a.location.start.offset,
          end: a.location && a.location.end.offset,
          groupId: `translate:${o}`
        }), console.error(f ? `${u}
${f}` : u);
      } else
        throw a;
    },
    onCacheKey: (a) => Rn(t, o, a)
  };
}
function ms(e) {
  if (y(e))
    return e;
  if (e.loc && e.loc.source)
    return e.loc.source;
}
function ps(e, t, o, n) {
  const { modifiers: r, pluralRules: s, messageResolver: a, fallbackLocale: c, fallbackWarn: u, missingWarn: f, fallbackContext: N } = e, _ = {
    locale: t,
    modifiers: r,
    pluralRules: s,
    messages: (D, v) => {
      let S = a(o, D);
      if (S == null && (N || v)) {
        const [, , I] = nn(
          N || e,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          D,
          t,
          c,
          u,
          f
        );
        S = a(I, D);
      }
      if (y(S) || oe(S)) {
        let I = !1;
        const p = rn(e, D, t, S, D, () => {
          I = !0;
        });
        return I ? ho : p;
      } else return te(S) ? S : ho;
    }
  };
  return e.processor && (_.processor = e.processor), n.list && (_.list = n.list), n.named && (_.named = n.named), Q(n.plural) && (_.pluralIndex = n.plural), _;
}
pr();
function fs() {
  return sn().__VUE_DEVTOOLS_GLOBAL_HOOK__;
}
function sn() {
  return typeof navigator < "u" && typeof window < "u" ? window : typeof globalThis < "u" ? globalThis : {};
}
const gs = typeof Proxy == "function", _s = "devtools-plugin:setup", $s = "plugin:settings:set";
let Ce, It;
function hs() {
  var e;
  return Ce !== void 0 || (typeof window < "u" && window.performance ? (Ce = !0, It = window.performance) : typeof globalThis < "u" && (!((e = globalThis.perf_hooks) === null || e === void 0) && e.performance) ? (Ce = !0, It = globalThis.perf_hooks.performance) : Ce = !1), Ce;
}
function bs() {
  return hs() ? It.now() : Date.now();
}
class Es {
  constructor(t, o) {
    this.target = null, this.targetQueue = [], this.onQueue = [], this.plugin = t, this.hook = o;
    const n = {};
    if (t.settings)
      for (const a in t.settings) {
        const c = t.settings[a];
        n[a] = c.defaultValue;
      }
    const r = `__vue-devtools-plugin-settings__${t.id}`;
    let s = Object.assign({}, n);
    try {
      const a = localStorage.getItem(r), c = JSON.parse(a);
      Object.assign(s, c);
    } catch {
    }
    this.fallbacks = {
      getSettings() {
        return s;
      },
      setSettings(a) {
        try {
          localStorage.setItem(r, JSON.stringify(a));
        } catch {
        }
        s = a;
      },
      now() {
        return bs();
      }
    }, o && o.on($s, (a, c) => {
      a === this.plugin.id && this.fallbacks.setSettings(c);
    }), this.proxiedOn = new Proxy({}, {
      get: (a, c) => this.target ? this.target.on[c] : (...u) => {
        this.onQueue.push({
          method: c,
          args: u
        });
      }
    }), this.proxiedTarget = new Proxy({}, {
      get: (a, c) => this.target ? this.target[c] : c === "on" ? this.proxiedOn : Object.keys(this.fallbacks).includes(c) ? (...u) => (this.targetQueue.push({
        method: c,
        args: u,
        resolve: () => {
        }
      }), this.fallbacks[c](...u)) : (...u) => new Promise((f) => {
        this.targetQueue.push({
          method: c,
          args: u,
          resolve: f
        });
      })
    });
  }
  async setRealTarget(t) {
    this.target = t;
    for (const o of this.onQueue)
      this.target.on[o.method](...o.args);
    for (const o of this.targetQueue)
      o.resolve(await this.target[o.method](...o.args));
  }
}
function Ts(e, t) {
  const o = e, n = sn(), r = fs(), s = gs && o.enableEarlyProxy;
  if (r && (n.__VUE_DEVTOOLS_PLUGIN_API_AVAILABLE__ || !s))
    r.emit(_s, e, t);
  else {
    const a = s ? new Es(o, r) : null;
    (n.__VUE_DEVTOOLS_PLUGINS__ = n.__VUE_DEVTOOLS_PLUGINS__ || []).push({
      pluginDescriptor: o,
      setupFn: t,
      proxy: a
    }), a && t(a.proxiedTarget);
  }
}
/*!
  * vue-i18n v10.0.8
  * (c) 2025 kazuya kawaguchi
  * Released under the MIT License.
  */
const Ns = "10.0.8";
function ys() {
  typeof __VUE_I18N_FULL_INSTALL__ != "boolean" && (be().__VUE_I18N_FULL_INSTALL__ = !0), typeof __VUE_I18N_LEGACY_API__ != "boolean" && (be().__VUE_I18N_LEGACY_API__ = !0), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (be().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1), typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (be().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const pe = {
  FALLBACK_TO_ROOT: Vr,
  // 8
  NOT_FOUND_PARENT_SCOPE: 9,
  IGNORE_OBJ_FLATTEN: 10,
  DEPRECATE_TC: 11
}, Ps = {
  [pe.FALLBACK_TO_ROOT]: "Fall back to {type} '{key}' with root locale.",
  [pe.NOT_FOUND_PARENT_SCOPE]: "Not found parent scope. use the global scope.",
  [pe.IGNORE_OBJ_FLATTEN]: "Ignore object flatten: '{key}' key has an string value",
  [pe.DEPRECATE_TC]: "'tc' and '$tc' has been deprecated in v10. Use 't' or '$t' instead. 'tc' and '$tc’ are going to remove in v11."
};
function et(e, ...t) {
  return Ke(Ps[e], ...t);
}
const W = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: vr,
  // 24
  // legacy module errors
  INVALID_ARGUMENT: 25,
  // i18n module errors
  MUST_BE_CALL_SETUP_TOP: 26,
  NOT_INSTALLED: 27,
  // directive module errors
  REQUIRED_VALUE: 28,
  INVALID_VALUE: 29,
  // vue-devtools errors
  CANNOT_SETUP_VUE_DEVTOOLS_PLUGIN: 30,
  NOT_INSTALLED_WITH_PROVIDE: 31,
  // unexpected error
  UNEXPECTED_ERROR: 32,
  // not compatible legacy vue-i18n constructor
  NOT_COMPATIBLE_LEGACY_VUE_I18N: 33,
  // Not available Compostion API in Legacy API mode. Please make sure that the legacy API mode is working properly
  NOT_AVAILABLE_COMPOSITION_IN_LEGACY: 34
};
function J(e, ...t) {
  return Re(e, null, process.env.NODE_ENV !== "production" ? { messages: Cs, args: t } : void 0);
}
const Cs = {
  [W.UNEXPECTED_RETURN_TYPE]: "Unexpected return type in composer",
  [W.INVALID_ARGUMENT]: "Invalid argument",
  [W.MUST_BE_CALL_SETUP_TOP]: "Must be called at the top of a `setup` function",
  [W.NOT_INSTALLED]: "Need to install with `app.use` function",
  [W.UNEXPECTED_ERROR]: "Unexpected error",
  [W.REQUIRED_VALUE]: "Required in value: {0}",
  [W.INVALID_VALUE]: "Invalid value",
  [W.CANNOT_SETUP_VUE_DEVTOOLS_PLUGIN]: "Cannot setup vue-devtools plugin",
  [W.NOT_INSTALLED_WITH_PROVIDE]: "Need to install with `provide` function",
  [W.NOT_COMPATIBLE_LEGACY_VUE_I18N]: "Not compatible legacy VueI18n.",
  [W.NOT_AVAILABLE_COMPOSITION_IN_LEGACY]: "Not available Compostion API in Legacy API mode. Please make sure that the legacy API mode is working properly"
}, Rt = /* @__PURE__ */ ie("__translateVNode"), vt = /* @__PURE__ */ ie("__datetimeParts"), Mt = /* @__PURE__ */ ie("__numberParts"), Ne = /* @__PURE__ */ ie("__enableEmitter"), We = /* @__PURE__ */ ie("__disableEmitter"), an = ie("__setPluralRules"), cn = /* @__PURE__ */ ie("__injectWithOption"), Ft = /* @__PURE__ */ ie("__dispose");
function Ue(e) {
  if (!k(e) || oe(e))
    return e;
  for (const t in e)
    if (re(e, t))
      if (!t.includes("."))
        k(e[t]) && Ue(e[t]);
      else {
        const o = t.split("."), n = o.length - 1;
        let r = e, s = !1;
        for (let a = 0; a < n; a++) {
          if (o[a] === "__proto__")
            throw new Error(`unsafe key: ${o[a]}`);
          if (o[a] in r || (r[o[a]] = B()), !k(r[o[a]])) {
            process.env.NODE_ENV !== "production" && de(et(pe.IGNORE_OBJ_FLATTEN, {
              key: o[a]
            })), s = !0;
            break;
          }
          r = r[o[a]];
        }
        if (s || (oe(r) ? Go.includes(o[n]) || delete e[t] : (r[o[n]] = e[t], delete e[t])), !oe(r)) {
          const a = r[o[n]];
          k(a) && Ue(a);
        }
      }
  return e;
}
function Vt(e, t) {
  const { messages: o, __i18n: n, messageResolver: r, flatJson: s } = t, a = F(o) ? o : q(n) ? B() : { [e]: B() };
  if (q(n) && n.forEach((c) => {
    if ("locale" in c && "resource" in c) {
      const { locale: u, resource: f } = c;
      u ? (a[u] = a[u] || B(), He(f, a[u])) : He(f, a);
    } else
      y(c) && He(JSON.parse(c), a);
  }), r == null && s)
    for (const c in a)
      re(a, c) && Ue(a[c]);
  return a;
}
function ln(e) {
  return e.type;
}
function un(e, t, o) {
  let n = k(t.messages) ? t.messages : B();
  "__i18nGlobal" in o && (n = Vt(e.locale.value, {
    messages: n,
    __i18n: o.__i18nGlobal
  }));
  const r = Object.keys(n);
  r.length && r.forEach((s) => {
    e.mergeLocaleMessage(s, n[s]);
  });
  {
    if (k(t.datetimeFormats)) {
      const s = Object.keys(t.datetimeFormats);
      s.length && s.forEach((a) => {
        e.mergeDateTimeFormat(a, t.datetimeFormats[a]);
      });
    }
    if (k(t.numberFormats)) {
      const s = Object.keys(t.numberFormats);
      s.length && s.forEach((a) => {
        e.mergeNumberFormat(a, t.numberFormats[a]);
      });
    }
  }
}
function Eo(e) {
  return Sn(Dn, null, e, 0);
}
const To = "__INTLIFY_META__", No = () => [], Ss = () => !1;
let yo = 0;
function Po(e) {
  return ((t, o, n, r) => e(o, n, we() || void 0, r));
}
const Ds = /* @__NO_SIDE_EFFECTS__ */ () => {
  const e = we();
  let t = null;
  return e && (t = ln(e)[To]) ? { [To]: t } : null;
};
function jt(e = {}) {
  const { __root: t, __injectWithOption: o } = e, n = t === void 0, r = e.flatJson, s = se ? En : Tn;
  let a = x(e.inheritLocale) ? e.inheritLocale : !0;
  const c = s(
    // prettier-ignore
    t && a ? t.locale.value : y(e.locale) ? e.locale : Be
  ), u = s(
    // prettier-ignore
    t && a ? t.fallbackLocale.value : y(e.fallbackLocale) || q(e.fallbackLocale) || F(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : c.value
  ), f = s(Vt(c.value, e)), N = s(F(e.datetimeFormats) ? e.datetimeFormats : { [c.value]: {} }), T = s(F(e.numberFormats) ? e.numberFormats : { [c.value]: {} });
  let _ = t ? t.missingWarn : x(e.missingWarn) || De(e.missingWarn) ? e.missingWarn : !0, D = t ? t.fallbackWarn : x(e.fallbackWarn) || De(e.fallbackWarn) ? e.fallbackWarn : !0, v = t ? t.fallbackRoot : x(e.fallbackRoot) ? e.fallbackRoot : !0, S = !!e.fallbackFormat, I = U(e.missing) ? e.missing : null, d = U(e.missing) ? Po(e.missing) : null, p = U(e.postTranslation) ? e.postTranslation : null, E = t ? t.warnHtmlMessage : x(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, g = !!e.escapeParameter;
  const P = t ? t.modifiers : F(e.modifiers) ? e.modifiers : {};
  let C = e.pluralRules || t && t.pluralRules, $;
  $ = (() => {
    n && lo(null);
    const m = {
      version: Ns,
      locale: c.value,
      fallbackLocale: u.value,
      messages: f.value,
      modifiers: P,
      pluralRules: C,
      missing: d === null ? void 0 : d,
      missingWarn: _,
      fallbackWarn: D,
      fallbackFormat: S,
      unresolving: !0,
      postTranslation: p === null ? void 0 : p,
      warnHtmlMessage: E,
      escapeParameter: g,
      messageResolver: e.messageResolver,
      messageCompiler: e.messageCompiler,
      __meta: { framework: "vue" }
    };
    m.datetimeFormats = N.value, m.numberFormats = T.value, m.__datetimeFormatters = F($) ? $.__datetimeFormatters : void 0, m.__numberFormatters = F($) ? $.__numberFormatters : void 0, process.env.NODE_ENV !== "production" && (m.__v_emitter = F($) ? $.__v_emitter : void 0);
    const b = Zr(m);
    return n && lo(b), b;
  })(), xe($, c.value, u.value);
  function A() {
    return [
      c.value,
      u.value,
      f.value,
      N.value,
      T.value
    ];
  }
  const H = ke({
    get: () => c.value,
    set: (m) => {
      c.value = m, $.locale = c.value;
    }
  }), ne = ke({
    get: () => u.value,
    set: (m) => {
      u.value = m, $.fallbackLocale = u.value, xe($, c.value, m);
    }
  }), V = ke(() => f.value), ye = /* @__PURE__ */ ke(() => N.value), tt = /* @__PURE__ */ ke(() => T.value);
  function ot() {
    return U(p) ? p : null;
  }
  function nt(m) {
    p = m, $.postTranslation = m;
  }
  function rt() {
    return I;
  }
  function st(m) {
    m !== null && (d = Po(m)), I = m, $.missing = d;
  }
  function at(m, b) {
    return m !== "translate" || !b.resolvedMessage;
  }
  const ce = (m, b, L, z, $e, je) => {
    A();
    let Pe;
    try {
      process.env.NODE_ENV !== "production" || __INTLIFY_PROD_DEVTOOLS__, n || ($.fallbackContext = t ? Jr() : void 0), Pe = m($);
    } finally {
      process.env.NODE_ENV !== "production" || __INTLIFY_PROD_DEVTOOLS__, n || ($.fallbackContext = void 0);
    }
    if (L !== "translate exists" && // for not `te` (e.g `t`)
    Q(Pe) && Pe === Je || L === "translate exists" && !Pe) {
      const [he, hn] = b();
      if (process.env.NODE_ENV !== "production" && t && y(he) && at(L, hn) && (v && (Ze(D, he) || Jo(_, he)) && de(et(pe.FALLBACK_TO_ROOT, {
        key: he,
        type: L
      })), process.env.NODE_ENV !== "production")) {
        const { __v_emitter: Yt } = $;
        Yt && v && Yt.emit("fallback", {
          type: L,
          key: he,
          to: "global",
          groupId: `${L}:${he}`
        });
      }
      return t && v ? z(t) : $e(he);
    } else {
      if (je(Pe))
        return Pe;
      throw J(W.UNEXPECTED_RETURN_TYPE);
    }
  };
  function ve(...m) {
    return ce((b) => Reflect.apply(bo, null, [b, ...m]), () => Dt(...m), "translate", (b) => Reflect.apply(b.t, b, [...m]), (b) => b, (b) => y(b));
  }
  function it(...m) {
    const [b, L, z] = m;
    if (z && !k(z))
      throw J(W.INVALID_ARGUMENT);
    return ve(b, L, Y({ resolvedMessage: !0 }, z || {}));
  }
  function ct(...m) {
    return ce((b) => Reflect.apply(po, null, [b, ...m]), () => Ct(...m), "datetime format", (b) => Reflect.apply(b.d, b, [...m]), () => Ye, (b) => y(b));
  }
  function lt(...m) {
    return ce((b) => Reflect.apply(go, null, [b, ...m]), () => St(...m), "number format", (b) => Reflect.apply(b.n, b, [...m]), () => Ye, (b) => y(b));
  }
  function ut(m) {
    return m.map((b) => y(b) || Q(b) || x(b) ? Eo(String(b)) : b);
  }
  const dt = {
    normalize: ut,
    interpolate: (m) => m,
    type: "vnode"
  };
  function Ve(...m) {
    return ce((b) => {
      let L;
      const z = b;
      try {
        z.processor = dt, L = Reflect.apply(bo, null, [z, ...m]);
      } finally {
        z.processor = null;
      }
      return L;
    }, () => Dt(...m), "translate", (b) => b[Rt](...m), (b) => [Eo(b)], (b) => q(b));
  }
  function mt(...m) {
    return ce((b) => Reflect.apply(go, null, [b, ...m]), () => St(...m), "number format", (b) => b[Mt](...m), No, (b) => y(b) || q(b));
  }
  function pt(...m) {
    return ce((b) => Reflect.apply(po, null, [b, ...m]), () => Ct(...m), "datetime format", (b) => b[vt](...m), No, (b) => y(b) || q(b));
  }
  function ft(m) {
    C = m, $.pluralRules = C;
  }
  function gt(m, b) {
    return ce(() => {
      if (!m)
        return !1;
      const L = y(b) ? b : c.value, z = _e(L), $e = $.messageResolver(z, m);
      return oe($e) || te($e) || y($e);
    }, () => [m], "translate exists", (L) => Reflect.apply(L.te, L, [m, b]), Ss, (L) => x(L));
  }
  function Me(m) {
    let b = null;
    const L = zo($, u.value, c.value);
    for (let z = 0; z < L.length; z++) {
      const $e = f.value[L[z]] || {}, je = $.messageResolver($e, m);
      if (je != null) {
        b = je;
        break;
      }
    }
    return b;
  }
  function Fe(m) {
    const b = Me(m);
    return b ?? (t ? t.tm(m) || {} : {});
  }
  function _e(m) {
    return f.value[m] || {};
  }
  function Oe(m, b) {
    if (r) {
      const L = { [m]: b };
      for (const z in L)
        re(L, z) && Ue(L[z]);
      b = L[m];
    }
    f.value[m] = b, $.messages = f.value;
  }
  function _t(m, b) {
    f.value[m] = f.value[m] || {};
    const L = { [m]: b };
    if (r)
      for (const z in L)
        re(L, z) && Ue(L[z]);
    b = L[m], He(b, f.value[m]), $.messages = f.value;
  }
  function i(m) {
    return N.value[m] || {};
  }
  function l(m, b) {
    N.value[m] = b, $.datetimeFormats = N.value, fo($, m, b);
  }
  function h(m, b) {
    N.value[m] = Y(N.value[m] || {}, b), $.datetimeFormats = N.value, fo($, m, b);
  }
  function R(m) {
    return T.value[m] || {};
  }
  function j(m, b) {
    T.value[m] = b, $.numberFormats = T.value, _o($, m, b);
  }
  function G(m, b) {
    T.value[m] = Y(T.value[m] || {}, b), $.numberFormats = T.value, _o($, m, b);
  }
  yo++, t && se && (Nt(t.locale, (m) => {
    a && (c.value = m, $.locale = m, xe($, c.value, u.value));
  }), Nt(t.fallbackLocale, (m) => {
    a && (u.value = m, $.fallbackLocale = m, xe($, c.value, u.value));
  }));
  const w = {
    id: yo,
    locale: H,
    fallbackLocale: ne,
    get inheritLocale() {
      return a;
    },
    set inheritLocale(m) {
      a = m, m && t && (c.value = t.locale.value, u.value = t.fallbackLocale.value, xe($, c.value, u.value));
    },
    get availableLocales() {
      return Object.keys(f.value).sort();
    },
    messages: V,
    get modifiers() {
      return P;
    },
    get pluralRules() {
      return C || {};
    },
    get isGlobal() {
      return n;
    },
    get missingWarn() {
      return _;
    },
    set missingWarn(m) {
      _ = m, $.missingWarn = _;
    },
    get fallbackWarn() {
      return D;
    },
    set fallbackWarn(m) {
      D = m, $.fallbackWarn = D;
    },
    get fallbackRoot() {
      return v;
    },
    set fallbackRoot(m) {
      v = m;
    },
    get fallbackFormat() {
      return S;
    },
    set fallbackFormat(m) {
      S = m, $.fallbackFormat = S;
    },
    get warnHtmlMessage() {
      return E;
    },
    set warnHtmlMessage(m) {
      E = m, $.warnHtmlMessage = m;
    },
    get escapeParameter() {
      return g;
    },
    set escapeParameter(m) {
      g = m, $.escapeParameter = m;
    },
    t: ve,
    getLocaleMessage: _e,
    setLocaleMessage: Oe,
    mergeLocaleMessage: _t,
    getPostTranslationHandler: ot,
    setPostTranslationHandler: nt,
    getMissingHandler: rt,
    setMissingHandler: st,
    [an]: ft
  };
  return w.datetimeFormats = ye, w.numberFormats = tt, w.rt = it, w.te = gt, w.tm = Fe, w.d = ct, w.n = lt, w.getDateTimeFormat = i, w.setDateTimeFormat = l, w.mergeDateTimeFormat = h, w.getNumberFormat = R, w.setNumberFormat = j, w.mergeNumberFormat = G, w[cn] = o, w[Rt] = Ve, w[vt] = pt, w[Mt] = mt, process.env.NODE_ENV !== "production" && (w[Ne] = (m) => {
    $.__v_emitter = m;
  }, w[We] = () => {
    $.__v_emitter = void 0;
  }), w;
}
const dn = "vue-i18n: composer properties", Et = {
  "vue-devtools-plugin-vue-i18n": "Vue I18n DevTools",
  "vue-i18n-resource-inspector": "Vue I18n DevTools",
  "vue-i18n-timeline": "Vue I18n"
}, Is = {
  "vue-i18n-resource-inspector": "Search for scopes ..."
}, Rs = {
  "vue-i18n-timeline": 16764185
};
let Ot;
async function vs(e, t) {
  return new Promise((o, n) => {
    try {
      Ts({
        id: "vue-devtools-plugin-vue-i18n",
        label: Et["vue-devtools-plugin-vue-i18n"],
        packageName: "vue-i18n",
        homepage: "https://vue-i18n.intlify.dev",
        logo: "https://vue-i18n.intlify.dev/vue-i18n-devtools-logo.png",
        componentStateTypes: [dn],
        app: e
        // eslint-disable-line @typescript-eslint/no-explicit-any
      }, (r) => {
        Ot = r, r.on.visitComponentTree(({ componentInstance: a, treeNode: c }) => {
          Ms(a, c, t);
        }), r.on.inspectComponent(({ componentInstance: a, instanceData: c }) => {
          a.vnode.el && a.vnode.el.__VUE_I18N__ && c && (t.mode === "legacy" ? a.vnode.el.__VUE_I18N__ !== t.global.__composer && Co(c, a.vnode.el.__VUE_I18N__) : Co(c, a.vnode.el.__VUE_I18N__));
        }), r.addInspector({
          id: "vue-i18n-resource-inspector",
          label: Et["vue-i18n-resource-inspector"],
          icon: "language",
          treeFilterPlaceholder: Is["vue-i18n-resource-inspector"]
        }), r.on.getInspectorTree((a) => {
          a.app === e && a.inspectorId === "vue-i18n-resource-inspector" && ws(a, t);
        });
        const s = /* @__PURE__ */ new Map();
        r.on.getInspectorState(async (a) => {
          if (a.app === e && a.inspectorId === "vue-i18n-resource-inspector")
            if (r.unhighlightElement(), Ls(a, t), a.nodeId === "global") {
              if (!s.has(a.app)) {
                const [c] = await r.getComponentInstances(a.app);
                s.set(a.app, c);
              }
              r.highlightElement(s.get(a.app));
            } else {
              const c = As(a.nodeId, t);
              c && r.highlightElement(c);
            }
        }), r.on.editInspectorState((a) => {
          a.app === e && a.inspectorId === "vue-i18n-resource-inspector" && Ws(a, t);
        }), r.addTimelineLayer({
          id: "vue-i18n-timeline",
          label: Et["vue-i18n-timeline"],
          color: Rs["vue-i18n-timeline"]
        }), o(!0);
      });
    } catch (r) {
      console.error(r), n(!1);
    }
  });
}
function mn(e) {
  return e.type.name || e.type.displayName || e.type.__file || "Anonymous";
}
function Ms(e, t, o) {
  const n = o.mode === "composition" ? o.global : o.global.__composer;
  if (e && e.vnode.el && e.vnode.el.__VUE_I18N__ && e.vnode.el.__VUE_I18N__ !== n) {
    const r = {
      label: `i18n (${mn(e)} Scope)`,
      textColor: 0,
      backgroundColor: 16764185
    };
    t.tags.push(r);
  }
}
function Co(e, t) {
  const o = dn;
  e.state.push({
    type: o,
    key: "locale",
    editable: !0,
    value: t.locale.value
  }), e.state.push({
    type: o,
    key: "availableLocales",
    editable: !1,
    value: t.availableLocales
  }), e.state.push({
    type: o,
    key: "fallbackLocale",
    editable: !0,
    value: t.fallbackLocale.value
  }), e.state.push({
    type: o,
    key: "inheritLocale",
    editable: !0,
    value: t.inheritLocale
  }), e.state.push({
    type: o,
    key: "messages",
    editable: !1,
    value: Gt(t.messages.value)
  }), e.state.push({
    type: o,
    key: "datetimeFormats",
    editable: !1,
    value: t.datetimeFormats.value
  }), e.state.push({
    type: o,
    key: "numberFormats",
    editable: !1,
    value: t.numberFormats.value
  });
}
function Gt(e) {
  const t = {};
  return Object.keys(e).forEach((o) => {
    const n = e[o];
    U(n) && "source" in n ? t[o] = xs(n) : oe(n) && n.loc && n.loc.source ? t[o] = n.loc.source : k(n) ? t[o] = Gt(n) : t[o] = n;
  }), t;
}
const Fs = {
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "&": "&amp;"
};
function Os(e) {
  return e.replace(/[<>"&]/g, ks);
}
function ks(e) {
  return Fs[e] || e;
}
function xs(e) {
  return {
    _custom: {
      type: "function",
      display: `<span>ƒ</span> ${e.source ? `("${Os(e.source)}")` : "(?)"}`
    }
  };
}
function ws(e, t) {
  e.rootNodes.push({
    id: "global",
    label: "Global Scope"
  });
  const o = t.mode === "composition" ? t.global : t.global.__composer;
  for (const [n, r] of t.__instances) {
    const s = t.mode === "composition" ? r : r.__composer;
    o !== s && e.rootNodes.push({
      id: s.id.toString(),
      label: `${mn(n)} Scope`
    });
  }
}
function As(e, t) {
  let o = null;
  if (e !== "global") {
    for (const [n, r] of t.__instances.entries())
      if (r.id.toString() === e) {
        o = n;
        break;
      }
  }
  return o;
}
function pn(e, t) {
  if (e === "global")
    return t.mode === "composition" ? t.global : t.global.__composer;
  {
    const o = Array.from(t.__instances.values()).find((n) => n.id.toString() === e);
    return o ? t.mode === "composition" ? o : o.__composer : null;
  }
}
function Ls(e, t) {
  const o = pn(e.nodeId, t);
  return o && (e.state = Bs(o)), null;
}
function Bs(e) {
  const t = {}, o = "Locale related info", n = [
    {
      type: o,
      key: "locale",
      editable: !0,
      value: e.locale.value
    },
    {
      type: o,
      key: "fallbackLocale",
      editable: !0,
      value: e.fallbackLocale.value
    },
    {
      type: o,
      key: "availableLocales",
      editable: !1,
      value: e.availableLocales
    },
    {
      type: o,
      key: "inheritLocale",
      editable: !0,
      value: e.inheritLocale
    }
  ];
  t[o] = n;
  const r = "Locale messages info", s = [
    {
      type: r,
      key: "messages",
      editable: !1,
      value: Gt(e.messages.value)
    }
  ];
  t[r] = s;
  {
    const a = "Datetime formats info", c = [
      {
        type: a,
        key: "datetimeFormats",
        editable: !1,
        value: e.datetimeFormats.value
      }
    ];
    t[a] = c;
    const u = "Datetime formats info", f = [
      {
        type: u,
        key: "numberFormats",
        editable: !1,
        value: e.numberFormats.value
      }
    ];
    t[u] = f;
  }
  return t;
}
function qe(e, t) {
  if (Ot) {
    let o;
    t && "groupId" in t && (o = t.groupId, delete t.groupId), Ot.addTimelineEvent({
      layerId: "vue-i18n-timeline",
      event: {
        title: e,
        groupId: o,
        time: Date.now(),
        meta: {},
        data: t || {},
        logType: e === "compile-error" ? "error" : e === "fallback" || e === "missing" ? "warning" : "default"
      }
    });
  }
}
function Ws(e, t) {
  const o = pn(e.nodeId, t);
  if (o) {
    const [n] = e.path;
    n === "locale" && y(e.state.value) ? o.locale.value = e.state.value : n === "fallbackLocale" && (y(e.state.value) || q(e.state.value) || k(e.state.value)) ? o.fallbackLocale.value = e.state.value : n === "inheritLocale" && x(e.state.value) && (o.inheritLocale = e.state.value);
  }
}
function Us(e) {
  const t = y(e.locale) ? e.locale : Be, o = y(e.fallbackLocale) || q(e.fallbackLocale) || F(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : t, n = U(e.missing) ? e.missing : void 0, r = x(e.silentTranslationWarn) || De(e.silentTranslationWarn) ? !e.silentTranslationWarn : !0, s = x(e.silentFallbackWarn) || De(e.silentFallbackWarn) ? !e.silentFallbackWarn : !0, a = x(e.fallbackRoot) ? e.fallbackRoot : !0, c = !!e.formatFallbackMessages, u = F(e.modifiers) ? e.modifiers : {}, f = e.pluralizationRules, N = U(e.postTranslation) ? e.postTranslation : void 0, T = y(e.warnHtmlInMessage) ? e.warnHtmlInMessage !== "off" : !0, _ = !!e.escapeParameterHtml, D = x(e.sync) ? e.sync : !0;
  let v = e.messages;
  if (F(e.sharedMessages)) {
    const P = e.sharedMessages;
    v = Object.keys(P).reduce(($, O) => {
      const A = $[O] || ($[O] = {});
      return Y(A, P[O]), $;
    }, v || {});
  }
  const { __i18n: S, __root: I, __injectWithOption: d } = e, p = e.datetimeFormats, E = e.numberFormats, g = e.flatJson;
  return {
    locale: t,
    fallbackLocale: o,
    messages: v,
    flatJson: g,
    datetimeFormats: p,
    numberFormats: E,
    missing: n,
    missingWarn: r,
    fallbackWarn: s,
    fallbackRoot: a,
    fallbackFormat: c,
    modifiers: u,
    pluralRules: f,
    postTranslation: N,
    warnHtmlMessage: T,
    escapeParameter: _,
    messageResolver: e.messageResolver,
    inheritLocale: D,
    __i18n: S,
    __root: I,
    __injectWithOption: d
  };
}
function kt(e = {}) {
  const t = jt(Us(e)), { __extender: o } = e, n = {
    // id
    id: t.id,
    // locale
    get locale() {
      return t.locale.value;
    },
    set locale(r) {
      t.locale.value = r;
    },
    // fallbackLocale
    get fallbackLocale() {
      return t.fallbackLocale.value;
    },
    set fallbackLocale(r) {
      t.fallbackLocale.value = r;
    },
    // messages
    get messages() {
      return t.messages.value;
    },
    // datetimeFormats
    get datetimeFormats() {
      return t.datetimeFormats.value;
    },
    // numberFormats
    get numberFormats() {
      return t.numberFormats.value;
    },
    // availableLocales
    get availableLocales() {
      return t.availableLocales;
    },
    // missing
    get missing() {
      return t.getMissingHandler();
    },
    set missing(r) {
      t.setMissingHandler(r);
    },
    // silentTranslationWarn
    get silentTranslationWarn() {
      return x(t.missingWarn) ? !t.missingWarn : t.missingWarn;
    },
    set silentTranslationWarn(r) {
      t.missingWarn = x(r) ? !r : r;
    },
    // silentFallbackWarn
    get silentFallbackWarn() {
      return x(t.fallbackWarn) ? !t.fallbackWarn : t.fallbackWarn;
    },
    set silentFallbackWarn(r) {
      t.fallbackWarn = x(r) ? !r : r;
    },
    // modifiers
    get modifiers() {
      return t.modifiers;
    },
    // formatFallbackMessages
    get formatFallbackMessages() {
      return t.fallbackFormat;
    },
    set formatFallbackMessages(r) {
      t.fallbackFormat = r;
    },
    // postTranslation
    get postTranslation() {
      return t.getPostTranslationHandler();
    },
    set postTranslation(r) {
      t.setPostTranslationHandler(r);
    },
    // sync
    get sync() {
      return t.inheritLocale;
    },
    set sync(r) {
      t.inheritLocale = r;
    },
    // warnInHtmlMessage
    get warnHtmlInMessage() {
      return t.warnHtmlMessage ? "warn" : "off";
    },
    set warnHtmlInMessage(r) {
      t.warnHtmlMessage = r !== "off";
    },
    // escapeParameterHtml
    get escapeParameterHtml() {
      return t.escapeParameter;
    },
    set escapeParameterHtml(r) {
      t.escapeParameter = r;
    },
    // pluralizationRules
    get pluralizationRules() {
      return t.pluralRules || {};
    },
    // for internal
    __composer: t,
    // t
    t(...r) {
      return Reflect.apply(t.t, t, [...r]);
    },
    // rt
    rt(...r) {
      return Reflect.apply(t.rt, t, [...r]);
    },
    // tc
    tc(...r) {
      const [s, a, c] = r, u = { plural: 1 };
      let f = null, N = null;
      if (process.env.NODE_ENV !== "production" && xo(et(pe.DEPRECATE_TC)), !y(s))
        throw J(W.INVALID_ARGUMENT);
      const T = s;
      return y(a) ? u.locale = a : Q(a) ? u.plural = a : q(a) ? f = a : F(a) && (N = a), y(c) ? u.locale = c : q(c) ? f = c : F(c) && (N = c), Reflect.apply(t.t, t, [
        T,
        f || N || {},
        u
      ]);
    },
    // te
    te(r, s) {
      return t.te(r, s);
    },
    // tm
    tm(r) {
      return t.tm(r);
    },
    // getLocaleMessage
    getLocaleMessage(r) {
      return t.getLocaleMessage(r);
    },
    // setLocaleMessage
    setLocaleMessage(r, s) {
      t.setLocaleMessage(r, s);
    },
    // mergeLocaleMessage
    mergeLocaleMessage(r, s) {
      t.mergeLocaleMessage(r, s);
    },
    // d
    d(...r) {
      return Reflect.apply(t.d, t, [...r]);
    },
    // getDateTimeFormat
    getDateTimeFormat(r) {
      return t.getDateTimeFormat(r);
    },
    // setDateTimeFormat
    setDateTimeFormat(r, s) {
      t.setDateTimeFormat(r, s);
    },
    // mergeDateTimeFormat
    mergeDateTimeFormat(r, s) {
      t.mergeDateTimeFormat(r, s);
    },
    // n
    n(...r) {
      return Reflect.apply(t.n, t, [...r]);
    },
    // getNumberFormat
    getNumberFormat(r) {
      return t.getNumberFormat(r);
    },
    // setNumberFormat
    setNumberFormat(r, s) {
      t.setNumberFormat(r, s);
    },
    // mergeNumberFormat
    mergeNumberFormat(r, s) {
      t.mergeNumberFormat(r, s);
    }
  };
  return n.__extender = o, process.env.NODE_ENV !== "production" && (n.__enableEmitter = (r) => {
    const s = t;
    s[Ne] && s[Ne](r);
  }, n.__disableEmitter = () => {
    const r = t;
    r[We] && r[We]();
  }), n;
}
function qs(e, t, o) {
  return {
    beforeCreate() {
      const n = we();
      if (!n)
        throw J(W.UNEXPECTED_ERROR);
      const r = this.$options;
      if (r.i18n) {
        const s = r.i18n;
        if (r.__i18n && (s.__i18n = r.__i18n), s.__root = t, this === this.$root)
          this.$i18n = So(e, s);
        else {
          s.__injectWithOption = !0, s.__extender = o.__vueI18nExtend, this.$i18n = kt(s);
          const a = this.$i18n;
          a.__extender && (a.__disposer = a.__extender(this.$i18n));
        }
      } else if (r.__i18n)
        if (this === this.$root)
          this.$i18n = So(e, r);
        else {
          this.$i18n = kt({
            __i18n: r.__i18n,
            __injectWithOption: !0,
            __extender: o.__vueI18nExtend,
            __root: t
          });
          const s = this.$i18n;
          s.__extender && (s.__disposer = s.__extender(this.$i18n));
        }
      else
        this.$i18n = e;
      r.__i18nGlobal && un(t, r, r), this.$t = (...s) => this.$i18n.t(...s), this.$rt = (...s) => this.$i18n.rt(...s), this.$tc = (...s) => this.$i18n.tc(...s), this.$te = (s, a) => this.$i18n.te(s, a), this.$d = (...s) => this.$i18n.d(...s), this.$n = (...s) => this.$i18n.n(...s), this.$tm = (s) => this.$i18n.tm(s), o.__setInstance(n, this.$i18n);
    },
    mounted() {
      if (process.env.NODE_ENV !== "production" && this.$el && this.$i18n) {
        const n = this.$i18n;
        this.$el.__VUE_I18N__ = n.__composer;
        const r = this.__v_emitter = Lt();
        n.__enableEmitter && n.__enableEmitter(r), r.on("*", qe);
      }
    },
    unmounted() {
      const n = we();
      if (!n)
        throw J(W.UNEXPECTED_ERROR);
      const r = this.$i18n;
      process.env.NODE_ENV !== "production" && this.$el && this.$el.__VUE_I18N__ && (this.__v_emitter && (this.__v_emitter.off("*", qe), delete this.__v_emitter), this.$i18n && (r.__disableEmitter && r.__disableEmitter(), delete this.$el.__VUE_I18N__)), delete this.$t, delete this.$rt, delete this.$tc, delete this.$te, delete this.$d, delete this.$n, delete this.$tm, r.__disposer && (r.__disposer(), delete r.__disposer, delete r.__extender), o.__deleteInstance(n), delete this.$i18n;
    }
  };
}
function So(e, t) {
  e.locale = t.locale || e.locale, e.fallbackLocale = t.fallbackLocale || e.fallbackLocale, e.missing = t.missing || e.missing, e.silentTranslationWarn = t.silentTranslationWarn || e.silentFallbackWarn, e.silentFallbackWarn = t.silentFallbackWarn || e.silentFallbackWarn, e.formatFallbackMessages = t.formatFallbackMessages || e.formatFallbackMessages, e.postTranslation = t.postTranslation || e.postTranslation, e.warnHtmlInMessage = t.warnHtmlInMessage || e.warnHtmlInMessage, e.escapeParameterHtml = t.escapeParameterHtml || e.escapeParameterHtml, e.sync = t.sync || e.sync, e.__composer[an](t.pluralizationRules || e.pluralizationRules);
  const o = Vt(e.locale, {
    messages: t.messages,
    __i18n: t.__i18n
  });
  return Object.keys(o).forEach((n) => e.mergeLocaleMessage(n, o[n])), t.datetimeFormats && Object.keys(t.datetimeFormats).forEach((n) => e.mergeDateTimeFormat(n, t.datetimeFormats[n])), t.numberFormats && Object.keys(t.numberFormats).forEach((n) => e.mergeNumberFormat(n, t.numberFormats[n])), e;
}
const zt = {
  tag: {
    type: [String, Object]
  },
  locale: {
    type: String
  },
  scope: {
    type: String,
    // NOTE: avoid https://github.com/microsoft/rushstack/issues/1050
    validator: (e) => e === "parent" || e === "global",
    default: "parent"
    /* ComponentI18nScope */
  },
  i18n: {
    type: Object
  }
};
function Vs({ slots: e }, t) {
  return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((n, r) => [
    ...n,
    // prettier-ignore
    ...r.type === ko ? r.children : [r]
  ], []) : t.reduce((o, n) => {
    const r = e[n];
    return r && (o[n] = r()), o;
  }, B());
}
function fn() {
  return ko;
}
const js = /* @__PURE__ */ xt({
  /* eslint-disable */
  name: "i18n-t",
  props: Y({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (e) => Q(e) || !isNaN(e)
    }
  }, zt),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const { slots: o, attrs: n } = t, r = e.i18n || Qt({
      useScope: e.scope,
      __useComponent: !0
    });
    return () => {
      const s = Object.keys(o).filter((T) => T !== "_"), a = B();
      e.locale && (a.locale = e.locale), e.plural !== void 0 && (a.plural = y(e.plural) ? +e.plural : e.plural);
      const c = Vs(t, s), u = r[Rt](e.keypath, c, a), f = Y(B(), n), N = y(e.tag) || k(e.tag) ? e.tag : fn();
      return Oo(N, f, u);
    };
  }
}), Do = js;
function Gs(e) {
  return q(e) && !y(e[0]);
}
function gn(e, t, o, n) {
  const { slots: r, attrs: s } = t;
  return () => {
    const a = { part: !0 };
    let c = B();
    e.locale && (a.locale = e.locale), y(e.format) ? a.key = e.format : k(e.format) && (y(e.format.key) && (a.key = e.format.key), c = Object.keys(e.format).reduce((_, D) => o.includes(D) ? Y(B(), _, { [D]: e.format[D] }) : _, B()));
    const u = n(e.value, a, c);
    let f = [a.key];
    q(u) ? f = u.map((_, D) => {
      const v = r[_.type], S = v ? v({ [_.type]: _.value, index: D, parts: u }) : [_.value];
      return Gs(S) && (S[0].key = `${_.type}-${D}`), S;
    }) : y(u) && (f = [u]);
    const N = Y(B(), s), T = y(e.tag) || k(e.tag) ? e.tag : fn();
    return Oo(T, N, f);
  };
}
const zs = /* @__PURE__ */ xt({
  /* eslint-disable */
  name: "i18n-n",
  props: Y({
    value: {
      type: Number,
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, zt),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const o = e.i18n || Qt({
      useScope: e.scope,
      __useComponent: !0
    });
    return gn(e, t, on, (...n) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      o[Mt](...n)
    ));
  }
}), Io = zs, Qs = /* @__PURE__ */ xt({
  /* eslint-disable */
  name: "i18n-d",
  props: Y({
    value: {
      type: [Number, Date],
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, zt),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const o = e.i18n || Qt({
      useScope: e.scope,
      __useComponent: !0
    });
    return gn(e, t, tn, (...n) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      o[vt](...n)
    ));
  }
}), Ro = Qs;
function Hs(e, t) {
  const o = e;
  if (e.mode === "composition")
    return o.__getInstance(t) || e.global;
  {
    const n = o.__getInstance(t);
    return n != null ? n.__composer : e.global.__composer;
  }
}
function Ys(e) {
  const t = (a) => {
    const { instance: c, value: u } = a;
    if (!c || !c.$)
      throw J(W.UNEXPECTED_ERROR);
    const f = Hs(e, c.$), N = vo(u);
    return [
      Reflect.apply(f.t, f, [...Mo(N)]),
      f
    ];
  };
  return {
    created: (a, c) => {
      const [u, f] = t(c);
      se && e.global === f && (a.__i18nWatcher = Nt(f.locale, () => {
        c.instance && c.instance.$forceUpdate();
      })), a.__composer = f, a.textContent = u;
    },
    unmounted: (a) => {
      se && a.__i18nWatcher && (a.__i18nWatcher(), a.__i18nWatcher = void 0, delete a.__i18nWatcher), a.__composer && (a.__composer = void 0, delete a.__composer);
    },
    beforeUpdate: (a, { value: c }) => {
      if (a.__composer) {
        const u = a.__composer, f = vo(c);
        a.textContent = Reflect.apply(u.t, u, [
          ...Mo(f)
        ]);
      }
    },
    getSSRProps: (a) => {
      const [c] = t(a);
      return { textContent: c };
    }
  };
}
function vo(e) {
  if (y(e))
    return { path: e };
  if (F(e)) {
    if (!("path" in e))
      throw J(W.REQUIRED_VALUE, "path");
    return e;
  } else
    throw J(W.INVALID_VALUE);
}
function Mo(e) {
  const { path: t, locale: o, args: n, choice: r, plural: s } = e, a = {}, c = n || {};
  return y(o) && (a.locale = o), Q(r) && (a.plural = r), Q(s) && (a.plural = s), [t, c, a];
}
function Ks(e, t, ...o) {
  const n = F(o[0]) ? o[0] : {};
  (x(n.globalInstall) ? n.globalInstall : !0) && ([Do.name, "I18nT"].forEach((s) => e.component(s, Do)), [Io.name, "I18nN"].forEach((s) => e.component(s, Io)), [Ro.name, "I18nD"].forEach((s) => e.component(s, Ro))), e.directive("t", Ys(t));
}
const Xs = /* @__PURE__ */ ie("global-vue-i18n");
function Js(e = {}, t) {
  const o = __VUE_I18N_LEGACY_API__ && x(e.legacy) ? e.legacy : __VUE_I18N_LEGACY_API__, n = x(e.globalInjection) ? e.globalInjection : !0, r = /* @__PURE__ */ new Map(), [s, a] = Zs(e, o), c = /* @__PURE__ */ ie(process.env.NODE_ENV !== "production" ? "vue-i18n" : "");
  function u(_) {
    return r.get(_) || null;
  }
  function f(_, D) {
    r.set(_, D);
  }
  function N(_) {
    r.delete(_);
  }
  const T = {
    // mode
    get mode() {
      return __VUE_I18N_LEGACY_API__ && o ? "legacy" : "composition";
    },
    // install plugin
    async install(_, ...D) {
      if (process.env.NODE_ENV !== "production" && (_.__VUE_I18N__ = T), _.__VUE_I18N_SYMBOL__ = c, _.provide(_.__VUE_I18N_SYMBOL__, T), F(D[0])) {
        const I = D[0];
        T.__composerExtend = I.__composerExtend, T.__vueI18nExtend = I.__vueI18nExtend;
      }
      let v = null;
      !o && n && (v = ia(_, T.global)), __VUE_I18N_FULL_INSTALL__ && Ks(_, T, ...D), __VUE_I18N_LEGACY_API__ && o && _.mixin(qs(a, a.__composer, T));
      const S = _.unmount;
      if (_.unmount = () => {
        v && v(), T.dispose(), S();
      }, process.env.NODE_ENV !== "production") {
        if (!await vs(_, T))
          throw J(W.CANNOT_SETUP_VUE_DEVTOOLS_PLUGIN);
        const d = Lt();
        if (o) {
          const p = a;
          p.__enableEmitter && p.__enableEmitter(d);
        } else {
          const p = a;
          p[Ne] && p[Ne](d);
        }
        d.on("*", qe);
      }
    },
    // global accessor
    get global() {
      return a;
    },
    dispose() {
      s.stop();
    },
    // @internal
    __instances: r,
    // @internal
    __getInstance: u,
    // @internal
    __setInstance: f,
    // @internal
    __deleteInstance: N
  };
  return T;
}
function Qt(e = {}) {
  const t = we();
  if (t == null)
    throw J(W.MUST_BE_CALL_SETUP_TOP);
  if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__)
    throw J(W.NOT_INSTALLED);
  const o = ea(t), n = oa(o), r = ln(t), s = ta(e, r);
  if (s === "global")
    return un(n, e, r), n;
  if (s === "parent") {
    let u = na(o, t, e.__useComponent);
    return u == null && (process.env.NODE_ENV !== "production" && de(et(pe.NOT_FOUND_PARENT_SCOPE)), u = n), u;
  }
  const a = o;
  let c = a.__getInstance(t);
  if (c == null) {
    const u = Y({}, e);
    "__i18n" in r && (u.__i18n = r.__i18n), n && (u.__root = n), c = jt(u), a.__composerExtend && (c[Ft] = a.__composerExtend(c)), sa(a, t, c), a.__setInstance(t, c);
  }
  return c;
}
function Zs(e, t, o) {
  const n = bn(), r = __VUE_I18N_LEGACY_API__ && t ? n.run(() => kt(e)) : n.run(() => jt(e));
  if (r == null)
    throw J(W.UNEXPECTED_ERROR);
  return [n, r];
}
function ea(e) {
  const t = yn(e.isCE ? Xs : e.appContext.app.__VUE_I18N_SYMBOL__);
  if (!t)
    throw J(e.isCE ? W.NOT_INSTALLED_WITH_PROVIDE : W.UNEXPECTED_ERROR);
  return t;
}
function ta(e, t) {
  return Xe(e) ? "__i18n" in t ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function oa(e) {
  return e.mode === "composition" ? e.global : e.global.__composer;
}
function na(e, t, o = !1) {
  let n = null;
  const r = t.root;
  let s = ra(t, o);
  for (; s != null; ) {
    const a = e;
    if (e.mode === "composition")
      n = a.__getInstance(s);
    else if (__VUE_I18N_LEGACY_API__) {
      const c = a.__getInstance(s);
      c != null && (n = c.__composer, o && n && !n[cn] && (n = null));
    }
    if (n != null || r === s)
      break;
    s = s.parent;
  }
  return n;
}
function ra(e, t = !1) {
  return e == null ? null : t && e.vnode.ctx || e.parent;
}
function sa(e, t, o) {
  let n = null;
  Pn(() => {
    if (process.env.NODE_ENV !== "production" && t.vnode.el) {
      t.vnode.el.__VUE_I18N__ = o, n = Lt();
      const r = o;
      r[Ne] && r[Ne](n), n.on("*", qe);
    }
  }, t), Cn(() => {
    const r = o;
    process.env.NODE_ENV !== "production" && t.vnode.el && t.vnode.el.__VUE_I18N__ && (n && n.off("*", qe), r[We] && r[We](), delete t.vnode.el.__VUE_I18N__), e.__deleteInstance(t);
    const s = r[Ft];
    s && (s(), delete r[Ft]);
  }, t);
}
const aa = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], Fo = ["t", "rt", "d", "n", "tm", "te"];
function ia(e, t) {
  const o = /* @__PURE__ */ Object.create(null);
  return aa.forEach((r) => {
    const s = Object.getOwnPropertyDescriptor(t, r);
    if (!s)
      throw J(W.UNEXPECTED_ERROR);
    const a = Nn(s.value) ? {
      get() {
        return s.value.value;
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      set(c) {
        s.value.value = c;
      }
    } : {
      get() {
        return s.get && s.get();
      }
    };
    Object.defineProperty(o, r, a);
  }), e.config.globalProperties.$i18n = o, Fo.forEach((r) => {
    const s = Object.getOwnPropertyDescriptor(t, r);
    if (!s || !s.value)
      throw J(W.UNEXPECTED_ERROR);
    Object.defineProperty(e.config.globalProperties, `$${r}`, s);
  }), () => {
    delete e.config.globalProperties.$i18n, Fo.forEach((r) => {
      delete e.config.globalProperties[`$${r}`];
    });
  };
}
ys();
Qr(Cr);
Hr(qr);
Yr(zo);
if (process.env.NODE_ENV !== "production" || __INTLIFY_PROD_DEVTOOLS__) {
  const e = be();
  e.__INTLIFY__ = !0, Sr(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
process.env.NODE_ENV;
var ca = {
  name: "en",
  el: {
    breadcrumb: {
      label: "Breadcrumb"
    },
    colorpicker: {
      confirm: "OK",
      clear: "Clear",
      defaultLabel: "color picker",
      description: "current color is {color}. press enter to select a new color.",
      alphaLabel: "pick alpha value"
    },
    datepicker: {
      now: "Now",
      today: "Today",
      cancel: "Cancel",
      clear: "Clear",
      confirm: "OK",
      dateTablePrompt: "Use the arrow keys and enter to select the day of the month",
      monthTablePrompt: "Use the arrow keys and enter to select the month",
      yearTablePrompt: "Use the arrow keys and enter to select the year",
      selectedDate: "Selected date",
      selectDate: "Select date",
      selectTime: "Select time",
      startDate: "Start Date",
      startTime: "Start Time",
      endDate: "End Date",
      endTime: "End Time",
      prevYear: "Previous Year",
      nextYear: "Next Year",
      prevMonth: "Previous Month",
      nextMonth: "Next Month",
      year: "",
      month1: "January",
      month2: "February",
      month3: "March",
      month4: "April",
      month5: "May",
      month6: "June",
      month7: "July",
      month8: "August",
      month9: "September",
      month10: "October",
      month11: "November",
      month12: "December",
      week: "week",
      weeks: {
        sun: "Sun",
        mon: "Mon",
        tue: "Tue",
        wed: "Wed",
        thu: "Thu",
        fri: "Fri",
        sat: "Sat"
      },
      weeksFull: {
        sun: "Sunday",
        mon: "Monday",
        tue: "Tuesday",
        wed: "Wednesday",
        thu: "Thursday",
        fri: "Friday",
        sat: "Saturday"
      },
      months: {
        jan: "Jan",
        feb: "Feb",
        mar: "Mar",
        apr: "Apr",
        may: "May",
        jun: "Jun",
        jul: "Jul",
        aug: "Aug",
        sep: "Sep",
        oct: "Oct",
        nov: "Nov",
        dec: "Dec"
      }
    },
    inputNumber: {
      decrease: "decrease number",
      increase: "increase number"
    },
    select: {
      loading: "Loading",
      noMatch: "No matching data",
      noData: "No data",
      placeholder: "Select"
    },
    mention: {
      loading: "Loading"
    },
    dropdown: {
      toggleDropdown: "Toggle Dropdown"
    },
    cascader: {
      noMatch: "No matching data",
      loading: "Loading",
      placeholder: "Select",
      noData: "No data"
    },
    pagination: {
      goto: "Go to",
      pagesize: "/page",
      total: "Total {total}",
      pageClassifier: "",
      page: "Page",
      prev: "Go to previous page",
      next: "Go to next page",
      currentPage: "page {pager}",
      prevPages: "Previous {pager} pages",
      nextPages: "Next {pager} pages",
      deprecationWarning: "Deprecated usages detected, please refer to the el-pagination documentation for more details"
    },
    dialog: {
      close: "Close this dialog"
    },
    drawer: {
      close: "Close this dialog"
    },
    messagebox: {
      title: "Message",
      confirm: "OK",
      cancel: "Cancel",
      error: "Illegal input",
      close: "Close this dialog"
    },
    upload: {
      deleteTip: "press delete to remove",
      delete: "Delete",
      preview: "Preview",
      continue: "Continue"
    },
    slider: {
      defaultLabel: "slider between {min} and {max}",
      defaultRangeStartLabel: "pick start value",
      defaultRangeEndLabel: "pick end value"
    },
    table: {
      emptyText: "No Data",
      confirmFilter: "Confirm",
      resetFilter: "Reset",
      clearFilter: "All",
      sumText: "Sum"
    },
    tour: {
      next: "Next",
      previous: "Previous",
      finish: "Finish"
    },
    tree: {
      emptyText: "No Data"
    },
    transfer: {
      noMatch: "No matching data",
      noData: "No data",
      titles: ["List 1", "List 2"],
      filterPlaceholder: "Enter keyword",
      noCheckedFormat: "{total} items",
      hasCheckedFormat: "{checked}/{total} checked"
    },
    image: {
      error: "FAILED"
    },
    pageHeader: {
      title: "Back"
    },
    popconfirm: {
      confirmButtonText: "Yes",
      cancelButtonText: "No"
    },
    carousel: {
      leftArrow: "Carousel arrow left",
      rightArrow: "Carousel arrow right",
      indicator: "Carousel switch to index {index}"
    }
  }
}, _n = {
  name: "zh-cn",
  el: {
    breadcrumb: {
      label: "面包屑"
    },
    colorpicker: {
      confirm: "确定",
      clear: "清空",
      defaultLabel: "颜色选择器",
      description: "当前颜色 {color}，按 Enter 键选择新颜色",
      alphaLabel: "选择透明度的值"
    },
    datepicker: {
      now: "此刻",
      today: "今天",
      cancel: "取消",
      clear: "清空",
      confirm: "确定",
      dateTablePrompt: "使用方向键与 Enter 键可选择日期",
      monthTablePrompt: "使用方向键与 Enter 键可选择月份",
      yearTablePrompt: "使用方向键与 Enter 键可选择年份",
      selectedDate: "已选日期",
      selectDate: "选择日期",
      selectTime: "选择时间",
      startDate: "开始日期",
      startTime: "开始时间",
      endDate: "结束日期",
      endTime: "结束时间",
      prevYear: "前一年",
      nextYear: "后一年",
      prevMonth: "上个月",
      nextMonth: "下个月",
      year: "年",
      month1: "1 月",
      month2: "2 月",
      month3: "3 月",
      month4: "4 月",
      month5: "5 月",
      month6: "6 月",
      month7: "7 月",
      month8: "8 月",
      month9: "9 月",
      month10: "10 月",
      month11: "11 月",
      month12: "12 月",
      weeks: {
        sun: "日",
        mon: "一",
        tue: "二",
        wed: "三",
        thu: "四",
        fri: "五",
        sat: "六"
      },
      weeksFull: {
        sun: "星期日",
        mon: "星期一",
        tue: "星期二",
        wed: "星期三",
        thu: "星期四",
        fri: "星期五",
        sat: "星期六"
      },
      months: {
        jan: "一月",
        feb: "二月",
        mar: "三月",
        apr: "四月",
        may: "五月",
        jun: "六月",
        jul: "七月",
        aug: "八月",
        sep: "九月",
        oct: "十月",
        nov: "十一月",
        dec: "十二月"
      }
    },
    inputNumber: {
      decrease: "减少数值",
      increase: "增加数值"
    },
    select: {
      loading: "加载中",
      noMatch: "无匹配数据",
      noData: "无数据",
      placeholder: "请选择"
    },
    dropdown: {
      toggleDropdown: "切换下拉选项"
    },
    mention: {
      loading: "加载中"
    },
    cascader: {
      noMatch: "无匹配数据",
      loading: "加载中",
      placeholder: "请选择",
      noData: "暂无数据"
    },
    pagination: {
      goto: "前往",
      pagesize: "条/页",
      total: "共 {total} 条",
      pageClassifier: "页",
      page: "页",
      prev: "上一页",
      next: "下一页",
      currentPage: "第 {pager} 页",
      prevPages: "向前 {pager} 页",
      nextPages: "向后 {pager} 页",
      deprecationWarning: "你使用了一些已被废弃的用法，请参考 el-pagination 的官方文档"
    },
    dialog: {
      close: "关闭此对话框"
    },
    drawer: {
      close: "关闭此对话框"
    },
    messagebox: {
      title: "提示",
      confirm: "确定",
      cancel: "取消",
      error: "输入的数据不合法!",
      close: "关闭此对话框"
    },
    upload: {
      deleteTip: "按 Delete 键可删除",
      delete: "删除",
      preview: "查看图片",
      continue: "继续上传"
    },
    slider: {
      defaultLabel: "滑块介于 {min} 至 {max}",
      defaultRangeStartLabel: "选择起始值",
      defaultRangeEndLabel: "选择结束值"
    },
    table: {
      emptyText: "暂无数据",
      confirmFilter: "筛选",
      resetFilter: "重置",
      clearFilter: "全部",
      sumText: "合计"
    },
    tour: {
      next: "下一步",
      previous: "上一步",
      finish: "结束导览"
    },
    tree: {
      emptyText: "暂无数据"
    },
    transfer: {
      noMatch: "无匹配数据",
      noData: "无数据",
      titles: ["列表 1", "列表 2"],
      filterPlaceholder: "请输入搜索内容",
      noCheckedFormat: "共 {total} 项",
      hasCheckedFormat: "已选 {checked}/{total} 项"
    },
    image: {
      error: "加载失败"
    },
    pageHeader: {
      title: "返回"
    },
    popconfirm: {
      confirmButtonText: "确定",
      cancelButtonText: "取消"
    },
    carousel: {
      leftArrow: "上一张幻灯片",
      rightArrow: "下一张幻灯片",
      indicator: "幻灯片切换至索引 {index}"
    }
  }
}, la = {
  name: "zh-tw",
  el: {
    breadcrumb: {
      label: "面包屑"
    },
    colorpicker: {
      confirm: "確認",
      clear: "清空",
      defaultLabel: "色彩選擇器",
      description: "目前色彩為 {color}。按一下 Enter 以選擇新色彩。",
      alphaLabel: "選擇透明度的值"
    },
    datepicker: {
      now: "現在",
      today: "今天",
      cancel: "取消",
      clear: "清空",
      confirm: "確認",
      dateTablePrompt: "使用方向鍵與 Enter 鍵以選擇日期",
      monthTablePrompt: "使用方向鍵與 Enter 鍵以選擇月份",
      yearTablePrompt: "使用方向鍵與 Enter 鍵以選擇年份",
      selectedDate: "已選日期",
      selectDate: "選擇日期",
      selectTime: "選擇時間",
      startDate: "開始日期",
      startTime: "開始時間",
      endDate: "結束日期",
      endTime: "結束時間",
      prevYear: "前一年",
      nextYear: "後一年",
      prevMonth: "上個月",
      nextMonth: "下個月",
      year: "年",
      month1: "1 月",
      month2: "2 月",
      month3: "3 月",
      month4: "4 月",
      month5: "5 月",
      month6: "6 月",
      month7: "7 月",
      month8: "8 月",
      month9: "9 月",
      month10: "10 月",
      month11: "11 月",
      month12: "12 月",
      weeks: {
        sun: "日",
        mon: "一",
        tue: "二",
        wed: "三",
        thu: "四",
        fri: "五",
        sat: "六"
      },
      weeksFull: {
        sun: "星期日",
        mon: "星期一",
        tue: "星期二",
        wed: "星期三",
        thu: "星期四",
        fri: "星期五",
        sat: "星期六"
      },
      months: {
        jan: "一月",
        feb: "二月",
        mar: "三月",
        apr: "四月",
        may: "五月",
        jun: "六月",
        jul: "七月",
        aug: "八月",
        sep: "九月",
        oct: "十月",
        nov: "十一月",
        dec: "十二月"
      }
    },
    inputNumber: {
      decrease: "減少數值",
      increase: "增加數值"
    },
    select: {
      loading: "載入中",
      noMatch: "無相符資料",
      noData: "無資料",
      placeholder: "請選擇"
    },
    mention: {
      loading: "載入中"
    },
    dropdown: {
      toggleDropdown: "切換下拉選單"
    },
    cascader: {
      noMatch: "無相符資料",
      loading: "載入中",
      placeholder: "請選擇",
      noData: "無資料"
    },
    pagination: {
      goto: "前往",
      pagesize: "項/頁",
      total: "共 {total} 項",
      pageClassifier: "頁",
      page: "頁",
      prev: "上一頁",
      next: "下一頁",
      currentPage: "第 {pager} 頁",
      prevPages: "向前 {pager} 頁",
      nextPages: "向後 {pager} 頁",
      deprecationWarning: "偵測到已過時的使用方式，請參閱 el-pagination 說明文件以了解更多資訊"
    },
    dialog: {
      close: "關閉此對話框"
    },
    drawer: {
      close: "關閉此對話框"
    },
    messagebox: {
      title: "提示",
      confirm: "確定",
      cancel: "取消",
      error: "輸入的資料不符合規定!",
      close: "關閉此對話框"
    },
    upload: {
      deleteTip: "按 Delete 鍵以刪除",
      delete: "刪除",
      preview: "查看圖片",
      continue: "繼續上傳"
    },
    slider: {
      defaultLabel: "滑桿介於 {min} 至 {max}",
      defaultRangeStartLabel: "選擇起始值",
      defaultRangeEndLabel: "選擇結束值"
    },
    table: {
      emptyText: "暫無資料",
      confirmFilter: "篩選",
      resetFilter: "重置",
      clearFilter: "全部",
      sumText: "合計"
    },
    tour: {
      next: "下一步",
      previous: "上一步",
      finish: "結束導覽"
    },
    tree: {
      emptyText: "暫無資料"
    },
    transfer: {
      noMatch: "無相符資料",
      noData: "無資料",
      titles: ["列表 1", "列表 2"],
      filterPlaceholder: "請輸入搜尋內容",
      noCheckedFormat: "共 {total} 項",
      hasCheckedFormat: "已選 {checked}/{total} 項"
    },
    image: {
      error: "載入失敗"
    },
    pageHeader: {
      title: "返回"
    },
    popconfirm: {
      confirmButtonText: "確認",
      cancelButtonText: "取消"
    },
    carousel: {
      leftArrow: "上一張投影片",
      rightArrow: "下一張投影片",
      indicator: "投影片切換至索引 {index}"
    }
  }
};
const ua = "语系", da = "欢迎进入新代科技SynFactory系统", ma = "请于侧边栏选择您欲进入的工作页面", pa = "加载中", fa = "确认", ga = "取消", _a = "功能连线失败!您的网路状态可能不稳定，请确认网路连线正常后重新尝试。若仍无法使用烦请联络系统管理员。", $a = "生产管理", ha = "提交", ba = "销售订单", Ea = "生产工单", Ta = "装配工单", Na = "系统配置", ya = "你好", Pa = "用户", Ca = "工单报工", Sa = "任务", Da = "报工", Ia = "部门管理", Ra = "工厂", va = "基础数据", Ma = "产品数据", Fa = "物料清单", Oa = "计量单位", ka = "不良原因设定", xa = "工序", wa = "产品工艺", Aa = "工艺路线管理", La = "工序管理", Ba = "主页", Wa = "登出", Ua = "登录", qa = "每列", Va = "笔", ja = "姓名", Ga = "状态", za = "帐号", Qa = "密码", Ha = "查询", Ya = "身份", Ka = "角色", Xa = "新增用户", Ja = "操作", Za = "序号", ei = "手机号", ti = "部门名称", oi = "职位", ni = "编辑", ri = "权限设置", si = "班别", ai = "角色管理", ii = "角色名称", ci = "新增", li = "创建人员", ui = "创建时间", di = "角色描述", mi = "新增角色", pi = "编辑角色", fi = "角色人员设定", gi = "角色资讯", _i = "新增人员", $i = "人员", hi = "复选", bi = "人员列表", Ei = "工号", Ti = "新增班制", Ni = "休息时间表", yi = "班制名称", Pi = "默认班制", Ci = "轮班名称", Si = "轮班时间", Di = "编辑与删除", Ii = "次日", Ri = "新增休息时间", vi = "编辑休息时间", Mi = "班制", Fi = "时间区段", Oi = "休息开始", ki = "休息结束", xi = "备注说明", wi = "必填", Ai = "字串长度不可超过50字元", Li = "时间区间", Bi = "类型", Wi = "编修班制", Ui = "请选择班制", qi = "编辑轮班时间", Vi = "轮班开始时间", ji = "轮班结束时间", Gi = "一班制", zi = "两班制", Qi = "三班制", Hi = "四班制", Yi = "系统信息", Ki = "工艺管理", Xi = "报工记录", Ji = "人员管理", Zi = "人员管理(超管)", ec = "保存", tc = "取消", oc = "首尾不能有空格", nc = "新增部门", rc = "编辑部门", sc = "是否启用", ac = "启用", ic = "停用", cc = "全部", lc = "已完成", uc = "未完成", dc = "订单编号", mc = "交期", pc = "合同编号", fc = "客户名称", gc = "工单数", _c = "新增成功", $c = "修改成功", hc = "工单", bc = "物料编号", Ec = "物料名称", Tc = "提交错误", Nc = "新增班制失败", yc = "存在新增失败的轮班", Pc = "存在编辑失败的轮班", Cc = "未派工", Sc = "已开工", Dc = "未开工", Ic = "逾期开工", Rc = "逾期完工", vc = "已完工", Mc = "已关闭", Fc = "待再加工", Oc = "调机中", kc = "异常处理中", xc = "暂停加工", wc = "工艺路线", Ac = "清除全部", Lc = "生产工单号输入错误", Bc = "子工单号不得为空", Wc = "物料编号、工艺路线、工序不得为空", Uc = "标准参数", qc = "工艺档案", Vc = "主档案", jc = "副档案", Gc = "档案名称", zc = "档案类型", Qc = "自定义栏位", Hc = "产品", Yc = "预览", Kc = "其他档案", Xc = "串接同步", Jc = "档案路径错误", Zc = "预览不支援此格式", el = "工单号码", tl = "工位子工单号", ol = "串查", nl = "尚无资料", rl = "工序", sl = "路径工序ID", al = "设备/工位", il = "设备", cl = "搜寻", ll = "提交失败", ul = "标准工时", dl = "大", ml = "中", pl = "小", fl = "客户名称", gl = "订单预交日", _l = "需求件数", $l = "不能为空", hl = "工序名称", bl = "工序代码", El = "子工单号", Tl = "预计开工时间不能晚于预计完工时间", Nl = "预计完工时间不能早于预计开工时间", yl = "排序设定", Pl = "递增", Cl = "递减", Sl = "人员", Dl = "开工时间", Il = "完工时间", Rl = "总计", vl = "实际执行人员", Ml = "生产数量", Fl = "良品数", Ol = "不良品数", kl = "更多信息", xl = "不良原因记录", wl = "不良原因", Al = "不良原因数量", Ll = "我的工单", Bl = "手动报工", Wl = "计划时间", Ul = "剩余需求件数", ql = "总需求件数", Vl = "开工", jl = "暂停", Gl = "完工", zl = "指派", Ql = "工作规范", Hl = "错误", Yl = "代码", Kl = "不良原因名称", Xl = "新增不良原因", Jl = "备注", Zl = "是否启用", eu = "操作", tu = "停用栏位提醒", ou = "确认停用", nu = "禁止输入空格", ru = "只能输入英数字", su = "不可超过20个字符", au = "不可超过50个字符", iu = "类型不可重复", cu = "编辑不良原因", lu = "显示停用项目", uu = "修改成功", du = "修改失败", mu = "加载更多", pu = "请求失败", fu = "请求成功", gu = "代码不可重复", _u = "请选择", $u = "预计开工时间区间", hu = "关闭", bu = "Excel汇出", Eu = "列配置", Tu = "良品数", Nu = "不良品数", yu = "加工开始时间", Pu = "加工结束时间", Cu = "未选择日期区间", Su = "数量", Du = "工序子工单号码", Iu = "预计开工时间区间", Ru = "需求工件数应大于0", vu = "良品总数", Mu = "不良品总数", Fu = "点击“+”新增不良原因，否则将不会被新增", Ou = "选择不良品原因", ku = "输入不良品数", xu = "选择部门", wu = "选择人员", Au = "自动生成生产工单号", Lu = "维护工艺路线", Bu = "数值需要为大于0的整数", Wu = "数值需要为整数", Uu = "无品名资料", qu = "无规格型号", Vu = "新增失败", ju = "请检查含有（*）的必填项", Gu = "工序为空", zu = "开工成功", Qu = "完工成功", Hu = "暂停成功", Yu = "指派成功", Ku = "工单流转卡", Xu = "工序进度", Ju = "建立工单", Zu = "预计执行人员", ed = "需求件数不得为零或负数", td = "指派人员", od = "指派失败", nd = "请选择不良原因", rd = "报工成功", sd = "报工失败", ad = "数值不得为零或负数", id = "总加工数", cd = "生产数量不得小于不良品数", ld = "生产数量应大于0", ud = "操作人员", dd = "工单状态", md = "进阶搜索", pd = "更多", fd = "打印", gd = "新增计划", _d = "派发工单", $d = "查看进度", hd = "执行中", bd = "编辑计划", Ed = "相关工单任务将一并删除，是否确认执行?", Td = "资料汇入", Nd = "Excel模板", yd = "Excel汇入", Pd = "不良原因名称重复", Cd = "不良原因模板", Sd = "汇入失败", Dd = "汇入档案类型须为(.xlsx)或(.xls)档", Id = "excel表单无资料，请重新填写后上传", Rd = "EXCEL模板与系统语系不一致或不符合标准EXCEL格式", vd = "汇入资料检查", Md = "总条数", Fd = "成功", Od = "失败", kd = "异常结果汇出", xd = "以下为导入失败的不良原因明细", wd = "注意", Ad = "失败原因", Ld = "检查结果", Bd = "数据已存在！", Wd = "空", Ud = "不是英数字", qd = "长度超过", Vd = "不可含有空格", jd = "重复", Gd = "输入格式正确，汇入请求失败", zd = "条全部汇入成功", Qd = "提交数据预览", Hd = "请求结果", Yd = "Excel资料笔数限制为500", Kd = "订单编号为空", Xd = "订单编号、生产工单号最大50位", Jd = "物料编号、工艺路线不得为空", Zd = "工序不存在", em = "工艺路线不存在", tm = "物料编号不存在", om = "工序子工单需求件数应为大于0的整数", nm = "工单需求件数应为大于0的整数", rm = "工号不存在", sm = "工序子工单", am = "派工成功", im = "派工失败", cm = "请确认您选择的工单状态为未派工，才可进行工单派送", lm = "请选择未派工的工单", um = "生产工单报表", dm = "汇入成功", mm = "产品管理", pm = "请输入物料编号", fm = "请输入物料名称", gm = "产品类型", _m = "新增产品", $m = "Excel汇入", hm = "Excel模板", bm = "产品类型管理", Em = "停用", Tm = "规格型号", Nm = "单位", ym = "产品属性", Pm = "产品状态", Cm = "供应商名称", Sm = "说明", Dm = "是否删除产品", Im = "删除产品", Rm = "产品汇入模板", vm = "自制件", Mm = "采购件", Fm = "无", Om = "请输入", km = "必填项不能为空", xm = "长度不能超过20", wm = "长度不能超过50", Am = "长度不能超过80", Lm = "长度不能超过100", Bm = "长度不能超过200", Wm = "编辑成功", Um = "编辑失败", qm = "新增失败！物料编号重复。", Vm = "编辑产品", jm = "成品", Gm = "半成品", zm = "原材料", Qm = "刀具", Hm = "半成品", Ym = "模具", Km = "模具", Xm = "产品属性格式错误，可选：自制件、采购件、无", Jm = "保存成功", Zm = "保存失败", ep = "非Excel文件", tp = "Excel为空", op = "表头不正确", np = "产品类型列表", rp = "预设不可删除", sp = "类型名称", ap = "数据重复", ip = "是否删除产品类型？", cp = "产品类型已被使用", lp = "删除成功", up = "删除失败", dp = "物料编号格式错误", mp = "物料名称格式错误", pp = "规格型号格式错误", fp = "单位格式错误", gp = "产品类型格式错误", _p = "供应商名称格式错误", $p = "产品属性格式错误，可选：自制件、采购件、无", hp = "说明格式错误", bp = "导入成功", Ep = "以下为导入失败的产品明细", Tp = "新增工序", Np = "自制", yp = "外包", Pp = "删除提醒", Cp = "工序类型", Sp = "制造类型", Dp = "加工工序", Ip = "检验工序", Rp = "组装工序", vp = "运输工序", Mp = "确认删除工序", Fp = "该工序已被使用，无法删除!", Op = "删除失败!", kp = "工序汇入模板", xp = "工序代码不得重复", wp = "保存失败", Ap = "必填项不能为空", Lp = "工序代码格式错误", Bp = "工序名称格式错误", Wp = "工序类型格式错误", Up = "制造类型格式错误", qp = "导入成功", Vp = "非Excel文件", jp = "Excel为空", Gp = "表头不正确", zp = "请输入", Qp = "工艺路线名称", Hp = "新增工艺", Yp = "编辑工艺", Kp = "预设路径", Xp = "工序数量", Jp = "是", Zp = "否", ef = "确认删除工艺路线", tf = "工艺汇入模板", of = "同一个产品下，该路径名称已存在", nf = "物料编号不能为空", rf = "工艺路线名称不能为空", sf = "工艺路线名称格式错误", af = "物料编号不存在", cf = "工序不能为空", lf = "工序不存在", uf = "以下为导入失败的工艺模板明细", df = "是否为预设路径", mf = "储存相关栏位", pf = "添加工序", ff = "清空工序", gf = "工艺的工序信息支援实时保存", _f = "请选择档案", $f = "工序顺序", hf = "档案设定", bf = "排序", Ef = "请选择工序", Tf = "资料重复", Nf = "工艺路线名称或编号不得重复！", yf = "删除路径工序", Pf = "只能输入英文和数字", Cf = "资料重复", Sf = "编辑工序", Df = "档案上传", If = "删除档案", Rf = "档案大小", vf = "上传者", Mf = "确认删除档案", Ff = "图纸", Of = "通用规范", kf = "检验规范", xf = "刀具规范", wf = "加工程式", Af = "物料", Lf = "其他", Bf = "选择档案", Wf = "上传时间", Uf = "上传中", qf = "上传成功", Vf = "上传失败", jf = "档案重复", Gf = "上传状态", zf = "工序关联", Qf = "工序关联", Hf = "编辑工序关联", Yf = "以下为导入失败的工序明细", Kf = "以下为导入失败的工单明细", Xf = "MES管理", Jf = "档案管理", Zf = "异常失败内容汇出", eg = "每页质料数", tg = "当前未上传数据", og = "请先清空内容", ng = "扫一扫功能仅支持https的域名", rg = "生产工单号为空", sg = "工单的需求工件数为空或为0", ag = "工单的需求工件数不得小于0", ig = "工序的需求工件数不得小于0", cg = "工序的需求工件数为空或为0", lg = "工单数值须为整数不得有小数点", ug = "工序数值须为整数不得有小数点", dg = "工艺路线为空", mg = "物料编号为空", pg = "第【{index}】行中有失败项", fg = "第【{index}】行", gg = "工序信息修改成功", _g = "清空", $g = "只可输入中文、英文、数字", hg = "附件类型不正确！支持格式", bg = "附件大小超过10MB！", Eg = "字串长度不可超过20字元", Tg = "字串长度不可超过50字元", Ng = "字串长度不可超过15字元", yg = "表单类别", Pg = "表单名称", Cg = "表单编号", Sg = "自定义字段查询失败", Dg = "附加表单", Ig = "填写", Rg = "必填项文档不能为空", vg = "请输入数字", Mg = "暂无可用非联网设备，请前往【设定】模组下的设备设定页面中维护一个其他设备", Fg = "暂无可用非联网设备，请前往PC端【设定】模组下的设备设定页面中维护一个其他设备", Og = "报工数量", kg = "点击修改", xg = "添加不良品数不能为0", wg = "数量为0代表删除该条记录，是否继续？", Ag = "开工时间应小于等于加工开始", Lg = "开工时间应小于等于加工结束", Bg = "开工时间应小于等于完工时间", Wg = "加工开始应大于等于开工时间", Ug = "加工开始应小于等于加工结束", qg = "加工开始应小于等于完工时间", Vg = "加工结束应大于等于加工开始", jg = "加工结束应小于等于完工时间", Gg = "加工结束应大于等于开工时间", zg = "完工时间应大于等于加工结束", Qg = "完工时间应大于等于加工开始", Hg = "完工时间应大于等于开工时间", Yg = "报工修改记录", Kg = "报工记录修改", Xg = "后站工序报工总数 <= 前站工序报工总数", Jg = "手动报工限制设定", Zg = "报工限制设定", e_ = "基础设定", t_ = "获取设备信息失败", o_ = "最优先", n_ = "优先", r_ = "次要", s_ = "最次要", a_ = "正常", i_ = "重要排序", c_ = "当前工单暂无报工记录，请确认是否完工？", l_ = "修改时间", u_ = "修改人员", d_ = "修改项目", m_ = "修改内容", p_ = "原始内容", f_ = "生产用时(时)", g_ = "请至少指派一位人员！", __ = "当前工单已被开工，无需重复开工", $_ = "当前工单已完工，不可再次开工", h_ = "当前工单已被完工，无需重复操作", b_ = "当前工单尚未开工过，无法完工", E_ = "当前工单已被暂停，无需重复操作", T_ = "当前工单不是开工状态，无法暂停", N_ = "当前工单状态已经不是开工中，不可报工", y_ = "请输入正确的时间", P_ = "表单填写记录", C_ = "填写人", S_ = "填写时间", D_ = "自定义表单设定", I_ = "表单设定", R_ = "关联成功", v_ = "请选择物料编号", M_ = "图纸", F_ = "通用规范", O_ = "检验规范", k_ = "刀具规范", x_ = "加工程式", w_ = "物料", A_ = "其他", L_ = "下载档案", B_ = "当前指派人员", W_ = "已被指派", U_ = "需求工件数", q_ = "报工数量不可为0", V_ = "查看", j_ = "数值不得为负数", G_ = "栏位名称含有（*）为必填栏位，请按照规范完整填写", z_ = "工序展开", Q_ = "选择日期不可超出三个月范围", H_ = "选择日期不可超出一个月范围", Y_ = "档案下载", K_ = "规格型号", X_ = "不良统计报表汇出", J_ = "报工", Z_ = "统计维度", e$ = "规格型号", t$ = "无法拆解", o$ = "审核状态", n$ = "审核人", r$ = "审核时间区间", s$ = "审核时间", a$ = "审核通过", i$ = "报工备注", c$ = "已审核", l$ = "未审核", u$ = "待审核记录", d$ = "【注意】此处针对全局设定，开启审核后，所有报工记录均需要审核才能生效！", m$ = "开启审核", p$ = "关闭审核", f$ = "工单报工审核设定", g$ = "报工审核", _$ = "开启后，对应工序的工单报工记录将需要进行审核，审核时支持修改，修改后数据更新", $$ = "若关闭审核，则所有的报工记录将默认审核通过，是否确认关闭？", h$ = "审核通过", b$ = "取消审核", E$ = "实际报工人员", T$ = "审核成功", N$ = "不良品率", y$ = "不良品占比", P$ = "占比", C$ = "不良统计", S$ = "获取审核状态失败", D$ = "自定义表单", I$ = "档案预览", R$ = "实际报工人员", v$ = "拖拽排序", M$ = "是否确认完工？", F$ = "当前工序尚未达到需求工件数，是否强制完工？", O$ = "强制完工", k$ = "当前存在未审核的报工记录，是否确认完工？", x$ = "本次报工后，当前工序的报工数量将超过需求工件数，是否确认报工？", w$ = "当前已报工数量为0，是否确定完工？", A$ = "批量打印", L$ = "选择打印模板", B$ = "工单二维码", W$ = "工单流转卡", U$ = "批次数量", q$ = "工序列表", V$ = "工单汇出预览", j$ = "请先选择需要打印的工单", G$ = "工序二维码", z$ = "取得子工单资讯失败", Q$ = "取得特定工单序号管理资料失败", H$ = "取得工单所有序号失败", Y$ = "工序子工单号", K$ = "不可有空白字元", X$ = "后站工序报工总数<=前站工序报工总数", J$ = "开启关键工序卡控，关键工序的前站所有工序报工数不做任何限制；关键工序后站报工总数不能大于关键工序报工总数", Z$ = "前站工序状态完工，后道工序才能开工", eh = "开启关键工序卡控，关键工序的前站所有工序报工数不做任何限制；关键工序不完工，关键工序的后站所有工序无法开工", th = "工序报工数量卡控", oh = "工序开工状态卡控", nh = "前后站工序卡控", rh = "关键工序卡控", sh = "关键工序", ah = "报工失败！", ih = "已开启前后站工序数量卡控，后站工序报工总数不可超过前站！", ch = "已开启关键工序的数量卡控，关键工序后站报工总数不能超过关键工序！", lh = "开工失败！", uh = "已开启前后站工序状态卡控，前道工序状态完工，后道工序才能开工！", dh = "已开启关键工序状态卡控，关键工序完工，后站工序才能开工！", mh = "关键工序", ph = "关键工序输入不符合要求，请输入'是'或'否'", fh = "设定", gh = "栏配置", _h = "恢复预设", $h = "工单层级", hh = "工序层级", bh = "工序资源层级", Eh = "显示栏位不得超过18个栏位", Th = "显示栏位不得超过7个栏位", Nh = "设定成功", yh = "工单层级显示栏位不得少于2个栏位", Ph = "工单下派至现场工单报工", Ch = "订单分享", Sh = "请先勾选要进行分享的订单！", Dh = "当前勾选工单属于不同订单，请勾选相同订单下的工单分享！", Ih = "订单追踪二维码", Rh = "下载", vh = "订单进度", Mh = "订单追踪", Fh = "不可超过250个字符", Oh = "工艺备注", kh = "最后更新时间", xh = "工艺备注", wh = "部门", Ah = "已停用", Lh = "计划完工日", Bh = "预计时间", Wh = "关闭扫码", Uh = "设备群组", qh = "设备/工位", Vh = "已停用", jh = "无机群", Gh = "工资计算失败", zh = "若开启不开工直接报工设定，则手动报工限制设定将会失效，是否确认开启？", Qh = "开启", Hh = "关闭", Yh = "【注意】此处针对MES全局设定！", Kh = "不开工直接报工设定", Xh = "工序子工单状态", Jh = "报工时间区间", Zh = "完工时间区间", eb = "仅显示[我的工单]", tb = "仅显示[我的记录]", ob = "加工结束时间区间", nb = "最大筛选时间区间不可超过1年", rb = "可能有其他用户正在审核，请刷新后操作", sb = "代报工功能", ab = "工单自定义设定", ib = "报工自定义设定", cb = "新增自定义字段", lb = "编辑自定义字段", ub = "展示停用字段", db = "最多可支持添加80个（不包含停用）", mb = "批量操作", pb = "取消批量操作", fb = "批量启用", gb = "批量停用", _b = "拖拽排序", $b = "字段名称", hb = "字段类型", bb = "项次", Eb = "字段属性", Tb = "引导文字", Nb = "请输入栏位填写时的引导文字", yb = "文本", Pb = "数字", Cb = "日期", Sb = "复制", Db = "复制", Ib = "复制新增工艺路线", Rb = "若产品预设路径已存在则不可修改", vb = "一个路径底下一定要有一个工序", Mb = "工单汇入模板", Fb = "工单及工序汇入模板", Ob = "Excel模板填写说明：", kb = "1.相同订单的客户名称与订单预交日需要相同，若相同订单号的工单的客户名称与订单预交日不同，则默认以第一个工单的相关数据覆盖", xb = "2.生产工单号不可重复，若不输入，则汇入后自动生成", wb = "3.重要排序输入数字（0-4），数字越大，优先级越高", Ab = "4.工艺路线栏位输入对应的工艺路线名称", Lb = "5.工序栏位填写内容是工序顺序（数字），需要是工艺路线中已维护的工序", Bb = "6.工序的预计执行人员（工号）若有多个，则用英文逗号隔开", Wb = "7.每个工单，工艺路线中有几个工序，数据就有几行", Ub = "一个产品工艺，有几个工序，汇入文件中就需要有几行数据", qb = "一个产品工艺，多行数据中，“是否为预设路径”栏位填值取每组物料编号的第一个，若不填则全部默认为“否”", Vb = "系统将自动按照汇入文件中，每个物料对应的工序顺序，转化为系统中产品工艺的工序顺序", jb = "填写说明", Gb = "选择汇入模板", zb = "仅汇入工单", Qb = "汇入工单及工序明细", Hb = "生产工单工单汇入模板", Yb = "生产工单工单及工序汇入模板", Kb = "重要排序为空", Xb = "汇入档案类型须为(.xlsx)档", Jb = "相同生产工单号的工序重复", Zb = "含有未通过校验，请检查", eE = "工艺路线自定义", tE = "跳转至第", oE = "页", nE = "新增工单", rE = "编辑工单", sE = "工单建立", aE = "基本栏位", iE = "请选择自定义字段", cE = "良品数", lE = "不良品数", uE = "设备生产数量", dE = "基本报工栏位填写", mE = "自定义报工栏位填写", pE = "自定义表单填写", fE = "基本栏位修改", gE = "自定义栏位修改", _E = "报工自定义记录", $E = "自定义栏位名称", hE = "自定义栏位记录", bE = "工单【{arr}】可用库存不足，请确认是否需要执行派送工单", EE = "生产数量自动带入设定", TE = "工序自动完工功能设定", NE = "默认显示", yE = "默认显示需求工件数", PE = "自动完工功能打开时，无法开启审核功能！", CE = "审核功能打开时，无法开启自动完工功能！", SE = "数据采集", DE = "开始时间、结束时间以及设备栏位需必填！", IE = "数据采集只可采集联网设备数据！", RE = "机台停用，不可派送", vE = "数值不得超过八位数", ME = "工艺路线下工序数量不可超过200", FE = "已开启手动报工限制设定，无法关闭审核", OE = "耗用量", kE = "采购未进", xE = "库存模式", wE = "成品超市", AE = "尾数库存", LE = "BS库存", BE = "调节库存", WE = "批量滚动库存", UE = "批量库存", qE = "滚动库存", VE = "MRP设定", jE = "回补数量", GE = "周期天数", zE = "调整倍率", QE = "批量倍数生产(MOQ)", HE = "最小批量生产(MPQ)", YE = "再订购点", KE = "安全库存", XE = "库存回补量", JE = "交期", ZE = "数值不得为零或负数", eT = "天", tT = "数值须为整数不得有小数点", oT = "物料信息", nT = "数值不得为负数", rT = "已选择库存模式，MRP设定相关内容为必填", sT = "时", aT = "分", iT = "秒", cT = "工时单位", lT = "工艺要求", uT = "整数位不能超过8位", dT = "小数位不能超过3位", mT = "工时单位汇入格式错误", pT = "标准工时需为正数", fT = "工单需求数", gT = "工序需求数", _T = "生产报工", $T = "工序需求数", hT = "预计加工设备", bT = "调机换线", ET = "调机项目", TT = "调机说明", NT = "开始调机", yT = "调机成功！", PT = "切换调机中状态失败！", CT = "当前工位子工单尚未设定工位", ST = "系统错误", DT = "调机设备", IT = "资源指派", RT = "人员指派", vT = "设备指派", MT = "当前指派设备", FT = "选择群组", OT = "选择设备", kT = "制造执行设定", xT = "产生二维码", wT = "人员上下机", AT = "设定页面", LT = "设定项目", BT = "重置", WT = "产生QRCODE", UT = "下载QRCODE", qT = "设定尺寸", VT = "请先设定QRCODE", jT = "QRCODE", GT = "复制QRCODE网址", zT = "尺寸须为0至450", QT = "工作项目", HT = "调机项目", YT = "调机人员", KT = "调机时间区间", XT = "当前设备正在工序", JT = "调机，继续操作会结束上次的调机任务，是否继续？", ZT = "调机开始时间", eN = "调机结束时间", tN = "调机时长(时)", oN = "生产", nN = "生产工单", rN = "进度", sN = "不良率", aN = "实际开工时间", iN = "实际完工时间", cN = "选择设备", lN = "已选择【{num}】项", uN = "产品档案", dN = "更新人", mN = "更新时间", pN = "工艺模板名称", fN = "工艺模板的工序信息支持实时保存", gN = "当前选择的工序有异常", _N = "工艺模板名称重复", $N = "新增工艺模板", hN = "编辑工艺模板", bN = "已选择", EN = "项", TN = "工艺模板名称不能为空", NN = "工艺模板名称格式错误", yN = "导入工艺模板", PN = "工艺模板", CN = "列配置信息查询失败", SN = "管理", DN = "一个模板下必须有一个工序", IN = "批量删除", RN = "资料错误", vN = "请选择欲删除的文件", MN = "新增自定义栏位", FN = "显示停用栏位", ON = "向上排序", kN = "向下排序", xN = "重启", wN = "排序失败", AN = "确认停用栏位", LN = "项目顺序", BN = "自定义栏位名称", WN = "栏位类型", UN = "选单列表数量", qN = "工艺阶层", VN = "自定义下拉选项", jN = "手输", GN = "下拉选项", zN = "超链接", QN = "编辑自定义栏位与排序设定", HN = "下拉选项设定", YN = "下拉选项不得为空", KN = "请完成必填栏位", XN = "对应阶级只能添加{number}个自定义属性", JN = "栏位不可存在特殊字元", ZN = "新增自订选项", ey = "储存基本栏位", ty = "若有资料于此自订栏位选择此选项，系统将不为其保留，您是否确认删除此选项?", oy = "机群", ny = "产品路径版本", ry = "档案类型名称", sy = "预设资料不可更动", ay = "取得档案类别失败", iy = "档案类型已被使用不可删除", cy = "调机项目", ly = "新增调机项目", uy = "修改调机项目", dy = "调机说明", my = "报工件数回写", py = "您确定删除此笔资料?", fy = "字串长度不可超过200字元", gy = "调机项目名重复", _y = "文件档案管理", $y = "单据自定义字段", hy = "自定义字段", by = "物料自定义", Ey = "工序自定义", Ty = "工艺路线自定义", Ny = "文件类型自定义", yy = "工单自定义", Py = "报工自定义", Cy = "不良原因自定义", Sy = "调机自定义", Dy = "模板有问题", Iy = "请检查表头字段数量", Ry = "请检查表头字段顺序或内容", vy = "工单下添加工序数量不可超过200", My = "取消停用", Fy = "自制件", Oy = "采购件", ky = "无", xy = "成品", wy = "基础栏位", Ay = "物料类型", Ly = "物料类别", By = "物料属性", Wy = "物料状态", Uy = "主供应商名称", qy = "批次号规则", Vy = "图片汇入", jy = "自定义栏位查询失败", Gy = "批次查询失败", zy = "图片大小限制10MB，请重新选择图片", Qy = "图片格式不符，请重新选择图片", Hy = "必填栏位不得为空", Yy = "物料名称前后不得有空格", Ky = "继续新增产品资料", Xy = "新增物料", Jy = "编辑物料", Zy = "汇入物料数量", eP = "汇入", tP = "行数", oP = "原因", nP = "栏位名称", rP = "输入不得为空", sP = "输入长度超过{maxLength}", aP = "输入须为数字", iP = "输入不符合格式", cP = "输入不得有空格", lP = "档案大小限制5MB", uP = "EXCEL不符合标准EXCEL格式", dP = "物料类型管理", mP = "此物料无图片预览", pP = "物料信息报表", fP = "物料汇入模板", gP = "请先选择数据", _P = "请先选择物料", $P = "物料类型列表", hP = "获取物料类型列表失败", bP = "确定删除以下物料类型?", EP = "工资配置", TP = "计价方式", NP = "计时", yP = "计件", PP = "创建人", CP = "创建时间", SP = "更新人", DP = "良品单价", IP = "不良品单价", RP = "计时单价", vP = "文件大小不能超过10MB", MP = "文件大小不能超过5MB", FP = "汇入模板", OP = "物料代码与工序代码同时重复", kP = "非法物料", xP = "非法工序", wP = "插入失败", AP = "删除主数据失败", LP = "非法计价方式", BP = "非固定列数不能少于四个", WP = "删除配置", UP = "确认删除工资配置", qP = "新增工资配置", VP = "编辑工资配置", jP = "工资配置汇入模板", GP = "至", zP = "开始日期", QP = "结束日期", HP = "请输入【计时】或【计件】", YP = "【产品料号】和【工序代码】重复", KP = "请输入整数位不超过8位，小数位不超过三位，大于等于0的数字", XP = "父项物料编号", JP = "父项物料名称", ZP = "BOM版本", eC = "子项物料编号", tC = "子项物料名称", oC = "单位用量", nC = "BOM汇入模板", rC = "BOM报表", sC = "BOM修改记录", aC = "BOM历史版本", iC = "编辑BOM资讯", cC = "新增BOM资讯", lC = "删除成功", uC = "修改详情", dC = "修改前", mC = "修改后", pC = "父项产品信息", fC = "子项产品信息", gC = "添加子项产品", _C = "当前BOM版本已经在{route}使用中，是否确定修改?", $C = "提醒", hC = "子项物料不得超过100笔", bC = "至少需选择一个料号", EC = "上传Excel", TC = "将档案拖曳至此或点击上传档案", NC = "汇入的资料数不可超过1000笔", yC = "自定义表单设置", PC = "表单状态", CC = "新增自定义表单", SC = "编辑自定义表单", DC = "数字", IC = "附件", RC = "单选", vC = "多选", MC = "表单基本设定", FC = "表单说明", OC = "表单内容设计", kC = "最多添加50个字段", xC = "操作", wC = "字段名称", AC = "字段属性", LC = "引导文字", BC = "提示说明", WC = "可选范围", UC = "新增可选项", qC = "预览结束", VC = "选项重复", jC = "创建自定义字段", GC = "编辑自定义字段", zC = "自定义表单查询", QC = "批量导出", HC = "导出", YC = "自定义字段值", KC = "自定义字段编号", XC = "自定义字段类型", JC = "是否必填", ZC = "是否启用", eS = "添加新字段", tS = "时间", oS = "可选范围有重复选项", nS = "请添加新字段", rS = "编号已存在", sS = "确认删除", aS = "该表单已绑定请先解绑再停用", iS = "字段编号", cS = "提交成功", lS = "是", uS = "否", dS = "表单明细", mS = "此处仅支援新增无BOM资讯的物料，若已存在BOM，请在主页找到相关物料，进行复制操作", pS = "请", fS = "原有批次号规则已停用，请重新设定", gS = "批量更新", _S = "生产组织", $S = "多工序编辑", hS = "多工艺编辑", bS = "组织名称", ES = "组织代码", TS = "组织设定", NS = "新增组织", yS = "编辑组织", PS = "缩展", CS = "级次", SS = "末级标记", DS = "产线标记", IS = "上级组织", RS = "删除该组织，将连带删除其所有子级，是否确认删除？", vS = "请选择数据行进行删除", MS = "工位代码", FS = "工位名称", OS = "产线/工段", kS = "生产设备", xS = "运行模式", wS = "投入标记", AS = "产量标记", LS = "是否确认删除选择的数据？", BS = "添加工序行", WS = "添加工序参数", US = "Excel导入", qS = "工序资源清单", VS = "支持的文件类型(.xlsx)", jS = "单击或拖动文件到此区域进行上传", GS = "编号名称", zS = "编号预览", QS = "目标表单", HS = "编号前缀", YS = "流水号(位)", KS = "条件框", XS = "条件值", JS = "起始码", ZS = "结束码", e1 = "不可为空", t1 = "区间设定", o1 = "编号规则", n1 = "生产计划", r1 = "流转标签", s1 = "中继字", a1 = "产品料号", i1 = "自订代码", c1 = "前", l1 = "后", u1 = "年", d1 = "月", m1 = "年月", p1 = "年月日", f1 = "请填写1-10之间的正整数", g1 = "确定删除所选规则？", _1 = "该编号逻辑已存在，请调整规则后储存", $1 = "请输入指定位数的数字", h1 = "请填写正确序号区间", b1 = "系统编号规则设定报表", E1 = "工序清单", T1 = "预设资源", N1 = "资源类型", y1 = "资源", P1 = "资源名称", C1 = "删除工序，工序下对应的资源清单也一并删除，是否确认删除？", S1 = "共 {total} 条记录", D1 = "已选 {selectedNum} 条", I1 = "阶层", R1 = "批量更新内容", v1 = "数值应大于0", M1 = "打印模板分类", F1 = "确定取消？", O1 = "若取消，本次所有修改将不会保存，是否确认取消", k1 = "选中数据不能超过20条", x1 = "错误工序", w1 = "导入excel与当前界面国际化不一致", A1 = "产品BOM清单", L1 = "值不存在", B1 = "导出错误数据", W1 = "无正确数据可导入", U1 = "收缩", q1 = "展开", V1 = "本页 {currentSize} 条记录", j1 = "产品列表", G1 = "生产管理", z1 = "生产工单", Q1 = "工厂建模", H1 = "工序管理", Y1 = "生产工位", K1 = "系统设定", X1 = "设备设定", J1 = "人员管理", Z1 = "请选择最下级节点", e2 = "模板分类", t2 = "模板名称", o2 = "系统内置模板", n2 = "工位二维码", r2 = "设备二维码", s2 = "人员二维码", a2 = "系统内置模板不可删除", i2 = "确认要删除选择的数据吗?", c2 = "模板名称重复", l2 = "删除产品工艺，工艺下对应的工序清单等数据也一并删除，是否确认删除？", u2 = "删除{arrName}产品工艺，工艺下对应的工序清单等数据也一并删除，是否确认删除？", d2 = "工艺层级", m2 = "新增工位", p2 = "编辑工位", f2 = "复制工位", g2 = "物料类别", _2 = "类别名称", $2 = "类别编号", h2 = "当前类别已被使用，删除失败", b2 = "当前选择类别包含已使用内容，删除失败", E2 = "父级类别", T2 = "物料类别模板", N2 = "为空", y2 = "类别编号只可输入数字英文特殊字符", P2 = "父级类别不存在", C2 = "层级不可超过十级", S2 = "修改字段", D2 = "更新成功", I2 = "更新失败", R2 = "请选择末级类别", v2 = "文件类型", M2 = "调机", F2 = "物料管理", O2 = "单据列表", k2 = "非必填", x2 = "日期区间", w2 = "单选框", A2 = "复选框", L2 = "请勾选需要启用的数据", B2 = "请勾选需要停用的数据", W2 = "每个单据限制启用状态的自定义字段不超过80个!", U2 = "字段名称不可重复", q2 = "当前物料已有预设路径，无法切换", V2 = "请填写是或否", j2 = "组织代码字段错误", G2 = "组织名称字段错误", z2 = "组织备注字段错误", Q2 = "{name}组织名称重复，该行数据新增失败", H2 = "（收缩：0；展开：1）", Y2 = "报工数量卡控", K2 = "报工默认值", X2 = "卡控百分比", J2 = "报工方式", Z2 = "报工人员", eD = "调机", tD = "设定该工序的报工数量卡控是基于报工总数还是报工良品数", oD = "设定该工序可报工数与工序需求数的比例关系，例如：120%表示报工数可超过工序需求数的20%；请填写正整数", nD = "设定报工默认值，生产报工时将自动带出！", rD = "工单报工表示针对生产工单报工，流转卡报工表示针对生产工单下发行的流转标签进行报工！", sD = "通过此设定判断每个工序开工前是否都需要进行调机工作！", aD = "开工卡控", iD = "通过此设定判断每个工序开工前是否需要进行一些必要的操作！", cD = "报工卡控", lD = "通过此设定判断每个工序报工前是否需要进行一些必要的操作判断！", uD = "开工人数卡控", dD = "通过此设定限制每个工序能同时被几个人开工！", mD = "决定报工该工序时，报工人员处的默认值！", pD = "源工序", fD = "目标工序", gD = "工序参数复制", _D = "报工总数", $D = "报工良品数", hD = "请输入正整数", bD = "生产采集控制", ED = "维度", TD = "参数", ND = "剩余需求数", yD = "本产品上次报工数", PD = "流转卡报工", CD = "默认为空", SD = "默认登录", DD = "默认上次", ID = "不调机", RD = "同产品不调机", vD = "需要调机", MD = "不卡控", FD = "前站工序不完成，本站无法开工", OD = "关键工序不完成，其后站无法开工", kD = "本站报工总数不超过前站", xD = "本站报工良品数不超过前站", wD = "本站报工总数不超过前关键工序", AD = "本站报工良品数不超过前关键工序", LD = "单人", BD = "多人", WD = "请先添加数据", UD = "异常设定", qD = "异常项目设定", VD = "异常规则设定", jD = "异常自定义设定", GD = "电子安灯", zD = "生产时间监控", QD = "异常类型", HD = "异常监控类型", YD = "群组名称", KD = "非加工时间", XD = "CPK值", JD = "非加工时间异常", ZD = "标准工时异常", eI = "请输入小于等于1440且保留2位小数的正数", tI = "请输入保留2位小数的正数，不得超过9999.99", oI = "请输入大于等于0小于等于3且保留2位小数的正数", nI = "数据不合法", rI = "请输入大于等于2小于等于25的正整数", sI = "监控指标", aI = "无设备/工位信息，该监控指标失效。", iI = "无可用设备", cI = "新增确认", lI = "已设定监控指标，新增后会覆盖之前的指标，请确认是否新增", uI = "修改成功", dI = "修改失败", mI = "非加工时间大于{num}分钟", pI = "标准工时超出{num}%", fI = "cpk值大于等于{front}&&小于等于{rear}", gI = "新增监控指标", _I = "修改监控指标", $I = "分钟", hI = "超出范围", bI = "监控范围", EI = "产品资讯", TI = "资源名称", NI = "提醒方式", yI = "站内信", PI = "大屏看板", CI = "通知人员", SI = "异常等级", DI = "异常等级颜色重复", II = "异常颜色标识", RI = "异常等级配置", vI = "添加异常等级", MI = "异常规则名称", FI = "新增异常规则", OI = "编辑异常规则", kI = "异常项目", xI = "异常项目名称", wI = "等级配置", AI = "新增异常项目", LI = "确认删除这个异常等级", BI = "新增异常规则", WI = "关联项目", UI = "确认删除这个异常规则？", qI = "关联异常项目", VI = "编辑异常规则", jI = "异常规则", GI = "确认到达", zI = "异常处理", QI = "验证审核", HI = "开启后，用户需手动点击到达或扫描到达", YI = "关闭异常", KI = "开启后，审核不通过重新进入异常处理", XI = "扫码签到", JI = "异常处理人", ZI = "审核用户", eR = "发起人审核", tR = "配置审核用户", oR = "按部门配置", nR = "按用户配置", rR = "消息通知", sR = "通知分级配置", aR = "通知分级不仅会通知相关人员，还会将消息发送给异常处理人", iR = "重复提醒", cR = "通知到人", lR = "次数", uR = "次", dR = "间隔", mR = "添加分级", pR = "通知方式", fR = "微信", gR = "短信", _R = "钉钉", $R = "关联异常规则", hR = "处理", bR = "详情", ER = "工位", TR = "总时长", NR = "异常持续时间", yR = "发起人", PR = "发起时间", CR = "异常说明", SR = "实际处理人", DR = "异常原因说明", IR = "到达处理时间", RR = "处理完成时间", vR = "处理时长(分钟)", MR = "实际审核人", FR = "实际审核时间", OR = "审核结果", kR = "审核说明", xR = "这个异常规则正在使用，不可删除", wR = "异常规则名称重复", AR = "审核类型非法", LR = "通知类型非法", BR = "确认删除这个异常项目？", WR = "这个异常项目正在使用，不可删除", UR = "这个异常等级正在使用，不可删除", qR = "异常项目名称重复", VR = "不开工直接报工", jR = "通过此设定限制工单是否可以在未开工的情况下进行报工！", GR = "当前已开启不开工直接报工设定，此处冲突，无法开启！", zR = "当前已开启开工卡控设定，此处冲突，无法开启！", QR = "请先选择需要打印的数据", HR = "选择打印模版", YR = "型号规格", KR = "图片预览", XR = "将文件拖到此处，或", JR = "点击上传", ZR = "请输入合格的超链接", ev = "上传数量不能超过5个", tv = "上传文件大小必须小于20MB！", ov = "下载成功", nv = "自定义栏位id非法", rv = "单据类型非法", sv = "自定义栏位必填", av = "工序代码与工序名称不可重复，重复数据按照首条汇入，后数据覆盖更新原则处理", iv = "工序类型：加工工序、检验工序、组装工序、运输工序，四选一", cv = "制造类型：自制、外包二选一", lv = "关键工序：可不填写，系统默认带入否", uv = "标准工时：数字类型，正数，输入数字的整数位不能超过8位，小数位不能超过3位", dv = "工艺要求和备注说明：最多200个字符", mv = "针对工序信息的维护，仅需填写黄色背景栏位即可", pv = "针对工序及工序资源信息的维护，需要同时填写橙色背景栏位，一个工序一个资源为1行", fv = "自定义单选项不存在", gv = "自定义多选项不存在", _v = "并行", $v = "串行", hv = "切换运行模式后，当前工位正在加工的所有工单将全部自动完工下线，是否确认切换？", bv = "请选择数据进行删除", Ev = "请检查带*附件表单项是否未上传附件", Tv = "编号规则名称不能重复", Nv = "新增打印模板", yv = "编辑打印模板", Pv = "复制打印模板", Cv = "错误产品工艺", Sv = "Excel为空或汇入模板不规范", Dv = "物料详情", Iv = "选项不能重复", Rv = "编号前缀重复", vv = "模板名称", Mv = "工序的采集控制已存在相同维度的设定！", Fv = "已存在相同生产组织的工序！", Ov = "程式调用分析", kv = "程式调用次数", xv = "调用次数", wv = "程式名称", Av = "工艺路径", Lv = "物料编号输入内容不能超过6位", Bv = "{str}工序的采集控制维度重复，更新失败", Wv = "待审核", Uv = "未通过", qv = "审核", Vv = "档案备份编辑", jv = "档案备份审核", Gv = "请输入审核说明，限50个字符，含标点符号。", zv = "*注意：审核通过的档案会添加到“档案管理”页面", Qv = "通过", Hv = "不通过", Yv = "档案名称重复，是否覆盖现有档案？", Kv = "物料标签发行", Xv = "标签发行", Jv = "标签类型", Zv = "标签来源对象", eM = "标签个数", tM = "标签最新发行人", oM = "标签最新发行时间", nM = "标签发行人", rM = "标签发行时间", sM = "流转标签号", aM = "物料标签", iM = "无类型", cM = "物料主数据", lM = "标签来源单号", uM = "标签编号规则", dM = "汇出", mM = "标签发行来源", pM = "手动新增标签", fM = "标签号", gM = "每个标签数量", _M = "批量发行标签", $M = "编号规则名称", hM = "标签规则预览", bM = "批量发行数量", EM = "生成", TM = "生产工单号", NM = "已绑定数量", yM = "标签数量", PM = "标签汇入模板", CM = "模板栏位", SM = "生产工单号不存在", DM = "物料编号不存在", IM = "仅支持输入大小写的英文字母和数字，且不可有空格", RM = "发行标签列表", vM = "销售订单号", MM = "预计开工日区间", FM = "创建时间区间", OM = "产品料号", kM = "规格型号", xM = "预计完工时间", wM = "已逾期", AM = "选择物料主数据", LM = "选择生产工单", BM = "确定返回？", WM = "是否确认取消", UM = "请先选择要删除的标签", qM = "标签删除后将立即生效，是否确认删除？", VM = "请选择标签发行来源", jM = "单据编号", GM = "单据标签汇入模板", zM = "物料标签汇入模板", QM = "标签汇入模板", HM = "请在单据编号栏位填写对应的单据编号", YM = "汇入的不同的单据编号将自动拆分汇总", KM = "请在物料编号栏位填写对应的物料编号", XM = "汇入的不同的物料编号将自动拆分汇总", JM = "标签号栏位不可重复", ZM = "标签数量若不填写，则汇入时默认为1", eF = "标签换绑", tF = "剩余可绑定数量为", oF = "剩余可发行数量不足，请重新输入", nF = "标签换绑不可多选", rF = "请选择签来源对象是“生产工单”或“物料主数据”的数据进行换绑", sF = "换绑成功", aF = "未修改生产工单号", iF = "未修改物料编号", cF = "页面中栏位最少不得低于6列", lF = "最多可冻结4列数据", uF = "请先选择需要换绑的数据", dF = "物料标签", mF = "请选择数据", pF = "标签打印", fF = "尺寸大小", gF = "开始时间", _F = "结束时间", $F = "预计开工时间", hF = "当前生产工单的可绑定数量不足，切换失败！", bF = "栏位不可重复", EF = "产品工艺模板", TF = "库存设定", NF = "启用默认仓库", yF = "启用保质期管理", PF = "出库仓库", CF = "保质期单位", SF = "出库仓位", DF = "保质期", IF = "再订货点", RF = "入库仓库", vF = "入库仓位", MF = "仓库选择", FF = "仓位选择", OF = "日", kF = "输入必须大于0，且无小数，最多10位数", xF = "输入必须大于0，且整数位最多10位数，小数位最多6位数", wF = "仓库类别", AF = "仓库编号", LF = "仓库名称", BF = "仓库地址", WF = "仓库管理人", UF = "电话", qF = "仓库", VF = "页面中栏位最少不得低于6列", jF = "最多可冻结4列数据", GF = "默认仓(预设)", zF = "采购订单", QF = "销售订单", HF = "采购管理", YF = "销售管理", KF = "生产领料单", XF = "工时推算", JF = "排程方式", ZF = "起始站运算", eO = "完工站运算", tO = "节拍点运算", oO = "最小时间区段（分）", nO = "节拍点", rO = "前置时间", sO = "时间单位", aO = "最小移转件数", iO = "上料时间", cO = "下料时间", lO = "删除工序，工序下对应的资源清单与工时推算也一并删除，是否确认删除？", uO = "请输入0或正整数", dO = "新增工序资源", mO = "生产计划", pO = "排序调整成功", fO = "采购未进", gO = "当前库存", _O = "主数据设定", $O = "计算", hO = "耗用量", bO = "安全库存", EO = "建议采购量", TO = "建议采购计算", NO = "MRP群组管理", yO = "物料群组", PO = "物料料号/物料名称", CO = "库存模式", SO = "主供应商", DO = "物料料号", IO = "资料汇入", RO = "新增群组", vO = "物料品名", MO = "物料属性", FO = "不能为空", OO = "长度超过限制", kO = "新增成功", xO = "存在重复物料主数据", wO = "删除成功", AO = "存在重复物料群组", LO = "汇出资料", BO = "历史纪录", WO = "添加料号", UO = "请输入物料关键字", qO = "引入群组", VO = "创建日期", jO = "修改日期", GO = "群组管理", zO = "编辑群组", QO = "您确定移除此笔资料?", HO = "引入", YO = "日期", KO = "新增失败", XO = "编辑失败", JO = "删除群组字段失败,该群组已绑定物料！", ZO = "引入成功！", ek = "未选择数据", tk = "引入成功！重复物料已筛除。", ok = "计算日期", nk = "查看明细", rk = "计算完成", sk = "页面存在记录，请清空数据！", ak = "未满足采购计算条件", ik = "采购量计算成功，计算结果存储失败！", ck = "物料说明", lk = "物料建立者", uk = "物料建立时间", dk = "物料修改时间", mk = "成品超市", pk = "尾数库存", fk = "BS库存", gk = "调节库存", _k = "批量滚动库存", $k = "批量库存", hk = "滚动库存", bk = "导入成功！已筛除计算属性为空的物料数据", Ek = "库存模式为空！请对该物料进行库存模式等MRP的设定。", Tk = "计算属性为空！请对该物料进行库存模式等MRP的设定。", Nk = "自制件", yk = "采购件", Pk = "无", Ck = "删除群组失败", Sk = "所选群组中无物料主数据！", Dk = "物料群组不存在", Ik = "物料明细", Rk = "规格", vk = "批量倍数生产", Mk = "最小批量生产", Fk = "树形结构", Ok = "相同子项的工序名称不能重复", kk = "树形查询", xk = "当前数据未保存，请确认是否返回到列表界面?", wk = "当前数据未保存，是否确认切换？", Ak = "确认切换？", Lk = "支持按照不同的应用需求设定不同的报工方式", Bk = "组装方式", Wk = "组装绑定", Uk = "组装卡控", qk = "序号标签报工", Vk = "批次标签报工", jk = "组成标签报工", Gk = "整套组成", zk = "零件组成", Qk = "支持按照整套组成产品或者单零件依次组成产品，且只有当报工方式为【组成标签报工】时，此时的组装方式设定才能生效", Hk = "支持当前工序在组成时，可刷入任意的标签进行组成，刷入当下即自动完成绑定，且只有当报工方式为【组成标签报工】时，此时的组装绑定设定才能生效", Yk = "支持在刷入标签时，决定是否按照BOM进行卡控，且只有当报工方式为【组成标签报工】时，此时的组装卡控设定才能生效", Kk = "同一个物料只能绑定一个默认工艺模板", Xk = "若模板下绑定多个物料，请用英文状态下的','分隔（提示文字，汇入请删除）", Jk = "档案关联", Zk = "产品关联", ex = "为已存在的档案，是否确认更新?", tx = "档案更新提醒", ox = "取消上传", nx = "流转标签报工", rx = "是否默认", sx = "设默认", ax = "标签拆/装箱", ix = "标签管理", cx = "标签发行", lx = "标签拆/装箱", ux = "标签拆/装箱纪录", dx = "标签查询/补打印", mx = "箱码标签", px = "标签查询及补印", fx = "系统标签", gx = "箱码标签打印模板", _x = "标签发行模板", $x = "客户", hx = "厂商", bx = "客户编号", Ex = "客户简称", Tx = "联系人", Nx = "联系电话", yx = "联系地址", Px = "邮箱", Cx = "传真", Sx = "地区", Dx = "详细地址", Ix = "不合法的邮箱地址", Rx = "不合法的手机或分机", vx = "编号选择", Mx = "编号名称", Fx = "请选择", Ox = "编号预览", kx = "请先选择编号规则", xx = "若不填写，则保存时自动生成", wx = "客户编号与客户名称不能重复", Ax = "客户汇入模板", Lx = "厂商名称", Bx = "厂商编号", Wx = "厂商简称", Ux = "厂商编号与厂商名称不能重复", qx = "导入", Vx = "厂商汇入模板", jx = "请勾选需要的数据", Gx = "请先上传excel表单", zx = "生成的客户编码超出规则的允许范围", Qx = "生成的厂商编码超出规则的允许范围", Hx = "未查询到对应的客户编号规则", Yx = "未查询到对应的厂商编号规则", $n = {
  language: ua,
  welcome: da,
  welcomeInstruction: ma,
  loading: pa,
  confirm: fa,
  cancel: ga,
  apiError: _a,
  productionManage: $a,
  import: "汇入资料",
  export: "资料汇出",
  submit: ha,
  saleOrder: ba,
  productionPlan: Ea,
  assemblyWorkOrder: Ta,
  systemConfiguration: Na,
  hello: ya,
  user: Pa,
  workOrder: Ca,
  task: Sa,
  workReporting: Da,
  department: Ia,
  actory: Ra,
  basicData: va,
  productDefinition: Ma,
  bom: Fa,
  unit: Oa,
  defectiveItems: ka,
  productionProcesses: xa,
  processRoute: wa,
  productRouteManagement: Aa,
  procesManagement: La,
  homepage: Ba,
  logout: Wa,
  log: Ua,
  perRow: qa,
  items: Va,
  fullName: ja,
  state: Ga,
  accountNumber: za,
  password: Qa,
  query: Ha,
  identity: Ya,
  role: Ka,
  newUsers: Xa,
  actions: Ja,
  index: Za,
  mobilePhone: ei,
  departmentName: ti,
  position: oi,
  edit: ni,
  permissionConfiguration: ri,
  delete: "删除",
  workShift: si,
  roleManagement: ai,
  roleName: ii,
  add: ci,
  createStaff: li,
  createTime: ui,
  roleRemark: di,
  addRole: mi,
  editRole: pi,
  rolePersonSetting: fi,
  roleInfo: gi,
  addStaffList: _i,
  employee: $i,
  multiple: hi,
  staffList: bi,
  empNumber: Ei,
  addShift: Ti,
  breakTimeTable: Ni,
  shiftMode: yi,
  defaultShift: Pi,
  shiftItemName: Ci,
  shiftItemTime: Si,
  editAndDelete: Di,
  nextDay: Ii,
  addBreakTime: Ri,
  editBreakTime: vi,
  shift: Mi,
  timePeriod: Fi,
  breakStart: Oi,
  breakEnd: ki,
  description: xi,
  required: wi,
  remarkLengthLimit: Ai,
  timeInterval: Li,
  type: Bi,
  break: "休息",
  editShift: Wi,
  selectShift: Ui,
  editshiftItemTime: qi,
  shiftStartTime: Vi,
  shiftEndTime: ji,
  oneShift: Gi,
  twoShift: zi,
  threeShift: Qi,
  fourShift: Hi,
  systemSnformation: Yi,
  processManagement: Ki,
  WorkReportRecords: Xi,
  userManage: Ji,
  userManages: Zi,
  save: ec,
  cancellation: tc,
  haveSpace: oc,
  addDepartment: nc,
  editDepartment: rc,
  isInUse: sc,
  enable: ac,
  disable: ic,
  all: cc,
  finished: lc,
  unfinished: uc,
  orderNumber: dc,
  deliveryDate: mc,
  contractNumber: pc,
  customerName: fc,
  woCount: gc,
  addSuccess: _c,
  editSuccess: $c,
  woNumber: hc,
  productPartNumber: bc,
  productName: Ec,
  submitError: Tc,
  addSyShiftFail: Nc,
  addShiftFail: yc,
  editShiftFail: Pc,
  noDispatch: Cc,
  workStarted: Sc,
  noStart: Dc,
  overdueStart: Ic,
  overdueEnd: Rc,
  workEnded: vc,
  closed: Mc,
  suspendProcess: Fc,
  changing: Oc,
  handling: kc,
  pauseProcessing: xc,
  craftPath: wc,
  clearAll: Ac,
  inputError: Lc,
  SNnotEmpty: Bc,
  canNotBeEmpty: Wc,
  standardParam: Uc,
  processFile: qc,
  mainFile: Vc,
  subFile: jc,
  fileName: Gc,
  fileType: zc,
  customField: Qc,
  product: Hc,
  preview: Yc,
  otherFile: Kc,
  synchronization: Xc,
  dataPathError: Jc,
  typeNotSupport: Zc,
  productionOrderNumber: el,
  stationNumber: tl,
  stringSearch: ol,
  noData: nl,
  productionProcess: rl,
  routeProcessID: sl,
  equipmentStation: al,
  devices: il,
  search: cl,
  submitFail: ll,
  standardTime: ul,
  sizeBig: dl,
  sizeMedium: ml,
  sizeSmall: pl,
  customerNameDigiwin: fl,
  orderExpectedDue: gl,
  requiredThroughput: _l,
  requiredField: $l,
  processName: hl,
  processNumber: bl,
  workOrderSerialNumber: El,
  cantBeEarly: Tl,
  cantAfEarly: Nl,
  sortSetting: yl,
  ascending: Pl,
  descending: Cl,
  staff: Sl,
  startTime: Dl,
  endTime: Il,
  total: Rl,
  actualEmp: vl,
  processThroughput: Ml,
  quantityOfGoodProducts: Fl,
  quantityOfDefectiveProducts: Ol,
  moreInfo: kl,
  adverseCausesRecord: xl,
  badCause: wl,
  badCauseNum: Al,
  myWorkOrder: Ll,
  manualReport: Bl,
  planDate: Wl,
  remainingRequired: Ul,
  totalRequired: ql,
  workStart: Vl,
  pause: jl,
  workEnd: Gl,
  designate: zl,
  jobSpecification: Ql,
  errorAlert: Hl,
  code: Yl,
  nameCause: Kl,
  addReasonsDefects: Xl,
  remark: Jl,
  enableNot: Zl,
  action: eu,
  deactivate: tu,
  confirmDeactivation: ou,
  noSpaces: nu,
  onlyEnglishNumbers: ru,
  no20Characters: su,
  no50Characters: au,
  typeDuplicated: iu,
  editReasonsDefects: cu,
  displayDeactivatedItems: lu,
  modifiedSuccessfully_api: uu,
  modificationFailed_api: du,
  loadMore: mu,
  requestError: pu,
  requestSuccess: fu,
  codeRepeat: gu,
  pleaseSelect: _u,
  startDateInterval: $u,
  closeCamera: hu,
  excelExport: bu,
  columnConfiguration: Eu,
  goodProducts: Tu,
  defectivesNum: Nu,
  cycleStartTime: yu,
  cycleEndTime: Pu,
  noDateRangeSelected: Cu,
  number: Su,
  processOrderNumber: Du,
  exceptStartDateInterval: Iu,
  cantLessZero: Ru,
  goodProductTotalCount: vu,
  badProductTotalCount: Mu,
  needClickPlus: Fu,
  selectBadCase: Ou,
  inputBadProductCount: ku,
  selectDepartment: xu,
  selectPerson: wu,
  automatically: Au,
  maintain: Lu,
  numerical: Bu,
  fullNumber: Wu,
  information: Uu,
  specifications: qu,
  failed: Vu,
  containing: ju,
  processEmpty: Gu,
  startSuccess: zu,
  finishSuccess: Qu,
  pauseSuccess: Hu,
  designSuccess: Yu,
  circulation: Ku,
  progress: Xu,
  createWorkOrder: Ju,
  expectEmp: Zu,
  requiredNotZero: ed,
  assignPersonnel: td,
  assignmentFailed: od,
  pleaseCause: nd,
  reportSuccess: rd,
  reportFail: sd,
  negative: ad,
  totalReportCount: id,
  tooLess: cd,
  toMoreThenZero: ld,
  operator: ud,
  workOrderStatus: dd,
  advancedSearch: md,
  more: pd,
  print: fd,
  newPlan: gd,
  dispatchWorkOrders: _d,
  viewProgress: $d,
  underExecution: hd,
  editSchedule: bd,
  deletedWorkOrder: Ed,
  dataImport: Td,
  exportTemplate: Nd,
  excelImport: yd,
  duplicateName: Pd,
  importTheTemplate: Cd,
  importFail: Sd,
  fileTypeErrorAndUploadXlsxOrXls: Dd,
  excelImportNoData: Id,
  excelSyntecTemplateError: Rd,
  importDataCheck: vd,
  totalNumber: Md,
  success: Fd,
  fail: Od,
  exportResults: kd,
  theFollowing: xd,
  payAttTo: wd,
  failureReason: Ad,
  checkResult: Ld,
  InsItemIsHas: Bd,
  emptyStr: Wd,
  do: "为",
  notEN: Ud,
  lengthExceeds: qd,
  notSpe: Vd,
  repeat: jd,
  inputIsCorrectButRequestFailed: Gd,
  succImportedAll: zd,
  previewSubmit: Qd,
  requestResults: Hd,
  transactions500: Yd,
  numberEmpty: Kd,
  numberMaximum50: Xd,
  productEmpty: Jd,
  processDoesNotExist: Zd,
  processPathDoesNotExist: em,
  partNumberDoesNotExist: tm,
  requiredNumber: om,
  workOrderNumber: nm,
  jobNumberDoesNotExist: rm,
  operationSubWorkOrder: sm,
  dispatchSuccessful: am,
  dispatchFailed: im,
  workOrderDelivery: cm,
  beenDispatched: lm,
  planDevelopmentReport: um,
  successfullyImported: dm,
  productManagement: mm,
  enterProductPartNumber: pm,
  enterProductName: fm,
  productType: gm,
  addProducts: _m,
  importExcel: $m,
  excelTemplate: hm,
  productTypeManagement: bm,
  deactivated: Em,
  spec: Tm,
  unity: Nm,
  productProperty: ym,
  productStatus: Pm,
  supplierName: Cm,
  illustrate: Sm,
  delProductConfirm: Dm,
  delProduct: Im,
  productImportTemplate: Rm,
  selfMadePart: vm,
  purchasePart: Mm,
  notHave: Fm,
  pleaseEnter: Om,
  cannotBeEmpty: km,
  cannotExceed20: xm,
  cannotExceed50: wm,
  cannotExceed80: Am,
  cannotExceed100: Lm,
  cannotExceed200: Bm,
  successfullyEdited: Wm,
  editingFailed: Um,
  addingFailedProductDup: qm,
  editProduct: Vm,
  endProduct: jm,
  semiFinishedProduct: Gm,
  rawMaterial: zm,
  cuttingTool: Qm,
  semiFinishedMaterial: Hm,
  moldTool: Ym,
  mold: Km,
  productPropertyError: Xm,
  saveSuccess: Jm,
  saveFail: Zm,
  notExcel: ep,
  emptyExcel: tp,
  headerError: op,
  productTypeList: np,
  defaultCannotDel: rp,
  typeName: sp,
  dataDuplication: ap,
  delProductTypeConfirm: ip,
  productTypeInUse: cp,
  delSuccess: lp,
  delFail: up,
  productImportNum: dp,
  productImportName: mp,
  productImportSpec: pp,
  productImportUnit: fp,
  productImportType: gp,
  productImportPro: _p,
  productImportA: $p,
  productImportD: hp,
  importSuccess: bp,
  importProductFailRes: Ep,
  addProcess: Tp,
  selfControl: Np,
  outsource: yp,
  delReminder: Pp,
  processType: Cp,
  manufacturingType: Sp,
  processingProcess: Dp,
  inspectionProcess: Ip,
  assemblyProcess: Rp,
  transportationProcess: vp,
  confirmDeleProcess: Mp,
  thisProcessDele: Fp,
  deleFailed: Op,
  processImportTemplate: kp,
  processCodeNot: xp,
  saveFailed: wp,
  requiredItemsNotEmpty: Ap,
  procCodeFormatError: Lp,
  procNameFormatError: Bp,
  procTypeFormatError: Wp,
  manufTypeFormatError: Up,
  importSuccessful: qp,
  nonExcelFiles: Vp,
  excelEmpty: jp,
  inMeterHeader: Gp,
  enter: zp,
  processRouteName: Qp,
  addProcessRoute: Hp,
  editProcessRoute: Yp,
  isDefaultRoute: Kp,
  processCount: Xp,
  yes: Jp,
  no: Zp,
  delConfirmPR: ef,
  processRouteTemplate: tf,
  prNamehaveExit: of,
  productNumCannotNull: nf,
  processRouteCannotNull: rf,
  processRouteW: sf,
  productNumNotExist: af,
  processCannotNull: cf,
  processNotExist: lf,
  importFailPR: uf,
  isDefaultRoutes: df,
  saveFields: mf,
  addMoreProcess: pf,
  clearProcess: ff,
  addProcessRouteMsg: gf,
  choosePlm: _f,
  processSequence: $f,
  plmSetting: hf,
  sort: bf,
  selectProcess: Ef,
  dataDup: Tf,
  errorProcessNumName: Nf,
  delProcessRoute: yf,
  onlyEnNum: Pf,
  dataRedundancy: Cf,
  editingProc: Sf,
  uploads: Df,
  deleFiles: If,
  fileSize: Rf,
  uploader: vf,
  confDeleFile: Mf,
  drawing: Ff,
  geneSpecif: Of,
  inspecSpecif: kf,
  toolSpecif: xf,
  procProgram: wf,
  material: Af,
  other: Lf,
  selectProfile: Bf,
  uploadTime: Wf,
  uploading: Uf,
  uploadSuccess: qf,
  uploadFailed: Vf,
  duplicateFile: jf,
  uploadStatus: Gf,
  procCorrel: zf,
  procCorrel2: Qf,
  editProcCorrel: Hf,
  theFollo: Yf,
  ordersFailed: Kf,
  MESManagement: Xf,
  fileManagement: Jf,
  failedContentExport: Zf,
  materialsPerPage: eg,
  beenUploaded: tg,
  contentFirst: og,
  noHttps: ng,
  numberIsEmpty: rg,
  workOrderIsEmptyOr0: sg,
  workOrderIsEmpty0: ag,
  workOrderIsEmptys0: ig,
  workOrderIsEmptysOr0: cg,
  workOrderNumerical: lg,
  processesNumerical: ug,
  pathIsEmpty: dg,
  productnumberIsEmpty: mg,
  inspect: pg,
  inspectRow: fg,
  processInformation: gg,
  empty: _g,
  zhEnNum: $g,
  typeIncorrect: hg,
  sizeExceeds10MB: bg,
  strLengthLimit20: Eg,
  strLengthLimit50: Tg,
  strLengthLimit15: Ng,
  formCategory: yg,
  formName: Pg,
  formNumber: Cg,
  customFieldQueryFailed: Sg,
  additionalForms: Dg,
  fillIn: Ig,
  fileNoHasEmpty: Rg,
  mustNumber: vg,
  noEquipment: Mg,
  addNoEquipment: Fg,
  numberOfJobApplications: Og,
  clickEdit: kg,
  aProdNumNotIs0: xg,
  numIs0IsDel: wg,
  timeRulesSSP: Ag,
  timeRulesSEP: Lg,
  timeRulesSAC: Bg,
  timeRulesWS: Wg,
  timeRulesWEP: Ug,
  timeRulesWAC: qg,
  timeRulesWSP: Vg,
  timeRulesWEAC: jg,
  timeRulesWES: Gg,
  timeRulesEEP: zg,
  timeRulesESP: Qg,
  timeRulesES: Hg,
  modifyWorkReportRecords: Yg,
  modifyWorkReportRecord: Kg,
  previousProcesses: Xg,
  workReportSetting: Jg,
  restrictionSetting: Zg,
  basicSettings: e_,
  getDeviceInfoFailed: t_,
  topPriority: o_,
  priority: n_,
  secondary: r_,
  leastImportant: s_,
  normal: a_,
  importantSort: i_,
  remind: c_,
  editTime: l_,
  editPersonnel: u_,
  editProject: d_,
  editContent: m_,
  originalContent: p_,
  productionTime: f_,
  assignSaveFailed: g_,
  startedConstruction: __,
  completed: $_,
  completeds: h_,
  notStarted: b_,
  paused: E_,
  nonCommencement: T_,
  nonProcessing: N_,
  enterTheCorrectTime: y_,
  formFillingRecord: P_,
  filledBy: C_,
  fillTime: S_,
  customizeFormSettings: D_,
  formSettings: I_,
  associatedSuccess: R_,
  selectPartNumber: v_,
  PLM_DRAWING_IMG: M_,
  PLM_STANDARD_RULE: F_,
  PLM_QUALITY_CONTROL_RULE: O_,
  PLM_CUTTING_TOOLS_RULE: k_,
  PLM_NC_PROGRAM: x_,
  PLM_PART_DATA: w_,
  PLM_OTHERS: A_,
  downloadFile: L_,
  currentAssignedPersonnel: B_,
  hasBeenAssigned: W_,
  workRequiredThroughput: U_,
  reportFailForCount: q_,
  view: V_,
  negatives: j_,
  requireds: G_,
  processDeployment: z_,
  dateRange: Q_,
  dateRanges: H_,
  fileDownload: Y_,
  productSpec: K_,
  reportForms: X_,
  reportingForWork: J_,
  statisticalDimension: Z_,
  productSpecifications: e$,
  disassemble: t$,
  reviewStatus: o$,
  reviewer: n$,
  reviewTimeRange: r$,
  reviewTime: s$,
  approved: a$,
  recordRemark: i$,
  audited: c$,
  unaudited: l$,
  pendingReviewRecords: u$,
  reviewNotice: d$,
  openReview: m$,
  closeReview: p$,
  reportProcessSetting: f$,
  reportReview: g$,
  reportReviewTip: _$,
  closeReviewNote: $$,
  passReview: h$,
  cancelReview: b$,
  actualRecordEmp: E$,
  reviewSuccess: T$,
  rejectRate: N$,
  poorProportion: y$,
  proportion: P$,
  negativeStatistics: C$,
  getReviewStatusFail: S$,
  customerForm: D$,
  previewFile: I$,
  actualRepWorkEmp: R$,
  dragToSort: v$,
  confirmCompletion: M$,
  currentCompletion: F$,
  compulsoryCompletion: O$,
  currConfirmCompletion: k$,
  afterThisReport: x$,
  currentIs0: w$,
  batchPrint: A$,
  selectPrintTemplate: L$,
  orderQrcode: B$,
  productionWorkOrder: W$,
  batchSize: U$,
  processList: q$,
  exportOrderPreview: V$,
  pleaseSelectOrder: j$,
  processQRCode: G$,
  getSubOrderInfoFail: z$,
  getOrderSerialNumberInfoFail: Q$,
  getOrderAllSerialNumberFail: H$,
  processOrderNum: Y$,
  withoutSpacingRules: K$,
  countFrontRearProcessControlInfo: X$,
  countKeyProcessControlInfo: J$,
  statusFrontRearProcessControlInfo: Z$,
  statusKeyProcessControlInfo: eh,
  countControl: th,
  statusControl: oh,
  frontRearControl: nh,
  keyProcessControl: rh,
  keyProcesses: sh,
  reportFailed: ah,
  WorkReportOne: ih,
  WorkReportTwo: ch,
  startFailed: lh,
  StartOne: uh,
  StartTwo: dh,
  criticalProcess: mh,
  criticalProcessError: ph,
  setting: fh,
  columnSetting: gh,
  returnToDefault: _h,
  productionOrderLevel: $h,
  processOrderLevel: hh,
  processSourceLevel: bh,
  columnLimit18: Eh,
  columnLimit7: Th,
  setSuccessfully: Nh,
  columnLimit2: yh,
  orderDispatchToReporting: Ph,
  orderSharing: Ch,
  sharedSelectOrder: Sh,
  errorDifferentOrders: Dh,
  orderSharingQR: Ih,
  download: Rh,
  orderProgress: vh,
  orderTracking: Mh,
  no250Characters: Fh,
  processNotes: Oh,
  lastUpTime: kh,
  processRemark: xh,
  departmentPersonnel: wh,
  deactivateds: Ah,
  plannedCompleteDate: Lh,
  planExpectedDate: Bh,
  turnOffScanning: Wh,
  deviceGroup: Uh,
  device: qh,
  stopUse: Vh,
  noGroup: jh,
  salaryFailed: Gh,
  openRepporting: zh,
  open: Qh,
  close: Hh,
  reportNotice: Yh,
  reportDirectly: Kh,
  processOrderStatus: Xh,
  reportTimeInterval: Jh,
  completeTimeInterval: Zh,
  showMyOrder: eb,
  showMyRecords: tb,
  cycleEndTimeInterval: ob,
  yearRange: nb,
  reviewWarning: rb,
  agentReportingFunction: sb,
  workOrderCustomSetting: ab,
  workReportCustomSetting: ib,
  addCustomField: cb,
  editCustomField: lb,
  showDisabledField: ub,
  customSettingNotice: db,
  batchAction: mb,
  cancelBatchAction: pb,
  batchEnable: fb,
  batchDisabled: gb,
  dragSort: _b,
  fieldName: $b,
  fieldType: hb,
  itemIndex: bb,
  fieldProperty: Eb,
  regardText: Tb,
  regardTextPlaceholder: Nb,
  textType: yb,
  numberType: Pb,
  dateType: Cb,
  copy: Sb,
  copyFun: Db,
  copyAddProcessPath: Ib,
  presetPathModified: Rb,
  processUnderPath: vb,
  workOrderImportTemplate: Mb,
  workOrderProcessImportTemplate: Fb,
  fillingOutExcelTemplates: Ob,
  customersSameOrderDate: kb,
  workOrderEnteredGenerated: xb,
  importantSorting: wb,
  processPathName: Ab,
  processPathFieldNumber: Lb,
  executorsJobNumbers: Bb,
  severalProcessesFewLines: Wb,
  severalProcessToProductFewLines: Ub,
  productSetFirstRoute: qb,
  systemSetOrder: Vb,
  fillingInstructions: jb,
  selectImportTemplate: Gb,
  onlyImportWork: zb,
  workOrdersProcessDetails: Qb,
  planWorkOrderImportTemplate: Hb,
  planWorkOrderProcessImportTemplate: Yb,
  importantSortIsEmpty: Kb,
  fileTypeErrorAndUploadXlsx: Xb,
  repeatedOperations: Jb,
  containsFailed: Zb,
  customizationProcessPath: eE,
  jumpToThe: tE,
  page: oE,
  addWorkOrder: nE,
  editWorkOrder: rE,
  buildWorkOrder: sE,
  baseField: aE,
  selectCustomField: iE,
  processedGoodProductsNum: cE,
  processedDefectiveProductsNum: lE,
  deviceWorkNum: uE,
  basicWorkReportFieldFilling: dE,
  customWorkReportFieldFilling: mE,
  customFormFilling: pE,
  basicFieldModification: fE,
  customFieldModification: gE,
  customFieldReocrd: _E,
  customFieldName: $E,
  customFieldValue: hE,
  insufficientAvailableInventoryTip: bE,
  reportNumSetting: EE,
  autoCompleteSetting: TE,
  defaultShow: NE,
  defaultShowThroughput: yE,
  cantOpenReview: PE,
  cantOpenAutoComplete: CE,
  dataCollection: SE,
  getDataRequired: DE,
  onlyNetEquip: IE,
  outserviceDevice: RE,
  eightDigits: vE,
  pathProcesslimitation: ME,
  auditFail: FE,
  consumptionAmount: OE,
  procurementNotProgress: kE,
  stockModel: xE,
  finishedProductMarket: wE,
  patchInventory: AE,
  bsInventory: LE,
  adjustedInventory: BE,
  batchRollingInventory: WE,
  batchInventory: UE,
  rollingInventory: qE,
  mrpSetting: VE,
  replenishment: jE,
  turnoverDays: GE,
  adjustMagnification: zE,
  minimumOrderQuantity: QE,
  minimumPackQuantity: HE,
  reorderPoint: YE,
  safetyStock: KE,
  inventoryReplenishmentAmount: XE,
  deliveryDay: JE,
  valueNotBeNegativeAndZero: ZE,
  day: eT,
  valueNotBeFloat: tT,
  productData: oT,
  valueNotBeNegative: nT,
  MRPSettingRequired: rT,
  hour: sT,
  minute: aT,
  second: iT,
  workTimeUnit: cT,
  technologicalRequirements: lT,
  intMoreThan8: uT,
  floatMoreThan3: dT,
  wrongImportTimeUnit: mT,
  standardTimeMustPositive: pT,
  workOrderRequirementsNumber: fT,
  processRequirementsNumber: gT,
  productionReport: _T,
  processRequires: $T,
  expectedProcessingEquipment: hT,
  change: bT,
  changeItem: ET,
  changeMark: TT,
  startAdjustMachine: NT,
  changeStatusSuccess: yT,
  changeStatusFail: PT,
  changeError: CT,
  SystemError_api: ST,
  adjustmentEquip: DT,
  resourceAssign: IT,
  personnelAssign: RT,
  deviceAssign: vT,
  currentAssignedDevice: MT,
  selectGroup: FT,
  selectDevice: OT,
  manufactureSettings: kT,
  reportWorkQRcode: xT,
  personnelWorkLog: wT,
  settingPage: AT,
  settingItem: LT,
  reset: BT,
  generateQrcode: WT,
  downloadQrcode: UT,
  settingQrcodeSize: qT,
  settingQrcodeFirst: VT,
  qrcode: jT,
  copyQrcodeURL: GT,
  sizeLimit: zT,
  workProject: QT,
  adjustmentProject: HT,
  adjustmentPersonnel: YT,
  adjustmentTimeInterval: KT,
  adjustmentWaringOne: XT,
  adjustmentWaringTwo: JT,
  adjustmentStartTime: ZT,
  adjustmentEndTime: eN,
  adjustmentDuration: tN,
  production: oN,
  prodWorkOrder: nN,
  speedOfProgress: rN,
  defectiveRate: sN,
  actualStartDate: aN,
  actualCompletionDate: iN,
  selectEquip: cN,
  selectedItems: lN,
  productFile: uN,
  updatePerson: dN,
  updateTime: mN,
  templatename: pN,
  templatenameSave: fN,
  abnormalProcess: gN,
  templatenameRepeat: _N,
  newTemplate: $N,
  editTemplate: hN,
  selected: bN,
  term: EN,
  templatEmpty: TN,
  templatError: NN,
  importProcessTemplate: yN,
  processTemplate: PN,
  columnConfigurationFail: CN,
  administration: SN,
  keepOne: DN,
  fileMassDelete: IN,
  dataError: RN,
  fileNotSelected: vN,
  addCustomColumn: MN,
  showDisableColumn: FN,
  upOrder: ON,
  downOrder: kN,
  reuse: xN,
  orderFail: wN,
  stopCustomRemind: AN,
  itemOrder: LN,
  customAttributeName: BN,
  displayType: WN,
  optionsNumber: UN,
  customColClass: qN,
  customSelectCol: VN,
  textField: jN,
  selectField: GN,
  hyperLink: zN,
  editCustomColumn: QN,
  dropOptionSetting: HN,
  dropOptionIsRequired: YN,
  someColumnRequired: KN,
  customLimit: XN,
  colNoSpecialCharacters: JN,
  addCustomColumnOption: ZN,
  saveBasicCol: ey,
  confirmToDeleteOption: ty,
  machineGroup: oy,
  productRouteVersion: ny,
  fileTypeName: ry,
  defaultFileTypeNoEditAndDelete: sy,
  getFileTypeFail: ay,
  fileTypeIsUsedCannotDelete: iy,
  machineAdjustmentProject: cy,
  addMAjroject: ly,
  modifyMAjroject: uy,
  machineAdjustmentInstructions: dy,
  writeBackWorkPiecesNum: my,
  confirmToDelete: py,
  strLengthLimit200: fy,
  duplicateMAjroject: gy,
  fileArchiveManagement: _y,
  documentCustomField: $y,
  documentCustomField2: hy,
  materialCustomization: by,
  processCustomization: Ey,
  customizationOfProcessRoute: Ty,
  customFileType: Ny,
  workOrderCustomization: yy,
  customizedJobReporting: Py,
  customizedReasonsForDefects: Cy,
  customTuning: Sy,
  templateIssue: Dy,
  inspectedQuantity: Iy,
  inspectionContent: Ry,
  pathProcessOrderLimitation: vy,
  cancelDeactivation: My,
  createBySelf: Fy,
  purchasedParts: Oy,
  none: ky,
  finishedMaterial: xy,
  basicField: wy,
  materialType: Ay,
  materialDiffType: Ly,
  materialProperties: By,
  materialStatus: Wy,
  mainSupplierName: Uy,
  batchNumberRule: qy,
  imageImport: Vy,
  queryCustomFailed: jy,
  batchQueryFailed: Gy,
  tenMbLimit: zy,
  imgFormatError: Qy,
  requiredNotEmpty: Hy,
  materialNameNoSpace: Yy,
  continueAddInfo: Ky,
  addMaterial: Xy,
  editMaterial: Jy,
  importPartNumCount: Zy,
  confirmImport: eP,
  rowNum: tP,
  reason: oP,
  colName: nP,
  stringEmpty: rP,
  stringLimit: sP,
  inputBeNumber: aP,
  colFormatError: iP,
  stringIncludeSpace: cP,
  fileSizeLimit5MB: lP,
  excelTemplateError: uP,
  materialTypeManage: dP,
  materialNoImage: mP,
  productDataExcel: pP,
  materialExmple: fP,
  selectData: gP,
  pleaseSelectMater: _P,
  materialTypeList: $P,
  obtainMaterialTypeFail: hP,
  deleteConfirm: bP,
  salaryConfiguration: EP,
  pricingMethod: TP,
  reckonByTime: NP,
  reckonByPiece: yP,
  creator: PP,
  creationTime: CP,
  updatedBy: SP,
  goodProductPrice: DP,
  defectiveProductsPrice: IP,
  timePrice: RP,
  sizeCannotExceed10MB: vP,
  sizeCannotExceed5MB: MP,
  importTemplate: FP,
  configDataExist: OP,
  illegalMaterials: kP,
  illegalProcess: xP,
  insertFailed: wP,
  deleteMasterDataFailed: AP,
  illegalPricingMethod: LP,
  columnConfigurationError: BP,
  deleteConfiguration: WP,
  confirmDeleteConfiguration: UP,
  addSalaryConfiguration: qP,
  editSalaryConfiguration: VP,
  salaryConfigImportTemplate: jP,
  to: GP,
  startDate: zP,
  endDate: QP,
  pricingMethodValidate: HP,
  productAndProcessDuplicate: YP,
  requiredNumberRules: KP,
  parentMaterialNumber: XP,
  parentMaterialName: JP,
  bomVersion: ZP,
  childMaterialNumber: eC,
  childMaterialName: tC,
  unitUsage: oC,
  bomExmple: nC,
  bomDataExcel: rC,
  bomModifyRecord: sC,
  bomHistory: aC,
  editBom: iC,
  addBom: cC,
  successfullyDeleted: lC,
  modiDetail: uC,
  beforeModi: dC,
  afterModi: mC,
  parentInfo: pC,
  childInfo: fC,
  bomAddChild: gC,
  bomIsUsingInPdm: _C,
  warning: $C,
  childMoreThanOneHundred: hC,
  atLeastOneMaterial: bC,
  uploadExcelFile: EC,
  dragFileAndUploadFile: TC,
  excelImportLengthMaxIsOneThousand: NC,
  customerFormSetting: yC,
  formStatus: PC,
  addForm: CC,
  editForm: SC,
  digit: DC,
  annex: IC,
  radio: RC,
  checkBox: vC,
  formBasicSettings: MC,
  formDescription: FC,
  formContentDesign: OC,
  addUpTo50Fields: kC,
  operate: xC,
  field: wC,
  fieldProperties: AC,
  guiding: LC,
  promptDescription: BC,
  optionalRange: WC,
  addOptionalOptions: UC,
  previewEnd: qC,
  optionRepetition: VC,
  createCustomFields: jC,
  editCustomFields: GC,
  customFormQuery: zC,
  batchExport: QC,
  exp: HC,
  customFieldValues: YC,
  customFieldNumber: KC,
  customFieldType: XC,
  isMandatory: JC,
  enableOrNot: ZC,
  addaNewField: eS,
  time: tS,
  duplicateOptions: oS,
  pleaseAddField: nS,
  alreadyExits: rS,
  confirmDelete: sS,
  alreadyBound: aS,
  fieldNumber: iS,
  submitSuccess: cS,
  corrects: lS,
  denys: uS,
  formDetails: dS,
  BOMReminder: mS,
  please: pS,
  batchShutdown: fS,
  batchUpdata: gS,
  productionOrgin: _S,
  moreProcessEdit: $S,
  moreProductEdit: hS,
  organizationName: bS,
  organizationCode: ES,
  organizationSetting: TS,
  addOrganization: NS,
  editOrganization: yS,
  shrinkage: PS,
  level: CS,
  lastLevelMark: SS,
  productionLineMark: DS,
  parentOrganization: IS,
  deleteOrganizationWarning: RS,
  selectWarning: vS,
  stationCode: MS,
  stationName: FS,
  productLine: OS,
  productDevice: kS,
  operationMode: xS,
  investmentMark: wS,
  yieldMark: AS,
  deleteStationWarning: LS,
  addProcessRow: BS,
  addProcessParams: WS,
  ExcelImport: US,
  ProcessSocurceList: qS,
  excelFileType: VS,
  clickOrDragToImport: jS,
  numberName: GS,
  numberPreview: zS,
  targetForm: QS,
  numberPrefix: HS,
  serialNumberLength: YS,
  conditionBox: KS,
  conditionValue: XS,
  startCode: JS,
  endCode: ZS,
  illegalEmpty: e1,
  intervalSetting: t1,
  numberingRules: o1,
  productionProgramme: n1,
  circulationLabel: r1,
  relayWords: s1,
  productNumber: a1,
  customCode: i1,
  partNumBefore: c1,
  partNumAfter: l1,
  year: u1,
  month: d1,
  yearMonth: m1,
  yearMonthDay: p1,
  integerWithin10: f1,
  delRulesComfirm: g1,
  repeatedRules: _1,
  serialNumberLengthLimit: $1,
  numberInterval: h1,
  serialNumberReport: b1,
  ProcessList: E1,
  preSource: T1,
  sourceType: N1,
  source: y1,
  sourceName: P1,
  processDelTooltip: C1,
  allRecordsNum: S1,
  selectedRecordsNum: D1,
  classes: I1,
  bacthUpdataContent: R1,
  numericValueGreaterThanZero: v1,
  printTemplateClassification: M1,
  confirmCancel: F1,
  cancelTip: O1,
  only20Data: k1,
  excelErrorProcess: x1,
  excelI18nDiff: w1,
  productBomList: A1,
  valueNoExist: L1,
  exportErrorData: B1,
  nothingImport: W1,
  shrink: U1,
  expandOpen: q1,
  currentCount: V1,
  productList: j1,
  productionManagement: G1,
  productionOrder: z1,
  factoryModeling: Q1,
  technologyManagement: H1,
  productionWorkstation: Y1,
  systemSettings: K1,
  equipmentSettings: X1,
  staffManagement: J1,
  lowestLevelNode: Z1,
  templateClassification: e2,
  templateName: t2,
  templatesSystem: o2,
  default: "默认",
  workstationQR: n2,
  deviceQR: r2,
  personnelQR: s2,
  templatesSystemDeleted: a2,
  deleteSelectedData: i2,
  templateNameDuplication: c2,
  productDelTooltip: l2,
  BacthProductDelTooltip: u2,
  ProcessHierarchy: d2,
  addPosition: m2,
  editPosition: p2,
  copyPosition: f2,
  materialCategory: g2,
  categoryName: _2,
  categoryNumber: $2,
  categoryCited: h2,
  selectCategoryCited: b2,
  parentCategory: E2,
  materialCategoryTemplate: T2,
  forEmpty: N2,
  categoryNameRestrictions: y2,
  parentCategoryNotExist: P2,
  levelLimitation: C2,
  modifyFields: S2,
  updateSuccess: D2,
  updateError: I2,
  chooseFinalCategory: R2,
  filesType: v2,
  mapping: M2,
  materialManagement: F2,
  listOfDocuments: O2,
  notRequired: k2,
  dateRangeArea: x2,
  radioButton: w2,
  checkBoxButton: A2,
  checkDataEnabled: L2,
  checkDataDeactivated: B2,
  eachCustomFieldsEnabled80: W2,
  fieldNamesCannotDuplicated: U2,
  selectRouteTooltip: q2,
  pleaseWriteTrueOrFalse: V2,
  errorOrganizationCode: j2,
  errorOrganizationName: G2,
  errorOrganizationRemark: z2,
  repeatOrganizationName: Q2,
  organizationTempNotice: H2,
  numberOfJobApplicationsCard: Y2,
  defaultWorkReporting: K2,
  percentage: X2,
  workReportingMethod: J2,
  reportingStaff: Z2,
  adjustment: eD,
  numberOfJobApplicationsTip: tD,
  percentageTip: oD,
  defaultWorkReportingTip: nD,
  workReportingMethodTip: rD,
  adjustmentTip: sD,
  workStartCard: aD,
  workStartCardTip: iD,
  workReportingCard: cD,
  workReportingCardTip: lD,
  workStartStaffNumberCard: uD,
  workStartStaffNumberCardTip: dD,
  reportingStaffTip: mD,
  sourceProcess: pD,
  targrtProcess: fD,
  processParamsCopy: gD,
  totalNumberOfJobApplications: _D,
  numberOfReportedGoodRroducts: $D,
  positiveInteger: hD,
  productCollect: bD,
  dimension: ED,
  parameter: TD,
  remainingDemandQuantity: ND,
  LastReportedCount: yD,
  transferCardReporting: PD,
  defaultToEmpty: CD,
  defaultLogin: SD,
  defaultLastTime: DD,
  notAdjustment: ID,
  notAdjustmentWithSameProduct: RD,
  needAdjustment: vD,
  notControl: MD,
  startControlType1: FD,
  startControlType2: OD,
  totalNotExceedPrevious: kD,
  goodProductsNumberNotExceedPrevious: xD,
  totalNotExceedPreviousKeyProcess: wD,
  goodProductsNumberNotExceedPreviousKeyProcess: AD,
  singlePerson: LD,
  multiplePeople: BD,
  addData: WD,
  abnormalSetting: UD,
  abnormalProjectSetting: qD,
  abnormalRuleSetting: VD,
  abnormalCustomSetting: jD,
  electronicSafetyLamp: GD,
  productionTimeMonitoring: zD,
  exceptionType: QD,
  monitoringType: HD,
  groupName: YD,
  processingTime: KD,
  cpk: XD,
  processingTimeAbnormal: JD,
  standardTimeAbnormal: ZD,
  mastNumber: eI,
  mastRNumber: tI,
  mastCNumber: oI,
  illegalData: nI,
  mastSNumber: rI,
  monitoringIndex: sI,
  thereIsNoEquipment: aI,
  noMachine: iI,
  newconfirmation: cI,
  cover: lI,
  modifySuccess: uI,
  modifyFailure: dI,
  normProcessText: mI,
  normStandardText: pI,
  normCpkText: fI,
  addMonitoringIndex: gI,
  modifyMonitoringIndex: _I,
  minutes: $I,
  outOfRange: hI,
  monitoringRange: bI,
  productInformation: EI,
  resourceName: TI,
  reminderMethod: NI,
  mail: yI,
  largeScreensignage: PI,
  notifyingPersonnel: CI,
  exceptionLevel: SI,
  exceptionLevelColorRepeat: DI,
  abnormalColorIdentification: II,
  exceptionLevelConfiguration: RI,
  addExceptionLevel: vI,
  exceptionRuleName: MI,
  exceptionRuleAdd: FI,
  exceptionRuleEdit: OI,
  exceptionProject: kI,
  exceptionProjectName: xI,
  levelConfiguration: wI,
  addExceptionProject: AI,
  confirmDeleteExceptionLevel: LI,
  addExceptionRule: BI,
  associatedProjects: WI,
  delExceptionRuleWarning: UI,
  associatedExceptionProjects: qI,
  editExceptionRule: VI,
  exceptionRule: jI,
  confirmArrival: GI,
  exceptionHandling: zI,
  verificationReview: QI,
  confirmArrivalTip: HI,
  closeException: YI,
  verificationReviewTip: KI,
  sacn: XI,
  exceptionHandler: JI,
  reviewUser: ZI,
  initiatorReview: eR,
  configureAuditUsers: tR,
  abDepartment: oR,
  abuser: nR,
  messageNotification: rR,
  notificationGrading: sR,
  notificationGradingTip: aR,
  repeatedReminder: iR,
  notifyPeople: cR,
  numberOfTimes: lR,
  times: uR,
  interval: dR,
  addRating: mR,
  notificationMethod: pR,
  weChat: fR,
  textMessage: gR,
  dingTalk: _R,
  associatedExceptionRule: $R,
  handle: hR,
  detail: bR,
  station: ER,
  totalDuration: TR,
  abnormalDuration: NR,
  promoter: yR,
  initiationTime: PR,
  exceptionDescription: CR,
  actualProcessor: SR,
  ExplanationOfAbnormalReasons: DR,
  arrivalprocessingTime: IR,
  processingCompletionTime: RR,
  processTime: vR,
  actualReviewer: MR,
  actualReviewTime: FR,
  auditResult: OR,
  auditInstructions: kR,
  delExceptionClassError: xR,
  exceptionClassNameDuplicate: wR,
  illegalAuditType: AR,
  illegalNotification: LR,
  delexceptionProjecttWarning: BR,
  delexceptionProjectError: WR,
  delexceptionLevelError: UR,
  exceptionProjectNameDuplicate: qR,
  reportWithOutStart: VR,
  reportWithOutStartTip: jR,
  startReportWarning: GR,
  reportWithOutStartWarning: zR,
  printedFirstData: QR,
  selectPrintingTemplate: HR,
  modelSpecifications: YR,
  imagePreview: KR,
  dragFileHereOr: XR,
  clickToUpload: JR,
  pleaseEnterQualifiedHyperlink: ZR,
  numberUploadsCannotExceed5: ev,
  uploadFileSize20MB: tv,
  downloadSuccessful: ov,
  customFieldIDIsIllegal: nv,
  illegalDocumentType: rv,
  customFieldsAreRequired: sv,
  processManagementFillingInstructions1: av,
  processManagementFillingInstructions2: iv,
  processManagementFillingInstructions3: cv,
  processManagementFillingInstructions4: lv,
  processManagementFillingInstructions5: uv,
  processManagementFillingInstructions6: dv,
  processManagementFillingInstructions7: mv,
  processManagementFillingInstructions8: pv,
  customOptionNotExist: fv,
  customMultiOptionNotExist: gv,
  parallel: _v,
  serialCommunication: $v,
  changeRunModeAlert: hv,
  deleteStationAlert: bv,
  pleaseCheckUploaded: Ev,
  repeatedRuleName: Tv,
  addPrintingTemplate: Nv,
  editPrintingTemplate: yv,
  copyPrintingTemplate: Pv,
  excelErrorRoute: Cv,
  excelEmptyOrTemplateNo: Sv,
  materialDetails: Dv,
  optionsCannotRepeated: Iv,
  repetitiousNumberPrefix: Rv,
  printTemplateName: vv,
  repeatedProductionCollection: Mv,
  sameProductionOrganization: Fv,
  programCallAnalysis: Ov,
  programCallNum: kv,
  callNum: xv,
  programName: wv,
  processPath: Av,
  materialCodeLimit: Lv,
  batchRepeatProcess: Bv,
  pendingApproval: Wv,
  failNo: Uv,
  toExamine: qv,
  archiveBackupEditing: Vv,
  archiveBackupReview: jv,
  pleaseEnterTheReview: Gv,
  noteApprovedFilesPage: zv,
  passThrough: Qv,
  notPass: Hv,
  duplicateFileNameExistingFile: Yv,
  materialLabelIssuance: Kv,
  labelingIssuance: Xv,
  labelType: Jv,
  labelSourceObject: Zv,
  tagsNumber: eM,
  latestLabelIssuer: tM,
  latestLabelReleaseTime: oM,
  labelIssuer: nM,
  labelReleaseTime: rM,
  circulationTagNumber: sM,
  materialLabel: aM,
  noType: iM,
  materialMasterData: cM,
  tagSourceNumber: lM,
  tagNumberingRules: uM,
  rowExport: dM,
  labelIssuanceSource: mM,
  manuallyAddTags: pM,
  tagNumber: fM,
  quantityPerLabel: gM,
  batchReleaseLabels: _M,
  numberRuleName: $M,
  labelRulesPreview: hM,
  batchIssuanceQuantity: bM,
  generate: EM,
  productionWorkOrderNumber: TM,
  boundQuantity: NM,
  numberOfTags: yM,
  labelImportTemplate: PM,
  excelTemplateFields: CM,
  orderNotExist: SM,
  materialNotExist: DM,
  tagValidate: IM,
  releaseTagsList: RM,
  salesOrderNumber: vM,
  expectedConstructionStartDateRange: MM,
  creationTimeRange: FM,
  partNumber: OM,
  materialSpec: kM,
  finishDate: xM,
  alreadyOverdue: wM,
  selectMaterialMasterData: AM,
  selectProductionWorkOrder: LM,
  return: "返回",
  confirmReturn: BM,
  returnTip: WM,
  deleteTagEmptyMsg: UM,
  deleteTagTip: qM,
  plsSelectLabelSource: VM,
  documentNumber: jM,
  productionTagExcelTemplate: GM,
  materialTagExcelTemplate: zM,
  tagExcelTemplate: QM,
  firProductionTip: HM,
  secProductionTip: YM,
  firMaterialTip: KM,
  secMaterialTip: XM,
  firDefaultTip: JM,
  secDefaultTip: ZM,
  labelReplacementBinding: eF,
  availableRemainingNumber: tF,
  noAvailableNumber: oF,
  tagChangeBindingMsg: nF,
  tagSelectBindingMsg: rF,
  successfullyChangedBinding: sF,
  orderNotChange: aF,
  productNumNotChange: iF,
  columnNotLessSix: cF,
  columnFrozenFour: lF,
  selectBindData: uF,
  tagPublishQR: dF,
  plsSelectData: mF,
  printTag: pF,
  size: fF,
  sStartTime: gF,
  sEndTime: _F,
  expectedStartTime: $F,
  changeTagPublishBindFail: hF,
  fieldsCannotBeRepeated: bF,
  productProcessTemplate: EF,
  inventorySetting: TF,
  enableDefaultRepository: NF,
  enableShelfLifeManagement: yF,
  outboundWarehouse: PF,
  shelfLifeUnit: CF,
  outboundWarehouseLocation: SF,
  qualityGuaranteePeriod: DF,
  reorderPoints: IF,
  storageWarehouse: RF,
  storageSpace: vF,
  warehouseSelection: MF,
  positionSelection: FF,
  sun: OF,
  qualityGuaranteePeriodRulesText: kF,
  sixDigitDecimalVerificationRulesText: xF,
  storageType: wF,
  storage_id: AF,
  storage_name: LF,
  storage_address: BF,
  storage_manager: WF,
  storage_phone: UF,
  storage: qF,
  theMinimumColumns6: VF,
  upTo4ColumnsFrozen: jF,
  defaultStoragePreset: GF,
  purchaseOrder: zF,
  salesOrder: QF,
  purchaseManagement: HF,
  salesOrderManagement: YF,
  productionMaterialRequisitionForm: KF,
  calculationOfWorkingHours: XF,
  schedulingMethod: JF,
  startingStationCalculation: ZF,
  completionStationCalculation: eO,
  beatPointCalculation: tO,
  minimumTimeIntervalMinutes: oO,
  beatPoint: nO,
  leadTime: rO,
  timeUnit: sO,
  minimumTransferCount: aO,
  loadingTime: iO,
  unloadingTime: cO,
  processAllDelTooltip: lO,
  zeroPositiveInteger: uO,
  addProcessSource: dO,
  generatePlan: mO,
  sortingAdjustmentSuccessful: pO,
  unpurchased: fO,
  currentInventory: gO,
  masterDataSetting: _O,
  calculate: $O,
  consumption: hO,
  safeStock: bO,
  recPurchaseQuantity: EO,
  purchaseCalculation: TO,
  mrpGroupManagement: NO,
  materialGroup: yO,
  materialIdName: PO,
  inventoryType: CO,
  mainSupplier: SO,
  materialOrder: DO,
  importData: IO,
  addGroup: RO,
  materialName: vO,
  materialAttr: MO,
  cantBeNull: FO,
  maxLength: OO,
  successfullyAdded_api: kO,
  repeatMaterial: xO,
  deleteSuccess: wO,
  repeatGroup: AO,
  exportdata: LO,
  planHistory: BO,
  addMaterialId: WO,
  enterMaterialKey: UO,
  importMaterialGroup: qO,
  consDate: VO,
  modiDate: jO,
  groupManagement: GO,
  editGroup: zO,
  confirmToReomve: QO,
  importG: HO,
  date: YO,
  addFailure: KO,
  editFailure: XO,
  deleteMaterialFailure: JO,
  introducedSuccess: ZO,
  noDataSelected: ek,
  introducedSuccessD: tk,
  calDate: ok,
  viewDetails: nk,
  calComplete: rk,
  pleaseReset: sk,
  conNotMet: ak,
  calSaveFail: ik,
  materialDescribe: ck,
  materialFounder: lk,
  materialConsDate: uk,
  materialModiDate: dk,
  stockModel1: mk,
  stockModel2: pk,
  stockModel3: fk,
  stockModel4: gk,
  stockModel5: _k,
  stockModel6: $k,
  stockModel7: hk,
  introducedSuccessE: bk,
  materialWarining1: Ek,
  materialWarining2: Tk,
  materialProperty1: Nk,
  materialProperty2: yk,
  materialProperty3: Pk,
  deleteGroupFailure: Ck,
  selectedGroupNoData: Sk,
  groupEmpty: Dk,
  mrpMaterialDetails: Ik,
  mrpSpec: Rk,
  mrpMinimumOrderQuantity: vk,
  mrpMinimumPackQuantity: Mk,
  treeGroup: Fk,
  processNamesCannotBeRepeated: Ok,
  treeSearch: kk,
  BackTip: xk,
  changeTreeTip: wk,
  confirmChange: Ak,
  workReportingMethodOfConsistOfTip: Lk,
  assemblyMethod: Bk,
  assemblyBinding: Wk,
  assemblyCardControl: Uk,
  numberTagReporting: qk,
  batchLabelReporting: Vk,
  formLabelReport: jk,
  completeSetComponents: Gk,
  componentComposition: zk,
  assemblyMethodTip: Qk,
  assemblyBindingTip: Hk,
  assemblyCardControlTip: Yk,
  processTemplateNoBoundSameMaterial: Kk,
  importTemplateTooltip: Xk,
  fileAssociation: Jk,
  productAssocaition: Zk,
  fileIsExitTooltip: ex,
  fileUpdataTooltip: tx,
  cancelUpload: ox,
  flowLabelReport: nx,
  isDefault: rx,
  setDefault: sx,
  labelSplitBox: ax,
  tagManagement: ix,
  tagIssue: cx,
  tagUnboxing: lx,
  tagUnpackRecord: ux,
  tagQueryReprint: dx,
  boxCodeLabel: mx,
  tagQueryAndReprint: px,
  systemTag: fx,
  boxPrintTemplate: gx,
  labelIssueTemplate: _x,
  customer: $x,
  manufacturer: hx,
  customerCode: bx,
  customerAbbreviation: Ex,
  contacts: Tx,
  contactNumber: Nx,
  contactAddress: yx,
  email: Px,
  fax: Cx,
  area: Sx,
  detailedAddress: Dx,
  invalidEmailAddress: Ix,
  invalidPhone: Rx,
  selectionNumber: vx,
  identificationName: Mx,
  PleaseSelect: Fx,
  codePreview: Ox,
  selectNumberingRuleFirst: kx,
  numberingWarning: xx,
  customerTip: wx,
  customerConfigImportTemplate: Ax,
  manufacturerName: Lx,
  manufacturerCode: Bx,
  manufacturerAbbreviation: Wx,
  manufacturerTip: Ux,
  customerImport: qx,
  manufacturerConfigImportTemplate: Vx,
  selectTips: jx,
  importTip: Gx,
  customerTip2: zx,
  manufacturerTip2: Qx,
  customerTip3: Hx,
  manufacturerTip3: Yx
}, Kx = "Language", Xx = "Welcome to Syntec SynFactory System!", Jx = "Please click your work page from the sidebar.", Zx = "loading", ew = "Confirm", tw = "Production Management", ow = "submit", nw = "Sale Order", rw = "Plan Development", sw = "Assembly work order", aw = "System Configuration", iw = "Hello", cw = "User", lw = "Work order reporting", uw = "Task", dw = "Work Reporting", mw = "Department Management", pw = "Actory", fw = "Basic Data", gw = "Material Master", _w = "Password", $w = "BOM", hw = "Unit of measurement", bw = "Setting of adverse causes", Ew = "Production Processes", Tw = "Product Process", Nw = "Process route management", yw = "Process Management", Pw = "Homepage", Cw = "Logout", Sw = "Log On", Dw = "Per Row", Iw = "Items", Rw = "Full Name", vw = "State", Mw = "Account Number", Fw = "Query", Ow = "Identity", kw = "Role", xw = "New Users", ww = "Action", Aw = "Index", Lw = "Mobile Phone", Bw = "Department Name", Ww = "Position", Uw = "Edit", qw = "Permission Configuration", Vw = "Shift", jw = "Role Management", Gw = "Role Name", zw = "Create Staff", Qw = "Creation Time", Hw = "Role Description", Yw = "Add Role", Kw = "Edit Role", Xw = "Role Personnel Setting", Jw = "Role Information", Zw = "Add Staff", eA = "Employee", tA = "Multiple", oA = "Staff List", nA = "Employee ID", rA = "Add Shift", sA = "Break time table", aA = "Shift mode name", iA = "Default Shift", cA = "Shift Name", lA = "Shift Time", uA = "Edit and Delete", dA = "Next Day", mA = "Add break time", pA = "Edit break time", fA = "Shift", gA = "Time Period", _A = "Break Start", $A = "Break End", hA = "Description", bA = "String length cannot exceed 50 characters", EA = "Time Interval", TA = "Type", NA = "Edit Shift", yA = "Please select shift", PA = "Edit shift time", CA = "Start Name", SA = "End Name", DA = "one-shift", IA = "two-shift", RA = "three-shift", vA = "four-shift", MA = "System Information", FA = "Process Management", OA = "Work report records", kA = "User Manage", xA = "User Manage(super management)", wA = "Save", AA = "Cancellation", LA = "New Department", BA = "Editing Department", WA = "Enable or not", UA = "Deactivate", qA = "All", VA = "Completed", jA = "Incomplete", GA = "Order Number", zA = "Delivery Date", QA = "Contract Number", HA = "Customer Name", YA = "Number of work orders", KA = "Add Success", XA = "Edit Success", JA = "Work order number", ZA = "Material Number", eL = "Material Name", tL = "Submit Error", oL = "Failed to add shift system", nL = "There are shifts with failed addition", rL = "There are shifts with failed editing", sL = "Process Route", aL = "Sub work order number cannot be empty", iL = "Material number, process path, process cannot be empty", cL = "Production work order number input error", lL = "Clear All", uL = "Standard Parameters", dL = "Process File", mL = "Main Program", pL = "Sub Program", fL = "File Name", gL = "File Type", _L = "Preview", $L = "Preview does not support this format", hL = "File path error", bL = "Other Files", EL = "Serial Synchronization", TL = "Custom Field", NL = "Product", yL = "MO Number", PL = "Station sub work order number", CL = "string search", SL = "Sub Process", DL = "Route Process ID", IL = "Equipment/Station", RL = "Equipment", vL = "Standard lead time", ML = "Big", FL = "Medium", OL = "Small", kL = "Customer Name", xL = "Sales order delivery date", wL = "Number of pieces required", AL = "Cannot be empty", LL = "Process Name", BL = "Process Number", WL = "Sub MO", UL = "The expected start time cannot be later than the expected completion time", qL = "The expected completion time cannot be earlier than the expected start time", VL = "Sort Setting", jL = "Ascending", GL = "Descending", zL = "Start Time", QL = "Total", HL = "Actual executive staff", YL = "Production Quantity", KL = "Number of good products", XL = "Number of defective products", JL = "More Information", ZL = "Record of adverse causes", e0 = "Number of adverse causes", t0 = "My work order", o0 = "Manual Reporting", n0 = "Scheduled Time", r0 = "Number of remaining required workpieces", s0 = "Total number of required workpieces", a0 = "Start", i0 = "Pause", c0 = "To be finished", l0 = "Assign", u0 = "Job Specification", d0 = "Error", m0 = "Load More", p0 = "Action", f0 = "Add", g0 = "Cannot have spaces at the beginning and end", _0 = "Modified Successfully", $0 = "Modification Failed", h0 = "Search", b0 = "Adverse Causes", E0 = "Notes", T0 = "Submit Fail", N0 = "Display deactivated items", y0 = "Enable or not", P0 = "Code", C0 = "Name of defect cause", S0 = "Newly added reasons for defects", D0 = "Edit reasons for defects", I0 = "Enable", R0 = "Required", v0 = "Prohibit entering spaces", M0 = "Only English numbers can be entered", F0 = "Cannot exceed 20 characters", O0 = "Cannot exceed 50 characters", k0 = "Type cannot be duplicated", x0 = "Disable Field Reminder", w0 = "Confirm Deactivation", A0 = "No Data", L0 = "Function connection failed! Your network status may be unstable. Please make sure the network connection is normal and try again. If you still can’t use it please contact your system administrator.", B0 = "Request Failure", W0 = "Request Successful", U0 = "Code cannot be repeated", q0 = "Please Select", V0 = "Start time interval", j0 = "close", G0 = "Excel Export", z0 = "Column Configuration", Q0 = "Number of Good Products", H0 = "Number of defective products", Y0 = "Processing start time", K0 = "Processing end time", X0 = "Completion Time", J0 = "No date range selected", Z0 = "Number", eB = "Cancel", tB = "Not dispatched", oB = "Started", nB = "Not started", rB = "Overdue Start", sB = "Overdue End", aB = "Completed", iB = "Closed", cB = "To be reprocessed", lB = "In the process of machine adjustment", uB = "Exception handling", dB = "Pause processing", mB = "Personnel", pB = "Operation sub work order number", fB = "Expected Start Time Interval", gB = "The number of required workpieces should be greater than 0", _B = "Total number of good products", $B = "Total number of defective products", hB = 'Click"+"to add a new defect reason, otherwise it will not be added', bB = "Select the reason for the defective product ", EB = "Enter the number of defective products", TB = "Select Department", NB = "Select Person", yB = "Automatically generate work order number", PB = "Maintain process path", CB = "The value needs to be an integer greater than 0", SB = "The value needs to be an integer", DB = "No product name information", IB = "No specification and model", RB = "Add Failed", vB = "Please check the required fields containing (*)", MB = "Process is empty", FB = "Successfully started", OB = "Completed successfully", kB = "Paused successfully", xB = "Assignment succeeded", wB = "Work order circulation card", AB = "Process Progress", LB = "Create work order", BB = "Expected executive staff", WB = "The number of required artifacts must not be zero or negative", UB = "Assign Personnel", qB = "Assignment Failed", VB = "Please select the cause of the defect", jB = "Report Success", GB = "Report Fail", zB = "Value must not be zero or negative", QB = "Total processing quantity", HB = "The production quantity should not be less than the number of defective products", YB = "The production quantity should be greater than 0", KB = "Operator", XB = "Work order status", JB = "Advanced Search", ZB = "More", eW = "Print", tW = "New Plan", oW = "Dispatch work orders", nW = "View Progress", rW = "Under Execution", sW = "Edit Schedule", aW = "The relevant work order tasks will be deleted together. Are you sure to execute?", iW = "Data Import", cW = "Excel Template", lW = "Excel Import", uW = "Duplicate name of defect cause", dW = "Defect Cause Template", mW = "Import Fail", pW = "Import file type must be (.xls) or (.xls) file.", fW = "The excel has no data", gW = "The EXCEL template is inconsistent with the system language family or does not comply with the standard EXCEL format", _W = "Import data check", $W = "Total number of articles", hW = "Success", bW = "Fail", EW = "Export of abnormal results", TW = "The following are the detailed reasons for the import failure", NW = "Pay attention to", yW = "Failure Reason", PW = "Check Result", CW = "Data already exists!", SW = "Empty", DW = "Not an English number", IW = "Length Exceeds", RW = "Cannot contain spaces", vW = "Repeat", MW = "The input format is correct, but the import request failed", FW = "Successfully imported all items", OW = "Submit Data Preview", kW = "Request Results", xW = "Excel data transaction limit is 500", wW = "Order number is empty", AW = "Order number and work order number can have a maximum of 50 digits", LW = "The material number and process path cannot be empty", BW = "Process does not exist", WW = "The process path does not exist", UW = "Material number does not exist", qW = "The required number of sub work orders in the process should be an integer greater than 0", VW = "The required number of work orders should be an integer greater than 0", jW = "Job number does not exist", GW = "Operation sub work order", zW = "Dispatch Successful", QW = "Dispatch Failed", HW = "Please confirm that the status of the work order you have selected is Not Dispatched before proceeding with work order delivery", YW = "Please select a work order that has not been dispatched", KW = "Plan development report", XW = "Successfully Imported", JW = "Product Management", ZW = "Please enter the material number", eU = "Please enter the material name", tU = "Product Type", oU = "Add Products", nU = "Excel Import", rU = "Excel Template", sU = "Product type management", aU = "Deactivate", iU = "Specification and model", cU = "Unit", lU = "Product Attributes", uU = "Product Status", dU = "Supplier Name", mU = "Illustrate", pU = "Do you want to delete the product", fU = "Delete the product", gU = "Product import template", _U = "Production", $U = "Procurement", hU = "None", bU = "Enter", EU = "Required items cannot be empty", TU = "The length cannot exceed 20", NU = "The length cannot exceed 50", yU = "The length cannot exceed 80", PU = "The length cannot exceed 100", CU = "The length cannot exceed 200", SU = "Successfully Edited", DU = "Editing Failed", IU = "Adding failed! The material number is duplicated.", RU = "Edit Product", vU = "Finish Product", MU = "Semi-finished Products", FU = "Raw Material", OU = "Cutting Tool", kU = "Semi Finished Material", xU = "Mold Tool", wU = "Mold", AU = "Product attribute format error, optional: Production, Procurement, None", LU = "Successfully Saved", BU = "Save Failed", WU = "Non Excel files", UU = "Excel is empty", qU = "Incorrect meter header", VU = "Product type list", jU = "The preset cannot be deleted", GU = "Type Name", zU = "Data Duplication", QU = "Delete product type?", HU = "The product type has already been used", YU = "Successfully Deleted", KU = "Delete Failed", XU = "Material number format error", JU = "Material name format error", ZU = "Specification and model format error", e5 = "Unit format error", t5 = "Product type format error", o5 = "Supplier name format error", n5 = "Product attribute format error, optional: Production, Procurement, None", r5 = "Description format error", s5 = "Import Success", a5 = "The following are the product details that failed to import", i5 = "Add a new process", c5 = "Self-Control", l5 = "Outsource", u5 = "Delete Reminder", d5 = "Process Type", m5 = "Manufacturing Type", p5 = "Processing Process", f5 = "Inspection Process", g5 = "Assembly Process", _5 = "Transportation Process", $5 = "Confirm deletion of process", h5 = "This process has already been used and cannot be deleted!!", b5 = "Delete Failed!", E5 = "Process Import Template", T5 = "Process number must not be duplicated", N5 = "Save Failed", y5 = "Required items cannot be empty", P5 = "Process number format error", C5 = "Incorrect format of process name", S5 = "Process type format error", D5 = "Manufacturing type format error", I5 = "Import was successful", R5 = "Non Excel files", v5 = "Excel is empty", M5 = "Incorrect meter header", F5 = "Enter", O5 = "Process route name", k5 = "Add process route", x5 = "Edit process route", w5 = "Default Route", A5 = "Number of processes", L5 = "Yes", B5 = "No", W5 = "Confirm deletion of process path", U5 = "Process import template", q5 = "The path name already exists under the same product", V5 = "The material number cannot be empty", j5 = "The process path name cannot be empty", G5 = "Incorrect format of process path name", z5 = "Material number does not exist", Q5 = "Process cannot be empty", H5 = "Process does not exist", Y5 = "The following are the details of the process template that failed to import", K5 = "Is it a default path", X5 = "Store related fields", J5 = "Add Process", Z5 = "Clear Process", eq = "Real time saving of process information support for processes", tq = "Please select a file", oq = "Process Sequence", nq = "File Settings", rq = "Sort", sq = "Please select a process", aq = "Data Redundancy", iq = "The process path name or number must not be duplicated!", cq = "Delete process route", lq = "Only English and numbers can be entered", uq = "Data Redundancy", dq = "Editing Process", mq = "Uploads", pq = "Delete Files", fq = "File Size", gq = "Uploader", _q = "Confirm deletion of file", $q = "Drawing", hq = "General Specifications", bq = "Inspection Specifications", Eq = "Tool Specifications", Tq = "Processing Program", Nq = "Material", yq = "Other", Pq = "Select Profile", Cq = "Upload time", Sq = "Uploading", Dq = "Upload Successful", Iq = "Upload Failed", Rq = "Duplicate File", vq = "Upload Status", Mq = "Process Correlation", Fq = "Process Correlation", Oq = "Edit Operation Association", kq = "The following are the details of the failed import operations", xq = "The following are the details of the work orders that failed to import", wq = "MES Management", Aq = "File Management", Lq = "Exception failed content export", Bq = "Number of materials per page", Wq = "Currently, no data has been uploaded", Uq = "Please clear the content first", qq = "The scan function only supports domain names with HTTPS", Vq = "The production work order number is empty", jq = "The required number of workpieces in the work order is empty or 0", Gq = "The required number of workpieces for the process is either empty or 0", zq = "The required number of workpieces for the work order must not be less than 0", Qq = "The required number of workpieces for the process must not be less than 0", Hq = "The process path is empty", Yq = "The material number is empty", Kq = "Successfully modified process information", Xq = "There is a failure item in line [{index}]", Jq = "In line [{index}]", Zq = "The work order value must be an integer and must not have a decimal point", e8 = "The process value must be an integer and must not have a decimal point", t8 = "Empty", o8 = "Only Chinese, English, and numbers can be entered", n8 = "The attachment type is incorrect! Supported formats", r8 = "Attachment size exceeds 10MB!", s8 = "String length cannot exceed 20 characters", a8 = "String length cannot exceed 50 characters", i8 = "String length cannot exceed 15 characters", c8 = "Form Category", l8 = "Form Name", u8 = "Form Number", d8 = "Custom field query failed", m8 = "Additional Forms", p8 = "Fill In", f8 = "The required document cannot be empty", g8 = "Please enter a number", _8 = "Number of job applications", $8 = "Click to modify", h8 = "The number of added defective products cannot be 0", b8 = "A quantity of 0 represents the deletion of this record. Do you want to continue?", E8 = "The start time should be less than or equal to the start of processing", T8 = "The start time should be less than or equal to the end of processing", N8 = "The start time should be less than or equal to the completion time", y8 = "Processing start should be greater than or equal to the start time", P8 = "Processing start should be less than or equal to processing end", C8 = "The start of processing should be less than or equal to the completion time", S8 = "Processing end should be greater than or equal to processing start", D8 = "The end of processing should be less than or equal to the completion time", I8 = "Processing end should be greater than or equal to the start time", R8 = "The completion time should be greater than or equal to the end of processing", v8 = "The completion time should be greater than or equal to the start of processing", M8 = "The completion time should be greater than or equal to the start time", F8 = "Work report modification record", O8 = "Modification of work report records", k8 = "Total number of work reports for subsequent processes <= total number of work reports for previous processes", x8 = "Manual reporting restriction setting", w8 = "Work reporting restriction setting", A8 = "Basic Settings", L8 = "There are currently no non networked devices available. Please go to the device settings page under the [Settings] module to maintain a different device", B8 = "There are currently no non networked devices available. Please go to the device settings page under the PC [Settings] module to maintain a different device", W8 = "Failed to obtain device information", U8 = "Top Priority", q8 = "Priority", V8 = "Secondary", j8 = "Least Important", G8 = "Normal", z8 = "Important Sort", Q8 = "There is currently no work report record for the current work order. Please confirm if it has been completed?", H8 = "Modification Time", Y8 = "Modify Personnel", K8 = "Modify Project", X8 = "Modify Content", J8 = "Original Content", Z8 = "Production Time(Hour)", eV = "Please assign at least one person!", tV = "The current work order has been started, there is no need to start again", oV = "The current work order has been completed and cannot be started again", nV = "The current work order has been completed, no need to repeat the operation", rV = "The current work order has not been started yet and cannot be completed", sV = "The current work order has been suspended, no need to repeat the operation", aV = "The current work order is not in the start status and cannot be paused", iV = "The current work order status is no longer in processing and cannot be reported for work", cV = "Please enter the correct time", lV = "Filled By", uV = "Fill in the time", dV = "Form filling record", mV = "Customize Form Settings", pV = "Form Settings", fV = "Successfully associated", gV = "Please select the material number", _V = "Drawing image", $V = "Standard Rule", hV = "Quality control rule", bV = "Cutting tools rule", EV = "Program", TV = "Part data", NV = "Others", yV = "Download File", PV = "Current assigned personnel", CV = "Has been assigned", SV = "Number of pieces required", DV = "Report failed, report count can not be 0", IV = "View", RV = "The numerical value must not be negative", vV = "The field name containing (*) is a mandatory field, please fill it out completely according to the specifications", MV = "Process deployment", FV = "The selection date cannot exceed the range of three months", OV = "The selection date cannot exceed the range of one month", kV = "File Download", xV = "Specification and model", wV = "Export of adverse statistical reports", AV = "Reporting for work", LV = "Statistical Dimension", BV = "Specification and model", WV = "Unable to disassemble", UV = "Work Order Approval Settings", qV = "Review Status", VV = "Reviewer", jV = "Review time interval", GV = "Review Time", zV = "Approved", QV = "Job application notes", HV = "Audited", YV = "Unaudited", KV = "Pending review record", XV = "[Note] This is for global settings. After opening the audit, all work report records need to be audited before they can take effect!", JV = "Enable Review", ZV = "Close Review", e6 = "Work application review", t6 = "After activation, the work order report for the corresponding process will need to be reviewed and modified during the review process, and the data will be updated after modification", o6 = "If the review is closed, all work report records will be deemed approved by default. Are you sure to close?", n6 = "Approved", r6 = "Cancel Review", s6 = "Actual job applicants", a6 = "Review Success", i6 = "Reject Rate", c6 = "The proportion of defective products", l6 = "Proportion", u6 = "Negative Statistics", d6 = "Failed to obtain review status", m6 = "Customer Form", p6 = "File Preview", f6 = "Actual job applicants", g6 = "Drag and drop sorting", _6 = "Confirm Completion?", $6 = "The current process has not yet reached the required number of workpieces. Do you want to force completion?", h6 = "Compulsory Completion", b6 = "There are currently unapproved work report records. Do you want to confirm completion?", E6 = "After this work report, the number of work reports for the current process will exceed the required number of workpieces. Are you sure to confirm the work report?", T6 = "The current reported work quantity is 0. Are you sure to complete it?", N6 = "Batch Print", y6 = "Select Print Template", P6 = "Order QR code", C6 = "Work order circulation card", S6 = "Batch Size", D6 = "Process List", I6 = "Export Order Preview", R6 = "Please select the work order that needs to be printed first.", v6 = "Process QR code", M6 = "Get sub-work orders information fail", F6 = "Get order serial numbers information fail", O6 = "Get all serial numbers fail", k6 = "Process sub work order number", x6 = "No blank characters allowed", w6 = "The total number of work reports for subsequent processes<=the total number of work reports for previous processes", A6 = "Enable critical process control. There is no limit on the number of work reports for all previous processes in critical processes; the total number of work reports for subsequent processes in critical processes cannot exceed the total number of work reports for critical processes.", L6 = "The previous process status is completed, and the subsequent process can only start", B6 = "Enable critical process control, with no limit on the number of work reports for all previous processes in the critical process. If the critical process is not completed, all subsequent processes in the critical process cannot start.", W6 = "Process reporting quantity control", U6 = "Process start status card control", q6 = "Front and rear station process card control", V6 = "Critical process control", j6 = "Critical Process", G6 = "Report Fail!", z6 = "The control of the number of processes in the front and rear stations has been activated, and the total number of reported processes in the back station cannot exceed that in the front station!", Q6 = "The quantity control of critical processes has been activated, and the total number of post station work reports for critical processes cannot exceed that of critical processes!", H6 = "Start Fail!", Y6 = "The front and rear station process status control has been activated. The previous process status is completed, and the subsequent process can only start!", K6 = "The critical process status control has been activated, and the critical process is completed before the subsequent process can start!", X6 = "Is critical process", J6 = "The key process input does not meet the requirements. Please enter 'Yes' or' No '", Z6 = "Settings", e7 = "Column Configuration", t7 = "Return to default", o7 = "Production Order Level", n7 = "Process Order Level", r7 = "Process resource hierarchy", s7 = "The displayed fields must not exceed 18 fields", a7 = "The displayed fields must not exceed 7 fields", i7 = "Set Successfully", c7 = "The work order hierarchy display field must not be less than 2 fields", l7 = "Dispatch work orders to the site and report work orders", u7 = "Order Sharing", d7 = "Please check the order you want to share first!", m7 = "The currently selected work order belongs to different orders. Please select work orders under the same order to share！", p7 = "Order tracking QR code", f7 = "Download", g7 = "Order Progress", _7 = "Order Tracking", $7 = "Cannot exceed 250 characters", h7 = "Process Notes", b7 = "Last update time", E7 = "Process Remarks", T7 = "Department", N7 = "Deactivated", y7 = "Planned completion date", P7 = "Estimated Time", C7 = "Turn off scanning", S7 = "Machine Group", D7 = "Equipment/Station", I7 = "Deactivated ", R7 = "No Group", v7 = "Salary calculation failed", M7 = "If the setting up for reporting work directly without starting work is enabled, the manual reporting restriction setting will become invalid. Are you sure to enable it?", F7 = "Setting up for reporting work directly without starting work", O7 = "Open", k7 = "Close", x7 = "[Note] This is for MES global settings!", w7 = "Reporting time interval", A7 = "Completion time interval", L7 = "Only display [My Work Orders]", B7 = "Only display [My Records]", W7 = "Processing end time interval", U7 = "The maximum filtering time interval cannot exceed one year", q7 = "There may be other users reviewing, please refresh before proceeding", V7 = "Agent reporting function", j7 = "Custom settings for work orders", G7 = "Custom settings for reporting work", z7 = "Add custom field", Q7 = "Edit custom field", H7 = "Display disabled fields", Y7 = "Supports adding up to 80 (excluding deactivation)", K7 = "Batch Operation", X7 = "Cancel batch operation", J7 = "Batch Enable", Z7 = "Batch Disabled", ej = "Drag and drop sort", tj = "Field Name", oj = "Field Type", nj = "Item", rj = "Field Properties", sj = "Guiding Text", aj = "Please enter the guiding text when filling in the field", ij = "Text", cj = "Number", lj = "Date", uj = "Copy", dj = "Copy", mj = "Copy and add process path", pj = "If the preset path of the product already exists, it cannot be modified", fj = "There must be a process under a path", gj = "Work order import template", _j = "Work order&process import TMPL", $j = "Instructions for filling out Excel templates:", hj = "1.The customer name of the same order and the order delivery date need to be the same. If the customer name of the work order with the same order number is different from the order delivery date, the relevant data of the first work order will be overwritten by default", bj = "2.The production work order number cannot be duplicated. If not entered, it will be automatically generated after importing", Ej = "3.Important sorting input number (0-4), the larger the number, the higher the priority", Tj = "4.Enter the corresponding process path name in the process path field", Nj = "5.The content filled in the process field is the process sequence (number), which needs to be the maintained process in the process path", yj = "6.If there are multiple expected executors (job numbers) of the process, separate them with English commas", Pj = "7.For each work order, there are several processes in the process path, and there are only a few lines of data", Cj = "Filling Instructions", Sj = "A product process has several steps, and importing them into a file requires several lines of data", Dj = "In a product process with multiple rows of data, the value of the 'whether it is a preset path' field is taken as the first material number in each group, If not filled in, all will default to 'no'", Ij = "The system will automatically convert the process sequence corresponding to each material in the imported file into the process sequence of the product process in the system", Rj = "Select import template", vj = "Only import work orders", Mj = "Import work orders and process details", Fj = "Plan to develop a work order import template", Oj = "Plan to develop work orders and process import templates", kj = "Important sorting is empty", xj = "The imported file type must be a (.xlsx) file", wj = "Repeated processes with the same production order number", Aj = "Contains failed verification, please check", Lj = "Customization of process path", Bj = "Jump to the", Wj = "Page", Uj = "Add work order", qj = "Edit work order", Vj = "Work order creation", jj = "Base Field", Gj = "Please select custom field", zj = "Number of good products", Qj = "Number of defective products", Hj = "Process sub work order status", Yj = "Equipment production quantity", Kj = "Basic work report field filling", Xj = "Custom work report field filling", Jj = "Custom form filling", Zj = "Basic field modification", e9 = "Custom field modification", t9 = "Custom record for job reporting", o9 = "Custom field name", n9 = "Custom field record", r9 = "The available inventory for work order [{arr}] is insufficient. Please confirm if a delivery work order needs to be executed", s9 = "The production quantity is automatically entered into the setting", a9 = "Automatic completion function setting for process", i9 = "Default Display", c9 = "Default display of required number of workpieces", l9 = "When the automatic completion function is turned on, the review function cannot be enabled!", u9 = "When the review function is turned on, the automatic completion function cannot be enabled!", d9 = "Data Collection", m9 = "The start time, end time, and device fields must be filled in!", p9 = "Data collection can only collect data from connected devices!", f9 = "The machine is out of service and cannot be delivered", g9 = "The numerical value shall not exceed eight digits", _9 = "The number of processes in the process path cannot exceed 200", $9 = "The manual reporting restriction setting has been enabled, and the audit cannot be closed", h9 = "Consumption", b9 = "Procurement Not Progressing", E9 = "Stock Model", T9 = "Finished Product Inventory", N9 = "Patch Inventory", y9 = "BS Inventory", P9 = "Adjusted Inventory", C9 = "Batch Rolling Inventory", S9 = "Batch Inventory", D9 = "Rolling Inventory", I9 = "MRP Setting", R9 = "Replenishment Quantity", v9 = "Number of Turnover Days", M9 = "Adjust Magnification", F9 = "Minimum Order Quantity (MOQ)", O9 = "Minimum Pack Quantity (MPQ)", k9 = "Reorder Point", x9 = "Safety Stock", w9 = "Inventory Replenishment Amount", A9 = "Delivery Date", L9 = "The value must not be zero or negative", B9 = "Day", W9 = "The value must be an integer without a decimal point", U9 = "Material Info", q9 = "The value must not be negative", V9 = "Inventory mode has been selected, MRP setting related content is required", j9 = "Hour", G9 = "Minute", z9 = "Second", Q9 = "Working hour unit", H9 = "Process Requirements", Y9 = "Integer bits cannot exceed 8 bits", K9 = "The decimal place cannot exceed 3 digits", X9 = "Working hour unit import format error", J9 = "Standard working hours must be positive numbers", Z9 = "Product File", e4 = "Number of work order requirements", t4 = "Number of process requirements", o4 = "Production Report", n4 = "Number of process requirements", r4 = "Expected processing equipment", s4 = "Switching machines and lines", a4 = "Debugging Item", i4 = "Debugging Instructions", c4 = "Start adjusting the machine", l4 = "Machine adjustment successful!", u4 = "Failed to switch the state during machine adjustment!", d4 = "The current station sub work order has not yet set a station", m4 = "System Error", p4 = "Adjustment Equipment", f4 = "Resource Assignment", g4 = "Personnel Assignment", _4 = "Device Assignment", $4 = "Current assigned device", h4 = "Select Group", b4 = "Select Device", E4 = "Manufacturing execution settings", T4 = "Generate work QRcode", N4 = "Personnel work log", y4 = "Settings Page", P4 = "Setting Item", C4 = "Reset", S4 = "Generate QRcode", D4 = "Download QRcode", I4 = "Setting Size", R4 = "Please set QRcode first", v4 = "QRcode", M4 = "Copy QRcode URL", F4 = "Size must be 0 to 450", O4 = "Work Project", k4 = "Adjustment Project", x4 = "Adjustment Personnel", w4 = "Adjustment time interval", A4 = "The current device is undergoing machine adjustment in process", L4 = " . Continuing the operation will end the previous machine adjustment task. Do you want to continue?", B4 = "Adjustment StartTime", W4 = "Adjustment EndTime", U4 = "Adjustment Duration(Hour)", q4 = "Production", V4 = "Production Work Order", j4 = "Speed of progress", G4 = "Defective Rate", z4 = "Actual start time", Q4 = "Actual completion time", H4 = "Select Device", Y4 = "Selected【{num}】Items", K4 = "Update Person", X4 = "Update Time", J4 = "Process template name", Z4 = "The process information of the process template supports real-time saving", eG = "The currently selected process has an exception", tG = "Duplicate process template names", oG = "Add process template", nG = "Edit process template", rG = "Selected", sG = "Term", aG = "The process template name cannot be empty", iG = "Process template name format error", cG = "Import process template", lG = "Process Template", uG = "Column configuration information query failed", dG = "Administration", mG = "There must be a process under a template", pG = "Files Delete", fG = "Data Error", gG = "Please select files", _G = "Add Custom Column", $G = "Show Disabled Column and Sort Settings", hG = "Sort Up", bG = "Sort Down", EG = "Restart", TG = "Sorting Failed", NG = "Confirm the disabled column", yG = "Item Order", PG = "Custom Attribute Name", CG = "Display Type", SG = "Options Number", DG = "Process Level", IG = "Custom drop-down option", RG = "Hand Input", vG = "Drop-down option", MG = "Hyperlink", FG = "Edit Custom Column", OG = "Drop-down Option Setting", kG = "Drop options is required.", xG = "Please complete the required fields", wG = "Corresponding class can only add {number} custom attributes", AG = "Column cannot have special characters", LG = "Add a custom option", BG = "Save Basic Column", WG = "If you select this option in this custom field, the system will not keep it. Do you confirm to delete this option?", UG = "Machine Group", qG = "Product Route Version", VG = "File type name", jG = "Default data cannot be update", GG = "Get file type failed", zG = "The file Type has been used and cannot be deleted", QG = "Debugging Item", HG = "Add machine adjustment project", YG = "Modify machine adjustment project", KG = "Machine adjustment instructions", XG = "Write back the number of work pieces", JG = "Are you sure to delete this data?", ZG = "String length cannot exceed 200 characters", ez = "Duplicate machine adjustment project name", tz = "File Archive Management", oz = "Document Custom Field", nz = "Custom Field", rz = "Material Customization", sz = "Process Customization", az = "Customization of process route", iz = "Custom file type", cz = "Work order customization", lz = "Customized job reporting", uz = "Customized reasons for defects", dz = "Custom Tuning", mz = "Template has issues", pz = "Please check the number of header fields", fz = "Please check the order or content of the header fields", gz = "The number of processes added to a work order cannot exceed 200", _z = "Cancel Deactivation", $z = "Production", hz = "Procurement", bz = "None", Ez = "Finished Material", Tz = "Basic Field", Nz = "Material Type", yz = "Material Category", Pz = "Material Properties", Cz = "Material Status", Sz = "Main supplier name", Dz = "Batch number rule", Iz = "Image Import", Rz = "Custom field query failed", vz = "Batch query failed", Mz = "The image size limit is 10MB. Please select a new image", Fz = "The image format does not match, please select a new image", Oz = "Required fields cannot be empty", kz = "There must be no spaces before or after the material name", xz = "Continue to add product information", wz = "Add new materials", Az = "Edit Materials", Lz = "Quantity of imported materials", Bz = "Remit", Wz = "Number of rows", Uz = "Reason", qz = "Field Name", Vz = "Input cannot be empty", jz = "Input length exceeds{maxLength}", Gz = "The input must be a number", zz = "The input does not conform to the format", Qz = "Input must not have spaces", Hz = "The file size limit is 5MB", Yz = "EXCEL does not conform to the standard EXCEL format", Kz = "Material type management", Xz = "This material has no image preview available", Jz = "Material Information Report", Zz = "Material Import Template", eQ = "Please select data first", tQ = "Please select the material first", oQ = "List of material types", nQ = "Failed to obtain the list of material types", rQ = "Confirm to delete the following material types?", sQ = "Salary Configuration", aQ = "Pricing Method", iQ = "Reckon by time", cQ = "Reckon by piece", lQ = "Creator", uQ = "Creation Time", dQ = "Updated By", mQ = "Unit price of good products", pQ = "Unit price of defective products", fQ = "Timed unit price", gQ = "The file size cannot exceed 10MB", _Q = "The file size cannot exceed 5MB", $Q = "Import Template", hQ = "Duplicate material code and process code simultaneously", bQ = "Illegal Materials", EQ = "Illegal Process", TQ = "Insertion Failed", NQ = "Failed to delete master data", yQ = "Illegal pricing method", PQ = "The number of non fixed columns cannot be less than four", CQ = "Delete Configuration", SQ = "Confirm to delete salary configuration", DQ = "Add salary configuration", IQ = "Edit salary configuration", RQ = "Salary configuration template", vQ = "To", MQ = "Start Date", FQ = "End Date", OQ = "Please enter【Reckon by time】or【Reckon by piece】", kQ = "【Product part number】and【Process Number】duplicated", xQ = "Please enter a number with no more than 8 whole digits, no more than 3 decimal places, and greater than or equal to 0", wQ = "Parent item material number", AQ = "Parent material name", LQ = "BOM Version", BQ = "Sub item material number", WQ = "Sub item material name", UQ = "Quantity-per", qQ = "BOM import template", VQ = "BOM Report", jQ = "BOM modification record", GQ = "BOM Historical Version", zQ = "Edit BOM information", QQ = "Add BOM information", HQ = "Successfully Deleted", YQ = "Modify Details", KQ = "Before Modification", XQ = "After Modification", JQ = "Parent product information", ZQ = "Sub item product information", eH = "Add sub item products", tH = "The current BOM version is already in use in {route}. Are you sure you want to modify it?", oH = "Remind", nH = "The number of sub item materials shall not exceed 100", rH = "At least one part number needs to be selected", sH = "Upload Excel", aH = "Drag the file here or click to upload the file", iH = "The number of imported data cannot exceed 1000", cH = "Customer Form Setting", lH = "Form Status", uH = "Add Custom Form", dH = "Edit Custom Form", mH = "Digit", pH = "Annex", fH = "Radio", gH = "Multiple Choice", _H = "Basic Settings for Forms", $H = "Form Description", hH = "Form Content Design", bH = "Add up to 50 fields", EH = "Operate", TH = "Field Name", NH = "Field Properties", yH = "Guiding Text", PH = "Reminder Description", CH = "Optional range", SH = "Add optional options", DH = "Preview End", IH = "Option repetition", RH = "Create Custom Fields", vH = "Edit Custom Fields", MH = "Custom Form Query", FH = "Batch Export", OH = "Export", kH = "Custom Field Values", xH = "Custom Field Number", wH = "Custom Field Type", AH = "Is it mandatory", LH = "Enable Or Not", BH = "Add a new field", WH = "Time", UH = "The optional range has duplicate options", qH = "Please add a new field.", VH = "Number already exists", jH = "Confirm to delete", GH = "This form is already bound. Please unbind it before disabling it", zH = "Field Number", QH = "Submit Success", HH = "correct", YH = "deny", KH = "Form Details", XH = "This only supports adding materials without BOM information. If a BOM already exists, please find the relevant material on the homepage and copy it", JH = "Please", ZH = "The original batch number rule has been discontinued, please reset it", e3 = "Batch Update", t3 = "Production Organization", o3 = "Multi process editing", n3 = "Multi craft editing", r3 = "Organization Name", s3 = "Organization Code", a3 = "Organization Setting", i3 = "Add Organization", c3 = "Edit Organization", l3 = "Shrinkage", u3 = "Level", d3 = "Final Marker", m3 = "Production line marking", p3 = "Superior Organization", f3 = "Deleting this organization will also result in the deletion of all its children. Are you sure you want to proceed with the deletion?", g3 = "Please select a data row for deletion", _3 = "Workstation Code", $3 = "Workstation Name", h3 = "Production Line/Section", b3 = "Production Equipment", E3 = "Operation Mode", T3 = "Input Mark", N3 = "Production Marking", y3 = "Are you sure to delete the selected data？", P3 = "Add process line", C3 = "Add process parameters", S3 = "Excel Import", D3 = "Process resource list", I3 = "Supported file types(.xlsx)", R3 = "Click or drag the file to this area for uploading", v3 = "Number Name", M3 = "Number Preview", F3 = "Target Form", O3 = "Numbering Prefix", k3 = "Serial Number Length", x3 = "Condition Box", w3 = "Condition Value", A3 = "Start Code", L3 = "End Code", B3 = "Cannot be empty", W3 = "Interval setting", U3 = "Numbering Rules", q3 = "Production programme", V3 = "Circulation label", j3 = "Relay words", G3 = "Product Number", z3 = "Custom code", Q3 = "Before", H3 = "After", Y3 = "Year", K3 = "Month", X3 = "Year Month", J3 = "Year Month Day", Z3 = "Integer within 1-10", eY = "Confirm to delete the selected rule?", tY = "The numbering logic already exists, please adjust the rules and save it", oY = "Please enter a number of specified digits", nY = "Please fill in the correct serial number range", rY = "Serial number report", sY = "Process list", aY = "Preset Resources", iY = "Resource Type", cY = "Resource", lY = "Resource Name", uY = "Delete the process, and also delete the corresponding resource list under the process. Are you sure you want to delete it", dY = "There are a total of {total} records", mY = "{selectedNum} have been selected", pY = "Classes", fY = "Batch update content", gY = "The value should be greater than 0", _Y = "Print template classification", $Y = "Are you sure to cancel?", hY = "If cancelled, all modifications made this time will not be saved. Are you sure you want to cancel", bY = "The selected data cannot exceed 20 items", EY = "Wrong process", TY = "The import of Excel is inconsistent with the internationalization of the current interface", NY = "Product BOM list", yY = "The value does not exist", PY = "Export incorrect data", CY = "No correct data to import", SY = "Shrink", DY = "Expand", IY = "Number of job applications", RY = "Default value for job reporting", vY = "Percentage", MY = "Work reporting method", FY = "Reporting staff", OY = "adjustment", kY = "Is the control of the number of reported works for this process based on the total number of reported works or the number of reported good products", xY = "Set the proportional relationship between the number of jobs that can be reported and the number of jobs required for the process, for example: 120% means that the number of jobs reported can exceed 20% of the number of jobs required for the process; Please fill in a positive integer", wY = "Set the default value for reporting work, and the production reporting work will be automatically brought out!", AY = "Work order reporting refers to reporting work for production work orders, while circulation card reporting refers to reporting work for circulation labels issued under production work orders!", LY = "Determine whether machine adjustment work is required before starting each process through this setting!", BY = "Start", WY = "Determine whether necessary operations need to be performed before starting each process through this setting!", UY = "Work Reporting", qY = "Determine whether necessary operations need to be performed before reporting each process through this setting!", VY = "Number of workers starting work", jY = "This setting limits how many people can start each process at the same time!", GY = "The default value for the reporting personnel when deciding to report the process!", zY = "Source process", QY = "Target process", HY = "Copy process parameters", YY = "Total number of job applications", KY = "Number of reported good products", XY = "Please enter a positive integer", JY = "Production collection control", ZY = "Dimension", eK = "Parameter", tK = "Remaining demand quantity", oK = "Last reported work count for this product", nK = "Transfer card reporting", rK = "Default to empty", sK = "Default login", aK = "Default Last Time", iK = "Not adjusting the machine", cK = "Same product without machine adjustment", lK = "Need to adjust the machine", uK = "No card control", dK = "The previous station's process is not completed, so this station cannot start work", mK = "The key process is not completed, and the subsequent station cannot be started", pK = "The total number of job applications on this site shall not exceed that of the previous site", fK = "The number of good products reported on this site shall not exceed that of the previous site", gK = "The total number of reported work on this site shall not exceed the previous critical process", _K = "The number of good products reported on this site shall not exceed the previous critical process", $K = "Single person", hK = "Multiple people", bK = "Please add data first", EK = "This page has {currentSize} records", TK = "Product List", NK = "Production Management", yK = "Production work ordew", PK = "Factory Modeling", CK = "Process Management", SK = "Production Workstation", DK = "System Settings", IK = "Equipment Settings", RK = "Staff Management", vK = "Please select the lowest level node", MK = "Template Classification", FK = "Template Name", OK = "The system has built-in templates", kK = "Workstation QR code", xK = "Device QR code", wK = "Personnel QR code", AK = "The built-in templates in the system cannot be deleted", LK = "Are you sure you want to delete the selected data?", BK = "Add Position", WK = "Edit Position", UK = "Copy Position", qK = "Organization code field error", VK = "Organization name field error", jK = "Organizational remark field error", GK = "{name} organization name is duplicated, data addition for this row failed", zK = "(Shrink: 0; Expand: 1)", QK = "Template name duplication", HK = "Delete the product process, and also delete the corresponding process list and other data under the process. Are you sure you want to delete them?", YK = "Delete{arrName}the product process, and also delete the corresponding process list and other data under the process. Are you sure you want to delete them?", KK = "Process Hierarchy", XK = "Material Category", JK = "Category Name", ZK = "Category Number", eX = "The current category has been used, deletion failed", tX = "The current selected category contains content for use, deletion failed", oX = "Parent Category", nX = "Material category template", rX = "For Empty", sX = "Category number can only be entered with numbers, English special characters", aX = "The parent category does not exist", iX = "The level cannot exceed ten levels", cX = "Modify Fields", lX = "Update Success", uX = "Update Failed", dX = "Please select the final category", mX = "File Type", pX = "Mapping", fX = "Material Management", gX = "List of Documents", _X = "Not Required", $X = "Date Range", hX = "Radio Button", bX = "Check Box", EX = "Please check the data that needs to be enabled", TX = "Please check the data that needs to be deactivated", NX = "Each document limits the number of custom fields enabled to no more than 80!", yX = "Field names cannot be duplicated", PX = "The current material already has a preset path and cannot be switched", CX = "Please fill in 'yes' or 'no'", SX = "Abnormal Setting", DX = "Abnormal project setting", IX = "Abnormal rule setting", RX = "Abnormal custom setting", vX = "Electronic safety lamp", MX = "Productiont time monitoring", FX = "Exception Type", OX = "Abnormal monitoring type", kX = "Group Name", xX = "Non-processing Time", wX = "CPK Value", AX = "Abnormal non processing time", LX = "Abnormal standard working hours", BX = "Enter a positive number that is less than or equal to 1440 and retains 2 decimal places", WX = "Please enter a positive number that retains 2 decimal places and cannot exceed 9999.99", UX = "Please enter a positive number greater than or equal to 0 but less than or equal to 3, with 2 decimal places retained", qX = "Illegal Data", VX = "Please enter a positive integer greater than or equal to 2 but less than or equal to 25", jX = "Monitor Indicators", GX = "There is no equipment/workstation information, and this monitoring indicator is invalid.", zX = "No available devices", QX = "New Confirmation", HX = "The monitoring indicators have been set. After the new indicators are added, the previous indicators will be overwritten. Please confirm whether to add them", YX = "Modified Successfully", KX = "Modify Failure", XX = "Non processing time greater than {num} minutes", JX = "Standard working hours exceed {num}%", ZX = "Cpk value greater than or equal to {front}&&less than or equal to {rear}", eJ = "Add monitor indicators", tJ = "Modify monitor indicators", oJ = "Minutes", nJ = "Out of range", rJ = "Monitoring Range", sJ = "Product Information", aJ = "Resource Name", iJ = "Reminder Method", cJ = "On site message", lJ = "Large screen signage", uJ = "Notifying Personnel", dJ = "Abnormal Level", mJ = "Abnormal level color repetition", pJ = "Abnormal color identification", fJ = "Abnormal level configuration", gJ = "Add exception level", _J = "Exception rule name", $J = "Add exception rules", hJ = "Edit exception rules", bJ = "Abnormal Project", EJ = "Abnormal project name", TJ = "Level Configuration", NJ = "Add abnormal project", yJ = "Are you sure to delete this exception level", PJ = "Add exception rule", CJ = "Associated projects", SJ = "Are you sure to delete this exception rule?", DJ = "Associated exception projects", IJ = "Edit exception rule", RJ = "Exception rule", vJ = "Confirm arrival", MJ = "Exception handling", FJ = "Examine and verify", OJ = "After activation, users need to manually click to reach or scan to reach", kJ = "Close exception", xJ = "After activation, if the audit fails, re-enter the exception handling process", wJ = "Scan the QR code to sign in", AJ = "Exception handler", LJ = "Review user", BJ = "Initiator review", WJ = "Configure audit users", UJ = "Allocate by department", qJ = "According to user configuration", VJ = "Message notification", jJ = "Notification grading configuration", GJ = "Notification grading not only notifies relevant personnel, but also sends messages to exception handlers", zJ = "Repeated reminder", QJ = "Notify people", HJ = "Number of times", YJ = "Times", KJ = "Interval", XJ = "Add rating", JJ = "Notification Method", ZJ = "WeChat", eZ = "Text Message", tZ = "Ding Talk", oZ = "Handle", nZ = "Detail", rZ = "Station", sZ = "Total Duration", aZ = "Abnormal Duration", iZ = "Promoter", cZ = "Initiation Time", lZ = "Exception Description", uZ = "Actual Processor", dZ = "Explanation of Abnormal Reasons", mZ = "Arrival Processing Time", pZ = "Processing Completion Time", fZ = "Processing Time(Minute)", gZ = "Actual Reviewer", _Z = "Actual Review Time", $Z = "Audit Result", hZ = "Audit Instructions", bZ = "This exception rule is in use and cannot be deleted", EZ = "Duplicate name of exception rule", TZ = "Illegal audit type", NZ = "Notification type is illegal", yZ = "Are you sure to delete this exception projec?", PZ = "This exception projec is in use and cannot be deleted", CZ = "This exception level is in use and cannot be deleted", SZ = "Duplicate name of exception projec", DZ = "Report work directly without starting work", IZ = "Can work orders be reported without starting work through this setting!", RZ = "The setting of reporting work directly without starting has been enabled, but there is a conflict here and it cannot be enabled!", vZ = "The start card control setting has been activated, but there is a conflict here and it cannot be activated!", MZ = "Please select the data to be printed first", FZ = "Select printing template", OZ = "Model Specifications", kZ = "Image Preview", xZ = "Drag the file here, or", wZ = "Click to upload", AZ = "Please enter a qualified hyperlink", LZ = "The number of uploads cannot exceed 5", BZ = "Upload file size must be less than 20MB!", WZ = "Download Successful", UZ = "Custom field ID is illegal", qZ = "Illegal document type", VZ = "Custom fields are required", jZ = "The process code and process name cannot be duplicated. Duplicate data will be processed according to the principle of importing the first item and updating the subsequent data overwrite", GZ = "Process type: processing process, inspection process, assembly process, transportation process, choose one of the four", zZ = "Manufacturing type: either self-made or outsourced", QZ = "Key process: optional, system defaults to 'No'", HZ = "Standard working hours: Number type, positive number, input number must not exceed 8 whole digits and 3 decimal digits", YZ = "Process requirements and remarks: up to 200 characters", KZ = "For the maintenance of process information, simply fill in the yellow background fields", XZ = "For the maintenance of process and process resource information, it is necessary to fill in the orange background fields at the same time, with one line for each process and one resource", JZ = "Custom single choice option does not exist", ZZ = "Custom multiple options do not exist", eee = "Parallel", tee = "Serial Communication", oee = "After switching the operating mode, all work orders currently being processed at the current workstation will be automatically completed and taken offline. Are you sure you want to confirm the switch?", nee = "Please select data for deletion", ree = "Please check if the form items with * attachments have not been uploaded", see = "The numbering rule name cannot be repeated", aee = "Add printing template", iee = "Edit printing template", cee = "Copy printing template", lee = "Wrong product process", uee = "Excel is empty or the import template is not standardized", dee = "Material Details", mee = "Options cannot be repeated", pee = "Repetitious Numbering Prefix", fee = "Template Name", gee = " with the same dimension setting already exists!", _ee = "There are already processes with the same production organization!", $ee = "The input content of the material number cannot exceed 6 digits", hee = "The dimension of collecting control values in the {str} processes is repeated, and the update has failed", bee = "Program call analysis", Eee = "The number of program calls", Tee = "Number of calls", Nee = "Program Name", yee = "Process Path", Pee = "Pending Approval", Cee = "Fail", See = "To Examine", Dee = "Archive backup editing", Iee = "Archive backup review", Ree = "Please enter the review instructions, limited to 50 characters, including punctuation.", vee = "*Note: Approved files will be added to the 'File Management' page", Mee = "Pass Through", Fee = "Not Pass", Oee = "Duplicate file name, do you want to overwrite the existing file?", kee = "Material label issuance", xee = "Labeling Issuance", wee = "Label Type", Aee = "Label source object", Lee = "Number of tags", Bee = "Latest issuer of tags", Wee = "Latest release date of tags", Uee = "Label Issuer", qee = "Label issuance time", Vee = "Circulation tag number", jee = "Material Label", Gee = "No Type", zee = "Material master data", Qee = "Tag source number", Hee = "Tag numbering rules", Yee = "Export", Kee = "Source of label issuance", Xee = "Manually add tags", Jee = "Tag Number", Zee = "Quantity per label", ete = "Batch release labels", tte = "Number rule name", ote = "Preview of label rules", nte = "Batch issuance quantity", rte = "Generate", ste = "Production work order number", ate = "Bound Quantity", ite = "Number of tags", cte = "Label import template", lte = "Template Fields", ute = "Production work order number does not exist", dte = "Material number does not exist", mte = "List of Release Tags", pte = "Pre sales order number", fte = "Expected start date interval", gte = "Create time interval", _te = "Part Number", $te = "Specification and model", hte = "Expected due time", bte = "Already Overdue", Ete = "Select material master data", Tte = "Select production work order", Nte = "Confirm Return?", yte = "Are you sure to cancel", Pte = "Please select the label to be deleted first", Cte = "The tag will take effect immediately after deletion. Are you sure you want to confirm the deletion?", Ste = "Please select the source of label issuance", Dte = "Document Number", Ite = "Importing document labels template", Rte = "Material label import template", vte = "Label import template", Mte = "Please fill in the corresponding document number in the document number field", Fte = "The different document numbers imported will be automatically split and summarized", Ote = "Please fill in the corresponding material number in the material number field", kte = "The different material numbers imported will be automatically split and summarized", xte = "The tag number field cannot be repeated", wte = "If the number of labels is not filled in, it defaults to 1 when importing", Ate = "Label replacement binding", Lte = "The remaining number of available bindings is", Bte = "Insufficient remaining issuable quantity, please re-enter", Wte = "Tag change binding cannot be selected multiple times", Ute = "Please select the data with the signing source object being 'Production Work Order' or 'Material Master Data' for data conversion and binding", qte = "Successfully changed binding", Vte = "Production work order number not modified", jte = "Unmodified material number", Gte = "The minimum number of columns on the page should not be less than 6", zte = "Up to 4 columns of data can be frozen", Qte = "Please select the data that needs to be re bound first", Hte = "Material Label", Yte = "Please select data", Kte = "Label Printing", Xte = "Size", Jte = "Start Time", Zte = "End Time", eoe = "Expected start time", toe = "The current production order does not have enough quantity to bind, switching failed!", ooe = "Fields cannot be repeated", noe = "Product Process Template", roe = "Inventory Setting", soe = "Enable default repository", aoe = "Enable shelf life management", ioe = "Outbound Warehouse", coe = "Shelf life unit", loe = "Outbound warehouse location", uoe = "quality guarantee period", doe = "Reorder Point", moe = "Storage Warehouse", poe = "Storage Space", foe = "Warehouse Selection", goe = "Position Selection", _oe = "Day", $oe = "The input must be greater than 0 and have no decimals, with a maximum of 10 digits", hoe = "The input must be greater than 0, with a maximum of 10 integer digits and 6 decimal digits", boe = "Storage Type", Eoe = "Storage ID", Toe = "Storage Name", Noe = "Storage Address", yoe = "Storage Manager", Poe = "Storage Phone", Coe = "Storage", Soe = "The minimum number of columns on the page should not be less than 6", Doe = "Up to 4 columns of data can be frozen", Ioe = "Default warehouse (preset)", Roe = "Purchase Order", voe = "Sale Order", Moe = "Purchasing Management", Foe = "Sales Management", Ooe = "Production Material Requisition Form", koe = "Calculation of working hours", xoe = "Scheduling Method", woe = "Starting station calculation", Aoe = "Completion station calculation", Loe = "Beat point calculation", Boe = "Minimum time interval (minutes)", Woe = "Beat Point", Uoe = "Lead Time", qoe = "Time Unit", Voe = "Minimum number of transfers", joe = "Loading Time", Goe = "Cutting Time", zoe = "Delete the process, and also delete the corresponding resource list and work hour calculation under the process. Are you sure you want to delete them?", Qoe = "Please enter 0 or a positive integer", Hoe = "Add process resource", Yoe = "Production Plan", Koe = "Sorting adjustment successful", Xoe = "Unpurchased", Joe = "Current Inventory", Zoe = "Master Data Setting", ene = "Calculate", tne = "Consumption", one = "Safe Stock", nne = "Recommended purchase volume", rne = "Proposed Purchase Calculation", sne = "MRP Group Management", ane = "Material Id/Material Name", ine = "Inventory mode", cne = "Main Supplier", lne = "Material Group", une = "Material item number", dne = "Data Import", mne = "Add a group", pne = "MaTerial Name", fne = "Material Properties", gne = "Cannot be empty", _ne = "Length exceeds limit", $ne = "Successfully Added", hne = "There are duplicate material master data", bne = "Successfully Deleted", Ene = "There are duplicate material groups present", Tne = "Export Data", Nne = "History", yne = "Add material id", Pne = "Please enter the material keyword", Cne = "Introducing Groups", Sne = "Construct Date", Dne = "Modify Date", Ine = "Group Management", Rne = "Edit Group", vne = "Are you sure to remove this data?", Mne = "Introduce", Fne = "Date", One = "Add Failed", kne = "Editing Failed", xne = "Failed to delete group field, the group is already bound to a material!", wne = "Successfully Introduced！", Ane = "No data selected", Lne = "Introduction successful! Duplicate materials have been screened out.", Bne = "Calculate Dates", Wne = "View Details", Une = "Calculation Completed", qne = "There are records on the page, please clear the data!", Vne = "Purchase calculation conditions not met", jne = "Purchase quantity calculation successful, calculation result storage failed!", Gne = "Material Describe", zne = "Material Founder", Qne = "Material establishment time", Hne = "Material modification time", Yne = "Finished product supermarket", Kne = "Ending Inventory", Xne = "BS Inventory", Jne = "Inventory Adjustments", Zne = "Batch rolling inventory", ere = "Batch Inventory", tre = "Rolling Inventory", ore = "Import successful! Screened out material data with empty calculation attributes", nre = "Inventory mode is empty! Please set the inventory mode and MRP for this material.", rre = "Calculation attribute is empty! Please set the inventory mode and MRP for this material.", sre = "Self-made Parts", are = "Purchase Part", ire = "Not Have", cre = "Failed to delete group", lre = "There is no material master data in the selected group!", ure = "The material group does not exist", dre = "Material Details", mre = "Specifications", pre = "Minimum Order Quantity", fre = "Minimum Pack Quantity", gre = "The process names of the same sub item cannot be repeated", _re = "Tree Search", $re = "The current data has not been saved. Please confirm if you want to return to the list interface?", hre = "The current data has not been saved. Do you want to confirm switching?", bre = "Confirm Switching?", Ere = "Support setting different reporting methods according to different application requirements", Tre = "Assembly Method", Nre = "Assembly Binding", yre = "Assembly card control", Pre = "Number tag reporting", Cre = "Batch label reporting", Sre = "Form a label report", Dre = "Complete set of components", Ire = "Component Composition", Rre = "Support the assembly of products based on the entire set or individual parts in sequence, and the assembly method setting can only take effect when the reporting method is' Composition Label Reporting '", vre = "Support the current process to be composed by swiping in any label, and the binding will be automatically completed when swiping in. Only when the reporting method is' Composition Label Reporting ', can the assembly binding settings take effect", Mre = "Support determining whether to perform card control according to BOM when flashing tags, and the assembly card control setting can only take effect when the reporting method is' Composition Tag Reporting '", Fre = "Only one default process template can be bound to the same material", Ore = "If multiple materials are bound under the template, please separate them with ',' in English (prompt text, please delete when importing)", kre = "File association", xre = "Product Association", wre = "This is an existing file. Are you sure you want to update it?", Are = "File Update Reminder", Lre = "Cancel Upload", Bre = "Flow label reporting", Wre = "Is Default", Ure = "Set Default", qre = "Label Split/Box", Vre = "Label Management", jre = "Labeling Issuance", Gre = "Label disassembly/packing", zre = "Label disassembly/packing record", Qre = "Label query/reprint", Hre = "Box code label", Yre = "Label inquiry and reprinting", Kre = "System Label", Xre = "Box code label printing template", Jre = "Label issuance template", Zre = "Customer", ese = "Manufacturer", tse = "Customer Code", ose = "Customer Abbreviation", nse = "Contacts", rse = "Contact Number", sse = "Contact Address", ase = "Email", ise = "Fax", cse = "Area", lse = "Detailed Address", use = "Invalid email address", dse = "Invalid phone or extension", mse = "Number Selection", pse = "Number and name", fse = "Please Select", gse = "Number Preview", _se = "Please select the numbering rule first", $se = "If not filled in, it will be automatically generated when saved", hse = "Customer number and customer name cannot be duplicated", bse = "Customer Template", Ese = "Manufacturer Came", Tse = "Manufacturer Code", Nse = "Manufacturer Abbreviation", yse = "Manufacturer number and customer name cannot be duplicated", Pse = "Import", Cse = "Manufacturer Template", Sse = "Please check the required data", Dse = "Please upload the Excel form first", Ise = "The generated customer code exceeds the allowed range of the rules", Rse = "The generated manufacturer code exceeds the allowed range of the rules", vse = "No corresponding customer number rule found", Mse = "To search for the corresponding manufacturer number rule", Fse = {
  language: Kx,
  welcome: Xx,
  welcomeInstruction: Jx,
  loading: Zx,
  confirm: ew,
  productionManage: tw,
  import: "Import",
  export: "Data Export",
  submit: ow,
  saleOrder: nw,
  productionPlan: rw,
  assemblyWorkOrder: sw,
  systemConfiguration: aw,
  hello: iw,
  user: cw,
  workOrder: lw,
  task: uw,
  workReporting: dw,
  department: mw,
  actory: pw,
  basicData: fw,
  productDefinition: gw,
  password: _w,
  bom: $w,
  unit: hw,
  defectiveItems: bw,
  productionProcesses: Ew,
  processRoute: Tw,
  productRouteManagement: Nw,
  procesManagement: yw,
  homepage: Pw,
  logout: Cw,
  log: Sw,
  perRow: Dw,
  items: Iw,
  fullName: Rw,
  state: vw,
  accountNumber: Mw,
  query: Fw,
  identity: Ow,
  role: kw,
  newUsers: xw,
  actions: ww,
  index: Aw,
  mobilePhone: Lw,
  departmentName: Bw,
  position: Ww,
  edit: Uw,
  permissionConfiguration: qw,
  delete: "Delete",
  workShift: Vw,
  roleManagement: jw,
  roleName: Gw,
  createStaff: zw,
  createTime: Qw,
  roleRemark: Hw,
  addRole: Yw,
  editRole: Kw,
  rolePersonSetting: Xw,
  roleInfo: Jw,
  addStaffList: Zw,
  employee: eA,
  multiple: tA,
  staffList: oA,
  empNumber: nA,
  addShift: rA,
  breakTimeTable: sA,
  shiftMode: aA,
  defaultShift: iA,
  shiftItemName: cA,
  shiftItemTime: lA,
  editAndDelete: uA,
  nextDay: dA,
  addBreakTime: mA,
  editBreakTime: pA,
  shift: fA,
  timePeriod: gA,
  breakStart: _A,
  breakEnd: $A,
  description: hA,
  remarkLengthLimit: bA,
  timeInterval: EA,
  type: TA,
  break: "Break",
  editShift: NA,
  selectShift: yA,
  editshiftItemTime: PA,
  shiftStartTime: CA,
  shiftEndTime: SA,
  oneShift: DA,
  twoShift: IA,
  threeShift: RA,
  fourShift: vA,
  systemSnformation: MA,
  processManagement: FA,
  WorkReportRecords: OA,
  userManage: kA,
  userManages: xA,
  save: wA,
  cancellation: AA,
  addDepartment: LA,
  editDepartment: BA,
  isInUse: WA,
  disable: UA,
  all: qA,
  finished: VA,
  unfinished: jA,
  orderNumber: GA,
  deliveryDate: zA,
  contractNumber: QA,
  customerName: HA,
  woCount: YA,
  addSuccess: KA,
  editSuccess: XA,
  woNumber: JA,
  productPartNumber: ZA,
  productName: eL,
  submitError: tL,
  addSyShiftFail: oL,
  addShiftFail: nL,
  editShiftFail: rL,
  craftPath: sL,
  SNnotEmpty: aL,
  canNotBeEmpty: iL,
  inputError: cL,
  clearAll: lL,
  standardParam: uL,
  processFile: dL,
  mainFile: mL,
  subFile: pL,
  fileName: fL,
  fileType: gL,
  preview: _L,
  typeNotSupport: $L,
  dataPathError: hL,
  otherFile: bL,
  synchronization: EL,
  customField: TL,
  product: NL,
  productionOrderNumber: yL,
  stationNumber: PL,
  stringSearch: CL,
  productionProcess: SL,
  routeProcessID: DL,
  equipmentStation: IL,
  devices: RL,
  standardTime: vL,
  sizeBig: ML,
  sizeMedium: FL,
  sizeSmall: OL,
  customerNameDigiwin: kL,
  orderExpectedDue: xL,
  requiredThroughput: wL,
  requiredField: AL,
  processName: LL,
  processNumber: BL,
  workOrderSerialNumber: WL,
  cantBeEarly: UL,
  cantAfEarly: qL,
  sortSetting: VL,
  ascending: jL,
  descending: GL,
  startTime: zL,
  total: QL,
  actualEmp: HL,
  processThroughput: YL,
  quantityOfGoodProducts: KL,
  quantityOfDefectiveProducts: XL,
  moreInfo: JL,
  adverseCausesRecord: ZL,
  badCauseNum: e0,
  myWorkOrder: t0,
  manualReport: o0,
  planDate: n0,
  remainingRequired: r0,
  totalRequired: s0,
  workStart: a0,
  pause: i0,
  workEnd: c0,
  designate: l0,
  jobSpecification: u0,
  errorAlert: d0,
  loadMore: m0,
  action: p0,
  add: f0,
  haveSpace: g0,
  modifiedSuccessfully_api: _0,
  modificationFailed_api: $0,
  search: h0,
  badCause: b0,
  remark: E0,
  submitFail: T0,
  displayDeactivatedItems: N0,
  enableNot: y0,
  code: P0,
  nameCause: C0,
  addReasonsDefects: S0,
  editReasonsDefects: D0,
  enable: I0,
  required: R0,
  noSpaces: v0,
  onlyEnglishNumbers: M0,
  no20Characters: F0,
  no50Characters: O0,
  typeDuplicated: k0,
  deactivate: x0,
  confirmDeactivation: w0,
  noData: A0,
  apiError: L0,
  requestError: B0,
  requestSuccess: W0,
  codeRepeat: U0,
  pleaseSelect: q0,
  startDateInterval: V0,
  closeCamera: j0,
  excelExport: G0,
  columnConfiguration: z0,
  goodProducts: Q0,
  defectivesNum: H0,
  cycleStartTime: Y0,
  cycleEndTime: K0,
  endTime: X0,
  noDateRangeSelected: J0,
  number: Z0,
  cancel: eB,
  noDispatch: tB,
  workStarted: oB,
  noStart: nB,
  overdueStart: rB,
  overdueEnd: sB,
  workEnded: aB,
  closed: iB,
  suspendProcess: cB,
  changing: lB,
  handling: uB,
  pauseProcessing: dB,
  staff: mB,
  processOrderNumber: pB,
  exceptStartDateInterval: fB,
  cantLessZero: gB,
  goodProductTotalCount: _B,
  badProductTotalCount: $B,
  needClickPlus: hB,
  selectBadCase: bB,
  inputBadProductCount: EB,
  selectDepartment: TB,
  selectPerson: NB,
  automatically: yB,
  maintain: PB,
  numerical: CB,
  fullNumber: SB,
  information: DB,
  specifications: IB,
  failed: RB,
  containing: vB,
  processEmpty: MB,
  startSuccess: FB,
  finishSuccess: OB,
  pauseSuccess: kB,
  designSuccess: xB,
  circulation: wB,
  progress: AB,
  createWorkOrder: LB,
  expectEmp: BB,
  requiredNotZero: WB,
  assignPersonnel: UB,
  assignmentFailed: qB,
  pleaseCause: VB,
  reportSuccess: jB,
  reportFail: GB,
  negative: zB,
  totalReportCount: QB,
  tooLess: HB,
  toMoreThenZero: YB,
  operator: KB,
  workOrderStatus: XB,
  advancedSearch: JB,
  more: ZB,
  print: eW,
  newPlan: tW,
  dispatchWorkOrders: oW,
  viewProgress: nW,
  underExecution: rW,
  editSchedule: sW,
  deletedWorkOrder: aW,
  dataImport: iW,
  exportTemplate: cW,
  excelImport: lW,
  duplicateName: uW,
  importTheTemplate: dW,
  importFail: mW,
  fileTypeErrorAndUploadXlsxOrXls: pW,
  excelImportNoData: fW,
  excelSyntecTemplateError: gW,
  importDataCheck: _W,
  totalNumber: $W,
  success: hW,
  fail: bW,
  exportResults: EW,
  theFollowing: TW,
  payAttTo: NW,
  failureReason: yW,
  checkResult: PW,
  InsItemIsHas: CW,
  emptyStr: SW,
  do: "Do",
  notEN: DW,
  lengthExceeds: IW,
  notSpe: RW,
  repeat: vW,
  inputIsCorrectButRequestFailed: MW,
  succImportedAll: FW,
  previewSubmit: OW,
  requestResults: kW,
  transactions500: xW,
  numberEmpty: wW,
  numberMaximum50: AW,
  productEmpty: LW,
  processDoesNotExist: BW,
  processPathDoesNotExist: WW,
  partNumberDoesNotExist: UW,
  requiredNumber: qW,
  workOrderNumber: VW,
  jobNumberDoesNotExist: jW,
  operationSubWorkOrder: GW,
  dispatchSuccessful: zW,
  dispatchFailed: QW,
  workOrderDelivery: HW,
  beenDispatched: YW,
  planDevelopmentReport: KW,
  successfullyImported: XW,
  productManagement: JW,
  enterProductPartNumber: ZW,
  enterProductName: eU,
  productType: tU,
  addProducts: oU,
  importExcel: nU,
  excelTemplate: rU,
  productTypeManagement: sU,
  deactivated: aU,
  spec: iU,
  unity: cU,
  productProperty: lU,
  productStatus: uU,
  supplierName: dU,
  illustrate: mU,
  delProductConfirm: pU,
  delProduct: fU,
  productImportTemplate: gU,
  selfMadePart: _U,
  purchasePart: $U,
  notHave: hU,
  pleaseEnter: bU,
  cannotBeEmpty: EU,
  cannotExceed20: TU,
  cannotExceed50: NU,
  cannotExceed80: yU,
  cannotExceed100: PU,
  cannotExceed200: CU,
  successfullyEdited: SU,
  editingFailed: DU,
  addingFailedProductDup: IU,
  editProduct: RU,
  endProduct: vU,
  semiFinishedProduct: MU,
  rawMaterial: FU,
  cuttingTool: OU,
  semiFinishedMaterial: kU,
  moldTool: xU,
  mold: wU,
  productPropertyError: AU,
  saveSuccess: LU,
  saveFail: BU,
  notExcel: WU,
  emptyExcel: UU,
  headerError: qU,
  productTypeList: VU,
  defaultCannotDel: jU,
  typeName: GU,
  dataDuplication: zU,
  delProductTypeConfirm: QU,
  productTypeInUse: HU,
  delSuccess: YU,
  delFail: KU,
  productImportNum: XU,
  productImportName: JU,
  productImportSpec: ZU,
  productImportUnit: e5,
  productImportType: t5,
  productImportPro: o5,
  productImportA: n5,
  productImportD: r5,
  importSuccess: s5,
  importProductFailRes: a5,
  addProcess: i5,
  selfControl: c5,
  outsource: l5,
  delReminder: u5,
  processType: d5,
  manufacturingType: m5,
  processingProcess: p5,
  inspectionProcess: f5,
  assemblyProcess: g5,
  transportationProcess: _5,
  confirmDeleProcess: $5,
  thisProcessDele: h5,
  deleFailed: b5,
  processImportTemplate: E5,
  processCodeNot: T5,
  saveFailed: N5,
  requiredItemsNotEmpty: y5,
  procCodeFormatError: P5,
  procNameFormatError: C5,
  procTypeFormatError: S5,
  manufTypeFormatError: D5,
  importSuccessful: I5,
  nonExcelFiles: R5,
  excelEmpty: v5,
  inMeterHeader: M5,
  enter: F5,
  processRouteName: O5,
  addProcessRoute: k5,
  editProcessRoute: x5,
  isDefaultRoute: w5,
  processCount: A5,
  yes: L5,
  no: B5,
  delConfirmPR: W5,
  processRouteTemplate: U5,
  prNamehaveExit: q5,
  productNumCannotNull: V5,
  processRouteCannotNull: j5,
  processRouteW: G5,
  productNumNotExist: z5,
  processCannotNull: Q5,
  processNotExist: H5,
  importFailPR: Y5,
  isDefaultRoutes: K5,
  saveFields: X5,
  addMoreProcess: J5,
  clearProcess: Z5,
  addProcessRouteMsg: eq,
  choosePlm: tq,
  processSequence: oq,
  plmSetting: nq,
  sort: rq,
  selectProcess: sq,
  dataDup: aq,
  errorProcessNumName: iq,
  delProcessRoute: cq,
  onlyEnNum: lq,
  dataRedundancy: uq,
  editingProc: dq,
  uploads: mq,
  deleFiles: pq,
  fileSize: fq,
  uploader: gq,
  confDeleFile: _q,
  drawing: $q,
  geneSpecif: hq,
  inspecSpecif: bq,
  toolSpecif: Eq,
  procProgram: Tq,
  material: Nq,
  other: yq,
  selectProfile: Pq,
  uploadTime: Cq,
  uploading: Sq,
  uploadSuccess: Dq,
  uploadFailed: Iq,
  duplicateFile: Rq,
  uploadStatus: vq,
  procCorrel: Mq,
  procCorrel2: Fq,
  editProcCorrel: Oq,
  theFollo: kq,
  ordersFailed: xq,
  MESManagement: wq,
  fileManagement: Aq,
  failedContentExport: Lq,
  materialsPerPage: Bq,
  beenUploaded: Wq,
  contentFirst: Uq,
  noHttps: qq,
  numberIsEmpty: Vq,
  workOrderIsEmptyOr0: jq,
  workOrderIsEmptysOr0: Gq,
  workOrderIsEmpty0: zq,
  workOrderIsEmptys0: Qq,
  pathIsEmpty: Hq,
  productnumberIsEmpty: Yq,
  processInformation: Kq,
  inspect: Xq,
  inspectRow: Jq,
  workOrderNumerical: Zq,
  processesNumerical: e8,
  empty: t8,
  zhEnNum: o8,
  typeIncorrect: n8,
  sizeExceeds10MB: r8,
  strLengthLimit20: s8,
  strLengthLimit50: a8,
  strLengthLimit15: i8,
  formCategory: c8,
  formName: l8,
  formNumber: u8,
  customFieldQueryFailed: d8,
  additionalForms: m8,
  fillIn: p8,
  fileNoHasEmpty: f8,
  mustNumber: g8,
  numberOfJobApplications: _8,
  clickEdit: $8,
  aProdNumNotIs0: h8,
  numIs0IsDel: b8,
  timeRulesSSP: E8,
  timeRulesSEP: T8,
  timeRulesSAC: N8,
  timeRulesWS: y8,
  timeRulesWEP: P8,
  timeRulesWAC: C8,
  timeRulesWSP: S8,
  timeRulesWEAC: D8,
  timeRulesWES: I8,
  timeRulesEEP: R8,
  timeRulesESP: v8,
  timeRulesES: M8,
  modifyWorkReportRecords: F8,
  modifyWorkReportRecord: O8,
  previousProcesses: k8,
  workReportSetting: x8,
  restrictionSetting: w8,
  basicSettings: A8,
  noEquipment: L8,
  addNoEquipment: B8,
  getDeviceInfoFailed: W8,
  topPriority: U8,
  priority: q8,
  secondary: V8,
  leastImportant: j8,
  normal: G8,
  importantSort: z8,
  remind: Q8,
  editTime: H8,
  editPersonnel: Y8,
  editProject: K8,
  editContent: X8,
  originalContent: J8,
  productionTime: Z8,
  assignSaveFailed: eV,
  startedConstruction: tV,
  completed: oV,
  completeds: nV,
  notStarted: rV,
  paused: sV,
  nonCommencement: aV,
  nonProcessing: iV,
  enterTheCorrectTime: cV,
  filledBy: lV,
  fillTime: uV,
  formFillingRecord: dV,
  customizeFormSettings: mV,
  formSettings: pV,
  associatedSuccess: fV,
  selectPartNumber: gV,
  PLM_DRAWING_IMG: _V,
  PLM_STANDARD_RULE: $V,
  PLM_QUALITY_CONTROL_RULE: hV,
  PLM_CUTTING_TOOLS_RULE: bV,
  PLM_NC_PROGRAM: EV,
  PLM_PART_DATA: TV,
  PLM_OTHERS: NV,
  downloadFile: yV,
  currentAssignedPersonnel: PV,
  hasBeenAssigned: CV,
  workRequiredThroughput: SV,
  reportFailForCount: DV,
  view: IV,
  negatives: RV,
  requireds: vV,
  processDeployment: MV,
  dateRange: FV,
  dateRanges: OV,
  fileDownload: kV,
  productSpec: xV,
  reportForms: wV,
  reportingForWork: AV,
  statisticalDimension: LV,
  productSpecifications: BV,
  disassemble: WV,
  reportProcessSetting: UV,
  reviewStatus: qV,
  reviewer: VV,
  reviewTimeRange: jV,
  reviewTime: GV,
  approved: zV,
  recordRemark: QV,
  audited: HV,
  unaudited: YV,
  pendingReviewRecords: KV,
  reviewNotice: XV,
  openReview: JV,
  closeReview: ZV,
  reportReview: e6,
  reportReviewTip: t6,
  closeReviewNote: o6,
  passReview: n6,
  cancelReview: r6,
  actualRecordEmp: s6,
  reviewSuccess: a6,
  rejectRate: i6,
  poorProportion: c6,
  proportion: l6,
  negativeStatistics: u6,
  getReviewStatusFail: d6,
  customerForm: m6,
  previewFile: p6,
  actualRepWorkEmp: f6,
  dragToSort: g6,
  confirmCompletion: _6,
  currentCompletion: $6,
  compulsoryCompletion: h6,
  currConfirmCompletion: b6,
  afterThisReport: E6,
  currentIs0: T6,
  batchPrint: N6,
  selectPrintTemplate: y6,
  orderQrcode: P6,
  productionWorkOrder: C6,
  batchSize: S6,
  processList: D6,
  exportOrderPreview: I6,
  pleaseSelectOrder: R6,
  processQRCode: v6,
  getSubOrderInfoFail: M6,
  getOrderSerialNumberInfoFail: F6,
  getOrderAllSerialNumberFail: O6,
  processOrderNum: k6,
  withoutSpacingRules: x6,
  countFrontRearProcessControlInfo: w6,
  countKeyProcessControlInfo: A6,
  statusFrontRearProcessControlInfo: L6,
  statusKeyProcessControlInfo: B6,
  countControl: W6,
  statusControl: U6,
  frontRearControl: q6,
  keyProcessControl: V6,
  keyProcesses: j6,
  reportFailed: G6,
  WorkReportOne: z6,
  WorkReportTwo: Q6,
  startFailed: H6,
  StartOne: Y6,
  StartTwo: K6,
  criticalProcess: X6,
  criticalProcessError: J6,
  setting: Z6,
  columnSetting: e7,
  returnToDefault: t7,
  productionOrderLevel: o7,
  processOrderLevel: n7,
  processSourceLevel: r7,
  columnLimit18: s7,
  columnLimit7: a7,
  setSuccessfully: i7,
  columnLimit2: c7,
  orderDispatchToReporting: l7,
  orderSharing: u7,
  sharedSelectOrder: d7,
  errorDifferentOrders: m7,
  orderSharingQR: p7,
  download: f7,
  orderProgress: g7,
  orderTracking: _7,
  no250Characters: $7,
  processNotes: h7,
  lastUpTime: b7,
  processRemark: E7,
  departmentPersonnel: T7,
  deactivateds: N7,
  plannedCompleteDate: y7,
  planExpectedDate: P7,
  turnOffScanning: C7,
  deviceGroup: S7,
  device: D7,
  stopUse: I7,
  noGroup: R7,
  salaryFailed: v7,
  openRepporting: M7,
  reportDirectly: F7,
  open: O7,
  close: k7,
  reportNotice: x7,
  reportTimeInterval: w7,
  completeTimeInterval: A7,
  showMyOrder: L7,
  showMyRecords: B7,
  cycleEndTimeInterval: W7,
  yearRange: U7,
  reviewWarning: q7,
  agentReportingFunction: V7,
  workOrderCustomSetting: j7,
  workReportCustomSetting: G7,
  addCustomField: z7,
  editCustomField: Q7,
  showDisabledField: H7,
  customSettingNotice: Y7,
  batchAction: K7,
  cancelBatchAction: X7,
  batchEnable: J7,
  batchDisabled: Z7,
  dragSort: ej,
  fieldName: tj,
  fieldType: oj,
  itemIndex: nj,
  fieldProperty: rj,
  regardText: sj,
  regardTextPlaceholder: aj,
  textType: ij,
  numberType: cj,
  dateType: lj,
  copy: uj,
  copyFun: dj,
  copyAddProcessPath: mj,
  presetPathModified: pj,
  processUnderPath: fj,
  workOrderImportTemplate: gj,
  workOrderProcessImportTemplate: _j,
  fillingOutExcelTemplates: $j,
  customersSameOrderDate: hj,
  workOrderEnteredGenerated: bj,
  importantSorting: Ej,
  processPathName: Tj,
  processPathFieldNumber: Nj,
  executorsJobNumbers: yj,
  severalProcessesFewLines: Pj,
  fillingInstructions: Cj,
  severalProcessToProductFewLines: Sj,
  productSetFirstRoute: Dj,
  systemSetOrder: Ij,
  selectImportTemplate: Rj,
  onlyImportWork: vj,
  workOrdersProcessDetails: Mj,
  planWorkOrderImportTemplate: Fj,
  planWorkOrderProcessImportTemplate: Oj,
  importantSortIsEmpty: kj,
  fileTypeErrorAndUploadXlsx: xj,
  repeatedOperations: wj,
  containsFailed: Aj,
  customizationProcessPath: Lj,
  jumpToThe: Bj,
  page: Wj,
  addWorkOrder: Uj,
  editWorkOrder: qj,
  buildWorkOrder: Vj,
  baseField: jj,
  selectCustomField: Gj,
  processedGoodProductsNum: zj,
  processedDefectiveProductsNum: Qj,
  processOrderStatus: Hj,
  deviceWorkNum: Yj,
  basicWorkReportFieldFilling: Kj,
  customWorkReportFieldFilling: Xj,
  customFormFilling: Jj,
  basicFieldModification: Zj,
  customFieldModification: e9,
  customFieldReocrd: t9,
  customFieldName: o9,
  customFieldValue: n9,
  insufficientAvailableInventoryTip: r9,
  reportNumSetting: s9,
  autoCompleteSetting: a9,
  defaultShow: i9,
  defaultShowThroughput: c9,
  cantOpenReview: l9,
  cantOpenAutoComplete: u9,
  dataCollection: d9,
  getDataRequired: m9,
  onlyNetEquip: p9,
  outserviceDevice: f9,
  eightDigits: g9,
  pathProcesslimitation: _9,
  auditFail: $9,
  consumptionAmount: h9,
  procurementNotProgress: b9,
  stockModel: E9,
  finishedProductMarket: T9,
  patchInventory: N9,
  bsInventory: y9,
  adjustedInventory: P9,
  batchRollingInventory: C9,
  batchInventory: S9,
  rollingInventory: D9,
  mrpSetting: I9,
  replenishment: R9,
  turnoverDays: v9,
  adjustMagnification: M9,
  minimumOrderQuantity: F9,
  minimumPackQuantity: O9,
  reorderPoint: k9,
  safetyStock: x9,
  inventoryReplenishmentAmount: w9,
  deliveryDay: A9,
  valueNotBeNegativeAndZero: L9,
  day: B9,
  valueNotBeFloat: W9,
  productData: U9,
  valueNotBeNegative: q9,
  MRPSettingRequired: V9,
  hour: j9,
  minute: G9,
  second: z9,
  workTimeUnit: Q9,
  technologicalRequirements: H9,
  intMoreThan8: Y9,
  floatMoreThan3: K9,
  wrongImportTimeUnit: X9,
  standardTimeMustPositive: J9,
  productFile: Z9,
  workOrderRequirementsNumber: e4,
  processRequirementsNumber: t4,
  productionReport: o4,
  processRequires: n4,
  expectedProcessingEquipment: r4,
  change: s4,
  changeItem: a4,
  changeMark: i4,
  startAdjustMachine: c4,
  changeStatusSuccess: l4,
  changeStatusFail: u4,
  changeError: d4,
  SystemError_api: m4,
  adjustmentEquip: p4,
  resourceAssign: f4,
  personnelAssign: g4,
  deviceAssign: _4,
  currentAssignedDevice: $4,
  selectGroup: h4,
  selectDevice: b4,
  manufactureSettings: E4,
  reportWorkQRcode: T4,
  personnelWorkLog: N4,
  settingPage: y4,
  settingItem: P4,
  reset: C4,
  generateQrcode: S4,
  downloadQrcode: D4,
  settingQrcodeSize: I4,
  settingQrcodeFirst: R4,
  qrcode: v4,
  copyQrcodeURL: M4,
  sizeLimit: F4,
  workProject: O4,
  adjustmentProject: k4,
  adjustmentPersonnel: x4,
  adjustmentTimeInterval: w4,
  adjustmentWaringOne: A4,
  adjustmentWaringTwo: L4,
  adjustmentStartTime: B4,
  adjustmentEndTime: W4,
  adjustmentDuration: U4,
  production: q4,
  prodWorkOrder: V4,
  speedOfProgress: j4,
  defectiveRate: G4,
  actualStartDate: z4,
  actualCompletionDate: Q4,
  selectEquip: H4,
  selectedItems: Y4,
  updatePerson: K4,
  updateTime: X4,
  templatename: J4,
  templatenameSave: Z4,
  abnormalProcess: eG,
  templatenameRepeat: tG,
  newTemplate: oG,
  editTemplate: nG,
  selected: rG,
  term: sG,
  templatEmpty: aG,
  templatError: iG,
  importProcessTemplate: cG,
  processTemplate: lG,
  columnConfigurationFail: uG,
  administration: dG,
  keepOne: mG,
  fileMassDelete: pG,
  dataError: fG,
  fileNotSelected: gG,
  addCustomColumn: _G,
  showDisableColumn: $G,
  upOrder: hG,
  downOrder: bG,
  reuse: EG,
  orderFail: TG,
  stopCustomRemind: NG,
  itemOrder: yG,
  customAttributeName: PG,
  displayType: CG,
  optionsNumber: SG,
  customColClass: DG,
  customSelectCol: IG,
  textField: RG,
  selectField: vG,
  hyperLink: MG,
  editCustomColumn: FG,
  dropOptionSetting: OG,
  dropOptionIsRequired: kG,
  someColumnRequired: xG,
  customLimit: wG,
  colNoSpecialCharacters: AG,
  addCustomColumnOption: LG,
  saveBasicCol: BG,
  confirmToDeleteOption: WG,
  machineGroup: UG,
  productRouteVersion: qG,
  fileTypeName: VG,
  defaultFileTypeNoEditAndDelete: jG,
  getFileTypeFail: GG,
  fileTypeIsUsedCannotDelete: zG,
  machineAdjustmentProject: QG,
  addMAjroject: HG,
  modifyMAjroject: YG,
  machineAdjustmentInstructions: KG,
  writeBackWorkPiecesNum: XG,
  confirmToDelete: JG,
  strLengthLimit200: ZG,
  duplicateMAjroject: ez,
  fileArchiveManagement: tz,
  documentCustomField: oz,
  documentCustomField2: nz,
  materialCustomization: rz,
  processCustomization: sz,
  customizationOfProcessRoute: az,
  customFileType: iz,
  workOrderCustomization: cz,
  customizedJobReporting: lz,
  customizedReasonsForDefects: uz,
  customTuning: dz,
  templateIssue: mz,
  inspectedQuantity: pz,
  inspectionContent: fz,
  pathProcessOrderLimitation: gz,
  cancelDeactivation: _z,
  createBySelf: $z,
  purchasedParts: hz,
  none: bz,
  finishedMaterial: Ez,
  basicField: Tz,
  materialType: Nz,
  materialDiffType: yz,
  materialProperties: Pz,
  materialStatus: Cz,
  mainSupplierName: Sz,
  batchNumberRule: Dz,
  imageImport: Iz,
  queryCustomFailed: Rz,
  batchQueryFailed: vz,
  tenMbLimit: Mz,
  imgFormatError: Fz,
  requiredNotEmpty: Oz,
  materialNameNoSpace: kz,
  continueAddInfo: xz,
  addMaterial: wz,
  editMaterial: Az,
  importPartNumCount: Lz,
  confirmImport: Bz,
  rowNum: Wz,
  reason: Uz,
  colName: qz,
  stringEmpty: Vz,
  stringLimit: jz,
  inputBeNumber: Gz,
  colFormatError: zz,
  stringIncludeSpace: Qz,
  fileSizeLimit5MB: Hz,
  excelTemplateError: Yz,
  materialTypeManage: Kz,
  materialNoImage: Xz,
  productDataExcel: Jz,
  materialExmple: Zz,
  selectData: eQ,
  pleaseSelectMater: tQ,
  materialTypeList: oQ,
  obtainMaterialTypeFail: nQ,
  deleteConfirm: rQ,
  salaryConfiguration: sQ,
  pricingMethod: aQ,
  reckonByTime: iQ,
  reckonByPiece: cQ,
  creator: lQ,
  creationTime: uQ,
  updatedBy: dQ,
  goodProductPrice: mQ,
  defectiveProductsPrice: pQ,
  timePrice: fQ,
  sizeCannotExceed10MB: gQ,
  sizeCannotExceed5MB: _Q,
  importTemplate: $Q,
  configDataExist: hQ,
  illegalMaterials: bQ,
  illegalProcess: EQ,
  insertFailed: TQ,
  deleteMasterDataFailed: NQ,
  illegalPricingMethod: yQ,
  columnConfigurationError: PQ,
  deleteConfiguration: CQ,
  confirmDeleteConfiguration: SQ,
  addSalaryConfiguration: DQ,
  editSalaryConfiguration: IQ,
  salaryConfigImportTemplate: RQ,
  to: vQ,
  startDate: MQ,
  endDate: FQ,
  pricingMethodValidate: OQ,
  productAndProcessDuplicate: kQ,
  requiredNumberRules: xQ,
  parentMaterialNumber: wQ,
  parentMaterialName: AQ,
  bomVersion: LQ,
  childMaterialNumber: BQ,
  childMaterialName: WQ,
  unitUsage: UQ,
  bomExmple: qQ,
  bomDataExcel: VQ,
  bomModifyRecord: jQ,
  bomHistory: GQ,
  editBom: zQ,
  addBom: QQ,
  successfullyDeleted: HQ,
  modiDetail: YQ,
  beforeModi: KQ,
  afterModi: XQ,
  parentInfo: JQ,
  childInfo: ZQ,
  bomAddChild: eH,
  bomIsUsingInPdm: tH,
  warning: oH,
  childMoreThanOneHundred: nH,
  atLeastOneMaterial: rH,
  uploadExcelFile: sH,
  dragFileAndUploadFile: aH,
  excelImportLengthMaxIsOneThousand: iH,
  customerFormSetting: cH,
  formStatus: lH,
  addForm: uH,
  editForm: dH,
  digit: mH,
  annex: pH,
  radio: fH,
  checkBox: gH,
  formBasicSettings: _H,
  formDescription: $H,
  formContentDesign: hH,
  addUpTo50Fields: bH,
  operate: EH,
  field: TH,
  fieldProperties: NH,
  guiding: yH,
  promptDescription: PH,
  optionalRange: CH,
  addOptionalOptions: SH,
  previewEnd: DH,
  optionRepetition: IH,
  createCustomFields: RH,
  editCustomFields: vH,
  customFormQuery: MH,
  batchExport: FH,
  exp: OH,
  customFieldValues: kH,
  customFieldNumber: xH,
  customFieldType: wH,
  isMandatory: AH,
  enableOrNot: LH,
  addaNewField: BH,
  time: WH,
  duplicateOptions: UH,
  pleaseAddField: qH,
  alreadyExits: VH,
  confirmDelete: jH,
  alreadyBound: GH,
  fieldNumber: zH,
  submitSuccess: QH,
  corrects: HH,
  denys: YH,
  formDetails: KH,
  BOMReminder: XH,
  please: JH,
  batchShutdown: ZH,
  batchUpdata: e3,
  productionOrgin: t3,
  moreProcessEdit: o3,
  moreProductEdit: n3,
  organizationName: r3,
  organizationCode: s3,
  organizationSetting: a3,
  addOrganization: i3,
  editOrganization: c3,
  shrinkage: l3,
  level: u3,
  lastLevelMark: d3,
  productionLineMark: m3,
  parentOrganization: p3,
  deleteOrganizationWarning: f3,
  selectWarning: g3,
  stationCode: _3,
  stationName: $3,
  productLine: h3,
  productDevice: b3,
  operationMode: E3,
  investmentMark: T3,
  yieldMark: N3,
  deleteStationWarning: y3,
  addProcessRow: P3,
  addProcessParams: C3,
  ExcelImport: S3,
  ProcessSocurceList: D3,
  excelFileType: I3,
  clickOrDragToImport: R3,
  numberName: v3,
  numberPreview: M3,
  targetForm: F3,
  numberPrefix: O3,
  serialNumberLength: k3,
  conditionBox: x3,
  conditionValue: w3,
  startCode: A3,
  endCode: L3,
  illegalEmpty: B3,
  intervalSetting: W3,
  numberingRules: U3,
  productionProgramme: q3,
  circulationLabel: V3,
  relayWords: j3,
  productNumber: G3,
  customCode: z3,
  partNumBefore: Q3,
  partNumAfter: H3,
  year: Y3,
  month: K3,
  yearMonth: X3,
  yearMonthDay: J3,
  integerWithin10: Z3,
  delRulesComfirm: eY,
  repeatedRules: tY,
  serialNumberLengthLimit: oY,
  numberInterval: nY,
  serialNumberReport: rY,
  ProcessList: sY,
  preSource: aY,
  sourceType: iY,
  source: cY,
  sourceName: lY,
  processDelTooltip: uY,
  allRecordsNum: dY,
  selectedRecordsNum: mY,
  classes: pY,
  bacthUpdataContent: fY,
  numericValueGreaterThanZero: gY,
  printTemplateClassification: _Y,
  confirmCancel: $Y,
  cancelTip: hY,
  only20Data: bY,
  excelErrorProcess: EY,
  excelI18nDiff: TY,
  productBomList: NY,
  valueNoExist: yY,
  exportErrorData: PY,
  nothingImport: CY,
  shrink: SY,
  expandOpen: DY,
  numberOfJobApplicationsCard: IY,
  defaultWorkReporting: RY,
  percentage: vY,
  workReportingMethod: MY,
  reportingStaff: FY,
  adjustment: OY,
  numberOfJobApplicationsTip: kY,
  percentageTip: xY,
  defaultWorkReportingTip: wY,
  workReportingMethodTip: AY,
  adjustmentTip: LY,
  workStartCard: BY,
  workStartCardTip: WY,
  workReportingCard: UY,
  workReportingCardTip: qY,
  workStartStaffNumberCard: VY,
  workStartStaffNumberCardTip: jY,
  reportingStaffTip: GY,
  sourceProcess: zY,
  targrtProcess: QY,
  processParamsCopy: HY,
  totalNumberOfJobApplications: YY,
  numberOfReportedGoodRroducts: KY,
  positiveInteger: XY,
  productCollect: JY,
  dimension: ZY,
  parameter: eK,
  remainingDemandQuantity: tK,
  LastReportedCount: oK,
  transferCardReporting: nK,
  defaultToEmpty: rK,
  defaultLogin: sK,
  defaultLastTime: aK,
  notAdjustment: iK,
  notAdjustmentWithSameProduct: cK,
  needAdjustment: lK,
  notControl: uK,
  startControlType1: dK,
  startControlType2: mK,
  totalNotExceedPrevious: pK,
  goodProductsNumberNotExceedPrevious: fK,
  totalNotExceedPreviousKeyProcess: gK,
  goodProductsNumberNotExceedPreviousKeyProcess: _K,
  singlePerson: $K,
  multiplePeople: hK,
  addData: bK,
  currentCount: EK,
  productList: TK,
  productionManagement: NK,
  productionOrder: yK,
  factoryModeling: PK,
  technologyManagement: CK,
  productionWorkstation: SK,
  systemSettings: DK,
  equipmentSettings: IK,
  staffManagement: RK,
  lowestLevelNode: vK,
  templateClassification: MK,
  templateName: FK,
  templatesSystem: OK,
  default: "Default",
  workstationQR: kK,
  deviceQR: xK,
  personnelQR: wK,
  templatesSystemDeleted: AK,
  deleteSelectedData: LK,
  addPosition: BK,
  editPosition: WK,
  copyPosition: UK,
  errorOrganizationCode: qK,
  errorOrganizationName: VK,
  errorOrganizationRemark: jK,
  repeatOrganizationName: GK,
  organizationTempNotice: zK,
  templateNameDuplication: QK,
  productDelTooltip: HK,
  BacthProductDelTooltip: YK,
  ProcessHierarchy: KK,
  materialCategory: XK,
  categoryName: JK,
  categoryNumber: ZK,
  categoryCited: eX,
  selectCategoryCited: tX,
  parentCategory: oX,
  materialCategoryTemplate: nX,
  forEmpty: rX,
  categoryNameRestrictions: sX,
  parentCategoryNotExist: aX,
  levelLimitation: iX,
  modifyFields: cX,
  updateSuccess: lX,
  updateError: uX,
  chooseFinalCategory: dX,
  filesType: mX,
  mapping: pX,
  materialManagement: fX,
  listOfDocuments: gX,
  notRequired: _X,
  dateRangeArea: $X,
  radioButton: hX,
  checkBoxButton: bX,
  checkDataEnabled: EX,
  checkDataDeactivated: TX,
  eachCustomFieldsEnabled80: NX,
  fieldNamesCannotDuplicated: yX,
  selectRouteTooltip: PX,
  pleaseWriteTrueOrFalse: CX,
  abnormalSetting: SX,
  abnormalProjectSetting: DX,
  abnormalRuleSetting: IX,
  abnormalCustomSetting: RX,
  electronicSafetyLamp: vX,
  productionTimeMonitoring: MX,
  exceptionType: FX,
  monitoringType: OX,
  groupName: kX,
  processingTime: xX,
  cpk: wX,
  processingTimeAbnormal: AX,
  standardTimeAbnormal: LX,
  mastNumber: BX,
  mastRNumber: WX,
  mastCNumber: UX,
  illegalData: qX,
  mastSNumber: VX,
  monitoringIndex: jX,
  thereIsNoEquipment: GX,
  noMachine: zX,
  newconfirmation: QX,
  cover: HX,
  modifySuccess: YX,
  modifyFailure: KX,
  normProcessText: XX,
  normStandardText: JX,
  normCpkText: ZX,
  addMonitoringIndex: eJ,
  modifyMonitoringIndex: tJ,
  minutes: oJ,
  outOfRange: nJ,
  monitoringRange: rJ,
  productInformation: sJ,
  resourceName: aJ,
  reminderMethod: iJ,
  mail: cJ,
  largeScreensignage: lJ,
  notifyingPersonnel: uJ,
  exceptionLevel: dJ,
  exceptionLevelColorRepeat: mJ,
  abnormalColorIdentification: pJ,
  exceptionLevelConfiguration: fJ,
  addExceptionLevel: gJ,
  exceptionRuleName: _J,
  exceptionRuleAdd: $J,
  exceptionRuleEdit: hJ,
  exceptionProject: bJ,
  exceptionProjectName: EJ,
  levelConfiguration: TJ,
  addExceptionProject: NJ,
  confirmDeleteExceptionLevel: yJ,
  addExceptionRule: PJ,
  associatedProjects: CJ,
  delExceptionRuleWarning: SJ,
  associatedExceptionProjects: DJ,
  editExceptionRule: IJ,
  exceptionRule: RJ,
  confirmArrival: vJ,
  exceptionHandling: MJ,
  verificationReview: FJ,
  confirmArrivalTip: OJ,
  closeException: kJ,
  verificationReviewTip: xJ,
  sacn: wJ,
  exceptionHandler: AJ,
  reviewUser: LJ,
  initiatorReview: BJ,
  configureAuditUsers: WJ,
  abDepartment: UJ,
  abuser: qJ,
  messageNotification: VJ,
  notificationGrading: jJ,
  notificationGradingTip: GJ,
  repeatedReminder: zJ,
  notifyPeople: QJ,
  numberOfTimes: HJ,
  times: YJ,
  interval: KJ,
  addRating: XJ,
  notificationMethod: JJ,
  weChat: ZJ,
  textMessage: eZ,
  dingTalk: tZ,
  handle: oZ,
  detail: nZ,
  station: rZ,
  totalDuration: sZ,
  abnormalDuration: aZ,
  promoter: iZ,
  initiationTime: cZ,
  exceptionDescription: lZ,
  actualProcessor: uZ,
  ExplanationOfAbnormalReasons: dZ,
  arrivalprocessingTime: mZ,
  processingCompletionTime: pZ,
  processTime: fZ,
  actualReviewer: gZ,
  actualReviewTime: _Z,
  auditResult: $Z,
  auditInstructions: hZ,
  delExceptionClassError: bZ,
  exceptionClassNameDuplicate: EZ,
  illegalAuditType: TZ,
  illegalNotification: NZ,
  delexceptionProjecttWarning: yZ,
  delexceptionProjectError: PZ,
  delexceptionLevelError: CZ,
  exceptionProjectNameDuplicate: SZ,
  reportWithOutStart: DZ,
  reportWithOutStartTip: IZ,
  startReportWarning: RZ,
  reportWithOutStartWarning: vZ,
  printedFirstData: MZ,
  selectPrintingTemplate: FZ,
  modelSpecifications: OZ,
  imagePreview: kZ,
  dragFileHereOr: xZ,
  clickToUpload: wZ,
  pleaseEnterQualifiedHyperlink: AZ,
  numberUploadsCannotExceed5: LZ,
  uploadFileSize20MB: BZ,
  downloadSuccessful: WZ,
  customFieldIDIsIllegal: UZ,
  illegalDocumentType: qZ,
  customFieldsAreRequired: VZ,
  processManagementFillingInstructions1: jZ,
  processManagementFillingInstructions2: GZ,
  processManagementFillingInstructions3: zZ,
  processManagementFillingInstructions4: QZ,
  processManagementFillingInstructions5: HZ,
  processManagementFillingInstructions6: YZ,
  processManagementFillingInstructions7: KZ,
  processManagementFillingInstructions8: XZ,
  customOptionNotExist: JZ,
  customMultiOptionNotExist: ZZ,
  parallel: eee,
  serialCommunication: tee,
  changeRunModeAlert: oee,
  deleteStationAlert: nee,
  pleaseCheckUploaded: ree,
  repeatedRuleName: see,
  addPrintingTemplate: aee,
  editPrintingTemplate: iee,
  copyPrintingTemplate: cee,
  excelErrorRoute: lee,
  excelEmptyOrTemplateNo: uee,
  materialDetails: dee,
  optionsCannotRepeated: mee,
  repetitiousNumberPrefix: pee,
  printTemplateName: fee,
  repeatedProductionCollection: gee,
  sameProductionOrganization: _ee,
  materialCodeLimit: $ee,
  batchRepeatProcess: hee,
  programCallAnalysis: bee,
  programCallNum: Eee,
  callNum: Tee,
  programName: Nee,
  processPath: yee,
  pendingApproval: Pee,
  failNo: Cee,
  toExamine: See,
  archiveBackupEditing: Dee,
  archiveBackupReview: Iee,
  pleaseEnterTheReview: Ree,
  noteApprovedFilesPage: vee,
  passThrough: Mee,
  notPass: Fee,
  duplicateFileNameExistingFile: Oee,
  materialLabelIssuance: kee,
  labelingIssuance: xee,
  labelType: wee,
  labelSourceObject: Aee,
  tagsNumber: Lee,
  latestLabelIssuer: Bee,
  latestLabelReleaseTime: Wee,
  labelIssuer: Uee,
  labelReleaseTime: qee,
  circulationTagNumber: Vee,
  materialLabel: jee,
  noType: Gee,
  materialMasterData: zee,
  tagSourceNumber: Qee,
  tagNumberingRules: Hee,
  rowExport: Yee,
  labelIssuanceSource: Kee,
  manuallyAddTags: Xee,
  tagNumber: Jee,
  quantityPerLabel: Zee,
  batchReleaseLabels: ete,
  numberRuleName: tte,
  labelRulesPreview: ote,
  batchIssuanceQuantity: nte,
  generate: rte,
  productionWorkOrderNumber: ste,
  boundQuantity: ate,
  numberOfTags: ite,
  labelImportTemplate: cte,
  excelTemplateFields: lte,
  orderNotExist: ute,
  materialNotExist: dte,
  releaseTagsList: mte,
  salesOrderNumber: pte,
  expectedConstructionStartDateRange: fte,
  creationTimeRange: gte,
  partNumber: _te,
  materialSpec: $te,
  finishDate: hte,
  alreadyOverdue: bte,
  selectMaterialMasterData: Ete,
  selectProductionWorkOrder: Tte,
  return: "Return",
  confirmReturn: Nte,
  returnTip: yte,
  deleteTagEmptyMsg: Pte,
  deleteTagTip: Cte,
  plsSelectLabelSource: Ste,
  documentNumber: Dte,
  productionTagExcelTemplate: Ite,
  materialTagExcelTemplate: Rte,
  tagExcelTemplate: vte,
  firProductionTip: Mte,
  secProductionTip: Fte,
  firMaterialTip: Ote,
  secMaterialTip: kte,
  firDefaultTip: xte,
  secDefaultTip: wte,
  labelReplacementBinding: Ate,
  availableRemainingNumber: Lte,
  noAvailableNumber: Bte,
  tagChangeBindingMsg: Wte,
  tagSelectBindingMsg: Ute,
  successfullyChangedBinding: qte,
  orderNotChange: Vte,
  productNumNotChange: jte,
  columnNotLessSix: Gte,
  columnFrozenFour: zte,
  selectBindData: Qte,
  tagPublishQR: Hte,
  plsSelectData: Yte,
  printTag: Kte,
  size: Xte,
  sStartTime: Jte,
  sEndTime: Zte,
  expectedStartTime: eoe,
  changeTagPublishBindFail: toe,
  fieldsCannotBeRepeated: ooe,
  productProcessTemplate: noe,
  inventorySetting: roe,
  enableDefaultRepository: soe,
  enableShelfLifeManagement: aoe,
  outboundWarehouse: ioe,
  shelfLifeUnit: coe,
  outboundWarehouseLocation: loe,
  qualityGuaranteePeriod: uoe,
  reorderPoints: doe,
  storageWarehouse: moe,
  storageSpace: poe,
  warehouseSelection: foe,
  positionSelection: goe,
  sun: _oe,
  qualityGuaranteePeriodRulesText: $oe,
  sixDigitDecimalVerificationRulesText: hoe,
  storageType: boe,
  storage_id: Eoe,
  storage_name: Toe,
  storage_address: Noe,
  storage_manager: yoe,
  storage_phone: Poe,
  storage: Coe,
  theMinimumColumns6: Soe,
  upTo4ColumnsFrozen: Doe,
  defaultStoragePreset: Ioe,
  purchaseOrder: Roe,
  salesOrder: voe,
  purchaseManagement: Moe,
  salesOrderManagement: Foe,
  productionMaterialRequisitionForm: Ooe,
  calculationOfWorkingHours: koe,
  schedulingMethod: xoe,
  startingStationCalculation: woe,
  completionStationCalculation: Aoe,
  beatPointCalculation: Loe,
  minimumTimeIntervalMinutes: Boe,
  beatPoint: Woe,
  leadTime: Uoe,
  timeUnit: qoe,
  minimumTransferCount: Voe,
  loadingTime: joe,
  unloadingTime: Goe,
  processAllDelTooltip: zoe,
  zeroPositiveInteger: Qoe,
  addProcessSource: Hoe,
  generatePlan: Yoe,
  sortingAdjustmentSuccessful: Koe,
  unpurchased: Xoe,
  currentInventory: Joe,
  masterDataSetting: Zoe,
  calculate: ene,
  consumption: tne,
  safeStock: one,
  recPurchaseQuantity: nne,
  purchaseCalculation: rne,
  mrpGroupManagement: sne,
  materialIdName: ane,
  inventoryType: ine,
  mainSupplier: cne,
  materialGroup: lne,
  materialOrder: une,
  importData: dne,
  addGroup: mne,
  materialName: pne,
  materialAttr: fne,
  cantBeNull: gne,
  maxLength: _ne,
  successfullyAdded_api: $ne,
  repeatMaterial: hne,
  deleteSuccess: bne,
  repeatGroup: Ene,
  exportdata: Tne,
  planHistory: Nne,
  addMaterialId: yne,
  enterMaterialKey: Pne,
  importMaterialGroup: Cne,
  consDate: Sne,
  modiDate: Dne,
  groupManagement: Ine,
  editGroup: Rne,
  confirmToReomve: vne,
  importG: Mne,
  date: Fne,
  addFailure: One,
  editFailure: kne,
  deleteMaterialFailure: xne,
  introducedSuccess: wne,
  noDataSelected: Ane,
  introducedSuccessD: Lne,
  calDate: Bne,
  viewDetails: Wne,
  calComplete: Une,
  pleaseReset: qne,
  conNotMet: Vne,
  calSaveFail: jne,
  materialDescribe: Gne,
  materialFounder: zne,
  materialConsDate: Qne,
  materialModiDate: Hne,
  stockModel1: Yne,
  stockModel2: Kne,
  stockModel3: Xne,
  stockModel4: Jne,
  stockModel5: Zne,
  stockModel6: ere,
  stockModel7: tre,
  introducedSuccessE: ore,
  materialWarining1: nre,
  materialWarining2: rre,
  materialProperty1: sre,
  materialProperty2: are,
  materialProperty3: ire,
  deleteGroupFailure: cre,
  selectedGroupNoData: lre,
  groupEmpty: ure,
  mrpMaterialDetails: dre,
  mrpSpec: mre,
  mrpMinimumOrderQuantity: pre,
  mrpMinimumPackQuantity: fre,
  processNamesCannotBeRepeated: gre,
  treeSearch: _re,
  BackTip: $re,
  changeTreeTip: hre,
  confirmChange: bre,
  workReportingMethodOfConsistOfTip: Ere,
  assemblyMethod: Tre,
  assemblyBinding: Nre,
  assemblyCardControl: yre,
  numberTagReporting: Pre,
  batchLabelReporting: Cre,
  formLabelReport: Sre,
  completeSetComponents: Dre,
  componentComposition: Ire,
  assemblyMethodTip: Rre,
  assemblyBindingTip: vre,
  assemblyCardControlTip: Mre,
  processTemplateNoBoundSameMaterial: Fre,
  importTemplateTooltip: Ore,
  fileAssociation: kre,
  productAssocaition: xre,
  fileIsExitTooltip: wre,
  fileUpdataTooltip: Are,
  cancelUpload: Lre,
  flowLabelReport: Bre,
  isDefault: Wre,
  setDefault: Ure,
  labelSplitBox: qre,
  tagManagement: Vre,
  tagIssue: jre,
  tagUnboxing: Gre,
  tagUnpackRecord: zre,
  tagQueryReprint: Qre,
  boxCodeLabel: Hre,
  tagQueryAndReprint: Yre,
  systemTag: Kre,
  boxPrintTemplate: Xre,
  labelIssueTemplate: Jre,
  customer: Zre,
  manufacturer: ese,
  customerCode: tse,
  customerAbbreviation: ose,
  contacts: nse,
  contactNumber: rse,
  contactAddress: sse,
  email: ase,
  fax: ise,
  area: cse,
  detailedAddress: lse,
  invalidEmailAddress: use,
  invalidPhone: dse,
  selectionNumber: mse,
  identificationName: pse,
  PleaseSelect: fse,
  codePreview: gse,
  selectNumberingRuleFirst: _se,
  numberingWarning: $se,
  customerTip: hse,
  customerConfigImportTemplate: bse,
  manufacturerName: Ese,
  manufacturerCode: Tse,
  manufacturerAbbreviation: Nse,
  manufacturerTip: yse,
  customerImport: Pse,
  manufacturerConfigImportTemplate: Cse,
  selectTips: Sse,
  importTip: Dse,
  customerTip2: Ise,
  manufacturerTip2: Rse,
  customerTip3: vse,
  manufacturerTip3: Mse
}, Ose = "語系", kse = "歡迎進入新代科技SynFactory系統", xse = "請於側邊欄選擇您欲進入的工作頁面", wse = "加載中", Ase = "確認", Lse = "取消", Bse = "功能連線失敗!您的網路狀態可能不穩定，請確認網路連線正常後重新嘗試。若仍無法使用煩請聯絡系統管理員。", Wse = "生產管理", Use = "提交", qse = "銷售訂單", Vse = "生產工單", jse = "裝配工單", Gse = "系統配置", zse = "你好", Qse = "用戶", Hse = "工單報工", Yse = "任務", Kse = "報工", Xse = "部門管理", Jse = "工廠", Zse = "基礎數據", eae = "產品數據", tae = "物料清單", oae = "計量單位", nae = "不良原因設定", rae = "工序", sae = "產品工藝", aae = "工藝路線管理", iae = "工序管理", cae = "主頁", lae = "登出", uae = "登錄", dae = "每列", mae = "筆", pae = "姓名", fae = "狀態", gae = "帳號", _ae = "密碼", $ae = "查詢", hae = "身份", bae = "角色", Eae = "新增用戶", Tae = "操作", Nae = "序號", yae = "手機號", Pae = "部門名稱", Cae = "職位", Sae = "編輯", Dae = "權限設置", Iae = "班別", Rae = "角色管理", vae = "角色名稱", Mae = "新增", Fae = "創建人員", Oae = "創建時間", kae = "角色描述", xae = "新增角色", wae = "編輯角色", Aae = "角色人員設定", Lae = "角色資訊", Bae = "新增人員", Wae = "人員", Uae = "復選", qae = "人員列表", Vae = "工號", jae = "新增班制", Gae = "休息時間表", zae = "班制名稱", Qae = "默認班制", Hae = "輪班名稱", Yae = "輪班時間", Kae = "編輯與刪除", Xae = "次日", Jae = "新增休息時間", Zae = "編輯休息時間", eie = "班制", tie = "時間區段", oie = "休息開始", nie = "休息結束", rie = "備註說明", sie = "必填", aie = "字串長度不可超過50字元", iie = "時間區間", cie = "類型", lie = "編修班制", uie = "請選擇班制", die = "編輯輪班時間", mie = "輪班開始時間", pie = "輪班結束時間", fie = "一班制", gie = "兩班制", _ie = "三班制", $ie = "四班制", hie = "系統信息", bie = "工藝管理", Eie = "報工記錄", Tie = "人員管理", Nie = "人員管理(超管)", yie = "保存", Pie = "取消", Cie = "首尾不能有空格", Sie = "新增部門", Die = "編輯部門", Iie = "是否啟用", Rie = "啟用", vie = "停用", Mie = "全部", Fie = "已完成", Oie = "未完成", kie = "訂單編號", xie = "交期", wie = "合同編號", Aie = "客戶名稱", Lie = "工單數", Bie = "新增成功", Wie = "修改成功", Uie = "工單", qie = "物料編號", Vie = "物料名稱", jie = "提交錯誤", Gie = "新增班制失敗", zie = "存在新增失敗的輪班", Qie = "存在編輯失敗的輪班", Hie = "未派工", Yie = "已開工", Kie = "未開工", Xie = "逾期開工", Jie = "逾期完工", Zie = "已完工", ece = "已關閉", tce = "待再加工", oce = "調機中", nce = "異常處理中", rce = "暫停加工", sce = "工藝路線", ace = "清除全部", ice = "生產工單號輸入錯誤", cce = "子工單號不得為空", lce = "物料編號、工藝路綫、工序不得為空", uce = "標準參數", dce = "工藝檔案", mce = "主檔案", pce = "副檔案", fce = "檔案名稱", gce = "檔案類型", _ce = "自定義欄位", $ce = "產品", hce = "預覽", bce = "其他檔案", Ece = "串接同步", Tce = "檔案路徑錯誤", Nce = "預覽不支援此格式", yce = "工單號碼", Pce = "工位子工單號", Cce = "串查", Sce = "尚無資料", Dce = "工序", Ice = "路徑工序ID", Rce = "設備/工位", vce = "設備", Mce = "搜尋", Fce = "提交失敗", Oce = "標準工時", kce = "大", xce = "中", wce = "小", Ace = "客戶名稱", Lce = "訂單預交日", Bce = "需求件數", Wce = "不能為空", Uce = "工序名稱", qce = "工序代碼", Vce = "子工單號", jce = "預計開工時間不能晚於預計完工時間", Gce = "預計完工時間不能早於預計開工時間", zce = "排序設定", Qce = "遞增", Hce = "遞減", Yce = "人員", Kce = "開工時間", Xce = "完工時間", Jce = "總計", Zce = "實際執行人員", ele = "生產數量", tle = "良品數", ole = "不良品數", nle = "更多信息", rle = "不良原因記錄", sle = "不良原因", ale = "不良原因數量", ile = "我的工單", cle = "手動報工", lle = "計劃時間", ule = "剩余需求工件數", dle = "總需求工件數", mle = "開工", ple = "暫停", fle = "完工", gle = "指派", _le = "工作規範", $le = "錯誤", hle = "代碼", ble = "不良原因名稱", Ele = "新增不良原因", Tle = "備註", Nle = "是否啟用", yle = "操作", Ple = "停用欄位提醒", Cle = "確認停用", Sle = "禁止輸入空格", Dle = "只能輸入英數字", Ile = "不可超過20個字符", Rle = "不可超過50個字符", vle = "類型不可重復", Mle = "編輯不良原因", Fle = "顯示停用項目", Ole = "修改成功", kle = "修改失敗", xle = "加載更多", wle = "請求失敗", Ale = "請求成功", Lle = "代碼不可重復", Ble = "請選擇", Wle = "預計開工時間區間", Ule = "關閉", qle = "Excel匯出", Vle = "列配置", jle = "良品數", Gle = "不良品數", zle = "加工開始時間", Qle = "加工結束時間", Hle = "未選擇日期區間", Yle = "數量", Kle = "工序子工單號碼", Xle = "預計開工時間區間", Jle = "需求工件數應大於0", Zle = "良品總數", eue = "不良品總數", tue = "點擊“+”新增不良原因，否則將不會被新增", oue = "選擇不良品原因", nue = "輸入不良品數", rue = "選擇部門", sue = "選擇人員", aue = "自動生成生產工單號", iue = "維護工藝路綫", cue = "數值需要為大於0的整數", lue = "數值需要為整數", uue = "無品名資料", due = "無規格型號", mue = "新增失敗", pue = "請檢查含有（*）的必填項", fue = "工序為空", gue = "開工成功", _ue = "完工成功", $ue = "暫停成功", hue = "指派成功", bue = "工單流轉卡", Eue = "工序進度", Tue = "建立工單", Nue = "預計執行人員", yue = "需求工件數不得為零或負數", Pue = "指派人員", Cue = "指派失敗", Sue = "請選擇不良原因", Due = "報工成功", Iue = "報工失敗", Rue = "數值不得為零或負數", vue = "總加工數", Mue = "生產數量不得小於不良品數", Fue = "生產數量應大於0", Oue = "操作人員", kue = "工單狀態", xue = "進階搜索", wue = "更多", Aue = "打印", Lue = "新增計劃", Bue = "派發工單", Wue = "查看進度", Uue = "執行中", que = "編輯計劃", Vue = "相關工單任務將一並刪除，是否確認執行?", jue = "資料匯入", Gue = "Excel模板", zue = "Excel匯入", Que = "不良原因名稱重複", Hue = "不良原因模板", Yue = "匯入失敗", Kue = "匯入檔案類型須為(.xlsx)或(.xls)檔", Xue = "excel表單無資料，請重新填寫後上傳", Jue = "EXCEL模板與系統語系不一致或不符合標準EXCEL格式", Zue = "匯入資料檢查", ede = "總條數", tde = "成功", ode = "失敗", nde = "異常結果匯出", rde = "以下為導入失敗的不良原因明細", sde = "注意", ade = "失敗原因", ide = "檢查結果", cde = "數據已存在！", lde = "空", ude = "不是英數字", dde = "長度超過", mde = "不可含有空格", pde = "重複", fde = "輸入格式正確，但是請求失敗", gde = "條全部匯入成功", _de = "提交數據預覽", $de = "請求結果", hde = "Excel資料筆數限制為500", bde = "訂單編號為空", Ede = "訂單編號、生產工單號最大50位", Tde = "物料編號、工藝路綫不得為空", Nde = "工序不存在", yde = "工藝路綫不存在", Pde = "物料編號不存在", Cde = "工序子工單需求件數應為大於0的整數", Sde = "工單需求件數應為大於0的整數", Dde = "工號不存在", Ide = "工序子工單", Rde = "派工成功", vde = "派工失敗", Mde = "請確認您選擇的工單狀態為未派工，才可進行工單派送", Fde = "請選擇未派工的工單", Ode = "生產工單報表", kde = "匯入成功", xde = "產品管理", wde = "請輸入物料編號", Ade = "請輸入物料名稱", Lde = "產品類型", Bde = "新增產品", Wde = "Excel匯入", Ude = "Excel模板", qde = "產品類型管理", Vde = "停用", jde = "規格型號", Gde = "單位", zde = "產品屬性", Qde = "產品狀態", Hde = "供應商名稱", Yde = "說明", Kde = "是否刪除產品", Xde = "刪除產品", Jde = "產品匯入模板", Zde = "自製件", eme = "採購件", tme = "無", ome = "請輸入", nme = "必填項不能為空", rme = "長度不能超過20", sme = "長度不能超過50", ame = "長度不能超過80", ime = "長度不能超過100", cme = "長度不能超過200", lme = "編輯成功", ume = "編輯失敗", dme = "新增失敗！物料編號重複", mme = "編輯產品", pme = "成品", fme = "半成品", gme = "原材料", _me = "刀具", $me = "半成品", hme = "模具", bme = "模具", Eme = "產品屬性格式錯誤，可選：自製件、採購件、無", Tme = "保存成功", Nme = "保存失敗", yme = "非Excel文件", Pme = "Excel為空", Cme = "表頭不正確", Sme = "產品類型列表", Dme = "預設不可刪除", Ime = "類型名稱", Rme = "數據重複", vme = "是否刪除產品類型？", Mme = "產品類型已被使用", Fme = "刪除成功", Ome = "刪除失敗", kme = "物料編號格式錯誤", xme = "物料名稱格式錯誤", wme = "規格型號格式錯誤", Ame = "單位格式錯誤", Lme = "產品類型格式錯誤", Bme = "供應商名稱格式錯誤", Wme = "產品屬性格式錯誤，可選：自製件、採購件、無", Ume = "說明格式錯誤", qme = "導入成功", Vme = "以下為導入失敗的產品明細", jme = "新增工序", Gme = "自製", zme = "外包", Qme = "刪除提醒", Hme = "工序類型", Yme = "製造類型", Kme = "加工工序", Xme = "檢驗工序", Jme = "組裝工序", Zme = "運輸工序", epe = "確認刪除工序", tpe = "該工序已被使用，無法刪除!", ope = "刪除失敗!", npe = "工序匯入模板", rpe = "工序代碼不得重複", spe = "保存失敗", ape = "必填項不能為空", ipe = "工序代碼格式錯誤", cpe = "工序名稱格式錯誤", lpe = "工序類型格式错误", upe = "製造類型格式錯誤", dpe = "導入成功", mpe = "非Excel文件", ppe = "Excel為空", fpe = "表頭不正確", gpe = "請輸入", _pe = "工藝路線名稱", $pe = "新增工藝", hpe = "編輯工藝", bpe = "預設路徑", Epe = "工序數量", Tpe = "是", Npe = "否", ype = "確認刪除工藝路綫", Ppe = "工藝匯入模板", Cpe = "同一個產品下，該路徑名稱已存在", Spe = "物料編號不能為空", Dpe = "工藝路綫名稱不能為空", Ipe = "工藝路綫名稱格式錯誤", Rpe = "物料編號不存在", vpe = "工序不能為空", Mpe = "工序不存在", Fpe = "以下為導入失敗的工藝範本明細", Ope = "是否為預設路徑", kpe = "儲存相關欄位", xpe = "添加工序", wpe = "清空工序", Ape = "工藝的工序信息支援實時保存", Lpe = "請選擇檔案", Bpe = "工序順序", Wpe = "檔案設定", Upe = "排序", qpe = "請選擇工序", Vpe = "資料重複", jpe = "工藝路綫名稱或編號不得重複！", Gpe = "刪除路徑工序", zpe = "只能輸入英文和數字", Qpe = "資料重複", Hpe = "編輯工序", Ype = "檔案上傳", Kpe = "刪除檔案", Xpe = "檔案大小", Jpe = "上傳者", Zpe = "確認刪除檔案", efe = "圖紙", tfe = "通用規範", ofe = "檢驗規範", nfe = "刀具規範", rfe = "加工程式", sfe = "物料", afe = "其他", ife = "選擇檔案", cfe = "上傳時間", lfe = "上傳中", ufe = "上傳成功", dfe = "上傳失敗", mfe = "檔案重複", pfe = "上傳狀態", ffe = "關係關聯", gfe = "工序關聯", _fe = "編輯工序關聯", $fe = "以下為導入失敗的工序明細", hfe = "以下為導入失敗的工單明細", bfe = "MES管理", Efe = "檔案管理", Tfe = "異常失敗內容匯出", Nfe = "每頁質料數", yfe = "當前未上傳數據", Pfe = "請先清空內容", Cfe = "掃一掃功能僅支持https的域名", Sfe = "生產工單號為空", Dfe = "工單的需求工件數為空或為0", Ife = "工序的需求工件數為空或為0", Rfe = "工單的需求工件數不得小於0", vfe = "工序的需求工件數不得小於0", Mfe = "工藝路綫為空", Ffe = "物料編號為空", Ofe = "工序資訊修改成功", kfe = "第【{index}】行中有失敗項", xfe = "第【{index}】行", wfe = "工單數值須為整數不得有小數點", Afe = "工序數值須為整數不得有小數點", Lfe = "清空", Bfe = "只可輸入中文、英文、數字", Wfe = "附件類型不正確！支持格式", Ufe = "附件大小超過10MB！", qfe = "字串長度不可超過20字元", Vfe = "字串長度不可超過50字元", jfe = "字串長度不可超過15字元", Gfe = "表單類別", zfe = "表單名稱", Qfe = "表單編號", Hfe = "自定義表單查詢失敗", Yfe = "附加表單", Kfe = "填寫", Xfe = "必填項文檔不能為空", Jfe = "請輸入數字", Zfe = "報工數量", ege = "點擊修改", tge = "添加不良品數不能為0", oge = "數量為0代表删除該條記錄，是否繼續？", nge = "開工時間應小於等於加工開始", rge = "開工時間應小於等於加工結束", sge = "開工時間應小於等於完工時間", age = "加工開始應大於等於開工時間", ige = "加工開始應小於等於加工結束", cge = "加工開始應小於等於完工時間", lge = "加工結束應大於等於加工開始", uge = "加工結束應小於等於完工時間", dge = "加工結束應大於等於開工時間", mge = "完工時間應大於等於加工結束", pge = "完工時間應大於等於加工開始", fge = "完工時間應大於等於開工時間", gge = "報工修改記錄", _ge = "报工記錄修改", $ge = "後站工序報工總數 <= 前站工序報工總數", hge = "手動報工限制設定", bge = "報工限制設定", Ege = "基礎設定", Tge = "暫無可用非聯網設備，請前往【設定】模組下的設備設定頁面中維護一個其他設備", Nge = "暫無可用非聯網設備，請前往PC端【設定】模組下的設備設定頁面中維護一個其他設備", yge = "獲取設備信息失敗", Pge = "最優先", Cge = "優先", Sge = "次要", Dge = "最次要", Ige = "正常", Rge = "重要排序", vge = "當前工單暫無報工記錄，請確認是否完工？", Mge = "修改時間", Fge = "修改人員", Oge = "修改項目", kge = "修改內容", xge = "原始內容", wge = "生產用時(時)", Age = "請至少指派一位人員！", Lge = "當前工單已被開工，無需重復開工", Bge = "當前工單已完工，不可再次開工", Wge = "當前工單已被完工，無需重復操作", Uge = "當前工單尚未開工過，無法完工", qge = "當前工單已被暫停，無需重復操作", Vge = "當前工單不是開工狀態，無法暫停", jge = "當前工單狀態已經不是开工中，不可報工", Gge = "請輸入正確的時間", zge = "表單填寫記錄", Qge = "填寫人", Hge = "填寫時間", Yge = "自定義表單設定", Kge = "表單設定", Xge = "關聯成功", Jge = "請選擇物料編號", Zge = "圖紙", e_e = "通用規範", t_e = "檢驗規範", o_e = "刀具規範", n_e = "加工程式", r_e = "物料", s_e = "其他", a_e = "下載檔案", i_e = "當前指派人員", c_e = "已被指派", l_e = "需求工件數", u_e = "報工失敗，報工數量不可為0", d_e = "查看", m_e = "數值不得為負數", p_e = "欄位名稱含有（*）為必填欄位，請按照規範完整填寫", f_e = "工序展開", g_e = "選擇日期不可超出三個月範圍", __e = "選擇日期不可超出一個月範圍", $_e = "檔案下載", h_e = "規格型號", b_e = "不良統計報表匯出", E_e = "報工", T_e = "統計維度", N_e = "規格型號", y_e = "無法拆解", P_e = "審核狀態", C_e = "審核人", S_e = "審核時間區間", D_e = "審核時間", I_e = "審核通過", R_e = "報工備註", v_e = "已審核", M_e = "未審核", F_e = "待審核記錄", O_e = "【注意】此處針對全域設定，開啟審核後，所有報工記錄均需要審核才能生效！", k_e = "開啟審核", x_e = "關閉審核", w_e = "工單報工審核設定", A_e = "報工審覈", L_e = "開啓後，對應工序的工單報工記錄將需要進行審覈，審覈時支持修改，修改後數據更新", B_e = "若關閉審核，則所有的報工記錄將默認審核通過，是否確認關閉？", W_e = "審核通過", U_e = "取消審核", q_e = "實際報工人員", V_e = "審核成功", j_e = "不良品率", G_e = "不良品占比", z_e = "占比", Q_e = "不良統計", H_e = "獲取審核狀態失敗", Y_e = "自定義表單", K_e = "檔案預覽", X_e = "實際報工人員", J_e = "拖拽排序", Z_e = "是否確認完工？", e$e = "當前工序尚未達到需求工件數，是否強制完工？", t$e = "強制完工", o$e = "當前存在未審核的報工記錄，是否確認完工？", n$e = "本次報工後，當前工序的報工數量將超過需求工件數，是否確認報工？", r$e = "當前已報工數量為0，是否確定完工？", s$e = "批量打印", a$e = "選擇打印模板", i$e = "工單二維碼", c$e = "工單流轉卡", l$e = "批次數量", u$e = "工序列表", d$e = "工單匯出預覽", m$e = "請先選擇需要打印的工單", p$e = "工序二維碼", f$e = "取得子工单资讯失败", g$e = "取得特定工单序号管理资料失败", _$e = "取得工单所有序号失败", $$e = "工序子工單號", h$e = "不可有空白字元", b$e = "後站工序報工總數<=前站工序報工總數", E$e = "開啟關鍵工序卡控，關鍵工序的前站所有工序報工數不做任何限制；關鍵工序後站報工總數不能大於關鍵工序報工總數", T$e = "前站工序狀態完工，後道工序才能開工", N$e = "開啟關鍵工序卡控，關鍵工序的前站所有工序報工數不做任何限制；關鍵工序不完工，關鍵工序的後站所有工序無法開工", y$e = "工序報工數量卡控", P$e = "工序開工狀態卡控", C$e = "前後站工序卡控", S$e = "關鍵工序卡控", D$e = "報工失敗！", I$e = "已開啟前後站工序數量卡控，後站工序報工總數不可超過前站！", R$e = "已開啟關鍵工序的數量卡控，關鍵工序後站報工總數不能超過關鍵工序！", v$e = "開工失敗！", M$e = "已開啟前後站工序狀態卡控，前道工序狀態完工，後道工序才能開工！", F$e = "已開啟關鍵工序狀態卡控，關鍵工序完工，後站工序才能開工！", O$e = "關鍵工序", k$e = "關鍵工序輸入不符合要求，請輸入'是'或'否'", x$e = "關鍵工序", w$e = "設定", A$e = "欄配置", L$e = "恢復預設", B$e = "工單層級", W$e = "工序層級", U$e = "工序資源層級", q$e = "顯示欄位不得超過18個欄位", V$e = "顯示欄位不得超過7個欄位", j$e = "設定成功", G$e = "工單層級顯示欄位不得少於2個欄位", z$e = "工單下派至現場工單報工", Q$e = "訂單分享", H$e = "請先勾選要進行分享的訂單！", Y$e = "當前勾選工單屬於不同訂單，請勾選相同訂單下的工單分享！", K$e = "訂單追蹤二維碼", X$e = "下載", J$e = "訂單進度", Z$e = "訂單追蹤", ehe = "不可超過250個字符", the = "工藝備註", ohe = "最後更新時間", nhe = "工藝備註", rhe = "部門", she = "已停用", ahe = "計劃完工日", ihe = "預計時間", che = "關閉掃碼", lhe = "設備群組", uhe = "設備/工位", dhe = "已停用", mhe = "無機群", phe = "工資計算失敗", fhe = "若開啟不開工直接報工設定，則手動報工限制設定將會失效，是否確認開啟？", ghe = "不開工直接報工設定", _he = "開啟", $he = "關閉", hhe = "【注意】此處針對MES全局設定！", bhe = "工序子工單狀態", Ehe = "報工時間區間", The = "完工時間區間", Nhe = "僅顯示[我的工單]", yhe = "僅顯示[我的記錄]", Phe = "加工結束時間區間", Che = "最大篩選時間區間不可超過1年", She = "可能有其他用戶正在審核，請刷新後操作", Dhe = "代報工功能", Ihe = "工單自定義設定", Rhe = "報工自定義設定", vhe = "新增自定義字段", Mhe = "編輯自定義字段", Fhe = "展示停用字段", Ohe = "最多可支持添加80個（不包含停用）", khe = "批量操作", xhe = "取消批量操作", whe = "批量啟用", Ahe = "批量停用", Lhe = "拖拽排序", Bhe = "字段名稱", Whe = "字段類型", Uhe = "項次", qhe = "字段屬性", Vhe = "引導文字", jhe = "請輸入欄位填寫時的引導文字", Ghe = "文本", zhe = "數字", Qhe = "日期", Hhe = "複製", Yhe = "複製", Khe = "複製新增工藝路綫", Xhe = "若產品預設路徑已存在則不可修改", Jhe = "一個路徑底下一定要有一個工序", Zhe = "工單匯入模板", ebe = "工單及工序匯入模板", tbe = "Excel模板填寫說明：", obe = "1.相同訂單的客戶名稱與訂單預交日需要相同，若相同訂單號的工單的客戶名稱與訂單預交日不同，則默認以第一個工單的相關數據覆蓋", nbe = "2.生產工單號不可重復，若不輸入，則匯入後自動生成", rbe = "3.重要排序輸入數字（0-4），數字越大，優先級越高", sbe = "4.工藝路綫欄位輸入對應的工藝路綫名稱", abe = "5.工序欄位填寫內容是工序順序（數字），需要是工藝路綫中已維護的工序", ibe = "6.工序的預計執行人員（工號）若有多個，則用英文逗號隔開", cbe = "7.每個工單，工藝路綫中有幾個工序，數據就有幾行", lbe = "填寫說明", ube = "一個產品工藝，有幾個工序，匯入檔案中就需要有幾行數據", dbe = "一個產品工藝，多行數據中，“是否為預設路徑”欄比特填值取每組物料編號的第一個，若不填則全部默認為“否”", mbe = "系統將自動按照匯入檔案中，每個物料對應的工序順序，轉化為系統中產品工藝的工序順序", pbe = "選擇匯入模板", fbe = "僅匯入工單", gbe = "匯入工單及工序明細", _be = "生產工單工單匯入模板", $be = "生產工單工單及工序匯入模板", hbe = "重要排序為空", bbe = "匯入檔案類型須為(.xlsx)檔", Ebe = "相同生產工單號的工序重複", Tbe = "含有未通過校驗，請檢查", Nbe = "工藝路綫自定義", ybe = "跳轉至第", Pbe = "頁", Cbe = "新增工單", Sbe = "編輯工單", Dbe = "工單建立", Ibe = "基本欄位", Rbe = "請選擇自定義字段", vbe = "良品數", Mbe = "不良品數", Fbe = "設備生產數量", Obe = "基本報工欄位填寫", kbe = "自定義報工欄位填寫", xbe = "自定義表單填寫", wbe = "基本欄位修改", Abe = "自定義欄位修改", Lbe = "報工自定義記錄", Bbe = "自定義欄位名稱", Wbe = "自定義欄位記錄", Ube = "工單【{arr}】可用庫存不足，請確認是否需要執行派送工單", qbe = "生產數量自動帶入設定", Vbe = "工序自動完工功能設定", jbe = "默認顯示", Gbe = "默認顯示需求工件數", zbe = "自動完工功能打開時，無法開啟審核功能！", Qbe = "審核功能打開時，無法開啟自動完工功能！", Hbe = "數據采集", Ybe = "開始時間、結束時間以及設備欄位需必填！", Kbe = "數據采集只可采集聯網設備數據！", Xbe = "機台停用，不可派送", Jbe = "數值不得超過八位數", Zbe = "工藝路綫下工序數量不可超過200", eEe = "已開啟手動報工限制設定，無法關閉審核", tEe = "耗用量", oEe = "採購未進", nEe = "庫存模式", rEe = "成品超市", sEe = "尾數庫存", aEe = "BS庫存", iEe = "調節庫存", cEe = "批量滾動庫存", lEe = "批量庫存", uEe = "滾動庫存", dEe = "MRP設定", mEe = "回補數量", pEe = "週期天數", fEe = "調整倍率", gEe = "批量倍數生產(MOQ)", _Ee = "最小批量生產(MPQ)", $Ee = "再訂購點", hEe = "安全庫存", bEe = "庫存回補量", EEe = "交期", TEe = "數值不得為零或負數", NEe = "天", yEe = "數值須為整數不得有小數點", PEe = "物料主數據", CEe = "數值不得為負數", SEe = "已選擇庫存模式，MRP設定相關內容為必填", DEe = "時", IEe = "分", REe = "秒", vEe = "工時單位", MEe = "工藝要求", FEe = "整數位不能超過8位", OEe = "小數位不能超過3位", kEe = "工時單位匯入格式錯誤", xEe = "標準工時需為正數", wEe = "工單需求數", AEe = "工序需求數", LEe = "生產報工", BEe = "工序需求數", WEe = "預計加工設備", UEe = "調機換線", qEe = "調機項目", VEe = "調機說明", jEe = "開始調機", GEe = "調機成功！", zEe = "切換調機中狀態失敗！", QEe = "當前工位子工單尚未設定工位", HEe = "系統錯誤", YEe = "調機設備", KEe = "資源指派", XEe = "人員指派", JEe = "設備指派", ZEe = "當前指派設備", eTe = "選擇群組", tTe = "選擇設備", oTe = "制造執行設定", nTe = "產生二維碼", rTe = "人員上下機", sTe = "設定頁面", aTe = "設定項目", iTe = "重置", cTe = "產生QRCODE", lTe = "下載QRCODE", uTe = "設定尺寸", dTe = "請先設定QRCODE", mTe = "QRCODE", pTe = "複製QRCODE網址", fTe = "尺寸須為0至450", gTe = "工作項目", _Te = "調機項目", $Te = "調機人員", hTe = "調機時間區間", bTe = "當前設備正在工序", ETe = "調機，繼續操作會結束上次的調機任務，是否繼續？", TTe = "調機開始時間", NTe = "調機結束時間", yTe = "調機時長(時)", PTe = "生產", CTe = "生產工單", STe = "進度", DTe = "不良率", ITe = "實際開工時間", RTe = "實際完工時間", vTe = "選擇設備", MTe = "已選擇【{num}】項", FTe = "產品檔案", OTe = "更新人", kTe = "更新時間", xTe = "工藝模板名稱", wTe = "工藝模板的工序信息支持實時保存", ATe = "當前選擇的工序有異常", LTe = "工藝模板名稱重復", BTe = "新增工藝模板", WTe = "編輯工藝模板", UTe = "已選擇", qTe = "項", VTe = "工藝模板名稱不能為空", jTe = "工藝模板名稱格式錯誤", GTe = "導入工藝模板", zTe = "工藝模板", QTe = "列配置信息查詢失敗", HTe = "管理", YTe = "一個模板下必須有一個工序", KTe = "批量删除", XTe = "資料錯誤", JTe = "請選擇欲刪除的檔案", ZTe = "新增自定義欄位", eNe = "顯示停用欄位與排序設定", tNe = "向上排序", oNe = "向下排序", nNe = "重啟", rNe = "排序失敗", sNe = "確認停用欄位", aNe = "項目順序", iNe = "自定義欄位名稱", cNe = "欄位類型", lNe = "選單列表數量", uNe = "工藝階層", dNe = "自定義下拉選項", mNe = "手輸", pNe = "下拉選項", fNe = "超鏈接", gNe = "編輯自定義欄位", _Ne = "下拉選項設定", $Ne = "下拉選項不得為空", hNe = "請完成必填欄位", bNe = "對應階級只能添加{number}個自定義屬性", ENe = "欄位不可存在特殊字元", TNe = "新增自訂選項", NNe = "儲存基本欄位", yNe = "若有資料於此自訂欄位選擇此選項，系統將不為其保留，您是否確認刪除此選項?", PNe = "機群", CNe = "產品路徑版本", SNe = "檔案類型名稱", DNe = "預設資料不可更動", INe = "取得檔案類別失敗", RNe = "檔案類型已被使用不可刪除", vNe = "調機項目", MNe = "新增調機項目", FNe = "修改調機項目", ONe = "調機說明", kNe = "報工件數回寫", xNe = "您確定刪除此筆資料?", wNe = "字串長度不可超過200字元", ANe = "調機項目名重復", LNe = "文件檔案管理", BNe = "單據自定義字段", WNe = "自定義字段", UNe = "物料自定義", qNe = "工序自定義", VNe = "工藝路線自定義", jNe = "文件類型自定義", GNe = "工單自定義", zNe = "報工自定義", QNe = "不良原因自定義", HNe = "調機自定義", YNe = "模板有問題", KNe = "請檢查表頭字段數量", XNe = "請檢查表頭字段順序或內容", JNe = "工單下添加工序數量不可超過200", ZNe = "取消停用", eye = "自製件", tye = "採購件", oye = "無", nye = "成品", rye = "基礎欄位", sye = "物料類型", aye = "物料類別", iye = "物料屬性", cye = "物料狀態", lye = "主供應商名稱", uye = "批次號規則", dye = "圖片匯入", mye = "自定義欄位查詢失敗", pye = "批次查詢失敗", fye = "圖片大小限制10MB，請重新選擇圖片", gye = "圖片格式不符，請重新選擇圖片", _ye = "必填欄位不得為空", $ye = "物料名稱前後不得有空格", hye = "繼續新增產品資料", bye = "新增物料", Eye = "編輯物料", Tye = "匯入物料數量", Nye = "匯入", yye = "行數", Pye = "原因", Cye = "欄位名稱", Sye = "輸入不得為空", Dye = "輸入長度超過{maxLength}", Iye = "輸入須為數字", Rye = "輸入不符合格式", vye = "輸入不得有空格", Mye = "檔案大小限制5MB", Fye = "EXCEL不符合標準EXCEL格式", Oye = "物料類型管理", kye = "此物料無圖片預覽", xye = "物料信息報表", wye = "物料匯入模板", Aye = "請先選擇數據", Lye = "請先選擇物料", Bye = "物料類型列表", Wye = "獲取物料類型列表失敗", Uye = "確定刪除以下物料類型?", qye = "工資配置", Vye = "計價方式", jye = "計時", Gye = "計件", zye = "創建人", Qye = "創建時間", Hye = "更新人", Yye = "良品單價", Kye = "不良品單價", Xye = "計時單價", Jye = "文件大小不能超過10MB", Zye = "文件大小不能超過5MB", ePe = "匯入模板", tPe = "物料代碼與工序代碼同時重複", oPe = "非法物料", nPe = "非法工序", rPe = "插入失敗", sPe = "刪除主數據失敗", aPe = "非法計價方式", iPe = "非固定列數不能少於四個", cPe = "刪除配置", lPe = "確認刪除工資配置", uPe = "新增工資配置", dPe = "編輯工資配置", mPe = "工資配置匯入模板", pPe = "至", fPe = "開始日期", gPe = "結束日期", _Pe = "請輸入【計時】或【計件】", $Pe = "【產品料號】和【工序代碼】重復", hPe = "請輸入整數位不超過8位，小數位不超過三位，大於等於0的數字", bPe = "父項物料編號", EPe = "父項物料名稱", TPe = "BOM版本", NPe = "子項物料編號", yPe = "子項物料名稱", PPe = "單位用量", CPe = "BOM匯入模板", SPe = "BOM報表", DPe = "BOM修改記錄", IPe = "BOM歷史版本", RPe = "編輯BOM資訊", vPe = "新增BOM資訊", MPe = "刪除成功", FPe = "修改詳情", OPe = "修改前", kPe = "修改後", xPe = "父項產品信息", wPe = "子項產品信息", APe = "添加子項產品", LPe = "當前BOM版本已經在{route}使用中，是否確定修改?", BPe = "提醒", WPe = "子項物料不得超過100筆", UPe = "至少需選擇一個料號", qPe = "上傳Excel", VPe = "將檔案拖曳至此或點擊上傳檔案", jPe = "匯入的資料數不可超過1000筆", GPe = "自定義表單設置", zPe = "表單狀態", QPe = "新增自定義表單", HPe = "編輯自定義表單", YPe = "數字", KPe = "附件", XPe = "單選", JPe = "多選", ZPe = "表單基本設定", eCe = "表單說明", tCe = "表單內容設計", oCe = "最多添加50個字段", nCe = "操作", rCe = "字段名稱", sCe = "字段屬性", aCe = "引導文字", iCe = "提示說明", cCe = "可選範圍", lCe = "新增可選項", uCe = "預覽結束", dCe = "選項重複", mCe = "創建自定義字段", pCe = "編輯自定義字段", fCe = "自定義表單查詢", gCe = "批量導出", _Ce = "導出", $Ce = "自定義字段值", hCe = "自定義字段編號", bCe = "自定義字段類型", ECe = "是否必填", TCe = "是否啟用", NCe = "添加新字段", yCe = "時間", PCe = "可選範圍有重複選項", CCe = "請添加新字段", SCe = "編號已存在", DCe = "確認刪除", ICe = "該表單已綁定請先解綁再停用", RCe = "字段編號", vCe = "提交成功", MCe = "是", FCe = "否", OCe = "表單明細", kCe = "此處僅支援新增無BOM資訊的物料，若已存在BOM，請在主頁找到相關物料，進行復制操作", xCe = "请", wCe = "原有批次號規則已停用，請重新設定", ACe = "批量更新", LCe = "生產組織", BCe = "多工序編輯", WCe = "多工藝編輯", UCe = "組織名稱", qCe = "組織代碼", VCe = "組織設定", jCe = "新增組織", GCe = "編輯組織", zCe = "縮展", QCe = "級次", HCe = "末級標記", YCe = "產線標記", KCe = "上級組織", XCe = "刪除該組織，將連帶刪除其所有子級，是否確認刪除？", JCe = "請選擇數據行進行刪除", ZCe = "工位代碼", eSe = "工位名稱", tSe = "產線/工段", oSe = "生產設備", nSe = "運行模式", rSe = "投入標記", sSe = "產量標記", aSe = "是否確認刪除選擇的數據？", iSe = "編號名稱", cSe = "編號預覽", lSe = "目標表單", uSe = "編號前綴", dSe = "流水號(位)", mSe = "條件框", pSe = "條件值", fSe = "起始碼", gSe = "結束碼", _Se = "不可為空", $Se = "區間設定", hSe = "編號規則", bSe = "生產計劃", ESe = "流轉標簽", TSe = "中繼字", NSe = "產品料號", ySe = "自訂代碼", PSe = "前", CSe = "後", SSe = "年", DSe = "月", ISe = "年月", RSe = "年月日", vSe = "請填寫1-10之間的正整數", MSe = "確定刪除所選規則？", FSe = "該編號邏輯已存在，請調整規則後儲存", OSe = "請輸入指定位數的數字", kSe = "請填寫正確序號區間", xSe = "系統編號規則設定報表", wSe = "添加工序行", ASe = "添加工序參數", LSe = "Excel導入", BSe = "工序資源清單", WSe = "支持的文件類型(.xlsx)", USe = "單擊或拖動文件到此區域進行上傳", qSe = "預設資源", VSe = "資源類型", jSe = "資源", GSe = "資源名稱", zSe = "删除工序，工序下對應的資源清單也一併删除，是否確認删除？", QSe = "共 {total} 條記錄", HSe = "已選 {selectedNum} 條", YSe = "階層", KSe = "批量更新內容", XSe = "數值應大於0", JSe = "打印模板分類", ZSe = "確定取消?", e1e = "若取消，本次所有修改將不會保存，是否確認取消", t1e = "選中數據不能超過20條", o1e = "錯誤工序", n1e = "導入excel與當前介面國際化不一致", r1e = "工序清單", s1e = "產品BOM清單", a1e = "值不存在", i1e = "匯出錯誤數據", c1e = "無正確數據可導入", l1e = "收縮", u1e = "展開", d1e = "本頁 {currentSize} 條記錄", m1e = "產品清單", p1e = "生產管理", f1e = "生產工單", g1e = "工廠建模", _1e = "工序管理", $1e = "生產工位", h1e = "系統設定", b1e = "設備設定", E1e = "人員管理", T1e = "請選擇最下級節點", N1e = "模板分類", y1e = "模板名稱", P1e = "系統內置模板", C1e = "工位二維碼", S1e = "設備二維碼", D1e = "人員二維碼", I1e = "系統內置模板不可刪除", R1e = "確認要刪除選擇的數據嗎?", v1e = "模板名稱重復", M1e = "删除產品工藝，工藝下對應的工序清單等數據也一併删除，是否確認删除？", F1e = "删除{arrName}產品工藝，工藝下對應的工序清單等數據也一併删除，是否確認删除？", O1e = "工藝層級", k1e = "新增工位", x1e = "編輯工位", w1e = "復制工位", A1e = "物料類別", L1e = "類別名稱", B1e = "類別編號", W1e = "當前類別已被使用，刪除失敗", U1e = "當前選擇類別包含已使用內容，刪除失敗", q1e = "父級類別", V1e = "物料類別模板", j1e = "為空", G1e = "類別編號只可輸入數字英文特殊字符", z1e = "父級類別不存在", Q1e = "層級不可超過十級", H1e = "修改字段", Y1e = "更新成功", K1e = "更新失敗", X1e = "請選擇末級類別", J1e = "文件類型", Z1e = "調機", e2e = "物料管理", t2e = "單據列表", o2e = "非必填", n2e = "日期區間", r2e = "單選框", s2e = "復選框", a2e = "請勾選需要啟用的數據", i2e = "請勾選需要停用的數據", c2e = "每個單據限制啟用狀態的自定義字段不超過80個!", l2e = "字段名稱不可重復", u2e = "當前物料已有預設路徑，無法切換", d2e = "請填寫是或否", m2e = "組織代碼字段錯誤", p2e = "組織名稱字段錯誤", f2e = "組織備註字段錯誤", g2e = "{name}組織名稱重復，該行數據新增失敗", _2e = "（收縮：0；展開：1）", $2e = "報工數量卡控", h2e = "報工默認值", b2e = "卡控百分比", E2e = "報工方式", T2e = "報工人員", N2e = "調機", y2e = "設定該工序的報工數量卡控是基於報工總數還是報工良品數", P2e = "設定該工序可報工數与工序需求數的比例關係，例如：120%表示報工數可超過工序需求數的20%；請填寫正整數", C2e = "設定報工默認值，生產報工时將自動帶出！", S2e = "工單報工表示針對生產工單報工，流轉卡報工表示針對生產工單下發行的流轉標籤進行報工！", D2e = "通過此設定判斷每個工序開工前是否都需要進行調機工作！", I2e = "開工卡控", R2e = "通過此設定判斷每個工序開工前是否需要進行一些必要的操作！", v2e = "報工卡控", M2e = "通過此設定判斷每個工序報工前是否需要進行一些必要的操作判斷！", F2e = "開工人數卡控", O2e = "通過此設定限制每個工序能同時被幾個人開工！", k2e = "决定報工該工序時，報工人員處的預設值！", x2e = "源工序", w2e = "目標工序", A2e = "工序參數複製", L2e = "報工總數", B2e = "報工良品數", W2e = "請輸入正整數", U2e = "生產採集控制", q2e = "維度", V2e = "參數", j2e = "剩餘需求數", G2e = "本產品上次報工數", z2e = "流轉卡報工", Q2e = "默認為空", H2e = "默認登録", Y2e = "默認上次", K2e = "不調機", X2e = "同產品不調機", J2e = "需要調機", Z2e = "不卡控", eDe = "前站工序不完成，本站無法開工", tDe = "關鍵工序不完成，其後站無法開工", oDe = "本站報工總數不超過前站", nDe = "本站報工良品數不超過前站", rDe = "本站報工總數不超過前關鍵工序", sDe = "本站報工良品數不超過前關鍵工序", aDe = "單人", iDe = "多人", cDe = "請先添加數據", lDe = "異常設定", uDe = "異常項目設定", dDe = "異常規則設定", mDe = "異常自定義設定", pDe = "電子安燈", fDe = "生產時間監控", gDe = "異常類型", _De = "異常監控類型", $De = "群組名稱", hDe = "非加工時間", bDe = "CPK值", EDe = "非加工時間異常", TDe = "標準工時異常", NDe = "請輸入小於等於1440且保留2位小數的正數", yDe = "請輸入保留2位小數的正數，不得超過9999.99", PDe = "請輸入大於等於0小於等於3且保留2位小數的正數", CDe = "數據不合法", SDe = "請輸入大於等於2小於等於25的正整數", DDe = "監控指標", IDe = "無設備/工位資訊，該監控指標失效。", RDe = "無可用設備", vDe = "新增確認", MDe = "機臺已設定監控指標，新增後會覆蓋之前的指標，請確認是否新增", FDe = "修改成功", ODe = "修改失敗", kDe = "非加工時間大於{num}分鐘", xDe = "標準工時超出{num}%", wDe = "cpk值大於等於{front}&&小於等於{rear}", ADe = "新增監控指標", LDe = "修改監控指標", BDe = "分鐘", WDe = "超出範圍", UDe = "監控範圍", qDe = "產品資訊", VDe = "資源名稱", jDe = "提醒方式", GDe = "站內信", zDe = "大屏看板", QDe = "通知人員", HDe = "異常等級", YDe = "異常等級顏色重復", KDe = "異常顏色標識", XDe = "異常等級配置", JDe = "添加異常等級", ZDe = "異常規則名稱", eIe = "新增異常規則", tIe = "編輯異常規則", oIe = "異常項目", nIe = "異常項目名稱", rIe = "等級配置", sIe = "新增異常項目", aIe = "確認刪除這個異常等級", iIe = "新增异常規則", cIe = "關聯項目", lIe = "確認删除這個异常規則？", uIe = "關聯异常項目", dIe = "編輯异常規則", mIe = "异常規則", pIe = "確認到達", fIe = "異常處理", gIe = "验证审核", _Ie = "開啟後，用戶需手動點擊到達或掃描到達", $Ie = "關閉异常", hIe = "開啟後，稽核不通過重新進入異常處理", bIe = "掃碼簽到", EIe = "異常處理人", TIe = "审核用户", NIe = "發起人稽核", yIe = "配寘稽核用戶", PIe = "按部門配寘", CIe = "按用戶配寘", SIe = "消息通知", DIe = "通知分級配寘", IIe = "通知分級不僅會通知相關人員，還會將消息發送給異常處理人", RIe = "重複提醒", vIe = "通知到人", MIe = "次數", FIe = "次", OIe = "間隔", kIe = "添加分級", xIe = "通知方式", wIe = "微信", AIe = "簡訊", LIe = "釘釘", BIe = "處理", WIe = "詳情", UIe = "工位", qIe = "總時長", VIe = "异常持續時間", jIe = "發起人", GIe = "發起時間", zIe = "异常說明", QIe = "實際處理人", HIe = "异常原因說明", YIe = "到達處理時間", KIe = "處理完成時間", XIe = "處理時長(分鐘)", JIe = "實際稽核人", ZIe = "實際稽核時間", eRe = "稽核結果", tRe = "稽核說明", oRe = "這個异常規則正在使用，不可删除", nRe = "异常規則名稱重複", rRe = "稽核類型非法", sRe = "通知類型非法", aRe = "確認删除這個异常項目？", iRe = "這個異常項目正在使用，不可删除", cRe = "這個異常等級正在使用，不可删除", lRe = "异常項目名稱重複", uRe = "不開工直接報工", dRe = "通過此設定限制工單是否可以在未開工的情况下進行報工！", mRe = "當前已開啟不開工直接報工設定，此處衝突，無法開啟！", pRe = "當前已開啟開工卡控設定，此處衝突，無法開啟！", fRe = "請先選擇需要打印的數據", gRe = "選擇打印模版", _Re = "型號規格", $Re = "圖片預覽", hRe = "將文件拖到此處，或", bRe = "點擊上傳", ERe = "請輸入合格的超鏈接", TRe = "上傳數量不能超過5個", NRe = "上傳文件大小必須小於20MB！", yRe = "下載成功", PRe = "自定義欄位id非法", CRe = "單據類型非法", SRe = "自定義欄位必填", DRe = "工序代碼與工序名稱不可重復，重復數據按照首條匯入，後數據覆蓋更新原則處理", IRe = "工序類型：加工工序、檢驗工序、組裝工序、運輸工序，四選一", RRe = "制造類型：自制、外包二選一", vRe = "關鍵工序：可不填寫，系統默認帶入否", MRe = "標準工時：數字類型，正數，輸入數字的整數位不能超過8位，小數位不能超過3位", FRe = "工藝要求和備註說明：最多200個字符", ORe = "針對工序信息的維護，僅需填寫黃色背景欄位即可", kRe = "針對工序及工序資源信息的維護，需要同時填寫橙色背景欄位，一個工序一個資源為1行", xRe = "自定義單選項不存在", wRe = "自定義多選項不存在", ARe = "並行", LRe = "串行", BRe = "切換運行模式後，當前工位正在加工的所有工單將全部自動完工下線，是否確認切換？", WRe = "請選擇數據進行刪除", URe = "請檢查帶*附件表單項是否未上傳附件", qRe = "編號規則名稱不能重複", VRe = "新增打印模板", jRe = "編輯打印模板", GRe = "復制打印模板", zRe = "錯誤產品工藝", QRe = "Excel為空或匯入模板不規範", HRe = "物料詳情", YRe = "選項不能重復", KRe = "編號前綴重複", XRe = "模板名稱", JRe = "工序的採集控制已存在相同維度的設定！", ZRe = "已存在相同生產組織的工序！", eve = "程式調用分析", tve = "程式調用次數", ove = "調用次數", nve = "程式調用次數", rve = "工藝路徑", sve = "物料編號輸入內容不能超過6位", ave = "{str}工序的采集控制維度重復，更新失敗", ive = "待審核", cve = "未通過", lve = "審核", uve = "檔案備份編輯", dve = "檔案備份審核", mve = "請輸入審核說明，限50個字符，含標點符號。", pve = "*註意：審核通過的檔案會添加到“檔案管理”頁面", fve = "通過", gve = "不通過", _ve = "當前生產工單的可綁定數量不足，切換失敗！", $ve = "欄位不可重複", hve = "檔案名稱重復，是否覆蓋現有檔案？", bve = "物料標簽發行", Eve = "標簽發行", Tve = "標簽類型", Nve = "標簽來源對象", yve = "標簽個數", Pve = "標簽最新發行人", Cve = "標簽最新發行時間", Sve = "標簽發行人", Dve = "標簽發行時間", Ive = "流轉標簽號", Rve = "物料標簽", vve = "無類型", Mve = "物料主數據", Fve = "標簽來源單號", Ove = "標簽編號規則", kve = "匯出", xve = "標簽發行來源", wve = "手動新增標簽", Ave = "標簽號", Lve = "每個標簽數量", Bve = "批量發行標簽", Wve = "編號規則名稱", Uve = "編號規則預覽", qve = "批量發行數量", Vve = "生成", jve = "生產工單號", Gve = "已綁定數量", zve = "標簽數量", Qve = "標簽匯入模板", Hve = "模板欄位", Yve = "生產工單號不存在", Kve = "物料編號不存在", Xve = "發行標簽列表", Jve = "銷售訂單號", Zve = "預計開工日區間", eMe = "創建時間區間", tMe = "產品料號", oMe = "規格型號", nMe = "預計完工時間", rMe = "已逾期", sMe = "選擇物料主數據", aMe = "選擇生產工單", iMe = "確認返回？", cMe = "是否確認取消", lMe = "請先選擇要刪除的標簽", uMe = "標簽刪除后將立即生效，是否確認刪除？", dMe = "請選擇標簽發行來源", mMe = "單據編號", pMe = "單據標簽匯入模板", fMe = "物料標簽匯入模板", gMe = "標簽匯入模板", _Me = "請在單據編號欄位填寫對應的單據編號", $Me = "匯入的不同的單據編號將自動拆分匯總", hMe = "請在物料編號欄位填寫對應的物料編號", bMe = "匯入的不同的物料編號將自動拆分匯總", EMe = "標簽號欄位不可重複", TMe = "標簽數量若不填寫，則匯入時默認為1", NMe = "標簽換綁", yMe = "剩餘可綁定數量為", PMe = "剩餘可發行數量不同，請重新輸入", CMe = "標簽換綁不可多選", SMe = "請選擇簽來源對象是“生產工單”或“物料主數據”的數據進行換綁", DMe = "換綁成功", IMe = "未修改生產工單號", RMe = "未修改物料編號", vMe = "頁面中欄位最少不得低於6列", MMe = "最多可凍結4列數據", FMe = "請先選擇需要換綁的數據", OMe = "物料標簽", kMe = "請選擇數據", xMe = "標簽打印", wMe = "尺寸大小", AMe = "開始時間", LMe = "結束時間", BMe = "預計完工時間", WMe = "產品工藝模板", UMe = "庫存設定", qMe = "啟用默認倉庫", VMe = "啟用保質期管理", jMe = "出庫倉庫", GMe = "保質期單位", zMe = "出庫倉位", QMe = "保質期", HMe = "再訂貨點", YMe = "入庫倉庫", KMe = "入庫倉位", XMe = "倉庫選擇", JMe = "倉位選擇", ZMe = "日", eFe = "輸入必須大於0，且無小數，最多10位數", tFe = "輸入必須大於0，且整數位最多10位數，小數位最多6位數", oFe = "倉庫類別", nFe = "倉庫編號", rFe = "倉庫名稱", sFe = "倉庫地址", aFe = "倉庫管理人", iFe = "電話", cFe = "倉庫", lFe = "頁面中欄位最少不得低於6列", uFe = "最多可凍結4列數據", dFe = "默認倉(預設)", mFe = "采購訂單", pFe = "銷售訂單", fFe = "采購管理", gFe = "銷售管理", _Fe = "生產領料單", $Fe = "工時推算", hFe = "排程方式", bFe = "起始站運算", EFe = "完工站運算", TFe = "節拍點運算", NFe = "最小時間區段（分）", yFe = "節拍點", PFe = "前置時間", CFe = "時間單位", SFe = "最小移轉件數", DFe = "上料時間", IFe = "下料時間", RFe = "删除工序，工序下對應的資源清單與工時推算也一併删除，是否確認删除？", vFe = "請輸入0或正整數", MFe = "新增工序資源", FFe = "生產計劃", OFe = "排序調整成功", kFe = "採購未進", xFe = "當前庫存", wFe = "主數據設定", AFe = "計算", LFe = "耗用量", BFe = "安全庫存", WFe = "建議採購量", UFe = "建議採購計算", qFe = "MRP群組管理", VFe = "物料料號/物料名稱", jFe = "庫存模式", GFe = "主供應商", zFe = "物料群組", QFe = "物料料號", HFe = "資料匯入", YFe = "新增群組", KFe = "物料品名", XFe = "物料屬性", JFe = "不能為空", ZFe = "長度超過限制", eOe = "新增成功", tOe = "存在重復物料主數據", oOe = "刪除成功", nOe = "存在重復物料群組", rOe = "匯出資料", sOe = "歷史紀錄", aOe = "添加料號", iOe = "請輸入物料關鍵字", cOe = "引入群組", lOe = "創建日期", uOe = "修改日期", dOe = "群組管理", mOe = "編輯群組", pOe = "您確定移除此筆資料?", fOe = "引入", gOe = "日期", _Oe = "新增失敗", $Oe = "編輯失敗", hOe = "刪除群組字段失敗,該群組已綁定物料！", bOe = "引入成功！", EOe = "未選擇數據", TOe = "引入成功！重復物料已篩除。", NOe = "計算日期", yOe = "查看明細", POe = "計算完成", COe = "頁面存在記錄，請清空數據！", SOe = "未滿足採購計算條件", DOe = "採購量計算成功，計算結果存儲失敗！", IOe = "物料說明", ROe = "物料建立者", vOe = "物料建立時間", MOe = "物料修改時間", FOe = "成品超市", OOe = "尾數庫存", kOe = "BS庫存", xOe = "調節庫存", wOe = "批量滾動庫存", AOe = "批量庫存", LOe = "滾動庫存", BOe = "導入成功！已篩除計算屬性為空的物料數據", WOe = "庫存模式為空！請對該物料進行庫存模式等MRP的設定。", UOe = "計算屬性為空！請對該物料進行庫存模式等MRP的設定。", qOe = "自製件", VOe = "採購件", jOe = "無", GOe = "刪除群組失敗", zOe = "所選群組中無物料主數據！", QOe = "物料群組不存在", HOe = "物料明細", YOe = "規格", KOe = "批量倍數生產", XOe = "最小批量生產", JOe = "相同子項的工序名稱不能重複", ZOe = "樹形査詢", eke = "當前數據未保存，請確認是否返回到清單介面？", tke = "當前數據未保存，是否確認切換？", oke = "確認切換?", nke = "支持按照不同的應用需求設定不同的報工方式", rke = "組裝方式", ske = "組裝綁定", ake = "組裝卡控", ike = "序號標簽報工", cke = "批次標簽報工", lke = "組成標簽報工", uke = "整套組成", dke = "零件組成", mke = "支持按照整套組成產品或者單零件依次組成產品，且只有當報工方式為【組成標簽報工】時，此時的組裝方式設定才能生效", pke = "支持當前工序在組成時，可刷入任意的標簽進行組成，刷入當下即自動完成綁定，且只有當報工方式為【組成標簽報工】時，此時的組裝綁定設定才能生效", fke = "支持在刷入標簽時，決定是否按照BOM進行卡控，且只有當報工方式為【組成標簽報工】時，此時的組裝卡控設定才能生效", gke = "同一個物料只能綁定一個默認工藝範本", _ke = "若範本下綁定多個物料，請用英文狀態下的'，'分隔（提示文字，匯入請删除）", $ke = "檔案關聯", hke = "產品關聯", bke = "為已存在的檔案，是否確認更新?", Eke = "檔案更新提醒", Tke = "取消上傳", Nke = "流轉標籤報工", yke = "是否默認", Pke = "設默認", Cke = "標簽拆/装箱", Ske = "標簽管理", Dke = "標簽發行", Ike = "標簽拆/裝箱", Rke = "標簽拆/裝箱紀錄", vke = "標簽查詢/補打印", Mke = "箱碼標簽", Fke = "標簽查詢及補印", Oke = "系統標簽", kke = "箱碼標簽打印模板", xke = "標簽發行模板", wke = "客戶", Ake = "廠商", Lke = "客戶編號", Bke = "客戶簡稱", Wke = "連絡人", Uke = "聯繫電話", qke = "聯繫地址", Vke = "郵箱", jke = "傳真", Gke = "地區", zke = "詳細地址", Qke = "不合法的信箱地址", Hke = "不合法的手機或分機", Yke = "編號選擇", Kke = "編號名稱", Xke = "請選擇", Jke = "編號預覽", Zke = "請先選擇編號規則", exe = "若不填寫，則保存時自動生成", txe = "客戶編號與客戶名稱不能重複", oxe = "客戶匯入範本", nxe = "廠商名稱", rxe = "廠商編號", sxe = "廠商簡稱", axe = "廠商編號與廠商名稱不能重複", ixe = "導入", cxe = "廠商編匯入範本", lxe = "請勾選需要的數據", uxe = "請先上傳excel表單", dxe = "生成的客戶編碼超出規則的允許範圍", mxe = "生成的廠商編碼超出規則的允許範圍", pxe = "未査詢到對應的客戶編號規則", fxe = "未査詢到對應的廠商編號規則", gxe = {
  language: Ose,
  welcome: kse,
  welcomeInstruction: xse,
  loading: wse,
  confirm: Ase,
  cancel: Lse,
  apiError: Bse,
  productionManage: Wse,
  import: "匯入資料",
  export: "資料匯出",
  submit: Use,
  saleOrder: qse,
  productionPlan: Vse,
  assemblyWorkOrder: jse,
  systemConfiguration: Gse,
  hello: zse,
  user: Qse,
  workOrder: Hse,
  task: Yse,
  workReporting: Kse,
  department: Xse,
  actory: Jse,
  basicData: Zse,
  productDefinition: eae,
  bom: tae,
  unit: oae,
  defectiveItems: nae,
  productionProcesses: rae,
  processRoute: sae,
  productRouteManagement: aae,
  procesManagement: iae,
  homepage: cae,
  logout: lae,
  log: uae,
  perRow: dae,
  items: mae,
  fullName: pae,
  state: fae,
  accountNumber: gae,
  password: _ae,
  query: $ae,
  identity: hae,
  role: bae,
  newUsers: Eae,
  actions: Tae,
  index: Nae,
  mobilePhone: yae,
  departmentName: Pae,
  position: Cae,
  edit: Sae,
  permissionConfiguration: Dae,
  delete: "刪除",
  workShift: Iae,
  roleManagement: Rae,
  roleName: vae,
  add: Mae,
  createStaff: Fae,
  createTime: Oae,
  roleRemark: kae,
  addRole: xae,
  editRole: wae,
  rolePersonSetting: Aae,
  roleInfo: Lae,
  addStaffList: Bae,
  employee: Wae,
  multiple: Uae,
  staffList: qae,
  empNumber: Vae,
  addShift: jae,
  breakTimeTable: Gae,
  shiftMode: zae,
  defaultShift: Qae,
  shiftItemName: Hae,
  shiftItemTime: Yae,
  editAndDelete: Kae,
  nextDay: Xae,
  addBreakTime: Jae,
  editBreakTime: Zae,
  shift: eie,
  timePeriod: tie,
  breakStart: oie,
  breakEnd: nie,
  description: rie,
  required: sie,
  remarkLengthLimit: aie,
  timeInterval: iie,
  type: cie,
  break: "休息",
  editShift: lie,
  selectShift: uie,
  editshiftItemTime: die,
  shiftStartTime: mie,
  shiftEndTime: pie,
  oneShift: fie,
  twoShift: gie,
  threeShift: _ie,
  fourShift: $ie,
  systemSnformation: hie,
  processManagement: bie,
  WorkReportRecords: Eie,
  userManage: Tie,
  userManages: Nie,
  save: yie,
  cancellation: Pie,
  haveSpace: Cie,
  addDepartment: Sie,
  editDepartment: Die,
  isInUse: Iie,
  enable: Rie,
  disable: vie,
  all: Mie,
  finished: Fie,
  unfinished: Oie,
  orderNumber: kie,
  deliveryDate: xie,
  contractNumber: wie,
  customerName: Aie,
  woCount: Lie,
  addSuccess: Bie,
  editSuccess: Wie,
  woNumber: Uie,
  productPartNumber: qie,
  productName: Vie,
  submitError: jie,
  addSyShiftFail: Gie,
  addShiftFail: zie,
  editShiftFail: Qie,
  noDispatch: Hie,
  workStarted: Yie,
  noStart: Kie,
  overdueStart: Xie,
  overdueEnd: Jie,
  workEnded: Zie,
  closed: ece,
  suspendProcess: tce,
  changing: oce,
  handling: nce,
  pauseProcessing: rce,
  craftPath: sce,
  clearAll: ace,
  inputError: ice,
  SNnotEmpty: cce,
  canNotBeEmpty: lce,
  standardParam: uce,
  processFile: dce,
  mainFile: mce,
  subFile: pce,
  fileName: fce,
  fileType: gce,
  customField: _ce,
  product: $ce,
  preview: hce,
  otherFile: bce,
  synchronization: Ece,
  dataPathError: Tce,
  typeNotSupport: Nce,
  productionOrderNumber: yce,
  stationNumber: Pce,
  stringSearch: Cce,
  noData: Sce,
  productionProcess: Dce,
  routeProcessID: Ice,
  equipmentStation: Rce,
  devices: vce,
  search: Mce,
  submitFail: Fce,
  standardTime: Oce,
  sizeBig: kce,
  sizeMedium: xce,
  sizeSmall: wce,
  customerNameDigiwin: Ace,
  orderExpectedDue: Lce,
  requiredThroughput: Bce,
  requiredField: Wce,
  processName: Uce,
  processNumber: qce,
  workOrderSerialNumber: Vce,
  cantBeEarly: jce,
  cantAfEarly: Gce,
  sortSetting: zce,
  ascending: Qce,
  descending: Hce,
  staff: Yce,
  startTime: Kce,
  endTime: Xce,
  total: Jce,
  actualEmp: Zce,
  processThroughput: ele,
  quantityOfGoodProducts: tle,
  quantityOfDefectiveProducts: ole,
  moreInfo: nle,
  adverseCausesRecord: rle,
  badCause: sle,
  badCauseNum: ale,
  myWorkOrder: ile,
  manualReport: cle,
  planDate: lle,
  remainingRequired: ule,
  totalRequired: dle,
  workStart: mle,
  pause: ple,
  workEnd: fle,
  designate: gle,
  jobSpecification: _le,
  errorAlert: $le,
  code: hle,
  nameCause: ble,
  addReasonsDefects: Ele,
  remark: Tle,
  enableNot: Nle,
  action: yle,
  deactivate: Ple,
  confirmDeactivation: Cle,
  noSpaces: Sle,
  onlyEnglishNumbers: Dle,
  no20Characters: Ile,
  no50Characters: Rle,
  typeDuplicated: vle,
  editReasonsDefects: Mle,
  displayDeactivatedItems: Fle,
  modifiedSuccessfully_api: Ole,
  modificationFailed_api: kle,
  loadMore: xle,
  requestError: wle,
  requestSuccess: Ale,
  codeRepeat: Lle,
  pleaseSelect: Ble,
  startDateInterval: Wle,
  closeCamera: Ule,
  excelExport: qle,
  columnConfiguration: Vle,
  goodProducts: jle,
  defectivesNum: Gle,
  cycleStartTime: zle,
  cycleEndTime: Qle,
  noDateRangeSelected: Hle,
  number: Yle,
  processOrderNumber: Kle,
  exceptStartDateInterval: Xle,
  cantLessZero: Jle,
  goodProductTotalCount: Zle,
  badProductTotalCount: eue,
  needClickPlus: tue,
  selectBadCase: oue,
  inputBadProductCount: nue,
  selectDepartment: rue,
  selectPerson: sue,
  automatically: aue,
  maintain: iue,
  numerical: cue,
  fullNumber: lue,
  information: uue,
  specifications: due,
  failed: mue,
  containing: pue,
  processEmpty: fue,
  startSuccess: gue,
  finishSuccess: _ue,
  pauseSuccess: $ue,
  designSuccess: hue,
  circulation: bue,
  progress: Eue,
  createWorkOrder: Tue,
  expectEmp: Nue,
  requiredNotZero: yue,
  assignPersonnel: Pue,
  assignmentFailed: Cue,
  pleaseCause: Sue,
  reportSuccess: Due,
  reportFail: Iue,
  negative: Rue,
  totalReportCount: vue,
  tooLess: Mue,
  toMoreThenZero: Fue,
  operator: Oue,
  workOrderStatus: kue,
  advancedSearch: xue,
  more: wue,
  print: Aue,
  newPlan: Lue,
  dispatchWorkOrders: Bue,
  viewProgress: Wue,
  underExecution: Uue,
  editSchedule: que,
  deletedWorkOrder: Vue,
  dataImport: jue,
  exportTemplate: Gue,
  excelImport: zue,
  duplicateName: Que,
  importTheTemplate: Hue,
  importFail: Yue,
  fileTypeErrorAndUploadXlsxOrXls: Kue,
  excelImportNoData: Xue,
  excelSyntecTemplateError: Jue,
  importDataCheck: Zue,
  totalNumber: ede,
  success: tde,
  fail: ode,
  exportResults: nde,
  theFollowing: rde,
  payAttTo: sde,
  failureReason: ade,
  checkResult: ide,
  InsItemIsHas: cde,
  emptyStr: lde,
  do: "為",
  notEN: ude,
  lengthExceeds: dde,
  notSpe: mde,
  repeat: pde,
  inputIsCorrectButRequestFailed: fde,
  succImportedAll: gde,
  previewSubmit: _de,
  requestResults: $de,
  transactions500: hde,
  numberEmpty: bde,
  numberMaximum50: Ede,
  productEmpty: Tde,
  processDoesNotExist: Nde,
  processPathDoesNotExist: yde,
  partNumberDoesNotExist: Pde,
  requiredNumber: Cde,
  workOrderNumber: Sde,
  jobNumberDoesNotExist: Dde,
  operationSubWorkOrder: Ide,
  dispatchSuccessful: Rde,
  dispatchFailed: vde,
  workOrderDelivery: Mde,
  beenDispatched: Fde,
  planDevelopmentReport: Ode,
  successfullyImported: kde,
  productManagement: xde,
  enterProductPartNumber: wde,
  enterProductName: Ade,
  productType: Lde,
  addProducts: Bde,
  importExcel: Wde,
  excelTemplate: Ude,
  productTypeManagement: qde,
  deactivated: Vde,
  spec: jde,
  unity: Gde,
  productProperty: zde,
  productStatus: Qde,
  supplierName: Hde,
  illustrate: Yde,
  delProductConfirm: Kde,
  delProduct: Xde,
  productImportTemplate: Jde,
  selfMadePart: Zde,
  purchasePart: eme,
  notHave: tme,
  pleaseEnter: ome,
  cannotBeEmpty: nme,
  cannotExceed20: rme,
  cannotExceed50: sme,
  cannotExceed80: ame,
  cannotExceed100: ime,
  cannotExceed200: cme,
  successfullyEdited: lme,
  editingFailed: ume,
  addingFailedProductDup: dme,
  editProduct: mme,
  endProduct: pme,
  semiFinishedProduct: fme,
  rawMaterial: gme,
  cuttingTool: _me,
  semiFinishedMaterial: $me,
  moldTool: hme,
  mold: bme,
  productPropertyError: Eme,
  saveSuccess: Tme,
  saveFail: Nme,
  notExcel: yme,
  emptyExcel: Pme,
  headerError: Cme,
  productTypeList: Sme,
  defaultCannotDel: Dme,
  typeName: Ime,
  dataDuplication: Rme,
  delProductTypeConfirm: vme,
  productTypeInUse: Mme,
  delSuccess: Fme,
  delFail: Ome,
  productImportNum: kme,
  productImportName: xme,
  productImportSpec: wme,
  productImportUnit: Ame,
  productImportType: Lme,
  productImportPro: Bme,
  productImportA: Wme,
  productImportD: Ume,
  importSuccess: qme,
  importProductFailRes: Vme,
  addProcess: jme,
  selfControl: Gme,
  outsource: zme,
  delReminder: Qme,
  processType: Hme,
  manufacturingType: Yme,
  processingProcess: Kme,
  inspectionProcess: Xme,
  assemblyProcess: Jme,
  transportationProcess: Zme,
  confirmDeleProcess: epe,
  thisProcessDele: tpe,
  deleFailed: ope,
  processImportTemplate: npe,
  processCodeNot: rpe,
  saveFailed: spe,
  requiredItemsNotEmpty: ape,
  procCodeFormatError: ipe,
  procNameFormatError: cpe,
  procTypeFormatError: lpe,
  manufTypeFormatError: upe,
  importSuccessful: dpe,
  nonExcelFiles: mpe,
  excelEmpty: ppe,
  inMeterHeader: fpe,
  enter: gpe,
  processRouteName: _pe,
  addProcessRoute: $pe,
  editProcessRoute: hpe,
  isDefaultRoute: bpe,
  processCount: Epe,
  yes: Tpe,
  no: Npe,
  delConfirmPR: ype,
  processRouteTemplate: Ppe,
  prNamehaveExit: Cpe,
  productNumCannotNull: Spe,
  processRouteCannotNull: Dpe,
  processRouteW: Ipe,
  productNumNotExist: Rpe,
  processCannotNull: vpe,
  processNotExist: Mpe,
  importFailPR: Fpe,
  isDefaultRoutes: Ope,
  saveFields: kpe,
  addMoreProcess: xpe,
  clearProcess: wpe,
  addProcessRouteMsg: Ape,
  choosePlm: Lpe,
  processSequence: Bpe,
  plmSetting: Wpe,
  sort: Upe,
  selectProcess: qpe,
  dataDup: Vpe,
  errorProcessNumName: jpe,
  delProcessRoute: Gpe,
  onlyEnNum: zpe,
  dataRedundancy: Qpe,
  editingProc: Hpe,
  uploads: Ype,
  deleFiles: Kpe,
  fileSize: Xpe,
  uploader: Jpe,
  confDeleFile: Zpe,
  drawing: efe,
  geneSpecif: tfe,
  inspecSpecif: ofe,
  toolSpecif: nfe,
  procProgram: rfe,
  material: sfe,
  other: afe,
  selectProfile: ife,
  uploadTime: cfe,
  uploading: lfe,
  uploadSuccess: ufe,
  uploadFailed: dfe,
  duplicateFile: mfe,
  uploadStatus: pfe,
  procCorrel: ffe,
  procCorrel2: gfe,
  editProcCorrel: _fe,
  theFollo: $fe,
  ordersFailed: hfe,
  MESManagement: bfe,
  fileManagement: Efe,
  failedContentExport: Tfe,
  materialsPerPage: Nfe,
  beenUploaded: yfe,
  contentFirst: Pfe,
  noHttps: Cfe,
  numberIsEmpty: Sfe,
  workOrderIsEmptyOr0: Dfe,
  workOrderIsEmptysOr0: Ife,
  workOrderIsEmpty0: Rfe,
  workOrderIsEmptys0: vfe,
  pathIsEmpty: Mfe,
  productnumberIsEmpty: Ffe,
  processInformation: Ofe,
  inspect: kfe,
  inspectRow: xfe,
  workOrderNumerical: wfe,
  processesNumerical: Afe,
  empty: Lfe,
  zhEnNum: Bfe,
  typeIncorrect: Wfe,
  sizeExceeds10MB: Ufe,
  strLengthLimit20: qfe,
  strLengthLimit50: Vfe,
  strLengthLimit15: jfe,
  formCategory: Gfe,
  formName: zfe,
  formNumber: Qfe,
  customFieldQueryFailed: Hfe,
  additionalForms: Yfe,
  fillIn: Kfe,
  fileNoHasEmpty: Xfe,
  mustNumber: Jfe,
  numberOfJobApplications: Zfe,
  clickEdit: ege,
  aProdNumNotIs0: tge,
  numIs0IsDel: oge,
  timeRulesSSP: nge,
  timeRulesSEP: rge,
  timeRulesSAC: sge,
  timeRulesWS: age,
  timeRulesWEP: ige,
  timeRulesWAC: cge,
  timeRulesWSP: lge,
  timeRulesWEAC: uge,
  timeRulesWES: dge,
  timeRulesEEP: mge,
  timeRulesESP: pge,
  timeRulesES: fge,
  modifyWorkReportRecords: gge,
  modifyWorkReportRecord: _ge,
  previousProcesses: $ge,
  workReportSetting: hge,
  restrictionSetting: bge,
  basicSettings: Ege,
  noEquipment: Tge,
  addNoEquipment: Nge,
  getDeviceInfoFailed: yge,
  topPriority: Pge,
  priority: Cge,
  secondary: Sge,
  leastImportant: Dge,
  normal: Ige,
  importantSort: Rge,
  remind: vge,
  editTime: Mge,
  editPersonnel: Fge,
  editProject: Oge,
  editContent: kge,
  originalContent: xge,
  productionTime: wge,
  assignSaveFailed: Age,
  startedConstruction: Lge,
  completed: Bge,
  completeds: Wge,
  notStarted: Uge,
  paused: qge,
  nonCommencement: Vge,
  nonProcessing: jge,
  enterTheCorrectTime: Gge,
  formFillingRecord: zge,
  filledBy: Qge,
  fillTime: Hge,
  customizeFormSettings: Yge,
  formSettings: Kge,
  associatedSuccess: Xge,
  selectPartNumber: Jge,
  PLM_DRAWING_IMG: Zge,
  PLM_STANDARD_RULE: e_e,
  PLM_QUALITY_CONTROL_RULE: t_e,
  PLM_CUTTING_TOOLS_RULE: o_e,
  PLM_NC_PROGRAM: n_e,
  PLM_PART_DATA: r_e,
  PLM_OTHERS: s_e,
  downloadFile: a_e,
  currentAssignedPersonnel: i_e,
  hasBeenAssigned: c_e,
  workRequiredThroughput: l_e,
  reportFailForCount: u_e,
  view: d_e,
  negatives: m_e,
  requireds: p_e,
  processDeployment: f_e,
  dateRange: g_e,
  dateRanges: __e,
  fileDownload: $_e,
  productSpec: h_e,
  reportForms: b_e,
  reportingForWork: E_e,
  statisticalDimension: T_e,
  productSpecifications: N_e,
  disassemble: y_e,
  reviewStatus: P_e,
  reviewer: C_e,
  reviewTimeRange: S_e,
  reviewTime: D_e,
  approved: I_e,
  recordRemark: R_e,
  audited: v_e,
  unaudited: M_e,
  pendingReviewRecords: F_e,
  reviewNotice: O_e,
  openReview: k_e,
  closeReview: x_e,
  reportProcessSetting: w_e,
  reportReview: A_e,
  reportReviewTip: L_e,
  closeReviewNote: B_e,
  passReview: W_e,
  cancelReview: U_e,
  actualRecordEmp: q_e,
  reviewSuccess: V_e,
  rejectRate: j_e,
  poorProportion: G_e,
  proportion: z_e,
  negativeStatistics: Q_e,
  getReviewStatusFail: H_e,
  customerForm: Y_e,
  previewFile: K_e,
  actualRepWorkEmp: X_e,
  dragToSort: J_e,
  confirmCompletion: Z_e,
  currentCompletion: e$e,
  compulsoryCompletion: t$e,
  currConfirmCompletion: o$e,
  afterThisReport: n$e,
  currentIs0: r$e,
  batchPrint: s$e,
  selectPrintTemplate: a$e,
  orderQrcode: i$e,
  productionWorkOrder: c$e,
  batchSize: l$e,
  processList: u$e,
  exportOrderPreview: d$e,
  pleaseSelectOrder: m$e,
  processQRCode: p$e,
  getSubOrderInfoFail: f$e,
  getOrderSerialNumberInfoFail: g$e,
  getOrderAllSerialNumberFail: _$e,
  processOrderNum: $$e,
  withoutSpacingRules: h$e,
  countFrontRearProcessControlInfo: b$e,
  countKeyProcessControlInfo: E$e,
  statusFrontRearProcessControlInfo: T$e,
  statusKeyProcessControlInfo: N$e,
  countControl: y$e,
  statusControl: P$e,
  frontRearControl: C$e,
  keyProcessControl: S$e,
  reportFailed: D$e,
  WorkReportOne: I$e,
  WorkReportTwo: R$e,
  startFailed: v$e,
  StartOne: M$e,
  StartTwo: F$e,
  criticalProcess: O$e,
  criticalProcessError: k$e,
  keyProcesses: x$e,
  setting: w$e,
  columnSetting: A$e,
  returnToDefault: L$e,
  productionOrderLevel: B$e,
  processOrderLevel: W$e,
  processSourceLevel: U$e,
  columnLimit18: q$e,
  columnLimit7: V$e,
  setSuccessfully: j$e,
  columnLimit2: G$e,
  orderDispatchToReporting: z$e,
  orderSharing: Q$e,
  sharedSelectOrder: H$e,
  errorDifferentOrders: Y$e,
  orderSharingQR: K$e,
  download: X$e,
  orderProgress: J$e,
  orderTracking: Z$e,
  no250Characters: ehe,
  processNotes: the,
  lastUpTime: ohe,
  processRemark: nhe,
  departmentPersonnel: rhe,
  deactivateds: she,
  plannedCompleteDate: ahe,
  planExpectedDate: ihe,
  turnOffScanning: che,
  deviceGroup: lhe,
  device: uhe,
  stopUse: dhe,
  noGroup: mhe,
  salaryFailed: phe,
  openRepporting: fhe,
  reportDirectly: ghe,
  open: _he,
  close: $he,
  reportNotice: hhe,
  processOrderStatus: bhe,
  reportTimeInterval: Ehe,
  completeTimeInterval: The,
  showMyOrder: Nhe,
  showMyRecords: yhe,
  cycleEndTimeInterval: Phe,
  yearRange: Che,
  reviewWarning: She,
  agentReportingFunction: Dhe,
  workOrderCustomSetting: Ihe,
  workReportCustomSetting: Rhe,
  addCustomField: vhe,
  editCustomField: Mhe,
  showDisabledField: Fhe,
  customSettingNotice: Ohe,
  batchAction: khe,
  cancelBatchAction: xhe,
  batchEnable: whe,
  batchDisabled: Ahe,
  dragSort: Lhe,
  fieldName: Bhe,
  fieldType: Whe,
  itemIndex: Uhe,
  fieldProperty: qhe,
  regardText: Vhe,
  regardTextPlaceholder: jhe,
  textType: Ghe,
  numberType: zhe,
  dateType: Qhe,
  copy: Hhe,
  copyFun: Yhe,
  copyAddProcessPath: Khe,
  presetPathModified: Xhe,
  processUnderPath: Jhe,
  workOrderImportTemplate: Zhe,
  workOrderProcessImportTemplate: ebe,
  fillingOutExcelTemplates: tbe,
  customersSameOrderDate: obe,
  workOrderEnteredGenerated: nbe,
  importantSorting: rbe,
  processPathName: sbe,
  processPathFieldNumber: abe,
  executorsJobNumbers: ibe,
  severalProcessesFewLines: cbe,
  fillingInstructions: lbe,
  severalProcessToProductFewLines: ube,
  productSetFirstRoute: dbe,
  systemSetOrder: mbe,
  selectImportTemplate: pbe,
  onlyImportWork: fbe,
  workOrdersProcessDetails: gbe,
  planWorkOrderImportTemplate: _be,
  planWorkOrderProcessImportTemplate: $be,
  importantSortIsEmpty: hbe,
  fileTypeErrorAndUploadXlsx: bbe,
  repeatedOperations: Ebe,
  containsFailed: Tbe,
  customizationProcessPath: Nbe,
  jumpToThe: ybe,
  page: Pbe,
  addWorkOrder: Cbe,
  editWorkOrder: Sbe,
  buildWorkOrder: Dbe,
  baseField: Ibe,
  selectCustomField: Rbe,
  processedGoodProductsNum: vbe,
  processedDefectiveProductsNum: Mbe,
  deviceWorkNum: Fbe,
  basicWorkReportFieldFilling: Obe,
  customWorkReportFieldFilling: kbe,
  customFormFilling: xbe,
  basicFieldModification: wbe,
  customFieldModification: Abe,
  customFieldReocrd: Lbe,
  customFieldName: Bbe,
  customFieldValue: Wbe,
  insufficientAvailableInventoryTip: Ube,
  reportNumSetting: qbe,
  autoCompleteSetting: Vbe,
  defaultShow: jbe,
  defaultShowThroughput: Gbe,
  cantOpenReview: zbe,
  cantOpenAutoComplete: Qbe,
  dataCollection: Hbe,
  getDataRequired: Ybe,
  onlyNetEquip: Kbe,
  outserviceDevice: Xbe,
  eightDigits: Jbe,
  pathProcesslimitation: Zbe,
  auditFail: eEe,
  consumptionAmount: tEe,
  procurementNotProgress: oEe,
  stockModel: nEe,
  finishedProductMarket: rEe,
  patchInventory: sEe,
  bsInventory: aEe,
  adjustedInventory: iEe,
  batchRollingInventory: cEe,
  batchInventory: lEe,
  rollingInventory: uEe,
  mrpSetting: dEe,
  replenishment: mEe,
  turnoverDays: pEe,
  adjustMagnification: fEe,
  minimumOrderQuantity: gEe,
  minimumPackQuantity: _Ee,
  reorderPoint: $Ee,
  safetyStock: hEe,
  inventoryReplenishmentAmount: bEe,
  deliveryDay: EEe,
  valueNotBeNegativeAndZero: TEe,
  day: NEe,
  valueNotBeFloat: yEe,
  productData: PEe,
  valueNotBeNegative: CEe,
  MRPSettingRequired: SEe,
  hour: DEe,
  minute: IEe,
  second: REe,
  workTimeUnit: vEe,
  technologicalRequirements: MEe,
  intMoreThan8: FEe,
  floatMoreThan3: OEe,
  wrongImportTimeUnit: kEe,
  standardTimeMustPositive: xEe,
  workOrderRequirementsNumber: wEe,
  processRequirementsNumber: AEe,
  productionReport: LEe,
  processRequires: BEe,
  expectedProcessingEquipment: WEe,
  change: UEe,
  changeItem: qEe,
  changeMark: VEe,
  startAdjustMachine: jEe,
  changeStatusSuccess: GEe,
  changeStatusFail: zEe,
  changeError: QEe,
  SystemError_api: HEe,
  adjustmentEquip: YEe,
  resourceAssign: KEe,
  personnelAssign: XEe,
  deviceAssign: JEe,
  currentAssignedDevice: ZEe,
  selectGroup: eTe,
  selectDevice: tTe,
  manufactureSettings: oTe,
  reportWorkQRcode: nTe,
  personnelWorkLog: rTe,
  settingPage: sTe,
  settingItem: aTe,
  reset: iTe,
  generateQrcode: cTe,
  downloadQrcode: lTe,
  settingQrcodeSize: uTe,
  settingQrcodeFirst: dTe,
  qrcode: mTe,
  copyQrcodeURL: pTe,
  sizeLimit: fTe,
  workProject: gTe,
  adjustmentProject: _Te,
  adjustmentPersonnel: $Te,
  adjustmentTimeInterval: hTe,
  adjustmentWaringOne: bTe,
  adjustmentWaringTwo: ETe,
  adjustmentStartTime: TTe,
  adjustmentEndTime: NTe,
  adjustmentDuration: yTe,
  production: PTe,
  prodWorkOrder: CTe,
  speedOfProgress: STe,
  defectiveRate: DTe,
  actualStartDate: ITe,
  actualCompletionDate: RTe,
  selectEquip: vTe,
  selectedItems: MTe,
  productFile: FTe,
  updatePerson: OTe,
  updateTime: kTe,
  templatename: xTe,
  templatenameSave: wTe,
  abnormalProcess: ATe,
  templatenameRepeat: LTe,
  newTemplate: BTe,
  editTemplate: WTe,
  selected: UTe,
  term: qTe,
  templatEmpty: VTe,
  templatError: jTe,
  importProcessTemplate: GTe,
  processTemplate: zTe,
  columnConfigurationFail: QTe,
  administration: HTe,
  keepOne: YTe,
  fileMassDelete: KTe,
  dataError: XTe,
  fileNotSelected: JTe,
  addCustomColumn: ZTe,
  showDisableColumn: eNe,
  upOrder: tNe,
  downOrder: oNe,
  reuse: nNe,
  orderFail: rNe,
  stopCustomRemind: sNe,
  itemOrder: aNe,
  customAttributeName: iNe,
  displayType: cNe,
  optionsNumber: lNe,
  customColClass: uNe,
  customSelectCol: dNe,
  textField: mNe,
  selectField: pNe,
  hyperLink: fNe,
  editCustomColumn: gNe,
  dropOptionSetting: _Ne,
  dropOptionIsRequired: $Ne,
  someColumnRequired: hNe,
  customLimit: bNe,
  colNoSpecialCharacters: ENe,
  addCustomColumnOption: TNe,
  saveBasicCol: NNe,
  confirmToDeleteOption: yNe,
  machineGroup: PNe,
  productRouteVersion: CNe,
  fileTypeName: SNe,
  defaultFileTypeNoEditAndDelete: DNe,
  getFileTypeFail: INe,
  fileTypeIsUsedCannotDelete: RNe,
  machineAdjustmentProject: vNe,
  addMAjroject: MNe,
  modifyMAjroject: FNe,
  machineAdjustmentInstructions: ONe,
  writeBackWorkPiecesNum: kNe,
  confirmToDelete: xNe,
  strLengthLimit200: wNe,
  duplicateMAjroject: ANe,
  fileArchiveManagement: LNe,
  documentCustomField: BNe,
  documentCustomField2: WNe,
  materialCustomization: UNe,
  processCustomization: qNe,
  customizationOfProcessRoute: VNe,
  customFileType: jNe,
  workOrderCustomization: GNe,
  customizedJobReporting: zNe,
  customizedReasonsForDefects: QNe,
  customTuning: HNe,
  templateIssue: YNe,
  inspectedQuantity: KNe,
  inspectionContent: XNe,
  pathProcessOrderLimitation: JNe,
  cancelDeactivation: ZNe,
  createBySelf: eye,
  purchasedParts: tye,
  none: oye,
  finishedMaterial: nye,
  basicField: rye,
  materialType: sye,
  materialDiffType: aye,
  materialProperties: iye,
  materialStatus: cye,
  mainSupplierName: lye,
  batchNumberRule: uye,
  imageImport: dye,
  queryCustomFailed: mye,
  batchQueryFailed: pye,
  tenMbLimit: fye,
  imgFormatError: gye,
  requiredNotEmpty: _ye,
  materialNameNoSpace: $ye,
  continueAddInfo: hye,
  addMaterial: bye,
  editMaterial: Eye,
  importPartNumCount: Tye,
  confirmImport: Nye,
  rowNum: yye,
  reason: Pye,
  colName: Cye,
  stringEmpty: Sye,
  stringLimit: Dye,
  inputBeNumber: Iye,
  colFormatError: Rye,
  stringIncludeSpace: vye,
  fileSizeLimit5MB: Mye,
  excelTemplateError: Fye,
  materialTypeManage: Oye,
  materialNoImage: kye,
  productDataExcel: xye,
  materialExmple: wye,
  selectData: Aye,
  pleaseSelectMater: Lye,
  materialTypeList: Bye,
  obtainMaterialTypeFail: Wye,
  deleteConfirm: Uye,
  salaryConfiguration: qye,
  pricingMethod: Vye,
  reckonByTime: jye,
  reckonByPiece: Gye,
  creator: zye,
  creationTime: Qye,
  updatedBy: Hye,
  goodProductPrice: Yye,
  defectiveProductsPrice: Kye,
  timePrice: Xye,
  sizeCannotExceed10MB: Jye,
  sizeCannotExceed5MB: Zye,
  importTemplate: ePe,
  configDataExist: tPe,
  illegalMaterials: oPe,
  illegalProcess: nPe,
  insertFailed: rPe,
  deleteMasterDataFailed: sPe,
  illegalPricingMethod: aPe,
  columnConfigurationError: iPe,
  deleteConfiguration: cPe,
  confirmDeleteConfiguration: lPe,
  addSalaryConfiguration: uPe,
  editSalaryConfiguration: dPe,
  salaryConfigImportTemplate: mPe,
  to: pPe,
  startDate: fPe,
  endDate: gPe,
  pricingMethodValidate: _Pe,
  productAndProcessDuplicate: $Pe,
  requiredNumberRules: hPe,
  parentMaterialNumber: bPe,
  parentMaterialName: EPe,
  bomVersion: TPe,
  childMaterialNumber: NPe,
  childMaterialName: yPe,
  unitUsage: PPe,
  bomExmple: CPe,
  bomDataExcel: SPe,
  bomModifyRecord: DPe,
  bomHistory: IPe,
  editBom: RPe,
  addBom: vPe,
  successfullyDeleted: MPe,
  modiDetail: FPe,
  beforeModi: OPe,
  afterModi: kPe,
  parentInfo: xPe,
  childInfo: wPe,
  bomAddChild: APe,
  bomIsUsingInPdm: LPe,
  warning: BPe,
  childMoreThanOneHundred: WPe,
  atLeastOneMaterial: UPe,
  uploadExcelFile: qPe,
  dragFileAndUploadFile: VPe,
  excelImportLengthMaxIsOneThousand: jPe,
  customerFormSetting: GPe,
  formStatus: zPe,
  addForm: QPe,
  editForm: HPe,
  digit: YPe,
  annex: KPe,
  radio: XPe,
  checkBox: JPe,
  formBasicSettings: ZPe,
  formDescription: eCe,
  formContentDesign: tCe,
  addUpTo50Fields: oCe,
  operate: nCe,
  field: rCe,
  fieldProperties: sCe,
  guiding: aCe,
  promptDescription: iCe,
  optionalRange: cCe,
  addOptionalOptions: lCe,
  previewEnd: uCe,
  optionRepetition: dCe,
  createCustomFields: mCe,
  editCustomFields: pCe,
  customFormQuery: fCe,
  batchExport: gCe,
  exp: _Ce,
  customFieldValues: $Ce,
  customFieldNumber: hCe,
  customFieldType: bCe,
  isMandatory: ECe,
  enableOrNot: TCe,
  addaNewField: NCe,
  time: yCe,
  duplicateOptions: PCe,
  pleaseAddField: CCe,
  alreadyExits: SCe,
  confirmDelete: DCe,
  alreadyBound: ICe,
  fieldNumber: RCe,
  submitSuccess: vCe,
  corrects: MCe,
  denys: FCe,
  cfs_formDetails: OCe,
  BOMReminder: kCe,
  please: xCe,
  batchShutdown: wCe,
  batchUpdata: ACe,
  productionOrgin: LCe,
  moreProcessEdit: BCe,
  moreProductEdit: WCe,
  organizationName: UCe,
  organizationCode: qCe,
  organizationSetting: VCe,
  addOrganization: jCe,
  editOrganization: GCe,
  shrinkage: zCe,
  level: QCe,
  lastLevelMark: HCe,
  productionLineMark: YCe,
  parentOrganization: KCe,
  deleteOrganizationWarning: XCe,
  selectWarning: JCe,
  stationCode: ZCe,
  stationName: eSe,
  productLine: tSe,
  productDevice: oSe,
  operationMode: nSe,
  investmentMark: rSe,
  yieldMark: sSe,
  deleteStationWarning: aSe,
  numberName: iSe,
  numberPreview: cSe,
  targetForm: lSe,
  numberPrefix: uSe,
  serialNumberLength: dSe,
  conditionBox: mSe,
  conditionValue: pSe,
  startCode: fSe,
  endCode: gSe,
  illegalEmpty: _Se,
  intervalSetting: $Se,
  numberingRules: hSe,
  productionProgramme: bSe,
  circulationLabel: ESe,
  relayWords: TSe,
  productNumber: NSe,
  customCode: ySe,
  partNumBefore: PSe,
  partNumAfter: CSe,
  year: SSe,
  month: DSe,
  yearMonth: ISe,
  yearMonthDay: RSe,
  integerWithin10: vSe,
  delRulesComfirm: MSe,
  repeatedRules: FSe,
  serialNumberLengthLimit: OSe,
  numberInterval: kSe,
  serialNumberReport: xSe,
  addProcessRow: wSe,
  addProcessParams: ASe,
  ExcelImport: LSe,
  ProcessSocurceList: BSe,
  excelFileType: WSe,
  clickOrDragToImport: USe,
  preSource: qSe,
  sourceType: VSe,
  source: jSe,
  sourceName: GSe,
  processDelTooltip: zSe,
  allRecordsNum: QSe,
  selectedRecordsNum: HSe,
  classes: YSe,
  bacthUpdataContent: KSe,
  numericValueGreaterThanZero: XSe,
  printTemplateClassification: JSe,
  confirmCancel: ZSe,
  cancelTip: e1e,
  only20Data: t1e,
  excelErrorProcess: o1e,
  excelI18nDiff: n1e,
  ProcessList: r1e,
  productBomList: s1e,
  valueNoExist: a1e,
  exportErrorData: i1e,
  nothingImport: c1e,
  shrink: l1e,
  expandOpen: u1e,
  currentCount: d1e,
  productList: m1e,
  productionManagement: p1e,
  productionOrder: f1e,
  factoryModeling: g1e,
  technologyManagement: _1e,
  productionWorkstation: $1e,
  systemSettings: h1e,
  equipmentSettings: b1e,
  staffManagement: E1e,
  lowestLevelNode: T1e,
  templateClassification: N1e,
  templateName: y1e,
  templatesSystem: P1e,
  default: "默認",
  workstationQR: C1e,
  deviceQR: S1e,
  personnelQR: D1e,
  templatesSystemDeleted: I1e,
  deleteSelectedData: R1e,
  templateNameDuplication: v1e,
  productDelTooltip: M1e,
  BacthProductDelTooltip: F1e,
  ProcessHierarchy: O1e,
  addPosition: k1e,
  editPosition: x1e,
  copyPosition: w1e,
  materialCategory: A1e,
  categoryName: L1e,
  categoryNumber: B1e,
  categoryCited: W1e,
  selectCategoryCited: U1e,
  parentCategory: q1e,
  materialCategoryTemplate: V1e,
  forEmpty: j1e,
  categoryNameRestrictions: G1e,
  parentCategoryNotExist: z1e,
  levelLimitation: Q1e,
  modifyFields: H1e,
  updateSuccess: Y1e,
  updateError: K1e,
  chooseFinalCategory: X1e,
  filesType: J1e,
  mapping: Z1e,
  materialManagement: e2e,
  listOfDocuments: t2e,
  notRequired: o2e,
  dateRangeArea: n2e,
  radioButton: r2e,
  checkBoxButton: s2e,
  checkDataEnabled: a2e,
  checkDataDeactivated: i2e,
  eachCustomFieldsEnabled80: c2e,
  fieldNamesCannotDuplicated: l2e,
  selectRouteTooltip: u2e,
  pleaseWriteTrueOrFalse: d2e,
  errorOrganizationCode: m2e,
  errorOrganizationName: p2e,
  errorOrganizationRemark: f2e,
  repeatOrganizationName: g2e,
  organizationTempNotice: _2e,
  numberOfJobApplicationsCard: $2e,
  defaultWorkReporting: h2e,
  percentage: b2e,
  workReportingMethod: E2e,
  reportingStaff: T2e,
  adjustment: N2e,
  numberOfJobApplicationsTip: y2e,
  percentageTip: P2e,
  defaultWorkReportingTip: C2e,
  workReportingMethodTip: S2e,
  adjustmentTip: D2e,
  workStartCard: I2e,
  workStartCardTip: R2e,
  workReportingCard: v2e,
  workReportingCardTip: M2e,
  workStartStaffNumberCard: F2e,
  workStartStaffNumberCardTip: O2e,
  reportingStaffTip: k2e,
  sourceProcess: x2e,
  targrtProcess: w2e,
  processParamsCopy: A2e,
  totalNumberOfJobApplications: L2e,
  numberOfReportedGoodRroducts: B2e,
  positiveInteger: W2e,
  productCollect: U2e,
  dimension: q2e,
  parameter: V2e,
  remainingDemandQuantity: j2e,
  LastReportedCount: G2e,
  transferCardReporting: z2e,
  defaultToEmpty: Q2e,
  defaultLogin: H2e,
  defaultLastTime: Y2e,
  notAdjustment: K2e,
  notAdjustmentWithSameProduct: X2e,
  needAdjustment: J2e,
  notControl: Z2e,
  startControlType1: eDe,
  startControlType2: tDe,
  totalNotExceedPrevious: oDe,
  goodProductsNumberNotExceedPrevious: nDe,
  totalNotExceedPreviousKeyProcess: rDe,
  goodProductsNumberNotExceedPreviousKeyProcess: sDe,
  singlePerson: aDe,
  multiplePeople: iDe,
  addData: cDe,
  abnormalSetting: lDe,
  abnormalProjectSetting: uDe,
  abnormalRuleSetting: dDe,
  abnormalCustomSetting: mDe,
  electronicSafetyLamp: pDe,
  productionTimeMonitoring: fDe,
  exceptionType: gDe,
  monitoringType: _De,
  groupName: $De,
  processingTime: hDe,
  cpk: bDe,
  processingTimeAbnormal: EDe,
  standardTimeAbnormal: TDe,
  mastNumber: NDe,
  mastRNumber: yDe,
  mastCNumber: PDe,
  illegalData: CDe,
  mastSNumber: SDe,
  monitoringIndex: DDe,
  thereIsNoEquipment: IDe,
  noMachine: RDe,
  newconfirmation: vDe,
  cover: MDe,
  modifySuccess: FDe,
  modifyFailure: ODe,
  normProcessText: kDe,
  normStandardText: xDe,
  normCpkText: wDe,
  addMonitoringIndex: ADe,
  modifyMonitoringIndex: LDe,
  minutes: BDe,
  outOfRange: WDe,
  monitoringRange: UDe,
  productInformation: qDe,
  resourceName: VDe,
  reminderMethod: jDe,
  mail: GDe,
  largeScreensignage: zDe,
  notifyingPersonnel: QDe,
  exceptionLevel: HDe,
  exceptionLevelColorRepeat: YDe,
  abnormalColorIdentification: KDe,
  exceptionLevelConfiguration: XDe,
  addExceptionLevel: JDe,
  exceptionRuleName: ZDe,
  exceptionRuleAdd: eIe,
  exceptionRuleEdit: tIe,
  exceptionProject: oIe,
  exceptionProjectName: nIe,
  levelConfiguration: rIe,
  addExceptionProject: sIe,
  confirmDeleteExceptionLevel: aIe,
  addExceptionRule: iIe,
  associatedProjects: cIe,
  delExceptionRuleWarning: lIe,
  associatedExceptionProjects: uIe,
  editExceptionRule: dIe,
  exceptionRule: mIe,
  confirmArrival: pIe,
  exceptionHandling: fIe,
  verificationReview: gIe,
  confirmArrivalTip: _Ie,
  closeException: $Ie,
  verificationReviewTip: hIe,
  sacn: bIe,
  exceptionHandler: EIe,
  reviewUser: TIe,
  initiatorReview: NIe,
  configureAuditUsers: yIe,
  abDepartment: PIe,
  abuser: CIe,
  messageNotification: SIe,
  notificationGrading: DIe,
  notificationGradingTip: IIe,
  repeatedReminder: RIe,
  notifyPeople: vIe,
  numberOfTimes: MIe,
  times: FIe,
  interval: OIe,
  addRating: kIe,
  notificationMethod: xIe,
  weChat: wIe,
  textMessage: AIe,
  dingTalk: LIe,
  handle: BIe,
  detail: WIe,
  station: UIe,
  totalDuration: qIe,
  abnormalDuration: VIe,
  promoter: jIe,
  initiationTime: GIe,
  exceptionDescription: zIe,
  actualProcessor: QIe,
  ExplanationOfAbnormalReasons: HIe,
  arrivalprocessingTime: YIe,
  processingCompletionTime: KIe,
  processTime: XIe,
  actualReviewer: JIe,
  actualReviewTime: ZIe,
  auditResult: eRe,
  auditInstructions: tRe,
  delExceptionClassError: oRe,
  exceptionClassNameDuplicate: nRe,
  illegalAuditType: rRe,
  illegalNotification: sRe,
  delexceptionProjecttWarning: aRe,
  delexceptionProjectError: iRe,
  delexceptionLevelError: cRe,
  exceptionProjectNameDuplicate: lRe,
  reportWithOutStart: uRe,
  reportWithOutStartTip: dRe,
  startReportWarning: mRe,
  reportWithOutStartWarning: pRe,
  printedFirstData: fRe,
  selectPrintingTemplate: gRe,
  modelSpecifications: _Re,
  imagePreview: $Re,
  dragFileHereOr: hRe,
  clickToUpload: bRe,
  pleaseEnterQualifiedHyperlink: ERe,
  numberUploadsCannotExceed5: TRe,
  uploadFileSize20MB: NRe,
  downloadSuccessful: yRe,
  customFieldIDIsIllegal: PRe,
  illegalDocumentType: CRe,
  customFieldsAreRequired: SRe,
  processManagementFillingInstructions1: DRe,
  processManagementFillingInstructions2: IRe,
  processManagementFillingInstructions3: RRe,
  processManagementFillingInstructions4: vRe,
  processManagementFillingInstructions5: MRe,
  processManagementFillingInstructions6: FRe,
  processManagementFillingInstructions7: ORe,
  processManagementFillingInstructions8: kRe,
  customOptionNotExist: xRe,
  customMultiOptionNotExist: wRe,
  parallel: ARe,
  serialCommunication: LRe,
  changeRunModeAlert: BRe,
  deleteStationAlert: WRe,
  pleaseCheckUploaded: URe,
  repeatedRuleName: qRe,
  addPrintingTemplate: VRe,
  editPrintingTemplate: jRe,
  copyPrintingTemplate: GRe,
  excelErrorRoute: zRe,
  excelEmptyOrTemplateNo: QRe,
  materialDetails: HRe,
  optionsCannotRepeated: YRe,
  repetitiousNumberPrefix: KRe,
  printTemplateName: XRe,
  repeatedProductionCollection: JRe,
  sameProductionOrganization: ZRe,
  programCallAnalysis: eve,
  programCallNum: tve,
  callNum: ove,
  programName: nve,
  processPath: rve,
  materialCodeLimit: sve,
  batchRepeatProcess: ave,
  pendingApproval: ive,
  failNo: cve,
  toExamine: lve,
  archiveBackupEditing: uve,
  archiveBackupReview: dve,
  pleaseEnterTheReview: mve,
  noteApprovedFilesPage: pve,
  passThrough: fve,
  notPass: gve,
  changeTagPublishBindFail: _ve,
  fieldsCannotBeRepeated: $ve,
  duplicateFileNameExistingFile: hve,
  materialLabelIssuance: bve,
  labelingIssuance: Eve,
  labelType: Tve,
  labelSourceObject: Nve,
  tagsNumber: yve,
  latestLabelIssuer: Pve,
  latestLabelReleaseTime: Cve,
  labelIssuer: Sve,
  labelReleaseTime: Dve,
  circulationTagNumber: Ive,
  materialLabel: Rve,
  noType: vve,
  materialMasterData: Mve,
  tagSourceNumber: Fve,
  tagNumberingRules: Ove,
  rowExport: kve,
  labelIssuanceSource: xve,
  manuallyAddTags: wve,
  tagNumber: Ave,
  quantityPerLabel: Lve,
  batchReleaseLabels: Bve,
  numberRuleName: Wve,
  labelRulesPreview: Uve,
  batchIssuanceQuantity: qve,
  generate: Vve,
  productionWorkOrderNumber: jve,
  boundQuantity: Gve,
  numberOfTags: zve,
  labelImportTemplate: Qve,
  excelTemplateFields: Hve,
  orderNotExist: Yve,
  materialNotExist: Kve,
  releaseTagsList: Xve,
  salesOrderNumber: Jve,
  expectedConstructionStartDateRange: Zve,
  creationTimeRange: eMe,
  partNumber: tMe,
  materialSpec: oMe,
  finishDate: nMe,
  alreadyOverdue: rMe,
  selectMaterialMasterData: sMe,
  selectProductionWorkOrder: aMe,
  return: "返回",
  confirmReturn: iMe,
  returnTip: cMe,
  deleteTagEmptyMsg: lMe,
  deleteTagTip: uMe,
  plsSelectLabelSource: dMe,
  documentNumber: mMe,
  productionTagExcelTemplate: pMe,
  materialTagExcelTemplate: fMe,
  tagExcelTemplate: gMe,
  firProductionTip: _Me,
  secProductionTip: $Me,
  firMaterialTip: hMe,
  secMaterialTip: bMe,
  firDefaultTip: EMe,
  secDefaultTip: TMe,
  labelReplacementBinding: NMe,
  availableRemainingNumber: yMe,
  noAvailableNumber: PMe,
  tagChangeBindingMsg: CMe,
  tagSelectBindingMsg: SMe,
  successfullyChangedBinding: DMe,
  orderNotChange: IMe,
  productNumNotChange: RMe,
  columnNotLessSix: vMe,
  columnFrozenFour: MMe,
  selectBindData: FMe,
  tagPublishQR: OMe,
  plsSelectData: kMe,
  printTag: xMe,
  size: wMe,
  sStartTime: AMe,
  sEndTime: LMe,
  expectedStartTime: BMe,
  productProcessTemplate: WMe,
  inventorySetting: UMe,
  enableDefaultRepository: qMe,
  enableShelfLifeManagement: VMe,
  outboundWarehouse: jMe,
  shelfLifeUnit: GMe,
  outboundWarehouseLocation: zMe,
  qualityGuaranteePeriod: QMe,
  reorderPoints: HMe,
  storageWarehouse: YMe,
  storageSpace: KMe,
  warehouseSelection: XMe,
  positionSelection: JMe,
  sun: ZMe,
  qualityGuaranteePeriodRulesText: eFe,
  sixDigitDecimalVerificationRulesText: tFe,
  storageType: oFe,
  storage_id: nFe,
  storage_name: rFe,
  storage_address: sFe,
  storage_manager: aFe,
  storage_phone: iFe,
  storage: cFe,
  theMinimumColumns6: lFe,
  upTo4ColumnsFrozen: uFe,
  defaultStoragePreset: dFe,
  purchaseOrder: mFe,
  salesOrder: pFe,
  purchaseManagement: fFe,
  salesOrderManagement: gFe,
  productionMaterialRequisitionForm: _Fe,
  calculationOfWorkingHours: $Fe,
  schedulingMethod: hFe,
  startingStationCalculation: bFe,
  completionStationCalculation: EFe,
  beatPointCalculation: TFe,
  minimumTimeIntervalMinutes: NFe,
  beatPoint: yFe,
  leadTime: PFe,
  timeUnit: CFe,
  minimumTransferCount: SFe,
  loadingTime: DFe,
  unloadingTime: IFe,
  processAllDelTooltip: RFe,
  zeroPositiveInteger: vFe,
  addProcessSource: MFe,
  generatePlan: FFe,
  sortingAdjustmentSuccessful: OFe,
  unpurchased: kFe,
  currentInventory: xFe,
  masterDataSetting: wFe,
  calculate: AFe,
  consumption: LFe,
  safeStock: BFe,
  recPurchaseQuantity: WFe,
  purchaseCalculation: UFe,
  mrpGroupManagement: qFe,
  materialIdName: VFe,
  inventoryType: jFe,
  mainSupplier: GFe,
  materialGroup: zFe,
  materialOrder: QFe,
  importData: HFe,
  addGroup: YFe,
  materialName: KFe,
  materialAttr: XFe,
  cantBeNull: JFe,
  maxLength: ZFe,
  successfullyAdded_api: eOe,
  repeatMaterial: tOe,
  deleteSuccess: oOe,
  repeatGroup: nOe,
  exportdata: rOe,
  planHistory: sOe,
  addMaterialId: aOe,
  enterMaterialKey: iOe,
  importMaterialGroup: cOe,
  consDate: lOe,
  modiDate: uOe,
  groupManagement: dOe,
  editGroup: mOe,
  confirmToReomve: pOe,
  importG: fOe,
  date: gOe,
  addFailure: _Oe,
  editFailure: $Oe,
  deleteMaterialFailure: hOe,
  introducedSuccess: bOe,
  noDataSelected: EOe,
  introducedSuccessD: TOe,
  calDate: NOe,
  viewDetails: yOe,
  calComplete: POe,
  pleaseReset: COe,
  conNotMet: SOe,
  calSaveFail: DOe,
  materialDescribe: IOe,
  materialFounder: ROe,
  materialConsDate: vOe,
  materialModiDate: MOe,
  stockModel1: FOe,
  stockModel2: OOe,
  stockModel3: kOe,
  stockModel4: xOe,
  stockModel5: wOe,
  stockModel6: AOe,
  stockModel7: LOe,
  introducedSuccessE: BOe,
  materialWarining1: WOe,
  materialWarining2: UOe,
  materialProperty1: qOe,
  materialProperty2: VOe,
  materialProperty3: jOe,
  deleteGroupFailure: GOe,
  selectedGroupNoData: zOe,
  groupEmpty: QOe,
  mrpMaterialDetails: HOe,
  mrpSpec: YOe,
  mrpMinimumOrderQuantity: KOe,
  mrpMinimumPackQuantity: XOe,
  processNamesCannotBeRepeated: JOe,
  treeSearch: ZOe,
  BackTip: eke,
  changeTreeTip: tke,
  confirmChange: oke,
  workReportingMethodOfConsistOfTip: nke,
  assemblyMethod: rke,
  assemblyBinding: ske,
  assemblyCardControl: ake,
  numberTagReporting: ike,
  batchLabelReporting: cke,
  formLabelReport: lke,
  completeSetComponents: uke,
  componentComposition: dke,
  assemblyMethodTip: mke,
  assemblyBindingTip: pke,
  assemblyCardControlTip: fke,
  processTemplateNoBoundSameMaterial: gke,
  importTemplateTooltip: _ke,
  fileAssociation: $ke,
  productAssocaition: hke,
  fileIsExitTooltip: bke,
  fileUpdataTooltip: Eke,
  cancelUpload: Tke,
  flowLabelReport: Nke,
  isDefault: yke,
  setDefault: Pke,
  labelSplitBox: Cke,
  tagManagement: Ske,
  tagIssue: Dke,
  tagUnboxing: Ike,
  tagUnpackRecord: Rke,
  tagQueryReprint: vke,
  boxCodeLabel: Mke,
  tagQueryAndReprint: Fke,
  systemTag: Oke,
  boxPrintTemplate: kke,
  labelIssueTemplate: xke,
  customer: wke,
  manufacturer: Ake,
  customerCode: Lke,
  customerAbbreviation: Bke,
  contacts: Wke,
  contactNumber: Uke,
  contactAddress: qke,
  email: Vke,
  fax: jke,
  area: Gke,
  detailedAddress: zke,
  invalidEmailAddress: Qke,
  invalidPhone: Hke,
  selectionNumber: Yke,
  identificationName: Kke,
  PleaseSelect: Xke,
  codePreview: Jke,
  selectNumberingRuleFirst: Zke,
  numberingWarning: exe,
  customerTip: txe,
  customerConfigImportTemplate: oxe,
  manufacturerName: nxe,
  manufacturerCode: rxe,
  manufacturerAbbreviation: sxe,
  manufacturerTip: axe,
  customerImport: ixe,
  manufacturerConfigImportTemplate: cxe,
  selectTips: lxe,
  imporTip: uxe,
  customerTip2: dxe,
  manufacturerTip2: mxe,
  customerTip3: pxe,
  manufacturerTip3: fxe
}, Tt = {
  "zh-tw": {
    System_Error: "系統錯誤",
    Service_Unavailable: "系統服務暫停",
    Remote_Service_Error: "遠端連線錯誤",
    IP_Limit: "IP限制不能請求該資源",
    Illegal_Request: "非法請求",
    Token_Missing: "缺少source (token) 參數",
    Unsupport_Mediatype: "不支援的MediaType",
    Param_Error: "參數錯誤，您回傳的資料內容或代碼數量不符規範",
    System_Busy: "系統過載",
    Job_Expired: "執行超時",
    RPC_Error: "RPC錯誤",
    Partial_Data_Error: "部分資料錯誤",
    Time_Out: "連線逾時",
    Mail_Failed: "寄信功能異常",
    Decode_Failed: "解密功能異常",
    WeChat_GetOpenID_Error: "微信取OpenID功能異常",
    SDK_Unsupport_Function: "SDK不支援此功能",
    API_Internet_Error: "連線其他API失敗",
    SMS_Failed: "簡訊發送異常，請檢查國碼及手機號碼是否輸入正確",
    Insert_Problem_Type_Wrong: "插入錯誤之參數型態不正確",
    Insert_Problem_KeyColumn_Exist: "已存在相同主鍵欄位",
    Update_Problem_Type_Wrong: "更新錯誤之參數型態不正確",
    Update_Problem_KeyColumn_Miss: "缺少主鍵",
    Select_Problem_No_Data: "查無資料",
    Update_Error: "更System_Number_Prefix_Repeat新錯誤",
    Insert_Error: "插入失敗",
    Upsert_Error: "更新插入失敗",
    Delete_Error: "刪除失敗",
    DBRelated_Error: "資料庫相關系統錯誤",
    Data_Duplicate: "資料重複",
    Password_Wrong: "密碼錯誤",
    ProcessOrder_Duplicate: "工序子工單重複",
    No_Right_to_Access: "權限不足",
    UserID_UnExist: "帳號不存在",
    Account_Quit: "帳號停用",
    Verify_Fail: "驗證錯誤",
    ID_SameAs_Password: "帳號等同於密碼",
    Auth_Error: "帳號認證錯誤",
    Machine_Number_Limit: "機台授權數量限制",
    Token_Expired: "權證時效過期，請重新整理或重新提交表單",
    Password_Need_Change: "密碼必須更改(忘記密碼時)",
    Cookie_Error: "Cookie驗證錯誤，您的登入時限可能過期，請重新登入",
    WeChat_First_Login: "微信首次登入",
    Token_Verify_Fail: "Token驗證失敗",
    Option_Right_Invalid: "選配功能權限不足",
    No_Right_to_Access_CNC: "對控制器權限不足",
    Mail_Verify_Fail: "信箱尚未驗證",
    No_Right_to_Access_Equipment: "對其他設備權限不足",
    Equipment_Name_Duplicate: "其他設備名稱重複",
    Software_Serial_Number_Valid: "軟體序號非法，直聯網用之序號不得拿來使用SMB軟體序號相關 API",
    Input_Type_Wrong: "參數型態不正確",
    Input_Size_Exceeded: "輸入參數過多",
    File_Not_Exist: "檔案不存在",
    File_Using_Conflict: "檔案使用衝突",
    File_Not_ExistInRequest: "檔案不存在於參數中",
    File_Upload_Number_Limit: "檔案上傳數量問題",
    Oss_Upload_Fail: "上傳到OSS失敗",
    File_Size_Exceeded: "單一檔案大小超過上限",
    Folder_Size_Exceeded: "單一資料夾檔案大小超過上限",
    File_Extension_Invalid: "非法的副檔名",
    File_Delete_Fail: "刪除檔案失敗",
    File_Related_Error: "檔案相關錯誤",
    File_InUse_Error: "檔案正在使用中",
    Folder_Not_Exist: "資料夾不存在",
    Folder_InUse_Error: "資料夾正在使用中",
    Folder_Error: "通用資料夾錯誤訊息",
    Partial_File_Fail: "部分檔案失敗",
    OSS_Error: "OSS通用錯誤訊息",
    Connect_Broker_Failed: "連線Broker失敗",
    Subscribe_Topic_Failed: "訂閱topic失敗",
    Publish_Topic_Failed: "發布topic失敗",
    Duplicate_Subscribe_Topic: "重複訂閱topic",
    Not_Subscribe_Topic_Yet: "尚未訂閱此Topic",
    Unsubscribe_Topic_Failed: "取消訂閱topic失敗",
    DisConnect_Broker_Failed: "斷線Broker失敗",
    CNC_MQTT_Error: "通用控制器MQTT相關錯誤",
    CNC_Offline: "控制器離線",
    CNC_Busy: "控制器忙碌中",
    CNC_Busy_MQTT: "控制器因為MQTT指令忙碌中",
    SMB_MQTT_Error: "通用 SMB MQTT 相關錯誤",
    SMB_Offline: "SMB離線",
    SMB_Busy: "SMB忙碌中",
    SMB_Busy_MQTT: "SMB 因為MQTT忙碌中",
    Client_Already_Connect: "已經有相同資訊的Client連線中",
    CNC_Error: "控制器通用錯誤碼",
    CNC_Not_Regist: "控制器沒有註冊過",
    CNC_Already_Decode: "該控制器對應的檢查碼已經解密成功了",
    CNC_Already_Bind_SynFactory: "該控制器已經被註冊綁定給其他終端使用者",
    CNC_Name_Duplicate: "終端使用者的控制器名稱重複",
    CNC_Connection_Full: "終端使用者的連線數量已達上限",
    CNC_Not_Binding: "控制器並沒有被任何終端綁定",
    CNC_Disk_Not_Enough: "控制器磁碟未足夠",
    CNC_Dispatch_Type: "控制器派送類型問題(例如：參數不對)",
    CNC_Busy_FileRelated: "控制器忙碌處理檔案相關事宜",
    Robot_CNC_Direct_Dispatch_Deny: "機器人控制器不允許接收派工",
    CNC_Busy_LogBackup: "控制器忙碌處理Log備份相關事宜",
    CNC_Disconnected: "控制器離線中，無法交握",
    CNC_Invalid_BindingType: "控制器綁定類型不適用，如部分功能只有直聯網機台能使用",
    CNC_Invalid_Brand: "控制器廠牌不適用，如部分功能只有新代廠牌能使用",
    CNC_Busy_ReportWorkRelated: "控制器忙碌無法修改報工方式",
    CNC_Check_Connection: "控制器不合法或連線問題",
    Decode_Error: "序號或檢查代碼輸入錯誤",
    Decode_Illegal: "此檢查代碼或解密行為異常，請聯繫新代進一步確認",
    Subaccount_Auth_Illegal: "您沒有權限，請洽您的機械廠管理者",
    VerifyCode_Illegal: "檢查代碼異常",
    SN_Not_Found: "資料庫查無此筆序號",
    Decode_DataBase_Action_Error: "解密資料庫操作錯誤，請聯繫新代進一步確認",
    Remote_Decode_Error: "遠距解密失敗",
    CNCType_Model_Not_Found: "查無控制器機型或控制器類別",
    SubAccount_Multi_Wechat_Bind: "子帳號存在多組微信綁定",
    MotherAccount_Multi_Wechat_Bind: "母帳號存在多組微信綁定",
    Production_Plan_Error: "生產計劃管理通用錯誤碼",
    Production_Order_Duplicate: "工單重複",
    Order_Duplicate: "訂單重複或訂單資料不一致",
    InValid_WorkOrderID: "工令ID 不合法 (不屬於該使用者或者不存在)",
    InValid_CNC_ID: "不合法的控制器ID (可能不屬於當前使用者 或者根本不存在)",
    InValid_ExceptedStartTime_Parameter: "工單起始時間有誤",
    Out_Of_Number: "取號碼系統發現 規格內可用號碼用鑿",
    Production_Order_Not_Same_Order: "工單已存在，對應到不同訂單號錯誤",
    Work_Order_Inconsistency: "子工單已存在，機台ID、工序相同 但其他欄位(如需求工件數)不同",
    PLM_Data_Inconsistent: "與工藝包資料不一致",
    Work_Order_Comes_From_OT: "子工單來源是OT的錯誤碼",
    InValid_ProductionOrderID: "工單ID不合法(不屬於該使用者或不存在)",
    PLM_CraftPath_Info_Inconsistent: "與工藝包的工藝路徑資料不符",
    PLM_ProdctionProcess_Info_Inconsistent: "與工藝包的工序資料不符",
    PLM_Machine_Info_Inconsistent: "與工藝包的機台資料不符",
    InValid_Shift_ID: "不合法的班別ID",
    InValid_Emp_ID: "不合法的職員ID",
    Part_Serial_Number_In_Use: "序號已經被使用",
    Part_Serial_Number_Process_Lock: "已有人正在取序號",
    Serial_Number_Count_Setting_Conflict: "取號數量和設定不符",
    Insufficient_Number: "剩餘號碼數量不足",
    Work_Order_Status_Error: "子工單狀態有誤",
    Part_Serial_Number_Length_Limit: "序號長度過長",
    Duplicate_SN_List: "清單號碼內序號重複",
    Work_Order_Duplicate_Start: "子工單在一分鐘內重複開工",
    Work_Order_Start_Fail: "子工單開工失敗",
    Work_Order_Suspend_Fail: "子工單暫停加工失敗",
    Work_Order_Close_Fail_But_Suspend_Success: "子工單關閉失敗，但是暫停加工成功",
    Work_Order_Part_Count_Not_Fulfill: "子工單需求數尚未完成，無法完工",
    Work_Order_Start_Switch_Fail: "子工單開工時換單失敗",
    Duplicate_Production_Order_List: "清單內工單重複",
    Work_order_Can_not_Direct_Start_work: "子工單無法直接開工",
    Unbind_Part_Serial_Number_When_Start_work: "加工中的工單不能執行解綁",
    InValid_Part_Serial_Number: "不合法的序號",
    Machine_Send_File_When_Start_Work: "機台正在開工傳檔中，無法執行開工",
    Serial_Number_Bind_Different_Part_Number: "序號綁定到不同料號",
    Need_Part_Serial_Number_Export_Time: "已有出站時間的序號，更新後需要有序號的出站時間",
    Shift_Error: "班別錯誤",
    Employee_Error: "人員錯誤",
    Shift_Pattern_Not_Exist: "班制模式不存在",
    Same_Pattern_System_Exist: "已存在相同班制模式的實際班制",
    Pattern_Shift_Number_Conflict: "欲新增的班別數量與班制模式不符",
    Shift_Time_Overlap: "班別時間重疊",
    Shift_Time_Sum_Exceed: "班制時間區間超過上限(一天)",
    Shift_Start_End_Time_Conflict: "班別開始時間大於等於結束時間",
    Shift_System_Not_Exist: "實際班制不存在",
    Shift_ID_Shift_System_Conflict: "該班別不屬於此實際班制",
    Duplicate_Dept: "部門名稱重複",
    Success: "成功",
    Work_Report_Review_Error: "審核失敗",
    Wrong_Work_Quantity: "報工數量數量錯誤，數量被卡控",
    Field_Count_Max: "自定義字段數量過多",
    Field_Name_Repeat: "自定義字段名稱重復",
    Material_Error: "物料相關錯誤",
    MaterialPartNumber_Invalid: "物料料號不合法",
    MaterialPartNumber_Duplicated: "物料料號重複",
    MaterialType_Duplicated: "物料類型重複",
    MaterialPartNumber_Not_Found: "物料料號不存在",
    Enter_The_Final_Category: "物料類別不為末級",
    Material_Category_Does_Not_Exist: "物料類別不存在",
    MaterialBOM_Child_Duplicated_Process: "相同子項的工序名稱不能重複",
    At_Least_One_Line_Information_Is_Required: "至少需要有一行子項資訊",
    MaterialBOM_Exist: "物料BOM表已存在",
    MaterialBOM_Child_Relation_Invalid: "物料BOM表子項非法",
    MaterialBOM_RelationShip_Invalid: "不能存在其他BOM表有父子料相反的關係",
    MaterialBOM_Self_Contained: "父項物料與子項物料不能相同",
    MaterialBOM_Not_Exist: "物料BOM表不存在",
    MaterialBOM_Bulk_Insert_Exceed: "超出批量匯入數量",
    MaterialBOM_Version_Not_Exist: "料號BOM版本不存在",
    MaterialType_Is_Used: "此物料類型已被使用，無法刪除",
    Production_Organization_Code_Repeat: "生產組織代碼重復",
    Production_Organization_Name_Repeat: "生產組織名稱重復",
    Doc_Field_Name_Duplicate: "自定義欄位名稱重復",
    Doc_Code_Invalid: "單據編碼錯誤",
    Doc_Field_Type_ID_Invalid: "自定義欄位類型錯誤",
    Doc_Custom_Query_Status_Error: "查詢狀態錯誤",
    Doc_Custom_ID_Invalid: "自定義欄位id錯誤",
    Doc_Custom_Enabled_Exceed: "自定義欄位個數超標",
    Doc_Custom_Value_Required: "自定義欄位必填",
    Not_The_LowestLevel_Organization: "當前組織不是末尾組織",
    Equip_In_Other_Work: "設備已經綁定其他的工位",
    Work_In_Other_Equip: "工位已經綁定其他設備",
    Production_Work_Code_Repeat: "工位代碼重復",
    Production_Work_Name_Repeat: "工位名稱重復",
    ProductNumberIsRequired: "產品料號必填",
    ProductRouteNameIsRequired: "工藝路徑名稱必填",
    IsDefaultRouteIsRequired: "是否為預設工藝路徑必填",
    ProcessOrderIsRequired: "工序順序必填",
    ProcessNumberIsRequired: "工序代碼必填",
    ProcessNameIsRequired: "工序名稱必填",
    ProcessTypeIsRequired: "工序類型必填",
    MakeTypeIsRequired: "製造類型必填",
    ResourceTypeIsRequired: "資源類型必填",
    ResourceNameIsRequired: "資源名稱必填",
    IsDefaultResourceIsRequired: "是否為預設資源必填",
    DefaultIsCriticalProcessIsRequired: "預設是否為關鍵工序必填",
    DocCustomValueRequired: "單據自定義必填",
    NotFindCustomAttributeId: "找不到自訂屬性id",
    NotFindProductNumberInCloud: "在主數據中找不到料號",
    IsDisbledInCloud: "在主數據中料號已被停用",
    NotFindAttributeIdInTypeAttribute: "該自訂屬性id不屬於該PLM物件類型",
    NotFindProductNumber: "找不到料號",
    NotFindProcessNumber: "找不到工序代碼",
    NotFindResourceName: "找不到該資源名稱",
    NotFindProcessType: "找不到該工序類型",
    NotFindBomVersion: "找不到該Bom版本",
    IsDisabledResourceInCloud: "資源已經被停用",
    NotFindProcessGroupId: "找不到該工序群組id",
    NotFindCustomFormId: "找不到該自定義表單id",
    DocCustomIdInvalid: "自定義欄位id非法",
    DocCustomDocCodeInvalid: "單據類型非法",
    CustomValueLengthError: "自訂屬性值的長度錯誤",
    MaxProcessOrderError: "工序順序超過最大值",
    MinProcessOrderError: "工序順序低過最小值",
    MaxProductNameLengthError: "工藝路徑名稱長度超過最大值",
    MaxProcessNumberLengthError: "工序代碼長度超過最大值",
    MaxProcessNameLengthError: "工序名稱長度超過最大值",
    MaxProductRouteRemarkLengthError: "工藝路徑備註長度超過最大值250字符",
    DocCustomValueTextTooLang: "自定義文本填寫不能超過50字符",
    DocCustomValueNumberTooLang: "自定義數字填寫不能超過15字符",
    DulicateDefaultRoute: "該產品已經有預設路徑",
    DuplicateProcessOrder: "工序順序重複",
    DuplicateRouteName: "路徑名稱重複",
    DuplicateDefaultResource: "該路徑工序已經有預設資源",
    DuplicateResource: "一個路徑工序下不可有重複的資源",
    DuplicateProcessNumber: "工序代碼已存在",
    DuplicateResourceByPref: "同個工序代碼，不可有重複的資源",
    DuplicateDefaultResourcePref: "同個工序代碼下已有重複的的預設資源",
    DifferentProcessNameInNumber: "同個工序代碼下的工序名稱，不可以不同",
    DifferentProcessTypeInNumber: "同個工序代碼下的工序類型，不可以不同",
    DifferentIsDefaultInRouteName: "相同的路徑名稱，預設路徑不可以不同",
    DifferentCustomValueForPrdouct: "相同料號的自訂屬性值不可以不同",
    DifferentCustomValueForRouteVersion: "相同料號、相同路徑名稱的自訂屬性不可以不同",
    ErrorCustomOptionValue: "錯誤的自訂選項值",
    ErrorUnsignedIntValue: "錯誤的正整數值，請檢查值是否為正整數",
    ErrorDefaultRoute: "錯誤的預設路徑設定",
    ErrorMakeType: "錯誤的製造類型",
    ErrorResourceType: "錯誤的資源類型",
    DifferentCustomValueForRouteProcess: "同個料號、路徑名稱、工序順序的路徑工序自訂屬性值不可以不同",
    DifferentProcessNumber: "同個料號、路徑名稱、工序順序的工序代碼不可以不同",
    DifferentMakeType: "同個料號、路徑名稱、工序順序的製造類型不可以不同",
    DifferentImportTime: "同個料號、路徑名稱、工序順序的上料時間不可以不同",
    DifferentExportTime: "同個料號、路徑名稱、工序順序的下料時間不可以不同",
    DifferentMinTransferCount: "同個料號、路徑名稱、工序順序的最小移轉件數不可以不同",
    DifferentMakeTypeInNumber: "同個工序代碼下的製造類型，不可以不同",
    DifferentImportTimeInNumber: "同個工序代碼下的上料時間，不可以不同",
    DifferentExportTimeInNumber: "同個工序代碼下的下料時間，不可以不同",
    DifferentMinTransferCountInNumber: "同個工序代碼下的最小移轉件數，不可以不同",
    DifferentCustomValueForProcess: "同個工序代碼的自訂屬性值不可以不同",
    DifferentBomVersion: "同個料號、路徑名稱、Bom版本不可以不同",
    ErrorWorkingHourUnit: "錯誤的工時單位類型",
    ErrorResourceTimeUnit: "錯誤的資源工時單位類型",
    DocCustomValueLinkInvalid: "自定義超鏈接填寫非法",
    DocCustomRadioInvalid: "自定義單選填寫非法",
    DocCustomCheckBoxInvalid: "自定義多選填寫非法",
    DocCustomDateInvalid: "自定義時間填寫非法",
    DocCustomDateListInvalid: "自定義時間區間填寫非法",
    ImportError: "匯入錯誤",
    SystemError: "系統錯誤",
    Level_Exceed_Maximum_Setting: "層級超出最大",
    Production_Organization_Have_Work: "組織下有綁定工位",
    Have_Other_Input_Flag: "有其他開啟的投入標記",
    Have_Other_Output_Flag: "有其他開啟的產出標記",
    Settings_With_Wrong: "此處沖突，無法同時開啟【不開工直接報工】和【開工卡控】",
    System_Number_Name_Repeat: "編號名稱重復",
    System_Number_Prefix_Repeat: "編號前綴重復",
    Exception_Project_Not_Bound_Rule: "異常項目未綁定異常規則",
    Exception_Class_Name_Duplicate: "異常規則名稱重復",
    Exception_Review_Type_Invalid: "異常審核類型非法",
    Exception_Notice_Type_Invalid: "異常通知類型非法",
    Exception_Project_Name_Duplicate: "異常項目名稱重復",
    Exception_Colour_Duplicate: "異常顏色重復",
    Exception_Project_Calling: "異常項目處理中",
    Exception_Level_Using: "異常等級使用中",
    Exception_Call_Status_Error: "異常呼叫狀態錯誤",
    Exception_Call_Already_Processed: "異常呼叫已被處理",
    Exception_Call_Insufficient_Permissions: "無處理該異常呼叫的權限",
    Invalid_Superior_Organization: "上級組織不合理，請檢查",
    Settings_With_Wrong_Machine_Turn: "此處沖突，無法同時開啟【不開工直接報工】和【調機報工】",
    Higher_Level_Organization_Needs_To_Be_Consistent: "上級組織所屬層級需要一致",
    Tag_Over_Count: "超出工單可綁定標簽數量",
    Data_Not_Exists: "數據不存在",
    Encoding_Exceeds_Upper_Limit: "編碼會超過系統設定上限，請至工廠建模中的編號規則設定",
    Mobile_Message_Publish_Error: "行動裝置訊息推播異常",
    App_Version_Not_Null: "app-version不可為空",
    App_Version_Error: "app-version 輸入錯誤",
    TenantID_Not_Null: "tenant-id 不可為空",
    System_DB_Inner_Error: "系統錯誤，DB內部發生異常",
    Call_API_Exception: "呼叫API時發生錯誤",
    DB_Number_Max: "需求數已經最大",
    Software_Serial_Number_Expired: "軟體序號過期",
    Login_All_SN_Invalid_Admin: "因所有軟體序號到期或不存在，登入失敗，登入者為Admin帳號",
    Login_All_SN_Invalid_Not_Admin: "因所有軟體序號到期或不存在，登入失敗，登入者為非Admin帳號",
    Input_Param_Conflict: "輸入參數衝突",
    Search_Param_Unsupport: "欲搜尋的參數或參數搜尋方式不支援",
    CNC_Status_Disable: "設備狀態為停用",
    CNC_Status_Active: "設備狀態為啟用",
    Work_Time_Setting_Invalid: "工作時間設定有誤",
    Invalid_Equipment_Group: "不合法的機群ID",
    Invalid_ProcessOrder_Status: "非法的工序子工單狀態",
    Invalid_Equip_Resource: "非法的設備資訊, 機群、機台須擇一填入",
    Process_Order_Not_Exist: "工序子工單不存在",
    ProductionOrder_Not_Exist: "工單不存在",
    Production_Count_Belong_To_Failed: "產品暫存數量歸屬失敗",
    Work_Order_Not_Exist: "工位子工單不存在",
    Work_Order_Not_Select_EquipID: "工位子工單未選擇機台",
    Wrong_Write_Custom_Data: "手動報工成功，自訂義表單數據填寫失敗",
    Wrong_Relate_Work_report: "自訂義表單數據填寫成功，關聯報工記錄失敗",
    ProductionOrder_ProcessOrder_RequiredThroughput_Inconsistent: "工單跟工序子工單的需求工件數不一致",
    Null_Custom_Data: "無自訂義表單數據",
    Wrong_Custom_Form_Id: "自訂義表單ID不存在或停用",
    Work_Report_Review_Setting_Error: "報工審核開啟，非法手動報工",
    WorkOrder_RequiredThroughput_Error: "工位子工單需求工件數參數錯誤",
    Break_Time_Out_Of_Range: "有休息時間超出該輪班區間",
    FileDispatch_Error: "檔案派送通用錯誤碼",
    TakeEvent_ID_Error: "取事件代碼錯誤",
    Service_Original_Connect_Error: "串接原生SynFactory API錯誤",
    IsProxyCheck_Error: "確認是否為代理時發生錯誤",
    IsCNCIdentityValid_Check_Error: "確認CNC認證資訊是否正確時發生錯誤",
    CanSNAccessEquipment_Check_Error: "確認軟體序號是否可使用設備時發生錯誤",
    SNCanNotAccessEquipment: "該序號不能使用該設備",
    GetTriggerHistory_Error: "呼叫取派送記錄API時發生錯誤",
    Duplicate_Setting_Data: "預設路徑設定重複",
    Setting_Number_Limit_Exceed: "預設路徑設定 數量 達到設定上限",
    None_Data_Delete: "沒有資料被刪除",
    Material_Sync_To_PDM_Fail: "料號同步到PDM失敗",
    Material_Do_Not_Have_BatchNumber_Setting: "料號沒有批次號設定",
    MaterialPartNumber_Status_Disable: "料號狀態停用",
    Response_Fomat_Error: "格式不正確",
    Equipmnet_Craft_Bind_Error: "設備工藝綁定錯誤",
    Template_Format_Error: "刀具模板格式錯誤",
    Craft_NO_ToolLIfeTemplate: "該設備對應工序無刀具壽命資料",
    Tool_Axis_Error: "系統(軸群)錯誤",
    Specification_Update_Error: "規範更新錯誤",
    Equip_Monitor_Setting_Name_Existed: "監控設定名稱已存在",
    Equip_In_Monitor_Setting_Has_Existed_In_Same_Indicator_And_Immediate_Noti: "設備在該監控指標下已設定過即時通知",
    Equip_ID_Not_Exist: "設備ID不存在",
    Equip_Monitor_Setting_ID_Not_Existed: "監控設定ID不存在",
    CVUS_Error: "通用客製變數系統錯誤",
    CVUS_Setting_Not_Exist: "客製變數設定不存在",
    CVUS_Parameter_Validation_Fail: "CVUS通用參數驗證失敗",
    CVUS_SETTING_COUNT_LIMIT: "達到CVUS 設定數量上限",
    CVUS_VARTYPE_LENGTH_LIMIT: "vartype 參數超過長度限制",
    CVUS_Map_Diff_Set_Result: "不同設定結果",
    CVUS_Map_Error_Busy: "設備忙碌，無法設定",
    CVUS_Map_When_Get_Setting: "當取得設定時發生錯誤",
    CVUS_Map_Unsup_Var: "不支援的變數",
    CVUS_Map_Var_Addr: "不支援的變數指向",
    CVUS_Map_Unsup_Var_Tp: "不支援的變數類型",
    CVUS_Map_Unsup_Freq: "不支援的上傳頻率",
    CVUS_EventID_Not_Exist: "該派送事件不存在",
    CVM_Parameter_Validation_Fail: "客製變數修改參數驗證失敗",
    CVM_SETTING_COUNT_LIMIT: "達到CVM設定數量上限",
    CVM_VARTYPE_LENGTH_LIMIT: "CVM vartype 參數超過長度限制",
    CVM_Take_Event_ID: "CVM 服務取得派送ID錯誤",
    CVM_Different_Result: "CVM 有不同修改結果",
    CVM_Busy_Var_Modifying: "CVM執行失敗，忙碌中，正在變更變數數值",
    CVM_Error_DataType_Trans_Error: "CVM執行失敗，資料型別轉型失敗",
    CVM_Error_Unsupport_VarType: "CVM執行失敗，不支援的變數類別",
    CVM_Error_Wrong_Var_Address: "CVM執行失敗，變數位址不合法",
    CVM_Error_Unsupport_DataType: "CVM執行失敗，不支援的型別代碼",
    CVUS_Error_GroupSub_NotExist: "該群組相關資料不存在，有可能是設備ID不存在，有可能是該設備名稱或者ID不存在",
    CVUS_Equip_Not_Support: "設備不支援群組訂閱功能",
    CVUS_Error_DataType_Inconsistent: "資料型態不一致",
    CVUS_Error_Unsupport_DataType: "不支援的資料型態",
    CVUS_PLC_Setting_Count_Limit: "PLC設備達數量設定上限",
    Data_Already_Exists: "數據已存在",
    Data_Count_Few: "資料筆數過少",
    APP_Service_Common: "APP服務通用錯誤",
    APP_Not_Exist: "APP不存在",
    APP_Duplicate_MQ_Connection: "APP已經連線到MQTT",
    Part_Serial_Number_Error: "料件序號通用錯誤",
    Part_Serial_Number_Already_Bind_Part_Number: "料件序號已經綁在料號上了",
    Part_Serial_Number_Not_Found: "找不到該料件序號",
    Part_Serial_Number_Do_Not_Bind_Part_Number: "料件序號沒有綁定的料號",
    Operation_Uuid_Already_Bind_Other_Part_Number: "該操作記錄已經綁定在其他料號上了",
    Custom_Parameter_Already_Used_By_Part_Serial_Number_Setting: "序號自定義參數已經被序號設定所使用",
    Serial_Number_Rule_Setting_Name_Duplicate: "序號規則設定的名稱重複",
    Serial_Number_Interval_Setting_Error: "流水號區間設定錯誤",
    Machine_Type_Exit_Error: "機台類別已存在",
    Cnc_Already_Bound: "控制器已绑定",
    Batch_Number_Error: "批次號通用錯誤",
    Batch_Number_Setting_Name_Duplicate: "批次號設定名稱重複",
    Batch_Number_Setting_ID_Not_Exist: "批次號設定ID不存在",
    Batch_Number_Setting_Not_Enable: "批次號設定未啟用",
    Batch_Number_Insufficient: "批次號數量不足",
    Batch_Number_Already_Bind_Other_Production_Order: "批次號已經綁定在其他工單上",
    Illegal_Batch_Number: "不合法的批次號",
    Batch_Number_Setting_Exceed_Max_Digit: "批次號設定超過最大位數",
    Message_Push_Error: "推播服務通用錯誤",
    Message_Push_Server_Not_Initialized: "推播服務尚未與伺服器做初始化連線設定",
    Message_Push_Mobile_Message_Excced: "推播服務手機提醒訊息達到上限",
    Message_Push_Server_Connect_Fail: "推播服務與推播伺服器連線失敗",
    Message_Push_Emp_Not_Bind_APP: "推播服務要發送訊息的人員尚未綁定APP",
    Message_Push_Message_Setting_Not_Initialized: "推播服務手機提醒訊息設定尚未初始化開通",
    process_Template_No_Bound_Same_Material: "同一個物料只能綁定一個默認工藝範本",
    template_Name_Repeat: "已存在重複的工藝範本名稱",
    current_Process_bad: "當前選擇的工序有异常",
    Process_Template_Must_One_Process: "工藝範本下必須存在一個工序",
    Material_Not_Exists: "物料不存在",
    Template_Used: "工藝範本被工單引用，無法删除",
    Only_Need_One_Default: "此表單必須且只能有一個默認規則"
  },
  "zh-cn": {
    System_Error: "系统错误",
    Service_Unavailable: "系统服务暂停",
    Remote_Service_Error: "远端连线错误",
    ProcessOrder_Duplicate: "工序子工单重复",
    IP_Limit: "IP限制不能请求该资源",
    Illegal_Request: "非法请求",
    Token_Missing: "缺少source (token) 参数",
    Unsupport_Mediatype: "不支援的MediaType",
    Param_Error: "参数错误，您回传的资料内容或代码数量不符规范",
    System_Busy: "系统过载",
    Job_Expired: "执行超时",
    RPC_Error: "RPC错误",
    Partial_Data_Error: "部分资料错误",
    Time_Out: "连线逾时",
    Mail_Failed: "寄信功能异常",
    Decode_Failed: "解密功能异常",
    WeChat_GetOpenID_Error: "微信取OpenID功能异常",
    SDK_Unsupport_Function: "SDK不支援此功能",
    API_Internet_Error: "连线其他API失败",
    SMS_Failed: "简讯发送异常，请检查国码及手机号码是否输入正确",
    Insert_Problem_Type_Wrong: "插入错误之参数型态不正确",
    Insert_Problem_KeyColumn_Exist: "已存在相同主键栏位",
    Update_Problem_Type_Wrong: "更新错误之参数型态不正确",
    Update_Problem_KeyColumn_Miss: "缺少主键",
    Select_Problem_No_Data: "查无资料",
    Update_Error: "更新错误",
    Insert_Error: "插入失败",
    Upsert_Error: "更新插入失败",
    Delete_Error: "删除失败",
    DBRelated_Error: "资料库相关系统错误",
    Data_Duplicate: "资料重复",
    Password_Wrong: "密码错误",
    No_Right_to_Access: "权限不足",
    UserID_UnExist: "帐号不存在",
    Account_Quit: "帐号停用",
    Verify_Fail: "验证错误",
    ID_SameAs_Password: "帐号等同于密码",
    Auth_Error: "帐号认证错误",
    Machine_Number_Limit: "机台授权数量限制",
    Token_Expired: "权证时效过期，请重新整理或重新提交表单",
    Password_Need_Change: "密码必须更改(忘记密码时)",
    Cookie_Error: "Cookie验证错误，您的登入时限可能过期，请重新登入",
    WeChat_First_Login: "微信首次登入",
    Token_Verify_Fail: "Token验证失败",
    Option_Right_Invalid: "选配功能权限不足",
    No_Right_to_Access_CNC: "对控制器权限不足",
    Mail_Verify_Fail: "信箱尚未验证",
    No_Right_to_Access_Equipment: "对其他设备权限不足",
    Equipment_Name_Duplicate: "其他设备名称重复",
    Software_Serial_Number_Valid: "软体序号非法，直联网用之序号不得拿来使用SMB软体序号相关 API",
    Input_Type_Wrong: "参数型态不正确",
    Input_Size_Exceeded: "输入参数过多",
    File_Not_Exist: "档案不存在",
    File_Using_Conflict: "档案使用冲突",
    File_Not_ExistInRequest: "档案不存在于参数中",
    File_Upload_Number_Limit: "档案上传数量问题",
    Oss_Upload_Fail: "上传到OSS失败",
    File_Size_Exceeded: "单一档案大小超过上限",
    Folder_Size_Exceeded: "单一资料夹档案大小超过上限",
    File_Extension_Invalid: "非法的副档名",
    File_Delete_Fail: "删除档案失败",
    File_Related_Error: "档案相关错误",
    File_InUse_Error: "档案正在使用中",
    Folder_Not_Exist: "资料夹不存在",
    Folder_InUse_Error: "资料夹正在使用中",
    Folder_Error: "通用资料夹错误讯息",
    Partial_File_Fail: "部分档案失败",
    OSS_Error: "OSS通用错误讯息",
    Connect_Broker_Failed: "连线Broker失败",
    Subscribe_Topic_Failed: "订阅topic失败",
    Publish_Topic_Failed: "发布topic失败",
    Duplicate_Subscribe_Topic: "重复订阅topic",
    Not_Subscribe_Topic_Yet: "尚未订阅此Topic",
    Unsubscribe_Topic_Failed: "取消订阅topic失败",
    DisConnect_Broker_Failed: "断线Broker失败",
    CNC_MQTT_Error: "通用控制器MQTT相关错误",
    CNC_Offline: "控制器离线",
    CNC_Busy: "控制器忙碌中",
    CNC_Busy_MQTT: "控制器因为MQTT指令忙碌中",
    SMB_MQTT_Error: "通用 SMB MQTT 相关错误",
    SMB_Offline: "SMB离线",
    SMB_Busy: "SMB忙碌中",
    SMB_Busy_MQTT: "SMB 因为MQTT忙碌中",
    Client_Already_Connect: "已经有相同资讯的Client连线中",
    CNC_Error: "控制器通用错误码",
    CNC_Not_Regist: "控制器没有注册过",
    CNC_Already_Decode: "该控制器对应的检查码已经解密成功了",
    CNC_Already_Bind_SynFactory: "该控制器已经被注册绑定给其他终端使用者",
    CNC_Name_Duplicate: "终端使用者的控制器名称重复",
    CNC_Connection_Full: "终端使用者的连线数量已达上限",
    CNC_Not_Binding: "控制器并没有被任何终端绑定",
    CNC_Disk_Not_Enough: "控制器磁碟未足够",
    CNC_Dispatch_Type: "控制器派送类型问题(例如：参数不对)",
    CNC_Busy_FileRelated: "控制器忙碌处理档案相关事宜",
    Robot_CNC_Direct_Dispatch_Deny: "机器人控制器不允许接收派工",
    CNC_Busy_LogBackup: "控制器忙碌处理Log备份相关事宜",
    CNC_Disconnected: "控制器离线中，无法交握",
    CNC_Invalid_BindingType: "控制器绑定类型不适用，如部分功能只有直联网机台能使用",
    CNC_Invalid_Brand: "控制器厂牌不适用，如部分功能只有新代厂牌能使用",
    CNC_Busy_ReportWorkRelated: "控制器忙碌无法修改报工方式",
    CNC_Check_Connection: "控制器不合法或连线问题",
    Decode_Error: "序号或检查代码输入错误",
    Decode_Illegal: "此检查代码或解密行为异常，请联系新代进一步确认",
    Subaccount_Auth_Illegal: "您没有权限，请洽您的机械厂管理者",
    VerifyCode_Illegal: "检查代码异常",
    SN_Not_Found: "资料库查无此笔序号",
    Decode_DataBase_Action_Error: "解密资料库操作错误，请联系新代进一步确认",
    Remote_Decode_Error: "远距解密失败",
    CNCType_Model_Not_Found: "查无控制器机型或控制器类别",
    Wechat_Error: "微信错误通用错误码",
    SubAccount_Multi_Wechat_Bind: "子帐号存在多组微信绑定",
    MotherAccount_Multi_Wechat_Bind: "母帐号存在多组为信绑定",
    Production_Plan_Error: "生产计划管理通用错误码",
    Production_Order_Duplicate: "工单重复",
    Order_Duplicate: "订单重复或订单资料不一致",
    InValid_WorkOrderID: "工令ID 不合法 (不属于该使用者或者不存在)",
    InValid_CNC_ID: "不合法的控制器ID (可能不属于当前使用者 或者根本不存在)",
    InValid_ExceptedStartTime_Parameter: "工单起始时间有误",
    Out_Of_Number: "取号码系统发现 规格内可用号码用凿",
    Production_Order_Not_Same_Order: "工单已存在，对应到不同订单号错误",
    Work_Order_Inconsistency: "子工单已存在，机台ID、工序相同 但其他栏位(如需求工件数)不同",
    PLM_Data_Inconsistent: "与工艺包资料不一致",
    Work_Order_Comes_From_OT: "子工单来源是OT的错误码",
    InValid_ProductionOrderID: "工单ID不合法(不属于该使用者或不存在)",
    PLM_CraftPath_Info_Inconsistent: "与工艺包的工艺路径资料不符",
    PLM_ProdctionProcess_Info_Inconsistent: "与工艺包的工序资料不符",
    PLM_Machine_Info_Inconsistent: "与工艺包的机台资料不符",
    InValid_Shift_ID: "不合法的班别ID",
    InValid_Emp_ID: "不合法的职员ID",
    Part_Serial_Number_In_Use: "序号已经被使用",
    Part_Serial_Number_Process_Lock: "已有人正在取序号",
    Serial_Number_Count_Setting_Conflict: "取号数量和设定不符",
    Insufficient_Number: "剩余号码数量不足",
    Work_Order_Status_Error: "子工单状态有误",
    Part_Serial_Number_Length_Limit: "序号长度过长",
    Duplicate_SN_List: "清单号码内序号重复",
    Work_Order_Duplicate_Start: "子工单在一分钟内重复开工",
    Work_Order_Start_Fail: "子工单开工失败",
    Work_Order_Suspend_Fail: "子工单暂停加工失败",
    Work_Order_Close_Fail_But_Suspend_Success: "子工单关闭失败，但是暂停加工成功",
    Work_Order_Part_Count_Not_Fulfill: "子工单需求数尚未完成，无法完工",
    Work_Order_Start_Switch_Fail: "子工单开工时换单失败",
    Duplicate_Production_Order_List: "清单内工单重复",
    Work_order_Can_not_Direct_Start_work: "子工单无法直接开工",
    Unbind_Part_Serial_Number_When_Start_work: "加工中的工单不能执行解绑",
    InValid_Part_Serial_Number: "不合法的序号",
    Machine_Send_File_When_Start_Work: "机台正在开工传档中，无法执行开工",
    Serial_Number_Bind_Different_Part_Number: "序号绑定到不同料号",
    Need_Part_Serial_Number_Export_Time: "已有出站时间的序号，更新后需要有序号的出站时间",
    Shift_Error: "班别错误",
    Employee_Error: "人员错误",
    Shift_Pattern_Not_Exist: "班制模式不存在",
    Same_Pattern_System_Exist: "已存在相同班制模式的实际班制",
    Pattern_Shift_Number_Conflict: "欲新增的班别数量与班制模式不符",
    Shift_Time_Overlap: "班别时间重叠",
    Shift_Time_Sum_Exceed: "班制时间区间超过上限(一天)",
    Shift_Start_End_Time_Conflict: "班别开始时间大于等于结束时间",
    Shift_System_Not_Exist: "实际班制不存在",
    Shift_ID_Shift_System_Conflict: "该班别不属于此实际班制",
    Duplicate_Dept: "部门名称重复",
    Success: "成功",
    Work_Report_Review_Error: "审核失败",
    Wrong_Work_Quantity: "报工数量数量错误，数量被卡控",
    Field_Count_Max: "自定义字段数量过多",
    Field_Name_Repeat: "自定义字段名称重复",
    Material_Error: "物料相关错误",
    MaterialPartNumber_Invalid: "物料料号不合法",
    MaterialPartNumber_Duplicated: "物料料号重复",
    MaterialType_Duplicated: "物料类型重复",
    MaterialPartNumber_Not_Found: "物料料号不存在",
    Enter_The_Final_Category: "物料类别不为末级",
    Material_Category_Does_Not_Exist: "物料类别不存在",
    MaterialBOM_Child_Duplicated_Process: "相同子项的工序名称不能重复",
    At_Least_One_Line_Information_Is_Required: "至少需要有一行子项信息",
    MaterialBOM_Exist: "物料BOM表已存在",
    MaterialBOM_Child_Relation_Invalid: "物料BOM表子项非法",
    MaterialBOM_RelationShip_Invalid: "不能存在其他BOM表有父子料相反的关系",
    MaterialBOM_Self_Contained: "父项物料与子项物料不能相同",
    MaterialBOM_Not_Exist: "物料BOM表不存在",
    MaterialBOM_Bulk_Insert_Exceed: "超出批量汇入数量",
    MaterialBOM_Version_Not_Exist: "料号BOM版本不存在",
    MaterialType_Is_Used: "此物料类型已被使用，无法删除",
    Production_Organization_Code_Repeat: "生产组织代码重复",
    Production_Organization_Name_Repeat: "生产组织名称重复",
    Doc_Field_Name_Duplicate: "自定义栏位名称重复",
    Doc_Code_Invalid: "单据编码错误",
    Doc_Field_Type_ID_Invalid: "自定义栏位类型错误",
    Doc_Custom_Query_Status_Error: "查询状态错误",
    Doc_Custom_ID_Invalid: "自定义栏位id错误",
    Doc_Custom_Enabled_Exceed: "自定义栏位个数超标",
    Doc_Custom_Value_Required: "自定义栏位必填",
    Not_The_LowestLevel_Organization: "当前组织不是末尾组织",
    Equip_In_Other_Work: "设备已经绑定其他的工位",
    Work_In_Other_Equip: "工位已经绑定其他设备",
    Production_Work_Code_Repeat: "工位代码重复",
    Production_Work_Name_Repeat: "工位名称重复",
    ProductNumberIsRequired: "产品料号必填",
    ProductRouteNameIsRequired: "工艺路径名称必填",
    IsDefaultRouteIsRequired: "是否为预设工艺路径必填",
    ProcessOrderIsRequired: "工序顺序必填",
    ProcessNumberIsRequired: "工序代码必填",
    ProcessNameIsRequired: "工序名称必填",
    ProcessTypeIsRequired: "工序类型必填",
    MakeTypeIsRequired: "製造类型必填",
    ResourceTypeIsRequired: "资源类型必填",
    ResourceNameIsRequired: "资源名称必填",
    IsDefaultResourceIsRequired: "是否为预设资源必填",
    DefaultIsCriticalProcessIsRequired: "预设是否为关键工序必填",
    DocCustomValueRequired: "单据自定义必填",
    NotFindCustomAttributeId: "找不到自订属性id",
    NotFindProductNumberInCloud: "在主数据中找不到料号",
    IsDisbledInCloud: "在主数据中料号已被停用",
    NotFindAttributeIdInTypeAttribute: "该自订属性id不属于该PLM物件类型",
    NotFindProductNumber: "找不到料号",
    NotFindProcessNumber: "找不到工序代码",
    NotFindResourceName: "找不到该资源名称",
    NotFindProcessType: "找不到该工序类型",
    NotFindBomVersion: "找不到该Bom版本",
    IsDisabledResourceInCloud: "资源已经被停用",
    NotFindProcessGroupId: "找不到该工序群组id",
    NotFindCustomFormId: "找不到该自定义表单id",
    DocCustomIdInvalid: "自定义栏位id非法",
    DocCustomDocCodeInvalid: "单据类型非法",
    CustomValueLengthError: "自订属性值的长度错误",
    MaxProcessOrderError: "工序顺序超过最大值",
    MinProcessOrderError: "工序顺序低过最小值",
    MaxProductNameLengthError: "工艺路径名称长度超过最大值",
    MaxProcessNumberLengthError: "工序代码长度超过最大值",
    MaxProcessNameLengthError: "工序名称长度超过最大值",
    MaxProductRouteRemarkLengthError: "工艺路径备注长度超过最大值250字符",
    DocCustomValueTextTooLang: "自定义文本填写不能超过50字符",
    DocCustomValueNumberTooLang: "自定义数字填写不能超过15字符",
    DulicateDefaultRoute: "该产品已经有预设路径",
    DuplicateProcessOrder: "工序顺序重複",
    DuplicateRouteName: "路径名称重複",
    DuplicateDefaultResource: "该路径工序已经有预设资源",
    DuplicateResource: "一个路径工序下不可有重複的资源",
    DuplicateProcessNumber: "工序代码已存在",
    DuplicateResourceByPref: "同个工序代码，不可有重複的资源",
    DuplicateDefaultResourcePref: "同个工序代码下已有重複的的预设资源",
    DifferentProcessNameInNumber: "同个工序代码下的工序名称，不可以不同",
    DifferentProcessTypeInNumber: "同个工序代码下的工序类型，不可以不同",
    DifferentIsDefaultInRouteName: "相同的路径名称，预设路径不可以不同",
    DifferentCustomValueForPrdouct: "相同料号的自订属性值不可以不同",
    DifferentCustomValueForRouteVersion: "相同料号、相同路径名称的自订属性不可以不同",
    ErrorCustomOptionValue: "错误的自订选项值",
    ErrorUnsignedIntValue: "错误的正整数值，请检查值是否为正整数",
    ErrorDefaultRoute: "错误的预设路径设定",
    ErrorMakeType: "错误的製造类型",
    ErrorResourceType: "错误的资源类型",
    DifferentCustomValueForRouteProcess: "同个料号、路径名称、工序顺序的路径工序自订属性值不可以不同",
    DifferentProcessNumber: "同个料号、路径名称、工序顺序的工序代码不可以不同",
    DifferentMakeType: "同个料号、路径名称、工序顺序的製造类型不可以不同",
    DifferentImportTime: "同个料号、路径名称、工序顺序的上料时间不可以不同",
    DifferentExportTime: "同个料号、路径名称、工序顺序的下料时间不可以不同",
    DifferentMinTransferCount: "同个料号、路径名称、工序顺序的最小移转件数不可以不同",
    DifferentMakeTypeInNumber: "同个工序代码下的製造类型，不可以不同",
    DifferentImportTimeInNumber: "同个工序代码下的上料时间，不可以不同",
    DifferentExportTimeInNumber: "同个工序代码下的下料时间，不可以不同",
    DifferentMinTransferCountInNumber: "同个工序代码下的最小移转件数，不可以不同",
    DifferentCustomValueForProcess: "同个工序代码的自订属性值不可以不同",
    DifferentBomVersion: "同个料号、路径名称、Bom版本不可以不同",
    ErrorWorkingHourUnit: "错误的工时单位类型",
    ErrorResourceTimeUnit: "错误的资源工时单位类型",
    DocCustomValueLinkInvalid: "自定义超链接填写非法",
    DocCustomRadioInvalid: "自定义单选填写非法",
    DocCustomCheckBoxInvalid: "自定义多选填写非法",
    DocCustomDateInvalid: "自定义时间填写非法",
    DocCustomDateListInvalid: "自定义时间区间填写非法",
    ImportError: "汇入错误",
    SystemError: "系统错误",
    Level_Exceed_Maximum_Setting: "层级超出最大",
    Production_Organization_Have_Work: "组织下有绑定工位",
    Have_Other_Input_Flag: "有其他开启的投入标记",
    Have_Other_Output_Flag: "有其他开启的产出标记",
    Settings_With_Wrong: "此处冲突，无法同时开启【不开工直接报工】和【开工卡控】",
    System_Number_Name_Repeat: "编号名称重复",
    System_Number_Prefix_Repeat: "编号前缀重复",
    Exception_Project_Not_Bound_Rule: "异常项目未绑定异常规则",
    Exception_Class_Name_Duplicate: "异常规则名称重复",
    Exception_Review_Type_Invalid: "异常审核类型非法",
    Exception_Notice_Type_Invalid: "异常通知类型非法",
    Exception_Project_Name_Duplicate: "异常项目名称重复",
    Exception_Colour_Duplicate: "异常颜色重复",
    Exception_Project_Calling: "异常项目处理中",
    Exception_Level_Using: "异常等级使用中",
    Exception_Call_Status_Error: "异常呼叫状态错误",
    Exception_Call_Already_Processed: "异常呼叫已被处理",
    Exception_Call_Insufficient_Permissions: "无处理该异常呼叫的权限",
    Invalid_Superior_Organization: "上级组织不合理，请检查",
    Settings_With_Wrong_Machine_Turn: "此处冲突，无法同时开启【不开工直接报工】和【调机报工】",
    Higher_Level_Organization_Needs_To_Be_Consistent: "上级组织所属层级需要一致",
    Tag_Over_Count: "超出工单可绑定标签数量",
    Data_Not_Exists: "数据不存在",
    Encoding_Exceeds_Upper_Limit: "编码会超过系统设定上限，请至工厂建模中的编号规则设定",
    Mobile_Message_Publish_Error: "行动装置讯息推播异常",
    App_Version_Not_Null: "app-version不可为空",
    App_Version_Error: "app-version 输入错误",
    TenantID_Not_Null: "tenant-id 不可为空",
    System_DB_Inner_Error: "系统错误，DB内部发生异常",
    Call_API_Exception: "呼叫API时发生错误",
    DB_Number_Max: "需求数已经最大",
    Login_All_SN_Invalid_Admin: "因所有软体序号到期或不存在，登入失败，登入者为Admin帐号",
    Login_All_SN_Invalid_Not_Admin: "因所有软体序号到期或不存在，登入失败，登入者为非Admin帐号",
    Input_Param_Conflict: "输入参数冲突",
    Search_Param_Unsupport: "欲搜寻的参数或参数搜寻方式不支援",
    CNC_Status_Disable: "设备状态为停用",
    CNC_Status_Active: "设备状态为启用",
    Work_Time_Setting_Invalid: "工作时间设定有误",
    Invalid_Equipment_Group: "不合法的机群ID",
    Invalid_ProcessOrder_Status: "非法的工序子工单状态",
    Invalid_Equip_Resource: "非法的设备资讯, 机群、机台须择一填入",
    Process_Order_Not_Exist: "工序子工单不存在",
    ProductionOrder_Not_Exist: "工单不存在",
    Production_Count_Belong_To_Failed: "产品暂存数量归属失败",
    Work_Order_Not_Exist: "工位子工单不存在",
    Work_Order_Not_Select_EquipID: "工位子工单未选择机台",
    Wrong_Write_Custom_Data: "手动报工成功，自订义表单数据填写失败",
    Wrong_Relate_Work_report: "自订义表单数据填写成功，关联报工记录失败",
    ProductionOrder_ProcessOrder_RequiredThroughput_Inconsistent: "工单跟工序子工单的需求工件数不一致",
    Null_Custom_Data: "无自订义表单数据",
    Wrong_Custom_Form_Id: "自订义表单ID不存在或停用",
    Work_Report_Review_Setting_Error: "报工审核开启，非法手动报工",
    WorkOrder_RequiredThroughput_Error: "工位子工单需求工件数参数错误",
    Break_Time_Out_Of_Range: "有休息时间超出该轮班区间",
    FileDispatch_Error: "档案派送通用错误码",
    TakeEvent_ID_Error: "取事件代码错误",
    Service_Original_Connect_Error: "串接原生SynFactory API错误",
    IsProxyCheck_Error: "确认是否为代理时发生错误",
    IsCNCIdentityValid_Check_Error: "确认CNC认证资讯是否正确时发生错误",
    CanSNAccessEquipment_Check_Error: "确认软体序号是否可使用设备时发生错误",
    SNCanNotAccessEquipment: "该序号不能使用该设备",
    GetTriggerHistory_Error: "呼叫取派送记录API时发生错误",
    Duplicate_Setting_Data: "预设路径设定重复",
    Setting_Number_Limit_Exceed: "预设路径设定 数量 达到设定上限",
    None_Data_Delete: "没有资料被删除",
    Material_Sync_To_PDM_Fail: "料号同步到PDM失败",
    Material_Do_Not_Have_BatchNumber_Setting: "料号没有批次号设定",
    MaterialPartNumber_Status_Disable: "料号状态停用",
    Response_Fomat_Error: "格式不正确",
    Equipmnet_Craft_Bind_Error: "设备工艺绑定错误",
    Template_Format_Error: "刀具模板格式错误",
    Craft_NO_ToolLIfeTemplate: "该设备对应工序无刀具寿命资料",
    Tool_Axis_Error: "系统(轴群)错误",
    Specification_Update_Error: "规范更新错误",
    Equip_Monitor_Setting_Name_Existed: "监控设定名称已存在",
    Equip_In_Monitor_Setting_Has_Existed_In_Same_Indicator_And_Immediate_Noti: "设备在该监控指标下已设定过即时通知",
    Equip_ID_Not_Exist: "设备ID不存在",
    Equip_Monitor_Setting_ID_Not_Existed: "监控设定ID不存在",
    CVUS_Error: "通用客制变数系统错误",
    CVUS_Setting_Not_Exist: "客制变数设定不存在",
    CVUS_Parameter_Validation_Fail: "CVUS通用参数验证失败",
    CVUS_SETTING_COUNT_LIMIT: "达到CVUS 设定数量上限",
    CVUS_VARTYPE_LENGTH_LIMIT: "vartype 参数超过长度限制",
    CVUS_Map_Diff_Set_Result: "不同设定结果",
    CVUS_Map_Error_Busy: "设备忙碌，无法设定",
    CVUS_Map_When_Get_Setting: "当取得设定时发生错误",
    CVUS_Map_Unsup_Var: "不支援的变数",
    CVUS_Map_Var_Addr: "不支援的变数指向",
    CVUS_Map_Unsup_Var_Tp: "不支援的变数类型",
    CVUS_Map_Unsup_Freq: "不支援的上传频率",
    CVUS_EventID_Not_Exist: "该派送事件不存在",
    CVM_Parameter_Validation_Fail: "客制变数修改参数验证失败",
    CVM_SETTING_COUNT_LIMIT: "达到CVM设定数量上限",
    CVM_VARTYPE_LENGTH_LIMIT: "CVM vartype 参数超过长度限制",
    CVM_Take_Event_ID: "CVM 服务取得派送ID错误",
    CVM_Different_Result: "CVM 有不同修改结果",
    CVM_Busy_Var_Modifying: "CVM执行失败，忙碌中，正在变更变数数值",
    CVM_Error_DataType_Trans_Error: "CVM执行失败，资料型别转型失败",
    CVM_Error_Unsupport_VarType: "CVM执行失败，不支援的变数类别",
    CVM_Error_Wrong_Var_Address: "CVM执行失败，变数位址不合法",
    CVM_Error_Unsupport_DataType: "CVM执行失败，不支援的型别代码",
    CVUS_Error_GroupSub_NotExist: "该群组相关资料不存在，有可能是设备ID不存在，有可能是该设备名称或者ID不存在",
    CVUS_Equip_Not_Support: "设备不支援群组订阅功能",
    CVUS_Error_DataType_Inconsistent: "资料型态不一致",
    CVUS_Error_Unsupport_DataType: "资料型态不支援",
    CVUS_PLC_Setting_Count_Limit: "PLC设备达数量设定上限",
    Part_Serial_Number_Error: "料件序号通用错误",
    Part_Serial_Number_Already_Bind_Part_Number: "料件序号已经绑在料号上了",
    Part_Serial_Number_Not_Found: "找不到该料件序号",
    Part_Serial_Number_Do_Not_Bind_Part_Number: "料件序号没有绑定的料号",
    Operation_Uuid_Already_Bind_Other_Part_Number: "该操作记录已经绑定在其他料号上了",
    Custom_Parameter_Already_Used_By_Part_Serial_Number_Setting: "序号自定义参数已经被序号设定所使用",
    Serial_Number_Rule_Setting_Name_Duplicate: "序号规则设定的名称重复",
    Serial_Number_Interval_Setting_Error: "流水号区间设定错误",
    Machine_Type_Exit_Error: "机台类别已存在",
    Cnc_Already_Bound: "控制器已绑定",
    Batch_Number_Error: "批次号通用错误",
    Batch_Number_Setting_Name_Duplicate: "批次号设定名称重复",
    Batch_Number_Setting_ID_Not_Exist: "批次号设定ID不存在",
    Batch_Number_Setting_Not_Enable: "批次号设定未启用",
    Batch_Number_Insufficient: "批次号数量不足",
    Batch_Number_Already_Bind_Other_Production_Order: "批次号已经绑定在其他工单上",
    Illegal_Batch_Number: "不合法的批次号",
    Batch_Number_Setting_Exceed_Max_Digit: "批次号设定超过最大位数",
    Message_Push_Error: "推播服务通用错误",
    Message_Push_Server_Not_Initialized: "推播服务尚未与伺服器做初始化连线设定",
    Message_Push_Mobile_Message_Excced: "推播服务手机提醒讯息达到上限",
    Message_Push_Server_Connect_Fail: "推播服务与推播伺服器连线失败",
    Message_Push_Emp_Not_Bind_APP: "推播服务要发送讯息的人员尚未绑定APP",
    Message_Push_Message_Setting_Not_Initialized: "推播服务手机提醒讯息设定尚未初始化开通",
    process_Template_No_Bound_Same_Material: "同一个物料只能绑定一个默认工艺模板",
    template_Name_Repeat: "已存在重复的工艺模板名称",
    current_Process_bad: "当前选择的工序有异常",
    Process_Template_Must_One_Process: "工艺模板下必须存在一个工序",
    Material_Not_Exists: "物料不存在",
    Template_Used: "工艺模板被工单引用，无法删除",
    Only_Need_One_Default: "此表单必须且只能有一个默认规则"
  },
  en: {
    System_Error: "System Error.",
    Service_Unavailable: "System service is suspended.",
    Remote_Service_Error: "Remote connection error.",
    IP_Limit: "IP limit cannot request this resource.",
    Illegal_Request: "Illegal request.",
    Token_Missing: "The source (token) parameter is missing.",
    Unsupport_Mediatype: "Unsupported MediaType.",
    Param_Error: "Parameter error, the content of the data or the number of codes you returned does not meet the specifications.",
    System_Busy: "System overload.",
    Job_Expired: "Execution timed out.",
    RPC_Error: "RPC error.",
    Partial_Data_Error: "Partial data error.",
    Time_Out: "Connection timed out.",
    Mail_Failed: "The mailing function is abnormal.",
    Decode_Failed: "Decryption function is abnormal.",
    WeChat_GetOpenID_Error: "WeChat get OpenID function abnormal.",
    SDK_Unsupport_Function: "SDK unsupport function.",
    API_Internet_Error: "Failed to connect to other API.",
    SMS_Failed: "SMS sending is abnormal. Please check whether the country code and phone number are entered correctly.",
    Insert_Problem_Type_Wrong: "Insert Error. The parameter type is incorrect.",
    Insert_Problem_KeyColumn_Exist: "The same primary key column already exists.",
    Update_Problem_Type_Wrong: "Update Error. The parameter type is incorrect.",
    Update_Problem_KeyColumn_Miss: "Missing primary key.",
    Select_Problem_No_Data: "Check no data.",
    Update_Error: "Update error.",
    Insert_Error: "Insert failed.",
    Upsert_Error: "Update insert failed.",
    Delete_Error: "Delete failed.",
    DBRelated_Error: "DB Related Error.",
    Data_Duplicate: "Data Redundancy",
    Password_Wrong: "Password Wrong.",
    No_Right_to_Access: "Insufficient permissions.",
    UserID_UnExist: "Account does not exist.",
    Account_Quit: "Account is disabled.",
    Verify_Fail: "Verification error.",
    ProcessOrder_Duplicate: "The process sub-work order is repeated",
    ID_SameAs_Password: "Account is equivalent to password.",
    Auth_Error: "Account authentication error.",
    Machine_Number_Limit: "Machine authorized number limit.",
    Token_Expired: "Login time limit expired, please refresh or resubmit the form.",
    Password_Need_Change: "The password must be changed (when the password is forgotten).",
    Cookie_Error: "Cookie verification error. Your login time limit may have expired, please login again.",
    WeChat_First_Login: "WeChat first login.",
    Token_Verify_Fail: "Token verification failed.",
    Option_Right_Invalid: "Insufficient Option right.",
    No_Right_to_Access_CNC: "No right to access CNC.",
    Mail_Verify_Fail: "The mail has not been verified.",
    No_Right_to_Access_Equipment: "Insufficient permission to other devices.",
    Equipment_Name_Duplicate: "Other equipment names are duplicated.",
    Software_Serial_Number_Valid: "The software serial number is illegal, the serial number used for direct networking cannot be used to use the SMB software serial number related API.",
    Input_Type_Wrong: "The parameter type is incorrect.",
    File_Not_Exist: "File does not exist.",
    File_Using_Conflict: "File usage conflict.",
    File_Not_ExistInRequest: "File does not exist in the parameter.",
    File_Upload_Number_Limit: "File upload number problem.",
    Oss_Upload_Fail: "Upload to OSS failed.",
    File_Size_Exceeded: "Single file size exceeds the upper limit.",
    Folder_Size_Exceeded: "The file size of a single folder exceeds the upper limit.",
    File_Extension_Invalid: "Illegal extension.",
    File_Delete_Fail: "Failed to delete file.",
    File_Related_Error: "File related error.",
    File_InUse_Error: "File is in use.",
    Folder_Not_Exist: "Folder does not exist.",
    Folder_InUse_Error: "Folder is in use.",
    Folder_Error: "Generic folder error message.",
    Partial_File_Fail: "Partial file failed.",
    OSS_Error: "OSS general error.",
    Connect_Broker_Failed: "Failed to connect to Broker.",
    Subscribe_Topic_Failed: "Subscription to topic failed.",
    Publish_Topic_Failed: "Publish topic failed.",
    Duplicate_Subscribe_Topic: "Duplicate subscription topic.",
    Not_Subscribe_Topic_Yet: "Not yet subscribed to this topic.",
    Unsubscribe_Topic_Failed: "Unsubscribe topic failed.",
    DisConnect_Broker_Failed: "Broker failed to disconnect.",
    CNC_MQTT_Error: "General controller MQTT related error.",
    CNC_Offline: "Controller is offline.",
    CNC_Busy: "The controller is busy.",
    CNC_Busy_MQTT: "The controller is busy due to MQTT instructions.",
    SMB_MQTT_Error: "General SMB MQTT related errors.",
    SMB_Offline: "SMB offline.",
    SMB_Busy: "SMB is busy.",
    SMB_Busy_MQTT: "SMB is busy because of MQTT.",
    Client_Already_Connect: "A client with the same information is already connected",
    CNC_Error: "controller general error code.",
    CNC_Not_Regist: "The controller has not been registered.",
    CNC_Already_Decode: "The check code corresponding to this controller has been successfully decrypted.",
    CNC_Already_Bind_SynFactory: "The controller has been registered and bound to other user.",
    CNC_Name_Duplicate: "The controller name of the end user is duplicated.",
    CNC_Connection_Full: "The number of connections for the end user has reached the upper limit.",
    CNC_Not_Binding: "The controller is not bound by any terminal.",
    CNC_Disk_Not_Enough: "Not enough CNC disk",
    CNC_Dispatch_Type: "The CNC dispatch type problem (for example: the parameter is incorrect)",
    CNC_Busy_FileRelated: "The CNC is busy with file related matters",
    Robot_CNC_Direct_Dispatch_Deny: "Robot CNC is not allowed to receive dispatches",
    CNC_Busy_LogBackup: "The controller is busy with log backup related matters",
    CNC_Disconnected: "The controller is offline, unable to shake hands",
    CNC_Invalid_BindingType: "The controller binding type is not applicable, such as some functions can only be used by directly connected machines",
    CNC_Busy_ReportWorkRelated: "The controller is busy and cannot modify the reporting method",
    CNC_Invalid_Brand: "The controller brand is not applicable, such as some functions can only be used by the new generation brand",
    CNC_Check_Connection: "Invalid controller or connection problem",
    Decode_Error: "Serial number or check code input error.",
    Decode_Illegal: "This check code or decryption behavior is abnormal, please contact the new generation for further confirmation.",
    Subaccount_Auth_Illegal: "You do not have permission, please contact your machine factory manager.",
    VerifyCode_Illegal: "Check code exception.",
    SN_Not_Found: "No such serial number found in the database.",
    Decode_DataBase_Action_Error: "Decode database operation error, please contact New Generation for further confirmation.",
    Remote_Decode_Error: "Remote decryption failed.",
    CNCType_Model_Not_Found: "Check without controller model or controller type.",
    Wechat_Error: "Wechat error.",
    SubAccount_Multi_Wechat_Bind: "There are multiple WeChat bindings for sub-accounts.",
    MotherAccount_Multi_Wechat_Bind: "The parent account has multiple groups for WeChat binding.",
    Production_Plan_Error: "Production plan management error.",
    Production_Order_Duplicate: "Production order number duplicate.",
    Order_Duplicate: "Order duplicate or inconsistent order Number information.",
    InValid_WorkOrderID: "The sub production order number is invalid. (It does not belong to the account or does not exist)",
    InValid_CNC_ID: "Invalid CNC ID (It may not belong to the account or does not exist at all)",
    InValid_ExceptedStartTime_Parameter: "The start time of the production order number is incorrect",
    Out_Of_Number: "The number system found that the available numbers in the specification are used up",
    Production_Order_Not_Same_Order: "Production order number already exists, corresponding to a different order number error.",
    Work_Order_Inconsistency: "The sub-work order already exists, the machine ID and process are the same, but other fields (such as the number of required workpieces) are different",
    PLM_Data_Inconsistent: "Inconsistent with the PLM data",
    Work_Order_Comes_From_OT: "The source of the sub-work order is the error code of OT",
    InValid_ProductionOrderID: "The work order ID is invalid (does not belong to the user or does not exist)",
    PLM_CraftPath_Info_Inconsistent: "Inconsistent with the craft path information of the craft package",
    PLM_ProdctionProcess_Info_Inconsistent: "Inconsistent with the process information of the process package",
    PLM_Machine_Info_Inconsistent: "Inconsistent with the machine information of the craft package",
    InValid_Shift_ID: "Invalid shift ID",
    InValid_Emp_ID: "Invalid employee ID",
    Part_Serial_Number_In_Use: "The serial number has been used",
    Part_Serial_Number_Process_Lock: "Someone is accessing the serial number",
    Serial_Number_Count_Setting_Conflict: "Number of SN to be taken does not match the setting",
    Insufficient_Number: "Insufficient number of remaining numbers",
    Work_Order_Status_Error: "Work order status error",
    Part_Serial_Number_Length_Limit: "The length of the serial number is too long",
    Duplicate_SN_List: "The serial number in the list number is repeated",
    Work_Order_Duplicate_Start: "The sub-work order starts repeatedly within one minute",
    Work_Order_Start_Fail: "Failed to start sub-work order",
    Work_Order_Suspend_Fail: "The sub-work order suspend processing failed",
    Work_Order_Close_Fail_But_Suspend_Success: "Failed to close the sub-work order, but suspend processing successfully",
    Work_Order_Part_Count_Not_Fulfill: "The sub-work order partCountRequired has not been completed and cannot be completed",
    Work_Order_Start_Switch_Fail: "Failed to change the order when the sub-work order started",
    Duplicate_Production_Order_List: "Duplicate work orders in the list",
    Work_order_Can_not_Direct_Start_work: "The sub-work order cannot start directly",
    Unbind_Part_Serial_Number_When_Start_work: "The work order in processing cannot be unbind",
    InValid_Part_Serial_Number: "Invalid serial number",
    Machine_Send_File_When_Start_Work: "The machine is in the process of starting work, unable to start work",
    Serial_Number_Bind_Different_Part_Number: "The serial number is bound to a different part number",
    Need_Part_Serial_Number_Export_Time: "The serial number of the export time already exists, and the export time of the serial number is required after the update",
    Shift_Error: "Shift error",
    Employee_Error: "Employee error",
    Shift_Pattern_Not_Exist: "Shift pattern does not exist",
    Same_Pattern_System_Exist: "The shift with the same shift pattern already exists",
    Pattern_Shift_Number_Conflict: "The number of shifts does not match the shift pattern",
    Shift_Time_Overlap: "Shift time overlap",
    Shift_Time_Sum_Exceed: "The shift time interval exceeds the upper limit (one day)",
    Shift_Start_End_Time_Conflict: "The shift start time is greater than or equal to the end time",
    Shift_System_Not_Exist: "The actual shift system does not exist",
    Shift_ID_Shift_System_Conflict: "This shift name does not belong to this actual shift",
    Duplicate_Dept: "Duplicate department name",
    Success: "Success",
    Work_Report_Review_Error: "Review failed",
    Wrong_Work_Quantity: "The number of work reports is incorrect, and the quantity is stuck",
    Field_Count_Max: "Too many custom fields",
    Field_Name_Repeat: "Duplicate custom field names",
    Material_Error: "Material-related errors",
    MaterialPartNumber_Invalid: "The material part number is invalid",
    MaterialPartNumber_Duplicated: "Material Part Number Duplicated",
    MaterialType_Duplicated: "Material Type Duplicated",
    MaterialPartNumber_Not_Found: "The material part number does not exist",
    Enter_The_Final_Category: "The material category is not the final level",
    Material_Category_Does_Not_Exist: "The material category does not exist",
    MaterialBOM_Child_Duplicated_Process: "The process names of the same sub item cannot be repeated",
    At_Least_One_Line_Information_Is_Required: "At least one line of sub item information is required",
    MaterialBOM_Exist: "BOM already exists",
    MaterialBOM_Child_Relation_Invalid: "BOM child item is invalid",
    MaterialBOM_RelationShip_Invalid: "There cannot be other BOM tables that have the opposite relationship between parent and child materials",
    MaterialBOM_Self_Contained: "Parent and child materials cannot be the same",
    MaterialBOM_Not_Exist: "BOM does not exist",
    MaterialBOM_Bulk_Insert_Exceed: "Exceeded batch import quantity",
    MaterialBOM_Version_Not_Exist: "BOM version does not exist",
    MaterialType_Is_Used: "This material type has already been used and cannot be deleted",
    Production_Organization_Code_Repeat: "Production organization code repeated",
    Production_Organization_Name_Repeat: "Production organization name repeated",
    Doc_Field_Name_Duplicate: "Duplicate custom field names",
    Doc_Code_Invalid: "Document coding error",
    Doc_Field_Type_ID_Invalid: "Custom field type error",
    Doc_Custom_Query_Status_Error: "Query status error",
    Doc_Custom_ID_Invalid: "Custom field ID error",
    Doc_Custom_Enabled_Exceed: "The number of custom fields exceeds the limit",
    Doc_Custom_Value_Required: "Custom fields are required",
    Not_The_LowestLevel_Organization: "Not the lowest level organization",
    Equip_In_Other_Work: "The device has already been bound to another workstation",
    Work_In_Other_Equip: "The workstation has already been bound to other devices",
    Production_Work_Code_Repeat: "Duplicate workstation code",
    Production_Work_Name_Repeat: "Duplicate workstation name",
    ProductNumberIsRequired: "Product part number is required",
    ProductRouteNameIsRequired: "Process path name is required",
    IsDefaultRouteIsRequired: "Is it required for the preset process path",
    ProcessOrderIsRequired: "Process sequence is required",
    ProcessNumberIsRequired: "Process code is required",
    ProcessNameIsRequired: "Process name is required",
    ProcessTypeIsRequired: "Process type is required",
    MakeTypeIsRequired: "Manufacturing type is required",
    ResourceTypeIsRequired: "Resource type is required",
    ResourceNameIsRequired: "Resource name is required",
    IsDefaultResourceIsRequired: "Is it required for preset resources",
    DefaultIsCriticalProcessIsRequired: "Is the preset required for critical processes",
    DocCustomValueRequired: "Customization of documents is mandatory",
    NotFindCustomAttributeId: "Custom attribute id not found",
    NotFindProductNumberInCloud: "Cannot find part number in master data",
    IsDisbledInCloud: "The part number has been deactivated in the master data",
    NotFindAttributeIdInTypeAttribute: "The custom attribute ID does not belong to the PLM object type",
    NotFindProductNumber: "Cannot find part number",
    NotFindProcessNumber: "Process code not found",
    NotFindResourceName: "The resource name cannot be found",
    NotFindProcessType: "Cannot find the process type",
    NotFindBomVersion: "Cannot find the Bom version",
    IsDisabledResourceInCloud: "The resource has been deactivated",
    NotFindProcessGroupId: "Cannot find the process group ID",
    NotFindCustomFormId: "The custom form ID cannot be found",
    DocCustomIdInvalid: "Custom field ID is illegal",
    DocCustomDocCodeInvalid: "Illegal document type",
    CustomValueLengthError: "Custom attribute value length error",
    MaxProcessOrderError: "Process sequence exceeds the maximum value",
    MinProcessOrderError: "The process sequence is below the minimum value",
    MaxProductNameLengthError: "The length of the process path name exceeds the maximum value",
    MaxProcessNumberLengthError: "The length of the process code exceeds the maximum value",
    MaxProcessNameLengthError: 'The length of the process name exceeds the maximum value"',
    MaxProductRouteRemarkLengthError: "The length of the process path remark exceeds the maximum value of 250 characters",
    DocCustomValueTextTooLang: "Custom text cannot exceed 50 characters",
    DocCustomValueNumberTooLang: "Custom numbers cannot exceed 15 characters",
    DulicateDefaultRoute: "This product already has a preset path",
    DuplicateProcessOrder: "Repetition of process sequence",
    DuplicateRouteName: "Duplicate path names",
    DuplicateDefaultResource: "This path process already has preset resources",
    DuplicateResource: "There cannot be duplicate resources in a path process",
    DuplicateProcessNumber: "Process code already exists",
    DuplicateResourceByPref: "The same process code cannot have duplicate resources",
    DuplicateDefaultResourcePref: "There are already duplicate preset resources under the same process code",
    DifferentProcessNameInNumber: "The process names under the same process code cannot be different",
    DifferentProcessTypeInNumber: "The process types under the same process code cannot be different",
    DifferentIsDefaultInRouteName: "The same path name, the preset path cannot be different",
    DifferentCustomValueForPrdouct: "Custom attribute values for the same part number cannot be different",
    DifferentCustomValueForRouteVersion: "Custom attributes with the same part number and path name cannot be different",
    ErrorCustomOptionValue: "Incorrect custom option value",
    ErrorUnsignedIntValue: "Incorrect positive integer value, please check if the value is a positive integer",
    ErrorDefaultRoute: "Incorrect preset path setting",
    ErrorMakeType: "Wrong manufacturing type",
    ErrorResourceType: "Wrong resource type",
    DifferentCustomValueForRouteProcess: "The custom attribute values for the same part number, path name, and process sequence cannot be different",
    DifferentProcessNumber: "The process codes for the same part number, path name, and process sequence cannot be different",
    DifferentMakeType: "The manufacturing types of the same part number, path name, and process sequence cannot be different",
    DifferentImportTime: "The loading time for the same part number, path name, and process sequence cannot be different",
    DifferentExportTime: "The cutting time for the same part number, path name, and process sequence cannot be different",
    DifferentMinTransferCount: "The minimum number of transferred items for the same part number, path name, and process sequence cannot be different",
    DifferentMakeTypeInNumber: "The manufacturing types under the same process code cannot be different",
    DifferentImportTimeInNumber: "The feeding time under the same process code cannot be different",
    DifferentExportTimeInNumber: "The cutting time under the same process code cannot be different",
    DifferentMinTransferCountInNumber: "The minimum number of transferred items under the same process code cannot be different",
    DifferentCustomValueForProcess: "The custom attribute values of the same process code cannot be different",
    DifferentBomVersion: "The same part number, path name, and Bom version cannot be different",
    ErrorWorkingHourUnit: "Wrong type of working hour unit",
    ErrorResourceTimeUnit: "Wrong resource work unit type",
    DocCustomValueLinkInvalid: "Custom hyperlink filling is illegal",
    DocCustomRadioInvalid: "Custom single choice filling is illegal",
    DocCustomCheckBoxInvalid: "Custom multiple choice filling is illegal",
    DocCustomDateInvalid: "Illegal custom time filling",
    DocCustomDateListInvalid: "Illegal filling of custom time interval",
    ImportError: "Import Error",
    SystemError: "System Error",
    Level_Exceed_Maximum_Setting: "Level exceed maximum setting",
    Production_Organization_Have_Work: "There are bound workstations under the organization",
    Have_Other_Input_Flag: "There are other open investment markers",
    Have_Other_Output_Flag: "There are other enabled output tags",
    Settings_With_Wrong: 'There is a conflict here, and it is not possible to simultaneously activate both "report work directly without starting" and "start card control"',
    System_Number_Name_Repeat: "Duplicate number name",
    System_Number_Prefix_Repeat: "Duplicate number prefix",
    Exception_Project_Not_Bound_Rule: "Exception item not bound with exception rule",
    Exception_Class_Name_Duplicate: "Duplicate name of exception rule",
    Exception_Review_Type_Invalid: "Abnormal audit type illegal",
    Exception_Notice_Type_Invalid: "Illegal abnormal notification type",
    Exception_Project_Name_Duplicate: "Duplicate abnormal project name",
    Exception_Colour_Duplicate: "Abnormal color repetition",
    Exception_Project_Calling: "In the process of handling abnormal projects",
    Exception_Level_Using: "Abnormal level in use",
    Exception_Call_Status_Error: "Abnormal call status error",
    Exception_Call_Already_Processed: "The abnormal call has been processed",
    Exception_Call_Insufficient_Permissions: "No authority to handle this abnormal call",
    Invalid_Superior_Organization: "The superior organization is unreasonable, please check",
    Settings_With_Wrong_Machine_Turn: 'There is a conflict here, and it is not possible to simultaneously activate both "Report Work Without Starting" and "Report Work with Machine Adjustment"',
    Higher_Level_Organization_Needs_To_Be_Consistent: "Higher level organization needs to be consistent",
    Tag_Over_Count: "Exceeding the number of tags that can be bound to the work order",
    Data_Not_Exists: "Data does not exist",
    Encoding_Exceeds_Upper_Limit: "The coding will exceed the upper limit set by the system. Please go to the numbering rule setting in the factory modeling",
    Mobile_Message_Publish_Error: "Mobile message publish error",
    App_Version_Not_Null: "app-version not null",
    App_Version_Error: "app-version input error",
    TenantID_Not_Null: "tenant-id not null",
    System_DB_Inner_Error: "System error, exception occurred inside DB",
    Call_API_Exception: "An error occurred while calling the API",
    DB_Number_Max: "DB Number Max",
    Software_Serial_Number_Expired: "Software serial number expired",
    Login_All_SN_Invalid_Admin: "Login failed because all software serial numbers have expired or do not exist. The login user is the Admin account",
    Login_All_SN_Invalid_Not_Admin: "Login failed because all software serial numbers have expired or do not exist, and the login user is a non-Admin account",
    Input_Size_Exceeded: "Too many input parameters",
    Input_Param_Conflict: "Input parameter conflict",
    Search_Param_Unsupport: "The parameter or parameter search method to be searched is not supported",
    CNC_Status_Disable: "The device status is disabled",
    CNC_Status_Active: "The device status is enabled",
    Work_Time_Setting_Invalid: "Working time setting is incorrect",
    Invalid_Equipment_Group: "Invalid equipment group ID",
    Invalid_ProcessOrder_Status: "Illegal process order status",
    Invalid_Equip_Resource: "Illegal equipment information, the cluster and the machine must be filled in",
    Process_Order_Not_Exist: "Process work order does not exist",
    ProductionOrder_Not_Exist: "The work order does not exist",
    Production_Count_Belong_To_Failed: "Product temporary quantity attribution failed",
    Work_Order_Not_Exist: "Work order sub-work order does not exist",
    Work_Order_Not_Select_EquipID: "The machine is not selected for the work station sub-work order",
    Wrong_Write_Custom_Data: "Manual reporting successful, custom form data filling failed",
    Wrong_Relate_Work_report: "The custom form data was filled in successfully, but the associated work report record failed",
    ProductionOrder_ProcessOrder_RequiredThroughput_Inconsistent: "The number of required workpieces between the work order and the process sub-work order is inconsistent",
    Null_Custom_Data: "No custom form data",
    Wrong_Custom_Form_Id: "The custom form ID does not exist or is disabled",
    Work_Report_Review_Setting_Error: "Work reporting review is enabled, illegal manual reporting",
    WorkOrder_RequiredThroughput_Error: "Sub-work order required throughput parameter error",
    Break_Time_Out_Of_Range: "This break time beyond the shift interval",
    FileDispatch_Error: "File delivery general error code",
    TakeEvent_ID_Error: "Error taking event code",
    Service_Original_Connect_Error: "Error in connecting native SynFactory API",
    IsProxyCheck_Error: "An error occurred while confirming whether it is a proxy",
    IsCNCIdentityValid_Check_Error: "An error occurred while confirming whether the CNC certification information is correct",
    CanSNAccessEquipment_Check_Error: "An error occurred while confirming whether the software serial number can use the device",
    SNCanNotAccessEquipment: "This serial number cannot use this device",
    GetTriggerHistory_Error: "An error occurred while calling the API to get the dispatch record",
    Duplicate_Setting_Data: "Duplicate default path settings",
    Setting_Number_Limit_Exceed: "The number of default path settings has reached the setting upper limit",
    None_Data_Delete: "No data was deleted",
    Material_Sync_To_PDM_Fail: "Failed to synchronize material number to PDM",
    Material_Do_Not_Have_BatchNumber_Setting: "The material number does not have a batch number setting",
    MaterialPartNumber_Status_Disable: "Material number status disabled",
    Response_Fomat_Error: "Incorrect format",
    Equipmnet_Craft_Bind_Error: "Equipment craft binding error",
    Template_Format_Error: "Tool template format error",
    Craft_NO_ToolLIfeTemplate: "There is no tool life data for the corresponding process of this equipment",
    Tool_Axis_Error: "System (axis group) error",
    Specification_Update_Error: "Specification update error",
    Equip_Monitor_Setting_Name_Existed: "Monitoring setting name already exists",
    Equip_In_Monitor_Setting_Has_Existed_In_Same_Indicator_And_Immediate_Noti: "The device has set up real-time notification under this monitoring indicator",
    Equip_ID_Not_Exist: "Device ID does not exist",
    Equip_Monitor_Setting_ID_Not_Existed: "Monitoring setting ID does not exist",
    CVUS_Error: "General custom variable system error",
    CVUS_Setting_Not_Exist: "Custom variable setting does not exist",
    CVUS_Parameter_Validation_Fail: "CVUS general parameter validation failed",
    CVUS_SETTING_COUNT_LIMIT: "CVUS setting limit reached",
    CVUS_VARTYPE_LENGTH_LIMIT: "The vartype parameter exceeds the length limit",
    CVUS_Map_Diff_Set_Result: "Different setting results",
    CVUS_Map_Error_Busy: "The device is busy and cannot be set",
    CVUS_Map_When_Get_Setting: "An error occurred when getting the setting",
    CVUS_Map_Unsup_Var: "Unsupported variable",
    CVUS_Map_Var_Addr: "Unsupported variable pointer",
    CVUS_Map_Unsup_Var_Tp: "Unsupported variable type",
    CVUS_Map_Unsup_Freq: "Unsupported upload frequency",
    CVUS_EventID_Not_Exist: "The dispatch event does not exist",
    CVM_Parameter_Validation_Fail: "Custom variable modification parameter validation failed",
    CVM_SETTING_COUNT_LIMIT: "The upper limit of the number of CVM settings has been reached",
    CVM_VARTYPE_LENGTH_LIMIT: "CVM vartype parameter exceeds length limit",
    CVM_Take_Event_ID: "The CVM service got a delivery ID error",
    CVM_Different_Result: "CVM has different modification results",
    CVM_Busy_Var_Modifying: "CVM execution failed, busy, changing variable value",
    CVM_Error_DataType_Trans_Error: "CVM execution failed, data type transformation failed",
    CVM_Error_Unsupport_VarType: "CVM execution failed, unsupported variable type",
    CVM_Error_Wrong_Var_Address: "CVM execution failed, the variable address is invalid",
    CVM_Error_Unsupport_DataType: "CVM execution failed, unsupported type code",
    CVUS_Error_GroupSub_NotExist: "The group-related information does not exist, it may be that the device ID does not exist, it may be that the device name or ID does not exist",
    CVUS_Equip_Not_Support: "The device does not support the group subscription function",
    CVUS_Error_DataType_Inconsistent: "Data type is inconsistent",
    CVUS_Error_Unsupport_DataType: "Unsupported data type",
    CVUS_PLC_Setting_Count_Limit: "PLC device reaches the setting upper limit",
    Part_Serial_Number_Error: "General error of material serial number",
    Part_Serial_Number_Already_Bind_Part_Number: "The serial number of the material has been bound to the material number",
    Part_Serial_Number_Not_Found: "The part serial number cannot be found",
    Part_Serial_Number_Do_Not_Bind_Part_Number: "The material part serial number does not have a bound material number",
    Operation_Uuid_Already_Bind_Other_Part_Number: "This operation record has been bound to other material numbers",
    Custom_Parameter_Already_Used_By_Part_Serial_Number_Setting: "The serial number custom parameter has been used by the serial number setting",
    Serial_Number_Rule_Setting_Name_Duplicate: "The name of the serial number rule setting is duplicated",
    Serial_Number_Interval_Setting_Error: "Serial number interval setting error",
    Machine_Type_Exit_Error: "Machine type already exists",
    Cnc_Already_Bound: "Controller is bound",
    Batch_Number_Error: "Batch number error.",
    Batch_Number_Setting_Name_Duplicate: "Duplicate batch number setting name.",
    Batch_Number_Setting_ID_Not_Exist: "The batch number setting ID does not exist.",
    Batch_Number_Setting_Not_Enable: "Batch number setting is not enabled.",
    Batch_Number_Insufficient: "Insufficient batch number.",
    Batch_Number_Already_Bind_Other_Production_Order: "The batch number has been bound to other work orders.",
    Illegal_Batch_Number: "Illegal batch number",
    Batch_Number_Setting_Exceed_Max_Digit: "The batch number setting exceeds the maximum number of digits.",
    Message_Push_Error: "Push service general error",
    Message_Push_Server_Not_Initialized: "The push service has not yet initialized the connection settings with the server",
    Message_Push_Mobile_Message_Excced: "The push service mobile phone reminder message has reached the upper limit",
    Message_Push_Server_Connect_Fail: "The connection between push service and push server failed",
    Message_Push_Emp_Not_Bind_APP: "The person to whom the push service wants to send messages has not been bound to the APP",
    Message_Push_Message_Setting_Not_Initialized: "The push service mobile phone reminder message setting has not been initialized and activated",
    process_Template_No_Bound_Same_Material: "Only one default process template can be bound to the same material",
    template_Name_Repeat: "Duplicate process template names already exist",
    current_Process_bad: "The currently selected process has an exception",
    Process_Template_Must_One_Process: "There must be a process under the process template",
    Material_Not_Exists: "The material does not exist",
    Template_Used: "The process template is referenced by the work order and cannot be deleted",
    Only_Need_One_Default: "Only one default rule is allowed"
  }
};
console.log("elementZhCn:", _n);
console.log("zhCnFiles:", $n);
const _xe = {
  "zh-cn": {
    ...$n,
    ...Tt["zh-cn"],
    el: _n
  },
  "zh-tw": {
    ...gxe,
    ...Tt["zh-tw"],
    el: la
  },
  en: {
    ...Fse,
    ...Tt.en,
    el: ca
  }
}, hxe = Js({
  locale: localStorage.getItem("lang") || "zh-cn",
  fallbackLocale: "zh-cn",
  silentTranslationWarn: !0,
  missingWarn: !1,
  silentFallbackWarn: !0,
  fallbackWarn: !1,
  messages: _xe
});
export {
  ca as E,
  hxe as i,
  Qt as u
};
