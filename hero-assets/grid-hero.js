function Cy(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Vu = { exports: {} }, cl = {}, Zu = { exports: {} }, nt = {};
var o1;
function Ny() {
  if (o1) return nt;
  o1 = 1;
  var r = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), a = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.provider"), p = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), y = /* @__PURE__ */ Symbol.for("react.suspense"), g = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), x = Symbol.iterator;
  function k(S) {
    return S === null || typeof S != "object" ? null : (S = x && S[x] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var E = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, C = Object.assign, b = {};
  function M(S, L, T) {
    this.props = S, this.context = L, this.refs = b, this.updater = T || E;
  }
  M.prototype.isReactComponent = {}, M.prototype.setState = function(S, L) {
    if (typeof S != "object" && typeof S != "function" && S != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, S, L, "setState");
  }, M.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function F() {
  }
  F.prototype = M.prototype;
  function G(S, L, T) {
    this.props = S, this.context = L, this.refs = b, this.updater = T || E;
  }
  var H = G.prototype = new F();
  H.constructor = G, C(H, M.prototype), H.isPureReactComponent = !0;
  var q = Array.isArray, R = Object.prototype.hasOwnProperty, J = { current: null }, ne = { key: !0, ref: !0, __self: !0, __source: !0 };
  function $(S, L, T) {
    var B, Y = {}, re = null, se = null;
    if (L != null) for (B in L.ref !== void 0 && (se = L.ref), L.key !== void 0 && (re = "" + L.key), L) R.call(L, B) && !ne.hasOwnProperty(B) && (Y[B] = L[B]);
    var ue = arguments.length - 2;
    if (ue === 1) Y.children = T;
    else if (1 < ue) {
      for (var ce = Array(ue), ye = 0; ye < ue; ye++) ce[ye] = arguments[ye + 2];
      Y.children = ce;
    }
    if (S && S.defaultProps) for (B in ue = S.defaultProps, ue) Y[B] === void 0 && (Y[B] = ue[B]);
    return { $$typeof: r, type: S, key: re, ref: se, props: Y, _owner: J.current };
  }
  function Q(S, L) {
    return { $$typeof: r, type: S.type, key: L, ref: S.ref, props: S.props, _owner: S._owner };
  }
  function z(S) {
    return typeof S == "object" && S !== null && S.$$typeof === r;
  }
  function K(S) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(T) {
      return L[T];
    });
  }
  var Z = /\/+/g;
  function de(S, L) {
    return typeof S == "object" && S !== null && S.key != null ? K("" + S.key) : L.toString(36);
  }
  function ae(S, L, T, B, Y) {
    var re = typeof S;
    (re === "undefined" || re === "boolean") && (S = null);
    var se = !1;
    if (S === null) se = !0;
    else switch (re) {
      case "string":
      case "number":
        se = !0;
        break;
      case "object":
        switch (S.$$typeof) {
          case r:
          case i:
            se = !0;
        }
    }
    if (se) return se = S, Y = Y(se), S = B === "" ? "." + de(se, 0) : B, q(Y) ? (T = "", S != null && (T = S.replace(Z, "$&/") + "/"), ae(Y, L, T, "", function(ye) {
      return ye;
    })) : Y != null && (z(Y) && (Y = Q(Y, T + (!Y.key || se && se.key === Y.key ? "" : ("" + Y.key).replace(Z, "$&/") + "/") + S)), L.push(Y)), 1;
    if (se = 0, B = B === "" ? "." : B + ":", q(S)) for (var ue = 0; ue < S.length; ue++) {
      re = S[ue];
      var ce = B + de(re, ue);
      se += ae(re, L, T, ce, Y);
    }
    else if (ce = k(S), typeof ce == "function") for (S = ce.call(S), ue = 0; !(re = S.next()).done; ) re = re.value, ce = B + de(re, ue++), se += ae(re, L, T, ce, Y);
    else if (re === "object") throw L = String(S), Error("Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead.");
    return se;
  }
  function I(S, L, T) {
    if (S == null) return S;
    var B = [], Y = 0;
    return ae(S, B, "", "", function(re) {
      return L.call(T, re, Y++);
    }), B;
  }
  function _(S) {
    if (S._status === -1) {
      var L = S._result;
      L = L(), L.then(function(T) {
        (S._status === 0 || S._status === -1) && (S._status = 1, S._result = T);
      }, function(T) {
        (S._status === 0 || S._status === -1) && (S._status = 2, S._result = T);
      }), S._status === -1 && (S._status = 0, S._result = L);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var V = { current: null }, O = { transition: null }, W = { ReactCurrentDispatcher: V, ReactCurrentBatchConfig: O, ReactCurrentOwner: J };
  function te() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return nt.Children = { map: I, forEach: function(S, L, T) {
    I(S, function() {
      L.apply(this, arguments);
    }, T);
  }, count: function(S) {
    var L = 0;
    return I(S, function() {
      L++;
    }), L;
  }, toArray: function(S) {
    return I(S, function(L) {
      return L;
    }) || [];
  }, only: function(S) {
    if (!z(S)) throw Error("React.Children.only expected to receive a single React element child.");
    return S;
  } }, nt.Component = M, nt.Fragment = a, nt.Profiler = c, nt.PureComponent = G, nt.StrictMode = o, nt.Suspense = y, nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W, nt.act = te, nt.cloneElement = function(S, L, T) {
    if (S == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + S + ".");
    var B = C({}, S.props), Y = S.key, re = S.ref, se = S._owner;
    if (L != null) {
      if (L.ref !== void 0 && (re = L.ref, se = J.current), L.key !== void 0 && (Y = "" + L.key), S.type && S.type.defaultProps) var ue = S.type.defaultProps;
      for (ce in L) R.call(L, ce) && !ne.hasOwnProperty(ce) && (B[ce] = L[ce] === void 0 && ue !== void 0 ? ue[ce] : L[ce]);
    }
    var ce = arguments.length - 2;
    if (ce === 1) B.children = T;
    else if (1 < ce) {
      ue = Array(ce);
      for (var ye = 0; ye < ce; ye++) ue[ye] = arguments[ye + 2];
      B.children = ue;
    }
    return { $$typeof: r, type: S.type, key: Y, ref: re, props: B, _owner: se };
  }, nt.createContext = function(S) {
    return S = { $$typeof: p, _currentValue: S, _currentValue2: S, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, S.Provider = { $$typeof: d, _context: S }, S.Consumer = S;
  }, nt.createElement = $, nt.createFactory = function(S) {
    var L = $.bind(null, S);
    return L.type = S, L;
  }, nt.createRef = function() {
    return { current: null };
  }, nt.forwardRef = function(S) {
    return { $$typeof: m, render: S };
  }, nt.isValidElement = z, nt.lazy = function(S) {
    return { $$typeof: v, _payload: { _status: -1, _result: S }, _init: _ };
  }, nt.memo = function(S, L) {
    return { $$typeof: g, type: S, compare: L === void 0 ? null : L };
  }, nt.startTransition = function(S) {
    var L = O.transition;
    O.transition = {};
    try {
      S();
    } finally {
      O.transition = L;
    }
  }, nt.unstable_act = te, nt.useCallback = function(S, L) {
    return V.current.useCallback(S, L);
  }, nt.useContext = function(S) {
    return V.current.useContext(S);
  }, nt.useDebugValue = function() {
  }, nt.useDeferredValue = function(S) {
    return V.current.useDeferredValue(S);
  }, nt.useEffect = function(S, L) {
    return V.current.useEffect(S, L);
  }, nt.useId = function() {
    return V.current.useId();
  }, nt.useImperativeHandle = function(S, L, T) {
    return V.current.useImperativeHandle(S, L, T);
  }, nt.useInsertionEffect = function(S, L) {
    return V.current.useInsertionEffect(S, L);
  }, nt.useLayoutEffect = function(S, L) {
    return V.current.useLayoutEffect(S, L);
  }, nt.useMemo = function(S, L) {
    return V.current.useMemo(S, L);
  }, nt.useReducer = function(S, L, T) {
    return V.current.useReducer(S, L, T);
  }, nt.useRef = function(S) {
    return V.current.useRef(S);
  }, nt.useState = function(S) {
    return V.current.useState(S);
  }, nt.useSyncExternalStore = function(S, L, T) {
    return V.current.useSyncExternalStore(S, L, T);
  }, nt.useTransition = function() {
    return V.current.useTransition();
  }, nt.version = "18.3.1", nt;
}
var i1;
function Dd() {
  return i1 || (i1 = 1, Zu.exports = Ny()), Zu.exports;
}
var l1;
function Ty() {
  if (l1) return cl;
  l1 = 1;
  var r = Dd(), i = /* @__PURE__ */ Symbol.for("react.element"), a = /* @__PURE__ */ Symbol.for("react.fragment"), o = Object.prototype.hasOwnProperty, c = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(m, y, g) {
    var v, x = {}, k = null, E = null;
    g !== void 0 && (k = "" + g), y.key !== void 0 && (k = "" + y.key), y.ref !== void 0 && (E = y.ref);
    for (v in y) o.call(y, v) && !d.hasOwnProperty(v) && (x[v] = y[v]);
    if (m && m.defaultProps) for (v in y = m.defaultProps, y) x[v] === void 0 && (x[v] = y[v]);
    return { $$typeof: i, type: m, key: k, ref: E, props: x, _owner: c.current };
  }
  return cl.Fragment = a, cl.jsx = p, cl.jsxs = p, cl;
}
var a1;
function My() {
  return a1 || (a1 = 1, Vu.exports = Ty()), Vu.exports;
}
var n = My(), A = Dd();
const Ly = (r) => (r.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function Ry(r, i, a = []) {
  if (i == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: Ly(r),
    size: 24,
    node: i,
    ...a.length > 0 ? { aliases: a } : {}
  };
}
const _y = (r) => {
  let i = "", a = !1;
  for (const o of r) {
    if (o === "-" || o === "_" || o <= " ") {
      a = i.length > 0;
      continue;
    }
    i.length === 0 ? i += o.toLowerCase() : i += a ? o.toUpperCase() : o, a = !1;
  }
  return i;
}, Ay = (r) => {
  const i = _y(r);
  return i.charAt(0).toUpperCase() + i.slice(1);
}, Sd = (...r) => {
  const i = /* @__PURE__ */ new Set();
  for (const a of r)
    if (typeof a == "string")
      for (const o of a.split(/\s+/))
        o && i.add(o);
  return [...i].join(" ");
}, di = {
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
function Yu(r) {
  return r != null;
}
function zy(r, i = {}) {
  const a = i.attributeNames ?? {}, o = (k) => a[k] ?? k, c = r.size ?? r.width ?? di.width, d = r.size ?? r.height ?? di.height, p = r.aliases?.filter((k) => typeof k == "string" && k.trim() !== "").map((k) => `lucide-${k}`) ?? [], m = [...r.name ? [`lucide-${r.name}`] : [], ...p], y = i.className?.split(" ").filter(Boolean) ?? [], g = i.includeDefaultClasses === !1 ? Sd(...y) : Sd("lucide", ...m, ...y);
  let v = i.strokeWidth ?? di["stroke-width"];
  if (i.absoluteStrokeWidth) {
    const k = Number(v) * Number(r.size ?? r.width ?? di.width) / Number(i.size ?? i.width ?? di.width);
    Number.isFinite(k) && (v = k);
  }
  return [
    "svg",
    {
      ...Object.entries(di).reduce((k, [E, C]) => (k[o(E)] = C, k), {}),
      ..."color" in i && i.color && {
        [o("stroke")]: i.color
      },
      ..."size" in i && Yu(i.size) && {
        [o("width")]: i.size,
        [o("height")]: i.size
      },
      ..."width" in i && Yu(i.width) && {
        [o("width")]: i.width
      },
      ..."height" in i && Yu(i.height) && {
        [o("height")]: i.height
      },
      [o("stroke-width")]: v,
      ...g && {
        [o("class")]: g
      },
      [o("viewBox")]: `0 0 ${c} ${d}`,
      ...i.hasA11yProp === !1 ? {
        [o("aria-hidden")]: "true"
      } : {},
      ..."attributes" in i && i.attributes
    },
    r.node.map((k) => {
      const [E, C, b] = k, M = i.nonScalingStroke ? { [o("vector-effect")]: "non-scaling-stroke", ...C } : C;
      return b ? [E, M, b] : [E, M];
    })
  ];
}
function By(r, i = {}) {
  return zy(r, {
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
const Py = (r) => {
  if (r == null || typeof r != "object")
    return !1;
  for (const i in r)
    if (Object.prototype.hasOwnProperty.call(r, i) && (i.startsWith("aria-") || i === "role" || i === "title") && r[i] != null)
      return !0;
  return !1;
}, Dy = A.createContext({}), Oy = () => A.useContext(Dy), Iy = A.forwardRef(
  ({
    color: r,
    size: i,
    width: a,
    height: o,
    strokeWidth: c,
    absoluteStrokeWidth: d,
    nonScalingStroke: p,
    className: m = "",
    children: y,
    iconNode: g = [],
    icon: v = {
      node: g,
      aliases: [],
      size: 24
    },
    ...x
  }, k) => {
    const {
      size: E = 24,
      strokeWidth: C = 2,
      absoluteStrokeWidth: b = !1,
      nonScalingStroke: M = !1,
      color: F = "currentColor",
      className: G = ""
    } = Oy() ?? {}, H = Py(x), [q, R, J = []] = By(v, {
      color: r ?? F,
      width: a ?? i ?? E,
      height: o ?? i ?? E,
      strokeWidth: c ?? C,
      absoluteStrokeWidth: d ?? b,
      nonScalingStroke: p ?? M,
      className: Sd(G, m),
      hasA11yProp: H,
      attributes: x
    });
    return A.createElement(
      q,
      {
        ref: k,
        ...R
      },
      [
        ...J.map(([ne, $]) => A.createElement(ne, $)),
        ...Array.isArray(y) ? y : [y]
      ]
    );
  }
);
function Se(r, i = [], a = []) {
  const o = typeof r == "string" ? Ry(r, i, a) : r, c = A.forwardRef(
    ({ className: d, ...p }, m) => A.createElement(Iy, {
      ref: m,
      icon: o,
      className: d,
      ...p
    })
  );
  return o.name && (c.displayName = Ay(o.name)), c;
}
const Tp = {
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
Tp.node;
const Fy = Se(Tp), Mp = {
  name: "arrow-down-up",
  size: 24,
  node: [
    ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
    ["path", { d: "M7 20V4", key: "1yoxec" }],
    ["path", { d: "m21 8-4-4-4 4", key: "1c9v7m" }],
    ["path", { d: "M17 4v16", key: "7dpous" }]
  ]
};
Mp.node;
const Uy = Se(Mp), Lp = {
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
Lp.node;
const Hy = Se(Lp), Rp = {
  name: "arrow-left",
  size: 24,
  node: [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]
};
Rp.node;
const _p = Se(Rp), Ap = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
Ap.node;
const Gu = Se(Ap), zp = {
  name: "arrow-up-right",
  size: 24,
  node: [
    ["path", { d: "M7 7h10v10", key: "1tivn9" }],
    ["path", { d: "M7 17 17 7", key: "1vkiza" }]
  ]
};
zp.node;
const Ku = Se(zp), Bp = {
  name: "arrow-up",
  size: 24,
  node: [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }]
  ]
};
Bp.node;
const qy = Se(Bp), Pp = {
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
Pp.node;
const Co = Se(Pp), Dp = {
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
Dp.node;
const c1 = Se(Dp), Op = {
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
Op.node;
const $y = Se(Op), Ip = {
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
Ip.node;
const No = Se(Ip), Fp = {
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
Fp.node;
const Wy = Se(Fp), Up = {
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
Up.node;
const Hp = Se(Up), qp = {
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
qp.node;
const $p = Se(qp), Wp = {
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
Wp.node;
const Vy = Se(Wp), Vp = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
Vp.node;
const vl = Se(Vp), Zp = {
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
Zp.node;
const Zy = Se(Zp), Yp = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
Yp.node;
const Gp = Se(Yp), Kp = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
Kp.node;
const Yy = Se(Kp), Xp = {
  name: "chevron-up",
  size: 24,
  node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
};
Xp.node;
const Qp = Se(Xp), Jp = {
  name: "chevrons-left",
  size: 24,
  node: [
    ["path", { d: "m11 17-5-5 5-5", key: "13zhaf" }],
    ["path", { d: "m18 17-5-5 5-5", key: "h8a8et" }]
  ]
};
Jp.node;
const u1 = Se(Jp), e0 = {
  name: "chevrons-right",
  size: 24,
  node: [
    ["path", { d: "m6 17 5-5-5-5", key: "xnjwq" }],
    ["path", { d: "m13 17 5-5-5-5", key: "17xmmf" }]
  ]
};
e0.node;
const d1 = Se(e0), t0 = {
  name: "chevrons-up",
  size: 24,
  node: [
    ["path", { d: "m17 11-5-5-5 5", key: "e8nh98" }],
    ["path", { d: "m17 18-5-5-5 5", key: "2avn1x" }]
  ]
};
t0.node;
const Gy = Se(t0), n0 = {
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
n0.node;
const r0 = Se(n0), s0 = {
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
s0.node;
const Ky = Se(s0), o0 = {
  name: "coins",
  size: 24,
  node: [
    ["path", { d: "M13.744 17.736a6 6 0 1 1-7.48-7.48", key: "bq4yh3" }],
    ["path", { d: "M15 6h1v4", key: "11y1tn" }],
    ["path", { d: "m6.134 14.768.866-.5 2 3.464", key: "17snzx" }],
    ["circle", { cx: "16", cy: "8", r: "6", key: "14bfc9" }]
  ]
};
o0.node;
const i0 = Se(o0), l0 = {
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
l0.node;
const a0 = Se(l0), c0 = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
c0.node;
const tc = Se(c0), u0 = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
u0.node;
const Xy = Se(u0), d0 = {
  name: "eighth-notes",
  size: 24,
  node: [
    ["path", { d: "M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19", key: "uy6ho8" }],
    ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }],
    ["circle", { cx: "6", cy: "19", r: "3", key: "1kj8tv" }]
  ],
  aliases: ["music"]
};
d0.node;
const f0 = Se(d0), h0 = {
  name: "ellipsis",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
    ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
  ],
  aliases: ["more-horizontal"]
};
h0.node;
const fl = Se(h0), p0 = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
p0.node;
const Ed = Se(p0), m0 = {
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
m0.node;
const hl = Se(m0), y0 = {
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
y0.node;
const wr = Se(y0), g0 = {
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
g0.node;
const x0 = Se(g0), v0 = {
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
v0.node;
const Qy = Se(v0), w0 = {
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
w0.node;
const k0 = Se(w0), j0 = {
  name: "globe",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }]
  ]
};
j0.node;
const gc = Se(j0), b0 = {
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
b0.node;
const f1 = Se(b0), S0 = {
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
S0.node;
const Hn = Se(S0), E0 = {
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
E0.node;
const Jy = Se(E0), C0 = {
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
C0.node;
const N0 = Se(C0), T0 = {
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
T0.node;
const eg = Se(T0), M0 = {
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
M0.node;
const tg = Se(M0), L0 = {
  name: "layout-grid",
  size: 24,
  node: [
    ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
    ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
    ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
    ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
  ]
};
L0.node;
const h1 = Se(L0), R0 = {
  name: "link-horizontal",
  size: 24,
  node: [
    ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
    ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
    ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
  ],
  aliases: ["link-2"]
};
R0.node;
const nc = Se(R0), _0 = {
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
_0.node;
const ng = Se(_0), A0 = {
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
A0.node;
const p1 = Se(A0), z0 = {
  name: "lock-keyhole",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "16", r: "1", key: "1au0dj" }],
    ["rect", { x: "3", y: "10", width: "18", height: "12", rx: "2", key: "6s8ecr" }],
    ["path", { d: "M7 10V7a5 5 0 0 1 10 0v3", key: "1pqi11" }]
  ]
};
z0.node;
const rg = Se(z0), B0 = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
B0.node;
const P0 = Se(B0), D0 = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
D0.node;
const m1 = Se(D0), O0 = {
  name: "mail",
  size: 24,
  node: [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
  ]
};
O0.node;
const I0 = Se(O0), F0 = {
  name: "maximize-2",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "m21 3-7 7", key: "1l2asr" }],
    ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
    ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
  ]
};
F0.node;
const sg = Se(F0), U0 = {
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
U0.node;
const To = Se(U0), H0 = {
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
H0.node;
const Od = Se(H0), q0 = {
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
q0.node;
const og = Se(q0), $0 = {
  name: "panel-right-open",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M15 3v18", key: "14nvp0" }],
    ["path", { d: "m10 15-3-3 3-3", key: "1pgupc" }]
  ]
};
$0.node;
const Da = Se($0), W0 = {
  name: "pause",
  size: 24,
  node: [
    ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
    ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
  ]
};
W0.node;
const ig = Se(W0), V0 = {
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
V0.node;
const lg = Se(V0), Z0 = {
  name: "percent",
  size: 24,
  node: [
    ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
    ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
  ]
};
Z0.node;
const ag = Se(Z0), Y0 = {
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
Y0.node;
const pi = Se(Y0), G0 = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
G0.node;
const mi = Se(G0), K0 = {
  name: "repeat-2",
  size: 24,
  node: [
    ["path", { d: "m2 9 3-3 3 3", key: "1ltn5i" }],
    ["path", { d: "M13 18H7a2 2 0 0 1-2-2V6", key: "1r6tfw" }],
    ["path", { d: "m22 15-3 3-3-3", key: "4rnwn2" }],
    ["path", { d: "M11 6h6a2 2 0 0 1 2 2v10", key: "2f72bc" }]
  ]
};
K0.node;
const So = Se(K0), X0 = {
  name: "rotate-ccw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]
};
X0.node;
const cg = Se(X0), Q0 = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
Q0.node;
const ns = Se(Q0), J0 = {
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
J0.node;
const em = Se(J0), tm = {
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
tm.node;
const Cd = Se(tm), nm = {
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
nm.node;
const xi = Se(nm), rm = {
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
rm.node;
const ug = Se(rm), sm = {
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
sm.node;
const dg = Se(sm), om = {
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
om.node;
const rc = Se(om), im = {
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
im.node;
const Nd = Se(im), lm = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ]
};
lm.node;
const fg = Se(lm), am = {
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
am.node;
const cm = Se(am), um = {
  name: "user-round",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
    ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }]
  ],
  aliases: ["user-2"]
};
um.node;
const uc = Se(um), dm = {
  name: "users",
  size: 24,
  node: [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
  ]
};
dm.node;
const Mo = Se(dm), fm = {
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
fm.node;
const Xu = Se(fm), hm = {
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
hm.node;
const sc = Se(hm), pm = {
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
pm.node;
const vi = Se(pm), mm = {
  name: "waves-horizontal",
  size: 24,
  node: [
    ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0", key: "8ddzzs" }],
    ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0", key: "1wj4st" }],
    ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0", key: "69x50u" }]
  ],
  aliases: ["waves"]
};
mm.node;
const hg = Se(mm), ym = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
ym.node;
const Rt = Se(ym), gm = {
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
gm.node;
const pg = Se(gm), mg = [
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
function yg() {
  return /* @__PURE__ */ n.jsx("div", { className: "theses-world", children: [0, 3, 6].map((r) => /* @__PURE__ */ n.jsx("div", { className: "theses-track", children: [0, 1, 2, 3].map((i) => /* @__PURE__ */ n.jsx("div", { className: "theses-group" + (i ? " theses-copy" : ""), "aria-hidden": !!i, children: mg.slice(r, r + 3).map(([a, o, c, d, p, m, y, g, v, x]) => /* @__PURE__ */ n.jsxs("article", { className: "thesis", children: [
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
      /* @__PURE__ */ n.jsx(xi, {}),
      /* @__PURE__ */ n.jsx(No, {})
    ] }),
    /* @__PURE__ */ n.jsxs("p", { children: [
      /* @__PURE__ */ n.jsx("strong", { children: p }),
      " ",
      m
    ] }),
    /* @__PURE__ */ n.jsxs("footer", { children: [
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx(To, {}),
        y
      ] }),
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx(So, {}),
        g
      ] }),
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx(Hn, {}),
        v
      ] }),
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx(wr, {}),
        x
      ] }),
      /* @__PURE__ */ n.jsxs("b", { children: [
        "Buy ",
        p.slice(1)
      ] })
    ] })
  ] }, o)) }, i)) }, r)) });
}
var Qu = { exports: {} }, Tn = {}, Ju = { exports: {} }, ed = {};
var y1;
function gg() {
  return y1 || (y1 = 1, (function(r) {
    function i(O, W) {
      var te = O.length;
      O.push(W);
      e: for (; 0 < te; ) {
        var S = te - 1 >>> 1, L = O[S];
        if (0 < c(L, W)) O[S] = W, O[te] = L, te = S;
        else break e;
      }
    }
    function a(O) {
      return O.length === 0 ? null : O[0];
    }
    function o(O) {
      if (O.length === 0) return null;
      var W = O[0], te = O.pop();
      if (te !== W) {
        O[0] = te;
        e: for (var S = 0, L = O.length, T = L >>> 1; S < T; ) {
          var B = 2 * (S + 1) - 1, Y = O[B], re = B + 1, se = O[re];
          if (0 > c(Y, te)) re < L && 0 > c(se, Y) ? (O[S] = se, O[re] = te, S = re) : (O[S] = Y, O[B] = te, S = B);
          else if (re < L && 0 > c(se, te)) O[S] = se, O[re] = te, S = re;
          else break e;
        }
      }
      return W;
    }
    function c(O, W) {
      var te = O.sortIndex - W.sortIndex;
      return te !== 0 ? te : O.id - W.id;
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
    var y = [], g = [], v = 1, x = null, k = 3, E = !1, C = !1, b = !1, M = typeof setTimeout == "function" ? setTimeout : null, F = typeof clearTimeout == "function" ? clearTimeout : null, G = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function H(O) {
      for (var W = a(g); W !== null; ) {
        if (W.callback === null) o(g);
        else if (W.startTime <= O) o(g), W.sortIndex = W.expirationTime, i(y, W);
        else break;
        W = a(g);
      }
    }
    function q(O) {
      if (b = !1, H(O), !C) if (a(y) !== null) C = !0, _(R);
      else {
        var W = a(g);
        W !== null && V(q, W.startTime - O);
      }
    }
    function R(O, W) {
      C = !1, b && (b = !1, F($), $ = -1), E = !0;
      var te = k;
      try {
        for (H(W), x = a(y); x !== null && (!(x.expirationTime > W) || O && !K()); ) {
          var S = x.callback;
          if (typeof S == "function") {
            x.callback = null, k = x.priorityLevel;
            var L = S(x.expirationTime <= W);
            W = r.unstable_now(), typeof L == "function" ? x.callback = L : x === a(y) && o(y), H(W);
          } else o(y);
          x = a(y);
        }
        if (x !== null) var T = !0;
        else {
          var B = a(g);
          B !== null && V(q, B.startTime - W), T = !1;
        }
        return T;
      } finally {
        x = null, k = te, E = !1;
      }
    }
    var J = !1, ne = null, $ = -1, Q = 5, z = -1;
    function K() {
      return !(r.unstable_now() - z < Q);
    }
    function Z() {
      if (ne !== null) {
        var O = r.unstable_now();
        z = O;
        var W = !0;
        try {
          W = ne(!0, O);
        } finally {
          W ? de() : (J = !1, ne = null);
        }
      } else J = !1;
    }
    var de;
    if (typeof G == "function") de = function() {
      G(Z);
    };
    else if (typeof MessageChannel < "u") {
      var ae = new MessageChannel(), I = ae.port2;
      ae.port1.onmessage = Z, de = function() {
        I.postMessage(null);
      };
    } else de = function() {
      M(Z, 0);
    };
    function _(O) {
      ne = O, J || (J = !0, de());
    }
    function V(O, W) {
      $ = M(function() {
        O(r.unstable_now());
      }, W);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, r.unstable_continueExecution = function() {
      C || E || (C = !0, _(R));
    }, r.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Q = 0 < O ? Math.floor(1e3 / O) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return k;
    }, r.unstable_getFirstCallbackNode = function() {
      return a(y);
    }, r.unstable_next = function(O) {
      switch (k) {
        case 1:
        case 2:
        case 3:
          var W = 3;
          break;
        default:
          W = k;
      }
      var te = k;
      k = W;
      try {
        return O();
      } finally {
        k = te;
      }
    }, r.unstable_pauseExecution = function() {
    }, r.unstable_requestPaint = function() {
    }, r.unstable_runWithPriority = function(O, W) {
      switch (O) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          O = 3;
      }
      var te = k;
      k = O;
      try {
        return W();
      } finally {
        k = te;
      }
    }, r.unstable_scheduleCallback = function(O, W, te) {
      var S = r.unstable_now();
      switch (typeof te == "object" && te !== null ? (te = te.delay, te = typeof te == "number" && 0 < te ? S + te : S) : te = S, O) {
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
      return L = te + L, O = { id: v++, callback: W, priorityLevel: O, startTime: te, expirationTime: L, sortIndex: -1 }, te > S ? (O.sortIndex = te, i(g, O), a(y) === null && O === a(g) && (b ? (F($), $ = -1) : b = !0, V(q, te - S))) : (O.sortIndex = L, i(y, O), C || E || (C = !0, _(R))), O;
    }, r.unstable_shouldYield = K, r.unstable_wrapCallback = function(O) {
      var W = k;
      return function() {
        var te = k;
        k = W;
        try {
          return O.apply(this, arguments);
        } finally {
          k = te;
        }
      };
    };
  })(ed)), ed;
}
var g1;
function xg() {
  return g1 || (g1 = 1, Ju.exports = gg()), Ju.exports;
}
var x1;
function vg() {
  if (x1) return Tn;
  x1 = 1;
  var r = Dd(), i = xg();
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
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), y = Object.prototype.hasOwnProperty, g = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, x = {};
  function k(e) {
    return y.call(x, e) ? !0 : y.call(v, e) ? !1 : g.test(e) ? x[e] = !0 : (v[e] = !0, !1);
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
  var M = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    M[e] = new b(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    M[t] = new b(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    M[e] = new b(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    M[e] = new b(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    M[e] = new b(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    M[e] = new b(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    M[e] = new b(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    M[e] = new b(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    M[e] = new b(e, 5, !1, e.toLowerCase(), null, !1, !1);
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
    M[t] = new b(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(F, G);
    M[t] = new b(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(F, G);
    M[t] = new b(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    M[e] = new b(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), M.xlinkHref = new b("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    M[e] = new b(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function H(e, t, s, l) {
    var u = M.hasOwnProperty(t) ? M[t] : null;
    (u !== null ? u.type !== 0 : l || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (C(t, s, u, l) && (s = null), l || u === null ? k(t) && (s === null ? e.removeAttribute(t) : e.setAttribute(t, "" + s)) : u.mustUseProperty ? e[u.propertyName] = s === null ? u.type === 3 ? !1 : "" : s : (t = u.attributeName, l = u.attributeNamespace, s === null ? e.removeAttribute(t) : (u = u.type, s = u === 3 || u === 4 && s === !0 ? "" : "" + s, l ? e.setAttributeNS(l, t, s) : e.setAttribute(t, s))));
  }
  var q = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, R = /* @__PURE__ */ Symbol.for("react.element"), J = /* @__PURE__ */ Symbol.for("react.portal"), ne = /* @__PURE__ */ Symbol.for("react.fragment"), $ = /* @__PURE__ */ Symbol.for("react.strict_mode"), Q = /* @__PURE__ */ Symbol.for("react.profiler"), z = /* @__PURE__ */ Symbol.for("react.provider"), K = /* @__PURE__ */ Symbol.for("react.context"), Z = /* @__PURE__ */ Symbol.for("react.forward_ref"), de = /* @__PURE__ */ Symbol.for("react.suspense"), ae = /* @__PURE__ */ Symbol.for("react.suspense_list"), I = /* @__PURE__ */ Symbol.for("react.memo"), _ = /* @__PURE__ */ Symbol.for("react.lazy"), V = /* @__PURE__ */ Symbol.for("react.offscreen"), O = Symbol.iterator;
  function W(e) {
    return e === null || typeof e != "object" ? null : (e = O && e[O] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var te = Object.assign, S;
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
  var T = !1;
  function B(e, t) {
    if (!e || T) return "";
    T = !0;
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
        } catch (oe) {
          var l = oe;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (oe) {
          l = oe;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (oe) {
          l = oe;
        }
        e();
      }
    } catch (oe) {
      if (oe && l && typeof oe.stack == "string") {
        for (var u = oe.stack.split(`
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
      T = !1, Error.prepareStackTrace = s;
    }
    return (e = e ? e.displayName || e.name : "") ? L(e) : "";
  }
  function Y(e) {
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
      case ne:
        return "Fragment";
      case J:
        return "Portal";
      case Q:
        return "Profiler";
      case $:
        return "StrictMode";
      case de:
        return "Suspense";
      case ae:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case K:
        return (e.displayName || "Context") + ".Consumer";
      case z:
        return (e._context.displayName || "Context") + ".Provider";
      case Z:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case I:
        return t = e.displayName || null, t !== null ? t : re(e.type) || "Memo";
      case _:
        t = e._payload, e = e._init;
        try {
          return re(e(t));
        } catch {
        }
    }
    return null;
  }
  function se(e) {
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
        return t === $ ? "StrictMode" : "Mode";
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
  function ue(e) {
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
  function ye(e) {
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
    e._valueTracker || (e._valueTracker = ye(e));
  }
  function _e(e) {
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
    return te({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: s ?? e._wrapperState.initialChecked });
  }
  function je(e, t) {
    var s = t.defaultValue == null ? "" : t.defaultValue, l = t.checked != null ? t.checked : t.defaultChecked;
    s = ue(t.value != null ? t.value : s), e._wrapperState = { initialChecked: l, initialValue: s, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Ee(e, t) {
    t = t.checked, t != null && H(e, "checked", t, !1);
  }
  function Ce(e, t) {
    Ee(e, t);
    var s = ue(t.value), l = t.type;
    if (s != null) l === "number" ? (s === 0 && e.value === "" || e.value != s) && (e.value = "" + s) : e.value !== "" + s && (e.value = "" + s);
    else if (l === "submit" || l === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? ze(e, t.type, s) : t.hasOwnProperty("defaultValue") && ze(e, t.type, ue(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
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
      for (s = "" + ue(s), t = null, u = 0; u < e.length; u++) {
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
    return te({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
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
    e._wrapperState = { initialValue: ue(s) };
  }
  function tt(e, t) {
    var s = ue(t.value), l = ue(t.defaultValue);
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
  var rs = te({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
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
  var qn = null, _n = null, cr = null;
  function $n(e) {
    if (e = Yi(e)) {
      if (typeof qn != "function") throw Error(a(280));
      var t = e.stateNode;
      t && (t = Ql(t), qn(e.stateNode, e.type, t));
    }
  }
  function ss(e) {
    _n ? cr ? cr.push(e) : cr = [e] : _n = e;
  }
  function nn() {
    if (_n) {
      var e = _n, t = cr;
      if (cr = _n = null, $n(e), t) for (e = 0; e < t.length; e++) $n(t[e]);
    }
  }
  function mn(e, t) {
    return e(t);
  }
  function yn() {
  }
  var Fs = !1;
  function os(e, t, s) {
    if (Fs) return e(t, s);
    Fs = !0;
    try {
      return mn(e, t, s);
    } finally {
      Fs = !1, (_n !== null || cr !== null) && (yn(), nn());
    }
  }
  function Kt(e, t) {
    var s = e.stateNode;
    if (s === null) return null;
    var l = Ql(s);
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
    var oe = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(s, oe);
    } catch (pe) {
      this.onError(pe);
    }
  }
  var gn = !1, zn = null, Vn = !1, dr = null, Us = { onError: function(e) {
    gn = !0, zn = e;
  } };
  function fr(e, t, s, l, u, h, w, N, D) {
    gn = !1, zn = null, An.apply(Us, arguments);
  }
  function Fr(e, t, s, l, u, h, w, N, D) {
    if (fr.apply(this, arguments), gn) {
      if (gn) {
        var oe = zn;
        gn = !1, zn = null;
      } else throw Error(a(198));
      Vn || (Vn = !0, dr = oe);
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
  function ie(e) {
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
  var vn = i.unstable_scheduleCallback, bt = i.unstable_cancelCallback, is = i.unstable_shouldYield, rn = i.unstable_requestPaint, We = i.unstable_now, Zn = i.unstable_getCurrentPriorityLevel, Sr = i.unstable_ImmediatePriority, _o = i.unstable_UserBlockingPriority, ls = i.unstable_NormalPriority, Ao = i.unstable_LowPriority, _l = i.unstable_IdlePriority, zo = null, wn = null;
  function wc(e) {
    if (wn && typeof wn.onCommitFiberRoot == "function") try {
      wn.onCommitFiberRoot(zo, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Wt = Math.clz32 ? Math.clz32 : Ei, Al = Math.log, zl = Math.LN2;
  function Ei(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Al(e) / zl | 0) | 0;
  }
  var Hs = 64, qs = 4194304;
  function $s(e) {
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
      N !== 0 ? l = $s(N) : (h &= w, h !== 0 && (l = $s(h)));
    } else w = s & ~u, w !== 0 ? l = $s(w) : h !== 0 && (l = $s(h));
    if (l === 0) return 0;
    if (t !== 0 && t !== l && (t & u) === 0 && (u = l & -l, h = t & -t, u >= h || u === 16 && (h & 4194240) !== 0)) return t;
    if ((l & 4) !== 0 && (l |= s & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= l; 0 < t; ) s = 31 - Wt(t), u = 1 << s, l |= e[s], t &= ~u;
    return l;
  }
  function cf(e, t) {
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
  function kc(e, t) {
    for (var s = e.suspendedLanes, l = e.pingedLanes, u = e.expirationTimes, h = e.pendingLanes; 0 < h; ) {
      var w = 31 - Wt(h), N = 1 << w, D = u[w];
      D === -1 ? ((N & s) === 0 || (N & l) !== 0) && (u[w] = cf(N, t)) : D <= t && (e.expiredLanes |= N), h &= ~N;
    }
  }
  function Ws(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function cs() {
    var e = Hs;
    return Hs <<= 1, (Hs & 4194240) === 0 && (Hs = 64), e;
  }
  function Bo(e) {
    for (var t = [], s = 0; 31 > s; s++) t.push(e);
    return t;
  }
  function Yn(e, t, s) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Wt(t), e[t] = s;
  }
  function Vs(e, t) {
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
  function Zs(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Ur, Hr, Ci, Ni, Po, Ti = !1, us = [], Pn = null, Er = null, Cr = null, qr = /* @__PURE__ */ new Map(), Nr = /* @__PURE__ */ new Map(), Pt = [], Tr = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Ys(e, t) {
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
    return e === null || e.nativeEvent !== h ? (e = { blockedOn: t, domEventName: s, eventSystemFlags: l, nativeEvent: h, targetContainers: [u] }, t !== null && (t = Yi(t), t !== null && Hr(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function Gs(e, t, s, l, u) {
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
    var t = lo(e.target);
    if (t !== null) {
      var s = xn(t);
      if (s !== null) {
        if (t = s.tag, t === 13) {
          if (t = ie(s), t !== null) {
            e.blockedOn = t, Po(e.priority, function() {
              Ci(s);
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
      } else return t = Yi(s), t !== null && Hr(t), e.blockedOn = s, !1;
      t.shift();
    }
    return !0;
  }
  function Ks(e, t, s) {
    fs(e) && s.delete(t);
  }
  function jc() {
    Ti = !1, Pn !== null && fs(Pn) && (Pn = null), Er !== null && fs(Er) && (Er = null), Cr !== null && fs(Cr) && (Cr = null), qr.forEach(Ks), Nr.forEach(Ks);
  }
  function hs(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ti || (Ti = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, jc)));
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
  var kn = q.ReactCurrentBatchConfig, ms = !0;
  function Bl(e, t, s, l) {
    var u = ct, h = kn.transition;
    kn.transition = null;
    try {
      ct = 1, Do(e, t, s, l);
    } finally {
      ct = u, kn.transition = h;
    }
  }
  function bc(e, t, s, l) {
    var u = ct, h = kn.transition;
    kn.transition = null;
    try {
      ct = 4, Do(e, t, s, l);
    } finally {
      ct = u, kn.transition = h;
    }
  }
  function Do(e, t, s, l) {
    if (ms) {
      var u = Dt(e, t, s, l);
      if (u === null) Pc(e, t, l, Xs, s), Ys(e, l);
      else if (Gs(u, e, t, s, l)) l.stopPropagation();
      else if (Ys(e, l), t & 4 && -1 < Tr.indexOf(e)) {
        for (; u !== null; ) {
          var h = Yi(u);
          if (h !== null && Ur(h), h = Dt(e, t, s, l), h === null && Pc(e, t, l, Xs, s), h === u) break;
          u = h;
        }
        u !== null && l.stopPropagation();
      } else Pc(e, t, l, null, s);
    }
  }
  var Xs = null;
  function Dt(e, t, s, l) {
    if (Xs = null, e = br(l), e = lo(e), e !== null) if (t = xn(e), t === null) e = null;
    else if (s = t.tag, s === 13) {
      if (e = ie(t), e !== null) return e;
      e = null;
    } else if (s === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Xs = e, null;
  }
  function Mi(e) {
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
          case _o:
            return 4;
          case ls:
          case Ao:
            return 16;
          case _l:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Kn = null, Li = null, Qs = null;
  function Pl() {
    if (Qs) return Qs;
    var e, t = Li, s = t.length, l, u = "value" in Kn ? Kn.value : Kn.textContent, h = u.length;
    for (e = 0; e < s && t[e] === u[e]; e++) ;
    var w = s - e;
    for (l = 1; l <= w && t[s - l] === u[h - l]; l++) ;
    return Qs = u.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Mr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Js() {
    return !0;
  }
  function Dl() {
    return !1;
  }
  function sn(e) {
    function t(s, l, u, h, w) {
      this._reactName = s, this._targetInst = u, this.type = l, this.nativeEvent = h, this.target = w, this.currentTarget = null;
      for (var N in e) e.hasOwnProperty(N) && (s = e[N], this[N] = s ? s(h) : h[N]);
      return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? Js : Dl, this.isPropagationStopped = Dl, this;
    }
    return te(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var s = this.nativeEvent;
      s && (s.preventDefault ? s.preventDefault() : typeof s.returnValue != "unknown" && (s.returnValue = !1), this.isDefaultPrevented = Js);
    }, stopPropagation: function() {
      var s = this.nativeEvent;
      s && (s.stopPropagation ? s.stopPropagation() : typeof s.cancelBubble != "unknown" && (s.cancelBubble = !0), this.isPropagationStopped = Js);
    }, persist: function() {
    }, isPersistent: Js }), t;
  }
  var jn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Tt = sn(jn), ys = te({}, jn, { view: 0, detail: 0 }), Ri = sn(ys), Oo, Dn, $r, eo = te({}, ys, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: On, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== $r && ($r && e.type === "mousemove" ? (Oo = e.screenX - $r.screenX, Dn = e.screenY - $r.screenY) : Dn = Oo = 0, $r = e), Oo);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Dn;
  } }), to = sn(eo), Ol = te({}, eo, { dataTransfer: 0 }), Il = sn(Ol), no = te({}, ys, { relatedTarget: 0 }), _i = sn(no), ro = te({}, jn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Lr = sn(ro), Wr = te({}, jn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Fl = sn(Wr), Ai = te({}, jn, { data: 0 }), Io = sn(Ai), Sc = {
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
  }, zi = {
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
  }, Ec = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Fo(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Ec[e]) ? !!t[e] : !1;
  }
  function On() {
    return Fo;
  }
  var Cc = te({}, ys, { key: function(e) {
    if (e.key) {
      var t = Sc[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Mr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? zi[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: On, charCode: function(e) {
    return e.type === "keypress" ? Mr(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Mr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), hr = sn(Cc), Bi = te({}, eo, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Uo = sn(Bi), Pi = te({}, ys, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: On }), Xn = sn(Pi), Di = te({}, jn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Nc = sn(Di), Ul = te({}, eo, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Hl = sn(Ul), ql = [9, 13, 27, 32], Oi = m && "CompositionEvent" in window, so = null;
  m && "documentMode" in document && (so = document.documentMode);
  var Ii = m && "TextEvent" in window && !so, $l = m && (!Oi || so && 8 < so && 11 >= so), Fi = " ", Ho = !1;
  function qo(e, t) {
    switch (e) {
      case "keyup":
        return ql.indexOf(t.keyCode) !== -1;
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
  function Ui(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Rr = !1;
  function $o(e, t) {
    switch (e) {
      case "compositionend":
        return Ui(t);
      case "keypress":
        return t.which !== 32 ? null : (Ho = !0, Fi);
      case "textInput":
        return e = t.data, e === Fi && Ho ? null : e;
      default:
        return null;
    }
  }
  function Tc(e, t) {
    if (Rr) return e === "compositionend" || !Oi && qo(e, t) ? (e = Pl(), Qs = Li = Kn = null, Rr = !1, e) : null;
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
        return $l && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Wl = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Wo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Wl[e.type] : t === "textarea";
  }
  function Hi(e, t, s, l) {
    ss(l), t = Gl(t, "onChange"), 0 < t.length && (s = new Tt("onChange", "change", null, s, l), e.push({ event: s, listeners: t }));
  }
  var gs = null, f = null;
  function j(e) {
    kf(e, 0);
  }
  function P(e) {
    var t = Ko(e);
    if (_e(t)) return e;
  }
  function le(e, t) {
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
    gs && (gs.detachEvent("onpropertychange", Ge), f = gs = null);
  }
  function Ge(e) {
    if (e.propertyName === "value" && P(f)) {
      var t = [];
      Hi(t, f, e, br(e)), os(j, t);
    }
  }
  function ut(e, t, s) {
    e === "focusin" ? (Ye(), gs = t, f = s, gs.attachEvent("onpropertychange", Ge)) : e === "focusout" && Ye();
  }
  function yt(e) {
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
      if (!y.call(t, u) || !it(e[u], t[u])) return !1;
    }
    return !0;
  }
  function oo(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function io(e, t) {
    var s = oo(e);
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
      s = oo(s);
    }
  }
  function uf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? uf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function df() {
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
  function Mc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function A2(e) {
    var t = df(), s = e.focusedElem, l = e.selectionRange;
    if (t !== s && s && s.ownerDocument && uf(s.ownerDocument.documentElement, s)) {
      if (l !== null && Mc(s)) {
        if (t = l.start, e = l.end, e === void 0 && (e = t), "selectionStart" in s) s.selectionStart = t, s.selectionEnd = Math.min(e, s.value.length);
        else if (e = (t = s.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var u = s.textContent.length, h = Math.min(l.start, u);
          l = l.end === void 0 ? h : Math.min(l.end, u), !e.extend && h > l && (u = l, l = h, h = u), u = io(s, h);
          var w = io(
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
  var z2 = m && "documentMode" in document && 11 >= document.documentMode, Vo = null, Lc = null, qi = null, Rc = !1;
  function ff(e, t, s) {
    var l = s.window === s ? s.document : s.nodeType === 9 ? s : s.ownerDocument;
    Rc || Vo == null || Vo !== xe(l) || (l = Vo, "selectionStart" in l && Mc(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = { anchorNode: l.anchorNode, anchorOffset: l.anchorOffset, focusNode: l.focusNode, focusOffset: l.focusOffset }), qi && Ot(qi, l) || (qi = l, l = Gl(Lc, "onSelect"), 0 < l.length && (t = new Tt("onSelect", "select", null, t, s), e.push({ event: t, listeners: l }), t.target = Vo)));
  }
  function Vl(e, t) {
    var s = {};
    return s[e.toLowerCase()] = t.toLowerCase(), s["Webkit" + e] = "webkit" + t, s["Moz" + e] = "moz" + t, s;
  }
  var Zo = { animationend: Vl("Animation", "AnimationEnd"), animationiteration: Vl("Animation", "AnimationIteration"), animationstart: Vl("Animation", "AnimationStart"), transitionend: Vl("Transition", "TransitionEnd") }, _c = {}, hf = {};
  m && (hf = document.createElement("div").style, "AnimationEvent" in window || (delete Zo.animationend.animation, delete Zo.animationiteration.animation, delete Zo.animationstart.animation), "TransitionEvent" in window || delete Zo.transitionend.transition);
  function Zl(e) {
    if (_c[e]) return _c[e];
    if (!Zo[e]) return e;
    var t = Zo[e], s;
    for (s in t) if (t.hasOwnProperty(s) && s in hf) return _c[e] = t[s];
    return e;
  }
  var pf = Zl("animationend"), mf = Zl("animationiteration"), yf = Zl("animationstart"), gf = Zl("transitionend"), xf = /* @__PURE__ */ new Map(), vf = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function xs(e, t) {
    xf.set(e, t), d(t, [e]);
  }
  for (var Ac = 0; Ac < vf.length; Ac++) {
    var zc = vf[Ac], B2 = zc.toLowerCase(), P2 = zc[0].toUpperCase() + zc.slice(1);
    xs(B2, "on" + P2);
  }
  xs(pf, "onAnimationEnd"), xs(mf, "onAnimationIteration"), xs(yf, "onAnimationStart"), xs("dblclick", "onDoubleClick"), xs("focusin", "onFocus"), xs("focusout", "onBlur"), xs(gf, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var $i = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), D2 = new Set("cancel close invalid load scroll toggle".split(" ").concat($i));
  function wf(e, t, s) {
    var l = e.type || "unknown-event";
    e.currentTarget = s, Fr(l, t, void 0, e), e.currentTarget = null;
  }
  function kf(e, t) {
    t = (t & 4) !== 0;
    for (var s = 0; s < e.length; s++) {
      var l = e[s], u = l.event;
      l = l.listeners;
      e: {
        var h = void 0;
        if (t) for (var w = l.length - 1; 0 <= w; w--) {
          var N = l[w], D = N.instance, oe = N.currentTarget;
          if (N = N.listener, D !== h && u.isPropagationStopped()) break e;
          wf(u, N, oe), h = D;
        }
        else for (w = 0; w < l.length; w++) {
          if (N = l[w], D = N.instance, oe = N.currentTarget, N = N.listener, D !== h && u.isPropagationStopped()) break e;
          wf(u, N, oe), h = D;
        }
      }
    }
    if (Vn) throw e = dr, Vn = !1, dr = null, e;
  }
  function kt(e, t) {
    var s = t[Hc];
    s === void 0 && (s = t[Hc] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    s.has(l) || (jf(t, e, 2, !1), s.add(l));
  }
  function Bc(e, t, s) {
    var l = 0;
    t && (l |= 4), jf(s, e, l, t);
  }
  var Yl = "_reactListening" + Math.random().toString(36).slice(2);
  function Wi(e) {
    if (!e[Yl]) {
      e[Yl] = !0, o.forEach(function(s) {
        s !== "selectionchange" && (D2.has(s) || Bc(s, !1, e), Bc(s, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Yl] || (t[Yl] = !0, Bc("selectionchange", !1, t));
    }
  }
  function jf(e, t, s, l) {
    switch (Mi(t)) {
      case 1:
        var u = Bl;
        break;
      case 4:
        u = bc;
        break;
      default:
        u = Do;
    }
    s = u.bind(null, t, s, e), u = void 0, !ur || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), l ? u !== void 0 ? e.addEventListener(t, s, { capture: !0, passive: u }) : e.addEventListener(t, s, !0) : u !== void 0 ? e.addEventListener(t, s, { passive: u }) : e.addEventListener(t, s, !1);
  }
  function Pc(e, t, s, l, u) {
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
          if (w = lo(N), w === null) return;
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
      var oe = h, pe = br(s), ge = [];
      e: {
        var he = xf.get(e);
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
              Ae = "focus", Le = _i;
              break;
            case "focusout":
              Ae = "blur", Le = _i;
              break;
            case "beforeblur":
            case "afterblur":
              Le = _i;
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
              Le = to;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Le = Il;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Le = Xn;
              break;
            case pf:
            case mf:
            case yf:
              Le = Lr;
              break;
            case gf:
              Le = Nc;
              break;
            case "scroll":
              Le = Ri;
              break;
            case "wheel":
              Le = Hl;
              break;
            case "copy":
            case "cut":
            case "paste":
              Le = Fl;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Le = Uo;
          }
          var Pe = (t & 4) !== 0, At = !Pe && e === "scroll", X = Pe ? he !== null ? he + "Capture" : null : he;
          Pe = [];
          for (var U = oe, ee; U !== null; ) {
            ee = U;
            var we = ee.stateNode;
            if (ee.tag === 5 && we !== null && (ee = we, X !== null && (we = Kt(U, X), we != null && Pe.push(Vi(U, we, ee)))), At) break;
            U = U.return;
          }
          0 < Pe.length && (he = new Le(he, Ae, null, s, pe), ge.push({ event: he, listeners: Pe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (he = e === "mouseover" || e === "pointerover", Le = e === "mouseout" || e === "pointerout", he && s !== tn && (Ae = s.relatedTarget || s.fromElement) && (lo(Ae) || Ae[Vr])) break e;
          if ((Le || he) && (he = pe.window === pe ? pe : (he = pe.ownerDocument) ? he.defaultView || he.parentWindow : window, Le ? (Ae = s.relatedTarget || s.toElement, Le = oe, Ae = Ae ? lo(Ae) : null, Ae !== null && (At = xn(Ae), Ae !== At || Ae.tag !== 5 && Ae.tag !== 6) && (Ae = null)) : (Le = null, Ae = oe), Le !== Ae)) {
            if (Pe = to, we = "onMouseLeave", X = "onMouseEnter", U = "mouse", (e === "pointerout" || e === "pointerover") && (Pe = Uo, we = "onPointerLeave", X = "onPointerEnter", U = "pointer"), At = Le == null ? he : Ko(Le), ee = Ae == null ? he : Ko(Ae), he = new Pe(we, U + "leave", Le, s, pe), he.target = At, he.relatedTarget = ee, we = null, lo(pe) === oe && (Pe = new Pe(X, U + "enter", Ae, s, pe), Pe.target = ee, Pe.relatedTarget = At, we = Pe), At = we, Le && Ae) t: {
              for (Pe = Le, X = Ae, U = 0, ee = Pe; ee; ee = Yo(ee)) U++;
              for (ee = 0, we = X; we; we = Yo(we)) ee++;
              for (; 0 < U - ee; ) Pe = Yo(Pe), U--;
              for (; 0 < ee - U; ) X = Yo(X), ee--;
              for (; U--; ) {
                if (Pe === X || X !== null && Pe === X.alternate) break t;
                Pe = Yo(Pe), X = Yo(X);
              }
              Pe = null;
            }
            else Pe = null;
            Le !== null && bf(ge, he, Le, Pe, !1), Ae !== null && At !== null && bf(ge, At, Ae, Pe, !0);
          }
        }
        e: {
          if (he = oe ? Ko(oe) : window, Le = he.nodeName && he.nodeName.toLowerCase(), Le === "select" || Le === "input" && he.type === "file") var Oe = le;
          else if (Wo(he)) if (ve) Oe = ft;
          else {
            Oe = yt;
            var qe = ut;
          }
          else (Le = he.nodeName) && Le.toLowerCase() === "input" && (he.type === "checkbox" || he.type === "radio") && (Oe = Vt);
          if (Oe && (Oe = Oe(e, oe))) {
            Hi(ge, Oe, s, pe);
            break e;
          }
          qe && qe(e, he, oe), e === "focusout" && (qe = he._wrapperState) && qe.controlled && he.type === "number" && ze(he, "number", he.value);
        }
        switch (qe = oe ? Ko(oe) : window, e) {
          case "focusin":
            (Wo(qe) || qe.contentEditable === "true") && (Vo = qe, Lc = oe, qi = null);
            break;
          case "focusout":
            qi = Lc = Vo = null;
            break;
          case "mousedown":
            Rc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Rc = !1, ff(ge, s, pe);
            break;
          case "selectionchange":
            if (z2) break;
          case "keydown":
          case "keyup":
            ff(ge, s, pe);
        }
        var $e;
        if (Oi) e: {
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
        else Rr ? qo(e, s) && (Ke = "onCompositionEnd") : e === "keydown" && s.keyCode === 229 && (Ke = "onCompositionStart");
        Ke && ($l && s.locale !== "ko" && (Rr || Ke !== "onCompositionStart" ? Ke === "onCompositionEnd" && Rr && ($e = Pl()) : (Kn = pe, Li = "value" in Kn ? Kn.value : Kn.textContent, Rr = !0)), qe = Gl(oe, Ke), 0 < qe.length && (Ke = new Io(Ke, e, null, s, pe), ge.push({ event: Ke, listeners: qe }), $e ? Ke.data = $e : ($e = Ui(s), $e !== null && (Ke.data = $e)))), ($e = Ii ? $o(e, s) : Tc(e, s)) && (oe = Gl(oe, "onBeforeInput"), 0 < oe.length && (pe = new Io("onBeforeInput", "beforeinput", null, s, pe), ge.push({ event: pe, listeners: oe }), pe.data = $e));
      }
      kf(ge, t);
    });
  }
  function Vi(e, t, s) {
    return { instance: e, listener: t, currentTarget: s };
  }
  function Gl(e, t) {
    for (var s = t + "Capture", l = []; e !== null; ) {
      var u = e, h = u.stateNode;
      u.tag === 5 && h !== null && (u = h, h = Kt(e, s), h != null && l.unshift(Vi(e, h, u)), h = Kt(e, t), h != null && l.push(Vi(e, h, u))), e = e.return;
    }
    return l;
  }
  function Yo(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function bf(e, t, s, l, u) {
    for (var h = t._reactName, w = []; s !== null && s !== l; ) {
      var N = s, D = N.alternate, oe = N.stateNode;
      if (D !== null && D === l) break;
      N.tag === 5 && oe !== null && (N = oe, u ? (D = Kt(s, h), D != null && w.unshift(Vi(s, D, N))) : u || (D = Kt(s, h), D != null && w.push(Vi(s, D, N)))), s = s.return;
    }
    w.length !== 0 && e.push({ event: t, listeners: w });
  }
  var O2 = /\r\n?/g, I2 = /\u0000|\uFFFD/g;
  function Sf(e) {
    return (typeof e == "string" ? e : "" + e).replace(O2, `
`).replace(I2, "");
  }
  function Kl(e, t, s) {
    if (t = Sf(t), Sf(e) !== t && s) throw Error(a(425));
  }
  function Xl() {
  }
  var Dc = null, Oc = null;
  function Ic(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Fc = typeof setTimeout == "function" ? setTimeout : void 0, F2 = typeof clearTimeout == "function" ? clearTimeout : void 0, Ef = typeof Promise == "function" ? Promise : void 0, U2 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ef < "u" ? function(e) {
    return Ef.resolve(null).then(e).catch(H2);
  } : Fc;
  function H2(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Uc(e, t) {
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
  function Cf(e) {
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
  var Go = Math.random().toString(36).slice(2), _r = "__reactFiber$" + Go, Zi = "__reactProps$" + Go, Vr = "__reactContainer$" + Go, Hc = "__reactEvents$" + Go, q2 = "__reactListeners$" + Go, $2 = "__reactHandles$" + Go;
  function lo(e) {
    var t = e[_r];
    if (t) return t;
    for (var s = e.parentNode; s; ) {
      if (t = s[Vr] || s[_r]) {
        if (s = t.alternate, t.child !== null || s !== null && s.child !== null) for (e = Cf(e); e !== null; ) {
          if (s = e[_r]) return s;
          e = Cf(e);
        }
        return t;
      }
      e = s, s = e.parentNode;
    }
    return null;
  }
  function Yi(e) {
    return e = e[_r] || e[Vr], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Ko(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(a(33));
  }
  function Ql(e) {
    return e[Zi] || null;
  }
  var qc = [], Xo = -1;
  function ws(e) {
    return { current: e };
  }
  function jt(e) {
    0 > Xo || (e.current = qc[Xo], qc[Xo] = null, Xo--);
  }
  function vt(e, t) {
    Xo++, qc[Xo] = e.current, e.current = t;
  }
  var ks = {}, on = ws(ks), bn = ws(!1), ao = ks;
  function Qo(e, t) {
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
  function Jl() {
    jt(bn), jt(on);
  }
  function Nf(e, t, s) {
    if (on.current !== ks) throw Error(a(168));
    vt(on, t), vt(bn, s);
  }
  function Tf(e, t, s) {
    var l = e.stateNode;
    if (t = t.childContextTypes, typeof l.getChildContext != "function") return s;
    l = l.getChildContext();
    for (var u in l) if (!(u in t)) throw Error(a(108, se(e) || "Unknown", u));
    return te({}, s, l);
  }
  function ea(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || ks, ao = on.current, vt(on, e), vt(bn, bn.current), !0;
  }
  function Mf(e, t, s) {
    var l = e.stateNode;
    if (!l) throw Error(a(169));
    s ? (e = Tf(e, t, ao), l.__reactInternalMemoizedMergedChildContext = e, jt(bn), jt(on), vt(on, e)) : jt(bn), vt(bn, s);
  }
  var Zr = null, ta = !1, $c = !1;
  function Lf(e) {
    Zr === null ? Zr = [e] : Zr.push(e);
  }
  function W2(e) {
    ta = !0, Lf(e);
  }
  function js() {
    if (!$c && Zr !== null) {
      $c = !0;
      var e = 0, t = ct;
      try {
        var s = Zr;
        for (ct = 1; e < s.length; e++) {
          var l = s[e];
          do
            l = l(!0);
          while (l !== null);
        }
        Zr = null, ta = !1;
      } catch (u) {
        throw Zr !== null && (Zr = Zr.slice(e + 1)), vn(Sr, js), u;
      } finally {
        ct = t, $c = !1;
      }
    }
    return null;
  }
  var Jo = [], ei = 0, na = null, ra = 0, Qn = [], Jn = 0, co = null, Yr = 1, Gr = "";
  function uo(e, t) {
    Jo[ei++] = ra, Jo[ei++] = na, na = e, ra = t;
  }
  function Rf(e, t, s) {
    Qn[Jn++] = Yr, Qn[Jn++] = Gr, Qn[Jn++] = co, co = e;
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
  function Wc(e) {
    e.return !== null && (uo(e, 1), Rf(e, 1, 0));
  }
  function Vc(e) {
    for (; e === na; ) na = Jo[--ei], Jo[ei] = null, ra = Jo[--ei], Jo[ei] = null;
    for (; e === co; ) co = Qn[--Jn], Qn[Jn] = null, Gr = Qn[--Jn], Qn[Jn] = null, Yr = Qn[--Jn], Qn[Jn] = null;
  }
  var In = null, Fn = null, St = !1, pr = null;
  function _f(e, t) {
    var s = rr(5, null, null, 0);
    s.elementType = "DELETED", s.stateNode = t, s.return = e, t = e.deletions, t === null ? (e.deletions = [s], e.flags |= 16) : t.push(s);
  }
  function Af(e, t) {
    switch (e.tag) {
      case 5:
        var s = e.type;
        return t = t.nodeType !== 1 || s.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, In = e, Fn = vs(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, In = e, Fn = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (s = co !== null ? { id: Yr, overflow: Gr } : null, e.memoizedState = { dehydrated: t, treeContext: s, retryLane: 1073741824 }, s = rr(18, null, null, 0), s.stateNode = t, s.return = e, e.child = s, In = e, Fn = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Zc(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Yc(e) {
    if (St) {
      var t = Fn;
      if (t) {
        var s = t;
        if (!Af(e, t)) {
          if (Zc(e)) throw Error(a(418));
          t = vs(s.nextSibling);
          var l = In;
          t && Af(e, t) ? _f(l, s) : (e.flags = e.flags & -4097 | 2, St = !1, In = e);
        }
      } else {
        if (Zc(e)) throw Error(a(418));
        e.flags = e.flags & -4097 | 2, St = !1, In = e;
      }
    }
  }
  function zf(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    In = e;
  }
  function sa(e) {
    if (e !== In) return !1;
    if (!St) return zf(e), St = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ic(e.type, e.memoizedProps)), t && (t = Fn)) {
      if (Zc(e)) throw Bf(), Error(a(418));
      for (; t; ) _f(e, t), t = vs(t.nextSibling);
    }
    if (zf(e), e.tag === 13) {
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
  function Bf() {
    for (var e = Fn; e; ) e = vs(e.nextSibling);
  }
  function ti() {
    Fn = In = null, St = !1;
  }
  function Gc(e) {
    pr === null ? pr = [e] : pr.push(e);
  }
  var V2 = q.ReactCurrentBatchConfig;
  function Gi(e, t, s) {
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
  function oa(e, t) {
    throw e = Object.prototype.toString.call(t), Error(a(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Pf(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Df(e) {
    function t(X, U) {
      if (e) {
        var ee = X.deletions;
        ee === null ? (X.deletions = [U], X.flags |= 16) : ee.push(U);
      }
    }
    function s(X, U) {
      if (!e) return null;
      for (; U !== null; ) t(X, U), U = U.sibling;
      return null;
    }
    function l(X, U) {
      for (X = /* @__PURE__ */ new Map(); U !== null; ) U.key !== null ? X.set(U.key, U) : X.set(U.index, U), U = U.sibling;
      return X;
    }
    function u(X, U) {
      return X = Ls(X, U), X.index = 0, X.sibling = null, X;
    }
    function h(X, U, ee) {
      return X.index = ee, e ? (ee = X.alternate, ee !== null ? (ee = ee.index, ee < U ? (X.flags |= 2, U) : ee) : (X.flags |= 2, U)) : (X.flags |= 1048576, U);
    }
    function w(X) {
      return e && X.alternate === null && (X.flags |= 2), X;
    }
    function N(X, U, ee, we) {
      return U === null || U.tag !== 6 ? (U = Fu(ee, X.mode, we), U.return = X, U) : (U = u(U, ee), U.return = X, U);
    }
    function D(X, U, ee, we) {
      var Oe = ee.type;
      return Oe === ne ? pe(X, U, ee.props.children, we, ee.key) : U !== null && (U.elementType === Oe || typeof Oe == "object" && Oe !== null && Oe.$$typeof === _ && Pf(Oe) === U.type) ? (we = u(U, ee.props), we.ref = Gi(X, U, ee), we.return = X, we) : (we = Ma(ee.type, ee.key, ee.props, null, X.mode, we), we.ref = Gi(X, U, ee), we.return = X, we);
    }
    function oe(X, U, ee, we) {
      return U === null || U.tag !== 4 || U.stateNode.containerInfo !== ee.containerInfo || U.stateNode.implementation !== ee.implementation ? (U = Uu(ee, X.mode, we), U.return = X, U) : (U = u(U, ee.children || []), U.return = X, U);
    }
    function pe(X, U, ee, we, Oe) {
      return U === null || U.tag !== 7 ? (U = vo(ee, X.mode, we, Oe), U.return = X, U) : (U = u(U, ee), U.return = X, U);
    }
    function ge(X, U, ee) {
      if (typeof U == "string" && U !== "" || typeof U == "number") return U = Fu("" + U, X.mode, ee), U.return = X, U;
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case R:
            return ee = Ma(U.type, U.key, U.props, null, X.mode, ee), ee.ref = Gi(X, null, U), ee.return = X, ee;
          case J:
            return U = Uu(U, X.mode, ee), U.return = X, U;
          case _:
            var we = U._init;
            return ge(X, we(U._payload), ee);
        }
        if (Ze(U) || W(U)) return U = vo(U, X.mode, ee, null), U.return = X, U;
        oa(X, U);
      }
      return null;
    }
    function he(X, U, ee, we) {
      var Oe = U !== null ? U.key : null;
      if (typeof ee == "string" && ee !== "" || typeof ee == "number") return Oe !== null ? null : N(X, U, "" + ee, we);
      if (typeof ee == "object" && ee !== null) {
        switch (ee.$$typeof) {
          case R:
            return ee.key === Oe ? D(X, U, ee, we) : null;
          case J:
            return ee.key === Oe ? oe(X, U, ee, we) : null;
          case _:
            return Oe = ee._init, he(
              X,
              U,
              Oe(ee._payload),
              we
            );
        }
        if (Ze(ee) || W(ee)) return Oe !== null ? null : pe(X, U, ee, we, null);
        oa(X, ee);
      }
      return null;
    }
    function Le(X, U, ee, we, Oe) {
      if (typeof we == "string" && we !== "" || typeof we == "number") return X = X.get(ee) || null, N(U, X, "" + we, Oe);
      if (typeof we == "object" && we !== null) {
        switch (we.$$typeof) {
          case R:
            return X = X.get(we.key === null ? ee : we.key) || null, D(U, X, we, Oe);
          case J:
            return X = X.get(we.key === null ? ee : we.key) || null, oe(U, X, we, Oe);
          case _:
            var qe = we._init;
            return Le(X, U, ee, qe(we._payload), Oe);
        }
        if (Ze(we) || W(we)) return X = X.get(ee) || null, pe(U, X, we, Oe, null);
        oa(U, we);
      }
      return null;
    }
    function Ae(X, U, ee, we) {
      for (var Oe = null, qe = null, $e = U, Ke = U = 0, Gt = null; $e !== null && Ke < ee.length; Ke++) {
        $e.index > Ke ? (Gt = $e, $e = null) : Gt = $e.sibling;
        var dt = he(X, $e, ee[Ke], we);
        if (dt === null) {
          $e === null && ($e = Gt);
          break;
        }
        e && $e && dt.alternate === null && t(X, $e), U = h(dt, U, Ke), qe === null ? Oe = dt : qe.sibling = dt, qe = dt, $e = Gt;
      }
      if (Ke === ee.length) return s(X, $e), St && uo(X, Ke), Oe;
      if ($e === null) {
        for (; Ke < ee.length; Ke++) $e = ge(X, ee[Ke], we), $e !== null && (U = h($e, U, Ke), qe === null ? Oe = $e : qe.sibling = $e, qe = $e);
        return St && uo(X, Ke), Oe;
      }
      for ($e = l(X, $e); Ke < ee.length; Ke++) Gt = Le($e, X, Ke, ee[Ke], we), Gt !== null && (e && Gt.alternate !== null && $e.delete(Gt.key === null ? Ke : Gt.key), U = h(Gt, U, Ke), qe === null ? Oe = Gt : qe.sibling = Gt, qe = Gt);
      return e && $e.forEach(function(Rs) {
        return t(X, Rs);
      }), St && uo(X, Ke), Oe;
    }
    function Pe(X, U, ee, we) {
      var Oe = W(ee);
      if (typeof Oe != "function") throw Error(a(150));
      if (ee = Oe.call(ee), ee == null) throw Error(a(151));
      for (var qe = Oe = null, $e = U, Ke = U = 0, Gt = null, dt = ee.next(); $e !== null && !dt.done; Ke++, dt = ee.next()) {
        $e.index > Ke ? (Gt = $e, $e = null) : Gt = $e.sibling;
        var Rs = he(X, $e, dt.value, we);
        if (Rs === null) {
          $e === null && ($e = Gt);
          break;
        }
        e && $e && Rs.alternate === null && t(X, $e), U = h(Rs, U, Ke), qe === null ? Oe = Rs : qe.sibling = Rs, qe = Rs, $e = Gt;
      }
      if (dt.done) return s(
        X,
        $e
      ), St && uo(X, Ke), Oe;
      if ($e === null) {
        for (; !dt.done; Ke++, dt = ee.next()) dt = ge(X, dt.value, we), dt !== null && (U = h(dt, U, Ke), qe === null ? Oe = dt : qe.sibling = dt, qe = dt);
        return St && uo(X, Ke), Oe;
      }
      for ($e = l(X, $e); !dt.done; Ke++, dt = ee.next()) dt = Le($e, X, Ke, dt.value, we), dt !== null && (e && dt.alternate !== null && $e.delete(dt.key === null ? Ke : dt.key), U = h(dt, U, Ke), qe === null ? Oe = dt : qe.sibling = dt, qe = dt);
      return e && $e.forEach(function(Ey) {
        return t(X, Ey);
      }), St && uo(X, Ke), Oe;
    }
    function At(X, U, ee, we) {
      if (typeof ee == "object" && ee !== null && ee.type === ne && ee.key === null && (ee = ee.props.children), typeof ee == "object" && ee !== null) {
        switch (ee.$$typeof) {
          case R:
            e: {
              for (var Oe = ee.key, qe = U; qe !== null; ) {
                if (qe.key === Oe) {
                  if (Oe = ee.type, Oe === ne) {
                    if (qe.tag === 7) {
                      s(X, qe.sibling), U = u(qe, ee.props.children), U.return = X, X = U;
                      break e;
                    }
                  } else if (qe.elementType === Oe || typeof Oe == "object" && Oe !== null && Oe.$$typeof === _ && Pf(Oe) === qe.type) {
                    s(X, qe.sibling), U = u(qe, ee.props), U.ref = Gi(X, qe, ee), U.return = X, X = U;
                    break e;
                  }
                  s(X, qe);
                  break;
                } else t(X, qe);
                qe = qe.sibling;
              }
              ee.type === ne ? (U = vo(ee.props.children, X.mode, we, ee.key), U.return = X, X = U) : (we = Ma(ee.type, ee.key, ee.props, null, X.mode, we), we.ref = Gi(X, U, ee), we.return = X, X = we);
            }
            return w(X);
          case J:
            e: {
              for (qe = ee.key; U !== null; ) {
                if (U.key === qe) if (U.tag === 4 && U.stateNode.containerInfo === ee.containerInfo && U.stateNode.implementation === ee.implementation) {
                  s(X, U.sibling), U = u(U, ee.children || []), U.return = X, X = U;
                  break e;
                } else {
                  s(X, U);
                  break;
                }
                else t(X, U);
                U = U.sibling;
              }
              U = Uu(ee, X.mode, we), U.return = X, X = U;
            }
            return w(X);
          case _:
            return qe = ee._init, At(X, U, qe(ee._payload), we);
        }
        if (Ze(ee)) return Ae(X, U, ee, we);
        if (W(ee)) return Pe(X, U, ee, we);
        oa(X, ee);
      }
      return typeof ee == "string" && ee !== "" || typeof ee == "number" ? (ee = "" + ee, U !== null && U.tag === 6 ? (s(X, U.sibling), U = u(U, ee), U.return = X, X = U) : (s(X, U), U = Fu(ee, X.mode, we), U.return = X, X = U), w(X)) : s(X, U);
    }
    return At;
  }
  var ni = Df(!0), Of = Df(!1), ia = ws(null), la = null, ri = null, Kc = null;
  function Xc() {
    Kc = ri = la = null;
  }
  function Qc(e) {
    var t = ia.current;
    jt(ia), e._currentValue = t;
  }
  function Jc(e, t, s) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === s) break;
      e = e.return;
    }
  }
  function si(e, t) {
    la = e, Kc = ri = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (En = !0), e.firstContext = null);
  }
  function er(e) {
    var t = e._currentValue;
    if (Kc !== e) if (e = { context: e, memoizedValue: t, next: null }, ri === null) {
      if (la === null) throw Error(a(308));
      ri = e, la.dependencies = { lanes: 0, firstContext: e };
    } else ri = ri.next = e;
    return t;
  }
  var fo = null;
  function eu(e) {
    fo === null ? fo = [e] : fo.push(e);
  }
  function If(e, t, s, l) {
    var u = t.interleaved;
    return u === null ? (s.next = s, eu(t)) : (s.next = u.next, u.next = s), t.interleaved = s, Kr(e, l);
  }
  function Kr(e, t) {
    e.lanes |= t;
    var s = e.alternate;
    for (s !== null && (s.lanes |= t), s = e, e = e.return; e !== null; ) e.childLanes |= t, s = e.alternate, s !== null && (s.childLanes |= t), s = e, e = e.return;
    return s.tag === 3 ? s.stateNode : null;
  }
  var bs = !1;
  function tu(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Ff(e, t) {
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
    return u = l.interleaved, u === null ? (t.next = t, eu(l)) : (t.next = u.next, u.next = t), l.interleaved = t, Kr(e, s);
  }
  function aa(e, t, s) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (s & 4194240) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, s |= l, t.lanes = s, Bn(e, s);
    }
  }
  function Uf(e, t) {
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
  function ca(e, t, s, l) {
    var u = e.updateQueue;
    bs = !1;
    var h = u.firstBaseUpdate, w = u.lastBaseUpdate, N = u.shared.pending;
    if (N !== null) {
      u.shared.pending = null;
      var D = N, oe = D.next;
      D.next = null, w === null ? h = oe : w.next = oe, w = D;
      var pe = e.alternate;
      pe !== null && (pe = pe.updateQueue, N = pe.lastBaseUpdate, N !== w && (N === null ? pe.firstBaseUpdate = oe : N.next = oe, pe.lastBaseUpdate = D));
    }
    if (h !== null) {
      var ge = u.baseState;
      w = 0, pe = oe = D = null, N = h;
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
                  ge = Ae.call(Le, ge, he);
                  break e;
                }
                ge = Ae;
                break e;
              case 3:
                Ae.flags = Ae.flags & -65537 | 128;
              case 0:
                if (Ae = Pe.payload, he = typeof Ae == "function" ? Ae.call(Le, ge, he) : Ae, he == null) break e;
                ge = te({}, ge, he);
                break e;
              case 2:
                bs = !0;
            }
          }
          N.callback !== null && N.lane !== 0 && (e.flags |= 64, he = u.effects, he === null ? u.effects = [N] : he.push(N));
        } else Le = { eventTime: Le, lane: he, tag: N.tag, payload: N.payload, callback: N.callback, next: null }, pe === null ? (oe = pe = Le, D = ge) : pe = pe.next = Le, w |= he;
        if (N = N.next, N === null) {
          if (N = u.shared.pending, N === null) break;
          he = N, N = he.next, he.next = null, u.lastBaseUpdate = he, u.shared.pending = null;
        }
      } while (!0);
      if (pe === null && (D = ge), u.baseState = D, u.firstBaseUpdate = oe, u.lastBaseUpdate = pe, t = u.shared.interleaved, t !== null) {
        u = t;
        do
          w |= u.lane, u = u.next;
        while (u !== t);
      } else h === null && (u.shared.lanes = 0);
      mo |= w, e.lanes = w, e.memoizedState = ge;
    }
  }
  function Hf(e, t, s) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var l = e[t], u = l.callback;
      if (u !== null) {
        if (l.callback = null, l = s, typeof u != "function") throw Error(a(191, u));
        u.call(l);
      }
    }
  }
  var Ki = {}, Ar = ws(Ki), Xi = ws(Ki), Qi = ws(Ki);
  function ho(e) {
    if (e === Ki) throw Error(a(174));
    return e;
  }
  function nu(e, t) {
    switch (vt(Qi, t), vt(Xi, e), vt(Ar, Ki), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : st(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = st(t, e);
    }
    jt(Ar), vt(Ar, t);
  }
  function oi() {
    jt(Ar), jt(Xi), jt(Qi);
  }
  function qf(e) {
    ho(Qi.current);
    var t = ho(Ar.current), s = st(t, e.type);
    t !== s && (vt(Xi, e), vt(Ar, s));
  }
  function ru(e) {
    Xi.current === e && (jt(Ar), jt(Xi));
  }
  var Ct = ws(0);
  function ua(e) {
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
  var su = [];
  function ou() {
    for (var e = 0; e < su.length; e++) su[e]._workInProgressVersionPrimary = null;
    su.length = 0;
  }
  var da = q.ReactCurrentDispatcher, iu = q.ReactCurrentBatchConfig, po = 0, Nt = null, Ut = null, Zt = null, fa = !1, Ji = !1, el = 0, Z2 = 0;
  function ln() {
    throw Error(a(321));
  }
  function lu(e, t) {
    if (t === null) return !1;
    for (var s = 0; s < t.length && s < e.length; s++) if (!it(e[s], t[s])) return !1;
    return !0;
  }
  function au(e, t, s, l, u, h) {
    if (po = h, Nt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, da.current = e === null || e.memoizedState === null ? X2 : Q2, e = s(l, u), Ji) {
      h = 0;
      do {
        if (Ji = !1, el = 0, 25 <= h) throw Error(a(301));
        h += 1, Zt = Ut = null, t.updateQueue = null, da.current = J2, e = s(l, u);
      } while (Ji);
    }
    if (da.current = ma, t = Ut !== null && Ut.next !== null, po = 0, Zt = Ut = Nt = null, fa = !1, t) throw Error(a(300));
    return e;
  }
  function cu() {
    var e = el !== 0;
    return el = 0, e;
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
  function tl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function uu(e) {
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
      var N = w = null, D = null, oe = h;
      do {
        var pe = oe.lane;
        if ((po & pe) === pe) D !== null && (D = D.next = { lane: 0, action: oe.action, hasEagerState: oe.hasEagerState, eagerState: oe.eagerState, next: null }), l = oe.hasEagerState ? oe.eagerState : e(l, oe.action);
        else {
          var ge = {
            lane: pe,
            action: oe.action,
            hasEagerState: oe.hasEagerState,
            eagerState: oe.eagerState,
            next: null
          };
          D === null ? (N = D = ge, w = l) : D = D.next = ge, Nt.lanes |= pe, mo |= pe;
        }
        oe = oe.next;
      } while (oe !== null && oe !== h);
      D === null ? w = l : D.next = N, it(l, t.memoizedState) || (En = !0), t.memoizedState = l, t.baseState = w, t.baseQueue = D, s.lastRenderedState = l;
    }
    if (e = s.interleaved, e !== null) {
      u = e;
      do
        h = u.lane, Nt.lanes |= h, mo |= h, u = u.next;
      while (u !== e);
    } else u === null && (s.lanes = 0);
    return [t.memoizedState, s.dispatch];
  }
  function du(e) {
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
  function $f() {
  }
  function Wf(e, t) {
    var s = Nt, l = tr(), u = t(), h = !it(l.memoizedState, u);
    if (h && (l.memoizedState = u, En = !0), l = l.queue, fu(Yf.bind(null, s, l, e), [e]), l.getSnapshot !== t || h || Zt !== null && Zt.memoizedState.tag & 1) {
      if (s.flags |= 2048, nl(9, Zf.bind(null, s, l, u, t), void 0, null), Yt === null) throw Error(a(349));
      (po & 30) !== 0 || Vf(s, t, u);
    }
    return u;
  }
  function Vf(e, t, s) {
    e.flags |= 16384, e = { getSnapshot: t, value: s }, t = Nt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Nt.updateQueue = t, t.stores = [e]) : (s = t.stores, s === null ? t.stores = [e] : s.push(e));
  }
  function Zf(e, t, s, l) {
    t.value = s, t.getSnapshot = l, Gf(t) && Kf(e);
  }
  function Yf(e, t, s) {
    return s(function() {
      Gf(t) && Kf(e);
    });
  }
  function Gf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var s = t();
      return !it(e, s);
    } catch {
      return !0;
    }
  }
  function Kf(e) {
    var t = Kr(e, 1);
    t !== null && xr(t, e, 1, -1);
  }
  function Xf(e) {
    var t = zr();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: tl, lastRenderedState: e }, t.queue = e, e = e.dispatch = K2.bind(null, Nt, e), [t.memoizedState, e];
  }
  function nl(e, t, s, l) {
    return e = { tag: e, create: t, destroy: s, deps: l, next: null }, t = Nt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Nt.updateQueue = t, t.lastEffect = e.next = e) : (s = t.lastEffect, s === null ? t.lastEffect = e.next = e : (l = s.next, s.next = e, e.next = l, t.lastEffect = e)), e;
  }
  function Qf() {
    return tr().memoizedState;
  }
  function ha(e, t, s, l) {
    var u = zr();
    Nt.flags |= e, u.memoizedState = nl(1 | t, s, void 0, l === void 0 ? null : l);
  }
  function pa(e, t, s, l) {
    var u = tr();
    l = l === void 0 ? null : l;
    var h = void 0;
    if (Ut !== null) {
      var w = Ut.memoizedState;
      if (h = w.destroy, l !== null && lu(l, w.deps)) {
        u.memoizedState = nl(t, s, h, l);
        return;
      }
    }
    Nt.flags |= e, u.memoizedState = nl(1 | t, s, h, l);
  }
  function Jf(e, t) {
    return ha(8390656, 8, e, t);
  }
  function fu(e, t) {
    return pa(2048, 8, e, t);
  }
  function eh(e, t) {
    return pa(4, 2, e, t);
  }
  function th(e, t) {
    return pa(4, 4, e, t);
  }
  function nh(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function rh(e, t, s) {
    return s = s != null ? s.concat([e]) : null, pa(4, 4, nh.bind(null, t, e), s);
  }
  function hu() {
  }
  function sh(e, t) {
    var s = tr();
    t = t === void 0 ? null : t;
    var l = s.memoizedState;
    return l !== null && t !== null && lu(t, l[1]) ? l[0] : (s.memoizedState = [e, t], e);
  }
  function oh(e, t) {
    var s = tr();
    t = t === void 0 ? null : t;
    var l = s.memoizedState;
    return l !== null && t !== null && lu(t, l[1]) ? l[0] : (e = e(), s.memoizedState = [e, t], e);
  }
  function ih(e, t, s) {
    return (po & 21) === 0 ? (e.baseState && (e.baseState = !1, En = !0), e.memoizedState = s) : (it(s, t) || (s = cs(), Nt.lanes |= s, mo |= s, e.baseState = !0), t);
  }
  function Y2(e, t) {
    var s = ct;
    ct = s !== 0 && 4 > s ? s : 4, e(!0);
    var l = iu.transition;
    iu.transition = {};
    try {
      e(!1), t();
    } finally {
      ct = s, iu.transition = l;
    }
  }
  function lh() {
    return tr().memoizedState;
  }
  function G2(e, t, s) {
    var l = Ts(e);
    if (s = { lane: l, action: s, hasEagerState: !1, eagerState: null, next: null }, ah(e)) ch(t, s);
    else if (s = If(e, t, s, l), s !== null) {
      var u = pn();
      xr(s, e, l, u), uh(s, t, l);
    }
  }
  function K2(e, t, s) {
    var l = Ts(e), u = { lane: l, action: s, hasEagerState: !1, eagerState: null, next: null };
    if (ah(e)) ch(t, u);
    else {
      var h = e.alternate;
      if (e.lanes === 0 && (h === null || h.lanes === 0) && (h = t.lastRenderedReducer, h !== null)) try {
        var w = t.lastRenderedState, N = h(w, s);
        if (u.hasEagerState = !0, u.eagerState = N, it(N, w)) {
          var D = t.interleaved;
          D === null ? (u.next = u, eu(t)) : (u.next = D.next, D.next = u), t.interleaved = u;
          return;
        }
      } catch {
      }
      s = If(e, t, u, l), s !== null && (u = pn(), xr(s, e, l, u), uh(s, t, l));
    }
  }
  function ah(e) {
    var t = e.alternate;
    return e === Nt || t !== null && t === Nt;
  }
  function ch(e, t) {
    Ji = fa = !0;
    var s = e.pending;
    s === null ? t.next = t : (t.next = s.next, s.next = t), e.pending = t;
  }
  function uh(e, t, s) {
    if ((s & 4194240) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, s |= l, t.lanes = s, Bn(e, s);
    }
  }
  var ma = { readContext: er, useCallback: ln, useContext: ln, useEffect: ln, useImperativeHandle: ln, useInsertionEffect: ln, useLayoutEffect: ln, useMemo: ln, useReducer: ln, useRef: ln, useState: ln, useDebugValue: ln, useDeferredValue: ln, useTransition: ln, useMutableSource: ln, useSyncExternalStore: ln, useId: ln, unstable_isNewReconciler: !1 }, X2 = { readContext: er, useCallback: function(e, t) {
    return zr().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: er, useEffect: Jf, useImperativeHandle: function(e, t, s) {
    return s = s != null ? s.concat([e]) : null, ha(
      4194308,
      4,
      nh.bind(null, t, e),
      s
    );
  }, useLayoutEffect: function(e, t) {
    return ha(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return ha(4, 2, e, t);
  }, useMemo: function(e, t) {
    var s = zr();
    return t = t === void 0 ? null : t, e = e(), s.memoizedState = [e, t], e;
  }, useReducer: function(e, t, s) {
    var l = zr();
    return t = s !== void 0 ? s(t) : t, l.memoizedState = l.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, l.queue = e, e = e.dispatch = G2.bind(null, Nt, e), [l.memoizedState, e];
  }, useRef: function(e) {
    var t = zr();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Xf, useDebugValue: hu, useDeferredValue: function(e) {
    return zr().memoizedState = e;
  }, useTransition: function() {
    var e = Xf(!1), t = e[0];
    return e = Y2.bind(null, e[1]), zr().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, s) {
    var l = Nt, u = zr();
    if (St) {
      if (s === void 0) throw Error(a(407));
      s = s();
    } else {
      if (s = t(), Yt === null) throw Error(a(349));
      (po & 30) !== 0 || Vf(l, t, s);
    }
    u.memoizedState = s;
    var h = { value: s, getSnapshot: t };
    return u.queue = h, Jf(Yf.bind(
      null,
      l,
      h,
      e
    ), [e]), l.flags |= 2048, nl(9, Zf.bind(null, l, h, s, t), void 0, null), s;
  }, useId: function() {
    var e = zr(), t = Yt.identifierPrefix;
    if (St) {
      var s = Gr, l = Yr;
      s = (l & ~(1 << 32 - Wt(l) - 1)).toString(32) + s, t = ":" + t + "R" + s, s = el++, 0 < s && (t += "H" + s.toString(32)), t += ":";
    } else s = Z2++, t = ":" + t + "r" + s.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Q2 = {
    readContext: er,
    useCallback: sh,
    useContext: er,
    useEffect: fu,
    useImperativeHandle: rh,
    useInsertionEffect: eh,
    useLayoutEffect: th,
    useMemo: oh,
    useReducer: uu,
    useRef: Qf,
    useState: function() {
      return uu(tl);
    },
    useDebugValue: hu,
    useDeferredValue: function(e) {
      var t = tr();
      return ih(t, Ut.memoizedState, e);
    },
    useTransition: function() {
      var e = uu(tl)[0], t = tr().memoizedState;
      return [e, t];
    },
    useMutableSource: $f,
    useSyncExternalStore: Wf,
    useId: lh,
    unstable_isNewReconciler: !1
  }, J2 = { readContext: er, useCallback: sh, useContext: er, useEffect: fu, useImperativeHandle: rh, useInsertionEffect: eh, useLayoutEffect: th, useMemo: oh, useReducer: du, useRef: Qf, useState: function() {
    return du(tl);
  }, useDebugValue: hu, useDeferredValue: function(e) {
    var t = tr();
    return Ut === null ? t.memoizedState = e : ih(t, Ut.memoizedState, e);
  }, useTransition: function() {
    var e = du(tl)[0], t = tr().memoizedState;
    return [e, t];
  }, useMutableSource: $f, useSyncExternalStore: Wf, useId: lh, unstable_isNewReconciler: !1 };
  function mr(e, t) {
    if (e && e.defaultProps) {
      t = te({}, t), e = e.defaultProps;
      for (var s in e) t[s] === void 0 && (t[s] = e[s]);
      return t;
    }
    return t;
  }
  function pu(e, t, s, l) {
    t = e.memoizedState, s = s(l, t), s = s == null ? t : te({}, t, s), e.memoizedState = s, e.lanes === 0 && (e.updateQueue.baseState = s);
  }
  var ya = { isMounted: function(e) {
    return (e = e._reactInternals) ? xn(e) === e : !1;
  }, enqueueSetState: function(e, t, s) {
    e = e._reactInternals;
    var l = pn(), u = Ts(e), h = Xr(l, u);
    h.payload = t, s != null && (h.callback = s), t = Ss(e, h, u), t !== null && (xr(t, e, u, l), aa(t, e, u));
  }, enqueueReplaceState: function(e, t, s) {
    e = e._reactInternals;
    var l = pn(), u = Ts(e), h = Xr(l, u);
    h.tag = 1, h.payload = t, s != null && (h.callback = s), t = Ss(e, h, u), t !== null && (xr(t, e, u, l), aa(t, e, u));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var s = pn(), l = Ts(e), u = Xr(s, l);
    u.tag = 2, t != null && (u.callback = t), t = Ss(e, u, l), t !== null && (xr(t, e, l, s), aa(t, e, l));
  } };
  function dh(e, t, s, l, u, h, w) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, h, w) : t.prototype && t.prototype.isPureReactComponent ? !Ot(s, l) || !Ot(u, h) : !0;
  }
  function fh(e, t, s) {
    var l = !1, u = ks, h = t.contextType;
    return typeof h == "object" && h !== null ? h = er(h) : (u = Sn(t) ? ao : on.current, l = t.contextTypes, h = (l = l != null) ? Qo(e, u) : ks), t = new t(s, h), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ya, e.stateNode = t, t._reactInternals = e, l && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = u, e.__reactInternalMemoizedMaskedChildContext = h), t;
  }
  function hh(e, t, s, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(s, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(s, l), t.state !== e && ya.enqueueReplaceState(t, t.state, null);
  }
  function mu(e, t, s, l) {
    var u = e.stateNode;
    u.props = s, u.state = e.memoizedState, u.refs = {}, tu(e);
    var h = t.contextType;
    typeof h == "object" && h !== null ? u.context = er(h) : (h = Sn(t) ? ao : on.current, u.context = Qo(e, h)), u.state = e.memoizedState, h = t.getDerivedStateFromProps, typeof h == "function" && (pu(e, t, h, s), u.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (t = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), t !== u.state && ya.enqueueReplaceState(u, u.state, null), ca(e, s, u, l), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function ii(e, t) {
    try {
      var s = "", l = t;
      do
        s += Y(l), l = l.return;
      while (l);
      var u = s;
    } catch (h) {
      u = `
Error generating stack: ` + h.message + `
` + h.stack;
    }
    return { value: e, source: t, stack: u, digest: null };
  }
  function yu(e, t, s) {
    return { value: e, source: null, stack: s ?? null, digest: t ?? null };
  }
  function gu(e, t) {
    try {
      console.error(t.value);
    } catch (s) {
      setTimeout(function() {
        throw s;
      });
    }
  }
  var ey = typeof WeakMap == "function" ? WeakMap : Map;
  function ph(e, t, s) {
    s = Xr(-1, s), s.tag = 3, s.payload = { element: null };
    var l = t.value;
    return s.callback = function() {
      ba || (ba = !0, _u = l), gu(e, t);
    }, s;
  }
  function mh(e, t, s) {
    s = Xr(-1, s), s.tag = 3;
    var l = e.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var u = t.value;
      s.payload = function() {
        return l(u);
      }, s.callback = function() {
        gu(e, t);
      };
    }
    var h = e.stateNode;
    return h !== null && typeof h.componentDidCatch == "function" && (s.callback = function() {
      gu(e, t), typeof l != "function" && (Cs === null ? Cs = /* @__PURE__ */ new Set([this]) : Cs.add(this));
      var w = t.stack;
      this.componentDidCatch(t.value, { componentStack: w !== null ? w : "" });
    }), s;
  }
  function yh(e, t, s) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new ey();
      var u = /* @__PURE__ */ new Set();
      l.set(t, u);
    } else u = l.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), l.set(t, u));
    u.has(s) || (u.add(s), e = py.bind(null, e, t, s), t.then(e, e));
  }
  function gh(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function xh(e, t, s, l, u) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, s.flags |= 131072, s.flags &= -52805, s.tag === 1 && (s.alternate === null ? s.tag = 17 : (t = Xr(-1, 1), t.tag = 2, Ss(s, t, 1))), s.lanes |= 1), e) : (e.flags |= 65536, e.lanes = u, e);
  }
  var ty = q.ReactCurrentOwner, En = !1;
  function hn(e, t, s, l) {
    t.child = e === null ? Of(t, null, s, l) : ni(t, e.child, s, l);
  }
  function vh(e, t, s, l, u) {
    s = s.render;
    var h = t.ref;
    return si(t, u), l = au(e, t, s, l, h, u), s = cu(), e !== null && !En ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~u, Qr(e, t, u)) : (St && s && Wc(t), t.flags |= 1, hn(e, t, l, u), t.child);
  }
  function wh(e, t, s, l, u) {
    if (e === null) {
      var h = s.type;
      return typeof h == "function" && !Iu(h) && h.defaultProps === void 0 && s.compare === null && s.defaultProps === void 0 ? (t.tag = 15, t.type = h, kh(e, t, h, l, u)) : (e = Ma(s.type, null, l, t, t.mode, u), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (h = e.child, (e.lanes & u) === 0) {
      var w = h.memoizedProps;
      if (s = s.compare, s = s !== null ? s : Ot, s(w, l) && e.ref === t.ref) return Qr(e, t, u);
    }
    return t.flags |= 1, e = Ls(h, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function kh(e, t, s, l, u) {
    if (e !== null) {
      var h = e.memoizedProps;
      if (Ot(h, l) && e.ref === t.ref) if (En = !1, t.pendingProps = l = h, (e.lanes & u) !== 0) (e.flags & 131072) !== 0 && (En = !0);
      else return t.lanes = e.lanes, Qr(e, t, u);
    }
    return xu(e, t, s, l, u);
  }
  function jh(e, t, s) {
    var l = t.pendingProps, u = l.children, h = e !== null ? e.memoizedState : null;
    if (l.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, vt(ai, Un), Un |= s;
    else {
      if ((s & 1073741824) === 0) return e = h !== null ? h.baseLanes | s : s, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, vt(ai, Un), Un |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, l = h !== null ? h.baseLanes : s, vt(ai, Un), Un |= l;
    }
    else h !== null ? (l = h.baseLanes | s, t.memoizedState = null) : l = s, vt(ai, Un), Un |= l;
    return hn(e, t, u, s), t.child;
  }
  function bh(e, t) {
    var s = t.ref;
    (e === null && s !== null || e !== null && e.ref !== s) && (t.flags |= 512, t.flags |= 2097152);
  }
  function xu(e, t, s, l, u) {
    var h = Sn(s) ? ao : on.current;
    return h = Qo(t, h), si(t, u), s = au(e, t, s, l, h, u), l = cu(), e !== null && !En ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~u, Qr(e, t, u)) : (St && l && Wc(t), t.flags |= 1, hn(e, t, s, u), t.child);
  }
  function Sh(e, t, s, l, u) {
    if (Sn(s)) {
      var h = !0;
      ea(t);
    } else h = !1;
    if (si(t, u), t.stateNode === null) xa(e, t), fh(t, s, l), mu(t, s, l, u), l = !0;
    else if (e === null) {
      var w = t.stateNode, N = t.memoizedProps;
      w.props = N;
      var D = w.context, oe = s.contextType;
      typeof oe == "object" && oe !== null ? oe = er(oe) : (oe = Sn(s) ? ao : on.current, oe = Qo(t, oe));
      var pe = s.getDerivedStateFromProps, ge = typeof pe == "function" || typeof w.getSnapshotBeforeUpdate == "function";
      ge || typeof w.UNSAFE_componentWillReceiveProps != "function" && typeof w.componentWillReceiveProps != "function" || (N !== l || D !== oe) && hh(t, w, l, oe), bs = !1;
      var he = t.memoizedState;
      w.state = he, ca(t, l, w, u), D = t.memoizedState, N !== l || he !== D || bn.current || bs ? (typeof pe == "function" && (pu(t, s, pe, l), D = t.memoizedState), (N = bs || dh(t, s, N, l, he, D, oe)) ? (ge || typeof w.UNSAFE_componentWillMount != "function" && typeof w.componentWillMount != "function" || (typeof w.componentWillMount == "function" && w.componentWillMount(), typeof w.UNSAFE_componentWillMount == "function" && w.UNSAFE_componentWillMount()), typeof w.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof w.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = D), w.props = l, w.state = D, w.context = oe, l = N) : (typeof w.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      w = t.stateNode, Ff(e, t), N = t.memoizedProps, oe = t.type === t.elementType ? N : mr(t.type, N), w.props = oe, ge = t.pendingProps, he = w.context, D = s.contextType, typeof D == "object" && D !== null ? D = er(D) : (D = Sn(s) ? ao : on.current, D = Qo(t, D));
      var Le = s.getDerivedStateFromProps;
      (pe = typeof Le == "function" || typeof w.getSnapshotBeforeUpdate == "function") || typeof w.UNSAFE_componentWillReceiveProps != "function" && typeof w.componentWillReceiveProps != "function" || (N !== ge || he !== D) && hh(t, w, l, D), bs = !1, he = t.memoizedState, w.state = he, ca(t, l, w, u);
      var Ae = t.memoizedState;
      N !== ge || he !== Ae || bn.current || bs ? (typeof Le == "function" && (pu(t, s, Le, l), Ae = t.memoizedState), (oe = bs || dh(t, s, oe, l, he, Ae, D) || !1) ? (pe || typeof w.UNSAFE_componentWillUpdate != "function" && typeof w.componentWillUpdate != "function" || (typeof w.componentWillUpdate == "function" && w.componentWillUpdate(l, Ae, D), typeof w.UNSAFE_componentWillUpdate == "function" && w.UNSAFE_componentWillUpdate(l, Ae, D)), typeof w.componentDidUpdate == "function" && (t.flags |= 4), typeof w.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof w.componentDidUpdate != "function" || N === e.memoizedProps && he === e.memoizedState || (t.flags |= 4), typeof w.getSnapshotBeforeUpdate != "function" || N === e.memoizedProps && he === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = Ae), w.props = l, w.state = Ae, w.context = D, l = oe) : (typeof w.componentDidUpdate != "function" || N === e.memoizedProps && he === e.memoizedState || (t.flags |= 4), typeof w.getSnapshotBeforeUpdate != "function" || N === e.memoizedProps && he === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return vu(e, t, s, l, h, u);
  }
  function vu(e, t, s, l, u, h) {
    bh(e, t);
    var w = (t.flags & 128) !== 0;
    if (!l && !w) return u && Mf(t, s, !1), Qr(e, t, h);
    l = t.stateNode, ty.current = t;
    var N = w && typeof s.getDerivedStateFromError != "function" ? null : l.render();
    return t.flags |= 1, e !== null && w ? (t.child = ni(t, e.child, null, h), t.child = ni(t, null, N, h)) : hn(e, t, N, h), t.memoizedState = l.state, u && Mf(t, s, !0), t.child;
  }
  function Eh(e) {
    var t = e.stateNode;
    t.pendingContext ? Nf(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Nf(e, t.context, !1), nu(e, t.containerInfo);
  }
  function Ch(e, t, s, l, u) {
    return ti(), Gc(u), t.flags |= 256, hn(e, t, s, l), t.child;
  }
  var wu = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ku(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Nh(e, t, s) {
    var l = t.pendingProps, u = Ct.current, h = !1, w = (t.flags & 128) !== 0, N;
    if ((N = w) || (N = e !== null && e.memoizedState === null ? !1 : (u & 2) !== 0), N ? (h = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (u |= 1), vt(Ct, u & 1), e === null)
      return Yc(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (w = l.children, e = l.fallback, h ? (l = t.mode, h = t.child, w = { mode: "hidden", children: w }, (l & 1) === 0 && h !== null ? (h.childLanes = 0, h.pendingProps = w) : h = La(w, l, 0, null), e = vo(e, l, s, null), h.return = t, e.return = t, h.sibling = e, t.child = h, t.child.memoizedState = ku(s), t.memoizedState = wu, e) : ju(t, w));
    if (u = e.memoizedState, u !== null && (N = u.dehydrated, N !== null)) return ny(e, t, w, l, N, u, s);
    if (h) {
      h = l.fallback, w = t.mode, u = e.child, N = u.sibling;
      var D = { mode: "hidden", children: l.children };
      return (w & 1) === 0 && t.child !== u ? (l = t.child, l.childLanes = 0, l.pendingProps = D, t.deletions = null) : (l = Ls(u, D), l.subtreeFlags = u.subtreeFlags & 14680064), N !== null ? h = Ls(N, h) : (h = vo(h, w, s, null), h.flags |= 2), h.return = t, l.return = t, l.sibling = h, t.child = l, l = h, h = t.child, w = e.child.memoizedState, w = w === null ? ku(s) : { baseLanes: w.baseLanes | s, cachePool: null, transitions: w.transitions }, h.memoizedState = w, h.childLanes = e.childLanes & ~s, t.memoizedState = wu, l;
    }
    return h = e.child, e = h.sibling, l = Ls(h, { mode: "visible", children: l.children }), (t.mode & 1) === 0 && (l.lanes = s), l.return = t, l.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = l, t.memoizedState = null, l;
  }
  function ju(e, t) {
    return t = La({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ga(e, t, s, l) {
    return l !== null && Gc(l), ni(t, e.child, null, s), e = ju(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function ny(e, t, s, l, u, h, w) {
    if (s)
      return t.flags & 256 ? (t.flags &= -257, l = yu(Error(a(422))), ga(e, t, w, l)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (h = l.fallback, u = t.mode, l = La({ mode: "visible", children: l.children }, u, 0, null), h = vo(h, u, w, null), h.flags |= 2, l.return = t, h.return = t, l.sibling = h, t.child = l, (t.mode & 1) !== 0 && ni(t, e.child, null, w), t.child.memoizedState = ku(w), t.memoizedState = wu, h);
    if ((t.mode & 1) === 0) return ga(e, t, w, null);
    if (u.data === "$!") {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var N = l.dgst;
      return l = N, h = Error(a(419)), l = yu(h, l, void 0), ga(e, t, w, l);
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
      return Ou(), l = yu(Error(a(421))), ga(e, t, w, l);
    }
    return u.data === "$?" ? (t.flags |= 128, t.child = e.child, t = my.bind(null, e), u._reactRetry = t, null) : (e = h.treeContext, Fn = vs(u.nextSibling), In = t, St = !0, pr = null, e !== null && (Qn[Jn++] = Yr, Qn[Jn++] = Gr, Qn[Jn++] = co, Yr = e.id, Gr = e.overflow, co = t), t = ju(t, l.children), t.flags |= 4096, t);
  }
  function Th(e, t, s) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), Jc(e.return, t, s);
  }
  function bu(e, t, s, l, u) {
    var h = e.memoizedState;
    h === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: l, tail: s, tailMode: u } : (h.isBackwards = t, h.rendering = null, h.renderingStartTime = 0, h.last = l, h.tail = s, h.tailMode = u);
  }
  function Mh(e, t, s) {
    var l = t.pendingProps, u = l.revealOrder, h = l.tail;
    if (hn(e, t, l.children, s), l = Ct.current, (l & 2) !== 0) l = l & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Th(e, s, t);
        else if (e.tag === 19) Th(e, s, t);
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
        for (s = t.child, u = null; s !== null; ) e = s.alternate, e !== null && ua(e) === null && (u = s), s = s.sibling;
        s = u, s === null ? (u = t.child, t.child = null) : (u = s.sibling, s.sibling = null), bu(t, !1, u, s, h);
        break;
      case "backwards":
        for (s = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && ua(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = s, s = u, u = e;
        }
        bu(t, !0, s, null, h);
        break;
      case "together":
        bu(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function xa(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Qr(e, t, s) {
    if (e !== null && (t.dependencies = e.dependencies), mo |= t.lanes, (s & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(a(153));
    if (t.child !== null) {
      for (e = t.child, s = Ls(e, e.pendingProps), t.child = s, s.return = t; e.sibling !== null; ) e = e.sibling, s = s.sibling = Ls(e, e.pendingProps), s.return = t;
      s.sibling = null;
    }
    return t.child;
  }
  function ry(e, t, s) {
    switch (t.tag) {
      case 3:
        Eh(t), ti();
        break;
      case 5:
        qf(t);
        break;
      case 1:
        Sn(t.type) && ea(t);
        break;
      case 4:
        nu(t, t.stateNode.containerInfo);
        break;
      case 10:
        var l = t.type._context, u = t.memoizedProps.value;
        vt(ia, l._currentValue), l._currentValue = u;
        break;
      case 13:
        if (l = t.memoizedState, l !== null)
          return l.dehydrated !== null ? (vt(Ct, Ct.current & 1), t.flags |= 128, null) : (s & t.child.childLanes) !== 0 ? Nh(e, t, s) : (vt(Ct, Ct.current & 1), e = Qr(e, t, s), e !== null ? e.sibling : null);
        vt(Ct, Ct.current & 1);
        break;
      case 19:
        if (l = (s & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (l) return Mh(e, t, s);
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), vt(Ct, Ct.current), l) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, jh(e, t, s);
    }
    return Qr(e, t, s);
  }
  var Lh, Su, Rh, _h;
  Lh = function(e, t) {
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
  }, Su = function() {
  }, Rh = function(e, t, s, l) {
    var u = e.memoizedProps;
    if (u !== l) {
      e = t.stateNode, ho(Ar.current);
      var h = null;
      switch (s) {
        case "input":
          u = Fe(e, u), l = Fe(e, l), h = [];
          break;
        case "select":
          u = te({}, u, { value: void 0 }), l = te({}, l, { value: void 0 }), h = [];
          break;
        case "textarea":
          u = Ue(e, u), l = Ue(e, l), h = [];
          break;
        default:
          typeof u.onClick != "function" && typeof l.onClick == "function" && (e.onclick = Xl);
      }
      ar(s, l);
      var w;
      s = null;
      for (oe in u) if (!l.hasOwnProperty(oe) && u.hasOwnProperty(oe) && u[oe] != null) if (oe === "style") {
        var N = u[oe];
        for (w in N) N.hasOwnProperty(w) && (s || (s = {}), s[w] = "");
      } else oe !== "dangerouslySetInnerHTML" && oe !== "children" && oe !== "suppressContentEditableWarning" && oe !== "suppressHydrationWarning" && oe !== "autoFocus" && (c.hasOwnProperty(oe) ? h || (h = []) : (h = h || []).push(oe, null));
      for (oe in l) {
        var D = l[oe];
        if (N = u?.[oe], l.hasOwnProperty(oe) && D !== N && (D != null || N != null)) if (oe === "style") if (N) {
          for (w in N) !N.hasOwnProperty(w) || D && D.hasOwnProperty(w) || (s || (s = {}), s[w] = "");
          for (w in D) D.hasOwnProperty(w) && N[w] !== D[w] && (s || (s = {}), s[w] = D[w]);
        } else s || (h || (h = []), h.push(
          oe,
          s
        )), s = D;
        else oe === "dangerouslySetInnerHTML" ? (D = D ? D.__html : void 0, N = N ? N.__html : void 0, D != null && N !== D && (h = h || []).push(oe, D)) : oe === "children" ? typeof D != "string" && typeof D != "number" || (h = h || []).push(oe, "" + D) : oe !== "suppressContentEditableWarning" && oe !== "suppressHydrationWarning" && (c.hasOwnProperty(oe) ? (D != null && oe === "onScroll" && kt("scroll", e), h || N === D || (h = [])) : (h = h || []).push(oe, D));
      }
      s && (h = h || []).push("style", s);
      var oe = h;
      (t.updateQueue = oe) && (t.flags |= 4);
    }
  }, _h = function(e, t, s, l) {
    s !== l && (t.flags |= 4);
  };
  function rl(e, t) {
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
  function sy(e, t, s) {
    var l = t.pendingProps;
    switch (Vc(t), t.tag) {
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
        return Sn(t.type) && Jl(), an(t), null;
      case 3:
        return l = t.stateNode, oi(), jt(bn), jt(on), ou(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (sa(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, pr !== null && (Bu(pr), pr = null))), Su(e, t), an(t), null;
      case 5:
        ru(t);
        var u = ho(Qi.current);
        if (s = t.type, e !== null && t.stateNode != null) Rh(e, t, s, l, u), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!l) {
            if (t.stateNode === null) throw Error(a(166));
            return an(t), null;
          }
          if (e = ho(Ar.current), sa(t)) {
            l = t.stateNode, s = t.type;
            var h = t.memoizedProps;
            switch (l[_r] = t, l[Zi] = h, e = (t.mode & 1) !== 0, s) {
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
                for (u = 0; u < $i.length; u++) kt($i[u], l);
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
              w === "children" ? typeof N == "string" ? l.textContent !== N && (h.suppressHydrationWarning !== !0 && Kl(l.textContent, N, e), u = ["children", N]) : typeof N == "number" && l.textContent !== "" + N && (h.suppressHydrationWarning !== !0 && Kl(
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
                typeof h.onClick == "function" && (l.onclick = Xl);
            }
            l = u, t.updateQueue = l, l !== null && (t.flags |= 4);
          } else {
            w = u.nodeType === 9 ? u : u.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Je(s)), e === "http://www.w3.org/1999/xhtml" ? s === "script" ? (e = w.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof l.is == "string" ? e = w.createElement(s, { is: l.is }) : (e = w.createElement(s), s === "select" && (w = e, l.multiple ? w.multiple = !0 : l.size && (w.size = l.size))) : e = w.createElementNS(e, s), e[_r] = t, e[Zi] = l, Lh(e, t, !1, !1), t.stateNode = e;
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
                  for (u = 0; u < $i.length; u++) kt($i[u], e);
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
                  e._wrapperState = { wasMultiple: !!l.multiple }, u = te({}, l, { value: void 0 }), kt("invalid", e);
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
                h === "style" ? rt(e, D) : h === "dangerouslySetInnerHTML" ? (D = D ? D.__html : void 0, D != null && Et(e, D)) : h === "children" ? typeof D == "string" ? (s !== "textarea" || D !== "") && Ve(e, D) : typeof D == "number" && Ve(e, "" + D) : h !== "suppressContentEditableWarning" && h !== "suppressHydrationWarning" && h !== "autoFocus" && (c.hasOwnProperty(h) ? D != null && h === "onScroll" && kt("scroll", e) : D != null && H(e, h, D, w));
              }
              switch (s) {
                case "input":
                  Ie(e), Ne(e, l, !1);
                  break;
                case "textarea":
                  Ie(e), et(e);
                  break;
                case "option":
                  l.value != null && e.setAttribute("value", "" + ue(l.value));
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
                  typeof u.onClick == "function" && (e.onclick = Xl);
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
        if (e && t.stateNode != null) _h(e, t, e.memoizedProps, l);
        else {
          if (typeof l != "string" && t.stateNode === null) throw Error(a(166));
          if (s = ho(Qi.current), ho(Ar.current), sa(t)) {
            if (l = t.stateNode, s = t.memoizedProps, l[_r] = t, (h = l.nodeValue !== s) && (e = In, e !== null)) switch (e.tag) {
              case 3:
                Kl(l.nodeValue, s, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Kl(l.nodeValue, s, (e.mode & 1) !== 0);
            }
            h && (t.flags |= 4);
          } else l = (s.nodeType === 9 ? s : s.ownerDocument).createTextNode(l), l[_r] = t, t.stateNode = l;
        }
        return an(t), null;
      case 13:
        if (jt(Ct), l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (St && Fn !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Bf(), ti(), t.flags |= 98560, h = !1;
          else if (h = sa(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!h) throw Error(a(318));
              if (h = t.memoizedState, h = h !== null ? h.dehydrated : null, !h) throw Error(a(317));
              h[_r] = t;
            } else ti(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            an(t), h = !1;
          } else pr !== null && (Bu(pr), pr = null), h = !0;
          if (!h) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = s, t) : (l = l !== null, l !== (e !== null && e.memoizedState !== null) && l && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ct.current & 1) !== 0 ? Ht === 0 && (Ht = 3) : Ou())), t.updateQueue !== null && (t.flags |= 4), an(t), null);
      case 4:
        return oi(), Su(e, t), e === null && Wi(t.stateNode.containerInfo), an(t), null;
      case 10:
        return Qc(t.type._context), an(t), null;
      case 17:
        return Sn(t.type) && Jl(), an(t), null;
      case 19:
        if (jt(Ct), h = t.memoizedState, h === null) return an(t), null;
        if (l = (t.flags & 128) !== 0, w = h.rendering, w === null) if (l) rl(h, !1);
        else {
          if (Ht !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (w = ua(e), w !== null) {
              for (t.flags |= 128, rl(h, !1), l = w.updateQueue, l !== null && (t.updateQueue = l, t.flags |= 4), t.subtreeFlags = 0, l = s, s = t.child; s !== null; ) h = s, e = l, h.flags &= 14680066, w = h.alternate, w === null ? (h.childLanes = 0, h.lanes = e, h.child = null, h.subtreeFlags = 0, h.memoizedProps = null, h.memoizedState = null, h.updateQueue = null, h.dependencies = null, h.stateNode = null) : (h.childLanes = w.childLanes, h.lanes = w.lanes, h.child = w.child, h.subtreeFlags = 0, h.deletions = null, h.memoizedProps = w.memoizedProps, h.memoizedState = w.memoizedState, h.updateQueue = w.updateQueue, h.type = w.type, e = w.dependencies, h.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), s = s.sibling;
              return vt(Ct, Ct.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          h.tail !== null && We() > ci && (t.flags |= 128, l = !0, rl(h, !1), t.lanes = 4194304);
        }
        else {
          if (!l) if (e = ua(w), e !== null) {
            if (t.flags |= 128, l = !0, s = e.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), rl(h, !0), h.tail === null && h.tailMode === "hidden" && !w.alternate && !St) return an(t), null;
          } else 2 * We() - h.renderingStartTime > ci && s !== 1073741824 && (t.flags |= 128, l = !0, rl(h, !1), t.lanes = 4194304);
          h.isBackwards ? (w.sibling = t.child, t.child = w) : (s = h.last, s !== null ? s.sibling = w : t.child = w, h.last = w);
        }
        return h.tail !== null ? (t = h.tail, h.rendering = t, h.tail = t.sibling, h.renderingStartTime = We(), t.sibling = null, s = Ct.current, vt(Ct, l ? s & 1 | 2 : s & 1), t) : (an(t), null);
      case 22:
      case 23:
        return Du(), l = t.memoizedState !== null, e !== null && e.memoizedState !== null !== l && (t.flags |= 8192), l && (t.mode & 1) !== 0 ? (Un & 1073741824) !== 0 && (an(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : an(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(a(156, t.tag));
  }
  function oy(e, t) {
    switch (Vc(t), t.tag) {
      case 1:
        return Sn(t.type) && Jl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return oi(), jt(bn), jt(on), ou(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return ru(t), null;
      case 13:
        if (jt(Ct), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(a(340));
          ti();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return jt(Ct), null;
      case 4:
        return oi(), null;
      case 10:
        return Qc(t.type._context), null;
      case 22:
      case 23:
        return Du(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var va = !1, cn = !1, iy = typeof WeakSet == "function" ? WeakSet : Set, Re = null;
  function li(e, t) {
    var s = e.ref;
    if (s !== null) if (typeof s == "function") try {
      s(null);
    } catch (l) {
      Mt(e, t, l);
    }
    else s.current = null;
  }
  function Eu(e, t, s) {
    try {
      s();
    } catch (l) {
      Mt(e, t, l);
    }
  }
  var Ah = !1;
  function ly(e, t) {
    if (Dc = ms, e = df(), Mc(e)) {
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
          var w = 0, N = -1, D = -1, oe = 0, pe = 0, ge = e, he = null;
          t: for (; ; ) {
            for (var Le; ge !== s || u !== 0 && ge.nodeType !== 3 || (N = w + u), ge !== h || l !== 0 && ge.nodeType !== 3 || (D = w + l), ge.nodeType === 3 && (w += ge.nodeValue.length), (Le = ge.firstChild) !== null; )
              he = ge, ge = Le;
            for (; ; ) {
              if (ge === e) break t;
              if (he === s && ++oe === u && (N = w), he === h && ++pe === l && (D = w), (Le = ge.nextSibling) !== null) break;
              ge = he, he = ge.parentNode;
            }
            ge = Le;
          }
          s = N === -1 || D === -1 ? null : { start: N, end: D };
        } else s = null;
      }
      s = s || { start: 0, end: 0 };
    } else s = null;
    for (Oc = { focusedElem: e, selectionRange: s }, ms = !1, Re = t; Re !== null; ) if (t = Re, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, Re = e;
    else for (; Re !== null; ) {
      t = Re;
      try {
        var Ae = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Ae !== null) {
              var Pe = Ae.memoizedProps, At = Ae.memoizedState, X = t.stateNode, U = X.getSnapshotBeforeUpdate(t.elementType === t.type ? Pe : mr(t.type, Pe), At);
              X.__reactInternalSnapshotBeforeUpdate = U;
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
        e.return = t.return, Re = e;
        break;
      }
      Re = t.return;
    }
    return Ae = Ah, Ah = !1, Ae;
  }
  function sl(e, t, s) {
    var l = t.updateQueue;
    if (l = l !== null ? l.lastEffect : null, l !== null) {
      var u = l = l.next;
      do {
        if ((u.tag & e) === e) {
          var h = u.destroy;
          u.destroy = void 0, h !== void 0 && Eu(t, s, h);
        }
        u = u.next;
      } while (u !== l);
    }
  }
  function wa(e, t) {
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
  function Cu(e) {
    var t = e.ref;
    if (t !== null) {
      var s = e.stateNode;
      e.tag, e = s, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function zh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, zh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[_r], delete t[Zi], delete t[Hc], delete t[q2], delete t[$2])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Bh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Ph(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Bh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Nu(e, t, s) {
    var l = e.tag;
    if (l === 5 || l === 6) e = e.stateNode, t ? s.nodeType === 8 ? s.parentNode.insertBefore(e, t) : s.insertBefore(e, t) : (s.nodeType === 8 ? (t = s.parentNode, t.insertBefore(e, s)) : (t = s, t.appendChild(e)), s = s._reactRootContainer, s != null || t.onclick !== null || (t.onclick = Xl));
    else if (l !== 4 && (e = e.child, e !== null)) for (Nu(e, t, s), e = e.sibling; e !== null; ) Nu(e, t, s), e = e.sibling;
  }
  function Tu(e, t, s) {
    var l = e.tag;
    if (l === 5 || l === 6) e = e.stateNode, t ? s.insertBefore(e, t) : s.appendChild(e);
    else if (l !== 4 && (e = e.child, e !== null)) for (Tu(e, t, s), e = e.sibling; e !== null; ) Tu(e, t, s), e = e.sibling;
  }
  var Xt = null, yr = !1;
  function Es(e, t, s) {
    for (s = s.child; s !== null; ) Dh(e, t, s), s = s.sibling;
  }
  function Dh(e, t, s) {
    if (wn && typeof wn.onCommitFiberUnmount == "function") try {
      wn.onCommitFiberUnmount(zo, s);
    } catch {
    }
    switch (s.tag) {
      case 5:
        cn || li(s, t);
      case 6:
        var l = Xt, u = yr;
        Xt = null, Es(e, t, s), Xt = l, yr = u, Xt !== null && (yr ? (e = Xt, s = s.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(s) : e.removeChild(s)) : Xt.removeChild(s.stateNode));
        break;
      case 18:
        Xt !== null && (yr ? (e = Xt, s = s.stateNode, e.nodeType === 8 ? Uc(e.parentNode, s) : e.nodeType === 1 && Uc(e, s), ps(e)) : Uc(Xt, s.stateNode));
        break;
      case 4:
        l = Xt, u = yr, Xt = s.stateNode.containerInfo, yr = !0, Es(e, t, s), Xt = l, yr = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!cn && (l = s.updateQueue, l !== null && (l = l.lastEffect, l !== null))) {
          u = l = l.next;
          do {
            var h = u, w = h.destroy;
            h = h.tag, w !== void 0 && ((h & 2) !== 0 || (h & 4) !== 0) && Eu(s, t, w), u = u.next;
          } while (u !== l);
        }
        Es(e, t, s);
        break;
      case 1:
        if (!cn && (li(s, t), l = s.stateNode, typeof l.componentWillUnmount == "function")) try {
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
  function Oh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var s = e.stateNode;
      s === null && (s = e.stateNode = new iy()), t.forEach(function(l) {
        var u = yy.bind(null, e, l);
        s.has(l) || (s.add(l), l.then(u, u));
      });
    }
  }
  function gr(e, t) {
    var s = t.deletions;
    if (s !== null) for (var l = 0; l < s.length; l++) {
      var u = s[l];
      try {
        var h = e, w = t, N = w;
        e: for (; N !== null; ) {
          switch (N.tag) {
            case 5:
              Xt = N.stateNode, yr = !1;
              break e;
            case 3:
              Xt = N.stateNode.containerInfo, yr = !0;
              break e;
            case 4:
              Xt = N.stateNode.containerInfo, yr = !0;
              break e;
          }
          N = N.return;
        }
        if (Xt === null) throw Error(a(160));
        Dh(h, w, u), Xt = null, yr = !1;
        var D = u.alternate;
        D !== null && (D.return = null), u.return = null;
      } catch (oe) {
        Mt(u, t, oe);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Ih(t, e), t = t.sibling;
  }
  function Ih(e, t) {
    var s = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (gr(t, e), Br(e), l & 4) {
          try {
            sl(3, e, e.return), wa(3, e);
          } catch (Pe) {
            Mt(e, e.return, Pe);
          }
          try {
            sl(5, e, e.return);
          } catch (Pe) {
            Mt(e, e.return, Pe);
          }
        }
        break;
      case 1:
        gr(t, e), Br(e), l & 512 && s !== null && li(s, s.return);
        break;
      case 5:
        if (gr(t, e), Br(e), l & 512 && s !== null && li(s, s.return), e.flags & 32) {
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
            var oe = jr(N, h);
            for (w = 0; w < D.length; w += 2) {
              var pe = D[w], ge = D[w + 1];
              pe === "style" ? rt(u, ge) : pe === "dangerouslySetInnerHTML" ? Et(u, ge) : pe === "children" ? Ve(u, ge) : H(u, pe, ge, oe);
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
            u[Zi] = h;
          } catch (Pe) {
            Mt(e, e.return, Pe);
          }
        }
        break;
      case 6:
        if (gr(t, e), Br(e), l & 4) {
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
        if (gr(t, e), Br(e), l & 4 && s !== null && s.memoizedState.isDehydrated) try {
          ps(t.containerInfo);
        } catch (Pe) {
          Mt(e, e.return, Pe);
        }
        break;
      case 4:
        gr(t, e), Br(e);
        break;
      case 13:
        gr(t, e), Br(e), u = e.child, u.flags & 8192 && (h = u.memoizedState !== null, u.stateNode.isHidden = h, !h || u.alternate !== null && u.alternate.memoizedState !== null || (Ru = We())), l & 4 && Oh(e);
        break;
      case 22:
        if (pe = s !== null && s.memoizedState !== null, e.mode & 1 ? (cn = (oe = cn) || pe, gr(t, e), cn = oe) : gr(t, e), Br(e), l & 8192) {
          if (oe = e.memoizedState !== null, (e.stateNode.isHidden = oe) && !pe && (e.mode & 1) !== 0) for (Re = e, pe = e.child; pe !== null; ) {
            for (ge = Re = pe; Re !== null; ) {
              switch (he = Re, Le = he.child, he.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  sl(4, he, he.return);
                  break;
                case 1:
                  li(he, he.return);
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
                  li(he, he.return);
                  break;
                case 22:
                  if (he.memoizedState !== null) {
                    Hh(ge);
                    continue;
                  }
              }
              Le !== null ? (Le.return = he, Re = Le) : Hh(ge);
            }
            pe = pe.sibling;
          }
          e: for (pe = null, ge = e; ; ) {
            if (ge.tag === 5) {
              if (pe === null) {
                pe = ge;
                try {
                  u = ge.stateNode, oe ? (h = u.style, typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none") : (N = ge.stateNode, D = ge.memoizedProps.style, w = D != null && D.hasOwnProperty("display") ? D.display : null, N.style.display = wt("display", w));
                } catch (Pe) {
                  Mt(e, e.return, Pe);
                }
              }
            } else if (ge.tag === 6) {
              if (pe === null) try {
                ge.stateNode.nodeValue = oe ? "" : ge.memoizedProps;
              } catch (Pe) {
                Mt(e, e.return, Pe);
              }
            } else if ((ge.tag !== 22 && ge.tag !== 23 || ge.memoizedState === null || ge === e) && ge.child !== null) {
              ge.child.return = ge, ge = ge.child;
              continue;
            }
            if (ge === e) break e;
            for (; ge.sibling === null; ) {
              if (ge.return === null || ge.return === e) break e;
              pe === ge && (pe = null), ge = ge.return;
            }
            pe === ge && (pe = null), ge.sibling.return = ge.return, ge = ge.sibling;
          }
        }
        break;
      case 19:
        gr(t, e), Br(e), l & 4 && Oh(e);
        break;
      case 21:
        break;
      default:
        gr(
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
            if (Bh(s)) {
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
            var h = Ph(e);
            Tu(e, h, u);
            break;
          case 3:
          case 4:
            var w = l.stateNode.containerInfo, N = Ph(e);
            Nu(e, N, w);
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
  function ay(e, t, s) {
    Re = e, Fh(e);
  }
  function Fh(e, t, s) {
    for (var l = (e.mode & 1) !== 0; Re !== null; ) {
      var u = Re, h = u.child;
      if (u.tag === 22 && l) {
        var w = u.memoizedState !== null || va;
        if (!w) {
          var N = u.alternate, D = N !== null && N.memoizedState !== null || cn;
          N = va;
          var oe = cn;
          if (va = w, (cn = D) && !oe) for (Re = u; Re !== null; ) w = Re, D = w.child, w.tag === 22 && w.memoizedState !== null ? qh(u) : D !== null ? (D.return = w, Re = D) : qh(u);
          for (; h !== null; ) Re = h, Fh(h), h = h.sibling;
          Re = u, va = N, cn = oe;
        }
        Uh(e);
      } else (u.subtreeFlags & 8772) !== 0 && h !== null ? (h.return = u, Re = h) : Uh(e);
    }
  }
  function Uh(e) {
    for (; Re !== null; ) {
      var t = Re;
      if ((t.flags & 8772) !== 0) {
        var s = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              cn || wa(5, t);
              break;
            case 1:
              var l = t.stateNode;
              if (t.flags & 4 && !cn) if (s === null) l.componentDidMount();
              else {
                var u = t.elementType === t.type ? s.memoizedProps : mr(t.type, s.memoizedProps);
                l.componentDidUpdate(u, s.memoizedState, l.__reactInternalSnapshotBeforeUpdate);
              }
              var h = t.updateQueue;
              h !== null && Hf(t, h, l);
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
                Hf(t, w, s);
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
                var oe = t.alternate;
                if (oe !== null) {
                  var pe = oe.memoizedState;
                  if (pe !== null) {
                    var ge = pe.dehydrated;
                    ge !== null && ps(ge);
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
          cn || t.flags & 512 && Cu(t);
        } catch (he) {
          Mt(t, t.return, he);
        }
      }
      if (t === e) {
        Re = null;
        break;
      }
      if (s = t.sibling, s !== null) {
        s.return = t.return, Re = s;
        break;
      }
      Re = t.return;
    }
  }
  function Hh(e) {
    for (; Re !== null; ) {
      var t = Re;
      if (t === e) {
        Re = null;
        break;
      }
      var s = t.sibling;
      if (s !== null) {
        s.return = t.return, Re = s;
        break;
      }
      Re = t.return;
    }
  }
  function qh(e) {
    for (; Re !== null; ) {
      var t = Re;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var s = t.return;
            try {
              wa(4, t);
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
              Cu(t);
            } catch (D) {
              Mt(t, h, D);
            }
            break;
          case 5:
            var w = t.return;
            try {
              Cu(t);
            } catch (D) {
              Mt(t, w, D);
            }
        }
      } catch (D) {
        Mt(t, t.return, D);
      }
      if (t === e) {
        Re = null;
        break;
      }
      var N = t.sibling;
      if (N !== null) {
        N.return = t.return, Re = N;
        break;
      }
      Re = t.return;
    }
  }
  var cy = Math.ceil, ka = q.ReactCurrentDispatcher, Mu = q.ReactCurrentOwner, nr = q.ReactCurrentBatchConfig, lt = 0, Yt = null, It = null, Qt = 0, Un = 0, ai = ws(0), Ht = 0, ol = null, mo = 0, ja = 0, Lu = 0, il = null, Cn = null, Ru = 0, ci = 1 / 0, Jr = null, ba = !1, _u = null, Cs = null, Sa = !1, Ns = null, Ea = 0, ll = 0, Au = null, Ca = -1, Na = 0;
  function pn() {
    return (lt & 6) !== 0 ? We() : Ca !== -1 ? Ca : Ca = We();
  }
  function Ts(e) {
    return (e.mode & 1) === 0 ? 1 : (lt & 2) !== 0 && Qt !== 0 ? Qt & -Qt : V2.transition !== null ? (Na === 0 && (Na = cs()), Na) : (e = ct, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Mi(e.type)), e);
  }
  function xr(e, t, s, l) {
    if (50 < ll) throw ll = 0, Au = null, Error(a(185));
    Yn(e, s, l), ((lt & 2) === 0 || e !== Yt) && (e === Yt && ((lt & 2) === 0 && (ja |= s), Ht === 4 && Ms(e, Qt)), Nn(e, l), s === 1 && lt === 0 && (t.mode & 1) === 0 && (ci = We() + 500, ta && js()));
  }
  function Nn(e, t) {
    var s = e.callbackNode;
    kc(e, t);
    var l = as(e, e === Yt ? Qt : 0);
    if (l === 0) s !== null && bt(s), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = l & -l, e.callbackPriority !== t) {
      if (s != null && bt(s), t === 1) e.tag === 0 ? W2(Wh.bind(null, e)) : Lf(Wh.bind(null, e)), U2(function() {
        (lt & 6) === 0 && js();
      }), s = null;
      else {
        switch (Zs(l)) {
          case 1:
            s = Sr;
            break;
          case 4:
            s = _o;
            break;
          case 16:
            s = ls;
            break;
          case 536870912:
            s = _l;
            break;
          default:
            s = ls;
        }
        s = Jh(s, $h.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = s;
    }
  }
  function $h(e, t) {
    if (Ca = -1, Na = 0, (lt & 6) !== 0) throw Error(a(327));
    var s = e.callbackNode;
    if (ui() && e.callbackNode !== s) return null;
    var l = as(e, e === Yt ? Qt : 0);
    if (l === 0) return null;
    if ((l & 30) !== 0 || (l & e.expiredLanes) !== 0 || t) t = Ta(e, l);
    else {
      t = l;
      var u = lt;
      lt |= 2;
      var h = Zh();
      (Yt !== e || Qt !== t) && (Jr = null, ci = We() + 500, go(e, t));
      do
        try {
          fy();
          break;
        } catch (N) {
          Vh(e, N);
        }
      while (!0);
      Xc(), ka.current = h, lt = u, It !== null ? t = 0 : (Yt = null, Qt = 0, t = Ht);
    }
    if (t !== 0) {
      if (t === 2 && (u = Ws(e), u !== 0 && (l = u, t = zu(e, u))), t === 1) throw s = ol, go(e, 0), Ms(e, l), Nn(e, We()), s;
      if (t === 6) Ms(e, l);
      else {
        if (u = e.current.alternate, (l & 30) === 0 && !uy(u) && (t = Ta(e, l), t === 2 && (h = Ws(e), h !== 0 && (l = h, t = zu(e, h))), t === 1)) throw s = ol, go(e, 0), Ms(e, l), Nn(e, We()), s;
        switch (e.finishedWork = u, e.finishedLanes = l, t) {
          case 0:
          case 1:
            throw Error(a(345));
          case 2:
            xo(e, Cn, Jr);
            break;
          case 3:
            if (Ms(e, l), (l & 130023424) === l && (t = Ru + 500 - We(), 10 < t)) {
              if (as(e, 0) !== 0) break;
              if (u = e.suspendedLanes, (u & l) !== l) {
                pn(), e.pingedLanes |= e.suspendedLanes & u;
                break;
              }
              e.timeoutHandle = Fc(xo.bind(null, e, Cn, Jr), t);
              break;
            }
            xo(e, Cn, Jr);
            break;
          case 4:
            if (Ms(e, l), (l & 4194240) === l) break;
            for (t = e.eventTimes, u = -1; 0 < l; ) {
              var w = 31 - Wt(l);
              h = 1 << w, w = t[w], w > u && (u = w), l &= ~h;
            }
            if (l = u, l = We() - l, l = (120 > l ? 120 : 480 > l ? 480 : 1080 > l ? 1080 : 1920 > l ? 1920 : 3e3 > l ? 3e3 : 4320 > l ? 4320 : 1960 * cy(l / 1960)) - l, 10 < l) {
              e.timeoutHandle = Fc(xo.bind(null, e, Cn, Jr), l);
              break;
            }
            xo(e, Cn, Jr);
            break;
          case 5:
            xo(e, Cn, Jr);
            break;
          default:
            throw Error(a(329));
        }
      }
    }
    return Nn(e, We()), e.callbackNode === s ? $h.bind(null, e) : null;
  }
  function zu(e, t) {
    var s = il;
    return e.current.memoizedState.isDehydrated && (go(e, t).flags |= 256), e = Ta(e, t), e !== 2 && (t = Cn, Cn = s, t !== null && Bu(t)), e;
  }
  function Bu(e) {
    Cn === null ? Cn = e : Cn.push.apply(Cn, e);
  }
  function uy(e) {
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
    for (t &= ~Lu, t &= ~ja, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var s = 31 - Wt(t), l = 1 << s;
      e[s] = -1, t &= ~l;
    }
  }
  function Wh(e) {
    if ((lt & 6) !== 0) throw Error(a(327));
    ui();
    var t = as(e, 0);
    if ((t & 1) === 0) return Nn(e, We()), null;
    var s = Ta(e, t);
    if (e.tag !== 0 && s === 2) {
      var l = Ws(e);
      l !== 0 && (t = l, s = zu(e, l));
    }
    if (s === 1) throw s = ol, go(e, 0), Ms(e, t), Nn(e, We()), s;
    if (s === 6) throw Error(a(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, xo(e, Cn, Jr), Nn(e, We()), null;
  }
  function Pu(e, t) {
    var s = lt;
    lt |= 1;
    try {
      return e(t);
    } finally {
      lt = s, lt === 0 && (ci = We() + 500, ta && js());
    }
  }
  function yo(e) {
    Ns !== null && Ns.tag === 0 && (lt & 6) === 0 && ui();
    var t = lt;
    lt |= 1;
    var s = nr.transition, l = ct;
    try {
      if (nr.transition = null, ct = 1, e) return e();
    } finally {
      ct = l, nr.transition = s, lt = t, (lt & 6) === 0 && js();
    }
  }
  function Du() {
    Un = ai.current, jt(ai);
  }
  function go(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var s = e.timeoutHandle;
    if (s !== -1 && (e.timeoutHandle = -1, F2(s)), It !== null) for (s = It.return; s !== null; ) {
      var l = s;
      switch (Vc(l), l.tag) {
        case 1:
          l = l.type.childContextTypes, l != null && Jl();
          break;
        case 3:
          oi(), jt(bn), jt(on), ou();
          break;
        case 5:
          ru(l);
          break;
        case 4:
          oi();
          break;
        case 13:
          jt(Ct);
          break;
        case 19:
          jt(Ct);
          break;
        case 10:
          Qc(l.type._context);
          break;
        case 22:
        case 23:
          Du();
      }
      s = s.return;
    }
    if (Yt = e, It = e = Ls(e.current, null), Qt = Un = t, Ht = 0, ol = null, Lu = ja = mo = 0, Cn = il = null, fo !== null) {
      for (t = 0; t < fo.length; t++) if (s = fo[t], l = s.interleaved, l !== null) {
        s.interleaved = null;
        var u = l.next, h = s.pending;
        if (h !== null) {
          var w = h.next;
          h.next = u, l.next = w;
        }
        s.pending = l;
      }
      fo = null;
    }
    return e;
  }
  function Vh(e, t) {
    do {
      var s = It;
      try {
        if (Xc(), da.current = ma, fa) {
          for (var l = Nt.memoizedState; l !== null; ) {
            var u = l.queue;
            u !== null && (u.pending = null), l = l.next;
          }
          fa = !1;
        }
        if (po = 0, Zt = Ut = Nt = null, Ji = !1, el = 0, Mu.current = null, s === null || s.return === null) {
          Ht = 1, ol = t, It = null;
          break;
        }
        e: {
          var h = e, w = s.return, N = s, D = t;
          if (t = Qt, N.flags |= 32768, D !== null && typeof D == "object" && typeof D.then == "function") {
            var oe = D, pe = N, ge = pe.tag;
            if ((pe.mode & 1) === 0 && (ge === 0 || ge === 11 || ge === 15)) {
              var he = pe.alternate;
              he ? (pe.updateQueue = he.updateQueue, pe.memoizedState = he.memoizedState, pe.lanes = he.lanes) : (pe.updateQueue = null, pe.memoizedState = null);
            }
            var Le = gh(w);
            if (Le !== null) {
              Le.flags &= -257, xh(Le, w, N, h, t), Le.mode & 1 && yh(h, oe, t), t = Le, D = oe;
              var Ae = t.updateQueue;
              if (Ae === null) {
                var Pe = /* @__PURE__ */ new Set();
                Pe.add(D), t.updateQueue = Pe;
              } else Ae.add(D);
              break e;
            } else {
              if ((t & 1) === 0) {
                yh(h, oe, t), Ou();
                break e;
              }
              D = Error(a(426));
            }
          } else if (St && N.mode & 1) {
            var At = gh(w);
            if (At !== null) {
              (At.flags & 65536) === 0 && (At.flags |= 256), xh(At, w, N, h, t), Gc(ii(D, N));
              break e;
            }
          }
          h = D = ii(D, N), Ht !== 4 && (Ht = 2), il === null ? il = [h] : il.push(h), h = w;
          do {
            switch (h.tag) {
              case 3:
                h.flags |= 65536, t &= -t, h.lanes |= t;
                var X = ph(h, D, t);
                Uf(h, X);
                break e;
              case 1:
                N = D;
                var U = h.type, ee = h.stateNode;
                if ((h.flags & 128) === 0 && (typeof U.getDerivedStateFromError == "function" || ee !== null && typeof ee.componentDidCatch == "function" && (Cs === null || !Cs.has(ee)))) {
                  h.flags |= 65536, t &= -t, h.lanes |= t;
                  var we = mh(h, N, t);
                  Uf(h, we);
                  break e;
                }
            }
            h = h.return;
          } while (h !== null);
        }
        Gh(s);
      } catch (Oe) {
        t = Oe, It === s && s !== null && (It = s = s.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Zh() {
    var e = ka.current;
    return ka.current = ma, e === null ? ma : e;
  }
  function Ou() {
    (Ht === 0 || Ht === 3 || Ht === 2) && (Ht = 4), Yt === null || (mo & 268435455) === 0 && (ja & 268435455) === 0 || Ms(Yt, Qt);
  }
  function Ta(e, t) {
    var s = lt;
    lt |= 2;
    var l = Zh();
    (Yt !== e || Qt !== t) && (Jr = null, go(e, t));
    do
      try {
        dy();
        break;
      } catch (u) {
        Vh(e, u);
      }
    while (!0);
    if (Xc(), lt = s, ka.current = l, It !== null) throw Error(a(261));
    return Yt = null, Qt = 0, Ht;
  }
  function dy() {
    for (; It !== null; ) Yh(It);
  }
  function fy() {
    for (; It !== null && !is(); ) Yh(It);
  }
  function Yh(e) {
    var t = Qh(e.alternate, e, Un);
    e.memoizedProps = e.pendingProps, t === null ? Gh(e) : It = t, Mu.current = null;
  }
  function Gh(e) {
    var t = e;
    do {
      var s = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (s = sy(s, t, Un), s !== null) {
          It = s;
          return;
        }
      } else {
        if (s = oy(s, t), s !== null) {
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
  function xo(e, t, s) {
    var l = ct, u = nr.transition;
    try {
      nr.transition = null, ct = 1, hy(e, t, s, l);
    } finally {
      nr.transition = u, ct = l;
    }
    return null;
  }
  function hy(e, t, s, l) {
    do
      ui();
    while (Ns !== null);
    if ((lt & 6) !== 0) throw Error(a(327));
    s = e.finishedWork;
    var u = e.finishedLanes;
    if (s === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, s === e.current) throw Error(a(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var h = s.lanes | s.childLanes;
    if (Vs(e, h), e === Yt && (It = Yt = null, Qt = 0), (s.subtreeFlags & 2064) === 0 && (s.flags & 2064) === 0 || Sa || (Sa = !0, Jh(ls, function() {
      return ui(), null;
    })), h = (s.flags & 15990) !== 0, (s.subtreeFlags & 15990) !== 0 || h) {
      h = nr.transition, nr.transition = null;
      var w = ct;
      ct = 1;
      var N = lt;
      lt |= 4, Mu.current = null, ly(e, s), Ih(s, e), A2(Oc), ms = !!Dc, Oc = Dc = null, e.current = s, ay(s), rn(), lt = N, ct = w, nr.transition = h;
    } else e.current = s;
    if (Sa && (Sa = !1, Ns = e, Ea = u), h = e.pendingLanes, h === 0 && (Cs = null), wc(s.stateNode), Nn(e, We()), t !== null) for (l = e.onRecoverableError, s = 0; s < t.length; s++) u = t[s], l(u.value, { componentStack: u.stack, digest: u.digest });
    if (ba) throw ba = !1, e = _u, _u = null, e;
    return (Ea & 1) !== 0 && e.tag !== 0 && ui(), h = e.pendingLanes, (h & 1) !== 0 ? e === Au ? ll++ : (ll = 0, Au = e) : ll = 0, js(), null;
  }
  function ui() {
    if (Ns !== null) {
      var e = Zs(Ea), t = nr.transition, s = ct;
      try {
        if (nr.transition = null, ct = 16 > e ? 16 : e, Ns === null) var l = !1;
        else {
          if (e = Ns, Ns = null, Ea = 0, (lt & 6) !== 0) throw Error(a(331));
          var u = lt;
          for (lt |= 4, Re = e.current; Re !== null; ) {
            var h = Re, w = h.child;
            if ((Re.flags & 16) !== 0) {
              var N = h.deletions;
              if (N !== null) {
                for (var D = 0; D < N.length; D++) {
                  var oe = N[D];
                  for (Re = oe; Re !== null; ) {
                    var pe = Re;
                    switch (pe.tag) {
                      case 0:
                      case 11:
                      case 15:
                        sl(8, pe, h);
                    }
                    var ge = pe.child;
                    if (ge !== null) ge.return = pe, Re = ge;
                    else for (; Re !== null; ) {
                      pe = Re;
                      var he = pe.sibling, Le = pe.return;
                      if (zh(pe), pe === oe) {
                        Re = null;
                        break;
                      }
                      if (he !== null) {
                        he.return = Le, Re = he;
                        break;
                      }
                      Re = Le;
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
                Re = h;
              }
            }
            if ((h.subtreeFlags & 2064) !== 0 && w !== null) w.return = h, Re = w;
            else e: for (; Re !== null; ) {
              if (h = Re, (h.flags & 2048) !== 0) switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  sl(9, h, h.return);
              }
              var X = h.sibling;
              if (X !== null) {
                X.return = h.return, Re = X;
                break e;
              }
              Re = h.return;
            }
          }
          var U = e.current;
          for (Re = U; Re !== null; ) {
            w = Re;
            var ee = w.child;
            if ((w.subtreeFlags & 2064) !== 0 && ee !== null) ee.return = w, Re = ee;
            else e: for (w = U; Re !== null; ) {
              if (N = Re, (N.flags & 2048) !== 0) try {
                switch (N.tag) {
                  case 0:
                  case 11:
                  case 15:
                    wa(9, N);
                }
              } catch (Oe) {
                Mt(N, N.return, Oe);
              }
              if (N === w) {
                Re = null;
                break e;
              }
              var we = N.sibling;
              if (we !== null) {
                we.return = N.return, Re = we;
                break e;
              }
              Re = N.return;
            }
          }
          if (lt = u, js(), wn && typeof wn.onPostCommitFiberRoot == "function") try {
            wn.onPostCommitFiberRoot(zo, e);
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
  function Kh(e, t, s) {
    t = ii(s, t), t = ph(e, t, 1), e = Ss(e, t, 1), t = pn(), e !== null && (Yn(e, 1, t), Nn(e, t));
  }
  function Mt(e, t, s) {
    if (e.tag === 3) Kh(e, e, s);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Kh(t, e, s);
        break;
      } else if (t.tag === 1) {
        var l = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Cs === null || !Cs.has(l))) {
          e = ii(s, e), e = mh(t, e, 1), t = Ss(t, e, 1), e = pn(), t !== null && (Yn(t, 1, e), Nn(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function py(e, t, s) {
    var l = e.pingCache;
    l !== null && l.delete(t), t = pn(), e.pingedLanes |= e.suspendedLanes & s, Yt === e && (Qt & s) === s && (Ht === 4 || Ht === 3 && (Qt & 130023424) === Qt && 500 > We() - Ru ? go(e, 0) : Lu |= s), Nn(e, t);
  }
  function Xh(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = qs, qs <<= 1, (qs & 130023424) === 0 && (qs = 4194304)));
    var s = pn();
    e = Kr(e, t), e !== null && (Yn(e, t, s), Nn(e, s));
  }
  function my(e) {
    var t = e.memoizedState, s = 0;
    t !== null && (s = t.retryLane), Xh(e, s);
  }
  function yy(e, t) {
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
    l !== null && l.delete(t), Xh(e, s);
  }
  var Qh;
  Qh = function(e, t, s) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || bn.current) En = !0;
    else {
      if ((e.lanes & s) === 0 && (t.flags & 128) === 0) return En = !1, ry(e, t, s);
      En = (e.flags & 131072) !== 0;
    }
    else En = !1, St && (t.flags & 1048576) !== 0 && Rf(t, ra, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var l = t.type;
        xa(e, t), e = t.pendingProps;
        var u = Qo(t, on.current);
        si(t, s), u = au(null, t, l, e, u, s);
        var h = cu();
        return t.flags |= 1, typeof u == "object" && u !== null && typeof u.render == "function" && u.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Sn(l) ? (h = !0, ea(t)) : h = !1, t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, tu(t), u.updater = ya, t.stateNode = u, u._reactInternals = t, mu(t, l, e, s), t = vu(null, t, l, !0, h, s)) : (t.tag = 0, St && h && Wc(t), hn(null, t, u, s), t = t.child), t;
      case 16:
        l = t.elementType;
        e: {
          switch (xa(e, t), e = t.pendingProps, u = l._init, l = u(l._payload), t.type = l, u = t.tag = xy(l), e = mr(l, e), u) {
            case 0:
              t = xu(null, t, l, e, s);
              break e;
            case 1:
              t = Sh(null, t, l, e, s);
              break e;
            case 11:
              t = vh(null, t, l, e, s);
              break e;
            case 14:
              t = wh(null, t, l, mr(l.type, e), s);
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
        return l = t.type, u = t.pendingProps, u = t.elementType === l ? u : mr(l, u), xu(e, t, l, u, s);
      case 1:
        return l = t.type, u = t.pendingProps, u = t.elementType === l ? u : mr(l, u), Sh(e, t, l, u, s);
      case 3:
        e: {
          if (Eh(t), e === null) throw Error(a(387));
          l = t.pendingProps, h = t.memoizedState, u = h.element, Ff(e, t), ca(t, l, null, s);
          var w = t.memoizedState;
          if (l = w.element, h.isDehydrated) if (h = { element: l, isDehydrated: !1, cache: w.cache, pendingSuspenseBoundaries: w.pendingSuspenseBoundaries, transitions: w.transitions }, t.updateQueue.baseState = h, t.memoizedState = h, t.flags & 256) {
            u = ii(Error(a(423)), t), t = Ch(e, t, l, s, u);
            break e;
          } else if (l !== u) {
            u = ii(Error(a(424)), t), t = Ch(e, t, l, s, u);
            break e;
          } else for (Fn = vs(t.stateNode.containerInfo.firstChild), In = t, St = !0, pr = null, s = Of(t, null, l, s), t.child = s; s; ) s.flags = s.flags & -3 | 4096, s = s.sibling;
          else {
            if (ti(), l === u) {
              t = Qr(e, t, s);
              break e;
            }
            hn(e, t, l, s);
          }
          t = t.child;
        }
        return t;
      case 5:
        return qf(t), e === null && Yc(t), l = t.type, u = t.pendingProps, h = e !== null ? e.memoizedProps : null, w = u.children, Ic(l, u) ? w = null : h !== null && Ic(l, h) && (t.flags |= 32), bh(e, t), hn(e, t, w, s), t.child;
      case 6:
        return e === null && Yc(t), null;
      case 13:
        return Nh(e, t, s);
      case 4:
        return nu(t, t.stateNode.containerInfo), l = t.pendingProps, e === null ? t.child = ni(t, null, l, s) : hn(e, t, l, s), t.child;
      case 11:
        return l = t.type, u = t.pendingProps, u = t.elementType === l ? u : mr(l, u), vh(e, t, l, u, s);
      case 7:
        return hn(e, t, t.pendingProps, s), t.child;
      case 8:
        return hn(e, t, t.pendingProps.children, s), t.child;
      case 12:
        return hn(e, t, t.pendingProps.children, s), t.child;
      case 10:
        e: {
          if (l = t.type._context, u = t.pendingProps, h = t.memoizedProps, w = u.value, vt(ia, l._currentValue), l._currentValue = w, h !== null) if (it(h.value, w)) {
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
                    var oe = h.updateQueue;
                    if (oe !== null) {
                      oe = oe.shared;
                      var pe = oe.pending;
                      pe === null ? D.next = D : (D.next = pe.next, pe.next = D), oe.pending = D;
                    }
                  }
                  h.lanes |= s, D = h.alternate, D !== null && (D.lanes |= s), Jc(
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
              w.lanes |= s, N = w.alternate, N !== null && (N.lanes |= s), Jc(w, s, t), w = h.sibling;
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
        return u = t.type, l = t.pendingProps.children, si(t, s), u = er(u), l = l(u), t.flags |= 1, hn(e, t, l, s), t.child;
      case 14:
        return l = t.type, u = mr(l, t.pendingProps), u = mr(l.type, u), wh(e, t, l, u, s);
      case 15:
        return kh(e, t, t.type, t.pendingProps, s);
      case 17:
        return l = t.type, u = t.pendingProps, u = t.elementType === l ? u : mr(l, u), xa(e, t), t.tag = 1, Sn(l) ? (e = !0, ea(t)) : e = !1, si(t, s), fh(t, l, u), mu(t, l, u, s), vu(null, t, l, !0, e, s);
      case 19:
        return Mh(e, t, s);
      case 22:
        return jh(e, t, s);
    }
    throw Error(a(156, t.tag));
  };
  function Jh(e, t) {
    return vn(e, t);
  }
  function gy(e, t, s, l) {
    this.tag = e, this.key = s, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function rr(e, t, s, l) {
    return new gy(e, t, s, l);
  }
  function Iu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function xy(e) {
    if (typeof e == "function") return Iu(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Z) return 11;
      if (e === I) return 14;
    }
    return 2;
  }
  function Ls(e, t) {
    var s = e.alternate;
    return s === null ? (s = rr(e.tag, t, e.key, e.mode), s.elementType = e.elementType, s.type = e.type, s.stateNode = e.stateNode, s.alternate = e, e.alternate = s) : (s.pendingProps = t, s.type = e.type, s.flags = 0, s.subtreeFlags = 0, s.deletions = null), s.flags = e.flags & 14680064, s.childLanes = e.childLanes, s.lanes = e.lanes, s.child = e.child, s.memoizedProps = e.memoizedProps, s.memoizedState = e.memoizedState, s.updateQueue = e.updateQueue, t = e.dependencies, s.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, s.sibling = e.sibling, s.index = e.index, s.ref = e.ref, s;
  }
  function Ma(e, t, s, l, u, h) {
    var w = 2;
    if (l = e, typeof e == "function") Iu(e) && (w = 1);
    else if (typeof e == "string") w = 5;
    else e: switch (e) {
      case ne:
        return vo(s.children, u, h, t);
      case $:
        w = 8, u |= 8;
        break;
      case Q:
        return e = rr(12, s, t, u | 2), e.elementType = Q, e.lanes = h, e;
      case de:
        return e = rr(13, s, t, u), e.elementType = de, e.lanes = h, e;
      case ae:
        return e = rr(19, s, t, u), e.elementType = ae, e.lanes = h, e;
      case V:
        return La(s, u, h, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case z:
            w = 10;
            break e;
          case K:
            w = 9;
            break e;
          case Z:
            w = 11;
            break e;
          case I:
            w = 14;
            break e;
          case _:
            w = 16, l = null;
            break e;
        }
        throw Error(a(130, e == null ? e : typeof e, ""));
    }
    return t = rr(w, s, t, u), t.elementType = e, t.type = l, t.lanes = h, t;
  }
  function vo(e, t, s, l) {
    return e = rr(7, e, l, t), e.lanes = s, e;
  }
  function La(e, t, s, l) {
    return e = rr(22, e, l, t), e.elementType = V, e.lanes = s, e.stateNode = { isHidden: !1 }, e;
  }
  function Fu(e, t, s) {
    return e = rr(6, e, null, t), e.lanes = s, e;
  }
  function Uu(e, t, s) {
    return t = rr(4, e.children !== null ? e.children : [], e.key, t), t.lanes = s, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function vy(e, t, s, l, u) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Bo(0), this.expirationTimes = Bo(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Bo(0), this.identifierPrefix = l, this.onRecoverableError = u, this.mutableSourceEagerHydrationData = null;
  }
  function Hu(e, t, s, l, u, h, w, N, D) {
    return e = new vy(e, t, s, N, D), t === 1 ? (t = 1, h === !0 && (t |= 8)) : t = 0, h = rr(3, null, null, t), e.current = h, h.stateNode = e, h.memoizedState = { element: l, isDehydrated: s, cache: null, transitions: null, pendingSuspenseBoundaries: null }, tu(h), e;
  }
  function wy(e, t, s) {
    var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: J, key: l == null ? null : "" + l, children: e, containerInfo: t, implementation: s };
  }
  function e1(e) {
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
      if (Sn(s)) return Tf(e, s, t);
    }
    return t;
  }
  function t1(e, t, s, l, u, h, w, N, D) {
    return e = Hu(s, l, !0, e, u, h, w, N, D), e.context = e1(null), s = e.current, l = pn(), u = Ts(s), h = Xr(l, u), h.callback = t ?? null, Ss(s, h, u), e.current.lanes = u, Yn(e, u, l), Nn(e, l), e;
  }
  function Ra(e, t, s, l) {
    var u = t.current, h = pn(), w = Ts(u);
    return s = e1(s), t.context === null ? t.context = s : t.pendingContext = s, t = Xr(h, w), t.payload = { element: e }, l = l === void 0 ? null : l, l !== null && (t.callback = l), e = Ss(u, t, w), e !== null && (xr(e, u, w, h), aa(e, u, w)), w;
  }
  function _a(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function n1(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var s = e.retryLane;
      e.retryLane = s !== 0 && s < t ? s : t;
    }
  }
  function qu(e, t) {
    n1(e, t), (e = e.alternate) && n1(e, t);
  }
  function ky() {
    return null;
  }
  var r1 = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function $u(e) {
    this._internalRoot = e;
  }
  Aa.prototype.render = $u.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(a(409));
    Ra(e, t, null, null);
  }, Aa.prototype.unmount = $u.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      yo(function() {
        Ra(null, e, null, null);
      }), t[Vr] = null;
    }
  };
  function Aa(e) {
    this._internalRoot = e;
  }
  Aa.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Ni();
      e = { blockedOn: null, target: e, priority: t };
      for (var s = 0; s < Pt.length && t !== 0 && t < Pt[s].priority; s++) ;
      Pt.splice(s, 0, e), s === 0 && ds(e);
    }
  };
  function Wu(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function za(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function s1() {
  }
  function jy(e, t, s, l, u) {
    if (u) {
      if (typeof l == "function") {
        var h = l;
        l = function() {
          var oe = _a(w);
          h.call(oe);
        };
      }
      var w = t1(t, l, e, 0, null, !1, !1, "", s1);
      return e._reactRootContainer = w, e[Vr] = w.current, Wi(e.nodeType === 8 ? e.parentNode : e), yo(), w;
    }
    for (; u = e.lastChild; ) e.removeChild(u);
    if (typeof l == "function") {
      var N = l;
      l = function() {
        var oe = _a(D);
        N.call(oe);
      };
    }
    var D = Hu(e, 0, !1, null, null, !1, !1, "", s1);
    return e._reactRootContainer = D, e[Vr] = D.current, Wi(e.nodeType === 8 ? e.parentNode : e), yo(function() {
      Ra(t, D, s, l);
    }), D;
  }
  function Ba(e, t, s, l, u) {
    var h = s._reactRootContainer;
    if (h) {
      var w = h;
      if (typeof u == "function") {
        var N = u;
        u = function() {
          var D = _a(w);
          N.call(D);
        };
      }
      Ra(t, w, e, u);
    } else w = jy(s, t, e, u, l);
    return _a(w);
  }
  Ur = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var s = $s(t.pendingLanes);
          s !== 0 && (Bn(t, s | 1), Nn(t, We()), (lt & 6) === 0 && (ci = We() + 500, js()));
        }
        break;
      case 13:
        yo(function() {
          var l = Kr(e, 1);
          if (l !== null) {
            var u = pn();
            xr(l, e, 1, u);
          }
        }), qu(e, 1);
    }
  }, Hr = function(e) {
    if (e.tag === 13) {
      var t = Kr(e, 134217728);
      if (t !== null) {
        var s = pn();
        xr(t, e, 134217728, s);
      }
      qu(e, 134217728);
    }
  }, Ci = function(e) {
    if (e.tag === 13) {
      var t = Ts(e), s = Kr(e, t);
      if (s !== null) {
        var l = pn();
        xr(s, e, t, l);
      }
      qu(e, t);
    }
  }, Ni = function() {
    return ct;
  }, Po = function(e, t) {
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
              var u = Ql(l);
              if (!u) throw Error(a(90));
              _e(l), Ce(l, u);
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
  }, mn = Pu, yn = yo;
  var by = { usingClientEntryPoint: !1, Events: [Yi, Ko, Ql, ss, nn, Pu] }, al = { findFiberByHostInstance: lo, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Sy = { bundleType: al.bundleType, version: al.version, rendererPackageName: al.rendererPackageName, rendererConfig: al.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: q.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Ft(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: al.findFiberByHostInstance || ky, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Pa = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Pa.isDisabled && Pa.supportsFiber) try {
      zo = Pa.inject(Sy), wn = Pa;
    } catch {
    }
  }
  return Tn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = by, Tn.createPortal = function(e, t) {
    var s = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Wu(t)) throw Error(a(200));
    return wy(e, t, null, s);
  }, Tn.createRoot = function(e, t) {
    if (!Wu(e)) throw Error(a(299));
    var s = !1, l = "", u = r1;
    return t != null && (t.unstable_strictMode === !0 && (s = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onRecoverableError !== void 0 && (u = t.onRecoverableError)), t = Hu(e, 1, !1, null, null, s, !1, l, u), e[Vr] = t.current, Wi(e.nodeType === 8 ? e.parentNode : e), new $u(t);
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
    if (!za(t)) throw Error(a(200));
    return Ba(null, e, t, !0, s);
  }, Tn.hydrateRoot = function(e, t, s) {
    if (!Wu(e)) throw Error(a(405));
    var l = s != null && s.hydratedSources || null, u = !1, h = "", w = r1;
    if (s != null && (s.unstable_strictMode === !0 && (u = !0), s.identifierPrefix !== void 0 && (h = s.identifierPrefix), s.onRecoverableError !== void 0 && (w = s.onRecoverableError)), t = t1(t, null, e, 1, s ?? null, u, !1, h, w), e[Vr] = t.current, Wi(e), l) for (e = 0; e < l.length; e++) s = l[e], u = s._getVersion, u = u(s._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [s, u] : t.mutableSourceEagerHydrationData.push(
      s,
      u
    );
    return new Aa(t);
  }, Tn.render = function(e, t, s) {
    if (!za(t)) throw Error(a(200));
    return Ba(null, e, t, !1, s);
  }, Tn.unmountComponentAtNode = function(e) {
    if (!za(e)) throw Error(a(40));
    return e._reactRootContainer ? (yo(function() {
      Ba(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Vr] = null;
      });
    }), !0) : !1;
  }, Tn.unstable_batchedUpdates = Pu, Tn.unstable_renderSubtreeIntoContainer = function(e, t, s, l) {
    if (!za(s)) throw Error(a(200));
    if (e == null || e._reactInternals === void 0) throw Error(a(38));
    return Ba(e, t, s, !1, l);
  }, Tn.version = "18.3.1-next-f1338f8080-20240426", Tn;
}
var v1;
function xm() {
  if (v1) return Qu.exports;
  v1 = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (i) {
        console.error(i);
      }
  }
  return r(), Qu.exports = vg(), Qu.exports;
}
var wi = xm(), Oa = {}, w1;
function wg() {
  if (w1) return Oa;
  w1 = 1;
  var r = xm();
  return Oa.createRoot = r.createRoot, Oa.hydrateRoot = r.hydrateRoot, Oa;
}
var Nl = wg(), td = { exports: {} }, nd, k1;
function kg() {
  if (k1) return nd;
  k1 = 1;
  var r = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return nd = r, nd;
}
var rd, j1;
function jg() {
  if (j1) return rd;
  j1 = 1;
  var r = /* @__PURE__ */ kg();
  function i() {
  }
  function a() {
  }
  return a.resetWarningCache = i, rd = function() {
    function o(p, m, y, g, v, x) {
      if (x !== r) {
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
  }, rd;
}
var b1;
function bg() {
  return b1 || (b1 = 1, td.exports = /* @__PURE__ */ jg()()), td.exports;
}
var Sg = /* @__PURE__ */ bg();
const Mn = /* @__PURE__ */ Cy(Sg);
function vm({
  rows: r,
  cols: i,
  columnWidth: a,
  spacing: o,
  duration: c,
  color: d,
  animationType: p,
  pulseEffect: m,
  mouseGlow: y,
  opacityMin: g,
  opacityMax: v,
  background: x,
  staggerScale: k = 1,
  children: E
}) {
  const C = A.useRef(null), b = A.useMemo(() => {
    const F = (r - 1) / 2, G = (i - 1) / 2;
    return Array.from({ length: r * i }, (H, q) => {
      const R = Math.floor(q / i), J = q % i;
      let ne;
      switch (p) {
        case "wave":
          ne = (R + J) * 0.1;
          break;
        case "random":
          ne = Math.random() * c;
          break;
        default:
          ne = Math.hypot(R - F, J - G) * 0.2;
      }
      return ne * k - c / 2;
    });
  }, [p, i, c, r, k]);
  A.useEffect(() => {
    const F = C.current;
    if (!y || !F) return;
    const G = F.closest("[data-grid-surface]") ?? F, H = (R) => {
      if (!(R instanceof PointerEvent) || R.pointerType !== "mouse") return;
      const J = F.getBoundingClientRect();
      F.style.setProperty("--mouse-x", `${R.clientX - J.left}px`), F.style.setProperty("--mouse-y", `${R.clientY - J.top}px`), F.dataset.pointer = "active";
    }, q = () => {
      delete F.dataset.pointer;
    };
    return G.addEventListener("pointermove", H), G.addEventListener("pointerleave", q), () => {
      G.removeEventListener("pointermove", H), G.removeEventListener("pointerleave", q), q();
    };
  }, [y]);
  const M = {
    background: x,
    "--cell-color": d,
    "--cell-duration": `${c}s`,
    "--opacity-min": g,
    "--opacity-max": v
  };
  return /* @__PURE__ */ n.jsxs("div", { ref: C, className: "data-grid-hero relative isolate h-full w-full overflow-hidden", style: M, children: [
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
    y && /* @__PURE__ */ n.jsx("div", { "aria-hidden": "true", className: "data-grid-glow pointer-events-none absolute inset-0" }),
    E && /* @__PURE__ */ n.jsx("div", { className: "data-grid-content relative", children: E })
  ] });
}
vm.propTypes = {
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
function Eg({
  videoId: r,
  language: i,
  comments: a,
  avatar: o,
  translate: c,
  draft: d,
  write: p,
  submit: m,
  like: y
}) {
  const g = i === "ru", [v, x] = A.useState(/* @__PURE__ */ new Set()), [k, E] = A.useState(!1), C = A.useRef(null), b = A.useRef(null), M = a.find((R) => R.id === d.parent), F = /* @__PURE__ */ new Map();
  for (const R of a) {
    if (!R.parent || R.parent === r) continue;
    const J = F.get(R.parent) ?? [];
    J.push(R), F.set(R.parent, J);
  }
  function G(R) {
    if (!g) return "View " + R + (R === 1 ? " reply" : " replies");
    const J = {
      one: "ответ",
      few: "ответа",
      many: "ответов",
      other: "ответов",
      zero: "ответов",
      two: "ответа"
    };
    return "Просмотреть " + R + " " + J[new Intl.PluralRules("ru").select(R)];
  }
  function H(R, J) {
    x((ne) => {
      const $ = new Set(ne);
      return J ? $.add(R) : $.delete(R), $;
    });
  }
  function q(R, J) {
    const ne = R.publishAt ? new Date(R.publishAt) : null;
    return /* @__PURE__ */ n.jsxs("article", { children: [
      o,
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx("b", { children: R.author }),
        /* @__PURE__ */ n.jsx("div", { className: "es-comment-text", children: c(R.text) }),
        /* @__PURE__ */ n.jsxs("div", { className: "es-comment-actions", children: [
          ne && /* @__PURE__ */ n.jsxs(
            "time",
            {
              dateTime: ne.toISOString(),
              title: ne.toLocaleString(i),
              children: [
                ne.getMonth() + 1,
                "-",
                ne.getDate()
              ]
            }
          ),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              onClick: () => {
                p({ ...d, parent: J }), b.current?.focus();
              },
              children: g ? "Ответить" : "Reply"
            }
          ),
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              "aria-label": g ? "Нравится" : "Like comment",
              "aria-pressed": R.liked,
              onClick: () => y(R.id),
              children: [
                /* @__PURE__ */ n.jsx(Hn, { size: 16, fill: R.liked ? "currentColor" : "none" }),
                R.likes + Number(R.liked)
              ]
            }
          )
        ] })
      ] })
    ] }, R.id);
  }
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsxs("div", { className: "es-comment-list", children: [
      /* @__PURE__ */ n.jsxs(
        "div",
        {
          className: "es-thread",
          ref: C,
          onScroll: (R) => E(R.currentTarget.scrollTop > 80),
          children: [
            !a.length && /* @__PURE__ */ n.jsx("p", { children: g ? "Пока нет комментариев" : "No comments yet" }),
            a.filter((R) => R.parent === r || !R.parent).map((R) => {
              const J = F.get(R.id) ?? [], ne = v.has(R.id);
              return /* @__PURE__ */ n.jsxs("div", { "data-comment": R.id, children: [
                q(R, R.id),
                J.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "es-responses", children: [
                  ne && J.map(($) => q($, R.id)),
                  /* @__PURE__ */ n.jsxs(
                    "button",
                    {
                      "aria-expanded": ne,
                      onClick: () => H(R.id, !ne),
                      children: [
                        ne ? g ? "Скрыть" : "Hide" : G(J.length),
                        ne ? /* @__PURE__ */ n.jsx(Qp, { size: 14 }) : /* @__PURE__ */ n.jsx(Gp, { size: 14 })
                      ]
                    }
                  )
                ] })
              ] }, R.id);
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
            g ? "Вернуться наверх" : "Back to top",
            /* @__PURE__ */ n.jsx(Gy, { size: 15 })
          ]
        }
      )
    ] }),
    M && /* @__PURE__ */ n.jsxs("div", { className: "es-reply-target ed-row", children: [
      /* @__PURE__ */ n.jsxs("small", { children: [
        g ? "Ответ для" : "Replying to",
        " @",
        M.author,
        " · ",
        M.text
      ] }),
      /* @__PURE__ */ n.jsx(
        "button",
        {
          "aria-label": g ? "Отменить ответ" : "Cancel reply",
          onClick: () => p({ text: d.text }),
          children: /* @__PURE__ */ n.jsx(Rt, { size: 16 })
        }
      )
    ] }),
    /* @__PURE__ */ n.jsxs(
      "form",
      {
        className: "ed-row",
        onSubmit: (R) => {
          R.preventDefault();
          const J = d.text.trim();
          J && (m(J, M?.id), M && H(M.id, !0), p({ text: "" }), requestAnimationFrame(() => {
            const ne = C.current;
            ne && (M ? ne.querySelector(
              '[data-comment="' + CSS.escape(M.id) + '"] .es-responses article:last-of-type'
            )?.scrollIntoView({ block: "nearest" }) : ne.scrollTop = ne.scrollHeight);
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
              placeholder: M ? g ? "Ваш ответ" : "Your reply" : g ? "Добавить комментарий" : "Add a comment",
              value: d.text,
              onChange: (R) => p({ ...d, text: R.target.value }),
              maxLength: 1e3
            }
          ),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              className: "ed-primary",
              "aria-label": "Post",
              disabled: !d.text.trim(),
              children: /* @__PURE__ */ n.jsx(qy, { size: 18 })
            }
          )
        ]
      }
    )
  ] });
}
const Cg = [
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
], Ng = {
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
function Tg({ content: r, ru: i }) {
  const a = A.useRef(null), [o, c] = A.useState(!1), [d, p] = A.useState(!1);
  return A.useLayoutEffect(() => {
    const m = a.current, y = new ResizeObserver(() => {
      const g = m.getBoundingClientRect().height > 2 * parseFloat(getComputedStyle(m).lineHeight) + 1;
      c(g), g || p(!1);
    });
    return y.observe(m), () => y.disconnect();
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
function Mg({
  text: r,
  description: i,
  language: a,
  source: o,
  result: c,
  set: d
}) {
  const [p, m] = A.useState(!1), [y, g] = A.useState(!1), v = a === "ru", x = i === void 0 ? /* @__PURE__ */ n.jsx("span", { lang: c ? a : o, children: c || r }) : /* @__PURE__ */ n.jsx(
    Tg,
    {
      content: [c || r, i].filter(Boolean).join(" "),
      ru: v
    }
  );
  if (!new RegExp("\\p{L}", "u").test(r) || o === a) return x;
  async function k() {
    if (c) {
      d("");
      return;
    }
    const E = Ng[r]?.[a];
    if (E) {
      d(E);
      return;
    }
    const { Translator: C, LanguageDetector: b } = window;
    m(!0);
    try {
      let M = o;
      if (!o && b) {
        const G = await b.create();
        try {
          M = (await G.detect(r))[0]?.detectedLanguage;
        } finally {
          G.destroy();
        }
      }
      if (M === a) {
        d(r);
        return;
      }
      if (!C || !M) throw Error();
      const F = await C.create({
        sourceLanguage: M,
        targetLanguage: a
      });
      try {
        d(await F.translate(r));
      } finally {
        F.destroy();
      }
    } catch {
      g(!0);
    } finally {
      m(!1);
    }
  }
  return /* @__PURE__ */ n.jsxs("span", { className: "es-translation", children: [
    x,
    " ",
    y ? /* @__PURE__ */ n.jsxs(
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
          v ? "Открыть в Google Переводчике" : "Google Translate",
          " ↗"
        ]
      }
    ) : /* @__PURE__ */ n.jsx("button", { disabled: p, onClick: k, children: p ? "…" : c ? v ? "Оригинал" : "Original" : v ? "Перевести" : "Translate" })
  ] });
}
const Ds = 280, S1 = typeof Intl.Segmenter == "function" ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
function wm(r) {
  return S1 ? Array.from(S1.segment(r)).length : Array.from(r).length;
}
function km(r) {
  return r ? "image/gif" : "image/jpeg,image/png,image/webp,image/avif";
}
function jm(r, i) {
  return i.split(",").includes(r.type) && r.size <= 15 * 1024 * 1024;
}
const Lg = ["Everyone", "Followers"];
function Rg({
  tokens: r,
  value: i,
  choose: a,
  expanded: o,
  toggle: c
}) {
  const d = A.useRef(null), p = A.useRef(null), m = A.useRef(null), [y, g] = A.useState(!1), [v, x] = A.useState(""), k = r.filter(
    (b) => (b.id + " " + b.name).toLowerCase().includes(v.trim().replace(/^\$/, "").toLowerCase())
  );
  function E() {
    c(!1), p.current?.focus({ preventScroll: !0 });
  }
  function C(b) {
    a(b), E();
  }
  return A.useLayoutEffect(() => {
    if (!o) {
      g(!1), x("");
      return;
    }
    const b = p.current, M = m.current;
    function F() {
      const H = b.getBoundingClientRect(), q = b.closest(".ed-center,dialog").getBoundingClientRect(), R = Math.max(
        q.left + 8,
        Math.min(
          H.left + H.width / 2 - M.offsetWidth / 2,
          q.right - M.offsetWidth - 8
        )
      ), J = H.top - q.top - 14, ne = q.bottom - H.bottom - 14, $ = ne < 290 && J > ne;
      M.style.left = R - H.left + "px", M.style.maxHeight = Math.max(80, $ ? J : ne) + "px", M.dataset.above = String($);
    }
    function G(H) {
      d.current?.contains(H.target) || c(!1);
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
            children: /* @__PURE__ */ n.jsx(P0, {})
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
              y ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    onClick: () => {
                      g(!1), x("");
                    },
                    children: [
                      /* @__PURE__ */ n.jsx(_p, {}),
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
                    value: v,
                    onChange: (b) => x(b.target.value)
                  }
                ),
                k.map((b) => /* @__PURE__ */ n.jsxs("button", { onClick: () => C(`${b.id} holders`), children: [
                  /* @__PURE__ */ n.jsx("img", { alt: "", src: "network-marks/" + b.icon }),
                  /* @__PURE__ */ n.jsx("b", { children: b.id }),
                  " ",
                  /* @__PURE__ */ n.jsx("small", { children: b.name }),
                  i === b.id + " holders" && /* @__PURE__ */ n.jsx(vl, {})
                ] }, b.id)),
                !k.length && /* @__PURE__ */ n.jsx("small", { children: "No matching tokens" })
              ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                /* @__PURE__ */ n.jsx("b", { children: "Who can see this post?" }),
                Lg.map((b, M) => {
                  const F = [gc, Mo][M];
                  return /* @__PURE__ */ n.jsxs("button", { onClick: () => C(b), children: [
                    /* @__PURE__ */ n.jsx(F, {}),
                    b,
                    b === i && /* @__PURE__ */ n.jsx(vl, {})
                  ] }, b);
                }),
                /* @__PURE__ */ n.jsxs("button", { onClick: () => g(!0), children: [
                  /* @__PURE__ */ n.jsx(i0, {}),
                  "Token holders",
                  /* @__PURE__ */ n.jsx(Yy, {})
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
function Id(r, i) {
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
function Fd({ file: r }) {
  const [i, a] = A.useState("");
  return A.useEffect(() => {
    const o = URL.createObjectURL(r);
    return a(o), () => URL.revokeObjectURL(o);
  }, [r]), i ? /* @__PURE__ */ n.jsx("img", { className: "ed-photo", src: i, alt: r.name }) : null;
}
function sd({ media: r }) {
  const [i, a] = A.useState();
  return A.useEffect(() => {
    let o = !0;
    return Id(r).then((c) => {
      o && a(c ?? null);
    }).catch(() => {
      o && a(null);
    }), () => {
      o = !1;
    };
  }, [r]), i ? /* @__PURE__ */ n.jsx(Fd, { file: i }) : i === null ? /* @__PURE__ */ n.jsx("small", { children: "Attachment unavailable" }) : null;
}
const bm = [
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
], _g = ["Image", "GIF", "Emoji", "Poll", "Schedule"], Ag = [N0, null, x0, ng, Wy];
function E1() {
  const [r, i] = A.useState(""), [a, o] = A.useState(null), [c, d] = A.useState(), [p, m] = A.useState([]), [y, g] = A.useState(""), [v, x] = A.useState("Everyone"), [k, E] = A.useState(!1), [C, b] = A.useState("");
  return {
    text: r,
    write: i,
    panel: a,
    open: o,
    file: c,
    select: d,
    choices: p,
    options: m,
    date: y,
    schedule: g,
    audience: v,
    choose: x,
    busy: k,
    wait: E,
    error: C,
    warn: b
  };
}
function C1({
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
    panel: y,
    open: g,
    file: v,
    select: x,
    choices: k,
    options: E,
    date: C,
    schedule: b,
    audience: M,
    choose: F,
    busy: G,
    wait: H,
    error: q,
    warn: R
  } = c, [J, ne] = A.useState(!1), $ = A.useRef(null), Q = A.useRef(null), z = k.map((I) => I.trim()), K = wm(p), Z = K > Ds, de = !Z && (p.trim() || v || i);
  async function ae() {
    if (!de || G) return;
    const I = C ? new Date(C).getTime() : Date.now();
    if (C && !(I > Date.now())) {
      R("Choose a future time."), g("Schedule");
      return;
    }
    if (z.length && (z.includes("") || new Set(z).size !== z.length)) {
      R("Enter distinct poll options."), g("Poll");
      return;
    }
    const _ = crypto.randomUUID();
    H(!0);
    try {
      v && await Id(_, v), d({
        id: _,
        text: p.trim(),
        audience: M,
        publishAt: I,
        media: v ? _ : void 0,
        choices: z.length ? z : void 0
      }), m(""), x(void 0), E([]), b(""), F("Everyone"), g(null), R("");
    } catch {
      R("Could not save this post in your browser.");
    } finally {
      H(!1);
    }
  }
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: "ed-box ed-stack ed-compose",
      onKeyDown: (I) => {
        I.key === "Escape" && g(null);
      },
      children: [
        /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
          o,
          /* @__PURE__ */ n.jsx(
            "textarea",
            {
              ref: Q,
              rows: 2,
              "aria-describedby": r ? "ed-reply-count" : "ed-post-count",
              "aria-invalid": Z,
              value: p,
              placeholder: r ? "Post your reply" : "Share a market take…",
              "aria-label": r ? "Reply" : "Post text",
              onChange: (I) => m(I.target.value)
            }
          ),
          /* @__PURE__ */ n.jsxs(
            "small",
            {
              id: r ? "ed-reply-count" : "ed-post-count",
              "data-over": Z,
              className: "ed-post-count",
              children: [
                K,
                "/",
                Ds
              ]
            }
          )
        ] }),
        i,
        Z && /* @__PURE__ */ n.jsxs("small", { role: "alert", children: [
          "Remove ",
          K - Ds,
          " more",
          " ",
          K - Ds === 1 ? "character" : "characters",
          " to post."
        ] }),
        /* @__PURE__ */ n.jsx(
          "input",
          {
            hidden: !0,
            ref: $,
            type: "file",
            onChange: (I) => {
              const _ = I.target.files?.[0];
              if (I.target.value = "", !!_) {
                if (!jm(_, I.target.accept)) {
                  R("Choose a supported file up to 15 MB.");
                  return;
                }
                x(_), R("");
              }
            }
          }
        ),
        v && /* @__PURE__ */ n.jsxs("div", { className: "ed-preview", children: [
          /* @__PURE__ */ n.jsx(Fd, { file: v }),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              "aria-label": "Remove attachment",
              onClick: () => x(void 0),
              children: /* @__PURE__ */ n.jsx(Rt, {})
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
                  E([]), R("");
                },
                children: /* @__PURE__ */ n.jsx(Rt, {})
              }
            )
          ] }),
          k.map((I, _) => /* @__PURE__ */ n.jsx(
            "input",
            {
              maxLength: 60,
              placeholder: "Option " + (_ + 1),
              "aria-label": "Option " + (_ + 1),
              value: I,
              onChange: (V) => E(k.map((O, W) => W === _ ? V.target.value : O))
            },
            _
          )),
          k.length < 4 && /* @__PURE__ */ n.jsx("button", { onClick: () => E([...k, ""]), children: "+ Add option" })
        ] }),
        y === "Emoji" && /* @__PURE__ */ n.jsx("div", { className: "ed-emoji", children: bm.map((I) => /* @__PURE__ */ n.jsx(
          "button",
          {
            onClick: () => {
              const _ = Q.current, V = p.slice(0, _.selectionStart) + I + p.slice(_.selectionEnd), O = _.selectionStart + I.length;
              m(V), _.focus(), requestAnimationFrame(() => _.setSelectionRange(O, O));
            },
            children: I
          },
          I
        )) }),
        y === "Schedule" && /* @__PURE__ */ n.jsxs("div", { className: "ed-compose-panel", children: [
          /* @__PURE__ */ n.jsx("small", { children: "Publish in local time · Saved on this device" }),
          /* @__PURE__ */ n.jsx(
            "input",
            {
              type: "datetime-local",
              "aria-label": "Publication time",
              value: C,
              onChange: (I) => {
                b(I.target.value), R("");
              }
            }
          ),
          /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
            /* @__PURE__ */ n.jsx(
              "button",
              {
                onClick: () => {
                  b(""), R(""), g(null);
                },
                children: "Clear"
              }
            ),
            /* @__PURE__ */ n.jsx("button", { onClick: () => g(null), children: "Done" })
          ] })
        ] }),
        C && /* @__PURE__ */ n.jsx("button", { onClick: () => g("Schedule"), children: new Date(C).toLocaleString("en-US") }),
        q && /* @__PURE__ */ n.jsx("small", { role: "alert", children: q }),
        /* @__PURE__ */ n.jsxs("div", { className: "ed-composer-bar", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "ed-tools", children: [
            _g.map((I, _) => {
              const V = Ag[_];
              return /* @__PURE__ */ n.jsx(
                "button",
                {
                  title: I,
                  "aria-label": I,
                  "aria-pressed": y === I || I === "Poll" && !!k.length || I === "Schedule" && !!C,
                  onClick: () => {
                    if (R(""), I === "GIF" || I === "Image") {
                      const O = $.current;
                      O.accept = km(I === "GIF"), O.click(), g(null);
                    } else I === "Poll" ? (E(k.length ? [] : ["", ""]), g(null), Q.current?.focus()) : g(y === I ? null : I);
                  },
                  children: V ? /* @__PURE__ */ n.jsx(V, {}) : /* @__PURE__ */ n.jsx("span", { children: "GIF" })
                },
                I
              );
            }),
            /* @__PURE__ */ n.jsx(
              Rg,
              {
                tokens: a,
                value: M,
                choose: F,
                expanded: J,
                toggle: ne
              }
            )
          ] }),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              className: "ed-primary",
              disabled: G || !de,
              onClick: ae,
              children: C ? "Schedule" : r ? "Reply" : "Post"
            }
          )
        ] }),
        M !== "Everyone" && /* @__PURE__ */ n.jsxs("small", { children: [
          "Audience · ",
          M
        ] })
      ]
    }
  );
}
const zg = [
  ["X", "https://twitter.com/intent/tweet?url="],
  ["Telegram", "https://t.me/share/url?url="],
  ["LinkedIn", "https://www.linkedin.com/sharing/share-offsite/?url="],
  ["Reddit", "https://www.reddit.com/submit?url="],
  ["Pinterest", "https://www.pinterest.com/pin/create/button/?url="],
  ["WhatsApp", "https://wa.me/?text="],
  ["Facebook", "https://www.facebook.com/sharer/sharer.php?u="]
], pl = [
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
})), N1 = pl.findIndex(
  (r) => r.id === new URLSearchParams(location.search).get("short")
);
function T1(r) {
  return [Math.floor(r / 60), Math.floor(r % 60)].map((i) => String(i).padStart(2, "0")).join(":");
}
function Bg({
  sidebarOpen: r,
  docked: i,
  dock: a,
  restore: o,
  closeDock: c,
  language: d,
  changeLanguage: p,
  openFiles: m,
  recipients: y,
  sendShort: g,
  shareToFeed: v,
  myAvatar: x,
  items: k,
  index: E,
  select: C,
  avatar: b,
  following: M,
  follow: F,
  liked: G,
  like: H,
  saved: q,
  save: R,
  replies: J,
  reply: ne,
  reposted: $,
  repost: Q,
  shares: z,
  shared: K,
  tell: Z,
  likeComment: de
}) {
  const ae = k[E], I = ae.portrait ? /* @__PURE__ */ n.jsx("img", { className: "ed-avatar", src: ae.portrait, alt: "" }) : b, [_, V] = A.useState(!1), [O, W] = A.useState(!1);
  A.useEffect(() => {
    V(!1);
  }, [i]);
  function te() {
    i && o(), je(!0), mn(!0);
  }
  const S = new Intl.NumberFormat(d, {
    notation: "compact",
    maximumFractionDigits: 1
  }), [L, T] = A.useState(!1), [B, Y] = A.useState(null), re = A.useRef(null), se = A.useRef(), ue = B?.getAttribute("aria-label") === "Send to friends";
  function ce() {
    window.clearTimeout(se.current);
  }
  function ye() {
    ce(), se.current = window.setTimeout(() => {
      re.current?.contains(document.activeElement) || Y(null);
    }, 200);
  }
  function Ie(ie) {
    return {
      "aria-label": ie,
      "aria-expanded": B?.getAttribute("aria-label") === ie,
      onPointerEnter: (ke) => {
        ke.pointerType !== "mouse" || ae.file || (ce(), Y(ke.currentTarget));
      },
      onPointerLeave: (ke) => {
        ke.pointerType === "mouse" && ye();
      },
      onClick: (ke) => {
        if (ae.file) {
          Us(ae.file);
          return;
        }
        if (ce(), B === ke.currentTarget && ke.nativeEvent.pointerType === "touch") {
          Y(null);
          return;
        }
        Y(ke.currentTarget), ke.detail === 0 && requestAnimationFrame(
          () => re.current?.querySelector("a,button")?.focus()
        );
      }
    };
  }
  function _e() {
    Ve.current?.close(), mn(!1), a();
  }
  const xe = d === "ru", [Fe, je] = A.useState(!1), [Ee, Ce] = A.useState({}), Ne = A.useRef(null), ze = A.useRef(null), [Ze, Xe] = A.useState(!1), Ue = A.useRef(null), De = new URL(location.href);
  De.searchParams.set("short", ae.id);
  const tt = new Intl.DisplayNames([d], { type: "language" }), [et, Je] = A.useState({});
  function st(ie, ke, ht) {
    const Ft = JSON.stringify([d, ae.id, ie]);
    return /* @__PURE__ */ n.jsx(
      Mg,
      {
        text: ie,
        description: ht,
        source: ke,
        language: d,
        result: et[Ft] ?? "",
        set: (mt) => Je((vn) => ({ ...vn, [Ft]: mt }))
      },
      Ft
    );
  }
  const $t = A.useRef(null), Et = A.useRef(null), Ve = A.useRef(null), [at, xt] = A.useState({ width: 0, height: 0 }), [wt, rt] = A.useState(!0), [rs, ar] = A.useState(1), [jr, tn] = A.useState(!1), [br, qn] = A.useState("Loading…"), [_n, cr] = A.useState(0), [$n, ss] = A.useState(0), [nn, mn] = A.useState(!1), [yn, Fs] = A.useState(1), os = (i || r) && nn && !Fe, Kt = nn && !os, ur = A.useRef(0), Wn = A.useRef(0);
  A.useLayoutEffect(() => {
    const ie = re.current;
    if (!B || !ie) return;
    function ke() {
      Y(null);
    }
    const ht = (bt) => {
      !B.contains(bt.target) && !ie.contains(bt.target) && ke();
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
          innerWidth - ie.offsetWidth - 8,
          is - ie.offsetWidth + 28
        )
      ), We = innerHeight - bt.bottom - 16, Zn = bt.top - 16, Sr = We < ie.scrollHeight && Zn > We;
      ie.dataset.up = String(Sr), ie.style.setProperty(
        "--point",
        Math.max(14, Math.min(ie.offsetWidth - 14, is - rn)) + "px"
      ), ie.style.setProperty("--room", Math.max(90, Sr ? Zn : We) + "px"), ie.style.left = rn + "px", ie.style.top = (Sr ? bt.top - 8 - ie.offsetHeight : bt.bottom + 8) + "px";
    };
    mt();
    const vn = new ResizeObserver(mt);
    return vn.observe(B), vn.observe(ie), window.addEventListener("resize", mt), document.addEventListener("pointerdown", ht, !0), document.addEventListener("focusin", ht), document.addEventListener("keydown", Ft, !0), () => {
      ce(), vn.disconnect(), window.removeEventListener("resize", mt), document.removeEventListener("pointerdown", ht, !0), document.removeEventListener("focusin", ht), document.removeEventListener("keydown", Ft, !0);
    };
  }, [B]), A.useLayoutEffect(() => {
    Y(null);
  }, [ae.id, nn, i, _]);
  function An(ie) {
    je(!1), W(!1), C((E + ie + k.length) % k.length);
  }
  async function gn(ie) {
    try {
      await ie.play();
    } catch (ke) {
      if (ke instanceof DOMException && ke.name === "AbortError" || !ie.isConnected || ie.error) return;
      if (!ie.muted)
        return ie.muted = !0, rt(!0), gn(ie);
      tn(!0), qn("");
    }
  }
  A.useEffect(() => {
    if (!Ze) return;
    const ie = setTimeout(() => Xe(!1), 3e3);
    return () => clearTimeout(ie);
  }, [Ze]);
  function zn() {
    const ie = Et.current;
    ie.paused ? gn(ie) : ie.pause();
  }
  A.useLayoutEffect(() => {
    const ie = Et.current, ke = $t.current;
    function ht() {
      const mt = ie.videoWidth && ie.videoHeight ? ie.videoWidth / ie.videoHeight : ae.aspectRatio;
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
    return Ft.observe(ke), ie.addEventListener("loadedmetadata", ht), ie.addEventListener("resize", ht), ht(), !ie.videoWidth && !ae.aspectRatio && xt({ width: 0, height: 0 }), cr(0), ss(0), tn(!1), qn("Loading…"), ie.volume = rs, ie.muted = wt, ie.playbackRate = yn, gn(ie), () => {
      Ft.disconnect(), ie.removeEventListener("loadedmetadata", ht), ie.removeEventListener("resize", ht), ie.pause();
    };
  }, [ae.src]), A.useEffect(() => {
    function ie(ke) {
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
    return document.addEventListener("keydown", ie), () => document.removeEventListener("keydown", ie);
  }, [E, wt, k, i]);
  function Vn(ie) {
    if (ie) {
      je(!1), mn(!nn);
      return;
    }
    Y(null), Ve.current?.showModal();
  }
  A.useEffect(() => {
    if (!nn) return;
    Ne.current === document.activeElement && ze.current?.focus({ preventScroll: !0 });
    function ie(ke) {
      ke.key === "Escape" && !document.querySelector("dialog[open]") && (ke.preventDefault(), mn(!1));
    }
    return document.addEventListener("keydown", ie), () => {
      document.removeEventListener("keydown", ie), Ne.current?.focus({ preventScroll: !0 });
    };
  }, [nn]), A.useEffect(() => {
    Ue.current?.querySelector(".es-thread")?.scrollTo(0, 0);
  }, [ae.id, Fe]);
  async function dr() {
    try {
      await navigator.clipboard.writeText(De.href), K(), Ve.current?.close(), Z(xe ? "Ссылка скопирована" : "Link copied");
    } catch {
      Z(xe ? "Нет доступа к буферу обмена" : "Clipboard unavailable");
    }
  }
  async function Us(ie) {
    try {
      const ke = [ie];
      if (navigator.canShare?.({ files: ke }))
        await navigator.share({ files: ke }), K();
      else {
        const ht = document.createElement("a");
        ht.href = ae.src, ht.download = ie.name, ht.click(), Z("File downloaded. Attach it to your message.");
      }
    } catch (ke) {
      ke instanceof DOMException && ke.name === "AbortError" || Z("Sharing unavailable");
    }
  }
  const fr = ae.author && /* @__PURE__ */ n.jsx(
    "button",
    {
      className: "ed-primary es-subscribe",
      "aria-pressed": M,
      onClick: F,
      children: M ? xe ? "Вы подписаны" : "Following" : xe ? "Подписаться" : "Follow"
    }
  ), Fr = /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    zg.map(([ie, ke]) => /* @__PURE__ */ n.jsxs(
      "a",
      {
        href: ke + encodeURIComponent(De.href) + (ie === "Pinterest" && ae.thumbnail ? "&media=" + encodeURIComponent(
          new URL(ae.thumbnail, location.href).href
        ) : ""),
        target: "_blank",
        rel: "noopener noreferrer",
        children: [
          /* @__PURE__ */ n.jsx(
            "img",
            {
              width: 24,
              height: 24,
              src: "shorts/social/" + ie.toLowerCase() + ".svg",
              alt: ""
            }
          ),
          !L && (xe ? "Поделиться в " : "Share on "),
          ie
        ]
      },
      ie
    )),
    /* @__PURE__ */ n.jsxs("a", { href: "mailto:?body=" + encodeURIComponent(De.href), children: [
      /* @__PURE__ */ n.jsx(I0, { size: 24 }),
      L ? "Email" : xe ? "Поделиться в Email" : "Share via Email"
    ] }),
    /* @__PURE__ */ n.jsxs("button", { "aria-label": "Feed", onClick: v, children: [
      /* @__PURE__ */ n.jsx(Od, { size: 24 }),
      "Feed"
    ] })
  ] }), xn = /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx("div", { className: "es-description", children: st(
      ae.title,
      ae.file ? void 0 : ae.language ?? "en",
      ae.description ?? ""
    ) }),
    ae.track && /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsx(f0, { size: 14 }),
      " ",
      ae.track
    ] })
  ] });
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: "ed-shorts",
      "data-docked": i,
      "data-folded": i && _,
      "data-controls": Ze || jr,
      "data-expanded": Kt,
      "data-simple-comments": os,
      "aria-label": "Shorts",
      onWheel: (ie) => {
        if (ie.target.closest(
          ".es-panel,.es-caption[data-open=true]"
        ))
          return;
        const ke = ie.target.closest(".es-actions");
        if (ke && ke.scrollHeight > ke.clientHeight || ie.ctrlKey || Ve.current?.open || Math.abs(ie.deltaY) < 12)
          return;
        const ht = performance.now();
        (!Wn.current || ht - Wn.current > 350) && An(Math.sign(ie.deltaY)), Wn.current = ht;
      },
      onTouchStart: (ie) => {
        ur.current = ie.target.closest(
          "input,dialog,.es-panel,.es-caption"
        ) ? 0 : ie.touches[0].clientY;
      },
      onTouchEnd: (ie) => {
        const ke = ur.current - ie.changedTouches[0].clientY;
        !Ve.current?.open && ur.current && Math.abs(ke) > 58 && An(Math.sign(ke));
      },
      children: [
        i && /* @__PURE__ */ n.jsxs("div", { className: "es-dock-bar", children: [
          /* @__PURE__ */ n.jsx(
            "button",
            {
              "aria-label": _ ? "Show Shorts" : "Hide Shorts",
              onClick: () => V(!_),
              children: /* @__PURE__ */ n.jsx(Da, { size: 19 })
            }
          ),
          /* @__PURE__ */ n.jsx("button", { "aria-label": "Video options", onClick: () => Vn(!1), children: /* @__PURE__ */ n.jsx(fl, {}) }),
          /* @__PURE__ */ n.jsx("button", { "aria-label": "Restore Shorts", onClick: o, children: /* @__PURE__ */ n.jsx(sg, { size: 17 }) }),
          /* @__PURE__ */ n.jsx("button", { "aria-label": "Close Shorts", onClick: c, children: /* @__PURE__ */ n.jsx(Rt, { size: 19 }) })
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
                  onPointerDown: (ie) => {
                    ie.pointerType !== "mouse" && Xe(!0);
                  },
                  style: at.width ? at : void 0,
                  children: [
                    /* @__PURE__ */ n.jsx(
                      "video",
                      {
                        ref: Et,
                        src: ae.src,
                        playsInline: !0,
                        loop: !0,
                        muted: wt,
                        "aria-label": ae.title,
                        onDurationChange: (ie) => ss(
                          Number.isFinite(ie.currentTarget.duration) ? ie.currentTarget.duration : 0
                        ),
                        onTimeUpdate: (ie) => cr(ie.currentTarget.currentTime),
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
                      ae.src
                    ),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        className: "es-toggle",
                        "aria-label": jr ? "Play" : "Pause",
                        onClick: zn,
                        children: br ? /* @__PURE__ */ n.jsx("span", { role: "status", children: br }) : jr ? /* @__PURE__ */ n.jsx(pi, { size: 40, fill: "currentColor" }) : null
                      }
                    ),
                    i ? /* @__PURE__ */ n.jsxs("div", { className: "es-dock-controls", children: [
                      /* @__PURE__ */ n.jsx("button", { "aria-label": wt ? "Unmute" : "Mute", onClick: () => rt(!wt), children: wt ? /* @__PURE__ */ n.jsx(sc, {}) : /* @__PURE__ */ n.jsx(Xu, {}) }),
                      /* @__PURE__ */ n.jsx(
                        "input",
                        {
                          type: "range",
                          "aria-label": "Volume",
                          min: 0,
                          max: 1,
                          step: 0.01,
                          value: wt ? 0 : rs,
                          onChange: (ie) => {
                            const ke = Number(ie.target.value);
                            rt(ke === 0), ke > 0 && (ar(ke), Et.current.volume = ke);
                          }
                        }
                      ),
                      /* @__PURE__ */ n.jsx("button", { "aria-label": "Like", "aria-pressed": G, onClick: H, children: /* @__PURE__ */ n.jsx(Hn, { fill: G ? "currentColor" : "none" }) })
                    ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "es-top", children: [
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            "aria-label": wt ? "Unmute" : "Mute",
                            onClick: () => rt(!wt),
                            children: wt ? /* @__PURE__ */ n.jsx(sc, {}) : /* @__PURE__ */ n.jsx(Xu, {})
                          }
                        ),
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            className: "es-pin",
                            "aria-label": "Open in background",
                            title: xe ? "Открыть в фоне" : "Open in background",
                            onClick: _e,
                            children: /* @__PURE__ */ n.jsx(Da, { size: 19 })
                          }
                        ),
                        /* @__PURE__ */ n.jsx("button", { "aria-label": "Video options", onClick: () => Vn(!1), children: /* @__PURE__ */ n.jsx(fl, {}) })
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "es-info", children: [
                        ae.author && /* @__PURE__ */ n.jsxs("div", { className: "es-byline", children: [
                          /* @__PURE__ */ n.jsxs("b", { children: [
                            "@",
                            ae.author,
                            " ",
                            ae.verified && /* @__PURE__ */ n.jsx(Co, { size: 16 })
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
                            backgroundImage: `linear-gradient(to right,#afa5ff ${$n ? _n / $n * 100 : 0}%,#ffffff40 0)`
                          },
                          type: "range",
                          min: 0,
                          max: $n,
                          step: 0.01,
                          value: Math.min(_n, $n),
                          "aria-label": "Seek",
                          onChange: (ie) => Et.current.currentTime = Number(ie.target.value)
                        }
                      ),
                      /* @__PURE__ */ n.jsxs("span", { children: [
                        T1(_n),
                        " / ",
                        T1($n)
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
                    children: /* @__PURE__ */ n.jsx(Rt, {})
                  }
                ),
                /* @__PURE__ */ n.jsxs("div", { className: "es-stage-controls", children: [
                  /* @__PURE__ */ n.jsx("button", { "aria-label": "Video options", onClick: () => Vn(!1), children: /* @__PURE__ */ n.jsx(fl, {}) }),
                  /* @__PURE__ */ n.jsxs("div", { className: "es-sound", children: [
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        "aria-label": "Open in background",
                        title: xe ? "Открыть в фоне" : "Open in background",
                        onClick: _e,
                        children: /* @__PURE__ */ n.jsx(Da, { size: 19 })
                      }
                    ),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        "aria-label": wt ? "Unmute" : "Mute",
                        onClick: () => rt(!wt),
                        children: wt ? /* @__PURE__ */ n.jsx(sc, {}) : /* @__PURE__ */ n.jsx(Xu, {})
                      }
                    )
                  ] })
                ] })
              ] }),
              !i && /* @__PURE__ */ n.jsxs("aside", { className: "es-actions", children: [
                ae.author && /* @__PURE__ */ n.jsxs("div", { className: "es-profile", children: [
                  /* @__PURE__ */ n.jsx("button", { "aria-label": "@" + ae.author, onClick: te, children: I }),
                  /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      className: "es-follow",
                      "aria-label": (M ? "Unfollow " : "Follow ") + ae.author,
                      "aria-pressed": M,
                      onClick: () => {
                        F(), W(!0);
                      },
                      onAnimationEnd: () => W(!1),
                      "data-pop": O,
                      children: M ? /* @__PURE__ */ n.jsx(vl, {}) : /* @__PURE__ */ n.jsx(mi, {})
                    }
                  )
                ] }),
                /* @__PURE__ */ n.jsxs("button", { "aria-label": "Like", "aria-pressed": G, onClick: H, children: [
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
                      /* @__PURE__ */ n.jsx(To, {}),
                      J.length
                    ]
                  }
                ),
                /* @__PURE__ */ n.jsxs("button", { "aria-label": "Save", "aria-pressed": q, onClick: R, children: [
                  /* @__PURE__ */ n.jsx(No, { fill: q ? "currentColor" : "none" }),
                  Number(q)
                ] }),
                /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    "aria-label": "Share",
                    "aria-haspopup": "dialog",
                    onClick: () => ae.file ? void Us(ae.file) : T(!0),
                    children: [
                      /* @__PURE__ */ n.jsx(xi, {}),
                      z
                    ]
                  }
                ),
                ae.cover && /* @__PURE__ */ n.jsx("img", { className: "ed-avatar", src: ae.cover, alt: ae.track })
              ] })
            ]
          }
        ) }),
        !Kt && /* @__PURE__ */ n.jsx("div", { className: "es-arrows", children: /* @__PURE__ */ n.jsx(M1, { move: An }) }),
        Kt && /* @__PURE__ */ n.jsx("div", { className: "es-stage-arrows", children: /* @__PURE__ */ n.jsx(M1, { move: An }) }),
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
                children: /* @__PURE__ */ n.jsx(Rt, { size: 18 })
              }
            )
          ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
            /* @__PURE__ */ n.jsxs("div", { className: "es-author", children: [
              /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                /* @__PURE__ */ n.jsx("button", { "aria-label": "@" + ae.author, onClick: te, children: I }),
                /* @__PURE__ */ n.jsxs("b", { className: "ed-grow", children: [
                  ae.author ? "@" + ae.author : ae.title,
                  " ",
                  ae.verified && /* @__PURE__ */ n.jsx(Co, { size: 15 })
                ] }),
                fr
              ] }),
              xn
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "es-networks", children: [
              /* @__PURE__ */ n.jsxs("button", { "aria-label": "Like", "aria-pressed": G, onClick: H, children: [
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
                    /* @__PURE__ */ n.jsx(To, { size: 17 }),
                    J.length
                  ]
                }
              ),
              /* @__PURE__ */ n.jsxs("button", { "aria-label": "Save", "aria-pressed": q, onClick: R, children: [
                /* @__PURE__ */ n.jsx(No, { size: 17, fill: q ? "currentColor" : "none" }),
                Number(q)
              ] }),
              /* @__PURE__ */ n.jsx("span", { className: "ed-grow" }),
              !ae.file && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    "aria-label": "Repost",
                    title: xe ? "Репост" : "Repost",
                    "aria-pressed": $,
                    onClick: Q,
                    children: /* @__PURE__ */ n.jsx(So, { size: 18 })
                  }
                ),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    "aria-label": "Copy link",
                    title: xe ? "Скопировать ссылку" : "Copy link",
                    onClick: dr,
                    children: /* @__PURE__ */ n.jsx(nc, { size: 18 })
                  }
                ),
                /* @__PURE__ */ n.jsx("button", { ...Ie("Send to friends"), children: /* @__PURE__ */ n.jsx(em, { size: 17 }) })
              ] }),
              /* @__PURE__ */ n.jsx("button", { ...Ie("Share"), children: /* @__PURE__ */ n.jsx(xi, { size: 18 }) })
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
            (ie, ke) => ie.author === ae.author && /* @__PURE__ */ n.jsxs(
              "button",
              {
                className: "es-preview",
                title: ie.title,
                "aria-pressed": E === ke,
                onClick: () => {
                  C(ke), je(!1), mn(!1);
                },
                children: [
                  ie.thumbnail ? /* @__PURE__ */ n.jsx("img", { src: ie.thumbnail, alt: "" }) : /* @__PURE__ */ n.jsx(
                    "video",
                    {
                      muted: !0,
                      playsInline: !0,
                      preload: "metadata",
                      src: ie.src + "#t=0.1"
                    }
                  ),
                  /* @__PURE__ */ n.jsxs(
                    "span",
                    {
                      className: "es-stats",
                      title: ie.stats ? "TikTok · " + ie.stats.views + " / " + ie.stats.likes : ie.title,
                      children: [
                        /* @__PURE__ */ n.jsxs("span", { "aria-label": xe ? "Просмотры" : "Views", children: [
                          /* @__PURE__ */ n.jsx(wr, { size: 14 }),
                          ie.stats ? S.format(ie.stats.views) : "—"
                        ] }),
                        /* @__PURE__ */ n.jsxs("span", { "aria-label": xe ? "Лайки" : "Likes", children: [
                          /* @__PURE__ */ n.jsx(Hn, { size: 14 }),
                          ie.stats ? S.format(ie.stats.likes) : "—"
                        ] })
                      ]
                    }
                  )
                ]
              },
              ie.id
            )
          ) }) : /* @__PURE__ */ n.jsx(
            Eg,
            {
              videoId: ae.id,
              language: d,
              comments: J,
              avatar: x,
              translate: st,
              draft: Ee[ae.id] ?? { text: "" },
              write: (ie) => Ce((ke) => ({ ...ke, [ae.id]: ie })),
              submit: ne,
              like: de
            },
            ae.id
          ) })
        ] }),
        L && /* @__PURE__ */ n.jsxs(Pg, { ru: xe, recipients: y, send: g, close: () => T(!1), children: [
          /* @__PURE__ */ n.jsxs("button", { onClick: dr, "aria-label": "Copy link", children: [
            /* @__PURE__ */ n.jsx(nc, {}),
            xe ? "Ссылка" : "Copy link"
          ] }),
          Fr
        ] }),
        B && wi.createPortal(
          /* @__PURE__ */ n.jsx(
            "div",
            {
              className: "es-share-popup",
              ref: re,
              "data-share-popup": "",
              onPointerEnter: ce,
              onPointerLeave: ye,
              onClick: () => Y(null),
              onWheel: (ie) => ie.stopPropagation(),
              onTouchStart: (ie) => ie.stopPropagation(),
              onTouchEnd: (ie) => ie.stopPropagation(),
              children: /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "es-services",
                  role: "group",
                  "aria-label": ue ? "Send to friends" : "Share",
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
            onClick: (ie) => {
              if (ie.target !== ie.currentTarget) return;
              const ke = ie.currentTarget.getBoundingClientRect();
              (ie.clientX < ke.left || ie.clientX > ke.right || ie.clientY < ke.top || ie.clientY > ke.bottom) && ie.currentTarget.close();
            },
            "aria-label": "Video options",
            ref: Ve,
            children: /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
              /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                /* @__PURE__ */ n.jsx("b", { children: xe ? "Настройки видео" : "Video options" }),
                /* @__PURE__ */ n.jsx("button", { "aria-label": "Close", onClick: () => Ve.current?.close(), children: /* @__PURE__ */ n.jsx(Rt, {}) })
              ] }),
              !ae.file && !nn && /* @__PURE__ */ n.jsxs("button", { "aria-label": "Copy link", onClick: dr, children: [
                /* @__PURE__ */ n.jsx(nc, { size: 18 }),
                xe ? "Скопировать ссылку" : "Copy link"
              ] }),
              !i && /* @__PURE__ */ n.jsxs("button", { onClick: _e, children: [
                /* @__PURE__ */ n.jsx(Da, { size: 18 }),
                xe ? "Открыть в фоне" : "Open in background"
              ] }),
              /* @__PURE__ */ n.jsxs("label", { className: "ed-row", children: [
                xe ? "Язык Shorts" : "Shorts language",
                /* @__PURE__ */ n.jsx(
                  "select",
                  {
                    "aria-label": "Shorts language",
                    value: d,
                    onChange: (ie) => p(ie.target.value),
                    children: Array.from(/* @__PURE__ */ new Set([...Cg, d])).map((ie) => /* @__PURE__ */ n.jsx("option", { value: ie, children: tt.of(ie) }, ie))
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
                    value: yn,
                    onChange: (ie) => {
                      const ke = Number(ie.target.value);
                      Et.current.playbackRate = ke, Fs(ke);
                    },
                    children: [0.5, 1, 1.5, 2].map((ie) => /* @__PURE__ */ n.jsxs("option", { value: ie, children: [
                      ie,
                      "×"
                    ] }, ie))
                  }
                )
              ] }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  onClick: () => {
                    Ve.current?.close(), Et.current.load(), gn(Et.current);
                  },
                  children: xe ? "Перезагрузить видео" : "Reload video"
                }
              ),
              k.map((ie, ke) => /* @__PURE__ */ n.jsxs(
                "button",
                {
                  "aria-pressed": E === ke,
                  onClick: () => {
                    Ve.current?.close(), C(ke);
                  },
                  children: [
                    ie.title.slice(0, 55),
                    ie.title.length > 55 ? "…" : ""
                  ]
                },
                ie.id
              ))
            ] })
          }
        )
      ]
    }
  );
}
function M1({ move: r }) {
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx("button", { "aria-label": "Previous video", onClick: () => r(-1), children: /* @__PURE__ */ n.jsx(Qp, {}) }),
    /* @__PURE__ */ n.jsx("button", { "aria-label": "Next video", onClick: () => r(1), children: /* @__PURE__ */ n.jsx(Gp, {}) })
  ] });
}
function Pg({ ru: r, recipients: i, send: a, close: o, children: c }) {
  const d = A.useRef(null), p = A.useRef(null), [m, y] = A.useState(null), [g, v] = A.useState([]), [x, k] = A.useState([]), [E, C] = A.useState(""), [b, M] = A.useState(), [F, G] = A.useState(""), [H, q] = A.useState(!1), [R, J] = A.useState(!1), ne = A.useRef(null), $ = A.useRef(null), Q = wm(E), z = m !== null, K = z ? r ? "Отправить друзьям" : "Send to friends" : r ? "Поделиться" : "Share", Z = m?.trim().replace(/^@/, "").toLowerCase(), de = z ? i.filter(({ name: V, handle: O }) => !Z || V.toLowerCase().includes(Z) || O.includes(Z)) : [...i].sort((V, O) => Number(x.includes(O.name)) - Number(x.includes(V.name))).slice(0, Math.max(4, x.length));
  function ae(V) {
    const O = ne.current;
    O.accept = km(V), O.click();
  }
  async function I() {
    if (!(H || Q > Ds || !g.length)) {
      q(!0);
      try {
        const V = b ? crypto.randomUUID() : void 0;
        V && await Id(V, b), a(g, E.trim(), V), o();
      } catch {
        G(r ? "Не удалось сохранить сообщение" : "Could not save message"), q(!1);
      }
    }
  }
  A.useLayoutEffect(() => {
    const V = d.current;
    return V.showModal(), () => V.close();
  }, []);
  function _() {
    k(g), y(null), requestAnimationFrame(() => p.current?.focus());
  }
  return /* @__PURE__ */ n.jsxs(
    "dialog",
    {
      ref: d,
      className: "es-send",
      "aria-label": K,
      onCancel: (V) => {
        V.preventDefault(), H || (z ? _() : o());
      },
      onWheel: (V) => V.stopPropagation(),
      onTouchStart: (V) => V.stopPropagation(),
      onTouchEnd: (V) => V.stopPropagation(),
      onClick: (V) => {
        if (H || V.target !== V.currentTarget) return;
        const O = V.currentTarget.getBoundingClientRect();
        (V.clientX < O.left || V.clientX > O.right || V.clientY < O.top || V.clientY > O.bottom) && o();
      },
      children: [
        /* @__PURE__ */ n.jsxs("header", { children: [
          z && /* @__PURE__ */ n.jsx("button", { "aria-label": "Back", onClick: _, children: /* @__PURE__ */ n.jsx(_p, {}) }),
          /* @__PURE__ */ n.jsx("strong", { children: K }),
          /* @__PURE__ */ n.jsx("button", { "aria-label": "Close", disabled: H, onClick: o, children: /* @__PURE__ */ n.jsx(Rt, {}) })
        ] }),
        z && /* @__PURE__ */ n.jsxs("label", { className: "ed-input", children: [
          /* @__PURE__ */ n.jsx(ns, {}),
          /* @__PURE__ */ n.jsx(
            "input",
            {
              autoFocus: !0,
              type: "search",
              value: m,
              onChange: (V) => y(V.target.value),
              placeholder: r ? "Поиск" : "Search"
            }
          )
        ] }),
        z && !Z && /* @__PURE__ */ n.jsx("b", { className: "es-recent", children: r ? "Недавние" : "Recent" }),
        /* @__PURE__ */ n.jsxs("div", { className: z ? "es-results" : "es-choices es-people", children: [
          !z && /* @__PURE__ */ n.jsxs("button", { ref: p, "aria-label": "Search", onClick: () => y(""), children: [
            /* @__PURE__ */ n.jsx("span", { className: "ed-avatar", children: /* @__PURE__ */ n.jsx(ns, {}) }),
            r ? "Поиск" : "Search"
          ] }),
          de.map(({ name: V, avatar: O, handle: W }) => {
            const te = g.includes(V);
            return /* @__PURE__ */ n.jsxs(
              "button",
              {
                title: V,
                "aria-label": V,
                "aria-pressed": te,
                onClick: () => v(te ? g.filter((S) => S !== V) : [...g, V]),
                children: [
                  /* @__PURE__ */ n.jsxs("span", { className: "es-face", children: [
                    O,
                    !z && te && /* @__PURE__ */ n.jsx("i", { children: /* @__PURE__ */ n.jsx(vl, {}) })
                  ] }),
                  /* @__PURE__ */ n.jsxs("span", { children: [
                    V,
                    z && /* @__PURE__ */ n.jsxs("small", { children: [
                      "@",
                      W
                    ] })
                  ] }),
                  z && /* @__PURE__ */ n.jsx("i", { className: "es-check", children: te && /* @__PURE__ */ n.jsx(vl, {}) })
                ]
              },
              V
            );
          }),
          !de.length && /* @__PURE__ */ n.jsx("small", { children: r ? "Никого не найдено" : "No results" })
        ] }),
        !z && !g.length && /* @__PURE__ */ n.jsx("div", { className: "es-services es-choices", onClick: (V) => {
          V.target.closest("a,button") && o();
        }, children: c }),
        !!g.length && /* @__PURE__ */ n.jsxs("div", { className: "es-note", children: [
          /* @__PURE__ */ n.jsx(
            "textarea",
            {
              ref: $,
              rows: 2,
              "aria-label": "Message",
              placeholder: r ? "Написать сообщение…" : "Write a message…",
              value: E,
              onChange: (V) => C(V.target.value)
            }
          ),
          /* @__PURE__ */ n.jsx("input", { hidden: !0, ref: ne, type: "file", onChange: (V) => {
            const O = V.target.files?.[0];
            if (V.target.value = "", !!O) {
              if (!jm(O, V.target.accept)) {
                G(r ? "Выберите файл подходящего формата до 15 МБ" : "Choose a supported file up to 15 MB");
                return;
              }
              G(""), M(O);
            }
          } }),
          b && /* @__PURE__ */ n.jsxs("div", { className: "ed-preview", children: [
            /* @__PURE__ */ n.jsx(Fd, { file: b }),
            /* @__PURE__ */ n.jsx("button", { "aria-label": "Remove attachment", onClick: () => M(void 0), children: /* @__PURE__ */ n.jsx(Rt, {}) })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "ed-tools", children: [
            /* @__PURE__ */ n.jsx("button", { "aria-label": "Image", onClick: () => ae(!1), children: /* @__PURE__ */ n.jsx(N0, {}) }),
            /* @__PURE__ */ n.jsx("button", { "aria-label": "GIF", onClick: () => ae(!0), children: "GIF" }),
            /* @__PURE__ */ n.jsx("button", { "aria-label": "Emoji", "aria-expanded": R, onClick: () => J(!R), children: /* @__PURE__ */ n.jsx(x0, {}) }),
            /* @__PURE__ */ n.jsxs("small", { "aria-invalid": Q > Ds, children: [
              Q,
              "/",
              Ds
            ] })
          ] }),
          R && /* @__PURE__ */ n.jsx("div", { className: "ed-emoji", children: bm.map(
            (V) => /* @__PURE__ */ n.jsx("button", { onClick: () => {
              const O = $.current;
              O.setRangeText(V, O.selectionStart, O.selectionEnd, "end"), C(O.value), O.focus();
            }, children: V }, V)
          ) }),
          F && /* @__PURE__ */ n.jsx("small", { role: "alert", children: F })
        ] }),
        /* @__PURE__ */ n.jsxs("footer", { children: [
          /* @__PURE__ */ n.jsx("small", { children: r ? "Локальные демочаты" : "Local demo chats" }),
          !!g.length && /* @__PURE__ */ n.jsxs("button", { className: "ed-primary", disabled: H || Q > Ds, onClick: I, children: [
            /* @__PURE__ */ n.jsx(em, {}),
            r ? "Отправить" : "Send",
            " (",
            g.length,
            ")"
          ] })
        ] })
      ]
    }
  );
}
const Td = ["SOL", "BNB", "ETH", "BASE", "TRX", "HYPE", "BTC"], Sm = {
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
function Dg() {
  const r = A.useRef(null);
  return A.useEffect(() => {
    const i = r.current;
    if (!i) return;
    const a = Array.from(i.querySelectorAll(".exchange-coin"), (x) => ({
      group: x,
      face: x.querySelector("g"),
      logo: x.querySelector("use"),
      edge: x.querySelector("rect")
    })), o = matchMedia("(prefers-reduced-motion: reduce)");
    let c = !1, d = 0, p = 0, m = 0;
    function y(x) {
      m && (p += Math.min(x - m, 64)), m = x;
      const k = Math.floor(p / 3e3), E = Math.max(0, (p % 3e3 - 720) / 2280), C = Math.PI * (1 - Math.cos(E * Math.PI)) / 2, b = Math.cos(C), M = Math.sin(C), F = Td[(k + +(b < 0)) % Td.length];
      a.forEach(({ group: G, face: H, logo: q, edge: R }, J) => {
        const ne = J === k % 2 ? -1 : 1;
        G.setAttribute("transform", `translate(${100 + ne * 52 * b} ${53 + ne * 35 * M})`);
        const $ = 6 * M, Q = Math.abs(b), z = 58 * Q + $;
        R.setAttribute("ry", String(1 + 28 * Q)), R.setAttribute("y", String(-z / 2)), R.setAttribute("height", String(z)), H.setAttribute("transform", `translate(0 ${-$ / 2}) scale(1 ${Q})`);
        const K = Math.max(0, Math.min(1, (Q - 0.08) / 0.14));
        H.setAttribute("opacity", String(K * K * (3 - 2 * K)));
        const Z = "#exchange-" + (ne * b < 0 ? F : "USDC");
        q.getAttribute("href") !== Z && q.setAttribute("href", Z);
      }), d = requestAnimationFrame(y);
    }
    function g() {
      cancelAnimationFrame(d), m = 0, c && !document.hidden && !o.matches ? d = requestAnimationFrame(y) : o.matches && (p = 0, y(0), cancelAnimationFrame(d));
    }
    const v = new IntersectionObserver(([x]) => {
      c = x.isIntersecting, g();
    });
    return v.observe(i), o.addEventListener("change", g), document.addEventListener("visibilitychange", g), () => {
      v.disconnect(), o.removeEventListener("change", g), document.removeEventListener("visibilitychange", g), cancelAnimationFrame(d);
    };
  }, []), /* @__PURE__ */ n.jsxs("svg", { className: "transfer-art", viewBox: "0 0 200 106", ref: r, "aria-hidden": "true", children: [
    /* @__PURE__ */ n.jsxs("defs", { children: [
      /* @__PURE__ */ n.jsxs("linearGradient", { id: "exchange-metal", x2: ".6", y2: "1", children: [
        /* @__PURE__ */ n.jsx("stop", { stopColor: "#857fff" }),
        /* @__PURE__ */ n.jsx("stop", { offset: "1", stopColor: "#5045ce" })
      ] }),
      Object.entries(Sm).map(([i, a]) => /* @__PURE__ */ n.jsx("symbol", { id: "exchange-" + i, viewBox: "0 0 48 48", children: a }, i))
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
function Og() {
  const r = pl[0], i = A.useRef(null);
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
      /* @__PURE__ */ n.jsx(sc, {}),
      /* @__PURE__ */ n.jsx("b", { children: "Shorts" }),
      /* @__PURE__ */ n.jsx(fl, {})
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "clip-rail", children: [
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx("img", { src: r.portrait, alt: "" }),
        /* @__PURE__ */ n.jsx(mi, {})
      ] }),
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx("i", { children: /* @__PURE__ */ n.jsx(Hn, { fill: "currentColor" }) }),
        new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(r.stats?.likes ?? 0)
      ] }),
      /* @__PURE__ */ n.jsx("i", { children: /* @__PURE__ */ n.jsx(To, {}) }),
      /* @__PURE__ */ n.jsx("i", { children: /* @__PURE__ */ n.jsx(No, {}) }),
      /* @__PURE__ */ n.jsx("i", { children: /* @__PURE__ */ n.jsx(xi, {}) }),
      /* @__PURE__ */ n.jsx("img", { src: r.cover, alt: "" })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "clip-info", children: [
      /* @__PURE__ */ n.jsxs("b", { children: [
        "@",
        r.author,
        " ",
        r.verified && /* @__PURE__ */ n.jsx(Co, {})
      ] }),
      /* @__PURE__ */ n.jsx("span", { children: r.title }),
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx(f0, {}),
        r.track
      ] })
    ] })
  ] });
}
function Ig() {
  const [r, i] = A.useState(!1), [a, o] = A.useState(!1), [c, d] = A.useState(!1), [p, m] = A.useState(!1), [y, g] = A.useState(!1), [v, x] = A.useState("");
  async function k() {
    const E = new URL("#eukleia-post", location.href).href;
    try {
      await navigator.clipboard.writeText(E), x("Link copied");
    } catch {
      x("Copy link from address bar"), location.hash = "eukleia-post";
    }
    window.setTimeout(() => x(""), 2200);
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
            /* @__PURE__ */ n.jsx(Co, {}),
            /* @__PURE__ */ n.jsx("span", { children: "@eukleia · 2m" }),
            /* @__PURE__ */ n.jsx("button", { type: "button", "aria-label": "Copy post link", onClick: k, children: /* @__PURE__ */ n.jsx(xi, {}) }),
            /* @__PURE__ */ n.jsx("button", { type: "button", "aria-label": "Bookmark post", "aria-pressed": c, onClick: () => d(!c), children: /* @__PURE__ */ n.jsx(No, { fill: c ? "currentColor" : "none" }) })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { children: [
            "What’s on your watchlist? We’re following ",
            /* @__PURE__ */ n.jsx("strong", { children: "$SOL" }),
            " this week."
          ] }),
          /* @__PURE__ */ n.jsxs("footer", { children: [
            /* @__PURE__ */ n.jsxs("button", { type: "button", "aria-label": "Comments", "aria-pressed": r, onClick: () => i(!r), children: [
              /* @__PURE__ */ n.jsx(To, {}),
              "12"
            ] }),
            /* @__PURE__ */ n.jsxs("button", { type: "button", "aria-label": "Repost demo", "aria-pressed": p, onClick: () => m(!p), children: [
              /* @__PURE__ */ n.jsx(So, {}),
              p ? 9 : 8
            ] }),
            /* @__PURE__ */ n.jsxs("button", { type: "button", "aria-label": "Like post", "aria-pressed": a, onClick: () => o(!a), children: [
              /* @__PURE__ */ n.jsx(Hn, { fill: a ? "currentColor" : "none" }),
              a ? 85 : 84
            ] }),
            /* @__PURE__ */ n.jsxs("button", { type: "button", "aria-label": "Show exact view count", "aria-pressed": y, onClick: () => g(!y), children: [
              /* @__PURE__ */ n.jsx(wr, {}),
              y ? "1,284" : "1.3K"
            ] }),
            /* @__PURE__ */ n.jsx("span", { className: "post-buy", children: "Buy SOL" })
          ] }),
          /* @__PURE__ */ n.jsx("output", { role: "status", children: v })
        ] })
      ] }),
      /* @__PURE__ */ n.jsxs("article", { className: "feature-coins", id: "transfers", children: [
        /* @__PURE__ */ n.jsx("h3", { children: "Send & receive" }),
        /* @__PURE__ */ n.jsx("p", { children: "Transfer tokens and USDC right inside Eukleia." }),
        /* @__PURE__ */ n.jsx(Dg, {})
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
          /* @__PURE__ */ n.jsx("div", { className: "coin-rain", children: Td.map((E) => /* @__PURE__ */ n.jsx("div", { className: "drop", children: /* @__PURE__ */ n.jsx("svg", { viewBox: "0 0 48 48", fill: "currentColor", children: Sm[E] }) }, E)) })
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
            /* @__PURE__ */ n.jsx(fg, {}),
            " Trade"
          ] }),
          /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(lg, {}),
            " Write"
          ] }),
          /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(pi, {}),
            " Watch"
          ] }),
          /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(a0, {}),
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
          /* @__PURE__ */ n.jsx(Og, {})
        ] })
      ] })
    ] })
  ] });
}
const Lo = [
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
], Md = window.matchMedia("(max-width: 760px)");
function Fg(r) {
  return Md.addEventListener("change", r), () => Md.removeEventListener("change", r);
}
const Ug = [{ size: 84, start: 0, end: Lo.length }], Hg = [
  { size: 46, start: 0, end: 4 },
  { size: 85, start: 4, end: Lo.length }
];
function qg({ network: r }) {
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
function $g() {
  const r = A.useSyncExternalStore(Fg, () => Md.matches), i = r ? Ug : Hg;
  return /* @__PURE__ */ n.jsx("section", { className: "section wrap relay-networks", id: "networks", "aria-labelledby": "networks-title", children: /* @__PURE__ */ n.jsxs("div", { className: "relay-network-panel", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "section-copy relay-network-copy", children: [
      /* @__PURE__ */ n.jsx("h2", { id: "networks-title", children: "One platform. Many chains." }),
      /* @__PURE__ */ n.jsx("p", { children: "Follow markets and trade across chains from one account. Cross-chain swaps via Relay are planned for launch." })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "relay-network-art", role: "img", "aria-label": Lo.map((a) => a.name).join(", "), children: [
      /* @__PURE__ */ n.jsx("div", { className: "relay-network-center", children: /* @__PURE__ */ n.jsx("img", { className: "mark", src: "eukleia-logo.jpg", alt: "Eukleia" }) }),
      i.map(({ size: a, start: o, end: c }, d) => {
        const p = Lo.slice(o, c), m = {
          "--orbit-size": `${a}%`,
          "--orbit-duration": `${r ? 48 : 25 + d * 13}s`,
          "--orbit-direction": d === 0 ? "normal" : "reverse",
          "--orbit-counter-direction": d === 0 ? "reverse" : "normal"
        };
        return /* @__PURE__ */ n.jsx("div", { className: "relay-orbit", style: m, children: p.map((y, g) => {
          const v = 2 * Math.PI * g / p.length + 0.24 * d;
          return /* @__PURE__ */ n.jsx("div", { className: "relay-orbit-node", style: {
            left: `${50 + 50 * Math.cos(v)}%`,
            top: `${50 + 50 * Math.sin(v)}%`
          }, children: /* @__PURE__ */ n.jsx("span", { className: "relay-orbit-icon", children: /* @__PURE__ */ n.jsx(qg, { network: y }) }) }, y.id);
        }) }, a);
      })
    ] })
  ] }) });
}
const od = (r, i, a) => ({
  priority: r,
  tip: i,
  slippage: a
}), Em = [
  od("0.01", "0", "0.5"),
  od("0.05", "0.02", "1"),
  od("0.15", "0.05", "1")
].map((r, i) => ({
  key: String(i + 1),
  buy: { ...r },
  sell: { ...r }
}));
function Wg(r, i) {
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
function Vg({
  presets: r,
  index: i,
  sell: a,
  close: o,
  save: c
}) {
  const d = A.useRef(null), [p, m] = A.useState(r), [y, g] = A.useState(i), [v, x] = A.useState(a ? "sell" : "buy"), k = p[y];
  A.useEffect(() => {
    d.current?.showModal();
  }, []);
  function E(G) {
    m(p.map((H, q) => q === y ? G : H));
  }
  const C = p.map((G) => G.key).filter(Boolean), b = new Set(C).size !== C.length, M = [
    ["priority", "Priority fee", "USDC"],
    ["tip", "Tip", "USDC"],
    ["slippage", "Max slippage", "%"]
  ], F = p.flatMap(
    (G, H) => ["buy", "sell"].filter(
      (q) => M.some(([R]) => {
        const J = G[q][R];
        return !J || !Number.isFinite(+J) || +J < 0 || +J > (R === "slippage" ? 99.99 : 1e4) || Math.abs(+J * 100 - Math.round(+J * 100)) > 1e-8;
      })
    ).map((q) => "P" + (H + 1) + " " + q)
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
            G.preventDefault(), !b && !F.length && c(p, y);
          },
          children: [
            /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
              /* @__PURE__ */ n.jsx("h2", { children: "Trade presets" }),
              /* @__PURE__ */ n.jsx("button", { type: "button", "aria-label": "Close settings", onClick: o, children: /* @__PURE__ */ n.jsx(Rt, {}) })
            ] }),
            /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: p.map((G, H) => /* @__PURE__ */ n.jsxs(
              "button",
              {
                type: "button",
                "aria-pressed": y === H,
                onClick: () => g(H),
                children: [
                  "P",
                  H + 1
                ]
              },
              H
            )) }),
            /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: ["buy", "sell"].map((G) => /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                "aria-pressed": G === v,
                onClick: () => x(G),
                children: G === "buy" ? "Buy" : "Sell"
              },
              G
            )) }),
            M.map(([G, H, q]) => /* @__PURE__ */ n.jsxs("label", { className: "ed-row", children: [
              H,
              /* @__PURE__ */ n.jsxs("span", { className: "ed-input", children: [
                /* @__PURE__ */ n.jsx(
                  "input",
                  {
                    "aria-label": H,
                    type: "number",
                    step: ".01",
                    min: "0",
                    max: G === "slippage" ? 99.99 : 1e4,
                    required: !0,
                    value: k[v][G],
                    onChange: (R) => E({
                      ...k,
                      [v]: { ...k[v], [G]: R.target.value }
                    })
                  }
                ),
                q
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
                    Array.from({ length: 9 }, (G, H) => /* @__PURE__ */ n.jsxs("option", { value: H + 1, children: [
                      "Shift + ",
                      H + 1
                    ] }, H))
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
                  onClick: () => E({ ...k, [v]: Em[y][v] }),
                  children: [
                    /* @__PURE__ */ n.jsx(cg, {}),
                    "Reset ",
                    v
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
                    y + 1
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
const Tl = (r) => Object.freeze(r());
function Zg(r) {
  return r instanceof Uint8Array || ArrayBuffer.isView(r) && r.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in r && r.BYTES_PER_ELEMENT === 1;
}
function ki(r) {
  if (!Zg(r))
    throw new TypeError("Uint8Array expected");
}
function Yg(r) {
  if (typeof r != "function")
    throw new TypeError("function expected");
  return !0;
}
function Ro(r, i) {
  if (typeof i != "string")
    throw new TypeError(`${r}: string expected`);
  return !0;
}
function Cm(r, i = "number") {
  if (typeof r != "number")
    throw new TypeError(`${i}: expected number, got ${typeof r}`);
  if (!Number.isSafeInteger(r))
    throw new RangeError(`${i}: expected safe integer, got ${r}`);
}
function Gg(...r) {
  const i = (d) => d, a = (d, p) => (m) => d(p(m)), o = r.map((d) => d.encode).reduceRight(a, i), c = r.map((d) => d.decode).reduce(a, i);
  return { encode: o, decode: c };
}
function Nm(...r) {
  return Gg(...r);
}
function Kg(r) {
  return Yg(r), { encode: (i) => i, decode: (i) => r(i) };
}
const Xg = /* @__PURE__ */ (() => {
  let r = [];
  for (let i = 0; i < 40; i++)
    r.push(2 ** i);
  return r;
})(), L1 = /* @__PURE__ */ (() => {
  try {
    const r = new TextDecoder();
    return r.decode(Uint8Array.of(65, 48, 43, 127)) === "A0+" ? r : void 0;
  } catch {
    return;
  }
})(), id = 8192;
function Qg(r) {
  const i = r.length;
  if (L1 !== void 0 && i >= 12)
    return L1.decode(r);
  if (i <= id)
    return String.fromCharCode.apply(null, r);
  let a = "";
  for (let o = 0; o < i; o += id)
    a += String.fromCharCode.apply(null, r.subarray(o, o + id));
  return a;
}
function Tm(r) {
  if (Cm(r), r <= 0 || r > 8)
    throw new RangeError("radix2: bits should be in (0..8]");
  const i = Xg[r] - 1;
  return {
    encode: (a) => {
      ki(a);
      const o = a.length, c = new Uint8Array(Math.ceil(o * 8 / r));
      let d = 0, p = 0, m = 0;
      for (let y = 0; y < o; )
        for (y + 2 < o ? (d = d << 24 | a[y] << 16 | a[y + 1] << 8 | a[y + 2], p += 24, y += 3) : (d = (d << 8 | a[y]) & 65535, p += 8, y++); p -= r, c[m++] = d >> p & i, !(p < r); )
          ;
      return p > 0 && (c[m] = d << r - p & i), c;
    },
    decode: (a) => {
      const o = a.length, c = new Uint8Array(Math.floor(o * r / 8));
      let d = 0, p = 0, m = 0;
      for (let y = 0; y < o; y++)
        for (d = (d << r | a[y]) & 65535, p += r; p >= 8; p -= 8)
          c[m++] = d >> p - 8 & 255;
      if (d = d << 8 - p & 255, p >= r)
        throw new Error("Excess padding");
      if (d > 0)
        throw new Error(`Non-zero padding: ${d}`);
      return c;
    }
  };
}
function Ud(r, i) {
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
        const y = d[m], g = o[y];
        if (g === void 0)
          throw new Error(`alphabet.encode: invalid digit ${y}`);
        p[m] = g;
      }
      return Qg(p);
    },
    decode: (d) => {
      Ro("decode", d);
      const p = d.length, m = new Uint8Array(p);
      for (let y = 0; y < p; y++) {
        const g = d.charCodeAt(y), v = g < 128 ? c[g] : -1;
        if (v === -1)
          throw new Error(`Unknown letter "${d[y]}". Allowed: ${r}`);
        m[y] = v;
      }
      return m;
    }
  };
}
function Jg(r, i = "=") {
  return Cm(r), Ro("padding", i), {
    encode(a) {
      for (; a.length * r % 8; )
        a += i;
      return a;
    },
    decode(a) {
      Ro("decode", a);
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
const ex = typeof Uint8Array.from([]).toBase64 == "function" && typeof Uint8Array.fromBase64 == "function", tx = /[\t\n\f\r ]/, nx = (r, i) => {
  Ro("base64", r);
  const a = "base64";
  if (r.length > 0 && tx.test(r))
    throw new Error("invalid base64");
  return Uint8Array.fromBase64(r, { alphabet: a, lastChunkHandling: "strict" });
}, rx = /* @__PURE__ */ Tl(() => Nm(Tm(6), Ud("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), Jg(6))), ko = /* @__PURE__ */ Tl(() => ex ? {
  encode(r) {
    return ki(r), r.toBase64();
  },
  decode(r) {
    return nx(r);
  }
} : rx), sx = 656356768, R1 = 65536, ox = 2048, ix = 4096, lx = (r, i) => ({
  encode: (a) => {
    ki(a);
    const o = a.length;
    if (o === 0)
      return new Uint8Array(0);
    if (o >= R1)
      throw new Error("invalid length");
    let c = 0;
    for (; c < o - 1 && a[c] === 0; )
      c++;
    const d = Math.ceil(o / 2), p = new Uint16Array(d), m = o & 1;
    m && (p[0] = a[0]);
    for (let C = m, b = m; C < o; C += 2, b++)
      p[b] = a[C] << 8 | a[C + 1];
    const y = [];
    let g = 0;
    for (; g < d; ) {
      let C = 0;
      for (let b = g; b < d; b++) {
        const M = C * 65536 + p[b], F = Math.floor(M / i);
        C = M - F * i, p[b] = F, F === 0 && b === g && g++;
      }
      y.push(C);
    }
    const v = y.length - 1;
    let x = v * 5;
    for (let C = y[v]; x++, !(C < r); C = Math.floor(C / r))
      ;
    const k = new Uint8Array(c + x);
    let E = k.length - 1;
    for (let C = 0; C < v; C++) {
      let b = y[C];
      for (let M = 0; M < 5; M++)
        k[E--] = b % r, b = Math.floor(b / r);
    }
    for (let C = y[v]; E >= c; C = Math.floor(C / r))
      k[E--] = C % r;
    return k;
  },
  decode: (a) => {
    ki(a);
    const o = a.length;
    if (o === 0)
      return new Uint8Array(0);
    if (o >= R1)
      throw new Error("invalid length");
    let c = 0;
    for (; c < o - 1 && a[c] === 0; )
      c++;
    const d = new Uint16Array(Math.ceil(o * 6 / 16) + 1);
    let p = 0, m = 0, y = o % 5 || 5;
    for (; m < o; ) {
      let k = 0, E = 1;
      for (const b = m + y; m < b; m++) {
        const M = a[m];
        if (M >= r)
          throw new Error(`invalid integer: ${M}`);
        k = k * r + M, E *= r;
      }
      y = 5;
      let C = k;
      for (let b = 0; b < p; b++) {
        const M = d[b] * E + C;
        C = Math.floor(M / 65536), d[b] = M - C * 65536;
      }
      for (; C > 0; C = Math.floor(C / 65536))
        d[p++] = C % 65536;
    }
    const g = p === 0 ? 1 : p * 2 - (d[p - 1] < 256 ? 1 : 0), v = new Uint8Array(c + g);
    let x = v.length - 1;
    for (let k = 0; k < p; k++) {
      const E = d[k];
      v[x--] = E & 255, x >= c && (v[x--] = E >> 8);
    }
    return v;
  }
}), ax = (r, i) => {
  const a = Ud(i);
  return {
    encode(o) {
      if (ki(o), o.length > ox)
        throw new Error("invalid length");
      return a.encode(r.encode(o));
    },
    decode(o) {
      if (Ro("baseN.decode", o), o.length > ix)
        throw new Error("invalid length");
      return r.decode(a.decode(o));
    }
  };
}, cx = /* @__PURE__ */ lx(58, sx), ux = (r) => ax(cx, r), Mm = /* @__PURE__ */ Tl(() => ux("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz")), dx = /* @__PURE__ */ Tl(() => Nm(
  Tm(4),
  // Case-insensitive decode via table aliases instead of a toLowerCase pass.
  Ud("0123456789abcdef", { A: "a", B: "b", C: "c", D: "d", E: "e", F: "f" }),
  Kg((r) => {
    if (Ro("hex", r), r.length % 2 !== 0)
      throw new TypeError(`hex.decode: odd-length string (${r.length})`);
    return r;
  })
)), fx = /* Require both directions before enabling the native hex path so encode/decode stay symmetric. */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", hx = {
  // Keep local type guards so the native path preserves library-level input errors.
  // Native toHex emits lowercase hex, matching the fallback alphabet and Node's hex strings.
  encode(r) {
    return ki(r), r.toHex();
  },
  // Native fromHex accepts either hex case and rejects odd-length / non-hex syntax.
  decode(r) {
    return Ro("hex", r), Uint8Array.fromHex(r);
  }
}, px = /* @__PURE__ */ Tl(() => fx ? hx : dx);
function fi(r) {
  const i = r.trim();
  if (/^0x[0-9a-f]{40}$/i.test(i)) return i;
  if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(i)) return "";
  const a = Mm.decode(i);
  return a.length === 32 || a.length === 25 && i.startsWith("T") ? i : "";
}
function mx({
  query: r,
  network: i
}) {
  const [a, o] = A.useState(""), [c, d] = A.useState(""), [p, m] = A.useState([]), [y, g] = A.useState(""), v = A.useRef(null), x = a || fi(r), k = c || x, [E, C] = A.useState("");
  A.useEffect(() => {
    fi(r) && o(fi(r));
  }, [r]), A.useEffect(() => {
    function H(ne) {
      if (!(ne.target instanceof HTMLElement) || !ne.target.closest(".ed") || ne.target.closest(".ed-keys, input[type=password]") || ne.type === "paste" && !ne.target.matches(".ed-head input[type=search]"))
        return;
      const $ = ne.type === "paste" ? ne.clipboardData?.getData("text/plain") : window.getSelection()?.toString();
      o(fi($ || ""));
    }
    function q() {
      o("");
    }
    let R = !0;
    async function J() {
      try {
        if ((await navigator.permissions.query({
          name: "clipboard-read"
        })).state !== "granted" || !R || !document.hasFocus())
          return;
        const $ = fi(await navigator.clipboard.readText());
        R && document.hasFocus() && $ && o($);
      } catch {
      }
    }
    return J(), window.addEventListener("focus", J), document.addEventListener("paste", H), document.addEventListener("copy", H), window.addEventListener("blur", q), () => {
      R = !1, window.removeEventListener("focus", J), document.removeEventListener("paste", H), document.removeEventListener("copy", H), window.removeEventListener("blur", q);
    };
  }, []), A.useEffect(() => {
    if (m([]), !k) return;
    g("Looking up token…");
    const H = new AbortController(), q = setTimeout(() => H.abort(), 9e3);
    let R = !0;
    async function J() {
      try {
        const $ = await fetch(
          "https://api.dexscreener.com/latest/dex/search?q=" + encodeURIComponent(k),
          { signal: H.signal, referrerPolicy: "no-referrer" }
        );
        if (!$.ok) throw Error();
        const Q = await $.json();
        if (!R) return;
        const z = (de) => k.startsWith("0x") ? de.toLowerCase() : de, Z = (Q.pairs || []).filter(
          (de) => de.baseToken?.address && z(de.baseToken.address) === z(k) && /^[a-z0-9-]+$/i.test(de.chainId) && /^[a-z0-9_-]+$/i.test(de.pairAddress)
        ).sort(
          (de, ae) => (ae.liquidity?.usd || 0) - (de.liquidity?.usd || 0)
        );
        m(
          Z.filter(
            (de, ae) => Z.findIndex((I) => I.chainId === de.chainId) === ae && (!i || i === de.chainId)
          )
        ), g("No matching token on the selected networks.");
      } catch {
        R && g("Could not load market data. Try again later.");
      } finally {
        clearTimeout(q);
      }
    }
    const ne = setTimeout(J, 180);
    return () => {
      clearTimeout(ne), R = !1, H.abort(), clearTimeout(q);
    };
  }, [k, i]);
  const b = p[0], M = b?.info?.imageUrl, F = M && /^https:\/\/([a-z0-9-]+\.)*dexscreener\.com\//i.test(M) ? M : k === "So11111111111111111111111111111111111111112" ? "network-marks/solana.png" : "";
  async function G() {
    try {
      const H = fi(await navigator.clipboard.readText());
      if (H) {
        o(H);
        return;
      }
      g(
        "No supported address found. Paste a token address into search."
      );
    } catch {
      g(
        "Clipboard access unavailable. Paste a token address into search."
      );
    }
    v.current?.showModal();
  }
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsxs(
      "button",
      {
        className: "ed-ca",
        title: x ? (b?.baseToken.name || "Token") + " · " + x : "Read a token address from your clipboard",
        onClick: () => {
          if (!x) {
            G();
            return;
          }
          d(x), v.current?.showModal();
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
          ) : b ? /* @__PURE__ */ n.jsx("b", { children: b.baseToken.symbol.slice(0, 1) }) : /* @__PURE__ */ n.jsx(Ky, {}),
          /* @__PURE__ */ n.jsx("span", { children: x ? b?.baseToken.name || x.slice(0, 4) + "…" + x.slice(-4) : "Paste CA" })
        ]
      }
    ),
    /* @__PURE__ */ n.jsx("dialog", { ref: v, "aria-label": "Token lookup", onClose: () => d(""), children: /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
        /* @__PURE__ */ n.jsx("b", { children: "Token lookup" }),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-label": "Close token",
            onClick: () => v.current?.close(),
            children: /* @__PURE__ */ n.jsx(Rt, {})
          }
        )
      ] }),
      c && /* @__PURE__ */ n.jsx("small", { children: c }),
      !p.length && /* @__PURE__ */ n.jsx("p", { role: "status", children: y }),
      p.map((H) => /* @__PURE__ */ n.jsxs(
        "a",
        {
          className: "ed-market ed-stack",
          href: "https://dexscreener.com/" + H.chainId + "/" + H.pairAddress,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [
            /* @__PURE__ */ n.jsxs("b", { children: [
              H.baseToken.name,
              " · ",
              H.baseToken.symbol
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
              /* @__PURE__ */ n.jsxs("span", { children: [
                H.chainId,
                " · ",
                H.dexId
              ] }),
              /* @__PURE__ */ n.jsx("b", { children: H.priceUsd ? "$" + H.priceUsd : "—" }),
              /* @__PURE__ */ n.jsx(Ed, {})
            ] })
          ]
        },
        H.chainId
      )),
      c && /* @__PURE__ */ n.jsx("small", { children: "DEX Screener · Read-only market data" })
    ] }) })
  ] });
}
const yx = (r) => r / 2 ** 32 | 0, gx = (r) => r >>> 0;
function xx(r, i, a, o) {
  const c = yx(a), d = gx(a);
  r.setUint32(i, o ? d : c, o), r.setUint32(i + 4, o ? c : d, o);
}
function dc(r) {
  return r instanceof Uint8Array || ArrayBuffer.isView(r) && r.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in r && r.BYTES_PER_ELEMENT === 1;
}
const wl = (r) => r ? `"${r}" ` : "";
function Rn(r, i = "") {
  if (typeof r != "number")
    throw new TypeError(wl(i) + "expected number, got " + typeof r);
  if (!Number.isSafeInteger(r) || r < 0)
    throw new RangeError(wl(i) + "expected integer >= 0, got " + r);
  return r;
}
function Hd(r, i = "outputLen") {
  if (Rn(r, i), r >= 2 ** 29)
    throw new RangeError(wl(i) + "expected fewer than 2^29 bytes");
  return r;
}
function Lm(r, i = "") {
  if (typeof r != "boolean")
    throw new TypeError(wl(i) + "expected boolean, got type=" + typeof r);
  return r;
}
function Bt(r, i, a = "") {
  if (dc(r) && (i === void 0 || r.length === i))
    return r;
  i !== void 0 && Rn(i, "length");
  const o = dc(r), c = i !== void 0 ? ` of length ${i}` : "", d = o ? `length=${r.length}` : `type=${typeof r}`, p = wl(a) + "expected Uint8Array" + c + ", got " + d;
  throw o ? new RangeError(p) : new TypeError(p);
}
function qd(r) {
  if (typeof r != "function" || typeof r.create != "function")
    throw new TypeError("expected hash wrapped by utils.createHasher");
  if (Object.prototype.hasOwnProperty.call(r, "tupleMode") && r.tupleMode)
    throw new TypeError("expected a byte-stream hash");
  if (Rn(r.outputLen), Rn(r.blockLen), r.outputLen < 1 || r.blockLen < 1)
    throw new Error("hash blockLen / outputLen must be >= 1");
}
function ml(r, i = !0) {
  if (i !== !0 && i !== !1)
    throw new TypeError('"checkFinished" expected boolean, got type=' + typeof i);
  if (r.destroyed)
    throw new Error("hash was destroyed");
  if (i && r.finished)
    throw new Error("digest() was already called");
}
function Rm(r, i) {
  Bt(r, void 0, "output");
  const a = i.outputLen;
  if (!(r.length >= a))
    throw new RangeError('"output" expected length >= ' + a);
}
function vx(r) {
  return new Int32Array(r.buffer, r.byteOffset, Math.floor(r.byteLength / 4));
}
function ji(...r) {
  for (let i = 0; i < r.length; i++)
    r[i].fill(0);
}
function _1(r) {
  return new DataView(r.buffer, r.byteOffset, r.byteLength);
}
const wx = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function kx(r) {
  return r << 24 & 4278190080 | r << 8 & 16711680 | r >>> 8 & 65280 | r >>> 24 & 255;
}
function jx(r) {
  for (let i = 0; i < r.length; i++)
    r[i] = kx(r[i]);
  return r;
}
const A1 = wx ? (r) => r : jx, _m = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", bx = /* @__PURE__ */ Array.from({ length: 256 }, (r, i) => i.toString(16).padStart(2, "0"));
function xc(r) {
  if (Bt(r), _m)
    return r.toHex();
  const i = [];
  let a = "";
  for (const o of r)
    i.push(bx[o]), i.length === 4096 && (a += i.join(""), i.length = 0);
  return a + i.join("");
}
function z1(r) {
  return r >= 48 && r <= 57 ? r - 48 : r >= 65 && r <= 70 ? r - 55 : r >= 97 && r <= 102 ? r - 87 : void 0;
}
function Am(r) {
  if (typeof r != "string")
    throw new TypeError("hex string expected, got " + typeof r);
  if (_m)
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
    const p = z1(r.charCodeAt(d)), m = z1(r.charCodeAt(d + 1));
    if (p === void 0 || m === void 0) {
      const y = r[d] + r[d + 1];
      throw new RangeError('hex string expected, got non-hex character "' + y + '" at index ' + d);
    }
    o[c] = p * 16 + m;
  }
  return o;
}
function $d(...r) {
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
function Sx(r, i) {
  try {
    return Hd(r.outputLen), r.update(i).digest();
  } catch (a) {
    throw r.destroy(), a;
  }
}
function Ex(r) {
  let i;
  try {
    return i = new Uint8Array(Hd(r.outputLen)), r.digestInto(i), i;
  } catch (a) {
    throw i && ji(i), r.destroy(), a;
  }
}
function zm(r, i, a, o = !1) {
  const c = Uint8Array.prototype, d = Object.getPrototypeOf, p = ArrayBuffer.isView, m = Object.prototype.hasOwnProperty, y = Object.getOwnPropertyDescriptor(d(c), Symbol.toStringTag).get;
  return Object.freeze(Object.assign((v, x) => (
    // These intrinsic checks cannot invoke input-controlled code: Proxies fail isView before
    // getPrototypeOf, while subclasses, Buffer, cross-realm views, and forged metadata stay on the
    // stateful path. Passing all checks guarantees a plain Uint8Array, so abytes(msg) is skipped.
    o && x !== void 0 || !p(v) || d(v) !== c || y.call(v) !== "Uint8Array" || m.call(v, "length") || m.call(v, "buffer") || m.call(v, "byteOffset") || m.call(v, "byteLength") || v.length > i ? r(v, x) : a(v, v.length)
  ), r));
}
function Cx(r, i, a) {
  const o = i(void 0);
  return r.outputLen = o.outputLen, r.blockLen = o.blockLen, r.canXOF = o.canXOF, r.create = (c) => i(c), a && Object.assign(r, a), Object.freeze(r);
}
function Bm(r, i) {
  return Cx((o, c) => {
    const d = r(c);
    try {
      return d.update(o).digest();
    } catch (p) {
      throw d.destroy(), p;
    }
  }, r, i);
}
function Pm(r = 32) {
  Rn(r, "bytesLength");
  const i = typeof globalThis == "object" ? globalThis.crypto : null;
  if (typeof i?.getRandomValues != "function")
    throw new Error("crypto.getRandomValues must be defined");
  if (r > 65536)
    throw new RangeError(`"bytesLength" expected <= 65536, got ${r}`);
  return i.getRandomValues(new Uint8Array(r));
}
const Dm = (r) => ({
  // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
  // Larger suffix values would need base-128 OID encoding and a different length byte.
  oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, r])
});
class Om {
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
    Rn(i, "blockLen"), Rn(a, "outputLen"), Rn(o, "padOffset"), Lm(c, "isLE"), this.blockLen = i, this.outputLen = a, this.padOffset = o, this.isLE = c, this.buffer = new Uint8Array(i), this.view = _1(this.buffer);
  }
  update(i) {
    ml(this), Bt(i);
    const { view: a, buffer: o, blockLen: c } = this, d = i.length;
    let p = !1;
    for (let m = 0; m < d; ) {
      const y = Math.min(c - this.pos, d - m);
      if (y === c) {
        if (d - m < 2 * c && i.byteLength - m >= c) {
          o.set(d === c ? i : i.subarray(m, m + c)), this.process(a, 0), o.fill(0), m += c, p = !0;
          continue;
        }
        const g = _1(i);
        for (; c <= d - m; m += c)
          this.process(g, m);
        p = !0;
        continue;
      }
      o.set(m === 0 && y === d ? i : i.subarray(m, m + y), this.pos), this.pos += y, m += y, this.pos === c && (this.process(a, 0), this.pos = 0, p = !0);
    }
    return this.length += i.length, p && this.roundClean(), this;
  }
  digestInto(i) {
    ml(this), Rm(i, this), this.finished = !0;
    const { buffer: a, view: o, blockLen: c, isLE: d } = this;
    let { pos: p } = this;
    a[p++] = 128, a.fill(0, p), this.padOffset > c - p && (this.process(o, 0), a.fill(0)), xx(o, c - 8, this.length * 8, d), this.process(o, 0), this.roundClean();
    const m = this.outputLen, y = m / 4, g = this.get();
    if (m % 4 || y > g.length)
      throw new Error("invalid outputLen");
    for (let v = 0, x = 0; v < y; v++, x += 4) {
      const k = g[v];
      d ? (i[x] = k, i[x + 1] = k >>> 8, i[x + 2] = k >>> 16, i[x + 3] = k >>> 24) : (i[x] = k >>> 24, i[x + 1] = k >>> 16, i[x + 2] = k >>> 8, i[x + 3] = k);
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
function Im(r, i, a) {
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
const Fm = /* @__PURE__ */ Im(
  /* @__PURE__ */ new Uint32Array(8),
  Math.sqrt,
  -1516613119
), Um = /* @__PURE__ */ Uint32Array.from([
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
]), B1 = /* @__PURE__ */ Im(
  /* @__PURE__ */ new Int32Array(64),
  Math.cbrt,
  -366505483
), oc = /* @__PURE__ */ new Int32Array(/* @__PURE__ */ new ArrayBuffer(64));
let ld = !1;
function Hm(r, i, a) {
  r[i] = a >>> 24, r[i + 1] = a >>> 16, r[i + 2] = a >>> 8, r[i + 3] = a;
}
const Nx = /* @__PURE__ */ new Int32Array(8);
function qm(r, i) {
  let a = r[0], o = r[1], c = r[2], d = r[3], p = r[4], m = r[5], y = r[6], g = r[7], v = 0, x = 0;
  for (let k = 0; k < 64; k += 2) {
    const E = k & 15;
    let C = i[E];
    if (k >= 16) {
      const F = i[E + 1 & 15], G = i[E + 14 & 15];
      C = (C + ((F >>> 7 | F << 25) ^ (F >>> 18 | F << 14) ^ F >>> 3) | 0) + (i[E + 9 & 15] + ((G >>> 17 | G << 15) ^ (G >>> 19 | G << 13) ^ G >>> 10) | 0) | 0, i[E] = C;
    }
    v = ((g + B1[k] | 0) + C | 0) + (y ^ p & (m ^ y)) | 0, v = v + ((p >>> 6 | p << 26) ^ (p >>> 11 | p << 21) ^ (p >>> 25 | p << 7)) | 0, x = ((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + (a & o ^ c & (a ^ o)) | 0, g = y, y = m, m = p, p = d + v | 0, d = c, c = o, o = a, a = v + x | 0;
    const b = k + 1 & 15;
    let M = i[b];
    if (k >= 16) {
      const F = i[b + 1 & 15], G = i[b + 14 & 15];
      M = (M + ((F >>> 7 | F << 25) ^ (F >>> 18 | F << 14) ^ F >>> 3) | 0) + (i[b + 9 & 15] + ((G >>> 17 | G << 15) ^ (G >>> 19 | G << 13) ^ G >>> 10) | 0) | 0, i[b] = M;
    }
    v = ((g + B1[k + 1] | 0) + M | 0) + (y ^ p & (m ^ y)) | 0, v = v + ((p >>> 6 | p << 26) ^ (p >>> 11 | p << 21) ^ (p >>> 25 | p << 7)) | 0, x = ((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + (a & o ^ c & (a ^ o)) | 0, g = y, y = m, m = p, p = d + v | 0, d = c, c = o, o = a, a = v + x | 0;
  }
  r[0] = a + r[0] | 0, r[1] = o + r[1] | 0, r[2] = c + r[2] | 0, r[3] = d + r[3] | 0, r[4] = p + r[4] | 0, r[5] = m + r[5] | 0, r[6] = y + r[6] | 0, r[7] = g + r[7] | 0;
}
function Tx(r, i, a, o, c, d) {
  d.set(a);
  for (let m = 0; ; m += 64) {
    const y = Math.min(64, Math.max(0, i - m));
    let g = 0;
    for (; g + 4 <= y; g += 4) {
      const E = m + g;
      c[g >>> 2] = r[E] << 24 | r[E + 1] << 16 | r[E + 2] << 8 | r[E + 3];
    }
    for (let E = g >>> 2; E < 16; E++)
      c[E] = 0;
    let v = 0, x = 24;
    for (; g < y; g++, x -= 8)
      v |= r[m + g] << x;
    i >= m && y < 64 && (c[g >>> 2] = v | 128 << x);
    const k = i - m < 56;
    if (k && (c[15] = i * 8), qm(d, c), k)
      break;
  }
  const p = new Uint8Array(o);
  for (let m = 0; m < o; m += 4)
    Hm(p, m, d[m >>> 2]);
  return p;
}
function Mx(r, i, a, o) {
  const c = !ld, d = c ? oc : new Int32Array(16), p = c ? Nx : new Int32Array(8);
  c && (ld = !0);
  try {
    return Tx(r, i, a, o, d, p);
  } finally {
    for (let m = 0; m < 16; m++)
      d[m] = 0;
    for (let m = 0; m < 8; m++)
      p[m] = 0;
    c && (ld = !1);
  }
}
function Lx(r, i) {
  const a = r.outputLen;
  return zm(r, 119, (o, c) => Mx(o, c, i, a));
}
class Rx extends Om {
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
      oc[o] = i.getInt32(a, !1);
    qm(this.S, oc);
  }
  roundClean() {
    for (let i = 0; i < 16; i++)
      oc[i] = 0;
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0);
    for (let i = 0; i < 8; i++)
      this.S[i] = 0;
  }
}
class _x extends Rx {
  constructor() {
    super(32, Fm);
  }
}
const P1 = /* @__PURE__ */ (() => {
  const r = new Uint32Array(160), i = BigInt, a = i(2), o = i(3), c = i(2 ** 32);
  for (let d = 2, p = 0; p < 160; d++) {
    let m = 2;
    for (; d % m; )
      m++;
    if (m < d)
      continue;
    const y = i(d) << i(192);
    let g = i(Math.ceil(Math.cbrt(d) * 2 ** 40)) << i(24), v;
    do
      v = g, g = (a * v + y / (v * v)) / o;
    while (g < v);
    r[p++] = Number(v / c), r[p++] = Number(v % c);
  }
  return r;
})(), ic = /* @__PURE__ */ new Uint32Array(16), lc = /* @__PURE__ */ new Uint32Array(16), Ax = /* @__PURE__ */ new Int32Array(16);
let ad = !1;
function $m(r, i, a) {
  let o = r[0] | 0, c = r[1] | 0, d = r[2] | 0, p = r[3] | 0, m = r[4] | 0, y = r[5] | 0, g = r[6] | 0, v = r[7] | 0, x = r[8] | 0, k = r[9] | 0, E = r[10] | 0, C = r[11] | 0, b = r[12] | 0, M = r[13] | 0, F = r[14] | 0, G = r[15] | 0;
  for (let q = 0; q < 80; q++) {
    const R = q & 15;
    if (q >= 16) {
      const _ = i[R + 1 & 15], V = a[R + 1 & 15], O = i[R + 14 & 15], W = a[R + 14 & 15], te = _ >>> 1 ^ V << 31 ^ _ >>> 8 ^ V << 24 ^ _ >>> 7, S = _ << 31 ^ V >>> 1 ^ _ << 24 ^ V >>> 8 ^ _ << 25 ^ V >>> 7, L = O >>> 19 ^ W << 13 ^ O << 3 ^ W >>> 29 ^ O >>> 6, T = O << 13 ^ W >>> 19 ^ O >>> 29 ^ W << 3 ^ O << 26 ^ W >>> 6, B = a[R + 9 & 15] + a[R] + (S >>> 0) + (T >>> 0);
      i[R] = i[R + 9 & 15] + i[R] + te + L + (B / 2 ** 32 | 0), a[R] = B;
    }
    const J = x >>> 14 ^ k << 18 ^ x >>> 18 ^ k << 14 ^ x << 23 ^ k >>> 9, ne = x << 18 ^ k >>> 14 ^ x << 14 ^ k >>> 18 ^ x >>> 9 ^ k << 23, $ = (G >>> 0) + P1[2 * q + 1] + a[R] + ((M ^ k & (C ^ M)) >>> 0) + (ne >>> 0), Q = F + P1[2 * q] + i[R] + (b ^ x & (E ^ b)) + J, z = o >>> 28 ^ c << 4 ^ o << 30 ^ c >>> 2 ^ o << 25 ^ c >>> 7, K = o << 4 ^ c >>> 28 ^ o >>> 2 ^ c << 30 ^ o >>> 7 ^ c << 25, Z = o & d ^ m & (o ^ d), de = c & p ^ y & (c ^ p);
    F = b, G = M, b = E, M = C, E = x, C = k;
    const ae = (v >>> 0) + $;
    x = g + Q + (ae / 2 ** 32 | 0) | 0, k = ae | 0, g = m, v = y, m = d, y = p, d = o, p = c;
    const I = $ + (K >>> 0) + (de >>> 0);
    o = Q + z + Z + (I / 2 ** 32 | 0) | 0, c = I | 0;
  }
  let H = (r[1] >>> 0) + (c >>> 0);
  r[0] += o + (H / 2 ** 32 | 0), r[1] = H, H = (r[3] >>> 0) + (p >>> 0), r[2] += d + (H / 2 ** 32 | 0), r[3] = H, H = (r[5] >>> 0) + (y >>> 0), r[4] += m + (H / 2 ** 32 | 0), r[5] = H, H = (r[7] >>> 0) + (v >>> 0), r[6] += g + (H / 2 ** 32 | 0), r[7] = H, H = (r[9] >>> 0) + (k >>> 0), r[8] += x + (H / 2 ** 32 | 0), r[9] = H, H = (r[11] >>> 0) + (C >>> 0), r[10] += E + (H / 2 ** 32 | 0), r[11] = H, H = (r[13] >>> 0) + (M >>> 0), r[12] += b + (H / 2 ** 32 | 0), r[13] = H, H = (r[15] >>> 0) + (G >>> 0), r[14] += F + (H / 2 ** 32 | 0), r[15] = H;
}
function D1(r, i, a) {
  if (a + 4 <= i)
    return r[a] << 24 | r[a + 1] << 16 | r[a + 2] << 8 | r[a + 3];
  let o = 0;
  for (let c = 0; c < 4 && a + c <= i; c++)
    o |= (a + c < i ? r[a + c] : 128) << 24 - 8 * c;
  return o;
}
function zx(r, i, a, o, c, d, p) {
  c.set(a);
  const m = i < 112 ? 128 : 256;
  for (let g = 0; g < m; g += 128) {
    for (let v = 0; v < 16; v++)
      d[v] = D1(r, i, g + v * 8), p[v] = D1(r, i, g + v * 8 + 4);
    g + 128 === m && (p[15] = i * 8), $m(c, d, p);
  }
  const y = new Uint8Array(o);
  for (let g = 0; g < o; g += 4)
    Hm(y, g, c[g >>> 2]);
  return y;
}
function Bx(r, i, a, o) {
  const c = !ad, d = c ? Ax : new Int32Array(16), p = c ? ic : new Uint32Array(16), m = c ? lc : new Uint32Array(16);
  c && (ad = !0);
  try {
    return zx(r, i, a, o, d, p, m);
  } finally {
    ji(d, p, m), c && (ad = !1);
  }
}
function Px(r, i) {
  const a = r.outputLen;
  return zm(r, 239, (o, c) => Bx(o, c, i, a));
}
class Dx extends Om {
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
      ic[o] = i.getUint32(a), lc[o] = i.getUint32(a + 4);
    $m(this.S, ic, lc);
  }
  roundClean() {
    ji(ic, lc);
  }
  destroy() {
    this.destroyed = !0, ji(this.buffer, this.S);
  }
}
class Ox extends Dx {
  constructor() {
    super(64, Um);
  }
}
const Ix = /* @__PURE__ */ Lx(
  /* @__PURE__ */ Bm(() => new _x(), /* @__PURE__ */ Dm(1)),
  Fm
), Wm = /* @__PURE__ */ Px(
  /* @__PURE__ */ Bm(() => new Ox(), /* @__PURE__ */ Dm(3)),
  Um
);
function Vm(r, i, a = () => {
}) {
  if (!Array.isArray(r))
    throw new TypeError(`"${i}" expected array, got type=${typeof r}`);
  for (let o = 0; o < r.length; o++)
    a(r[o], `${i}[${o}]`);
  return r;
}
const gt = (r, i, a) => Bt(r, i, a), Ml = Rn;
function Fx(r, i = "") {
  if (typeof r != "string") {
    const a = i && `"${i}" `;
    throw new TypeError(a + "expected string, got type=" + typeof r);
  }
  return r;
}
function yi(r, i = "object") {
  if (r === null || typeof r != "object" || Array.isArray(r) || ArrayBuffer.isView(r) || Object.prototype.toString.call(r) !== "[object Object]")
    throw new TypeError(i === "object" ? "expected valid options object" : `"${i}" expected object, got type=${typeof r}`);
  return r;
}
const O1 = (r, i) => Object.prototype.hasOwnProperty.call(r, i);
function ot(r, i) {
  const a = r;
  if (O1(a, i))
    return r[i];
  if (i in a) {
    for (let o = Object.getPrototypeOf(a); o !== null; o = Object.getPrototypeOf(o))
      if (O1(o, i)) {
        if (o === Object.prototype)
          return;
        throw new TypeError(`param "${String(i)}" is invalid: expected own property`);
      }
  }
}
function yl(r, i) {
  if (typeof r != "function")
    throw new TypeError(`"${i}" is invalid: expected function, got ${typeof r}`);
  return r;
}
const Wd = xc, Ir = (...r) => $d(...r), fc = (r) => Am(r), Ll = dc, Rl = (r) => Pm(r), hc = /* @__PURE__ */ BigInt(0), I1 = /* @__PURE__ */ BigInt(1), Ux = (r) => r ? `"${r}" ` : "";
function fn(r, i = "") {
  if (typeof r != "boolean")
    throw new TypeError(Ux(i) + "expected boolean, got type=" + typeof r);
  return r;
}
function Vd(r) {
  if (typeof r == "bigint") {
    if (!Eo(r))
      throw new RangeError("positive bigint expected, got " + r);
  } else
    Ml(r);
  return r;
}
function pc(r, i = "") {
  if (typeof r != "number") {
    const a = i && `"${i}" `;
    throw new TypeError(a + "expected number, got type=" + typeof r);
  }
  if (!Number.isSafeInteger(r)) {
    const a = i && `"${i}" `;
    throw new RangeError(a + "expected safe integer, got " + r);
  }
}
function Ia(r) {
  const i = Vd(r).toString(16);
  return i.length & 1 ? "0" + i : i;
}
function Zm(r) {
  if (typeof r != "string")
    throw new TypeError("hex string expected, got " + typeof r);
  return r === "" ? hc : BigInt("0x" + r);
}
function bi(r) {
  return Zm(xc(r));
}
function kl(r) {
  return Zm(xc(jo(Bt(r)).reverse()));
}
function Zd(r, i) {
  if (Rn(i), i === 0)
    throw new Error("zero output length is invalid");
  r = Vd(r);
  const a = i * 2, o = r.toString(16);
  if (o.length > a)
    throw new RangeError("number is too large");
  return Am(o.padStart(a, "0"));
}
function Ym(r, i) {
  return Zd(r, i).reverse();
}
function jo(r) {
  return Uint8Array.from(gt(r));
}
function Eo(r) {
  return typeof r == "bigint" && hc <= r;
}
function Gm(r, i, a) {
  return Eo(r) && Eo(i) && Eo(a) && i <= r && r < a;
}
function mc(r, i, a, o) {
  if (!Gm(i, a, o))
    throw new RangeError("expected valid " + r + ": " + a + " <= n < " + o + ", got " + i);
}
function Yd(r) {
  if (r < hc)
    throw new Error("expected non-negative bigint, got " + r);
  return r === hc ? 0 : r.toString(2).length;
}
const Gd = (r) => (Ml(r, "n"), (I1 << BigInt(r)) - I1);
function Hx(r, i, a) {
  if (Rn(r, "hashLen"), Rn(i, "qByteLen"), typeof a != "function")
    throw new TypeError("hmacFn must be a function");
  const o = (M) => new Uint8Array(M), c = Uint8Array.of(), d = Uint8Array.of(0), p = Uint8Array.of(1), m = 1e3;
  let y = o(r), g = o(r), v = 0;
  const x = () => {
    y.fill(1), g.fill(0), v = 0;
  }, k = (...M) => a(g, Ir(y, ...M)), E = (M = c) => {
    g = k(d, M), y = k(), M.length !== 0 && (g = k(p, M), y = k());
  }, C = () => {
    if (v++ >= m)
      throw new Error("drbg: tried max amount of iterations");
    let M = 0;
    const F = [];
    for (; M < i; ) {
      y = k();
      const G = y.slice();
      F.push(G), M += y.length;
    }
    return Ir(...F);
  };
  return (M, F) => {
    x(), E(M);
    let G;
    for (; (G = F(C())) === void 0; )
      E();
    return x(), G;
  };
}
function lr(r, i = {}, a = {}, o = "object") {
  yi(r, o), yi(i, "fields"), yi(a, "optFields");
  function c(p, m, y) {
    const g = o === "object" ? `param "${String(p)}"` : `"${o}.${String(p)}"`;
    let v;
    if (!y && m === "function")
      v = r[p];
    else
      try {
        v = ot(r, p);
      } catch {
        throw new TypeError(`${g} is invalid: expected own property`);
      }
    if (y && v === void 0)
      return;
    const x = typeof v;
    if (x !== m || v === null)
      throw new TypeError(`${g} is invalid: expected ${m}, got ${x}`);
  }
  const d = (p, m) => Object.entries(p).forEach(([y, g]) => c(y, g, m));
  d(i, !1), d(a, !0);
}
const qt = /* @__PURE__ */ BigInt(0), pt = /* @__PURE__ */ BigInt(1), Os = /* @__PURE__ */ BigInt(2), Km = /* @__PURE__ */ BigInt(3), Kd = /* @__PURE__ */ BigInt(4), Xm = /* @__PURE__ */ BigInt(5), qx = /* @__PURE__ */ BigInt(7), Qm = /* @__PURE__ */ BigInt(8), $x = /* @__PURE__ */ BigInt(9), Wx = /* @__PURE__ */ BigInt(15), Jm = /* @__PURE__ */ BigInt(16), Vx = /* @__PURE__ */ BigInt("0x10000000000000000");
function _t(r, i) {
  if (i <= qt)
    throw new Error("mod: expected positive modulus, got " + i);
  const a = r % i;
  return a >= qt ? a : i + a;
}
function e2(r, i, a) {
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
  if (o < qt && (o += a), i < Vx) {
    let m = pt;
    for (; i > qt; )
      i & pt && (m = m * o % a), o = o * o % a, i >>= pt;
    return m;
  }
  const c = [];
  for (; i > qt; )
    c.push(Number(i & Wx)), i >>= Kd;
  const d = new Array(16);
  d[0] = pt, d[1] = o;
  for (let m = 2; m < 16; m++)
    d[m] = d[m - 1] * o % a;
  let p = d[c[c.length - 1]];
  for (let m = c.length - 2; m >= 0; m--) {
    p = p * p % a, p = p * p % a, p = p * p % a, p = p * p % a;
    const y = c[m];
    y !== 0 && (p = p * d[y] % a);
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
function F1(r, i) {
  if (r === qt)
    throw new Error("invert: expected non-zero number");
  if (i <= pt)
    throw new Error("invert: expected modulus > 1, got " + i);
  let a = _t(r, i), o = i, c = qt, d = pt;
  for (; a !== qt; ) {
    const m = o / a, y = o - a * m, g = c - d * m;
    o = a, a = y, c = d, d = g;
  }
  if (o !== pt)
    throw new Error("invert: does not exist");
  return _t(c, i);
}
function Zx(r, i) {
  if (i <= pt)
    throw new Error("invertCt: expected prime modulus > 1, got " + i);
  const a = _t(r, i);
  if (a === qt)
    throw new Error("invertCt: expected non-zero number");
  const o = e2(a, i - Os, i);
  if (_t(a * o, i) !== pt)
    throw new Error("invertCt: does not exist");
  return o;
}
function Xd(r, i, a) {
  const o = r;
  if (!o.eql(o.sqr(i), a))
    throw new Error("Cannot find square root");
}
function Qd(r, i) {
  if ((r & pt) === qt)
    throw new Error(i + ": expected odd modulus, got " + r);
}
function t2(r, i) {
  const a = r, o = (a.ORDER + pt) / Kd, c = a.pow(i, o);
  return Xd(a, c, i), c;
}
function Yx(r, i) {
  const a = r, o = (a.ORDER - Xm) / Qm, c = a.mul(i, Os), d = a.pow(c, o), p = a.mul(i, d), m = a.mul(a.mul(p, Os), d), y = a.mul(p, a.sub(m, a.ONE));
  return Xd(a, y, i), y;
}
function Gx(r) {
  const i = vc(r), a = n2(r), o = a(i, i.neg(i.ONE)), c = a(i, o), d = a(i, i.neg(o)), p = (r + qx) / Jm;
  return ((m, y) => {
    const g = m;
    let v = g.pow(y, p), x = g.mul(v, o);
    const k = g.mul(v, c), E = g.mul(v, d), C = g.eql(g.sqr(x), y), b = g.eql(g.sqr(k), y);
    v = g.cmov(v, x, C), x = g.cmov(E, k, b);
    const M = g.eql(g.sqr(x), y), F = g.cmov(v, x, M);
    return Xd(g, F, y), F;
  });
}
function n2(r) {
  if (r < Km)
    throw new Error("sqrt is not defined for small field");
  Qd(r, "tonelliShanks");
  let i = r - pt, a = 0;
  for (; i % Os === qt; )
    i /= Os, a++;
  let o = Os;
  const c = vc(r);
  for (; yc(c, o) === 1; )
    if (o++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  if (a === 1)
    return t2;
  let d = c.pow(o, i);
  const p = (i + pt) / Os;
  return function(y, g) {
    const v = y;
    if (v.is0(g))
      return g;
    if (yc(v, g) !== 1)
      throw new Error("Cannot find square root");
    let x = a, k = v.mul(v.ONE, d), E = v.pow(g, i), C = v.pow(g, p);
    for (; !v.eql(E, v.ONE); ) {
      if (v.is0(E))
        throw new Error("Cannot find square root: probably non-prime P");
      let b = 1, M = v.sqr(E);
      for (; !v.eql(M, v.ONE); )
        if (b++, M = v.sqr(M), b === x)
          throw new Error("Cannot find square root");
      const F = pt << BigInt(x - b - 1), G = v.pow(k, F);
      x = b, k = v.sqr(G), E = v.mul(E, k), C = v.mul(C, G);
    }
    return C;
  };
}
function Kx(r) {
  return Qd(r, "Fp.sqrt"), r % Kd === Km ? t2 : r % Qm === Xm ? Yx : r % Jm === $x ? Gx(r) : n2(r);
}
const Xx = (r, i) => (_t(r, i) & pt) === pt, Qx = [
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
function jl(r) {
  if (yi(r, "field"), typeof r.ORDER != "bigint")
    throw new TypeError('param "ORDER" is invalid: expected bigint, got ' + typeof r.ORDER);
  pc(r.BYTES, "BYTES"), pc(r.BITS, "BITS");
  for (const i of Qx)
    yl(r[i], "field." + i);
  if (r.BYTES < 1 || r.BITS < 1)
    throw new Error("invalid field: expected BYTES/BITS > 0");
  if (r.ORDER <= pt)
    throw new Error("invalid field: expected ORDER > 1, got " + r.ORDER);
  return r;
}
function r2(r, i, a = !1) {
  jl(r), Vm(i, "nums"), fn(a, "passZero");
  const o = r, c = new Array(i.length).fill(a ? o.ZERO : void 0), d = i.reduce((m, y, g) => o.is0(y) ? m : (c[g] = m, o.mul(m, y)), o.ONE), p = o.inv(d);
  return i.reduceRight((m, y, g) => o.is0(y) ? m : (c[g] = o.mul(m, c[g]), o.mul(m, y)), p), c;
}
function yc(r, i) {
  jl(r);
  const a = r;
  Qd(a.ORDER, "FpLegendre");
  const o = (a.ORDER - pt) / Os, c = a.pow(i, o), d = a.eql(c, a.ONE), p = a.eql(c, a.ZERO), m = a.eql(c, a.neg(a.ONE));
  if (!d && !p && !m)
    throw new Error("invalid Legendre symbol result");
  return d ? 1 : p ? 0 : -1;
}
function Jx(r, i) {
  if (i !== void 0 && Ml(i), r <= qt)
    throw new Error("invalid n length: expected positive n, got " + r);
  if (i !== void 0 && i < 1)
    throw new Error("invalid n length: expected positive bit length, got " + i);
  const a = Yd(r);
  if (i !== void 0 && i < a)
    throw new Error(`invalid n length: expected nBitLength (${i}) >= bitLen(n) (${a})`);
  const o = i !== void 0 ? i : a, c = Math.ceil(o / 8);
  return { nBitLength: o, nByteLength: c };
}
const U1 = /* @__PURE__ */ new WeakMap();
class H1 {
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
    const c = ot(a, "BITS"), d = ot(a, "sqrt"), p = ot(a, "isLE"), m = ot(a, "allowedLengths"), y = ot(a, "modFromBytes");
    typeof c == "number" && (o = c), typeof d == "function" && Object.defineProperty(this, "sqrt", { value: d, enumerable: !0 }), typeof p == "boolean" && (this.isLE = p), m && (this._lengths = Object.freeze(m.slice())), typeof y == "boolean" && (this._mod = y);
    const { nBitLength: g, nByteLength: v } = Jx(i, o);
    if (v > 2048)
      throw new Error("invalid field: expected ORDER of <= 2048 bytes");
    this.ORDER = i, this.BITS = g, this.BYTES = v, Object.freeze(this);
  }
  create(i) {
    return _t(i, this.ORDER);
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
    return _t(-i, this.ORDER);
  }
  eql(i, a) {
    return i === a;
  }
  sqr(i) {
    return _t(i * i, this.ORDER);
  }
  add(i, a) {
    return _t(i + a, this.ORDER);
  }
  sub(i, a) {
    return _t(i - a, this.ORDER);
  }
  mul(i, a) {
    return _t(i * a, this.ORDER);
  }
  pow(i, a) {
    return e2(i, a, this.ORDER);
  }
  div(i, a) {
    return _t(i * F1(a, this.ORDER), this.ORDER);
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
    return F1(i, this.ORDER);
  }
  sqrt(i) {
    let a = U1.get(this);
    return a || U1.set(this, a = Kx(this.ORDER)), a(this, i);
  }
  toBytes(i) {
    return this.isLE ? Ym(i, this.BYTES) : Zd(i, this.BYTES);
  }
  fromBytes(i, a = !1) {
    gt(i), fn(a, "skipValidation");
    const { _lengths: o, BYTES: c, isLE: d, ORDER: p, _mod: m } = this;
    if (o) {
      if (i.length < 1 || !o.includes(i.length) || i.length > c)
        throw new Error("Field.fromBytes: expected " + o + " bytes, got " + i.length);
      const g = new Uint8Array(c);
      g.set(i, d ? 0 : g.length - i.length), i = g;
    }
    if (i.length !== c)
      throw new Error("Field.fromBytes: expected " + c + " bytes, got " + i.length);
    let y = d ? kl(i) : bi(i);
    if (m && (y = _t(y, p)), !a && !this.isValid(y))
      throw new Error("invalid field element: outside of range 0..ORDER");
    return y;
  }
  // TODO: we don't need it here, move out to separate fn
  invertBatch(i) {
    return r2(this, i, !0);
  }
  // We can't move this out because Fp6, Fp12 implement it
  // and it's unclear what to return in there.
  cmov(i, a, o) {
    return fn(o, "condition"), o ? a : i;
  }
}
function vc(r, i = {}) {
  return Object.freeze(H1.prototype), new H1(r, i);
}
function s2(r) {
  if (typeof r != "bigint")
    throw new Error("field order must be bigint");
  if (r <= pt)
    throw new Error("field order must be greater than 1");
  const i = Yd(r - pt);
  return Math.ceil(i / 8);
}
function Jd(r) {
  const i = s2(r);
  return i + Math.ceil(i / 2);
}
function o2(r, i, a = !1) {
  gt(r), fn(a, "isLE");
  const o = r.length, c = s2(i), d = Math.max(Jd(i), 16);
  if (o < d || o > 1024)
    throw new Error("expected " + d + "-1024 bytes of input, got " + o);
  const p = a ? kl(r) : bi(r), m = _t(p, i - pt) + pt;
  return a ? Ym(m, c) : Zd(m, c);
}
const ef = /* @__PURE__ */ BigInt(0), bl = /* @__PURE__ */ BigInt(1), ev = /* @__PURE__ */ BigInt(4), cd = 16, q1 = 128, tv = 5, $1 = 2 ** 31;
function Si(r) {
  const i = r;
  if (typeof i != "function")
    throw new TypeError('"Point" expected constructor, got type=' + typeof r);
  yl(i.fromAffine, "Point.fromAffine"), yl(i.fromBytes, "Point.fromBytes"), yl(i.fromHex, "Point.fromHex"), yi(i.BASE, "Point.BASE"), yi(i.ZERO, "Point.ZERO"), jl(i.Fp), jl(i.Fn);
}
function i2(r, i) {
  Si(r), a2(i, r);
  const a = r2(r.Fp, i.map((o) => o.Z));
  return i.map((o, c) => r.fromAffine(o.toAffine(a[c])));
}
function nv(r, i, a = 1) {
  if (Ml(r, "windowSize"), r < a || r > i)
    throw new RangeError("invalid window size, expected [" + a + ".." + i + "], got W=" + r);
}
function rv(r, i) {
  const a = r * (4 * i + 128);
  if (a > $1)
    throw new RangeError("invalid window size: table would need ~" + Math.ceil(a / 2 ** 20) + " MiB, max " + $1 / 2 ** 20 + " MiB");
}
function l2(r, i) {
  if (r !== void 0) {
    yl(r, "randomBytes");
    try {
      const a = r(i);
      if (!Ll(a) || a.length !== i)
        return;
    } catch {
      return;
    }
    return r;
  }
}
function a2(r, i) {
  Vm(r, "points"), r.forEach((a, o) => {
    if (!(a instanceof i))
      throw new Error("invalid point at index " + o);
  });
}
function sv(r, i, a) {
  if (!Array.isArray(r))
    throw new Error("array of scalars expected");
  r.forEach((o, c) => {
    if (!(a === void 0 ? i.isValid(o) : Eo(o) && o < a))
      throw new Error("invalid scalar at index " + c);
  });
}
const c2 = /* @__PURE__ */ new WeakMap();
function ud(r) {
  return c2.get(r) || 1;
}
function ov(r, i) {
  const a = r.double(), o = [r];
  for (let c = 1; c < i; c++)
    o.push(o[c - 1].add(a));
  return o;
}
function iv(r, i) {
  const a = 2 ** i, o = a / 2, c = BigInt(a - 1), d = [];
  for (; r > ef; ) {
    let p = 0;
    r & bl && (p = Number(r & c), p >= o && (p -= a), r -= BigInt(p)), d.push(p), r >>= bl;
  }
  return d;
}
function lv(r, i, a) {
  const o = 2 ** i, c = o / 2, d = BigInt(o - 1), p = BigInt(i), m = [];
  for (let y = 0; y < a; y++) {
    let g = Number(r & d);
    r >>= p, g > c && (g -= o, r += bl), m.push(g);
  }
  if (r !== ef)
    throw new Error("invalid wnaf");
  return m;
}
function av(r, i, a) {
  let o = 0;
  for (const d of a)
    o = Math.max(o, d.length);
  let c = r;
  for (let d = o - 1; d >= 0; d--) {
    d !== o - 1 && (c = c.double());
    for (let p = 0; p < a.length; p++) {
      const m = a[p][d];
      if (m) {
        const y = i[p][Math.abs(m) - 1 >> 1];
        c = c.add(m < 0 ? y.negate() : y);
      }
    }
  }
  return c;
}
class u2 {
  Point;
  BASE;
  ZERO;
  randomBytes;
  wnafPrecomputes = /* @__PURE__ */ new WeakMap();
  baseCanBeBlinded;
  bits;
  // Parametrized with a given Point class (not individual point)
  constructor(i, a) {
    Si(i), this.randomBytes = l2(a, cd), this.Point = i, this.BASE = i.BASE, this.ZERO = i.ZERO, this.bits = i.Fn.BITS;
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
    for (let y = 0; y < c; y++) {
      let g = m;
      for (let v = 0; v < d; v++)
        p.push(g), g = g.add(m);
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
    const { W: o, windows: c, comp: d } = i, p = 2 ** (o - 1), m = lv(a, o, c);
    let y = this.ZERO, g = this.BASE;
    for (let v = 0; v < c; v++) {
      const x = m[v], k = v * p, E = Math.abs(x) - 1;
      let C = d[k];
      for (let M = 1; M < p; M++)
        C = M === E ? d[k + M] : C;
      const b = C.negate();
      x === 0 ? g = g.add(d[k]) : y = y.add(x < 0 ? b : C);
    }
    return { p: y, f: g };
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
    if (this.assertPoint(i), !Gm(a, bl, this.Point.Fn.ORDER))
      throw new Error("invalid scalar");
  }
  // Constant-time dispatch shared by mulCT / mulCTBlinded. Un-precomputed points (W===1, e.g.
  // ECDH peer keys) skip building a throwaway cached table in favor of a small fixed-window
  // multiply. `n` must be < 2^bits.
  runCT(i, a, o, c) {
    const d = ud(i);
    return d === 1 ? this.fixedWindowCT(i, a, o) : this.wnafCachedCT(this.getWnafPrecomputes(d, i, o, c), a);
  }
  mulCT(i, a, o) {
    return this.validateMulInput(i, a), this.runCT(i, a, this.bits, o);
  }
  mulCTBlinded(i, a, o) {
    if (this.validateMulInput(i, a), this.randomBytes === void 0)
      throw new Error("randomBytes is required for scalar blinding");
    const c = this.Point.Fn.BITS + q1, d = this.randomBytes(cd);
    if (!Ll(d) || d.length !== cd)
      throw new Error("randomBytes returned invalid byte array");
    d[0] = d[0] & 63 | 128;
    const p = a + bi(d) * this.Point.Fn.ORDER;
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
    const c = tv, d = 1 << c, p = Gd(c), m = new Array(d);
    m[0] = this.ZERO;
    for (let v = 1; v < d; v++)
      m[v] = m[v - 1].add(i);
    const y = Math.ceil(o / c);
    let g = this.ZERO;
    for (let v = y - 1; v >= 0; v--) {
      if (v !== y - 1)
        for (let E = 0; E < c; E++)
          g = g.double();
      const x = Number(a >> BigInt(v * c) & p);
      let k = m[0];
      for (let E = 1; E < d; E++)
        k = E === x ? m[E] : k;
      g = g.add(k);
    }
    return { p: g, f: g };
  }
  shouldBlind(i, a) {
    return this.randomBytes === void 0 ? !1 : a === bl ? !0 : i !== this.BASE ? !1 : (this.baseCanBeBlinded === void 0 && (this.baseCanBeBlinded = this.mulUnsafe(this.BASE, this.Point.Fn.ORDER).is0()), this.baseCanBeBlinded);
  }
  mulSecret(i, a, o, c) {
    return this.shouldBlind(i, o) ? this.mulCTBlinded(i, a, c) : this.mulCT(i, a, c);
  }
  mulUnsafe(i, a, o) {
    if (this.assertPoint(i), !Eo(a))
      throw new Error("invalid scalar");
    const c = ud(i);
    if (c === 1 || a >= this.Point.Fn.ORDER)
      return Ld(this.Point, [i], [a], !0);
    const d = this.getWnafPrecomputes(c, i, this.bits, o);
    return this.wnafCachedCT(d, a).p;
  }
  // Remembers the window size used for precomputed wNAF multiplication of the given point
  // and drops any previously built tables. Usually only the base point is precomputed.
  // W=1 resets the point to the un-precomputed (table-less) paths.
  // W is additionally capped so tables stay under ~2 GiB ({@link TABLE_BYTES_MAX}).
  setWindowSize(i, a) {
    this.assertPoint(i), nv(a, this.bits);
    const o = Math.ceil((this.bits + q1) / a) + 1;
    rv(o * 2 ** (a - 1), this.Point.Fp.BYTES), c2.set(i, a), this.wnafPrecomputes.delete(i);
  }
  // True when a window size is set: tables themselves are built lazily on first multiply.
  hasWindowSize(i) {
    return ud(i) !== 1;
  }
}
function Ld(r, i, a, o = !1) {
  if (Si(r), a2(i, r), fn(o, "allowOversized"), sv(a, r.Fn, o ? r.Fn.ORDER ** ev : void 0), i.length !== a.length)
    throw new Error("arrays of points and scalars must have equal length");
  const c = i.map((p) => ov(p, 4)), d = a.map((p) => iv(p, 4));
  return av(r.ZERO, c, d);
}
function W1(r, i, a) {
  if (i) {
    if (i.ORDER !== r)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    return jl(i), i;
  } else
    return vc(r, { isLE: a });
}
function d2(r, i, a = {}, o) {
  if (r !== "weierstrass" && r !== "edwards")
    throw new Error('expected curve type "weierstrass" or "edwards"');
  if (o === void 0 && (o = r === "edwards"), !i || typeof i != "object")
    throw new Error(`expected valid ${r} CURVE object`);
  lr(a);
  const c = r === "weierstrass" ? "b" : "d", d = {};
  for (const y of ["p", "n", "h", "Gx", "Gy", "a", c]) {
    const g = ot(i, y);
    g !== void 0 && (d[y] = g);
  }
  for (const y of ["p", "n", "h"]) {
    const g = d[y];
    if (!(Eo(g) && g !== ef))
      throw new Error(`CURVE.${y} must be positive bigint`);
  }
  const p = W1(d.p, ot(a, "Fp"), o), m = W1(d.n, ot(a, "Fn"), o);
  for (const y of ["Gx", "Gy", "a", c])
    if (!p.isValid(d[y]))
      throw new Error(`CURVE.${y} must be valid field element of CURVE.Fp`);
  return i = Object.freeze({ ...i, ...d }), { CURVE: i, Fp: p, Fn: m };
}
function f2(r, i) {
  return function(o) {
    const c = r(o);
    return { secretKey: c, publicKey: i(c) };
  };
}
const Fa = /* @__PURE__ */ BigInt(0), ul = /* @__PURE__ */ BigInt(1), Ua = /* @__PURE__ */ BigInt(2), cv = /* @__PURE__ */ BigInt(4), V1 = /* @__PURE__ */ BigInt(8);
function uv(r, i, a, o) {
  const c = r.sqr(a), d = r.sqr(o), p = r.add(r.mul(i.a, c), d), m = r.add(r.ONE, r.mul(i.d, r.mul(c, d)));
  return r.eql(p, m);
}
function dv(r, i = {}) {
  lr(i, {}, { FpFnLE: "boolean" }, "extraOpts");
  const a = i, o = d2("edwards", r, a, ot(a, "FpFnLE")), { Fp: c, Fn: d } = o;
  let p = o.CURVE;
  const { h: m } = p;
  if (yc(c, p.a) !== 1)
    throw new Error("edwards: CURVE.a must be a square in Fp for complete addition formulas");
  if (yc(c, p.d) !== -1)
    throw new Error("edwards: CURVE.d must be a non-square in Fp for complete addition formulas");
  lr(a, {}, { uvRatio: "function", randomBytes: "function" });
  const y = ot(a, "randomBytes") ?? Rl, g = ot(a, "uvRatio"), v = Ua << BigInt(c.BYTES * 8) - ul;
  if (!c.isLE)
    throw new RangeError("edwards: Fp must be little-endian");
  if (c.ORDER >= v >> ul)
    throw new RangeError("edwards: Fp needs a spare top bit for the sign of x, use wider Fp");
  function x(H) {
    if (!c.isOdd)
      throw new Error("Field does not have .isOdd()");
    return c.isOdd(H);
  }
  const k = g === void 0 ? (H, q) => {
    try {
      return { isValid: !0, value: c.sqrt(c.div(H, q)) };
    } catch {
      return { isValid: !1, value: Fa };
    }
  } : g;
  if (!uv(c, p, p.Gx, p.Gy))
    throw new Error("bad curve params: generator point");
  const E = c.eql(p.a, c.neg(c.ONE)) ? (H) => c.neg(H) : c.eql(p.a, c.ONE) ? (H) => H : (H) => c.mul(p.a, H);
  function C(H, q, R = !1) {
    const J = R ? ul : Fa;
    return mc("coordinate " + H, q, J, c.ORDER), q;
  }
  function b(H) {
    if (!(H instanceof M))
      throw new Error("EdwardsPoint expected");
  }
  class M {
    static BASE = new M(p.Gx, p.Gy, c.ONE, c.mul(p.Gx, p.Gy));
    static ZERO = new M(c.ZERO, c.ONE, c.ONE, c.ZERO);
    static Fp = c;
    static Fn = d;
    X;
    Y;
    Z;
    T;
    constructor(q, R, J, ne) {
      this.X = C("x", q), this.Y = C("y", R), this.Z = C("z", J, !0), this.T = C("t", ne), Object.freeze(this);
    }
    static CURVE() {
      return p;
    }
    /**
     * Create one extended Edwards point from affine coordinates.
     * Does NOT validate that the point is on-curve or torsion-free.
     * Use `.assertValidity()` on adversarial inputs.
     */
    static fromAffine(q) {
      if (q instanceof M)
        throw new Error("extended point not allowed");
      const { x: R, y: J } = q || {};
      return C("x", R), C("y", J), new M(R, J, c.ONE, c.mul(R, J));
    }
    // Uses algo from RFC8032 5.1.3.
    static fromBytes(q, R = !1) {
      const J = c.BYTES, { a: ne, d: $ } = p;
      q = jo(gt(q, J, "point")), fn(R, "zip215");
      const Q = jo(q), z = q[J - 1];
      Q[J - 1] = z & -129;
      const K = kl(Q), Z = R ? v : c.ORDER;
      mc("point.y", K, Fa, Z);
      const de = c.sqr(K), ae = c.sub(de, c.ONE), I = c.sub(c.mulN($, de), ne);
      let { isValid: _, value: V } = k(ae, I);
      if (!_)
        throw new RangeError("bad point: invalid y coordinate");
      const O = x(V), W = (z & 128) !== 0;
      if (!R && c.is0(V) && W)
        throw new RangeError("bad point: x=0 and x_0=1");
      return W !== O && (V = c.neg(V)), M.fromAffine({ x: V, y: R ? c.create(K) : K });
    }
    static fromHex(q, R = !1) {
      return M.fromBytes(fc(q), R);
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    precompute(q = 6, R = !0) {
      return fn(R, "isLazy"), G.setWindowSize(this, q), R || this.multiply(Ua), this;
    }
    // Useful in fromAffine() - not for fromBytes(), which always created valid points.
    assertValidity() {
      const q = this, { a: R, d: J } = p;
      if (q.is0())
        throw new RangeError("bad point: ZERO");
      const { X: ne, Y: $, Z: Q, T: z } = q, K = c.sqr(ne), Z = c.sqr($), de = c.sqr(Q), ae = c.sqr(de), I = c.mul(K, R), _ = c.mul(c.add(I, Z), de), V = c.add(ae, c.mul(J, c.mul(K, Z)));
      if (!c.eql(_, V))
        throw new RangeError("bad point: equation left != right (1)");
      const O = c.mul(ne, $), W = c.mul(Q, z);
      if (!c.eql(O, W))
        throw new RangeError("bad point: equation left != right (2)");
    }
    // Compare one point to another.
    equals(q) {
      b(q);
      const { X: R, Y: J, Z: ne } = this, { X: $, Y: Q, Z: z } = q, K = c.mul(R, z), Z = c.mul($, ne), de = c.mul(J, z), ae = c.mul(Q, ne);
      return c.eql(K, Z) && c.eql(de, ae);
    }
    is0() {
      return this.equals(M.ZERO);
    }
    negate() {
      return new M(c.neg(this.X), this.Y, this.Z, c.neg(this.T));
    }
    // Fast algo for doubling Extended Point.
    // https://hyperelliptic.org/EFD/g1p/auto-twisted-extended.html#doubling-dbl-2008-hwcd
    // Cost: 4M + 4S + 1*a + 6add + 1*2.
    double() {
      const { X: q, Y: R, Z: J } = this, ne = c.sqr(q), $ = c.sqr(R), Q = c.mul(c.sqr(J), Ua), z = E(ne), K = c.addN(q, R), Z = c.sub(c.subN(c.sqr(K), ne), $), de = c.addN(z, $), ae = c.subN(de, Q), I = c.subN(z, $), _ = c.mul(Z, ae), V = c.mul(de, I), O = c.mul(Z, I), W = c.mul(ae, de);
      return new M(_, V, W, O);
    }
    // Fast algo for adding 2 Extended Points.
    // https://hyperelliptic.org/EFD/g1p/auto-twisted-extended.html#addition-add-2008-hwcd
    // Cost: 9M + 1*a + 1*d + 7add.
    add(q) {
      b(q);
      const { d: R } = p, { X: J, Y: ne, Z: $, T: Q } = this, { X: z, Y: K, Z, T: de } = q, ae = c.mul(J, z), I = c.mul(ne, K), _ = c.mul(c.mulN(Q, R), de), V = c.mul($, Z), O = c.sub(c.subN(c.mulN(c.addN(J, ne), c.addN(z, K)), ae), I), W = c.subN(V, _), te = c.addN(V, _), S = c.sub(I, E(ae)), L = c.mul(O, W), T = c.mul(te, S), B = c.mul(O, S), Y = c.mul(W, te);
      return new M(L, T, Y, B);
    }
    subtract(q) {
      return b(q), this.add(q.negate());
    }
    // Constant-time multiplication.
    multiply(q) {
      if (!d.isValidNot0(q))
        throw new RangeError("invalid scalar: expected 1 <= sc < curve.n");
      const { p: R, f: J } = G.mulSecret(this, q, m, F);
      return F([R, J])[0];
    }
    // Non-constant-time multiplication. Uses double-and-add algorithm.
    // It's faster, but should only be used when you don't care about
    // an exposed private key e.g. sig verification.
    // Keeps the same subgroup-scalar contract: 0 is allowed for public-scalar callers, but
    // n and larger values are rejected instead of being reduced mod n to the identity point.
    multiplyUnsafe(q) {
      if (!d.isValid(q))
        throw new RangeError("invalid scalar: expected 0 <= sc < curve.n");
      return q === Fa ? M.ZERO : this.is0() || q === ul ? this : G.mulUnsafe(this, q, F);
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
    toAffine(q) {
      const R = this;
      let J = q;
      if (J != null && typeof J != "bigint")
        throw new TypeError('"invertedZ" expected bigint, got type=' + typeof J);
      const { X: ne, Y: $, Z: Q } = R, z = R.is0();
      J == null && (J = z ? c.create(V1) : c.inv(Q));
      const K = c.mul(ne, J), Z = c.mul($, J), de = c.mul(Q, J);
      if (z)
        return { x: c.ZERO, y: c.ONE };
      if (!c.eql(de, c.ONE))
        throw new Error("invZ was invalid");
      return { x: K, y: Z };
    }
    clearCofactor() {
      return m === ul ? this : m === Ua ? this.double() : m === cv ? this.double().double() : m === V1 ? this.double().double().double() : this.multiplyUnsafe(m);
    }
    toBytes() {
      const { x: q, y: R } = this.toAffine(), J = c.toBytes(R);
      return J[J.length - 1] |= x(q) ? 128 : 0, J;
    }
    toHex() {
      return Wd(this.toBytes());
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  const F = (H) => i2(M, H), G = new u2(M, y);
  return G.bits >= 6 && M.BASE.precompute(6), Object.freeze(M.prototype), Object.freeze(M), M;
}
function fv(r, i, a = {}) {
  if (Si(r), typeof i != "function")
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
  const d = ot(c, "prehash"), { BASE: p, Fp: m, Fn: y } = r;
  if (!y.isLE)
    throw new RangeError("eddsa: Fn must be little-endian");
  const g = o.outputLen, v = 2 * m.BYTES;
  if (g !== void 0 && (pc(g, "hash.outputLen"), g !== v))
    throw new Error(`hash.outputLen must be ${v}, got ${g}`);
  const x = ot(c, "randomBytes") ?? Rl, k = ot(c, "toMontgomery"), E = ot(c, "toMontgomerySecret"), C = ot(c, "adjustScalarBytes"), b = C === void 0 ? (_) => _ : C, M = ot(c, "domain"), F = M === void 0 ? (_, V, O) => {
    if (fn(O, "phflag"), V.length || O)
      throw new Error("Contexts/pre-hash are not supported");
    return _;
  } : M;
  function G(_) {
    return y.create(kl(_));
  }
  function H(_) {
    const V = K.secretKey;
    gt(_, K.secretKey, "secretKey");
    const O = gt(o(_), 2 * V, "hashedSecretKey"), W = b(O.slice(0, V)), te = O.slice(V, 2 * V), S = G(W);
    return { head: W, prefix: te, scalar: S };
  }
  function q(_) {
    const { head: V, prefix: O, scalar: W } = H(_), te = p.multiply(W), S = te.toBytes();
    return { head: V, prefix: O, scalar: W, point: te, pointBytes: S };
  }
  function R(_) {
    return q(_).pointBytes;
  }
  function J(_ = Uint8Array.of(), ...V) {
    const O = Ir(...V);
    return G(o(F(O, gt(_, void 0, "context"), !!d)));
  }
  function ne(_, V, O = {}) {
    lr(O, {}, {}, "options"), _ = jo(gt(_, void 0, "message"));
    let W = ot(O, "context");
    W !== void 0 && (W = jo(gt(W, void 0, "context"))), d && (_ = d(_));
    const { prefix: te, scalar: S, pointBytes: L } = q(V), T = J(W, te, _), B = p.multiply(T).toBytes(), Y = J(W, B, L, _), re = y.create(T + Y * S);
    if (!y.isValid(re))
      throw new Error("sign failed: invalid s");
    const se = Ir(B, y.toBytes(re));
    return gt(se, K.signature, "result");
  }
  const $ = {
    zip215: ot(c, "zip215")
  };
  function Q(_, V, O, W = $) {
    lr(W);
    const te = ot(W, "context"), S = ot(W, "zip215"), L = S === void 0 ? !!$.zip215 : S, T = K.signature;
    _ = jo(gt(_, T, "signature")), V = gt(V, void 0, "message"), O = jo(gt(O, K.publicKey, "publicKey")), L !== void 0 && fn(L, "zip215"), F(Uint8Array.of(), te === void 0 ? Uint8Array.of() : gt(te, void 0, "context"), !!d), d && (V = d(V));
    const B = T / 2, Y = _.subarray(0, B), re = kl(_.subarray(B, T));
    let se, ue, ce;
    try {
      se = r.fromBytes(O, L), ue = r.fromBytes(Y, L), ce = p.multiplyUnsafe(re);
    } catch {
      return !1;
    }
    if (!L && se.isSmallOrder())
      return !1;
    const ye = J(te, Y, O, V);
    return ue.add(se.multiplyUnsafe(ye)).subtract(ce).clearCofactor().is0();
  }
  const z = m.BYTES, K = {
    secretKey: z,
    publicKey: z,
    signature: 2 * z,
    seed: z
  };
  function Z(_) {
    return _ = _ === void 0 ? x(K.seed) : _, gt(_, K.seed, "seed");
  }
  function de(_) {
    return Ll(_) && _.length === K.secretKey;
  }
  function ae(_, V) {
    V !== void 0 && fn(V, "zip215");
    try {
      return !!r.fromBytes(_, V === void 0 ? $.zip215 : V);
    } catch {
      return !1;
    }
  }
  const I = {
    getExtendedPublicKey: q,
    randomSecretKey: Z,
    isValidSecretKey: de,
    isValidPublicKey: ae,
    /** Converts an Edwards public key to a companion Montgomery public key. */
    toMontgomery(_) {
      if (k === void 0)
        throw new Error("Montgomery conversion is not supported for this curve");
      return k(r.fromBytes(_));
    },
    toMontgomerySecret(_) {
      if (E === void 0)
        throw new Error("Montgomery conversion is not supported for this curve");
      return E(_);
    }
  };
  return Object.freeze(K), Object.freeze(I), Object.freeze({
    keygen: f2(Z, R),
    getPublicKey: R,
    sign: ne,
    verify: Q,
    utils: I,
    Point: r,
    lengths: K
  });
}
const Rd = /* @__PURE__ */ BigInt(1), Z1 = /* @__PURE__ */ BigInt(2), hv = /* @__PURE__ */ BigInt(5), pv = /* @__PURE__ */ BigInt(8), tf = /* @__PURE__ */ BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffed"), mv = {
  p: tf,
  n: BigInt("0x1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3ed"),
  h: pv,
  a: BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffec"),
  d: BigInt("0x52036cee2b6ffe738cc740797779e89800700a4d4141d8ab75eb4dca135978a3"),
  Gx: BigInt("0x216936d3cd6e53fec0a4e231fdd6dc5c692cc7609525a7b2c9562d608f25d51a"),
  Gy: BigInt("0x6666666666666666666666666666666666666666666666666666666666666658")
};
function yv(r) {
  const i = BigInt(10), a = BigInt(20), o = BigInt(40), c = BigInt(80), d = tf, m = r * r % d * r % d, y = Lt(m, Z1, d) * m % d, g = Lt(y, Rd, d) * r % d, v = Lt(g, hv, d) * g % d, x = Lt(v, i, d) * v % d, k = Lt(x, a, d) * x % d, E = Lt(k, o, d) * k % d, C = Lt(E, c, d) * E % d, b = Lt(C, c, d) * E % d, M = Lt(b, i, d) * v % d;
  return { pow_p_5_8: Lt(M, Z1, d) * r % d, b2: m };
}
function h2(r) {
  return r[0] &= 248, r[31] &= 127, r[31] |= 64, r;
}
const Y1 = /* @__PURE__ */ BigInt("19681161376707505956807079304988542015446066515923890162744021073123829784752");
function gv(r, i) {
  const a = tf, o = _t(i * i * i, a), c = _t(o * o * i, a), d = yv(r * c).pow_p_5_8;
  let p = _t(r * o * d, a);
  const m = _t(i * p * p, a), y = p, g = _t(p * Y1, a), v = m === r, x = m === _t(-r, a), k = m === _t(-r * Y1, a);
  return v && (p = y), (x || k) && (p = g), Xx(p, a) && (p = _t(-p, a)), { isValid: v || x, value: p };
}
const nf = /* @__PURE__ */ dv(mv, { uvRatio: gv }), G1 = nf.Fp;
function xv(r) {
  const { y: i } = r;
  return G1.toBytes(G1.div(Rd + i, Rd - i));
}
function vv(r) {
  const i = nf.Fp.BYTES;
  return Bt(r, i), h2(Wm(r.subarray(0, i))).slice(0, i);
}
function wv(r) {
  return fv(nf, Wm, Object.assign({ adjustScalarBytes: h2, toMontgomery: xv, toMontgomerySecret: vv, zip215: !0 }, r));
}
const kv = /* @__PURE__ */ wv({});
class K1 {
  oHash;
  iHash;
  blockLen;
  outputLen;
  canXOF = !1;
  finished = !1;
  destroyed = !1;
  constructor(i, a) {
    if (qd(i), Bt(a, void 0, "key"), this.iHash = i.create(), typeof this.iHash.update != "function")
      throw new Error("expected Hash instance");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const o = this.blockLen, c = new Uint8Array(o);
    let d, p;
    try {
      if (a.length > o) {
        const m = i.create();
        try {
          d = new Uint8Array(Hd(m.outputLen)), m.update(a).digestInto(d);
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
      ji(c), d && ji(d);
    }
  }
  update(i) {
    return ml(this), this.iHash.update(i), this;
  }
  digestInto(i) {
    ml(this), Rm(i, this), this.finished = !0;
    const a = i.subarray(0, this.outputLen);
    this.iHash.digestInto(a), this.oHash.update(a), this.oHash.digestInto(a), this.destroy();
  }
  digest() {
    return ml(this), Ex(this);
  }
  _cloneInto(i) {
    const a = i;
    i ||= Object.create(Object.getPrototypeOf(this), {});
    const { oHash: o, iHash: c, finished: d, destroyed: p, blockLen: m, outputLen: y, canXOF: g } = this;
    return i = i, i.finished = d, i.destroyed = p, i.blockLen = m, i.outputLen = y, i.canXOF = g, i.oHash = o._cloneInto(a?.oHash), i.iHash = c._cloneInto(a?.iHash), i;
  }
  clone() {
    return this._cloneInto();
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
}
const jv = /* @__PURE__ */ (() => {
  const r = ((i, a, o) => Sx(new K1(i, a), o));
  return r.create = (i, a) => new K1(i, a), r;
})();
const bv = /* @__PURE__ */ BigInt(0);
class Sv extends Error {
  constructor(i = "") {
    super(i);
  }
}
const es = {
  // asn.1 DER encoding utils
  Err: Sv,
  // Basic building block is TLV (Tag-Length-Value)
  _tlv: {
    encode: (r, i) => {
      const { Err: a } = es;
      if (pc(r, "tag"), r < 0 || r > 255)
        throw new a("tlv.encode: wrong tag");
      if (Fx(i, "data"), i.length & 1)
        throw new a("tlv.encode: unpadded data");
      const o = i.length / 2, c = Ia(o);
      if (c.length / 2 & 128)
        throw new a("tlv.encode: long form length too big");
      const d = o > 127 ? Ia(c.length / 2 | 128) : "";
      return Ia(r) + d + c + i;
    },
    // v - value, l - left bytes (unparsed)
    decode(r, i) {
      const { Err: a } = es;
      i = gt(i, void 0, "DER data");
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
        const y = c & 127;
        if (!y)
          throw new a("tlv.decode(long): indefinite length not supported");
        if (y > 4)
          throw new a("tlv.decode(long): byte length is too big");
        const g = i.subarray(o, o + y);
        if (g.length !== y)
          throw new a("tlv.decode: length bytes not complete");
        if (g[0] === 0)
          throw new a("tlv.decode(long): zero leftmost byte");
        for (const v of g)
          p = p << 8 | v;
        if (o += y, p < 128)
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
      if (Vd(r), r < bv)
        throw new i("integer: negative integers are not allowed");
      let a = Ia(r);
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
      return bi(r);
    }
  },
  toSig(r, i) {
    const { Err: a, _int: o, _tlv: c } = es;
    if (i !== void 0 && (Ml(i, "maxScalarBytes"), i < 1))
      throw new a("invalid signature: maxScalarBytes must be positive");
    const d = gt(r, void 0, "signature"), { v: p, l: m } = c.decode(48, d);
    if (m.length)
      throw new a("invalid signature: left bytes after parsing");
    const { v: y, l: g } = c.decode(2, p), { v, l: x } = c.decode(2, g);
    if (x.length)
      throw new a("invalid signature: left bytes after parsing");
    if (i !== void 0 && (y.length > i || v.length > i))
      throw new a("invalid signature: integer too large");
    return { r: o.decode(y), s: o.decode(v) };
  },
  hexFromSig(r) {
    const { _tlv: i, _int: a } = es;
    lr(r, { r: "bigint", s: "bigint" }, {}, "sig");
    const o = i.encode(2, a.encode(r.r)), c = i.encode(2, a.encode(r.s)), d = o + c;
    return i.encode(48, d);
  }
}, dd = (Object.freeze(es._tlv), Object.freeze(es._int), Object.freeze(es));
const X1 = (r, i) => (r + (r >= 0 ? i : -i) / p2) / i;
function Ev(r, i, a) {
  mc("scalar", r, ts, a);
  const [[o, c], [d, p]] = i, m = X1(p * r, a), y = X1(-c * r, a);
  let g = r - m * o - y * d, v = -m * c - y * p;
  const x = g < ts, k = v < ts;
  x && (g = -g), k && (v = -v);
  const E = Gd(Math.ceil(Yd(a) / 2)) + bo;
  if (g < ts || g >= E || v < ts || v >= E)
    throw new Error("splitScalar (endomorphism): failed for k");
  return { k1neg: x, k1: g, k2neg: k, k2: v };
}
function _d(r) {
  if (typeof r != "string")
    throw new TypeError("Signature format must be a string, got type=" + typeof r);
  if (!["compact", "recovered", "der"].includes(r))
    throw new RangeError('Signature format must be "compact", "recovered", or "der"');
  return r;
}
function fd(r, i) {
  lr(r);
  const a = {};
  for (let o of Object.keys(i)) {
    const c = ot(r, o);
    a[o] = c === void 0 ? i[o] : c;
  }
  return fn(a.lowS, "lowS"), fn(a.prehash, "prehash"), a.format !== void 0 && _d(a.format), a;
}
const ts = /* @__PURE__ */ BigInt(0), bo = /* @__PURE__ */ BigInt(1), p2 = /* @__PURE__ */ BigInt(2), Ha = /* @__PURE__ */ BigInt(3), Cv = /* @__PURE__ */ BigInt(4);
function Nv(r, i = {}) {
  const a = d2("weierstrass", r, i), o = a.Fp, c = a.Fn;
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
  const y = ot(i, "endo"), g = ot(i, "allowInfinityPoint"), v = ot(i, "clearCofactor"), x = ot(i, "isTorsionFree"), k = ot(i, "fromBytes"), E = ot(i, "toBytes"), C = ot(i, "randomBytes") ?? Rl;
  let b;
  if (y) {
    const L = ot(y, "beta"), T = ot(y, "basises");
    if (!o.is0(d.a) || typeof L != "bigint" || !Array.isArray(T))
      throw new Error('invalid endo: expected "beta": bigint and "basises": array');
    b = { beta: L, basises: T.map((B) => [...B]) };
  }
  const M = y2(o, c);
  function F() {
    if (!o.isOdd)
      throw new Error("compression is not supported: Field does not have .isOdd()");
  }
  function G(L, T, B) {
    if (T.is0()) {
      if (!g)
        throw new RangeError("bad point: ZERO");
      return Uint8Array.of(0);
    }
    const { x: Y, y: re } = T.toAffine(), se = o.toBytes(Y);
    if (fn(B, "isCompressed"), B) {
      F();
      const ue = !o.isOdd(re);
      return Ir(m2(ue), se);
    } else
      return Ir(Uint8Array.of(4), se, o.toBytes(re));
  }
  function H(L) {
    gt(L, void 0, "Point");
    const { publicKey: T, publicKeyUncompressed: B } = M, Y = L.length, re = L[0], se = L.subarray(1);
    if (g && Y === 1 && re === 0)
      return { x: o.ZERO, y: o.ZERO };
    if (Y === T && (re === 2 || re === 3)) {
      const ue = o.fromBytes(se);
      if (!o.isValid(ue))
        throw new RangeError("bad point: is not on curve, wrong x");
      const ce = z(ue);
      let ye;
      try {
        ye = o.sqrt(ce);
      } catch (xe) {
        const Fe = xe instanceof Error ? ": " + xe.message : "";
        throw new RangeError("bad point: is not on curve, sqrt error" + Fe);
      }
      if (o.is0(ye))
        throw new RangeError("bad point: y=0");
      F();
      const Ie = o.isOdd(ye);
      return (re & 1) === 1 !== Ie && (ye = o.neg(ye)), { x: ue, y: ye };
    } else if (Y === B && re === 4) {
      const ue = o.BYTES, ce = o.fromBytes(se.subarray(0, ue)), ye = o.fromBytes(se.subarray(ue, ue * 2));
      if (!K(ce, ye))
        throw new RangeError("bad point: is not on curve");
      if (o.is0(ye))
        throw new RangeError("bad point: y=0");
      return { x: ce, y: ye };
    } else
      throw new RangeError(`bad point: got length ${Y}, expected compressed=${T} or uncompressed=${B}`);
  }
  const q = E === void 0 ? G : E, R = k === void 0 ? H : k, J = o.mul(d.b, Ha), ne = o.is0(d.a) ? (L) => o.ZERO : (L) => o.mul(d.a, L), $ = o.eql(d.a, o.neg(o.mul(o.ONE, Ha))), Q = d.b;
  function z(L) {
    const T = o.sqr(L), B = o.mul(T, L);
    return o.add(o.add(B, o.mul(L, d.a)), d.b);
  }
  function K(L, T) {
    const B = o.sqr(T), Y = z(L);
    return o.eql(B, Y);
  }
  if (!K(d.Gx, d.Gy))
    throw new Error("bad curve params: generator point");
  const Z = o.mul(o.pow(d.a, Ha), Cv), de = o.mul(o.sqr(d.b), BigInt(27));
  if (o.is0(o.add(Z, de)))
    throw new Error("bad curve params: a or b");
  function ae(L, T, B = !1) {
    if (!o.isValid(T) || B && o.is0(T))
      throw new RangeError(`bad point coordinate ${L}`);
    return typeof T == "object" && T !== null ? o.create(T) : T;
  }
  function I(L) {
    if (!(L instanceof W))
      throw new Error("Weierstrass Point expected");
  }
  function _(L) {
    if (!b || !b.basises)
      throw new Error("no endo");
    return Ev(L, b.basises, c.ORDER);
  }
  function V(L, T, B, Y) {
    if (!c.isValid(Y))
      throw new RangeError("invalid scalar: out of range");
    if (b) {
      const { k1neg: re, k1: se, k2neg: ue, k2: ce } = _(Y), ye = new W(o.mul(B.X, b.beta), B.Y, B.Z);
      L.push(re ? B.negate() : B, ue ? ye.negate() : ye), T.push(se, ce);
    } else
      L.push(B), T.push(Y);
  }
  const O = /* @__PURE__ */ new WeakSet();
  class W {
    static BASE = new W(d.Gx, d.Gy, o.ONE);
    static ZERO = new W(o.ZERO, o.ONE, o.ZERO);
    static Fp = o;
    static Fn = c;
    X;
    Y;
    Z;
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    constructor(T, B, Y) {
      this.X = ae("x", T), this.Y = ae("y", B, !0), this.Z = ae("z", Y), Object.freeze(this);
    }
    static CURVE() {
      return d;
    }
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    static fromAffine(T) {
      const { x: B, y: Y } = T || {};
      if (!T || !o.isValid(B) || !o.isValid(Y))
        throw new Error("invalid affine point");
      if (T instanceof W)
        throw new Error("projective point not allowed");
      return o.is0(B) && o.is0(Y) ? W.ZERO : new W(B, Y, o.ONE);
    }
    static fromBytes(T) {
      const B = W.fromAffine(R(gt(T, void 0, "point")));
      return B.assertValidity(), B;
    }
    static fromHex(T) {
      return W.fromBytes(fc(T));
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
    precompute(T = 6, B = !0) {
      return fn(B, "isLazy"), S.setWindowSize(this, T), B || this.multiply(Ha), this;
    }
    // TODO: return `this`
    /** A point on curve is valid if it conforms to equation. */
    assertValidity() {
      const T = this;
      if (T.is0()) {
        if (g && o.is0(T.X) && o.is0(T.Z))
          return;
        throw new RangeError("bad point: ZERO");
      }
      if (O.has(T))
        return;
      const { X: B, Y, Z: re } = T, se = o.sqr(re), ue = o.mul(o.sqr(Y), re), ce = o.mul(o.sqr(B), B), ye = o.add(o.add(ce, ne(o.mul(B, se))), o.mul(d.b, o.mul(se, re)));
      if (!o.eql(ue, ye))
        throw new RangeError("bad point: equation left != right");
      if (!T.isTorsionFree())
        throw new RangeError("bad point: not in prime-order subgroup");
      O.add(T);
    }
    hasEvenY() {
      const { y: T } = this.toAffine();
      if (!o.isOdd)
        throw new Error("Field doesn't support isOdd");
      return !o.isOdd(T);
    }
    /** Compare one point to another. */
    equals(T) {
      I(T);
      const { X: B, Y, Z: re } = this, { X: se, Y: ue, Z: ce } = T, ye = o.eql(o.mul(B, ce), o.mul(se, re)), Ie = o.eql(o.mul(Y, ce), o.mul(ue, re));
      return ye && Ie;
    }
    /** Flips point to one corresponding to (x, -y) in Affine coordinates. */
    negate() {
      return new W(this.X, o.neg(this.Y), this.Z);
    }
    // Renes-Costello-Batina exception-free doubling formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 3
    // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
    double() {
      const { X: T, Y: B, Z: Y } = this;
      if ($) {
        let xe = o.sqr(T), Fe = o.sqr(B), je = o.sqr(Y), Ee = o.mul(T, B);
        Ee = o.addN(Ee, Ee);
        let Ce = o.mul(T, Y);
        Ce = o.addN(Ce, Ce);
        let Ne = o.mul(Q, je);
        Ne = o.subN(Ne, Ce);
        let ze = o.addN(Ne, Ne);
        return Ne = o.addN(ze, Ne), ze = o.subN(Fe, Ne), Ne = o.addN(Fe, Ne), Ne = o.mul(ze, Ne), ze = o.mul(ze, Ee), Ee = o.addN(je, je), je = o.addN(je, Ee), Ce = o.mul(Q, Ce), Ce = o.subN(Ce, je), Ce = o.subN(Ce, xe), Ee = o.addN(Ce, Ce), Ce = o.addN(Ce, Ee), Ee = o.addN(xe, xe), xe = o.addN(Ee, xe), xe = o.subN(xe, je), xe = o.mul(xe, Ce), Ne = o.add(Ne, xe), xe = o.mul(B, Y), xe = o.addN(xe, xe), Ce = o.mul(xe, Ce), ze = o.sub(ze, Ce), Ce = o.mul(xe, Fe), Ce = o.add(Ce, Ce), Ce = o.add(Ce, Ce), new W(ze, Ne, Ce);
      }
      let re = o.ZERO, se = o.ZERO, ue = o.ZERO, ce = o.mul(T, T), ye = o.mul(B, B), Ie = o.mul(Y, Y), _e = o.mul(T, B);
      return _e = o.add(_e, _e), ue = o.mul(T, Y), ue = o.add(ue, ue), re = ne(ue), se = o.mul(J, Ie), se = o.add(re, se), re = o.sub(ye, se), se = o.add(ye, se), se = o.mul(re, se), re = o.mul(_e, re), ue = o.mul(J, ue), Ie = ne(Ie), _e = o.sub(ce, Ie), _e = ne(_e), _e = o.add(_e, ue), ue = o.add(ce, ce), ce = o.add(ue, ce), ce = o.add(ce, Ie), ce = o.mul(ce, _e), se = o.add(se, ce), Ie = o.mul(B, Y), Ie = o.add(Ie, Ie), ce = o.mul(Ie, _e), re = o.sub(re, ce), ue = o.mul(Ie, ye), ue = o.add(ue, ue), ue = o.add(ue, ue), new W(re, se, ue);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(T) {
      I(T);
      const { X: B, Y, Z: re } = this, { X: se, Y: ue, Z: ce } = T;
      if ($) {
        let ze = o.mul(B, se), Ze = o.mul(Y, ue), Xe = o.mul(re, ce), Ue = o.addN(B, Y), De = o.addN(se, ue);
        Ue = o.mul(Ue, De), De = o.addN(ze, Ze), Ue = o.subN(Ue, De), De = o.addN(Y, re);
        let tt = o.addN(ue, ce);
        De = o.mul(De, tt), tt = o.addN(Ze, Xe), De = o.subN(De, tt), tt = o.addN(B, re);
        let et = o.addN(se, ce);
        tt = o.mul(tt, et), et = o.addN(ze, Xe), et = o.subN(tt, et);
        let Je = o.mul(Q, Xe);
        return tt = o.subN(et, Je), Je = o.addN(tt, tt), tt = o.addN(tt, Je), Je = o.subN(Ze, tt), tt = o.addN(Ze, tt), et = o.mul(Q, et), Ze = o.addN(Xe, Xe), Xe = o.addN(Ze, Xe), et = o.subN(et, Xe), et = o.subN(et, ze), Ze = o.addN(et, et), et = o.addN(Ze, et), Ze = o.addN(ze, ze), ze = o.addN(Ze, ze), ze = o.subN(ze, Xe), Ze = o.mul(De, et), Xe = o.mul(ze, et), et = o.mul(tt, Je), et = o.add(et, Xe), tt = o.mul(Ue, tt), tt = o.sub(tt, Ze), Je = o.mul(De, Je), Ze = o.mul(Ue, ze), Je = o.add(Je, Ze), new W(tt, et, Je);
      }
      let ye = o.ZERO, Ie = o.ZERO, _e = o.ZERO, xe = o.mul(B, se), Fe = o.mul(Y, ue), je = o.mul(re, ce), Ee = o.add(B, Y), Ce = o.add(se, ue);
      Ee = o.mul(Ee, Ce), Ce = o.add(xe, Fe), Ee = o.sub(Ee, Ce), Ce = o.add(B, re);
      let Ne = o.add(se, ce);
      return Ce = o.mul(Ce, Ne), Ne = o.add(xe, je), Ce = o.sub(Ce, Ne), Ne = o.add(Y, re), ye = o.add(ue, ce), Ne = o.mul(Ne, ye), ye = o.add(Fe, je), Ne = o.sub(Ne, ye), _e = ne(Ce), ye = o.mul(J, je), _e = o.add(ye, _e), ye = o.sub(Fe, _e), _e = o.add(Fe, _e), Ie = o.mul(ye, _e), Fe = o.add(xe, xe), Fe = o.add(Fe, xe), je = ne(je), Ce = o.mul(J, Ce), Fe = o.add(Fe, je), je = o.sub(xe, je), je = ne(je), Ce = o.add(Ce, je), xe = o.mul(Fe, Ce), Ie = o.add(Ie, xe), xe = o.mul(Ne, Ce), ye = o.mul(Ee, ye), ye = o.sub(ye, xe), xe = o.mul(Ee, Fe), _e = o.mul(Ne, _e), _e = o.add(_e, xe), new W(ye, Ie, _e);
    }
    subtract(T) {
      return I(T), this.add(T.negate());
    }
    is0() {
      return this.equals(W.ZERO);
    }
    /**
     * Constant time multiplication.
     * Uses precomputed tables (signed fixed-window wNAF) when available.
     * Uses scalar blinding and avoids endomorphism splitting in the secret-scalar path.
     * @param scalar - by which the point would be multiplied
     * @returns New point
     */
    multiply(T) {
      if (!c.isValidNot0(T))
        throw new RangeError("invalid scalar: out of range");
      const { p: B, f: Y } = S.mulSecret(this, T, p, te);
      return te([B, Y])[0];
    }
    /**
     * Non-constant-time multiplication. Uses width-4 wNAF with GLV endomorphism splitting
     * when available (two half-width scalars sharing one halved doubling chain).
     * It's faster, but should only be used when you don't care about
     * an exposed secret key e.g. sig verification, which works over *public* keys.
     */
    multiplyUnsafe(T) {
      const B = this, Y = T;
      if (!c.isValid(Y))
        throw new RangeError("invalid scalar: out of range");
      if (Y === ts || B.is0())
        return W.ZERO;
      if (Y === bo)
        return B;
      if (S.hasWindowSize(this))
        return S.mulUnsafe(B, Y, te);
      const re = [], se = [];
      return V(re, se, B, Y), Ld(W, re, se);
    }
    /**
     * Non-constant-time double-scalar multiplication `a⋅this + b⋅other` (Strauss–Shamir).
     * Both walks share one doubling chain via {@link mulAddUnsafe}, and GLV endomorphism
     * (when available) halves the chain again by splitting each scalar into two half-width
     * parts. Used by ECDSA verification and public-key recovery for `R = u1⋅G + u2⋅P`.
     * Only for public scalars.
     */
    mulAddUnsafe(T, B, Y) {
      I(B);
      const re = [], se = [];
      return V(re, se, this, T), V(re, se, B, Y), Ld(W, re, se);
    }
    /**
     * Converts Projective point to affine (x, y) coordinates.
     * (X, Y, Z) ∋ (x=X/Z, y=Y/Z).
     * @param invertedZ - Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
     */
    toAffine(T) {
      const B = this;
      let Y = T;
      if (Y != null && !o.isValid(Y))
        throw new RangeError('"invertedZ" expected valid field element');
      const { X: re, Y: se, Z: ue } = B;
      if (o.eql(ue, o.ONE))
        return { x: re, y: se };
      const ce = B.is0();
      Y == null && (Y = ce ? o.ONE : o.inv(ue));
      const ye = o.mul(re, Y), Ie = o.mul(se, Y), _e = o.mul(ue, Y);
      if (ce)
        return { x: o.ZERO, y: o.ZERO };
      if (!o.eql(_e, o.ONE))
        throw new Error("invZ was invalid");
      return { x: ye, y: Ie };
    }
    /**
     * Checks whether Point is free of torsion elements (is in prime subgroup).
     * Always torsion-free for cofactor=1 curves.
     */
    isTorsionFree() {
      return p === bo ? !0 : x ? x(W, this) : S.mulUnsafe(this, m).is0();
    }
    clearCofactor() {
      return p === bo ? this : v ? v(W, this) : p < c.ORDER ? this.multiplyUnsafe(p) : S.mulUnsafe(this, p, te);
    }
    isSmallOrder() {
      return p === bo ? this.is0() : this.clearCofactor().is0();
    }
    toBytes(T = !0) {
      return fn(T, "isCompressed"), this.assertValidity(), q(W, this, T);
    }
    toHex(T = !0) {
      return Wd(this.toBytes(T));
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  const te = (L) => i2(W, L), S = new u2(W, C);
  return S.bits >= 6 && W.BASE.precompute(6), Object.freeze(W.prototype), Object.freeze(W), W;
}
function m2(r) {
  return Uint8Array.of(r ? 2 : 3);
}
function y2(r, i) {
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
function Tv(r, i = {}) {
  Si(r), lr(i, {}, { randomBytes: "function" });
  const { Fn: a } = r, o = ot(i, "randomBytes") ?? Rl, c = Object.assign(y2(r.Fp, a), {
    seed: Math.max(Jd(a.ORDER), 16)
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
    const { publicKey: b, publicKeyUncompressed: M } = c;
    C !== void 0 && fn(C, "isCompressed");
    try {
      const F = E.length;
      return C === !0 && F !== b || C === !1 && F !== M ? !1 : !r.fromBytes(E).is0();
    } catch {
      return !1;
    }
  }
  function m(E) {
    return E = E === void 0 ? o(c.seed) : E, o2(gt(E, c.seed, "seed"), a.ORDER);
  }
  function y(E, C = !0) {
    return r.BASE.multiply(a.fromBytes(E)).toBytes(C);
  }
  function g(E) {
    const { secretKey: C, publicKey: b, publicKeyUncompressed: M } = c, F = a._lengths;
    if (!Ll(E))
      return;
    const G = gt(E, void 0, "key").length, H = G === b || G === M, q = G === C || !!F?.includes(G);
    if (!(H && q))
      return H;
  }
  function v(E, C, b = !0) {
    if (g(E) === !0)
      throw new Error("first arg must be private key");
    if (g(C) === !1)
      throw new Error("second arg must be public key");
    const M = a.fromBytes(E), F = r.fromBytes(C);
    if (F.is0())
      throw new Error("invalid public key: point at infinity");
    return F.multiply(M).toBytes(b);
  }
  const x = {
    isValidSecretKey: d,
    isValidPublicKey: p,
    randomSecretKey: m
  }, k = f2(m, y);
  return Object.freeze(x), Object.freeze(c), Object.freeze({ getPublicKey: y, getSharedSecret: v, keygen: k, Point: r, utils: x, lengths: c });
}
function Mv(r, i, a = {}) {
  Si(r);
  const o = i;
  qd(o), lr(a, {}, {
    hmac: "function",
    lowS: "boolean",
    randomBytes: "function",
    bits2int: "function",
    bits2int_modN: "function"
  });
  const c = /* @__PURE__ */ Object.create(null);
  for (const L of ["hmac", "lowS", "randomBytes", "bits2int", "bits2int_modN"]) {
    const T = ot(a, L);
    T !== void 0 && (c[L] = T);
  }
  const d = c.randomBytes === void 0 ? Rl : c.randomBytes, p = c.hmac === void 0 ? (L, T) => jv(o, L, T) : c.hmac, { Fp: m, Fn: y } = r, { ORDER: g, BITS: v } = y, x = Jd(g), k = l2(d, x), { keygen: E, getPublicKey: C, getSharedSecret: b, utils: M, lengths: F } = Tv(r, c), G = {
    prehash: !0,
    lowS: typeof c.lowS == "boolean" ? c.lowS : !0,
    format: "compact",
    extraEntropy: !1
  }, H = g * p2 + bo < m.ORDER;
  function q(L) {
    const T = g >> bo;
    return L > T;
  }
  function R(L, T) {
    if (!y.isValidNot0(T))
      throw new Error(`invalid signature ${L}: out of range 1..Point.Fn.ORDER`);
    return T;
  }
  function J() {
    if (!m.isOdd)
      throw new Error("Field doesn't support isOdd");
  }
  function ne(L, T, B) {
    return J(), (L === B ? 0 : 2) | Number(m.isOdd(T));
  }
  function $() {
    if (H)
      throw new Error('"recovered" sig type is not supported for cofactor >2 curves');
  }
  function Q(L, T) {
    _d(T);
    const B = F.signature, Y = T === "compact" ? B : T === "recovered" ? B + 1 : void 0;
    return gt(L, Y);
  }
  class z {
    r;
    s;
    recovery;
    constructor(T, B, Y) {
      if (this.r = R("r", T), this.s = R("s", B), Y != null) {
        if ($(), ![0, 1, 2, 3].includes(Y))
          throw new Error("invalid recovery id");
        this.recovery = Y;
      }
      Object.freeze(this);
    }
    static fromBytes(T, B = G.format) {
      Q(T, B);
      let Y;
      if (B === "der") {
        if (T.length > 2 * y.BYTES + 16)
          throw new dd.Err("invalid signature: DER signature too long");
        const { r: ce, s: ye } = dd.toSig(gt(T), y.BYTES + 1);
        return new z(ce, ye);
      }
      B === "recovered" && (Y = T[0], B = "compact", T = T.subarray(1));
      const re = F.signature / 2, se = T.subarray(0, re), ue = T.subarray(re, re * 2);
      return new z(y.fromBytes(se), y.fromBytes(ue), Y);
    }
    static fromHex(T, B) {
      return this.fromBytes(fc(T), B);
    }
    assertRecovery() {
      const { recovery: T } = this;
      if (T == null)
        throw new Error("invalid recovery id: must be present");
      return T;
    }
    addRecoveryBit(T) {
      return new z(this.r, this.s, T);
    }
    // Unlike the top-level helper below, this method expects a digest that has
    // already been hashed to the curve's message representative.
    recoverPublicKey(T) {
      const { r: B, s: Y } = this, re = this.assertRecovery(), se = re === 2 || re === 3 ? B + g : B;
      if (!m.isValid(se))
        throw new Error("invalid recovery id: sig.r+curve.n != R.x");
      const ue = m.toBytes(se), ce = r.fromBytes(Ir(m2((re & 1) === 0), ue)), ye = y.inv(se), Ie = Z(gt(T, void 0, "msgHash")), _e = y.create(-Ie * ye), xe = y.create(Y * ye), Fe = r.BASE.mulAddUnsafe(_e, ce, xe);
      if (Fe.is0())
        throw new Error("invalid recovery: point at infinify");
      return Fe.assertValidity(), Fe;
    }
    // Signatures should be low-s, to prevent malleability.
    hasHighS() {
      return q(this.s);
    }
    toBytes(T = G.format) {
      if (_d(T), T === "der")
        return fc(dd.hexFromSig(this));
      const { r: B, s: Y } = this, re = y.toBytes(B), se = y.toBytes(Y);
      return T === "recovered" ? ($(), Ir(Uint8Array.of(this.assertRecovery()), re, se)) : Ir(re, se);
    }
    toHex(T) {
      return Wd(this.toBytes(T));
    }
  }
  Object.freeze(z.prototype), Object.freeze(z);
  const K = c.bits2int === void 0 ? function(T) {
    if (T.length > 8192)
      throw new Error("input is too large");
    const B = bi(T), Y = T.length * 8 - v;
    return Y > 0 ? B >> BigInt(Y) : B;
  } : c.bits2int, Z = c.bits2int_modN === void 0 ? function(T) {
    return y.create(K(T));
  } : c.bits2int_modN, de = Gd(v);
  function ae(L) {
    return mc("num < 2^" + v, L, ts, de), y.toBytes(L);
  }
  function I(L, T) {
    return gt(L, void 0, "message"), T ? gt(o(L), void 0, "prehashed message") : L;
  }
  function _(L, T, B) {
    const { lowS: Y, prehash: re, extraEntropy: se, format: ue } = fd(B, G);
    L = I(L, re);
    const ce = Z(L), ye = y.fromBytes(T);
    if (!y.isValidNot0(ye))
      throw new Error("invalid private key");
    const Ie = [ae(ye), ae(ce)];
    if (se !== !1) {
      const je = se === !0 ? d(F.secretKey) : se;
      Ie.push(gt(je, void 0, "extraEntropy"));
    }
    const _e = Ir(...Ie), xe = ce;
    function Fe(je) {
      const Ee = K(je);
      if (!y.isValidNot0(Ee))
        return;
      const Ce = r.BASE.multiply(Ee).toAffine(), Ne = y.create(Ce.x);
      if (Ne === ts)
        return;
      let ze;
      if (k !== void 0) {
        const Ue = bi(o2(k(x), g)), De = y.inv(y.mul(Ue, Ee)), tt = y.mul(Ue, xe), et = y.mul(Ue, ye);
        ze = y.create(De * y.create(tt + et * Ne));
      } else {
        const Ue = Zx(Ee, g);
        ze = y.create(Ue * y.create(xe + Ne * ye));
      }
      if (ze === ts)
        return;
      let Ze = ne(Ce.x, Ce.y, Ne), Xe = ze;
      return Y && q(ze) && (Xe = y.neg(ze), Ze ^= 1), new z(Ne, Xe, H ? void 0 : Ze);
    }
    return { seed: _e, k2sig: Fe, format: ue };
  }
  function V(L, T, B = {}) {
    const { seed: Y, k2sig: re, format: se } = _(L, T, B);
    return Hx(o.outputLen, y.BYTES, p)(Y, re).toBytes(se);
  }
  let O;
  function W() {
    if (O !== void 0)
      return O;
    const L = [], T = [
      [r.BASE, !0],
      [r.BASE, !1],
      [r.ZERO, !0]
    ];
    for (const [B, Y] of T)
      try {
        const re = B.toBytes(Y).length;
        L.includes(re) || L.push(re);
      } catch {
      }
    return O = L;
  }
  function te(L, T, B, Y = {}) {
    const { lowS: re, prehash: se, format: ue } = fd(Y, G);
    B = gt(B, void 0, "publicKey");
    const ce = W();
    if (!ce.includes(B.length))
      throw new RangeError(`"publicKey" expected Uint8Array of length ${ce.join(" or ")}, got length=${B.length}`);
    if (T = I(T, se), !Ll(L)) {
      const ye = L instanceof z ? ", use sig.toBytes()" : "";
      throw new TypeError("verify expects Uint8Array signature" + ye);
    }
    Q(L, ue);
    try {
      const ye = z.fromBytes(L, ue), Ie = r.fromBytes(B);
      if (Ie.is0() || re && ye.hasHighS())
        return !1;
      const { r: _e, s: xe } = ye, Fe = Z(T), je = y.inv(xe), Ee = y.create(Fe * je), Ce = y.create(_e * je), Ne = r.BASE.mulAddUnsafe(Ee, Ie, Ce);
      if (Ne.is0())
        return !1;
      const ze = Ne.toAffine();
      return !(y.create(ze.x) !== _e || ue === "recovered" && ye.recovery !== ne(ze.x, ze.y, _e));
    } catch {
      return !1;
    }
  }
  function S(L, T, B = {}) {
    const { prehash: Y } = fd(B, G);
    return T = I(T, Y), z.fromBytes(L, "recovered").recoverPublicKey(T).toBytes();
  }
  return Object.freeze({
    keygen: E,
    getPublicKey: C,
    getSharedSecret: b,
    utils: M,
    lengths: F,
    Point: r,
    sign: V,
    verify: te,
    recoverPublicKey: S,
    Signature: z,
    hash: o
  });
}
const rf = {
  p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: BigInt(1),
  a: BigInt(0),
  b: BigInt(7),
  Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
  Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, Lv = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  basises: [
    [BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],
    [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]
  ]
}, Q1 = /* @__PURE__ */ BigInt(2);
function Rv(r) {
  const i = rf.p, a = BigInt(3), o = BigInt(6), c = BigInt(11), d = BigInt(22), p = BigInt(23), m = BigInt(44), y = BigInt(88), g = r * r * r % i, v = g * g * r % i, x = Lt(v, a, i) * v % i, k = Lt(x, a, i) * v % i, E = Lt(k, Q1, i) * g % i, C = Lt(E, c, i) * E % i, b = Lt(C, d, i) * C % i, M = Lt(b, m, i) * b % i, F = Lt(M, y, i) * M % i, G = Lt(F, m, i) * b % i, H = Lt(G, a, i) * v % i, q = Lt(H, p, i) * C % i, R = Lt(q, o, i) * g % i, J = Lt(R, Q1, i);
  if (!Ad.eql(Ad.sqr(J), r))
    throw new Error("Cannot find square root");
  return J;
}
const Ad = /* @__PURE__ */ vc(rf.p, { sqrt: Rv }), _v = /* @__PURE__ */ Nv(rf, {
  Fp: Ad,
  endo: Lv
}), Av = /* @__PURE__ */ Mv(_v, Ix), qa = /* @__PURE__ */ (() => {
  const r = new Int32Array(48);
  for (let i = 0, a = 1; i < 24; i++)
    for (let o = 0; o < 7; o++)
      a = (a << 1 ^ (a >> 7) * 113) & 255, a & 2 && (o === 0 ? r[i] ^= 1 : r[i + 24] ^= 1 << (1 << o - 1) - 1);
  return r;
})(), g2 = /* @__PURE__ */ new Int32Array(50), fe = (r, i) => r << i | r >>> 32 - i;
function zv(r, i) {
  const a = g2;
  let o, c, d, p, m, y, g, v, x, k, E, C, b, M, F, G, H, q, R, J, ne, $, Q, z, K, Z;
  c = r[0] ^ r[10] ^ r[20] ^ r[30] ^ r[40], d = r[1] ^ r[11] ^ r[21] ^ r[31] ^ r[41], p = r[2] ^ r[12] ^ r[22] ^ r[32] ^ r[42], m = r[3] ^ r[13] ^ r[23] ^ r[33] ^ r[43], y = r[4] ^ r[14] ^ r[24] ^ r[34] ^ r[44], g = r[5] ^ r[15] ^ r[25] ^ r[35] ^ r[45], v = r[6] ^ r[16] ^ r[26] ^ r[36] ^ r[46], x = r[7] ^ r[17] ^ r[27] ^ r[37] ^ r[47], k = r[8] ^ r[18] ^ r[28] ^ r[38] ^ r[48], E = r[9] ^ r[19] ^ r[29] ^ r[39] ^ r[49];
  const de = 24 - i;
  for (let ae = de & -2; ae < 24; ae++) {
    if (ae < de)
      a.set(r);
    else {
      const I = r, _ = a;
      C = fe(m, 1) ^ k, b = p ^ E, M = fe(g, 1) ^ c, F = y ^ d, G = fe(x, 1) ^ p, H = v ^ m, q = fe(E, 1) ^ y, R = k ^ g, J = fe(d, 1) ^ v, ne = c ^ x, $ = I[0] ^ C, Q = fe(I[12] ^ M, 22), z = fe(I[25] ^ H, 22), K = fe(I[37] ^ R, 11), Z = fe(I[48] ^ J, 7), o = $ ^ Q & z ^ qa[ae], _[0] = o, c = o, o = Q ^ ~z & K, _[2] = o, p = o, o = ~z ^ (K | Z), _[4] = o, y = o, o = K ^ Z & $, _[6] = o, v = o, o = Z ^ ($ | Q), _[8] = o, k = o, $ = fe(I[6] ^ q, 14), Q = fe(I[18] ^ J, 10), z = fe(I[21] ^ b, 2), K = fe(I[33] ^ F, 23), Z = fe(I[45] ^ H, 31), o = $ ^ Q & z, _[10] = o, c ^= o, o = Q ^ (z | K), _[12] = o, p ^= o, o = z ^ (~K | Z), _[14] = o, y ^= o, o = K ^ Z & $, _[16] = o, v ^= o, o = Z ^ ($ | Q), _[18] = o, k ^= o, $ = fe(I[3] ^ F, 1), Q = fe(I[14] ^ G, 3), z = fe(I[27] ^ R, 13), K = fe(I[38] ^ J, 4), Z = fe(I[40] ^ C, 9), o = $ ^ Q & z, _[20] = o, c ^= o, o = Q ^ (z | K), _[22] = o, p ^= o, o = z ^ K & Z, _[24] = o, y ^= o, o = K ^ (Z | ~$), _[26] = o, v ^= o, o = Z ^ ($ | Q), _[28] = o, k ^= o, $ = fe(I[9] ^ ne, 14), Q = fe(I[10] ^ C, 18), z = fe(I[22] ^ M, 5), K = fe(I[35] ^ H, 8), Z = fe(I[46] ^ q, 28), o = $ ^ (Q | z), _[30] = o, c ^= o, o = Q ^ z & ~K, _[32] = o, p ^= o, o = z ^ K & Z, _[34] = o, y ^= o, o = K ^ (Z | $), _[36] = o, v ^= o, o = Z ^ $ & Q, _[38] = o, k ^= o, $ = fe(I[4] ^ G, 31), Q = fe(I[17] ^ R, 28), z = fe(I[29] ^ ne, 20), K = fe(I[31] ^ b, 21), Z = fe(I[42] ^ M, 1), o = $ ^ Q & z, _[40] = o, c ^= o, o = Q ^ (z | ~K), _[42] = o, p ^= o, o = z ^ (K | Z), _[44] = o, y ^= o, o = K ^ Z & $, _[46] = o, v ^= o, o = Z ^ ($ | Q), _[48] = o, k ^= o, $ = I[1] ^ b, Q = fe(I[13] ^ F, 22), z = fe(I[24] ^ G, 21), K = fe(I[36] ^ q, 10), Z = fe(I[49] ^ ne, 7), o = $ ^ Q & z ^ qa[ae + 24], _[1] = o, d = o, o = Q ^ ~z & K, _[3] = o, m = o, o = ~z ^ (K | Z), _[5] = o, g = o, o = K ^ Z & $, _[7] = o, x = o, o = Z ^ ($ | Q), _[9] = o, E = o, $ = fe(I[7] ^ R, 14), Q = fe(I[19] ^ ne, 10), z = fe(I[20] ^ C, 1), K = fe(I[32] ^ M, 22), Z = fe(I[44] ^ G, 30), o = $ ^ Q & z, _[11] = o, d ^= o, o = Q ^ (z | K), _[13] = o, m ^= o, o = z ^ (~K | Z), _[15] = o, g ^= o, o = K ^ Z & $, _[17] = o, x ^= o, o = Z ^ ($ | Q), _[19] = o, E ^= o, $ = I[2] ^ M, Q = fe(I[15] ^ H, 3), z = fe(I[26] ^ q, 12), K = fe(I[39] ^ ne, 4), Z = fe(I[41] ^ b, 9), o = $ ^ Q & z, _[21] = o, d ^= o, o = Q ^ (z | K), _[23] = o, m ^= o, o = z ^ K & Z, _[25] = o, g ^= o, o = K ^ (Z | ~$), _[27] = o, x ^= o, o = Z ^ ($ | Q), _[29] = o, E ^= o, $ = fe(I[8] ^ J, 13), Q = fe(I[11] ^ b, 18), z = fe(I[23] ^ F, 5), K = fe(I[34] ^ G, 7), Z = fe(I[47] ^ R, 28), o = $ ^ (Q | z), _[31] = o, d ^= o, o = Q ^ z & ~K, _[33] = o, m ^= o, o = z ^ K & Z, _[35] = o, g ^= o, o = K ^ (Z | $), _[37] = o, x ^= o, o = Z ^ $ & Q, _[39] = o, E ^= o, $ = fe(I[5] ^ H, 31), Q = fe(I[16] ^ q, 27), z = fe(I[28] ^ J, 19), K = fe(I[30] ^ C, 20), Z = fe(I[43] ^ F, 1), o = $ ^ Q & z, _[41] = o, d ^= o, o = Q ^ (z | ~K), _[43] = o, m ^= o, o = z ^ (K | Z), _[45] = o, g ^= o, o = K ^ Z & $, _[47] = o, x ^= o, o = Z ^ ($ | Q), _[49] = o, E ^= o;
    }
    ae++;
    {
      const I = a, _ = r;
      C = fe(m, 1) ^ k, b = p ^ E, M = fe(g, 1) ^ c, F = y ^ d, G = fe(x, 1) ^ p, H = v ^ m, q = fe(E, 1) ^ y, R = k ^ g, J = fe(d, 1) ^ v, ne = c ^ x, $ = I[0] ^ C, Q = fe(I[12] ^ M, 22), z = fe(I[25] ^ H, 22), K = fe(I[37] ^ R, 11), Z = fe(I[48] ^ J, 7), o = $ ^ Q & z ^ qa[ae], _[0] = o, c = o, o = Q ^ ~z & K, _[2] = o, p = o, o = ~z ^ (K | Z), _[4] = o, y = o, o = K ^ Z & $, _[6] = o, v = o, o = Z ^ ($ | Q), _[8] = o, k = o, $ = fe(I[6] ^ q, 14), Q = fe(I[18] ^ J, 10), z = fe(I[21] ^ b, 2), K = fe(I[33] ^ F, 23), Z = fe(I[45] ^ H, 31), o = $ ^ Q & z, _[10] = o, c ^= o, o = Q ^ (z | K), _[12] = o, p ^= o, o = z ^ (~K | Z), _[14] = o, y ^= o, o = K ^ Z & $, _[16] = o, v ^= o, o = Z ^ ($ | Q), _[18] = o, k ^= o, $ = fe(I[3] ^ F, 1), Q = fe(I[14] ^ G, 3), z = fe(I[27] ^ R, 13), K = fe(I[38] ^ J, 4), Z = fe(I[40] ^ C, 9), o = $ ^ Q & z, _[20] = o, c ^= o, o = Q ^ (z | K), _[22] = o, p ^= o, o = z ^ K & Z, _[24] = o, y ^= o, o = K ^ (Z | ~$), _[26] = o, v ^= o, o = Z ^ ($ | Q), _[28] = o, k ^= o, $ = fe(I[9] ^ ne, 14), Q = fe(I[10] ^ C, 18), z = fe(I[22] ^ M, 5), K = fe(I[35] ^ H, 8), Z = fe(I[46] ^ q, 28), o = $ ^ (Q | z), _[30] = o, c ^= o, o = Q ^ z & ~K, _[32] = o, p ^= o, o = z ^ K & Z, _[34] = o, y ^= o, o = K ^ (Z | $), _[36] = o, v ^= o, o = Z ^ $ & Q, _[38] = o, k ^= o, $ = fe(I[4] ^ G, 31), Q = fe(I[17] ^ R, 28), z = fe(I[29] ^ ne, 20), K = fe(I[31] ^ b, 21), Z = fe(I[42] ^ M, 1), o = $ ^ Q & z, _[40] = o, c ^= o, o = Q ^ (z | ~K), _[42] = o, p ^= o, o = z ^ (K | Z), _[44] = o, y ^= o, o = K ^ Z & $, _[46] = o, v ^= o, o = Z ^ ($ | Q), _[48] = o, k ^= o, $ = I[1] ^ b, Q = fe(I[13] ^ F, 22), z = fe(I[24] ^ G, 21), K = fe(I[36] ^ q, 10), Z = fe(I[49] ^ ne, 7), o = $ ^ Q & z ^ qa[ae + 24], _[1] = o, d = o, o = Q ^ ~z & K, _[3] = o, m = o, o = ~z ^ (K | Z), _[5] = o, g = o, o = K ^ Z & $, _[7] = o, x = o, o = Z ^ ($ | Q), _[9] = o, E = o, $ = fe(I[7] ^ R, 14), Q = fe(I[19] ^ ne, 10), z = fe(I[20] ^ C, 1), K = fe(I[32] ^ M, 22), Z = fe(I[44] ^ G, 30), o = $ ^ Q & z, _[11] = o, d ^= o, o = Q ^ (z | K), _[13] = o, m ^= o, o = z ^ (~K | Z), _[15] = o, g ^= o, o = K ^ Z & $, _[17] = o, x ^= o, o = Z ^ ($ | Q), _[19] = o, E ^= o, $ = I[2] ^ M, Q = fe(I[15] ^ H, 3), z = fe(I[26] ^ q, 12), K = fe(I[39] ^ ne, 4), Z = fe(I[41] ^ b, 9), o = $ ^ Q & z, _[21] = o, d ^= o, o = Q ^ (z | K), _[23] = o, m ^= o, o = z ^ K & Z, _[25] = o, g ^= o, o = K ^ (Z | ~$), _[27] = o, x ^= o, o = Z ^ ($ | Q), _[29] = o, E ^= o, $ = fe(I[8] ^ J, 13), Q = fe(I[11] ^ b, 18), z = fe(I[23] ^ F, 5), K = fe(I[34] ^ G, 7), Z = fe(I[47] ^ R, 28), o = $ ^ (Q | z), _[31] = o, d ^= o, o = Q ^ z & ~K, _[33] = o, m ^= o, o = z ^ K & Z, _[35] = o, g ^= o, o = K ^ (Z | $), _[37] = o, x ^= o, o = Z ^ $ & Q, _[39] = o, E ^= o, $ = fe(I[5] ^ H, 31), Q = fe(I[16] ^ q, 27), z = fe(I[28] ^ J, 19), K = fe(I[30] ^ C, 20), Z = fe(I[43] ^ F, 1), o = $ ^ Q & z, _[41] = o, d ^= o, o = Q ^ (z | ~K), _[43] = o, m ^= o, o = z ^ (K | Z), _[45] = o, g ^= o, o = K ^ Z & $, _[47] = o, x ^= o, o = Z ^ ($ | Q), _[49] = o, E ^= o;
    }
  }
}
function J1(r) {
  let i = (r ^ r >>> 1) & 572662306;
  return r ^= i ^ i << 1, i = (r ^ r >>> 2) & 202116108, r ^= i ^ i << 2, i = (r ^ r >>> 4) & 15728880, r ^= i ^ i << 4, i = (r ^ r >>> 8) & 65280, r ^ i ^ i << 8;
}
function ep(r) {
  let i = (r ^ r >>> 8) & 65280;
  return r ^= i ^ i << 8, i = (r ^ r >>> 4) & 15728880, r ^= i ^ i << 4, i = (r ^ r >>> 2) & 202116108, r ^= i ^ i << 2, i = (r ^ r >>> 1) & 572662306, r ^ i ^ i << 1;
}
function Bv(r, i) {
  for (let a = 0; a < i; a += 2) {
    const o = J1(r[a]), c = J1(r[a + 1]);
    r[a] = o & 65535 | c << 16, r[a + 1] = o >>> 16 | c & 4294901760;
  }
}
function Pv(r, i) {
  for (let a = 0; a < i; a += 2) {
    const o = r[a], c = r[a + 1];
    r[a] = ep(o & 65535 | c << 16), r[a + 1] = ep(o >>> 16 | c & 4294901760);
  }
}
function tp(r) {
  r[2] = ~r[2], r[3] = ~r[3], r[14] = ~r[14], r[15] = ~r[15], r[16] = ~r[16], r[17] = ~r[17], r[28] = ~r[28], r[29] = ~r[29], r[34] = ~r[34], r[35] = ~r[35], r[44] = ~r[44], r[45] = ~r[45];
}
function Dv() {
  for (let r = 0; r < 50; r++)
    g2[r] = 0;
}
function Ov(r, i) {
  Bv(r, 50), tp(r), zv(r, i), tp(r), Pv(r, 50), Dv();
}
const Iv = (r) => {
  if (Rn(r, "rounds"), r < 1 || r > 24)
    throw new Error('"rounds" expected integer 1..24');
};
function Fv(r, i = 24) {
  if (!(r instanceof Uint32Array))
    throw new TypeError('"s" expected Uint32Array(50), got type=' + typeof r);
  if (r.length !== 50)
    throw new RangeError('"s" expected Uint32Array(50), got length=' + r.length);
  Iv(i), Ov(vx(r), i);
}
const sr = Bt, np = Pm;
function Uv(r, i = "object") {
  if (r === null || typeof r != "object" || Array.isArray(r) || Object.prototype.toString.call(r) !== "[object Object]")
    throw new TypeError(i === "object" ? "expected valid options object" : `"${i}" expected object, got type=${typeof r}`);
  return r;
}
function x2(r, i) {
  if (r = Bt(r), i = Bt(i), r.length !== i.length)
    return !1;
  let a = 0;
  for (let o = 0; o < r.length; o++)
    a |= r[o] ^ i[o];
  return a === 0;
}
function Hv(r) {
  return new Uint8Array(Bt(r));
}
function qv(r) {
  if (dc(r))
    throw new TypeError('"opts" expected object, got Uint8Array');
  if (ArrayBuffer.isView(r))
    throw new TypeError('"opts" expected object, got ArrayBuffer view');
  Uv(r, "opts");
}
const rp = (r, i) => Object.prototype.hasOwnProperty.call(r, i);
function $v(r, i) {
  if (rp(r, i))
    return r[i];
  if (i in r) {
    for (let a = Object.getPrototypeOf(r); a !== null; a = Object.getPrototypeOf(a))
      if (rp(a, i)) {
        if (a === Object.prototype)
          return;
        throw new TypeError(`"${i}" option must be an own property`);
      }
  }
}
const Wv = /* @__PURE__ */ Object.freeze([
  "context"
]), Vv = /* @__PURE__ */ Object.freeze([
  "context",
  "extraEntropy"
]);
function sf(r, i) {
  qv(r);
  for (const o of Object.keys(r))
    if (!i.includes(o) && r[o] !== void 0)
      throw new TypeError('unexpected option "' + String(o) + '"; expected one of: ' + i.join(", "));
  const a = /* @__PURE__ */ Object.create(null);
  for (const o of i) {
    const c = $v(r, o);
    c !== void 0 && (a[o] = c);
  }
  return Object.freeze(a);
}
function sp(r, i = Wv) {
  const a = sf(r, i);
  return a.context !== void 0 && Bt(a.context, void 0, "opts.context"), a;
}
function hd(r, i = Vv) {
  const a = sf(r, i);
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
const v2 = /* @__PURE__ */ Uint8Array.of();
function op(r, i = v2) {
  if (Bt(r, void 0, "msg"), Bt(i, void 0, "ctx"), i.length > 255)
    throw new RangeError("context should be 255 bytes or less");
  return $d(new Uint8Array([0, i.length]), i, r);
}
const Zv = /* @__PURE__ */ Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2]), Yv = {
  "060960864801650304020b": 32,
  // id-shake128, SHAKE128(M, 256)
  "060960864801650304020c": 64
  // id-shake256, SHAKE256(M, 512)
};
function w2(r, i = 0) {
  if (typeof r != "function" || typeof r.create != "function")
    throw new TypeError('"hash" expected hash function, got type=' + typeof r);
  qd(r), Rn(i, "requiredStrength");
  const a = r.oid;
  if (Bt(a, void 0, "hash.oid"), !x2(a.subarray(0, 10), Zv))
    throw new Error('"hash.oid" is invalid: expected NIST hash');
  const o = Yv[xc(a)];
  if (o !== void 0 && r.outputLen !== o)
    throw new Error("Pre-hash XOF output length must be " + o + " bytes for this OID, got: " + r.outputLen);
  const c = r.outputLen * 8 / 2;
  if (i > c)
    throw new Error("Pre-hash security strength too low: " + c + ", required: " + i);
}
function ip(r, i, a = v2) {
  if (w2(r), Bt(i, void 0, "msg"), Bt(a, void 0, "ctx"), a.length > 255)
    throw new RangeError("context should be 255 bytes or less");
  const { outputLen: o, oid: c } = r, d = Bt(r(i), o, "hash(msg)");
  return $d(new Uint8Array([1, a.length]), a, c, d);
}
const lp = /* @__PURE__ */ Object.freeze([
  "extraEntropy",
  "externalMu"
]), Gv = /* @__PURE__ */ Object.freeze(["externalMu"]);
function ap(r, i) {
  const a = sf(r, i);
  return a.externalMu !== void 0 && Lm(a.externalMu, "opts.externalMu"), a;
}
const me = 256, be = 8380417, Or = 4190208, Kv = 1753, Xv = 8347681, zd = -32736, gi = 13, dn = 4096, ir = 131072, Sl = 524288, k2 = Math.floor((be - 1) / 88) | 0, El = Math.floor((be - 1) / 32) | 0, Qv = Object.freeze({
  2: Object.freeze({
    K: 4,
    L: 4,
    D: gi,
    GAMMA1: 2 ** 17,
    GAMMA2: k2,
    TAU: 39,
    ETA: 2,
    OMEGA: 80
  }),
  3: Object.freeze({
    K: 6,
    L: 5,
    D: gi,
    GAMMA1: 2 ** 19,
    GAMMA2: El,
    TAU: 49,
    ETA: 4,
    OMEGA: 55
  }),
  5: Object.freeze({
    K: 8,
    L: 7,
    D: gi,
    GAMMA1: 2 ** 19,
    GAMMA2: El,
    TAU: 60,
    ETA: 2,
    OMEGA: 75
  })
}), of = /* @__PURE__ */ (() => {
  const r = new Int32Array(me);
  r[0] = 1;
  for (let p = 1; p < me; p++)
    r[p] = r[p - 1] * Kv % be;
  const i = new Int32Array(me), a = new Float64Array(me);
  for (let p = 0; p < me; p++) {
    let m = 0;
    for (let v = 0, x = p; v < 8; v++, x >>= 1)
      m = m << 1 | x & 1;
    const y = r[m], g = y > Or ? y - be : y;
    i[p] = g, a[p] = g / be;
  }
  const c = r[128] * Xv % be, d = c > Or ? c - be : c;
  return { zetasS: i, zetasF: a, z1fS: d, z1fF: d / be, invQ: 1 / be, fF: zd / be };
})();
function Pr(r, i) {
  const { zetasS: a, zetasF: o } = of;
  let c = 0;
  for (let d = 128; d >= 2; d >>= 2) {
    const p = d >> 1, m = d << 1;
    for (let y = 0; y < me; y += m) {
      const g = a[++c], v = o[c], x = c << 1, k = a[x], E = o[x], C = a[x + 1], b = o[x + 1];
      for (let M = i + y, F = i + y + p; M < F; M++) {
        const G = M + p, H = M + d, q = H + p, R = r[M], J = r[G], ne = r[H], $ = r[q], Q = Math.imul(ne, g) - Math.imul(ne * v | 0, be) | 0, z = Math.imul($, g) - Math.imul($ * v | 0, be) | 0, K = R + Q | 0, Z = R - Q | 0, de = J + z | 0, ae = J - z | 0, I = Math.imul(de, k) - Math.imul(de * E | 0, be) | 0, _ = Math.imul(ae, C) - Math.imul(ae * b | 0, be) | 0;
        r[M] = K + I | 0, r[G] = K - I | 0, r[H] = Z + _ | 0, r[q] = Z - _ | 0;
      }
    }
    c += me / d;
  }
}
function wo(r, i) {
  const { zetasS: a, zetasF: o, z1fS: c, z1fF: d, fF: p } = of;
  for (let x = 1; x < 64; x <<= 2) {
    const k = x << 1, E = x << 2;
    for (let C = 0, b = 128 / x - 1; C < me; C += E, b--) {
      const M = b << 1, F = M + 1, G = a[F], H = o[F], q = a[M], R = o[M], J = a[b], ne = o[b];
      for (let $ = i + C, Q = i + C + x; $ < Q; $++) {
        const z = $ + x, K = $ + k, Z = K + x, de = r[$], ae = r[z], I = r[K], _ = r[Z], V = de + ae | 0, O = ae - de | 0, W = Math.imul(O, G) - Math.imul(O * H | 0, be) | 0, te = I + _ | 0, S = _ - I | 0, L = Math.imul(S, q) - Math.imul(S * R | 0, be) | 0;
        r[$] = V + te | 0;
        const T = te - V | 0;
        r[K] = Math.imul(T, J) - Math.imul(T * ne | 0, be) | 0, r[z] = W + L | 0;
        const B = L - W | 0;
        r[Z] = Math.imul(B, J) - Math.imul(B * ne | 0, be) | 0;
      }
    }
  }
  const m = a[3], y = o[3], g = a[2], v = o[2];
  for (let x = i, k = i + 64; x < k; x++) {
    const E = x + 64, C = x + 128, b = x + 192, M = r[x], F = r[E], G = r[C], H = r[b], q = M + F | 0, R = F - M | 0, J = Math.imul(R, m) - Math.imul(R * y | 0, be) | 0, ne = G + H | 0, $ = H - G | 0, Q = Math.imul($, g) - Math.imul($ * v | 0, be) | 0, z = q + ne | 0, K = ne - q | 0;
    r[x] = Math.imul(z, zd) - Math.imul(z * p | 0, be) | 0, r[C] = Math.imul(K, c) - Math.imul(K * d | 0, be) | 0;
    const Z = J + Q | 0, de = Q - J | 0;
    r[E] = Math.imul(Z, zd) - Math.imul(Z * p | 0, be) | 0, r[b] = Math.imul(de, c) - Math.imul(de * d | 0, be) | 0;
  }
}
function pd(r, i, a, o) {
  const { invQ: c } = of;
  for (let d = 0; d < me; d++) {
    const p = i[a + d], m = o[d], y = p * m * c | 0;
    r[d] = Math.imul(p, m) - Math.imul(y, be) | 0;
  }
}
function $a(r, i, a) {
  let o = 0;
  for (let c = i; c < i + me; c++) {
    const d = r[c], p = d >> 31, m = (d ^ p) - p;
    o |= a - 1 - m >> 31;
  }
  return o !== 0;
}
function cp(r) {
  for (let i = 0; i < me; i++) {
    let a = r[i];
    a = a + (a >> 31 & be) | 0, r[i] = a - (Or - a >> 31 & be) | 0;
  }
}
function up(r, i, a, o, c) {
  for (let d = 0; d < me; d++) {
    let p = a[d] + o[c + d] | 0;
    p = p + (p >> 31 & be) | 0, p = p + (p >> 31 & be) | 0, p = p - (be - 1 - p >> 31 & be) | 0;
    const m = p + 4095 >> gi;
    r[d] = m, i[d] = p - (m << gi);
  }
}
function dp(r, i, a) {
  for (let o = 0; o < 64; o++) {
    const c = o << 2, d = i + o * 5, p = a[c], m = a[c + 1], y = a[c + 2], g = a[c + 3];
    r[d] = p, r[d + 1] = p >> 8 | m << 2, r[d + 2] = m >> 6 | y << 4, r[d + 3] = y >> 4 | g << 6, r[d + 4] = g >> 2;
  }
}
function Jv(r, i, a) {
  for (let o = 0; o < 64; o++) {
    const c = o << 2, d = a + o * 5, p = i[d], m = i[d + 1], y = i[d + 2], g = i[d + 3], v = i[d + 4];
    r[c] = p | (m & 3) << 8, r[c + 1] = m >> 2 | (y & 15) << 6, r[c + 2] = y >> 4 | (g & 63) << 4, r[c + 3] = g >> 6 | v << 2;
  }
}
function ew(r, i, a) {
  for (let o = 0; o < 32; o++) {
    const c = o << 3, d = i + o * 13, p = dn - a[c], m = dn - a[c + 1], y = dn - a[c + 2], g = dn - a[c + 3], v = dn - a[c + 4], x = dn - a[c + 5], k = dn - a[c + 6], E = dn - a[c + 7];
    r[d] = p, r[d + 1] = p >> 8 | m << 5, r[d + 2] = m >> 3, r[d + 3] = m >> 11 | y << 2, r[d + 4] = y >> 6 | g << 7, r[d + 5] = g >> 1, r[d + 6] = g >> 9 | v << 4, r[d + 7] = v >> 4, r[d + 8] = v >> 12 | x << 1, r[d + 9] = x >> 7 | k << 6, r[d + 10] = k >> 2, r[d + 11] = k >> 10 | E << 3, r[d + 12] = E >> 5;
  }
}
function tw(r, i, a, o) {
  for (let c = 0; c < 32; c++) {
    const d = i + (c << 3), p = o + c * 13, m = a[p], y = a[p + 1], g = a[p + 2], v = a[p + 3], x = a[p + 4], k = a[p + 5], E = a[p + 6], C = a[p + 7], b = a[p + 8], M = a[p + 9], F = a[p + 10], G = a[p + 11], H = a[p + 12];
    r[d] = dn - (m | (y & 31) << 8), r[d + 1] = dn - (y >> 5 | g << 3 | (v & 3) << 11), r[d + 2] = dn - (v >> 2 | (x & 127) << 6), r[d + 3] = dn - (x >> 7 | k << 1 | (E & 15) << 9), r[d + 4] = dn - (E >> 4 | C << 4 | (b & 1) << 12), r[d + 5] = dn - (b >> 1 | (M & 63) << 7), r[d + 6] = dn - (M >> 6 | F << 2 | (G & 7) << 10), r[d + 7] = dn - (G >> 3 | H << 5);
  }
}
function nw(r, i, a, o) {
  for (let c = 0; c < 32; c++) {
    const d = o + (c << 3), p = i + c * 3, m = 2 - a[d], y = 2 - a[d + 1], g = 2 - a[d + 2], v = 2 - a[d + 3], x = 2 - a[d + 4], k = 2 - a[d + 5], E = 2 - a[d + 6], C = 2 - a[d + 7];
    r[p] = m | y << 3 | g << 6, r[p + 1] = g >> 2 | v << 1 | x << 4 | k << 7, r[p + 2] = k >> 1 | E << 2 | C << 5;
  }
}
function rw(r, i, a, o) {
  for (let c = 0; c < 32; c++) {
    const d = i + (c << 3), p = o + c * 3, m = a[p], y = a[p + 1], g = a[p + 2], v = m & 7, x = m >> 3 & 7, k = m >> 6 | (y & 1) << 2, E = y >> 1 & 7, C = y >> 4 & 7, b = y >> 7 | (g & 3) << 1, M = g >> 2 & 7, F = g >> 5;
    if ((v | x | k | E | C | b | M | F) > 4 && (v > 4 || x > 4 || k > 4 || E > 4 || C > 4 || b > 4 || M > 4 || F > 4))
      throw new Error("malformed key s1/s2 outside of ETA range [-2, 2]");
    r[d] = 2 - v, r[d + 1] = 2 - x, r[d + 2] = 2 - k, r[d + 3] = 2 - E, r[d + 4] = 2 - C, r[d + 5] = 2 - b, r[d + 6] = 2 - M, r[d + 7] = 2 - F;
  }
}
function sw(r, i, a, o) {
  for (let c = 0; c < 128; c++) {
    const d = o + (c << 1), p = i + c, m = 4 - a[d], y = 4 - a[d + 1];
    r[p] = m | y << 4;
  }
}
function ow(r, i, a, o) {
  for (let c = 0; c < 128; c++) {
    const d = i + (c << 1), p = o + c, m = a[p], y = m & 15, g = m >> 4;
    if (y > 8 || g > 8)
      throw new Error("malformed key s1/s2 outside of ETA range [-4, 4]");
    r[d] = 4 - y, r[d + 1] = 4 - g;
  }
}
function iw(r, i, a, o) {
  for (let c = 0; c < 64; c++) {
    const d = o + (c << 2), p = i + c * 9, m = ir - a[d], y = ir - a[d + 1], g = ir - a[d + 2], v = ir - a[d + 3];
    r[p] = m, r[p + 1] = m >> 8, r[p + 2] = m >> 16 | y << 2, r[p + 3] = y >> 6, r[p + 4] = y >> 14 | g << 4, r[p + 5] = g >> 4, r[p + 6] = g >> 12 | v << 6, r[p + 7] = v >> 2, r[p + 8] = v >> 10;
  }
}
function lw(r, i, a, o) {
  for (let c = 0; c < 64; c++) {
    const d = i + (c << 2), p = o + c * 9, m = a[p], y = a[p + 1], g = a[p + 2], v = a[p + 3], x = a[p + 4], k = a[p + 5], E = a[p + 6], C = a[p + 7], b = a[p + 8];
    r[d] = ir - (m | y << 8 | (g & 3) << 16), r[d + 1] = ir - (g >> 2 | v << 6 | (x & 15) << 14), r[d + 2] = ir - (x >> 4 | k << 4 | (E & 63) << 12), r[d + 3] = ir - (E >> 6 | C << 2 | b << 10);
  }
}
function aw(r, i, a, o) {
  for (let c = 0; c < 128; c++) {
    const d = o + (c << 1), p = i + c * 5, m = Sl - a[d], y = Sl - a[d + 1];
    r[p] = m, r[p + 1] = m >> 8, r[p + 2] = m >> 16 | y << 4, r[p + 3] = y >> 4, r[p + 4] = y >> 12;
  }
}
function cw(r, i, a, o) {
  for (let c = 0; c < 128; c++) {
    const d = i + (c << 1), p = o + c * 5, m = a[p], y = a[p + 1], g = a[p + 2], v = a[p + 3], x = a[p + 4];
    r[d] = Sl - (m | y << 8 | (g & 15) << 16), r[d + 1] = Sl - (g >> 4 | v << 4 | x << 12);
  }
}
function Wa() {
  const r = new ArrayBuffer(200);
  return { st: new Uint8Array(r), st32: new Uint32Array(r) };
}
function kr(r) {
  A1(r), Fv(r), A1(r);
}
function j2(r, i, a, o) {
  const { st: c, st32: d } = r;
  d.fill(0);
  let p = 0;
  const m = (y) => {
    const g = y.length;
    let v = 0;
    if (p === 0 && (y.byteOffset & 3) === 0 && g >= 136) {
      const x = new Uint32Array(y.buffer, y.byteOffset, g >> 2);
      let k = 0;
      for (; g - v >= 136; ) {
        for (let E = 0; E < 34; E++)
          d[E] ^= x[k + E];
        kr(d), k += 34, v += 136;
      }
    }
    for (; v < g; )
      c[p++] ^= y[v++], p === 136 && (kr(d), p = 0);
  };
  m(i), a && m(a), o && m(o), c[p] ^= 31, c[135] ^= 128, kr(d);
}
function _s(r, i, a, o, c) {
  j2(r, i, a, o);
  const { st: d, st32: p } = r;
  let m = 0;
  const y = c.length;
  for (; m < y; ) {
    m > 0 && kr(p);
    const g = Math.min(136, y - m);
    c.set(d.subarray(0, g), m), m += g;
  }
}
function uw(r, i, a, o, c, d) {
  const { st: p, st32: m } = r;
  m.fill(0), p.set(i, 0), p[32] = a, p[33] = o, p[34] = 31, p[167] = 128;
  let y = 0;
  for (; y < me; ) {
    kr(m);
    for (let g = 0; g < 168 && y < me; g += 3) {
      const v = (p[g] | p[g + 1] << 8 | p[g + 2] << 16) & 8388607;
      v < be && (c[d + y++] = v);
    }
  }
}
function md(r, i, a, o, c, d, p) {
  const { st: m, st32: y } = r;
  y.fill(0), m.set(i, 0), m[32] = a, m[33] = o, m[34] = 31, m[167] = 128;
  let g = 0;
  for (; g < me; ) {
    kr(y);
    for (let v = 0; v < 168 && g < me; v += 3) {
      const x = (m[v] | m[v + 1] << 8 | m[v + 2] << 16) & 8388607;
      x < be && (c[g] += x * d[p + g], g++);
    }
  }
}
function fp(r, i, a, o, c, d) {
  const { st: p, st32: m } = r;
  m.fill(0), p.set(i, 0), p[64] = a & 255, p[65] = a >> 8 & 255, p[66] = 31, p[135] = 128;
  let y = 0;
  if (o === 2)
    for (; y < me; ) {
      kr(m);
      for (let g = 0; g < 136 && y < me; g++) {
        const v = p[g], x = v & 15, k = v >> 4;
        x < 15 && (c[d + y++] = 2 - (x - (205 * x >> 10) * 5)), k < 15 && y < me && (c[d + y++] = 2 - (k - (205 * k >> 10) * 5));
      }
    }
  else
    for (; y < me; ) {
      kr(m);
      for (let g = 0; g < 136 && y < me; g++) {
        const v = p[g], x = v & 15, k = v >> 4;
        x < 9 && (c[d + y++] = 4 - x), k < 9 && y < me && (c[d + y++] = 4 - k);
      }
    }
}
function hp(r, i, a, o) {
  o.fill(0), j2(r, i, null, null);
  const { st: c, st32: d } = r;
  let p = (c[0] | c[1] << 8 | c[2] << 16 | c[3] << 24) >>> 0, m = (c[4] | c[5] << 8 | c[6] << 16 | c[7] << 24) >>> 0, y = 8;
  const g = me - a;
  for (let v = g; v < me; v++) {
    let x;
    do
      y >= 136 && (kr(d), y = 0), x = c[y++];
    while (x > v);
    o[v] = o[x];
    const k = v - g < 32 ? p & 1 : m & 1;
    v - g < 32 ? p >>>= 1 : m >>>= 1, o[x] = 1 - (k << 1);
  }
}
function dw(r) {
  const i = r === El, a = 2 * r;
  return { highBitsAndPackW1: (p, m, y, g, v) => {
    if (i)
      for (let x = 0; x < me; x += 2) {
        let k = p[m + x];
        k = k + (k >> 31 & be) | 0, k = k - (be - 1 - k >> 31 & be) | 0, p[m + x] = k;
        const E = Math.imul(k + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        y[m + x] = E;
        let C = p[m + x + 1];
        C = C + (C >> 31 & be) | 0, C = C - (be - 1 - C >> 31 & be) | 0, p[m + x + 1] = C;
        const b = Math.imul(C + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        y[m + x + 1] = b, g[v++] = E | b << 4;
      }
    else
      for (let x = 0; x < me; x += 4) {
        let k = p[m + x];
        k = k + (k >> 31 & be) | 0, k = k - (be - 1 - k >> 31 & be) | 0, p[m + x] = k;
        let E = Math.imul(k + 127 >> 7, 11275) + (1 << 23) >> 24;
        E ^= 43 - E >> 31 & E, y[m + x] = E;
        let C = p[m + x + 1];
        C = C + (C >> 31 & be) | 0, C = C - (be - 1 - C >> 31 & be) | 0, p[m + x + 1] = C;
        let b = Math.imul(C + 127 >> 7, 11275) + (1 << 23) >> 24;
        b ^= 43 - b >> 31 & b, y[m + x + 1] = b;
        let M = p[m + x + 2];
        M = M + (M >> 31 & be) | 0, M = M - (be - 1 - M >> 31 & be) | 0, p[m + x + 2] = M;
        let F = Math.imul(M + 127 >> 7, 11275) + (1 << 23) >> 24;
        F ^= 43 - F >> 31 & F, y[m + x + 2] = F;
        let G = p[m + x + 3];
        G = G + (G >> 31 & be) | 0, G = G - (be - 1 - G >> 31 & be) | 0, p[m + x + 3] = G;
        let H = Math.imul(G + 127 >> 7, 11275) + (1 << 23) >> 24;
        H ^= 43 - H >> 31 & H, y[m + x + 3] = H, g[v++] = E | b << 6, g[v++] = b >> 2 | F << 4, g[v++] = F >> 4 | H << 2;
      }
  }, lowBitsSub: (p, m, y, g) => {
    if (i)
      for (let v = 0; v < me; v++) {
        let x = g[v];
        x = x + (x >> 31 & be) | 0, x = x - (Or - x >> 31 & be) | 0;
        let k = y[m + v] - x | 0;
        k = k + (k >> 31 & be) | 0, k = k - (be - 1 - k >> 31 & be) | 0;
        const E = Math.imul(k + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        let C = k - Math.imul(E, a) | 0;
        C = C - (Or - C >> 31 & be) | 0, p[m + v] = C;
      }
    else
      for (let v = 0; v < me; v++) {
        let x = g[v];
        x = x + (x >> 31 & be) | 0, x = x - (Or - x >> 31 & be) | 0;
        let k = y[m + v] - x | 0;
        k = k + (k >> 31 & be) | 0, k = k - (be - 1 - k >> 31 & be) | 0;
        let E = Math.imul(k + 127 >> 7, 11275) + (1 << 23) >> 24;
        E ^= 43 - E >> 31 & E;
        let C = k - Math.imul(E, a) | 0;
        C = C - (Or - C >> 31 & be) | 0, p[m + v] = C;
      }
  }, useHintAndPackW1: (p, m, y, g) => {
    if (i)
      for (let v = 0; v < me; v += 2) {
        let x = p[v];
        x = x + (x >> 31 & be) | 0, x = x - (be - 1 - x >> 31 & be) | 0;
        let k = Math.imul(x + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        if (m[v]) {
          let b = x - Math.imul(k, a) | 0;
          b = b - (Or - b >> 31 & be) | 0, k = b > 0 ? k + 1 & 15 : k - 1 & 15;
        }
        let E = p[v + 1];
        E = E + (E >> 31 & be) | 0, E = E - (be - 1 - E >> 31 & be) | 0;
        let C = Math.imul(E + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        if (m[v + 1]) {
          let b = E - Math.imul(C, a) | 0;
          b = b - (Or - b >> 31 & be) | 0, C = b > 0 ? C + 1 & 15 : C - 1 & 15;
        }
        y[g++] = k | C << 4;
      }
    else {
      const v = (x) => {
        let k = p[x];
        k = k + (k >> 31 & be) | 0, k = k - (be - 1 - k >> 31 & be) | 0;
        let E = Math.imul(k + 127 >> 7, 11275) + (1 << 23) >> 24;
        if (E ^= 43 - E >> 31 & E, m[x]) {
          let C = k - Math.imul(E, a) | 0;
          C = C - (Or - C >> 31 & be) | 0, E = C > 0 ? E === 43 ? 0 : E + 1 : E === 0 ? 43 : E - 1;
        }
        return E;
      };
      for (let x = 0; x < me; x += 4) {
        const k = v(x), E = v(x + 1), C = v(x + 2), b = v(x + 3);
        y[g++] = k | E << 6, y[g++] = E >> 2 | C << 4, y[g++] = C >> 4 | b << 2;
      }
    }
  } };
}
function fw(r) {
  const i = r, { K: a, L: o, GAMMA1: c, GAMMA2: d, TAU: p, ETA: m, OMEGA: y } = i, { CRH_BYTES: g, TR_BYTES: v, C_TILDE_BYTES: x, securityLevel: k } = i;
  if (![2, 4].includes(m))
    throw new Error("Wrong ETA");
  if (![ir, Sl].includes(c))
    throw new Error("Wrong GAMMA1");
  if (![k2, El].includes(d))
    throw new Error("Wrong GAMMA2");
  const E = p * m, C = d === El, b = 1 / be, { highBitsAndPackW1: M, lowBitsSub: F, useHintAndPackW1: G } = dw(d), H = m === 2 ? 96 : 128, q = c === ir ? 576 : 640, R = C ? 128 : 192, J = 32 + a * 320, ne = 64 + v + (o + a) * H + a * 416, $ = x + o * q + y + a, Q = m === 2 ? nw : sw, z = m === 2 ? rw : ow, K = c === ir ? iw : aw, Z = c === ir ? lw : cw, de = (V, O, W, te, S) => {
    const L = te, T = te + 256, B = te + 512, Y = te + 768;
    if (o === 7) {
      const re = te + 1024, se = te + 1280, ue = te + 1536;
      for (let ce = 0; ce < me; ce++) {
        const ye = W[L + ce] * S[ce] + W[T + ce] * S[256 + ce] + W[B + ce] * S[512 + ce] + W[Y + ce] * S[768 + ce] + W[re + ce] * S[1024 + ce] + W[se + ce] * S[1280 + ce] + W[ue + ce] * S[1536 + ce];
        V[O + ce] = ye - (ye * b | 0) * be | 0;
      }
    } else if (o === 5) {
      const re = te + 1024;
      for (let se = 0; se < me; se++) {
        const ue = W[L + se] * S[se] + W[T + se] * S[256 + se] + W[B + se] * S[512 + se] + W[Y + se] * S[768 + se] + W[re + se] * S[1024 + se];
        V[O + se] = ue - (ue * b | 0) * be | 0;
      }
    } else
      for (let re = 0; re < me; re++) {
        const se = W[L + re] * S[re] + W[T + re] * S[256 + re] + W[B + re] * S[512 + re] + W[Y + re] * S[768 + re];
        V[O + re] = se - (se * b | 0) * be | 0;
      }
  }, ae = (V, O, W, te, S, L) => {
    const { st: T, st32: B } = V;
    B.fill(0), T.set(O, 0), T[64] = W & 255, T[65] = W >> 8 & 255, T[66] = 31, T[135] = 128;
    let Y = 0;
    for (let re = 0; re < 4; re++)
      kr(B), te.set(T.subarray(0, 136), Y), Y += 136;
    kr(B), te.set(T.subarray(0, q - 544), Y), Z(S, L, te, 0);
  }, I = 32, _ = Object.freeze({
    info: Object.freeze({ type: "internal-ml-dsa" }),
    lengths: Object.freeze({
      secretKey: ne,
      publicKey: J,
      seed: 32,
      signature: $,
      signRand: I
    }),
    keygen: (V) => {
      const O = new Uint8Array(34), W = V === void 0;
      W && (V = np(32)), sr(V, 32, "seed"), O.set(V), W && vr(V), O[32] = a, O[33] = o;
      const te = Wa(), S = new Uint8Array(128), L = new Int32Array(o * me), T = new Int32Array(a * me), B = new Int32Array(o * me), Y = new Float64Array(me), re = new Int32Array(me), se = new Int32Array(me), ue = new Int32Array(me);
      try {
        _s(te, O, null, null, S);
        const ce = S.subarray(0, 32), ye = S.subarray(32, 96), Ie = S.subarray(96, 128);
        for (let je = 0; je < o; je++)
          fp(te, ye, je, m, L, je * me);
        for (let je = 0; je < a; je++)
          fp(te, ye, o + je, m, T, je * me);
        B.set(L);
        for (let je = 0; je < o; je++)
          Pr(B, je * me);
        const _e = new Uint8Array(J);
        _e.set(ce, 0);
        const xe = new Uint8Array(ne);
        xe.set(ce, 0), xe.set(Ie, 32);
        let Fe = 64 + v;
        for (let je = 0; je < o; je++, Fe += H)
          Q(xe, Fe, L, je * me);
        for (let je = 0; je < a; je++, Fe += H)
          Q(xe, Fe, T, je * me);
        for (let je = 0, Ee = 32; je < a; je++, Ee += 320, Fe += 416) {
          Y.fill(0);
          for (let Ce = 0; Ce < o; Ce++)
            md(te, ce, Ce, je, Y, B, Ce * me);
          for (let Ce = 0; Ce < me; Ce++) {
            const Ne = Y[Ce];
            re[Ce] = Ne - (Ne * b | 0) * be | 0;
          }
          wo(re, 0), up(ue, se, re, T, je * me), dp(_e, Ee, ue), ew(xe, Fe, se);
        }
        return _s(te, _e, null, null, xe.subarray(64, 64 + v)), { publicKey: _e, secretKey: xe };
      } finally {
        vr(te.st, O, S, L, T, B, re, se, ue), Y.fill(0);
      }
    },
    getPublicKey: (V) => {
      sr(V, ne, "secretKey");
      const O = V.subarray(0, 32), W = Wa(), te = new Int32Array(o * me), S = new Int32Array(a * me), L = new Float64Array(me), T = new Int32Array(me), B = new Int32Array(me);
      try {
        let Y = 64 + v;
        for (let se = 0; se < o; se++, Y += H)
          z(te, se * me, V, Y), Pr(te, se * me);
        for (let se = 0; se < a; se++, Y += H)
          z(S, se * me, V, Y);
        const re = new Uint8Array(J);
        re.set(O, 0);
        for (let se = 0, ue = 32; se < a; se++, ue += 320) {
          L.fill(0);
          for (let ce = 0; ce < o; ce++)
            md(W, O, ce, se, L, te, ce * me);
          for (let ce = 0; ce < me; ce++) {
            const ye = L[ce];
            T[ce] = ye - (ye * b | 0) * be | 0;
          }
          wo(T, 0), up(B, T, T, S, se * me), dp(re, ue, B);
        }
        return re;
      } finally {
        vr(W.st, te, S, T, B), L.fill(0);
      }
    },
    // NOTE: random is optional.
    sign: (V, O, W = {}) => {
      W = hd(W, lp), W = ap(W, lp);
      const { extraEntropy: te, externalMu: S = !1 } = W;
      S ? sr(V, g, "mu") : sr(V, void 0, "msg");
      const L = te === !1 || te === void 0, T = te === !1 ? new Uint8Array(32) : te === void 0 ? np(I) : te;
      sr(T, 32, "extraEntropy");
      const B = new Int32Array(o * me), Y = new Int32Array(a * me), re = new Int32Array(a * me);
      try {
        sr(O, ne, "secretKey");
        let Je = 64 + v;
        for (let st = 0; st < o; st++, Je += H)
          z(B, st * me, O, Je), Pr(B, st * me);
        for (let st = 0; st < a; st++, Je += H)
          z(Y, st * me, O, Je), Pr(Y, st * me);
        for (let st = 0; st < a; st++, Je += 416)
          tw(re, st * me, O, Je), Pr(re, st * me);
      } catch (Je) {
        throw vr(B, Y, re), L && vr(T), Je;
      }
      const se = O.subarray(0, 32), ue = O.subarray(32, 64), ce = O.subarray(64, 64 + v), ye = Wa(), Ie = new Int32Array(a * o * me), _e = S ? V : new Uint8Array(g), xe = new Uint8Array(g), Fe = new Uint8Array(q), je = new Int32Array(o * me), Ee = new Int32Array(o * me), Ce = new Int32Array(a * me), Ne = new Uint8Array(a * me), ze = new Uint8Array(g + a * R), Ze = new Uint8Array(x), Xe = new Int32Array(me), Ue = new Int32Array(o * me), De = new Int32Array(me), tt = new Int32Array(a * me), et = new Uint8Array(y + a);
      try {
        for (let Je = 0; Je < a; Je++)
          for (let st = 0; st < o; st++)
            uw(ye, se, st, Je, Ie, (Je * o + st) * me);
        S || _s(ye, ce, V, null, _e), _s(ye, ue, T, _e, xe), L && vr(T), ze.set(_e, 0);
        e: for (let Je = 0; ; ) {
          for (let Ve = 0; Ve < o; Ve++, Je++)
            ae(ye, xe, Je, Fe, je, Ve * me);
          Ee.set(je);
          for (let Ve = 0; Ve < o; Ve++)
            Pr(Ee, Ve * me);
          for (let Ve = 0, at = g; Ve < a; Ve++, at += R) {
            const xt = Ve * me;
            de(Ce, xt, Ie, Ve * o * me, Ee), wo(Ce, xt), M(Ce, xt, Ne, ze, at);
          }
          _s(ye, ze, null, null, Ze), hp(ye, Ze, p, Xe), Pr(Xe, 0);
          for (let Ve = 0; Ve < o; Ve++) {
            const at = Ve * me;
            pd(De, B, at, Xe), wo(De, 0), cp(De);
            for (let xt = 0; xt < me; xt++)
              Ue[at + xt] = De[xt] + je[at + xt] | 0;
            if ($a(Ue, at, c - E))
              continue e;
          }
          for (let Ve = 0; Ve < a; Ve++) {
            const at = Ve * me;
            if (pd(De, Y, at, Xe), wo(De, 0), F(tt, at, Ce, De), $a(tt, at, d - E))
              continue e;
          }
          let st = 0;
          et.fill(0);
          for (let Ve = 0; Ve < a; Ve++) {
            const at = Ve * me;
            if (pd(De, re, at, Xe), wo(De, 0), cp(De), $a(De, 0, d))
              continue e;
            for (let xt = 0; xt < me; xt++) {
              const wt = tt[at + xt] + De[xt] | 0;
              if (wt > d || wt < -d || wt === -d && Ne[at + xt] !== 0) {
                if (st >= y)
                  continue e;
                et[st++] = xt;
              }
            }
            et[y + Ve] = st;
          }
          const $t = new Uint8Array($);
          $t.set(Ze, 0);
          let Et = x;
          for (let Ve = 0; Ve < o; Ve++, Et += q)
            K($t, Et, Ue, Ve * me);
          return $t.set(et, Et), $t;
        }
      } finally {
        vr(ye.st, Ie, B, Y, re, xe, Fe, je, Ee, Ce, Ne, ze, Ze, Xe, Ue, De, tt, et), L && vr(T), S || vr(_e);
      }
    },
    verify: (V, O, W, te = {}) => {
      te = ap(te, Gv);
      const { externalMu: S = !1 } = te;
      S ? sr(O, g, "mu") : sr(O, void 0, "msg"), sr(W, J, "publicKey"), sr(V, $, "signature");
      const L = Hv(V), T = L.subarray(0, x), B = x + o * q;
      let Y = 0;
      for (let Ne = 0; Ne < a; Ne++) {
        const ze = L[B + y + Ne];
        if (ze < Y || ze > y)
          return !1;
        for (let Ze = Y + 1; Ze < ze; Ze++)
          if (L[B + Ze] <= L[B + Ze - 1])
            return !1;
        Y = ze;
      }
      for (let Ne = Y; Ne < y; Ne++)
        if (L[B + Ne] !== 0)
          return !1;
      const re = new Int32Array(o * me);
      for (let Ne = 0; Ne < o; Ne++) {
        if (Z(re, Ne * me, L, x + Ne * q), $a(re, Ne * me, c - E))
          return !1;
        Pr(re, Ne * me);
      }
      const se = Wa(), ue = W.subarray(0, 32), ce = new Uint8Array(v);
      _s(se, W, null, null, ce);
      const ye = S ? O : new Uint8Array(g);
      S || _s(se, ce, O, null, ye);
      const Ie = new Int32Array(me);
      hp(se, T, p, Ie), Pr(Ie, 0);
      const _e = new Uint8Array(g + a * R);
      _e.set(ye, 0);
      const xe = new Float64Array(me), Fe = new Int32Array(me), je = new Int32Array(me), Ee = new Uint8Array(me);
      for (let Ne = 0, ze = 0, Ze = g; Ne < a; Ne++, Ze += R) {
        Jv(je, W, 32 + Ne * 320);
        for (let Ue = 0; Ue < me; Ue++)
          je[Ue] <<= gi;
        Pr(je, 0), xe.fill(0);
        for (let Ue = 0; Ue < o; Ue++)
          md(se, ue, Ue, Ne, xe, re, Ue * me);
        for (let Ue = 0; Ue < me; Ue++) {
          const De = je[Ue], tt = Ie[Ue], et = Math.imul(De, tt) - Math.imul(De * tt * b | 0, be) | 0, Je = xe[Ue] - et;
          Fe[Ue] = Je - (Je * b | 0) * be | 0;
        }
        wo(Fe, 0);
        const Xe = L[B + y + Ne];
        for (let Ue = ze; Ue < Xe; Ue++)
          Ee[L[B + Ue]] = 1;
        G(Fe, Ee, _e, Ze);
        for (let Ue = ze; Ue < Xe; Ue++)
          Ee[L[B + Ue]] = 0;
        ze = Xe;
      }
      const Ce = new Uint8Array(x);
      return _s(se, _e, null, null, Ce), x2(T, Ce);
    }
  });
  return Object.freeze({
    info: Object.freeze({ type: "ml-dsa" }),
    internal: _,
    securityLevel: k,
    keygen: _.keygen,
    lengths: _.lengths,
    getPublicKey: _.getPublicKey,
    sign: (V, O, W = {}) => {
      W = hd(W);
      const te = op(V, W.context), S = _.sign(te, O, {
        extraEntropy: W.extraEntropy,
        externalMu: !1
      });
      return vr(te), S;
    },
    verify: (V, O, W, te = {}) => (te = sp(te), sr(V, void 0, "signature"), _.verify(V, op(O, te.context), W, { externalMu: !1 })),
    prehash: (V) => {
      w2(V, k);
      const O = V;
      return Object.freeze({
        info: Object.freeze({ type: "hashml-dsa" }),
        securityLevel: k,
        lengths: _.lengths,
        keygen: _.keygen,
        getPublicKey: _.getPublicKey,
        sign: (W, te, S = {}) => {
          S = hd(S);
          const L = ip(O, W, S.context), T = _.sign(L, te, {
            extraEntropy: S.extraEntropy,
            externalMu: !1
          });
          return vr(L), T;
        },
        verify: (W, te, S, L = {}) => (L = sp(L), sr(W, void 0, "signature"), _.verify(W, ip(O, te, L.context), S, {
          externalMu: !1
        }))
      });
    }
  });
}
const hw = fw({
  ...Qv[3],
  CRH_BYTES: 64,
  TR_BYTES: 64,
  C_TILDE_BYTES: 48,
  securityLevel: 192
}), b2 = 6e5, S2 = "ML-DSA-65", E2 = new TextEncoder(), pp = (r) => crypto.getRandomValues(new Uint8Array(r));
async function C2(r, i) {
  const a = await crypto.subtle.importKey(
    "raw",
    E2.encode(r),
    "PBKDF2",
    !1,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: i, iterations: b2, hash: "SHA-256" },
    a,
    { name: "AES-GCM", length: 256 },
    !1,
    ["encrypt", "decrypt"]
  );
}
async function pw(r) {
  const i = pp(16), a = pp(12), o = await C2(r, i), c = {};
  for (const y of Lo)
    if (y.name === "Solana") {
      const { secretKey: g, publicKey: v } = kv.keygen();
      c[y.name] = Mm.encode(
        new Uint8Array([...g, ...v])
      ), g.fill(0);
    } else {
      const g = Av.utils.randomSecretKey();
      c[y.name] = px.encode(g), g.fill(0);
    }
  const d = hw.keygen();
  c[S2] = ko.encode(d.secretKey), d.secretKey.fill(0);
  const p = E2.encode(JSON.stringify(c)), m = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: a },
    o,
    p
  );
  return p.fill(0), JSON.stringify({
    format: "eukleia-test-only-v1",
    kdf: "PBKDF2-SHA256",
    iterations: b2,
    cipher: "AES-256-GCM",
    salt: ko.encode(i),
    iv: ko.encode(a),
    ciphertext: ko.encode(new Uint8Array(m))
  });
}
async function mw(r, i) {
  const a = JSON.parse(r);
  if (a.format !== "eukleia-test-only-v1") throw Error();
  const o = await C2(
    i,
    new Uint8Array(ko.decode(a.salt))
  ), c = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: new Uint8Array(ko.decode(a.iv)) },
    o,
    new Uint8Array(ko.decode(a.ciphertext))
  ), d = JSON.parse(new TextDecoder().decode(c));
  return new Uint8Array(c).fill(0), d;
}
function yw({ user: r }) {
  const i = "eukleia.test-keys.v1." + r, [a, o] = A.useState(() => {
    try {
      return !!localStorage.getItem(i);
    } catch {
      return !1;
    }
  }), c = A.useRef(null), [d, p] = A.useState("wallet"), [m, y] = A.useState("Solana"), [g, v] = A.useState(""), [x, k] = A.useState(""), [E, C] = A.useState(!1), [b, M] = A.useState(!1), F = d === "quantum" ? S2 : m, G = () => {
    v(""), k(""), M(!1), c.current?.querySelector("form")?.reset();
  };
  function H(R) {
    G(), p(R), c.current?.showModal();
  }
  A.useEffect(() => {
    if (!g) return;
    const R = () => v(""), J = setTimeout(R, 2e4);
    return window.addEventListener("blur", R), document.addEventListener("visibilitychange", R), () => {
      clearTimeout(J), window.removeEventListener("blur", R), document.removeEventListener("visibilitychange", R);
    };
  }, [g]);
  async function q(R) {
    R.preventDefault();
    const J = R.currentTarget, ne = new FormData(J), $ = String(ne.get("password"));
    if (k(""), !a && $ !== ne.get("repeat")) {
      k("Passwords do not match.");
      return;
    }
    C(!0);
    try {
      const Q = localStorage.getItem(i);
      if (a) {
        if (!Q) throw Error();
        const z = await mw(Q, $);
        if (!c.current?.open || document.hidden) return;
        if (d === "backup") {
          const K = URL.createObjectURL(
            new Blob([Q], { type: "application/json" })
          ), Z = document.createElement("a");
          Z.href = K, Z.download = "eukleia-test-keys.encrypted.json", Z.click(), setTimeout(() => URL.revokeObjectURL(K), 1e4), c.current.close();
        } else v(z[F]);
      } else {
        if (Q) {
          o(!0);
          return;
        }
        const z = await pw($);
        if (!c.current?.open) return;
        localStorage.getItem(i) || localStorage.setItem(i, z), o(!0), M(!0);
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
    /* @__PURE__ */ n.jsxs("button", { disabled: E, onClick: () => H("wallet"), children: [
      /* @__PURE__ */ n.jsx(eg, {}),
      "Wallet keys · ",
      Lo.length,
      " networks"
    ] }),
    /* @__PURE__ */ n.jsxs("button", { disabled: E, onClick: () => H("quantum"), children: [
      /* @__PURE__ */ n.jsx(ug, {}),
      "Post-quantum key"
    ] }),
    a && /* @__PURE__ */ n.jsxs("button", { disabled: E, onClick: () => H("backup"), children: [
      /* @__PURE__ */ n.jsx(Xy, {}),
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
            children: /* @__PURE__ */ n.jsx(Rt, {})
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx("small", { children: d === "quantum" ? "ML-DSA-65 · Standalone signing key. Not connected to trades or recovery." : d === "backup" ? "All test networks and ML-DSA-65. Restore in the app is not available yet." : "One independent test key per network. No real funds." }),
      b && /* @__PURE__ */ n.jsx("small", { role: "status", children: "Test keys created on this device." }),
      a && d === "wallet" && !g && /* @__PURE__ */ n.jsx(
        "select",
        {
          disabled: E,
          "aria-label": "Wallet network",
          value: m,
          onChange: (R) => y(R.target.value),
          children: Lo.map((R) => /* @__PURE__ */ n.jsx("option", { children: R.name }, R.id))
        }
      ),
      g ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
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
            value: g,
            onFocus: (R) => R.target.select()
          }
        ),
        /* @__PURE__ */ n.jsx("button", { onClick: () => v(""), children: "Hide key" })
      ] }) : /* @__PURE__ */ n.jsxs("form", { className: "ed-stack", onSubmit: q, children: [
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
        x && /* @__PURE__ */ n.jsx("small", { role: "alert", children: x }),
        /* @__PURE__ */ n.jsxs("button", { className: "ed-primary", disabled: E, children: [
          /* @__PURE__ */ n.jsx(P0, {}),
          E ? "Working…" : a ? d === "backup" ? "Download encrypted file" : "Reveal private test key" : "Create test keys"
        ] })
      ] })
    ] }) })
  ] });
}
const N2 = { BTC: 8253038, ETH: 1, BNB: 56, SOL: 792703809 }, T2 = Object.keys(N2), gw = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
function xw() {
  const [r, i] = A.useState([]), [a, o] = A.useState();
  return A.useEffect(() => {
    let c, d, p;
    async function m() {
      const x = new AbortController();
      c = x;
      const k = window.setTimeout(() => x.abort(), 9e3);
      try {
        const E = await fetch("https://api.coinbase.com/v2/exchange-rates?currency=USD", {
          signal: x.signal,
          cache: "no-store",
          referrerPolicy: "no-referrer"
        });
        if (!E.ok) throw new Error("Rates unavailable");
        const { data: C } = await E.json();
        if (C.currency !== "USD") throw new Error("Unexpected currency");
        const b = T2.map((M) => 1 / Number(C.rates[M]));
        x === c && i(b);
      } catch {
        x === c && i([]);
      } finally {
        clearTimeout(k);
      }
    }
    async function y() {
      const x = new AbortController();
      p = x;
      const k = window.setTimeout(() => x.abort(), 5e3), E = performance.now();
      try {
        const C = await fetch("style.css", {
          method: "HEAD",
          cache: "no-store",
          signal: x.signal
        });
        p === x && o(C.ok ? Math.round(performance.now() - E) : void 0);
      } catch {
        p === x && o(void 0);
      } finally {
        clearTimeout(k);
      }
    }
    function g() {
      c?.abort(), c = void 0, clearInterval(d), p?.abort(), p = void 0;
    }
    function v() {
      if (g(), !document.hidden && (i([]), location.protocol.startsWith("http"))) {
        const x = () => {
          y(), m();
        };
        x(), d = window.setInterval(x, 3e4);
      }
    }
    return v(), document.addEventListener("visibilitychange", v), () => {
      g(), document.removeEventListener("visibilitychange", v);
    };
  }, []), { prices: r, ping: a };
}
const vw = {
  X: /* @__PURE__ */ n.jsx("path", { d: "M3 3h5l13 18h-5zM21 3l-7.6 8.6M3 21l7.5-8.5" }),
  Telegram: /* @__PURE__ */ n.jsx("path", { d: "M2 11 22 3l-4 18-7-5-4 3v-6Zm5 2 10-6-6 9" }),
  Discord: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx("path", { d: "M9 5 5 6Q2 10 2 17l5 2 1-2q4 1 8 0l1 2 5-2q0-7-3-11l-4-1-1 2H10Z" }),
    /* @__PURE__ */ n.jsx("circle", { cx: "8.5", cy: "12.5", r: "1" }),
    /* @__PURE__ */ n.jsx("circle", { cx: "15.5", cy: "12.5", r: "1" })
  ] }),
  Docs: null
};
function ww({ active: r, openPresets: i }) {
  const { prices: a, ping: o } = xw();
  return /* @__PURE__ */ n.jsxs("footer", { className: "ed-status", "aria-label": "Connection and resources", children: [
    /* @__PURE__ */ n.jsxs("button", { className: "ed-preset-link", "aria-label": "Trade presets · P" + (r + 1), "aria-haspopup": "dialog", onClick: i, children: [
      /* @__PURE__ */ n.jsx(rc, {}),
      /* @__PURE__ */ n.jsx("span", { children: "Presets" }),
      /* @__PURE__ */ n.jsxs("b", { children: [
        "P",
        r + 1
      ] })
    ] }),
    /* @__PURE__ */ n.jsx("div", { className: "ed-quotes", "aria-label": "Coinbase USD prices", title: "Coinbase · USD market prices · Demo trades use simulated prices", children: T2.map((c, d) => /* @__PURE__ */ n.jsxs("span", { children: [
      /* @__PURE__ */ n.jsx("img", { src: "relay-chains/" + N2[c] + ".webp", alt: c, title: c }),
      Number.isFinite(a[d]) && a[d] > 0 ? gw.format(a[d]) : "—"
    ] }, c)) }),
    /* @__PURE__ */ n.jsxs("span", { title: "HTTP response time to Eukleia", "data-ready": o !== void 0, children: [
      /* @__PURE__ */ n.jsx(dg, {}),
      /* @__PURE__ */ n.jsx("span", { className: "ed-status-label", children: "Ping" }),
      o ?? "—",
      " ms"
    ] }),
    /* @__PURE__ */ n.jsx("div", { className: "ed-resources", children: Object.entries(vw).map(([c, d]) => /* @__PURE__ */ n.jsxs("button", { type: "button", "aria-label": c + " · Coming soon", "aria-disabled": "true", title: c + " · Coming soon", children: [
      d ? /* @__PURE__ */ n.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round", strokeLinecap: "round", "aria-hidden": "true", children: d }) : /* @__PURE__ */ n.jsx($y, {}),
      c !== "X" && /* @__PURE__ */ n.jsx("span", { className: d ? "ed-status-label" : "", children: c })
    ] }, c)) })
  ] });
}
const M2 = 1797279419187, or = {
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
}, kw = { "bnbchain.org": "2020-01-13T02:45:58.319Z", "superinuofficial.com": "2026-10-07T21:30:45Z", "penguinonsol.com": "2026-01-23T01:32:41Z", "solana.com": "1993-04-16T04:00:00Z", "sol.site": "2025-11-28T05:11:39.000Z", "perpsfun.live": "2026-12-11T06:19:52.339Z", "hyperfoundation.org": "2024-09-02T10:08:43.793Z", "tron.network": "2017-08-13T05:31:17.157Z", "xmasinu.com": "2026-11-22T04:59:49Z", "ethereum.org": "2013-11-27T20:51:15.816Z" }, jw = { solana: { name: "Solana", bio: "The high performance network powering internet capital markets, payments, AI agents, stocks, memes, and crypto apps.", joined: "Thu Jan 11 05:47:40 +0000 2018", followers: 4211754, following: 3781, verified: !0, avatar: "network-marks/x-solana.jpg", banner: "network-marks/x-banner.jpg" }, trondao: { name: "TRON DAO", bio: "TRON is dedicated to building the infrastructure for a decentralized internet. 🌐", joined: "Sun Aug 06 16:20:28 +0000 2017", followers: 1750244, following: 427, avatar: "network-marks/x-trondao.jpg" }, trylendr: { name: "Lendr", bio: "P2P lending for your assets. Borrow USDC against what you hold or lend on terms you set.", joined: "Sun Nov 22 19:19:09 +0000 2026", followers: 888, following: 1, avatar: "network-marks/x-trylendr.jpg" }, xmasinu_: { name: "xmas inu", bio: `christmas is approaching
dog has been notified
he must do the christmas`, joined: "Thu Nov 19 20:36:24 +0000 2026", followers: 1815, following: 14, avatar: "network-marks/x-xmasinu_.jpg" }, bnbchain: { name: "BNB Chain", bio: "The blockchain with superior distribution and deep liquidity, built for global markets and the next billion users.", joined: "Wed Oct 17 06:59:23 +0000 2018", followers: 3870929, following: 565, avatar: "network-marks/x-bnbchain.jpg" }, ethereum: { name: "Ethereum", bio: "The universal platform for crypto, blockchain apps, stablecoins & decentralized tech. An account about the Ethereum ecosystem maintained by @ethereumfndn.", joined: "Sun Jan 26 19:15:24 +0000 2014", followers: 4532779, following: 0, avatar: "network-marks/x-ethereum.jpg" }, superinuog: { name: "Super Inu official", bio: `DEW9dSN6QpWyNthphCpMmAbZP1Q4cEKR9xQXAri98WDP

community run only - no dev team 

https://t.co/58kjbILpff

official community page`, joined: "Wed Jan 12 02:38:39 +0000 2022", followers: 6129, following: 9, avatar: "network-marks/x-superinuog.jpg" }, hyperliquidx: { name: "Hyperliquid", bio: "Infrastructure to house all finance. Trade crypto, commodities, indices, FX, and real-world assets onchain, 24/7. Not directed at UK persons.", joined: "Wed May 18 20:16:31 +0000 2022", followers: 445946, following: 9, avatar: "network-marks/x-hyperliquidx.jpg" }, perpsfun_: { name: "PerpsFun", bio: "Launch it. Perp it.", joined: "Fri Dec 11 15:36:51 +0000 2026", followers: 21, following: 6, avatar: "network-marks/x-perpsfun_.jpg" } }, L2 = {
  domains: kw,
  profiles: jw
}, bw = { slot: 481820715, cashback: !1, fees: { account: "88zQieh6AaHkTtN4iCSAhMickeVc8pvuZQzWa6Z7uUia", slot: 481820715, authority: "8Ffaw6vuMJJiCjk9CAiJa6s3LFBG6JY4YUVS9fnmJcfH", locked: !0, shares: [{ address: "3q9FMwUWWgu17cAXsHeyztqZCw3Ebbyr5BezFapL6wbL", percent: 60 }, { address: "8vmFPwgT5EUoAXphFj9mdctFMtxF1oCDVyx9nFB9UAqK", percent: 20 }, { address: "G9b6xFcKvCV5QdXepVZdKTJBYVBz6MXFj9qZ5WgaPJ85", percent: 20 }] } }, Sw = { slot: 481820715, cashback: !1, fees: { account: "4nQnozuJkPySWdMpG4Wmp9NypEdUndZf52kVZo4LbCpM", slot: 481820715, authority: "3nuSMMJd8BZivtGwweLYvCTbb7UMQkAdQ7mL57p9nprZ", locked: !0, shares: [{ address: "3QmJd2ripq9D12BaR8RWkkf5jxgg7BZebNkgcuLFfrwh", percent: 20, charity: "52mxtn9fH8bHvC3vKZDGeiaUrXMmtNjFYfpNDEXtu3qw" }, { address: "71UnxkLKcsokc3W4qvEoDkrQzvkrBVkViqRbmG6GgjxJ", percent: 20, charity: "8YgkYRuVEa1e7xMtqNn3nxPdJLANzSpqyPQcRng8ZRPN" }, { address: "813zyRZ2FRyqZKJSviuAt5AzM7UYPgKZNUSvz8ExhVoi", percent: 20, charity: "HgP54BdvKj5YeEcYCgLpFRsd9YSdiP2cETemqzdAjJ6s" }, { address: "HCSQLooMZZxjzQ3kmkhDRov79YGGdzWUeTQUtF2DWf8z", percent: 20, charity: "BmRnm3KM2jDneyKw1YqWCMhynAiyS2vktoHaeqkzLkx4" }, { address: "J2b16EXbw1JiBxHfAmfzM96p3d7HWvcJMzyW2Mid1pZY", percent: 20, charity: "AxxQd2psMbHT54vaMwezNY6VMNvtLJarLULtFXnc8VRj" }] } }, Ew = {
  "8Jx8AAHj86wbQgUTjGuj6GTTL5Ps3cqxKRTvpaJApump": { slot: 481820715, cashback: !1, fees: { account: "6gBffATSJWZUJZc8GdFCEZYvBmofg1ZEKG3P6o9csrQo", slot: 481820715, authority: "5mDpxjycX4Q5T3dmq2rCZoiKj8mrKpoKzEzBBp8XtbTf", locked: !1, shares: [{ address: "5mDpxjycX4Q5T3dmq2rCZoiKj8mrKpoKzEzBBp8XtbTf", percent: 100 }] } },
  "4jfRNGVvZCCe98hWLPtizGxMAGrCDCVgLzdBHgM2pump": { slot: 481820715, cashback: !1 },
  "9vv3fTog9tHyUV14QyxoRf1zT8WaerH7pLfCbYj6pump": { slot: 481820715, cashback: !1, fees: { account: "DHPC6h1S7PAoeKZGCG9D7J2pP9R1BCZaDFrCg8i2ZY1m", slot: 481820715, authority: "9XqmRCfUVGUgDuWP4sJioT2gRe1748AMN8vwchsYrHX4", locked: !0, shares: [{ address: "35irJZY2yb5KDm6JY2bvUB6CARo7k2F8gSzcM1PF66hu", percent: 100 }] } },
  HRfv4uMRqZXVu77BCwDRdMcwyX97jS5SjJbyjLozsB8k: bw,
  FbEkWz4Eyvz4p7Fute3nudkZ11LNMtDzzvq95DL9pump: Sw
}, yd = { m5: "5m", h1: "1h", h6: "6h", h24: "24h" }, Cw = [
  { token: "SOL", name: "Nova", value: 3777.15, entryCap: 148e8, pnl: 128.08 },
  { token: "SOL", name: "Mira", value: 3348.83, entryCap: 208e8, pnl: 62.47 },
  { token: "SOL", name: "River", value: 1332.63, entryCap: 275e8, pnl: 22.97 },
  { token: "HYPE", name: "Mira", value: 1270, entryCap: 161e8, pnl: -8.44 },
  { token: "ETH", name: "River", value: 5630, entryCap: 151e9, pnl: 16.63 },
  { token: "BNB", name: "Kai", value: 4270, entryCap: 56e9, pnl: 3.87 }
], Nw = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }), Bd = new Intl.NumberFormat("en-US", { notation: "compact", maximumSignificantDigits: 3 }), As = (r, i = "") => r == null || !Number.isFinite(r) ? "—" : i + Bd.format(r), ac = (r) => r.slice(0, 5) + "..." + r.slice(-4), gl = (r) => new Date(r).toLocaleString(void 0, {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  timeZoneName: "short"
});
function lf(r) {
  const i = Math.max(0, (Date.now() - r) / 1e3);
  for (const [a, o] of Object.entries({ y: 31536e3, mo: 2592e3, d: 86400, h: 3600, m: 60 }))
    if (i >= o) return Math.floor(i / o) + a;
  return Math.floor(i) + "s";
}
function Cl(r) {
  try {
    const i = new URL(r || "");
    return i.protocol === "https:" ? i.href : void 0;
  } catch {
    return;
  }
}
function zt({ href: r, title: i, children: a }) {
  return /* @__PURE__ */ n.jsx("a", { href: Cl(r), "aria-label": i, title: i, target: "_blank", rel: "noopener noreferrer", children: a });
}
function Is({ label: r, trigger: i, children: a, href: o, onTrigger: c }) {
  const d = A.useRef(null), p = A.useRef(null), [m, y] = A.useState(!1), g = A.useRef();
  return A.useLayoutEffect(() => {
    if (!m) return;
    const v = d.current, x = p.current;
    function k() {
      const b = v.getBoundingClientRect();
      if (x.querySelector(".et-post") && b.right + x.offsetWidth + 14 < innerWidth) {
        x.style.left = b.right + 6 + "px", x.style.top = Math.max(8, Math.min(innerHeight - x.offsetHeight - 8, b.top - 24)) + "px";
        return;
      }
      const F = v.closest(".et-holders") && b.left > x.offsetWidth + 16;
      if (x.style.left = Math.max(8, Math.min(innerWidth - x.offsetWidth - 8, F ? b.left - x.offsetWidth - 6 : b.right - x.offsetWidth * 0.6)) + "px", F) {
        x.style.top = Math.max(8, Math.min(innerHeight - x.offsetHeight - 8, b.top + (b.height - x.offsetHeight) / 2)) + "px";
        return;
      }
      x.style.top = (b.bottom + x.offsetHeight + 10 <= innerHeight ? b.bottom + 5 : Math.max(8, b.top - x.offsetHeight - 5)) + "px";
    }
    function E(b) {
      v.contains(b.target) || y(!1);
    }
    function C(b) {
      b.key === "Escape" && (y(!1), v.querySelector("button,a")?.focus());
    }
    return x.popover = "manual", x.showPopover?.(), k(), window.addEventListener("resize", k), document.addEventListener("scroll", E, !0), document.addEventListener("pointerdown", E, !0), document.addEventListener("keydown", C), () => {
      clearTimeout(g.current), window.removeEventListener("resize", k), document.removeEventListener("scroll", E, !0), document.removeEventListener("pointerdown", E, !0), document.removeEventListener("keydown", C);
    };
  }, [m]), /* @__PURE__ */ n.jsxs(
    "div",
    {
      ref: d,
      className: "et-popup",
      onPointerEnter: (v) => {
        v.pointerType === "mouse" && (clearTimeout(g.current), y(!0));
      },
      onPointerLeave: (v) => {
        v.pointerType === "mouse" && (g.current = window.setTimeout(() => y(!1), 220));
      },
      onBlur: (v) => {
        v.currentTarget.contains(v.relatedTarget) || y(!1);
      },
      children: [
        o ? /* @__PURE__ */ n.jsx(
          "a",
          {
            href: Cl(o),
            "aria-label": r,
            "aria-expanded": m,
            target: "_blank",
            rel: "noopener noreferrer",
            onClick: (v) => {
              !m && v.detail && !matchMedia("(hover:hover)").matches && (v.preventDefault(), y(!0));
            },
            children: i
          }
        ) : /* @__PURE__ */ n.jsx("button", { "aria-label": r, "aria-expanded": m, onClick: (v) => {
          c?.(), y(v.detail === 0 || !matchMedia("(hover:hover)").matches ? !m : !0);
        }, children: i }),
        m && /* @__PURE__ */ n.jsx("div", { ref: p, className: "et-menu", onClick: (v) => {
          v.target.closest("a,button") && y(!1);
        }, children: a })
      ]
    }
  );
}
const Tw = Ew, Va = L2.domains, mp = L2.profiles;
function Mw({ url: r }) {
  const i = new URL(r).hostname.replace(/^www\./, ""), a = Object.keys(Va).find((o) => i === o || i.endsWith("." + o)) || i;
  return /* @__PURE__ */ n.jsx(Is, { label: "Website", href: r, trigger: /* @__PURE__ */ n.jsx(gc, {}), children: /* @__PURE__ */ n.jsxs("div", { className: "et-domain", children: [
    /* @__PURE__ */ n.jsxs("b", { children: [
      a,
      Va[a] && /* @__PURE__ */ n.jsx("time", { title: gl(Date.parse(Va[a])), children: lf(Date.parse(Va[a])) })
    ] }),
    /* @__PURE__ */ n.jsx(zt, { title: r, href: r, children: r })
  ] }) });
}
function Lw({ url: r }) {
  const i = r.match(/^https:\/\/(?:www\.)?(?:x|twitter)\.com\/([\w]{1,15})\/?(?:[?#].*)?$/i)?.[1];
  if (!i) return /* @__PURE__ */ n.jsx(zt, { href: r, title: "View community", children: /* @__PURE__ */ n.jsx(Mo, {}) });
  const a = Object.hasOwn(mp, i.toLowerCase()) ? mp[i.toLowerCase()] : void 0;
  return /* @__PURE__ */ n.jsx(Is, { label: "View profile", href: r, trigger: /* @__PURE__ */ n.jsx(uc, {}), children: /* @__PURE__ */ n.jsxs("div", { className: "et-profile", children: [
    a?.banner && /* @__PURE__ */ n.jsx("img", { className: "et-banner", src: a.banner, alt: "" }),
    /* @__PURE__ */ n.jsxs("div", { children: [
      a && /* @__PURE__ */ n.jsx("img", { className: "et-avatar", src: a.avatar, alt: "" }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsxs("b", { children: [
          a?.name,
          a?.verified && /* @__PURE__ */ n.jsx(Co, {})
        ] }),
        "@",
        i
      ] }),
      /* @__PURE__ */ n.jsx("img", { src: "shorts/social/x.svg", alt: "X" })
    ] }),
    a && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      /* @__PURE__ */ n.jsx("p", { children: a.bio }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx(Hp, {}),
        " Joined ",
        new Date(a.joined).toLocaleString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })
      ] }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx("b", { children: Bd.format(a.following) }),
        " Following ",
        /* @__PURE__ */ n.jsx("b", { children: Bd.format(a.followers) }),
        " Followers"
      ] })
    ] }),
    /* @__PURE__ */ n.jsx(zt, { href: r, title: "See profile on X", children: "See profile on X" })
  ] }) });
}
const Rw = {
  Xs3eBt7uRfJX8QUs4suhyU8p2M6DoUDrJyWBa8LLZsg: "amznx.webp",
  Xsc9qvGR1efVDFGLrVsmkzv3qi45LTBjeUKSPmx9qEh: "nvdax.webp"
};
function _w({ quote: r, markets: i, trade: a }) {
  const o = Rw[r.address], c = i.findIndex((x) => or[x.id]?.address === r.address), d = i[c], [p, m] = A.useState();
  if (A.useEffect(() => {
    if (d || o) return;
    const x = new AbortController();
    return fetch("https://lite-api.jup.ag/tokens/v2/search?query=" + encodeURIComponent(r.address), { signal: x.signal }).then((k) => k.json()).then((k) => {
      const E = k.find((C) => C.id === r.address);
      E?.launchpad === "pump.fun" && m(Cl(E.icon));
    }).catch(() => {
    }), () => x.abort();
  }, [d, o, r.address]), o) return /* @__PURE__ */ n.jsx(zt, { title: "Paired with " + r.name, href: "https://solscan.io/token/" + r.address, children: /* @__PURE__ */ n.jsx("img", { className: "et-quote", src: "network-marks/" + o, alt: r.symbol }) });
  const y = d ? "network-marks/" + d.icon : p;
  if (!y) return null;
  const g = "Open $" + (d?.id ?? r.symbol), v = /* @__PURE__ */ n.jsx("img", { className: "et-quote", src: y, alt: r.symbol });
  return d ? /* @__PURE__ */ n.jsx("button", { title: g, "aria-label": g, onClick: () => a(c), children: v }) : /* @__PURE__ */ n.jsx(zt, { title: g, href: "https://pump.fun/coin/" + r.address, children: v });
}
const Aw = {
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
function zw({ fees: r, copy: i }) {
  const a = "https://solscan.io/account/", o = r.shares.find((m) => m.githubId), c = r.shares.some((m) => m.charity), d = /* @__PURE__ */ n.jsx("img", { className: "et-git", src: "network-marks/git.svg", alt: "GitHub" }), p = (m) => m.github ? "https://github.com/" + m.github : "https://api.github.com/user/" + m.githubId;
  return /* @__PURE__ */ n.jsx(Is, { label: "Fee Authority", trigger: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    c && /* @__PURE__ */ n.jsx(Hn, { fill: "currentColor" }),
    o && /* @__PURE__ */ n.jsxs("span", { className: "et-git-tag", children: [
      d,
      o.github || o.githubId
    ] }),
    !c && !o && /* @__PURE__ */ n.jsx(Vy, {})
  ] }), children: /* @__PURE__ */ n.jsxs("div", { className: "et-fees", children: [
    o && /* @__PURE__ */ n.jsxs(zt, { href: p(o), title: "GitHub", children: [
      d,
      " GitHub · ",
      o.percent.toFixed(2),
      "% of creator fees → ",
      o.github || o.githubId,
      " ",
      /* @__PURE__ */ n.jsx(Ed, {})
    ] }),
    /* @__PURE__ */ n.jsxs(zt, { href: a + r.account, title: "Pump fee sharing · Solana slot " + r.slot, children: [
      "Fee Authority ",
      /* @__PURE__ */ n.jsx(Ed, {})
    ] }),
    /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsx(Zy, {}),
      ac(r.authority),
      /* @__PURE__ */ n.jsx(zt, { href: a + r.authority, title: r.authority, children: /* @__PURE__ */ n.jsx(ns, {}) })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsx(rg, {}),
      r.locked ? "Locked" : "Unlocked",
      /* @__PURE__ */ n.jsx("small", { children: "Status" })
    ] }),
    "Shares",
    r.shares.map((m) => {
      const y = m.charity && Aw[m.address];
      return /* @__PURE__ */ n.jsxs("div", { children: [
        m.githubId && /* @__PURE__ */ n.jsx("img", { className: "et-recipient", src: "https://avatars.githubusercontent.com/u/" + m.githubId + "?s=64", alt: "" }),
        y ? /* @__PURE__ */ n.jsx(zt, { title: y.name, href: y.site, children: /* @__PURE__ */ n.jsx("img", { className: "et-charity-logo", src: y.logo, alt: "" }) }) : m.charity && /* @__PURE__ */ n.jsx(zt, { title: "Donation campaign", href: a + m.charity, children: /* @__PURE__ */ n.jsx(f1, {}) }),
        /* @__PURE__ */ n.jsxs("span", { children: [
          m.name || m.github || (m.charity ? y ? /* @__PURE__ */ n.jsx("a", { className: "et-charity-name", href: y.site, target: "_blank", rel: "noopener noreferrer", title: y.name, children: y.name }) : "Charity" : ac(m.address)),
          m.charity && /* @__PURE__ */ n.jsxs("button", { title: "Copy address", onClick: () => i(m.address), children: [
            /* @__PURE__ */ n.jsx(Hn, { fill: "currentColor" }),
            ac(m.address),
            /* @__PURE__ */ n.jsx(tc, {})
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
        y && /* @__PURE__ */ n.jsx(zt, { title: "Donation campaign", href: a + m.charity, children: /* @__PURE__ */ n.jsx(f1, {}) }),
        m.githubId ? /* @__PURE__ */ n.jsx(zt, { href: p(m), title: "GitHub", children: d }) : /* @__PURE__ */ n.jsx(zt, { href: a + m.address, title: m.address, children: /* @__PURE__ */ n.jsx(ns, {}) })
      ] }, m.address);
    })
  ] }) });
}
function Bw({ url: r }) {
  const i = r.match(/^https:\/\/(?:www\.)?(?:x|twitter)\.com\/[^/]+\/status\/(\d+)/i)?.[1];
  return i ? /* @__PURE__ */ n.jsx(Pw, { id: i, url: r }, i) : /* @__PURE__ */ n.jsx(Lw, { url: r });
}
function Pw({ id: r, url: i }) {
  const a = Number(BigInt(r) >> 22n) + 1288834974657, [o, c] = A.useState(Date.now);
  A.useEffect(() => {
    const m = setInterval(() => c(Date.now()), 3e4);
    return () => clearInterval(m);
  }, []);
  const d = (o - a) / 36e5, p = d < 1 ? "var(--et-green)" : d < 24 ? "var(--ed-save)" : "var(--et-red)";
  return /* @__PURE__ */ n.jsx(Is, { label: "View post", trigger: /* @__PURE__ */ n.jsx(Qy, { color: p }), children: /* @__PURE__ */ n.jsxs("div", { className: "et-post", children: [
    r === "2132048625702474105" ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      /* @__PURE__ */ n.jsxs("div", { className: "et-post-author", children: [
        /* @__PURE__ */ n.jsx("img", { src: "network-marks/nubsvault.jpg", alt: "" }),
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsxs("b", { children: [
            "nubs (spirit/acc) ",
            /* @__PURE__ */ n.jsx(Co, {})
          ] }),
          /* @__PURE__ */ n.jsx(zt, { href: "https://x.com/nubsvault", title: "View profile", children: "@nubsvault" })
        ] }),
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx("img", { src: "shorts/social/x.svg", alt: "X" }),
          /* @__PURE__ */ n.jsx("time", { style: { color: p }, children: lf(a) })
        ] })
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "et-post-stats", children: [
        /* @__PURE__ */ n.jsx(Hp, {}),
        " Joined May 2025 ",
        /* @__PURE__ */ n.jsx("b", { children: "1.32K" }),
        " followers"
      ] }),
      /* @__PURE__ */ n.jsx("p", { children: "i am not uploading a picture of my identity just to download and upload open weight models, that is stupid" }),
      /* @__PURE__ */ n.jsx("p", { children: "so i put qwen on the fastest decentralized network there is (solana)" }),
      /* @__PURE__ */ n.jsx("p", { children: "the actual weights are on chain and you can run them in your browser here" }),
      /* @__PURE__ */ n.jsx(zt, { href: "https://weights.sol.site/", title: "weights.sol.site", children: "weights.sol.site" }),
      /* @__PURE__ */ n.jsx(zt, { href: i, title: "Watch on X", children: /* @__PURE__ */ n.jsx("img", { className: "et-post-media", src: "network-marks/weights-post.jpg", alt: "Video preview" }) }),
      /* @__PURE__ */ n.jsxs("div", { className: "et-post-stats", title: gl(a), children: [
        new Date(a).toLocaleString("en-US", { hour: "numeric", minute: "2-digit", month: "short", day: "numeric", year: "numeric" }),
        /* @__PURE__ */ n.jsx(No, {}),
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
          /* @__PURE__ */ n.jsx(So, {}),
          " 54"
        ] }),
        /* @__PURE__ */ n.jsxs("span", { children: [
          /* @__PURE__ */ n.jsx(To, { fill: "currentColor" }),
          " 73"
        ] })
      ] })
    ] }) : /* @__PURE__ */ n.jsx("iframe", { title: "X post", src: "https://platform.twitter.com/embed/Tweet.html?theme=dark&dnt=true&id=" + r }),
    /* @__PURE__ */ n.jsx(zt, { href: i, title: "Read more on X", children: "Read more on X" })
  ] }) });
}
function Dw({ prices: r }) {
  const i = Math.min(...r), a = Math.max(...r) - i || 1, o = r.map((c, d) => d * 90 / (r.length - 1) + "," + (37 - (c - i) / a * 34)).join(" ");
  return /* @__PURE__ */ n.jsxs("svg", { className: "ed-sparkline", viewBox: "0 0 90 40", "data-up": r.at(-1) >= r[0], "aria-label": "Price history", children: [
    /* @__PURE__ */ n.jsx("polygon", { points: "0,40 " + o + " 90,40", fill: "currentColor", opacity: ".1" }),
    /* @__PURE__ */ n.jsx("polyline", { points: o, fill: "none", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.6" })
  ] });
}
const Ow = Object.fromEntries(Object.entries(or).map(([r, i]) => [r, { pool: i.pool, updated: "captured" in i ? i.captured : M2 }]));
async function Iw(r, i) {
  const { address: a } = or[r], o = "https://api.gopluslabs.io/api/v1/", c = r === "TRX" ? "https://apilist.tronscanapi.com/api/token_trc20?contract=" + a : r === "SOL" ? o + "solana/token_security?contract_addresses=" + a : r === "ETH" || r === "BNB" ? o + "token_security/" + (r === "ETH" ? 1 : 56) + "?contract_addresses=" + a : null;
  if (!c) return;
  const d = await fetch(c, i);
  if (!d.ok) return;
  const p = await d.json(), m = r === "TRX" ? p.trc20_tokens?.find((y) => y.contract_address === a)?.holders_count : p.result?.[r === "SOL" ? a : a.toLowerCase()]?.holder_count;
  if (m != null && Number.isSafeInteger(+m) && +m >= 0)
    return { count: Number(m), updated: Date.now() };
}
function Fw() {
  const [r, i] = A.useState(Ow), [a, o] = A.useState({}), [c, d] = A.useState({});
  return A.useEffect(() => {
    const p = new AbortController(), m = { signal: p.signal, referrerPolicy: "no-referrer" };
    async function y(b) {
      const { chain: M, pool: F } = or[b], G = await fetch("https://api.dexscreener.com/latest/dex/pairs/" + M + "/" + F.pairAddress, m);
      if (!G.ok) return;
      const H = await G.json(), q = H.pair ?? H.pairs?.[0];
      q?.pairAddress !== F.pairAddress || q.chainId !== M || q.baseToken?.address !== F.baseToken.address || q.quoteToken?.address !== F.quoteToken.address || !q.txns || !q.volume || !q.priceChange || i((R) => ({ ...R, [b]: { pool: q, updated: Date.now() } }));
    }
    async function g() {
      const b = Object.keys(or).filter((q) => "launchpad" in or[q]), M = b.map((q) => or[q].address).join(","), F = await fetch("https://lite-api.jup.ag/tokens/v2/search?query=" + M, m);
      if (!F.ok) return;
      const G = await F.json(), H = {};
      for (const q of b) {
        const R = G.find((J) => J.id === or[q].address)?.holderCount;
        R != null && Number.isSafeInteger(R) && R >= 0 && (H[q] = { count: R, updated: Date.now() });
      }
      o((q) => ({ ...q, ...H }));
    }
    async function v() {
      const b = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=solana,ethereum,binancecoin,tron,hyperliquid&sparkline=true&price_change_percentage=1h,24h", m);
      if (!b.ok) return;
      const M = await b.json();
      d(Object.fromEntries(M.map((F) => [F.symbol.toUpperCase(), F])));
    }
    function x() {
      if (!document.hidden)
        for (const b of Object.keys(or)) y(b).catch(() => {
        });
    }
    function k() {
      if (!document.hidden) {
        v().catch(() => {
        }), g().catch(() => {
        });
        for (const b of Object.keys(or))
          Iw(b, m).then((M) => {
            M && o((F) => ({ ...F, [b]: M }));
          }).catch(() => {
          });
      }
    }
    x(), k();
    const E = setInterval(x, 6e4), C = setInterval(k, 3e5);
    return () => {
      p.abort(), clearInterval(E), clearInterval(C);
    };
  }, []), { quotes: r, caps: c, holders: a };
}
function Uw(r) {
  const { indices: i, markets: a, hidden: o, trade: c, amount: d, setAmount: p, preset: m, choose: y, tell: g } = r, [v, x] = A.useState("h24"), [k, E] = A.useState(!1), [C, b] = A.useState(null);
  function M(z) {
    b((K) => K?.column !== z ? { column: z, ascending: !1 } : K.ascending ? null : { column: z, ascending: !0 });
  }
  const F = A.useRef(null), { quotes: G, caps: H, holders: q } = Fw();
  async function R(z) {
    try {
      await navigator.clipboard.writeText(z), g("Copied " + z);
    } catch {
      g("Clipboard unavailable");
    }
  }
  const J = ["Market Cap", "Liquidity", "Volume", "TXNS", "Holders"], ne = (z) => /* @__PURE__ */ n.jsxs(
    "button",
    {
      className: "et-metric",
      "aria-label": "Sort by " + z,
      "aria-pressed": C?.column === z,
      onClick: () => M(z),
      children: [
        z,
        C?.column === z ? /* @__PURE__ */ n.jsx("span", { children: C.ascending ? "↑" : "↓" }) : /* @__PURE__ */ n.jsx(Uy, {})
      ]
    },
    z
  ), $ = i.filter((z) => k || !o.includes(z)).map((z) => {
    const K = a[z], Z = K.id, de = or[Z], { pool: ae, updated: I } = G[Z], _ = H[Z], V = _?.sparkline_in_7d?.price?.slice(-25), O = ae.txns[v], W = de.reverse ? O?.sells : O?.buys, te = de.reverse ? O?.buys : O?.sells, S = "launchpad" in de ? ae.priceChange[v] : v === "h24" ? _?.price_change_percentage_24h_in_currency ?? de.nativeChange.h24 : v === "h1" ? _?.price_change_percentage_1h_in_currency ?? de.nativeChange.h1 : de.reverse ? void 0 : ae.priceChange[v], L = [
      ("launchpad" in de ? ae.marketCap : _?.market_cap) ?? de.marketCap,
      ae.liquidity?.usd,
      ae.volume[v],
      O && O.buys + O.sells,
      q[Z]?.count ?? de.holders
    ];
    return {
      i: z,
      asset: K,
      token: de,
      pool: ae,
      updated: I,
      buys: W,
      sells: te,
      stats: L,
      holderTime: q[Z]?.updated ?? ("captured" in de ? de.captured : M2),
      prices: V?.length === 25 ? V : de.prices,
      change: S
    };
  }).sort((z, K) => {
    const Z = J.indexOf(C?.column ?? "Volume"), de = z.stats[Z], ae = K.stats[Z];
    return de == null && ae == null ? 0 : de == null ? 1 : ae == null ? -1 : (de - ae) * (C?.ascending ? 1 : -1);
  }), Q = Number(d);
  return /* @__PURE__ */ n.jsxs("section", { className: "et", "aria-label": "Explore markets", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "et-tools", children: [
      /* @__PURE__ */ n.jsx("h2", { children: "Trending" }),
      r.network,
      /* @__PURE__ */ n.jsxs("span", { className: "et-pocket", children: [
        /* @__PURE__ */ n.jsx(vi, {}),
        /* @__PURE__ */ n.jsx("b", { children: r.cash }),
        " USDC"
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "et-periods", children: [
        Object.keys(yd).map((z) => /* @__PURE__ */ n.jsx("button", { "aria-pressed": v === z, onClick: () => x(z), children: yd[z] }, z)),
        /* @__PURE__ */ n.jsx("button", { title: "Trade presets", "aria-label": "Trade presets", onClick: r.edit, children: /* @__PURE__ */ n.jsx(Cd, {}) }),
        /* @__PURE__ */ n.jsx("button", { title: "Show hidden", "aria-label": "Show hidden", "aria-pressed": k, onClick: () => E(!k), children: k ? /* @__PURE__ */ n.jsx(wr, {}) : /* @__PURE__ */ n.jsx(hl, {}) })
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "et-quick", children: [
        /* @__PURE__ */ n.jsxs("span", { title: "Available demo USDC", children: [
          /* @__PURE__ */ n.jsx(vi, {}),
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
        [0, 1, 2].map((z) => /* @__PURE__ */ n.jsxs("button", { "aria-pressed": m === z, onClick: () => m === z ? r.edit() : y(z), children: [
          "P",
          z + 1
        ] }, z))
      ] })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "et-table", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "et-grid et-head", children: [
        /* @__PURE__ */ n.jsx("span", { children: "Pair Info" }),
        J.map(ne),
        /* @__PURE__ */ n.jsx("span", { children: "Action" })
      ] }),
      $.map(({ i: z, asset: K, token: Z, pool: de, prices: ae, stats: I, buys: _, sells: V, change: O, updated: W, holderTime: te }) => {
        const { id: S, name: L } = K, { address: T } = Z, B = de.baseToken.symbol + "/" + de.quoteToken.symbol, Y = !Z.reverse && de.info?.websites?.find((Ee) => Cl(Ee.url))?.url || Z.website, re = !Z.reverse && de.info?.socials?.find((Ee) => /^(twitter|x)$/i.test(Ee.type) && Cl(Ee.url))?.url || "https://x.com/" + Z.handle, se = "https://dexscreener.com/" + Z.chain + "/" + de.pairAddress, ue = Date.parse(Z.created), ce = "launchpad" in Z ? Z.launchpad : void 0, ye = ce === "pump.fun" ? "https://pump.fun/coin/" + T : "https://stonkfun.xyz/token/" + T, Ie = ce && de.quoteToken.symbol !== "SOL" ? de.quoteToken.symbol : K.underlying, _e = Tw[T], xe = Cw.filter((Ee) => Ee.token === S && r.following.includes(Ee.name)), Fe = encodeURIComponent(L), je = o.includes(z);
        return /* @__PURE__ */ n.jsxs("article", { className: "et-grid et-row", "aria-label": S, "data-hidden": je, children: [
          /* @__PURE__ */ n.jsxs("div", { className: "et-pair", children: [
            /* @__PURE__ */ n.jsxs("div", { className: "et-icon", children: [
              /* @__PURE__ */ n.jsx("button", { "aria-label": "Trade " + S, onClick: () => c(z), children: /* @__PURE__ */ n.jsx("img", { src: "network-marks/" + K.icon, alt: "" }) }),
              /* @__PURE__ */ n.jsx("button", { "aria-label": (je ? "Show " : "Hide ") + S, title: je ? "Show token" : "Hide token", onClick: () => r.hide(z), children: je ? /* @__PURE__ */ n.jsx(wr, {}) : /* @__PURE__ */ n.jsx(hl, {}) })
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "et-identity", children: [
              /* @__PURE__ */ n.jsxs("div", { className: "et-line", children: [
                /* @__PURE__ */ n.jsx("button", { className: "et-ticker", onClick: () => c(z), children: S }),
                /* @__PURE__ */ n.jsxs(Is, { label: "Copy " + L + " and show actions", onTrigger: () => R(L), trigger: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  /* @__PURE__ */ n.jsx("span", { children: L }),
                  /* @__PURE__ */ n.jsx(tc, {})
                ] }), children: [
                  /* @__PURE__ */ n.jsxs("button", { onClick: () => R(T), children: [
                    /* @__PURE__ */ n.jsx(tc, {}),
                    "Copy ",
                    ac(T)
                  ] }),
                  /* @__PURE__ */ n.jsxs("button", { onClick: () => R(L), children: [
                    /* @__PURE__ */ n.jsx(tc, {}),
                    "Copy ",
                    L
                  ] }),
                  /* @__PURE__ */ n.jsxs(zt, { href: "https://www.google.com/search?q=" + Fe, title: "Google for " + L, children: [
                    /* @__PURE__ */ n.jsx(gc, {}),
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
                ue && /* @__PURE__ */ n.jsx(Is, { label: "Age of " + S, trigger: lf(ue), children: /* @__PURE__ */ n.jsxs("div", { className: "et-date", children: [
                  "Launch date",
                  /* @__PURE__ */ n.jsx("b", { children: gl(ue) })
                ] }) }),
                Ie && /* @__PURE__ */ n.jsx(_w, { quote: de.quoteToken, markets: a, trade: c }, de.quoteToken.address),
                /* @__PURE__ */ n.jsx(Bw, { url: re }),
                /* @__PURE__ */ n.jsx(zt, { href: ce ? ye : se, title: ce ?? de.dexId + " · " + B, children: ce ? /* @__PURE__ */ n.jsx("img", { className: "et-pad", src: "network-marks/" + (ce === "pump.fun" ? "pill.png" : "stonk.svg"), alt: ce }) : /* @__PURE__ */ n.jsx(nc, {}) }),
                Y && /* @__PURE__ */ n.jsx(Mw, { url: Y }),
                _e?.cashback && /* @__PURE__ */ n.jsx(Is, { label: "Cashback", trigger: /* @__PURE__ */ n.jsx(i0, {}), children: /* @__PURE__ */ n.jsx("div", { className: "et-date", children: "Pump.fun cashback" }) }),
                _e?.fees && /* @__PURE__ */ n.jsx(zw, { fees: _e.fees, copy: R }),
                /* @__PURE__ */ n.jsx("button", { title: "Search for " + L, "aria-label": "Search for " + S, onClick: () => r.search(L), children: /* @__PURE__ */ n.jsx(ns, {}) })
              ] })
            ] }),
            /* @__PURE__ */ n.jsx(zt, { title: B + " · " + de.dexId + " · " + gl(W), href: se, children: /* @__PURE__ */ n.jsx(Dw, { prices: ae }) })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "et-stat", children: [
            ne("Market Cap"),
            As(I[0], "$"),
            /* @__PURE__ */ n.jsx("small", { "data-up": O == null ? void 0 : O >= 0, title: O == null ? "Pair change unavailable" : "Price change · " + yd[v], children: O == null ? "—" : (O > 0 ? "+" : "") + Number(O.toFixed(2)) + "%" })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "et-stat", children: [
            ne("Liquidity"),
            As(I[1], "$")
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "et-stat", children: [
            ne("Volume"),
            As(I[2], "$")
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "et-stat", children: [
            ne("TXNS"),
            As(I[3]),
            /* @__PURE__ */ n.jsxs("small", { children: [
              /* @__PURE__ */ n.jsx("span", { "data-up": "true", children: As(_) }),
              " / ",
              /* @__PURE__ */ n.jsx("span", { "data-up": "false", children: As(V) })
            ] })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "et-stat et-holders", children: [
            ne("Holders"),
            xe.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "et-holder-count", children: [
              /* @__PURE__ */ n.jsxs("span", { title: "Followed traders with demo positions", children: [
                /* @__PURE__ */ n.jsx(Mo, {}),
                xe.length
              ] }),
              /* @__PURE__ */ n.jsx(Is, { label: "Followed holders of " + S, trigger: /* @__PURE__ */ n.jsx("span", { className: "et-faces", children: xe.slice(0, 3).map((Ee) => /* @__PURE__ */ n.jsx("span", { children: r.avatar(Ee.name) }, Ee.name)) }), children: /* @__PURE__ */ n.jsx("div", { className: "et-positions", children: xe.map((Ee) => /* @__PURE__ */ n.jsxs("div", { children: [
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
                  /* @__PURE__ */ n.jsx("b", { children: Nw.format(Ee.value) }),
                  /* @__PURE__ */ n.jsxs("small", { "data-up": Ee.pnl >= 0, children: [
                    Ee.pnl >= 0 ? "▲" : "▼",
                    " ",
                    Math.abs(Ee.pnl).toFixed(2),
                    "%"
                  ] })
                ] })
              ] }, Ee.name)) }) })
            ] }),
            /* @__PURE__ */ n.jsxs("small", { title: I[4] == null ? "Holder count unavailable" : I[4].toLocaleString("en-US") + (ce ? " token holders · " : " wrapped token holders · ") + gl(te), children: [
              As(I[4]),
              " total"
            ] })
          ] }),
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              className: "ed-primary et-buy",
              title: "Demo · " + K.price + " USDC per " + S + " · Fee " + r.fee,
              "aria-label": "Quick buy " + S,
              onClick: () => {
                if (!Number.isFinite(Q) || Q < 0.01 || !F.current?.validity.valid) {
                  F.current?.focus(), g("Enter a USDC amount with up to two decimals");
                  return;
                }
                r.buy(z);
              },
              children: [
                /* @__PURE__ */ n.jsx(pg, {}),
                " Buy ",
                Number.isFinite(Q) ? Q : 0
              ]
            }
          )
        ] }, S);
      }),
      !$.length && /* @__PURE__ */ n.jsx("button", { className: "et-empty", onClick: () => E(!0), children: "Show hidden tokens" })
    ] })
  ] });
}
const af = [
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
], Hw = ["PENGUIN", "LENDR", "XMAS", "SI", "WEIGHTS", "PERPS", "WARREN"], Qe = [...af, ...Hw.map((r) => {
  const { pool: i } = or[r];
  return {
    id: r,
    name: i.baseToken.name,
    price: Number(i.priceUsd),
    change: i.priceChange.h24,
    icon: r === "WARREN" ? "warren.webp" : r === "WEIGHTS" ? "weights.png" : r.toLowerCase() + ".jpg"
  };
})], gd = (r) => r < af.length ? r : 0, Za = (r) => r > 0 && r < 0.01 ? "$" + r.toLocaleString("en-US", { maximumSignificantDigits: 5 }) : Jt(r), xd = {
  Explore: a0,
  Feed: Od,
  Shorts: r0,
  Trade: $p,
  Portfolio: vi,
  Messages: I0,
  Profile: uc
}, vd = ["Explore", "Feed", "Trade", "Shorts"], Ya = matchMedia("(max-width: 860px)"), Ga = matchMedia(
  "(max-width: 560px), (pointer: coarse) and (max-width: 960px) and (max-height: 520px)"
), cc = {
  Posts: Od,
  Shorts: r0,
  Top: cm,
  Communities: Mo,
  Trending: k0,
  Favorites: Nd,
  Positions: vi
}, qw = ["For You", "Following", "Communities"], Ka = {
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
}, R2 = ["Nova", "Mira"], $w = ["Nova", "River", "Mira"], yp = 3, Ww = {
  Posts: 205,
  Shorts: 280,
  Top: 190,
  Communities: 170,
  Trending: 170,
  Favorites: 185,
  Positions: 215
}, Vw = Object.keys(cc).filter((r) => r !== "Shorts"), zs = [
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
], en = (r) => r.id ?? r.author + "-" + r.text, gp = {
  id: "demo-reply-sol",
  thread: en(zs[0]),
  parent: en(zs[0]),
  author: "Kai",
  time: "1m",
  text: "I’d watch spot volume and see if $145 holds on a retest.",
  coin: -1,
  likes: 14,
  views: 182
}, Zw = [...new Set(zs.map((r) => r.author))].filter(
  (r) => !R2.includes(r)
), wd = [
  ["pnl", "30D PnL ($)"],
  ["feed", "Feed followers"],
  ["shorts", "Shorts followers"],
  ["win", "30D win rate (%)"]
], xp = {
  pnl: "Min 30D PnL ($)",
  win: "Min 30D win rate (%)",
  followers: "Min followers",
  members: "Min members"
}, Bs = [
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
], Yw = [tg, og, hg, Jy, Fy];
function Dr({ index: r, name: i }) {
  const a = Yw[r] ?? Mo;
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
const Gw = [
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
  author: Bs[r.community].name,
  official: !0,
  id: "group-" + r.community
}));
function Xa(r) {
  return r.author.toLowerCase().replace(/\s/g, "");
}
const Kw = {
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
}, Ps = ["1D", "7D", "30D", "All time"], vp = [
  { name: "Nova", values: [340, 4120, 12640, 82400] },
  { name: "Mira", values: [1270, 2910, 18310, 65200] },
  { name: "River", values: [-185, 5630, 9350, 110300] },
  { name: "Kai", values: [810, -420, 7050, 32900] }
], _2 = [
  { name: Bs[0].name, values: [8120, 18670, 92500, 382400] },
  { name: Bs[1].name, values: [3790, 25620, 104700, 345900] },
  { name: Bs[3].name, values: [2410, 14390, 34200, 273e3] },
  { name: Bs[4].name, values: [5130, 4200, 29500, 172e3] },
  { name: Bs[2].name, values: [-620, 21700, 78800, 457600] }
], Qa = [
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
function Xw({
  name: r,
  profit: i,
  period: a
}) {
  const o = r.charCodeAt(0) + a, c = Array.from({ length: 25 }, (d, p) => {
    const m = p / 24, y = Math.sin(Math.PI * m) * (0.18 * Math.sin(p * 0.68 + o) + 0.12 * Math.cos(p * 1.7 + o));
    return p * 3 + "," + (14 - Math.sign(i) * 16 * (m - 0.5 + y)).toFixed(1);
  });
  return /* @__PURE__ */ n.jsx(
    "svg",
    {
      className: "ed-sparkline",
      viewBox: "0 0 72 28",
      role: "img",
      "aria-label": r + " · " + Ps[a] + " PnL " + xl.format(i),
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
function wp({
  rows: r,
  period: i,
  members: a = !1
}) {
  return /* @__PURE__ */ n.jsxs("div", { children: [
    /* @__PURE__ */ n.jsxs("small", { children: [
      a ? "Top members" : "Top tokens",
      " · ",
      Ps[i],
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
            Xw,
            {
              name: o,
              profit: c[i],
              period: i
            }
          ),
          /* @__PURE__ */ n.jsx("em", { children: xl.format(c[i]) })
        ]
      },
      o
    )) : /* @__PURE__ */ n.jsx("small", { children: a ? "No rankings yet" : "No trades yet" })
  ] });
}
function Qw({
  assets: r,
  profit: i,
  period: a,
  group: o
}) {
  const c = r - i, d = Array.from({ length: 41 }, (x, k) => {
    const E = k / 40, C = Math.sin(Math.PI * E) * (Math.sin(k * 0.49 + o) + 0.55 * Math.cos(k * 1.6 + a) + 0.35 * Math.sin(k * 2.7 + o));
    return Math.round(
      c + i * E + C * Math.abs(i) * 0.18
    );
  }), p = Math.min(...d), m = Math.max(...d) - p || 1, y = d.map(
    (x, k) => (k ? "L" : "M") + k * 6 + " " + (49 - 44 * (x - p) / m).toFixed(1)
  ).join(" "), g = (x) => "$" + x.toLocaleString("en-US"), v = Ps[a] + " community assets from " + g(c) + " to " + g(r);
  return /* @__PURE__ */ n.jsxs("div", { className: "ed-assets", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "ed-overview-pnl", children: [
      /* @__PURE__ */ n.jsx("small", { children: "Community assets" }),
      /* @__PURE__ */ n.jsx("b", { children: g(r) })
    ] }),
    /* @__PURE__ */ n.jsxs(
      "svg",
      {
        role: "img",
        "aria-label": v,
        className: "ed-sparkline",
        viewBox: "0 0 240 54",
        preserveAspectRatio: "none",
        style: { color: i < 0 ? "#ff798f" : "#52e2b1" },
        children: [
          /* @__PURE__ */ n.jsx("title", { children: v }),
          /* @__PURE__ */ n.jsx("defs", { children: /* @__PURE__ */ n.jsxs("linearGradient", { id: "ed-assets-fill", x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ n.jsx("stop", { stopColor: "currentColor", stopOpacity: ".23" }),
            /* @__PURE__ */ n.jsx("stop", { offset: "1", stopColor: "currentColor", stopOpacity: ".01" })
          ] }) }),
          /* @__PURE__ */ n.jsx("path", { d: y + " V54 H0 Z", fill: "url(#ed-assets-fill)" }),
          /* @__PURE__ */ n.jsx(
            "path",
            {
              d: y,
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
function kp(r, i) {
  return [
    ..._2,
    ...i.map(({ name: a }) => ({ name: a, values: [0, 0, 0, 0] }))
  ].sort((a, o) => o.values[r] - a.values[r]);
}
const xl = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
  signDisplay: "exceptZero"
}), dl = [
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
function kd({
  index: r,
  mini: i = !1,
  scale: a = 1
}) {
  const o = Qe[r], c = Array.from({ length: 81 }, (p, m) => {
    const y = m / 80, g = Math.sin(m * 1.72 + r) * 5 + Math.cos(m * 0.38 * a) * 11 + Math.sin(m * 0.14 + r) * 14 + Math.cos(m * 4.2) * 4;
    return m * 5 + "," + (80 + Math.sign(o.change) * (42 - 84 * y) + g);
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
function hi({ i: r }) {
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
function Ja({ i: r }) {
  const i = Qe[r].change;
  return /* @__PURE__ */ n.jsxs("span", { style: { color: i > 0 ? "#52e2b1" : "#ff798f" }, children: [
    i > 0 ? "+" : "",
    i,
    "%"
  ] });
}
const jp = {
  lastActiveDay: 0,
  streak: 0,
  hiddenBalance: !1,
  seenActivity: -1,
  presets: Em,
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
  following: R2,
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
function bp({
  user: r,
  accountId: i,
  exit: a
}) {
  const o = i ? "eukleia.account.v1." + i : "eukleia.desk.v1." + r, [c, d] = A.useState(() => {
    try {
      const f = JSON.parse(localStorage.getItem(o) || "null");
      if (f && !f.costs && (f.costs = f.units.map((j) => j > 0 ? null : 0)), f?.units && (f.units = Qe.map((j, P) => f.units[P] ?? 0), f.costs = Qe.map((j, P) => f.costs[P] ?? (f.units[P] ? null : 0))), f && !f.panels && (f.right = !0, delete f.panelHeight), f?.panels?.includes("Shorts")) {
        const j = f.panels;
        f.splits = f.splits?.filter((P, le) => j[le] !== "Shorts") ?? [], f.panels = j.filter((P) => P !== "Shorts"), f.panels.length || (f.panels = ["Posts"]), f.views && delete f.views.Shorts;
      }
      return { ...jp, ...f };
    } catch {
      return jp;
    }
  });
  A.useEffect(() => {
    function f() {
      if (document.hidden) return;
      const j = /* @__PURE__ */ new Date(), P = Date.UTC(j.getFullYear(), j.getMonth(), j.getDate()) / 864e5;
      d(
        (le) => P === le.lastActiveDay ? le : {
          ...le,
          lastActiveDay: P,
          streak: P === le.lastActiveDay + 1 ? le.streak + 1 : 1
        }
      );
    }
    return f(), document.addEventListener("visibilitychange", f), window.addEventListener("focus", f), () => {
      document.removeEventListener("visibilitychange", f), window.removeEventListener("focus", f);
    };
  }, []);
  const [p, m] = A.useState(!1), y = E1(), [g, v] = A.useState("For You"), [x, k] = A.useState(N1 >= 0 ? "Shorts" : "Explore"), [E, C] = A.useState("Posts"), [b, M] = A.useState(0), [F, G] = A.useState(!1), [H, q] = A.useState("100"), [R, J] = A.useState(""), [ne, $] = A.useState(-1), [Q, z] = A.useState(), [K, Z] = A.useState(!1), de = A.useRef("Explore"), [ae, I] = A.useState(pl), [_, V] = A.useState(Math.max(0, N1)), [O, W] = A.useState("Nova"), te = [.../* @__PURE__ */ new Set([...c.messages.slice().reverse().map(
    (f) => typeof f == "string" ? "Nova" : f.recipient
  ), "Nova"])];
  function S(f, ...j) {
    const P = j.filter(
      (le) => !!le && le !== r && !We.includes(le)
    );
    return { ...f, recentContacts: [.../* @__PURE__ */ new Set([...P, ...f.recentContacts])].slice(0, 50) };
  }
  const L = [.../* @__PURE__ */ new Set([
    ...c.recentContacts,
    ...te,
    ...c.following,
    ...zs.map((f) => f.author),
    ...pl.flatMap((f) => f.author ? [f.author] : []),
    ...vp.map((f) => f.name)
  ])].filter((f) => f !== r), T = ae[_], B = T?.id, Y = T?.author, re = A.useRef(null), se = A.useRef([]);
  A.useEffect(() => {
    const f = se.current;
    return () => f.forEach((j) => URL.revokeObjectURL(j));
  }, []);
  function ue(f) {
    const j = [...ae];
    let P = -1;
    for (const le of Array.from(f)) {
      const ve = "short:" + le.name + ":" + le.size + ":" + le.lastModified;
      let Te = j.findIndex((He) => He.id === ve);
      if (Te < 0) {
        const He = URL.createObjectURL(le);
        se.current.push(He);
        const Be = le.name.replace(/\.[^.]+$/, ""), Ye = Be.match(/^@([\w.]+)\s+/), Ge = { id: ve, file: le, src: He, author: Ye?.[1], title: Be.slice(Ye?.[0].length ?? 0) };
        Te = j.push(Ge) - 1;
      }
      P < 0 && (P = Te);
    }
    P >= 0 && (I(j), V(P));
  }
  const [ce, ye] = A.useState(0), [Ie, _e] = A.useState(!0), [xe, Fe] = A.useState(0), [je, Ee] = A.useState(""), [Ce, Ne] = A.useState(""), ze = A.useRef(null), Ze = A.useRef(null);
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
  const [Xe, Ue] = A.useState(!1), [De, tt] = A.useState(Ga.matches), et = A.useRef(null);
  A.useEffect(() => {
    function f() {
      Ue(!1), Et(!1), tt(Ga.matches);
    }
    return Ga.addEventListener("change", f), () => Ga.removeEventListener("change", f);
  }, []);
  const Je = A.useRef(null), st = A.useRef(null), [$t, Et] = A.useState(!1), [Ve, at] = A.useState(!1), xt = A.useRef(null), wt = A.useRef(null);
  A.useEffect(() => {
    if (!Xe) return;
    function f(P) {
      const le = P.target;
      !wt.current?.contains(le) && !xt.current?.contains(le) && !et.current?.contains(le) && Ue(!1);
    }
    function j(P) {
      P.key === "Escape" && (Ue(!1), (et.current ?? xt.current)?.focus());
    }
    return document.addEventListener("pointerdown", f), document.addEventListener("focusin", f), document.addEventListener("keydown", j), () => {
      document.removeEventListener("pointerdown", f), document.removeEventListener("focusin", f), document.removeEventListener("keydown", j);
    };
  }, [Xe]);
  function rt(f) {
    Je.current?.close(), Et(!1), f === "Notifications" && d((j) => ({ ...j, seenActivity: j.history.length })), Xe && (Ue(!1), ze.current?.focus({ preventScroll: !0 })), f === "Shorts" && (x !== "Shorts" && (de.current = x), Z(!1)), k(f), J(""), ze.current?.scrollTo(0, 0);
  }
  function rs(f, j = !1) {
    const P = ae.findIndex((ve) => ve.id === f), le = ae[P];
    return le ? /* @__PURE__ */ n.jsxs("div", { className: "ed-row es-feed-card", children: [
      /* @__PURE__ */ n.jsxs(
        "button",
        {
          className: "ed-grow",
          "aria-label": "Open Short by @" + le.author,
          onClick: () => {
            V(P), rt("Shorts");
          },
          children: [
            /* @__PURE__ */ n.jsx("img", { src: le.thumbnail, alt: "" }),
            /* @__PURE__ */ n.jsxs("span", { children: [
              /* @__PURE__ */ n.jsxs("b", { children: [
                "Shorts · @",
                le.author
              ] }),
              /* @__PURE__ */ n.jsx("span", { children: le.title })
            ] }),
            /* @__PURE__ */ n.jsx(pi, { size: 18 })
          ]
        }
      ),
      j && /* @__PURE__ */ n.jsx("button", { "aria-label": "Remove Short", onClick: () => z(void 0), children: /* @__PURE__ */ n.jsx(Rt, { size: 18 }) })
    ] }) : null;
  }
  function ar(f) {
    M(f), G(!1), rt("Trade");
  }
  const [jr, tn] = A.useState(!1);
  function br(f) {
    d((j) => ({ ...j, active: f })), Ee("P" + (f + 1) + " selected");
  }
  Wg(c.presets, br);
  const qn = c.presets[c.active], [_n, cr] = A.useState("");
  function $n(f, j, P) {
    const le = qn[j ? "sell" : "buy"], ve = Math.round((Number(le.priority) + Number(le.tip)) * 100) / 100, Te = Qe[f], He = c.units[f], Be = j ? He * Te.price : Math.max(0, c.cash - ve), Ye = P >= 0.01 && (!j || P > ve) && P <= Be + 1e-8 && Number.isFinite(P);
    return { coin: f, sell: j, value: P, fees: le, fee: ve, m: Te, qty: He, max: Be, valid: Ye };
  }
  const ss = $n(b, F, Number(H)), { fees: nn, fee: mn, m: yn, qty: Fs, max: os, value: Kt, valid: ur } = ss;
  function Wn({ coin: f, sell: j, value: P, m: le, qty: ve, valid: Te, fee: He }) {
    if (!Te) {
      Ee("Check the amount and available demo balance");
      return;
    }
    const Be = (j ? -1 : 1) * P, Ye = (j ? "Sold " : "Bought ") + Jt(P) + " of " + le.id + " · P" + (c.active + 1) + " · Fee " + Jt(He);
    d({
      ...c,
      cash: Math.max(0, c.cash - Be - He),
      costs: c.costs.map((Ge, ut) => ut !== f ? Ge : j && ve - P / le.price <= 1e-9 ? 0 : Ge === null ? null : j ? Ge * (1 - P / (ve * le.price)) : Ge + P + He),
      units: c.units.map(
        (Ge, ut) => ut === f ? Math.max(0, Ge + Be / le.price) : Ge
      ),
      history: [Ye, ...c.history]
    }), Ee(Ye + " · Demo");
  }
  const An = c.units.reduce(
    (f, j, P) => f + j * Qe[P].price,
    c.cash
  ), [gn, zn] = A.useState(Date.now), Vn = c.mine.filter((f) => (f.publishAt ?? 0) > gn), dr = Math.min(...Vn.map((f) => f.publishAt));
  A.useEffect(() => {
    if (!Number.isFinite(dr)) return;
    const f = setTimeout(
      () => zn(Date.now()),
      Math.min(2147483647, Math.max(0, dr - Date.now()))
    );
    return () => clearTimeout(f);
  }, [dr, gn]);
  const Us = c.mine.filter((f) => (f.publishAt ?? 0) <= gn).sort((f, j) => (j.publishAt ?? 0) - (f.publishAt ?? 0)), fr = [
    ...Us.filter((f) => !f.thread),
    ...zs,
    ...Gw
  ];
  function Fr(f) {
    const j = typeof f == "string" ? f : en(f), P = (c.replies[j] ?? []).map((le, ve) => ({
      text: le,
      id: "legacy-" + j + ve,
      author: r,
      thread: j,
      parent: j,
      time: "Demo",
      coin: -1,
      likes: 0
    }));
    return [
      ...gp.thread === j ? [gp] : [],
      ...P,
      ...Us.filter((le) => le.thread === j).reverse()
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
  ), ie = xn(r), ke = Qe.map((f, j) => j).filter((f) => ne < 0 || ne === gd(f)), ht = [...ke].sort(
    (f, j) => Qe[j].change - Qe[f].change
  ), Ft = fr.filter((f) => ne < 0 || gd(f.coin) === ne), [mt, vn] = A.useState(-1), [bt, is] = A.useState(2), rn = [...Bs, ...c.createdGroups], We = rn.map((f) => f.name), Zn = A.useRef(null), [Sr, _o] = A.useState(""), [ls, Ao] = A.useState(!1), [_l, zo] = A.useState({}), [wn, wc] = A.useState(!1), [Wt, Al] = A.useState({}), zl = Object.values(Wt).filter(Boolean).length, [Ei, Hs] = A.useState(""), qs = g === "Communities" && ls, [$s, as] = A.useState("personal"), kc = kp(bt, c.createdGroups).slice(0, 3);
  function Ws(f) {
    Ao(!1), vn(f), as("personal");
  }
  function cs(f) {
    rt("Feed"), $(-1), v("Communities"), Ws(f);
  }
  function Bo(f) {
    if (f === "Communities") {
      const j = (P) => P.publishAt ? 0 : parseInt(P.time, 10) * (P.time.endsWith("h") ? 60 : 1);
      return Ft.filter(({ community: P }) => P === void 0 ? !1 : mt < 0 || P === mt).sort((P, le) => j(P) - j(le));
    }
    return f === "Following" ? Ft.filter(
      (j) => c.following.includes(j.author) || !!j.repostBy && c.following.includes(j.repostBy)
    ) : f === "For You" ? [...Ft].sort(
      (j, P) => Number(c.mine.includes(P)) - Number(c.mine.includes(j)) || Number(c.stars.includes(P.coin)) - Number(c.stars.includes(j.coin))
    ) : Ft;
  }
  const Yn = Bo(g), Vs = [
    { id: "personal", name: r },
    ...c.postingProfiles.map((f, j) => ({ id: "profile-" + j, name: f })),
    ...c.createdGroups.map(({ name: f }, j) => ({
      id: "group-" + j,
      name: f,
      group: Bs.length + j
    }))
  ], Bn = g === "Communities" ? Vs[0] : Vs.find((f) => f.id === $s) ?? Vs[0], ct = (f) => f.toLowerCase().includes(R.trim().toLowerCase()), Zs = (f) => /* @__PURE__ */ n.jsx(
    "button",
    {
      "aria-label": "Watch " + Qe[f].id,
      "aria-pressed": c.stars.includes(f),
      onClick: () => d({ ...c, stars: Ln(c.stars, f) }),
      children: /* @__PURE__ */ n.jsx(Nd, { size: 16, fill: c.stars.includes(f) ? "currentColor" : "none" })
    }
  );
  function Ur(f, j = !1) {
    return f.length ? f.map((P) => /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
      /* @__PURE__ */ n.jsxs("button", { className: "ed-grow", onClick: () => ar(P), children: [
        /* @__PURE__ */ n.jsx(hi, { i: P }),
        /* @__PURE__ */ n.jsx("b", { children: Qe[P].id }),
        /* @__PURE__ */ n.jsx(kd, { index: P, mini: !0 }),
        /* @__PURE__ */ n.jsx("span", { children: Za(Qe[P].price) }),
        /* @__PURE__ */ n.jsx(Ja, { i: P })
      ] }),
      j ? /* @__PURE__ */ n.jsxs("small", { children: [
        c.units[P].toFixed(4),
        " held"
      ] }) : Zs(P)
    ] }, P)) : /* @__PURE__ */ n.jsx("p", { children: "No tokens here yet." });
  }
  const Hr = Qe.map((f, j) => j).filter((f) => c.units[f] > 1e-9), Ci = /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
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
          children: /* @__PURE__ */ n.jsx(rc, {})
        }
      )
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
      /* @__PURE__ */ n.jsx(hi, { i: b }),
      /* @__PURE__ */ n.jsx(
        "select",
        {
          "aria-label": "Asset",
          value: b,
          onChange: (f) => M(+f.target.value),
          children: Qe.map((f, j) => /* @__PURE__ */ n.jsx("option", { value: j, children: f.id }, j))
        }
      ),
      /* @__PURE__ */ n.jsx("b", { children: Za(yn.price) }),
      /* @__PURE__ */ n.jsx(Ja, { i: b })
    ] }),
    /* @__PURE__ */ n.jsxs("label", { className: "ed-input", children: [
      /* @__PURE__ */ n.jsx(
        "input",
        {
          "aria-label": "Trade amount",
          type: "number",
          step: ".01",
          min: ".01",
          value: H,
          onChange: (f) => q(f.target.value)
        }
      ),
      "USDC"
    ] }),
    /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: [25, 50, 75, 100].map((f) => /* @__PURE__ */ n.jsxs(
      "button",
      {
        onClick: () => q(String(Math.floor((os + 1e-9) * f) / 100)),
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
        F ? Fs.toFixed(5) + " " + yn.id : Jt(c.cash)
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
        F ? Jt(Kt * (1 - Number(nn.slippage) / 100)) : (Kt / yn.price * (1 - Number(nn.slippage) / 100)).toFixed(
          5
        ) + " " + yn.id,
        F ? " gross" : ""
      ] })
    ] }),
    /* @__PURE__ */ n.jsx("button", { className: "ed-primary", disabled: !ur, onClick: () => Wn(ss), children: ur ? (F ? "Sell " : "Buy ") + (Kt / yn.price).toFixed(5) + " " + yn.id : "Check amount" })
  ] }), Ni = We.map((f, j) => /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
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
  ] }, f)), Po = ae.length ? ae.map((f, j) => /* @__PURE__ */ n.jsxs("button", { className: "ed-item", onClick: () => {
    V(j), rt("Shorts");
  }, children: [
    /* @__PURE__ */ n.jsx(pi, { size: 16 }),
    f.title
  ] }, f.id)) : dl.map(([f], j) => /* @__PURE__ */ n.jsxs(
    "button",
    {
      className: "ed-item",
      onClick: () => {
        ye(j), _e(!0), rt("Shorts");
      },
      children: [
        /* @__PURE__ */ n.jsx(pi, { size: 16 }),
        f
      ]
    },
    j
  )), [Ti, us] = A.useState(null), Pn = x === "Shorts" && !R && !K, [Er, Cr] = A.useState(Ya.matches), [qr, Nr] = A.useState(!1), Pt = Pn && (De || Er);
  A.useEffect(() => {
    const f = () => Cr(Ya.matches);
    return Ya.addEventListener("change", f), () => Ya.removeEventListener("change", f);
  }, []), A.useEffect(() => {
    if (Pt || Nr(!1), !Pt || !qr) return;
    function f(j) {
      j.key !== "Escape" || document.querySelector("dialog[open]") || (j.stopPropagation(), Nr(!1), requestAnimationFrame(() => kn.current?.querySelector(".ed-open-panel")?.focus()));
    }
    return document.addEventListener("keydown", f, !0), () => document.removeEventListener("keydown", f, !0);
  }, [Pt, qr]);
  const Tr = !c.panels.length || (Pt ? !qr : c.panelHidden);
  function Ys(f) {
    if (Pt) return Nr(f);
    d((j) => ({ ...j, panelHidden: !f }));
  }
  const [Gn, Gs] = A.useState(!1), ds = A.useRef(null), fs = A.useRef({ start: 0, sizes: [] });
  function Ks(f) {
    f.length > yp || f.includes("Shorts") || (Pt && Nr(!0), d((j) => ({ ...j, panels: f, panelHidden: Pt ? j.panelHidden : !1, splits: [] })), us(null), Gs(!1));
  }
  function jc(f, j) {
    if (f < 0) {
      C(j), us(null);
      return;
    }
    const P = [...c.panels], le = P.indexOf(j);
    le >= 0 && (P[le] = P[f]), P[f] = j, Ks(P);
  }
  function hs(f, j, P) {
    const le = P[f], ve = P[f + 1], Te = Math.max(150 - le, Math.min(ve - 150, j)), He = P.slice();
    He[f] += Te, He[f + 1] -= Te, d((Be) => ({ ...Be, splits: He }));
  }
  function ps() {
    return Array.from(
      ds.current.querySelectorAll(".ed-social"),
      (f) => f.offsetHeight
    );
  }
  const kn = A.useRef(null), ms = A.useRef({ x: 0, w: 0 });
  function Bl(f) {
    const j = kn.current.parentElement, P = Math.min(
      546,
      (j.clientWidth - (window.innerWidth > 1180 ? 800 : 480)) * 0.88
    );
    d((le) => ({
      ...le,
      panelWidth: Math.round(Math.max(280, Math.min(f, P)))
    }));
  }
  const bc = /* @__PURE__ */ n.jsx(
    "button",
    {
      className: "ed-grip ed-width",
      "aria-label": "Resize panel width",
      title: "Drag to resize · Double-click to reset",
      onDoubleClick: () => d({ ...c, panelWidth: 0 }),
      onKeyDown: (f) => {
        ["ArrowLeft", "ArrowRight"].includes(f.key) && (f.preventDefault(), Bl(
          kn.current.offsetWidth + (f.key === "ArrowRight" ? 16 : -16) * (c.right ? -1 : 1)
        ));
      },
      onPointerDown: (f) => {
        ms.current = { x: f.clientX, w: kn.current.offsetWidth }, f.currentTarget.setPointerCapture(f.pointerId), m(!0);
      },
      onPointerMove: (f) => {
        f.currentTarget.hasPointerCapture(f.pointerId) && Bl(
          ms.current.w + (f.clientX - ms.current.x) * (c.right ? -1 : 1)
        );
      },
      onLostPointerCapture: () => m(!1)
    }
  );
  function Do(f) {
    const j = c.views[f] || Ka[f][0];
    return /* @__PURE__ */ n.jsxs("label", { className: "ed-sort-options", title: j, children: [
      /* @__PURE__ */ n.jsx(Hy, { "aria-hidden": "true" }),
      /* @__PURE__ */ n.jsx(
        "select",
        {
          "aria-label": f + " sorting",
          value: j,
          onChange: (P) => d({ ...c, views: { ...c.views, [f]: P.target.value } }),
          children: Ka[f].map((P) => /* @__PURE__ */ n.jsx("option", { children: P }, P))
        }
      )
    ] });
  }
  function Xs(f = !1, j = "Favorites") {
    const P = j === "Positions", le = P ? c.positionCharts : c.expandedCharts, ve = c.views[j] || Ka[j][0], Te = (Be) => c.units[Be] * Qe[Be].price, He = [...P ? Hr : c.stars].sort((Be, Ye) => {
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
        Do(j),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            title: "List",
            "aria-label": "List view",
            "aria-pressed": !c.expandedCharts,
            onClick: () => d({ ...c, expandedCharts: !1 }),
            children: /* @__PURE__ */ n.jsx(p1, {})
          }
        ),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            title: "Charts",
            "aria-label": "Chart view",
            "aria-pressed": c.expandedCharts,
            onClick: () => d({ ...c, expandedCharts: !0 }),
            children: /* @__PURE__ */ n.jsx(h1, {})
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx("div", { className: le ? "ed-fav-cards" : "ed-fav-list", children: He.map((Be) => {
        const Ye = Qe[Be], Ge = c.units[Be], ut = c.costs[Be], yt = ut === null || Ge <= 1e-9 ? null : Ge * Ye.price - ut;
        return /* @__PURE__ */ n.jsxs("div", { className: "ed-fav", children: [
          /* @__PURE__ */ n.jsxs("button", { className: "ed-open-market", onClick: () => ar(Be), children: [
            /* @__PURE__ */ n.jsxs("span", { className: "ed-fav-title", children: [
              /* @__PURE__ */ n.jsx(hi, { i: Be }),
              /* @__PURE__ */ n.jsx("b", { children: Ye.id }),
              /* @__PURE__ */ n.jsx("span", { children: Za(Ye.price) })
            ] }),
            le && /* @__PURE__ */ n.jsx(kd, { index: Be }),
            /* @__PURE__ */ n.jsxs("span", { className: "ed-row", children: [
              /* @__PURE__ */ n.jsx("small", { children: Ge > 1e-9 ? c.hiddenBalance ? "••••" : Ge.toLocaleString("en-US", {
                maximumFractionDigits: 5
              }) + " " + Ye.id : "24h" }),
              Ge > 1e-9 ? /* @__PURE__ */ n.jsxs(
                "small",
                {
                  style: {
                    color: yt === null || c.hiddenBalance ? void 0 : yt >= 0 ? "#52e2b1" : "#ff798f"
                  },
                  children: [
                    "PnL",
                    " ",
                    c.hiddenBalance ? "••••" : yt === null ? "—" : (yt > 0 ? "+" : "") + Jt(yt)
                  ]
                }
              ) : /* @__PURE__ */ n.jsx(Ja, { i: Be })
            ] })
          ] }),
          Zs(Be)
        ] }, Be);
      }) }),
      /* @__PURE__ */ n.jsxs("small", { children: [
        P ? "Open positions · Unrealized demo PnL" : "Star a token to save it here.",
        " ",
        He.some((Be) => c.costs[Be] === null) && "— Entry cost unavailable."
      ] })
    ] });
  }
  const [Dt, Mi] = A.useState(null), Kn = A.useRef(null);
  function Li(f, j) {
    const P = f.target;
    if (j < 0 || f.button !== 0 || !f.isPrimary || P.closest("select,.ed-switch,.ed-orb") || P.closest("button") && !P.closest(".ed-sort-grab")) return;
    f.preventDefault(), f.currentTarget.setPointerCapture(f.pointerId);
    const le = kn.current.getBoundingClientRect(), ve = kn.current.parentElement.getBoundingClientRect();
    Kn.current = {
      travel: c.right ? le.left - ve.left : ve.right - le.right,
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
  function Qs(f) {
    const j = Kn.current;
    if (!j || !f.currentTarget.hasPointerCapture(f.pointerId)) return null;
    const { index: P, bounds: le } = j, ve = f.clientX - j.x, Te = f.clientY - j.y;
    if (!j.axis) {
      if (Math.max(Math.abs(ve), Math.abs(Te)) < 6) return null;
      j.axis = le.length === 1 || Math.abs(ve) > Math.abs(Te) ? "x" : "y";
    }
    if (j.axis === "x") {
      const Ge = c.right ? -1 : 1, ut = Math.max(0, Math.min(j.travel, ve * Ge)), yt = Math.min(96, j.travel * 0.18), Vt = j.snapped ? yt * 1.5 : yt;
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
    const He = le[P], Be = Math.max(
      le[0].top - He.top,
      Math.min(le[le.length - 1].bottom - He.bottom, Te)
    );
    let Ye = P;
    return le.forEach((Ge, ut) => {
      ut > P && He.bottom + Be >= Ge.top + Ge.height / 2 && (Ye = ut), ut < P && He.top + Be <= Ge.top + Ge.height / 2 && (Ye = Math.min(Ye, ut));
    }), {
      index: P,
      target: Ye,
      dy: Be,
      destination: (Ye > P ? le[Ye].bottom - He.height : le[Ye].top) - j.origin,
      height: He.height,
      right: c.right
    };
  }
  function Pl(f) {
    if (!Dt || Dt.index < 0 || f < 0) return 0;
    const { index: j, target: P, height: le, dy: ve } = Dt;
    return f === j ? ve : j < f && f <= P ? -(le + 1) : P <= f && f < j ? le + 1 : 0;
  }
  function Mr() {
    Kn.current = null, Mi(null);
  }
  function Js(f, j) {
    if (f === j || j < 0 || j >= c.panels.length) return;
    const P = c.panels.slice(), le = c.splits.slice();
    P.splice(j, 0, P.splice(f, 1)[0]), le.length && le.splice(j, 0, le.splice(f, 1)[0]), d({ ...c, panels: P, splits: le });
  }
  function Dl(f) {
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
          ["ArrowLeft", "ArrowRight"].includes(P.key) && (P.preventDefault(), d({ ...c, right: P.key === "ArrowRight" })), ["ArrowUp", "ArrowDown"].includes(P.key) && (P.preventDefault(), Js(f, f + (P.key === "ArrowUp" ? -1 : 1)));
        },
        children: /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true" })
      }
    );
  }
  function sn(f, j = -1) {
    const P = cc[f], le = Ka[f], ve = f === "Positions" ? "positionCharts" : "expandedCharts", Te = f === "Favorites" || f === "Positions", He = le.find((Me) => Me === c.views[f]) ?? le[0], Be = f === "Top" ? Ft.filter((Me) => He !== "Token posts" || Me.coin >= 0).sort((Me, it) => it.likes - Me.likes) : Bo(He), Ye = He === "Joined" ? Ni.filter((Me, it) => c.joined.includes(it)) : Ni, Ge = He === "Losers" ? ht.filter((Me) => Qe[Me].change < 0).reverse() : ht.filter((Me) => Qe[Me].change > 0), ut = Ti === j;
    function yt(Me) {
      us(Me ? j : null);
    }
    const Vt = Te && c[ve] ? 265 : Ww[f], ft = j >= 0;
    return /* @__PURE__ */ n.jsxs(
      "section",
      {
        "aria-label": f,
        className: "ed-box ed-stack ed-social",
        "data-lifted": ft && Dt?.index === j,
        style: ft ? {
          flexGrow: c.splits[j] || Vt,
          transform: Dt && Dt.index >= 0 ? "translateY(" + Pl(j) + "px)" : void 0
        } : void 0,
        children: [
          /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "ed-toolstrip",
              onPointerDown: (Me) => Li(Me, j),
              onPointerMove: (Me) => {
                const it = Qs(Me);
                it && Mi(it);
              },
              onPointerUp: (Me) => {
                const it = Qs(Me);
                it && (it.index < 0 ? d((Ot) => ({ ...Ot, right: it.right })) : Js(it.index, it.target), Mr());
              },
              onLostPointerCapture: Mr,
              onPointerCancel: Mr,
              "data-open": ut,
              onMouseLeave: () => yt(!1),
              onBlur: (Me) => {
                Me.currentTarget.contains(Me.relatedTarget) || yt(!1);
              },
              onKeyDown: (Me) => {
                Me.key === "Escape" && (Mr(), yt(!1));
              },
              children: [
                ft && Dl(j),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    className: "ed-orb",
                    "aria-label": f + " · Change category",
                    "aria-expanded": ut,
                    onPointerEnter: (Me) => {
                      Me.pointerType === "mouse" && yt(!0);
                    },
                    onClick: (Me) => yt(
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
                        children: c[ve] ? /* @__PURE__ */ n.jsx(p1, {}) : /* @__PURE__ */ n.jsx(h1, {})
                      }
                    ),
                    Do(f)
                  ] }) : /* @__PURE__ */ n.jsx("div", { className: "ed-view-buttons", role: "group", "aria-label": f, children: le.map((Me) => /* @__PURE__ */ n.jsx(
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
                      onClick: () => Ys(!1),
                      children: c.right ? /* @__PURE__ */ n.jsx(d1, {}) : /* @__PURE__ */ n.jsx(u1, {})
                    }
                  ),
                  ft && /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      title: c.panels.length === 1 ? "Close sidebar" : "Remove block",
                      "aria-label": "Remove " + f,
                      onClick: () => c.panels.length === 1 ? Ys(!1) : Ks(c.panels.filter((Me) => Me !== f)),
                      children: /* @__PURE__ */ n.jsx(Rt, {})
                    }
                  )
                ] }),
                /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: Object.entries(cc).filter(([Me]) => Me !== f && (!ft || Me !== "Shorts")).map(([Me, it]) => /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    title: Me,
                    "aria-label": Me,
                    onClick: () => {
                      jc(j, Me), yt(!1);
                    },
                    children: /* @__PURE__ */ n.jsx(it, {})
                  },
                  Me
                )) })
              ]
            }
          ),
          /* @__PURE__ */ n.jsx("div", { className: "ed-social-content ed-stack", children: Te ? Xs(!0, f) : f === "Communities" ? Ye.length ? Ye : /* @__PURE__ */ n.jsx("small", { children: "Join a community to see it here." }) : f === "Shorts" ? Po.filter(
            (Me, it) => He !== "Following" || c.following.includes(ae.length ? ae[it].author ?? "" : $w[it])
          ) : f === "Trending" ? Ur(Ge) : Be.length ? Be.map((Me, it) => /* @__PURE__ */ n.jsxs("div", { children: [
            Il(Me),
            /* @__PURE__ */ n.jsxs("div", { className: "ed-post-link", children: [
              !Me.official && c.mine.includes(Me) && xn(Me.author),
              /* @__PURE__ */ n.jsxs(
                "button",
                {
                  className: "ed-blurb",
                  onClick: () => {
                    (g === "Communities" || !Yn.includes(Me)) && v("For You"), rt("Feed"), requestAnimationFrame(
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
  const jn = A.useRef(null), [Tt, ys] = A.useState(null), [Ri, Oo] = A.useState(!1), Dn = E1(), [$r, eo] = A.useState({});
  function to() {
    if (!Tt) return;
    const { text: f, file: j, choices: P, date: le, audience: ve } = Dn;
    eo((Te) => {
      const He = { ...Te };
      return f.trim() || j || P.length || le ? He[en(Tt)] = {
        target: Tt,
        text: f,
        file: j,
        choices: P,
        date: le,
        audience: ve
      } : delete He[en(Tt)], He;
    });
  }
  function Ol(f) {
    const j = $r[en(f)];
    Dn.write(j?.text ?? ""), Dn.select(j?.file), Dn.options(j?.choices ?? []), Dn.schedule(j?.date ?? ""), Dn.choose(j?.audience ?? "Everyone"), Dn.warn(""), Dn.open(null), ys(f), Oo(!1), jn.current?.showModal(), requestAnimationFrame(
      () => jn.current?.querySelector("textarea")?.focus()
    );
  }
  function Il(f) {
    return f.repostBy ? /* @__PURE__ */ n.jsxs("span", { className: "ed-reposted", children: [
      /* @__PURE__ */ n.jsx(So, { "aria-hidden": "true" }),
      f.repostBy,
      " reposted"
    ] }) : null;
  }
  function no(f) {
    const j = Fr(f), P = [f, ...j];
    return /* @__PURE__ */ n.jsxs(
      "article",
      {
        className: "ed-box ed-stack ed-feed-post",
        id: "post" + fr.indexOf(f),
        children: [
          Il(f),
          P.map(
            (le) => _i(
              le,
              j.filter((ve) => ve.parent === en(le)).length
            )
          )
        ]
      },
      en(f)
    );
  }
  function _i(f, j) {
    const P = en(f), le = c.mine.includes(f) || !!f.id?.startsWith("legacy-"), ve = f.community ?? (le ? c.joined[0] : zs.find((yt) => yt.author === f.author)?.community), Te = c.saved.includes(P), He = c.likes.includes(P), Be = c.reposts.includes(P), Ye = f.views ?? 0, Ge = Qe[f.coin]?.id, ut = Ge ? f.text.split(new RegExp("(\\$?\\b" + Ge + "\\b)", "g")) : [f.text];
    return /* @__PURE__ */ n.jsxs("div", { className: "ed-thread-entry", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "ed-post-head", children: [
        f.official && f.community !== void 0 ? /* @__PURE__ */ n.jsx(Dr, { index: f.community, name: We[f.community] }) : le ? xn(f.author) : /* @__PURE__ */ n.jsx(un, { name: f.author }),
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
        (!le || f.official) && /* @__PURE__ */ n.jsx(Co, { "aria-label": "Verified demo author" }),
        /* @__PURE__ */ n.jsxs("small", { children: [
          "@",
          Xa(f),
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
            children: /* @__PURE__ */ n.jsx(xi, {})
          }
        ),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-label": "Save post",
            "aria-pressed": Te,
            onClick: () => d({ ...S(c, f.author), saved: Ln(c.saved, P) }),
            children: /* @__PURE__ */ n.jsx(No, { fill: Te ? "currentColor" : "none" })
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
      f.text && /* @__PURE__ */ n.jsx("div", { className: "ed-copy", children: ut.map((yt, Vt) => Vt % 2 ? /* @__PURE__ */ n.jsxs("b", { children: [
        "$",
        Ge
      ] }, Vt) : yt) }),
      f.shortId && rs(f.shortId),
      f.media && /* @__PURE__ */ n.jsx(sd, { media: f.media }),
      f.choices && /* @__PURE__ */ n.jsxs("div", { className: "ed-compose-panel", children: [
        f.choices.map((yt, Vt) => /* @__PURE__ */ n.jsxs(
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
              yt,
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
            onClick: () => Ol(f),
            children: [
              /* @__PURE__ */ n.jsx(To, {}),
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
              /* @__PURE__ */ n.jsx(So, {}),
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
  const ro = c.cash + c.units.reduce(
    (f, j, P) => f + j * Qe[P].price / (1 + Qe[P].change / 100),
    0
  ), Lr = An - ro, Wr = x === "Feed" && !R, Fl = Wr && Tr && !De, Ai = (f) => c.hiddenBalance ? "••••" : Jt(f), [Io, Sc] = A.useState("Feed"), [zi, Ec] = A.useState(0), Fo = Kw[Io][zi], [On, Cc] = A.useState(2), hr = c.joined.includes(c.overviewGroup) ? c.overviewGroup : c.joined[0], Bi = kp(On, c.createdGroups), Uo = Bi.findIndex(
    (f) => f.name === We[hr]
  ), Pi = Bi[Uo]?.values[On], Xn = Qa[hr], Di = Xn ? Xn.rates[On] - Xn.previous[On] : 0, Nc = Fl && /* @__PURE__ */ n.jsx("div", { className: "ed-summary-column", children: /* @__PURE__ */ n.jsxs("section", { className: "ed-overview ed-box", "aria-label": "Your overview", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
      ie,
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
            children: c.hiddenBalance ? /* @__PURE__ */ n.jsx(hl, {}) : /* @__PURE__ */ n.jsx(wr, {})
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx("strong", { children: Ai(An) }),
      /* @__PURE__ */ n.jsxs("div", { className: "ed-overview-pnl", children: [
        /* @__PURE__ */ n.jsx("small", { children: "24h PnL · est." }),
        /* @__PURE__ */ n.jsx("b", { "data-loss": Lr < 0, children: c.hiddenBalance ? "••••" : (Lr >= 0 ? "+" : "") + Jt(Lr) + " (" + (ro ? 100 * Lr / ro : 0).toFixed(
          2
        ) + "%)" })
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "ed-metric-list", children: [
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx(vi, {}),
          "Available USDC ",
          /* @__PURE__ */ n.jsx("b", { children: Ai(c.cash) })
        ] }),
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx($p, {}),
          "Open positions ",
          /* @__PURE__ */ n.jsx("b", { children: Hr.length })
        ] }),
        Hr.map((f) => /* @__PURE__ */ n.jsxs("button", { onClick: () => ar(f), children: [
          /* @__PURE__ */ n.jsx(hi, { i: f }),
          Qe[f].id,
          /* @__PURE__ */ n.jsx("b", { children: Ai(c.units[f] * Qe[f].price) })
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
                "aria-pressed": f === Io,
                onClick: () => Sc(f),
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
          children: Ps.map((f, j) => /* @__PURE__ */ n.jsx(
            "button",
            {
              "aria-pressed": j === zi,
              onClick: () => Ec(j),
              children: f
            },
            f
          ))
        }
      ),
      /* @__PURE__ */ n.jsx("small", { children: "New followers" }),
      /* @__PURE__ */ n.jsxs("strong", { children: [
        "+",
        Fo.followers.toLocaleString("en-US")
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "ed-metric-list", children: [
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx(wr, {}),
          Io === "Feed" ? "Post views" : "Video views",
          " ",
          /* @__PURE__ */ n.jsx("b", { children: Fo.views.toLocaleString("en-US") })
        ] }),
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx(Hn, {}),
          "Likes received ",
          /* @__PURE__ */ n.jsx("b", { children: Fo.likes.toLocaleString("en-US") })
        ] }),
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx(So, {}),
          "Reposts ",
          /* @__PURE__ */ n.jsx("b", { children: Fo.reposts.toLocaleString("en-US") })
        ] })
      ] }),
      /* @__PURE__ */ n.jsxs("small", { children: [
        "Sample activity ·",
        " ",
        ["Last 24 hours", "Last 7 days", "Last 30 days", "All time"][zi]
      ] })
    ] }),
    /* @__PURE__ */ n.jsxs(
      "section",
      {
        className: "ed-stat-section ed-group-stats",
        "aria-label": "Community stats",
        children: [
          /* @__PURE__ */ n.jsx("h3", { children: "Community stats" }),
          Uo < 0 ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
            /* @__PURE__ */ n.jsx("small", { children: "Join a community to see its PnL and rank." }),
            /* @__PURE__ */ n.jsxs(
              "button",
              {
                className: "ed-group-jump",
                onClick: () => {
                  cs(-1), Ao(!0);
                },
                children: [
                  "Explore communities ",
                  /* @__PURE__ */ n.jsx(Ku, {})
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
                  children: /* @__PURE__ */ n.jsx(Ku, {})
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx(
              "div",
              {
                className: "ed-periods",
                role: "group",
                "aria-label": "Community stats period",
                children: Ps.map((f, j) => /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    "aria-pressed": On === j,
                    onClick: () => Cc(j),
                    children: f
                  },
                  f
                ))
              }
            ),
            Xn && /* @__PURE__ */ n.jsx(
              Qw,
              {
                assets: Xn.assets,
                profit: Pi,
                period: On,
                group: hr
              }
            ),
            /* @__PURE__ */ n.jsxs("div", { className: "ed-overview-pnl", children: [
              /* @__PURE__ */ n.jsx("small", { children: "Demo PnL" }),
              /* @__PURE__ */ n.jsx("b", { "data-loss": Pi < 0, children: xl.format(Pi) })
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "ed-metric-list", children: [
              /* @__PURE__ */ n.jsxs("div", { children: [
                /* @__PURE__ */ n.jsx(cm, {}),
                "Group rank",
                /* @__PURE__ */ n.jsxs("b", { children: [
                  "#",
                  Uo + 1,
                  " of ",
                  Bi.length
                ] })
              ] }),
              /* @__PURE__ */ n.jsxs("div", { children: [
                /* @__PURE__ */ n.jsx(ag, {}),
                "Win rate",
                /* @__PURE__ */ n.jsx("b", { children: Xn ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  Xn.rates[On],
                  "%",
                  " ",
                  /* @__PURE__ */ n.jsxs(
                    "span",
                    {
                      className: "ed-rate-delta",
                      "data-down": Di < 0,
                      title: On === 3 ? "Compared with 30 days ago" : "Compared with the previous period",
                      children: [
                        Di < 0 ? "↓" : "↑",
                        " ",
                        Math.abs(Di),
                        " pp"
                      ]
                    }
                  )
                ] }) : "—" })
              ] }),
              /* @__PURE__ */ n.jsxs("div", { title: "Your PnL rank among community members", children: [
                /* @__PURE__ */ n.jsx(uc, {}),
                "Your rank",
                /* @__PURE__ */ n.jsx("b", { children: Xn ? "#" + Xn.rank[On] + " of " + Xn.size : "—" })
              ] })
            ] })
          ] })
        ]
      }
    )
  ] }) }), Ul = A.useRef(null);
  A.useEffect(() => {
    const f = ze.current, j = Ul.current;
    if (!f || !j || (j.scrollTop = 0, !Wr || De)) return;
    const P = () => {
      j.clientWidth && (j.scrollTop = f.scrollTop);
    }, le = new ResizeObserver(P);
    return le.observe(j), j.firstElementChild && le.observe(j.firstElementChild), f.addEventListener("scroll", P, { passive: !0 }), () => {
      le.disconnect(), f.removeEventListener("scroll", P);
    };
  }, [Wr, De, g]);
  const Hl = Wr && /* @__PURE__ */ n.jsx("div", { className: "ed-feed-tabs", role: "group", "aria-label": "Feed view", children: qw.map((f) => /* @__PURE__ */ n.jsx(
    "button",
    {
      "aria-pressed": g === f,
      onClick: () => {
        v(f), Ws(-1), ze.current?.scrollTo(0, 0);
      },
      children: f
    },
    f
  )) }), ql = zs.filter((f) => ne < 0 || gd(f.coin) === ne).sort((f, j) => j.likes - f.likes).slice(0, 3), [Oi, so] = A.useState(2), [Ii, $l] = A.useState(!1);
  function Fi(f) {
    const j = c.following.includes(f), P = (j ? "Unfollow " : "Follow ") + f;
    return /* @__PURE__ */ n.jsx(
      "button",
      {
        className: "ed-primary ed-follow",
        "aria-pressed": j,
        "aria-label": P,
        title: P,
        onClick: () => d((le) => ({ ...S(le, f), following: Ln(le.following, f) })),
        children: j ? "Following" : "Follow"
      }
    );
  }
  function Ho(f) {
    const j = f ? "Top traders" : "Top communities", P = f ? Oi : bt, le = (f ? vp : kc).filter(
      ({ name: ve }) => !f || !Ii || c.following.includes(ve)
    ).sort((ve, Te) => Te.values[P] - ve.values[P]);
    return /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack ed-ranking", "aria-label": j, children: [
      /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
        /* @__PURE__ */ n.jsx("b", { children: j }),
        /* @__PURE__ */ n.jsx("small", { children: "Demo PnL" })
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "ed-periods", role: "group", "aria-label": j + " period", children: [
        Ps.map((ve, Te) => /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-pressed": Te === P,
            onClick: () => f ? so(Te) : is(Te),
            children: ve
          },
          ve
        )),
        f && /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-pressed": Ii,
            onClick: () => $l(!Ii),
            children: "Following"
          }
        )
      ] }),
      le.map(({ name: ve, values: Te }, He) => {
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
          /* @__PURE__ */ n.jsx("span", { "data-loss": Te[P] < 0, children: xl.format(Te[P]) }),
          f && Fi(ve)
        ] }, ve);
      }),
      !le.length && /* @__PURE__ */ n.jsx("small", { children: "Follow a trader to see their PnL here." })
    ] });
  }
  const qo = x === "Feed" && /* @__PURE__ */ n.jsxs("div", { className: "ed-discovery ed-stack", children: [
    /* @__PURE__ */ n.jsxs(
      "section",
      {
        className: "ed-suggestions ed-box ed-stack",
        "aria-label": "Who to follow",
        children: [
          /* @__PURE__ */ n.jsx("b", { children: "Who to follow" }),
          Zw.filter((f) => f !== r).map((f) => /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
            /* @__PURE__ */ n.jsx(un, { name: f }),
            /* @__PURE__ */ n.jsxs("div", { className: "ed-grow", children: [
              /* @__PURE__ */ n.jsx("b", { children: f }),
              /* @__PURE__ */ n.jsxs("small", { children: [
                "@",
                f.toLowerCase()
              ] })
            ] }),
            Fi(f)
          ] }, f))
        ]
      }
    ),
    /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack ed-discussions", children: [
      /* @__PURE__ */ n.jsx("b", { children: "Trending discussions" }),
      ql.map((f) => /* @__PURE__ */ n.jsxs(
        "button",
        {
          onClick: () => {
            v("For You"), requestAnimationFrame(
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
      !ql.length && /* @__PURE__ */ n.jsx("small", { children: "No discussions on this network yet." })
    ] }),
    Ho(!0),
    g !== "Communities" && Ho(!1)
  ] }), Ui = /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-balance ed-stack", children: [
    /* @__PURE__ */ n.jsx("small", { children: "Portfolio value" }),
    /* @__PURE__ */ n.jsx("strong", { children: c.hiddenBalance ? "••••••" : Jt(An) }),
    /* @__PURE__ */ n.jsxs("span", { children: [
      c.hiddenBalance ? "••••" : Jt(c.cash),
      " USDC available"
    ] })
  ] }), Rr = ke.filter(
    (f) => ct(Qe[f].name + Qe[f].id)
  ), $o = /* @__PURE__ */ n.jsxs(
    "select",
    {
      "aria-label": "Network",
      value: ne,
      onChange: (f) => {
        $(+f.target.value), rt("Explore");
      },
      children: [
        /* @__PURE__ */ n.jsx("option", { value: "-1", children: "All networks" }),
        af.map((f, j) => /* @__PURE__ */ n.jsx("option", { value: j, children: f.name }, j))
      ]
    }
  );
  function Tc(f, j, P) {
    const le = f.trim().toLowerCase().replace(/^[@$]/, "");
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
      ].join(" ").toLowerCase(), ut = c.joined.includes(Te), yt = _2.find((ft) => ft.name === ve)?.values, Vt = {
        pnl: yt?.[P] ?? 0,
        win: Qa[Te]?.rates[P],
        members: Qa[Te]?.size ?? Number(ut),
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
        profits: yt
      };
    }).filter(
      (ve) => ve.keywords.includes(le) && (!j || Object.keys(Wt).every(
        (Te) => !Wt[Te] || (ve.metrics[Te] ?? -1 / 0) >= Number(Wt[Te])
      ))
    ).sort(
      (ve, Te) => Number(Te.name.toLowerCase().startsWith(le)) - Number(ve.name.toLowerCase().startsWith(le)) || Number(ve.joined) - Number(Te.joined) || Te.favorites.length - ve.favorites.length || Te.count - ve.count
    );
  }
  function Wl(f, j = !1) {
    return Tc(f, j, 2).map(
      ({ i: P, name: le, joined: ve, count: Te, favorites: He, metrics: Be, profits: Ye }) => {
        const Ge = j ? _l[P] ?? 2 : 2, { members: ut, followers: yt } = Be, Vt = Ye?.[Ge] ?? 0, ft = Qa[P]?.rates[Ge], { leaders: Me, minimums: it } = rn[P];
        return /* @__PURE__ */ n.jsxs("div", { className: "ed-directory-row", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "ed-group-info", children: [
            /* @__PURE__ */ n.jsxs(
              "button",
              {
                className: "ed-group-open",
                onClick: () => cs(P),
                "aria-label": "Open " + le,
                children: [
                  /* @__PURE__ */ n.jsx(Dr, { index: P, name: We[P] }),
                  /* @__PURE__ */ n.jsx("b", { children: le })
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
              "aria-label": (ve ? "Leave " : "Join ") + le,
              onClick: () => d((Ot) => ({ ...Ot, joined: Ln(Ot.joined, P) })),
              children: ve ? "Joined" : "Join"
            }
          ),
          j && /* @__PURE__ */ n.jsx(
            "div",
            {
              className: "ed-periods ed-directory-period",
              role: "group",
              "aria-label": le + " period",
              children: Ps.map((Ot, oo) => /* @__PURE__ */ n.jsx(
                "button",
                {
                  "aria-pressed": Ge === oo,
                  onClick: () => zo((io) => ({ ...io, [P]: oo })),
                  children: Ot
                },
                Ot
              ))
            }
          ),
          /* @__PURE__ */ n.jsxs("div", { className: "ed-community-numbers", children: [
            /* @__PURE__ */ n.jsxs("span", { children: [
              Ps[Ge],
              " PnL",
              /* @__PURE__ */ n.jsx("b", { "data-profit": Math.sign(Vt), children: xl.format(Vt) })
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
              /* @__PURE__ */ n.jsx("b", { children: yt.toLocaleString("en-US") })
            ] }),
            /* @__PURE__ */ n.jsxs("span", { children: [
              "Posts",
              /* @__PURE__ */ n.jsx("b", { children: Te })
            ] })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "ed-leaders", children: [
            /* @__PURE__ */ n.jsx(wp, { rows: Me?.tokens, period: Ge }),
            /* @__PURE__ */ n.jsx(wp, { rows: Me?.members, period: Ge, members: !0 })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "ed-recruit", children: [
            /* @__PURE__ */ n.jsx("b", { children: "Looking for" }),
            " ",
            rn[P].lookingFor,
            /* @__PURE__ */ n.jsx("div", { className: "ed-minimums", children: wd.map(([Ot, oo]) => {
              const io = it?.[Ot];
              return io === void 0 ? null : /* @__PURE__ */ n.jsxs("span", { children: [
                oo.split(" (")[0],
                " ≥ ",
                Ot === "pnl" ? "$" : "",
                io.toLocaleString("en-US"),
                Ot === "win" ? "%" : ""
              ] }, Ot);
            }) })
          ] })
        ] }, le);
      }
    );
  }
  const Wo = R ? Wl(R) : [], Hi = qs ? Wl(Ei, !0) : [], gs = Ft.filter((f) => ct(f.author + " " + f.text));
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
        Object.entries(xd).filter(([f]) => f !== "Profile").map(([f, j]) => /* @__PURE__ */ n.jsxs(
          "button",
          {
            title: f,
            "aria-label": f,
            "aria-pressed": x === f && !R,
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
            children: /* @__PURE__ */ n.jsx(Mo, {})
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
            value: R,
            onChange: (f) => {
              J(f.target.value), Et(!1), ze.current?.scrollTo(0, 0);
            }
          }
        )
      ] }),
      !De && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
        /* @__PURE__ */ n.jsx(
          mx,
          {
            query: R,
            network: ["solana", "ethereum", "hyperevm", "bsc", "tron"][ne] || ""
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "label",
          {
            className: "ed-network",
            title: ne < 0 ? "All networks" : Qe[ne].name,
            children: [
              ne < 0 ? /* @__PURE__ */ n.jsx(gc, {}) : /* @__PURE__ */ n.jsx(hi, { i: ne }),
              $o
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
              /* @__PURE__ */ n.jsx(mi, { size: 16 }),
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
              /* @__PURE__ */ n.jsx(c1, {}),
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
      Hl,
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
                c.hiddenBalance ? /* @__PURE__ */ n.jsx(hl, {}) : /* @__PURE__ */ n.jsx(wr, {})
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
                ro ? (100 * Lr / ro).toFixed(2) : "0.00",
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
              /* @__PURE__ */ n.jsx(mi, {}),
              " Deposit"
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ n.jsxs("nav", { className: "ed-market-nav", "aria-label": "Market shortcuts", children: [
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-pressed": !R && x === "Watchlist",
            onClick: () => rt("Watchlist"),
            children: [
              /* @__PURE__ */ n.jsx(Nd, {}),
              " Favorites"
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-pressed": !R && x === "Explore",
            onClick: () => rt("Explore"),
            children: [
              /* @__PURE__ */ n.jsx(k0, {}),
              " Trending"
            ]
          }
        ),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-label": "Open search",
            "aria-pressed": !!R,
            onClick: () => {
              wi.flushSync(() => Et(!1)), ze.current?.scrollTo(0, 0), st.current?.focus({ preventScroll: !0 });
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
              ie,
              /* @__PURE__ */ n.jsx("b", { children: Ve ? "Settings" : r }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  "aria-label": "Close account",
                  onClick: () => Je.current?.close(),
                  children: /* @__PURE__ */ n.jsx(Rt, {})
                }
              )
            ] }),
            Ve ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
              /* @__PURE__ */ n.jsxs(
                "button",
                {
                  onClick: () => d({ ...c, hiddenBalance: !c.hiddenBalance }),
                  children: [
                    c.hiddenBalance ? /* @__PURE__ */ n.jsx(hl, {}) : /* @__PURE__ */ n.jsx(wr, {}),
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
                    /* @__PURE__ */ n.jsx(rc, {}),
                    "Trade presets"
                  ]
                }
              ),
              /* @__PURE__ */ n.jsx("button", { onClick: () => at(!1), children: "Back" })
            ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
              /* @__PURE__ */ n.jsxs("button", { onClick: () => rt("Profile"), children: [
                /* @__PURE__ */ n.jsx(uc, {}),
                "My Profile"
              ] }),
              /* @__PURE__ */ n.jsxs("button", { onClick: () => rt("Notifications"), children: [
                /* @__PURE__ */ n.jsx(c1, {}),
                "Notifications",
                " ",
                c.seenActivity < c.history.length ? "•" : ""
              ] }),
              /* @__PURE__ */ n.jsxs("button", { onClick: () => rt("Portfolio"), children: [
                /* @__PURE__ */ n.jsx(vi, {}),
                "Portfolio"
              ] }),
              /* @__PURE__ */ n.jsxs("button", { onClick: () => at(!0), children: [
                /* @__PURE__ */ n.jsx(Cd, {}),
                "Settings"
              ] }),
              /* @__PURE__ */ n.jsxs("button", { onClick: a, children: [
                /* @__PURE__ */ n.jsx(m1, {}),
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
        "data-overview": Fl,
        "data-feed": Wr,
        "data-explore": x === "Explore" && !R,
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
                Object.entries(xd).filter(
                  ([f]) => !De || !vd.some((j) => j === f)
                ).map(([f, j]) => /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    title: f,
                    "aria-label": f,
                    "aria-pressed": x === f,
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
                    "aria-pressed": x === "Social",
                    onClick: () => rt("Social"),
                    children: [
                      /* @__PURE__ */ n.jsx(Mo, {}),
                      /* @__PURE__ */ n.jsx("span", { children: "Social" })
                    ]
                  }
                ),
                /* @__PURE__ */ n.jsxs("button", { title: "Sign out", "aria-label": "Sign out", onClick: a, children: [
                  /* @__PURE__ */ n.jsx(m1, {}),
                  /* @__PURE__ */ n.jsx("span", { children: "Sign out" })
                ] })
              ]
            }
          ),
          Pt && !Tr && /* @__PURE__ */ n.jsx("button", { className: "ed-panel-shade", "aria-label": "Close panel", onClick: () => Ys(!1) }),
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
                const j = f.currentTarget, P = j.getBoundingClientRect(), le = P.bottom - f.clientY < 54 && Math.abs(f.clientX - P.left - P.width / 2) < 94;
                le !== j.hasAttribute("data-near-add") && j.toggleAttribute("data-near-add", le);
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
                    onClick: () => c.panels.length ? Ys(!0) : Ks(["Posts"]),
                    children: [
                      Pn && (c.right ? /* @__PURE__ */ n.jsx(u1, {}) : /* @__PURE__ */ n.jsx(d1, {})),
                      /* @__PURE__ */ n.jsx("span", { children: "Open panel" })
                    ]
                  }
                ) : c.panels.length < yp && /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: "ed-add",
                    "data-open": Gn,
                    onMouseLeave: () => Gs(!1),
                    onKeyDown: (f) => {
                      f.key === "Escape" && Gs(!1);
                    },
                    onBlur: (f) => {
                      f.currentTarget.contains(f.relatedTarget) || Gs(!1);
                    },
                    children: [
                      Gn ? Vw.filter((f) => !c.panels.includes(f)).map((f) => {
                        const j = cc[f];
                        return /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            title: f,
                            "aria-label": "Add " + f,
                            onClick: () => Ks([...c.panels, f]),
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
                          onClick: () => Gs(!Gn),
                          children: Gn ? /* @__PURE__ */ n.jsx(Rt, {}) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                            /* @__PURE__ */ n.jsx(mi, {}),
                            "Add block"
                          ] })
                        }
                      )
                    ]
                  }
                ),
                !Tr && !Pt && bc
              ]
            }
          ),
          Nc,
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
                (K || x === "Shorts" && !R) && T && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  /* @__PURE__ */ n.jsx("input", { hidden: !0, ref: re, type: "file", accept: "video/*", multiple: !0, onChange: (f) => {
                    f.target.files && ue(f.target.files), f.target.value = "";
                  } }),
                  /* @__PURE__ */ n.jsx(
                    Bg,
                    {
                      sidebarOpen: Pn && !Pt && !Tr,
                      docked: K,
                      dock: () => {
                        Z(!0), rt(de.current);
                      },
                      restore: () => rt("Shorts"),
                      closeDock: () => Z(!1),
                      language: c.shortsLanguage,
                      changeLanguage: (f) => d((j) => ({ ...j, shortsLanguage: f })),
                      openFiles: () => re.current?.click(),
                      recipients: L.map((f) => {
                        const j = pl.find((P) => P.author === f)?.portrait;
                        return { name: f, handle: Xa({ author: f }), avatar: j ? /* @__PURE__ */ n.jsx("img", { className: "ed-avatar", src: j, alt: "" }) : /* @__PURE__ */ n.jsx(un, { name: f }) };
                      }),
                      sendShort: (f, j, P) => {
                        W(f[0]), d((le) => ({
                          ...S(le, ...f),
                          messages: [...le.messages, ...f.map((ve) => ({ recipient: ve, shortId: B, text: j, media: P }))],
                          shortShares: { ...le.shortShares, [B]: (le.shortShares[B] ?? 0) + f.length }
                        })), Ee(c.shortsLanguage === "ru" ? "Добавлено в локальные демочаты" : "Added to local demo chats");
                      },
                      shareToFeed: () => {
                        z(T), Z(!1), v("For You"), $(-1), rt("Feed"), requestAnimationFrame(() => ze.current?.querySelector("textarea")?.focus());
                      },
                      myAvatar: /* @__PURE__ */ n.jsx(un, { name: r }),
                      items: ae,
                      index: _,
                      select: V,
                      tell: Ee,
                      avatar: Y && /* @__PURE__ */ n.jsx(un, { name: Y }),
                      following: !!Y && c.following.includes(Y),
                      follow: () => Y && d((f) => ({ ...S(f, Y), following: Ln(f.following, Y) })),
                      liked: c.likes.includes(B),
                      like: () => d((f) => ({ ...S(f, T.file ? void 0 : Y), likes: Ln(f.likes, B) })),
                      saved: c.saved.includes(B),
                      save: () => d((f) => ({ ...S(f, T.file ? void 0 : Y), saved: Ln(f.saved, B) })),
                      replies: Fr(B).map((f) => ({
                        ...f,
                        id: en(f),
                        liked: c.likes.includes(en(f))
                      })),
                      likeComment: (f) => d((j) => ({ ...j, likes: Ln(j.likes, f) })),
                      reply: (f, j) => {
                        const P = Date.now(), le = {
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
                        d((ve) => ({ ...S(ve, Fr(B).find((Te) => en(Te) === j)?.author ?? Y), mine: [le, ...ve.mine] })), zn(P);
                      },
                      reposted: c.reposts.includes(B),
                      repost: () => {
                        d((f) => ({ ...S(f, T.file ? void 0 : Y), reposts: Ln(f.reposts, B) })), Ee(c.reposts.includes(B) ? "Repost removed" : "Reposted to your profile");
                      },
                      shares: c.shortShares[B] ?? 0,
                      shared: () => d((f) => ({ ...f, shortShares: { ...f.shortShares, [B]: (f.shortShares[B] ?? 0) + 1 } }))
                    }
                  )
                ] }),
                !R && (x === "Shorts" && T || x === "Explore") ? null : Wr ? De && ne >= 0 ? /* @__PURE__ */ n.jsx("div", { className: "ed-row", children: $o }) : null : /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                  /* @__PURE__ */ n.jsx("h2", { children: R ? "Search" : De && x === "Watchlist" ? "Favorites" : x }),
                  De && (x === "Explore" || x === "Trade" || ne >= 0) && $o
                ] }),
                R ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  Rr.length > 0 && /* @__PURE__ */ n.jsx("section", { className: "ed-box", children: Ur(Rr) }),
                  Wo.length > 0 && /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-directory", children: [
                    /* @__PURE__ */ n.jsx("b", { children: "Communities" }),
                    Wo
                  ] }),
                  !Rr.length && !Wo.length && !gs.length && /* @__PURE__ */ n.jsx("p", { children: "No results found." }),
                  gs.map(no)
                ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  x === "Feed" && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                    !De && Hl,
                    g === "Communities" && /* @__PURE__ */ n.jsxs(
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
                              onClick: () => Ao(!1),
                              children: "Posts"
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              "aria-pressed": ls,
                              onClick: () => Ao(!0),
                              children: "Discover"
                            }
                          )
                        ]
                      }
                    ),
                    qs ? /* @__PURE__ */ n.jsxs("section", { className: "ed-directory ed-stack", children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "ed-directory-search", children: [
                        " ",
                        /* @__PURE__ */ n.jsxs("label", { className: "ed-input", children: [
                          /* @__PURE__ */ n.jsx(ns, {}),
                          /* @__PURE__ */ n.jsx(
                            "input",
                            {
                              className: "ed-grow",
                              type: "search",
                              value: Ei,
                              "aria-label": "Search communities",
                              placeholder: "Search by community, topic, token or member",
                              onChange: (f) => Hs(f.target.value)
                            }
                          )
                        ] }),
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            "aria-label": "Community filters",
                            "aria-expanded": wn,
                            onClick: () => wc(!wn),
                            children: [
                              /* @__PURE__ */ n.jsx(rc, {}),
                              zl || null
                            ]
                          }
                        )
                      ] }),
                      wn && /* @__PURE__ */ n.jsxs("div", { className: "ed-entry-fields ed-limits", children: [
                        Object.keys(
                          xp
                        ).map((f) => /* @__PURE__ */ n.jsxs("label", { children: [
                          xp[f],
                          /* @__PURE__ */ n.jsx(
                            "input",
                            {
                              type: "number",
                              placeholder: "Any",
                              min: f === "pnl" ? void 0 : 0,
                              max: f === "win" ? 100 : void 0,
                              value: Wt[f] ?? "",
                              onChange: (j) => Al({
                                ...Wt,
                                [f]: j.target.value
                              })
                            }
                          )
                        ] }, f)),
                        /* @__PURE__ */ n.jsx("button", { onClick: () => Al({}), children: "Reset filters" })
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "ed-row ed-directory-heading", children: [
                        /* @__PURE__ */ n.jsx("h3", { children: Ei.trim() || zl > 0 ? "Search results" : "Suggested communities" }),
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            "aria-label": "Create community",
                            onClick: () => {
                              _o(""), Zn.current?.showModal();
                            },
                            children: [
                              /* @__PURE__ */ n.jsx(mi, {}),
                              "Create"
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ n.jsx("small", { children: "Demo stats · Ranked by PnL" }),
                      Hi.length ? Hi : /* @__PURE__ */ n.jsx("p", { children: "No matching communities." })
                    ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                      g === "Communities" && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                        Ho(!1),
                        mt >= 0 && /* @__PURE__ */ n.jsxs("div", { className: "ed-row ed-group-select", children: [
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              "aria-label": "Back to community posts",
                              onClick: () => Ws(-1),
                              children: /* @__PURE__ */ n.jsx(Rt, {})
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
                      g !== "Communities" && Vs.length > 1 && /* @__PURE__ */ n.jsxs("label", { className: "ed-byline", children: [
                        "Post as",
                        /* @__PURE__ */ n.jsx(
                          "select",
                          {
                            "aria-label": "Post as",
                            value: Bn.id,
                            onChange: (f) => as(f.target.value),
                            children: Vs.map((f) => /* @__PURE__ */ n.jsxs("option", { value: f.id, children: [
                              f.name,
                              f.group !== void 0 ? " · Community" : ""
                            ] }, f.id))
                          }
                        )
                      ] }),
                      (g !== "Communities" || mt >= 0 && c.joined.includes(mt)) && /* @__PURE__ */ n.jsx(
                        C1,
                        {
                          tokens: Qe,
                          draft: y,
                          attachment: Q && rs(Q.id, !0),
                          avatar: Bn.group !== void 0 ? /* @__PURE__ */ n.jsx(
                            Dr,
                            {
                              index: Bn.group,
                              name: Bn.name
                            }
                          ) : Bn.id === "personal" ? ie : /* @__PURE__ */ n.jsx(un, { name: Bn.name }),
                          publish: (f) => {
                            const j = Date.now();
                            d((P) => ({
                              ...P,
                              shortShares: Q ? {
                                ...P.shortShares,
                                [Q.id]: (P.shortShares[Q.id] ?? 0) + 1
                              } : P.shortShares,
                              mine: [
                                {
                                  ...f,
                                  shortId: Q?.id,
                                  community: g === "Communities" ? mt : Bn.group,
                                  author: Bn.name,
                                  official: Bn.group !== void 0,
                                  coin: -1,
                                  time: "Demo",
                                  likes: 0
                                },
                                ...P.mine
                              ]
                            })), z(void 0), as("personal"), zn(j), (f.publishAt ?? 0) > j ? Ee("Scheduled on this device") : (g !== "Communities" && v("For You"), $(-1));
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
                      g === "Communities" ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                        /* @__PURE__ */ n.jsx("div", { className: "ed-community-filter", children: /* @__PURE__ */ n.jsx("h3", { children: "Community posts" }) }),
                        Yn.map(no),
                        !Yn.length && /* @__PURE__ */ n.jsx("p", { children: "No community posts yet." }),
                        qo
                      ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                        Yn.slice(0, 1).map(no),
                        qo,
                        Yn.slice(1).map(no),
                        !Yn.length && /* @__PURE__ */ n.jsx("p", { children: g === "Following" ? "No posts from accounts you follow on this network yet." : "No posts on this network yet." })
                      ] })
                    ] })
                  ] }),
                  x === "Social" && sn(E),
                  x === "Explore" && /* @__PURE__ */ n.jsx(
                    Uw,
                    {
                      markets: Qe,
                      indices: ht,
                      star: Zs,
                      trade: ar,
                      hidden: c.hiddenMarkets,
                      hide: (f) => d((j) => ({ ...j, hiddenMarkets: Ln(j.hiddenMarkets, f) })),
                      amount: _n,
                      setAmount: cr,
                      buy: (f) => Wn($n(f, !1, Number(_n))),
                      cash: c.hiddenBalance ? "••••" : Jt(c.cash),
                      fee: Jt($n(0, !1, 0).fee),
                      preset: c.active,
                      choose: br,
                      edit: () => tn(!0),
                      search: (f) => {
                        J(f), st.current?.focus();
                      },
                      tell: Ee,
                      network: De && $o,
                      following: c.following,
                      avatar: (f) => /* @__PURE__ */ n.jsx(un, { name: f })
                    }
                  ),
                  x === "Trade" && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                    /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                        /* @__PURE__ */ n.jsx(hi, { i: b }),
                        /* @__PURE__ */ n.jsxs("b", { children: [
                          yn.id,
                          " / USDC"
                        ] }),
                        Zs(b),
                        /* @__PURE__ */ n.jsx(Ja, { i: b })
                      ] }),
                      /* @__PURE__ */ n.jsx("strong", { children: Za(yn.price) }),
                      /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: ["1H", "4H", "1D", "1W"].map((f, j) => /* @__PURE__ */ n.jsx(
                        "button",
                        {
                          "aria-pressed": xe === j,
                          onClick: () => Fe(j),
                          children: f
                        },
                        f
                      )) }),
                      /* @__PURE__ */ n.jsx(kd, { index: b, scale: xe + 1 }),
                      /* @__PURE__ */ n.jsx("small", { children: "Illustrative chart · Change over 24h" })
                    ] }),
                    /* @__PURE__ */ n.jsx("div", { className: "ed-small-ticket", children: Ci }),
                    /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                      /* @__PURE__ */ n.jsx("b", { children: "Markets" }),
                      Ur(ke)
                    ] })
                  ] }),
                  x === "Portfolio" && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                    De ? /* @__PURE__ */ n.jsxs("small", { children: [
                      "Available USDC ·",
                      " ",
                      c.hiddenBalance ? "••••" : Jt(c.cash)
                    ] }) : Ui,
                    /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                      /* @__PURE__ */ n.jsx("b", { children: "Positions" }),
                      Ur(Hr, !0),
                      /* @__PURE__ */ n.jsx("b", { children: "Activity" }),
                      c.history.length ? c.history.map((f, j) => /* @__PURE__ */ n.jsx("span", { children: f }, j)) : "No demo orders yet."
                    ] })
                  ] }),
                  x === "Watchlist" && /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                    Xs(),
                    /* @__PURE__ */ n.jsxs("button", { onClick: () => rt("Explore"), children: [
                      "Explore markets ",
                      /* @__PURE__ */ n.jsx(Ku, {})
                    ] })
                  ] }),
                  x === "Shorts" && !T && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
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
                            /* @__PURE__ */ n.jsx("h2", { children: dl[ce][0] }),
                            /* @__PURE__ */ n.jsx("p", { children: dl[ce][1] }),
                            /* @__PURE__ */ n.jsx("p", { children: dl[ce][2] })
                          ] }),
                          /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                "aria-label": Ie ? "Pause" : "Play",
                                onClick: () => _e(!Ie),
                                children: Ie ? /* @__PURE__ */ n.jsx(ig, {}) : /* @__PURE__ */ n.jsx(pi, {})
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                onClick: () => {
                                  ye((ce + 1) % dl.length), _e(!0);
                                },
                                children: "Next →"
                              }
                            )
                          ] })
                        ]
                      },
                      ce
                    ),
                    Po
                  ] }),
                  x === "Messages" && /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                    /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                      /* @__PURE__ */ n.jsx("select", { "aria-label": "Conversation", value: O, onChange: (f) => W(f.target.value), children: te.map((f) => /* @__PURE__ */ n.jsx("option", { children: f }, f)) }),
                      /* @__PURE__ */ n.jsx("b", { children: "Demo conversation" })
                    ] }),
                    O === "Nova" && /* @__PURE__ */ n.jsx("p", { children: "What’s on your watchlist?" }),
                    c.messages.map((f, j) => {
                      const P = typeof f == "string" ? { recipient: "Nova", text: f } : f;
                      return P.recipient !== O ? null : /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
                        P.shortId && rs(P.shortId),
                        P.text && /* @__PURE__ */ n.jsx("div", { className: "ed-market", children: P.text }),
                        P.media && /* @__PURE__ */ n.jsx(sd, { media: P.media })
                      ] }, j);
                    }),
                    /* @__PURE__ */ n.jsxs(
                      "form",
                      {
                        className: "ed-row",
                        onSubmit: (f) => {
                          f.preventDefault(), Ce.trim() && (d({ ...S(c, O), messages: [...c.messages, { recipient: O, text: Ce }] }), Ne(""));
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
                  x === "Notifications" && /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                    /* @__PURE__ */ n.jsx("b", { children: "Recent activity" }),
                    [...c.history, "Welcome to the Eukleia demo."].map(
                      (f, j) => /* @__PURE__ */ n.jsx("span", { children: f }, j)
                    )
                  ] }),
                  x === "Profile" && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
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
                            children: /* @__PURE__ */ n.jsx(Cd, {})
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
                              ...zs.map((le) => le.author)
                            ].some((le) => le.toLowerCase() === P.toLowerCase())) {
                              j.setCustomValidity(
                                "Choose a unique name with at least two characters."
                              ), j.reportValidity();
                              return;
                            }
                            d((le) => ({
                              ...le,
                              postingProfiles: [...le.postingProfiles, P]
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
                    /* @__PURE__ */ n.jsx(yw, { user: r }, r),
                    /* @__PURE__ */ n.jsx("b", { children: "Your posts, reposts & bookmarks" }),
                    ae.map((f, j) => (c.saved.includes(f.id) || c.reposts.includes(f.id)) && Po[j]),
                    fr.filter(
                      (f) => c.mine.includes(f) || c.saved.includes(f.id ?? f.author + "-" + f.text) || c.reposts.includes(en(f)) || Fr(f).some(
                        (j) => j.author === r || c.reposts.includes(en(j)) || c.saved.includes(en(j))
                      )
                    ).map(no)
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ n.jsx("div", { ref: Ul, className: "ed-orders ed-stack", children: x === "Feed" ? qo : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
            Ui,
            Ci,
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
      Vg,
      {
        presets: c.presets,
        index: c.active,
        sell: x !== "Explore" && F,
        close: () => tn(!1),
        save: (f, j) => {
          d({ ...c, presets: f, active: j }), tn(!1), Ee("P" + (j + 1) + " saved");
        }
      }
    ),
    De ? /* @__PURE__ */ n.jsxs("nav", { className: "ed-dock", "aria-label": "Main sections", children: [
      vd.map((f) => {
        const j = xd[f];
        return /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-current": x === f && !R ? "page" : void 0,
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
          "aria-current": !R && !vd.some((f) => f === x) ? "page" : void 0,
          onClick: (f) => {
            Ue(!Xe), !Xe && f.detail === 0 && requestAnimationFrame(
              () => wt.current?.querySelector("button")?.focus()
            );
          },
          children: [
            Xe ? /* @__PURE__ */ n.jsx(Rt, {}) : /* @__PURE__ */ n.jsx(fl, {}),
            /* @__PURE__ */ n.jsx("span", { children: "More" })
          ]
        }
      )
    ] }) : /* @__PURE__ */ n.jsx(ww, { active: c.active, openPresets: () => tn(!0) }),
    /* @__PURE__ */ n.jsx(
      "dialog",
      {
        className: "ed-reply-modal",
        "aria-label": "Reply to post",
        ref: jn,
        onCancel: (f) => {
          f.preventDefault(), to(), jn.current?.close();
        },
        onClose: () => ys(null),
        onClick: (f) => {
          f.target === f.currentTarget && (to(), jn.current?.close());
        },
        children: Tt && /* @__PURE__ */ n.jsxs("div", { className: "ed-stack ed-reply-body", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
            /* @__PURE__ */ n.jsx(
              "button",
              {
                "aria-label": "Close reply",
                onClick: () => {
                  to(), jn.current?.close();
                },
                children: /* @__PURE__ */ n.jsx(Rt, {})
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                onClick: () => {
                  to(), Oo(!Ri);
                },
                children: Ri ? "Back" : "Drafts"
              }
            )
          ] }),
          Ri ? /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
            !Object.keys($r).length && /* @__PURE__ */ n.jsx("small", { children: "No reply drafts yet." }),
            Object.values($r).map((f) => /* @__PURE__ */ n.jsxs(
              "button",
              {
                onClick: () => Ol(f.target),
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
                  Xa(Tt),
                  " · ",
                  Tt.time
                ] })
              ] }),
              /* @__PURE__ */ n.jsx("div", { className: "ed-copy", children: Tt.text }),
              Tt.media && /* @__PURE__ */ n.jsx(sd, { media: Tt.media }),
              /* @__PURE__ */ n.jsxs("small", { children: [
                "Replying to ",
                /* @__PURE__ */ n.jsxs("b", { children: [
                  "@",
                  Xa(Tt)
                ] })
              ] })
            ] }),
            /* @__PURE__ */ n.jsx(
              C1,
              {
                replying: !0,
                tokens: Qe,
                avatar: /* @__PURE__ */ n.jsx(un, { name: r }),
                draft: Dn,
                publish: (f) => {
                  const j = en(Tt), P = Date.now();
                  d((le) => ({
                    ...S(le, Tt.author),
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
                      ...le.mine
                    ]
                  })), zn(P), eo((le) => {
                    const ve = { ...le };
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
              const j = new FormData(f.currentTarget), P = (Be) => String(j.get(Be) ?? "").trim(), le = P("name"), ve = P("topic"), Te = P("lookingFor");
              if (!le || !ve || !Te) {
                _o("Complete all three fields.");
                return;
              }
              if (We.some((Be) => Be.toLowerCase() === le.toLowerCase())) {
                _o("This name is taken.");
                return;
              }
              const He = We.length;
              d((Be) => ({
                ...Be,
                createdGroups: [
                  ...Be.createdGroups,
                  {
                    name: le,
                    topic: ve,
                    lookingFor: Te,
                    followers: 0,
                    minimums: Object.fromEntries(
                      wd.filter(([Ye]) => P(Ye) !== "").map(([Ye]) => [Ye, Number(P(Ye))])
                    )
                  }
                ],
                joined: [...Be.joined, He]
              })), f.currentTarget.reset(), Zn.current?.close(), Hs(le), Ee("Community created on this device");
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
                    children: /* @__PURE__ */ n.jsx(Rt, {})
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
                wd.map(([f, j]) => /* @__PURE__ */ n.jsxs("label", { children: [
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
        /* @__PURE__ */ n.jsx("button", { "aria-label": "Close", onClick: () => Ze.current?.close(), children: /* @__PURE__ */ n.jsx(Rt, {}) })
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
const jd = "eukleia.demo.profile", Jw = "https://eukleia-solana.quickstone19.chatgpt.site", bd = location.hostname.endsWith(".github.io") || ["localhost", "127.0.0.1"].includes(location.hostname), e4 = new URLSearchParams(location.search).get("open") === "app";
async function t4() {
  const r = await fetch("/api/session", { cache: "no-store", credentials: "same-origin", redirect: "error" });
  if (r.status === 401) return null;
  if (!r.ok) throw Error("Session unavailable");
  const i = await r.json();
  if (!i?.id || !i.name) throw Error("Invalid account");
  return i;
}
function n4() {
  const [r, i] = A.useState(() => {
    try {
      return localStorage.getItem(jd) ?? "";
    } catch {
      return "";
    }
  }), [a, o] = A.useState(null), [c, d] = A.useState(null), [p, m] = A.useState(!1), [y, g] = A.useState(""), [v, x] = A.useState(""), k = document.querySelector("#registration");
  A.useEffect(() => {
    const b = document.querySelectorAll("[data-profile], [data-open-demo]");
    function M(F) {
      m(F.currentTarget.hasAttribute("data-open-demo")), x("");
    }
    return b.forEach((F) => F.addEventListener("click", M)), () => b.forEach((F) => F.removeEventListener("click", M));
  }, []);
  function E(b) {
    k?.close(), i(b), d("demo"), x("");
  }
  A.useEffect(() => {
    if (bd) return;
    let b = !0;
    async function M() {
      try {
        const F = await t4();
        if (!b) return;
        o(F), F || d((G) => G === "account" ? null : G), F && e4 && new URLSearchParams(location.search).has("open") && (history.replaceState(null, "", "/"), k?.close(), d("account"));
      } catch {
        b && (d((F) => F === "account" ? null : F), o(null), x("Could not verify your account. Please try signing in again."));
      }
    }
    return M(), window.addEventListener("focus", M), () => {
      b = !1, window.removeEventListener("focus", M);
    };
  }, [k]), A.useEffect(() => {
    document.querySelectorAll("[data-profile]").forEach((b) => {
      b.textContent = a || r ? "My profile" : "Login";
    });
  }, [r, a]);
  function C() {
    if (c === "account") {
      d(null), window.location.assign("/signout-with-chatgpt?return_to=%2F");
      return;
    }
    try {
      localStorage.removeItem(jd);
    } catch {
    }
    d(null), i(""), g(""), x("");
  }
  return c === "account" && a ? wi.createPortal(/* @__PURE__ */ n.jsx(bp, { user: a.name, accountId: a.id, exit: C }, a.id), document.body) : c === "demo" ? wi.createPortal(/* @__PURE__ */ n.jsx(bp, { user: r, exit: C }), document.body) : /* @__PURE__ */ n.jsxs("div", { className: "login-card", children: [
    /* @__PURE__ */ n.jsx("button", { type: "button", className: "login-close", "aria-label": "Close", onClick: () => k?.close(), children: /* @__PURE__ */ n.jsx(Rt, { size: 20 }) }),
    /* @__PURE__ */ n.jsxs("div", { className: "login-panel", children: [
      p ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
        /* @__PURE__ */ n.jsx("h2", { children: "Create a demo profile" }),
        /* @__PURE__ */ n.jsx("p", { children: "Saved in this browser only." }),
        /* @__PURE__ */ n.jsxs("form", { onSubmit: (b) => {
          b.preventDefault();
          const M = y.trim();
          if (M.length < 2) {
            x("Enter at least two characters.");
            return;
          }
          try {
            localStorage.setItem(jd, M);
          } catch {
          }
          m(!1), E(M);
        }, children: [
          /* @__PURE__ */ n.jsx("label", { htmlFor: "demo-name", children: "Trader name" }),
          /* @__PURE__ */ n.jsx("input", { autoFocus: !0, id: "demo-name", autoComplete: "nickname", minLength: 2, maxLength: 32, required: !0, value: y, onChange: (b) => g(b.target.value) }),
          /* @__PURE__ */ n.jsxs("button", { type: "submit", className: "login-action", children: [
            "Create demo profile ",
            /* @__PURE__ */ n.jsx(Gu, { size: 18 })
          ] })
        ] }),
        /* @__PURE__ */ n.jsx("button", { className: "login-link", onClick: () => {
          m(!1), x("");
        }, children: "Back to login" })
      ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
        /* @__PURE__ */ n.jsx("h2", { children: a?.name || "Welcome to Eukleia" }),
        /* @__PURE__ */ n.jsx("p", { children: a ? "Signed in with ChatGPT. Trading is simulated." : "Use your ChatGPT account or explore as a guest." }),
        /* @__PURE__ */ n.jsxs("div", { className: "login-providers", children: [
          a ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
            /* @__PURE__ */ n.jsxs("a", { className: "login-action", href: "/?open=app", target: "_top", children: [
              "Open Eukleia ",
              /* @__PURE__ */ n.jsx(Gu, { size: 18 })
            ] }),
            /* @__PURE__ */ n.jsx("a", { className: "login-link", href: "/signout-with-chatgpt?return_to=%2F", target: "_top", children: "Sign out" })
          ] }) : /* @__PURE__ */ n.jsxs(
            "a",
            {
              className: "login-action",
              target: "_top",
              href: bd ? Jw + "/?open=app" : "/signin-with-chatgpt?return_to=%2F%3Fopen%3Dapp",
              children: [
                "Sign in with ChatGPT ",
                /* @__PURE__ */ n.jsx(Gu, { size: 18 })
              ]
            }
          ),
          /* @__PURE__ */ n.jsxs("small", { className: "login-notice", children: [
            bd && "Account access is currently invite-only. ",
            "Eukleia uses your ChatGPT account ID, email and optional name to identify your profile. Trades and preferences stay in this browser."
          ] }),
          /* @__PURE__ */ n.jsx("div", { className: "login-divider", children: "GUEST ACCESS" }),
          /* @__PURE__ */ n.jsx("button", { className: "login-provider", onClick: () => E(r || "Alex"), children: r ? "Open demo" : "Try demo" })
        ] }),
        r ? /* @__PURE__ */ n.jsx("button", { className: "login-link", onClick: C, children: "Forget demo profile" }) : /* @__PURE__ */ n.jsx("p", { className: "login-bottom", children: /* @__PURE__ */ n.jsx("button", { className: "login-link", onClick: () => m(!0), children: "Create a demo profile" }) })
      ] }),
      v && /* @__PURE__ */ n.jsx("p", { className: "login-message", role: "status", children: v })
    ] })
  ] });
}
const Pd = window.matchMedia("(max-width: 760px)");
function r4(r) {
  return Pd.addEventListener("change", r), () => Pd.removeEventListener("change", r);
}
function s4() {
  const r = A.useSyncExternalStore(r4, () => Pd.matches), i = r ? 10 : 22, a = r ? 4 : 6, o = 0.87, c = `calc((100% - ${(i - 1) * a}px) * ${o / i})`;
  return /* @__PURE__ */ n.jsx(
    vm,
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
const ec = document.querySelector("#data-grid-hero");
ec && (Nl.createRoot(ec).render(/* @__PURE__ */ n.jsx(s4, {})), "IntersectionObserver" in window && new IntersectionObserver(([i]) => {
  ec.classList.toggle("grid-offscreen", !i.isIntersecting);
}).observe(ec));
const Sp = document.querySelector("#login-root");
Sp && Nl.createRoot(Sp).render(/* @__PURE__ */ n.jsx(n4, {}));
const Ep = document.querySelector("#features-root");
Ep && wi.flushSync(() => Nl.createRoot(Ep).render(/* @__PURE__ */ n.jsx(Ig, {})));
const Cp = document.querySelector("#networks-root");
Cp && wi.flushSync(() => Nl.createRoot(Cp).render(/* @__PURE__ */ n.jsx($g, {})));
const Np = document.querySelector("#feed-preview");
Np && Nl.createRoot(Np).render(/* @__PURE__ */ n.jsx(yg, {}));
