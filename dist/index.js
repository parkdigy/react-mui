'use strict';var compilerRuntime=require('react/compiler-runtime'),react=require('react'),styles=require('@mui/material/styles'),material=require('@mui/material');function mergeSx() {
  for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
    args[_key] = arguments[_key];
  }
  return args.reduce(function (merged, sx) {
    return sx ? merged.concat(sx) : merged;
  }, []);
}function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _createForOfIteratorHelper(r, e) {
  var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!t) {
    if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e) {
      t && (r = t);
      var n = 0,
        F = function () {};
      return {
        s: F,
        n: function () {
          return n >= r.length ? {
            done: true
          } : {
            done: false,
            value: r[n++]
          };
        },
        e: function (r) {
          throw r;
        },
        f: F
      };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o,
    a = true,
    u = false;
  return {
    s: function () {
      t = t.call(r);
    },
    n: function () {
      var r = t.next();
      return a = r.done, r;
    },
    e: function (r) {
      u = true, o = r;
    },
    f: function () {
      try {
        a || null == t.return || t.return();
      } finally {
        if (u) throw o;
      }
    }
  };
}
function _iterableToArray(r) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value);
    return o;
  }
}
function _iterableToArrayLimit(r, t) {
  var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    var l,
      n,
      i,
      a,
      u = [],
      o = true,
      f = false;
    try {
      if (i = (e = e.call(r)).next, 0 === t) {
        if (Object(e) !== e) return;
        o = !1;
      } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0);
    } catch (r) {
      f = true, n = r;
    } finally {
      try {
        if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return;
      } finally {
        if (f) throw n;
      }
    }
    return u;
  }
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _slicedToArray(r, e) {
  return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _toArray(r) {
  return _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableRest();
}
function _toConsumableArray(r) {
  var a = _iterableToArray(r);
  return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread();
}
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}function useBreakpoint() {
  var $ = compilerRuntime.c(18);
  var _useTheme = styles.useTheme(),
    breakpoints = _useTheme.breakpoints;
  var t0;
  var keys = breakpoints.keys,
    values = breakpoints.values;
  var smallest;
  var t1;
  if ($[0] !== breakpoints || $[1] !== keys || $[2] !== values) {
    var _t;
    if ($[5] !== values) {
      _t = function _t(a, b) {
        return values[a] - values[b];
      };
      $[5] = values;
      $[6] = _t;
    } else {
      _t = $[6];
    }
    var _sort = _toConsumableArray(keys).sort(_t),
      _sort2 = _toArray(_sort),
      _t2 = _sort2[0],
      larger = _arrayLikeToArray(_sort2).slice(1);
    smallest = _t2;
    if (smallest === undefined) {
      throw new Error("useBreakpoint requires at least one breakpoint in the MUI theme.");
    }
    t1 = typeof window === "undefined" || !window.matchMedia ? [] : larger.reverse().map(function (key) {
      return {
        key: key,
        query: window.matchMedia(breakpoints.up(key).replace(/^@media\s*/, ""))
      };
    });
    $[0] = breakpoints;
    $[1] = keys;
    $[2] = values;
    $[3] = smallest;
    $[4] = t1;
  } else {
    smallest = $[3];
    t1 = $[4];
  }
  var queries = t1;
  var t2;
  if ($[7] !== queries) {
    t2 = function t2(onChange) {
      var _iterator = _createForOfIteratorHelper(queries),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var query = _step.value.query;
          query.addEventListener("change", onChange);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return function () {
        var _iterator2 = _createForOfIteratorHelper(queries),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var query_0 = _step2.value.query;
            query_0.removeEventListener("change", onChange);
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
      };
    };
    $[7] = queries;
    $[8] = t2;
  } else {
    t2 = $[8];
  }
  var subscribe = t2;
  var t3;
  if ($[9] !== queries || $[10] !== smallest) {
    t3 = function t3() {
      var _queries$find$key, _queries$find;
      return (_queries$find$key = (_queries$find = queries.find(_temp)) === null || _queries$find === void 0 ? void 0 : _queries$find.key) !== null && _queries$find$key !== void 0 ? _queries$find$key : smallest;
    };
    $[9] = queries;
    $[10] = smallest;
    $[11] = t3;
  } else {
    t3 = $[11];
  }
  var t4;
  if ($[12] !== smallest) {
    t4 = function t4() {
      return smallest;
    };
    $[12] = smallest;
    $[13] = t4;
  } else {
    t4 = $[13];
  }
  var t5;
  if ($[14] !== subscribe || $[15] !== t3 || $[16] !== t4) {
    t5 = {
      subscribe: subscribe,
      getSnapshot: t3,
      getServerSnapshot: t4
    };
    $[14] = subscribe;
    $[15] = t3;
    $[16] = t4;
    $[17] = t5;
  } else {
    t5 = $[17];
  }
  t0 = t5;
  var _t3 = t0,
    subscribe_0 = _t3.subscribe,
    getSnapshot = _t3.getSnapshot,
    getServerSnapshot = _t3.getServerSnapshot;
  return react.useSyncExternalStore(subscribe_0, getSnapshot, getServerSnapshot);
}
function _temp(t0) {
  var query_1 = t0.query;
  return query_1.matches;
}function useBreakpointSxValue(value) {
  var $ = compilerRuntime.c(9);
  var theme = material.useTheme();
  var breakpoint = useBreakpoint();
  var _theme$breakpoints = theme.breakpoints,
    keys = _theme$breakpoints.keys,
    values = _theme$breakpoints.values;
  var t0;
  var t1;
  if ($[0] !== breakpoint || $[1] !== keys || $[2] !== theme || $[3] !== value || $[4] !== values) {
    t1 = Symbol["for"]("react.early_return_sentinel");
    bb0: {
      var t2;
      if ($[7] !== values) {
        t2 = function t2(a, b) {
          return values[a] - values[b];
        };
        $[7] = values;
        $[8] = t2;
      } else {
        t2 = $[8];
      }
      var ordered = _toConsumableArray(keys).sort(t2);
      var resolve = function resolve(input) {
        var resolved = typeof input === "function" ? input(theme) : input;
        if (resolved == null) {
          return;
        }
        if (_typeof(resolved) !== "object") {
          return resolved;
        }
        var array = Array.isArray(resolved) ? resolved : undefined;
        var object = array ? undefined : resolved;
        for (var index = ordered.indexOf(breakpoint); index >= 0; index = index - 1, index) {
          var key = ordered[index];
          if (key === undefined) {
            continue;
          }
          var item = array ? array[index] : object === null || object === void 0 ? void 0 : object[key];
          if (item != null) {
            return item;
          }
        }
      };
      if (value != null && _typeof(value) === "object" && !Array.isArray(value)) {
        var entries = Object.entries(value);
        if (entries.some(function (t3) {
          var _t = _slicedToArray(t3, 1),
            key_1 = _t[0];
          return !keys.includes(key_1);
        })) {
          var result = {};
          var _iterator = _createForOfIteratorHelper(entries),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var _step$value = _slicedToArray(_step.value, 2),
                key_0 = _step$value[0],
                input_0 = _step$value[1];
              result[key_0] = resolve(input_0);
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
          t1 = result;
          break bb0;
        }
      }
      t0 = resolve(value);
    }
    $[0] = breakpoint;
    $[1] = keys;
    $[2] = theme;
    $[3] = value;
    $[4] = values;
    $[5] = t0;
    $[6] = t1;
  } else {
    t0 = $[5];
    t1 = $[6];
  }
  if (t1 !== Symbol["for"]("react.early_return_sentinel")) {
    return t1;
  }
  return t0;
}function useBreakpointValue(value) {
  var $ = compilerRuntime.c(9);
  var theme = material.useTheme();
  var breakpoint = useBreakpoint();
  var _theme$breakpoints = theme.breakpoints,
    keys = _theme$breakpoints.keys,
    values = _theme$breakpoints.values;
  var t0;
  var t1;
  if ($[0] !== breakpoint || $[1] !== keys || $[2] !== theme || $[3] !== value || $[4] !== values) {
    t1 = Symbol["for"]("react.early_return_sentinel");
    bb0: {
      var t2;
      if ($[7] !== values) {
        t2 = function t2(a, b) {
          return values[a] - values[b];
        };
        $[7] = values;
        $[8] = t2;
      } else {
        t2 = $[8];
      }
      var ordered = _toConsumableArray(keys).sort(t2);
      var resolve = function resolve(input) {
        var resolved = typeof input === "function" ? input(theme) : input;
        if (resolved == null) {
          return;
        }
        if (_typeof(resolved) !== "object") {
          return resolved;
        }
        var array = Array.isArray(resolved) ? resolved : undefined;
        var object = array ? undefined : resolved;
        for (var index = ordered.indexOf(breakpoint); index >= 0; index = index - 1, index) {
          var key = ordered[index];
          if (key === undefined) {
            continue;
          }
          var item = array ? array[index] : object === null || object === void 0 ? void 0 : object[key];
          if (item != null) {
            return item;
          }
        }
      };
      if (value != null && _typeof(value) === "object" && !Array.isArray(value)) {
        var entries = Object.entries(value);
        if (entries.some(function (t3) {
          var _t = _slicedToArray(t3, 1),
            key_1 = _t[0];
          return !keys.includes(key_1);
        })) {
          var result = {};
          var _iterator = _createForOfIteratorHelper(entries),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var _step$value = _slicedToArray(_step.value, 2),
                key_0 = _step$value[0],
                input_0 = _step$value[1];
              result[key_0] = resolve(input_0);
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
          t1 = result;
          break bb0;
        }
      }
      t0 = resolve(value);
    }
    $[0] = breakpoint;
    $[1] = keys;
    $[2] = theme;
    $[3] = value;
    $[4] = values;
    $[5] = t0;
    $[6] = t1;
  } else {
    t0 = $[5];
    t1 = $[6];
  }
  if (t1 !== Symbol["for"]("react.early_return_sentinel")) {
    return t1;
  }
  return t0;
}function convertSxValue() {
  for (var _len = arguments.length, _ref = new Array(_len), _key = 0; _key < _len; _key++) {
    _ref[_key] = arguments[_key];
  }
  var theme = _ref[0],
    value = _ref[2],
    callback = _ref[3];
  var transform = function transform(item) {
    if (item === null) return null;
    if (item === undefined) return undefined;
    return callback(item);
  };
  var resolved = typeof value === 'function' ? value(theme) : value;
  if (resolved === null) return null;
  if (resolved === undefined) return undefined;
  if (Array.isArray(resolved)) return resolved.map(transform);
  if (_typeof(resolved) === 'object') {
    var breakpoints = resolved;
    var result = {};
    for (var _i = 0, _Object$entries = Object.entries(breakpoints); _i < _Object$entries.length; _i++) {
      var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
        key = _Object$entries$_i[0],
        item = _Object$entries$_i[1];
      result[key] = transform(item);
    }
    return result;
  }
  return transform(resolved);
}
function useParseSxValue() {
  var $ = compilerRuntime.c(2);
  var theme = material.useTheme();
  var t0;
  if ($[0] !== theme) {
    t0 = function t0(name, value, callback) {
      return convertSxValue(theme, name, value, callback);
    };
    $[0] = theme;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  return t0;
}exports.mergeSx=mergeSx;exports.useBreakpoint=useBreakpoint;exports.useBreakpointSxValue=useBreakpointSxValue;exports.useBreakpointValue=useBreakpointValue;exports.useParseSxValue=useParseSxValue;