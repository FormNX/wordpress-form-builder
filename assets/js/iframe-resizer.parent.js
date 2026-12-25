/*! iframe-resizer v5.5.9 (parent) — (c) David J. Bradshaw — GPLv3 — source: https://github.com/davidjbradshaw/iframe-resizer */
/* synced from form-gen-ai (public/js/iframeResizer.js) @ a6af318f — do not edit here; run npm run sync-embed */
/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "/";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 2);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./node_modules/@iframe-resizer/parent/index.umd.js":
/*!**********************************************************!*\
  !*** ./node_modules/@iframe-resizer/parent/index.umd.js ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_RESULT__;function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _toArray(r) { return _arrayWithHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableRest(); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n2 = 0, F = function F() {}; return { s: F, n: function n() { return _n2 >= r.length ? { done: !0 } : { done: !1, value: r[_n2++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/*!
 *  @preserve
 *  
 *  @module      iframe-resizer/parent 5.5.9 (umd) - 2026-02-06
 *
 *  @license     GPL-3.0 for non-commercial use only.
 *               For commercial use, you must purchase a license from
 *               https://iframe-resizer.com/pricing
 * 
 *  @description Keep same and cross domain iFrames sized to their content 
 *
 *  @author      David J. Bradshaw <info@iframe-resizer.com>
 * 
 *  @see         {@link https://iframe-resizer.com}
 * 
 *  @copyright  (c) 2013 - 2026, David J. Bradshaw. All rights reserved.
 */

