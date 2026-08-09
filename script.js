(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const i of document.querySelectorAll('link[rel="modulepreload"]'))
        r(i);
    new MutationObserver(i => {
        for (const o of i)
            if (o.type === "childList")
                for (const s of o.addedNodes)
                    s.tagName === "LINK" && s.rel === "modulepreload" && r(s)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function n(i) {
        const o = {};
        return i.integrity && (o.integrity = i.integrity),
        i.referrerPolicy && (o.referrerPolicy = i.referrerPolicy),
        i.crossOrigin === "use-credentials" ? o.credentials = "include" : i.crossOrigin === "anonymous" ? o.credentials = "omit" : o.credentials = "same-origin",
        o
    }
    function r(i) {
        if (i.ep)
            return;
        i.ep = !0;
        const o = n(i);
        fetch(i.href, o)
    }
}
)();
var zl = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Ld(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var Dd = {
    exports: {}
}
  , is = {}
  , jd = {
    exports: {}
}
  , Q = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ti = Symbol.for("react.element")
  , Iv = Symbol.for("react.portal")
  , Nv = Symbol.for("react.fragment")
  , zv = Symbol.for("react.strict_mode")
  , Fv = Symbol.for("react.profiler")
  , bv = Symbol.for("react.provider")
  , Bv = Symbol.for("react.context")
  , Uv = Symbol.for("react.forward_ref")
  , Wv = Symbol.for("react.suspense")
  , $v = Symbol.for("react.memo")
  , Hv = Symbol.for("react.lazy")
  , ac = Symbol.iterator;
function Kv(e) {
    return e === null || typeof e != "object" ? null : (e = ac && e[ac] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var Vd = {
    isMounted: function() {
        return !1
    },
    enqueueForceUpdate: function() {},
    enqueueReplaceState: function() {},
    enqueueSetState: function() {}
}
  , Id = Object.assign
  , Nd = {};
function Sr(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = Nd,
    this.updater = n || Vd
}
Sr.prototype.isReactComponent = {};
Sr.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
}
;
Sr.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
}
;
function zd() {}
zd.prototype = Sr.prototype;
function Fl(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = Nd,
    this.updater = n || Vd
}
var bl = Fl.prototype = new zd;
bl.constructor = Fl;
Id(bl, Sr.prototype);
bl.isPureReactComponent = !0;
var lc = Array.isArray
  , Fd = Object.prototype.hasOwnProperty
  , Bl = {
    current: null
}
  , bd = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Bd(e, t, n) {
    var r, i = {}, o = null, s = null;
    if (t != null)
        for (r in t.ref !== void 0 && (s = t.ref),
        t.key !== void 0 && (o = "" + t.key),
        t)
            Fd.call(t, r) && !bd.hasOwnProperty(r) && (i[r] = t[r]);
    var a = arguments.length - 2;
    if (a === 1)
        i.children = n;
    else if (1 < a) {
        for (var u = Array(a), l = 0; l < a; l++)
            u[l] = arguments[l + 2];
        i.children = u
    }
    if (e && e.defaultProps)
        for (r in a = e.defaultProps,
        a)
            i[r] === void 0 && (i[r] = a[r]);
    return {
        $$typeof: Ti,
        type: e,
        key: o,
        ref: s,
        props: i,
        _owner: Bl.current
    }
}
function Qv(e, t) {
    return {
        $$typeof: Ti,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}
function Ul(e) {
    return typeof e == "object" && e !== null && e.$$typeof === Ti
}
function Gv(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var uc = /\/+/g;
function Ns(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? Gv("" + e.key) : t.toString(36)
}
function lo(e, t, n, r, i) {
    var o = typeof e;
    (o === "undefined" || o === "boolean") && (e = null);
    var s = !1;
    if (e === null)
        s = !0;
    else
        switch (o) {
        case "string":
        case "number":
            s = !0;
            break;
        case "object":
            switch (e.$$typeof) {
            case Ti:
            case Iv:
                s = !0
            }
        }
    if (s)
        return s = e,
        i = i(s),
        e = r === "" ? "." + Ns(s, 0) : r,
        lc(i) ? (n = "",
        e != null && (n = e.replace(uc, "$&/") + "/"),
        lo(i, t, n, "", function(l) {
            return l
        })) : i != null && (Ul(i) && (i = Qv(i, n + (!i.key || s && s.key === i.key ? "" : ("" + i.key).replace(uc, "$&/") + "/") + e)),
        t.push(i)),
        1;
    if (s = 0,
    r = r === "" ? "." : r + ":",
    lc(e))
        for (var a = 0; a < e.length; a++) {
            o = e[a];
            var u = r + Ns(o, a);
            s += lo(o, t, n, u, i)
        }
    else if (u = Kv(e),
    typeof u == "function")
        for (e = u.call(e),
        a = 0; !(o = e.next()).done; )
            o = o.value,
            u = r + Ns(o, a++),
            s += lo(o, t, n, u, i);
    else if (o === "object")
        throw t = String(e),
        Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return s
}
function zi(e, t, n) {
    if (e == null)
        return e;
    var r = []
      , i = 0;
    return lo(e, r, "", "", function(o) {
        return t.call(n, o, i++)
    }),
    r
}
function Yv(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(),
        t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1,
            e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2,
            e._result = n)
        }),
        e._status === -1 && (e._status = 0,
        e._result = t)
    }
    if (e._status === 1)
        return e._result.default;
    throw e._result
}
var Ie = {
    current: null
}
  , uo = {
    transition: null
}
  , Xv = {
    ReactCurrentDispatcher: Ie,
    ReactCurrentBatchConfig: uo,
    ReactCurrentOwner: Bl
};
Q.Children = {
    map: zi,
    forEach: function(e, t, n) {
        zi(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return zi(e, function() {
            t++
        }),
        t
    },
    toArray: function(e) {
        return zi(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!Ul(e))
            throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
Q.Component = Sr;
Q.Fragment = Nv;
Q.Profiler = Fv;
Q.PureComponent = Fl;
Q.StrictMode = zv;
Q.Suspense = Wv;
Q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Xv;
Q.cloneElement = function(e, t, n) {
    if (e == null)
        throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = Id({}, e.props)
      , i = e.key
      , o = e.ref
      , s = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (o = t.ref,
        s = Bl.current),
        t.key !== void 0 && (i = "" + t.key),
        e.type && e.type.defaultProps)
            var a = e.type.defaultProps;
        for (u in t)
            Fd.call(t, u) && !bd.hasOwnProperty(u) && (r[u] = t[u] === void 0 && a !== void 0 ? a[u] : t[u])
    }
    var u = arguments.length - 2;
    if (u === 1)
        r.children = n;
    else if (1 < u) {
        a = Array(u);
        for (var l = 0; l < u; l++)
            a[l] = arguments[l + 2];
        r.children = a
    }
    return {
        $$typeof: Ti,
        type: e.type,
        key: i,
        ref: o,
        props: r,
        _owner: s
    }
}
;
Q.createContext = function(e) {
    return e = {
        $$typeof: Bv,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    },
    e.Provider = {
        $$typeof: bv,
        _context: e
    },
    e.Consumer = e
}
;
Q.createElement = Bd;
Q.createFactory = function(e) {
    var t = Bd.bind(null, e);
    return t.type = e,
    t
}
;
Q.createRef = function() {
    return {
        current: null
    }
}
;
Q.forwardRef = function(e) {
    return {
        $$typeof: Uv,
        render: e
    }
}
;
Q.isValidElement = Ul;
Q.lazy = function(e) {
    return {
        $$typeof: Hv,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: Yv
    }
}
;
Q.memo = function(e, t) {
    return {
        $$typeof: $v,
        type: e,
        compare: t === void 0 ? null : t
    }
}
;
Q.startTransition = function(e) {
    var t = uo.transition;
    uo.transition = {};
    try {
        e()
    } finally {
        uo.transition = t
    }
}
;
Q.unstable_act = function() {
    throw Error("act(...) is not supported in production builds of React.")
}
;
Q.useCallback = function(e, t) {
    return Ie.current.useCallback(e, t)
}
;
Q.useContext = function(e) {
    return Ie.current.useContext(e)
}
;
Q.useDebugValue = function() {}
;
Q.useDeferredValue = function(e) {
    return Ie.current.useDeferredValue(e)
}
;
Q.useEffect = function(e, t) {
    return Ie.current.useEffect(e, t)
}
;
Q.useId = function() {
    return Ie.current.useId()
}
;
Q.useImperativeHandle = function(e, t, n) {
    return Ie.current.useImperativeHandle(e, t, n)
}
;
Q.useInsertionEffect = function(e, t) {
    return Ie.current.useInsertionEffect(e, t)
}
;
Q.useLayoutEffect = function(e, t) {
    return Ie.current.useLayoutEffect(e, t)
}
;
Q.useMemo = function(e, t) {
    return Ie.current.useMemo(e, t)
}
;
Q.useReducer = function(e, t, n) {
    return Ie.current.useReducer(e, t, n)
}
;
Q.useRef = function(e) {
    return Ie.current.useRef(e)
}
;
Q.useState = function(e) {
    return Ie.current.useState(e)
}
;
Q.useSyncExternalStore = function(e, t, n) {
    return Ie.current.useSyncExternalStore(e, t, n)
}
;
Q.useTransition = function() {
    return Ie.current.useTransition()
}
;
Q.version = "18.2.0";
jd.exports = Q;
var b = jd.exports;
const wt = Ld(b);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qv = b
  , Zv = Symbol.for("react.element")
  , Jv = Symbol.for("react.fragment")
  , ey = Object.prototype.hasOwnProperty
  , ty = qv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
  , ny = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Ud(e, t, n) {
    var r, i = {}, o = null, s = null;
    n !== void 0 && (o = "" + n),
    t.key !== void 0 && (o = "" + t.key),
    t.ref !== void 0 && (s = t.ref);
    for (r in t)
        ey.call(t, r) && !ny.hasOwnProperty(r) && (i[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps,
        t)
            i[r] === void 0 && (i[r] = t[r]);
    return {
        $$typeof: Zv,
        type: e,
        key: o,
        ref: s,
        props: i,
        _owner: ty.current
    }
}
is.Fragment = Jv;
is.jsx = Ud;
is.jsxs = Ud;
Dd.exports = is;
var k = Dd.exports
  , ka = {}
  , Wd = {
    exports: {}
}
  , Ye = {}
  , $d = {
    exports: {}
}
  , Hd = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(j, R) {
        var _ = j.length;
        j.push(R);
        e: for (; 0 < _; ) {
            var L = _ - 1 >>> 1
              , V = j[L];
            if (0 < i(V, R))
                j[L] = R,
                j[_] = V,
                _ = L;
            else
                break e
        }
    }
    function n(j) {
        return j.length === 0 ? null : j[0]
    }
    function r(j) {
        if (j.length === 0)
            return null;
        var R = j[0]
          , _ = j.pop();
        if (_ !== R) {
            j[0] = _;
            e: for (var L = 0, V = j.length, de = V >>> 1; L < de; ) {
                var C = 2 * (L + 1) - 1
                  , Ct = j[C]
                  , I = C + 1
                  , G = j[I];
                if (0 > i(Ct, _))
                    I < V && 0 > i(G, Ct) ? (j[L] = G,
                    j[I] = _,
                    L = I) : (j[L] = Ct,
                    j[C] = _,
                    L = C);
                else if (I < V && 0 > i(G, _))
                    j[L] = G,
                    j[I] = _,
                    L = I;
                else
                    break e
            }
        }
        return R
    }
    function i(j, R) {
        var _ = j.sortIndex - R.sortIndex;
        return _ !== 0 ? _ : j.id - R.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var o = performance;
        e.unstable_now = function() {
            return o.now()
        }
    } else {
        var s = Date
          , a = s.now();
        e.unstable_now = function() {
            return s.now() - a
        }
    }
    var u = []
      , l = []
      , c = 1
      , f = null
      , d = 3
      , p = !1
      , v = !1
      , g = !1
      , P = typeof setTimeout == "function" ? setTimeout : null
      , y = typeof clearTimeout == "function" ? clearTimeout : null
      , h = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function m(j) {
        for (var R = n(l); R !== null; ) {
            if (R.callback === null)
                r(l);
            else if (R.startTime <= j)
                r(l),
                R.sortIndex = R.expirationTime,
                t(u, R);
            else
                break;
            R = n(l)
        }
    }
    function w(j) {
        if (g = !1,
        m(j),
        !v)
            if (n(u) !== null)
                v = !0,
                $(S);
            else {
                var R = n(l);
                R !== null && oe(w, R.startTime - j)
            }
    }
    function S(j, R) {
        v = !1,
        g && (g = !1,
        y(x),
        x = -1),
        p = !0;
        var _ = d;
        try {
            for (m(R),
            f = n(u); f !== null && (!(f.expirationTime > R) || j && !D()); ) {
                var L = f.callback;
                if (typeof L == "function") {
                    f.callback = null,
                    d = f.priorityLevel;
                    var V = L(f.expirationTime <= R);
                    R = e.unstable_now(),
                    typeof V == "function" ? f.callback = V : f === n(u) && r(u),
                    m(R)
                } else
                    r(u);
                f = n(u)
            }
            if (f !== null)
                var de = !0;
            else {
                var C = n(l);
                C !== null && oe(w, C.startTime - R),
                de = !1
            }
            return de
        } finally {
            f = null,
            d = _,
            p = !1
        }
    }
    var T = !1
      , E = null
      , x = -1
      , M = 5
      , A = -1;
    function D() {
        return !(e.unstable_now() - A < M)
    }
    function z() {
        if (E !== null) {
            var j = e.unstable_now();
            A = j;
            var R = !0;
            try {
                R = E(!0, j)
            } finally {
                R ? W() : (T = !1,
                E = null)
            }
        } else
            T = !1
    }
    var W;
    if (typeof h == "function")
        W = function() {
            h(z)
        }
        ;
    else if (typeof MessageChannel < "u") {
        var F = new MessageChannel
          , B = F.port2;
        F.port1.onmessage = z,
        W = function() {
            B.postMessage(null)
        }
    } else
        W = function() {
            P(z, 0)
        }
        ;
    function $(j) {
        E = j,
        T || (T = !0,
        W())
    }
    function oe(j, R) {
        x = P(function() {
            j(e.unstable_now())
        }, R)
    }
    e.unstable_IdlePriority = 5,
    e.unstable_ImmediatePriority = 1,
    e.unstable_LowPriority = 4,
    e.unstable_NormalPriority = 3,
    e.unstable_Profiling = null,
    e.unstable_UserBlockingPriority = 2,
    e.unstable_cancelCallback = function(j) {
        j.callback = null
    }
    ,
    e.unstable_continueExecution = function() {
        v || p || (v = !0,
        $(S))
    }
    ,
    e.unstable_forceFrameRate = function(j) {
        0 > j || 125 < j ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : M = 0 < j ? Math.floor(1e3 / j) : 5
    }
    ,
    e.unstable_getCurrentPriorityLevel = function() {
        return d
    }
    ,
    e.unstable_getFirstCallbackNode = function() {
        return n(u)
    }
    ,
    e.unstable_next = function(j) {
        switch (d) {
        case 1:
        case 2:
        case 3:
            var R = 3;
            break;
        default:
            R = d
        }
        var _ = d;
        d = R;
        try {
            return j()
        } finally {
            d = _
        }
    }
    ,
    e.unstable_pauseExecution = function() {}
    ,
    e.unstable_requestPaint = function() {}
    ,
    e.unstable_runWithPriority = function(j, R) {
        switch (j) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            break;
        default:
            j = 3
        }
        var _ = d;
        d = j;
        try {
            return R()
        } finally {
            d = _
        }
    }
    ,
    e.unstable_scheduleCallback = function(j, R, _) {
        var L = e.unstable_now();
        switch (typeof _ == "object" && _ !== null ? (_ = _.delay,
        _ = typeof _ == "number" && 0 < _ ? L + _ : L) : _ = L,
        j) {
        case 1:
            var V = -1;
            break;
        case 2:
            V = 250;
            break;
        case 5:
            V = 1073741823;
            break;
        case 4:
            V = 1e4;
            break;
        default:
            V = 5e3
        }
        return V = _ + V,
        j = {
            id: c++,
            callback: R,
            priorityLevel: j,
            startTime: _,
            expirationTime: V,
            sortIndex: -1
        },
        _ > L ? (j.sortIndex = _,
        t(l, j),
        n(u) === null && j === n(l) && (g ? (y(x),
        x = -1) : g = !0,
        oe(w, _ - L))) : (j.sortIndex = V,
        t(u, j),
        v || p || (v = !0,
        $(S))),
        j
    }
    ,
    e.unstable_shouldYield = D,
    e.unstable_wrapCallback = function(j) {
        var R = d;
        return function() {
            var _ = d;
            d = R;
            try {
                return j.apply(this, arguments)
            } finally {
                d = _
            }
        }
    }
}
)(Hd);
$d.exports = Hd;
var ry = $d.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Kd = b
  , Qe = ry;
function O(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var Qd = new Set
  , ri = {};
function Nn(e, t) {
    cr(e, t),
    cr(e + "Capture", t)
}
function cr(e, t) {
    for (ri[e] = t,
    e = 0; e < t.length; e++)
        Qd.add(t[e])
}
var It = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
  , _a = Object.prototype.hasOwnProperty
  , iy = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
  , cc = {}
  , fc = {};
function oy(e) {
    return _a.call(fc, e) ? !0 : _a.call(cc, e) ? !1 : iy.test(e) ? fc[e] = !0 : (cc[e] = !0,
    !1)
}
function sy(e, t, n, r) {
    if (n !== null && n.type === 0)
        return !1;
    switch (typeof t) {
    case "function":
    case "symbol":
        return !0;
    case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5),
        e !== "data-" && e !== "aria-");
    default:
        return !1
    }
}
function ay(e, t, n, r) {
    if (t === null || typeof t > "u" || sy(e, t, n, r))
        return !0;
    if (r)
        return !1;
    if (n !== null)
        switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
        }
    return !1
}
function Ne(e, t, n, r, i, o, s) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4,
    this.attributeName = r,
    this.attributeNamespace = i,
    this.mustUseProperty = n,
    this.propertyName = e,
    this.type = t,
    this.sanitizeURL = o,
    this.removeEmptyString = s
}
var Ee = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    Ee[e] = new Ne(e,0,!1,e,null,!1,!1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    Ee[t] = new Ne(t,1,!1,e[1],null,!1,!1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    Ee[e] = new Ne(e,2,!1,e.toLowerCase(),null,!1,!1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    Ee[e] = new Ne(e,2,!1,e,null,!1,!1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    Ee[e] = new Ne(e,3,!1,e.toLowerCase(),null,!1,!1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    Ee[e] = new Ne(e,3,!0,e,null,!1,!1)
});
["capture", "download"].forEach(function(e) {
    Ee[e] = new Ne(e,4,!1,e,null,!1,!1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    Ee[e] = new Ne(e,6,!1,e,null,!1,!1)
});
["rowSpan", "start"].forEach(function(e) {
    Ee[e] = new Ne(e,5,!1,e.toLowerCase(),null,!1,!1)
});
var Wl = /[\-:]([a-z])/g;
function $l(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(Wl, $l);
    Ee[t] = new Ne(t,1,!1,e,null,!1,!1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Wl, $l);
    Ee[t] = new Ne(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Wl, $l);
    Ee[t] = new Ne(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    Ee[e] = new Ne(e,1,!1,e.toLowerCase(),null,!1,!1)
});
Ee.xlinkHref = new Ne("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src", "href", "action", "formAction"].forEach(function(e) {
    Ee[e] = new Ne(e,1,!1,e.toLowerCase(),null,!0,!0)
});
function Hl(e, t, n, r) {
    var i = Ee.hasOwnProperty(t) ? Ee[t] : null;
    (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (ay(t, n, i, r) && (n = null),
    r || i === null ? oy(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName,
    r = i.attributeNamespace,
    n === null ? e.removeAttribute(t) : (i = i.type,
    n = i === 3 || i === 4 && n === !0 ? "" : "" + n,
    r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var bt = Kd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
  , Fi = Symbol.for("react.element")
  , Un = Symbol.for("react.portal")
  , Wn = Symbol.for("react.fragment")
  , Kl = Symbol.for("react.strict_mode")
  , Aa = Symbol.for("react.profiler")
  , Gd = Symbol.for("react.provider")
  , Yd = Symbol.for("react.context")
  , Ql = Symbol.for("react.forward_ref")
  , Oa = Symbol.for("react.suspense")
  , Ra = Symbol.for("react.suspense_list")
  , Gl = Symbol.for("react.memo")
  , Ht = Symbol.for("react.lazy")
  , Xd = Symbol.for("react.offscreen")
  , dc = Symbol.iterator;
function kr(e) {
    return e === null || typeof e != "object" ? null : (e = dc && e[dc] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var le = Object.assign, zs;
function Ir(e) {
    if (zs === void 0)
        try {
            throw Error()
        } catch (n) {
            var t = n.stack.trim().match(/\n( *(at )?)/);
            zs = t && t[1] || ""
        }
    return `
` + zs + e
}
var Fs = !1;
function bs(e, t) {
    if (!e || Fs)
        return "";
    Fs = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                throw Error()
            }
            ,
            Object.defineProperty(t.prototype, "props", {
                set: function() {
                    throw Error()
                }
            }),
            typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (l) {
                    var r = l
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (l) {
                    r = l
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (l) {
                r = l
            }
            e()
        }
    } catch (l) {
        if (l && r && typeof l.stack == "string") {
            for (var i = l.stack.split(`
`), o = r.stack.split(`
`), s = i.length - 1, a = o.length - 1; 1 <= s && 0 <= a && i[s] !== o[a]; )
                a--;
            for (; 1 <= s && 0 <= a; s--,
            a--)
                if (i[s] !== o[a]) {
                    if (s !== 1 || a !== 1)
                        do
                            if (s--,
                            a--,
                            0 > a || i[s] !== o[a]) {
                                var u = `
` + i[s].replace(" at new ", " at ");
                                return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)),
                                u
                            }
                        while (1 <= s && 0 <= a);
                    break
                }
        }
    } finally {
        Fs = !1,
        Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? Ir(e) : ""
}
function ly(e) {
    switch (e.tag) {
    case 5:
        return Ir(e.type);
    case 16:
        return Ir("Lazy");
    case 13:
        return Ir("Suspense");
    case 19:
        return Ir("SuspenseList");
    case 0:
    case 2:
    case 15:
        return e = bs(e.type, !1),
        e;
    case 11:
        return e = bs(e.type.render, !1),
        e;
    case 1:
        return e = bs(e.type, !0),
        e;
    default:
        return ""
    }
}
function Ma(e) {
    if (e == null)
        return null;
    if (typeof e == "function")
        return e.displayName || e.name || null;
    if (typeof e == "string")
        return e;
    switch (e) {
    case Wn:
        return "Fragment";
    case Un:
        return "Portal";
    case Aa:
        return "Profiler";
    case Kl:
        return "StrictMode";
    case Oa:
        return "Suspense";
    case Ra:
        return "SuspenseList"
    }
    if (typeof e == "object")
        switch (e.$$typeof) {
        case Yd:
            return (e.displayName || "Context") + ".Consumer";
        case Gd:
            return (e._context.displayName || "Context") + ".Provider";
        case Ql:
            var t = e.render;
            return e = e.displayName,
            e || (e = t.displayName || t.name || "",
            e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
            e;
        case Gl:
            return t = e.displayName || null,
            t !== null ? t : Ma(e.type) || "Memo";
        case Ht:
            t = e._payload,
            e = e._init;
            try {
                return Ma(e(t))
            } catch {}
        }
    return null
}
function uy(e) {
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
        return e = t.render,
        e = e.displayName || e.name || "",
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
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
        return Ma(t);
    case 8:
        return t === Kl ? "StrictMode" : "Mode";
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
        if (typeof t == "function")
            return t.displayName || t.name || null;
        if (typeof t == "string")
            return t
    }
    return null
}
function un(e) {
    switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
        return e;
    case "object":
        return e;
    default:
        return ""
    }
}
function qd(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}
function cy(e) {
    var t = qd(e) ? "checked" : "value"
      , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
      , r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var i = n.get
          , o = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return i.call(this)
            },
            set: function(s) {
                r = "" + s,
                o.call(this, s)
            }
        }),
        Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }),
        {
            getValue: function() {
                return r
            },
            setValue: function(s) {
                r = "" + s
            },
            stopTracking: function() {
                e._valueTracker = null,
                delete e[t]
            }
        }
    }
}
function bi(e) {
    e._valueTracker || (e._valueTracker = cy(e))
}
function Zd(e) {
    if (!e)
        return !1;
    var t = e._valueTracker;
    if (!t)
        return !0;
    var n = t.getValue()
      , r = "";
    return e && (r = qd(e) ? e.checked ? "true" : "false" : e.value),
    e = r,
    e !== n ? (t.setValue(e),
    !0) : !1
}
function To(e) {
    if (e = e || (typeof document < "u" ? document : void 0),
    typeof e > "u")
        return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}
function La(e, t) {
    var n = t.checked;
    return le({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ?? e._wrapperState.initialChecked
    })
}
function pc(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue
      , r = t.checked != null ? t.checked : t.defaultChecked;
    n = un(t.value != null ? t.value : n),
    e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}
function Jd(e, t) {
    t = t.checked,
    t != null && Hl(e, "checked", t, !1)
}
function Da(e, t) {
    Jd(e, t);
    var n = un(t.value)
      , r = t.type;
    if (n != null)
        r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? ja(e, t.type, n) : t.hasOwnProperty("defaultValue") && ja(e, t.type, un(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}
function hc(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
            return;
        t = "" + e._wrapperState.initialValue,
        n || t === e.value || (e.value = t),
        e.defaultValue = t
    }
    n = e.name,
    n !== "" && (e.name = ""),
    e.defaultChecked = !!e._wrapperState.initialChecked,
    n !== "" && (e.name = n)
}
function ja(e, t, n) {
    (t !== "number" || To(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var Nr = Array.isArray;
function ir(e, t, n, r) {
    if (e = e.options,
    t) {
        t = {};
        for (var i = 0; i < n.length; i++)
            t["$" + n[i]] = !0;
        for (n = 0; n < e.length; n++)
            i = t.hasOwnProperty("$" + e[n].value),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + un(n),
        t = null,
        i = 0; i < e.length; i++) {
            if (e[i].value === n) {
                e[i].selected = !0,
                r && (e[i].defaultSelected = !0);
                return
            }
            t !== null || e[i].disabled || (t = e[i])
        }
        t !== null && (t.selected = !0)
    }
}
function Va(e, t) {
    if (t.dangerouslySetInnerHTML != null)
        throw Error(O(91));
    return le({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}
function mc(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children,
        t = t.defaultValue,
        n != null) {
            if (t != null)
                throw Error(O(92));
            if (Nr(n)) {
                if (1 < n.length)
                    throw Error(O(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""),
        n = t
    }
    e._wrapperState = {
        initialValue: un(n)
    }
}
function ep(e, t) {
    var n = un(t.value)
      , r = un(t.defaultValue);
    n != null && (n = "" + n,
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r)
}
function vc(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}
function tp(e) {
    switch (e) {
    case "svg":
        return "http://www.w3.org/2000/svg";
    case "math":
        return "http://www.w3.org/1998/Math/MathML";
    default:
        return "http://www.w3.org/1999/xhtml"
    }
}
function Ia(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? tp(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var Bi, np = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, i)
        })
    }
    : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML"in e)
        e.innerHTML = t;
    else {
        for (Bi = Bi || document.createElement("div"),
        Bi.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
        t = Bi.firstChild; e.firstChild; )
            e.removeChild(e.firstChild);
        for (; t.firstChild; )
            e.appendChild(t.firstChild)
    }
});
function ii(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var Ur = {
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
}
  , fy = ["Webkit", "ms", "Moz", "O"];
Object.keys(Ur).forEach(function(e) {
    fy.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1),
        Ur[t] = Ur[e]
    })
});
function rp(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Ur.hasOwnProperty(e) && Ur[e] ? ("" + t).trim() : t + "px"
}
function ip(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0
              , i = rp(n, t[n], r);
            n === "float" && (n = "cssFloat"),
            r ? e.setProperty(n, i) : e[n] = i
        }
}
var dy = le({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});
function Na(e, t) {
    if (t) {
        if (dy[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
            throw Error(O(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null)
                throw Error(O(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html"in t.dangerouslySetInnerHTML))
                throw Error(O(61))
        }
        if (t.style != null && typeof t.style != "object")
            throw Error(O(62))
    }
}
function za(e, t) {
    if (e.indexOf("-") === -1)
        return typeof t.is == "string";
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
        return !0
    }
}
var Fa = null;
function Yl(e) {
    return e = e.target || e.srcElement || window,
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
}
var ba = null
  , or = null
  , sr = null;
function yc(e) {
    if (e = ki(e)) {
        if (typeof ba != "function")
            throw Error(O(280));
        var t = e.stateNode;
        t && (t = us(t),
        ba(e.stateNode, e.type, t))
    }
}
function op(e) {
    or ? sr ? sr.push(e) : sr = [e] : or = e
}
function sp() {
    if (or) {
        var e = or
          , t = sr;
        if (sr = or = null,
        yc(e),
        t)
            for (e = 0; e < t.length; e++)
                yc(t[e])
    }
}
function ap(e, t) {
    return e(t)
}
function lp() {}
var Bs = !1;
function up(e, t, n) {
    if (Bs)
        return e(t, n);
    Bs = !0;
    try {
        return ap(e, t, n)
    } finally {
        Bs = !1,
        (or !== null || sr !== null) && (lp(),
        sp())
    }
}
function oi(e, t) {
    var n = e.stateNode;
    if (n === null)
        return null;
    var r = us(n);
    if (r === null)
        return null;
    n = r[t];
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
        (r = !r.disabled) || (e = e.type,
        r = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
        e = !r;
        break e;
    default:
        e = !1
    }
    if (e)
        return null;
    if (n && typeof n != "function")
        throw Error(O(231, t, typeof n));
    return n
}
var Ba = !1;
if (It)
    try {
        var _r = {};
        Object.defineProperty(_r, "passive", {
            get: function() {
                Ba = !0
            }
        }),
        window.addEventListener("test", _r, _r),
        window.removeEventListener("test", _r, _r)
    } catch {
        Ba = !1
    }
function py(e, t, n, r, i, o, s, a, u) {
    var l = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, l)
    } catch (c) {
        this.onError(c)
    }
}
var Wr = !1
  , Eo = null
  , Co = !1
  , Ua = null
  , hy = {
    onError: function(e) {
        Wr = !0,
        Eo = e
    }
};
function my(e, t, n, r, i, o, s, a, u) {
    Wr = !1,
    Eo = null,
    py.apply(hy, arguments)
}
function vy(e, t, n, r, i, o, s, a, u) {
    if (my.apply(this, arguments),
    Wr) {
        if (Wr) {
            var l = Eo;
            Wr = !1,
            Eo = null
        } else
            throw Error(O(198));
        Co || (Co = !0,
        Ua = l)
    }
}
function zn(e) {
    var t = e
      , n = e;
    if (e.alternate)
        for (; t.return; )
            t = t.return;
    else {
        e = t;
        do
            t = e,
            t.flags & 4098 && (n = t.return),
            e = t.return;
        while (e)
    }
    return t.tag === 3 ? n : null
}
function cp(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate,
        e !== null && (t = e.memoizedState)),
        t !== null)
            return t.dehydrated
    }
    return null
}
function gc(e) {
    if (zn(e) !== e)
        throw Error(O(188))
}
function yy(e) {
    var t = e.alternate;
    if (!t) {
        if (t = zn(e),
        t === null)
            throw Error(O(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t; ; ) {
        var i = n.return;
        if (i === null)
            break;
        var o = i.alternate;
        if (o === null) {
            if (r = i.return,
            r !== null) {
                n = r;
                continue
            }
            break
        }
        if (i.child === o.child) {
            for (o = i.child; o; ) {
                if (o === n)
                    return gc(i),
                    e;
                if (o === r)
                    return gc(i),
                    t;
                o = o.sibling
            }
            throw Error(O(188))
        }
        if (n.return !== r.return)
            n = i,
            r = o;
        else {
            for (var s = !1, a = i.child; a; ) {
                if (a === n) {
                    s = !0,
                    n = i,
                    r = o;
                    break
                }
                if (a === r) {
                    s = !0,
                    r = i,
                    n = o;
                    break
                }
                a = a.sibling
            }
            if (!s) {
                for (a = o.child; a; ) {
                    if (a === n) {
                        s = !0,
                        n = o,
                        r = i;
                        break
                    }
                    if (a === r) {
                        s = !0,
                        r = o,
                        n = i;
                        break
                    }
                    a = a.sibling
                }
                if (!s)
                    throw Error(O(189))
            }
        }
        if (n.alternate !== r)
            throw Error(O(190))
    }
    if (n.tag !== 3)
        throw Error(O(188));
    return n.stateNode.current === n ? e : t
}
function fp(e) {
    return e = yy(e),
    e !== null ? dp(e) : null
}
function dp(e) {
    if (e.tag === 5 || e.tag === 6)
        return e;
    for (e = e.child; e !== null; ) {
        var t = dp(e);
        if (t !== null)
            return t;
        e = e.sibling
    }
    return null
}
var pp = Qe.unstable_scheduleCallback
  , wc = Qe.unstable_cancelCallback
  , gy = Qe.unstable_shouldYield
  , wy = Qe.unstable_requestPaint
  , fe = Qe.unstable_now
  , Sy = Qe.unstable_getCurrentPriorityLevel
  , Xl = Qe.unstable_ImmediatePriority
  , hp = Qe.unstable_UserBlockingPriority
  , ko = Qe.unstable_NormalPriority
  , xy = Qe.unstable_LowPriority
  , mp = Qe.unstable_IdlePriority
  , os = null
  , St = null;
function Py(e) {
    if (St && typeof St.onCommitFiberRoot == "function")
        try {
            St.onCommitFiberRoot(os, e, void 0, (e.current.flags & 128) === 128)
        } catch {}
}
var ct = Math.clz32 ? Math.clz32 : Cy
  , Ty = Math.log
  , Ey = Math.LN2;
function Cy(e) {
    return e >>>= 0,
    e === 0 ? 32 : 31 - (Ty(e) / Ey | 0) | 0
}
var Ui = 64
  , Wi = 4194304;
function zr(e) {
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
        return e
    }
}
function _o(e, t) {
    var n = e.pendingLanes;
    if (n === 0)
        return 0;
    var r = 0
      , i = e.suspendedLanes
      , o = e.pingedLanes
      , s = n & 268435455;
    if (s !== 0) {
        var a = s & ~i;
        a !== 0 ? r = zr(a) : (o &= s,
        o !== 0 && (r = zr(o)))
    } else
        s = n & ~i,
        s !== 0 ? r = zr(s) : o !== 0 && (r = zr(o));
    if (r === 0)
        return 0;
    if (t !== 0 && t !== r && !(t & i) && (i = r & -r,
    o = t & -t,
    i >= o || i === 16 && (o & 4194240) !== 0))
        return t;
    if (r & 4 && (r |= n & 16),
    t = e.entangledLanes,
    t !== 0)
        for (e = e.entanglements,
        t &= r; 0 < t; )
            n = 31 - ct(t),
            i = 1 << n,
            r |= e[n],
            t &= ~i;
    return r
}
function ky(e, t) {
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
        return -1
    }
}
function _y(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
        var s = 31 - ct(o)
          , a = 1 << s
          , u = i[s];
        u === -1 ? (!(a & n) || a & r) && (i[s] = ky(a, t)) : u <= t && (e.expiredLanes |= a),
        o &= ~a
    }
}
function Wa(e) {
    return e = e.pendingLanes & -1073741825,
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}
function vp() {
    var e = Ui;
    return Ui <<= 1,
    !(Ui & 4194240) && (Ui = 64),
    e
}
function Us(e) {
    for (var t = [], n = 0; 31 > n; n++)
        t.push(e);
    return t
}
function Ei(e, t, n) {
    e.pendingLanes |= t,
    t !== 536870912 && (e.suspendedLanes = 0,
    e.pingedLanes = 0),
    e = e.eventTimes,
    t = 31 - ct(t),
    e[t] = n
}
function Ay(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t,
    e.suspendedLanes = 0,
    e.pingedLanes = 0,
    e.expiredLanes &= t,
    e.mutableReadLanes &= t,
    e.entangledLanes &= t,
    t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
        var i = 31 - ct(n)
          , o = 1 << i;
        t[i] = 0,
        r[i] = -1,
        e[i] = -1,
        n &= ~o
    }
}
function ql(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
        var r = 31 - ct(n)
          , i = 1 << r;
        i & t | e[r] & t && (e[r] |= t),
        n &= ~i
    }
}
var Z = 0;
function yp(e) {
    return e &= -e,
    1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var gp, Zl, wp, Sp, xp, $a = !1, $i = [], Zt = null, Jt = null, en = null, si = new Map, ai = new Map, Gt = [], Oy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Sc(e, t) {
    switch (e) {
    case "focusin":
    case "focusout":
        Zt = null;
        break;
    case "dragenter":
    case "dragleave":
        Jt = null;
        break;
    case "mouseover":
    case "mouseout":
        en = null;
        break;
    case "pointerover":
    case "pointerout":
        si.delete(t.pointerId);
        break;
    case "gotpointercapture":
    case "lostpointercapture":
        ai.delete(t.pointerId)
    }
}
function Ar(e, t, n, r, i, o) {
    return e === null || e.nativeEvent !== o ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: o,
        targetContainers: [i]
    },
    t !== null && (t = ki(t),
    t !== null && Zl(t)),
    e) : (e.eventSystemFlags |= r,
    t = e.targetContainers,
    i !== null && t.indexOf(i) === -1 && t.push(i),
    e)
}
function Ry(e, t, n, r, i) {
    switch (t) {
    case "focusin":
        return Zt = Ar(Zt, e, t, n, r, i),
        !0;
    case "dragenter":
        return Jt = Ar(Jt, e, t, n, r, i),
        !0;
    case "mouseover":
        return en = Ar(en, e, t, n, r, i),
        !0;
    case "pointerover":
        var o = i.pointerId;
        return si.set(o, Ar(si.get(o) || null, e, t, n, r, i)),
        !0;
    case "gotpointercapture":
        return o = i.pointerId,
        ai.set(o, Ar(ai.get(o) || null, e, t, n, r, i)),
        !0
    }
    return !1
}
function Pp(e) {
    var t = Cn(e.target);
    if (t !== null) {
        var n = zn(t);
        if (n !== null) {
            if (t = n.tag,
            t === 13) {
                if (t = cp(n),
                t !== null) {
                    e.blockedOn = t,
                    xp(e.priority, function() {
                        wp(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}
function co(e) {
    if (e.blockedOn !== null)
        return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
        var n = Ha(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type,n);
            Fa = r,
            n.target.dispatchEvent(r),
            Fa = null
        } else
            return t = ki(n),
            t !== null && Zl(t),
            e.blockedOn = n,
            !1;
        t.shift()
    }
    return !0
}
function xc(e, t, n) {
    co(e) && n.delete(t)
}
function My() {
    $a = !1,
    Zt !== null && co(Zt) && (Zt = null),
    Jt !== null && co(Jt) && (Jt = null),
    en !== null && co(en) && (en = null),
    si.forEach(xc),
    ai.forEach(xc)
}
function Or(e, t) {
    e.blockedOn === t && (e.blockedOn = null,
    $a || ($a = !0,
    Qe.unstable_scheduleCallback(Qe.unstable_NormalPriority, My)))
}
function li(e) {
    function t(i) {
        return Or(i, e)
    }
    if (0 < $i.length) {
        Or($i[0], e);
        for (var n = 1; n < $i.length; n++) {
            var r = $i[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (Zt !== null && Or(Zt, e),
    Jt !== null && Or(Jt, e),
    en !== null && Or(en, e),
    si.forEach(t),
    ai.forEach(t),
    n = 0; n < Gt.length; n++)
        r = Gt[n],
        r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Gt.length && (n = Gt[0],
    n.blockedOn === null); )
        Pp(n),
        n.blockedOn === null && Gt.shift()
}
var ar = bt.ReactCurrentBatchConfig
  , Ao = !0;
function Ly(e, t, n, r) {
    var i = Z
      , o = ar.transition;
    ar.transition = null;
    try {
        Z = 1,
        Jl(e, t, n, r)
    } finally {
        Z = i,
        ar.transition = o
    }
}
function Dy(e, t, n, r) {
    var i = Z
      , o = ar.transition;
    ar.transition = null;
    try {
        Z = 4,
        Jl(e, t, n, r)
    } finally {
        Z = i,
        ar.transition = o
    }
}
function Jl(e, t, n, r) {
    if (Ao) {
        var i = Ha(e, t, n, r);
        if (i === null)
            Zs(e, t, r, Oo, n),
            Sc(e, r);
        else if (Ry(i, e, t, n, r))
            r.stopPropagation();
        else if (Sc(e, r),
        t & 4 && -1 < Oy.indexOf(e)) {
            for (; i !== null; ) {
                var o = ki(i);
                if (o !== null && gp(o),
                o = Ha(e, t, n, r),
                o === null && Zs(e, t, r, Oo, n),
                o === i)
                    break;
                i = o
            }
            i !== null && r.stopPropagation()
        } else
            Zs(e, t, r, null, n)
    }
}
var Oo = null;
function Ha(e, t, n, r) {
    if (Oo = null,
    e = Yl(r),
    e = Cn(e),
    e !== null)
        if (t = zn(e),
        t === null)
            e = null;
        else if (n = t.tag,
        n === 13) {
            if (e = cp(t),
            e !== null)
                return e;
            e = null
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
                return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else
            t !== e && (e = null);
    return Oo = e,
    null
}
function Tp(e) {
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
        switch (Sy()) {
        case Xl:
            return 1;
        case hp:
            return 4;
        case ko:
        case xy:
            return 16;
        case mp:
            return 536870912;
        default:
            return 16
        }
    default:
        return 16
    }
}
var Xt = null
  , eu = null
  , fo = null;
function Ep() {
    if (fo)
        return fo;
    var e, t = eu, n = t.length, r, i = "value"in Xt ? Xt.value : Xt.textContent, o = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++)
        ;
    var s = n - e;
    for (r = 1; r <= s && t[n - r] === i[o - r]; r++)
        ;
    return fo = i.slice(e, 1 < r ? 1 - r : void 0)
}
function po(e) {
    var t = e.keyCode;
    return "charCode"in e ? (e = e.charCode,
    e === 0 && t === 13 && (e = 13)) : e = t,
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
}
function Hi() {
    return !0
}
function Pc() {
    return !1
}
function Xe(e) {
    function t(n, r, i, o, s) {
        this._reactName = n,
        this._targetInst = i,
        this.type = r,
        this.nativeEvent = o,
        this.target = s,
        this.currentTarget = null;
        for (var a in e)
            e.hasOwnProperty(a) && (n = e[a],
            this[a] = n ? n(o) : o[a]);
        return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Hi : Pc,
        this.isPropagationStopped = Pc,
        this
    }
    return le(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            this.isDefaultPrevented = Hi)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            this.isPropagationStopped = Hi)
        },
        persist: function() {},
        isPersistent: Hi
    }),
    t
}
var xr = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
        return e.timeStamp || Date.now()
    },
    defaultPrevented: 0,
    isTrusted: 0
}, tu = Xe(xr), Ci = le({}, xr, {
    view: 0,
    detail: 0
}), jy = Xe(Ci), Ws, $s, Rr, ss = le({}, Ci, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: nu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
    },
    movementX: function(e) {
        return "movementX"in e ? e.movementX : (e !== Rr && (Rr && e.type === "mousemove" ? (Ws = e.screenX - Rr.screenX,
        $s = e.screenY - Rr.screenY) : $s = Ws = 0,
        Rr = e),
        Ws)
    },
    movementY: function(e) {
        return "movementY"in e ? e.movementY : $s
    }
}), Tc = Xe(ss), Vy = le({}, ss, {
    dataTransfer: 0
}), Iy = Xe(Vy), Ny = le({}, Ci, {
    relatedTarget: 0
}), Hs = Xe(Ny), zy = le({}, xr, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
}), Fy = Xe(zy), by = le({}, xr, {
    clipboardData: function(e) {
        return "clipboardData"in e ? e.clipboardData : window.clipboardData
    }
}), By = Xe(by), Uy = le({}, xr, {
    data: 0
}), Ec = Xe(Uy), Wy = {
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
}, $y = {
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
}, Hy = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
};
function Ky(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Hy[e]) ? !!t[e] : !1
}
function nu() {
    return Ky
}
var Qy = le({}, Ci, {
    key: function(e) {
        if (e.key) {
            var t = Wy[e.key] || e.key;
            if (t !== "Unidentified")
                return t
        }
        return e.type === "keypress" ? (e = po(e),
        e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? $y[e.keyCode] || "Unidentified" : ""
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: nu,
    charCode: function(e) {
        return e.type === "keypress" ? po(e) : 0
    },
    keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    },
    which: function(e) {
        return e.type === "keypress" ? po(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    }
})
  , Gy = Xe(Qy)
  , Yy = le({}, ss, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
})
  , Cc = Xe(Yy)
  , Xy = le({}, Ci, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: nu
})
  , qy = Xe(Xy)
  , Zy = le({}, xr, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
})
  , Jy = Xe(Zy)
  , eg = le({}, ss, {
    deltaX: function(e) {
        return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
    },
    deltaY: function(e) {
        return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
    },
    deltaZ: 0,
    deltaMode: 0
})
  , tg = Xe(eg)
  , ng = [9, 13, 27, 32]
  , ru = It && "CompositionEvent"in window
  , $r = null;
It && "documentMode"in document && ($r = document.documentMode);
var rg = It && "TextEvent"in window && !$r
  , Cp = It && (!ru || $r && 8 < $r && 11 >= $r)
  , kc = String.fromCharCode(32)
  , _c = !1;
function kp(e, t) {
    switch (e) {
    case "keyup":
        return ng.indexOf(t.keyCode) !== -1;
    case "keydown":
        return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
        return !0;
    default:
        return !1
    }
}
function _p(e) {
    return e = e.detail,
    typeof e == "object" && "data"in e ? e.data : null
}
var $n = !1;
function ig(e, t) {
    switch (e) {
    case "compositionend":
        return _p(t);
    case "keypress":
        return t.which !== 32 ? null : (_c = !0,
        kc);
    case "textInput":
        return e = t.data,
        e === kc && _c ? null : e;
    default:
        return null
    }
}
function og(e, t) {
    if ($n)
        return e === "compositionend" || !ru && kp(e, t) ? (e = Ep(),
        fo = eu = Xt = null,
        $n = !1,
        e) : null;
    switch (e) {
    case "paste":
        return null;
    case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length)
                return t.char;
            if (t.which)
                return String.fromCharCode(t.which)
        }
        return null;
    case "compositionend":
        return Cp && t.locale !== "ko" ? null : t.data;
    default:
        return null
    }
}
var sg = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
};
function Ac(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!sg[e.type] : t === "textarea"
}
function Ap(e, t, n, r) {
    op(r),
    t = Ro(t, "onChange"),
    0 < t.length && (n = new tu("onChange","change",null,n,r),
    e.push({
        event: n,
        listeners: t
    }))
}
var Hr = null
  , ui = null;
function ag(e) {
    Fp(e, 0)
}
function as(e) {
    var t = Qn(e);
    if (Zd(t))
        return e
}
function lg(e, t) {
    if (e === "change")
        return t
}
var Op = !1;
if (It) {
    var Ks;
    if (It) {
        var Qs = "oninput"in document;
        if (!Qs) {
            var Oc = document.createElement("div");
            Oc.setAttribute("oninput", "return;"),
            Qs = typeof Oc.oninput == "function"
        }
        Ks = Qs
    } else
        Ks = !1;
    Op = Ks && (!document.documentMode || 9 < document.documentMode)
}
function Rc() {
    Hr && (Hr.detachEvent("onpropertychange", Rp),
    ui = Hr = null)
}
function Rp(e) {
    if (e.propertyName === "value" && as(ui)) {
        var t = [];
        Ap(t, ui, e, Yl(e)),
        up(ag, t)
    }
}
function ug(e, t, n) {
    e === "focusin" ? (Rc(),
    Hr = t,
    ui = n,
    Hr.attachEvent("onpropertychange", Rp)) : e === "focusout" && Rc()
}
function cg(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return as(ui)
}
function fg(e, t) {
    if (e === "click")
        return as(t)
}
function dg(e, t) {
    if (e === "input" || e === "change")
        return as(t)
}
function pg(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var dt = typeof Object.is == "function" ? Object.is : pg;
function ci(e, t) {
    if (dt(e, t))
        return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
    var n = Object.keys(e)
      , r = Object.keys(t);
    if (n.length !== r.length)
        return !1;
    for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!_a.call(t, i) || !dt(e[i], t[i]))
            return !1
    }
    return !0
}
function Mc(e) {
    for (; e && e.firstChild; )
        e = e.firstChild;
    return e
}
function Lc(e, t) {
    var n = Mc(e);
    e = 0;
    for (var r; n; ) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length,
            e <= t && r >= t)
                return {
                    node: n,
                    offset: t - e
                };
            e = r
        }
        e: {
            for (; n; ) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = Mc(n)
    }
}
function Mp(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Mp(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}
function Lp() {
    for (var e = window, t = To(); t instanceof e.HTMLIFrameElement; ) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n)
            e = t.contentWindow;
        else
            break;
        t = To(e.document)
    }
    return t
}
function iu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}
function hg(e) {
    var t = Lp()
      , n = e.focusedElem
      , r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Mp(n.ownerDocument.documentElement, n)) {
        if (r !== null && iu(n)) {
            if (t = r.start,
            e = r.end,
            e === void 0 && (e = t),
            "selectionStart"in n)
                n.selectionStart = t,
                n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window,
            e.getSelection) {
                e = e.getSelection();
                var i = n.textContent.length
                  , o = Math.min(r.start, i);
                r = r.end === void 0 ? o : Math.min(r.end, i),
                !e.extend && o > r && (i = r,
                r = o,
                o = i),
                i = Lc(n, o);
                var s = Lc(n, r);
                i && s && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== s.node || e.focusOffset !== s.offset) && (t = t.createRange(),
                t.setStart(i.node, i.offset),
                e.removeAllRanges(),
                o > r ? (e.addRange(t),
                e.extend(s.node, s.offset)) : (t.setEnd(s.node, s.offset),
                e.addRange(t)))
            }
        }
        for (t = [],
        e = n; e = e.parentNode; )
            e.nodeType === 1 && t.push({
                element: e,
                left: e.scrollLeft,
                top: e.scrollTop
            });
        for (typeof n.focus == "function" && n.focus(),
        n = 0; n < t.length; n++)
            e = t[n],
            e.element.scrollLeft = e.left,
            e.element.scrollTop = e.top
    }
}
var mg = It && "documentMode"in document && 11 >= document.documentMode
  , Hn = null
  , Ka = null
  , Kr = null
  , Qa = !1;
function Dc(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Qa || Hn == null || Hn !== To(r) || (r = Hn,
    "selectionStart"in r && iu(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
    r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }),
    Kr && ci(Kr, r) || (Kr = r,
    r = Ro(Ka, "onSelect"),
    0 < r.length && (t = new tu("onSelect","select",null,t,n),
    e.push({
        event: t,
        listeners: r
    }),
    t.target = Hn)))
}
function Ki(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(),
    n["Webkit" + e] = "webkit" + t,
    n["Moz" + e] = "moz" + t,
    n
}
var Kn = {
    animationend: Ki("Animation", "AnimationEnd"),
    animationiteration: Ki("Animation", "AnimationIteration"),
    animationstart: Ki("Animation", "AnimationStart"),
    transitionend: Ki("Transition", "TransitionEnd")
}
  , Gs = {}
  , Dp = {};
It && (Dp = document.createElement("div").style,
"AnimationEvent"in window || (delete Kn.animationend.animation,
delete Kn.animationiteration.animation,
delete Kn.animationstart.animation),
"TransitionEvent"in window || delete Kn.transitionend.transition);
function ls(e) {
    if (Gs[e])
        return Gs[e];
    if (!Kn[e])
        return e;
    var t = Kn[e], n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in Dp)
            return Gs[e] = t[n];
    return e
}
var jp = ls("animationend")
  , Vp = ls("animationiteration")
  , Ip = ls("animationstart")
  , Np = ls("transitionend")
  , zp = new Map
  , jc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function pn(e, t) {
    zp.set(e, t),
    Nn(t, [e])
}
for (var Ys = 0; Ys < jc.length; Ys++) {
    var Xs = jc[Ys]
      , vg = Xs.toLowerCase()
      , yg = Xs[0].toUpperCase() + Xs.slice(1);
    pn(vg, "on" + yg)
}
pn(jp, "onAnimationEnd");
pn(Vp, "onAnimationIteration");
pn(Ip, "onAnimationStart");
pn("dblclick", "onDoubleClick");
pn("focusin", "onFocus");
pn("focusout", "onBlur");
pn(Np, "onTransitionEnd");
cr("onMouseEnter", ["mouseout", "mouseover"]);
cr("onMouseLeave", ["mouseout", "mouseover"]);
cr("onPointerEnter", ["pointerout", "pointerover"]);
cr("onPointerLeave", ["pointerout", "pointerover"]);
Nn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Nn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Nn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Nn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Nn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Nn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Fr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
  , gg = new Set("cancel close invalid load scroll toggle".split(" ").concat(Fr));
function Vc(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n,
    vy(r, t, void 0, e),
    e.currentTarget = null
}
function Fp(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n]
          , i = r.event;
        r = r.listeners;
        e: {
            var o = void 0;
            if (t)
                for (var s = r.length - 1; 0 <= s; s--) {
                    var a = r[s]
                      , u = a.instance
                      , l = a.currentTarget;
                    if (a = a.listener,
                    u !== o && i.isPropagationStopped())
                        break e;
                    Vc(i, a, l),
                    o = u
                }
            else
                for (s = 0; s < r.length; s++) {
                    if (a = r[s],
                    u = a.instance,
                    l = a.currentTarget,
                    a = a.listener,
                    u !== o && i.isPropagationStopped())
                        break e;
                    Vc(i, a, l),
                    o = u
                }
        }
    }
    if (Co)
        throw e = Ua,
        Co = !1,
        Ua = null,
        e
}
function ee(e, t) {
    var n = t[Za];
    n === void 0 && (n = t[Za] = new Set);
    var r = e + "__bubble";
    n.has(r) || (bp(t, e, 2, !1),
    n.add(r))
}
function qs(e, t, n) {
    var r = 0;
    t && (r |= 4),
    bp(n, e, r, t)
}
var Qi = "_reactListening" + Math.random().toString(36).slice(2);
function fi(e) {
    if (!e[Qi]) {
        e[Qi] = !0,
        Qd.forEach(function(n) {
            n !== "selectionchange" && (gg.has(n) || qs(n, !1, e),
            qs(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Qi] || (t[Qi] = !0,
        qs("selectionchange", !1, t))
    }
}
function bp(e, t, n, r) {
    switch (Tp(t)) {
    case 1:
        var i = Ly;
        break;
    case 4:
        i = Dy;
        break;
    default:
        i = Jl
    }
    n = i.bind(null, t, n, e),
    i = void 0,
    !Ba || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0),
    r ? i !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: i
    }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, {
        passive: i
    }) : e.addEventListener(t, n, !1)
}
function Zs(e, t, n, r, i) {
    var o = r;
    if (!(t & 1) && !(t & 2) && r !== null)
        e: for (; ; ) {
            if (r === null)
                return;
            var s = r.tag;
            if (s === 3 || s === 4) {
                var a = r.stateNode.containerInfo;
                if (a === i || a.nodeType === 8 && a.parentNode === i)
                    break;
                if (s === 4)
                    for (s = r.return; s !== null; ) {
                        var u = s.tag;
                        if ((u === 3 || u === 4) && (u = s.stateNode.containerInfo,
                        u === i || u.nodeType === 8 && u.parentNode === i))
                            return;
                        s = s.return
                    }
                for (; a !== null; ) {
                    if (s = Cn(a),
                    s === null)
                        return;
                    if (u = s.tag,
                    u === 5 || u === 6) {
                        r = o = s;
                        continue e
                    }
                    a = a.parentNode
                }
            }
            r = r.return
        }
    up(function() {
        var l = o
          , c = Yl(n)
          , f = [];
        e: {
            var d = zp.get(e);
            if (d !== void 0) {
                var p = tu
                  , v = e;
                switch (e) {
                case "keypress":
                    if (po(n) === 0)
                        break e;
                case "keydown":
                case "keyup":
                    p = Gy;
                    break;
                case "focusin":
                    v = "focus",
                    p = Hs;
                    break;
                case "focusout":
                    v = "blur",
                    p = Hs;
                    break;
                case "beforeblur":
                case "afterblur":
                    p = Hs;
                    break;
                case "click":
                    if (n.button === 2)
                        break e;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                    p = Tc;
                    break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                    p = Iy;
                    break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                    p = qy;
                    break;
                case jp:
                case Vp:
                case Ip:
                    p = Fy;
                    break;
                case Np:
                    p = Jy;
                    break;
                case "scroll":
                    p = jy;
                    break;
                case "wheel":
                    p = tg;
                    break;
                case "copy":
                case "cut":
                case "paste":
                    p = By;
                    break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                    p = Cc
                }
                var g = (t & 4) !== 0
                  , P = !g && e === "scroll"
                  , y = g ? d !== null ? d + "Capture" : null : d;
                g = [];
                for (var h = l, m; h !== null; ) {
                    m = h;
                    var w = m.stateNode;
                    if (m.tag === 5 && w !== null && (m = w,
                    y !== null && (w = oi(h, y),
                    w != null && g.push(di(h, w, m)))),
                    P)
                        break;
                    h = h.return
                }
                0 < g.length && (d = new p(d,v,null,n,c),
                f.push({
                    event: d,
                    listeners: g
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (d = e === "mouseover" || e === "pointerover",
                p = e === "mouseout" || e === "pointerout",
                d && n !== Fa && (v = n.relatedTarget || n.fromElement) && (Cn(v) || v[Nt]))
                    break e;
                if ((p || d) && (d = c.window === c ? c : (d = c.ownerDocument) ? d.defaultView || d.parentWindow : window,
                p ? (v = n.relatedTarget || n.toElement,
                p = l,
                v = v ? Cn(v) : null,
                v !== null && (P = zn(v),
                v !== P || v.tag !== 5 && v.tag !== 6) && (v = null)) : (p = null,
                v = l),
                p !== v)) {
                    if (g = Tc,
                    w = "onMouseLeave",
                    y = "onMouseEnter",
                    h = "mouse",
                    (e === "pointerout" || e === "pointerover") && (g = Cc,
                    w = "onPointerLeave",
                    y = "onPointerEnter",
                    h = "pointer"),
                    P = p == null ? d : Qn(p),
                    m = v == null ? d : Qn(v),
                    d = new g(w,h + "leave",p,n,c),
                    d.target = P,
                    d.relatedTarget = m,
                    w = null,
                    Cn(c) === l && (g = new g(y,h + "enter",v,n,c),
                    g.target = m,
                    g.relatedTarget = P,
                    w = g),
                    P = w,
                    p && v)
                        t: {
                            for (g = p,
                            y = v,
                            h = 0,
                            m = g; m; m = Bn(m))
                                h++;
                            for (m = 0,
                            w = y; w; w = Bn(w))
                                m++;
                            for (; 0 < h - m; )
                                g = Bn(g),
                                h--;
                            for (; 0 < m - h; )
                                y = Bn(y),
                                m--;
                            for (; h--; ) {
                                if (g === y || y !== null && g === y.alternate)
                                    break t;
                                g = Bn(g),
                                y = Bn(y)
                            }
                            g = null
                        }
                    else
                        g = null;
                    p !== null && Ic(f, d, p, g, !1),
                    v !== null && P !== null && Ic(f, P, v, g, !0)
                }
            }
            e: {
                if (d = l ? Qn(l) : window,
                p = d.nodeName && d.nodeName.toLowerCase(),
                p === "select" || p === "input" && d.type === "file")
                    var S = lg;
                else if (Ac(d))
                    if (Op)
                        S = dg;
                    else {
                        S = cg;
                        var T = ug
                    }
                else
                    (p = d.nodeName) && p.toLowerCase() === "input" && (d.type === "checkbox" || d.type === "radio") && (S = fg);
                if (S && (S = S(e, l))) {
                    Ap(f, S, n, c);
                    break e
                }
                T && T(e, d, l),
                e === "focusout" && (T = d._wrapperState) && T.controlled && d.type === "number" && ja(d, "number", d.value)
            }
            switch (T = l ? Qn(l) : window,
            e) {
            case "focusin":
                (Ac(T) || T.contentEditable === "true") && (Hn = T,
                Ka = l,
                Kr = null);
                break;
            case "focusout":
                Kr = Ka = Hn = null;
                break;
            case "mousedown":
                Qa = !0;
                break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
                Qa = !1,
                Dc(f, n, c);
                break;
            case "selectionchange":
                if (mg)
                    break;
            case "keydown":
            case "keyup":
                Dc(f, n, c)
            }
            var E;
            if (ru)
                e: {
                    switch (e) {
                    case "compositionstart":
                        var x = "onCompositionStart";
                        break e;
                    case "compositionend":
                        x = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        x = "onCompositionUpdate";
                        break e
                    }
                    x = void 0
                }
            else
                $n ? kp(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
            x && (Cp && n.locale !== "ko" && ($n || x !== "onCompositionStart" ? x === "onCompositionEnd" && $n && (E = Ep()) : (Xt = c,
            eu = "value"in Xt ? Xt.value : Xt.textContent,
            $n = !0)),
            T = Ro(l, x),
            0 < T.length && (x = new Ec(x,e,null,n,c),
            f.push({
                event: x,
                listeners: T
            }),
            E ? x.data = E : (E = _p(n),
            E !== null && (x.data = E)))),
            (E = rg ? ig(e, n) : og(e, n)) && (l = Ro(l, "onBeforeInput"),
            0 < l.length && (c = new Ec("onBeforeInput","beforeinput",null,n,c),
            f.push({
                event: c,
                listeners: l
            }),
            c.data = E))
        }
        Fp(f, t)
    })
}
function di(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}
function Ro(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
        var i = e
          , o = i.stateNode;
        i.tag === 5 && o !== null && (i = o,
        o = oi(e, n),
        o != null && r.unshift(di(e, o, i)),
        o = oi(e, t),
        o != null && r.push(di(e, o, i))),
        e = e.return
    }
    return r
}
function Bn(e) {
    if (e === null)
        return null;
    do
        e = e.return;
    while (e && e.tag !== 5);
    return e || null
}
function Ic(e, t, n, r, i) {
    for (var o = t._reactName, s = []; n !== null && n !== r; ) {
        var a = n
          , u = a.alternate
          , l = a.stateNode;
        if (u !== null && u === r)
            break;
        a.tag === 5 && l !== null && (a = l,
        i ? (u = oi(n, o),
        u != null && s.unshift(di(n, u, a))) : i || (u = oi(n, o),
        u != null && s.push(di(n, u, a)))),
        n = n.return
    }
    s.length !== 0 && e.push({
        event: t,
        listeners: s
    })
}
var wg = /\r\n?/g
  , Sg = /\u0000|\uFFFD/g;
function Nc(e) {
    return (typeof e == "string" ? e : "" + e).replace(wg, `
`).replace(Sg, "")
}
function Gi(e, t, n) {
    if (t = Nc(t),
    Nc(e) !== t && n)
        throw Error(O(425))
}
function Mo() {}
var Ga = null
  , Ya = null;
function Xa(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var qa = typeof setTimeout == "function" ? setTimeout : void 0
  , xg = typeof clearTimeout == "function" ? clearTimeout : void 0
  , zc = typeof Promise == "function" ? Promise : void 0
  , Pg = typeof queueMicrotask == "function" ? queueMicrotask : typeof zc < "u" ? function(e) {
    return zc.resolve(null).then(e).catch(Tg)
}
: qa;
function Tg(e) {
    setTimeout(function() {
        throw e
    })
}
function Js(e, t) {
    var n = t
      , r = 0;
    do {
        var i = n.nextSibling;
        if (e.removeChild(n),
        i && i.nodeType === 8)
            if (n = i.data,
            n === "/$") {
                if (r === 0) {
                    e.removeChild(i),
                    li(t);
                    return
                }
                r--
            } else
                n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = i
    } while (n);
    li(t)
}
function tn(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3)
            break;
        if (t === 8) {
            if (t = e.data,
            t === "$" || t === "$!" || t === "$?")
                break;
            if (t === "/$")
                return null
        }
    }
    return e
}
function Fc(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0)
                    return e;
                t--
            } else
                n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var Pr = Math.random().toString(36).slice(2)
  , vt = "__reactFiber$" + Pr
  , pi = "__reactProps$" + Pr
  , Nt = "__reactContainer$" + Pr
  , Za = "__reactEvents$" + Pr
  , Eg = "__reactListeners$" + Pr
  , Cg = "__reactHandles$" + Pr;
function Cn(e) {
    var t = e[vt];
    if (t)
        return t;
    for (var n = e.parentNode; n; ) {
        if (t = n[Nt] || n[vt]) {
            if (n = t.alternate,
            t.child !== null || n !== null && n.child !== null)
                for (e = Fc(e); e !== null; ) {
                    if (n = e[vt])
                        return n;
                    e = Fc(e)
                }
            return t
        }
        e = n,
        n = e.parentNode
    }
    return null
}
function ki(e) {
    return e = e[vt] || e[Nt],
    !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}
function Qn(e) {
    if (e.tag === 5 || e.tag === 6)
        return e.stateNode;
    throw Error(O(33))
}
function us(e) {
    return e[pi] || null
}
var Ja = []
  , Gn = -1;
function hn(e) {
    return {
        current: e
    }
}
function te(e) {
    0 > Gn || (e.current = Ja[Gn],
    Ja[Gn] = null,
    Gn--)
}
function J(e, t) {
    Gn++,
    Ja[Gn] = e.current,
    e.current = t
}
var cn = {}
  , Re = hn(cn)
  , be = hn(!1)
  , Ln = cn;
function fr(e, t) {
    var n = e.type.contextTypes;
    if (!n)
        return cn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
        return r.__reactInternalMemoizedMaskedChildContext;
    var i = {}, o;
    for (o in n)
        i[o] = t[o];
    return r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = t,
    e.__reactInternalMemoizedMaskedChildContext = i),
    i
}
function Be(e) {
    return e = e.childContextTypes,
    e != null
}
function Lo() {
    te(be),
    te(Re)
}
function bc(e, t, n) {
    if (Re.current !== cn)
        throw Error(O(168));
    J(Re, t),
    J(be, n)
}
function Bp(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes,
    typeof r.getChildContext != "function")
        return n;
    r = r.getChildContext();
    for (var i in r)
        if (!(i in t))
            throw Error(O(108, uy(e) || "Unknown", i));
    return le({}, n, r)
}
function Do(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || cn,
    Ln = Re.current,
    J(Re, e),
    J(be, be.current),
    !0
}
function Bc(e, t, n) {
    var r = e.stateNode;
    if (!r)
        throw Error(O(169));
    n ? (e = Bp(e, t, Ln),
    r.__reactInternalMemoizedMergedChildContext = e,
    te(be),
    te(Re),
    J(Re, e)) : te(be),
    J(be, n)
}
var At = null
  , cs = !1
  , ea = !1;
function Up(e) {
    At === null ? At = [e] : At.push(e)
}
function kg(e) {
    cs = !0,
    Up(e)
}
function mn() {
    if (!ea && At !== null) {
        ea = !0;
        var e = 0
          , t = Z;
        try {
            var n = At;
            for (Z = 1; e < n.length; e++) {
                var r = n[e];
                do
                    r = r(!0);
                while (r !== null)
            }
            At = null,
            cs = !1
        } catch (i) {
            throw At !== null && (At = At.slice(e + 1)),
            pp(Xl, mn),
            i
        } finally {
            Z = t,
            ea = !1
        }
    }
    return null
}
var Yn = []
  , Xn = 0
  , jo = null
  , Vo = 0
  , Ze = []
  , Je = 0
  , Dn = null
  , Rt = 1
  , Mt = "";
function Sn(e, t) {
    Yn[Xn++] = Vo,
    Yn[Xn++] = jo,
    jo = e,
    Vo = t
}
function Wp(e, t, n) {
    Ze[Je++] = Rt,
    Ze[Je++] = Mt,
    Ze[Je++] = Dn,
    Dn = e;
    var r = Rt;
    e = Mt;
    var i = 32 - ct(r) - 1;
    r &= ~(1 << i),
    n += 1;
    var o = 32 - ct(t) + i;
    if (30 < o) {
        var s = i - i % 5;
        o = (r & (1 << s) - 1).toString(32),
        r >>= s,
        i -= s,
        Rt = 1 << 32 - ct(t) + i | n << i | r,
        Mt = o + e
    } else
        Rt = 1 << o | n << i | r,
        Mt = e
}
function ou(e) {
    e.return !== null && (Sn(e, 1),
    Wp(e, 1, 0))
}
function su(e) {
    for (; e === jo; )
        jo = Yn[--Xn],
        Yn[Xn] = null,
        Vo = Yn[--Xn],
        Yn[Xn] = null;
    for (; e === Dn; )
        Dn = Ze[--Je],
        Ze[Je] = null,
        Mt = Ze[--Je],
        Ze[Je] = null,
        Rt = Ze[--Je],
        Ze[Je] = null
}
var Ke = null
  , He = null
  , ne = !1
  , ut = null;
function $p(e, t) {
    var n = et(5, null, null, 0);
    n.elementType = "DELETED",
    n.stateNode = t,
    n.return = e,
    t = e.deletions,
    t === null ? (e.deletions = [n],
    e.flags |= 16) : t.push(n)
}
function Uc(e, t) {
    switch (e.tag) {
    case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
        t !== null ? (e.stateNode = t,
        Ke = e,
        He = tn(t.firstChild),
        !0) : !1;
    case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
        t !== null ? (e.stateNode = t,
        Ke = e,
        He = null,
        !0) : !1;
    case 13:
        return t = t.nodeType !== 8 ? null : t,
        t !== null ? (n = Dn !== null ? {
            id: Rt,
            overflow: Mt
        } : null,
        e.memoizedState = {
            dehydrated: t,
            treeContext: n,
            retryLane: 1073741824
        },
        n = et(18, null, null, 0),
        n.stateNode = t,
        n.return = e,
        e.child = n,
        Ke = e,
        He = null,
        !0) : !1;
    default:
        return !1
    }
}
function el(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}
function tl(e) {
    if (ne) {
        var t = He;
        if (t) {
            var n = t;
            if (!Uc(e, t)) {
                if (el(e))
                    throw Error(O(418));
                t = tn(n.nextSibling);
                var r = Ke;
                t && Uc(e, t) ? $p(r, n) : (e.flags = e.flags & -4097 | 2,
                ne = !1,
                Ke = e)
            }
        } else {
            if (el(e))
                throw Error(O(418));
            e.flags = e.flags & -4097 | 2,
            ne = !1,
            Ke = e
        }
    }
}
function Wc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
        e = e.return;
    Ke = e
}
function Yi(e) {
    if (e !== Ke)
        return !1;
    if (!ne)
        return Wc(e),
        ne = !0,
        !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
    t = t !== "head" && t !== "body" && !Xa(e.type, e.memoizedProps)),
    t && (t = He)) {
        if (el(e))
            throw Hp(),
            Error(O(418));
        for (; t; )
            $p(e, t),
            t = tn(t.nextSibling)
    }
    if (Wc(e),
    e.tag === 13) {
        if (e = e.memoizedState,
        e = e !== null ? e.dehydrated : null,
        !e)
            throw Error(O(317));
        e: {
            for (e = e.nextSibling,
            t = 0; e; ) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            He = tn(e.nextSibling);
                            break e
                        }
                        t--
                    } else
                        n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            He = null
        }
    } else
        He = Ke ? tn(e.stateNode.nextSibling) : null;
    return !0
}
function Hp() {
    for (var e = He; e; )
        e = tn(e.nextSibling)
}
function dr() {
    He = Ke = null,
    ne = !1
}
function au(e) {
    ut === null ? ut = [e] : ut.push(e)
}
var _g = bt.ReactCurrentBatchConfig;
function at(e, t) {
    if (e && e.defaultProps) {
        t = le({}, t),
        e = e.defaultProps;
        for (var n in e)
            t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}
var Io = hn(null)
  , No = null
  , qn = null
  , lu = null;
function uu() {
    lu = qn = No = null
}
function cu(e) {
    var t = Io.current;
    te(Io),
    e._currentValue = t
}
function nl(e, t, n) {
    for (; e !== null; ) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t,
        r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
            break;
        e = e.return
    }
}
function lr(e, t) {
    No = e,
    lu = qn = null,
    e = e.dependencies,
    e !== null && e.firstContext !== null && (e.lanes & t && (Fe = !0),
    e.firstContext = null)
}
function nt(e) {
    var t = e._currentValue;
    if (lu !== e)
        if (e = {
            context: e,
            memoizedValue: t,
            next: null
        },
        qn === null) {
            if (No === null)
                throw Error(O(308));
            qn = e,
            No.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else
            qn = qn.next = e;
    return t
}
var kn = null;
function fu(e) {
    kn === null ? kn = [e] : kn.push(e)
}
function Kp(e, t, n, r) {
    var i = t.interleaved;
    return i === null ? (n.next = n,
    fu(t)) : (n.next = i.next,
    i.next = n),
    t.interleaved = n,
    zt(e, r)
}
function zt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t),
    n = e,
    e = e.return; e !== null; )
        e.childLanes |= t,
        n = e.alternate,
        n !== null && (n.childLanes |= t),
        n = e,
        e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var Kt = !1;
function du(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}
function Qp(e, t) {
    e = e.updateQueue,
    t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}
function Dt(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}
function nn(e, t, n) {
    var r = e.updateQueue;
    if (r === null)
        return null;
    if (r = r.shared,
    Y & 2) {
        var i = r.pending;
        return i === null ? t.next = t : (t.next = i.next,
        i.next = t),
        r.pending = t,
        zt(e, n)
    }
    return i = r.interleaved,
    i === null ? (t.next = t,
    fu(r)) : (t.next = i.next,
    i.next = t),
    r.interleaved = t,
    zt(e, n)
}
function ho(e, t, n) {
    if (t = t.updateQueue,
    t !== null && (t = t.shared,
    (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        ql(e, n)
    }
}
function $c(e, t) {
    var n = e.updateQueue
      , r = e.alternate;
    if (r !== null && (r = r.updateQueue,
    n === r)) {
        var i = null
          , o = null;
        if (n = n.firstBaseUpdate,
        n !== null) {
            do {
                var s = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                o === null ? i = o = s : o = o.next = s,
                n = n.next
            } while (n !== null);
            o === null ? i = o = t : o = o.next = t
        } else
            i = o = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: i,
            lastBaseUpdate: o,
            shared: r.shared,
            effects: r.effects
        },
        e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate,
    e === null ? n.firstBaseUpdate = t : e.next = t,
    n.lastBaseUpdate = t
}
function zo(e, t, n, r) {
    var i = e.updateQueue;
    Kt = !1;
    var o = i.firstBaseUpdate
      , s = i.lastBaseUpdate
      , a = i.shared.pending;
    if (a !== null) {
        i.shared.pending = null;
        var u = a
          , l = u.next;
        u.next = null,
        s === null ? o = l : s.next = l,
        s = u;
        var c = e.alternate;
        c !== null && (c = c.updateQueue,
        a = c.lastBaseUpdate,
        a !== s && (a === null ? c.firstBaseUpdate = l : a.next = l,
        c.lastBaseUpdate = u))
    }
    if (o !== null) {
        var f = i.baseState;
        s = 0,
        c = l = u = null,
        a = o;
        do {
            var d = a.lane
              , p = a.eventTime;
            if ((r & d) === d) {
                c !== null && (c = c.next = {
                    eventTime: p,
                    lane: 0,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                });
                e: {
                    var v = e
                      , g = a;
                    switch (d = t,
                    p = n,
                    g.tag) {
                    case 1:
                        if (v = g.payload,
                        typeof v == "function") {
                            f = v.call(p, f, d);
                            break e
                        }
                        f = v;
                        break e;
                    case 3:
                        v.flags = v.flags & -65537 | 128;
                    case 0:
                        if (v = g.payload,
                        d = typeof v == "function" ? v.call(p, f, d) : v,
                        d == null)
                            break e;
                        f = le({}, f, d);
                        break e;
                    case 2:
                        Kt = !0
                    }
                }
                a.callback !== null && a.lane !== 0 && (e.flags |= 64,
                d = i.effects,
                d === null ? i.effects = [a] : d.push(a))
            } else
                p = {
                    eventTime: p,
                    lane: d,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                },
                c === null ? (l = c = p,
                u = f) : c = c.next = p,
                s |= d;
            if (a = a.next,
            a === null) {
                if (a = i.shared.pending,
                a === null)
                    break;
                d = a,
                a = d.next,
                d.next = null,
                i.lastBaseUpdate = d,
                i.shared.pending = null
            }
        } while (1);
        if (c === null && (u = f),
        i.baseState = u,
        i.firstBaseUpdate = l,
        i.lastBaseUpdate = c,
        t = i.shared.interleaved,
        t !== null) {
            i = t;
            do
                s |= i.lane,
                i = i.next;
            while (i !== t)
        } else
            o === null && (i.shared.lanes = 0);
        Vn |= s,
        e.lanes = s,
        e.memoizedState = f
    }
}
function Hc(e, t, n) {
    if (e = t.effects,
    t.effects = null,
    e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t]
              , i = r.callback;
            if (i !== null) {
                if (r.callback = null,
                r = n,
                typeof i != "function")
                    throw Error(O(191, i));
                i.call(r)
            }
        }
}
var Gp = new Kd.Component().refs;
function rl(e, t, n, r) {
    t = e.memoizedState,
    n = n(r, t),
    n = n == null ? t : le({}, t, n),
    e.memoizedState = n,
    e.lanes === 0 && (e.updateQueue.baseState = n)
}
var fs = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? zn(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = Ve()
          , i = on(e)
          , o = Dt(r, i);
        o.payload = t,
        n != null && (o.callback = n),
        t = nn(e, o, i),
        t !== null && (ft(t, e, i, r),
        ho(t, e, i))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = Ve()
          , i = on(e)
          , o = Dt(r, i);
        o.tag = 1,
        o.payload = t,
        n != null && (o.callback = n),
        t = nn(e, o, i),
        t !== null && (ft(t, e, i, r),
        ho(t, e, i))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = Ve()
          , r = on(e)
          , i = Dt(n, r);
        i.tag = 2,
        t != null && (i.callback = t),
        t = nn(e, i, r),
        t !== null && (ft(t, e, r, n),
        ho(t, e, r))
    }
};
function Kc(e, t, n, r, i, o, s) {
    return e = e.stateNode,
    typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, s) : t.prototype && t.prototype.isPureReactComponent ? !ci(n, r) || !ci(i, o) : !0
}
function Yp(e, t, n) {
    var r = !1
      , i = cn
      , o = t.contextType;
    return typeof o == "object" && o !== null ? o = nt(o) : (i = Be(t) ? Ln : Re.current,
    r = t.contextTypes,
    o = (r = r != null) ? fr(e, i) : cn),
    t = new t(n,o),
    e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
    t.updater = fs,
    e.stateNode = t,
    t._reactInternals = e,
    r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = i,
    e.__reactInternalMemoizedMaskedChildContext = o),
    t
}
function Qc(e, t, n, r) {
    e = t.state,
    typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && fs.enqueueReplaceState(t, t.state, null)
}
function il(e, t, n, r) {
    var i = e.stateNode;
    i.props = n,
    i.state = e.memoizedState,
    i.refs = Gp,
    du(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? i.context = nt(o) : (o = Be(t) ? Ln : Re.current,
    i.context = fr(e, o)),
    i.state = e.memoizedState,
    o = t.getDerivedStateFromProps,
    typeof o == "function" && (rl(e, t, o, n),
    i.state = e.memoizedState),
    typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state,
    typeof i.componentWillMount == "function" && i.componentWillMount(),
    typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(),
    t !== i.state && fs.enqueueReplaceState(i, i.state, null),
    zo(e, n, i, r),
    i.state = e.memoizedState),
    typeof i.componentDidMount == "function" && (e.flags |= 4194308)
}
function Mr(e, t, n) {
    if (e = n.ref,
    e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner,
            n) {
                if (n.tag !== 1)
                    throw Error(O(309));
                var r = n.stateNode
            }
            if (!r)
                throw Error(O(147, e));
            var i = r
              , o = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(s) {
                var a = i.refs;
                a === Gp && (a = i.refs = {}),
                s === null ? delete a[o] : a[o] = s
            }
            ,
            t._stringRef = o,
            t)
        }
        if (typeof e != "string")
            throw Error(O(284));
        if (!n._owner)
            throw Error(O(290, e))
    }
    return e
}
function Xi(e, t) {
    throw e = Object.prototype.toString.call(t),
    Error(O(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}
function Gc(e) {
    var t = e._init;
    return t(e._payload)
}
function Xp(e) {
    function t(y, h) {
        if (e) {
            var m = y.deletions;
            m === null ? (y.deletions = [h],
            y.flags |= 16) : m.push(h)
        }
    }
    function n(y, h) {
        if (!e)
            return null;
        for (; h !== null; )
            t(y, h),
            h = h.sibling;
        return null
    }
    function r(y, h) {
        for (y = new Map; h !== null; )
            h.key !== null ? y.set(h.key, h) : y.set(h.index, h),
            h = h.sibling;
        return y
    }
    function i(y, h) {
        return y = sn(y, h),
        y.index = 0,
        y.sibling = null,
        y
    }
    function o(y, h, m) {
        return y.index = m,
        e ? (m = y.alternate,
        m !== null ? (m = m.index,
        m < h ? (y.flags |= 2,
        h) : m) : (y.flags |= 2,
        h)) : (y.flags |= 1048576,
        h)
    }
    function s(y) {
        return e && y.alternate === null && (y.flags |= 2),
        y
    }
    function a(y, h, m, w) {
        return h === null || h.tag !== 6 ? (h = aa(m, y.mode, w),
        h.return = y,
        h) : (h = i(h, m),
        h.return = y,
        h)
    }
    function u(y, h, m, w) {
        var S = m.type;
        return S === Wn ? c(y, h, m.props.children, w, m.key) : h !== null && (h.elementType === S || typeof S == "object" && S !== null && S.$$typeof === Ht && Gc(S) === h.type) ? (w = i(h, m.props),
        w.ref = Mr(y, h, m),
        w.return = y,
        w) : (w = So(m.type, m.key, m.props, null, y.mode, w),
        w.ref = Mr(y, h, m),
        w.return = y,
        w)
    }
    function l(y, h, m, w) {
        return h === null || h.tag !== 4 || h.stateNode.containerInfo !== m.containerInfo || h.stateNode.implementation !== m.implementation ? (h = la(m, y.mode, w),
        h.return = y,
        h) : (h = i(h, m.children || []),
        h.return = y,
        h)
    }
    function c(y, h, m, w, S) {
        return h === null || h.tag !== 7 ? (h = Mn(m, y.mode, w, S),
        h.return = y,
        h) : (h = i(h, m),
        h.return = y,
        h)
    }
    function f(y, h, m) {
        if (typeof h == "string" && h !== "" || typeof h == "number")
            return h = aa("" + h, y.mode, m),
            h.return = y,
            h;
        if (typeof h == "object" && h !== null) {
            switch (h.$$typeof) {
            case Fi:
                return m = So(h.type, h.key, h.props, null, y.mode, m),
                m.ref = Mr(y, null, h),
                m.return = y,
                m;
            case Un:
                return h = la(h, y.mode, m),
                h.return = y,
                h;
            case Ht:
                var w = h._init;
                return f(y, w(h._payload), m)
            }
            if (Nr(h) || kr(h))
                return h = Mn(h, y.mode, m, null),
                h.return = y,
                h;
            Xi(y, h)
        }
        return null
    }
    function d(y, h, m, w) {
        var S = h !== null ? h.key : null;
        if (typeof m == "string" && m !== "" || typeof m == "number")
            return S !== null ? null : a(y, h, "" + m, w);
        if (typeof m == "object" && m !== null) {
            switch (m.$$typeof) {
            case Fi:
                return m.key === S ? u(y, h, m, w) : null;
            case Un:
                return m.key === S ? l(y, h, m, w) : null;
            case Ht:
                return S = m._init,
                d(y, h, S(m._payload), w)
            }
            if (Nr(m) || kr(m))
                return S !== null ? null : c(y, h, m, w, null);
            Xi(y, m)
        }
        return null
    }
    function p(y, h, m, w, S) {
        if (typeof w == "string" && w !== "" || typeof w == "number")
            return y = y.get(m) || null,
            a(h, y, "" + w, S);
        if (typeof w == "object" && w !== null) {
            switch (w.$$typeof) {
            case Fi:
                return y = y.get(w.key === null ? m : w.key) || null,
                u(h, y, w, S);
            case Un:
                return y = y.get(w.key === null ? m : w.key) || null,
                l(h, y, w, S);
            case Ht:
                var T = w._init;
                return p(y, h, m, T(w._payload), S)
            }
            if (Nr(w) || kr(w))
                return y = y.get(m) || null,
                c(h, y, w, S, null);
            Xi(h, w)
        }
        return null
    }
    function v(y, h, m, w) {
        for (var S = null, T = null, E = h, x = h = 0, M = null; E !== null && x < m.length; x++) {
            E.index > x ? (M = E,
            E = null) : M = E.sibling;
            var A = d(y, E, m[x], w);
            if (A === null) {
                E === null && (E = M);
                break
            }
            e && E && A.alternate === null && t(y, E),
            h = o(A, h, x),
            T === null ? S = A : T.sibling = A,
            T = A,
            E = M
        }
        if (x === m.length)
            return n(y, E),
            ne && Sn(y, x),
            S;
        if (E === null) {
            for (; x < m.length; x++)
                E = f(y, m[x], w),
                E !== null && (h = o(E, h, x),
                T === null ? S = E : T.sibling = E,
                T = E);
            return ne && Sn(y, x),
            S
        }
        for (E = r(y, E); x < m.length; x++)
            M = p(E, y, x, m[x], w),
            M !== null && (e && M.alternate !== null && E.delete(M.key === null ? x : M.key),
            h = o(M, h, x),
            T === null ? S = M : T.sibling = M,
            T = M);
        return e && E.forEach(function(D) {
            return t(y, D)
        }),
        ne && Sn(y, x),
        S
    }
    function g(y, h, m, w) {
        var S = kr(m);
        if (typeof S != "function")
            throw Error(O(150));
        if (m = S.call(m),
        m == null)
            throw Error(O(151));
        for (var T = S = null, E = h, x = h = 0, M = null, A = m.next(); E !== null && !A.done; x++,
        A = m.next()) {
            E.index > x ? (M = E,
            E = null) : M = E.sibling;
            var D = d(y, E, A.value, w);
            if (D === null) {
                E === null && (E = M);
                break
            }
            e && E && D.alternate === null && t(y, E),
            h = o(D, h, x),
            T === null ? S = D : T.sibling = D,
            T = D,
            E = M
        }
        if (A.done)
            return n(y, E),
            ne && Sn(y, x),
            S;
        if (E === null) {
            for (; !A.done; x++,
            A = m.next())
                A = f(y, A.value, w),
                A !== null && (h = o(A, h, x),
                T === null ? S = A : T.sibling = A,
                T = A);
            return ne && Sn(y, x),
            S
        }
        for (E = r(y, E); !A.done; x++,
        A = m.next())
            A = p(E, y, x, A.value, w),
            A !== null && (e && A.alternate !== null && E.delete(A.key === null ? x : A.key),
            h = o(A, h, x),
            T === null ? S = A : T.sibling = A,
            T = A);
        return e && E.forEach(function(z) {
            return t(y, z)
        }),
        ne && Sn(y, x),
        S
    }
    function P(y, h, m, w) {
        if (typeof m == "object" && m !== null && m.type === Wn && m.key === null && (m = m.props.children),
        typeof m == "object" && m !== null) {
            switch (m.$$typeof) {
            case Fi:
                e: {
                    for (var S = m.key, T = h; T !== null; ) {
                        if (T.key === S) {
                            if (S = m.type,
                            S === Wn) {
                                if (T.tag === 7) {
                                    n(y, T.sibling),
                                    h = i(T, m.props.children),
                                    h.return = y,
                                    y = h;
                                    break e
                                }
                            } else if (T.elementType === S || typeof S == "object" && S !== null && S.$$typeof === Ht && Gc(S) === T.type) {
                                n(y, T.sibling),
                                h = i(T, m.props),
                                h.ref = Mr(y, T, m),
                                h.return = y,
                                y = h;
                                break e
                            }
                            n(y, T);
                            break
                        } else
                            t(y, T);
                        T = T.sibling
                    }
                    m.type === Wn ? (h = Mn(m.props.children, y.mode, w, m.key),
                    h.return = y,
                    y = h) : (w = So(m.type, m.key, m.props, null, y.mode, w),
                    w.ref = Mr(y, h, m),
                    w.return = y,
                    y = w)
                }
                return s(y);
            case Un:
                e: {
                    for (T = m.key; h !== null; ) {
                        if (h.key === T)
                            if (h.tag === 4 && h.stateNode.containerInfo === m.containerInfo && h.stateNode.implementation === m.implementation) {
                                n(y, h.sibling),
                                h = i(h, m.children || []),
                                h.return = y,
                                y = h;
                                break e
                            } else {
                                n(y, h);
                                break
                            }
                        else
                            t(y, h);
                        h = h.sibling
                    }
                    h = la(m, y.mode, w),
                    h.return = y,
                    y = h
                }
                return s(y);
            case Ht:
                return T = m._init,
                P(y, h, T(m._payload), w)
            }
            if (Nr(m))
                return v(y, h, m, w);
            if (kr(m))
                return g(y, h, m, w);
            Xi(y, m)
        }
        return typeof m == "string" && m !== "" || typeof m == "number" ? (m = "" + m,
        h !== null && h.tag === 6 ? (n(y, h.sibling),
        h = i(h, m),
        h.return = y,
        y = h) : (n(y, h),
        h = aa(m, y.mode, w),
        h.return = y,
        y = h),
        s(y)) : n(y, h)
    }
    return P
}
var pr = Xp(!0)
  , qp = Xp(!1)
  , _i = {}
  , xt = hn(_i)
  , hi = hn(_i)
  , mi = hn(_i);
function _n(e) {
    if (e === _i)
        throw Error(O(174));
    return e
}
function pu(e, t) {
    switch (J(mi, t),
    J(hi, e),
    J(xt, _i),
    e = t.nodeType,
    e) {
    case 9:
    case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ia(null, "");
        break;
    default:
        e = e === 8 ? t.parentNode : t,
        t = e.namespaceURI || null,
        e = e.tagName,
        t = Ia(t, e)
    }
    te(xt),
    J(xt, t)
}
function hr() {
    te(xt),
    te(hi),
    te(mi)
}
function Zp(e) {
    _n(mi.current);
    var t = _n(xt.current)
      , n = Ia(t, e.type);
    t !== n && (J(hi, e),
    J(xt, n))
}
function hu(e) {
    hi.current === e && (te(xt),
    te(hi))
}
var se = hn(0);
function Fo(e) {
    for (var t = e; t !== null; ) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated,
            n === null || n.data === "$?" || n.data === "$!"))
                return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128)
                return t
        } else if (t.child !== null) {
            t.child.return = t,
            t = t.child;
            continue
        }
        if (t === e)
            break;
        for (; t.sibling === null; ) {
            if (t.return === null || t.return === e)
                return null;
            t = t.return
        }
        t.sibling.return = t.return,
        t = t.sibling
    }
    return null
}
var ta = [];
function mu() {
    for (var e = 0; e < ta.length; e++)
        ta[e]._workInProgressVersionPrimary = null;
    ta.length = 0
}
var mo = bt.ReactCurrentDispatcher
  , na = bt.ReactCurrentBatchConfig
  , jn = 0
  , ae = null
  , ye = null
  , Se = null
  , bo = !1
  , Qr = !1
  , vi = 0
  , Ag = 0;
function Ce() {
    throw Error(O(321))
}
function vu(e, t) {
    if (t === null)
        return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!dt(e[n], t[n]))
            return !1;
    return !0
}
function yu(e, t, n, r, i, o) {
    if (jn = o,
    ae = t,
    t.memoizedState = null,
    t.updateQueue = null,
    t.lanes = 0,
    mo.current = e === null || e.memoizedState === null ? Lg : Dg,
    e = n(r, i),
    Qr) {
        o = 0;
        do {
            if (Qr = !1,
            vi = 0,
            25 <= o)
                throw Error(O(301));
            o += 1,
            Se = ye = null,
            t.updateQueue = null,
            mo.current = jg,
            e = n(r, i)
        } while (Qr)
    }
    if (mo.current = Bo,
    t = ye !== null && ye.next !== null,
    jn = 0,
    Se = ye = ae = null,
    bo = !1,
    t)
        throw Error(O(300));
    return e
}
function gu() {
    var e = vi !== 0;
    return vi = 0,
    e
}
function ht() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return Se === null ? ae.memoizedState = Se = e : Se = Se.next = e,
    Se
}
function rt() {
    if (ye === null) {
        var e = ae.alternate;
        e = e !== null ? e.memoizedState : null
    } else
        e = ye.next;
    var t = Se === null ? ae.memoizedState : Se.next;
    if (t !== null)
        Se = t,
        ye = e;
    else {
        if (e === null)
            throw Error(O(310));
        ye = e,
        e = {
            memoizedState: ye.memoizedState,
            baseState: ye.baseState,
            baseQueue: ye.baseQueue,
            queue: ye.queue,
            next: null
        },
        Se === null ? ae.memoizedState = Se = e : Se = Se.next = e
    }
    return Se
}
function yi(e, t) {
    return typeof t == "function" ? t(e) : t
}
function ra(e) {
    var t = rt()
      , n = t.queue;
    if (n === null)
        throw Error(O(311));
    n.lastRenderedReducer = e;
    var r = ye
      , i = r.baseQueue
      , o = n.pending;
    if (o !== null) {
        if (i !== null) {
            var s = i.next;
            i.next = o.next,
            o.next = s
        }
        r.baseQueue = i = o,
        n.pending = null
    }
    if (i !== null) {
        o = i.next,
        r = r.baseState;
        var a = s = null
          , u = null
          , l = o;
        do {
            var c = l.lane;
            if ((jn & c) === c)
                u !== null && (u = u.next = {
                    lane: 0,
                    action: l.action,
                    hasEagerState: l.hasEagerState,
                    eagerState: l.eagerState,
                    next: null
                }),
                r = l.hasEagerState ? l.eagerState : e(r, l.action);
            else {
                var f = {
                    lane: c,
                    action: l.action,
                    hasEagerState: l.hasEagerState,
                    eagerState: l.eagerState,
                    next: null
                };
                u === null ? (a = u = f,
                s = r) : u = u.next = f,
                ae.lanes |= c,
                Vn |= c
            }
            l = l.next
        } while (l !== null && l !== o);
        u === null ? s = r : u.next = a,
        dt(r, t.memoizedState) || (Fe = !0),
        t.memoizedState = r,
        t.baseState = s,
        t.baseQueue = u,
        n.lastRenderedState = r
    }
    if (e = n.interleaved,
    e !== null) {
        i = e;
        do
            o = i.lane,
            ae.lanes |= o,
            Vn |= o,
            i = i.next;
        while (i !== e)
    } else
        i === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}
function ia(e) {
    var t = rt()
      , n = t.queue;
    if (n === null)
        throw Error(O(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch
      , i = n.pending
      , o = t.memoizedState;
    if (i !== null) {
        n.pending = null;
        var s = i = i.next;
        do
            o = e(o, s.action),
            s = s.next;
        while (s !== i);
        dt(o, t.memoizedState) || (Fe = !0),
        t.memoizedState = o,
        t.baseQueue === null && (t.baseState = o),
        n.lastRenderedState = o
    }
    return [o, r]
}
function Jp() {}
function eh(e, t) {
    var n = ae
      , r = rt()
      , i = t()
      , o = !dt(r.memoizedState, i);
    if (o && (r.memoizedState = i,
    Fe = !0),
    r = r.queue,
    wu(rh.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || o || Se !== null && Se.memoizedState.tag & 1) {
        if (n.flags |= 2048,
        gi(9, nh.bind(null, n, r, i, t), void 0, null),
        xe === null)
            throw Error(O(349));
        jn & 30 || th(n, t, i)
    }
    return i
}
function th(e, t, n) {
    e.flags |= 16384,
    e = {
        getSnapshot: t,
        value: n
    },
    t = ae.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    ae.updateQueue = t,
    t.stores = [e]) : (n = t.stores,
    n === null ? t.stores = [e] : n.push(e))
}
function nh(e, t, n, r) {
    t.value = n,
    t.getSnapshot = r,
    ih(t) && oh(e)
}
function rh(e, t, n) {
    return n(function() {
        ih(t) && oh(e)
    })
}
function ih(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !dt(e, n)
    } catch {
        return !0
    }
}
function oh(e) {
    var t = zt(e, 1);
    t !== null && ft(t, e, 1, -1)
}
function Yc(e) {
    var t = ht();
    return typeof e == "function" && (e = e()),
    t.memoizedState = t.baseState = e,
    e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: yi,
        lastRenderedState: e
    },
    t.queue = e,
    e = e.dispatch = Mg.bind(null, ae, e),
    [t.memoizedState, e]
}
function gi(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    },
    t = ae.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    ae.updateQueue = t,
    t.lastEffect = e.next = e) : (n = t.lastEffect,
    n === null ? t.lastEffect = e.next = e : (r = n.next,
    n.next = e,
    e.next = r,
    t.lastEffect = e)),
    e
}
function sh() {
    return rt().memoizedState
}
function vo(e, t, n, r) {
    var i = ht();
    ae.flags |= e,
    i.memoizedState = gi(1 | t, n, void 0, r === void 0 ? null : r)
}
function ds(e, t, n, r) {
    var i = rt();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (ye !== null) {
        var s = ye.memoizedState;
        if (o = s.destroy,
        r !== null && vu(r, s.deps)) {
            i.memoizedState = gi(t, n, o, r);
            return
        }
    }
    ae.flags |= e,
    i.memoizedState = gi(1 | t, n, o, r)
}
function Xc(e, t) {
    return vo(8390656, 8, e, t)
}
function wu(e, t) {
    return ds(2048, 8, e, t)
}
function ah(e, t) {
    return ds(4, 2, e, t)
}
function lh(e, t) {
    return ds(4, 4, e, t)
}
function uh(e, t) {
    if (typeof t == "function")
        return e = e(),
        t(e),
        function() {
            t(null)
        }
        ;
    if (t != null)
        return e = e(),
        t.current = e,
        function() {
            t.current = null
        }
}
function ch(e, t, n) {
    return n = n != null ? n.concat([e]) : null,
    ds(4, 4, uh.bind(null, t, e), n)
}
function Su() {}
function fh(e, t) {
    var n = rt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && vu(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
    e)
}
function dh(e, t) {
    var n = rt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && vu(t, r[1]) ? r[0] : (e = e(),
    n.memoizedState = [e, t],
    e)
}
function ph(e, t, n) {
    return jn & 21 ? (dt(n, t) || (n = vp(),
    ae.lanes |= n,
    Vn |= n,
    e.baseState = !0),
    t) : (e.baseState && (e.baseState = !1,
    Fe = !0),
    e.memoizedState = n)
}
function Og(e, t) {
    var n = Z;
    Z = n !== 0 && 4 > n ? n : 4,
    e(!0);
    var r = na.transition;
    na.transition = {};
    try {
        e(!1),
        t()
    } finally {
        Z = n,
        na.transition = r
    }
}
function hh() {
    return rt().memoizedState
}
function Rg(e, t, n) {
    var r = on(e);
    if (n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    },
    mh(e))
        vh(t, n);
    else if (n = Kp(e, t, n, r),
    n !== null) {
        var i = Ve();
        ft(n, e, r, i),
        yh(n, t, r)
    }
}
function Mg(e, t, n) {
    var r = on(e)
      , i = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    };
    if (mh(e))
        vh(t, i);
    else {
        var o = e.alternate;
        if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer,
        o !== null))
            try {
                var s = t.lastRenderedState
                  , a = o(s, n);
                if (i.hasEagerState = !0,
                i.eagerState = a,
                dt(a, s)) {
                    var u = t.interleaved;
                    u === null ? (i.next = i,
                    fu(t)) : (i.next = u.next,
                    u.next = i),
                    t.interleaved = i;
                    return
                }
            } catch {} finally {}
        n = Kp(e, t, i, r),
        n !== null && (i = Ve(),
        ft(n, e, r, i),
        yh(n, t, r))
    }
}
function mh(e) {
    var t = e.alternate;
    return e === ae || t !== null && t === ae
}
function vh(e, t) {
    Qr = bo = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next,
    n.next = t),
    e.pending = t
}
function yh(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        ql(e, n)
    }
}
var Bo = {
    readContext: nt,
    useCallback: Ce,
    useContext: Ce,
    useEffect: Ce,
    useImperativeHandle: Ce,
    useInsertionEffect: Ce,
    useLayoutEffect: Ce,
    useMemo: Ce,
    useReducer: Ce,
    useRef: Ce,
    useState: Ce,
    useDebugValue: Ce,
    useDeferredValue: Ce,
    useTransition: Ce,
    useMutableSource: Ce,
    useSyncExternalStore: Ce,
    useId: Ce,
    unstable_isNewReconciler: !1
}
  , Lg = {
    readContext: nt,
    useCallback: function(e, t) {
        return ht().memoizedState = [e, t === void 0 ? null : t],
        e
    },
    useContext: nt,
    useEffect: Xc,
    useImperativeHandle: function(e, t, n) {
        return n = n != null ? n.concat([e]) : null,
        vo(4194308, 4, uh.bind(null, t, e), n)
    },
    useLayoutEffect: function(e, t) {
        return vo(4194308, 4, e, t)
    },
    useInsertionEffect: function(e, t) {
        return vo(4, 2, e, t)
    },
    useMemo: function(e, t) {
        var n = ht();
        return t = t === void 0 ? null : t,
        e = e(),
        n.memoizedState = [e, t],
        e
    },
    useReducer: function(e, t, n) {
        var r = ht();
        return t = n !== void 0 ? n(t) : t,
        r.memoizedState = r.baseState = t,
        e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t
        },
        r.queue = e,
        e = e.dispatch = Rg.bind(null, ae, e),
        [r.memoizedState, e]
    },
    useRef: function(e) {
        var t = ht();
        return e = {
            current: e
        },
        t.memoizedState = e
    },
    useState: Yc,
    useDebugValue: Su,
    useDeferredValue: function(e) {
        return ht().memoizedState = e
    },
    useTransition: function() {
        var e = Yc(!1)
          , t = e[0];
        return e = Og.bind(null, e[1]),
        ht().memoizedState = e,
        [t, e]
    },
    useMutableSource: function() {},
    useSyncExternalStore: function(e, t, n) {
        var r = ae
          , i = ht();
        if (ne) {
            if (n === void 0)
                throw Error(O(407));
            n = n()
        } else {
            if (n = t(),
            xe === null)
                throw Error(O(349));
            jn & 30 || th(r, t, n)
        }
        i.memoizedState = n;
        var o = {
            value: n,
            getSnapshot: t
        };
        return i.queue = o,
        Xc(rh.bind(null, r, o, e), [e]),
        r.flags |= 2048,
        gi(9, nh.bind(null, r, o, n, t), void 0, null),
        n
    },
    useId: function() {
        var e = ht()
          , t = xe.identifierPrefix;
        if (ne) {
            var n = Mt
              , r = Rt;
            n = (r & ~(1 << 32 - ct(r) - 1)).toString(32) + n,
            t = ":" + t + "R" + n,
            n = vi++,
            0 < n && (t += "H" + n.toString(32)),
            t += ":"
        } else
            n = Ag++,
            t = ":" + t + "r" + n.toString(32) + ":";
        return e.memoizedState = t
    },
    unstable_isNewReconciler: !1
}
  , Dg = {
    readContext: nt,
    useCallback: fh,
    useContext: nt,
    useEffect: wu,
    useImperativeHandle: ch,
    useInsertionEffect: ah,
    useLayoutEffect: lh,
    useMemo: dh,
    useReducer: ra,
    useRef: sh,
    useState: function() {
        return ra(yi)
    },
    useDebugValue: Su,
    useDeferredValue: function(e) {
        var t = rt();
        return ph(t, ye.memoizedState, e)
    },
    useTransition: function() {
        var e = ra(yi)[0]
          , t = rt().memoizedState;
        return [e, t]
    },
    useMutableSource: Jp,
    useSyncExternalStore: eh,
    useId: hh,
    unstable_isNewReconciler: !1
}
  , jg = {
    readContext: nt,
    useCallback: fh,
    useContext: nt,
    useEffect: wu,
    useImperativeHandle: ch,
    useInsertionEffect: ah,
    useLayoutEffect: lh,
    useMemo: dh,
    useReducer: ia,
    useRef: sh,
    useState: function() {
        return ia(yi)
    },
    useDebugValue: Su,
    useDeferredValue: function(e) {
        var t = rt();
        return ye === null ? t.memoizedState = e : ph(t, ye.memoizedState, e)
    },
    useTransition: function() {
        var e = ia(yi)[0]
          , t = rt().memoizedState;
        return [e, t]
    },
    useMutableSource: Jp,
    useSyncExternalStore: eh,
    useId: hh,
    unstable_isNewReconciler: !1
};
function mr(e, t) {
    try {
        var n = ""
          , r = t;
        do
            n += ly(r),
            r = r.return;
        while (r);
        var i = n
    } catch (o) {
        i = `
Error generating stack: ` + o.message + `
` + o.stack
    }
    return {
        value: e,
        source: t,
        stack: i,
        digest: null
    }
}
function oa(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ?? null,
        digest: t ?? null
    }
}
function ol(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var Vg = typeof WeakMap == "function" ? WeakMap : Map;
function gh(e, t, n) {
    n = Dt(-1, n),
    n.tag = 3,
    n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        Wo || (Wo = !0,
        ml = r),
        ol(e, t)
    }
    ,
    n
}
function wh(e, t, n) {
    n = Dt(-1, n),
    n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var i = t.value;
        n.payload = function() {
            return r(i)
        }
        ,
        n.callback = function() {
            ol(e, t)
        }
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
        ol(e, t),
        typeof r != "function" && (rn === null ? rn = new Set([this]) : rn.add(this));
        var s = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: s !== null ? s : ""
        })
    }
    ),
    n
}
function qc(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new Vg;
        var i = new Set;
        r.set(t, i)
    } else
        i = r.get(t),
        i === void 0 && (i = new Set,
        r.set(t, i));
    i.has(n) || (i.add(n),
    e = Yg.bind(null, e, t, n),
    t.then(e, e))
}
function Zc(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState,
        t = t !== null ? t.dehydrated !== null : !0),
        t)
            return e;
        e = e.return
    } while (e !== null);
    return null
}
function Jc(e, t, n, r, i) {
    return e.mode & 1 ? (e.flags |= 65536,
    e.lanes = i,
    e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
    n.flags |= 131072,
    n.flags &= -52805,
    n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Dt(-1, 1),
    t.tag = 2,
    nn(n, t, 1))),
    n.lanes |= 1),
    e)
}
var Ig = bt.ReactCurrentOwner
  , Fe = !1;
function je(e, t, n, r) {
    t.child = e === null ? qp(t, null, n, r) : pr(t, e.child, n, r)
}
function ef(e, t, n, r, i) {
    n = n.render;
    var o = t.ref;
    return lr(t, i),
    r = yu(e, t, n, r, o, i),
    n = gu(),
    e !== null && !Fe ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~i,
    Ft(e, t, i)) : (ne && n && ou(t),
    t.flags |= 1,
    je(e, t, r, i),
    t.child)
}
function tf(e, t, n, r, i) {
    if (e === null) {
        var o = n.type;
        return typeof o == "function" && !Au(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
        t.type = o,
        Sh(e, t, o, r, i)) : (e = So(n.type, null, r, t, t.mode, i),
        e.ref = t.ref,
        e.return = t,
        t.child = e)
    }
    if (o = e.child,
    !(e.lanes & i)) {
        var s = o.memoizedProps;
        if (n = n.compare,
        n = n !== null ? n : ci,
        n(s, r) && e.ref === t.ref)
            return Ft(e, t, i)
    }
    return t.flags |= 1,
    e = sn(o, r),
    e.ref = t.ref,
    e.return = t,
    t.child = e
}
function Sh(e, t, n, r, i) {
    if (e !== null) {
        var o = e.memoizedProps;
        if (ci(o, r) && e.ref === t.ref)
            if (Fe = !1,
            t.pendingProps = r = o,
            (e.lanes & i) !== 0)
                e.flags & 131072 && (Fe = !0);
            else
                return t.lanes = e.lanes,
                Ft(e, t, i)
    }
    return sl(e, t, n, r, i)
}
function xh(e, t, n) {
    var r = t.pendingProps
      , i = r.children
      , o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1))
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            J(Jn, We),
            We |= n;
        else {
            if (!(n & 1073741824))
                return e = o !== null ? o.baseLanes | n : n,
                t.lanes = t.childLanes = 1073741824,
                t.memoizedState = {
                    baseLanes: e,
                    cachePool: null,
                    transitions: null
                },
                t.updateQueue = null,
                J(Jn, We),
                We |= e,
                null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            r = o !== null ? o.baseLanes : n,
            J(Jn, We),
            We |= r
        }
    else
        o !== null ? (r = o.baseLanes | n,
        t.memoizedState = null) : r = n,
        J(Jn, We),
        We |= r;
    return je(e, t, i, n),
    t.child
}
function Ph(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
    t.flags |= 2097152)
}
function sl(e, t, n, r, i) {
    var o = Be(n) ? Ln : Re.current;
    return o = fr(t, o),
    lr(t, i),
    n = yu(e, t, n, r, o, i),
    r = gu(),
    e !== null && !Fe ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~i,
    Ft(e, t, i)) : (ne && r && ou(t),
    t.flags |= 1,
    je(e, t, n, i),
    t.child)
}
function nf(e, t, n, r, i) {
    if (Be(n)) {
        var o = !0;
        Do(t)
    } else
        o = !1;
    if (lr(t, i),
    t.stateNode === null)
        yo(e, t),
        Yp(t, n, r),
        il(t, n, r, i),
        r = !0;
    else if (e === null) {
        var s = t.stateNode
          , a = t.memoizedProps;
        s.props = a;
        var u = s.context
          , l = n.contextType;
        typeof l == "object" && l !== null ? l = nt(l) : (l = Be(n) ? Ln : Re.current,
        l = fr(t, l));
        var c = n.getDerivedStateFromProps
          , f = typeof c == "function" || typeof s.getSnapshotBeforeUpdate == "function";
        f || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (a !== r || u !== l) && Qc(t, s, r, l),
        Kt = !1;
        var d = t.memoizedState;
        s.state = d,
        zo(t, r, s, i),
        u = t.memoizedState,
        a !== r || d !== u || be.current || Kt ? (typeof c == "function" && (rl(t, n, c, r),
        u = t.memoizedState),
        (a = Kt || Kc(t, n, a, r, d, u, l)) ? (f || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(),
        typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()),
        typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
        t.memoizedProps = r,
        t.memoizedState = u),
        s.props = r,
        s.state = u,
        s.context = l,
        r = a) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
        r = !1)
    } else {
        s = t.stateNode,
        Qp(e, t),
        a = t.memoizedProps,
        l = t.type === t.elementType ? a : at(t.type, a),
        s.props = l,
        f = t.pendingProps,
        d = s.context,
        u = n.contextType,
        typeof u == "object" && u !== null ? u = nt(u) : (u = Be(n) ? Ln : Re.current,
        u = fr(t, u));
        var p = n.getDerivedStateFromProps;
        (c = typeof p == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (a !== f || d !== u) && Qc(t, s, r, u),
        Kt = !1,
        d = t.memoizedState,
        s.state = d,
        zo(t, r, s, i);
        var v = t.memoizedState;
        a !== f || d !== v || be.current || Kt ? (typeof p == "function" && (rl(t, n, p, r),
        v = t.memoizedState),
        (l = Kt || Kc(t, n, l, r, d, v, u) || !1) ? (c || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(r, v, u),
        typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(r, v, u)),
        typeof s.componentDidUpdate == "function" && (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || a === e.memoizedProps && d === e.memoizedState || (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024),
        t.memoizedProps = r,
        t.memoizedState = v),
        s.props = r,
        s.state = v,
        s.context = u,
        r = l) : (typeof s.componentDidUpdate != "function" || a === e.memoizedProps && d === e.memoizedState || (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024),
        r = !1)
    }
    return al(e, t, n, r, o, i)
}
function al(e, t, n, r, i, o) {
    Ph(e, t);
    var s = (t.flags & 128) !== 0;
    if (!r && !s)
        return i && Bc(t, n, !1),
        Ft(e, t, o);
    r = t.stateNode,
    Ig.current = t;
    var a = s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1,
    e !== null && s ? (t.child = pr(t, e.child, null, o),
    t.child = pr(t, null, a, o)) : je(e, t, a, o),
    t.memoizedState = r.state,
    i && Bc(t, n, !0),
    t.child
}
function Th(e) {
    var t = e.stateNode;
    t.pendingContext ? bc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && bc(e, t.context, !1),
    pu(e, t.containerInfo)
}
function rf(e, t, n, r, i) {
    return dr(),
    au(i),
    t.flags |= 256,
    je(e, t, n, r),
    t.child
}
var ll = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};
function ul(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}
function Eh(e, t, n) {
    var r = t.pendingProps, i = se.current, o = !1, s = (t.flags & 128) !== 0, a;
    if ((a = s) || (a = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0),
    a ? (o = !0,
    t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1),
    J(se, i & 1),
    e === null)
        return tl(t),
        e = t.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
        null) : (s = r.children,
        e = r.fallback,
        o ? (r = t.mode,
        o = t.child,
        s = {
            mode: "hidden",
            children: s
        },
        !(r & 1) && o !== null ? (o.childLanes = 0,
        o.pendingProps = s) : o = ms(s, r, 0, null),
        e = Mn(e, r, n, null),
        o.return = t,
        e.return = t,
        o.sibling = e,
        t.child = o,
        t.child.memoizedState = ul(n),
        t.memoizedState = ll,
        e) : xu(t, s));
    if (i = e.memoizedState,
    i !== null && (a = i.dehydrated,
    a !== null))
        return Ng(e, t, s, r, a, i, n);
    if (o) {
        o = r.fallback,
        s = t.mode,
        i = e.child,
        a = i.sibling;
        var u = {
            mode: "hidden",
            children: r.children
        };
        return !(s & 1) && t.child !== i ? (r = t.child,
        r.childLanes = 0,
        r.pendingProps = u,
        t.deletions = null) : (r = sn(i, u),
        r.subtreeFlags = i.subtreeFlags & 14680064),
        a !== null ? o = sn(a, o) : (o = Mn(o, s, n, null),
        o.flags |= 2),
        o.return = t,
        r.return = t,
        r.sibling = o,
        t.child = r,
        r = o,
        o = t.child,
        s = e.child.memoizedState,
        s = s === null ? ul(n) : {
            baseLanes: s.baseLanes | n,
            cachePool: null,
            transitions: s.transitions
        },
        o.memoizedState = s,
        o.childLanes = e.childLanes & ~n,
        t.memoizedState = ll,
        r
    }
    return o = e.child,
    e = o.sibling,
    r = sn(o, {
        mode: "visible",
        children: r.children
    }),
    !(t.mode & 1) && (r.lanes = n),
    r.return = t,
    r.sibling = null,
    e !== null && (n = t.deletions,
    n === null ? (t.deletions = [e],
    t.flags |= 16) : n.push(e)),
    t.child = r,
    t.memoizedState = null,
    r
}
function xu(e, t) {
    return t = ms({
        mode: "visible",
        children: t
    }, e.mode, 0, null),
    t.return = e,
    e.child = t
}
function qi(e, t, n, r) {
    return r !== null && au(r),
    pr(t, e.child, null, n),
    e = xu(t, t.pendingProps.children),
    e.flags |= 2,
    t.memoizedState = null,
    e
}
function Ng(e, t, n, r, i, o, s) {
    if (n)
        return t.flags & 256 ? (t.flags &= -257,
        r = oa(Error(O(422))),
        qi(e, t, s, r)) : t.memoizedState !== null ? (t.child = e.child,
        t.flags |= 128,
        null) : (o = r.fallback,
        i = t.mode,
        r = ms({
            mode: "visible",
            children: r.children
        }, i, 0, null),
        o = Mn(o, i, s, null),
        o.flags |= 2,
        r.return = t,
        o.return = t,
        r.sibling = o,
        t.child = r,
        t.mode & 1 && pr(t, e.child, null, s),
        t.child.memoizedState = ul(s),
        t.memoizedState = ll,
        o);
    if (!(t.mode & 1))
        return qi(e, t, s, null);
    if (i.data === "$!") {
        if (r = i.nextSibling && i.nextSibling.dataset,
        r)
            var a = r.dgst;
        return r = a,
        o = Error(O(419)),
        r = oa(o, r, void 0),
        qi(e, t, s, r)
    }
    if (a = (s & e.childLanes) !== 0,
    Fe || a) {
        if (r = xe,
        r !== null) {
            switch (s & -s) {
            case 4:
                i = 2;
                break;
            case 16:
                i = 8;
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
                i = 32;
                break;
            case 536870912:
                i = 268435456;
                break;
            default:
                i = 0
            }
            i = i & (r.suspendedLanes | s) ? 0 : i,
            i !== 0 && i !== o.retryLane && (o.retryLane = i,
            zt(e, i),
            ft(r, e, i, -1))
        }
        return _u(),
        r = oa(Error(O(421))),
        qi(e, t, s, r)
    }
    return i.data === "$?" ? (t.flags |= 128,
    t.child = e.child,
    t = Xg.bind(null, e),
    i._reactRetry = t,
    null) : (e = o.treeContext,
    He = tn(i.nextSibling),
    Ke = t,
    ne = !0,
    ut = null,
    e !== null && (Ze[Je++] = Rt,
    Ze[Je++] = Mt,
    Ze[Je++] = Dn,
    Rt = e.id,
    Mt = e.overflow,
    Dn = t),
    t = xu(t, r.children),
    t.flags |= 4096,
    t)
}
function of(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t),
    nl(e.return, t, n)
}
function sa(e, t, n, r, i) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: i
    } : (o.isBackwards = t,
    o.rendering = null,
    o.renderingStartTime = 0,
    o.last = r,
    o.tail = n,
    o.tailMode = i)
}
function Ch(e, t, n) {
    var r = t.pendingProps
      , i = r.revealOrder
      , o = r.tail;
    if (je(e, t, r.children, n),
    r = se.current,
    r & 2)
        r = r & 1 | 2,
        t.flags |= 128;
    else {
        if (e !== null && e.flags & 128)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && of(e, n, t);
                else if (e.tag === 19)
                    of(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        r &= 1
    }
    if (J(se, r),
    !(t.mode & 1))
        t.memoizedState = null;
    else
        switch (i) {
        case "forwards":
            for (n = t.child,
            i = null; n !== null; )
                e = n.alternate,
                e !== null && Fo(e) === null && (i = n),
                n = n.sibling;
            n = i,
            n === null ? (i = t.child,
            t.child = null) : (i = n.sibling,
            n.sibling = null),
            sa(t, !1, i, n, o);
            break;
        case "backwards":
            for (n = null,
            i = t.child,
            t.child = null; i !== null; ) {
                if (e = i.alternate,
                e !== null && Fo(e) === null) {
                    t.child = i;
                    break
                }
                e = i.sibling,
                i.sibling = n,
                n = i,
                i = e
            }
            sa(t, !0, n, null, o);
            break;
        case "together":
            sa(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
        }
    return t.child
}
function yo(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null,
    t.alternate = null,
    t.flags |= 2)
}
function Ft(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies),
    Vn |= t.lanes,
    !(n & t.childLanes))
        return null;
    if (e !== null && t.child !== e.child)
        throw Error(O(153));
    if (t.child !== null) {
        for (e = t.child,
        n = sn(e, e.pendingProps),
        t.child = n,
        n.return = t; e.sibling !== null; )
            e = e.sibling,
            n = n.sibling = sn(e, e.pendingProps),
            n.return = t;
        n.sibling = null
    }
    return t.child
}
function zg(e, t, n) {
    switch (t.tag) {
    case 3:
        Th(t),
        dr();
        break;
    case 5:
        Zp(t);
        break;
    case 1:
        Be(t.type) && Do(t);
        break;
    case 4:
        pu(t, t.stateNode.containerInfo);
        break;
    case 10:
        var r = t.type._context
          , i = t.memoizedProps.value;
        J(Io, r._currentValue),
        r._currentValue = i;
        break;
    case 13:
        if (r = t.memoizedState,
        r !== null)
            return r.dehydrated !== null ? (J(se, se.current & 1),
            t.flags |= 128,
            null) : n & t.child.childLanes ? Eh(e, t, n) : (J(se, se.current & 1),
            e = Ft(e, t, n),
            e !== null ? e.sibling : null);
        J(se, se.current & 1);
        break;
    case 19:
        if (r = (n & t.childLanes) !== 0,
        e.flags & 128) {
            if (r)
                return Ch(e, t, n);
            t.flags |= 128
        }
        if (i = t.memoizedState,
        i !== null && (i.rendering = null,
        i.tail = null,
        i.lastEffect = null),
        J(se, se.current),
        r)
            break;
        return null;
    case 22:
    case 23:
        return t.lanes = 0,
        xh(e, t, n)
    }
    return Ft(e, t, n)
}
var kh, cl, _h, Ah;
kh = function(e, t) {
    for (var n = t.child; n !== null; ) {
        if (n.tag === 5 || n.tag === 6)
            e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n,
            n = n.child;
            continue
        }
        if (n === t)
            break;
        for (; n.sibling === null; ) {
            if (n.return === null || n.return === t)
                return;
            n = n.return
        }
        n.sibling.return = n.return,
        n = n.sibling
    }
}
;
cl = function() {}
;
_h = function(e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
        e = t.stateNode,
        _n(xt.current);
        var o = null;
        switch (n) {
        case "input":
            i = La(e, i),
            r = La(e, r),
            o = [];
            break;
        case "select":
            i = le({}, i, {
                value: void 0
            }),
            r = le({}, r, {
                value: void 0
            }),
            o = [];
            break;
        case "textarea":
            i = Va(e, i),
            r = Va(e, r),
            o = [];
            break;
        default:
            typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Mo)
        }
        Na(n, r);
        var s;
        n = null;
        for (l in i)
            if (!r.hasOwnProperty(l) && i.hasOwnProperty(l) && i[l] != null)
                if (l === "style") {
                    var a = i[l];
                    for (s in a)
                        a.hasOwnProperty(s) && (n || (n = {}),
                        n[s] = "")
                } else
                    l !== "dangerouslySetInnerHTML" && l !== "children" && l !== "suppressContentEditableWarning" && l !== "suppressHydrationWarning" && l !== "autoFocus" && (ri.hasOwnProperty(l) ? o || (o = []) : (o = o || []).push(l, null));
        for (l in r) {
            var u = r[l];
            if (a = i != null ? i[l] : void 0,
            r.hasOwnProperty(l) && u !== a && (u != null || a != null))
                if (l === "style")
                    if (a) {
                        for (s in a)
                            !a.hasOwnProperty(s) || u && u.hasOwnProperty(s) || (n || (n = {}),
                            n[s] = "");
                        for (s in u)
                            u.hasOwnProperty(s) && a[s] !== u[s] && (n || (n = {}),
                            n[s] = u[s])
                    } else
                        n || (o || (o = []),
                        o.push(l, n)),
                        n = u;
                else
                    l === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0,
                    a = a ? a.__html : void 0,
                    u != null && a !== u && (o = o || []).push(l, u)) : l === "children" ? typeof u != "string" && typeof u != "number" || (o = o || []).push(l, "" + u) : l !== "suppressContentEditableWarning" && l !== "suppressHydrationWarning" && (ri.hasOwnProperty(l) ? (u != null && l === "onScroll" && ee("scroll", e),
                    o || a === u || (o = [])) : (o = o || []).push(l, u))
        }
        n && (o = o || []).push("style", n);
        var l = o;
        (t.updateQueue = l) && (t.flags |= 4)
    }
}
;
Ah = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
}
;
function Lr(e, t) {
    if (!ne)
        switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null; )
                t.alternate !== null && (n = t),
                t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null; )
                n.alternate !== null && (r = n),
                n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
        }
}
function ke(e) {
    var t = e.alternate !== null && e.alternate.child === e.child
      , n = 0
      , r = 0;
    if (t)
        for (var i = e.child; i !== null; )
            n |= i.lanes | i.childLanes,
            r |= i.subtreeFlags & 14680064,
            r |= i.flags & 14680064,
            i.return = e,
            i = i.sibling;
    else
        for (i = e.child; i !== null; )
            n |= i.lanes | i.childLanes,
            r |= i.subtreeFlags,
            r |= i.flags,
            i.return = e,
            i = i.sibling;
    return e.subtreeFlags |= r,
    e.childLanes = n,
    t
}
function Fg(e, t, n) {
    var r = t.pendingProps;
    switch (su(t),
    t.tag) {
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
        return ke(t),
        null;
    case 1:
        return Be(t.type) && Lo(),
        ke(t),
        null;
    case 3:
        return r = t.stateNode,
        hr(),
        te(be),
        te(Re),
        mu(),
        r.pendingContext && (r.context = r.pendingContext,
        r.pendingContext = null),
        (e === null || e.child === null) && (Yi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
        ut !== null && (gl(ut),
        ut = null))),
        cl(e, t),
        ke(t),
        null;
    case 5:
        hu(t);
        var i = _n(mi.current);
        if (n = t.type,
        e !== null && t.stateNode != null)
            _h(e, t, n, r, i),
            e.ref !== t.ref && (t.flags |= 512,
            t.flags |= 2097152);
        else {
            if (!r) {
                if (t.stateNode === null)
                    throw Error(O(166));
                return ke(t),
                null
            }
            if (e = _n(xt.current),
            Yi(t)) {
                r = t.stateNode,
                n = t.type;
                var o = t.memoizedProps;
                switch (r[vt] = t,
                r[pi] = o,
                e = (t.mode & 1) !== 0,
                n) {
                case "dialog":
                    ee("cancel", r),
                    ee("close", r);
                    break;
                case "iframe":
                case "object":
                case "embed":
                    ee("load", r);
                    break;
                case "video":
                case "audio":
                    for (i = 0; i < Fr.length; i++)
                        ee(Fr[i], r);
                    break;
                case "source":
                    ee("error", r);
                    break;
                case "img":
                case "image":
                case "link":
                    ee("error", r),
                    ee("load", r);
                    break;
                case "details":
                    ee("toggle", r);
                    break;
                case "input":
                    pc(r, o),
                    ee("invalid", r);
                    break;
                case "select":
                    r._wrapperState = {
                        wasMultiple: !!o.multiple
                    },
                    ee("invalid", r);
                    break;
                case "textarea":
                    mc(r, o),
                    ee("invalid", r)
                }
                Na(n, o),
                i = null;
                for (var s in o)
                    if (o.hasOwnProperty(s)) {
                        var a = o[s];
                        s === "children" ? typeof a == "string" ? r.textContent !== a && (o.suppressHydrationWarning !== !0 && Gi(r.textContent, a, e),
                        i = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (o.suppressHydrationWarning !== !0 && Gi(r.textContent, a, e),
                        i = ["children", "" + a]) : ri.hasOwnProperty(s) && a != null && s === "onScroll" && ee("scroll", r)
                    }
                switch (n) {
                case "input":
                    bi(r),
                    hc(r, o, !0);
                    break;
                case "textarea":
                    bi(r),
                    vc(r);
                    break;
                case "select":
                case "option":
                    break;
                default:
                    typeof o.onClick == "function" && (r.onclick = Mo)
                }
                r = i,
                t.updateQueue = r,
                r !== null && (t.flags |= 4)
            } else {
                s = i.nodeType === 9 ? i : i.ownerDocument,
                e === "http://www.w3.org/1999/xhtml" && (e = tp(n)),
                e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = s.createElement("div"),
                e.innerHTML = "<script><\/script>",
                e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = s.createElement(n, {
                    is: r.is
                }) : (e = s.createElement(n),
                n === "select" && (s = e,
                r.multiple ? s.multiple = !0 : r.size && (s.size = r.size))) : e = s.createElementNS(e, n),
                e[vt] = t,
                e[pi] = r,
                kh(e, t, !1, !1),
                t.stateNode = e;
                e: {
                    switch (s = za(n, r),
                    n) {
                    case "dialog":
                        ee("cancel", e),
                        ee("close", e),
                        i = r;
                        break;
                    case "iframe":
                    case "object":
                    case "embed":
                        ee("load", e),
                        i = r;
                        break;
                    case "video":
                    case "audio":
                        for (i = 0; i < Fr.length; i++)
                            ee(Fr[i], e);
                        i = r;
                        break;
                    case "source":
                        ee("error", e),
                        i = r;
                        break;
                    case "img":
                    case "image":
                    case "link":
                        ee("error", e),
                        ee("load", e),
                        i = r;
                        break;
                    case "details":
                        ee("toggle", e),
                        i = r;
                        break;
                    case "input":
                        pc(e, r),
                        i = La(e, r),
                        ee("invalid", e);
                        break;
                    case "option":
                        i = r;
                        break;
                    case "select":
                        e._wrapperState = {
                            wasMultiple: !!r.multiple
                        },
                        i = le({}, r, {
                            value: void 0
                        }),
                        ee("invalid", e);
                        break;
                    case "textarea":
                        mc(e, r),
                        i = Va(e, r),
                        ee("invalid", e);
                        break;
                    default:
                        i = r
                    }
                    Na(n, i),
                    a = i;
                    for (o in a)
                        if (a.hasOwnProperty(o)) {
                            var u = a[o];
                            o === "style" ? ip(e, u) : o === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0,
                            u != null && np(e, u)) : o === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && ii(e, u) : typeof u == "number" && ii(e, "" + u) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (ri.hasOwnProperty(o) ? u != null && o === "onScroll" && ee("scroll", e) : u != null && Hl(e, o, u, s))
                        }
                    switch (n) {
                    case "input":
                        bi(e),
                        hc(e, r, !1);
                        break;
                    case "textarea":
                        bi(e),
                        vc(e);
                        break;
                    case "option":
                        r.value != null && e.setAttribute("value", "" + un(r.value));
                        break;
                    case "select":
                        e.multiple = !!r.multiple,
                        o = r.value,
                        o != null ? ir(e, !!r.multiple, o, !1) : r.defaultValue != null && ir(e, !!r.multiple, r.defaultValue, !0);
                        break;
                    default:
                        typeof i.onClick == "function" && (e.onclick = Mo)
                    }
                    switch (n) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        r = !!r.autoFocus;
                        break e;
                    case "img":
                        r = !0;
                        break e;
                    default:
                        r = !1
                    }
                }
                r && (t.flags |= 4)
            }
            t.ref !== null && (t.flags |= 512,
            t.flags |= 2097152)
        }
        return ke(t),
        null;
    case 6:
        if (e && t.stateNode != null)
            Ah(e, t, e.memoizedProps, r);
        else {
            if (typeof r != "string" && t.stateNode === null)
                throw Error(O(166));
            if (n = _n(mi.current),
            _n(xt.current),
            Yi(t)) {
                if (r = t.stateNode,
                n = t.memoizedProps,
                r[vt] = t,
                (o = r.nodeValue !== n) && (e = Ke,
                e !== null))
                    switch (e.tag) {
                    case 3:
                        Gi(r.nodeValue, n, (e.mode & 1) !== 0);
                        break;
                    case 5:
                        e.memoizedProps.suppressHydrationWarning !== !0 && Gi(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                o && (t.flags |= 4)
            } else
                r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r),
                r[vt] = t,
                t.stateNode = r
        }
        return ke(t),
        null;
    case 13:
        if (te(se),
        r = t.memoizedState,
        e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (ne && He !== null && t.mode & 1 && !(t.flags & 128))
                Hp(),
                dr(),
                t.flags |= 98560,
                o = !1;
            else if (o = Yi(t),
            r !== null && r.dehydrated !== null) {
                if (e === null) {
                    if (!o)
                        throw Error(O(318));
                    if (o = t.memoizedState,
                    o = o !== null ? o.dehydrated : null,
                    !o)
                        throw Error(O(317));
                    o[vt] = t
                } else
                    dr(),
                    !(t.flags & 128) && (t.memoizedState = null),
                    t.flags |= 4;
                ke(t),
                o = !1
            } else
                ut !== null && (gl(ut),
                ut = null),
                o = !0;
            if (!o)
                return t.flags & 65536 ? t : null
        }
        return t.flags & 128 ? (t.lanes = n,
        t) : (r = r !== null,
        r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192,
        t.mode & 1 && (e === null || se.current & 1 ? ge === 0 && (ge = 3) : _u())),
        t.updateQueue !== null && (t.flags |= 4),
        ke(t),
        null);
    case 4:
        return hr(),
        cl(e, t),
        e === null && fi(t.stateNode.containerInfo),
        ke(t),
        null;
    case 10:
        return cu(t.type._context),
        ke(t),
        null;
    case 17:
        return Be(t.type) && Lo(),
        ke(t),
        null;
    case 19:
        if (te(se),
        o = t.memoizedState,
        o === null)
            return ke(t),
            null;
        if (r = (t.flags & 128) !== 0,
        s = o.rendering,
        s === null)
            if (r)
                Lr(o, !1);
            else {
                if (ge !== 0 || e !== null && e.flags & 128)
                    for (e = t.child; e !== null; ) {
                        if (s = Fo(e),
                        s !== null) {
                            for (t.flags |= 128,
                            Lr(o, !1),
                            r = s.updateQueue,
                            r !== null && (t.updateQueue = r,
                            t.flags |= 4),
                            t.subtreeFlags = 0,
                            r = n,
                            n = t.child; n !== null; )
                                o = n,
                                e = r,
                                o.flags &= 14680066,
                                s = o.alternate,
                                s === null ? (o.childLanes = 0,
                                o.lanes = e,
                                o.child = null,
                                o.subtreeFlags = 0,
                                o.memoizedProps = null,
                                o.memoizedState = null,
                                o.updateQueue = null,
                                o.dependencies = null,
                                o.stateNode = null) : (o.childLanes = s.childLanes,
                                o.lanes = s.lanes,
                                o.child = s.child,
                                o.subtreeFlags = 0,
                                o.deletions = null,
                                o.memoizedProps = s.memoizedProps,
                                o.memoizedState = s.memoizedState,
                                o.updateQueue = s.updateQueue,
                                o.type = s.type,
                                e = s.dependencies,
                                o.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }),
                                n = n.sibling;
                            return J(se, se.current & 1 | 2),
                            t.child
                        }
                        e = e.sibling
                    }
                o.tail !== null && fe() > vr && (t.flags |= 128,
                r = !0,
                Lr(o, !1),
                t.lanes = 4194304)
            }
        else {
            if (!r)
                if (e = Fo(s),
                e !== null) {
                    if (t.flags |= 128,
                    r = !0,
                    n = e.updateQueue,
                    n !== null && (t.updateQueue = n,
                    t.flags |= 4),
                    Lr(o, !0),
                    o.tail === null && o.tailMode === "hidden" && !s.alternate && !ne)
                        return ke(t),
                        null
                } else
                    2 * fe() - o.renderingStartTime > vr && n !== 1073741824 && (t.flags |= 128,
                    r = !0,
                    Lr(o, !1),
                    t.lanes = 4194304);
            o.isBackwards ? (s.sibling = t.child,
            t.child = s) : (n = o.last,
            n !== null ? n.sibling = s : t.child = s,
            o.last = s)
        }
        return o.tail !== null ? (t = o.tail,
        o.rendering = t,
        o.tail = t.sibling,
        o.renderingStartTime = fe(),
        t.sibling = null,
        n = se.current,
        J(se, r ? n & 1 | 2 : n & 1),
        t) : (ke(t),
        null);
    case 22:
    case 23:
        return ku(),
        r = t.memoizedState !== null,
        e !== null && e.memoizedState !== null !== r && (t.flags |= 8192),
        r && t.mode & 1 ? We & 1073741824 && (ke(t),
        t.subtreeFlags & 6 && (t.flags |= 8192)) : ke(t),
        null;
    case 24:
        return null;
    case 25:
        return null
    }
    throw Error(O(156, t.tag))
}
function bg(e, t) {
    switch (su(t),
    t.tag) {
    case 1:
        return Be(t.type) && Lo(),
        e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 3:
        return hr(),
        te(be),
        te(Re),
        mu(),
        e = t.flags,
        e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
        t) : null;
    case 5:
        return hu(t),
        null;
    case 13:
        if (te(se),
        e = t.memoizedState,
        e !== null && e.dehydrated !== null) {
            if (t.alternate === null)
                throw Error(O(340));
            dr()
        }
        return e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 19:
        return te(se),
        null;
    case 4:
        return hr(),
        null;
    case 10:
        return cu(t.type._context),
        null;
    case 22:
    case 23:
        return ku(),
        null;
    case 24:
        return null;
    default:
        return null
    }
}
var Zi = !1
  , Oe = !1
  , Bg = typeof WeakSet == "function" ? WeakSet : Set
  , N = null;
function Zn(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function")
            try {
                n(null)
            } catch (r) {
                ue(e, t, r)
            }
        else
            n.current = null
}
function fl(e, t, n) {
    try {
        n()
    } catch (r) {
        ue(e, t, r)
    }
}
var sf = !1;
function Ug(e, t) {
    if (Ga = Ao,
    e = Lp(),
    iu(e)) {
        if ("selectionStart"in e)
            var n = {
                start: e.selectionStart,
                end: e.selectionEnd
            };
        else
            e: {
                n = (n = e.ownerDocument) && n.defaultView || window;
                var r = n.getSelection && n.getSelection();
                if (r && r.rangeCount !== 0) {
                    n = r.anchorNode;
                    var i = r.anchorOffset
                      , o = r.focusNode;
                    r = r.focusOffset;
                    try {
                        n.nodeType,
                        o.nodeType
                    } catch {
                        n = null;
                        break e
                    }
                    var s = 0
                      , a = -1
                      , u = -1
                      , l = 0
                      , c = 0
                      , f = e
                      , d = null;
                    t: for (; ; ) {
                        for (var p; f !== n || i !== 0 && f.nodeType !== 3 || (a = s + i),
                        f !== o || r !== 0 && f.nodeType !== 3 || (u = s + r),
                        f.nodeType === 3 && (s += f.nodeValue.length),
                        (p = f.firstChild) !== null; )
                            d = f,
                            f = p;
                        for (; ; ) {
                            if (f === e)
                                break t;
                            if (d === n && ++l === i && (a = s),
                            d === o && ++c === r && (u = s),
                            (p = f.nextSibling) !== null)
                                break;
                            f = d,
                            d = f.parentNode
                        }
                        f = p
                    }
                    n = a === -1 || u === -1 ? null : {
                        start: a,
                        end: u
                    }
                } else
                    n = null
            }
        n = n || {
            start: 0,
            end: 0
        }
    } else
        n = null;
    for (Ya = {
        focusedElem: e,
        selectionRange: n
    },
    Ao = !1,
    N = t; N !== null; )
        if (t = N,
        e = t.child,
        (t.subtreeFlags & 1028) !== 0 && e !== null)
            e.return = t,
            N = e;
        else
            for (; N !== null; ) {
                t = N;
                try {
                    var v = t.alternate;
                    if (t.flags & 1024)
                        switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (v !== null) {
                                var g = v.memoizedProps
                                  , P = v.memoizedState
                                  , y = t.stateNode
                                  , h = y.getSnapshotBeforeUpdate(t.elementType === t.type ? g : at(t.type, g), P);
                                y.__reactInternalSnapshotBeforeUpdate = h
                            }
                            break;
                        case 3:
                            var m = t.stateNode.containerInfo;
                            m.nodeType === 1 ? m.textContent = "" : m.nodeType === 9 && m.documentElement && m.removeChild(m.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(O(163))
                        }
                } catch (w) {
                    ue(t, t.return, w)
                }
                if (e = t.sibling,
                e !== null) {
                    e.return = t.return,
                    N = e;
                    break
                }
                N = t.return
            }
    return v = sf,
    sf = !1,
    v
}
function Gr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null,
    r !== null) {
        var i = r = r.next;
        do {
            if ((i.tag & e) === e) {
                var o = i.destroy;
                i.destroy = void 0,
                o !== void 0 && fl(t, n, o)
            }
            i = i.next
        } while (i !== r)
    }
}
function ps(e, t) {
    if (t = t.updateQueue,
    t = t !== null ? t.lastEffect : null,
    t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}
function dl(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
        case 5:
            e = n;
            break;
        default:
            e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}
function Oh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null,
    Oh(t)),
    e.child = null,
    e.deletions = null,
    e.sibling = null,
    e.tag === 5 && (t = e.stateNode,
    t !== null && (delete t[vt],
    delete t[pi],
    delete t[Za],
    delete t[Eg],
    delete t[Cg])),
    e.stateNode = null,
    e.return = null,
    e.dependencies = null,
    e.memoizedProps = null,
    e.memoizedState = null,
    e.pendingProps = null,
    e.stateNode = null,
    e.updateQueue = null
}
function Rh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}
function af(e) {
    e: for (; ; ) {
        for (; e.sibling === null; ) {
            if (e.return === null || Rh(e.return))
                return null;
            e = e.return
        }
        for (e.sibling.return = e.return,
        e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
            if (e.flags & 2 || e.child === null || e.tag === 4)
                continue e;
            e.child.return = e,
            e = e.child
        }
        if (!(e.flags & 2))
            return e.stateNode
    }
}
function pl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
        t.insertBefore(e, n)) : (t = n,
        t.appendChild(e)),
        n = n._reactRootContainer,
        n != null || t.onclick !== null || (t.onclick = Mo));
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (pl(e, t, n),
        e = e.sibling; e !== null; )
            pl(e, t, n),
            e = e.sibling
}
function hl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (hl(e, t, n),
        e = e.sibling; e !== null; )
            hl(e, t, n),
            e = e.sibling
}
var Pe = null
  , lt = !1;
function Ut(e, t, n) {
    for (n = n.child; n !== null; )
        Mh(e, t, n),
        n = n.sibling
}
function Mh(e, t, n) {
    if (St && typeof St.onCommitFiberUnmount == "function")
        try {
            St.onCommitFiberUnmount(os, n)
        } catch {}
    switch (n.tag) {
    case 5:
        Oe || Zn(n, t);
    case 6:
        var r = Pe
          , i = lt;
        Pe = null,
        Ut(e, t, n),
        Pe = r,
        lt = i,
        Pe !== null && (lt ? (e = Pe,
        n = n.stateNode,
        e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Pe.removeChild(n.stateNode));
        break;
    case 18:
        Pe !== null && (lt ? (e = Pe,
        n = n.stateNode,
        e.nodeType === 8 ? Js(e.parentNode, n) : e.nodeType === 1 && Js(e, n),
        li(e)) : Js(Pe, n.stateNode));
        break;
    case 4:
        r = Pe,
        i = lt,
        Pe = n.stateNode.containerInfo,
        lt = !0,
        Ut(e, t, n),
        Pe = r,
        lt = i;
        break;
    case 0:
    case 11:
    case 14:
    case 15:
        if (!Oe && (r = n.updateQueue,
        r !== null && (r = r.lastEffect,
        r !== null))) {
            i = r = r.next;
            do {
                var o = i
                  , s = o.destroy;
                o = o.tag,
                s !== void 0 && (o & 2 || o & 4) && fl(n, t, s),
                i = i.next
            } while (i !== r)
        }
        Ut(e, t, n);
        break;
    case 1:
        if (!Oe && (Zn(n, t),
        r = n.stateNode,
        typeof r.componentWillUnmount == "function"))
            try {
                r.props = n.memoizedProps,
                r.state = n.memoizedState,
                r.componentWillUnmount()
            } catch (a) {
                ue(n, t, a)
            }
        Ut(e, t, n);
        break;
    case 21:
        Ut(e, t, n);
        break;
    case 22:
        n.mode & 1 ? (Oe = (r = Oe) || n.memoizedState !== null,
        Ut(e, t, n),
        Oe = r) : Ut(e, t, n);
        break;
    default:
        Ut(e, t, n)
    }
}
function lf(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new Bg),
        t.forEach(function(r) {
            var i = qg.bind(null, e, r);
            n.has(r) || (n.add(r),
            r.then(i, i))
        })
    }
}
function it(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var i = n[r];
            try {
                var o = e
                  , s = t
                  , a = s;
                e: for (; a !== null; ) {
                    switch (a.tag) {
                    case 5:
                        Pe = a.stateNode,
                        lt = !1;
                        break e;
                    case 3:
                        Pe = a.stateNode.containerInfo,
                        lt = !0;
                        break e;
                    case 4:
                        Pe = a.stateNode.containerInfo,
                        lt = !0;
                        break e
                    }
                    a = a.return
                }
                if (Pe === null)
                    throw Error(O(160));
                Mh(o, s, i),
                Pe = null,
                lt = !1;
                var u = i.alternate;
                u !== null && (u.return = null),
                i.return = null
            } catch (l) {
                ue(i, t, l)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null; )
            Lh(t, e),
            t = t.sibling
}
function Lh(e, t) {
    var n = e.alternate
      , r = e.flags;
    switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
        if (it(t, e),
        pt(e),
        r & 4) {
            try {
                Gr(3, e, e.return),
                ps(3, e)
            } catch (g) {
                ue(e, e.return, g)
            }
            try {
                Gr(5, e, e.return)
            } catch (g) {
                ue(e, e.return, g)
            }
        }
        break;
    case 1:
        it(t, e),
        pt(e),
        r & 512 && n !== null && Zn(n, n.return);
        break;
    case 5:
        if (it(t, e),
        pt(e),
        r & 512 && n !== null && Zn(n, n.return),
        e.flags & 32) {
            var i = e.stateNode;
            try {
                ii(i, "")
            } catch (g) {
                ue(e, e.return, g)
            }
        }
        if (r & 4 && (i = e.stateNode,
        i != null)) {
            var o = e.memoizedProps
              , s = n !== null ? n.memoizedProps : o
              , a = e.type
              , u = e.updateQueue;
            if (e.updateQueue = null,
            u !== null)
                try {
                    a === "input" && o.type === "radio" && o.name != null && Jd(i, o),
                    za(a, s);
                    var l = za(a, o);
                    for (s = 0; s < u.length; s += 2) {
                        var c = u[s]
                          , f = u[s + 1];
                        c === "style" ? ip(i, f) : c === "dangerouslySetInnerHTML" ? np(i, f) : c === "children" ? ii(i, f) : Hl(i, c, f, l)
                    }
                    switch (a) {
                    case "input":
                        Da(i, o);
                        break;
                    case "textarea":
                        ep(i, o);
                        break;
                    case "select":
                        var d = i._wrapperState.wasMultiple;
                        i._wrapperState.wasMultiple = !!o.multiple;
                        var p = o.value;
                        p != null ? ir(i, !!o.multiple, p, !1) : d !== !!o.multiple && (o.defaultValue != null ? ir(i, !!o.multiple, o.defaultValue, !0) : ir(i, !!o.multiple, o.multiple ? [] : "", !1))
                    }
                    i[pi] = o
                } catch (g) {
                    ue(e, e.return, g)
                }
        }
        break;
    case 6:
        if (it(t, e),
        pt(e),
        r & 4) {
            if (e.stateNode === null)
                throw Error(O(162));
            i = e.stateNode,
            o = e.memoizedProps;
            try {
                i.nodeValue = o
            } catch (g) {
                ue(e, e.return, g)
            }
        }
        break;
    case 3:
        if (it(t, e),
        pt(e),
        r & 4 && n !== null && n.memoizedState.isDehydrated)
            try {
                li(t.containerInfo)
            } catch (g) {
                ue(e, e.return, g)
            }
        break;
    case 4:
        it(t, e),
        pt(e);
        break;
    case 13:
        it(t, e),
        pt(e),
        i = e.child,
        i.flags & 8192 && (o = i.memoizedState !== null,
        i.stateNode.isHidden = o,
        !o || i.alternate !== null && i.alternate.memoizedState !== null || (Eu = fe())),
        r & 4 && lf(e);
        break;
    case 22:
        if (c = n !== null && n.memoizedState !== null,
        e.mode & 1 ? (Oe = (l = Oe) || c,
        it(t, e),
        Oe = l) : it(t, e),
        pt(e),
        r & 8192) {
            if (l = e.memoizedState !== null,
            (e.stateNode.isHidden = l) && !c && e.mode & 1)
                for (N = e,
                c = e.child; c !== null; ) {
                    for (f = N = c; N !== null; ) {
                        switch (d = N,
                        p = d.child,
                        d.tag) {
                        case 0:
                        case 11:
                        case 14:
                        case 15:
                            Gr(4, d, d.return);
                            break;
                        case 1:
                            Zn(d, d.return);
                            var v = d.stateNode;
                            if (typeof v.componentWillUnmount == "function") {
                                r = d,
                                n = d.return;
                                try {
                                    t = r,
                                    v.props = t.memoizedProps,
                                    v.state = t.memoizedState,
                                    v.componentWillUnmount()
                                } catch (g) {
                                    ue(r, n, g)
                                }
                            }
                            break;
                        case 5:
                            Zn(d, d.return);
                            break;
                        case 22:
                            if (d.memoizedState !== null) {
                                cf(f);
                                continue
                            }
                        }
                        p !== null ? (p.return = d,
                        N = p) : cf(f)
                    }
                    c = c.sibling
                }
            e: for (c = null,
            f = e; ; ) {
                if (f.tag === 5) {
                    if (c === null) {
                        c = f;
                        try {
                            i = f.stateNode,
                            l ? (o = i.style,
                            typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (a = f.stateNode,
                            u = f.memoizedProps.style,
                            s = u != null && u.hasOwnProperty("display") ? u.display : null,
                            a.style.display = rp("display", s))
                        } catch (g) {
                            ue(e, e.return, g)
                        }
                    }
                } else if (f.tag === 6) {
                    if (c === null)
                        try {
                            f.stateNode.nodeValue = l ? "" : f.memoizedProps
                        } catch (g) {
                            ue(e, e.return, g)
                        }
                } else if ((f.tag !== 22 && f.tag !== 23 || f.memoizedState === null || f === e) && f.child !== null) {
                    f.child.return = f,
                    f = f.child;
                    continue
                }
                if (f === e)
                    break e;
                for (; f.sibling === null; ) {
                    if (f.return === null || f.return === e)
                        break e;
                    c === f && (c = null),
                    f = f.return
                }
                c === f && (c = null),
                f.sibling.return = f.return,
                f = f.sibling
            }
        }
        break;
    case 19:
        it(t, e),
        pt(e),
        r & 4 && lf(e);
        break;
    case 21:
        break;
    default:
        it(t, e),
        pt(e)
    }
}
function pt(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null; ) {
                    if (Rh(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(O(160))
            }
            switch (r.tag) {
            case 5:
                var i = r.stateNode;
                r.flags & 32 && (ii(i, ""),
                r.flags &= -33);
                var o = af(e);
                hl(e, o, i);
                break;
            case 3:
            case 4:
                var s = r.stateNode.containerInfo
                  , a = af(e);
                pl(e, a, s);
                break;
            default:
                throw Error(O(161))
            }
        } catch (u) {
            ue(e, e.return, u)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}
function Wg(e, t, n) {
    N = e,
    Dh(e)
}
function Dh(e, t, n) {
    for (var r = (e.mode & 1) !== 0; N !== null; ) {
        var i = N
          , o = i.child;
        if (i.tag === 22 && r) {
            var s = i.memoizedState !== null || Zi;
            if (!s) {
                var a = i.alternate
                  , u = a !== null && a.memoizedState !== null || Oe;
                a = Zi;
                var l = Oe;
                if (Zi = s,
                (Oe = u) && !l)
                    for (N = i; N !== null; )
                        s = N,
                        u = s.child,
                        s.tag === 22 && s.memoizedState !== null ? ff(i) : u !== null ? (u.return = s,
                        N = u) : ff(i);
                for (; o !== null; )
                    N = o,
                    Dh(o),
                    o = o.sibling;
                N = i,
                Zi = a,
                Oe = l
            }
            uf(e)
        } else
            i.subtreeFlags & 8772 && o !== null ? (o.return = i,
            N = o) : uf(e)
    }
}
function uf(e) {
    for (; N !== null; ) {
        var t = N;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772)
                    switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Oe || ps(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !Oe)
                            if (n === null)
                                r.componentDidMount();
                            else {
                                var i = t.elementType === t.type ? n.memoizedProps : at(t.type, n.memoizedProps);
                                r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var o = t.updateQueue;
                        o !== null && Hc(t, o, r);
                        break;
                    case 3:
                        var s = t.updateQueue;
                        if (s !== null) {
                            if (n = null,
                            t.child !== null)
                                switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                                }
                            Hc(t, s, n)
                        }
                        break;
                    case 5:
                        var a = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = a;
                            var u = t.memoizedProps;
                            switch (t.type) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                u.autoFocus && n.focus();
                                break;
                            case "img":
                                u.src && (n.src = u.src)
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
                            var l = t.alternate;
                            if (l !== null) {
                                var c = l.memoizedState;
                                if (c !== null) {
                                    var f = c.dehydrated;
                                    f !== null && li(f)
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
                        throw Error(O(163))
                    }
                Oe || t.flags & 512 && dl(t)
            } catch (d) {
                ue(t, t.return, d)
            }
        }
        if (t === e) {
            N = null;
            break
        }
        if (n = t.sibling,
        n !== null) {
            n.return = t.return,
            N = n;
            break
        }
        N = t.return
    }
}
function cf(e) {
    for (; N !== null; ) {
        var t = N;
        if (t === e) {
            N = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return,
            N = n;
            break
        }
        N = t.return
    }
}
function ff(e) {
    for (; N !== null; ) {
        var t = N;
        try {
            switch (t.tag) {
            case 0:
            case 11:
            case 15:
                var n = t.return;
                try {
                    ps(4, t)
                } catch (u) {
                    ue(t, n, u)
                }
                break;
            case 1:
                var r = t.stateNode;
                if (typeof r.componentDidMount == "function") {
                    var i = t.return;
                    try {
                        r.componentDidMount()
                    } catch (u) {
                        ue(t, i, u)
                    }
                }
                var o = t.return;
                try {
                    dl(t)
                } catch (u) {
                    ue(t, o, u)
                }
                break;
            case 5:
                var s = t.return;
                try {
                    dl(t)
                } catch (u) {
                    ue(t, s, u)
                }
            }
        } catch (u) {
            ue(t, t.return, u)
        }
        if (t === e) {
            N = null;
            break
        }
        var a = t.sibling;
        if (a !== null) {
            a.return = t.return,
            N = a;
            break
        }
        N = t.return
    }
}
var $g = Math.ceil
  , Uo = bt.ReactCurrentDispatcher
  , Pu = bt.ReactCurrentOwner
  , tt = bt.ReactCurrentBatchConfig
  , Y = 0
  , xe = null
  , ve = null
  , Te = 0
  , We = 0
  , Jn = hn(0)
  , ge = 0
  , wi = null
  , Vn = 0
  , hs = 0
  , Tu = 0
  , Yr = null
  , ze = null
  , Eu = 0
  , vr = 1 / 0
  , _t = null
  , Wo = !1
  , ml = null
  , rn = null
  , Ji = !1
  , qt = null
  , $o = 0
  , Xr = 0
  , vl = null
  , go = -1
  , wo = 0;
function Ve() {
    return Y & 6 ? fe() : go !== -1 ? go : go = fe()
}
function on(e) {
    return e.mode & 1 ? Y & 2 && Te !== 0 ? Te & -Te : _g.transition !== null ? (wo === 0 && (wo = vp()),
    wo) : (e = Z,
    e !== 0 || (e = window.event,
    e = e === void 0 ? 16 : Tp(e.type)),
    e) : 1
}
function ft(e, t, n, r) {
    if (50 < Xr)
        throw Xr = 0,
        vl = null,
        Error(O(185));
    Ei(e, n, r),
    (!(Y & 2) || e !== xe) && (e === xe && (!(Y & 2) && (hs |= n),
    ge === 4 && Yt(e, Te)),
    Ue(e, r),
    n === 1 && Y === 0 && !(t.mode & 1) && (vr = fe() + 500,
    cs && mn()))
}
function Ue(e, t) {
    var n = e.callbackNode;
    _y(e, t);
    var r = _o(e, e === xe ? Te : 0);
    if (r === 0)
        n !== null && wc(n),
        e.callbackNode = null,
        e.callbackPriority = 0;
    else if (t = r & -r,
    e.callbackPriority !== t) {
        if (n != null && wc(n),
        t === 1)
            e.tag === 0 ? kg(df.bind(null, e)) : Up(df.bind(null, e)),
            Pg(function() {
                !(Y & 6) && mn()
            }),
            n = null;
        else {
            switch (yp(r)) {
            case 1:
                n = Xl;
                break;
            case 4:
                n = hp;
                break;
            case 16:
                n = ko;
                break;
            case 536870912:
                n = mp;
                break;
            default:
                n = ko
            }
            n = Bh(n, jh.bind(null, e))
        }
        e.callbackPriority = t,
        e.callbackNode = n
    }
}
function jh(e, t) {
    if (go = -1,
    wo = 0,
    Y & 6)
        throw Error(O(327));
    var n = e.callbackNode;
    if (ur() && e.callbackNode !== n)
        return null;
    var r = _o(e, e === xe ? Te : 0);
    if (r === 0)
        return null;
    if (r & 30 || r & e.expiredLanes || t)
        t = Ho(e, r);
    else {
        t = r;
        var i = Y;
        Y |= 2;
        var o = Ih();
        (xe !== e || Te !== t) && (_t = null,
        vr = fe() + 500,
        Rn(e, t));
        do
            try {
                Qg();
                break
            } catch (a) {
                Vh(e, a)
            }
        while (1);
        uu(),
        Uo.current = o,
        Y = i,
        ve !== null ? t = 0 : (xe = null,
        Te = 0,
        t = ge)
    }
    if (t !== 0) {
        if (t === 2 && (i = Wa(e),
        i !== 0 && (r = i,
        t = yl(e, i))),
        t === 1)
            throw n = wi,
            Rn(e, 0),
            Yt(e, r),
            Ue(e, fe()),
            n;
        if (t === 6)
            Yt(e, r);
        else {
            if (i = e.current.alternate,
            !(r & 30) && !Hg(i) && (t = Ho(e, r),
            t === 2 && (o = Wa(e),
            o !== 0 && (r = o,
            t = yl(e, o))),
            t === 1))
                throw n = wi,
                Rn(e, 0),
                Yt(e, r),
                Ue(e, fe()),
                n;
            switch (e.finishedWork = i,
            e.finishedLanes = r,
            t) {
            case 0:
            case 1:
                throw Error(O(345));
            case 2:
                xn(e, ze, _t);
                break;
            case 3:
                if (Yt(e, r),
                (r & 130023424) === r && (t = Eu + 500 - fe(),
                10 < t)) {
                    if (_o(e, 0) !== 0)
                        break;
                    if (i = e.suspendedLanes,
                    (i & r) !== r) {
                        Ve(),
                        e.pingedLanes |= e.suspendedLanes & i;
                        break
                    }
                    e.timeoutHandle = qa(xn.bind(null, e, ze, _t), t);
                    break
                }
                xn(e, ze, _t);
                break;
            case 4:
                if (Yt(e, r),
                (r & 4194240) === r)
                    break;
                for (t = e.eventTimes,
                i = -1; 0 < r; ) {
                    var s = 31 - ct(r);
                    o = 1 << s,
                    s = t[s],
                    s > i && (i = s),
                    r &= ~o
                }
                if (r = i,
                r = fe() - r,
                r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * $g(r / 1960)) - r,
                10 < r) {
                    e.timeoutHandle = qa(xn.bind(null, e, ze, _t), r);
                    break
                }
                xn(e, ze, _t);
                break;
            case 5:
                xn(e, ze, _t);
                break;
            default:
                throw Error(O(329))
            }
        }
    }
    return Ue(e, fe()),
    e.callbackNode === n ? jh.bind(null, e) : null
}
function yl(e, t) {
    var n = Yr;
    return e.current.memoizedState.isDehydrated && (Rn(e, t).flags |= 256),
    e = Ho(e, t),
    e !== 2 && (t = ze,
    ze = n,
    t !== null && gl(t)),
    e
}
function gl(e) {
    ze === null ? ze = e : ze.push.apply(ze, e)
}
function Hg(e) {
    for (var t = e; ; ) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores,
            n !== null))
                for (var r = 0; r < n.length; r++) {
                    var i = n[r]
                      , o = i.getSnapshot;
                    i = i.value;
                    try {
                        if (!dt(o(), i))
                            return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child,
        t.subtreeFlags & 16384 && n !== null)
            n.return = t,
            t = n;
        else {
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return !0;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
    }
    return !0
}
function Yt(e, t) {
    for (t &= ~Tu,
    t &= ~hs,
    e.suspendedLanes |= t,
    e.pingedLanes &= ~t,
    e = e.expirationTimes; 0 < t; ) {
        var n = 31 - ct(t)
          , r = 1 << n;
        e[n] = -1,
        t &= ~r
    }
}
function df(e) {
    if (Y & 6)
        throw Error(O(327));
    ur();
    var t = _o(e, 0);
    if (!(t & 1))
        return Ue(e, fe()),
        null;
    var n = Ho(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = Wa(e);
        r !== 0 && (t = r,
        n = yl(e, r))
    }
    if (n === 1)
        throw n = wi,
        Rn(e, 0),
        Yt(e, t),
        Ue(e, fe()),
        n;
    if (n === 6)
        throw Error(O(345));
    return e.finishedWork = e.current.alternate,
    e.finishedLanes = t,
    xn(e, ze, _t),
    Ue(e, fe()),
    null
}
function Cu(e, t) {
    var n = Y;
    Y |= 1;
    try {
        return e(t)
    } finally {
        Y = n,
        Y === 0 && (vr = fe() + 500,
        cs && mn())
    }
}
function In(e) {
    qt !== null && qt.tag === 0 && !(Y & 6) && ur();
    var t = Y;
    Y |= 1;
    var n = tt.transition
      , r = Z;
    try {
        if (tt.transition = null,
        Z = 1,
        e)
            return e()
    } finally {
        Z = r,
        tt.transition = n,
        Y = t,
        !(Y & 6) && mn()
    }
}
function ku() {
    We = Jn.current,
    te(Jn)
}
function Rn(e, t) {
    e.finishedWork = null,
    e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1,
    xg(n)),
    ve !== null)
        for (n = ve.return; n !== null; ) {
            var r = n;
            switch (su(r),
            r.tag) {
            case 1:
                r = r.type.childContextTypes,
                r != null && Lo();
                break;
            case 3:
                hr(),
                te(be),
                te(Re),
                mu();
                break;
            case 5:
                hu(r);
                break;
            case 4:
                hr();
                break;
            case 13:
                te(se);
                break;
            case 19:
                te(se);
                break;
            case 10:
                cu(r.type._context);
                break;
            case 22:
            case 23:
                ku()
            }
            n = n.return
        }
    if (xe = e,
    ve = e = sn(e.current, null),
    Te = We = t,
    ge = 0,
    wi = null,
    Tu = hs = Vn = 0,
    ze = Yr = null,
    kn !== null) {
        for (t = 0; t < kn.length; t++)
            if (n = kn[t],
            r = n.interleaved,
            r !== null) {
                n.interleaved = null;
                var i = r.next
                  , o = n.pending;
                if (o !== null) {
                    var s = o.next;
                    o.next = i,
                    r.next = s
                }
                n.pending = r
            }
        kn = null
    }
    return e
}
function Vh(e, t) {
    do {
        var n = ve;
        try {
            if (uu(),
            mo.current = Bo,
            bo) {
                for (var r = ae.memoizedState; r !== null; ) {
                    var i = r.queue;
                    i !== null && (i.pending = null),
                    r = r.next
                }
                bo = !1
            }
            if (jn = 0,
            Se = ye = ae = null,
            Qr = !1,
            vi = 0,
            Pu.current = null,
            n === null || n.return === null) {
                ge = 1,
                wi = t,
                ve = null;
                break
            }
            e: {
                var o = e
                  , s = n.return
                  , a = n
                  , u = t;
                if (t = Te,
                a.flags |= 32768,
                u !== null && typeof u == "object" && typeof u.then == "function") {
                    var l = u
                      , c = a
                      , f = c.tag;
                    if (!(c.mode & 1) && (f === 0 || f === 11 || f === 15)) {
                        var d = c.alternate;
                        d ? (c.updateQueue = d.updateQueue,
                        c.memoizedState = d.memoizedState,
                        c.lanes = d.lanes) : (c.updateQueue = null,
                        c.memoizedState = null)
                    }
                    var p = Zc(s);
                    if (p !== null) {
                        p.flags &= -257,
                        Jc(p, s, a, o, t),
                        p.mode & 1 && qc(o, l, t),
                        t = p,
                        u = l;
                        var v = t.updateQueue;
                        if (v === null) {
                            var g = new Set;
                            g.add(u),
                            t.updateQueue = g
                        } else
                            v.add(u);
                        break e
                    } else {
                        if (!(t & 1)) {
                            qc(o, l, t),
                            _u();
                            break e
                        }
                        u = Error(O(426))
                    }
                } else if (ne && a.mode & 1) {
                    var P = Zc(s);
                    if (P !== null) {
                        !(P.flags & 65536) && (P.flags |= 256),
                        Jc(P, s, a, o, t),
                        au(mr(u, a));
                        break e
                    }
                }
                o = u = mr(u, a),
                ge !== 4 && (ge = 2),
                Yr === null ? Yr = [o] : Yr.push(o),
                o = s;
                do {
                    switch (o.tag) {
                    case 3:
                        o.flags |= 65536,
                        t &= -t,
                        o.lanes |= t;
                        var y = gh(o, u, t);
                        $c(o, y);
                        break e;
                    case 1:
                        a = u;
                        var h = o.type
                          , m = o.stateNode;
                        if (!(o.flags & 128) && (typeof h.getDerivedStateFromError == "function" || m !== null && typeof m.componentDidCatch == "function" && (rn === null || !rn.has(m)))) {
                            o.flags |= 65536,
                            t &= -t,
                            o.lanes |= t;
                            var w = wh(o, a, t);
                            $c(o, w);
                            break e
                        }
                    }
                    o = o.return
                } while (o !== null)
            }
            zh(n)
        } catch (S) {
            t = S,
            ve === n && n !== null && (ve = n = n.return);
            continue
        }
        break
    } while (1)
}
function Ih() {
    var e = Uo.current;
    return Uo.current = Bo,
    e === null ? Bo : e
}
function _u() {
    (ge === 0 || ge === 3 || ge === 2) && (ge = 4),
    xe === null || !(Vn & 268435455) && !(hs & 268435455) || Yt(xe, Te)
}
function Ho(e, t) {
    var n = Y;
    Y |= 2;
    var r = Ih();
    (xe !== e || Te !== t) && (_t = null,
    Rn(e, t));
    do
        try {
            Kg();
            break
        } catch (i) {
            Vh(e, i)
        }
    while (1);
    if (uu(),
    Y = n,
    Uo.current = r,
    ve !== null)
        throw Error(O(261));
    return xe = null,
    Te = 0,
    ge
}
function Kg() {
    for (; ve !== null; )
        Nh(ve)
}
function Qg() {
    for (; ve !== null && !gy(); )
        Nh(ve)
}
function Nh(e) {
    var t = bh(e.alternate, e, We);
    e.memoizedProps = e.pendingProps,
    t === null ? zh(e) : ve = t,
    Pu.current = null
}
function zh(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return,
        t.flags & 32768) {
            if (n = bg(n, t),
            n !== null) {
                n.flags &= 32767,
                ve = n;
                return
            }
            if (e !== null)
                e.flags |= 32768,
                e.subtreeFlags = 0,
                e.deletions = null;
            else {
                ge = 6,
                ve = null;
                return
            }
        } else if (n = Fg(n, t, We),
        n !== null) {
            ve = n;
            return
        }
        if (t = t.sibling,
        t !== null) {
            ve = t;
            return
        }
        ve = t = e
    } while (t !== null);
    ge === 0 && (ge = 5)
}
function xn(e, t, n) {
    var r = Z
      , i = tt.transition;
    try {
        tt.transition = null,
        Z = 1,
        Gg(e, t, n, r)
    } finally {
        tt.transition = i,
        Z = r
    }
    return null
}
function Gg(e, t, n, r) {
    do
        ur();
    while (qt !== null);
    if (Y & 6)
        throw Error(O(327));
    n = e.finishedWork;
    var i = e.finishedLanes;
    if (n === null)
        return null;
    if (e.finishedWork = null,
    e.finishedLanes = 0,
    n === e.current)
        throw Error(O(177));
    e.callbackNode = null,
    e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (Ay(e, o),
    e === xe && (ve = xe = null,
    Te = 0),
    !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Ji || (Ji = !0,
    Bh(ko, function() {
        return ur(),
        null
    })),
    o = (n.flags & 15990) !== 0,
    n.subtreeFlags & 15990 || o) {
        o = tt.transition,
        tt.transition = null;
        var s = Z;
        Z = 1;
        var a = Y;
        Y |= 4,
        Pu.current = null,
        Ug(e, n),
        Lh(n, e),
        hg(Ya),
        Ao = !!Ga,
        Ya = Ga = null,
        e.current = n,
        Wg(n),
        wy(),
        Y = a,
        Z = s,
        tt.transition = o
    } else
        e.current = n;
    if (Ji && (Ji = !1,
    qt = e,
    $o = i),
    o = e.pendingLanes,
    o === 0 && (rn = null),
    Py(n.stateNode),
    Ue(e, fe()),
    t !== null)
        for (r = e.onRecoverableError,
        n = 0; n < t.length; n++)
            i = t[n],
            r(i.value, {
                componentStack: i.stack,
                digest: i.digest
            });
    if (Wo)
        throw Wo = !1,
        e = ml,
        ml = null,
        e;
    return $o & 1 && e.tag !== 0 && ur(),
    o = e.pendingLanes,
    o & 1 ? e === vl ? Xr++ : (Xr = 0,
    vl = e) : Xr = 0,
    mn(),
    null
}
function ur() {
    if (qt !== null) {
        var e = yp($o)
          , t = tt.transition
          , n = Z;
        try {
            if (tt.transition = null,
            Z = 16 > e ? 16 : e,
            qt === null)
                var r = !1;
            else {
                if (e = qt,
                qt = null,
                $o = 0,
                Y & 6)
                    throw Error(O(331));
                var i = Y;
                for (Y |= 4,
                N = e.current; N !== null; ) {
                    var o = N
                      , s = o.child;
                    if (N.flags & 16) {
                        var a = o.deletions;
                        if (a !== null) {
                            for (var u = 0; u < a.length; u++) {
                                var l = a[u];
                                for (N = l; N !== null; ) {
                                    var c = N;
                                    switch (c.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Gr(8, c, o)
                                    }
                                    var f = c.child;
                                    if (f !== null)
                                        f.return = c,
                                        N = f;
                                    else
                                        for (; N !== null; ) {
                                            c = N;
                                            var d = c.sibling
                                              , p = c.return;
                                            if (Oh(c),
                                            c === l) {
                                                N = null;
                                                break
                                            }
                                            if (d !== null) {
                                                d.return = p,
                                                N = d;
                                                break
                                            }
                                            N = p
                                        }
                                }
                            }
                            var v = o.alternate;
                            if (v !== null) {
                                var g = v.child;
                                if (g !== null) {
                                    v.child = null;
                                    do {
                                        var P = g.sibling;
                                        g.sibling = null,
                                        g = P
                                    } while (g !== null)
                                }
                            }
                            N = o
                        }
                    }
                    if (o.subtreeFlags & 2064 && s !== null)
                        s.return = o,
                        N = s;
                    else
                        e: for (; N !== null; ) {
                            if (o = N,
                            o.flags & 2048)
                                switch (o.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    Gr(9, o, o.return)
                                }
                            var y = o.sibling;
                            if (y !== null) {
                                y.return = o.return,
                                N = y;
                                break e
                            }
                            N = o.return
                        }
                }
                var h = e.current;
                for (N = h; N !== null; ) {
                    s = N;
                    var m = s.child;
                    if (s.subtreeFlags & 2064 && m !== null)
                        m.return = s,
                        N = m;
                    else
                        e: for (s = h; N !== null; ) {
                            if (a = N,
                            a.flags & 2048)
                                try {
                                    switch (a.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        ps(9, a)
                                    }
                                } catch (S) {
                                    ue(a, a.return, S)
                                }
                            if (a === s) {
                                N = null;
                                break e
                            }
                            var w = a.sibling;
                            if (w !== null) {
                                w.return = a.return,
                                N = w;
                                break e
                            }
                            N = a.return
                        }
                }
                if (Y = i,
                mn(),
                St && typeof St.onPostCommitFiberRoot == "function")
                    try {
                        St.onPostCommitFiberRoot(os, e)
                    } catch {}
                r = !0
            }
            return r
        } finally {
            Z = n,
            tt.transition = t
        }
    }
    return !1
}
function pf(e, t, n) {
    t = mr(n, t),
    t = gh(e, t, 1),
    e = nn(e, t, 1),
    t = Ve(),
    e !== null && (Ei(e, 1, t),
    Ue(e, t))
}
function ue(e, t, n) {
    if (e.tag === 3)
        pf(e, e, n);
    else
        for (; t !== null; ) {
            if (t.tag === 3) {
                pf(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (rn === null || !rn.has(r))) {
                    e = mr(n, e),
                    e = wh(t, e, 1),
                    t = nn(t, e, 1),
                    e = Ve(),
                    t !== null && (Ei(t, 1, e),
                    Ue(t, e));
                    break
                }
            }
            t = t.return
        }
}
function Yg(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
    t = Ve(),
    e.pingedLanes |= e.suspendedLanes & n,
    xe === e && (Te & n) === n && (ge === 4 || ge === 3 && (Te & 130023424) === Te && 500 > fe() - Eu ? Rn(e, 0) : Tu |= n),
    Ue(e, t)
}
function Fh(e, t) {
    t === 0 && (e.mode & 1 ? (t = Wi,
    Wi <<= 1,
    !(Wi & 130023424) && (Wi = 4194304)) : t = 1);
    var n = Ve();
    e = zt(e, t),
    e !== null && (Ei(e, t, n),
    Ue(e, n))
}
function Xg(e) {
    var t = e.memoizedState
      , n = 0;
    t !== null && (n = t.retryLane),
    Fh(e, n)
}
function qg(e, t) {
    var n = 0;
    switch (e.tag) {
    case 13:
        var r = e.stateNode
          , i = e.memoizedState;
        i !== null && (n = i.retryLane);
        break;
    case 19:
        r = e.stateNode;
        break;
    default:
        throw Error(O(314))
    }
    r !== null && r.delete(t),
    Fh(e, n)
}
var bh;
bh = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || be.current)
            Fe = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128))
                return Fe = !1,
                zg(e, t, n);
            Fe = !!(e.flags & 131072)
        }
    else
        Fe = !1,
        ne && t.flags & 1048576 && Wp(t, Vo, t.index);
    switch (t.lanes = 0,
    t.tag) {
    case 2:
        var r = t.type;
        yo(e, t),
        e = t.pendingProps;
        var i = fr(t, Re.current);
        lr(t, n),
        i = yu(null, t, r, e, i, n);
        var o = gu();
        return t.flags |= 1,
        typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1,
        t.memoizedState = null,
        t.updateQueue = null,
        Be(r) ? (o = !0,
        Do(t)) : o = !1,
        t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null,
        du(t),
        i.updater = fs,
        t.stateNode = i,
        i._reactInternals = t,
        il(t, r, e, n),
        t = al(null, t, r, !0, o, n)) : (t.tag = 0,
        ne && o && ou(t),
        je(null, t, i, n),
        t = t.child),
        t;
    case 16:
        r = t.elementType;
        e: {
            switch (yo(e, t),
            e = t.pendingProps,
            i = r._init,
            r = i(r._payload),
            t.type = r,
            i = t.tag = Jg(r),
            e = at(r, e),
            i) {
            case 0:
                t = sl(null, t, r, e, n);
                break e;
            case 1:
                t = nf(null, t, r, e, n);
                break e;
            case 11:
                t = ef(null, t, r, e, n);
                break e;
            case 14:
                t = tf(null, t, r, at(r.type, e), n);
                break e
            }
            throw Error(O(306, r, ""))
        }
        return t;
    case 0:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : at(r, i),
        sl(e, t, r, i, n);
    case 1:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : at(r, i),
        nf(e, t, r, i, n);
    case 3:
        e: {
            if (Th(t),
            e === null)
                throw Error(O(387));
            r = t.pendingProps,
            o = t.memoizedState,
            i = o.element,
            Qp(e, t),
            zo(t, r, null, n);
            var s = t.memoizedState;
            if (r = s.element,
            o.isDehydrated)
                if (o = {
                    element: r,
                    isDehydrated: !1,
                    cache: s.cache,
                    pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
                    transitions: s.transitions
                },
                t.updateQueue.baseState = o,
                t.memoizedState = o,
                t.flags & 256) {
                    i = mr(Error(O(423)), t),
                    t = rf(e, t, r, n, i);
                    break e
                } else if (r !== i) {
                    i = mr(Error(O(424)), t),
                    t = rf(e, t, r, n, i);
                    break e
                } else
                    for (He = tn(t.stateNode.containerInfo.firstChild),
                    Ke = t,
                    ne = !0,
                    ut = null,
                    n = qp(t, null, r, n),
                    t.child = n; n; )
                        n.flags = n.flags & -3 | 4096,
                        n = n.sibling;
            else {
                if (dr(),
                r === i) {
                    t = Ft(e, t, n);
                    break e
                }
                je(e, t, r, n)
            }
            t = t.child
        }
        return t;
    case 5:
        return Zp(t),
        e === null && tl(t),
        r = t.type,
        i = t.pendingProps,
        o = e !== null ? e.memoizedProps : null,
        s = i.children,
        Xa(r, i) ? s = null : o !== null && Xa(r, o) && (t.flags |= 32),
        Ph(e, t),
        je(e, t, s, n),
        t.child;
    case 6:
        return e === null && tl(t),
        null;
    case 13:
        return Eh(e, t, n);
    case 4:
        return pu(t, t.stateNode.containerInfo),
        r = t.pendingProps,
        e === null ? t.child = pr(t, null, r, n) : je(e, t, r, n),
        t.child;
    case 11:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : at(r, i),
        ef(e, t, r, i, n);
    case 7:
        return je(e, t, t.pendingProps, n),
        t.child;
    case 8:
        return je(e, t, t.pendingProps.children, n),
        t.child;
    case 12:
        return je(e, t, t.pendingProps.children, n),
        t.child;
    case 10:
        e: {
            if (r = t.type._context,
            i = t.pendingProps,
            o = t.memoizedProps,
            s = i.value,
            J(Io, r._currentValue),
            r._currentValue = s,
            o !== null)
                if (dt(o.value, s)) {
                    if (o.children === i.children && !be.current) {
                        t = Ft(e, t, n);
                        break e
                    }
                } else
                    for (o = t.child,
                    o !== null && (o.return = t); o !== null; ) {
                        var a = o.dependencies;
                        if (a !== null) {
                            s = o.child;
                            for (var u = a.firstContext; u !== null; ) {
                                if (u.context === r) {
                                    if (o.tag === 1) {
                                        u = Dt(-1, n & -n),
                                        u.tag = 2;
                                        var l = o.updateQueue;
                                        if (l !== null) {
                                            l = l.shared;
                                            var c = l.pending;
                                            c === null ? u.next = u : (u.next = c.next,
                                            c.next = u),
                                            l.pending = u
                                        }
                                    }
                                    o.lanes |= n,
                                    u = o.alternate,
                                    u !== null && (u.lanes |= n),
                                    nl(o.return, n, t),
                                    a.lanes |= n;
                                    break
                                }
                                u = u.next
                            }
                        } else if (o.tag === 10)
                            s = o.type === t.type ? null : o.child;
                        else if (o.tag === 18) {
                            if (s = o.return,
                            s === null)
                                throw Error(O(341));
                            s.lanes |= n,
                            a = s.alternate,
                            a !== null && (a.lanes |= n),
                            nl(s, n, t),
                            s = o.sibling
                        } else
                            s = o.child;
                        if (s !== null)
                            s.return = o;
                        else
                            for (s = o; s !== null; ) {
                                if (s === t) {
                                    s = null;
                                    break
                                }
                                if (o = s.sibling,
                                o !== null) {
                                    o.return = s.return,
                                    s = o;
                                    break
                                }
                                s = s.return
                            }
                        o = s
                    }
            je(e, t, i.children, n),
            t = t.child
        }
        return t;
    case 9:
        return i = t.type,
        r = t.pendingProps.children,
        lr(t, n),
        i = nt(i),
        r = r(i),
        t.flags |= 1,
        je(e, t, r, n),
        t.child;
    case 14:
        return r = t.type,
        i = at(r, t.pendingProps),
        i = at(r.type, i),
        tf(e, t, r, i, n);
    case 15:
        return Sh(e, t, t.type, t.pendingProps, n);
    case 17:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : at(r, i),
        yo(e, t),
        t.tag = 1,
        Be(r) ? (e = !0,
        Do(t)) : e = !1,
        lr(t, n),
        Yp(t, r, i),
        il(t, r, i, n),
        al(null, t, r, !0, e, n);
    case 19:
        return Ch(e, t, n);
    case 22:
        return xh(e, t, n)
    }
    throw Error(O(156, t.tag))
}
;
function Bh(e, t) {
    return pp(e, t)
}
function Zg(e, t, n, r) {
    this.tag = e,
    this.key = n,
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
    this.index = 0,
    this.ref = null,
    this.pendingProps = t,
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
    this.mode = r,
    this.subtreeFlags = this.flags = 0,
    this.deletions = null,
    this.childLanes = this.lanes = 0,
    this.alternate = null
}
function et(e, t, n, r) {
    return new Zg(e,t,n,r)
}
function Au(e) {
    return e = e.prototype,
    !(!e || !e.isReactComponent)
}
function Jg(e) {
    if (typeof e == "function")
        return Au(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof,
        e === Ql)
            return 11;
        if (e === Gl)
            return 14
    }
    return 2
}
function sn(e, t) {
    var n = e.alternate;
    return n === null ? (n = et(e.tag, t, e.key, e.mode),
    n.elementType = e.elementType,
    n.type = e.type,
    n.stateNode = e.stateNode,
    n.alternate = e,
    e.alternate = n) : (n.pendingProps = t,
    n.type = e.type,
    n.flags = 0,
    n.subtreeFlags = 0,
    n.deletions = null),
    n.flags = e.flags & 14680064,
    n.childLanes = e.childLanes,
    n.lanes = e.lanes,
    n.child = e.child,
    n.memoizedProps = e.memoizedProps,
    n.memoizedState = e.memoizedState,
    n.updateQueue = e.updateQueue,
    t = e.dependencies,
    n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    },
    n.sibling = e.sibling,
    n.index = e.index,
    n.ref = e.ref,
    n
}
function So(e, t, n, r, i, o) {
    var s = 2;
    if (r = e,
    typeof e == "function")
        Au(e) && (s = 1);
    else if (typeof e == "string")
        s = 5;
    else
        e: switch (e) {
        case Wn:
            return Mn(n.children, i, o, t);
        case Kl:
            s = 8,
            i |= 8;
            break;
        case Aa:
            return e = et(12, n, t, i | 2),
            e.elementType = Aa,
            e.lanes = o,
            e;
        case Oa:
            return e = et(13, n, t, i),
            e.elementType = Oa,
            e.lanes = o,
            e;
        case Ra:
            return e = et(19, n, t, i),
            e.elementType = Ra,
            e.lanes = o,
            e;
        case Xd:
            return ms(n, i, o, t);
        default:
            if (typeof e == "object" && e !== null)
                switch (e.$$typeof) {
                case Gd:
                    s = 10;
                    break e;
                case Yd:
                    s = 9;
                    break e;
                case Ql:
                    s = 11;
                    break e;
                case Gl:
                    s = 14;
                    break e;
                case Ht:
                    s = 16,
                    r = null;
                    break e
                }
            throw Error(O(130, e == null ? e : typeof e, ""))
        }
    return t = et(s, n, t, i),
    t.elementType = e,
    t.type = r,
    t.lanes = o,
    t
}
function Mn(e, t, n, r) {
    return e = et(7, e, r, t),
    e.lanes = n,
    e
}
function ms(e, t, n, r) {
    return e = et(22, e, r, t),
    e.elementType = Xd,
    e.lanes = n,
    e.stateNode = {
        isHidden: !1
    },
    e
}
function aa(e, t, n) {
    return e = et(6, e, null, t),
    e.lanes = n,
    e
}
function la(e, t, n) {
    return t = et(4, e.children !== null ? e.children : [], e.key, t),
    t.lanes = n,
    t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    },
    t
}
function e0(e, t, n, r, i) {
    this.tag = t,
    this.containerInfo = e,
    this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
    this.timeoutHandle = -1,
    this.callbackNode = this.pendingContext = this.context = null,
    this.callbackPriority = 0,
    this.eventTimes = Us(0),
    this.expirationTimes = Us(-1),
    this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
    this.entanglements = Us(0),
    this.identifierPrefix = r,
    this.onRecoverableError = i,
    this.mutableSourceEagerHydrationData = null
}
function Ou(e, t, n, r, i, o, s, a, u) {
    return e = new e0(e,t,n,a,u),
    t === 1 ? (t = 1,
    o === !0 && (t |= 8)) : t = 0,
    o = et(3, null, null, t),
    e.current = o,
    o.stateNode = e,
    o.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    },
    du(o),
    e
}
function t0(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: Un,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}
function Uh(e) {
    if (!e)
        return cn;
    e = e._reactInternals;
    e: {
        if (zn(e) !== e || e.tag !== 1)
            throw Error(O(170));
        var t = e;
        do {
            switch (t.tag) {
            case 3:
                t = t.stateNode.context;
                break e;
            case 1:
                if (Be(t.type)) {
                    t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                    break e
                }
            }
            t = t.return
        } while (t !== null);
        throw Error(O(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (Be(n))
            return Bp(e, n, t)
    }
    return t
}
function Wh(e, t, n, r, i, o, s, a, u) {
    return e = Ou(n, r, !0, e, i, o, s, a, u),
    e.context = Uh(null),
    n = e.current,
    r = Ve(),
    i = on(n),
    o = Dt(r, i),
    o.callback = t ?? null,
    nn(n, o, i),
    e.current.lanes = i,
    Ei(e, i, r),
    Ue(e, r),
    e
}
function vs(e, t, n, r) {
    var i = t.current
      , o = Ve()
      , s = on(i);
    return n = Uh(n),
    t.context === null ? t.context = n : t.pendingContext = n,
    t = Dt(o, s),
    t.payload = {
        element: e
    },
    r = r === void 0 ? null : r,
    r !== null && (t.callback = r),
    e = nn(i, t, s),
    e !== null && (ft(e, i, s, o),
    ho(e, i, s)),
    s
}
function Ko(e) {
    if (e = e.current,
    !e.child)
        return null;
    switch (e.child.tag) {
    case 5:
        return e.child.stateNode;
    default:
        return e.child.stateNode
    }
}
function hf(e, t) {
    if (e = e.memoizedState,
    e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}
function Ru(e, t) {
    hf(e, t),
    (e = e.alternate) && hf(e, t)
}
function n0() {
    return null
}
var $h = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
}
;
function Mu(e) {
    this._internalRoot = e
}
ys.prototype.render = Mu.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null)
        throw Error(O(409));
    vs(e, t, null, null)
}
;
ys.prototype.unmount = Mu.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        In(function() {
            vs(null, e, null, null)
        }),
        t[Nt] = null
    }
}
;
function ys(e) {
    this._internalRoot = e
}
ys.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = Sp();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < Gt.length && t !== 0 && t < Gt[n].priority; n++)
            ;
        Gt.splice(n, 0, e),
        n === 0 && Pp(e)
    }
}
;
function Lu(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}
function gs(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}
function mf() {}
function r0(e, t, n, r, i) {
    if (i) {
        if (typeof r == "function") {
            var o = r;
            r = function() {
                var l = Ko(s);
                o.call(l)
            }
        }
        var s = Wh(t, r, e, 0, null, !1, !1, "", mf);
        return e._reactRootContainer = s,
        e[Nt] = s.current,
        fi(e.nodeType === 8 ? e.parentNode : e),
        In(),
        s
    }
    for (; i = e.lastChild; )
        e.removeChild(i);
    if (typeof r == "function") {
        var a = r;
        r = function() {
            var l = Ko(u);
            a.call(l)
        }
    }
    var u = Ou(e, 0, !1, null, null, !1, !1, "", mf);
    return e._reactRootContainer = u,
    e[Nt] = u.current,
    fi(e.nodeType === 8 ? e.parentNode : e),
    In(function() {
        vs(t, u, n, r)
    }),
    u
}
function ws(e, t, n, r, i) {
    var o = n._reactRootContainer;
    if (o) {
        var s = o;
        if (typeof i == "function") {
            var a = i;
            i = function() {
                var u = Ko(s);
                a.call(u)
            }
        }
        vs(t, s, e, i)
    } else
        s = r0(n, t, e, i, r);
    return Ko(s)
}
gp = function(e) {
    switch (e.tag) {
    case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
            var n = zr(t.pendingLanes);
            n !== 0 && (ql(t, n | 1),
            Ue(t, fe()),
            !(Y & 6) && (vr = fe() + 500,
            mn()))
        }
        break;
    case 13:
        In(function() {
            var r = zt(e, 1);
            if (r !== null) {
                var i = Ve();
                ft(r, e, 1, i)
            }
        }),
        Ru(e, 1)
    }
}
;
Zl = function(e) {
    if (e.tag === 13) {
        var t = zt(e, 134217728);
        if (t !== null) {
            var n = Ve();
            ft(t, e, 134217728, n)
        }
        Ru(e, 134217728)
    }
}
;
wp = function(e) {
    if (e.tag === 13) {
        var t = on(e)
          , n = zt(e, t);
        if (n !== null) {
            var r = Ve();
            ft(n, e, t, r)
        }
        Ru(e, t)
    }
}
;
Sp = function() {
    return Z
}
;
xp = function(e, t) {
    var n = Z;
    try {
        return Z = e,
        t()
    } finally {
        Z = n
    }
}
;
ba = function(e, t, n) {
    switch (t) {
    case "input":
        if (Da(e, n),
        t = n.name,
        n.type === "radio" && t != null) {
            for (n = e; n.parentNode; )
                n = n.parentNode;
            for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
            t = 0; t < n.length; t++) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                    var i = us(r);
                    if (!i)
                        throw Error(O(90));
                    Zd(r),
                    Da(r, i)
                }
            }
        }
        break;
    case "textarea":
        ep(e, n);
        break;
    case "select":
        t = n.value,
        t != null && ir(e, !!n.multiple, t, !1)
    }
}
;
ap = Cu;
lp = In;
var i0 = {
    usingClientEntryPoint: !1,
    Events: [ki, Qn, us, op, sp, Cu]
}
  , Dr = {
    findFiberByHostInstance: Cn,
    bundleType: 0,
    version: "18.2.0",
    rendererPackageName: "react-dom"
}
  , o0 = {
    bundleType: Dr.bundleType,
    version: Dr.version,
    rendererPackageName: Dr.rendererPackageName,
    rendererConfig: Dr.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: bt.ReactCurrentDispatcher,
    findHostInstanceByFiber: function(e) {
        return e = fp(e),
        e === null ? null : e.stateNode
    },
    findFiberByHostInstance: Dr.findFiberByHostInstance || n0,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.2.0-next-9e3b772b8-20220608"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var eo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!eo.isDisabled && eo.supportsFiber)
        try {
            os = eo.inject(o0),
            St = eo
        } catch {}
}
Ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = i0;
Ye.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Lu(t))
        throw Error(O(200));
    return t0(e, t, null, n)
}
;
Ye.createRoot = function(e, t) {
    if (!Lu(e))
        throw Error(O(299));
    var n = !1
      , r = ""
      , i = $h;
    return t != null && (t.unstable_strictMode === !0 && (n = !0),
    t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
    t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
    t = Ou(e, 1, !1, null, null, n, !1, r, i),
    e[Nt] = t.current,
    fi(e.nodeType === 8 ? e.parentNode : e),
    new Mu(t)
}
;
Ye.findDOMNode = function(e) {
    if (e == null)
        return null;
    if (e.nodeType === 1)
        return e;
    var t = e._reactInternals;
    if (t === void 0)
        throw typeof e.render == "function" ? Error(O(188)) : (e = Object.keys(e).join(","),
        Error(O(268, e)));
    return e = fp(t),
    e = e === null ? null : e.stateNode,
    e
}
;
Ye.flushSync = function(e) {
    return In(e)
}
;
Ye.hydrate = function(e, t, n) {
    if (!gs(t))
        throw Error(O(200));
    return ws(null, e, t, !0, n)
}
;
Ye.hydrateRoot = function(e, t, n) {
    if (!Lu(e))
        throw Error(O(405));
    var r = n != null && n.hydratedSources || null
      , i = !1
      , o = ""
      , s = $h;
    if (n != null && (n.unstable_strictMode === !0 && (i = !0),
    n.identifierPrefix !== void 0 && (o = n.identifierPrefix),
    n.onRecoverableError !== void 0 && (s = n.onRecoverableError)),
    t = Wh(t, null, e, 1, n ?? null, i, !1, o, s),
    e[Nt] = t.current,
    fi(e),
    r)
        for (e = 0; e < r.length; e++)
            n = r[e],
            i = n._getVersion,
            i = i(n._source),
            t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(n, i);
    return new ys(t)
}
;
Ye.render = function(e, t, n) {
    if (!gs(t))
        throw Error(O(200));
    return ws(null, e, t, !1, n)
}
;
Ye.unmountComponentAtNode = function(e) {
    if (!gs(e))
        throw Error(O(40));
    return e._reactRootContainer ? (In(function() {
        ws(null, null, e, !1, function() {
            e._reactRootContainer = null,
            e[Nt] = null
        })
    }),
    !0) : !1
}
;
Ye.unstable_batchedUpdates = Cu;
Ye.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!gs(n))
        throw Error(O(200));
    if (e == null || e._reactInternals === void 0)
        throw Error(O(38));
    return ws(e, t, n, !1, r)
}
;
Ye.version = "18.2.0-next-9e3b772b8-20220608";
function Hh() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Hh)
        } catch (e) {
            console.error(e)
        }
}
Hh(),
Wd.exports = Ye;
var s0 = Wd.exports
  , vf = s0;
ka.createRoot = vf.createRoot,
ka.hydrateRoot = vf.hydrateRoot;
const a0 = () => k.jsx("nav", {
    children: k.jsx(l0, {})
})
  , l0 = () => k.jsxs(k.Fragment, {
    children: [k.jsx("h2", {
        children: "Shafqat"
    }), k.jsxs("div", {
        children: [k.jsx("a", {
            href: "#home",
            children: "Home"
        }), k.jsx("a", {
            href: "#work",
            children: "Work"
        }), k.jsx("a", {
            href: "#timeline",
            children: "Experience"
        }), k.jsx("a", {
            href: "#services",
            children: "Services"
        }), k.jsx("a", {
            href: "#contact",
            children: "Contact"
        })]
    }), k.jsx("a", {
        href: "mailto:shafqatkb109@gmail.com",
        children: k.jsx("button", {
            children: "Email"
        })
    })]
})
  , Kh = b.createContext({
    transformPagePoint: e => e,
    isStatic: !1,
    reducedMotion: "never"
})
  , Ss = b.createContext({})
  , Du = b.createContext(null)
  , xs = typeof document < "u"
  , yf = xs ? b.useLayoutEffect : b.useEffect
  , Qh = b.createContext({
    strict: !1
});
function u0(e, t, n, r) {
    const {visualElement: i} = b.useContext(Ss)
      , o = b.useContext(Qh)
      , s = b.useContext(Du)
      , a = b.useContext(Kh).reducedMotion
      , u = b.useRef();
    r = r || o.renderer,
    !u.current && r && (u.current = r(e, {
        visualState: t,
        parent: i,
        props: n,
        presenceContext: s,
        blockInitialAnimation: s ? s.initial === !1 : !1,
        reducedMotionConfig: a
    }));
    const l = u.current;
    return b.useInsertionEffect( () => {
        l && l.update(n, s)
    }
    ),
    yf( () => {
        l && l.render()
    }
    ),
    b.useEffect( () => {
        l && l.updateFeatures()
    }
    ),
    (window.HandoffAppearAnimations ? yf : b.useEffect)( () => {
        l && l.animationState && l.animationState.animateChanges()
    }
    ),
    l
}
function er(e) {
    return typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current")
}
function c0(e, t, n) {
    return b.useCallback(r => {
        r && e.mount && e.mount(r),
        t && (r ? t.mount(r) : t.unmount()),
        n && (typeof n == "function" ? n(r) : er(n) && (n.current = r))
    }
    , [t])
}
function Si(e) {
    return typeof e == "string" || Array.isArray(e)
}
function Ps(e) {
    return typeof e == "object" && typeof e.start == "function"
}
const ju = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"]
  , Vu = ["initial", ...ju];
function Ts(e) {
    return Ps(e.animate) || Vu.some(t => Si(e[t]))
}
function Gh(e) {
    return !!(Ts(e) || e.variants)
}
function f0(e, t) {
    if (Ts(e)) {
        const {initial: n, animate: r} = e;
        return {
            initial: n === !1 || Si(n) ? n : void 0,
            animate: Si(r) ? r : void 0
        }
    }
    return e.inherit !== !1 ? t : {}
}
function d0(e) {
    const {initial: t, animate: n} = f0(e, b.useContext(Ss));
    return b.useMemo( () => ({
        initial: t,
        animate: n
    }), [gf(t), gf(n)])
}
function gf(e) {
    return Array.isArray(e) ? e.join(" ") : e
}
const wf = {
    animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"]
}
  , xi = {};
for (const e in wf)
    xi[e] = {
        isEnabled: t => wf[e].some(n => !!t[n])
    };
function p0(e) {
    for (const t in e)
        xi[t] = {
            ...xi[t],
            ...e[t]
        }
}
const Yh = b.createContext({})
  , Xh = b.createContext({})
  , h0 = Symbol.for("motionComponentSymbol");
function m0({preloadedFeatures: e, createVisualElement: t, useRender: n, useVisualState: r, Component: i}) {
    e && p0(e);
    function o(a, u) {
        let l;
        const c = {
            ...b.useContext(Kh),
            ...a,
            layoutId: v0(a)
        }
          , {isStatic: f} = c
          , d = d0(a)
          , p = r(a, f);
        if (!f && xs) {
            d.visualElement = u0(i, p, c, t);
            const v = b.useContext(Xh)
              , g = b.useContext(Qh).strict;
            d.visualElement && (l = d.visualElement.loadFeatures(c, g, e, v))
        }
        return b.createElement(Ss.Provider, {
            value: d
        }, l && d.visualElement ? b.createElement(l, {
            visualElement: d.visualElement,
            ...c
        }) : null, n(i, a, c0(p, d.visualElement, u), p, f, d.visualElement))
    }
    const s = b.forwardRef(o);
    return s[h0] = i,
    s
}
function v0({layoutId: e}) {
    const t = b.useContext(Yh).id;
    return t && e !== void 0 ? t + "-" + e : e
}
function y0(e) {
    function t(r, i={}) {
        return m0(e(r, i))
    }
    if (typeof Proxy > "u")
        return t;
    const n = new Map;
    return new Proxy(t,{
        get: (r, i) => (n.has(i) || n.set(i, t(i)),
        n.get(i))
    })
}
const g0 = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
function Iu(e) {
    return typeof e != "string" || e.includes("-") ? !1 : !!(g0.indexOf(e) > -1 || /[A-Z]/.test(e))
}
const Qo = {};
function w0(e) {
    Object.assign(Qo, e)
}
const Ai = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"]
  , Fn = new Set(Ai);
function qh(e, {layout: t, layoutId: n}) {
    return Fn.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!Qo[e] || e === "opacity")
}
const Me = e => !!(e && e.getVelocity)
  , S0 = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective"
}
  , x0 = Ai.length;
function P0(e, {enableHardwareAcceleration: t=!0, allowTransformNone: n=!0}, r, i) {
    let o = "";
    for (let s = 0; s < x0; s++) {
        const a = Ai[s];
        if (e[a] !== void 0) {
            const u = S0[a] || a;
            o += `${u}(${e[a]}) `
        }
    }
    return t && !e.z && (o += "translateZ(0)"),
    o = o.trim(),
    i ? o = i(e, r ? "" : o) : n && r && (o = "none"),
    o
}
const Zh = e => t => typeof t == "string" && t.startsWith(e)
  , Jh = Zh("--")
  , wl = Zh("var(--")
  , T0 = /var\s*\(\s*--[\w-]+(\s*,\s*(?:(?:[^)(]|\((?:[^)(]+|\([^)(]*\))*\))*)+)?\s*\)/g
  , E0 = (e, t) => t && typeof e == "number" ? t.transform(e) : e
  , fn = (e, t, n) => Math.min(Math.max(n, e), t)
  , bn = {
    test: e => typeof e == "number",
    parse: parseFloat,
    transform: e => e
}
  , qr = {
    ...bn,
    transform: e => fn(0, 1, e)
}
  , to = {
    ...bn,
    default: 1
}
  , Zr = e => Math.round(e * 1e5) / 1e5
  , Es = /(-)?([\d]*\.?[\d])+/g
  , em = /(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))/gi
  , C0 = /^(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))$/i;
function Oi(e) {
    return typeof e == "string"
}
const Ri = e => ({
    test: t => Oi(t) && t.endsWith(e) && t.split(" ").length === 1,
    parse: parseFloat,
    transform: t => `${t}${e}`
})
  , $t = Ri("deg")
  , Pt = Ri("%")
  , U = Ri("px")
  , k0 = Ri("vh")
  , _0 = Ri("vw")
  , Sf = {
    ...Pt,
    parse: e => Pt.parse(e) / 100,
    transform: e => Pt.transform(e * 100)
}
  , xf = {
    ...bn,
    transform: Math.round
}
  , tm = {
    borderWidth: U,
    borderTopWidth: U,
    borderRightWidth: U,
    borderBottomWidth: U,
    borderLeftWidth: U,
    borderRadius: U,
    radius: U,
    borderTopLeftRadius: U,
    borderTopRightRadius: U,
    borderBottomRightRadius: U,
    borderBottomLeftRadius: U,
    width: U,
    maxWidth: U,
    height: U,
    maxHeight: U,
    size: U,
    top: U,
    right: U,
    bottom: U,
    left: U,
    padding: U,
    paddingTop: U,
    paddingRight: U,
    paddingBottom: U,
    paddingLeft: U,
    margin: U,
    marginTop: U,
    marginRight: U,
    marginBottom: U,
    marginLeft: U,
    rotate: $t,
    rotateX: $t,
    rotateY: $t,
    rotateZ: $t,
    scale: to,
    scaleX: to,
    scaleY: to,
    scaleZ: to,
    skew: $t,
    skewX: $t,
    skewY: $t,
    distance: U,
    translateX: U,
    translateY: U,
    translateZ: U,
    x: U,
    y: U,
    z: U,
    perspective: U,
    transformPerspective: U,
    opacity: qr,
    originX: Sf,
    originY: Sf,
    originZ: U,
    zIndex: xf,
    fillOpacity: qr,
    strokeOpacity: qr,
    numOctaves: xf
};
function Nu(e, t, n, r) {
    const {style: i, vars: o, transform: s, transformOrigin: a} = e;
    let u = !1
      , l = !1
      , c = !0;
    for (const f in t) {
        const d = t[f];
        if (Jh(f)) {
            o[f] = d;
            continue
        }
        const p = tm[f]
          , v = E0(d, p);
        if (Fn.has(f)) {
            if (u = !0,
            s[f] = v,
            !c)
                continue;
            d !== (p.default || 0) && (c = !1)
        } else
            f.startsWith("origin") ? (l = !0,
            a[f] = v) : i[f] = v
    }
    if (t.transform || (u || r ? i.transform = P0(e.transform, n, c, r) : i.transform && (i.transform = "none")),
    l) {
        const {originX: f="50%", originY: d="50%", originZ: p=0} = a;
        i.transformOrigin = `${f} ${d} ${p}`
    }
}
const zu = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
});
function nm(e, t, n) {
    for (const r in t)
        !Me(t[r]) && !qh(r, n) && (e[r] = t[r])
}
function A0({transformTemplate: e}, t, n) {
    return b.useMemo( () => {
        const r = zu();
        return Nu(r, t, {
            enableHardwareAcceleration: !n
        }, e),
        Object.assign({}, r.vars, r.style)
    }
    , [t])
}
function O0(e, t, n) {
    const r = e.style || {}
      , i = {};
    return nm(i, r, e),
    Object.assign(i, A0(e, t, n)),
    e.transformValues ? e.transformValues(i) : i
}
function R0(e, t, n) {
    const r = {}
      , i = O0(e, t, n);
    return e.drag && e.dragListener !== !1 && (r.draggable = !1,
    i.userSelect = i.WebkitUserSelect = i.WebkitTouchCallout = "none",
    i.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`),
    e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (r.tabIndex = 0),
    r.style = i,
    r
}
const M0 = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "transformValues", "custom", "inherit", "onLayoutAnimationStart", "onLayoutAnimationComplete", "onLayoutMeasure", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "ignoreStrict", "viewport"]);
function Go(e) {
    return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || M0.has(e)
}
let rm = e => !Go(e);
function L0(e) {
    e && (rm = t => t.startsWith("on") ? !Go(t) : e(t))
}
try {
    L0(require("@emotion/is-prop-valid").default)
} catch {}
function D0(e, t, n) {
    const r = {};
    for (const i in e)
        i === "values" && typeof e.values == "object" || (rm(i) || n === !0 && Go(i) || !t && !Go(i) || e.draggable && i.startsWith("onDrag")) && (r[i] = e[i]);
    return r
}
function Pf(e, t, n) {
    return typeof e == "string" ? e : U.transform(t + n * e)
}
function j0(e, t, n) {
    const r = Pf(t, e.x, e.width)
      , i = Pf(n, e.y, e.height);
    return `${r} ${i}`
}
const V0 = {
    offset: "stroke-dashoffset",
    array: "stroke-dasharray"
}
  , I0 = {
    offset: "strokeDashoffset",
    array: "strokeDasharray"
};
function N0(e, t, n=1, r=0, i=!0) {
    e.pathLength = 1;
    const o = i ? V0 : I0;
    e[o.offset] = U.transform(-r);
    const s = U.transform(t)
      , a = U.transform(n);
    e[o.array] = `${s} ${a}`
}
function Fu(e, {attrX: t, attrY: n, attrScale: r, originX: i, originY: o, pathLength: s, pathSpacing: a=1, pathOffset: u=0, ...l}, c, f, d) {
    if (Nu(e, l, c, d),
    f) {
        e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
        return
    }
    e.attrs = e.style,
    e.style = {};
    const {attrs: p, style: v, dimensions: g} = e;
    p.transform && (g && (v.transform = p.transform),
    delete p.transform),
    g && (i !== void 0 || o !== void 0 || v.transform) && (v.transformOrigin = j0(g, i !== void 0 ? i : .5, o !== void 0 ? o : .5)),
    t !== void 0 && (p.x = t),
    n !== void 0 && (p.y = n),
    r !== void 0 && (p.scale = r),
    s !== void 0 && N0(p, s, a, u, !1)
}
const im = () => ({
    ...zu(),
    attrs: {}
})
  , bu = e => typeof e == "string" && e.toLowerCase() === "svg";
function z0(e, t, n, r) {
    const i = b.useMemo( () => {
        const o = im();
        return Fu(o, t, {
            enableHardwareAcceleration: !1
        }, bu(r), e.transformTemplate),
        {
            ...o.attrs,
            style: {
                ...o.style
            }
        }
    }
    , [t]);
    if (e.style) {
        const o = {};
        nm(o, e.style, e),
        i.style = {
            ...o,
            ...i.style
        }
    }
    return i
}
function F0(e=!1) {
    return (n, r, i, {latestValues: o}, s) => {
        const u = (Iu(n) ? z0 : R0)(r, o, s, n)
          , c = {
            ...D0(r, typeof n == "string", e),
            ...u,
            ref: i
        }
          , {children: f} = r
          , d = b.useMemo( () => Me(f) ? f.get() : f, [f]);
        return b.createElement(n, {
            ...c,
            children: d
        })
    }
}
const Bu = e => e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
function om(e, {style: t, vars: n}, r, i) {
    Object.assign(e.style, t, i && i.getProjectionStyles(r));
    for (const o in n)
        e.style.setProperty(o, n[o])
}
const sm = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]);
function am(e, t, n, r) {
    om(e, t, void 0, r);
    for (const i in t.attrs)
        e.setAttribute(sm.has(i) ? i : Bu(i), t.attrs[i])
}
function Uu(e, t) {
    const {style: n} = e
      , r = {};
    for (const i in n)
        (Me(n[i]) || t.style && Me(t.style[i]) || qh(i, e)) && (r[i] = n[i]);
    return r
}
function lm(e, t) {
    const n = Uu(e, t);
    for (const r in e)
        if (Me(e[r]) || Me(t[r])) {
            const i = Ai.indexOf(r) !== -1 ? "attr" + r.charAt(0).toUpperCase() + r.substring(1) : r;
            n[i] = e[r]
        }
    return n
}
function Wu(e, t, n, r={}, i={}) {
    return typeof t == "function" && (t = t(n !== void 0 ? n : e.custom, r, i)),
    typeof t == "string" && (t = e.variants && e.variants[t]),
    typeof t == "function" && (t = t(n !== void 0 ? n : e.custom, r, i)),
    t
}
function b0(e) {
    const t = b.useRef(null);
    return t.current === null && (t.current = e()),
    t.current
}
const Yo = e => Array.isArray(e)
  , B0 = e => !!(e && typeof e == "object" && e.mix && e.toValue)
  , U0 = e => Yo(e) ? e[e.length - 1] || 0 : e;
function xo(e) {
    const t = Me(e) ? e.get() : e;
    return B0(t) ? t.toValue() : t
}
function W0({scrapeMotionValuesFromProps: e, createRenderState: t, onMount: n}, r, i, o) {
    const s = {
        latestValues: $0(r, i, o, e),
        renderState: t()
    };
    return n && (s.mount = a => n(r, a, s)),
    s
}
const um = e => (t, n) => {
    const r = b.useContext(Ss)
      , i = b.useContext(Du)
      , o = () => W0(e, t, r, i);
    return n ? o() : b0(o)
}
;
function $0(e, t, n, r) {
    const i = {}
      , o = r(e, {});
    for (const d in o)
        i[d] = xo(o[d]);
    let {initial: s, animate: a} = e;
    const u = Ts(e)
      , l = Gh(e);
    t && l && !u && e.inherit !== !1 && (s === void 0 && (s = t.initial),
    a === void 0 && (a = t.animate));
    let c = n ? n.initial === !1 : !1;
    c = c || s === !1;
    const f = c ? a : s;
    return f && typeof f != "boolean" && !Ps(f) && (Array.isArray(f) ? f : [f]).forEach(p => {
        const v = Wu(e, p);
        if (!v)
            return;
        const {transitionEnd: g, transition: P, ...y} = v;
        for (const h in y) {
            let m = y[h];
            if (Array.isArray(m)) {
                const w = c ? m.length - 1 : 0;
                m = m[w]
            }
            m !== null && (i[h] = m)
        }
        for (const h in g)
            i[h] = g[h]
    }
    ),
    i
}
const H0 = {
    useVisualState: um({
        scrapeMotionValuesFromProps: lm,
        createRenderState: im,
        onMount: (e, t, {renderState: n, latestValues: r}) => {
            try {
                n.dimensions = typeof t.getBBox == "function" ? t.getBBox() : t.getBoundingClientRect()
            } catch {
                n.dimensions = {
                    x: 0,
                    y: 0,
                    width: 0,
                    height: 0
                }
            }
            Fu(n, r, {
                enableHardwareAcceleration: !1
            }, bu(t.tagName), e.transformTemplate),
            am(t, n)
        }
    })
}
  , K0 = {
    useVisualState: um({
        scrapeMotionValuesFromProps: Uu,
        createRenderState: zu
    })
};
function Q0(e, {forwardMotionProps: t=!1}, n, r) {
    return {
        ...Iu(e) ? H0 : K0,
        preloadedFeatures: n,
        useRender: F0(t),
        createVisualElement: r,
        Component: e
    }
}
function Lt(e, t, n, r={
    passive: !0
}) {
    return e.addEventListener(t, n, r),
    () => e.removeEventListener(t, n)
}
const cm = e => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1;
function Cs(e, t="page") {
    return {
        point: {
            x: e[t + "X"],
            y: e[t + "Y"]
        }
    }
}
const G0 = e => t => cm(t) && e(t, Cs(t));
function jt(e, t, n, r) {
    return Lt(e, t, G0(n), r)
}
const Y0 = (e, t) => n => t(e(n))
  , an = (...e) => e.reduce(Y0);
function fm(e) {
    let t = null;
    return () => {
        const n = () => {
            t = null
        }
        ;
        return t === null ? (t = e,
        n) : !1
    }
}
const Tf = fm("dragHorizontal")
  , Ef = fm("dragVertical");
function dm(e) {
    let t = !1;
    if (e === "y")
        t = Ef();
    else if (e === "x")
        t = Tf();
    else {
        const n = Tf()
          , r = Ef();
        n && r ? t = () => {
            n(),
            r()
        }
        : (n && n(),
        r && r())
    }
    return t
}
function pm() {
    const e = dm(!0);
    return e ? (e(),
    !1) : !0
}
class vn {
    constructor(t) {
        this.isMounted = !1,
        this.node = t
    }
    update() {}
}
const ce = e => e;
function X0(e) {
    let t = []
      , n = []
      , r = 0
      , i = !1
      , o = !1;
    const s = new WeakSet
      , a = {
        schedule: (u, l=!1, c=!1) => {
            const f = c && i
              , d = f ? t : n;
            return l && s.add(u),
            d.indexOf(u) === -1 && (d.push(u),
            f && i && (r = t.length)),
            u
        }
        ,
        cancel: u => {
            const l = n.indexOf(u);
            l !== -1 && n.splice(l, 1),
            s.delete(u)
        }
        ,
        process: u => {
            if (i) {
                o = !0;
                return
            }
            if (i = !0,
            [t,n] = [n, t],
            n.length = 0,
            r = t.length,
            r)
                for (let l = 0; l < r; l++) {
                    const c = t[l];
                    c(u),
                    s.has(c) && (a.schedule(c),
                    e())
                }
            i = !1,
            o && (o = !1,
            a.process(u))
        }
    };
    return a
}
const no = ["prepare", "read", "update", "preRender", "render", "postRender"]
  , q0 = 40;
function Z0(e, t) {
    let n = !1
      , r = !0;
    const i = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , o = no.reduce( (f, d) => (f[d] = X0( () => n = !0),
    f), {})
      , s = f => o[f].process(i)
      , a = () => {
        const f = performance.now();
        n = !1,
        i.delta = r ? 1e3 / 60 : Math.max(Math.min(f - i.timestamp, q0), 1),
        i.timestamp = f,
        i.isProcessing = !0,
        no.forEach(s),
        i.isProcessing = !1,
        n && t && (r = !1,
        e(a))
    }
      , u = () => {
        n = !0,
        r = !0,
        i.isProcessing || e(a)
    }
    ;
    return {
        schedule: no.reduce( (f, d) => {
            const p = o[d];
            return f[d] = (v, g=!1, P=!1) => (n || u(),
            p.schedule(v, g, P)),
            f
        }
        , {}),
        cancel: f => no.forEach(d => o[d].cancel(f)),
        state: i,
        steps: o
    }
}
const {schedule: ie, cancel: Et, state: Ae, steps: ua} = Z0(typeof requestAnimationFrame < "u" ? requestAnimationFrame : ce, !0);
function Cf(e, t) {
    const n = "pointer" + (t ? "enter" : "leave")
      , r = "onHover" + (t ? "Start" : "End")
      , i = (o, s) => {
        if (o.type === "touch" || pm())
            return;
        const a = e.getProps();
        e.animationState && a.whileHover && e.animationState.setActive("whileHover", t),
        a[r] && ie.update( () => a[r](o, s))
    }
    ;
    return jt(e.current, n, i, {
        passive: !e.getProps()[r]
    })
}
class J0 extends vn {
    mount() {
        this.unmount = an(Cf(this.node, !0), Cf(this.node, !1))
    }
    unmount() {}
}
class e1 extends vn {
    constructor() {
        super(...arguments),
        this.isActive = !1
    }
    onFocus() {
        let t = !1;
        try {
            t = this.node.current.matches(":focus-visible")
        } catch {
            t = !0
        }
        !t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0),
        this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1),
        this.isActive = !1)
    }
    mount() {
        this.unmount = an(Lt(this.node.current, "focus", () => this.onFocus()), Lt(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}
const hm = (e, t) => t ? e === t ? !0 : hm(e, t.parentElement) : !1;
function ca(e, t) {
    if (!t)
        return;
    const n = new PointerEvent("pointer" + e);
    t(n, Cs(n))
}
class t1 extends vn {
    constructor() {
        super(...arguments),
        this.removeStartListeners = ce,
        this.removeEndListeners = ce,
        this.removeAccessibleListeners = ce,
        this.startPointerPress = (t, n) => {
            if (this.removeEndListeners(),
            this.isPressing)
                return;
            const r = this.node.getProps()
              , o = jt(window, "pointerup", (a, u) => {
                if (!this.checkPressEnd())
                    return;
                const {onTap: l, onTapCancel: c} = this.node.getProps();
                ie.update( () => {
                    hm(this.node.current, a.target) ? l && l(a, u) : c && c(a, u)
                }
                )
            }
            , {
                passive: !(r.onTap || r.onPointerUp)
            })
              , s = jt(window, "pointercancel", (a, u) => this.cancelPress(a, u), {
                passive: !(r.onTapCancel || r.onPointerCancel)
            });
            this.removeEndListeners = an(o, s),
            this.startPress(t, n)
        }
        ,
        this.startAccessiblePress = () => {
            const t = o => {
                if (o.key !== "Enter" || this.isPressing)
                    return;
                const s = a => {
                    a.key !== "Enter" || !this.checkPressEnd() || ca("up", (u, l) => {
                        const {onTap: c} = this.node.getProps();
                        c && ie.update( () => c(u, l))
                    }
                    )
                }
                ;
                this.removeEndListeners(),
                this.removeEndListeners = Lt(this.node.current, "keyup", s),
                ca("down", (a, u) => {
                    this.startPress(a, u)
                }
                )
            }
              , n = Lt(this.node.current, "keydown", t)
              , r = () => {
                this.isPressing && ca("cancel", (o, s) => this.cancelPress(o, s))
            }
              , i = Lt(this.node.current, "blur", r);
            this.removeAccessibleListeners = an(n, i)
        }
    }
    startPress(t, n) {
        this.isPressing = !0;
        const {onTapStart: r, whileTap: i} = this.node.getProps();
        i && this.node.animationState && this.node.animationState.setActive("whileTap", !0),
        r && ie.update( () => r(t, n))
    }
    checkPressEnd() {
        return this.removeEndListeners(),
        this.isPressing = !1,
        this.node.getProps().whileTap && this.node.animationState && this.node.animationState.setActive("whileTap", !1),
        !pm()
    }
    cancelPress(t, n) {
        if (!this.checkPressEnd())
            return;
        const {onTapCancel: r} = this.node.getProps();
        r && ie.update( () => r(t, n))
    }
    mount() {
        const t = this.node.getProps()
          , n = jt(this.node.current, "pointerdown", this.startPointerPress, {
            passive: !(t.onTapStart || t.onPointerStart)
        })
          , r = Lt(this.node.current, "focus", this.startAccessiblePress);
        this.removeStartListeners = an(n, r)
    }
    unmount() {
        this.removeStartListeners(),
        this.removeEndListeners(),
        this.removeAccessibleListeners()
    }
}
const Sl = new WeakMap
  , fa = new WeakMap
  , n1 = e => {
    const t = Sl.get(e.target);
    t && t(e)
}
  , r1 = e => {
    e.forEach(n1)
}
;
function i1({root: e, ...t}) {
    const n = e || document;
    fa.has(n) || fa.set(n, {});
    const r = fa.get(n)
      , i = JSON.stringify(t);
    return r[i] || (r[i] = new IntersectionObserver(r1,{
        root: e,
        ...t
    })),
    r[i]
}
function o1(e, t, n) {
    const r = i1(t);
    return Sl.set(e, n),
    r.observe(e),
    () => {
        Sl.delete(e),
        r.unobserve(e)
    }
}
const s1 = {
    some: 0,
    all: 1
};
class a1 extends vn {
    constructor() {
        super(...arguments),
        this.hasEnteredView = !1,
        this.isInView = !1
    }
    startObserver() {
        this.unmount();
        const {viewport: t={}} = this.node.getProps()
          , {root: n, margin: r, amount: i="some", once: o} = t
          , s = {
            root: n ? n.current : void 0,
            rootMargin: r,
            threshold: typeof i == "number" ? i : s1[i]
        }
          , a = u => {
            const {isIntersecting: l} = u;
            if (this.isInView === l || (this.isInView = l,
            o && !l && this.hasEnteredView))
                return;
            l && (this.hasEnteredView = !0),
            this.node.animationState && this.node.animationState.setActive("whileInView", l);
            const {onViewportEnter: c, onViewportLeave: f} = this.node.getProps()
              , d = l ? c : f;
            d && d(u)
        }
        ;
        return o1(this.node.current, s, a)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u")
            return;
        const {props: t, prevProps: n} = this.node;
        ["amount", "margin", "root"].some(l1(t, n)) && this.startObserver()
    }
    unmount() {}
}
function l1({viewport: e={}}, {viewport: t={}}={}) {
    return n => e[n] !== t[n]
}
const u1 = {
    inView: {
        Feature: a1
    },
    tap: {
        Feature: t1
    },
    focus: {
        Feature: e1
    },
    hover: {
        Feature: J0
    }
};
function mm(e, t) {
    if (!Array.isArray(t))
        return !1;
    const n = t.length;
    if (n !== e.length)
        return !1;
    for (let r = 0; r < n; r++)
        if (t[r] !== e[r])
            return !1;
    return !0
}
function c1(e) {
    const t = {};
    return e.values.forEach( (n, r) => t[r] = n.get()),
    t
}
function f1(e) {
    const t = {};
    return e.values.forEach( (n, r) => t[r] = n.getVelocity()),
    t
}
function ks(e, t, n) {
    const r = e.getProps();
    return Wu(r, t, n !== void 0 ? n : r.custom, c1(e), f1(e))
}
const d1 = "framerAppearId"
  , p1 = "data-" + Bu(d1);
let h1 = ce
  , _s = ce;
const Vt = e => e * 1e3
  , Tt = e => e / 1e3
  , m1 = {
    current: !1
}
  , vm = e => Array.isArray(e) && typeof e[0] == "number";
function ym(e) {
    return !!(!e || typeof e == "string" && gm[e] || vm(e) || Array.isArray(e) && e.every(ym))
}
const br = ([e,t,n,r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`
  , gm = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: br([0, .65, .55, 1]),
    circOut: br([.55, 0, 1, .45]),
    backIn: br([.31, .01, .66, -.59]),
    backOut: br([.33, 1.53, .69, .99])
};
function wm(e) {
    if (e)
        return vm(e) ? br(e) : Array.isArray(e) ? e.map(wm) : gm[e]
}
function v1(e, t, n, {delay: r=0, duration: i, repeat: o=0, repeatType: s="loop", ease: a, times: u}={}) {
    const l = {
        [t]: n
    };
    u && (l.offset = u);
    const c = wm(a);
    return Array.isArray(c) && (l.easing = c),
    e.animate(l, {
        delay: r,
        duration: i,
        easing: Array.isArray(c) ? "linear" : c,
        fill: "both",
        iterations: o + 1,
        direction: s === "reverse" ? "alternate" : "normal"
    })
}
function y1(e, {repeat: t, repeatType: n="loop"}) {
    const r = t && n !== "loop" && t % 2 === 1 ? 0 : e.length - 1;
    return e[r]
}
const Sm = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e
  , g1 = 1e-7
  , w1 = 12;
function S1(e, t, n, r, i) {
    let o, s, a = 0;
    do
        s = t + (n - t) / 2,
        o = Sm(s, r, i) - e,
        o > 0 ? n = s : t = s;
    while (Math.abs(o) > g1 && ++a < w1);
    return s
}
function Mi(e, t, n, r) {
    if (e === t && n === r)
        return ce;
    const i = o => S1(o, 0, 1, e, n);
    return o => o === 0 || o === 1 ? o : Sm(i(o), t, r)
}
const x1 = Mi(.42, 0, 1, 1)
  , P1 = Mi(0, 0, .58, 1)
  , xm = Mi(.42, 0, .58, 1)
  , Pm = e => Array.isArray(e) && typeof e[0] != "number"
  , Tm = e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2
  , Em = e => t => 1 - e(1 - t)
  , Cm = e => 1 - Math.sin(Math.acos(e))
  , $u = Em(Cm)
  , T1 = Tm($u)
  , km = Mi(.33, 1.53, .69, .99)
  , Hu = Em(km)
  , E1 = Tm(Hu)
  , C1 = e => (e *= 2) < 1 ? .5 * Hu(e) : .5 * (2 - Math.pow(2, -10 * (e - 1)))
  , k1 = {
    linear: ce,
    easeIn: x1,
    easeInOut: xm,
    easeOut: P1,
    circIn: Cm,
    circInOut: T1,
    circOut: $u,
    backIn: Hu,
    backInOut: E1,
    backOut: km,
    anticipate: C1
}
  , kf = e => {
    if (Array.isArray(e)) {
        _s(e.length === 4);
        const [t,n,r,i] = e;
        return Mi(t, n, r, i)
    } else if (typeof e == "string")
        return k1[e];
    return e
}
  , Ku = (e, t) => n => !!(Oi(n) && C0.test(n) && n.startsWith(e) || t && Object.prototype.hasOwnProperty.call(n, t))
  , _m = (e, t, n) => r => {
    if (!Oi(r))
        return r;
    const [i,o,s,a] = r.match(Es);
    return {
        [e]: parseFloat(i),
        [t]: parseFloat(o),
        [n]: parseFloat(s),
        alpha: a !== void 0 ? parseFloat(a) : 1
    }
}
  , _1 = e => fn(0, 255, e)
  , da = {
    ...bn,
    transform: e => Math.round(_1(e))
}
  , An = {
    test: Ku("rgb", "red"),
    parse: _m("red", "green", "blue"),
    transform: ({red: e, green: t, blue: n, alpha: r=1}) => "rgba(" + da.transform(e) + ", " + da.transform(t) + ", " + da.transform(n) + ", " + Zr(qr.transform(r)) + ")"
};
function A1(e) {
    let t = ""
      , n = ""
      , r = ""
      , i = "";
    return e.length > 5 ? (t = e.substring(1, 3),
    n = e.substring(3, 5),
    r = e.substring(5, 7),
    i = e.substring(7, 9)) : (t = e.substring(1, 2),
    n = e.substring(2, 3),
    r = e.substring(3, 4),
    i = e.substring(4, 5),
    t += t,
    n += n,
    r += r,
    i += i),
    {
        red: parseInt(t, 16),
        green: parseInt(n, 16),
        blue: parseInt(r, 16),
        alpha: i ? parseInt(i, 16) / 255 : 1
    }
}
const xl = {
    test: Ku("#"),
    parse: A1,
    transform: An.transform
}
  , tr = {
    test: Ku("hsl", "hue"),
    parse: _m("hue", "saturation", "lightness"),
    transform: ({hue: e, saturation: t, lightness: n, alpha: r=1}) => "hsla(" + Math.round(e) + ", " + Pt.transform(Zr(t)) + ", " + Pt.transform(Zr(n)) + ", " + Zr(qr.transform(r)) + ")"
}
  , De = {
    test: e => An.test(e) || xl.test(e) || tr.test(e),
    parse: e => An.test(e) ? An.parse(e) : tr.test(e) ? tr.parse(e) : xl.parse(e),
    transform: e => Oi(e) ? e : e.hasOwnProperty("red") ? An.transform(e) : tr.transform(e)
}
  , re = (e, t, n) => -n * e + n * t + e;
function pa(e, t, n) {
    return n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
}
function O1({hue: e, saturation: t, lightness: n, alpha: r}) {
    e /= 360,
    t /= 100,
    n /= 100;
    let i = 0
      , o = 0
      , s = 0;
    if (!t)
        i = o = s = n;
    else {
        const a = n < .5 ? n * (1 + t) : n + t - n * t
          , u = 2 * n - a;
        i = pa(u, a, e + 1 / 3),
        o = pa(u, a, e),
        s = pa(u, a, e - 1 / 3)
    }
    return {
        red: Math.round(i * 255),
        green: Math.round(o * 255),
        blue: Math.round(s * 255),
        alpha: r
    }
}
const ha = (e, t, n) => {
    const r = e * e;
    return Math.sqrt(Math.max(0, n * (t * t - r) + r))
}
  , R1 = [xl, An, tr]
  , M1 = e => R1.find(t => t.test(e));
function _f(e) {
    const t = M1(e);
    let n = t.parse(e);
    return t === tr && (n = O1(n)),
    n
}
const Am = (e, t) => {
    const n = _f(e)
      , r = _f(t)
      , i = {
        ...n
    };
    return o => (i.red = ha(n.red, r.red, o),
    i.green = ha(n.green, r.green, o),
    i.blue = ha(n.blue, r.blue, o),
    i.alpha = re(n.alpha, r.alpha, o),
    An.transform(i))
}
;
function L1(e) {
    var t, n;
    return isNaN(e) && Oi(e) && (((t = e.match(Es)) === null || t === void 0 ? void 0 : t.length) || 0) + (((n = e.match(em)) === null || n === void 0 ? void 0 : n.length) || 0) > 0
}
const Om = {
    regex: T0,
    countKey: "Vars",
    token: "${v}",
    parse: ce
}
  , Rm = {
    regex: em,
    countKey: "Colors",
    token: "${c}",
    parse: De.parse
}
  , Mm = {
    regex: Es,
    countKey: "Numbers",
    token: "${n}",
    parse: bn.parse
};
function ma(e, {regex: t, countKey: n, token: r, parse: i}) {
    const o = e.tokenised.match(t);
    o && (e["num" + n] = o.length,
    e.tokenised = e.tokenised.replace(t, r),
    e.values.push(...o.map(i)))
}
function Xo(e) {
    const t = e.toString()
      , n = {
        value: t,
        tokenised: t,
        values: [],
        numVars: 0,
        numColors: 0,
        numNumbers: 0
    };
    return n.value.includes("var(--") && ma(n, Om),
    ma(n, Rm),
    ma(n, Mm),
    n
}
function Lm(e) {
    return Xo(e).values
}
function Dm(e) {
    const {values: t, numColors: n, numVars: r, tokenised: i} = Xo(e)
      , o = t.length;
    return s => {
        let a = i;
        for (let u = 0; u < o; u++)
            u < r ? a = a.replace(Om.token, s[u]) : u < r + n ? a = a.replace(Rm.token, De.transform(s[u])) : a = a.replace(Mm.token, Zr(s[u]));
        return a
    }
}
const D1 = e => typeof e == "number" ? 0 : e;
function j1(e) {
    const t = Lm(e);
    return Dm(e)(t.map(D1))
}
const dn = {
    test: L1,
    parse: Lm,
    createTransformer: Dm,
    getAnimatableNone: j1
}
  , jm = (e, t) => n => `${n > 0 ? t : e}`;
function Vm(e, t) {
    return typeof e == "number" ? n => re(e, t, n) : De.test(e) ? Am(e, t) : e.startsWith("var(") ? jm(e, t) : Nm(e, t)
}
const Im = (e, t) => {
    const n = [...e]
      , r = n.length
      , i = e.map( (o, s) => Vm(o, t[s]));
    return o => {
        for (let s = 0; s < r; s++)
            n[s] = i[s](o);
        return n
    }
}
  , V1 = (e, t) => {
    const n = {
        ...e,
        ...t
    }
      , r = {};
    for (const i in n)
        e[i] !== void 0 && t[i] !== void 0 && (r[i] = Vm(e[i], t[i]));
    return i => {
        for (const o in r)
            n[o] = r[o](i);
        return n
    }
}
  , Nm = (e, t) => {
    const n = dn.createTransformer(t)
      , r = Xo(e)
      , i = Xo(t);
    return r.numVars === i.numVars && r.numColors === i.numColors && r.numNumbers >= i.numNumbers ? an(Im(r.values, i.values), n) : jm(e, t)
}
  , yr = (e, t, n) => {
    const r = t - e;
    return r === 0 ? 1 : (n - e) / r
}
  , Af = (e, t) => n => re(e, t, n);
function I1(e) {
    return typeof e == "number" ? Af : typeof e == "string" ? De.test(e) ? Am : Nm : Array.isArray(e) ? Im : typeof e == "object" ? V1 : Af
}
function N1(e, t, n) {
    const r = []
      , i = n || I1(e[0])
      , o = e.length - 1;
    for (let s = 0; s < o; s++) {
        let a = i(e[s], e[s + 1]);
        if (t) {
            const u = Array.isArray(t) ? t[s] || ce : t;
            a = an(u, a)
        }
        r.push(a)
    }
    return r
}
function zm(e, t, {clamp: n=!0, ease: r, mixer: i}={}) {
    const o = e.length;
    if (_s(o === t.length),
    o === 1)
        return () => t[0];
    e[0] > e[o - 1] && (e = [...e].reverse(),
    t = [...t].reverse());
    const s = N1(t, r, i)
      , a = s.length
      , u = l => {
        let c = 0;
        if (a > 1)
            for (; c < e.length - 2 && !(l < e[c + 1]); c++)
                ;
        const f = yr(e[c], e[c + 1], l);
        return s[c](f)
    }
    ;
    return n ? l => u(fn(e[0], e[o - 1], l)) : u
}
function Fm(e, t) {
    const n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
        const i = yr(0, t, r);
        e.push(re(n, 1, i))
    }
}
function bm(e) {
    const t = [0];
    return Fm(t, e.length - 1),
    t
}
function z1(e, t) {
    return e.map(n => n * t)
}
function F1(e, t) {
    return e.map( () => t || xm).splice(0, e.length - 1)
}
function qo({duration: e=300, keyframes: t, times: n, ease: r="easeInOut"}) {
    const i = Pm(r) ? r.map(kf) : kf(r)
      , o = {
        done: !1,
        value: t[0]
    }
      , s = z1(n && n.length === t.length ? n : bm(t), e)
      , a = zm(s, t, {
        ease: Array.isArray(i) ? i : F1(t, i)
    });
    return {
        calculatedDuration: e,
        next: u => (o.value = a(u),
        o.done = u >= e,
        o)
    }
}
function Bm(e, t) {
    return t ? e * (1e3 / t) : 0
}
const b1 = 5;
function Um(e, t, n) {
    const r = Math.max(t - b1, 0);
    return Bm(n - e(r), t - r)
}
const va = .001
  , B1 = .01
  , Of = 10
  , U1 = .05
  , W1 = 1;
function $1({duration: e=800, bounce: t=.25, velocity: n=0, mass: r=1}) {
    let i, o;
    h1(e <= Vt(Of));
    let s = 1 - t;
    s = fn(U1, W1, s),
    e = fn(B1, Of, Tt(e)),
    s < 1 ? (i = l => {
        const c = l * s
          , f = c * e
          , d = c - n
          , p = Pl(l, s)
          , v = Math.exp(-f);
        return va - d / p * v
    }
    ,
    o = l => {
        const f = l * s * e
          , d = f * n + n
          , p = Math.pow(s, 2) * Math.pow(l, 2) * e
          , v = Math.exp(-f)
          , g = Pl(Math.pow(l, 2), s);
        return (-i(l) + va > 0 ? -1 : 1) * ((d - p) * v) / g
    }
    ) : (i = l => {
        const c = Math.exp(-l * e)
          , f = (l - n) * e + 1;
        return -va + c * f
    }
    ,
    o = l => {
        const c = Math.exp(-l * e)
          , f = (n - l) * (e * e);
        return c * f
    }
    );
    const a = 5 / e
      , u = K1(i, o, a);
    if (e = Vt(e),
    isNaN(u))
        return {
            stiffness: 100,
            damping: 10,
            duration: e
        };
    {
        const l = Math.pow(u, 2) * r;
        return {
            stiffness: l,
            damping: s * 2 * Math.sqrt(r * l),
            duration: e
        }
    }
}
const H1 = 12;
function K1(e, t, n) {
    let r = n;
    for (let i = 1; i < H1; i++)
        r = r - e(r) / t(r);
    return r
}
function Pl(e, t) {
    return e * Math.sqrt(1 - t * t)
}
const Q1 = ["duration", "bounce"]
  , G1 = ["stiffness", "damping", "mass"];
function Rf(e, t) {
    return t.some(n => e[n] !== void 0)
}
function Y1(e) {
    let t = {
        velocity: 0,
        stiffness: 100,
        damping: 10,
        mass: 1,
        isResolvedFromDuration: !1,
        ...e
    };
    if (!Rf(e, G1) && Rf(e, Q1)) {
        const n = $1(e);
        t = {
            ...t,
            ...n,
            velocity: 0,
            mass: 1
        },
        t.isResolvedFromDuration = !0
    }
    return t
}
function Qu({keyframes: e, restDelta: t, restSpeed: n, ...r}) {
    const i = e[0]
      , o = e[e.length - 1]
      , s = {
        done: !1,
        value: i
    }
      , {stiffness: a, damping: u, mass: l, velocity: c, duration: f, isResolvedFromDuration: d} = Y1(r)
      , p = c ? -Tt(c) : 0
      , v = u / (2 * Math.sqrt(a * l))
      , g = o - i
      , P = Tt(Math.sqrt(a / l))
      , y = Math.abs(g) < 5;
    n || (n = y ? .01 : 2),
    t || (t = y ? .005 : .5);
    let h;
    if (v < 1) {
        const m = Pl(P, v);
        h = w => {
            const S = Math.exp(-v * P * w);
            return o - S * ((p + v * P * g) / m * Math.sin(m * w) + g * Math.cos(m * w))
        }
    } else if (v === 1)
        h = m => o - Math.exp(-P * m) * (g + (p + P * g) * m);
    else {
        const m = P * Math.sqrt(v * v - 1);
        h = w => {
            const S = Math.exp(-v * P * w)
              , T = Math.min(m * w, 300);
            return o - S * ((p + v * P * g) * Math.sinh(T) + m * g * Math.cosh(T)) / m
        }
    }
    return {
        calculatedDuration: d && f || null,
        next: m => {
            const w = h(m);
            if (d)
                s.done = m >= f;
            else {
                let S = p;
                m !== 0 && (v < 1 ? S = Um(h, m, w) : S = 0);
                const T = Math.abs(S) <= n
                  , E = Math.abs(o - w) <= t;
                s.done = T && E
            }
            return s.value = s.done ? o : w,
            s
        }
    }
}
function Mf({keyframes: e, velocity: t=0, power: n=.8, timeConstant: r=325, bounceDamping: i=10, bounceStiffness: o=500, modifyTarget: s, min: a, max: u, restDelta: l=.5, restSpeed: c}) {
    const f = e[0]
      , d = {
        done: !1,
        value: f
    }
      , p = x => a !== void 0 && x < a || u !== void 0 && x > u
      , v = x => a === void 0 ? u : u === void 0 || Math.abs(a - x) < Math.abs(u - x) ? a : u;
    let g = n * t;
    const P = f + g
      , y = s === void 0 ? P : s(P);
    y !== P && (g = y - f);
    const h = x => -g * Math.exp(-x / r)
      , m = x => y + h(x)
      , w = x => {
        const M = h(x)
          , A = m(x);
        d.done = Math.abs(M) <= l,
        d.value = d.done ? y : A
    }
    ;
    let S, T;
    const E = x => {
        p(d.value) && (S = x,
        T = Qu({
            keyframes: [d.value, v(d.value)],
            velocity: Um(m, x, d.value),
            damping: i,
            stiffness: o,
            restDelta: l,
            restSpeed: c
        }))
    }
    ;
    return E(0),
    {
        calculatedDuration: null,
        next: x => {
            let M = !1;
            return !T && S === void 0 && (M = !0,
            w(x),
            E(x)),
            S !== void 0 && x > S ? T.next(x - S) : (!M && w(x),
            d)
        }
    }
}
const X1 = e => {
    const t = ({timestamp: n}) => e(n);
    return {
        start: () => ie.update(t, !0),
        stop: () => Et(t),
        now: () => Ae.isProcessing ? Ae.timestamp : performance.now()
    }
}
  , Tl = 2e4;
function El(e) {
    let t = 0;
    const n = 50;
    let r = e.next(t);
    for (; !r.done && t < Tl; )
        t += n,
        r = e.next(t);
    return t >= Tl ? 1 / 0 : t
}
const q1 = {
    decay: Mf,
    inertia: Mf,
    tween: qo,
    keyframes: qo,
    spring: Qu
};
function Zo({autoplay: e=!0, delay: t=0, driver: n=X1, keyframes: r, type: i="keyframes", repeat: o=0, repeatDelay: s=0, repeatType: a="loop", onPlay: u, onStop: l, onComplete: c, onUpdate: f, ...d}) {
    let p = 1, v = !1, g, P;
    const y = () => {
        P = new Promise(L => {
            g = L
        }
        )
    }
    ;
    y();
    let h;
    const m = q1[i] || qo;
    let w;
    m !== qo && typeof r[0] != "number" && (w = zm([0, 100], r, {
        clamp: !1
    }),
    r = [0, 100]);
    const S = m({
        ...d,
        keyframes: r
    });
    let T;
    a === "mirror" && (T = m({
        ...d,
        keyframes: [...r].reverse(),
        velocity: -(d.velocity || 0)
    }));
    let E = "idle"
      , x = null
      , M = null
      , A = null;
    S.calculatedDuration === null && o && (S.calculatedDuration = El(S));
    const {calculatedDuration: D} = S;
    let z = 1 / 0
      , W = 1 / 0;
    D !== null && (z = D + s,
    W = z * (o + 1) - s);
    let F = 0;
    const B = L => {
        if (M === null)
            return;
        p > 0 && (M = Math.min(M, L)),
        p < 0 && (M = Math.min(L - W / p, M)),
        x !== null ? F = x : F = Math.round(L - M) * p;
        const V = F - t * (p >= 0 ? 1 : -1)
          , de = p >= 0 ? V < 0 : V > W;
        F = Math.max(V, 0),
        E === "finished" && x === null && (F = W);
        let C = F
          , Ct = S;
        if (o) {
            const pe = F / z;
            let X = Math.floor(pe)
              , he = pe % 1;
            !he && pe >= 1 && (he = 1),
            he === 1 && X--,
            X = Math.min(X, o + 1);
            const kt = !!(X % 2);
            kt && (a === "reverse" ? (he = 1 - he,
            s && (he -= s / z)) : a === "mirror" && (Ct = T));
            let Bt = fn(0, 1, he);
            F > W && (Bt = a === "reverse" && kt ? 1 : 0),
            C = Bt * z
        }
        const I = de ? {
            done: !1,
            value: r[0]
        } : Ct.next(C);
        w && (I.value = w(I.value));
        let {done: G} = I;
        !de && D !== null && (G = p >= 0 ? F >= W : F <= 0);
        const we = x === null && (E === "finished" || E === "running" && G);
        return f && f(I.value),
        we && j(),
        I
    }
      , $ = () => {
        h && h.stop(),
        h = void 0
    }
      , oe = () => {
        E = "idle",
        $(),
        g(),
        y(),
        M = A = null
    }
      , j = () => {
        E = "finished",
        c && c(),
        $(),
        g()
    }
      , R = () => {
        if (v)
            return;
        h || (h = n(B));
        const L = h.now();
        u && u(),
        x !== null ? M = L - x : (!M || E === "finished") && (M = L),
        E === "finished" && y(),
        A = M,
        x = null,
        E = "running",
        h.start()
    }
    ;
    e && R();
    const _ = {
        then(L, V) {
            return P.then(L, V)
        },
        get time() {
            return Tt(F)
        },
        set time(L) {
            L = Vt(L),
            F = L,
            x !== null || !h || p === 0 ? x = L : M = h.now() - L / p
        },
        get duration() {
            const L = S.calculatedDuration === null ? El(S) : S.calculatedDuration;
            return Tt(L)
        },
        get speed() {
            return p
        },
        set speed(L) {
            L === p || !h || (p = L,
            _.time = Tt(F))
        },
        get state() {
            return E
        },
        play: R,
        pause: () => {
            E = "paused",
            x = F
        }
        ,
        stop: () => {
            v = !0,
            E !== "idle" && (E = "idle",
            l && l(),
            oe())
        }
        ,
        cancel: () => {
            A !== null && B(A),
            oe()
        }
        ,
        complete: () => {
            E = "finished"
        }
        ,
        sample: L => (M = 0,
        B(L))
    };
    return _
}
function Wm(e) {
    let t;
    return () => (t === void 0 && (t = e()),
    t)
}
const Z1 = Wm( () => Object.hasOwnProperty.call(Element.prototype, "animate"))
  , J1 = new Set(["opacity", "clipPath", "filter", "transform", "backgroundColor"])
  , ro = 10
  , ew = 2e4
  , tw = (e, t) => t.type === "spring" || e === "backgroundColor" || !ym(t.ease);
function nw(e, t, {onUpdate: n, onComplete: r, ...i}) {
    if (!(Z1() && J1.has(t) && !i.repeatDelay && i.repeatType !== "mirror" && i.damping !== 0 && i.type !== "inertia"))
        return !1;
    let s = !1, a, u;
    const l = () => {
        u = new Promise(h => {
            a = h
        }
        )
    }
    ;
    l();
    let {keyframes: c, duration: f=300, ease: d, times: p} = i;
    if (tw(t, i)) {
        const h = Zo({
            ...i,
            repeat: 0,
            delay: 0
        });
        let m = {
            done: !1,
            value: c[0]
        };
        const w = [];
        let S = 0;
        for (; !m.done && S < ew; )
            m = h.sample(S),
            w.push(m.value),
            S += ro;
        p = void 0,
        c = w,
        f = S - ro,
        d = "linear"
    }
    const v = v1(e.owner.current, t, c, {
        ...i,
        duration: f,
        ease: d,
        times: p
    })
      , g = () => v.cancel()
      , P = () => {
        ie.update(g),
        a(),
        l()
    }
    ;
    return v.onfinish = () => {
        e.set(y1(c, i)),
        r && r(),
        P()
    }
    ,
    {
        then(h, m) {
            return u.then(h, m)
        },
        attachTimeline(h) {
            return v.timeline = h,
            v.onfinish = null,
            ce
        },
        get time() {
            return Tt(v.currentTime || 0)
        },
        set time(h) {
            v.currentTime = Vt(h)
        },
        get speed() {
            return v.playbackRate
        },
        set speed(h) {
            v.playbackRate = h
        },
        get duration() {
            return Tt(f)
        },
        play: () => {
            s || (v.play(),
            Et(g))
        }
        ,
        pause: () => v.pause(),
        stop: () => {
            if (s = !0,
            v.playState === "idle")
                return;
            const {currentTime: h} = v;
            if (h) {
                const m = Zo({
                    ...i,
                    autoplay: !1
                });
                e.setWithVelocity(m.sample(h - ro).value, m.sample(h).value, ro)
            }
            P()
        }
        ,
        complete: () => v.finish(),
        cancel: P
    }
}
function rw({keyframes: e, delay: t, onUpdate: n, onComplete: r}) {
    const i = () => (n && n(e[e.length - 1]),
    r && r(),
    {
        time: 0,
        speed: 1,
        duration: 0,
        play: ce,
        pause: ce,
        stop: ce,
        then: o => (o(),
        Promise.resolve()),
        cancel: ce,
        complete: ce
    });
    return t ? Zo({
        keyframes: [0, 1],
        duration: 0,
        delay: t,
        onComplete: i
    }) : i()
}
const iw = {
    type: "spring",
    stiffness: 500,
    damping: 25,
    restSpeed: 10
}
  , ow = e => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10
})
  , sw = {
    type: "keyframes",
    duration: .8
}
  , aw = {
    type: "keyframes",
    ease: [.25, .1, .35, 1],
    duration: .3
}
  , lw = (e, {keyframes: t}) => t.length > 2 ? sw : Fn.has(e) ? e.startsWith("scale") ? ow(t[1]) : iw : aw
  , Cl = (e, t) => e === "zIndex" ? !1 : !!(typeof t == "number" || Array.isArray(t) || typeof t == "string" && (dn.test(t) || t === "0") && !t.startsWith("url("))
  , uw = new Set(["brightness", "contrast", "saturate", "opacity"]);
function cw(e) {
    const [t,n] = e.slice(0, -1).split("(");
    if (t === "drop-shadow")
        return e;
    const [r] = n.match(Es) || [];
    if (!r)
        return e;
    const i = n.replace(r, "");
    let o = uw.has(t) ? 1 : 0;
    return r !== n && (o *= 100),
    t + "(" + o + i + ")"
}
const fw = /([a-z-]*)\(.*?\)/g
  , kl = {
    ...dn,
    getAnimatableNone: e => {
        const t = e.match(fw);
        return t ? t.map(cw).join(" ") : e
    }
}
  , dw = {
    ...tm,
    color: De,
    backgroundColor: De,
    outlineColor: De,
    fill: De,
    stroke: De,
    borderColor: De,
    borderTopColor: De,
    borderRightColor: De,
    borderBottomColor: De,
    borderLeftColor: De,
    filter: kl,
    WebkitFilter: kl
}
  , Gu = e => dw[e];
function $m(e, t) {
    let n = Gu(e);
    return n !== kl && (n = dn),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
}
const Hm = e => /^0[^.\s]+$/.test(e);
function pw(e) {
    if (typeof e == "number")
        return e === 0;
    if (e !== null)
        return e === "none" || e === "0" || Hm(e)
}
function hw(e, t, n, r) {
    const i = Cl(t, n);
    let o;
    Array.isArray(n) ? o = [...n] : o = [null, n];
    const s = r.from !== void 0 ? r.from : e.get();
    let a;
    const u = [];
    for (let l = 0; l < o.length; l++)
        o[l] === null && (o[l] = l === 0 ? s : o[l - 1]),
        pw(o[l]) && u.push(l),
        typeof o[l] == "string" && o[l] !== "none" && o[l] !== "0" && (a = o[l]);
    if (i && u.length && a)
        for (let l = 0; l < u.length; l++) {
            const c = u[l];
            o[c] = $m(t, a)
        }
    return o
}
function mw({when: e, delay: t, delayChildren: n, staggerChildren: r, staggerDirection: i, repeat: o, repeatType: s, repeatDelay: a, from: u, elapsed: l, ...c}) {
    return !!Object.keys(c).length
}
function Km(e, t) {
    return e[t] || e.default || e
}
const Yu = (e, t, n, r={}) => i => {
    const o = Km(r, e) || {}
      , s = o.delay || r.delay || 0;
    let {elapsed: a=0} = r;
    a = a - Vt(s);
    const u = hw(t, e, n, o)
      , l = u[0]
      , c = u[u.length - 1]
      , f = Cl(e, l)
      , d = Cl(e, c);
    let p = {
        keyframes: u,
        velocity: t.getVelocity(),
        ease: "easeOut",
        ...o,
        delay: -a,
        onUpdate: v => {
            t.set(v),
            o.onUpdate && o.onUpdate(v)
        }
        ,
        onComplete: () => {
            i(),
            o.onComplete && o.onComplete()
        }
    };
    if (mw(o) || (p = {
        ...p,
        ...lw(e, p)
    }),
    p.duration && (p.duration = Vt(p.duration)),
    p.repeatDelay && (p.repeatDelay = Vt(p.repeatDelay)),
    !f || !d || m1.current || o.type === !1)
        return rw(p);
    if (t.owner && t.owner.current instanceof HTMLElement && !t.owner.getProps().onUpdate) {
        const v = nw(t, e, p);
        if (v)
            return v
    }
    return Zo(p)
}
;
function Jo(e) {
    return !!(Me(e) && e.add)
}
const vw = e => /^\-?\d*\.?\d+$/.test(e);
function Xu(e, t) {
    e.indexOf(t) === -1 && e.push(t)
}
function As(e, t) {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
class qu {
    constructor() {
        this.subscriptions = []
    }
    add(t) {
        return Xu(this.subscriptions, t),
        () => As(this.subscriptions, t)
    }
    notify(t, n, r) {
        const i = this.subscriptions.length;
        if (i)
            if (i === 1)
                this.subscriptions[0](t, n, r);
            else
                for (let o = 0; o < i; o++) {
                    const s = this.subscriptions[o];
                    s && s(t, n, r)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
const yw = e => !isNaN(parseFloat(e));
class gw {
    constructor(t, n={}) {
        this.version = "10.15.1",
        this.timeDelta = 0,
        this.lastUpdated = 0,
        this.canTrackVelocity = !1,
        this.events = {},
        this.updateAndNotify = (r, i=!0) => {
            this.prev = this.current,
            this.current = r;
            const {delta: o, timestamp: s} = Ae;
            this.lastUpdated !== s && (this.timeDelta = o,
            this.lastUpdated = s,
            ie.postRender(this.scheduleVelocityCheck)),
            this.prev !== this.current && this.events.change && this.events.change.notify(this.current),
            this.events.velocityChange && this.events.velocityChange.notify(this.getVelocity()),
            i && this.events.renderRequest && this.events.renderRequest.notify(this.current)
        }
        ,
        this.scheduleVelocityCheck = () => ie.postRender(this.velocityCheck),
        this.velocityCheck = ({timestamp: r}) => {
            r !== this.lastUpdated && (this.prev = this.current,
            this.events.velocityChange && this.events.velocityChange.notify(this.getVelocity()))
        }
        ,
        this.hasAnimated = !1,
        this.prev = this.current = t,
        this.canTrackVelocity = yw(this.current),
        this.owner = n.owner
    }
    onChange(t) {
        return this.on("change", t)
    }
    on(t, n) {
        this.events[t] || (this.events[t] = new qu);
        const r = this.events[t].add(n);
        return t === "change" ? () => {
            r(),
            ie.read( () => {
                this.events.change.getSize() || this.stop()
            }
            )
        }
        : r
    }
    clearListeners() {
        for (const t in this.events)
            this.events[t].clear()
    }
    attach(t, n) {
        this.passiveEffect = t,
        this.stopPassiveEffect = n
    }
    set(t, n=!0) {
        !n || !this.passiveEffect ? this.updateAndNotify(t, n) : this.passiveEffect(t, this.updateAndNotify)
    }
    setWithVelocity(t, n, r) {
        this.set(n),
        this.prev = t,
        this.timeDelta = r
    }
    jump(t) {
        this.updateAndNotify(t),
        this.prev = t,
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        return this.canTrackVelocity ? Bm(parseFloat(this.current) - parseFloat(this.prev), this.timeDelta) : 0
    }
    start(t) {
        return this.stop(),
        new Promise(n => {
            this.hasAnimated = !0,
            this.animation = t(n),
            this.events.animationStart && this.events.animationStart.notify()
        }
        ).then( () => {
            this.events.animationComplete && this.events.animationComplete.notify(),
            this.clearAnimation()
        }
        )
    }
    stop() {
        this.animation && (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
}
function gr(e, t) {
    return new gw(e,t)
}
const Qm = e => t => t.test(e)
  , ww = {
    test: e => e === "auto",
    parse: e => e
}
  , Gm = [bn, U, Pt, $t, _0, k0, ww]
  , jr = e => Gm.find(Qm(e))
  , Sw = [...Gm, De, dn]
  , xw = e => Sw.find(Qm(e));
function Pw(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, gr(n))
}
function Tw(e, t) {
    const n = ks(e, t);
    let {transitionEnd: r={}, transition: i={}, ...o} = n ? e.makeTargetAnimatable(n, !1) : {};
    o = {
        ...o,
        ...r
    };
    for (const s in o) {
        const a = U0(o[s]);
        Pw(e, s, a)
    }
}
function Ew(e, t, n) {
    var r, i;
    const o = Object.keys(t).filter(a => !e.hasValue(a))
      , s = o.length;
    if (s)
        for (let a = 0; a < s; a++) {
            const u = o[a]
              , l = t[u];
            let c = null;
            Array.isArray(l) && (c = l[0]),
            c === null && (c = (i = (r = n[u]) !== null && r !== void 0 ? r : e.readValue(u)) !== null && i !== void 0 ? i : t[u]),
            c != null && (typeof c == "string" && (vw(c) || Hm(c)) ? c = parseFloat(c) : !xw(c) && dn.test(l) && (c = $m(u, l)),
            e.addValue(u, gr(c, {
                owner: e
            })),
            n[u] === void 0 && (n[u] = c),
            c !== null && e.setBaseTarget(u, c))
        }
}
function Cw(e, t) {
    return t ? (t[e] || t.default || t).from : void 0
}
function kw(e, t, n) {
    const r = {};
    for (const i in e) {
        const o = Cw(i, t);
        if (o !== void 0)
            r[i] = o;
        else {
            const s = n.getValue(i);
            s && (r[i] = s.get())
        }
    }
    return r
}
function _w({protectedKeys: e, needsAnimating: t}, n) {
    const r = e.hasOwnProperty(n) && t[n] !== !0;
    return t[n] = !1,
    r
}
function Zu(e, t, {delay: n=0, transitionOverride: r, type: i}={}) {
    let {transition: o=e.getDefaultTransition(), transitionEnd: s, ...a} = e.makeTargetAnimatable(t);
    const u = e.getValue("willChange");
    r && (o = r);
    const l = []
      , c = i && e.animationState && e.animationState.getState()[i];
    for (const f in a) {
        const d = e.getValue(f)
          , p = a[f];
        if (!d || p === void 0 || c && _w(c, f))
            continue;
        const v = {
            delay: n,
            elapsed: 0,
            ...o
        };
        if (window.HandoffAppearAnimations && !d.hasAnimated) {
            const P = e.getProps()[p1];
            P && (v.elapsed = window.HandoffAppearAnimations(P, f, d, ie))
        }
        d.start(Yu(f, d, p, e.shouldReduceMotion && Fn.has(f) ? {
            type: !1
        } : v));
        const g = d.animation;
        Jo(u) && (u.add(f),
        g.then( () => u.remove(f))),
        l.push(g)
    }
    return s && Promise.all(l).then( () => {
        s && Tw(e, s)
    }
    ),
    l
}
function _l(e, t, n={}) {
    const r = ks(e, t, n.custom);
    let {transition: i=e.getDefaultTransition() || {}} = r || {};
    n.transitionOverride && (i = n.transitionOverride);
    const o = r ? () => Promise.all(Zu(e, r, n)) : () => Promise.resolve()
      , s = e.variantChildren && e.variantChildren.size ? (u=0) => {
        const {delayChildren: l=0, staggerChildren: c, staggerDirection: f} = i;
        return Aw(e, t, l + u, c, f, n)
    }
    : () => Promise.resolve()
      , {when: a} = i;
    if (a) {
        const [u,l] = a === "beforeChildren" ? [o, s] : [s, o];
        return u().then( () => l())
    } else
        return Promise.all([o(), s(n.delay)])
}
function Aw(e, t, n=0, r=0, i=1, o) {
    const s = []
      , a = (e.variantChildren.size - 1) * r
      , u = i === 1 ? (l=0) => l * r : (l=0) => a - l * r;
    return Array.from(e.variantChildren).sort(Ow).forEach( (l, c) => {
        l.notify("AnimationStart", t),
        s.push(_l(l, t, {
            ...o,
            delay: n + u(c)
        }).then( () => l.notify("AnimationComplete", t)))
    }
    ),
    Promise.all(s)
}
function Ow(e, t) {
    return e.sortNodePosition(t)
}
function Rw(e, t, n={}) {
    e.notify("AnimationStart", t);
    let r;
    if (Array.isArray(t)) {
        const i = t.map(o => _l(e, o, n));
        r = Promise.all(i)
    } else if (typeof t == "string")
        r = _l(e, t, n);
    else {
        const i = typeof t == "function" ? ks(e, t, n.custom) : t;
        r = Promise.all(Zu(e, i, n))
    }
    return r.then( () => e.notify("AnimationComplete", t))
}
const Mw = [...ju].reverse()
  , Lw = ju.length;
function Dw(e) {
    return t => Promise.all(t.map( ({animation: n, options: r}) => Rw(e, n, r)))
}
function jw(e) {
    let t = Dw(e);
    const n = Iw();
    let r = !0;
    const i = (u, l) => {
        const c = ks(e, l);
        if (c) {
            const {transition: f, transitionEnd: d, ...p} = c;
            u = {
                ...u,
                ...p,
                ...d
            }
        }
        return u
    }
    ;
    function o(u) {
        t = u(e)
    }
    function s(u, l) {
        const c = e.getProps()
          , f = e.getVariantContext(!0) || {}
          , d = []
          , p = new Set;
        let v = {}
          , g = 1 / 0;
        for (let y = 0; y < Lw; y++) {
            const h = Mw[y]
              , m = n[h]
              , w = c[h] !== void 0 ? c[h] : f[h]
              , S = Si(w)
              , T = h === l ? m.isActive : null;
            T === !1 && (g = y);
            let E = w === f[h] && w !== c[h] && S;
            if (E && r && e.manuallyAnimateOnMount && (E = !1),
            m.protectedKeys = {
                ...v
            },
            !m.isActive && T === null || !w && !m.prevProp || Ps(w) || typeof w == "boolean")
                continue;
            const x = Vw(m.prevProp, w);
            let M = x || h === l && m.isActive && !E && S || y > g && S;
            const A = Array.isArray(w) ? w : [w];
            let D = A.reduce(i, {});
            T === !1 && (D = {});
            const {prevResolvedValues: z={}} = m
              , W = {
                ...z,
                ...D
            }
              , F = B => {
                M = !0,
                p.delete(B),
                m.needsAnimating[B] = !0
            }
            ;
            for (const B in W) {
                const $ = D[B]
                  , oe = z[B];
                v.hasOwnProperty(B) || ($ !== oe ? Yo($) && Yo(oe) ? !mm($, oe) || x ? F(B) : m.protectedKeys[B] = !0 : $ !== void 0 ? F(B) : p.add(B) : $ !== void 0 && p.has(B) ? F(B) : m.protectedKeys[B] = !0)
            }
            m.prevProp = w,
            m.prevResolvedValues = D,
            m.isActive && (v = {
                ...v,
                ...D
            }),
            r && e.blockInitialAnimation && (M = !1),
            M && !E && d.push(...A.map(B => ({
                animation: B,
                options: {
                    type: h,
                    ...u
                }
            })))
        }
        if (p.size) {
            const y = {};
            p.forEach(h => {
                const m = e.getBaseTarget(h);
                m !== void 0 && (y[h] = m)
            }
            ),
            d.push({
                animation: y
            })
        }
        let P = !!d.length;
        return r && c.initial === !1 && !e.manuallyAnimateOnMount && (P = !1),
        r = !1,
        P ? t(d) : Promise.resolve()
    }
    function a(u, l, c) {
        var f;
        if (n[u].isActive === l)
            return Promise.resolve();
        (f = e.variantChildren) === null || f === void 0 || f.forEach(p => {
            var v;
            return (v = p.animationState) === null || v === void 0 ? void 0 : v.setActive(u, l)
        }
        ),
        n[u].isActive = l;
        const d = s(c, u);
        for (const p in n)
            n[p].protectedKeys = {};
        return d
    }
    return {
        animateChanges: s,
        setActive: a,
        setAnimateFunction: o,
        getState: () => n
    }
}
function Vw(e, t) {
    return typeof t == "string" ? t !== e : Array.isArray(t) ? !mm(t, e) : !1
}
function gn(e=!1) {
    return {
        isActive: e,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}
function Iw() {
    return {
        animate: gn(!0),
        whileInView: gn(),
        whileHover: gn(),
        whileTap: gn(),
        whileDrag: gn(),
        whileFocus: gn(),
        exit: gn()
    }
}
class Nw extends vn {
    constructor(t) {
        super(t),
        t.animationState || (t.animationState = jw(t))
    }
    updateAnimationControlsSubscription() {
        const {animate: t} = this.node.getProps();
        this.unmount(),
        Ps(t) && (this.unmount = t.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        const {animate: t} = this.node.getProps()
          , {animate: n} = this.node.prevProps || {};
        t !== n && this.updateAnimationControlsSubscription()
    }
    unmount() {}
}
let zw = 0;
class Fw extends vn {
    constructor() {
        super(...arguments),
        this.id = zw++
    }
    update() {
        if (!this.node.presenceContext)
            return;
        const {isPresent: t, onExitComplete: n, custom: r} = this.node.presenceContext
          , {isPresent: i} = this.node.prevPresenceContext || {};
        if (!this.node.animationState || t === i)
            return;
        const o = this.node.animationState.setActive("exit", !t, {
            custom: r ?? this.node.getProps().custom
        });
        n && !t && o.then( () => n(this.id))
    }
    mount() {
        const {register: t} = this.node.presenceContext || {};
        t && (this.unmount = t(this.id))
    }
    unmount() {}
}
const bw = {
    animation: {
        Feature: Nw
    },
    exit: {
        Feature: Fw
    }
}
  , Lf = (e, t) => Math.abs(e - t);
function Bw(e, t) {
    const n = Lf(e.x, t.x)
      , r = Lf(e.y, t.y);
    return Math.sqrt(n ** 2 + r ** 2)
}
class Ym {
    constructor(t, n, {transformPagePoint: r}={}) {
        if (this.startEvent = null,
        this.lastMoveEvent = null,
        this.lastMoveEventInfo = null,
        this.handlers = {},
        this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const l = ga(this.lastMoveEventInfo, this.history)
              , c = this.startEvent !== null
              , f = Bw(l.offset, {
                x: 0,
                y: 0
            }) >= 3;
            if (!c && !f)
                return;
            const {point: d} = l
              , {timestamp: p} = Ae;
            this.history.push({
                ...d,
                timestamp: p
            });
            const {onStart: v, onMove: g} = this.handlers;
            c || (v && v(this.lastMoveEvent, l),
            this.startEvent = this.lastMoveEvent),
            g && g(this.lastMoveEvent, l)
        }
        ,
        this.handlePointerMove = (l, c) => {
            this.lastMoveEvent = l,
            this.lastMoveEventInfo = ya(c, this.transformPagePoint),
            ie.update(this.updatePoint, !0)
        }
        ,
        this.handlePointerUp = (l, c) => {
            if (this.end(),
            !(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const {onEnd: f, onSessionEnd: d} = this.handlers
              , p = ga(l.type === "pointercancel" ? this.lastMoveEventInfo : ya(c, this.transformPagePoint), this.history);
            this.startEvent && f && f(l, p),
            d && d(l, p)
        }
        ,
        !cm(t))
            return;
        this.handlers = n,
        this.transformPagePoint = r;
        const i = Cs(t)
          , o = ya(i, this.transformPagePoint)
          , {point: s} = o
          , {timestamp: a} = Ae;
        this.history = [{
            ...s,
            timestamp: a
        }];
        const {onSessionStart: u} = n;
        u && u(t, ga(o, this.history)),
        this.removeListeners = an(jt(window, "pointermove", this.handlePointerMove), jt(window, "pointerup", this.handlePointerUp), jt(window, "pointercancel", this.handlePointerUp))
    }
    updateHandlers(t) {
        this.handlers = t
    }
    end() {
        this.removeListeners && this.removeListeners(),
        Et(this.updatePoint)
    }
}
function ya(e, t) {
    return t ? {
        point: t(e.point)
    } : e
}
function Df(e, t) {
    return {
        x: e.x - t.x,
        y: e.y - t.y
    }
}
function ga({point: e}, t) {
    return {
        point: e,
        delta: Df(e, Xm(t)),
        offset: Df(e, Uw(t)),
        velocity: Ww(t, .1)
    }
}
function Uw(e) {
    return e[0]
}
function Xm(e) {
    return e[e.length - 1]
}
function Ww(e, t) {
    if (e.length < 2)
        return {
            x: 0,
            y: 0
        };
    let n = e.length - 1
      , r = null;
    const i = Xm(e);
    for (; n >= 0 && (r = e[n],
    !(i.timestamp - r.timestamp > Vt(t))); )
        n--;
    if (!r)
        return {
            x: 0,
            y: 0
        };
    const o = Tt(i.timestamp - r.timestamp);
    if (o === 0)
        return {
            x: 0,
            y: 0
        };
    const s = {
        x: (i.x - r.x) / o,
        y: (i.y - r.y) / o
    };
    return s.x === 1 / 0 && (s.x = 0),
    s.y === 1 / 0 && (s.y = 0),
    s
}
function Ge(e) {
    return e.max - e.min
}
function Al(e, t=0, n=.01) {
    return Math.abs(e - t) <= n
}
function jf(e, t, n, r=.5) {
    e.origin = r,
    e.originPoint = re(t.min, t.max, e.origin),
    e.scale = Ge(n) / Ge(t),
    (Al(e.scale, 1, 1e-4) || isNaN(e.scale)) && (e.scale = 1),
    e.translate = re(n.min, n.max, e.origin) - e.originPoint,
    (Al(e.translate) || isNaN(e.translate)) && (e.translate = 0)
}
function Jr(e, t, n, r) {
    jf(e.x, t.x, n.x, r ? r.originX : void 0),
    jf(e.y, t.y, n.y, r ? r.originY : void 0)
}
function Vf(e, t, n) {
    e.min = n.min + t.min,
    e.max = e.min + Ge(t)
}
function $w(e, t, n) {
    Vf(e.x, t.x, n.x),
    Vf(e.y, t.y, n.y)
}
function If(e, t, n) {
    e.min = t.min - n.min,
    e.max = e.min + Ge(t)
}
function ei(e, t, n) {
    If(e.x, t.x, n.x),
    If(e.y, t.y, n.y)
}
function Hw(e, {min: t, max: n}, r) {
    return t !== void 0 && e < t ? e = r ? re(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? re(n, e, r.max) : Math.min(e, n)),
    e
}
function Nf(e, t, n) {
    return {
        min: t !== void 0 ? e.min + t : void 0,
        max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
    }
}
function Kw(e, {top: t, left: n, bottom: r, right: i}) {
    return {
        x: Nf(e.x, n, i),
        y: Nf(e.y, t, r)
    }
}
function zf(e, t) {
    let n = t.min - e.min
      , r = t.max - e.max;
    return t.max - t.min < e.max - e.min && ([n,r] = [r, n]),
    {
        min: n,
        max: r
    }
}
function Qw(e, t) {
    return {
        x: zf(e.x, t.x),
        y: zf(e.y, t.y)
    }
}
function Gw(e, t) {
    let n = .5;
    const r = Ge(e)
      , i = Ge(t);
    return i > r ? n = yr(t.min, t.max - r, e.min) : r > i && (n = yr(e.min, e.max - i, t.min)),
    fn(0, 1, n)
}
function Yw(e, t) {
    const n = {};
    return t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
}
const Ol = .35;
function Xw(e=Ol) {
    return e === !1 ? e = 0 : e === !0 && (e = Ol),
    {
        x: Ff(e, "left", "right"),
        y: Ff(e, "top", "bottom")
    }
}
function Ff(e, t, n) {
    return {
        min: bf(e, t),
        max: bf(e, n)
    }
}
function bf(e, t) {
    return typeof e == "number" ? e : e[t] || 0
}
const Bf = () => ({
    translate: 0,
    scale: 1,
    origin: 0,
    originPoint: 0
})
  , nr = () => ({
    x: Bf(),
    y: Bf()
})
  , Uf = () => ({
    min: 0,
    max: 0
})
  , me = () => ({
    x: Uf(),
    y: Uf()
});
function mt(e) {
    return [e("x"), e("y")]
}
function qm({top: e, left: t, right: n, bottom: r}) {
    return {
        x: {
            min: t,
            max: n
        },
        y: {
            min: e,
            max: r
        }
    }
}
function qw({x: e, y: t}) {
    return {
        top: t.min,
        right: e.max,
        bottom: t.max,
        left: e.min
    }
}
function Zw(e, t) {
    if (!t)
        return e;
    const n = t({
        x: e.left,
        y: e.top
    })
      , r = t({
        x: e.right,
        y: e.bottom
    });
    return {
        top: n.y,
        left: n.x,
        bottom: r.y,
        right: r.x
    }
}
function wa(e) {
    return e === void 0 || e === 1
}
function Rl({scale: e, scaleX: t, scaleY: n}) {
    return !wa(e) || !wa(t) || !wa(n)
}
function Pn(e) {
    return Rl(e) || Zm(e) || e.z || e.rotate || e.rotateX || e.rotateY
}
function Zm(e) {
    return Wf(e.x) || Wf(e.y)
}
function Wf(e) {
    return e && e !== "0%"
}
function es(e, t, n) {
    const r = e - n
      , i = t * r;
    return n + i
}
function $f(e, t, n, r, i) {
    return i !== void 0 && (e = es(e, i, r)),
    es(e, n, r) + t
}
function Ml(e, t=0, n=1, r, i) {
    e.min = $f(e.min, t, n, r, i),
    e.max = $f(e.max, t, n, r, i)
}
function Jm(e, {x: t, y: n}) {
    Ml(e.x, t.translate, t.scale, t.originPoint),
    Ml(e.y, n.translate, n.scale, n.originPoint)
}
function Jw(e, t, n, r=!1) {
    const i = n.length;
    if (!i)
        return;
    t.x = t.y = 1;
    let o, s;
    for (let a = 0; a < i; a++) {
        o = n[a],
        s = o.projectionDelta;
        const u = o.instance;
        u && u.style && u.style.display === "contents" || (r && o.options.layoutScroll && o.scroll && o !== o.root && rr(e, {
            x: -o.scroll.offset.x,
            y: -o.scroll.offset.y
        }),
        s && (t.x *= s.x.scale,
        t.y *= s.y.scale,
        Jm(e, s)),
        r && Pn(o.latestValues) && rr(e, o.latestValues))
    }
    t.x = Hf(t.x),
    t.y = Hf(t.y)
}
function Hf(e) {
    return Number.isInteger(e) || e > 1.0000000000001 || e < .999999999999 ? e : 1
}
function Qt(e, t) {
    e.min = e.min + t,
    e.max = e.max + t
}
function Kf(e, t, [n,r,i]) {
    const o = t[i] !== void 0 ? t[i] : .5
      , s = re(e.min, e.max, o);
    Ml(e, t[n], t[r], s, t.scale)
}
const eS = ["x", "scaleX", "originX"]
  , tS = ["y", "scaleY", "originY"];
function rr(e, t) {
    Kf(e.x, t, eS),
    Kf(e.y, t, tS)
}
function ev(e, t) {
    return qm(Zw(e.getBoundingClientRect(), t))
}
function nS(e, t, n) {
    const r = ev(e, n)
      , {scroll: i} = t;
    return i && (Qt(r.x, i.offset.x),
    Qt(r.y, i.offset.y)),
    r
}
const rS = new WeakMap;
class iS {
    constructor(t) {
        this.openGlobalLock = null,
        this.isDragging = !1,
        this.currentDirection = null,
        this.originPoint = {
            x: 0,
            y: 0
        },
        this.constraints = !1,
        this.hasMutatedConstraints = !1,
        this.elastic = me(),
        this.visualElement = t
    }
    start(t, {snapToCursor: n=!1}={}) {
        const {presenceContext: r} = this.visualElement;
        if (r && r.isPresent === !1)
            return;
        const i = u => {
            this.stopAnimation(),
            n && this.snapToCursor(Cs(u, "page").point)
        }
          , o = (u, l) => {
            const {drag: c, dragPropagation: f, onDragStart: d} = this.getProps();
            if (c && !f && (this.openGlobalLock && this.openGlobalLock(),
            this.openGlobalLock = dm(c),
            !this.openGlobalLock))
                return;
            this.isDragging = !0,
            this.currentDirection = null,
            this.resolveConstraints(),
            this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0,
            this.visualElement.projection.target = void 0),
            mt(v => {
                let g = this.getAxisMotionValue(v).get() || 0;
                if (Pt.test(g)) {
                    const {projection: P} = this.visualElement;
                    if (P && P.layout) {
                        const y = P.layout.layoutBox[v];
                        y && (g = Ge(y) * (parseFloat(g) / 100))
                    }
                }
                this.originPoint[v] = g
            }
            ),
            d && ie.update( () => d(u, l), !1, !0);
            const {animationState: p} = this.visualElement;
            p && p.setActive("whileDrag", !0)
        }
          , s = (u, l) => {
            const {dragPropagation: c, dragDirectionLock: f, onDirectionLock: d, onDrag: p} = this.getProps();
            if (!c && !this.openGlobalLock)
                return;
            const {offset: v} = l;
            if (f && this.currentDirection === null) {
                this.currentDirection = oS(v),
                this.currentDirection !== null && d && d(this.currentDirection);
                return
            }
            this.updateAxis("x", l.point, v),
            this.updateAxis("y", l.point, v),
            this.visualElement.render(),
            p && p(u, l)
        }
          , a = (u, l) => this.stop(u, l);
        this.panSession = new Ym(t,{
            onSessionStart: i,
            onStart: o,
            onMove: s,
            onSessionEnd: a
        },{
            transformPagePoint: this.visualElement.getTransformPagePoint()
        })
    }
    stop(t, n) {
        const r = this.isDragging;
        if (this.cancel(),
        !r)
            return;
        const {velocity: i} = n;
        this.startAnimation(i);
        const {onDragEnd: o} = this.getProps();
        o && ie.update( () => o(t, n))
    }
    cancel() {
        this.isDragging = !1;
        const {projection: t, animationState: n} = this.visualElement;
        t && (t.isAnimationBlocked = !1),
        this.panSession && this.panSession.end(),
        this.panSession = void 0;
        const {dragPropagation: r} = this.getProps();
        !r && this.openGlobalLock && (this.openGlobalLock(),
        this.openGlobalLock = null),
        n && n.setActive("whileDrag", !1)
    }
    updateAxis(t, n, r) {
        const {drag: i} = this.getProps();
        if (!r || !io(t, i, this.currentDirection))
            return;
        const o = this.getAxisMotionValue(t);
        let s = this.originPoint[t] + r[t];
        this.constraints && this.constraints[t] && (s = Hw(s, this.constraints[t], this.elastic[t])),
        o.set(s)
    }
    resolveConstraints() {
        const {dragConstraints: t, dragElastic: n} = this.getProps()
          , {layout: r} = this.visualElement.projection || {}
          , i = this.constraints;
        t && er(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && r ? this.constraints = Kw(r.layoutBox, t) : this.constraints = !1,
        this.elastic = Xw(n),
        i !== this.constraints && r && this.constraints && !this.hasMutatedConstraints && mt(o => {
            this.getAxisMotionValue(o) && (this.constraints[o] = Yw(r.layoutBox[o], this.constraints[o]))
        }
        )
    }
    resolveRefConstraints() {
        const {dragConstraints: t, onMeasureDragConstraints: n} = this.getProps();
        if (!t || !er(t))
            return !1;
        const r = t.current
          , {projection: i} = this.visualElement;
        if (!i || !i.layout)
            return !1;
        const o = nS(r, i.root, this.visualElement.getTransformPagePoint());
        let s = Qw(i.layout.layoutBox, o);
        if (n) {
            const a = n(qw(s));
            this.hasMutatedConstraints = !!a,
            a && (s = qm(a))
        }
        return s
    }
    startAnimation(t) {
        const {drag: n, dragMomentum: r, dragElastic: i, dragTransition: o, dragSnapToOrigin: s, onDragTransitionEnd: a} = this.getProps()
          , u = this.constraints || {}
          , l = mt(c => {
            if (!io(c, n, this.currentDirection))
                return;
            let f = u && u[c] || {};
            s && (f = {
                min: 0,
                max: 0
            });
            const d = i ? 200 : 1e6
              , p = i ? 40 : 1e7
              , v = {
                type: "inertia",
                velocity: r ? t[c] : 0,
                bounceStiffness: d,
                bounceDamping: p,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...o,
                ...f
            };
            return this.startAxisValueAnimation(c, v)
        }
        );
        return Promise.all(l).then(a)
    }
    startAxisValueAnimation(t, n) {
        const r = this.getAxisMotionValue(t);
        return r.start(Yu(t, r, 0, n))
    }
    stopAnimation() {
        mt(t => this.getAxisMotionValue(t).stop())
    }
    getAxisMotionValue(t) {
        const n = "_drag" + t.toUpperCase()
          , r = this.visualElement.getProps()
          , i = r[n];
        return i || this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
    }
    snapToCursor(t) {
        mt(n => {
            const {drag: r} = this.getProps();
            if (!io(n, r, this.currentDirection))
                return;
            const {projection: i} = this.visualElement
              , o = this.getAxisMotionValue(n);
            if (i && i.layout) {
                const {min: s, max: a} = i.layout.layoutBox[n];
                o.set(t[n] - re(s, a, .5))
            }
        }
        )
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current)
            return;
        const {drag: t, dragConstraints: n} = this.getProps()
          , {projection: r} = this.visualElement;
        if (!er(n) || !r || !this.constraints)
            return;
        this.stopAnimation();
        const i = {
            x: 0,
            y: 0
        };
        mt(s => {
            const a = this.getAxisMotionValue(s);
            if (a) {
                const u = a.get();
                i[s] = Gw({
                    min: u,
                    max: u
                }, this.constraints[s])
            }
        }
        );
        const {transformTemplate: o} = this.visualElement.getProps();
        this.visualElement.current.style.transform = o ? o({}, "") : "none",
        r.root && r.root.updateScroll(),
        r.updateLayout(),
        this.resolveConstraints(),
        mt(s => {
            if (!io(s, t, null))
                return;
            const a = this.getAxisMotionValue(s)
              , {min: u, max: l} = this.constraints[s];
            a.set(re(u, l, i[s]))
        }
        )
    }
    addListeners() {
        if (!this.visualElement.current)
            return;
        rS.set(this.visualElement, this);
        const t = this.visualElement.current
          , n = jt(t, "pointerdown", u => {
            const {drag: l, dragListener: c=!0} = this.getProps();
            l && c && this.start(u)
        }
        )
          , r = () => {
            const {dragConstraints: u} = this.getProps();
            er(u) && (this.constraints = this.resolveRefConstraints())
        }
          , {projection: i} = this.visualElement
          , o = i.addEventListener("measure", r);
        i && !i.layout && (i.root && i.root.updateScroll(),
        i.updateLayout()),
        r();
        const s = Lt(window, "resize", () => this.scalePositionWithinConstraints())
          , a = i.addEventListener("didUpdate", ({delta: u, hasLayoutChanged: l}) => {
            this.isDragging && l && (mt(c => {
                const f = this.getAxisMotionValue(c);
                f && (this.originPoint[c] += u[c].translate,
                f.set(f.get() + u[c].translate))
            }
            ),
            this.visualElement.render())
        }
        );
        return () => {
            s(),
            n(),
            o(),
            a && a()
        }
    }
    getProps() {
        const t = this.visualElement.getProps()
          , {drag: n=!1, dragDirectionLock: r=!1, dragPropagation: i=!1, dragConstraints: o=!1, dragElastic: s=Ol, dragMomentum: a=!0} = t;
        return {
            ...t,
            drag: n,
            dragDirectionLock: r,
            dragPropagation: i,
            dragConstraints: o,
            dragElastic: s,
            dragMomentum: a
        }
    }
}
function io(e, t, n) {
    return (t === !0 || t === e) && (n === null || n === e)
}
function oS(e, t=10) {
    let n = null;
    return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"),
    n
}
class sS extends vn {
    constructor(t) {
        super(t),
        this.removeGroupControls = ce,
        this.removeListeners = ce,
        this.controls = new iS(t)
    }
    mount() {
        const {dragControls: t} = this.node.getProps();
        t && (this.removeGroupControls = t.subscribe(this.controls)),
        this.removeListeners = this.controls.addListeners() || ce
    }
    unmount() {
        this.removeGroupControls(),
        this.removeListeners()
    }
}
const Qf = e => (t, n) => {
    e && ie.update( () => e(t, n))
}
;
class aS extends vn {
    constructor() {
        super(...arguments),
        this.removePointerDownListener = ce
    }
    onPointerDown(t) {
        this.session = new Ym(t,this.createPanHandlers(),{
            transformPagePoint: this.node.getTransformPagePoint()
        })
    }
    createPanHandlers() {
        const {onPanSessionStart: t, onPanStart: n, onPan: r, onPanEnd: i} = this.node.getProps();
        return {
            onSessionStart: Qf(t),
            onStart: Qf(n),
            onMove: r,
            onEnd: (o, s) => {
                delete this.session,
                i && ie.update( () => i(o, s))
            }
        }
    }
    mount() {
        this.removePointerDownListener = jt(this.node.current, "pointerdown", t => this.onPointerDown(t))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(),
        this.session && this.session.end()
    }
}
function lS() {
    const e = b.useContext(Du);
    if (e === null)
        return [!0, null];
    const {isPresent: t, onExitComplete: n, register: r} = e
      , i = b.useId();
    return b.useEffect( () => r(i), []),
    !t && n ? [!1, () => n && n(i)] : [!0]
}
const Po = {
    hasAnimatedSinceResize: !0,
    hasEverUpdated: !1
};
function Gf(e, t) {
    return t.max === t.min ? 0 : e / (t.max - t.min) * 100
}
const Vr = {
    correct: (e, t) => {
        if (!t.target)
            return e;
        if (typeof e == "string")
            if (U.test(e))
                e = parseFloat(e);
            else
                return e;
        const n = Gf(e, t.target.x)
          , r = Gf(e, t.target.y);
        return `${n}% ${r}%`
    }
}
  , uS = {
    correct: (e, {treeScale: t, projectionDelta: n}) => {
        const r = e
          , i = dn.parse(e);
        if (i.length > 5)
            return r;
        const o = dn.createTransformer(e)
          , s = typeof i[0] != "number" ? 1 : 0
          , a = n.x.scale * t.x
          , u = n.y.scale * t.y;
        i[0 + s] /= a,
        i[1 + s] /= u;
        const l = re(a, u, .5);
        return typeof i[2 + s] == "number" && (i[2 + s] /= l),
        typeof i[3 + s] == "number" && (i[3 + s] /= l),
        o(i)
    }
};
class cS extends wt.Component {
    componentDidMount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r, layoutId: i} = this.props
          , {projection: o} = t;
        w0(fS),
        o && (n.group && n.group.add(o),
        r && r.register && i && r.register(o),
        o.root.didUpdate(),
        o.addEventListener("animationComplete", () => {
            this.safeToRemove()
        }
        ),
        o.setOptions({
            ...o.options,
            onExitComplete: () => this.safeToRemove()
        })),
        Po.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(t) {
        const {layoutDependency: n, visualElement: r, drag: i, isPresent: o} = this.props
          , s = r.projection;
        return s && (s.isPresent = o,
        i || t.layoutDependency !== n || n === void 0 ? s.willUpdate() : this.safeToRemove(),
        t.isPresent !== o && (o ? s.promote() : s.relegate() || ie.postRender( () => {
            const a = s.getStack();
            (!a || !a.members.length) && this.safeToRemove()
        }
        ))),
        null
    }
    componentDidUpdate() {
        const {projection: t} = this.props.visualElement;
        t && (t.root.didUpdate(),
        queueMicrotask( () => {
            !t.currentAnimation && t.isLead() && this.safeToRemove()
        }
        ))
    }
    componentWillUnmount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r} = this.props
          , {projection: i} = t;
        i && (i.scheduleCheckAfterUnmount(),
        n && n.group && n.group.remove(i),
        r && r.deregister && r.deregister(i))
    }
    safeToRemove() {
        const {safeToRemove: t} = this.props;
        t && t()
    }
    render() {
        return null
    }
}
function tv(e) {
    const [t,n] = lS()
      , r = b.useContext(Yh);
    return wt.createElement(cS, {
        ...e,
        layoutGroup: r,
        switchLayoutGroup: b.useContext(Xh),
        isPresent: t,
        safeToRemove: n
    })
}
const fS = {
    borderRadius: {
        ...Vr,
        applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
    },
    borderTopLeftRadius: Vr,
    borderTopRightRadius: Vr,
    borderBottomLeftRadius: Vr,
    borderBottomRightRadius: Vr,
    boxShadow: uS
}
  , nv = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"]
  , dS = nv.length
  , Yf = e => typeof e == "string" ? parseFloat(e) : e
  , Xf = e => typeof e == "number" || U.test(e);
function pS(e, t, n, r, i, o) {
    i ? (e.opacity = re(0, n.opacity !== void 0 ? n.opacity : 1, hS(r)),
    e.opacityExit = re(t.opacity !== void 0 ? t.opacity : 1, 0, mS(r))) : o && (e.opacity = re(t.opacity !== void 0 ? t.opacity : 1, n.opacity !== void 0 ? n.opacity : 1, r));
    for (let s = 0; s < dS; s++) {
        const a = `border${nv[s]}Radius`;
        let u = qf(t, a)
          , l = qf(n, a);
        if (u === void 0 && l === void 0)
            continue;
        u || (u = 0),
        l || (l = 0),
        u === 0 || l === 0 || Xf(u) === Xf(l) ? (e[a] = Math.max(re(Yf(u), Yf(l), r), 0),
        (Pt.test(l) || Pt.test(u)) && (e[a] += "%")) : e[a] = l
    }
    (t.rotate || n.rotate) && (e.rotate = re(t.rotate || 0, n.rotate || 0, r))
}
function qf(e, t) {
    return e[t] !== void 0 ? e[t] : e.borderRadius
}
const hS = rv(0, .5, $u)
  , mS = rv(.5, .95, ce);
function rv(e, t, n) {
    return r => r < e ? 0 : r > t ? 1 : n(yr(e, t, r))
}
function Zf(e, t) {
    e.min = t.min,
    e.max = t.max
}
function qe(e, t) {
    Zf(e.x, t.x),
    Zf(e.y, t.y)
}
function Jf(e, t, n, r, i) {
    return e -= t,
    e = es(e, 1 / n, r),
    i !== void 0 && (e = es(e, 1 / i, r)),
    e
}
function vS(e, t=0, n=1, r=.5, i, o=e, s=e) {
    if (Pt.test(t) && (t = parseFloat(t),
    t = re(s.min, s.max, t / 100) - s.min),
    typeof t != "number")
        return;
    let a = re(o.min, o.max, r);
    e === o && (a -= t),
    e.min = Jf(e.min, t, n, a, i),
    e.max = Jf(e.max, t, n, a, i)
}
function ed(e, t, [n,r,i], o, s) {
    vS(e, t[n], t[r], t[i], t.scale, o, s)
}
const yS = ["x", "scaleX", "originX"]
  , gS = ["y", "scaleY", "originY"];
function td(e, t, n, r) {
    ed(e.x, t, yS, n ? n.x : void 0, r ? r.x : void 0),
    ed(e.y, t, gS, n ? n.y : void 0, r ? r.y : void 0)
}
function nd(e) {
    return e.translate === 0 && e.scale === 1
}
function iv(e) {
    return nd(e.x) && nd(e.y)
}
function wS(e, t) {
    return e.x.min === t.x.min && e.x.max === t.x.max && e.y.min === t.y.min && e.y.max === t.y.max
}
function ov(e, t) {
    return Math.round(e.x.min) === Math.round(t.x.min) && Math.round(e.x.max) === Math.round(t.x.max) && Math.round(e.y.min) === Math.round(t.y.min) && Math.round(e.y.max) === Math.round(t.y.max)
}
function rd(e) {
    return Ge(e.x) / Ge(e.y)
}
class SS {
    constructor() {
        this.members = []
    }
    add(t) {
        Xu(this.members, t),
        t.scheduleRender()
    }
    remove(t) {
        if (As(this.members, t),
        t === this.prevLead && (this.prevLead = void 0),
        t === this.lead) {
            const n = this.members[this.members.length - 1];
            n && this.promote(n)
        }
    }
    relegate(t) {
        const n = this.members.findIndex(i => t === i);
        if (n === 0)
            return !1;
        let r;
        for (let i = n; i >= 0; i--) {
            const o = this.members[i];
            if (o.isPresent !== !1) {
                r = o;
                break
            }
        }
        return r ? (this.promote(r),
        !0) : !1
    }
    promote(t, n) {
        const r = this.lead;
        if (t !== r && (this.prevLead = r,
        this.lead = t,
        t.show(),
        r)) {
            r.instance && r.scheduleRender(),
            t.scheduleRender(),
            t.resumeFrom = r,
            n && (t.resumeFrom.preserveOpacity = !0),
            r.snapshot && (t.snapshot = r.snapshot,
            t.snapshot.latestValues = r.animationValues || r.latestValues),
            t.root && t.root.isUpdating && (t.isLayoutDirty = !0);
            const {crossfade: i} = t.options;
            i === !1 && r.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(t => {
            const {options: n, resumingFrom: r} = t;
            n.onExitComplete && n.onExitComplete(),
            r && r.options.onExitComplete && r.options.onExitComplete()
        }
        )
    }
    scheduleRender() {
        this.members.forEach(t => {
            t.instance && t.scheduleRender(!1)
        }
        )
    }
    removeLeadSnapshot() {
        this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
    }
}
function id(e, t, n) {
    let r = "";
    const i = e.x.translate / t.x
      , o = e.y.translate / t.y;
    if ((i || o) && (r = `translate3d(${i}px, ${o}px, 0) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n) {
        const {rotate: u, rotateX: l, rotateY: c} = n;
        u && (r += `rotate(${u}deg) `),
        l && (r += `rotateX(${l}deg) `),
        c && (r += `rotateY(${c}deg) `)
    }
    const s = e.x.scale * t.x
      , a = e.y.scale * t.y;
    return (s !== 1 || a !== 1) && (r += `scale(${s}, ${a})`),
    r || "none"
}
const xS = (e, t) => e.depth - t.depth;
class PS {
    constructor() {
        this.children = [],
        this.isDirty = !1
    }
    add(t) {
        Xu(this.children, t),
        this.isDirty = !0
    }
    remove(t) {
        As(this.children, t),
        this.isDirty = !0
    }
    forEach(t) {
        this.isDirty && this.children.sort(xS),
        this.isDirty = !1,
        this.children.forEach(t)
    }
}
function TS(e, t) {
    const n = performance.now()
      , r = ({timestamp: i}) => {
        const o = i - n;
        o >= t && (Et(r),
        e(o - t))
    }
    ;
    return ie.read(r, !0),
    () => Et(r)
}
function ES(e) {
    window.MotionDebug && window.MotionDebug.record(e)
}
function sv(e) {
    return e instanceof SVGElement && e.tagName !== "svg"
}
function Ju(e, t, n) {
    const r = Me(e) ? e : gr(e);
    return r.start(Yu("", r, t, n)),
    r.animation
}
const od = ["", "X", "Y", "Z"]
  , sd = 1e3;
let CS = 0;
const Tn = {
    type: "projectionFrame",
    totalNodes: 0,
    resolvedTargetDeltas: 0,
    recalculatedProjection: 0
};
function av({attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: i}) {
    return class {
        constructor(s={}, a=t == null ? void 0 : t()) {
            this.id = CS++,
            this.animationId = 0,
            this.children = new Set,
            this.options = {},
            this.isTreeAnimating = !1,
            this.isAnimationBlocked = !1,
            this.isLayoutDirty = !1,
            this.isProjectionDirty = !1,
            this.isSharedProjectionDirty = !1,
            this.isTransformDirty = !1,
            this.updateManuallyBlocked = !1,
            this.updateBlockedByResize = !1,
            this.isUpdating = !1,
            this.isSVG = !1,
            this.needsReset = !1,
            this.shouldResetTransform = !1,
            this.treeScale = {
                x: 1,
                y: 1
            },
            this.eventHandlers = new Map,
            this.hasTreeAnimated = !1,
            this.updateScheduled = !1,
            this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1,
                this.clearAllSnapshots())
            }
            ,
            this.updateProjection = () => {
                Tn.totalNodes = Tn.resolvedTargetDeltas = Tn.recalculatedProjection = 0,
                this.nodes.forEach(AS),
                this.nodes.forEach(DS),
                this.nodes.forEach(jS),
                this.nodes.forEach(OS),
                ES(Tn)
            }
            ,
            this.hasProjected = !1,
            this.isVisible = !0,
            this.animationProgress = 0,
            this.sharedNodes = new Map,
            this.latestValues = s,
            this.root = a ? a.root || a : this,
            this.path = a ? [...a.path, a] : [],
            this.parent = a,
            this.depth = a ? a.depth + 1 : 0;
            for (let u = 0; u < this.path.length; u++)
                this.path[u].shouldResetTransform = !0;
            this.root === this && (this.nodes = new PS)
        }
        addEventListener(s, a) {
            return this.eventHandlers.has(s) || this.eventHandlers.set(s, new qu),
            this.eventHandlers.get(s).add(a)
        }
        notifyListeners(s, ...a) {
            const u = this.eventHandlers.get(s);
            u && u.notify(...a)
        }
        hasListeners(s) {
            return this.eventHandlers.has(s)
        }
        mount(s, a=this.root.hasTreeAnimated) {
            if (this.instance)
                return;
            this.isSVG = sv(s),
            this.instance = s;
            const {layoutId: u, layout: l, visualElement: c} = this.options;
            if (c && !c.current && c.mount(s),
            this.root.nodes.add(this),
            this.parent && this.parent.children.add(this),
            a && (l || u) && (this.isLayoutDirty = !0),
            e) {
                let f;
                const d = () => this.root.updateBlockedByResize = !1;
                e(s, () => {
                    this.root.updateBlockedByResize = !0,
                    f && f(),
                    f = TS(d, 250),
                    Po.hasAnimatedSinceResize && (Po.hasAnimatedSinceResize = !1,
                    this.nodes.forEach(ld))
                }
                )
            }
            u && this.root.registerSharedNode(u, this),
            this.options.animate !== !1 && c && (u || l) && this.addEventListener("didUpdate", ({delta: f, hasLayoutChanged: d, hasRelativeTargetChanged: p, layout: v}) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0,
                    this.relativeTarget = void 0;
                    return
                }
                const g = this.options.transition || c.getDefaultTransition() || FS
                  , {onLayoutAnimationStart: P, onLayoutAnimationComplete: y} = c.getProps()
                  , h = !this.targetLayout || !ov(this.targetLayout, v) || p
                  , m = !d && p;
                if (this.options.layoutRoot || this.resumeFrom && this.resumeFrom.instance || m || d && (h || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom,
                    this.resumingFrom.resumingFrom = void 0),
                    this.setAnimationOrigin(f, m);
                    const w = {
                        ...Km(g, "layout"),
                        onPlay: P,
                        onComplete: y
                    };
                    (c.shouldReduceMotion || this.options.layoutRoot) && (w.delay = 0,
                    w.type = !1),
                    this.startAnimation(w)
                } else
                    d || ld(this),
                    this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = v
            }
            )
        }
        unmount() {
            this.options.layoutId && this.willUpdate(),
            this.root.nodes.remove(this);
            const s = this.getStack();
            s && s.remove(this),
            this.parent && this.parent.children.delete(this),
            this.instance = void 0,
            Et(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0,
            this.nodes && this.nodes.forEach(VS),
            this.animationId++)
        }
        getTransformTemplate() {
            const {visualElement: s} = this.options;
            return s && s.getProps().transformTemplate
        }
        willUpdate(s=!0) {
            if (this.root.hasTreeAnimated = !0,
            this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (!this.root.isUpdating && this.root.startUpdate(),
            this.isLayoutDirty)
                return;
            this.isLayoutDirty = !0;
            for (let c = 0; c < this.path.length; c++) {
                const f = this.path[c];
                f.shouldResetTransform = !0,
                f.updateScroll("snapshot"),
                f.options.layoutRoot && f.willUpdate(!1)
            }
            const {layoutId: a, layout: u} = this.options;
            if (a === void 0 && !u)
                return;
            const l = this.getTransformTemplate();
            this.prevTransformTemplateValue = l ? l(this.latestValues, "") : void 0,
            this.updateSnapshot(),
            s && this.notifyListeners("willUpdate")
        }
        update() {
            if (this.updateScheduled = !1,
            this.isUpdateBlocked()) {
                this.unblockUpdate(),
                this.clearAllSnapshots(),
                this.nodes.forEach(ad);
                return
            }
            this.isUpdating || this.nodes.forEach(MS),
            this.isUpdating = !1,
            this.nodes.forEach(LS),
            this.nodes.forEach(kS),
            this.nodes.forEach(_S),
            this.clearAllSnapshots();
            const a = performance.now();
            Ae.delta = fn(0, 1e3 / 60, a - Ae.timestamp),
            Ae.timestamp = a,
            Ae.isProcessing = !0,
            ua.update.process(Ae),
            ua.preRender.process(Ae),
            ua.render.process(Ae),
            Ae.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0,
            queueMicrotask( () => this.update()))
        }
        clearAllSnapshots() {
            this.nodes.forEach(RS),
            this.sharedNodes.forEach(IS)
        }
        scheduleUpdateProjection() {
            ie.preRender(this.updateProjection, !1, !0)
        }
        scheduleCheckAfterUnmount() {
            ie.postRender( () => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            }
            )
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure())
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(),
            !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
                return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let u = 0; u < this.path.length; u++)
                    this.path[u].updateScroll();
            const s = this.layout;
            this.layout = this.measure(!1),
            this.layoutCorrected = me(),
            this.isLayoutDirty = !1,
            this.projectionDelta = void 0,
            this.notifyListeners("measure", this.layout.layoutBox);
            const {visualElement: a} = this.options;
            a && a.notify("LayoutMeasure", this.layout.layoutBox, s ? s.layoutBox : void 0)
        }
        updateScroll(s="measure") {
            let a = !!(this.options.layoutScroll && this.instance);
            this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === s && (a = !1),
            a && (this.scroll = {
                animationId: this.root.animationId,
                phase: s,
                isRoot: r(this.instance),
                offset: n(this.instance)
            })
        }
        resetTransform() {
            if (!i)
                return;
            const s = this.isLayoutDirty || this.shouldResetTransform
              , a = this.projectionDelta && !iv(this.projectionDelta)
              , u = this.getTransformTemplate()
              , l = u ? u(this.latestValues, "") : void 0
              , c = l !== this.prevTransformTemplateValue;
            s && (a || Pn(this.latestValues) || c) && (i(this.instance, l),
            this.shouldResetTransform = !1,
            this.scheduleRender())
        }
        measure(s=!0) {
            const a = this.measurePageBox();
            let u = this.removeElementScroll(a);
            return s && (u = this.removeTransform(u)),
            bS(u),
            {
                animationId: this.root.animationId,
                measuredBox: a,
                layoutBox: u,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            const {visualElement: s} = this.options;
            if (!s)
                return me();
            const a = s.measureViewportBox()
              , {scroll: u} = this.root;
            return u && (Qt(a.x, u.offset.x),
            Qt(a.y, u.offset.y)),
            a
        }
        removeElementScroll(s) {
            const a = me();
            qe(a, s);
            for (let u = 0; u < this.path.length; u++) {
                const l = this.path[u]
                  , {scroll: c, options: f} = l;
                if (l !== this.root && c && f.layoutScroll) {
                    if (c.isRoot) {
                        qe(a, s);
                        const {scroll: d} = this.root;
                        d && (Qt(a.x, -d.offset.x),
                        Qt(a.y, -d.offset.y))
                    }
                    Qt(a.x, c.offset.x),
                    Qt(a.y, c.offset.y)
                }
            }
            return a
        }
        applyTransform(s, a=!1) {
            const u = me();
            qe(u, s);
            for (let l = 0; l < this.path.length; l++) {
                const c = this.path[l];
                !a && c.options.layoutScroll && c.scroll && c !== c.root && rr(u, {
                    x: -c.scroll.offset.x,
                    y: -c.scroll.offset.y
                }),
                Pn(c.latestValues) && rr(u, c.latestValues)
            }
            return Pn(this.latestValues) && rr(u, this.latestValues),
            u
        }
        removeTransform(s) {
            const a = me();
            qe(a, s);
            for (let u = 0; u < this.path.length; u++) {
                const l = this.path[u];
                if (!l.instance || !Pn(l.latestValues))
                    continue;
                Rl(l.latestValues) && l.updateSnapshot();
                const c = me()
                  , f = l.measurePageBox();
                qe(c, f),
                td(a, l.latestValues, l.snapshot ? l.snapshot.layoutBox : void 0, c)
            }
            return Pn(this.latestValues) && td(a, this.latestValues),
            a
        }
        setTargetDelta(s) {
            this.targetDelta = s,
            this.root.scheduleUpdateProjection(),
            this.isProjectionDirty = !0
        }
        setOptions(s) {
            this.options = {
                ...this.options,
                ...s,
                crossfade: s.crossfade !== void 0 ? s.crossfade : !0
            }
        }
        clearMeasurements() {
            this.scroll = void 0,
            this.layout = void 0,
            this.snapshot = void 0,
            this.prevTransformTemplateValue = void 0,
            this.targetDelta = void 0,
            this.target = void 0,
            this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Ae.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(s=!1) {
            var a;
            const u = this.getLead();
            this.isProjectionDirty || (this.isProjectionDirty = u.isProjectionDirty),
            this.isTransformDirty || (this.isTransformDirty = u.isTransformDirty),
            this.isSharedProjectionDirty || (this.isSharedProjectionDirty = u.isSharedProjectionDirty);
            const l = !!this.resumingFrom || this !== u;
            if (!(s || l && this.isSharedProjectionDirty || this.isProjectionDirty || !((a = this.parent) === null || a === void 0) && a.isProjectionDirty || this.attemptToResolveRelativeTarget))
                return;
            const {layout: f, layoutId: d} = this.options;
            if (!(!this.layout || !(f || d))) {
                if (this.resolvedRelativeTargetAt = Ae.timestamp,
                !this.targetDelta && !this.relativeTarget) {
                    const p = this.getClosestProjectingParent();
                    p && p.layout && this.animationProgress !== 1 ? (this.relativeParent = p,
                    this.forceRelativeParentToResolveTarget(),
                    this.relativeTarget = me(),
                    this.relativeTargetOrigin = me(),
                    ei(this.relativeTargetOrigin, this.layout.layoutBox, p.layout.layoutBox),
                    qe(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                }
                if (!(!this.relativeTarget && !this.targetDelta)) {
                    if (this.target || (this.target = me(),
                    this.targetWithTransforms = me()),
                    this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(),
                    $w(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : qe(this.target, this.layout.layoutBox),
                    Jm(this.target, this.targetDelta)) : qe(this.target, this.layout.layoutBox),
                    this.attemptToResolveRelativeTarget) {
                        this.attemptToResolveRelativeTarget = !1;
                        const p = this.getClosestProjectingParent();
                        p && !!p.resumingFrom == !!this.resumingFrom && !p.options.layoutScroll && p.target && this.animationProgress !== 1 ? (this.relativeParent = p,
                        this.forceRelativeParentToResolveTarget(),
                        this.relativeTarget = me(),
                        this.relativeTargetOrigin = me(),
                        ei(this.relativeTargetOrigin, this.target, p.target),
                        qe(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                    }
                    Tn.resolvedTargetDeltas++
                }
            }
        }
        getClosestProjectingParent() {
            if (!(!this.parent || Rl(this.parent.latestValues) || Zm(this.parent.latestValues)))
                return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        calcProjection() {
            var s;
            const a = this.getLead()
              , u = !!this.resumingFrom || this !== a;
            let l = !0;
            if ((this.isProjectionDirty || !((s = this.parent) === null || s === void 0) && s.isProjectionDirty) && (l = !1),
            u && (this.isSharedProjectionDirty || this.isTransformDirty) && (l = !1),
            this.resolvedRelativeTargetAt === Ae.timestamp && (l = !1),
            l)
                return;
            const {layout: c, layoutId: f} = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation),
            this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(c || f))
                return;
            qe(this.layoutCorrected, this.layout.layoutBox);
            const d = this.treeScale.x
              , p = this.treeScale.y;
            Jw(this.layoutCorrected, this.treeScale, this.path, u),
            a.layout && !a.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (a.target = a.layout.layoutBox);
            const {target: v} = a;
            if (!v) {
                this.projectionTransform && (this.projectionDelta = nr(),
                this.projectionTransform = "none",
                this.scheduleRender());
                return
            }
            this.projectionDelta || (this.projectionDelta = nr(),
            this.projectionDeltaWithTransform = nr());
            const g = this.projectionTransform;
            Jr(this.projectionDelta, this.layoutCorrected, v, this.latestValues),
            this.projectionTransform = id(this.projectionDelta, this.treeScale),
            (this.projectionTransform !== g || this.treeScale.x !== d || this.treeScale.y !== p) && (this.hasProjected = !0,
            this.scheduleRender(),
            this.notifyListeners("projectionUpdate", v)),
            Tn.recalculatedProjection++
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(s=!0) {
            if (this.options.scheduleRender && this.options.scheduleRender(),
            s) {
                const a = this.getStack();
                a && a.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        setAnimationOrigin(s, a=!1) {
            const u = this.snapshot
              , l = u ? u.latestValues : {}
              , c = {
                ...this.latestValues
            }
              , f = nr();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0),
            this.attemptToResolveRelativeTarget = !a;
            const d = me()
              , p = u ? u.source : void 0
              , v = this.layout ? this.layout.source : void 0
              , g = p !== v
              , P = this.getStack()
              , y = !P || P.members.length <= 1
              , h = !!(g && !y && this.options.crossfade === !0 && !this.path.some(zS));
            this.animationProgress = 0;
            let m;
            this.mixTargetDelta = w => {
                const S = w / 1e3;
                ud(f.x, s.x, S),
                ud(f.y, s.y, S),
                this.setTargetDelta(f),
                this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (ei(d, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
                NS(this.relativeTarget, this.relativeTargetOrigin, d, S),
                m && wS(this.relativeTarget, m) && (this.isProjectionDirty = !1),
                m || (m = me()),
                qe(m, this.relativeTarget)),
                g && (this.animationValues = c,
                pS(c, l, this.latestValues, S, h, y)),
                this.root.scheduleUpdateProjection(),
                this.scheduleRender(),
                this.animationProgress = S
            }
            ,
            this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(s) {
            this.notifyListeners("animationStart"),
            this.currentAnimation && this.currentAnimation.stop(),
            this.resumingFrom && this.resumingFrom.currentAnimation && this.resumingFrom.currentAnimation.stop(),
            this.pendingAnimation && (Et(this.pendingAnimation),
            this.pendingAnimation = void 0),
            this.pendingAnimation = ie.update( () => {
                Po.hasAnimatedSinceResize = !0,
                this.currentAnimation = Ju(0, sd, {
                    ...s,
                    onUpdate: a => {
                        this.mixTargetDelta(a),
                        s.onUpdate && s.onUpdate(a)
                    }
                    ,
                    onComplete: () => {
                        s.onComplete && s.onComplete(),
                        this.completeAnimation()
                    }
                }),
                this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
                this.pendingAnimation = void 0
            }
            )
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0,
            this.resumingFrom.preserveOpacity = void 0);
            const s = this.getStack();
            s && s.exitAnimationComplete(),
            this.resumingFrom = this.currentAnimation = this.animationValues = void 0,
            this.notifyListeners("animationComplete")
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(sd),
            this.currentAnimation.stop()),
            this.completeAnimation()
        }
        applyTransformsToTarget() {
            const s = this.getLead();
            let {targetWithTransforms: a, target: u, layout: l, latestValues: c} = s;
            if (!(!a || !u || !l)) {
                if (this !== s && this.layout && l && lv(this.options.animationType, this.layout.layoutBox, l.layoutBox)) {
                    u = this.target || me();
                    const f = Ge(this.layout.layoutBox.x);
                    u.x.min = s.target.x.min,
                    u.x.max = u.x.min + f;
                    const d = Ge(this.layout.layoutBox.y);
                    u.y.min = s.target.y.min,
                    u.y.max = u.y.min + d
                }
                qe(a, u),
                rr(a, c),
                Jr(this.projectionDeltaWithTransform, this.layoutCorrected, a, c)
            }
        }
        registerSharedNode(s, a) {
            this.sharedNodes.has(s) || this.sharedNodes.set(s, new SS),
            this.sharedNodes.get(s).add(a);
            const l = a.options.initialPromotionConfig;
            a.promote({
                transition: l ? l.transition : void 0,
                preserveFollowOpacity: l && l.shouldPreserveFollowOpacity ? l.shouldPreserveFollowOpacity(a) : void 0
            })
        }
        isLead() {
            const s = this.getStack();
            return s ? s.lead === this : !0
        }
        getLead() {
            var s;
            const {layoutId: a} = this.options;
            return a ? ((s = this.getStack()) === null || s === void 0 ? void 0 : s.lead) || this : this
        }
        getPrevLead() {
            var s;
            const {layoutId: a} = this.options;
            return a ? (s = this.getStack()) === null || s === void 0 ? void 0 : s.prevLead : void 0
        }
        getStack() {
            const {layoutId: s} = this.options;
            if (s)
                return this.root.sharedNodes.get(s)
        }
        promote({needsReset: s, transition: a, preserveFollowOpacity: u}={}) {
            const l = this.getStack();
            l && l.promote(this, u),
            s && (this.projectionDelta = void 0,
            this.needsReset = !0),
            a && this.setOptions({
                transition: a
            })
        }
        relegate() {
            const s = this.getStack();
            return s ? s.relegate(this) : !1
        }
        resetRotation() {
            const {visualElement: s} = this.options;
            if (!s)
                return;
            let a = !1;
            const {latestValues: u} = s;
            if ((u.rotate || u.rotateX || u.rotateY || u.rotateZ) && (a = !0),
            !a)
                return;
            const l = {};
            for (let c = 0; c < od.length; c++) {
                const f = "rotate" + od[c];
                u[f] && (l[f] = u[f],
                s.setStaticValue(f, 0))
            }
            s.render();
            for (const c in l)
                s.setStaticValue(c, l[c]);
            s.scheduleRender()
        }
        getProjectionStyles(s={}) {
            var a, u;
            const l = {};
            if (!this.instance || this.isSVG)
                return l;
            if (this.isVisible)
                l.visibility = "";
            else
                return {
                    visibility: "hidden"
                };
            const c = this.getTransformTemplate();
            if (this.needsReset)
                return this.needsReset = !1,
                l.opacity = "",
                l.pointerEvents = xo(s.pointerEvents) || "",
                l.transform = c ? c(this.latestValues, "") : "none",
                l;
            const f = this.getLead();
            if (!this.projectionDelta || !this.layout || !f.target) {
                const g = {};
                return this.options.layoutId && (g.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1,
                g.pointerEvents = xo(s.pointerEvents) || ""),
                this.hasProjected && !Pn(this.latestValues) && (g.transform = c ? c({}, "") : "none",
                this.hasProjected = !1),
                g
            }
            const d = f.animationValues || f.latestValues;
            this.applyTransformsToTarget(),
            l.transform = id(this.projectionDeltaWithTransform, this.treeScale, d),
            c && (l.transform = c(d, l.transform));
            const {x: p, y: v} = this.projectionDelta;
            l.transformOrigin = `${p.origin * 100}% ${v.origin * 100}% 0`,
            f.animationValues ? l.opacity = f === this ? (u = (a = d.opacity) !== null && a !== void 0 ? a : this.latestValues.opacity) !== null && u !== void 0 ? u : 1 : this.preserveOpacity ? this.latestValues.opacity : d.opacityExit : l.opacity = f === this ? d.opacity !== void 0 ? d.opacity : "" : d.opacityExit !== void 0 ? d.opacityExit : 0;
            for (const g in Qo) {
                if (d[g] === void 0)
                    continue;
                const {correct: P, applyTo: y} = Qo[g]
                  , h = l.transform === "none" ? d[g] : P(d[g], f);
                if (y) {
                    const m = y.length;
                    for (let w = 0; w < m; w++)
                        l[y[w]] = h
                } else
                    l[g] = h
            }
            return this.options.layoutId && (l.pointerEvents = f === this ? xo(s.pointerEvents) || "" : "none"),
            l
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(s => {
                var a;
                return (a = s.currentAnimation) === null || a === void 0 ? void 0 : a.stop()
            }
            ),
            this.root.nodes.forEach(ad),
            this.root.sharedNodes.clear()
        }
    }
}
function kS(e) {
    e.updateLayout()
}
function _S(e) {
    var t;
    const n = ((t = e.resumeFrom) === null || t === void 0 ? void 0 : t.snapshot) || e.snapshot;
    if (e.isLead() && e.layout && n && e.hasListeners("didUpdate")) {
        const {layoutBox: r, measuredBox: i} = e.layout
          , {animationType: o} = e.options
          , s = n.source !== e.layout.source;
        o === "size" ? mt(f => {
            const d = s ? n.measuredBox[f] : n.layoutBox[f]
              , p = Ge(d);
            d.min = r[f].min,
            d.max = d.min + p
        }
        ) : lv(o, n.layoutBox, r) && mt(f => {
            const d = s ? n.measuredBox[f] : n.layoutBox[f]
              , p = Ge(r[f]);
            d.max = d.min + p,
            e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0,
            e.relativeTarget[f].max = e.relativeTarget[f].min + p)
        }
        );
        const a = nr();
        Jr(a, r, n.layoutBox);
        const u = nr();
        s ? Jr(u, e.applyTransform(i, !0), n.measuredBox) : Jr(u, r, n.layoutBox);
        const l = !iv(a);
        let c = !1;
        if (!e.resumeFrom) {
            const f = e.getClosestProjectingParent();
            if (f && !f.resumeFrom) {
                const {snapshot: d, layout: p} = f;
                if (d && p) {
                    const v = me();
                    ei(v, n.layoutBox, d.layoutBox);
                    const g = me();
                    ei(g, r, p.layoutBox),
                    ov(v, g) || (c = !0),
                    f.options.layoutRoot && (e.relativeTarget = g,
                    e.relativeTargetOrigin = v,
                    e.relativeParent = f)
                }
            }
        }
        e.notifyListeners("didUpdate", {
            layout: r,
            snapshot: n,
            delta: u,
            layoutDelta: a,
            hasLayoutChanged: l,
            hasRelativeTargetChanged: c
        })
    } else if (e.isLead()) {
        const {onExitComplete: r} = e.options;
        r && r()
    }
    e.options.transition = void 0
}
function AS(e) {
    Tn.totalNodes++,
    e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
    e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)),
    e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty))
}
function OS(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1
}
function RS(e) {
    e.clearSnapshot()
}
function ad(e) {
    e.clearMeasurements()
}
function MS(e) {
    e.isLayoutDirty = !1
}
function LS(e) {
    const {visualElement: t} = e.options;
    t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
    e.resetTransform()
}
function ld(e) {
    e.finishAnimation(),
    e.targetDelta = e.relativeTarget = e.target = void 0,
    e.isProjectionDirty = !0
}
function DS(e) {
    e.resolveTargetDelta()
}
function jS(e) {
    e.calcProjection()
}
function VS(e) {
    e.resetRotation()
}
function IS(e) {
    e.removeLeadSnapshot()
}
function ud(e, t, n) {
    e.translate = re(t.translate, 0, n),
    e.scale = re(t.scale, 1, n),
    e.origin = t.origin,
    e.originPoint = t.originPoint
}
function cd(e, t, n, r) {
    e.min = re(t.min, n.min, r),
    e.max = re(t.max, n.max, r)
}
function NS(e, t, n, r) {
    cd(e.x, t.x, n.x, r),
    cd(e.y, t.y, n.y, r)
}
function zS(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0
}
const FS = {
    duration: .45,
    ease: [.4, 0, .1, 1]
}
  , fd = e => typeof navigator < "u" && navigator.userAgent.toLowerCase().includes(e)
  , dd = fd("applewebkit/") && !fd("chrome/") ? Math.round : ce;
function pd(e) {
    e.min = dd(e.min),
    e.max = dd(e.max)
}
function bS(e) {
    pd(e.x),
    pd(e.y)
}
function lv(e, t, n) {
    return e === "position" || e === "preserve-aspect" && !Al(rd(t), rd(n), .2)
}
const BS = av({
    attachResizeListener: (e, t) => Lt(e, "resize", t),
    measureScroll: () => ({
        x: document.documentElement.scrollLeft || document.body.scrollLeft,
        y: document.documentElement.scrollTop || document.body.scrollTop
    }),
    checkIsScrollRoot: () => !0
})
  , Sa = {
    current: void 0
}
  , uv = av({
    measureScroll: e => ({
        x: e.scrollLeft,
        y: e.scrollTop
    }),
    defaultParent: () => {
        if (!Sa.current) {
            const e = new BS({});
            e.mount(window),
            e.setOptions({
                layoutScroll: !0
            }),
            Sa.current = e
        }
        return Sa.current
    }
    ,
    resetTransform: (e, t) => {
        e.style.transform = t !== void 0 ? t : "none"
    }
    ,
    checkIsScrollRoot: e => window.getComputedStyle(e).position === "fixed"
})
  , US = {
    pan: {
        Feature: aS
    },
    drag: {
        Feature: sS,
        ProjectionNode: uv,
        MeasureLayout: tv
    }
}
  , WS = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/;
function $S(e) {
    const t = WS.exec(e);
    if (!t)
        return [, ];
    const [,n,r] = t;
    return [n, r]
}
function Ll(e, t, n=1) {
    const [r,i] = $S(e);
    if (!r)
        return;
    const o = window.getComputedStyle(t).getPropertyValue(r);
    return o ? o.trim() : wl(i) ? Ll(i, t, n + 1) : i
}
function HS(e, {...t}, n) {
    const r = e.current;
    if (!(r instanceof Element))
        return {
            target: t,
            transitionEnd: n
        };
    n && (n = {
        ...n
    }),
    e.values.forEach(i => {
        const o = i.get();
        if (!wl(o))
            return;
        const s = Ll(o, r);
        s && i.set(s)
    }
    );
    for (const i in t) {
        const o = t[i];
        if (!wl(o))
            continue;
        const s = Ll(o, r);
        s && (t[i] = s,
        n || (n = {}),
        n[i] === void 0 && (n[i] = o))
    }
    return {
        target: t,
        transitionEnd: n
    }
}
const KS = new Set(["width", "height", "top", "left", "right", "bottom", "x", "y", "translateX", "translateY"])
  , cv = e => KS.has(e)
  , QS = e => Object.keys(e).some(cv)
  , hd = e => e === bn || e === U
  , md = (e, t) => parseFloat(e.split(", ")[t])
  , vd = (e, t) => (n, {transform: r}) => {
    if (r === "none" || !r)
        return 0;
    const i = r.match(/^matrix3d\((.+)\)$/);
    if (i)
        return md(i[1], t);
    {
        const o = r.match(/^matrix\((.+)\)$/);
        return o ? md(o[1], e) : 0
    }
}
  , GS = new Set(["x", "y", "z"])
  , YS = Ai.filter(e => !GS.has(e));
function XS(e) {
    const t = [];
    return YS.forEach(n => {
        const r = e.getValue(n);
        r !== void 0 && (t.push([n, r.get()]),
        r.set(n.startsWith("scale") ? 1 : 0))
    }
    ),
    t.length && e.render(),
    t
}
const wr = {
    width: ({x: e}, {paddingLeft: t="0", paddingRight: n="0"}) => e.max - e.min - parseFloat(t) - parseFloat(n),
    height: ({y: e}, {paddingTop: t="0", paddingBottom: n="0"}) => e.max - e.min - parseFloat(t) - parseFloat(n),
    top: (e, {top: t}) => parseFloat(t),
    left: (e, {left: t}) => parseFloat(t),
    bottom: ({y: e}, {top: t}) => parseFloat(t) + (e.max - e.min),
    right: ({x: e}, {left: t}) => parseFloat(t) + (e.max - e.min),
    x: vd(4, 13),
    y: vd(5, 14)
};
wr.translateX = wr.x;
wr.translateY = wr.y;
const qS = (e, t, n) => {
    const r = t.measureViewportBox()
      , i = t.current
      , o = getComputedStyle(i)
      , {display: s} = o
      , a = {};
    s === "none" && t.setStaticValue("display", e.display || "block"),
    n.forEach(l => {
        a[l] = wr[l](r, o)
    }
    ),
    t.render();
    const u = t.measureViewportBox();
    return n.forEach(l => {
        const c = t.getValue(l);
        c && c.jump(a[l]),
        e[l] = wr[l](u, o)
    }
    ),
    e
}
  , ZS = (e, t, n={}, r={}) => {
    t = {
        ...t
    },
    r = {
        ...r
    };
    const i = Object.keys(t).filter(cv);
    let o = []
      , s = !1;
    const a = [];
    if (i.forEach(u => {
        const l = e.getValue(u);
        if (!e.hasValue(u))
            return;
        let c = n[u]
          , f = jr(c);
        const d = t[u];
        let p;
        if (Yo(d)) {
            const v = d.length
              , g = d[0] === null ? 1 : 0;
            c = d[g],
            f = jr(c);
            for (let P = g; P < v && d[P] !== null; P++)
                p ? _s(jr(d[P]) === p) : p = jr(d[P])
        } else
            p = jr(d);
        if (f !== p)
            if (hd(f) && hd(p)) {
                const v = l.get();
                typeof v == "string" && l.set(parseFloat(v)),
                typeof d == "string" ? t[u] = parseFloat(d) : Array.isArray(d) && p === U && (t[u] = d.map(parseFloat))
            } else
                f != null && f.transform && (p != null && p.transform) && (c === 0 || d === 0) ? c === 0 ? l.set(p.transform(c)) : t[u] = f.transform(d) : (s || (o = XS(e),
                s = !0),
                a.push(u),
                r[u] = r[u] !== void 0 ? r[u] : t[u],
                l.jump(d))
    }
    ),
    a.length) {
        const u = a.indexOf("height") >= 0 ? window.pageYOffset : null
          , l = qS(t, e, a);
        return o.length && o.forEach( ([c,f]) => {
            e.getValue(c).set(f)
        }
        ),
        e.render(),
        xs && u !== null && window.scrollTo({
            top: u
        }),
        {
            target: l,
            transitionEnd: r
        }
    } else
        return {
            target: t,
            transitionEnd: r
        }
}
;
function JS(e, t, n, r) {
    return QS(t) ? ZS(e, t, n, r) : {
        target: t,
        transitionEnd: r
    }
}
const ex = (e, t, n, r) => {
    const i = HS(e, t, r);
    return t = i.target,
    r = i.transitionEnd,
    JS(e, t, n, r)
}
  , Dl = {
    current: null
}
  , fv = {
    current: !1
};
function tx() {
    if (fv.current = !0,
    !!xs)
        if (window.matchMedia) {
            const e = window.matchMedia("(prefers-reduced-motion)")
              , t = () => Dl.current = e.matches;
            e.addListener(t),
            t()
        } else
            Dl.current = !1
}
function nx(e, t, n) {
    const {willChange: r} = t;
    for (const i in t) {
        const o = t[i]
          , s = n[i];
        if (Me(o))
            e.addValue(i, o),
            Jo(r) && r.add(i);
        else if (Me(s))
            e.addValue(i, gr(o, {
                owner: e
            })),
            Jo(r) && r.remove(i);
        else if (s !== o)
            if (e.hasValue(i)) {
                const a = e.getValue(i);
                !a.hasAnimated && a.set(o)
            } else {
                const a = e.getStaticValue(i);
                e.addValue(i, gr(a !== void 0 ? a : o, {
                    owner: e
                }))
            }
    }
    for (const i in n)
        t[i] === void 0 && e.removeValue(i);
    return t
}
const Pi = new WeakMap
  , dv = Object.keys(xi)
  , rx = dv.length
  , yd = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"]
  , ix = Vu.length;
class ox {
    constructor({parent: t, props: n, presenceContext: r, reducedMotionConfig: i, visualState: o}, s={}) {
        this.current = null,
        this.children = new Set,
        this.isVariantNode = !1,
        this.isControllingVariants = !1,
        this.shouldReduceMotion = null,
        this.values = new Map,
        this.features = {},
        this.valueSubscriptions = new Map,
        this.prevMotionValues = {},
        this.events = {},
        this.propEventSubscriptions = {},
        this.notifyUpdate = () => this.notify("Update", this.latestValues),
        this.render = () => {
            this.current && (this.triggerBuild(),
            this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }
        ,
        this.scheduleRender = () => ie.render(this.render, !1, !0);
        const {latestValues: a, renderState: u} = o;
        this.latestValues = a,
        this.baseTarget = {
            ...a
        },
        this.initialValues = n.initial ? {
            ...a
        } : {},
        this.renderState = u,
        this.parent = t,
        this.props = n,
        this.presenceContext = r,
        this.depth = t ? t.depth + 1 : 0,
        this.reducedMotionConfig = i,
        this.options = s,
        this.isControllingVariants = Ts(n),
        this.isVariantNode = Gh(n),
        this.isVariantNode && (this.variantChildren = new Set),
        this.manuallyAnimateOnMount = !!(t && t.current);
        const {willChange: l, ...c} = this.scrapeMotionValuesFromProps(n, {});
        for (const f in c) {
            const d = c[f];
            a[f] !== void 0 && Me(d) && (d.set(a[f], !1),
            Jo(l) && l.add(f))
        }
    }
    scrapeMotionValuesFromProps(t, n) {
        return {}
    }
    mount(t) {
        this.current = t,
        Pi.set(t, this),
        this.projection && !this.projection.instance && this.projection.mount(t),
        this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach( (n, r) => this.bindToMotionValue(r, n)),
        fv.current || tx(),
        this.shouldReduceMotion = this.reducedMotionConfig === "never" ? !1 : this.reducedMotionConfig === "always" ? !0 : Dl.current,
        this.parent && this.parent.children.add(this),
        this.update(this.props, this.presenceContext)
    }
    unmount() {
        Pi.delete(this.current),
        this.projection && this.projection.unmount(),
        Et(this.notifyUpdate),
        Et(this.render),
        this.valueSubscriptions.forEach(t => t()),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        this.parent && this.parent.children.delete(this);
        for (const t in this.events)
            this.events[t].clear();
        for (const t in this.features)
            this.features[t].unmount();
        this.current = null
    }
    bindToMotionValue(t, n) {
        const r = Fn.has(t)
          , i = n.on("change", s => {
            this.latestValues[t] = s,
            this.props.onUpdate && ie.update(this.notifyUpdate, !1, !0),
            r && this.projection && (this.projection.isTransformDirty = !0)
        }
        )
          , o = n.on("renderRequest", this.scheduleRender);
        this.valueSubscriptions.set(t, () => {
            i(),
            o()
        }
        )
    }
    sortNodePosition(t) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current)
    }
    loadFeatures({children: t, ...n}, r, i, o) {
        let s, a;
        for (let u = 0; u < rx; u++) {
            const l = dv[u]
              , {isEnabled: c, Feature: f, ProjectionNode: d, MeasureLayout: p} = xi[l];
            d && (s = d),
            c(n) && (!this.features[l] && f && (this.features[l] = new f(this)),
            p && (a = p))
        }
        if (!this.projection && s) {
            this.projection = new s(this.latestValues,this.parent && this.parent.projection);
            const {layoutId: u, layout: l, drag: c, dragConstraints: f, layoutScroll: d, layoutRoot: p} = n;
            this.projection.setOptions({
                layoutId: u,
                layout: l,
                alwaysMeasureLayout: !!c || f && er(f),
                visualElement: this,
                scheduleRender: () => this.scheduleRender(),
                animationType: typeof l == "string" ? l : "both",
                initialPromotionConfig: o,
                layoutScroll: d,
                layoutRoot: p
            })
        }
        return a
    }
    updateFeatures() {
        for (const t in this.features) {
            const n = this.features[t];
            n.isMounted ? n.update() : (n.mount(),
            n.isMounted = !0)
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.options, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : me()
    }
    getStaticValue(t) {
        return this.latestValues[t]
    }
    setStaticValue(t, n) {
        this.latestValues[t] = n
    }
    makeTargetAnimatable(t, n=!0) {
        return this.makeTargetAnimatableFromInstance(t, this.props, n)
    }
    update(t, n) {
        (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(),
        this.prevProps = this.props,
        this.props = t,
        this.prevPresenceContext = this.presenceContext,
        this.presenceContext = n;
        for (let r = 0; r < yd.length; r++) {
            const i = yd[r];
            this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](),
            delete this.propEventSubscriptions[i]);
            const o = t["on" + i];
            o && (this.propEventSubscriptions[i] = this.on(i, o))
        }
        this.prevMotionValues = nx(this, this.scrapeMotionValuesFromProps(t, this.prevProps), this.prevMotionValues),
        this.handleChildMotionValue && this.handleChildMotionValue()
    }
    getProps() {
        return this.props
    }
    getVariant(t) {
        return this.props.variants ? this.props.variants[t] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    getVariantContext(t=!1) {
        if (t)
            return this.parent ? this.parent.getVariantContext() : void 0;
        if (!this.isControllingVariants) {
            const r = this.parent ? this.parent.getVariantContext() || {} : {};
            return this.props.initial !== void 0 && (r.initial = this.props.initial),
            r
        }
        const n = {};
        for (let r = 0; r < ix; r++) {
            const i = Vu[r]
              , o = this.props[i];
            (Si(o) || o === !1) && (n[i] = o)
        }
        return n
    }
    addVariantChild(t) {
        const n = this.getClosestVariantNode();
        if (n)
            return n.variantChildren && n.variantChildren.add(t),
            () => n.variantChildren.delete(t)
    }
    addValue(t, n) {
        n !== this.values.get(t) && (this.removeValue(t),
        this.bindToMotionValue(t, n)),
        this.values.set(t, n),
        this.latestValues[t] = n.get()
    }
    removeValue(t) {
        this.values.delete(t);
        const n = this.valueSubscriptions.get(t);
        n && (n(),
        this.valueSubscriptions.delete(t)),
        delete this.latestValues[t],
        this.removeValueFromRenderState(t, this.renderState)
    }
    hasValue(t) {
        return this.values.has(t)
    }
    getValue(t, n) {
        if (this.props.values && this.props.values[t])
            return this.props.values[t];
        let r = this.values.get(t);
        return r === void 0 && n !== void 0 && (r = gr(n, {
            owner: this
        }),
        this.addValue(t, r)),
        r
    }
    readValue(t) {
        var n;
        return this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : (n = this.getBaseTargetFromProps(this.props, t)) !== null && n !== void 0 ? n : this.readValueFromInstance(this.current, t, this.options)
    }
    setBaseTarget(t, n) {
        this.baseTarget[t] = n
    }
    getBaseTarget(t) {
        var n;
        const {initial: r} = this.props
          , i = typeof r == "string" || typeof r == "object" ? (n = Wu(this.props, r)) === null || n === void 0 ? void 0 : n[t] : void 0;
        if (r && i !== void 0)
            return i;
        const o = this.getBaseTargetFromProps(this.props, t);
        return o !== void 0 && !Me(o) ? o : this.initialValues[t] !== void 0 && i === void 0 ? void 0 : this.baseTarget[t]
    }
    on(t, n) {
        return this.events[t] || (this.events[t] = new qu),
        this.events[t].add(n)
    }
    notify(t, ...n) {
        this.events[t] && this.events[t].notify(...n)
    }
}
class pv extends ox {
    sortInstanceNodePosition(t, n) {
        return t.compareDocumentPosition(n) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(t, n) {
        return t.style ? t.style[n] : void 0
    }
    removeValueFromRenderState(t, {vars: n, style: r}) {
        delete n[t],
        delete r[t]
    }
    makeTargetAnimatableFromInstance({transition: t, transitionEnd: n, ...r}, {transformValues: i}, o) {
        let s = kw(r, t || {}, this);
        if (i && (n && (n = i(n)),
        r && (r = i(r)),
        s && (s = i(s))),
        o) {
            Ew(this, r, s);
            const a = ex(this, r, s, n);
            n = a.transitionEnd,
            r = a.target
        }
        return {
            transition: t,
            transitionEnd: n,
            ...r
        }
    }
}
function sx(e) {
    return window.getComputedStyle(e)
}
class hv extends pv {
    readValueFromInstance(t, n) {
        if (Fn.has(n)) {
            const r = Gu(n);
            return r && r.default || 0
        } else {
            const r = sx(t)
              , i = (Jh(n) ? r.getPropertyValue(n) : r[n]) || 0;
            return typeof i == "string" ? i.trim() : i
        }
    }
    measureInstanceViewportBox(t, {transformPagePoint: n}) {
        return ev(t, n)
    }
    build(t, n, r, i) {
        Nu(t, n, r, i.transformTemplate)
    }
    scrapeMotionValuesFromProps(t, n) {
        return Uu(t, n)
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(),
        delete this.childSubscription);
        const {children: t} = this.props;
        Me(t) && (this.childSubscription = t.on("change", n => {
            this.current && (this.current.textContent = `${n}`)
        }
        ))
    }
    renderInstance(t, n, r, i) {
        om(t, n, r, i)
    }
}
class mv extends pv {
    constructor() {
        super(...arguments),
        this.isSVGTag = !1
    }
    getBaseTargetFromProps(t, n) {
        return t[n]
    }
    readValueFromInstance(t, n) {
        if (Fn.has(n)) {
            const r = Gu(n);
            return r && r.default || 0
        }
        return n = sm.has(n) ? n : Bu(n),
        t.getAttribute(n)
    }
    measureInstanceViewportBox() {
        return me()
    }
    scrapeMotionValuesFromProps(t, n) {
        return lm(t, n)
    }
    build(t, n, r, i) {
        Fu(t, n, r, this.isSVGTag, i.transformTemplate)
    }
    renderInstance(t, n, r, i) {
        am(t, n, r, i)
    }
    mount(t) {
        this.isSVGTag = bu(t.tagName),
        super.mount(t)
    }
}
const ax = (e, t) => Iu(e) ? new mv(t,{
    enableHardwareAcceleration: !1
}) : new hv(t,{
    enableHardwareAcceleration: !0
})
  , lx = {
    layout: {
        ProjectionNode: uv,
        MeasureLayout: tv
    }
}
  , ux = {
    ...bw,
    ...u1,
    ...US,
    ...lx
}
  , On = y0( (e, t) => Q0(e, t, ux, ax));
function vv(e, t, n) {
    var r;
    if (typeof e == "string") {
        let i = document;
        t && (_s(!!t.current),
        i = t.current),
        n ? ((r = n[e]) !== null && r !== void 0 || (n[e] = i.querySelectorAll(e)),
        e = n[e]) : e = i.querySelectorAll(e)
    } else
        e instanceof Element && (e = [e]);
    return Array.from(e || [])
}
function cx(e, t) {
    let n;
    const r = () => {
        const {currentTime: i} = t
          , s = (i === null ? 0 : i.value) / 100;
        n !== s && e(s),
        n = s
    }
    ;
    return ie.update(r, !0),
    () => Et(r)
}
const fx = Wm( () => window.ScrollTimeline !== void 0);
class yv {
    constructor(t) {
        this.animations = t.filter(Boolean)
    }
    then(t, n) {
        return Promise.all(this.animations).then(t).catch(n)
    }
    getAll(t) {
        return this.animations[0][t]
    }
    setAll(t, n) {
        for (let r = 0; r < this.animations.length; r++)
            this.animations[r][t] = n
    }
    attachTimeline(t) {
        const n = this.animations.map(r => {
            if (fx() && r.attachTimeline)
                r.attachTimeline(t);
            else
                return r.pause(),
                cx(i => {
                    r.time = r.duration * i
                }
                , t)
        }
        );
        return () => {
            n.forEach( (r, i) => {
                r && r(),
                this.animations[i].stop()
            }
            )
        }
    }
    get time() {
        return this.getAll("time")
    }
    set time(t) {
        this.setAll("time", t)
    }
    get speed() {
        return this.getAll("speed")
    }
    set speed(t) {
        this.setAll("speed", t)
    }
    get duration() {
        let t = 0;
        for (let n = 0; n < this.animations.length; n++)
            t = Math.max(t, this.animations[n].duration);
        return t
    }
    runAll(t) {
        this.animations.forEach(n => n[t]())
    }
    play() {
        this.runAll("play")
    }
    pause() {
        this.runAll("pause")
    }
    stop() {
        this.runAll("stop")
    }
    cancel() {
        this.runAll("cancel")
    }
    complete() {
        this.runAll("complete")
    }
}
function dx(e) {
    return typeof e == "object" && !Array.isArray(e)
}
function px(e) {
    const t = {
        presenceContext: null,
        props: {},
        visualState: {
            renderState: {
                transform: {},
                transformOrigin: {},
                style: {},
                vars: {},
                attrs: {}
            },
            latestValues: {}
        }
    }
      , n = sv(e) ? new mv(t,{
        enableHardwareAcceleration: !1
    }) : new hv(t,{
        enableHardwareAcceleration: !0
    });
    n.mount(e),
    Pi.set(e, n)
}
function hx(e, t=100) {
    const n = Qu({
        keyframes: [0, t],
        ...e
    })
      , r = Math.min(El(n), Tl);
    return {
        type: "keyframes",
        ease: i => n.next(r * i).value / t,
        duration: Tt(r)
    }
}
function gd(e, t, n, r) {
    var i;
    return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : (i = r.get(t)) !== null && i !== void 0 ? i : e
}
const mx = (e, t, n) => {
    const r = t - e;
    return ((n - e) % r + r) % r + e
}
;
function vx(e, t) {
    return Pm(e) ? e[mx(0, e.length, t)] : e
}
function yx(e, t, n) {
    for (let r = 0; r < e.length; r++) {
        const i = e[r];
        i.at > t && i.at < n && (As(e, i),
        r--)
    }
}
function gx(e, t, n, r, i, o) {
    yx(e, i, o);
    for (let s = 0; s < t.length; s++)
        e.push({
            value: t[s],
            at: re(i, o, r[s]),
            easing: vx(n, s)
        })
}
function wx(e, t) {
    return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at
}
const Sx = "easeInOut";
function xx(e, {defaultTransition: t={}, ...n}={}, r) {
    const i = t.duration || .3
      , o = new Map
      , s = new Map
      , a = {}
      , u = new Map;
    let l = 0
      , c = 0
      , f = 0;
    for (let d = 0; d < e.length; d++) {
        const p = e[d];
        if (typeof p == "string") {
            u.set(p, c);
            continue
        } else if (!Array.isArray(p)) {
            u.set(p.name, gd(c, p.at, l, u));
            continue
        }
        let[v,g,P={}] = p;
        P.at !== void 0 && (c = gd(c, P.at, l, u));
        let y = 0;
        const h = (m, w, S, T=0, E=0) => {
            const x = Px(m)
              , {delay: M=0, times: A=bm(x), type: D="keyframes", ...z} = w;
            let {ease: W=t.ease || "easeOut", duration: F} = w;
            const B = typeof M == "function" ? M(T, E) : M
              , $ = x.length;
            if ($ <= 2 && D === "spring") {
                let _ = 100;
                if ($ === 2 && Cx(x)) {
                    const de = x[1] - x[0];
                    _ = Math.abs(de)
                }
                const L = {
                    ...z
                };
                F !== void 0 && (L.duration = Vt(F));
                const V = hx(L, _);
                W = V.ease,
                F = V.duration
            }
            F ?? (F = i);
            const oe = c + B
              , j = oe + F;
            A.length === 1 && A[0] === 0 && (A[1] = 1);
            const R = A.length - x.length;
            R > 0 && Fm(A, R),
            x.length === 1 && x.unshift(null),
            gx(S, x, W, A, oe, j),
            y = Math.max(B + F, y),
            f = Math.max(j, f)
        }
        ;
        if (Me(v)) {
            const m = wd(v, s);
            h(g, P, Sd("default", m))
        } else {
            const m = vv(v, r, a)
              , w = m.length;
            for (let S = 0; S < w; S++) {
                g = g,
                P = P;
                const T = m[S]
                  , E = wd(T, s);
                for (const x in g)
                    h(g[x], Tx(P, x), Sd(x, E), S, w)
            }
            l = c,
            c += y
        }
    }
    return s.forEach( (d, p) => {
        for (const v in d) {
            const g = d[v];
            g.sort(wx);
            const P = []
              , y = []
              , h = [];
            for (let w = 0; w < g.length; w++) {
                const {at: S, value: T, easing: E} = g[w];
                P.push(T),
                y.push(yr(0, f, S)),
                h.push(E || "easeOut")
            }
            y[0] !== 0 && (y.unshift(0),
            P.unshift(P[0]),
            h.unshift(Sx)),
            y[y.length - 1] !== 1 && (y.push(1),
            P.push(null)),
            o.has(p) || o.set(p, {
                keyframes: {},
                transition: {}
            });
            const m = o.get(p);
            m.keyframes[v] = P,
            m.transition[v] = {
                ...t,
                duration: f,
                ease: h,
                times: y,
                ...n
            }
        }
    }
    ),
    o
}
function wd(e, t) {
    return !t.has(e) && t.set(e, {}),
    t.get(e)
}
function Sd(e, t) {
    return t[e] || (t[e] = []),
    t[e]
}
function Px(e) {
    return Array.isArray(e) ? e : [e]
}
function Tx(e, t) {
    return e[t] ? {
        ...e,
        ...e[t]
    } : {
        ...e
    }
}
const Ex = e => typeof e == "number"
  , Cx = e => e.every(Ex);
function gv(e, t, n, r) {
    const i = vv(e, r)
      , o = i.length
      , s = [];
    for (let a = 0; a < o; a++) {
        const u = i[a];
        Pi.has(u) || px(u);
        const l = Pi.get(u)
          , c = {
            ...n
        };
        typeof c.delay == "function" && (c.delay = c.delay(a, o)),
        s.push(...Zu(l, {
            ...t,
            transition: c
        }, {}))
    }
    return new yv(s)
}
const kx = e => Array.isArray(e) && Array.isArray(e[0]);
function _x(e, t, n) {
    const r = [];
    return xx(e, t, n).forEach( ({keyframes: o, transition: s}, a) => {
        let u;
        Me(a) ? u = Ju(a, o.default, s.default) : u = gv(a, o, s),
        r.push(u)
    }
    ),
    new yv(r)
}
const Ax = e => {
    function t(n, r, i) {
        let o;
        return kx(n) ? o = _x(n, r, e) : dx(r) ? o = gv(n, r, i, e) : o = Ju(n, r, i),
        e && e.animations.push(o),
        o
    }
    return t
}
  , xd = Ax();
var wv = {
    exports: {}
};
(function(e, t) {
    (function(n, r) {
        e.exports = r(b)
    }
    )(typeof self < "u" ? self : zl, n => ( () => {
        var r = {
            7403: (a, u, l) => {
                l.d(u, {
                    default: () => j
                });
                var c = l(4087)
                  , f = l.n(c);
                const d = function(R) {
                    return new RegExp(/<[a-z][\s\S]*>/i).test(R)
                }
                  , p = function(R, _) {
                    return Math.floor(Math.random() * (_ - R + 1)) + R
                };
                var v = "TYPE_CHARACTER"
                  , g = "REMOVE_CHARACTER"
                  , P = "REMOVE_ALL"
                  , y = "REMOVE_LAST_VISIBLE_NODE"
                  , h = "PAUSE_FOR"
                  , m = "CALL_FUNCTION"
                  , w = "ADD_HTML_TAG_ELEMENT"
                  , S = "CHANGE_DELETE_SPEED"
                  , T = "CHANGE_DELAY"
                  , E = "CHANGE_CURSOR"
                  , x = "PASTE_STRING"
                  , M = "HTML_TAG";
                function A(R) {
                    return A = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(_) {
                        return typeof _
                    }
                    : function(_) {
                        return _ && typeof Symbol == "function" && _.constructor === Symbol && _ !== Symbol.prototype ? "symbol" : typeof _
                    }
                    ,
                    A(R)
                }
                function D(R, _) {
                    var L = Object.keys(R);
                    if (Object.getOwnPropertySymbols) {
                        var V = Object.getOwnPropertySymbols(R);
                        _ && (V = V.filter(function(de) {
                            return Object.getOwnPropertyDescriptor(R, de).enumerable
                        })),
                        L.push.apply(L, V)
                    }
                    return L
                }
                function z(R) {
                    for (var _ = 1; _ < arguments.length; _++) {
                        var L = arguments[_] != null ? arguments[_] : {};
                        _ % 2 ? D(Object(L), !0).forEach(function(V) {
                            $(R, V, L[V])
                        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(R, Object.getOwnPropertyDescriptors(L)) : D(Object(L)).forEach(function(V) {
                            Object.defineProperty(R, V, Object.getOwnPropertyDescriptor(L, V))
                        })
                    }
                    return R
                }
                function W(R) {
                    return function(_) {
                        if (Array.isArray(_))
                            return F(_)
                    }(R) || function(_) {
                        if (typeof Symbol < "u" && _[Symbol.iterator] != null || _["@@iterator"] != null)
                            return Array.from(_)
                    }(R) || function(_, L) {
                        if (_) {
                            if (typeof _ == "string")
                                return F(_, L);
                            var V = Object.prototype.toString.call(_).slice(8, -1);
                            return V === "Object" && _.constructor && (V = _.constructor.name),
                            V === "Map" || V === "Set" ? Array.from(_) : V === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(V) ? F(_, L) : void 0
                        }
                    }(R) || function() {
                        throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
                    }()
                }
                function F(R, _) {
                    (_ == null || _ > R.length) && (_ = R.length);
                    for (var L = 0, V = new Array(_); L < _; L++)
                        V[L] = R[L];
                    return V
                }
                function B(R, _) {
                    for (var L = 0; L < _.length; L++) {
                        var V = _[L];
                        V.enumerable = V.enumerable || !1,
                        V.configurable = !0,
                        "value"in V && (V.writable = !0),
                        Object.defineProperty(R, oe(V.key), V)
                    }
                }
                function $(R, _, L) {
                    return (_ = oe(_))in R ? Object.defineProperty(R, _, {
                        value: L,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : R[_] = L,
                    R
                }
                function oe(R) {
                    var _ = function(L, V) {
                        if (A(L) !== "object" || L === null)
                            return L;
                        var de = L[Symbol.toPrimitive];
                        if (de !== void 0) {
                            var C = de.call(L, "string");
                            if (A(C) !== "object")
                                return C;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return String(L)
                    }(R);
                    return A(_) === "symbol" ? _ : String(_)
                }
                const j = function() {
                    function R(V, de) {
                        var C = this;
                        if (function(I, G) {
                            if (!(I instanceof G))
                                throw new TypeError("Cannot call a class as a function")
                        }(this, R),
                        $(this, "state", {
                            cursorAnimation: null,
                            lastFrameTime: null,
                            pauseUntil: null,
                            eventQueue: [],
                            eventLoop: null,
                            eventLoopPaused: !1,
                            reverseCalledEvents: [],
                            calledEvents: [],
                            visibleNodes: [],
                            initialOptions: null,
                            elements: {
                                container: null,
                                wrapper: document.createElement("span"),
                                cursor: document.createElement("span")
                            }
                        }),
                        $(this, "options", {
                            strings: null,
                            cursor: "|",
                            delay: "natural",
                            pauseFor: 1500,
                            deleteSpeed: "natural",
                            loop: !1,
                            autoStart: !1,
                            devMode: !1,
                            skipAddStyles: !1,
                            wrapperClassName: "Typewriter__wrapper",
                            cursorClassName: "Typewriter__cursor",
                            stringSplitter: null,
                            onCreateTextNode: null,
                            onRemoveNode: null
                        }),
                        $(this, "setupWrapperElement", function() {
                            C.state.elements.container && (C.state.elements.wrapper.className = C.options.wrapperClassName,
                            C.state.elements.cursor.className = C.options.cursorClassName,
                            C.state.elements.cursor.innerHTML = C.options.cursor,
                            C.state.elements.container.innerHTML = "",
                            C.state.elements.container.appendChild(C.state.elements.wrapper),
                            C.state.elements.container.appendChild(C.state.elements.cursor))
                        }),
                        $(this, "start", function() {
                            return C.state.eventLoopPaused = !1,
                            C.runEventLoop(),
                            C
                        }),
                        $(this, "pause", function() {
                            return C.state.eventLoopPaused = !0,
                            C
                        }),
                        $(this, "stop", function() {
                            return C.state.eventLoop && ((0,
                            c.cancel)(C.state.eventLoop),
                            C.state.eventLoop = null),
                            C
                        }),
                        $(this, "pauseFor", function(I) {
                            return C.addEventToQueue(h, {
                                ms: I
                            }),
                            C
                        }),
                        $(this, "typeOutAllStrings", function() {
                            return typeof C.options.strings == "string" ? (C.typeString(C.options.strings).pauseFor(C.options.pauseFor),
                            C) : (C.options.strings.forEach(function(I) {
                                C.typeString(I).pauseFor(C.options.pauseFor).deleteAll(C.options.deleteSpeed)
                            }),
                            C)
                        }),
                        $(this, "typeString", function(I) {
                            var G = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
                            if (d(I))
                                return C.typeOutHTMLString(I, G);
                            if (I) {
                                var we = (C.options || {}).stringSplitter
                                  , pe = typeof we == "function" ? we(I) : I.split("");
                                C.typeCharacters(pe, G)
                            }
                            return C
                        }),
                        $(this, "pasteString", function(I) {
                            var G = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
                            return d(I) ? C.typeOutHTMLString(I, G, !0) : (I && C.addEventToQueue(x, {
                                character: I,
                                node: G
                            }),
                            C)
                        }),
                        $(this, "typeOutHTMLString", function(I) {
                            var G = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null
                              , we = arguments.length > 2 ? arguments[2] : void 0
                              , pe = function(Bt) {
                                var Er = document.createElement("div");
                                return Er.innerHTML = Bt,
                                Er.childNodes
                            }(I);
                            if (pe.length > 0)
                                for (var X = 0; X < pe.length; X++) {
                                    var he = pe[X]
                                      , kt = he.innerHTML;
                                    he && he.nodeType !== 3 ? (he.innerHTML = "",
                                    C.addEventToQueue(w, {
                                        node: he,
                                        parentNode: G
                                    }),
                                    we ? C.pasteString(kt, he) : C.typeString(kt, he)) : he.textContent && (we ? C.pasteString(he.textContent, G) : C.typeString(he.textContent, G))
                                }
                            return C
                        }),
                        $(this, "deleteAll", function() {
                            var I = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "natural";
                            return C.addEventToQueue(P, {
                                speed: I
                            }),
                            C
                        }),
                        $(this, "changeDeleteSpeed", function(I) {
                            if (!I)
                                throw new Error("Must provide new delete speed");
                            return C.addEventToQueue(S, {
                                speed: I
                            }),
                            C
                        }),
                        $(this, "changeDelay", function(I) {
                            if (!I)
                                throw new Error("Must provide new delay");
                            return C.addEventToQueue(T, {
                                delay: I
                            }),
                            C
                        }),
                        $(this, "changeCursor", function(I) {
                            if (!I)
                                throw new Error("Must provide new cursor");
                            return C.addEventToQueue(E, {
                                cursor: I
                            }),
                            C
                        }),
                        $(this, "deleteChars", function(I) {
                            if (!I)
                                throw new Error("Must provide amount of characters to delete");
                            for (var G = 0; G < I; G++)
                                C.addEventToQueue(g);
                            return C
                        }),
                        $(this, "callFunction", function(I, G) {
                            if (!I || typeof I != "function")
                                throw new Error("Callbak must be a function");
                            return C.addEventToQueue(m, {
                                cb: I,
                                thisArg: G
                            }),
                            C
                        }),
                        $(this, "typeCharacters", function(I) {
                            var G = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
                            if (!I || !Array.isArray(I))
                                throw new Error("Characters must be an array");
                            return I.forEach(function(we) {
                                C.addEventToQueue(v, {
                                    character: we,
                                    node: G
                                })
                            }),
                            C
                        }),
                        $(this, "removeCharacters", function(I) {
                            if (!I || !Array.isArray(I))
                                throw new Error("Characters must be an array");
                            return I.forEach(function() {
                                C.addEventToQueue(g)
                            }),
                            C
                        }),
                        $(this, "addEventToQueue", function(I, G) {
                            var we = arguments.length > 2 && arguments[2] !== void 0 && arguments[2];
                            return C.addEventToStateProperty(I, G, we, "eventQueue")
                        }),
                        $(this, "addReverseCalledEvent", function(I, G) {
                            var we = arguments.length > 2 && arguments[2] !== void 0 && arguments[2];
                            return C.options.loop ? C.addEventToStateProperty(I, G, we, "reverseCalledEvents") : C
                        }),
                        $(this, "addEventToStateProperty", function(I, G) {
                            var we = arguments.length > 2 && arguments[2] !== void 0 && arguments[2]
                              , pe = arguments.length > 3 ? arguments[3] : void 0
                              , X = {
                                eventName: I,
                                eventArgs: G || {}
                            };
                            return C.state[pe] = we ? [X].concat(W(C.state[pe])) : [].concat(W(C.state[pe]), [X]),
                            C
                        }),
                        $(this, "runEventLoop", function() {
                            C.state.lastFrameTime || (C.state.lastFrameTime = Date.now());
                            var I = Date.now()
                              , G = I - C.state.lastFrameTime;
                            if (!C.state.eventQueue.length) {
                                if (!C.options.loop)
                                    return;
                                C.state.eventQueue = W(C.state.calledEvents),
                                C.state.calledEvents = [],
                                C.options = z({}, C.state.initialOptions)
                            }
                            if (C.state.eventLoop = f()(C.runEventLoop),
                            !C.state.eventLoopPaused) {
                                if (C.state.pauseUntil) {
                                    if (I < C.state.pauseUntil)
                                        return;
                                    C.state.pauseUntil = null
                                }
                                var we, pe = W(C.state.eventQueue), X = pe.shift();
                                if (!(G <= (we = X.eventName === y || X.eventName === g ? C.options.deleteSpeed === "natural" ? p(40, 80) : C.options.deleteSpeed : C.options.delay === "natural" ? p(120, 160) : C.options.delay))) {
                                    var he = X.eventName
                                      , kt = X.eventArgs;
                                    switch (C.logInDevMode({
                                        currentEvent: X,
                                        state: C.state,
                                        delay: we
                                    }),
                                    he) {
                                    case x:
                                    case v:
                                        var Bt = kt.character
                                          , Er = kt.node
                                          , rc = document.createTextNode(Bt)
                                          , Cr = rc;
                                        C.options.onCreateTextNode && typeof C.options.onCreateTextNode == "function" && (Cr = C.options.onCreateTextNode(Bt, rc)),
                                        Cr && (Er ? Er.appendChild(Cr) : C.state.elements.wrapper.appendChild(Cr)),
                                        C.state.visibleNodes = [].concat(W(C.state.visibleNodes), [{
                                            type: "TEXT_NODE",
                                            character: Bt,
                                            node: Cr
                                        }]);
                                        break;
                                    case g:
                                        pe.unshift({
                                            eventName: y,
                                            eventArgs: {
                                                removingCharacterNode: !0
                                            }
                                        });
                                        break;
                                    case h:
                                        var Av = X.eventArgs.ms;
                                        C.state.pauseUntil = Date.now() + parseInt(Av);
                                        break;
                                    case m:
                                        var ic = X.eventArgs
                                          , Ov = ic.cb
                                          , Rv = ic.thisArg;
                                        Ov.call(Rv, {
                                            elements: C.state.elements
                                        });
                                        break;
                                    case w:
                                        var oc = X.eventArgs
                                          , Ds = oc.node
                                          , js = oc.parentNode;
                                        js ? js.appendChild(Ds) : C.state.elements.wrapper.appendChild(Ds),
                                        C.state.visibleNodes = [].concat(W(C.state.visibleNodes), [{
                                            type: M,
                                            node: Ds,
                                            parentNode: js || C.state.elements.wrapper
                                        }]);
                                        break;
                                    case P:
                                        var Mv = C.state.visibleNodes
                                          , Vs = kt.speed
                                          , Ii = [];
                                        Vs && Ii.push({
                                            eventName: S,
                                            eventArgs: {
                                                speed: Vs,
                                                temp: !0
                                            }
                                        });
                                        for (var sc = 0, Lv = Mv.length; sc < Lv; sc++)
                                            Ii.push({
                                                eventName: y,
                                                eventArgs: {
                                                    removingCharacterNode: !1
                                                }
                                            });
                                        Vs && Ii.push({
                                            eventName: S,
                                            eventArgs: {
                                                speed: C.options.deleteSpeed,
                                                temp: !0
                                            }
                                        }),
                                        pe.unshift.apply(pe, Ii);
                                        break;
                                    case y:
                                        var Dv = X.eventArgs.removingCharacterNode;
                                        if (C.state.visibleNodes.length) {
                                            var Is = C.state.visibleNodes.pop()
                                              , jv = Is.type
                                              , Ni = Is.node
                                              , Vv = Is.character;
                                            C.options.onRemoveNode && typeof C.options.onRemoveNode == "function" && C.options.onRemoveNode({
                                                node: Ni,
                                                character: Vv
                                            }),
                                            Ni && Ni.parentNode.removeChild(Ni),
                                            jv === M && Dv && pe.unshift({
                                                eventName: y,
                                                eventArgs: {}
                                            })
                                        }
                                        break;
                                    case S:
                                        C.options.deleteSpeed = X.eventArgs.speed;
                                        break;
                                    case T:
                                        C.options.delay = X.eventArgs.delay;
                                        break;
                                    case E:
                                        C.options.cursor = X.eventArgs.cursor,
                                        C.state.elements.cursor.innerHTML = X.eventArgs.cursor
                                    }
                                    C.options.loop && (X.eventName === y || X.eventArgs && X.eventArgs.temp || (C.state.calledEvents = [].concat(W(C.state.calledEvents), [X]))),
                                    C.state.eventQueue = pe,
                                    C.state.lastFrameTime = I
                                }
                            }
                        }),
                        V)
                            if (typeof V == "string") {
                                var Ct = document.querySelector(V);
                                if (!Ct)
                                    throw new Error("Could not find container element");
                                this.state.elements.container = Ct
                            } else
                                this.state.elements.container = V;
                        de && (this.options = z(z({}, this.options), de)),
                        this.state.initialOptions = z({}, this.options),
                        this.init()
                    }
                    var _, L;
                    return _ = R,
                    (L = [{
                        key: "init",
                        value: function() {
                            var V, de;
                            this.setupWrapperElement(),
                            this.addEventToQueue(E, {
                                cursor: this.options.cursor
                            }, !0),
                            this.addEventToQueue(P, null, !0),
                            !window || window.___TYPEWRITER_JS_STYLES_ADDED___ || this.options.skipAddStyles || (V = ".Typewriter__cursor{-webkit-animation:Typewriter-cursor 1s infinite;animation:Typewriter-cursor 1s infinite;margin-left:1px}@-webkit-keyframes Typewriter-cursor{0%{opacity:0}50%{opacity:1}100%{opacity:0}}@keyframes Typewriter-cursor{0%{opacity:0}50%{opacity:1}100%{opacity:0}}",
                            (de = document.createElement("style")).appendChild(document.createTextNode(V)),
                            document.head.appendChild(de),
                            window.___TYPEWRITER_JS_STYLES_ADDED___ = !0),
                            this.options.autoStart === !0 && this.options.strings && this.typeOutAllStrings().start()
                        }
                    }, {
                        key: "logInDevMode",
                        value: function(V) {
                            this.options.devMode && console.log(V)
                        }
                    }]) && B(_.prototype, L),
                    Object.defineProperty(_, "prototype", {
                        writable: !1
                    }),
                    R
                }()
            }
            ,
            8552: (a, u, l) => {
                var c = l(852)(l(5639), "DataView");
                a.exports = c
            }
            ,
            1989: (a, u, l) => {
                var c = l(1789)
                  , f = l(401)
                  , d = l(7667)
                  , p = l(1327)
                  , v = l(1866);
                function g(P) {
                    var y = -1
                      , h = P == null ? 0 : P.length;
                    for (this.clear(); ++y < h; ) {
                        var m = P[y];
                        this.set(m[0], m[1])
                    }
                }
                g.prototype.clear = c,
                g.prototype.delete = f,
                g.prototype.get = d,
                g.prototype.has = p,
                g.prototype.set = v,
                a.exports = g
            }
            ,
            8407: (a, u, l) => {
                var c = l(7040)
                  , f = l(4125)
                  , d = l(2117)
                  , p = l(7518)
                  , v = l(4705);
                function g(P) {
                    var y = -1
                      , h = P == null ? 0 : P.length;
                    for (this.clear(); ++y < h; ) {
                        var m = P[y];
                        this.set(m[0], m[1])
                    }
                }
                g.prototype.clear = c,
                g.prototype.delete = f,
                g.prototype.get = d,
                g.prototype.has = p,
                g.prototype.set = v,
                a.exports = g
            }
            ,
            7071: (a, u, l) => {
                var c = l(852)(l(5639), "Map");
                a.exports = c
            }
            ,
            3369: (a, u, l) => {
                var c = l(4785)
                  , f = l(1285)
                  , d = l(6e3)
                  , p = l(9916)
                  , v = l(5265);
                function g(P) {
                    var y = -1
                      , h = P == null ? 0 : P.length;
                    for (this.clear(); ++y < h; ) {
                        var m = P[y];
                        this.set(m[0], m[1])
                    }
                }
                g.prototype.clear = c,
                g.prototype.delete = f,
                g.prototype.get = d,
                g.prototype.has = p,
                g.prototype.set = v,
                a.exports = g
            }
            ,
            3818: (a, u, l) => {
                var c = l(852)(l(5639), "Promise");
                a.exports = c
            }
            ,
            8525: (a, u, l) => {
                var c = l(852)(l(5639), "Set");
                a.exports = c
            }
            ,
            8668: (a, u, l) => {
                var c = l(3369)
                  , f = l(619)
                  , d = l(2385);
                function p(v) {
                    var g = -1
                      , P = v == null ? 0 : v.length;
                    for (this.__data__ = new c; ++g < P; )
                        this.add(v[g])
                }
                p.prototype.add = p.prototype.push = f,
                p.prototype.has = d,
                a.exports = p
            }
            ,
            6384: (a, u, l) => {
                var c = l(8407)
                  , f = l(7465)
                  , d = l(3779)
                  , p = l(7599)
                  , v = l(4758)
                  , g = l(4309);
                function P(y) {
                    var h = this.__data__ = new c(y);
                    this.size = h.size
                }
                P.prototype.clear = f,
                P.prototype.delete = d,
                P.prototype.get = p,
                P.prototype.has = v,
                P.prototype.set = g,
                a.exports = P
            }
            ,
            2705: (a, u, l) => {
                var c = l(5639).Symbol;
                a.exports = c
            }
            ,
            1149: (a, u, l) => {
                var c = l(5639).Uint8Array;
                a.exports = c
            }
            ,
            577: (a, u, l) => {
                var c = l(852)(l(5639), "WeakMap");
                a.exports = c
            }
            ,
            4963: a => {
                a.exports = function(u, l) {
                    for (var c = -1, f = u == null ? 0 : u.length, d = 0, p = []; ++c < f; ) {
                        var v = u[c];
                        l(v, c, u) && (p[d++] = v)
                    }
                    return p
                }
            }
            ,
            4636: (a, u, l) => {
                var c = l(2545)
                  , f = l(5694)
                  , d = l(1469)
                  , p = l(4144)
                  , v = l(5776)
                  , g = l(6719)
                  , P = Object.prototype.hasOwnProperty;
                a.exports = function(y, h) {
                    var m = d(y)
                      , w = !m && f(y)
                      , S = !m && !w && p(y)
                      , T = !m && !w && !S && g(y)
                      , E = m || w || S || T
                      , x = E ? c(y.length, String) : []
                      , M = x.length;
                    for (var A in y)
                        !h && !P.call(y, A) || E && (A == "length" || S && (A == "offset" || A == "parent") || T && (A == "buffer" || A == "byteLength" || A == "byteOffset") || v(A, M)) || x.push(A);
                    return x
                }
            }
            ,
            2488: a => {
                a.exports = function(u, l) {
                    for (var c = -1, f = l.length, d = u.length; ++c < f; )
                        u[d + c] = l[c];
                    return u
                }
            }
            ,
            2908: a => {
                a.exports = function(u, l) {
                    for (var c = -1, f = u == null ? 0 : u.length; ++c < f; )
                        if (l(u[c], c, u))
                            return !0;
                    return !1
                }
            }
            ,
            8470: (a, u, l) => {
                var c = l(7813);
                a.exports = function(f, d) {
                    for (var p = f.length; p--; )
                        if (c(f[p][0], d))
                            return p;
                    return -1
                }
            }
            ,
            8866: (a, u, l) => {
                var c = l(2488)
                  , f = l(1469);
                a.exports = function(d, p, v) {
                    var g = p(d);
                    return f(d) ? g : c(g, v(d))
                }
            }
            ,
            4239: (a, u, l) => {
                var c = l(2705)
                  , f = l(9607)
                  , d = l(2333)
                  , p = c ? c.toStringTag : void 0;
                a.exports = function(v) {
                    return v == null ? v === void 0 ? "[object Undefined]" : "[object Null]" : p && p in Object(v) ? f(v) : d(v)
                }
            }
            ,
            9454: (a, u, l) => {
                var c = l(4239)
                  , f = l(7005);
                a.exports = function(d) {
                    return f(d) && c(d) == "[object Arguments]"
                }
            }
            ,
            939: (a, u, l) => {
                var c = l(2492)
                  , f = l(7005);
                a.exports = function d(p, v, g, P, y) {
                    return p === v || (p == null || v == null || !f(p) && !f(v) ? p != p && v != v : c(p, v, g, P, d, y))
                }
            }
            ,
            2492: (a, u, l) => {
                var c = l(6384)
                  , f = l(7114)
                  , d = l(8351)
                  , p = l(6096)
                  , v = l(4160)
                  , g = l(1469)
                  , P = l(4144)
                  , y = l(6719)
                  , h = "[object Arguments]"
                  , m = "[object Array]"
                  , w = "[object Object]"
                  , S = Object.prototype.hasOwnProperty;
                a.exports = function(T, E, x, M, A, D) {
                    var z = g(T)
                      , W = g(E)
                      , F = z ? m : v(T)
                      , B = W ? m : v(E)
                      , $ = (F = F == h ? w : F) == w
                      , oe = (B = B == h ? w : B) == w
                      , j = F == B;
                    if (j && P(T)) {
                        if (!P(E))
                            return !1;
                        z = !0,
                        $ = !1
                    }
                    if (j && !$)
                        return D || (D = new c),
                        z || y(T) ? f(T, E, x, M, A, D) : d(T, E, F, x, M, A, D);
                    if (!(1 & x)) {
                        var R = $ && S.call(T, "__wrapped__")
                          , _ = oe && S.call(E, "__wrapped__");
                        if (R || _) {
                            var L = R ? T.value() : T
                              , V = _ ? E.value() : E;
                            return D || (D = new c),
                            A(L, V, x, M, D)
                        }
                    }
                    return !!j && (D || (D = new c),
                    p(T, E, x, M, A, D))
                }
            }
            ,
            8458: (a, u, l) => {
                var c = l(3560)
                  , f = l(5346)
                  , d = l(3218)
                  , p = l(346)
                  , v = /^\[object .+?Constructor\]$/
                  , g = Function.prototype
                  , P = Object.prototype
                  , y = g.toString
                  , h = P.hasOwnProperty
                  , m = RegExp("^" + y.call(h).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
                a.exports = function(w) {
                    return !(!d(w) || f(w)) && (c(w) ? m : v).test(p(w))
                }
            }
            ,
            8749: (a, u, l) => {
                var c = l(4239)
                  , f = l(1780)
                  , d = l(7005)
                  , p = {};
                p["[object Float32Array]"] = p["[object Float64Array]"] = p["[object Int8Array]"] = p["[object Int16Array]"] = p["[object Int32Array]"] = p["[object Uint8Array]"] = p["[object Uint8ClampedArray]"] = p["[object Uint16Array]"] = p["[object Uint32Array]"] = !0,
                p["[object Arguments]"] = p["[object Array]"] = p["[object ArrayBuffer]"] = p["[object Boolean]"] = p["[object DataView]"] = p["[object Date]"] = p["[object Error]"] = p["[object Function]"] = p["[object Map]"] = p["[object Number]"] = p["[object Object]"] = p["[object RegExp]"] = p["[object Set]"] = p["[object String]"] = p["[object WeakMap]"] = !1,
                a.exports = function(v) {
                    return d(v) && f(v.length) && !!p[c(v)]
                }
            }
            ,
            280: (a, u, l) => {
                var c = l(5726)
                  , f = l(6916)
                  , d = Object.prototype.hasOwnProperty;
                a.exports = function(p) {
                    if (!c(p))
                        return f(p);
                    var v = [];
                    for (var g in Object(p))
                        d.call(p, g) && g != "constructor" && v.push(g);
                    return v
                }
            }
            ,
            2545: a => {
                a.exports = function(u, l) {
                    for (var c = -1, f = Array(u); ++c < u; )
                        f[c] = l(c);
                    return f
                }
            }
            ,
            1717: a => {
                a.exports = function(u) {
                    return function(l) {
                        return u(l)
                    }
                }
            }
            ,
            4757: a => {
                a.exports = function(u, l) {
                    return u.has(l)
                }
            }
            ,
            4429: (a, u, l) => {
                var c = l(5639)["__core-js_shared__"];
                a.exports = c
            }
            ,
            7114: (a, u, l) => {
                var c = l(8668)
                  , f = l(2908)
                  , d = l(4757);
                a.exports = function(p, v, g, P, y, h) {
                    var m = 1 & g
                      , w = p.length
                      , S = v.length;
                    if (w != S && !(m && S > w))
                        return !1;
                    var T = h.get(p)
                      , E = h.get(v);
                    if (T && E)
                        return T == v && E == p;
                    var x = -1
                      , M = !0
                      , A = 2 & g ? new c : void 0;
                    for (h.set(p, v),
                    h.set(v, p); ++x < w; ) {
                        var D = p[x]
                          , z = v[x];
                        if (P)
                            var W = m ? P(z, D, x, v, p, h) : P(D, z, x, p, v, h);
                        if (W !== void 0) {
                            if (W)
                                continue;
                            M = !1;
                            break
                        }
                        if (A) {
                            if (!f(v, function(F, B) {
                                if (!d(A, B) && (D === F || y(D, F, g, P, h)))
                                    return A.push(B)
                            })) {
                                M = !1;
                                break
                            }
                        } else if (D !== z && !y(D, z, g, P, h)) {
                            M = !1;
                            break
                        }
                    }
                    return h.delete(p),
                    h.delete(v),
                    M
                }
            }
            ,
            8351: (a, u, l) => {
                var c = l(2705)
                  , f = l(1149)
                  , d = l(7813)
                  , p = l(7114)
                  , v = l(8776)
                  , g = l(1814)
                  , P = c ? c.prototype : void 0
                  , y = P ? P.valueOf : void 0;
                a.exports = function(h, m, w, S, T, E, x) {
                    switch (w) {
                    case "[object DataView]":
                        if (h.byteLength != m.byteLength || h.byteOffset != m.byteOffset)
                            return !1;
                        h = h.buffer,
                        m = m.buffer;
                    case "[object ArrayBuffer]":
                        return !(h.byteLength != m.byteLength || !E(new f(h), new f(m)));
                    case "[object Boolean]":
                    case "[object Date]":
                    case "[object Number]":
                        return d(+h, +m);
                    case "[object Error]":
                        return h.name == m.name && h.message == m.message;
                    case "[object RegExp]":
                    case "[object String]":
                        return h == m + "";
                    case "[object Map]":
                        var M = v;
                    case "[object Set]":
                        var A = 1 & S;
                        if (M || (M = g),
                        h.size != m.size && !A)
                            return !1;
                        var D = x.get(h);
                        if (D)
                            return D == m;
                        S |= 2,
                        x.set(h, m);
                        var z = p(M(h), M(m), S, T, E, x);
                        return x.delete(h),
                        z;
                    case "[object Symbol]":
                        if (y)
                            return y.call(h) == y.call(m)
                    }
                    return !1
                }
            }
            ,
            6096: (a, u, l) => {
                var c = l(8234)
                  , f = Object.prototype.hasOwnProperty;
                a.exports = function(d, p, v, g, P, y) {
                    var h = 1 & v
                      , m = c(d)
                      , w = m.length;
                    if (w != c(p).length && !h)
                        return !1;
                    for (var S = w; S--; ) {
                        var T = m[S];
                        if (!(h ? T in p : f.call(p, T)))
                            return !1
                    }
                    var E = y.get(d)
                      , x = y.get(p);
                    if (E && x)
                        return E == p && x == d;
                    var M = !0;
                    y.set(d, p),
                    y.set(p, d);
                    for (var A = h; ++S < w; ) {
                        var D = d[T = m[S]]
                          , z = p[T];
                        if (g)
                            var W = h ? g(z, D, T, p, d, y) : g(D, z, T, d, p, y);
                        if (!(W === void 0 ? D === z || P(D, z, v, g, y) : W)) {
                            M = !1;
                            break
                        }
                        A || (A = T == "constructor")
                    }
                    if (M && !A) {
                        var F = d.constructor
                          , B = p.constructor;
                        F == B || !("constructor"in d) || !("constructor"in p) || typeof F == "function" && F instanceof F && typeof B == "function" && B instanceof B || (M = !1)
                    }
                    return y.delete(d),
                    y.delete(p),
                    M
                }
            }
            ,
            1957: (a, u, l) => {
                var c = typeof l.g == "object" && l.g && l.g.Object === Object && l.g;
                a.exports = c
            }
            ,
            8234: (a, u, l) => {
                var c = l(8866)
                  , f = l(9551)
                  , d = l(3674);
                a.exports = function(p) {
                    return c(p, d, f)
                }
            }
            ,
            5050: (a, u, l) => {
                var c = l(7019);
                a.exports = function(f, d) {
                    var p = f.__data__;
                    return c(d) ? p[typeof d == "string" ? "string" : "hash"] : p.map
                }
            }
            ,
            852: (a, u, l) => {
                var c = l(8458)
                  , f = l(7801);
                a.exports = function(d, p) {
                    var v = f(d, p);
                    return c(v) ? v : void 0
                }
            }
            ,
            9607: (a, u, l) => {
                var c = l(2705)
                  , f = Object.prototype
                  , d = f.hasOwnProperty
                  , p = f.toString
                  , v = c ? c.toStringTag : void 0;
                a.exports = function(g) {
                    var P = d.call(g, v)
                      , y = g[v];
                    try {
                        g[v] = void 0;
                        var h = !0
                    } catch {}
                    var m = p.call(g);
                    return h && (P ? g[v] = y : delete g[v]),
                    m
                }
            }
            ,
            9551: (a, u, l) => {
                var c = l(4963)
                  , f = l(479)
                  , d = Object.prototype.propertyIsEnumerable
                  , p = Object.getOwnPropertySymbols
                  , v = p ? function(g) {
                    return g == null ? [] : (g = Object(g),
                    c(p(g), function(P) {
                        return d.call(g, P)
                    }))
                }
                : f;
                a.exports = v
            }
            ,
            4160: (a, u, l) => {
                var c = l(8552)
                  , f = l(7071)
                  , d = l(3818)
                  , p = l(8525)
                  , v = l(577)
                  , g = l(4239)
                  , P = l(346)
                  , y = "[object Map]"
                  , h = "[object Promise]"
                  , m = "[object Set]"
                  , w = "[object WeakMap]"
                  , S = "[object DataView]"
                  , T = P(c)
                  , E = P(f)
                  , x = P(d)
                  , M = P(p)
                  , A = P(v)
                  , D = g;
                (c && D(new c(new ArrayBuffer(1))) != S || f && D(new f) != y || d && D(d.resolve()) != h || p && D(new p) != m || v && D(new v) != w) && (D = function(z) {
                    var W = g(z)
                      , F = W == "[object Object]" ? z.constructor : void 0
                      , B = F ? P(F) : "";
                    if (B)
                        switch (B) {
                        case T:
                            return S;
                        case E:
                            return y;
                        case x:
                            return h;
                        case M:
                            return m;
                        case A:
                            return w
                        }
                    return W
                }
                ),
                a.exports = D
            }
            ,
            7801: a => {
                a.exports = function(u, l) {
                    return u == null ? void 0 : u[l]
                }
            }
            ,
            1789: (a, u, l) => {
                var c = l(4536);
                a.exports = function() {
                    this.__data__ = c ? c(null) : {},
                    this.size = 0
                }
            }
            ,
            401: a => {
                a.exports = function(u) {
                    var l = this.has(u) && delete this.__data__[u];
                    return this.size -= l ? 1 : 0,
                    l
                }
            }
            ,
            7667: (a, u, l) => {
                var c = l(4536)
                  , f = Object.prototype.hasOwnProperty;
                a.exports = function(d) {
                    var p = this.__data__;
                    if (c) {
                        var v = p[d];
                        return v === "__lodash_hash_undefined__" ? void 0 : v
                    }
                    return f.call(p, d) ? p[d] : void 0
                }
            }
            ,
            1327: (a, u, l) => {
                var c = l(4536)
                  , f = Object.prototype.hasOwnProperty;
                a.exports = function(d) {
                    var p = this.__data__;
                    return c ? p[d] !== void 0 : f.call(p, d)
                }
            }
            ,
            1866: (a, u, l) => {
                var c = l(4536);
                a.exports = function(f, d) {
                    var p = this.__data__;
                    return this.size += this.has(f) ? 0 : 1,
                    p[f] = c && d === void 0 ? "__lodash_hash_undefined__" : d,
                    this
                }
            }
            ,
            5776: a => {
                var u = /^(?:0|[1-9]\d*)$/;
                a.exports = function(l, c) {
                    var f = typeof l;
                    return !!(c = c ?? 9007199254740991) && (f == "number" || f != "symbol" && u.test(l)) && l > -1 && l % 1 == 0 && l < c
                }
            }
            ,
            7019: a => {
                a.exports = function(u) {
                    var l = typeof u;
                    return l == "string" || l == "number" || l == "symbol" || l == "boolean" ? u !== "__proto__" : u === null
                }
            }
            ,
            5346: (a, u, l) => {
                var c, f = l(4429), d = (c = /[^.]+$/.exec(f && f.keys && f.keys.IE_PROTO || "")) ? "Symbol(src)_1." + c : "";
                a.exports = function(p) {
                    return !!d && d in p
                }
            }
            ,
            5726: a => {
                var u = Object.prototype;
                a.exports = function(l) {
                    var c = l && l.constructor;
                    return l === (typeof c == "function" && c.prototype || u)
                }
            }
            ,
            7040: a => {
                a.exports = function() {
                    this.__data__ = [],
                    this.size = 0
                }
            }
            ,
            4125: (a, u, l) => {
                var c = l(8470)
                  , f = Array.prototype.splice;
                a.exports = function(d) {
                    var p = this.__data__
                      , v = c(p, d);
                    return !(v < 0 || (v == p.length - 1 ? p.pop() : f.call(p, v, 1),
                    --this.size,
                    0))
                }
            }
            ,
            2117: (a, u, l) => {
                var c = l(8470);
                a.exports = function(f) {
                    var d = this.__data__
                      , p = c(d, f);
                    return p < 0 ? void 0 : d[p][1]
                }
            }
            ,
            7518: (a, u, l) => {
                var c = l(8470);
                a.exports = function(f) {
                    return c(this.__data__, f) > -1
                }
            }
            ,
            4705: (a, u, l) => {
                var c = l(8470);
                a.exports = function(f, d) {
                    var p = this.__data__
                      , v = c(p, f);
                    return v < 0 ? (++this.size,
                    p.push([f, d])) : p[v][1] = d,
                    this
                }
            }
            ,
            4785: (a, u, l) => {
                var c = l(1989)
                  , f = l(8407)
                  , d = l(7071);
                a.exports = function() {
                    this.size = 0,
                    this.__data__ = {
                        hash: new c,
                        map: new (d || f),
                        string: new c
                    }
                }
            }
            ,
            1285: (a, u, l) => {
                var c = l(5050);
                a.exports = function(f) {
                    var d = c(this, f).delete(f);
                    return this.size -= d ? 1 : 0,
                    d
                }
            }
            ,
            6e3: (a, u, l) => {
                var c = l(5050);
                a.exports = function(f) {
                    return c(this, f).get(f)
                }
            }
            ,
            9916: (a, u, l) => {
                var c = l(5050);
                a.exports = function(f) {
                    return c(this, f).has(f)
                }
            }
            ,
            5265: (a, u, l) => {
                var c = l(5050);
                a.exports = function(f, d) {
                    var p = c(this, f)
                      , v = p.size;
                    return p.set(f, d),
                    this.size += p.size == v ? 0 : 1,
                    this
                }
            }
            ,
            8776: a => {
                a.exports = function(u) {
                    var l = -1
                      , c = Array(u.size);
                    return u.forEach(function(f, d) {
                        c[++l] = [d, f]
                    }),
                    c
                }
            }
            ,
            4536: (a, u, l) => {
                var c = l(852)(Object, "create");
                a.exports = c
            }
            ,
            6916: (a, u, l) => {
                var c = l(5569)(Object.keys, Object);
                a.exports = c
            }
            ,
            1167: (a, u, l) => {
                a = l.nmd(a);
                var c = l(1957)
                  , f = u && !u.nodeType && u
                  , d = f && a && !a.nodeType && a
                  , p = d && d.exports === f && c.process
                  , v = function() {
                    try {
                        return d && d.require && d.require("util").types || p && p.binding && p.binding("util")
                    } catch {}
                }();
                a.exports = v
            }
            ,
            2333: a => {
                var u = Object.prototype.toString;
                a.exports = function(l) {
                    return u.call(l)
                }
            }
            ,
            5569: a => {
                a.exports = function(u, l) {
                    return function(c) {
                        return u(l(c))
                    }
                }
            }
            ,
            5639: (a, u, l) => {
                var c = l(1957)
                  , f = typeof self == "object" && self && self.Object === Object && self
                  , d = c || f || Function("return this")();
                a.exports = d
            }
            ,
            619: a => {
                a.exports = function(u) {
                    return this.__data__.set(u, "__lodash_hash_undefined__"),
                    this
                }
            }
            ,
            2385: a => {
                a.exports = function(u) {
                    return this.__data__.has(u)
                }
            }
            ,
            1814: a => {
                a.exports = function(u) {
                    var l = -1
                      , c = Array(u.size);
                    return u.forEach(function(f) {
                        c[++l] = f
                    }),
                    c
                }
            }
            ,
            7465: (a, u, l) => {
                var c = l(8407);
                a.exports = function() {
                    this.__data__ = new c,
                    this.size = 0
                }
            }
            ,
            3779: a => {
                a.exports = function(u) {
                    var l = this.__data__
                      , c = l.delete(u);
                    return this.size = l.size,
                    c
                }
            }
            ,
            7599: a => {
                a.exports = function(u) {
                    return this.__data__.get(u)
                }
            }
            ,
            4758: a => {
                a.exports = function(u) {
                    return this.__data__.has(u)
                }
            }
            ,
            4309: (a, u, l) => {
                var c = l(8407)
                  , f = l(7071)
                  , d = l(3369);
                a.exports = function(p, v) {
                    var g = this.__data__;
                    if (g instanceof c) {
                        var P = g.__data__;
                        if (!f || P.length < 199)
                            return P.push([p, v]),
                            this.size = ++g.size,
                            this;
                        g = this.__data__ = new d(P)
                    }
                    return g.set(p, v),
                    this.size = g.size,
                    this
                }
            }
            ,
            346: a => {
                var u = Function.prototype.toString;
                a.exports = function(l) {
                    if (l != null) {
                        try {
                            return u.call(l)
                        } catch {}
                        try {
                            return l + ""
                        } catch {}
                    }
                    return ""
                }
            }
            ,
            7813: a => {
                a.exports = function(u, l) {
                    return u === l || u != u && l != l
                }
            }
            ,
            5694: (a, u, l) => {
                var c = l(9454)
                  , f = l(7005)
                  , d = Object.prototype
                  , p = d.hasOwnProperty
                  , v = d.propertyIsEnumerable
                  , g = c(function() {
                    return arguments
                }()) ? c : function(P) {
                    return f(P) && p.call(P, "callee") && !v.call(P, "callee")
                }
                ;
                a.exports = g
            }
            ,
            1469: a => {
                var u = Array.isArray;
                a.exports = u
            }
            ,
            8612: (a, u, l) => {
                var c = l(3560)
                  , f = l(1780);
                a.exports = function(d) {
                    return d != null && f(d.length) && !c(d)
                }
            }
            ,
            4144: (a, u, l) => {
                a = l.nmd(a);
                var c = l(5639)
                  , f = l(5062)
                  , d = u && !u.nodeType && u
                  , p = d && a && !a.nodeType && a
                  , v = p && p.exports === d ? c.Buffer : void 0
                  , g = (v ? v.isBuffer : void 0) || f;
                a.exports = g
            }
            ,
            8446: (a, u, l) => {
                var c = l(939);
                a.exports = function(f, d) {
                    return c(f, d)
                }
            }
            ,
            3560: (a, u, l) => {
                var c = l(4239)
                  , f = l(3218);
                a.exports = function(d) {
                    if (!f(d))
                        return !1;
                    var p = c(d);
                    return p == "[object Function]" || p == "[object GeneratorFunction]" || p == "[object AsyncFunction]" || p == "[object Proxy]"
                }
            }
            ,
            1780: a => {
                a.exports = function(u) {
                    return typeof u == "number" && u > -1 && u % 1 == 0 && u <= 9007199254740991
                }
            }
            ,
            3218: a => {
                a.exports = function(u) {
                    var l = typeof u;
                    return u != null && (l == "object" || l == "function")
                }
            }
            ,
            7005: a => {
                a.exports = function(u) {
                    return u != null && typeof u == "object"
                }
            }
            ,
            6719: (a, u, l) => {
                var c = l(8749)
                  , f = l(1717)
                  , d = l(1167)
                  , p = d && d.isTypedArray
                  , v = p ? f(p) : c;
                a.exports = v
            }
            ,
            3674: (a, u, l) => {
                var c = l(4636)
                  , f = l(280)
                  , d = l(8612);
                a.exports = function(p) {
                    return d(p) ? c(p) : f(p)
                }
            }
            ,
            479: a => {
                a.exports = function() {
                    return []
                }
            }
            ,
            5062: a => {
                a.exports = function() {
                    return !1
                }
            }
            ,
            75: function(a) {
                (function() {
                    var u, l, c, f, d, p;
                    typeof performance < "u" && performance !== null && performance.now ? a.exports = function() {
                        return performance.now()
                    }
                    : typeof process < "u" && process !== null && process.hrtime ? (a.exports = function() {
                        return (u() - d) / 1e6
                    }
                    ,
                    l = process.hrtime,
                    f = (u = function() {
                        var v;
                        return 1e9 * (v = l())[0] + v[1]
                    }
                    )(),
                    p = 1e9 * process.uptime(),
                    d = f - p) : Date.now ? (a.exports = function() {
                        return Date.now() - c
                    }
                    ,
                    c = Date.now()) : (a.exports = function() {
                        return new Date().getTime() - c
                    }
                    ,
                    c = new Date().getTime())
                }
                ).call(this)
            },
            4087: (a, u, l) => {
                for (var c = l(75), f = typeof window > "u" ? l.g : window, d = ["moz", "webkit"], p = "AnimationFrame", v = f["request" + p], g = f["cancel" + p] || f["cancelRequest" + p], P = 0; !v && P < d.length; P++)
                    v = f[d[P] + "Request" + p],
                    g = f[d[P] + "Cancel" + p] || f[d[P] + "CancelRequest" + p];
                if (!v || !g) {
                    var y = 0
                      , h = 0
                      , m = [];
                    v = function(w) {
                        if (m.length === 0) {
                            var S = c()
                              , T = Math.max(0, 16.666666666666668 - (S - y));
                            y = T + S,
                            setTimeout(function() {
                                var E = m.slice(0);
                                m.length = 0;
                                for (var x = 0; x < E.length; x++)
                                    if (!E[x].cancelled)
                                        try {
                                            E[x].callback(y)
                                        } catch (M) {
                                            setTimeout(function() {
                                                throw M
                                            }, 0)
                                        }
                            }, Math.round(T))
                        }
                        return m.push({
                            handle: ++h,
                            callback: w,
                            cancelled: !1
                        }),
                        h
                    }
                    ,
                    g = function(w) {
                        for (var S = 0; S < m.length; S++)
                            m[S].handle === w && (m[S].cancelled = !0)
                    }
                }
                a.exports = function(w) {
                    return v.call(f, w)
                }
                ,
                a.exports.cancel = function() {
                    g.apply(f, arguments)
                }
                ,
                a.exports.polyfill = function(w) {
                    w || (w = f),
                    w.requestAnimationFrame = v,
                    w.cancelAnimationFrame = g
                }
            }
            ,
            8156: a => {
                a.exports = n
            }
        }
          , i = {};
        function o(a) {
            var u = i[a];
            if (u !== void 0)
                return u.exports;
            var l = i[a] = {
                id: a,
                loaded: !1,
                exports: {}
            };
            return r[a].call(l.exports, l, l.exports, o),
            l.loaded = !0,
            l.exports
        }
        o.n = a => {
            var u = a && a.__esModule ? () => a.default : () => a;
            return o.d(u, {
                a: u
            }),
            u
        }
        ,
        o.d = (a, u) => {
            for (var l in u)
                o.o(u, l) && !o.o(a, l) && Object.defineProperty(a, l, {
                    enumerable: !0,
                    get: u[l]
                })
        }
        ,
        o.g = function() {
            if (typeof globalThis == "object")
                return globalThis;
            try {
                return this || new Function("return this")()
            } catch {
                if (typeof window == "object")
                    return window
            }
        }(),
        o.o = (a, u) => Object.prototype.hasOwnProperty.call(a, u),
        o.nmd = a => (a.paths = [],
        a.children || (a.children = []),
        a);
        var s = {};
        return ( () => {
            o.d(s, {
                default: () => m
            });
            var a = o(8156)
              , u = o.n(a)
              , l = o(7403)
              , c = o(8446)
              , f = o.n(c);
            function d(w) {
                return d = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(S) {
                    return typeof S
                }
                : function(S) {
                    return S && typeof Symbol == "function" && S.constructor === Symbol && S !== Symbol.prototype ? "symbol" : typeof S
                }
                ,
                d(w)
            }
            function p(w, S) {
                for (var T = 0; T < S.length; T++) {
                    var E = S[T];
                    E.enumerable = E.enumerable || !1,
                    E.configurable = !0,
                    "value"in E && (E.writable = !0),
                    Object.defineProperty(w, y(E.key), E)
                }
            }
            function v(w, S) {
                return v = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(T, E) {
                    return T.__proto__ = E,
                    T
                }
                ,
                v(w, S)
            }
            function g(w) {
                if (w === void 0)
                    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return w
            }
            function P(w) {
                return P = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(S) {
                    return S.__proto__ || Object.getPrototypeOf(S)
                }
                ,
                P(w)
            }
            function y(w) {
                var S = function(T, E) {
                    if (d(T) !== "object" || T === null)
                        return T;
                    var x = T[Symbol.toPrimitive];
                    if (x !== void 0) {
                        var M = x.call(T, "string");
                        if (d(M) !== "object")
                            return M;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return String(T)
                }(w);
                return d(S) === "symbol" ? S : String(S)
            }
            var h = function(w) {
                (function(D, z) {
                    if (typeof z != "function" && z !== null)
                        throw new TypeError("Super expression must either be null or a function");
                    D.prototype = Object.create(z && z.prototype, {
                        constructor: {
                            value: D,
                            writable: !0,
                            configurable: !0
                        }
                    }),
                    Object.defineProperty(D, "prototype", {
                        writable: !1
                    }),
                    z && v(D, z)
                }
                )(A, w);
                var S, T, E, x, M = (E = A,
                x = function() {
                    if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham)
                        return !1;
                    if (typeof Proxy == "function")
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {})),
                        !0
                    } catch {
                        return !1
                    }
                }(),
                function() {
                    var D, z = P(E);
                    if (x) {
                        var W = P(this).constructor;
                        D = Reflect.construct(z, arguments, W)
                    } else
                        D = z.apply(this, arguments);
                    return function(F, B) {
                        if (B && (d(B) === "object" || typeof B == "function"))
                            return B;
                        if (B !== void 0)
                            throw new TypeError("Derived constructors may only return object or undefined");
                        return g(F)
                    }(this, D)
                }
                );
                function A() {
                    var D, z, W, F;
                    (function(j, R) {
                        if (!(j instanceof R))
                            throw new TypeError("Cannot call a class as a function")
                    }
                    )(this, A);
                    for (var B = arguments.length, $ = new Array(B), oe = 0; oe < B; oe++)
                        $[oe] = arguments[oe];
                    return z = g(D = M.call.apply(M, [this].concat($))),
                    F = {
                        instance: null
                    },
                    (W = y(W = "state"))in z ? Object.defineProperty(z, W, {
                        value: F,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : z[W] = F,
                    D
                }
                return S = A,
                (T = [{
                    key: "componentDidMount",
                    value: function() {
                        var D = this
                          , z = new l.default(this.typewriter,this.props.options);
                        this.setState({
                            instance: z
                        }, function() {
                            var W = D.props.onInit;
                            W && W(z)
                        })
                    }
                }, {
                    key: "componentDidUpdate",
                    value: function(D) {
                        f()(this.props.options, D.options) || this.setState({
                            instance: new l.default(this.typewriter,this.props.options)
                        })
                    }
                }, {
                    key: "componentWillUnmount",
                    value: function() {
                        this.state.instance && this.state.instance.stop()
                    }
                }, {
                    key: "render",
                    value: function() {
                        var D = this
                          , z = this.props.component;
                        return u().createElement(z, {
                            ref: function(W) {
                                return D.typewriter = W
                            },
                            className: "Typewriter",
                            "data-testid": "typewriter-wrapper"
                        })
                    }
                }]) && p(S.prototype, T),
                Object.defineProperty(S, "prototype", {
                    writable: !1
                }),
                A
            }(a.Component);
            h.defaultProps = {
                component: "div"
            };
            const m = h
        }
        )(),
        s.default
    }
    )())
}
)(wv);
var Ox = wv.exports;
const Rx = Ld(Ox);
var Sv = {
    color: void 0,
    size: void 0,
    className: void 0,
    style: void 0,
    attr: void 0
}
  , Pd = wt.createContext && wt.createContext(Sv)
  , ln = globalThis && globalThis.__assign || function() {
    return ln = Object.assign || function(e) {
        for (var t, n = 1, r = arguments.length; n < r; n++) {
            t = arguments[n];
            for (var i in t)
                Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i])
        }
        return e
    }
    ,
    ln.apply(this, arguments)
}
  , Mx = globalThis && globalThis.__rest || function(e, t) {
    var n = {};
    for (var r in e)
        Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
    if (e != null && typeof Object.getOwnPropertySymbols == "function")
        for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
            t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
    return n
}
;
function xv(e) {
    return e && e.map(function(t, n) {
        return wt.createElement(t.tag, ln({
            key: n
        }, t.attr), xv(t.child))
    })
}
function yn(e) {
    return function(t) {
        return wt.createElement(Lx, ln({
            attr: ln({}, e.attr)
        }, t), xv(e.child))
    }
}
function Lx(e) {
    var t = function(n) {
        var r = e.attr, i = e.size, o = e.title, s = Mx(e, ["attr", "size", "title"]), a = i || n.size || "1em", u;
        return n.className && (u = n.className),
        e.className && (u = (u ? u + " " : "") + e.className),
        wt.createElement("svg", ln({
            stroke: "currentColor",
            fill: "currentColor",
            strokeWidth: "0"
        }, n.attr, r, s, {
            className: u,
            style: ln(ln({
                color: e.color || n.color
            }, n.style), e.style),
            height: a,
            width: a,
            xmlns: "http://www.w3.org/2000/svg"
        }), o && wt.createElement("title", null, o), e.children)
    };
    return Pd !== void 0 ? wt.createElement(Pd.Consumer, null, function(n) {
        return t(n)
    }) : t(Sv)
}
function Dx(e) {
    return yn({
        tag: "svg",
        attr: {
            fill: "currentColor",
            viewBox: "0 0 16 16"
        },
        child: [{
            tag: "path",
            attr: {
                fillRule: "evenodd",
                d: "M14 2.5a.5.5 0 0 0-.5-.5h-6a.5.5 0 0 0 0 1h4.793L2.146 13.146a.5.5 0 0 0 .708.708L13 3.707V8.5a.5.5 0 0 0 1 0v-6z"
            }
        }]
    })(e)
}
function jx(e) {
    return yn({
        tag: "svg",
        attr: {
            fill: "currentColor",
            viewBox: "0 0 16 16"
        },
        child: [{
            tag: "path",
            attr: {
                fillRule: "evenodd",
                d: "M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
            }
        }]
    })(e)
}
const Vx = "/assets/shafqat.png"
  , Ix = ({ratio: e}) => {
    const t = b.useRef(null)
      , n = b.useRef(null)
      , r = () => {
        xd(0, 100, {
            duration: 1,
            onUpdate: s => t.current.textContent = s.toFixed()
        })
    }
      , i = () => {
        xd(0, 500, {
            duration: 1,
            onUpdate: s => n.current.textContent = s.toFixed()
        })
    }
      , o = {
        h1: {
            initial: {
                x: "-100%",
                opacity: 0
            },
            whileInView: {
                x: 0,
                opacity: 1
            }
        },
        button: {
            initial: {
                y: "-100%",
                opacity: 0
            },
            whileInView: {
                y: 0,
                opacity: 1
            }
        }
    };
    return k.jsxs("div", {
        id: "home",
        children: [k.jsx("section", {
            children: k.jsxs("div", {
                children: [k.jsxs(On.h1, {
                    ...o.h1,
                    children: ["Hi, I Am ", k.jsx("br", {}), " Muhammad Shafqat"]
                }), k.jsx(Rx, {
                    options: {
                        strings: ["An Android App developer", "A Software Engineer"],
                        autoStart: !0,
                        loop: !0,
                        cursor: "",
                        wrapperClassName: "typewriterpara"
                    }
                }), k.jsxs("div", {
                    children: [k.jsx("a", {
                        href: "mailto:shafqatkb109@gmail.com",
                        children: "Hire Me"
                    }), k.jsxs("a", {
                        href: "#work",
                        children: ["Projects ", k.jsx(Dx, {})]
                    })]
                }), k.jsx("article", {
                    children: k.jsx("p", {
                        children: k.jsx(On.span, {
                            whileInView: r,
                            ref: t
                        })
                    })
                }), k.jsxs("aside", {
                    children: [k.jsx("article", {
                        children: k.jsx("p", {
                        children: k.jsx(On.span, {
                                ref: n,
                                whileInView: i,
                                children: "500"
                            })
                        })
                    }), k.jsx("article", {
                        "data-special": !0
                    })]
                })]
            })
        }), k.jsx("section", {
            children: k.jsx("img", {
                src: Vx,
                alt: "Shafqat"
            })
        }), k.jsx(jx, {})]
    })
}
;
var Pv = {}, Os = {}, ec = {}, xa = {}, Pa = {
    exports: {}
}, Ta, Td;
function Nx() {
    if (Td)
        return Ta;
    Td = 1;
    var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
    return Ta = e,
    Ta
}
var Ea, Ed;
function zx() {
    if (Ed)
        return Ea;
    Ed = 1;
    var e = Nx();
    function t() {}
    function n() {}
    return n.resetWarningCache = t,
    Ea = function() {
        function r(s, a, u, l, c, f) {
            if (f !== e) {
                var d = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
                throw d.name = "Invariant Violation",
                d
            }
        }
        r.isRequired = r;
        function i() {
            return r
        }
        var o = {
            array: r,
            bigint: r,
            bool: r,
            func: r,
            number: r,
            object: r,
            string: r,
            symbol: r,
            any: r,
            arrayOf: i,
            element: r,
            elementType: r,
            instanceOf: i,
            node: r,
            objectOf: i,
            oneOf: i,
            oneOfType: i,
            shape: i,
            exact: i,
            checkPropTypes: n,
            resetWarningCache: t
        };
        return o.PropTypes = o,
        o
    }
    ,
    Ea
}
var Cd;
function Fx() {
    return Cd || (Cd = 1,
    Pa.exports = zx()()),
    Pa.exports
}
var kd;
function bx() {
    return kd || (kd = 1,
    function(e) {
        (function(t, n) {
            n(e, b, Fx())
        }
        )(zl, function(t, n, r) {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }),
            t.setHasSupportToCaptureOption = v;
            var i = s(n)
              , o = s(r);
            function s(h) {
                return h && h.__esModule ? h : {
                    default: h
                }
            }
            var a = Object.assign || function(h) {
                for (var m = 1; m < arguments.length; m++) {
                    var w = arguments[m];
                    for (var S in w)
                        Object.prototype.hasOwnProperty.call(w, S) && (h[S] = w[S])
                }
                return h
            }
            ;
            function u(h, m) {
                var w = {};
                for (var S in h)
                    m.indexOf(S) >= 0 || Object.prototype.hasOwnProperty.call(h, S) && (w[S] = h[S]);
                return w
            }
            function l(h, m) {
                if (!(h instanceof m))
                    throw new TypeError("Cannot call a class as a function")
            }
            var c = function() {
                function h(m, w) {
                    for (var S = 0; S < w.length; S++) {
                        var T = w[S];
                        T.enumerable = T.enumerable || !1,
                        T.configurable = !0,
                        "value"in T && (T.writable = !0),
                        Object.defineProperty(m, T.key, T)
                    }
                }
                return function(m, w, S) {
                    return w && h(m.prototype, w),
                    S && h(m, S),
                    m
                }
            }();
            function f(h, m) {
                if (!h)
                    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return m && (typeof m == "object" || typeof m == "function") ? m : h
            }
            function d(h, m) {
                if (typeof m != "function" && m !== null)
                    throw new TypeError("Super expression must either be null or a function, not " + typeof m);
                h.prototype = Object.create(m && m.prototype, {
                    constructor: {
                        value: h,
                        enumerable: !1,
                        writable: !0,
                        configurable: !0
                    }
                }),
                m && (Object.setPrototypeOf ? Object.setPrototypeOf(h, m) : h.__proto__ = m)
            }
            var p = !1;
            function v(h) {
                p = h
            }
            try {
                addEventListener("test", null, Object.defineProperty({}, "capture", {
                    get: function() {
                        v(!0)
                    }
                }))
            } catch {}
            function g() {
                var h = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
                    capture: !0
                };
                return p ? h : h.capture
            }
            function P(h) {
                if ("touches"in h) {
                    var m = h.touches[0]
                      , w = m.pageX
                      , S = m.pageY;
                    return {
                        x: w,
                        y: S
                    }
                }
                var T = h.screenX
                  , E = h.screenY;
                return {
                    x: T,
                    y: E
                }
            }
            var y = function(h) {
                d(m, h);
                function m() {
                    var w;
                    l(this, m);
                    for (var S = arguments.length, T = Array(S), E = 0; E < S; E++)
                        T[E] = arguments[E];
                    var x = f(this, (w = m.__proto__ || Object.getPrototypeOf(m)).call.apply(w, [this].concat(T)));
                    return x._handleSwipeStart = x._handleSwipeStart.bind(x),
                    x._handleSwipeMove = x._handleSwipeMove.bind(x),
                    x._handleSwipeEnd = x._handleSwipeEnd.bind(x),
                    x._onMouseDown = x._onMouseDown.bind(x),
                    x._onMouseMove = x._onMouseMove.bind(x),
                    x._onMouseUp = x._onMouseUp.bind(x),
                    x._setSwiperRef = x._setSwiperRef.bind(x),
                    x
                }
                return c(m, [{
                    key: "componentDidMount",
                    value: function() {
                        this.swiper && this.swiper.addEventListener("touchmove", this._handleSwipeMove, g({
                            capture: !0,
                            passive: !1
                        }))
                    }
                }, {
                    key: "componentWillUnmount",
                    value: function() {
                        this.swiper && this.swiper.removeEventListener("touchmove", this._handleSwipeMove, g({
                            capture: !0,
                            passive: !1
                        }))
                    }
                }, {
                    key: "_onMouseDown",
                    value: function(S) {
                        this.props.allowMouseEvents && (this.mouseDown = !0,
                        document.addEventListener("mouseup", this._onMouseUp),
                        document.addEventListener("mousemove", this._onMouseMove),
                        this._handleSwipeStart(S))
                    }
                }, {
                    key: "_onMouseMove",
                    value: function(S) {
                        this.mouseDown && this._handleSwipeMove(S)
                    }
                }, {
                    key: "_onMouseUp",
                    value: function(S) {
                        this.mouseDown = !1,
                        document.removeEventListener("mouseup", this._onMouseUp),
                        document.removeEventListener("mousemove", this._onMouseMove),
                        this._handleSwipeEnd(S)
                    }
                }, {
                    key: "_handleSwipeStart",
                    value: function(S) {
                        var T = P(S)
                          , E = T.x
                          , x = T.y;
                        this.moveStart = {
                            x: E,
                            y: x
                        },
                        this.props.onSwipeStart(S)
                    }
                }, {
                    key: "_handleSwipeMove",
                    value: function(S) {
                        if (this.moveStart) {
                            var T = P(S)
                              , E = T.x
                              , x = T.y
                              , M = E - this.moveStart.x
                              , A = x - this.moveStart.y;
                            this.moving = !0;
                            var D = this.props.onSwipeMove({
                                x: M,
                                y: A
                            }, S);
                            D && S.cancelable && S.preventDefault(),
                            this.movePosition = {
                                deltaX: M,
                                deltaY: A
                            }
                        }
                    }
                }, {
                    key: "_handleSwipeEnd",
                    value: function(S) {
                        this.props.onSwipeEnd(S);
                        var T = this.props.tolerance;
                        this.moving && this.movePosition && (this.movePosition.deltaX < -T ? this.props.onSwipeLeft(1, S) : this.movePosition.deltaX > T && this.props.onSwipeRight(1, S),
                        this.movePosition.deltaY < -T ? this.props.onSwipeUp(1, S) : this.movePosition.deltaY > T && this.props.onSwipeDown(1, S)),
                        this.moveStart = null,
                        this.moving = !1,
                        this.movePosition = null
                    }
                }, {
                    key: "_setSwiperRef",
                    value: function(S) {
                        this.swiper = S,
                        this.props.innerRef(S)
                    }
                }, {
                    key: "render",
                    value: function() {
                        var S = this.props;
                        S.tagName;
                        var T = S.className
                          , E = S.style
                          , x = S.children;
                        S.allowMouseEvents,
                        S.onSwipeUp,
                        S.onSwipeDown,
                        S.onSwipeLeft,
                        S.onSwipeRight,
                        S.onSwipeStart,
                        S.onSwipeMove,
                        S.onSwipeEnd,
                        S.innerRef,
                        S.tolerance;
                        var M = u(S, ["tagName", "className", "style", "children", "allowMouseEvents", "onSwipeUp", "onSwipeDown", "onSwipeLeft", "onSwipeRight", "onSwipeStart", "onSwipeMove", "onSwipeEnd", "innerRef", "tolerance"]);
                        return i.default.createElement(this.props.tagName, a({
                            ref: this._setSwiperRef,
                            onMouseDown: this._onMouseDown,
                            onTouchStart: this._handleSwipeStart,
                            onTouchEnd: this._handleSwipeEnd,
                            className: T,
                            style: E
                        }, M), x)
                    }
                }]),
                m
            }(n.Component);
            y.displayName = "ReactSwipe",
            y.propTypes = {
                tagName: o.default.string,
                className: o.default.string,
                style: o.default.object,
                children: o.default.node,
                allowMouseEvents: o.default.bool,
                onSwipeUp: o.default.func,
                onSwipeDown: o.default.func,
                onSwipeLeft: o.default.func,
                onSwipeRight: o.default.func,
                onSwipeStart: o.default.func,
                onSwipeMove: o.default.func,
                onSwipeEnd: o.default.func,
                innerRef: o.default.func,
                tolerance: o.default.number.isRequired
            },
            y.defaultProps = {
                tagName: "div",
                allowMouseEvents: !1,
                onSwipeUp: function() {},
                onSwipeDown: function() {},
                onSwipeLeft: function() {},
                onSwipeRight: function() {},
                onSwipeStart: function() {},
                onSwipeMove: function() {},
                onSwipeEnd: function() {},
                innerRef: function() {},
                tolerance: 0
            },
            t.default = y
        })
    }(xa)),
    xa
}
(function(e) {
    (function(t, n) {
        n(e, bx())
    }
    )(zl, function(t, n) {
        Object.defineProperty(t, "__esModule", {
            value: !0
        });
        var r = i(n);
        function i(o) {
            return o && o.__esModule ? o : {
                default: o
            }
        }
        t.default = r.default
    })
}
)(ec);
var Li = {}
  , Tv = {
    exports: {}
};
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/
(function(e) {
    (function() {
        var t = {}.hasOwnProperty;
        function n() {
            for (var r = [], i = 0; i < arguments.length; i++) {
                var o = arguments[i];
                if (o) {
                    var s = typeof o;
                    if (s === "string" || s === "number")
                        r.push(o);
                    else if (Array.isArray(o)) {
                        if (o.length) {
                            var a = n.apply(null, o);
                            a && r.push(a)
                        }
                    } else if (s === "object") {
                        if (o.toString !== Object.prototype.toString && !o.toString.toString().includes("[native code]")) {
                            r.push(o.toString());
                            continue
                        }
                        for (var u in o)
                            t.call(o, u) && o[u] && r.push(u)
                    }
                }
            }
            return r.join(" ")
        }
        e.exports ? (n.default = n,
        e.exports = n) : window.classNames = n
    }
    )()
}
)(Tv);
var Bx = Tv.exports;
Object.defineProperty(Li, "__esModule", {
    value: !0
});
Li.default = void 0;
var Wt = Ux(Bx);
function Ux(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
function Wx(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n,
    e
}
var $x = {
    ROOT: function(t) {
        return (0,
        Wt.default)(Wx({
            "carousel-root": !0
        }, t || "", !!t))
    },
    CAROUSEL: function(t) {
        return (0,
        Wt.default)({
            carousel: !0,
            "carousel-slider": t
        })
    },
    WRAPPER: function(t, n) {
        return (0,
        Wt.default)({
            "thumbs-wrapper": !t,
            "slider-wrapper": t,
            "axis-horizontal": n === "horizontal",
            "axis-vertical": n !== "horizontal"
        })
    },
    SLIDER: function(t, n) {
        return (0,
        Wt.default)({
            thumbs: !t,
            slider: t,
            animated: !n
        })
    },
    ITEM: function(t, n, r) {
        return (0,
        Wt.default)({
            thumb: !t,
            slide: t,
            selected: n,
            previous: r
        })
    },
    ARROW_PREV: function(t) {
        return (0,
        Wt.default)({
            "control-arrow control-prev": !0,
            "control-disabled": t
        })
    },
    ARROW_NEXT: function(t) {
        return (0,
        Wt.default)({
            "control-arrow control-next": !0,
            "control-disabled": t
        })
    },
    DOT: function(t) {
        return (0,
        Wt.default)({
            dot: !0,
            selected: t
        })
    }
};
Li.default = $x;
var Di = {}
  , Rs = {};
Object.defineProperty(Rs, "__esModule", {
    value: !0
});
Rs.outerWidth = void 0;
var Hx = function(t) {
    var n = t.offsetWidth
      , r = getComputedStyle(t);
    return n += parseInt(r.marginLeft) + parseInt(r.marginRight),
    n
};
Rs.outerWidth = Hx;
var Tr = {};
Object.defineProperty(Tr, "__esModule", {
    value: !0
});
Tr.default = void 0;
var Kx = function(t, n, r) {
    var i = t === 0 ? t : t + n
      , o = r === "horizontal" ? [i, 0, 0] : [0, i, 0]
      , s = "translate3d"
      , a = "(" + o.join(",") + ")";
    return s + a
};
Tr.default = Kx;
var ji = {};
Object.defineProperty(ji, "__esModule", {
    value: !0
});
ji.default = void 0;
var Qx = function() {
    return window
};
ji.default = Qx;
Object.defineProperty(Di, "__esModule", {
    value: !0
});
Di.default = void 0;
var ot = Xx(b)
  , wn = Ms(Li)
  , Gx = Rs
  , _d = Ms(Tr)
  , Yx = Ms(ec)
  , oo = Ms(ji);
function Ms(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
function Ev() {
    if (typeof WeakMap != "function")
        return null;
    var e = new WeakMap;
    return Ev = function() {
        return e
    }
    ,
    e
}
function Xx(e) {
    if (e && e.__esModule)
        return e;
    if (e === null || ti(e) !== "object" && typeof e != "function")
        return {
            default: e
        };
    var t = Ev();
    if (t && t.has(e))
        return t.get(e);
    var n = {}
      , r = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var i in e)
        if (Object.prototype.hasOwnProperty.call(e, i)) {
            var o = r ? Object.getOwnPropertyDescriptor(e, i) : null;
            o && (o.get || o.set) ? Object.defineProperty(n, i, o) : n[i] = e[i]
        }
    return n.default = e,
    t && t.set(e, n),
    n
}
function ti(e) {
    "@babel/helpers - typeof";
    return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? ti = function(n) {
        return typeof n
    }
    : ti = function(n) {
        return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n
    }
    ,
    ti(e)
}
function jl() {
    return jl = Object.assign || function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    jl.apply(this, arguments)
}
function qx(e, t) {
    if (!(e instanceof t))
        throw new TypeError("Cannot call a class as a function")
}
function Ad(e, t) {
    for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1,
        r.configurable = !0,
        "value"in r && (r.writable = !0),
        Object.defineProperty(e, r.key, r)
    }
}
function Zx(e, t, n) {
    return t && Ad(e.prototype, t),
    n && Ad(e, n),
    e
}
function Jx(e, t) {
    if (typeof t != "function" && t !== null)
        throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }),
    t && Vl(e, t)
}
function Vl(e, t) {
    return Vl = Object.setPrototypeOf || function(r, i) {
        return r.__proto__ = i,
        r
    }
    ,
    Vl(e, t)
}
function eP(e) {
    var t = nP();
    return function() {
        var r = ts(e), i;
        if (t) {
            var o = ts(this).constructor;
            i = Reflect.construct(r, arguments, o)
        } else
            i = r.apply(this, arguments);
        return tP(this, i)
    }
}
function tP(e, t) {
    return t && (ti(t) === "object" || typeof t == "function") ? t : Le(e)
}
function Le(e) {
    if (e === void 0)
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}
function nP() {
    if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham)
        return !1;
    if (typeof Proxy == "function")
        return !0;
    try {
        return Date.prototype.toString.call(Reflect.construct(Date, [], function() {})),
        !0
    } catch {
        return !1
    }
}
function ts(e) {
    return ts = Object.setPrototypeOf ? Object.getPrototypeOf : function(n) {
        return n.__proto__ || Object.getPrototypeOf(n)
    }
    ,
    ts(e)
}
function _e(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n,
    e
}
var rP = function(t) {
    return t.hasOwnProperty("key")
}
  , tc = function(e) {
    Jx(n, e);
    var t = eP(n);
    function n(r) {
        var i;
        return qx(this, n),
        i = t.call(this, r),
        _e(Le(i), "itemsWrapperRef", void 0),
        _e(Le(i), "itemsListRef", void 0),
        _e(Le(i), "thumbsRef", void 0),
        _e(Le(i), "setItemsWrapperRef", function(o) {
            i.itemsWrapperRef = o
        }),
        _e(Le(i), "setItemsListRef", function(o) {
            i.itemsListRef = o
        }),
        _e(Le(i), "setThumbsRef", function(o, s) {
            i.thumbsRef || (i.thumbsRef = []),
            i.thumbsRef[s] = o
        }),
        _e(Le(i), "updateSizes", function() {
            if (!(!i.props.children || !i.itemsWrapperRef || !i.thumbsRef)) {
                var o = ot.Children.count(i.props.children)
                  , s = i.itemsWrapperRef.clientWidth
                  , a = i.props.thumbWidth ? i.props.thumbWidth : (0,
                Gx.outerWidth)(i.thumbsRef[0])
                  , u = Math.floor(s / a)
                  , l = u < o
                  , c = l ? o - u : 0;
                i.setState(function(f, d) {
                    return {
                        itemSize: a,
                        visibleItems: u,
                        firstItem: l ? i.getFirstItem(d.selectedItem) : 0,
                        lastPosition: c,
                        showArrows: l
                    }
                })
            }
        }),
        _e(Le(i), "handleClickItem", function(o, s, a) {
            if (!rP(a) || a.key === "Enter") {
                var u = i.props.onSelectItem;
                typeof u == "function" && u(o, s)
            }
        }),
        _e(Le(i), "onSwipeStart", function() {
            i.setState({
                swiping: !0
            })
        }),
        _e(Le(i), "onSwipeEnd", function() {
            i.setState({
                swiping: !1
            })
        }),
        _e(Le(i), "onSwipeMove", function(o) {
            var s = o.x;
            if (!i.state.itemSize || !i.itemsWrapperRef || !i.state.visibleItems)
                return !1;
            var a = 0
              , u = ot.Children.count(i.props.children)
              , l = -(i.state.firstItem * 100) / i.state.visibleItems
              , c = Math.max(u - i.state.visibleItems, 0)
              , f = -c * 100 / i.state.visibleItems;
            l === a && s > 0 && (s = 0),
            l === f && s < 0 && (s = 0);
            var d = i.itemsWrapperRef.clientWidth
              , p = l + 100 / (d / s);
            return i.itemsListRef && ["WebkitTransform", "MozTransform", "MsTransform", "OTransform", "transform", "msTransform"].forEach(function(v) {
                i.itemsListRef.style[v] = (0,
                _d.default)(p, "%", i.props.axis)
            }),
            !0
        }),
        _e(Le(i), "slideRight", function(o) {
            i.moveTo(i.state.firstItem - (typeof o == "number" ? o : 1))
        }),
        _e(Le(i), "slideLeft", function(o) {
            i.moveTo(i.state.firstItem + (typeof o == "number" ? o : 1))
        }),
        _e(Le(i), "moveTo", function(o) {
            o = o < 0 ? 0 : o,
            o = o >= i.state.lastPosition ? i.state.lastPosition : o,
            i.setState({
                firstItem: o
            })
        }),
        i.state = {
            selectedItem: r.selectedItem,
            swiping: !1,
            showArrows: !1,
            firstItem: 0,
            visibleItems: 0,
            lastPosition: 0
        },
        i
    }
    return Zx(n, [{
        key: "componentDidMount",
        value: function() {
            this.setupThumbs()
        }
    }, {
        key: "componentDidUpdate",
        value: function(i) {
            this.props.selectedItem !== this.state.selectedItem && this.setState({
                selectedItem: this.props.selectedItem,
                firstItem: this.getFirstItem(this.props.selectedItem)
            }),
            this.props.children !== i.children && this.updateSizes()
        }
    }, {
        key: "componentWillUnmount",
        value: function() {
            this.destroyThumbs()
        }
    }, {
        key: "setupThumbs",
        value: function() {
            (0,
            oo.default)().addEventListener("resize", this.updateSizes),
            (0,
            oo.default)().addEventListener("DOMContentLoaded", this.updateSizes),
            this.updateSizes()
        }
    }, {
        key: "destroyThumbs",
        value: function() {
            (0,
            oo.default)().removeEventListener("resize", this.updateSizes),
            (0,
            oo.default)().removeEventListener("DOMContentLoaded", this.updateSizes)
        }
    }, {
        key: "getFirstItem",
        value: function(i) {
            var o = i;
            return i >= this.state.lastPosition && (o = this.state.lastPosition),
            i < this.state.firstItem + this.state.visibleItems && (o = this.state.firstItem),
            i < this.state.firstItem && (o = i),
            o
        }
    }, {
        key: "renderItems",
        value: function() {
            var i = this;
            return this.props.children.map(function(o, s) {
                var a = wn.default.ITEM(!1, s === i.state.selectedItem)
                  , u = {
                    key: s,
                    ref: function(c) {
                        return i.setThumbsRef(c, s)
                    },
                    className: a,
                    onClick: i.handleClickItem.bind(i, s, i.props.children[s]),
                    onKeyDown: i.handleClickItem.bind(i, s, i.props.children[s]),
                    "aria-label": "".concat(i.props.labels.item, " ").concat(s + 1),
                    style: {
                        width: i.props.thumbWidth
                    }
                };
                return ot.default.createElement("li", jl({}, u, {
                    role: "button",
                    tabIndex: 0
                }), o)
            })
        }
    }, {
        key: "render",
        value: function() {
            var i = this;
            if (!this.props.children)
                return null;
            var o = ot.Children.count(this.props.children) > 1
              , s = this.state.showArrows && this.state.firstItem > 0
              , a = this.state.showArrows && this.state.firstItem < this.state.lastPosition
              , u = {}
              , l = -this.state.firstItem * (this.state.itemSize || 0)
              , c = (0,
            _d.default)(l, "px", this.props.axis)
              , f = this.props.transitionTime + "ms";
            return u = {
                WebkitTransform: c,
                MozTransform: c,
                MsTransform: c,
                OTransform: c,
                transform: c,
                msTransform: c,
                WebkitTransitionDuration: f,
                MozTransitionDuration: f,
                MsTransitionDuration: f,
                OTransitionDuration: f,
                transitionDuration: f,
                msTransitionDuration: f
            },
            ot.default.createElement("div", {
                className: wn.default.CAROUSEL(!1)
            }, ot.default.createElement("div", {
                className: wn.default.WRAPPER(!1),
                ref: this.setItemsWrapperRef
            }, ot.default.createElement("button", {
                type: "button",
                className: wn.default.ARROW_PREV(!s),
                onClick: function() {
                    return i.slideRight()
                },
                "aria-label": this.props.labels.leftArrow
            }), o ? ot.default.createElement(Yx.default, {
                tagName: "ul",
                className: wn.default.SLIDER(!1, this.state.swiping),
                onSwipeLeft: this.slideLeft,
                onSwipeRight: this.slideRight,
                onSwipeMove: this.onSwipeMove,
                onSwipeStart: this.onSwipeStart,
                onSwipeEnd: this.onSwipeEnd,
                style: u,
                innerRef: this.setItemsListRef,
                allowMouseEvents: this.props.emulateTouch
            }, this.renderItems()) : ot.default.createElement("ul", {
                className: wn.default.SLIDER(!1, this.state.swiping),
                ref: function(p) {
                    return i.setItemsListRef(p)
                },
                style: u
            }, this.renderItems()), ot.default.createElement("button", {
                type: "button",
                className: wn.default.ARROW_NEXT(!a),
                onClick: function() {
                    return i.slideLeft()
                },
                "aria-label": this.props.labels.rightArrow
            })))
        }
    }]),
    n
}(ot.Component);
Di.default = tc;
_e(tc, "displayName", "Thumbs");
_e(tc, "defaultProps", {
    axis: "horizontal",
    labels: {
        leftArrow: "previous slide / item",
        rightArrow: "next slide / item",
        item: "slide item"
    },
    selectedItem: 0,
    thumbWidth: 80,
    transitionTime: 350
});
var Ls = {};
Object.defineProperty(Ls, "__esModule", {
    value: !0
});
Ls.default = void 0;
var iP = function() {
    return document
};
Ls.default = iP;
var $e = {};
Object.defineProperty($e, "__esModule", {
    value: !0
});
$e.setPosition = $e.getPosition = $e.isKeyboardEvent = $e.defaultStatusFormatter = $e.noop = void 0;
var oP = b
  , sP = aP(Tr);
function aP(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
var lP = function() {};
$e.noop = lP;
var uP = function(t, n) {
    return "".concat(t, " of ").concat(n)
};
$e.defaultStatusFormatter = uP;
var cP = function(t) {
    return t ? t.hasOwnProperty("key") : !1
};
$e.isKeyboardEvent = cP;
var fP = function(t, n) {
    if (n.infiniteLoop && ++t,
    t === 0)
        return 0;
    var r = oP.Children.count(n.children);
    if (n.centerMode && n.axis === "horizontal") {
        var i = -t * n.centerSlidePercentage
          , o = r - 1;
        return t && (t !== o || n.infiniteLoop) ? i += (100 - n.centerSlidePercentage) / 2 : t === o && (i += 100 - n.centerSlidePercentage),
        i
    }
    return -t * 100
};
$e.getPosition = fP;
var dP = function(t, n) {
    var r = {};
    return ["WebkitTransform", "MozTransform", "MsTransform", "OTransform", "transform", "msTransform"].forEach(function(i) {
        r[i] = (0,
        sP.default)(t, "%", n)
    }),
    r
};
$e.setPosition = dP;
var yt = {};
Object.defineProperty(yt, "__esModule", {
    value: !0
});
yt.fadeAnimationHandler = yt.slideStopSwipingHandler = yt.slideSwipeAnimationHandler = yt.slideAnimationHandler = void 0;
var Cv = b
  , pP = hP(Tr)
  , gt = $e;
function hP(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
function Od(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(e);
        t && (r = r.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })),
        n.push.apply(n, r)
    }
    return n
}
function En(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Od(Object(n), !0).forEach(function(r) {
            mP(e, r, n[r])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Od(Object(n)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r))
        })
    }
    return e
}
function mP(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n,
    e
}
var vP = function(t, n) {
    var r = {}
      , i = n.selectedItem
      , o = i
      , s = Cv.Children.count(t.children) - 1
      , a = t.infiniteLoop && (i < 0 || i > s);
    if (a)
        return o < 0 ? t.centerMode && t.centerSlidePercentage && t.axis === "horizontal" ? r.itemListStyle = (0,
        gt.setPosition)(-(s + 2) * t.centerSlidePercentage - (100 - t.centerSlidePercentage) / 2, t.axis) : r.itemListStyle = (0,
        gt.setPosition)(-(s + 2) * 100, t.axis) : o > s && (r.itemListStyle = (0,
        gt.setPosition)(0, t.axis)),
        r;
    var u = (0,
    gt.getPosition)(i, t)
      , l = (0,
    pP.default)(u, "%", t.axis)
      , c = t.transitionTime + "ms";
    return r.itemListStyle = {
        WebkitTransform: l,
        msTransform: l,
        OTransform: l,
        transform: l
    },
    n.swiping || (r.itemListStyle = En(En({}, r.itemListStyle), {}, {
        WebkitTransitionDuration: c,
        MozTransitionDuration: c,
        OTransitionDuration: c,
        transitionDuration: c,
        msTransitionDuration: c
    })),
    r
};
yt.slideAnimationHandler = vP;
var yP = function(t, n, r, i) {
    var o = {}
      , s = n.axis === "horizontal"
      , a = Cv.Children.count(n.children)
      , u = 0
      , l = (0,
    gt.getPosition)(r.selectedItem, n)
      , c = n.infiniteLoop ? (0,
    gt.getPosition)(a - 1, n) - 100 : (0,
    gt.getPosition)(a - 1, n)
      , f = s ? t.x : t.y
      , d = f;
    l === u && f > 0 && (d = 0),
    l === c && f < 0 && (d = 0);
    var p = l + 100 / (r.itemSize / d)
      , v = Math.abs(f) > n.swipeScrollTolerance;
    return n.infiniteLoop && v && (r.selectedItem === 0 && p > -100 ? p -= a * 100 : r.selectedItem === a - 1 && p < -a * 100 && (p += a * 100)),
    (!n.preventMovementUntilSwipeScrollTolerance || v || r.swipeMovementStarted) && (r.swipeMovementStarted || i({
        swipeMovementStarted: !0
    }),
    o.itemListStyle = (0,
    gt.setPosition)(p, n.axis)),
    v && !r.cancelClick && i({
        cancelClick: !0
    }),
    o
};
yt.slideSwipeAnimationHandler = yP;
var gP = function(t, n) {
    var r = (0,
    gt.getPosition)(n.selectedItem, t)
      , i = (0,
    gt.setPosition)(r, t.axis);
    return {
        itemListStyle: i
    }
};
yt.slideStopSwipingHandler = gP;
var wP = function(t, n) {
    var r = t.transitionTime + "ms"
      , i = "ease-in-out"
      , o = {
        position: "absolute",
        display: "block",
        zIndex: -2,
        minHeight: "100%",
        opacity: 0,
        top: 0,
        right: 0,
        left: 0,
        bottom: 0,
        transitionTimingFunction: i,
        msTransitionTimingFunction: i,
        MozTransitionTimingFunction: i,
        WebkitTransitionTimingFunction: i,
        OTransitionTimingFunction: i
    };
    return n.swiping || (o = En(En({}, o), {}, {
        WebkitTransitionDuration: r,
        MozTransitionDuration: r,
        OTransitionDuration: r,
        transitionDuration: r,
        msTransitionDuration: r
    })),
    {
        slideStyle: o,
        selectedStyle: En(En({}, o), {}, {
            opacity: 1,
            position: "relative"
        }),
        prevStyle: En({}, o)
    }
};
yt.fadeAnimationHandler = wP;
Object.defineProperty(Os, "__esModule", {
    value: !0
});
Os.default = void 0;
var q = PP(b)
  , SP = Vi(ec)
  , Ot = Vi(Li)
  , xP = Vi(Di)
  , so = Vi(Ls)
  , ao = Vi(ji)
  , Br = $e
  , ns = yt;
function Vi(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
function kv() {
    if (typeof WeakMap != "function")
        return null;
    var e = new WeakMap;
    return kv = function() {
        return e
    }
    ,
    e
}
function PP(e) {
    if (e && e.__esModule)
        return e;
    if (e === null || ni(e) !== "object" && typeof e != "function")
        return {
            default: e
        };
    var t = kv();
    if (t && t.has(e))
        return t.get(e);
    var n = {}
      , r = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var i in e)
        if (Object.prototype.hasOwnProperty.call(e, i)) {
            var o = r ? Object.getOwnPropertyDescriptor(e, i) : null;
            o && (o.get || o.set) ? Object.defineProperty(n, i, o) : n[i] = e[i]
        }
    return n.default = e,
    t && t.set(e, n),
    n
}
function ni(e) {
    "@babel/helpers - typeof";
    return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? ni = function(n) {
        return typeof n
    }
    : ni = function(n) {
        return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n
    }
    ,
    ni(e)
}
function Il() {
    return Il = Object.assign || function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Il.apply(this, arguments)
}
function Rd(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(e);
        t && (r = r.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })),
        n.push.apply(n, r)
    }
    return n
}
function st(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Rd(Object(n), !0).forEach(function(r) {
            H(e, r, n[r])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Rd(Object(n)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r))
        })
    }
    return e
}
function TP(e, t) {
    if (!(e instanceof t))
        throw new TypeError("Cannot call a class as a function")
}
function Md(e, t) {
    for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1,
        r.configurable = !0,
        "value"in r && (r.writable = !0),
        Object.defineProperty(e, r.key, r)
    }
}
function EP(e, t, n) {
    return t && Md(e.prototype, t),
    n && Md(e, n),
    e
}
function CP(e, t) {
    if (typeof t != "function" && t !== null)
        throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }),
    t && Nl(e, t)
}
function Nl(e, t) {
    return Nl = Object.setPrototypeOf || function(r, i) {
        return r.__proto__ = i,
        r
    }
    ,
    Nl(e, t)
}
function kP(e) {
    var t = AP();
    return function() {
        var r = rs(e), i;
        if (t) {
            var o = rs(this).constructor;
            i = Reflect.construct(r, arguments, o)
        } else
            i = r.apply(this, arguments);
        return _P(this, i)
    }
}
function _P(e, t) {
    return t && (ni(t) === "object" || typeof t == "function") ? t : K(e)
}
function K(e) {
    if (e === void 0)
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}
function AP() {
    if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham)
        return !1;
    if (typeof Proxy == "function")
        return !0;
    try {
        return Date.prototype.toString.call(Reflect.construct(Date, [], function() {})),
        !0
    } catch {
        return !1
    }
}
function rs(e) {
    return rs = Object.setPrototypeOf ? Object.getPrototypeOf : function(n) {
        return n.__proto__ || Object.getPrototypeOf(n)
    }
    ,
    rs(e)
}
function H(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n,
    e
}
var nc = function(e) {
    CP(n, e);
    var t = kP(n);
    function n(r) {
        var i;
        TP(this, n),
        i = t.call(this, r),
        H(K(i), "thumbsRef", void 0),
        H(K(i), "carouselWrapperRef", void 0),
        H(K(i), "listRef", void 0),
        H(K(i), "itemsRef", void 0),
        H(K(i), "timer", void 0),
        H(K(i), "animationHandler", void 0),
        H(K(i), "setThumbsRef", function(s) {
            i.thumbsRef = s
        }),
        H(K(i), "setCarouselWrapperRef", function(s) {
            i.carouselWrapperRef = s
        }),
        H(K(i), "setListRef", function(s) {
            i.listRef = s
        }),
        H(K(i), "setItemsRef", function(s, a) {
            i.itemsRef || (i.itemsRef = []),
            i.itemsRef[a] = s
        }),
        H(K(i), "autoPlay", function() {
            q.Children.count(i.props.children) <= 1 || (i.clearAutoPlay(),
            i.props.autoPlay && (i.timer = setTimeout(function() {
                i.increment()
            }, i.props.interval)))
        }),
        H(K(i), "clearAutoPlay", function() {
            i.timer && clearTimeout(i.timer)
        }),
        H(K(i), "resetAutoPlay", function() {
            i.clearAutoPlay(),
            i.autoPlay()
        }),
        H(K(i), "stopOnHover", function() {
            i.setState({
                isMouseEntered: !0
            }, i.clearAutoPlay)
        }),
        H(K(i), "startOnLeave", function() {
            i.setState({
                isMouseEntered: !1
            }, i.autoPlay)
        }),
        H(K(i), "isFocusWithinTheCarousel", function() {
            return i.carouselWrapperRef ? !!((0,
            so.default)().activeElement === i.carouselWrapperRef || i.carouselWrapperRef.contains((0,
            so.default)().activeElement)) : !1
        }),
        H(K(i), "navigateWithKeyboard", function(s) {
            if (i.isFocusWithinTheCarousel()) {
                var a = i.props.axis
                  , u = a === "horizontal"
                  , l = {
                    ArrowUp: 38,
                    ArrowRight: 39,
                    ArrowDown: 40,
                    ArrowLeft: 37
                }
                  , c = u ? l.ArrowRight : l.ArrowDown
                  , f = u ? l.ArrowLeft : l.ArrowUp;
                c === s.keyCode ? i.increment() : f === s.keyCode && i.decrement()
            }
        }),
        H(K(i), "updateSizes", function() {
            if (!(!i.state.initialized || !i.itemsRef || i.itemsRef.length === 0)) {
                var s = i.props.axis === "horizontal"
                  , a = i.itemsRef[0];
                if (a) {
                    var u = s ? a.clientWidth : a.clientHeight;
                    i.setState({
                        itemSize: u
                    }),
                    i.thumbsRef && i.thumbsRef.updateSizes()
                }
            }
        }),
        H(K(i), "setMountState", function() {
            i.setState({
                hasMount: !0
            }),
            i.updateSizes()
        }),
        H(K(i), "handleClickItem", function(s, a) {
            if (q.Children.count(i.props.children) !== 0) {
                if (i.state.cancelClick) {
                    i.setState({
                        cancelClick: !1
                    });
                    return
                }
                i.props.onClickItem(s, a),
                s !== i.state.selectedItem && i.setState({
                    selectedItem: s
                })
            }
        }),
        H(K(i), "handleOnChange", function(s, a) {
            q.Children.count(i.props.children) <= 1 || i.props.onChange(s, a)
        }),
        H(K(i), "handleClickThumb", function(s, a) {
            i.props.onClickThumb(s, a),
            i.moveTo(s)
        }),
        H(K(i), "onSwipeStart", function(s) {
            i.setState({
                swiping: !0
            }),
            i.props.onSwipeStart(s)
        }),
        H(K(i), "onSwipeEnd", function(s) {
            i.setState({
                swiping: !1,
                cancelClick: !1,
                swipeMovementStarted: !1
            }),
            i.props.onSwipeEnd(s),
            i.clearAutoPlay(),
            i.state.autoPlay && i.autoPlay()
        }),
        H(K(i), "onSwipeMove", function(s, a) {
            i.props.onSwipeMove(a);
            var u = i.props.swipeAnimationHandler(s, i.props, i.state, i.setState.bind(K(i)));
            return i.setState(st({}, u)),
            !!Object.keys(u).length
        }),
        H(K(i), "decrement", function() {
            var s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 1;
            i.moveTo(i.state.selectedItem - (typeof s == "number" ? s : 1))
        }),
        H(K(i), "increment", function() {
            var s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 1;
            i.moveTo(i.state.selectedItem + (typeof s == "number" ? s : 1))
        }),
        H(K(i), "moveTo", function(s) {
            if (typeof s == "number") {
                var a = q.Children.count(i.props.children) - 1;
                s < 0 && (s = i.props.infiniteLoop ? a : 0),
                s > a && (s = i.props.infiniteLoop ? 0 : a),
                i.selectItem({
                    selectedItem: s
                }),
                i.state.autoPlay && i.state.isMouseEntered === !1 && i.resetAutoPlay()
            }
        }),
        H(K(i), "onClickNext", function() {
            i.increment(1)
        }),
        H(K(i), "onClickPrev", function() {
            i.decrement(1)
        }),
        H(K(i), "onSwipeForward", function() {
            i.increment(1),
            i.props.emulateTouch && i.setState({
                cancelClick: !0
            })
        }),
        H(K(i), "onSwipeBackwards", function() {
            i.decrement(1),
            i.props.emulateTouch && i.setState({
                cancelClick: !0
            })
        }),
        H(K(i), "changeItem", function(s) {
            return function(a) {
                (!(0,
                Br.isKeyboardEvent)(a) || a.key === "Enter") && i.moveTo(s)
            }
        }),
        H(K(i), "selectItem", function(s) {
            i.setState(st({
                previousItem: i.state.selectedItem
            }, s), function() {
                i.setState(i.animationHandler(i.props, i.state))
            }),
            i.handleOnChange(s.selectedItem, q.Children.toArray(i.props.children)[s.selectedItem])
        }),
        H(K(i), "getInitialImage", function() {
            var s = i.props.selectedItem
              , a = i.itemsRef && i.itemsRef[s]
              , u = a && a.getElementsByTagName("img") || [];
            return u[0]
        }),
        H(K(i), "getVariableItemHeight", function(s) {
            var a = i.itemsRef && i.itemsRef[s];
            if (i.state.hasMount && a && a.children.length) {
                var u = a.children[0].getElementsByTagName("img") || [];
                if (u.length > 0) {
                    var l = u[0];
                    if (!l.complete) {
                        var c = function p() {
                            i.forceUpdate(),
                            l.removeEventListener("load", p)
                        };
                        l.addEventListener("load", c)
                    }
                }
                var f = u[0] || a.children[0]
                  , d = f.clientHeight;
                return d > 0 ? d : null
            }
            return null
        });
        var o = {
            initialized: !1,
            previousItem: r.selectedItem,
            selectedItem: r.selectedItem,
            hasMount: !1,
            isMouseEntered: !1,
            autoPlay: r.autoPlay,
            swiping: !1,
            swipeMovementStarted: !1,
            cancelClick: !1,
            itemSize: 1,
            itemListStyle: {},
            slideStyle: {},
            selectedStyle: {},
            prevStyle: {}
        };
        return i.animationHandler = typeof r.animationHandler == "function" && r.animationHandler || r.animationHandler === "fade" && ns.fadeAnimationHandler || ns.slideAnimationHandler,
        i.state = st(st({}, o), i.animationHandler(r, o)),
        i
    }
    return EP(n, [{
        key: "componentDidMount",
        value: function() {
            this.props.children && this.setupCarousel()
        }
    }, {
        key: "componentDidUpdate",
        value: function(i, o) {
            !i.children && this.props.children && !this.state.initialized && this.setupCarousel(),
            !i.autoFocus && this.props.autoFocus && this.forceFocus(),
            o.swiping && !this.state.swiping && this.setState(st({}, this.props.stopSwipingHandler(this.props, this.state))),
            (i.selectedItem !== this.props.selectedItem || i.centerMode !== this.props.centerMode) && (this.updateSizes(),
            this.moveTo(this.props.selectedItem)),
            i.autoPlay !== this.props.autoPlay && (this.props.autoPlay ? this.setupAutoPlay() : this.destroyAutoPlay(),
            this.setState({
                autoPlay: this.props.autoPlay
            }))
        }
    }, {
        key: "componentWillUnmount",
        value: function() {
            this.destroyCarousel()
        }
    }, {
        key: "setupCarousel",
        value: function() {
            var i = this;
            this.bindEvents(),
            this.state.autoPlay && q.Children.count(this.props.children) > 1 && this.setupAutoPlay(),
            this.props.autoFocus && this.forceFocus(),
            this.setState({
                initialized: !0
            }, function() {
                var o = i.getInitialImage();
                o && !o.complete ? o.addEventListener("load", i.setMountState) : i.setMountState()
            })
        }
    }, {
        key: "destroyCarousel",
        value: function() {
            this.state.initialized && (this.unbindEvents(),
            this.destroyAutoPlay())
        }
    }, {
        key: "setupAutoPlay",
        value: function() {
            this.autoPlay();
            var i = this.carouselWrapperRef;
            this.props.stopOnHover && i && (i.addEventListener("mouseenter", this.stopOnHover),
            i.addEventListener("mouseleave", this.startOnLeave))
        }
    }, {
        key: "destroyAutoPlay",
        value: function() {
            this.clearAutoPlay();
            var i = this.carouselWrapperRef;
            this.props.stopOnHover && i && (i.removeEventListener("mouseenter", this.stopOnHover),
            i.removeEventListener("mouseleave", this.startOnLeave))
        }
    }, {
        key: "bindEvents",
        value: function() {
            (0,
            ao.default)().addEventListener("resize", this.updateSizes),
            (0,
            ao.default)().addEventListener("DOMContentLoaded", this.updateSizes),
            this.props.useKeyboardArrows && (0,
            so.default)().addEventListener("keydown", this.navigateWithKeyboard)
        }
    }, {
        key: "unbindEvents",
        value: function() {
            (0,
            ao.default)().removeEventListener("resize", this.updateSizes),
            (0,
            ao.default)().removeEventListener("DOMContentLoaded", this.updateSizes);
            var i = this.getInitialImage();
            i && i.removeEventListener("load", this.setMountState),
            this.props.useKeyboardArrows && (0,
            so.default)().removeEventListener("keydown", this.navigateWithKeyboard)
        }
    }, {
        key: "forceFocus",
        value: function() {
            var i;
            (i = this.carouselWrapperRef) === null || i === void 0 || i.focus()
        }
    }, {
        key: "renderItems",
        value: function(i) {
            var o = this;
            return this.props.children ? q.Children.map(this.props.children, function(s, a) {
                var u = a === o.state.selectedItem
                  , l = a === o.state.previousItem
                  , c = u && o.state.selectedStyle || l && o.state.prevStyle || o.state.slideStyle || {};
                o.props.centerMode && o.props.axis === "horizontal" && (c = st(st({}, c), {}, {
                    minWidth: o.props.centerSlidePercentage + "%"
                })),
                o.state.swiping && o.state.swipeMovementStarted && (c = st(st({}, c), {}, {
                    pointerEvents: "none"
                }));
                var f = {
                    ref: function(p) {
                        return o.setItemsRef(p, a)
                    },
                    key: "itemKey" + a + (i ? "clone" : ""),
                    className: Ot.default.ITEM(!0, a === o.state.selectedItem, a === o.state.previousItem),
                    onClick: o.handleClickItem.bind(o, a, s),
                    style: c
                };
                return q.default.createElement("li", f, o.props.renderItem(s, {
                    isSelected: a === o.state.selectedItem,
                    isPrevious: a === o.state.previousItem
                }))
            }) : []
        }
    }, {
        key: "renderControls",
        value: function() {
            var i = this
              , o = this.props
              , s = o.showIndicators
              , a = o.labels
              , u = o.renderIndicator
              , l = o.children;
            return s ? q.default.createElement("ul", {
                className: "control-dots"
            }, q.Children.map(l, function(c, f) {
                return u && u(i.changeItem(f), f === i.state.selectedItem, f, a.item)
            })) : null
        }
    }, {
        key: "renderStatus",
        value: function() {
            return this.props.showStatus ? q.default.createElement("p", {
                className: "carousel-status"
            }, this.props.statusFormatter(this.state.selectedItem + 1, q.Children.count(this.props.children))) : null
        }
    }, {
        key: "renderThumbs",
        value: function() {
            return !this.props.showThumbs || !this.props.children || q.Children.count(this.props.children) === 0 ? null : q.default.createElement(xP.default, {
                ref: this.setThumbsRef,
                onSelectItem: this.handleClickThumb,
                selectedItem: this.state.selectedItem,
                transitionTime: this.props.transitionTime,
                thumbWidth: this.props.thumbWidth,
                labels: this.props.labels,
                emulateTouch: this.props.emulateTouch
            }, this.props.renderThumbs(this.props.children))
        }
    }, {
        key: "render",
        value: function() {
            var i = this;
            if (!this.props.children || q.Children.count(this.props.children) === 0)
                return null;
            var o = this.props.swipeable && q.Children.count(this.props.children) > 1
              , s = this.props.axis === "horizontal"
              , a = this.props.showArrows && q.Children.count(this.props.children) > 1
              , u = a && (this.state.selectedItem > 0 || this.props.infiniteLoop) || !1
              , l = a && (this.state.selectedItem < q.Children.count(this.props.children) - 1 || this.props.infiniteLoop) || !1
              , c = this.renderItems(!0)
              , f = c.shift()
              , d = c.pop()
              , p = {
                className: Ot.default.SLIDER(!0, this.state.swiping),
                onSwipeMove: this.onSwipeMove,
                onSwipeStart: this.onSwipeStart,
                onSwipeEnd: this.onSwipeEnd,
                style: this.state.itemListStyle,
                tolerance: this.props.swipeScrollTolerance
            }
              , v = {};
            if (s) {
                if (p.onSwipeLeft = this.onSwipeForward,
                p.onSwipeRight = this.onSwipeBackwards,
                this.props.dynamicHeight) {
                    var g = this.getVariableItemHeight(this.state.selectedItem);
                    v.height = g || "auto"
                }
            } else
                p.onSwipeUp = this.props.verticalSwipe === "natural" ? this.onSwipeBackwards : this.onSwipeForward,
                p.onSwipeDown = this.props.verticalSwipe === "natural" ? this.onSwipeForward : this.onSwipeBackwards,
                p.style = st(st({}, p.style), {}, {
                    height: this.state.itemSize
                }),
                v.height = this.state.itemSize;
            return q.default.createElement("div", {
                "aria-label": this.props.ariaLabel,
                className: Ot.default.ROOT(this.props.className),
                ref: this.setCarouselWrapperRef,
                tabIndex: this.props.useKeyboardArrows ? 0 : void 0
            }, q.default.createElement("div", {
                className: Ot.default.CAROUSEL(!0),
                style: {
                    width: this.props.width
                }
            }, this.renderControls(), this.props.renderArrowPrev(this.onClickPrev, u, this.props.labels.leftArrow), q.default.createElement("div", {
                className: Ot.default.WRAPPER(!0, this.props.axis),
                style: v
            }, o ? q.default.createElement(SP.default, Il({
                tagName: "ul",
                innerRef: this.setListRef
            }, p, {
                allowMouseEvents: this.props.emulateTouch
            }), this.props.infiniteLoop && d, this.renderItems(), this.props.infiniteLoop && f) : q.default.createElement("ul", {
                className: Ot.default.SLIDER(!0, this.state.swiping),
                ref: function(y) {
                    return i.setListRef(y)
                },
                style: this.state.itemListStyle || {}
            }, this.props.infiniteLoop && d, this.renderItems(), this.props.infiniteLoop && f)), this.props.renderArrowNext(this.onClickNext, l, this.props.labels.rightArrow), this.renderStatus()), this.renderThumbs())
        }
    }]),
    n
}(q.default.Component);
Os.default = nc;
H(nc, "displayName", "Carousel");
H(nc, "defaultProps", {
    ariaLabel: void 0,
    axis: "horizontal",
    centerSlidePercentage: 80,
    interval: 3e3,
    labels: {
        leftArrow: "previous slide / item",
        rightArrow: "next slide / item",
        item: "slide item"
    },
    onClickItem: Br.noop,
    onClickThumb: Br.noop,
    onChange: Br.noop,
    onSwipeStart: function() {},
    onSwipeEnd: function() {},
    onSwipeMove: function() {
        return !1
    },
    preventMovementUntilSwipeScrollTolerance: !1,
    renderArrowPrev: function(t, n, r) {
        return q.default.createElement("button", {
            type: "button",
            "aria-label": r,
            className: Ot.default.ARROW_PREV(!n),
            onClick: t
        })
    },
    renderArrowNext: function(t, n, r) {
        return q.default.createElement("button", {
            type: "button",
            "aria-label": r,
            className: Ot.default.ARROW_NEXT(!n),
            onClick: t
        })
    },
    renderIndicator: function(t, n, r, i) {
        return q.default.createElement("li", {
            className: Ot.default.DOT(n),
            onClick: t,
            onKeyDown: t,
            value: r,
            key: r,
            role: "button",
            tabIndex: 0,
            "aria-label": "".concat(i, " ").concat(r + 1)
        })
    },
    renderItem: function(t) {
        return t
    },
    renderThumbs: function(t) {
        var n = q.Children.map(t, function(r) {
            var i = r;
            if (r.type !== "img" && (i = q.Children.toArray(r.props.children).find(function(o) {
                return o.type === "img"
            })),
            !!i)
                return i
        });
        return n.filter(function(r) {
            return r
        }).length === 0 ? (console.warn("No images found! Can't build the thumb list without images. If you don't need thumbs, set showThumbs={false} in the Carousel. Note that it's not possible to get images rendered inside custom components. More info at https://github.com/leandrowd/react-responsive-carousel/blob/master/TROUBLESHOOTING.md"),
        []) : n
    },
    statusFormatter: Br.defaultStatusFormatter,
    selectedItem: 0,
    showArrows: !0,
    showIndicators: !0,
    showStatus: !0,
    showThumbs: !0,
    stopOnHover: !0,
    swipeScrollTolerance: 5,
    swipeable: !0,
    transitionTime: 350,
    verticalSwipe: "standard",
    width: "100%",
    animationHandler: "slide",
    swipeAnimationHandler: ns.slideSwipeAnimationHandler,
    stopSwipingHandler: ns.slideStopSwipingHandler
});
var OP = {};
(function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    Object.defineProperty(e, "Carousel", {
        enumerable: !0,
        get: function() {
            return t.default
        }
    }),
    Object.defineProperty(e, "CarouselProps", {
        enumerable: !0,
        get: function() {
            return n.CarouselProps
        }
    }),
    Object.defineProperty(e, "Thumbs", {
        enumerable: !0,
        get: function() {
            return r.default
        }
    });
    var t = i(Os)
      , n = OP
      , r = i(Di);
    function i(o) {
        return o && o.__esModule ? o : {
            default: o
        }
    }
}
)(Pv);
const RP = [{
    year: "2024",
    title: "Money Manager",
    description: "This is a state-of-the-art money management application designed to provide users with a seamless and feature-rich experience for all their financial needs",
    url: "https://github.com/ShafqatDev/MoneyManager",
    imgSrc: "assets/money-manager.png"
}, {
    year: "2024",
    title: "Translator App",
    description: "A powerful translation application that supports multiple languages and provides accurate, real-time translation services.",
    url: "https://github.com/ShafqatDev/SimpleTranslatorApp",
    imgSrc: "assets/translator.png"
}, {
    year: "2024",
    title: "Wallpaper App",
    description: "This is a versatile wallpaper application that allows users to browse and download high-quality wallpapers for their devices.",
    url: "https://github.com/ShafqatDev/WallpaperApp",
    imgSrc: "assets/wallpaper.png"
}, {
    year: "2024",
    title: "Background Image Remover",
    description: "A cutting-edge background image remover application that utilizes advanced algorithms to accurately remove backgrounds from images, providing users with clean and professional results.",
    url: "https://github.com/ShafqatDev/BackGroundImageRemoverInJetPackCompose",
    imgSrc: "assets/bgremover.png"
},{
    year: "2026",
    title: "Lafznama",
    description: "Lafznam is a note application that allows users to create, organize, and manage their notes efficiently. It provides a user-friendly interface and various features to enhance note-taking experience.",
    url: "https://github.com/DevSneak/Lafznama",
    imgSrc: "/assets/lafznama.png"
},{
    year: "2026",
    title: "SocialVideoDownloader",
    description: "SocialVideoDownloader is a powerful application that allows users to download videos from various social media platforms. It provides a seamless and efficient way to save videos for offline viewing.",
    url: "https://github.com/DevSneak/SocialVideoDownloader",
    imgSrc: "assets/socialvideodownloader.png"
},{
    year: "2026",
    title: "StatusSaver",
    description: "Whatsapp StatusSaver is a convenient application that allows users to save and manage their social media status updates. It provides a simple and efficient way to keep track of their favorite statuses.",
    url: "https://github.com/DevSneak/StatusSaver",
    imgSrc: "assets/statussaver.png"
}
]
  , _v = {
    projects: RP
}
  , MP = () => k.jsxs("div", {
    id: "work",
    children: [k.jsx("h2", {
        children: "WORK"
    }), k.jsx("section", {
        children: k.jsx("article", {
            children: k.jsx(Pv.Carousel, {
                showArrows: !1,
                showIndicators: !1,
                showStatus: !1,
                showThumbs: !1,
                interval: 2e3,
                infiniteLoop: !0,
                autoPlay: !0,
                children: _v.projects.map(e => k.jsxs("div", {
                    className: "workItem",
                    children: [k.jsx("img", {
                        src: e.imgSrc,
                        alt: e.title,
                        loading: "lazy"
                    }), k.jsxs("aside", {
                        children: [k.jsx("h3", {
                            children: e.title
                        }), k.jsx("p", {
                            children: e.description
                        }), k.jsx("a", {
                            target: "blank",
                            href: e.url,
                            children: "View Demo"
                        })]
                    })]
                }, e.title))
            })
        })
    })]
});
function LP() {
    return k.jsxs("div", {
        id: "timeline",
        children: [k.jsx("h2", {
            children: "Experience"
        }), k.jsx("div", {
            className: "timelineBox",
            children: _v.projects.map( (e, t) => k.jsx(DP, {
                heading: e.title,
                text: e.date,
                index: t
            }, e.title))
        })]
    })
}
const DP = ({heading: e, text: t, index: n}) => k.jsx("div", {
    className: `timelineItem ${n % 2 === 0 ? "leftTimeline" : "rightTimeline"}`,
    children: k.jsxs("div", {
        children: [k.jsx("h2", {
            children: e
        }), k.jsx("p", {
            children: t
        })]
    })
});
function jP(e) {
    return yn({
        tag: "svg",
        attr: {
            viewBox: "0 0 576 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M420.55,301.93a24,24,0,1,1,24-24,24,24,0,0,1-24,24m-265.1,0a24,24,0,1,1,24-24,24,24,0,0,1-24,24m273.7-144.48,47.94-83a10,10,0,1,0-17.27-10h0l-48.54,84.07a301.25,301.25,0,0,0-246.56,0L116.18,64.45a10,10,0,1,0-17.27,10h0l47.94,83C64.53,202.22,8.24,285.55,0,384H576c-8.24-98.45-64.54-181.78-146.85-226.55"
            }
        }]
    })(e)
}
function VP(e) {
    return yn({
        tag: "svg",
        attr: {
            viewBox: "0 0 448 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M448 73.143v45.714C448 159.143 347.667 192 224 192S0 159.143 0 118.857V73.143C0 32.857 100.333 0 224 0s224 32.857 224 73.143zM448 176v102.857C448 319.143 347.667 352 224 352S0 319.143 0 278.857V176c48.125 33.143 136.208 48.572 224 48.572S399.874 209.143 448 176zm0 160v102.857C448 479.143 347.667 512 224 512S0 479.143 0 438.857V336c48.125 33.143 136.208 48.572 224 48.572S399.874 369.143 448 336z"
            }
        }]
    })(e)
}
function IP(e) {
    return yn({
        tag: "svg",
        attr: {
            role: "img",
            viewBox: "0 0 24 24"
        },
        child: [{
            tag: "title",
            attr: {},
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M24 24H0V0h24L12 12Z"
            }
        }]
    })(e)
}
const NP = () => {
    const e = {
        whileInView: {
            x: 0,
            y: 0,
            opacity: 1
        },
        one: {
            opacity: 0,
            x: "-100%"
        },
        twoAndThree: {
            opacity: 0,
            y: "-100%"
        },
        four: {
            opacity: 0,
            x: "100%"
        }
    };
    return k.jsxs("div", {
        id: "services",
        children: [k.jsx("h2", {
            children: "Services"
        }), k.jsxs("section", {
            children: [k.jsxs(On.div, {
                className: "serviceBox1",
                whileInView: e.whileInView,
                initial: e.one,
                children: [k.jsx("h3", {
                    children: "2+"
                }), k.jsx("p", {
                    children: "Years Experience"
                })]
            }), k.jsxs(On.div, {
                className: "serviceBox2",
                whileInView: e.whileInView,
                initial: e.twoAndThree,
                children: [k.jsx(IP, {}), k.jsx("span", {
                    children: "Kotlin"
                })]
            }), k.jsxs(On.div, {
                className: "serviceBox3",
                whileInView: e.whileInView,
                initial: e.twoAndThree,
                transition: {
                    delay: .2
                },
                children: [k.jsx(VP, {}), k.jsx("span", {
                    children: "Firebase"
                })]
            }), k.jsxs(On.div, {
                className: "serviceBox4",
                whileInView: e.whileInView,
                initial: e.four,
                children: [k.jsx(jP, {}), k.jsx("span", {
                    children: "Android Development"
                })]
            })]
        })]
    })
}
  , zP = () => k.jsxs("div", {
    id: "testimonial",
    children: [k.jsx("h2", {
        children: "Testimonial"
    }), k.jsxs("section", {
        children: [k.jsx(Ca, {
            name: "Shahid Ibrar",
            feedback: "I worked with Shafqat at Technologies, he is a hardworking guy who knows how to work well with the team"
        }), k.jsx(Ca, {
            name: "Jamshed",
            feedback: "Shafqat taught me how to code, from those small programs in C++ to full stack websites i learned everything from him"
        })]
    })]
})
  , Ca = ({name: e, feedback: t}) => k.jsxs("article", {
    children: [k.jsx("img", {
        src: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/github.svg",
        alt: "User"
    }), k.jsx("h4", {
        children: e
    }), k.jsx("p", {
        children: t
    })]
});
function FP(e) {
    return yn({
        tag: "svg",
        attr: {
            viewBox: "0 0 1024 1024"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M511.6 76.3C264.3 76.2 64 276.4 64 523.5 64 718.9 189.3 885 363.8 946c23.5 5.9 19.9-10.8 19.9-22.2v-77.5c-135.7 15.9-141.2-73.9-150.3-88.9C215 726 171.5 718 184.5 703c30.9-15.9 62.4 4 98.9 57.9 26.4 39.1 77.9 32.5 104 26 5.7-23.5 17.9-44.5 34.7-60.8-140.6-25.2-199.2-111-199.2-213 0-49.5 16.3-95 48.3-131.7-20.4-60.5 1.9-112.3 4.9-120 58.1-5.2 118.5 41.6 123.2 45.3 33-8.9 70.7-13.6 112.9-13.6 42.4 0 80.2 4.9 113.5 13.9 11.3-8.6 67.3-48.8 121.3-43.9 2.9 7.7 24.7 58.3 5.5 118 32.4 36.8 48.9 82.7 48.9 132.3 0 102.2-59 188.1-200 212.9a127.5 127.5 0 0 1 38.1 91v112.5c.8 9 0 17.9 15 17.9 177.1-59.7 304.6-227 304.6-424.1 0-247.2-200.4-447.3-447.5-447.3z"
            }
        }]
    })(e)
}
function bP(e) {
    return yn({
        tag: "svg",
        attr: {
            viewBox: "0 0 1024 1024"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M880 112H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V144c0-17.7-14.3-32-32-32zM349.3 793.7H230.6V411.9h118.7v381.8zm-59.3-434a68.8 68.8 0 1 1 68.8-68.8c-.1 38-30.9 68.8-68.8 68.8zm503.7 434H675.1V608c0-44.3-.8-101.2-61.7-101.2-61.7 0-71.2 48.2-71.2 98v188.9H423.7V411.9h113.8v52.2h1.6c15.8-30 54.5-61.7 112.3-61.7 120.2 0 142.3 79.1 142.3 181.9v209.4z"
            }
        }]
    })(e)
}
function BP(e) {
    return yn({
        tag: "svg",
        attr: {
            viewBox: "0 0 1024 1024"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M868 545.5L536.1 163a31.96 31.96 0 0 0-48.3 0L156 545.5a7.97 7.97 0 0 0 6 13.2h81c4.6 0 9-2 12.1-5.5L474 300.9V864c0 4.4 3.6 8 8 8h60c4.4 0 8-3.6 8-8V300.9l218.9 252.3c3 3.5 7.4 5.5 12.1 5.5h81c6.8 0 10.5-8 6-13.2z"
            }
        }]
    })(e)
}
const UP = "assets/muhammad-shafqat.png"
  , WP = () => k.jsxs("footer", {
    children: [k.jsxs("div", {
        children: [k.jsx("img", {
            src: UP,
            alt: "Founder"
        }), k.jsx("h2", {
            children: "Muhammad Shafqat"
        }), k.jsx("p", {
            children: "Motivation is temporary, but discipline last forever."
        })]
    }), k.jsxs("aside", {
        children: [k.jsx("h2", {
            children: "Social Media"
        }), k.jsxs("article", {
            children: [k.jsx("a", {
                href: "https://www.linkedin.com/in/muhammad-shafqat-88bb832a6/",
                target: "blank",
                children: k.jsx(bP, {})
            }), k.jsx("a", {
                href: "https://github.com/ShafqatDev",
                target: "blank",
                children: k.jsx(FP, {})
            })]
        })]
    }), k.jsx("a", {
        href: "#home",
        children: k.jsx(BP, {})
    })]
});
function $P() {
    const [e,t] = b.useState(!1)
      , [n,r] = b.useState(window.innerWidth / window.innerHeight);
    return b.useEffect( () => {
        const i = () => {
            r(window.innerWidth / window.innerHeight)
        }
        ;
        return window.addEventListener("resize", i),
        () => {
            window.removeEventListener("resize", i)
        }
    }
    , [n]),
    k.jsxs(k.Fragment, {
        children: [k.jsx(a0, {
            menuOpen: e,
            setMenuOpen: t
        }), k.jsx(Ix, {}), k.jsx(MP, {}), k.jsx(LP, {}), k.jsx(NP, {}), k.jsx(WP, {})]
    })
}
ka.createRoot(document.getElementById("root")).render(k.jsx(wt.StrictMode, {
    children: k.jsx($P, {})
}));
