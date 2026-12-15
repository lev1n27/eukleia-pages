function _g(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Yu = { exports: {} }, dl = {}, Gu = { exports: {} }, nt = {};
var a1;
function Rg() {
  if (a1) return nt;
  a1 = 1;
  var r = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), a = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.provider"), p = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), g = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), x = /* @__PURE__ */ Symbol.for("react.lazy"), v = Symbol.iterator;
  function k(S) {
    return S === null || typeof S != "object" ? null : (S = v && S[v] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var E = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, C = Object.assign, b = {};
  function T(S, L, M) {
    this.props = S, this.context = L, this.refs = b, this.updater = M || E;
  }
  T.prototype.isReactComponent = {}, T.prototype.setState = function(S, L) {
    if (typeof S != "object" && typeof S != "function" && S != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, S, L, "setState");
  }, T.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function F() {
  }
  F.prototype = T.prototype;
  function G(S, L, M) {
    this.props = S, this.context = L, this.refs = b, this.updater = M || E;
  }
  var $ = G.prototype = new F();
  $.constructor = G, C($, T.prototype), $.isPureReactComponent = !0;
  var V = Array.isArray, _ = Object.prototype.hasOwnProperty, J = { current: null }, te = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Z(S, L, M) {
    var B, K = {}, re = null, oe = null;
    if (L != null) for (B in L.ref !== void 0 && (oe = L.ref), L.key !== void 0 && (re = "" + L.key), L) _.call(L, B) && !te.hasOwnProperty(B) && (K[B] = L[B]);
    var de = arguments.length - 2;
    if (de === 1) K.children = M;
    else if (1 < de) {
      for (var ce = Array(de), ge = 0; ge < de; ge++) ce[ge] = arguments[ge + 2];
      K.children = ce;
    }
    if (S && S.defaultProps) for (B in de = S.defaultProps, de) K[B] === void 0 && (K[B] = de[B]);
    return { $$typeof: r, type: S, key: re, ref: oe, props: K, _owner: J.current };
  }
  function X(S, L) {
    return { $$typeof: r, type: S.type, key: L, ref: S.ref, props: S.props, _owner: S._owner };
  }
  function z(S) {
    return typeof S == "object" && S !== null && S.$$typeof === r;
  }
  function U(S) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(M) {
      return L[M];
    });
  }
  var H = /\/+/g;
  function ue(S, L) {
    return typeof S == "object" && S !== null && S.key != null ? U("" + S.key) : L.toString(36);
  }
  function se(S, L, M, B, K) {
    var re = typeof S;
    (re === "undefined" || re === "boolean") && (S = null);
    var oe = !1;
    if (S === null) oe = !0;
    else switch (re) {
      case "string":
      case "number":
        oe = !0;
        break;
      case "object":
        switch (S.$$typeof) {
          case r:
          case i:
            oe = !0;
        }
    }
    if (oe) return oe = S, K = K(oe), S = B === "" ? "." + ue(oe, 0) : B, V(K) ? (M = "", S != null && (M = S.replace(H, "$&/") + "/"), se(K, L, M, "", function(ge) {
      return ge;
    })) : K != null && (z(K) && (K = X(K, M + (!K.key || oe && oe.key === K.key ? "" : ("" + K.key).replace(H, "$&/") + "/") + S)), L.push(K)), 1;
    if (oe = 0, B = B === "" ? "." : B + ":", V(S)) for (var de = 0; de < S.length; de++) {
      re = S[de];
      var ce = B + ue(re, de);
      oe += se(re, L, M, ce, K);
    }
    else if (ce = k(S), typeof ce == "function") for (S = ce.call(S), de = 0; !(re = S.next()).done; ) re = re.value, ce = B + ue(re, de++), oe += se(re, L, M, ce, K);
    else if (re === "object") throw L = String(S), Error("Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead.");
    return oe;
  }
  function O(S, L, M) {
    if (S == null) return S;
    var B = [], K = 0;
    return se(S, B, "", "", function(re) {
      return L.call(M, re, K++);
    }), B;
  }
  function R(S) {
    if (S._status === -1) {
      var L = S._result;
      L = L(), L.then(function(M) {
        (S._status === 0 || S._status === -1) && (S._status = 1, S._result = M);
      }, function(M) {
        (S._status === 0 || S._status === -1) && (S._status = 2, S._result = M);
      }), S._status === -1 && (S._status = 0, S._result = L);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var W = { current: null }, I = { transition: null }, Y = { ReactCurrentDispatcher: W, ReactCurrentBatchConfig: I, ReactCurrentOwner: J };
  function ne() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return nt.Children = { map: O, forEach: function(S, L, M) {
    O(S, function() {
      L.apply(this, arguments);
    }, M);
  }, count: function(S) {
    var L = 0;
    return O(S, function() {
      L++;
    }), L;
  }, toArray: function(S) {
    return O(S, function(L) {
      return L;
    }) || [];
  }, only: function(S) {
    if (!z(S)) throw Error("React.Children.only expected to receive a single React element child.");
    return S;
  } }, nt.Component = T, nt.Fragment = a, nt.Profiler = c, nt.PureComponent = G, nt.StrictMode = o, nt.Suspense = g, nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Y, nt.act = ne, nt.cloneElement = function(S, L, M) {
    if (S == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + S + ".");
    var B = C({}, S.props), K = S.key, re = S.ref, oe = S._owner;
    if (L != null) {
      if (L.ref !== void 0 && (re = L.ref, oe = J.current), L.key !== void 0 && (K = "" + L.key), S.type && S.type.defaultProps) var de = S.type.defaultProps;
      for (ce in L) _.call(L, ce) && !te.hasOwnProperty(ce) && (B[ce] = L[ce] === void 0 && de !== void 0 ? de[ce] : L[ce]);
    }
    var ce = arguments.length - 2;
    if (ce === 1) B.children = M;
    else if (1 < ce) {
      de = Array(ce);
      for (var ge = 0; ge < ce; ge++) de[ge] = arguments[ge + 2];
      B.children = de;
    }
    return { $$typeof: r, type: S.type, key: K, ref: re, props: B, _owner: oe };
  }, nt.createContext = function(S) {
    return S = { $$typeof: p, _currentValue: S, _currentValue2: S, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, S.Provider = { $$typeof: d, _context: S }, S.Consumer = S;
  }, nt.createElement = Z, nt.createFactory = function(S) {
    var L = Z.bind(null, S);
    return L.type = S, L;
  }, nt.createRef = function() {
    return { current: null };
  }, nt.forwardRef = function(S) {
    return { $$typeof: m, render: S };
  }, nt.isValidElement = z, nt.lazy = function(S) {
    return { $$typeof: x, _payload: { _status: -1, _result: S }, _init: R };
  }, nt.memo = function(S, L) {
    return { $$typeof: y, type: S, compare: L === void 0 ? null : L };
  }, nt.startTransition = function(S) {
    var L = I.transition;
    I.transition = {};
    try {
      S();
    } finally {
      I.transition = L;
    }
  }, nt.unstable_act = ne, nt.useCallback = function(S, L) {
    return W.current.useCallback(S, L);
  }, nt.useContext = function(S) {
    return W.current.useContext(S);
  }, nt.useDebugValue = function() {
  }, nt.useDeferredValue = function(S) {
    return W.current.useDeferredValue(S);
  }, nt.useEffect = function(S, L) {
    return W.current.useEffect(S, L);
  }, nt.useId = function() {
    return W.current.useId();
  }, nt.useImperativeHandle = function(S, L, M) {
    return W.current.useImperativeHandle(S, L, M);
  }, nt.useInsertionEffect = function(S, L) {
    return W.current.useInsertionEffect(S, L);
  }, nt.useLayoutEffect = function(S, L) {
    return W.current.useLayoutEffect(S, L);
  }, nt.useMemo = function(S, L) {
    return W.current.useMemo(S, L);
  }, nt.useReducer = function(S, L, M) {
    return W.current.useReducer(S, L, M);
  }, nt.useRef = function(S) {
    return W.current.useRef(S);
  }, nt.useState = function(S) {
    return W.current.useState(S);
  }, nt.useSyncExternalStore = function(S, L, M) {
    return W.current.useSyncExternalStore(S, L, M);
  }, nt.useTransition = function() {
    return W.current.useTransition();
  }, nt.version = "18.3.1", nt;
}
var c1;
function Id() {
  return c1 || (c1 = 1, Gu.exports = Rg()), Gu.exports;
}
var u1;
function Ag() {
  if (u1) return dl;
  u1 = 1;
  var r = Id(), i = /* @__PURE__ */ Symbol.for("react.element"), a = /* @__PURE__ */ Symbol.for("react.fragment"), o = Object.prototype.hasOwnProperty, c = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(m, g, y) {
    var x, v = {}, k = null, E = null;
    y !== void 0 && (k = "" + y), g.key !== void 0 && (k = "" + g.key), g.ref !== void 0 && (E = g.ref);
    for (x in g) o.call(g, x) && !d.hasOwnProperty(x) && (v[x] = g[x]);
    if (m && m.defaultProps) for (x in g = m.defaultProps, g) v[x] === void 0 && (v[x] = g[x]);
    return { $$typeof: i, type: m, key: k, ref: E, props: v, _owner: c.current };
  }
  return dl.Fragment = a, dl.jsx = p, dl.jsxs = p, dl;
}
var d1;
function zg() {
  return d1 || (d1 = 1, Yu.exports = Ag()), Yu.exports;
}
var n = zg(), A = Id();
const Bg = (r) => (r.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function Pg(r, i, a = []) {
  if (i == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: Bg(r),
    size: 24,
    node: i,
    ...a.length > 0 ? { aliases: a } : {}
  };
}
const Dg = (r) => {
  let i = "", a = !1;
  for (const o of r) {
    if (o === "-" || o === "_" || o <= " ") {
      a = i.length > 0;
      continue;
    }
    i.length === 0 ? i += o.toLowerCase() : i += a ? o.toUpperCase() : o, a = !1;
  }
  return i;
}, Og = (r) => {
  const i = Dg(r);
  return i.charAt(0).toUpperCase() + i.slice(1);
}, Cd = (...r) => {
  const i = /* @__PURE__ */ new Set();
  for (const a of r)
    if (typeof a == "string")
      for (const o of a.split(/\s+/))
        o && i.add(o);
  return [...i].join(" ");
}, hi = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
function Ku(r) {
  return r != null;
}
function Ig(r, i = {}) {
  const a = i.attributeNames ?? {}, o = (k) => a[k] ?? k, c = r.size ?? r.width ?? hi.width, d = r.size ?? r.height ?? hi.height, p = r.aliases?.filter((k) => typeof k == "string" && k.trim() !== "").map((k) => `lucide-${k}`) ?? [], m = [...r.name ? [`lucide-${r.name}`] : [], ...p], g = i.className?.split(" ").filter(Boolean) ?? [], y = i.includeDefaultClasses === !1 ? Cd(...g) : Cd("lucide", ...m, ...g);
  let x = i.strokeWidth ?? hi["stroke-width"];
  if (i.absoluteStrokeWidth) {
    const k = Number(x) * Number(r.size ?? r.width ?? hi.width) / Number(i.size ?? i.width ?? hi.width);
    Number.isFinite(k) && (x = k);
  }
  return [
    "svg",
    {
      ...Object.entries(hi).reduce((k, [E, C]) => (k[o(E)] = C, k), {}),
      ..."color" in i && i.color && {
        [o("stroke")]: i.color
      },
      ..."size" in i && Ku(i.size) && {
        [o("width")]: i.size,
        [o("height")]: i.size
      },
      ..."width" in i && Ku(i.width) && {
        [o("width")]: i.width
      },
      ..."height" in i && Ku(i.height) && {
        [o("height")]: i.height
      },
      [o("stroke-width")]: x,
      ...y && {
        [o("class")]: y
      },
      [o("viewBox")]: `0 0 ${c} ${d}`,
      ...i.hasA11yProp === !1 ? {
        [o("aria-hidden")]: "true"
      } : {},
      ..."attributes" in i && i.attributes
    },
    r.node.map((k) => {
      const [E, C, b] = k, T = i.nonScalingStroke ? { [o("vector-effect")]: "non-scaling-stroke", ...C } : C;
      return b ? [E, T, b] : [E, T];
    })
  ];
}
function Fg(r, i = {}) {
  return Ig(r, {
    ...i,
    attributeNames: {
      ...i.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect"
    }
  });
}
const Ug = (r) => {
  if (r == null || typeof r != "object")
    return !1;
  for (const i in r)
    if (Object.prototype.hasOwnProperty.call(r, i) && (i.startsWith("aria-") || i === "role" || i === "title") && r[i] != null)
      return !0;
  return !1;
}, Hg = A.createContext({}), qg = () => A.useContext(Hg), $g = A.forwardRef(
  ({
    color: r,
    size: i,
    width: a,
    height: o,
    strokeWidth: c,
    absoluteStrokeWidth: d,
    nonScalingStroke: p,
    className: m = "",
    children: g,
    iconNode: y = [],
    icon: x = {
      node: y,
      aliases: [],
      size: 24
    },
    ...v
  }, k) => {
    const {
      size: E = 24,
      strokeWidth: C = 2,
      absoluteStrokeWidth: b = !1,
      nonScalingStroke: T = !1,
      color: F = "currentColor",
      className: G = ""
    } = qg() ?? {}, $ = Ug(v), [V, _, J = []] = Fg(x, {
      color: r ?? F,
      width: a ?? i ?? E,
      height: o ?? i ?? E,
      strokeWidth: c ?? C,
      absoluteStrokeWidth: d ?? b,
      nonScalingStroke: p ?? T,
      className: Cd(G, m),
      hasA11yProp: $,
      attributes: v
    });
    return A.createElement(
      V,
      {
        ref: k,
        ..._
      },
      [
        ...J.map(([te, Z]) => A.createElement(te, Z)),
        ...Array.isArray(g) ? g : [g]
      ]
    );
  }
);
function Se(r, i = [], a = []) {
  const o = typeof r == "string" ? Pg(r, i, a) : r, c = A.forwardRef(
    ({ className: d, ...p }, m) => A.createElement($g, {
      ref: m,
      icon: o,
      className: d,
      ...p
    })
  );
  return o.name && (c.displayName = Og(o.name)), c;
}
const Ap = {
  name: "aperture",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m14.31 8 5.74 9.94", key: "1y6ab4" }],
    ["path", { d: "M9.69 8h11.48", key: "1wxppr" }],
    ["path", { d: "m7.38 12 5.74-9.94", key: "1grp0k" }],
    ["path", { d: "M9.69 16 3.95 6.06", key: "libnyf" }],
    ["path", { d: "M14.31 16H2.83", key: "x5fava" }],
    ["path", { d: "m16.62 12-5.74 9.94", key: "1vwawt" }]
  ]
};
Ap.node;
const Wg = Se(Ap), zp = {
  name: "arrow-down-up",
  size: 24,
  node: [
    ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
    ["path", { d: "M7 20V4", key: "1yoxec" }],
    ["path", { d: "m21 8-4-4-4 4", key: "1c9v7m" }],
    ["path", { d: "M17 4v16", key: "7dpous" }]
  ]
};
zp.node;
const Vg = Se(zp), Bp = {
  name: "arrow-down-wide-narrow",
  size: 24,
  node: [
    ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
    ["path", { d: "M7 20V4", key: "1yoxec" }],
    ["path", { d: "M11 4h10", key: "1w87gc" }],
    ["path", { d: "M11 8h7", key: "djye34" }],
    ["path", { d: "M11 12h4", key: "q8tih4" }]
  ],
  aliases: ["sort-desc"]
};
Bp.node;
const Zg = Se(Bp), Pp = {
  name: "arrow-left",
  size: 24,
  node: [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]
};
Pp.node;
const Dp = Se(Pp), Op = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
Op.node;
const Yg = Se(Op), Ip = {
  name: "arrow-up-right",
  size: 24,
  node: [
    ["path", { d: "M7 7h10v10", key: "1tivn9" }],
    ["path", { d: "M7 17 17 7", key: "1vkiza" }]
  ]
};
Ip.node;
const Xu = Se(Ip), Fp = {
  name: "arrow-up",
  size: 24,
  node: [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }]
  ]
};
Fp.node;
const Gg = Se(Fp), Up = {
  name: "badge-check",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76",
        key: "18242g"
      }
    ],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["verified"]
};
Up.node;
const To = Se(Up), Hp = {
  name: "bell",
  size: 24,
  node: [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
    [
      "path",
      {
        d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
        key: "11g9vi"
      }
    ]
  ]
};
Hp.node;
const f1 = Se(Hp), qp = {
  name: "book-open",
  size: 24,
  node: [
    ["path", { d: "M12 5v16", key: "1f6ucr" }],
    [
      "path",
      {
        d: "M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",
        key: "1hjely"
      }
    ]
  ]
};
qp.node;
const Kg = Se(qp), $p = {
  name: "bookmark",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",
        key: "oz39mx"
      }
    ]
  ]
};
$p.node;
const Mo = Se($p), Wp = {
  name: "calendar-clock",
  size: 24,
  node: [
    ["path", { d: "M16 2v3", key: "otl347" }],
    ["path", { d: "M17 15.5v1.7l1 .625", key: "100ewj" }],
    [
      "path",
      { d: "M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935", key: "bb81qd" }
    ],
    ["path", { d: "M3 9h9.873", key: "7y8bi6" }],
    ["path", { d: "M8 2v3", key: "1ioesn" }],
    ["circle", { cx: "17", cy: "17", r: "5", key: "1op1d2" }]
  ]
};
Wp.node;
const Xg = Se(Wp), Vp = {
  name: "calendar-days",
  size: 24,
  node: [
    ["path", { d: "M8 2v3", key: "1ioesn" }],
    ["path", { d: "M16 2v3", key: "otl347" }],
    ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
    ["path", { d: "M3 9h18", key: "1pudct" }],
    ["path", { d: "M8 13h.01", key: "1sbv64" }],
    ["path", { d: "M12 13h.01", key: "y0uutt" }],
    ["path", { d: "M16 13h.01", key: "wip0gl" }],
    ["path", { d: "M8 17h.01", key: "p3bg7i" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }],
    ["path", { d: "M16 17h.01", key: "ql8jdd" }]
  ]
};
Vp.node;
const Zp = Se(Vp), Yp = {
  name: "chart-candlestick",
  size: 24,
  node: [
    ["path", { d: "M9 5v4", key: "14uxtq" }],
    ["rect", { width: "4", height: "6", x: "7", y: "9", rx: "1", key: "f4fvz0" }],
    ["path", { d: "M9 15v2", key: "r5rk32" }],
    ["path", { d: "M17 3v2", key: "1l2re6" }],
    ["rect", { width: "4", height: "8", x: "15", y: "5", rx: "1", key: "z38je5" }],
    ["path", { d: "M17 13v3", key: "5l0wba" }],
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }]
  ],
  aliases: ["candlestick-chart"]
};
Yp.node;
const Gp = Se(Yp), Kp = {
  name: "chart-pie",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z",
        key: "pzmjnu"
      }
    ],
    ["path", { d: "M21.21 15.89A10 10 0 1 1 8 2.83", key: "k2fpak" }]
  ],
  aliases: ["pie-chart"]
};
Kp.node;
const Qg = Se(Kp), Xp = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
Xp.node;
const kl = Se(Xp), Qp = {
  name: "chef-hat",
  size: 24,
  node: [
    ["path", { d: "M10 11v5", key: "urfl79" }],
    ["path", { d: "M14 11v5", key: "w9lfkh" }],
    [
      "path",
      {
        d: "M6 12.65c0-.457-.316-.844-.727-1.041A4 4 0 0 1 7.52 4.034a1.53 1.53 0 0 0 1.367-.547 4 4 0 0 1 6.225 0 1.53 1.53 0 0 0 1.367.547 4 4 0 0 1 2.248 7.575c-.411.197-.727.584-.727 1.04V19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z",
        key: "mvt599"
      }
    ],
    ["path", { d: "M6 16h12", key: "u522kt" }]
  ]
};
Qp.node;
const Jg = Se(Qp), Jp = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
Jp.node;
const e0 = Se(Jp), t0 = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
t0.node;
const ey = Se(t0), n0 = {
  name: "chevron-up",
  size: 24,
  node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
};
n0.node;
const r0 = Se(n0), s0 = {
  name: "chevrons-left",
  size: 24,
  node: [
    ["path", { d: "m11 17-5-5 5-5", key: "13zhaf" }],
    ["path", { d: "m18 17-5-5 5-5", key: "h8a8et" }]
  ]
};
s0.node;
const h1 = Se(s0), o0 = {
  name: "chevrons-right",
  size: 24,
  node: [
    ["path", { d: "m6 17 5-5-5-5", key: "xnjwq" }],
    ["path", { d: "m13 17 5-5-5-5", key: "17xmmf" }]
  ]
};
o0.node;
const p1 = Se(o0), i0 = {
  name: "chevrons-up",
  size: 24,
  node: [
    ["path", { d: "m17 11-5-5-5 5", key: "e8nh98" }],
    ["path", { d: "m17 18-5-5-5 5", key: "2avn1x" }]
  ]
};
i0.node;
const ty = Se(i0), l0 = {
  name: "clapperboard",
  size: 24,
  node: [
    ["path", { d: "m12.296 3.464 3.02 3.956", key: "qash78" }],
    [
      "path",
      {
        d: "M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z",
        key: "1h7j8b"
      }
    ],
    ["path", { d: "M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", key: "4lm6w1" }],
    ["path", { d: "m6.18 5.276 3.1 3.899", key: "zjj9t3" }]
  ]
};
l0.node;
const a0 = Se(l0), c0 = {
  name: "clipboard",
  size: 24,
  node: [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
    [
      "path",
      {
        d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
        key: "116196"
      }
    ]
  ]
};
c0.node;
const ny = Se(c0), u0 = {
  name: "coins",
  size: 24,
  node: [
    ["path", { d: "M13.744 17.736a6 6 0 1 1-7.48-7.48", key: "bq4yh3" }],
    ["path", { d: "M15 6h1v4", key: "11y1tn" }],
    ["path", { d: "m6.134 14.768.866-.5 2 3.464", key: "17snzx" }],
    ["circle", { cx: "16", cy: "8", r: "6", key: "14bfc9" }]
  ]
};
u0.node;
const d0 = Se(u0), f0 = {
  name: "compass",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    [
      "path",
      {
        d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
        key: "9ktpf1"
      }
    ]
  ]
};
f0.node;
const h0 = Se(f0), p0 = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
p0.node;
const rc = Se(p0), m0 = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
m0.node;
const ry = Se(m0), g0 = {
  name: "eighth-notes",
  size: 24,
  node: [
    ["path", { d: "M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19", key: "uy6ho8" }],
    ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }],
    ["circle", { cx: "6", cy: "19", r: "3", key: "1kj8tv" }]
  ],
  aliases: ["music"]
};
g0.node;
const y0 = Se(g0), x0 = {
  name: "ellipsis",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
    ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
  ],
  aliases: ["more-horizontal"]
};
x0.node;
const pl = Se(x0), v0 = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
v0.node;
const Nd = Se(v0), w0 = {
  name: "eye-off",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49",
        key: "sschsj"
      }
    ],
    ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
    [
      "path",
      {
        d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
        key: "13bj9a"
      }
    ],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]
};
w0.node;
const ml = Se(w0), k0 = {
  name: "eye",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
        key: "1nclc0"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]
};
k0.node;
const wr = Se(k0), j0 = {
  name: "face-slightly-smiling",
  size: 24,
  node: [
    ["path", { d: "M15 10V9", key: "4dkmfx" }],
    ["path", { d: "M16.472 15a6 6 0 0 1-8.943 0", key: "rfp2pa" }],
    ["path", { d: "M9 10V9", key: "1lazqi" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ],
  aliases: ["smile"]
};
j0.node;
const b0 = Se(j0), S0 = {
  name: "feather",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z",
        key: "15s9da"
      }
    ],
    ["path", { d: "M16 8 2 22", key: "vp34q" }],
    ["path", { d: "M17.488 15H9", key: "16yirz" }]
  ]
};
S0.node;
const sy = Se(S0), E0 = {
  name: "flame",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",
        key: "1slcih"
      }
    ]
  ]
};
E0.node;
const C0 = Se(E0), N0 = {
  name: "globe",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }]
  ]
};
N0.node;
const vc = Se(N0), T0 = {
  name: "hand-heart",
  size: 24,
  node: [
    ["path", { d: "M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16", key: "1v1a37" }],
    [
      "path",
      {
        d: "m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95",
        key: "fhfbnt"
      }
    ],
    ["path", { d: "m2 15 6 6", key: "10dquu" }],
    [
      "path",
      {
        d: "m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91",
        key: "1x6kdw"
      }
    ]
  ]
};
T0.node;
const m1 = Se(T0), M0 = {
  name: "heart",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
        key: "mvr1a0"
      }
    ]
  ]
};
M0.node;
const Hn = Se(M0), L0 = {
  name: "hexagon",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16",
        key: "bp440h"
      }
    ]
  ]
};
L0.node;
const oy = Se(L0), _0 = {
  name: "image-plus",
  size: 24,
  node: [
    ["path", { d: "M16 5h6", key: "1vod17" }],
    ["path", { d: "M19 2v6", key: "4bpg5p" }],
    ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
    ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
    ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
  ]
};
_0.node;
const R0 = Se(_0), A0 = {
  name: "key-round",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
        key: "1s6t7t"
      }
    ],
    ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
  ]
};
A0.node;
const iy = Se(A0), z0 = {
  name: "layers",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
        key: "zw3jo"
      }
    ],
    [
      "path",
      {
        d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
        key: "1wduqc"
      }
    ],
    [
      "path",
      {
        d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
        key: "kqbvx6"
      }
    ]
  ],
  aliases: ["layers-3"]
};
z0.node;
const ly = Se(z0), B0 = {
  name: "layout-grid",
  size: 24,
  node: [
    ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
    ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
    ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
    ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
  ]
};
B0.node;
const g1 = Se(B0), P0 = {
  name: "link-horizontal",
  size: 24,
  node: [
    ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
    ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
    ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
  ],
  aliases: ["link-2"]
};
P0.node;
const sc = Se(P0), D0 = {
  name: "list-checks",
  size: 24,
  node: [
    ["path", { d: "M13 5h8", key: "a7qcls" }],
    ["path", { d: "M13 12h8", key: "h98zly" }],
    ["path", { d: "M13 19h8", key: "c3s6r1" }],
    ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
    ["path", { d: "m3 7 2 2 4-4", key: "1obspn" }]
  ]
};
D0.node;
const ay = Se(D0), O0 = {
  name: "list",
  size: 24,
  node: [
    ["path", { d: "M3 5h.01", key: "18ugdj" }],
    ["path", { d: "M3 12h.01", key: "nlz23k" }],
    ["path", { d: "M3 19h.01", key: "noohij" }],
    ["path", { d: "M8 5h13", key: "1pao27" }],
    ["path", { d: "M8 12h13", key: "1za7za" }],
    ["path", { d: "M8 19h13", key: "m83p4d" }]
  ]
};
O0.node;
const y1 = Se(O0), I0 = {
  name: "lock-keyhole",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "16", r: "1", key: "1au0dj" }],
    ["rect", { x: "3", y: "10", width: "18", height: "12", rx: "2", key: "6s8ecr" }],
    ["path", { d: "M7 10V7a5 5 0 0 1 10 0v3", key: "1pqi11" }]
  ]
};
I0.node;
const cy = Se(I0), F0 = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
F0.node;
const Fd = Se(F0), U0 = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
U0.node;
const x1 = Se(U0), H0 = {
  name: "mail",
  size: 24,
  node: [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
  ]
};
H0.node;
const q0 = Se(H0), $0 = {
  name: "maximize-2",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "m21 3-7 7", key: "1l2asr" }],
    ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
    ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
  ]
};
$0.node;
const uy = Se($0), W0 = {
  name: "message-circle",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
        key: "1sd12s"
      }
    ]
  ]
};
W0.node;
const Lo = Se(W0), V0 = {
  name: "newspaper",
  size: 24,
  node: [
    ["path", { d: "M15 18h-5", key: "95g1m2" }],
    ["path", { d: "M18 14h-8", key: "sponae" }],
    [
      "path",
      {
        d: "M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2",
        key: "39pd36"
      }
    ],
    ["rect", { width: "8", height: "4", x: "10", y: "6", rx: "1", key: "aywv1n" }]
  ]
};
V0.node;
const Ud = Se(V0), Z0 = {
  name: "orbit",
  size: 24,
  node: [
    ["path", { d: "M20.341 6.484A10 10 0 0 1 10.266 21.85", key: "1enhxb" }],
    ["path", { d: "M3.659 17.516A10 10 0 0 1 13.74 2.152", key: "1crzgf" }],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
    ["circle", { cx: "19", cy: "5", r: "2", key: "mhkx31" }],
    ["circle", { cx: "5", cy: "19", r: "2", key: "v8kfzx" }]
  ]
};
Z0.node;
const dy = Se(Z0), Y0 = {
  name: "panel-right-open",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M15 3v18", key: "14nvp0" }],
    ["path", { d: "m10 15-3-3 3-3", key: "1pgupc" }]
  ]
};
Y0.node;
const Ia = Se(Y0), G0 = {
  name: "pause",
  size: 24,
  node: [
    ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
    ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
  ]
};
G0.node;
const fy = Se(G0), K0 = {
  name: "pen-line",
  size: 24,
  node: [
    ["path", { d: "M13 21h8", key: "1jsn5i" }],
    [
      "path",
      {
        d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
        key: "1a8usu"
      }
    ]
  ],
  aliases: ["edit-3"]
};
K0.node;
const hy = Se(K0), X0 = {
  name: "percent",
  size: 24,
  node: [
    ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
    ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
  ]
};
X0.node;
const py = Se(X0), Q0 = {
  name: "play",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
        key: "10ikf1"
      }
    ]
  ]
};
Q0.node;
const gi = Se(Q0), J0 = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
J0.node;
const yi = Se(J0), em = {
  name: "repeat-2",
  size: 24,
  node: [
    ["path", { d: "m2 9 3-3 3 3", key: "1ltn5i" }],
    ["path", { d: "M13 18H7a2 2 0 0 1-2-2V6", key: "1r6tfw" }],
    ["path", { d: "m22 15-3 3-3-3", key: "4rnwn2" }],
    ["path", { d: "M11 6h6a2 2 0 0 1 2 2v10", key: "2f72bc" }]
  ]
};
em.node;
const Co = Se(em), tm = {
  name: "rotate-ccw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]
};
tm.node;
const my = Se(tm), nm = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
nm.node;
const ns = Se(nm), rm = {
  name: "send",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z",
        key: "16rpl6"
      }
    ],
    ["path", { d: "M20.7 3.3 9.34 14.66", key: "zlf921" }]
  ]
};
rm.node;
const sm = Se(rm), om = {
  name: "settings",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
        key: "1i5ecw"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]
};
om.node;
const Td = Se(om), im = {
  name: "share-2",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
    ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
    ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
    ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
    ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
  ]
};
im.node;
const wi = Se(im), lm = {
  name: "shield-check",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ]
};
lm.node;
const gy = Se(lm), am = {
  name: "signal",
  size: 24,
  node: [
    ["path", { d: "M2 20h.01", key: "4haj6o" }],
    ["path", { d: "M7 20v-4", key: "j294jx" }],
    ["path", { d: "M12 20v-8", key: "i3yub9" }],
    ["path", { d: "M17 20V8", key: "1tkaf5" }],
    ["path", { d: "M22 4v16", key: "sih9yq" }]
  ]
};
am.node;
const yy = Se(am), cm = {
  name: "sliders-horizontal",
  size: 24,
  node: [
    ["path", { d: "M10 5H3", key: "1qgfaw" }],
    ["path", { d: "M12 19H3", key: "yhmn1j" }],
    ["path", { d: "M14 3v4", key: "1sua03" }],
    ["path", { d: "M16 17v4", key: "1q0r14" }],
    ["path", { d: "M21 12h-9", key: "1o4lsq" }],
    ["path", { d: "M21 19h-5", key: "1rlt1p" }],
    ["path", { d: "M21 5h-7", key: "1oszz2" }],
    ["path", { d: "M8 10v4", key: "tgpxqk" }],
    ["path", { d: "M8 12H3", key: "a7s4jb" }]
  ]
};
cm.node;
const oc = Se(cm), um = {
  name: "star",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z",
        key: "1ijqcx"
      }
    ]
  ]
};
um.node;
const Md = Se(um), dm = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ]
};
dm.node;
const xy = Se(dm), fm = {
  name: "trophy",
  size: 24,
  node: [
    ["path", { d: "M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2", key: "pwuv1l" }],
    ["path", { d: "M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2", key: "1y54w1" }],
    ["path", { d: "M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3", key: "e30mpu" }],
    ["path", { d: "M4 22h16", key: "57wxv0" }],
    ["path", { d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z", key: "1mhfuq" }],
    ["path", { d: "M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3", key: "i0yafy" }]
  ]
};
fm.node;
const hm = Se(fm), pm = {
  name: "user-round",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
    ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }]
  ],
  aliases: ["user-2"]
};
pm.node;
const fc = Se(pm), mm = {
  name: "user",
  size: 24,
  node: [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
  ]
};
mm.node;
const vy = Se(mm), gm = {
  name: "users",
  size: 24,
  node: [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
  ]
};
gm.node;
const _o = Se(gm), ym = {
  name: "volume-2",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw"
      }
    ],
    ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
    ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
  ]
};
ym.node;
const Qu = Se(ym), xm = {
  name: "volume-x",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",
        key: "1p7khw"
      }
    ],
    ["path", { d: "m16.5 14.5 5-5", key: "cul3yw" }],
    ["path", { d: "m16.5 9.5 5 5", key: "1akey5" }]
  ]
};
xm.node;
const ic = Se(xm), vm = {
  name: "wallet",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
        key: "18etb6"
      }
    ],
    ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
  ]
};
vm.node;
const ki = Se(vm), wm = {
  name: "waves-horizontal",
  size: 24,
  node: [
    ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0", key: "8ddzzs" }],
    ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0", key: "1wj4st" }],
    ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0", key: "69x50u" }]
  ],
  aliases: ["waves"]
};
wm.node;
const wy = Se(wm), km = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
km.node;
const _t = Se(km), jm = {
  name: "zap",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z",
        key: "1ozidm"
      }
    ]
  ]
};
jm.node;
const ky = Se(jm), jy = [
  ["Mira", "mira", "doodles", "2m", "$SOL", "DEX volume is picking up. I’m watching how many of those wallets come back next week.", 12, 8, 84, "1.3K"],
  ["Relay", "relaynotes", "GCRClassic", "7m", "$ETH", "I compared three swap routes. The lowest fee didn’t give me the best final quote.", 6, 14, 109, "2.1K"],
  ["Nord", "nord", "dogwifcoin", "11m", "$HYPE", "Price and volume rose together today. How much liquidity is there near the current price?", 18, 7, 92, "1.8K"],
  ["Alma", "alma", "CryptoKaleo", "4m", "$SOL", "I tested wallet recovery with an empty wallet first. I checked the address before and after.", 4, 3, 51, "829"],
  ["Kaito", "kaito", "toly", "9m", "$SOL", "I’m tracking Jupiter’s share of swaps week by week. One spike in volume tells me very little.", 21, 16, 243, "4.6K"],
  ["Vera", "vera", "TheRoaringKitty", "14m", "$ETH", "I reread last week’s trade notes. Writing down what would change my mind made the review much easier.", 8, 9, 76, "1.2K"],
  ["Sora", "sora", "MagicEden", "5m", "$BNB", "Same pair, two order sizes. The bigger order moved the price more because the pool was shallow.", 13, 5, 63, "982"],
  ["Orbit", "orbit", "bonk_inu", "12m", "$SOL", "I use Devnet to check which wallet gets the tokens and what happens when a swap fails.", 7, 4, 58, "1.1K"],
  ["Lina", "lina", "phantom", "18m", "$ETH", "I separated deposits and withdrawals from price moves. Now I can see which positions fell the most.", 15, 12, 168, "3.2K"]
];
function by() {
  return /* @__PURE__ */ n.jsx("div", { className: "theses-world", children: [0, 3, 6].map((r) => /* @__PURE__ */ n.jsx("div", { className: "theses-track", children: [0, 1, 2, 3].map((i) => /* @__PURE__ */ n.jsx("div", { className: "theses-group" + (i ? " theses-copy" : ""), "aria-hidden": !!i, children: jy.slice(r, r + 3).map(([a, o, c, d, p, m, g, y, x, v]) => /* @__PURE__ */ n.jsxs("article", { className: "thesis", children: [
    /* @__PURE__ */ n.jsxs("header", { children: [
      /* @__PURE__ */ n.jsx("img", { src: "feed-avatars/" + c + ".jpg", alt: "", loading: "lazy" }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx("b", { children: a }),
        /* @__PURE__ */ n.jsxs("small", { children: [
          "@",
          o,
          " · ",
          d
        ] })
      ] }),
      /* @__PURE__ */ n.jsx(wi, {}),
      /* @__PURE__ */ n.jsx(Mo, {})
    ] }),
    /* @__PURE__ */ n.jsxs("p", { children: [
      /* @__PURE__ */ n.jsx("strong", { children: p }),
      " ",
      m
    ] }),
    /* @__PURE__ */ n.jsxs("footer", { children: [
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx(Lo, {}),
        g
      ] }),
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx(Co, {}),
        y
      ] }),
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx(Hn, {}),
        x
      ] }),
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx(wr, {}),
        v
      ] }),
      /* @__PURE__ */ n.jsxs("b", { children: [
        "Buy ",
        p.slice(1)
      ] })
    ] })
  ] }, o)) }, i)) }, r)) });
}
var Ju = { exports: {} }, Tn = {}, ed = { exports: {} }, td = {};
var v1;
function Sy() {
  return v1 || (v1 = 1, (function(r) {
    function i(I, Y) {
      var ne = I.length;
      I.push(Y);
      e: for (; 0 < ne; ) {
        var S = ne - 1 >>> 1, L = I[S];
        if (0 < c(L, Y)) I[S] = Y, I[ne] = L, ne = S;
        else break e;
      }
    }
    function a(I) {
      return I.length === 0 ? null : I[0];
    }
    function o(I) {
      if (I.length === 0) return null;
      var Y = I[0], ne = I.pop();
      if (ne !== Y) {
        I[0] = ne;
        e: for (var S = 0, L = I.length, M = L >>> 1; S < M; ) {
          var B = 2 * (S + 1) - 1, K = I[B], re = B + 1, oe = I[re];
          if (0 > c(K, ne)) re < L && 0 > c(oe, K) ? (I[S] = oe, I[re] = ne, S = re) : (I[S] = K, I[B] = ne, S = B);
          else if (re < L && 0 > c(oe, ne)) I[S] = oe, I[re] = ne, S = re;
          else break e;
        }
      }
      return Y;
    }
    function c(I, Y) {
      var ne = I.sortIndex - Y.sortIndex;
      return ne !== 0 ? ne : I.id - Y.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      r.unstable_now = function() {
        return d.now();
      };
    } else {
      var p = Date, m = p.now();
      r.unstable_now = function() {
        return p.now() - m;
      };
    }
    var g = [], y = [], x = 1, v = null, k = 3, E = !1, C = !1, b = !1, T = typeof setTimeout == "function" ? setTimeout : null, F = typeof clearTimeout == "function" ? clearTimeout : null, G = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function $(I) {
      for (var Y = a(y); Y !== null; ) {
        if (Y.callback === null) o(y);
        else if (Y.startTime <= I) o(y), Y.sortIndex = Y.expirationTime, i(g, Y);
        else break;
        Y = a(y);
      }
    }
    function V(I) {
      if (b = !1, $(I), !C) if (a(g) !== null) C = !0, R(_);
      else {
        var Y = a(y);
        Y !== null && W(V, Y.startTime - I);
      }
    }
    function _(I, Y) {
      C = !1, b && (b = !1, F(Z), Z = -1), E = !0;
      var ne = k;
      try {
        for ($(Y), v = a(g); v !== null && (!(v.expirationTime > Y) || I && !U()); ) {
          var S = v.callback;
          if (typeof S == "function") {
            v.callback = null, k = v.priorityLevel;
            var L = S(v.expirationTime <= Y);
            Y = r.unstable_now(), typeof L == "function" ? v.callback = L : v === a(g) && o(g), $(Y);
          } else o(g);
          v = a(g);
        }
        if (v !== null) var M = !0;
        else {
          var B = a(y);
          B !== null && W(V, B.startTime - Y), M = !1;
        }
        return M;
      } finally {
        v = null, k = ne, E = !1;
      }
    }
    var J = !1, te = null, Z = -1, X = 5, z = -1;
    function U() {
      return !(r.unstable_now() - z < X);
    }
    function H() {
      if (te !== null) {
        var I = r.unstable_now();
        z = I;
        var Y = !0;
        try {
          Y = te(!0, I);
        } finally {
          Y ? ue() : (J = !1, te = null);
        }
      } else J = !1;
    }
    var ue;
    if (typeof G == "function") ue = function() {
      G(H);
    };
    else if (typeof MessageChannel < "u") {
      var se = new MessageChannel(), O = se.port2;
      se.port1.onmessage = H, ue = function() {
        O.postMessage(null);
      };
    } else ue = function() {
      T(H, 0);
    };
    function R(I) {
      te = I, J || (J = !0, ue());
    }
    function W(I, Y) {
      Z = T(function() {
        I(r.unstable_now());
      }, Y);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(I) {
      I.callback = null;
    }, r.unstable_continueExecution = function() {
      C || E || (C = !0, R(_));
    }, r.unstable_forceFrameRate = function(I) {
      0 > I || 125 < I ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : X = 0 < I ? Math.floor(1e3 / I) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return k;
    }, r.unstable_getFirstCallbackNode = function() {
      return a(g);
    }, r.unstable_next = function(I) {
      switch (k) {
        case 1:
        case 2:
        case 3:
          var Y = 3;
          break;
        default:
          Y = k;
      }
      var ne = k;
      k = Y;
      try {
        return I();
      } finally {
        k = ne;
      }
    }, r.unstable_pauseExecution = function() {
    }, r.unstable_requestPaint = function() {
    }, r.unstable_runWithPriority = function(I, Y) {
      switch (I) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          I = 3;
      }
      var ne = k;
      k = I;
      try {
        return Y();
      } finally {
        k = ne;
      }
    }, r.unstable_scheduleCallback = function(I, Y, ne) {
      var S = r.unstable_now();
      switch (typeof ne == "object" && ne !== null ? (ne = ne.delay, ne = typeof ne == "number" && 0 < ne ? S + ne : S) : ne = S, I) {
        case 1:
          var L = -1;
          break;
        case 2:
          L = 250;
          break;
        case 5:
          L = 1073741823;
          break;
        case 4:
          L = 1e4;
          break;
        default:
          L = 5e3;
      }
      return L = ne + L, I = { id: x++, callback: Y, priorityLevel: I, startTime: ne, expirationTime: L, sortIndex: -1 }, ne > S ? (I.sortIndex = ne, i(y, I), a(g) === null && I === a(y) && (b ? (F(Z), Z = -1) : b = !0, W(V, ne - S))) : (I.sortIndex = L, i(g, I), C || E || (C = !0, R(_))), I;
    }, r.unstable_shouldYield = U, r.unstable_wrapCallback = function(I) {
      var Y = k;
      return function() {
        var ne = k;
        k = Y;
        try {
          return I.apply(this, arguments);
        } finally {
          k = ne;
        }
      };
    };
  })(td)), td;
}
var w1;
function Ey() {
  return w1 || (w1 = 1, ed.exports = Sy()), ed.exports;
}
var k1;
function Cy() {
  if (k1) return Tn;
  k1 = 1;
  var r = Id(), i = Ey();
  function a(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, s = 1; s < arguments.length; s++) t += "&args[]=" + encodeURIComponent(arguments[s]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var o = /* @__PURE__ */ new Set(), c = {};
  function d(e, t) {
    p(e, t), p(e + "Capture", t);
  }
  function p(e, t) {
    for (c[e] = t, e = 0; e < t.length; e++) o.add(t[e]);
  }
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, y = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, x = {}, v = {};
  function k(e) {
    return g.call(v, e) ? !0 : g.call(x, e) ? !1 : y.test(e) ? v[e] = !0 : (x[e] = !0, !1);
  }
  function E(e, t, s, l) {
    if (s !== null && s.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return l ? !1 : s !== null ? !s.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function C(e, t, s, l) {
    if (t === null || typeof t > "u" || E(e, t, s, l)) return !0;
    if (l) return !1;
    if (s !== null) switch (s.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function b(e, t, s, l, u, h, w) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = l, this.attributeNamespace = u, this.mustUseProperty = s, this.propertyName = e, this.type = t, this.sanitizeURL = h, this.removeEmptyString = w;
  }
  var T = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    T[e] = new b(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    T[t] = new b(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    T[e] = new b(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    T[e] = new b(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    T[e] = new b(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    T[e] = new b(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    T[e] = new b(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    T[e] = new b(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    T[e] = new b(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var F = /[\-:]([a-z])/g;
  function G(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      F,
      G
    );
    T[t] = new b(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(F, G);
    T[t] = new b(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(F, G);
    T[t] = new b(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    T[e] = new b(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), T.xlinkHref = new b("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    T[e] = new b(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function $(e, t, s, l) {
    var u = T.hasOwnProperty(t) ? T[t] : null;
    (u !== null ? u.type !== 0 : l || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (C(t, s, u, l) && (s = null), l || u === null ? k(t) && (s === null ? e.removeAttribute(t) : e.setAttribute(t, "" + s)) : u.mustUseProperty ? e[u.propertyName] = s === null ? u.type === 3 ? !1 : "" : s : (t = u.attributeName, l = u.attributeNamespace, s === null ? e.removeAttribute(t) : (u = u.type, s = u === 3 || u === 4 && s === !0 ? "" : "" + s, l ? e.setAttributeNS(l, t, s) : e.setAttribute(t, s))));
  }
  var V = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, _ = /* @__PURE__ */ Symbol.for("react.element"), J = /* @__PURE__ */ Symbol.for("react.portal"), te = /* @__PURE__ */ Symbol.for("react.fragment"), Z = /* @__PURE__ */ Symbol.for("react.strict_mode"), X = /* @__PURE__ */ Symbol.for("react.profiler"), z = /* @__PURE__ */ Symbol.for("react.provider"), U = /* @__PURE__ */ Symbol.for("react.context"), H = /* @__PURE__ */ Symbol.for("react.forward_ref"), ue = /* @__PURE__ */ Symbol.for("react.suspense"), se = /* @__PURE__ */ Symbol.for("react.suspense_list"), O = /* @__PURE__ */ Symbol.for("react.memo"), R = /* @__PURE__ */ Symbol.for("react.lazy"), W = /* @__PURE__ */ Symbol.for("react.offscreen"), I = Symbol.iterator;
  function Y(e) {
    return e === null || typeof e != "object" ? null : (e = I && e[I] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ne = Object.assign, S;
  function L(e) {
    if (S === void 0) try {
      throw Error();
    } catch (s) {
      var t = s.stack.trim().match(/\n( *(at )?)/);
      S = t && t[1] || "";
    }
    return `
` + S + e;
  }
  var M = !1;
  function B(e, t) {
    if (!e || M) return "";
    M = !0;
    var s = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (ie) {
          var l = ie;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (ie) {
          l = ie;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (ie) {
          l = ie;
        }
        e();
      }
    } catch (ie) {
      if (ie && l && typeof ie.stack == "string") {
        for (var u = ie.stack.split(`
`), h = l.stack.split(`
`), w = u.length - 1, N = h.length - 1; 1 <= w && 0 <= N && u[w] !== h[N]; ) N--;
        for (; 1 <= w && 0 <= N; w--, N--) if (u[w] !== h[N]) {
          if (w !== 1 || N !== 1)
            do
              if (w--, N--, 0 > N || u[w] !== h[N]) {
                var D = `
` + u[w].replace(" at new ", " at ");
                return e.displayName && D.includes("<anonymous>") && (D = D.replace("<anonymous>", e.displayName)), D;
              }
            while (1 <= w && 0 <= N);
          break;
        }
      }
    } finally {
      M = !1, Error.prepareStackTrace = s;
    }
    return (e = e ? e.displayName || e.name : "") ? L(e) : "";
  }
  function K(e) {
    switch (e.tag) {
      case 5:
        return L(e.type);
      case 16:
        return L("Lazy");
      case 13:
        return L("Suspense");
      case 19:
        return L("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = B(e.type, !1), e;
      case 11:
        return e = B(e.type.render, !1), e;
      case 1:
        return e = B(e.type, !0), e;
      default:
        return "";
    }
  }
  function re(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case te:
        return "Fragment";
      case J:
        return "Portal";
      case X:
        return "Profiler";
      case Z:
        return "StrictMode";
      case ue:
        return "Suspense";
      case se:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case U:
        return (e.displayName || "Context") + ".Consumer";
      case z:
        return (e._context.displayName || "Context") + ".Provider";
      case H:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case O:
        return t = e.displayName || null, t !== null ? t : re(e.type) || "Memo";
      case R:
        t = e._payload, e = e._init;
        try {
          return re(e(t));
        } catch {
        }
    }
    return null;
  }
  function oe(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return re(t);
      case 8:
        return t === Z ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function de(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function ce(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ge(e) {
    var t = ce(e) ? "checked" : "value", s = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), l = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof s < "u" && typeof s.get == "function" && typeof s.set == "function") {
      var u = s.get, h = s.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return u.call(this);
      }, set: function(w) {
        l = "" + w, h.call(this, w);
      } }), Object.defineProperty(e, t, { enumerable: s.enumerable }), { getValue: function() {
        return l;
      }, setValue: function(w) {
        l = "" + w;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function Ie(e) {
    e._valueTracker || (e._valueTracker = ge(e));
  }
  function Re(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var s = t.getValue(), l = "";
    return e && (l = ce(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== s ? (t.setValue(e), !0) : !1;
  }
  function xe(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Fe(e, t) {
    var s = t.checked;
    return ne({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: s ?? e._wrapperState.initialChecked });
  }
  function je(e, t) {
    var s = t.defaultValue == null ? "" : t.defaultValue, l = t.checked != null ? t.checked : t.defaultChecked;
    s = de(t.value != null ? t.value : s), e._wrapperState = { initialChecked: l, initialValue: s, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Ee(e, t) {
    t = t.checked, t != null && $(e, "checked", t, !1);
  }
  function Ce(e, t) {
    Ee(e, t);
    var s = de(t.value), l = t.type;
    if (s != null) l === "number" ? (s === 0 && e.value === "" || e.value != s) && (e.value = "" + s) : e.value !== "" + s && (e.value = "" + s);
    else if (l === "submit" || l === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? ze(e, t.type, s) : t.hasOwnProperty("defaultValue") && ze(e, t.type, de(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Ne(e, t, s) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var l = t.type;
      if (!(l !== "submit" && l !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, s || t === e.value || (e.value = t), e.defaultValue = t;
    }
    s = e.name, s !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, s !== "" && (e.name = s);
  }
  function ze(e, t, s) {
    (t !== "number" || xe(e.ownerDocument) !== e) && (s == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + s && (e.defaultValue = "" + s));
  }
  var Ze = Array.isArray;
  function Xe(e, t, s, l) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < s.length; u++) t["$" + s[u]] = !0;
      for (s = 0; s < e.length; s++) u = t.hasOwnProperty("$" + e[s].value), e[s].selected !== u && (e[s].selected = u), u && l && (e[s].defaultSelected = !0);
    } else {
      for (s = "" + de(s), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === s) {
          e[u].selected = !0, l && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ue(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(a(91));
    return ne({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function De(e, t) {
    var s = t.value;
    if (s == null) {
      if (s = t.children, t = t.defaultValue, s != null) {
        if (t != null) throw Error(a(92));
        if (Ze(s)) {
          if (1 < s.length) throw Error(a(93));
          s = s[0];
        }
        t = s;
      }
      t == null && (t = ""), s = t;
    }
    e._wrapperState = { initialValue: de(s) };
  }
  function tt(e, t) {
    var s = de(t.value), l = de(t.defaultValue);
    s != null && (s = "" + s, s !== e.value && (e.value = s), t.defaultValue == null && e.defaultValue !== s && (e.defaultValue = s)), l != null && (e.defaultValue = "" + l);
  }
  function et(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Je(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function st(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Je(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var $t, Et = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, s, l, u) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, s, l, u);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for ($t = $t || document.createElement("div"), $t.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = $t.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Ve(e, t) {
    if (t) {
      var s = e.firstChild;
      if (s && s === e.lastChild && s.nodeType === 3) {
        s.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var at = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, xt = ["Webkit", "ms", "Moz", "O"];
  Object.keys(at).forEach(function(e) {
    xt.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), at[t] = at[e];
    });
  });
  function wt(e, t, s) {
    return t == null || typeof t == "boolean" || t === "" ? "" : s || typeof t != "number" || t === 0 || at.hasOwnProperty(e) && at[e] ? ("" + t).trim() : t + "px";
  }
  function rt(e, t) {
    e = e.style;
    for (var s in t) if (t.hasOwnProperty(s)) {
      var l = s.indexOf("--") === 0, u = wt(s, t[s], l);
      s === "float" && (s = "cssFloat"), l ? e.setProperty(s, u) : e[s] = u;
    }
  }
  var rs = ne({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ar(e, t) {
    if (t) {
      if (rs[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(a(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(a(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(a(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(a(62));
    }
  }
  function jr(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var tn = null;
  function br(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var qn = null, Rn = null, cr = null;
  function $n(e) {
    if (e = Ki(e)) {
      if (typeof qn != "function") throw Error(a(280));
      var t = e.stateNode;
      t && (t = ea(t), qn(e.stateNode, e.type, t));
    }
  }
  function ss(e) {
    Rn ? cr ? cr.push(e) : cr = [e] : Rn = e;
  }
  function nn() {
    if (Rn) {
      var e = Rn, t = cr;
      if (cr = Rn = null, $n(e), t) for (e = 0; e < t.length; e++) $n(t[e]);
    }
  }
  function mn(e, t) {
    return e(t);
  }
  function gn() {
  }
  var Us = !1;
  function os(e, t, s) {
    if (Us) return e(t, s);
    Us = !0;
    try {
      return mn(e, t, s);
    } finally {
      Us = !1, (Rn !== null || cr !== null) && (gn(), nn());
    }
  }
  function Kt(e, t) {
    var s = e.stateNode;
    if (s === null) return null;
    var l = ea(s);
    if (l === null) return null;
    s = l[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) || (e = e.type, l = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !l;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (s && typeof s != "function") throw Error(a(231, t, typeof s));
    return s;
  }
  var ur = !1;
  if (m) try {
    var Wn = {};
    Object.defineProperty(Wn, "passive", { get: function() {
      ur = !0;
    } }), window.addEventListener("test", Wn, Wn), window.removeEventListener("test", Wn, Wn);
  } catch {
    ur = !1;
  }
  function An(e, t, s, l, u, h, w, N, D) {
    var ie = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(s, ie);
    } catch (pe) {
      this.onError(pe);
    }
  }
  var yn = !1, zn = null, Vn = !1, dr = null, Hs = { onError: function(e) {
    yn = !0, zn = e;
  } };
  function fr(e, t, s, l, u, h, w, N, D) {
    yn = !1, zn = null, An.apply(Hs, arguments);
  }
  function Fr(e, t, s, l, u, h, w, N, D) {
    if (fr.apply(this, arguments), yn) {
      if (yn) {
        var ie = zn;
        yn = !1, zn = null;
      } else throw Error(a(198));
      Vn || (Vn = !0, dr = ie);
    }
  }
  function xn(e) {
    var t = e, s = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (s = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? s : null;
  }
  function le(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function ke(e) {
    if (xn(e) !== e) throw Error(a(188));
  }
  function ht(e) {
    var t = e.alternate;
    if (!t) {
      if (t = xn(e), t === null) throw Error(a(188));
      return t !== e ? null : e;
    }
    for (var s = e, l = t; ; ) {
      var u = s.return;
      if (u === null) break;
      var h = u.alternate;
      if (h === null) {
        if (l = u.return, l !== null) {
          s = l;
          continue;
        }
        break;
      }
      if (u.child === h.child) {
        for (h = u.child; h; ) {
          if (h === s) return ke(u), e;
          if (h === l) return ke(u), t;
          h = h.sibling;
        }
        throw Error(a(188));
      }
      if (s.return !== l.return) s = u, l = h;
      else {
        for (var w = !1, N = u.child; N; ) {
          if (N === s) {
            w = !0, s = u, l = h;
            break;
          }
          if (N === l) {
            w = !0, l = u, s = h;
            break;
          }
          N = N.sibling;
        }
        if (!w) {
          for (N = h.child; N; ) {
            if (N === s) {
              w = !0, s = h, l = u;
              break;
            }
            if (N === l) {
              w = !0, l = h, s = u;
              break;
            }
            N = N.sibling;
          }
          if (!w) throw Error(a(189));
        }
      }
      if (s.alternate !== l) throw Error(a(190));
    }
    if (s.tag !== 3) throw Error(a(188));
    return s.stateNode.current === s ? e : t;
  }
  function Ft(e) {
    return e = ht(e), e !== null ? mt(e) : null;
  }
  function mt(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = mt(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var vn = i.unstable_scheduleCallback, bt = i.unstable_cancelCallback, is = i.unstable_shouldYield, rn = i.unstable_requestPaint, We = i.unstable_now, Zn = i.unstable_getCurrentPriorityLevel, Sr = i.unstable_ImmediatePriority, zo = i.unstable_UserBlockingPriority, ls = i.unstable_NormalPriority, Bo = i.unstable_LowPriority, zl = i.unstable_IdlePriority, Po = null, wn = null;
  function jc(e) {
    if (wn && typeof wn.onCommitFiberRoot == "function") try {
      wn.onCommitFiberRoot(Po, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Wt = Math.clz32 ? Math.clz32 : Ni, Bl = Math.log, Pl = Math.LN2;
  function Ni(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Bl(e) / Pl | 0) | 0;
  }
  var qs = 64, $s = 4194304;
  function Ws(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function as(e, t) {
    var s = e.pendingLanes;
    if (s === 0) return 0;
    var l = 0, u = e.suspendedLanes, h = e.pingedLanes, w = s & 268435455;
    if (w !== 0) {
      var N = w & ~u;
      N !== 0 ? l = Ws(N) : (h &= w, h !== 0 && (l = Ws(h)));
    } else w = s & ~u, w !== 0 ? l = Ws(w) : h !== 0 && (l = Ws(h));
    if (l === 0) return 0;
    if (t !== 0 && t !== l && (t & u) === 0 && (u = l & -l, h = t & -t, u >= h || u === 16 && (h & 4194240) !== 0)) return t;
    if ((l & 4) !== 0 && (l |= s & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= l; 0 < t; ) s = 31 - Wt(t), u = 1 << s, l |= e[s], t &= ~u;
    return l;
  }
  function ff(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function bc(e, t) {
    for (var s = e.suspendedLanes, l = e.pingedLanes, u = e.expirationTimes, h = e.pendingLanes; 0 < h; ) {
      var w = 31 - Wt(h), N = 1 << w, D = u[w];
      D === -1 ? ((N & s) === 0 || (N & l) !== 0) && (u[w] = ff(N, t)) : D <= t && (e.expiredLanes |= N), h &= ~N;
    }
  }
  function Vs(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function cs() {
    var e = qs;
    return qs <<= 1, (qs & 4194240) === 0 && (qs = 64), e;
  }
  function Do(e) {
    for (var t = [], s = 0; 31 > s; s++) t.push(e);
    return t;
  }
  function Yn(e, t, s) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Wt(t), e[t] = s;
  }
  function Zs(e, t) {
    var s = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var l = e.eventTimes;
    for (e = e.expirationTimes; 0 < s; ) {
      var u = 31 - Wt(s), h = 1 << u;
      t[u] = 0, l[u] = -1, e[u] = -1, s &= ~h;
    }
  }
  function Bn(e, t) {
    var s = e.entangledLanes |= t;
    for (e = e.entanglements; s; ) {
      var l = 31 - Wt(s), u = 1 << l;
      u & t | e[l] & t && (e[l] |= t), s &= ~u;
    }
  }
  var ct = 0;
  function Ys(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Ur, Hr, Ti, Mi, Oo, Li = !1, us = [], Pn = null, Er = null, Cr = null, qr = /* @__PURE__ */ new Map(), Nr = /* @__PURE__ */ new Map(), Pt = [], Tr = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Gs(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Pn = null;
        break;
      case "dragenter":
      case "dragleave":
        Er = null;
        break;
      case "mouseover":
      case "mouseout":
        Cr = null;
        break;
      case "pointerover":
      case "pointerout":
        qr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Nr.delete(t.pointerId);
    }
  }
  function Gn(e, t, s, l, u, h) {
    return e === null || e.nativeEvent !== h ? (e = { blockedOn: t, domEventName: s, eventSystemFlags: l, nativeEvent: h, targetContainers: [u] }, t !== null && (t = Ki(t), t !== null && Hr(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function Ks(e, t, s, l, u) {
    switch (t) {
      case "focusin":
        return Pn = Gn(Pn, e, t, s, l, u), !0;
      case "dragenter":
        return Er = Gn(Er, e, t, s, l, u), !0;
      case "mouseover":
        return Cr = Gn(Cr, e, t, s, l, u), !0;
      case "pointerover":
        var h = u.pointerId;
        return qr.set(h, Gn(qr.get(h) || null, e, t, s, l, u)), !0;
      case "gotpointercapture":
        return h = u.pointerId, Nr.set(h, Gn(Nr.get(h) || null, e, t, s, l, u)), !0;
    }
    return !1;
  }
  function ds(e) {
    var t = ao(e.target);
    if (t !== null) {
      var s = xn(t);
      if (s !== null) {
        if (t = s.tag, t === 13) {
          if (t = le(s), t !== null) {
            e.blockedOn = t, Oo(e.priority, function() {
              Ti(s);
            });
            return;
          }
        } else if (t === 3 && s.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = s.tag === 3 ? s.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function fs(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var s = Dt(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (s === null) {
        s = e.nativeEvent;
        var l = new s.constructor(s.type, s);
        tn = l, s.target.dispatchEvent(l), tn = null;
      } else return t = Ki(s), t !== null && Hr(t), e.blockedOn = s, !1;
      t.shift();
    }
    return !0;
  }
  function Xs(e, t, s) {
    fs(e) && s.delete(t);
  }
  function Sc() {
    Li = !1, Pn !== null && fs(Pn) && (Pn = null), Er !== null && fs(Er) && (Er = null), Cr !== null && fs(Cr) && (Cr = null), qr.forEach(Xs), Nr.forEach(Xs);
  }
  function hs(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Li || (Li = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, Sc)));
  }
  function ps(e) {
    function t(u) {
      return hs(u, e);
    }
    if (0 < us.length) {
      hs(us[0], e);
      for (var s = 1; s < us.length; s++) {
        var l = us[s];
        l.blockedOn === e && (l.blockedOn = null);
      }
    }
    for (Pn !== null && hs(Pn, e), Er !== null && hs(Er, e), Cr !== null && hs(Cr, e), qr.forEach(t), Nr.forEach(t), s = 0; s < Pt.length; s++) l = Pt[s], l.blockedOn === e && (l.blockedOn = null);
    for (; 0 < Pt.length && (s = Pt[0], s.blockedOn === null); ) ds(s), s.blockedOn === null && Pt.shift();
  }
  var kn = V.ReactCurrentBatchConfig, ms = !0;
  function Dl(e, t, s, l) {
    var u = ct, h = kn.transition;
    kn.transition = null;
    try {
      ct = 1, Io(e, t, s, l);
    } finally {
      ct = u, kn.transition = h;
    }
  }
  function Ec(e, t, s, l) {
    var u = ct, h = kn.transition;
    kn.transition = null;
    try {
      ct = 4, Io(e, t, s, l);
    } finally {
      ct = u, kn.transition = h;
    }
  }
  function Io(e, t, s, l) {
    if (ms) {
      var u = Dt(e, t, s, l);
      if (u === null) Oc(e, t, l, Qs, s), Gs(e, l);
      else if (Ks(u, e, t, s, l)) l.stopPropagation();
      else if (Gs(e, l), t & 4 && -1 < Tr.indexOf(e)) {
        for (; u !== null; ) {
          var h = Ki(u);
          if (h !== null && Ur(h), h = Dt(e, t, s, l), h === null && Oc(e, t, l, Qs, s), h === u) break;
          u = h;
        }
        u !== null && l.stopPropagation();
      } else Oc(e, t, l, null, s);
    }
  }
  var Qs = null;
  function Dt(e, t, s, l) {
    if (Qs = null, e = br(l), e = ao(e), e !== null) if (t = xn(e), t === null) e = null;
    else if (s = t.tag, s === 13) {
      if (e = le(t), e !== null) return e;
      e = null;
    } else if (s === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Qs = e, null;
  }
  function _i(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (Zn()) {
          case Sr:
            return 1;
          case zo:
            return 4;
          case ls:
          case Bo:
            return 16;
          case zl:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Kn = null, Ri = null, Js = null;
  function Ol() {
    if (Js) return Js;
    var e, t = Ri, s = t.length, l, u = "value" in Kn ? Kn.value : Kn.textContent, h = u.length;
    for (e = 0; e < s && t[e] === u[e]; e++) ;
    var w = s - e;
    for (l = 1; l <= w && t[s - l] === u[h - l]; l++) ;
    return Js = u.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Mr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function eo() {
    return !0;
  }
  function Il() {
    return !1;
  }
  function sn(e) {
    function t(s, l, u, h, w) {
      this._reactName = s, this._targetInst = u, this.type = l, this.nativeEvent = h, this.target = w, this.currentTarget = null;
      for (var N in e) e.hasOwnProperty(N) && (s = e[N], this[N] = s ? s(h) : h[N]);
      return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? eo : Il, this.isPropagationStopped = Il, this;
    }
    return ne(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var s = this.nativeEvent;
      s && (s.preventDefault ? s.preventDefault() : typeof s.returnValue != "unknown" && (s.returnValue = !1), this.isDefaultPrevented = eo);
    }, stopPropagation: function() {
      var s = this.nativeEvent;
      s && (s.stopPropagation ? s.stopPropagation() : typeof s.cancelBubble != "unknown" && (s.cancelBubble = !0), this.isPropagationStopped = eo);
    }, persist: function() {
    }, isPersistent: eo }), t;
  }
  var jn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Tt = sn(jn), gs = ne({}, jn, { view: 0, detail: 0 }), Ai = sn(gs), Fo, Dn, $r, to = ne({}, gs, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: On, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== $r && ($r && e.type === "mousemove" ? (Fo = e.screenX - $r.screenX, Dn = e.screenY - $r.screenY) : Dn = Fo = 0, $r = e), Fo);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Dn;
  } }), no = sn(to), Fl = ne({}, to, { dataTransfer: 0 }), Ul = sn(Fl), ro = ne({}, gs, { relatedTarget: 0 }), zi = sn(ro), so = ne({}, jn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Lr = sn(so), Wr = ne({}, jn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Hl = sn(Wr), Bi = ne({}, jn, { data: 0 }), Uo = sn(Bi), Cc = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Pi = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Nc = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Ho(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Nc[e]) ? !!t[e] : !1;
  }
  function On() {
    return Ho;
  }
  var Tc = ne({}, gs, { key: function(e) {
    if (e.key) {
      var t = Cc[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Mr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Pi[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: On, charCode: function(e) {
    return e.type === "keypress" ? Mr(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Mr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), hr = sn(Tc), Di = ne({}, to, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), qo = sn(Di), Oi = ne({}, gs, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: On }), Xn = sn(Oi), Ii = ne({}, jn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Mc = sn(Ii), ql = ne({}, to, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), $l = sn(ql), Wl = [9, 13, 27, 32], Fi = m && "CompositionEvent" in window, oo = null;
  m && "documentMode" in document && (oo = document.documentMode);
  var Ui = m && "TextEvent" in window && !oo, Vl = m && (!Fi || oo && 8 < oo && 11 >= oo), Hi = " ", $o = !1;
  function Wo(e, t) {
    switch (e) {
      case "keyup":
        return Wl.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function qi(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var _r = !1;
  function Vo(e, t) {
    switch (e) {
      case "compositionend":
        return qi(t);
      case "keypress":
        return t.which !== 32 ? null : ($o = !0, Hi);
      case "textInput":
        return e = t.data, e === Hi && $o ? null : e;
      default:
        return null;
    }
  }
  function Lc(e, t) {
    if (_r) return e === "compositionend" || !Fi && Wo(e, t) ? (e = Ol(), Js = Ri = Kn = null, _r = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Vl && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Zl = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Zo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Zl[e.type] : t === "textarea";
  }
  function $i(e, t, s, l) {
    ss(l), t = Xl(t, "onChange"), 0 < t.length && (s = new Tt("onChange", "change", null, s, l), e.push({ event: s, listeners: t }));
  }
  var ys = null, f = null;
  function j(e) {
    Sf(e, 0);
  }
  function P(e) {
    var t = Qo(e);
    if (Re(t)) return e;
  }
  function ae(e, t) {
    if (e === "change") return t;
  }
  var ve = !1;
  if (m) {
    var Te;
    if (m) {
      var He = "oninput" in document;
      if (!He) {
        var Be = document.createElement("div");
        Be.setAttribute("oninput", "return;"), He = typeof Be.oninput == "function";
      }
      Te = He;
    } else Te = !1;
    ve = Te && (!document.documentMode || 9 < document.documentMode);
  }
  function Ye() {
    ys && (ys.detachEvent("onpropertychange", Ge), f = ys = null);
  }
  function Ge(e) {
    if (e.propertyName === "value" && P(f)) {
      var t = [];
      $i(t, f, e, br(e)), os(j, t);
    }
  }
  function ut(e, t, s) {
    e === "focusin" ? (Ye(), ys = t, f = s, ys.attachEvent("onpropertychange", Ge)) : e === "focusout" && Ye();
  }
  function gt(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return P(f);
  }
  function Vt(e, t) {
    if (e === "click") return P(t);
  }
  function ft(e, t) {
    if (e === "input" || e === "change") return P(t);
  }
  function Me(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var it = typeof Object.is == "function" ? Object.is : Me;
  function Ot(e, t) {
    if (it(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var s = Object.keys(e), l = Object.keys(t);
    if (s.length !== l.length) return !1;
    for (l = 0; l < s.length; l++) {
      var u = s[l];
      if (!g.call(t, u) || !it(e[u], t[u])) return !1;
    }
    return !0;
  }
  function io(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function lo(e, t) {
    var s = io(e);
    e = 0;
    for (var l; s; ) {
      if (s.nodeType === 3) {
        if (l = e + s.textContent.length, e <= t && l >= t) return { node: s, offset: t - e };
        e = l;
      }
      e: {
        for (; s; ) {
          if (s.nextSibling) {
            s = s.nextSibling;
            break e;
          }
          s = s.parentNode;
        }
        s = void 0;
      }
      s = io(s);
    }
  }
  function hf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? hf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function pf() {
    for (var e = window, t = xe(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var s = typeof t.contentWindow.location.href == "string";
      } catch {
        s = !1;
      }
      if (s) e = t.contentWindow;
      else break;
      t = xe(e.document);
    }
    return t;
  }
  function _c(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function O2(e) {
    var t = pf(), s = e.focusedElem, l = e.selectionRange;
    if (t !== s && s && s.ownerDocument && hf(s.ownerDocument.documentElement, s)) {
      if (l !== null && _c(s)) {
        if (t = l.start, e = l.end, e === void 0 && (e = t), "selectionStart" in s) s.selectionStart = t, s.selectionEnd = Math.min(e, s.value.length);
        else if (e = (t = s.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var u = s.textContent.length, h = Math.min(l.start, u);
          l = l.end === void 0 ? h : Math.min(l.end, u), !e.extend && h > l && (u = l, l = h, h = u), u = lo(s, h);
          var w = lo(
            s,
            l
          );
          u && w && (e.rangeCount !== 1 || e.anchorNode !== u.node || e.anchorOffset !== u.offset || e.focusNode !== w.node || e.focusOffset !== w.offset) && (t = t.createRange(), t.setStart(u.node, u.offset), e.removeAllRanges(), h > l ? (e.addRange(t), e.extend(w.node, w.offset)) : (t.setEnd(w.node, w.offset), e.addRange(t)));
        }
      }
      for (t = [], e = s; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof s.focus == "function" && s.focus(), s = 0; s < t.length; s++) e = t[s], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var I2 = m && "documentMode" in document && 11 >= document.documentMode, Yo = null, Rc = null, Wi = null, Ac = !1;
  function mf(e, t, s) {
    var l = s.window === s ? s.document : s.nodeType === 9 ? s : s.ownerDocument;
    Ac || Yo == null || Yo !== xe(l) || (l = Yo, "selectionStart" in l && _c(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = { anchorNode: l.anchorNode, anchorOffset: l.anchorOffset, focusNode: l.focusNode, focusOffset: l.focusOffset }), Wi && Ot(Wi, l) || (Wi = l, l = Xl(Rc, "onSelect"), 0 < l.length && (t = new Tt("onSelect", "select", null, t, s), e.push({ event: t, listeners: l }), t.target = Yo)));
  }
  function Yl(e, t) {
    var s = {};
    return s[e.toLowerCase()] = t.toLowerCase(), s["Webkit" + e] = "webkit" + t, s["Moz" + e] = "moz" + t, s;
  }
  var Go = { animationend: Yl("Animation", "AnimationEnd"), animationiteration: Yl("Animation", "AnimationIteration"), animationstart: Yl("Animation", "AnimationStart"), transitionend: Yl("Transition", "TransitionEnd") }, zc = {}, gf = {};
  m && (gf = document.createElement("div").style, "AnimationEvent" in window || (delete Go.animationend.animation, delete Go.animationiteration.animation, delete Go.animationstart.animation), "TransitionEvent" in window || delete Go.transitionend.transition);
  function Gl(e) {
    if (zc[e]) return zc[e];
    if (!Go[e]) return e;
    var t = Go[e], s;
    for (s in t) if (t.hasOwnProperty(s) && s in gf) return zc[e] = t[s];
    return e;
  }
  var yf = Gl("animationend"), xf = Gl("animationiteration"), vf = Gl("animationstart"), wf = Gl("transitionend"), kf = /* @__PURE__ */ new Map(), jf = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function xs(e, t) {
    kf.set(e, t), d(t, [e]);
  }
  for (var Bc = 0; Bc < jf.length; Bc++) {
    var Pc = jf[Bc], F2 = Pc.toLowerCase(), U2 = Pc[0].toUpperCase() + Pc.slice(1);
    xs(F2, "on" + U2);
  }
  xs(yf, "onAnimationEnd"), xs(xf, "onAnimationIteration"), xs(vf, "onAnimationStart"), xs("dblclick", "onDoubleClick"), xs("focusin", "onFocus"), xs("focusout", "onBlur"), xs(wf, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Vi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), H2 = new Set("cancel close invalid load scroll toggle".split(" ").concat(Vi));
  function bf(e, t, s) {
    var l = e.type || "unknown-event";
    e.currentTarget = s, Fr(l, t, void 0, e), e.currentTarget = null;
  }
  function Sf(e, t) {
    t = (t & 4) !== 0;
    for (var s = 0; s < e.length; s++) {
      var l = e[s], u = l.event;
      l = l.listeners;
      e: {
        var h = void 0;
        if (t) for (var w = l.length - 1; 0 <= w; w--) {
          var N = l[w], D = N.instance, ie = N.currentTarget;
          if (N = N.listener, D !== h && u.isPropagationStopped()) break e;
          bf(u, N, ie), h = D;
        }
        else for (w = 0; w < l.length; w++) {
          if (N = l[w], D = N.instance, ie = N.currentTarget, N = N.listener, D !== h && u.isPropagationStopped()) break e;
          bf(u, N, ie), h = D;
        }
      }
    }
    if (Vn) throw e = dr, Vn = !1, dr = null, e;
  }
  function kt(e, t) {
    var s = t[$c];
    s === void 0 && (s = t[$c] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    s.has(l) || (Ef(t, e, 2, !1), s.add(l));
  }
  function Dc(e, t, s) {
    var l = 0;
    t && (l |= 4), Ef(s, e, l, t);
  }
  var Kl = "_reactListening" + Math.random().toString(36).slice(2);
  function Zi(e) {
    if (!e[Kl]) {
      e[Kl] = !0, o.forEach(function(s) {
        s !== "selectionchange" && (H2.has(s) || Dc(s, !1, e), Dc(s, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Kl] || (t[Kl] = !0, Dc("selectionchange", !1, t));
    }
  }
  function Ef(e, t, s, l) {
    switch (_i(t)) {
      case 1:
        var u = Dl;
        break;
      case 4:
        u = Ec;
        break;
      default:
        u = Io;
    }
    s = u.bind(null, t, s, e), u = void 0, !ur || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), l ? u !== void 0 ? e.addEventListener(t, s, { capture: !0, passive: u }) : e.addEventListener(t, s, !0) : u !== void 0 ? e.addEventListener(t, s, { passive: u }) : e.addEventListener(t, s, !1);
  }
  function Oc(e, t, s, l, u) {
    var h = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null) e: for (; ; ) {
      if (l === null) return;
      var w = l.tag;
      if (w === 3 || w === 4) {
        var N = l.stateNode.containerInfo;
        if (N === u || N.nodeType === 8 && N.parentNode === u) break;
        if (w === 4) for (w = l.return; w !== null; ) {
          var D = w.tag;
          if ((D === 3 || D === 4) && (D = w.stateNode.containerInfo, D === u || D.nodeType === 8 && D.parentNode === u)) return;
          w = w.return;
        }
        for (; N !== null; ) {
          if (w = ao(N), w === null) return;
          if (D = w.tag, D === 5 || D === 6) {
            l = h = w;
            continue e;
          }
          N = N.parentNode;
        }
      }
      l = l.return;
    }
    os(function() {
      var ie = h, pe = br(s), ye = [];
      e: {
        var he = kf.get(e);
        if (he !== void 0) {
          var Le = Tt, Ae = e;
          switch (e) {
            case "keypress":
              if (Mr(s) === 0) break e;
            case "keydown":
            case "keyup":
              Le = hr;
              break;
            case "focusin":
              Ae = "focus", Le = zi;
              break;
            case "focusout":
              Ae = "blur", Le = zi;
              break;
            case "beforeblur":
            case "afterblur":
              Le = zi;
              break;
            case "click":
              if (s.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Le = no;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Le = Ul;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Le = Xn;
              break;
            case yf:
            case xf:
            case vf:
              Le = Lr;
              break;
            case wf:
              Le = Mc;
              break;
            case "scroll":
              Le = Ai;
              break;
            case "wheel":
              Le = $l;
              break;
            case "copy":
            case "cut":
            case "paste":
              Le = Hl;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Le = qo;
          }
          var Pe = (t & 4) !== 0, At = !Pe && e === "scroll", Q = Pe ? he !== null ? he + "Capture" : null : he;
          Pe = [];
          for (var q = ie, ee; q !== null; ) {
            ee = q;
            var we = ee.stateNode;
            if (ee.tag === 5 && we !== null && (ee = we, Q !== null && (we = Kt(q, Q), we != null && Pe.push(Yi(q, we, ee)))), At) break;
            q = q.return;
          }
          0 < Pe.length && (he = new Le(he, Ae, null, s, pe), ye.push({ event: he, listeners: Pe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (he = e === "mouseover" || e === "pointerover", Le = e === "mouseout" || e === "pointerout", he && s !== tn && (Ae = s.relatedTarget || s.fromElement) && (ao(Ae) || Ae[Vr])) break e;
          if ((Le || he) && (he = pe.window === pe ? pe : (he = pe.ownerDocument) ? he.defaultView || he.parentWindow : window, Le ? (Ae = s.relatedTarget || s.toElement, Le = ie, Ae = Ae ? ao(Ae) : null, Ae !== null && (At = xn(Ae), Ae !== At || Ae.tag !== 5 && Ae.tag !== 6) && (Ae = null)) : (Le = null, Ae = ie), Le !== Ae)) {
            if (Pe = no, we = "onMouseLeave", Q = "onMouseEnter", q = "mouse", (e === "pointerout" || e === "pointerover") && (Pe = qo, we = "onPointerLeave", Q = "onPointerEnter", q = "pointer"), At = Le == null ? he : Qo(Le), ee = Ae == null ? he : Qo(Ae), he = new Pe(we, q + "leave", Le, s, pe), he.target = At, he.relatedTarget = ee, we = null, ao(pe) === ie && (Pe = new Pe(Q, q + "enter", Ae, s, pe), Pe.target = ee, Pe.relatedTarget = At, we = Pe), At = we, Le && Ae) t: {
              for (Pe = Le, Q = Ae, q = 0, ee = Pe; ee; ee = Ko(ee)) q++;
              for (ee = 0, we = Q; we; we = Ko(we)) ee++;
              for (; 0 < q - ee; ) Pe = Ko(Pe), q--;
              for (; 0 < ee - q; ) Q = Ko(Q), ee--;
              for (; q--; ) {
                if (Pe === Q || Q !== null && Pe === Q.alternate) break t;
                Pe = Ko(Pe), Q = Ko(Q);
              }
              Pe = null;
            }
            else Pe = null;
            Le !== null && Cf(ye, he, Le, Pe, !1), Ae !== null && At !== null && Cf(ye, At, Ae, Pe, !0);
          }
        }
        e: {
          if (he = ie ? Qo(ie) : window, Le = he.nodeName && he.nodeName.toLowerCase(), Le === "select" || Le === "input" && he.type === "file") var Oe = ae;
          else if (Zo(he)) if (ve) Oe = ft;
          else {
            Oe = gt;
            var qe = ut;
          }
          else (Le = he.nodeName) && Le.toLowerCase() === "input" && (he.type === "checkbox" || he.type === "radio") && (Oe = Vt);
          if (Oe && (Oe = Oe(e, ie))) {
            $i(ye, Oe, s, pe);
            break e;
          }
          qe && qe(e, he, ie), e === "focusout" && (qe = he._wrapperState) && qe.controlled && he.type === "number" && ze(he, "number", he.value);
        }
        switch (qe = ie ? Qo(ie) : window, e) {
          case "focusin":
            (Zo(qe) || qe.contentEditable === "true") && (Yo = qe, Rc = ie, Wi = null);
            break;
          case "focusout":
            Wi = Rc = Yo = null;
            break;
          case "mousedown":
            Ac = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ac = !1, mf(ye, s, pe);
            break;
          case "selectionchange":
            if (I2) break;
          case "keydown":
          case "keyup":
            mf(ye, s, pe);
        }
        var $e;
        if (Fi) e: {
          switch (e) {
            case "compositionstart":
              var Ke = "onCompositionStart";
              break e;
            case "compositionend":
              Ke = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Ke = "onCompositionUpdate";
              break e;
          }
          Ke = void 0;
        }
        else _r ? Wo(e, s) && (Ke = "onCompositionEnd") : e === "keydown" && s.keyCode === 229 && (Ke = "onCompositionStart");
        Ke && (Vl && s.locale !== "ko" && (_r || Ke !== "onCompositionStart" ? Ke === "onCompositionEnd" && _r && ($e = Ol()) : (Kn = pe, Ri = "value" in Kn ? Kn.value : Kn.textContent, _r = !0)), qe = Xl(ie, Ke), 0 < qe.length && (Ke = new Uo(Ke, e, null, s, pe), ye.push({ event: Ke, listeners: qe }), $e ? Ke.data = $e : ($e = qi(s), $e !== null && (Ke.data = $e)))), ($e = Ui ? Vo(e, s) : Lc(e, s)) && (ie = Xl(ie, "onBeforeInput"), 0 < ie.length && (pe = new Uo("onBeforeInput", "beforeinput", null, s, pe), ye.push({ event: pe, listeners: ie }), pe.data = $e));
      }
      Sf(ye, t);
    });
  }
  function Yi(e, t, s) {
    return { instance: e, listener: t, currentTarget: s };
  }
  function Xl(e, t) {
    for (var s = t + "Capture", l = []; e !== null; ) {
      var u = e, h = u.stateNode;
      u.tag === 5 && h !== null && (u = h, h = Kt(e, s), h != null && l.unshift(Yi(e, h, u)), h = Kt(e, t), h != null && l.push(Yi(e, h, u))), e = e.return;
    }
    return l;
  }
  function Ko(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Cf(e, t, s, l, u) {
    for (var h = t._reactName, w = []; s !== null && s !== l; ) {
      var N = s, D = N.alternate, ie = N.stateNode;
      if (D !== null && D === l) break;
      N.tag === 5 && ie !== null && (N = ie, u ? (D = Kt(s, h), D != null && w.unshift(Yi(s, D, N))) : u || (D = Kt(s, h), D != null && w.push(Yi(s, D, N)))), s = s.return;
    }
    w.length !== 0 && e.push({ event: t, listeners: w });
  }
  var q2 = /\r\n?/g, $2 = /\u0000|\uFFFD/g;
  function Nf(e) {
    return (typeof e == "string" ? e : "" + e).replace(q2, `
`).replace($2, "");
  }
  function Ql(e, t, s) {
    if (t = Nf(t), Nf(e) !== t && s) throw Error(a(425));
  }
  function Jl() {
  }
  var Ic = null, Fc = null;
  function Uc(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Hc = typeof setTimeout == "function" ? setTimeout : void 0, W2 = typeof clearTimeout == "function" ? clearTimeout : void 0, Tf = typeof Promise == "function" ? Promise : void 0, V2 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Tf < "u" ? function(e) {
    return Tf.resolve(null).then(e).catch(Z2);
  } : Hc;
  function Z2(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function qc(e, t) {
    var s = t, l = 0;
    do {
      var u = s.nextSibling;
      if (e.removeChild(s), u && u.nodeType === 8) if (s = u.data, s === "/$") {
        if (l === 0) {
          e.removeChild(u), ps(t);
          return;
        }
        l--;
      } else s !== "$" && s !== "$?" && s !== "$!" || l++;
      s = u;
    } while (s);
    ps(t);
  }
  function vs(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Mf(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var s = e.data;
        if (s === "$" || s === "$!" || s === "$?") {
          if (t === 0) return e;
          t--;
        } else s === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Xo = Math.random().toString(36).slice(2), Rr = "__reactFiber$" + Xo, Gi = "__reactProps$" + Xo, Vr = "__reactContainer$" + Xo, $c = "__reactEvents$" + Xo, Y2 = "__reactListeners$" + Xo, G2 = "__reactHandles$" + Xo;
  function ao(e) {
    var t = e[Rr];
    if (t) return t;
    for (var s = e.parentNode; s; ) {
      if (t = s[Vr] || s[Rr]) {
        if (s = t.alternate, t.child !== null || s !== null && s.child !== null) for (e = Mf(e); e !== null; ) {
          if (s = e[Rr]) return s;
          e = Mf(e);
        }
        return t;
      }
      e = s, s = e.parentNode;
    }
    return null;
  }
  function Ki(e) {
    return e = e[Rr] || e[Vr], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Qo(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(a(33));
  }
  function ea(e) {
    return e[Gi] || null;
  }
  var Wc = [], Jo = -1;
  function ws(e) {
    return { current: e };
  }
  function jt(e) {
    0 > Jo || (e.current = Wc[Jo], Wc[Jo] = null, Jo--);
  }
  function vt(e, t) {
    Jo++, Wc[Jo] = e.current, e.current = t;
  }
  var ks = {}, on = ws(ks), bn = ws(!1), co = ks;
  function ei(e, t) {
    var s = e.type.contextTypes;
    if (!s) return ks;
    var l = e.stateNode;
    if (l && l.__reactInternalMemoizedUnmaskedChildContext === t) return l.__reactInternalMemoizedMaskedChildContext;
    var u = {}, h;
    for (h in s) u[h] = t[h];
    return l && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = u), u;
  }
  function Sn(e) {
    return e = e.childContextTypes, e != null;
  }
  function ta() {
    jt(bn), jt(on);
  }
  function Lf(e, t, s) {
    if (on.current !== ks) throw Error(a(168));
    vt(on, t), vt(bn, s);
  }
  function _f(e, t, s) {
    var l = e.stateNode;
    if (t = t.childContextTypes, typeof l.getChildContext != "function") return s;
    l = l.getChildContext();
    for (var u in l) if (!(u in t)) throw Error(a(108, oe(e) || "Unknown", u));
    return ne({}, s, l);
  }
  function na(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || ks, co = on.current, vt(on, e), vt(bn, bn.current), !0;
  }
  function Rf(e, t, s) {
    var l = e.stateNode;
    if (!l) throw Error(a(169));
    s ? (e = _f(e, t, co), l.__reactInternalMemoizedMergedChildContext = e, jt(bn), jt(on), vt(on, e)) : jt(bn), vt(bn, s);
  }
  var Zr = null, ra = !1, Vc = !1;
  function Af(e) {
    Zr === null ? Zr = [e] : Zr.push(e);
  }
  function K2(e) {
    ra = !0, Af(e);
  }
  function js() {
    if (!Vc && Zr !== null) {
      Vc = !0;
      var e = 0, t = ct;
      try {
        var s = Zr;
        for (ct = 1; e < s.length; e++) {
          var l = s[e];
          do
            l = l(!0);
          while (l !== null);
        }
        Zr = null, ra = !1;
      } catch (u) {
        throw Zr !== null && (Zr = Zr.slice(e + 1)), vn(Sr, js), u;
      } finally {
        ct = t, Vc = !1;
      }
    }
    return null;
  }
  var ti = [], ni = 0, sa = null, oa = 0, Qn = [], Jn = 0, uo = null, Yr = 1, Gr = "";
  function fo(e, t) {
    ti[ni++] = oa, ti[ni++] = sa, sa = e, oa = t;
  }
  function zf(e, t, s) {
    Qn[Jn++] = Yr, Qn[Jn++] = Gr, Qn[Jn++] = uo, uo = e;
    var l = Yr;
    e = Gr;
    var u = 32 - Wt(l) - 1;
    l &= ~(1 << u), s += 1;
    var h = 32 - Wt(t) + u;
    if (30 < h) {
      var w = u - u % 5;
      h = (l & (1 << w) - 1).toString(32), l >>= w, u -= w, Yr = 1 << 32 - Wt(t) + u | s << u | l, Gr = h + e;
    } else Yr = 1 << h | s << u | l, Gr = e;
  }
  function Zc(e) {
    e.return !== null && (fo(e, 1), zf(e, 1, 0));
  }
  function Yc(e) {
    for (; e === sa; ) sa = ti[--ni], ti[ni] = null, oa = ti[--ni], ti[ni] = null;
    for (; e === uo; ) uo = Qn[--Jn], Qn[Jn] = null, Gr = Qn[--Jn], Qn[Jn] = null, Yr = Qn[--Jn], Qn[Jn] = null;
  }
  var In = null, Fn = null, St = !1, pr = null;
  function Bf(e, t) {
    var s = rr(5, null, null, 0);
    s.elementType = "DELETED", s.stateNode = t, s.return = e, t = e.deletions, t === null ? (e.deletions = [s], e.flags |= 16) : t.push(s);
  }
  function Pf(e, t) {
    switch (e.tag) {
      case 5:
        var s = e.type;
        return t = t.nodeType !== 1 || s.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, In = e, Fn = vs(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, In = e, Fn = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (s = uo !== null ? { id: Yr, overflow: Gr } : null, e.memoizedState = { dehydrated: t, treeContext: s, retryLane: 1073741824 }, s = rr(18, null, null, 0), s.stateNode = t, s.return = e, e.child = s, In = e, Fn = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Gc(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Kc(e) {
    if (St) {
      var t = Fn;
      if (t) {
        var s = t;
        if (!Pf(e, t)) {
          if (Gc(e)) throw Error(a(418));
          t = vs(s.nextSibling);
          var l = In;
          t && Pf(e, t) ? Bf(l, s) : (e.flags = e.flags & -4097 | 2, St = !1, In = e);
        }
      } else {
        if (Gc(e)) throw Error(a(418));
        e.flags = e.flags & -4097 | 2, St = !1, In = e;
      }
    }
  }
  function Df(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    In = e;
  }
  function ia(e) {
    if (e !== In) return !1;
    if (!St) return Df(e), St = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Uc(e.type, e.memoizedProps)), t && (t = Fn)) {
      if (Gc(e)) throw Of(), Error(a(418));
      for (; t; ) Bf(e, t), t = vs(t.nextSibling);
    }
    if (Df(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var s = e.data;
            if (s === "/$") {
              if (t === 0) {
                Fn = vs(e.nextSibling);
                break e;
              }
              t--;
            } else s !== "$" && s !== "$!" && s !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Fn = null;
      }
    } else Fn = In ? vs(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Of() {
    for (var e = Fn; e; ) e = vs(e.nextSibling);
  }
  function ri() {
    Fn = In = null, St = !1;
  }
  function Xc(e) {
    pr === null ? pr = [e] : pr.push(e);
  }
  var X2 = V.ReactCurrentBatchConfig;
  function Xi(e, t, s) {
    if (e = s.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (s._owner) {
        if (s = s._owner, s) {
          if (s.tag !== 1) throw Error(a(309));
          var l = s.stateNode;
        }
        if (!l) throw Error(a(147, e));
        var u = l, h = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === h ? t.ref : (t = function(w) {
          var N = u.refs;
          w === null ? delete N[h] : N[h] = w;
        }, t._stringRef = h, t);
      }
      if (typeof e != "string") throw Error(a(284));
      if (!s._owner) throw Error(a(290, e));
    }
    return e;
  }
  function la(e, t) {
    throw e = Object.prototype.toString.call(t), Error(a(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function If(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Ff(e) {
    function t(Q, q) {
      if (e) {
        var ee = Q.deletions;
        ee === null ? (Q.deletions = [q], Q.flags |= 16) : ee.push(q);
      }
    }
    function s(Q, q) {
      if (!e) return null;
      for (; q !== null; ) t(Q, q), q = q.sibling;
      return null;
    }
    function l(Q, q) {
      for (Q = /* @__PURE__ */ new Map(); q !== null; ) q.key !== null ? Q.set(q.key, q) : Q.set(q.index, q), q = q.sibling;
      return Q;
    }
    function u(Q, q) {
      return Q = Ls(Q, q), Q.index = 0, Q.sibling = null, Q;
    }
    function h(Q, q, ee) {
      return Q.index = ee, e ? (ee = Q.alternate, ee !== null ? (ee = ee.index, ee < q ? (Q.flags |= 2, q) : ee) : (Q.flags |= 2, q)) : (Q.flags |= 1048576, q);
    }
    function w(Q) {
      return e && Q.alternate === null && (Q.flags |= 2), Q;
    }
    function N(Q, q, ee, we) {
      return q === null || q.tag !== 6 ? (q = Hu(ee, Q.mode, we), q.return = Q, q) : (q = u(q, ee), q.return = Q, q);
    }
    function D(Q, q, ee, we) {
      var Oe = ee.type;
      return Oe === te ? pe(Q, q, ee.props.children, we, ee.key) : q !== null && (q.elementType === Oe || typeof Oe == "object" && Oe !== null && Oe.$$typeof === R && If(Oe) === q.type) ? (we = u(q, ee.props), we.ref = Xi(Q, q, ee), we.return = Q, we) : (we = _a(ee.type, ee.key, ee.props, null, Q.mode, we), we.ref = Xi(Q, q, ee), we.return = Q, we);
    }
    function ie(Q, q, ee, we) {
      return q === null || q.tag !== 4 || q.stateNode.containerInfo !== ee.containerInfo || q.stateNode.implementation !== ee.implementation ? (q = qu(ee, Q.mode, we), q.return = Q, q) : (q = u(q, ee.children || []), q.return = Q, q);
    }
    function pe(Q, q, ee, we, Oe) {
      return q === null || q.tag !== 7 ? (q = wo(ee, Q.mode, we, Oe), q.return = Q, q) : (q = u(q, ee), q.return = Q, q);
    }
    function ye(Q, q, ee) {
      if (typeof q == "string" && q !== "" || typeof q == "number") return q = Hu("" + q, Q.mode, ee), q.return = Q, q;
      if (typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case _:
            return ee = _a(q.type, q.key, q.props, null, Q.mode, ee), ee.ref = Xi(Q, null, q), ee.return = Q, ee;
          case J:
            return q = qu(q, Q.mode, ee), q.return = Q, q;
          case R:
            var we = q._init;
            return ye(Q, we(q._payload), ee);
        }
        if (Ze(q) || Y(q)) return q = wo(q, Q.mode, ee, null), q.return = Q, q;
        la(Q, q);
      }
      return null;
    }
    function he(Q, q, ee, we) {
      var Oe = q !== null ? q.key : null;
      if (typeof ee == "string" && ee !== "" || typeof ee == "number") return Oe !== null ? null : N(Q, q, "" + ee, we);
      if (typeof ee == "object" && ee !== null) {
        switch (ee.$$typeof) {
          case _:
            return ee.key === Oe ? D(Q, q, ee, we) : null;
          case J:
            return ee.key === Oe ? ie(Q, q, ee, we) : null;
          case R:
            return Oe = ee._init, he(
              Q,
              q,
              Oe(ee._payload),
              we
            );
        }
        if (Ze(ee) || Y(ee)) return Oe !== null ? null : pe(Q, q, ee, we, null);
        la(Q, ee);
      }
      return null;
    }
    function Le(Q, q, ee, we, Oe) {
      if (typeof we == "string" && we !== "" || typeof we == "number") return Q = Q.get(ee) || null, N(q, Q, "" + we, Oe);
      if (typeof we == "object" && we !== null) {
        switch (we.$$typeof) {
          case _:
            return Q = Q.get(we.key === null ? ee : we.key) || null, D(q, Q, we, Oe);
          case J:
            return Q = Q.get(we.key === null ? ee : we.key) || null, ie(q, Q, we, Oe);
          case R:
            var qe = we._init;
            return Le(Q, q, ee, qe(we._payload), Oe);
        }
        if (Ze(we) || Y(we)) return Q = Q.get(ee) || null, pe(q, Q, we, Oe, null);
        la(q, we);
      }
      return null;
    }
    function Ae(Q, q, ee, we) {
      for (var Oe = null, qe = null, $e = q, Ke = q = 0, Gt = null; $e !== null && Ke < ee.length; Ke++) {
        $e.index > Ke ? (Gt = $e, $e = null) : Gt = $e.sibling;
        var dt = he(Q, $e, ee[Ke], we);
        if (dt === null) {
          $e === null && ($e = Gt);
          break;
        }
        e && $e && dt.alternate === null && t(Q, $e), q = h(dt, q, Ke), qe === null ? Oe = dt : qe.sibling = dt, qe = dt, $e = Gt;
      }
      if (Ke === ee.length) return s(Q, $e), St && fo(Q, Ke), Oe;
      if ($e === null) {
        for (; Ke < ee.length; Ke++) $e = ye(Q, ee[Ke], we), $e !== null && (q = h($e, q, Ke), qe === null ? Oe = $e : qe.sibling = $e, qe = $e);
        return St && fo(Q, Ke), Oe;
      }
      for ($e = l(Q, $e); Ke < ee.length; Ke++) Gt = Le($e, Q, Ke, ee[Ke], we), Gt !== null && (e && Gt.alternate !== null && $e.delete(Gt.key === null ? Ke : Gt.key), q = h(Gt, q, Ke), qe === null ? Oe = Gt : qe.sibling = Gt, qe = Gt);
      return e && $e.forEach(function(_s) {
        return t(Q, _s);
      }), St && fo(Q, Ke), Oe;
    }
    function Pe(Q, q, ee, we) {
      var Oe = Y(ee);
      if (typeof Oe != "function") throw Error(a(150));
      if (ee = Oe.call(ee), ee == null) throw Error(a(151));
      for (var qe = Oe = null, $e = q, Ke = q = 0, Gt = null, dt = ee.next(); $e !== null && !dt.done; Ke++, dt = ee.next()) {
        $e.index > Ke ? (Gt = $e, $e = null) : Gt = $e.sibling;
        var _s = he(Q, $e, dt.value, we);
        if (_s === null) {
          $e === null && ($e = Gt);
          break;
        }
        e && $e && _s.alternate === null && t(Q, $e), q = h(_s, q, Ke), qe === null ? Oe = _s : qe.sibling = _s, qe = _s, $e = Gt;
      }
      if (dt.done) return s(
        Q,
        $e
      ), St && fo(Q, Ke), Oe;
      if ($e === null) {
        for (; !dt.done; Ke++, dt = ee.next()) dt = ye(Q, dt.value, we), dt !== null && (q = h(dt, q, Ke), qe === null ? Oe = dt : qe.sibling = dt, qe = dt);
        return St && fo(Q, Ke), Oe;
      }
      for ($e = l(Q, $e); !dt.done; Ke++, dt = ee.next()) dt = Le($e, Q, Ke, dt.value, we), dt !== null && (e && dt.alternate !== null && $e.delete(dt.key === null ? Ke : dt.key), q = h(dt, q, Ke), qe === null ? Oe = dt : qe.sibling = dt, qe = dt);
      return e && $e.forEach(function(Lg) {
        return t(Q, Lg);
      }), St && fo(Q, Ke), Oe;
    }
    function At(Q, q, ee, we) {
      if (typeof ee == "object" && ee !== null && ee.type === te && ee.key === null && (ee = ee.props.children), typeof ee == "object" && ee !== null) {
        switch (ee.$$typeof) {
          case _:
            e: {
              for (var Oe = ee.key, qe = q; qe !== null; ) {
                if (qe.key === Oe) {
                  if (Oe = ee.type, Oe === te) {
                    if (qe.tag === 7) {
                      s(Q, qe.sibling), q = u(qe, ee.props.children), q.return = Q, Q = q;
                      break e;
                    }
                  } else if (qe.elementType === Oe || typeof Oe == "object" && Oe !== null && Oe.$$typeof === R && If(Oe) === qe.type) {
                    s(Q, qe.sibling), q = u(qe, ee.props), q.ref = Xi(Q, qe, ee), q.return = Q, Q = q;
                    break e;
                  }
                  s(Q, qe);
                  break;
                } else t(Q, qe);
                qe = qe.sibling;
              }
              ee.type === te ? (q = wo(ee.props.children, Q.mode, we, ee.key), q.return = Q, Q = q) : (we = _a(ee.type, ee.key, ee.props, null, Q.mode, we), we.ref = Xi(Q, q, ee), we.return = Q, Q = we);
            }
            return w(Q);
          case J:
            e: {
              for (qe = ee.key; q !== null; ) {
                if (q.key === qe) if (q.tag === 4 && q.stateNode.containerInfo === ee.containerInfo && q.stateNode.implementation === ee.implementation) {
                  s(Q, q.sibling), q = u(q, ee.children || []), q.return = Q, Q = q;
                  break e;
                } else {
                  s(Q, q);
                  break;
                }
                else t(Q, q);
                q = q.sibling;
              }
              q = qu(ee, Q.mode, we), q.return = Q, Q = q;
            }
            return w(Q);
          case R:
            return qe = ee._init, At(Q, q, qe(ee._payload), we);
        }
        if (Ze(ee)) return Ae(Q, q, ee, we);
        if (Y(ee)) return Pe(Q, q, ee, we);
        la(Q, ee);
      }
      return typeof ee == "string" && ee !== "" || typeof ee == "number" ? (ee = "" + ee, q !== null && q.tag === 6 ? (s(Q, q.sibling), q = u(q, ee), q.return = Q, Q = q) : (s(Q, q), q = Hu(ee, Q.mode, we), q.return = Q, Q = q), w(Q)) : s(Q, q);
    }
    return At;
  }
  var si = Ff(!0), Uf = Ff(!1), aa = ws(null), ca = null, oi = null, Qc = null;
  function Jc() {
    Qc = oi = ca = null;
  }
  function eu(e) {
    var t = aa.current;
    jt(aa), e._currentValue = t;
  }
  function tu(e, t, s) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === s) break;
      e = e.return;
    }
  }
  function ii(e, t) {
    ca = e, Qc = oi = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (En = !0), e.firstContext = null);
  }
  function er(e) {
    var t = e._currentValue;
    if (Qc !== e) if (e = { context: e, memoizedValue: t, next: null }, oi === null) {
      if (ca === null) throw Error(a(308));
      oi = e, ca.dependencies = { lanes: 0, firstContext: e };
    } else oi = oi.next = e;
    return t;
  }
  var ho = null;
  function nu(e) {
    ho === null ? ho = [e] : ho.push(e);
  }
  function Hf(e, t, s, l) {
    var u = t.interleaved;
    return u === null ? (s.next = s, nu(t)) : (s.next = u.next, u.next = s), t.interleaved = s, Kr(e, l);
  }
  function Kr(e, t) {
    e.lanes |= t;
    var s = e.alternate;
    for (s !== null && (s.lanes |= t), s = e, e = e.return; e !== null; ) e.childLanes |= t, s = e.alternate, s !== null && (s.childLanes |= t), s = e, e = e.return;
    return s.tag === 3 ? s.stateNode : null;
  }
  var bs = !1;
  function ru(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function qf(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Xr(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ss(e, t, s) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (lt & 2) !== 0) {
      var u = l.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), l.pending = t, Kr(e, s);
    }
    return u = l.interleaved, u === null ? (t.next = t, nu(l)) : (t.next = u.next, u.next = t), l.interleaved = t, Kr(e, s);
  }
  function ua(e, t, s) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (s & 4194240) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, s |= l, t.lanes = s, Bn(e, s);
    }
  }
  function $f(e, t) {
    var s = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, s === l)) {
      var u = null, h = null;
      if (s = s.firstBaseUpdate, s !== null) {
        do {
          var w = { eventTime: s.eventTime, lane: s.lane, tag: s.tag, payload: s.payload, callback: s.callback, next: null };
          h === null ? u = h = w : h = h.next = w, s = s.next;
        } while (s !== null);
        h === null ? u = h = t : h = h.next = t;
      } else u = h = t;
      s = { baseState: l.baseState, firstBaseUpdate: u, lastBaseUpdate: h, shared: l.shared, effects: l.effects }, e.updateQueue = s;
      return;
    }
    e = s.lastBaseUpdate, e === null ? s.firstBaseUpdate = t : e.next = t, s.lastBaseUpdate = t;
  }
  function da(e, t, s, l) {
    var u = e.updateQueue;
    bs = !1;
    var h = u.firstBaseUpdate, w = u.lastBaseUpdate, N = u.shared.pending;
    if (N !== null) {
      u.shared.pending = null;
      var D = N, ie = D.next;
      D.next = null, w === null ? h = ie : w.next = ie, w = D;
      var pe = e.alternate;
      pe !== null && (pe = pe.updateQueue, N = pe.lastBaseUpdate, N !== w && (N === null ? pe.firstBaseUpdate = ie : N.next = ie, pe.lastBaseUpdate = D));
    }
    if (h !== null) {
      var ye = u.baseState;
      w = 0, pe = ie = D = null, N = h;
      do {
        var he = N.lane, Le = N.eventTime;
        if ((l & he) === he) {
          pe !== null && (pe = pe.next = {
            eventTime: Le,
            lane: 0,
            tag: N.tag,
            payload: N.payload,
            callback: N.callback,
            next: null
          });
          e: {
            var Ae = e, Pe = N;
            switch (he = t, Le = s, Pe.tag) {
              case 1:
                if (Ae = Pe.payload, typeof Ae == "function") {
                  ye = Ae.call(Le, ye, he);
                  break e;
                }
                ye = Ae;
                break e;
              case 3:
                Ae.flags = Ae.flags & -65537 | 128;
              case 0:
                if (Ae = Pe.payload, he = typeof Ae == "function" ? Ae.call(Le, ye, he) : Ae, he == null) break e;
                ye = ne({}, ye, he);
                break e;
              case 2:
                bs = !0;
            }
          }
          N.callback !== null && N.lane !== 0 && (e.flags |= 64, he = u.effects, he === null ? u.effects = [N] : he.push(N));
        } else Le = { eventTime: Le, lane: he, tag: N.tag, payload: N.payload, callback: N.callback, next: null }, pe === null ? (ie = pe = Le, D = ye) : pe = pe.next = Le, w |= he;
        if (N = N.next, N === null) {
          if (N = u.shared.pending, N === null) break;
          he = N, N = he.next, he.next = null, u.lastBaseUpdate = he, u.shared.pending = null;
        }
      } while (!0);
      if (pe === null && (D = ye), u.baseState = D, u.firstBaseUpdate = ie, u.lastBaseUpdate = pe, t = u.shared.interleaved, t !== null) {
        u = t;
        do
          w |= u.lane, u = u.next;
        while (u !== t);
      } else h === null && (u.shared.lanes = 0);
      go |= w, e.lanes = w, e.memoizedState = ye;
    }
  }
  function Wf(e, t, s) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var l = e[t], u = l.callback;
      if (u !== null) {
        if (l.callback = null, l = s, typeof u != "function") throw Error(a(191, u));
        u.call(l);
      }
    }
  }
  var Qi = {}, Ar = ws(Qi), Ji = ws(Qi), el = ws(Qi);
  function po(e) {
    if (e === Qi) throw Error(a(174));
    return e;
  }
  function su(e, t) {
    switch (vt(el, t), vt(Ji, e), vt(Ar, Qi), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : st(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = st(t, e);
    }
    jt(Ar), vt(Ar, t);
  }
  function li() {
    jt(Ar), jt(Ji), jt(el);
  }
  function Vf(e) {
    po(el.current);
    var t = po(Ar.current), s = st(t, e.type);
    t !== s && (vt(Ji, e), vt(Ar, s));
  }
  function ou(e) {
    Ji.current === e && (jt(Ar), jt(Ji));
  }
  var Ct = ws(0);
  function fa(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var s = t.memoizedState;
        if (s !== null && (s = s.dehydrated, s === null || s.data === "$?" || s.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var iu = [];
  function lu() {
    for (var e = 0; e < iu.length; e++) iu[e]._workInProgressVersionPrimary = null;
    iu.length = 0;
  }
  var ha = V.ReactCurrentDispatcher, au = V.ReactCurrentBatchConfig, mo = 0, Nt = null, Ut = null, Zt = null, pa = !1, tl = !1, nl = 0, Q2 = 0;
  function ln() {
    throw Error(a(321));
  }
  function cu(e, t) {
    if (t === null) return !1;
    for (var s = 0; s < t.length && s < e.length; s++) if (!it(e[s], t[s])) return !1;
    return !0;
  }
  function uu(e, t, s, l, u, h) {
    if (mo = h, Nt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ha.current = e === null || e.memoizedState === null ? ng : rg, e = s(l, u), tl) {
      h = 0;
      do {
        if (tl = !1, nl = 0, 25 <= h) throw Error(a(301));
        h += 1, Zt = Ut = null, t.updateQueue = null, ha.current = sg, e = s(l, u);
      } while (tl);
    }
    if (ha.current = ya, t = Ut !== null && Ut.next !== null, mo = 0, Zt = Ut = Nt = null, pa = !1, t) throw Error(a(300));
    return e;
  }
  function du() {
    var e = nl !== 0;
    return nl = 0, e;
  }
  function zr() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Zt === null ? Nt.memoizedState = Zt = e : Zt = Zt.next = e, Zt;
  }
  function tr() {
    if (Ut === null) {
      var e = Nt.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ut.next;
    var t = Zt === null ? Nt.memoizedState : Zt.next;
    if (t !== null) Zt = t, Ut = e;
    else {
      if (e === null) throw Error(a(310));
      Ut = e, e = { memoizedState: Ut.memoizedState, baseState: Ut.baseState, baseQueue: Ut.baseQueue, queue: Ut.queue, next: null }, Zt === null ? Nt.memoizedState = Zt = e : Zt = Zt.next = e;
    }
    return Zt;
  }
  function rl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function fu(e) {
    var t = tr(), s = t.queue;
    if (s === null) throw Error(a(311));
    s.lastRenderedReducer = e;
    var l = Ut, u = l.baseQueue, h = s.pending;
    if (h !== null) {
      if (u !== null) {
        var w = u.next;
        u.next = h.next, h.next = w;
      }
      l.baseQueue = u = h, s.pending = null;
    }
    if (u !== null) {
      h = u.next, l = l.baseState;
      var N = w = null, D = null, ie = h;
      do {
        var pe = ie.lane;
        if ((mo & pe) === pe) D !== null && (D = D.next = { lane: 0, action: ie.action, hasEagerState: ie.hasEagerState, eagerState: ie.eagerState, next: null }), l = ie.hasEagerState ? ie.eagerState : e(l, ie.action);
        else {
          var ye = {
            lane: pe,
            action: ie.action,
            hasEagerState: ie.hasEagerState,
            eagerState: ie.eagerState,
            next: null
          };
          D === null ? (N = D = ye, w = l) : D = D.next = ye, Nt.lanes |= pe, go |= pe;
        }
        ie = ie.next;
      } while (ie !== null && ie !== h);
      D === null ? w = l : D.next = N, it(l, t.memoizedState) || (En = !0), t.memoizedState = l, t.baseState = w, t.baseQueue = D, s.lastRenderedState = l;
    }
    if (e = s.interleaved, e !== null) {
      u = e;
      do
        h = u.lane, Nt.lanes |= h, go |= h, u = u.next;
      while (u !== e);
    } else u === null && (s.lanes = 0);
    return [t.memoizedState, s.dispatch];
  }
  function hu(e) {
    var t = tr(), s = t.queue;
    if (s === null) throw Error(a(311));
    s.lastRenderedReducer = e;
    var l = s.dispatch, u = s.pending, h = t.memoizedState;
    if (u !== null) {
      s.pending = null;
      var w = u = u.next;
      do
        h = e(h, w.action), w = w.next;
      while (w !== u);
      it(h, t.memoizedState) || (En = !0), t.memoizedState = h, t.baseQueue === null && (t.baseState = h), s.lastRenderedState = h;
    }
    return [h, l];
  }
  function Zf() {
  }
  function Yf(e, t) {
    var s = Nt, l = tr(), u = t(), h = !it(l.memoizedState, u);
    if (h && (l.memoizedState = u, En = !0), l = l.queue, pu(Xf.bind(null, s, l, e), [e]), l.getSnapshot !== t || h || Zt !== null && Zt.memoizedState.tag & 1) {
      if (s.flags |= 2048, sl(9, Kf.bind(null, s, l, u, t), void 0, null), Yt === null) throw Error(a(349));
      (mo & 30) !== 0 || Gf(s, t, u);
    }
    return u;
  }
  function Gf(e, t, s) {
    e.flags |= 16384, e = { getSnapshot: t, value: s }, t = Nt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Nt.updateQueue = t, t.stores = [e]) : (s = t.stores, s === null ? t.stores = [e] : s.push(e));
  }
  function Kf(e, t, s, l) {
    t.value = s, t.getSnapshot = l, Qf(t) && Jf(e);
  }
  function Xf(e, t, s) {
    return s(function() {
      Qf(t) && Jf(e);
    });
  }
  function Qf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var s = t();
      return !it(e, s);
    } catch {
      return !0;
    }
  }
  function Jf(e) {
    var t = Kr(e, 1);
    t !== null && xr(t, e, 1, -1);
  }
  function eh(e) {
    var t = zr();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: rl, lastRenderedState: e }, t.queue = e, e = e.dispatch = tg.bind(null, Nt, e), [t.memoizedState, e];
  }
  function sl(e, t, s, l) {
    return e = { tag: e, create: t, destroy: s, deps: l, next: null }, t = Nt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Nt.updateQueue = t, t.lastEffect = e.next = e) : (s = t.lastEffect, s === null ? t.lastEffect = e.next = e : (l = s.next, s.next = e, e.next = l, t.lastEffect = e)), e;
  }
  function th() {
    return tr().memoizedState;
  }
  function ma(e, t, s, l) {
    var u = zr();
    Nt.flags |= e, u.memoizedState = sl(1 | t, s, void 0, l === void 0 ? null : l);
  }
  function ga(e, t, s, l) {
    var u = tr();
    l = l === void 0 ? null : l;
    var h = void 0;
    if (Ut !== null) {
      var w = Ut.memoizedState;
      if (h = w.destroy, l !== null && cu(l, w.deps)) {
        u.memoizedState = sl(t, s, h, l);
        return;
      }
    }
    Nt.flags |= e, u.memoizedState = sl(1 | t, s, h, l);
  }
  function nh(e, t) {
    return ma(8390656, 8, e, t);
  }
  function pu(e, t) {
    return ga(2048, 8, e, t);
  }
  function rh(e, t) {
    return ga(4, 2, e, t);
  }
  function sh(e, t) {
    return ga(4, 4, e, t);
  }
  function oh(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function ih(e, t, s) {
    return s = s != null ? s.concat([e]) : null, ga(4, 4, oh.bind(null, t, e), s);
  }
  function mu() {
  }
  function lh(e, t) {
    var s = tr();
    t = t === void 0 ? null : t;
    var l = s.memoizedState;
    return l !== null && t !== null && cu(t, l[1]) ? l[0] : (s.memoizedState = [e, t], e);
  }
  function ah(e, t) {
    var s = tr();
    t = t === void 0 ? null : t;
    var l = s.memoizedState;
    return l !== null && t !== null && cu(t, l[1]) ? l[0] : (e = e(), s.memoizedState = [e, t], e);
  }
  function ch(e, t, s) {
    return (mo & 21) === 0 ? (e.baseState && (e.baseState = !1, En = !0), e.memoizedState = s) : (it(s, t) || (s = cs(), Nt.lanes |= s, go |= s, e.baseState = !0), t);
  }
  function J2(e, t) {
    var s = ct;
    ct = s !== 0 && 4 > s ? s : 4, e(!0);
    var l = au.transition;
    au.transition = {};
    try {
      e(!1), t();
    } finally {
      ct = s, au.transition = l;
    }
  }
  function uh() {
    return tr().memoizedState;
  }
  function eg(e, t, s) {
    var l = Ts(e);
    if (s = { lane: l, action: s, hasEagerState: !1, eagerState: null, next: null }, dh(e)) fh(t, s);
    else if (s = Hf(e, t, s, l), s !== null) {
      var u = pn();
      xr(s, e, l, u), hh(s, t, l);
    }
  }
  function tg(e, t, s) {
    var l = Ts(e), u = { lane: l, action: s, hasEagerState: !1, eagerState: null, next: null };
    if (dh(e)) fh(t, u);
    else {
      var h = e.alternate;
      if (e.lanes === 0 && (h === null || h.lanes === 0) && (h = t.lastRenderedReducer, h !== null)) try {
        var w = t.lastRenderedState, N = h(w, s);
        if (u.hasEagerState = !0, u.eagerState = N, it(N, w)) {
          var D = t.interleaved;
          D === null ? (u.next = u, nu(t)) : (u.next = D.next, D.next = u), t.interleaved = u;
          return;
        }
      } catch {
      }
      s = Hf(e, t, u, l), s !== null && (u = pn(), xr(s, e, l, u), hh(s, t, l));
    }
  }
  function dh(e) {
    var t = e.alternate;
    return e === Nt || t !== null && t === Nt;
  }
  function fh(e, t) {
    tl = pa = !0;
    var s = e.pending;
    s === null ? t.next = t : (t.next = s.next, s.next = t), e.pending = t;
  }
  function hh(e, t, s) {
    if ((s & 4194240) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, s |= l, t.lanes = s, Bn(e, s);
    }
  }
  var ya = { readContext: er, useCallback: ln, useContext: ln, useEffect: ln, useImperativeHandle: ln, useInsertionEffect: ln, useLayoutEffect: ln, useMemo: ln, useReducer: ln, useRef: ln, useState: ln, useDebugValue: ln, useDeferredValue: ln, useTransition: ln, useMutableSource: ln, useSyncExternalStore: ln, useId: ln, unstable_isNewReconciler: !1 }, ng = { readContext: er, useCallback: function(e, t) {
    return zr().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: er, useEffect: nh, useImperativeHandle: function(e, t, s) {
    return s = s != null ? s.concat([e]) : null, ma(
      4194308,
      4,
      oh.bind(null, t, e),
      s
    );
  }, useLayoutEffect: function(e, t) {
    return ma(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return ma(4, 2, e, t);
  }, useMemo: function(e, t) {
    var s = zr();
    return t = t === void 0 ? null : t, e = e(), s.memoizedState = [e, t], e;
  }, useReducer: function(e, t, s) {
    var l = zr();
    return t = s !== void 0 ? s(t) : t, l.memoizedState = l.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, l.queue = e, e = e.dispatch = eg.bind(null, Nt, e), [l.memoizedState, e];
  }, useRef: function(e) {
    var t = zr();
    return e = { current: e }, t.memoizedState = e;
  }, useState: eh, useDebugValue: mu, useDeferredValue: function(e) {
    return zr().memoizedState = e;
  }, useTransition: function() {
    var e = eh(!1), t = e[0];
    return e = J2.bind(null, e[1]), zr().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, s) {
    var l = Nt, u = zr();
    if (St) {
      if (s === void 0) throw Error(a(407));
      s = s();
    } else {
      if (s = t(), Yt === null) throw Error(a(349));
      (mo & 30) !== 0 || Gf(l, t, s);
    }
    u.memoizedState = s;
    var h = { value: s, getSnapshot: t };
    return u.queue = h, nh(Xf.bind(
      null,
      l,
      h,
      e
    ), [e]), l.flags |= 2048, sl(9, Kf.bind(null, l, h, s, t), void 0, null), s;
  }, useId: function() {
    var e = zr(), t = Yt.identifierPrefix;
    if (St) {
      var s = Gr, l = Yr;
      s = (l & ~(1 << 32 - Wt(l) - 1)).toString(32) + s, t = ":" + t + "R" + s, s = nl++, 0 < s && (t += "H" + s.toString(32)), t += ":";
    } else s = Q2++, t = ":" + t + "r" + s.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, rg = {
    readContext: er,
    useCallback: lh,
    useContext: er,
    useEffect: pu,
    useImperativeHandle: ih,
    useInsertionEffect: rh,
    useLayoutEffect: sh,
    useMemo: ah,
    useReducer: fu,
    useRef: th,
    useState: function() {
      return fu(rl);
    },
    useDebugValue: mu,
    useDeferredValue: function(e) {
      var t = tr();
      return ch(t, Ut.memoizedState, e);
    },
    useTransition: function() {
      var e = fu(rl)[0], t = tr().memoizedState;
      return [e, t];
    },
    useMutableSource: Zf,
    useSyncExternalStore: Yf,
    useId: uh,
    unstable_isNewReconciler: !1
  }, sg = { readContext: er, useCallback: lh, useContext: er, useEffect: pu, useImperativeHandle: ih, useInsertionEffect: rh, useLayoutEffect: sh, useMemo: ah, useReducer: hu, useRef: th, useState: function() {
    return hu(rl);
  }, useDebugValue: mu, useDeferredValue: function(e) {
    var t = tr();
    return Ut === null ? t.memoizedState = e : ch(t, Ut.memoizedState, e);
  }, useTransition: function() {
    var e = hu(rl)[0], t = tr().memoizedState;
    return [e, t];
  }, useMutableSource: Zf, useSyncExternalStore: Yf, useId: uh, unstable_isNewReconciler: !1 };
  function mr(e, t) {
    if (e && e.defaultProps) {
      t = ne({}, t), e = e.defaultProps;
      for (var s in e) t[s] === void 0 && (t[s] = e[s]);
      return t;
    }
    return t;
  }
  function gu(e, t, s, l) {
    t = e.memoizedState, s = s(l, t), s = s == null ? t : ne({}, t, s), e.memoizedState = s, e.lanes === 0 && (e.updateQueue.baseState = s);
  }
  var xa = { isMounted: function(e) {
    return (e = e._reactInternals) ? xn(e) === e : !1;
  }, enqueueSetState: function(e, t, s) {
    e = e._reactInternals;
    var l = pn(), u = Ts(e), h = Xr(l, u);
    h.payload = t, s != null && (h.callback = s), t = Ss(e, h, u), t !== null && (xr(t, e, u, l), ua(t, e, u));
  }, enqueueReplaceState: function(e, t, s) {
    e = e._reactInternals;
    var l = pn(), u = Ts(e), h = Xr(l, u);
    h.tag = 1, h.payload = t, s != null && (h.callback = s), t = Ss(e, h, u), t !== null && (xr(t, e, u, l), ua(t, e, u));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var s = pn(), l = Ts(e), u = Xr(s, l);
    u.tag = 2, t != null && (u.callback = t), t = Ss(e, u, l), t !== null && (xr(t, e, l, s), ua(t, e, l));
  } };
  function ph(e, t, s, l, u, h, w) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, h, w) : t.prototype && t.prototype.isPureReactComponent ? !Ot(s, l) || !Ot(u, h) : !0;
  }
  function mh(e, t, s) {
    var l = !1, u = ks, h = t.contextType;
    return typeof h == "object" && h !== null ? h = er(h) : (u = Sn(t) ? co : on.current, l = t.contextTypes, h = (l = l != null) ? ei(e, u) : ks), t = new t(s, h), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = xa, e.stateNode = t, t._reactInternals = e, l && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = u, e.__reactInternalMemoizedMaskedChildContext = h), t;
  }
  function gh(e, t, s, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(s, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(s, l), t.state !== e && xa.enqueueReplaceState(t, t.state, null);
  }
  function yu(e, t, s, l) {
    var u = e.stateNode;
    u.props = s, u.state = e.memoizedState, u.refs = {}, ru(e);
    var h = t.contextType;
    typeof h == "object" && h !== null ? u.context = er(h) : (h = Sn(t) ? co : on.current, u.context = ei(e, h)), u.state = e.memoizedState, h = t.getDerivedStateFromProps, typeof h == "function" && (gu(e, t, h, s), u.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (t = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), t !== u.state && xa.enqueueReplaceState(u, u.state, null), da(e, s, u, l), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function ai(e, t) {
    try {
      var s = "", l = t;
      do
        s += K(l), l = l.return;
      while (l);
      var u = s;
    } catch (h) {
      u = `
Error generating stack: ` + h.message + `
` + h.stack;
    }
    return { value: e, source: t, stack: u, digest: null };
  }
  function xu(e, t, s) {
    return { value: e, source: null, stack: s ?? null, digest: t ?? null };
  }
  function vu(e, t) {
    try {
      console.error(t.value);
    } catch (s) {
      setTimeout(function() {
        throw s;
      });
    }
  }
  var og = typeof WeakMap == "function" ? WeakMap : Map;
  function yh(e, t, s) {
    s = Xr(-1, s), s.tag = 3, s.payload = { element: null };
    var l = t.value;
    return s.callback = function() {
      Ea || (Ea = !0, zu = l), vu(e, t);
    }, s;
  }
  function xh(e, t, s) {
    s = Xr(-1, s), s.tag = 3;
    var l = e.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var u = t.value;
      s.payload = function() {
        return l(u);
      }, s.callback = function() {
        vu(e, t);
      };
    }
    var h = e.stateNode;
    return h !== null && typeof h.componentDidCatch == "function" && (s.callback = function() {
      vu(e, t), typeof l != "function" && (Cs === null ? Cs = /* @__PURE__ */ new Set([this]) : Cs.add(this));
      var w = t.stack;
      this.componentDidCatch(t.value, { componentStack: w !== null ? w : "" });
    }), s;
  }
  function vh(e, t, s) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new og();
      var u = /* @__PURE__ */ new Set();
      l.set(t, u);
    } else u = l.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), l.set(t, u));
    u.has(s) || (u.add(s), e = vg.bind(null, e, t, s), t.then(e, e));
  }
  function wh(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function kh(e, t, s, l, u) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, s.flags |= 131072, s.flags &= -52805, s.tag === 1 && (s.alternate === null ? s.tag = 17 : (t = Xr(-1, 1), t.tag = 2, Ss(s, t, 1))), s.lanes |= 1), e) : (e.flags |= 65536, e.lanes = u, e);
  }
  var ig = V.ReactCurrentOwner, En = !1;
  function hn(e, t, s, l) {
    t.child = e === null ? Uf(t, null, s, l) : si(t, e.child, s, l);
  }
  function jh(e, t, s, l, u) {
    s = s.render;
    var h = t.ref;
    return ii(t, u), l = uu(e, t, s, l, h, u), s = du(), e !== null && !En ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~u, Qr(e, t, u)) : (St && s && Zc(t), t.flags |= 1, hn(e, t, l, u), t.child);
  }
  function bh(e, t, s, l, u) {
    if (e === null) {
      var h = s.type;
      return typeof h == "function" && !Uu(h) && h.defaultProps === void 0 && s.compare === null && s.defaultProps === void 0 ? (t.tag = 15, t.type = h, Sh(e, t, h, l, u)) : (e = _a(s.type, null, l, t, t.mode, u), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (h = e.child, (e.lanes & u) === 0) {
      var w = h.memoizedProps;
      if (s = s.compare, s = s !== null ? s : Ot, s(w, l) && e.ref === t.ref) return Qr(e, t, u);
    }
    return t.flags |= 1, e = Ls(h, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Sh(e, t, s, l, u) {
    if (e !== null) {
      var h = e.memoizedProps;
      if (Ot(h, l) && e.ref === t.ref) if (En = !1, t.pendingProps = l = h, (e.lanes & u) !== 0) (e.flags & 131072) !== 0 && (En = !0);
      else return t.lanes = e.lanes, Qr(e, t, u);
    }
    return wu(e, t, s, l, u);
  }
  function Eh(e, t, s) {
    var l = t.pendingProps, u = l.children, h = e !== null ? e.memoizedState : null;
    if (l.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, vt(ui, Un), Un |= s;
    else {
      if ((s & 1073741824) === 0) return e = h !== null ? h.baseLanes | s : s, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, vt(ui, Un), Un |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, l = h !== null ? h.baseLanes : s, vt(ui, Un), Un |= l;
    }
    else h !== null ? (l = h.baseLanes | s, t.memoizedState = null) : l = s, vt(ui, Un), Un |= l;
    return hn(e, t, u, s), t.child;
  }
  function Ch(e, t) {
    var s = t.ref;
    (e === null && s !== null || e !== null && e.ref !== s) && (t.flags |= 512, t.flags |= 2097152);
  }
  function wu(e, t, s, l, u) {
    var h = Sn(s) ? co : on.current;
    return h = ei(t, h), ii(t, u), s = uu(e, t, s, l, h, u), l = du(), e !== null && !En ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~u, Qr(e, t, u)) : (St && l && Zc(t), t.flags |= 1, hn(e, t, s, u), t.child);
  }
  function Nh(e, t, s, l, u) {
    if (Sn(s)) {
      var h = !0;
      na(t);
    } else h = !1;
    if (ii(t, u), t.stateNode === null) wa(e, t), mh(t, s, l), yu(t, s, l, u), l = !0;
    else if (e === null) {
      var w = t.stateNode, N = t.memoizedProps;
      w.props = N;
      var D = w.context, ie = s.contextType;
      typeof ie == "object" && ie !== null ? ie = er(ie) : (ie = Sn(s) ? co : on.current, ie = ei(t, ie));
      var pe = s.getDerivedStateFromProps, ye = typeof pe == "function" || typeof w.getSnapshotBeforeUpdate == "function";
      ye || typeof w.UNSAFE_componentWillReceiveProps != "function" && typeof w.componentWillReceiveProps != "function" || (N !== l || D !== ie) && gh(t, w, l, ie), bs = !1;
      var he = t.memoizedState;
      w.state = he, da(t, l, w, u), D = t.memoizedState, N !== l || he !== D || bn.current || bs ? (typeof pe == "function" && (gu(t, s, pe, l), D = t.memoizedState), (N = bs || ph(t, s, N, l, he, D, ie)) ? (ye || typeof w.UNSAFE_componentWillMount != "function" && typeof w.componentWillMount != "function" || (typeof w.componentWillMount == "function" && w.componentWillMount(), typeof w.UNSAFE_componentWillMount == "function" && w.UNSAFE_componentWillMount()), typeof w.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof w.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = D), w.props = l, w.state = D, w.context = ie, l = N) : (typeof w.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      w = t.stateNode, qf(e, t), N = t.memoizedProps, ie = t.type === t.elementType ? N : mr(t.type, N), w.props = ie, ye = t.pendingProps, he = w.context, D = s.contextType, typeof D == "object" && D !== null ? D = er(D) : (D = Sn(s) ? co : on.current, D = ei(t, D));
      var Le = s.getDerivedStateFromProps;
      (pe = typeof Le == "function" || typeof w.getSnapshotBeforeUpdate == "function") || typeof w.UNSAFE_componentWillReceiveProps != "function" && typeof w.componentWillReceiveProps != "function" || (N !== ye || he !== D) && gh(t, w, l, D), bs = !1, he = t.memoizedState, w.state = he, da(t, l, w, u);
      var Ae = t.memoizedState;
      N !== ye || he !== Ae || bn.current || bs ? (typeof Le == "function" && (gu(t, s, Le, l), Ae = t.memoizedState), (ie = bs || ph(t, s, ie, l, he, Ae, D) || !1) ? (pe || typeof w.UNSAFE_componentWillUpdate != "function" && typeof w.componentWillUpdate != "function" || (typeof w.componentWillUpdate == "function" && w.componentWillUpdate(l, Ae, D), typeof w.UNSAFE_componentWillUpdate == "function" && w.UNSAFE_componentWillUpdate(l, Ae, D)), typeof w.componentDidUpdate == "function" && (t.flags |= 4), typeof w.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof w.componentDidUpdate != "function" || N === e.memoizedProps && he === e.memoizedState || (t.flags |= 4), typeof w.getSnapshotBeforeUpdate != "function" || N === e.memoizedProps && he === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = Ae), w.props = l, w.state = Ae, w.context = D, l = ie) : (typeof w.componentDidUpdate != "function" || N === e.memoizedProps && he === e.memoizedState || (t.flags |= 4), typeof w.getSnapshotBeforeUpdate != "function" || N === e.memoizedProps && he === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return ku(e, t, s, l, h, u);
  }
  function ku(e, t, s, l, u, h) {
    Ch(e, t);
    var w = (t.flags & 128) !== 0;
    if (!l && !w) return u && Rf(t, s, !1), Qr(e, t, h);
    l = t.stateNode, ig.current = t;
    var N = w && typeof s.getDerivedStateFromError != "function" ? null : l.render();
    return t.flags |= 1, e !== null && w ? (t.child = si(t, e.child, null, h), t.child = si(t, null, N, h)) : hn(e, t, N, h), t.memoizedState = l.state, u && Rf(t, s, !0), t.child;
  }
  function Th(e) {
    var t = e.stateNode;
    t.pendingContext ? Lf(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Lf(e, t.context, !1), su(e, t.containerInfo);
  }
  function Mh(e, t, s, l, u) {
    return ri(), Xc(u), t.flags |= 256, hn(e, t, s, l), t.child;
  }
  var ju = { dehydrated: null, treeContext: null, retryLane: 0 };
  function bu(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Lh(e, t, s) {
    var l = t.pendingProps, u = Ct.current, h = !1, w = (t.flags & 128) !== 0, N;
    if ((N = w) || (N = e !== null && e.memoizedState === null ? !1 : (u & 2) !== 0), N ? (h = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (u |= 1), vt(Ct, u & 1), e === null)
      return Kc(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (w = l.children, e = l.fallback, h ? (l = t.mode, h = t.child, w = { mode: "hidden", children: w }, (l & 1) === 0 && h !== null ? (h.childLanes = 0, h.pendingProps = w) : h = Ra(w, l, 0, null), e = wo(e, l, s, null), h.return = t, e.return = t, h.sibling = e, t.child = h, t.child.memoizedState = bu(s), t.memoizedState = ju, e) : Su(t, w));
    if (u = e.memoizedState, u !== null && (N = u.dehydrated, N !== null)) return lg(e, t, w, l, N, u, s);
    if (h) {
      h = l.fallback, w = t.mode, u = e.child, N = u.sibling;
      var D = { mode: "hidden", children: l.children };
      return (w & 1) === 0 && t.child !== u ? (l = t.child, l.childLanes = 0, l.pendingProps = D, t.deletions = null) : (l = Ls(u, D), l.subtreeFlags = u.subtreeFlags & 14680064), N !== null ? h = Ls(N, h) : (h = wo(h, w, s, null), h.flags |= 2), h.return = t, l.return = t, l.sibling = h, t.child = l, l = h, h = t.child, w = e.child.memoizedState, w = w === null ? bu(s) : { baseLanes: w.baseLanes | s, cachePool: null, transitions: w.transitions }, h.memoizedState = w, h.childLanes = e.childLanes & ~s, t.memoizedState = ju, l;
    }
    return h = e.child, e = h.sibling, l = Ls(h, { mode: "visible", children: l.children }), (t.mode & 1) === 0 && (l.lanes = s), l.return = t, l.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = l, t.memoizedState = null, l;
  }
  function Su(e, t) {
    return t = Ra({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function va(e, t, s, l) {
    return l !== null && Xc(l), si(t, e.child, null, s), e = Su(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function lg(e, t, s, l, u, h, w) {
    if (s)
      return t.flags & 256 ? (t.flags &= -257, l = xu(Error(a(422))), va(e, t, w, l)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (h = l.fallback, u = t.mode, l = Ra({ mode: "visible", children: l.children }, u, 0, null), h = wo(h, u, w, null), h.flags |= 2, l.return = t, h.return = t, l.sibling = h, t.child = l, (t.mode & 1) !== 0 && si(t, e.child, null, w), t.child.memoizedState = bu(w), t.memoizedState = ju, h);
    if ((t.mode & 1) === 0) return va(e, t, w, null);
    if (u.data === "$!") {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var N = l.dgst;
      return l = N, h = Error(a(419)), l = xu(h, l, void 0), va(e, t, w, l);
    }
    if (N = (w & e.childLanes) !== 0, En || N) {
      if (l = Yt, l !== null) {
        switch (w & -w) {
          case 4:
            u = 2;
            break;
          case 16:
            u = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            u = 32;
            break;
          case 536870912:
            u = 268435456;
            break;
          default:
            u = 0;
        }
        u = (u & (l.suspendedLanes | w)) !== 0 ? 0 : u, u !== 0 && u !== h.retryLane && (h.retryLane = u, Kr(e, u), xr(l, e, u, -1));
      }
      return Fu(), l = xu(Error(a(421))), va(e, t, w, l);
    }
    return u.data === "$?" ? (t.flags |= 128, t.child = e.child, t = wg.bind(null, e), u._reactRetry = t, null) : (e = h.treeContext, Fn = vs(u.nextSibling), In = t, St = !0, pr = null, e !== null && (Qn[Jn++] = Yr, Qn[Jn++] = Gr, Qn[Jn++] = uo, Yr = e.id, Gr = e.overflow, uo = t), t = Su(t, l.children), t.flags |= 4096, t);
  }
  function _h(e, t, s) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), tu(e.return, t, s);
  }
  function Eu(e, t, s, l, u) {
    var h = e.memoizedState;
    h === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: l, tail: s, tailMode: u } : (h.isBackwards = t, h.rendering = null, h.renderingStartTime = 0, h.last = l, h.tail = s, h.tailMode = u);
  }
  function Rh(e, t, s) {
    var l = t.pendingProps, u = l.revealOrder, h = l.tail;
    if (hn(e, t, l.children, s), l = Ct.current, (l & 2) !== 0) l = l & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && _h(e, s, t);
        else if (e.tag === 19) _h(e, s, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      l &= 1;
    }
    if (vt(Ct, l), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (u) {
      case "forwards":
        for (s = t.child, u = null; s !== null; ) e = s.alternate, e !== null && fa(e) === null && (u = s), s = s.sibling;
        s = u, s === null ? (u = t.child, t.child = null) : (u = s.sibling, s.sibling = null), Eu(t, !1, u, s, h);
        break;
      case "backwards":
        for (s = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && fa(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = s, s = u, u = e;
        }
        Eu(t, !0, s, null, h);
        break;
      case "together":
        Eu(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function wa(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Qr(e, t, s) {
    if (e !== null && (t.dependencies = e.dependencies), go |= t.lanes, (s & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(a(153));
    if (t.child !== null) {
      for (e = t.child, s = Ls(e, e.pendingProps), t.child = s, s.return = t; e.sibling !== null; ) e = e.sibling, s = s.sibling = Ls(e, e.pendingProps), s.return = t;
      s.sibling = null;
    }
    return t.child;
  }
  function ag(e, t, s) {
    switch (t.tag) {
      case 3:
        Th(t), ri();
        break;
      case 5:
        Vf(t);
        break;
      case 1:
        Sn(t.type) && na(t);
        break;
      case 4:
        su(t, t.stateNode.containerInfo);
        break;
      case 10:
        var l = t.type._context, u = t.memoizedProps.value;
        vt(aa, l._currentValue), l._currentValue = u;
        break;
      case 13:
        if (l = t.memoizedState, l !== null)
          return l.dehydrated !== null ? (vt(Ct, Ct.current & 1), t.flags |= 128, null) : (s & t.child.childLanes) !== 0 ? Lh(e, t, s) : (vt(Ct, Ct.current & 1), e = Qr(e, t, s), e !== null ? e.sibling : null);
        vt(Ct, Ct.current & 1);
        break;
      case 19:
        if (l = (s & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (l) return Rh(e, t, s);
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), vt(Ct, Ct.current), l) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Eh(e, t, s);
    }
    return Qr(e, t, s);
  }
  var Ah, Cu, zh, Bh;
  Ah = function(e, t) {
    for (var s = t.child; s !== null; ) {
      if (s.tag === 5 || s.tag === 6) e.appendChild(s.stateNode);
      else if (s.tag !== 4 && s.child !== null) {
        s.child.return = s, s = s.child;
        continue;
      }
      if (s === t) break;
      for (; s.sibling === null; ) {
        if (s.return === null || s.return === t) return;
        s = s.return;
      }
      s.sibling.return = s.return, s = s.sibling;
    }
  }, Cu = function() {
  }, zh = function(e, t, s, l) {
    var u = e.memoizedProps;
    if (u !== l) {
      e = t.stateNode, po(Ar.current);
      var h = null;
      switch (s) {
        case "input":
          u = Fe(e, u), l = Fe(e, l), h = [];
          break;
        case "select":
          u = ne({}, u, { value: void 0 }), l = ne({}, l, { value: void 0 }), h = [];
          break;
        case "textarea":
          u = Ue(e, u), l = Ue(e, l), h = [];
          break;
        default:
          typeof u.onClick != "function" && typeof l.onClick == "function" && (e.onclick = Jl);
      }
      ar(s, l);
      var w;
      s = null;
      for (ie in u) if (!l.hasOwnProperty(ie) && u.hasOwnProperty(ie) && u[ie] != null) if (ie === "style") {
        var N = u[ie];
        for (w in N) N.hasOwnProperty(w) && (s || (s = {}), s[w] = "");
      } else ie !== "dangerouslySetInnerHTML" && ie !== "children" && ie !== "suppressContentEditableWarning" && ie !== "suppressHydrationWarning" && ie !== "autoFocus" && (c.hasOwnProperty(ie) ? h || (h = []) : (h = h || []).push(ie, null));
      for (ie in l) {
        var D = l[ie];
        if (N = u?.[ie], l.hasOwnProperty(ie) && D !== N && (D != null || N != null)) if (ie === "style") if (N) {
          for (w in N) !N.hasOwnProperty(w) || D && D.hasOwnProperty(w) || (s || (s = {}), s[w] = "");
          for (w in D) D.hasOwnProperty(w) && N[w] !== D[w] && (s || (s = {}), s[w] = D[w]);
        } else s || (h || (h = []), h.push(
          ie,
          s
        )), s = D;
        else ie === "dangerouslySetInnerHTML" ? (D = D ? D.__html : void 0, N = N ? N.__html : void 0, D != null && N !== D && (h = h || []).push(ie, D)) : ie === "children" ? typeof D != "string" && typeof D != "number" || (h = h || []).push(ie, "" + D) : ie !== "suppressContentEditableWarning" && ie !== "suppressHydrationWarning" && (c.hasOwnProperty(ie) ? (D != null && ie === "onScroll" && kt("scroll", e), h || N === D || (h = [])) : (h = h || []).push(ie, D));
      }
      s && (h = h || []).push("style", s);
      var ie = h;
      (t.updateQueue = ie) && (t.flags |= 4);
    }
  }, Bh = function(e, t, s, l) {
    s !== l && (t.flags |= 4);
  };
  function ol(e, t) {
    if (!St) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var s = null; t !== null; ) t.alternate !== null && (s = t), t = t.sibling;
        s === null ? e.tail = null : s.sibling = null;
        break;
      case "collapsed":
        s = e.tail;
        for (var l = null; s !== null; ) s.alternate !== null && (l = s), s = s.sibling;
        l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
    }
  }
  function an(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, s = 0, l = 0;
    if (t) for (var u = e.child; u !== null; ) s |= u.lanes | u.childLanes, l |= u.subtreeFlags & 14680064, l |= u.flags & 14680064, u.return = e, u = u.sibling;
    else for (u = e.child; u !== null; ) s |= u.lanes | u.childLanes, l |= u.subtreeFlags, l |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= l, e.childLanes = s, t;
  }
  function cg(e, t, s) {
    var l = t.pendingProps;
    switch (Yc(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return an(t), null;
      case 1:
        return Sn(t.type) && ta(), an(t), null;
      case 3:
        return l = t.stateNode, li(), jt(bn), jt(on), lu(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (ia(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, pr !== null && (Du(pr), pr = null))), Cu(e, t), an(t), null;
      case 5:
        ou(t);
        var u = po(el.current);
        if (s = t.type, e !== null && t.stateNode != null) zh(e, t, s, l, u), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!l) {
            if (t.stateNode === null) throw Error(a(166));
            return an(t), null;
          }
          if (e = po(Ar.current), ia(t)) {
            l = t.stateNode, s = t.type;
            var h = t.memoizedProps;
            switch (l[Rr] = t, l[Gi] = h, e = (t.mode & 1) !== 0, s) {
              case "dialog":
                kt("cancel", l), kt("close", l);
                break;
              case "iframe":
              case "object":
              case "embed":
                kt("load", l);
                break;
              case "video":
              case "audio":
                for (u = 0; u < Vi.length; u++) kt(Vi[u], l);
                break;
              case "source":
                kt("error", l);
                break;
              case "img":
              case "image":
              case "link":
                kt(
                  "error",
                  l
                ), kt("load", l);
                break;
              case "details":
                kt("toggle", l);
                break;
              case "input":
                je(l, h), kt("invalid", l);
                break;
              case "select":
                l._wrapperState = { wasMultiple: !!h.multiple }, kt("invalid", l);
                break;
              case "textarea":
                De(l, h), kt("invalid", l);
            }
            ar(s, h), u = null;
            for (var w in h) if (h.hasOwnProperty(w)) {
              var N = h[w];
              w === "children" ? typeof N == "string" ? l.textContent !== N && (h.suppressHydrationWarning !== !0 && Ql(l.textContent, N, e), u = ["children", N]) : typeof N == "number" && l.textContent !== "" + N && (h.suppressHydrationWarning !== !0 && Ql(
                l.textContent,
                N,
                e
              ), u = ["children", "" + N]) : c.hasOwnProperty(w) && N != null && w === "onScroll" && kt("scroll", l);
            }
            switch (s) {
              case "input":
                Ie(l), Ne(l, h, !0);
                break;
              case "textarea":
                Ie(l), et(l);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof h.onClick == "function" && (l.onclick = Jl);
            }
            l = u, t.updateQueue = l, l !== null && (t.flags |= 4);
          } else {
            w = u.nodeType === 9 ? u : u.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Je(s)), e === "http://www.w3.org/1999/xhtml" ? s === "script" ? (e = w.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof l.is == "string" ? e = w.createElement(s, { is: l.is }) : (e = w.createElement(s), s === "select" && (w = e, l.multiple ? w.multiple = !0 : l.size && (w.size = l.size))) : e = w.createElementNS(e, s), e[Rr] = t, e[Gi] = l, Ah(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (w = jr(s, l), s) {
                case "dialog":
                  kt("cancel", e), kt("close", e), u = l;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  kt("load", e), u = l;
                  break;
                case "video":
                case "audio":
                  for (u = 0; u < Vi.length; u++) kt(Vi[u], e);
                  u = l;
                  break;
                case "source":
                  kt("error", e), u = l;
                  break;
                case "img":
                case "image":
                case "link":
                  kt(
                    "error",
                    e
                  ), kt("load", e), u = l;
                  break;
                case "details":
                  kt("toggle", e), u = l;
                  break;
                case "input":
                  je(e, l), u = Fe(e, l), kt("invalid", e);
                  break;
                case "option":
                  u = l;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!l.multiple }, u = ne({}, l, { value: void 0 }), kt("invalid", e);
                  break;
                case "textarea":
                  De(e, l), u = Ue(e, l), kt("invalid", e);
                  break;
                default:
                  u = l;
              }
              ar(s, u), N = u;
              for (h in N) if (N.hasOwnProperty(h)) {
                var D = N[h];
                h === "style" ? rt(e, D) : h === "dangerouslySetInnerHTML" ? (D = D ? D.__html : void 0, D != null && Et(e, D)) : h === "children" ? typeof D == "string" ? (s !== "textarea" || D !== "") && Ve(e, D) : typeof D == "number" && Ve(e, "" + D) : h !== "suppressContentEditableWarning" && h !== "suppressHydrationWarning" && h !== "autoFocus" && (c.hasOwnProperty(h) ? D != null && h === "onScroll" && kt("scroll", e) : D != null && $(e, h, D, w));
              }
              switch (s) {
                case "input":
                  Ie(e), Ne(e, l, !1);
                  break;
                case "textarea":
                  Ie(e), et(e);
                  break;
                case "option":
                  l.value != null && e.setAttribute("value", "" + de(l.value));
                  break;
                case "select":
                  e.multiple = !!l.multiple, h = l.value, h != null ? Xe(e, !!l.multiple, h, !1) : l.defaultValue != null && Xe(
                    e,
                    !!l.multiple,
                    l.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof u.onClick == "function" && (e.onclick = Jl);
              }
              switch (s) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  l = !!l.autoFocus;
                  break e;
                case "img":
                  l = !0;
                  break e;
                default:
                  l = !1;
              }
            }
            l && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return an(t), null;
      case 6:
        if (e && t.stateNode != null) Bh(e, t, e.memoizedProps, l);
        else {
          if (typeof l != "string" && t.stateNode === null) throw Error(a(166));
          if (s = po(el.current), po(Ar.current), ia(t)) {
            if (l = t.stateNode, s = t.memoizedProps, l[Rr] = t, (h = l.nodeValue !== s) && (e = In, e !== null)) switch (e.tag) {
              case 3:
                Ql(l.nodeValue, s, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Ql(l.nodeValue, s, (e.mode & 1) !== 0);
            }
            h && (t.flags |= 4);
          } else l = (s.nodeType === 9 ? s : s.ownerDocument).createTextNode(l), l[Rr] = t, t.stateNode = l;
        }
        return an(t), null;
      case 13:
        if (jt(Ct), l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (St && Fn !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Of(), ri(), t.flags |= 98560, h = !1;
          else if (h = ia(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!h) throw Error(a(318));
              if (h = t.memoizedState, h = h !== null ? h.dehydrated : null, !h) throw Error(a(317));
              h[Rr] = t;
            } else ri(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            an(t), h = !1;
          } else pr !== null && (Du(pr), pr = null), h = !0;
          if (!h) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = s, t) : (l = l !== null, l !== (e !== null && e.memoizedState !== null) && l && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ct.current & 1) !== 0 ? Ht === 0 && (Ht = 3) : Fu())), t.updateQueue !== null && (t.flags |= 4), an(t), null);
      case 4:
        return li(), Cu(e, t), e === null && Zi(t.stateNode.containerInfo), an(t), null;
      case 10:
        return eu(t.type._context), an(t), null;
      case 17:
        return Sn(t.type) && ta(), an(t), null;
      case 19:
        if (jt(Ct), h = t.memoizedState, h === null) return an(t), null;
        if (l = (t.flags & 128) !== 0, w = h.rendering, w === null) if (l) ol(h, !1);
        else {
          if (Ht !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (w = fa(e), w !== null) {
              for (t.flags |= 128, ol(h, !1), l = w.updateQueue, l !== null && (t.updateQueue = l, t.flags |= 4), t.subtreeFlags = 0, l = s, s = t.child; s !== null; ) h = s, e = l, h.flags &= 14680066, w = h.alternate, w === null ? (h.childLanes = 0, h.lanes = e, h.child = null, h.subtreeFlags = 0, h.memoizedProps = null, h.memoizedState = null, h.updateQueue = null, h.dependencies = null, h.stateNode = null) : (h.childLanes = w.childLanes, h.lanes = w.lanes, h.child = w.child, h.subtreeFlags = 0, h.deletions = null, h.memoizedProps = w.memoizedProps, h.memoizedState = w.memoizedState, h.updateQueue = w.updateQueue, h.type = w.type, e = w.dependencies, h.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), s = s.sibling;
              return vt(Ct, Ct.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          h.tail !== null && We() > di && (t.flags |= 128, l = !0, ol(h, !1), t.lanes = 4194304);
        }
        else {
          if (!l) if (e = fa(w), e !== null) {
            if (t.flags |= 128, l = !0, s = e.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), ol(h, !0), h.tail === null && h.tailMode === "hidden" && !w.alternate && !St) return an(t), null;
          } else 2 * We() - h.renderingStartTime > di && s !== 1073741824 && (t.flags |= 128, l = !0, ol(h, !1), t.lanes = 4194304);
          h.isBackwards ? (w.sibling = t.child, t.child = w) : (s = h.last, s !== null ? s.sibling = w : t.child = w, h.last = w);
        }
        return h.tail !== null ? (t = h.tail, h.rendering = t, h.tail = t.sibling, h.renderingStartTime = We(), t.sibling = null, s = Ct.current, vt(Ct, l ? s & 1 | 2 : s & 1), t) : (an(t), null);
      case 22:
      case 23:
        return Iu(), l = t.memoizedState !== null, e !== null && e.memoizedState !== null !== l && (t.flags |= 8192), l && (t.mode & 1) !== 0 ? (Un & 1073741824) !== 0 && (an(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : an(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(a(156, t.tag));
  }
  function ug(e, t) {
    switch (Yc(t), t.tag) {
      case 1:
        return Sn(t.type) && ta(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return li(), jt(bn), jt(on), lu(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return ou(t), null;
      case 13:
        if (jt(Ct), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(a(340));
          ri();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return jt(Ct), null;
      case 4:
        return li(), null;
      case 10:
        return eu(t.type._context), null;
      case 22:
      case 23:
        return Iu(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var ka = !1, cn = !1, dg = typeof WeakSet == "function" ? WeakSet : Set, _e = null;
  function ci(e, t) {
    var s = e.ref;
    if (s !== null) if (typeof s == "function") try {
      s(null);
    } catch (l) {
      Mt(e, t, l);
    }
    else s.current = null;
  }
  function Nu(e, t, s) {
    try {
      s();
    } catch (l) {
      Mt(e, t, l);
    }
  }
  var Ph = !1;
  function fg(e, t) {
    if (Ic = ms, e = pf(), _c(e)) {
      if ("selectionStart" in e) var s = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        s = (s = e.ownerDocument) && s.defaultView || window;
        var l = s.getSelection && s.getSelection();
        if (l && l.rangeCount !== 0) {
          s = l.anchorNode;
          var u = l.anchorOffset, h = l.focusNode;
          l = l.focusOffset;
          try {
            s.nodeType, h.nodeType;
          } catch {
            s = null;
            break e;
          }
          var w = 0, N = -1, D = -1, ie = 0, pe = 0, ye = e, he = null;
          t: for (; ; ) {
            for (var Le; ye !== s || u !== 0 && ye.nodeType !== 3 || (N = w + u), ye !== h || l !== 0 && ye.nodeType !== 3 || (D = w + l), ye.nodeType === 3 && (w += ye.nodeValue.length), (Le = ye.firstChild) !== null; )
              he = ye, ye = Le;
            for (; ; ) {
              if (ye === e) break t;
              if (he === s && ++ie === u && (N = w), he === h && ++pe === l && (D = w), (Le = ye.nextSibling) !== null) break;
              ye = he, he = ye.parentNode;
            }
            ye = Le;
          }
          s = N === -1 || D === -1 ? null : { start: N, end: D };
        } else s = null;
      }
      s = s || { start: 0, end: 0 };
    } else s = null;
    for (Fc = { focusedElem: e, selectionRange: s }, ms = !1, _e = t; _e !== null; ) if (t = _e, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, _e = e;
    else for (; _e !== null; ) {
      t = _e;
      try {
        var Ae = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Ae !== null) {
              var Pe = Ae.memoizedProps, At = Ae.memoizedState, Q = t.stateNode, q = Q.getSnapshotBeforeUpdate(t.elementType === t.type ? Pe : mr(t.type, Pe), At);
              Q.__reactInternalSnapshotBeforeUpdate = q;
            }
            break;
          case 3:
            var ee = t.stateNode.containerInfo;
            ee.nodeType === 1 ? ee.textContent = "" : ee.nodeType === 9 && ee.documentElement && ee.removeChild(ee.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(a(163));
        }
      } catch (we) {
        Mt(t, t.return, we);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, _e = e;
        break;
      }
      _e = t.return;
    }
    return Ae = Ph, Ph = !1, Ae;
  }
  function il(e, t, s) {
    var l = t.updateQueue;
    if (l = l !== null ? l.lastEffect : null, l !== null) {
      var u = l = l.next;
      do {
        if ((u.tag & e) === e) {
          var h = u.destroy;
          u.destroy = void 0, h !== void 0 && Nu(t, s, h);
        }
        u = u.next;
      } while (u !== l);
    }
  }
  function ja(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var s = t = t.next;
      do {
        if ((s.tag & e) === e) {
          var l = s.create;
          s.destroy = l();
        }
        s = s.next;
      } while (s !== t);
    }
  }
  function Tu(e) {
    var t = e.ref;
    if (t !== null) {
      var s = e.stateNode;
      e.tag, e = s, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function Dh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Dh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Rr], delete t[Gi], delete t[$c], delete t[Y2], delete t[G2])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Oh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Ih(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Oh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Mu(e, t, s) {
    var l = e.tag;
    if (l === 5 || l === 6) e = e.stateNode, t ? s.nodeType === 8 ? s.parentNode.insertBefore(e, t) : s.insertBefore(e, t) : (s.nodeType === 8 ? (t = s.parentNode, t.insertBefore(e, s)) : (t = s, t.appendChild(e)), s = s._reactRootContainer, s != null || t.onclick !== null || (t.onclick = Jl));
    else if (l !== 4 && (e = e.child, e !== null)) for (Mu(e, t, s), e = e.sibling; e !== null; ) Mu(e, t, s), e = e.sibling;
  }
  function Lu(e, t, s) {
    var l = e.tag;
    if (l === 5 || l === 6) e = e.stateNode, t ? s.insertBefore(e, t) : s.appendChild(e);
    else if (l !== 4 && (e = e.child, e !== null)) for (Lu(e, t, s), e = e.sibling; e !== null; ) Lu(e, t, s), e = e.sibling;
  }
  var Xt = null, gr = !1;
  function Es(e, t, s) {
    for (s = s.child; s !== null; ) Fh(e, t, s), s = s.sibling;
  }
  function Fh(e, t, s) {
    if (wn && typeof wn.onCommitFiberUnmount == "function") try {
      wn.onCommitFiberUnmount(Po, s);
    } catch {
    }
    switch (s.tag) {
      case 5:
        cn || ci(s, t);
      case 6:
        var l = Xt, u = gr;
        Xt = null, Es(e, t, s), Xt = l, gr = u, Xt !== null && (gr ? (e = Xt, s = s.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(s) : e.removeChild(s)) : Xt.removeChild(s.stateNode));
        break;
      case 18:
        Xt !== null && (gr ? (e = Xt, s = s.stateNode, e.nodeType === 8 ? qc(e.parentNode, s) : e.nodeType === 1 && qc(e, s), ps(e)) : qc(Xt, s.stateNode));
        break;
      case 4:
        l = Xt, u = gr, Xt = s.stateNode.containerInfo, gr = !0, Es(e, t, s), Xt = l, gr = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!cn && (l = s.updateQueue, l !== null && (l = l.lastEffect, l !== null))) {
          u = l = l.next;
          do {
            var h = u, w = h.destroy;
            h = h.tag, w !== void 0 && ((h & 2) !== 0 || (h & 4) !== 0) && Nu(s, t, w), u = u.next;
          } while (u !== l);
        }
        Es(e, t, s);
        break;
      case 1:
        if (!cn && (ci(s, t), l = s.stateNode, typeof l.componentWillUnmount == "function")) try {
          l.props = s.memoizedProps, l.state = s.memoizedState, l.componentWillUnmount();
        } catch (N) {
          Mt(s, t, N);
        }
        Es(e, t, s);
        break;
      case 21:
        Es(e, t, s);
        break;
      case 22:
        s.mode & 1 ? (cn = (l = cn) || s.memoizedState !== null, Es(e, t, s), cn = l) : Es(e, t, s);
        break;
      default:
        Es(e, t, s);
    }
  }
  function Uh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var s = e.stateNode;
      s === null && (s = e.stateNode = new dg()), t.forEach(function(l) {
        var u = kg.bind(null, e, l);
        s.has(l) || (s.add(l), l.then(u, u));
      });
    }
  }
  function yr(e, t) {
    var s = t.deletions;
    if (s !== null) for (var l = 0; l < s.length; l++) {
      var u = s[l];
      try {
        var h = e, w = t, N = w;
        e: for (; N !== null; ) {
          switch (N.tag) {
            case 5:
              Xt = N.stateNode, gr = !1;
              break e;
            case 3:
              Xt = N.stateNode.containerInfo, gr = !0;
              break e;
            case 4:
              Xt = N.stateNode.containerInfo, gr = !0;
              break e;
          }
          N = N.return;
        }
        if (Xt === null) throw Error(a(160));
        Fh(h, w, u), Xt = null, gr = !1;
        var D = u.alternate;
        D !== null && (D.return = null), u.return = null;
      } catch (ie) {
        Mt(u, t, ie);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Hh(t, e), t = t.sibling;
  }
  function Hh(e, t) {
    var s = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (yr(t, e), Br(e), l & 4) {
          try {
            il(3, e, e.return), ja(3, e);
          } catch (Pe) {
            Mt(e, e.return, Pe);
          }
          try {
            il(5, e, e.return);
          } catch (Pe) {
            Mt(e, e.return, Pe);
          }
        }
        break;
      case 1:
        yr(t, e), Br(e), l & 512 && s !== null && ci(s, s.return);
        break;
      case 5:
        if (yr(t, e), Br(e), l & 512 && s !== null && ci(s, s.return), e.flags & 32) {
          var u = e.stateNode;
          try {
            Ve(u, "");
          } catch (Pe) {
            Mt(e, e.return, Pe);
          }
        }
        if (l & 4 && (u = e.stateNode, u != null)) {
          var h = e.memoizedProps, w = s !== null ? s.memoizedProps : h, N = e.type, D = e.updateQueue;
          if (e.updateQueue = null, D !== null) try {
            N === "input" && h.type === "radio" && h.name != null && Ee(u, h), jr(N, w);
            var ie = jr(N, h);
            for (w = 0; w < D.length; w += 2) {
              var pe = D[w], ye = D[w + 1];
              pe === "style" ? rt(u, ye) : pe === "dangerouslySetInnerHTML" ? Et(u, ye) : pe === "children" ? Ve(u, ye) : $(u, pe, ye, ie);
            }
            switch (N) {
              case "input":
                Ce(u, h);
                break;
              case "textarea":
                tt(u, h);
                break;
              case "select":
                var he = u._wrapperState.wasMultiple;
                u._wrapperState.wasMultiple = !!h.multiple;
                var Le = h.value;
                Le != null ? Xe(u, !!h.multiple, Le, !1) : he !== !!h.multiple && (h.defaultValue != null ? Xe(
                  u,
                  !!h.multiple,
                  h.defaultValue,
                  !0
                ) : Xe(u, !!h.multiple, h.multiple ? [] : "", !1));
            }
            u[Gi] = h;
          } catch (Pe) {
            Mt(e, e.return, Pe);
          }
        }
        break;
      case 6:
        if (yr(t, e), Br(e), l & 4) {
          if (e.stateNode === null) throw Error(a(162));
          u = e.stateNode, h = e.memoizedProps;
          try {
            u.nodeValue = h;
          } catch (Pe) {
            Mt(e, e.return, Pe);
          }
        }
        break;
      case 3:
        if (yr(t, e), Br(e), l & 4 && s !== null && s.memoizedState.isDehydrated) try {
          ps(t.containerInfo);
        } catch (Pe) {
          Mt(e, e.return, Pe);
        }
        break;
      case 4:
        yr(t, e), Br(e);
        break;
      case 13:
        yr(t, e), Br(e), u = e.child, u.flags & 8192 && (h = u.memoizedState !== null, u.stateNode.isHidden = h, !h || u.alternate !== null && u.alternate.memoizedState !== null || (Au = We())), l & 4 && Uh(e);
        break;
      case 22:
        if (pe = s !== null && s.memoizedState !== null, e.mode & 1 ? (cn = (ie = cn) || pe, yr(t, e), cn = ie) : yr(t, e), Br(e), l & 8192) {
          if (ie = e.memoizedState !== null, (e.stateNode.isHidden = ie) && !pe && (e.mode & 1) !== 0) for (_e = e, pe = e.child; pe !== null; ) {
            for (ye = _e = pe; _e !== null; ) {
              switch (he = _e, Le = he.child, he.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  il(4, he, he.return);
                  break;
                case 1:
                  ci(he, he.return);
                  var Ae = he.stateNode;
                  if (typeof Ae.componentWillUnmount == "function") {
                    l = he, s = he.return;
                    try {
                      t = l, Ae.props = t.memoizedProps, Ae.state = t.memoizedState, Ae.componentWillUnmount();
                    } catch (Pe) {
                      Mt(l, s, Pe);
                    }
                  }
                  break;
                case 5:
                  ci(he, he.return);
                  break;
                case 22:
                  if (he.memoizedState !== null) {
                    Wh(ye);
                    continue;
                  }
              }
              Le !== null ? (Le.return = he, _e = Le) : Wh(ye);
            }
            pe = pe.sibling;
          }
          e: for (pe = null, ye = e; ; ) {
            if (ye.tag === 5) {
              if (pe === null) {
                pe = ye;
                try {
                  u = ye.stateNode, ie ? (h = u.style, typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none") : (N = ye.stateNode, D = ye.memoizedProps.style, w = D != null && D.hasOwnProperty("display") ? D.display : null, N.style.display = wt("display", w));
                } catch (Pe) {
                  Mt(e, e.return, Pe);
                }
              }
            } else if (ye.tag === 6) {
              if (pe === null) try {
                ye.stateNode.nodeValue = ie ? "" : ye.memoizedProps;
              } catch (Pe) {
                Mt(e, e.return, Pe);
              }
            } else if ((ye.tag !== 22 && ye.tag !== 23 || ye.memoizedState === null || ye === e) && ye.child !== null) {
              ye.child.return = ye, ye = ye.child;
              continue;
            }
            if (ye === e) break e;
            for (; ye.sibling === null; ) {
              if (ye.return === null || ye.return === e) break e;
              pe === ye && (pe = null), ye = ye.return;
            }
            pe === ye && (pe = null), ye.sibling.return = ye.return, ye = ye.sibling;
          }
        }
        break;
      case 19:
        yr(t, e), Br(e), l & 4 && Uh(e);
        break;
      case 21:
        break;
      default:
        yr(
          t,
          e
        ), Br(e);
    }
  }
  function Br(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var s = e.return; s !== null; ) {
            if (Oh(s)) {
              var l = s;
              break e;
            }
            s = s.return;
          }
          throw Error(a(160));
        }
        switch (l.tag) {
          case 5:
            var u = l.stateNode;
            l.flags & 32 && (Ve(u, ""), l.flags &= -33);
            var h = Ih(e);
            Lu(e, h, u);
            break;
          case 3:
          case 4:
            var w = l.stateNode.containerInfo, N = Ih(e);
            Mu(e, N, w);
            break;
          default:
            throw Error(a(161));
        }
      } catch (D) {
        Mt(e, e.return, D);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function hg(e, t, s) {
    _e = e, qh(e);
  }
  function qh(e, t, s) {
    for (var l = (e.mode & 1) !== 0; _e !== null; ) {
      var u = _e, h = u.child;
      if (u.tag === 22 && l) {
        var w = u.memoizedState !== null || ka;
        if (!w) {
          var N = u.alternate, D = N !== null && N.memoizedState !== null || cn;
          N = ka;
          var ie = cn;
          if (ka = w, (cn = D) && !ie) for (_e = u; _e !== null; ) w = _e, D = w.child, w.tag === 22 && w.memoizedState !== null ? Vh(u) : D !== null ? (D.return = w, _e = D) : Vh(u);
          for (; h !== null; ) _e = h, qh(h), h = h.sibling;
          _e = u, ka = N, cn = ie;
        }
        $h(e);
      } else (u.subtreeFlags & 8772) !== 0 && h !== null ? (h.return = u, _e = h) : $h(e);
    }
  }
  function $h(e) {
    for (; _e !== null; ) {
      var t = _e;
      if ((t.flags & 8772) !== 0) {
        var s = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              cn || ja(5, t);
              break;
            case 1:
              var l = t.stateNode;
              if (t.flags & 4 && !cn) if (s === null) l.componentDidMount();
              else {
                var u = t.elementType === t.type ? s.memoizedProps : mr(t.type, s.memoizedProps);
                l.componentDidUpdate(u, s.memoizedState, l.__reactInternalSnapshotBeforeUpdate);
              }
              var h = t.updateQueue;
              h !== null && Wf(t, h, l);
              break;
            case 3:
              var w = t.updateQueue;
              if (w !== null) {
                if (s = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    s = t.child.stateNode;
                    break;
                  case 1:
                    s = t.child.stateNode;
                }
                Wf(t, w, s);
              }
              break;
            case 5:
              var N = t.stateNode;
              if (s === null && t.flags & 4) {
                s = N;
                var D = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    D.autoFocus && s.focus();
                    break;
                  case "img":
                    D.src && (s.src = D.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var ie = t.alternate;
                if (ie !== null) {
                  var pe = ie.memoizedState;
                  if (pe !== null) {
                    var ye = pe.dehydrated;
                    ye !== null && ps(ye);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(a(163));
          }
          cn || t.flags & 512 && Tu(t);
        } catch (he) {
          Mt(t, t.return, he);
        }
      }
      if (t === e) {
        _e = null;
        break;
      }
      if (s = t.sibling, s !== null) {
        s.return = t.return, _e = s;
        break;
      }
      _e = t.return;
    }
  }
  function Wh(e) {
    for (; _e !== null; ) {
      var t = _e;
      if (t === e) {
        _e = null;
        break;
      }
      var s = t.sibling;
      if (s !== null) {
        s.return = t.return, _e = s;
        break;
      }
      _e = t.return;
    }
  }
  function Vh(e) {
    for (; _e !== null; ) {
      var t = _e;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var s = t.return;
            try {
              ja(4, t);
            } catch (D) {
              Mt(t, s, D);
            }
            break;
          case 1:
            var l = t.stateNode;
            if (typeof l.componentDidMount == "function") {
              var u = t.return;
              try {
                l.componentDidMount();
              } catch (D) {
                Mt(t, u, D);
              }
            }
            var h = t.return;
            try {
              Tu(t);
            } catch (D) {
              Mt(t, h, D);
            }
            break;
          case 5:
            var w = t.return;
            try {
              Tu(t);
            } catch (D) {
              Mt(t, w, D);
            }
        }
      } catch (D) {
        Mt(t, t.return, D);
      }
      if (t === e) {
        _e = null;
        break;
      }
      var N = t.sibling;
      if (N !== null) {
        N.return = t.return, _e = N;
        break;
      }
      _e = t.return;
    }
  }
  var pg = Math.ceil, ba = V.ReactCurrentDispatcher, _u = V.ReactCurrentOwner, nr = V.ReactCurrentBatchConfig, lt = 0, Yt = null, It = null, Qt = 0, Un = 0, ui = ws(0), Ht = 0, ll = null, go = 0, Sa = 0, Ru = 0, al = null, Cn = null, Au = 0, di = 1 / 0, Jr = null, Ea = !1, zu = null, Cs = null, Ca = !1, Ns = null, Na = 0, cl = 0, Bu = null, Ta = -1, Ma = 0;
  function pn() {
    return (lt & 6) !== 0 ? We() : Ta !== -1 ? Ta : Ta = We();
  }
  function Ts(e) {
    return (e.mode & 1) === 0 ? 1 : (lt & 2) !== 0 && Qt !== 0 ? Qt & -Qt : X2.transition !== null ? (Ma === 0 && (Ma = cs()), Ma) : (e = ct, e !== 0 || (e = window.event, e = e === void 0 ? 16 : _i(e.type)), e);
  }
  function xr(e, t, s, l) {
    if (50 < cl) throw cl = 0, Bu = null, Error(a(185));
    Yn(e, s, l), ((lt & 2) === 0 || e !== Yt) && (e === Yt && ((lt & 2) === 0 && (Sa |= s), Ht === 4 && Ms(e, Qt)), Nn(e, l), s === 1 && lt === 0 && (t.mode & 1) === 0 && (di = We() + 500, ra && js()));
  }
  function Nn(e, t) {
    var s = e.callbackNode;
    bc(e, t);
    var l = as(e, e === Yt ? Qt : 0);
    if (l === 0) s !== null && bt(s), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = l & -l, e.callbackPriority !== t) {
      if (s != null && bt(s), t === 1) e.tag === 0 ? K2(Yh.bind(null, e)) : Af(Yh.bind(null, e)), V2(function() {
        (lt & 6) === 0 && js();
      }), s = null;
      else {
        switch (Ys(l)) {
          case 1:
            s = Sr;
            break;
          case 4:
            s = zo;
            break;
          case 16:
            s = ls;
            break;
          case 536870912:
            s = zl;
            break;
          default:
            s = ls;
        }
        s = n1(s, Zh.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = s;
    }
  }
  function Zh(e, t) {
    if (Ta = -1, Ma = 0, (lt & 6) !== 0) throw Error(a(327));
    var s = e.callbackNode;
    if (fi() && e.callbackNode !== s) return null;
    var l = as(e, e === Yt ? Qt : 0);
    if (l === 0) return null;
    if ((l & 30) !== 0 || (l & e.expiredLanes) !== 0 || t) t = La(e, l);
    else {
      t = l;
      var u = lt;
      lt |= 2;
      var h = Kh();
      (Yt !== e || Qt !== t) && (Jr = null, di = We() + 500, xo(e, t));
      do
        try {
          yg();
          break;
        } catch (N) {
          Gh(e, N);
        }
      while (!0);
      Jc(), ba.current = h, lt = u, It !== null ? t = 0 : (Yt = null, Qt = 0, t = Ht);
    }
    if (t !== 0) {
      if (t === 2 && (u = Vs(e), u !== 0 && (l = u, t = Pu(e, u))), t === 1) throw s = ll, xo(e, 0), Ms(e, l), Nn(e, We()), s;
      if (t === 6) Ms(e, l);
      else {
        if (u = e.current.alternate, (l & 30) === 0 && !mg(u) && (t = La(e, l), t === 2 && (h = Vs(e), h !== 0 && (l = h, t = Pu(e, h))), t === 1)) throw s = ll, xo(e, 0), Ms(e, l), Nn(e, We()), s;
        switch (e.finishedWork = u, e.finishedLanes = l, t) {
          case 0:
          case 1:
            throw Error(a(345));
          case 2:
            vo(e, Cn, Jr);
            break;
          case 3:
            if (Ms(e, l), (l & 130023424) === l && (t = Au + 500 - We(), 10 < t)) {
              if (as(e, 0) !== 0) break;
              if (u = e.suspendedLanes, (u & l) !== l) {
                pn(), e.pingedLanes |= e.suspendedLanes & u;
                break;
              }
              e.timeoutHandle = Hc(vo.bind(null, e, Cn, Jr), t);
              break;
            }
            vo(e, Cn, Jr);
            break;
          case 4:
            if (Ms(e, l), (l & 4194240) === l) break;
            for (t = e.eventTimes, u = -1; 0 < l; ) {
              var w = 31 - Wt(l);
              h = 1 << w, w = t[w], w > u && (u = w), l &= ~h;
            }
            if (l = u, l = We() - l, l = (120 > l ? 120 : 480 > l ? 480 : 1080 > l ? 1080 : 1920 > l ? 1920 : 3e3 > l ? 3e3 : 4320 > l ? 4320 : 1960 * pg(l / 1960)) - l, 10 < l) {
              e.timeoutHandle = Hc(vo.bind(null, e, Cn, Jr), l);
              break;
            }
            vo(e, Cn, Jr);
            break;
          case 5:
            vo(e, Cn, Jr);
            break;
          default:
            throw Error(a(329));
        }
      }
    }
    return Nn(e, We()), e.callbackNode === s ? Zh.bind(null, e) : null;
  }
  function Pu(e, t) {
    var s = al;
    return e.current.memoizedState.isDehydrated && (xo(e, t).flags |= 256), e = La(e, t), e !== 2 && (t = Cn, Cn = s, t !== null && Du(t)), e;
  }
  function Du(e) {
    Cn === null ? Cn = e : Cn.push.apply(Cn, e);
  }
  function mg(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var s = t.updateQueue;
        if (s !== null && (s = s.stores, s !== null)) for (var l = 0; l < s.length; l++) {
          var u = s[l], h = u.getSnapshot;
          u = u.value;
          try {
            if (!it(h(), u)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (s = t.child, t.subtreeFlags & 16384 && s !== null) s.return = t, t = s;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Ms(e, t) {
    for (t &= ~Ru, t &= ~Sa, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var s = 31 - Wt(t), l = 1 << s;
      e[s] = -1, t &= ~l;
    }
  }
  function Yh(e) {
    if ((lt & 6) !== 0) throw Error(a(327));
    fi();
    var t = as(e, 0);
    if ((t & 1) === 0) return Nn(e, We()), null;
    var s = La(e, t);
    if (e.tag !== 0 && s === 2) {
      var l = Vs(e);
      l !== 0 && (t = l, s = Pu(e, l));
    }
    if (s === 1) throw s = ll, xo(e, 0), Ms(e, t), Nn(e, We()), s;
    if (s === 6) throw Error(a(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, vo(e, Cn, Jr), Nn(e, We()), null;
  }
  function Ou(e, t) {
    var s = lt;
    lt |= 1;
    try {
      return e(t);
    } finally {
      lt = s, lt === 0 && (di = We() + 500, ra && js());
    }
  }
  function yo(e) {
    Ns !== null && Ns.tag === 0 && (lt & 6) === 0 && fi();
    var t = lt;
    lt |= 1;
    var s = nr.transition, l = ct;
    try {
      if (nr.transition = null, ct = 1, e) return e();
    } finally {
      ct = l, nr.transition = s, lt = t, (lt & 6) === 0 && js();
    }
  }
  function Iu() {
    Un = ui.current, jt(ui);
  }
  function xo(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var s = e.timeoutHandle;
    if (s !== -1 && (e.timeoutHandle = -1, W2(s)), It !== null) for (s = It.return; s !== null; ) {
      var l = s;
      switch (Yc(l), l.tag) {
        case 1:
          l = l.type.childContextTypes, l != null && ta();
          break;
        case 3:
          li(), jt(bn), jt(on), lu();
          break;
        case 5:
          ou(l);
          break;
        case 4:
          li();
          break;
        case 13:
          jt(Ct);
          break;
        case 19:
          jt(Ct);
          break;
        case 10:
          eu(l.type._context);
          break;
        case 22:
        case 23:
          Iu();
      }
      s = s.return;
    }
    if (Yt = e, It = e = Ls(e.current, null), Qt = Un = t, Ht = 0, ll = null, Ru = Sa = go = 0, Cn = al = null, ho !== null) {
      for (t = 0; t < ho.length; t++) if (s = ho[t], l = s.interleaved, l !== null) {
        s.interleaved = null;
        var u = l.next, h = s.pending;
        if (h !== null) {
          var w = h.next;
          h.next = u, l.next = w;
        }
        s.pending = l;
      }
      ho = null;
    }
    return e;
  }
  function Gh(e, t) {
    do {
      var s = It;
      try {
        if (Jc(), ha.current = ya, pa) {
          for (var l = Nt.memoizedState; l !== null; ) {
            var u = l.queue;
            u !== null && (u.pending = null), l = l.next;
          }
          pa = !1;
        }
        if (mo = 0, Zt = Ut = Nt = null, tl = !1, nl = 0, _u.current = null, s === null || s.return === null) {
          Ht = 1, ll = t, It = null;
          break;
        }
        e: {
          var h = e, w = s.return, N = s, D = t;
          if (t = Qt, N.flags |= 32768, D !== null && typeof D == "object" && typeof D.then == "function") {
            var ie = D, pe = N, ye = pe.tag;
            if ((pe.mode & 1) === 0 && (ye === 0 || ye === 11 || ye === 15)) {
              var he = pe.alternate;
              he ? (pe.updateQueue = he.updateQueue, pe.memoizedState = he.memoizedState, pe.lanes = he.lanes) : (pe.updateQueue = null, pe.memoizedState = null);
            }
            var Le = wh(w);
            if (Le !== null) {
              Le.flags &= -257, kh(Le, w, N, h, t), Le.mode & 1 && vh(h, ie, t), t = Le, D = ie;
              var Ae = t.updateQueue;
              if (Ae === null) {
                var Pe = /* @__PURE__ */ new Set();
                Pe.add(D), t.updateQueue = Pe;
              } else Ae.add(D);
              break e;
            } else {
              if ((t & 1) === 0) {
                vh(h, ie, t), Fu();
                break e;
              }
              D = Error(a(426));
            }
          } else if (St && N.mode & 1) {
            var At = wh(w);
            if (At !== null) {
              (At.flags & 65536) === 0 && (At.flags |= 256), kh(At, w, N, h, t), Xc(ai(D, N));
              break e;
            }
          }
          h = D = ai(D, N), Ht !== 4 && (Ht = 2), al === null ? al = [h] : al.push(h), h = w;
          do {
            switch (h.tag) {
              case 3:
                h.flags |= 65536, t &= -t, h.lanes |= t;
                var Q = yh(h, D, t);
                $f(h, Q);
                break e;
              case 1:
                N = D;
                var q = h.type, ee = h.stateNode;
                if ((h.flags & 128) === 0 && (typeof q.getDerivedStateFromError == "function" || ee !== null && typeof ee.componentDidCatch == "function" && (Cs === null || !Cs.has(ee)))) {
                  h.flags |= 65536, t &= -t, h.lanes |= t;
                  var we = xh(h, N, t);
                  $f(h, we);
                  break e;
                }
            }
            h = h.return;
          } while (h !== null);
        }
        Qh(s);
      } catch (Oe) {
        t = Oe, It === s && s !== null && (It = s = s.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Kh() {
    var e = ba.current;
    return ba.current = ya, e === null ? ya : e;
  }
  function Fu() {
    (Ht === 0 || Ht === 3 || Ht === 2) && (Ht = 4), Yt === null || (go & 268435455) === 0 && (Sa & 268435455) === 0 || Ms(Yt, Qt);
  }
  function La(e, t) {
    var s = lt;
    lt |= 2;
    var l = Kh();
    (Yt !== e || Qt !== t) && (Jr = null, xo(e, t));
    do
      try {
        gg();
        break;
      } catch (u) {
        Gh(e, u);
      }
    while (!0);
    if (Jc(), lt = s, ba.current = l, It !== null) throw Error(a(261));
    return Yt = null, Qt = 0, Ht;
  }
  function gg() {
    for (; It !== null; ) Xh(It);
  }
  function yg() {
    for (; It !== null && !is(); ) Xh(It);
  }
  function Xh(e) {
    var t = t1(e.alternate, e, Un);
    e.memoizedProps = e.pendingProps, t === null ? Qh(e) : It = t, _u.current = null;
  }
  function Qh(e) {
    var t = e;
    do {
      var s = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (s = cg(s, t, Un), s !== null) {
          It = s;
          return;
        }
      } else {
        if (s = ug(s, t), s !== null) {
          s.flags &= 32767, It = s;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Ht = 6, It = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        It = t;
        return;
      }
      It = t = e;
    } while (t !== null);
    Ht === 0 && (Ht = 5);
  }
  function vo(e, t, s) {
    var l = ct, u = nr.transition;
    try {
      nr.transition = null, ct = 1, xg(e, t, s, l);
    } finally {
      nr.transition = u, ct = l;
    }
    return null;
  }
  function xg(e, t, s, l) {
    do
      fi();
    while (Ns !== null);
    if ((lt & 6) !== 0) throw Error(a(327));
    s = e.finishedWork;
    var u = e.finishedLanes;
    if (s === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, s === e.current) throw Error(a(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var h = s.lanes | s.childLanes;
    if (Zs(e, h), e === Yt && (It = Yt = null, Qt = 0), (s.subtreeFlags & 2064) === 0 && (s.flags & 2064) === 0 || Ca || (Ca = !0, n1(ls, function() {
      return fi(), null;
    })), h = (s.flags & 15990) !== 0, (s.subtreeFlags & 15990) !== 0 || h) {
      h = nr.transition, nr.transition = null;
      var w = ct;
      ct = 1;
      var N = lt;
      lt |= 4, _u.current = null, fg(e, s), Hh(s, e), O2(Fc), ms = !!Ic, Fc = Ic = null, e.current = s, hg(s), rn(), lt = N, ct = w, nr.transition = h;
    } else e.current = s;
    if (Ca && (Ca = !1, Ns = e, Na = u), h = e.pendingLanes, h === 0 && (Cs = null), jc(s.stateNode), Nn(e, We()), t !== null) for (l = e.onRecoverableError, s = 0; s < t.length; s++) u = t[s], l(u.value, { componentStack: u.stack, digest: u.digest });
    if (Ea) throw Ea = !1, e = zu, zu = null, e;
    return (Na & 1) !== 0 && e.tag !== 0 && fi(), h = e.pendingLanes, (h & 1) !== 0 ? e === Bu ? cl++ : (cl = 0, Bu = e) : cl = 0, js(), null;
  }
  function fi() {
    if (Ns !== null) {
      var e = Ys(Na), t = nr.transition, s = ct;
      try {
        if (nr.transition = null, ct = 16 > e ? 16 : e, Ns === null) var l = !1;
        else {
          if (e = Ns, Ns = null, Na = 0, (lt & 6) !== 0) throw Error(a(331));
          var u = lt;
          for (lt |= 4, _e = e.current; _e !== null; ) {
            var h = _e, w = h.child;
            if ((_e.flags & 16) !== 0) {
              var N = h.deletions;
              if (N !== null) {
                for (var D = 0; D < N.length; D++) {
                  var ie = N[D];
                  for (_e = ie; _e !== null; ) {
                    var pe = _e;
                    switch (pe.tag) {
                      case 0:
                      case 11:
                      case 15:
                        il(8, pe, h);
                    }
                    var ye = pe.child;
                    if (ye !== null) ye.return = pe, _e = ye;
                    else for (; _e !== null; ) {
                      pe = _e;
                      var he = pe.sibling, Le = pe.return;
                      if (Dh(pe), pe === ie) {
                        _e = null;
                        break;
                      }
                      if (he !== null) {
                        he.return = Le, _e = he;
                        break;
                      }
                      _e = Le;
                    }
                  }
                }
                var Ae = h.alternate;
                if (Ae !== null) {
                  var Pe = Ae.child;
                  if (Pe !== null) {
                    Ae.child = null;
                    do {
                      var At = Pe.sibling;
                      Pe.sibling = null, Pe = At;
                    } while (Pe !== null);
                  }
                }
                _e = h;
              }
            }
            if ((h.subtreeFlags & 2064) !== 0 && w !== null) w.return = h, _e = w;
            else e: for (; _e !== null; ) {
              if (h = _e, (h.flags & 2048) !== 0) switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  il(9, h, h.return);
              }
              var Q = h.sibling;
              if (Q !== null) {
                Q.return = h.return, _e = Q;
                break e;
              }
              _e = h.return;
            }
          }
          var q = e.current;
          for (_e = q; _e !== null; ) {
            w = _e;
            var ee = w.child;
            if ((w.subtreeFlags & 2064) !== 0 && ee !== null) ee.return = w, _e = ee;
            else e: for (w = q; _e !== null; ) {
              if (N = _e, (N.flags & 2048) !== 0) try {
                switch (N.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ja(9, N);
                }
              } catch (Oe) {
                Mt(N, N.return, Oe);
              }
              if (N === w) {
                _e = null;
                break e;
              }
              var we = N.sibling;
              if (we !== null) {
                we.return = N.return, _e = we;
                break e;
              }
              _e = N.return;
            }
          }
          if (lt = u, js(), wn && typeof wn.onPostCommitFiberRoot == "function") try {
            wn.onPostCommitFiberRoot(Po, e);
          } catch {
          }
          l = !0;
        }
        return l;
      } finally {
        ct = s, nr.transition = t;
      }
    }
    return !1;
  }
  function Jh(e, t, s) {
    t = ai(s, t), t = yh(e, t, 1), e = Ss(e, t, 1), t = pn(), e !== null && (Yn(e, 1, t), Nn(e, t));
  }
  function Mt(e, t, s) {
    if (e.tag === 3) Jh(e, e, s);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Jh(t, e, s);
        break;
      } else if (t.tag === 1) {
        var l = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Cs === null || !Cs.has(l))) {
          e = ai(s, e), e = xh(t, e, 1), t = Ss(t, e, 1), e = pn(), t !== null && (Yn(t, 1, e), Nn(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function vg(e, t, s) {
    var l = e.pingCache;
    l !== null && l.delete(t), t = pn(), e.pingedLanes |= e.suspendedLanes & s, Yt === e && (Qt & s) === s && (Ht === 4 || Ht === 3 && (Qt & 130023424) === Qt && 500 > We() - Au ? xo(e, 0) : Ru |= s), Nn(e, t);
  }
  function e1(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = $s, $s <<= 1, ($s & 130023424) === 0 && ($s = 4194304)));
    var s = pn();
    e = Kr(e, t), e !== null && (Yn(e, t, s), Nn(e, s));
  }
  function wg(e) {
    var t = e.memoizedState, s = 0;
    t !== null && (s = t.retryLane), e1(e, s);
  }
  function kg(e, t) {
    var s = 0;
    switch (e.tag) {
      case 13:
        var l = e.stateNode, u = e.memoizedState;
        u !== null && (s = u.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      default:
        throw Error(a(314));
    }
    l !== null && l.delete(t), e1(e, s);
  }
  var t1;
  t1 = function(e, t, s) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || bn.current) En = !0;
    else {
      if ((e.lanes & s) === 0 && (t.flags & 128) === 0) return En = !1, ag(e, t, s);
      En = (e.flags & 131072) !== 0;
    }
    else En = !1, St && (t.flags & 1048576) !== 0 && zf(t, oa, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var l = t.type;
        wa(e, t), e = t.pendingProps;
        var u = ei(t, on.current);
        ii(t, s), u = uu(null, t, l, e, u, s);
        var h = du();
        return t.flags |= 1, typeof u == "object" && u !== null && typeof u.render == "function" && u.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Sn(l) ? (h = !0, na(t)) : h = !1, t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, ru(t), u.updater = xa, t.stateNode = u, u._reactInternals = t, yu(t, l, e, s), t = ku(null, t, l, !0, h, s)) : (t.tag = 0, St && h && Zc(t), hn(null, t, u, s), t = t.child), t;
      case 16:
        l = t.elementType;
        e: {
          switch (wa(e, t), e = t.pendingProps, u = l._init, l = u(l._payload), t.type = l, u = t.tag = bg(l), e = mr(l, e), u) {
            case 0:
              t = wu(null, t, l, e, s);
              break e;
            case 1:
              t = Nh(null, t, l, e, s);
              break e;
            case 11:
              t = jh(null, t, l, e, s);
              break e;
            case 14:
              t = bh(null, t, l, mr(l.type, e), s);
              break e;
          }
          throw Error(a(
            306,
            l,
            ""
          ));
        }
        return t;
      case 0:
        return l = t.type, u = t.pendingProps, u = t.elementType === l ? u : mr(l, u), wu(e, t, l, u, s);
      case 1:
        return l = t.type, u = t.pendingProps, u = t.elementType === l ? u : mr(l, u), Nh(e, t, l, u, s);
      case 3:
        e: {
          if (Th(t), e === null) throw Error(a(387));
          l = t.pendingProps, h = t.memoizedState, u = h.element, qf(e, t), da(t, l, null, s);
          var w = t.memoizedState;
          if (l = w.element, h.isDehydrated) if (h = { element: l, isDehydrated: !1, cache: w.cache, pendingSuspenseBoundaries: w.pendingSuspenseBoundaries, transitions: w.transitions }, t.updateQueue.baseState = h, t.memoizedState = h, t.flags & 256) {
            u = ai(Error(a(423)), t), t = Mh(e, t, l, s, u);
            break e;
          } else if (l !== u) {
            u = ai(Error(a(424)), t), t = Mh(e, t, l, s, u);
            break e;
          } else for (Fn = vs(t.stateNode.containerInfo.firstChild), In = t, St = !0, pr = null, s = Uf(t, null, l, s), t.child = s; s; ) s.flags = s.flags & -3 | 4096, s = s.sibling;
          else {
            if (ri(), l === u) {
              t = Qr(e, t, s);
              break e;
            }
            hn(e, t, l, s);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Vf(t), e === null && Kc(t), l = t.type, u = t.pendingProps, h = e !== null ? e.memoizedProps : null, w = u.children, Uc(l, u) ? w = null : h !== null && Uc(l, h) && (t.flags |= 32), Ch(e, t), hn(e, t, w, s), t.child;
      case 6:
        return e === null && Kc(t), null;
      case 13:
        return Lh(e, t, s);
      case 4:
        return su(t, t.stateNode.containerInfo), l = t.pendingProps, e === null ? t.child = si(t, null, l, s) : hn(e, t, l, s), t.child;
      case 11:
        return l = t.type, u = t.pendingProps, u = t.elementType === l ? u : mr(l, u), jh(e, t, l, u, s);
      case 7:
        return hn(e, t, t.pendingProps, s), t.child;
      case 8:
        return hn(e, t, t.pendingProps.children, s), t.child;
      case 12:
        return hn(e, t, t.pendingProps.children, s), t.child;
      case 10:
        e: {
          if (l = t.type._context, u = t.pendingProps, h = t.memoizedProps, w = u.value, vt(aa, l._currentValue), l._currentValue = w, h !== null) if (it(h.value, w)) {
            if (h.children === u.children && !bn.current) {
              t = Qr(e, t, s);
              break e;
            }
          } else for (h = t.child, h !== null && (h.return = t); h !== null; ) {
            var N = h.dependencies;
            if (N !== null) {
              w = h.child;
              for (var D = N.firstContext; D !== null; ) {
                if (D.context === l) {
                  if (h.tag === 1) {
                    D = Xr(-1, s & -s), D.tag = 2;
                    var ie = h.updateQueue;
                    if (ie !== null) {
                      ie = ie.shared;
                      var pe = ie.pending;
                      pe === null ? D.next = D : (D.next = pe.next, pe.next = D), ie.pending = D;
                    }
                  }
                  h.lanes |= s, D = h.alternate, D !== null && (D.lanes |= s), tu(
                    h.return,
                    s,
                    t
                  ), N.lanes |= s;
                  break;
                }
                D = D.next;
              }
            } else if (h.tag === 10) w = h.type === t.type ? null : h.child;
            else if (h.tag === 18) {
              if (w = h.return, w === null) throw Error(a(341));
              w.lanes |= s, N = w.alternate, N !== null && (N.lanes |= s), tu(w, s, t), w = h.sibling;
            } else w = h.child;
            if (w !== null) w.return = h;
            else for (w = h; w !== null; ) {
              if (w === t) {
                w = null;
                break;
              }
              if (h = w.sibling, h !== null) {
                h.return = w.return, w = h;
                break;
              }
              w = w.return;
            }
            h = w;
          }
          hn(e, t, u.children, s), t = t.child;
        }
        return t;
      case 9:
        return u = t.type, l = t.pendingProps.children, ii(t, s), u = er(u), l = l(u), t.flags |= 1, hn(e, t, l, s), t.child;
      case 14:
        return l = t.type, u = mr(l, t.pendingProps), u = mr(l.type, u), bh(e, t, l, u, s);
      case 15:
        return Sh(e, t, t.type, t.pendingProps, s);
      case 17:
        return l = t.type, u = t.pendingProps, u = t.elementType === l ? u : mr(l, u), wa(e, t), t.tag = 1, Sn(l) ? (e = !0, na(t)) : e = !1, ii(t, s), mh(t, l, u), yu(t, l, u, s), ku(null, t, l, !0, e, s);
      case 19:
        return Rh(e, t, s);
      case 22:
        return Eh(e, t, s);
    }
    throw Error(a(156, t.tag));
  };
  function n1(e, t) {
    return vn(e, t);
  }
  function jg(e, t, s, l) {
    this.tag = e, this.key = s, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function rr(e, t, s, l) {
    return new jg(e, t, s, l);
  }
  function Uu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function bg(e) {
    if (typeof e == "function") return Uu(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === H) return 11;
      if (e === O) return 14;
    }
    return 2;
  }
  function Ls(e, t) {
    var s = e.alternate;
    return s === null ? (s = rr(e.tag, t, e.key, e.mode), s.elementType = e.elementType, s.type = e.type, s.stateNode = e.stateNode, s.alternate = e, e.alternate = s) : (s.pendingProps = t, s.type = e.type, s.flags = 0, s.subtreeFlags = 0, s.deletions = null), s.flags = e.flags & 14680064, s.childLanes = e.childLanes, s.lanes = e.lanes, s.child = e.child, s.memoizedProps = e.memoizedProps, s.memoizedState = e.memoizedState, s.updateQueue = e.updateQueue, t = e.dependencies, s.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, s.sibling = e.sibling, s.index = e.index, s.ref = e.ref, s;
  }
  function _a(e, t, s, l, u, h) {
    var w = 2;
    if (l = e, typeof e == "function") Uu(e) && (w = 1);
    else if (typeof e == "string") w = 5;
    else e: switch (e) {
      case te:
        return wo(s.children, u, h, t);
      case Z:
        w = 8, u |= 8;
        break;
      case X:
        return e = rr(12, s, t, u | 2), e.elementType = X, e.lanes = h, e;
      case ue:
        return e = rr(13, s, t, u), e.elementType = ue, e.lanes = h, e;
      case se:
        return e = rr(19, s, t, u), e.elementType = se, e.lanes = h, e;
      case W:
        return Ra(s, u, h, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case z:
            w = 10;
            break e;
          case U:
            w = 9;
            break e;
          case H:
            w = 11;
            break e;
          case O:
            w = 14;
            break e;
          case R:
            w = 16, l = null;
            break e;
        }
        throw Error(a(130, e == null ? e : typeof e, ""));
    }
    return t = rr(w, s, t, u), t.elementType = e, t.type = l, t.lanes = h, t;
  }
  function wo(e, t, s, l) {
    return e = rr(7, e, l, t), e.lanes = s, e;
  }
  function Ra(e, t, s, l) {
    return e = rr(22, e, l, t), e.elementType = W, e.lanes = s, e.stateNode = { isHidden: !1 }, e;
  }
  function Hu(e, t, s) {
    return e = rr(6, e, null, t), e.lanes = s, e;
  }
  function qu(e, t, s) {
    return t = rr(4, e.children !== null ? e.children : [], e.key, t), t.lanes = s, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Sg(e, t, s, l, u) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Do(0), this.expirationTimes = Do(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Do(0), this.identifierPrefix = l, this.onRecoverableError = u, this.mutableSourceEagerHydrationData = null;
  }
  function $u(e, t, s, l, u, h, w, N, D) {
    return e = new Sg(e, t, s, N, D), t === 1 ? (t = 1, h === !0 && (t |= 8)) : t = 0, h = rr(3, null, null, t), e.current = h, h.stateNode = e, h.memoizedState = { element: l, isDehydrated: s, cache: null, transitions: null, pendingSuspenseBoundaries: null }, ru(h), e;
  }
  function Eg(e, t, s) {
    var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: J, key: l == null ? null : "" + l, children: e, containerInfo: t, implementation: s };
  }
  function r1(e) {
    if (!e) return ks;
    e = e._reactInternals;
    e: {
      if (xn(e) !== e || e.tag !== 1) throw Error(a(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Sn(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(a(171));
    }
    if (e.tag === 1) {
      var s = e.type;
      if (Sn(s)) return _f(e, s, t);
    }
    return t;
  }
  function s1(e, t, s, l, u, h, w, N, D) {
    return e = $u(s, l, !0, e, u, h, w, N, D), e.context = r1(null), s = e.current, l = pn(), u = Ts(s), h = Xr(l, u), h.callback = t ?? null, Ss(s, h, u), e.current.lanes = u, Yn(e, u, l), Nn(e, l), e;
  }
  function Aa(e, t, s, l) {
    var u = t.current, h = pn(), w = Ts(u);
    return s = r1(s), t.context === null ? t.context = s : t.pendingContext = s, t = Xr(h, w), t.payload = { element: e }, l = l === void 0 ? null : l, l !== null && (t.callback = l), e = Ss(u, t, w), e !== null && (xr(e, u, w, h), ua(e, u, w)), w;
  }
  function za(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function o1(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var s = e.retryLane;
      e.retryLane = s !== 0 && s < t ? s : t;
    }
  }
  function Wu(e, t) {
    o1(e, t), (e = e.alternate) && o1(e, t);
  }
  function Cg() {
    return null;
  }
  var i1 = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Vu(e) {
    this._internalRoot = e;
  }
  Ba.prototype.render = Vu.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(a(409));
    Aa(e, t, null, null);
  }, Ba.prototype.unmount = Vu.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      yo(function() {
        Aa(null, e, null, null);
      }), t[Vr] = null;
    }
  };
  function Ba(e) {
    this._internalRoot = e;
  }
  Ba.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Mi();
      e = { blockedOn: null, target: e, priority: t };
      for (var s = 0; s < Pt.length && t !== 0 && t < Pt[s].priority; s++) ;
      Pt.splice(s, 0, e), s === 0 && ds(e);
    }
  };
  function Zu(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Pa(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function l1() {
  }
  function Ng(e, t, s, l, u) {
    if (u) {
      if (typeof l == "function") {
        var h = l;
        l = function() {
          var ie = za(w);
          h.call(ie);
        };
      }
      var w = s1(t, l, e, 0, null, !1, !1, "", l1);
      return e._reactRootContainer = w, e[Vr] = w.current, Zi(e.nodeType === 8 ? e.parentNode : e), yo(), w;
    }
    for (; u = e.lastChild; ) e.removeChild(u);
    if (typeof l == "function") {
      var N = l;
      l = function() {
        var ie = za(D);
        N.call(ie);
      };
    }
    var D = $u(e, 0, !1, null, null, !1, !1, "", l1);
    return e._reactRootContainer = D, e[Vr] = D.current, Zi(e.nodeType === 8 ? e.parentNode : e), yo(function() {
      Aa(t, D, s, l);
    }), D;
  }
  function Da(e, t, s, l, u) {
    var h = s._reactRootContainer;
    if (h) {
      var w = h;
      if (typeof u == "function") {
        var N = u;
        u = function() {
          var D = za(w);
          N.call(D);
        };
      }
      Aa(t, w, e, u);
    } else w = Ng(s, t, e, u, l);
    return za(w);
  }
  Ur = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var s = Ws(t.pendingLanes);
          s !== 0 && (Bn(t, s | 1), Nn(t, We()), (lt & 6) === 0 && (di = We() + 500, js()));
        }
        break;
      case 13:
        yo(function() {
          var l = Kr(e, 1);
          if (l !== null) {
            var u = pn();
            xr(l, e, 1, u);
          }
        }), Wu(e, 1);
    }
  }, Hr = function(e) {
    if (e.tag === 13) {
      var t = Kr(e, 134217728);
      if (t !== null) {
        var s = pn();
        xr(t, e, 134217728, s);
      }
      Wu(e, 134217728);
    }
  }, Ti = function(e) {
    if (e.tag === 13) {
      var t = Ts(e), s = Kr(e, t);
      if (s !== null) {
        var l = pn();
        xr(s, e, t, l);
      }
      Wu(e, t);
    }
  }, Mi = function() {
    return ct;
  }, Oo = function(e, t) {
    var s = ct;
    try {
      return ct = e, t();
    } finally {
      ct = s;
    }
  }, qn = function(e, t, s) {
    switch (t) {
      case "input":
        if (Ce(e, s), t = s.name, s.type === "radio" && t != null) {
          for (s = e; s.parentNode; ) s = s.parentNode;
          for (s = s.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < s.length; t++) {
            var l = s[t];
            if (l !== e && l.form === e.form) {
              var u = ea(l);
              if (!u) throw Error(a(90));
              Re(l), Ce(l, u);
            }
          }
        }
        break;
      case "textarea":
        tt(e, s);
        break;
      case "select":
        t = s.value, t != null && Xe(e, !!s.multiple, t, !1);
    }
  }, mn = Ou, gn = yo;
  var Tg = { usingClientEntryPoint: !1, Events: [Ki, Qo, ea, ss, nn, Ou] }, ul = { findFiberByHostInstance: ao, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Mg = { bundleType: ul.bundleType, version: ul.version, rendererPackageName: ul.rendererPackageName, rendererConfig: ul.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: V.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Ft(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: ul.findFiberByHostInstance || Cg, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Oa = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Oa.isDisabled && Oa.supportsFiber) try {
      Po = Oa.inject(Mg), wn = Oa;
    } catch {
    }
  }
  return Tn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Tg, Tn.createPortal = function(e, t) {
    var s = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Zu(t)) throw Error(a(200));
    return Eg(e, t, null, s);
  }, Tn.createRoot = function(e, t) {
    if (!Zu(e)) throw Error(a(299));
    var s = !1, l = "", u = i1;
    return t != null && (t.unstable_strictMode === !0 && (s = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onRecoverableError !== void 0 && (u = t.onRecoverableError)), t = $u(e, 1, !1, null, null, s, !1, l, u), e[Vr] = t.current, Zi(e.nodeType === 8 ? e.parentNode : e), new Vu(t);
  }, Tn.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
    return e = Ft(t), e = e === null ? null : e.stateNode, e;
  }, Tn.flushSync = function(e) {
    return yo(e);
  }, Tn.hydrate = function(e, t, s) {
    if (!Pa(t)) throw Error(a(200));
    return Da(null, e, t, !0, s);
  }, Tn.hydrateRoot = function(e, t, s) {
    if (!Zu(e)) throw Error(a(405));
    var l = s != null && s.hydratedSources || null, u = !1, h = "", w = i1;
    if (s != null && (s.unstable_strictMode === !0 && (u = !0), s.identifierPrefix !== void 0 && (h = s.identifierPrefix), s.onRecoverableError !== void 0 && (w = s.onRecoverableError)), t = s1(t, null, e, 1, s ?? null, u, !1, h, w), e[Vr] = t.current, Zi(e), l) for (e = 0; e < l.length; e++) s = l[e], u = s._getVersion, u = u(s._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [s, u] : t.mutableSourceEagerHydrationData.push(
      s,
      u
    );
    return new Ba(t);
  }, Tn.render = function(e, t, s) {
    if (!Pa(t)) throw Error(a(200));
    return Da(null, e, t, !1, s);
  }, Tn.unmountComponentAtNode = function(e) {
    if (!Pa(e)) throw Error(a(40));
    return e._reactRootContainer ? (yo(function() {
      Da(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Vr] = null;
      });
    }), !0) : !1;
  }, Tn.unstable_batchedUpdates = Ou, Tn.unstable_renderSubtreeIntoContainer = function(e, t, s, l) {
    if (!Pa(s)) throw Error(a(200));
    if (e == null || e._reactInternals === void 0) throw Error(a(38));
    return Da(e, t, s, !1, l);
  }, Tn.version = "18.3.1-next-f1338f8080-20240426", Tn;
}
var j1;
function bm() {
  if (j1) return Ju.exports;
  j1 = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (i) {
        console.error(i);
      }
  }
  return r(), Ju.exports = Cy(), Ju.exports;
}
var ji = bm(), Fa = {}, b1;
function Ny() {
  if (b1) return Fa;
  b1 = 1;
  var r = bm();
  return Fa.createRoot = r.createRoot, Fa.hydrateRoot = r.hydrateRoot, Fa;
}
var Ml = Ny(), nd = { exports: {} }, rd, S1;
function Ty() {
  if (S1) return rd;
  S1 = 1;
  var r = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return rd = r, rd;
}
var sd, E1;
function My() {
  if (E1) return sd;
  E1 = 1;
  var r = /* @__PURE__ */ Ty();
  function i() {
  }
  function a() {
  }
  return a.resetWarningCache = i, sd = function() {
    function o(p, m, g, y, x, v) {
      if (v !== r) {
        var k = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw k.name = "Invariant Violation", k;
      }
    }
    o.isRequired = o;
    function c() {
      return o;
    }
    var d = {
      array: o,
      bigint: o,
      bool: o,
      func: o,
      number: o,
      object: o,
      string: o,
      symbol: o,
      any: o,
      arrayOf: c,
      element: o,
      elementType: o,
      instanceOf: c,
      node: o,
      objectOf: c,
      oneOf: c,
      oneOfType: c,
      shape: c,
      exact: c,
      checkPropTypes: a,
      resetWarningCache: i
    };
    return d.PropTypes = d, d;
  }, sd;
}
var C1;
function Ly() {
  return C1 || (C1 = 1, nd.exports = /* @__PURE__ */ My()()), nd.exports;
}
var _y = /* @__PURE__ */ Ly();
const Mn = /* @__PURE__ */ _g(_y);
function Sm({
  rows: r,
  cols: i,
  columnWidth: a,
  spacing: o,
  duration: c,
  color: d,
  animationType: p,
  pulseEffect: m,
  mouseGlow: g,
  opacityMin: y,
  opacityMax: x,
  background: v,
  staggerScale: k = 1,
  children: E
}) {
  const C = A.useRef(null), b = A.useMemo(() => {
    const F = (r - 1) / 2, G = (i - 1) / 2;
    return Array.from({ length: r * i }, ($, V) => {
      const _ = Math.floor(V / i), J = V % i;
      let te;
      switch (p) {
        case "wave":
          te = (_ + J) * 0.1;
          break;
        case "random":
          te = Math.random() * c;
          break;
        default:
          te = Math.hypot(_ - F, J - G) * 0.2;
      }
      return te * k - c / 2;
    });
  }, [p, i, c, r, k]);
  A.useEffect(() => {
    const F = C.current;
    if (!g || !F) return;
    const G = F.closest("[data-grid-surface]") ?? F, $ = (_) => {
      if (!(_ instanceof PointerEvent) || _.pointerType !== "mouse") return;
      const J = F.getBoundingClientRect();
      F.style.setProperty("--mouse-x", `${_.clientX - J.left}px`), F.style.setProperty("--mouse-y", `${_.clientY - J.top}px`), F.dataset.pointer = "active";
    }, V = () => {
      delete F.dataset.pointer;
    };
    return G.addEventListener("pointermove", $), G.addEventListener("pointerleave", V), () => {
      G.removeEventListener("pointermove", $), G.removeEventListener("pointerleave", V), V();
    };
  }, [g]);
  const T = {
    background: v,
    "--cell-color": d,
    "--cell-duration": `${c}s`,
    "--opacity-min": y,
    "--opacity-max": x
  };
  return /* @__PURE__ */ n.jsxs("div", { ref: C, className: "data-grid-hero relative isolate h-full w-full overflow-hidden", style: T, children: [
    /* @__PURE__ */ n.jsx(
      "div",
      {
        "aria-hidden": "true",
        className: "data-grid-cells pointer-events-none absolute inset-0 grid",
        "data-pulse": m,
        style: {
          gridTemplateColumns: `repeat(${i}, ${a ?? "minmax(0, 1fr)"})`,
          justifyContent: a ? "center" : void 0,
          gridTemplateRows: `repeat(${r}, minmax(0, 1fr))`,
          gap: o
        },
        children: b.map((F, G) => /* @__PURE__ */ n.jsx(
          "div",
          {
            className: "data-grid-cell",
            style: { "--cell-delay": `${F.toFixed(3)}s` }
          },
          G
        ))
      }
    ),
    g && /* @__PURE__ */ n.jsx("div", { "aria-hidden": "true", className: "data-grid-glow pointer-events-none absolute inset-0" }),
    E && /* @__PURE__ */ n.jsx("div", { className: "data-grid-content relative", children: E })
  ] });
}
Sm.propTypes = {
  rows: Mn.number.isRequired,
  cols: Mn.number.isRequired,
  columnWidth: Mn.string,
  spacing: Mn.number.isRequired,
  duration: Mn.number.isRequired,
  color: Mn.string.isRequired,
  animationType: Mn.oneOf(["pulse", "wave", "random"]).isRequired,
  pulseEffect: Mn.bool.isRequired,
  mouseGlow: Mn.bool.isRequired,
  opacityMin: Mn.number.isRequired,
  opacityMax: Mn.number.isRequired,
  background: Mn.string.isRequired,
  staggerScale: Mn.number,
  children: Mn.node
};
function Ry({
  videoId: r,
  language: i,
  comments: a,
  avatar: o,
  translate: c,
  draft: d,
  write: p,
  submit: m,
  like: g
}) {
  const y = i === "ru", [x, v] = A.useState(/* @__PURE__ */ new Set()), [k, E] = A.useState(!1), C = A.useRef(null), b = A.useRef(null), T = a.find((_) => _.id === d.parent), F = /* @__PURE__ */ new Map();
  for (const _ of a) {
    if (!_.parent || _.parent === r) continue;
    const J = F.get(_.parent) ?? [];
    J.push(_), F.set(_.parent, J);
  }
  function G(_) {
    if (!y) return "View " + _ + (_ === 1 ? " reply" : " replies");
    const J = {
      one: "ответ",
      few: "ответа",
      many: "ответов",
      other: "ответов",
      zero: "ответов",
      two: "ответа"
    };
    return "Просмотреть " + _ + " " + J[new Intl.PluralRules("ru").select(_)];
  }
  function $(_, J) {
    v((te) => {
      const Z = new Set(te);
      return J ? Z.add(_) : Z.delete(_), Z;
    });
  }
  function V(_, J) {
    const te = _.publishAt ? new Date(_.publishAt) : null;
    return /* @__PURE__ */ n.jsxs("article", { children: [
      o,
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx("b", { children: _.author }),
        /* @__PURE__ */ n.jsx("div", { className: "es-comment-text", children: c(_.text) }),
        /* @__PURE__ */ n.jsxs("div", { className: "es-comment-actions", children: [
          te && /* @__PURE__ */ n.jsxs(
            "time",
            {
              dateTime: te.toISOString(),
              title: te.toLocaleString(i),
              children: [
                te.getMonth() + 1,
                "-",
                te.getDate()
              ]
            }
          ),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              onClick: () => {
                p({ ...d, parent: J }), b.current?.focus();
              },
              children: y ? "Ответить" : "Reply"
            }
          ),
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              "aria-label": y ? "Нравится" : "Like comment",
              "aria-pressed": _.liked,
              onClick: () => g(_.id),
              children: [
                /* @__PURE__ */ n.jsx(Hn, { size: 16, fill: _.liked ? "currentColor" : "none" }),
                _.likes + Number(_.liked)
              ]
            }
          )
        ] })
      ] })
    ] }, _.id);
  }
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsxs("div", { className: "es-comment-list", children: [
      /* @__PURE__ */ n.jsxs(
        "div",
        {
          className: "es-thread",
          ref: C,
          onScroll: (_) => E(_.currentTarget.scrollTop > 80),
          children: [
            !a.length && /* @__PURE__ */ n.jsx("p", { children: y ? "Пока нет комментариев" : "No comments yet" }),
            a.filter((_) => _.parent === r || !_.parent).map((_) => {
              const J = F.get(_.id) ?? [], te = x.has(_.id);
              return /* @__PURE__ */ n.jsxs("div", { "data-comment": _.id, children: [
                V(_, _.id),
                J.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "es-responses", children: [
                  te && J.map((Z) => V(Z, _.id)),
                  /* @__PURE__ */ n.jsxs(
                    "button",
                    {
                      "aria-expanded": te,
                      onClick: () => $(_.id, !te),
                      children: [
                        te ? y ? "Скрыть" : "Hide" : G(J.length),
                        te ? /* @__PURE__ */ n.jsx(r0, { size: 14 }) : /* @__PURE__ */ n.jsx(e0, { size: 14 })
                      ]
                    }
                  )
                ] })
              ] }, _.id);
            })
          ]
        }
      ),
      k && /* @__PURE__ */ n.jsxs(
        "button",
        {
          className: "es-to-top",
          onClick: () => C.current?.scrollTo({
            top: 0,
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
          }),
          children: [
            y ? "Вернуться наверх" : "Back to top",
            /* @__PURE__ */ n.jsx(ty, { size: 15 })
          ]
        }
      )
    ] }),
    T && /* @__PURE__ */ n.jsxs("div", { className: "es-reply-target ed-row", children: [
      /* @__PURE__ */ n.jsxs("small", { children: [
        y ? "Ответ для" : "Replying to",
        " @",
        T.author,
        " · ",
        T.text
      ] }),
      /* @__PURE__ */ n.jsx(
        "button",
        {
          "aria-label": y ? "Отменить ответ" : "Cancel reply",
          onClick: () => p({ text: d.text }),
          children: /* @__PURE__ */ n.jsx(_t, { size: 16 })
        }
      )
    ] }),
    /* @__PURE__ */ n.jsxs(
      "form",
      {
        className: "ed-row",
        onSubmit: (_) => {
          _.preventDefault();
          const J = d.text.trim();
          J && (m(J, T?.id), T && $(T.id, !0), p({ text: "" }), requestAnimationFrame(() => {
            const te = C.current;
            te && (T ? te.querySelector(
              '[data-comment="' + CSS.escape(T.id) + '"] .es-responses article:last-of-type'
            )?.scrollIntoView({ block: "nearest" }) : te.scrollTop = te.scrollHeight);
          }));
        },
        children: [
          o,
          /* @__PURE__ */ n.jsx(
            "input",
            {
              name: "comment",
              ref: b,
              "aria-label": "Comment",
              autoComplete: "off",
              placeholder: T ? y ? "Ваш ответ" : "Your reply" : y ? "Добавить комментарий" : "Add a comment",
              value: d.text,
              onChange: (_) => p({ ...d, text: _.target.value }),
              maxLength: 1e3
            }
          ),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              className: "ed-primary",
              "aria-label": "Post",
              disabled: !d.text.trim(),
              children: /* @__PURE__ */ n.jsx(Gg, { size: 18 })
            }
          )
        ]
      }
    )
  ] });
}
const Ay = [
  "ru",
  "en",
  "de",
  "fr",
  "es",
  "it",
  "pt",
  "uk",
  "tr",
  "ja",
  "ko",
  "zh",
  "ar",
  "hi"
], zy = {
  "aura or laura ?": {
    ru: "Аура или Лаура?",
    uk: "Аура чи Лаура?",
    de: "Aura oder Laura?",
    fr: "Aura ou Laura ?",
    es: "¿Aura o Laura?",
    it: "Aura o Laura?",
    pt: "Aura ou Laura?",
    tr: "Aura mı Laura mı?"
  },
  "the absolute GOAT //": {
    ru: "Величайший за всю историю //",
    uk: "Найкращий за всі часи //",
    de: "Der Größte aller Zeiten //",
    fr: "Le meilleur de tous les temps //",
    es: "El mejor de todos los tiempos //",
    it: "Il migliore di sempre //",
    pt: "O maior de todos os tempos //",
    tr: "Tüm zamanların en iyisi //"
  },
  '✿ Ngày nắng thích hợp để gặp mặt, ngày mưa thích hợp để nhớ nhung 🌧️ "Giữa vạn hoa khoe sắc dưới vầng dương rực rỡ lại có một kẻ dịu dàng trở mình trong những cơn mưa lặng lẽ. Không hứa sẽ vây quanh cậu vào những ngày trời quang mây tạnh, chỉ mong đồng hành cùng cậu băng qua những hôm bầu trời hoá âm u. "': {
    ru: "✿ В солнечные дни хорошо встречаться, в дождливые — скучать друг по другу 🌧️ «Среди тысяч цветов, сияющих на солнце, есть кто-то нежный, кто ворочается без сна под тихий дождь. Не обещаю быть рядом в каждый ясный день. Хочу лишь пройти с тобой сквозь те дни, когда небо затягивают тучи».",
    en: "✿ Sunny days are for meeting, rainy days are for missing each other 🌧️ “Among thousands of flowers shining in the sun, a gentle soul stirs in the quiet rain. I can’t promise to be there on every clear day. I only hope to walk beside you when the sky turns grey.”"
  }
};
function By({ content: r, ru: i }) {
  const a = A.useRef(null), [o, c] = A.useState(!1), [d, p] = A.useState(!1);
  return A.useLayoutEffect(() => {
    const m = a.current, g = new ResizeObserver(() => {
      const y = m.getBoundingClientRect().height > 2 * parseFloat(getComputedStyle(m).lineHeight) + 1;
      c(y), y || p(!1);
    });
    return g.observe(m), () => g.disconnect();
  }, []), /* @__PURE__ */ n.jsxs("span", { className: "es-caption", "data-open": d, children: [
    /* @__PURE__ */ n.jsx("span", { className: "es-measure", "aria-hidden": "true", ref: a, children: r }),
    /* @__PURE__ */ n.jsx("span", { className: "es-copy", children: r }),
    o && /* @__PURE__ */ n.jsx(
      "button",
      {
        type: "button",
        "aria-expanded": d,
        onClick: () => p(!d),
        children: d ? i ? "Свернуть" : "Show less" : i ? "Ещё" : "More"
      }
    )
  ] });
}
function Py({
  text: r,
  description: i,
  language: a,
  source: o,
  result: c,
  set: d
}) {
  const [p, m] = A.useState(!1), [g, y] = A.useState(!1), x = a === "ru", v = i === void 0 ? /* @__PURE__ */ n.jsx("span", { lang: c ? a : o, children: c || r }) : /* @__PURE__ */ n.jsx(
    By,
    {
      content: [c || r, i].filter(Boolean).join(" "),
      ru: x
    }
  );
  if (!new RegExp("\\p{L}", "u").test(r) || o === a) return v;
  async function k() {
    if (c) {
      d("");
      return;
    }
    const E = zy[r]?.[a];
    if (E) {
      d(E);
      return;
    }
    const { Translator: C, LanguageDetector: b } = window;
    m(!0);
    try {
      let T = o;
      if (!o && b) {
        const G = await b.create();
        try {
          T = (await G.detect(r))[0]?.detectedLanguage;
        } finally {
          G.destroy();
        }
      }
      if (T === a) {
        d(r);
        return;
      }
      if (!C || !T) throw Error();
      const F = await C.create({
        sourceLanguage: T,
        targetLanguage: a
      });
      try {
        d(await F.translate(r));
      } finally {
        F.destroy();
      }
    } catch {
      y(!0);
    } finally {
      m(!1);
    }
  }
  return /* @__PURE__ */ n.jsxs("span", { className: "es-translation", children: [
    v,
    " ",
    g ? /* @__PURE__ */ n.jsxs(
      "a",
      {
        href: "https://translate.google.com/?" + new URLSearchParams({
          sl: "auto",
          tl: a,
          text: r,
          op: "translate"
        }),
        target: "_blank",
        rel: "noopener noreferrer",
        children: [
          x ? "Открыть в Google Переводчике" : "Google Translate",
          " ↗"
        ]
      }
    ) : /* @__PURE__ */ n.jsx("button", { disabled: p, onClick: k, children: p ? "…" : c ? x ? "Оригинал" : "Original" : x ? "Перевести" : "Translate" })
  ] });
}
const Os = 280, N1 = typeof Intl.Segmenter == "function" ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
function Em(r) {
  return N1 ? Array.from(N1.segment(r)).length : Array.from(r).length;
}
function Cm(r) {
  return r ? "image/gif" : "image/jpeg,image/png,image/webp,image/avif";
}
function Nm(r, i) {
  return i.split(",").includes(r.type) && r.size <= 15 * 1024 * 1024;
}
const Dy = ["Everyone", "Followers"];
function Oy({
  tokens: r,
  value: i,
  choose: a,
  expanded: o,
  toggle: c
}) {
  const d = A.useRef(null), p = A.useRef(null), m = A.useRef(null), [g, y] = A.useState(!1), [x, v] = A.useState(""), k = r.filter(
    (b) => (b.id + " " + b.name).toLowerCase().includes(x.trim().replace(/^\$/, "").toLowerCase())
  );
  function E() {
    c(!1), p.current?.focus({ preventScroll: !0 });
  }
  function C(b) {
    a(b), E();
  }
  return A.useLayoutEffect(() => {
    if (!o) {
      y(!1), v("");
      return;
    }
    const b = p.current, T = m.current;
    function F() {
      const $ = b.getBoundingClientRect(), V = b.closest(".ed-center,dialog").getBoundingClientRect(), _ = Math.max(
        V.left + 8,
        Math.min(
          $.left + $.width / 2 - T.offsetWidth / 2,
          V.right - T.offsetWidth - 8
        )
      ), J = $.top - V.top - 14, te = V.bottom - $.bottom - 14, Z = te < 290 && J > te;
      T.style.left = _ - $.left + "px", T.style.maxHeight = Math.max(80, Z ? J : te) + "px", T.dataset.above = String(Z);
    }
    function G($) {
      d.current?.contains($.target) || c(!1);
    }
    return F(), document.addEventListener("pointerdown", G), document.addEventListener("focusin", G), window.addEventListener("resize", F), document.addEventListener("scroll", F, !0), () => {
      document.removeEventListener("pointerdown", G), document.removeEventListener("focusin", G), window.removeEventListener("resize", F), document.removeEventListener("scroll", F, !0);
    };
  }, [o, c]), /* @__PURE__ */ n.jsxs(
    "div",
    {
      ref: d,
      className: "ed-audience",
      onKeyDown: (b) => {
        b.key === "Escape" && (b.stopPropagation(), E());
      },
      children: [
        /* @__PURE__ */ n.jsx(
          "button",
          {
            ref: p,
            title: "Who can see this post? · " + i,
            "aria-label": "Audience",
            "aria-haspopup": "dialog",
            "aria-expanded": o,
            "aria-pressed": o || i !== "Everyone",
            onClick: () => c(!o),
            children: /* @__PURE__ */ n.jsx(Fd, {})
          }
        ),
        o && /* @__PURE__ */ n.jsxs(
          "div",
          {
            ref: m,
            className: "ed-audience-menu",
            role: "dialog",
            "aria-label": "Post audience",
            children: [
              g ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    onClick: () => {
                      y(!1), v("");
                    },
                    children: [
                      /* @__PURE__ */ n.jsx(Dp, {}),
                      "Token holders"
                    ]
                  }
                ),
                /* @__PURE__ */ n.jsx(
                  "input",
                  {
                    autoFocus: !0,
                    type: "search",
                    "aria-label": "Search tokens",
                    placeholder: "Search name or ticker",
                    value: x,
                    onChange: (b) => v(b.target.value)
                  }
                ),
                k.map((b) => /* @__PURE__ */ n.jsxs("button", { onClick: () => C(`${b.id} holders`), children: [
                  /* @__PURE__ */ n.jsx("img", { alt: "", src: "network-marks/" + b.icon }),
                  /* @__PURE__ */ n.jsx("b", { children: b.id }),
                  " ",
                  /* @__PURE__ */ n.jsx("small", { children: b.name }),
                  i === b.id + " holders" && /* @__PURE__ */ n.jsx(kl, {})
                ] }, b.id)),
                !k.length && /* @__PURE__ */ n.jsx("small", { children: "No matching tokens" })
              ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                /* @__PURE__ */ n.jsx("b", { children: "Who can see this post?" }),
                Dy.map((b, T) => {
                  const F = [vc, _o][T];
                  return /* @__PURE__ */ n.jsxs("button", { onClick: () => C(b), children: [
                    /* @__PURE__ */ n.jsx(F, {}),
                    b,
                    b === i && /* @__PURE__ */ n.jsx(kl, {})
                  ] }, b);
                }),
                /* @__PURE__ */ n.jsxs("button", { onClick: () => y(!0), children: [
                  /* @__PURE__ */ n.jsx(d0, {}),
                  "Token holders",
                  /* @__PURE__ */ n.jsx(ey, {})
                ] })
              ] }),
              /* @__PURE__ */ n.jsx("small", { children: "Demo only · No wallet checks or sharing." })
            ]
          }
        )
      ]
    }
  );
}
function Hd(r, i) {
  return new Promise((a, o) => {
    const c = indexedDB.open("eukleia.feed", 1);
    c.onupgradeneeded = () => c.result.createObjectStore("media"), c.onerror = () => o(c.error), c.onsuccess = () => {
      const d = c.result.transaction(
        "media",
        i ? "readwrite" : "readonly"
      );
      c.result.close();
      const p = d.objectStore("media"), m = i ? p.put(i, r) : p.get(r);
      d.oncomplete = () => a(i || m.result), d.onabort = () => o(d.error);
    };
  });
}
function qd({ file: r }) {
  const [i, a] = A.useState("");
  return A.useEffect(() => {
    const o = URL.createObjectURL(r);
    return a(o), () => URL.revokeObjectURL(o);
  }, [r]), i ? /* @__PURE__ */ n.jsx("img", { className: "ed-photo", src: i, alt: r.name }) : null;
}
function od({ media: r }) {
  const [i, a] = A.useState();
  return A.useEffect(() => {
    let o = !0;
    return Hd(r).then((c) => {
      o && a(c ?? null);
    }).catch(() => {
      o && a(null);
    }), () => {
      o = !1;
    };
  }, [r]), i ? /* @__PURE__ */ n.jsx(qd, { file: i }) : i === null ? /* @__PURE__ */ n.jsx("small", { children: "Attachment unavailable" }) : null;
}
const Tm = [
  "😂",
  "🔥",
  "🚀",
  "❤️",
  "👀",
  "👍",
  "💎",
  "🙌",
  "🤝",
  "🫡",
  "📈",
  "📉",
  "🐳",
  "🤑",
  "🤔",
  "💜",
  "🎯",
  "⚡",
  "🌕",
  "💰"
], Iy = ["Image", "GIF", "Emoji", "Poll", "Schedule"], Fy = [R0, null, b0, ay, Xg];
function T1() {
  const [r, i] = A.useState(""), [a, o] = A.useState(null), [c, d] = A.useState(), [p, m] = A.useState([]), [g, y] = A.useState(""), [x, v] = A.useState("Everyone"), [k, E] = A.useState(!1), [C, b] = A.useState("");
  return {
    text: r,
    write: i,
    panel: a,
    open: o,
    file: c,
    select: d,
    choices: p,
    options: m,
    date: g,
    schedule: y,
    audience: x,
    choose: v,
    busy: k,
    wait: E,
    error: C,
    warn: b
  };
}
function M1({
  replying: r = !1,
  attachment: i,
  tokens: a,
  avatar: o,
  draft: c,
  publish: d
}) {
  const {
    text: p,
    write: m,
    panel: g,
    open: y,
    file: x,
    select: v,
    choices: k,
    options: E,
    date: C,
    schedule: b,
    audience: T,
    choose: F,
    busy: G,
    wait: $,
    error: V,
    warn: _
  } = c, [J, te] = A.useState(!1), Z = A.useRef(null), X = A.useRef(null), z = k.map((O) => O.trim()), U = Em(p), H = U > Os, ue = !H && (p.trim() || x || i);
  async function se() {
    if (!ue || G) return;
    const O = C ? new Date(C).getTime() : Date.now();
    if (C && !(O > Date.now())) {
      _("Choose a future time."), y("Schedule");
      return;
    }
    if (z.length && (z.includes("") || new Set(z).size !== z.length)) {
      _("Enter distinct poll options."), y("Poll");
      return;
    }
    const R = crypto.randomUUID();
    $(!0);
    try {
      x && await Hd(R, x), d({
        id: R,
        text: p.trim(),
        audience: T,
        publishAt: O,
        media: x ? R : void 0,
        choices: z.length ? z : void 0
      }), m(""), v(void 0), E([]), b(""), F("Everyone"), y(null), _("");
    } catch {
      _("Could not save this post in your browser.");
    } finally {
      $(!1);
    }
  }
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: "ed-box ed-stack ed-compose",
      onKeyDown: (O) => {
        O.key === "Escape" && y(null);
      },
      children: [
        /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
          o,
          /* @__PURE__ */ n.jsx(
            "textarea",
            {
              ref: X,
              rows: 2,
              "aria-describedby": r ? "ed-reply-count" : "ed-post-count",
              "aria-invalid": H,
              value: p,
              placeholder: r ? "Post your reply" : "Share a market take…",
              "aria-label": r ? "Reply" : "Post text",
              onChange: (O) => m(O.target.value)
            }
          ),
          /* @__PURE__ */ n.jsxs(
            "small",
            {
              id: r ? "ed-reply-count" : "ed-post-count",
              "data-over": H,
              className: "ed-post-count",
              children: [
                U,
                "/",
                Os
              ]
            }
          )
        ] }),
        i,
        H && /* @__PURE__ */ n.jsxs("small", { role: "alert", children: [
          "Remove ",
          U - Os,
          " more",
          " ",
          U - Os === 1 ? "character" : "characters",
          " to post."
        ] }),
        /* @__PURE__ */ n.jsx(
          "input",
          {
            hidden: !0,
            ref: Z,
            type: "file",
            onChange: (O) => {
              const R = O.target.files?.[0];
              if (O.target.value = "", !!R) {
                if (!Nm(R, O.target.accept)) {
                  _("Choose a supported file up to 15 MB.");
                  return;
                }
                v(R), _("");
              }
            }
          }
        ),
        x && /* @__PURE__ */ n.jsxs("div", { className: "ed-preview", children: [
          /* @__PURE__ */ n.jsx(qd, { file: x }),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              "aria-label": "Remove attachment",
              onClick: () => v(void 0),
              children: /* @__PURE__ */ n.jsx(_t, {})
            }
          )
        ] }),
        k.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "ed-compose-panel", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
            /* @__PURE__ */ n.jsx("b", { children: "Poll" }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                title: "Remove poll",
                "aria-label": "Remove poll",
                onClick: () => {
                  E([]), _("");
                },
                children: /* @__PURE__ */ n.jsx(_t, {})
              }
            )
          ] }),
          k.map((O, R) => /* @__PURE__ */ n.jsx(
            "input",
            {
              maxLength: 60,
              placeholder: "Option " + (R + 1),
              "aria-label": "Option " + (R + 1),
              value: O,
              onChange: (W) => E(k.map((I, Y) => Y === R ? W.target.value : I))
            },
            R
          )),
          k.length < 4 && /* @__PURE__ */ n.jsx("button", { onClick: () => E([...k, ""]), children: "+ Add option" })
        ] }),
        g === "Emoji" && /* @__PURE__ */ n.jsx("div", { className: "ed-emoji", children: Tm.map((O) => /* @__PURE__ */ n.jsx(
          "button",
          {
            onClick: () => {
              const R = X.current, W = p.slice(0, R.selectionStart) + O + p.slice(R.selectionEnd), I = R.selectionStart + O.length;
              m(W), R.focus(), requestAnimationFrame(() => R.setSelectionRange(I, I));
            },
            children: O
          },
          O
        )) }),
        g === "Schedule" && /* @__PURE__ */ n.jsxs("div", { className: "ed-compose-panel", children: [
          /* @__PURE__ */ n.jsx("small", { children: "Publish in local time · Saved on this device" }),
          /* @__PURE__ */ n.jsx(
            "input",
            {
              type: "datetime-local",
              "aria-label": "Publication time",
              value: C,
              onChange: (O) => {
                b(O.target.value), _("");
              }
            }
          ),
          /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
            /* @__PURE__ */ n.jsx(
              "button",
              {
                onClick: () => {
                  b(""), _(""), y(null);
                },
                children: "Clear"
              }
            ),
            /* @__PURE__ */ n.jsx("button", { onClick: () => y(null), children: "Done" })
          ] })
        ] }),
        C && /* @__PURE__ */ n.jsx("button", { onClick: () => y("Schedule"), children: new Date(C).toLocaleString("en-US") }),
        V && /* @__PURE__ */ n.jsx("small", { role: "alert", children: V }),
        /* @__PURE__ */ n.jsxs("div", { className: "ed-composer-bar", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "ed-tools", children: [
            Iy.map((O, R) => {
              const W = Fy[R];
              return /* @__PURE__ */ n.jsx(
                "button",
                {
                  title: O,
                  "aria-label": O,
                  "aria-pressed": g === O || O === "Poll" && !!k.length || O === "Schedule" && !!C,
                  onClick: () => {
                    if (_(""), O === "GIF" || O === "Image") {
                      const I = Z.current;
                      I.accept = Cm(O === "GIF"), I.click(), y(null);
                    } else O === "Poll" ? (E(k.length ? [] : ["", ""]), y(null), X.current?.focus()) : y(g === O ? null : O);
                  },
                  children: W ? /* @__PURE__ */ n.jsx(W, {}) : /* @__PURE__ */ n.jsx("span", { children: "GIF" })
                },
                O
              );
            }),
            /* @__PURE__ */ n.jsx(
              Oy,
              {
                tokens: a,
                value: T,
                choose: F,
                expanded: J,
                toggle: te
              }
            )
          ] }),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              className: "ed-primary",
              disabled: G || !ue,
              onClick: se,
              children: C ? "Schedule" : r ? "Reply" : "Post"
            }
          )
        ] }),
        T !== "Everyone" && /* @__PURE__ */ n.jsxs("small", { children: [
          "Audience · ",
          T
        ] })
      ]
    }
  );
}
const Uy = [
  ["X", "https://twitter.com/intent/tweet?url="],
  ["Telegram", "https://t.me/share/url?url="],
  ["LinkedIn", "https://www.linkedin.com/sharing/share-offsite/?url="],
  ["Reddit", "https://www.reddit.com/submit?url="],
  ["Pinterest", "https://www.pinterest.com/pin/create/button/?url="],
  ["WhatsApp", "https://wa.me/?text="],
  ["Facebook", "https://www.facebook.com/sharer/sharer.php?u="]
], gl = [
  {
    id: "7706373380756229407",
    author: "insentos_hq",
    title: "Millionaire trader kimchi doesn’t realize @insentos was on live and he admits he still in the trench",
    track: "original sound - the_phonkface",
    stats: { views: 1015689, likes: 16750 },
    description: "#insentos #kimchi #memecoin #cryptok #viralclips",
    aspectRatio: 9 / 16
  },
  {
    id: "7713624201063648543",
    author: "rowdyvault",
    title: "millionaire but still grinding",
    track: "original sound - akira.fwts",
    stats: { views: 1983, likes: 135 },
    description: "#rowdy #RowdyCrypto #Fomo #memecoin",
    aspectRatio: 9 / 16
  },
  {
    id: "7678553449230912775",
    author: "esee647",
    title: "+100.2 24 hours Started down 40 sol cuz i was tilted and shi but managed to pull through Just a sisyphean trencher",
    track: "frozone - slowed",
    stats: { views: 449418, likes: 45451 },
    aspectRatio: 16 / 9
  },
  {
    id: "7719611805982592278",
    author: "withtjr",
    title: "The exact moment TJR takes his biggest loss in memecoins",
    track: "original sound - fightversegg",
    stats: { views: 574, likes: 26 },
    description: "#tjr #tjrtrades #memecoins",
    aspectRatio: 9 / 16
  },
  {
    id: "7684458227861343506",
    author: "esee647",
    title: "Do so much work it would be unreasonable that you fail",
    track: "original sound - des1rejuvnil",
    stats: { views: 372406, likes: 18572 },
    aspectRatio: 9 / 16
  },
  {
    id: "7715293121214532897",
    author: "fomo4clips",
    title: "Orangie Reveals The Meme Coin Game 👀",
    track: "original sound - fomo4clips",
    stats: { views: 1863, likes: 55 },
    description: "#Orangie #daytrading #fomo4 #memecoin #clip",
    aspectRatio: 9 / 16
  },
  {
    id: "7718915813129899278",
    author: "rowdyvault",
    title: "made it back and some",
    track: "original sound - gangstas.vadisi",
    stats: { views: 1113, likes: 112 },
    description: "#rowdy #RowdyCrypto #Fomo #memecoin",
    aspectRatio: 9 / 14
  },
  {
    id: "7687941472099781921",
    author: "0ne_sol",
    title: "Day one trenching (school tomorrow)",
    track: "original sound - shinoblz",
    stats: { views: 93738, likes: 5477 },
    description: "#memecoins #cryptok #fyp #trenching #esee",
    aspectRatio: 16 / 9
  },
  {
    id: "7669872351080713494",
    author: "0xdiscordia",
    title: `If you know why Kimchi said "120"... you're too deep into the trenches💀`,
    track: "original sound - 0xdiscordia",
    stats: { views: 286309, likes: 11536 },
    description: "#kimchi #trader #trading",
    aspectRatio: 9 / 16
  },
  {
    id: "7714993152037358870",
    author: "solmem_rp",
    title: "​⏳ Time to wait",
    track: "original sound - vutraxz",
    stats: { views: 40140, likes: 2547 },
    description: "#memecoins #crypto #solana #motivation  #trader",
    aspectRatio: 9 / 16
  },
  {
    id: "7716567640017292577",
    aspectRatio: 9 / 16,
    stats: { views: 56e5, likes: 691900 },
    author: "misha_litenergy",
    verified: !0,
    title: "🐺",
    track: "оригинальный звук"
  },
  {
    id: "7685420522095643926",
    aspectRatio: 1,
    stats: { views: 52800, likes: 8784 },
    author: "wowcool.editz",
    title: "aura or laura ?",
    description: "#deathnote #deathnoteedit #lightyagami #lightyagamiedit",
    track: "Originalton - wowcool"
  },
  {
    id: "7693963924298878230",
    aspectRatio: 1,
    stats: { views: 244200, likes: 43300 },
    author: "jujutzu.hachiman",
    title: "the absolute GOAT //",
    description: "#akashiseijuro #seijuroakashi #akashi #kurokonobasket #knb #edit",
    track: "original sound - ."
  },
  {
    id: "7661532256212634901",
    aspectRatio: 16 / 9,
    stats: { views: 3e6, likes: 644200 },
    author: "nhavanlap",
    title: '✿ Ngày nắng thích hợp để gặp mặt, ngày mưa thích hợp để nhớ nhung 🌧️ "Giữa vạn hoa khoe sắc dưới vầng dương rực rỡ lại có một kẻ dịu dàng trở mình trong những cơn mưa lặng lẽ. Không hứa sẽ vây quanh cậu vào những ngày trời quang mây tạnh, chỉ mong đồng hành cùng cậu băng qua những hôm bầu trời hoá âm u. "',
    description: "[Tumblr - chanhngotlim] Video Xiaohongshu:梦境_分享瓶 #Lập #fourseasons #muahe #dunhien #love",
    track: "âm thanh gốc - Lập",
    language: "vi"
  }
].map((r) => ({
  ...r,
  src: `shorts/${r.id}.mp4`,
  cover: `shorts/${r.id}-track.jpg`,
  portrait: `shorts/${r.id}-avatar.jpg`,
  thumbnail: `shorts/${r.id}-thumb.jpg`
})), L1 = gl.findIndex(
  (r) => r.id === new URLSearchParams(location.search).get("short")
);
function _1(r) {
  return [Math.floor(r / 60), Math.floor(r % 60)].map((i) => String(i).padStart(2, "0")).join(":");
}
function Hy({
  sidebarOpen: r,
  docked: i,
  dock: a,
  restore: o,
  closeDock: c,
  language: d,
  changeLanguage: p,
  openFiles: m,
  recipients: g,
  sendShort: y,
  shareToFeed: x,
  myAvatar: v,
  items: k,
  index: E,
  select: C,
  avatar: b,
  following: T,
  follow: F,
  liked: G,
  like: $,
  saved: V,
  save: _,
  replies: J,
  reply: te,
  reposted: Z,
  repost: X,
  shares: z,
  shared: U,
  tell: H,
  likeComment: ue
}) {
  const se = k[E], O = se.portrait ? /* @__PURE__ */ n.jsx("img", { className: "ed-avatar", src: se.portrait, alt: "" }) : b, [R, W] = A.useState(!1), [I, Y] = A.useState(!1);
  A.useEffect(() => {
    W(!1);
  }, [i]);
  function ne() {
    i && o(), je(!0), mn(!0);
  }
  const S = new Intl.NumberFormat(d, {
    notation: "compact",
    maximumFractionDigits: 1
  }), [L, M] = A.useState(!1), [B, K] = A.useState(null), re = A.useRef(null), oe = A.useRef(), de = B?.getAttribute("aria-label") === "Send to friends";
  function ce() {
    window.clearTimeout(oe.current);
  }
  function ge() {
    ce(), oe.current = window.setTimeout(() => {
      re.current?.contains(document.activeElement) || K(null);
    }, 200);
  }
  function Ie(le) {
    return {
      "aria-label": le,
      "aria-expanded": B?.getAttribute("aria-label") === le,
      onPointerEnter: (ke) => {
        ke.pointerType !== "mouse" || se.file || (ce(), K(ke.currentTarget));
      },
      onPointerLeave: (ke) => {
        ke.pointerType === "mouse" && ge();
      },
      onClick: (ke) => {
        if (se.file) {
          Hs(se.file);
          return;
        }
        if (ce(), B === ke.currentTarget && ke.nativeEvent.pointerType === "touch") {
          K(null);
          return;
        }
        K(ke.currentTarget), ke.detail === 0 && requestAnimationFrame(
          () => re.current?.querySelector("a,button")?.focus()
        );
      }
    };
  }
  function Re() {
    Ve.current?.close(), mn(!1), a();
  }
  const xe = d === "ru", [Fe, je] = A.useState(!1), [Ee, Ce] = A.useState({}), Ne = A.useRef(null), ze = A.useRef(null), [Ze, Xe] = A.useState(!1), Ue = A.useRef(null), De = new URL(location.href);
  De.searchParams.set("short", se.id);
  const tt = new Intl.DisplayNames([d], { type: "language" }), [et, Je] = A.useState({});
  function st(le, ke, ht) {
    const Ft = JSON.stringify([d, se.id, le]);
    return /* @__PURE__ */ n.jsx(
      Py,
      {
        text: le,
        description: ht,
        source: ke,
        language: d,
        result: et[Ft] ?? "",
        set: (mt) => Je((vn) => ({ ...vn, [Ft]: mt }))
      },
      Ft
    );
  }
  const $t = A.useRef(null), Et = A.useRef(null), Ve = A.useRef(null), [at, xt] = A.useState({ width: 0, height: 0 }), [wt, rt] = A.useState(!0), [rs, ar] = A.useState(1), [jr, tn] = A.useState(!1), [br, qn] = A.useState("Loading…"), [Rn, cr] = A.useState(0), [$n, ss] = A.useState(0), [nn, mn] = A.useState(!1), [gn, Us] = A.useState(1), os = (i || r) && nn && !Fe, Kt = nn && !os, ur = A.useRef(0), Wn = A.useRef(0);
  A.useLayoutEffect(() => {
    const le = re.current;
    if (!B || !le) return;
    function ke() {
      K(null);
    }
    const ht = (bt) => {
      !B.contains(bt.target) && !le.contains(bt.target) && ke();
    }, Ft = (bt) => {
      bt.key === "Escape" && (bt.preventDefault(), bt.stopPropagation(), ke(), B.focus({ preventScroll: !0 }));
    }, mt = () => {
      const bt = B.getBoundingClientRect();
      if (!bt.width) {
        ke();
        return;
      }
      const is = bt.left + bt.width / 2, rn = Math.max(
        8,
        Math.min(
          innerWidth - le.offsetWidth - 8,
          is - le.offsetWidth + 28
        )
      ), We = innerHeight - bt.bottom - 16, Zn = bt.top - 16, Sr = We < le.scrollHeight && Zn > We;
      le.dataset.up = String(Sr), le.style.setProperty(
        "--point",
        Math.max(14, Math.min(le.offsetWidth - 14, is - rn)) + "px"
      ), le.style.setProperty("--room", Math.max(90, Sr ? Zn : We) + "px"), le.style.left = rn + "px", le.style.top = (Sr ? bt.top - 8 - le.offsetHeight : bt.bottom + 8) + "px";
    };
    mt();
    const vn = new ResizeObserver(mt);
    return vn.observe(B), vn.observe(le), window.addEventListener("resize", mt), document.addEventListener("pointerdown", ht, !0), document.addEventListener("focusin", ht), document.addEventListener("keydown", Ft, !0), () => {
      ce(), vn.disconnect(), window.removeEventListener("resize", mt), document.removeEventListener("pointerdown", ht, !0), document.removeEventListener("focusin", ht), document.removeEventListener("keydown", Ft, !0);
    };
  }, [B]), A.useLayoutEffect(() => {
    K(null);
  }, [se.id, nn, i, R]);
  function An(le) {
    je(!1), Y(!1), C((E + le + k.length) % k.length);
  }
  async function yn(le) {
    try {
      await le.play();
    } catch (ke) {
      if (ke instanceof DOMException && ke.name === "AbortError" || !le.isConnected || le.error) return;
      if (!le.muted)
        return le.muted = !0, rt(!0), yn(le);
      tn(!0), qn("");
    }
  }
  A.useEffect(() => {
    if (!Ze) return;
    const le = setTimeout(() => Xe(!1), 3e3);
    return () => clearTimeout(le);
  }, [Ze]);
  function zn() {
    const le = Et.current;
    le.paused ? yn(le) : le.pause();
  }
  A.useLayoutEffect(() => {
    const le = Et.current, ke = $t.current;
    function ht() {
      const mt = le.videoWidth && le.videoHeight ? le.videoWidth / le.videoHeight : se.aspectRatio;
      if (!mt) return;
      ke.parentElement.style.setProperty("--video-ratio", String(mt));
      const vn = ke.parentElement.clientWidth, bt = ke.parentElement.dataset, is = vn < 520 || bt.simpleComments === "true" && vn < 760, rn = mt > 1 && bt.expanded !== "true" ? 1680 : ke.clientWidth, We = bt.docked !== "true" && !(ke.parentElement.dataset.expanded === "true" && vn < 760) && is && Math.min(ke.clientWidth / mt, ke.clientHeight) < 430, Zn = Math.min(
        rn,
        ke.clientWidth,
        Math.max(1, ke.clientHeight - (We ? 64 : 0)) * mt
      );
      xt({ width: Zn, height: Zn / mt });
    }
    const Ft = new ResizeObserver(ht);
    return Ft.observe(ke), le.addEventListener("loadedmetadata", ht), le.addEventListener("resize", ht), ht(), !le.videoWidth && !se.aspectRatio && xt({ width: 0, height: 0 }), cr(0), ss(0), tn(!1), qn("Loading…"), le.volume = rs, le.muted = wt, le.playbackRate = gn, yn(le), () => {
      Ft.disconnect(), le.removeEventListener("loadedmetadata", ht), le.removeEventListener("resize", ht), le.pause();
    };
  }, [se.src]), A.useEffect(() => {
    function le(ke) {
      if (i && !$t.current?.parentElement?.contains(ke.target) || ke.altKey || ke.ctrlKey || ke.metaKey || ke.defaultPrevented || document.querySelector("dialog[open]") || ke.target instanceof HTMLElement && ke.target.closest("input,textarea,select,[contenteditable=true]"))
        return;
      const ht = Et.current;
      switch (ke.code) {
        case "Space":
          if (ke.target instanceof HTMLElement && ke.target.closest("button"))
            return;
          zn();
          break;
        case "KeyK":
          zn();
          break;
        case "KeyM":
          rt(!wt);
          break;
        case "ArrowUp":
          An(-1);
          break;
        case "ArrowDown":
          An(1);
          break;
        case "ArrowLeft":
        case "ArrowRight":
          ht.readyState && (ht.currentTime += ke.code === "ArrowLeft" ? -5 : 5);
          break;
        default:
          return;
      }
      ke.preventDefault();
    }
    return document.addEventListener("keydown", le), () => document.removeEventListener("keydown", le);
  }, [E, wt, k, i]);
  function Vn(le) {
    if (le) {
      je(!1), mn(!nn);
      return;
    }
    K(null), Ve.current?.showModal();
  }
  A.useEffect(() => {
    if (!nn) return;
    Ne.current === document.activeElement && ze.current?.focus({ preventScroll: !0 });
    function le(ke) {
      ke.key === "Escape" && !document.querySelector("dialog[open]") && (ke.preventDefault(), mn(!1));
    }
    return document.addEventListener("keydown", le), () => {
      document.removeEventListener("keydown", le), Ne.current?.focus({ preventScroll: !0 });
    };
  }, [nn]), A.useEffect(() => {
    Ue.current?.querySelector(".es-thread")?.scrollTo(0, 0);
  }, [se.id, Fe]);
  async function dr() {
    try {
      await navigator.clipboard.writeText(De.href), U(), Ve.current?.close(), H(xe ? "Ссылка скопирована" : "Link copied");
    } catch {
      H(xe ? "Нет доступа к буферу обмена" : "Clipboard unavailable");
    }
  }
  async function Hs(le) {
    try {
      const ke = [le];
      if (navigator.canShare?.({ files: ke }))
        await navigator.share({ files: ke }), U();
      else {
        const ht = document.createElement("a");
        ht.href = se.src, ht.download = le.name, ht.click(), H("File downloaded. Attach it to your message.");
      }
    } catch (ke) {
      ke instanceof DOMException && ke.name === "AbortError" || H("Sharing unavailable");
    }
  }
  const fr = se.author && /* @__PURE__ */ n.jsx(
    "button",
    {
      className: "ed-primary es-subscribe",
      "aria-pressed": T,
      onClick: F,
      children: T ? xe ? "Вы подписаны" : "Following" : xe ? "Подписаться" : "Follow"
    }
  ), Fr = /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    Uy.map(([le, ke]) => /* @__PURE__ */ n.jsxs(
      "a",
      {
        href: ke + encodeURIComponent(De.href) + (le === "Pinterest" && se.thumbnail ? "&media=" + encodeURIComponent(
          new URL(se.thumbnail, location.href).href
        ) : ""),
        target: "_blank",
        rel: "noopener noreferrer",
        children: [
          /* @__PURE__ */ n.jsx(
            "img",
            {
              width: 24,
              height: 24,
              src: "shorts/social/" + le.toLowerCase() + ".svg",
              alt: ""
            }
          ),
          !L && (xe ? "Поделиться в " : "Share on "),
          le
        ]
      },
      le
    )),
    /* @__PURE__ */ n.jsxs("a", { href: "mailto:?body=" + encodeURIComponent(De.href), children: [
      /* @__PURE__ */ n.jsx(q0, { size: 24 }),
      L ? "Email" : xe ? "Поделиться в Email" : "Share via Email"
    ] }),
    /* @__PURE__ */ n.jsxs("button", { "aria-label": "Feed", onClick: x, children: [
      /* @__PURE__ */ n.jsx(Ud, { size: 24 }),
      "Feed"
    ] })
  ] }), xn = /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx("div", { className: "es-description", children: st(
      se.title,
      se.file ? void 0 : se.language ?? "en",
      se.description ?? ""
    ) }),
    se.track && /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsx(y0, { size: 14 }),
      " ",
      se.track
    ] })
  ] });
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: "ed-shorts",
      "data-docked": i,
      "data-folded": i && R,
      "data-controls": Ze || jr,
      "data-expanded": Kt,
      "data-simple-comments": os,
      "aria-label": "Shorts",
      onWheel: (le) => {
        if (le.target.closest(
          ".es-panel,.es-caption[data-open=true]"
        ))
          return;
        const ke = le.target.closest(".es-actions");
        if (ke && ke.scrollHeight > ke.clientHeight || le.ctrlKey || Ve.current?.open || Math.abs(le.deltaY) < 12)
          return;
        const ht = performance.now();
        (!Wn.current || ht - Wn.current > 350) && An(Math.sign(le.deltaY)), Wn.current = ht;
      },
      onTouchStart: (le) => {
        ur.current = le.target.closest(
          "input,dialog,.es-panel,.es-caption"
        ) ? 0 : le.touches[0].clientY;
      },
      onTouchEnd: (le) => {
        const ke = ur.current - le.changedTouches[0].clientY;
        !Ve.current?.open && ur.current && Math.abs(ke) > 58 && An(Math.sign(ke));
      },
      children: [
        i && /* @__PURE__ */ n.jsxs("div", { className: "es-dock-bar", children: [
          /* @__PURE__ */ n.jsx(
            "button",
            {
              "aria-label": R ? "Show Shorts" : "Hide Shorts",
              onClick: () => W(!R),
              children: /* @__PURE__ */ n.jsx(Ia, { size: 19 })
            }
          ),
          /* @__PURE__ */ n.jsx("button", { "aria-label": "Video options", onClick: () => Vn(!1), children: /* @__PURE__ */ n.jsx(pl, {}) }),
          /* @__PURE__ */ n.jsx("button", { "aria-label": "Restore Shorts", onClick: o, children: /* @__PURE__ */ n.jsx(uy, { size: 17 }) }),
          /* @__PURE__ */ n.jsx("button", { "aria-label": "Close Shorts", onClick: c, children: /* @__PURE__ */ n.jsx(_t, { size: 19 }) })
        ] }),
        /* @__PURE__ */ n.jsx("div", { className: "es-area", ref: $t, children: /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "es-group",
            "data-ready": !!at.width,
            "data-low": at.width > 0 && at.height < 430,
            "data-small": at.height < 400,
            children: [
              /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "es-player",
                  "data-controls": Ze || jr,
                  onPointerDown: (le) => {
                    le.pointerType !== "mouse" && Xe(!0);
                  },
                  style: at.width ? at : void 0,
                  children: [
                    /* @__PURE__ */ n.jsx(
                      "video",
                      {
                        ref: Et,
                        src: se.src,
                        playsInline: !0,
                        loop: !0,
                        muted: wt,
                        "aria-label": se.title,
                        onDurationChange: (le) => ss(
                          Number.isFinite(le.currentTarget.duration) ? le.currentTarget.duration : 0
                        ),
                        onTimeUpdate: (le) => cr(le.currentTarget.currentTime),
                        onPlaying: () => {
                          tn(!1), qn("");
                        },
                        onPause: () => tn(!0),
                        onWaiting: () => qn("Loading…"),
                        onCanPlay: () => qn(""),
                        onError: () => {
                          xt({ width: 0, height: 0 }), qn("Video unavailable");
                        }
                      },
                      se.src
                    ),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        className: "es-toggle",
                        "aria-label": jr ? "Play" : "Pause",
                        onClick: zn,
                        children: br ? /* @__PURE__ */ n.jsx("span", { role: "status", children: br }) : jr ? /* @__PURE__ */ n.jsx(gi, { size: 40, fill: "currentColor" }) : null
                      }
                    ),
                    i ? /* @__PURE__ */ n.jsxs("div", { className: "es-dock-controls", children: [
                      /* @__PURE__ */ n.jsx("button", { "aria-label": wt ? "Unmute" : "Mute", onClick: () => rt(!wt), children: wt ? /* @__PURE__ */ n.jsx(ic, {}) : /* @__PURE__ */ n.jsx(Qu, {}) }),
                      /* @__PURE__ */ n.jsx(
                        "input",
                        {
                          type: "range",
                          "aria-label": "Volume",
                          min: 0,
                          max: 1,
                          step: 0.01,
                          value: wt ? 0 : rs,
                          onChange: (le) => {
                            const ke = Number(le.target.value);
                            rt(ke === 0), ke > 0 && (ar(ke), Et.current.volume = ke);
                          }
                        }
                      ),
                      /* @__PURE__ */ n.jsx("button", { "aria-label": "Like", "aria-pressed": G, onClick: $, children: /* @__PURE__ */ n.jsx(Hn, { fill: G ? "currentColor" : "none" }) })
                    ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "es-top", children: [
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            "aria-label": wt ? "Unmute" : "Mute",
                            onClick: () => rt(!wt),
                            children: wt ? /* @__PURE__ */ n.jsx(ic, {}) : /* @__PURE__ */ n.jsx(Qu, {})
                          }
                        ),
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            className: "es-pin",
                            "aria-label": "Open in background",
                            title: xe ? "Открыть в фоне" : "Open in background",
                            onClick: Re,
                            children: /* @__PURE__ */ n.jsx(Ia, { size: 19 })
                          }
                        ),
                        /* @__PURE__ */ n.jsx("button", { "aria-label": "Video options", onClick: () => Vn(!1), children: /* @__PURE__ */ n.jsx(pl, {}) })
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "es-info", children: [
                        se.author && /* @__PURE__ */ n.jsxs("div", { className: "es-byline", children: [
                          /* @__PURE__ */ n.jsxs("b", { children: [
                            "@",
                            se.author,
                            " ",
                            se.verified && /* @__PURE__ */ n.jsx(To, { size: 16 })
                          ] }),
                          !Kt && fr
                        ] }),
                        xn
                      ] })
                    ] }),
                    /* @__PURE__ */ n.jsxs("div", { className: "es-timeline", children: [
                      /* @__PURE__ */ n.jsx(
                        "input",
                        {
                          className: "es-progress",
                          style: {
                            backgroundImage: `linear-gradient(to right,#afa5ff ${$n ? Rn / $n * 100 : 0}%,#ffffff40 0)`
                          },
                          type: "range",
                          min: 0,
                          max: $n,
                          step: 0.01,
                          value: Math.min(Rn, $n),
                          "aria-label": "Seek",
                          onChange: (le) => Et.current.currentTime = Number(le.target.value)
                        }
                      ),
                      /* @__PURE__ */ n.jsxs("span", { children: [
                        _1(Rn),
                        " / ",
                        _1($n)
                      ] })
                    ] })
                  ]
                }
              ),
              Kt && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    className: "es-exit",
                    "aria-label": "Close comments",
                    ref: ze,
                    onClick: () => mn(!1),
                    children: /* @__PURE__ */ n.jsx(_t, {})
                  }
                ),
                /* @__PURE__ */ n.jsxs("div", { className: "es-stage-controls", children: [
                  /* @__PURE__ */ n.jsx("button", { "aria-label": "Video options", onClick: () => Vn(!1), children: /* @__PURE__ */ n.jsx(pl, {}) }),
                  /* @__PURE__ */ n.jsxs("div", { className: "es-sound", children: [
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        "aria-label": "Open in background",
                        title: xe ? "Открыть в фоне" : "Open in background",
                        onClick: Re,
                        children: /* @__PURE__ */ n.jsx(Ia, { size: 19 })
                      }
                    ),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        "aria-label": wt ? "Unmute" : "Mute",
                        onClick: () => rt(!wt),
                        children: wt ? /* @__PURE__ */ n.jsx(ic, {}) : /* @__PURE__ */ n.jsx(Qu, {})
                      }
                    )
                  ] })
                ] })
              ] }),
              !i && /* @__PURE__ */ n.jsxs("aside", { className: "es-actions", children: [
                se.author && /* @__PURE__ */ n.jsxs("div", { className: "es-profile", children: [
                  /* @__PURE__ */ n.jsx("button", { "aria-label": "@" + se.author, onClick: ne, children: O }),
                  /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      className: "es-follow",
                      "aria-label": (T ? "Unfollow " : "Follow ") + se.author,
                      "aria-pressed": T,
                      onClick: () => {
                        F(), Y(!0);
                      },
                      onAnimationEnd: () => Y(!1),
                      "data-pop": I,
                      children: T ? /* @__PURE__ */ n.jsx(kl, {}) : /* @__PURE__ */ n.jsx(yi, {})
                    }
                  )
                ] }),
                /* @__PURE__ */ n.jsxs("button", { "aria-label": "Like", "aria-pressed": G, onClick: $, children: [
                  /* @__PURE__ */ n.jsx(Hn, { fill: G ? "currentColor" : "none" }),
                  Number(G)
                ] }),
                /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    ref: Ne,
                    "aria-label": "Comments",
                    "aria-expanded": nn,
                    onClick: () => Vn(!0),
                    children: [
                      /* @__PURE__ */ n.jsx(Lo, {}),
                      J.length
                    ]
                  }
                ),
                /* @__PURE__ */ n.jsxs("button", { "aria-label": "Save", "aria-pressed": V, onClick: _, children: [
                  /* @__PURE__ */ n.jsx(Mo, { fill: V ? "currentColor" : "none" }),
                  Number(V)
                ] }),
                /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    "aria-label": "Share",
                    "aria-haspopup": "dialog",
                    onClick: () => se.file ? void Hs(se.file) : M(!0),
                    children: [
                      /* @__PURE__ */ n.jsx(wi, {}),
                      z
                    ]
                  }
                ),
                se.cover && /* @__PURE__ */ n.jsx("img", { className: "ed-avatar", src: se.cover, alt: se.track })
              ] })
            ]
          }
        ) }),
        !Kt && /* @__PURE__ */ n.jsx("div", { className: "es-arrows", children: /* @__PURE__ */ n.jsx(R1, { move: An }) }),
        Kt && /* @__PURE__ */ n.jsx("div", { className: "es-stage-arrows", children: /* @__PURE__ */ n.jsx(R1, { move: An }) }),
        nn && /* @__PURE__ */ n.jsxs("aside", { className: "es-panel", "aria-label": "Comments", children: [
          os ? /* @__PURE__ */ n.jsxs("div", { className: "es-simple-heading ed-row", children: [
            /* @__PURE__ */ n.jsxs("b", { children: [
              xe ? "Комментарии" : "Comments",
              " (",
              J.length,
              ")"
            ] }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                ref: ze,
                "aria-label": "Close comments",
                onClick: () => mn(!1),
                children: /* @__PURE__ */ n.jsx(_t, { size: 18 })
              }
            )
          ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
            /* @__PURE__ */ n.jsxs("div", { className: "es-author", children: [
              /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                /* @__PURE__ */ n.jsx("button", { "aria-label": "@" + se.author, onClick: ne, children: O }),
                /* @__PURE__ */ n.jsxs("b", { className: "ed-grow", children: [
                  se.author ? "@" + se.author : se.title,
                  " ",
                  se.verified && /* @__PURE__ */ n.jsx(To, { size: 15 })
                ] }),
                fr
              ] }),
              xn
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "es-networks", children: [
              /* @__PURE__ */ n.jsxs("button", { "aria-label": "Like", "aria-pressed": G, onClick: $, children: [
                /* @__PURE__ */ n.jsx(Hn, { size: 17, fill: G ? "currentColor" : "none" }),
                Number(G)
              ] }),
              /* @__PURE__ */ n.jsxs(
                "button",
                {
                  "aria-label": "Comments",
                  "aria-pressed": !Fe,
                  onClick: () => {
                    je(!1), requestAnimationFrame(
                      () => Ue.current?.querySelector("input")?.focus()
                    );
                  },
                  children: [
                    /* @__PURE__ */ n.jsx(Lo, { size: 17 }),
                    J.length
                  ]
                }
              ),
              /* @__PURE__ */ n.jsxs("button", { "aria-label": "Save", "aria-pressed": V, onClick: _, children: [
                /* @__PURE__ */ n.jsx(Mo, { size: 17, fill: V ? "currentColor" : "none" }),
                Number(V)
              ] }),
              /* @__PURE__ */ n.jsx("span", { className: "ed-grow" }),
              !se.file && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    "aria-label": "Repost",
                    title: xe ? "Репост" : "Repost",
                    "aria-pressed": Z,
                    onClick: X,
                    children: /* @__PURE__ */ n.jsx(Co, { size: 18 })
                  }
                ),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    "aria-label": "Copy link",
                    title: xe ? "Скопировать ссылку" : "Copy link",
                    onClick: dr,
                    children: /* @__PURE__ */ n.jsx(sc, { size: 18 })
                  }
                ),
                /* @__PURE__ */ n.jsx("button", { ...Ie("Send to friends"), children: /* @__PURE__ */ n.jsx(sm, { size: 17 }) })
              ] }),
              /* @__PURE__ */ n.jsx("button", { ...Ie("Share"), children: /* @__PURE__ */ n.jsx(wi, { size: 18 }) })
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "es-tabs", children: [
              /* @__PURE__ */ n.jsxs(
                "button",
                {
                  "aria-pressed": !Fe,
                  onClick: () => je(!1),
                  children: [
                    xe ? "Комментарии" : "Comments",
                    " (",
                    J.length,
                    ")"
                  ]
                }
              ),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  "aria-pressed": Fe,
                  onClick: () => je(!0),
                  children: xe ? "Видео автора" : "Creator videos"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ n.jsx("div", { className: "es-thread-host", ref: Ue, children: Fe ? /* @__PURE__ */ n.jsx("div", { className: "es-thread", "data-gallery": "true", children: k.map(
            (le, ke) => le.author === se.author && /* @__PURE__ */ n.jsxs(
              "button",
              {
                className: "es-preview",
                title: le.title,
                "aria-pressed": E === ke,
                onClick: () => {
                  C(ke), je(!1), mn(!1);
                },
                children: [
                  le.thumbnail ? /* @__PURE__ */ n.jsx("img", { src: le.thumbnail, alt: "" }) : /* @__PURE__ */ n.jsx(
                    "video",
                    {
                      muted: !0,
                      playsInline: !0,
                      preload: "metadata",
                      src: le.src + "#t=0.1"
                    }
                  ),
                  /* @__PURE__ */ n.jsxs(
                    "span",
                    {
                      className: "es-stats",
                      title: le.stats ? "TikTok · " + le.stats.views + " / " + le.stats.likes : le.title,
                      children: [
                        /* @__PURE__ */ n.jsxs("span", { "aria-label": xe ? "Просмотры" : "Views", children: [
                          /* @__PURE__ */ n.jsx(wr, { size: 14 }),
                          le.stats ? S.format(le.stats.views) : "—"
                        ] }),
                        /* @__PURE__ */ n.jsxs("span", { "aria-label": xe ? "Лайки" : "Likes", children: [
                          /* @__PURE__ */ n.jsx(Hn, { size: 14 }),
                          le.stats ? S.format(le.stats.likes) : "—"
                        ] })
                      ]
                    }
                  )
                ]
              },
              le.id
            )
          ) }) : /* @__PURE__ */ n.jsx(
            Ry,
            {
              videoId: se.id,
              language: d,
              comments: J,
              avatar: v,
              translate: st,
              draft: Ee[se.id] ?? { text: "" },
              write: (le) => Ce((ke) => ({ ...ke, [se.id]: le })),
              submit: te,
              like: ue
            },
            se.id
          ) })
        ] }),
        L && /* @__PURE__ */ n.jsxs(qy, { ru: xe, recipients: g, send: y, close: () => M(!1), children: [
          /* @__PURE__ */ n.jsxs("button", { onClick: dr, "aria-label": "Copy link", children: [
            /* @__PURE__ */ n.jsx(sc, {}),
            xe ? "Ссылка" : "Copy link"
          ] }),
          Fr
        ] }),
        B && ji.createPortal(
          /* @__PURE__ */ n.jsx(
            "div",
            {
              className: "es-share-popup",
              ref: re,
              "data-share-popup": "",
              onPointerEnter: ce,
              onPointerLeave: ge,
              onClick: () => K(null),
              onWheel: (le) => le.stopPropagation(),
              onTouchStart: (le) => le.stopPropagation(),
              onTouchEnd: (le) => le.stopPropagation(),
              children: /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "es-services",
                  role: "group",
                  "aria-label": de ? "Send to friends" : "Share",
                  children: Fr
                }
              )
            }
          ),
          B.closest(".ed") ?? document.body
        ),
        /* @__PURE__ */ n.jsx(
          "dialog",
          {
            className: "ed-box",
            onClick: (le) => {
              if (le.target !== le.currentTarget) return;
              const ke = le.currentTarget.getBoundingClientRect();
              (le.clientX < ke.left || le.clientX > ke.right || le.clientY < ke.top || le.clientY > ke.bottom) && le.currentTarget.close();
            },
            "aria-label": "Video options",
            ref: Ve,
            children: /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
              /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                /* @__PURE__ */ n.jsx("b", { children: xe ? "Настройки видео" : "Video options" }),
                /* @__PURE__ */ n.jsx("button", { "aria-label": "Close", onClick: () => Ve.current?.close(), children: /* @__PURE__ */ n.jsx(_t, {}) })
              ] }),
              !se.file && !nn && /* @__PURE__ */ n.jsxs("button", { "aria-label": "Copy link", onClick: dr, children: [
                /* @__PURE__ */ n.jsx(sc, { size: 18 }),
                xe ? "Скопировать ссылку" : "Copy link"
              ] }),
              !i && /* @__PURE__ */ n.jsxs("button", { onClick: Re, children: [
                /* @__PURE__ */ n.jsx(Ia, { size: 18 }),
                xe ? "Открыть в фоне" : "Open in background"
              ] }),
              /* @__PURE__ */ n.jsxs("label", { className: "ed-row", children: [
                xe ? "Язык Shorts" : "Shorts language",
                /* @__PURE__ */ n.jsx(
                  "select",
                  {
                    "aria-label": "Shorts language",
                    value: d,
                    onChange: (le) => p(le.target.value),
                    children: Array.from(/* @__PURE__ */ new Set([...Ay, d])).map((le) => /* @__PURE__ */ n.jsx("option", { value: le, children: tt.of(le) }, le))
                  }
                )
              ] }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  className: "ed-primary",
                  onClick: () => {
                    Ve.current?.close(), m();
                  },
                  children: xe ? "Открыть видео" : "Open videos"
                }
              ),
              /* @__PURE__ */ n.jsxs("label", { children: [
                xe ? "Скорость воспроизведения" : "Playback speed",
                " ",
                /* @__PURE__ */ n.jsx(
                  "select",
                  {
                    value: gn,
                    onChange: (le) => {
                      const ke = Number(le.target.value);
                      Et.current.playbackRate = ke, Us(ke);
                    },
                    children: [0.5, 1, 1.5, 2].map((le) => /* @__PURE__ */ n.jsxs("option", { value: le, children: [
                      le,
                      "×"
                    ] }, le))
                  }
                )
              ] }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  onClick: () => {
                    Ve.current?.close(), Et.current.load(), yn(Et.current);
                  },
                  children: xe ? "Перезагрузить видео" : "Reload video"
                }
              ),
              k.map((le, ke) => /* @__PURE__ */ n.jsxs(
                "button",
                {
                  "aria-pressed": E === ke,
                  onClick: () => {
                    Ve.current?.close(), C(ke);
                  },
                  children: [
                    le.title.slice(0, 55),
                    le.title.length > 55 ? "…" : ""
                  ]
                },
                le.id
              ))
            ] })
          }
        )
      ]
    }
  );
}
function R1({ move: r }) {
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx("button", { "aria-label": "Previous video", onClick: () => r(-1), children: /* @__PURE__ */ n.jsx(r0, {}) }),
    /* @__PURE__ */ n.jsx("button", { "aria-label": "Next video", onClick: () => r(1), children: /* @__PURE__ */ n.jsx(e0, {}) })
  ] });
}
function qy({ ru: r, recipients: i, send: a, close: o, children: c }) {
  const d = A.useRef(null), p = A.useRef(null), [m, g] = A.useState(null), [y, x] = A.useState([]), [v, k] = A.useState([]), [E, C] = A.useState(""), [b, T] = A.useState(), [F, G] = A.useState(""), [$, V] = A.useState(!1), [_, J] = A.useState(!1), te = A.useRef(null), Z = A.useRef(null), X = Em(E), z = m !== null, U = z ? r ? "Отправить друзьям" : "Send to friends" : r ? "Поделиться" : "Share", H = m?.trim().replace(/^@/, "").toLowerCase(), ue = z ? i.filter(({ name: W, handle: I }) => !H || W.toLowerCase().includes(H) || I.includes(H)) : [...i].sort((W, I) => Number(v.includes(I.name)) - Number(v.includes(W.name))).slice(0, Math.max(4, v.length));
  function se(W) {
    const I = te.current;
    I.accept = Cm(W), I.click();
  }
  async function O() {
    if (!($ || X > Os || !y.length)) {
      V(!0);
      try {
        const W = b ? crypto.randomUUID() : void 0;
        W && await Hd(W, b), a(y, E.trim(), W), o();
      } catch {
        G(r ? "Не удалось сохранить сообщение" : "Could not save message"), V(!1);
      }
    }
  }
  A.useLayoutEffect(() => {
    const W = d.current;
    return W.showModal(), () => W.close();
  }, []);
  function R() {
    k(y), g(null), requestAnimationFrame(() => p.current?.focus());
  }
  return /* @__PURE__ */ n.jsxs(
    "dialog",
    {
      ref: d,
      className: "es-send",
      "aria-label": U,
      onCancel: (W) => {
        W.preventDefault(), $ || (z ? R() : o());
      },
      onWheel: (W) => W.stopPropagation(),
      onTouchStart: (W) => W.stopPropagation(),
      onTouchEnd: (W) => W.stopPropagation(),
      onClick: (W) => {
        if ($ || W.target !== W.currentTarget) return;
        const I = W.currentTarget.getBoundingClientRect();
        (W.clientX < I.left || W.clientX > I.right || W.clientY < I.top || W.clientY > I.bottom) && o();
      },
      children: [
        /* @__PURE__ */ n.jsxs("header", { children: [
          z && /* @__PURE__ */ n.jsx("button", { "aria-label": "Back", onClick: R, children: /* @__PURE__ */ n.jsx(Dp, {}) }),
          /* @__PURE__ */ n.jsx("strong", { children: U }),
          /* @__PURE__ */ n.jsx("button", { "aria-label": "Close", disabled: $, onClick: o, children: /* @__PURE__ */ n.jsx(_t, {}) })
        ] }),
        z && /* @__PURE__ */ n.jsxs("label", { className: "ed-input", children: [
          /* @__PURE__ */ n.jsx(ns, {}),
          /* @__PURE__ */ n.jsx(
            "input",
            {
              autoFocus: !0,
              type: "search",
              value: m,
              onChange: (W) => g(W.target.value),
              placeholder: r ? "Поиск" : "Search"
            }
          )
        ] }),
        z && !H && /* @__PURE__ */ n.jsx("b", { className: "es-recent", children: r ? "Недавние" : "Recent" }),
        /* @__PURE__ */ n.jsxs("div", { className: z ? "es-results" : "es-choices es-people", children: [
          !z && /* @__PURE__ */ n.jsxs("button", { ref: p, "aria-label": "Search", onClick: () => g(""), children: [
            /* @__PURE__ */ n.jsx("span", { className: "ed-avatar", children: /* @__PURE__ */ n.jsx(ns, {}) }),
            r ? "Поиск" : "Search"
          ] }),
          ue.map(({ name: W, avatar: I, handle: Y }) => {
            const ne = y.includes(W);
            return /* @__PURE__ */ n.jsxs(
              "button",
              {
                title: W,
                "aria-label": W,
                "aria-pressed": ne,
                onClick: () => x(ne ? y.filter((S) => S !== W) : [...y, W]),
                children: [
                  /* @__PURE__ */ n.jsxs("span", { className: "es-face", children: [
                    I,
                    !z && ne && /* @__PURE__ */ n.jsx("i", { children: /* @__PURE__ */ n.jsx(kl, {}) })
                  ] }),
                  /* @__PURE__ */ n.jsxs("span", { children: [
                    W,
                    z && /* @__PURE__ */ n.jsxs("small", { children: [
                      "@",
                      Y
                    ] })
                  ] }),
                  z && /* @__PURE__ */ n.jsx("i", { className: "es-check", children: ne && /* @__PURE__ */ n.jsx(kl, {}) })
                ]
              },
              W
            );
          }),
          !ue.length && /* @__PURE__ */ n.jsx("small", { children: r ? "Никого не найдено" : "No results" })
        ] }),
        !z && !y.length && /* @__PURE__ */ n.jsx("div", { className: "es-services es-choices", onClick: (W) => {
          W.target.closest("a,button") && o();
        }, children: c }),
        !!y.length && /* @__PURE__ */ n.jsxs("div", { className: "es-note", children: [
          /* @__PURE__ */ n.jsx(
            "textarea",
            {
              ref: Z,
              rows: 2,
              "aria-label": "Message",
              placeholder: r ? "Написать сообщение…" : "Write a message…",
              value: E,
              onChange: (W) => C(W.target.value)
            }
          ),
          /* @__PURE__ */ n.jsx("input", { hidden: !0, ref: te, type: "file", onChange: (W) => {
            const I = W.target.files?.[0];
            if (W.target.value = "", !!I) {
              if (!Nm(I, W.target.accept)) {
                G(r ? "Выберите файл подходящего формата до 15 МБ" : "Choose a supported file up to 15 MB");
                return;
              }
              G(""), T(I);
            }
          } }),
          b && /* @__PURE__ */ n.jsxs("div", { className: "ed-preview", children: [
            /* @__PURE__ */ n.jsx(qd, { file: b }),
            /* @__PURE__ */ n.jsx("button", { "aria-label": "Remove attachment", onClick: () => T(void 0), children: /* @__PURE__ */ n.jsx(_t, {}) })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "ed-tools", children: [
            /* @__PURE__ */ n.jsx("button", { "aria-label": "Image", onClick: () => se(!1), children: /* @__PURE__ */ n.jsx(R0, {}) }),
            /* @__PURE__ */ n.jsx("button", { "aria-label": "GIF", onClick: () => se(!0), children: "GIF" }),
            /* @__PURE__ */ n.jsx("button", { "aria-label": "Emoji", "aria-expanded": _, onClick: () => J(!_), children: /* @__PURE__ */ n.jsx(b0, {}) }),
            /* @__PURE__ */ n.jsxs("small", { "aria-invalid": X > Os, children: [
              X,
              "/",
              Os
            ] })
          ] }),
          _ && /* @__PURE__ */ n.jsx("div", { className: "ed-emoji", children: Tm.map(
            (W) => /* @__PURE__ */ n.jsx("button", { onClick: () => {
              const I = Z.current;
              I.setRangeText(W, I.selectionStart, I.selectionEnd, "end"), C(I.value), I.focus();
            }, children: W }, W)
          ) }),
          F && /* @__PURE__ */ n.jsx("small", { role: "alert", children: F })
        ] }),
        /* @__PURE__ */ n.jsxs("footer", { children: [
          /* @__PURE__ */ n.jsx("small", { children: r ? "Локальные демочаты" : "Local demo chats" }),
          !!y.length && /* @__PURE__ */ n.jsxs("button", { className: "ed-primary", disabled: $ || X > Os, onClick: O, children: [
            /* @__PURE__ */ n.jsx(sm, {}),
            r ? "Отправить" : "Send",
            " (",
            y.length,
            ")"
          ] })
        ] })
      ]
    }
  );
}
const Ld = ["SOL", "BNB", "ETH", "BASE", "TRX", "HYPE", "BTC"], Mm = {
  SOL: /* @__PURE__ */ n.jsx("path", { d: "M10 6h34l-6 8H4zM4 20h34l6 8H10zM10 34h34l-6 8H4z" }),
  ETH: /* @__PURE__ */ n.jsx("path", { d: "M24 1 10 24 24 32 38 24Z M10 27 24 47 38 27 24 35Z" }),
  BNB: /* @__PURE__ */ n.jsx("path", { d: "M24 1 38 15 33 20 24 11 15 20 10 15Z M1 24l6-6 6 6-6 6z M18 24l6-6 6 6-6 6z M35 24l6-6 6 6-6 6z M10 33l5-5 9 9 9-9 5 5-14 14z" }),
  BASE: /* @__PURE__ */ n.jsx("rect", { x: "7", y: "7", width: "34", height: "34", rx: "3" }),
  TRX: /* @__PURE__ */ n.jsx("path", { d: "M4 4 35 10 44 18 19 45Z M4 4 26 21 44 18 M19 45 26 21 35 10", fill: "none", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "3" }),
  HYPE: /* @__PURE__ */ n.jsx("image", { href: "relay-chains/999.webp", x: "5", y: "5", width: "38", height: "38", style: { filter: "brightness(0) invert(1)", opacity: 0.76 } }),
  BTC: /* @__PURE__ */ n.jsx("text", { x: "24", y: "39", textAnchor: "middle", fontSize: "42", fontWeight: "bold", children: "₿" }),
  USDC: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx("path", { d: "M15 5a21 21 0 0 0 0 38 M33 5a21 21 0 0 1 0 38", stroke: "currentColor", strokeWidth: "3", fill: "none" }),
    /* @__PURE__ */ n.jsx("text", { x: "24", y: "35", textAnchor: "middle", fontSize: "31", fontWeight: "bold", children: "$" })
  ] })
};
function $y() {
  const r = A.useRef(null);
  return A.useEffect(() => {
    const i = r.current;
    if (!i) return;
    const a = Array.from(i.querySelectorAll(".exchange-coin"), (v) => ({
      group: v,
      face: v.querySelector("g"),
      logo: v.querySelector("use"),
      edge: v.querySelector("rect")
    })), o = matchMedia("(prefers-reduced-motion: reduce)");
    let c = !1, d = 0, p = 0, m = 0;
    function g(v) {
      m && (p += Math.min(v - m, 64)), m = v;
      const k = Math.floor(p / 3e3), E = Math.max(0, (p % 3e3 - 720) / 2280), C = Math.PI * (1 - Math.cos(E * Math.PI)) / 2, b = Math.cos(C), T = Math.sin(C), F = Ld[(k + +(b < 0)) % Ld.length];
      a.forEach(({ group: G, face: $, logo: V, edge: _ }, J) => {
        const te = J === k % 2 ? -1 : 1;
        G.setAttribute("transform", `translate(${100 + te * 52 * b} ${53 + te * 35 * T})`);
        const Z = 6 * T, X = Math.abs(b), z = 58 * X + Z;
        _.setAttribute("ry", String(1 + 28 * X)), _.setAttribute("y", String(-z / 2)), _.setAttribute("height", String(z)), $.setAttribute("transform", `translate(0 ${-Z / 2}) scale(1 ${X})`);
        const U = Math.max(0, Math.min(1, (X - 0.08) / 0.14));
        $.setAttribute("opacity", String(U * U * (3 - 2 * U)));
        const H = "#exchange-" + (te * b < 0 ? F : "USDC");
        V.getAttribute("href") !== H && V.setAttribute("href", H);
      }), d = requestAnimationFrame(g);
    }
    function y() {
      cancelAnimationFrame(d), m = 0, c && !document.hidden && !o.matches ? d = requestAnimationFrame(g) : o.matches && (p = 0, g(0), cancelAnimationFrame(d));
    }
    const x = new IntersectionObserver(([v]) => {
      c = v.isIntersecting, y();
    });
    return x.observe(i), o.addEventListener("change", y), document.addEventListener("visibilitychange", y), () => {
      x.disconnect(), o.removeEventListener("change", y), document.removeEventListener("visibilitychange", y), cancelAnimationFrame(d);
    };
  }, []), /* @__PURE__ */ n.jsxs("svg", { className: "transfer-art", viewBox: "0 0 200 106", ref: r, "aria-hidden": "true", children: [
    /* @__PURE__ */ n.jsxs("defs", { children: [
      /* @__PURE__ */ n.jsxs("linearGradient", { id: "exchange-metal", x2: ".6", y2: "1", children: [
        /* @__PURE__ */ n.jsx("stop", { stopColor: "#857fff" }),
        /* @__PURE__ */ n.jsx("stop", { offset: "1", stopColor: "#5045ce" })
      ] }),
      Object.entries(Mm).map(([i, a]) => /* @__PURE__ */ n.jsx("symbol", { id: "exchange-" + i, viewBox: "0 0 48 48", children: a }, i))
    ] }),
    /* @__PURE__ */ n.jsx("ellipse", { cx: "100", cy: "53", rx: "52", ry: "35", fill: "none", stroke: "#c1bdff55", strokeDasharray: "2 3" }),
    ["SOL", "USDC"].map((i, a) => /* @__PURE__ */ n.jsxs("g", { className: "exchange-coin", transform: a ? "translate(152 53)" : "translate(48 53)", children: [
      /* @__PURE__ */ n.jsx("rect", { x: "-29", y: "-29", width: "58", height: "58", rx: "29", fill: "#8478ec" }),
      /* @__PURE__ */ n.jsxs("g", { children: [
        /* @__PURE__ */ n.jsx("circle", { r: "27.5", stroke: "#928afa", strokeWidth: "3", fill: "url(#exchange-metal)" }),
        /* @__PURE__ */ n.jsx("use", { href: "#exchange-" + i, x: "-18", y: "-18", width: "36", height: "36", color: "#c3bfff", fill: "currentColor" })
      ] })
    ] }, i))
  ] });
}
function Wy() {
  const r = gl[0], i = A.useRef(null);
  return A.useEffect(() => {
    const a = i.current, o = matchMedia("(prefers-reduced-motion: reduce)");
    let c = !1;
    function d() {
      c && !o.matches && !document.hidden ? a.play().catch(() => {
      }) : a.pause();
    }
    const p = new IntersectionObserver(([m]) => {
      c = m.isIntersecting, d();
    }, { threshold: 0.25 });
    return p.observe(a), o.addEventListener("change", d), document.addEventListener("visibilitychange", d), () => {
      p.disconnect(), o.removeEventListener("change", d), document.removeEventListener("visibilitychange", d);
    };
  }, []), /* @__PURE__ */ n.jsxs("div", { className: "clip-screen", children: [
    /* @__PURE__ */ n.jsx("video", { ref: i, src: r.src, poster: r.thumbnail, muted: !0, loop: !0, playsInline: !0, preload: "none" }),
    /* @__PURE__ */ n.jsxs("div", { className: "clip-tools", children: [
      /* @__PURE__ */ n.jsx(ic, {}),
      /* @__PURE__ */ n.jsx("b", { children: "Shorts" }),
      /* @__PURE__ */ n.jsx(pl, {})
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "clip-rail", children: [
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx("img", { src: r.portrait, alt: "" }),
        /* @__PURE__ */ n.jsx(yi, {})
      ] }),
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx("i", { children: /* @__PURE__ */ n.jsx(Hn, { fill: "currentColor" }) }),
        new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(r.stats?.likes ?? 0)
      ] }),
      /* @__PURE__ */ n.jsx("i", { children: /* @__PURE__ */ n.jsx(Lo, {}) }),
      /* @__PURE__ */ n.jsx("i", { children: /* @__PURE__ */ n.jsx(Mo, {}) }),
      /* @__PURE__ */ n.jsx("i", { children: /* @__PURE__ */ n.jsx(wi, {}) }),
      /* @__PURE__ */ n.jsx("img", { src: r.cover, alt: "" })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "clip-info", children: [
      /* @__PURE__ */ n.jsxs("b", { children: [
        "@",
        r.author,
        " ",
        r.verified && /* @__PURE__ */ n.jsx(To, {})
      ] }),
      /* @__PURE__ */ n.jsx("span", { children: r.title }),
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx(y0, {}),
        r.track
      ] })
    ] })
  ] });
}
function Vy() {
  const [r, i] = A.useState(!1), [a, o] = A.useState(!1), [c, d] = A.useState(!1), [p, m] = A.useState(!1), [g, y] = A.useState(!1), [x, v] = A.useState("");
  async function k() {
    const E = new URL("#eukleia-post", location.href).href;
    try {
      await navigator.clipboard.writeText(E), v("Link copied");
    } catch {
      v("Copy link from address bar"), location.hash = "eukleia-post";
    }
    window.setTimeout(() => v(""), 2200);
  }
  return /* @__PURE__ */ n.jsxs("section", { className: "section wrap", "aria-labelledby": "features-title", children: [
    /* @__PURE__ */ n.jsxs("h2", { id: "features-title", children: [
      "Your feed. Your voice.",
      /* @__PURE__ */ n.jsx("br", {}),
      "Your trades."
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "feature-grid", children: [
      /* @__PURE__ */ n.jsxs("article", { className: "feature-swap", id: "trade-posts", children: [
        /* @__PURE__ */ n.jsx("h3", { children: "Trade from posts" }),
        /* @__PURE__ */ n.jsx("p", { children: "Buy tokens right in your feed." }),
        /* @__PURE__ */ n.jsxs("div", { className: "feature-post", id: "eukleia-post", children: [
          /* @__PURE__ */ n.jsxs("div", { children: [
            /* @__PURE__ */ n.jsx("img", { src: "eukleia-logo.jpg", alt: "" }),
            /* @__PURE__ */ n.jsx("strong", { children: "Eukleia" }),
            /* @__PURE__ */ n.jsx(To, {}),
            /* @__PURE__ */ n.jsx("span", { children: "@eukleia · 2m" }),
            /* @__PURE__ */ n.jsx("button", { type: "button", "aria-label": "Copy post link", onClick: k, children: /* @__PURE__ */ n.jsx(wi, {}) }),
            /* @__PURE__ */ n.jsx("button", { type: "button", "aria-label": "Bookmark post", "aria-pressed": c, onClick: () => d(!c), children: /* @__PURE__ */ n.jsx(Mo, { fill: c ? "currentColor" : "none" }) })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { children: [
            "What’s on your watchlist? We’re following ",
            /* @__PURE__ */ n.jsx("strong", { children: "$SOL" }),
            " this week."
          ] }),
          /* @__PURE__ */ n.jsxs("footer", { children: [
            /* @__PURE__ */ n.jsxs("button", { type: "button", "aria-label": "Comments", "aria-pressed": r, onClick: () => i(!r), children: [
              /* @__PURE__ */ n.jsx(Lo, {}),
              "12"
            ] }),
            /* @__PURE__ */ n.jsxs("button", { type: "button", "aria-label": "Repost demo", "aria-pressed": p, onClick: () => m(!p), children: [
              /* @__PURE__ */ n.jsx(Co, {}),
              p ? 9 : 8
            ] }),
            /* @__PURE__ */ n.jsxs("button", { type: "button", "aria-label": "Like post", "aria-pressed": a, onClick: () => o(!a), children: [
              /* @__PURE__ */ n.jsx(Hn, { fill: a ? "currentColor" : "none" }),
              a ? 85 : 84
            ] }),
            /* @__PURE__ */ n.jsxs("button", { type: "button", "aria-label": "Show exact view count", "aria-pressed": g, onClick: () => y(!g), children: [
              /* @__PURE__ */ n.jsx(wr, {}),
              g ? "1,284" : "1.3K"
            ] }),
            /* @__PURE__ */ n.jsx("span", { className: "post-buy", children: "Buy SOL" })
          ] }),
          /* @__PURE__ */ n.jsx("output", { role: "status", children: x })
        ] })
      ] }),
      /* @__PURE__ */ n.jsxs("article", { className: "feature-coins", id: "transfers", children: [
        /* @__PURE__ */ n.jsx("h3", { children: "Send & receive" }),
        /* @__PURE__ */ n.jsx("p", { children: "Transfer tokens and USDC right inside Eukleia." }),
        /* @__PURE__ */ n.jsx($y, {})
      ] }),
      /* @__PURE__ */ n.jsxs("article", { className: "feature-vault", id: "fund-wallet", children: [
        /* @__PURE__ */ n.jsx("h3", { children: "Fund your wallet" }),
        /* @__PURE__ */ n.jsxs("p", { children: [
          "Swap ",
          /* @__PURE__ */ n.jsx("strong", { children: "any supported token" }),
          " into USDC to fund your account."
        ] }),
        /* @__PURE__ */ n.jsxs("div", { className: "deposit-art", "aria-hidden": "true", children: [
          /* @__PURE__ */ n.jsx("img", { className: "wallet-model", src: "feature-wallet.webp", alt: "" }),
          /* @__PURE__ */ n.jsx("div", { className: "coin-rain", children: Ld.map((E) => /* @__PURE__ */ n.jsx("div", { className: "drop", children: /* @__PURE__ */ n.jsx("svg", { viewBox: "0 0 48 48", fill: "currentColor", children: Mm[E] }) }, E)) })
        ] })
      ] }),
      /* @__PURE__ */ n.jsxs("article", { className: "feature-security", children: [
        /* @__PURE__ */ n.jsx("h3", { children: "Quantum security" }),
        /* @__PURE__ */ n.jsx("p", { children: "Our vault design uses ML-DSA to resist quantum attacks." }),
        /* @__PURE__ */ n.jsxs("div", { className: "vault-target", children: [
          /* @__PURE__ */ n.jsx("img", { src: "target-coverage-matte.webp", alt: "100%" }),
          "Vault trade coverage goal"
        ] })
      ] }),
      /* @__PURE__ */ n.jsxs("article", { className: "feature-access", children: [
        /* @__PURE__ */ n.jsx("h3", { children: "Crypto feed" }),
        /* @__PURE__ */ n.jsx("p", { children: "Your entire crypto world in one place." }),
        /* @__PURE__ */ n.jsx("div", { "aria-hidden": "true", children: /* @__PURE__ */ n.jsx("div", { className: "feed-roll", children: [0, 1].map((E) => /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(xy, {}),
            " Trade"
          ] }),
          /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(hy, {}),
            " Write"
          ] }),
          /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(gi, {}),
            " Watch"
          ] }),
          /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(h0, {}),
            " Explore"
          ] })
        ] }, E)) }) })
      ] }),
      /* @__PURE__ */ n.jsxs("article", { className: "feature-clips", id: "landing-shorts", children: [
        /* @__PURE__ */ n.jsx("h3", { children: "Shorts" }),
        /* @__PURE__ */ n.jsx("p", { children: "Watch clips and follow creators you like." }),
        /* @__PURE__ */ n.jsxs("div", { className: "clip-phone", "aria-hidden": "true", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "phone-status", children: [
            /* @__PURE__ */ n.jsx("time", { dateTime: "09:41", children: "9:41" }),
            /* @__PURE__ */ n.jsx("i", {}),
            /* @__PURE__ */ n.jsxs("svg", { viewBox: "0 0 78 14", fill: "currentColor", children: [
              /* @__PURE__ */ n.jsx("rect", { x: "1", y: "9", width: "3.6", height: "4", rx: "1" }),
              /* @__PURE__ */ n.jsx("rect", { x: "6", y: "6.5", width: "3.6", height: "6.5", rx: "1" }),
              /* @__PURE__ */ n.jsx("rect", { x: "11", y: "4", width: "3.6", height: "9", rx: "1" }),
              /* @__PURE__ */ n.jsx("rect", { x: "16", y: "1", width: "3.6", height: "12", rx: "1" }),
              /* @__PURE__ */ n.jsx("path", { d: "M25 4.5a14 14 0 0 1 18 0L41 6.8a11 11 0 0 0-14 0zM28.2 8.2a9 9 0 0 1 11.6 0l-2 2.2a6 6 0 0 0-7.6 0zM31.4 11.7a4 4 0 0 1 5.2 0L34 14z" }),
              /* @__PURE__ */ n.jsx("rect", { x: "49", y: "1", width: "25", height: "12", rx: "3.6", fill: "none", stroke: "currentColor", strokeOpacity: ".55" }),
              /* @__PURE__ */ n.jsx("rect", { x: "50.7", y: "2.7", width: "21.6", height: "8.6", rx: "2" }),
              /* @__PURE__ */ n.jsx("path", { d: "M75.6 4.7a2.5 2.5 0 0 1 0 4.6Z", opacity: ".65" })
            ] })
          ] }),
          /* @__PURE__ */ n.jsx(Wy, {})
        ] })
      ] })
    ] })
  ] });
}
const Ro = [
  // https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png
  { id: 792703809, name: "Solana", mark: "solana.png", surface: "#000000", size: 114 },
  // https://docs.bnbchain.org/assets/bnb.svg
  { id: 56, name: "BNB Smart Chain", mark: "bnb.svg", surface: "#15171c", size: 67 },
  // https://docs.base.org/mintlify-assets/_mintlify/favicons/base-a060aa97/j9xtk5UEjYZZf8JS/_generated/favicon/android-chrome-192x192.png
  { id: 8453, name: "Base", mark: "base.png", surface: "#ffffff", size: 74 },
  // https://ethereum.org/favicon.ico?favicon.068yxcduz8mu_.ico?dpl=1fc2cb299cdc12f1a5c315c3fed5c8c87fb592bceb9d77573949fa62a6082eaa366231633134653062373765643635366631623666323931
  { id: 1, name: "Ethereum", mark: "ethereum.ico", surface: "#252749", size: 76 },
  // https://tron.network/favicon.svg
  { id: 728126428, name: "Tron", mark: "tron.svg", surface: "#ffffff", size: 65 },
  // https://www.monad.xyz/favicon.ico?favicon.1ixhp6gi5pfqr.ico
  { id: 143, name: "Monad", mark: "monad.png", surface: "#6e54ff", size: 94 },
  // https://hyperfoundation.org/apple-touch-icon.png
  { id: 999, name: "HyperEVM", mark: "hyperliquid.png", surface: "#072723", size: 79 },
  // https://github.com/ethereum-lists/chains/blob/master/_data/icons/megaeth.json
  { id: 4326, name: "MegaETH", mark: "megaeth-hd.jpg", surface: "#dfd9d9", size: 100 },
  // https://github.com/ethereum-lists/chains/blob/master/_data/icons/xlayer.json
  { id: 196, name: "X Layer", mark: "x-layer.png", surface: "#202020", size: 100 },
  // https://cdn.robinhood.com/assets/generated_assets/hoodchain_docsite/feather-dark.svg
  { id: 4663, name: "Robinhood Chain", mark: "robinhood.svg", surface: "#ccff00", size: 52 },
  // https://docs.arbitrum.io/img/logo.svg
  { id: 42161, name: "Arbitrum", mark: "arbitrum.svg", surface: "#213147", size: 74 },
  // https://www.stable.xyz/images/favicon.png
  { id: 988, name: "Stable", mark: "stable.png", surface: "#01221d", size: 98 },
  // https://cdn.prod.website-files.com/685311a976e7c248b5dfde95/68926aad995d4eae931403a4_arc-favicon-256x256.png
  { id: 5042, name: "Arc", mark: "arc.png", surface: "#1b3158", size: 102 },
  // https://github.com/ethereum-lists/chains/blob/master/_data/icons/elysium-kinetiq.json
  { id: 99901, name: "Elysium", mark: "elysium.svg", surface: "#04181c", size: 105 }
], _d = window.matchMedia("(max-width: 760px)");
function Zy(r) {
  return _d.addEventListener("change", r), () => _d.removeEventListener("change", r);
}
const Yy = [{ size: 84, start: 0, end: Ro.length }], Gy = [
  { size: 46, start: 0, end: 4 },
  { size: 85, start: 4, end: Ro.length }
];
function Ky({ network: r }) {
  return /* @__PURE__ */ n.jsx("span", { className: "network-badge", style: { backgroundColor: r.surface }, children: /* @__PURE__ */ n.jsx(
    "img",
    {
      src: `network-marks/${r.mark}`,
      "data-network": r.id,
      style: { width: r.size + "%" },
      alt: "",
      decoding: "async"
    }
  ) });
}
function Xy() {
  const r = A.useSyncExternalStore(Zy, () => _d.matches), i = r ? Yy : Gy;
  return /* @__PURE__ */ n.jsx("section", { className: "section wrap relay-networks", id: "networks", "aria-labelledby": "networks-title", children: /* @__PURE__ */ n.jsxs("div", { className: "relay-network-panel", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "section-copy relay-network-copy", children: [
      /* @__PURE__ */ n.jsx("h2", { id: "networks-title", children: "One platform. Many chains." }),
      /* @__PURE__ */ n.jsx("p", { children: "Follow markets and trade across chains from one account. Cross-chain swaps via Relay are planned for launch." })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "relay-network-art", role: "img", "aria-label": Ro.map((a) => a.name).join(", "), children: [
      /* @__PURE__ */ n.jsx("div", { className: "relay-network-center", children: /* @__PURE__ */ n.jsx("img", { className: "mark", src: "eukleia-logo.jpg", alt: "Eukleia" }) }),
      i.map(({ size: a, start: o, end: c }, d) => {
        const p = Ro.slice(o, c), m = {
          "--orbit-size": `${a}%`,
          "--orbit-duration": `${r ? 48 : 25 + d * 13}s`,
          "--orbit-direction": d === 0 ? "normal" : "reverse",
          "--orbit-counter-direction": d === 0 ? "reverse" : "normal"
        };
        return /* @__PURE__ */ n.jsx("div", { className: "relay-orbit", style: m, children: p.map((g, y) => {
          const x = 2 * Math.PI * y / p.length + 0.24 * d;
          return /* @__PURE__ */ n.jsx("div", { className: "relay-orbit-node", style: {
            left: `${50 + 50 * Math.cos(x)}%`,
            top: `${50 + 50 * Math.sin(x)}%`
          }, children: /* @__PURE__ */ n.jsx("span", { className: "relay-orbit-icon", children: /* @__PURE__ */ n.jsx(Ky, { network: g }) }) }, g.id);
        }) }, a);
      })
    ] })
  ] }) });
}
const id = (r, i, a) => ({
  priority: r,
  tip: i,
  slippage: a
}), Lm = [
  id("0.01", "0", "0.5"),
  id("0.05", "0.02", "1"),
  id("0.15", "0.05", "1")
].map((r, i) => ({
  key: String(i + 1),
  buy: { ...r },
  sell: { ...r }
}));
function Qy(r, i) {
  A.useEffect(() => {
    function a(o) {
      if (!o.shiftKey || o.ctrlKey || o.altKey || o.metaKey || o.repeat || o.isComposing || o.defaultPrevented || document.querySelector("dialog[open]") || o.target instanceof HTMLElement && (o.target.isContentEditable || o.target.closest("input,textarea,select")))
        return;
      const c = r.findIndex((d) => d.key && o.code === "Digit" + d.key);
      c < 0 || (o.preventDefault(), i(c));
    }
    return window.addEventListener("keydown", a), () => window.removeEventListener("keydown", a);
  }, [r, i]);
}
function Jy({
  presets: r,
  index: i,
  sell: a,
  close: o,
  save: c
}) {
  const d = A.useRef(null), [p, m] = A.useState(r), [g, y] = A.useState(i), [x, v] = A.useState(a ? "sell" : "buy"), k = p[g];
  A.useEffect(() => {
    d.current?.showModal();
  }, []);
  function E(G) {
    m(p.map(($, V) => V === g ? G : $));
  }
  const C = p.map((G) => G.key).filter(Boolean), b = new Set(C).size !== C.length, T = [
    ["priority", "Priority fee", "USDC"],
    ["tip", "Tip", "USDC"],
    ["slippage", "Max slippage", "%"]
  ], F = p.flatMap(
    (G, $) => ["buy", "sell"].filter(
      (V) => T.some(([_]) => {
        const J = G[V][_];
        return !J || !Number.isFinite(+J) || +J < 0 || +J > (_ === "slippage" ? 99.99 : 1e4) || Math.abs(+J * 100 - Math.round(+J * 100)) > 1e-8;
      })
    ).map((V) => "P" + ($ + 1) + " " + V)
  );
  return /* @__PURE__ */ n.jsx(
    "dialog",
    {
      className: "ed-editor",
      ref: d,
      "aria-label": "Trade presets",
      onClose: o,
      children: /* @__PURE__ */ n.jsxs(
        "form",
        {
          className: "ed-stack",
          onSubmit: (G) => {
            G.preventDefault(), !b && !F.length && c(p, g);
          },
          children: [
            /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
              /* @__PURE__ */ n.jsx("h2", { children: "Trade presets" }),
              /* @__PURE__ */ n.jsx("button", { type: "button", "aria-label": "Close settings", onClick: o, children: /* @__PURE__ */ n.jsx(_t, {}) })
            ] }),
            /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: p.map((G, $) => /* @__PURE__ */ n.jsxs(
              "button",
              {
                type: "button",
                "aria-pressed": g === $,
                onClick: () => y($),
                children: [
                  "P",
                  $ + 1
                ]
              },
              $
            )) }),
            /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: ["buy", "sell"].map((G) => /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                "aria-pressed": G === x,
                onClick: () => v(G),
                children: G === "buy" ? "Buy" : "Sell"
              },
              G
            )) }),
            T.map(([G, $, V]) => /* @__PURE__ */ n.jsxs("label", { className: "ed-row", children: [
              $,
              /* @__PURE__ */ n.jsxs("span", { className: "ed-input", children: [
                /* @__PURE__ */ n.jsx(
                  "input",
                  {
                    "aria-label": $,
                    type: "number",
                    step: ".01",
                    min: "0",
                    max: G === "slippage" ? 99.99 : 1e4,
                    required: !0,
                    value: k[x][G],
                    onChange: (_) => E({
                      ...k,
                      [x]: { ...k[x], [G]: _.target.value }
                    })
                  }
                ),
                V
              ] })
            ] }, G)),
            /* @__PURE__ */ n.jsxs("label", { className: "ed-row", children: [
              "Shortcut",
              /* @__PURE__ */ n.jsxs(
                "select",
                {
                  value: k.key,
                  onChange: (G) => E({ ...k, key: G.target.value }),
                  children: [
                    /* @__PURE__ */ n.jsx("option", { value: "", children: "Off" }),
                    Array.from({ length: 9 }, (G, $) => /* @__PURE__ */ n.jsxs("option", { value: $ + 1, children: [
                      "Shift + ",
                      $ + 1
                    ] }, $))
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx("small", { children: "Shortcuts only select a preset. Fees are simulated in USDC. Slippage sets the minimum output preview." }),
            b && /* @__PURE__ */ n.jsx("span", { role: "alert", children: "Choose a different shortcut for each preset." }),
            F.length > 0 && /* @__PURE__ */ n.jsxs("span", { role: "alert", children: [
              "Check ",
              F.join(", "),
              ". Use non-negative values with up to two decimals. Slippage must be below 100%."
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
              /* @__PURE__ */ n.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => E({ ...k, [x]: Lm[g][x] }),
                  children: [
                    /* @__PURE__ */ n.jsx(my, {}),
                    "Reset ",
                    x
                  ]
                }
              ),
              /* @__PURE__ */ n.jsxs(
                "button",
                {
                  className: "ed-primary",
                  disabled: b || !!F.length,
                  children: [
                    "Save & use P",
                    g + 1
                  ]
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
const Ll = (r) => Object.freeze(r());
function ex(r) {
  return r instanceof Uint8Array || ArrayBuffer.isView(r) && r.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in r && r.BYTES_PER_ELEMENT === 1;
}
function bi(r) {
  if (!ex(r))
    throw new TypeError("Uint8Array expected");
}
function tx(r) {
  if (typeof r != "function")
    throw new TypeError("function expected");
  return !0;
}
function Ao(r, i) {
  if (typeof i != "string")
    throw new TypeError(`${r}: string expected`);
  return !0;
}
function _m(r, i = "number") {
  if (typeof r != "number")
    throw new TypeError(`${i}: expected number, got ${typeof r}`);
  if (!Number.isSafeInteger(r))
    throw new RangeError(`${i}: expected safe integer, got ${r}`);
}
function nx(...r) {
  const i = (d) => d, a = (d, p) => (m) => d(p(m)), o = r.map((d) => d.encode).reduceRight(a, i), c = r.map((d) => d.decode).reduce(a, i);
  return { encode: o, decode: c };
}
function Rm(...r) {
  return nx(...r);
}
function rx(r) {
  return tx(r), { encode: (i) => i, decode: (i) => r(i) };
}
const sx = /* @__PURE__ */ (() => {
  let r = [];
  for (let i = 0; i < 40; i++)
    r.push(2 ** i);
  return r;
})(), A1 = /* @__PURE__ */ (() => {
  try {
    const r = new TextDecoder();
    return r.decode(Uint8Array.of(65, 48, 43, 127)) === "A0+" ? r : void 0;
  } catch {
    return;
  }
})(), ld = 8192;
function ox(r) {
  const i = r.length;
  if (A1 !== void 0 && i >= 12)
    return A1.decode(r);
  if (i <= ld)
    return String.fromCharCode.apply(null, r);
  let a = "";
  for (let o = 0; o < i; o += ld)
    a += String.fromCharCode.apply(null, r.subarray(o, o + ld));
  return a;
}
function Am(r) {
  if (_m(r), r <= 0 || r > 8)
    throw new RangeError("radix2: bits should be in (0..8]");
  const i = sx[r] - 1;
  return {
    encode: (a) => {
      bi(a);
      const o = a.length, c = new Uint8Array(Math.ceil(o * 8 / r));
      let d = 0, p = 0, m = 0;
      for (let g = 0; g < o; )
        for (g + 2 < o ? (d = d << 24 | a[g] << 16 | a[g + 1] << 8 | a[g + 2], p += 24, g += 3) : (d = (d << 8 | a[g]) & 65535, p += 8, g++); p -= r, c[m++] = d >> p & i, !(p < r); )
          ;
      return p > 0 && (c[m] = d << r - p & i), c;
    },
    decode: (a) => {
      const o = a.length, c = new Uint8Array(Math.floor(o * r / 8));
      let d = 0, p = 0, m = 0;
      for (let g = 0; g < o; g++)
        for (d = (d << r | a[g]) & 65535, p += r; p >= 8; p -= 8)
          c[m++] = d >> p - 8 & 255;
      if (d = d << 8 - p & 255, p >= r)
        throw new Error("Excess padding");
      if (d > 0)
        throw new Error(`Non-zero padding: ${d}`);
      return c;
    }
  };
}
function $d(r, i) {
  const a = r.length;
  if (a > 128)
    throw new Error("alphabet: max 128 letters");
  const o = new Uint8Array(a), c = new Int8Array(128).fill(-1);
  for (let d = 0; d < a; d++) {
    const p = r.charCodeAt(d);
    if (r.codePointAt(d) !== p || p > 127)
      throw new Error("alphabet: single-char ASCII letters only");
    o[d] = p, c[p] = d;
  }
  if (i !== void 0)
    for (const d of Object.keys(i)) {
      const p = d.charCodeAt(0), m = c[i[d].charCodeAt(0)];
      if (d.length !== 1 || p > 127 || m === void 0 || m === -1)
        throw new Error(`alphabet: invalid alias ${d}`);
      c[p] = m;
    }
  return {
    encode: (d) => {
      const p = new Uint8Array(d.length);
      for (let m = 0; m < d.length; m++) {
        const g = d[m], y = o[g];
        if (y === void 0)
          throw new Error(`alphabet.encode: invalid digit ${g}`);
        p[m] = y;
      }
      return ox(p);
    },
    decode: (d) => {
      Ao("decode", d);
      const p = d.length, m = new Uint8Array(p);
      for (let g = 0; g < p; g++) {
        const y = d.charCodeAt(g), x = y < 128 ? c[y] : -1;
        if (x === -1)
          throw new Error(`Unknown letter "${d[g]}". Allowed: ${r}`);
        m[g] = x;
      }
      return m;
    }
  };
}
function ix(r, i = "=") {
  return _m(r), Ao("padding", i), {
    encode(a) {
      for (; a.length * r % 8; )
        a += i;
      return a;
    },
    decode(a) {
      Ao("decode", a);
      let o = a.length;
      if (o * r % 8)
        throw new Error("padding: invalid length");
      for (; o > 0 && a[o - 1] === i; o--)
        if ((o - 1) * r % 8 === 0)
          throw new Error("padding: excess padding");
      return a.slice(0, o);
    }
  };
}
const lx = typeof Uint8Array.from([]).toBase64 == "function" && typeof Uint8Array.fromBase64 == "function", ax = /[\t\n\f\r ]/, cx = (r, i) => {
  Ao("base64", r);
  const a = "base64";
  if (r.length > 0 && ax.test(r))
    throw new Error("invalid base64");
  return Uint8Array.fromBase64(r, { alphabet: a, lastChunkHandling: "strict" });
}, ux = /* @__PURE__ */ Ll(() => Rm(Am(6), $d("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), ix(6))), bo = /* @__PURE__ */ Ll(() => lx ? {
  encode(r) {
    return bi(r), r.toBase64();
  },
  decode(r) {
    return cx(r);
  }
} : ux), dx = 656356768, z1 = 65536, fx = 2048, hx = 4096, px = (r, i) => ({
  encode: (a) => {
    bi(a);
    const o = a.length;
    if (o === 0)
      return new Uint8Array(0);
    if (o >= z1)
      throw new Error("invalid length");
    let c = 0;
    for (; c < o - 1 && a[c] === 0; )
      c++;
    const d = Math.ceil(o / 2), p = new Uint16Array(d), m = o & 1;
    m && (p[0] = a[0]);
    for (let C = m, b = m; C < o; C += 2, b++)
      p[b] = a[C] << 8 | a[C + 1];
    const g = [];
    let y = 0;
    for (; y < d; ) {
      let C = 0;
      for (let b = y; b < d; b++) {
        const T = C * 65536 + p[b], F = Math.floor(T / i);
        C = T - F * i, p[b] = F, F === 0 && b === y && y++;
      }
      g.push(C);
    }
    const x = g.length - 1;
    let v = x * 5;
    for (let C = g[x]; v++, !(C < r); C = Math.floor(C / r))
      ;
    const k = new Uint8Array(c + v);
    let E = k.length - 1;
    for (let C = 0; C < x; C++) {
      let b = g[C];
      for (let T = 0; T < 5; T++)
        k[E--] = b % r, b = Math.floor(b / r);
    }
    for (let C = g[x]; E >= c; C = Math.floor(C / r))
      k[E--] = C % r;
    return k;
  },
  decode: (a) => {
    bi(a);
    const o = a.length;
    if (o === 0)
      return new Uint8Array(0);
    if (o >= z1)
      throw new Error("invalid length");
    let c = 0;
    for (; c < o - 1 && a[c] === 0; )
      c++;
    const d = new Uint16Array(Math.ceil(o * 6 / 16) + 1);
    let p = 0, m = 0, g = o % 5 || 5;
    for (; m < o; ) {
      let k = 0, E = 1;
      for (const b = m + g; m < b; m++) {
        const T = a[m];
        if (T >= r)
          throw new Error(`invalid integer: ${T}`);
        k = k * r + T, E *= r;
      }
      g = 5;
      let C = k;
      for (let b = 0; b < p; b++) {
        const T = d[b] * E + C;
        C = Math.floor(T / 65536), d[b] = T - C * 65536;
      }
      for (; C > 0; C = Math.floor(C / 65536))
        d[p++] = C % 65536;
    }
    const y = p === 0 ? 1 : p * 2 - (d[p - 1] < 256 ? 1 : 0), x = new Uint8Array(c + y);
    let v = x.length - 1;
    for (let k = 0; k < p; k++) {
      const E = d[k];
      x[v--] = E & 255, v >= c && (x[v--] = E >> 8);
    }
    return x;
  }
}), mx = (r, i) => {
  const a = $d(i);
  return {
    encode(o) {
      if (bi(o), o.length > fx)
        throw new Error("invalid length");
      return a.encode(r.encode(o));
    },
    decode(o) {
      if (Ao("baseN.decode", o), o.length > hx)
        throw new Error("invalid length");
      return r.decode(a.decode(o));
    }
  };
}, gx = /* @__PURE__ */ px(58, dx), yx = (r) => mx(gx, r), zm = /* @__PURE__ */ Ll(() => yx("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz")), xx = /* @__PURE__ */ Ll(() => Rm(
  Am(4),
  // Case-insensitive decode via table aliases instead of a toLowerCase pass.
  $d("0123456789abcdef", { A: "a", B: "b", C: "c", D: "d", E: "e", F: "f" }),
  rx((r) => {
    if (Ao("hex", r), r.length % 2 !== 0)
      throw new TypeError(`hex.decode: odd-length string (${r.length})`);
    return r;
  })
)), vx = /* Require both directions before enabling the native hex path so encode/decode stay symmetric. */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", wx = {
  // Keep local type guards so the native path preserves library-level input errors.
  // Native toHex emits lowercase hex, matching the fallback alphabet and Node's hex strings.
  encode(r) {
    return bi(r), r.toHex();
  },
  // Native fromHex accepts either hex case and rejects odd-length / non-hex syntax.
  decode(r) {
    return Ao("hex", r), Uint8Array.fromHex(r);
  }
}, kx = /* @__PURE__ */ Ll(() => vx ? wx : xx);
function pi(r) {
  const i = r.trim();
  if (/^0x[0-9a-f]{40}$/i.test(i)) return i;
  if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(i)) return "";
  const a = zm.decode(i);
  return a.length === 32 || a.length === 25 && i.startsWith("T") ? i : "";
}
function jx({
  query: r,
  network: i
}) {
  const [a, o] = A.useState(""), [c, d] = A.useState(""), [p, m] = A.useState([]), [g, y] = A.useState(""), x = A.useRef(null), v = a || pi(r), k = c || v, [E, C] = A.useState("");
  A.useEffect(() => {
    pi(r) && o(pi(r));
  }, [r]), A.useEffect(() => {
    function $(te) {
      if (!(te.target instanceof HTMLElement) || !te.target.closest(".ed") || te.target.closest(".ed-keys, input[type=password]") || te.type === "paste" && !te.target.matches(".ed-head input[type=search]"))
        return;
      const Z = te.type === "paste" ? te.clipboardData?.getData("text/plain") : window.getSelection()?.toString();
      o(pi(Z || ""));
    }
    function V() {
      o("");
    }
    let _ = !0;
    async function J() {
      try {
        if ((await navigator.permissions.query({
          name: "clipboard-read"
        })).state !== "granted" || !_ || !document.hasFocus())
          return;
        const Z = pi(await navigator.clipboard.readText());
        _ && document.hasFocus() && Z && o(Z);
      } catch {
      }
    }
    return J(), window.addEventListener("focus", J), document.addEventListener("paste", $), document.addEventListener("copy", $), window.addEventListener("blur", V), () => {
      _ = !1, window.removeEventListener("focus", J), document.removeEventListener("paste", $), document.removeEventListener("copy", $), window.removeEventListener("blur", V);
    };
  }, []), A.useEffect(() => {
    if (m([]), !k) return;
    y("Looking up token…");
    const $ = new AbortController(), V = setTimeout(() => $.abort(), 9e3);
    let _ = !0;
    async function J() {
      try {
        const Z = await fetch(
          "https://api.dexscreener.com/latest/dex/search?q=" + encodeURIComponent(k),
          { signal: $.signal, referrerPolicy: "no-referrer" }
        );
        if (!Z.ok) throw Error();
        const X = await Z.json();
        if (!_) return;
        const z = (ue) => k.startsWith("0x") ? ue.toLowerCase() : ue, H = (X.pairs || []).filter(
          (ue) => ue.baseToken?.address && z(ue.baseToken.address) === z(k) && /^[a-z0-9-]+$/i.test(ue.chainId) && /^[a-z0-9_-]+$/i.test(ue.pairAddress)
        ).sort(
          (ue, se) => (se.liquidity?.usd || 0) - (ue.liquidity?.usd || 0)
        );
        m(
          H.filter(
            (ue, se) => H.findIndex((O) => O.chainId === ue.chainId) === se && (!i || i === ue.chainId)
          )
        ), y("No matching token on the selected networks.");
      } catch {
        _ && y("Could not load market data. Try again later.");
      } finally {
        clearTimeout(V);
      }
    }
    const te = setTimeout(J, 180);
    return () => {
      clearTimeout(te), _ = !1, $.abort(), clearTimeout(V);
    };
  }, [k, i]);
  const b = p[0], T = b?.info?.imageUrl, F = T && /^https:\/\/([a-z0-9-]+\.)*dexscreener\.com\//i.test(T) ? T : k === "So11111111111111111111111111111111111111112" ? "network-marks/solana.png" : "";
  async function G() {
    try {
      const $ = pi(await navigator.clipboard.readText());
      if ($) {
        o($);
        return;
      }
      y(
        "No supported address found. Paste a token address into search."
      );
    } catch {
      y(
        "Clipboard access unavailable. Paste a token address into search."
      );
    }
    x.current?.showModal();
  }
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsxs(
      "button",
      {
        className: "ed-ca",
        title: v ? (b?.baseToken.name || "Token") + " · " + v : "Read a token address from your clipboard",
        onClick: () => {
          if (!v) {
            G();
            return;
          }
          d(v), x.current?.showModal();
        },
        children: [
          F && E !== F ? /* @__PURE__ */ n.jsx(
            "img",
            {
              src: F,
              alt: "",
              referrerPolicy: "no-referrer",
              onError: () => C(F)
            }
          ) : b ? /* @__PURE__ */ n.jsx("b", { children: b.baseToken.symbol.slice(0, 1) }) : /* @__PURE__ */ n.jsx(ny, {}),
          /* @__PURE__ */ n.jsx("span", { children: v ? b?.baseToken.name || v.slice(0, 4) + "…" + v.slice(-4) : "Paste CA" })
        ]
      }
    ),
    /* @__PURE__ */ n.jsx("dialog", { ref: x, "aria-label": "Token lookup", onClose: () => d(""), children: /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
        /* @__PURE__ */ n.jsx("b", { children: "Token lookup" }),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-label": "Close token",
            onClick: () => x.current?.close(),
            children: /* @__PURE__ */ n.jsx(_t, {})
          }
        )
      ] }),
      c && /* @__PURE__ */ n.jsx("small", { children: c }),
      !p.length && /* @__PURE__ */ n.jsx("p", { role: "status", children: g }),
      p.map(($) => /* @__PURE__ */ n.jsxs(
        "a",
        {
          className: "ed-market ed-stack",
          href: "https://dexscreener.com/" + $.chainId + "/" + $.pairAddress,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [
            /* @__PURE__ */ n.jsxs("b", { children: [
              $.baseToken.name,
              " · ",
              $.baseToken.symbol
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
              /* @__PURE__ */ n.jsxs("span", { children: [
                $.chainId,
                " · ",
                $.dexId
              ] }),
              /* @__PURE__ */ n.jsx("b", { children: $.priceUsd ? "$" + $.priceUsd : "—" }),
              /* @__PURE__ */ n.jsx(Nd, {})
            ] })
          ]
        },
        $.chainId
      )),
      c && /* @__PURE__ */ n.jsx("small", { children: "DEX Screener · Read-only market data" })
    ] }) })
  ] });
}
const bx = (r) => r / 2 ** 32 | 0, Sx = (r) => r >>> 0;
function Ex(r, i, a, o) {
  const c = bx(a), d = Sx(a);
  r.setUint32(i, o ? d : c, o), r.setUint32(i + 4, o ? c : d, o);
}
function hc(r) {
  return r instanceof Uint8Array || ArrayBuffer.isView(r) && r.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in r && r.BYTES_PER_ELEMENT === 1;
}
const jl = (r) => r ? `"${r}" ` : "";
function _n(r, i = "") {
  if (typeof r != "number")
    throw new TypeError(jl(i) + "expected number, got " + typeof r);
  if (!Number.isSafeInteger(r) || r < 0)
    throw new RangeError(jl(i) + "expected integer >= 0, got " + r);
  return r;
}
function Wd(r, i = "outputLen") {
  if (_n(r, i), r >= 2 ** 29)
    throw new RangeError(jl(i) + "expected fewer than 2^29 bytes");
  return r;
}
function Bm(r, i = "") {
  if (typeof r != "boolean")
    throw new TypeError(jl(i) + "expected boolean, got type=" + typeof r);
  return r;
}
function Bt(r, i, a = "") {
  if (hc(r) && (i === void 0 || r.length === i))
    return r;
  i !== void 0 && _n(i, "length");
  const o = hc(r), c = i !== void 0 ? ` of length ${i}` : "", d = o ? `length=${r.length}` : `type=${typeof r}`, p = jl(a) + "expected Uint8Array" + c + ", got " + d;
  throw o ? new RangeError(p) : new TypeError(p);
}
function Vd(r) {
  if (typeof r != "function" || typeof r.create != "function")
    throw new TypeError("expected hash wrapped by utils.createHasher");
  if (Object.prototype.hasOwnProperty.call(r, "tupleMode") && r.tupleMode)
    throw new TypeError("expected a byte-stream hash");
  if (_n(r.outputLen), _n(r.blockLen), r.outputLen < 1 || r.blockLen < 1)
    throw new Error("hash blockLen / outputLen must be >= 1");
}
function yl(r, i = !0) {
  if (i !== !0 && i !== !1)
    throw new TypeError('"checkFinished" expected boolean, got type=' + typeof i);
  if (r.destroyed)
    throw new Error("hash was destroyed");
  if (i && r.finished)
    throw new Error("digest() was already called");
}
function Pm(r, i) {
  Bt(r, void 0, "output");
  const a = i.outputLen;
  if (!(r.length >= a))
    throw new RangeError('"output" expected length >= ' + a);
}
function Cx(r) {
  return new Int32Array(r.buffer, r.byteOffset, Math.floor(r.byteLength / 4));
}
function Si(...r) {
  for (let i = 0; i < r.length; i++)
    r[i].fill(0);
}
function B1(r) {
  return new DataView(r.buffer, r.byteOffset, r.byteLength);
}
const Nx = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function Tx(r) {
  return r << 24 & 4278190080 | r << 8 & 16711680 | r >>> 8 & 65280 | r >>> 24 & 255;
}
function Mx(r) {
  for (let i = 0; i < r.length; i++)
    r[i] = Tx(r[i]);
  return r;
}
const P1 = Nx ? (r) => r : Mx, Dm = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", Lx = /* @__PURE__ */ Array.from({ length: 256 }, (r, i) => i.toString(16).padStart(2, "0"));
function wc(r) {
  if (Bt(r), Dm)
    return r.toHex();
  const i = [];
  let a = "";
  for (const o of r)
    i.push(Lx[o]), i.length === 4096 && (a += i.join(""), i.length = 0);
  return a + i.join("");
}
function D1(r) {
  return r >= 48 && r <= 57 ? r - 48 : r >= 65 && r <= 70 ? r - 55 : r >= 97 && r <= 102 ? r - 87 : void 0;
}
function Om(r) {
  if (typeof r != "string")
    throw new TypeError("hex string expected, got " + typeof r);
  if (Dm)
    try {
      return Uint8Array.fromHex(r);
    } catch (c) {
      throw c instanceof SyntaxError ? new RangeError(c.message) : c;
    }
  const i = r.length, a = i / 2;
  if (i % 2)
    throw new RangeError("hex string expected, got unpadded hex of length " + i);
  const o = new Uint8Array(a);
  for (let c = 0, d = 0; c < a; c++, d += 2) {
    const p = D1(r.charCodeAt(d)), m = D1(r.charCodeAt(d + 1));
    if (p === void 0 || m === void 0) {
      const g = r[d] + r[d + 1];
      throw new RangeError('hex string expected, got non-hex character "' + g + '" at index ' + d);
    }
    o[c] = p * 16 + m;
  }
  return o;
}
function Zd(...r) {
  let i = 0;
  for (let o = 0; o < r.length; o++) {
    const c = r[o];
    Bt(c), i += c.length;
  }
  const a = new Uint8Array(i);
  for (let o = 0, c = 0; o < r.length; o++) {
    const d = r[o];
    a.set(d, c), c += d.length;
  }
  return a;
}
function _x(r, i) {
  try {
    return Wd(r.outputLen), r.update(i).digest();
  } catch (a) {
    throw r.destroy(), a;
  }
}
function Rx(r) {
  let i;
  try {
    return i = new Uint8Array(Wd(r.outputLen)), r.digestInto(i), i;
  } catch (a) {
    throw i && Si(i), r.destroy(), a;
  }
}
function Im(r, i, a, o = !1) {
  const c = Uint8Array.prototype, d = Object.getPrototypeOf, p = ArrayBuffer.isView, m = Object.prototype.hasOwnProperty, g = Object.getOwnPropertyDescriptor(d(c), Symbol.toStringTag).get;
  return Object.freeze(Object.assign((x, v) => (
    // These intrinsic checks cannot invoke input-controlled code: Proxies fail isView before
    // getPrototypeOf, while subclasses, Buffer, cross-realm views, and forged metadata stay on the
    // stateful path. Passing all checks guarantees a plain Uint8Array, so abytes(msg) is skipped.
    o && v !== void 0 || !p(x) || d(x) !== c || g.call(x) !== "Uint8Array" || m.call(x, "length") || m.call(x, "buffer") || m.call(x, "byteOffset") || m.call(x, "byteLength") || x.length > i ? r(x, v) : a(x, x.length)
  ), r));
}
function Ax(r, i, a) {
  const o = i(void 0);
  return r.outputLen = o.outputLen, r.blockLen = o.blockLen, r.canXOF = o.canXOF, r.create = (c) => i(c), a && Object.assign(r, a), Object.freeze(r);
}
function Fm(r, i) {
  return Ax((o, c) => {
    const d = r(c);
    try {
      return d.update(o).digest();
    } catch (p) {
      throw d.destroy(), p;
    }
  }, r, i);
}
function Um(r = 32) {
  _n(r, "bytesLength");
  const i = typeof globalThis == "object" ? globalThis.crypto : null;
  if (typeof i?.getRandomValues != "function")
    throw new Error("crypto.getRandomValues must be defined");
  if (r > 65536)
    throw new RangeError(`"bytesLength" expected <= 65536, got ${r}`);
  return i.getRandomValues(new Uint8Array(r));
}
const Hm = (r) => ({
  // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
  // Larger suffix values would need base-128 OID encoding and a different length byte.
  oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, r])
});
class qm {
  blockLen;
  outputLen;
  canXOF = !1;
  padOffset;
  isLE;
  // For partial updates less than block size
  buffer;
  view;
  finished = !1;
  length = 0;
  pos = 0;
  destroyed = !1;
  constructor(i, a, o, c) {
    _n(i, "blockLen"), _n(a, "outputLen"), _n(o, "padOffset"), Bm(c, "isLE"), this.blockLen = i, this.outputLen = a, this.padOffset = o, this.isLE = c, this.buffer = new Uint8Array(i), this.view = B1(this.buffer);
  }
  update(i) {
    yl(this), Bt(i);
    const { view: a, buffer: o, blockLen: c } = this, d = i.length;
    let p = !1;
    for (let m = 0; m < d; ) {
      const g = Math.min(c - this.pos, d - m);
      if (g === c) {
        if (d - m < 2 * c && i.byteLength - m >= c) {
          o.set(d === c ? i : i.subarray(m, m + c)), this.process(a, 0), o.fill(0), m += c, p = !0;
          continue;
        }
        const y = B1(i);
        for (; c <= d - m; m += c)
          this.process(y, m);
        p = !0;
        continue;
      }
      o.set(m === 0 && g === d ? i : i.subarray(m, m + g), this.pos), this.pos += g, m += g, this.pos === c && (this.process(a, 0), this.pos = 0, p = !0);
    }
    return this.length += i.length, p && this.roundClean(), this;
  }
  digestInto(i) {
    yl(this), Pm(i, this), this.finished = !0;
    const { buffer: a, view: o, blockLen: c, isLE: d } = this;
    let { pos: p } = this;
    a[p++] = 128, a.fill(0, p), this.padOffset > c - p && (this.process(o, 0), a.fill(0)), Ex(o, c - 8, this.length * 8, d), this.process(o, 0), this.roundClean();
    const m = this.outputLen, g = m / 4, y = this.get();
    if (m % 4 || g > y.length)
      throw new Error("invalid outputLen");
    for (let x = 0, v = 0; x < g; x++, v += 4) {
      const k = y[x];
      d ? (i[v] = k, i[v + 1] = k >>> 8, i[v + 2] = k >>> 16, i[v + 3] = k >>> 24) : (i[v] = k >>> 24, i[v + 1] = k >>> 16, i[v + 2] = k >>> 8, i[v + 3] = k);
    }
  }
  digest() {
    const { buffer: i, outputLen: a } = this;
    this.digestInto(i);
    const o = i.slice(0, a);
    return this.destroy(), o;
  }
  _cloneIntoMeta(i) {
    const { buffer: a, length: o, finished: c, destroyed: d, pos: p } = this;
    return i.destroyed = d, i.finished = c, i.length = o, i.pos = p, p && i.buffer.set(a), i;
  }
  clone() {
    return this._cloneInto();
  }
}
function $m(r, i, a) {
  let o = 0;
  for (let c = 2, d = 0; d < r.length; c++) {
    let p = 2;
    for (; c % p; )
      p++;
    if (p === c) {
      const m = i(c) % 1 * 4294967296 | 0;
      r[d++] = m, o = (o << 5) - o + m | 0;
    }
  }
  if (o !== a)
    throw new Error("invalid SHA2 constants");
  return r;
}
const Wm = /* @__PURE__ */ $m(
  /* @__PURE__ */ new Uint32Array(8),
  Math.sqrt,
  -1516613119
), Vm = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  4089235720,
  3144134277,
  2227873595,
  1013904242,
  4271175723,
  2773480762,
  1595750129,
  1359893119,
  2917565137,
  2600822924,
  725511199,
  528734635,
  4215389547,
  1541459225,
  327033209
]), O1 = /* @__PURE__ */ $m(
  /* @__PURE__ */ new Int32Array(64),
  Math.cbrt,
  -366505483
), lc = /* @__PURE__ */ new Int32Array(/* @__PURE__ */ new ArrayBuffer(64));
let ad = !1;
function Zm(r, i, a) {
  r[i] = a >>> 24, r[i + 1] = a >>> 16, r[i + 2] = a >>> 8, r[i + 3] = a;
}
const zx = /* @__PURE__ */ new Int32Array(8);
function Ym(r, i) {
  let a = r[0], o = r[1], c = r[2], d = r[3], p = r[4], m = r[5], g = r[6], y = r[7], x = 0, v = 0;
  for (let k = 0; k < 64; k += 2) {
    const E = k & 15;
    let C = i[E];
    if (k >= 16) {
      const F = i[E + 1 & 15], G = i[E + 14 & 15];
      C = (C + ((F >>> 7 | F << 25) ^ (F >>> 18 | F << 14) ^ F >>> 3) | 0) + (i[E + 9 & 15] + ((G >>> 17 | G << 15) ^ (G >>> 19 | G << 13) ^ G >>> 10) | 0) | 0, i[E] = C;
    }
    x = ((y + O1[k] | 0) + C | 0) + (g ^ p & (m ^ g)) | 0, x = x + ((p >>> 6 | p << 26) ^ (p >>> 11 | p << 21) ^ (p >>> 25 | p << 7)) | 0, v = ((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + (a & o ^ c & (a ^ o)) | 0, y = g, g = m, m = p, p = d + x | 0, d = c, c = o, o = a, a = x + v | 0;
    const b = k + 1 & 15;
    let T = i[b];
    if (k >= 16) {
      const F = i[b + 1 & 15], G = i[b + 14 & 15];
      T = (T + ((F >>> 7 | F << 25) ^ (F >>> 18 | F << 14) ^ F >>> 3) | 0) + (i[b + 9 & 15] + ((G >>> 17 | G << 15) ^ (G >>> 19 | G << 13) ^ G >>> 10) | 0) | 0, i[b] = T;
    }
    x = ((y + O1[k + 1] | 0) + T | 0) + (g ^ p & (m ^ g)) | 0, x = x + ((p >>> 6 | p << 26) ^ (p >>> 11 | p << 21) ^ (p >>> 25 | p << 7)) | 0, v = ((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + (a & o ^ c & (a ^ o)) | 0, y = g, g = m, m = p, p = d + x | 0, d = c, c = o, o = a, a = x + v | 0;
  }
  r[0] = a + r[0] | 0, r[1] = o + r[1] | 0, r[2] = c + r[2] | 0, r[3] = d + r[3] | 0, r[4] = p + r[4] | 0, r[5] = m + r[5] | 0, r[6] = g + r[6] | 0, r[7] = y + r[7] | 0;
}
function Bx(r, i, a, o, c, d) {
  d.set(a);
  for (let m = 0; ; m += 64) {
    const g = Math.min(64, Math.max(0, i - m));
    let y = 0;
    for (; y + 4 <= g; y += 4) {
      const E = m + y;
      c[y >>> 2] = r[E] << 24 | r[E + 1] << 16 | r[E + 2] << 8 | r[E + 3];
    }
    for (let E = y >>> 2; E < 16; E++)
      c[E] = 0;
    let x = 0, v = 24;
    for (; y < g; y++, v -= 8)
      x |= r[m + y] << v;
    i >= m && g < 64 && (c[y >>> 2] = x | 128 << v);
    const k = i - m < 56;
    if (k && (c[15] = i * 8), Ym(d, c), k)
      break;
  }
  const p = new Uint8Array(o);
  for (let m = 0; m < o; m += 4)
    Zm(p, m, d[m >>> 2]);
  return p;
}
function Px(r, i, a, o) {
  const c = !ad, d = c ? lc : new Int32Array(16), p = c ? zx : new Int32Array(8);
  c && (ad = !0);
  try {
    return Bx(r, i, a, o, d, p);
  } finally {
    for (let m = 0; m < 16; m++)
      d[m] = 0;
    for (let m = 0; m < 8; m++)
      p[m] = 0;
    c && (ad = !1);
  }
}
function Dx(r, i) {
  const a = r.outputLen;
  return Im(r, 119, (o, c) => Px(o, c, i, a));
}
class Ox extends qm {
  // Chaining value in one Int32Array(8), updated in place by the shared sha256Compress().
  S;
  constructor(i, a) {
    super(64, i, 8, !1);
    const o = new Int32Array(8);
    o.set(a), this.S = o;
  }
  get() {
    return this.S;
  }
  _cloneInto(i) {
    return (i ||= new this.constructor()).S.set(this.S), this._cloneIntoMeta(i);
  }
  process(i, a) {
    for (let o = 0; o < 16; o++, a += 4)
      lc[o] = i.getInt32(a, !1);
    Ym(this.S, lc);
  }
  roundClean() {
    for (let i = 0; i < 16; i++)
      lc[i] = 0;
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0);
    for (let i = 0; i < 8; i++)
      this.S[i] = 0;
  }
}
class Ix extends Ox {
  constructor() {
    super(32, Wm);
  }
}
const I1 = /* @__PURE__ */ (() => {
  const r = new Uint32Array(160), i = BigInt, a = i(2), o = i(3), c = i(2 ** 32);
  for (let d = 2, p = 0; p < 160; d++) {
    let m = 2;
    for (; d % m; )
      m++;
    if (m < d)
      continue;
    const g = i(d) << i(192);
    let y = i(Math.ceil(Math.cbrt(d) * 2 ** 40)) << i(24), x;
    do
      x = y, y = (a * x + g / (x * x)) / o;
    while (y < x);
    r[p++] = Number(x / c), r[p++] = Number(x % c);
  }
  return r;
})(), ac = /* @__PURE__ */ new Uint32Array(16), cc = /* @__PURE__ */ new Uint32Array(16), Fx = /* @__PURE__ */ new Int32Array(16);
let cd = !1;
function Gm(r, i, a) {
  let o = r[0] | 0, c = r[1] | 0, d = r[2] | 0, p = r[3] | 0, m = r[4] | 0, g = r[5] | 0, y = r[6] | 0, x = r[7] | 0, v = r[8] | 0, k = r[9] | 0, E = r[10] | 0, C = r[11] | 0, b = r[12] | 0, T = r[13] | 0, F = r[14] | 0, G = r[15] | 0;
  for (let V = 0; V < 80; V++) {
    const _ = V & 15;
    if (V >= 16) {
      const R = i[_ + 1 & 15], W = a[_ + 1 & 15], I = i[_ + 14 & 15], Y = a[_ + 14 & 15], ne = R >>> 1 ^ W << 31 ^ R >>> 8 ^ W << 24 ^ R >>> 7, S = R << 31 ^ W >>> 1 ^ R << 24 ^ W >>> 8 ^ R << 25 ^ W >>> 7, L = I >>> 19 ^ Y << 13 ^ I << 3 ^ Y >>> 29 ^ I >>> 6, M = I << 13 ^ Y >>> 19 ^ I >>> 29 ^ Y << 3 ^ I << 26 ^ Y >>> 6, B = a[_ + 9 & 15] + a[_] + (S >>> 0) + (M >>> 0);
      i[_] = i[_ + 9 & 15] + i[_] + ne + L + (B / 2 ** 32 | 0), a[_] = B;
    }
    const J = v >>> 14 ^ k << 18 ^ v >>> 18 ^ k << 14 ^ v << 23 ^ k >>> 9, te = v << 18 ^ k >>> 14 ^ v << 14 ^ k >>> 18 ^ v >>> 9 ^ k << 23, Z = (G >>> 0) + I1[2 * V + 1] + a[_] + ((T ^ k & (C ^ T)) >>> 0) + (te >>> 0), X = F + I1[2 * V] + i[_] + (b ^ v & (E ^ b)) + J, z = o >>> 28 ^ c << 4 ^ o << 30 ^ c >>> 2 ^ o << 25 ^ c >>> 7, U = o << 4 ^ c >>> 28 ^ o >>> 2 ^ c << 30 ^ o >>> 7 ^ c << 25, H = o & d ^ m & (o ^ d), ue = c & p ^ g & (c ^ p);
    F = b, G = T, b = E, T = C, E = v, C = k;
    const se = (x >>> 0) + Z;
    v = y + X + (se / 2 ** 32 | 0) | 0, k = se | 0, y = m, x = g, m = d, g = p, d = o, p = c;
    const O = Z + (U >>> 0) + (ue >>> 0);
    o = X + z + H + (O / 2 ** 32 | 0) | 0, c = O | 0;
  }
  let $ = (r[1] >>> 0) + (c >>> 0);
  r[0] += o + ($ / 2 ** 32 | 0), r[1] = $, $ = (r[3] >>> 0) + (p >>> 0), r[2] += d + ($ / 2 ** 32 | 0), r[3] = $, $ = (r[5] >>> 0) + (g >>> 0), r[4] += m + ($ / 2 ** 32 | 0), r[5] = $, $ = (r[7] >>> 0) + (x >>> 0), r[6] += y + ($ / 2 ** 32 | 0), r[7] = $, $ = (r[9] >>> 0) + (k >>> 0), r[8] += v + ($ / 2 ** 32 | 0), r[9] = $, $ = (r[11] >>> 0) + (C >>> 0), r[10] += E + ($ / 2 ** 32 | 0), r[11] = $, $ = (r[13] >>> 0) + (T >>> 0), r[12] += b + ($ / 2 ** 32 | 0), r[13] = $, $ = (r[15] >>> 0) + (G >>> 0), r[14] += F + ($ / 2 ** 32 | 0), r[15] = $;
}
function F1(r, i, a) {
  if (a + 4 <= i)
    return r[a] << 24 | r[a + 1] << 16 | r[a + 2] << 8 | r[a + 3];
  let o = 0;
  for (let c = 0; c < 4 && a + c <= i; c++)
    o |= (a + c < i ? r[a + c] : 128) << 24 - 8 * c;
  return o;
}
function Ux(r, i, a, o, c, d, p) {
  c.set(a);
  const m = i < 112 ? 128 : 256;
  for (let y = 0; y < m; y += 128) {
    for (let x = 0; x < 16; x++)
      d[x] = F1(r, i, y + x * 8), p[x] = F1(r, i, y + x * 8 + 4);
    y + 128 === m && (p[15] = i * 8), Gm(c, d, p);
  }
  const g = new Uint8Array(o);
  for (let y = 0; y < o; y += 4)
    Zm(g, y, c[y >>> 2]);
  return g;
}
function Hx(r, i, a, o) {
  const c = !cd, d = c ? Fx : new Int32Array(16), p = c ? ac : new Uint32Array(16), m = c ? cc : new Uint32Array(16);
  c && (cd = !0);
  try {
    return Ux(r, i, a, o, d, p, m);
  } finally {
    Si(d, p, m), c && (cd = !1);
  }
}
function qx(r, i) {
  const a = r.outputLen;
  return Im(r, 239, (o, c) => Hx(o, c, i, a));
}
class $x extends qm {
  // Chaining value as sixteen high/low u32 halves: Ah, Al, Bh, Bl, ..., Hh, Hl. The shared
  // compressor updates it in place, so `process()` copies no state in or out. Int32Array matches
  // the compressor's other callers (one element type at every call site).
  S;
  constructor(i, a) {
    super(128, i, 16, !1), this.S = new Int32Array(a);
  }
  get() {
    return this.S;
  }
  _cloneInto(i) {
    return (i ||= new this.constructor()).S.set(this.S), this._cloneIntoMeta(i);
  }
  process(i, a) {
    for (let o = 0; o < 16; o++, a += 8)
      ac[o] = i.getUint32(a), cc[o] = i.getUint32(a + 4);
    Gm(this.S, ac, cc);
  }
  roundClean() {
    Si(ac, cc);
  }
  destroy() {
    this.destroyed = !0, Si(this.buffer, this.S);
  }
}
class Wx extends $x {
  constructor() {
    super(64, Vm);
  }
}
const Vx = /* @__PURE__ */ Dx(
  /* @__PURE__ */ Fm(() => new Ix(), /* @__PURE__ */ Hm(1)),
  Wm
), Km = /* @__PURE__ */ qx(
  /* @__PURE__ */ Fm(() => new Wx(), /* @__PURE__ */ Hm(3)),
  Vm
);
function Xm(r, i, a = () => {
}) {
  if (!Array.isArray(r))
    throw new TypeError(`"${i}" expected array, got type=${typeof r}`);
  for (let o = 0; o < r.length; o++)
    a(r[o], `${i}[${o}]`);
  return r;
}
const yt = (r, i, a) => Bt(r, i, a), _l = _n;
function Zx(r, i = "") {
  if (typeof r != "string") {
    const a = i && `"${i}" `;
    throw new TypeError(a + "expected string, got type=" + typeof r);
  }
  return r;
}
function xi(r, i = "object") {
  if (r === null || typeof r != "object" || Array.isArray(r) || ArrayBuffer.isView(r) || Object.prototype.toString.call(r) !== "[object Object]")
    throw new TypeError(i === "object" ? "expected valid options object" : `"${i}" expected object, got type=${typeof r}`);
  return r;
}
const U1 = (r, i) => Object.prototype.hasOwnProperty.call(r, i);
function ot(r, i) {
  const a = r;
  if (U1(a, i))
    return r[i];
  if (i in a) {
    for (let o = Object.getPrototypeOf(a); o !== null; o = Object.getPrototypeOf(o))
      if (U1(o, i)) {
        if (o === Object.prototype)
          return;
        throw new TypeError(`param "${String(i)}" is invalid: expected own property`);
      }
  }
}
function xl(r, i) {
  if (typeof r != "function")
    throw new TypeError(`"${i}" is invalid: expected function, got ${typeof r}`);
  return r;
}
const Yd = wc, Ir = (...r) => Zd(...r), pc = (r) => Om(r), Rl = hc, Al = (r) => Um(r), mc = /* @__PURE__ */ BigInt(0), H1 = /* @__PURE__ */ BigInt(1), Yx = (r) => r ? `"${r}" ` : "";
function fn(r, i = "") {
  if (typeof r != "boolean")
    throw new TypeError(Yx(i) + "expected boolean, got type=" + typeof r);
  return r;
}
function Gd(r) {
  if (typeof r == "bigint") {
    if (!No(r))
      throw new RangeError("positive bigint expected, got " + r);
  } else
    _l(r);
  return r;
}
function gc(r, i = "") {
  if (typeof r != "number") {
    const a = i && `"${i}" `;
    throw new TypeError(a + "expected number, got type=" + typeof r);
  }
  if (!Number.isSafeInteger(r)) {
    const a = i && `"${i}" `;
    throw new RangeError(a + "expected safe integer, got " + r);
  }
}
function Ua(r) {
  const i = Gd(r).toString(16);
  return i.length & 1 ? "0" + i : i;
}
function Qm(r) {
  if (typeof r != "string")
    throw new TypeError("hex string expected, got " + typeof r);
  return r === "" ? mc : BigInt("0x" + r);
}
function Ei(r) {
  return Qm(wc(r));
}
function bl(r) {
  return Qm(wc(So(Bt(r)).reverse()));
}
function Kd(r, i) {
  if (_n(i), i === 0)
    throw new Error("zero output length is invalid");
  r = Gd(r);
  const a = i * 2, o = r.toString(16);
  if (o.length > a)
    throw new RangeError("number is too large");
  return Om(o.padStart(a, "0"));
}
function Jm(r, i) {
  return Kd(r, i).reverse();
}
function So(r) {
  return Uint8Array.from(yt(r));
}
function No(r) {
  return typeof r == "bigint" && mc <= r;
}
function e2(r, i, a) {
  return No(r) && No(i) && No(a) && i <= r && r < a;
}
function yc(r, i, a, o) {
  if (!e2(i, a, o))
    throw new RangeError("expected valid " + r + ": " + a + " <= n < " + o + ", got " + i);
}
function Xd(r) {
  if (r < mc)
    throw new Error("expected non-negative bigint, got " + r);
  return r === mc ? 0 : r.toString(2).length;
}
const Qd = (r) => (_l(r, "n"), (H1 << BigInt(r)) - H1);
function Gx(r, i, a) {
  if (_n(r, "hashLen"), _n(i, "qByteLen"), typeof a != "function")
    throw new TypeError("hmacFn must be a function");
  const o = (T) => new Uint8Array(T), c = Uint8Array.of(), d = Uint8Array.of(0), p = Uint8Array.of(1), m = 1e3;
  let g = o(r), y = o(r), x = 0;
  const v = () => {
    g.fill(1), y.fill(0), x = 0;
  }, k = (...T) => a(y, Ir(g, ...T)), E = (T = c) => {
    y = k(d, T), g = k(), T.length !== 0 && (y = k(p, T), g = k());
  }, C = () => {
    if (x++ >= m)
      throw new Error("drbg: tried max amount of iterations");
    let T = 0;
    const F = [];
    for (; T < i; ) {
      g = k();
      const G = g.slice();
      F.push(G), T += g.length;
    }
    return Ir(...F);
  };
  return (T, F) => {
    v(), E(T);
    let G;
    for (; (G = F(C())) === void 0; )
      E();
    return v(), G;
  };
}
function lr(r, i = {}, a = {}, o = "object") {
  xi(r, o), xi(i, "fields"), xi(a, "optFields");
  function c(p, m, g) {
    const y = o === "object" ? `param "${String(p)}"` : `"${o}.${String(p)}"`;
    let x;
    if (!g && m === "function")
      x = r[p];
    else
      try {
        x = ot(r, p);
      } catch {
        throw new TypeError(`${y} is invalid: expected own property`);
      }
    if (g && x === void 0)
      return;
    const v = typeof x;
    if (v !== m || x === null)
      throw new TypeError(`${y} is invalid: expected ${m}, got ${v}`);
  }
  const d = (p, m) => Object.entries(p).forEach(([g, y]) => c(g, y, m));
  d(i, !1), d(a, !0);
}
const qt = /* @__PURE__ */ BigInt(0), pt = /* @__PURE__ */ BigInt(1), Is = /* @__PURE__ */ BigInt(2), t2 = /* @__PURE__ */ BigInt(3), Jd = /* @__PURE__ */ BigInt(4), n2 = /* @__PURE__ */ BigInt(5), Kx = /* @__PURE__ */ BigInt(7), r2 = /* @__PURE__ */ BigInt(8), Xx = /* @__PURE__ */ BigInt(9), Qx = /* @__PURE__ */ BigInt(15), s2 = /* @__PURE__ */ BigInt(16), Jx = /* @__PURE__ */ BigInt("0x10000000000000000");
function Rt(r, i) {
  if (i <= qt)
    throw new Error("mod: expected positive modulus, got " + i);
  const a = r % i;
  return a >= qt ? a : i + a;
}
function o2(r, i, a) {
  if (a <= pt)
    throw new Error("pow: expected modulus > 1, got " + a);
  if (typeof i != "bigint")
    throw new TypeError("invalid exponent: expected bigint, got " + typeof i);
  if (i < qt)
    throw new Error("invalid exponent, negatives unsupported");
  if (i === qt)
    return pt;
  if (i === pt)
    return r;
  let o = r % a;
  if (o < qt && (o += a), i < Jx) {
    let m = pt;
    for (; i > qt; )
      i & pt && (m = m * o % a), o = o * o % a, i >>= pt;
    return m;
  }
  const c = [];
  for (; i > qt; )
    c.push(Number(i & Qx)), i >>= Jd;
  const d = new Array(16);
  d[0] = pt, d[1] = o;
  for (let m = 2; m < 16; m++)
    d[m] = d[m - 1] * o % a;
  let p = d[c[c.length - 1]];
  for (let m = c.length - 2; m >= 0; m--) {
    p = p * p % a, p = p * p % a, p = p * p % a, p = p * p % a;
    const g = c[m];
    g !== 0 && (p = p * d[g] % a);
  }
  return p;
}
function Lt(r, i, a) {
  if (a <= pt)
    throw new Error("pow2: expected modulus > 1, got " + a);
  if (i < qt)
    throw new Error("pow2: expected non-negative exponent, got " + i);
  let o = r;
  for (; i-- > qt; )
    o *= o, o %= a;
  return o;
}
function q1(r, i) {
  if (r === qt)
    throw new Error("invert: expected non-zero number");
  if (i <= pt)
    throw new Error("invert: expected modulus > 1, got " + i);
  let a = Rt(r, i), o = i, c = qt, d = pt;
  for (; a !== qt; ) {
    const m = o / a, g = o - a * m, y = c - d * m;
    o = a, a = g, c = d, d = y;
  }
  if (o !== pt)
    throw new Error("invert: does not exist");
  return Rt(c, i);
}
function ev(r, i) {
  if (i <= pt)
    throw new Error("invertCt: expected prime modulus > 1, got " + i);
  const a = Rt(r, i);
  if (a === qt)
    throw new Error("invertCt: expected non-zero number");
  const o = o2(a, i - Is, i);
  if (Rt(a * o, i) !== pt)
    throw new Error("invertCt: does not exist");
  return o;
}
function ef(r, i, a) {
  const o = r;
  if (!o.eql(o.sqr(i), a))
    throw new Error("Cannot find square root");
}
function tf(r, i) {
  if ((r & pt) === qt)
    throw new Error(i + ": expected odd modulus, got " + r);
}
function i2(r, i) {
  const a = r, o = (a.ORDER + pt) / Jd, c = a.pow(i, o);
  return ef(a, c, i), c;
}
function tv(r, i) {
  const a = r, o = (a.ORDER - n2) / r2, c = a.mul(i, Is), d = a.pow(c, o), p = a.mul(i, d), m = a.mul(a.mul(p, Is), d), g = a.mul(p, a.sub(m, a.ONE));
  return ef(a, g, i), g;
}
function nv(r) {
  const i = kc(r), a = l2(r), o = a(i, i.neg(i.ONE)), c = a(i, o), d = a(i, i.neg(o)), p = (r + Kx) / s2;
  return ((m, g) => {
    const y = m;
    let x = y.pow(g, p), v = y.mul(x, o);
    const k = y.mul(x, c), E = y.mul(x, d), C = y.eql(y.sqr(v), g), b = y.eql(y.sqr(k), g);
    x = y.cmov(x, v, C), v = y.cmov(E, k, b);
    const T = y.eql(y.sqr(v), g), F = y.cmov(x, v, T);
    return ef(y, F, g), F;
  });
}
function l2(r) {
  if (r < t2)
    throw new Error("sqrt is not defined for small field");
  tf(r, "tonelliShanks");
  let i = r - pt, a = 0;
  for (; i % Is === qt; )
    i /= Is, a++;
  let o = Is;
  const c = kc(r);
  for (; xc(c, o) === 1; )
    if (o++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  if (a === 1)
    return i2;
  let d = c.pow(o, i);
  const p = (i + pt) / Is;
  return function(g, y) {
    const x = g;
    if (x.is0(y))
      return y;
    if (xc(x, y) !== 1)
      throw new Error("Cannot find square root");
    let v = a, k = x.mul(x.ONE, d), E = x.pow(y, i), C = x.pow(y, p);
    for (; !x.eql(E, x.ONE); ) {
      if (x.is0(E))
        throw new Error("Cannot find square root: probably non-prime P");
      let b = 1, T = x.sqr(E);
      for (; !x.eql(T, x.ONE); )
        if (b++, T = x.sqr(T), b === v)
          throw new Error("Cannot find square root");
      const F = pt << BigInt(v - b - 1), G = x.pow(k, F);
      v = b, k = x.sqr(G), E = x.mul(E, k), C = x.mul(C, G);
    }
    return C;
  };
}
function rv(r) {
  return tf(r, "Fp.sqrt"), r % Jd === t2 ? i2 : r % r2 === n2 ? tv : r % s2 === Xx ? nv(r) : l2(r);
}
const sv = (r, i) => (Rt(r, i) & pt) === pt, ov = [
  "create",
  "isValid",
  "is0",
  "neg",
  "inv",
  "sqrt",
  "sqr",
  "eql",
  "add",
  "sub",
  "mul",
  "pow",
  "div",
  "addN",
  "subN",
  "mulN",
  "sqrN"
];
function Sl(r) {
  if (xi(r, "field"), typeof r.ORDER != "bigint")
    throw new TypeError('param "ORDER" is invalid: expected bigint, got ' + typeof r.ORDER);
  gc(r.BYTES, "BYTES"), gc(r.BITS, "BITS");
  for (const i of ov)
    xl(r[i], "field." + i);
  if (r.BYTES < 1 || r.BITS < 1)
    throw new Error("invalid field: expected BYTES/BITS > 0");
  if (r.ORDER <= pt)
    throw new Error("invalid field: expected ORDER > 1, got " + r.ORDER);
  return r;
}
function a2(r, i, a = !1) {
  Sl(r), Xm(i, "nums"), fn(a, "passZero");
  const o = r, c = new Array(i.length).fill(a ? o.ZERO : void 0), d = i.reduce((m, g, y) => o.is0(g) ? m : (c[y] = m, o.mul(m, g)), o.ONE), p = o.inv(d);
  return i.reduceRight((m, g, y) => o.is0(g) ? m : (c[y] = o.mul(m, c[y]), o.mul(m, g)), p), c;
}
function xc(r, i) {
  Sl(r);
  const a = r;
  tf(a.ORDER, "FpLegendre");
  const o = (a.ORDER - pt) / Is, c = a.pow(i, o), d = a.eql(c, a.ONE), p = a.eql(c, a.ZERO), m = a.eql(c, a.neg(a.ONE));
  if (!d && !p && !m)
    throw new Error("invalid Legendre symbol result");
  return d ? 1 : p ? 0 : -1;
}
function iv(r, i) {
  if (i !== void 0 && _l(i), r <= qt)
    throw new Error("invalid n length: expected positive n, got " + r);
  if (i !== void 0 && i < 1)
    throw new Error("invalid n length: expected positive bit length, got " + i);
  const a = Xd(r);
  if (i !== void 0 && i < a)
    throw new Error(`invalid n length: expected nBitLength (${i}) >= bitLen(n) (${a})`);
  const o = i !== void 0 ? i : a, c = Math.ceil(o / 8);
  return { nBitLength: o, nByteLength: c };
}
const $1 = /* @__PURE__ */ new WeakMap();
class W1 {
  ORDER;
  BITS;
  BYTES;
  isLE;
  ZERO = qt;
  ONE = pt;
  _lengths;
  _mod;
  constructor(i, a = {}) {
    if (i <= pt)
      throw new Error("invalid field: expected ORDER > 1, got " + i);
    let o;
    this.isLE = !1, lr(a, {}, {
      BITS: "number",
      sqrt: "function",
      isLE: "boolean",
      allowedLengths: "object",
      modFromBytes: "boolean"
    });
    const c = ot(a, "BITS"), d = ot(a, "sqrt"), p = ot(a, "isLE"), m = ot(a, "allowedLengths"), g = ot(a, "modFromBytes");
    typeof c == "number" && (o = c), typeof d == "function" && Object.defineProperty(this, "sqrt", { value: d, enumerable: !0 }), typeof p == "boolean" && (this.isLE = p), m && (this._lengths = Object.freeze(m.slice())), typeof g == "boolean" && (this._mod = g);
    const { nBitLength: y, nByteLength: x } = iv(i, o);
    if (x > 2048)
      throw new Error("invalid field: expected ORDER of <= 2048 bytes");
    this.ORDER = i, this.BITS = y, this.BYTES = x, Object.freeze(this);
  }
  create(i) {
    return Rt(i, this.ORDER);
  }
  isValid(i) {
    if (typeof i != "bigint")
      throw new TypeError("invalid field element: expected bigint, got " + typeof i);
    return qt <= i && i < this.ORDER;
  }
  is0(i) {
    return i === qt;
  }
  // is valid and invertible
  isValidNot0(i) {
    return !this.is0(i) && this.isValid(i);
  }
  isOdd(i) {
    return (i & pt) === pt;
  }
  neg(i) {
    return Rt(-i, this.ORDER);
  }
  eql(i, a) {
    return i === a;
  }
  sqr(i) {
    return Rt(i * i, this.ORDER);
  }
  add(i, a) {
    return Rt(i + a, this.ORDER);
  }
  sub(i, a) {
    return Rt(i - a, this.ORDER);
  }
  mul(i, a) {
    return Rt(i * a, this.ORDER);
  }
  pow(i, a) {
    return o2(i, a, this.ORDER);
  }
  div(i, a) {
    return Rt(i * q1(a, this.ORDER), this.ORDER);
  }
  // Same as above, but doesn't normalize
  sqrN(i) {
    return i * i;
  }
  addN(i, a) {
    return i + a;
  }
  subN(i, a) {
    return i - a;
  }
  mulN(i, a) {
    return i * a;
  }
  inv(i) {
    return q1(i, this.ORDER);
  }
  sqrt(i) {
    let a = $1.get(this);
    return a || $1.set(this, a = rv(this.ORDER)), a(this, i);
  }
  toBytes(i) {
    return this.isLE ? Jm(i, this.BYTES) : Kd(i, this.BYTES);
  }
  fromBytes(i, a = !1) {
    yt(i), fn(a, "skipValidation");
    const { _lengths: o, BYTES: c, isLE: d, ORDER: p, _mod: m } = this;
    if (o) {
      if (i.length < 1 || !o.includes(i.length) || i.length > c)
        throw new Error("Field.fromBytes: expected " + o + " bytes, got " + i.length);
      const y = new Uint8Array(c);
      y.set(i, d ? 0 : y.length - i.length), i = y;
    }
    if (i.length !== c)
      throw new Error("Field.fromBytes: expected " + c + " bytes, got " + i.length);
    let g = d ? bl(i) : Ei(i);
    if (m && (g = Rt(g, p)), !a && !this.isValid(g))
      throw new Error("invalid field element: outside of range 0..ORDER");
    return g;
  }
  // TODO: we don't need it here, move out to separate fn
  invertBatch(i) {
    return a2(this, i, !0);
  }
  // We can't move this out because Fp6, Fp12 implement it
  // and it's unclear what to return in there.
  cmov(i, a, o) {
    return fn(o, "condition"), o ? a : i;
  }
}
function kc(r, i = {}) {
  return Object.freeze(W1.prototype), new W1(r, i);
}
function c2(r) {
  if (typeof r != "bigint")
    throw new Error("field order must be bigint");
  if (r <= pt)
    throw new Error("field order must be greater than 1");
  const i = Xd(r - pt);
  return Math.ceil(i / 8);
}
function nf(r) {
  const i = c2(r);
  return i + Math.ceil(i / 2);
}
function u2(r, i, a = !1) {
  yt(r), fn(a, "isLE");
  const o = r.length, c = c2(i), d = Math.max(nf(i), 16);
  if (o < d || o > 1024)
    throw new Error("expected " + d + "-1024 bytes of input, got " + o);
  const p = a ? bl(r) : Ei(r), m = Rt(p, i - pt) + pt;
  return a ? Jm(m, c) : Kd(m, c);
}
const rf = /* @__PURE__ */ BigInt(0), El = /* @__PURE__ */ BigInt(1), lv = /* @__PURE__ */ BigInt(4), ud = 16, V1 = 128, av = 5, Z1 = 2 ** 31;
function Ci(r) {
  const i = r;
  if (typeof i != "function")
    throw new TypeError('"Point" expected constructor, got type=' + typeof r);
  xl(i.fromAffine, "Point.fromAffine"), xl(i.fromBytes, "Point.fromBytes"), xl(i.fromHex, "Point.fromHex"), xi(i.BASE, "Point.BASE"), xi(i.ZERO, "Point.ZERO"), Sl(i.Fp), Sl(i.Fn);
}
function d2(r, i) {
  Ci(r), h2(i, r);
  const a = a2(r.Fp, i.map((o) => o.Z));
  return i.map((o, c) => r.fromAffine(o.toAffine(a[c])));
}
function cv(r, i, a = 1) {
  if (_l(r, "windowSize"), r < a || r > i)
    throw new RangeError("invalid window size, expected [" + a + ".." + i + "], got W=" + r);
}
function uv(r, i) {
  const a = r * (4 * i + 128);
  if (a > Z1)
    throw new RangeError("invalid window size: table would need ~" + Math.ceil(a / 2 ** 20) + " MiB, max " + Z1 / 2 ** 20 + " MiB");
}
function f2(r, i) {
  if (r !== void 0) {
    xl(r, "randomBytes");
    try {
      const a = r(i);
      if (!Rl(a) || a.length !== i)
        return;
    } catch {
      return;
    }
    return r;
  }
}
function h2(r, i) {
  Xm(r, "points"), r.forEach((a, o) => {
    if (!(a instanceof i))
      throw new Error("invalid point at index " + o);
  });
}
function dv(r, i, a) {
  if (!Array.isArray(r))
    throw new Error("array of scalars expected");
  r.forEach((o, c) => {
    if (!(a === void 0 ? i.isValid(o) : No(o) && o < a))
      throw new Error("invalid scalar at index " + c);
  });
}
const p2 = /* @__PURE__ */ new WeakMap();
function dd(r) {
  return p2.get(r) || 1;
}
function fv(r, i) {
  const a = r.double(), o = [r];
  for (let c = 1; c < i; c++)
    o.push(o[c - 1].add(a));
  return o;
}
function hv(r, i) {
  const a = 2 ** i, o = a / 2, c = BigInt(a - 1), d = [];
  for (; r > rf; ) {
    let p = 0;
    r & El && (p = Number(r & c), p >= o && (p -= a), r -= BigInt(p)), d.push(p), r >>= El;
  }
  return d;
}
function pv(r, i, a) {
  const o = 2 ** i, c = o / 2, d = BigInt(o - 1), p = BigInt(i), m = [];
  for (let g = 0; g < a; g++) {
    let y = Number(r & d);
    r >>= p, y > c && (y -= o, r += El), m.push(y);
  }
  if (r !== rf)
    throw new Error("invalid wnaf");
  return m;
}
function mv(r, i, a) {
  let o = 0;
  for (const d of a)
    o = Math.max(o, d.length);
  let c = r;
  for (let d = o - 1; d >= 0; d--) {
    d !== o - 1 && (c = c.double());
    for (let p = 0; p < a.length; p++) {
      const m = a[p][d];
      if (m) {
        const g = i[p][Math.abs(m) - 1 >> 1];
        c = c.add(m < 0 ? g.negate() : g);
      }
    }
  }
  return c;
}
class m2 {
  Point;
  BASE;
  ZERO;
  randomBytes;
  wnafPrecomputes = /* @__PURE__ */ new WeakMap();
  baseCanBeBlinded;
  bits;
  // Parametrized with a given Point class (not individual point)
  constructor(i, a) {
    Ci(i), this.randomBytes = f2(a, ud), this.Point = i, this.BASE = i.BASE, this.ZERO = i.ZERO, this.bits = i.Fn.BITS;
  }
  /**
   * Creates a signed fixed-window wNAF precomputation table: for every window w, the
   * multiples `[1..2^(W−1)]⋅2^(w⋅W)⋅P`, flattened. All doublings are baked into the table,
   * so cached multiplication is additions-only. `windows = ceil(bits/W) + 1`: the extra
   * window absorbs the final carry of signed-digit recoding.
   * For a 256-bit curve and W=6, the table is 44⋅32 = 1408 points.
   * @param point - Point instance
   * @param W - window size
   * @param bits - scalar bitlength the table must cover
   */
  buildWnafTable(i, a, o) {
    const c = Math.ceil(o / a) + 1, d = 2 ** (a - 1), p = [];
    let m = i;
    for (let g = 0; g < c; g++) {
      let y = m;
      for (let x = 0; x < d; x++)
        p.push(y), y = y.add(m);
      m = p[p.length - 1].double();
    }
    return { W: a, bits: o, windows: c, comp: p };
  }
  /**
   * Implements ec multiplication using precomputed signed fixed-window wNAF tables.
   * Constant-time: fixed window count with one table addition per window — zero digits feed
   * the fake accumulator — and no doublings; the lookup scans the whole window slice.
   * Scalar bounds are validated by the public entry points ({@link ScalarMultiplier.mulCT},
   * {@link ScalarMultiplier.mulCTBlinded}, {@link ScalarMultiplier.mulUnsafe});
   * signedWindowDigits throws if `n` exceeds the table.
   * @returns real and fake (for const-time) points
   */
  wnafCachedCT(i, a) {
    const { W: o, windows: c, comp: d } = i, p = 2 ** (o - 1), m = pv(a, o, c);
    let g = this.ZERO, y = this.BASE;
    for (let x = 0; x < c; x++) {
      const v = m[x], k = x * p, E = Math.abs(v) - 1;
      let C = d[k];
      for (let T = 1; T < p; T++)
        C = T === E ? d[k + T] : C;
      const b = C.negate();
      v === 0 ? y = y.add(d[k]) : g = g.add(v < 0 ? b : C);
    }
    return { p: g, f: y };
  }
  // Cache key is point identity plus (W, bits); at most two entries exist per point (public-width
  // `Fn.BITS` and blinded `Fn.BITS + BLIND_BITS`). Callers must not reuse the same point with
  // incompatible `transform(...)` layouts and expect a separate cache entry.
  getWnafPrecomputes(i, a, o, c) {
    let d = this.wnafPrecomputes.get(a), p = d?.find((m) => m.W === i && m.bits === o);
    return p || (p = this.buildWnafTable(a, i, o), typeof c == "function" && (p = { ...p, comp: c(p.comp) }), d || (d = [], this.wnafPrecomputes.set(a, d)), d.push(p)), p;
  }
  assertPoint(i) {
    if (!(i instanceof this.Point))
      throw new TypeError('"point" expected Point instance, got type=' + typeof i);
  }
  // Shared prologue of the constant-time entry points. Rejects scalar 0: in key/signature-style
  // callers a zero scalar means broken upstream plumbing, and concrete Points already reject it.
  // Uses inRange instead of Fn.isValidNot0: validateField() only certifies the arithmetic subset.
  validateMulInput(i, a) {
    if (this.assertPoint(i), !e2(a, El, this.Point.Fn.ORDER))
      throw new Error("invalid scalar");
  }
  // Constant-time dispatch shared by mulCT / mulCTBlinded. Un-precomputed points (W===1, e.g.
  // ECDH peer keys) skip building a throwaway cached table in favor of a small fixed-window
  // multiply. `n` must be < 2^bits.
  runCT(i, a, o, c) {
    const d = dd(i);
    return d === 1 ? this.fixedWindowCT(i, a, o) : this.wnafCachedCT(this.getWnafPrecomputes(d, i, o, c), a);
  }
  mulCT(i, a, o) {
    return this.validateMulInput(i, a), this.runCT(i, a, this.bits, o);
  }
  mulCTBlinded(i, a, o) {
    if (this.validateMulInput(i, a), this.randomBytes === void 0)
      throw new Error("randomBytes is required for scalar blinding");
    const c = this.Point.Fn.BITS + V1, d = this.randomBytes(ud);
    if (!Rl(d) || d.length !== ud)
      throw new Error("randomBytes returned invalid byte array");
    d[0] = d[0] & 63 | 128;
    const p = a + Ei(d) * this.Point.Fn.ORDER;
    return this.runCT(i, p, c, o);
  }
  /**
   * Constant-time multiplication `n*point` for an un-precomputed point, via a small fixed window.
   * A cached wNAF table only pays off when reused; a flat 2^FW_WINDOW table (`size-1` adds) is
   * far cheaper to build for a single use. The point-operation sequence is independent of `n`:
   * build the table, then per window exactly FW_WINDOW doublings, a data-oblivious scan over
   * every table entry, and one addition (adds the identity when the window digit is 0 — never
   * skipped).
   *
   * `n` must be `< 2^bits`. Assumes complete addition (adding the identity costs the same as any
   * add), which holds for the Weierstrass/Edwards point types used here. The table is left in
   * projective form (no normalizeZ): normalizing this small a table costs more than the
   * mixed-add savings it would buy for a single multiply.
   * @returns real point `p`; `f` duplicates it only to match {@link wnafCachedCT}'s return shape
   * (this path needs no fake accumulator — its op-count is already scalar-independent).
   */
  fixedWindowCT(i, a, o) {
    const c = av, d = 1 << c, p = Qd(c), m = new Array(d);
    m[0] = this.ZERO;
    for (let x = 1; x < d; x++)
      m[x] = m[x - 1].add(i);
    const g = Math.ceil(o / c);
    let y = this.ZERO;
    for (let x = g - 1; x >= 0; x--) {
      if (x !== g - 1)
        for (let E = 0; E < c; E++)
          y = y.double();
      const v = Number(a >> BigInt(x * c) & p);
      let k = m[0];
      for (let E = 1; E < d; E++)
        k = E === v ? m[E] : k;
      y = y.add(k);
    }
    return { p: y, f: y };
  }
  shouldBlind(i, a) {
    return this.randomBytes === void 0 ? !1 : a === El ? !0 : i !== this.BASE ? !1 : (this.baseCanBeBlinded === void 0 && (this.baseCanBeBlinded = this.mulUnsafe(this.BASE, this.Point.Fn.ORDER).is0()), this.baseCanBeBlinded);
  }
  mulSecret(i, a, o, c) {
    return this.shouldBlind(i, o) ? this.mulCTBlinded(i, a, c) : this.mulCT(i, a, c);
  }
  mulUnsafe(i, a, o) {
    if (this.assertPoint(i), !No(a))
      throw new Error("invalid scalar");
    const c = dd(i);
    if (c === 1 || a >= this.Point.Fn.ORDER)
      return Rd(this.Point, [i], [a], !0);
    const d = this.getWnafPrecomputes(c, i, this.bits, o);
    return this.wnafCachedCT(d, a).p;
  }
  // Remembers the window size used for precomputed wNAF multiplication of the given point
  // and drops any previously built tables. Usually only the base point is precomputed.
  // W=1 resets the point to the un-precomputed (table-less) paths.
  // W is additionally capped so tables stay under ~2 GiB ({@link TABLE_BYTES_MAX}).
  setWindowSize(i, a) {
    this.assertPoint(i), cv(a, this.bits);
    const o = Math.ceil((this.bits + V1) / a) + 1;
    uv(o * 2 ** (a - 1), this.Point.Fp.BYTES), p2.set(i, a), this.wnafPrecomputes.delete(i);
  }
  // True when a window size is set: tables themselves are built lazily on first multiply.
  hasWindowSize(i) {
    return dd(i) !== 1;
  }
}
function Rd(r, i, a, o = !1) {
  if (Ci(r), h2(i, r), fn(o, "allowOversized"), dv(a, r.Fn, o ? r.Fn.ORDER ** lv : void 0), i.length !== a.length)
    throw new Error("arrays of points and scalars must have equal length");
  const c = i.map((p) => fv(p, 4)), d = a.map((p) => hv(p, 4));
  return mv(r.ZERO, c, d);
}
function Y1(r, i, a) {
  if (i) {
    if (i.ORDER !== r)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    return Sl(i), i;
  } else
    return kc(r, { isLE: a });
}
function g2(r, i, a = {}, o) {
  if (r !== "weierstrass" && r !== "edwards")
    throw new Error('expected curve type "weierstrass" or "edwards"');
  if (o === void 0 && (o = r === "edwards"), !i || typeof i != "object")
    throw new Error(`expected valid ${r} CURVE object`);
  lr(a);
  const c = r === "weierstrass" ? "b" : "d", d = {};
  for (const g of ["p", "n", "h", "Gx", "Gy", "a", c]) {
    const y = ot(i, g);
    y !== void 0 && (d[g] = y);
  }
  for (const g of ["p", "n", "h"]) {
    const y = d[g];
    if (!(No(y) && y !== rf))
      throw new Error(`CURVE.${g} must be positive bigint`);
  }
  const p = Y1(d.p, ot(a, "Fp"), o), m = Y1(d.n, ot(a, "Fn"), o);
  for (const g of ["Gx", "Gy", "a", c])
    if (!p.isValid(d[g]))
      throw new Error(`CURVE.${g} must be valid field element of CURVE.Fp`);
  return i = Object.freeze({ ...i, ...d }), { CURVE: i, Fp: p, Fn: m };
}
function y2(r, i) {
  return function(o) {
    const c = r(o);
    return { secretKey: c, publicKey: i(c) };
  };
}
const Ha = /* @__PURE__ */ BigInt(0), fl = /* @__PURE__ */ BigInt(1), qa = /* @__PURE__ */ BigInt(2), gv = /* @__PURE__ */ BigInt(4), G1 = /* @__PURE__ */ BigInt(8);
function yv(r, i, a, o) {
  const c = r.sqr(a), d = r.sqr(o), p = r.add(r.mul(i.a, c), d), m = r.add(r.ONE, r.mul(i.d, r.mul(c, d)));
  return r.eql(p, m);
}
function xv(r, i = {}) {
  lr(i, {}, { FpFnLE: "boolean" }, "extraOpts");
  const a = i, o = g2("edwards", r, a, ot(a, "FpFnLE")), { Fp: c, Fn: d } = o;
  let p = o.CURVE;
  const { h: m } = p;
  if (xc(c, p.a) !== 1)
    throw new Error("edwards: CURVE.a must be a square in Fp for complete addition formulas");
  if (xc(c, p.d) !== -1)
    throw new Error("edwards: CURVE.d must be a non-square in Fp for complete addition formulas");
  lr(a, {}, { uvRatio: "function", randomBytes: "function" });
  const g = ot(a, "randomBytes") ?? Al, y = ot(a, "uvRatio"), x = qa << BigInt(c.BYTES * 8) - fl;
  if (!c.isLE)
    throw new RangeError("edwards: Fp must be little-endian");
  if (c.ORDER >= x >> fl)
    throw new RangeError("edwards: Fp needs a spare top bit for the sign of x, use wider Fp");
  function v($) {
    if (!c.isOdd)
      throw new Error("Field does not have .isOdd()");
    return c.isOdd($);
  }
  const k = y === void 0 ? ($, V) => {
    try {
      return { isValid: !0, value: c.sqrt(c.div($, V)) };
    } catch {
      return { isValid: !1, value: Ha };
    }
  } : y;
  if (!yv(c, p, p.Gx, p.Gy))
    throw new Error("bad curve params: generator point");
  const E = c.eql(p.a, c.neg(c.ONE)) ? ($) => c.neg($) : c.eql(p.a, c.ONE) ? ($) => $ : ($) => c.mul(p.a, $);
  function C($, V, _ = !1) {
    const J = _ ? fl : Ha;
    return yc("coordinate " + $, V, J, c.ORDER), V;
  }
  function b($) {
    if (!($ instanceof T))
      throw new Error("EdwardsPoint expected");
  }
  class T {
    static BASE = new T(p.Gx, p.Gy, c.ONE, c.mul(p.Gx, p.Gy));
    static ZERO = new T(c.ZERO, c.ONE, c.ONE, c.ZERO);
    static Fp = c;
    static Fn = d;
    X;
    Y;
    Z;
    T;
    constructor(V, _, J, te) {
      this.X = C("x", V), this.Y = C("y", _), this.Z = C("z", J, !0), this.T = C("t", te), Object.freeze(this);
    }
    static CURVE() {
      return p;
    }
    /**
     * Create one extended Edwards point from affine coordinates.
     * Does NOT validate that the point is on-curve or torsion-free.
     * Use `.assertValidity()` on adversarial inputs.
     */
    static fromAffine(V) {
      if (V instanceof T)
        throw new Error("extended point not allowed");
      const { x: _, y: J } = V || {};
      return C("x", _), C("y", J), new T(_, J, c.ONE, c.mul(_, J));
    }
    // Uses algo from RFC8032 5.1.3.
    static fromBytes(V, _ = !1) {
      const J = c.BYTES, { a: te, d: Z } = p;
      V = So(yt(V, J, "point")), fn(_, "zip215");
      const X = So(V), z = V[J - 1];
      X[J - 1] = z & -129;
      const U = bl(X), H = _ ? x : c.ORDER;
      yc("point.y", U, Ha, H);
      const ue = c.sqr(U), se = c.sub(ue, c.ONE), O = c.sub(c.mulN(Z, ue), te);
      let { isValid: R, value: W } = k(se, O);
      if (!R)
        throw new RangeError("bad point: invalid y coordinate");
      const I = v(W), Y = (z & 128) !== 0;
      if (!_ && c.is0(W) && Y)
        throw new RangeError("bad point: x=0 and x_0=1");
      return Y !== I && (W = c.neg(W)), T.fromAffine({ x: W, y: _ ? c.create(U) : U });
    }
    static fromHex(V, _ = !1) {
      return T.fromBytes(pc(V), _);
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    precompute(V = 6, _ = !0) {
      return fn(_, "isLazy"), G.setWindowSize(this, V), _ || this.multiply(qa), this;
    }
    // Useful in fromAffine() - not for fromBytes(), which always created valid points.
    assertValidity() {
      const V = this, { a: _, d: J } = p;
      if (V.is0())
        throw new RangeError("bad point: ZERO");
      const { X: te, Y: Z, Z: X, T: z } = V, U = c.sqr(te), H = c.sqr(Z), ue = c.sqr(X), se = c.sqr(ue), O = c.mul(U, _), R = c.mul(c.add(O, H), ue), W = c.add(se, c.mul(J, c.mul(U, H)));
      if (!c.eql(R, W))
        throw new RangeError("bad point: equation left != right (1)");
      const I = c.mul(te, Z), Y = c.mul(X, z);
      if (!c.eql(I, Y))
        throw new RangeError("bad point: equation left != right (2)");
    }
    // Compare one point to another.
    equals(V) {
      b(V);
      const { X: _, Y: J, Z: te } = this, { X: Z, Y: X, Z: z } = V, U = c.mul(_, z), H = c.mul(Z, te), ue = c.mul(J, z), se = c.mul(X, te);
      return c.eql(U, H) && c.eql(ue, se);
    }
    is0() {
      return this.equals(T.ZERO);
    }
    negate() {
      return new T(c.neg(this.X), this.Y, this.Z, c.neg(this.T));
    }
    // Fast algo for doubling Extended Point.
    // https://hyperelliptic.org/EFD/g1p/auto-twisted-extended.html#doubling-dbl-2008-hwcd
    // Cost: 4M + 4S + 1*a + 6add + 1*2.
    double() {
      const { X: V, Y: _, Z: J } = this, te = c.sqr(V), Z = c.sqr(_), X = c.mul(c.sqr(J), qa), z = E(te), U = c.addN(V, _), H = c.sub(c.subN(c.sqr(U), te), Z), ue = c.addN(z, Z), se = c.subN(ue, X), O = c.subN(z, Z), R = c.mul(H, se), W = c.mul(ue, O), I = c.mul(H, O), Y = c.mul(se, ue);
      return new T(R, W, Y, I);
    }
    // Fast algo for adding 2 Extended Points.
    // https://hyperelliptic.org/EFD/g1p/auto-twisted-extended.html#addition-add-2008-hwcd
    // Cost: 9M + 1*a + 1*d + 7add.
    add(V) {
      b(V);
      const { d: _ } = p, { X: J, Y: te, Z, T: X } = this, { X: z, Y: U, Z: H, T: ue } = V, se = c.mul(J, z), O = c.mul(te, U), R = c.mul(c.mulN(X, _), ue), W = c.mul(Z, H), I = c.sub(c.subN(c.mulN(c.addN(J, te), c.addN(z, U)), se), O), Y = c.subN(W, R), ne = c.addN(W, R), S = c.sub(O, E(se)), L = c.mul(I, Y), M = c.mul(ne, S), B = c.mul(I, S), K = c.mul(Y, ne);
      return new T(L, M, K, B);
    }
    subtract(V) {
      return b(V), this.add(V.negate());
    }
    // Constant-time multiplication.
    multiply(V) {
      if (!d.isValidNot0(V))
        throw new RangeError("invalid scalar: expected 1 <= sc < curve.n");
      const { p: _, f: J } = G.mulSecret(this, V, m, F);
      return F([_, J])[0];
    }
    // Non-constant-time multiplication. Uses double-and-add algorithm.
    // It's faster, but should only be used when you don't care about
    // an exposed private key e.g. sig verification.
    // Keeps the same subgroup-scalar contract: 0 is allowed for public-scalar callers, but
    // n and larger values are rejected instead of being reduced mod n to the identity point.
    multiplyUnsafe(V) {
      if (!d.isValid(V))
        throw new RangeError("invalid scalar: expected 0 <= sc < curve.n");
      return V === Ha ? T.ZERO : this.is0() || V === fl ? this : G.mulUnsafe(this, V, F);
    }
    // Checks if point is of small order.
    // If you add something to small order point, you will have "dirty"
    // point with torsion component.
    // Clears cofactor and checks if the result is 0.
    isSmallOrder() {
      return this.clearCofactor().is0();
    }
    // Multiplies point by curve order and checks if the result is 0.
    // Returns `false` is the point is dirty.
    isTorsionFree() {
      return G.mulUnsafe(this, p.n).is0();
    }
    // Converts Extended point to default (x, y) coordinates.
    // Can accept precomputed Z^-1 - for example, from invertBatch.
    toAffine(V) {
      const _ = this;
      let J = V;
      if (J != null && typeof J != "bigint")
        throw new TypeError('"invertedZ" expected bigint, got type=' + typeof J);
      const { X: te, Y: Z, Z: X } = _, z = _.is0();
      J == null && (J = z ? c.create(G1) : c.inv(X));
      const U = c.mul(te, J), H = c.mul(Z, J), ue = c.mul(X, J);
      if (z)
        return { x: c.ZERO, y: c.ONE };
      if (!c.eql(ue, c.ONE))
        throw new Error("invZ was invalid");
      return { x: U, y: H };
    }
    clearCofactor() {
      return m === fl ? this : m === qa ? this.double() : m === gv ? this.double().double() : m === G1 ? this.double().double().double() : this.multiplyUnsafe(m);
    }
    toBytes() {
      const { x: V, y: _ } = this.toAffine(), J = c.toBytes(_);
      return J[J.length - 1] |= v(V) ? 128 : 0, J;
    }
    toHex() {
      return Yd(this.toBytes());
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  const F = ($) => d2(T, $), G = new m2(T, g);
  return G.bits >= 6 && T.BASE.precompute(6), Object.freeze(T.prototype), Object.freeze(T), T;
}
function vv(r, i, a = {}) {
  if (Ci(r), typeof i != "function")
    throw new Error('"hash" function param is required');
  const o = i, c = a;
  lr(c, {}, {
    adjustScalarBytes: "function",
    randomBytes: "function",
    domain: "function",
    prehash: "function",
    zip215: "boolean",
    mapToCurve: "function",
    toMontgomery: "function",
    toMontgomerySecret: "function"
  });
  const d = ot(c, "prehash"), { BASE: p, Fp: m, Fn: g } = r;
  if (!g.isLE)
    throw new RangeError("eddsa: Fn must be little-endian");
  const y = o.outputLen, x = 2 * m.BYTES;
  if (y !== void 0 && (gc(y, "hash.outputLen"), y !== x))
    throw new Error(`hash.outputLen must be ${x}, got ${y}`);
  const v = ot(c, "randomBytes") ?? Al, k = ot(c, "toMontgomery"), E = ot(c, "toMontgomerySecret"), C = ot(c, "adjustScalarBytes"), b = C === void 0 ? (R) => R : C, T = ot(c, "domain"), F = T === void 0 ? (R, W, I) => {
    if (fn(I, "phflag"), W.length || I)
      throw new Error("Contexts/pre-hash are not supported");
    return R;
  } : T;
  function G(R) {
    return g.create(bl(R));
  }
  function $(R) {
    const W = U.secretKey;
    yt(R, U.secretKey, "secretKey");
    const I = yt(o(R), 2 * W, "hashedSecretKey"), Y = b(I.slice(0, W)), ne = I.slice(W, 2 * W), S = G(Y);
    return { head: Y, prefix: ne, scalar: S };
  }
  function V(R) {
    const { head: W, prefix: I, scalar: Y } = $(R), ne = p.multiply(Y), S = ne.toBytes();
    return { head: W, prefix: I, scalar: Y, point: ne, pointBytes: S };
  }
  function _(R) {
    return V(R).pointBytes;
  }
  function J(R = Uint8Array.of(), ...W) {
    const I = Ir(...W);
    return G(o(F(I, yt(R, void 0, "context"), !!d)));
  }
  function te(R, W, I = {}) {
    lr(I, {}, {}, "options"), R = So(yt(R, void 0, "message"));
    let Y = ot(I, "context");
    Y !== void 0 && (Y = So(yt(Y, void 0, "context"))), d && (R = d(R));
    const { prefix: ne, scalar: S, pointBytes: L } = V(W), M = J(Y, ne, R), B = p.multiply(M).toBytes(), K = J(Y, B, L, R), re = g.create(M + K * S);
    if (!g.isValid(re))
      throw new Error("sign failed: invalid s");
    const oe = Ir(B, g.toBytes(re));
    return yt(oe, U.signature, "result");
  }
  const Z = {
    zip215: ot(c, "zip215")
  };
  function X(R, W, I, Y = Z) {
    lr(Y);
    const ne = ot(Y, "context"), S = ot(Y, "zip215"), L = S === void 0 ? !!Z.zip215 : S, M = U.signature;
    R = So(yt(R, M, "signature")), W = yt(W, void 0, "message"), I = So(yt(I, U.publicKey, "publicKey")), L !== void 0 && fn(L, "zip215"), F(Uint8Array.of(), ne === void 0 ? Uint8Array.of() : yt(ne, void 0, "context"), !!d), d && (W = d(W));
    const B = M / 2, K = R.subarray(0, B), re = bl(R.subarray(B, M));
    let oe, de, ce;
    try {
      oe = r.fromBytes(I, L), de = r.fromBytes(K, L), ce = p.multiplyUnsafe(re);
    } catch {
      return !1;
    }
    if (!L && oe.isSmallOrder())
      return !1;
    const ge = J(ne, K, I, W);
    return de.add(oe.multiplyUnsafe(ge)).subtract(ce).clearCofactor().is0();
  }
  const z = m.BYTES, U = {
    secretKey: z,
    publicKey: z,
    signature: 2 * z,
    seed: z
  };
  function H(R) {
    return R = R === void 0 ? v(U.seed) : R, yt(R, U.seed, "seed");
  }
  function ue(R) {
    return Rl(R) && R.length === U.secretKey;
  }
  function se(R, W) {
    W !== void 0 && fn(W, "zip215");
    try {
      return !!r.fromBytes(R, W === void 0 ? Z.zip215 : W);
    } catch {
      return !1;
    }
  }
  const O = {
    getExtendedPublicKey: V,
    randomSecretKey: H,
    isValidSecretKey: ue,
    isValidPublicKey: se,
    /** Converts an Edwards public key to a companion Montgomery public key. */
    toMontgomery(R) {
      if (k === void 0)
        throw new Error("Montgomery conversion is not supported for this curve");
      return k(r.fromBytes(R));
    },
    toMontgomerySecret(R) {
      if (E === void 0)
        throw new Error("Montgomery conversion is not supported for this curve");
      return E(R);
    }
  };
  return Object.freeze(U), Object.freeze(O), Object.freeze({
    keygen: y2(H, _),
    getPublicKey: _,
    sign: te,
    verify: X,
    utils: O,
    Point: r,
    lengths: U
  });
}
const Ad = /* @__PURE__ */ BigInt(1), K1 = /* @__PURE__ */ BigInt(2), wv = /* @__PURE__ */ BigInt(5), kv = /* @__PURE__ */ BigInt(8), sf = /* @__PURE__ */ BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffed"), jv = {
  p: sf,
  n: BigInt("0x1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3ed"),
  h: kv,
  a: BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffec"),
  d: BigInt("0x52036cee2b6ffe738cc740797779e89800700a4d4141d8ab75eb4dca135978a3"),
  Gx: BigInt("0x216936d3cd6e53fec0a4e231fdd6dc5c692cc7609525a7b2c9562d608f25d51a"),
  Gy: BigInt("0x6666666666666666666666666666666666666666666666666666666666666658")
};
function bv(r) {
  const i = BigInt(10), a = BigInt(20), o = BigInt(40), c = BigInt(80), d = sf, m = r * r % d * r % d, g = Lt(m, K1, d) * m % d, y = Lt(g, Ad, d) * r % d, x = Lt(y, wv, d) * y % d, v = Lt(x, i, d) * x % d, k = Lt(v, a, d) * v % d, E = Lt(k, o, d) * k % d, C = Lt(E, c, d) * E % d, b = Lt(C, c, d) * E % d, T = Lt(b, i, d) * x % d;
  return { pow_p_5_8: Lt(T, K1, d) * r % d, b2: m };
}
function x2(r) {
  return r[0] &= 248, r[31] &= 127, r[31] |= 64, r;
}
const X1 = /* @__PURE__ */ BigInt("19681161376707505956807079304988542015446066515923890162744021073123829784752");
function Sv(r, i) {
  const a = sf, o = Rt(i * i * i, a), c = Rt(o * o * i, a), d = bv(r * c).pow_p_5_8;
  let p = Rt(r * o * d, a);
  const m = Rt(i * p * p, a), g = p, y = Rt(p * X1, a), x = m === r, v = m === Rt(-r, a), k = m === Rt(-r * X1, a);
  return x && (p = g), (v || k) && (p = y), sv(p, a) && (p = Rt(-p, a)), { isValid: x || v, value: p };
}
const of = /* @__PURE__ */ xv(jv, { uvRatio: Sv }), Q1 = of.Fp;
function Ev(r) {
  const { y: i } = r;
  return Q1.toBytes(Q1.div(Ad + i, Ad - i));
}
function Cv(r) {
  const i = of.Fp.BYTES;
  return Bt(r, i), x2(Km(r.subarray(0, i))).slice(0, i);
}
function Nv(r) {
  return vv(of, Km, Object.assign({ adjustScalarBytes: x2, toMontgomery: Ev, toMontgomerySecret: Cv, zip215: !0 }, r));
}
const Tv = /* @__PURE__ */ Nv({});
class J1 {
  oHash;
  iHash;
  blockLen;
  outputLen;
  canXOF = !1;
  finished = !1;
  destroyed = !1;
  constructor(i, a) {
    if (Vd(i), Bt(a, void 0, "key"), this.iHash = i.create(), typeof this.iHash.update != "function")
      throw new Error("expected Hash instance");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const o = this.blockLen, c = new Uint8Array(o);
    let d, p;
    try {
      if (a.length > o) {
        const m = i.create();
        try {
          d = new Uint8Array(Wd(m.outputLen)), m.update(a).digestInto(d);
        } finally {
          m.destroy();
        }
      }
      c.set(d ?? a);
      for (let m = 0; m < c.length; m++)
        c[m] ^= 54;
      this.iHash.update(c), this.oHash = p = i.create();
      for (let m = 0; m < c.length; m++)
        c[m] ^= 106;
      p.update(c);
    } catch (m) {
      throw this.iHash.destroy(), p?.destroy(), m;
    } finally {
      Si(c), d && Si(d);
    }
  }
  update(i) {
    return yl(this), this.iHash.update(i), this;
  }
  digestInto(i) {
    yl(this), Pm(i, this), this.finished = !0;
    const a = i.subarray(0, this.outputLen);
    this.iHash.digestInto(a), this.oHash.update(a), this.oHash.digestInto(a), this.destroy();
  }
  digest() {
    return yl(this), Rx(this);
  }
  _cloneInto(i) {
    const a = i;
    i ||= Object.create(Object.getPrototypeOf(this), {});
    const { oHash: o, iHash: c, finished: d, destroyed: p, blockLen: m, outputLen: g, canXOF: y } = this;
    return i = i, i.finished = d, i.destroyed = p, i.blockLen = m, i.outputLen = g, i.canXOF = y, i.oHash = o._cloneInto(a?.oHash), i.iHash = c._cloneInto(a?.iHash), i;
  }
  clone() {
    return this._cloneInto();
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
}
const Mv = /* @__PURE__ */ (() => {
  const r = ((i, a, o) => _x(new J1(i, a), o));
  return r.create = (i, a) => new J1(i, a), r;
})();
const Lv = /* @__PURE__ */ BigInt(0);
class _v extends Error {
  constructor(i = "") {
    super(i);
  }
}
const es = {
  // asn.1 DER encoding utils
  Err: _v,
  // Basic building block is TLV (Tag-Length-Value)
  _tlv: {
    encode: (r, i) => {
      const { Err: a } = es;
      if (gc(r, "tag"), r < 0 || r > 255)
        throw new a("tlv.encode: wrong tag");
      if (Zx(i, "data"), i.length & 1)
        throw new a("tlv.encode: unpadded data");
      const o = i.length / 2, c = Ua(o);
      if (c.length / 2 & 128)
        throw new a("tlv.encode: long form length too big");
      const d = o > 127 ? Ua(c.length / 2 | 128) : "";
      return Ua(r) + d + c + i;
    },
    // v - value, l - left bytes (unparsed)
    decode(r, i) {
      const { Err: a } = es;
      i = yt(i, void 0, "DER data");
      let o = 0;
      if (r < 0 || r > 255)
        throw new a("tlv.decode: wrong tag");
      if (i.length < 2 || i[o++] !== r)
        throw new a("tlv.decode: wrong tlv");
      const c = i[o++], d = !!(c & 128);
      let p = 0;
      if (!d)
        p = c;
      else {
        const g = c & 127;
        if (!g)
          throw new a("tlv.decode(long): indefinite length not supported");
        if (g > 4)
          throw new a("tlv.decode(long): byte length is too big");
        const y = i.subarray(o, o + g);
        if (y.length !== g)
          throw new a("tlv.decode: length bytes not complete");
        if (y[0] === 0)
          throw new a("tlv.decode(long): zero leftmost byte");
        for (const x of y)
          p = p << 8 | x;
        if (o += g, p < 128)
          throw new a("tlv.decode(long): not minimal encoding");
      }
      const m = i.subarray(o, o + p);
      if (m.length !== p)
        throw new a("tlv.decode: wrong value length");
      return { v: m, l: i.subarray(o + p) };
    }
  },
  // https://crypto.stackexchange.com/a/57734 Leftmost bit of first byte is 'negative' flag,
  // since we always use positive integers here. It must always be empty:
  // - add zero byte if exists
  // - if next byte doesn't have a flag, leading zero is not allowed (minimal encoding)
  _int: {
    encode(r) {
      const { Err: i } = es;
      if (Gd(r), r < Lv)
        throw new i("integer: negative integers are not allowed");
      let a = Ua(r);
      if (Number.parseInt(a[0], 16) & 8 && (a = "00" + a), a.length & 1)
        throw new i("unexpected DER parsing assertion: unpadded hex");
      return a;
    },
    decode(r) {
      const { Err: i } = es;
      if (r.length < 1)
        throw new i("invalid signature integer: empty");
      if (r[0] & 128)
        throw new i("invalid signature integer: negative");
      if (r.length > 1 && r[0] === 0 && !(r[1] & 128))
        throw new i("invalid signature integer: unnecessary leading zero");
      return Ei(r);
    }
  },
  toSig(r, i) {
    const { Err: a, _int: o, _tlv: c } = es;
    if (i !== void 0 && (_l(i, "maxScalarBytes"), i < 1))
      throw new a("invalid signature: maxScalarBytes must be positive");
    const d = yt(r, void 0, "signature"), { v: p, l: m } = c.decode(48, d);
    if (m.length)
      throw new a("invalid signature: left bytes after parsing");
    const { v: g, l: y } = c.decode(2, p), { v: x, l: v } = c.decode(2, y);
    if (v.length)
      throw new a("invalid signature: left bytes after parsing");
    if (i !== void 0 && (g.length > i || x.length > i))
      throw new a("invalid signature: integer too large");
    return { r: o.decode(g), s: o.decode(x) };
  },
  hexFromSig(r) {
    const { _tlv: i, _int: a } = es;
    lr(r, { r: "bigint", s: "bigint" }, {}, "sig");
    const o = i.encode(2, a.encode(r.r)), c = i.encode(2, a.encode(r.s)), d = o + c;
    return i.encode(48, d);
  }
}, fd = (Object.freeze(es._tlv), Object.freeze(es._int), Object.freeze(es));
const ep = (r, i) => (r + (r >= 0 ? i : -i) / v2) / i;
function Rv(r, i, a) {
  yc("scalar", r, ts, a);
  const [[o, c], [d, p]] = i, m = ep(p * r, a), g = ep(-c * r, a);
  let y = r - m * o - g * d, x = -m * c - g * p;
  const v = y < ts, k = x < ts;
  v && (y = -y), k && (x = -x);
  const E = Qd(Math.ceil(Xd(a) / 2)) + Eo;
  if (y < ts || y >= E || x < ts || x >= E)
    throw new Error("splitScalar (endomorphism): failed for k");
  return { k1neg: v, k1: y, k2neg: k, k2: x };
}
function zd(r) {
  if (typeof r != "string")
    throw new TypeError("Signature format must be a string, got type=" + typeof r);
  if (!["compact", "recovered", "der"].includes(r))
    throw new RangeError('Signature format must be "compact", "recovered", or "der"');
  return r;
}
function hd(r, i) {
  lr(r);
  const a = {};
  for (let o of Object.keys(i)) {
    const c = ot(r, o);
    a[o] = c === void 0 ? i[o] : c;
  }
  return fn(a.lowS, "lowS"), fn(a.prehash, "prehash"), a.format !== void 0 && zd(a.format), a;
}
const ts = /* @__PURE__ */ BigInt(0), Eo = /* @__PURE__ */ BigInt(1), v2 = /* @__PURE__ */ BigInt(2), $a = /* @__PURE__ */ BigInt(3), Av = /* @__PURE__ */ BigInt(4);
function zv(r, i = {}) {
  const a = g2("weierstrass", r, i), o = a.Fp, c = a.Fn;
  let d = a.CURVE;
  const { h: p, n: m } = d;
  lr(i, {}, {
    allowInfinityPoint: "boolean",
    clearCofactor: "function",
    isTorsionFree: "function",
    fromBytes: "function",
    toBytes: "function",
    endo: "object",
    randomBytes: "function"
  });
  const g = ot(i, "endo"), y = ot(i, "allowInfinityPoint"), x = ot(i, "clearCofactor"), v = ot(i, "isTorsionFree"), k = ot(i, "fromBytes"), E = ot(i, "toBytes"), C = ot(i, "randomBytes") ?? Al;
  let b;
  if (g) {
    const L = ot(g, "beta"), M = ot(g, "basises");
    if (!o.is0(d.a) || typeof L != "bigint" || !Array.isArray(M))
      throw new Error('invalid endo: expected "beta": bigint and "basises": array');
    b = { beta: L, basises: M.map((B) => [...B]) };
  }
  const T = k2(o, c);
  function F() {
    if (!o.isOdd)
      throw new Error("compression is not supported: Field does not have .isOdd()");
  }
  function G(L, M, B) {
    if (M.is0()) {
      if (!y)
        throw new RangeError("bad point: ZERO");
      return Uint8Array.of(0);
    }
    const { x: K, y: re } = M.toAffine(), oe = o.toBytes(K);
    if (fn(B, "isCompressed"), B) {
      F();
      const de = !o.isOdd(re);
      return Ir(w2(de), oe);
    } else
      return Ir(Uint8Array.of(4), oe, o.toBytes(re));
  }
  function $(L) {
    yt(L, void 0, "Point");
    const { publicKey: M, publicKeyUncompressed: B } = T, K = L.length, re = L[0], oe = L.subarray(1);
    if (y && K === 1 && re === 0)
      return { x: o.ZERO, y: o.ZERO };
    if (K === M && (re === 2 || re === 3)) {
      const de = o.fromBytes(oe);
      if (!o.isValid(de))
        throw new RangeError("bad point: is not on curve, wrong x");
      const ce = z(de);
      let ge;
      try {
        ge = o.sqrt(ce);
      } catch (xe) {
        const Fe = xe instanceof Error ? ": " + xe.message : "";
        throw new RangeError("bad point: is not on curve, sqrt error" + Fe);
      }
      if (o.is0(ge))
        throw new RangeError("bad point: y=0");
      F();
      const Ie = o.isOdd(ge);
      return (re & 1) === 1 !== Ie && (ge = o.neg(ge)), { x: de, y: ge };
    } else if (K === B && re === 4) {
      const de = o.BYTES, ce = o.fromBytes(oe.subarray(0, de)), ge = o.fromBytes(oe.subarray(de, de * 2));
      if (!U(ce, ge))
        throw new RangeError("bad point: is not on curve");
      if (o.is0(ge))
        throw new RangeError("bad point: y=0");
      return { x: ce, y: ge };
    } else
      throw new RangeError(`bad point: got length ${K}, expected compressed=${M} or uncompressed=${B}`);
  }
  const V = E === void 0 ? G : E, _ = k === void 0 ? $ : k, J = o.mul(d.b, $a), te = o.is0(d.a) ? (L) => o.ZERO : (L) => o.mul(d.a, L), Z = o.eql(d.a, o.neg(o.mul(o.ONE, $a))), X = d.b;
  function z(L) {
    const M = o.sqr(L), B = o.mul(M, L);
    return o.add(o.add(B, o.mul(L, d.a)), d.b);
  }
  function U(L, M) {
    const B = o.sqr(M), K = z(L);
    return o.eql(B, K);
  }
  if (!U(d.Gx, d.Gy))
    throw new Error("bad curve params: generator point");
  const H = o.mul(o.pow(d.a, $a), Av), ue = o.mul(o.sqr(d.b), BigInt(27));
  if (o.is0(o.add(H, ue)))
    throw new Error("bad curve params: a or b");
  function se(L, M, B = !1) {
    if (!o.isValid(M) || B && o.is0(M))
      throw new RangeError(`bad point coordinate ${L}`);
    return typeof M == "object" && M !== null ? o.create(M) : M;
  }
  function O(L) {
    if (!(L instanceof Y))
      throw new Error("Weierstrass Point expected");
  }
  function R(L) {
    if (!b || !b.basises)
      throw new Error("no endo");
    return Rv(L, b.basises, c.ORDER);
  }
  function W(L, M, B, K) {
    if (!c.isValid(K))
      throw new RangeError("invalid scalar: out of range");
    if (b) {
      const { k1neg: re, k1: oe, k2neg: de, k2: ce } = R(K), ge = new Y(o.mul(B.X, b.beta), B.Y, B.Z);
      L.push(re ? B.negate() : B, de ? ge.negate() : ge), M.push(oe, ce);
    } else
      L.push(B), M.push(K);
  }
  const I = /* @__PURE__ */ new WeakSet();
  class Y {
    static BASE = new Y(d.Gx, d.Gy, o.ONE);
    static ZERO = new Y(o.ZERO, o.ONE, o.ZERO);
    static Fp = o;
    static Fn = c;
    X;
    Y;
    Z;
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    constructor(M, B, K) {
      this.X = se("x", M), this.Y = se("y", B, !0), this.Z = se("z", K), Object.freeze(this);
    }
    static CURVE() {
      return d;
    }
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    static fromAffine(M) {
      const { x: B, y: K } = M || {};
      if (!M || !o.isValid(B) || !o.isValid(K))
        throw new Error("invalid affine point");
      if (M instanceof Y)
        throw new Error("projective point not allowed");
      return o.is0(B) && o.is0(K) ? Y.ZERO : new Y(B, K, o.ONE);
    }
    static fromBytes(M) {
      const B = Y.fromAffine(_(yt(M, void 0, "point")));
      return B.assertValidity(), B;
    }
    static fromHex(M) {
      return Y.fromBytes(pc(M));
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    /**
     * @param isLazy - true will defer table computation until the first multiplication
     */
    precompute(M = 6, B = !0) {
      return fn(B, "isLazy"), S.setWindowSize(this, M), B || this.multiply($a), this;
    }
    // TODO: return `this`
    /** A point on curve is valid if it conforms to equation. */
    assertValidity() {
      const M = this;
      if (M.is0()) {
        if (y && o.is0(M.X) && o.is0(M.Z))
          return;
        throw new RangeError("bad point: ZERO");
      }
      if (I.has(M))
        return;
      const { X: B, Y: K, Z: re } = M, oe = o.sqr(re), de = o.mul(o.sqr(K), re), ce = o.mul(o.sqr(B), B), ge = o.add(o.add(ce, te(o.mul(B, oe))), o.mul(d.b, o.mul(oe, re)));
      if (!o.eql(de, ge))
        throw new RangeError("bad point: equation left != right");
      if (!M.isTorsionFree())
        throw new RangeError("bad point: not in prime-order subgroup");
      I.add(M);
    }
    hasEvenY() {
      const { y: M } = this.toAffine();
      if (!o.isOdd)
        throw new Error("Field doesn't support isOdd");
      return !o.isOdd(M);
    }
    /** Compare one point to another. */
    equals(M) {
      O(M);
      const { X: B, Y: K, Z: re } = this, { X: oe, Y: de, Z: ce } = M, ge = o.eql(o.mul(B, ce), o.mul(oe, re)), Ie = o.eql(o.mul(K, ce), o.mul(de, re));
      return ge && Ie;
    }
    /** Flips point to one corresponding to (x, -y) in Affine coordinates. */
    negate() {
      return new Y(this.X, o.neg(this.Y), this.Z);
    }
    // Renes-Costello-Batina exception-free doubling formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 3
    // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
    double() {
      const { X: M, Y: B, Z: K } = this;
      if (Z) {
        let xe = o.sqr(M), Fe = o.sqr(B), je = o.sqr(K), Ee = o.mul(M, B);
        Ee = o.addN(Ee, Ee);
        let Ce = o.mul(M, K);
        Ce = o.addN(Ce, Ce);
        let Ne = o.mul(X, je);
        Ne = o.subN(Ne, Ce);
        let ze = o.addN(Ne, Ne);
        return Ne = o.addN(ze, Ne), ze = o.subN(Fe, Ne), Ne = o.addN(Fe, Ne), Ne = o.mul(ze, Ne), ze = o.mul(ze, Ee), Ee = o.addN(je, je), je = o.addN(je, Ee), Ce = o.mul(X, Ce), Ce = o.subN(Ce, je), Ce = o.subN(Ce, xe), Ee = o.addN(Ce, Ce), Ce = o.addN(Ce, Ee), Ee = o.addN(xe, xe), xe = o.addN(Ee, xe), xe = o.subN(xe, je), xe = o.mul(xe, Ce), Ne = o.add(Ne, xe), xe = o.mul(B, K), xe = o.addN(xe, xe), Ce = o.mul(xe, Ce), ze = o.sub(ze, Ce), Ce = o.mul(xe, Fe), Ce = o.add(Ce, Ce), Ce = o.add(Ce, Ce), new Y(ze, Ne, Ce);
      }
      let re = o.ZERO, oe = o.ZERO, de = o.ZERO, ce = o.mul(M, M), ge = o.mul(B, B), Ie = o.mul(K, K), Re = o.mul(M, B);
      return Re = o.add(Re, Re), de = o.mul(M, K), de = o.add(de, de), re = te(de), oe = o.mul(J, Ie), oe = o.add(re, oe), re = o.sub(ge, oe), oe = o.add(ge, oe), oe = o.mul(re, oe), re = o.mul(Re, re), de = o.mul(J, de), Ie = te(Ie), Re = o.sub(ce, Ie), Re = te(Re), Re = o.add(Re, de), de = o.add(ce, ce), ce = o.add(de, ce), ce = o.add(ce, Ie), ce = o.mul(ce, Re), oe = o.add(oe, ce), Ie = o.mul(B, K), Ie = o.add(Ie, Ie), ce = o.mul(Ie, Re), re = o.sub(re, ce), de = o.mul(Ie, ge), de = o.add(de, de), de = o.add(de, de), new Y(re, oe, de);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(M) {
      O(M);
      const { X: B, Y: K, Z: re } = this, { X: oe, Y: de, Z: ce } = M;
      if (Z) {
        let ze = o.mul(B, oe), Ze = o.mul(K, de), Xe = o.mul(re, ce), Ue = o.addN(B, K), De = o.addN(oe, de);
        Ue = o.mul(Ue, De), De = o.addN(ze, Ze), Ue = o.subN(Ue, De), De = o.addN(K, re);
        let tt = o.addN(de, ce);
        De = o.mul(De, tt), tt = o.addN(Ze, Xe), De = o.subN(De, tt), tt = o.addN(B, re);
        let et = o.addN(oe, ce);
        tt = o.mul(tt, et), et = o.addN(ze, Xe), et = o.subN(tt, et);
        let Je = o.mul(X, Xe);
        return tt = o.subN(et, Je), Je = o.addN(tt, tt), tt = o.addN(tt, Je), Je = o.subN(Ze, tt), tt = o.addN(Ze, tt), et = o.mul(X, et), Ze = o.addN(Xe, Xe), Xe = o.addN(Ze, Xe), et = o.subN(et, Xe), et = o.subN(et, ze), Ze = o.addN(et, et), et = o.addN(Ze, et), Ze = o.addN(ze, ze), ze = o.addN(Ze, ze), ze = o.subN(ze, Xe), Ze = o.mul(De, et), Xe = o.mul(ze, et), et = o.mul(tt, Je), et = o.add(et, Xe), tt = o.mul(Ue, tt), tt = o.sub(tt, Ze), Je = o.mul(De, Je), Ze = o.mul(Ue, ze), Je = o.add(Je, Ze), new Y(tt, et, Je);
      }
      let ge = o.ZERO, Ie = o.ZERO, Re = o.ZERO, xe = o.mul(B, oe), Fe = o.mul(K, de), je = o.mul(re, ce), Ee = o.add(B, K), Ce = o.add(oe, de);
      Ee = o.mul(Ee, Ce), Ce = o.add(xe, Fe), Ee = o.sub(Ee, Ce), Ce = o.add(B, re);
      let Ne = o.add(oe, ce);
      return Ce = o.mul(Ce, Ne), Ne = o.add(xe, je), Ce = o.sub(Ce, Ne), Ne = o.add(K, re), ge = o.add(de, ce), Ne = o.mul(Ne, ge), ge = o.add(Fe, je), Ne = o.sub(Ne, ge), Re = te(Ce), ge = o.mul(J, je), Re = o.add(ge, Re), ge = o.sub(Fe, Re), Re = o.add(Fe, Re), Ie = o.mul(ge, Re), Fe = o.add(xe, xe), Fe = o.add(Fe, xe), je = te(je), Ce = o.mul(J, Ce), Fe = o.add(Fe, je), je = o.sub(xe, je), je = te(je), Ce = o.add(Ce, je), xe = o.mul(Fe, Ce), Ie = o.add(Ie, xe), xe = o.mul(Ne, Ce), ge = o.mul(Ee, ge), ge = o.sub(ge, xe), xe = o.mul(Ee, Fe), Re = o.mul(Ne, Re), Re = o.add(Re, xe), new Y(ge, Ie, Re);
    }
    subtract(M) {
      return O(M), this.add(M.negate());
    }
    is0() {
      return this.equals(Y.ZERO);
    }
    /**
     * Constant time multiplication.
     * Uses precomputed tables (signed fixed-window wNAF) when available.
     * Uses scalar blinding and avoids endomorphism splitting in the secret-scalar path.
     * @param scalar - by which the point would be multiplied
     * @returns New point
     */
    multiply(M) {
      if (!c.isValidNot0(M))
        throw new RangeError("invalid scalar: out of range");
      const { p: B, f: K } = S.mulSecret(this, M, p, ne);
      return ne([B, K])[0];
    }
    /**
     * Non-constant-time multiplication. Uses width-4 wNAF with GLV endomorphism splitting
     * when available (two half-width scalars sharing one halved doubling chain).
     * It's faster, but should only be used when you don't care about
     * an exposed secret key e.g. sig verification, which works over *public* keys.
     */
    multiplyUnsafe(M) {
      const B = this, K = M;
      if (!c.isValid(K))
        throw new RangeError("invalid scalar: out of range");
      if (K === ts || B.is0())
        return Y.ZERO;
      if (K === Eo)
        return B;
      if (S.hasWindowSize(this))
        return S.mulUnsafe(B, K, ne);
      const re = [], oe = [];
      return W(re, oe, B, K), Rd(Y, re, oe);
    }
    /**
     * Non-constant-time double-scalar multiplication `a⋅this + b⋅other` (Strauss–Shamir).
     * Both walks share one doubling chain via {@link mulAddUnsafe}, and GLV endomorphism
     * (when available) halves the chain again by splitting each scalar into two half-width
     * parts. Used by ECDSA verification and public-key recovery for `R = u1⋅G + u2⋅P`.
     * Only for public scalars.
     */
    mulAddUnsafe(M, B, K) {
      O(B);
      const re = [], oe = [];
      return W(re, oe, this, M), W(re, oe, B, K), Rd(Y, re, oe);
    }
    /**
     * Converts Projective point to affine (x, y) coordinates.
     * (X, Y, Z) ∋ (x=X/Z, y=Y/Z).
     * @param invertedZ - Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
     */
    toAffine(M) {
      const B = this;
      let K = M;
      if (K != null && !o.isValid(K))
        throw new RangeError('"invertedZ" expected valid field element');
      const { X: re, Y: oe, Z: de } = B;
      if (o.eql(de, o.ONE))
        return { x: re, y: oe };
      const ce = B.is0();
      K == null && (K = ce ? o.ONE : o.inv(de));
      const ge = o.mul(re, K), Ie = o.mul(oe, K), Re = o.mul(de, K);
      if (ce)
        return { x: o.ZERO, y: o.ZERO };
      if (!o.eql(Re, o.ONE))
        throw new Error("invZ was invalid");
      return { x: ge, y: Ie };
    }
    /**
     * Checks whether Point is free of torsion elements (is in prime subgroup).
     * Always torsion-free for cofactor=1 curves.
     */
    isTorsionFree() {
      return p === Eo ? !0 : v ? v(Y, this) : S.mulUnsafe(this, m).is0();
    }
    clearCofactor() {
      return p === Eo ? this : x ? x(Y, this) : p < c.ORDER ? this.multiplyUnsafe(p) : S.mulUnsafe(this, p, ne);
    }
    isSmallOrder() {
      return p === Eo ? this.is0() : this.clearCofactor().is0();
    }
    toBytes(M = !0) {
      return fn(M, "isCompressed"), this.assertValidity(), V(Y, this, M);
    }
    toHex(M = !0) {
      return Yd(this.toBytes(M));
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  const ne = (L) => d2(Y, L), S = new m2(Y, C);
  return S.bits >= 6 && Y.BASE.precompute(6), Object.freeze(Y.prototype), Object.freeze(Y), Y;
}
function w2(r) {
  return Uint8Array.of(r ? 2 : 3);
}
function k2(r, i) {
  return {
    secretKey: i.BYTES,
    publicKey: 1 + r.BYTES,
    publicKeyUncompressed: 1 + 2 * r.BYTES,
    publicKeyHasPrefix: !0,
    // Raw compact `(r || s)` signature width; DER and recovered signatures use
    // different lengths outside this helper.
    signature: 2 * i.BYTES
  };
}
function Bv(r, i = {}) {
  Ci(r), lr(i, {}, { randomBytes: "function" });
  const { Fn: a } = r, o = ot(i, "randomBytes") ?? Al, c = Object.assign(k2(r.Fp, a), {
    seed: Math.max(nf(a.ORDER), 16)
  });
  function d(E) {
    try {
      const C = a.fromBytes(E);
      return a.isValidNot0(C);
    } catch {
      return !1;
    }
  }
  function p(E, C) {
    const { publicKey: b, publicKeyUncompressed: T } = c;
    C !== void 0 && fn(C, "isCompressed");
    try {
      const F = E.length;
      return C === !0 && F !== b || C === !1 && F !== T ? !1 : !r.fromBytes(E).is0();
    } catch {
      return !1;
    }
  }
  function m(E) {
    return E = E === void 0 ? o(c.seed) : E, u2(yt(E, c.seed, "seed"), a.ORDER);
  }
  function g(E, C = !0) {
    return r.BASE.multiply(a.fromBytes(E)).toBytes(C);
  }
  function y(E) {
    const { secretKey: C, publicKey: b, publicKeyUncompressed: T } = c, F = a._lengths;
    if (!Rl(E))
      return;
    const G = yt(E, void 0, "key").length, $ = G === b || G === T, V = G === C || !!F?.includes(G);
    if (!($ && V))
      return $;
  }
  function x(E, C, b = !0) {
    if (y(E) === !0)
      throw new Error("first arg must be private key");
    if (y(C) === !1)
      throw new Error("second arg must be public key");
    const T = a.fromBytes(E), F = r.fromBytes(C);
    if (F.is0())
      throw new Error("invalid public key: point at infinity");
    return F.multiply(T).toBytes(b);
  }
  const v = {
    isValidSecretKey: d,
    isValidPublicKey: p,
    randomSecretKey: m
  }, k = y2(m, g);
  return Object.freeze(v), Object.freeze(c), Object.freeze({ getPublicKey: g, getSharedSecret: x, keygen: k, Point: r, utils: v, lengths: c });
}
function Pv(r, i, a = {}) {
  Ci(r);
  const o = i;
  Vd(o), lr(a, {}, {
    hmac: "function",
    lowS: "boolean",
    randomBytes: "function",
    bits2int: "function",
    bits2int_modN: "function"
  });
  const c = /* @__PURE__ */ Object.create(null);
  for (const L of ["hmac", "lowS", "randomBytes", "bits2int", "bits2int_modN"]) {
    const M = ot(a, L);
    M !== void 0 && (c[L] = M);
  }
  const d = c.randomBytes === void 0 ? Al : c.randomBytes, p = c.hmac === void 0 ? (L, M) => Mv(o, L, M) : c.hmac, { Fp: m, Fn: g } = r, { ORDER: y, BITS: x } = g, v = nf(y), k = f2(d, v), { keygen: E, getPublicKey: C, getSharedSecret: b, utils: T, lengths: F } = Bv(r, c), G = {
    prehash: !0,
    lowS: typeof c.lowS == "boolean" ? c.lowS : !0,
    format: "compact",
    extraEntropy: !1
  }, $ = y * v2 + Eo < m.ORDER;
  function V(L) {
    const M = y >> Eo;
    return L > M;
  }
  function _(L, M) {
    if (!g.isValidNot0(M))
      throw new Error(`invalid signature ${L}: out of range 1..Point.Fn.ORDER`);
    return M;
  }
  function J() {
    if (!m.isOdd)
      throw new Error("Field doesn't support isOdd");
  }
  function te(L, M, B) {
    return J(), (L === B ? 0 : 2) | Number(m.isOdd(M));
  }
  function Z() {
    if ($)
      throw new Error('"recovered" sig type is not supported for cofactor >2 curves');
  }
  function X(L, M) {
    zd(M);
    const B = F.signature, K = M === "compact" ? B : M === "recovered" ? B + 1 : void 0;
    return yt(L, K);
  }
  class z {
    r;
    s;
    recovery;
    constructor(M, B, K) {
      if (this.r = _("r", M), this.s = _("s", B), K != null) {
        if (Z(), ![0, 1, 2, 3].includes(K))
          throw new Error("invalid recovery id");
        this.recovery = K;
      }
      Object.freeze(this);
    }
    static fromBytes(M, B = G.format) {
      X(M, B);
      let K;
      if (B === "der") {
        if (M.length > 2 * g.BYTES + 16)
          throw new fd.Err("invalid signature: DER signature too long");
        const { r: ce, s: ge } = fd.toSig(yt(M), g.BYTES + 1);
        return new z(ce, ge);
      }
      B === "recovered" && (K = M[0], B = "compact", M = M.subarray(1));
      const re = F.signature / 2, oe = M.subarray(0, re), de = M.subarray(re, re * 2);
      return new z(g.fromBytes(oe), g.fromBytes(de), K);
    }
    static fromHex(M, B) {
      return this.fromBytes(pc(M), B);
    }
    assertRecovery() {
      const { recovery: M } = this;
      if (M == null)
        throw new Error("invalid recovery id: must be present");
      return M;
    }
    addRecoveryBit(M) {
      return new z(this.r, this.s, M);
    }
    // Unlike the top-level helper below, this method expects a digest that has
    // already been hashed to the curve's message representative.
    recoverPublicKey(M) {
      const { r: B, s: K } = this, re = this.assertRecovery(), oe = re === 2 || re === 3 ? B + y : B;
      if (!m.isValid(oe))
        throw new Error("invalid recovery id: sig.r+curve.n != R.x");
      const de = m.toBytes(oe), ce = r.fromBytes(Ir(w2((re & 1) === 0), de)), ge = g.inv(oe), Ie = H(yt(M, void 0, "msgHash")), Re = g.create(-Ie * ge), xe = g.create(K * ge), Fe = r.BASE.mulAddUnsafe(Re, ce, xe);
      if (Fe.is0())
        throw new Error("invalid recovery: point at infinify");
      return Fe.assertValidity(), Fe;
    }
    // Signatures should be low-s, to prevent malleability.
    hasHighS() {
      return V(this.s);
    }
    toBytes(M = G.format) {
      if (zd(M), M === "der")
        return pc(fd.hexFromSig(this));
      const { r: B, s: K } = this, re = g.toBytes(B), oe = g.toBytes(K);
      return M === "recovered" ? (Z(), Ir(Uint8Array.of(this.assertRecovery()), re, oe)) : Ir(re, oe);
    }
    toHex(M) {
      return Yd(this.toBytes(M));
    }
  }
  Object.freeze(z.prototype), Object.freeze(z);
  const U = c.bits2int === void 0 ? function(M) {
    if (M.length > 8192)
      throw new Error("input is too large");
    const B = Ei(M), K = M.length * 8 - x;
    return K > 0 ? B >> BigInt(K) : B;
  } : c.bits2int, H = c.bits2int_modN === void 0 ? function(M) {
    return g.create(U(M));
  } : c.bits2int_modN, ue = Qd(x);
  function se(L) {
    return yc("num < 2^" + x, L, ts, ue), g.toBytes(L);
  }
  function O(L, M) {
    return yt(L, void 0, "message"), M ? yt(o(L), void 0, "prehashed message") : L;
  }
  function R(L, M, B) {
    const { lowS: K, prehash: re, extraEntropy: oe, format: de } = hd(B, G);
    L = O(L, re);
    const ce = H(L), ge = g.fromBytes(M);
    if (!g.isValidNot0(ge))
      throw new Error("invalid private key");
    const Ie = [se(ge), se(ce)];
    if (oe !== !1) {
      const je = oe === !0 ? d(F.secretKey) : oe;
      Ie.push(yt(je, void 0, "extraEntropy"));
    }
    const Re = Ir(...Ie), xe = ce;
    function Fe(je) {
      const Ee = U(je);
      if (!g.isValidNot0(Ee))
        return;
      const Ce = r.BASE.multiply(Ee).toAffine(), Ne = g.create(Ce.x);
      if (Ne === ts)
        return;
      let ze;
      if (k !== void 0) {
        const Ue = Ei(u2(k(v), y)), De = g.inv(g.mul(Ue, Ee)), tt = g.mul(Ue, xe), et = g.mul(Ue, ge);
        ze = g.create(De * g.create(tt + et * Ne));
      } else {
        const Ue = ev(Ee, y);
        ze = g.create(Ue * g.create(xe + Ne * ge));
      }
      if (ze === ts)
        return;
      let Ze = te(Ce.x, Ce.y, Ne), Xe = ze;
      return K && V(ze) && (Xe = g.neg(ze), Ze ^= 1), new z(Ne, Xe, $ ? void 0 : Ze);
    }
    return { seed: Re, k2sig: Fe, format: de };
  }
  function W(L, M, B = {}) {
    const { seed: K, k2sig: re, format: oe } = R(L, M, B);
    return Gx(o.outputLen, g.BYTES, p)(K, re).toBytes(oe);
  }
  let I;
  function Y() {
    if (I !== void 0)
      return I;
    const L = [], M = [
      [r.BASE, !0],
      [r.BASE, !1],
      [r.ZERO, !0]
    ];
    for (const [B, K] of M)
      try {
        const re = B.toBytes(K).length;
        L.includes(re) || L.push(re);
      } catch {
      }
    return I = L;
  }
  function ne(L, M, B, K = {}) {
    const { lowS: re, prehash: oe, format: de } = hd(K, G);
    B = yt(B, void 0, "publicKey");
    const ce = Y();
    if (!ce.includes(B.length))
      throw new RangeError(`"publicKey" expected Uint8Array of length ${ce.join(" or ")}, got length=${B.length}`);
    if (M = O(M, oe), !Rl(L)) {
      const ge = L instanceof z ? ", use sig.toBytes()" : "";
      throw new TypeError("verify expects Uint8Array signature" + ge);
    }
    X(L, de);
    try {
      const ge = z.fromBytes(L, de), Ie = r.fromBytes(B);
      if (Ie.is0() || re && ge.hasHighS())
        return !1;
      const { r: Re, s: xe } = ge, Fe = H(M), je = g.inv(xe), Ee = g.create(Fe * je), Ce = g.create(Re * je), Ne = r.BASE.mulAddUnsafe(Ee, Ie, Ce);
      if (Ne.is0())
        return !1;
      const ze = Ne.toAffine();
      return !(g.create(ze.x) !== Re || de === "recovered" && ge.recovery !== te(ze.x, ze.y, Re));
    } catch {
      return !1;
    }
  }
  function S(L, M, B = {}) {
    const { prehash: K } = hd(B, G);
    return M = O(M, K), z.fromBytes(L, "recovered").recoverPublicKey(M).toBytes();
  }
  return Object.freeze({
    keygen: E,
    getPublicKey: C,
    getSharedSecret: b,
    utils: T,
    lengths: F,
    Point: r,
    sign: W,
    verify: ne,
    recoverPublicKey: S,
    Signature: z,
    hash: o
  });
}
const lf = {
  p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: BigInt(1),
  a: BigInt(0),
  b: BigInt(7),
  Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
  Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, Dv = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  basises: [
    [BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],
    [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]
  ]
}, tp = /* @__PURE__ */ BigInt(2);
function Ov(r) {
  const i = lf.p, a = BigInt(3), o = BigInt(6), c = BigInt(11), d = BigInt(22), p = BigInt(23), m = BigInt(44), g = BigInt(88), y = r * r * r % i, x = y * y * r % i, v = Lt(x, a, i) * x % i, k = Lt(v, a, i) * x % i, E = Lt(k, tp, i) * y % i, C = Lt(E, c, i) * E % i, b = Lt(C, d, i) * C % i, T = Lt(b, m, i) * b % i, F = Lt(T, g, i) * T % i, G = Lt(F, m, i) * b % i, $ = Lt(G, a, i) * x % i, V = Lt($, p, i) * C % i, _ = Lt(V, o, i) * y % i, J = Lt(_, tp, i);
  if (!Bd.eql(Bd.sqr(J), r))
    throw new Error("Cannot find square root");
  return J;
}
const Bd = /* @__PURE__ */ kc(lf.p, { sqrt: Ov }), Iv = /* @__PURE__ */ zv(lf, {
  Fp: Bd,
  endo: Dv
}), Fv = /* @__PURE__ */ Pv(Iv, Vx), Wa = /* @__PURE__ */ (() => {
  const r = new Int32Array(48);
  for (let i = 0, a = 1; i < 24; i++)
    for (let o = 0; o < 7; o++)
      a = (a << 1 ^ (a >> 7) * 113) & 255, a & 2 && (o === 0 ? r[i] ^= 1 : r[i + 24] ^= 1 << (1 << o - 1) - 1);
  return r;
})(), j2 = /* @__PURE__ */ new Int32Array(50), fe = (r, i) => r << i | r >>> 32 - i;
function Uv(r, i) {
  const a = j2;
  let o, c, d, p, m, g, y, x, v, k, E, C, b, T, F, G, $, V, _, J, te, Z, X, z, U, H;
  c = r[0] ^ r[10] ^ r[20] ^ r[30] ^ r[40], d = r[1] ^ r[11] ^ r[21] ^ r[31] ^ r[41], p = r[2] ^ r[12] ^ r[22] ^ r[32] ^ r[42], m = r[3] ^ r[13] ^ r[23] ^ r[33] ^ r[43], g = r[4] ^ r[14] ^ r[24] ^ r[34] ^ r[44], y = r[5] ^ r[15] ^ r[25] ^ r[35] ^ r[45], x = r[6] ^ r[16] ^ r[26] ^ r[36] ^ r[46], v = r[7] ^ r[17] ^ r[27] ^ r[37] ^ r[47], k = r[8] ^ r[18] ^ r[28] ^ r[38] ^ r[48], E = r[9] ^ r[19] ^ r[29] ^ r[39] ^ r[49];
  const ue = 24 - i;
  for (let se = ue & -2; se < 24; se++) {
    if (se < ue)
      a.set(r);
    else {
      const O = r, R = a;
      C = fe(m, 1) ^ k, b = p ^ E, T = fe(y, 1) ^ c, F = g ^ d, G = fe(v, 1) ^ p, $ = x ^ m, V = fe(E, 1) ^ g, _ = k ^ y, J = fe(d, 1) ^ x, te = c ^ v, Z = O[0] ^ C, X = fe(O[12] ^ T, 22), z = fe(O[25] ^ $, 22), U = fe(O[37] ^ _, 11), H = fe(O[48] ^ J, 7), o = Z ^ X & z ^ Wa[se], R[0] = o, c = o, o = X ^ ~z & U, R[2] = o, p = o, o = ~z ^ (U | H), R[4] = o, g = o, o = U ^ H & Z, R[6] = o, x = o, o = H ^ (Z | X), R[8] = o, k = o, Z = fe(O[6] ^ V, 14), X = fe(O[18] ^ J, 10), z = fe(O[21] ^ b, 2), U = fe(O[33] ^ F, 23), H = fe(O[45] ^ $, 31), o = Z ^ X & z, R[10] = o, c ^= o, o = X ^ (z | U), R[12] = o, p ^= o, o = z ^ (~U | H), R[14] = o, g ^= o, o = U ^ H & Z, R[16] = o, x ^= o, o = H ^ (Z | X), R[18] = o, k ^= o, Z = fe(O[3] ^ F, 1), X = fe(O[14] ^ G, 3), z = fe(O[27] ^ _, 13), U = fe(O[38] ^ J, 4), H = fe(O[40] ^ C, 9), o = Z ^ X & z, R[20] = o, c ^= o, o = X ^ (z | U), R[22] = o, p ^= o, o = z ^ U & H, R[24] = o, g ^= o, o = U ^ (H | ~Z), R[26] = o, x ^= o, o = H ^ (Z | X), R[28] = o, k ^= o, Z = fe(O[9] ^ te, 14), X = fe(O[10] ^ C, 18), z = fe(O[22] ^ T, 5), U = fe(O[35] ^ $, 8), H = fe(O[46] ^ V, 28), o = Z ^ (X | z), R[30] = o, c ^= o, o = X ^ z & ~U, R[32] = o, p ^= o, o = z ^ U & H, R[34] = o, g ^= o, o = U ^ (H | Z), R[36] = o, x ^= o, o = H ^ Z & X, R[38] = o, k ^= o, Z = fe(O[4] ^ G, 31), X = fe(O[17] ^ _, 28), z = fe(O[29] ^ te, 20), U = fe(O[31] ^ b, 21), H = fe(O[42] ^ T, 1), o = Z ^ X & z, R[40] = o, c ^= o, o = X ^ (z | ~U), R[42] = o, p ^= o, o = z ^ (U | H), R[44] = o, g ^= o, o = U ^ H & Z, R[46] = o, x ^= o, o = H ^ (Z | X), R[48] = o, k ^= o, Z = O[1] ^ b, X = fe(O[13] ^ F, 22), z = fe(O[24] ^ G, 21), U = fe(O[36] ^ V, 10), H = fe(O[49] ^ te, 7), o = Z ^ X & z ^ Wa[se + 24], R[1] = o, d = o, o = X ^ ~z & U, R[3] = o, m = o, o = ~z ^ (U | H), R[5] = o, y = o, o = U ^ H & Z, R[7] = o, v = o, o = H ^ (Z | X), R[9] = o, E = o, Z = fe(O[7] ^ _, 14), X = fe(O[19] ^ te, 10), z = fe(O[20] ^ C, 1), U = fe(O[32] ^ T, 22), H = fe(O[44] ^ G, 30), o = Z ^ X & z, R[11] = o, d ^= o, o = X ^ (z | U), R[13] = o, m ^= o, o = z ^ (~U | H), R[15] = o, y ^= o, o = U ^ H & Z, R[17] = o, v ^= o, o = H ^ (Z | X), R[19] = o, E ^= o, Z = O[2] ^ T, X = fe(O[15] ^ $, 3), z = fe(O[26] ^ V, 12), U = fe(O[39] ^ te, 4), H = fe(O[41] ^ b, 9), o = Z ^ X & z, R[21] = o, d ^= o, o = X ^ (z | U), R[23] = o, m ^= o, o = z ^ U & H, R[25] = o, y ^= o, o = U ^ (H | ~Z), R[27] = o, v ^= o, o = H ^ (Z | X), R[29] = o, E ^= o, Z = fe(O[8] ^ J, 13), X = fe(O[11] ^ b, 18), z = fe(O[23] ^ F, 5), U = fe(O[34] ^ G, 7), H = fe(O[47] ^ _, 28), o = Z ^ (X | z), R[31] = o, d ^= o, o = X ^ z & ~U, R[33] = o, m ^= o, o = z ^ U & H, R[35] = o, y ^= o, o = U ^ (H | Z), R[37] = o, v ^= o, o = H ^ Z & X, R[39] = o, E ^= o, Z = fe(O[5] ^ $, 31), X = fe(O[16] ^ V, 27), z = fe(O[28] ^ J, 19), U = fe(O[30] ^ C, 20), H = fe(O[43] ^ F, 1), o = Z ^ X & z, R[41] = o, d ^= o, o = X ^ (z | ~U), R[43] = o, m ^= o, o = z ^ (U | H), R[45] = o, y ^= o, o = U ^ H & Z, R[47] = o, v ^= o, o = H ^ (Z | X), R[49] = o, E ^= o;
    }
    se++;
    {
      const O = a, R = r;
      C = fe(m, 1) ^ k, b = p ^ E, T = fe(y, 1) ^ c, F = g ^ d, G = fe(v, 1) ^ p, $ = x ^ m, V = fe(E, 1) ^ g, _ = k ^ y, J = fe(d, 1) ^ x, te = c ^ v, Z = O[0] ^ C, X = fe(O[12] ^ T, 22), z = fe(O[25] ^ $, 22), U = fe(O[37] ^ _, 11), H = fe(O[48] ^ J, 7), o = Z ^ X & z ^ Wa[se], R[0] = o, c = o, o = X ^ ~z & U, R[2] = o, p = o, o = ~z ^ (U | H), R[4] = o, g = o, o = U ^ H & Z, R[6] = o, x = o, o = H ^ (Z | X), R[8] = o, k = o, Z = fe(O[6] ^ V, 14), X = fe(O[18] ^ J, 10), z = fe(O[21] ^ b, 2), U = fe(O[33] ^ F, 23), H = fe(O[45] ^ $, 31), o = Z ^ X & z, R[10] = o, c ^= o, o = X ^ (z | U), R[12] = o, p ^= o, o = z ^ (~U | H), R[14] = o, g ^= o, o = U ^ H & Z, R[16] = o, x ^= o, o = H ^ (Z | X), R[18] = o, k ^= o, Z = fe(O[3] ^ F, 1), X = fe(O[14] ^ G, 3), z = fe(O[27] ^ _, 13), U = fe(O[38] ^ J, 4), H = fe(O[40] ^ C, 9), o = Z ^ X & z, R[20] = o, c ^= o, o = X ^ (z | U), R[22] = o, p ^= o, o = z ^ U & H, R[24] = o, g ^= o, o = U ^ (H | ~Z), R[26] = o, x ^= o, o = H ^ (Z | X), R[28] = o, k ^= o, Z = fe(O[9] ^ te, 14), X = fe(O[10] ^ C, 18), z = fe(O[22] ^ T, 5), U = fe(O[35] ^ $, 8), H = fe(O[46] ^ V, 28), o = Z ^ (X | z), R[30] = o, c ^= o, o = X ^ z & ~U, R[32] = o, p ^= o, o = z ^ U & H, R[34] = o, g ^= o, o = U ^ (H | Z), R[36] = o, x ^= o, o = H ^ Z & X, R[38] = o, k ^= o, Z = fe(O[4] ^ G, 31), X = fe(O[17] ^ _, 28), z = fe(O[29] ^ te, 20), U = fe(O[31] ^ b, 21), H = fe(O[42] ^ T, 1), o = Z ^ X & z, R[40] = o, c ^= o, o = X ^ (z | ~U), R[42] = o, p ^= o, o = z ^ (U | H), R[44] = o, g ^= o, o = U ^ H & Z, R[46] = o, x ^= o, o = H ^ (Z | X), R[48] = o, k ^= o, Z = O[1] ^ b, X = fe(O[13] ^ F, 22), z = fe(O[24] ^ G, 21), U = fe(O[36] ^ V, 10), H = fe(O[49] ^ te, 7), o = Z ^ X & z ^ Wa[se + 24], R[1] = o, d = o, o = X ^ ~z & U, R[3] = o, m = o, o = ~z ^ (U | H), R[5] = o, y = o, o = U ^ H & Z, R[7] = o, v = o, o = H ^ (Z | X), R[9] = o, E = o, Z = fe(O[7] ^ _, 14), X = fe(O[19] ^ te, 10), z = fe(O[20] ^ C, 1), U = fe(O[32] ^ T, 22), H = fe(O[44] ^ G, 30), o = Z ^ X & z, R[11] = o, d ^= o, o = X ^ (z | U), R[13] = o, m ^= o, o = z ^ (~U | H), R[15] = o, y ^= o, o = U ^ H & Z, R[17] = o, v ^= o, o = H ^ (Z | X), R[19] = o, E ^= o, Z = O[2] ^ T, X = fe(O[15] ^ $, 3), z = fe(O[26] ^ V, 12), U = fe(O[39] ^ te, 4), H = fe(O[41] ^ b, 9), o = Z ^ X & z, R[21] = o, d ^= o, o = X ^ (z | U), R[23] = o, m ^= o, o = z ^ U & H, R[25] = o, y ^= o, o = U ^ (H | ~Z), R[27] = o, v ^= o, o = H ^ (Z | X), R[29] = o, E ^= o, Z = fe(O[8] ^ J, 13), X = fe(O[11] ^ b, 18), z = fe(O[23] ^ F, 5), U = fe(O[34] ^ G, 7), H = fe(O[47] ^ _, 28), o = Z ^ (X | z), R[31] = o, d ^= o, o = X ^ z & ~U, R[33] = o, m ^= o, o = z ^ U & H, R[35] = o, y ^= o, o = U ^ (H | Z), R[37] = o, v ^= o, o = H ^ Z & X, R[39] = o, E ^= o, Z = fe(O[5] ^ $, 31), X = fe(O[16] ^ V, 27), z = fe(O[28] ^ J, 19), U = fe(O[30] ^ C, 20), H = fe(O[43] ^ F, 1), o = Z ^ X & z, R[41] = o, d ^= o, o = X ^ (z | ~U), R[43] = o, m ^= o, o = z ^ (U | H), R[45] = o, y ^= o, o = U ^ H & Z, R[47] = o, v ^= o, o = H ^ (Z | X), R[49] = o, E ^= o;
    }
  }
}
function np(r) {
  let i = (r ^ r >>> 1) & 572662306;
  return r ^= i ^ i << 1, i = (r ^ r >>> 2) & 202116108, r ^= i ^ i << 2, i = (r ^ r >>> 4) & 15728880, r ^= i ^ i << 4, i = (r ^ r >>> 8) & 65280, r ^ i ^ i << 8;
}
function rp(r) {
  let i = (r ^ r >>> 8) & 65280;
  return r ^= i ^ i << 8, i = (r ^ r >>> 4) & 15728880, r ^= i ^ i << 4, i = (r ^ r >>> 2) & 202116108, r ^= i ^ i << 2, i = (r ^ r >>> 1) & 572662306, r ^ i ^ i << 1;
}
function Hv(r, i) {
  for (let a = 0; a < i; a += 2) {
    const o = np(r[a]), c = np(r[a + 1]);
    r[a] = o & 65535 | c << 16, r[a + 1] = o >>> 16 | c & 4294901760;
  }
}
function qv(r, i) {
  for (let a = 0; a < i; a += 2) {
    const o = r[a], c = r[a + 1];
    r[a] = rp(o & 65535 | c << 16), r[a + 1] = rp(o >>> 16 | c & 4294901760);
  }
}
function sp(r) {
  r[2] = ~r[2], r[3] = ~r[3], r[14] = ~r[14], r[15] = ~r[15], r[16] = ~r[16], r[17] = ~r[17], r[28] = ~r[28], r[29] = ~r[29], r[34] = ~r[34], r[35] = ~r[35], r[44] = ~r[44], r[45] = ~r[45];
}
function $v() {
  for (let r = 0; r < 50; r++)
    j2[r] = 0;
}
function Wv(r, i) {
  Hv(r, 50), sp(r), Uv(r, i), sp(r), qv(r, 50), $v();
}
const Vv = (r) => {
  if (_n(r, "rounds"), r < 1 || r > 24)
    throw new Error('"rounds" expected integer 1..24');
};
function Zv(r, i = 24) {
  if (!(r instanceof Uint32Array))
    throw new TypeError('"s" expected Uint32Array(50), got type=' + typeof r);
  if (r.length !== 50)
    throw new RangeError('"s" expected Uint32Array(50), got length=' + r.length);
  Vv(i), Wv(Cx(r), i);
}
const sr = Bt, op = Um;
function Yv(r, i = "object") {
  if (r === null || typeof r != "object" || Array.isArray(r) || Object.prototype.toString.call(r) !== "[object Object]")
    throw new TypeError(i === "object" ? "expected valid options object" : `"${i}" expected object, got type=${typeof r}`);
  return r;
}
function b2(r, i) {
  if (r = Bt(r), i = Bt(i), r.length !== i.length)
    return !1;
  let a = 0;
  for (let o = 0; o < r.length; o++)
    a |= r[o] ^ i[o];
  return a === 0;
}
function Gv(r) {
  return new Uint8Array(Bt(r));
}
function Kv(r) {
  if (hc(r))
    throw new TypeError('"opts" expected object, got Uint8Array');
  if (ArrayBuffer.isView(r))
    throw new TypeError('"opts" expected object, got ArrayBuffer view');
  Yv(r, "opts");
}
const ip = (r, i) => Object.prototype.hasOwnProperty.call(r, i);
function Xv(r, i) {
  if (ip(r, i))
    return r[i];
  if (i in r) {
    for (let a = Object.getPrototypeOf(r); a !== null; a = Object.getPrototypeOf(a))
      if (ip(a, i)) {
        if (a === Object.prototype)
          return;
        throw new TypeError(`"${i}" option must be an own property`);
      }
  }
}
const Qv = /* @__PURE__ */ Object.freeze([
  "context"
]), Jv = /* @__PURE__ */ Object.freeze([
  "context",
  "extraEntropy"
]);
function af(r, i) {
  Kv(r);
  for (const o of Object.keys(r))
    if (!i.includes(o) && r[o] !== void 0)
      throw new TypeError('unexpected option "' + String(o) + '"; expected one of: ' + i.join(", "));
  const a = /* @__PURE__ */ Object.create(null);
  for (const o of i) {
    const c = Xv(r, o);
    c !== void 0 && (a[o] = c);
  }
  return Object.freeze(a);
}
function lp(r, i = Qv) {
  const a = af(r, i);
  return a.context !== void 0 && Bt(a.context, void 0, "opts.context"), a;
}
function pd(r, i = Jv) {
  const a = af(r, i);
  return a.context !== void 0 && Bt(a.context, void 0, "opts.context"), a.extraEntropy !== !1 && a.extraEntropy !== void 0 && Bt(a.extraEntropy, void 0, "opts.extraEntropy"), a;
}
function vr(...r) {
  for (const i of r)
    if (Array.isArray(i))
      for (const a of i)
        a.fill(0);
    else
      i.fill(0);
}
const S2 = /* @__PURE__ */ Uint8Array.of();
function ap(r, i = S2) {
  if (Bt(r, void 0, "msg"), Bt(i, void 0, "ctx"), i.length > 255)
    throw new RangeError("context should be 255 bytes or less");
  return Zd(new Uint8Array([0, i.length]), i, r);
}
const ew = /* @__PURE__ */ Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2]), tw = {
  "060960864801650304020b": 32,
  // id-shake128, SHAKE128(M, 256)
  "060960864801650304020c": 64
  // id-shake256, SHAKE256(M, 512)
};
function E2(r, i = 0) {
  if (typeof r != "function" || typeof r.create != "function")
    throw new TypeError('"hash" expected hash function, got type=' + typeof r);
  Vd(r), _n(i, "requiredStrength");
  const a = r.oid;
  if (Bt(a, void 0, "hash.oid"), !b2(a.subarray(0, 10), ew))
    throw new Error('"hash.oid" is invalid: expected NIST hash');
  const o = tw[wc(a)];
  if (o !== void 0 && r.outputLen !== o)
    throw new Error("Pre-hash XOF output length must be " + o + " bytes for this OID, got: " + r.outputLen);
  const c = r.outputLen * 8 / 2;
  if (i > c)
    throw new Error("Pre-hash security strength too low: " + c + ", required: " + i);
}
function cp(r, i, a = S2) {
  if (E2(r), Bt(i, void 0, "msg"), Bt(a, void 0, "ctx"), a.length > 255)
    throw new RangeError("context should be 255 bytes or less");
  const { outputLen: o, oid: c } = r, d = Bt(r(i), o, "hash(msg)");
  return Zd(new Uint8Array([1, a.length]), a, c, d);
}
const up = /* @__PURE__ */ Object.freeze([
  "extraEntropy",
  "externalMu"
]), nw = /* @__PURE__ */ Object.freeze(["externalMu"]);
function dp(r, i) {
  const a = af(r, i);
  return a.externalMu !== void 0 && Bm(a.externalMu, "opts.externalMu"), a;
}
const me = 256, be = 8380417, Or = 4190208, rw = 1753, sw = 8347681, Pd = -32736, vi = 13, dn = 4096, ir = 131072, Cl = 524288, C2 = Math.floor((be - 1) / 88) | 0, Nl = Math.floor((be - 1) / 32) | 0, ow = Object.freeze({
  2: Object.freeze({
    K: 4,
    L: 4,
    D: vi,
    GAMMA1: 2 ** 17,
    GAMMA2: C2,
    TAU: 39,
    ETA: 2,
    OMEGA: 80
  }),
  3: Object.freeze({
    K: 6,
    L: 5,
    D: vi,
    GAMMA1: 2 ** 19,
    GAMMA2: Nl,
    TAU: 49,
    ETA: 4,
    OMEGA: 55
  }),
  5: Object.freeze({
    K: 8,
    L: 7,
    D: vi,
    GAMMA1: 2 ** 19,
    GAMMA2: Nl,
    TAU: 60,
    ETA: 2,
    OMEGA: 75
  })
}), cf = /* @__PURE__ */ (() => {
  const r = new Int32Array(me);
  r[0] = 1;
  for (let p = 1; p < me; p++)
    r[p] = r[p - 1] * rw % be;
  const i = new Int32Array(me), a = new Float64Array(me);
  for (let p = 0; p < me; p++) {
    let m = 0;
    for (let x = 0, v = p; x < 8; x++, v >>= 1)
      m = m << 1 | v & 1;
    const g = r[m], y = g > Or ? g - be : g;
    i[p] = y, a[p] = y / be;
  }
  const c = r[128] * sw % be, d = c > Or ? c - be : c;
  return { zetasS: i, zetasF: a, z1fS: d, z1fF: d / be, invQ: 1 / be, fF: Pd / be };
})();
function Pr(r, i) {
  const { zetasS: a, zetasF: o } = cf;
  let c = 0;
  for (let d = 128; d >= 2; d >>= 2) {
    const p = d >> 1, m = d << 1;
    for (let g = 0; g < me; g += m) {
      const y = a[++c], x = o[c], v = c << 1, k = a[v], E = o[v], C = a[v + 1], b = o[v + 1];
      for (let T = i + g, F = i + g + p; T < F; T++) {
        const G = T + p, $ = T + d, V = $ + p, _ = r[T], J = r[G], te = r[$], Z = r[V], X = Math.imul(te, y) - Math.imul(te * x | 0, be) | 0, z = Math.imul(Z, y) - Math.imul(Z * x | 0, be) | 0, U = _ + X | 0, H = _ - X | 0, ue = J + z | 0, se = J - z | 0, O = Math.imul(ue, k) - Math.imul(ue * E | 0, be) | 0, R = Math.imul(se, C) - Math.imul(se * b | 0, be) | 0;
        r[T] = U + O | 0, r[G] = U - O | 0, r[$] = H + R | 0, r[V] = H - R | 0;
      }
    }
    c += me / d;
  }
}
function ko(r, i) {
  const { zetasS: a, zetasF: o, z1fS: c, z1fF: d, fF: p } = cf;
  for (let v = 1; v < 64; v <<= 2) {
    const k = v << 1, E = v << 2;
    for (let C = 0, b = 128 / v - 1; C < me; C += E, b--) {
      const T = b << 1, F = T + 1, G = a[F], $ = o[F], V = a[T], _ = o[T], J = a[b], te = o[b];
      for (let Z = i + C, X = i + C + v; Z < X; Z++) {
        const z = Z + v, U = Z + k, H = U + v, ue = r[Z], se = r[z], O = r[U], R = r[H], W = ue + se | 0, I = se - ue | 0, Y = Math.imul(I, G) - Math.imul(I * $ | 0, be) | 0, ne = O + R | 0, S = R - O | 0, L = Math.imul(S, V) - Math.imul(S * _ | 0, be) | 0;
        r[Z] = W + ne | 0;
        const M = ne - W | 0;
        r[U] = Math.imul(M, J) - Math.imul(M * te | 0, be) | 0, r[z] = Y + L | 0;
        const B = L - Y | 0;
        r[H] = Math.imul(B, J) - Math.imul(B * te | 0, be) | 0;
      }
    }
  }
  const m = a[3], g = o[3], y = a[2], x = o[2];
  for (let v = i, k = i + 64; v < k; v++) {
    const E = v + 64, C = v + 128, b = v + 192, T = r[v], F = r[E], G = r[C], $ = r[b], V = T + F | 0, _ = F - T | 0, J = Math.imul(_, m) - Math.imul(_ * g | 0, be) | 0, te = G + $ | 0, Z = $ - G | 0, X = Math.imul(Z, y) - Math.imul(Z * x | 0, be) | 0, z = V + te | 0, U = te - V | 0;
    r[v] = Math.imul(z, Pd) - Math.imul(z * p | 0, be) | 0, r[C] = Math.imul(U, c) - Math.imul(U * d | 0, be) | 0;
    const H = J + X | 0, ue = X - J | 0;
    r[E] = Math.imul(H, Pd) - Math.imul(H * p | 0, be) | 0, r[b] = Math.imul(ue, c) - Math.imul(ue * d | 0, be) | 0;
  }
}
function md(r, i, a, o) {
  const { invQ: c } = cf;
  for (let d = 0; d < me; d++) {
    const p = i[a + d], m = o[d], g = p * m * c | 0;
    r[d] = Math.imul(p, m) - Math.imul(g, be) | 0;
  }
}
function Va(r, i, a) {
  let o = 0;
  for (let c = i; c < i + me; c++) {
    const d = r[c], p = d >> 31, m = (d ^ p) - p;
    o |= a - 1 - m >> 31;
  }
  return o !== 0;
}
function fp(r) {
  for (let i = 0; i < me; i++) {
    let a = r[i];
    a = a + (a >> 31 & be) | 0, r[i] = a - (Or - a >> 31 & be) | 0;
  }
}
function hp(r, i, a, o, c) {
  for (let d = 0; d < me; d++) {
    let p = a[d] + o[c + d] | 0;
    p = p + (p >> 31 & be) | 0, p = p + (p >> 31 & be) | 0, p = p - (be - 1 - p >> 31 & be) | 0;
    const m = p + 4095 >> vi;
    r[d] = m, i[d] = p - (m << vi);
  }
}
function pp(r, i, a) {
  for (let o = 0; o < 64; o++) {
    const c = o << 2, d = i + o * 5, p = a[c], m = a[c + 1], g = a[c + 2], y = a[c + 3];
    r[d] = p, r[d + 1] = p >> 8 | m << 2, r[d + 2] = m >> 6 | g << 4, r[d + 3] = g >> 4 | y << 6, r[d + 4] = y >> 2;
  }
}
function iw(r, i, a) {
  for (let o = 0; o < 64; o++) {
    const c = o << 2, d = a + o * 5, p = i[d], m = i[d + 1], g = i[d + 2], y = i[d + 3], x = i[d + 4];
    r[c] = p | (m & 3) << 8, r[c + 1] = m >> 2 | (g & 15) << 6, r[c + 2] = g >> 4 | (y & 63) << 4, r[c + 3] = y >> 6 | x << 2;
  }
}
function lw(r, i, a) {
  for (let o = 0; o < 32; o++) {
    const c = o << 3, d = i + o * 13, p = dn - a[c], m = dn - a[c + 1], g = dn - a[c + 2], y = dn - a[c + 3], x = dn - a[c + 4], v = dn - a[c + 5], k = dn - a[c + 6], E = dn - a[c + 7];
    r[d] = p, r[d + 1] = p >> 8 | m << 5, r[d + 2] = m >> 3, r[d + 3] = m >> 11 | g << 2, r[d + 4] = g >> 6 | y << 7, r[d + 5] = y >> 1, r[d + 6] = y >> 9 | x << 4, r[d + 7] = x >> 4, r[d + 8] = x >> 12 | v << 1, r[d + 9] = v >> 7 | k << 6, r[d + 10] = k >> 2, r[d + 11] = k >> 10 | E << 3, r[d + 12] = E >> 5;
  }
}
function aw(r, i, a, o) {
  for (let c = 0; c < 32; c++) {
    const d = i + (c << 3), p = o + c * 13, m = a[p], g = a[p + 1], y = a[p + 2], x = a[p + 3], v = a[p + 4], k = a[p + 5], E = a[p + 6], C = a[p + 7], b = a[p + 8], T = a[p + 9], F = a[p + 10], G = a[p + 11], $ = a[p + 12];
    r[d] = dn - (m | (g & 31) << 8), r[d + 1] = dn - (g >> 5 | y << 3 | (x & 3) << 11), r[d + 2] = dn - (x >> 2 | (v & 127) << 6), r[d + 3] = dn - (v >> 7 | k << 1 | (E & 15) << 9), r[d + 4] = dn - (E >> 4 | C << 4 | (b & 1) << 12), r[d + 5] = dn - (b >> 1 | (T & 63) << 7), r[d + 6] = dn - (T >> 6 | F << 2 | (G & 7) << 10), r[d + 7] = dn - (G >> 3 | $ << 5);
  }
}
function cw(r, i, a, o) {
  for (let c = 0; c < 32; c++) {
    const d = o + (c << 3), p = i + c * 3, m = 2 - a[d], g = 2 - a[d + 1], y = 2 - a[d + 2], x = 2 - a[d + 3], v = 2 - a[d + 4], k = 2 - a[d + 5], E = 2 - a[d + 6], C = 2 - a[d + 7];
    r[p] = m | g << 3 | y << 6, r[p + 1] = y >> 2 | x << 1 | v << 4 | k << 7, r[p + 2] = k >> 1 | E << 2 | C << 5;
  }
}
function uw(r, i, a, o) {
  for (let c = 0; c < 32; c++) {
    const d = i + (c << 3), p = o + c * 3, m = a[p], g = a[p + 1], y = a[p + 2], x = m & 7, v = m >> 3 & 7, k = m >> 6 | (g & 1) << 2, E = g >> 1 & 7, C = g >> 4 & 7, b = g >> 7 | (y & 3) << 1, T = y >> 2 & 7, F = y >> 5;
    if ((x | v | k | E | C | b | T | F) > 4 && (x > 4 || v > 4 || k > 4 || E > 4 || C > 4 || b > 4 || T > 4 || F > 4))
      throw new Error("malformed key s1/s2 outside of ETA range [-2, 2]");
    r[d] = 2 - x, r[d + 1] = 2 - v, r[d + 2] = 2 - k, r[d + 3] = 2 - E, r[d + 4] = 2 - C, r[d + 5] = 2 - b, r[d + 6] = 2 - T, r[d + 7] = 2 - F;
  }
}
function dw(r, i, a, o) {
  for (let c = 0; c < 128; c++) {
    const d = o + (c << 1), p = i + c, m = 4 - a[d], g = 4 - a[d + 1];
    r[p] = m | g << 4;
  }
}
function fw(r, i, a, o) {
  for (let c = 0; c < 128; c++) {
    const d = i + (c << 1), p = o + c, m = a[p], g = m & 15, y = m >> 4;
    if (g > 8 || y > 8)
      throw new Error("malformed key s1/s2 outside of ETA range [-4, 4]");
    r[d] = 4 - g, r[d + 1] = 4 - y;
  }
}
function hw(r, i, a, o) {
  for (let c = 0; c < 64; c++) {
    const d = o + (c << 2), p = i + c * 9, m = ir - a[d], g = ir - a[d + 1], y = ir - a[d + 2], x = ir - a[d + 3];
    r[p] = m, r[p + 1] = m >> 8, r[p + 2] = m >> 16 | g << 2, r[p + 3] = g >> 6, r[p + 4] = g >> 14 | y << 4, r[p + 5] = y >> 4, r[p + 6] = y >> 12 | x << 6, r[p + 7] = x >> 2, r[p + 8] = x >> 10;
  }
}
function pw(r, i, a, o) {
  for (let c = 0; c < 64; c++) {
    const d = i + (c << 2), p = o + c * 9, m = a[p], g = a[p + 1], y = a[p + 2], x = a[p + 3], v = a[p + 4], k = a[p + 5], E = a[p + 6], C = a[p + 7], b = a[p + 8];
    r[d] = ir - (m | g << 8 | (y & 3) << 16), r[d + 1] = ir - (y >> 2 | x << 6 | (v & 15) << 14), r[d + 2] = ir - (v >> 4 | k << 4 | (E & 63) << 12), r[d + 3] = ir - (E >> 6 | C << 2 | b << 10);
  }
}
function mw(r, i, a, o) {
  for (let c = 0; c < 128; c++) {
    const d = o + (c << 1), p = i + c * 5, m = Cl - a[d], g = Cl - a[d + 1];
    r[p] = m, r[p + 1] = m >> 8, r[p + 2] = m >> 16 | g << 4, r[p + 3] = g >> 4, r[p + 4] = g >> 12;
  }
}
function gw(r, i, a, o) {
  for (let c = 0; c < 128; c++) {
    const d = i + (c << 1), p = o + c * 5, m = a[p], g = a[p + 1], y = a[p + 2], x = a[p + 3], v = a[p + 4];
    r[d] = Cl - (m | g << 8 | (y & 15) << 16), r[d + 1] = Cl - (y >> 4 | x << 4 | v << 12);
  }
}
function Za() {
  const r = new ArrayBuffer(200);
  return { st: new Uint8Array(r), st32: new Uint32Array(r) };
}
function kr(r) {
  P1(r), Zv(r), P1(r);
}
function N2(r, i, a, o) {
  const { st: c, st32: d } = r;
  d.fill(0);
  let p = 0;
  const m = (g) => {
    const y = g.length;
    let x = 0;
    if (p === 0 && (g.byteOffset & 3) === 0 && y >= 136) {
      const v = new Uint32Array(g.buffer, g.byteOffset, y >> 2);
      let k = 0;
      for (; y - x >= 136; ) {
        for (let E = 0; E < 34; E++)
          d[E] ^= v[k + E];
        kr(d), k += 34, x += 136;
      }
    }
    for (; x < y; )
      c[p++] ^= g[x++], p === 136 && (kr(d), p = 0);
  };
  m(i), a && m(a), o && m(o), c[p] ^= 31, c[135] ^= 128, kr(d);
}
function Rs(r, i, a, o, c) {
  N2(r, i, a, o);
  const { st: d, st32: p } = r;
  let m = 0;
  const g = c.length;
  for (; m < g; ) {
    m > 0 && kr(p);
    const y = Math.min(136, g - m);
    c.set(d.subarray(0, y), m), m += y;
  }
}
function yw(r, i, a, o, c, d) {
  const { st: p, st32: m } = r;
  m.fill(0), p.set(i, 0), p[32] = a, p[33] = o, p[34] = 31, p[167] = 128;
  let g = 0;
  for (; g < me; ) {
    kr(m);
    for (let y = 0; y < 168 && g < me; y += 3) {
      const x = (p[y] | p[y + 1] << 8 | p[y + 2] << 16) & 8388607;
      x < be && (c[d + g++] = x);
    }
  }
}
function gd(r, i, a, o, c, d, p) {
  const { st: m, st32: g } = r;
  g.fill(0), m.set(i, 0), m[32] = a, m[33] = o, m[34] = 31, m[167] = 128;
  let y = 0;
  for (; y < me; ) {
    kr(g);
    for (let x = 0; x < 168 && y < me; x += 3) {
      const v = (m[x] | m[x + 1] << 8 | m[x + 2] << 16) & 8388607;
      v < be && (c[y] += v * d[p + y], y++);
    }
  }
}
function mp(r, i, a, o, c, d) {
  const { st: p, st32: m } = r;
  m.fill(0), p.set(i, 0), p[64] = a & 255, p[65] = a >> 8 & 255, p[66] = 31, p[135] = 128;
  let g = 0;
  if (o === 2)
    for (; g < me; ) {
      kr(m);
      for (let y = 0; y < 136 && g < me; y++) {
        const x = p[y], v = x & 15, k = x >> 4;
        v < 15 && (c[d + g++] = 2 - (v - (205 * v >> 10) * 5)), k < 15 && g < me && (c[d + g++] = 2 - (k - (205 * k >> 10) * 5));
      }
    }
  else
    for (; g < me; ) {
      kr(m);
      for (let y = 0; y < 136 && g < me; y++) {
        const x = p[y], v = x & 15, k = x >> 4;
        v < 9 && (c[d + g++] = 4 - v), k < 9 && g < me && (c[d + g++] = 4 - k);
      }
    }
}
function gp(r, i, a, o) {
  o.fill(0), N2(r, i, null, null);
  const { st: c, st32: d } = r;
  let p = (c[0] | c[1] << 8 | c[2] << 16 | c[3] << 24) >>> 0, m = (c[4] | c[5] << 8 | c[6] << 16 | c[7] << 24) >>> 0, g = 8;
  const y = me - a;
  for (let x = y; x < me; x++) {
    let v;
    do
      g >= 136 && (kr(d), g = 0), v = c[g++];
    while (v > x);
    o[x] = o[v];
    const k = x - y < 32 ? p & 1 : m & 1;
    x - y < 32 ? p >>>= 1 : m >>>= 1, o[v] = 1 - (k << 1);
  }
}
function xw(r) {
  const i = r === Nl, a = 2 * r;
  return { highBitsAndPackW1: (p, m, g, y, x) => {
    if (i)
      for (let v = 0; v < me; v += 2) {
        let k = p[m + v];
        k = k + (k >> 31 & be) | 0, k = k - (be - 1 - k >> 31 & be) | 0, p[m + v] = k;
        const E = Math.imul(k + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        g[m + v] = E;
        let C = p[m + v + 1];
        C = C + (C >> 31 & be) | 0, C = C - (be - 1 - C >> 31 & be) | 0, p[m + v + 1] = C;
        const b = Math.imul(C + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        g[m + v + 1] = b, y[x++] = E | b << 4;
      }
    else
      for (let v = 0; v < me; v += 4) {
        let k = p[m + v];
        k = k + (k >> 31 & be) | 0, k = k - (be - 1 - k >> 31 & be) | 0, p[m + v] = k;
        let E = Math.imul(k + 127 >> 7, 11275) + (1 << 23) >> 24;
        E ^= 43 - E >> 31 & E, g[m + v] = E;
        let C = p[m + v + 1];
        C = C + (C >> 31 & be) | 0, C = C - (be - 1 - C >> 31 & be) | 0, p[m + v + 1] = C;
        let b = Math.imul(C + 127 >> 7, 11275) + (1 << 23) >> 24;
        b ^= 43 - b >> 31 & b, g[m + v + 1] = b;
        let T = p[m + v + 2];
        T = T + (T >> 31 & be) | 0, T = T - (be - 1 - T >> 31 & be) | 0, p[m + v + 2] = T;
        let F = Math.imul(T + 127 >> 7, 11275) + (1 << 23) >> 24;
        F ^= 43 - F >> 31 & F, g[m + v + 2] = F;
        let G = p[m + v + 3];
        G = G + (G >> 31 & be) | 0, G = G - (be - 1 - G >> 31 & be) | 0, p[m + v + 3] = G;
        let $ = Math.imul(G + 127 >> 7, 11275) + (1 << 23) >> 24;
        $ ^= 43 - $ >> 31 & $, g[m + v + 3] = $, y[x++] = E | b << 6, y[x++] = b >> 2 | F << 4, y[x++] = F >> 4 | $ << 2;
      }
  }, lowBitsSub: (p, m, g, y) => {
    if (i)
      for (let x = 0; x < me; x++) {
        let v = y[x];
        v = v + (v >> 31 & be) | 0, v = v - (Or - v >> 31 & be) | 0;
        let k = g[m + x] - v | 0;
        k = k + (k >> 31 & be) | 0, k = k - (be - 1 - k >> 31 & be) | 0;
        const E = Math.imul(k + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        let C = k - Math.imul(E, a) | 0;
        C = C - (Or - C >> 31 & be) | 0, p[m + x] = C;
      }
    else
      for (let x = 0; x < me; x++) {
        let v = y[x];
        v = v + (v >> 31 & be) | 0, v = v - (Or - v >> 31 & be) | 0;
        let k = g[m + x] - v | 0;
        k = k + (k >> 31 & be) | 0, k = k - (be - 1 - k >> 31 & be) | 0;
        let E = Math.imul(k + 127 >> 7, 11275) + (1 << 23) >> 24;
        E ^= 43 - E >> 31 & E;
        let C = k - Math.imul(E, a) | 0;
        C = C - (Or - C >> 31 & be) | 0, p[m + x] = C;
      }
  }, useHintAndPackW1: (p, m, g, y) => {
    if (i)
      for (let x = 0; x < me; x += 2) {
        let v = p[x];
        v = v + (v >> 31 & be) | 0, v = v - (be - 1 - v >> 31 & be) | 0;
        let k = Math.imul(v + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        if (m[x]) {
          let b = v - Math.imul(k, a) | 0;
          b = b - (Or - b >> 31 & be) | 0, k = b > 0 ? k + 1 & 15 : k - 1 & 15;
        }
        let E = p[x + 1];
        E = E + (E >> 31 & be) | 0, E = E - (be - 1 - E >> 31 & be) | 0;
        let C = Math.imul(E + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        if (m[x + 1]) {
          let b = E - Math.imul(C, a) | 0;
          b = b - (Or - b >> 31 & be) | 0, C = b > 0 ? C + 1 & 15 : C - 1 & 15;
        }
        g[y++] = k | C << 4;
      }
    else {
      const x = (v) => {
        let k = p[v];
        k = k + (k >> 31 & be) | 0, k = k - (be - 1 - k >> 31 & be) | 0;
        let E = Math.imul(k + 127 >> 7, 11275) + (1 << 23) >> 24;
        if (E ^= 43 - E >> 31 & E, m[v]) {
          let C = k - Math.imul(E, a) | 0;
          C = C - (Or - C >> 31 & be) | 0, E = C > 0 ? E === 43 ? 0 : E + 1 : E === 0 ? 43 : E - 1;
        }
        return E;
      };
      for (let v = 0; v < me; v += 4) {
        const k = x(v), E = x(v + 1), C = x(v + 2), b = x(v + 3);
        g[y++] = k | E << 6, g[y++] = E >> 2 | C << 4, g[y++] = C >> 4 | b << 2;
      }
    }
  } };
}
function vw(r) {
  const i = r, { K: a, L: o, GAMMA1: c, GAMMA2: d, TAU: p, ETA: m, OMEGA: g } = i, { CRH_BYTES: y, TR_BYTES: x, C_TILDE_BYTES: v, securityLevel: k } = i;
  if (![2, 4].includes(m))
    throw new Error("Wrong ETA");
  if (![ir, Cl].includes(c))
    throw new Error("Wrong GAMMA1");
  if (![C2, Nl].includes(d))
    throw new Error("Wrong GAMMA2");
  const E = p * m, C = d === Nl, b = 1 / be, { highBitsAndPackW1: T, lowBitsSub: F, useHintAndPackW1: G } = xw(d), $ = m === 2 ? 96 : 128, V = c === ir ? 576 : 640, _ = C ? 128 : 192, J = 32 + a * 320, te = 64 + x + (o + a) * $ + a * 416, Z = v + o * V + g + a, X = m === 2 ? cw : dw, z = m === 2 ? uw : fw, U = c === ir ? hw : mw, H = c === ir ? pw : gw, ue = (W, I, Y, ne, S) => {
    const L = ne, M = ne + 256, B = ne + 512, K = ne + 768;
    if (o === 7) {
      const re = ne + 1024, oe = ne + 1280, de = ne + 1536;
      for (let ce = 0; ce < me; ce++) {
        const ge = Y[L + ce] * S[ce] + Y[M + ce] * S[256 + ce] + Y[B + ce] * S[512 + ce] + Y[K + ce] * S[768 + ce] + Y[re + ce] * S[1024 + ce] + Y[oe + ce] * S[1280 + ce] + Y[de + ce] * S[1536 + ce];
        W[I + ce] = ge - (ge * b | 0) * be | 0;
      }
    } else if (o === 5) {
      const re = ne + 1024;
      for (let oe = 0; oe < me; oe++) {
        const de = Y[L + oe] * S[oe] + Y[M + oe] * S[256 + oe] + Y[B + oe] * S[512 + oe] + Y[K + oe] * S[768 + oe] + Y[re + oe] * S[1024 + oe];
        W[I + oe] = de - (de * b | 0) * be | 0;
      }
    } else
      for (let re = 0; re < me; re++) {
        const oe = Y[L + re] * S[re] + Y[M + re] * S[256 + re] + Y[B + re] * S[512 + re] + Y[K + re] * S[768 + re];
        W[I + re] = oe - (oe * b | 0) * be | 0;
      }
  }, se = (W, I, Y, ne, S, L) => {
    const { st: M, st32: B } = W;
    B.fill(0), M.set(I, 0), M[64] = Y & 255, M[65] = Y >> 8 & 255, M[66] = 31, M[135] = 128;
    let K = 0;
    for (let re = 0; re < 4; re++)
      kr(B), ne.set(M.subarray(0, 136), K), K += 136;
    kr(B), ne.set(M.subarray(0, V - 544), K), H(S, L, ne, 0);
  }, O = 32, R = Object.freeze({
    info: Object.freeze({ type: "internal-ml-dsa" }),
    lengths: Object.freeze({
      secretKey: te,
      publicKey: J,
      seed: 32,
      signature: Z,
      signRand: O
    }),
    keygen: (W) => {
      const I = new Uint8Array(34), Y = W === void 0;
      Y && (W = op(32)), sr(W, 32, "seed"), I.set(W), Y && vr(W), I[32] = a, I[33] = o;
      const ne = Za(), S = new Uint8Array(128), L = new Int32Array(o * me), M = new Int32Array(a * me), B = new Int32Array(o * me), K = new Float64Array(me), re = new Int32Array(me), oe = new Int32Array(me), de = new Int32Array(me);
      try {
        Rs(ne, I, null, null, S);
        const ce = S.subarray(0, 32), ge = S.subarray(32, 96), Ie = S.subarray(96, 128);
        for (let je = 0; je < o; je++)
          mp(ne, ge, je, m, L, je * me);
        for (let je = 0; je < a; je++)
          mp(ne, ge, o + je, m, M, je * me);
        B.set(L);
        for (let je = 0; je < o; je++)
          Pr(B, je * me);
        const Re = new Uint8Array(J);
        Re.set(ce, 0);
        const xe = new Uint8Array(te);
        xe.set(ce, 0), xe.set(Ie, 32);
        let Fe = 64 + x;
        for (let je = 0; je < o; je++, Fe += $)
          X(xe, Fe, L, je * me);
        for (let je = 0; je < a; je++, Fe += $)
          X(xe, Fe, M, je * me);
        for (let je = 0, Ee = 32; je < a; je++, Ee += 320, Fe += 416) {
          K.fill(0);
          for (let Ce = 0; Ce < o; Ce++)
            gd(ne, ce, Ce, je, K, B, Ce * me);
          for (let Ce = 0; Ce < me; Ce++) {
            const Ne = K[Ce];
            re[Ce] = Ne - (Ne * b | 0) * be | 0;
          }
          ko(re, 0), hp(de, oe, re, M, je * me), pp(Re, Ee, de), lw(xe, Fe, oe);
        }
        return Rs(ne, Re, null, null, xe.subarray(64, 64 + x)), { publicKey: Re, secretKey: xe };
      } finally {
        vr(ne.st, I, S, L, M, B, re, oe, de), K.fill(0);
      }
    },
    getPublicKey: (W) => {
      sr(W, te, "secretKey");
      const I = W.subarray(0, 32), Y = Za(), ne = new Int32Array(o * me), S = new Int32Array(a * me), L = new Float64Array(me), M = new Int32Array(me), B = new Int32Array(me);
      try {
        let K = 64 + x;
        for (let oe = 0; oe < o; oe++, K += $)
          z(ne, oe * me, W, K), Pr(ne, oe * me);
        for (let oe = 0; oe < a; oe++, K += $)
          z(S, oe * me, W, K);
        const re = new Uint8Array(J);
        re.set(I, 0);
        for (let oe = 0, de = 32; oe < a; oe++, de += 320) {
          L.fill(0);
          for (let ce = 0; ce < o; ce++)
            gd(Y, I, ce, oe, L, ne, ce * me);
          for (let ce = 0; ce < me; ce++) {
            const ge = L[ce];
            M[ce] = ge - (ge * b | 0) * be | 0;
          }
          ko(M, 0), hp(B, M, M, S, oe * me), pp(re, de, B);
        }
        return re;
      } finally {
        vr(Y.st, ne, S, M, B), L.fill(0);
      }
    },
    // NOTE: random is optional.
    sign: (W, I, Y = {}) => {
      Y = pd(Y, up), Y = dp(Y, up);
      const { extraEntropy: ne, externalMu: S = !1 } = Y;
      S ? sr(W, y, "mu") : sr(W, void 0, "msg");
      const L = ne === !1 || ne === void 0, M = ne === !1 ? new Uint8Array(32) : ne === void 0 ? op(O) : ne;
      sr(M, 32, "extraEntropy");
      const B = new Int32Array(o * me), K = new Int32Array(a * me), re = new Int32Array(a * me);
      try {
        sr(I, te, "secretKey");
        let Je = 64 + x;
        for (let st = 0; st < o; st++, Je += $)
          z(B, st * me, I, Je), Pr(B, st * me);
        for (let st = 0; st < a; st++, Je += $)
          z(K, st * me, I, Je), Pr(K, st * me);
        for (let st = 0; st < a; st++, Je += 416)
          aw(re, st * me, I, Je), Pr(re, st * me);
      } catch (Je) {
        throw vr(B, K, re), L && vr(M), Je;
      }
      const oe = I.subarray(0, 32), de = I.subarray(32, 64), ce = I.subarray(64, 64 + x), ge = Za(), Ie = new Int32Array(a * o * me), Re = S ? W : new Uint8Array(y), xe = new Uint8Array(y), Fe = new Uint8Array(V), je = new Int32Array(o * me), Ee = new Int32Array(o * me), Ce = new Int32Array(a * me), Ne = new Uint8Array(a * me), ze = new Uint8Array(y + a * _), Ze = new Uint8Array(v), Xe = new Int32Array(me), Ue = new Int32Array(o * me), De = new Int32Array(me), tt = new Int32Array(a * me), et = new Uint8Array(g + a);
      try {
        for (let Je = 0; Je < a; Je++)
          for (let st = 0; st < o; st++)
            yw(ge, oe, st, Je, Ie, (Je * o + st) * me);
        S || Rs(ge, ce, W, null, Re), Rs(ge, de, M, Re, xe), L && vr(M), ze.set(Re, 0);
        e: for (let Je = 0; ; ) {
          for (let Ve = 0; Ve < o; Ve++, Je++)
            se(ge, xe, Je, Fe, je, Ve * me);
          Ee.set(je);
          for (let Ve = 0; Ve < o; Ve++)
            Pr(Ee, Ve * me);
          for (let Ve = 0, at = y; Ve < a; Ve++, at += _) {
            const xt = Ve * me;
            ue(Ce, xt, Ie, Ve * o * me, Ee), ko(Ce, xt), T(Ce, xt, Ne, ze, at);
          }
          Rs(ge, ze, null, null, Ze), gp(ge, Ze, p, Xe), Pr(Xe, 0);
          for (let Ve = 0; Ve < o; Ve++) {
            const at = Ve * me;
            md(De, B, at, Xe), ko(De, 0), fp(De);
            for (let xt = 0; xt < me; xt++)
              Ue[at + xt] = De[xt] + je[at + xt] | 0;
            if (Va(Ue, at, c - E))
              continue e;
          }
          for (let Ve = 0; Ve < a; Ve++) {
            const at = Ve * me;
            if (md(De, K, at, Xe), ko(De, 0), F(tt, at, Ce, De), Va(tt, at, d - E))
              continue e;
          }
          let st = 0;
          et.fill(0);
          for (let Ve = 0; Ve < a; Ve++) {
            const at = Ve * me;
            if (md(De, re, at, Xe), ko(De, 0), fp(De), Va(De, 0, d))
              continue e;
            for (let xt = 0; xt < me; xt++) {
              const wt = tt[at + xt] + De[xt] | 0;
              if (wt > d || wt < -d || wt === -d && Ne[at + xt] !== 0) {
                if (st >= g)
                  continue e;
                et[st++] = xt;
              }
            }
            et[g + Ve] = st;
          }
          const $t = new Uint8Array(Z);
          $t.set(Ze, 0);
          let Et = v;
          for (let Ve = 0; Ve < o; Ve++, Et += V)
            U($t, Et, Ue, Ve * me);
          return $t.set(et, Et), $t;
        }
      } finally {
        vr(ge.st, Ie, B, K, re, xe, Fe, je, Ee, Ce, Ne, ze, Ze, Xe, Ue, De, tt, et), L && vr(M), S || vr(Re);
      }
    },
    verify: (W, I, Y, ne = {}) => {
      ne = dp(ne, nw);
      const { externalMu: S = !1 } = ne;
      S ? sr(I, y, "mu") : sr(I, void 0, "msg"), sr(Y, J, "publicKey"), sr(W, Z, "signature");
      const L = Gv(W), M = L.subarray(0, v), B = v + o * V;
      let K = 0;
      for (let Ne = 0; Ne < a; Ne++) {
        const ze = L[B + g + Ne];
        if (ze < K || ze > g)
          return !1;
        for (let Ze = K + 1; Ze < ze; Ze++)
          if (L[B + Ze] <= L[B + Ze - 1])
            return !1;
        K = ze;
      }
      for (let Ne = K; Ne < g; Ne++)
        if (L[B + Ne] !== 0)
          return !1;
      const re = new Int32Array(o * me);
      for (let Ne = 0; Ne < o; Ne++) {
        if (H(re, Ne * me, L, v + Ne * V), Va(re, Ne * me, c - E))
          return !1;
        Pr(re, Ne * me);
      }
      const oe = Za(), de = Y.subarray(0, 32), ce = new Uint8Array(x);
      Rs(oe, Y, null, null, ce);
      const ge = S ? I : new Uint8Array(y);
      S || Rs(oe, ce, I, null, ge);
      const Ie = new Int32Array(me);
      gp(oe, M, p, Ie), Pr(Ie, 0);
      const Re = new Uint8Array(y + a * _);
      Re.set(ge, 0);
      const xe = new Float64Array(me), Fe = new Int32Array(me), je = new Int32Array(me), Ee = new Uint8Array(me);
      for (let Ne = 0, ze = 0, Ze = y; Ne < a; Ne++, Ze += _) {
        iw(je, Y, 32 + Ne * 320);
        for (let Ue = 0; Ue < me; Ue++)
          je[Ue] <<= vi;
        Pr(je, 0), xe.fill(0);
        for (let Ue = 0; Ue < o; Ue++)
          gd(oe, de, Ue, Ne, xe, re, Ue * me);
        for (let Ue = 0; Ue < me; Ue++) {
          const De = je[Ue], tt = Ie[Ue], et = Math.imul(De, tt) - Math.imul(De * tt * b | 0, be) | 0, Je = xe[Ue] - et;
          Fe[Ue] = Je - (Je * b | 0) * be | 0;
        }
        ko(Fe, 0);
        const Xe = L[B + g + Ne];
        for (let Ue = ze; Ue < Xe; Ue++)
          Ee[L[B + Ue]] = 1;
        G(Fe, Ee, Re, Ze);
        for (let Ue = ze; Ue < Xe; Ue++)
          Ee[L[B + Ue]] = 0;
        ze = Xe;
      }
      const Ce = new Uint8Array(v);
      return Rs(oe, Re, null, null, Ce), b2(M, Ce);
    }
  });
  return Object.freeze({
    info: Object.freeze({ type: "ml-dsa" }),
    internal: R,
    securityLevel: k,
    keygen: R.keygen,
    lengths: R.lengths,
    getPublicKey: R.getPublicKey,
    sign: (W, I, Y = {}) => {
      Y = pd(Y);
      const ne = ap(W, Y.context), S = R.sign(ne, I, {
        extraEntropy: Y.extraEntropy,
        externalMu: !1
      });
      return vr(ne), S;
    },
    verify: (W, I, Y, ne = {}) => (ne = lp(ne), sr(W, void 0, "signature"), R.verify(W, ap(I, ne.context), Y, { externalMu: !1 })),
    prehash: (W) => {
      E2(W, k);
      const I = W;
      return Object.freeze({
        info: Object.freeze({ type: "hashml-dsa" }),
        securityLevel: k,
        lengths: R.lengths,
        keygen: R.keygen,
        getPublicKey: R.getPublicKey,
        sign: (Y, ne, S = {}) => {
          S = pd(S);
          const L = cp(I, Y, S.context), M = R.sign(L, ne, {
            extraEntropy: S.extraEntropy,
            externalMu: !1
          });
          return vr(L), M;
        },
        verify: (Y, ne, S, L = {}) => (L = lp(L), sr(Y, void 0, "signature"), R.verify(Y, cp(I, ne, L.context), S, {
          externalMu: !1
        }))
      });
    }
  });
}
const ww = vw({
  ...ow[3],
  CRH_BYTES: 64,
  TR_BYTES: 64,
  C_TILDE_BYTES: 48,
  securityLevel: 192
}), T2 = 6e5, M2 = "ML-DSA-65", L2 = new TextEncoder(), yp = (r) => crypto.getRandomValues(new Uint8Array(r));
async function _2(r, i) {
  const a = await crypto.subtle.importKey(
    "raw",
    L2.encode(r),
    "PBKDF2",
    !1,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: i, iterations: T2, hash: "SHA-256" },
    a,
    { name: "AES-GCM", length: 256 },
    !1,
    ["encrypt", "decrypt"]
  );
}
async function kw(r) {
  const i = yp(16), a = yp(12), o = await _2(r, i), c = {};
  for (const g of Ro)
    if (g.name === "Solana") {
      const { secretKey: y, publicKey: x } = Tv.keygen();
      c[g.name] = zm.encode(
        new Uint8Array([...y, ...x])
      ), y.fill(0);
    } else {
      const y = Fv.utils.randomSecretKey();
      c[g.name] = kx.encode(y), y.fill(0);
    }
  const d = ww.keygen();
  c[M2] = bo.encode(d.secretKey), d.secretKey.fill(0);
  const p = L2.encode(JSON.stringify(c)), m = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: a },
    o,
    p
  );
  return p.fill(0), JSON.stringify({
    format: "eukleia-test-only-v1",
    kdf: "PBKDF2-SHA256",
    iterations: T2,
    cipher: "AES-256-GCM",
    salt: bo.encode(i),
    iv: bo.encode(a),
    ciphertext: bo.encode(new Uint8Array(m))
  });
}
async function jw(r, i) {
  const a = JSON.parse(r);
  if (a.format !== "eukleia-test-only-v1") throw Error();
  const o = await _2(
    i,
    new Uint8Array(bo.decode(a.salt))
  ), c = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: new Uint8Array(bo.decode(a.iv)) },
    o,
    new Uint8Array(bo.decode(a.ciphertext))
  ), d = JSON.parse(new TextDecoder().decode(c));
  return new Uint8Array(c).fill(0), d;
}
function bw({ user: r }) {
  const i = "eukleia.test-keys.v1." + r, [a, o] = A.useState(() => {
    try {
      return !!localStorage.getItem(i);
    } catch {
      return !1;
    }
  }), c = A.useRef(null), [d, p] = A.useState("wallet"), [m, g] = A.useState("Solana"), [y, x] = A.useState(""), [v, k] = A.useState(""), [E, C] = A.useState(!1), [b, T] = A.useState(!1), F = d === "quantum" ? M2 : m, G = () => {
    x(""), k(""), T(!1), c.current?.querySelector("form")?.reset();
  };
  function $(_) {
    G(), p(_), c.current?.showModal();
  }
  A.useEffect(() => {
    if (!y) return;
    const _ = () => x(""), J = setTimeout(_, 2e4);
    return window.addEventListener("blur", _), document.addEventListener("visibilitychange", _), () => {
      clearTimeout(J), window.removeEventListener("blur", _), document.removeEventListener("visibilitychange", _);
    };
  }, [y]);
  async function V(_) {
    _.preventDefault();
    const J = _.currentTarget, te = new FormData(J), Z = String(te.get("password"));
    if (k(""), !a && Z !== te.get("repeat")) {
      k("Passwords do not match.");
      return;
    }
    C(!0);
    try {
      const X = localStorage.getItem(i);
      if (a) {
        if (!X) throw Error();
        const z = await jw(X, Z);
        if (!c.current?.open || document.hidden) return;
        if (d === "backup") {
          const U = URL.createObjectURL(
            new Blob([X], { type: "application/json" })
          ), H = document.createElement("a");
          H.href = U, H.download = "eukleia-test-keys.encrypted.json", H.click(), setTimeout(() => URL.revokeObjectURL(U), 1e4), c.current.close();
        } else x(z[F]);
      } else {
        if (X) {
          o(!0);
          return;
        }
        const z = await kw(Z);
        if (!c.current?.open) return;
        localStorage.getItem(i) || localStorage.setItem(i, z), o(!0), T(!0);
      }
    } catch {
      k(
        a ? "Unable to unlock. Check your password and local data." : "Could not create test keys. Check browser storage."
      );
    } finally {
      J.reset(), C(!1);
    }
  }
  return /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack ed-keys", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
      /* @__PURE__ */ n.jsx("b", { children: "Wallets & keys" }),
      /* @__PURE__ */ n.jsx("small", { children: "Test only" })
    ] }),
    /* @__PURE__ */ n.jsx("small", { children: "Separate from the demo portfolio. Never send funds to test wallets." }),
    /* @__PURE__ */ n.jsxs("button", { disabled: E, onClick: () => $("wallet"), children: [
      /* @__PURE__ */ n.jsx(iy, {}),
      "Wallet keys · ",
      Ro.length,
      " networks"
    ] }),
    /* @__PURE__ */ n.jsxs("button", { disabled: E, onClick: () => $("quantum"), children: [
      /* @__PURE__ */ n.jsx(gy, {}),
      "Post-quantum key"
    ] }),
    a && /* @__PURE__ */ n.jsxs("button", { disabled: E, onClick: () => $("backup"), children: [
      /* @__PURE__ */ n.jsx(ry, {}),
      "Export all · Encrypted JSON"
    ] }),
    /* @__PURE__ */ n.jsx("dialog", { ref: c, "aria-label": "Test key management", onClose: G, children: /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
        /* @__PURE__ */ n.jsx("b", { children: d === "quantum" ? "Post-quantum key" : d === "backup" ? "Export all keys" : "Wallet keys" }),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-label": "Close keys",
            onClick: () => c.current?.close(),
            children: /* @__PURE__ */ n.jsx(_t, {})
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx("small", { children: d === "quantum" ? "ML-DSA-65 · Standalone signing key. Not connected to trades or recovery." : d === "backup" ? "All test networks and ML-DSA-65. Restore in the app is not available yet." : "One independent test key per network. No real funds." }),
      b && /* @__PURE__ */ n.jsx("small", { role: "status", children: "Test keys created on this device." }),
      a && d === "wallet" && !y && /* @__PURE__ */ n.jsx(
        "select",
        {
          disabled: E,
          "aria-label": "Wallet network",
          value: m,
          onChange: (_) => g(_.target.value),
          children: Ro.map((_) => /* @__PURE__ */ n.jsx("option", { children: _.name }, _.id))
        }
      ),
      y ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
        /* @__PURE__ */ n.jsxs("b", { children: [
          F,
          " ·",
          " ",
          d === "quantum" ? "Base64" : m === "Solana" ? "Base58" : "Hex"
        ] }),
        /* @__PURE__ */ n.jsx("small", { children: "Private test key. Keep it secret. Hides after 20 seconds." }),
        /* @__PURE__ */ n.jsx(
          "textarea",
          {
            "aria-label": "Private test key",
            spellCheck: !1,
            readOnly: !0,
            value: y,
            onFocus: (_) => _.target.select()
          }
        ),
        /* @__PURE__ */ n.jsx("button", { onClick: () => x(""), children: "Hide key" })
      ] }) : /* @__PURE__ */ n.jsxs("form", { className: "ed-stack", onSubmit: V, children: [
        !a && /* @__PURE__ */ n.jsx("small", { children: "Create a local test set for all networks and ML-DSA-65. Use a new password. Losing it or clearing browser data can permanently lock you out." }),
        /* @__PURE__ */ n.jsxs("label", { children: [
          a ? "Test key password" : "New test password · 12+ characters",
          /* @__PURE__ */ n.jsx(
            "input",
            {
              name: "password",
              autoComplete: "off",
              type: "password",
              minLength: 12,
              required: !0
            }
          )
        ] }),
        !a && /* @__PURE__ */ n.jsxs("label", { children: [
          "Confirm password",
          /* @__PURE__ */ n.jsx(
            "input",
            {
              name: "repeat",
              autoComplete: "off",
              type: "password",
              required: !0
            }
          )
        ] }),
        v && /* @__PURE__ */ n.jsx("small", { role: "alert", children: v }),
        /* @__PURE__ */ n.jsxs("button", { className: "ed-primary", disabled: E, children: [
          /* @__PURE__ */ n.jsx(Fd, {}),
          E ? "Working…" : a ? d === "backup" ? "Download encrypted file" : "Reveal private test key" : "Create test keys"
        ] })
      ] })
    ] }) })
  ] });
}
const R2 = { BTC: 8253038, ETH: 1, BNB: 56, SOL: 792703809 }, A2 = Object.keys(R2), Sw = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
function Ew() {
  const [r, i] = A.useState([]), [a, o] = A.useState();
  return A.useEffect(() => {
    let c, d, p;
    async function m() {
      const v = new AbortController();
      c = v;
      const k = window.setTimeout(() => v.abort(), 9e3);
      try {
        const E = await fetch("https://api.coinbase.com/v2/exchange-rates?currency=USD", {
          signal: v.signal,
          cache: "no-store",
          referrerPolicy: "no-referrer"
        });
        if (!E.ok) throw new Error("Rates unavailable");
        const { data: C } = await E.json();
        if (C.currency !== "USD") throw new Error("Unexpected currency");
        const b = A2.map((T) => 1 / Number(C.rates[T]));
        v === c && i(b);
      } catch {
        v === c && i([]);
      } finally {
        clearTimeout(k);
      }
    }
    async function g() {
      const v = new AbortController();
      p = v;
      const k = window.setTimeout(() => v.abort(), 5e3), E = performance.now();
      try {
        const C = await fetch("style.css", {
          method: "HEAD",
          cache: "no-store",
          signal: v.signal
        });
        p === v && o(C.ok ? Math.round(performance.now() - E) : void 0);
      } catch {
        p === v && o(void 0);
      } finally {
        clearTimeout(k);
      }
    }
    function y() {
      c?.abort(), c = void 0, clearInterval(d), p?.abort(), p = void 0;
    }
    function x() {
      if (y(), !document.hidden && (i([]), location.protocol.startsWith("http"))) {
        const v = () => {
          g(), m();
        };
        v(), d = window.setInterval(v, 3e4);
      }
    }
    return x(), document.addEventListener("visibilitychange", x), () => {
      y(), document.removeEventListener("visibilitychange", x);
    };
  }, []), { prices: r, ping: a };
}
const Cw = {
  X: /* @__PURE__ */ n.jsx("path", { d: "M3 3h5l13 18h-5zM21 3l-7.6 8.6M3 21l7.5-8.5" }),
  Telegram: /* @__PURE__ */ n.jsx("path", { d: "M2 11 22 3l-4 18-7-5-4 3v-6Zm5 2 10-6-6 9" }),
  Discord: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx("path", { d: "M9 5 5 6Q2 10 2 17l5 2 1-2q4 1 8 0l1 2 5-2q0-7-3-11l-4-1-1 2H10Z" }),
    /* @__PURE__ */ n.jsx("circle", { cx: "8.5", cy: "12.5", r: "1" }),
    /* @__PURE__ */ n.jsx("circle", { cx: "15.5", cy: "12.5", r: "1" })
  ] }),
  Docs: null
};
function Nw({ active: r, openPresets: i }) {
  const { prices: a, ping: o } = Ew();
  return /* @__PURE__ */ n.jsxs("footer", { className: "ed-status", "aria-label": "Connection and resources", children: [
    /* @__PURE__ */ n.jsxs("button", { className: "ed-preset-link", "aria-label": "Trade presets · P" + (r + 1), "aria-haspopup": "dialog", onClick: i, children: [
      /* @__PURE__ */ n.jsx(oc, {}),
      /* @__PURE__ */ n.jsx("span", { children: "Presets" }),
      /* @__PURE__ */ n.jsxs("b", { children: [
        "P",
        r + 1
      ] })
    ] }),
    /* @__PURE__ */ n.jsx("div", { className: "ed-quotes", "aria-label": "Coinbase USD prices", title: "Coinbase · USD market prices · Demo trades use simulated prices", children: A2.map((c, d) => /* @__PURE__ */ n.jsxs("span", { children: [
      /* @__PURE__ */ n.jsx("img", { src: "relay-chains/" + R2[c] + ".webp", alt: c, title: c }),
      Number.isFinite(a[d]) && a[d] > 0 ? Sw.format(a[d]) : "—"
    ] }, c)) }),
    /* @__PURE__ */ n.jsxs("span", { title: "HTTP response time to Eukleia", "data-ready": o !== void 0, children: [
      /* @__PURE__ */ n.jsx(yy, {}),
      /* @__PURE__ */ n.jsx("span", { className: "ed-status-label", children: "Ping" }),
      o ?? "—",
      " ms"
    ] }),
    /* @__PURE__ */ n.jsx("div", { className: "ed-resources", children: Object.entries(Cw).map(([c, d]) => /* @__PURE__ */ n.jsxs("button", { type: "button", "aria-label": c + " · Coming soon", "aria-disabled": "true", title: c + " · Coming soon", children: [
      d ? /* @__PURE__ */ n.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round", strokeLinecap: "round", "aria-hidden": "true", children: d }) : /* @__PURE__ */ n.jsx(Kg, {}),
      c !== "X" && /* @__PURE__ */ n.jsx("span", { className: d ? "ed-status-label" : "", children: c })
    ] }, c)) })
  ] });
}
const z2 = 1797279419187, or = {
  SOL: {
    chain: "solana",
    address: "So11111111111111111111111111111111111111112",
    website: "https://solana.com",
    handle: "solana",
    reverse: !1,
    marketCap: 33764859493,
    prices: [
      57.7522,
      57.84209,
      57.9695,
      57.7028,
      57.6293,
      57.42781,
      57.54053,
      56.99824,
      57.72259,
      57.68702,
      57.90396,
      57.90645,
      57.8558,
      57.78425,
      57.34726,
      57.25246,
      57.26662,
      57.17412,
      57.173,
      57.5667,
      57.57127,
      57.59707,
      57.11232,
      56.6655,
      57.1146
    ],
    holders: 3933747,
    created: "2020-03-16T14:29:00Z",
    pool: {
      chainId: "solana",
      dexId: "orca",
      baseToken: {
        address: "So11111111111111111111111111111111111111112",
        name: "Wrapped SOL",
        symbol: "SOL"
      },
      quoteToken: {
        address: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
        name: "USD Coin",
        symbol: "USDC"
      },
      pairAddress: "Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE",
      priceUsd: "56.66",
      pairCreatedAt: 1688106058e3,
      priceChange: {
        m5: -0.44,
        h1: -0.61,
        h6: -1.77,
        h24: -1.96
      },
      liquidity: {
        base: 217351,
        quote: 1792047,
        usd: 1410865193e-2
      },
      volume: {
        h24: 3176213344e-2,
        h6: 994067177e-2,
        h1: 111332582e-2,
        m5: 109238.61
      },
      txns: {
        m5: {
          buys: 65,
          sells: 85
        },
        h1: {
          buys: 919,
          sells: 1411
        },
        h6: {
          buys: 6968,
          sells: 8321
        },
        h24: {
          buys: 23031,
          sells: 24931
        }
      }
    },
    nativeChange: {
      h24: -1.48694,
      h1: -0.1488
    }
  },
  ETH: {
    chain: "ethereum",
    address: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
    website: "https://ethereum.org",
    handle: "ethereum",
    reverse: !1,
    marketCap: 176108379643,
    prices: [
      1477.133,
      1476.57,
      1477.983,
      1475.347,
      1473.379,
      1469.09,
      1474.859,
      1459.833,
      1480.902,
      1471.478,
      1472.54,
      1477.431,
      1482.968,
      1485.322,
      1471.358,
      1460.37,
      1454.98,
      1452.736,
      1449.627,
      1452.054,
      1453.168,
      1457.785,
      1447.023,
      1437.328,
      1445.984
    ],
    holders: 3701516,
    created: "2015-07-30T15:26:28Z",
    pool: {
      chainId: "ethereum",
      dexId: "uniswap",
      baseToken: {
        address: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
        name: "Wrapped Ether",
        symbol: "WETH"
      },
      quoteToken: {
        address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
        name: "USD Coin",
        symbol: "USDC"
      },
      pairAddress: "0x88e6A0c2dDD26FEEb64F039a2c41296FcB3f5640",
      priceUsd: "1437.45",
      pairCreatedAt: 1620250931e3,
      priceChange: {
        m5: -0.33,
        h1: -0.59,
        h6: -1.22,
        h24: -2.56
      },
      liquidity: {
        base: 32079,
        quote: 8163166,
        usd: 5427607343e-2
      },
      volume: {
        h24: 2731114706e-2,
        h6: 777720291e-2,
        h1: 878073.02,
        m5: 63750.61
      },
      txns: {
        m5: {
          buys: 5,
          sells: 19
        },
        h1: {
          buys: 152,
          sells: 166
        },
        h6: {
          buys: 942,
          sells: 1084
        },
        h24: {
          buys: 3163,
          sells: 2963
        }
      }
    },
    nativeChange: {
      h24: -2.27281,
      h1: 0.0206
    }
  },
  HYPE: {
    chain: "hyperevm",
    address: "0x5555555555555555555555555555555555555555",
    website: "https://hyperfoundation.org",
    handle: "HyperliquidX",
    reverse: !0,
    marketCap: 14741988734,
    prices: [
      61.48672,
      61.63738,
      61.93974,
      61.58392,
      61.65079,
      61.45608,
      61.30312,
      60.6552,
      60.90883,
      60.92678,
      60.98857,
      60.99984,
      61.37172,
      61.74821,
      61.50055,
      61.32309,
      61.53392,
      61.95092,
      61.52208,
      62.70712,
      62.60269,
      62.16233,
      62.47901,
      61.96496,
      62.10798
    ],
    holders: null,
    created: "2024-11-29T07:30:00Z",
    pool: {
      chainId: "hyperevm",
      dexId: "prjx",
      baseToken: {
        address: "0xb88339CB7199b77E23DB6E890353E22632Ba630f",
        name: "USDC",
        symbol: "USDC"
      },
      quoteToken: {
        address: "0x5555555555555555555555555555555555555555",
        name: "Wrapped HYPE",
        symbol: "WHYPE"
      },
      pairAddress: "0x6c9A33E3b592C0d65B3Ba59355d5Be0d38259285",
      priceUsd: "1.0018",
      pairCreatedAt: 175802688e4,
      priceChange: {
        m5: 0.03,
        h1: 0.14,
        h6: -0.06,
        h24: 0.1
      },
      liquidity: {
        base: 3752453,
        quote: 167351,
        usd: 1416141332e-2
      },
      volume: {
        h24: 432915554e-1,
        h6: 1781847966e-2,
        h1: 224933711e-2,
        m5: 227220.83
      },
      txns: {
        m5: {
          buys: 51,
          sells: 28
        },
        h1: {
          buys: 433,
          sells: 377
        },
        h6: {
          buys: 3140,
          sells: 2825
        },
        h24: {
          buys: 9041,
          sells: 8394
        }
      }
    },
    nativeChange: {
      h24: 0.76897,
      h1: 0.1739
    }
  },
  BNB: {
    chain: "bsc",
    address: "0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c",
    website: "https://bnbchain.org",
    handle: "BNBCHAIN",
    reverse: !1,
    marketCap: 58168773952,
    prices: [
      450.305,
      449.9303,
      450.0006,
      450.5606,
      450.1096,
      449.1322,
      450.2439,
      446.6031,
      449.979,
      446.1281,
      445.1996,
      446.5046,
      447.0508,
      446.9697,
      445.5075,
      444.4427,
      444.5826,
      445.9299,
      446.1431,
      447.3015,
      445.2976,
      447.2721,
      444.6118,
      442.5688,
      444.1122
    ],
    holders: 9169114,
    created: "2017-07-05T14:31:24Z",
    pool: {
      chainId: "bsc",
      dexId: "pancakeswap",
      baseToken: {
        address: "0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c",
        name: "Wrapped BNB",
        symbol: "WBNB"
      },
      quoteToken: {
        address: "0x55d398326f99059fF775485246999027B3197955",
        name: "Tether USD",
        symbol: "USDT"
      },
      pairAddress: "0x172fcD41E0913e95784454622d1c3724f546f849",
      priceUsd: "442.050",
      pairCreatedAt: 1680703943e3,
      priceChange: {
        m5: -0.2,
        h1: -0.52,
        h6: -1.18,
        h24: -1.73
      },
      liquidity: {
        base: 14117,
        quote: 610933,
        usd: 685150466e-2
      },
      volume: {
        h24: 4865789846e-2,
        h6: 1336073573e-2,
        h1: 20183983e-1,
        m5: 156702.98
      },
      txns: {
        m5: {
          buys: 821,
          sells: 361
        },
        h1: {
          buys: 4841,
          sells: 3737
        },
        h6: {
          buys: 40118,
          sells: 26408
        },
        h24: {
          buys: 156623,
          sells: 112722
        }
      }
    },
    nativeChange: {
      h24: -1.53064,
      h1: -0.0594
    }
  },
  TRX: {
    chain: "tron",
    address: "TNUC9Qb1rRpS5CbWLmNMxXBjyFoydXjWFR",
    website: "https://tron.network",
    handle: "trondao",
    reverse: !1,
    marketCap: 26461457657,
    prices: [
      0.2764643,
      0.2765111,
      0.2764878,
      0.2761931,
      0.2764379,
      0.2763274,
      0.2764303,
      0.2760924,
      0.2765321,
      0.2772215,
      0.2775086,
      0.2773953,
      0.2774255,
      0.2773869,
      0.2775867,
      0.2775046,
      0.2775517,
      0.2781773,
      0.2779413,
      0.2779539,
      0.2783349,
      0.2788986,
      0.2778798,
      0.2778276,
      0.2779928
    ],
    holders: 14802,
    created: "2017-08-28T07:53:48Z",
    pool: {
      chainId: "tron",
      dexId: "sunswap",
      baseToken: {
        address: "TNUC9Qb1rRpS5CbWLmNMxXBjyFoydXjWFR",
        name: "Wrapped TRX",
        symbol: "WTRX"
      },
      quoteToken: {
        address: "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t",
        name: "Tether USD",
        symbol: "USDT"
      },
      pairAddress: "TFGDbUyP8xez44C76fin3bn3Ss6jugoUwJ",
      priceUsd: "0.2792",
      pairCreatedAt: 1639475946e3,
      priceChange: {
        h1: 0.28,
        h6: 0.45,
        h24: 1.16
      },
      liquidity: {
        base: 154008738,
        quote: 43006184,
        usd: 8601235496e-2
      },
      volume: {
        h24: 527136.11,
        h6: 150036.05,
        h1: 62227.88,
        m5: 427.49
      },
      txns: {
        m5: {
          buys: 1,
          sells: 1
        },
        h1: {
          buys: 10,
          sells: 5
        },
        h6: {
          buys: 114,
          sells: 19
        },
        h24: {
          buys: 550,
          sells: 77
        }
      }
    },
    nativeChange: {
      h24: 0.62459,
      h1: 0.1537
    }
  },
  PENGUIN: {
    chain: "solana",
    address: "8Jx8AAHj86wbQgUTjGuj6GTTL5Ps3cqxKRTvpaJApump",
    website: "https://www.penguinonsol.com",
    handle: "i/communities/2013591675306705214",
    reverse: !1,
    marketCap: 1108222,
    prices: [
      0.0014112795576239725,
      0.0014369932961422376,
      0.001632443520875196,
      0.0015034365296468385,
      0.0014393645024261786,
      0.0013193308457661508,
      0.0015116206274932368,
      0.0015865254487717798,
      0.0014737066253330251,
      0.0014845100028556832,
      0.0014184034513808072,
      0.001410929257324211,
      0.0014385656787994975,
      0.0014331428439764266,
      0.0016153408958062463,
      0.0015949556679016185,
      0.001569535940325438,
      0.0016606733777920742,
      0.001432069406530275,
      0.00137992360309076,
      0.001518106331317173,
      0.0014110886636347238,
      0.0011883557792467113,
      0.0011210438795960836,
      0.0010913585738404517
    ],
    holders: 38554,
    created: "2026-01-16T18:23:15Z",
    launchpad: "pump.fun",
    captured: 1797281319151,
    pool: {
      chainId: "solana",
      dexId: "pumpswap",
      baseToken: {
        address: "8Jx8AAHj86wbQgUTjGuj6GTTL5Ps3cqxKRTvpaJApump",
        name: "Nietzschean Penguin",
        symbol: "PENGUIN"
      },
      quoteToken: {
        address: "So11111111111111111111111111111111111111112",
        name: "Wrapped SOL",
        symbol: "SOL"
      },
      pairAddress: "DRAf8QxQY86h7yeHdo9GytXAF6GoTTT8oZjknwXV6dCS",
      priceUsd: "0.001108",
      pairCreatedAt: 1768591751e3,
      priceChange: {
        m5: 1.95,
        h1: 15.36,
        h6: -24,
        h24: -26.27
      },
      liquidity: {
        base: 82460323,
        quote: 1605.6315,
        usd: 182096.67
      },
      volume: {
        h24: 709571.35,
        h6: 248697.89,
        h1: 42210.03,
        m5: 513.11
      },
      txns: {
        m5: {
          buys: 7,
          sells: 6
        },
        h1: {
          buys: 239,
          sells: 331
        },
        h6: {
          buys: 2025,
          sells: 1376
        },
        h24: {
          buys: 5483,
          sells: 4366
        }
      }
    }
  },
  LENDR: {
    chain: "solana",
    address: "AGazYig7A8Co6ZapAPterBRLitdiP6AAaWiPH8jWLend",
    website: "https://lendr.ag/",
    handle: "trylendr",
    reverse: !1,
    marketCap: 460373,
    prices: [
      5225620627736884e-19,
      4903409759245229e-19,
      5604993083736938e-19,
      566560273257942e-18,
      5567364687781385e-19,
      53592851273015e-17,
      5770407078540091e-19,
      5882174127681007e-19,
      576788908950621e-18,
      5707548691829205e-19,
      5481093706068884e-19,
      5547520657567673e-19,
      5456255056079131e-19,
      5203990103775541e-19,
      5349353507933217e-19,
      5378336839775362e-19,
      5674115186528527e-19,
      5713296843643528e-19,
      5220519799507644e-19,
      5308396936826308e-19,
      4704399034406733e-19,
      5059661246330321e-19,
      4915443512804584e-19,
      4517060360721438e-19,
      4665963452424792e-19
    ],
    holders: 1028,
    created: "2026-11-25T17:27:07Z",
    launchpad: "stonkfun",
    captured: 1797281319152,
    pool: {
      chainId: "solana",
      dexId: "raydium",
      baseToken: {
        address: "AGazYig7A8Co6ZapAPterBRLitdiP6AAaWiPH8jWLend",
        name: "Lendr",
        symbol: "LENDR"
      },
      quoteToken: {
        address: "So11111111111111111111111111111111111111112",
        name: "Wrapped SOL",
        symbol: "SOL"
      },
      pairAddress: "Gkn3NWwF8prNKeS7rqknQsmoZhDfCADKvxGN2a63jrWC",
      priceUsd: "0.0004603",
      pairCreatedAt: 1795627629e3,
      priceChange: {
        m5: -0.07,
        h1: -2.25,
        h6: -13.52,
        h24: -13.72
      },
      liquidity: {
        base: 56375325,
        quote: 459.4388,
        usd: 51907.4
      },
      volume: {
        h24: 81381.21,
        h6: 25164.95,
        h1: 2903.21,
        m5: 114.44
      },
      txns: {
        m5: {
          buys: 2,
          sells: 2
        },
        h1: {
          buys: 43,
          sells: 39
        },
        h6: {
          buys: 234,
          sells: 233
        },
        h24: {
          buys: 854,
          sells: 911
        }
      }
    }
  },
  XMAS: {
    chain: "solana",
    address: "4jfRNGVvZCCe98hWLPtizGxMAGrCDCVgLzdBHgM2pump",
    website: "https://www.xmasinu.com/",
    handle: "xmasinu_",
    reverse: !1,
    marketCap: 919285,
    prices: [
      86602630930854e-17,
      8552504238217502e-19,
      8542767907345227e-19,
      8957121926043627e-19,
      8665127380475479e-19,
      8522356894532078e-19,
      8261855599483621e-19,
      8376667471527449e-19,
      8189926418735935e-19,
      8158168091737131e-19,
      8439735769251601e-19,
      8843221272307791e-19,
      8522863569465132e-19,
      855114936303462e-18,
      9024249180433088e-19,
      9195634470536082e-19,
      9218183518205197e-19,
      9241591007800843e-19,
      9009189204471635e-19,
      9074902061685566e-19,
      8959694980536838e-19,
      8662221683777234e-19,
      8686081176085917e-19,
      0.0010286735883177046,
      9611981987141243e-19
    ],
    holders: 3097,
    created: "2026-11-18T21:14:57Z",
    launchpad: "pump.fun",
    captured: 1797281319153,
    pool: {
      chainId: "solana",
      dexId: "pumpswap",
      baseToken: {
        address: "4jfRNGVvZCCe98hWLPtizGxMAGrCDCVgLzdBHgM2pump",
        name: "xmas inu",
        symbol: "XMAS"
      },
      quoteToken: {
        address: "Xs3eBt7uRfJX8QUs4suhyU8p2M6DoUDrJyWBa8LLZsg",
        name: "Amazon.com xStock",
        symbol: "AMZNx"
      },
      pairAddress: "CmNhLREBrAe4h5AjXqmq9uYgX4nAcoGwiwA9GSdLpuL6",
      priceUsd: "0.0009456",
      pairCreatedAt: 1795036497e3,
      priceChange: {
        m5: 0.19,
        h1: -6.45,
        h6: 0.31,
        h24: 6.54
      },
      liquidity: {
        base: 48354516,
        quote: 175.2573,
        usd: 90206.12
      },
      volume: {
        h24: 74157.83,
        h6: 21535.58,
        h1: 7181.88,
        m5: 282.06
      },
      txns: {
        m5: {
          buys: 16,
          sells: 17
        },
        h1: {
          buys: 184,
          sells: 204
        },
        h6: {
          buys: 282,
          sells: 367
        },
        h24: {
          buys: 4539,
          sells: 7193
        }
      }
    }
  },
  SI: {
    chain: "solana",
    address: "DEW9dSN6QpWyNthphCpMmAbZP1Q4cEKR9xQXAri98WDP",
    website: "https://superinuofficial.com/",
    handle: "superinuog?s=11",
    reverse: !1,
    marketCap: 13704935,
    prices: [
      0.014784261994623587,
      0.014493728405778897,
      0.014447400736351496,
      0.014571426130008521,
      0.015703888202855888,
      0.015520843198183573,
      0.01569683863798863,
      0.014906827200763936,
      0.014758522066315994,
      0.014164393908250734,
      0.014145743677059928,
      0.014764162345429674,
      0.01418895003622926,
      0.01391290280209914,
      0.013741942274654759,
      0.013795271461839304,
      0.014504385618571996,
      0.01417125147560195,
      0.01418552575520083,
      0.013763895355574424,
      0.013687559470384317,
      0.014093412243116171,
      0.014078102676873634,
      0.013591745248281769,
      0.013404903636363624
    ],
    holders: 50319,
    created: "2026-09-21T15:44:55Z",
    launchpad: "stonkfun",
    captured: 1797281319154,
    pool: {
      chainId: "solana",
      dexId: "raydium",
      baseToken: {
        address: "DEW9dSN6QpWyNthphCpMmAbZP1Q4cEKR9xQXAri98WDP",
        name: "Super Inu",
        symbol: "SI"
      },
      quoteToken: {
        address: "Xsc9qvGR1efVDFGLrVsmkzv3qi45LTBjeUKSPmx9qEh",
        name: "NVIDIA xStock",
        symbol: "NVDAx"
      },
      pairAddress: "B4VFURUHHzyt8YzBGBV9jiarBvjh1EbMAbRNBnNqaxUD",
      priceUsd: "0.01370",
      pairCreatedAt: 1790005501e3,
      priceChange: {
        h1: -1.23,
        h6: -6.61,
        h24: -8.19
      },
      liquidity: {
        base: 15912153,
        quote: 1730.3742,
        usd: 436150.05
      },
      volume: {
        h24: 134915.54,
        h6: 80911.71,
        h1: 1087.28
      },
      txns: {
        m5: {
          buys: 0,
          sells: 0
        },
        h1: {
          buys: 1,
          sells: 11
        },
        h6: {
          buys: 156,
          sells: 104
        },
        h24: {
          buys: 333,
          sells: 261
        }
      }
    }
  },
  WEIGHTS: {
    chain: "solana",
    address: "9vv3fTog9tHyUV14QyxoRf1zT8WaerH7pLfCbYj6pump",
    website: "https://weights.sol.site/",
    handle: "nubsvault/status/2132048625702474105?a=1OstJIXiXTmzkHDDUP4&s=46",
    reverse: !1,
    marketCap: 304681,
    prices: [
      40126870371649933e-20,
      34566595669004803e-20,
      2792180476712758e-19,
      3154380667355855e-19,
      335380646789868e-18,
      40720597239448254e-20,
      3724565164501117e-19,
      30113248902431515e-20,
      3500700111261276e-19,
      42190287819084485e-20,
      31235525720466886e-20,
      24246247504588312e-20,
      2324942895548812e-19,
      34442331491024226e-20,
      4599643998554536e-19,
      3321651871349466e-19,
      34987541941565556e-20,
      353934557020632e-18,
      3130306746371699e-19
    ],
    holders: 2990,
    created: "2026-12-13T10:10:56Z",
    launchpad: "pump.fun",
    captured: 1797282797676,
    pool: {
      chainId: "solana",
      dexId: "pumpswap",
      baseToken: {
        address: "9vv3fTog9tHyUV14QyxoRf1zT8WaerH7pLfCbYj6pump",
        name: "weights.sol",
        symbol: "WEIGHTS"
      },
      quoteToken: {
        address: "So11111111111111111111111111111111111111112",
        name: "Wrapped SOL",
        symbol: "SOL"
      },
      pairAddress: "54NzyRGco2qrCMkXEvMDeNwprTPGfTL1bn8xN532tcWs",
      priceUsd: "0.0003046",
      pairCreatedAt: 1797217596e3,
      priceChange: {
        m5: -9.69,
        h1: -17.91,
        h6: 18.16,
        h24: 1081
      },
      liquidity: {
        base: 70068703,
        quote: 366.07757,
        usd: 41940.43
      },
      volume: {
        h24: 336811989e-2,
        h6: 509954.48,
        h1: 47267.03,
        m5: 2580.26
      },
      txns: {
        m5: {
          buys: 63,
          sells: 40
        },
        h1: {
          buys: 798,
          sells: 654
        },
        h6: {
          buys: 11363,
          sells: 8176
        },
        h24: {
          buys: 56677,
          sells: 42902
        }
      }
    }
  },
  PERPS: {
    chain: "solana",
    address: "HRfv4uMRqZXVu77BCwDRdMcwyX97jS5SjJbyjLozsB8k",
    website: "https://perpsfun.live/",
    handle: "PerpsFun_",
    reverse: !1,
    marketCap: 44490,
    prices: [
      12998432553812132e-21,
      1616976869056027e-20,
      15972833734552038e-21,
      18447697323342252e-21,
      21495906097255434e-21,
      12607522886374896e-20,
      7425704216956808e-20,
      45415645966486266e-21,
      4309266537590369e-20,
      54930461637916856e-21,
      4878025529808887e-20,
      5485462822278106e-20,
      5189269557974843e-20,
      4855423128813643e-20,
      46835040259720614e-21,
      4762081488916478e-20,
      44918399377387104e-21,
      4430264248385593e-20,
      4534503126608183e-20,
      3414344190541476e-20,
      40435194312260755e-21,
      3556551895088114e-20,
      3695939488600714e-20,
      45254099638236454e-21,
      4474784571208743e-20
    ],
    holders: 238,
    created: "2026-12-12T02:46:38Z",
    launchpad: "pump.fun",
    captured: 1797282797676,
    pool: {
      chainId: "solana",
      dexId: "pumpswap",
      baseToken: {
        address: "HRfv4uMRqZXVu77BCwDRdMcwyX97jS5SjJbyjLozsB8k",
        name: "Perpsfun",
        symbol: "PERPS"
      },
      quoteToken: {
        address: "So11111111111111111111111111111111111111112",
        name: "Wrapped SOL",
        symbol: "SOL"
      },
      pairAddress: "77KmstUpcE3399fG2nLrjKwReUqnuPVCwCU4jitGu21v",
      priceUsd: "0.00004449",
      pairCreatedAt: 1797092109e3,
      priceChange: {
        m5: -2.53,
        h1: 6.51,
        h6: 0.69,
        h24: 199
      },
      liquidity: {
        base: 154459154,
        quote: 104.3522,
        usd: 12741.83
      },
      volume: {
        h24: 190258.65,
        h6: 13759.22,
        h1: 1379.28,
        m5: 44.71
      },
      txns: {
        m5: {
          buys: 2,
          sells: 5
        },
        h1: {
          buys: 16,
          sells: 27
        },
        h6: {
          buys: 221,
          sells: 313
        },
        h24: {
          buys: 2696,
          sells: 2192
        }
      }
    }
  },
  WARREN: {
    chain: "solana",
    address: "FbEkWz4Eyvz4p7Fute3nudkZ11LNMtDzzvq95DL9pump",
    website: "",
    handle: "bondorrrrrrrr/status/2132587818325012703",
    reverse: !1,
    marketCap: 2305.5,
    prices: [
      23522483578591803e-22,
      1913904687615624e-21,
      15933721291509822e-22,
      15852233232770906e-22,
      1664154191759549e-21,
      1651019258030561e-21,
      16311058259699192e-22
    ],
    holders: 7,
    created: "2026-12-14T21:25:36Z",
    launchpad: "pump.fun",
    captured: 1797340618695,
    pool: {
      chainId: "solana",
      dexId: "pumpfun",
      baseToken: {
        address: "FbEkWz4Eyvz4p7Fute3nudkZ11LNMtDzzvq95DL9pump",
        name: "Warren Currency",
        symbol: "WARREN"
      },
      quoteToken: {
        address: "So11111111111111111111111111111111111111112",
        name: "Wrapped SOL",
        symbol: "SOL"
      },
      pairAddress: "GxYggp9g1sxS9TRKmCBGLoLxgCN5S7TzJvSjj3CWnuuF",
      priceUsd: "0.000002305",
      pairCreatedAt: 1797283536e3,
      priceChange: {
        m5: 46.07,
        h1: 7.72,
        h6: 7.72,
        h24: 7.72
      },
      volume: {
        h24: 4172.26,
        h6: 4172.26,
        h1: 4172.26,
        m5: 1606.67
      },
      txns: {
        m5: {
          buys: 17,
          sells: 8
        },
        h1: {
          buys: 115,
          sells: 96
        },
        h6: {
          buys: 115,
          sells: 96
        },
        h24: {
          buys: 115,
          sells: 96
        }
      }
    }
  }
}, Tw = { "bnbchain.org": "2020-01-13T02:45:58.319Z", "superinuofficial.com": "2026-10-07T21:30:45Z", "penguinonsol.com": "2026-01-23T01:32:41Z", "solana.com": "1993-04-16T04:00:00Z", "sol.site": "2025-11-28T05:11:39.000Z", "perpsfun.live": "2026-12-11T06:19:52.339Z", "hyperfoundation.org": "2024-09-02T10:08:43.793Z", "tron.network": "2017-08-13T05:31:17.157Z", "xmasinu.com": "2026-11-22T04:59:49Z", "ethereum.org": "2013-11-27T20:51:15.816Z" }, Mw = { solana: { name: "Solana", bio: "The high performance network powering internet capital markets, payments, AI agents, stocks, memes, and crypto apps.", joined: "Thu Jan 11 05:47:40 +0000 2018", followers: 4211754, following: 3781, verified: !0, avatar: "network-marks/x-solana.jpg", banner: "network-marks/x-banner.jpg" }, trondao: { name: "TRON DAO", bio: "TRON is dedicated to building the infrastructure for a decentralized internet. 🌐", joined: "Sun Aug 06 16:20:28 +0000 2017", followers: 1750244, following: 427, avatar: "network-marks/x-trondao.jpg" }, trylendr: { name: "Lendr", bio: "P2P lending for your assets. Borrow USDC against what you hold or lend on terms you set.", joined: "Sun Nov 22 19:19:09 +0000 2026", followers: 888, following: 1, avatar: "network-marks/x-trylendr.jpg" }, xmasinu_: { name: "xmas inu", bio: `christmas is approaching
dog has been notified
he must do the christmas`, joined: "Thu Nov 19 20:36:24 +0000 2026", followers: 1815, following: 14, avatar: "network-marks/x-xmasinu_.jpg" }, bnbchain: { name: "BNB Chain", bio: "The blockchain with superior distribution and deep liquidity, built for global markets and the next billion users.", joined: "Wed Oct 17 06:59:23 +0000 2018", followers: 3870929, following: 565, avatar: "network-marks/x-bnbchain.jpg" }, ethereum: { name: "Ethereum", bio: "The universal platform for crypto, blockchain apps, stablecoins & decentralized tech. An account about the Ethereum ecosystem maintained by @ethereumfndn.", joined: "Sun Jan 26 19:15:24 +0000 2014", followers: 4532779, following: 0, avatar: "network-marks/x-ethereum.jpg" }, superinuog: { name: "Super Inu official", bio: `DEW9dSN6QpWyNthphCpMmAbZP1Q4cEKR9xQXAri98WDP

community run only - no dev team 

https://t.co/58kjbILpff

official community page`, joined: "Wed Jan 12 02:38:39 +0000 2022", followers: 6129, following: 9, avatar: "network-marks/x-superinuog.jpg" }, hyperliquidx: { name: "Hyperliquid", bio: "Infrastructure to house all finance. Trade crypto, commodities, indices, FX, and real-world assets onchain, 24/7. Not directed at UK persons.", joined: "Wed May 18 20:16:31 +0000 2022", followers: 445946, following: 9, avatar: "network-marks/x-hyperliquidx.jpg" }, perpsfun_: { name: "PerpsFun", bio: "Launch it. Perp it.", joined: "Fri Dec 11 15:36:51 +0000 2026", followers: 21, following: 6, avatar: "network-marks/x-perpsfun_.jpg" } }, B2 = {
  domains: Tw,
  profiles: Mw
}, Lw = { slot: 481820715, cashback: !1, fees: { account: "88zQieh6AaHkTtN4iCSAhMickeVc8pvuZQzWa6Z7uUia", slot: 481820715, authority: "8Ffaw6vuMJJiCjk9CAiJa6s3LFBG6JY4YUVS9fnmJcfH", locked: !0, shares: [{ address: "3q9FMwUWWgu17cAXsHeyztqZCw3Ebbyr5BezFapL6wbL", percent: 60 }, { address: "8vmFPwgT5EUoAXphFj9mdctFMtxF1oCDVyx9nFB9UAqK", percent: 20 }, { address: "G9b6xFcKvCV5QdXepVZdKTJBYVBz6MXFj9qZ5WgaPJ85", percent: 20 }] } }, _w = { slot: 481820715, cashback: !1, fees: { account: "4nQnozuJkPySWdMpG4Wmp9NypEdUndZf52kVZo4LbCpM", slot: 481820715, authority: "3nuSMMJd8BZivtGwweLYvCTbb7UMQkAdQ7mL57p9nprZ", locked: !0, shares: [{ address: "3QmJd2ripq9D12BaR8RWkkf5jxgg7BZebNkgcuLFfrwh", percent: 20, charity: "52mxtn9fH8bHvC3vKZDGeiaUrXMmtNjFYfpNDEXtu3qw" }, { address: "71UnxkLKcsokc3W4qvEoDkrQzvkrBVkViqRbmG6GgjxJ", percent: 20, charity: "8YgkYRuVEa1e7xMtqNn3nxPdJLANzSpqyPQcRng8ZRPN" }, { address: "813zyRZ2FRyqZKJSviuAt5AzM7UYPgKZNUSvz8ExhVoi", percent: 20, charity: "HgP54BdvKj5YeEcYCgLpFRsd9YSdiP2cETemqzdAjJ6s" }, { address: "HCSQLooMZZxjzQ3kmkhDRov79YGGdzWUeTQUtF2DWf8z", percent: 20, charity: "BmRnm3KM2jDneyKw1YqWCMhynAiyS2vktoHaeqkzLkx4" }, { address: "J2b16EXbw1JiBxHfAmfzM96p3d7HWvcJMzyW2Mid1pZY", percent: 20, charity: "AxxQd2psMbHT54vaMwezNY6VMNvtLJarLULtFXnc8VRj" }] } }, Rw = {
  "8Jx8AAHj86wbQgUTjGuj6GTTL5Ps3cqxKRTvpaJApump": { slot: 481820715, cashback: !1, fees: { account: "6gBffATSJWZUJZc8GdFCEZYvBmofg1ZEKG3P6o9csrQo", slot: 481820715, authority: "5mDpxjycX4Q5T3dmq2rCZoiKj8mrKpoKzEzBBp8XtbTf", locked: !1, shares: [{ address: "5mDpxjycX4Q5T3dmq2rCZoiKj8mrKpoKzEzBBp8XtbTf", percent: 100 }] } },
  "4jfRNGVvZCCe98hWLPtizGxMAGrCDCVgLzdBHgM2pump": { slot: 481820715, cashback: !1 },
  "9vv3fTog9tHyUV14QyxoRf1zT8WaerH7pLfCbYj6pump": { slot: 481820715, cashback: !1, fees: { account: "DHPC6h1S7PAoeKZGCG9D7J2pP9R1BCZaDFrCg8i2ZY1m", slot: 481820715, authority: "9XqmRCfUVGUgDuWP4sJioT2gRe1748AMN8vwchsYrHX4", locked: !0, shares: [{ address: "35irJZY2yb5KDm6JY2bvUB6CARo7k2F8gSzcM1PF66hu", percent: 100 }] } },
  HRfv4uMRqZXVu77BCwDRdMcwyX97jS5SjJbyjLozsB8k: Lw,
  FbEkWz4Eyvz4p7Fute3nudkZ11LNMtDzzvq95DL9pump: _w
}, yd = { m5: "5m", h1: "1h", h6: "6h", h24: "24h" }, Aw = [
  { token: "SOL", name: "Nova", value: 3777.15, entryCap: 148e8, pnl: 128.08 },
  { token: "SOL", name: "Mira", value: 3348.83, entryCap: 208e8, pnl: 62.47 },
  { token: "SOL", name: "River", value: 1332.63, entryCap: 275e8, pnl: 22.97 },
  { token: "HYPE", name: "Mira", value: 1270, entryCap: 161e8, pnl: -8.44 },
  { token: "ETH", name: "River", value: 5630, entryCap: 151e9, pnl: 16.63 },
  { token: "BNB", name: "Kai", value: 4270, entryCap: 56e9, pnl: 3.87 }
], zw = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }), Dd = new Intl.NumberFormat("en-US", { notation: "compact", maximumSignificantDigits: 3 }), As = (r, i = "") => r == null || !Number.isFinite(r) ? "—" : i + Dd.format(r), uc = (r) => r.slice(0, 5) + "..." + r.slice(-4), vl = (r) => new Date(r).toLocaleString(void 0, {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  timeZoneName: "short"
});
function uf(r) {
  const i = Math.max(0, (Date.now() - r) / 1e3);
  for (const [a, o] of Object.entries({ y: 31536e3, mo: 2592e3, d: 86400, h: 3600, m: 60 }))
    if (i >= o) return Math.floor(i / o) + a;
  return Math.floor(i) + "s";
}
function Tl(r) {
  try {
    const i = new URL(r || "");
    return i.protocol === "https:" ? i.href : void 0;
  } catch {
    return;
  }
}
function zt({ href: r, title: i, children: a }) {
  return /* @__PURE__ */ n.jsx("a", { href: Tl(r), "aria-label": i, title: i, target: "_blank", rel: "noopener noreferrer", children: a });
}
function Fs({ label: r, trigger: i, children: a, href: o, onTrigger: c }) {
  const d = A.useRef(null), p = A.useRef(null), [m, g] = A.useState(!1), y = A.useRef();
  return A.useLayoutEffect(() => {
    if (!m) return;
    const x = d.current, v = p.current;
    function k() {
      const b = x.getBoundingClientRect();
      if (v.querySelector(".et-post") && b.right + v.offsetWidth + 14 < innerWidth) {
        v.style.left = b.right + 6 + "px", v.style.top = Math.max(8, Math.min(innerHeight - v.offsetHeight - 8, b.top - 24)) + "px";
        return;
      }
      const F = x.closest(".et-holders") && b.left > v.offsetWidth + 16;
      if (v.style.left = Math.max(8, Math.min(innerWidth - v.offsetWidth - 8, F ? b.left - v.offsetWidth - 6 : b.right - v.offsetWidth * 0.6)) + "px", F) {
        v.style.top = Math.max(8, Math.min(innerHeight - v.offsetHeight - 8, b.top + (b.height - v.offsetHeight) / 2)) + "px";
        return;
      }
      v.style.top = (b.bottom + v.offsetHeight + 10 <= innerHeight ? b.bottom + 5 : Math.max(8, b.top - v.offsetHeight - 5)) + "px";
    }
    function E(b) {
      x.contains(b.target) || g(!1);
    }
    function C(b) {
      b.key === "Escape" && (g(!1), x.querySelector("button,a")?.focus());
    }
    return v.popover = "manual", v.showPopover?.(), k(), window.addEventListener("resize", k), document.addEventListener("scroll", E, !0), document.addEventListener("pointerdown", E, !0), document.addEventListener("keydown", C), () => {
      clearTimeout(y.current), window.removeEventListener("resize", k), document.removeEventListener("scroll", E, !0), document.removeEventListener("pointerdown", E, !0), document.removeEventListener("keydown", C);
    };
  }, [m]), /* @__PURE__ */ n.jsxs(
    "div",
    {
      ref: d,
      className: "et-popup",
      onPointerEnter: (x) => {
        x.pointerType === "mouse" && (clearTimeout(y.current), g(!0));
      },
      onPointerLeave: (x) => {
        x.pointerType === "mouse" && (y.current = window.setTimeout(() => g(!1), 220));
      },
      onBlur: (x) => {
        x.currentTarget.contains(x.relatedTarget) || g(!1);
      },
      children: [
        o ? /* @__PURE__ */ n.jsx(
          "a",
          {
            href: Tl(o),
            "aria-label": r,
            "aria-expanded": m,
            target: "_blank",
            rel: "noopener noreferrer",
            onClick: (x) => {
              !m && x.detail && !matchMedia("(hover:hover)").matches && (x.preventDefault(), g(!0));
            },
            children: i
          }
        ) : /* @__PURE__ */ n.jsx("button", { "aria-label": r, "aria-expanded": m, onClick: (x) => {
          c?.(), g(x.detail === 0 || !matchMedia("(hover:hover)").matches ? !m : !0);
        }, children: i }),
        m && /* @__PURE__ */ n.jsx("div", { ref: p, className: "et-menu", onClick: (x) => {
          x.target.closest("a,button") && g(!1);
        }, children: a })
      ]
    }
  );
}
const Bw = Rw, Ya = B2.domains, xp = B2.profiles;
function Pw({ url: r }) {
  const i = new URL(r).hostname.replace(/^www\./, ""), a = Object.keys(Ya).find((o) => i === o || i.endsWith("." + o)) || i;
  return /* @__PURE__ */ n.jsx(Fs, { label: "Website", href: r, trigger: /* @__PURE__ */ n.jsx(vc, {}), children: /* @__PURE__ */ n.jsxs("div", { className: "et-domain", children: [
    /* @__PURE__ */ n.jsxs("b", { children: [
      a,
      Ya[a] && /* @__PURE__ */ n.jsx("time", { title: vl(Date.parse(Ya[a])), children: uf(Date.parse(Ya[a])) })
    ] }),
    /* @__PURE__ */ n.jsx(zt, { title: r, href: r, children: r })
  ] }) });
}
function Dw({ url: r }) {
  const i = r.match(/^https:\/\/(?:www\.)?(?:x|twitter)\.com\/([\w]{1,15})\/?(?:[?#].*)?$/i)?.[1];
  if (!i) return /* @__PURE__ */ n.jsx(zt, { href: r, title: "View community", children: /* @__PURE__ */ n.jsx(_o, {}) });
  const a = Object.hasOwn(xp, i.toLowerCase()) ? xp[i.toLowerCase()] : void 0;
  return /* @__PURE__ */ n.jsx(Fs, { label: "View profile", href: r, trigger: /* @__PURE__ */ n.jsx(fc, {}), children: /* @__PURE__ */ n.jsxs("div", { className: "et-profile", children: [
    a?.banner && /* @__PURE__ */ n.jsx("img", { className: "et-banner", src: a.banner, alt: "" }),
    /* @__PURE__ */ n.jsxs("div", { children: [
      a && /* @__PURE__ */ n.jsx("img", { className: "et-avatar", src: a.avatar, alt: "" }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsxs("b", { children: [
          a?.name,
          a?.verified && /* @__PURE__ */ n.jsx(To, {})
        ] }),
        "@",
        i
      ] }),
      /* @__PURE__ */ n.jsx("img", { src: "shorts/social/x.svg", alt: "X" })
    ] }),
    a && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      /* @__PURE__ */ n.jsx("p", { children: a.bio }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx(Zp, {}),
        " Joined ",
        new Date(a.joined).toLocaleString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })
      ] }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx("b", { children: Dd.format(a.following) }),
        " Following ",
        /* @__PURE__ */ n.jsx("b", { children: Dd.format(a.followers) }),
        " Followers"
      ] })
    ] }),
    /* @__PURE__ */ n.jsx(zt, { href: r, title: "See profile on X", children: "See profile on X" })
  ] }) });
}
const Ow = {
  Xs3eBt7uRfJX8QUs4suhyU8p2M6DoUDrJyWBa8LLZsg: "amznx.webp",
  Xsc9qvGR1efVDFGLrVsmkzv3qi45LTBjeUKSPmx9qEh: "nvdax.webp"
};
function Iw({ quote: r, markets: i, trade: a }) {
  const o = Ow[r.address], c = i.findIndex((v) => or[v.id]?.address === r.address), d = i[c], [p, m] = A.useState();
  if (A.useEffect(() => {
    if (d || o) return;
    const v = new AbortController();
    return fetch("https://lite-api.jup.ag/tokens/v2/search?query=" + encodeURIComponent(r.address), { signal: v.signal }).then((k) => k.json()).then((k) => {
      const E = k.find((C) => C.id === r.address);
      E?.launchpad === "pump.fun" && m(Tl(E.icon));
    }).catch(() => {
    }), () => v.abort();
  }, [d, o, r.address]), o) return /* @__PURE__ */ n.jsx(zt, { title: "Paired with " + r.name, href: "https://solscan.io/token/" + r.address, children: /* @__PURE__ */ n.jsx("img", { className: "et-quote", src: "network-marks/" + o, alt: r.symbol }) });
  const g = d ? "network-marks/" + d.icon : p;
  if (!g) return null;
  const y = "Open $" + (d?.id ?? r.symbol), x = /* @__PURE__ */ n.jsx("img", { className: "et-quote", src: g, alt: r.symbol });
  return d ? /* @__PURE__ */ n.jsx("button", { title: y, "aria-label": y, onClick: () => a(c), children: x }) : /* @__PURE__ */ n.jsx(zt, { title: y, href: "https://pump.fun/coin/" + r.address, children: x });
}
const Fw = {
  "3QmJd2ripq9D12BaR8RWkkf5jxgg7BZebNkgcuLFfrwh": {
    name: "Berkshire Hills Music Academy",
    site: "https://www.berkshirehills.org/",
    logo: "network-marks/bhma.png"
  },
  "71UnxkLKcsokc3W4qvEoDkrQzvkrBVkViqRbmG6GgjxJ": {
    name: "Berkshire Environmental Action Team",
    site: "https://www.thebeatnews.org/BeatTeam/",
    logo: "network-marks/beat.jpg"
  },
  "813zyRZ2FRyqZKJSviuAt5AzM7UYPgKZNUSvz8ExhVoi": {
    name: "Berkshire School",
    site: "https://www.berkshireschool.org/",
    logo: "network-marks/berkshire-school.png"
  },
  HCSQLooMZZxjzQ3kmkhDRov79YGGdzWUeTQUtF2DWf8z: {
    name: "Berkshire Stonewall Community Coalition",
    site: "https://berkshirestonewall.org/",
    logo: "network-marks/stone.png"
  },
  J2b16EXbw1JiBxHfAmfzM96p3d7HWvcJMzyW2Mid1pZY: {
    name: "Berkshire United Way",
    site: "https://www.berkshireunitedway.org/",
    logo: "network-marks/berkshire-united-way.png"
  }
};
function Uw({ fees: r, copy: i }) {
  const a = "https://solscan.io/account/", o = r.shares.find((m) => m.githubId), c = r.shares.some((m) => m.charity), d = /* @__PURE__ */ n.jsx("img", { className: "et-git", src: "network-marks/git.svg", alt: "GitHub" }), p = (m) => m.github ? "https://github.com/" + m.github : "https://api.github.com/user/" + m.githubId;
  return /* @__PURE__ */ n.jsx(Fs, { label: "Fee Authority", trigger: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    c && /* @__PURE__ */ n.jsx(Hn, { fill: "currentColor" }),
    o && /* @__PURE__ */ n.jsxs("span", { className: "et-git-tag", children: [
      d,
      o.github || o.githubId
    ] }),
    !c && !o && /* @__PURE__ */ n.jsx(Qg, {})
  ] }), children: /* @__PURE__ */ n.jsxs("div", { className: "et-fees", children: [
    o && /* @__PURE__ */ n.jsxs(zt, { href: p(o), title: "GitHub", children: [
      d,
      " GitHub · ",
      o.percent.toFixed(2),
      "% of creator fees → ",
      o.github || o.githubId,
      " ",
      /* @__PURE__ */ n.jsx(Nd, {})
    ] }),
    /* @__PURE__ */ n.jsxs(zt, { href: a + r.account, title: "Pump fee sharing · Solana slot " + r.slot, children: [
      "Fee Authority ",
      /* @__PURE__ */ n.jsx(Nd, {})
    ] }),
    /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsx(Jg, {}),
      uc(r.authority),
      /* @__PURE__ */ n.jsx(zt, { href: a + r.authority, title: r.authority, children: /* @__PURE__ */ n.jsx(ns, {}) })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsx(cy, {}),
      r.locked ? "Locked" : "Unlocked",
      /* @__PURE__ */ n.jsx("small", { children: "Status" })
    ] }),
    "Shares",
    r.shares.map((m) => {
      const g = m.charity && Fw[m.address];
      return /* @__PURE__ */ n.jsxs("div", { children: [
        m.githubId && /* @__PURE__ */ n.jsx("img", { className: "et-recipient", src: "https://avatars.githubusercontent.com/u/" + m.githubId + "?s=64", alt: "" }),
        g ? /* @__PURE__ */ n.jsx(zt, { title: g.name, href: g.site, children: /* @__PURE__ */ n.jsx("img", { className: "et-charity-logo", src: g.logo, alt: "" }) }) : m.charity && /* @__PURE__ */ n.jsx(zt, { title: "Donation campaign", href: a + m.charity, children: /* @__PURE__ */ n.jsx(m1, {}) }),
        /* @__PURE__ */ n.jsxs("span", { children: [
          m.name || m.github || (m.charity ? g ? /* @__PURE__ */ n.jsx("a", { className: "et-charity-name", href: g.site, target: "_blank", rel: "noopener noreferrer", title: g.name, children: g.name }) : "Charity" : uc(m.address)),
          m.charity && /* @__PURE__ */ n.jsxs("button", { title: "Copy address", onClick: () => i(m.address), children: [
            /* @__PURE__ */ n.jsx(Hn, { fill: "currentColor" }),
            uc(m.address),
            /* @__PURE__ */ n.jsx(rc, {})
          ] }),
          m.claimed != null && /* @__PURE__ */ n.jsxs("small", { title: "Total claimed by recipient", children: [
            m.claimed.toLocaleString("en-US"),
            " SOL"
          ] })
        ] }),
        /* @__PURE__ */ n.jsxs("b", { children: [
          m.percent.toFixed(2),
          "%"
        ] }),
        g && /* @__PURE__ */ n.jsx(zt, { title: "Donation campaign", href: a + m.charity, children: /* @__PURE__ */ n.jsx(m1, {}) }),
        m.githubId ? /* @__PURE__ */ n.jsx(zt, { href: p(m), title: "GitHub", children: d }) : /* @__PURE__ */ n.jsx(zt, { href: a + m.address, title: m.address, children: /* @__PURE__ */ n.jsx(ns, {}) })
      ] }, m.address);
    })
  ] }) });
}
function Hw({ url: r }) {
  const i = r.match(/^https:\/\/(?:www\.)?(?:x|twitter)\.com\/[^/]+\/status\/(\d+)/i)?.[1];
  return i ? /* @__PURE__ */ n.jsx(qw, { id: i, url: r }, i) : /* @__PURE__ */ n.jsx(Dw, { url: r });
}
function qw({ id: r, url: i }) {
  const a = Number(BigInt(r) >> 22n) + 1288834974657, [o, c] = A.useState(Date.now);
  A.useEffect(() => {
    const m = setInterval(() => c(Date.now()), 3e4);
    return () => clearInterval(m);
  }, []);
  const d = (o - a) / 36e5, p = d < 1 ? "var(--et-green)" : d < 24 ? "var(--ed-save)" : "var(--et-red)";
  return /* @__PURE__ */ n.jsx(Fs, { label: "View post", trigger: /* @__PURE__ */ n.jsx(sy, { color: p }), children: /* @__PURE__ */ n.jsxs("div", { className: "et-post", children: [
    r === "2132048625702474105" ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      /* @__PURE__ */ n.jsxs("div", { className: "et-post-author", children: [
        /* @__PURE__ */ n.jsx("img", { src: "network-marks/nubsvault.jpg", alt: "" }),
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsxs("b", { children: [
            "nubs (spirit/acc) ",
            /* @__PURE__ */ n.jsx(To, {})
          ] }),
          /* @__PURE__ */ n.jsx(zt, { href: "https://x.com/nubsvault", title: "View profile", children: "@nubsvault" })
        ] }),
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx("img", { src: "shorts/social/x.svg", alt: "X" }),
          /* @__PURE__ */ n.jsx("time", { style: { color: p }, children: uf(a) })
        ] })
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "et-post-stats", children: [
        /* @__PURE__ */ n.jsx(Zp, {}),
        " Joined May 2025 ",
        /* @__PURE__ */ n.jsx("b", { children: "1.32K" }),
        " followers"
      ] }),
      /* @__PURE__ */ n.jsx("p", { children: "i am not uploading a picture of my identity just to download and upload open weight models, that is stupid" }),
      /* @__PURE__ */ n.jsx("p", { children: "so i put qwen on the fastest decentralized network there is (solana)" }),
      /* @__PURE__ */ n.jsx("p", { children: "the actual weights are on chain and you can run them in your browser here" }),
      /* @__PURE__ */ n.jsx(zt, { href: "https://weights.sol.site/", title: "weights.sol.site", children: "weights.sol.site" }),
      /* @__PURE__ */ n.jsx(zt, { href: i, title: "Watch on X", children: /* @__PURE__ */ n.jsx("img", { className: "et-post-media", src: "network-marks/weights-post.jpg", alt: "Video preview" }) }),
      /* @__PURE__ */ n.jsxs("div", { className: "et-post-stats", title: vl(a), children: [
        new Date(a).toLocaleString("en-US", { hour: "numeric", minute: "2-digit", month: "short", day: "numeric", year: "numeric" }),
        /* @__PURE__ */ n.jsx(Mo, {}),
        " 69 ",
        /* @__PURE__ */ n.jsx(wr, {}),
        " 82.7K"
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "et-post-reactions", title: "Snapshot · 15 Dec 2026", children: [
        /* @__PURE__ */ n.jsxs("span", { children: [
          /* @__PURE__ */ n.jsx(Hn, { fill: "currentColor" }),
          " 300"
        ] }),
        /* @__PURE__ */ n.jsxs("span", { children: [
          /* @__PURE__ */ n.jsx(Co, {}),
          " 54"
        ] }),
        /* @__PURE__ */ n.jsxs("span", { children: [
          /* @__PURE__ */ n.jsx(Lo, { fill: "currentColor" }),
          " 73"
        ] })
      ] })
    ] }) : /* @__PURE__ */ n.jsx("iframe", { title: "X post", src: "https://platform.twitter.com/embed/Tweet.html?theme=dark&dnt=true&id=" + r }),
    /* @__PURE__ */ n.jsx(zt, { href: i, title: "Read more on X", children: "Read more on X" })
  ] }) });
}
function $w({ prices: r }) {
  const i = Math.min(...r), a = Math.max(...r) - i || 1, o = r.map((c, d) => d * 90 / (r.length - 1) + "," + (37 - (c - i) / a * 34)).join(" ");
  return /* @__PURE__ */ n.jsxs("svg", { className: "ed-sparkline", viewBox: "0 0 90 40", "data-up": r.at(-1) >= r[0], "aria-label": "Price history", children: [
    /* @__PURE__ */ n.jsx("polygon", { points: "0,40 " + o + " 90,40", fill: "currentColor", opacity: ".1" }),
    /* @__PURE__ */ n.jsx("polyline", { points: o, fill: "none", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.6" })
  ] });
}
const Ww = Object.fromEntries(Object.entries(or).map(([r, i]) => [r, { pool: i.pool, updated: "captured" in i ? i.captured : z2 }]));
async function Vw(r, i) {
  const { address: a } = or[r], o = "https://api.gopluslabs.io/api/v1/", c = r === "TRX" ? "https://apilist.tronscanapi.com/api/token_trc20?contract=" + a : r === "SOL" ? o + "solana/token_security?contract_addresses=" + a : r === "ETH" || r === "BNB" ? o + "token_security/" + (r === "ETH" ? 1 : 56) + "?contract_addresses=" + a : null;
  if (!c) return;
  const d = await fetch(c, i);
  if (!d.ok) return;
  const p = await d.json(), m = r === "TRX" ? p.trc20_tokens?.find((g) => g.contract_address === a)?.holders_count : p.result?.[r === "SOL" ? a : a.toLowerCase()]?.holder_count;
  if (m != null && Number.isSafeInteger(+m) && +m >= 0)
    return { count: Number(m), updated: Date.now() };
}
function Zw() {
  const [r, i] = A.useState(Ww), [a, o] = A.useState({}), [c, d] = A.useState({});
  return A.useEffect(() => {
    const p = new AbortController(), m = { signal: p.signal, referrerPolicy: "no-referrer" };
    async function g(b) {
      const { chain: T, pool: F } = or[b], G = await fetch("https://api.dexscreener.com/latest/dex/pairs/" + T + "/" + F.pairAddress, m);
      if (!G.ok) return;
      const $ = await G.json(), V = $.pair ?? $.pairs?.[0];
      V?.pairAddress !== F.pairAddress || V.chainId !== T || V.baseToken?.address !== F.baseToken.address || V.quoteToken?.address !== F.quoteToken.address || !V.txns || !V.volume || !V.priceChange || i((_) => ({ ..._, [b]: { pool: V, updated: Date.now() } }));
    }
    async function y() {
      const b = Object.keys(or).filter((V) => "launchpad" in or[V]), T = b.map((V) => or[V].address).join(","), F = await fetch("https://lite-api.jup.ag/tokens/v2/search?query=" + T, m);
      if (!F.ok) return;
      const G = await F.json(), $ = {};
      for (const V of b) {
        const _ = G.find((J) => J.id === or[V].address)?.holderCount;
        _ != null && Number.isSafeInteger(_) && _ >= 0 && ($[V] = { count: _, updated: Date.now() });
      }
      o((V) => ({ ...V, ...$ }));
    }
    async function x() {
      const b = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=solana,ethereum,binancecoin,tron,hyperliquid&sparkline=true&price_change_percentage=1h,24h", m);
      if (!b.ok) return;
      const T = await b.json();
      d(Object.fromEntries(T.map((F) => [F.symbol.toUpperCase(), F])));
    }
    function v() {
      if (!document.hidden)
        for (const b of Object.keys(or)) g(b).catch(() => {
        });
    }
    function k() {
      if (!document.hidden) {
        x().catch(() => {
        }), y().catch(() => {
        });
        for (const b of Object.keys(or))
          Vw(b, m).then((T) => {
            T && o((F) => ({ ...F, [b]: T }));
          }).catch(() => {
          });
      }
    }
    v(), k();
    const E = setInterval(v, 6e4), C = setInterval(k, 3e5);
    return () => {
      p.abort(), clearInterval(E), clearInterval(C);
    };
  }, []), { quotes: r, caps: c, holders: a };
}
function Yw(r) {
  const { indices: i, markets: a, hidden: o, trade: c, amount: d, setAmount: p, preset: m, choose: g, tell: y } = r, [x, v] = A.useState("h24"), [k, E] = A.useState(!1), [C, b] = A.useState(null);
  function T(z) {
    b((U) => U?.column !== z ? { column: z, ascending: !1 } : U.ascending ? null : { column: z, ascending: !0 });
  }
  const F = A.useRef(null), { quotes: G, caps: $, holders: V } = Zw();
  async function _(z) {
    try {
      await navigator.clipboard.writeText(z), y("Copied " + z);
    } catch {
      y("Clipboard unavailable");
    }
  }
  const J = ["Market Cap", "Liquidity", "Volume", "TXNS", "Holders"], te = (z) => /* @__PURE__ */ n.jsxs(
    "button",
    {
      className: "et-metric",
      "aria-label": "Sort by " + z,
      "aria-pressed": C?.column === z,
      onClick: () => T(z),
      children: [
        z,
        C?.column === z ? /* @__PURE__ */ n.jsx("span", { children: C.ascending ? "↑" : "↓" }) : /* @__PURE__ */ n.jsx(Vg, {})
      ]
    },
    z
  ), Z = i.filter((z) => k || !o.includes(z)).map((z) => {
    const U = a[z], H = U.id, ue = or[H], { pool: se, updated: O } = G[H], R = $[H], W = R?.sparkline_in_7d?.price?.slice(-25), I = se.txns[x], Y = ue.reverse ? I?.sells : I?.buys, ne = ue.reverse ? I?.buys : I?.sells, S = "launchpad" in ue ? se.priceChange[x] : x === "h24" ? R?.price_change_percentage_24h_in_currency ?? ue.nativeChange.h24 : x === "h1" ? R?.price_change_percentage_1h_in_currency ?? ue.nativeChange.h1 : ue.reverse ? void 0 : se.priceChange[x], L = [
      ("launchpad" in ue ? se.marketCap : R?.market_cap) ?? ue.marketCap,
      se.liquidity?.usd,
      se.volume[x],
      I && I.buys + I.sells,
      V[H]?.count ?? ue.holders
    ];
    return {
      i: z,
      asset: U,
      token: ue,
      pool: se,
      updated: O,
      buys: Y,
      sells: ne,
      stats: L,
      holderTime: V[H]?.updated ?? ("captured" in ue ? ue.captured : z2),
      prices: W?.length === 25 ? W : ue.prices,
      change: S
    };
  }).sort((z, U) => {
    const H = J.indexOf(C?.column ?? "Volume"), ue = z.stats[H], se = U.stats[H];
    return ue == null && se == null ? 0 : ue == null ? 1 : se == null ? -1 : (ue - se) * (C?.ascending ? 1 : -1);
  }), X = Number(d);
  return /* @__PURE__ */ n.jsxs("section", { className: "et", "aria-label": "Explore markets", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "et-tools", children: [
      /* @__PURE__ */ n.jsx("h2", { children: "Trending" }),
      r.network,
      /* @__PURE__ */ n.jsxs("span", { className: "et-pocket", children: [
        /* @__PURE__ */ n.jsx(ki, {}),
        /* @__PURE__ */ n.jsx("b", { children: r.cash }),
        " USDC"
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "et-periods", children: [
        Object.keys(yd).map((z) => /* @__PURE__ */ n.jsx("button", { "aria-pressed": x === z, onClick: () => v(z), children: yd[z] }, z)),
        /* @__PURE__ */ n.jsx("button", { title: "Trade presets", "aria-label": "Trade presets", onClick: r.edit, children: /* @__PURE__ */ n.jsx(Td, {}) }),
        /* @__PURE__ */ n.jsx("button", { title: "Show hidden", "aria-label": "Show hidden", "aria-pressed": k, onClick: () => E(!k), children: k ? /* @__PURE__ */ n.jsx(wr, {}) : /* @__PURE__ */ n.jsx(ml, {}) })
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "et-quick", children: [
        /* @__PURE__ */ n.jsxs("span", { title: "Available demo USDC", children: [
          /* @__PURE__ */ n.jsx(ki, {}),
          /* @__PURE__ */ n.jsx("b", { children: r.cash }),
          " USDC"
        ] }),
        /* @__PURE__ */ n.jsxs("label", { children: [
          "Quick Buy",
          /* @__PURE__ */ n.jsx(
            "input",
            {
              ref: F,
              "aria-label": "Quick Buy USDC",
              type: "number",
              step: ".01",
              min: ".01",
              value: d,
              placeholder: "0",
              onChange: (z) => p(z.target.value)
            }
          ),
          "USDC"
        ] }),
        [0, 1, 2].map((z) => /* @__PURE__ */ n.jsxs("button", { "aria-pressed": m === z, onClick: () => m === z ? r.edit() : g(z), children: [
          "P",
          z + 1
        ] }, z))
      ] })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "et-table", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "et-grid et-head", children: [
        /* @__PURE__ */ n.jsx("span", { children: "Pair Info" }),
        J.map(te),
        /* @__PURE__ */ n.jsx("span", { children: "Action" })
      ] }),
      Z.map(({ i: z, asset: U, token: H, pool: ue, prices: se, stats: O, buys: R, sells: W, change: I, updated: Y, holderTime: ne }) => {
        const { id: S, name: L } = U, { address: M } = H, B = ue.baseToken.symbol + "/" + ue.quoteToken.symbol, K = !H.reverse && ue.info?.websites?.find((Ee) => Tl(Ee.url))?.url || H.website, re = !H.reverse && ue.info?.socials?.find((Ee) => /^(twitter|x)$/i.test(Ee.type) && Tl(Ee.url))?.url || "https://x.com/" + H.handle, oe = "https://dexscreener.com/" + H.chain + "/" + ue.pairAddress, de = Date.parse(H.created), ce = "launchpad" in H ? H.launchpad : void 0, ge = ce === "pump.fun" ? "https://pump.fun/coin/" + M : "https://stonkfun.xyz/token/" + M, Ie = ce && ue.quoteToken.symbol !== "SOL" ? ue.quoteToken.symbol : U.underlying, Re = Bw[M], xe = Aw.filter((Ee) => Ee.token === S && r.following.includes(Ee.name)), Fe = encodeURIComponent(L), je = o.includes(z);
        return /* @__PURE__ */ n.jsxs("article", { className: "et-grid et-row", "aria-label": S, "data-hidden": je, children: [
          /* @__PURE__ */ n.jsxs("div", { className: "et-pair", children: [
            /* @__PURE__ */ n.jsxs("div", { className: "et-icon", children: [
              /* @__PURE__ */ n.jsx("button", { "aria-label": "Trade " + S, onClick: () => c(z), children: /* @__PURE__ */ n.jsx("img", { src: "network-marks/" + U.icon, alt: "" }) }),
              /* @__PURE__ */ n.jsx("button", { "aria-label": (je ? "Show " : "Hide ") + S, title: je ? "Show token" : "Hide token", onClick: () => r.hide(z), children: je ? /* @__PURE__ */ n.jsx(wr, {}) : /* @__PURE__ */ n.jsx(ml, {}) })
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "et-identity", children: [
              /* @__PURE__ */ n.jsxs("div", { className: "et-line", children: [
                /* @__PURE__ */ n.jsx("button", { className: "et-ticker", onClick: () => c(z), children: S }),
                /* @__PURE__ */ n.jsxs(Fs, { label: "Copy " + L + " and show actions", onTrigger: () => _(L), trigger: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  /* @__PURE__ */ n.jsx("span", { children: L }),
                  /* @__PURE__ */ n.jsx(rc, {})
                ] }), children: [
                  /* @__PURE__ */ n.jsxs("button", { onClick: () => _(M), children: [
                    /* @__PURE__ */ n.jsx(rc, {}),
                    "Copy ",
                    uc(M)
                  ] }),
                  /* @__PURE__ */ n.jsxs("button", { onClick: () => _(L), children: [
                    /* @__PURE__ */ n.jsx(rc, {}),
                    "Copy ",
                    L
                  ] }),
                  /* @__PURE__ */ n.jsxs(zt, { href: "https://www.google.com/search?q=" + Fe, title: "Google for " + L, children: [
                    /* @__PURE__ */ n.jsx(vc, {}),
                    "Google for ",
                    L
                  ] }),
                  /* @__PURE__ */ n.jsxs(zt, { href: "https://x.com/search?q=" + Fe, title: "X Search for " + L, children: [
                    /* @__PURE__ */ n.jsx("img", { src: "shorts/social/x.svg", alt: "" }),
                    "X Search for ",
                    L
                  ] }),
                  /* @__PURE__ */ n.jsxs("button", { onClick: () => r.search(L), children: [
                    /* @__PURE__ */ n.jsx(ns, {}),
                    "Search for ",
                    L
                  ] })
                ] }),
                r.star(z)
              ] }),
              /* @__PURE__ */ n.jsxs("div", { className: "et-meta", children: [
                de && /* @__PURE__ */ n.jsx(Fs, { label: "Age of " + S, trigger: uf(de), children: /* @__PURE__ */ n.jsxs("div", { className: "et-date", children: [
                  "Launch date",
                  /* @__PURE__ */ n.jsx("b", { children: vl(de) })
                ] }) }),
                Ie && /* @__PURE__ */ n.jsx(Iw, { quote: ue.quoteToken, markets: a, trade: c }, ue.quoteToken.address),
                /* @__PURE__ */ n.jsx(Hw, { url: re }),
                /* @__PURE__ */ n.jsx(zt, { href: ce ? ge : oe, title: ce ?? ue.dexId + " · " + B, children: ce ? /* @__PURE__ */ n.jsx("img", { className: "et-pad", src: "network-marks/" + (ce === "pump.fun" ? "pill.png" : "stonk.svg"), alt: ce }) : /* @__PURE__ */ n.jsx(sc, {}) }),
                K && /* @__PURE__ */ n.jsx(Pw, { url: K }),
                Re?.cashback && /* @__PURE__ */ n.jsx(Fs, { label: "Cashback", trigger: /* @__PURE__ */ n.jsx(d0, {}), children: /* @__PURE__ */ n.jsx("div", { className: "et-date", children: "Pump.fun cashback" }) }),
                Re?.fees && /* @__PURE__ */ n.jsx(Uw, { fees: Re.fees, copy: _ }),
                /* @__PURE__ */ n.jsx("button", { title: "Search for " + L, "aria-label": "Search for " + S, onClick: () => r.search(L), children: /* @__PURE__ */ n.jsx(ns, {}) })
              ] })
            ] }),
            /* @__PURE__ */ n.jsx(zt, { title: B + " · " + ue.dexId + " · " + vl(Y), href: oe, children: /* @__PURE__ */ n.jsx($w, { prices: se }) })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "et-stat", children: [
            te("Market Cap"),
            As(O[0], "$"),
            /* @__PURE__ */ n.jsx("small", { "data-up": I == null ? void 0 : I >= 0, title: I == null ? "Pair change unavailable" : "Price change · " + yd[x], children: I == null ? "—" : (I > 0 ? "+" : "") + Number(I.toFixed(2)) + "%" })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "et-stat", children: [
            te("Liquidity"),
            As(O[1], "$")
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "et-stat", children: [
            te("Volume"),
            As(O[2], "$")
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "et-stat", children: [
            te("TXNS"),
            As(O[3]),
            /* @__PURE__ */ n.jsxs("small", { children: [
              /* @__PURE__ */ n.jsx("span", { "data-up": "true", children: As(R) }),
              " / ",
              /* @__PURE__ */ n.jsx("span", { "data-up": "false", children: As(W) })
            ] })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "et-stat et-holders", children: [
            te("Holders"),
            xe.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "et-holder-count", children: [
              /* @__PURE__ */ n.jsxs("span", { title: "Followed traders with demo positions", children: [
                /* @__PURE__ */ n.jsx(_o, {}),
                xe.length
              ] }),
              /* @__PURE__ */ n.jsx(Fs, { label: "Followed holders of " + S, trigger: /* @__PURE__ */ n.jsx("span", { className: "et-faces", children: xe.slice(0, 3).map((Ee) => /* @__PURE__ */ n.jsx("span", { children: r.avatar(Ee.name) }, Ee.name)) }), children: /* @__PURE__ */ n.jsx("div", { className: "et-positions", children: xe.map((Ee) => /* @__PURE__ */ n.jsxs("div", { children: [
                r.avatar(Ee.name),
                /* @__PURE__ */ n.jsxs("div", { children: [
                  /* @__PURE__ */ n.jsx("b", { children: Ee.name }),
                  /* @__PURE__ */ n.jsxs("small", { children: [
                    "Avg. entry ",
                    As(Ee.entryCap, "$"),
                    " MC"
                  ] })
                ] }),
                /* @__PURE__ */ n.jsxs("div", { children: [
                  /* @__PURE__ */ n.jsx("b", { children: zw.format(Ee.value) }),
                  /* @__PURE__ */ n.jsxs("small", { "data-up": Ee.pnl >= 0, children: [
                    Ee.pnl >= 0 ? "▲" : "▼",
                    " ",
                    Math.abs(Ee.pnl).toFixed(2),
                    "%"
                  ] })
                ] })
              ] }, Ee.name)) }) })
            ] }),
            /* @__PURE__ */ n.jsxs("small", { title: O[4] == null ? "Holder count unavailable" : O[4].toLocaleString("en-US") + (ce ? " token holders · " : " wrapped token holders · ") + vl(ne), children: [
              As(O[4]),
              " total"
            ] })
          ] }),
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              className: "ed-primary et-buy",
              title: "Demo · " + U.price + " USDC per " + S + " · Fee " + r.fee,
              "aria-label": "Quick buy " + S,
              onClick: () => {
                if (!Number.isFinite(X) || X < 0.01 || !F.current?.validity.valid) {
                  F.current?.focus(), y("Enter a USDC amount with up to two decimals");
                  return;
                }
                r.buy(z);
              },
              children: [
                /* @__PURE__ */ n.jsx(ky, {}),
                " Buy ",
                Number.isFinite(X) ? X : 0
              ]
            }
          )
        ] }, S);
      }),
      !Z.length && /* @__PURE__ */ n.jsx("button", { className: "et-empty", onClick: () => E(!0), children: "Show hidden tokens" })
    ] })
  ] });
}
const df = [
  {
    id: "SOL",
    name: "Solana",
    price: 148.35,
    change: 8.42,
    icon: "solana.png"
  },
  {
    id: "ETH",
    name: "Ethereum",
    price: 3250,
    change: 3.18,
    icon: "ethereum.ico"
  },
  {
    id: "HYPE",
    name: "Hyperliquid",
    price: 38.62,
    change: 12.74,
    icon: "hyperliquid.png"
  },
  {
    id: "BNB",
    name: "BNB Smart Chain",
    price: 612,
    change: -2.15,
    icon: "bnb.svg"
  },
  { id: "TRX", name: "Tron", price: 0.28, change: -1.64, icon: "tron.svg" }
], Gw = ["PENGUIN", "LENDR", "XMAS", "SI", "WEIGHTS", "PERPS", "WARREN"], Qe = [...df, ...Gw.map((r) => {
  const { pool: i } = or[r];
  return {
    id: r,
    name: i.baseToken.name,
    price: Number(i.priceUsd),
    change: i.priceChange.h24,
    icon: r === "WARREN" ? "warren.webp" : r === "WEIGHTS" ? "weights.png" : r.toLowerCase() + ".jpg"
  };
})], xd = (r) => r < df.length ? r : 0, Ga = (r) => r > 0 && r < 0.01 ? "$" + r.toLocaleString("en-US", { maximumSignificantDigits: 5 }) : Jt(r), vd = {
  Explore: h0,
  Feed: Ud,
  Shorts: a0,
  Trade: Gp,
  Portfolio: ki,
  Messages: q0,
  Profile: fc
}, wd = ["Explore", "Feed", "Trade", "Shorts"], Ka = matchMedia("(max-width: 860px)"), Xa = matchMedia(
  "(max-width: 560px), (pointer: coarse) and (max-width: 960px) and (max-height: 520px)"
), dc = {
  Posts: Ud,
  Shorts: a0,
  Top: hm,
  Communities: _o,
  Trending: C0,
  Favorites: Md,
  Positions: ki
}, Kw = ["For You", "Following", "Communities"], Qa = {
  Favorites: [
    "Recently added",
    "Highest price",
    "24h gain",
    "24h loss",
    "Name A–Z"
  ],
  Positions: ["Position value", "Highest PnL", "Lowest PnL", "Name A–Z"],
  Posts: ["For You", "Following", "Latest"],
  Top: ["Most liked", "Token posts"],
  Shorts: ["For you", "Following"],
  Communities: ["Top", "Joined"],
  Trending: ["Gainers", "Losers"]
}, P2 = ["Nova", "Mira"], Xw = ["Nova", "River", "Mira"], vp = 3, Qw = {
  Posts: 205,
  Shorts: 280,
  Top: 190,
  Communities: 170,
  Trending: 170,
  Favorites: 185,
  Positions: 215
}, Jw = Object.keys(dc).filter((r) => r !== "Shorts"), Bs = [
  {
    author: "Nova",
    community: 0,
    text: "SOL is back above $145. I’m watching volume into the close. What would confirm this move for you?",
    coin: 0,
    likes: 128,
    views: 1284,
    time: "2m"
  },
  {
    author: "Kai",
    community: 3,
    text: "Which community has the best research threads right now? Looking for a weekend read.",
    coin: -1,
    likes: 42,
    views: 654,
    time: "9m"
  },
  {
    author: "Mira",
    community: 1,
    text: "HYPE leads my watchlist today. Is the move concentrated in a few wallets?",
    coin: 2,
    likes: 214,
    views: 2739,
    time: "18m"
  },
  {
    author: "River",
    repostBy: "Mira",
    community: 2,
    text: "A new Ethereum dev call is on the calendar. Drop your questions for our recap.",
    coin: 1,
    likes: 86,
    views: 943,
    time: "35m"
  },
  {
    author: "Atlas",
    community: 0,
    text: "My SOL watchlist looks very different when I sort by liquidity instead of volume. Which filter do you start with?",
    coin: 0,
    likes: 73,
    views: 845,
    time: "43m"
  },
  {
    author: "Iris",
    community: 2,
    text: "Comparing swap quotes on BNB today. The best route for a small order wasn’t the best one for a larger trade.",
    coin: 3,
    likes: 61,
    views: 704,
    time: "51m"
  },
  {
    author: "Orion",
    community: 1,
    text: "Tracking TRX transfers this week. I’m separating exchange deposits from moves between wallets before drawing conclusions.",
    coin: 4,
    likes: 39,
    views: 511,
    time: "1h"
  },
  {
    author: "Skye",
    community: 4,
    text: "Started adding a screenshot to each trade in my journal. It’s much easier to see when I changed the plan halfway through.",
    coin: -1,
    likes: 54,
    views: 623,
    time: "2h"
  }
], en = (r) => r.id ?? r.author + "-" + r.text, wp = {
  id: "demo-reply-sol",
  thread: en(Bs[0]),
  parent: en(Bs[0]),
  author: "Kai",
  time: "1m",
  text: "I’d watch spot volume and see if $145 holds on a retest.",
  coin: -1,
  likes: 14,
  views: 182
}, e4 = [...new Set(Bs.map((r) => r.author))].filter(
  (r) => !P2.includes(r)
), kd = [
  ["pnl", "30D PnL ($)"],
  ["feed", "Feed followers"],
  ["shorts", "Shorts followers"],
  ["win", "30D win rate (%)"]
], kp = {
  pnl: "Min 30D PnL ($)",
  win: "Min 30D win rate (%)",
  followers: "Min followers",
  members: "Min members"
}, Ps = [
  {
    name: "Solana Lab",
    minimums: { pnl: 1e3, feed: 500, win: 55 },
    leaders: {
      tokens: [
        ["SOL", [3120, 6750, 36480, 115200]],
        ["JUP", [1940, 8300, 22100, 129e3]],
        ["BONK", [3450, 1490, 13560, 51200]]
      ],
      members: [
        ["Mira", [1270, 2910, 18310, 65200]],
        ["Nova", [340, 4120, 12640, 82400]],
        ["Kai", [810, -420, 7050, 32900]]
      ]
    },
    topic: "Solana markets, liquidity and swaps",
    lookingFor: "SOL traders who share entries, exits and the reasoning behind them.",
    followers: 12840
  },
  {
    name: "Onchain Research",
    minimums: { feed: 1e3, shorts: 250 },
    leaders: {
      tokens: [
        ["ETH", [720, 14e3, 41870, 120400]],
        ["BTC", [2570, 5180, 27200, 136900]],
        ["ARB", [950, 6300, 14700, 48100]]
      ],
      members: [
        ["Aster", [520, 7230, 21250, 68500]],
        ["Vale", [940, 5400, 17410, 72e3]],
        ["River", [-185, 5630, 9350, 110300]]
      ]
    },
    topic: "Wallet flows and onchain analytics",
    lookingFor: "Analysts who can trace wallet activity and share reproducible research.",
    followers: 9620
  },
  {
    name: "DeFi Club",
    minimums: { pnl: 500, win: 60 },
    leaders: {
      tokens: [
        ["JUP", [-420, 6500, 23750, 175e3]],
        ["AAVE", [350, 9400, 21700, 146800]],
        ["UNI", [130, 3110, 16790, 89100]]
      ],
      members: [
        ["June", [-140, 3700, 15100, 76500]],
        ["Finn", [250, 4850, 12740, 65700]],
        ["Ivy", [80, 2100, 8940, 93400]]
      ]
    },
    topic: "DeFi, yield and cross-chain swaps",
    lookingFor: "Liquidity providers who compare fees and risks across protocols.",
    followers: 8105
  },
  {
    name: "Signal Desk",
    minimums: { shorts: 1500, win: 50 },
    leaders: {
      tokens: [
        ["BTC", [620, 5500, 16450, 94100]],
        ["SOL", [1450, 6280, 7200, 117e3]],
        ["ETH", [180, 2690, 5300, 45600]]
      ],
      members: [
        ["Leo", [310, 4210, 9540, 45600]],
        ["Nia", [680, 2530, 8210, 52100]],
        ["Ash", [410, 3350, 4820, 37100]]
      ]
    },
    topic: "Market research and trade ideas",
    lookingFor: "Researchers who challenge trade ideas with data.",
    followers: 4130
  },
  {
    name: "Chart Room",
    minimums: { pnl: 250 },
    leaders: {
      tokens: [
        ["BNB", [910, 2210, 11700, 51900]],
        ["LINK", [2460, 1150, 8600, 65200]],
        ["AVAX", [1280, 2680, 5300, 37100]]
      ],
      members: [
        ["Ray", [910, 1680, 7830, 43600]],
        ["Skye", [1430, 720, 5460, 32700]],
        ["Max", [740, 2100, 3910, 49700]]
      ]
    },
    topic: "Technical analysis and trade journals",
    lookingFor: "Traders who keep a journal and review charts together.",
    followers: 2750
  }
], t4 = [ly, dy, wy, oy, Wg];
function Dr({ index: r, name: i }) {
  const a = t4[r] ?? _o;
  return /* @__PURE__ */ n.jsx(
    "span",
    {
      className: "ed-group-logo",
      "data-logo": r,
      title: i,
      role: "img",
      "aria-label": i,
      children: /* @__PURE__ */ n.jsx(a, {})
    }
  );
}
const n4 = [
  {
    community: 0,
    coin: 0,
    text: "Our weekly SOL review is open. Share the liquidity levels you’re watching before Friday’s call.",
    time: "5m",
    likes: 68,
    views: 1480
  },
  {
    community: 1,
    coin: 2,
    text: "This week we’re mapping HYPE flows between exchanges and wallets. Add your findings to the thread.",
    time: "12m",
    likes: 95,
    views: 2190
  },
  {
    community: 2,
    coin: 1,
    text: "For our next ETH workshop, we’re comparing swap routes. Which pools should we cover?",
    time: "26m",
    likes: 52,
    views: 894
  },
  {
    community: 3,
    coin: -1,
    text: "The research room is open. Bring one chart and one reason your thesis might be wrong.",
    time: "38m",
    likes: 39,
    views: 701
  },
  {
    community: 4,
    coin: -1,
    text: "We’re reviewing this week’s trade journals. What did you change after your last exit?",
    time: "1h",
    likes: 27,
    views: 356
  }
].map((r) => ({
  ...r,
  author: Ps[r.community].name,
  official: !0,
  id: "group-" + r.community
}));
function Ja(r) {
  return r.author.toLowerCase().replace(/\s/g, "");
}
const r4 = {
  Feed: [
    { followers: 18, views: 2481, likes: 146, reposts: 23 },
    { followers: 91, views: 15630, likes: 865, reposts: 128 },
    { followers: 348, views: 67350, likes: 3771, reposts: 601 },
    { followers: 1256, views: 264985, likes: 14298, reposts: 2159 }
  ],
  Shorts: [
    { followers: 32, views: 8940, likes: 512, reposts: 47 },
    { followers: 168, views: 45310, likes: 2981, reposts: 242 },
    { followers: 592, views: 182416, likes: 11238, reposts: 1012 },
    { followers: 2130, views: 948304, likes: 54805, reposts: 6312 }
  ]
}, Ds = ["1D", "7D", "30D", "All time"], jp = [
  { name: "Nova", values: [340, 4120, 12640, 82400] },
  { name: "Mira", values: [1270, 2910, 18310, 65200] },
  { name: "River", values: [-185, 5630, 9350, 110300] },
  { name: "Kai", values: [810, -420, 7050, 32900] }
], D2 = [
  { name: Ps[0].name, values: [8120, 18670, 92500, 382400] },
  { name: Ps[1].name, values: [3790, 25620, 104700, 345900] },
  { name: Ps[3].name, values: [2410, 14390, 34200, 273e3] },
  { name: Ps[4].name, values: [5130, 4200, 29500, 172e3] },
  { name: Ps[2].name, values: [-620, 21700, 78800, 457600] }
], ec = [
  {
    assets: 852400,
    size: 348,
    rates: [64, 59, 61, 56],
    previous: [58, 62, 57, 54],
    rank: [8, 21, 14, 32]
  },
  {
    assets: 934500,
    size: 421,
    rates: [55, 62, 58, 57],
    previous: [59, 58, 61, 58],
    rank: [23, 12, 26, 41]
  },
  {
    assets: 715600,
    size: 293,
    rates: [43, 57, 54, 55],
    previous: [51, 53, 56, 54],
    rank: [31, 17, 22, 18]
  },
  {
    assets: 491200,
    size: 184,
    rates: [62, 53, 56, 52],
    previous: [53, 56, 52, 53],
    rank: [11, 18, 9, 24]
  },
  {
    assets: 356800,
    size: 126,
    rates: [58, 51, 53, 54],
    previous: [61, 48, 55, 52],
    rank: [7, 15, 12, 21]
  }
];
function s4({
  name: r,
  profit: i,
  period: a
}) {
  const o = r.charCodeAt(0) + a, c = Array.from({ length: 25 }, (d, p) => {
    const m = p / 24, g = Math.sin(Math.PI * m) * (0.18 * Math.sin(p * 0.68 + o) + 0.12 * Math.cos(p * 1.7 + o));
    return p * 3 + "," + (14 - Math.sign(i) * 16 * (m - 0.5 + g)).toFixed(1);
  });
  return /* @__PURE__ */ n.jsx(
    "svg",
    {
      className: "ed-sparkline",
      viewBox: "0 0 72 28",
      role: "img",
      "aria-label": r + " · " + Ds[a] + " PnL " + wl.format(i),
      children: /* @__PURE__ */ n.jsx(
        "polyline",
        {
          points: c.join(" "),
          stroke: "currentColor",
          strokeWidth: "2",
          strokeLinejoin: "round",
          fill: "none"
        }
      )
    }
  );
}
function bp({
  rows: r,
  period: i,
  members: a = !1
}) {
  return /* @__PURE__ */ n.jsxs("div", { children: [
    /* @__PURE__ */ n.jsxs("small", { children: [
      a ? "Top members" : "Top tokens",
      " · ",
      Ds[i],
      " PnL"
    ] }),
    r ? [...r].sort((o, c) => c[1][i] - o[1][i]).slice(0, 3).map(([o, c], d) => /* @__PURE__ */ n.jsxs(
      "div",
      {
        className: "ed-leader-item",
        "data-loss": c[i] < 0,
        children: [
          /* @__PURE__ */ n.jsx("small", { children: d + 1 }),
          a && /* @__PURE__ */ n.jsx(un, { name: o }),
          /* @__PURE__ */ n.jsx("b", { children: a ? o : "$" + o }),
          a && /* @__PURE__ */ n.jsx(
            s4,
            {
              name: o,
              profit: c[i],
              period: i
            }
          ),
          /* @__PURE__ */ n.jsx("em", { children: wl.format(c[i]) })
        ]
      },
      o
    )) : /* @__PURE__ */ n.jsx("small", { children: a ? "No rankings yet" : "No trades yet" })
  ] });
}
function o4({
  assets: r,
  profit: i,
  period: a,
  group: o
}) {
  const c = r - i, d = Array.from({ length: 41 }, (v, k) => {
    const E = k / 40, C = Math.sin(Math.PI * E) * (Math.sin(k * 0.49 + o) + 0.55 * Math.cos(k * 1.6 + a) + 0.35 * Math.sin(k * 2.7 + o));
    return Math.round(
      c + i * E + C * Math.abs(i) * 0.18
    );
  }), p = Math.min(...d), m = Math.max(...d) - p || 1, g = d.map(
    (v, k) => (k ? "L" : "M") + k * 6 + " " + (49 - 44 * (v - p) / m).toFixed(1)
  ).join(" "), y = (v) => "$" + v.toLocaleString("en-US"), x = Ds[a] + " community assets from " + y(c) + " to " + y(r);
  return /* @__PURE__ */ n.jsxs("div", { className: "ed-assets", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "ed-overview-pnl", children: [
      /* @__PURE__ */ n.jsx("small", { children: "Community assets" }),
      /* @__PURE__ */ n.jsx("b", { children: y(r) })
    ] }),
    /* @__PURE__ */ n.jsxs(
      "svg",
      {
        role: "img",
        "aria-label": x,
        className: "ed-sparkline",
        viewBox: "0 0 240 54",
        preserveAspectRatio: "none",
        style: { color: i < 0 ? "#ff798f" : "#52e2b1" },
        children: [
          /* @__PURE__ */ n.jsx("title", { children: x }),
          /* @__PURE__ */ n.jsx("defs", { children: /* @__PURE__ */ n.jsxs("linearGradient", { id: "ed-assets-fill", x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ n.jsx("stop", { stopColor: "currentColor", stopOpacity: ".23" }),
            /* @__PURE__ */ n.jsx("stop", { offset: "1", stopColor: "currentColor", stopOpacity: ".01" })
          ] }) }),
          /* @__PURE__ */ n.jsx("path", { d: g + " V54 H0 Z", fill: "url(#ed-assets-fill)" }),
          /* @__PURE__ */ n.jsx(
            "path",
            {
              d: g,
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinejoin: "round",
              vectorEffect: "non-scaling-stroke"
            }
          )
        ]
      }
    )
  ] });
}
function Sp(r, i) {
  return [
    ...D2,
    ...i.map(({ name: a }) => ({ name: a, values: [0, 0, 0, 0] }))
  ].sort((a, o) => o.values[r] - a.values[r]);
}
const wl = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
  signDisplay: "exceptZero"
}), hl = [
  [
    "Reading a breakout",
    "Watch price approach the previous high.",
    "Compare volume before and after the break."
  ],
  [
    "Liquidity in 10 seconds",
    "Liquidity describes how easily you can trade.",
    "Thin markets can mean larger price swings."
  ],
  [
    "What is a watchlist?",
    "Star a token to keep it close.",
    "Find your picks in Favorites."
  ]
], Jt = (r) => r.toLocaleString("en-US", { style: "currency", currency: "USD" });
function jd({
  index: r,
  mini: i = !1,
  scale: a = 1
}) {
  const o = Qe[r], c = Array.from({ length: 81 }, (p, m) => {
    const g = m / 80, y = Math.sin(m * 1.72 + r) * 5 + Math.cos(m * 0.38 * a) * 11 + Math.sin(m * 0.14 + r) * 14 + Math.cos(m * 4.2) * 4;
    return m * 5 + "," + (80 + Math.sign(o.change) * (42 - 84 * g) + y);
  }).join(" "), d = A.useId();
  return /* @__PURE__ */ n.jsxs(
    "svg",
    {
      className: i ? "ed-mini" : "ed-chart",
      viewBox: "0 0 400 160",
      preserveAspectRatio: "none",
      style: { color: o.change > 0 ? "#52e2b1" : "#ff798f" },
      "aria-label": o.id + " simulated price chart",
      children: [
        !i && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
          /* @__PURE__ */ n.jsx("defs", { children: /* @__PURE__ */ n.jsxs("linearGradient", { id: d, x2: "0", y2: "1", children: [
            /* @__PURE__ */ n.jsx("stop", { stopColor: "currentColor", stopOpacity: ".25" }),
            /* @__PURE__ */ n.jsx("stop", { offset: "1", stopColor: "currentColor", stopOpacity: "0" })
          ] }) }),
          [30, 80, 130].map((p) => /* @__PURE__ */ n.jsx(
            "path",
            {
              d: "M0 " + p + "h400",
              stroke: "#ffffff18",
              strokeDasharray: "3 4"
            },
            p
          )),
          /* @__PURE__ */ n.jsx(
            "polygon",
            {
              points: "0,160 " + c + " 400,160",
              fill: "url(#" + d + ")"
            }
          )
        ] }),
        /* @__PURE__ */ n.jsx(
          "polyline",
          {
            points: c,
            fill: "none",
            stroke: "currentColor",
            strokeLinejoin: "round",
            strokeWidth: i ? 7 : 2.5
          }
        )
      ]
    }
  );
}
function mi({ i: r }) {
  return /* @__PURE__ */ n.jsx("img", { className: "ed-mark", src: "network-marks/" + Qe[r].icon, alt: "" });
}
function un({ name: r }) {
  return /* @__PURE__ */ n.jsx(
    "span",
    {
      className: "ed-avatar",
      style: {
        background: "linear-gradient(145deg,hsl(" + r.charCodeAt(0) * 7 + " 72% 68%),#42319c)"
      },
      children: r[0]?.toUpperCase()
    }
  );
}
function tc({ i: r }) {
  const i = Qe[r].change;
  return /* @__PURE__ */ n.jsxs("span", { style: { color: i > 0 ? "#52e2b1" : "#ff798f" }, children: [
    i > 0 ? "+" : "",
    i,
    "%"
  ] });
}
const Ep = {
  lastActiveDay: 0,
  streak: 0,
  hiddenBalance: !1,
  seenActivity: -1,
  presets: Lm,
  active: 1,
  right: !0,
  expandedCharts: !1,
  positionCharts: !1,
  panelWidth: 0,
  panelHidden: !1,
  hiddenMarkets: [],
  panels: ["Posts"],
  views: {},
  splits: [],
  costs: Qe.map((r, i) => [420, 0, 410][i] ?? 0),
  cash: 1e4,
  units: Qe.map((r, i) => [3, 0, 10][i] ?? 0),
  stars: [0, 1],
  mine: [],
  joined: [],
  createdGroups: [],
  postingProfiles: [],
  overviewGroup: -1,
  shortsLanguage: navigator.language.split("-")[0],
  shortShares: {},
  following: P2,
  recentContacts: [],
  likes: [],
  reposts: [],
  replies: {},
  saved: [],
  messages: [],
  history: []
};
function Ln(r, i) {
  return r.includes(i) ? r.filter((a) => a !== i) : [...r, i];
}
function Cp({
  user: r,
  accountId: i,
  exit: a
}) {
  const o = i ? "eukleia.account.v1." + i : "eukleia.desk.v1." + r, [c, d] = A.useState(() => {
    try {
      const f = JSON.parse(localStorage.getItem(o) || "null");
      if (f && !f.costs && (f.costs = f.units.map((j) => j > 0 ? null : 0)), f?.units && (f.units = Qe.map((j, P) => f.units[P] ?? 0), f.costs = Qe.map((j, P) => f.costs[P] ?? (f.units[P] ? null : 0))), f && !f.panels && (f.right = !0, delete f.panelHeight), f?.panels?.includes("Shorts")) {
        const j = f.panels;
        f.splits = f.splits?.filter((P, ae) => j[ae] !== "Shorts") ?? [], f.panels = j.filter((P) => P !== "Shorts"), f.panels.length || (f.panels = ["Posts"]), f.views && delete f.views.Shorts;
      }
      return { ...Ep, ...f };
    } catch {
      return Ep;
    }
  });
  A.useEffect(() => {
    function f() {
      if (document.hidden) return;
      const j = /* @__PURE__ */ new Date(), P = Date.UTC(j.getFullYear(), j.getMonth(), j.getDate()) / 864e5;
      d(
        (ae) => P === ae.lastActiveDay ? ae : {
          ...ae,
          lastActiveDay: P,
          streak: P === ae.lastActiveDay + 1 ? ae.streak + 1 : 1
        }
      );
    }
    return f(), document.addEventListener("visibilitychange", f), window.addEventListener("focus", f), () => {
      document.removeEventListener("visibilitychange", f), window.removeEventListener("focus", f);
    };
  }, []);
  const [p, m] = A.useState(!1), g = T1(), [y, x] = A.useState("For You"), [v, k] = A.useState(L1 >= 0 ? "Shorts" : "Explore"), [E, C] = A.useState("Posts"), [b, T] = A.useState(0), [F, G] = A.useState(!1), [$, V] = A.useState("100"), [_, J] = A.useState(""), [te, Z] = A.useState(-1), [X, z] = A.useState(), [U, H] = A.useState(!1), ue = A.useRef("Explore"), [se, O] = A.useState(gl), [R, W] = A.useState(Math.max(0, L1)), [I, Y] = A.useState("Nova"), ne = [.../* @__PURE__ */ new Set([...c.messages.slice().reverse().map(
    (f) => typeof f == "string" ? "Nova" : f.recipient
  ), "Nova"])];
  function S(f, ...j) {
    const P = j.filter(
      (ae) => !!ae && ae !== r && !We.includes(ae)
    );
    return { ...f, recentContacts: [.../* @__PURE__ */ new Set([...P, ...f.recentContacts])].slice(0, 50) };
  }
  const L = [.../* @__PURE__ */ new Set([
    ...c.recentContacts,
    ...ne,
    ...c.following,
    ...Bs.map((f) => f.author),
    ...gl.flatMap((f) => f.author ? [f.author] : []),
    ...jp.map((f) => f.name)
  ])].filter((f) => f !== r), M = se[R], B = M?.id, K = M?.author, re = A.useRef(null), oe = A.useRef([]);
  A.useEffect(() => {
    const f = oe.current;
    return () => f.forEach((j) => URL.revokeObjectURL(j));
  }, []);
  function de(f) {
    const j = [...se];
    let P = -1;
    for (const ae of Array.from(f)) {
      const ve = "short:" + ae.name + ":" + ae.size + ":" + ae.lastModified;
      let Te = j.findIndex((He) => He.id === ve);
      if (Te < 0) {
        const He = URL.createObjectURL(ae);
        oe.current.push(He);
        const Be = ae.name.replace(/\.[^.]+$/, ""), Ye = Be.match(/^@([\w.]+)\s+/), Ge = { id: ve, file: ae, src: He, author: Ye?.[1], title: Be.slice(Ye?.[0].length ?? 0) };
        Te = j.push(Ge) - 1;
      }
      P < 0 && (P = Te);
    }
    P >= 0 && (O(j), W(P));
  }
  const [ce, ge] = A.useState(0), [Ie, Re] = A.useState(!0), [xe, Fe] = A.useState(0), [je, Ee] = A.useState(""), [Ce, Ne] = A.useState(""), ze = A.useRef(null), Ze = A.useRef(null);
  A.useEffect(() => {
    try {
      p || localStorage.setItem(o, JSON.stringify(c));
    } catch {
      Ee("Storage unavailable · Changes last until you leave");
    }
  }, [c, o, p]), A.useEffect(() => {
    if (je) {
      const f = setTimeout(() => Ee(""), 3e3);
      return () => clearTimeout(f);
    }
  }, [je]), A.useEffect(() => {
    ze.current?.focus({ preventScroll: !0 });
  }, []);
  const [Xe, Ue] = A.useState(!1), [De, tt] = A.useState(Xa.matches), et = A.useRef(null);
  A.useEffect(() => {
    function f() {
      Ue(!1), Et(!1), tt(Xa.matches);
    }
    return Xa.addEventListener("change", f), () => Xa.removeEventListener("change", f);
  }, []);
  const Je = A.useRef(null), st = A.useRef(null), [$t, Et] = A.useState(!1), [Ve, at] = A.useState(!1), xt = A.useRef(null), wt = A.useRef(null);
  A.useEffect(() => {
    if (!Xe) return;
    function f(P) {
      const ae = P.target;
      !wt.current?.contains(ae) && !xt.current?.contains(ae) && !et.current?.contains(ae) && Ue(!1);
    }
    function j(P) {
      P.key === "Escape" && (Ue(!1), (et.current ?? xt.current)?.focus());
    }
    return document.addEventListener("pointerdown", f), document.addEventListener("focusin", f), document.addEventListener("keydown", j), () => {
      document.removeEventListener("pointerdown", f), document.removeEventListener("focusin", f), document.removeEventListener("keydown", j);
    };
  }, [Xe]);
  function rt(f) {
    Je.current?.close(), Et(!1), f === "Notifications" && d((j) => ({ ...j, seenActivity: j.history.length })), Xe && (Ue(!1), ze.current?.focus({ preventScroll: !0 })), f === "Shorts" && (v !== "Shorts" && (ue.current = v), H(!1)), k(f), J(""), ze.current?.scrollTo(0, 0);
  }
  function rs(f, j = !1) {
    const P = se.findIndex((ve) => ve.id === f), ae = se[P];
    return ae ? /* @__PURE__ */ n.jsxs("div", { className: "ed-row es-feed-card", children: [
      /* @__PURE__ */ n.jsxs(
        "button",
        {
          className: "ed-grow",
          "aria-label": "Open Short by @" + ae.author,
          onClick: () => {
            W(P), rt("Shorts");
          },
          children: [
            /* @__PURE__ */ n.jsx("img", { src: ae.thumbnail, alt: "" }),
            /* @__PURE__ */ n.jsxs("span", { children: [
              /* @__PURE__ */ n.jsxs("b", { children: [
                "Shorts · @",
                ae.author
              ] }),
              /* @__PURE__ */ n.jsx("span", { children: ae.title })
            ] }),
            /* @__PURE__ */ n.jsx(gi, { size: 18 })
          ]
        }
      ),
      j && /* @__PURE__ */ n.jsx("button", { "aria-label": "Remove Short", onClick: () => z(void 0), children: /* @__PURE__ */ n.jsx(_t, { size: 18 }) })
    ] }) : null;
  }
  function ar(f) {
    T(f), G(!1), rt("Trade");
  }
  const [jr, tn] = A.useState(!1);
  function br(f) {
    d((j) => ({ ...j, active: f })), Ee("P" + (f + 1) + " selected");
  }
  Qy(c.presets, br);
  const qn = c.presets[c.active], [Rn, cr] = A.useState("");
  function $n(f, j, P) {
    const ae = qn[j ? "sell" : "buy"], ve = Math.round((Number(ae.priority) + Number(ae.tip)) * 100) / 100, Te = Qe[f], He = c.units[f], Be = j ? He * Te.price : Math.max(0, c.cash - ve), Ye = P >= 0.01 && (!j || P > ve) && P <= Be + 1e-8 && Number.isFinite(P);
    return { coin: f, sell: j, value: P, fees: ae, fee: ve, m: Te, qty: He, max: Be, valid: Ye };
  }
  const ss = $n(b, F, Number($)), { fees: nn, fee: mn, m: gn, qty: Us, max: os, value: Kt, valid: ur } = ss;
  function Wn({ coin: f, sell: j, value: P, m: ae, qty: ve, valid: Te, fee: He }) {
    if (!Te) {
      Ee("Check the amount and available demo balance");
      return;
    }
    const Be = (j ? -1 : 1) * P, Ye = (j ? "Sold " : "Bought ") + Jt(P) + " of " + ae.id + " · P" + (c.active + 1) + " · Fee " + Jt(He);
    d({
      ...c,
      cash: Math.max(0, c.cash - Be - He),
      costs: c.costs.map((Ge, ut) => ut !== f ? Ge : j && ve - P / ae.price <= 1e-9 ? 0 : Ge === null ? null : j ? Ge * (1 - P / (ve * ae.price)) : Ge + P + He),
      units: c.units.map(
        (Ge, ut) => ut === f ? Math.max(0, Ge + Be / ae.price) : Ge
      ),
      history: [Ye, ...c.history]
    }), Ee(Ye + " · Demo");
  }
  const An = c.units.reduce(
    (f, j, P) => f + j * Qe[P].price,
    c.cash
  ), [yn, zn] = A.useState(Date.now), Vn = c.mine.filter((f) => (f.publishAt ?? 0) > yn), dr = Math.min(...Vn.map((f) => f.publishAt));
  A.useEffect(() => {
    if (!Number.isFinite(dr)) return;
    const f = setTimeout(
      () => zn(Date.now()),
      Math.min(2147483647, Math.max(0, dr - Date.now()))
    );
    return () => clearTimeout(f);
  }, [dr, yn]);
  const Hs = c.mine.filter((f) => (f.publishAt ?? 0) <= yn).sort((f, j) => (j.publishAt ?? 0) - (f.publishAt ?? 0)), fr = [
    ...Hs.filter((f) => !f.thread),
    ...Bs,
    ...n4
  ];
  function Fr(f) {
    const j = typeof f == "string" ? f : en(f), P = (c.replies[j] ?? []).map((ae, ve) => ({
      text: ae,
      id: "legacy-" + j + ve,
      author: r,
      thread: j,
      parent: j,
      time: "Demo",
      coin: -1,
      likes: 0
    }));
    return [
      ...wp.thread === j ? [wp] : [],
      ...P,
      ...Hs.filter((ae) => ae.thread === j).reverse()
    ];
  }
  const xn = (f) => /* @__PURE__ */ n.jsx(
    "button",
    {
      className: "ed-my-avatar",
      "aria-label": "View my profile",
      onClick: () => rt("Profile"),
      children: /* @__PURE__ */ n.jsx(un, { name: f })
    }
  ), le = xn(r), ke = Qe.map((f, j) => j).filter((f) => te < 0 || te === xd(f)), ht = [...ke].sort(
    (f, j) => Qe[j].change - Qe[f].change
  ), Ft = fr.filter((f) => te < 0 || xd(f.coin) === te), [mt, vn] = A.useState(-1), [bt, is] = A.useState(2), rn = [...Ps, ...c.createdGroups], We = rn.map((f) => f.name), Zn = A.useRef(null), [Sr, zo] = A.useState(""), [ls, Bo] = A.useState(!1), [zl, Po] = A.useState({}), [wn, jc] = A.useState(!1), [Wt, Bl] = A.useState({}), Pl = Object.values(Wt).filter(Boolean).length, [Ni, qs] = A.useState(""), $s = y === "Communities" && ls, [Ws, as] = A.useState("personal"), bc = Sp(bt, c.createdGroups).slice(0, 3);
  function Vs(f) {
    Bo(!1), vn(f), as("personal");
  }
  function cs(f) {
    rt("Feed"), Z(-1), x("Communities"), Vs(f);
  }
  function Do(f) {
    if (f === "Communities") {
      const j = (P) => P.publishAt ? 0 : parseInt(P.time, 10) * (P.time.endsWith("h") ? 60 : 1);
      return Ft.filter(({ community: P }) => P === void 0 ? !1 : mt < 0 || P === mt).sort((P, ae) => j(P) - j(ae));
    }
    return f === "Following" ? Ft.filter(
      (j) => c.following.includes(j.author) || !!j.repostBy && c.following.includes(j.repostBy)
    ) : f === "For You" ? [...Ft].sort(
      (j, P) => Number(c.mine.includes(P)) - Number(c.mine.includes(j)) || Number(c.stars.includes(P.coin)) - Number(c.stars.includes(j.coin))
    ) : Ft;
  }
  const Yn = Do(y), Zs = [
    { id: "personal", name: r },
    ...c.postingProfiles.map((f, j) => ({ id: "profile-" + j, name: f })),
    ...c.createdGroups.map(({ name: f }, j) => ({
      id: "group-" + j,
      name: f,
      group: Ps.length + j
    }))
  ], Bn = y === "Communities" ? Zs[0] : Zs.find((f) => f.id === Ws) ?? Zs[0], ct = (f) => f.toLowerCase().includes(_.trim().toLowerCase()), Ys = (f) => /* @__PURE__ */ n.jsx(
    "button",
    {
      "aria-label": "Watch " + Qe[f].id,
      "aria-pressed": c.stars.includes(f),
      onClick: () => d({ ...c, stars: Ln(c.stars, f) }),
      children: /* @__PURE__ */ n.jsx(Md, { size: 16, fill: c.stars.includes(f) ? "currentColor" : "none" })
    }
  );
  function Ur(f, j = !1) {
    return f.length ? f.map((P) => /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
      /* @__PURE__ */ n.jsxs("button", { className: "ed-grow", onClick: () => ar(P), children: [
        /* @__PURE__ */ n.jsx(mi, { i: P }),
        /* @__PURE__ */ n.jsx("b", { children: Qe[P].id }),
        /* @__PURE__ */ n.jsx(jd, { index: P, mini: !0 }),
        /* @__PURE__ */ n.jsx("span", { children: Ga(Qe[P].price) }),
        /* @__PURE__ */ n.jsx(tc, { i: P })
      ] }),
      j ? /* @__PURE__ */ n.jsxs("small", { children: [
        c.units[P].toFixed(4),
        " held"
      ] }) : Ys(P)
    ] }, P)) : /* @__PURE__ */ n.jsx("p", { children: "No tokens here yet." });
  }
  const Hr = Qe.map((f, j) => j).filter((f) => c.units[f] > 1e-9), Ti = /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
      /* @__PURE__ */ n.jsx("b", { children: "Quick trade" }),
      /* @__PURE__ */ n.jsx("small", { children: "Demo · USDC" })
    ] }),
    /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: ["Buy", "Sell"].map((f, j) => /* @__PURE__ */ n.jsx("button", { "aria-pressed": F === !!j, onClick: () => G(!!j), children: f }, f)) }),
    /* @__PURE__ */ n.jsxs("div", { className: "ed-row ed-presets", children: [
      /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: c.presets.map((f, j) => /* @__PURE__ */ n.jsxs(
        "button",
        {
          title: f.key ? "Shift + " + f.key : "Shortcut off",
          "aria-pressed": c.active === j,
          onClick: () => br(j),
          children: [
            "P",
            j + 1
          ]
        },
        j
      )) }),
      /* @__PURE__ */ n.jsx(
        "button",
        {
          "aria-label": "Trade presets",
          title: "Trade presets",
          onClick: () => tn(!0),
          children: /* @__PURE__ */ n.jsx(oc, {})
        }
      )
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
      /* @__PURE__ */ n.jsx(mi, { i: b }),
      /* @__PURE__ */ n.jsx(
        "select",
        {
          "aria-label": "Asset",
          value: b,
          onChange: (f) => T(+f.target.value),
          children: Qe.map((f, j) => /* @__PURE__ */ n.jsx("option", { value: j, children: f.id }, j))
        }
      ),
      /* @__PURE__ */ n.jsx("b", { children: Ga(gn.price) }),
      /* @__PURE__ */ n.jsx(tc, { i: b })
    ] }),
    /* @__PURE__ */ n.jsxs("label", { className: "ed-input", children: [
      /* @__PURE__ */ n.jsx(
        "input",
        {
          "aria-label": "Trade amount",
          type: "number",
          step: ".01",
          min: ".01",
          value: $,
          onChange: (f) => V(f.target.value)
        }
      ),
      "USDC"
    ] }),
    /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: [25, 50, 75, 100].map((f) => /* @__PURE__ */ n.jsxs(
      "button",
      {
        onClick: () => V(String(Math.floor((os + 1e-9) * f) / 100)),
        children: [
          f,
          "%"
        ]
      },
      f
    )) }),
    /* @__PURE__ */ n.jsxs("div", { className: "ed-summary", children: [
      /* @__PURE__ */ n.jsxs("small", { children: [
        "Available · ",
        F ? Us.toFixed(5) + " " + gn.id : Jt(c.cash)
      ] }),
      /* @__PURE__ */ n.jsxs("button", { onClick: () => tn(!0), children: [
        "Fee ",
        Jt(mn),
        " · Slippage ",
        nn.slippage,
        "%"
      ] }),
      ur && /* @__PURE__ */ n.jsxs("small", { children: [
        F ? "Net proceeds " : "Total cost ",
        Jt(F ? Kt - mn : Kt + mn),
        " · Min.",
        " ",
        F ? Jt(Kt * (1 - Number(nn.slippage) / 100)) : (Kt / gn.price * (1 - Number(nn.slippage) / 100)).toFixed(
          5
        ) + " " + gn.id,
        F ? " gross" : ""
      ] })
    ] }),
    /* @__PURE__ */ n.jsx("button", { className: "ed-primary", disabled: !ur, onClick: () => Wn(ss), children: ur ? (F ? "Sell " : "Buy ") + (Kt / gn.price).toFixed(5) + " " + gn.id : "Check amount" })
  ] }), Mi = We.map((f, j) => /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
    /* @__PURE__ */ n.jsx(Dr, { index: j, name: We[j] }),
    /* @__PURE__ */ n.jsx("b", { className: "ed-grow", children: f }),
    /* @__PURE__ */ n.jsx(
      "button",
      {
        "aria-pressed": c.joined.includes(j),
        onClick: () => d({ ...c, joined: Ln(c.joined, j) }),
        children: c.joined.includes(j) ? "Joined" : "Join"
      }
    )
  ] }, f)), Oo = se.length ? se.map((f, j) => /* @__PURE__ */ n.jsxs("button", { className: "ed-item", onClick: () => {
    W(j), rt("Shorts");
  }, children: [
    /* @__PURE__ */ n.jsx(gi, { size: 16 }),
    f.title
  ] }, f.id)) : hl.map(([f], j) => /* @__PURE__ */ n.jsxs(
    "button",
    {
      className: "ed-item",
      onClick: () => {
        ge(j), Re(!0), rt("Shorts");
      },
      children: [
        /* @__PURE__ */ n.jsx(gi, { size: 16 }),
        f
      ]
    },
    j
  )), [Li, us] = A.useState(null), Pn = v === "Shorts" && !_ && !U, [Er, Cr] = A.useState(Ka.matches), [qr, Nr] = A.useState(!1), Pt = Pn && (De || Er);
  A.useEffect(() => {
    const f = () => Cr(Ka.matches);
    return Ka.addEventListener("change", f), () => Ka.removeEventListener("change", f);
  }, []), A.useEffect(() => {
    if (Pt || Nr(!1), !Pt || !qr) return;
    function f(j) {
      j.key !== "Escape" || document.querySelector("dialog[open]") || (j.stopPropagation(), Nr(!1), requestAnimationFrame(() => kn.current?.querySelector(".ed-open-panel")?.focus()));
    }
    return document.addEventListener("keydown", f, !0), () => document.removeEventListener("keydown", f, !0);
  }, [Pt, qr]);
  const Tr = !c.panels.length || (Pt ? !qr : c.panelHidden);
  function Gs(f) {
    if (Pt) return Nr(f);
    d((j) => ({ ...j, panelHidden: !f }));
  }
  const [Gn, Ks] = A.useState(!1), ds = A.useRef(null), fs = A.useRef({ start: 0, sizes: [] });
  function Xs(f) {
    f.length > vp || f.includes("Shorts") || (Pt && Nr(!0), d((j) => ({ ...j, panels: f, panelHidden: Pt ? j.panelHidden : !1, splits: [] })), us(null), Ks(!1));
  }
  function Sc(f, j) {
    if (f < 0) {
      C(j), us(null);
      return;
    }
    const P = [...c.panels], ae = P.indexOf(j);
    ae >= 0 && (P[ae] = P[f]), P[f] = j, Xs(P);
  }
  function hs(f, j, P) {
    const ae = P[f], ve = P[f + 1], Te = Math.max(150 - ae, Math.min(ve - 150, j)), He = P.slice();
    He[f] += Te, He[f + 1] -= Te, d((Be) => ({ ...Be, splits: He }));
  }
  function ps() {
    return Array.from(
      ds.current.querySelectorAll(".ed-social"),
      (f) => f.offsetHeight
    );
  }
  const kn = A.useRef(null), ms = A.useRef({ x: 0, w: 0 });
  function Dl(f) {
    const j = kn.current.parentElement, P = Math.min(
      546,
      (j.clientWidth - (window.innerWidth > 1180 ? 800 : 480)) * 0.88
    );
    d((ae) => ({
      ...ae,
      panelWidth: Math.round(Math.max(280, Math.min(f, P)))
    }));
  }
  const Ec = /* @__PURE__ */ n.jsx(
    "button",
    {
      className: "ed-grip ed-width",
      "aria-label": "Resize panel width",
      title: "Drag to resize · Double-click to reset",
      onDoubleClick: () => d({ ...c, panelWidth: 0 }),
      onKeyDown: (f) => {
        ["ArrowLeft", "ArrowRight"].includes(f.key) && (f.preventDefault(), Dl(
          kn.current.offsetWidth + (f.key === "ArrowRight" ? 16 : -16) * (c.right ? -1 : 1)
        ));
      },
      onPointerDown: (f) => {
        ms.current = { x: f.clientX, w: kn.current.offsetWidth }, f.currentTarget.setPointerCapture(f.pointerId), m(!0);
      },
      onPointerMove: (f) => {
        f.currentTarget.hasPointerCapture(f.pointerId) && Dl(
          ms.current.w + (f.clientX - ms.current.x) * (c.right ? -1 : 1)
        );
      },
      onLostPointerCapture: () => m(!1)
    }
  );
  function Io(f) {
    const j = c.views[f] || Qa[f][0];
    return /* @__PURE__ */ n.jsxs("label", { className: "ed-sort-options", title: j, children: [
      /* @__PURE__ */ n.jsx(Zg, { "aria-hidden": "true" }),
      /* @__PURE__ */ n.jsx(
        "select",
        {
          "aria-label": f + " sorting",
          value: j,
          onChange: (P) => d({ ...c, views: { ...c.views, [f]: P.target.value } }),
          children: Qa[f].map((P) => /* @__PURE__ */ n.jsx("option", { children: P }, P))
        }
      )
    ] });
  }
  function Qs(f = !1, j = "Favorites") {
    const P = j === "Positions", ae = P ? c.positionCharts : c.expandedCharts, ve = c.views[j] || Qa[j][0], Te = (Be) => c.units[Be] * Qe[Be].price, He = [...P ? Hr : c.stars].sort((Be, Ye) => {
      switch (ve) {
        case "Name A–Z":
          return Qe[Be].id.localeCompare(Qe[Ye].id);
        case "Highest price":
          return Qe[Ye].price - Qe[Be].price;
        case "24h gain":
          return Qe[Ye].change - Qe[Be].change;
        case "24h loss":
          return Qe[Be].change - Qe[Ye].change;
        case "Position value":
          return Te(Ye) - Te(Be);
        case "Highest PnL":
        case "Lowest PnL": {
          const Ge = c.costs[Be], ut = c.costs[Ye];
          return Ge === null || ut === null ? +(Ge === null) - +(ut === null) : (Te(Be) - Ge - (Te(Ye) - ut)) * (ve === "Highest PnL" ? -1 : 1);
        }
        default:
          return 0;
      }
    });
    return ve === "Recently added" && He.reverse(), /* @__PURE__ */ n.jsxs("div", { className: "ed-favorites ed-stack", children: [
      !f && /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
        /* @__PURE__ */ n.jsx("b", { children: ve }),
        Io(j),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            title: "List",
            "aria-label": "List view",
            "aria-pressed": !c.expandedCharts,
            onClick: () => d({ ...c, expandedCharts: !1 }),
            children: /* @__PURE__ */ n.jsx(y1, {})
          }
        ),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            title: "Charts",
            "aria-label": "Chart view",
            "aria-pressed": c.expandedCharts,
            onClick: () => d({ ...c, expandedCharts: !0 }),
            children: /* @__PURE__ */ n.jsx(g1, {})
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx("div", { className: ae ? "ed-fav-cards" : "ed-fav-list", children: He.map((Be) => {
        const Ye = Qe[Be], Ge = c.units[Be], ut = c.costs[Be], gt = ut === null || Ge <= 1e-9 ? null : Ge * Ye.price - ut;
        return /* @__PURE__ */ n.jsxs("div", { className: "ed-fav", children: [
          /* @__PURE__ */ n.jsxs("button", { className: "ed-open-market", onClick: () => ar(Be), children: [
            /* @__PURE__ */ n.jsxs("span", { className: "ed-fav-title", children: [
              /* @__PURE__ */ n.jsx(mi, { i: Be }),
              /* @__PURE__ */ n.jsx("b", { children: Ye.id }),
              /* @__PURE__ */ n.jsx("span", { children: Ga(Ye.price) })
            ] }),
            ae && /* @__PURE__ */ n.jsx(jd, { index: Be }),
            /* @__PURE__ */ n.jsxs("span", { className: "ed-row", children: [
              /* @__PURE__ */ n.jsx("small", { children: Ge > 1e-9 ? c.hiddenBalance ? "••••" : Ge.toLocaleString("en-US", {
                maximumFractionDigits: 5
              }) + " " + Ye.id : "24h" }),
              Ge > 1e-9 ? /* @__PURE__ */ n.jsxs(
                "small",
                {
                  style: {
                    color: gt === null || c.hiddenBalance ? void 0 : gt >= 0 ? "#52e2b1" : "#ff798f"
                  },
                  children: [
                    "PnL",
                    " ",
                    c.hiddenBalance ? "••••" : gt === null ? "—" : (gt > 0 ? "+" : "") + Jt(gt)
                  ]
                }
              ) : /* @__PURE__ */ n.jsx(tc, { i: Be })
            ] })
          ] }),
          Ys(Be)
        ] }, Be);
      }) }),
      /* @__PURE__ */ n.jsxs("small", { children: [
        P ? "Open positions · Unrealized demo PnL" : "Star a token to save it here.",
        " ",
        He.some((Be) => c.costs[Be] === null) && "— Entry cost unavailable."
      ] })
    ] });
  }
  const [Dt, _i] = A.useState(null), Kn = A.useRef(null);
  function Ri(f, j) {
    const P = f.target;
    if (j < 0 || f.button !== 0 || !f.isPrimary || P.closest("select,.ed-switch,.ed-orb") || P.closest("button") && !P.closest(".ed-sort-grab")) return;
    f.preventDefault(), f.currentTarget.setPointerCapture(f.pointerId);
    const ae = kn.current.getBoundingClientRect(), ve = kn.current.parentElement.getBoundingClientRect();
    Kn.current = {
      travel: c.right ? ae.left - ve.left : ve.right - ae.right,
      snapped: !1,
      index: j,
      x: f.clientX,
      y: f.clientY,
      bounds: Array.from(
        ds.current.querySelectorAll(".ed-social"),
        (Te) => Te.getBoundingClientRect()
      ),
      origin: ds.current.getBoundingClientRect().top - ds.current.scrollTop
    };
  }
  function Js(f) {
    const j = Kn.current;
    if (!j || !f.currentTarget.hasPointerCapture(f.pointerId)) return null;
    const { index: P, bounds: ae } = j, ve = f.clientX - j.x, Te = f.clientY - j.y;
    if (!j.axis) {
      if (Math.max(Math.abs(ve), Math.abs(Te)) < 6) return null;
      j.axis = ae.length === 1 || Math.abs(ve) > Math.abs(Te) ? "x" : "y";
    }
    if (j.axis === "x") {
      const Ge = c.right ? -1 : 1, ut = Math.max(0, Math.min(j.travel, ve * Ge)), gt = Math.min(96, j.travel * 0.18), Vt = j.snapped ? gt * 1.5 : gt;
      return j.snapped = j.travel > 0 && j.travel - ut <= Vt, {
        index: -1,
        target: -1,
        destination: 0,
        dy: 0,
        dx: Ge * (j.snapped ? j.travel : ut),
        right: j.snapped ? !c.right : c.right,
        height: 0
      };
    }
    const He = ae[P], Be = Math.max(
      ae[0].top - He.top,
      Math.min(ae[ae.length - 1].bottom - He.bottom, Te)
    );
    let Ye = P;
    return ae.forEach((Ge, ut) => {
      ut > P && He.bottom + Be >= Ge.top + Ge.height / 2 && (Ye = ut), ut < P && He.top + Be <= Ge.top + Ge.height / 2 && (Ye = Math.min(Ye, ut));
    }), {
      index: P,
      target: Ye,
      dy: Be,
      destination: (Ye > P ? ae[Ye].bottom - He.height : ae[Ye].top) - j.origin,
      height: He.height,
      right: c.right
    };
  }
  function Ol(f) {
    if (!Dt || Dt.index < 0 || f < 0) return 0;
    const { index: j, target: P, height: ae, dy: ve } = Dt;
    return f === j ? ve : j < f && f <= P ? -(ae + 1) : P <= f && f < j ? ae + 1 : 0;
  }
  function Mr() {
    Kn.current = null, _i(null);
  }
  function eo(f, j) {
    if (f === j || j < 0 || j >= c.panels.length) return;
    const P = c.panels.slice(), ae = c.splits.slice();
    P.splice(j, 0, P.splice(f, 1)[0]), ae.length && ae.splice(j, 0, ae.splice(f, 1)[0]), d({ ...c, panels: P, splits: ae });
  }
  function Il(f) {
    const j = c.panels.length > 1 ? "Drag up or down to reorder " + c.panels[f] + " · Drag sideways to move the panel" : "Drag sideways to move the panel";
    return /* @__PURE__ */ n.jsx(
      "button",
      {
        className: "ed-sort-grab",
        "aria-label": j,
        "aria-description": "Arrow keys also work",
        onKeyDown: (P) => {
          if (P.key === "Escape") {
            Mr();
            return;
          }
          ["ArrowLeft", "ArrowRight"].includes(P.key) && (P.preventDefault(), d({ ...c, right: P.key === "ArrowRight" })), ["ArrowUp", "ArrowDown"].includes(P.key) && (P.preventDefault(), eo(f, f + (P.key === "ArrowUp" ? -1 : 1)));
        },
        children: /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true" })
      }
    );
  }
  function sn(f, j = -1) {
    const P = dc[f], ae = Qa[f], ve = f === "Positions" ? "positionCharts" : "expandedCharts", Te = f === "Favorites" || f === "Positions", He = ae.find((Me) => Me === c.views[f]) ?? ae[0], Be = f === "Top" ? Ft.filter((Me) => He !== "Token posts" || Me.coin >= 0).sort((Me, it) => it.likes - Me.likes) : Do(He), Ye = He === "Joined" ? Mi.filter((Me, it) => c.joined.includes(it)) : Mi, Ge = He === "Losers" ? ht.filter((Me) => Qe[Me].change < 0).reverse() : ht.filter((Me) => Qe[Me].change > 0), ut = Li === j;
    function gt(Me) {
      us(Me ? j : null);
    }
    const Vt = Te && c[ve] ? 265 : Qw[f], ft = j >= 0;
    return /* @__PURE__ */ n.jsxs(
      "section",
      {
        "aria-label": f,
        className: "ed-box ed-stack ed-social",
        "data-lifted": ft && Dt?.index === j,
        style: ft ? {
          flexGrow: c.splits[j] || Vt,
          transform: Dt && Dt.index >= 0 ? "translateY(" + Ol(j) + "px)" : void 0
        } : void 0,
        children: [
          /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "ed-toolstrip",
              onPointerDown: (Me) => Ri(Me, j),
              onPointerMove: (Me) => {
                const it = Js(Me);
                it && _i(it);
              },
              onPointerUp: (Me) => {
                const it = Js(Me);
                it && (it.index < 0 ? d((Ot) => ({ ...Ot, right: it.right })) : eo(it.index, it.target), Mr());
              },
              onLostPointerCapture: Mr,
              onPointerCancel: Mr,
              "data-open": ut,
              onMouseLeave: () => gt(!1),
              onBlur: (Me) => {
                Me.currentTarget.contains(Me.relatedTarget) || gt(!1);
              },
              onKeyDown: (Me) => {
                Me.key === "Escape" && (Mr(), gt(!1));
              },
              children: [
                ft && Il(j),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    className: "ed-orb",
                    "aria-label": f + " · Change category",
                    "aria-expanded": ut,
                    onPointerEnter: (Me) => {
                      Me.pointerType === "mouse" && gt(!0);
                    },
                    onClick: (Me) => gt(
                      Me.detail === 0 || !matchMedia("(hover:hover)").matches ? !ut : !0
                    ),
                    children: /* @__PURE__ */ n.jsx(P, {})
                  }
                ),
                /* @__PURE__ */ n.jsxs("div", { className: "ed-strip-actions", children: [
                  Te ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        title: c[ve] ? "List view" : "Chart view",
                        "aria-label": c[ve] ? "List view" : "Chart view",
                        onClick: () => d({ ...c, [ve]: !c[ve], splits: [] }),
                        children: c[ve] ? /* @__PURE__ */ n.jsx(y1, {}) : /* @__PURE__ */ n.jsx(g1, {})
                      }
                    ),
                    Io(f)
                  ] }) : /* @__PURE__ */ n.jsx("div", { className: "ed-view-buttons", role: "group", "aria-label": f, children: ae.map((Me) => /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      "aria-pressed": He === Me,
                      onClick: () => d({ ...c, views: { ...c.views, [f]: Me } }),
                      children: Me
                    },
                    Me
                  )) }),
                  j === 0 && c.panels.length > 1 && /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      title: "Hide all blocks",
                      "aria-label": "Hide all blocks",
                      onClick: () => Gs(!1),
                      children: c.right ? /* @__PURE__ */ n.jsx(p1, {}) : /* @__PURE__ */ n.jsx(h1, {})
                    }
                  ),
                  ft && /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      title: c.panels.length === 1 ? "Close sidebar" : "Remove block",
                      "aria-label": "Remove " + f,
                      onClick: () => c.panels.length === 1 ? Gs(!1) : Xs(c.panels.filter((Me) => Me !== f)),
                      children: /* @__PURE__ */ n.jsx(_t, {})
                    }
                  )
                ] }),
                /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: Object.entries(dc).filter(([Me]) => Me !== f && (!ft || Me !== "Shorts")).map(([Me, it]) => /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    title: Me,
                    "aria-label": Me,
                    onClick: () => {
                      Sc(j, Me), gt(!1);
                    },
                    children: /* @__PURE__ */ n.jsx(it, {})
                  },
                  Me
                )) })
              ]
            }
          ),
          /* @__PURE__ */ n.jsx("div", { className: "ed-social-content ed-stack", children: Te ? Qs(!0, f) : f === "Communities" ? Ye.length ? Ye : /* @__PURE__ */ n.jsx("small", { children: "Join a community to see it here." }) : f === "Shorts" ? Oo.filter(
            (Me, it) => He !== "Following" || c.following.includes(se.length ? se[it].author ?? "" : Xw[it])
          ) : f === "Trending" ? Ur(Ge) : Be.length ? Be.map((Me, it) => /* @__PURE__ */ n.jsxs("div", { children: [
            Ul(Me),
            /* @__PURE__ */ n.jsxs("div", { className: "ed-post-link", children: [
              !Me.official && c.mine.includes(Me) && xn(Me.author),
              /* @__PURE__ */ n.jsxs(
                "button",
                {
                  className: "ed-blurb",
                  onClick: () => {
                    (y === "Communities" || !Yn.includes(Me)) && x("For You"), rt("Feed"), requestAnimationFrame(
                      () => document.getElementById("post" + fr.indexOf(Me))?.scrollIntoView({ block: "center" })
                    );
                  },
                  children: [
                    /* @__PURE__ */ n.jsxs("span", { className: "ed-row", children: [
                      Me.official && Me.community !== void 0 ? /* @__PURE__ */ n.jsx(
                        Dr,
                        {
                          index: Me.community,
                          name: We[Me.community]
                        }
                      ) : c.mine.includes(Me) ? /* @__PURE__ */ n.jsx("span", { className: "ed-avatar", "aria-hidden": "true" }) : /* @__PURE__ */ n.jsx(un, { name: Me.author }),
                      /* @__PURE__ */ n.jsxs("b", { className: "ed-grow", children: [
                        Me.author,
                        !Me.official && Me.community !== void 0 && /* @__PURE__ */ n.jsx(
                          Dr,
                          {
                            index: Me.community,
                            name: We[Me.community]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ n.jsx("small", { children: f === "Top" ? Me.likes + " likes" : Me.time })
                    ] }),
                    Me.text || "Media attachment"
                  ]
                }
              )
            ] })
          ] }, Me.id ?? it)) : /* @__PURE__ */ n.jsx("small", { children: "No posts match this filter." }) }, f)
        ]
      },
      f
    );
  }
  const jn = A.useRef(null), [Tt, gs] = A.useState(null), [Ai, Fo] = A.useState(!1), Dn = T1(), [$r, to] = A.useState({});
  function no() {
    if (!Tt) return;
    const { text: f, file: j, choices: P, date: ae, audience: ve } = Dn;
    to((Te) => {
      const He = { ...Te };
      return f.trim() || j || P.length || ae ? He[en(Tt)] = {
        target: Tt,
        text: f,
        file: j,
        choices: P,
        date: ae,
        audience: ve
      } : delete He[en(Tt)], He;
    });
  }
  function Fl(f) {
    const j = $r[en(f)];
    Dn.write(j?.text ?? ""), Dn.select(j?.file), Dn.options(j?.choices ?? []), Dn.schedule(j?.date ?? ""), Dn.choose(j?.audience ?? "Everyone"), Dn.warn(""), Dn.open(null), gs(f), Fo(!1), jn.current?.showModal(), requestAnimationFrame(
      () => jn.current?.querySelector("textarea")?.focus()
    );
  }
  function Ul(f) {
    return f.repostBy ? /* @__PURE__ */ n.jsxs("span", { className: "ed-reposted", children: [
      /* @__PURE__ */ n.jsx(Co, { "aria-hidden": "true" }),
      f.repostBy,
      " reposted"
    ] }) : null;
  }
  function ro(f) {
    const j = Fr(f), P = [f, ...j];
    return /* @__PURE__ */ n.jsxs(
      "article",
      {
        className: "ed-box ed-stack ed-feed-post",
        id: "post" + fr.indexOf(f),
        children: [
          Ul(f),
          P.map(
            (ae) => zi(
              ae,
              j.filter((ve) => ve.parent === en(ae)).length
            )
          )
        ]
      },
      en(f)
    );
  }
  function zi(f, j) {
    const P = en(f), ae = c.mine.includes(f) || !!f.id?.startsWith("legacy-"), ve = f.community ?? (ae ? c.joined[0] : Bs.find((gt) => gt.author === f.author)?.community), Te = c.saved.includes(P), He = c.likes.includes(P), Be = c.reposts.includes(P), Ye = f.views ?? 0, Ge = Qe[f.coin]?.id, ut = Ge ? f.text.split(new RegExp("(\\$?\\b" + Ge + "\\b)", "g")) : [f.text];
    return /* @__PURE__ */ n.jsxs("div", { className: "ed-thread-entry", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "ed-post-head", children: [
        f.official && f.community !== void 0 ? /* @__PURE__ */ n.jsx(Dr, { index: f.community, name: We[f.community] }) : ae ? xn(f.author) : /* @__PURE__ */ n.jsx(un, { name: f.author }),
        /* @__PURE__ */ n.jsx("b", { children: f.author }),
        ve !== void 0 && !f.official && /* @__PURE__ */ n.jsx(
          "button",
          {
            className: "ed-affiliation",
            "aria-label": "Open " + We[ve],
            onClick: () => cs(ve),
            children: /* @__PURE__ */ n.jsx(Dr, { index: ve, name: We[ve] })
          }
        ),
        (!ae || f.official) && /* @__PURE__ */ n.jsx(To, { "aria-label": "Verified demo author" }),
        /* @__PURE__ */ n.jsxs("small", { children: [
          "@",
          Ja(f),
          " · ",
          f.time
        ] }),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-label": "Copy post text",
            title: "Copy post text",
            onClick: async () => {
              try {
                await navigator.clipboard.writeText(
                  "@" + f.author + ": " + (f.text || "Media attachment")
                ), Ee("Post text copied");
              } catch {
                Ee("Clipboard unavailable");
              }
            },
            children: /* @__PURE__ */ n.jsx(wi, {})
          }
        ),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-label": "Save post",
            "aria-pressed": Te,
            onClick: () => d({ ...S(c, f.author), saved: Ln(c.saved, P) }),
            children: /* @__PURE__ */ n.jsx(Mo, { fill: Te ? "currentColor" : "none" })
          }
        )
      ] }),
      f.replyingTo && /* @__PURE__ */ n.jsxs("small", { children: [
        "Replying to @",
        f.replyingTo.toLowerCase()
      ] }),
      f.audience && f.audience !== "Everyone" && /* @__PURE__ */ n.jsxs("small", { children: [
        "Audience · ",
        f.audience
      ] }),
      f.text && /* @__PURE__ */ n.jsx("div", { className: "ed-copy", children: ut.map((gt, Vt) => Vt % 2 ? /* @__PURE__ */ n.jsxs("b", { children: [
        "$",
        Ge
      ] }, Vt) : gt) }),
      f.shortId && rs(f.shortId),
      f.media && /* @__PURE__ */ n.jsx(od, { media: f.media }),
      f.choices && /* @__PURE__ */ n.jsxs("div", { className: "ed-compose-panel", children: [
        f.choices.map((gt, Vt) => /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-pressed": f.vote === Vt,
            disabled: f.vote !== void 0,
            onClick: () => d({
              ...c,
              mine: c.mine.map(
                (ft) => ft === f ? { ...ft, vote: Vt } : ft
              )
            }),
            children: [
              gt,
              f.vote !== void 0 && (f.vote === Vt ? " · 100%" : " · 0%")
            ]
          },
          Vt
        )),
        /* @__PURE__ */ n.jsx("small", { children: f.vote !== void 0 ? "1 vote" : "0 votes" })
      ] }),
      /* @__PURE__ */ n.jsxs("footer", { className: "ed-post-actions", children: [
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-label": "Comments",
            "aria-haspopup": "dialog",
            onClick: () => Fl(f),
            children: [
              /* @__PURE__ */ n.jsx(Lo, {}),
              j
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-label": "Repost",
            "aria-pressed": Be,
            onClick: () => {
              d({ ...S(c, f.author), reposts: Ln(c.reposts, P) }), Ee(Be ? "Repost removed" : "Reposted to your profile");
            },
            children: [
              /* @__PURE__ */ n.jsx(Co, {}),
              +!!f.repostBy
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-label": "Like",
            "aria-pressed": He,
            onClick: () => d({ ...S(c, f.author), likes: Ln(c.likes, P) }),
            children: [
              /* @__PURE__ */ n.jsx(Hn, { fill: He ? "currentColor" : "none" }),
              f.likes + Number(He)
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs("span", { className: "ed-views", "aria-label": Ye + " views", children: [
          /* @__PURE__ */ n.jsx(wr, {}),
          Ye >= 1e3 ? (Ye / 1e3).toFixed(1) + "K" : Ye
        ] }),
        Ge && /* @__PURE__ */ n.jsxs("button", { className: "ed-primary", onClick: () => ar(f.coin), children: [
          "Buy ",
          Ge
        ] })
      ] })
    ] }, P);
  }
  const so = c.cash + c.units.reduce(
    (f, j, P) => f + j * Qe[P].price / (1 + Qe[P].change / 100),
    0
  ), Lr = An - so, Wr = v === "Feed" && !_, Hl = Wr && Tr && !De, Bi = (f) => c.hiddenBalance ? "••••" : Jt(f), [Uo, Cc] = A.useState("Feed"), [Pi, Nc] = A.useState(0), Ho = r4[Uo][Pi], [On, Tc] = A.useState(2), hr = c.joined.includes(c.overviewGroup) ? c.overviewGroup : c.joined[0], Di = Sp(On, c.createdGroups), qo = Di.findIndex(
    (f) => f.name === We[hr]
  ), Oi = Di[qo]?.values[On], Xn = ec[hr], Ii = Xn ? Xn.rates[On] - Xn.previous[On] : 0, Mc = Hl && /* @__PURE__ */ n.jsx("div", { className: "ed-summary-column", children: /* @__PURE__ */ n.jsxs("section", { className: "ed-overview ed-box", "aria-label": "Your overview", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
      le,
      /* @__PURE__ */ n.jsxs("div", { className: "ed-grow", children: [
        /* @__PURE__ */ n.jsx("b", { children: r }),
        /* @__PURE__ */ n.jsxs("small", { children: [
          "@",
          r.toLowerCase()
        ] })
      ] }),
      /* @__PURE__ */ n.jsx("small", { children: "Demo" })
    ] }),
    /* @__PURE__ */ n.jsxs("section", { className: "ed-stat-section", "aria-label": "Trading", children: [
      /* @__PURE__ */ n.jsx("h3", { children: "Trading" }),
      /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
        /* @__PURE__ */ n.jsx("small", { children: "Portfolio value" }),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-label": c.hiddenBalance ? "Show balance" : "Hide balance",
            onClick: () => d((f) => ({
              ...f,
              hiddenBalance: !f.hiddenBalance
            })),
            children: c.hiddenBalance ? /* @__PURE__ */ n.jsx(ml, {}) : /* @__PURE__ */ n.jsx(wr, {})
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx("strong", { children: Bi(An) }),
      /* @__PURE__ */ n.jsxs("div", { className: "ed-overview-pnl", children: [
        /* @__PURE__ */ n.jsx("small", { children: "24h PnL · est." }),
        /* @__PURE__ */ n.jsx("b", { "data-loss": Lr < 0, children: c.hiddenBalance ? "••••" : (Lr >= 0 ? "+" : "") + Jt(Lr) + " (" + (so ? 100 * Lr / so : 0).toFixed(
          2
        ) + "%)" })
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "ed-metric-list", children: [
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx(ki, {}),
          "Available USDC ",
          /* @__PURE__ */ n.jsx("b", { children: Bi(c.cash) })
        ] }),
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx(Gp, {}),
          "Open positions ",
          /* @__PURE__ */ n.jsx("b", { children: Hr.length })
        ] }),
        Hr.map((f) => /* @__PURE__ */ n.jsxs("button", { onClick: () => ar(f), children: [
          /* @__PURE__ */ n.jsx(mi, { i: f }),
          Qe[f].id,
          /* @__PURE__ */ n.jsx("b", { children: Bi(c.units[f] * Qe[f].price) })
        ] }, f))
      ] })
    ] }),
    /* @__PURE__ */ n.jsxs("section", { className: "ed-stat-section", "aria-label": "Socials", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "ed-row ed-social-heading", children: [
        /* @__PURE__ */ n.jsx("h3", { children: "Socials" }),
        /* @__PURE__ */ n.jsx(
          "div",
          {
            className: "ed-periods",
            role: "group",
            "aria-label": "Social stats channel",
            children: ["Feed", "Shorts"].map((f) => /* @__PURE__ */ n.jsx(
              "button",
              {
                "aria-pressed": f === Uo,
                onClick: () => Cc(f),
                children: f
              },
              f
            ))
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx(
        "div",
        {
          className: "ed-periods ed-social-period",
          role: "group",
          "aria-label": "Social stats period",
          children: Ds.map((f, j) => /* @__PURE__ */ n.jsx(
            "button",
            {
              "aria-pressed": j === Pi,
              onClick: () => Nc(j),
              children: f
            },
            f
          ))
        }
      ),
      /* @__PURE__ */ n.jsx("small", { children: "New followers" }),
      /* @__PURE__ */ n.jsxs("strong", { children: [
        "+",
        Ho.followers.toLocaleString("en-US")
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "ed-metric-list", children: [
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx(wr, {}),
          Uo === "Feed" ? "Post views" : "Video views",
          " ",
          /* @__PURE__ */ n.jsx("b", { children: Ho.views.toLocaleString("en-US") })
        ] }),
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx(Hn, {}),
          "Likes received ",
          /* @__PURE__ */ n.jsx("b", { children: Ho.likes.toLocaleString("en-US") })
        ] }),
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx(Co, {}),
          "Reposts ",
          /* @__PURE__ */ n.jsx("b", { children: Ho.reposts.toLocaleString("en-US") })
        ] })
      ] }),
      /* @__PURE__ */ n.jsxs("small", { children: [
        "Sample activity ·",
        " ",
        ["Last 24 hours", "Last 7 days", "Last 30 days", "All time"][Pi]
      ] })
    ] }),
    /* @__PURE__ */ n.jsxs(
      "section",
      {
        className: "ed-stat-section ed-group-stats",
        "aria-label": "Community stats",
        children: [
          /* @__PURE__ */ n.jsx("h3", { children: "Community stats" }),
          qo < 0 ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
            /* @__PURE__ */ n.jsx("small", { children: "Join a community to see its PnL and rank." }),
            /* @__PURE__ */ n.jsxs(
              "button",
              {
                className: "ed-group-jump",
                onClick: () => {
                  cs(-1), Bo(!0);
                },
                children: [
                  "Explore communities ",
                  /* @__PURE__ */ n.jsx(Xu, {})
                ]
              }
            )
          ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
            /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
              /* @__PURE__ */ n.jsx(Dr, { index: hr, name: We[hr] }),
              c.joined.length > 1 ? /* @__PURE__ */ n.jsx(
                "select",
                {
                  "aria-label": "Select community for stats",
                  value: hr,
                  onChange: (f) => d({ ...c, overviewGroup: Number(f.target.value) }),
                  children: c.joined.map((f) => /* @__PURE__ */ n.jsx("option", { value: f, children: We[f] }, f))
                }
              ) : /* @__PURE__ */ n.jsx("b", { className: "ed-grow", children: We[hr] }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  "aria-label": "Open " + We[hr],
                  title: "Open community",
                  onClick: () => cs(hr),
                  children: /* @__PURE__ */ n.jsx(Xu, {})
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx(
              "div",
              {
                className: "ed-periods",
                role: "group",
                "aria-label": "Community stats period",
                children: Ds.map((f, j) => /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    "aria-pressed": On === j,
                    onClick: () => Tc(j),
                    children: f
                  },
                  f
                ))
              }
            ),
            Xn && /* @__PURE__ */ n.jsx(
              o4,
              {
                assets: Xn.assets,
                profit: Oi,
                period: On,
                group: hr
              }
            ),
            /* @__PURE__ */ n.jsxs("div", { className: "ed-overview-pnl", children: [
              /* @__PURE__ */ n.jsx("small", { children: "Demo PnL" }),
              /* @__PURE__ */ n.jsx("b", { "data-loss": Oi < 0, children: wl.format(Oi) })
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "ed-metric-list", children: [
              /* @__PURE__ */ n.jsxs("div", { children: [
                /* @__PURE__ */ n.jsx(hm, {}),
                "Group rank",
                /* @__PURE__ */ n.jsxs("b", { children: [
                  "#",
                  qo + 1,
                  " of ",
                  Di.length
                ] })
              ] }),
              /* @__PURE__ */ n.jsxs("div", { children: [
                /* @__PURE__ */ n.jsx(py, {}),
                "Win rate",
                /* @__PURE__ */ n.jsx("b", { children: Xn ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  Xn.rates[On],
                  "%",
                  " ",
                  /* @__PURE__ */ n.jsxs(
                    "span",
                    {
                      className: "ed-rate-delta",
                      "data-down": Ii < 0,
                      title: On === 3 ? "Compared with 30 days ago" : "Compared with the previous period",
                      children: [
                        Ii < 0 ? "↓" : "↑",
                        " ",
                        Math.abs(Ii),
                        " pp"
                      ]
                    }
                  )
                ] }) : "—" })
              ] }),
              /* @__PURE__ */ n.jsxs("div", { title: "Your PnL rank among community members", children: [
                /* @__PURE__ */ n.jsx(fc, {}),
                "Your rank",
                /* @__PURE__ */ n.jsx("b", { children: Xn ? "#" + Xn.rank[On] + " of " + Xn.size : "—" })
              ] })
            ] })
          ] })
        ]
      }
    )
  ] }) }), ql = A.useRef(null);
  A.useEffect(() => {
    const f = ze.current, j = ql.current;
    if (!f || !j || (j.scrollTop = 0, !Wr || De)) return;
    const P = () => {
      j.clientWidth && (j.scrollTop = f.scrollTop);
    }, ae = new ResizeObserver(P);
    return ae.observe(j), j.firstElementChild && ae.observe(j.firstElementChild), f.addEventListener("scroll", P, { passive: !0 }), () => {
      ae.disconnect(), f.removeEventListener("scroll", P);
    };
  }, [Wr, De, y]);
  const $l = Wr && /* @__PURE__ */ n.jsx("div", { className: "ed-feed-tabs", role: "group", "aria-label": "Feed view", children: Kw.map((f) => /* @__PURE__ */ n.jsx(
    "button",
    {
      "aria-pressed": y === f,
      onClick: () => {
        x(f), Vs(-1), ze.current?.scrollTo(0, 0);
      },
      children: f
    },
    f
  )) }), Wl = Bs.filter((f) => te < 0 || xd(f.coin) === te).sort((f, j) => j.likes - f.likes).slice(0, 3), [Fi, oo] = A.useState(2), [Ui, Vl] = A.useState(!1);
  function Hi(f) {
    const j = c.following.includes(f), P = (j ? "Unfollow " : "Follow ") + f;
    return /* @__PURE__ */ n.jsx(
      "button",
      {
        className: "ed-primary ed-follow",
        "aria-pressed": j,
        "aria-label": P,
        title: P,
        onClick: () => d((ae) => ({ ...S(ae, f), following: Ln(ae.following, f) })),
        children: j ? "Following" : "Follow"
      }
    );
  }
  function $o(f) {
    const j = f ? "Top traders" : "Top communities", P = f ? Fi : bt, ae = (f ? jp : bc).filter(
      ({ name: ve }) => !f || !Ui || c.following.includes(ve)
    ).sort((ve, Te) => Te.values[P] - ve.values[P]);
    return /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack ed-ranking", "aria-label": j, children: [
      /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
        /* @__PURE__ */ n.jsx("b", { children: j }),
        /* @__PURE__ */ n.jsx("small", { children: "Demo PnL" })
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "ed-periods", role: "group", "aria-label": j + " period", children: [
        Ds.map((ve, Te) => /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-pressed": Te === P,
            onClick: () => f ? oo(Te) : is(Te),
            children: ve
          },
          ve
        )),
        f && /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-pressed": Ui,
            onClick: () => Vl(!Ui),
            children: "Following"
          }
        )
      ] }),
      ae.map(({ name: ve, values: Te }, He) => {
        const Be = We.indexOf(ve);
        return /* @__PURE__ */ n.jsxs("div", { className: "ed-rank-row", children: [
          /* @__PURE__ */ n.jsx("small", { children: He + 1 }),
          f ? /* @__PURE__ */ n.jsx(un, { name: ve }) : /* @__PURE__ */ n.jsx(Dr, { index: Be, name: We[Be] }),
          f ? /* @__PURE__ */ n.jsx("b", { children: ve }) : /* @__PURE__ */ n.jsx(
            "button",
            {
              className: "ed-group-name",
              onClick: () => cs(Be),
              children: ve
            }
          ),
          /* @__PURE__ */ n.jsx("span", { "data-loss": Te[P] < 0, children: wl.format(Te[P]) }),
          f && Hi(ve)
        ] }, ve);
      }),
      !ae.length && /* @__PURE__ */ n.jsx("small", { children: "Follow a trader to see their PnL here." })
    ] });
  }
  const Wo = v === "Feed" && /* @__PURE__ */ n.jsxs("div", { className: "ed-discovery ed-stack", children: [
    /* @__PURE__ */ n.jsxs(
      "section",
      {
        className: "ed-suggestions ed-box ed-stack",
        "aria-label": "Who to follow",
        children: [
          /* @__PURE__ */ n.jsx("b", { children: "Who to follow" }),
          e4.filter((f) => f !== r).map((f) => /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
            /* @__PURE__ */ n.jsx(un, { name: f }),
            /* @__PURE__ */ n.jsxs("div", { className: "ed-grow", children: [
              /* @__PURE__ */ n.jsx("b", { children: f }),
              /* @__PURE__ */ n.jsxs("small", { children: [
                "@",
                f.toLowerCase()
              ] })
            ] }),
            Hi(f)
          ] }, f))
        ]
      }
    ),
    /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack ed-discussions", children: [
      /* @__PURE__ */ n.jsx("b", { children: "Trending discussions" }),
      Wl.map((f) => /* @__PURE__ */ n.jsxs(
        "button",
        {
          onClick: () => {
            x("For You"), requestAnimationFrame(
              () => document.getElementById("post" + fr.indexOf(f))?.scrollIntoView({ block: "center" })
            );
          },
          children: [
            /* @__PURE__ */ n.jsx("span", { children: f.text.split(/[.?]/)[0] }),
            /* @__PURE__ */ n.jsxs("small", { children: [
              f.author,
              " ·",
              " ",
              f.likes + Number(c.likes.includes(f.author + "-" + f.text)),
              " ",
              "likes"
            ] })
          ]
        },
        f.author
      )),
      !Wl.length && /* @__PURE__ */ n.jsx("small", { children: "No discussions on this network yet." })
    ] }),
    $o(!0),
    y !== "Communities" && $o(!1)
  ] }), qi = /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-balance ed-stack", children: [
    /* @__PURE__ */ n.jsx("small", { children: "Portfolio value" }),
    /* @__PURE__ */ n.jsx("strong", { children: c.hiddenBalance ? "••••••" : Jt(An) }),
    /* @__PURE__ */ n.jsxs("span", { children: [
      c.hiddenBalance ? "••••" : Jt(c.cash),
      " USDC available"
    ] })
  ] }), _r = ke.filter(
    (f) => ct(Qe[f].name + Qe[f].id)
  ), Vo = /* @__PURE__ */ n.jsxs(
    "select",
    {
      "aria-label": "Network",
      value: te,
      onChange: (f) => {
        Z(+f.target.value), rt("Explore");
      },
      children: [
        /* @__PURE__ */ n.jsx("option", { value: "-1", children: "All networks" }),
        df.map((f, j) => /* @__PURE__ */ n.jsx("option", { value: j, children: f.name }, j))
      ]
    }
  );
  function Lc(f, j, P) {
    const ae = f.trim().toLowerCase().replace(/^[@$]/, "");
    return We.map((ve, Te) => {
      const He = fr.filter((ft) => ft.community === Te), Be = [
        ...new Set(He.map((ft) => ft.coin).filter((ft) => ft >= 0))
      ], Ye = Be.filter((ft) => c.stars.includes(ft)), Ge = [
        ve,
        ve.replaceAll(" ", ""),
        rn[Te].topic,
        rn[Te].lookingFor,
        ...rn[Te].leaders?.tokens.map(([ft]) => ft) ?? [],
        ...rn[Te].leaders?.members.map(([ft]) => ft) ?? [],
        ...Be.flatMap((ft) => [Qe[ft].name, Qe[ft].id])
      ].join(" ").toLowerCase(), ut = c.joined.includes(Te), gt = D2.find((ft) => ft.name === ve)?.values, Vt = {
        pnl: gt?.[P] ?? 0,
        win: ec[Te]?.rates[P],
        members: ec[Te]?.size ?? Number(ut),
        followers: rn[Te].followers + Number(ut)
      };
      return {
        i: Te,
        name: ve,
        keywords: Ge,
        favorites: Ye,
        count: He.length,
        joined: ut,
        metrics: Vt,
        profits: gt
      };
    }).filter(
      (ve) => ve.keywords.includes(ae) && (!j || Object.keys(Wt).every(
        (Te) => !Wt[Te] || (ve.metrics[Te] ?? -1 / 0) >= Number(Wt[Te])
      ))
    ).sort(
      (ve, Te) => Number(Te.name.toLowerCase().startsWith(ae)) - Number(ve.name.toLowerCase().startsWith(ae)) || Number(ve.joined) - Number(Te.joined) || Te.favorites.length - ve.favorites.length || Te.count - ve.count
    );
  }
  function Zl(f, j = !1) {
    return Lc(f, j, 2).map(
      ({ i: P, name: ae, joined: ve, count: Te, favorites: He, metrics: Be, profits: Ye }) => {
        const Ge = j ? zl[P] ?? 2 : 2, { members: ut, followers: gt } = Be, Vt = Ye?.[Ge] ?? 0, ft = ec[P]?.rates[Ge], { leaders: Me, minimums: it } = rn[P];
        return /* @__PURE__ */ n.jsxs("div", { className: "ed-directory-row", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "ed-group-info", children: [
            /* @__PURE__ */ n.jsxs(
              "button",
              {
                className: "ed-group-open",
                onClick: () => cs(P),
                "aria-label": "Open " + ae,
                children: [
                  /* @__PURE__ */ n.jsx(Dr, { index: P, name: We[P] }),
                  /* @__PURE__ */ n.jsx("b", { children: ae })
                ]
              }
            ),
            /* @__PURE__ */ n.jsx("small", { children: rn[P].topic }),
            He.length > 0 && /* @__PURE__ */ n.jsxs("small", { children: [
              He.map((Ot) => "$" + Qe[Ot].id).join(", "),
              " ",
              "in Favorites"
            ] })
          ] }),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              className: "ed-primary ed-follow",
              "aria-pressed": ve,
              "aria-label": (ve ? "Leave " : "Join ") + ae,
              onClick: () => d((Ot) => ({ ...Ot, joined: Ln(Ot.joined, P) })),
              children: ve ? "Joined" : "Join"
            }
          ),
          j && /* @__PURE__ */ n.jsx(
            "div",
            {
              className: "ed-periods ed-directory-period",
              role: "group",
              "aria-label": ae + " period",
              children: Ds.map((Ot, io) => /* @__PURE__ */ n.jsx(
                "button",
                {
                  "aria-pressed": Ge === io,
                  onClick: () => Po((lo) => ({ ...lo, [P]: io })),
                  children: Ot
                },
                Ot
              ))
            }
          ),
          /* @__PURE__ */ n.jsxs("div", { className: "ed-community-numbers", children: [
            /* @__PURE__ */ n.jsxs("span", { children: [
              Ds[Ge],
              " PnL",
              /* @__PURE__ */ n.jsx("b", { "data-profit": Math.sign(Vt), children: wl.format(Vt) })
            ] }),
            /* @__PURE__ */ n.jsxs("span", { children: [
              "Win rate",
              /* @__PURE__ */ n.jsx("b", { children: ft === void 0 ? "—" : ft + "%" })
            ] }),
            /* @__PURE__ */ n.jsxs("span", { children: [
              "Members",
              /* @__PURE__ */ n.jsx("b", { children: ut.toLocaleString("en-US") })
            ] }),
            /* @__PURE__ */ n.jsxs("span", { children: [
              "Followers",
              /* @__PURE__ */ n.jsx("b", { children: gt.toLocaleString("en-US") })
            ] }),
            /* @__PURE__ */ n.jsxs("span", { children: [
              "Posts",
              /* @__PURE__ */ n.jsx("b", { children: Te })
            ] })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "ed-leaders", children: [
            /* @__PURE__ */ n.jsx(bp, { rows: Me?.tokens, period: Ge }),
            /* @__PURE__ */ n.jsx(bp, { rows: Me?.members, period: Ge, members: !0 })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "ed-recruit", children: [
            /* @__PURE__ */ n.jsx("b", { children: "Looking for" }),
            " ",
            rn[P].lookingFor,
            /* @__PURE__ */ n.jsx("div", { className: "ed-minimums", children: kd.map(([Ot, io]) => {
              const lo = it?.[Ot];
              return lo === void 0 ? null : /* @__PURE__ */ n.jsxs("span", { children: [
                io.split(" (")[0],
                " ≥ ",
                Ot === "pnl" ? "$" : "",
                lo.toLocaleString("en-US"),
                Ot === "win" ? "%" : ""
              ] }, Ot);
            }) })
          ] })
        ] }, ae);
      }
    );
  }
  const Zo = _ ? Zl(_) : [], $i = $s ? Zl(Ni, !0) : [], ys = Ft.filter((f) => ct(f.author + " " + f.text));
  return /* @__PURE__ */ n.jsxs("div", { className: "ed", "data-right": c.right, "data-phone": De, children: [
    /* @__PURE__ */ n.jsxs("div", { className: "ed-head", "data-collapsed": De && $t, children: [
      /* @__PURE__ */ n.jsx("div", { className: "ed-brand", children: /* @__PURE__ */ n.jsxs(
        "button",
        {
          ref: xt,
          className: "ed-logo",
          "aria-label": "Eukleia – Explore",
          onClick: () => rt("Explore"),
          children: [
            /* @__PURE__ */ n.jsxs("svg", { viewBox: "147 164 702 702", "aria-hidden": "true", fill: "#faf9ff", children: [
              /* @__PURE__ */ n.jsx("path", { d: "M197 662C135 570 144 421 214 328C264 261 337 228 399 237C435 241 446 269 417 292C348 350 344 417 360 509C368 555 400 608 380 646C353 701 248 706 197 662Z" }),
              /* @__PURE__ */ n.jsx("path", { d: "M539 165C639 154 794 247 831 379C853 457 833 523 805 557C787 579 756 575 751 544C734 442 658 396 551 373C491 360 461 350 453 313C441 254 486 187 539 165Z" }),
              /* @__PURE__ */ n.jsx("path", { d: "M799 710C748 813 610 881 488 861C417 849 354 804 330 749C314 715 335 692 365 703C454 736 526 705 612 613C654 567 684 547 726 566C774 587 808 650 799 710Z" })
            ] }),
            /* @__PURE__ */ n.jsx("span", { className: "ed-wordmark", children: "Eukleia" })
          ]
        }
      ) }),
      !De && /* @__PURE__ */ n.jsxs("nav", { className: "ed-topnav", "aria-label": "App sections", children: [
        Object.entries(vd).filter(([f]) => f !== "Profile").map(([f, j]) => /* @__PURE__ */ n.jsxs(
          "button",
          {
            title: f,
            "aria-label": f,
            "aria-pressed": v === f && !_,
            onClick: () => rt(f),
            children: [
              /* @__PURE__ */ n.jsx(j, {}),
              /* @__PURE__ */ n.jsx("span", { children: f })
            ]
          },
          f
        )),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            className: "ed-mobile",
            "aria-label": "Social",
            title: "Social",
            onClick: () => rt("Social"),
            children: /* @__PURE__ */ n.jsx(_o, {})
          }
        )
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "ed-input ed-grow", children: [
        /* @__PURE__ */ n.jsx(ns, { size: 17 }),
        /* @__PURE__ */ n.jsx(
          "input",
          {
            ref: st,
            type: "search",
            placeholder: De ? "Search anything…" : "Search tokens, CA or communities",
            "aria-label": "Search",
            value: _,
            onChange: (f) => {
              J(f.target.value), Et(!1), ze.current?.scrollTo(0, 0);
            }
          }
        )
      ] }),
      !De && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
        /* @__PURE__ */ n.jsx(
          jx,
          {
            query: _,
            network: ["solana", "ethereum", "hyperevm", "bsc", "tron"][te] || ""
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "label",
          {
            className: "ed-network",
            title: te < 0 ? "All networks" : Qe[te].name,
            children: [
              te < 0 ? /* @__PURE__ */ n.jsx(vc, {}) : /* @__PURE__ */ n.jsx(mi, { i: te }),
              Vo
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            className: "ed-primary",
            "aria-label": "Deposit",
            onClick: () => Ze.current?.showModal(),
            children: [
              /* @__PURE__ */ n.jsx(yi, { size: 16 }),
              /* @__PURE__ */ n.jsx("span", { children: "Deposit" })
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            className: "ed-alerts",
            "aria-label": "Notifications",
            onClick: () => rt("Notifications"),
            children: [
              /* @__PURE__ */ n.jsx(f1, {}),
              c.seenActivity < c.history.length && /* @__PURE__ */ n.jsx("i", { "aria-label": "Unread notifications" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ n.jsxs(
        "button",
        {
          className: "ed-account",
          "aria-label": "Profile",
          onClick: () => rt("Profile"),
          children: [
            /* @__PURE__ */ n.jsx(un, { name: r }),
            De && c.seenActivity < c.history.length && /* @__PURE__ */ n.jsx("i", { "aria-label": "Unread notifications" })
          ]
        }
      )
    ] }),
    De && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      $l,
      /* @__PURE__ */ n.jsx("div", { className: "ed-mobile-value", "data-collapsed": $t, children: /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              tabIndex: $t ? -1 : 0,
              onClick: () => d({ ...c, hiddenBalance: !c.hiddenBalance }),
              "aria-label": c.hiddenBalance ? "Show balance" : "Hide balance",
              children: [
                "Demo balance ",
                c.hiddenBalance ? /* @__PURE__ */ n.jsx(ml, {}) : /* @__PURE__ */ n.jsx(wr, {})
              ]
            }
          ),
          /* @__PURE__ */ n.jsx("strong", { children: c.hiddenBalance ? "••••••" : Jt(An) }),
          !c.hiddenBalance && /* @__PURE__ */ n.jsxs(
            "small",
            {
              style: { color: Lr >= 0 ? "#52e2b1" : "#ff798f" },
              title: "Estimated 24h change for current holdings",
              children: [
                Lr >= 0 ? "+" : "",
                Jt(Lr),
                " (",
                so ? (100 * Lr / so).toFixed(2) : "0.00",
                "%) · 24h est."
              ]
            }
          )
        ] }),
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            tabIndex: $t ? -1 : 0,
            className: "ed-fund",
            onClick: () => Ze.current?.showModal(),
            children: [
              /* @__PURE__ */ n.jsx(yi, {}),
              " Deposit"
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ n.jsxs("nav", { className: "ed-market-nav", "aria-label": "Market shortcuts", children: [
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-pressed": !_ && v === "Watchlist",
            onClick: () => rt("Watchlist"),
            children: [
              /* @__PURE__ */ n.jsx(Md, {}),
              " Favorites"
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-pressed": !_ && v === "Explore",
            onClick: () => rt("Explore"),
            children: [
              /* @__PURE__ */ n.jsx(C0, {}),
              " Trending"
            ]
          }
        ),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-label": "Open search",
            "aria-pressed": !!_,
            onClick: () => {
              ji.flushSync(() => Et(!1)), ze.current?.scrollTo(0, 0), st.current?.focus({ preventScroll: !0 });
            },
            children: /* @__PURE__ */ n.jsx(ns, {})
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx(
        "dialog",
        {
          className: "ed-account-menu",
          ref: Je,
          "aria-label": "Account",
          onClick: (f) => {
            f.target === f.currentTarget && Je.current?.close();
          },
          children: /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
            /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
              le,
              /* @__PURE__ */ n.jsx("b", { children: Ve ? "Settings" : r }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  "aria-label": "Close account",
                  onClick: () => Je.current?.close(),
                  children: /* @__PURE__ */ n.jsx(_t, {})
                }
              )
            ] }),
            Ve ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
              /* @__PURE__ */ n.jsxs(
                "button",
                {
                  onClick: () => d({ ...c, hiddenBalance: !c.hiddenBalance }),
                  children: [
                    c.hiddenBalance ? /* @__PURE__ */ n.jsx(ml, {}) : /* @__PURE__ */ n.jsx(wr, {}),
                    c.hiddenBalance ? "Show balance" : "Hide balance"
                  ]
                }
              ),
              /* @__PURE__ */ n.jsxs(
                "button",
                {
                  onClick: () => {
                    Je.current?.close(), tn(!0);
                  },
                  children: [
                    /* @__PURE__ */ n.jsx(oc, {}),
                    "Trade presets"
                  ]
                }
              ),
              /* @__PURE__ */ n.jsx("button", { onClick: () => at(!1), children: "Back" })
            ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
              /* @__PURE__ */ n.jsxs("button", { onClick: () => rt("Profile"), children: [
                /* @__PURE__ */ n.jsx(fc, {}),
                "My Profile"
              ] }),
              /* @__PURE__ */ n.jsxs("button", { onClick: () => rt("Notifications"), children: [
                /* @__PURE__ */ n.jsx(f1, {}),
                "Notifications",
                " ",
                c.seenActivity < c.history.length ? "•" : ""
              ] }),
              /* @__PURE__ */ n.jsxs("button", { onClick: () => rt("Portfolio"), children: [
                /* @__PURE__ */ n.jsx(ki, {}),
                "Portfolio"
              ] }),
              /* @__PURE__ */ n.jsxs("button", { onClick: () => at(!0), children: [
                /* @__PURE__ */ n.jsx(Td, {}),
                "Settings"
              ] }),
              /* @__PURE__ */ n.jsxs("button", { onClick: a, children: [
                /* @__PURE__ */ n.jsx(x1, {}),
                "Sign out"
              ] })
            ] })
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ n.jsxs(
      "div",
      {
        className: "ed-body",
        "data-edge-only": Tr,
        "data-shorts": Pn,
        "data-drawer": Pt,
        "data-overview": Hl,
        "data-feed": Wr,
        "data-explore": v === "Explore" && !_,
        style: {
          "--panel-w": c.panelWidth ? c.panelWidth + "px" : void 0
        },
        children: [
          De && /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "ed-nav",
              id: "desk-navigation",
              ref: wt,
              role: "navigation",
              "aria-label": "App sections",
              "data-open": Xe,
              children: [
                Object.entries(vd).filter(
                  ([f]) => !De || !wd.some((j) => j === f)
                ).map(([f, j]) => /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    title: f,
                    "aria-label": f,
                    "aria-pressed": v === f,
                    onClick: () => rt(f),
                    children: [
                      /* @__PURE__ */ n.jsx(j, {}),
                      /* @__PURE__ */ n.jsx("span", { children: f })
                    ]
                  },
                  f
                )),
                /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    className: "ed-mobile",
                    "aria-label": "Social",
                    "aria-pressed": v === "Social",
                    onClick: () => rt("Social"),
                    children: [
                      /* @__PURE__ */ n.jsx(_o, {}),
                      /* @__PURE__ */ n.jsx("span", { children: "Social" })
                    ]
                  }
                ),
                /* @__PURE__ */ n.jsxs("button", { title: "Sign out", "aria-label": "Sign out", onClick: a, children: [
                  /* @__PURE__ */ n.jsx(x1, {}),
                  /* @__PURE__ */ n.jsx("span", { children: "Sign out" })
                ] })
              ]
            }
          ),
          Pt && !Tr && /* @__PURE__ */ n.jsx("button", { className: "ed-panel-shade", "aria-label": "Close panel", onClick: () => Gs(!1) }),
          /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "ed-side",
              ref: kn,
              "data-moving": Dt !== null,
              "data-drag-side": Dt?.index === -1,
              "data-snapped": Dt?.index === -1 && Dt.right !== c.right,
              style: Dt?.index === -1 ? { transform: "translateX(" + Dt.dx + "px)" } : void 0,
              onPointerMove: (f) => {
                if (Tr) return;
                const j = f.currentTarget, P = j.getBoundingClientRect(), ae = P.bottom - f.clientY < 54 && Math.abs(f.clientX - P.left - P.width / 2) < 94;
                ae !== j.hasAttribute("data-near-add") && j.toggleAttribute("data-near-add", ae);
              },
              onPointerLeave: (f) => f.currentTarget.removeAttribute("data-near-add"),
              children: [
                /* @__PURE__ */ n.jsxs("div", { className: "ed-workspace", ref: ds, hidden: Tr, children: [
                  Dt && Dt.index >= 0 && /* @__PURE__ */ n.jsx(
                    "div",
                    {
                      className: "ed-drop-preview",
                      style: { top: Dt.destination, height: Dt.height }
                    }
                  ),
                  c.panels.map((f, j) => /* @__PURE__ */ n.jsxs("div", { className: "ed-block", children: [
                    sn(f, j),
                    j < c.panels.length - 1 && /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        className: "ed-divider",
                        "aria-label": "Resize below " + f,
                        title: "Drag to resize · Double-click to reset",
                        onDoubleClick: () => d({ ...c, splits: [] }),
                        onPointerDown: (P) => {
                          fs.current = {
                            start: P.clientY,
                            sizes: ps()
                          }, P.currentTarget.setPointerCapture(P.pointerId), m(!0);
                        },
                        onPointerMove: (P) => {
                          P.currentTarget.hasPointerCapture(P.pointerId) && hs(
                            j,
                            P.clientY - fs.current.start,
                            fs.current.sizes
                          );
                        },
                        onLostPointerCapture: () => m(!1),
                        onKeyDown: (P) => {
                          ["ArrowUp", "ArrowDown"].includes(P.key) && (P.preventDefault(), hs(
                            j,
                            P.key === "ArrowUp" ? -12 : 12,
                            ps()
                          ));
                        }
                      }
                    )
                  ] }, f))
                ] }),
                Tr ? /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    className: "ed-open-panel",
                    onClick: () => c.panels.length ? Gs(!0) : Xs(["Posts"]),
                    children: [
                      Pn && (c.right ? /* @__PURE__ */ n.jsx(h1, {}) : /* @__PURE__ */ n.jsx(p1, {})),
                      /* @__PURE__ */ n.jsx("span", { children: "Open panel" })
                    ]
                  }
                ) : c.panels.length < vp && /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: "ed-add",
                    "data-open": Gn,
                    onMouseLeave: () => Ks(!1),
                    onKeyDown: (f) => {
                      f.key === "Escape" && Ks(!1);
                    },
                    onBlur: (f) => {
                      f.currentTarget.contains(f.relatedTarget) || Ks(!1);
                    },
                    children: [
                      Gn ? Jw.filter((f) => !c.panels.includes(f)).map((f) => {
                        const j = dc[f];
                        return /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            title: f,
                            "aria-label": "Add " + f,
                            onClick: () => Xs([...c.panels, f]),
                            children: /* @__PURE__ */ n.jsx(j, {})
                          },
                          f
                        );
                      }) : null,
                      /* @__PURE__ */ n.jsx(
                        "button",
                        {
                          "aria-expanded": Gn,
                          "aria-label": Gn ? "Close block picker" : "Add block",
                          onClick: () => Ks(!Gn),
                          children: Gn ? /* @__PURE__ */ n.jsx(_t, {}) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                            /* @__PURE__ */ n.jsx(yi, {}),
                            "Add block"
                          ] })
                        }
                      )
                    ]
                  }
                ),
                !Tr && !Pt && Ec
              ]
            }
          ),
          Mc,
          /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "ed-center ed-stack",
              "data-feed": Wr,
              tabIndex: -1,
              ref: ze,
              onScroll: (f) => {
                if (!De) return;
                const j = f.currentTarget;
                j.scrollTop < 12 ? Et(!1) : j.scrollTop > 90 && j.scrollHeight - j.clientHeight > 200 && document.activeElement !== st.current && Et(!0);
              },
              children: [
                (U || v === "Shorts" && !_) && M && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  /* @__PURE__ */ n.jsx("input", { hidden: !0, ref: re, type: "file", accept: "video/*", multiple: !0, onChange: (f) => {
                    f.target.files && de(f.target.files), f.target.value = "";
                  } }),
                  /* @__PURE__ */ n.jsx(
                    Hy,
                    {
                      sidebarOpen: Pn && !Pt && !Tr,
                      docked: U,
                      dock: () => {
                        H(!0), rt(ue.current);
                      },
                      restore: () => rt("Shorts"),
                      closeDock: () => H(!1),
                      language: c.shortsLanguage,
                      changeLanguage: (f) => d((j) => ({ ...j, shortsLanguage: f })),
                      openFiles: () => re.current?.click(),
                      recipients: L.map((f) => {
                        const j = gl.find((P) => P.author === f)?.portrait;
                        return { name: f, handle: Ja({ author: f }), avatar: j ? /* @__PURE__ */ n.jsx("img", { className: "ed-avatar", src: j, alt: "" }) : /* @__PURE__ */ n.jsx(un, { name: f }) };
                      }),
                      sendShort: (f, j, P) => {
                        Y(f[0]), d((ae) => ({
                          ...S(ae, ...f),
                          messages: [...ae.messages, ...f.map((ve) => ({ recipient: ve, shortId: B, text: j, media: P }))],
                          shortShares: { ...ae.shortShares, [B]: (ae.shortShares[B] ?? 0) + f.length }
                        })), Ee(c.shortsLanguage === "ru" ? "Добавлено в локальные демочаты" : "Added to local demo chats");
                      },
                      shareToFeed: () => {
                        z(M), H(!1), x("For You"), Z(-1), rt("Feed"), requestAnimationFrame(() => ze.current?.querySelector("textarea")?.focus());
                      },
                      myAvatar: /* @__PURE__ */ n.jsx(un, { name: r }),
                      items: se,
                      index: R,
                      select: W,
                      tell: Ee,
                      avatar: K && /* @__PURE__ */ n.jsx(un, { name: K }),
                      following: !!K && c.following.includes(K),
                      follow: () => K && d((f) => ({ ...S(f, K), following: Ln(f.following, K) })),
                      liked: c.likes.includes(B),
                      like: () => d((f) => ({ ...S(f, M.file ? void 0 : K), likes: Ln(f.likes, B) })),
                      saved: c.saved.includes(B),
                      save: () => d((f) => ({ ...S(f, M.file ? void 0 : K), saved: Ln(f.saved, B) })),
                      replies: Fr(B).map((f) => ({
                        ...f,
                        id: en(f),
                        liked: c.likes.includes(en(f))
                      })),
                      likeComment: (f) => d((j) => ({ ...j, likes: Ln(j.likes, f) })),
                      reply: (f, j) => {
                        const P = Date.now(), ae = {
                          id: crypto.randomUUID(),
                          text: f,
                          author: r,
                          thread: B,
                          parent: j ?? B,
                          publishAt: P,
                          time: "Demo",
                          coin: -1,
                          likes: 0
                        };
                        d((ve) => ({ ...S(ve, Fr(B).find((Te) => en(Te) === j)?.author ?? K), mine: [ae, ...ve.mine] })), zn(P);
                      },
                      reposted: c.reposts.includes(B),
                      repost: () => {
                        d((f) => ({ ...S(f, M.file ? void 0 : K), reposts: Ln(f.reposts, B) })), Ee(c.reposts.includes(B) ? "Repost removed" : "Reposted to your profile");
                      },
                      shares: c.shortShares[B] ?? 0,
                      shared: () => d((f) => ({ ...f, shortShares: { ...f.shortShares, [B]: (f.shortShares[B] ?? 0) + 1 } }))
                    }
                  )
                ] }),
                !_ && (v === "Shorts" && M || v === "Explore") ? null : Wr ? De && te >= 0 ? /* @__PURE__ */ n.jsx("div", { className: "ed-row", children: Vo }) : null : /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                  /* @__PURE__ */ n.jsx("h2", { children: _ ? "Search" : De && v === "Watchlist" ? "Favorites" : v }),
                  De && (v === "Explore" || v === "Trade" || te >= 0) && Vo
                ] }),
                _ ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  _r.length > 0 && /* @__PURE__ */ n.jsx("section", { className: "ed-box", children: Ur(_r) }),
                  Zo.length > 0 && /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-directory", children: [
                    /* @__PURE__ */ n.jsx("b", { children: "Communities" }),
                    Zo
                  ] }),
                  !_r.length && !Zo.length && !ys.length && /* @__PURE__ */ n.jsx("p", { children: "No results found." }),
                  ys.map(ro)
                ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  v === "Feed" && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                    !De && $l,
                    y === "Communities" && /* @__PURE__ */ n.jsxs(
                      "div",
                      {
                        className: "ed-community-modes",
                        role: "group",
                        "aria-label": "Community view",
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              "aria-pressed": !ls,
                              onClick: () => Bo(!1),
                              children: "Posts"
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              "aria-pressed": ls,
                              onClick: () => Bo(!0),
                              children: "Discover"
                            }
                          )
                        ]
                      }
                    ),
                    $s ? /* @__PURE__ */ n.jsxs("section", { className: "ed-directory ed-stack", children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "ed-directory-search", children: [
                        " ",
                        /* @__PURE__ */ n.jsxs("label", { className: "ed-input", children: [
                          /* @__PURE__ */ n.jsx(ns, {}),
                          /* @__PURE__ */ n.jsx(
                            "input",
                            {
                              className: "ed-grow",
                              type: "search",
                              value: Ni,
                              "aria-label": "Search communities",
                              placeholder: "Search by community, topic, token or member",
                              onChange: (f) => qs(f.target.value)
                            }
                          )
                        ] }),
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            "aria-label": "Community filters",
                            "aria-expanded": wn,
                            onClick: () => jc(!wn),
                            children: [
                              /* @__PURE__ */ n.jsx(oc, {}),
                              Pl || null
                            ]
                          }
                        )
                      ] }),
                      wn && /* @__PURE__ */ n.jsxs("div", { className: "ed-entry-fields ed-limits", children: [
                        Object.keys(
                          kp
                        ).map((f) => /* @__PURE__ */ n.jsxs("label", { children: [
                          kp[f],
                          /* @__PURE__ */ n.jsx(
                            "input",
                            {
                              type: "number",
                              placeholder: "Any",
                              min: f === "pnl" ? void 0 : 0,
                              max: f === "win" ? 100 : void 0,
                              value: Wt[f] ?? "",
                              onChange: (j) => Bl({
                                ...Wt,
                                [f]: j.target.value
                              })
                            }
                          )
                        ] }, f)),
                        /* @__PURE__ */ n.jsx("button", { onClick: () => Bl({}), children: "Reset filters" })
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "ed-row ed-directory-heading", children: [
                        /* @__PURE__ */ n.jsx("h3", { children: Ni.trim() || Pl > 0 ? "Search results" : "Suggested communities" }),
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            "aria-label": "Create community",
                            onClick: () => {
                              zo(""), Zn.current?.showModal();
                            },
                            children: [
                              /* @__PURE__ */ n.jsx(yi, {}),
                              "Create"
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ n.jsx("small", { children: "Demo stats · Ranked by PnL" }),
                      $i.length ? $i : /* @__PURE__ */ n.jsx("p", { children: "No matching communities." })
                    ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                      y === "Communities" && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                        $o(!1),
                        mt >= 0 && /* @__PURE__ */ n.jsxs("div", { className: "ed-row ed-group-select", children: [
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              "aria-label": "Back to community posts",
                              onClick: () => Vs(-1),
                              children: /* @__PURE__ */ n.jsx(_t, {})
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            Dr,
                            {
                              index: mt,
                              name: We[mt]
                            }
                          ),
                          /* @__PURE__ */ n.jsx("b", { className: "ed-grow", children: We[mt] }),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              "aria-pressed": c.joined.includes(
                                mt
                              ),
                              onClick: () => d({
                                ...c,
                                joined: Ln(c.joined, mt)
                              }),
                              children: c.joined.includes(mt) ? "Joined" : "Join"
                            }
                          )
                        ] })
                      ] }),
                      y !== "Communities" && Zs.length > 1 && /* @__PURE__ */ n.jsxs("label", { className: "ed-byline", children: [
                        "Post as",
                        /* @__PURE__ */ n.jsx(
                          "select",
                          {
                            "aria-label": "Post as",
                            value: Bn.id,
                            onChange: (f) => as(f.target.value),
                            children: Zs.map((f) => /* @__PURE__ */ n.jsxs("option", { value: f.id, children: [
                              f.name,
                              f.group !== void 0 ? " · Community" : ""
                            ] }, f.id))
                          }
                        )
                      ] }),
                      (y !== "Communities" || mt >= 0 && c.joined.includes(mt)) && /* @__PURE__ */ n.jsx(
                        M1,
                        {
                          tokens: Qe,
                          draft: g,
                          attachment: X && rs(X.id, !0),
                          avatar: Bn.group !== void 0 ? /* @__PURE__ */ n.jsx(
                            Dr,
                            {
                              index: Bn.group,
                              name: Bn.name
                            }
                          ) : Bn.id === "personal" ? le : /* @__PURE__ */ n.jsx(un, { name: Bn.name }),
                          publish: (f) => {
                            const j = Date.now();
                            d((P) => ({
                              ...P,
                              shortShares: X ? {
                                ...P.shortShares,
                                [X.id]: (P.shortShares[X.id] ?? 0) + 1
                              } : P.shortShares,
                              mine: [
                                {
                                  ...f,
                                  shortId: X?.id,
                                  community: y === "Communities" ? mt : Bn.group,
                                  author: Bn.name,
                                  official: Bn.group !== void 0,
                                  coin: -1,
                                  time: "Demo",
                                  likes: 0
                                },
                                ...P.mine
                              ]
                            })), z(void 0), as("personal"), zn(j), (f.publishAt ?? 0) > j ? Ee("Scheduled on this device") : (y !== "Communities" && x("For You"), Z(-1));
                          }
                        }
                      ),
                      Vn.map((f) => /* @__PURE__ */ n.jsxs("div", { className: "ed-row ed-box", children: [
                        /* @__PURE__ */ n.jsxs("small", { children: [
                          "Scheduled ·",
                          " ",
                          new Date(f.publishAt).toLocaleString("en-US"),
                          " ·",
                          " ",
                          f.text.slice(0, 40) || "Attachment"
                        ] }),
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            onClick: () => d({
                              ...c,
                              mine: c.mine.filter((j) => j !== f)
                            }),
                            children: "Cancel"
                          }
                        )
                      ] }, f.id)),
                      y === "Communities" ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                        /* @__PURE__ */ n.jsx("div", { className: "ed-community-filter", children: /* @__PURE__ */ n.jsx("h3", { children: "Community posts" }) }),
                        Yn.map(ro),
                        !Yn.length && /* @__PURE__ */ n.jsx("p", { children: "No community posts yet." }),
                        Wo
                      ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                        Yn.slice(0, 1).map(ro),
                        Wo,
                        Yn.slice(1).map(ro),
                        !Yn.length && /* @__PURE__ */ n.jsx("p", { children: y === "Following" ? "No posts from accounts you follow on this network yet." : "No posts on this network yet." })
                      ] })
                    ] })
                  ] }),
                  v === "Social" && sn(E),
                  v === "Explore" && /* @__PURE__ */ n.jsx(
                    Yw,
                    {
                      markets: Qe,
                      indices: ht,
                      star: Ys,
                      trade: ar,
                      hidden: c.hiddenMarkets,
                      hide: (f) => d((j) => ({ ...j, hiddenMarkets: Ln(j.hiddenMarkets, f) })),
                      amount: Rn,
                      setAmount: cr,
                      buy: (f) => Wn($n(f, !1, Number(Rn))),
                      cash: c.hiddenBalance ? "••••" : Jt(c.cash),
                      fee: Jt($n(0, !1, 0).fee),
                      preset: c.active,
                      choose: br,
                      edit: () => tn(!0),
                      search: (f) => {
                        J(f), st.current?.focus();
                      },
                      tell: Ee,
                      network: De && Vo,
                      following: c.following,
                      avatar: (f) => /* @__PURE__ */ n.jsx(un, { name: f })
                    }
                  ),
                  v === "Trade" && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                    /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                        /* @__PURE__ */ n.jsx(mi, { i: b }),
                        /* @__PURE__ */ n.jsxs("b", { children: [
                          gn.id,
                          " / USDC"
                        ] }),
                        Ys(b),
                        /* @__PURE__ */ n.jsx(tc, { i: b })
                      ] }),
                      /* @__PURE__ */ n.jsx("strong", { children: Ga(gn.price) }),
                      /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: ["1H", "4H", "1D", "1W"].map((f, j) => /* @__PURE__ */ n.jsx(
                        "button",
                        {
                          "aria-pressed": xe === j,
                          onClick: () => Fe(j),
                          children: f
                        },
                        f
                      )) }),
                      /* @__PURE__ */ n.jsx(jd, { index: b, scale: xe + 1 }),
                      /* @__PURE__ */ n.jsx("small", { children: "Illustrative chart · Change over 24h" })
                    ] }),
                    /* @__PURE__ */ n.jsx("div", { className: "ed-small-ticket", children: Ti }),
                    /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                      /* @__PURE__ */ n.jsx("b", { children: "Markets" }),
                      Ur(ke)
                    ] })
                  ] }),
                  v === "Portfolio" && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                    De ? /* @__PURE__ */ n.jsxs("small", { children: [
                      "Available USDC ·",
                      " ",
                      c.hiddenBalance ? "••••" : Jt(c.cash)
                    ] }) : qi,
                    /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                      /* @__PURE__ */ n.jsx("b", { children: "Positions" }),
                      Ur(Hr, !0),
                      /* @__PURE__ */ n.jsx("b", { children: "Activity" }),
                      c.history.length ? c.history.map((f, j) => /* @__PURE__ */ n.jsx("span", { children: f }, j)) : "No demo orders yet."
                    ] })
                  ] }),
                  v === "Watchlist" && /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                    Qs(),
                    /* @__PURE__ */ n.jsxs("button", { onClick: () => rt("Explore"), children: [
                      "Explore markets ",
                      /* @__PURE__ */ n.jsx(Xu, {})
                    ] })
                  ] }),
                  v === "Shorts" && !M && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                    /* @__PURE__ */ n.jsx("p", { children: "Open videos from your device or browse the lessons below." }),
                    /* @__PURE__ */ n.jsxs(
                      "div",
                      {
                        className: "ed-short",
                        style: {
                          animationPlayState: Ie ? "running" : "paused"
                        },
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "img",
                            {
                              src: [
                                "security-coin-solana.webp",
                                "feature-wallet.webp",
                                "security-safe-matte.webp"
                              ][ce],
                              alt: ""
                            }
                          ),
                          /* @__PURE__ */ n.jsxs("div", { children: [
                            /* @__PURE__ */ n.jsxs("small", { children: [
                              "EUKLEIA · 0",
                              ce + 1
                            ] }),
                            /* @__PURE__ */ n.jsx("h2", { children: hl[ce][0] }),
                            /* @__PURE__ */ n.jsx("p", { children: hl[ce][1] }),
                            /* @__PURE__ */ n.jsx("p", { children: hl[ce][2] })
                          ] }),
                          /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                "aria-label": Ie ? "Pause" : "Play",
                                onClick: () => Re(!Ie),
                                children: Ie ? /* @__PURE__ */ n.jsx(fy, {}) : /* @__PURE__ */ n.jsx(gi, {})
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                onClick: () => {
                                  ge((ce + 1) % hl.length), Re(!0);
                                },
                                children: "Next →"
                              }
                            )
                          ] })
                        ]
                      },
                      ce
                    ),
                    Oo
                  ] }),
                  v === "Messages" && /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                    /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                      /* @__PURE__ */ n.jsx("select", { "aria-label": "Conversation", value: I, onChange: (f) => Y(f.target.value), children: ne.map((f) => /* @__PURE__ */ n.jsx("option", { children: f }, f)) }),
                      /* @__PURE__ */ n.jsx("b", { children: "Demo conversation" })
                    ] }),
                    I === "Nova" && /* @__PURE__ */ n.jsx("p", { children: "What’s on your watchlist?" }),
                    c.messages.map((f, j) => {
                      const P = typeof f == "string" ? { recipient: "Nova", text: f } : f;
                      return P.recipient !== I ? null : /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
                        P.shortId && rs(P.shortId),
                        P.text && /* @__PURE__ */ n.jsx("div", { className: "ed-market", children: P.text }),
                        P.media && /* @__PURE__ */ n.jsx(od, { media: P.media })
                      ] }, j);
                    }),
                    /* @__PURE__ */ n.jsxs(
                      "form",
                      {
                        className: "ed-row",
                        onSubmit: (f) => {
                          f.preventDefault(), Ce.trim() && (d({ ...S(c, I), messages: [...c.messages, { recipient: I, text: Ce }] }), Ne(""));
                        },
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "input",
                            {
                              className: "ed-grow",
                              value: Ce,
                              placeholder: "Local demo message",
                              onChange: (f) => Ne(f.target.value)
                            }
                          ),
                          /* @__PURE__ */ n.jsx("button", { className: "ed-primary", children: "Send" })
                        ]
                      }
                    )
                  ] }),
                  v === "Notifications" && /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                    /* @__PURE__ */ n.jsx("b", { children: "Recent activity" }),
                    [...c.history, "Welcome to the Eukleia demo."].map(
                      (f, j) => /* @__PURE__ */ n.jsx("span", { children: f }, j)
                    )
                  ] }),
                  v === "Profile" && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                    /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                        /* @__PURE__ */ n.jsx(un, { name: r }),
                        /* @__PURE__ */ n.jsx("b", { children: r }),
                        De && /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            "aria-label": "Account menu",
                            "aria-haspopup": "dialog",
                            onClick: () => {
                              at(!1), Je.current?.showModal();
                            },
                            children: /* @__PURE__ */ n.jsx(Td, {})
                          }
                        ),
                        /* @__PURE__ */ n.jsx("button", { onClick: a, children: "Sign out" })
                      ] }),
                      /* @__PURE__ */ n.jsx("small", { children: "Local demo · Saved in this browser" }),
                      /* @__PURE__ */ n.jsxs("button", { onClick: () => rt("Explore"), children: [
                        c.joined.length,
                        " communities joined"
                      ] })
                    ] }),
                    /* @__PURE__ */ n.jsxs("details", { className: "ed-box ed-posting-profiles", children: [
                      /* @__PURE__ */ n.jsx("summary", { children: "Posting profiles" }),
                      /* @__PURE__ */ n.jsx("p", { children: "Extra names for posting in this browser. All use your demo account." }),
                      [r, ...c.postingProfiles].map((f) => /* @__PURE__ */ n.jsxs("div", { children: [
                        /* @__PURE__ */ n.jsx(un, { name: f }),
                        f
                      ] }, f)),
                      /* @__PURE__ */ n.jsxs(
                        "form",
                        {
                          className: "ed-row",
                          onSubmit: (f) => {
                            f.preventDefault();
                            const j = f.currentTarget.elements.namedItem(
                              "author"
                            ), P = j.value.trim();
                            if (P.length < 2 || [
                              ...We,
                              r,
                              ...c.postingProfiles,
                              ...Bs.map((ae) => ae.author)
                            ].some((ae) => ae.toLowerCase() === P.toLowerCase())) {
                              j.setCustomValidity(
                                "Choose a unique name with at least two characters."
                              ), j.reportValidity();
                              return;
                            }
                            d((ae) => ({
                              ...ae,
                              postingProfiles: [...ae.postingProfiles, P]
                            })), f.currentTarget.reset(), Ee("Posting profile added");
                          },
                          children: [
                            /* @__PURE__ */ n.jsx(
                              "input",
                              {
                                className: "ed-grow",
                                name: "author",
                                "aria-label": "Posting name",
                                required: !0,
                                minLength: 2,
                                maxLength: 32,
                                placeholder: "New posting name",
                                onInput: (f) => f.currentTarget.setCustomValidity("")
                              }
                            ),
                            /* @__PURE__ */ n.jsx("button", { className: "ed-primary", children: "Add profile" })
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ n.jsx(bw, { user: r }, r),
                    /* @__PURE__ */ n.jsx("b", { children: "Your posts, reposts & bookmarks" }),
                    se.map((f, j) => (c.saved.includes(f.id) || c.reposts.includes(f.id)) && Oo[j]),
                    fr.filter(
                      (f) => c.mine.includes(f) || c.saved.includes(f.id ?? f.author + "-" + f.text) || c.reposts.includes(en(f)) || Fr(f).some(
                        (j) => j.author === r || c.reposts.includes(en(j)) || c.saved.includes(en(j))
                      )
                    ).map(ro)
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ n.jsx("div", { ref: ql, className: "ed-orders ed-stack", children: v === "Feed" ? Wo : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
            qi,
            Ti,
            /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
              /* @__PURE__ */ n.jsx("b", { children: "Positions" }),
              Ur(Hr)
            ] }),
            /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
              /* @__PURE__ */ n.jsx("b", { children: "Trending · 24h" }),
              Ur(ht.slice(0, 3))
            ] })
          ] }) })
        ]
      }
    ),
    jr && /* @__PURE__ */ n.jsx(
      Jy,
      {
        presets: c.presets,
        index: c.active,
        sell: v !== "Explore" && F,
        close: () => tn(!1),
        save: (f, j) => {
          d({ ...c, presets: f, active: j }), tn(!1), Ee("P" + (j + 1) + " saved");
        }
      }
    ),
    De ? /* @__PURE__ */ n.jsxs("nav", { className: "ed-dock", "aria-label": "Main sections", children: [
      wd.map((f) => {
        const j = vd[f];
        return /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-current": v === f && !_ ? "page" : void 0,
            onClick: () => rt(f),
            children: [
              /* @__PURE__ */ n.jsx(j, {}),
              /* @__PURE__ */ n.jsx("span", { children: f })
            ]
          },
          f
        );
      }),
      /* @__PURE__ */ n.jsxs(
        "button",
        {
          ref: et,
          "aria-expanded": Xe,
          "aria-controls": "desk-navigation",
          "aria-current": !_ && !wd.some((f) => f === v) ? "page" : void 0,
          onClick: (f) => {
            Ue(!Xe), !Xe && f.detail === 0 && requestAnimationFrame(
              () => wt.current?.querySelector("button")?.focus()
            );
          },
          children: [
            Xe ? /* @__PURE__ */ n.jsx(_t, {}) : /* @__PURE__ */ n.jsx(pl, {}),
            /* @__PURE__ */ n.jsx("span", { children: "More" })
          ]
        }
      )
    ] }) : /* @__PURE__ */ n.jsx(Nw, { active: c.active, openPresets: () => tn(!0) }),
    /* @__PURE__ */ n.jsx(
      "dialog",
      {
        className: "ed-reply-modal",
        "aria-label": "Reply to post",
        ref: jn,
        onCancel: (f) => {
          f.preventDefault(), no(), jn.current?.close();
        },
        onClose: () => gs(null),
        onClick: (f) => {
          f.target === f.currentTarget && (no(), jn.current?.close());
        },
        children: Tt && /* @__PURE__ */ n.jsxs("div", { className: "ed-stack ed-reply-body", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
            /* @__PURE__ */ n.jsx(
              "button",
              {
                "aria-label": "Close reply",
                onClick: () => {
                  no(), jn.current?.close();
                },
                children: /* @__PURE__ */ n.jsx(_t, {})
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                onClick: () => {
                  no(), Fo(!Ai);
                },
                children: Ai ? "Back" : "Drafts"
              }
            )
          ] }),
          Ai ? /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
            !Object.keys($r).length && /* @__PURE__ */ n.jsx("small", { children: "No reply drafts yet." }),
            Object.values($r).map((f) => /* @__PURE__ */ n.jsxs(
              "button",
              {
                onClick: () => Fl(f.target),
                children: [
                  "@",
                  f.target.author,
                  " · ",
                  f.text.slice(0, 65) || "Reply draft"
                ]
              },
              en(f.target)
            ))
          ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
            /* @__PURE__ */ n.jsxs("div", { className: "ed-reply-source", children: [
              /* @__PURE__ */ n.jsx(un, { name: Tt.author }),
              /* @__PURE__ */ n.jsxs("div", { className: "ed-post-head", children: [
                /* @__PURE__ */ n.jsx("b", { children: Tt.author }),
                /* @__PURE__ */ n.jsxs("small", { children: [
                  "@",
                  Ja(Tt),
                  " · ",
                  Tt.time
                ] })
              ] }),
              /* @__PURE__ */ n.jsx("div", { className: "ed-copy", children: Tt.text }),
              Tt.media && /* @__PURE__ */ n.jsx(od, { media: Tt.media }),
              /* @__PURE__ */ n.jsxs("small", { children: [
                "Replying to ",
                /* @__PURE__ */ n.jsxs("b", { children: [
                  "@",
                  Ja(Tt)
                ] })
              ] })
            ] }),
            /* @__PURE__ */ n.jsx(
              M1,
              {
                replying: !0,
                tokens: Qe,
                avatar: /* @__PURE__ */ n.jsx(un, { name: r }),
                draft: Dn,
                publish: (f) => {
                  const j = en(Tt), P = Date.now();
                  d((ae) => ({
                    ...S(ae, Tt.author),
                    mine: [
                      {
                        ...f,
                        parent: j,
                        thread: Tt.thread ?? j,
                        replyingTo: Tt.thread ? Tt.author : void 0,
                        author: r,
                        time: "Demo",
                        likes: 0,
                        coin: -1
                      },
                      ...ae.mine
                    ]
                  })), zn(P), to((ae) => {
                    const ve = { ...ae };
                    return delete ve[j], ve;
                  }), jn.current?.close(), Ee(
                    (f.publishAt ?? 0) > P ? "Reply scheduled" : "Reply posted"
                  );
                }
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ n.jsx(
      "dialog",
      {
        ref: Zn,
        "aria-label": "Create community",
        className: "ed-create-community",
        children: /* @__PURE__ */ n.jsxs(
          "form",
          {
            className: "ed-stack",
            onSubmit: (f) => {
              f.preventDefault();
              const j = new FormData(f.currentTarget), P = (Be) => String(j.get(Be) ?? "").trim(), ae = P("name"), ve = P("topic"), Te = P("lookingFor");
              if (!ae || !ve || !Te) {
                zo("Complete all three fields.");
                return;
              }
              if (We.some((Be) => Be.toLowerCase() === ae.toLowerCase())) {
                zo("This name is taken.");
                return;
              }
              const He = We.length;
              d((Be) => ({
                ...Be,
                createdGroups: [
                  ...Be.createdGroups,
                  {
                    name: ae,
                    topic: ve,
                    lookingFor: Te,
                    followers: 0,
                    minimums: Object.fromEntries(
                      kd.filter(([Ye]) => P(Ye) !== "").map(([Ye]) => [Ye, Number(P(Ye))])
                    )
                  }
                ],
                joined: [...Be.joined, He]
              })), f.currentTarget.reset(), Zn.current?.close(), qs(ae), Ee("Community created on this device");
            },
            children: [
              /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                /* @__PURE__ */ n.jsx("b", { children: "Create community" }),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "Close",
                    onClick: () => Zn.current?.close(),
                    children: /* @__PURE__ */ n.jsx(_t, {})
                  }
                )
              ] }),
              /* @__PURE__ */ n.jsxs("label", { children: [
                "Name",
                /* @__PURE__ */ n.jsx(
                  "input",
                  {
                    name: "name",
                    required: !0,
                    maxLength: 32,
                    placeholder: "Community name"
                  }
                )
              ] }),
              /* @__PURE__ */ n.jsxs("label", { children: [
                "What do you discuss?",
                /* @__PURE__ */ n.jsx(
                  "input",
                  {
                    name: "topic",
                    required: !0,
                    maxLength: 90,
                    placeholder: "Topics, markets or tokens"
                  }
                )
              ] }),
              /* @__PURE__ */ n.jsxs("label", { children: [
                "Who are you looking for?",
                /* @__PURE__ */ n.jsx(
                  "textarea",
                  {
                    name: "lookingFor",
                    required: !0,
                    rows: 3,
                    maxLength: 180,
                    placeholder: "Describe the people you want to join."
                  }
                )
              ] }),
              /* @__PURE__ */ n.jsxs("fieldset", { className: "ed-entry-fields", children: [
                /* @__PURE__ */ n.jsx("legend", { children: "Minimum requirements (optional)" }),
                kd.map(([f, j]) => /* @__PURE__ */ n.jsxs("label", { children: [
                  j,
                  /* @__PURE__ */ n.jsx(
                    "input",
                    {
                      type: "number",
                      name: f,
                      min: "0",
                      max: f === "win" ? 100 : 999999999,
                      step: f === "win" || f === "pnl" ? 0.01 : 1,
                      placeholder: "No minimum"
                    }
                  )
                ] }, f))
              ] }),
              /* @__PURE__ */ n.jsx("small", { children: "Name, topic and description are required. Saved in this browser only." }),
              Sr && /* @__PURE__ */ n.jsx("small", { role: "alert", children: Sr }),
              /* @__PURE__ */ n.jsx("button", { className: "ed-primary", type: "submit", children: "Create community" })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ n.jsx("dialog", { ref: Ze, children: /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
        /* @__PURE__ */ n.jsx("h2", { children: "Demo deposit" }),
        /* @__PURE__ */ n.jsx("button", { "aria-label": "Close", onClick: () => Ze.current?.close(), children: /* @__PURE__ */ n.jsx(_t, {}) })
      ] }),
      /* @__PURE__ */ n.jsx("p", { children: "Practice with simulated USDC. No real funds are transferred." }),
      /* @__PURE__ */ n.jsx(
        "button",
        {
          className: "ed-primary",
          onClick: () => {
            d({
              ...c,
              cash: c.cash + 1e3,
              history: ["Added 1,000 demo USDC", ...c.history]
            }), Ze.current?.close(), Ee("1,000 demo USDC added");
          },
          children: "Add 1,000 demo USDC"
        }
      )
    ] }) }),
    je && /* @__PURE__ */ n.jsx("div", { role: "status", className: "ed-toast", children: je })
  ] });
}
const Np = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""), Tp = ` 	
\r=`.split("");
(() => {
  const r = new Array(128);
  for (let i = 0; i < r.length; i += 1)
    r[i] = -1;
  for (let i = 0; i < Tp.length; i += 1)
    r[Tp[i].charCodeAt(0)] = -2;
  for (let i = 0; i < Np.length; i += 1)
    r[Np[i].charCodeAt(0)] = i;
  return r;
})();
const i4 = () => typeof window < "u" && typeof document < "u", jo = {
  tested: !1,
  writable: !1
}, l4 = () => {
  if (!i4())
    return !1;
  try {
    if (typeof globalThis.localStorage != "object")
      return !1;
  } catch {
    return !1;
  }
  if (jo.tested)
    return jo.writable;
  const r = `lswt-${Math.random()}${Math.random()}`;
  try {
    globalThis.localStorage.setItem(r, r), globalThis.localStorage.removeItem(r), jo.tested = !0, jo.writable = !0;
  } catch {
    jo.tested = !0, jo.writable = !1;
  }
  return jo.writable;
};
globalThis && l4() && globalThis.localStorage && globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug");
function a4() {
  if (typeof globalThis != "object")
    try {
      Object.defineProperty(Object.prototype, "__magic__", {
        get: function() {
          return this;
        },
        configurable: !0
      }), __magic__.globalThis = __magic__, delete Object.prototype.__magic__;
    } catch {
      typeof self < "u" && (self.globalThis = self);
    }
}
a4();
const bd = location.origin + location.pathname, zs = null;
async function c4() {
  return {};
}
function u4(r) {
  const i = r.user_metadata?.full_name;
  return { id: "supabase." + r.id, name: typeof i == "string" && i.trim() ? i.trim().slice(0, 64) : r.email?.split("@")[0] || "Trader" };
}
async function d4() {
  return null;
}
const Sd = "eukleia.demo.profile", f4 = "https://eukleia-solana.quickstone19.chatgpt.site", Ed = location.hostname.endsWith(".github.io") || ["localhost", "127.0.0.1"].includes(location.hostname), h4 = { login: "Welcome Back", signup: "Create account", forgot: "Reset password", recovery: "New password", demo: "Create demo profile" }, p4 = { login: "Sign In", signup: "Sign Up", forgot: "Send reset link", recovery: "Save password", demo: "Create demo profile" };
function m4() {
  const [r, i] = A.useState(() => {
    try {
      return localStorage.getItem(Sd) ?? "";
    } catch {
      return "";
    }
  }), [a, o] = A.useState(null), [c, d] = A.useState(null), [p, m] = A.useState(null), [g, y] = A.useState("login"), [x, v] = A.useState({}), [k, E] = A.useState(!1), [C, b] = A.useState(""), T = document.querySelector("#registration");
  function F(U) {
    y(U), b("");
  }
  A.useEffect(() => {
    const U = document.querySelectorAll("[data-profile], [data-open-demo]");
    function H(se) {
      F(se.currentTarget.hasAttribute("data-open-demo") ? "signup" : "login");
    }
    const ue = () => T?.querySelector("form")?.reset();
    return U.forEach((se) => se.addEventListener("click", H)), T?.addEventListener("close", ue), () => {
      U.forEach((se) => se.removeEventListener("click", H)), T?.removeEventListener("close", ue);
    };
  }, [T]), A.useEffect(() => {
    let U = !0;
    async function H() {
      if (!Ed)
        try {
          const ue = await fetch("/api/session", { cache: "no-store", redirect: "error" }), se = ue.ok ? await ue.json() : null;
          if (!U) return;
          o(se), se || m((O) => O === "site" ? null : O), se && new URLSearchParams(location.search).get("open") === "app" && (history.replaceState(null, "", "/"), T?.close(), m("site"));
        } catch {
          U && (o(null), m((ue) => ue === "site" ? null : ue));
        }
    }
    return H(), window.addEventListener("focus", H), c4().then(v).catch(() => b("Could not load sign-in options.")), d4().then((ue) => {
      !U || !ue || (d(ue.account), ue.recovery ? (F("recovery"), T?.showModal()) : ue.enter && (T?.close(), m("member")));
    }).catch((ue) => {
      b(ue.message), T?.showModal();
    }), () => {
      U = !1, window.removeEventListener("focus", H);
    };
  }, [T]), A.useEffect(() => {
    document.querySelectorAll("[data-profile]").forEach((U) => {
      U.textContent = c || a || r ? "My profile" : "Login";
    });
  }, [c, a, r]);
  function G(U) {
    T?.close(), m(U), F("login");
  }
  function $() {
    try {
      localStorage.removeItem(Sd);
    } catch {
    }
    i(""), m(null);
  }
  async function V() {
    if (p === "site") return location.assign("/signout-with-chatgpt?return_to=%2F");
    if (p === "demo") return $();
    m(null), (await zs?.signOut({ scope: "local" }))?.error && (b("Sign out failed. Please retry."), T?.showModal());
  }
  async function _(U) {
    if (!k) {
      E(!0), b("");
      try {
        await U();
      } catch (H) {
        b(H instanceof Error ? H.message : "Please try again.");
      } finally {
        E(!1);
      }
    }
  }
  function J(U) {
    _(async () => {
      if (!zs || !x[U]) return;
      const { error: H } = await zs.signInWithOAuth({ provider: U, options: { redirectTo: bd } });
      if (H) throw H;
    });
  }
  function te(U) {
    U.preventDefault();
    const H = new FormData(U.currentTarget), ue = String(H.get("email") || "").trim(), se = String(H.get("password") || "");
    _(async () => {
      if (g === "demo") {
        const W = String(H.get("name") || "").trim();
        if (W.length < 2) throw Error("Enter at least two characters.");
        try {
          localStorage.setItem(Sd, W);
        } catch {
        }
        return i(W), G("demo");
      }
      if (!zs || !x.email) throw Error("Email sign-in is unavailable.");
      if (g === "forgot") {
        const { error: W } = await zs.resetPasswordForEmail(ue, { redirectTo: bd });
        if (W) throw W;
        return b("If an account exists, check your inbox. Open the link in this browser.");
      }
      if (g === "recovery") {
        const { error: W } = await zs.updateUser({ password: se });
        if (W) throw W;
        return G("member");
      }
      const { data: O, error: R } = g === "signup" ? await zs.signUp({ email: ue, password: se, options: { emailRedirectTo: bd } }) : await zs.signInWithPassword({ email: ue, password: se });
      if (R) throw R;
      if (!O.session || !O.user)
        return F("login"), b("Check your email to confirm your account in this browser.");
      d(u4(O.user)), G("member");
    });
  }
  const Z = p === "member" ? c : p === "site" ? a : null;
  if (Z) return ji.createPortal(/* @__PURE__ */ n.jsx(Cp, { user: Z.name, accountId: Z.id, exit: V }, Z.id), document.body);
  if (p === "demo") return ji.createPortal(/* @__PURE__ */ n.jsx(Cp, { user: r || "Alex", exit: V }), document.body);
  const X = g === "login" || g === "signup", z = k || g !== "demo" && !x.email;
  return /* @__PURE__ */ n.jsxs("div", { className: "login-card", children: [
    /* @__PURE__ */ n.jsx("button", { className: "login-close", "aria-label": "Close", onClick: () => T?.close(), children: /* @__PURE__ */ n.jsx(_t, { size: 20 }) }),
    /* @__PURE__ */ n.jsxs("div", { className: "login-panel", children: [
      /* @__PURE__ */ n.jsx("h2", { children: c && X ? c.name : h4[g] }),
      /* @__PURE__ */ n.jsx("p", { children: g === "demo" ? "Saved in this browser only." : g === "forgot" ? "Enter the email you signed up with." : g === "recovery" ? "Choose a new password." : c ? "Signed in" : g === "signup" ? "Join Eukleia" : "Sign in to continue" }),
      C && /* @__PURE__ */ n.jsx("p", { className: "login-message", role: "status", children: C }),
      c && X ? /* @__PURE__ */ n.jsxs("div", { className: "login-providers", children: [
        /* @__PURE__ */ n.jsx("button", { className: "login-action", onClick: () => G("member"), children: "Open Eukleia" }),
        /* @__PURE__ */ n.jsx("button", { className: "login-link", onClick: V, children: "Sign out" })
      ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
        /* @__PURE__ */ n.jsxs("form", { onSubmit: te, children: [
          g === "demo" ? /* @__PURE__ */ n.jsx("input", { autoFocus: !0, "aria-label": "Trader name", id: "demo-name", name: "name", autoComplete: "nickname", placeholder: "Trader name", minLength: 2, maxLength: 32, required: !0 }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
            g !== "recovery" && /* @__PURE__ */ n.jsxs("div", { className: "login-field", children: [
              /* @__PURE__ */ n.jsx("input", { disabled: z, id: "login-email", name: "email", type: "email", autoComplete: "email", required: !0, placeholder: " " }),
              /* @__PURE__ */ n.jsxs("label", { htmlFor: "login-email", children: [
                /* @__PURE__ */ n.jsx(vy, { size: 16 }),
                "Email Address"
              ] })
            ] }),
            g !== "forgot" && /* @__PURE__ */ n.jsxs("div", { className: "login-field", children: [
              /* @__PURE__ */ n.jsx("input", { disabled: z, id: "login-password", name: "password", type: "password", minLength: g === "login" ? void 0 : 8, autoComplete: g === "login" ? "current-password" : "new-password", required: !0, placeholder: " " }),
              /* @__PURE__ */ n.jsxs("label", { htmlFor: "login-password", children: [
                /* @__PURE__ */ n.jsx(Fd, { size: 16 }),
                "Password"
              ] })
            ] }),
            g === "login" && /* @__PURE__ */ n.jsx("button", { type: "button", disabled: z, className: "login-link login-forgot", onClick: () => F("forgot"), children: "Forgot Password?" })
          ] }),
          /* @__PURE__ */ n.jsxs("button", { type: "submit", disabled: z, className: "login-action", children: [
            p4[g],
            " ",
            /* @__PURE__ */ n.jsx(Yg, { size: 18 })
          ] })
        ] }, g),
        X && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
          /* @__PURE__ */ n.jsx("div", { className: "login-divider", children: "OR CONTINUE WITH" }),
          /* @__PURE__ */ n.jsxs("div", { className: "login-providers", children: [
            /* @__PURE__ */ n.jsxs("button", { type: "button", className: "login-provider", disabled: k || !x.google, onClick: () => J("google"), children: [
              /* @__PURE__ */ n.jsxs("svg", { width: "20", height: "20", viewBox: "0 0 48 48", "aria-hidden": "true", children: [
                /* @__PURE__ */ n.jsx("path", { fill: "#FFC107", d: "M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039L38.802 8.841C34.553 4.806 29.613 2.5 24 2.5 11.983 2.5 2.5 11.983 2.5 24S11.983 45.5 24 45.5 45.5 36.017 45.5 24c0-1.538-.135-3.022-.389-4.417z" }),
                /* @__PURE__ */ n.jsx("path", { fill: "#FF3D00", d: "M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12.5 24 12.5c3.059 0 5.842 1.154 7.961 3.039L38.802 8.841C34.553 4.806 29.613 2.5 24 2.5c-8.339 0-15.583 4.756-19.316 11.691z" }),
                /* @__PURE__ */ n.jsx("path", { fill: "#4CAF50", d: "M24 45.5c5.613 0 10.553-2.341 14.802-6.341l-5.839-4.841C30.842 35.846 27.059 36 24 36c-5.039 0-9.345-3.022-11.124-7.441l-6.571 5.121C9.642 40.864 16.318 45.5 24 45.5z" }),
                /* @__PURE__ */ n.jsx("path", { fill: "#1976D2", d: "M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l5.839 4.841C41.938 34.654 45.5 29.613 45.5 24c0-1.538-.135-3.022-.389-4.417z" })
              ] }),
              "Sign in with Google"
            ] }),
            /* @__PURE__ */ n.jsxs("button", { type: "button", className: "login-provider", disabled: k || !x.apple, onClick: () => J("apple"), children: [
              /* @__PURE__ */ n.jsx("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ n.jsx("path", { d: "M17.05 12.54c-.03-2.57 2.1-3.82 2.2-3.88-1.2-1.75-3.07-1.99-3.72-2.01-1.57-.16-3.09.94-3.89.94-.81 0-2.04-.92-3.37-.89-1.71.03-3.31 1.02-4.19 2.55-1.81 3.14-.46 7.76 1.27 10.3.87 1.24 1.88 2.62 3.21 2.57 1.3-.05 1.78-.83 3.35-.83 1.55 0 1.99.83 3.35.8 1.4-.02 2.28-1.24 3.11-2.49.99-1.44 1.39-2.85 1.41-2.92-.03-.01-2.7-1.03-2.73-4.14zM14.51 4.99c.69-.86 1.17-2.03 1.04-3.21-1.01.05-2.28.7-3.01 1.54-.65.74-1.22 1.95-1.07 3.09 1.14.08 2.32-.57 3.04-1.42z" }) }),
              /* @__PURE__ */ n.jsxs("span", { children: [
                "Sign in with Apple",
                !x.apple && /* @__PURE__ */ n.jsx("small", { className: "apple-status", children: "Currently unavailable" })
              ] })
            ] }),
            a ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
              /* @__PURE__ */ n.jsxs("button", { className: "login-provider", onClick: () => G("site"), children: [
                "Continue as ",
                a.name
              ] }),
              /* @__PURE__ */ n.jsx("a", { className: "login-link", href: "/signout-with-chatgpt?return_to=%2F", target: "_top", children: "Sign out of ChatGPT" })
            ] }) : /* @__PURE__ */ n.jsxs("a", { className: "login-provider", target: "_top", href: Ed ? f4 + "/?open=app" : "/signin-with-chatgpt?return_to=%2F%3Fopen%3Dapp", children: [
              "ChatGPT",
              Ed && " · Invite only"
            ] })
          ] }),
          (!x.email || !x.google) && /* @__PURE__ */ n.jsx("small", { className: "login-notice", children: "Dimmed sign-in options are not connected yet." }),
          /* @__PURE__ */ n.jsxs("p", { className: "login-bottom", children: [
            g === "login" ? "Don't have an account?" : "Already have an account?",
            " ",
            /* @__PURE__ */ n.jsx("button", { className: "login-link", onClick: () => F(g === "login" ? "signup" : "login"), children: g === "login" ? "Sign Up" : "Sign In" })
          ] })
        ] }),
        !X && /* @__PURE__ */ n.jsx("button", { className: "login-link", onClick: () => F("login"), children: "Back to login" })
      ] }),
      X && /* @__PURE__ */ n.jsxs("div", { className: "login-guests", children: [
        /* @__PURE__ */ n.jsx("button", { className: "login-link", onClick: () => G("demo"), children: r ? "Open demo" : "Try demo" }),
        r ? /* @__PURE__ */ n.jsx("button", { className: "login-link", onClick: $, children: "Forget demo profile" }) : /* @__PURE__ */ n.jsx("button", { className: "login-link", onClick: () => F("demo"), children: "Create a demo profile" })
      ] }),
      /* @__PURE__ */ n.jsx("small", { className: "login-notice", children: "Sign-in uses your account ID, email and optional name. Trades and preferences stay in this browser." })
    ] })
  ] });
}
const Od = window.matchMedia("(max-width: 760px)");
function g4(r) {
  return Od.addEventListener("change", r), () => Od.removeEventListener("change", r);
}
function y4() {
  const r = A.useSyncExternalStore(g4, () => Od.matches), i = r ? 10 : 22, a = r ? 4 : 6, o = 0.87, c = `calc((100% - ${(i - 1) * a}px) * ${o / i})`;
  return /* @__PURE__ */ n.jsx(
    Sm,
    {
      rows: 12,
      cols: Math.ceil(i / o),
      columnWidth: c,
      spacing: a,
      duration: 3,
      color: "#4f46e5",
      animationType: "pulse",
      pulseEffect: !0,
      mouseGlow: !1,
      opacityMin: 0.05,
      opacityMax: 0.6,
      background: "#0b0b12",
      staggerScale: r ? 0.61 : 0.58
    }
  );
}
const nc = document.querySelector("#data-grid-hero");
nc && (Ml.createRoot(nc).render(/* @__PURE__ */ n.jsx(y4, {})), "IntersectionObserver" in window && new IntersectionObserver(([i]) => {
  nc.classList.toggle("grid-offscreen", !i.isIntersecting);
}).observe(nc));
const Mp = document.querySelector("#login-root");
Mp && Ml.createRoot(Mp).render(/* @__PURE__ */ n.jsx(m4, {}));
const Lp = document.querySelector("#features-root");
Lp && ji.flushSync(() => Ml.createRoot(Lp).render(/* @__PURE__ */ n.jsx(Vy, {})));
const _p = document.querySelector("#networks-root");
_p && ji.flushSync(() => Ml.createRoot(_p).render(/* @__PURE__ */ n.jsx(Xy, {})));
const Rp = document.querySelector("#feed-preview");
Rp && Ml.createRoot(Rp).render(/* @__PURE__ */ n.jsx(by, {}));
