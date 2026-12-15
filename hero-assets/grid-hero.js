function Ey(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Vu = { exports: {} }, ll = {}, Zu = { exports: {} }, nt = {};
var o1;
function Cy() {
  if (o1) return nt;
  o1 = 1;
  var r = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), a = /* @__PURE__ */ Symbol.for("react.fragment"), s = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), f = /* @__PURE__ */ Symbol.for("react.provider"), p = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), y = /* @__PURE__ */ Symbol.for("react.suspense"), x = /* @__PURE__ */ Symbol.for("react.memo"), g = /* @__PURE__ */ Symbol.for("react.lazy"), w = Symbol.iterator;
  function k(C) {
    return C === null || typeof C != "object" ? null : (C = w && C[w] || C["@@iterator"], typeof C == "function" ? C : null);
  }
  var b = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, S = Object.assign, E = {};
  function L(C, T, N) {
    this.props = C, this.context = T, this.refs = E, this.updater = N || b;
  }
  L.prototype.isReactComponent = {}, L.prototype.setState = function(C, T) {
    if (typeof C != "object" && typeof C != "function" && C != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, C, T, "setState");
  }, L.prototype.forceUpdate = function(C) {
    this.updater.enqueueForceUpdate(this, C, "forceUpdate");
  };
  function $() {
  }
  $.prototype = L.prototype;
  function K(C, T, N) {
    this.props = C, this.context = T, this.refs = E, this.updater = N || b;
  }
  var H = K.prototype = new $();
  H.constructor = K, S(H, L.prototype), H.isPureReactComponent = !0;
  var F = Array.isArray, _ = Object.prototype.hasOwnProperty, G = { current: null }, ie = { key: !0, ref: !0, __self: !0, __source: !0 };
  function q(C, T, N) {
    var B, X = {}, ne = null, se = null;
    if (T != null) for (B in T.ref !== void 0 && (se = T.ref), T.key !== void 0 && (ne = "" + T.key), T) _.call(T, B) && !ie.hasOwnProperty(B) && (X[B] = T[B]);
    var ue = arguments.length - 2;
    if (ue === 1) X.children = N;
    else if (1 < ue) {
      for (var ae = Array(ue), me = 0; me < ue; me++) ae[me] = arguments[me + 2];
      X.children = ae;
    }
    if (C && C.defaultProps) for (B in ue = C.defaultProps, ue) X[B] === void 0 && (X[B] = ue[B]);
    return { $$typeof: r, type: C, key: ne, ref: se, props: X, _owner: G.current };
  }
  function ee(C, T) {
    return { $$typeof: r, type: C.type, key: T, ref: C.ref, props: C.props, _owner: C._owner };
  }
  function z(C) {
    return typeof C == "object" && C !== null && C.$$typeof === r;
  }
  function Y(C) {
    var T = { "=": "=0", ":": "=2" };
    return "$" + C.replace(/[=:]/g, function(N) {
      return T[N];
    });
  }
  var Z = /\/+/g;
  function de(C, T) {
    return typeof C == "object" && C !== null && C.key != null ? Y("" + C.key) : T.toString(36);
  }
  function ce(C, T, N, B, X) {
    var ne = typeof C;
    (ne === "undefined" || ne === "boolean") && (C = null);
    var se = !1;
    if (C === null) se = !0;
    else switch (ne) {
      case "string":
      case "number":
        se = !0;
        break;
      case "object":
        switch (C.$$typeof) {
          case r:
          case i:
            se = !0;
        }
    }
    if (se) return se = C, X = X(se), C = B === "" ? "." + de(se, 0) : B, F(X) ? (N = "", C != null && (N = C.replace(Z, "$&/") + "/"), ce(X, T, N, "", function(me) {
      return me;
    })) : X != null && (z(X) && (X = ee(X, N + (!X.key || se && se.key === X.key ? "" : ("" + X.key).replace(Z, "$&/") + "/") + C)), T.push(X)), 1;
    if (se = 0, B = B === "" ? "." : B + ":", F(C)) for (var ue = 0; ue < C.length; ue++) {
      ne = C[ue];
      var ae = B + de(ne, ue);
      se += ce(ne, T, N, ae, X);
    }
    else if (ae = k(C), typeof ae == "function") for (C = ae.call(C), ue = 0; !(ne = C.next()).done; ) ne = ne.value, ae = B + de(ne, ue++), se += ce(ne, T, N, ae, X);
    else if (ne === "object") throw T = String(C), Error("Objects are not valid as a React child (found: " + (T === "[object Object]" ? "object with keys {" + Object.keys(C).join(", ") + "}" : T) + "). If you meant to render a collection of children, use an array instead.");
    return se;
  }
  function I(C, T, N) {
    if (C == null) return C;
    var B = [], X = 0;
    return ce(C, B, "", "", function(ne) {
      return T.call(N, ne, X++);
    }), B;
  }
  function R(C) {
    if (C._status === -1) {
      var T = C._result;
      T = T(), T.then(function(N) {
        (C._status === 0 || C._status === -1) && (C._status = 1, C._result = N);
      }, function(N) {
        (C._status === 0 || C._status === -1) && (C._status = 2, C._result = N);
      }), C._status === -1 && (C._status = 0, C._result = T);
    }
    if (C._status === 1) return C._result.default;
    throw C._result;
  }
  var W = { current: null }, O = { transition: null }, V = { ReactCurrentDispatcher: W, ReactCurrentBatchConfig: O, ReactCurrentOwner: G };
  function J() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return nt.Children = { map: I, forEach: function(C, T, N) {
    I(C, function() {
      T.apply(this, arguments);
    }, N);
  }, count: function(C) {
    var T = 0;
    return I(C, function() {
      T++;
    }), T;
  }, toArray: function(C) {
    return I(C, function(T) {
      return T;
    }) || [];
  }, only: function(C) {
    if (!z(C)) throw Error("React.Children.only expected to receive a single React element child.");
    return C;
  } }, nt.Component = L, nt.Fragment = a, nt.Profiler = c, nt.PureComponent = K, nt.StrictMode = s, nt.Suspense = y, nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = V, nt.act = J, nt.cloneElement = function(C, T, N) {
    if (C == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + C + ".");
    var B = S({}, C.props), X = C.key, ne = C.ref, se = C._owner;
    if (T != null) {
      if (T.ref !== void 0 && (ne = T.ref, se = G.current), T.key !== void 0 && (X = "" + T.key), C.type && C.type.defaultProps) var ue = C.type.defaultProps;
      for (ae in T) _.call(T, ae) && !ie.hasOwnProperty(ae) && (B[ae] = T[ae] === void 0 && ue !== void 0 ? ue[ae] : T[ae]);
    }
    var ae = arguments.length - 2;
    if (ae === 1) B.children = N;
    else if (1 < ae) {
      ue = Array(ae);
      for (var me = 0; me < ae; me++) ue[me] = arguments[me + 2];
      B.children = ue;
    }
    return { $$typeof: r, type: C.type, key: X, ref: ne, props: B, _owner: se };
  }, nt.createContext = function(C) {
    return C = { $$typeof: p, _currentValue: C, _currentValue2: C, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, C.Provider = { $$typeof: f, _context: C }, C.Consumer = C;
  }, nt.createElement = q, nt.createFactory = function(C) {
    var T = q.bind(null, C);
    return T.type = C, T;
  }, nt.createRef = function() {
    return { current: null };
  }, nt.forwardRef = function(C) {
    return { $$typeof: m, render: C };
  }, nt.isValidElement = z, nt.lazy = function(C) {
    return { $$typeof: g, _payload: { _status: -1, _result: C }, _init: R };
  }, nt.memo = function(C, T) {
    return { $$typeof: x, type: C, compare: T === void 0 ? null : T };
  }, nt.startTransition = function(C) {
    var T = O.transition;
    O.transition = {};
    try {
      C();
    } finally {
      O.transition = T;
    }
  }, nt.unstable_act = J, nt.useCallback = function(C, T) {
    return W.current.useCallback(C, T);
  }, nt.useContext = function(C) {
    return W.current.useContext(C);
  }, nt.useDebugValue = function() {
  }, nt.useDeferredValue = function(C) {
    return W.current.useDeferredValue(C);
  }, nt.useEffect = function(C, T) {
    return W.current.useEffect(C, T);
  }, nt.useId = function() {
    return W.current.useId();
  }, nt.useImperativeHandle = function(C, T, N) {
    return W.current.useImperativeHandle(C, T, N);
  }, nt.useInsertionEffect = function(C, T) {
    return W.current.useInsertionEffect(C, T);
  }, nt.useLayoutEffect = function(C, T) {
    return W.current.useLayoutEffect(C, T);
  }, nt.useMemo = function(C, T) {
    return W.current.useMemo(C, T);
  }, nt.useReducer = function(C, T, N) {
    return W.current.useReducer(C, T, N);
  }, nt.useRef = function(C) {
    return W.current.useRef(C);
  }, nt.useState = function(C) {
    return W.current.useState(C);
  }, nt.useSyncExternalStore = function(C, T, N) {
    return W.current.useSyncExternalStore(C, T, N);
  }, nt.useTransition = function() {
    return W.current.useTransition();
  }, nt.version = "18.3.1", nt;
}
var i1;
function Pd() {
  return i1 || (i1 = 1, Zu.exports = Cy()), Zu.exports;
}
var l1;
function Ny() {
  if (l1) return ll;
  l1 = 1;
  var r = Pd(), i = /* @__PURE__ */ Symbol.for("react.element"), a = /* @__PURE__ */ Symbol.for("react.fragment"), s = Object.prototype.hasOwnProperty, c = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(m, y, x) {
    var g, w = {}, k = null, b = null;
    x !== void 0 && (k = "" + x), y.key !== void 0 && (k = "" + y.key), y.ref !== void 0 && (b = y.ref);
    for (g in y) s.call(y, g) && !f.hasOwnProperty(g) && (w[g] = y[g]);
    if (m && m.defaultProps) for (g in y = m.defaultProps, y) w[g] === void 0 && (w[g] = y[g]);
    return { $$typeof: i, type: m, key: k, ref: b, props: w, _owner: c.current };
  }
  return ll.Fragment = a, ll.jsx = p, ll.jsxs = p, ll;
}
var a1;
function Ty() {
  return a1 || (a1 = 1, Vu.exports = Ny()), Vu.exports;
}
var n = Ty(), A = Pd();
const My = (r) => (r.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function Ly(r, i, a = []) {
  if (i == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: My(r),
    size: 24,
    node: i,
    ...a.length > 0 ? { aliases: a } : {}
  };
}
const Ry = (r) => {
  let i = "", a = !1;
  for (const s of r) {
    if (s === "-" || s === "_" || s <= " ") {
      a = i.length > 0;
      continue;
    }
    i.length === 0 ? i += s.toLowerCase() : i += a ? s.toUpperCase() : s, a = !1;
  }
  return i;
}, Ay = (r) => {
  const i = Ry(r);
  return i.charAt(0).toUpperCase() + i.slice(1);
}, bd = (...r) => {
  const i = /* @__PURE__ */ new Set();
  for (const a of r)
    if (typeof a == "string")
      for (const s of a.split(/\s+/))
        s && i.add(s);
  return [...i].join(" ");
}, ai = {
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
function _y(r, i = {}) {
  const a = i.attributeNames ?? {}, s = (k) => a[k] ?? k, c = r.size ?? r.width ?? ai.width, f = r.size ?? r.height ?? ai.height, p = r.aliases?.filter((k) => typeof k == "string" && k.trim() !== "").map((k) => `lucide-${k}`) ?? [], m = [...r.name ? [`lucide-${r.name}`] : [], ...p], y = i.className?.split(" ").filter(Boolean) ?? [], x = i.includeDefaultClasses === !1 ? bd(...y) : bd("lucide", ...m, ...y);
  let g = i.strokeWidth ?? ai["stroke-width"];
  if (i.absoluteStrokeWidth) {
    const k = Number(g) * Number(r.size ?? r.width ?? ai.width) / Number(i.size ?? i.width ?? ai.width);
    Number.isFinite(k) && (g = k);
  }
  return [
    "svg",
    {
      ...Object.entries(ai).reduce((k, [b, S]) => (k[s(b)] = S, k), {}),
      ..."color" in i && i.color && {
        [s("stroke")]: i.color
      },
      ..."size" in i && Yu(i.size) && {
        [s("width")]: i.size,
        [s("height")]: i.size
      },
      ..."width" in i && Yu(i.width) && {
        [s("width")]: i.width
      },
      ..."height" in i && Yu(i.height) && {
        [s("height")]: i.height
      },
      [s("stroke-width")]: g,
      ...x && {
        [s("class")]: x
      },
      [s("viewBox")]: `0 0 ${c} ${f}`,
      ...i.hasA11yProp === !1 ? {
        [s("aria-hidden")]: "true"
      } : {},
      ..."attributes" in i && i.attributes
    },
    r.node.map((k) => {
      const [b, S, E] = k, L = i.nonScalingStroke ? { [s("vector-effect")]: "non-scaling-stroke", ...S } : S;
      return E ? [b, L, E] : [b, L];
    })
  ];
}
function zy(r, i = {}) {
  return _y(r, {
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
const By = (r) => {
  if (r == null || typeof r != "object")
    return !1;
  for (const i in r)
    if (Object.prototype.hasOwnProperty.call(r, i) && (i.startsWith("aria-") || i === "role" || i === "title") && r[i] != null)
      return !0;
  return !1;
}, Py = A.createContext({}), Dy = () => A.useContext(Py), Oy = A.forwardRef(
  ({
    color: r,
    size: i,
    width: a,
    height: s,
    strokeWidth: c,
    absoluteStrokeWidth: f,
    nonScalingStroke: p,
    className: m = "",
    children: y,
    iconNode: x = [],
    icon: g = {
      node: x,
      aliases: [],
      size: 24
    },
    ...w
  }, k) => {
    const {
      size: b = 24,
      strokeWidth: S = 2,
      absoluteStrokeWidth: E = !1,
      nonScalingStroke: L = !1,
      color: $ = "currentColor",
      className: K = ""
    } = Dy() ?? {}, H = By(w), [F, _, G = []] = zy(g, {
      color: r ?? $,
      width: a ?? i ?? b,
      height: s ?? i ?? b,
      strokeWidth: c ?? S,
      absoluteStrokeWidth: f ?? E,
      nonScalingStroke: p ?? L,
      className: bd(K, m),
      hasA11yProp: H,
      attributes: w
    });
    return A.createElement(
      F,
      {
        ref: k,
        ..._
      },
      [
        ...G.map(([ie, q]) => A.createElement(ie, q)),
        ...Array.isArray(y) ? y : [y]
      ]
    );
  }
);
function Se(r, i = [], a = []) {
  const s = typeof r == "string" ? Ly(r, i, a) : r, c = A.forwardRef(
    ({ className: f, ...p }, m) => A.createElement(Oy, {
      ref: m,
      icon: s,
      className: f,
      ...p
    })
  );
  return s.name && (c.displayName = Ay(s.name)), c;
}
const Np = {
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
Np.node;
const Iy = Se(Np), Tp = {
  name: "arrow-down-up",
  size: 24,
  node: [
    ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
    ["path", { d: "M7 20V4", key: "1yoxec" }],
    ["path", { d: "m21 8-4-4-4 4", key: "1c9v7m" }],
    ["path", { d: "M17 4v16", key: "7dpous" }]
  ]
};
Tp.node;
const Fy = Se(Tp), Mp = {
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
Mp.node;
const Uy = Se(Mp), Lp = {
  name: "arrow-left",
  size: 24,
  node: [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]
};
Lp.node;
const Rp = Se(Lp), Ap = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
Ap.node;
const Gu = Se(Ap), _p = {
  name: "arrow-up-right",
  size: 24,
  node: [
    ["path", { d: "M7 7h10v10", key: "1tivn9" }],
    ["path", { d: "M7 17 17 7", key: "1vkiza" }]
  ]
};
_p.node;
const Ku = Se(_p), zp = {
  name: "arrow-up",
  size: 24,
  node: [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }]
  ]
};
zp.node;
const Hy = Se(zp), Bp = {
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
Bp.node;
const xo = Se(Bp), Pp = {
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
Pp.node;
const c1 = Se(Pp), Dp = {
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
Dp.node;
const qy = Se(Dp), Op = {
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
Op.node;
const vo = Se(Op), Ip = {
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
Ip.node;
const $y = Se(Ip), Fp = {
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
Fp.node;
const Up = Se(Fp), Hp = {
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
Hp.node;
const qp = Se(Hp), $p = {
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
$p.node;
const Wy = Se($p), Wp = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
Wp.node;
const gl = Se(Wp), Vp = {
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
Vp.node;
const Vy = Se(Vp), Zp = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
Zp.node;
const Yp = Se(Zp), Gp = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
Gp.node;
const Zy = Se(Gp), Kp = {
  name: "chevron-up",
  size: 24,
  node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
};
Kp.node;
const Xp = Se(Kp), Qp = {
  name: "chevrons-left",
  size: 24,
  node: [
    ["path", { d: "m11 17-5-5 5-5", key: "13zhaf" }],
    ["path", { d: "m18 17-5-5 5-5", key: "h8a8et" }]
  ]
};
Qp.node;
const u1 = Se(Qp), Jp = {
  name: "chevrons-right",
  size: 24,
  node: [
    ["path", { d: "m6 17 5-5-5-5", key: "xnjwq" }],
    ["path", { d: "m13 17 5-5-5-5", key: "17xmmf" }]
  ]
};
Jp.node;
const d1 = Se(Jp), e0 = {
  name: "chevrons-up",
  size: 24,
  node: [
    ["path", { d: "m17 11-5-5-5 5", key: "e8nh98" }],
    ["path", { d: "m17 18-5-5-5 5", key: "2avn1x" }]
  ]
};
e0.node;
const Yy = Se(e0), t0 = {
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
t0.node;
const n0 = Se(t0), r0 = {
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
r0.node;
const Gy = Se(r0), s0 = {
  name: "coins",
  size: 24,
  node: [
    ["path", { d: "M13.744 17.736a6 6 0 1 1-7.48-7.48", key: "bq4yh3" }],
    ["path", { d: "M15 6h1v4", key: "11y1tn" }],
    ["path", { d: "m6.134 14.768.866-.5 2 3.464", key: "17snzx" }],
    ["circle", { cx: "16", cy: "8", r: "6", key: "14bfc9" }]
  ]
};
s0.node;
const o0 = Se(s0), i0 = {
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
i0.node;
const l0 = Se(i0), a0 = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
a0.node;
const tc = Se(a0), c0 = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
c0.node;
const Ky = Se(c0), u0 = {
  name: "eighth-notes",
  size: 24,
  node: [
    ["path", { d: "M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19", key: "uy6ho8" }],
    ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }],
    ["circle", { cx: "6", cy: "19", r: "3", key: "1kj8tv" }]
  ],
  aliases: ["music"]
};
u0.node;
const d0 = Se(u0), f0 = {
  name: "ellipsis",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
    ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
  ],
  aliases: ["more-horizontal"]
};
f0.node;
const ul = Se(f0), h0 = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
h0.node;
const Sd = Se(h0), p0 = {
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
p0.node;
const dl = Se(p0), m0 = {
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
m0.node;
const vr = Se(m0), y0 = {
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
y0.node;
const g0 = Se(y0), x0 = {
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
x0.node;
const Xy = Se(x0), v0 = {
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
v0.node;
const w0 = Se(v0), k0 = {
  name: "globe",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }]
  ]
};
k0.node;
const gc = Se(k0), j0 = {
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
j0.node;
const f1 = Se(j0), b0 = {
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
b0.node;
const In = Se(b0), S0 = {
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
S0.node;
const Qy = Se(S0), E0 = {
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
E0.node;
const C0 = Se(E0), N0 = {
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
N0.node;
const Jy = Se(N0), T0 = {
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
T0.node;
const eg = Se(T0), M0 = {
  name: "layout-grid",
  size: 24,
  node: [
    ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
    ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
    ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
    ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
  ]
};
M0.node;
const h1 = Se(M0), L0 = {
  name: "link-horizontal",
  size: 24,
  node: [
    ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
    ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
    ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
  ],
  aliases: ["link-2"]
};
L0.node;
const nc = Se(L0), R0 = {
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
R0.node;
const tg = Se(R0), A0 = {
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
const p1 = Se(A0), _0 = {
  name: "lock-keyhole",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "16", r: "1", key: "1au0dj" }],
    ["rect", { x: "3", y: "10", width: "18", height: "12", rx: "2", key: "6s8ecr" }],
    ["path", { d: "M7 10V7a5 5 0 0 1 10 0v3", key: "1pqi11" }]
  ]
};
_0.node;
const ng = Se(_0), z0 = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
z0.node;
const Dd = Se(z0), B0 = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
B0.node;
const m1 = Se(B0), P0 = {
  name: "mail",
  size: 24,
  node: [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
  ]
};
P0.node;
const D0 = Se(P0), O0 = {
  name: "maximize-2",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "m21 3-7 7", key: "1l2asr" }],
    ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
    ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
  ]
};
O0.node;
const rg = Se(O0), I0 = {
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
I0.node;
const wo = Se(I0), F0 = {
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
F0.node;
const Od = Se(F0), U0 = {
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
U0.node;
const sg = Se(U0), H0 = {
  name: "panel-right-open",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M15 3v18", key: "14nvp0" }],
    ["path", { d: "m10 15-3-3 3-3", key: "1pgupc" }]
  ]
};
H0.node;
const Da = Se(H0), q0 = {
  name: "pause",
  size: 24,
  node: [
    ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
    ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
  ]
};
q0.node;
const og = Se(q0), $0 = {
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
$0.node;
const ig = Se($0), W0 = {
  name: "percent",
  size: 24,
  node: [
    ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
    ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
  ]
};
W0.node;
const lg = Se(W0), V0 = {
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
V0.node;
const di = Se(V0), Z0 = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
Z0.node;
const fi = Se(Z0), Y0 = {
  name: "repeat-2",
  size: 24,
  node: [
    ["path", { d: "m2 9 3-3 3 3", key: "1ltn5i" }],
    ["path", { d: "M13 18H7a2 2 0 0 1-2-2V6", key: "1r6tfw" }],
    ["path", { d: "m22 15-3 3-3-3", key: "4rnwn2" }],
    ["path", { d: "M11 6h6a2 2 0 0 1 2 2v10", key: "2f72bc" }]
  ]
};
Y0.node;
const yo = Se(Y0), G0 = {
  name: "rotate-ccw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]
};
G0.node;
const ag = Se(G0), K0 = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
K0.node;
const ds = Se(K0), X0 = {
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
X0.node;
const Q0 = Se(X0), J0 = {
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
J0.node;
const Ed = Se(J0), em = {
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
em.node;
const mi = Se(em), tm = {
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
tm.node;
const cg = Se(tm), nm = {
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
nm.node;
const ug = Se(nm), rm = {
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
rm.node;
const rc = Se(rm), sm = {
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
sm.node;
const Cd = Se(sm), om = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ]
};
om.node;
const dg = Se(om), im = {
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
im.node;
const lm = Se(im), am = {
  name: "user-round",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
    ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }]
  ],
  aliases: ["user-2"]
};
am.node;
const uc = Se(am), cm = {
  name: "user",
  size: 24,
  node: [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
  ]
};
cm.node;
const fg = Se(cm), um = {
  name: "users",
  size: 24,
  node: [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
  ]
};
um.node;
const ko = Se(um), dm = {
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
dm.node;
const Xu = Se(dm), fm = {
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
fm.node;
const sc = Se(fm), hm = {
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
hm.node;
const yi = Se(hm), pm = {
  name: "waves-horizontal",
  size: 24,
  node: [
    ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0", key: "8ddzzs" }],
    ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0", key: "1wj4st" }],
    ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0", key: "69x50u" }]
  ],
  aliases: ["waves"]
};
pm.node;
const hg = Se(pm), mm = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
mm.node;
const Rt = Se(mm), ym = {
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
ym.node;
const pg = Se(ym), mg = [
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
  return /* @__PURE__ */ n.jsx("div", { className: "theses-world", children: [0, 3, 6].map((r) => /* @__PURE__ */ n.jsx("div", { className: "theses-track", children: [0, 1, 2, 3].map((i) => /* @__PURE__ */ n.jsx("div", { className: "theses-group" + (i ? " theses-copy" : ""), "aria-hidden": !!i, children: mg.slice(r, r + 3).map(([a, s, c, f, p, m, y, x, g, w]) => /* @__PURE__ */ n.jsxs("article", { className: "thesis", children: [
    /* @__PURE__ */ n.jsxs("header", { children: [
      /* @__PURE__ */ n.jsx("img", { src: "feed-avatars/" + c + ".jpg", alt: "", loading: "lazy" }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx("b", { children: a }),
        /* @__PURE__ */ n.jsxs("small", { children: [
          "@",
          s,
          " · ",
          f
        ] })
      ] }),
      /* @__PURE__ */ n.jsx(mi, {}),
      /* @__PURE__ */ n.jsx(vo, {})
    ] }),
    /* @__PURE__ */ n.jsxs("p", { children: [
      /* @__PURE__ */ n.jsx("strong", { children: p }),
      " ",
      m
    ] }),
    /* @__PURE__ */ n.jsxs("footer", { children: [
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx(wo, {}),
        y
      ] }),
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx(yo, {}),
        x
      ] }),
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx(In, {}),
        g
      ] }),
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx(vr, {}),
        w
      ] }),
      /* @__PURE__ */ n.jsxs("b", { children: [
        "Buy ",
        p.slice(1)
      ] })
    ] })
  ] }, s)) }, i)) }, r)) });
}
var Qu = { exports: {} }, Cn = {}, Ju = { exports: {} }, ed = {};
var y1;
function gg() {
  return y1 || (y1 = 1, (function(r) {
    function i(O, V) {
      var J = O.length;
      O.push(V);
      e: for (; 0 < J; ) {
        var C = J - 1 >>> 1, T = O[C];
        if (0 < c(T, V)) O[C] = V, O[J] = T, J = C;
        else break e;
      }
    }
    function a(O) {
      return O.length === 0 ? null : O[0];
    }
    function s(O) {
      if (O.length === 0) return null;
      var V = O[0], J = O.pop();
      if (J !== V) {
        O[0] = J;
        e: for (var C = 0, T = O.length, N = T >>> 1; C < N; ) {
          var B = 2 * (C + 1) - 1, X = O[B], ne = B + 1, se = O[ne];
          if (0 > c(X, J)) ne < T && 0 > c(se, X) ? (O[C] = se, O[ne] = J, C = ne) : (O[C] = X, O[B] = J, C = B);
          else if (ne < T && 0 > c(se, J)) O[C] = se, O[ne] = J, C = ne;
          else break e;
        }
      }
      return V;
    }
    function c(O, V) {
      var J = O.sortIndex - V.sortIndex;
      return J !== 0 ? J : O.id - V.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      r.unstable_now = function() {
        return f.now();
      };
    } else {
      var p = Date, m = p.now();
      r.unstable_now = function() {
        return p.now() - m;
      };
    }
    var y = [], x = [], g = 1, w = null, k = 3, b = !1, S = !1, E = !1, L = typeof setTimeout == "function" ? setTimeout : null, $ = typeof clearTimeout == "function" ? clearTimeout : null, K = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function H(O) {
      for (var V = a(x); V !== null; ) {
        if (V.callback === null) s(x);
        else if (V.startTime <= O) s(x), V.sortIndex = V.expirationTime, i(y, V);
        else break;
        V = a(x);
      }
    }
    function F(O) {
      if (E = !1, H(O), !S) if (a(y) !== null) S = !0, R(_);
      else {
        var V = a(x);
        V !== null && W(F, V.startTime - O);
      }
    }
    function _(O, V) {
      S = !1, E && (E = !1, $(q), q = -1), b = !0;
      var J = k;
      try {
        for (H(V), w = a(y); w !== null && (!(w.expirationTime > V) || O && !Y()); ) {
          var C = w.callback;
          if (typeof C == "function") {
            w.callback = null, k = w.priorityLevel;
            var T = C(w.expirationTime <= V);
            V = r.unstable_now(), typeof T == "function" ? w.callback = T : w === a(y) && s(y), H(V);
          } else s(y);
          w = a(y);
        }
        if (w !== null) var N = !0;
        else {
          var B = a(x);
          B !== null && W(F, B.startTime - V), N = !1;
        }
        return N;
      } finally {
        w = null, k = J, b = !1;
      }
    }
    var G = !1, ie = null, q = -1, ee = 5, z = -1;
    function Y() {
      return !(r.unstable_now() - z < ee);
    }
    function Z() {
      if (ie !== null) {
        var O = r.unstable_now();
        z = O;
        var V = !0;
        try {
          V = ie(!0, O);
        } finally {
          V ? de() : (G = !1, ie = null);
        }
      } else G = !1;
    }
    var de;
    if (typeof K == "function") de = function() {
      K(Z);
    };
    else if (typeof MessageChannel < "u") {
      var ce = new MessageChannel(), I = ce.port2;
      ce.port1.onmessage = Z, de = function() {
        I.postMessage(null);
      };
    } else de = function() {
      L(Z, 0);
    };
    function R(O) {
      ie = O, G || (G = !0, de());
    }
    function W(O, V) {
      q = L(function() {
        O(r.unstable_now());
      }, V);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, r.unstable_continueExecution = function() {
      S || b || (S = !0, R(_));
    }, r.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ee = 0 < O ? Math.floor(1e3 / O) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return k;
    }, r.unstable_getFirstCallbackNode = function() {
      return a(y);
    }, r.unstable_next = function(O) {
      switch (k) {
        case 1:
        case 2:
        case 3:
          var V = 3;
          break;
        default:
          V = k;
      }
      var J = k;
      k = V;
      try {
        return O();
      } finally {
        k = J;
      }
    }, r.unstable_pauseExecution = function() {
    }, r.unstable_requestPaint = function() {
    }, r.unstable_runWithPriority = function(O, V) {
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
      var J = k;
      k = O;
      try {
        return V();
      } finally {
        k = J;
      }
    }, r.unstable_scheduleCallback = function(O, V, J) {
      var C = r.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? C + J : C) : J = C, O) {
        case 1:
          var T = -1;
          break;
        case 2:
          T = 250;
          break;
        case 5:
          T = 1073741823;
          break;
        case 4:
          T = 1e4;
          break;
        default:
          T = 5e3;
      }
      return T = J + T, O = { id: g++, callback: V, priorityLevel: O, startTime: J, expirationTime: T, sortIndex: -1 }, J > C ? (O.sortIndex = J, i(x, O), a(y) === null && O === a(x) && (E ? ($(q), q = -1) : E = !0, W(F, J - C))) : (O.sortIndex = T, i(y, O), S || b || (S = !0, R(_))), O;
    }, r.unstable_shouldYield = Y, r.unstable_wrapCallback = function(O) {
      var V = k;
      return function() {
        var J = k;
        k = V;
        try {
          return O.apply(this, arguments);
        } finally {
          k = J;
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
  if (x1) return Cn;
  x1 = 1;
  var r = Pd(), i = xg();
  function a(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, o = 1; o < arguments.length; o++) t += "&args[]=" + encodeURIComponent(arguments[o]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var s = /* @__PURE__ */ new Set(), c = {};
  function f(e, t) {
    p(e, t), p(e + "Capture", t);
  }
  function p(e, t) {
    for (c[e] = t, e = 0; e < t.length; e++) s.add(t[e]);
  }
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), y = Object.prototype.hasOwnProperty, x = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, g = {}, w = {};
  function k(e) {
    return y.call(w, e) ? !0 : y.call(g, e) ? !1 : x.test(e) ? w[e] = !0 : (g[e] = !0, !1);
  }
  function b(e, t, o, l) {
    if (o !== null && o.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return l ? !1 : o !== null ? !o.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function S(e, t, o, l) {
    if (t === null || typeof t > "u" || b(e, t, o, l)) return !0;
    if (l) return !1;
    if (o !== null) switch (o.type) {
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
  function E(e, t, o, l, u, h, v) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = l, this.attributeNamespace = u, this.mustUseProperty = o, this.propertyName = e, this.type = t, this.sanitizeURL = h, this.removeEmptyString = v;
  }
  var L = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    L[e] = new E(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    L[t] = new E(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    L[e] = new E(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    L[e] = new E(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    L[e] = new E(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    L[e] = new E(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    L[e] = new E(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    L[e] = new E(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    L[e] = new E(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var $ = /[\-:]([a-z])/g;
  function K(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      $,
      K
    );
    L[t] = new E(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace($, K);
    L[t] = new E(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace($, K);
    L[t] = new E(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    L[e] = new E(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), L.xlinkHref = new E("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    L[e] = new E(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function H(e, t, o, l) {
    var u = L.hasOwnProperty(t) ? L[t] : null;
    (u !== null ? u.type !== 0 : l || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (S(t, o, u, l) && (o = null), l || u === null ? k(t) && (o === null ? e.removeAttribute(t) : e.setAttribute(t, "" + o)) : u.mustUseProperty ? e[u.propertyName] = o === null ? u.type === 3 ? !1 : "" : o : (t = u.attributeName, l = u.attributeNamespace, o === null ? e.removeAttribute(t) : (u = u.type, o = u === 3 || u === 4 && o === !0 ? "" : "" + o, l ? e.setAttributeNS(l, t, o) : e.setAttribute(t, o))));
  }
  var F = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, _ = /* @__PURE__ */ Symbol.for("react.element"), G = /* @__PURE__ */ Symbol.for("react.portal"), ie = /* @__PURE__ */ Symbol.for("react.fragment"), q = /* @__PURE__ */ Symbol.for("react.strict_mode"), ee = /* @__PURE__ */ Symbol.for("react.profiler"), z = /* @__PURE__ */ Symbol.for("react.provider"), Y = /* @__PURE__ */ Symbol.for("react.context"), Z = /* @__PURE__ */ Symbol.for("react.forward_ref"), de = /* @__PURE__ */ Symbol.for("react.suspense"), ce = /* @__PURE__ */ Symbol.for("react.suspense_list"), I = /* @__PURE__ */ Symbol.for("react.memo"), R = /* @__PURE__ */ Symbol.for("react.lazy"), W = /* @__PURE__ */ Symbol.for("react.offscreen"), O = Symbol.iterator;
  function V(e) {
    return e === null || typeof e != "object" ? null : (e = O && e[O] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var J = Object.assign, C;
  function T(e) {
    if (C === void 0) try {
      throw Error();
    } catch (o) {
      var t = o.stack.trim().match(/\n( *(at )?)/);
      C = t && t[1] || "";
    }
    return `
` + C + e;
  }
  var N = !1;
  function B(e, t) {
    if (!e || N) return "";
    N = !0;
    var o = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (re) {
          var l = re;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (re) {
          l = re;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (re) {
          l = re;
        }
        e();
      }
    } catch (re) {
      if (re && l && typeof re.stack == "string") {
        for (var u = re.stack.split(`
`), h = l.stack.split(`
`), v = u.length - 1, M = h.length - 1; 1 <= v && 0 <= M && u[v] !== h[M]; ) M--;
        for (; 1 <= v && 0 <= M; v--, M--) if (u[v] !== h[M]) {
          if (v !== 1 || M !== 1)
            do
              if (v--, M--, 0 > M || u[v] !== h[M]) {
                var P = `
` + u[v].replace(" at new ", " at ");
                return e.displayName && P.includes("<anonymous>") && (P = P.replace("<anonymous>", e.displayName)), P;
              }
            while (1 <= v && 0 <= M);
          break;
        }
      }
    } finally {
      N = !1, Error.prepareStackTrace = o;
    }
    return (e = e ? e.displayName || e.name : "") ? T(e) : "";
  }
  function X(e) {
    switch (e.tag) {
      case 5:
        return T(e.type);
      case 16:
        return T("Lazy");
      case 13:
        return T("Suspense");
      case 19:
        return T("SuspenseList");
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
  function ne(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ie:
        return "Fragment";
      case G:
        return "Portal";
      case ee:
        return "Profiler";
      case q:
        return "StrictMode";
      case de:
        return "Suspense";
      case ce:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Y:
        return (e.displayName || "Context") + ".Consumer";
      case z:
        return (e._context.displayName || "Context") + ".Provider";
      case Z:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case I:
        return t = e.displayName || null, t !== null ? t : ne(e.type) || "Memo";
      case R:
        t = e._payload, e = e._init;
        try {
          return ne(e(t));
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
        return ne(t);
      case 8:
        return t === q ? "StrictMode" : "Mode";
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
  function ae(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function me(e) {
    var t = ae(e) ? "checked" : "value", o = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), l = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
      var u = o.get, h = o.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return u.call(this);
      }, set: function(v) {
        l = "" + v, h.call(this, v);
      } }), Object.defineProperty(e, t, { enumerable: o.enumerable }), { getValue: function() {
        return l;
      }, setValue: function(v) {
        l = "" + v;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function Fe(e) {
    e._valueTracker || (e._valueTracker = me(e));
  }
  function _e(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var o = t.getValue(), l = "";
    return e && (l = ae(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== o ? (t.setValue(e), !0) : !1;
  }
  function ve(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Ie(e, t) {
    var o = t.checked;
    return J({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: o ?? e._wrapperState.initialChecked });
  }
  function ge(e, t) {
    var o = t.defaultValue == null ? "" : t.defaultValue, l = t.checked != null ? t.checked : t.defaultChecked;
    o = ue(t.value != null ? t.value : o), e._wrapperState = { initialChecked: l, initialValue: o, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Ae(e, t) {
    t = t.checked, t != null && H(e, "checked", t, !1);
  }
  function Ce(e, t) {
    Ae(e, t);
    var o = ue(t.value), l = t.type;
    if (o != null) l === "number" ? (o === 0 && e.value === "" || e.value != o) && (e.value = "" + o) : e.value !== "" + o && (e.value = "" + o);
    else if (l === "submit" || l === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Oe(e, t.type, o) : t.hasOwnProperty("defaultValue") && Oe(e, t.type, ue(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Ee(e, t, o) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var l = t.type;
      if (!(l !== "submit" && l !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, o || t === e.value || (e.value = t), e.defaultValue = t;
    }
    o = e.name, o !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, o !== "" && (e.name = o);
  }
  function Oe(e, t, o) {
    (t !== "number" || ve(e.ownerDocument) !== e) && (o == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + o && (e.defaultValue = "" + o));
  }
  var $e = Array.isArray;
  function Qe(e, t, o, l) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < o.length; u++) t["$" + o[u]] = !0;
      for (o = 0; o < e.length; o++) u = t.hasOwnProperty("$" + e[o].value), e[o].selected !== u && (e[o].selected = u), u && l && (e[o].defaultSelected = !0);
    } else {
      for (o = "" + ue(o), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === o) {
          e[u].selected = !0, l && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ne(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(a(91));
    return J({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function tt(e, t) {
    var o = t.value;
    if (o == null) {
      if (o = t.children, t = t.defaultValue, o != null) {
        if (t != null) throw Error(a(92));
        if ($e(o)) {
          if (1 < o.length) throw Error(a(93));
          o = o[0];
        }
        t = o;
      }
      t == null && (t = ""), o = t;
    }
    e._wrapperState = { initialValue: ue(o) };
  }
  function Je(e, t) {
    var o = ue(t.value), l = ue(t.defaultValue);
    o != null && (o = "" + o, o !== e.value && (e.value = o), t.defaultValue == null && e.defaultValue !== o && (e.defaultValue = o)), l != null && (e.defaultValue = "" + l);
  }
  function Ke(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function et(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function rt(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? et(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Ot, Ft = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, o, l, u) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, o, l, u);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Ot = Ot || document.createElement("div"), Ot.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Ot.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function We(e, t) {
    if (t) {
      var o = e.firstChild;
      if (o && o === e.lastChild && o.nodeType === 3) {
        o.nodeValue = t;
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
  }, gt = ["Webkit", "ms", "Moz", "O"];
  Object.keys(at).forEach(function(e) {
    gt.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), at[t] = at[e];
    });
  });
  function Ve(e, t, o) {
    return t == null || typeof t == "boolean" || t === "" ? "" : o || typeof t != "number" || t === 0 || at.hasOwnProperty(e) && at[e] ? ("" + t).trim() : t + "px";
  }
  function Ln(e, t) {
    e = e.style;
    for (var o in t) if (t.hasOwnProperty(o)) {
      var l = o.indexOf("--") === 0, u = Ve(o, t[o], l);
      o === "float" && (o = "cssFloat"), l ? e.setProperty(o, u) : e[o] = u;
    }
  }
  var kr = J({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Hs(e, t) {
    if (t) {
      if (kr[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(a(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(a(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(a(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(a(62));
    }
  }
  function nn(e, t) {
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
  var Fn = null;
  function fs(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Rn = null, Un = null, An = null;
  function rr(e) {
    if (e = Vi(e)) {
      if (typeof Rn != "function") throw Error(a(280));
      var t = e.stateNode;
      t && (t = Ql(t), Rn(e.stateNode, e.type, t));
    }
  }
  function Ur(e) {
    Un ? An ? An.push(e) : An = [e] : Un = e;
  }
  function rn() {
    if (Un) {
      var e = Un, t = An;
      if (An = Un = null, rr(e), t) for (e = 0; e < t.length; e++) rr(t[e]);
    }
  }
  function Ut(e, t) {
    return e(t);
  }
  function qs() {
  }
  var $s = !1;
  function Hn(e, t, o) {
    if ($s) return e(t, o);
    $s = !0;
    try {
      return Ut(e, t, o);
    } finally {
      $s = !1, (Un !== null || An !== null) && (qs(), rn());
    }
  }
  function hn(e, t) {
    var o = e.stateNode;
    if (o === null) return null;
    var l = Ql(o);
    if (l === null) return null;
    o = l[t];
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
    if (o && typeof o != "function") throw Error(a(231, t, typeof o));
    return o;
  }
  var jr = !1;
  if (m) try {
    var xn = {};
    Object.defineProperty(xn, "passive", { get: function() {
      jr = !0;
    } }), window.addEventListener("test", xn, xn), window.removeEventListener("test", xn, xn);
  } catch {
    jr = !1;
  }
  function qn(e, t, o, l, u, h, v, M, P) {
    var re = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(o, re);
    } catch (pe) {
      this.onError(pe);
    }
  }
  var pn = !1, sr = null, _n = !1, br = null, or = { onError: function(e) {
    pn = !0, sr = e;
  } };
  function Hr(e, t, o, l, u, h, v, M, P) {
    pn = !1, sr = null, qn.apply(or, arguments);
  }
  function hs(e, t, o, l, u, h, v, M, P) {
    if (Hr.apply(this, arguments), pn) {
      if (pn) {
        var re = sr;
        pn = !1, sr = null;
      } else throw Error(a(198));
      _n || (_n = !0, br = re);
    }
  }
  function vn(e) {
    var t = e, o = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (o = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? o : null;
  }
  function oe(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function ke(e) {
    if (vn(e) !== e) throw Error(a(188));
  }
  function ct(e) {
    var t = e.alternate;
    if (!t) {
      if (t = vn(e), t === null) throw Error(a(188));
      return t !== e ? null : e;
    }
    for (var o = e, l = t; ; ) {
      var u = o.return;
      if (u === null) break;
      var h = u.alternate;
      if (h === null) {
        if (l = u.return, l !== null) {
          o = l;
          continue;
        }
        break;
      }
      if (u.child === h.child) {
        for (h = u.child; h; ) {
          if (h === o) return ke(u), e;
          if (h === l) return ke(u), t;
          h = h.sibling;
        }
        throw Error(a(188));
      }
      if (o.return !== l.return) o = u, l = h;
      else {
        for (var v = !1, M = u.child; M; ) {
          if (M === o) {
            v = !0, o = u, l = h;
            break;
          }
          if (M === l) {
            v = !0, l = u, o = h;
            break;
          }
          M = M.sibling;
        }
        if (!v) {
          for (M = h.child; M; ) {
            if (M === o) {
              v = !0, o = h, l = u;
              break;
            }
            if (M === l) {
              v = !0, l = h, o = u;
              break;
            }
            M = M.sibling;
          }
          if (!v) throw Error(a(189));
        }
      }
      if (o.alternate !== l) throw Error(a(190));
    }
    if (o.tag !== 3) throw Error(a(188));
    return o.stateNode.current === o ? e : t;
  }
  function wt(e) {
    return e = ct(e), e !== null ? Wt(e) : null;
  }
  function Wt(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Wt(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var mn = i.unstable_scheduleCallback, Et = i.unstable_cancelCallback, sn = i.unstable_shouldYield, pt = i.unstable_requestPaint, ut = i.unstable_now, Sr = i.unstable_getCurrentPriorityLevel, ir = i.unstable_ImmediatePriority, So = i.unstable_UserBlockingPriority, qr = i.unstable_NormalPriority, wc = i.unstable_LowPriority, Rl = i.unstable_IdlePriority, ps = null, $n = null;
  function ms(e) {
    if ($n && typeof $n.onCommitFiberRoot == "function") try {
      $n.onCommitFiberRoot(ps, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var wn = Math.clz32 ? Math.clz32 : _l, Al = Math.log, ki = Math.LN2;
  function _l(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Al(e) / ki | 0) | 0;
  }
  var Ws = 64, Eo = 4194304;
  function $r(e) {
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
  function ji(e, t) {
    var o = e.pendingLanes;
    if (o === 0) return 0;
    var l = 0, u = e.suspendedLanes, h = e.pingedLanes, v = o & 268435455;
    if (v !== 0) {
      var M = v & ~u;
      M !== 0 ? l = $r(M) : (h &= v, h !== 0 && (l = $r(h)));
    } else v = o & ~u, v !== 0 ? l = $r(v) : h !== 0 && (l = $r(h));
    if (l === 0) return 0;
    if (t !== 0 && t !== l && (t & u) === 0 && (u = l & -l, h = t & -t, u >= h || u === 16 && (h & 4194240) !== 0)) return t;
    if ((l & 4) !== 0 && (l |= o & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= l; 0 < t; ) o = 31 - wn(t), u = 1 << o, l |= e[o], t &= ~u;
    return l;
  }
  function kc(e, t) {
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
  function bi(e, t) {
    for (var o = e.suspendedLanes, l = e.pingedLanes, u = e.expirationTimes, h = e.pendingLanes; 0 < h; ) {
      var v = 31 - wn(h), M = 1 << v, P = u[v];
      P === -1 ? ((M & o) === 0 || (M & l) !== 0) && (u[v] = kc(M, t)) : P <= t && (e.expiredLanes |= M), h &= ~M;
    }
  }
  function Wr(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Si() {
    var e = Ws;
    return Ws <<= 1, (Ws & 4194240) === 0 && (Ws = 64), e;
  }
  function Er(e) {
    for (var t = [], o = 0; 31 > o; o++) t.push(e);
    return t;
  }
  function lr(e, t, o) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - wn(t), e[t] = o;
  }
  function ar(e, t) {
    var o = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var l = e.eventTimes;
    for (e = e.expirationTimes; 0 < o; ) {
      var u = 31 - wn(o), h = 1 << u;
      t[u] = 0, l[u] = -1, e[u] = -1, o &= ~h;
    }
  }
  function Co(e, t) {
    var o = e.entangledLanes |= t;
    for (e = e.entanglements; o; ) {
      var l = 31 - wn(o), u = 1 << l;
      u & t | e[l] & t && (e[l] |= t), o &= ~u;
    }
  }
  var st = 0;
  function Vr(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var ys, No, Ei, To, zl, Vs = !1, Zr = [], Cr = null, Nr = null, Wn = null, Tr = /* @__PURE__ */ new Map(), Kt = /* @__PURE__ */ new Map(), Xt = [], Mo = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Yr(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Cr = null;
        break;
      case "dragenter":
      case "dragleave":
        Nr = null;
        break;
      case "mouseover":
      case "mouseout":
        Wn = null;
        break;
      case "pointerover":
      case "pointerout":
        Tr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Kt.delete(t.pointerId);
    }
  }
  function cr(e, t, o, l, u, h) {
    return e === null || e.nativeEvent !== h ? (e = { blockedOn: t, domEventName: o, eventSystemFlags: l, nativeEvent: h, targetContainers: [u] }, t !== null && (t = Vi(t), t !== null && No(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function Zs(e, t, o, l, u) {
    switch (t) {
      case "focusin":
        return Cr = cr(Cr, e, t, o, l, u), !0;
      case "dragenter":
        return Nr = cr(Nr, e, t, o, l, u), !0;
      case "mouseover":
        return Wn = cr(Wn, e, t, o, l, u), !0;
      case "pointerover":
        var h = u.pointerId;
        return Tr.set(h, cr(Tr.get(h) || null, e, t, o, l, u)), !0;
      case "gotpointercapture":
        return h = u.pointerId, Kt.set(h, cr(Kt.get(h) || null, e, t, o, l, u)), !0;
    }
    return !1;
  }
  function Lo(e) {
    var t = Js(e.target);
    if (t !== null) {
      var o = vn(t);
      if (o !== null) {
        if (t = o.tag, t === 13) {
          if (t = oe(o), t !== null) {
            e.blockedOn = t, zl(e.priority, function() {
              Ei(o);
            });
            return;
          }
        } else if (t === 3 && o.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = o.tag === 3 ? o.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Gr(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var o = Ao(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (o === null) {
        o = e.nativeEvent;
        var l = new o.constructor(o.type, o);
        Fn = l, o.target.dispatchEvent(l), Fn = null;
      } else return t = Vi(o), t !== null && No(t), e.blockedOn = o, !1;
      t.shift();
    }
    return !0;
  }
  function Bl(e, t, o) {
    Gr(e) && o.delete(t);
  }
  function Pl() {
    Vs = !1, Cr !== null && Gr(Cr) && (Cr = null), Nr !== null && Gr(Nr) && (Nr = null), Wn !== null && Gr(Wn) && (Wn = null), Tr.forEach(Bl), Kt.forEach(Bl);
  }
  function gs(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Vs || (Vs = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, Pl)));
  }
  function zn(e) {
    function t(u) {
      return gs(u, e);
    }
    if (0 < Zr.length) {
      gs(Zr[0], e);
      for (var o = 1; o < Zr.length; o++) {
        var l = Zr[o];
        l.blockedOn === e && (l.blockedOn = null);
      }
    }
    for (Cr !== null && gs(Cr, e), Nr !== null && gs(Nr, e), Wn !== null && gs(Wn, e), Tr.forEach(t), Kt.forEach(t), o = 0; o < Xt.length; o++) l = Xt[o], l.blockedOn === e && (l.blockedOn = null);
    for (; 0 < Xt.length && (o = Xt[0], o.blockedOn === null); ) Lo(o), o.blockedOn === null && Xt.shift();
  }
  var Mr = F.ReactCurrentBatchConfig, Ys = !0;
  function jc(e, t, o, l) {
    var u = st, h = Mr.transition;
    Mr.transition = null;
    try {
      st = 1, Ro(e, t, o, l);
    } finally {
      st = u, Mr.transition = h;
    }
  }
  function Dl(e, t, o, l) {
    var u = st, h = Mr.transition;
    Mr.transition = null;
    try {
      st = 4, Ro(e, t, o, l);
    } finally {
      st = u, Mr.transition = h;
    }
  }
  function Ro(e, t, o, l) {
    if (Ys) {
      var u = Ao(e, t, o, l);
      if (u === null) Pc(e, t, l, _t, o), Yr(e, l);
      else if (Zs(u, e, t, o, l)) l.stopPropagation();
      else if (Yr(e, l), t & 4 && -1 < Mo.indexOf(e)) {
        for (; u !== null; ) {
          var h = Vi(u);
          if (h !== null && ys(h), h = Ao(e, t, o, l), h === null && Pc(e, t, l, _t, o), h === u) break;
          u = h;
        }
        u !== null && l.stopPropagation();
      } else Pc(e, t, l, null, o);
    }
  }
  var _t = null;
  function Ao(e, t, o, l) {
    if (_t = null, e = fs(l), e = Js(e), e !== null) if (t = vn(e), t === null) e = null;
    else if (o = t.tag, o === 13) {
      if (e = oe(t), e !== null) return e;
      e = null;
    } else if (o === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return _t = e, null;
  }
  function _o(e) {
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
        switch (Sr()) {
          case ir:
            return 1;
          case So:
            return 4;
          case qr:
          case wc:
            return 16;
          case Rl:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Lr = null, zo = null, Bo = null;
  function xs() {
    if (Bo) return Bo;
    var e, t = zo, o = t.length, l, u = "value" in Lr ? Lr.value : Lr.textContent, h = u.length;
    for (e = 0; e < o && t[e] === u[e]; e++) ;
    var v = o - e;
    for (l = 1; l <= v && t[o - l] === u[h - l]; l++) ;
    return Bo = u.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Gs(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Po() {
    return !0;
  }
  function Ci() {
    return !1;
  }
  function zt(e) {
    function t(o, l, u, h, v) {
      this._reactName = o, this._targetInst = u, this.type = l, this.nativeEvent = h, this.target = v, this.currentTarget = null;
      for (var M in e) e.hasOwnProperty(M) && (o = e[M], this[M] = o ? o(h) : h[M]);
      return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? Po : Ci, this.isPropagationStopped = Ci, this;
    }
    return J(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var o = this.nativeEvent;
      o && (o.preventDefault ? o.preventDefault() : typeof o.returnValue != "unknown" && (o.returnValue = !1), this.isDefaultPrevented = Po);
    }, stopPropagation: function() {
      var o = this.nativeEvent;
      o && (o.stopPropagation ? o.stopPropagation() : typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0), this.isPropagationStopped = Po);
    }, persist: function() {
    }, isPersistent: Po }), t;
  }
  var kt = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Do = zt(kt), Kr = J({}, kt, { view: 0, detail: 0 }), Ol = zt(Kr), Bn, Ks, vs, Xr = J({}, Kr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ri, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== vs && (vs && e.type === "mousemove" ? (Bn = e.screenX - vs.screenX, Ks = e.screenY - vs.screenY) : Ks = Bn = 0, vs = e), Bn);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ks;
  } }), Ni = zt(Xr), Il = J({}, Xr, { dataTransfer: 0 }), Xs = zt(Il), bc = J({}, Kr, { relatedTarget: 0 }), Qr = zt(bc), Rr = J({}, kt, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Jr = zt(Rr), Fl = J({}, kt, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Ti = zt(Fl), Mi = J({}, kt, { data: 0 }), Ul = zt(Mi), Li = {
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
  }, Sc = {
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
  }, Oo = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function ur(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Oo[e]) ? !!t[e] : !1;
  }
  function Ri() {
    return ur;
  }
  var dr = J({}, Kr, { key: function(e) {
    if (e.key) {
      var t = Li[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Gs(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Sc[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ri, charCode: function(e) {
    return e.type === "keypress" ? Gs(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Gs(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Ai = zt(dr), _i = J({}, Xr, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Io = zt(_i), Vn = J({}, Kr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ri }), zi = zt(Vn), Ec = J({}, kt, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Hl = zt(Ec), ql = J({}, Xr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), $l = zt(ql), Cc = [9, 13, 27, 32], Bi = m && "CompositionEvent" in window, es = null;
  m && "documentMode" in document && (es = document.documentMode);
  var Nc = m && "TextEvent" in window && !es, Pi = m && (!Bi || es && 8 < es && 11 >= es), Fo = " ", Uo = !1;
  function Di(e, t) {
    switch (e) {
      case "keyup":
        return Cc.indexOf(t.keyCode) !== -1;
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
  function Ho(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var fr = !1;
  function Tc(e, t) {
    switch (e) {
      case "compositionend":
        return Ho(t);
      case "keypress":
        return t.which !== 32 ? null : (Uo = !0, Fo);
      case "textInput":
        return e = t.data, e === Fo && Uo ? null : e;
      default:
        return null;
    }
  }
  function Wl(e, t) {
    if (fr) return e === "compositionend" || !Bi && Di(e, t) ? (e = xs(), Bo = zo = Lr = null, fr = !1, e) : null;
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
        return Pi && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Oi = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Ii(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Oi[e.type] : t === "textarea";
  }
  function Fi(e, t, o, l) {
    Ur(l), t = Gl(t, "onChange"), 0 < t.length && (o = new Do("onChange", "change", null, o, l), e.push({ event: o, listeners: t }));
  }
  var d = null, j = null;
  function D(e) {
    kf(e, 0);
  }
  function le(e) {
    var t = Zo(e);
    if (_e(t)) return e;
  }
  function we(e, t) {
    if (e === "change") return t;
  }
  var Te = !1;
  if (m) {
    var Ue;
    if (m) {
      var ze = "oninput" in document;
      if (!ze) {
        var Ze = document.createElement("div");
        Ze.setAttribute("oninput", "return;"), ze = typeof Ze.oninput == "function";
      }
      Ue = ze;
    } else Ue = !1;
    Te = Ue && (!document.documentMode || 9 < document.documentMode);
  }
  function Ye() {
    d && (d.detachEvent("onpropertychange", it), j = d = null);
  }
  function it(e) {
    if (e.propertyName === "value" && le(j)) {
      var t = [];
      Fi(t, j, e, fs(e)), Hn(D, t);
    }
  }
  function mt(e, t, o) {
    e === "focusin" ? (Ye(), d = t, j = o, d.attachEvent("onpropertychange", it)) : e === "focusout" && Ye();
  }
  function Vt(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return le(j);
  }
  function ft(e, t) {
    if (e === "click") return le(t);
  }
  function Me(e, t) {
    if (e === "input" || e === "change") return le(t);
  }
  function Ct(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var xt = typeof Object.is == "function" ? Object.is : Ct;
  function Ar(e, t) {
    if (xt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var o = Object.keys(e), l = Object.keys(t);
    if (o.length !== l.length) return !1;
    for (l = 0; l < o.length; l++) {
      var u = o[l];
      if (!y.call(t, u) || !xt(e[u], t[u])) return !1;
    }
    return !0;
  }
  function Qs(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function cf(e, t) {
    var o = Qs(e);
    e = 0;
    for (var l; o; ) {
      if (o.nodeType === 3) {
        if (l = e + o.textContent.length, e <= t && l >= t) return { node: o, offset: t - e };
        e = l;
      }
      e: {
        for (; o; ) {
          if (o.nextSibling) {
            o = o.nextSibling;
            break e;
          }
          o = o.parentNode;
        }
        o = void 0;
      }
      o = Qs(o);
    }
  }
  function uf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? uf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function df() {
    for (var e = window, t = ve(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var o = typeof t.contentWindow.location.href == "string";
      } catch {
        o = !1;
      }
      if (o) e = t.contentWindow;
      else break;
      t = ve(e.document);
    }
    return t;
  }
  function Mc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function A2(e) {
    var t = df(), o = e.focusedElem, l = e.selectionRange;
    if (t !== o && o && o.ownerDocument && uf(o.ownerDocument.documentElement, o)) {
      if (l !== null && Mc(o)) {
        if (t = l.start, e = l.end, e === void 0 && (e = t), "selectionStart" in o) o.selectionStart = t, o.selectionEnd = Math.min(e, o.value.length);
        else if (e = (t = o.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var u = o.textContent.length, h = Math.min(l.start, u);
          l = l.end === void 0 ? h : Math.min(l.end, u), !e.extend && h > l && (u = l, l = h, h = u), u = cf(o, h);
          var v = cf(
            o,
            l
          );
          u && v && (e.rangeCount !== 1 || e.anchorNode !== u.node || e.anchorOffset !== u.offset || e.focusNode !== v.node || e.focusOffset !== v.offset) && (t = t.createRange(), t.setStart(u.node, u.offset), e.removeAllRanges(), h > l ? (e.addRange(t), e.extend(v.node, v.offset)) : (t.setEnd(v.node, v.offset), e.addRange(t)));
        }
      }
      for (t = [], e = o; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof o.focus == "function" && o.focus(), o = 0; o < t.length; o++) e = t[o], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var _2 = m && "documentMode" in document && 11 >= document.documentMode, qo = null, Lc = null, Ui = null, Rc = !1;
  function ff(e, t, o) {
    var l = o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
    Rc || qo == null || qo !== ve(l) || (l = qo, "selectionStart" in l && Mc(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = { anchorNode: l.anchorNode, anchorOffset: l.anchorOffset, focusNode: l.focusNode, focusOffset: l.focusOffset }), Ui && Ar(Ui, l) || (Ui = l, l = Gl(Lc, "onSelect"), 0 < l.length && (t = new Do("onSelect", "select", null, t, o), e.push({ event: t, listeners: l }), t.target = qo)));
  }
  function Vl(e, t) {
    var o = {};
    return o[e.toLowerCase()] = t.toLowerCase(), o["Webkit" + e] = "webkit" + t, o["Moz" + e] = "moz" + t, o;
  }
  var $o = { animationend: Vl("Animation", "AnimationEnd"), animationiteration: Vl("Animation", "AnimationIteration"), animationstart: Vl("Animation", "AnimationStart"), transitionend: Vl("Transition", "TransitionEnd") }, Ac = {}, hf = {};
  m && (hf = document.createElement("div").style, "AnimationEvent" in window || (delete $o.animationend.animation, delete $o.animationiteration.animation, delete $o.animationstart.animation), "TransitionEvent" in window || delete $o.transitionend.transition);
  function Zl(e) {
    if (Ac[e]) return Ac[e];
    if (!$o[e]) return e;
    var t = $o[e], o;
    for (o in t) if (t.hasOwnProperty(o) && o in hf) return Ac[e] = t[o];
    return e;
  }
  var pf = Zl("animationend"), mf = Zl("animationiteration"), yf = Zl("animationstart"), gf = Zl("transitionend"), xf = /* @__PURE__ */ new Map(), vf = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function ws(e, t) {
    xf.set(e, t), f(t, [e]);
  }
  for (var _c = 0; _c < vf.length; _c++) {
    var zc = vf[_c], z2 = zc.toLowerCase(), B2 = zc[0].toUpperCase() + zc.slice(1);
    ws(z2, "on" + B2);
  }
  ws(pf, "onAnimationEnd"), ws(mf, "onAnimationIteration"), ws(yf, "onAnimationStart"), ws("dblclick", "onDoubleClick"), ws("focusin", "onFocus"), ws("focusout", "onBlur"), ws(gf, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Hi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), P2 = new Set("cancel close invalid load scroll toggle".split(" ").concat(Hi));
  function wf(e, t, o) {
    var l = e.type || "unknown-event";
    e.currentTarget = o, hs(l, t, void 0, e), e.currentTarget = null;
  }
  function kf(e, t) {
    t = (t & 4) !== 0;
    for (var o = 0; o < e.length; o++) {
      var l = e[o], u = l.event;
      l = l.listeners;
      e: {
        var h = void 0;
        if (t) for (var v = l.length - 1; 0 <= v; v--) {
          var M = l[v], P = M.instance, re = M.currentTarget;
          if (M = M.listener, P !== h && u.isPropagationStopped()) break e;
          wf(u, M, re), h = P;
        }
        else for (v = 0; v < l.length; v++) {
          if (M = l[v], P = M.instance, re = M.currentTarget, M = M.listener, P !== h && u.isPropagationStopped()) break e;
          wf(u, M, re), h = P;
        }
      }
    }
    if (_n) throw e = br, _n = !1, br = null, e;
  }
  function jt(e, t) {
    var o = t[Hc];
    o === void 0 && (o = t[Hc] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    o.has(l) || (jf(t, e, 2, !1), o.add(l));
  }
  function Bc(e, t, o) {
    var l = 0;
    t && (l |= 4), jf(o, e, l, t);
  }
  var Yl = "_reactListening" + Math.random().toString(36).slice(2);
  function qi(e) {
    if (!e[Yl]) {
      e[Yl] = !0, s.forEach(function(o) {
        o !== "selectionchange" && (P2.has(o) || Bc(o, !1, e), Bc(o, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Yl] || (t[Yl] = !0, Bc("selectionchange", !1, t));
    }
  }
  function jf(e, t, o, l) {
    switch (_o(t)) {
      case 1:
        var u = jc;
        break;
      case 4:
        u = Dl;
        break;
      default:
        u = Ro;
    }
    o = u.bind(null, t, o, e), u = void 0, !jr || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), l ? u !== void 0 ? e.addEventListener(t, o, { capture: !0, passive: u }) : e.addEventListener(t, o, !0) : u !== void 0 ? e.addEventListener(t, o, { passive: u }) : e.addEventListener(t, o, !1);
  }
  function Pc(e, t, o, l, u) {
    var h = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null) e: for (; ; ) {
      if (l === null) return;
      var v = l.tag;
      if (v === 3 || v === 4) {
        var M = l.stateNode.containerInfo;
        if (M === u || M.nodeType === 8 && M.parentNode === u) break;
        if (v === 4) for (v = l.return; v !== null; ) {
          var P = v.tag;
          if ((P === 3 || P === 4) && (P = v.stateNode.containerInfo, P === u || P.nodeType === 8 && P.parentNode === u)) return;
          v = v.return;
        }
        for (; M !== null; ) {
          if (v = Js(M), v === null) return;
          if (P = v.tag, P === 5 || P === 6) {
            l = h = v;
            continue e;
          }
          M = M.parentNode;
        }
      }
      l = l.return;
    }
    Hn(function() {
      var re = h, pe = fs(o), xe = [];
      e: {
        var he = xf.get(e);
        if (he !== void 0) {
          var Le = Do, Be = e;
          switch (e) {
            case "keypress":
              if (Gs(o) === 0) break e;
            case "keydown":
            case "keyup":
              Le = Ai;
              break;
            case "focusin":
              Be = "focus", Le = Qr;
              break;
            case "focusout":
              Be = "blur", Le = Qr;
              break;
            case "beforeblur":
            case "afterblur":
              Le = Qr;
              break;
            case "click":
              if (o.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Le = Ni;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Le = Xs;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Le = zi;
              break;
            case pf:
            case mf:
            case yf:
              Le = Jr;
              break;
            case gf:
              Le = Hl;
              break;
            case "scroll":
              Le = Ol;
              break;
            case "wheel":
              Le = $l;
              break;
            case "copy":
            case "cut":
            case "paste":
              Le = Ti;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Le = Io;
          }
          var Pe = (t & 4) !== 0, Bt = !Pe && e === "scroll", Q = Pe ? he !== null ? he + "Capture" : null : he;
          Pe = [];
          for (var U = re, te; U !== null; ) {
            te = U;
            var je = te.stateNode;
            if (te.tag === 5 && je !== null && (te = je, Q !== null && (je = hn(U, Q), je != null && Pe.push($i(U, je, te)))), Bt) break;
            U = U.return;
          }
          0 < Pe.length && (he = new Le(he, Be, null, o, pe), xe.push({ event: he, listeners: Pe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (he = e === "mouseover" || e === "pointerover", Le = e === "mouseout" || e === "pointerout", he && o !== Fn && (Be = o.relatedTarget || o.fromElement) && (Js(Be) || Be[ts])) break e;
          if ((Le || he) && (he = pe.window === pe ? pe : (he = pe.ownerDocument) ? he.defaultView || he.parentWindow : window, Le ? (Be = o.relatedTarget || o.toElement, Le = re, Be = Be ? Js(Be) : null, Be !== null && (Bt = vn(Be), Be !== Bt || Be.tag !== 5 && Be.tag !== 6) && (Be = null)) : (Le = null, Be = re), Le !== Be)) {
            if (Pe = Ni, je = "onMouseLeave", Q = "onMouseEnter", U = "mouse", (e === "pointerout" || e === "pointerover") && (Pe = Io, je = "onPointerLeave", Q = "onPointerEnter", U = "pointer"), Bt = Le == null ? he : Zo(Le), te = Be == null ? he : Zo(Be), he = new Pe(je, U + "leave", Le, o, pe), he.target = Bt, he.relatedTarget = te, je = null, Js(pe) === re && (Pe = new Pe(Q, U + "enter", Be, o, pe), Pe.target = te, Pe.relatedTarget = Bt, je = Pe), Bt = je, Le && Be) t: {
              for (Pe = Le, Q = Be, U = 0, te = Pe; te; te = Wo(te)) U++;
              for (te = 0, je = Q; je; je = Wo(je)) te++;
              for (; 0 < U - te; ) Pe = Wo(Pe), U--;
              for (; 0 < te - U; ) Q = Wo(Q), te--;
              for (; U--; ) {
                if (Pe === Q || Q !== null && Pe === Q.alternate) break t;
                Pe = Wo(Pe), Q = Wo(Q);
              }
              Pe = null;
            }
            else Pe = null;
            Le !== null && bf(xe, he, Le, Pe, !1), Be !== null && Bt !== null && bf(xe, Bt, Be, Pe, !0);
          }
        }
        e: {
          if (he = re ? Zo(re) : window, Le = he.nodeName && he.nodeName.toLowerCase(), Le === "select" || Le === "input" && he.type === "file") var De = we;
          else if (Ii(he)) if (Te) De = Me;
          else {
            De = Vt;
            var He = mt;
          }
          else (Le = he.nodeName) && Le.toLowerCase() === "input" && (he.type === "checkbox" || he.type === "radio") && (De = ft);
          if (De && (De = De(e, re))) {
            Fi(xe, De, o, pe);
            break e;
          }
          He && He(e, he, re), e === "focusout" && (He = he._wrapperState) && He.controlled && he.type === "number" && Oe(he, "number", he.value);
        }
        switch (He = re ? Zo(re) : window, e) {
          case "focusin":
            (Ii(He) || He.contentEditable === "true") && (qo = He, Lc = re, Ui = null);
            break;
          case "focusout":
            Ui = Lc = qo = null;
            break;
          case "mousedown":
            Rc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Rc = !1, ff(xe, o, pe);
            break;
          case "selectionchange":
            if (_2) break;
          case "keydown":
          case "keyup":
            ff(xe, o, pe);
        }
        var qe;
        if (Bi) e: {
          switch (e) {
            case "compositionstart":
              var Ge = "onCompositionStart";
              break e;
            case "compositionend":
              Ge = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Ge = "onCompositionUpdate";
              break e;
          }
          Ge = void 0;
        }
        else fr ? Di(e, o) && (Ge = "onCompositionEnd") : e === "keydown" && o.keyCode === 229 && (Ge = "onCompositionStart");
        Ge && (Pi && o.locale !== "ko" && (fr || Ge !== "onCompositionStart" ? Ge === "onCompositionEnd" && fr && (qe = xs()) : (Lr = pe, zo = "value" in Lr ? Lr.value : Lr.textContent, fr = !0)), He = Gl(re, Ge), 0 < He.length && (Ge = new Ul(Ge, e, null, o, pe), xe.push({ event: Ge, listeners: He }), qe ? Ge.data = qe : (qe = Ho(o), qe !== null && (Ge.data = qe)))), (qe = Nc ? Tc(e, o) : Wl(e, o)) && (re = Gl(re, "onBeforeInput"), 0 < re.length && (pe = new Ul("onBeforeInput", "beforeinput", null, o, pe), xe.push({ event: pe, listeners: re }), pe.data = qe));
      }
      kf(xe, t);
    });
  }
  function $i(e, t, o) {
    return { instance: e, listener: t, currentTarget: o };
  }
  function Gl(e, t) {
    for (var o = t + "Capture", l = []; e !== null; ) {
      var u = e, h = u.stateNode;
      u.tag === 5 && h !== null && (u = h, h = hn(e, o), h != null && l.unshift($i(e, h, u)), h = hn(e, t), h != null && l.push($i(e, h, u))), e = e.return;
    }
    return l;
  }
  function Wo(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function bf(e, t, o, l, u) {
    for (var h = t._reactName, v = []; o !== null && o !== l; ) {
      var M = o, P = M.alternate, re = M.stateNode;
      if (P !== null && P === l) break;
      M.tag === 5 && re !== null && (M = re, u ? (P = hn(o, h), P != null && v.unshift($i(o, P, M))) : u || (P = hn(o, h), P != null && v.push($i(o, P, M)))), o = o.return;
    }
    v.length !== 0 && e.push({ event: t, listeners: v });
  }
  var D2 = /\r\n?/g, O2 = /\u0000|\uFFFD/g;
  function Sf(e) {
    return (typeof e == "string" ? e : "" + e).replace(D2, `
`).replace(O2, "");
  }
  function Kl(e, t, o) {
    if (t = Sf(t), Sf(e) !== t && o) throw Error(a(425));
  }
  function Xl() {
  }
  var Dc = null, Oc = null;
  function Ic(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Fc = typeof setTimeout == "function" ? setTimeout : void 0, I2 = typeof clearTimeout == "function" ? clearTimeout : void 0, Ef = typeof Promise == "function" ? Promise : void 0, F2 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ef < "u" ? function(e) {
    return Ef.resolve(null).then(e).catch(U2);
  } : Fc;
  function U2(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Uc(e, t) {
    var o = t, l = 0;
    do {
      var u = o.nextSibling;
      if (e.removeChild(o), u && u.nodeType === 8) if (o = u.data, o === "/$") {
        if (l === 0) {
          e.removeChild(u), zn(t);
          return;
        }
        l--;
      } else o !== "$" && o !== "$?" && o !== "$!" || l++;
      o = u;
    } while (o);
    zn(t);
  }
  function ks(e) {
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
        var o = e.data;
        if (o === "$" || o === "$!" || o === "$?") {
          if (t === 0) return e;
          t--;
        } else o === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Vo = Math.random().toString(36).slice(2), _r = "__reactFiber$" + Vo, Wi = "__reactProps$" + Vo, ts = "__reactContainer$" + Vo, Hc = "__reactEvents$" + Vo, H2 = "__reactListeners$" + Vo, q2 = "__reactHandles$" + Vo;
  function Js(e) {
    var t = e[_r];
    if (t) return t;
    for (var o = e.parentNode; o; ) {
      if (t = o[ts] || o[_r]) {
        if (o = t.alternate, t.child !== null || o !== null && o.child !== null) for (e = Cf(e); e !== null; ) {
          if (o = e[_r]) return o;
          e = Cf(e);
        }
        return t;
      }
      e = o, o = e.parentNode;
    }
    return null;
  }
  function Vi(e) {
    return e = e[_r] || e[ts], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Zo(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(a(33));
  }
  function Ql(e) {
    return e[Wi] || null;
  }
  var qc = [], Yo = -1;
  function js(e) {
    return { current: e };
  }
  function bt(e) {
    0 > Yo || (e.current = qc[Yo], qc[Yo] = null, Yo--);
  }
  function vt(e, t) {
    Yo++, qc[Yo] = e.current, e.current = t;
  }
  var bs = {}, on = js(bs), kn = js(!1), eo = bs;
  function Go(e, t) {
    var o = e.type.contextTypes;
    if (!o) return bs;
    var l = e.stateNode;
    if (l && l.__reactInternalMemoizedUnmaskedChildContext === t) return l.__reactInternalMemoizedMaskedChildContext;
    var u = {}, h;
    for (h in o) u[h] = t[h];
    return l && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = u), u;
  }
  function jn(e) {
    return e = e.childContextTypes, e != null;
  }
  function Jl() {
    bt(kn), bt(on);
  }
  function Nf(e, t, o) {
    if (on.current !== bs) throw Error(a(168));
    vt(on, t), vt(kn, o);
  }
  function Tf(e, t, o) {
    var l = e.stateNode;
    if (t = t.childContextTypes, typeof l.getChildContext != "function") return o;
    l = l.getChildContext();
    for (var u in l) if (!(u in t)) throw Error(a(108, se(e) || "Unknown", u));
    return J({}, o, l);
  }
  function ea(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || bs, eo = on.current, vt(on, e), vt(kn, kn.current), !0;
  }
  function Mf(e, t, o) {
    var l = e.stateNode;
    if (!l) throw Error(a(169));
    o ? (e = Tf(e, t, eo), l.__reactInternalMemoizedMergedChildContext = e, bt(kn), bt(on), vt(on, e)) : bt(kn), vt(kn, o);
  }
  var ns = null, ta = !1, $c = !1;
  function Lf(e) {
    ns === null ? ns = [e] : ns.push(e);
  }
  function $2(e) {
    ta = !0, Lf(e);
  }
  function Ss() {
    if (!$c && ns !== null) {
      $c = !0;
      var e = 0, t = st;
      try {
        var o = ns;
        for (st = 1; e < o.length; e++) {
          var l = o[e];
          do
            l = l(!0);
          while (l !== null);
        }
        ns = null, ta = !1;
      } catch (u) {
        throw ns !== null && (ns = ns.slice(e + 1)), mn(ir, Ss), u;
      } finally {
        st = t, $c = !1;
      }
    }
    return null;
  }
  var Ko = [], Xo = 0, na = null, ra = 0, Zn = [], Yn = 0, to = null, rs = 1, ss = "";
  function no(e, t) {
    Ko[Xo++] = ra, Ko[Xo++] = na, na = e, ra = t;
  }
  function Rf(e, t, o) {
    Zn[Yn++] = rs, Zn[Yn++] = ss, Zn[Yn++] = to, to = e;
    var l = rs;
    e = ss;
    var u = 32 - wn(l) - 1;
    l &= ~(1 << u), o += 1;
    var h = 32 - wn(t) + u;
    if (30 < h) {
      var v = u - u % 5;
      h = (l & (1 << v) - 1).toString(32), l >>= v, u -= v, rs = 1 << 32 - wn(t) + u | o << u | l, ss = h + e;
    } else rs = 1 << h | o << u | l, ss = e;
  }
  function Wc(e) {
    e.return !== null && (no(e, 1), Rf(e, 1, 0));
  }
  function Vc(e) {
    for (; e === na; ) na = Ko[--Xo], Ko[Xo] = null, ra = Ko[--Xo], Ko[Xo] = null;
    for (; e === to; ) to = Zn[--Yn], Zn[Yn] = null, ss = Zn[--Yn], Zn[Yn] = null, rs = Zn[--Yn], Zn[Yn] = null;
  }
  var Pn = null, Dn = null, St = !1, hr = null;
  function Af(e, t) {
    var o = Qn(5, null, null, 0);
    o.elementType = "DELETED", o.stateNode = t, o.return = e, t = e.deletions, t === null ? (e.deletions = [o], e.flags |= 16) : t.push(o);
  }
  function _f(e, t) {
    switch (e.tag) {
      case 5:
        var o = e.type;
        return t = t.nodeType !== 1 || o.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Pn = e, Dn = ks(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Pn = e, Dn = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (o = to !== null ? { id: rs, overflow: ss } : null, e.memoizedState = { dehydrated: t, treeContext: o, retryLane: 1073741824 }, o = Qn(18, null, null, 0), o.stateNode = t, o.return = e, e.child = o, Pn = e, Dn = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Zc(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Yc(e) {
    if (St) {
      var t = Dn;
      if (t) {
        var o = t;
        if (!_f(e, t)) {
          if (Zc(e)) throw Error(a(418));
          t = ks(o.nextSibling);
          var l = Pn;
          t && _f(e, t) ? Af(l, o) : (e.flags = e.flags & -4097 | 2, St = !1, Pn = e);
        }
      } else {
        if (Zc(e)) throw Error(a(418));
        e.flags = e.flags & -4097 | 2, St = !1, Pn = e;
      }
    }
  }
  function zf(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Pn = e;
  }
  function sa(e) {
    if (e !== Pn) return !1;
    if (!St) return zf(e), St = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ic(e.type, e.memoizedProps)), t && (t = Dn)) {
      if (Zc(e)) throw Bf(), Error(a(418));
      for (; t; ) Af(e, t), t = ks(t.nextSibling);
    }
    if (zf(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var o = e.data;
            if (o === "/$") {
              if (t === 0) {
                Dn = ks(e.nextSibling);
                break e;
              }
              t--;
            } else o !== "$" && o !== "$!" && o !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Dn = null;
      }
    } else Dn = Pn ? ks(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Bf() {
    for (var e = Dn; e; ) e = ks(e.nextSibling);
  }
  function Qo() {
    Dn = Pn = null, St = !1;
  }
  function Gc(e) {
    hr === null ? hr = [e] : hr.push(e);
  }
  var W2 = F.ReactCurrentBatchConfig;
  function Zi(e, t, o) {
    if (e = o.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (o._owner) {
        if (o = o._owner, o) {
          if (o.tag !== 1) throw Error(a(309));
          var l = o.stateNode;
        }
        if (!l) throw Error(a(147, e));
        var u = l, h = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === h ? t.ref : (t = function(v) {
          var M = u.refs;
          v === null ? delete M[h] : M[h] = v;
        }, t._stringRef = h, t);
      }
      if (typeof e != "string") throw Error(a(284));
      if (!o._owner) throw Error(a(290, e));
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
    function t(Q, U) {
      if (e) {
        var te = Q.deletions;
        te === null ? (Q.deletions = [U], Q.flags |= 16) : te.push(U);
      }
    }
    function o(Q, U) {
      if (!e) return null;
      for (; U !== null; ) t(Q, U), U = U.sibling;
      return null;
    }
    function l(Q, U) {
      for (Q = /* @__PURE__ */ new Map(); U !== null; ) U.key !== null ? Q.set(U.key, U) : Q.set(U.index, U), U = U.sibling;
      return Q;
    }
    function u(Q, U) {
      return Q = As(Q, U), Q.index = 0, Q.sibling = null, Q;
    }
    function h(Q, U, te) {
      return Q.index = te, e ? (te = Q.alternate, te !== null ? (te = te.index, te < U ? (Q.flags |= 2, U) : te) : (Q.flags |= 2, U)) : (Q.flags |= 1048576, U);
    }
    function v(Q) {
      return e && Q.alternate === null && (Q.flags |= 2), Q;
    }
    function M(Q, U, te, je) {
      return U === null || U.tag !== 6 ? (U = Fu(te, Q.mode, je), U.return = Q, U) : (U = u(U, te), U.return = Q, U);
    }
    function P(Q, U, te, je) {
      var De = te.type;
      return De === ie ? pe(Q, U, te.props.children, je, te.key) : U !== null && (U.elementType === De || typeof De == "object" && De !== null && De.$$typeof === R && Pf(De) === U.type) ? (je = u(U, te.props), je.ref = Zi(Q, U, te), je.return = Q, je) : (je = Ma(te.type, te.key, te.props, null, Q.mode, je), je.ref = Zi(Q, U, te), je.return = Q, je);
    }
    function re(Q, U, te, je) {
      return U === null || U.tag !== 4 || U.stateNode.containerInfo !== te.containerInfo || U.stateNode.implementation !== te.implementation ? (U = Uu(te, Q.mode, je), U.return = Q, U) : (U = u(U, te.children || []), U.return = Q, U);
    }
    function pe(Q, U, te, je, De) {
      return U === null || U.tag !== 7 ? (U = uo(te, Q.mode, je, De), U.return = Q, U) : (U = u(U, te), U.return = Q, U);
    }
    function xe(Q, U, te) {
      if (typeof U == "string" && U !== "" || typeof U == "number") return U = Fu("" + U, Q.mode, te), U.return = Q, U;
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case _:
            return te = Ma(U.type, U.key, U.props, null, Q.mode, te), te.ref = Zi(Q, null, U), te.return = Q, te;
          case G:
            return U = Uu(U, Q.mode, te), U.return = Q, U;
          case R:
            var je = U._init;
            return xe(Q, je(U._payload), te);
        }
        if ($e(U) || V(U)) return U = uo(U, Q.mode, te, null), U.return = Q, U;
        oa(Q, U);
      }
      return null;
    }
    function he(Q, U, te, je) {
      var De = U !== null ? U.key : null;
      if (typeof te == "string" && te !== "" || typeof te == "number") return De !== null ? null : M(Q, U, "" + te, je);
      if (typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case _:
            return te.key === De ? P(Q, U, te, je) : null;
          case G:
            return te.key === De ? re(Q, U, te, je) : null;
          case R:
            return De = te._init, he(
              Q,
              U,
              De(te._payload),
              je
            );
        }
        if ($e(te) || V(te)) return De !== null ? null : pe(Q, U, te, je, null);
        oa(Q, te);
      }
      return null;
    }
    function Le(Q, U, te, je, De) {
      if (typeof je == "string" && je !== "" || typeof je == "number") return Q = Q.get(te) || null, M(U, Q, "" + je, De);
      if (typeof je == "object" && je !== null) {
        switch (je.$$typeof) {
          case _:
            return Q = Q.get(je.key === null ? te : je.key) || null, P(U, Q, je, De);
          case G:
            return Q = Q.get(je.key === null ? te : je.key) || null, re(U, Q, je, De);
          case R:
            var He = je._init;
            return Le(Q, U, te, He(je._payload), De);
        }
        if ($e(je) || V(je)) return Q = Q.get(te) || null, pe(U, Q, je, De, null);
        oa(U, je);
      }
      return null;
    }
    function Be(Q, U, te, je) {
      for (var De = null, He = null, qe = U, Ge = U = 0, Gt = null; qe !== null && Ge < te.length; Ge++) {
        qe.index > Ge ? (Gt = qe, qe = null) : Gt = qe.sibling;
        var dt = he(Q, qe, te[Ge], je);
        if (dt === null) {
          qe === null && (qe = Gt);
          break;
        }
        e && qe && dt.alternate === null && t(Q, qe), U = h(dt, U, Ge), He === null ? De = dt : He.sibling = dt, He = dt, qe = Gt;
      }
      if (Ge === te.length) return o(Q, qe), St && no(Q, Ge), De;
      if (qe === null) {
        for (; Ge < te.length; Ge++) qe = xe(Q, te[Ge], je), qe !== null && (U = h(qe, U, Ge), He === null ? De = qe : He.sibling = qe, He = qe);
        return St && no(Q, Ge), De;
      }
      for (qe = l(Q, qe); Ge < te.length; Ge++) Gt = Le(qe, Q, Ge, te[Ge], je), Gt !== null && (e && Gt.alternate !== null && qe.delete(Gt.key === null ? Ge : Gt.key), U = h(Gt, U, Ge), He === null ? De = Gt : He.sibling = Gt, He = Gt);
      return e && qe.forEach(function(_s) {
        return t(Q, _s);
      }), St && no(Q, Ge), De;
    }
    function Pe(Q, U, te, je) {
      var De = V(te);
      if (typeof De != "function") throw Error(a(150));
      if (te = De.call(te), te == null) throw Error(a(151));
      for (var He = De = null, qe = U, Ge = U = 0, Gt = null, dt = te.next(); qe !== null && !dt.done; Ge++, dt = te.next()) {
        qe.index > Ge ? (Gt = qe, qe = null) : Gt = qe.sibling;
        var _s = he(Q, qe, dt.value, je);
        if (_s === null) {
          qe === null && (qe = Gt);
          break;
        }
        e && qe && _s.alternate === null && t(Q, qe), U = h(_s, U, Ge), He === null ? De = _s : He.sibling = _s, He = _s, qe = Gt;
      }
      if (dt.done) return o(
        Q,
        qe
      ), St && no(Q, Ge), De;
      if (qe === null) {
        for (; !dt.done; Ge++, dt = te.next()) dt = xe(Q, dt.value, je), dt !== null && (U = h(dt, U, Ge), He === null ? De = dt : He.sibling = dt, He = dt);
        return St && no(Q, Ge), De;
      }
      for (qe = l(Q, qe); !dt.done; Ge++, dt = te.next()) dt = Le(qe, Q, Ge, dt.value, je), dt !== null && (e && dt.alternate !== null && qe.delete(dt.key === null ? Ge : dt.key), U = h(dt, U, Ge), He === null ? De = dt : He.sibling = dt, He = dt);
      return e && qe.forEach(function(Sy) {
        return t(Q, Sy);
      }), St && no(Q, Ge), De;
    }
    function Bt(Q, U, te, je) {
      if (typeof te == "object" && te !== null && te.type === ie && te.key === null && (te = te.props.children), typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case _:
            e: {
              for (var De = te.key, He = U; He !== null; ) {
                if (He.key === De) {
                  if (De = te.type, De === ie) {
                    if (He.tag === 7) {
                      o(Q, He.sibling), U = u(He, te.props.children), U.return = Q, Q = U;
                      break e;
                    }
                  } else if (He.elementType === De || typeof De == "object" && De !== null && De.$$typeof === R && Pf(De) === He.type) {
                    o(Q, He.sibling), U = u(He, te.props), U.ref = Zi(Q, He, te), U.return = Q, Q = U;
                    break e;
                  }
                  o(Q, He);
                  break;
                } else t(Q, He);
                He = He.sibling;
              }
              te.type === ie ? (U = uo(te.props.children, Q.mode, je, te.key), U.return = Q, Q = U) : (je = Ma(te.type, te.key, te.props, null, Q.mode, je), je.ref = Zi(Q, U, te), je.return = Q, Q = je);
            }
            return v(Q);
          case G:
            e: {
              for (He = te.key; U !== null; ) {
                if (U.key === He) if (U.tag === 4 && U.stateNode.containerInfo === te.containerInfo && U.stateNode.implementation === te.implementation) {
                  o(Q, U.sibling), U = u(U, te.children || []), U.return = Q, Q = U;
                  break e;
                } else {
                  o(Q, U);
                  break;
                }
                else t(Q, U);
                U = U.sibling;
              }
              U = Uu(te, Q.mode, je), U.return = Q, Q = U;
            }
            return v(Q);
          case R:
            return He = te._init, Bt(Q, U, He(te._payload), je);
        }
        if ($e(te)) return Be(Q, U, te, je);
        if (V(te)) return Pe(Q, U, te, je);
        oa(Q, te);
      }
      return typeof te == "string" && te !== "" || typeof te == "number" ? (te = "" + te, U !== null && U.tag === 6 ? (o(Q, U.sibling), U = u(U, te), U.return = Q, Q = U) : (o(Q, U), U = Fu(te, Q.mode, je), U.return = Q, Q = U), v(Q)) : o(Q, U);
    }
    return Bt;
  }
  var Jo = Df(!0), Of = Df(!1), ia = js(null), la = null, ei = null, Kc = null;
  function Xc() {
    Kc = ei = la = null;
  }
  function Qc(e) {
    var t = ia.current;
    bt(ia), e._currentValue = t;
  }
  function Jc(e, t, o) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === o) break;
      e = e.return;
    }
  }
  function ti(e, t) {
    la = e, Kc = ei = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (bn = !0), e.firstContext = null);
  }
  function Gn(e) {
    var t = e._currentValue;
    if (Kc !== e) if (e = { context: e, memoizedValue: t, next: null }, ei === null) {
      if (la === null) throw Error(a(308));
      ei = e, la.dependencies = { lanes: 0, firstContext: e };
    } else ei = ei.next = e;
    return t;
  }
  var ro = null;
  function eu(e) {
    ro === null ? ro = [e] : ro.push(e);
  }
  function If(e, t, o, l) {
    var u = t.interleaved;
    return u === null ? (o.next = o, eu(t)) : (o.next = u.next, u.next = o), t.interleaved = o, os(e, l);
  }
  function os(e, t) {
    e.lanes |= t;
    var o = e.alternate;
    for (o !== null && (o.lanes |= t), o = e, e = e.return; e !== null; ) e.childLanes |= t, o = e.alternate, o !== null && (o.childLanes |= t), o = e, e = e.return;
    return o.tag === 3 ? o.stateNode : null;
  }
  var Es = !1;
  function tu(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Ff(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function is(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Cs(e, t, o) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (lt & 2) !== 0) {
      var u = l.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), l.pending = t, os(e, o);
    }
    return u = l.interleaved, u === null ? (t.next = t, eu(l)) : (t.next = u.next, u.next = t), l.interleaved = t, os(e, o);
  }
  function aa(e, t, o) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (o & 4194240) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, o |= l, t.lanes = o, Co(e, o);
    }
  }
  function Uf(e, t) {
    var o = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, o === l)) {
      var u = null, h = null;
      if (o = o.firstBaseUpdate, o !== null) {
        do {
          var v = { eventTime: o.eventTime, lane: o.lane, tag: o.tag, payload: o.payload, callback: o.callback, next: null };
          h === null ? u = h = v : h = h.next = v, o = o.next;
        } while (o !== null);
        h === null ? u = h = t : h = h.next = t;
      } else u = h = t;
      o = { baseState: l.baseState, firstBaseUpdate: u, lastBaseUpdate: h, shared: l.shared, effects: l.effects }, e.updateQueue = o;
      return;
    }
    e = o.lastBaseUpdate, e === null ? o.firstBaseUpdate = t : e.next = t, o.lastBaseUpdate = t;
  }
  function ca(e, t, o, l) {
    var u = e.updateQueue;
    Es = !1;
    var h = u.firstBaseUpdate, v = u.lastBaseUpdate, M = u.shared.pending;
    if (M !== null) {
      u.shared.pending = null;
      var P = M, re = P.next;
      P.next = null, v === null ? h = re : v.next = re, v = P;
      var pe = e.alternate;
      pe !== null && (pe = pe.updateQueue, M = pe.lastBaseUpdate, M !== v && (M === null ? pe.firstBaseUpdate = re : M.next = re, pe.lastBaseUpdate = P));
    }
    if (h !== null) {
      var xe = u.baseState;
      v = 0, pe = re = P = null, M = h;
      do {
        var he = M.lane, Le = M.eventTime;
        if ((l & he) === he) {
          pe !== null && (pe = pe.next = {
            eventTime: Le,
            lane: 0,
            tag: M.tag,
            payload: M.payload,
            callback: M.callback,
            next: null
          });
          e: {
            var Be = e, Pe = M;
            switch (he = t, Le = o, Pe.tag) {
              case 1:
                if (Be = Pe.payload, typeof Be == "function") {
                  xe = Be.call(Le, xe, he);
                  break e;
                }
                xe = Be;
                break e;
              case 3:
                Be.flags = Be.flags & -65537 | 128;
              case 0:
                if (Be = Pe.payload, he = typeof Be == "function" ? Be.call(Le, xe, he) : Be, he == null) break e;
                xe = J({}, xe, he);
                break e;
              case 2:
                Es = !0;
            }
          }
          M.callback !== null && M.lane !== 0 && (e.flags |= 64, he = u.effects, he === null ? u.effects = [M] : he.push(M));
        } else Le = { eventTime: Le, lane: he, tag: M.tag, payload: M.payload, callback: M.callback, next: null }, pe === null ? (re = pe = Le, P = xe) : pe = pe.next = Le, v |= he;
        if (M = M.next, M === null) {
          if (M = u.shared.pending, M === null) break;
          he = M, M = he.next, he.next = null, u.lastBaseUpdate = he, u.shared.pending = null;
        }
      } while (!0);
      if (pe === null && (P = xe), u.baseState = P, u.firstBaseUpdate = re, u.lastBaseUpdate = pe, t = u.shared.interleaved, t !== null) {
        u = t;
        do
          v |= u.lane, u = u.next;
        while (u !== t);
      } else h === null && (u.shared.lanes = 0);
      io |= v, e.lanes = v, e.memoizedState = xe;
    }
  }
  function Hf(e, t, o) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var l = e[t], u = l.callback;
      if (u !== null) {
        if (l.callback = null, l = o, typeof u != "function") throw Error(a(191, u));
        u.call(l);
      }
    }
  }
  var Yi = {}, zr = js(Yi), Gi = js(Yi), Ki = js(Yi);
  function so(e) {
    if (e === Yi) throw Error(a(174));
    return e;
  }
  function nu(e, t) {
    switch (vt(Ki, t), vt(Gi, e), vt(zr, Yi), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : rt(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = rt(t, e);
    }
    bt(zr), vt(zr, t);
  }
  function ni() {
    bt(zr), bt(Gi), bt(Ki);
  }
  function qf(e) {
    so(Ki.current);
    var t = so(zr.current), o = rt(t, e.type);
    t !== o && (vt(Gi, e), vt(zr, o));
  }
  function ru(e) {
    Gi.current === e && (bt(zr), bt(Gi));
  }
  var Nt = js(0);
  function ua(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var o = t.memoizedState;
        if (o !== null && (o = o.dehydrated, o === null || o.data === "$?" || o.data === "$!")) return t;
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
  var da = F.ReactCurrentDispatcher, iu = F.ReactCurrentBatchConfig, oo = 0, Tt = null, Ht = null, Zt = null, fa = !1, Xi = !1, Qi = 0, V2 = 0;
  function ln() {
    throw Error(a(321));
  }
  function lu(e, t) {
    if (t === null) return !1;
    for (var o = 0; o < t.length && o < e.length; o++) if (!xt(e[o], t[o])) return !1;
    return !0;
  }
  function au(e, t, o, l, u, h) {
    if (oo = h, Tt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, da.current = e === null || e.memoizedState === null ? K2 : X2, e = o(l, u), Xi) {
      h = 0;
      do {
        if (Xi = !1, Qi = 0, 25 <= h) throw Error(a(301));
        h += 1, Zt = Ht = null, t.updateQueue = null, da.current = Q2, e = o(l, u);
      } while (Xi);
    }
    if (da.current = ma, t = Ht !== null && Ht.next !== null, oo = 0, Zt = Ht = Tt = null, fa = !1, t) throw Error(a(300));
    return e;
  }
  function cu() {
    var e = Qi !== 0;
    return Qi = 0, e;
  }
  function Br() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Zt === null ? Tt.memoizedState = Zt = e : Zt = Zt.next = e, Zt;
  }
  function Kn() {
    if (Ht === null) {
      var e = Tt.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ht.next;
    var t = Zt === null ? Tt.memoizedState : Zt.next;
    if (t !== null) Zt = t, Ht = e;
    else {
      if (e === null) throw Error(a(310));
      Ht = e, e = { memoizedState: Ht.memoizedState, baseState: Ht.baseState, baseQueue: Ht.baseQueue, queue: Ht.queue, next: null }, Zt === null ? Tt.memoizedState = Zt = e : Zt = Zt.next = e;
    }
    return Zt;
  }
  function Ji(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function uu(e) {
    var t = Kn(), o = t.queue;
    if (o === null) throw Error(a(311));
    o.lastRenderedReducer = e;
    var l = Ht, u = l.baseQueue, h = o.pending;
    if (h !== null) {
      if (u !== null) {
        var v = u.next;
        u.next = h.next, h.next = v;
      }
      l.baseQueue = u = h, o.pending = null;
    }
    if (u !== null) {
      h = u.next, l = l.baseState;
      var M = v = null, P = null, re = h;
      do {
        var pe = re.lane;
        if ((oo & pe) === pe) P !== null && (P = P.next = { lane: 0, action: re.action, hasEagerState: re.hasEagerState, eagerState: re.eagerState, next: null }), l = re.hasEagerState ? re.eagerState : e(l, re.action);
        else {
          var xe = {
            lane: pe,
            action: re.action,
            hasEagerState: re.hasEagerState,
            eagerState: re.eagerState,
            next: null
          };
          P === null ? (M = P = xe, v = l) : P = P.next = xe, Tt.lanes |= pe, io |= pe;
        }
        re = re.next;
      } while (re !== null && re !== h);
      P === null ? v = l : P.next = M, xt(l, t.memoizedState) || (bn = !0), t.memoizedState = l, t.baseState = v, t.baseQueue = P, o.lastRenderedState = l;
    }
    if (e = o.interleaved, e !== null) {
      u = e;
      do
        h = u.lane, Tt.lanes |= h, io |= h, u = u.next;
      while (u !== e);
    } else u === null && (o.lanes = 0);
    return [t.memoizedState, o.dispatch];
  }
  function du(e) {
    var t = Kn(), o = t.queue;
    if (o === null) throw Error(a(311));
    o.lastRenderedReducer = e;
    var l = o.dispatch, u = o.pending, h = t.memoizedState;
    if (u !== null) {
      o.pending = null;
      var v = u = u.next;
      do
        h = e(h, v.action), v = v.next;
      while (v !== u);
      xt(h, t.memoizedState) || (bn = !0), t.memoizedState = h, t.baseQueue === null && (t.baseState = h), o.lastRenderedState = h;
    }
    return [h, l];
  }
  function $f() {
  }
  function Wf(e, t) {
    var o = Tt, l = Kn(), u = t(), h = !xt(l.memoizedState, u);
    if (h && (l.memoizedState = u, bn = !0), l = l.queue, fu(Yf.bind(null, o, l, e), [e]), l.getSnapshot !== t || h || Zt !== null && Zt.memoizedState.tag & 1) {
      if (o.flags |= 2048, el(9, Zf.bind(null, o, l, u, t), void 0, null), Yt === null) throw Error(a(349));
      (oo & 30) !== 0 || Vf(o, t, u);
    }
    return u;
  }
  function Vf(e, t, o) {
    e.flags |= 16384, e = { getSnapshot: t, value: o }, t = Tt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Tt.updateQueue = t, t.stores = [e]) : (o = t.stores, o === null ? t.stores = [e] : o.push(e));
  }
  function Zf(e, t, o, l) {
    t.value = o, t.getSnapshot = l, Gf(t) && Kf(e);
  }
  function Yf(e, t, o) {
    return o(function() {
      Gf(t) && Kf(e);
    });
  }
  function Gf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var o = t();
      return !xt(e, o);
    } catch {
      return !0;
    }
  }
  function Kf(e) {
    var t = os(e, 1);
    t !== null && gr(t, e, 1, -1);
  }
  function Xf(e) {
    var t = Br();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ji, lastRenderedState: e }, t.queue = e, e = e.dispatch = G2.bind(null, Tt, e), [t.memoizedState, e];
  }
  function el(e, t, o, l) {
    return e = { tag: e, create: t, destroy: o, deps: l, next: null }, t = Tt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Tt.updateQueue = t, t.lastEffect = e.next = e) : (o = t.lastEffect, o === null ? t.lastEffect = e.next = e : (l = o.next, o.next = e, e.next = l, t.lastEffect = e)), e;
  }
  function Qf() {
    return Kn().memoizedState;
  }
  function ha(e, t, o, l) {
    var u = Br();
    Tt.flags |= e, u.memoizedState = el(1 | t, o, void 0, l === void 0 ? null : l);
  }
  function pa(e, t, o, l) {
    var u = Kn();
    l = l === void 0 ? null : l;
    var h = void 0;
    if (Ht !== null) {
      var v = Ht.memoizedState;
      if (h = v.destroy, l !== null && lu(l, v.deps)) {
        u.memoizedState = el(t, o, h, l);
        return;
      }
    }
    Tt.flags |= e, u.memoizedState = el(1 | t, o, h, l);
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
  function rh(e, t, o) {
    return o = o != null ? o.concat([e]) : null, pa(4, 4, nh.bind(null, t, e), o);
  }
  function hu() {
  }
  function sh(e, t) {
    var o = Kn();
    t = t === void 0 ? null : t;
    var l = o.memoizedState;
    return l !== null && t !== null && lu(t, l[1]) ? l[0] : (o.memoizedState = [e, t], e);
  }
  function oh(e, t) {
    var o = Kn();
    t = t === void 0 ? null : t;
    var l = o.memoizedState;
    return l !== null && t !== null && lu(t, l[1]) ? l[0] : (e = e(), o.memoizedState = [e, t], e);
  }
  function ih(e, t, o) {
    return (oo & 21) === 0 ? (e.baseState && (e.baseState = !1, bn = !0), e.memoizedState = o) : (xt(o, t) || (o = Si(), Tt.lanes |= o, io |= o, e.baseState = !0), t);
  }
  function Z2(e, t) {
    var o = st;
    st = o !== 0 && 4 > o ? o : 4, e(!0);
    var l = iu.transition;
    iu.transition = {};
    try {
      e(!1), t();
    } finally {
      st = o, iu.transition = l;
    }
  }
  function lh() {
    return Kn().memoizedState;
  }
  function Y2(e, t, o) {
    var l = Ls(e);
    if (o = { lane: l, action: o, hasEagerState: !1, eagerState: null, next: null }, ah(e)) ch(t, o);
    else if (o = If(e, t, o, l), o !== null) {
      var u = gn();
      gr(o, e, l, u), uh(o, t, l);
    }
  }
  function G2(e, t, o) {
    var l = Ls(e), u = { lane: l, action: o, hasEagerState: !1, eagerState: null, next: null };
    if (ah(e)) ch(t, u);
    else {
      var h = e.alternate;
      if (e.lanes === 0 && (h === null || h.lanes === 0) && (h = t.lastRenderedReducer, h !== null)) try {
        var v = t.lastRenderedState, M = h(v, o);
        if (u.hasEagerState = !0, u.eagerState = M, xt(M, v)) {
          var P = t.interleaved;
          P === null ? (u.next = u, eu(t)) : (u.next = P.next, P.next = u), t.interleaved = u;
          return;
        }
      } catch {
      }
      o = If(e, t, u, l), o !== null && (u = gn(), gr(o, e, l, u), uh(o, t, l));
    }
  }
  function ah(e) {
    var t = e.alternate;
    return e === Tt || t !== null && t === Tt;
  }
  function ch(e, t) {
    Xi = fa = !0;
    var o = e.pending;
    o === null ? t.next = t : (t.next = o.next, o.next = t), e.pending = t;
  }
  function uh(e, t, o) {
    if ((o & 4194240) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, o |= l, t.lanes = o, Co(e, o);
    }
  }
  var ma = { readContext: Gn, useCallback: ln, useContext: ln, useEffect: ln, useImperativeHandle: ln, useInsertionEffect: ln, useLayoutEffect: ln, useMemo: ln, useReducer: ln, useRef: ln, useState: ln, useDebugValue: ln, useDeferredValue: ln, useTransition: ln, useMutableSource: ln, useSyncExternalStore: ln, useId: ln, unstable_isNewReconciler: !1 }, K2 = { readContext: Gn, useCallback: function(e, t) {
    return Br().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Gn, useEffect: Jf, useImperativeHandle: function(e, t, o) {
    return o = o != null ? o.concat([e]) : null, ha(
      4194308,
      4,
      nh.bind(null, t, e),
      o
    );
  }, useLayoutEffect: function(e, t) {
    return ha(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return ha(4, 2, e, t);
  }, useMemo: function(e, t) {
    var o = Br();
    return t = t === void 0 ? null : t, e = e(), o.memoizedState = [e, t], e;
  }, useReducer: function(e, t, o) {
    var l = Br();
    return t = o !== void 0 ? o(t) : t, l.memoizedState = l.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, l.queue = e, e = e.dispatch = Y2.bind(null, Tt, e), [l.memoizedState, e];
  }, useRef: function(e) {
    var t = Br();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Xf, useDebugValue: hu, useDeferredValue: function(e) {
    return Br().memoizedState = e;
  }, useTransition: function() {
    var e = Xf(!1), t = e[0];
    return e = Z2.bind(null, e[1]), Br().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, o) {
    var l = Tt, u = Br();
    if (St) {
      if (o === void 0) throw Error(a(407));
      o = o();
    } else {
      if (o = t(), Yt === null) throw Error(a(349));
      (oo & 30) !== 0 || Vf(l, t, o);
    }
    u.memoizedState = o;
    var h = { value: o, getSnapshot: t };
    return u.queue = h, Jf(Yf.bind(
      null,
      l,
      h,
      e
    ), [e]), l.flags |= 2048, el(9, Zf.bind(null, l, h, o, t), void 0, null), o;
  }, useId: function() {
    var e = Br(), t = Yt.identifierPrefix;
    if (St) {
      var o = ss, l = rs;
      o = (l & ~(1 << 32 - wn(l) - 1)).toString(32) + o, t = ":" + t + "R" + o, o = Qi++, 0 < o && (t += "H" + o.toString(32)), t += ":";
    } else o = V2++, t = ":" + t + "r" + o.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, X2 = {
    readContext: Gn,
    useCallback: sh,
    useContext: Gn,
    useEffect: fu,
    useImperativeHandle: rh,
    useInsertionEffect: eh,
    useLayoutEffect: th,
    useMemo: oh,
    useReducer: uu,
    useRef: Qf,
    useState: function() {
      return uu(Ji);
    },
    useDebugValue: hu,
    useDeferredValue: function(e) {
      var t = Kn();
      return ih(t, Ht.memoizedState, e);
    },
    useTransition: function() {
      var e = uu(Ji)[0], t = Kn().memoizedState;
      return [e, t];
    },
    useMutableSource: $f,
    useSyncExternalStore: Wf,
    useId: lh,
    unstable_isNewReconciler: !1
  }, Q2 = { readContext: Gn, useCallback: sh, useContext: Gn, useEffect: fu, useImperativeHandle: rh, useInsertionEffect: eh, useLayoutEffect: th, useMemo: oh, useReducer: du, useRef: Qf, useState: function() {
    return du(Ji);
  }, useDebugValue: hu, useDeferredValue: function(e) {
    var t = Kn();
    return Ht === null ? t.memoizedState = e : ih(t, Ht.memoizedState, e);
  }, useTransition: function() {
    var e = du(Ji)[0], t = Kn().memoizedState;
    return [e, t];
  }, useMutableSource: $f, useSyncExternalStore: Wf, useId: lh, unstable_isNewReconciler: !1 };
  function pr(e, t) {
    if (e && e.defaultProps) {
      t = J({}, t), e = e.defaultProps;
      for (var o in e) t[o] === void 0 && (t[o] = e[o]);
      return t;
    }
    return t;
  }
  function pu(e, t, o, l) {
    t = e.memoizedState, o = o(l, t), o = o == null ? t : J({}, t, o), e.memoizedState = o, e.lanes === 0 && (e.updateQueue.baseState = o);
  }
  var ya = { isMounted: function(e) {
    return (e = e._reactInternals) ? vn(e) === e : !1;
  }, enqueueSetState: function(e, t, o) {
    e = e._reactInternals;
    var l = gn(), u = Ls(e), h = is(l, u);
    h.payload = t, o != null && (h.callback = o), t = Cs(e, h, u), t !== null && (gr(t, e, u, l), aa(t, e, u));
  }, enqueueReplaceState: function(e, t, o) {
    e = e._reactInternals;
    var l = gn(), u = Ls(e), h = is(l, u);
    h.tag = 1, h.payload = t, o != null && (h.callback = o), t = Cs(e, h, u), t !== null && (gr(t, e, u, l), aa(t, e, u));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var o = gn(), l = Ls(e), u = is(o, l);
    u.tag = 2, t != null && (u.callback = t), t = Cs(e, u, l), t !== null && (gr(t, e, l, o), aa(t, e, l));
  } };
  function dh(e, t, o, l, u, h, v) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, h, v) : t.prototype && t.prototype.isPureReactComponent ? !Ar(o, l) || !Ar(u, h) : !0;
  }
  function fh(e, t, o) {
    var l = !1, u = bs, h = t.contextType;
    return typeof h == "object" && h !== null ? h = Gn(h) : (u = jn(t) ? eo : on.current, l = t.contextTypes, h = (l = l != null) ? Go(e, u) : bs), t = new t(o, h), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ya, e.stateNode = t, t._reactInternals = e, l && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = u, e.__reactInternalMemoizedMaskedChildContext = h), t;
  }
  function hh(e, t, o, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(o, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(o, l), t.state !== e && ya.enqueueReplaceState(t, t.state, null);
  }
  function mu(e, t, o, l) {
    var u = e.stateNode;
    u.props = o, u.state = e.memoizedState, u.refs = {}, tu(e);
    var h = t.contextType;
    typeof h == "object" && h !== null ? u.context = Gn(h) : (h = jn(t) ? eo : on.current, u.context = Go(e, h)), u.state = e.memoizedState, h = t.getDerivedStateFromProps, typeof h == "function" && (pu(e, t, h, o), u.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (t = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), t !== u.state && ya.enqueueReplaceState(u, u.state, null), ca(e, o, u, l), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function ri(e, t) {
    try {
      var o = "", l = t;
      do
        o += X(l), l = l.return;
      while (l);
      var u = o;
    } catch (h) {
      u = `
Error generating stack: ` + h.message + `
` + h.stack;
    }
    return { value: e, source: t, stack: u, digest: null };
  }
  function yu(e, t, o) {
    return { value: e, source: null, stack: o ?? null, digest: t ?? null };
  }
  function gu(e, t) {
    try {
      console.error(t.value);
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  var J2 = typeof WeakMap == "function" ? WeakMap : Map;
  function ph(e, t, o) {
    o = is(-1, o), o.tag = 3, o.payload = { element: null };
    var l = t.value;
    return o.callback = function() {
      ba || (ba = !0, Au = l), gu(e, t);
    }, o;
  }
  function mh(e, t, o) {
    o = is(-1, o), o.tag = 3;
    var l = e.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var u = t.value;
      o.payload = function() {
        return l(u);
      }, o.callback = function() {
        gu(e, t);
      };
    }
    var h = e.stateNode;
    return h !== null && typeof h.componentDidCatch == "function" && (o.callback = function() {
      gu(e, t), typeof l != "function" && (Ts === null ? Ts = /* @__PURE__ */ new Set([this]) : Ts.add(this));
      var v = t.stack;
      this.componentDidCatch(t.value, { componentStack: v !== null ? v : "" });
    }), o;
  }
  function yh(e, t, o) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new J2();
      var u = /* @__PURE__ */ new Set();
      l.set(t, u);
    } else u = l.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), l.set(t, u));
    u.has(o) || (u.add(o), e = hy.bind(null, e, t, o), t.then(e, e));
  }
  function gh(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function xh(e, t, o, l, u) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, o.flags |= 131072, o.flags &= -52805, o.tag === 1 && (o.alternate === null ? o.tag = 17 : (t = is(-1, 1), t.tag = 2, Cs(o, t, 1))), o.lanes |= 1), e) : (e.flags |= 65536, e.lanes = u, e);
  }
  var ey = F.ReactCurrentOwner, bn = !1;
  function yn(e, t, o, l) {
    t.child = e === null ? Of(t, null, o, l) : Jo(t, e.child, o, l);
  }
  function vh(e, t, o, l, u) {
    o = o.render;
    var h = t.ref;
    return ti(t, u), l = au(e, t, o, l, h, u), o = cu(), e !== null && !bn ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~u, ls(e, t, u)) : (St && o && Wc(t), t.flags |= 1, yn(e, t, l, u), t.child);
  }
  function wh(e, t, o, l, u) {
    if (e === null) {
      var h = o.type;
      return typeof h == "function" && !Iu(h) && h.defaultProps === void 0 && o.compare === null && o.defaultProps === void 0 ? (t.tag = 15, t.type = h, kh(e, t, h, l, u)) : (e = Ma(o.type, null, l, t, t.mode, u), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (h = e.child, (e.lanes & u) === 0) {
      var v = h.memoizedProps;
      if (o = o.compare, o = o !== null ? o : Ar, o(v, l) && e.ref === t.ref) return ls(e, t, u);
    }
    return t.flags |= 1, e = As(h, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function kh(e, t, o, l, u) {
    if (e !== null) {
      var h = e.memoizedProps;
      if (Ar(h, l) && e.ref === t.ref) if (bn = !1, t.pendingProps = l = h, (e.lanes & u) !== 0) (e.flags & 131072) !== 0 && (bn = !0);
      else return t.lanes = e.lanes, ls(e, t, u);
    }
    return xu(e, t, o, l, u);
  }
  function jh(e, t, o) {
    var l = t.pendingProps, u = l.children, h = e !== null ? e.memoizedState : null;
    if (l.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, vt(oi, On), On |= o;
    else {
      if ((o & 1073741824) === 0) return e = h !== null ? h.baseLanes | o : o, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, vt(oi, On), On |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, l = h !== null ? h.baseLanes : o, vt(oi, On), On |= l;
    }
    else h !== null ? (l = h.baseLanes | o, t.memoizedState = null) : l = o, vt(oi, On), On |= l;
    return yn(e, t, u, o), t.child;
  }
  function bh(e, t) {
    var o = t.ref;
    (e === null && o !== null || e !== null && e.ref !== o) && (t.flags |= 512, t.flags |= 2097152);
  }
  function xu(e, t, o, l, u) {
    var h = jn(o) ? eo : on.current;
    return h = Go(t, h), ti(t, u), o = au(e, t, o, l, h, u), l = cu(), e !== null && !bn ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~u, ls(e, t, u)) : (St && l && Wc(t), t.flags |= 1, yn(e, t, o, u), t.child);
  }
  function Sh(e, t, o, l, u) {
    if (jn(o)) {
      var h = !0;
      ea(t);
    } else h = !1;
    if (ti(t, u), t.stateNode === null) xa(e, t), fh(t, o, l), mu(t, o, l, u), l = !0;
    else if (e === null) {
      var v = t.stateNode, M = t.memoizedProps;
      v.props = M;
      var P = v.context, re = o.contextType;
      typeof re == "object" && re !== null ? re = Gn(re) : (re = jn(o) ? eo : on.current, re = Go(t, re));
      var pe = o.getDerivedStateFromProps, xe = typeof pe == "function" || typeof v.getSnapshotBeforeUpdate == "function";
      xe || typeof v.UNSAFE_componentWillReceiveProps != "function" && typeof v.componentWillReceiveProps != "function" || (M !== l || P !== re) && hh(t, v, l, re), Es = !1;
      var he = t.memoizedState;
      v.state = he, ca(t, l, v, u), P = t.memoizedState, M !== l || he !== P || kn.current || Es ? (typeof pe == "function" && (pu(t, o, pe, l), P = t.memoizedState), (M = Es || dh(t, o, M, l, he, P, re)) ? (xe || typeof v.UNSAFE_componentWillMount != "function" && typeof v.componentWillMount != "function" || (typeof v.componentWillMount == "function" && v.componentWillMount(), typeof v.UNSAFE_componentWillMount == "function" && v.UNSAFE_componentWillMount()), typeof v.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof v.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = P), v.props = l, v.state = P, v.context = re, l = M) : (typeof v.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      v = t.stateNode, Ff(e, t), M = t.memoizedProps, re = t.type === t.elementType ? M : pr(t.type, M), v.props = re, xe = t.pendingProps, he = v.context, P = o.contextType, typeof P == "object" && P !== null ? P = Gn(P) : (P = jn(o) ? eo : on.current, P = Go(t, P));
      var Le = o.getDerivedStateFromProps;
      (pe = typeof Le == "function" || typeof v.getSnapshotBeforeUpdate == "function") || typeof v.UNSAFE_componentWillReceiveProps != "function" && typeof v.componentWillReceiveProps != "function" || (M !== xe || he !== P) && hh(t, v, l, P), Es = !1, he = t.memoizedState, v.state = he, ca(t, l, v, u);
      var Be = t.memoizedState;
      M !== xe || he !== Be || kn.current || Es ? (typeof Le == "function" && (pu(t, o, Le, l), Be = t.memoizedState), (re = Es || dh(t, o, re, l, he, Be, P) || !1) ? (pe || typeof v.UNSAFE_componentWillUpdate != "function" && typeof v.componentWillUpdate != "function" || (typeof v.componentWillUpdate == "function" && v.componentWillUpdate(l, Be, P), typeof v.UNSAFE_componentWillUpdate == "function" && v.UNSAFE_componentWillUpdate(l, Be, P)), typeof v.componentDidUpdate == "function" && (t.flags |= 4), typeof v.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof v.componentDidUpdate != "function" || M === e.memoizedProps && he === e.memoizedState || (t.flags |= 4), typeof v.getSnapshotBeforeUpdate != "function" || M === e.memoizedProps && he === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = Be), v.props = l, v.state = Be, v.context = P, l = re) : (typeof v.componentDidUpdate != "function" || M === e.memoizedProps && he === e.memoizedState || (t.flags |= 4), typeof v.getSnapshotBeforeUpdate != "function" || M === e.memoizedProps && he === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return vu(e, t, o, l, h, u);
  }
  function vu(e, t, o, l, u, h) {
    bh(e, t);
    var v = (t.flags & 128) !== 0;
    if (!l && !v) return u && Mf(t, o, !1), ls(e, t, h);
    l = t.stateNode, ey.current = t;
    var M = v && typeof o.getDerivedStateFromError != "function" ? null : l.render();
    return t.flags |= 1, e !== null && v ? (t.child = Jo(t, e.child, null, h), t.child = Jo(t, null, M, h)) : yn(e, t, M, h), t.memoizedState = l.state, u && Mf(t, o, !0), t.child;
  }
  function Eh(e) {
    var t = e.stateNode;
    t.pendingContext ? Nf(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Nf(e, t.context, !1), nu(e, t.containerInfo);
  }
  function Ch(e, t, o, l, u) {
    return Qo(), Gc(u), t.flags |= 256, yn(e, t, o, l), t.child;
  }
  var wu = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ku(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Nh(e, t, o) {
    var l = t.pendingProps, u = Nt.current, h = !1, v = (t.flags & 128) !== 0, M;
    if ((M = v) || (M = e !== null && e.memoizedState === null ? !1 : (u & 2) !== 0), M ? (h = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (u |= 1), vt(Nt, u & 1), e === null)
      return Yc(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (v = l.children, e = l.fallback, h ? (l = t.mode, h = t.child, v = { mode: "hidden", children: v }, (l & 1) === 0 && h !== null ? (h.childLanes = 0, h.pendingProps = v) : h = La(v, l, 0, null), e = uo(e, l, o, null), h.return = t, e.return = t, h.sibling = e, t.child = h, t.child.memoizedState = ku(o), t.memoizedState = wu, e) : ju(t, v));
    if (u = e.memoizedState, u !== null && (M = u.dehydrated, M !== null)) return ty(e, t, v, l, M, u, o);
    if (h) {
      h = l.fallback, v = t.mode, u = e.child, M = u.sibling;
      var P = { mode: "hidden", children: l.children };
      return (v & 1) === 0 && t.child !== u ? (l = t.child, l.childLanes = 0, l.pendingProps = P, t.deletions = null) : (l = As(u, P), l.subtreeFlags = u.subtreeFlags & 14680064), M !== null ? h = As(M, h) : (h = uo(h, v, o, null), h.flags |= 2), h.return = t, l.return = t, l.sibling = h, t.child = l, l = h, h = t.child, v = e.child.memoizedState, v = v === null ? ku(o) : { baseLanes: v.baseLanes | o, cachePool: null, transitions: v.transitions }, h.memoizedState = v, h.childLanes = e.childLanes & ~o, t.memoizedState = wu, l;
    }
    return h = e.child, e = h.sibling, l = As(h, { mode: "visible", children: l.children }), (t.mode & 1) === 0 && (l.lanes = o), l.return = t, l.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = l, t.memoizedState = null, l;
  }
  function ju(e, t) {
    return t = La({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ga(e, t, o, l) {
    return l !== null && Gc(l), Jo(t, e.child, null, o), e = ju(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function ty(e, t, o, l, u, h, v) {
    if (o)
      return t.flags & 256 ? (t.flags &= -257, l = yu(Error(a(422))), ga(e, t, v, l)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (h = l.fallback, u = t.mode, l = La({ mode: "visible", children: l.children }, u, 0, null), h = uo(h, u, v, null), h.flags |= 2, l.return = t, h.return = t, l.sibling = h, t.child = l, (t.mode & 1) !== 0 && Jo(t, e.child, null, v), t.child.memoizedState = ku(v), t.memoizedState = wu, h);
    if ((t.mode & 1) === 0) return ga(e, t, v, null);
    if (u.data === "$!") {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var M = l.dgst;
      return l = M, h = Error(a(419)), l = yu(h, l, void 0), ga(e, t, v, l);
    }
    if (M = (v & e.childLanes) !== 0, bn || M) {
      if (l = Yt, l !== null) {
        switch (v & -v) {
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
        u = (u & (l.suspendedLanes | v)) !== 0 ? 0 : u, u !== 0 && u !== h.retryLane && (h.retryLane = u, os(e, u), gr(l, e, u, -1));
      }
      return Ou(), l = yu(Error(a(421))), ga(e, t, v, l);
    }
    return u.data === "$?" ? (t.flags |= 128, t.child = e.child, t = py.bind(null, e), u._reactRetry = t, null) : (e = h.treeContext, Dn = ks(u.nextSibling), Pn = t, St = !0, hr = null, e !== null && (Zn[Yn++] = rs, Zn[Yn++] = ss, Zn[Yn++] = to, rs = e.id, ss = e.overflow, to = t), t = ju(t, l.children), t.flags |= 4096, t);
  }
  function Th(e, t, o) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), Jc(e.return, t, o);
  }
  function bu(e, t, o, l, u) {
    var h = e.memoizedState;
    h === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: l, tail: o, tailMode: u } : (h.isBackwards = t, h.rendering = null, h.renderingStartTime = 0, h.last = l, h.tail = o, h.tailMode = u);
  }
  function Mh(e, t, o) {
    var l = t.pendingProps, u = l.revealOrder, h = l.tail;
    if (yn(e, t, l.children, o), l = Nt.current, (l & 2) !== 0) l = l & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Th(e, o, t);
        else if (e.tag === 19) Th(e, o, t);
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
    if (vt(Nt, l), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (u) {
      case "forwards":
        for (o = t.child, u = null; o !== null; ) e = o.alternate, e !== null && ua(e) === null && (u = o), o = o.sibling;
        o = u, o === null ? (u = t.child, t.child = null) : (u = o.sibling, o.sibling = null), bu(t, !1, u, o, h);
        break;
      case "backwards":
        for (o = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && ua(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = o, o = u, u = e;
        }
        bu(t, !0, o, null, h);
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
  function ls(e, t, o) {
    if (e !== null && (t.dependencies = e.dependencies), io |= t.lanes, (o & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(a(153));
    if (t.child !== null) {
      for (e = t.child, o = As(e, e.pendingProps), t.child = o, o.return = t; e.sibling !== null; ) e = e.sibling, o = o.sibling = As(e, e.pendingProps), o.return = t;
      o.sibling = null;
    }
    return t.child;
  }
  function ny(e, t, o) {
    switch (t.tag) {
      case 3:
        Eh(t), Qo();
        break;
      case 5:
        qf(t);
        break;
      case 1:
        jn(t.type) && ea(t);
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
          return l.dehydrated !== null ? (vt(Nt, Nt.current & 1), t.flags |= 128, null) : (o & t.child.childLanes) !== 0 ? Nh(e, t, o) : (vt(Nt, Nt.current & 1), e = ls(e, t, o), e !== null ? e.sibling : null);
        vt(Nt, Nt.current & 1);
        break;
      case 19:
        if (l = (o & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (l) return Mh(e, t, o);
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), vt(Nt, Nt.current), l) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, jh(e, t, o);
    }
    return ls(e, t, o);
  }
  var Lh, Su, Rh, Ah;
  Lh = function(e, t) {
    for (var o = t.child; o !== null; ) {
      if (o.tag === 5 || o.tag === 6) e.appendChild(o.stateNode);
      else if (o.tag !== 4 && o.child !== null) {
        o.child.return = o, o = o.child;
        continue;
      }
      if (o === t) break;
      for (; o.sibling === null; ) {
        if (o.return === null || o.return === t) return;
        o = o.return;
      }
      o.sibling.return = o.return, o = o.sibling;
    }
  }, Su = function() {
  }, Rh = function(e, t, o, l) {
    var u = e.memoizedProps;
    if (u !== l) {
      e = t.stateNode, so(zr.current);
      var h = null;
      switch (o) {
        case "input":
          u = Ie(e, u), l = Ie(e, l), h = [];
          break;
        case "select":
          u = J({}, u, { value: void 0 }), l = J({}, l, { value: void 0 }), h = [];
          break;
        case "textarea":
          u = Ne(e, u), l = Ne(e, l), h = [];
          break;
        default:
          typeof u.onClick != "function" && typeof l.onClick == "function" && (e.onclick = Xl);
      }
      Hs(o, l);
      var v;
      o = null;
      for (re in u) if (!l.hasOwnProperty(re) && u.hasOwnProperty(re) && u[re] != null) if (re === "style") {
        var M = u[re];
        for (v in M) M.hasOwnProperty(v) && (o || (o = {}), o[v] = "");
      } else re !== "dangerouslySetInnerHTML" && re !== "children" && re !== "suppressContentEditableWarning" && re !== "suppressHydrationWarning" && re !== "autoFocus" && (c.hasOwnProperty(re) ? h || (h = []) : (h = h || []).push(re, null));
      for (re in l) {
        var P = l[re];
        if (M = u?.[re], l.hasOwnProperty(re) && P !== M && (P != null || M != null)) if (re === "style") if (M) {
          for (v in M) !M.hasOwnProperty(v) || P && P.hasOwnProperty(v) || (o || (o = {}), o[v] = "");
          for (v in P) P.hasOwnProperty(v) && M[v] !== P[v] && (o || (o = {}), o[v] = P[v]);
        } else o || (h || (h = []), h.push(
          re,
          o
        )), o = P;
        else re === "dangerouslySetInnerHTML" ? (P = P ? P.__html : void 0, M = M ? M.__html : void 0, P != null && M !== P && (h = h || []).push(re, P)) : re === "children" ? typeof P != "string" && typeof P != "number" || (h = h || []).push(re, "" + P) : re !== "suppressContentEditableWarning" && re !== "suppressHydrationWarning" && (c.hasOwnProperty(re) ? (P != null && re === "onScroll" && jt("scroll", e), h || M === P || (h = [])) : (h = h || []).push(re, P));
      }
      o && (h = h || []).push("style", o);
      var re = h;
      (t.updateQueue = re) && (t.flags |= 4);
    }
  }, Ah = function(e, t, o, l) {
    o !== l && (t.flags |= 4);
  };
  function tl(e, t) {
    if (!St) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var o = null; t !== null; ) t.alternate !== null && (o = t), t = t.sibling;
        o === null ? e.tail = null : o.sibling = null;
        break;
      case "collapsed":
        o = e.tail;
        for (var l = null; o !== null; ) o.alternate !== null && (l = o), o = o.sibling;
        l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
    }
  }
  function an(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, o = 0, l = 0;
    if (t) for (var u = e.child; u !== null; ) o |= u.lanes | u.childLanes, l |= u.subtreeFlags & 14680064, l |= u.flags & 14680064, u.return = e, u = u.sibling;
    else for (u = e.child; u !== null; ) o |= u.lanes | u.childLanes, l |= u.subtreeFlags, l |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= l, e.childLanes = o, t;
  }
  function ry(e, t, o) {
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
        return jn(t.type) && Jl(), an(t), null;
      case 3:
        return l = t.stateNode, ni(), bt(kn), bt(on), ou(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (sa(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, hr !== null && (Bu(hr), hr = null))), Su(e, t), an(t), null;
      case 5:
        ru(t);
        var u = so(Ki.current);
        if (o = t.type, e !== null && t.stateNode != null) Rh(e, t, o, l, u), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!l) {
            if (t.stateNode === null) throw Error(a(166));
            return an(t), null;
          }
          if (e = so(zr.current), sa(t)) {
            l = t.stateNode, o = t.type;
            var h = t.memoizedProps;
            switch (l[_r] = t, l[Wi] = h, e = (t.mode & 1) !== 0, o) {
              case "dialog":
                jt("cancel", l), jt("close", l);
                break;
              case "iframe":
              case "object":
              case "embed":
                jt("load", l);
                break;
              case "video":
              case "audio":
                for (u = 0; u < Hi.length; u++) jt(Hi[u], l);
                break;
              case "source":
                jt("error", l);
                break;
              case "img":
              case "image":
              case "link":
                jt(
                  "error",
                  l
                ), jt("load", l);
                break;
              case "details":
                jt("toggle", l);
                break;
              case "input":
                ge(l, h), jt("invalid", l);
                break;
              case "select":
                l._wrapperState = { wasMultiple: !!h.multiple }, jt("invalid", l);
                break;
              case "textarea":
                tt(l, h), jt("invalid", l);
            }
            Hs(o, h), u = null;
            for (var v in h) if (h.hasOwnProperty(v)) {
              var M = h[v];
              v === "children" ? typeof M == "string" ? l.textContent !== M && (h.suppressHydrationWarning !== !0 && Kl(l.textContent, M, e), u = ["children", M]) : typeof M == "number" && l.textContent !== "" + M && (h.suppressHydrationWarning !== !0 && Kl(
                l.textContent,
                M,
                e
              ), u = ["children", "" + M]) : c.hasOwnProperty(v) && M != null && v === "onScroll" && jt("scroll", l);
            }
            switch (o) {
              case "input":
                Fe(l), Ee(l, h, !0);
                break;
              case "textarea":
                Fe(l), Ke(l);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof h.onClick == "function" && (l.onclick = Xl);
            }
            l = u, t.updateQueue = l, l !== null && (t.flags |= 4);
          } else {
            v = u.nodeType === 9 ? u : u.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = et(o)), e === "http://www.w3.org/1999/xhtml" ? o === "script" ? (e = v.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof l.is == "string" ? e = v.createElement(o, { is: l.is }) : (e = v.createElement(o), o === "select" && (v = e, l.multiple ? v.multiple = !0 : l.size && (v.size = l.size))) : e = v.createElementNS(e, o), e[_r] = t, e[Wi] = l, Lh(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (v = nn(o, l), o) {
                case "dialog":
                  jt("cancel", e), jt("close", e), u = l;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  jt("load", e), u = l;
                  break;
                case "video":
                case "audio":
                  for (u = 0; u < Hi.length; u++) jt(Hi[u], e);
                  u = l;
                  break;
                case "source":
                  jt("error", e), u = l;
                  break;
                case "img":
                case "image":
                case "link":
                  jt(
                    "error",
                    e
                  ), jt("load", e), u = l;
                  break;
                case "details":
                  jt("toggle", e), u = l;
                  break;
                case "input":
                  ge(e, l), u = Ie(e, l), jt("invalid", e);
                  break;
                case "option":
                  u = l;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!l.multiple }, u = J({}, l, { value: void 0 }), jt("invalid", e);
                  break;
                case "textarea":
                  tt(e, l), u = Ne(e, l), jt("invalid", e);
                  break;
                default:
                  u = l;
              }
              Hs(o, u), M = u;
              for (h in M) if (M.hasOwnProperty(h)) {
                var P = M[h];
                h === "style" ? Ln(e, P) : h === "dangerouslySetInnerHTML" ? (P = P ? P.__html : void 0, P != null && Ft(e, P)) : h === "children" ? typeof P == "string" ? (o !== "textarea" || P !== "") && We(e, P) : typeof P == "number" && We(e, "" + P) : h !== "suppressContentEditableWarning" && h !== "suppressHydrationWarning" && h !== "autoFocus" && (c.hasOwnProperty(h) ? P != null && h === "onScroll" && jt("scroll", e) : P != null && H(e, h, P, v));
              }
              switch (o) {
                case "input":
                  Fe(e), Ee(e, l, !1);
                  break;
                case "textarea":
                  Fe(e), Ke(e);
                  break;
                case "option":
                  l.value != null && e.setAttribute("value", "" + ue(l.value));
                  break;
                case "select":
                  e.multiple = !!l.multiple, h = l.value, h != null ? Qe(e, !!l.multiple, h, !1) : l.defaultValue != null && Qe(
                    e,
                    !!l.multiple,
                    l.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof u.onClick == "function" && (e.onclick = Xl);
              }
              switch (o) {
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
        if (e && t.stateNode != null) Ah(e, t, e.memoizedProps, l);
        else {
          if (typeof l != "string" && t.stateNode === null) throw Error(a(166));
          if (o = so(Ki.current), so(zr.current), sa(t)) {
            if (l = t.stateNode, o = t.memoizedProps, l[_r] = t, (h = l.nodeValue !== o) && (e = Pn, e !== null)) switch (e.tag) {
              case 3:
                Kl(l.nodeValue, o, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Kl(l.nodeValue, o, (e.mode & 1) !== 0);
            }
            h && (t.flags |= 4);
          } else l = (o.nodeType === 9 ? o : o.ownerDocument).createTextNode(l), l[_r] = t, t.stateNode = l;
        }
        return an(t), null;
      case 13:
        if (bt(Nt), l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (St && Dn !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Bf(), Qo(), t.flags |= 98560, h = !1;
          else if (h = sa(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!h) throw Error(a(318));
              if (h = t.memoizedState, h = h !== null ? h.dehydrated : null, !h) throw Error(a(317));
              h[_r] = t;
            } else Qo(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            an(t), h = !1;
          } else hr !== null && (Bu(hr), hr = null), h = !0;
          if (!h) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = o, t) : (l = l !== null, l !== (e !== null && e.memoizedState !== null) && l && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Nt.current & 1) !== 0 ? qt === 0 && (qt = 3) : Ou())), t.updateQueue !== null && (t.flags |= 4), an(t), null);
      case 4:
        return ni(), Su(e, t), e === null && qi(t.stateNode.containerInfo), an(t), null;
      case 10:
        return Qc(t.type._context), an(t), null;
      case 17:
        return jn(t.type) && Jl(), an(t), null;
      case 19:
        if (bt(Nt), h = t.memoizedState, h === null) return an(t), null;
        if (l = (t.flags & 128) !== 0, v = h.rendering, v === null) if (l) tl(h, !1);
        else {
          if (qt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (v = ua(e), v !== null) {
              for (t.flags |= 128, tl(h, !1), l = v.updateQueue, l !== null && (t.updateQueue = l, t.flags |= 4), t.subtreeFlags = 0, l = o, o = t.child; o !== null; ) h = o, e = l, h.flags &= 14680066, v = h.alternate, v === null ? (h.childLanes = 0, h.lanes = e, h.child = null, h.subtreeFlags = 0, h.memoizedProps = null, h.memoizedState = null, h.updateQueue = null, h.dependencies = null, h.stateNode = null) : (h.childLanes = v.childLanes, h.lanes = v.lanes, h.child = v.child, h.subtreeFlags = 0, h.deletions = null, h.memoizedProps = v.memoizedProps, h.memoizedState = v.memoizedState, h.updateQueue = v.updateQueue, h.type = v.type, e = v.dependencies, h.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), o = o.sibling;
              return vt(Nt, Nt.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          h.tail !== null && ut() > ii && (t.flags |= 128, l = !0, tl(h, !1), t.lanes = 4194304);
        }
        else {
          if (!l) if (e = ua(v), e !== null) {
            if (t.flags |= 128, l = !0, o = e.updateQueue, o !== null && (t.updateQueue = o, t.flags |= 4), tl(h, !0), h.tail === null && h.tailMode === "hidden" && !v.alternate && !St) return an(t), null;
          } else 2 * ut() - h.renderingStartTime > ii && o !== 1073741824 && (t.flags |= 128, l = !0, tl(h, !1), t.lanes = 4194304);
          h.isBackwards ? (v.sibling = t.child, t.child = v) : (o = h.last, o !== null ? o.sibling = v : t.child = v, h.last = v);
        }
        return h.tail !== null ? (t = h.tail, h.rendering = t, h.tail = t.sibling, h.renderingStartTime = ut(), t.sibling = null, o = Nt.current, vt(Nt, l ? o & 1 | 2 : o & 1), t) : (an(t), null);
      case 22:
      case 23:
        return Du(), l = t.memoizedState !== null, e !== null && e.memoizedState !== null !== l && (t.flags |= 8192), l && (t.mode & 1) !== 0 ? (On & 1073741824) !== 0 && (an(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : an(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(a(156, t.tag));
  }
  function sy(e, t) {
    switch (Vc(t), t.tag) {
      case 1:
        return jn(t.type) && Jl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ni(), bt(kn), bt(on), ou(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return ru(t), null;
      case 13:
        if (bt(Nt), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(a(340));
          Qo();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return bt(Nt), null;
      case 4:
        return ni(), null;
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
  var va = !1, cn = !1, oy = typeof WeakSet == "function" ? WeakSet : Set, Re = null;
  function si(e, t) {
    var o = e.ref;
    if (o !== null) if (typeof o == "function") try {
      o(null);
    } catch (l) {
      Mt(e, t, l);
    }
    else o.current = null;
  }
  function Eu(e, t, o) {
    try {
      o();
    } catch (l) {
      Mt(e, t, l);
    }
  }
  var _h = !1;
  function iy(e, t) {
    if (Dc = Ys, e = df(), Mc(e)) {
      if ("selectionStart" in e) var o = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        o = (o = e.ownerDocument) && o.defaultView || window;
        var l = o.getSelection && o.getSelection();
        if (l && l.rangeCount !== 0) {
          o = l.anchorNode;
          var u = l.anchorOffset, h = l.focusNode;
          l = l.focusOffset;
          try {
            o.nodeType, h.nodeType;
          } catch {
            o = null;
            break e;
          }
          var v = 0, M = -1, P = -1, re = 0, pe = 0, xe = e, he = null;
          t: for (; ; ) {
            for (var Le; xe !== o || u !== 0 && xe.nodeType !== 3 || (M = v + u), xe !== h || l !== 0 && xe.nodeType !== 3 || (P = v + l), xe.nodeType === 3 && (v += xe.nodeValue.length), (Le = xe.firstChild) !== null; )
              he = xe, xe = Le;
            for (; ; ) {
              if (xe === e) break t;
              if (he === o && ++re === u && (M = v), he === h && ++pe === l && (P = v), (Le = xe.nextSibling) !== null) break;
              xe = he, he = xe.parentNode;
            }
            xe = Le;
          }
          o = M === -1 || P === -1 ? null : { start: M, end: P };
        } else o = null;
      }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (Oc = { focusedElem: e, selectionRange: o }, Ys = !1, Re = t; Re !== null; ) if (t = Re, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, Re = e;
    else for (; Re !== null; ) {
      t = Re;
      try {
        var Be = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Be !== null) {
              var Pe = Be.memoizedProps, Bt = Be.memoizedState, Q = t.stateNode, U = Q.getSnapshotBeforeUpdate(t.elementType === t.type ? Pe : pr(t.type, Pe), Bt);
              Q.__reactInternalSnapshotBeforeUpdate = U;
            }
            break;
          case 3:
            var te = t.stateNode.containerInfo;
            te.nodeType === 1 ? te.textContent = "" : te.nodeType === 9 && te.documentElement && te.removeChild(te.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(a(163));
        }
      } catch (je) {
        Mt(t, t.return, je);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, Re = e;
        break;
      }
      Re = t.return;
    }
    return Be = _h, _h = !1, Be;
  }
  function nl(e, t, o) {
    var l = t.updateQueue;
    if (l = l !== null ? l.lastEffect : null, l !== null) {
      var u = l = l.next;
      do {
        if ((u.tag & e) === e) {
          var h = u.destroy;
          u.destroy = void 0, h !== void 0 && Eu(t, o, h);
        }
        u = u.next;
      } while (u !== l);
    }
  }
  function wa(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var o = t = t.next;
      do {
        if ((o.tag & e) === e) {
          var l = o.create;
          o.destroy = l();
        }
        o = o.next;
      } while (o !== t);
    }
  }
  function Cu(e) {
    var t = e.ref;
    if (t !== null) {
      var o = e.stateNode;
      e.tag, e = o, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function zh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, zh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[_r], delete t[Wi], delete t[Hc], delete t[H2], delete t[q2])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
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
  function Nu(e, t, o) {
    var l = e.tag;
    if (l === 5 || l === 6) e = e.stateNode, t ? o.nodeType === 8 ? o.parentNode.insertBefore(e, t) : o.insertBefore(e, t) : (o.nodeType === 8 ? (t = o.parentNode, t.insertBefore(e, o)) : (t = o, t.appendChild(e)), o = o._reactRootContainer, o != null || t.onclick !== null || (t.onclick = Xl));
    else if (l !== 4 && (e = e.child, e !== null)) for (Nu(e, t, o), e = e.sibling; e !== null; ) Nu(e, t, o), e = e.sibling;
  }
  function Tu(e, t, o) {
    var l = e.tag;
    if (l === 5 || l === 6) e = e.stateNode, t ? o.insertBefore(e, t) : o.appendChild(e);
    else if (l !== 4 && (e = e.child, e !== null)) for (Tu(e, t, o), e = e.sibling; e !== null; ) Tu(e, t, o), e = e.sibling;
  }
  var Qt = null, mr = !1;
  function Ns(e, t, o) {
    for (o = o.child; o !== null; ) Dh(e, t, o), o = o.sibling;
  }
  function Dh(e, t, o) {
    if ($n && typeof $n.onCommitFiberUnmount == "function") try {
      $n.onCommitFiberUnmount(ps, o);
    } catch {
    }
    switch (o.tag) {
      case 5:
        cn || si(o, t);
      case 6:
        var l = Qt, u = mr;
        Qt = null, Ns(e, t, o), Qt = l, mr = u, Qt !== null && (mr ? (e = Qt, o = o.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(o) : e.removeChild(o)) : Qt.removeChild(o.stateNode));
        break;
      case 18:
        Qt !== null && (mr ? (e = Qt, o = o.stateNode, e.nodeType === 8 ? Uc(e.parentNode, o) : e.nodeType === 1 && Uc(e, o), zn(e)) : Uc(Qt, o.stateNode));
        break;
      case 4:
        l = Qt, u = mr, Qt = o.stateNode.containerInfo, mr = !0, Ns(e, t, o), Qt = l, mr = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!cn && (l = o.updateQueue, l !== null && (l = l.lastEffect, l !== null))) {
          u = l = l.next;
          do {
            var h = u, v = h.destroy;
            h = h.tag, v !== void 0 && ((h & 2) !== 0 || (h & 4) !== 0) && Eu(o, t, v), u = u.next;
          } while (u !== l);
        }
        Ns(e, t, o);
        break;
      case 1:
        if (!cn && (si(o, t), l = o.stateNode, typeof l.componentWillUnmount == "function")) try {
          l.props = o.memoizedProps, l.state = o.memoizedState, l.componentWillUnmount();
        } catch (M) {
          Mt(o, t, M);
        }
        Ns(e, t, o);
        break;
      case 21:
        Ns(e, t, o);
        break;
      case 22:
        o.mode & 1 ? (cn = (l = cn) || o.memoizedState !== null, Ns(e, t, o), cn = l) : Ns(e, t, o);
        break;
      default:
        Ns(e, t, o);
    }
  }
  function Oh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var o = e.stateNode;
      o === null && (o = e.stateNode = new oy()), t.forEach(function(l) {
        var u = my.bind(null, e, l);
        o.has(l) || (o.add(l), l.then(u, u));
      });
    }
  }
  function yr(e, t) {
    var o = t.deletions;
    if (o !== null) for (var l = 0; l < o.length; l++) {
      var u = o[l];
      try {
        var h = e, v = t, M = v;
        e: for (; M !== null; ) {
          switch (M.tag) {
            case 5:
              Qt = M.stateNode, mr = !1;
              break e;
            case 3:
              Qt = M.stateNode.containerInfo, mr = !0;
              break e;
            case 4:
              Qt = M.stateNode.containerInfo, mr = !0;
              break e;
          }
          M = M.return;
        }
        if (Qt === null) throw Error(a(160));
        Dh(h, v, u), Qt = null, mr = !1;
        var P = u.alternate;
        P !== null && (P.return = null), u.return = null;
      } catch (re) {
        Mt(u, t, re);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Ih(t, e), t = t.sibling;
  }
  function Ih(e, t) {
    var o = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (yr(t, e), Pr(e), l & 4) {
          try {
            nl(3, e, e.return), wa(3, e);
          } catch (Pe) {
            Mt(e, e.return, Pe);
          }
          try {
            nl(5, e, e.return);
          } catch (Pe) {
            Mt(e, e.return, Pe);
          }
        }
        break;
      case 1:
        yr(t, e), Pr(e), l & 512 && o !== null && si(o, o.return);
        break;
      case 5:
        if (yr(t, e), Pr(e), l & 512 && o !== null && si(o, o.return), e.flags & 32) {
          var u = e.stateNode;
          try {
            We(u, "");
          } catch (Pe) {
            Mt(e, e.return, Pe);
          }
        }
        if (l & 4 && (u = e.stateNode, u != null)) {
          var h = e.memoizedProps, v = o !== null ? o.memoizedProps : h, M = e.type, P = e.updateQueue;
          if (e.updateQueue = null, P !== null) try {
            M === "input" && h.type === "radio" && h.name != null && Ae(u, h), nn(M, v);
            var re = nn(M, h);
            for (v = 0; v < P.length; v += 2) {
              var pe = P[v], xe = P[v + 1];
              pe === "style" ? Ln(u, xe) : pe === "dangerouslySetInnerHTML" ? Ft(u, xe) : pe === "children" ? We(u, xe) : H(u, pe, xe, re);
            }
            switch (M) {
              case "input":
                Ce(u, h);
                break;
              case "textarea":
                Je(u, h);
                break;
              case "select":
                var he = u._wrapperState.wasMultiple;
                u._wrapperState.wasMultiple = !!h.multiple;
                var Le = h.value;
                Le != null ? Qe(u, !!h.multiple, Le, !1) : he !== !!h.multiple && (h.defaultValue != null ? Qe(
                  u,
                  !!h.multiple,
                  h.defaultValue,
                  !0
                ) : Qe(u, !!h.multiple, h.multiple ? [] : "", !1));
            }
            u[Wi] = h;
          } catch (Pe) {
            Mt(e, e.return, Pe);
          }
        }
        break;
      case 6:
        if (yr(t, e), Pr(e), l & 4) {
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
        if (yr(t, e), Pr(e), l & 4 && o !== null && o.memoizedState.isDehydrated) try {
          zn(t.containerInfo);
        } catch (Pe) {
          Mt(e, e.return, Pe);
        }
        break;
      case 4:
        yr(t, e), Pr(e);
        break;
      case 13:
        yr(t, e), Pr(e), u = e.child, u.flags & 8192 && (h = u.memoizedState !== null, u.stateNode.isHidden = h, !h || u.alternate !== null && u.alternate.memoizedState !== null || (Ru = ut())), l & 4 && Oh(e);
        break;
      case 22:
        if (pe = o !== null && o.memoizedState !== null, e.mode & 1 ? (cn = (re = cn) || pe, yr(t, e), cn = re) : yr(t, e), Pr(e), l & 8192) {
          if (re = e.memoizedState !== null, (e.stateNode.isHidden = re) && !pe && (e.mode & 1) !== 0) for (Re = e, pe = e.child; pe !== null; ) {
            for (xe = Re = pe; Re !== null; ) {
              switch (he = Re, Le = he.child, he.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  nl(4, he, he.return);
                  break;
                case 1:
                  si(he, he.return);
                  var Be = he.stateNode;
                  if (typeof Be.componentWillUnmount == "function") {
                    l = he, o = he.return;
                    try {
                      t = l, Be.props = t.memoizedProps, Be.state = t.memoizedState, Be.componentWillUnmount();
                    } catch (Pe) {
                      Mt(l, o, Pe);
                    }
                  }
                  break;
                case 5:
                  si(he, he.return);
                  break;
                case 22:
                  if (he.memoizedState !== null) {
                    Hh(xe);
                    continue;
                  }
              }
              Le !== null ? (Le.return = he, Re = Le) : Hh(xe);
            }
            pe = pe.sibling;
          }
          e: for (pe = null, xe = e; ; ) {
            if (xe.tag === 5) {
              if (pe === null) {
                pe = xe;
                try {
                  u = xe.stateNode, re ? (h = u.style, typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none") : (M = xe.stateNode, P = xe.memoizedProps.style, v = P != null && P.hasOwnProperty("display") ? P.display : null, M.style.display = Ve("display", v));
                } catch (Pe) {
                  Mt(e, e.return, Pe);
                }
              }
            } else if (xe.tag === 6) {
              if (pe === null) try {
                xe.stateNode.nodeValue = re ? "" : xe.memoizedProps;
              } catch (Pe) {
                Mt(e, e.return, Pe);
              }
            } else if ((xe.tag !== 22 && xe.tag !== 23 || xe.memoizedState === null || xe === e) && xe.child !== null) {
              xe.child.return = xe, xe = xe.child;
              continue;
            }
            if (xe === e) break e;
            for (; xe.sibling === null; ) {
              if (xe.return === null || xe.return === e) break e;
              pe === xe && (pe = null), xe = xe.return;
            }
            pe === xe && (pe = null), xe.sibling.return = xe.return, xe = xe.sibling;
          }
        }
        break;
      case 19:
        yr(t, e), Pr(e), l & 4 && Oh(e);
        break;
      case 21:
        break;
      default:
        yr(
          t,
          e
        ), Pr(e);
    }
  }
  function Pr(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var o = e.return; o !== null; ) {
            if (Bh(o)) {
              var l = o;
              break e;
            }
            o = o.return;
          }
          throw Error(a(160));
        }
        switch (l.tag) {
          case 5:
            var u = l.stateNode;
            l.flags & 32 && (We(u, ""), l.flags &= -33);
            var h = Ph(e);
            Tu(e, h, u);
            break;
          case 3:
          case 4:
            var v = l.stateNode.containerInfo, M = Ph(e);
            Nu(e, M, v);
            break;
          default:
            throw Error(a(161));
        }
      } catch (P) {
        Mt(e, e.return, P);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function ly(e, t, o) {
    Re = e, Fh(e);
  }
  function Fh(e, t, o) {
    for (var l = (e.mode & 1) !== 0; Re !== null; ) {
      var u = Re, h = u.child;
      if (u.tag === 22 && l) {
        var v = u.memoizedState !== null || va;
        if (!v) {
          var M = u.alternate, P = M !== null && M.memoizedState !== null || cn;
          M = va;
          var re = cn;
          if (va = v, (cn = P) && !re) for (Re = u; Re !== null; ) v = Re, P = v.child, v.tag === 22 && v.memoizedState !== null ? qh(u) : P !== null ? (P.return = v, Re = P) : qh(u);
          for (; h !== null; ) Re = h, Fh(h), h = h.sibling;
          Re = u, va = M, cn = re;
        }
        Uh(e);
      } else (u.subtreeFlags & 8772) !== 0 && h !== null ? (h.return = u, Re = h) : Uh(e);
    }
  }
  function Uh(e) {
    for (; Re !== null; ) {
      var t = Re;
      if ((t.flags & 8772) !== 0) {
        var o = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              cn || wa(5, t);
              break;
            case 1:
              var l = t.stateNode;
              if (t.flags & 4 && !cn) if (o === null) l.componentDidMount();
              else {
                var u = t.elementType === t.type ? o.memoizedProps : pr(t.type, o.memoizedProps);
                l.componentDidUpdate(u, o.memoizedState, l.__reactInternalSnapshotBeforeUpdate);
              }
              var h = t.updateQueue;
              h !== null && Hf(t, h, l);
              break;
            case 3:
              var v = t.updateQueue;
              if (v !== null) {
                if (o = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    o = t.child.stateNode;
                    break;
                  case 1:
                    o = t.child.stateNode;
                }
                Hf(t, v, o);
              }
              break;
            case 5:
              var M = t.stateNode;
              if (o === null && t.flags & 4) {
                o = M;
                var P = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    P.autoFocus && o.focus();
                    break;
                  case "img":
                    P.src && (o.src = P.src);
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
                var re = t.alternate;
                if (re !== null) {
                  var pe = re.memoizedState;
                  if (pe !== null) {
                    var xe = pe.dehydrated;
                    xe !== null && zn(xe);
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
      if (o = t.sibling, o !== null) {
        o.return = t.return, Re = o;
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
      var o = t.sibling;
      if (o !== null) {
        o.return = t.return, Re = o;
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
            var o = t.return;
            try {
              wa(4, t);
            } catch (P) {
              Mt(t, o, P);
            }
            break;
          case 1:
            var l = t.stateNode;
            if (typeof l.componentDidMount == "function") {
              var u = t.return;
              try {
                l.componentDidMount();
              } catch (P) {
                Mt(t, u, P);
              }
            }
            var h = t.return;
            try {
              Cu(t);
            } catch (P) {
              Mt(t, h, P);
            }
            break;
          case 5:
            var v = t.return;
            try {
              Cu(t);
            } catch (P) {
              Mt(t, v, P);
            }
        }
      } catch (P) {
        Mt(t, t.return, P);
      }
      if (t === e) {
        Re = null;
        break;
      }
      var M = t.sibling;
      if (M !== null) {
        M.return = t.return, Re = M;
        break;
      }
      Re = t.return;
    }
  }
  var ay = Math.ceil, ka = F.ReactCurrentDispatcher, Mu = F.ReactCurrentOwner, Xn = F.ReactCurrentBatchConfig, lt = 0, Yt = null, It = null, Jt = 0, On = 0, oi = js(0), qt = 0, rl = null, io = 0, ja = 0, Lu = 0, sl = null, Sn = null, Ru = 0, ii = 1 / 0, as = null, ba = !1, Au = null, Ts = null, Sa = !1, Ms = null, Ea = 0, ol = 0, _u = null, Ca = -1, Na = 0;
  function gn() {
    return (lt & 6) !== 0 ? ut() : Ca !== -1 ? Ca : Ca = ut();
  }
  function Ls(e) {
    return (e.mode & 1) === 0 ? 1 : (lt & 2) !== 0 && Jt !== 0 ? Jt & -Jt : W2.transition !== null ? (Na === 0 && (Na = Si()), Na) : (e = st, e !== 0 || (e = window.event, e = e === void 0 ? 16 : _o(e.type)), e);
  }
  function gr(e, t, o, l) {
    if (50 < ol) throw ol = 0, _u = null, Error(a(185));
    lr(e, o, l), ((lt & 2) === 0 || e !== Yt) && (e === Yt && ((lt & 2) === 0 && (ja |= o), qt === 4 && Rs(e, Jt)), En(e, l), o === 1 && lt === 0 && (t.mode & 1) === 0 && (ii = ut() + 500, ta && Ss()));
  }
  function En(e, t) {
    var o = e.callbackNode;
    bi(e, t);
    var l = ji(e, e === Yt ? Jt : 0);
    if (l === 0) o !== null && Et(o), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = l & -l, e.callbackPriority !== t) {
      if (o != null && Et(o), t === 1) e.tag === 0 ? $2(Wh.bind(null, e)) : Lf(Wh.bind(null, e)), F2(function() {
        (lt & 6) === 0 && Ss();
      }), o = null;
      else {
        switch (Vr(l)) {
          case 1:
            o = ir;
            break;
          case 4:
            o = So;
            break;
          case 16:
            o = qr;
            break;
          case 536870912:
            o = Rl;
            break;
          default:
            o = qr;
        }
        o = Jh(o, $h.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = o;
    }
  }
  function $h(e, t) {
    if (Ca = -1, Na = 0, (lt & 6) !== 0) throw Error(a(327));
    var o = e.callbackNode;
    if (li() && e.callbackNode !== o) return null;
    var l = ji(e, e === Yt ? Jt : 0);
    if (l === 0) return null;
    if ((l & 30) !== 0 || (l & e.expiredLanes) !== 0 || t) t = Ta(e, l);
    else {
      t = l;
      var u = lt;
      lt |= 2;
      var h = Zh();
      (Yt !== e || Jt !== t) && (as = null, ii = ut() + 500, ao(e, t));
      do
        try {
          dy();
          break;
        } catch (M) {
          Vh(e, M);
        }
      while (!0);
      Xc(), ka.current = h, lt = u, It !== null ? t = 0 : (Yt = null, Jt = 0, t = qt);
    }
    if (t !== 0) {
      if (t === 2 && (u = Wr(e), u !== 0 && (l = u, t = zu(e, u))), t === 1) throw o = rl, ao(e, 0), Rs(e, l), En(e, ut()), o;
      if (t === 6) Rs(e, l);
      else {
        if (u = e.current.alternate, (l & 30) === 0 && !cy(u) && (t = Ta(e, l), t === 2 && (h = Wr(e), h !== 0 && (l = h, t = zu(e, h))), t === 1)) throw o = rl, ao(e, 0), Rs(e, l), En(e, ut()), o;
        switch (e.finishedWork = u, e.finishedLanes = l, t) {
          case 0:
          case 1:
            throw Error(a(345));
          case 2:
            co(e, Sn, as);
            break;
          case 3:
            if (Rs(e, l), (l & 130023424) === l && (t = Ru + 500 - ut(), 10 < t)) {
              if (ji(e, 0) !== 0) break;
              if (u = e.suspendedLanes, (u & l) !== l) {
                gn(), e.pingedLanes |= e.suspendedLanes & u;
                break;
              }
              e.timeoutHandle = Fc(co.bind(null, e, Sn, as), t);
              break;
            }
            co(e, Sn, as);
            break;
          case 4:
            if (Rs(e, l), (l & 4194240) === l) break;
            for (t = e.eventTimes, u = -1; 0 < l; ) {
              var v = 31 - wn(l);
              h = 1 << v, v = t[v], v > u && (u = v), l &= ~h;
            }
            if (l = u, l = ut() - l, l = (120 > l ? 120 : 480 > l ? 480 : 1080 > l ? 1080 : 1920 > l ? 1920 : 3e3 > l ? 3e3 : 4320 > l ? 4320 : 1960 * ay(l / 1960)) - l, 10 < l) {
              e.timeoutHandle = Fc(co.bind(null, e, Sn, as), l);
              break;
            }
            co(e, Sn, as);
            break;
          case 5:
            co(e, Sn, as);
            break;
          default:
            throw Error(a(329));
        }
      }
    }
    return En(e, ut()), e.callbackNode === o ? $h.bind(null, e) : null;
  }
  function zu(e, t) {
    var o = sl;
    return e.current.memoizedState.isDehydrated && (ao(e, t).flags |= 256), e = Ta(e, t), e !== 2 && (t = Sn, Sn = o, t !== null && Bu(t)), e;
  }
  function Bu(e) {
    Sn === null ? Sn = e : Sn.push.apply(Sn, e);
  }
  function cy(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var o = t.updateQueue;
        if (o !== null && (o = o.stores, o !== null)) for (var l = 0; l < o.length; l++) {
          var u = o[l], h = u.getSnapshot;
          u = u.value;
          try {
            if (!xt(h(), u)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (o = t.child, t.subtreeFlags & 16384 && o !== null) o.return = t, t = o;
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
  function Rs(e, t) {
    for (t &= ~Lu, t &= ~ja, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var o = 31 - wn(t), l = 1 << o;
      e[o] = -1, t &= ~l;
    }
  }
  function Wh(e) {
    if ((lt & 6) !== 0) throw Error(a(327));
    li();
    var t = ji(e, 0);
    if ((t & 1) === 0) return En(e, ut()), null;
    var o = Ta(e, t);
    if (e.tag !== 0 && o === 2) {
      var l = Wr(e);
      l !== 0 && (t = l, o = zu(e, l));
    }
    if (o === 1) throw o = rl, ao(e, 0), Rs(e, t), En(e, ut()), o;
    if (o === 6) throw Error(a(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, co(e, Sn, as), En(e, ut()), null;
  }
  function Pu(e, t) {
    var o = lt;
    lt |= 1;
    try {
      return e(t);
    } finally {
      lt = o, lt === 0 && (ii = ut() + 500, ta && Ss());
    }
  }
  function lo(e) {
    Ms !== null && Ms.tag === 0 && (lt & 6) === 0 && li();
    var t = lt;
    lt |= 1;
    var o = Xn.transition, l = st;
    try {
      if (Xn.transition = null, st = 1, e) return e();
    } finally {
      st = l, Xn.transition = o, lt = t, (lt & 6) === 0 && Ss();
    }
  }
  function Du() {
    On = oi.current, bt(oi);
  }
  function ao(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var o = e.timeoutHandle;
    if (o !== -1 && (e.timeoutHandle = -1, I2(o)), It !== null) for (o = It.return; o !== null; ) {
      var l = o;
      switch (Vc(l), l.tag) {
        case 1:
          l = l.type.childContextTypes, l != null && Jl();
          break;
        case 3:
          ni(), bt(kn), bt(on), ou();
          break;
        case 5:
          ru(l);
          break;
        case 4:
          ni();
          break;
        case 13:
          bt(Nt);
          break;
        case 19:
          bt(Nt);
          break;
        case 10:
          Qc(l.type._context);
          break;
        case 22:
        case 23:
          Du();
      }
      o = o.return;
    }
    if (Yt = e, It = e = As(e.current, null), Jt = On = t, qt = 0, rl = null, Lu = ja = io = 0, Sn = sl = null, ro !== null) {
      for (t = 0; t < ro.length; t++) if (o = ro[t], l = o.interleaved, l !== null) {
        o.interleaved = null;
        var u = l.next, h = o.pending;
        if (h !== null) {
          var v = h.next;
          h.next = u, l.next = v;
        }
        o.pending = l;
      }
      ro = null;
    }
    return e;
  }
  function Vh(e, t) {
    do {
      var o = It;
      try {
        if (Xc(), da.current = ma, fa) {
          for (var l = Tt.memoizedState; l !== null; ) {
            var u = l.queue;
            u !== null && (u.pending = null), l = l.next;
          }
          fa = !1;
        }
        if (oo = 0, Zt = Ht = Tt = null, Xi = !1, Qi = 0, Mu.current = null, o === null || o.return === null) {
          qt = 1, rl = t, It = null;
          break;
        }
        e: {
          var h = e, v = o.return, M = o, P = t;
          if (t = Jt, M.flags |= 32768, P !== null && typeof P == "object" && typeof P.then == "function") {
            var re = P, pe = M, xe = pe.tag;
            if ((pe.mode & 1) === 0 && (xe === 0 || xe === 11 || xe === 15)) {
              var he = pe.alternate;
              he ? (pe.updateQueue = he.updateQueue, pe.memoizedState = he.memoizedState, pe.lanes = he.lanes) : (pe.updateQueue = null, pe.memoizedState = null);
            }
            var Le = gh(v);
            if (Le !== null) {
              Le.flags &= -257, xh(Le, v, M, h, t), Le.mode & 1 && yh(h, re, t), t = Le, P = re;
              var Be = t.updateQueue;
              if (Be === null) {
                var Pe = /* @__PURE__ */ new Set();
                Pe.add(P), t.updateQueue = Pe;
              } else Be.add(P);
              break e;
            } else {
              if ((t & 1) === 0) {
                yh(h, re, t), Ou();
                break e;
              }
              P = Error(a(426));
            }
          } else if (St && M.mode & 1) {
            var Bt = gh(v);
            if (Bt !== null) {
              (Bt.flags & 65536) === 0 && (Bt.flags |= 256), xh(Bt, v, M, h, t), Gc(ri(P, M));
              break e;
            }
          }
          h = P = ri(P, M), qt !== 4 && (qt = 2), sl === null ? sl = [h] : sl.push(h), h = v;
          do {
            switch (h.tag) {
              case 3:
                h.flags |= 65536, t &= -t, h.lanes |= t;
                var Q = ph(h, P, t);
                Uf(h, Q);
                break e;
              case 1:
                M = P;
                var U = h.type, te = h.stateNode;
                if ((h.flags & 128) === 0 && (typeof U.getDerivedStateFromError == "function" || te !== null && typeof te.componentDidCatch == "function" && (Ts === null || !Ts.has(te)))) {
                  h.flags |= 65536, t &= -t, h.lanes |= t;
                  var je = mh(h, M, t);
                  Uf(h, je);
                  break e;
                }
            }
            h = h.return;
          } while (h !== null);
        }
        Gh(o);
      } catch (De) {
        t = De, It === o && o !== null && (It = o = o.return);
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
    (qt === 0 || qt === 3 || qt === 2) && (qt = 4), Yt === null || (io & 268435455) === 0 && (ja & 268435455) === 0 || Rs(Yt, Jt);
  }
  function Ta(e, t) {
    var o = lt;
    lt |= 2;
    var l = Zh();
    (Yt !== e || Jt !== t) && (as = null, ao(e, t));
    do
      try {
        uy();
        break;
      } catch (u) {
        Vh(e, u);
      }
    while (!0);
    if (Xc(), lt = o, ka.current = l, It !== null) throw Error(a(261));
    return Yt = null, Jt = 0, qt;
  }
  function uy() {
    for (; It !== null; ) Yh(It);
  }
  function dy() {
    for (; It !== null && !sn(); ) Yh(It);
  }
  function Yh(e) {
    var t = Qh(e.alternate, e, On);
    e.memoizedProps = e.pendingProps, t === null ? Gh(e) : It = t, Mu.current = null;
  }
  function Gh(e) {
    var t = e;
    do {
      var o = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (o = ry(o, t, On), o !== null) {
          It = o;
          return;
        }
      } else {
        if (o = sy(o, t), o !== null) {
          o.flags &= 32767, It = o;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          qt = 6, It = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        It = t;
        return;
      }
      It = t = e;
    } while (t !== null);
    qt === 0 && (qt = 5);
  }
  function co(e, t, o) {
    var l = st, u = Xn.transition;
    try {
      Xn.transition = null, st = 1, fy(e, t, o, l);
    } finally {
      Xn.transition = u, st = l;
    }
    return null;
  }
  function fy(e, t, o, l) {
    do
      li();
    while (Ms !== null);
    if ((lt & 6) !== 0) throw Error(a(327));
    o = e.finishedWork;
    var u = e.finishedLanes;
    if (o === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, o === e.current) throw Error(a(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var h = o.lanes | o.childLanes;
    if (ar(e, h), e === Yt && (It = Yt = null, Jt = 0), (o.subtreeFlags & 2064) === 0 && (o.flags & 2064) === 0 || Sa || (Sa = !0, Jh(qr, function() {
      return li(), null;
    })), h = (o.flags & 15990) !== 0, (o.subtreeFlags & 15990) !== 0 || h) {
      h = Xn.transition, Xn.transition = null;
      var v = st;
      st = 1;
      var M = lt;
      lt |= 4, Mu.current = null, iy(e, o), Ih(o, e), A2(Oc), Ys = !!Dc, Oc = Dc = null, e.current = o, ly(o), pt(), lt = M, st = v, Xn.transition = h;
    } else e.current = o;
    if (Sa && (Sa = !1, Ms = e, Ea = u), h = e.pendingLanes, h === 0 && (Ts = null), ms(o.stateNode), En(e, ut()), t !== null) for (l = e.onRecoverableError, o = 0; o < t.length; o++) u = t[o], l(u.value, { componentStack: u.stack, digest: u.digest });
    if (ba) throw ba = !1, e = Au, Au = null, e;
    return (Ea & 1) !== 0 && e.tag !== 0 && li(), h = e.pendingLanes, (h & 1) !== 0 ? e === _u ? ol++ : (ol = 0, _u = e) : ol = 0, Ss(), null;
  }
  function li() {
    if (Ms !== null) {
      var e = Vr(Ea), t = Xn.transition, o = st;
      try {
        if (Xn.transition = null, st = 16 > e ? 16 : e, Ms === null) var l = !1;
        else {
          if (e = Ms, Ms = null, Ea = 0, (lt & 6) !== 0) throw Error(a(331));
          var u = lt;
          for (lt |= 4, Re = e.current; Re !== null; ) {
            var h = Re, v = h.child;
            if ((Re.flags & 16) !== 0) {
              var M = h.deletions;
              if (M !== null) {
                for (var P = 0; P < M.length; P++) {
                  var re = M[P];
                  for (Re = re; Re !== null; ) {
                    var pe = Re;
                    switch (pe.tag) {
                      case 0:
                      case 11:
                      case 15:
                        nl(8, pe, h);
                    }
                    var xe = pe.child;
                    if (xe !== null) xe.return = pe, Re = xe;
                    else for (; Re !== null; ) {
                      pe = Re;
                      var he = pe.sibling, Le = pe.return;
                      if (zh(pe), pe === re) {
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
                var Be = h.alternate;
                if (Be !== null) {
                  var Pe = Be.child;
                  if (Pe !== null) {
                    Be.child = null;
                    do {
                      var Bt = Pe.sibling;
                      Pe.sibling = null, Pe = Bt;
                    } while (Pe !== null);
                  }
                }
                Re = h;
              }
            }
            if ((h.subtreeFlags & 2064) !== 0 && v !== null) v.return = h, Re = v;
            else e: for (; Re !== null; ) {
              if (h = Re, (h.flags & 2048) !== 0) switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  nl(9, h, h.return);
              }
              var Q = h.sibling;
              if (Q !== null) {
                Q.return = h.return, Re = Q;
                break e;
              }
              Re = h.return;
            }
          }
          var U = e.current;
          for (Re = U; Re !== null; ) {
            v = Re;
            var te = v.child;
            if ((v.subtreeFlags & 2064) !== 0 && te !== null) te.return = v, Re = te;
            else e: for (v = U; Re !== null; ) {
              if (M = Re, (M.flags & 2048) !== 0) try {
                switch (M.tag) {
                  case 0:
                  case 11:
                  case 15:
                    wa(9, M);
                }
              } catch (De) {
                Mt(M, M.return, De);
              }
              if (M === v) {
                Re = null;
                break e;
              }
              var je = M.sibling;
              if (je !== null) {
                je.return = M.return, Re = je;
                break e;
              }
              Re = M.return;
            }
          }
          if (lt = u, Ss(), $n && typeof $n.onPostCommitFiberRoot == "function") try {
            $n.onPostCommitFiberRoot(ps, e);
          } catch {
          }
          l = !0;
        }
        return l;
      } finally {
        st = o, Xn.transition = t;
      }
    }
    return !1;
  }
  function Kh(e, t, o) {
    t = ri(o, t), t = ph(e, t, 1), e = Cs(e, t, 1), t = gn(), e !== null && (lr(e, 1, t), En(e, t));
  }
  function Mt(e, t, o) {
    if (e.tag === 3) Kh(e, e, o);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Kh(t, e, o);
        break;
      } else if (t.tag === 1) {
        var l = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Ts === null || !Ts.has(l))) {
          e = ri(o, e), e = mh(t, e, 1), t = Cs(t, e, 1), e = gn(), t !== null && (lr(t, 1, e), En(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function hy(e, t, o) {
    var l = e.pingCache;
    l !== null && l.delete(t), t = gn(), e.pingedLanes |= e.suspendedLanes & o, Yt === e && (Jt & o) === o && (qt === 4 || qt === 3 && (Jt & 130023424) === Jt && 500 > ut() - Ru ? ao(e, 0) : Lu |= o), En(e, t);
  }
  function Xh(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Eo, Eo <<= 1, (Eo & 130023424) === 0 && (Eo = 4194304)));
    var o = gn();
    e = os(e, t), e !== null && (lr(e, t, o), En(e, o));
  }
  function py(e) {
    var t = e.memoizedState, o = 0;
    t !== null && (o = t.retryLane), Xh(e, o);
  }
  function my(e, t) {
    var o = 0;
    switch (e.tag) {
      case 13:
        var l = e.stateNode, u = e.memoizedState;
        u !== null && (o = u.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      default:
        throw Error(a(314));
    }
    l !== null && l.delete(t), Xh(e, o);
  }
  var Qh;
  Qh = function(e, t, o) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || kn.current) bn = !0;
    else {
      if ((e.lanes & o) === 0 && (t.flags & 128) === 0) return bn = !1, ny(e, t, o);
      bn = (e.flags & 131072) !== 0;
    }
    else bn = !1, St && (t.flags & 1048576) !== 0 && Rf(t, ra, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var l = t.type;
        xa(e, t), e = t.pendingProps;
        var u = Go(t, on.current);
        ti(t, o), u = au(null, t, l, e, u, o);
        var h = cu();
        return t.flags |= 1, typeof u == "object" && u !== null && typeof u.render == "function" && u.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, jn(l) ? (h = !0, ea(t)) : h = !1, t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, tu(t), u.updater = ya, t.stateNode = u, u._reactInternals = t, mu(t, l, e, o), t = vu(null, t, l, !0, h, o)) : (t.tag = 0, St && h && Wc(t), yn(null, t, u, o), t = t.child), t;
      case 16:
        l = t.elementType;
        e: {
          switch (xa(e, t), e = t.pendingProps, u = l._init, l = u(l._payload), t.type = l, u = t.tag = gy(l), e = pr(l, e), u) {
            case 0:
              t = xu(null, t, l, e, o);
              break e;
            case 1:
              t = Sh(null, t, l, e, o);
              break e;
            case 11:
              t = vh(null, t, l, e, o);
              break e;
            case 14:
              t = wh(null, t, l, pr(l.type, e), o);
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
        return l = t.type, u = t.pendingProps, u = t.elementType === l ? u : pr(l, u), xu(e, t, l, u, o);
      case 1:
        return l = t.type, u = t.pendingProps, u = t.elementType === l ? u : pr(l, u), Sh(e, t, l, u, o);
      case 3:
        e: {
          if (Eh(t), e === null) throw Error(a(387));
          l = t.pendingProps, h = t.memoizedState, u = h.element, Ff(e, t), ca(t, l, null, o);
          var v = t.memoizedState;
          if (l = v.element, h.isDehydrated) if (h = { element: l, isDehydrated: !1, cache: v.cache, pendingSuspenseBoundaries: v.pendingSuspenseBoundaries, transitions: v.transitions }, t.updateQueue.baseState = h, t.memoizedState = h, t.flags & 256) {
            u = ri(Error(a(423)), t), t = Ch(e, t, l, o, u);
            break e;
          } else if (l !== u) {
            u = ri(Error(a(424)), t), t = Ch(e, t, l, o, u);
            break e;
          } else for (Dn = ks(t.stateNode.containerInfo.firstChild), Pn = t, St = !0, hr = null, o = Of(t, null, l, o), t.child = o; o; ) o.flags = o.flags & -3 | 4096, o = o.sibling;
          else {
            if (Qo(), l === u) {
              t = ls(e, t, o);
              break e;
            }
            yn(e, t, l, o);
          }
          t = t.child;
        }
        return t;
      case 5:
        return qf(t), e === null && Yc(t), l = t.type, u = t.pendingProps, h = e !== null ? e.memoizedProps : null, v = u.children, Ic(l, u) ? v = null : h !== null && Ic(l, h) && (t.flags |= 32), bh(e, t), yn(e, t, v, o), t.child;
      case 6:
        return e === null && Yc(t), null;
      case 13:
        return Nh(e, t, o);
      case 4:
        return nu(t, t.stateNode.containerInfo), l = t.pendingProps, e === null ? t.child = Jo(t, null, l, o) : yn(e, t, l, o), t.child;
      case 11:
        return l = t.type, u = t.pendingProps, u = t.elementType === l ? u : pr(l, u), vh(e, t, l, u, o);
      case 7:
        return yn(e, t, t.pendingProps, o), t.child;
      case 8:
        return yn(e, t, t.pendingProps.children, o), t.child;
      case 12:
        return yn(e, t, t.pendingProps.children, o), t.child;
      case 10:
        e: {
          if (l = t.type._context, u = t.pendingProps, h = t.memoizedProps, v = u.value, vt(ia, l._currentValue), l._currentValue = v, h !== null) if (xt(h.value, v)) {
            if (h.children === u.children && !kn.current) {
              t = ls(e, t, o);
              break e;
            }
          } else for (h = t.child, h !== null && (h.return = t); h !== null; ) {
            var M = h.dependencies;
            if (M !== null) {
              v = h.child;
              for (var P = M.firstContext; P !== null; ) {
                if (P.context === l) {
                  if (h.tag === 1) {
                    P = is(-1, o & -o), P.tag = 2;
                    var re = h.updateQueue;
                    if (re !== null) {
                      re = re.shared;
                      var pe = re.pending;
                      pe === null ? P.next = P : (P.next = pe.next, pe.next = P), re.pending = P;
                    }
                  }
                  h.lanes |= o, P = h.alternate, P !== null && (P.lanes |= o), Jc(
                    h.return,
                    o,
                    t
                  ), M.lanes |= o;
                  break;
                }
                P = P.next;
              }
            } else if (h.tag === 10) v = h.type === t.type ? null : h.child;
            else if (h.tag === 18) {
              if (v = h.return, v === null) throw Error(a(341));
              v.lanes |= o, M = v.alternate, M !== null && (M.lanes |= o), Jc(v, o, t), v = h.sibling;
            } else v = h.child;
            if (v !== null) v.return = h;
            else for (v = h; v !== null; ) {
              if (v === t) {
                v = null;
                break;
              }
              if (h = v.sibling, h !== null) {
                h.return = v.return, v = h;
                break;
              }
              v = v.return;
            }
            h = v;
          }
          yn(e, t, u.children, o), t = t.child;
        }
        return t;
      case 9:
        return u = t.type, l = t.pendingProps.children, ti(t, o), u = Gn(u), l = l(u), t.flags |= 1, yn(e, t, l, o), t.child;
      case 14:
        return l = t.type, u = pr(l, t.pendingProps), u = pr(l.type, u), wh(e, t, l, u, o);
      case 15:
        return kh(e, t, t.type, t.pendingProps, o);
      case 17:
        return l = t.type, u = t.pendingProps, u = t.elementType === l ? u : pr(l, u), xa(e, t), t.tag = 1, jn(l) ? (e = !0, ea(t)) : e = !1, ti(t, o), fh(t, l, u), mu(t, l, u, o), vu(null, t, l, !0, e, o);
      case 19:
        return Mh(e, t, o);
      case 22:
        return jh(e, t, o);
    }
    throw Error(a(156, t.tag));
  };
  function Jh(e, t) {
    return mn(e, t);
  }
  function yy(e, t, o, l) {
    this.tag = e, this.key = o, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Qn(e, t, o, l) {
    return new yy(e, t, o, l);
  }
  function Iu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function gy(e) {
    if (typeof e == "function") return Iu(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Z) return 11;
      if (e === I) return 14;
    }
    return 2;
  }
  function As(e, t) {
    var o = e.alternate;
    return o === null ? (o = Qn(e.tag, t, e.key, e.mode), o.elementType = e.elementType, o.type = e.type, o.stateNode = e.stateNode, o.alternate = e, e.alternate = o) : (o.pendingProps = t, o.type = e.type, o.flags = 0, o.subtreeFlags = 0, o.deletions = null), o.flags = e.flags & 14680064, o.childLanes = e.childLanes, o.lanes = e.lanes, o.child = e.child, o.memoizedProps = e.memoizedProps, o.memoizedState = e.memoizedState, o.updateQueue = e.updateQueue, t = e.dependencies, o.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, o.sibling = e.sibling, o.index = e.index, o.ref = e.ref, o;
  }
  function Ma(e, t, o, l, u, h) {
    var v = 2;
    if (l = e, typeof e == "function") Iu(e) && (v = 1);
    else if (typeof e == "string") v = 5;
    else e: switch (e) {
      case ie:
        return uo(o.children, u, h, t);
      case q:
        v = 8, u |= 8;
        break;
      case ee:
        return e = Qn(12, o, t, u | 2), e.elementType = ee, e.lanes = h, e;
      case de:
        return e = Qn(13, o, t, u), e.elementType = de, e.lanes = h, e;
      case ce:
        return e = Qn(19, o, t, u), e.elementType = ce, e.lanes = h, e;
      case W:
        return La(o, u, h, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case z:
            v = 10;
            break e;
          case Y:
            v = 9;
            break e;
          case Z:
            v = 11;
            break e;
          case I:
            v = 14;
            break e;
          case R:
            v = 16, l = null;
            break e;
        }
        throw Error(a(130, e == null ? e : typeof e, ""));
    }
    return t = Qn(v, o, t, u), t.elementType = e, t.type = l, t.lanes = h, t;
  }
  function uo(e, t, o, l) {
    return e = Qn(7, e, l, t), e.lanes = o, e;
  }
  function La(e, t, o, l) {
    return e = Qn(22, e, l, t), e.elementType = W, e.lanes = o, e.stateNode = { isHidden: !1 }, e;
  }
  function Fu(e, t, o) {
    return e = Qn(6, e, null, t), e.lanes = o, e;
  }
  function Uu(e, t, o) {
    return t = Qn(4, e.children !== null ? e.children : [], e.key, t), t.lanes = o, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function xy(e, t, o, l, u) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Er(0), this.expirationTimes = Er(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Er(0), this.identifierPrefix = l, this.onRecoverableError = u, this.mutableSourceEagerHydrationData = null;
  }
  function Hu(e, t, o, l, u, h, v, M, P) {
    return e = new xy(e, t, o, M, P), t === 1 ? (t = 1, h === !0 && (t |= 8)) : t = 0, h = Qn(3, null, null, t), e.current = h, h.stateNode = e, h.memoizedState = { element: l, isDehydrated: o, cache: null, transitions: null, pendingSuspenseBoundaries: null }, tu(h), e;
  }
  function vy(e, t, o) {
    var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: G, key: l == null ? null : "" + l, children: e, containerInfo: t, implementation: o };
  }
  function e1(e) {
    if (!e) return bs;
    e = e._reactInternals;
    e: {
      if (vn(e) !== e || e.tag !== 1) throw Error(a(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (jn(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(a(171));
    }
    if (e.tag === 1) {
      var o = e.type;
      if (jn(o)) return Tf(e, o, t);
    }
    return t;
  }
  function t1(e, t, o, l, u, h, v, M, P) {
    return e = Hu(o, l, !0, e, u, h, v, M, P), e.context = e1(null), o = e.current, l = gn(), u = Ls(o), h = is(l, u), h.callback = t ?? null, Cs(o, h, u), e.current.lanes = u, lr(e, u, l), En(e, l), e;
  }
  function Ra(e, t, o, l) {
    var u = t.current, h = gn(), v = Ls(u);
    return o = e1(o), t.context === null ? t.context = o : t.pendingContext = o, t = is(h, v), t.payload = { element: e }, l = l === void 0 ? null : l, l !== null && (t.callback = l), e = Cs(u, t, v), e !== null && (gr(e, u, v, h), aa(e, u, v)), v;
  }
  function Aa(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function n1(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var o = e.retryLane;
      e.retryLane = o !== 0 && o < t ? o : t;
    }
  }
  function qu(e, t) {
    n1(e, t), (e = e.alternate) && n1(e, t);
  }
  function wy() {
    return null;
  }
  var r1 = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function $u(e) {
    this._internalRoot = e;
  }
  _a.prototype.render = $u.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(a(409));
    Ra(e, t, null, null);
  }, _a.prototype.unmount = $u.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      lo(function() {
        Ra(null, e, null, null);
      }), t[ts] = null;
    }
  };
  function _a(e) {
    this._internalRoot = e;
  }
  _a.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = To();
      e = { blockedOn: null, target: e, priority: t };
      for (var o = 0; o < Xt.length && t !== 0 && t < Xt[o].priority; o++) ;
      Xt.splice(o, 0, e), o === 0 && Lo(e);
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
  function ky(e, t, o, l, u) {
    if (u) {
      if (typeof l == "function") {
        var h = l;
        l = function() {
          var re = Aa(v);
          h.call(re);
        };
      }
      var v = t1(t, l, e, 0, null, !1, !1, "", s1);
      return e._reactRootContainer = v, e[ts] = v.current, qi(e.nodeType === 8 ? e.parentNode : e), lo(), v;
    }
    for (; u = e.lastChild; ) e.removeChild(u);
    if (typeof l == "function") {
      var M = l;
      l = function() {
        var re = Aa(P);
        M.call(re);
      };
    }
    var P = Hu(e, 0, !1, null, null, !1, !1, "", s1);
    return e._reactRootContainer = P, e[ts] = P.current, qi(e.nodeType === 8 ? e.parentNode : e), lo(function() {
      Ra(t, P, o, l);
    }), P;
  }
  function Ba(e, t, o, l, u) {
    var h = o._reactRootContainer;
    if (h) {
      var v = h;
      if (typeof u == "function") {
        var M = u;
        u = function() {
          var P = Aa(v);
          M.call(P);
        };
      }
      Ra(t, v, e, u);
    } else v = ky(o, t, e, u, l);
    return Aa(v);
  }
  ys = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var o = $r(t.pendingLanes);
          o !== 0 && (Co(t, o | 1), En(t, ut()), (lt & 6) === 0 && (ii = ut() + 500, Ss()));
        }
        break;
      case 13:
        lo(function() {
          var l = os(e, 1);
          if (l !== null) {
            var u = gn();
            gr(l, e, 1, u);
          }
        }), qu(e, 1);
    }
  }, No = function(e) {
    if (e.tag === 13) {
      var t = os(e, 134217728);
      if (t !== null) {
        var o = gn();
        gr(t, e, 134217728, o);
      }
      qu(e, 134217728);
    }
  }, Ei = function(e) {
    if (e.tag === 13) {
      var t = Ls(e), o = os(e, t);
      if (o !== null) {
        var l = gn();
        gr(o, e, t, l);
      }
      qu(e, t);
    }
  }, To = function() {
    return st;
  }, zl = function(e, t) {
    var o = st;
    try {
      return st = e, t();
    } finally {
      st = o;
    }
  }, Rn = function(e, t, o) {
    switch (t) {
      case "input":
        if (Ce(e, o), t = o.name, o.type === "radio" && t != null) {
          for (o = e; o.parentNode; ) o = o.parentNode;
          for (o = o.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < o.length; t++) {
            var l = o[t];
            if (l !== e && l.form === e.form) {
              var u = Ql(l);
              if (!u) throw Error(a(90));
              _e(l), Ce(l, u);
            }
          }
        }
        break;
      case "textarea":
        Je(e, o);
        break;
      case "select":
        t = o.value, t != null && Qe(e, !!o.multiple, t, !1);
    }
  }, Ut = Pu, qs = lo;
  var jy = { usingClientEntryPoint: !1, Events: [Vi, Zo, Ql, Ur, rn, Pu] }, il = { findFiberByHostInstance: Js, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, by = { bundleType: il.bundleType, version: il.version, rendererPackageName: il.rendererPackageName, rendererConfig: il.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: F.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = wt(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: il.findFiberByHostInstance || wy, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Pa = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Pa.isDisabled && Pa.supportsFiber) try {
      ps = Pa.inject(by), $n = Pa;
    } catch {
    }
  }
  return Cn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = jy, Cn.createPortal = function(e, t) {
    var o = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Wu(t)) throw Error(a(200));
    return vy(e, t, null, o);
  }, Cn.createRoot = function(e, t) {
    if (!Wu(e)) throw Error(a(299));
    var o = !1, l = "", u = r1;
    return t != null && (t.unstable_strictMode === !0 && (o = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onRecoverableError !== void 0 && (u = t.onRecoverableError)), t = Hu(e, 1, !1, null, null, o, !1, l, u), e[ts] = t.current, qi(e.nodeType === 8 ? e.parentNode : e), new $u(t);
  }, Cn.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
    return e = wt(t), e = e === null ? null : e.stateNode, e;
  }, Cn.flushSync = function(e) {
    return lo(e);
  }, Cn.hydrate = function(e, t, o) {
    if (!za(t)) throw Error(a(200));
    return Ba(null, e, t, !0, o);
  }, Cn.hydrateRoot = function(e, t, o) {
    if (!Wu(e)) throw Error(a(405));
    var l = o != null && o.hydratedSources || null, u = !1, h = "", v = r1;
    if (o != null && (o.unstable_strictMode === !0 && (u = !0), o.identifierPrefix !== void 0 && (h = o.identifierPrefix), o.onRecoverableError !== void 0 && (v = o.onRecoverableError)), t = t1(t, null, e, 1, o ?? null, u, !1, h, v), e[ts] = t.current, qi(e), l) for (e = 0; e < l.length; e++) o = l[e], u = o._getVersion, u = u(o._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [o, u] : t.mutableSourceEagerHydrationData.push(
      o,
      u
    );
    return new _a(t);
  }, Cn.render = function(e, t, o) {
    if (!za(t)) throw Error(a(200));
    return Ba(null, e, t, !1, o);
  }, Cn.unmountComponentAtNode = function(e) {
    if (!za(e)) throw Error(a(40));
    return e._reactRootContainer ? (lo(function() {
      Ba(null, null, e, !1, function() {
        e._reactRootContainer = null, e[ts] = null;
      });
    }), !0) : !1;
  }, Cn.unstable_batchedUpdates = Pu, Cn.unstable_renderSubtreeIntoContainer = function(e, t, o, l) {
    if (!za(o)) throw Error(a(200));
    if (e == null || e._reactInternals === void 0) throw Error(a(38));
    return Ba(e, t, o, !1, l);
  }, Cn.version = "18.3.1-next-f1338f8080-20240426", Cn;
}
var v1;
function gm() {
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
var El = gm(), Oa = {}, w1;
function wg() {
  if (w1) return Oa;
  w1 = 1;
  var r = gm();
  return Oa.createRoot = r.createRoot, Oa.hydrateRoot = r.hydrateRoot, Oa;
}
var Cl = wg(), td = { exports: {} }, nd, k1;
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
    function s(p, m, y, x, g, w) {
      if (w !== r) {
        var k = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw k.name = "Invariant Violation", k;
      }
    }
    s.isRequired = s;
    function c() {
      return s;
    }
    var f = {
      array: s,
      bigint: s,
      bool: s,
      func: s,
      number: s,
      object: s,
      string: s,
      symbol: s,
      any: s,
      arrayOf: c,
      element: s,
      elementType: s,
      instanceOf: c,
      node: s,
      objectOf: c,
      oneOf: c,
      oneOfType: c,
      shape: c,
      exact: c,
      checkPropTypes: a,
      resetWarningCache: i
    };
    return f.PropTypes = f, f;
  }, rd;
}
var b1;
function bg() {
  return b1 || (b1 = 1, td.exports = /* @__PURE__ */ jg()()), td.exports;
}
var Sg = /* @__PURE__ */ bg();
const Nn = /* @__PURE__ */ Ey(Sg);
function xm({
  rows: r,
  cols: i,
  columnWidth: a,
  spacing: s,
  duration: c,
  color: f,
  animationType: p,
  pulseEffect: m,
  mouseGlow: y,
  opacityMin: x,
  opacityMax: g,
  background: w,
  staggerScale: k = 1,
  children: b
}) {
  const S = A.useRef(null), E = A.useMemo(() => {
    const $ = (r - 1) / 2, K = (i - 1) / 2;
    return Array.from({ length: r * i }, (H, F) => {
      const _ = Math.floor(F / i), G = F % i;
      let ie;
      switch (p) {
        case "wave":
          ie = (_ + G) * 0.1;
          break;
        case "random":
          ie = Math.random() * c;
          break;
        default:
          ie = Math.hypot(_ - $, G - K) * 0.2;
      }
      return ie * k - c / 2;
    });
  }, [p, i, c, r, k]);
  A.useEffect(() => {
    const $ = S.current;
    if (!y || !$) return;
    const K = $.closest("[data-grid-surface]") ?? $, H = (_) => {
      if (!(_ instanceof PointerEvent) || _.pointerType !== "mouse") return;
      const G = $.getBoundingClientRect();
      $.style.setProperty("--mouse-x", `${_.clientX - G.left}px`), $.style.setProperty("--mouse-y", `${_.clientY - G.top}px`), $.dataset.pointer = "active";
    }, F = () => {
      delete $.dataset.pointer;
    };
    return K.addEventListener("pointermove", H), K.addEventListener("pointerleave", F), () => {
      K.removeEventListener("pointermove", H), K.removeEventListener("pointerleave", F), F();
    };
  }, [y]);
  const L = {
    background: w,
    "--cell-color": f,
    "--cell-duration": `${c}s`,
    "--opacity-min": x,
    "--opacity-max": g
  };
  return /* @__PURE__ */ n.jsxs("div", { ref: S, className: "data-grid-hero relative isolate h-full w-full overflow-hidden", style: L, children: [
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
          gap: s
        },
        children: E.map(($, K) => /* @__PURE__ */ n.jsx(
          "div",
          {
            className: "data-grid-cell",
            style: { "--cell-delay": `${$.toFixed(3)}s` }
          },
          K
        ))
      }
    ),
    y && /* @__PURE__ */ n.jsx("div", { "aria-hidden": "true", className: "data-grid-glow pointer-events-none absolute inset-0" }),
    b && /* @__PURE__ */ n.jsx("div", { className: "data-grid-content relative", children: b })
  ] });
}
xm.propTypes = {
  rows: Nn.number.isRequired,
  cols: Nn.number.isRequired,
  columnWidth: Nn.string,
  spacing: Nn.number.isRequired,
  duration: Nn.number.isRequired,
  color: Nn.string.isRequired,
  animationType: Nn.oneOf(["pulse", "wave", "random"]).isRequired,
  pulseEffect: Nn.bool.isRequired,
  mouseGlow: Nn.bool.isRequired,
  opacityMin: Nn.number.isRequired,
  opacityMax: Nn.number.isRequired,
  background: Nn.string.isRequired,
  staggerScale: Nn.number,
  children: Nn.node
};
function Eg({
  videoId: r,
  language: i,
  comments: a,
  avatar: s,
  translate: c,
  draft: f,
  write: p,
  submit: m,
  like: y
}) {
  const x = i === "ru", [g, w] = A.useState(/* @__PURE__ */ new Set()), [k, b] = A.useState(!1), S = A.useRef(null), E = A.useRef(null), L = a.find((_) => _.id === f.parent), $ = /* @__PURE__ */ new Map();
  for (const _ of a) {
    if (!_.parent || _.parent === r) continue;
    const G = $.get(_.parent) ?? [];
    G.push(_), $.set(_.parent, G);
  }
  function K(_) {
    if (!x) return "View " + _ + (_ === 1 ? " reply" : " replies");
    const G = {
      one: "ответ",
      few: "ответа",
      many: "ответов",
      other: "ответов",
      zero: "ответов",
      two: "ответа"
    };
    return "Просмотреть " + _ + " " + G[new Intl.PluralRules("ru").select(_)];
  }
  function H(_, G) {
    w((ie) => {
      const q = new Set(ie);
      return G ? q.add(_) : q.delete(_), q;
    });
  }
  function F(_, G) {
    const ie = _.publishAt ? new Date(_.publishAt) : null;
    return /* @__PURE__ */ n.jsxs("article", { children: [
      s,
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx("b", { children: _.author }),
        /* @__PURE__ */ n.jsx("div", { className: "es-comment-text", children: c(_.text) }),
        /* @__PURE__ */ n.jsxs("div", { className: "es-comment-actions", children: [
          ie && /* @__PURE__ */ n.jsxs(
            "time",
            {
              dateTime: ie.toISOString(),
              title: ie.toLocaleString(i),
              children: [
                ie.getMonth() + 1,
                "-",
                ie.getDate()
              ]
            }
          ),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              onClick: () => {
                p({ ...f, parent: G }), E.current?.focus();
              },
              children: x ? "Ответить" : "Reply"
            }
          ),
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              "aria-label": x ? "Нравится" : "Like comment",
              "aria-pressed": _.liked,
              onClick: () => y(_.id),
              children: [
                /* @__PURE__ */ n.jsx(In, { size: 16, fill: _.liked ? "currentColor" : "none" }),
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
          ref: S,
          onScroll: (_) => b(_.currentTarget.scrollTop > 80),
          children: [
            !a.length && /* @__PURE__ */ n.jsx("p", { children: x ? "Пока нет комментариев" : "No comments yet" }),
            a.filter((_) => _.parent === r || !_.parent).map((_) => {
              const G = $.get(_.id) ?? [], ie = g.has(_.id);
              return /* @__PURE__ */ n.jsxs("div", { "data-comment": _.id, children: [
                F(_, _.id),
                G.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "es-responses", children: [
                  ie && G.map((q) => F(q, _.id)),
                  /* @__PURE__ */ n.jsxs(
                    "button",
                    {
                      "aria-expanded": ie,
                      onClick: () => H(_.id, !ie),
                      children: [
                        ie ? x ? "Скрыть" : "Hide" : K(G.length),
                        ie ? /* @__PURE__ */ n.jsx(Xp, { size: 14 }) : /* @__PURE__ */ n.jsx(Yp, { size: 14 })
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
          onClick: () => S.current?.scrollTo({
            top: 0,
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
          }),
          children: [
            x ? "Вернуться наверх" : "Back to top",
            /* @__PURE__ */ n.jsx(Yy, { size: 15 })
          ]
        }
      )
    ] }),
    L && /* @__PURE__ */ n.jsxs("div", { className: "es-reply-target ed-row", children: [
      /* @__PURE__ */ n.jsxs("small", { children: [
        x ? "Ответ для" : "Replying to",
        " @",
        L.author,
        " · ",
        L.text
      ] }),
      /* @__PURE__ */ n.jsx(
        "button",
        {
          "aria-label": x ? "Отменить ответ" : "Cancel reply",
          onClick: () => p({ text: f.text }),
          children: /* @__PURE__ */ n.jsx(Rt, { size: 16 })
        }
      )
    ] }),
    /* @__PURE__ */ n.jsxs(
      "form",
      {
        className: "ed-row",
        onSubmit: (_) => {
          _.preventDefault();
          const G = f.text.trim();
          G && (m(G, L?.id), L && H(L.id, !0), p({ text: "" }), requestAnimationFrame(() => {
            const ie = S.current;
            ie && (L ? ie.querySelector(
              '[data-comment="' + CSS.escape(L.id) + '"] .es-responses article:last-of-type'
            )?.scrollIntoView({ block: "nearest" }) : ie.scrollTop = ie.scrollHeight);
          }));
        },
        children: [
          s,
          /* @__PURE__ */ n.jsx(
            "input",
            {
              name: "comment",
              ref: E,
              "aria-label": "Comment",
              autoComplete: "off",
              placeholder: L ? x ? "Ваш ответ" : "Your reply" : x ? "Добавить комментарий" : "Add a comment",
              value: f.text,
              onChange: (_) => p({ ...f, text: _.target.value }),
              maxLength: 1e3
            }
          ),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              className: "ed-primary",
              "aria-label": "Post",
              disabled: !f.text.trim(),
              children: /* @__PURE__ */ n.jsx(Hy, { size: 18 })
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
  const a = A.useRef(null), [s, c] = A.useState(!1), [f, p] = A.useState(!1);
  return A.useLayoutEffect(() => {
    const m = a.current, y = new ResizeObserver(() => {
      const x = m.getBoundingClientRect().height > 2 * parseFloat(getComputedStyle(m).lineHeight) + 1;
      c(x), x || p(!1);
    });
    return y.observe(m), () => y.disconnect();
  }, []), /* @__PURE__ */ n.jsxs("span", { className: "es-caption", "data-open": f, children: [
    /* @__PURE__ */ n.jsx("span", { className: "es-measure", "aria-hidden": "true", ref: a, children: r }),
    /* @__PURE__ */ n.jsx("span", { className: "es-copy", children: r }),
    s && /* @__PURE__ */ n.jsx(
      "button",
      {
        type: "button",
        "aria-expanded": f,
        onClick: () => p(!f),
        children: f ? i ? "Свернуть" : "Show less" : i ? "Ещё" : "More"
      }
    )
  ] });
}
function Mg({
  text: r,
  description: i,
  language: a,
  source: s,
  result: c,
  set: f
}) {
  const [p, m] = A.useState(!1), [y, x] = A.useState(!1), g = a === "ru", w = i === void 0 ? /* @__PURE__ */ n.jsx("span", { lang: c ? a : s, children: c || r }) : /* @__PURE__ */ n.jsx(
    Tg,
    {
      content: [c || r, i].filter(Boolean).join(" "),
      ru: g
    }
  );
  if (!new RegExp("\\p{L}", "u").test(r) || s === a) return w;
  async function k() {
    if (c) {
      f("");
      return;
    }
    const b = Ng[r]?.[a];
    if (b) {
      f(b);
      return;
    }
    const { Translator: S, LanguageDetector: E } = window;
    m(!0);
    try {
      let L = s;
      if (!s && E) {
        const K = await E.create();
        try {
          L = (await K.detect(r))[0]?.detectedLanguage;
        } finally {
          K.destroy();
        }
      }
      if (L === a) {
        f(r);
        return;
      }
      if (!S || !L) throw Error();
      const $ = await S.create({
        sourceLanguage: L,
        targetLanguage: a
      });
      try {
        f(await $.translate(r));
      } finally {
        $.destroy();
      }
    } catch {
      x(!0);
    } finally {
      m(!1);
    }
  }
  return /* @__PURE__ */ n.jsxs("span", { className: "es-translation", children: [
    w,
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
          g ? "Открыть в Google Переводчике" : "Google Translate",
          " ↗"
        ]
      }
    ) : /* @__PURE__ */ n.jsx("button", { disabled: p, onClick: k, children: p ? "…" : c ? g ? "Оригинал" : "Original" : g ? "Перевести" : "Translate" })
  ] });
}
const Is = 280, S1 = typeof Intl.Segmenter == "function" ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
function vm(r) {
  return S1 ? Array.from(S1.segment(r)).length : Array.from(r).length;
}
function wm(r) {
  return r ? "image/gif" : "image/jpeg,image/png,image/webp,image/avif";
}
function km(r, i) {
  return i.split(",").includes(r.type) && r.size <= 15 * 1024 * 1024;
}
const Lg = ["Everyone", "Followers"];
function Rg({
  tokens: r,
  value: i,
  choose: a,
  expanded: s,
  toggle: c
}) {
  const f = A.useRef(null), p = A.useRef(null), m = A.useRef(null), [y, x] = A.useState(!1), [g, w] = A.useState(""), k = r.filter(
    (E) => (E.id + " " + E.name).toLowerCase().includes(g.trim().replace(/^\$/, "").toLowerCase())
  );
  function b() {
    c(!1), p.current?.focus({ preventScroll: !0 });
  }
  function S(E) {
    a(E), b();
  }
  return A.useLayoutEffect(() => {
    if (!s) {
      x(!1), w("");
      return;
    }
    const E = p.current, L = m.current;
    function $() {
      const H = E.getBoundingClientRect(), F = E.closest(".ed-center,dialog").getBoundingClientRect(), _ = Math.max(
        F.left + 8,
        Math.min(
          H.left + H.width / 2 - L.offsetWidth / 2,
          F.right - L.offsetWidth - 8
        )
      ), G = H.top - F.top - 14, ie = F.bottom - H.bottom - 14, q = ie < 290 && G > ie;
      L.style.left = _ - H.left + "px", L.style.maxHeight = Math.max(80, q ? G : ie) + "px", L.dataset.above = String(q);
    }
    function K(H) {
      f.current?.contains(H.target) || c(!1);
    }
    return $(), document.addEventListener("pointerdown", K), document.addEventListener("focusin", K), window.addEventListener("resize", $), document.addEventListener("scroll", $, !0), () => {
      document.removeEventListener("pointerdown", K), document.removeEventListener("focusin", K), window.removeEventListener("resize", $), document.removeEventListener("scroll", $, !0);
    };
  }, [s, c]), /* @__PURE__ */ n.jsxs(
    "div",
    {
      ref: f,
      className: "ed-audience",
      onKeyDown: (E) => {
        E.key === "Escape" && (E.stopPropagation(), b());
      },
      children: [
        /* @__PURE__ */ n.jsx(
          "button",
          {
            ref: p,
            title: "Who can see this post? · " + i,
            "aria-label": "Audience",
            "aria-haspopup": "dialog",
            "aria-expanded": s,
            "aria-pressed": s || i !== "Everyone",
            onClick: () => c(!s),
            children: /* @__PURE__ */ n.jsx(Dd, {})
          }
        ),
        s && /* @__PURE__ */ n.jsxs(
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
                      x(!1), w("");
                    },
                    children: [
                      /* @__PURE__ */ n.jsx(Rp, {}),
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
                    value: g,
                    onChange: (E) => w(E.target.value)
                  }
                ),
                k.map((E) => /* @__PURE__ */ n.jsxs("button", { onClick: () => S(`${E.id} holders`), children: [
                  /* @__PURE__ */ n.jsx("img", { alt: "", src: "network-marks/" + E.icon }),
                  /* @__PURE__ */ n.jsx("b", { children: E.id }),
                  " ",
                  /* @__PURE__ */ n.jsx("small", { children: E.name }),
                  i === E.id + " holders" && /* @__PURE__ */ n.jsx(gl, {})
                ] }, E.id)),
                !k.length && /* @__PURE__ */ n.jsx("small", { children: "No matching tokens" })
              ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                /* @__PURE__ */ n.jsx("b", { children: "Who can see this post?" }),
                Lg.map((E, L) => {
                  const $ = [gc, ko][L];
                  return /* @__PURE__ */ n.jsxs("button", { onClick: () => S(E), children: [
                    /* @__PURE__ */ n.jsx($, {}),
                    E,
                    E === i && /* @__PURE__ */ n.jsx(gl, {})
                  ] }, E);
                }),
                /* @__PURE__ */ n.jsxs("button", { onClick: () => x(!0), children: [
                  /* @__PURE__ */ n.jsx(o0, {}),
                  "Token holders",
                  /* @__PURE__ */ n.jsx(Zy, {})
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
  return new Promise((a, s) => {
    const c = indexedDB.open("eukleia.feed", 1);
    c.onupgradeneeded = () => c.result.createObjectStore("media"), c.onerror = () => s(c.error), c.onsuccess = () => {
      const f = c.result.transaction(
        "media",
        i ? "readwrite" : "readonly"
      );
      c.result.close();
      const p = f.objectStore("media"), m = i ? p.put(i, r) : p.get(r);
      f.oncomplete = () => a(i || m.result), f.onabort = () => s(f.error);
    };
  });
}
function Fd({ file: r }) {
  const [i, a] = A.useState("");
  return A.useEffect(() => {
    const s = URL.createObjectURL(r);
    return a(s), () => URL.revokeObjectURL(s);
  }, [r]), i ? /* @__PURE__ */ n.jsx("img", { className: "ed-photo", src: i, alt: r.name }) : null;
}
function sd({ media: r }) {
  const [i, a] = A.useState();
  return A.useEffect(() => {
    let s = !0;
    return Id(r).then((c) => {
      s && a(c ?? null);
    }).catch(() => {
      s && a(null);
    }), () => {
      s = !1;
    };
  }, [r]), i ? /* @__PURE__ */ n.jsx(Fd, { file: i }) : i === null ? /* @__PURE__ */ n.jsx("small", { children: "Attachment unavailable" }) : null;
}
const jm = [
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
], Ag = ["Image", "GIF", "Emoji", "Poll", "Schedule"], _g = [C0, null, g0, tg, $y];
function E1() {
  const [r, i] = A.useState(""), [a, s] = A.useState(null), [c, f] = A.useState(), [p, m] = A.useState([]), [y, x] = A.useState(""), [g, w] = A.useState("Everyone"), [k, b] = A.useState(!1), [S, E] = A.useState("");
  return {
    text: r,
    write: i,
    panel: a,
    open: s,
    file: c,
    select: f,
    choices: p,
    options: m,
    date: y,
    schedule: x,
    audience: g,
    choose: w,
    busy: k,
    wait: b,
    error: S,
    warn: E
  };
}
function C1({
  replying: r = !1,
  attachment: i,
  tokens: a,
  avatar: s,
  draft: c,
  publish: f
}) {
  const {
    text: p,
    write: m,
    panel: y,
    open: x,
    file: g,
    select: w,
    choices: k,
    options: b,
    date: S,
    schedule: E,
    audience: L,
    choose: $,
    busy: K,
    wait: H,
    error: F,
    warn: _
  } = c, [G, ie] = A.useState(!1), q = A.useRef(null), ee = A.useRef(null), z = k.map((I) => I.trim()), Y = vm(p), Z = Y > Is, de = !Z && (p.trim() || g || i);
  async function ce() {
    if (!de || K) return;
    const I = S ? new Date(S).getTime() : Date.now();
    if (S && !(I > Date.now())) {
      _("Choose a future time."), x("Schedule");
      return;
    }
    if (z.length && (z.includes("") || new Set(z).size !== z.length)) {
      _("Enter distinct poll options."), x("Poll");
      return;
    }
    const R = crypto.randomUUID();
    H(!0);
    try {
      g && await Id(R, g), f({
        id: R,
        text: p.trim(),
        audience: L,
        publishAt: I,
        media: g ? R : void 0,
        choices: z.length ? z : void 0
      }), m(""), w(void 0), b([]), E(""), $("Everyone"), x(null), _("");
    } catch {
      _("Could not save this post in your browser.");
    } finally {
      H(!1);
    }
  }
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: "ed-box ed-stack ed-compose",
      onKeyDown: (I) => {
        I.key === "Escape" && x(null);
      },
      children: [
        /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
          s,
          /* @__PURE__ */ n.jsx(
            "textarea",
            {
              ref: ee,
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
                Y,
                "/",
                Is
              ]
            }
          )
        ] }),
        i,
        Z && /* @__PURE__ */ n.jsxs("small", { role: "alert", children: [
          "Remove ",
          Y - Is,
          " more",
          " ",
          Y - Is === 1 ? "character" : "characters",
          " to post."
        ] }),
        /* @__PURE__ */ n.jsx(
          "input",
          {
            hidden: !0,
            ref: q,
            type: "file",
            onChange: (I) => {
              const R = I.target.files?.[0];
              if (I.target.value = "", !!R) {
                if (!km(R, I.target.accept)) {
                  _("Choose a supported file up to 15 MB.");
                  return;
                }
                w(R), _("");
              }
            }
          }
        ),
        g && /* @__PURE__ */ n.jsxs("div", { className: "ed-preview", children: [
          /* @__PURE__ */ n.jsx(Fd, { file: g }),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              "aria-label": "Remove attachment",
              onClick: () => w(void 0),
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
                  b([]), _("");
                },
                children: /* @__PURE__ */ n.jsx(Rt, {})
              }
            )
          ] }),
          k.map((I, R) => /* @__PURE__ */ n.jsx(
            "input",
            {
              maxLength: 60,
              placeholder: "Option " + (R + 1),
              "aria-label": "Option " + (R + 1),
              value: I,
              onChange: (W) => b(k.map((O, V) => V === R ? W.target.value : O))
            },
            R
          )),
          k.length < 4 && /* @__PURE__ */ n.jsx("button", { onClick: () => b([...k, ""]), children: "+ Add option" })
        ] }),
        y === "Emoji" && /* @__PURE__ */ n.jsx("div", { className: "ed-emoji", children: jm.map((I) => /* @__PURE__ */ n.jsx(
          "button",
          {
            onClick: () => {
              const R = ee.current, W = p.slice(0, R.selectionStart) + I + p.slice(R.selectionEnd), O = R.selectionStart + I.length;
              m(W), R.focus(), requestAnimationFrame(() => R.setSelectionRange(O, O));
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
              value: S,
              onChange: (I) => {
                E(I.target.value), _("");
              }
            }
          ),
          /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
            /* @__PURE__ */ n.jsx(
              "button",
              {
                onClick: () => {
                  E(""), _(""), x(null);
                },
                children: "Clear"
              }
            ),
            /* @__PURE__ */ n.jsx("button", { onClick: () => x(null), children: "Done" })
          ] })
        ] }),
        S && /* @__PURE__ */ n.jsx("button", { onClick: () => x("Schedule"), children: new Date(S).toLocaleString("en-US") }),
        F && /* @__PURE__ */ n.jsx("small", { role: "alert", children: F }),
        /* @__PURE__ */ n.jsxs("div", { className: "ed-composer-bar", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "ed-tools", children: [
            Ag.map((I, R) => {
              const W = _g[R];
              return /* @__PURE__ */ n.jsx(
                "button",
                {
                  title: I,
                  "aria-label": I,
                  "aria-pressed": y === I || I === "Poll" && !!k.length || I === "Schedule" && !!S,
                  onClick: () => {
                    if (_(""), I === "GIF" || I === "Image") {
                      const O = q.current;
                      O.accept = wm(I === "GIF"), O.click(), x(null);
                    } else I === "Poll" ? (b(k.length ? [] : ["", ""]), x(null), ee.current?.focus()) : x(y === I ? null : I);
                  },
                  children: W ? /* @__PURE__ */ n.jsx(W, {}) : /* @__PURE__ */ n.jsx("span", { children: "GIF" })
                },
                I
              );
            }),
            /* @__PURE__ */ n.jsx(
              Rg,
              {
                tokens: a,
                value: L,
                choose: $,
                expanded: G,
                toggle: ie
              }
            )
          ] }),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              className: "ed-primary",
              disabled: K || !de,
              onClick: ce,
              children: S ? "Schedule" : r ? "Reply" : "Post"
            }
          )
        ] }),
        L !== "Everyone" && /* @__PURE__ */ n.jsxs("small", { children: [
          "Audience · ",
          L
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
], fl = [
  {
    id: "7681078355264802079",
    author: "aiclips076",
    title: "Orangie reveals his strategy for finding meme coins before they go viral.",
    track: "original sound - aiclips076",
    stats: { views: 112549, likes: 9493 },
    description: "#memecoins #market",
    aspectRatio: 9 / 16
  },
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
})), N1 = fl.findIndex(
  (r) => r.id === new URLSearchParams(location.search).get("short")
);
function T1(r) {
  return [Math.floor(r / 60), Math.floor(r % 60)].map((i) => String(i).padStart(2, "0")).join(":");
}
function Bg({
  sidebarOpen: r,
  docked: i,
  dock: a,
  restore: s,
  closeDock: c,
  language: f,
  changeLanguage: p,
  openFiles: m,
  recipients: y,
  sendShort: x,
  shareToFeed: g,
  myAvatar: w,
  items: k,
  index: b,
  select: S,
  avatar: E,
  following: L,
  follow: $,
  liked: K,
  like: H,
  saved: F,
  save: _,
  replies: G,
  reply: ie,
  reposted: q,
  repost: ee,
  shares: z,
  shared: Y,
  tell: Z,
  likeComment: de
}) {
  const ce = k[b], I = ce.portrait ? /* @__PURE__ */ n.jsx("img", { className: "ed-avatar", src: ce.portrait, alt: "" }) : E, [R, W] = A.useState(!1), [O, V] = A.useState(!1);
  A.useEffect(() => {
    W(!1);
  }, [i]);
  function J() {
    i && s(), ge(!0), Ut(!0);
  }
  const C = new Intl.NumberFormat(f, {
    notation: "compact",
    maximumFractionDigits: 1
  }), [T, N] = A.useState(!1), [B, X] = A.useState(null), ne = A.useRef(null), se = A.useRef(), ue = B?.getAttribute("aria-label") === "Send to friends";
  function ae() {
    window.clearTimeout(se.current);
  }
  function me() {
    ae(), se.current = window.setTimeout(() => {
      ne.current?.contains(document.activeElement) || X(null);
    }, 200);
  }
  function Fe(oe) {
    return {
      "aria-label": oe,
      "aria-expanded": B?.getAttribute("aria-label") === oe,
      onPointerEnter: (ke) => {
        ke.pointerType !== "mouse" || ce.file || (ae(), X(ke.currentTarget));
      },
      onPointerLeave: (ke) => {
        ke.pointerType === "mouse" && me();
      },
      onClick: (ke) => {
        if (ce.file) {
          or(ce.file);
          return;
        }
        if (ae(), B === ke.currentTarget && ke.nativeEvent.pointerType === "touch") {
          X(null);
          return;
        }
        X(ke.currentTarget), ke.detail === 0 && requestAnimationFrame(
          () => ne.current?.querySelector("a,button")?.focus()
        );
      }
    };
  }
  function _e() {
    We.current?.close(), Ut(!1), a();
  }
  const ve = f === "ru", [Ie, ge] = A.useState(!1), [Ae, Ce] = A.useState({}), Ee = A.useRef(null), Oe = A.useRef(null), [$e, Qe] = A.useState(!1), Ne = A.useRef(null), tt = new URL(location.href);
  tt.searchParams.set("short", ce.id);
  const Je = new Intl.DisplayNames([f], { type: "language" }), [Ke, et] = A.useState({});
  function rt(oe, ke, ct) {
    const wt = JSON.stringify([f, ce.id, oe]);
    return /* @__PURE__ */ n.jsx(
      Mg,
      {
        text: oe,
        description: ct,
        source: ke,
        language: f,
        result: Ke[wt] ?? "",
        set: (Wt) => et((mn) => ({ ...mn, [wt]: Wt }))
      },
      wt
    );
  }
  const Ot = A.useRef(null), Ft = A.useRef(null), We = A.useRef(null), [at, gt] = A.useState({ width: 0, height: 0 }), [Ve, Ln] = A.useState(!0), [kr, Hs] = A.useState(1), [nn, Fn] = A.useState(!1), [fs, Rn] = A.useState("Loading…"), [Un, An] = A.useState(0), [rr, Ur] = A.useState(0), [rn, Ut] = A.useState(!1), [qs, $s] = A.useState(1), Hn = (i || r) && rn && !Ie, hn = rn && !Hn, jr = A.useRef(0), xn = A.useRef(0);
  A.useLayoutEffect(() => {
    const oe = ne.current;
    if (!B || !oe) return;
    function ke() {
      X(null);
    }
    const ct = (Et) => {
      !B.contains(Et.target) && !oe.contains(Et.target) && ke();
    }, wt = (Et) => {
      Et.key === "Escape" && (Et.preventDefault(), Et.stopPropagation(), ke(), B.focus({ preventScroll: !0 }));
    }, Wt = () => {
      const Et = B.getBoundingClientRect();
      if (!Et.width) {
        ke();
        return;
      }
      const sn = Et.left + Et.width / 2, pt = Math.max(
        8,
        Math.min(
          innerWidth - oe.offsetWidth - 8,
          sn - oe.offsetWidth + 28
        )
      ), ut = innerHeight - Et.bottom - 16, Sr = Et.top - 16, ir = ut < oe.scrollHeight && Sr > ut;
      oe.dataset.up = String(ir), oe.style.setProperty(
        "--point",
        Math.max(14, Math.min(oe.offsetWidth - 14, sn - pt)) + "px"
      ), oe.style.setProperty("--room", Math.max(90, ir ? Sr : ut) + "px"), oe.style.left = pt + "px", oe.style.top = (ir ? Et.top - 8 - oe.offsetHeight : Et.bottom + 8) + "px";
    };
    Wt();
    const mn = new ResizeObserver(Wt);
    return mn.observe(B), mn.observe(oe), window.addEventListener("resize", Wt), document.addEventListener("pointerdown", ct, !0), document.addEventListener("focusin", ct), document.addEventListener("keydown", wt, !0), () => {
      ae(), mn.disconnect(), window.removeEventListener("resize", Wt), document.removeEventListener("pointerdown", ct, !0), document.removeEventListener("focusin", ct), document.removeEventListener("keydown", wt, !0);
    };
  }, [B]), A.useLayoutEffect(() => {
    X(null);
  }, [ce.id, rn, i, R]);
  function qn(oe) {
    ge(!1), V(!1), S((b + oe + k.length) % k.length);
  }
  async function pn(oe) {
    try {
      await oe.play();
    } catch (ke) {
      if (ke instanceof DOMException && ke.name === "AbortError" || !oe.isConnected || oe.error) return;
      if (!oe.muted)
        return oe.muted = !0, Ln(!0), pn(oe);
      Fn(!0), Rn("");
    }
  }
  A.useEffect(() => {
    if (!$e) return;
    const oe = setTimeout(() => Qe(!1), 3e3);
    return () => clearTimeout(oe);
  }, [$e]);
  function sr() {
    const oe = Ft.current;
    oe.paused ? pn(oe) : oe.pause();
  }
  A.useLayoutEffect(() => {
    const oe = Ft.current, ke = Ot.current;
    function ct() {
      const Wt = oe.videoWidth && oe.videoHeight ? oe.videoWidth / oe.videoHeight : ce.aspectRatio;
      if (!Wt) return;
      ke.parentElement.style.setProperty("--video-ratio", String(Wt));
      const mn = ke.parentElement.clientWidth, Et = ke.parentElement.dataset, sn = mn < 520 || Et.simpleComments === "true" && mn < 760, pt = Wt > 1 && Et.expanded !== "true" ? 1680 : ke.clientWidth, ut = Et.docked !== "true" && !(ke.parentElement.dataset.expanded === "true" && mn < 760) && sn && Math.min(ke.clientWidth / Wt, ke.clientHeight) < 430, Sr = Math.min(
        pt,
        ke.clientWidth,
        Math.max(1, ke.clientHeight - (ut ? 64 : 0)) * Wt
      );
      gt({ width: Sr, height: Sr / Wt });
    }
    const wt = new ResizeObserver(ct);
    return wt.observe(ke), oe.addEventListener("loadedmetadata", ct), oe.addEventListener("resize", ct), ct(), !oe.videoWidth && !ce.aspectRatio && gt({ width: 0, height: 0 }), An(0), Ur(0), Fn(!1), Rn("Loading…"), oe.volume = kr, oe.muted = Ve, oe.playbackRate = qs, pn(oe), () => {
      wt.disconnect(), oe.removeEventListener("loadedmetadata", ct), oe.removeEventListener("resize", ct), oe.pause();
    };
  }, [ce.src]), A.useEffect(() => {
    function oe(ke) {
      if (i && !Ot.current?.parentElement?.contains(ke.target) || ke.altKey || ke.ctrlKey || ke.metaKey || ke.defaultPrevented || document.querySelector("dialog[open]") || ke.target instanceof HTMLElement && ke.target.closest("input,textarea,select,[contenteditable=true]"))
        return;
      const ct = Ft.current;
      switch (ke.code) {
        case "Space":
          if (ke.target instanceof HTMLElement && ke.target.closest("button"))
            return;
          sr();
          break;
        case "KeyK":
          sr();
          break;
        case "KeyM":
          Ln(!Ve);
          break;
        case "ArrowUp":
          qn(-1);
          break;
        case "ArrowDown":
          qn(1);
          break;
        case "ArrowLeft":
        case "ArrowRight":
          ct.readyState && (ct.currentTime += ke.code === "ArrowLeft" ? -5 : 5);
          break;
        default:
          return;
      }
      ke.preventDefault();
    }
    return document.addEventListener("keydown", oe), () => document.removeEventListener("keydown", oe);
  }, [b, Ve, k, i]);
  function _n(oe) {
    if (oe) {
      ge(!1), Ut(!rn);
      return;
    }
    X(null), We.current?.showModal();
  }
  A.useEffect(() => {
    if (!rn) return;
    Ee.current === document.activeElement && Oe.current?.focus({ preventScroll: !0 });
    function oe(ke) {
      ke.key === "Escape" && !document.querySelector("dialog[open]") && (ke.preventDefault(), Ut(!1));
    }
    return document.addEventListener("keydown", oe), () => {
      document.removeEventListener("keydown", oe), Ee.current?.focus({ preventScroll: !0 });
    };
  }, [rn]), A.useEffect(() => {
    Ne.current?.querySelector(".es-thread")?.scrollTo(0, 0);
  }, [ce.id, Ie]);
  async function br() {
    try {
      await navigator.clipboard.writeText(tt.href), Y(), We.current?.close(), Z(ve ? "Ссылка скопирована" : "Link copied");
    } catch {
      Z(ve ? "Нет доступа к буферу обмена" : "Clipboard unavailable");
    }
  }
  async function or(oe) {
    try {
      const ke = [oe];
      if (navigator.canShare?.({ files: ke }))
        await navigator.share({ files: ke }), Y();
      else {
        const ct = document.createElement("a");
        ct.href = ce.src, ct.download = oe.name, ct.click(), Z("File downloaded. Attach it to your message.");
      }
    } catch (ke) {
      ke instanceof DOMException && ke.name === "AbortError" || Z("Sharing unavailable");
    }
  }
  const Hr = ce.author && /* @__PURE__ */ n.jsx(
    "button",
    {
      className: "ed-primary es-subscribe",
      "aria-pressed": L,
      onClick: $,
      children: L ? ve ? "Вы подписаны" : "Following" : ve ? "Подписаться" : "Follow"
    }
  ), hs = /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    zg.map(([oe, ke]) => /* @__PURE__ */ n.jsxs(
      "a",
      {
        href: ke + encodeURIComponent(tt.href) + (oe === "Pinterest" && ce.thumbnail ? "&media=" + encodeURIComponent(
          new URL(ce.thumbnail, location.href).href
        ) : ""),
        target: "_blank",
        rel: "noopener noreferrer",
        children: [
          /* @__PURE__ */ n.jsx(
            "img",
            {
              width: 24,
              height: 24,
              src: "shorts/social/" + oe.toLowerCase() + ".svg",
              alt: ""
            }
          ),
          !T && (ve ? "Поделиться в " : "Share on "),
          oe
        ]
      },
      oe
    )),
    /* @__PURE__ */ n.jsxs("a", { href: "mailto:?body=" + encodeURIComponent(tt.href), children: [
      /* @__PURE__ */ n.jsx(D0, { size: 24 }),
      T ? "Email" : ve ? "Поделиться в Email" : "Share via Email"
    ] }),
    /* @__PURE__ */ n.jsxs("button", { "aria-label": "Feed", onClick: g, children: [
      /* @__PURE__ */ n.jsx(Od, { size: 24 }),
      "Feed"
    ] })
  ] }), vn = /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx("div", { className: "es-description", children: rt(
      ce.title,
      ce.file ? void 0 : ce.language ?? "en",
      ce.description ?? ""
    ) }),
    ce.track && /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsx(d0, { size: 14 }),
      " ",
      ce.track
    ] })
  ] });
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: "ed-shorts",
      "data-docked": i,
      "data-folded": i && R,
      "data-controls": $e || nn,
      "data-expanded": hn,
      "data-simple-comments": Hn,
      "aria-label": "Shorts",
      onWheel: (oe) => {
        if (oe.target.closest(
          ".es-panel,.es-caption[data-open=true]"
        ))
          return;
        const ke = oe.target.closest(".es-actions");
        if (ke && ke.scrollHeight > ke.clientHeight || oe.ctrlKey || We.current?.open || Math.abs(oe.deltaY) < 12)
          return;
        const ct = performance.now();
        (!xn.current || ct - xn.current > 350) && qn(Math.sign(oe.deltaY)), xn.current = ct;
      },
      onTouchStart: (oe) => {
        jr.current = oe.target.closest(
          "input,dialog,.es-panel,.es-caption"
        ) ? 0 : oe.touches[0].clientY;
      },
      onTouchEnd: (oe) => {
        const ke = jr.current - oe.changedTouches[0].clientY;
        !We.current?.open && jr.current && Math.abs(ke) > 58 && qn(Math.sign(ke));
      },
      children: [
        i && /* @__PURE__ */ n.jsxs("div", { className: "es-dock-bar", children: [
          /* @__PURE__ */ n.jsx(
            "button",
            {
              "aria-label": R ? "Show Shorts" : "Hide Shorts",
              onClick: () => W(!R),
              children: /* @__PURE__ */ n.jsx(Da, { size: 19 })
            }
          ),
          /* @__PURE__ */ n.jsx("button", { "aria-label": "Video options", onClick: () => _n(!1), children: /* @__PURE__ */ n.jsx(ul, {}) }),
          /* @__PURE__ */ n.jsx("button", { "aria-label": "Restore Shorts", onClick: s, children: /* @__PURE__ */ n.jsx(rg, { size: 17 }) }),
          /* @__PURE__ */ n.jsx("button", { "aria-label": "Close Shorts", onClick: c, children: /* @__PURE__ */ n.jsx(Rt, { size: 19 }) })
        ] }),
        /* @__PURE__ */ n.jsx("div", { className: "es-area", ref: Ot, children: /* @__PURE__ */ n.jsxs(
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
                  "data-controls": $e || nn,
                  onPointerDown: (oe) => {
                    oe.pointerType !== "mouse" && Qe(!0);
                  },
                  style: at.width ? at : void 0,
                  children: [
                    /* @__PURE__ */ n.jsx(
                      "video",
                      {
                        ref: Ft,
                        src: ce.src,
                        playsInline: !0,
                        loop: !0,
                        muted: Ve,
                        "aria-label": ce.title,
                        onDurationChange: (oe) => Ur(
                          Number.isFinite(oe.currentTarget.duration) ? oe.currentTarget.duration : 0
                        ),
                        onTimeUpdate: (oe) => An(oe.currentTarget.currentTime),
                        onPlaying: () => {
                          Fn(!1), Rn("");
                        },
                        onPause: () => Fn(!0),
                        onWaiting: () => Rn("Loading…"),
                        onCanPlay: () => Rn(""),
                        onError: () => {
                          gt({ width: 0, height: 0 }), Rn("Video unavailable");
                        }
                      },
                      ce.src
                    ),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        className: "es-toggle",
                        "aria-label": nn ? "Play" : "Pause",
                        onClick: sr,
                        children: fs ? /* @__PURE__ */ n.jsx("span", { role: "status", children: fs }) : nn ? /* @__PURE__ */ n.jsx(di, { size: 40, fill: "currentColor" }) : null
                      }
                    ),
                    i ? /* @__PURE__ */ n.jsxs("div", { className: "es-dock-controls", children: [
                      /* @__PURE__ */ n.jsx("button", { "aria-label": Ve ? "Unmute" : "Mute", onClick: () => Ln(!Ve), children: Ve ? /* @__PURE__ */ n.jsx(sc, {}) : /* @__PURE__ */ n.jsx(Xu, {}) }),
                      /* @__PURE__ */ n.jsx(
                        "input",
                        {
                          type: "range",
                          "aria-label": "Volume",
                          min: 0,
                          max: 1,
                          step: 0.01,
                          value: Ve ? 0 : kr,
                          onChange: (oe) => {
                            const ke = Number(oe.target.value);
                            Ln(ke === 0), ke > 0 && (Hs(ke), Ft.current.volume = ke);
                          }
                        }
                      ),
                      /* @__PURE__ */ n.jsx("button", { "aria-label": "Like", "aria-pressed": K, onClick: H, children: /* @__PURE__ */ n.jsx(In, { fill: K ? "currentColor" : "none" }) })
                    ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "es-top", children: [
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            "aria-label": Ve ? "Unmute" : "Mute",
                            onClick: () => Ln(!Ve),
                            children: Ve ? /* @__PURE__ */ n.jsx(sc, {}) : /* @__PURE__ */ n.jsx(Xu, {})
                          }
                        ),
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            className: "es-pin",
                            "aria-label": "Open in background",
                            title: ve ? "Открыть в фоне" : "Open in background",
                            onClick: _e,
                            children: /* @__PURE__ */ n.jsx(Da, { size: 19 })
                          }
                        ),
                        /* @__PURE__ */ n.jsx("button", { "aria-label": "Video options", onClick: () => _n(!1), children: /* @__PURE__ */ n.jsx(ul, {}) })
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "es-info", children: [
                        ce.author && /* @__PURE__ */ n.jsxs("div", { className: "es-byline", children: [
                          /* @__PURE__ */ n.jsxs("b", { children: [
                            "@",
                            ce.author,
                            " ",
                            ce.verified && /* @__PURE__ */ n.jsx(xo, { size: 16 })
                          ] }),
                          !hn && Hr
                        ] }),
                        vn
                      ] })
                    ] }),
                    /* @__PURE__ */ n.jsxs("div", { className: "es-timeline", children: [
                      /* @__PURE__ */ n.jsx(
                        "input",
                        {
                          className: "es-progress",
                          style: {
                            backgroundImage: `linear-gradient(to right,#afa5ff ${rr ? Un / rr * 100 : 0}%,#ffffff40 0)`
                          },
                          type: "range",
                          min: 0,
                          max: rr,
                          step: 0.01,
                          value: Math.min(Un, rr),
                          "aria-label": "Seek",
                          onChange: (oe) => Ft.current.currentTime = Number(oe.target.value)
                        }
                      ),
                      /* @__PURE__ */ n.jsxs("span", { children: [
                        T1(Un),
                        " / ",
                        T1(rr)
                      ] })
                    ] })
                  ]
                }
              ),
              hn && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    className: "es-exit",
                    "aria-label": "Close comments",
                    ref: Oe,
                    onClick: () => Ut(!1),
                    children: /* @__PURE__ */ n.jsx(Rt, {})
                  }
                ),
                /* @__PURE__ */ n.jsxs("div", { className: "es-stage-controls", children: [
                  /* @__PURE__ */ n.jsx("button", { "aria-label": "Video options", onClick: () => _n(!1), children: /* @__PURE__ */ n.jsx(ul, {}) }),
                  /* @__PURE__ */ n.jsxs("div", { className: "es-sound", children: [
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        "aria-label": "Open in background",
                        title: ve ? "Открыть в фоне" : "Open in background",
                        onClick: _e,
                        children: /* @__PURE__ */ n.jsx(Da, { size: 19 })
                      }
                    ),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        "aria-label": Ve ? "Unmute" : "Mute",
                        onClick: () => Ln(!Ve),
                        children: Ve ? /* @__PURE__ */ n.jsx(sc, {}) : /* @__PURE__ */ n.jsx(Xu, {})
                      }
                    )
                  ] })
                ] })
              ] }),
              !i && /* @__PURE__ */ n.jsxs("aside", { className: "es-actions", children: [
                ce.author && /* @__PURE__ */ n.jsxs("div", { className: "es-profile", children: [
                  /* @__PURE__ */ n.jsx("button", { "aria-label": "@" + ce.author, onClick: J, children: I }),
                  /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      className: "es-follow",
                      "aria-label": (L ? "Unfollow " : "Follow ") + ce.author,
                      "aria-pressed": L,
                      onClick: () => {
                        $(), V(!0);
                      },
                      onAnimationEnd: () => V(!1),
                      "data-pop": O,
                      children: L ? /* @__PURE__ */ n.jsx(gl, {}) : /* @__PURE__ */ n.jsx(fi, {})
                    }
                  )
                ] }),
                /* @__PURE__ */ n.jsxs("button", { "aria-label": "Like", "aria-pressed": K, onClick: H, children: [
                  /* @__PURE__ */ n.jsx(In, { fill: K ? "currentColor" : "none" }),
                  Number(K)
                ] }),
                /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    ref: Ee,
                    "aria-label": "Comments",
                    "aria-expanded": rn,
                    onClick: () => _n(!0),
                    children: [
                      /* @__PURE__ */ n.jsx(wo, {}),
                      G.length
                    ]
                  }
                ),
                /* @__PURE__ */ n.jsxs("button", { "aria-label": "Save", "aria-pressed": F, onClick: _, children: [
                  /* @__PURE__ */ n.jsx(vo, { fill: F ? "currentColor" : "none" }),
                  Number(F)
                ] }),
                /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    "aria-label": "Share",
                    "aria-haspopup": "dialog",
                    onClick: () => ce.file ? void or(ce.file) : N(!0),
                    children: [
                      /* @__PURE__ */ n.jsx(mi, {}),
                      z
                    ]
                  }
                ),
                ce.cover && /* @__PURE__ */ n.jsx("img", { className: "ed-avatar", src: ce.cover, alt: ce.track })
              ] })
            ]
          }
        ) }),
        !hn && /* @__PURE__ */ n.jsx("div", { className: "es-arrows", children: /* @__PURE__ */ n.jsx(M1, { move: qn }) }),
        hn && /* @__PURE__ */ n.jsx("div", { className: "es-stage-arrows", children: /* @__PURE__ */ n.jsx(M1, { move: qn }) }),
        rn && /* @__PURE__ */ n.jsxs("aside", { className: "es-panel", "aria-label": "Comments", children: [
          Hn ? /* @__PURE__ */ n.jsxs("div", { className: "es-simple-heading ed-row", children: [
            /* @__PURE__ */ n.jsxs("b", { children: [
              ve ? "Комментарии" : "Comments",
              " (",
              G.length,
              ")"
            ] }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                ref: Oe,
                "aria-label": "Close comments",
                onClick: () => Ut(!1),
                children: /* @__PURE__ */ n.jsx(Rt, { size: 18 })
              }
            )
          ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
            /* @__PURE__ */ n.jsxs("div", { className: "es-author", children: [
              /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                /* @__PURE__ */ n.jsx("button", { "aria-label": "@" + ce.author, onClick: J, children: I }),
                /* @__PURE__ */ n.jsxs("b", { className: "ed-grow", children: [
                  ce.author ? "@" + ce.author : ce.title,
                  " ",
                  ce.verified && /* @__PURE__ */ n.jsx(xo, { size: 15 })
                ] }),
                Hr
              ] }),
              vn
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "es-networks", children: [
              /* @__PURE__ */ n.jsxs("button", { "aria-label": "Like", "aria-pressed": K, onClick: H, children: [
                /* @__PURE__ */ n.jsx(In, { size: 17, fill: K ? "currentColor" : "none" }),
                Number(K)
              ] }),
              /* @__PURE__ */ n.jsxs(
                "button",
                {
                  "aria-label": "Comments",
                  "aria-pressed": !Ie,
                  onClick: () => {
                    ge(!1), requestAnimationFrame(
                      () => Ne.current?.querySelector("input")?.focus()
                    );
                  },
                  children: [
                    /* @__PURE__ */ n.jsx(wo, { size: 17 }),
                    G.length
                  ]
                }
              ),
              /* @__PURE__ */ n.jsxs("button", { "aria-label": "Save", "aria-pressed": F, onClick: _, children: [
                /* @__PURE__ */ n.jsx(vo, { size: 17, fill: F ? "currentColor" : "none" }),
                Number(F)
              ] }),
              /* @__PURE__ */ n.jsx("span", { className: "ed-grow" }),
              !ce.file && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    "aria-label": "Repost",
                    title: ve ? "Репост" : "Repost",
                    "aria-pressed": q,
                    onClick: ee,
                    children: /* @__PURE__ */ n.jsx(yo, { size: 18 })
                  }
                ),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    "aria-label": "Copy link",
                    title: ve ? "Скопировать ссылку" : "Copy link",
                    onClick: br,
                    children: /* @__PURE__ */ n.jsx(nc, { size: 18 })
                  }
                ),
                /* @__PURE__ */ n.jsx("button", { ...Fe("Send to friends"), children: /* @__PURE__ */ n.jsx(Q0, { size: 17 }) })
              ] }),
              /* @__PURE__ */ n.jsx("button", { ...Fe("Share"), children: /* @__PURE__ */ n.jsx(mi, { size: 18 }) })
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "es-tabs", children: [
              /* @__PURE__ */ n.jsxs(
                "button",
                {
                  "aria-pressed": !Ie,
                  onClick: () => ge(!1),
                  children: [
                    ve ? "Комментарии" : "Comments",
                    " (",
                    G.length,
                    ")"
                  ]
                }
              ),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  "aria-pressed": Ie,
                  onClick: () => ge(!0),
                  children: ve ? "Видео автора" : "Creator videos"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ n.jsx("div", { className: "es-thread-host", ref: Ne, children: Ie ? /* @__PURE__ */ n.jsx("div", { className: "es-thread", "data-gallery": "true", children: k.map(
            (oe, ke) => oe.author === ce.author && /* @__PURE__ */ n.jsxs(
              "button",
              {
                className: "es-preview",
                title: oe.title,
                "aria-pressed": b === ke,
                onClick: () => {
                  S(ke), ge(!1), Ut(!1);
                },
                children: [
                  oe.thumbnail ? /* @__PURE__ */ n.jsx("img", { src: oe.thumbnail, alt: "" }) : /* @__PURE__ */ n.jsx(
                    "video",
                    {
                      muted: !0,
                      playsInline: !0,
                      preload: "metadata",
                      src: oe.src + "#t=0.1"
                    }
                  ),
                  /* @__PURE__ */ n.jsxs(
                    "span",
                    {
                      className: "es-stats",
                      title: oe.stats ? "TikTok · " + oe.stats.views + " / " + oe.stats.likes : oe.title,
                      children: [
                        /* @__PURE__ */ n.jsxs("span", { "aria-label": ve ? "Просмотры" : "Views", children: [
                          /* @__PURE__ */ n.jsx(vr, { size: 14 }),
                          oe.stats ? C.format(oe.stats.views) : "—"
                        ] }),
                        /* @__PURE__ */ n.jsxs("span", { "aria-label": ve ? "Лайки" : "Likes", children: [
                          /* @__PURE__ */ n.jsx(In, { size: 14 }),
                          oe.stats ? C.format(oe.stats.likes) : "—"
                        ] })
                      ]
                    }
                  )
                ]
              },
              oe.id
            )
          ) }) : /* @__PURE__ */ n.jsx(
            Eg,
            {
              videoId: ce.id,
              language: f,
              comments: G,
              avatar: w,
              translate: rt,
              draft: Ae[ce.id] ?? { text: "" },
              write: (oe) => Ce((ke) => ({ ...ke, [ce.id]: oe })),
              submit: ie,
              like: de
            },
            ce.id
          ) })
        ] }),
        T && /* @__PURE__ */ n.jsxs(Pg, { ru: ve, recipients: y, send: x, close: () => N(!1), children: [
          /* @__PURE__ */ n.jsxs("button", { onClick: br, "aria-label": "Copy link", children: [
            /* @__PURE__ */ n.jsx(nc, {}),
            ve ? "Ссылка" : "Copy link"
          ] }),
          hs
        ] }),
        B && El.createPortal(
          /* @__PURE__ */ n.jsx(
            "div",
            {
              className: "es-share-popup",
              ref: ne,
              "data-share-popup": "",
              onPointerEnter: ae,
              onPointerLeave: me,
              onClick: () => X(null),
              onWheel: (oe) => oe.stopPropagation(),
              onTouchStart: (oe) => oe.stopPropagation(),
              onTouchEnd: (oe) => oe.stopPropagation(),
              children: /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "es-services",
                  role: "group",
                  "aria-label": ue ? "Send to friends" : "Share",
                  children: hs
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
            onClick: (oe) => {
              if (oe.target !== oe.currentTarget) return;
              const ke = oe.currentTarget.getBoundingClientRect();
              (oe.clientX < ke.left || oe.clientX > ke.right || oe.clientY < ke.top || oe.clientY > ke.bottom) && oe.currentTarget.close();
            },
            "aria-label": "Video options",
            ref: We,
            children: /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
              /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                /* @__PURE__ */ n.jsx("b", { children: ve ? "Настройки видео" : "Video options" }),
                /* @__PURE__ */ n.jsx("button", { "aria-label": "Close", onClick: () => We.current?.close(), children: /* @__PURE__ */ n.jsx(Rt, {}) })
              ] }),
              !ce.file && !rn && /* @__PURE__ */ n.jsxs("button", { "aria-label": "Copy link", onClick: br, children: [
                /* @__PURE__ */ n.jsx(nc, { size: 18 }),
                ve ? "Скопировать ссылку" : "Copy link"
              ] }),
              !i && /* @__PURE__ */ n.jsxs("button", { onClick: _e, children: [
                /* @__PURE__ */ n.jsx(Da, { size: 18 }),
                ve ? "Открыть в фоне" : "Open in background"
              ] }),
              /* @__PURE__ */ n.jsxs("label", { className: "ed-row", children: [
                ve ? "Язык Shorts" : "Shorts language",
                /* @__PURE__ */ n.jsx(
                  "select",
                  {
                    "aria-label": "Shorts language",
                    value: f,
                    onChange: (oe) => p(oe.target.value),
                    children: Array.from(/* @__PURE__ */ new Set([...Cg, f])).map((oe) => /* @__PURE__ */ n.jsx("option", { value: oe, children: Je.of(oe) }, oe))
                  }
                )
              ] }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  className: "ed-primary",
                  onClick: () => {
                    We.current?.close(), m();
                  },
                  children: ve ? "Открыть видео" : "Open videos"
                }
              ),
              /* @__PURE__ */ n.jsxs("label", { children: [
                ve ? "Скорость воспроизведения" : "Playback speed",
                " ",
                /* @__PURE__ */ n.jsx(
                  "select",
                  {
                    value: qs,
                    onChange: (oe) => {
                      const ke = Number(oe.target.value);
                      Ft.current.playbackRate = ke, $s(ke);
                    },
                    children: [0.5, 1, 1.5, 2].map((oe) => /* @__PURE__ */ n.jsxs("option", { value: oe, children: [
                      oe,
                      "×"
                    ] }, oe))
                  }
                )
              ] }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  onClick: () => {
                    We.current?.close(), Ft.current.load(), pn(Ft.current);
                  },
                  children: ve ? "Перезагрузить видео" : "Reload video"
                }
              ),
              k.map((oe, ke) => /* @__PURE__ */ n.jsxs(
                "button",
                {
                  "aria-pressed": b === ke,
                  onClick: () => {
                    We.current?.close(), S(ke);
                  },
                  children: [
                    oe.title.slice(0, 55),
                    oe.title.length > 55 ? "…" : ""
                  ]
                },
                oe.id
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
    /* @__PURE__ */ n.jsx("button", { "aria-label": "Previous video", onClick: () => r(-1), children: /* @__PURE__ */ n.jsx(Xp, {}) }),
    /* @__PURE__ */ n.jsx("button", { "aria-label": "Next video", onClick: () => r(1), children: /* @__PURE__ */ n.jsx(Yp, {}) })
  ] });
}
function Pg({ ru: r, recipients: i, send: a, close: s, children: c }) {
  const f = A.useRef(null), p = A.useRef(null), [m, y] = A.useState(null), [x, g] = A.useState([]), [w, k] = A.useState([]), [b, S] = A.useState(""), [E, L] = A.useState(), [$, K] = A.useState(""), [H, F] = A.useState(!1), [_, G] = A.useState(!1), ie = A.useRef(null), q = A.useRef(null), ee = vm(b), z = m !== null, Y = z ? r ? "Отправить друзьям" : "Send to friends" : r ? "Поделиться" : "Share", Z = m?.trim().replace(/^@/, "").toLowerCase(), de = z ? i.filter(({ name: W, handle: O }) => !Z || W.toLowerCase().includes(Z) || O.includes(Z)) : [...i].sort((W, O) => Number(w.includes(O.name)) - Number(w.includes(W.name))).slice(0, Math.max(4, w.length));
  function ce(W) {
    const O = ie.current;
    O.accept = wm(W), O.click();
  }
  async function I() {
    if (!(H || ee > Is || !x.length)) {
      F(!0);
      try {
        const W = E ? crypto.randomUUID() : void 0;
        W && await Id(W, E), a(x, b.trim(), W), s();
      } catch {
        K(r ? "Не удалось сохранить сообщение" : "Could not save message"), F(!1);
      }
    }
  }
  A.useLayoutEffect(() => {
    const W = f.current;
    return W.showModal(), () => W.close();
  }, []);
  function R() {
    k(x), y(null), requestAnimationFrame(() => p.current?.focus());
  }
  return /* @__PURE__ */ n.jsxs(
    "dialog",
    {
      ref: f,
      className: "es-send",
      "aria-label": Y,
      onCancel: (W) => {
        W.preventDefault(), H || (z ? R() : s());
      },
      onWheel: (W) => W.stopPropagation(),
      onTouchStart: (W) => W.stopPropagation(),
      onTouchEnd: (W) => W.stopPropagation(),
      onClick: (W) => {
        if (H || W.target !== W.currentTarget) return;
        const O = W.currentTarget.getBoundingClientRect();
        (W.clientX < O.left || W.clientX > O.right || W.clientY < O.top || W.clientY > O.bottom) && s();
      },
      children: [
        /* @__PURE__ */ n.jsxs("header", { children: [
          z && /* @__PURE__ */ n.jsx("button", { "aria-label": "Back", onClick: R, children: /* @__PURE__ */ n.jsx(Rp, {}) }),
          /* @__PURE__ */ n.jsx("strong", { children: Y }),
          /* @__PURE__ */ n.jsx("button", { "aria-label": "Close", disabled: H, onClick: s, children: /* @__PURE__ */ n.jsx(Rt, {}) })
        ] }),
        z && /* @__PURE__ */ n.jsxs("label", { className: "ed-input", children: [
          /* @__PURE__ */ n.jsx(ds, {}),
          /* @__PURE__ */ n.jsx(
            "input",
            {
              autoFocus: !0,
              type: "search",
              value: m,
              onChange: (W) => y(W.target.value),
              placeholder: r ? "Поиск" : "Search"
            }
          )
        ] }),
        z && !Z && /* @__PURE__ */ n.jsx("b", { className: "es-recent", children: r ? "Недавние" : "Recent" }),
        /* @__PURE__ */ n.jsxs("div", { className: z ? "es-results" : "es-choices es-people", children: [
          !z && /* @__PURE__ */ n.jsxs("button", { ref: p, "aria-label": "Search", onClick: () => y(""), children: [
            /* @__PURE__ */ n.jsx("span", { className: "ed-avatar", children: /* @__PURE__ */ n.jsx(ds, {}) }),
            r ? "Поиск" : "Search"
          ] }),
          de.map(({ name: W, avatar: O, handle: V }) => {
            const J = x.includes(W);
            return /* @__PURE__ */ n.jsxs(
              "button",
              {
                title: W,
                "aria-label": W,
                "aria-pressed": J,
                onClick: () => g(J ? x.filter((C) => C !== W) : [...x, W]),
                children: [
                  /* @__PURE__ */ n.jsxs("span", { className: "es-face", children: [
                    O,
                    !z && J && /* @__PURE__ */ n.jsx("i", { children: /* @__PURE__ */ n.jsx(gl, {}) })
                  ] }),
                  /* @__PURE__ */ n.jsxs("span", { children: [
                    W,
                    z && /* @__PURE__ */ n.jsxs("small", { children: [
                      "@",
                      V
                    ] })
                  ] }),
                  z && /* @__PURE__ */ n.jsx("i", { className: "es-check", children: J && /* @__PURE__ */ n.jsx(gl, {}) })
                ]
              },
              W
            );
          }),
          !de.length && /* @__PURE__ */ n.jsx("small", { children: r ? "Никого не найдено" : "No results" })
        ] }),
        !z && !x.length && /* @__PURE__ */ n.jsx("div", { className: "es-services es-choices", onClick: (W) => {
          W.target.closest("a,button") && s();
        }, children: c }),
        !!x.length && /* @__PURE__ */ n.jsxs("div", { className: "es-note", children: [
          /* @__PURE__ */ n.jsx(
            "textarea",
            {
              ref: q,
              rows: 2,
              "aria-label": "Message",
              placeholder: r ? "Написать сообщение…" : "Write a message…",
              value: b,
              onChange: (W) => S(W.target.value)
            }
          ),
          /* @__PURE__ */ n.jsx("input", { hidden: !0, ref: ie, type: "file", onChange: (W) => {
            const O = W.target.files?.[0];
            if (W.target.value = "", !!O) {
              if (!km(O, W.target.accept)) {
                K(r ? "Выберите файл подходящего формата до 15 МБ" : "Choose a supported file up to 15 MB");
                return;
              }
              K(""), L(O);
            }
          } }),
          E && /* @__PURE__ */ n.jsxs("div", { className: "ed-preview", children: [
            /* @__PURE__ */ n.jsx(Fd, { file: E }),
            /* @__PURE__ */ n.jsx("button", { "aria-label": "Remove attachment", onClick: () => L(void 0), children: /* @__PURE__ */ n.jsx(Rt, {}) })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "ed-tools", children: [
            /* @__PURE__ */ n.jsx("button", { "aria-label": "Image", onClick: () => ce(!1), children: /* @__PURE__ */ n.jsx(C0, {}) }),
            /* @__PURE__ */ n.jsx("button", { "aria-label": "GIF", onClick: () => ce(!0), children: "GIF" }),
            /* @__PURE__ */ n.jsx("button", { "aria-label": "Emoji", "aria-expanded": _, onClick: () => G(!_), children: /* @__PURE__ */ n.jsx(g0, {}) }),
            /* @__PURE__ */ n.jsxs("small", { "aria-invalid": ee > Is, children: [
              ee,
              "/",
              Is
            ] })
          ] }),
          _ && /* @__PURE__ */ n.jsx("div", { className: "ed-emoji", children: jm.map(
            (W) => /* @__PURE__ */ n.jsx("button", { onClick: () => {
              const O = q.current;
              O.setRangeText(W, O.selectionStart, O.selectionEnd, "end"), S(O.value), O.focus();
            }, children: W }, W)
          ) }),
          $ && /* @__PURE__ */ n.jsx("small", { role: "alert", children: $ })
        ] }),
        /* @__PURE__ */ n.jsxs("footer", { children: [
          /* @__PURE__ */ n.jsx("small", { children: r ? "Локальные демочаты" : "Local demo chats" }),
          !!x.length && /* @__PURE__ */ n.jsxs("button", { className: "ed-primary", disabled: H || ee > Is, onClick: I, children: [
            /* @__PURE__ */ n.jsx(Q0, {}),
            r ? "Отправить" : "Send",
            " (",
            x.length,
            ")"
          ] })
        ] })
      ]
    }
  );
}
const Nd = ["SOL", "BNB", "ETH", "BASE", "TRX", "HYPE", "BTC"], bm = {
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
    const a = Array.from(i.querySelectorAll(".exchange-coin"), (w) => ({
      group: w,
      face: w.querySelector("g"),
      logo: w.querySelector("use"),
      edge: w.querySelector("rect")
    })), s = matchMedia("(prefers-reduced-motion: reduce)");
    let c = !1, f = 0, p = 0, m = 0;
    function y(w) {
      m && (p += Math.min(w - m, 64)), m = w;
      const k = Math.floor(p / 3e3), b = Math.max(0, (p % 3e3 - 720) / 2280), S = Math.PI * (1 - Math.cos(b * Math.PI)) / 2, E = Math.cos(S), L = Math.sin(S), $ = Nd[(k + +(E < 0)) % Nd.length];
      a.forEach(({ group: K, face: H, logo: F, edge: _ }, G) => {
        const ie = G === k % 2 ? -1 : 1;
        K.setAttribute("transform", `translate(${100 + ie * 52 * E} ${53 + ie * 35 * L})`);
        const q = 6 * L, ee = Math.abs(E), z = 58 * ee + q;
        _.setAttribute("ry", String(1 + 28 * ee)), _.setAttribute("y", String(-z / 2)), _.setAttribute("height", String(z)), H.setAttribute("transform", `translate(0 ${-q / 2}) scale(1 ${ee})`);
        const Y = Math.max(0, Math.min(1, (ee - 0.08) / 0.14));
        H.setAttribute("opacity", String(Y * Y * (3 - 2 * Y)));
        const Z = "#exchange-" + (ie * E < 0 ? $ : "USDC");
        F.getAttribute("href") !== Z && F.setAttribute("href", Z);
      }), f = requestAnimationFrame(y);
    }
    function x() {
      cancelAnimationFrame(f), m = 0, c && !document.hidden && !s.matches ? f = requestAnimationFrame(y) : s.matches && (p = 0, y(0), cancelAnimationFrame(f));
    }
    const g = new IntersectionObserver(([w]) => {
      c = w.isIntersecting, x();
    });
    return g.observe(i), s.addEventListener("change", x), document.addEventListener("visibilitychange", x), () => {
      g.disconnect(), s.removeEventListener("change", x), document.removeEventListener("visibilitychange", x), cancelAnimationFrame(f);
    };
  }, []), /* @__PURE__ */ n.jsxs("svg", { className: "transfer-art", viewBox: "0 0 200 106", ref: r, "aria-hidden": "true", children: [
    /* @__PURE__ */ n.jsxs("defs", { children: [
      /* @__PURE__ */ n.jsxs("linearGradient", { id: "exchange-metal", x2: ".6", y2: "1", children: [
        /* @__PURE__ */ n.jsx("stop", { stopColor: "#857fff" }),
        /* @__PURE__ */ n.jsx("stop", { offset: "1", stopColor: "#5045ce" })
      ] }),
      Object.entries(bm).map(([i, a]) => /* @__PURE__ */ n.jsx("symbol", { id: "exchange-" + i, viewBox: "0 0 48 48", children: a }, i))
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
  const r = fl[0], i = A.useRef(null);
  return A.useEffect(() => {
    const a = i.current, s = matchMedia("(prefers-reduced-motion: reduce)");
    let c = !1;
    function f() {
      c && !s.matches && !document.hidden ? a.play().catch(() => {
      }) : a.pause();
    }
    const p = new IntersectionObserver(([m]) => {
      c = m.isIntersecting, f();
    }, { threshold: 0.25 });
    return p.observe(a), s.addEventListener("change", f), document.addEventListener("visibilitychange", f), () => {
      p.disconnect(), s.removeEventListener("change", f), document.removeEventListener("visibilitychange", f);
    };
  }, []), /* @__PURE__ */ n.jsxs("div", { className: "clip-screen", children: [
    /* @__PURE__ */ n.jsx("video", { ref: i, src: r.src, poster: r.thumbnail, muted: !0, loop: !0, playsInline: !0, preload: "none" }),
    /* @__PURE__ */ n.jsxs("div", { className: "clip-tools", children: [
      /* @__PURE__ */ n.jsx(sc, {}),
      /* @__PURE__ */ n.jsx("b", { children: "Shorts" }),
      /* @__PURE__ */ n.jsx(ul, {})
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "clip-rail", children: [
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx("img", { src: r.portrait, alt: "" }),
        /* @__PURE__ */ n.jsx(fi, {})
      ] }),
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx(In, { fill: "currentColor" }),
        new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(r.stats?.likes ?? 0)
      ] }),
      /* @__PURE__ */ n.jsx(wo, {}),
      /* @__PURE__ */ n.jsx(vo, {}),
      /* @__PURE__ */ n.jsx(mi, {}),
      /* @__PURE__ */ n.jsx("img", { src: r.cover, alt: "" })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "clip-info", children: [
      /* @__PURE__ */ n.jsxs("b", { children: [
        "@",
        r.author,
        " ",
        r.verified && /* @__PURE__ */ n.jsx(xo, {})
      ] }),
      /* @__PURE__ */ n.jsx("span", { children: r.title }),
      /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx(d0, {}),
        r.track
      ] })
    ] })
  ] });
}
function Ig() {
  const [r, i] = A.useState(!1), [a, s] = A.useState(!1), [c, f] = A.useState(!1), [p, m] = A.useState(!1), [y, x] = A.useState(!1), [g, w] = A.useState("");
  async function k() {
    const b = new URL("#eukleia-post", location.href).href;
    try {
      await navigator.clipboard.writeText(b), w("Link copied");
    } catch {
      w("Copy link from address bar"), location.hash = "eukleia-post";
    }
    window.setTimeout(() => w(""), 2200);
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
            /* @__PURE__ */ n.jsx(xo, {}),
            /* @__PURE__ */ n.jsx("span", { children: "@eukleia · 2m" }),
            /* @__PURE__ */ n.jsx("button", { type: "button", "aria-label": "Copy post link", onClick: k, children: /* @__PURE__ */ n.jsx(mi, {}) }),
            /* @__PURE__ */ n.jsx("button", { type: "button", "aria-label": "Bookmark post", "aria-pressed": c, onClick: () => f(!c), children: /* @__PURE__ */ n.jsx(vo, { fill: c ? "currentColor" : "none" }) })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { children: [
            "What’s on your watchlist? We’re following ",
            /* @__PURE__ */ n.jsx("strong", { children: "$SOL" }),
            " this week."
          ] }),
          /* @__PURE__ */ n.jsxs("footer", { children: [
            /* @__PURE__ */ n.jsxs("button", { type: "button", "aria-label": "Comments", "aria-pressed": r, onClick: () => i(!r), children: [
              /* @__PURE__ */ n.jsx(wo, {}),
              "12"
            ] }),
            /* @__PURE__ */ n.jsxs("button", { type: "button", "aria-label": "Repost demo", "aria-pressed": p, onClick: () => m(!p), children: [
              /* @__PURE__ */ n.jsx(yo, {}),
              p ? 9 : 8
            ] }),
            /* @__PURE__ */ n.jsxs("button", { type: "button", "aria-label": "Like post", "aria-pressed": a, onClick: () => s(!a), children: [
              /* @__PURE__ */ n.jsx(In, { fill: a ? "currentColor" : "none" }),
              a ? 85 : 84
            ] }),
            /* @__PURE__ */ n.jsxs("button", { type: "button", "aria-label": "Show exact view count", "aria-pressed": y, onClick: () => x(!y), children: [
              /* @__PURE__ */ n.jsx(vr, {}),
              y ? "1,284" : "1.3K"
            ] }),
            /* @__PURE__ */ n.jsx("span", { className: "post-buy", children: "Buy SOL" })
          ] }),
          /* @__PURE__ */ n.jsx("output", { role: "status", children: g })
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
          /* @__PURE__ */ n.jsx("div", { className: "coin-rain", children: Nd.map((b) => /* @__PURE__ */ n.jsx("div", { className: "drop", children: /* @__PURE__ */ n.jsx("svg", { viewBox: "0 0 48 48", fill: "currentColor", children: bm[b] }) }, b)) })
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
        /* @__PURE__ */ n.jsx("div", { "aria-hidden": "true", children: /* @__PURE__ */ n.jsx("div", { className: "feed-roll", children: [0, 1].map((b) => /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(dg, {}),
            " Trade"
          ] }),
          /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(ig, {}),
            " Write"
          ] }),
          /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(di, {}),
            " Watch"
          ] }),
          /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(l0, {}),
            " Explore"
          ] })
        ] }, b)) }) })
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
const jo = [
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
], Td = window.matchMedia("(max-width: 760px)");
function Fg(r) {
  return Td.addEventListener("change", r), () => Td.removeEventListener("change", r);
}
const Ug = [{ size: 84, start: 0, end: jo.length }], Hg = [
  { size: 46, start: 0, end: 4 },
  { size: 85, start: 4, end: jo.length }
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
  const r = A.useSyncExternalStore(Fg, () => Td.matches), i = r ? Ug : Hg;
  return /* @__PURE__ */ n.jsx("section", { className: "section wrap relay-networks", id: "networks", "aria-labelledby": "networks-title", children: /* @__PURE__ */ n.jsxs("div", { className: "relay-network-panel", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "section-copy relay-network-copy", children: [
      /* @__PURE__ */ n.jsx("h2", { id: "networks-title", children: "One platform. Many chains." }),
      /* @__PURE__ */ n.jsx("p", { children: "Follow markets and trade across chains from one account. Cross-chain swaps via Relay are planned for launch." })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "relay-network-art", role: "img", "aria-label": jo.map((a) => a.name).join(", "), children: [
      /* @__PURE__ */ n.jsx("div", { className: "relay-network-center", children: /* @__PURE__ */ n.jsx("img", { className: "mark", src: "eukleia-logo.jpg", alt: "Eukleia" }) }),
      i.map(({ size: a, start: s, end: c }, f) => {
        const p = jo.slice(s, c), m = {
          "--orbit-size": `${a}%`,
          "--orbit-duration": `${r ? 48 : 25 + f * 13}s`,
          "--orbit-direction": f === 0 ? "normal" : "reverse",
          "--orbit-counter-direction": f === 0 ? "reverse" : "normal"
        };
        return /* @__PURE__ */ n.jsx("div", { className: "relay-orbit", style: m, children: p.map((y, x) => {
          const g = 2 * Math.PI * x / p.length + 0.24 * f;
          return /* @__PURE__ */ n.jsx("div", { className: "relay-orbit-node", style: {
            left: `${50 + 50 * Math.cos(g)}%`,
            top: `${50 + 50 * Math.sin(g)}%`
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
}), Sm = [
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
    function a(s) {
      if (!s.shiftKey || s.ctrlKey || s.altKey || s.metaKey || s.repeat || s.isComposing || s.defaultPrevented || document.querySelector("dialog[open]") || s.target instanceof HTMLElement && (s.target.isContentEditable || s.target.closest("input,textarea,select")))
        return;
      const c = r.findIndex((f) => f.key && s.code === "Digit" + f.key);
      c < 0 || (s.preventDefault(), i(c));
    }
    return window.addEventListener("keydown", a), () => window.removeEventListener("keydown", a);
  }, [r, i]);
}
function Vg({
  presets: r,
  index: i,
  sell: a,
  close: s,
  save: c
}) {
  const f = A.useRef(null), [p, m] = A.useState(r), [y, x] = A.useState(i), [g, w] = A.useState(a ? "sell" : "buy"), k = p[y];
  A.useEffect(() => {
    f.current?.showModal();
  }, []);
  function b(K) {
    m(p.map((H, F) => F === y ? K : H));
  }
  const S = p.map((K) => K.key).filter(Boolean), E = new Set(S).size !== S.length, L = [
    ["priority", "Priority fee", "USDC"],
    ["tip", "Tip", "USDC"],
    ["slippage", "Max slippage", "%"]
  ], $ = p.flatMap(
    (K, H) => ["buy", "sell"].filter(
      (F) => L.some(([_]) => {
        const G = K[F][_];
        return !G || !Number.isFinite(+G) || +G < 0 || +G > (_ === "slippage" ? 99.99 : 1e4) || Math.abs(+G * 100 - Math.round(+G * 100)) > 1e-8;
      })
    ).map((F) => "P" + (H + 1) + " " + F)
  );
  return /* @__PURE__ */ n.jsx(
    "dialog",
    {
      className: "ed-editor",
      ref: f,
      "aria-label": "Trade presets",
      onClose: s,
      children: /* @__PURE__ */ n.jsxs(
        "form",
        {
          className: "ed-stack",
          onSubmit: (K) => {
            K.preventDefault(), !E && !$.length && c(p, y);
          },
          children: [
            /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
              /* @__PURE__ */ n.jsx("h2", { children: "Trade presets" }),
              /* @__PURE__ */ n.jsx("button", { type: "button", "aria-label": "Close settings", onClick: s, children: /* @__PURE__ */ n.jsx(Rt, {}) })
            ] }),
            /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: p.map((K, H) => /* @__PURE__ */ n.jsxs(
              "button",
              {
                type: "button",
                "aria-pressed": y === H,
                onClick: () => x(H),
                children: [
                  "P",
                  H + 1
                ]
              },
              H
            )) }),
            /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: ["buy", "sell"].map((K) => /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                "aria-pressed": K === g,
                onClick: () => w(K),
                children: K === "buy" ? "Buy" : "Sell"
              },
              K
            )) }),
            L.map(([K, H, F]) => /* @__PURE__ */ n.jsxs("label", { className: "ed-row", children: [
              H,
              /* @__PURE__ */ n.jsxs("span", { className: "ed-input", children: [
                /* @__PURE__ */ n.jsx(
                  "input",
                  {
                    "aria-label": H,
                    type: "number",
                    step: ".01",
                    min: "0",
                    max: K === "slippage" ? 99.99 : 1e4,
                    required: !0,
                    value: k[g][K],
                    onChange: (_) => b({
                      ...k,
                      [g]: { ...k[g], [K]: _.target.value }
                    })
                  }
                ),
                F
              ] })
            ] }, K)),
            /* @__PURE__ */ n.jsxs("label", { className: "ed-row", children: [
              "Shortcut",
              /* @__PURE__ */ n.jsxs(
                "select",
                {
                  value: k.key,
                  onChange: (K) => b({ ...k, key: K.target.value }),
                  children: [
                    /* @__PURE__ */ n.jsx("option", { value: "", children: "Off" }),
                    Array.from({ length: 9 }, (K, H) => /* @__PURE__ */ n.jsxs("option", { value: H + 1, children: [
                      "Shift + ",
                      H + 1
                    ] }, H))
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx("small", { children: "Shortcuts only select a preset. Fees are simulated in USDC. Slippage sets the minimum output preview." }),
            E && /* @__PURE__ */ n.jsx("span", { role: "alert", children: "Choose a different shortcut for each preset." }),
            $.length > 0 && /* @__PURE__ */ n.jsxs("span", { role: "alert", children: [
              "Check ",
              $.join(", "),
              ". Use non-negative values with up to two decimals. Slippage must be below 100%."
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
              /* @__PURE__ */ n.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => b({ ...k, [g]: Sm[y][g] }),
                  children: [
                    /* @__PURE__ */ n.jsx(ag, {}),
                    "Reset ",
                    g
                  ]
                }
              ),
              /* @__PURE__ */ n.jsxs(
                "button",
                {
                  className: "ed-primary",
                  disabled: E || !!$.length,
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
const Nl = (r) => Object.freeze(r());
function Zg(r) {
  return r instanceof Uint8Array || ArrayBuffer.isView(r) && r.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in r && r.BYTES_PER_ELEMENT === 1;
}
function gi(r) {
  if (!Zg(r))
    throw new TypeError("Uint8Array expected");
}
function Yg(r) {
  if (typeof r != "function")
    throw new TypeError("function expected");
  return !0;
}
function bo(r, i) {
  if (typeof i != "string")
    throw new TypeError(`${r}: string expected`);
  return !0;
}
function Em(r, i = "number") {
  if (typeof r != "number")
    throw new TypeError(`${i}: expected number, got ${typeof r}`);
  if (!Number.isSafeInteger(r))
    throw new RangeError(`${i}: expected safe integer, got ${r}`);
}
function Gg(...r) {
  const i = (f) => f, a = (f, p) => (m) => f(p(m)), s = r.map((f) => f.encode).reduceRight(a, i), c = r.map((f) => f.decode).reduce(a, i);
  return { encode: s, decode: c };
}
function Cm(...r) {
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
  for (let s = 0; s < i; s += id)
    a += String.fromCharCode.apply(null, r.subarray(s, s + id));
  return a;
}
function Nm(r) {
  if (Em(r), r <= 0 || r > 8)
    throw new RangeError("radix2: bits should be in (0..8]");
  const i = Xg[r] - 1;
  return {
    encode: (a) => {
      gi(a);
      const s = a.length, c = new Uint8Array(Math.ceil(s * 8 / r));
      let f = 0, p = 0, m = 0;
      for (let y = 0; y < s; )
        for (y + 2 < s ? (f = f << 24 | a[y] << 16 | a[y + 1] << 8 | a[y + 2], p += 24, y += 3) : (f = (f << 8 | a[y]) & 65535, p += 8, y++); p -= r, c[m++] = f >> p & i, !(p < r); )
          ;
      return p > 0 && (c[m] = f << r - p & i), c;
    },
    decode: (a) => {
      const s = a.length, c = new Uint8Array(Math.floor(s * r / 8));
      let f = 0, p = 0, m = 0;
      for (let y = 0; y < s; y++)
        for (f = (f << r | a[y]) & 65535, p += r; p >= 8; p -= 8)
          c[m++] = f >> p - 8 & 255;
      if (f = f << 8 - p & 255, p >= r)
        throw new Error("Excess padding");
      if (f > 0)
        throw new Error(`Non-zero padding: ${f}`);
      return c;
    }
  };
}
function Ud(r, i) {
  const a = r.length;
  if (a > 128)
    throw new Error("alphabet: max 128 letters");
  const s = new Uint8Array(a), c = new Int8Array(128).fill(-1);
  for (let f = 0; f < a; f++) {
    const p = r.charCodeAt(f);
    if (r.codePointAt(f) !== p || p > 127)
      throw new Error("alphabet: single-char ASCII letters only");
    s[f] = p, c[p] = f;
  }
  if (i !== void 0)
    for (const f of Object.keys(i)) {
      const p = f.charCodeAt(0), m = c[i[f].charCodeAt(0)];
      if (f.length !== 1 || p > 127 || m === void 0 || m === -1)
        throw new Error(`alphabet: invalid alias ${f}`);
      c[p] = m;
    }
  return {
    encode: (f) => {
      const p = new Uint8Array(f.length);
      for (let m = 0; m < f.length; m++) {
        const y = f[m], x = s[y];
        if (x === void 0)
          throw new Error(`alphabet.encode: invalid digit ${y}`);
        p[m] = x;
      }
      return Qg(p);
    },
    decode: (f) => {
      bo("decode", f);
      const p = f.length, m = new Uint8Array(p);
      for (let y = 0; y < p; y++) {
        const x = f.charCodeAt(y), g = x < 128 ? c[x] : -1;
        if (g === -1)
          throw new Error(`Unknown letter "${f[y]}". Allowed: ${r}`);
        m[y] = g;
      }
      return m;
    }
  };
}
function Jg(r, i = "=") {
  return Em(r), bo("padding", i), {
    encode(a) {
      for (; a.length * r % 8; )
        a += i;
      return a;
    },
    decode(a) {
      bo("decode", a);
      let s = a.length;
      if (s * r % 8)
        throw new Error("padding: invalid length");
      for (; s > 0 && a[s - 1] === i; s--)
        if ((s - 1) * r % 8 === 0)
          throw new Error("padding: excess padding");
      return a.slice(0, s);
    }
  };
}
const ex = typeof Uint8Array.from([]).toBase64 == "function" && typeof Uint8Array.fromBase64 == "function", tx = /[\t\n\f\r ]/, nx = (r, i) => {
  bo("base64", r);
  const a = "base64";
  if (r.length > 0 && tx.test(r))
    throw new Error("invalid base64");
  return Uint8Array.fromBase64(r, { alphabet: a, lastChunkHandling: "strict" });
}, rx = /* @__PURE__ */ Nl(() => Cm(Nm(6), Ud("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), Jg(6))), ho = /* @__PURE__ */ Nl(() => ex ? {
  encode(r) {
    return gi(r), r.toBase64();
  },
  decode(r) {
    return nx(r);
  }
} : rx), sx = 656356768, R1 = 65536, ox = 2048, ix = 4096, lx = (r, i) => ({
  encode: (a) => {
    gi(a);
    const s = a.length;
    if (s === 0)
      return new Uint8Array(0);
    if (s >= R1)
      throw new Error("invalid length");
    let c = 0;
    for (; c < s - 1 && a[c] === 0; )
      c++;
    const f = Math.ceil(s / 2), p = new Uint16Array(f), m = s & 1;
    m && (p[0] = a[0]);
    for (let S = m, E = m; S < s; S += 2, E++)
      p[E] = a[S] << 8 | a[S + 1];
    const y = [];
    let x = 0;
    for (; x < f; ) {
      let S = 0;
      for (let E = x; E < f; E++) {
        const L = S * 65536 + p[E], $ = Math.floor(L / i);
        S = L - $ * i, p[E] = $, $ === 0 && E === x && x++;
      }
      y.push(S);
    }
    const g = y.length - 1;
    let w = g * 5;
    for (let S = y[g]; w++, !(S < r); S = Math.floor(S / r))
      ;
    const k = new Uint8Array(c + w);
    let b = k.length - 1;
    for (let S = 0; S < g; S++) {
      let E = y[S];
      for (let L = 0; L < 5; L++)
        k[b--] = E % r, E = Math.floor(E / r);
    }
    for (let S = y[g]; b >= c; S = Math.floor(S / r))
      k[b--] = S % r;
    return k;
  },
  decode: (a) => {
    gi(a);
    const s = a.length;
    if (s === 0)
      return new Uint8Array(0);
    if (s >= R1)
      throw new Error("invalid length");
    let c = 0;
    for (; c < s - 1 && a[c] === 0; )
      c++;
    const f = new Uint16Array(Math.ceil(s * 6 / 16) + 1);
    let p = 0, m = 0, y = s % 5 || 5;
    for (; m < s; ) {
      let k = 0, b = 1;
      for (const E = m + y; m < E; m++) {
        const L = a[m];
        if (L >= r)
          throw new Error(`invalid integer: ${L}`);
        k = k * r + L, b *= r;
      }
      y = 5;
      let S = k;
      for (let E = 0; E < p; E++) {
        const L = f[E] * b + S;
        S = Math.floor(L / 65536), f[E] = L - S * 65536;
      }
      for (; S > 0; S = Math.floor(S / 65536))
        f[p++] = S % 65536;
    }
    const x = p === 0 ? 1 : p * 2 - (f[p - 1] < 256 ? 1 : 0), g = new Uint8Array(c + x);
    let w = g.length - 1;
    for (let k = 0; k < p; k++) {
      const b = f[k];
      g[w--] = b & 255, w >= c && (g[w--] = b >> 8);
    }
    return g;
  }
}), ax = (r, i) => {
  const a = Ud(i);
  return {
    encode(s) {
      if (gi(s), s.length > ox)
        throw new Error("invalid length");
      return a.encode(r.encode(s));
    },
    decode(s) {
      if (bo("baseN.decode", s), s.length > ix)
        throw new Error("invalid length");
      return r.decode(a.decode(s));
    }
  };
}, cx = /* @__PURE__ */ lx(58, sx), ux = (r) => ax(cx, r), Tm = /* @__PURE__ */ Nl(() => ux("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz")), dx = /* @__PURE__ */ Nl(() => Cm(
  Nm(4),
  // Case-insensitive decode via table aliases instead of a toLowerCase pass.
  Ud("0123456789abcdef", { A: "a", B: "b", C: "c", D: "d", E: "e", F: "f" }),
  Kg((r) => {
    if (bo("hex", r), r.length % 2 !== 0)
      throw new TypeError(`hex.decode: odd-length string (${r.length})`);
    return r;
  })
)), fx = /* Require both directions before enabling the native hex path so encode/decode stay symmetric. */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", hx = {
  // Keep local type guards so the native path preserves library-level input errors.
  // Native toHex emits lowercase hex, matching the fallback alphabet and Node's hex strings.
  encode(r) {
    return gi(r), r.toHex();
  },
  // Native fromHex accepts either hex case and rejects odd-length / non-hex syntax.
  decode(r) {
    return bo("hex", r), Uint8Array.fromHex(r);
  }
}, px = /* @__PURE__ */ Nl(() => fx ? hx : dx);
function ci(r) {
  const i = r.trim();
  if (/^0x[0-9a-f]{40}$/i.test(i)) return i;
  if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(i)) return "";
  const a = Tm.decode(i);
  return a.length === 32 || a.length === 25 && i.startsWith("T") ? i : "";
}
function mx({
  query: r,
  network: i
}) {
  const [a, s] = A.useState(""), [c, f] = A.useState(""), [p, m] = A.useState([]), [y, x] = A.useState(""), g = A.useRef(null), w = a || ci(r), k = c || w, [b, S] = A.useState("");
  A.useEffect(() => {
    ci(r) && s(ci(r));
  }, [r]), A.useEffect(() => {
    function H(ie) {
      if (!(ie.target instanceof HTMLElement) || !ie.target.closest(".ed") || ie.target.closest(".ed-keys, input[type=password]") || ie.type === "paste" && !ie.target.matches(".ed-head input[type=search]"))
        return;
      const q = ie.type === "paste" ? ie.clipboardData?.getData("text/plain") : window.getSelection()?.toString();
      s(ci(q || ""));
    }
    function F() {
      s("");
    }
    let _ = !0;
    async function G() {
      try {
        if ((await navigator.permissions.query({
          name: "clipboard-read"
        })).state !== "granted" || !_ || !document.hasFocus())
          return;
        const q = ci(await navigator.clipboard.readText());
        _ && document.hasFocus() && q && s(q);
      } catch {
      }
    }
    return G(), window.addEventListener("focus", G), document.addEventListener("paste", H), document.addEventListener("copy", H), window.addEventListener("blur", F), () => {
      _ = !1, window.removeEventListener("focus", G), document.removeEventListener("paste", H), document.removeEventListener("copy", H), window.removeEventListener("blur", F);
    };
  }, []), A.useEffect(() => {
    if (m([]), !k) return;
    x("Looking up token…");
    const H = new AbortController(), F = setTimeout(() => H.abort(), 9e3);
    let _ = !0;
    async function G() {
      try {
        const q = await fetch(
          "https://api.dexscreener.com/latest/dex/search?q=" + encodeURIComponent(k),
          { signal: H.signal, referrerPolicy: "no-referrer" }
        );
        if (!q.ok) throw Error();
        const ee = await q.json();
        if (!_) return;
        const z = (de) => k.startsWith("0x") ? de.toLowerCase() : de, Z = (ee.pairs || []).filter(
          (de) => de.baseToken?.address && z(de.baseToken.address) === z(k) && /^[a-z0-9-]+$/i.test(de.chainId) && /^[a-z0-9_-]+$/i.test(de.pairAddress)
        ).sort(
          (de, ce) => (ce.liquidity?.usd || 0) - (de.liquidity?.usd || 0)
        );
        m(
          Z.filter(
            (de, ce) => Z.findIndex((I) => I.chainId === de.chainId) === ce && (!i || i === de.chainId)
          )
        ), x("No matching token on the selected networks.");
      } catch {
        _ && x("Could not load market data. Try again later.");
      } finally {
        clearTimeout(F);
      }
    }
    const ie = setTimeout(G, 180);
    return () => {
      clearTimeout(ie), _ = !1, H.abort(), clearTimeout(F);
    };
  }, [k, i]);
  const E = p[0], L = E?.info?.imageUrl, $ = L && /^https:\/\/([a-z0-9-]+\.)*dexscreener\.com\//i.test(L) ? L : k === "So11111111111111111111111111111111111111112" ? "network-marks/solana.png" : "";
  async function K() {
    try {
      const H = ci(await navigator.clipboard.readText());
      if (H) {
        s(H);
        return;
      }
      x(
        "No supported address found. Paste a token address into search."
      );
    } catch {
      x(
        "Clipboard access unavailable. Paste a token address into search."
      );
    }
    g.current?.showModal();
  }
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsxs(
      "button",
      {
        className: "ed-ca",
        title: w ? (E?.baseToken.name || "Token") + " · " + w : "Read a token address from your clipboard",
        onClick: () => {
          if (!w) {
            K();
            return;
          }
          f(w), g.current?.showModal();
        },
        children: [
          $ && b !== $ ? /* @__PURE__ */ n.jsx(
            "img",
            {
              src: $,
              alt: "",
              referrerPolicy: "no-referrer",
              onError: () => S($)
            }
          ) : E ? /* @__PURE__ */ n.jsx("b", { children: E.baseToken.symbol.slice(0, 1) }) : /* @__PURE__ */ n.jsx(Gy, {}),
          /* @__PURE__ */ n.jsx("span", { children: w ? E?.baseToken.name || w.slice(0, 4) + "…" + w.slice(-4) : "Paste CA" })
        ]
      }
    ),
    /* @__PURE__ */ n.jsx("dialog", { ref: g, "aria-label": "Token lookup", onClose: () => f(""), children: /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
        /* @__PURE__ */ n.jsx("b", { children: "Token lookup" }),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-label": "Close token",
            onClick: () => g.current?.close(),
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
              /* @__PURE__ */ n.jsx(Sd, {})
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
function xx(r, i, a, s) {
  const c = yx(a), f = gx(a);
  r.setUint32(i, s ? f : c, s), r.setUint32(i + 4, s ? c : f, s);
}
function dc(r) {
  return r instanceof Uint8Array || ArrayBuffer.isView(r) && r.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in r && r.BYTES_PER_ELEMENT === 1;
}
const xl = (r) => r ? `"${r}" ` : "";
function Mn(r, i = "") {
  if (typeof r != "number")
    throw new TypeError(xl(i) + "expected number, got " + typeof r);
  if (!Number.isSafeInteger(r) || r < 0)
    throw new RangeError(xl(i) + "expected integer >= 0, got " + r);
  return r;
}
function Hd(r, i = "outputLen") {
  if (Mn(r, i), r >= 2 ** 29)
    throw new RangeError(xl(i) + "expected fewer than 2^29 bytes");
  return r;
}
function Mm(r, i = "") {
  if (typeof r != "boolean")
    throw new TypeError(xl(i) + "expected boolean, got type=" + typeof r);
  return r;
}
function Dt(r, i, a = "") {
  if (dc(r) && (i === void 0 || r.length === i))
    return r;
  i !== void 0 && Mn(i, "length");
  const s = dc(r), c = i !== void 0 ? ` of length ${i}` : "", f = s ? `length=${r.length}` : `type=${typeof r}`, p = xl(a) + "expected Uint8Array" + c + ", got " + f;
  throw s ? new RangeError(p) : new TypeError(p);
}
function qd(r) {
  if (typeof r != "function" || typeof r.create != "function")
    throw new TypeError("expected hash wrapped by utils.createHasher");
  if (Object.prototype.hasOwnProperty.call(r, "tupleMode") && r.tupleMode)
    throw new TypeError("expected a byte-stream hash");
  if (Mn(r.outputLen), Mn(r.blockLen), r.outputLen < 1 || r.blockLen < 1)
    throw new Error("hash blockLen / outputLen must be >= 1");
}
function hl(r, i = !0) {
  if (i !== !0 && i !== !1)
    throw new TypeError('"checkFinished" expected boolean, got type=' + typeof i);
  if (r.destroyed)
    throw new Error("hash was destroyed");
  if (i && r.finished)
    throw new Error("digest() was already called");
}
function Lm(r, i) {
  Dt(r, void 0, "output");
  const a = i.outputLen;
  if (!(r.length >= a))
    throw new RangeError('"output" expected length >= ' + a);
}
function vx(r) {
  return new Int32Array(r.buffer, r.byteOffset, Math.floor(r.byteLength / 4));
}
function xi(...r) {
  for (let i = 0; i < r.length; i++)
    r[i].fill(0);
}
function A1(r) {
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
const _1 = wx ? (r) => r : jx, Rm = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", bx = /* @__PURE__ */ Array.from({ length: 256 }, (r, i) => i.toString(16).padStart(2, "0"));
function xc(r) {
  if (Dt(r), Rm)
    return r.toHex();
  const i = [];
  let a = "";
  for (const s of r)
    i.push(bx[s]), i.length === 4096 && (a += i.join(""), i.length = 0);
  return a + i.join("");
}
function z1(r) {
  return r >= 48 && r <= 57 ? r - 48 : r >= 65 && r <= 70 ? r - 55 : r >= 97 && r <= 102 ? r - 87 : void 0;
}
function Am(r) {
  if (typeof r != "string")
    throw new TypeError("hex string expected, got " + typeof r);
  if (Rm)
    try {
      return Uint8Array.fromHex(r);
    } catch (c) {
      throw c instanceof SyntaxError ? new RangeError(c.message) : c;
    }
  const i = r.length, a = i / 2;
  if (i % 2)
    throw new RangeError("hex string expected, got unpadded hex of length " + i);
  const s = new Uint8Array(a);
  for (let c = 0, f = 0; c < a; c++, f += 2) {
    const p = z1(r.charCodeAt(f)), m = z1(r.charCodeAt(f + 1));
    if (p === void 0 || m === void 0) {
      const y = r[f] + r[f + 1];
      throw new RangeError('hex string expected, got non-hex character "' + y + '" at index ' + f);
    }
    s[c] = p * 16 + m;
  }
  return s;
}
function $d(...r) {
  let i = 0;
  for (let s = 0; s < r.length; s++) {
    const c = r[s];
    Dt(c), i += c.length;
  }
  const a = new Uint8Array(i);
  for (let s = 0, c = 0; s < r.length; s++) {
    const f = r[s];
    a.set(f, c), c += f.length;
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
    throw i && xi(i), r.destroy(), a;
  }
}
function _m(r, i, a, s = !1) {
  const c = Uint8Array.prototype, f = Object.getPrototypeOf, p = ArrayBuffer.isView, m = Object.prototype.hasOwnProperty, y = Object.getOwnPropertyDescriptor(f(c), Symbol.toStringTag).get;
  return Object.freeze(Object.assign((g, w) => (
    // These intrinsic checks cannot invoke input-controlled code: Proxies fail isView before
    // getPrototypeOf, while subclasses, Buffer, cross-realm views, and forged metadata stay on the
    // stateful path. Passing all checks guarantees a plain Uint8Array, so abytes(msg) is skipped.
    s && w !== void 0 || !p(g) || f(g) !== c || y.call(g) !== "Uint8Array" || m.call(g, "length") || m.call(g, "buffer") || m.call(g, "byteOffset") || m.call(g, "byteLength") || g.length > i ? r(g, w) : a(g, g.length)
  ), r));
}
function Cx(r, i, a) {
  const s = i(void 0);
  return r.outputLen = s.outputLen, r.blockLen = s.blockLen, r.canXOF = s.canXOF, r.create = (c) => i(c), a && Object.assign(r, a), Object.freeze(r);
}
function zm(r, i) {
  return Cx((s, c) => {
    const f = r(c);
    try {
      return f.update(s).digest();
    } catch (p) {
      throw f.destroy(), p;
    }
  }, r, i);
}
function Bm(r = 32) {
  Mn(r, "bytesLength");
  const i = typeof globalThis == "object" ? globalThis.crypto : null;
  if (typeof i?.getRandomValues != "function")
    throw new Error("crypto.getRandomValues must be defined");
  if (r > 65536)
    throw new RangeError(`"bytesLength" expected <= 65536, got ${r}`);
  return i.getRandomValues(new Uint8Array(r));
}
const Pm = (r) => ({
  // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
  // Larger suffix values would need base-128 OID encoding and a different length byte.
  oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, r])
});
class Dm {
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
  constructor(i, a, s, c) {
    Mn(i, "blockLen"), Mn(a, "outputLen"), Mn(s, "padOffset"), Mm(c, "isLE"), this.blockLen = i, this.outputLen = a, this.padOffset = s, this.isLE = c, this.buffer = new Uint8Array(i), this.view = A1(this.buffer);
  }
  update(i) {
    hl(this), Dt(i);
    const { view: a, buffer: s, blockLen: c } = this, f = i.length;
    let p = !1;
    for (let m = 0; m < f; ) {
      const y = Math.min(c - this.pos, f - m);
      if (y === c) {
        if (f - m < 2 * c && i.byteLength - m >= c) {
          s.set(f === c ? i : i.subarray(m, m + c)), this.process(a, 0), s.fill(0), m += c, p = !0;
          continue;
        }
        const x = A1(i);
        for (; c <= f - m; m += c)
          this.process(x, m);
        p = !0;
        continue;
      }
      s.set(m === 0 && y === f ? i : i.subarray(m, m + y), this.pos), this.pos += y, m += y, this.pos === c && (this.process(a, 0), this.pos = 0, p = !0);
    }
    return this.length += i.length, p && this.roundClean(), this;
  }
  digestInto(i) {
    hl(this), Lm(i, this), this.finished = !0;
    const { buffer: a, view: s, blockLen: c, isLE: f } = this;
    let { pos: p } = this;
    a[p++] = 128, a.fill(0, p), this.padOffset > c - p && (this.process(s, 0), a.fill(0)), xx(s, c - 8, this.length * 8, f), this.process(s, 0), this.roundClean();
    const m = this.outputLen, y = m / 4, x = this.get();
    if (m % 4 || y > x.length)
      throw new Error("invalid outputLen");
    for (let g = 0, w = 0; g < y; g++, w += 4) {
      const k = x[g];
      f ? (i[w] = k, i[w + 1] = k >>> 8, i[w + 2] = k >>> 16, i[w + 3] = k >>> 24) : (i[w] = k >>> 24, i[w + 1] = k >>> 16, i[w + 2] = k >>> 8, i[w + 3] = k);
    }
  }
  digest() {
    const { buffer: i, outputLen: a } = this;
    this.digestInto(i);
    const s = i.slice(0, a);
    return this.destroy(), s;
  }
  _cloneIntoMeta(i) {
    const { buffer: a, length: s, finished: c, destroyed: f, pos: p } = this;
    return i.destroyed = f, i.finished = c, i.length = s, i.pos = p, p && i.buffer.set(a), i;
  }
  clone() {
    return this._cloneInto();
  }
}
function Om(r, i, a) {
  let s = 0;
  for (let c = 2, f = 0; f < r.length; c++) {
    let p = 2;
    for (; c % p; )
      p++;
    if (p === c) {
      const m = i(c) % 1 * 4294967296 | 0;
      r[f++] = m, s = (s << 5) - s + m | 0;
    }
  }
  if (s !== a)
    throw new Error("invalid SHA2 constants");
  return r;
}
const Im = /* @__PURE__ */ Om(
  /* @__PURE__ */ new Uint32Array(8),
  Math.sqrt,
  -1516613119
), Fm = /* @__PURE__ */ Uint32Array.from([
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
]), B1 = /* @__PURE__ */ Om(
  /* @__PURE__ */ new Int32Array(64),
  Math.cbrt,
  -366505483
), oc = /* @__PURE__ */ new Int32Array(/* @__PURE__ */ new ArrayBuffer(64));
let ld = !1;
function Um(r, i, a) {
  r[i] = a >>> 24, r[i + 1] = a >>> 16, r[i + 2] = a >>> 8, r[i + 3] = a;
}
const Nx = /* @__PURE__ */ new Int32Array(8);
function Hm(r, i) {
  let a = r[0], s = r[1], c = r[2], f = r[3], p = r[4], m = r[5], y = r[6], x = r[7], g = 0, w = 0;
  for (let k = 0; k < 64; k += 2) {
    const b = k & 15;
    let S = i[b];
    if (k >= 16) {
      const $ = i[b + 1 & 15], K = i[b + 14 & 15];
      S = (S + (($ >>> 7 | $ << 25) ^ ($ >>> 18 | $ << 14) ^ $ >>> 3) | 0) + (i[b + 9 & 15] + ((K >>> 17 | K << 15) ^ (K >>> 19 | K << 13) ^ K >>> 10) | 0) | 0, i[b] = S;
    }
    g = ((x + B1[k] | 0) + S | 0) + (y ^ p & (m ^ y)) | 0, g = g + ((p >>> 6 | p << 26) ^ (p >>> 11 | p << 21) ^ (p >>> 25 | p << 7)) | 0, w = ((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + (a & s ^ c & (a ^ s)) | 0, x = y, y = m, m = p, p = f + g | 0, f = c, c = s, s = a, a = g + w | 0;
    const E = k + 1 & 15;
    let L = i[E];
    if (k >= 16) {
      const $ = i[E + 1 & 15], K = i[E + 14 & 15];
      L = (L + (($ >>> 7 | $ << 25) ^ ($ >>> 18 | $ << 14) ^ $ >>> 3) | 0) + (i[E + 9 & 15] + ((K >>> 17 | K << 15) ^ (K >>> 19 | K << 13) ^ K >>> 10) | 0) | 0, i[E] = L;
    }
    g = ((x + B1[k + 1] | 0) + L | 0) + (y ^ p & (m ^ y)) | 0, g = g + ((p >>> 6 | p << 26) ^ (p >>> 11 | p << 21) ^ (p >>> 25 | p << 7)) | 0, w = ((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + (a & s ^ c & (a ^ s)) | 0, x = y, y = m, m = p, p = f + g | 0, f = c, c = s, s = a, a = g + w | 0;
  }
  r[0] = a + r[0] | 0, r[1] = s + r[1] | 0, r[2] = c + r[2] | 0, r[3] = f + r[3] | 0, r[4] = p + r[4] | 0, r[5] = m + r[5] | 0, r[6] = y + r[6] | 0, r[7] = x + r[7] | 0;
}
function Tx(r, i, a, s, c, f) {
  f.set(a);
  for (let m = 0; ; m += 64) {
    const y = Math.min(64, Math.max(0, i - m));
    let x = 0;
    for (; x + 4 <= y; x += 4) {
      const b = m + x;
      c[x >>> 2] = r[b] << 24 | r[b + 1] << 16 | r[b + 2] << 8 | r[b + 3];
    }
    for (let b = x >>> 2; b < 16; b++)
      c[b] = 0;
    let g = 0, w = 24;
    for (; x < y; x++, w -= 8)
      g |= r[m + x] << w;
    i >= m && y < 64 && (c[x >>> 2] = g | 128 << w);
    const k = i - m < 56;
    if (k && (c[15] = i * 8), Hm(f, c), k)
      break;
  }
  const p = new Uint8Array(s);
  for (let m = 0; m < s; m += 4)
    Um(p, m, f[m >>> 2]);
  return p;
}
function Mx(r, i, a, s) {
  const c = !ld, f = c ? oc : new Int32Array(16), p = c ? Nx : new Int32Array(8);
  c && (ld = !0);
  try {
    return Tx(r, i, a, s, f, p);
  } finally {
    for (let m = 0; m < 16; m++)
      f[m] = 0;
    for (let m = 0; m < 8; m++)
      p[m] = 0;
    c && (ld = !1);
  }
}
function Lx(r, i) {
  const a = r.outputLen;
  return _m(r, 119, (s, c) => Mx(s, c, i, a));
}
class Rx extends Dm {
  // Chaining value in one Int32Array(8), updated in place by the shared sha256Compress().
  S;
  constructor(i, a) {
    super(64, i, 8, !1);
    const s = new Int32Array(8);
    s.set(a), this.S = s;
  }
  get() {
    return this.S;
  }
  _cloneInto(i) {
    return (i ||= new this.constructor()).S.set(this.S), this._cloneIntoMeta(i);
  }
  process(i, a) {
    for (let s = 0; s < 16; s++, a += 4)
      oc[s] = i.getInt32(a, !1);
    Hm(this.S, oc);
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
class Ax extends Rx {
  constructor() {
    super(32, Im);
  }
}
const P1 = /* @__PURE__ */ (() => {
  const r = new Uint32Array(160), i = BigInt, a = i(2), s = i(3), c = i(2 ** 32);
  for (let f = 2, p = 0; p < 160; f++) {
    let m = 2;
    for (; f % m; )
      m++;
    if (m < f)
      continue;
    const y = i(f) << i(192);
    let x = i(Math.ceil(Math.cbrt(f) * 2 ** 40)) << i(24), g;
    do
      g = x, x = (a * g + y / (g * g)) / s;
    while (x < g);
    r[p++] = Number(g / c), r[p++] = Number(g % c);
  }
  return r;
})(), ic = /* @__PURE__ */ new Uint32Array(16), lc = /* @__PURE__ */ new Uint32Array(16), _x = /* @__PURE__ */ new Int32Array(16);
let ad = !1;
function qm(r, i, a) {
  let s = r[0] | 0, c = r[1] | 0, f = r[2] | 0, p = r[3] | 0, m = r[4] | 0, y = r[5] | 0, x = r[6] | 0, g = r[7] | 0, w = r[8] | 0, k = r[9] | 0, b = r[10] | 0, S = r[11] | 0, E = r[12] | 0, L = r[13] | 0, $ = r[14] | 0, K = r[15] | 0;
  for (let F = 0; F < 80; F++) {
    const _ = F & 15;
    if (F >= 16) {
      const R = i[_ + 1 & 15], W = a[_ + 1 & 15], O = i[_ + 14 & 15], V = a[_ + 14 & 15], J = R >>> 1 ^ W << 31 ^ R >>> 8 ^ W << 24 ^ R >>> 7, C = R << 31 ^ W >>> 1 ^ R << 24 ^ W >>> 8 ^ R << 25 ^ W >>> 7, T = O >>> 19 ^ V << 13 ^ O << 3 ^ V >>> 29 ^ O >>> 6, N = O << 13 ^ V >>> 19 ^ O >>> 29 ^ V << 3 ^ O << 26 ^ V >>> 6, B = a[_ + 9 & 15] + a[_] + (C >>> 0) + (N >>> 0);
      i[_] = i[_ + 9 & 15] + i[_] + J + T + (B / 2 ** 32 | 0), a[_] = B;
    }
    const G = w >>> 14 ^ k << 18 ^ w >>> 18 ^ k << 14 ^ w << 23 ^ k >>> 9, ie = w << 18 ^ k >>> 14 ^ w << 14 ^ k >>> 18 ^ w >>> 9 ^ k << 23, q = (K >>> 0) + P1[2 * F + 1] + a[_] + ((L ^ k & (S ^ L)) >>> 0) + (ie >>> 0), ee = $ + P1[2 * F] + i[_] + (E ^ w & (b ^ E)) + G, z = s >>> 28 ^ c << 4 ^ s << 30 ^ c >>> 2 ^ s << 25 ^ c >>> 7, Y = s << 4 ^ c >>> 28 ^ s >>> 2 ^ c << 30 ^ s >>> 7 ^ c << 25, Z = s & f ^ m & (s ^ f), de = c & p ^ y & (c ^ p);
    $ = E, K = L, E = b, L = S, b = w, S = k;
    const ce = (g >>> 0) + q;
    w = x + ee + (ce / 2 ** 32 | 0) | 0, k = ce | 0, x = m, g = y, m = f, y = p, f = s, p = c;
    const I = q + (Y >>> 0) + (de >>> 0);
    s = ee + z + Z + (I / 2 ** 32 | 0) | 0, c = I | 0;
  }
  let H = (r[1] >>> 0) + (c >>> 0);
  r[0] += s + (H / 2 ** 32 | 0), r[1] = H, H = (r[3] >>> 0) + (p >>> 0), r[2] += f + (H / 2 ** 32 | 0), r[3] = H, H = (r[5] >>> 0) + (y >>> 0), r[4] += m + (H / 2 ** 32 | 0), r[5] = H, H = (r[7] >>> 0) + (g >>> 0), r[6] += x + (H / 2 ** 32 | 0), r[7] = H, H = (r[9] >>> 0) + (k >>> 0), r[8] += w + (H / 2 ** 32 | 0), r[9] = H, H = (r[11] >>> 0) + (S >>> 0), r[10] += b + (H / 2 ** 32 | 0), r[11] = H, H = (r[13] >>> 0) + (L >>> 0), r[12] += E + (H / 2 ** 32 | 0), r[13] = H, H = (r[15] >>> 0) + (K >>> 0), r[14] += $ + (H / 2 ** 32 | 0), r[15] = H;
}
function D1(r, i, a) {
  if (a + 4 <= i)
    return r[a] << 24 | r[a + 1] << 16 | r[a + 2] << 8 | r[a + 3];
  let s = 0;
  for (let c = 0; c < 4 && a + c <= i; c++)
    s |= (a + c < i ? r[a + c] : 128) << 24 - 8 * c;
  return s;
}
function zx(r, i, a, s, c, f, p) {
  c.set(a);
  const m = i < 112 ? 128 : 256;
  for (let x = 0; x < m; x += 128) {
    for (let g = 0; g < 16; g++)
      f[g] = D1(r, i, x + g * 8), p[g] = D1(r, i, x + g * 8 + 4);
    x + 128 === m && (p[15] = i * 8), qm(c, f, p);
  }
  const y = new Uint8Array(s);
  for (let x = 0; x < s; x += 4)
    Um(y, x, c[x >>> 2]);
  return y;
}
function Bx(r, i, a, s) {
  const c = !ad, f = c ? _x : new Int32Array(16), p = c ? ic : new Uint32Array(16), m = c ? lc : new Uint32Array(16);
  c && (ad = !0);
  try {
    return zx(r, i, a, s, f, p, m);
  } finally {
    xi(f, p, m), c && (ad = !1);
  }
}
function Px(r, i) {
  const a = r.outputLen;
  return _m(r, 239, (s, c) => Bx(s, c, i, a));
}
class Dx extends Dm {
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
    for (let s = 0; s < 16; s++, a += 8)
      ic[s] = i.getUint32(a), lc[s] = i.getUint32(a + 4);
    qm(this.S, ic, lc);
  }
  roundClean() {
    xi(ic, lc);
  }
  destroy() {
    this.destroyed = !0, xi(this.buffer, this.S);
  }
}
class Ox extends Dx {
  constructor() {
    super(64, Fm);
  }
}
const Ix = /* @__PURE__ */ Lx(
  /* @__PURE__ */ zm(() => new Ax(), /* @__PURE__ */ Pm(1)),
  Im
), $m = /* @__PURE__ */ Px(
  /* @__PURE__ */ zm(() => new Ox(), /* @__PURE__ */ Pm(3)),
  Fm
);
function Wm(r, i, a = () => {
}) {
  if (!Array.isArray(r))
    throw new TypeError(`"${i}" expected array, got type=${typeof r}`);
  for (let s = 0; s < r.length; s++)
    a(r[s], `${i}[${s}]`);
  return r;
}
const yt = (r, i, a) => Dt(r, i, a), Tl = Mn;
function Fx(r, i = "") {
  if (typeof r != "string") {
    const a = i && `"${i}" `;
    throw new TypeError(a + "expected string, got type=" + typeof r);
  }
  return r;
}
function hi(r, i = "object") {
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
    for (let s = Object.getPrototypeOf(a); s !== null; s = Object.getPrototypeOf(s))
      if (O1(s, i)) {
        if (s === Object.prototype)
          return;
        throw new TypeError(`param "${String(i)}" is invalid: expected own property`);
      }
  }
}
function pl(r, i) {
  if (typeof r != "function")
    throw new TypeError(`"${i}" is invalid: expected function, got ${typeof r}`);
  return r;
}
const Wd = xc, Fr = (...r) => $d(...r), fc = (r) => Am(r), Ml = dc, Ll = (r) => Bm(r), hc = /* @__PURE__ */ BigInt(0), I1 = /* @__PURE__ */ BigInt(1), Ux = (r) => r ? `"${r}" ` : "";
function fn(r, i = "") {
  if (typeof r != "boolean")
    throw new TypeError(Ux(i) + "expected boolean, got type=" + typeof r);
  return r;
}
function Vd(r) {
  if (typeof r == "bigint") {
    if (!go(r))
      throw new RangeError("positive bigint expected, got " + r);
  } else
    Tl(r);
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
function Vm(r) {
  if (typeof r != "string")
    throw new TypeError("hex string expected, got " + typeof r);
  return r === "" ? hc : BigInt("0x" + r);
}
function vi(r) {
  return Vm(xc(r));
}
function vl(r) {
  return Vm(xc(po(Dt(r)).reverse()));
}
function Zd(r, i) {
  if (Mn(i), i === 0)
    throw new Error("zero output length is invalid");
  r = Vd(r);
  const a = i * 2, s = r.toString(16);
  if (s.length > a)
    throw new RangeError("number is too large");
  return Am(s.padStart(a, "0"));
}
function Zm(r, i) {
  return Zd(r, i).reverse();
}
function po(r) {
  return Uint8Array.from(yt(r));
}
function go(r) {
  return typeof r == "bigint" && hc <= r;
}
function Ym(r, i, a) {
  return go(r) && go(i) && go(a) && i <= r && r < a;
}
function mc(r, i, a, s) {
  if (!Ym(i, a, s))
    throw new RangeError("expected valid " + r + ": " + a + " <= n < " + s + ", got " + i);
}
function Yd(r) {
  if (r < hc)
    throw new Error("expected non-negative bigint, got " + r);
  return r === hc ? 0 : r.toString(2).length;
}
const Gd = (r) => (Tl(r, "n"), (I1 << BigInt(r)) - I1);
function Hx(r, i, a) {
  if (Mn(r, "hashLen"), Mn(i, "qByteLen"), typeof a != "function")
    throw new TypeError("hmacFn must be a function");
  const s = (L) => new Uint8Array(L), c = Uint8Array.of(), f = Uint8Array.of(0), p = Uint8Array.of(1), m = 1e3;
  let y = s(r), x = s(r), g = 0;
  const w = () => {
    y.fill(1), x.fill(0), g = 0;
  }, k = (...L) => a(x, Fr(y, ...L)), b = (L = c) => {
    x = k(f, L), y = k(), L.length !== 0 && (x = k(p, L), y = k());
  }, S = () => {
    if (g++ >= m)
      throw new Error("drbg: tried max amount of iterations");
    let L = 0;
    const $ = [];
    for (; L < i; ) {
      y = k();
      const K = y.slice();
      $.push(K), L += y.length;
    }
    return Fr(...$);
  };
  return (L, $) => {
    w(), b(L);
    let K;
    for (; (K = $(S())) === void 0; )
      b();
    return w(), K;
  };
}
function nr(r, i = {}, a = {}, s = "object") {
  hi(r, s), hi(i, "fields"), hi(a, "optFields");
  function c(p, m, y) {
    const x = s === "object" ? `param "${String(p)}"` : `"${s}.${String(p)}"`;
    let g;
    if (!y && m === "function")
      g = r[p];
    else
      try {
        g = ot(r, p);
      } catch {
        throw new TypeError(`${x} is invalid: expected own property`);
      }
    if (y && g === void 0)
      return;
    const w = typeof g;
    if (w !== m || g === null)
      throw new TypeError(`${x} is invalid: expected ${m}, got ${w}`);
  }
  const f = (p, m) => Object.entries(p).forEach(([y, x]) => c(y, x, m));
  f(i, !1), f(a, !0);
}
const $t = /* @__PURE__ */ BigInt(0), ht = /* @__PURE__ */ BigInt(1), Fs = /* @__PURE__ */ BigInt(2), Gm = /* @__PURE__ */ BigInt(3), Kd = /* @__PURE__ */ BigInt(4), Km = /* @__PURE__ */ BigInt(5), qx = /* @__PURE__ */ BigInt(7), Xm = /* @__PURE__ */ BigInt(8), $x = /* @__PURE__ */ BigInt(9), Wx = /* @__PURE__ */ BigInt(15), Qm = /* @__PURE__ */ BigInt(16), Vx = /* @__PURE__ */ BigInt("0x10000000000000000");
function At(r, i) {
  if (i <= $t)
    throw new Error("mod: expected positive modulus, got " + i);
  const a = r % i;
  return a >= $t ? a : i + a;
}
function Jm(r, i, a) {
  if (a <= ht)
    throw new Error("pow: expected modulus > 1, got " + a);
  if (typeof i != "bigint")
    throw new TypeError("invalid exponent: expected bigint, got " + typeof i);
  if (i < $t)
    throw new Error("invalid exponent, negatives unsupported");
  if (i === $t)
    return ht;
  if (i === ht)
    return r;
  let s = r % a;
  if (s < $t && (s += a), i < Vx) {
    let m = ht;
    for (; i > $t; )
      i & ht && (m = m * s % a), s = s * s % a, i >>= ht;
    return m;
  }
  const c = [];
  for (; i > $t; )
    c.push(Number(i & Wx)), i >>= Kd;
  const f = new Array(16);
  f[0] = ht, f[1] = s;
  for (let m = 2; m < 16; m++)
    f[m] = f[m - 1] * s % a;
  let p = f[c[c.length - 1]];
  for (let m = c.length - 2; m >= 0; m--) {
    p = p * p % a, p = p * p % a, p = p * p % a, p = p * p % a;
    const y = c[m];
    y !== 0 && (p = p * f[y] % a);
  }
  return p;
}
function Lt(r, i, a) {
  if (a <= ht)
    throw new Error("pow2: expected modulus > 1, got " + a);
  if (i < $t)
    throw new Error("pow2: expected non-negative exponent, got " + i);
  let s = r;
  for (; i-- > $t; )
    s *= s, s %= a;
  return s;
}
function F1(r, i) {
  if (r === $t)
    throw new Error("invert: expected non-zero number");
  if (i <= ht)
    throw new Error("invert: expected modulus > 1, got " + i);
  let a = At(r, i), s = i, c = $t, f = ht;
  for (; a !== $t; ) {
    const m = s / a, y = s - a * m, x = c - f * m;
    s = a, a = y, c = f, f = x;
  }
  if (s !== ht)
    throw new Error("invert: does not exist");
  return At(c, i);
}
function Zx(r, i) {
  if (i <= ht)
    throw new Error("invertCt: expected prime modulus > 1, got " + i);
  const a = At(r, i);
  if (a === $t)
    throw new Error("invertCt: expected non-zero number");
  const s = Jm(a, i - Fs, i);
  if (At(a * s, i) !== ht)
    throw new Error("invertCt: does not exist");
  return s;
}
function Xd(r, i, a) {
  const s = r;
  if (!s.eql(s.sqr(i), a))
    throw new Error("Cannot find square root");
}
function Qd(r, i) {
  if ((r & ht) === $t)
    throw new Error(i + ": expected odd modulus, got " + r);
}
function e2(r, i) {
  const a = r, s = (a.ORDER + ht) / Kd, c = a.pow(i, s);
  return Xd(a, c, i), c;
}
function Yx(r, i) {
  const a = r, s = (a.ORDER - Km) / Xm, c = a.mul(i, Fs), f = a.pow(c, s), p = a.mul(i, f), m = a.mul(a.mul(p, Fs), f), y = a.mul(p, a.sub(m, a.ONE));
  return Xd(a, y, i), y;
}
function Gx(r) {
  const i = vc(r), a = t2(r), s = a(i, i.neg(i.ONE)), c = a(i, s), f = a(i, i.neg(s)), p = (r + qx) / Qm;
  return ((m, y) => {
    const x = m;
    let g = x.pow(y, p), w = x.mul(g, s);
    const k = x.mul(g, c), b = x.mul(g, f), S = x.eql(x.sqr(w), y), E = x.eql(x.sqr(k), y);
    g = x.cmov(g, w, S), w = x.cmov(b, k, E);
    const L = x.eql(x.sqr(w), y), $ = x.cmov(g, w, L);
    return Xd(x, $, y), $;
  });
}
function t2(r) {
  if (r < Gm)
    throw new Error("sqrt is not defined for small field");
  Qd(r, "tonelliShanks");
  let i = r - ht, a = 0;
  for (; i % Fs === $t; )
    i /= Fs, a++;
  let s = Fs;
  const c = vc(r);
  for (; yc(c, s) === 1; )
    if (s++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  if (a === 1)
    return e2;
  let f = c.pow(s, i);
  const p = (i + ht) / Fs;
  return function(y, x) {
    const g = y;
    if (g.is0(x))
      return x;
    if (yc(g, x) !== 1)
      throw new Error("Cannot find square root");
    let w = a, k = g.mul(g.ONE, f), b = g.pow(x, i), S = g.pow(x, p);
    for (; !g.eql(b, g.ONE); ) {
      if (g.is0(b))
        throw new Error("Cannot find square root: probably non-prime P");
      let E = 1, L = g.sqr(b);
      for (; !g.eql(L, g.ONE); )
        if (E++, L = g.sqr(L), E === w)
          throw new Error("Cannot find square root");
      const $ = ht << BigInt(w - E - 1), K = g.pow(k, $);
      w = E, k = g.sqr(K), b = g.mul(b, k), S = g.mul(S, K);
    }
    return S;
  };
}
function Kx(r) {
  return Qd(r, "Fp.sqrt"), r % Kd === Gm ? e2 : r % Xm === Km ? Yx : r % Qm === $x ? Gx(r) : t2(r);
}
const Xx = (r, i) => (At(r, i) & ht) === ht, Qx = [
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
function wl(r) {
  if (hi(r, "field"), typeof r.ORDER != "bigint")
    throw new TypeError('param "ORDER" is invalid: expected bigint, got ' + typeof r.ORDER);
  pc(r.BYTES, "BYTES"), pc(r.BITS, "BITS");
  for (const i of Qx)
    pl(r[i], "field." + i);
  if (r.BYTES < 1 || r.BITS < 1)
    throw new Error("invalid field: expected BYTES/BITS > 0");
  if (r.ORDER <= ht)
    throw new Error("invalid field: expected ORDER > 1, got " + r.ORDER);
  return r;
}
function n2(r, i, a = !1) {
  wl(r), Wm(i, "nums"), fn(a, "passZero");
  const s = r, c = new Array(i.length).fill(a ? s.ZERO : void 0), f = i.reduce((m, y, x) => s.is0(y) ? m : (c[x] = m, s.mul(m, y)), s.ONE), p = s.inv(f);
  return i.reduceRight((m, y, x) => s.is0(y) ? m : (c[x] = s.mul(m, c[x]), s.mul(m, y)), p), c;
}
function yc(r, i) {
  wl(r);
  const a = r;
  Qd(a.ORDER, "FpLegendre");
  const s = (a.ORDER - ht) / Fs, c = a.pow(i, s), f = a.eql(c, a.ONE), p = a.eql(c, a.ZERO), m = a.eql(c, a.neg(a.ONE));
  if (!f && !p && !m)
    throw new Error("invalid Legendre symbol result");
  return f ? 1 : p ? 0 : -1;
}
function Jx(r, i) {
  if (i !== void 0 && Tl(i), r <= $t)
    throw new Error("invalid n length: expected positive n, got " + r);
  if (i !== void 0 && i < 1)
    throw new Error("invalid n length: expected positive bit length, got " + i);
  const a = Yd(r);
  if (i !== void 0 && i < a)
    throw new Error(`invalid n length: expected nBitLength (${i}) >= bitLen(n) (${a})`);
  const s = i !== void 0 ? i : a, c = Math.ceil(s / 8);
  return { nBitLength: s, nByteLength: c };
}
const U1 = /* @__PURE__ */ new WeakMap();
class H1 {
  ORDER;
  BITS;
  BYTES;
  isLE;
  ZERO = $t;
  ONE = ht;
  _lengths;
  _mod;
  constructor(i, a = {}) {
    if (i <= ht)
      throw new Error("invalid field: expected ORDER > 1, got " + i);
    let s;
    this.isLE = !1, nr(a, {}, {
      BITS: "number",
      sqrt: "function",
      isLE: "boolean",
      allowedLengths: "object",
      modFromBytes: "boolean"
    });
    const c = ot(a, "BITS"), f = ot(a, "sqrt"), p = ot(a, "isLE"), m = ot(a, "allowedLengths"), y = ot(a, "modFromBytes");
    typeof c == "number" && (s = c), typeof f == "function" && Object.defineProperty(this, "sqrt", { value: f, enumerable: !0 }), typeof p == "boolean" && (this.isLE = p), m && (this._lengths = Object.freeze(m.slice())), typeof y == "boolean" && (this._mod = y);
    const { nBitLength: x, nByteLength: g } = Jx(i, s);
    if (g > 2048)
      throw new Error("invalid field: expected ORDER of <= 2048 bytes");
    this.ORDER = i, this.BITS = x, this.BYTES = g, Object.freeze(this);
  }
  create(i) {
    return At(i, this.ORDER);
  }
  isValid(i) {
    if (typeof i != "bigint")
      throw new TypeError("invalid field element: expected bigint, got " + typeof i);
    return $t <= i && i < this.ORDER;
  }
  is0(i) {
    return i === $t;
  }
  // is valid and invertible
  isValidNot0(i) {
    return !this.is0(i) && this.isValid(i);
  }
  isOdd(i) {
    return (i & ht) === ht;
  }
  neg(i) {
    return At(-i, this.ORDER);
  }
  eql(i, a) {
    return i === a;
  }
  sqr(i) {
    return At(i * i, this.ORDER);
  }
  add(i, a) {
    return At(i + a, this.ORDER);
  }
  sub(i, a) {
    return At(i - a, this.ORDER);
  }
  mul(i, a) {
    return At(i * a, this.ORDER);
  }
  pow(i, a) {
    return Jm(i, a, this.ORDER);
  }
  div(i, a) {
    return At(i * F1(a, this.ORDER), this.ORDER);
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
    return this.isLE ? Zm(i, this.BYTES) : Zd(i, this.BYTES);
  }
  fromBytes(i, a = !1) {
    yt(i), fn(a, "skipValidation");
    const { _lengths: s, BYTES: c, isLE: f, ORDER: p, _mod: m } = this;
    if (s) {
      if (i.length < 1 || !s.includes(i.length) || i.length > c)
        throw new Error("Field.fromBytes: expected " + s + " bytes, got " + i.length);
      const x = new Uint8Array(c);
      x.set(i, f ? 0 : x.length - i.length), i = x;
    }
    if (i.length !== c)
      throw new Error("Field.fromBytes: expected " + c + " bytes, got " + i.length);
    let y = f ? vl(i) : vi(i);
    if (m && (y = At(y, p)), !a && !this.isValid(y))
      throw new Error("invalid field element: outside of range 0..ORDER");
    return y;
  }
  // TODO: we don't need it here, move out to separate fn
  invertBatch(i) {
    return n2(this, i, !0);
  }
  // We can't move this out because Fp6, Fp12 implement it
  // and it's unclear what to return in there.
  cmov(i, a, s) {
    return fn(s, "condition"), s ? a : i;
  }
}
function vc(r, i = {}) {
  return Object.freeze(H1.prototype), new H1(r, i);
}
function r2(r) {
  if (typeof r != "bigint")
    throw new Error("field order must be bigint");
  if (r <= ht)
    throw new Error("field order must be greater than 1");
  const i = Yd(r - ht);
  return Math.ceil(i / 8);
}
function Jd(r) {
  const i = r2(r);
  return i + Math.ceil(i / 2);
}
function s2(r, i, a = !1) {
  yt(r), fn(a, "isLE");
  const s = r.length, c = r2(i), f = Math.max(Jd(i), 16);
  if (s < f || s > 1024)
    throw new Error("expected " + f + "-1024 bytes of input, got " + s);
  const p = a ? vl(r) : vi(r), m = At(p, i - ht) + ht;
  return a ? Zm(m, c) : Zd(m, c);
}
const ef = /* @__PURE__ */ BigInt(0), kl = /* @__PURE__ */ BigInt(1), ev = /* @__PURE__ */ BigInt(4), cd = 16, q1 = 128, tv = 5, $1 = 2 ** 31;
function wi(r) {
  const i = r;
  if (typeof i != "function")
    throw new TypeError('"Point" expected constructor, got type=' + typeof r);
  pl(i.fromAffine, "Point.fromAffine"), pl(i.fromBytes, "Point.fromBytes"), pl(i.fromHex, "Point.fromHex"), hi(i.BASE, "Point.BASE"), hi(i.ZERO, "Point.ZERO"), wl(i.Fp), wl(i.Fn);
}
function o2(r, i) {
  wi(r), l2(i, r);
  const a = n2(r.Fp, i.map((s) => s.Z));
  return i.map((s, c) => r.fromAffine(s.toAffine(a[c])));
}
function nv(r, i, a = 1) {
  if (Tl(r, "windowSize"), r < a || r > i)
    throw new RangeError("invalid window size, expected [" + a + ".." + i + "], got W=" + r);
}
function rv(r, i) {
  const a = r * (4 * i + 128);
  if (a > $1)
    throw new RangeError("invalid window size: table would need ~" + Math.ceil(a / 2 ** 20) + " MiB, max " + $1 / 2 ** 20 + " MiB");
}
function i2(r, i) {
  if (r !== void 0) {
    pl(r, "randomBytes");
    try {
      const a = r(i);
      if (!Ml(a) || a.length !== i)
        return;
    } catch {
      return;
    }
    return r;
  }
}
function l2(r, i) {
  Wm(r, "points"), r.forEach((a, s) => {
    if (!(a instanceof i))
      throw new Error("invalid point at index " + s);
  });
}
function sv(r, i, a) {
  if (!Array.isArray(r))
    throw new Error("array of scalars expected");
  r.forEach((s, c) => {
    if (!(a === void 0 ? i.isValid(s) : go(s) && s < a))
      throw new Error("invalid scalar at index " + c);
  });
}
const a2 = /* @__PURE__ */ new WeakMap();
function ud(r) {
  return a2.get(r) || 1;
}
function ov(r, i) {
  const a = r.double(), s = [r];
  for (let c = 1; c < i; c++)
    s.push(s[c - 1].add(a));
  return s;
}
function iv(r, i) {
  const a = 2 ** i, s = a / 2, c = BigInt(a - 1), f = [];
  for (; r > ef; ) {
    let p = 0;
    r & kl && (p = Number(r & c), p >= s && (p -= a), r -= BigInt(p)), f.push(p), r >>= kl;
  }
  return f;
}
function lv(r, i, a) {
  const s = 2 ** i, c = s / 2, f = BigInt(s - 1), p = BigInt(i), m = [];
  for (let y = 0; y < a; y++) {
    let x = Number(r & f);
    r >>= p, x > c && (x -= s, r += kl), m.push(x);
  }
  if (r !== ef)
    throw new Error("invalid wnaf");
  return m;
}
function av(r, i, a) {
  let s = 0;
  for (const f of a)
    s = Math.max(s, f.length);
  let c = r;
  for (let f = s - 1; f >= 0; f--) {
    f !== s - 1 && (c = c.double());
    for (let p = 0; p < a.length; p++) {
      const m = a[p][f];
      if (m) {
        const y = i[p][Math.abs(m) - 1 >> 1];
        c = c.add(m < 0 ? y.negate() : y);
      }
    }
  }
  return c;
}
class c2 {
  Point;
  BASE;
  ZERO;
  randomBytes;
  wnafPrecomputes = /* @__PURE__ */ new WeakMap();
  baseCanBeBlinded;
  bits;
  // Parametrized with a given Point class (not individual point)
  constructor(i, a) {
    wi(i), this.randomBytes = i2(a, cd), this.Point = i, this.BASE = i.BASE, this.ZERO = i.ZERO, this.bits = i.Fn.BITS;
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
  buildWnafTable(i, a, s) {
    const c = Math.ceil(s / a) + 1, f = 2 ** (a - 1), p = [];
    let m = i;
    for (let y = 0; y < c; y++) {
      let x = m;
      for (let g = 0; g < f; g++)
        p.push(x), x = x.add(m);
      m = p[p.length - 1].double();
    }
    return { W: a, bits: s, windows: c, comp: p };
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
    const { W: s, windows: c, comp: f } = i, p = 2 ** (s - 1), m = lv(a, s, c);
    let y = this.ZERO, x = this.BASE;
    for (let g = 0; g < c; g++) {
      const w = m[g], k = g * p, b = Math.abs(w) - 1;
      let S = f[k];
      for (let L = 1; L < p; L++)
        S = L === b ? f[k + L] : S;
      const E = S.negate();
      w === 0 ? x = x.add(f[k]) : y = y.add(w < 0 ? E : S);
    }
    return { p: y, f: x };
  }
  // Cache key is point identity plus (W, bits); at most two entries exist per point (public-width
  // `Fn.BITS` and blinded `Fn.BITS + BLIND_BITS`). Callers must not reuse the same point with
  // incompatible `transform(...)` layouts and expect a separate cache entry.
  getWnafPrecomputes(i, a, s, c) {
    let f = this.wnafPrecomputes.get(a), p = f?.find((m) => m.W === i && m.bits === s);
    return p || (p = this.buildWnafTable(a, i, s), typeof c == "function" && (p = { ...p, comp: c(p.comp) }), f || (f = [], this.wnafPrecomputes.set(a, f)), f.push(p)), p;
  }
  assertPoint(i) {
    if (!(i instanceof this.Point))
      throw new TypeError('"point" expected Point instance, got type=' + typeof i);
  }
  // Shared prologue of the constant-time entry points. Rejects scalar 0: in key/signature-style
  // callers a zero scalar means broken upstream plumbing, and concrete Points already reject it.
  // Uses inRange instead of Fn.isValidNot0: validateField() only certifies the arithmetic subset.
  validateMulInput(i, a) {
    if (this.assertPoint(i), !Ym(a, kl, this.Point.Fn.ORDER))
      throw new Error("invalid scalar");
  }
  // Constant-time dispatch shared by mulCT / mulCTBlinded. Un-precomputed points (W===1, e.g.
  // ECDH peer keys) skip building a throwaway cached table in favor of a small fixed-window
  // multiply. `n` must be < 2^bits.
  runCT(i, a, s, c) {
    const f = ud(i);
    return f === 1 ? this.fixedWindowCT(i, a, s) : this.wnafCachedCT(this.getWnafPrecomputes(f, i, s, c), a);
  }
  mulCT(i, a, s) {
    return this.validateMulInput(i, a), this.runCT(i, a, this.bits, s);
  }
  mulCTBlinded(i, a, s) {
    if (this.validateMulInput(i, a), this.randomBytes === void 0)
      throw new Error("randomBytes is required for scalar blinding");
    const c = this.Point.Fn.BITS + q1, f = this.randomBytes(cd);
    if (!Ml(f) || f.length !== cd)
      throw new Error("randomBytes returned invalid byte array");
    f[0] = f[0] & 63 | 128;
    const p = a + vi(f) * this.Point.Fn.ORDER;
    return this.runCT(i, p, c, s);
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
  fixedWindowCT(i, a, s) {
    const c = tv, f = 1 << c, p = Gd(c), m = new Array(f);
    m[0] = this.ZERO;
    for (let g = 1; g < f; g++)
      m[g] = m[g - 1].add(i);
    const y = Math.ceil(s / c);
    let x = this.ZERO;
    for (let g = y - 1; g >= 0; g--) {
      if (g !== y - 1)
        for (let b = 0; b < c; b++)
          x = x.double();
      const w = Number(a >> BigInt(g * c) & p);
      let k = m[0];
      for (let b = 1; b < f; b++)
        k = b === w ? m[b] : k;
      x = x.add(k);
    }
    return { p: x, f: x };
  }
  shouldBlind(i, a) {
    return this.randomBytes === void 0 ? !1 : a === kl ? !0 : i !== this.BASE ? !1 : (this.baseCanBeBlinded === void 0 && (this.baseCanBeBlinded = this.mulUnsafe(this.BASE, this.Point.Fn.ORDER).is0()), this.baseCanBeBlinded);
  }
  mulSecret(i, a, s, c) {
    return this.shouldBlind(i, s) ? this.mulCTBlinded(i, a, c) : this.mulCT(i, a, c);
  }
  mulUnsafe(i, a, s) {
    if (this.assertPoint(i), !go(a))
      throw new Error("invalid scalar");
    const c = ud(i);
    if (c === 1 || a >= this.Point.Fn.ORDER)
      return Md(this.Point, [i], [a], !0);
    const f = this.getWnafPrecomputes(c, i, this.bits, s);
    return this.wnafCachedCT(f, a).p;
  }
  // Remembers the window size used for precomputed wNAF multiplication of the given point
  // and drops any previously built tables. Usually only the base point is precomputed.
  // W=1 resets the point to the un-precomputed (table-less) paths.
  // W is additionally capped so tables stay under ~2 GiB ({@link TABLE_BYTES_MAX}).
  setWindowSize(i, a) {
    this.assertPoint(i), nv(a, this.bits);
    const s = Math.ceil((this.bits + q1) / a) + 1;
    rv(s * 2 ** (a - 1), this.Point.Fp.BYTES), a2.set(i, a), this.wnafPrecomputes.delete(i);
  }
  // True when a window size is set: tables themselves are built lazily on first multiply.
  hasWindowSize(i) {
    return ud(i) !== 1;
  }
}
function Md(r, i, a, s = !1) {
  if (wi(r), l2(i, r), fn(s, "allowOversized"), sv(a, r.Fn, s ? r.Fn.ORDER ** ev : void 0), i.length !== a.length)
    throw new Error("arrays of points and scalars must have equal length");
  const c = i.map((p) => ov(p, 4)), f = a.map((p) => iv(p, 4));
  return av(r.ZERO, c, f);
}
function W1(r, i, a) {
  if (i) {
    if (i.ORDER !== r)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    return wl(i), i;
  } else
    return vc(r, { isLE: a });
}
function u2(r, i, a = {}, s) {
  if (r !== "weierstrass" && r !== "edwards")
    throw new Error('expected curve type "weierstrass" or "edwards"');
  if (s === void 0 && (s = r === "edwards"), !i || typeof i != "object")
    throw new Error(`expected valid ${r} CURVE object`);
  nr(a);
  const c = r === "weierstrass" ? "b" : "d", f = {};
  for (const y of ["p", "n", "h", "Gx", "Gy", "a", c]) {
    const x = ot(i, y);
    x !== void 0 && (f[y] = x);
  }
  for (const y of ["p", "n", "h"]) {
    const x = f[y];
    if (!(go(x) && x !== ef))
      throw new Error(`CURVE.${y} must be positive bigint`);
  }
  const p = W1(f.p, ot(a, "Fp"), s), m = W1(f.n, ot(a, "Fn"), s);
  for (const y of ["Gx", "Gy", "a", c])
    if (!p.isValid(f[y]))
      throw new Error(`CURVE.${y} must be valid field element of CURVE.Fp`);
  return i = Object.freeze({ ...i, ...f }), { CURVE: i, Fp: p, Fn: m };
}
function d2(r, i) {
  return function(s) {
    const c = r(s);
    return { secretKey: c, publicKey: i(c) };
  };
}
const Fa = /* @__PURE__ */ BigInt(0), al = /* @__PURE__ */ BigInt(1), Ua = /* @__PURE__ */ BigInt(2), cv = /* @__PURE__ */ BigInt(4), V1 = /* @__PURE__ */ BigInt(8);
function uv(r, i, a, s) {
  const c = r.sqr(a), f = r.sqr(s), p = r.add(r.mul(i.a, c), f), m = r.add(r.ONE, r.mul(i.d, r.mul(c, f)));
  return r.eql(p, m);
}
function dv(r, i = {}) {
  nr(i, {}, { FpFnLE: "boolean" }, "extraOpts");
  const a = i, s = u2("edwards", r, a, ot(a, "FpFnLE")), { Fp: c, Fn: f } = s;
  let p = s.CURVE;
  const { h: m } = p;
  if (yc(c, p.a) !== 1)
    throw new Error("edwards: CURVE.a must be a square in Fp for complete addition formulas");
  if (yc(c, p.d) !== -1)
    throw new Error("edwards: CURVE.d must be a non-square in Fp for complete addition formulas");
  nr(a, {}, { uvRatio: "function", randomBytes: "function" });
  const y = ot(a, "randomBytes") ?? Ll, x = ot(a, "uvRatio"), g = Ua << BigInt(c.BYTES * 8) - al;
  if (!c.isLE)
    throw new RangeError("edwards: Fp must be little-endian");
  if (c.ORDER >= g >> al)
    throw new RangeError("edwards: Fp needs a spare top bit for the sign of x, use wider Fp");
  function w(H) {
    if (!c.isOdd)
      throw new Error("Field does not have .isOdd()");
    return c.isOdd(H);
  }
  const k = x === void 0 ? (H, F) => {
    try {
      return { isValid: !0, value: c.sqrt(c.div(H, F)) };
    } catch {
      return { isValid: !1, value: Fa };
    }
  } : x;
  if (!uv(c, p, p.Gx, p.Gy))
    throw new Error("bad curve params: generator point");
  const b = c.eql(p.a, c.neg(c.ONE)) ? (H) => c.neg(H) : c.eql(p.a, c.ONE) ? (H) => H : (H) => c.mul(p.a, H);
  function S(H, F, _ = !1) {
    const G = _ ? al : Fa;
    return mc("coordinate " + H, F, G, c.ORDER), F;
  }
  function E(H) {
    if (!(H instanceof L))
      throw new Error("EdwardsPoint expected");
  }
  class L {
    static BASE = new L(p.Gx, p.Gy, c.ONE, c.mul(p.Gx, p.Gy));
    static ZERO = new L(c.ZERO, c.ONE, c.ONE, c.ZERO);
    static Fp = c;
    static Fn = f;
    X;
    Y;
    Z;
    T;
    constructor(F, _, G, ie) {
      this.X = S("x", F), this.Y = S("y", _), this.Z = S("z", G, !0), this.T = S("t", ie), Object.freeze(this);
    }
    static CURVE() {
      return p;
    }
    /**
     * Create one extended Edwards point from affine coordinates.
     * Does NOT validate that the point is on-curve or torsion-free.
     * Use `.assertValidity()` on adversarial inputs.
     */
    static fromAffine(F) {
      if (F instanceof L)
        throw new Error("extended point not allowed");
      const { x: _, y: G } = F || {};
      return S("x", _), S("y", G), new L(_, G, c.ONE, c.mul(_, G));
    }
    // Uses algo from RFC8032 5.1.3.
    static fromBytes(F, _ = !1) {
      const G = c.BYTES, { a: ie, d: q } = p;
      F = po(yt(F, G, "point")), fn(_, "zip215");
      const ee = po(F), z = F[G - 1];
      ee[G - 1] = z & -129;
      const Y = vl(ee), Z = _ ? g : c.ORDER;
      mc("point.y", Y, Fa, Z);
      const de = c.sqr(Y), ce = c.sub(de, c.ONE), I = c.sub(c.mulN(q, de), ie);
      let { isValid: R, value: W } = k(ce, I);
      if (!R)
        throw new RangeError("bad point: invalid y coordinate");
      const O = w(W), V = (z & 128) !== 0;
      if (!_ && c.is0(W) && V)
        throw new RangeError("bad point: x=0 and x_0=1");
      return V !== O && (W = c.neg(W)), L.fromAffine({ x: W, y: _ ? c.create(Y) : Y });
    }
    static fromHex(F, _ = !1) {
      return L.fromBytes(fc(F), _);
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    precompute(F = 6, _ = !0) {
      return fn(_, "isLazy"), K.setWindowSize(this, F), _ || this.multiply(Ua), this;
    }
    // Useful in fromAffine() - not for fromBytes(), which always created valid points.
    assertValidity() {
      const F = this, { a: _, d: G } = p;
      if (F.is0())
        throw new RangeError("bad point: ZERO");
      const { X: ie, Y: q, Z: ee, T: z } = F, Y = c.sqr(ie), Z = c.sqr(q), de = c.sqr(ee), ce = c.sqr(de), I = c.mul(Y, _), R = c.mul(c.add(I, Z), de), W = c.add(ce, c.mul(G, c.mul(Y, Z)));
      if (!c.eql(R, W))
        throw new RangeError("bad point: equation left != right (1)");
      const O = c.mul(ie, q), V = c.mul(ee, z);
      if (!c.eql(O, V))
        throw new RangeError("bad point: equation left != right (2)");
    }
    // Compare one point to another.
    equals(F) {
      E(F);
      const { X: _, Y: G, Z: ie } = this, { X: q, Y: ee, Z: z } = F, Y = c.mul(_, z), Z = c.mul(q, ie), de = c.mul(G, z), ce = c.mul(ee, ie);
      return c.eql(Y, Z) && c.eql(de, ce);
    }
    is0() {
      return this.equals(L.ZERO);
    }
    negate() {
      return new L(c.neg(this.X), this.Y, this.Z, c.neg(this.T));
    }
    // Fast algo for doubling Extended Point.
    // https://hyperelliptic.org/EFD/g1p/auto-twisted-extended.html#doubling-dbl-2008-hwcd
    // Cost: 4M + 4S + 1*a + 6add + 1*2.
    double() {
      const { X: F, Y: _, Z: G } = this, ie = c.sqr(F), q = c.sqr(_), ee = c.mul(c.sqr(G), Ua), z = b(ie), Y = c.addN(F, _), Z = c.sub(c.subN(c.sqr(Y), ie), q), de = c.addN(z, q), ce = c.subN(de, ee), I = c.subN(z, q), R = c.mul(Z, ce), W = c.mul(de, I), O = c.mul(Z, I), V = c.mul(ce, de);
      return new L(R, W, V, O);
    }
    // Fast algo for adding 2 Extended Points.
    // https://hyperelliptic.org/EFD/g1p/auto-twisted-extended.html#addition-add-2008-hwcd
    // Cost: 9M + 1*a + 1*d + 7add.
    add(F) {
      E(F);
      const { d: _ } = p, { X: G, Y: ie, Z: q, T: ee } = this, { X: z, Y, Z, T: de } = F, ce = c.mul(G, z), I = c.mul(ie, Y), R = c.mul(c.mulN(ee, _), de), W = c.mul(q, Z), O = c.sub(c.subN(c.mulN(c.addN(G, ie), c.addN(z, Y)), ce), I), V = c.subN(W, R), J = c.addN(W, R), C = c.sub(I, b(ce)), T = c.mul(O, V), N = c.mul(J, C), B = c.mul(O, C), X = c.mul(V, J);
      return new L(T, N, X, B);
    }
    subtract(F) {
      return E(F), this.add(F.negate());
    }
    // Constant-time multiplication.
    multiply(F) {
      if (!f.isValidNot0(F))
        throw new RangeError("invalid scalar: expected 1 <= sc < curve.n");
      const { p: _, f: G } = K.mulSecret(this, F, m, $);
      return $([_, G])[0];
    }
    // Non-constant-time multiplication. Uses double-and-add algorithm.
    // It's faster, but should only be used when you don't care about
    // an exposed private key e.g. sig verification.
    // Keeps the same subgroup-scalar contract: 0 is allowed for public-scalar callers, but
    // n and larger values are rejected instead of being reduced mod n to the identity point.
    multiplyUnsafe(F) {
      if (!f.isValid(F))
        throw new RangeError("invalid scalar: expected 0 <= sc < curve.n");
      return F === Fa ? L.ZERO : this.is0() || F === al ? this : K.mulUnsafe(this, F, $);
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
      return K.mulUnsafe(this, p.n).is0();
    }
    // Converts Extended point to default (x, y) coordinates.
    // Can accept precomputed Z^-1 - for example, from invertBatch.
    toAffine(F) {
      const _ = this;
      let G = F;
      if (G != null && typeof G != "bigint")
        throw new TypeError('"invertedZ" expected bigint, got type=' + typeof G);
      const { X: ie, Y: q, Z: ee } = _, z = _.is0();
      G == null && (G = z ? c.create(V1) : c.inv(ee));
      const Y = c.mul(ie, G), Z = c.mul(q, G), de = c.mul(ee, G);
      if (z)
        return { x: c.ZERO, y: c.ONE };
      if (!c.eql(de, c.ONE))
        throw new Error("invZ was invalid");
      return { x: Y, y: Z };
    }
    clearCofactor() {
      return m === al ? this : m === Ua ? this.double() : m === cv ? this.double().double() : m === V1 ? this.double().double().double() : this.multiplyUnsafe(m);
    }
    toBytes() {
      const { x: F, y: _ } = this.toAffine(), G = c.toBytes(_);
      return G[G.length - 1] |= w(F) ? 128 : 0, G;
    }
    toHex() {
      return Wd(this.toBytes());
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  const $ = (H) => o2(L, H), K = new c2(L, y);
  return K.bits >= 6 && L.BASE.precompute(6), Object.freeze(L.prototype), Object.freeze(L), L;
}
function fv(r, i, a = {}) {
  if (wi(r), typeof i != "function")
    throw new Error('"hash" function param is required');
  const s = i, c = a;
  nr(c, {}, {
    adjustScalarBytes: "function",
    randomBytes: "function",
    domain: "function",
    prehash: "function",
    zip215: "boolean",
    mapToCurve: "function",
    toMontgomery: "function",
    toMontgomerySecret: "function"
  });
  const f = ot(c, "prehash"), { BASE: p, Fp: m, Fn: y } = r;
  if (!y.isLE)
    throw new RangeError("eddsa: Fn must be little-endian");
  const x = s.outputLen, g = 2 * m.BYTES;
  if (x !== void 0 && (pc(x, "hash.outputLen"), x !== g))
    throw new Error(`hash.outputLen must be ${g}, got ${x}`);
  const w = ot(c, "randomBytes") ?? Ll, k = ot(c, "toMontgomery"), b = ot(c, "toMontgomerySecret"), S = ot(c, "adjustScalarBytes"), E = S === void 0 ? (R) => R : S, L = ot(c, "domain"), $ = L === void 0 ? (R, W, O) => {
    if (fn(O, "phflag"), W.length || O)
      throw new Error("Contexts/pre-hash are not supported");
    return R;
  } : L;
  function K(R) {
    return y.create(vl(R));
  }
  function H(R) {
    const W = Y.secretKey;
    yt(R, Y.secretKey, "secretKey");
    const O = yt(s(R), 2 * W, "hashedSecretKey"), V = E(O.slice(0, W)), J = O.slice(W, 2 * W), C = K(V);
    return { head: V, prefix: J, scalar: C };
  }
  function F(R) {
    const { head: W, prefix: O, scalar: V } = H(R), J = p.multiply(V), C = J.toBytes();
    return { head: W, prefix: O, scalar: V, point: J, pointBytes: C };
  }
  function _(R) {
    return F(R).pointBytes;
  }
  function G(R = Uint8Array.of(), ...W) {
    const O = Fr(...W);
    return K(s($(O, yt(R, void 0, "context"), !!f)));
  }
  function ie(R, W, O = {}) {
    nr(O, {}, {}, "options"), R = po(yt(R, void 0, "message"));
    let V = ot(O, "context");
    V !== void 0 && (V = po(yt(V, void 0, "context"))), f && (R = f(R));
    const { prefix: J, scalar: C, pointBytes: T } = F(W), N = G(V, J, R), B = p.multiply(N).toBytes(), X = G(V, B, T, R), ne = y.create(N + X * C);
    if (!y.isValid(ne))
      throw new Error("sign failed: invalid s");
    const se = Fr(B, y.toBytes(ne));
    return yt(se, Y.signature, "result");
  }
  const q = {
    zip215: ot(c, "zip215")
  };
  function ee(R, W, O, V = q) {
    nr(V);
    const J = ot(V, "context"), C = ot(V, "zip215"), T = C === void 0 ? !!q.zip215 : C, N = Y.signature;
    R = po(yt(R, N, "signature")), W = yt(W, void 0, "message"), O = po(yt(O, Y.publicKey, "publicKey")), T !== void 0 && fn(T, "zip215"), $(Uint8Array.of(), J === void 0 ? Uint8Array.of() : yt(J, void 0, "context"), !!f), f && (W = f(W));
    const B = N / 2, X = R.subarray(0, B), ne = vl(R.subarray(B, N));
    let se, ue, ae;
    try {
      se = r.fromBytes(O, T), ue = r.fromBytes(X, T), ae = p.multiplyUnsafe(ne);
    } catch {
      return !1;
    }
    if (!T && se.isSmallOrder())
      return !1;
    const me = G(J, X, O, W);
    return ue.add(se.multiplyUnsafe(me)).subtract(ae).clearCofactor().is0();
  }
  const z = m.BYTES, Y = {
    secretKey: z,
    publicKey: z,
    signature: 2 * z,
    seed: z
  };
  function Z(R) {
    return R = R === void 0 ? w(Y.seed) : R, yt(R, Y.seed, "seed");
  }
  function de(R) {
    return Ml(R) && R.length === Y.secretKey;
  }
  function ce(R, W) {
    W !== void 0 && fn(W, "zip215");
    try {
      return !!r.fromBytes(R, W === void 0 ? q.zip215 : W);
    } catch {
      return !1;
    }
  }
  const I = {
    getExtendedPublicKey: F,
    randomSecretKey: Z,
    isValidSecretKey: de,
    isValidPublicKey: ce,
    /** Converts an Edwards public key to a companion Montgomery public key. */
    toMontgomery(R) {
      if (k === void 0)
        throw new Error("Montgomery conversion is not supported for this curve");
      return k(r.fromBytes(R));
    },
    toMontgomerySecret(R) {
      if (b === void 0)
        throw new Error("Montgomery conversion is not supported for this curve");
      return b(R);
    }
  };
  return Object.freeze(Y), Object.freeze(I), Object.freeze({
    keygen: d2(Z, _),
    getPublicKey: _,
    sign: ie,
    verify: ee,
    utils: I,
    Point: r,
    lengths: Y
  });
}
const Ld = /* @__PURE__ */ BigInt(1), Z1 = /* @__PURE__ */ BigInt(2), hv = /* @__PURE__ */ BigInt(5), pv = /* @__PURE__ */ BigInt(8), tf = /* @__PURE__ */ BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffed"), mv = {
  p: tf,
  n: BigInt("0x1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3ed"),
  h: pv,
  a: BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffec"),
  d: BigInt("0x52036cee2b6ffe738cc740797779e89800700a4d4141d8ab75eb4dca135978a3"),
  Gx: BigInt("0x216936d3cd6e53fec0a4e231fdd6dc5c692cc7609525a7b2c9562d608f25d51a"),
  Gy: BigInt("0x6666666666666666666666666666666666666666666666666666666666666658")
};
function yv(r) {
  const i = BigInt(10), a = BigInt(20), s = BigInt(40), c = BigInt(80), f = tf, m = r * r % f * r % f, y = Lt(m, Z1, f) * m % f, x = Lt(y, Ld, f) * r % f, g = Lt(x, hv, f) * x % f, w = Lt(g, i, f) * g % f, k = Lt(w, a, f) * w % f, b = Lt(k, s, f) * k % f, S = Lt(b, c, f) * b % f, E = Lt(S, c, f) * b % f, L = Lt(E, i, f) * g % f;
  return { pow_p_5_8: Lt(L, Z1, f) * r % f, b2: m };
}
function f2(r) {
  return r[0] &= 248, r[31] &= 127, r[31] |= 64, r;
}
const Y1 = /* @__PURE__ */ BigInt("19681161376707505956807079304988542015446066515923890162744021073123829784752");
function gv(r, i) {
  const a = tf, s = At(i * i * i, a), c = At(s * s * i, a), f = yv(r * c).pow_p_5_8;
  let p = At(r * s * f, a);
  const m = At(i * p * p, a), y = p, x = At(p * Y1, a), g = m === r, w = m === At(-r, a), k = m === At(-r * Y1, a);
  return g && (p = y), (w || k) && (p = x), Xx(p, a) && (p = At(-p, a)), { isValid: g || w, value: p };
}
const nf = /* @__PURE__ */ dv(mv, { uvRatio: gv }), G1 = nf.Fp;
function xv(r) {
  const { y: i } = r;
  return G1.toBytes(G1.div(Ld + i, Ld - i));
}
function vv(r) {
  const i = nf.Fp.BYTES;
  return Dt(r, i), f2($m(r.subarray(0, i))).slice(0, i);
}
function wv(r) {
  return fv(nf, $m, Object.assign({ adjustScalarBytes: f2, toMontgomery: xv, toMontgomerySecret: vv, zip215: !0 }, r));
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
    if (qd(i), Dt(a, void 0, "key"), this.iHash = i.create(), typeof this.iHash.update != "function")
      throw new Error("expected Hash instance");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, c = new Uint8Array(s);
    let f, p;
    try {
      if (a.length > s) {
        const m = i.create();
        try {
          f = new Uint8Array(Hd(m.outputLen)), m.update(a).digestInto(f);
        } finally {
          m.destroy();
        }
      }
      c.set(f ?? a);
      for (let m = 0; m < c.length; m++)
        c[m] ^= 54;
      this.iHash.update(c), this.oHash = p = i.create();
      for (let m = 0; m < c.length; m++)
        c[m] ^= 106;
      p.update(c);
    } catch (m) {
      throw this.iHash.destroy(), p?.destroy(), m;
    } finally {
      xi(c), f && xi(f);
    }
  }
  update(i) {
    return hl(this), this.iHash.update(i), this;
  }
  digestInto(i) {
    hl(this), Lm(i, this), this.finished = !0;
    const a = i.subarray(0, this.outputLen);
    this.iHash.digestInto(a), this.oHash.update(a), this.oHash.digestInto(a), this.destroy();
  }
  digest() {
    return hl(this), Ex(this);
  }
  _cloneInto(i) {
    const a = i;
    i ||= Object.create(Object.getPrototypeOf(this), {});
    const { oHash: s, iHash: c, finished: f, destroyed: p, blockLen: m, outputLen: y, canXOF: x } = this;
    return i = i, i.finished = f, i.destroyed = p, i.blockLen = m, i.outputLen = y, i.canXOF = x, i.oHash = s._cloneInto(a?.oHash), i.iHash = c._cloneInto(a?.iHash), i;
  }
  clone() {
    return this._cloneInto();
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
}
const jv = /* @__PURE__ */ (() => {
  const r = ((i, a, s) => Sx(new K1(i, a), s));
  return r.create = (i, a) => new K1(i, a), r;
})();
const bv = /* @__PURE__ */ BigInt(0);
class Sv extends Error {
  constructor(i = "") {
    super(i);
  }
}
const cs = {
  // asn.1 DER encoding utils
  Err: Sv,
  // Basic building block is TLV (Tag-Length-Value)
  _tlv: {
    encode: (r, i) => {
      const { Err: a } = cs;
      if (pc(r, "tag"), r < 0 || r > 255)
        throw new a("tlv.encode: wrong tag");
      if (Fx(i, "data"), i.length & 1)
        throw new a("tlv.encode: unpadded data");
      const s = i.length / 2, c = Ia(s);
      if (c.length / 2 & 128)
        throw new a("tlv.encode: long form length too big");
      const f = s > 127 ? Ia(c.length / 2 | 128) : "";
      return Ia(r) + f + c + i;
    },
    // v - value, l - left bytes (unparsed)
    decode(r, i) {
      const { Err: a } = cs;
      i = yt(i, void 0, "DER data");
      let s = 0;
      if (r < 0 || r > 255)
        throw new a("tlv.decode: wrong tag");
      if (i.length < 2 || i[s++] !== r)
        throw new a("tlv.decode: wrong tlv");
      const c = i[s++], f = !!(c & 128);
      let p = 0;
      if (!f)
        p = c;
      else {
        const y = c & 127;
        if (!y)
          throw new a("tlv.decode(long): indefinite length not supported");
        if (y > 4)
          throw new a("tlv.decode(long): byte length is too big");
        const x = i.subarray(s, s + y);
        if (x.length !== y)
          throw new a("tlv.decode: length bytes not complete");
        if (x[0] === 0)
          throw new a("tlv.decode(long): zero leftmost byte");
        for (const g of x)
          p = p << 8 | g;
        if (s += y, p < 128)
          throw new a("tlv.decode(long): not minimal encoding");
      }
      const m = i.subarray(s, s + p);
      if (m.length !== p)
        throw new a("tlv.decode: wrong value length");
      return { v: m, l: i.subarray(s + p) };
    }
  },
  // https://crypto.stackexchange.com/a/57734 Leftmost bit of first byte is 'negative' flag,
  // since we always use positive integers here. It must always be empty:
  // - add zero byte if exists
  // - if next byte doesn't have a flag, leading zero is not allowed (minimal encoding)
  _int: {
    encode(r) {
      const { Err: i } = cs;
      if (Vd(r), r < bv)
        throw new i("integer: negative integers are not allowed");
      let a = Ia(r);
      if (Number.parseInt(a[0], 16) & 8 && (a = "00" + a), a.length & 1)
        throw new i("unexpected DER parsing assertion: unpadded hex");
      return a;
    },
    decode(r) {
      const { Err: i } = cs;
      if (r.length < 1)
        throw new i("invalid signature integer: empty");
      if (r[0] & 128)
        throw new i("invalid signature integer: negative");
      if (r.length > 1 && r[0] === 0 && !(r[1] & 128))
        throw new i("invalid signature integer: unnecessary leading zero");
      return vi(r);
    }
  },
  toSig(r, i) {
    const { Err: a, _int: s, _tlv: c } = cs;
    if (i !== void 0 && (Tl(i, "maxScalarBytes"), i < 1))
      throw new a("invalid signature: maxScalarBytes must be positive");
    const f = yt(r, void 0, "signature"), { v: p, l: m } = c.decode(48, f);
    if (m.length)
      throw new a("invalid signature: left bytes after parsing");
    const { v: y, l: x } = c.decode(2, p), { v: g, l: w } = c.decode(2, x);
    if (w.length)
      throw new a("invalid signature: left bytes after parsing");
    if (i !== void 0 && (y.length > i || g.length > i))
      throw new a("invalid signature: integer too large");
    return { r: s.decode(y), s: s.decode(g) };
  },
  hexFromSig(r) {
    const { _tlv: i, _int: a } = cs;
    nr(r, { r: "bigint", s: "bigint" }, {}, "sig");
    const s = i.encode(2, a.encode(r.r)), c = i.encode(2, a.encode(r.s)), f = s + c;
    return i.encode(48, f);
  }
}, dd = (Object.freeze(cs._tlv), Object.freeze(cs._int), Object.freeze(cs));
const X1 = (r, i) => (r + (r >= 0 ? i : -i) / h2) / i;
function Ev(r, i, a) {
  mc("scalar", r, us, a);
  const [[s, c], [f, p]] = i, m = X1(p * r, a), y = X1(-c * r, a);
  let x = r - m * s - y * f, g = -m * c - y * p;
  const w = x < us, k = g < us;
  w && (x = -x), k && (g = -g);
  const b = Gd(Math.ceil(Yd(a) / 2)) + mo;
  if (x < us || x >= b || g < us || g >= b)
    throw new Error("splitScalar (endomorphism): failed for k");
  return { k1neg: w, k1: x, k2neg: k, k2: g };
}
function Rd(r) {
  if (typeof r != "string")
    throw new TypeError("Signature format must be a string, got type=" + typeof r);
  if (!["compact", "recovered", "der"].includes(r))
    throw new RangeError('Signature format must be "compact", "recovered", or "der"');
  return r;
}
function fd(r, i) {
  nr(r);
  const a = {};
  for (let s of Object.keys(i)) {
    const c = ot(r, s);
    a[s] = c === void 0 ? i[s] : c;
  }
  return fn(a.lowS, "lowS"), fn(a.prehash, "prehash"), a.format !== void 0 && Rd(a.format), a;
}
const us = /* @__PURE__ */ BigInt(0), mo = /* @__PURE__ */ BigInt(1), h2 = /* @__PURE__ */ BigInt(2), Ha = /* @__PURE__ */ BigInt(3), Cv = /* @__PURE__ */ BigInt(4);
function Nv(r, i = {}) {
  const a = u2("weierstrass", r, i), s = a.Fp, c = a.Fn;
  let f = a.CURVE;
  const { h: p, n: m } = f;
  nr(i, {}, {
    allowInfinityPoint: "boolean",
    clearCofactor: "function",
    isTorsionFree: "function",
    fromBytes: "function",
    toBytes: "function",
    endo: "object",
    randomBytes: "function"
  });
  const y = ot(i, "endo"), x = ot(i, "allowInfinityPoint"), g = ot(i, "clearCofactor"), w = ot(i, "isTorsionFree"), k = ot(i, "fromBytes"), b = ot(i, "toBytes"), S = ot(i, "randomBytes") ?? Ll;
  let E;
  if (y) {
    const T = ot(y, "beta"), N = ot(y, "basises");
    if (!s.is0(f.a) || typeof T != "bigint" || !Array.isArray(N))
      throw new Error('invalid endo: expected "beta": bigint and "basises": array');
    E = { beta: T, basises: N.map((B) => [...B]) };
  }
  const L = m2(s, c);
  function $() {
    if (!s.isOdd)
      throw new Error("compression is not supported: Field does not have .isOdd()");
  }
  function K(T, N, B) {
    if (N.is0()) {
      if (!x)
        throw new RangeError("bad point: ZERO");
      return Uint8Array.of(0);
    }
    const { x: X, y: ne } = N.toAffine(), se = s.toBytes(X);
    if (fn(B, "isCompressed"), B) {
      $();
      const ue = !s.isOdd(ne);
      return Fr(p2(ue), se);
    } else
      return Fr(Uint8Array.of(4), se, s.toBytes(ne));
  }
  function H(T) {
    yt(T, void 0, "Point");
    const { publicKey: N, publicKeyUncompressed: B } = L, X = T.length, ne = T[0], se = T.subarray(1);
    if (x && X === 1 && ne === 0)
      return { x: s.ZERO, y: s.ZERO };
    if (X === N && (ne === 2 || ne === 3)) {
      const ue = s.fromBytes(se);
      if (!s.isValid(ue))
        throw new RangeError("bad point: is not on curve, wrong x");
      const ae = z(ue);
      let me;
      try {
        me = s.sqrt(ae);
      } catch (ve) {
        const Ie = ve instanceof Error ? ": " + ve.message : "";
        throw new RangeError("bad point: is not on curve, sqrt error" + Ie);
      }
      if (s.is0(me))
        throw new RangeError("bad point: y=0");
      $();
      const Fe = s.isOdd(me);
      return (ne & 1) === 1 !== Fe && (me = s.neg(me)), { x: ue, y: me };
    } else if (X === B && ne === 4) {
      const ue = s.BYTES, ae = s.fromBytes(se.subarray(0, ue)), me = s.fromBytes(se.subarray(ue, ue * 2));
      if (!Y(ae, me))
        throw new RangeError("bad point: is not on curve");
      if (s.is0(me))
        throw new RangeError("bad point: y=0");
      return { x: ae, y: me };
    } else
      throw new RangeError(`bad point: got length ${X}, expected compressed=${N} or uncompressed=${B}`);
  }
  const F = b === void 0 ? K : b, _ = k === void 0 ? H : k, G = s.mul(f.b, Ha), ie = s.is0(f.a) ? (T) => s.ZERO : (T) => s.mul(f.a, T), q = s.eql(f.a, s.neg(s.mul(s.ONE, Ha))), ee = f.b;
  function z(T) {
    const N = s.sqr(T), B = s.mul(N, T);
    return s.add(s.add(B, s.mul(T, f.a)), f.b);
  }
  function Y(T, N) {
    const B = s.sqr(N), X = z(T);
    return s.eql(B, X);
  }
  if (!Y(f.Gx, f.Gy))
    throw new Error("bad curve params: generator point");
  const Z = s.mul(s.pow(f.a, Ha), Cv), de = s.mul(s.sqr(f.b), BigInt(27));
  if (s.is0(s.add(Z, de)))
    throw new Error("bad curve params: a or b");
  function ce(T, N, B = !1) {
    if (!s.isValid(N) || B && s.is0(N))
      throw new RangeError(`bad point coordinate ${T}`);
    return typeof N == "object" && N !== null ? s.create(N) : N;
  }
  function I(T) {
    if (!(T instanceof V))
      throw new Error("Weierstrass Point expected");
  }
  function R(T) {
    if (!E || !E.basises)
      throw new Error("no endo");
    return Ev(T, E.basises, c.ORDER);
  }
  function W(T, N, B, X) {
    if (!c.isValid(X))
      throw new RangeError("invalid scalar: out of range");
    if (E) {
      const { k1neg: ne, k1: se, k2neg: ue, k2: ae } = R(X), me = new V(s.mul(B.X, E.beta), B.Y, B.Z);
      T.push(ne ? B.negate() : B, ue ? me.negate() : me), N.push(se, ae);
    } else
      T.push(B), N.push(X);
  }
  const O = /* @__PURE__ */ new WeakSet();
  class V {
    static BASE = new V(f.Gx, f.Gy, s.ONE);
    static ZERO = new V(s.ZERO, s.ONE, s.ZERO);
    static Fp = s;
    static Fn = c;
    X;
    Y;
    Z;
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    constructor(N, B, X) {
      this.X = ce("x", N), this.Y = ce("y", B, !0), this.Z = ce("z", X), Object.freeze(this);
    }
    static CURVE() {
      return f;
    }
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    static fromAffine(N) {
      const { x: B, y: X } = N || {};
      if (!N || !s.isValid(B) || !s.isValid(X))
        throw new Error("invalid affine point");
      if (N instanceof V)
        throw new Error("projective point not allowed");
      return s.is0(B) && s.is0(X) ? V.ZERO : new V(B, X, s.ONE);
    }
    static fromBytes(N) {
      const B = V.fromAffine(_(yt(N, void 0, "point")));
      return B.assertValidity(), B;
    }
    static fromHex(N) {
      return V.fromBytes(fc(N));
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
    precompute(N = 6, B = !0) {
      return fn(B, "isLazy"), C.setWindowSize(this, N), B || this.multiply(Ha), this;
    }
    // TODO: return `this`
    /** A point on curve is valid if it conforms to equation. */
    assertValidity() {
      const N = this;
      if (N.is0()) {
        if (x && s.is0(N.X) && s.is0(N.Z))
          return;
        throw new RangeError("bad point: ZERO");
      }
      if (O.has(N))
        return;
      const { X: B, Y: X, Z: ne } = N, se = s.sqr(ne), ue = s.mul(s.sqr(X), ne), ae = s.mul(s.sqr(B), B), me = s.add(s.add(ae, ie(s.mul(B, se))), s.mul(f.b, s.mul(se, ne)));
      if (!s.eql(ue, me))
        throw new RangeError("bad point: equation left != right");
      if (!N.isTorsionFree())
        throw new RangeError("bad point: not in prime-order subgroup");
      O.add(N);
    }
    hasEvenY() {
      const { y: N } = this.toAffine();
      if (!s.isOdd)
        throw new Error("Field doesn't support isOdd");
      return !s.isOdd(N);
    }
    /** Compare one point to another. */
    equals(N) {
      I(N);
      const { X: B, Y: X, Z: ne } = this, { X: se, Y: ue, Z: ae } = N, me = s.eql(s.mul(B, ae), s.mul(se, ne)), Fe = s.eql(s.mul(X, ae), s.mul(ue, ne));
      return me && Fe;
    }
    /** Flips point to one corresponding to (x, -y) in Affine coordinates. */
    negate() {
      return new V(this.X, s.neg(this.Y), this.Z);
    }
    // Renes-Costello-Batina exception-free doubling formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 3
    // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
    double() {
      const { X: N, Y: B, Z: X } = this;
      if (q) {
        let ve = s.sqr(N), Ie = s.sqr(B), ge = s.sqr(X), Ae = s.mul(N, B);
        Ae = s.addN(Ae, Ae);
        let Ce = s.mul(N, X);
        Ce = s.addN(Ce, Ce);
        let Ee = s.mul(ee, ge);
        Ee = s.subN(Ee, Ce);
        let Oe = s.addN(Ee, Ee);
        return Ee = s.addN(Oe, Ee), Oe = s.subN(Ie, Ee), Ee = s.addN(Ie, Ee), Ee = s.mul(Oe, Ee), Oe = s.mul(Oe, Ae), Ae = s.addN(ge, ge), ge = s.addN(ge, Ae), Ce = s.mul(ee, Ce), Ce = s.subN(Ce, ge), Ce = s.subN(Ce, ve), Ae = s.addN(Ce, Ce), Ce = s.addN(Ce, Ae), Ae = s.addN(ve, ve), ve = s.addN(Ae, ve), ve = s.subN(ve, ge), ve = s.mul(ve, Ce), Ee = s.add(Ee, ve), ve = s.mul(B, X), ve = s.addN(ve, ve), Ce = s.mul(ve, Ce), Oe = s.sub(Oe, Ce), Ce = s.mul(ve, Ie), Ce = s.add(Ce, Ce), Ce = s.add(Ce, Ce), new V(Oe, Ee, Ce);
      }
      let ne = s.ZERO, se = s.ZERO, ue = s.ZERO, ae = s.mul(N, N), me = s.mul(B, B), Fe = s.mul(X, X), _e = s.mul(N, B);
      return _e = s.add(_e, _e), ue = s.mul(N, X), ue = s.add(ue, ue), ne = ie(ue), se = s.mul(G, Fe), se = s.add(ne, se), ne = s.sub(me, se), se = s.add(me, se), se = s.mul(ne, se), ne = s.mul(_e, ne), ue = s.mul(G, ue), Fe = ie(Fe), _e = s.sub(ae, Fe), _e = ie(_e), _e = s.add(_e, ue), ue = s.add(ae, ae), ae = s.add(ue, ae), ae = s.add(ae, Fe), ae = s.mul(ae, _e), se = s.add(se, ae), Fe = s.mul(B, X), Fe = s.add(Fe, Fe), ae = s.mul(Fe, _e), ne = s.sub(ne, ae), ue = s.mul(Fe, me), ue = s.add(ue, ue), ue = s.add(ue, ue), new V(ne, se, ue);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(N) {
      I(N);
      const { X: B, Y: X, Z: ne } = this, { X: se, Y: ue, Z: ae } = N;
      if (q) {
        let Oe = s.mul(B, se), $e = s.mul(X, ue), Qe = s.mul(ne, ae), Ne = s.addN(B, X), tt = s.addN(se, ue);
        Ne = s.mul(Ne, tt), tt = s.addN(Oe, $e), Ne = s.subN(Ne, tt), tt = s.addN(X, ne);
        let Je = s.addN(ue, ae);
        tt = s.mul(tt, Je), Je = s.addN($e, Qe), tt = s.subN(tt, Je), Je = s.addN(B, ne);
        let Ke = s.addN(se, ae);
        Je = s.mul(Je, Ke), Ke = s.addN(Oe, Qe), Ke = s.subN(Je, Ke);
        let et = s.mul(ee, Qe);
        return Je = s.subN(Ke, et), et = s.addN(Je, Je), Je = s.addN(Je, et), et = s.subN($e, Je), Je = s.addN($e, Je), Ke = s.mul(ee, Ke), $e = s.addN(Qe, Qe), Qe = s.addN($e, Qe), Ke = s.subN(Ke, Qe), Ke = s.subN(Ke, Oe), $e = s.addN(Ke, Ke), Ke = s.addN($e, Ke), $e = s.addN(Oe, Oe), Oe = s.addN($e, Oe), Oe = s.subN(Oe, Qe), $e = s.mul(tt, Ke), Qe = s.mul(Oe, Ke), Ke = s.mul(Je, et), Ke = s.add(Ke, Qe), Je = s.mul(Ne, Je), Je = s.sub(Je, $e), et = s.mul(tt, et), $e = s.mul(Ne, Oe), et = s.add(et, $e), new V(Je, Ke, et);
      }
      let me = s.ZERO, Fe = s.ZERO, _e = s.ZERO, ve = s.mul(B, se), Ie = s.mul(X, ue), ge = s.mul(ne, ae), Ae = s.add(B, X), Ce = s.add(se, ue);
      Ae = s.mul(Ae, Ce), Ce = s.add(ve, Ie), Ae = s.sub(Ae, Ce), Ce = s.add(B, ne);
      let Ee = s.add(se, ae);
      return Ce = s.mul(Ce, Ee), Ee = s.add(ve, ge), Ce = s.sub(Ce, Ee), Ee = s.add(X, ne), me = s.add(ue, ae), Ee = s.mul(Ee, me), me = s.add(Ie, ge), Ee = s.sub(Ee, me), _e = ie(Ce), me = s.mul(G, ge), _e = s.add(me, _e), me = s.sub(Ie, _e), _e = s.add(Ie, _e), Fe = s.mul(me, _e), Ie = s.add(ve, ve), Ie = s.add(Ie, ve), ge = ie(ge), Ce = s.mul(G, Ce), Ie = s.add(Ie, ge), ge = s.sub(ve, ge), ge = ie(ge), Ce = s.add(Ce, ge), ve = s.mul(Ie, Ce), Fe = s.add(Fe, ve), ve = s.mul(Ee, Ce), me = s.mul(Ae, me), me = s.sub(me, ve), ve = s.mul(Ae, Ie), _e = s.mul(Ee, _e), _e = s.add(_e, ve), new V(me, Fe, _e);
    }
    subtract(N) {
      return I(N), this.add(N.negate());
    }
    is0() {
      return this.equals(V.ZERO);
    }
    /**
     * Constant time multiplication.
     * Uses precomputed tables (signed fixed-window wNAF) when available.
     * Uses scalar blinding and avoids endomorphism splitting in the secret-scalar path.
     * @param scalar - by which the point would be multiplied
     * @returns New point
     */
    multiply(N) {
      if (!c.isValidNot0(N))
        throw new RangeError("invalid scalar: out of range");
      const { p: B, f: X } = C.mulSecret(this, N, p, J);
      return J([B, X])[0];
    }
    /**
     * Non-constant-time multiplication. Uses width-4 wNAF with GLV endomorphism splitting
     * when available (two half-width scalars sharing one halved doubling chain).
     * It's faster, but should only be used when you don't care about
     * an exposed secret key e.g. sig verification, which works over *public* keys.
     */
    multiplyUnsafe(N) {
      const B = this, X = N;
      if (!c.isValid(X))
        throw new RangeError("invalid scalar: out of range");
      if (X === us || B.is0())
        return V.ZERO;
      if (X === mo)
        return B;
      if (C.hasWindowSize(this))
        return C.mulUnsafe(B, X, J);
      const ne = [], se = [];
      return W(ne, se, B, X), Md(V, ne, se);
    }
    /**
     * Non-constant-time double-scalar multiplication `a⋅this + b⋅other` (Strauss–Shamir).
     * Both walks share one doubling chain via {@link mulAddUnsafe}, and GLV endomorphism
     * (when available) halves the chain again by splitting each scalar into two half-width
     * parts. Used by ECDSA verification and public-key recovery for `R = u1⋅G + u2⋅P`.
     * Only for public scalars.
     */
    mulAddUnsafe(N, B, X) {
      I(B);
      const ne = [], se = [];
      return W(ne, se, this, N), W(ne, se, B, X), Md(V, ne, se);
    }
    /**
     * Converts Projective point to affine (x, y) coordinates.
     * (X, Y, Z) ∋ (x=X/Z, y=Y/Z).
     * @param invertedZ - Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
     */
    toAffine(N) {
      const B = this;
      let X = N;
      if (X != null && !s.isValid(X))
        throw new RangeError('"invertedZ" expected valid field element');
      const { X: ne, Y: se, Z: ue } = B;
      if (s.eql(ue, s.ONE))
        return { x: ne, y: se };
      const ae = B.is0();
      X == null && (X = ae ? s.ONE : s.inv(ue));
      const me = s.mul(ne, X), Fe = s.mul(se, X), _e = s.mul(ue, X);
      if (ae)
        return { x: s.ZERO, y: s.ZERO };
      if (!s.eql(_e, s.ONE))
        throw new Error("invZ was invalid");
      return { x: me, y: Fe };
    }
    /**
     * Checks whether Point is free of torsion elements (is in prime subgroup).
     * Always torsion-free for cofactor=1 curves.
     */
    isTorsionFree() {
      return p === mo ? !0 : w ? w(V, this) : C.mulUnsafe(this, m).is0();
    }
    clearCofactor() {
      return p === mo ? this : g ? g(V, this) : p < c.ORDER ? this.multiplyUnsafe(p) : C.mulUnsafe(this, p, J);
    }
    isSmallOrder() {
      return p === mo ? this.is0() : this.clearCofactor().is0();
    }
    toBytes(N = !0) {
      return fn(N, "isCompressed"), this.assertValidity(), F(V, this, N);
    }
    toHex(N = !0) {
      return Wd(this.toBytes(N));
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  const J = (T) => o2(V, T), C = new c2(V, S);
  return C.bits >= 6 && V.BASE.precompute(6), Object.freeze(V.prototype), Object.freeze(V), V;
}
function p2(r) {
  return Uint8Array.of(r ? 2 : 3);
}
function m2(r, i) {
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
  wi(r), nr(i, {}, { randomBytes: "function" });
  const { Fn: a } = r, s = ot(i, "randomBytes") ?? Ll, c = Object.assign(m2(r.Fp, a), {
    seed: Math.max(Jd(a.ORDER), 16)
  });
  function f(b) {
    try {
      const S = a.fromBytes(b);
      return a.isValidNot0(S);
    } catch {
      return !1;
    }
  }
  function p(b, S) {
    const { publicKey: E, publicKeyUncompressed: L } = c;
    S !== void 0 && fn(S, "isCompressed");
    try {
      const $ = b.length;
      return S === !0 && $ !== E || S === !1 && $ !== L ? !1 : !r.fromBytes(b).is0();
    } catch {
      return !1;
    }
  }
  function m(b) {
    return b = b === void 0 ? s(c.seed) : b, s2(yt(b, c.seed, "seed"), a.ORDER);
  }
  function y(b, S = !0) {
    return r.BASE.multiply(a.fromBytes(b)).toBytes(S);
  }
  function x(b) {
    const { secretKey: S, publicKey: E, publicKeyUncompressed: L } = c, $ = a._lengths;
    if (!Ml(b))
      return;
    const K = yt(b, void 0, "key").length, H = K === E || K === L, F = K === S || !!$?.includes(K);
    if (!(H && F))
      return H;
  }
  function g(b, S, E = !0) {
    if (x(b) === !0)
      throw new Error("first arg must be private key");
    if (x(S) === !1)
      throw new Error("second arg must be public key");
    const L = a.fromBytes(b), $ = r.fromBytes(S);
    if ($.is0())
      throw new Error("invalid public key: point at infinity");
    return $.multiply(L).toBytes(E);
  }
  const w = {
    isValidSecretKey: f,
    isValidPublicKey: p,
    randomSecretKey: m
  }, k = d2(m, y);
  return Object.freeze(w), Object.freeze(c), Object.freeze({ getPublicKey: y, getSharedSecret: g, keygen: k, Point: r, utils: w, lengths: c });
}
function Mv(r, i, a = {}) {
  wi(r);
  const s = i;
  qd(s), nr(a, {}, {
    hmac: "function",
    lowS: "boolean",
    randomBytes: "function",
    bits2int: "function",
    bits2int_modN: "function"
  });
  const c = /* @__PURE__ */ Object.create(null);
  for (const T of ["hmac", "lowS", "randomBytes", "bits2int", "bits2int_modN"]) {
    const N = ot(a, T);
    N !== void 0 && (c[T] = N);
  }
  const f = c.randomBytes === void 0 ? Ll : c.randomBytes, p = c.hmac === void 0 ? (T, N) => jv(s, T, N) : c.hmac, { Fp: m, Fn: y } = r, { ORDER: x, BITS: g } = y, w = Jd(x), k = i2(f, w), { keygen: b, getPublicKey: S, getSharedSecret: E, utils: L, lengths: $ } = Tv(r, c), K = {
    prehash: !0,
    lowS: typeof c.lowS == "boolean" ? c.lowS : !0,
    format: "compact",
    extraEntropy: !1
  }, H = x * h2 + mo < m.ORDER;
  function F(T) {
    const N = x >> mo;
    return T > N;
  }
  function _(T, N) {
    if (!y.isValidNot0(N))
      throw new Error(`invalid signature ${T}: out of range 1..Point.Fn.ORDER`);
    return N;
  }
  function G() {
    if (!m.isOdd)
      throw new Error("Field doesn't support isOdd");
  }
  function ie(T, N, B) {
    return G(), (T === B ? 0 : 2) | Number(m.isOdd(N));
  }
  function q() {
    if (H)
      throw new Error('"recovered" sig type is not supported for cofactor >2 curves');
  }
  function ee(T, N) {
    Rd(N);
    const B = $.signature, X = N === "compact" ? B : N === "recovered" ? B + 1 : void 0;
    return yt(T, X);
  }
  class z {
    r;
    s;
    recovery;
    constructor(N, B, X) {
      if (this.r = _("r", N), this.s = _("s", B), X != null) {
        if (q(), ![0, 1, 2, 3].includes(X))
          throw new Error("invalid recovery id");
        this.recovery = X;
      }
      Object.freeze(this);
    }
    static fromBytes(N, B = K.format) {
      ee(N, B);
      let X;
      if (B === "der") {
        if (N.length > 2 * y.BYTES + 16)
          throw new dd.Err("invalid signature: DER signature too long");
        const { r: ae, s: me } = dd.toSig(yt(N), y.BYTES + 1);
        return new z(ae, me);
      }
      B === "recovered" && (X = N[0], B = "compact", N = N.subarray(1));
      const ne = $.signature / 2, se = N.subarray(0, ne), ue = N.subarray(ne, ne * 2);
      return new z(y.fromBytes(se), y.fromBytes(ue), X);
    }
    static fromHex(N, B) {
      return this.fromBytes(fc(N), B);
    }
    assertRecovery() {
      const { recovery: N } = this;
      if (N == null)
        throw new Error("invalid recovery id: must be present");
      return N;
    }
    addRecoveryBit(N) {
      return new z(this.r, this.s, N);
    }
    // Unlike the top-level helper below, this method expects a digest that has
    // already been hashed to the curve's message representative.
    recoverPublicKey(N) {
      const { r: B, s: X } = this, ne = this.assertRecovery(), se = ne === 2 || ne === 3 ? B + x : B;
      if (!m.isValid(se))
        throw new Error("invalid recovery id: sig.r+curve.n != R.x");
      const ue = m.toBytes(se), ae = r.fromBytes(Fr(p2((ne & 1) === 0), ue)), me = y.inv(se), Fe = Z(yt(N, void 0, "msgHash")), _e = y.create(-Fe * me), ve = y.create(X * me), Ie = r.BASE.mulAddUnsafe(_e, ae, ve);
      if (Ie.is0())
        throw new Error("invalid recovery: point at infinify");
      return Ie.assertValidity(), Ie;
    }
    // Signatures should be low-s, to prevent malleability.
    hasHighS() {
      return F(this.s);
    }
    toBytes(N = K.format) {
      if (Rd(N), N === "der")
        return fc(dd.hexFromSig(this));
      const { r: B, s: X } = this, ne = y.toBytes(B), se = y.toBytes(X);
      return N === "recovered" ? (q(), Fr(Uint8Array.of(this.assertRecovery()), ne, se)) : Fr(ne, se);
    }
    toHex(N) {
      return Wd(this.toBytes(N));
    }
  }
  Object.freeze(z.prototype), Object.freeze(z);
  const Y = c.bits2int === void 0 ? function(N) {
    if (N.length > 8192)
      throw new Error("input is too large");
    const B = vi(N), X = N.length * 8 - g;
    return X > 0 ? B >> BigInt(X) : B;
  } : c.bits2int, Z = c.bits2int_modN === void 0 ? function(N) {
    return y.create(Y(N));
  } : c.bits2int_modN, de = Gd(g);
  function ce(T) {
    return mc("num < 2^" + g, T, us, de), y.toBytes(T);
  }
  function I(T, N) {
    return yt(T, void 0, "message"), N ? yt(s(T), void 0, "prehashed message") : T;
  }
  function R(T, N, B) {
    const { lowS: X, prehash: ne, extraEntropy: se, format: ue } = fd(B, K);
    T = I(T, ne);
    const ae = Z(T), me = y.fromBytes(N);
    if (!y.isValidNot0(me))
      throw new Error("invalid private key");
    const Fe = [ce(me), ce(ae)];
    if (se !== !1) {
      const ge = se === !0 ? f($.secretKey) : se;
      Fe.push(yt(ge, void 0, "extraEntropy"));
    }
    const _e = Fr(...Fe), ve = ae;
    function Ie(ge) {
      const Ae = Y(ge);
      if (!y.isValidNot0(Ae))
        return;
      const Ce = r.BASE.multiply(Ae).toAffine(), Ee = y.create(Ce.x);
      if (Ee === us)
        return;
      let Oe;
      if (k !== void 0) {
        const Ne = vi(s2(k(w), x)), tt = y.inv(y.mul(Ne, Ae)), Je = y.mul(Ne, ve), Ke = y.mul(Ne, me);
        Oe = y.create(tt * y.create(Je + Ke * Ee));
      } else {
        const Ne = Zx(Ae, x);
        Oe = y.create(Ne * y.create(ve + Ee * me));
      }
      if (Oe === us)
        return;
      let $e = ie(Ce.x, Ce.y, Ee), Qe = Oe;
      return X && F(Oe) && (Qe = y.neg(Oe), $e ^= 1), new z(Ee, Qe, H ? void 0 : $e);
    }
    return { seed: _e, k2sig: Ie, format: ue };
  }
  function W(T, N, B = {}) {
    const { seed: X, k2sig: ne, format: se } = R(T, N, B);
    return Hx(s.outputLen, y.BYTES, p)(X, ne).toBytes(se);
  }
  let O;
  function V() {
    if (O !== void 0)
      return O;
    const T = [], N = [
      [r.BASE, !0],
      [r.BASE, !1],
      [r.ZERO, !0]
    ];
    for (const [B, X] of N)
      try {
        const ne = B.toBytes(X).length;
        T.includes(ne) || T.push(ne);
      } catch {
      }
    return O = T;
  }
  function J(T, N, B, X = {}) {
    const { lowS: ne, prehash: se, format: ue } = fd(X, K);
    B = yt(B, void 0, "publicKey");
    const ae = V();
    if (!ae.includes(B.length))
      throw new RangeError(`"publicKey" expected Uint8Array of length ${ae.join(" or ")}, got length=${B.length}`);
    if (N = I(N, se), !Ml(T)) {
      const me = T instanceof z ? ", use sig.toBytes()" : "";
      throw new TypeError("verify expects Uint8Array signature" + me);
    }
    ee(T, ue);
    try {
      const me = z.fromBytes(T, ue), Fe = r.fromBytes(B);
      if (Fe.is0() || ne && me.hasHighS())
        return !1;
      const { r: _e, s: ve } = me, Ie = Z(N), ge = y.inv(ve), Ae = y.create(Ie * ge), Ce = y.create(_e * ge), Ee = r.BASE.mulAddUnsafe(Ae, Fe, Ce);
      if (Ee.is0())
        return !1;
      const Oe = Ee.toAffine();
      return !(y.create(Oe.x) !== _e || ue === "recovered" && me.recovery !== ie(Oe.x, Oe.y, _e));
    } catch {
      return !1;
    }
  }
  function C(T, N, B = {}) {
    const { prehash: X } = fd(B, K);
    return N = I(N, X), z.fromBytes(T, "recovered").recoverPublicKey(N).toBytes();
  }
  return Object.freeze({
    keygen: b,
    getPublicKey: S,
    getSharedSecret: E,
    utils: L,
    lengths: $,
    Point: r,
    sign: W,
    verify: J,
    recoverPublicKey: C,
    Signature: z,
    hash: s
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
  const i = rf.p, a = BigInt(3), s = BigInt(6), c = BigInt(11), f = BigInt(22), p = BigInt(23), m = BigInt(44), y = BigInt(88), x = r * r * r % i, g = x * x * r % i, w = Lt(g, a, i) * g % i, k = Lt(w, a, i) * g % i, b = Lt(k, Q1, i) * x % i, S = Lt(b, c, i) * b % i, E = Lt(S, f, i) * S % i, L = Lt(E, m, i) * E % i, $ = Lt(L, y, i) * L % i, K = Lt($, m, i) * E % i, H = Lt(K, a, i) * g % i, F = Lt(H, p, i) * S % i, _ = Lt(F, s, i) * x % i, G = Lt(_, Q1, i);
  if (!Ad.eql(Ad.sqr(G), r))
    throw new Error("Cannot find square root");
  return G;
}
const Ad = /* @__PURE__ */ vc(rf.p, { sqrt: Rv }), Av = /* @__PURE__ */ Nv(rf, {
  Fp: Ad,
  endo: Lv
}), _v = /* @__PURE__ */ Mv(Av, Ix), qa = /* @__PURE__ */ (() => {
  const r = new Int32Array(48);
  for (let i = 0, a = 1; i < 24; i++)
    for (let s = 0; s < 7; s++)
      a = (a << 1 ^ (a >> 7) * 113) & 255, a & 2 && (s === 0 ? r[i] ^= 1 : r[i + 24] ^= 1 << (1 << s - 1) - 1);
  return r;
})(), y2 = /* @__PURE__ */ new Int32Array(50), fe = (r, i) => r << i | r >>> 32 - i;
function zv(r, i) {
  const a = y2;
  let s, c, f, p, m, y, x, g, w, k, b, S, E, L, $, K, H, F, _, G, ie, q, ee, z, Y, Z;
  c = r[0] ^ r[10] ^ r[20] ^ r[30] ^ r[40], f = r[1] ^ r[11] ^ r[21] ^ r[31] ^ r[41], p = r[2] ^ r[12] ^ r[22] ^ r[32] ^ r[42], m = r[3] ^ r[13] ^ r[23] ^ r[33] ^ r[43], y = r[4] ^ r[14] ^ r[24] ^ r[34] ^ r[44], x = r[5] ^ r[15] ^ r[25] ^ r[35] ^ r[45], g = r[6] ^ r[16] ^ r[26] ^ r[36] ^ r[46], w = r[7] ^ r[17] ^ r[27] ^ r[37] ^ r[47], k = r[8] ^ r[18] ^ r[28] ^ r[38] ^ r[48], b = r[9] ^ r[19] ^ r[29] ^ r[39] ^ r[49];
  const de = 24 - i;
  for (let ce = de & -2; ce < 24; ce++) {
    if (ce < de)
      a.set(r);
    else {
      const I = r, R = a;
      S = fe(m, 1) ^ k, E = p ^ b, L = fe(x, 1) ^ c, $ = y ^ f, K = fe(w, 1) ^ p, H = g ^ m, F = fe(b, 1) ^ y, _ = k ^ x, G = fe(f, 1) ^ g, ie = c ^ w, q = I[0] ^ S, ee = fe(I[12] ^ L, 22), z = fe(I[25] ^ H, 22), Y = fe(I[37] ^ _, 11), Z = fe(I[48] ^ G, 7), s = q ^ ee & z ^ qa[ce], R[0] = s, c = s, s = ee ^ ~z & Y, R[2] = s, p = s, s = ~z ^ (Y | Z), R[4] = s, y = s, s = Y ^ Z & q, R[6] = s, g = s, s = Z ^ (q | ee), R[8] = s, k = s, q = fe(I[6] ^ F, 14), ee = fe(I[18] ^ G, 10), z = fe(I[21] ^ E, 2), Y = fe(I[33] ^ $, 23), Z = fe(I[45] ^ H, 31), s = q ^ ee & z, R[10] = s, c ^= s, s = ee ^ (z | Y), R[12] = s, p ^= s, s = z ^ (~Y | Z), R[14] = s, y ^= s, s = Y ^ Z & q, R[16] = s, g ^= s, s = Z ^ (q | ee), R[18] = s, k ^= s, q = fe(I[3] ^ $, 1), ee = fe(I[14] ^ K, 3), z = fe(I[27] ^ _, 13), Y = fe(I[38] ^ G, 4), Z = fe(I[40] ^ S, 9), s = q ^ ee & z, R[20] = s, c ^= s, s = ee ^ (z | Y), R[22] = s, p ^= s, s = z ^ Y & Z, R[24] = s, y ^= s, s = Y ^ (Z | ~q), R[26] = s, g ^= s, s = Z ^ (q | ee), R[28] = s, k ^= s, q = fe(I[9] ^ ie, 14), ee = fe(I[10] ^ S, 18), z = fe(I[22] ^ L, 5), Y = fe(I[35] ^ H, 8), Z = fe(I[46] ^ F, 28), s = q ^ (ee | z), R[30] = s, c ^= s, s = ee ^ z & ~Y, R[32] = s, p ^= s, s = z ^ Y & Z, R[34] = s, y ^= s, s = Y ^ (Z | q), R[36] = s, g ^= s, s = Z ^ q & ee, R[38] = s, k ^= s, q = fe(I[4] ^ K, 31), ee = fe(I[17] ^ _, 28), z = fe(I[29] ^ ie, 20), Y = fe(I[31] ^ E, 21), Z = fe(I[42] ^ L, 1), s = q ^ ee & z, R[40] = s, c ^= s, s = ee ^ (z | ~Y), R[42] = s, p ^= s, s = z ^ (Y | Z), R[44] = s, y ^= s, s = Y ^ Z & q, R[46] = s, g ^= s, s = Z ^ (q | ee), R[48] = s, k ^= s, q = I[1] ^ E, ee = fe(I[13] ^ $, 22), z = fe(I[24] ^ K, 21), Y = fe(I[36] ^ F, 10), Z = fe(I[49] ^ ie, 7), s = q ^ ee & z ^ qa[ce + 24], R[1] = s, f = s, s = ee ^ ~z & Y, R[3] = s, m = s, s = ~z ^ (Y | Z), R[5] = s, x = s, s = Y ^ Z & q, R[7] = s, w = s, s = Z ^ (q | ee), R[9] = s, b = s, q = fe(I[7] ^ _, 14), ee = fe(I[19] ^ ie, 10), z = fe(I[20] ^ S, 1), Y = fe(I[32] ^ L, 22), Z = fe(I[44] ^ K, 30), s = q ^ ee & z, R[11] = s, f ^= s, s = ee ^ (z | Y), R[13] = s, m ^= s, s = z ^ (~Y | Z), R[15] = s, x ^= s, s = Y ^ Z & q, R[17] = s, w ^= s, s = Z ^ (q | ee), R[19] = s, b ^= s, q = I[2] ^ L, ee = fe(I[15] ^ H, 3), z = fe(I[26] ^ F, 12), Y = fe(I[39] ^ ie, 4), Z = fe(I[41] ^ E, 9), s = q ^ ee & z, R[21] = s, f ^= s, s = ee ^ (z | Y), R[23] = s, m ^= s, s = z ^ Y & Z, R[25] = s, x ^= s, s = Y ^ (Z | ~q), R[27] = s, w ^= s, s = Z ^ (q | ee), R[29] = s, b ^= s, q = fe(I[8] ^ G, 13), ee = fe(I[11] ^ E, 18), z = fe(I[23] ^ $, 5), Y = fe(I[34] ^ K, 7), Z = fe(I[47] ^ _, 28), s = q ^ (ee | z), R[31] = s, f ^= s, s = ee ^ z & ~Y, R[33] = s, m ^= s, s = z ^ Y & Z, R[35] = s, x ^= s, s = Y ^ (Z | q), R[37] = s, w ^= s, s = Z ^ q & ee, R[39] = s, b ^= s, q = fe(I[5] ^ H, 31), ee = fe(I[16] ^ F, 27), z = fe(I[28] ^ G, 19), Y = fe(I[30] ^ S, 20), Z = fe(I[43] ^ $, 1), s = q ^ ee & z, R[41] = s, f ^= s, s = ee ^ (z | ~Y), R[43] = s, m ^= s, s = z ^ (Y | Z), R[45] = s, x ^= s, s = Y ^ Z & q, R[47] = s, w ^= s, s = Z ^ (q | ee), R[49] = s, b ^= s;
    }
    ce++;
    {
      const I = a, R = r;
      S = fe(m, 1) ^ k, E = p ^ b, L = fe(x, 1) ^ c, $ = y ^ f, K = fe(w, 1) ^ p, H = g ^ m, F = fe(b, 1) ^ y, _ = k ^ x, G = fe(f, 1) ^ g, ie = c ^ w, q = I[0] ^ S, ee = fe(I[12] ^ L, 22), z = fe(I[25] ^ H, 22), Y = fe(I[37] ^ _, 11), Z = fe(I[48] ^ G, 7), s = q ^ ee & z ^ qa[ce], R[0] = s, c = s, s = ee ^ ~z & Y, R[2] = s, p = s, s = ~z ^ (Y | Z), R[4] = s, y = s, s = Y ^ Z & q, R[6] = s, g = s, s = Z ^ (q | ee), R[8] = s, k = s, q = fe(I[6] ^ F, 14), ee = fe(I[18] ^ G, 10), z = fe(I[21] ^ E, 2), Y = fe(I[33] ^ $, 23), Z = fe(I[45] ^ H, 31), s = q ^ ee & z, R[10] = s, c ^= s, s = ee ^ (z | Y), R[12] = s, p ^= s, s = z ^ (~Y | Z), R[14] = s, y ^= s, s = Y ^ Z & q, R[16] = s, g ^= s, s = Z ^ (q | ee), R[18] = s, k ^= s, q = fe(I[3] ^ $, 1), ee = fe(I[14] ^ K, 3), z = fe(I[27] ^ _, 13), Y = fe(I[38] ^ G, 4), Z = fe(I[40] ^ S, 9), s = q ^ ee & z, R[20] = s, c ^= s, s = ee ^ (z | Y), R[22] = s, p ^= s, s = z ^ Y & Z, R[24] = s, y ^= s, s = Y ^ (Z | ~q), R[26] = s, g ^= s, s = Z ^ (q | ee), R[28] = s, k ^= s, q = fe(I[9] ^ ie, 14), ee = fe(I[10] ^ S, 18), z = fe(I[22] ^ L, 5), Y = fe(I[35] ^ H, 8), Z = fe(I[46] ^ F, 28), s = q ^ (ee | z), R[30] = s, c ^= s, s = ee ^ z & ~Y, R[32] = s, p ^= s, s = z ^ Y & Z, R[34] = s, y ^= s, s = Y ^ (Z | q), R[36] = s, g ^= s, s = Z ^ q & ee, R[38] = s, k ^= s, q = fe(I[4] ^ K, 31), ee = fe(I[17] ^ _, 28), z = fe(I[29] ^ ie, 20), Y = fe(I[31] ^ E, 21), Z = fe(I[42] ^ L, 1), s = q ^ ee & z, R[40] = s, c ^= s, s = ee ^ (z | ~Y), R[42] = s, p ^= s, s = z ^ (Y | Z), R[44] = s, y ^= s, s = Y ^ Z & q, R[46] = s, g ^= s, s = Z ^ (q | ee), R[48] = s, k ^= s, q = I[1] ^ E, ee = fe(I[13] ^ $, 22), z = fe(I[24] ^ K, 21), Y = fe(I[36] ^ F, 10), Z = fe(I[49] ^ ie, 7), s = q ^ ee & z ^ qa[ce + 24], R[1] = s, f = s, s = ee ^ ~z & Y, R[3] = s, m = s, s = ~z ^ (Y | Z), R[5] = s, x = s, s = Y ^ Z & q, R[7] = s, w = s, s = Z ^ (q | ee), R[9] = s, b = s, q = fe(I[7] ^ _, 14), ee = fe(I[19] ^ ie, 10), z = fe(I[20] ^ S, 1), Y = fe(I[32] ^ L, 22), Z = fe(I[44] ^ K, 30), s = q ^ ee & z, R[11] = s, f ^= s, s = ee ^ (z | Y), R[13] = s, m ^= s, s = z ^ (~Y | Z), R[15] = s, x ^= s, s = Y ^ Z & q, R[17] = s, w ^= s, s = Z ^ (q | ee), R[19] = s, b ^= s, q = I[2] ^ L, ee = fe(I[15] ^ H, 3), z = fe(I[26] ^ F, 12), Y = fe(I[39] ^ ie, 4), Z = fe(I[41] ^ E, 9), s = q ^ ee & z, R[21] = s, f ^= s, s = ee ^ (z | Y), R[23] = s, m ^= s, s = z ^ Y & Z, R[25] = s, x ^= s, s = Y ^ (Z | ~q), R[27] = s, w ^= s, s = Z ^ (q | ee), R[29] = s, b ^= s, q = fe(I[8] ^ G, 13), ee = fe(I[11] ^ E, 18), z = fe(I[23] ^ $, 5), Y = fe(I[34] ^ K, 7), Z = fe(I[47] ^ _, 28), s = q ^ (ee | z), R[31] = s, f ^= s, s = ee ^ z & ~Y, R[33] = s, m ^= s, s = z ^ Y & Z, R[35] = s, x ^= s, s = Y ^ (Z | q), R[37] = s, w ^= s, s = Z ^ q & ee, R[39] = s, b ^= s, q = fe(I[5] ^ H, 31), ee = fe(I[16] ^ F, 27), z = fe(I[28] ^ G, 19), Y = fe(I[30] ^ S, 20), Z = fe(I[43] ^ $, 1), s = q ^ ee & z, R[41] = s, f ^= s, s = ee ^ (z | ~Y), R[43] = s, m ^= s, s = z ^ (Y | Z), R[45] = s, x ^= s, s = Y ^ Z & q, R[47] = s, w ^= s, s = Z ^ (q | ee), R[49] = s, b ^= s;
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
    const s = J1(r[a]), c = J1(r[a + 1]);
    r[a] = s & 65535 | c << 16, r[a + 1] = s >>> 16 | c & 4294901760;
  }
}
function Pv(r, i) {
  for (let a = 0; a < i; a += 2) {
    const s = r[a], c = r[a + 1];
    r[a] = ep(s & 65535 | c << 16), r[a + 1] = ep(s >>> 16 | c & 4294901760);
  }
}
function tp(r) {
  r[2] = ~r[2], r[3] = ~r[3], r[14] = ~r[14], r[15] = ~r[15], r[16] = ~r[16], r[17] = ~r[17], r[28] = ~r[28], r[29] = ~r[29], r[34] = ~r[34], r[35] = ~r[35], r[44] = ~r[44], r[45] = ~r[45];
}
function Dv() {
  for (let r = 0; r < 50; r++)
    y2[r] = 0;
}
function Ov(r, i) {
  Bv(r, 50), tp(r), zv(r, i), tp(r), Pv(r, 50), Dv();
}
const Iv = (r) => {
  if (Mn(r, "rounds"), r < 1 || r > 24)
    throw new Error('"rounds" expected integer 1..24');
};
function Fv(r, i = 24) {
  if (!(r instanceof Uint32Array))
    throw new TypeError('"s" expected Uint32Array(50), got type=' + typeof r);
  if (r.length !== 50)
    throw new RangeError('"s" expected Uint32Array(50), got length=' + r.length);
  Iv(i), Ov(vx(r), i);
}
const Jn = Dt, np = Bm;
function Uv(r, i = "object") {
  if (r === null || typeof r != "object" || Array.isArray(r) || Object.prototype.toString.call(r) !== "[object Object]")
    throw new TypeError(i === "object" ? "expected valid options object" : `"${i}" expected object, got type=${typeof r}`);
  return r;
}
function g2(r, i) {
  if (r = Dt(r), i = Dt(i), r.length !== i.length)
    return !1;
  let a = 0;
  for (let s = 0; s < r.length; s++)
    a |= r[s] ^ i[s];
  return a === 0;
}
function Hv(r) {
  return new Uint8Array(Dt(r));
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
  for (const s of Object.keys(r))
    if (!i.includes(s) && r[s] !== void 0)
      throw new TypeError('unexpected option "' + String(s) + '"; expected one of: ' + i.join(", "));
  const a = /* @__PURE__ */ Object.create(null);
  for (const s of i) {
    const c = $v(r, s);
    c !== void 0 && (a[s] = c);
  }
  return Object.freeze(a);
}
function sp(r, i = Wv) {
  const a = sf(r, i);
  return a.context !== void 0 && Dt(a.context, void 0, "opts.context"), a;
}
function hd(r, i = Vv) {
  const a = sf(r, i);
  return a.context !== void 0 && Dt(a.context, void 0, "opts.context"), a.extraEntropy !== !1 && a.extraEntropy !== void 0 && Dt(a.extraEntropy, void 0, "opts.extraEntropy"), a;
}
function xr(...r) {
  for (const i of r)
    if (Array.isArray(i))
      for (const a of i)
        a.fill(0);
    else
      i.fill(0);
}
const x2 = /* @__PURE__ */ Uint8Array.of();
function op(r, i = x2) {
  if (Dt(r, void 0, "msg"), Dt(i, void 0, "ctx"), i.length > 255)
    throw new RangeError("context should be 255 bytes or less");
  return $d(new Uint8Array([0, i.length]), i, r);
}
const Zv = /* @__PURE__ */ Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2]), Yv = {
  "060960864801650304020b": 32,
  // id-shake128, SHAKE128(M, 256)
  "060960864801650304020c": 64
  // id-shake256, SHAKE256(M, 512)
};
function v2(r, i = 0) {
  if (typeof r != "function" || typeof r.create != "function")
    throw new TypeError('"hash" expected hash function, got type=' + typeof r);
  qd(r), Mn(i, "requiredStrength");
  const a = r.oid;
  if (Dt(a, void 0, "hash.oid"), !g2(a.subarray(0, 10), Zv))
    throw new Error('"hash.oid" is invalid: expected NIST hash');
  const s = Yv[xc(a)];
  if (s !== void 0 && r.outputLen !== s)
    throw new Error("Pre-hash XOF output length must be " + s + " bytes for this OID, got: " + r.outputLen);
  const c = r.outputLen * 8 / 2;
  if (i > c)
    throw new Error("Pre-hash security strength too low: " + c + ", required: " + i);
}
function ip(r, i, a = x2) {
  if (v2(r), Dt(i, void 0, "msg"), Dt(a, void 0, "ctx"), a.length > 255)
    throw new RangeError("context should be 255 bytes or less");
  const { outputLen: s, oid: c } = r, f = Dt(r(i), s, "hash(msg)");
  return $d(new Uint8Array([1, a.length]), a, c, f);
}
const lp = /* @__PURE__ */ Object.freeze([
  "extraEntropy",
  "externalMu"
]), Gv = /* @__PURE__ */ Object.freeze(["externalMu"]);
function ap(r, i) {
  const a = sf(r, i);
  return a.externalMu !== void 0 && Mm(a.externalMu, "opts.externalMu"), a;
}
const ye = 256, be = 8380417, Ir = 4190208, Kv = 1753, Xv = 8347681, _d = -32736, pi = 13, dn = 4096, tr = 131072, jl = 524288, w2 = Math.floor((be - 1) / 88) | 0, bl = Math.floor((be - 1) / 32) | 0, Qv = Object.freeze({
  2: Object.freeze({
    K: 4,
    L: 4,
    D: pi,
    GAMMA1: 2 ** 17,
    GAMMA2: w2,
    TAU: 39,
    ETA: 2,
    OMEGA: 80
  }),
  3: Object.freeze({
    K: 6,
    L: 5,
    D: pi,
    GAMMA1: 2 ** 19,
    GAMMA2: bl,
    TAU: 49,
    ETA: 4,
    OMEGA: 55
  }),
  5: Object.freeze({
    K: 8,
    L: 7,
    D: pi,
    GAMMA1: 2 ** 19,
    GAMMA2: bl,
    TAU: 60,
    ETA: 2,
    OMEGA: 75
  })
}), of = /* @__PURE__ */ (() => {
  const r = new Int32Array(ye);
  r[0] = 1;
  for (let p = 1; p < ye; p++)
    r[p] = r[p - 1] * Kv % be;
  const i = new Int32Array(ye), a = new Float64Array(ye);
  for (let p = 0; p < ye; p++) {
    let m = 0;
    for (let g = 0, w = p; g < 8; g++, w >>= 1)
      m = m << 1 | w & 1;
    const y = r[m], x = y > Ir ? y - be : y;
    i[p] = x, a[p] = x / be;
  }
  const c = r[128] * Xv % be, f = c > Ir ? c - be : c;
  return { zetasS: i, zetasF: a, z1fS: f, z1fF: f / be, invQ: 1 / be, fF: _d / be };
})();
function Dr(r, i) {
  const { zetasS: a, zetasF: s } = of;
  let c = 0;
  for (let f = 128; f >= 2; f >>= 2) {
    const p = f >> 1, m = f << 1;
    for (let y = 0; y < ye; y += m) {
      const x = a[++c], g = s[c], w = c << 1, k = a[w], b = s[w], S = a[w + 1], E = s[w + 1];
      for (let L = i + y, $ = i + y + p; L < $; L++) {
        const K = L + p, H = L + f, F = H + p, _ = r[L], G = r[K], ie = r[H], q = r[F], ee = Math.imul(ie, x) - Math.imul(ie * g | 0, be) | 0, z = Math.imul(q, x) - Math.imul(q * g | 0, be) | 0, Y = _ + ee | 0, Z = _ - ee | 0, de = G + z | 0, ce = G - z | 0, I = Math.imul(de, k) - Math.imul(de * b | 0, be) | 0, R = Math.imul(ce, S) - Math.imul(ce * E | 0, be) | 0;
        r[L] = Y + I | 0, r[K] = Y - I | 0, r[H] = Z + R | 0, r[F] = Z - R | 0;
      }
    }
    c += ye / f;
  }
}
function fo(r, i) {
  const { zetasS: a, zetasF: s, z1fS: c, z1fF: f, fF: p } = of;
  for (let w = 1; w < 64; w <<= 2) {
    const k = w << 1, b = w << 2;
    for (let S = 0, E = 128 / w - 1; S < ye; S += b, E--) {
      const L = E << 1, $ = L + 1, K = a[$], H = s[$], F = a[L], _ = s[L], G = a[E], ie = s[E];
      for (let q = i + S, ee = i + S + w; q < ee; q++) {
        const z = q + w, Y = q + k, Z = Y + w, de = r[q], ce = r[z], I = r[Y], R = r[Z], W = de + ce | 0, O = ce - de | 0, V = Math.imul(O, K) - Math.imul(O * H | 0, be) | 0, J = I + R | 0, C = R - I | 0, T = Math.imul(C, F) - Math.imul(C * _ | 0, be) | 0;
        r[q] = W + J | 0;
        const N = J - W | 0;
        r[Y] = Math.imul(N, G) - Math.imul(N * ie | 0, be) | 0, r[z] = V + T | 0;
        const B = T - V | 0;
        r[Z] = Math.imul(B, G) - Math.imul(B * ie | 0, be) | 0;
      }
    }
  }
  const m = a[3], y = s[3], x = a[2], g = s[2];
  for (let w = i, k = i + 64; w < k; w++) {
    const b = w + 64, S = w + 128, E = w + 192, L = r[w], $ = r[b], K = r[S], H = r[E], F = L + $ | 0, _ = $ - L | 0, G = Math.imul(_, m) - Math.imul(_ * y | 0, be) | 0, ie = K + H | 0, q = H - K | 0, ee = Math.imul(q, x) - Math.imul(q * g | 0, be) | 0, z = F + ie | 0, Y = ie - F | 0;
    r[w] = Math.imul(z, _d) - Math.imul(z * p | 0, be) | 0, r[S] = Math.imul(Y, c) - Math.imul(Y * f | 0, be) | 0;
    const Z = G + ee | 0, de = ee - G | 0;
    r[b] = Math.imul(Z, _d) - Math.imul(Z * p | 0, be) | 0, r[E] = Math.imul(de, c) - Math.imul(de * f | 0, be) | 0;
  }
}
function pd(r, i, a, s) {
  const { invQ: c } = of;
  for (let f = 0; f < ye; f++) {
    const p = i[a + f], m = s[f], y = p * m * c | 0;
    r[f] = Math.imul(p, m) - Math.imul(y, be) | 0;
  }
}
function $a(r, i, a) {
  let s = 0;
  for (let c = i; c < i + ye; c++) {
    const f = r[c], p = f >> 31, m = (f ^ p) - p;
    s |= a - 1 - m >> 31;
  }
  return s !== 0;
}
function cp(r) {
  for (let i = 0; i < ye; i++) {
    let a = r[i];
    a = a + (a >> 31 & be) | 0, r[i] = a - (Ir - a >> 31 & be) | 0;
  }
}
function up(r, i, a, s, c) {
  for (let f = 0; f < ye; f++) {
    let p = a[f] + s[c + f] | 0;
    p = p + (p >> 31 & be) | 0, p = p + (p >> 31 & be) | 0, p = p - (be - 1 - p >> 31 & be) | 0;
    const m = p + 4095 >> pi;
    r[f] = m, i[f] = p - (m << pi);
  }
}
function dp(r, i, a) {
  for (let s = 0; s < 64; s++) {
    const c = s << 2, f = i + s * 5, p = a[c], m = a[c + 1], y = a[c + 2], x = a[c + 3];
    r[f] = p, r[f + 1] = p >> 8 | m << 2, r[f + 2] = m >> 6 | y << 4, r[f + 3] = y >> 4 | x << 6, r[f + 4] = x >> 2;
  }
}
function Jv(r, i, a) {
  for (let s = 0; s < 64; s++) {
    const c = s << 2, f = a + s * 5, p = i[f], m = i[f + 1], y = i[f + 2], x = i[f + 3], g = i[f + 4];
    r[c] = p | (m & 3) << 8, r[c + 1] = m >> 2 | (y & 15) << 6, r[c + 2] = y >> 4 | (x & 63) << 4, r[c + 3] = x >> 6 | g << 2;
  }
}
function e4(r, i, a) {
  for (let s = 0; s < 32; s++) {
    const c = s << 3, f = i + s * 13, p = dn - a[c], m = dn - a[c + 1], y = dn - a[c + 2], x = dn - a[c + 3], g = dn - a[c + 4], w = dn - a[c + 5], k = dn - a[c + 6], b = dn - a[c + 7];
    r[f] = p, r[f + 1] = p >> 8 | m << 5, r[f + 2] = m >> 3, r[f + 3] = m >> 11 | y << 2, r[f + 4] = y >> 6 | x << 7, r[f + 5] = x >> 1, r[f + 6] = x >> 9 | g << 4, r[f + 7] = g >> 4, r[f + 8] = g >> 12 | w << 1, r[f + 9] = w >> 7 | k << 6, r[f + 10] = k >> 2, r[f + 11] = k >> 10 | b << 3, r[f + 12] = b >> 5;
  }
}
function t4(r, i, a, s) {
  for (let c = 0; c < 32; c++) {
    const f = i + (c << 3), p = s + c * 13, m = a[p], y = a[p + 1], x = a[p + 2], g = a[p + 3], w = a[p + 4], k = a[p + 5], b = a[p + 6], S = a[p + 7], E = a[p + 8], L = a[p + 9], $ = a[p + 10], K = a[p + 11], H = a[p + 12];
    r[f] = dn - (m | (y & 31) << 8), r[f + 1] = dn - (y >> 5 | x << 3 | (g & 3) << 11), r[f + 2] = dn - (g >> 2 | (w & 127) << 6), r[f + 3] = dn - (w >> 7 | k << 1 | (b & 15) << 9), r[f + 4] = dn - (b >> 4 | S << 4 | (E & 1) << 12), r[f + 5] = dn - (E >> 1 | (L & 63) << 7), r[f + 6] = dn - (L >> 6 | $ << 2 | (K & 7) << 10), r[f + 7] = dn - (K >> 3 | H << 5);
  }
}
function n4(r, i, a, s) {
  for (let c = 0; c < 32; c++) {
    const f = s + (c << 3), p = i + c * 3, m = 2 - a[f], y = 2 - a[f + 1], x = 2 - a[f + 2], g = 2 - a[f + 3], w = 2 - a[f + 4], k = 2 - a[f + 5], b = 2 - a[f + 6], S = 2 - a[f + 7];
    r[p] = m | y << 3 | x << 6, r[p + 1] = x >> 2 | g << 1 | w << 4 | k << 7, r[p + 2] = k >> 1 | b << 2 | S << 5;
  }
}
function r4(r, i, a, s) {
  for (let c = 0; c < 32; c++) {
    const f = i + (c << 3), p = s + c * 3, m = a[p], y = a[p + 1], x = a[p + 2], g = m & 7, w = m >> 3 & 7, k = m >> 6 | (y & 1) << 2, b = y >> 1 & 7, S = y >> 4 & 7, E = y >> 7 | (x & 3) << 1, L = x >> 2 & 7, $ = x >> 5;
    if ((g | w | k | b | S | E | L | $) > 4 && (g > 4 || w > 4 || k > 4 || b > 4 || S > 4 || E > 4 || L > 4 || $ > 4))
      throw new Error("malformed key s1/s2 outside of ETA range [-2, 2]");
    r[f] = 2 - g, r[f + 1] = 2 - w, r[f + 2] = 2 - k, r[f + 3] = 2 - b, r[f + 4] = 2 - S, r[f + 5] = 2 - E, r[f + 6] = 2 - L, r[f + 7] = 2 - $;
  }
}
function s4(r, i, a, s) {
  for (let c = 0; c < 128; c++) {
    const f = s + (c << 1), p = i + c, m = 4 - a[f], y = 4 - a[f + 1];
    r[p] = m | y << 4;
  }
}
function o4(r, i, a, s) {
  for (let c = 0; c < 128; c++) {
    const f = i + (c << 1), p = s + c, m = a[p], y = m & 15, x = m >> 4;
    if (y > 8 || x > 8)
      throw new Error("malformed key s1/s2 outside of ETA range [-4, 4]");
    r[f] = 4 - y, r[f + 1] = 4 - x;
  }
}
function i4(r, i, a, s) {
  for (let c = 0; c < 64; c++) {
    const f = s + (c << 2), p = i + c * 9, m = tr - a[f], y = tr - a[f + 1], x = tr - a[f + 2], g = tr - a[f + 3];
    r[p] = m, r[p + 1] = m >> 8, r[p + 2] = m >> 16 | y << 2, r[p + 3] = y >> 6, r[p + 4] = y >> 14 | x << 4, r[p + 5] = x >> 4, r[p + 6] = x >> 12 | g << 6, r[p + 7] = g >> 2, r[p + 8] = g >> 10;
  }
}
function l4(r, i, a, s) {
  for (let c = 0; c < 64; c++) {
    const f = i + (c << 2), p = s + c * 9, m = a[p], y = a[p + 1], x = a[p + 2], g = a[p + 3], w = a[p + 4], k = a[p + 5], b = a[p + 6], S = a[p + 7], E = a[p + 8];
    r[f] = tr - (m | y << 8 | (x & 3) << 16), r[f + 1] = tr - (x >> 2 | g << 6 | (w & 15) << 14), r[f + 2] = tr - (w >> 4 | k << 4 | (b & 63) << 12), r[f + 3] = tr - (b >> 6 | S << 2 | E << 10);
  }
}
function a4(r, i, a, s) {
  for (let c = 0; c < 128; c++) {
    const f = s + (c << 1), p = i + c * 5, m = jl - a[f], y = jl - a[f + 1];
    r[p] = m, r[p + 1] = m >> 8, r[p + 2] = m >> 16 | y << 4, r[p + 3] = y >> 4, r[p + 4] = y >> 12;
  }
}
function c4(r, i, a, s) {
  for (let c = 0; c < 128; c++) {
    const f = i + (c << 1), p = s + c * 5, m = a[p], y = a[p + 1], x = a[p + 2], g = a[p + 3], w = a[p + 4];
    r[f] = jl - (m | y << 8 | (x & 15) << 16), r[f + 1] = jl - (x >> 4 | g << 4 | w << 12);
  }
}
function Wa() {
  const r = new ArrayBuffer(200);
  return { st: new Uint8Array(r), st32: new Uint32Array(r) };
}
function wr(r) {
  _1(r), Fv(r), _1(r);
}
function k2(r, i, a, s) {
  const { st: c, st32: f } = r;
  f.fill(0);
  let p = 0;
  const m = (y) => {
    const x = y.length;
    let g = 0;
    if (p === 0 && (y.byteOffset & 3) === 0 && x >= 136) {
      const w = new Uint32Array(y.buffer, y.byteOffset, x >> 2);
      let k = 0;
      for (; x - g >= 136; ) {
        for (let b = 0; b < 34; b++)
          f[b] ^= w[k + b];
        wr(f), k += 34, g += 136;
      }
    }
    for (; g < x; )
      c[p++] ^= y[g++], p === 136 && (wr(f), p = 0);
  };
  m(i), a && m(a), s && m(s), c[p] ^= 31, c[135] ^= 128, wr(f);
}
function zs(r, i, a, s, c) {
  k2(r, i, a, s);
  const { st: f, st32: p } = r;
  let m = 0;
  const y = c.length;
  for (; m < y; ) {
    m > 0 && wr(p);
    const x = Math.min(136, y - m);
    c.set(f.subarray(0, x), m), m += x;
  }
}
function u4(r, i, a, s, c, f) {
  const { st: p, st32: m } = r;
  m.fill(0), p.set(i, 0), p[32] = a, p[33] = s, p[34] = 31, p[167] = 128;
  let y = 0;
  for (; y < ye; ) {
    wr(m);
    for (let x = 0; x < 168 && y < ye; x += 3) {
      const g = (p[x] | p[x + 1] << 8 | p[x + 2] << 16) & 8388607;
      g < be && (c[f + y++] = g);
    }
  }
}
function md(r, i, a, s, c, f, p) {
  const { st: m, st32: y } = r;
  y.fill(0), m.set(i, 0), m[32] = a, m[33] = s, m[34] = 31, m[167] = 128;
  let x = 0;
  for (; x < ye; ) {
    wr(y);
    for (let g = 0; g < 168 && x < ye; g += 3) {
      const w = (m[g] | m[g + 1] << 8 | m[g + 2] << 16) & 8388607;
      w < be && (c[x] += w * f[p + x], x++);
    }
  }
}
function fp(r, i, a, s, c, f) {
  const { st: p, st32: m } = r;
  m.fill(0), p.set(i, 0), p[64] = a & 255, p[65] = a >> 8 & 255, p[66] = 31, p[135] = 128;
  let y = 0;
  if (s === 2)
    for (; y < ye; ) {
      wr(m);
      for (let x = 0; x < 136 && y < ye; x++) {
        const g = p[x], w = g & 15, k = g >> 4;
        w < 15 && (c[f + y++] = 2 - (w - (205 * w >> 10) * 5)), k < 15 && y < ye && (c[f + y++] = 2 - (k - (205 * k >> 10) * 5));
      }
    }
  else
    for (; y < ye; ) {
      wr(m);
      for (let x = 0; x < 136 && y < ye; x++) {
        const g = p[x], w = g & 15, k = g >> 4;
        w < 9 && (c[f + y++] = 4 - w), k < 9 && y < ye && (c[f + y++] = 4 - k);
      }
    }
}
function hp(r, i, a, s) {
  s.fill(0), k2(r, i, null, null);
  const { st: c, st32: f } = r;
  let p = (c[0] | c[1] << 8 | c[2] << 16 | c[3] << 24) >>> 0, m = (c[4] | c[5] << 8 | c[6] << 16 | c[7] << 24) >>> 0, y = 8;
  const x = ye - a;
  for (let g = x; g < ye; g++) {
    let w;
    do
      y >= 136 && (wr(f), y = 0), w = c[y++];
    while (w > g);
    s[g] = s[w];
    const k = g - x < 32 ? p & 1 : m & 1;
    g - x < 32 ? p >>>= 1 : m >>>= 1, s[w] = 1 - (k << 1);
  }
}
function d4(r) {
  const i = r === bl, a = 2 * r;
  return { highBitsAndPackW1: (p, m, y, x, g) => {
    if (i)
      for (let w = 0; w < ye; w += 2) {
        let k = p[m + w];
        k = k + (k >> 31 & be) | 0, k = k - (be - 1 - k >> 31 & be) | 0, p[m + w] = k;
        const b = Math.imul(k + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        y[m + w] = b;
        let S = p[m + w + 1];
        S = S + (S >> 31 & be) | 0, S = S - (be - 1 - S >> 31 & be) | 0, p[m + w + 1] = S;
        const E = Math.imul(S + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        y[m + w + 1] = E, x[g++] = b | E << 4;
      }
    else
      for (let w = 0; w < ye; w += 4) {
        let k = p[m + w];
        k = k + (k >> 31 & be) | 0, k = k - (be - 1 - k >> 31 & be) | 0, p[m + w] = k;
        let b = Math.imul(k + 127 >> 7, 11275) + (1 << 23) >> 24;
        b ^= 43 - b >> 31 & b, y[m + w] = b;
        let S = p[m + w + 1];
        S = S + (S >> 31 & be) | 0, S = S - (be - 1 - S >> 31 & be) | 0, p[m + w + 1] = S;
        let E = Math.imul(S + 127 >> 7, 11275) + (1 << 23) >> 24;
        E ^= 43 - E >> 31 & E, y[m + w + 1] = E;
        let L = p[m + w + 2];
        L = L + (L >> 31 & be) | 0, L = L - (be - 1 - L >> 31 & be) | 0, p[m + w + 2] = L;
        let $ = Math.imul(L + 127 >> 7, 11275) + (1 << 23) >> 24;
        $ ^= 43 - $ >> 31 & $, y[m + w + 2] = $;
        let K = p[m + w + 3];
        K = K + (K >> 31 & be) | 0, K = K - (be - 1 - K >> 31 & be) | 0, p[m + w + 3] = K;
        let H = Math.imul(K + 127 >> 7, 11275) + (1 << 23) >> 24;
        H ^= 43 - H >> 31 & H, y[m + w + 3] = H, x[g++] = b | E << 6, x[g++] = E >> 2 | $ << 4, x[g++] = $ >> 4 | H << 2;
      }
  }, lowBitsSub: (p, m, y, x) => {
    if (i)
      for (let g = 0; g < ye; g++) {
        let w = x[g];
        w = w + (w >> 31 & be) | 0, w = w - (Ir - w >> 31 & be) | 0;
        let k = y[m + g] - w | 0;
        k = k + (k >> 31 & be) | 0, k = k - (be - 1 - k >> 31 & be) | 0;
        const b = Math.imul(k + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        let S = k - Math.imul(b, a) | 0;
        S = S - (Ir - S >> 31 & be) | 0, p[m + g] = S;
      }
    else
      for (let g = 0; g < ye; g++) {
        let w = x[g];
        w = w + (w >> 31 & be) | 0, w = w - (Ir - w >> 31 & be) | 0;
        let k = y[m + g] - w | 0;
        k = k + (k >> 31 & be) | 0, k = k - (be - 1 - k >> 31 & be) | 0;
        let b = Math.imul(k + 127 >> 7, 11275) + (1 << 23) >> 24;
        b ^= 43 - b >> 31 & b;
        let S = k - Math.imul(b, a) | 0;
        S = S - (Ir - S >> 31 & be) | 0, p[m + g] = S;
      }
  }, useHintAndPackW1: (p, m, y, x) => {
    if (i)
      for (let g = 0; g < ye; g += 2) {
        let w = p[g];
        w = w + (w >> 31 & be) | 0, w = w - (be - 1 - w >> 31 & be) | 0;
        let k = Math.imul(w + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        if (m[g]) {
          let E = w - Math.imul(k, a) | 0;
          E = E - (Ir - E >> 31 & be) | 0, k = E > 0 ? k + 1 & 15 : k - 1 & 15;
        }
        let b = p[g + 1];
        b = b + (b >> 31 & be) | 0, b = b - (be - 1 - b >> 31 & be) | 0;
        let S = Math.imul(b + 127 >> 7, 1025) + (1 << 21) >> 22 & 15;
        if (m[g + 1]) {
          let E = b - Math.imul(S, a) | 0;
          E = E - (Ir - E >> 31 & be) | 0, S = E > 0 ? S + 1 & 15 : S - 1 & 15;
        }
        y[x++] = k | S << 4;
      }
    else {
      const g = (w) => {
        let k = p[w];
        k = k + (k >> 31 & be) | 0, k = k - (be - 1 - k >> 31 & be) | 0;
        let b = Math.imul(k + 127 >> 7, 11275) + (1 << 23) >> 24;
        if (b ^= 43 - b >> 31 & b, m[w]) {
          let S = k - Math.imul(b, a) | 0;
          S = S - (Ir - S >> 31 & be) | 0, b = S > 0 ? b === 43 ? 0 : b + 1 : b === 0 ? 43 : b - 1;
        }
        return b;
      };
      for (let w = 0; w < ye; w += 4) {
        const k = g(w), b = g(w + 1), S = g(w + 2), E = g(w + 3);
        y[x++] = k | b << 6, y[x++] = b >> 2 | S << 4, y[x++] = S >> 4 | E << 2;
      }
    }
  } };
}
function f4(r) {
  const i = r, { K: a, L: s, GAMMA1: c, GAMMA2: f, TAU: p, ETA: m, OMEGA: y } = i, { CRH_BYTES: x, TR_BYTES: g, C_TILDE_BYTES: w, securityLevel: k } = i;
  if (![2, 4].includes(m))
    throw new Error("Wrong ETA");
  if (![tr, jl].includes(c))
    throw new Error("Wrong GAMMA1");
  if (![w2, bl].includes(f))
    throw new Error("Wrong GAMMA2");
  const b = p * m, S = f === bl, E = 1 / be, { highBitsAndPackW1: L, lowBitsSub: $, useHintAndPackW1: K } = d4(f), H = m === 2 ? 96 : 128, F = c === tr ? 576 : 640, _ = S ? 128 : 192, G = 32 + a * 320, ie = 64 + g + (s + a) * H + a * 416, q = w + s * F + y + a, ee = m === 2 ? n4 : s4, z = m === 2 ? r4 : o4, Y = c === tr ? i4 : a4, Z = c === tr ? l4 : c4, de = (W, O, V, J, C) => {
    const T = J, N = J + 256, B = J + 512, X = J + 768;
    if (s === 7) {
      const ne = J + 1024, se = J + 1280, ue = J + 1536;
      for (let ae = 0; ae < ye; ae++) {
        const me = V[T + ae] * C[ae] + V[N + ae] * C[256 + ae] + V[B + ae] * C[512 + ae] + V[X + ae] * C[768 + ae] + V[ne + ae] * C[1024 + ae] + V[se + ae] * C[1280 + ae] + V[ue + ae] * C[1536 + ae];
        W[O + ae] = me - (me * E | 0) * be | 0;
      }
    } else if (s === 5) {
      const ne = J + 1024;
      for (let se = 0; se < ye; se++) {
        const ue = V[T + se] * C[se] + V[N + se] * C[256 + se] + V[B + se] * C[512 + se] + V[X + se] * C[768 + se] + V[ne + se] * C[1024 + se];
        W[O + se] = ue - (ue * E | 0) * be | 0;
      }
    } else
      for (let ne = 0; ne < ye; ne++) {
        const se = V[T + ne] * C[ne] + V[N + ne] * C[256 + ne] + V[B + ne] * C[512 + ne] + V[X + ne] * C[768 + ne];
        W[O + ne] = se - (se * E | 0) * be | 0;
      }
  }, ce = (W, O, V, J, C, T) => {
    const { st: N, st32: B } = W;
    B.fill(0), N.set(O, 0), N[64] = V & 255, N[65] = V >> 8 & 255, N[66] = 31, N[135] = 128;
    let X = 0;
    for (let ne = 0; ne < 4; ne++)
      wr(B), J.set(N.subarray(0, 136), X), X += 136;
    wr(B), J.set(N.subarray(0, F - 544), X), Z(C, T, J, 0);
  }, I = 32, R = Object.freeze({
    info: Object.freeze({ type: "internal-ml-dsa" }),
    lengths: Object.freeze({
      secretKey: ie,
      publicKey: G,
      seed: 32,
      signature: q,
      signRand: I
    }),
    keygen: (W) => {
      const O = new Uint8Array(34), V = W === void 0;
      V && (W = np(32)), Jn(W, 32, "seed"), O.set(W), V && xr(W), O[32] = a, O[33] = s;
      const J = Wa(), C = new Uint8Array(128), T = new Int32Array(s * ye), N = new Int32Array(a * ye), B = new Int32Array(s * ye), X = new Float64Array(ye), ne = new Int32Array(ye), se = new Int32Array(ye), ue = new Int32Array(ye);
      try {
        zs(J, O, null, null, C);
        const ae = C.subarray(0, 32), me = C.subarray(32, 96), Fe = C.subarray(96, 128);
        for (let ge = 0; ge < s; ge++)
          fp(J, me, ge, m, T, ge * ye);
        for (let ge = 0; ge < a; ge++)
          fp(J, me, s + ge, m, N, ge * ye);
        B.set(T);
        for (let ge = 0; ge < s; ge++)
          Dr(B, ge * ye);
        const _e = new Uint8Array(G);
        _e.set(ae, 0);
        const ve = new Uint8Array(ie);
        ve.set(ae, 0), ve.set(Fe, 32);
        let Ie = 64 + g;
        for (let ge = 0; ge < s; ge++, Ie += H)
          ee(ve, Ie, T, ge * ye);
        for (let ge = 0; ge < a; ge++, Ie += H)
          ee(ve, Ie, N, ge * ye);
        for (let ge = 0, Ae = 32; ge < a; ge++, Ae += 320, Ie += 416) {
          X.fill(0);
          for (let Ce = 0; Ce < s; Ce++)
            md(J, ae, Ce, ge, X, B, Ce * ye);
          for (let Ce = 0; Ce < ye; Ce++) {
            const Ee = X[Ce];
            ne[Ce] = Ee - (Ee * E | 0) * be | 0;
          }
          fo(ne, 0), up(ue, se, ne, N, ge * ye), dp(_e, Ae, ue), e4(ve, Ie, se);
        }
        return zs(J, _e, null, null, ve.subarray(64, 64 + g)), { publicKey: _e, secretKey: ve };
      } finally {
        xr(J.st, O, C, T, N, B, ne, se, ue), X.fill(0);
      }
    },
    getPublicKey: (W) => {
      Jn(W, ie, "secretKey");
      const O = W.subarray(0, 32), V = Wa(), J = new Int32Array(s * ye), C = new Int32Array(a * ye), T = new Float64Array(ye), N = new Int32Array(ye), B = new Int32Array(ye);
      try {
        let X = 64 + g;
        for (let se = 0; se < s; se++, X += H)
          z(J, se * ye, W, X), Dr(J, se * ye);
        for (let se = 0; se < a; se++, X += H)
          z(C, se * ye, W, X);
        const ne = new Uint8Array(G);
        ne.set(O, 0);
        for (let se = 0, ue = 32; se < a; se++, ue += 320) {
          T.fill(0);
          for (let ae = 0; ae < s; ae++)
            md(V, O, ae, se, T, J, ae * ye);
          for (let ae = 0; ae < ye; ae++) {
            const me = T[ae];
            N[ae] = me - (me * E | 0) * be | 0;
          }
          fo(N, 0), up(B, N, N, C, se * ye), dp(ne, ue, B);
        }
        return ne;
      } finally {
        xr(V.st, J, C, N, B), T.fill(0);
      }
    },
    // NOTE: random is optional.
    sign: (W, O, V = {}) => {
      V = hd(V, lp), V = ap(V, lp);
      const { extraEntropy: J, externalMu: C = !1 } = V;
      C ? Jn(W, x, "mu") : Jn(W, void 0, "msg");
      const T = J === !1 || J === void 0, N = J === !1 ? new Uint8Array(32) : J === void 0 ? np(I) : J;
      Jn(N, 32, "extraEntropy");
      const B = new Int32Array(s * ye), X = new Int32Array(a * ye), ne = new Int32Array(a * ye);
      try {
        Jn(O, ie, "secretKey");
        let et = 64 + g;
        for (let rt = 0; rt < s; rt++, et += H)
          z(B, rt * ye, O, et), Dr(B, rt * ye);
        for (let rt = 0; rt < a; rt++, et += H)
          z(X, rt * ye, O, et), Dr(X, rt * ye);
        for (let rt = 0; rt < a; rt++, et += 416)
          t4(ne, rt * ye, O, et), Dr(ne, rt * ye);
      } catch (et) {
        throw xr(B, X, ne), T && xr(N), et;
      }
      const se = O.subarray(0, 32), ue = O.subarray(32, 64), ae = O.subarray(64, 64 + g), me = Wa(), Fe = new Int32Array(a * s * ye), _e = C ? W : new Uint8Array(x), ve = new Uint8Array(x), Ie = new Uint8Array(F), ge = new Int32Array(s * ye), Ae = new Int32Array(s * ye), Ce = new Int32Array(a * ye), Ee = new Uint8Array(a * ye), Oe = new Uint8Array(x + a * _), $e = new Uint8Array(w), Qe = new Int32Array(ye), Ne = new Int32Array(s * ye), tt = new Int32Array(ye), Je = new Int32Array(a * ye), Ke = new Uint8Array(y + a);
      try {
        for (let et = 0; et < a; et++)
          for (let rt = 0; rt < s; rt++)
            u4(me, se, rt, et, Fe, (et * s + rt) * ye);
        C || zs(me, ae, W, null, _e), zs(me, ue, N, _e, ve), T && xr(N), Oe.set(_e, 0);
        e: for (let et = 0; ; ) {
          for (let We = 0; We < s; We++, et++)
            ce(me, ve, et, Ie, ge, We * ye);
          Ae.set(ge);
          for (let We = 0; We < s; We++)
            Dr(Ae, We * ye);
          for (let We = 0, at = x; We < a; We++, at += _) {
            const gt = We * ye;
            de(Ce, gt, Fe, We * s * ye, Ae), fo(Ce, gt), L(Ce, gt, Ee, Oe, at);
          }
          zs(me, Oe, null, null, $e), hp(me, $e, p, Qe), Dr(Qe, 0);
          for (let We = 0; We < s; We++) {
            const at = We * ye;
            pd(tt, B, at, Qe), fo(tt, 0), cp(tt);
            for (let gt = 0; gt < ye; gt++)
              Ne[at + gt] = tt[gt] + ge[at + gt] | 0;
            if ($a(Ne, at, c - b))
              continue e;
          }
          for (let We = 0; We < a; We++) {
            const at = We * ye;
            if (pd(tt, X, at, Qe), fo(tt, 0), $(Je, at, Ce, tt), $a(Je, at, f - b))
              continue e;
          }
          let rt = 0;
          Ke.fill(0);
          for (let We = 0; We < a; We++) {
            const at = We * ye;
            if (pd(tt, ne, at, Qe), fo(tt, 0), cp(tt), $a(tt, 0, f))
              continue e;
            for (let gt = 0; gt < ye; gt++) {
              const Ve = Je[at + gt] + tt[gt] | 0;
              if (Ve > f || Ve < -f || Ve === -f && Ee[at + gt] !== 0) {
                if (rt >= y)
                  continue e;
                Ke[rt++] = gt;
              }
            }
            Ke[y + We] = rt;
          }
          const Ot = new Uint8Array(q);
          Ot.set($e, 0);
          let Ft = w;
          for (let We = 0; We < s; We++, Ft += F)
            Y(Ot, Ft, Ne, We * ye);
          return Ot.set(Ke, Ft), Ot;
        }
      } finally {
        xr(me.st, Fe, B, X, ne, ve, Ie, ge, Ae, Ce, Ee, Oe, $e, Qe, Ne, tt, Je, Ke), T && xr(N), C || xr(_e);
      }
    },
    verify: (W, O, V, J = {}) => {
      J = ap(J, Gv);
      const { externalMu: C = !1 } = J;
      C ? Jn(O, x, "mu") : Jn(O, void 0, "msg"), Jn(V, G, "publicKey"), Jn(W, q, "signature");
      const T = Hv(W), N = T.subarray(0, w), B = w + s * F;
      let X = 0;
      for (let Ee = 0; Ee < a; Ee++) {
        const Oe = T[B + y + Ee];
        if (Oe < X || Oe > y)
          return !1;
        for (let $e = X + 1; $e < Oe; $e++)
          if (T[B + $e] <= T[B + $e - 1])
            return !1;
        X = Oe;
      }
      for (let Ee = X; Ee < y; Ee++)
        if (T[B + Ee] !== 0)
          return !1;
      const ne = new Int32Array(s * ye);
      for (let Ee = 0; Ee < s; Ee++) {
        if (Z(ne, Ee * ye, T, w + Ee * F), $a(ne, Ee * ye, c - b))
          return !1;
        Dr(ne, Ee * ye);
      }
      const se = Wa(), ue = V.subarray(0, 32), ae = new Uint8Array(g);
      zs(se, V, null, null, ae);
      const me = C ? O : new Uint8Array(x);
      C || zs(se, ae, O, null, me);
      const Fe = new Int32Array(ye);
      hp(se, N, p, Fe), Dr(Fe, 0);
      const _e = new Uint8Array(x + a * _);
      _e.set(me, 0);
      const ve = new Float64Array(ye), Ie = new Int32Array(ye), ge = new Int32Array(ye), Ae = new Uint8Array(ye);
      for (let Ee = 0, Oe = 0, $e = x; Ee < a; Ee++, $e += _) {
        Jv(ge, V, 32 + Ee * 320);
        for (let Ne = 0; Ne < ye; Ne++)
          ge[Ne] <<= pi;
        Dr(ge, 0), ve.fill(0);
        for (let Ne = 0; Ne < s; Ne++)
          md(se, ue, Ne, Ee, ve, ne, Ne * ye);
        for (let Ne = 0; Ne < ye; Ne++) {
          const tt = ge[Ne], Je = Fe[Ne], Ke = Math.imul(tt, Je) - Math.imul(tt * Je * E | 0, be) | 0, et = ve[Ne] - Ke;
          Ie[Ne] = et - (et * E | 0) * be | 0;
        }
        fo(Ie, 0);
        const Qe = T[B + y + Ee];
        for (let Ne = Oe; Ne < Qe; Ne++)
          Ae[T[B + Ne]] = 1;
        K(Ie, Ae, _e, $e);
        for (let Ne = Oe; Ne < Qe; Ne++)
          Ae[T[B + Ne]] = 0;
        Oe = Qe;
      }
      const Ce = new Uint8Array(w);
      return zs(se, _e, null, null, Ce), g2(N, Ce);
    }
  });
  return Object.freeze({
    info: Object.freeze({ type: "ml-dsa" }),
    internal: R,
    securityLevel: k,
    keygen: R.keygen,
    lengths: R.lengths,
    getPublicKey: R.getPublicKey,
    sign: (W, O, V = {}) => {
      V = hd(V);
      const J = op(W, V.context), C = R.sign(J, O, {
        extraEntropy: V.extraEntropy,
        externalMu: !1
      });
      return xr(J), C;
    },
    verify: (W, O, V, J = {}) => (J = sp(J), Jn(W, void 0, "signature"), R.verify(W, op(O, J.context), V, { externalMu: !1 })),
    prehash: (W) => {
      v2(W, k);
      const O = W;
      return Object.freeze({
        info: Object.freeze({ type: "hashml-dsa" }),
        securityLevel: k,
        lengths: R.lengths,
        keygen: R.keygen,
        getPublicKey: R.getPublicKey,
        sign: (V, J, C = {}) => {
          C = hd(C);
          const T = ip(O, V, C.context), N = R.sign(T, J, {
            extraEntropy: C.extraEntropy,
            externalMu: !1
          });
          return xr(T), N;
        },
        verify: (V, J, C, T = {}) => (T = sp(T), Jn(V, void 0, "signature"), R.verify(V, ip(O, J, T.context), C, {
          externalMu: !1
        }))
      });
    }
  });
}
const h4 = f4({
  ...Qv[3],
  CRH_BYTES: 64,
  TR_BYTES: 64,
  C_TILDE_BYTES: 48,
  securityLevel: 192
}), j2 = 6e5, b2 = "ML-DSA-65", S2 = new TextEncoder(), pp = (r) => crypto.getRandomValues(new Uint8Array(r));
async function E2(r, i) {
  const a = await crypto.subtle.importKey(
    "raw",
    S2.encode(r),
    "PBKDF2",
    !1,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: i, iterations: j2, hash: "SHA-256" },
    a,
    { name: "AES-GCM", length: 256 },
    !1,
    ["encrypt", "decrypt"]
  );
}
async function p4(r) {
  const i = pp(16), a = pp(12), s = await E2(r, i), c = {};
  for (const y of jo)
    if (y.name === "Solana") {
      const { secretKey: x, publicKey: g } = kv.keygen();
      c[y.name] = Tm.encode(
        new Uint8Array([...x, ...g])
      ), x.fill(0);
    } else {
      const x = _v.utils.randomSecretKey();
      c[y.name] = px.encode(x), x.fill(0);
    }
  const f = h4.keygen();
  c[b2] = ho.encode(f.secretKey), f.secretKey.fill(0);
  const p = S2.encode(JSON.stringify(c)), m = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: a },
    s,
    p
  );
  return p.fill(0), JSON.stringify({
    format: "eukleia-test-only-v1",
    kdf: "PBKDF2-SHA256",
    iterations: j2,
    cipher: "AES-256-GCM",
    salt: ho.encode(i),
    iv: ho.encode(a),
    ciphertext: ho.encode(new Uint8Array(m))
  });
}
async function m4(r, i) {
  const a = JSON.parse(r);
  if (a.format !== "eukleia-test-only-v1") throw Error();
  const s = await E2(
    i,
    new Uint8Array(ho.decode(a.salt))
  ), c = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: new Uint8Array(ho.decode(a.iv)) },
    s,
    new Uint8Array(ho.decode(a.ciphertext))
  ), f = JSON.parse(new TextDecoder().decode(c));
  return new Uint8Array(c).fill(0), f;
}
function y4({ user: r }) {
  const i = "eukleia.test-keys.v1." + r, [a, s] = A.useState(() => {
    try {
      return !!localStorage.getItem(i);
    } catch {
      return !1;
    }
  }), c = A.useRef(null), [f, p] = A.useState("wallet"), [m, y] = A.useState("Solana"), [x, g] = A.useState(""), [w, k] = A.useState(""), [b, S] = A.useState(!1), [E, L] = A.useState(!1), $ = f === "quantum" ? b2 : m, K = () => {
    g(""), k(""), L(!1), c.current?.querySelector("form")?.reset();
  };
  function H(_) {
    K(), p(_), c.current?.showModal();
  }
  A.useEffect(() => {
    if (!x) return;
    const _ = () => g(""), G = setTimeout(_, 2e4);
    return window.addEventListener("blur", _), document.addEventListener("visibilitychange", _), () => {
      clearTimeout(G), window.removeEventListener("blur", _), document.removeEventListener("visibilitychange", _);
    };
  }, [x]);
  async function F(_) {
    _.preventDefault();
    const G = _.currentTarget, ie = new FormData(G), q = String(ie.get("password"));
    if (k(""), !a && q !== ie.get("repeat")) {
      k("Passwords do not match.");
      return;
    }
    S(!0);
    try {
      const ee = localStorage.getItem(i);
      if (a) {
        if (!ee) throw Error();
        const z = await m4(ee, q);
        if (!c.current?.open || document.hidden) return;
        if (f === "backup") {
          const Y = URL.createObjectURL(
            new Blob([ee], { type: "application/json" })
          ), Z = document.createElement("a");
          Z.href = Y, Z.download = "eukleia-test-keys.encrypted.json", Z.click(), setTimeout(() => URL.revokeObjectURL(Y), 1e4), c.current.close();
        } else g(z[$]);
      } else {
        if (ee) {
          s(!0);
          return;
        }
        const z = await p4(q);
        if (!c.current?.open) return;
        localStorage.getItem(i) || localStorage.setItem(i, z), s(!0), L(!0);
      }
    } catch {
      k(
        a ? "Unable to unlock. Check your password and local data." : "Could not create test keys. Check browser storage."
      );
    } finally {
      G.reset(), S(!1);
    }
  }
  return /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack ed-keys", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
      /* @__PURE__ */ n.jsx("b", { children: "Wallets & keys" }),
      /* @__PURE__ */ n.jsx("small", { children: "Test only" })
    ] }),
    /* @__PURE__ */ n.jsx("small", { children: "Separate from the demo portfolio. Never send funds to test wallets." }),
    /* @__PURE__ */ n.jsxs("button", { disabled: b, onClick: () => H("wallet"), children: [
      /* @__PURE__ */ n.jsx(Jy, {}),
      "Wallet keys · ",
      jo.length,
      " networks"
    ] }),
    /* @__PURE__ */ n.jsxs("button", { disabled: b, onClick: () => H("quantum"), children: [
      /* @__PURE__ */ n.jsx(cg, {}),
      "Post-quantum key"
    ] }),
    a && /* @__PURE__ */ n.jsxs("button", { disabled: b, onClick: () => H("backup"), children: [
      /* @__PURE__ */ n.jsx(Ky, {}),
      "Export all · Encrypted JSON"
    ] }),
    /* @__PURE__ */ n.jsx("dialog", { ref: c, "aria-label": "Test key management", onClose: K, children: /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
        /* @__PURE__ */ n.jsx("b", { children: f === "quantum" ? "Post-quantum key" : f === "backup" ? "Export all keys" : "Wallet keys" }),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-label": "Close keys",
            onClick: () => c.current?.close(),
            children: /* @__PURE__ */ n.jsx(Rt, {})
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx("small", { children: f === "quantum" ? "ML-DSA-65 · Standalone signing key. Not connected to trades or recovery." : f === "backup" ? "All test networks and ML-DSA-65. Restore in the app is not available yet." : "One independent test key per network. No real funds." }),
      E && /* @__PURE__ */ n.jsx("small", { role: "status", children: "Test keys created on this device." }),
      a && f === "wallet" && !x && /* @__PURE__ */ n.jsx(
        "select",
        {
          disabled: b,
          "aria-label": "Wallet network",
          value: m,
          onChange: (_) => y(_.target.value),
          children: jo.map((_) => /* @__PURE__ */ n.jsx("option", { children: _.name }, _.id))
        }
      ),
      x ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
        /* @__PURE__ */ n.jsxs("b", { children: [
          $,
          " ·",
          " ",
          f === "quantum" ? "Base64" : m === "Solana" ? "Base58" : "Hex"
        ] }),
        /* @__PURE__ */ n.jsx("small", { children: "Private test key. Keep it secret. Hides after 20 seconds." }),
        /* @__PURE__ */ n.jsx(
          "textarea",
          {
            "aria-label": "Private test key",
            spellCheck: !1,
            readOnly: !0,
            value: x,
            onFocus: (_) => _.target.select()
          }
        ),
        /* @__PURE__ */ n.jsx("button", { onClick: () => g(""), children: "Hide key" })
      ] }) : /* @__PURE__ */ n.jsxs("form", { className: "ed-stack", onSubmit: F, children: [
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
        w && /* @__PURE__ */ n.jsx("small", { role: "alert", children: w }),
        /* @__PURE__ */ n.jsxs("button", { className: "ed-primary", disabled: b, children: [
          /* @__PURE__ */ n.jsx(Dd, {}),
          b ? "Working…" : a ? f === "backup" ? "Download encrypted file" : "Reveal private test key" : "Create test keys"
        ] })
      ] })
    ] }) })
  ] });
}
const C2 = { BTC: 8253038, ETH: 1, BNB: 56, SOL: 792703809 }, N2 = Object.keys(C2), g4 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
function x4() {
  const [r, i] = A.useState([]), [a, s] = A.useState();
  return A.useEffect(() => {
    let c, f, p;
    async function m() {
      const w = new AbortController();
      c = w;
      const k = window.setTimeout(() => w.abort(), 9e3);
      try {
        const b = await fetch("https://api.coinbase.com/v2/exchange-rates?currency=USD", {
          signal: w.signal,
          cache: "no-store",
          referrerPolicy: "no-referrer"
        });
        if (!b.ok) throw new Error("Rates unavailable");
        const { data: S } = await b.json();
        if (S.currency !== "USD") throw new Error("Unexpected currency");
        const E = N2.map((L) => 1 / Number(S.rates[L]));
        w === c && i(E);
      } catch {
        w === c && i([]);
      } finally {
        clearTimeout(k);
      }
    }
    async function y() {
      const w = new AbortController();
      p = w;
      const k = window.setTimeout(() => w.abort(), 5e3), b = performance.now();
      try {
        const S = await fetch("style.css", {
          method: "HEAD",
          cache: "no-store",
          signal: w.signal
        });
        p === w && s(S.ok ? Math.round(performance.now() - b) : void 0);
      } catch {
        p === w && s(void 0);
      } finally {
        clearTimeout(k);
      }
    }
    function x() {
      c?.abort(), c = void 0, clearInterval(f), p?.abort(), p = void 0;
    }
    function g() {
      if (x(), !document.hidden && (i([]), location.protocol.startsWith("http"))) {
        const w = () => {
          y(), m();
        };
        w(), f = window.setInterval(w, 3e4);
      }
    }
    return g(), document.addEventListener("visibilitychange", g), () => {
      x(), document.removeEventListener("visibilitychange", g);
    };
  }, []), { prices: r, ping: a };
}
const v4 = {
  X: /* @__PURE__ */ n.jsx("path", { d: "M3 3h5l13 18h-5zM21 3l-7.6 8.6M3 21l7.5-8.5" }),
  Telegram: /* @__PURE__ */ n.jsx("path", { d: "M2 11 22 3l-4 18-7-5-4 3v-6Zm5 2 10-6-6 9" }),
  Discord: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx("path", { d: "M9 5 5 6Q2 10 2 17l5 2 1-2q4 1 8 0l1 2 5-2q0-7-3-11l-4-1-1 2H10Z" }),
    /* @__PURE__ */ n.jsx("circle", { cx: "8.5", cy: "12.5", r: "1" }),
    /* @__PURE__ */ n.jsx("circle", { cx: "15.5", cy: "12.5", r: "1" })
  ] }),
  Docs: null
};
function w4({ active: r, openPresets: i }) {
  const { prices: a, ping: s } = x4();
  return /* @__PURE__ */ n.jsxs("footer", { className: "ed-status", "aria-label": "Connection and resources", children: [
    /* @__PURE__ */ n.jsxs("button", { className: "ed-preset-link", "aria-label": "Trade presets · P" + (r + 1), "aria-haspopup": "dialog", onClick: i, children: [
      /* @__PURE__ */ n.jsx(rc, {}),
      /* @__PURE__ */ n.jsx("span", { children: "Presets" }),
      /* @__PURE__ */ n.jsxs("b", { children: [
        "P",
        r + 1
      ] })
    ] }),
    /* @__PURE__ */ n.jsx("div", { className: "ed-quotes", "aria-label": "Coinbase USD prices", title: "Coinbase · USD market prices · Demo trades use simulated prices", children: N2.map((c, f) => /* @__PURE__ */ n.jsxs("span", { children: [
      /* @__PURE__ */ n.jsx("img", { src: "relay-chains/" + C2[c] + ".webp", alt: c, title: c }),
      Number.isFinite(a[f]) && a[f] > 0 ? g4.format(a[f]) : "—"
    ] }, c)) }),
    /* @__PURE__ */ n.jsxs("span", { title: "HTTP response time to Eukleia", "data-ready": s !== void 0, children: [
      /* @__PURE__ */ n.jsx(ug, {}),
      /* @__PURE__ */ n.jsx("span", { className: "ed-status-label", children: "Ping" }),
      s ?? "—",
      " ms"
    ] }),
    /* @__PURE__ */ n.jsx("div", { className: "ed-resources", children: Object.entries(v4).map(([c, f]) => /* @__PURE__ */ n.jsxs("button", { type: "button", "aria-label": c + " · Coming soon", "aria-disabled": "true", title: c + " · Coming soon", children: [
      f ? /* @__PURE__ */ n.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round", strokeLinecap: "round", "aria-hidden": "true", children: f }) : /* @__PURE__ */ n.jsx(qy, {}),
      c !== "X" && /* @__PURE__ */ n.jsx("span", { className: f ? "ed-status-label" : "", children: c })
    ] }, c)) })
  ] });
}
const T2 = 1797279419187, er = {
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
}, k4 = { "bnbchain.org": "2020-01-13T02:45:58.319Z", "superinuofficial.com": "2026-10-07T21:30:45Z", "penguinonsol.com": "2026-01-23T01:32:41Z", "solana.com": "1993-04-16T04:00:00Z", "sol.site": "2025-11-28T05:11:39.000Z", "perpsfun.live": "2026-12-11T06:19:52.339Z", "hyperfoundation.org": "2024-09-02T10:08:43.793Z", "tron.network": "2017-08-13T05:31:17.157Z", "xmasinu.com": "2026-11-22T04:59:49Z", "ethereum.org": "2013-11-27T20:51:15.816Z" }, j4 = { solana: { name: "Solana", bio: "The high performance network powering internet capital markets, payments, AI agents, stocks, memes, and crypto apps.", joined: "Thu Jan 11 05:47:40 +0000 2018", followers: 4211754, following: 3781, verified: !0, avatar: "network-marks/x-solana.jpg", banner: "network-marks/x-banner.jpg" }, trondao: { name: "TRON DAO", bio: "TRON is dedicated to building the infrastructure for a decentralized internet. 🌐", joined: "Sun Aug 06 16:20:28 +0000 2017", followers: 1750244, following: 427, avatar: "network-marks/x-trondao.jpg" }, trylendr: { name: "Lendr", bio: "P2P lending for your assets. Borrow USDC against what you hold or lend on terms you set.", joined: "Sun Nov 22 19:19:09 +0000 2026", followers: 888, following: 1, avatar: "network-marks/x-trylendr.jpg" }, xmasinu_: { name: "xmas inu", bio: `christmas is approaching
dog has been notified
he must do the christmas`, joined: "Thu Nov 19 20:36:24 +0000 2026", followers: 1815, following: 14, avatar: "network-marks/x-xmasinu_.jpg" }, bnbchain: { name: "BNB Chain", bio: "The blockchain with superior distribution and deep liquidity, built for global markets and the next billion users.", joined: "Wed Oct 17 06:59:23 +0000 2018", followers: 3870929, following: 565, avatar: "network-marks/x-bnbchain.jpg" }, ethereum: { name: "Ethereum", bio: "The universal platform for crypto, blockchain apps, stablecoins & decentralized tech. An account about the Ethereum ecosystem maintained by @ethereumfndn.", joined: "Sun Jan 26 19:15:24 +0000 2014", followers: 4532779, following: 0, avatar: "network-marks/x-ethereum.jpg" }, superinuog: { name: "Super Inu official", bio: `DEW9dSN6QpWyNthphCpMmAbZP1Q4cEKR9xQXAri98WDP

community run only - no dev team 

https://t.co/58kjbILpff

official community page`, joined: "Wed Jan 12 02:38:39 +0000 2022", followers: 6129, following: 9, avatar: "network-marks/x-superinuog.jpg" }, hyperliquidx: { name: "Hyperliquid", bio: "Infrastructure to house all finance. Trade crypto, commodities, indices, FX, and real-world assets onchain, 24/7. Not directed at UK persons.", joined: "Wed May 18 20:16:31 +0000 2022", followers: 445946, following: 9, avatar: "network-marks/x-hyperliquidx.jpg" }, perpsfun_: { name: "PerpsFun", bio: "Launch it. Perp it.", joined: "Fri Dec 11 15:36:51 +0000 2026", followers: 21, following: 6, avatar: "network-marks/x-perpsfun_.jpg" } }, M2 = {
  domains: k4,
  profiles: j4
}, b4 = { slot: 481820715, cashback: !1, fees: { account: "88zQieh6AaHkTtN4iCSAhMickeVc8pvuZQzWa6Z7uUia", slot: 481820715, authority: "8Ffaw6vuMJJiCjk9CAiJa6s3LFBG6JY4YUVS9fnmJcfH", locked: !0, shares: [{ address: "3q9FMwUWWgu17cAXsHeyztqZCw3Ebbyr5BezFapL6wbL", percent: 60 }, { address: "8vmFPwgT5EUoAXphFj9mdctFMtxF1oCDVyx9nFB9UAqK", percent: 20 }, { address: "G9b6xFcKvCV5QdXepVZdKTJBYVBz6MXFj9qZ5WgaPJ85", percent: 20 }] } }, S4 = { slot: 481820715, cashback: !1, fees: { account: "4nQnozuJkPySWdMpG4Wmp9NypEdUndZf52kVZo4LbCpM", slot: 481820715, authority: "3nuSMMJd8BZivtGwweLYvCTbb7UMQkAdQ7mL57p9nprZ", locked: !0, shares: [{ address: "3QmJd2ripq9D12BaR8RWkkf5jxgg7BZebNkgcuLFfrwh", percent: 20, charity: "52mxtn9fH8bHvC3vKZDGeiaUrXMmtNjFYfpNDEXtu3qw" }, { address: "71UnxkLKcsokc3W4qvEoDkrQzvkrBVkViqRbmG6GgjxJ", percent: 20, charity: "8YgkYRuVEa1e7xMtqNn3nxPdJLANzSpqyPQcRng8ZRPN" }, { address: "813zyRZ2FRyqZKJSviuAt5AzM7UYPgKZNUSvz8ExhVoi", percent: 20, charity: "HgP54BdvKj5YeEcYCgLpFRsd9YSdiP2cETemqzdAjJ6s" }, { address: "HCSQLooMZZxjzQ3kmkhDRov79YGGdzWUeTQUtF2DWf8z", percent: 20, charity: "BmRnm3KM2jDneyKw1YqWCMhynAiyS2vktoHaeqkzLkx4" }, { address: "J2b16EXbw1JiBxHfAmfzM96p3d7HWvcJMzyW2Mid1pZY", percent: 20, charity: "AxxQd2psMbHT54vaMwezNY6VMNvtLJarLULtFXnc8VRj" }] } }, E4 = {
  "8Jx8AAHj86wbQgUTjGuj6GTTL5Ps3cqxKRTvpaJApump": { slot: 481820715, cashback: !1, fees: { account: "6gBffATSJWZUJZc8GdFCEZYvBmofg1ZEKG3P6o9csrQo", slot: 481820715, authority: "5mDpxjycX4Q5T3dmq2rCZoiKj8mrKpoKzEzBBp8XtbTf", locked: !1, shares: [{ address: "5mDpxjycX4Q5T3dmq2rCZoiKj8mrKpoKzEzBBp8XtbTf", percent: 100 }] } },
  "4jfRNGVvZCCe98hWLPtizGxMAGrCDCVgLzdBHgM2pump": { slot: 481820715, cashback: !1 },
  "9vv3fTog9tHyUV14QyxoRf1zT8WaerH7pLfCbYj6pump": { slot: 481820715, cashback: !1, fees: { account: "DHPC6h1S7PAoeKZGCG9D7J2pP9R1BCZaDFrCg8i2ZY1m", slot: 481820715, authority: "9XqmRCfUVGUgDuWP4sJioT2gRe1748AMN8vwchsYrHX4", locked: !0, shares: [{ address: "35irJZY2yb5KDm6JY2bvUB6CARo7k2F8gSzcM1PF66hu", percent: 100 }] } },
  HRfv4uMRqZXVu77BCwDRdMcwyX97jS5SjJbyjLozsB8k: b4,
  FbEkWz4Eyvz4p7Fute3nudkZ11LNMtDzzvq95DL9pump: S4
}, yd = { m5: "5m", h1: "1h", h6: "6h", h24: "24h" }, C4 = [
  { token: "SOL", name: "Nova", value: 3777.15, entryCap: 148e8, pnl: 128.08 },
  { token: "SOL", name: "Mira", value: 3348.83, entryCap: 208e8, pnl: 62.47 },
  { token: "SOL", name: "River", value: 1332.63, entryCap: 275e8, pnl: 22.97 },
  { token: "HYPE", name: "Mira", value: 1270, entryCap: 161e8, pnl: -8.44 },
  { token: "ETH", name: "River", value: 5630, entryCap: 151e9, pnl: 16.63 },
  { token: "BNB", name: "Kai", value: 4270, entryCap: 56e9, pnl: 3.87 }
], N4 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }), zd = new Intl.NumberFormat("en-US", { notation: "compact", maximumSignificantDigits: 3 }), Bs = (r, i = "") => r == null || !Number.isFinite(r) ? "—" : i + zd.format(r), ac = (r) => r.slice(0, 5) + "..." + r.slice(-4), ml = (r) => new Date(r).toLocaleString(void 0, {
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
  for (const [a, s] of Object.entries({ y: 31536e3, mo: 2592e3, d: 86400, h: 3600, m: 60 }))
    if (i >= s) return Math.floor(i / s) + a;
  return Math.floor(i) + "s";
}
function Sl(r) {
  try {
    const i = new URL(r || "");
    return i.protocol === "https:" ? i.href : void 0;
  } catch {
    return;
  }
}
function Pt({ href: r, title: i, children: a }) {
  return /* @__PURE__ */ n.jsx("a", { href: Sl(r), "aria-label": i, title: i, target: "_blank", rel: "noopener noreferrer", children: a });
}
function Us({ label: r, trigger: i, children: a, href: s, onTrigger: c }) {
  const f = A.useRef(null), p = A.useRef(null), [m, y] = A.useState(!1), x = A.useRef();
  return A.useLayoutEffect(() => {
    if (!m) return;
    const g = f.current, w = p.current;
    function k() {
      const E = g.getBoundingClientRect();
      if (w.querySelector(".et-post") && E.right + w.offsetWidth + 14 < innerWidth) {
        w.style.left = E.right + 6 + "px", w.style.top = Math.max(8, Math.min(innerHeight - w.offsetHeight - 8, E.top - 24)) + "px";
        return;
      }
      const $ = g.closest(".et-holders") && E.left > w.offsetWidth + 16;
      if (w.style.left = Math.max(8, Math.min(innerWidth - w.offsetWidth - 8, $ ? E.left - w.offsetWidth - 6 : E.right - w.offsetWidth * 0.6)) + "px", $) {
        w.style.top = Math.max(8, Math.min(innerHeight - w.offsetHeight - 8, E.top + (E.height - w.offsetHeight) / 2)) + "px";
        return;
      }
      w.style.top = (E.bottom + w.offsetHeight + 10 <= innerHeight ? E.bottom + 5 : Math.max(8, E.top - w.offsetHeight - 5)) + "px";
    }
    function b(E) {
      g.contains(E.target) || y(!1);
    }
    function S(E) {
      E.key === "Escape" && (y(!1), g.querySelector("button,a")?.focus());
    }
    return w.popover = "manual", w.showPopover?.(), k(), window.addEventListener("resize", k), document.addEventListener("scroll", b, !0), document.addEventListener("pointerdown", b, !0), document.addEventListener("keydown", S), () => {
      clearTimeout(x.current), window.removeEventListener("resize", k), document.removeEventListener("scroll", b, !0), document.removeEventListener("pointerdown", b, !0), document.removeEventListener("keydown", S);
    };
  }, [m]), /* @__PURE__ */ n.jsxs(
    "div",
    {
      ref: f,
      className: "et-popup",
      onPointerEnter: (g) => {
        g.pointerType === "mouse" && (clearTimeout(x.current), y(!0));
      },
      onPointerLeave: (g) => {
        g.pointerType === "mouse" && (x.current = window.setTimeout(() => y(!1), 220));
      },
      onBlur: (g) => {
        g.currentTarget.contains(g.relatedTarget) || y(!1);
      },
      children: [
        s ? /* @__PURE__ */ n.jsx(
          "a",
          {
            href: Sl(s),
            "aria-label": r,
            "aria-expanded": m,
            target: "_blank",
            rel: "noopener noreferrer",
            onClick: (g) => {
              !m && g.detail && !matchMedia("(hover:hover)").matches && (g.preventDefault(), y(!0));
            },
            children: i
          }
        ) : /* @__PURE__ */ n.jsx("button", { "aria-label": r, "aria-expanded": m, onClick: (g) => {
          c?.(), y(g.detail === 0 || !matchMedia("(hover:hover)").matches ? !m : !0);
        }, children: i }),
        m && /* @__PURE__ */ n.jsx("div", { ref: p, className: "et-menu", onClick: (g) => {
          g.target.closest("a,button") && y(!1);
        }, children: a })
      ]
    }
  );
}
const T4 = E4, Va = M2.domains, mp = M2.profiles;
function M4({ url: r }) {
  const i = new URL(r).hostname.replace(/^www\./, ""), a = Object.keys(Va).find((s) => i === s || i.endsWith("." + s)) || i;
  return /* @__PURE__ */ n.jsx(Us, { label: "Website", href: r, trigger: /* @__PURE__ */ n.jsx(gc, {}), children: /* @__PURE__ */ n.jsxs("div", { className: "et-domain", children: [
    /* @__PURE__ */ n.jsxs("b", { children: [
      a,
      Va[a] && /* @__PURE__ */ n.jsx("time", { title: ml(Date.parse(Va[a])), children: lf(Date.parse(Va[a])) })
    ] }),
    /* @__PURE__ */ n.jsx(Pt, { title: r, href: r, children: r })
  ] }) });
}
function L4({ url: r }) {
  const i = r.match(/^https:\/\/(?:www\.)?(?:x|twitter)\.com\/([\w]{1,15})\/?(?:[?#].*)?$/i)?.[1];
  if (!i) return /* @__PURE__ */ n.jsx(Pt, { href: r, title: "View community", children: /* @__PURE__ */ n.jsx(ko, {}) });
  const a = Object.hasOwn(mp, i.toLowerCase()) ? mp[i.toLowerCase()] : void 0;
  return /* @__PURE__ */ n.jsx(Us, { label: "View profile", href: r, trigger: /* @__PURE__ */ n.jsx(uc, {}), children: /* @__PURE__ */ n.jsxs("div", { className: "et-profile", children: [
    a?.banner && /* @__PURE__ */ n.jsx("img", { className: "et-banner", src: a.banner, alt: "" }),
    /* @__PURE__ */ n.jsxs("div", { children: [
      a && /* @__PURE__ */ n.jsx("img", { className: "et-avatar", src: a.avatar, alt: "" }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsxs("b", { children: [
          a?.name,
          a?.verified && /* @__PURE__ */ n.jsx(xo, {})
        ] }),
        "@",
        i
      ] }),
      /* @__PURE__ */ n.jsx("img", { src: "shorts/social/x.svg", alt: "X" })
    ] }),
    a && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      /* @__PURE__ */ n.jsx("p", { children: a.bio }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx(Up, {}),
        " Joined ",
        new Date(a.joined).toLocaleString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })
      ] }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx("b", { children: zd.format(a.following) }),
        " Following ",
        /* @__PURE__ */ n.jsx("b", { children: zd.format(a.followers) }),
        " Followers"
      ] })
    ] }),
    /* @__PURE__ */ n.jsx(Pt, { href: r, title: "See profile on X", children: "See profile on X" })
  ] }) });
}
const R4 = {
  Xs3eBt7uRfJX8QUs4suhyU8p2M6DoUDrJyWBa8LLZsg: "amznx.webp",
  Xsc9qvGR1efVDFGLrVsmkzv3qi45LTBjeUKSPmx9qEh: "nvdax.webp"
};
function A4({ quote: r, markets: i, trade: a }) {
  const s = R4[r.address], c = i.findIndex((w) => er[w.id]?.address === r.address), f = i[c], [p, m] = A.useState();
  if (A.useEffect(() => {
    if (f || s) return;
    const w = new AbortController();
    return fetch("https://lite-api.jup.ag/tokens/v2/search?query=" + encodeURIComponent(r.address), { signal: w.signal }).then((k) => k.json()).then((k) => {
      const b = k.find((S) => S.id === r.address);
      b?.launchpad === "pump.fun" && m(Sl(b.icon));
    }).catch(() => {
    }), () => w.abort();
  }, [f, s, r.address]), s) return /* @__PURE__ */ n.jsx(Pt, { title: "Paired with " + r.name, href: "https://solscan.io/token/" + r.address, children: /* @__PURE__ */ n.jsx("img", { className: "et-quote", src: "network-marks/" + s, alt: r.symbol }) });
  const y = f ? "network-marks/" + f.icon : p;
  if (!y) return null;
  const x = "Open $" + (f?.id ?? r.symbol), g = /* @__PURE__ */ n.jsx("img", { className: "et-quote", src: y, alt: r.symbol });
  return f ? /* @__PURE__ */ n.jsx("button", { title: x, "aria-label": x, onClick: () => a(c), children: g }) : /* @__PURE__ */ n.jsx(Pt, { title: x, href: "https://pump.fun/coin/" + r.address, children: g });
}
const _4 = {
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
function z4({ fees: r, copy: i }) {
  const a = "https://solscan.io/account/", s = r.shares.find((m) => m.githubId), c = r.shares.some((m) => m.charity), f = /* @__PURE__ */ n.jsx("img", { className: "et-git", src: "network-marks/git.svg", alt: "GitHub" }), p = (m) => m.github ? "https://github.com/" + m.github : "https://api.github.com/user/" + m.githubId;
  return /* @__PURE__ */ n.jsx(Us, { label: "Fee Authority", trigger: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    c && /* @__PURE__ */ n.jsx(In, { fill: "currentColor" }),
    s && /* @__PURE__ */ n.jsxs("span", { className: "et-git-tag", children: [
      f,
      s.github || s.githubId
    ] }),
    !c && !s && /* @__PURE__ */ n.jsx(Wy, {})
  ] }), children: /* @__PURE__ */ n.jsxs("div", { className: "et-fees", children: [
    s && /* @__PURE__ */ n.jsxs(Pt, { href: p(s), title: "GitHub", children: [
      f,
      " GitHub · ",
      s.percent.toFixed(2),
      "% of creator fees → ",
      s.github || s.githubId,
      " ",
      /* @__PURE__ */ n.jsx(Sd, {})
    ] }),
    /* @__PURE__ */ n.jsxs(Pt, { href: a + r.account, title: "Pump fee sharing · Solana slot " + r.slot, children: [
      "Fee Authority ",
      /* @__PURE__ */ n.jsx(Sd, {})
    ] }),
    /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsx(Vy, {}),
      ac(r.authority),
      /* @__PURE__ */ n.jsx(Pt, { href: a + r.authority, title: r.authority, children: /* @__PURE__ */ n.jsx(ds, {}) })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsx(ng, {}),
      r.locked ? "Locked" : "Unlocked",
      /* @__PURE__ */ n.jsx("small", { children: "Status" })
    ] }),
    "Shares",
    r.shares.map((m) => {
      const y = m.charity && _4[m.address];
      return /* @__PURE__ */ n.jsxs("div", { children: [
        m.githubId && /* @__PURE__ */ n.jsx("img", { className: "et-recipient", src: "https://avatars.githubusercontent.com/u/" + m.githubId + "?s=64", alt: "" }),
        y ? /* @__PURE__ */ n.jsx(Pt, { title: y.name, href: y.site, children: /* @__PURE__ */ n.jsx("img", { className: "et-charity-logo", src: y.logo, alt: "" }) }) : m.charity && /* @__PURE__ */ n.jsx(Pt, { title: "Donation campaign", href: a + m.charity, children: /* @__PURE__ */ n.jsx(f1, {}) }),
        /* @__PURE__ */ n.jsxs("span", { children: [
          m.name || m.github || (m.charity ? y ? /* @__PURE__ */ n.jsx("a", { className: "et-charity-name", href: y.site, target: "_blank", rel: "noopener noreferrer", title: y.name, children: y.name }) : "Charity" : ac(m.address)),
          m.charity && /* @__PURE__ */ n.jsxs("button", { title: "Copy address", onClick: () => i(m.address), children: [
            /* @__PURE__ */ n.jsx(In, { fill: "currentColor" }),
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
        y && /* @__PURE__ */ n.jsx(Pt, { title: "Donation campaign", href: a + m.charity, children: /* @__PURE__ */ n.jsx(f1, {}) }),
        m.githubId ? /* @__PURE__ */ n.jsx(Pt, { href: p(m), title: "GitHub", children: f }) : /* @__PURE__ */ n.jsx(Pt, { href: a + m.address, title: m.address, children: /* @__PURE__ */ n.jsx(ds, {}) })
      ] }, m.address);
    })
  ] }) });
}
function B4({ url: r }) {
  const i = r.match(/^https:\/\/(?:www\.)?(?:x|twitter)\.com\/[^/]+\/status\/(\d+)/i)?.[1];
  return i ? /* @__PURE__ */ n.jsx(P4, { id: i, url: r }, i) : /* @__PURE__ */ n.jsx(L4, { url: r });
}
function P4({ id: r, url: i }) {
  const a = Number(BigInt(r) >> 22n) + 1288834974657, [s, c] = A.useState(Date.now);
  A.useEffect(() => {
    const m = setInterval(() => c(Date.now()), 3e4);
    return () => clearInterval(m);
  }, []);
  const f = (s - a) / 36e5, p = f < 1 ? "var(--et-green)" : f < 24 ? "var(--ed-save)" : "var(--et-red)";
  return /* @__PURE__ */ n.jsx(Us, { label: "View post", trigger: /* @__PURE__ */ n.jsx(Xy, { color: p }), children: /* @__PURE__ */ n.jsxs("div", { className: "et-post", children: [
    r === "2132048625702474105" ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      /* @__PURE__ */ n.jsxs("div", { className: "et-post-author", children: [
        /* @__PURE__ */ n.jsx("img", { src: "network-marks/nubsvault.jpg", alt: "" }),
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsxs("b", { children: [
            "nubs (spirit/acc) ",
            /* @__PURE__ */ n.jsx(xo, {})
          ] }),
          /* @__PURE__ */ n.jsx(Pt, { href: "https://x.com/nubsvault", title: "View profile", children: "@nubsvault" })
        ] }),
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx("img", { src: "shorts/social/x.svg", alt: "X" }),
          /* @__PURE__ */ n.jsx("time", { style: { color: p }, children: lf(a) })
        ] })
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "et-post-stats", children: [
        /* @__PURE__ */ n.jsx(Up, {}),
        " Joined May 2025 ",
        /* @__PURE__ */ n.jsx("b", { children: "1.32K" }),
        " followers"
      ] }),
      /* @__PURE__ */ n.jsx("p", { children: "i am not uploading a picture of my identity just to download and upload open weight models, that is stupid" }),
      /* @__PURE__ */ n.jsx("p", { children: "so i put qwen on the fastest decentralized network there is (solana)" }),
      /* @__PURE__ */ n.jsx("p", { children: "the actual weights are on chain and you can run them in your browser here" }),
      /* @__PURE__ */ n.jsx(Pt, { href: "https://weights.sol.site/", title: "weights.sol.site", children: "weights.sol.site" }),
      /* @__PURE__ */ n.jsx(Pt, { href: i, title: "Watch on X", children: /* @__PURE__ */ n.jsx("img", { className: "et-post-media", src: "network-marks/weights-post.jpg", alt: "Video preview" }) }),
      /* @__PURE__ */ n.jsxs("div", { className: "et-post-stats", title: ml(a), children: [
        new Date(a).toLocaleString("en-US", { hour: "numeric", minute: "2-digit", month: "short", day: "numeric", year: "numeric" }),
        /* @__PURE__ */ n.jsx(vo, {}),
        " 69 ",
        /* @__PURE__ */ n.jsx(vr, {}),
        " 82.7K"
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "et-post-reactions", title: "Snapshot · 15 Dec 2026", children: [
        /* @__PURE__ */ n.jsxs("span", { children: [
          /* @__PURE__ */ n.jsx(In, { fill: "currentColor" }),
          " 300"
        ] }),
        /* @__PURE__ */ n.jsxs("span", { children: [
          /* @__PURE__ */ n.jsx(yo, {}),
          " 54"
        ] }),
        /* @__PURE__ */ n.jsxs("span", { children: [
          /* @__PURE__ */ n.jsx(wo, { fill: "currentColor" }),
          " 73"
        ] })
      ] })
    ] }) : /* @__PURE__ */ n.jsx("iframe", { title: "X post", src: "https://platform.twitter.com/embed/Tweet.html?theme=dark&dnt=true&id=" + r }),
    /* @__PURE__ */ n.jsx(Pt, { href: i, title: "Read more on X", children: "Read more on X" })
  ] }) });
}
function D4({ prices: r }) {
  const i = Math.min(...r), a = Math.max(...r) - i || 1, s = r.map((c, f) => f * 90 / (r.length - 1) + "," + (37 - (c - i) / a * 34)).join(" ");
  return /* @__PURE__ */ n.jsxs("svg", { className: "ed-sparkline", viewBox: "0 0 90 40", "data-up": r.at(-1) >= r[0], "aria-label": "Price history", children: [
    /* @__PURE__ */ n.jsx("polygon", { points: "0,40 " + s + " 90,40", fill: "currentColor", opacity: ".1" }),
    /* @__PURE__ */ n.jsx("polyline", { points: s, fill: "none", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.6" })
  ] });
}
const O4 = Object.fromEntries(Object.entries(er).map(([r, i]) => [r, { pool: i.pool, updated: "captured" in i ? i.captured : T2 }]));
async function I4(r, i) {
  const { address: a } = er[r], s = "https://api.gopluslabs.io/api/v1/", c = r === "TRX" ? "https://apilist.tronscanapi.com/api/token_trc20?contract=" + a : r === "SOL" ? s + "solana/token_security?contract_addresses=" + a : r === "ETH" || r === "BNB" ? s + "token_security/" + (r === "ETH" ? 1 : 56) + "?contract_addresses=" + a : null;
  if (!c) return;
  const f = await fetch(c, i);
  if (!f.ok) return;
  const p = await f.json(), m = r === "TRX" ? p.trc20_tokens?.find((y) => y.contract_address === a)?.holders_count : p.result?.[r === "SOL" ? a : a.toLowerCase()]?.holder_count;
  if (m != null && Number.isSafeInteger(+m) && +m >= 0)
    return { count: Number(m), updated: Date.now() };
}
function F4() {
  const [r, i] = A.useState(O4), [a, s] = A.useState({}), [c, f] = A.useState({});
  return A.useEffect(() => {
    const p = new AbortController(), m = { signal: p.signal, referrerPolicy: "no-referrer" };
    async function y(E) {
      const { chain: L, pool: $ } = er[E], K = await fetch("https://api.dexscreener.com/latest/dex/pairs/" + L + "/" + $.pairAddress, m);
      if (!K.ok) return;
      const H = await K.json(), F = H.pair ?? H.pairs?.[0];
      F?.pairAddress !== $.pairAddress || F.chainId !== L || F.baseToken?.address !== $.baseToken.address || F.quoteToken?.address !== $.quoteToken.address || !F.txns || !F.volume || !F.priceChange || i((_) => ({ ..._, [E]: { pool: F, updated: Date.now() } }));
    }
    async function x() {
      const E = Object.keys(er).filter((F) => "launchpad" in er[F]), L = E.map((F) => er[F].address).join(","), $ = await fetch("https://lite-api.jup.ag/tokens/v2/search?query=" + L, m);
      if (!$.ok) return;
      const K = await $.json(), H = {};
      for (const F of E) {
        const _ = K.find((G) => G.id === er[F].address)?.holderCount;
        _ != null && Number.isSafeInteger(_) && _ >= 0 && (H[F] = { count: _, updated: Date.now() });
      }
      s((F) => ({ ...F, ...H }));
    }
    async function g() {
      const E = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=solana,ethereum,binancecoin,tron,hyperliquid&sparkline=true&price_change_percentage=1h,24h", m);
      if (!E.ok) return;
      const L = await E.json();
      f(Object.fromEntries(L.map(($) => [$.symbol.toUpperCase(), $])));
    }
    function w() {
      if (!document.hidden)
        for (const E of Object.keys(er)) y(E).catch(() => {
        });
    }
    function k() {
      if (!document.hidden) {
        g().catch(() => {
        }), x().catch(() => {
        });
        for (const E of Object.keys(er))
          I4(E, m).then((L) => {
            L && s(($) => ({ ...$, [E]: L }));
          }).catch(() => {
          });
      }
    }
    w(), k();
    const b = setInterval(w, 6e4), S = setInterval(k, 3e5);
    return () => {
      p.abort(), clearInterval(b), clearInterval(S);
    };
  }, []), { quotes: r, caps: c, holders: a };
}
function U4(r) {
  const { indices: i, markets: a, hidden: s, trade: c, amount: f, setAmount: p, preset: m, choose: y, tell: x } = r, [g, w] = A.useState("h24"), [k, b] = A.useState(!1), [S, E] = A.useState(null);
  function L(z) {
    E((Y) => Y?.column !== z ? { column: z, ascending: !1 } : Y.ascending ? null : { column: z, ascending: !0 });
  }
  const $ = A.useRef(null), { quotes: K, caps: H, holders: F } = F4();
  async function _(z) {
    try {
      await navigator.clipboard.writeText(z), x("Copied " + z);
    } catch {
      x("Clipboard unavailable");
    }
  }
  const G = ["Market Cap", "Liquidity", "Volume", "TXNS", "Holders"], ie = (z) => /* @__PURE__ */ n.jsxs(
    "button",
    {
      className: "et-metric",
      "aria-label": "Sort by " + z,
      "aria-pressed": S?.column === z,
      onClick: () => L(z),
      children: [
        z,
        S?.column === z ? /* @__PURE__ */ n.jsx("span", { children: S.ascending ? "↑" : "↓" }) : /* @__PURE__ */ n.jsx(Fy, {})
      ]
    },
    z
  ), q = i.filter((z) => k || !s.includes(z)).map((z) => {
    const Y = a[z], Z = Y.id, de = er[Z], { pool: ce, updated: I } = K[Z], R = H[Z], W = R?.sparkline_in_7d?.price?.slice(-25), O = ce.txns[g], V = de.reverse ? O?.sells : O?.buys, J = de.reverse ? O?.buys : O?.sells, C = "launchpad" in de ? ce.priceChange[g] : g === "h24" ? R?.price_change_percentage_24h_in_currency ?? de.nativeChange.h24 : g === "h1" ? R?.price_change_percentage_1h_in_currency ?? de.nativeChange.h1 : de.reverse ? void 0 : ce.priceChange[g], T = [
      ("launchpad" in de ? ce.marketCap : R?.market_cap) ?? de.marketCap,
      ce.liquidity?.usd,
      ce.volume[g],
      O && O.buys + O.sells,
      F[Z]?.count ?? de.holders
    ];
    return {
      i: z,
      asset: Y,
      token: de,
      pool: ce,
      updated: I,
      buys: V,
      sells: J,
      stats: T,
      holderTime: F[Z]?.updated ?? ("captured" in de ? de.captured : T2),
      prices: W?.length === 25 ? W : de.prices,
      change: C
    };
  }).sort((z, Y) => {
    const Z = G.indexOf(S?.column ?? "Volume"), de = z.stats[Z], ce = Y.stats[Z];
    return de == null && ce == null ? 0 : de == null ? 1 : ce == null ? -1 : (de - ce) * (S?.ascending ? 1 : -1);
  }), ee = Number(f);
  return /* @__PURE__ */ n.jsxs("section", { className: "et", "aria-label": "Explore markets", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "et-tools", children: [
      /* @__PURE__ */ n.jsx("h2", { children: "Trending" }),
      r.network,
      /* @__PURE__ */ n.jsxs("span", { className: "et-pocket", children: [
        /* @__PURE__ */ n.jsx(yi, {}),
        /* @__PURE__ */ n.jsx("b", { children: r.cash }),
        " USDC"
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "et-periods", children: [
        Object.keys(yd).map((z) => /* @__PURE__ */ n.jsx("button", { "aria-pressed": g === z, onClick: () => w(z), children: yd[z] }, z)),
        /* @__PURE__ */ n.jsx("button", { title: "Trade presets", "aria-label": "Trade presets", onClick: r.edit, children: /* @__PURE__ */ n.jsx(Ed, {}) }),
        /* @__PURE__ */ n.jsx("button", { title: "Show hidden", "aria-label": "Show hidden", "aria-pressed": k, onClick: () => b(!k), children: k ? /* @__PURE__ */ n.jsx(vr, {}) : /* @__PURE__ */ n.jsx(dl, {}) })
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "et-quick", children: [
        /* @__PURE__ */ n.jsxs("span", { title: "Available demo USDC", children: [
          /* @__PURE__ */ n.jsx(yi, {}),
          /* @__PURE__ */ n.jsx("b", { children: r.cash }),
          " USDC"
        ] }),
        /* @__PURE__ */ n.jsxs("label", { children: [
          "Quick Buy",
          /* @__PURE__ */ n.jsx(
            "input",
            {
              ref: $,
              "aria-label": "Quick Buy USDC",
              type: "number",
              step: ".01",
              min: ".01",
              value: f,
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
        G.map(ie),
        /* @__PURE__ */ n.jsx("span", { children: "Action" })
      ] }),
      q.map(({ i: z, asset: Y, token: Z, pool: de, prices: ce, stats: I, buys: R, sells: W, change: O, updated: V, holderTime: J }) => {
        const { id: C, name: T } = Y, { address: N } = Z, B = de.baseToken.symbol + "/" + de.quoteToken.symbol, X = !Z.reverse && de.info?.websites?.find((Ae) => Sl(Ae.url))?.url || Z.website, ne = !Z.reverse && de.info?.socials?.find((Ae) => /^(twitter|x)$/i.test(Ae.type) && Sl(Ae.url))?.url || "https://x.com/" + Z.handle, se = "https://dexscreener.com/" + Z.chain + "/" + de.pairAddress, ue = Date.parse(Z.created), ae = "launchpad" in Z ? Z.launchpad : void 0, me = ae === "pump.fun" ? "https://pump.fun/coin/" + N : "https://stonkfun.xyz/token/" + N, Fe = ae && de.quoteToken.symbol !== "SOL" ? de.quoteToken.symbol : Y.underlying, _e = T4[N], ve = C4.filter((Ae) => Ae.token === C && r.following.includes(Ae.name)), Ie = encodeURIComponent(T), ge = s.includes(z);
        return /* @__PURE__ */ n.jsxs("article", { className: "et-grid et-row", "aria-label": C, "data-hidden": ge, children: [
          /* @__PURE__ */ n.jsxs("div", { className: "et-pair", children: [
            /* @__PURE__ */ n.jsxs("div", { className: "et-icon", children: [
              /* @__PURE__ */ n.jsx("button", { "aria-label": "Trade " + C, onClick: () => c(z), children: /* @__PURE__ */ n.jsx("img", { src: "network-marks/" + Y.icon, alt: "" }) }),
              /* @__PURE__ */ n.jsx("button", { "aria-label": (ge ? "Show " : "Hide ") + C, title: ge ? "Show token" : "Hide token", onClick: () => r.hide(z), children: ge ? /* @__PURE__ */ n.jsx(vr, {}) : /* @__PURE__ */ n.jsx(dl, {}) })
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "et-identity", children: [
              /* @__PURE__ */ n.jsxs("div", { className: "et-line", children: [
                /* @__PURE__ */ n.jsx("button", { className: "et-ticker", onClick: () => c(z), children: C }),
                /* @__PURE__ */ n.jsxs(Us, { label: "Copy " + T + " and show actions", onTrigger: () => _(T), trigger: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  /* @__PURE__ */ n.jsx("span", { children: T }),
                  /* @__PURE__ */ n.jsx(tc, {})
                ] }), children: [
                  /* @__PURE__ */ n.jsxs("button", { onClick: () => _(N), children: [
                    /* @__PURE__ */ n.jsx(tc, {}),
                    "Copy ",
                    ac(N)
                  ] }),
                  /* @__PURE__ */ n.jsxs("button", { onClick: () => _(T), children: [
                    /* @__PURE__ */ n.jsx(tc, {}),
                    "Copy ",
                    T
                  ] }),
                  /* @__PURE__ */ n.jsxs(Pt, { href: "https://www.google.com/search?q=" + Ie, title: "Google for " + T, children: [
                    /* @__PURE__ */ n.jsx(gc, {}),
                    "Google for ",
                    T
                  ] }),
                  /* @__PURE__ */ n.jsxs(Pt, { href: "https://x.com/search?q=" + Ie, title: "X Search for " + T, children: [
                    /* @__PURE__ */ n.jsx("img", { src: "shorts/social/x.svg", alt: "" }),
                    "X Search for ",
                    T
                  ] }),
                  /* @__PURE__ */ n.jsxs("button", { onClick: () => r.search(T), children: [
                    /* @__PURE__ */ n.jsx(ds, {}),
                    "Search for ",
                    T
                  ] })
                ] }),
                r.star(z)
              ] }),
              /* @__PURE__ */ n.jsxs("div", { className: "et-meta", children: [
                ue && /* @__PURE__ */ n.jsx(Us, { label: "Age of " + C, trigger: lf(ue), children: /* @__PURE__ */ n.jsxs("div", { className: "et-date", children: [
                  "Launch date",
                  /* @__PURE__ */ n.jsx("b", { children: ml(ue) })
                ] }) }),
                Fe && /* @__PURE__ */ n.jsx(A4, { quote: de.quoteToken, markets: a, trade: c }, de.quoteToken.address),
                /* @__PURE__ */ n.jsx(B4, { url: ne }),
                /* @__PURE__ */ n.jsx(Pt, { href: ae ? me : se, title: ae ?? de.dexId + " · " + B, children: ae ? /* @__PURE__ */ n.jsx("img", { className: "et-pad", src: "network-marks/" + (ae === "pump.fun" ? "pill.png" : "stonk.svg"), alt: ae }) : /* @__PURE__ */ n.jsx(nc, {}) }),
                X && /* @__PURE__ */ n.jsx(M4, { url: X }),
                _e?.cashback && /* @__PURE__ */ n.jsx(Us, { label: "Cashback", trigger: /* @__PURE__ */ n.jsx(o0, {}), children: /* @__PURE__ */ n.jsx("div", { className: "et-date", children: "Pump.fun cashback" }) }),
                _e?.fees && /* @__PURE__ */ n.jsx(z4, { fees: _e.fees, copy: _ }),
                /* @__PURE__ */ n.jsx("button", { title: "Search for " + T, "aria-label": "Search for " + C, onClick: () => r.search(T), children: /* @__PURE__ */ n.jsx(ds, {}) })
              ] })
            ] }),
            /* @__PURE__ */ n.jsx(Pt, { title: B + " · " + de.dexId + " · " + ml(V), href: se, children: /* @__PURE__ */ n.jsx(D4, { prices: ce }) })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "et-stat", children: [
            ie("Market Cap"),
            Bs(I[0], "$"),
            /* @__PURE__ */ n.jsx("small", { "data-up": O == null ? void 0 : O >= 0, title: O == null ? "Pair change unavailable" : "Price change · " + yd[g], children: O == null ? "—" : (O > 0 ? "+" : "") + Number(O.toFixed(2)) + "%" })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "et-stat", children: [
            ie("Liquidity"),
            Bs(I[1], "$")
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "et-stat", children: [
            ie("Volume"),
            Bs(I[2], "$")
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "et-stat", children: [
            ie("TXNS"),
            Bs(I[3]),
            /* @__PURE__ */ n.jsxs("small", { children: [
              /* @__PURE__ */ n.jsx("span", { "data-up": "true", children: Bs(R) }),
              " / ",
              /* @__PURE__ */ n.jsx("span", { "data-up": "false", children: Bs(W) })
            ] })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "et-stat et-holders", children: [
            ie("Holders"),
            ve.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "et-holder-count", children: [
              /* @__PURE__ */ n.jsxs("span", { title: "Followed traders with demo positions", children: [
                /* @__PURE__ */ n.jsx(ko, {}),
                ve.length
              ] }),
              /* @__PURE__ */ n.jsx(Us, { label: "Followed holders of " + C, trigger: /* @__PURE__ */ n.jsx("span", { className: "et-faces", children: ve.slice(0, 3).map((Ae) => /* @__PURE__ */ n.jsx("span", { children: r.avatar(Ae.name) }, Ae.name)) }), children: /* @__PURE__ */ n.jsx("div", { className: "et-positions", children: ve.map((Ae) => /* @__PURE__ */ n.jsxs("div", { children: [
                r.avatar(Ae.name),
                /* @__PURE__ */ n.jsxs("div", { children: [
                  /* @__PURE__ */ n.jsx("b", { children: Ae.name }),
                  /* @__PURE__ */ n.jsxs("small", { children: [
                    "Avg. entry ",
                    Bs(Ae.entryCap, "$"),
                    " MC"
                  ] })
                ] }),
                /* @__PURE__ */ n.jsxs("div", { children: [
                  /* @__PURE__ */ n.jsx("b", { children: N4.format(Ae.value) }),
                  /* @__PURE__ */ n.jsxs("small", { "data-up": Ae.pnl >= 0, children: [
                    Ae.pnl >= 0 ? "▲" : "▼",
                    " ",
                    Math.abs(Ae.pnl).toFixed(2),
                    "%"
                  ] })
                ] })
              ] }, Ae.name)) }) })
            ] }),
            /* @__PURE__ */ n.jsxs("small", { title: I[4] == null ? "Holder count unavailable" : I[4].toLocaleString("en-US") + (ae ? " token holders · " : " wrapped token holders · ") + ml(J), children: [
              Bs(I[4]),
              " total"
            ] })
          ] }),
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              className: "ed-primary et-buy",
              title: "Demo · " + Y.price + " USDC per " + C + " · Fee " + r.fee,
              "aria-label": "Quick buy " + C,
              onClick: () => {
                if (!Number.isFinite(ee) || ee < 0.01 || !$.current?.validity.valid) {
                  $.current?.focus(), x("Enter a USDC amount with up to two decimals");
                  return;
                }
                r.buy(z);
              },
              children: [
                /* @__PURE__ */ n.jsx(pg, {}),
                " Buy ",
                Number.isFinite(ee) ? ee : 0
              ]
            }
          )
        ] }, C);
      }),
      !q.length && /* @__PURE__ */ n.jsx("button", { className: "et-empty", onClick: () => b(!0), children: "Show hidden tokens" })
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
], H4 = ["PENGUIN", "LENDR", "XMAS", "SI", "WEIGHTS", "PERPS", "WARREN"], Xe = [...af, ...H4.map((r) => {
  const { pool: i } = er[r];
  return {
    id: r,
    name: i.baseToken.name,
    price: Number(i.priceUsd),
    change: i.priceChange.h24,
    icon: r === "WARREN" ? "warren.webp" : r === "WEIGHTS" ? "weights.png" : r.toLowerCase() + ".jpg"
  };
})], gd = (r) => r < af.length ? r : 0, Za = (r) => r > 0 && r < 0.01 ? "$" + r.toLocaleString("en-US", { maximumSignificantDigits: 5 }) : en(r), xd = {
  Explore: l0,
  Feed: Od,
  Shorts: n0,
  Trade: qp,
  Portfolio: yi,
  Messages: D0,
  Profile: uc
}, vd = ["Explore", "Feed", "Trade", "Shorts"], Ya = matchMedia("(max-width: 860px)"), Ga = matchMedia(
  "(max-width: 560px), (pointer: coarse) and (max-width: 960px) and (max-height: 520px)"
), cc = {
  Posts: Od,
  Shorts: n0,
  Top: lm,
  Communities: ko,
  Trending: w0,
  Favorites: Cd,
  Positions: yi
}, q4 = ["For You", "Following", "Communities"], Ka = {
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
}, L2 = ["Nova", "Mira"], $4 = ["Nova", "River", "Mira"], yp = 3, W4 = {
  Posts: 205,
  Shorts: 280,
  Top: 190,
  Communities: 170,
  Trending: 170,
  Favorites: 185,
  Positions: 215
}, V4 = Object.keys(cc).filter((r) => r !== "Shorts"), Ps = [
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
], tn = (r) => r.id ?? r.author + "-" + r.text, gp = {
  id: "demo-reply-sol",
  thread: tn(Ps[0]),
  parent: tn(Ps[0]),
  author: "Kai",
  time: "1m",
  text: "I’d watch spot volume and see if $145 holds on a retest.",
  coin: -1,
  likes: 14,
  views: 182
}, Z4 = [...new Set(Ps.map((r) => r.author))].filter(
  (r) => !L2.includes(r)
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
}, Ds = [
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
], Y4 = [eg, sg, hg, Qy, Iy];
function Or({ index: r, name: i }) {
  const a = Y4[r] ?? ko;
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
const G4 = [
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
  author: Ds[r.community].name,
  official: !0,
  id: "group-" + r.community
}));
function Xa(r) {
  return r.author.toLowerCase().replace(/\s/g, "");
}
const K4 = {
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
}, Os = ["1D", "7D", "30D", "All time"], vp = [
  { name: "Nova", values: [340, 4120, 12640, 82400] },
  { name: "Mira", values: [1270, 2910, 18310, 65200] },
  { name: "River", values: [-185, 5630, 9350, 110300] },
  { name: "Kai", values: [810, -420, 7050, 32900] }
], R2 = [
  { name: Ds[0].name, values: [8120, 18670, 92500, 382400] },
  { name: Ds[1].name, values: [3790, 25620, 104700, 345900] },
  { name: Ds[3].name, values: [2410, 14390, 34200, 273e3] },
  { name: Ds[4].name, values: [5130, 4200, 29500, 172e3] },
  { name: Ds[2].name, values: [-620, 21700, 78800, 457600] }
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
function X4({
  name: r,
  profit: i,
  period: a
}) {
  const s = r.charCodeAt(0) + a, c = Array.from({ length: 25 }, (f, p) => {
    const m = p / 24, y = Math.sin(Math.PI * m) * (0.18 * Math.sin(p * 0.68 + s) + 0.12 * Math.cos(p * 1.7 + s));
    return p * 3 + "," + (14 - Math.sign(i) * 16 * (m - 0.5 + y)).toFixed(1);
  });
  return /* @__PURE__ */ n.jsx(
    "svg",
    {
      className: "ed-sparkline",
      viewBox: "0 0 72 28",
      role: "img",
      "aria-label": r + " · " + Os[a] + " PnL " + yl.format(i),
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
      Os[i],
      " PnL"
    ] }),
    r ? [...r].sort((s, c) => c[1][i] - s[1][i]).slice(0, 3).map(([s, c], f) => /* @__PURE__ */ n.jsxs(
      "div",
      {
        className: "ed-leader-item",
        "data-loss": c[i] < 0,
        children: [
          /* @__PURE__ */ n.jsx("small", { children: f + 1 }),
          a && /* @__PURE__ */ n.jsx(un, { name: s }),
          /* @__PURE__ */ n.jsx("b", { children: a ? s : "$" + s }),
          a && /* @__PURE__ */ n.jsx(
            X4,
            {
              name: s,
              profit: c[i],
              period: i
            }
          ),
          /* @__PURE__ */ n.jsx("em", { children: yl.format(c[i]) })
        ]
      },
      s
    )) : /* @__PURE__ */ n.jsx("small", { children: a ? "No rankings yet" : "No trades yet" })
  ] });
}
function Q4({
  assets: r,
  profit: i,
  period: a,
  group: s
}) {
  const c = r - i, f = Array.from({ length: 41 }, (w, k) => {
    const b = k / 40, S = Math.sin(Math.PI * b) * (Math.sin(k * 0.49 + s) + 0.55 * Math.cos(k * 1.6 + a) + 0.35 * Math.sin(k * 2.7 + s));
    return Math.round(
      c + i * b + S * Math.abs(i) * 0.18
    );
  }), p = Math.min(...f), m = Math.max(...f) - p || 1, y = f.map(
    (w, k) => (k ? "L" : "M") + k * 6 + " " + (49 - 44 * (w - p) / m).toFixed(1)
  ).join(" "), x = (w) => "$" + w.toLocaleString("en-US"), g = Os[a] + " community assets from " + x(c) + " to " + x(r);
  return /* @__PURE__ */ n.jsxs("div", { className: "ed-assets", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "ed-overview-pnl", children: [
      /* @__PURE__ */ n.jsx("small", { children: "Community assets" }),
      /* @__PURE__ */ n.jsx("b", { children: x(r) })
    ] }),
    /* @__PURE__ */ n.jsxs(
      "svg",
      {
        role: "img",
        "aria-label": g,
        className: "ed-sparkline",
        viewBox: "0 0 240 54",
        preserveAspectRatio: "none",
        style: { color: i < 0 ? "#ff798f" : "#52e2b1" },
        children: [
          /* @__PURE__ */ n.jsx("title", { children: g }),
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
    ...R2,
    ...i.map(({ name: a }) => ({ name: a, values: [0, 0, 0, 0] }))
  ].sort((a, s) => s.values[r] - a.values[r]);
}
const yl = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
  signDisplay: "exceptZero"
}), cl = [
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
], en = (r) => r.toLocaleString("en-US", { style: "currency", currency: "USD" });
function kd({
  index: r,
  mini: i = !1,
  scale: a = 1
}) {
  const s = Xe[r], c = Array.from({ length: 81 }, (p, m) => {
    const y = m / 80, x = Math.sin(m * 1.72 + r) * 5 + Math.cos(m * 0.38 * a) * 11 + Math.sin(m * 0.14 + r) * 14 + Math.cos(m * 4.2) * 4;
    return m * 5 + "," + (80 + Math.sign(s.change) * (42 - 84 * y) + x);
  }).join(" "), f = A.useId();
  return /* @__PURE__ */ n.jsxs(
    "svg",
    {
      className: i ? "ed-mini" : "ed-chart",
      viewBox: "0 0 400 160",
      preserveAspectRatio: "none",
      style: { color: s.change > 0 ? "#52e2b1" : "#ff798f" },
      "aria-label": s.id + " simulated price chart",
      children: [
        !i && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
          /* @__PURE__ */ n.jsx("defs", { children: /* @__PURE__ */ n.jsxs("linearGradient", { id: f, x2: "0", y2: "1", children: [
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
              fill: "url(#" + f + ")"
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
function ui({ i: r }) {
  return /* @__PURE__ */ n.jsx("img", { className: "ed-mark", src: "network-marks/" + Xe[r].icon, alt: "" });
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
  const i = Xe[r].change;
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
  presets: Sm,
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
  costs: Xe.map((r, i) => [420, 0, 410][i] ?? 0),
  cash: 1e4,
  units: Xe.map((r, i) => [3, 0, 10][i] ?? 0),
  stars: [0, 1],
  mine: [],
  joined: [],
  createdGroups: [],
  postingProfiles: [],
  overviewGroup: -1,
  shortsLanguage: navigator.language.split("-")[0],
  shortShares: {},
  following: L2,
  recentContacts: [],
  likes: [],
  reposts: [],
  replies: {},
  saved: [],
  messages: [],
  history: []
};
function Tn(r, i) {
  return r.includes(i) ? r.filter((a) => a !== i) : [...r, i];
}
function J4({
  user: r,
  exit: i
}) {
  const a = "eukleia.desk.v1." + r, [s, c] = A.useState(() => {
    try {
      const d = JSON.parse(localStorage.getItem(a) || "null");
      if (d && !d.costs && (d.costs = d.units.map((j) => j > 0 ? null : 0)), d?.units && (d.units = Xe.map((j, D) => d.units[D] ?? 0), d.costs = Xe.map((j, D) => d.costs[D] ?? (d.units[D] ? null : 0))), d && !d.panels && (d.right = !0, delete d.panelHeight), d?.panels?.includes("Shorts")) {
        const j = d.panels;
        d.splits = d.splits?.filter((D, le) => j[le] !== "Shorts") ?? [], d.panels = j.filter((D) => D !== "Shorts"), d.panels.length || (d.panels = ["Posts"]), d.views && delete d.views.Shorts;
      }
      return { ...jp, ...d };
    } catch {
      return jp;
    }
  });
  A.useEffect(() => {
    function d() {
      if (document.hidden) return;
      const j = /* @__PURE__ */ new Date(), D = Date.UTC(j.getFullYear(), j.getMonth(), j.getDate()) / 864e5;
      c(
        (le) => D === le.lastActiveDay ? le : {
          ...le,
          lastActiveDay: D,
          streak: D === le.lastActiveDay + 1 ? le.streak + 1 : 1
        }
      );
    }
    return d(), document.addEventListener("visibilitychange", d), window.addEventListener("focus", d), () => {
      document.removeEventListener("visibilitychange", d), window.removeEventListener("focus", d);
    };
  }, []);
  const [f, p] = A.useState(!1), m = E1(), [y, x] = A.useState("For You"), [g, w] = A.useState(N1 >= 0 ? "Shorts" : "Explore"), [k, b] = A.useState("Posts"), [S, E] = A.useState(0), [L, $] = A.useState(!1), [K, H] = A.useState("100"), [F, _] = A.useState(""), [G, ie] = A.useState(-1), [q, ee] = A.useState(), [z, Y] = A.useState(!1), Z = A.useRef("Explore"), [de, ce] = A.useState(fl), [I, R] = A.useState(Math.max(0, N1)), [W, O] = A.useState("Nova"), V = [.../* @__PURE__ */ new Set([...s.messages.slice().reverse().map(
    (d) => typeof d == "string" ? "Nova" : d.recipient
  ), "Nova"])];
  function J(d, ...j) {
    const D = j.filter(
      (le) => !!le && le !== r && !pt.includes(le)
    );
    return { ...d, recentContacts: [.../* @__PURE__ */ new Set([...D, ...d.recentContacts])].slice(0, 50) };
  }
  const C = [.../* @__PURE__ */ new Set([
    ...s.recentContacts,
    ...V,
    ...s.following,
    ...Ps.map((d) => d.author),
    ...fl.flatMap((d) => d.author ? [d.author] : []),
    ...vp.map((d) => d.name)
  ])].filter((d) => d !== r), T = de[I], N = T?.id, B = T?.author, X = A.useRef(null), ne = A.useRef([]);
  A.useEffect(() => {
    const d = ne.current;
    return () => d.forEach((j) => URL.revokeObjectURL(j));
  }, []);
  function se(d) {
    const j = [...de];
    let D = -1;
    for (const le of Array.from(d)) {
      const we = "short:" + le.name + ":" + le.size + ":" + le.lastModified;
      let Te = j.findIndex((Ue) => Ue.id === we);
      if (Te < 0) {
        const Ue = URL.createObjectURL(le);
        ne.current.push(Ue);
        const ze = le.name.replace(/\.[^.]+$/, ""), Ze = ze.match(/^@([\w.]+)\s+/), Ye = { id: we, file: le, src: Ue, author: Ze?.[1], title: ze.slice(Ze?.[0].length ?? 0) };
        Te = j.push(Ye) - 1;
      }
      D < 0 && (D = Te);
    }
    D >= 0 && (ce(j), R(D));
  }
  const [ue, ae] = A.useState(0), [me, Fe] = A.useState(!0), [_e, ve] = A.useState(0), [Ie, ge] = A.useState(""), [Ae, Ce] = A.useState(""), Ee = A.useRef(null), Oe = A.useRef(null);
  A.useEffect(() => {
    try {
      f || localStorage.setItem(a, JSON.stringify(s));
    } catch {
      ge("Storage unavailable · Changes last until you leave");
    }
  }, [s, a, f]), A.useEffect(() => {
    if (Ie) {
      const d = setTimeout(() => ge(""), 3e3);
      return () => clearTimeout(d);
    }
  }, [Ie]), A.useEffect(() => {
    Ee.current?.focus({ preventScroll: !0 });
  }, []);
  const [$e, Qe] = A.useState(!1), [Ne, tt] = A.useState(Ga.matches), Je = A.useRef(null);
  A.useEffect(() => {
    function d() {
      Qe(!1), Ot(!1), tt(Ga.matches);
    }
    return Ga.addEventListener("change", d), () => Ga.removeEventListener("change", d);
  }, []);
  const Ke = A.useRef(null), et = A.useRef(null), [rt, Ot] = A.useState(!1), [Ft, We] = A.useState(!1), at = A.useRef(null), gt = A.useRef(null);
  A.useEffect(() => {
    if (!$e) return;
    function d(D) {
      const le = D.target;
      !gt.current?.contains(le) && !at.current?.contains(le) && !Je.current?.contains(le) && Qe(!1);
    }
    function j(D) {
      D.key === "Escape" && (Qe(!1), (Je.current ?? at.current)?.focus());
    }
    return document.addEventListener("pointerdown", d), document.addEventListener("focusin", d), document.addEventListener("keydown", j), () => {
      document.removeEventListener("pointerdown", d), document.removeEventListener("focusin", d), document.removeEventListener("keydown", j);
    };
  }, [$e]);
  function Ve(d) {
    Ke.current?.close(), Ot(!1), d === "Notifications" && c((j) => ({ ...j, seenActivity: j.history.length })), $e && (Qe(!1), Ee.current?.focus({ preventScroll: !0 })), d === "Shorts" && (g !== "Shorts" && (Z.current = g), Y(!1)), w(d), _(""), Ee.current?.scrollTo(0, 0);
  }
  function Ln(d, j = !1) {
    const D = de.findIndex((we) => we.id === d), le = de[D];
    return le ? /* @__PURE__ */ n.jsxs("div", { className: "ed-row es-feed-card", children: [
      /* @__PURE__ */ n.jsxs(
        "button",
        {
          className: "ed-grow",
          "aria-label": "Open Short by @" + le.author,
          onClick: () => {
            R(D), Ve("Shorts");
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
            /* @__PURE__ */ n.jsx(di, { size: 18 })
          ]
        }
      ),
      j && /* @__PURE__ */ n.jsx("button", { "aria-label": "Remove Short", onClick: () => ee(void 0), children: /* @__PURE__ */ n.jsx(Rt, { size: 18 }) })
    ] }) : null;
  }
  function kr(d) {
    E(d), $(!1), Ve("Trade");
  }
  const [Hs, nn] = A.useState(!1);
  function Fn(d) {
    c((j) => ({ ...j, active: d })), ge("P" + (d + 1) + " selected");
  }
  Wg(s.presets, Fn);
  const fs = s.presets[s.active], [Rn, Un] = A.useState("");
  function An(d, j, D) {
    const le = fs[j ? "sell" : "buy"], we = Math.round((Number(le.priority) + Number(le.tip)) * 100) / 100, Te = Xe[d], Ue = s.units[d], ze = j ? Ue * Te.price : Math.max(0, s.cash - we), Ze = D >= 0.01 && (!j || D > we) && D <= ze + 1e-8 && Number.isFinite(D);
    return { coin: d, sell: j, value: D, fees: le, fee: we, m: Te, qty: Ue, max: ze, valid: Ze };
  }
  const rr = An(S, L, Number(K)), { fees: Ur, fee: rn, m: Ut, qty: qs, max: $s, value: Hn, valid: hn } = rr;
  function jr({ coin: d, sell: j, value: D, m: le, qty: we, valid: Te, fee: Ue }) {
    if (!Te) {
      ge("Check the amount and available demo balance");
      return;
    }
    const ze = (j ? -1 : 1) * D, Ze = (j ? "Sold " : "Bought ") + en(D) + " of " + le.id + " · P" + (s.active + 1) + " · Fee " + en(Ue);
    c({
      ...s,
      cash: Math.max(0, s.cash - ze - Ue),
      costs: s.costs.map((Ye, it) => it !== d ? Ye : j && we - D / le.price <= 1e-9 ? 0 : Ye === null ? null : j ? Ye * (1 - D / (we * le.price)) : Ye + D + Ue),
      units: s.units.map(
        (Ye, it) => it === d ? Math.max(0, Ye + ze / le.price) : Ye
      ),
      history: [Ze, ...s.history]
    }), ge(Ze + " · Demo");
  }
  const xn = s.units.reduce(
    (d, j, D) => d + j * Xe[D].price,
    s.cash
  ), [qn, pn] = A.useState(Date.now), sr = s.mine.filter((d) => (d.publishAt ?? 0) > qn), _n = Math.min(...sr.map((d) => d.publishAt));
  A.useEffect(() => {
    if (!Number.isFinite(_n)) return;
    const d = setTimeout(
      () => pn(Date.now()),
      Math.min(2147483647, Math.max(0, _n - Date.now()))
    );
    return () => clearTimeout(d);
  }, [_n, qn]);
  const br = s.mine.filter((d) => (d.publishAt ?? 0) <= qn).sort((d, j) => (j.publishAt ?? 0) - (d.publishAt ?? 0)), or = [
    ...br.filter((d) => !d.thread),
    ...Ps,
    ...G4
  ];
  function Hr(d) {
    const j = typeof d == "string" ? d : tn(d), D = (s.replies[j] ?? []).map((le, we) => ({
      text: le,
      id: "legacy-" + j + we,
      author: r,
      thread: j,
      parent: j,
      time: "Demo",
      coin: -1,
      likes: 0
    }));
    return [
      ...gp.thread === j ? [gp] : [],
      ...D,
      ...br.filter((le) => le.thread === j).reverse()
    ];
  }
  const hs = (d) => /* @__PURE__ */ n.jsx(
    "button",
    {
      className: "ed-my-avatar",
      "aria-label": "View my profile",
      onClick: () => Ve("Profile"),
      children: /* @__PURE__ */ n.jsx(un, { name: d })
    }
  ), vn = hs(r), oe = Xe.map((d, j) => j).filter((d) => G < 0 || G === gd(d)), ke = [...oe].sort(
    (d, j) => Xe[j].change - Xe[d].change
  ), ct = or.filter((d) => G < 0 || gd(d.coin) === G), [wt, Wt] = A.useState(-1), [mn, Et] = A.useState(2), sn = [...Ds, ...s.createdGroups], pt = sn.map((d) => d.name), ut = A.useRef(null), [Sr, ir] = A.useState(""), [So, qr] = A.useState(!1), [wc, Rl] = A.useState({}), [ps, $n] = A.useState(!1), [ms, wn] = A.useState({}), Al = Object.values(ms).filter(Boolean).length, [ki, _l] = A.useState(""), Ws = y === "Communities" && So, [Eo, $r] = A.useState("personal"), kc = kp(mn, s.createdGroups).slice(0, 3);
  function bi(d) {
    qr(!1), Wt(d), $r("personal");
  }
  function Wr(d) {
    Ve("Feed"), ie(-1), x("Communities"), bi(d);
  }
  function Si(d) {
    if (d === "Communities") {
      const j = (D) => D.publishAt ? 0 : parseInt(D.time, 10) * (D.time.endsWith("h") ? 60 : 1);
      return ct.filter(({ community: D }) => D === void 0 ? !1 : wt < 0 || D === wt).sort((D, le) => j(D) - j(le));
    }
    return d === "Following" ? ct.filter(
      (j) => s.following.includes(j.author) || !!j.repostBy && s.following.includes(j.repostBy)
    ) : d === "For You" ? [...ct].sort(
      (j, D) => Number(s.mine.includes(D)) - Number(s.mine.includes(j)) || Number(s.stars.includes(D.coin)) - Number(s.stars.includes(j.coin))
    ) : ct;
  }
  const Er = Si(y), lr = [
    { id: "personal", name: r },
    ...s.postingProfiles.map((d, j) => ({ id: "profile-" + j, name: d })),
    ...s.createdGroups.map(({ name: d }, j) => ({
      id: "group-" + j,
      name: d,
      group: Ds.length + j
    }))
  ], ar = y === "Communities" ? lr[0] : lr.find((d) => d.id === Eo) ?? lr[0], Co = (d) => d.toLowerCase().includes(F.trim().toLowerCase()), st = (d) => /* @__PURE__ */ n.jsx(
    "button",
    {
      "aria-label": "Watch " + Xe[d].id,
      "aria-pressed": s.stars.includes(d),
      onClick: () => c({ ...s, stars: Tn(s.stars, d) }),
      children: /* @__PURE__ */ n.jsx(Cd, { size: 16, fill: s.stars.includes(d) ? "currentColor" : "none" })
    }
  );
  function Vr(d, j = !1) {
    return d.length ? d.map((D) => /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
      /* @__PURE__ */ n.jsxs("button", { className: "ed-grow", onClick: () => kr(D), children: [
        /* @__PURE__ */ n.jsx(ui, { i: D }),
        /* @__PURE__ */ n.jsx("b", { children: Xe[D].id }),
        /* @__PURE__ */ n.jsx(kd, { index: D, mini: !0 }),
        /* @__PURE__ */ n.jsx("span", { children: Za(Xe[D].price) }),
        /* @__PURE__ */ n.jsx(Ja, { i: D })
      ] }),
      j ? /* @__PURE__ */ n.jsxs("small", { children: [
        s.units[D].toFixed(4),
        " held"
      ] }) : st(D)
    ] }, D)) : /* @__PURE__ */ n.jsx("p", { children: "No tokens here yet." });
  }
  const ys = Xe.map((d, j) => j).filter((d) => s.units[d] > 1e-9), No = /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
      /* @__PURE__ */ n.jsx("b", { children: "Quick trade" }),
      /* @__PURE__ */ n.jsx("small", { children: "Demo · USDC" })
    ] }),
    /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: ["Buy", "Sell"].map((d, j) => /* @__PURE__ */ n.jsx("button", { "aria-pressed": L === !!j, onClick: () => $(!!j), children: d }, d)) }),
    /* @__PURE__ */ n.jsxs("div", { className: "ed-row ed-presets", children: [
      /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: s.presets.map((d, j) => /* @__PURE__ */ n.jsxs(
        "button",
        {
          title: d.key ? "Shift + " + d.key : "Shortcut off",
          "aria-pressed": s.active === j,
          onClick: () => Fn(j),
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
          onClick: () => nn(!0),
          children: /* @__PURE__ */ n.jsx(rc, {})
        }
      )
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
      /* @__PURE__ */ n.jsx(ui, { i: S }),
      /* @__PURE__ */ n.jsx(
        "select",
        {
          "aria-label": "Asset",
          value: S,
          onChange: (d) => E(+d.target.value),
          children: Xe.map((d, j) => /* @__PURE__ */ n.jsx("option", { value: j, children: d.id }, j))
        }
      ),
      /* @__PURE__ */ n.jsx("b", { children: Za(Ut.price) }),
      /* @__PURE__ */ n.jsx(Ja, { i: S })
    ] }),
    /* @__PURE__ */ n.jsxs("label", { className: "ed-input", children: [
      /* @__PURE__ */ n.jsx(
        "input",
        {
          "aria-label": "Trade amount",
          type: "number",
          step: ".01",
          min: ".01",
          value: K,
          onChange: (d) => H(d.target.value)
        }
      ),
      "USDC"
    ] }),
    /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: [25, 50, 75, 100].map((d) => /* @__PURE__ */ n.jsxs(
      "button",
      {
        onClick: () => H(String(Math.floor(($s + 1e-9) * d) / 100)),
        children: [
          d,
          "%"
        ]
      },
      d
    )) }),
    /* @__PURE__ */ n.jsxs("div", { className: "ed-summary", children: [
      /* @__PURE__ */ n.jsxs("small", { children: [
        "Available · ",
        L ? qs.toFixed(5) + " " + Ut.id : en(s.cash)
      ] }),
      /* @__PURE__ */ n.jsxs("button", { onClick: () => nn(!0), children: [
        "Fee ",
        en(rn),
        " · Slippage ",
        Ur.slippage,
        "%"
      ] }),
      hn && /* @__PURE__ */ n.jsxs("small", { children: [
        L ? "Net proceeds " : "Total cost ",
        en(L ? Hn - rn : Hn + rn),
        " · Min.",
        " ",
        L ? en(Hn * (1 - Number(Ur.slippage) / 100)) : (Hn / Ut.price * (1 - Number(Ur.slippage) / 100)).toFixed(
          5
        ) + " " + Ut.id,
        L ? " gross" : ""
      ] })
    ] }),
    /* @__PURE__ */ n.jsx("button", { className: "ed-primary", disabled: !hn, onClick: () => jr(rr), children: hn ? (L ? "Sell " : "Buy ") + (Hn / Ut.price).toFixed(5) + " " + Ut.id : "Check amount" })
  ] }), Ei = pt.map((d, j) => /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
    /* @__PURE__ */ n.jsx(Or, { index: j, name: pt[j] }),
    /* @__PURE__ */ n.jsx("b", { className: "ed-grow", children: d }),
    /* @__PURE__ */ n.jsx(
      "button",
      {
        "aria-pressed": s.joined.includes(j),
        onClick: () => c({ ...s, joined: Tn(s.joined, j) }),
        children: s.joined.includes(j) ? "Joined" : "Join"
      }
    )
  ] }, d)), To = de.length ? de.map((d, j) => /* @__PURE__ */ n.jsxs("button", { className: "ed-item", onClick: () => {
    R(j), Ve("Shorts");
  }, children: [
    /* @__PURE__ */ n.jsx(di, { size: 16 }),
    d.title
  ] }, d.id)) : cl.map(([d], j) => /* @__PURE__ */ n.jsxs(
    "button",
    {
      className: "ed-item",
      onClick: () => {
        ae(j), Fe(!0), Ve("Shorts");
      },
      children: [
        /* @__PURE__ */ n.jsx(di, { size: 16 }),
        d
      ]
    },
    j
  )), [zl, Vs] = A.useState(null), Zr = g === "Shorts" && !F && !z, [Cr, Nr] = A.useState(Ya.matches), [Wn, Tr] = A.useState(!1), Kt = Zr && (Ne || Cr);
  A.useEffect(() => {
    const d = () => Nr(Ya.matches);
    return Ya.addEventListener("change", d), () => Ya.removeEventListener("change", d);
  }, []), A.useEffect(() => {
    if (Kt || Tr(!1), !Kt || !Wn) return;
    function d(j) {
      j.key !== "Escape" || document.querySelector("dialog[open]") || (j.stopPropagation(), Tr(!1), requestAnimationFrame(() => zn.current?.querySelector(".ed-open-panel")?.focus()));
    }
    return document.addEventListener("keydown", d, !0), () => document.removeEventListener("keydown", d, !0);
  }, [Kt, Wn]);
  const Xt = !s.panels.length || (Kt ? !Wn : s.panelHidden);
  function Mo(d) {
    if (Kt) return Tr(d);
    c((j) => ({ ...j, panelHidden: !d }));
  }
  const [Yr, cr] = A.useState(!1), Zs = A.useRef(null), Lo = A.useRef({ start: 0, sizes: [] });
  function Gr(d) {
    d.length > yp || d.includes("Shorts") || (Kt && Tr(!0), c((j) => ({ ...j, panels: d, panelHidden: Kt ? j.panelHidden : !1, splits: [] })), Vs(null), cr(!1));
  }
  function Bl(d, j) {
    if (d < 0) {
      b(j), Vs(null);
      return;
    }
    const D = [...s.panels], le = D.indexOf(j);
    le >= 0 && (D[le] = D[d]), D[d] = j, Gr(D);
  }
  function Pl(d, j, D) {
    const le = D[d], we = D[d + 1], Te = Math.max(150 - le, Math.min(we - 150, j)), Ue = D.slice();
    Ue[d] += Te, Ue[d + 1] -= Te, c((ze) => ({ ...ze, splits: Ue }));
  }
  function gs() {
    return Array.from(
      Zs.current.querySelectorAll(".ed-social"),
      (d) => d.offsetHeight
    );
  }
  const zn = A.useRef(null), Mr = A.useRef({ x: 0, w: 0 });
  function Ys(d) {
    const j = zn.current.parentElement, D = Math.min(
      546,
      (j.clientWidth - (window.innerWidth > 1180 ? 800 : 480)) * 0.88
    );
    c((le) => ({
      ...le,
      panelWidth: Math.round(Math.max(280, Math.min(d, D)))
    }));
  }
  const jc = /* @__PURE__ */ n.jsx(
    "button",
    {
      className: "ed-grip ed-width",
      "aria-label": "Resize panel width",
      title: "Drag to resize · Double-click to reset",
      onDoubleClick: () => c({ ...s, panelWidth: 0 }),
      onKeyDown: (d) => {
        ["ArrowLeft", "ArrowRight"].includes(d.key) && (d.preventDefault(), Ys(
          zn.current.offsetWidth + (d.key === "ArrowRight" ? 16 : -16) * (s.right ? -1 : 1)
        ));
      },
      onPointerDown: (d) => {
        Mr.current = { x: d.clientX, w: zn.current.offsetWidth }, d.currentTarget.setPointerCapture(d.pointerId), p(!0);
      },
      onPointerMove: (d) => {
        d.currentTarget.hasPointerCapture(d.pointerId) && Ys(
          Mr.current.w + (d.clientX - Mr.current.x) * (s.right ? -1 : 1)
        );
      },
      onLostPointerCapture: () => p(!1)
    }
  );
  function Dl(d) {
    const j = s.views[d] || Ka[d][0];
    return /* @__PURE__ */ n.jsxs("label", { className: "ed-sort-options", title: j, children: [
      /* @__PURE__ */ n.jsx(Uy, { "aria-hidden": "true" }),
      /* @__PURE__ */ n.jsx(
        "select",
        {
          "aria-label": d + " sorting",
          value: j,
          onChange: (D) => c({ ...s, views: { ...s.views, [d]: D.target.value } }),
          children: Ka[d].map((D) => /* @__PURE__ */ n.jsx("option", { children: D }, D))
        }
      )
    ] });
  }
  function Ro(d = !1, j = "Favorites") {
    const D = j === "Positions", le = D ? s.positionCharts : s.expandedCharts, we = s.views[j] || Ka[j][0], Te = (ze) => s.units[ze] * Xe[ze].price, Ue = [...D ? ys : s.stars].sort((ze, Ze) => {
      switch (we) {
        case "Name A–Z":
          return Xe[ze].id.localeCompare(Xe[Ze].id);
        case "Highest price":
          return Xe[Ze].price - Xe[ze].price;
        case "24h gain":
          return Xe[Ze].change - Xe[ze].change;
        case "24h loss":
          return Xe[ze].change - Xe[Ze].change;
        case "Position value":
          return Te(Ze) - Te(ze);
        case "Highest PnL":
        case "Lowest PnL": {
          const Ye = s.costs[ze], it = s.costs[Ze];
          return Ye === null || it === null ? +(Ye === null) - +(it === null) : (Te(ze) - Ye - (Te(Ze) - it)) * (we === "Highest PnL" ? -1 : 1);
        }
        default:
          return 0;
      }
    });
    return we === "Recently added" && Ue.reverse(), /* @__PURE__ */ n.jsxs("div", { className: "ed-favorites ed-stack", children: [
      !d && /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
        /* @__PURE__ */ n.jsx("b", { children: we }),
        Dl(j),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            title: "List",
            "aria-label": "List view",
            "aria-pressed": !s.expandedCharts,
            onClick: () => c({ ...s, expandedCharts: !1 }),
            children: /* @__PURE__ */ n.jsx(p1, {})
          }
        ),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            title: "Charts",
            "aria-label": "Chart view",
            "aria-pressed": s.expandedCharts,
            onClick: () => c({ ...s, expandedCharts: !0 }),
            children: /* @__PURE__ */ n.jsx(h1, {})
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx("div", { className: le ? "ed-fav-cards" : "ed-fav-list", children: Ue.map((ze) => {
        const Ze = Xe[ze], Ye = s.units[ze], it = s.costs[ze], mt = it === null || Ye <= 1e-9 ? null : Ye * Ze.price - it;
        return /* @__PURE__ */ n.jsxs("div", { className: "ed-fav", children: [
          /* @__PURE__ */ n.jsxs("button", { className: "ed-open-market", onClick: () => kr(ze), children: [
            /* @__PURE__ */ n.jsxs("span", { className: "ed-fav-title", children: [
              /* @__PURE__ */ n.jsx(ui, { i: ze }),
              /* @__PURE__ */ n.jsx("b", { children: Ze.id }),
              /* @__PURE__ */ n.jsx("span", { children: Za(Ze.price) })
            ] }),
            le && /* @__PURE__ */ n.jsx(kd, { index: ze }),
            /* @__PURE__ */ n.jsxs("span", { className: "ed-row", children: [
              /* @__PURE__ */ n.jsx("small", { children: Ye > 1e-9 ? s.hiddenBalance ? "••••" : Ye.toLocaleString("en-US", {
                maximumFractionDigits: 5
              }) + " " + Ze.id : "24h" }),
              Ye > 1e-9 ? /* @__PURE__ */ n.jsxs(
                "small",
                {
                  style: {
                    color: mt === null || s.hiddenBalance ? void 0 : mt >= 0 ? "#52e2b1" : "#ff798f"
                  },
                  children: [
                    "PnL",
                    " ",
                    s.hiddenBalance ? "••••" : mt === null ? "—" : (mt > 0 ? "+" : "") + en(mt)
                  ]
                }
              ) : /* @__PURE__ */ n.jsx(Ja, { i: ze })
            ] })
          ] }),
          st(ze)
        ] }, ze);
      }) }),
      /* @__PURE__ */ n.jsxs("small", { children: [
        D ? "Open positions · Unrealized demo PnL" : "Star a token to save it here.",
        " ",
        Ue.some((ze) => s.costs[ze] === null) && "— Entry cost unavailable."
      ] })
    ] });
  }
  const [_t, Ao] = A.useState(null), _o = A.useRef(null);
  function Lr(d, j) {
    const D = d.target;
    if (j < 0 || d.button !== 0 || !d.isPrimary || D.closest("select,.ed-switch,.ed-orb") || D.closest("button") && !D.closest(".ed-sort-grab")) return;
    d.preventDefault(), d.currentTarget.setPointerCapture(d.pointerId);
    const le = zn.current.getBoundingClientRect(), we = zn.current.parentElement.getBoundingClientRect();
    _o.current = {
      travel: s.right ? le.left - we.left : we.right - le.right,
      snapped: !1,
      index: j,
      x: d.clientX,
      y: d.clientY,
      bounds: Array.from(
        Zs.current.querySelectorAll(".ed-social"),
        (Te) => Te.getBoundingClientRect()
      ),
      origin: Zs.current.getBoundingClientRect().top - Zs.current.scrollTop
    };
  }
  function zo(d) {
    const j = _o.current;
    if (!j || !d.currentTarget.hasPointerCapture(d.pointerId)) return null;
    const { index: D, bounds: le } = j, we = d.clientX - j.x, Te = d.clientY - j.y;
    if (!j.axis) {
      if (Math.max(Math.abs(we), Math.abs(Te)) < 6) return null;
      j.axis = le.length === 1 || Math.abs(we) > Math.abs(Te) ? "x" : "y";
    }
    if (j.axis === "x") {
      const Ye = s.right ? -1 : 1, it = Math.max(0, Math.min(j.travel, we * Ye)), mt = Math.min(96, j.travel * 0.18), Vt = j.snapped ? mt * 1.5 : mt;
      return j.snapped = j.travel > 0 && j.travel - it <= Vt, {
        index: -1,
        target: -1,
        destination: 0,
        dy: 0,
        dx: Ye * (j.snapped ? j.travel : it),
        right: j.snapped ? !s.right : s.right,
        height: 0
      };
    }
    const Ue = le[D], ze = Math.max(
      le[0].top - Ue.top,
      Math.min(le[le.length - 1].bottom - Ue.bottom, Te)
    );
    let Ze = D;
    return le.forEach((Ye, it) => {
      it > D && Ue.bottom + ze >= Ye.top + Ye.height / 2 && (Ze = it), it < D && Ue.top + ze <= Ye.top + Ye.height / 2 && (Ze = Math.min(Ze, it));
    }), {
      index: D,
      target: Ze,
      dy: ze,
      destination: (Ze > D ? le[Ze].bottom - Ue.height : le[Ze].top) - j.origin,
      height: Ue.height,
      right: s.right
    };
  }
  function Bo(d) {
    if (!_t || _t.index < 0 || d < 0) return 0;
    const { index: j, target: D, height: le, dy: we } = _t;
    return d === j ? we : j < d && d <= D ? -(le + 1) : D <= d && d < j ? le + 1 : 0;
  }
  function xs() {
    _o.current = null, Ao(null);
  }
  function Gs(d, j) {
    if (d === j || j < 0 || j >= s.panels.length) return;
    const D = s.panels.slice(), le = s.splits.slice();
    D.splice(j, 0, D.splice(d, 1)[0]), le.length && le.splice(j, 0, le.splice(d, 1)[0]), c({ ...s, panels: D, splits: le });
  }
  function Po(d) {
    const j = s.panels.length > 1 ? "Drag up or down to reorder " + s.panels[d] + " · Drag sideways to move the panel" : "Drag sideways to move the panel";
    return /* @__PURE__ */ n.jsx(
      "button",
      {
        className: "ed-sort-grab",
        "aria-label": j,
        "aria-description": "Arrow keys also work",
        onKeyDown: (D) => {
          if (D.key === "Escape") {
            xs();
            return;
          }
          ["ArrowLeft", "ArrowRight"].includes(D.key) && (D.preventDefault(), c({ ...s, right: D.key === "ArrowRight" })), ["ArrowUp", "ArrowDown"].includes(D.key) && (D.preventDefault(), Gs(d, d + (D.key === "ArrowUp" ? -1 : 1)));
        },
        children: /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true" })
      }
    );
  }
  function Ci(d, j = -1) {
    const D = cc[d], le = Ka[d], we = d === "Positions" ? "positionCharts" : "expandedCharts", Te = d === "Favorites" || d === "Positions", Ue = le.find((Me) => Me === s.views[d]) ?? le[0], ze = d === "Top" ? ct.filter((Me) => Ue !== "Token posts" || Me.coin >= 0).sort((Me, Ct) => Ct.likes - Me.likes) : Si(Ue), Ze = Ue === "Joined" ? Ei.filter((Me, Ct) => s.joined.includes(Ct)) : Ei, Ye = Ue === "Losers" ? ke.filter((Me) => Xe[Me].change < 0).reverse() : ke.filter((Me) => Xe[Me].change > 0), it = zl === j;
    function mt(Me) {
      Vs(Me ? j : null);
    }
    const Vt = Te && s[we] ? 265 : W4[d], ft = j >= 0;
    return /* @__PURE__ */ n.jsxs(
      "section",
      {
        "aria-label": d,
        className: "ed-box ed-stack ed-social",
        "data-lifted": ft && _t?.index === j,
        style: ft ? {
          flexGrow: s.splits[j] || Vt,
          transform: _t && _t.index >= 0 ? "translateY(" + Bo(j) + "px)" : void 0
        } : void 0,
        children: [
          /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "ed-toolstrip",
              onPointerDown: (Me) => Lr(Me, j),
              onPointerMove: (Me) => {
                const Ct = zo(Me);
                Ct && Ao(Ct);
              },
              onPointerUp: (Me) => {
                const Ct = zo(Me);
                Ct && (Ct.index < 0 ? c((xt) => ({ ...xt, right: Ct.right })) : Gs(Ct.index, Ct.target), xs());
              },
              onLostPointerCapture: xs,
              onPointerCancel: xs,
              "data-open": it,
              onMouseLeave: () => mt(!1),
              onBlur: (Me) => {
                Me.currentTarget.contains(Me.relatedTarget) || mt(!1);
              },
              onKeyDown: (Me) => {
                Me.key === "Escape" && (xs(), mt(!1));
              },
              children: [
                ft && Po(j),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    className: "ed-orb",
                    "aria-label": d + " · Change category",
                    "aria-expanded": it,
                    onPointerEnter: (Me) => {
                      Me.pointerType === "mouse" && mt(!0);
                    },
                    onClick: (Me) => mt(
                      Me.detail === 0 || !matchMedia("(hover:hover)").matches ? !it : !0
                    ),
                    children: /* @__PURE__ */ n.jsx(D, {})
                  }
                ),
                /* @__PURE__ */ n.jsxs("div", { className: "ed-strip-actions", children: [
                  Te ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        title: s[we] ? "List view" : "Chart view",
                        "aria-label": s[we] ? "List view" : "Chart view",
                        onClick: () => c({ ...s, [we]: !s[we], splits: [] }),
                        children: s[we] ? /* @__PURE__ */ n.jsx(p1, {}) : /* @__PURE__ */ n.jsx(h1, {})
                      }
                    ),
                    Dl(d)
                  ] }) : /* @__PURE__ */ n.jsx("div", { className: "ed-view-buttons", role: "group", "aria-label": d, children: le.map((Me) => /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      "aria-pressed": Ue === Me,
                      onClick: () => c({ ...s, views: { ...s.views, [d]: Me } }),
                      children: Me
                    },
                    Me
                  )) }),
                  j === 0 && s.panels.length > 1 && /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      title: "Hide all blocks",
                      "aria-label": "Hide all blocks",
                      onClick: () => Mo(!1),
                      children: s.right ? /* @__PURE__ */ n.jsx(d1, {}) : /* @__PURE__ */ n.jsx(u1, {})
                    }
                  ),
                  ft && /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      title: s.panels.length === 1 ? "Close sidebar" : "Remove block",
                      "aria-label": "Remove " + d,
                      onClick: () => s.panels.length === 1 ? Mo(!1) : Gr(s.panels.filter((Me) => Me !== d)),
                      children: /* @__PURE__ */ n.jsx(Rt, {})
                    }
                  )
                ] }),
                /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: Object.entries(cc).filter(([Me]) => Me !== d && (!ft || Me !== "Shorts")).map(([Me, Ct]) => /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    title: Me,
                    "aria-label": Me,
                    onClick: () => {
                      Bl(j, Me), mt(!1);
                    },
                    children: /* @__PURE__ */ n.jsx(Ct, {})
                  },
                  Me
                )) })
              ]
            }
          ),
          /* @__PURE__ */ n.jsx("div", { className: "ed-social-content ed-stack", children: Te ? Ro(!0, d) : d === "Communities" ? Ze.length ? Ze : /* @__PURE__ */ n.jsx("small", { children: "Join a community to see it here." }) : d === "Shorts" ? To.filter(
            (Me, Ct) => Ue !== "Following" || s.following.includes(de.length ? de[Ct].author ?? "" : $4[Ct])
          ) : d === "Trending" ? Vr(Ye) : ze.length ? ze.map((Me, Ct) => /* @__PURE__ */ n.jsxs("div", { children: [
            Il(Me),
            /* @__PURE__ */ n.jsxs("div", { className: "ed-post-link", children: [
              !Me.official && s.mine.includes(Me) && hs(Me.author),
              /* @__PURE__ */ n.jsxs(
                "button",
                {
                  className: "ed-blurb",
                  onClick: () => {
                    (y === "Communities" || !Er.includes(Me)) && x("For You"), Ve("Feed"), requestAnimationFrame(
                      () => document.getElementById("post" + or.indexOf(Me))?.scrollIntoView({ block: "center" })
                    );
                  },
                  children: [
                    /* @__PURE__ */ n.jsxs("span", { className: "ed-row", children: [
                      Me.official && Me.community !== void 0 ? /* @__PURE__ */ n.jsx(
                        Or,
                        {
                          index: Me.community,
                          name: pt[Me.community]
                        }
                      ) : s.mine.includes(Me) ? /* @__PURE__ */ n.jsx("span", { className: "ed-avatar", "aria-hidden": "true" }) : /* @__PURE__ */ n.jsx(un, { name: Me.author }),
                      /* @__PURE__ */ n.jsxs("b", { className: "ed-grow", children: [
                        Me.author,
                        !Me.official && Me.community !== void 0 && /* @__PURE__ */ n.jsx(
                          Or,
                          {
                            index: Me.community,
                            name: pt[Me.community]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ n.jsx("small", { children: d === "Top" ? Me.likes + " likes" : Me.time })
                    ] }),
                    Me.text || "Media attachment"
                  ]
                }
              )
            ] })
          ] }, Me.id ?? Ct)) : /* @__PURE__ */ n.jsx("small", { children: "No posts match this filter." }) }, d)
        ]
      },
      d
    );
  }
  const zt = A.useRef(null), [kt, Do] = A.useState(null), [Kr, Ol] = A.useState(!1), Bn = E1(), [Ks, vs] = A.useState({});
  function Xr() {
    if (!kt) return;
    const { text: d, file: j, choices: D, date: le, audience: we } = Bn;
    vs((Te) => {
      const Ue = { ...Te };
      return d.trim() || j || D.length || le ? Ue[tn(kt)] = {
        target: kt,
        text: d,
        file: j,
        choices: D,
        date: le,
        audience: we
      } : delete Ue[tn(kt)], Ue;
    });
  }
  function Ni(d) {
    const j = Ks[tn(d)];
    Bn.write(j?.text ?? ""), Bn.select(j?.file), Bn.options(j?.choices ?? []), Bn.schedule(j?.date ?? ""), Bn.choose(j?.audience ?? "Everyone"), Bn.warn(""), Bn.open(null), Do(d), Ol(!1), zt.current?.showModal(), requestAnimationFrame(
      () => zt.current?.querySelector("textarea")?.focus()
    );
  }
  function Il(d) {
    return d.repostBy ? /* @__PURE__ */ n.jsxs("span", { className: "ed-reposted", children: [
      /* @__PURE__ */ n.jsx(yo, { "aria-hidden": "true" }),
      d.repostBy,
      " reposted"
    ] }) : null;
  }
  function Xs(d) {
    const j = Hr(d), D = [d, ...j];
    return /* @__PURE__ */ n.jsxs(
      "article",
      {
        className: "ed-box ed-stack ed-feed-post",
        id: "post" + or.indexOf(d),
        children: [
          Il(d),
          D.map(
            (le) => bc(
              le,
              j.filter((we) => we.parent === tn(le)).length
            )
          )
        ]
      },
      tn(d)
    );
  }
  function bc(d, j) {
    const D = tn(d), le = s.mine.includes(d) || !!d.id?.startsWith("legacy-"), we = d.community ?? (le ? s.joined[0] : Ps.find((mt) => mt.author === d.author)?.community), Te = s.saved.includes(D), Ue = s.likes.includes(D), ze = s.reposts.includes(D), Ze = d.views ?? 0, Ye = Xe[d.coin]?.id, it = Ye ? d.text.split(new RegExp("(\\$?\\b" + Ye + "\\b)", "g")) : [d.text];
    return /* @__PURE__ */ n.jsxs("div", { className: "ed-thread-entry", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "ed-post-head", children: [
        d.official && d.community !== void 0 ? /* @__PURE__ */ n.jsx(Or, { index: d.community, name: pt[d.community] }) : le ? hs(d.author) : /* @__PURE__ */ n.jsx(un, { name: d.author }),
        /* @__PURE__ */ n.jsx("b", { children: d.author }),
        we !== void 0 && !d.official && /* @__PURE__ */ n.jsx(
          "button",
          {
            className: "ed-affiliation",
            "aria-label": "Open " + pt[we],
            onClick: () => Wr(we),
            children: /* @__PURE__ */ n.jsx(Or, { index: we, name: pt[we] })
          }
        ),
        (!le || d.official) && /* @__PURE__ */ n.jsx(xo, { "aria-label": "Verified demo author" }),
        /* @__PURE__ */ n.jsxs("small", { children: [
          "@",
          Xa(d),
          " · ",
          d.time
        ] }),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-label": "Copy post text",
            title: "Copy post text",
            onClick: async () => {
              try {
                await navigator.clipboard.writeText(
                  "@" + d.author + ": " + (d.text || "Media attachment")
                ), ge("Post text copied");
              } catch {
                ge("Clipboard unavailable");
              }
            },
            children: /* @__PURE__ */ n.jsx(mi, {})
          }
        ),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-label": "Save post",
            "aria-pressed": Te,
            onClick: () => c({ ...J(s, d.author), saved: Tn(s.saved, D) }),
            children: /* @__PURE__ */ n.jsx(vo, { fill: Te ? "currentColor" : "none" })
          }
        )
      ] }),
      d.replyingTo && /* @__PURE__ */ n.jsxs("small", { children: [
        "Replying to @",
        d.replyingTo.toLowerCase()
      ] }),
      d.audience && d.audience !== "Everyone" && /* @__PURE__ */ n.jsxs("small", { children: [
        "Audience · ",
        d.audience
      ] }),
      d.text && /* @__PURE__ */ n.jsx("div", { className: "ed-copy", children: it.map((mt, Vt) => Vt % 2 ? /* @__PURE__ */ n.jsxs("b", { children: [
        "$",
        Ye
      ] }, Vt) : mt) }),
      d.shortId && Ln(d.shortId),
      d.media && /* @__PURE__ */ n.jsx(sd, { media: d.media }),
      d.choices && /* @__PURE__ */ n.jsxs("div", { className: "ed-compose-panel", children: [
        d.choices.map((mt, Vt) => /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-pressed": d.vote === Vt,
            disabled: d.vote !== void 0,
            onClick: () => c({
              ...s,
              mine: s.mine.map(
                (ft) => ft === d ? { ...ft, vote: Vt } : ft
              )
            }),
            children: [
              mt,
              d.vote !== void 0 && (d.vote === Vt ? " · 100%" : " · 0%")
            ]
          },
          Vt
        )),
        /* @__PURE__ */ n.jsx("small", { children: d.vote !== void 0 ? "1 vote" : "0 votes" })
      ] }),
      /* @__PURE__ */ n.jsxs("footer", { className: "ed-post-actions", children: [
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-label": "Comments",
            "aria-haspopup": "dialog",
            onClick: () => Ni(d),
            children: [
              /* @__PURE__ */ n.jsx(wo, {}),
              j
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-label": "Repost",
            "aria-pressed": ze,
            onClick: () => {
              c({ ...J(s, d.author), reposts: Tn(s.reposts, D) }), ge(ze ? "Repost removed" : "Reposted to your profile");
            },
            children: [
              /* @__PURE__ */ n.jsx(yo, {}),
              +!!d.repostBy
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-label": "Like",
            "aria-pressed": Ue,
            onClick: () => c({ ...J(s, d.author), likes: Tn(s.likes, D) }),
            children: [
              /* @__PURE__ */ n.jsx(In, { fill: Ue ? "currentColor" : "none" }),
              d.likes + Number(Ue)
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs("span", { className: "ed-views", "aria-label": Ze + " views", children: [
          /* @__PURE__ */ n.jsx(vr, {}),
          Ze >= 1e3 ? (Ze / 1e3).toFixed(1) + "K" : Ze
        ] }),
        Ye && /* @__PURE__ */ n.jsxs("button", { className: "ed-primary", onClick: () => kr(d.coin), children: [
          "Buy ",
          Ye
        ] })
      ] })
    ] }, D);
  }
  const Qr = s.cash + s.units.reduce(
    (d, j, D) => d + j * Xe[D].price / (1 + Xe[D].change / 100),
    0
  ), Rr = xn - Qr, Jr = g === "Feed" && !F, Fl = Jr && Xt && !Ne, Ti = (d) => s.hiddenBalance ? "••••" : en(d), [Mi, Ul] = A.useState("Feed"), [Li, Sc] = A.useState(0), Oo = K4[Mi][Li], [ur, Ri] = A.useState(2), dr = s.joined.includes(s.overviewGroup) ? s.overviewGroup : s.joined[0], Ai = kp(ur, s.createdGroups), _i = Ai.findIndex(
    (d) => d.name === pt[dr]
  ), Io = Ai[_i]?.values[ur], Vn = Qa[dr], zi = Vn ? Vn.rates[ur] - Vn.previous[ur] : 0, Ec = Fl && /* @__PURE__ */ n.jsx("div", { className: "ed-summary-column", children: /* @__PURE__ */ n.jsxs("section", { className: "ed-overview ed-box", "aria-label": "Your overview", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
      vn,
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
            "aria-label": s.hiddenBalance ? "Show balance" : "Hide balance",
            onClick: () => c((d) => ({
              ...d,
              hiddenBalance: !d.hiddenBalance
            })),
            children: s.hiddenBalance ? /* @__PURE__ */ n.jsx(dl, {}) : /* @__PURE__ */ n.jsx(vr, {})
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx("strong", { children: Ti(xn) }),
      /* @__PURE__ */ n.jsxs("div", { className: "ed-overview-pnl", children: [
        /* @__PURE__ */ n.jsx("small", { children: "24h PnL · est." }),
        /* @__PURE__ */ n.jsx("b", { "data-loss": Rr < 0, children: s.hiddenBalance ? "••••" : (Rr >= 0 ? "+" : "") + en(Rr) + " (" + (Qr ? 100 * Rr / Qr : 0).toFixed(
          2
        ) + "%)" })
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "ed-metric-list", children: [
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx(yi, {}),
          "Available USDC ",
          /* @__PURE__ */ n.jsx("b", { children: Ti(s.cash) })
        ] }),
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx(qp, {}),
          "Open positions ",
          /* @__PURE__ */ n.jsx("b", { children: ys.length })
        ] }),
        ys.map((d) => /* @__PURE__ */ n.jsxs("button", { onClick: () => kr(d), children: [
          /* @__PURE__ */ n.jsx(ui, { i: d }),
          Xe[d].id,
          /* @__PURE__ */ n.jsx("b", { children: Ti(s.units[d] * Xe[d].price) })
        ] }, d))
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
            children: ["Feed", "Shorts"].map((d) => /* @__PURE__ */ n.jsx(
              "button",
              {
                "aria-pressed": d === Mi,
                onClick: () => Ul(d),
                children: d
              },
              d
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
          children: Os.map((d, j) => /* @__PURE__ */ n.jsx(
            "button",
            {
              "aria-pressed": j === Li,
              onClick: () => Sc(j),
              children: d
            },
            d
          ))
        }
      ),
      /* @__PURE__ */ n.jsx("small", { children: "New followers" }),
      /* @__PURE__ */ n.jsxs("strong", { children: [
        "+",
        Oo.followers.toLocaleString("en-US")
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "ed-metric-list", children: [
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx(vr, {}),
          Mi === "Feed" ? "Post views" : "Video views",
          " ",
          /* @__PURE__ */ n.jsx("b", { children: Oo.views.toLocaleString("en-US") })
        ] }),
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx(In, {}),
          "Likes received ",
          /* @__PURE__ */ n.jsx("b", { children: Oo.likes.toLocaleString("en-US") })
        ] }),
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsx(yo, {}),
          "Reposts ",
          /* @__PURE__ */ n.jsx("b", { children: Oo.reposts.toLocaleString("en-US") })
        ] })
      ] }),
      /* @__PURE__ */ n.jsxs("small", { children: [
        "Sample activity ·",
        " ",
        ["Last 24 hours", "Last 7 days", "Last 30 days", "All time"][Li]
      ] })
    ] }),
    /* @__PURE__ */ n.jsxs(
      "section",
      {
        className: "ed-stat-section ed-group-stats",
        "aria-label": "Community stats",
        children: [
          /* @__PURE__ */ n.jsx("h3", { children: "Community stats" }),
          _i < 0 ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
            /* @__PURE__ */ n.jsx("small", { children: "Join a community to see its PnL and rank." }),
            /* @__PURE__ */ n.jsxs(
              "button",
              {
                className: "ed-group-jump",
                onClick: () => {
                  Wr(-1), qr(!0);
                },
                children: [
                  "Explore communities ",
                  /* @__PURE__ */ n.jsx(Ku, {})
                ]
              }
            )
          ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
            /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
              /* @__PURE__ */ n.jsx(Or, { index: dr, name: pt[dr] }),
              s.joined.length > 1 ? /* @__PURE__ */ n.jsx(
                "select",
                {
                  "aria-label": "Select community for stats",
                  value: dr,
                  onChange: (d) => c({ ...s, overviewGroup: Number(d.target.value) }),
                  children: s.joined.map((d) => /* @__PURE__ */ n.jsx("option", { value: d, children: pt[d] }, d))
                }
              ) : /* @__PURE__ */ n.jsx("b", { className: "ed-grow", children: pt[dr] }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  "aria-label": "Open " + pt[dr],
                  title: "Open community",
                  onClick: () => Wr(dr),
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
                children: Os.map((d, j) => /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    "aria-pressed": ur === j,
                    onClick: () => Ri(j),
                    children: d
                  },
                  d
                ))
              }
            ),
            Vn && /* @__PURE__ */ n.jsx(
              Q4,
              {
                assets: Vn.assets,
                profit: Io,
                period: ur,
                group: dr
              }
            ),
            /* @__PURE__ */ n.jsxs("div", { className: "ed-overview-pnl", children: [
              /* @__PURE__ */ n.jsx("small", { children: "Demo PnL" }),
              /* @__PURE__ */ n.jsx("b", { "data-loss": Io < 0, children: yl.format(Io) })
            ] }),
            /* @__PURE__ */ n.jsxs("div", { className: "ed-metric-list", children: [
              /* @__PURE__ */ n.jsxs("div", { children: [
                /* @__PURE__ */ n.jsx(lm, {}),
                "Group rank",
                /* @__PURE__ */ n.jsxs("b", { children: [
                  "#",
                  _i + 1,
                  " of ",
                  Ai.length
                ] })
              ] }),
              /* @__PURE__ */ n.jsxs("div", { children: [
                /* @__PURE__ */ n.jsx(lg, {}),
                "Win rate",
                /* @__PURE__ */ n.jsx("b", { children: Vn ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  Vn.rates[ur],
                  "%",
                  " ",
                  /* @__PURE__ */ n.jsxs(
                    "span",
                    {
                      className: "ed-rate-delta",
                      "data-down": zi < 0,
                      title: ur === 3 ? "Compared with 30 days ago" : "Compared with the previous period",
                      children: [
                        zi < 0 ? "↓" : "↑",
                        " ",
                        Math.abs(zi),
                        " pp"
                      ]
                    }
                  )
                ] }) : "—" })
              ] }),
              /* @__PURE__ */ n.jsxs("div", { title: "Your PnL rank among community members", children: [
                /* @__PURE__ */ n.jsx(uc, {}),
                "Your rank",
                /* @__PURE__ */ n.jsx("b", { children: Vn ? "#" + Vn.rank[ur] + " of " + Vn.size : "—" })
              ] })
            ] })
          ] })
        ]
      }
    )
  ] }) }), Hl = A.useRef(null);
  A.useEffect(() => {
    const d = Ee.current, j = Hl.current;
    if (!d || !j || (j.scrollTop = 0, !Jr || Ne)) return;
    const D = () => {
      j.clientWidth && (j.scrollTop = d.scrollTop);
    }, le = new ResizeObserver(D);
    return le.observe(j), j.firstElementChild && le.observe(j.firstElementChild), d.addEventListener("scroll", D, { passive: !0 }), () => {
      le.disconnect(), d.removeEventListener("scroll", D);
    };
  }, [Jr, Ne, y]);
  const ql = Jr && /* @__PURE__ */ n.jsx("div", { className: "ed-feed-tabs", role: "group", "aria-label": "Feed view", children: q4.map((d) => /* @__PURE__ */ n.jsx(
    "button",
    {
      "aria-pressed": y === d,
      onClick: () => {
        x(d), bi(-1), Ee.current?.scrollTo(0, 0);
      },
      children: d
    },
    d
  )) }), $l = Ps.filter((d) => G < 0 || gd(d.coin) === G).sort((d, j) => j.likes - d.likes).slice(0, 3), [Cc, Bi] = A.useState(2), [es, Nc] = A.useState(!1);
  function Pi(d) {
    const j = s.following.includes(d), D = (j ? "Unfollow " : "Follow ") + d;
    return /* @__PURE__ */ n.jsx(
      "button",
      {
        className: "ed-primary ed-follow",
        "aria-pressed": j,
        "aria-label": D,
        title: D,
        onClick: () => c((le) => ({ ...J(le, d), following: Tn(le.following, d) })),
        children: j ? "Following" : "Follow"
      }
    );
  }
  function Fo(d) {
    const j = d ? "Top traders" : "Top communities", D = d ? Cc : mn, le = (d ? vp : kc).filter(
      ({ name: we }) => !d || !es || s.following.includes(we)
    ).sort((we, Te) => Te.values[D] - we.values[D]);
    return /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack ed-ranking", "aria-label": j, children: [
      /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
        /* @__PURE__ */ n.jsx("b", { children: j }),
        /* @__PURE__ */ n.jsx("small", { children: "Demo PnL" })
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "ed-periods", role: "group", "aria-label": j + " period", children: [
        Os.map((we, Te) => /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-pressed": Te === D,
            onClick: () => d ? Bi(Te) : Et(Te),
            children: we
          },
          we
        )),
        d && /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-pressed": es,
            onClick: () => Nc(!es),
            children: "Following"
          }
        )
      ] }),
      le.map(({ name: we, values: Te }, Ue) => {
        const ze = pt.indexOf(we);
        return /* @__PURE__ */ n.jsxs("div", { className: "ed-rank-row", children: [
          /* @__PURE__ */ n.jsx("small", { children: Ue + 1 }),
          d ? /* @__PURE__ */ n.jsx(un, { name: we }) : /* @__PURE__ */ n.jsx(Or, { index: ze, name: pt[ze] }),
          d ? /* @__PURE__ */ n.jsx("b", { children: we }) : /* @__PURE__ */ n.jsx(
            "button",
            {
              className: "ed-group-name",
              onClick: () => Wr(ze),
              children: we
            }
          ),
          /* @__PURE__ */ n.jsx("span", { "data-loss": Te[D] < 0, children: yl.format(Te[D]) }),
          d && Pi(we)
        ] }, we);
      }),
      !le.length && /* @__PURE__ */ n.jsx("small", { children: "Follow a trader to see their PnL here." })
    ] });
  }
  const Uo = g === "Feed" && /* @__PURE__ */ n.jsxs("div", { className: "ed-discovery ed-stack", children: [
    /* @__PURE__ */ n.jsxs(
      "section",
      {
        className: "ed-suggestions ed-box ed-stack",
        "aria-label": "Who to follow",
        children: [
          /* @__PURE__ */ n.jsx("b", { children: "Who to follow" }),
          Z4.filter((d) => d !== r).map((d) => /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
            /* @__PURE__ */ n.jsx(un, { name: d }),
            /* @__PURE__ */ n.jsxs("div", { className: "ed-grow", children: [
              /* @__PURE__ */ n.jsx("b", { children: d }),
              /* @__PURE__ */ n.jsxs("small", { children: [
                "@",
                d.toLowerCase()
              ] })
            ] }),
            Pi(d)
          ] }, d))
        ]
      }
    ),
    /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack ed-discussions", children: [
      /* @__PURE__ */ n.jsx("b", { children: "Trending discussions" }),
      $l.map((d) => /* @__PURE__ */ n.jsxs(
        "button",
        {
          onClick: () => {
            x("For You"), requestAnimationFrame(
              () => document.getElementById("post" + or.indexOf(d))?.scrollIntoView({ block: "center" })
            );
          },
          children: [
            /* @__PURE__ */ n.jsx("span", { children: d.text.split(/[.?]/)[0] }),
            /* @__PURE__ */ n.jsxs("small", { children: [
              d.author,
              " ·",
              " ",
              d.likes + Number(s.likes.includes(d.author + "-" + d.text)),
              " ",
              "likes"
            ] })
          ]
        },
        d.author
      )),
      !$l.length && /* @__PURE__ */ n.jsx("small", { children: "No discussions on this network yet." })
    ] }),
    Fo(!0),
    y !== "Communities" && Fo(!1)
  ] }), Di = /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-balance ed-stack", children: [
    /* @__PURE__ */ n.jsx("small", { children: "Portfolio value" }),
    /* @__PURE__ */ n.jsx("strong", { children: s.hiddenBalance ? "••••••" : en(xn) }),
    /* @__PURE__ */ n.jsxs("span", { children: [
      s.hiddenBalance ? "••••" : en(s.cash),
      " USDC available"
    ] })
  ] }), Ho = oe.filter(
    (d) => Co(Xe[d].name + Xe[d].id)
  ), fr = /* @__PURE__ */ n.jsxs(
    "select",
    {
      "aria-label": "Network",
      value: G,
      onChange: (d) => {
        ie(+d.target.value), Ve("Explore");
      },
      children: [
        /* @__PURE__ */ n.jsx("option", { value: "-1", children: "All networks" }),
        af.map((d, j) => /* @__PURE__ */ n.jsx("option", { value: j, children: d.name }, j))
      ]
    }
  );
  function Tc(d, j, D) {
    const le = d.trim().toLowerCase().replace(/^[@$]/, "");
    return pt.map((we, Te) => {
      const Ue = or.filter((ft) => ft.community === Te), ze = [
        ...new Set(Ue.map((ft) => ft.coin).filter((ft) => ft >= 0))
      ], Ze = ze.filter((ft) => s.stars.includes(ft)), Ye = [
        we,
        we.replaceAll(" ", ""),
        sn[Te].topic,
        sn[Te].lookingFor,
        ...sn[Te].leaders?.tokens.map(([ft]) => ft) ?? [],
        ...sn[Te].leaders?.members.map(([ft]) => ft) ?? [],
        ...ze.flatMap((ft) => [Xe[ft].name, Xe[ft].id])
      ].join(" ").toLowerCase(), it = s.joined.includes(Te), mt = R2.find((ft) => ft.name === we)?.values, Vt = {
        pnl: mt?.[D] ?? 0,
        win: Qa[Te]?.rates[D],
        members: Qa[Te]?.size ?? Number(it),
        followers: sn[Te].followers + Number(it)
      };
      return {
        i: Te,
        name: we,
        keywords: Ye,
        favorites: Ze,
        count: Ue.length,
        joined: it,
        metrics: Vt,
        profits: mt
      };
    }).filter(
      (we) => we.keywords.includes(le) && (!j || Object.keys(ms).every(
        (Te) => !ms[Te] || (we.metrics[Te] ?? -1 / 0) >= Number(ms[Te])
      ))
    ).sort(
      (we, Te) => Number(Te.name.toLowerCase().startsWith(le)) - Number(we.name.toLowerCase().startsWith(le)) || Number(we.joined) - Number(Te.joined) || Te.favorites.length - we.favorites.length || Te.count - we.count
    );
  }
  function Wl(d, j = !1) {
    return Tc(d, j, 2).map(
      ({ i: D, name: le, joined: we, count: Te, favorites: Ue, metrics: ze, profits: Ze }) => {
        const Ye = j ? wc[D] ?? 2 : 2, { members: it, followers: mt } = ze, Vt = Ze?.[Ye] ?? 0, ft = Qa[D]?.rates[Ye], { leaders: Me, minimums: Ct } = sn[D];
        return /* @__PURE__ */ n.jsxs("div", { className: "ed-directory-row", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "ed-group-info", children: [
            /* @__PURE__ */ n.jsxs(
              "button",
              {
                className: "ed-group-open",
                onClick: () => Wr(D),
                "aria-label": "Open " + le,
                children: [
                  /* @__PURE__ */ n.jsx(Or, { index: D, name: pt[D] }),
                  /* @__PURE__ */ n.jsx("b", { children: le })
                ]
              }
            ),
            /* @__PURE__ */ n.jsx("small", { children: sn[D].topic }),
            Ue.length > 0 && /* @__PURE__ */ n.jsxs("small", { children: [
              Ue.map((xt) => "$" + Xe[xt].id).join(", "),
              " ",
              "in Favorites"
            ] })
          ] }),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              className: "ed-primary ed-follow",
              "aria-pressed": we,
              "aria-label": (we ? "Leave " : "Join ") + le,
              onClick: () => c((xt) => ({ ...xt, joined: Tn(xt.joined, D) })),
              children: we ? "Joined" : "Join"
            }
          ),
          j && /* @__PURE__ */ n.jsx(
            "div",
            {
              className: "ed-periods ed-directory-period",
              role: "group",
              "aria-label": le + " period",
              children: Os.map((xt, Ar) => /* @__PURE__ */ n.jsx(
                "button",
                {
                  "aria-pressed": Ye === Ar,
                  onClick: () => Rl((Qs) => ({ ...Qs, [D]: Ar })),
                  children: xt
                },
                xt
              ))
            }
          ),
          /* @__PURE__ */ n.jsxs("div", { className: "ed-community-numbers", children: [
            /* @__PURE__ */ n.jsxs("span", { children: [
              Os[Ye],
              " PnL",
              /* @__PURE__ */ n.jsx("b", { "data-profit": Math.sign(Vt), children: yl.format(Vt) })
            ] }),
            /* @__PURE__ */ n.jsxs("span", { children: [
              "Win rate",
              /* @__PURE__ */ n.jsx("b", { children: ft === void 0 ? "—" : ft + "%" })
            ] }),
            /* @__PURE__ */ n.jsxs("span", { children: [
              "Members",
              /* @__PURE__ */ n.jsx("b", { children: it.toLocaleString("en-US") })
            ] }),
            /* @__PURE__ */ n.jsxs("span", { children: [
              "Followers",
              /* @__PURE__ */ n.jsx("b", { children: mt.toLocaleString("en-US") })
            ] }),
            /* @__PURE__ */ n.jsxs("span", { children: [
              "Posts",
              /* @__PURE__ */ n.jsx("b", { children: Te })
            ] })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "ed-leaders", children: [
            /* @__PURE__ */ n.jsx(wp, { rows: Me?.tokens, period: Ye }),
            /* @__PURE__ */ n.jsx(wp, { rows: Me?.members, period: Ye, members: !0 })
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "ed-recruit", children: [
            /* @__PURE__ */ n.jsx("b", { children: "Looking for" }),
            " ",
            sn[D].lookingFor,
            /* @__PURE__ */ n.jsx("div", { className: "ed-minimums", children: wd.map(([xt, Ar]) => {
              const Qs = Ct?.[xt];
              return Qs === void 0 ? null : /* @__PURE__ */ n.jsxs("span", { children: [
                Ar.split(" (")[0],
                " ≥ ",
                xt === "pnl" ? "$" : "",
                Qs.toLocaleString("en-US"),
                xt === "win" ? "%" : ""
              ] }, xt);
            }) })
          ] })
        ] }, le);
      }
    );
  }
  const Oi = F ? Wl(F) : [], Ii = Ws ? Wl(ki, !0) : [], Fi = ct.filter((d) => Co(d.author + " " + d.text));
  return /* @__PURE__ */ n.jsxs("div", { className: "ed", "data-right": s.right, "data-phone": Ne, children: [
    /* @__PURE__ */ n.jsxs("div", { className: "ed-head", "data-collapsed": Ne && rt, children: [
      /* @__PURE__ */ n.jsx("div", { className: "ed-brand", children: /* @__PURE__ */ n.jsxs(
        "button",
        {
          ref: at,
          className: "ed-logo",
          "aria-label": "Eukleia – Explore",
          onClick: () => Ve("Explore"),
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
      !Ne && /* @__PURE__ */ n.jsxs("nav", { className: "ed-topnav", "aria-label": "App sections", children: [
        Object.entries(xd).filter(([d]) => d !== "Profile").map(([d, j]) => /* @__PURE__ */ n.jsxs(
          "button",
          {
            title: d,
            "aria-label": d,
            "aria-pressed": g === d && !F,
            onClick: () => Ve(d),
            children: [
              /* @__PURE__ */ n.jsx(j, {}),
              /* @__PURE__ */ n.jsx("span", { children: d })
            ]
          },
          d
        )),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            className: "ed-mobile",
            "aria-label": "Social",
            title: "Social",
            onClick: () => Ve("Social"),
            children: /* @__PURE__ */ n.jsx(ko, {})
          }
        )
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "ed-input ed-grow", children: [
        /* @__PURE__ */ n.jsx(ds, { size: 17 }),
        /* @__PURE__ */ n.jsx(
          "input",
          {
            ref: et,
            type: "search",
            placeholder: Ne ? "Search anything…" : "Search tokens, CA or communities",
            "aria-label": "Search",
            value: F,
            onChange: (d) => {
              _(d.target.value), Ot(!1), Ee.current?.scrollTo(0, 0);
            }
          }
        )
      ] }),
      !Ne && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
        /* @__PURE__ */ n.jsx(
          mx,
          {
            query: F,
            network: ["solana", "ethereum", "hyperevm", "bsc", "tron"][G] || ""
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "label",
          {
            className: "ed-network",
            title: G < 0 ? "All networks" : Xe[G].name,
            children: [
              G < 0 ? /* @__PURE__ */ n.jsx(gc, {}) : /* @__PURE__ */ n.jsx(ui, { i: G }),
              fr
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            className: "ed-primary",
            "aria-label": "Deposit",
            onClick: () => Oe.current?.showModal(),
            children: [
              /* @__PURE__ */ n.jsx(fi, { size: 16 }),
              /* @__PURE__ */ n.jsx("span", { children: "Deposit" })
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            className: "ed-alerts",
            "aria-label": "Notifications",
            onClick: () => Ve("Notifications"),
            children: [
              /* @__PURE__ */ n.jsx(c1, {}),
              s.seenActivity < s.history.length && /* @__PURE__ */ n.jsx("i", { "aria-label": "Unread notifications" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ n.jsxs(
        "button",
        {
          className: "ed-account",
          "aria-label": "Profile",
          onClick: () => Ve("Profile"),
          children: [
            /* @__PURE__ */ n.jsx(un, { name: r }),
            Ne && s.seenActivity < s.history.length && /* @__PURE__ */ n.jsx("i", { "aria-label": "Unread notifications" })
          ]
        }
      )
    ] }),
    Ne && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      ql,
      /* @__PURE__ */ n.jsx("div", { className: "ed-mobile-value", "data-collapsed": rt, children: /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
        /* @__PURE__ */ n.jsxs("div", { children: [
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              tabIndex: rt ? -1 : 0,
              onClick: () => c({ ...s, hiddenBalance: !s.hiddenBalance }),
              "aria-label": s.hiddenBalance ? "Show balance" : "Hide balance",
              children: [
                "Demo balance ",
                s.hiddenBalance ? /* @__PURE__ */ n.jsx(dl, {}) : /* @__PURE__ */ n.jsx(vr, {})
              ]
            }
          ),
          /* @__PURE__ */ n.jsx("strong", { children: s.hiddenBalance ? "••••••" : en(xn) }),
          !s.hiddenBalance && /* @__PURE__ */ n.jsxs(
            "small",
            {
              style: { color: Rr >= 0 ? "#52e2b1" : "#ff798f" },
              title: "Estimated 24h change for current holdings",
              children: [
                Rr >= 0 ? "+" : "",
                en(Rr),
                " (",
                Qr ? (100 * Rr / Qr).toFixed(2) : "0.00",
                "%) · 24h est."
              ]
            }
          )
        ] }),
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            tabIndex: rt ? -1 : 0,
            className: "ed-fund",
            onClick: () => Oe.current?.showModal(),
            children: [
              /* @__PURE__ */ n.jsx(fi, {}),
              " Deposit"
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ n.jsxs("nav", { className: "ed-market-nav", "aria-label": "Market shortcuts", children: [
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-pressed": !F && g === "Watchlist",
            onClick: () => Ve("Watchlist"),
            children: [
              /* @__PURE__ */ n.jsx(Cd, {}),
              " Favorites"
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-pressed": !F && g === "Explore",
            onClick: () => Ve("Explore"),
            children: [
              /* @__PURE__ */ n.jsx(w0, {}),
              " Trending"
            ]
          }
        ),
        /* @__PURE__ */ n.jsx(
          "button",
          {
            "aria-label": "Open search",
            "aria-pressed": !!F,
            onClick: () => {
              El.flushSync(() => Ot(!1)), Ee.current?.scrollTo(0, 0), et.current?.focus({ preventScroll: !0 });
            },
            children: /* @__PURE__ */ n.jsx(ds, {})
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx(
        "dialog",
        {
          className: "ed-account-menu",
          ref: Ke,
          "aria-label": "Account",
          onClick: (d) => {
            d.target === d.currentTarget && Ke.current?.close();
          },
          children: /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
            /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
              vn,
              /* @__PURE__ */ n.jsx("b", { children: Ft ? "Settings" : r }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  "aria-label": "Close account",
                  onClick: () => Ke.current?.close(),
                  children: /* @__PURE__ */ n.jsx(Rt, {})
                }
              )
            ] }),
            Ft ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
              /* @__PURE__ */ n.jsxs(
                "button",
                {
                  onClick: () => c({ ...s, hiddenBalance: !s.hiddenBalance }),
                  children: [
                    s.hiddenBalance ? /* @__PURE__ */ n.jsx(dl, {}) : /* @__PURE__ */ n.jsx(vr, {}),
                    s.hiddenBalance ? "Show balance" : "Hide balance"
                  ]
                }
              ),
              /* @__PURE__ */ n.jsxs(
                "button",
                {
                  onClick: () => {
                    Ke.current?.close(), nn(!0);
                  },
                  children: [
                    /* @__PURE__ */ n.jsx(rc, {}),
                    "Trade presets"
                  ]
                }
              ),
              /* @__PURE__ */ n.jsx("button", { onClick: () => We(!1), children: "Back" })
            ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
              /* @__PURE__ */ n.jsxs("button", { onClick: () => Ve("Profile"), children: [
                /* @__PURE__ */ n.jsx(uc, {}),
                "My Profile"
              ] }),
              /* @__PURE__ */ n.jsxs("button", { onClick: () => Ve("Notifications"), children: [
                /* @__PURE__ */ n.jsx(c1, {}),
                "Notifications",
                " ",
                s.seenActivity < s.history.length ? "•" : ""
              ] }),
              /* @__PURE__ */ n.jsxs("button", { onClick: () => Ve("Portfolio"), children: [
                /* @__PURE__ */ n.jsx(yi, {}),
                "Portfolio"
              ] }),
              /* @__PURE__ */ n.jsxs("button", { onClick: () => We(!0), children: [
                /* @__PURE__ */ n.jsx(Ed, {}),
                "Settings"
              ] }),
              /* @__PURE__ */ n.jsxs("button", { onClick: i, children: [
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
        "data-edge-only": Xt,
        "data-shorts": Zr,
        "data-drawer": Kt,
        "data-overview": Fl,
        "data-feed": Jr,
        "data-explore": g === "Explore" && !F,
        style: {
          "--panel-w": s.panelWidth ? s.panelWidth + "px" : void 0
        },
        children: [
          Ne && /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "ed-nav",
              id: "desk-navigation",
              ref: gt,
              role: "navigation",
              "aria-label": "App sections",
              "data-open": $e,
              children: [
                Object.entries(xd).filter(
                  ([d]) => !Ne || !vd.some((j) => j === d)
                ).map(([d, j]) => /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    title: d,
                    "aria-label": d,
                    "aria-pressed": g === d,
                    onClick: () => Ve(d),
                    children: [
                      /* @__PURE__ */ n.jsx(j, {}),
                      /* @__PURE__ */ n.jsx("span", { children: d })
                    ]
                  },
                  d
                )),
                /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    className: "ed-mobile",
                    "aria-label": "Social",
                    "aria-pressed": g === "Social",
                    onClick: () => Ve("Social"),
                    children: [
                      /* @__PURE__ */ n.jsx(ko, {}),
                      /* @__PURE__ */ n.jsx("span", { children: "Social" })
                    ]
                  }
                ),
                /* @__PURE__ */ n.jsxs("button", { title: "Sign out", "aria-label": "Sign out", onClick: i, children: [
                  /* @__PURE__ */ n.jsx(m1, {}),
                  /* @__PURE__ */ n.jsx("span", { children: "Sign out" })
                ] })
              ]
            }
          ),
          Kt && !Xt && /* @__PURE__ */ n.jsx("button", { className: "ed-panel-shade", "aria-label": "Close panel", onClick: () => Mo(!1) }),
          /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "ed-side",
              ref: zn,
              "data-moving": _t !== null,
              "data-drag-side": _t?.index === -1,
              "data-snapped": _t?.index === -1 && _t.right !== s.right,
              style: _t?.index === -1 ? { transform: "translateX(" + _t.dx + "px)" } : void 0,
              onPointerMove: (d) => {
                if (Xt) return;
                const j = d.currentTarget, D = j.getBoundingClientRect(), le = D.bottom - d.clientY < 54 && Math.abs(d.clientX - D.left - D.width / 2) < 94;
                le !== j.hasAttribute("data-near-add") && j.toggleAttribute("data-near-add", le);
              },
              onPointerLeave: (d) => d.currentTarget.removeAttribute("data-near-add"),
              children: [
                /* @__PURE__ */ n.jsxs("div", { className: "ed-workspace", ref: Zs, hidden: Xt, children: [
                  _t && _t.index >= 0 && /* @__PURE__ */ n.jsx(
                    "div",
                    {
                      className: "ed-drop-preview",
                      style: { top: _t.destination, height: _t.height }
                    }
                  ),
                  s.panels.map((d, j) => /* @__PURE__ */ n.jsxs("div", { className: "ed-block", children: [
                    Ci(d, j),
                    j < s.panels.length - 1 && /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        className: "ed-divider",
                        "aria-label": "Resize below " + d,
                        title: "Drag to resize · Double-click to reset",
                        onDoubleClick: () => c({ ...s, splits: [] }),
                        onPointerDown: (D) => {
                          Lo.current = {
                            start: D.clientY,
                            sizes: gs()
                          }, D.currentTarget.setPointerCapture(D.pointerId), p(!0);
                        },
                        onPointerMove: (D) => {
                          D.currentTarget.hasPointerCapture(D.pointerId) && Pl(
                            j,
                            D.clientY - Lo.current.start,
                            Lo.current.sizes
                          );
                        },
                        onLostPointerCapture: () => p(!1),
                        onKeyDown: (D) => {
                          ["ArrowUp", "ArrowDown"].includes(D.key) && (D.preventDefault(), Pl(
                            j,
                            D.key === "ArrowUp" ? -12 : 12,
                            gs()
                          ));
                        }
                      }
                    )
                  ] }, d))
                ] }),
                Xt ? /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    className: "ed-open-panel",
                    onClick: () => s.panels.length ? Mo(!0) : Gr(["Posts"]),
                    children: [
                      Zr && (s.right ? /* @__PURE__ */ n.jsx(u1, {}) : /* @__PURE__ */ n.jsx(d1, {})),
                      /* @__PURE__ */ n.jsx("span", { children: "Open panel" })
                    ]
                  }
                ) : s.panels.length < yp && /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: "ed-add",
                    "data-open": Yr,
                    onMouseLeave: () => cr(!1),
                    onKeyDown: (d) => {
                      d.key === "Escape" && cr(!1);
                    },
                    onBlur: (d) => {
                      d.currentTarget.contains(d.relatedTarget) || cr(!1);
                    },
                    children: [
                      Yr ? V4.filter((d) => !s.panels.includes(d)).map((d) => {
                        const j = cc[d];
                        return /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            title: d,
                            "aria-label": "Add " + d,
                            onClick: () => Gr([...s.panels, d]),
                            children: /* @__PURE__ */ n.jsx(j, {})
                          },
                          d
                        );
                      }) : null,
                      /* @__PURE__ */ n.jsx(
                        "button",
                        {
                          "aria-expanded": Yr,
                          "aria-label": Yr ? "Close block picker" : "Add block",
                          onClick: () => cr(!Yr),
                          children: Yr ? /* @__PURE__ */ n.jsx(Rt, {}) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                            /* @__PURE__ */ n.jsx(fi, {}),
                            "Add block"
                          ] })
                        }
                      )
                    ]
                  }
                ),
                !Xt && !Kt && jc
              ]
            }
          ),
          Ec,
          /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "ed-center ed-stack",
              "data-feed": Jr,
              tabIndex: -1,
              ref: Ee,
              onScroll: (d) => {
                if (!Ne) return;
                const j = d.currentTarget;
                j.scrollTop < 12 ? Ot(!1) : j.scrollTop > 90 && j.scrollHeight - j.clientHeight > 200 && document.activeElement !== et.current && Ot(!0);
              },
              children: [
                (z || g === "Shorts" && !F) && T && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  /* @__PURE__ */ n.jsx("input", { hidden: !0, ref: X, type: "file", accept: "video/*", multiple: !0, onChange: (d) => {
                    d.target.files && se(d.target.files), d.target.value = "";
                  } }),
                  /* @__PURE__ */ n.jsx(
                    Bg,
                    {
                      sidebarOpen: Zr && !Kt && !Xt,
                      docked: z,
                      dock: () => {
                        Y(!0), Ve(Z.current);
                      },
                      restore: () => Ve("Shorts"),
                      closeDock: () => Y(!1),
                      language: s.shortsLanguage,
                      changeLanguage: (d) => c((j) => ({ ...j, shortsLanguage: d })),
                      openFiles: () => X.current?.click(),
                      recipients: C.map((d) => {
                        const j = fl.find((D) => D.author === d)?.portrait;
                        return { name: d, handle: Xa({ author: d }), avatar: j ? /* @__PURE__ */ n.jsx("img", { className: "ed-avatar", src: j, alt: "" }) : /* @__PURE__ */ n.jsx(un, { name: d }) };
                      }),
                      sendShort: (d, j, D) => {
                        O(d[0]), c((le) => ({
                          ...J(le, ...d),
                          messages: [...le.messages, ...d.map((we) => ({ recipient: we, shortId: N, text: j, media: D }))],
                          shortShares: { ...le.shortShares, [N]: (le.shortShares[N] ?? 0) + d.length }
                        })), ge(s.shortsLanguage === "ru" ? "Добавлено в локальные демочаты" : "Added to local demo chats");
                      },
                      shareToFeed: () => {
                        ee(T), Y(!1), x("For You"), ie(-1), Ve("Feed"), requestAnimationFrame(() => Ee.current?.querySelector("textarea")?.focus());
                      },
                      myAvatar: /* @__PURE__ */ n.jsx(un, { name: r }),
                      items: de,
                      index: I,
                      select: R,
                      tell: ge,
                      avatar: B && /* @__PURE__ */ n.jsx(un, { name: B }),
                      following: !!B && s.following.includes(B),
                      follow: () => B && c((d) => ({ ...J(d, B), following: Tn(d.following, B) })),
                      liked: s.likes.includes(N),
                      like: () => c((d) => ({ ...J(d, T.file ? void 0 : B), likes: Tn(d.likes, N) })),
                      saved: s.saved.includes(N),
                      save: () => c((d) => ({ ...J(d, T.file ? void 0 : B), saved: Tn(d.saved, N) })),
                      replies: Hr(N).map((d) => ({
                        ...d,
                        id: tn(d),
                        liked: s.likes.includes(tn(d))
                      })),
                      likeComment: (d) => c((j) => ({ ...j, likes: Tn(j.likes, d) })),
                      reply: (d, j) => {
                        const D = Date.now(), le = {
                          id: crypto.randomUUID(),
                          text: d,
                          author: r,
                          thread: N,
                          parent: j ?? N,
                          publishAt: D,
                          time: "Demo",
                          coin: -1,
                          likes: 0
                        };
                        c((we) => ({ ...J(we, Hr(N).find((Te) => tn(Te) === j)?.author ?? B), mine: [le, ...we.mine] })), pn(D);
                      },
                      reposted: s.reposts.includes(N),
                      repost: () => {
                        c((d) => ({ ...J(d, T.file ? void 0 : B), reposts: Tn(d.reposts, N) })), ge(s.reposts.includes(N) ? "Repost removed" : "Reposted to your profile");
                      },
                      shares: s.shortShares[N] ?? 0,
                      shared: () => c((d) => ({ ...d, shortShares: { ...d.shortShares, [N]: (d.shortShares[N] ?? 0) + 1 } }))
                    }
                  )
                ] }),
                !F && (g === "Shorts" && T || g === "Explore") ? null : Jr ? Ne && G >= 0 ? /* @__PURE__ */ n.jsx("div", { className: "ed-row", children: fr }) : null : /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                  /* @__PURE__ */ n.jsx("h2", { children: F ? "Search" : Ne && g === "Watchlist" ? "Favorites" : g }),
                  Ne && (g === "Explore" || g === "Trade" || G >= 0) && fr
                ] }),
                F ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  Ho.length > 0 && /* @__PURE__ */ n.jsx("section", { className: "ed-box", children: Vr(Ho) }),
                  Oi.length > 0 && /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-directory", children: [
                    /* @__PURE__ */ n.jsx("b", { children: "Communities" }),
                    Oi
                  ] }),
                  !Ho.length && !Oi.length && !Fi.length && /* @__PURE__ */ n.jsx("p", { children: "No results found." }),
                  Fi.map(Xs)
                ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  g === "Feed" && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                    !Ne && ql,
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
                              "aria-pressed": !So,
                              onClick: () => qr(!1),
                              children: "Posts"
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              "aria-pressed": So,
                              onClick: () => qr(!0),
                              children: "Discover"
                            }
                          )
                        ]
                      }
                    ),
                    Ws ? /* @__PURE__ */ n.jsxs("section", { className: "ed-directory ed-stack", children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "ed-directory-search", children: [
                        " ",
                        /* @__PURE__ */ n.jsxs("label", { className: "ed-input", children: [
                          /* @__PURE__ */ n.jsx(ds, {}),
                          /* @__PURE__ */ n.jsx(
                            "input",
                            {
                              className: "ed-grow",
                              type: "search",
                              value: ki,
                              "aria-label": "Search communities",
                              placeholder: "Search by community, topic, token or member",
                              onChange: (d) => _l(d.target.value)
                            }
                          )
                        ] }),
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            "aria-label": "Community filters",
                            "aria-expanded": ps,
                            onClick: () => $n(!ps),
                            children: [
                              /* @__PURE__ */ n.jsx(rc, {}),
                              Al || null
                            ]
                          }
                        )
                      ] }),
                      ps && /* @__PURE__ */ n.jsxs("div", { className: "ed-entry-fields ed-limits", children: [
                        Object.keys(
                          xp
                        ).map((d) => /* @__PURE__ */ n.jsxs("label", { children: [
                          xp[d],
                          /* @__PURE__ */ n.jsx(
                            "input",
                            {
                              type: "number",
                              placeholder: "Any",
                              min: d === "pnl" ? void 0 : 0,
                              max: d === "win" ? 100 : void 0,
                              value: ms[d] ?? "",
                              onChange: (j) => wn({
                                ...ms,
                                [d]: j.target.value
                              })
                            }
                          )
                        ] }, d)),
                        /* @__PURE__ */ n.jsx("button", { onClick: () => wn({}), children: "Reset filters" })
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "ed-row ed-directory-heading", children: [
                        /* @__PURE__ */ n.jsx("h3", { children: ki.trim() || Al > 0 ? "Search results" : "Suggested communities" }),
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            "aria-label": "Create community",
                            onClick: () => {
                              ir(""), ut.current?.showModal();
                            },
                            children: [
                              /* @__PURE__ */ n.jsx(fi, {}),
                              "Create"
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ n.jsx("small", { children: "Demo stats · Ranked by PnL" }),
                      Ii.length ? Ii : /* @__PURE__ */ n.jsx("p", { children: "No matching communities." })
                    ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                      y === "Communities" && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                        Fo(!1),
                        wt >= 0 && /* @__PURE__ */ n.jsxs("div", { className: "ed-row ed-group-select", children: [
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              "aria-label": "Back to community posts",
                              onClick: () => bi(-1),
                              children: /* @__PURE__ */ n.jsx(Rt, {})
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            Or,
                            {
                              index: wt,
                              name: pt[wt]
                            }
                          ),
                          /* @__PURE__ */ n.jsx("b", { className: "ed-grow", children: pt[wt] }),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              "aria-pressed": s.joined.includes(
                                wt
                              ),
                              onClick: () => c({
                                ...s,
                                joined: Tn(s.joined, wt)
                              }),
                              children: s.joined.includes(wt) ? "Joined" : "Join"
                            }
                          )
                        ] })
                      ] }),
                      y !== "Communities" && lr.length > 1 && /* @__PURE__ */ n.jsxs("label", { className: "ed-byline", children: [
                        "Post as",
                        /* @__PURE__ */ n.jsx(
                          "select",
                          {
                            "aria-label": "Post as",
                            value: ar.id,
                            onChange: (d) => $r(d.target.value),
                            children: lr.map((d) => /* @__PURE__ */ n.jsxs("option", { value: d.id, children: [
                              d.name,
                              d.group !== void 0 ? " · Community" : ""
                            ] }, d.id))
                          }
                        )
                      ] }),
                      (y !== "Communities" || wt >= 0 && s.joined.includes(wt)) && /* @__PURE__ */ n.jsx(
                        C1,
                        {
                          tokens: Xe,
                          draft: m,
                          attachment: q && Ln(q.id, !0),
                          avatar: ar.group !== void 0 ? /* @__PURE__ */ n.jsx(
                            Or,
                            {
                              index: ar.group,
                              name: ar.name
                            }
                          ) : ar.id === "personal" ? vn : /* @__PURE__ */ n.jsx(un, { name: ar.name }),
                          publish: (d) => {
                            const j = Date.now();
                            c((D) => ({
                              ...D,
                              shortShares: q ? {
                                ...D.shortShares,
                                [q.id]: (D.shortShares[q.id] ?? 0) + 1
                              } : D.shortShares,
                              mine: [
                                {
                                  ...d,
                                  shortId: q?.id,
                                  community: y === "Communities" ? wt : ar.group,
                                  author: ar.name,
                                  official: ar.group !== void 0,
                                  coin: -1,
                                  time: "Demo",
                                  likes: 0
                                },
                                ...D.mine
                              ]
                            })), ee(void 0), $r("personal"), pn(j), (d.publishAt ?? 0) > j ? ge("Scheduled on this device") : (y !== "Communities" && x("For You"), ie(-1));
                          }
                        }
                      ),
                      sr.map((d) => /* @__PURE__ */ n.jsxs("div", { className: "ed-row ed-box", children: [
                        /* @__PURE__ */ n.jsxs("small", { children: [
                          "Scheduled ·",
                          " ",
                          new Date(d.publishAt).toLocaleString("en-US"),
                          " ·",
                          " ",
                          d.text.slice(0, 40) || "Attachment"
                        ] }),
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            onClick: () => c({
                              ...s,
                              mine: s.mine.filter((j) => j !== d)
                            }),
                            children: "Cancel"
                          }
                        )
                      ] }, d.id)),
                      y === "Communities" ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                        /* @__PURE__ */ n.jsx("div", { className: "ed-community-filter", children: /* @__PURE__ */ n.jsx("h3", { children: "Community posts" }) }),
                        Er.map(Xs),
                        !Er.length && /* @__PURE__ */ n.jsx("p", { children: "No community posts yet." }),
                        Uo
                      ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                        Er.slice(0, 1).map(Xs),
                        Uo,
                        Er.slice(1).map(Xs),
                        !Er.length && /* @__PURE__ */ n.jsx("p", { children: y === "Following" ? "No posts from accounts you follow on this network yet." : "No posts on this network yet." })
                      ] })
                    ] })
                  ] }),
                  g === "Social" && Ci(k),
                  g === "Explore" && /* @__PURE__ */ n.jsx(
                    U4,
                    {
                      markets: Xe,
                      indices: ke,
                      star: st,
                      trade: kr,
                      hidden: s.hiddenMarkets,
                      hide: (d) => c((j) => ({ ...j, hiddenMarkets: Tn(j.hiddenMarkets, d) })),
                      amount: Rn,
                      setAmount: Un,
                      buy: (d) => jr(An(d, !1, Number(Rn))),
                      cash: s.hiddenBalance ? "••••" : en(s.cash),
                      fee: en(An(0, !1, 0).fee),
                      preset: s.active,
                      choose: Fn,
                      edit: () => nn(!0),
                      search: (d) => {
                        _(d), et.current?.focus();
                      },
                      tell: ge,
                      network: Ne && fr,
                      following: s.following,
                      avatar: (d) => /* @__PURE__ */ n.jsx(un, { name: d })
                    }
                  ),
                  g === "Trade" && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                    /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                        /* @__PURE__ */ n.jsx(ui, { i: S }),
                        /* @__PURE__ */ n.jsxs("b", { children: [
                          Ut.id,
                          " / USDC"
                        ] }),
                        st(S),
                        /* @__PURE__ */ n.jsx(Ja, { i: S })
                      ] }),
                      /* @__PURE__ */ n.jsx("strong", { children: Za(Ut.price) }),
                      /* @__PURE__ */ n.jsx("div", { className: "ed-switch", children: ["1H", "4H", "1D", "1W"].map((d, j) => /* @__PURE__ */ n.jsx(
                        "button",
                        {
                          "aria-pressed": _e === j,
                          onClick: () => ve(j),
                          children: d
                        },
                        d
                      )) }),
                      /* @__PURE__ */ n.jsx(kd, { index: S, scale: _e + 1 }),
                      /* @__PURE__ */ n.jsx("small", { children: "Illustrative chart · Change over 24h" })
                    ] }),
                    /* @__PURE__ */ n.jsx("div", { className: "ed-small-ticket", children: No }),
                    /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                      /* @__PURE__ */ n.jsx("b", { children: "Markets" }),
                      Vr(oe)
                    ] })
                  ] }),
                  g === "Portfolio" && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                    Ne ? /* @__PURE__ */ n.jsxs("small", { children: [
                      "Available USDC ·",
                      " ",
                      s.hiddenBalance ? "••••" : en(s.cash)
                    ] }) : Di,
                    /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                      /* @__PURE__ */ n.jsx("b", { children: "Positions" }),
                      Vr(ys, !0),
                      /* @__PURE__ */ n.jsx("b", { children: "Activity" }),
                      s.history.length ? s.history.map((d, j) => /* @__PURE__ */ n.jsx("span", { children: d }, j)) : "No demo orders yet."
                    ] })
                  ] }),
                  g === "Watchlist" && /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                    Ro(),
                    /* @__PURE__ */ n.jsxs("button", { onClick: () => Ve("Explore"), children: [
                      "Explore markets ",
                      /* @__PURE__ */ n.jsx(Ku, {})
                    ] })
                  ] }),
                  g === "Shorts" && !T && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                    /* @__PURE__ */ n.jsx("p", { children: "Open videos from your device or browse the lessons below." }),
                    /* @__PURE__ */ n.jsxs(
                      "div",
                      {
                        className: "ed-short",
                        style: {
                          animationPlayState: me ? "running" : "paused"
                        },
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "img",
                            {
                              src: [
                                "security-coin-solana.webp",
                                "feature-wallet.webp",
                                "security-safe-matte.webp"
                              ][ue],
                              alt: ""
                            }
                          ),
                          /* @__PURE__ */ n.jsxs("div", { children: [
                            /* @__PURE__ */ n.jsxs("small", { children: [
                              "EUKLEIA · 0",
                              ue + 1
                            ] }),
                            /* @__PURE__ */ n.jsx("h2", { children: cl[ue][0] }),
                            /* @__PURE__ */ n.jsx("p", { children: cl[ue][1] }),
                            /* @__PURE__ */ n.jsx("p", { children: cl[ue][2] })
                          ] }),
                          /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                "aria-label": me ? "Pause" : "Play",
                                onClick: () => Fe(!me),
                                children: me ? /* @__PURE__ */ n.jsx(og, {}) : /* @__PURE__ */ n.jsx(di, {})
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                onClick: () => {
                                  ae((ue + 1) % cl.length), Fe(!0);
                                },
                                children: "Next →"
                              }
                            )
                          ] })
                        ]
                      },
                      ue
                    ),
                    To
                  ] }),
                  g === "Messages" && /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                    /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                      /* @__PURE__ */ n.jsx("select", { "aria-label": "Conversation", value: W, onChange: (d) => O(d.target.value), children: V.map((d) => /* @__PURE__ */ n.jsx("option", { children: d }, d)) }),
                      /* @__PURE__ */ n.jsx("b", { children: "Demo conversation" })
                    ] }),
                    W === "Nova" && /* @__PURE__ */ n.jsx("p", { children: "What’s on your watchlist?" }),
                    s.messages.map((d, j) => {
                      const D = typeof d == "string" ? { recipient: "Nova", text: d } : d;
                      return D.recipient !== W ? null : /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
                        D.shortId && Ln(D.shortId),
                        D.text && /* @__PURE__ */ n.jsx("div", { className: "ed-market", children: D.text }),
                        D.media && /* @__PURE__ */ n.jsx(sd, { media: D.media })
                      ] }, j);
                    }),
                    /* @__PURE__ */ n.jsxs(
                      "form",
                      {
                        className: "ed-row",
                        onSubmit: (d) => {
                          d.preventDefault(), Ae.trim() && (c({ ...J(s, W), messages: [...s.messages, { recipient: W, text: Ae }] }), Ce(""));
                        },
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "input",
                            {
                              className: "ed-grow",
                              value: Ae,
                              placeholder: "Local demo message",
                              onChange: (d) => Ce(d.target.value)
                            }
                          ),
                          /* @__PURE__ */ n.jsx("button", { className: "ed-primary", children: "Send" })
                        ]
                      }
                    )
                  ] }),
                  g === "Notifications" && /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                    /* @__PURE__ */ n.jsx("b", { children: "Recent activity" }),
                    [...s.history, "Welcome to the Eukleia demo."].map(
                      (d, j) => /* @__PURE__ */ n.jsx("span", { children: d }, j)
                    )
                  ] }),
                  g === "Profile" && /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                    /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                        /* @__PURE__ */ n.jsx(un, { name: r }),
                        /* @__PURE__ */ n.jsx("b", { children: r }),
                        Ne && /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            "aria-label": "Account menu",
                            "aria-haspopup": "dialog",
                            onClick: () => {
                              We(!1), Ke.current?.showModal();
                            },
                            children: /* @__PURE__ */ n.jsx(Ed, {})
                          }
                        ),
                        /* @__PURE__ */ n.jsx("button", { onClick: i, children: "Sign out" })
                      ] }),
                      /* @__PURE__ */ n.jsx("small", { children: "Local demo · Saved in this browser" }),
                      /* @__PURE__ */ n.jsxs("button", { onClick: () => Ve("Explore"), children: [
                        s.joined.length,
                        " communities joined"
                      ] })
                    ] }),
                    /* @__PURE__ */ n.jsxs("details", { className: "ed-box ed-posting-profiles", children: [
                      /* @__PURE__ */ n.jsx("summary", { children: "Posting profiles" }),
                      /* @__PURE__ */ n.jsx("p", { children: "Extra names for posting in this browser. All use your demo account." }),
                      [r, ...s.postingProfiles].map((d) => /* @__PURE__ */ n.jsxs("div", { children: [
                        /* @__PURE__ */ n.jsx(un, { name: d }),
                        d
                      ] }, d)),
                      /* @__PURE__ */ n.jsxs(
                        "form",
                        {
                          className: "ed-row",
                          onSubmit: (d) => {
                            d.preventDefault();
                            const j = d.currentTarget.elements.namedItem(
                              "author"
                            ), D = j.value.trim();
                            if (D.length < 2 || [
                              ...pt,
                              r,
                              ...s.postingProfiles,
                              ...Ps.map((le) => le.author)
                            ].some((le) => le.toLowerCase() === D.toLowerCase())) {
                              j.setCustomValidity(
                                "Choose a unique name with at least two characters."
                              ), j.reportValidity();
                              return;
                            }
                            c((le) => ({
                              ...le,
                              postingProfiles: [...le.postingProfiles, D]
                            })), d.currentTarget.reset(), ge("Posting profile added");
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
                                onInput: (d) => d.currentTarget.setCustomValidity("")
                              }
                            ),
                            /* @__PURE__ */ n.jsx("button", { className: "ed-primary", children: "Add profile" })
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ n.jsx(y4, { user: r }, r),
                    /* @__PURE__ */ n.jsx("b", { children: "Your posts, reposts & bookmarks" }),
                    de.map((d, j) => (s.saved.includes(d.id) || s.reposts.includes(d.id)) && To[j]),
                    or.filter(
                      (d) => s.mine.includes(d) || s.saved.includes(d.id ?? d.author + "-" + d.text) || s.reposts.includes(tn(d)) || Hr(d).some(
                        (j) => j.author === r || s.reposts.includes(tn(j)) || s.saved.includes(tn(j))
                      )
                    ).map(Xs)
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ n.jsx("div", { ref: Hl, className: "ed-orders ed-stack", children: g === "Feed" ? Uo : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
            Di,
            No,
            /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
              /* @__PURE__ */ n.jsx("b", { children: "Positions" }),
              Vr(ys)
            ] }),
            /* @__PURE__ */ n.jsxs("section", { className: "ed-box ed-stack", children: [
              /* @__PURE__ */ n.jsx("b", { children: "Trending · 24h" }),
              Vr(ke.slice(0, 3))
            ] })
          ] }) })
        ]
      }
    ),
    Hs && /* @__PURE__ */ n.jsx(
      Vg,
      {
        presets: s.presets,
        index: s.active,
        sell: g !== "Explore" && L,
        close: () => nn(!1),
        save: (d, j) => {
          c({ ...s, presets: d, active: j }), nn(!1), ge("P" + (j + 1) + " saved");
        }
      }
    ),
    Ne ? /* @__PURE__ */ n.jsxs("nav", { className: "ed-dock", "aria-label": "Main sections", children: [
      vd.map((d) => {
        const j = xd[d];
        return /* @__PURE__ */ n.jsxs(
          "button",
          {
            "aria-current": g === d && !F ? "page" : void 0,
            onClick: () => Ve(d),
            children: [
              /* @__PURE__ */ n.jsx(j, {}),
              /* @__PURE__ */ n.jsx("span", { children: d })
            ]
          },
          d
        );
      }),
      /* @__PURE__ */ n.jsxs(
        "button",
        {
          ref: Je,
          "aria-expanded": $e,
          "aria-controls": "desk-navigation",
          "aria-current": !F && !vd.some((d) => d === g) ? "page" : void 0,
          onClick: (d) => {
            Qe(!$e), !$e && d.detail === 0 && requestAnimationFrame(
              () => gt.current?.querySelector("button")?.focus()
            );
          },
          children: [
            $e ? /* @__PURE__ */ n.jsx(Rt, {}) : /* @__PURE__ */ n.jsx(ul, {}),
            /* @__PURE__ */ n.jsx("span", { children: "More" })
          ]
        }
      )
    ] }) : /* @__PURE__ */ n.jsx(w4, { active: s.active, openPresets: () => nn(!0) }),
    /* @__PURE__ */ n.jsx(
      "dialog",
      {
        className: "ed-reply-modal",
        "aria-label": "Reply to post",
        ref: zt,
        onCancel: (d) => {
          d.preventDefault(), Xr(), zt.current?.close();
        },
        onClose: () => Do(null),
        onClick: (d) => {
          d.target === d.currentTarget && (Xr(), zt.current?.close());
        },
        children: kt && /* @__PURE__ */ n.jsxs("div", { className: "ed-stack ed-reply-body", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
            /* @__PURE__ */ n.jsx(
              "button",
              {
                "aria-label": "Close reply",
                onClick: () => {
                  Xr(), zt.current?.close();
                },
                children: /* @__PURE__ */ n.jsx(Rt, {})
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                onClick: () => {
                  Xr(), Ol(!Kr);
                },
                children: Kr ? "Back" : "Drafts"
              }
            )
          ] }),
          Kr ? /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
            !Object.keys(Ks).length && /* @__PURE__ */ n.jsx("small", { children: "No reply drafts yet." }),
            Object.values(Ks).map((d) => /* @__PURE__ */ n.jsxs(
              "button",
              {
                onClick: () => Ni(d.target),
                children: [
                  "@",
                  d.target.author,
                  " · ",
                  d.text.slice(0, 65) || "Reply draft"
                ]
              },
              tn(d.target)
            ))
          ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
            /* @__PURE__ */ n.jsxs("div", { className: "ed-reply-source", children: [
              /* @__PURE__ */ n.jsx(un, { name: kt.author }),
              /* @__PURE__ */ n.jsxs("div", { className: "ed-post-head", children: [
                /* @__PURE__ */ n.jsx("b", { children: kt.author }),
                /* @__PURE__ */ n.jsxs("small", { children: [
                  "@",
                  Xa(kt),
                  " · ",
                  kt.time
                ] })
              ] }),
              /* @__PURE__ */ n.jsx("div", { className: "ed-copy", children: kt.text }),
              kt.media && /* @__PURE__ */ n.jsx(sd, { media: kt.media }),
              /* @__PURE__ */ n.jsxs("small", { children: [
                "Replying to ",
                /* @__PURE__ */ n.jsxs("b", { children: [
                  "@",
                  Xa(kt)
                ] })
              ] })
            ] }),
            /* @__PURE__ */ n.jsx(
              C1,
              {
                replying: !0,
                tokens: Xe,
                avatar: /* @__PURE__ */ n.jsx(un, { name: r }),
                draft: Bn,
                publish: (d) => {
                  const j = tn(kt), D = Date.now();
                  c((le) => ({
                    ...J(le, kt.author),
                    mine: [
                      {
                        ...d,
                        parent: j,
                        thread: kt.thread ?? j,
                        replyingTo: kt.thread ? kt.author : void 0,
                        author: r,
                        time: "Demo",
                        likes: 0,
                        coin: -1
                      },
                      ...le.mine
                    ]
                  })), pn(D), vs((le) => {
                    const we = { ...le };
                    return delete we[j], we;
                  }), zt.current?.close(), ge(
                    (d.publishAt ?? 0) > D ? "Reply scheduled" : "Reply posted"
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
        ref: ut,
        "aria-label": "Create community",
        className: "ed-create-community",
        children: /* @__PURE__ */ n.jsxs(
          "form",
          {
            className: "ed-stack",
            onSubmit: (d) => {
              d.preventDefault();
              const j = new FormData(d.currentTarget), D = (ze) => String(j.get(ze) ?? "").trim(), le = D("name"), we = D("topic"), Te = D("lookingFor");
              if (!le || !we || !Te) {
                ir("Complete all three fields.");
                return;
              }
              if (pt.some((ze) => ze.toLowerCase() === le.toLowerCase())) {
                ir("This name is taken.");
                return;
              }
              const Ue = pt.length;
              c((ze) => ({
                ...ze,
                createdGroups: [
                  ...ze.createdGroups,
                  {
                    name: le,
                    topic: we,
                    lookingFor: Te,
                    followers: 0,
                    minimums: Object.fromEntries(
                      wd.filter(([Ze]) => D(Ze) !== "").map(([Ze]) => [Ze, Number(D(Ze))])
                    )
                  }
                ],
                joined: [...ze.joined, Ue]
              })), d.currentTarget.reset(), ut.current?.close(), _l(le), ge("Community created on this device");
            },
            children: [
              /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
                /* @__PURE__ */ n.jsx("b", { children: "Create community" }),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "Close",
                    onClick: () => ut.current?.close(),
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
                wd.map(([d, j]) => /* @__PURE__ */ n.jsxs("label", { children: [
                  j,
                  /* @__PURE__ */ n.jsx(
                    "input",
                    {
                      type: "number",
                      name: d,
                      min: "0",
                      max: d === "win" ? 100 : 999999999,
                      step: d === "win" || d === "pnl" ? 0.01 : 1,
                      placeholder: "No minimum"
                    }
                  )
                ] }, d))
              ] }),
              /* @__PURE__ */ n.jsx("small", { children: "Name, topic and description are required. Saved in this browser only." }),
              Sr && /* @__PURE__ */ n.jsx("small", { role: "alert", children: Sr }),
              /* @__PURE__ */ n.jsx("button", { className: "ed-primary", type: "submit", children: "Create community" })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ n.jsx("dialog", { ref: Oe, children: /* @__PURE__ */ n.jsxs("div", { className: "ed-stack", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "ed-row", children: [
        /* @__PURE__ */ n.jsx("h2", { children: "Demo deposit" }),
        /* @__PURE__ */ n.jsx("button", { "aria-label": "Close", onClick: () => Oe.current?.close(), children: /* @__PURE__ */ n.jsx(Rt, {}) })
      ] }),
      /* @__PURE__ */ n.jsx("p", { children: "Practice with simulated USDC. No real funds are transferred." }),
      /* @__PURE__ */ n.jsx(
        "button",
        {
          className: "ed-primary",
          onClick: () => {
            c({
              ...s,
              cash: s.cash + 1e3,
              history: ["Added 1,000 demo USDC", ...s.history]
            }), Oe.current?.close(), ge("1,000 demo USDC added");
          },
          children: "Add 1,000 demo USDC"
        }
      )
    ] }) }),
    Ie && /* @__PURE__ */ n.jsx("div", { role: "status", className: "ed-toast", children: Ie })
  ] });
}
const jd = "eukleia.demo.profile";
function ew() {
  const [r, i] = A.useState(() => {
    try {
      return localStorage.getItem(jd) ?? "";
    } catch {
      return "";
    }
  }), [a, s] = A.useState(!1), c = (S) => {
    w?.close(), i(S), s(!0), g("");
  }, [f, p] = A.useState(!1), [m, y] = A.useState(""), [x, g] = A.useState(""), w = document.querySelector("#registration");
  A.useEffect(() => {
    document.querySelectorAll("[data-profile]").forEach((S) => {
      S.textContent = r ? "My profile" : "Login";
    });
  }, [r]);
  const k = (S) => {
    S.preventDefault();
    const E = m.trim();
    if (E.length < 2) {
      g("Enter at least two characters.");
      return;
    }
    try {
      localStorage.setItem(jd, E);
    } catch {
      g("Browser storage is unavailable. This profile will last until you reload.");
    }
    c(E), p(!1);
  }, b = () => {
    try {
      localStorage.removeItem(jd);
    } catch {
    }
    s(!1), i(""), y(""), g("");
  };
  return a ? El.createPortal(/* @__PURE__ */ n.jsx(J4, { user: r, exit: b }), document.body) : /* @__PURE__ */ n.jsxs("div", { className: "login-card", children: [
    /* @__PURE__ */ n.jsx("button", { type: "button", className: "login-close", "aria-label": "Close", onClick: () => w?.close(), children: /* @__PURE__ */ n.jsx(Rt, { size: 20 }) }),
    r ? /* @__PURE__ */ n.jsxs("div", { className: "login-panel", children: [
      /* @__PURE__ */ n.jsx("h2", { children: r }),
      /* @__PURE__ */ n.jsx("p", { children: "Your Eukleia demo profile is saved in this browser." }),
      /* @__PURE__ */ n.jsx("button", { className: "login-action", onClick: () => c(r), children: "Open demo" }),
      /* @__PURE__ */ n.jsx("button", { type: "button", className: "login-action", onClick: b, children: "Sign out" })
    ] }) : f ? /* @__PURE__ */ n.jsxs("div", { className: "login-panel", children: [
      /* @__PURE__ */ n.jsx("h2", { children: "Create a profile" }),
      /* @__PURE__ */ n.jsx("p", { children: "Try Eukleia with a local demo profile." }),
      /* @__PURE__ */ n.jsxs("form", { onSubmit: k, children: [
        /* @__PURE__ */ n.jsx("label", { htmlFor: "demo-name", children: "Trader name" }),
        /* @__PURE__ */ n.jsx("input", { id: "demo-name", autoComplete: "nickname", minLength: 2, maxLength: 32, required: !0, value: m, onChange: (S) => y(S.target.value), placeholder: "e.g. Alex" }),
        /* @__PURE__ */ n.jsxs("button", { type: "submit", className: "login-action", children: [
          "Create demo profile ",
          /* @__PURE__ */ n.jsx(Gu, { size: 18 })
        ] })
      ] }),
      x && /* @__PURE__ */ n.jsx("p", { role: "status", children: x }),
      /* @__PURE__ */ n.jsx("button", { type: "button", className: "login-link", onClick: () => {
        p(!1), g("");
      }, children: "Back to login" })
    ] }) : /* @__PURE__ */ n.jsxs("div", { className: "login-panel", children: [
      /* @__PURE__ */ n.jsx("h2", { children: "Welcome Back" }),
      /* @__PURE__ */ n.jsx("p", { children: "Sign in to continue" }),
      /* @__PURE__ */ n.jsxs("button", { className: "login-action", onClick: () => c("Alex"), children: [
        "Try demo ",
        /* @__PURE__ */ n.jsx(Gu, { size: 18 })
      ] }),
      /* @__PURE__ */ n.jsx("p", { style: { textAlign: "center", fontSize: 12, margin: "8px 0 24px" }, children: "Simulated trading · No password needed" }),
      /* @__PURE__ */ n.jsxs("form", { onSubmit: (S) => {
        S.preventDefault(), g("Account sign in is coming soon. You can create a demo profile below.");
      }, children: [
        /* @__PURE__ */ n.jsxs("div", { className: "login-field", children: [
          /* @__PURE__ */ n.jsx("input", { id: "login-email", type: "email", autoComplete: "email", required: !0, placeholder: " " }),
          /* @__PURE__ */ n.jsxs("label", { htmlFor: "login-email", children: [
            /* @__PURE__ */ n.jsx(fg, { size: 16, "aria-hidden": "true" }),
            "Email Address"
          ] })
        ] }),
        /* @__PURE__ */ n.jsxs("div", { className: "login-field", children: [
          /* @__PURE__ */ n.jsx("input", { id: "login-password", type: "password", autoComplete: "current-password", required: !0, placeholder: " " }),
          /* @__PURE__ */ n.jsxs("label", { htmlFor: "login-password", children: [
            /* @__PURE__ */ n.jsx(Dd, { size: 16, "aria-hidden": "true" }),
            "Password"
          ] })
        ] }),
        /* @__PURE__ */ n.jsx("button", { type: "button", className: "login-link login-forgot", onClick: () => g("Password recovery is coming soon."), children: "Forgot Password?" }),
        /* @__PURE__ */ n.jsxs("button", { type: "submit", className: "login-action", children: [
          "Sign In ",
          /* @__PURE__ */ n.jsx(Gu, { size: 20, "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ n.jsx("div", { className: "login-divider", children: /* @__PURE__ */ n.jsx("span", { children: "OR CONTINUE WITH" }) }),
        /* @__PURE__ */ n.jsxs("div", { className: "login-providers", children: [
          /* @__PURE__ */ n.jsxs("button", { type: "button", className: "login-provider", onClick: () => g("Google sign in is coming soon."), children: [
            /* @__PURE__ */ n.jsxs("svg", { width: "20", height: "20", viewBox: "0 0 48 48", "aria-hidden": "true", children: [
              /* @__PURE__ */ n.jsx("path", { fill: "#FFC107", d: "M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039L38.802 8.841C34.553 4.806 29.613 2.5 24 2.5 11.983 2.5 2.5 11.983 2.5 24S11.983 45.5 24 45.5 45.5 36.017 45.5 24c0-1.538-.135-3.022-.389-4.417z" }),
              /* @__PURE__ */ n.jsx("path", { fill: "#FF3D00", d: "M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12.5 24 12.5c3.059 0 5.842 1.154 7.961 3.039L38.802 8.841C34.553 4.806 29.613 2.5 24 2.5c-8.339 0-15.583 4.756-19.316 11.691z" }),
              /* @__PURE__ */ n.jsx("path", { fill: "#4CAF50", d: "M24 45.5c5.613 0 10.553-2.341 14.802-6.341l-5.839-4.841C30.842 35.846 27.059 36 24 36c-5.039 0-9.345-3.022-11.124-7.441l-6.571 5.121C9.642 40.864 16.318 45.5 24 45.5z" }),
              /* @__PURE__ */ n.jsx("path", { fill: "#1976D2", d: "M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l5.839 4.841C41.938 34.654 45.5 29.613 45.5 24c0-1.538-.135-3.022-.389-4.417z" })
            ] }),
            "Sign in with Google"
          ] }),
          /* @__PURE__ */ n.jsxs("button", { type: "button", className: "login-provider", onClick: () => g("Apple sign in is coming soon."), children: [
            /* @__PURE__ */ n.jsx("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ n.jsx("path", { d: "M17.05 12.54c-.03-2.57 2.1-3.82 2.2-3.88-1.2-1.75-3.07-1.99-3.72-2.01-1.57-.16-3.09.94-3.89.94-.81 0-2.04-.92-3.37-.89-1.71.03-3.31 1.02-4.19 2.55-1.81 3.14-.46 7.76 1.27 10.3.87 1.24 1.88 2.62 3.21 2.57 1.3-.05 1.78-.83 3.35-.83 1.55 0 1.99.83 3.35.8 1.4-.02 2.28-1.24 3.11-2.49.99-1.44 1.39-2.85 1.41-2.92-.03-.01-2.7-1.03-2.73-4.14zM14.51 4.99c.69-.86 1.17-2.03 1.04-3.21-1.01.05-2.28.7-3.01 1.54-.65.74-1.22 1.95-1.07 3.09 1.14.08 2.32-.57 3.04-1.42z" }) }),
            "Sign in with Apple"
          ] })
        ] })
      ] }),
      x && /* @__PURE__ */ n.jsx("p", { className: "login-message", role: "status", children: x }),
      /* @__PURE__ */ n.jsxs("p", { className: "login-bottom", children: [
        "Don't have an account? ",
        /* @__PURE__ */ n.jsx("button", { type: "button", className: "login-link", onClick: () => {
          p(!0), g("");
        }, children: "Sign Up" })
      ] })
    ] })
  ] });
}
const Bd = window.matchMedia("(max-width: 760px)");
function tw(r) {
  return Bd.addEventListener("change", r), () => Bd.removeEventListener("change", r);
}
function nw() {
  const r = A.useSyncExternalStore(tw, () => Bd.matches), i = r ? 10 : 22, a = r ? 4 : 6, s = 0.87, c = `calc((100% - ${(i - 1) * a}px) * ${s / i})`;
  return /* @__PURE__ */ n.jsx(
    xm,
    {
      rows: 12,
      cols: Math.ceil(i / s),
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
ec && (Cl.createRoot(ec).render(/* @__PURE__ */ n.jsx(nw, {})), "IntersectionObserver" in window && new IntersectionObserver(([i]) => {
  ec.classList.toggle("grid-offscreen", !i.isIntersecting);
}).observe(ec));
const bp = document.querySelector("#login-root");
bp && Cl.createRoot(bp).render(/* @__PURE__ */ n.jsx(ew, {}));
const Sp = document.querySelector("#features-root");
Sp && El.flushSync(() => Cl.createRoot(Sp).render(/* @__PURE__ */ n.jsx(Ig, {})));
const Ep = document.querySelector("#networks-root");
Ep && El.flushSync(() => Cl.createRoot(Ep).render(/* @__PURE__ */ n.jsx($g, {})));
const Cp = document.querySelector("#feed-preview");
Cp && Cl.createRoot(Cp).render(/* @__PURE__ */ n.jsx(yg, {}));