!function (e, t) {
  "object" == ( false ? undefined : _typeof(exports)) && "undefined" != typeof module ? module.exports = t() :  true ? !(__WEBPACK_AMD_DEFINE_FACTORY__ = (t),
				__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
				(__WEBPACK_AMD_DEFINE_FACTORY__.call(exports, __webpack_require__, exports, module)) :
				__WEBPACK_AMD_DEFINE_FACTORY__),
				__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__)) : undefined;
}(this, function () {
  "use strict";

  var _ne;
  var e = "5.5.9",
    t = "iframeResizer",
    n = ":",
    o = "autoResize",
    i = "init",
    r = "iframeReady",
    a = "load",
    s = "message",
    l = "onload",
    c = "pageInfo",
    u = "parentInfo",
    d = "reset",
    f = "resize",
    p = "scroll",
    h = "\n",
    m = "child",
    g = "parent",
    y = "string",
    b = "object",
    w = "function",
    v = "undefined",
    z = "auto",
    $ = "none",
    j = "both",
    k = "vertical",
    T = "horizontal",
    x = "[iFrameSizer]",
    M = Object.freeze({
      max: 1,
      scroll: 1,
      bodyScroll: 1,
      documentElementScroll: 1
    }),
    E = Object.freeze(_defineProperty(_defineProperty(_defineProperty({}, l, 1), i, 1), r, 1)),
    O = "expanded",
    R = "collapsed",
    S = Object.freeze(_defineProperty(_defineProperty({}, O, 1), R, 1)),
    I = "Use of the old name will be removed in a future version of <i>iframe-resizer</>.",
    C = "font-weight: normal;",
    W = C + "font-style: italic;",
    A = "default",
    L = Object.freeze({
      assert: !0,
      error: !0,
      warn: !0
    }),
    N = {
      expand: !1,
      defaultEvent: void 0,
      event: void 0,
      label: "AutoConsoleGroup",
      showTime: !0
    },
    F = {
      profile: 0,
      profileEnd: 0,
      timeStamp: 0,
      trace: 0
    },
    B = Object.assign(console);
  var P = Object.fromEntries,
    H = Object.keys,
    D = function D(e) {
      return [e, B[e]];
    },
    q = function q(e) {
      return function (t) {
        return [t, function (n) {
          e[t] = n;
        }];
      };
    },
    U = function U(e, t) {
      return P(H(e).map(t));
    };
  var J = !((typeof window === "undefined" ? "undefined" : _typeof(window)) > "u" || "function" != typeof window.matchMedia) && window.matchMedia("(prefers-color-scheme: dark)").matches,
    Z = J ? "color: #A9C7FB;" : "color: #135CD2;",
    V = J ? "color: #E3E3E3;" : "color: #1F1F1F;",
    G = Object.hasOwn || function (e, t) {
      return Object.prototype.hasOwnProperty.call(e, t);
    },
    X = {
      br: "\n",
      rb: "[31;1m",
      bb: "[34;1m",
      b: "[1m",
      i: "[3m",
      u: "[4m",
      "/": "[m"
    },
    Y = Object.keys(X),
    _ = new RegExp("<(".concat(Y.join("|"), ")>"), "gi"),
    K = function K(e, t) {
      var _X$t;
      return (_X$t = X[t]) !== null && _X$t !== void 0 ? _X$t : "";
    },
    Q = function Q(e) {
      return function (t) {
        return e(_typeof(t) === y ? window.chrome ? t.replace(_, K) : function (e) {
          return e.replaceAll("<br>", h).replaceAll(/<\/?[^>]+>/gi, "");
        }(t) : t);
      };
    },
    ee = {},
    te = (ne = function ne() {
      var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      var t = {},
        n = {},
        o = [],
        i = _objectSpread(_objectSpread({}, N), {}, {
          expand: !e.collapsed || N.expanded
        }, e);
      var r = "";
      function a() {
        o.length = 0, r = "";
      }
      function s() {
        delete i.event, a();
      }
      var l = function l() {
        return !!o.some(function (_ref) {
          var _ref2 = _slicedToArray(_ref, 1),
            e = _ref2[0];
          return e in L;
        }) || !!i.expand;
      };
      function c() {
        if (0 !== o.length) {
          B[l() ? "group" : "groupCollapsed"]("%c".concat(i.label, "%c ").concat(function (e) {
            var t = e.event || e.defaultEvent;
            return t ? "".concat(t) : "";
          }(i), " %c").concat(i.showTime ? r : ""), C, "font-weight: bold;", W);
          var _iterator = _createForOfIteratorHelper(o),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var _step$value = _toArray(_step.value),
                _e2 = _step$value[0],
                _t = _arrayLikeToArray(_step$value).slice(1);
              B.assert(_e2 in B, "Unknown console method: ".concat(_e2)), _e2 in B && B[_e2].apply(B, _toConsumableArray(_t));
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
          B.groupEnd(), s();
        } else s();
      }
      function u() {
        "" === r && (r = function () {
          var e = new Date(),
            t = function t(_t2, n) {
              return e[_t2]().toString().padStart(n, "0");
            };
          return "@ ".concat(t("getHours", 2), ":").concat(t("getMinutes", 2), ":").concat(t("getSeconds", 2), ".").concat(t("getMilliseconds", 3));
        }(), queueMicrotask(function () {
          return queueMicrotask(c);
        }));
      }
      function d(e) {
        for (var _len = arguments.length, t = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
          t[_key - 1] = arguments[_key];
        }
        0 === o.length && u(), o.push([e].concat(t));
      }
      function f() {
        var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : A;
        for (var _len2 = arguments.length, n = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
          n[_key2 - 1] = arguments[_key2];
        }
        t[e] ? d.apply(void 0, ["log", "".concat(e, ": ").concat(performance.now() - t[e], " ms")].concat(n)) : d.apply(void 0, ["timeLog", e].concat(n));
      }
      return _objectSpread(_objectSpread(_objectSpread(_objectSpread({}, U(i, q(i))), U(console, function (e) {
        return [e, function () {
          for (var _len3 = arguments.length, t = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
            t[_key3] = arguments[_key3];
          }
          return d.apply(void 0, [e].concat(t));
        }];
      })), U(F, D)), {}, {
        assert: function assert(e) {
          for (var _len4 = arguments.length, t = new Array(_len4 > 1 ? _len4 - 1 : 0), _key4 = 1; _key4 < _len4; _key4++) {
            t[_key4 - 1] = arguments[_key4];
          }
          !0 !== e && d.apply(void 0, ["assert", e].concat(t));
        },
        count: function count() {
          var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : A;
          n[e] ? n[e] += 1 : n[e] = 1, d("log", "".concat(e, ": ").concat(n[e]));
        },
        countReset: function countReset() {
          var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : A;
          delete n[e];
        },
        endAutoGroup: c,
        errorBoundary: function errorBoundary(e) {
          return function () {
            var n;
            try {
              n = e.apply(void 0, arguments);
            } catch (e) {
              if (!Error.prototype.isPrototypeOf(e)) throw e;
              d("error", e), c();
            }
            return n;
          };
        },
        event: function event(e) {
          u(), i.event = e;
        },
        purge: a,
        time: function time() {
          var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : A;
          u(), t[e] = performance.now();
        },
        timeEnd: function timeEnd() {
          var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : A;
          f(e), delete t[e];
        },
        timeLog: f,
        touch: u
      });
    }, (_ne = ne) !== null && _ne !== void 0 && _ne.__esModule ? ne["default"] : ne);
  var ne;
  var oe = !0;
  var ie = te({
      expand: !1,
      label: g
    }),
    re = function re(e) {
      return window.top === window.self ? "parent(".concat(e, ")") : "nested parent(".concat(e, ")");
    };
  var ae = function ae(e) {
    return function (t) {
      var _ee$t$console;
      for (var _len5 = arguments.length, n = new Array(_len5 > 1 ? _len5 - 1 : 0), _key5 = 1; _key5 < _len5; _key5++) {
        n[_key5 - 1] = arguments[_key5];
      }
      return ee[t] ? (_ee$t$console = ee[t].console)[e].apply(_ee$t$console, n) : ie[e].apply(ie, n);
    };
  };
  var se;
  var le = (se = "log", function (e) {
      for (var _len6 = arguments.length, t = new Array(_len6 > 1 ? _len6 - 1 : 0), _key6 = 1; _key6 < _len6; _key6++) {
        t[_key6 - 1] = arguments[_key6];
      }
      return !0 === function (e) {
        return ee[e] ? ee[e].log : oe;
      }(e) ? ae(se).apply(void 0, [e].concat(t)) : null;
    }),
    ce = ae("warn"),
    ue = ae("error"),
    de = ae("event"),
    fe = ae("purge"),
    pe = ae("endAutoGroup"),
    he = ae("errorBoundary");
  var me = Q(function (e) {
      return e;
    }),
    ge = function ge(e) {
      var _ee$e$console;
      for (var _len7 = arguments.length, n = new Array(_len7 > 1 ? _len7 - 1 : 0), _key7 = 1; _key7 < _len7; _key7++) {
        n[_key7 - 1] = arguments[_key7];
      }
      return ee[e] ? (_ee$e$console = ee[e].console).warn.apply(_ee$e$console, _toConsumableArray(n.map(me))) : queueMicrotask(function () {
        var _console;
        var o = Q(function (e) {
          return function () {
            for (var _len8 = arguments.length, n = new Array(_len8), _key8 = 0; _key8 < _len8; _key8++) {
              n[_key8] = arguments[_key8];
            }
            return ["".concat(t, "(").concat(e, ")")].concat(n).join(" ");
          };
        }(e));
        (_console = console) === null || _console === void 0 || _console.warn.apply(_console, _toConsumableArray(n.map(o)));
      });
    },
    ye = function (e) {
      return function (t) {
        var n = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "renamed to";
        return function (o, i) {
          var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "";
          var a = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "";
          return e(a, "<rb>Deprecated ".concat(t, "(").concat(o.replace("()", ""), ")</>\n\nThe <b>").concat(o, "</> ").concat(t.toLowerCase(), " has been ").concat(n, " <b>").concat(i, "</>. ").concat(r, "Use of the old ").concat(t.toLowerCase(), " will be removed in a future version of <i>iframe-resizer</>."));
        };
      };
    }(ge),
    be = ye("Function"),
    we = ye("Option"),
    ve = function ve(e, t, n, o) {
      return e.addEventListener(t, n, o || !1);
    },
    ze = function ze(e, t, n) {
      return e.removeEventListener(t, n, !1);
    },
    $e = function $e(e) {
      if (!e) return "";
      var t = -559038744,
        n = 1103547984;
      for (var _o, _i = 0; _i < e.length; _i++) _o = e.codePointAt(_i), t = Math.imul(t ^ _o, 2246822519), n = Math.imul(n ^ _o, 3266489917);
      return t ^= Math.imul(t ^ n >>> 15, 1935289751), n ^= Math.imul(n ^ t >>> 15, 3405138345), t ^= n >>> 16, n ^= t >>> 16, (2097152 * (n >>> 0) + (t >>> 11)).toString(36);
    },
    je = function je(e) {
      return e.replace(/[A-Za-z]/g, function (e) {
        return String.fromCodePoint((e <= "Z" ? 90 : 122) >= (e = e.codePointAt(0) + 19) ? e : e - 26);
      });
    },
    ke = ["spjluzl", "rlf", "clyzpvu"],
    Te = ["<yi>Puchspk Spjluzl Rlf</><iy><iy>", "<yi>Tpzzpun Spjluzl Rlf</><iy><iy>", "Aopz spiyhyf pz hchpshisl dpao ivao Jvttlyjphs huk Vwlu-Zvbyjl spjluzlz.<iy><iy><i>Jvttlyjphs Spjluzl</><iy>Mvy jvttlyjphs bzl, <p>pmyhtl-ylzpgly</> ylxbpylz h svd jvza vul aptl spjluzl mll. Mvy tvyl pumvythapvu cpzpa <b>oaawz://pmyhtl-ylzpgly.jvt/wypjpun</>.<iy><iy><i>Vwlu Zvbyjl Spjluzl</><iy>Pm fvb hyl bzpun aopz spiyhyf pu h uvu-jvttlyjphs vwlu zvbyjl wyvqlja aolu fvb jhu bzl pa mvy myll bukly aol alytz vm aol NWS C3 Spjluzl. Av jvumpyt fvb hjjlwa aolzl alytz, wslhzl zla aol <i>spjluzl</> rlf pu <p>pmyhtl-ylzpgly</> vwapvuz av <i>NWSc3</>.<iy><iy>Mvy tvyl pumvythapvu wslhzl zll: <b>oaawz://pmyhtl-ylzpgly.jvt/nws</>", "<i>NWSc3 Spjluzl Clyzpvu</><iy><iy>Aopz clyzpvu vm <p>pmyhtl-ylzpgly</> pz ilpun bzlk bukly aol alytz vm aol <i>NWS C3</> spjluzl. Aopz spjluzl hssvdz fvb av bzl <p>pmyhtl-ylzpgly</> pu Vwlu Zvbyjl wyvqljaz, iba pa ylxbpylz fvby wyvqlja av il wbispj, wyvcpkl haaypibapvu huk il spjluzlk bukly clyzpvu 3 vy shaly vm aol NUB Nlulyhs Wbispj Spjluzl.<iy><iy>Pm fvb hyl bzpun aopz spiyhyf pu h uvu-vwlu zvbyjl wyvqlja vy dlizpal, fvb dpss ullk av wbyjohzl h svd jvza vul aptl jvttlyjphs spjluzl.<iy><iy>Mvy tvyl pumvythapvu cpzpa <b>oaawz://pmyhtl-ylzpgly.jvt/wypjpun</>.", "<iy><yi>Zvsv spjluzl kvlz uva zbwwvya jyvzz-kvthpu</><iy><iy>Av bzl <p>pmyhtl-ylzpgly</> dpao jyvzz kvthpu pmyhtlz fvb ullk lpaoly aol Wyvmlzzpvuhs vy Ibzpulzz spjluzlz. Mvy klahpsz vu bwnyhkl wypjpun wslhzl jvuahja pumv@pmyhtl-ylzpgly.jvt.", "Pu whnl spurpun ylxbpylz h Wyvmlzzpvuhs vy Ibzpulzz spjluzl. Wslhzl zll <b>oaawz://pmyhtl-ylzpgly.jvt/wypjpun</> mvy tvyl klahpsz."],
    xe = ["NWSc3", "zvsv", "wyv", "ibzpulzz", "vlt"],
    Me = Object.fromEntries(["2cgs7fdf4xb", "1c9ctcccr4z", "1q2pc4eebgb", "ueokt0969w", "w2zxchhgqz", "1umuxblj2e5", "2b5sdlfhbev", "zo4ui3arjo", "oclbb4thgl"].map(function (e, t) {
      return [e, Math.max(0, t - 1)];
    })),
    Ee = function Ee(e) {
      return je(Te[e]);
    },
    Oe = function Oe(e) {
      var t = e[je(ke[0])] || e[je(ke[1])] || e[je(ke[2])];
      if (!t) return -1;
      var n = t.split("-");
      var o = function () {
        var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "";
        var t = -2;
        var n = $e(je(e));
        return n in Me && (t = Me[n]), t > 4 ? t - 4 : t;
      }(n[0]);
      return 0 === o || function (e) {
        return e[2] === $e(e[0] + e[1]);
      }(n) || (o = -2), o;
    };
  function Re(e) {
    var t = e.checkOrigin,
      _e$iframe = e.iframe,
      n = _e$iframe.id,
      o = _e$iframe.src,
      i = _e$iframe.sandbox,
      r = e.initialisedFirstPage,
      a = e.waitForLoad,
      s = e.warningTimeout,
      l = function (e) {
        try {
          return new URL(e).origin;
        } catch (e) {
          return null;
        }
      }(o);
    de(n, "noResponse"), ge(n, "<rb>No response from iframe</>\n\nThe iframe (<i>".concat(n, "</>) has not responded within ").concat(s / 1e3, " seconds. Check <b>@iframe-resizer/child</> package has been loaded in the iframe.\n").concat(t && l ? "\nThe <b>checkOrigin</> option is currently enabled. If the iframe redirects away from <i>".concat(l, "</>, then the connection to the iframe may be blocked by the browser. To disable this option, set <b>checkOrigin</> to <bb>false</> or an array of allowed origins. See <u>https://iframe-resizer.com/checkorigin</> for more information.\n") : "").concat(a && !r ? "\nThe <b>waitForLoad</> option is currently set to <bb>true</>. If the iframe loads before <i>iframe-resizer</> runs, this option will prevent <i>iframe-resizer</> initialising. To disable this option, set <b>waitForLoad</> to <bb>false</>.\n" : "").concat(function (e) {
      return _typeof(e) === b && e.length > 0 && !(e.contains("allow-scripts") && e.contains("allow-same-origin"));
    }(i) ? "\nThe iframe has the <b>sandbox</> attribute, please ensure it contains both the <bb>allow-same-origin</> and <bb>allow-scripts</> values.\n" : "", "\nThis message can be ignored if everything is working, or you can set the <b>warningTimeout</> option to a higher value or zero to suppress this warning.\n"));
  }
  var Se = {};
  var Ie = Object.freeze({
      autoResize: !0,
      bodyBackground: null,
      bodyMargin: null,
      bodyPadding: null,
      checkOrigin: !0,
      direction: k,
      firstRun: !0,
      inPageLinks: !1,
      heightCalculationMethod: z,
      id: "iFrameResizer",
      log: !1,
      logExpand: !1,
      license: void 0,
      mouseEvents: !0,
      offsetHeight: null,
      offsetWidth: null,
      postMessageTarget: null,
      sameDomain: !1,
      scrolling: !1,
      sizeHeight: !0,
      sizeWidth: !1,
      tolerance: 0,
      waitForLoad: !1,
      warningTimeout: 5e3,
      widthCalculationMethod: z,
      onBeforeClose: function onBeforeClose() {
        return !0;
      },
      onAfterClose: function onAfterClose() {},
      onInit: !1,
      onMessage: null,
      onMouseEnter: function onMouseEnter() {},
      onMouseLeave: function onMouseLeave() {},
      onReady: function onReady(e) {
        _typeof(ee[e.id].onInit) === w && (we("init()", "onReady()", "", e.id), ee[e.id].onInit(e));
      },
      onResized: function onResized() {},
      onScroll: function onScroll() {
        return !0;
      }
    }),
    Ce = {
      position: null,
      version: e
    };
  function We(t) {
    function r() {
      De(N), Pe(P), I("onResized", N);
    }
    function l(e) {
      if ("border-box" !== e.boxSizing) return 0;
      return (e.paddingTop ? parseInt(e.paddingTop, 10) : 0) + (e.paddingBottom ? parseInt(e.paddingBottom, 10) : 0);
    }
    function h(e) {
      if ("border-box" !== e.boxSizing) return 0;
      return (e.borderTopWidth ? parseInt(e.borderTopWidth, 10) : 0) + (e.borderBottomWidth ? parseInt(e.borderBottomWidth, 10) : 0);
    }
    var m = function m(e) {
      return A.slice(A.indexOf(n) + 7 + e);
    };
    var b = function b(e, t) {
        return function (n, o) {
          var i = {};
          var r, a;
          r = function r() {
            Ue("".concat(n, " (").concat(e, ")"), "".concat(e, ":").concat(t()), o);
          }, i[a = o] || (r(), i[a] = requestAnimationFrame(function () {
            i[a] = null;
          }));
        };
      },
      w = function w(e, t) {
        return function () {
          var n = !1;
          var o = function o(t) {
              return function () {
                ee[c] ? n && n !== t || (e(t, c), n = t, requestAnimationFrame(function () {
                  n = !1;
                })) : l();
              };
            },
            i = o(p),
            r = o("resize window");
          function s(e, t) {
            t(window, p, i), t(window, f, r);
          }
          function l() {
            de(c, "stop".concat(t)), s(0, ze), u.disconnect(), d.disconnect(), ze(ee[c].iframe, a, l);
          }
          var c = P,
            u = new ResizeObserver(o("pageObserver")),
            d = new ResizeObserver(o("iframeObserver"));
          ee[c] && (ee[c]["stop".concat(t)] = l, ve(ee[c].iframe, a, l), s(0, ve), u.observe(document.body, {
            attributes: !0,
            childList: !0,
            subtree: !0
          }), d.observe(ee[c].iframe, {
            attributes: !0,
            childList: !1,
            subtree: !1
          }));
        };
      },
      v = function v(e) {
        return function () {
          e in ee[P] && (ee[P][e](), delete ee[P][e]);
        };
      },
      z = b(c, function () {
        var e = document.body.getBoundingClientRect(),
          t = N.iframe.getBoundingClientRect(),
          _window = window,
          n = _window.scrollY,
          o = _window.scrollX,
          i = _window.innerHeight,
          r = _window.innerWidth,
          _document$documentEle = document.documentElement,
          a = _document$documentEle.clientHeight,
          s = _document$documentEle.clientWidth;
        return JSON.stringify({
          iframeHeight: t.height,
          iframeWidth: t.width,
          clientHeight: Math.max(a, i || 0),
          clientWidth: Math.max(s, r || 0),
          offsetTop: parseInt(t.top - e.top, 10),
          offsetLeft: parseInt(t.left - e.left, 10),
          scrollTop: n,
          scrollLeft: o,
          documentHeight: a,
          documentWidth: s,
          windowHeight: i,
          windowWidth: r
        });
      }),
      $ = b(u, function () {
        var e = N.iframe,
          _document$documentEle2 = document.documentElement,
          t = _document$documentEle2.scrollWidth,
          n = _document$documentEle2.scrollHeight,
          _window$visualViewpor = window.visualViewport,
          o = _window$visualViewpor.width,
          i = _window$visualViewpor.height,
          r = _window$visualViewpor.offsetLeft,
          a = _window$visualViewpor.offsetTop,
          s = _window$visualViewpor.pageLeft,
          l = _window$visualViewpor.pageTop,
          c = _window$visualViewpor.scale;
        return JSON.stringify({
          iframe: e.getBoundingClientRect(),
          document: {
            scrollWidth: t,
            scrollHeight: n
          },
          viewport: {
            width: o,
            height: i,
            offsetLeft: r,
            offsetTop: a,
            pageLeft: s,
            pageTop: l,
            scale: c
          }
        });
      }),
      j = w(z, "PageInfo"),
      k = w($, "ParentInfo"),
      T = v("stopPageInfo"),
      M = v("stopParentInfo");
    function E(e) {
      var t = e.getBoundingClientRect();
      return Fe(), {
        x: Number(t.left) + Number(Ce.position.x),
        y: Number(t.top) + Number(Ce.position.y)
      };
    }
    function O(e) {
      var t = e ? E(N.iframe) : {
        x: 0,
        y: 0
      };
      le(P, "Reposition requested (offset x:%c".concat(t.x, "%c y:%c").concat(t.y, ")"), Z, V, Z);
      var n = function (e, t) {
          return {
            x: e.width + t.x,
            y: e.height + t.y
          };
        }(N, t),
        o = window.parentIframe || window.parentIFrame;
      o ? function (t, n) {
        setTimeout(function () {
          return t["scrollTo" + (e ? "Offset" : "")](n.x, n.y);
        });
      }(o, n) : function (e) {
        Ce.position = e, R(P);
      }(n);
    }
    function R(e) {
      var _ee$e;
      var _Ce$position = Ce.position,
        t = _Ce$position.x,
        n = _Ce$position.y,
        o = (_ee$e = ee[e]) === null || _ee$e === void 0 ? void 0 : _ee$e.iframe;
      !1 !== I("onScroll", {
        iframe: o,
        top: n,
        left: t,
        x: t,
        y: n
      }) ? Pe(e) : Be();
    }
    function S(e) {
      var t = {};
      if (0 === N.width && 0 === N.height) {
        var _e3 = m(9).split(n);
        t = {
          x: _e3[1],
          y: _e3[0]
        };
      } else t = {
        x: N.width,
        y: N.height
      };
      I(e, {
        iframe: N.iframe,
        screenX: Number(t.x),
        screenY: Number(t.y),
        type: N.type
      });
    }
    var I = function I(e, t) {
      return Ae(P, e, t);
    };
    function C() {
      var _ee$P;
      var t = N.height,
        n = N.iframe,
        a = N.msg,
        l = N.type,
        f = N.width;
      switch ((_ee$P = ee[P]) !== null && _ee$P !== void 0 && _ee$P.firstRun && function () {
        if (!ee[P]) return;
        Ge(P, N.mode), ee[P].firstRun = !1;
      }(), l) {
        case "close":
          Ne(n);
          break;
        case s:
          h = m(6), I("onMessage", {
            iframe: N.iframe,
            message: JSON.parse(h)
          });
          break;
        case "mouseenter":
          S("onMouseEnter");
          break;
        case "mouseleave":
          S("onMouseLeave");
          break;
        case "beforeUnload":
          le(P, "Ready state reset"), ee[P].initialised = !1;
          break;
        case o:
          ee[P].autoResize = JSON.parse(m(9));
          break;
        case "scrollBy":
          !function () {
            var e = N.width,
              t = N.height,
              n = window.parentIframe || window.parentIFrame || window;
            le(P, "scrollBy: x: %c".concat(e, "%c y: %c").concat(t), Z, V, Z), n.scrollBy(e, t);
          }();
          break;
        case "scrollTo":
          O(!1);
          break;
        case "scrollToOffset":
          O(!0);
          break;
        case c:
          j();
          break;
        case u:
          k();
          break;
        case "pageInfoStop":
          T();
          break;
        case "parentInfoStop":
          M();
          break;
        case "inPageLink":
          !function (e) {
            var t = e.split("#")[1] || "",
              n = decodeURIComponent(t);
            var o = document.getElementById(n) || document.getElementsByName(n)[0];
            o ? function () {
              var e = E(o);
              le(P, "Moving to in page link: %c#".concat(t), Z), Ce.position = {
                x: e.x,
                y: e.y
              }, R(P), window.location.hash = t;
            }() : window.top !== window.self && function () {
              var e = window.parentIframe || window.parentIFrame;
              e && e.moveToAnchor(t);
            }();
          }(m(9));
          break;
        case "title":
          !function (e, t, _ee$t) {
            ((_ee$t = ee[t]) === null || _ee$t === void 0 ? void 0 : _ee$t.syncTitle) && (ee[t].iframe.title = e, le(t, "Set iframe title attribute: %c".concat(e), Z));
          }(a, P);
          break;
        case d:
          He(N);
          break;
        case i:
          r(), function (e) {
            try {
              var _ee$e2;
              ee[e].sameOrigin = !!((_ee$e2 = ee[e]) !== null && _ee$e2 !== void 0 && (_ee$e2 = _ee$e2.iframe) !== null && _ee$e2 !== void 0 && (_ee$e2 = _ee$e2.contentWindow) !== null && _ee$e2 !== void 0 && _ee$e2.iframeChildListener);
            } catch (t) {
              ee[e].sameOrigin = !1;
            }
          }(P), (p = a) !== e && (void 0 !== p || ge(P, "<rb>Legacy version detected in iframe</>\n\nDetected legacy version of child page script. It is recommended to update the page in the iframe to use <b>@iframe-resizer/child</>.\n\nSee <u>https://iframe-resizer.com/setup/#child-page-setup</> for more details.\n")), ee[P].initialised = !0, I("onReady", n);
          break;
        default:
          if (0 === f && 0 === t) return void ce(P, "Unsupported message received (".concat(l, "), this is likely due to the iframe containing a later version of iframe-resizer than the parent page"));
          if (0 === f || 0 === t) return;
          if (document.hidden) return;
          r();
      }
      var p, h;
    }
    function W(e) {
      if (!ee[e]) throw new Error("".concat(N.type, " No settings for ").concat(e, ". Message was: ").concat(A));
    }
    var A = t.data;
    if ("[iFrameResizerChild]Ready" === A) return L = t.source, void Object.values(ee).forEach(function (e) {
      return function (_ref3) {
        var t = _ref3.initChild,
          n = _ref3.postMessageTarget;
        e === n && t();
      };
    }(L));
    var L;
    if (!function (e) {
      return x === "".concat(e).slice(0, 13) && e.slice(13).split(n)[0] in ee;
    }(A)) {
      if (_typeof(A) !== y) return;
      return void de(g, "ignoredMessage");
    }
    var N = function (e, _ee$t$) {
        var t = e.slice(13).split(n),
          o = t[1] ? Number(t[1]) : 0,
          i = (_ee$t$ = ee[t[0]]) === null || _ee$t$ === void 0 ? void 0 : _ee$t$.iframe,
          r = getComputedStyle(i),
          a = {
            iframe: i,
            id: t[0],
            height: o + l(r) + h(r),
            width: Number(t[2]),
            type: t[3],
            msg: t[4]
          };
        return t[5] && (a.mode = t[5]), a;
      }(A),
      F = N.id,
      B = N.type,
      P = F;
    P ? (de(P, B), he(P, function (e) {
      W(P), N.type in {
        "true": 1,
        "false": 1,
        undefined: 1
      } || (null !== N.iframe || (ce(P, "The iframe (".concat(N.id, ") was not found.")), 0)) && function (_ee$P2) {
        var e = t.origin,
          n = t.sameOrigin;
        if (n) return !0;
        var o = (_ee$P2 = ee[P]) === null || _ee$P2 === void 0 ? void 0 : _ee$P2.checkOrigin;
        if (o && "null" != "".concat(e) && !(o.constructor === Array ? function () {
          var t = 0,
            n = !1;
          for (; t < o.length; t++) if (o[t] === e) {
            n = !0;
            break;
          }
          return n;
        }() : function (_ee$P3) {
          var t = (_ee$P3 = ee[P]) === null || _ee$P3 === void 0 ? void 0 : _ee$P3.remoteHost;
          return e === t;
        }())) throw new Error("Unexpected message received from: ".concat(e, " for ").concat(N.iframe.id, ". Message was: ").concat(t.data, ". This error can be disabled by setting the checkOrigin: false option or by providing of array of trusted domains."));
        return !0;
      }() && C();
    })(A)) : ce("", "iframeResizer received messageData without id, message was: ", A);
  }
  function Ae(e, t, n) {
    var o = null,
      i = null;
    if (ee[e]) {
      if (o = ee[e][t], _typeof(o) !== w) throw new TypeError("".concat(t, " on iFrame[").concat(e, "] is not a function"));
      if ("onBeforeClose" === t || "onScroll" === t) try {
        i = o(n);
      } catch (n) {
        console.error(n), ce(e, "Error in ".concat(t, " callback"));
      } else (function (e) {
        for (var _len9 = arguments.length, t = new Array(_len9 > 1 ? _len9 - 1 : 0), _key9 = 1; _key9 < _len9; _key9++) {
          t[_key9 - 1] = arguments[_key9];
        }
        setTimeout(function () {
          return e.apply(void 0, t);
        }, 0);
      })(o, n);
    }
    return i;
  }
  function Le(e) {
    var t = e.id;
    delete ee[t], delete e.iframeResizer;
  }
  function Ne(e) {
    var t = e.id;
    if (!1 !== Ae(t, "onBeforeClose", t)) {
      try {
        e.parentNode && e.remove();
      } catch (e) {
        ce(t, e);
      }
      Ae(t, "onAfterClose", t), Le(e);
    }
  }
  function Fe(e) {
    null === Ce.position && (Ce.position = {
      x: window.scrollX,
      y: window.scrollY
    });
  }
  function Be() {
    Ce.position = null;
  }
  function Pe(e) {
    null !== Ce.position && (window.scrollTo(Ce.position.x, Ce.position.y), le(e, "Set page position: %c".concat(Ce.position.x, "%c, %c").concat(Ce.position.y), Z, V, Z), Be());
  }
  function He(e) {
    Fe(e.id), De(e), Ue(d, d, e.id);
  }
  function De(e) {
    function t(t) {
      var o = "".concat(e[t], "px");
      e.iframe.style[t] = o, le(n, "Set ".concat(t, ": %c").concat(o), Z);
    }
    var n = e.id,
      _ee$n = ee[n],
      o = _ee$n.sizeHeight,
      i = _ee$n.sizeWidth;
    o && t("height"), i && t("width");
  }
  var qe = function qe(e) {
    return e.split(n).filter(function (e, t) {
      return 19 !== t;
    }).join(n);
  };
  function Ue(e, t, n) {
    var _ee$n2;
    function o(o) {
      var i = e in E ? qe(t) : t;
      le(n, o, Z, V, Z), le(n, "Message data: %c".concat(i), Z);
    }
    de(n, e), ee[n] && ((_ee$n2 = ee[n]) !== null && _ee$n2 !== void 0 && _ee$n2.postMessageTarget ? function () {
      var _ee$n3 = ee[n],
        i = _ee$n3.iframe,
        r = _ee$n3.postMessageTarget,
        a = _ee$n3.sameOrigin,
        s = _ee$n3.targetOrigin;
      if (a) try {
        return i.contentWindow.iframeChildListener(x + t), void o("Sending message to iframe %c".concat(n, "%c via same origin%c"));
      } catch (t) {
        e in E ? ee[n].sameOrigin = !1 : ce(n, "Same origin messaging failed, falling back to postMessage");
      }
      o("Sending message to iframe: %c".concat(n, "%c targetOrigin: %c").concat(s)), r.postMessage(x + t, s);
    }() : ce(n, "Iframe(".concat(n, ") not found")));
  }
  var Je = 0,
    Ze = !1,
    Ve = !1;
  function Ge(t) {
    var n = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : -3;
    if (Ze) return;
    var o = Math.max(ee[t].mode, n);
    if (o > ee[t].mode && (ee[t].mode = o), o < 0) throw fe(t), ee[t].vAdvised || ge(t || "Parent", "".concat(Ee(o + 2)).concat(Ee(2))), ee[t].vAdvised = !0, Ee(o + 2).replace(/<\/?[a-z][^>]*>|<\/>/gi, "");
    o > 0 && Ve || function (e, t) {
      queueMicrotask(function () {
        return console.info("%ciframe-resizer ".concat(e), oe || t < 1 ? "font-weight: bold;" : C);
      });
    }("v".concat(e, " (").concat(function (e) {
      return je(xe[e]);
    }(o), ")"), o), o < 1 && ge("Parent", Ee(3)), Ze = !0;
  }
  var Xe = function Xe(e) {
    return function (c) {
      function u() {
        var _ee$W;
        ((_ee$W = ee[W]) === null || _ee$W === void 0 ? void 0 : _ee$W.heightCalculationMethod) in M && He({
          iframe: c,
          height: 1,
          width: 1,
          type: i
        });
      }
      function d() {
        if (ee[W]) {
          var _e4 = ee[W].iframe,
            _t3 = {
              close: Ne.bind(null, _e4),
              disconnect: Le.bind(null, _e4),
              removeListeners: function removeListeners() {
                ge(W, "<rb>Deprecated Method Name</>\n\nThe <b>removeListeners()</> method has been renamed to <b>disconnect()</>. ".concat(I, "\n")), this.disconnect();
              },
              resize: function resize() {
                ge(W, "<rb>Deprecated Method</>\n\nUse of the <b>resize()</> method from the parent page is deprecated and will be removed in a future version of <i>iframe-resizer</>. As their are no longer any edge cases that require triggering a resize from the parent page, it is recommended to remove this method from your code."), Ue.bind(null, "Window resize", f, W);
              },
              moveToAnchor: function moveToAnchor(e) {
                (function (e, t, n) {
                  if (_typeof(e) !== t) throw new TypeError("".concat(n, " is not a ").concat((o = t, o.charAt(0).toUpperCase() + o.slice(1))));
                  var o;
                })(e, y, "moveToAnchor(anchor) anchor"), Ue("Move to anchor", "moveToAnchor:".concat(e), W);
              },
              sendMessage: function sendMessage(e) {
                e = JSON.stringify(e), Ue(s, "".concat(s, ":").concat(e), W);
              }
            };
          _e4.iframeResizer = _t3, _e4.iFrameResizer = _t3;
        }
      }
      function p(e, t) {
        var n = function n(_n) {
            return function () {
              if (!ee[e]) return;
              var _ee$e3 = ee[e],
                o = _ee$e3.firstRun,
                r = _ee$e3.iframe;
              Ue(_n, t, e), function (e) {
                return e === i;
              }(_n) && function (e) {
                return "lazy" === e.loading;
              }(r) || function (e, t) {
                var n = t[e],
                  o = n.msgTimeout,
                  i = n.warningTimeout;
                i && (o && clearTimeout(o), n.msgTimeout = setTimeout(function () {
                  var n = t[e];
                  void 0 !== n && (function (e) {
                    e.msgTimeout = void 0;
                  }(n), function (e) {
                    var t = e.initialised;
                    return t && (e.initialisedFirstPage = !0), t;
                  }(n) || Re(n));
                }, i));
              }(e, ee), o || u();
            };
          },
          o = ee[e].iframe;
        ee[e].initChild = n(r), function (e, t) {
          ve(e, a, function () {
            return setTimeout(t, 1);
          });
        }(o, n(l)), function (e, t) {
          var _ee$e4 = ee[e],
            n = _ee$e4.iframe,
            o = _ee$e4.waitForLoad;
          !0 !== o && (function (e) {
            var t = e.src,
              n = e.srcdoc;
            return !n && (null == t || "" === t || "about:blank" === t);
          }(n) ? setTimeout(function () {
            de(e, "noContent"), le(e, "No content detected in the iframe, delaying initialisation");
          }) : setTimeout(t));
        }(e, n(i));
      }
      function g(e) {
        return e ? (("sizeWidth" in e || "sizeHeight" in e || o in e) && ge(W, "<rb>Deprecated Option</>\n\nThe <b>sizeWidth</>, <b>sizeHeight</> and <b>autoResize</> options have been replaced with new <b>direction</> option which expects values of <bb>".concat(k, "</>, <bb>").concat(T, "</>, <bb>").concat(j, "</> or <bb>").concat($, "</>.\n")), e) : {};
      }
      function w(e) {
        var _ee$e5;
        var t = (_ee$e5 = ee[e]) === null || _ee$e5 === void 0 || (_ee$e5 = _ee$e5.iframe) === null || _ee$e5 === void 0 ? void 0 : _ee$e5.title;
        return "" === t || void 0 === t;
      }
      function v(e, t) {
        G(ee[W], e) && (ge(W, "<rb>Deprecated option</>\n\nThe <b>".concat(e, "</> option has been renamed to <b>").concat(t, "</>. ").concat(I)), ee[W][t] = ee[W][e], delete ee[W][e]);
      }
      var x = function x(e) {
        return G(e, "onMouseEnter") || G(e, "onMouseLeave");
      };
      function E(e) {
        var t, n;
        ee[W] = _objectSpread(_objectSpread(_objectSpread(_objectSpread({}, ee[W]), {}, {
          iframe: c,
          remoteHost: c === null || c === void 0 ? void 0 : c.src.split("/").slice(0, 3).join("/")
        }, Ie), g(e)), {}, {
          mouseEvents: x(e),
          mode: Oe(e),
          syncTitle: w(W)
        }), v("offset", "offsetSize"), v("onClose", "onBeforeClose"), v("onClosed", "onAfterClose"), de(W, "setup"), function () {
          var e = ee[W].direction;
          switch (e) {
            case k:
              break;
            case T:
              ee[W].sizeHeight = !1;
            case j:
              ee[W].sizeWidth = !0;
              break;
            case $:
              ee[W].sizeWidth = !1, ee[W].sizeHeight = !1, ee[W].autoResize = !1;
              break;
            default:
              throw new TypeError(W, "Direction value of \"".concat(e, "\" is not valid"));
          }
        }(), (t = (e === null || e === void 0 ? void 0 : e.offsetSize) || (e === null || e === void 0 ? void 0 : e.offset)) && (ee[W].direction === k ? ee[W].offsetHeight = t : ee[W].offsetWidth = t), ee[W].warningTimeout || le(W, "warningTimeout:%c disabled", Z), null === ee[W].postMessageTarget && (ee[W].postMessageTarget = c.contentWindow), ee[W].targetOrigin = !0 === ee[W].checkOrigin ? "" === (n = ee[W].remoteHost) || null !== n.match(/^(about:blank|javascript:|file:\/\/)/) ? "*" : n : "*";
      }
      var C = function C() {
          return t in c;
        },
        W = function (t) {
          if (t && _typeof(t) !== y) throw new TypeError("Invalid id for iFrame. Expected String");
          return "" !== t && t || (t = function () {
            var t = (e === null || e === void 0 ? void 0 : e.id) || Ie.id + Je++;
            return null !== document.getElementById(t) && (t += Je++), t;
          }(), c.id = t, de(t, "assignId")), t;
        }(c.id);
      if (_typeof(e) !== b) throw new TypeError("Options is not an object");
      return function (e) {
        var t = window.location.search;
        t.includes("ifrlog") && (e.log = R, e.logExpand = t.includes("ifrlog=expanded"));
      }(e), function (e, t) {
        var n = G(t, "log"),
          o = _typeof(t.log) === y,
          i = n ? !!o || t.log : Ie.log;
        G(t, "logExpand") || (t.logExpand = n && o ? t.log === O : Ie.logExpand), function (e) {
          -1 === (e === null || e === void 0 ? void 0 : e.log) && (e.log = !1, Ve = !0);
        }(t), function (_ref4) {
          var e = _ref4.enabled,
            t = _ref4.expand,
            n = _ref4.iframeId;
          var o = te({
            expand: t,
            label: re(n)
          });
          oe = e, ee[n] || (ee[n] = {
            console: o
          });
        }({
          enabled: i,
          expand: t.logExpand,
          iframeId: e
        }), o && !(t.log in S) && ue(e, 'Invalid value for options.log: Accepted values are "expanded" and "collapsed"'), t.log = i;
      }(W, e), he(W, function (e) {
        C() ? ce(W, "Ignored iframe (".concat(W, "), already setup.")) : (E(e), function (e) {
          if (!0 === Se[e]) return !1;
          var t = document.querySelectorAll("iframe#".concat(CSS.escape(e)));
          if (t.length <= 1) return !0;
          Se[e] = !0;
          var n = Array.from(t).flatMap(function (e) {
            return [h, e, h];
          });
          ge.apply(void 0, [e, "<rb>Duplicate ID attributes detected</>\n\nThe <b>".concat(e, "</> ID is not unique. Having multiple iframes on the same page with the same ID causes problems with communication between the iframe and parent page. Please ensure that the ID of each iframe has a unique value.\n\nFound <bb>").concat(t.length, "</> iframes with the <b>").concat(e, "</> ID:")].concat(_toConsumableArray(n), [h]));
        }(W), function () {
          if (Ze) return;
          var e = ee[W].mode;
          -1 !== e && Ge(W, e);
        }(), _e(), function (_ee$W2, _ee$W3) {
          switch (c.style.overflow = !1 === ((_ee$W2 = ee[W]) === null || _ee$W2 === void 0 ? void 0 : _ee$W2.scrolling) ? "hidden" : z, (_ee$W3 = ee[W]) === null || _ee$W3 === void 0 ? void 0 : _ee$W3.scrolling) {
            case "omit":
              break;
            case !0:
              c.scrolling = "yes";
              break;
            case !1:
              c.scrolling = "no";
              break;
            default:
              c.scrolling = ee[W] ? ee[W].scrolling : "no";
          }
        }(), function () {
          var e = ee[W].bodyMargin;
          "number" != typeof e && "0" !== e || (ee[W].bodyMargin = "".concat(e, "px"));
        }(), p(W, function (e) {
          var _ee$e6 = ee[e],
            t = _ee$e6.autoResize,
            o = _ee$e6.bodyBackground,
            i = _ee$e6.bodyMargin,
            r = _ee$e6.bodyPadding,
            a = _ee$e6.heightCalculationMethod,
            s = _ee$e6.inPageLinks,
            l = _ee$e6.license,
            c = _ee$e6.log,
            u = _ee$e6.logExpand,
            d = _ee$e6.mouseEvents,
            f = _ee$e6.offsetHeight,
            p = _ee$e6.offsetWidth,
            h = _ee$e6.mode,
            g = _ee$e6.sizeHeight,
            y = _ee$e6.sizeWidth,
            b = _ee$e6.tolerance,
            w = _ee$e6.widthCalculationMethod;
          return [e, "8", y, c, "32", !0, t, i, a, o, r, b, s, m, w, d, f, p, g, l, Ce.version, h, "", u].join(n);
        }(W)), d(), pe(W));
      })(e), c === null || c === void 0 ? void 0 : c.iframeResizer;
    };
  };
  function Ye() {
    !0 !== document.hidden && function (e, t) {
      Object.values(ee).filter(function (_ref5) {
        var e = _ref5.autoResize,
          t = _ref5.firstRun;
        return e && !t;
      }).forEach(function (_ref6) {
        var n = _ref6.iframe;
        return Ue(e, t, n.id);
      });
    }("tabVisible", f);
  }
  var _e = function (e) {
      var t = !1;
      return function () {
        return t ? void 0 : (t = !0, Reflect.apply(e, this, arguments));
      };
    }(function () {
      ve(window, s, We), ve(document, "visibilitychange", Ye), window.iframeParentListener = function (e) {
        return setTimeout(function () {
          return We({
            data: e,
            sameOrigin: !0
          });
        });
      };
    }),
    Ke = "[".concat(t, "] ");
  var Qe = function () {
    function e(e) {
      switch (!0) {
        case !e:
          throw new TypeError("".concat(Ke, "iframe is not defined"));
        case !e.tagName:
          throw new TypeError("".concat(Ke, "Not a valid DOM element"));
        case "IFRAME" !== e.tagName.toUpperCase():
          throw new TypeError("".concat(Ke, "Expected <IFRAME> tag, found <").concat(e.tagName, ">"));
        case !e.isConnected:
          !function (e) {
            var n = new MutationObserver(function () {
              e.isConnected && (t(e), n.disconnect());
            });
            n.observe(document.body, {
              childList: !0,
              subtree: !0
            });
          }(e), n.push(e);
          break;
        default:
          t(e), n.push(e);
      }
    }
    var t, n;
    return function (o, i) {
      if ((typeof window === "undefined" ? "undefined" : _typeof(window)) === v) return [];
      if (!document.body) throw new TypeError("".concat(Ke, "document.body is not available. Ensure the DOM is fully loaded before calling iframeResize()."));
      switch (t = Xe(o), n = [], _typeof(i)) {
        case v:
        case y:
          document.querySelectorAll(i || "iframe").forEach(e);
          break;
        case b:
          e(i);
          break;
        default:
          throw new TypeError("".concat(Ke, "Unexpected data type (").concat(_typeof(i), ")"));
      }
      return Object.freeze(n);
    };
  }();
  return (typeof window === "undefined" ? "undefined" : _typeof(window)) !== v && (window.iFrameResize = window.iFrameResize || function () {
    be("iFrameResize()", "iframeResize()", "", g), Qe.apply(void 0, arguments);
  }), Qe;
});

/***/ }),

/***/ "./resources/js/iframeResizer.js":
/*!***************************************!*\
  !*** ./resources/js/iframeResizer.js ***!
  \***************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _iframe_resizer_parent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @iframe-resizer/parent */ "./node_modules/@iframe-resizer/parent/index.umd.js");
/* harmony import */ var _iframe_resizer_parent__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_iframe_resizer_parent__WEBPACK_IMPORTED_MODULE_0__);


// Make iframeResize available globally
window.iframeResize = _iframe_resizer_parent__WEBPACK_IMPORTED_MODULE_0___default.a;

/***/ }),

/***/ 2:
/*!*********************************************!*\
  !*** multi ./resources/js/iframeResizer.js ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /Users/nikhilagrawal/Sites/form-gen-ai/resources/js/iframeResizer.js */"./resources/js/iframeResizer.js");


/***/ })

/******/ });